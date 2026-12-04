# Data protection for AI

Governance policies are attached to **data**, so they apply no matter which interface reads it: SQL, Cortex
Analyst, an agent or a notebook. This is the main advantage of building AI *inside* Snowflake. The table below
shows which policies actually apply to each AI component.

## How policies flow through AI components

| Component | Runs as | Masking & row access apply? | Notes |
|---|---|---|---|
| **Cortex Analyst** (semantic view → SQL) | Caller | **Yes**, on the generated SQL | Best place to depend on policies |
| **Cortex Agents**: Analyst tool | Caller | **Yes** | Agent answers are only as wide as the user's role |
| **Cortex Agents**: custom tool (procedure) | Owner **or** caller, as declared | Depends on `EXECUTE AS` | Owner's-rights tools can bypass the user's policies. Design them on purpose |
| **AI Functions** in SQL | Caller | **Yes**, on the input columns | `AI_COMPLETE(prompt, masked_col)` sees the masked value |
| **Cortex Search** index build | **Owner** of the service | Owner's view is indexed | Anyone with `USAGE` can retrieve any indexed chunk |
| **Streamlit in Snowflake** | Owner, by default | Owner's view | Use restricted caller's rights, or app-level filtering with `st.user` |
| **SPCS services** | Service owner role | Owner's view | Pass user identity through ingress headers and enforce it in the app or with caller's-rights procedures |

!!! danger "The retrieval gap"
    Row-access policies on a source table do **not** filter Cortex Search results per user. The index holds
    whatever the owner role could see. Fix it with [ACL-aware retrieval](#acl-aware-rag) or separate services
    per sensitivity tier.

## 1. Classify and tag

```sql
-- Automatic sensitive-data classification with a profile
CREATE SNOWFLAKE.DATA_PRIVACY.CLASSIFICATION_PROFILE gov.policies.std_profile(
  {'minimum_object_age_for_classification_days': 0,
   'maximum_classification_validity_days': 30,
   'auto_tag': true});
ALTER DATABASE CRM SET CLASSIFICATION_PROFILE = 'gov.policies.std_profile';

-- Your own tags for AI-specific decisions
CREATE TAG gov.tags.ai_exposure ALLOWED_VALUES 'allowed', 'masked', 'blocked';
ALTER TABLE crm.core.contacts MODIFY COLUMN notes SET TAG gov.tags.ai_exposure = 'masked';
```

## 2. Mask by tag, not by column

```sql
CREATE MASKING POLICY gov.policies.mask_pii_string AS (val STRING) RETURNS STRING ->
  CASE
    WHEN IS_ROLE_IN_SESSION('PII_READER') THEN val
    WHEN IS_ROLE_IN_SESSION('AI_ANALYST') THEN REGEXP_REPLACE(val, '.', '*', 4)   -- partial
    ELSE '***MASKED***'
  END;

-- Every column tagged with the system PII semantic category gets the policy
ALTER TAG SNOWFLAKE.CORE.SEMANTIC_CATEGORY SET MASKING POLICY gov.policies.mask_pii_string;
-- (or attach the policy to your own tag such as gov.tags.ai_exposure)
```

!!! tip "Agents and masked values"
    A masked value reaches the LLM already masked. The model can't "un-mask" it, and the masking happens
    before inference. Tell the agent in its response instructions that `***MASKED***` means *not available to
    you* to avoid confused answers.

## 3. Row access for regions, tenants and need-to-know

```sql
CREATE TABLE gov.policies.region_entitlements (role_name STRING, region STRING);

CREATE ROW ACCESS POLICY gov.policies.rap_region AS (region STRING) RETURNS BOOLEAN ->
  IS_ROLE_IN_SESSION('GLOBAL_READER')
  OR EXISTS (SELECT 1 FROM gov.policies.region_entitlements e
             WHERE IS_ROLE_IN_SESSION(e.role_name) AND e.region = region);

ALTER TABLE sales.core.opportunities ADD ROW ACCESS POLICY gov.policies.rap_region ON (region);
```

Cortex Analyst and the agent's Analyst tool now return **only the caller's regions**, even for questions such
as "total pipeline": the totals are computed over visible rows. Make this explicit in the agent instructions
("figures reflect your data entitlements").

## 4. Projection and aggregation policies

- **Projection policies** stop a column from appearing in results while still allowing it in `WHERE` and
  `JOIN`. That suits identifiers an agent may join on but must never show.
- **Aggregation policies** force queries to return aggregates over a minimum group size. Use them for
  cohort-style analytics agents over sensitive populations (HR, health).

```sql
CREATE AGGREGATION POLICY gov.policies.min_group_10 AS () RETURNS AGGREGATION_CONSTRAINT ->
  CASE WHEN IS_ROLE_IN_SESSION('HR_ANALYST_FULL') THEN NO_AGGREGATION_CONSTRAINT()
       ELSE AGGREGATION_CONSTRAINT(MIN_GROUP_SIZE => 10) END;
ALTER TABLE hr.core.employees SET AGGREGATION POLICY gov.policies.min_group_10;
```

## ACL-aware RAG { #acl-aware-rag }

Three ways to give users only the documents they may see:

| Option | How | Pros | Cons |
|---|---|---|---|
| **A. Service per tier** | Separate Cortex Search services (public, internal, confidential). Grant `USAGE` per role | Simple and provable | More services; coarse grained |
| **B. ACL attribute + enforced filter** | Index an `acl_groups` array. A **procedure** computes the caller's groups and applies the filter server-side | Fine grained, one index | The filter must be enforced in code you control, never by the LLM |
| **C. Post-filter by re-check** | Retrieve the top *k*, then join chunk IDs to a row-access-protected table as the caller | Reuses existing row policies | Fewer results after filtering; extra query |

**Option B** in practice:

```sql
-- Chunks carry the groups allowed to read them (from SharePoint/Drive ACLs via Openflow)
CREATE OR REPLACE CORTEX SEARCH SERVICE ai.search.policy_docs
  ON chunk
  ATTRIBUTES acl_groups, doc_type, region
  WAREHOUSE = ai_index_wh
  TARGET_LAG = '1 hour'
  AS SELECT chunk, acl_groups, doc_type, region, file_url, title
     FROM docs.core.policy_chunks;

-- User → groups mapping (synced from the IdP)
CREATE TABLE gov.policies.user_groups (user_name STRING, group_name STRING);

-- Owner's-rights procedure: the ONLY path to the service for app users
CREATE OR REPLACE PROCEDURE ai.tools.search_policy_docs(query STRING, k INT)
RETURNS VARIANT
LANGUAGE PYTHON RUNTIME_VERSION = '3.11'
PACKAGES = ('snowflake-snowpark-python', 'snowflake.core')
HANDLER = 'run'
EXECUTE AS OWNER
AS $$
from snowflake.core import Root
def run(session, query, k):
    # CURRENT_USER() still returns the calling user inside an owner's-rights procedure
    user = session.sql("SELECT CURRENT_USER()").collect()[0][0]
    groups = [r[0] for r in session.sql(
        "SELECT group_name FROM gov.policies.user_groups WHERE user_name = ?", params=[user]).collect()]
    if not groups:
        return {"results": []}
    acl_filter = {"@or": [{"@contains": {"acl_groups": g}} for g in groups]}
    svc = Root(session).databases["AI"].schemas["SEARCH"].cortex_search_services["POLICY_DOCS"]
    resp = svc.search(query=query, columns=["chunk", "title", "file_url"],
                      filter=acl_filter, limit=min(int(k), 10))
    return {"results": resp.results}
$$;

-- Users get the procedure, NOT the service
GRANT USAGE ON PROCEDURE ai.tools.search_policy_docs(STRING, INT) TO ROLE ai_analyst;
REVOKE USAGE ON CORTEX SEARCH SERVICE ai.search.policy_docs FROM ROLE ai_analyst;
```

Register the procedure as a **custom tool** on the agent instead of the built-in Cortex Search tool. The
filter comes from data, never from the model.

!!! warning "Check identity functions in owner's-rights code"
    Inside owner's-rights procedures, `CURRENT_ROLE()` returns the owner role. Session-context behaviour is
    documented in *Understanding caller's rights and owner's rights stored procedures*. Test that
    `CURRENT_USER()` returns the caller in your account. If it doesn't, pass identity from a trusted layer
    instead.

## 5. Keep sensitive data out of prompts and logs

- **Pre-redact** free text before indexing or LLM calls. Use `AI_REDACT` where available, or
  `AI_EXTRACT`/regex steps that replace PII with tokens.
- **Observability events** can hold prompts and responses. Restrict access to the event tables and set
  retention to match your policy.
- **Thread history** in the Agents API is stored server-side. Delete threads per your retention rules.
- **Fine-tuned models** and **semantic-view verified queries** may contain data. Govern them like tables.
