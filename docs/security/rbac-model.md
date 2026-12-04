# RBAC model for AI

Snowflake uses **role-based access control** with discretionary ownership. Privileges are granted to roles,
roles are granted to users and to other roles, and every object is owned by exactly one role. AI objects
(agents, Cortex Search services, semantic views, models, Streamlit apps, compute pools) fit the same model.

## Design: access roles vs functional roles

```mermaid
flowchart LR
  subgraph People["Users & identities"]
    U1["Analyst users"]
    U2["App service user"]
    U3["Data engineers"]
  end
  subgraph FR["Functional (account) roles"]
    F1["AI_ANALYST"]
    F2["SALES_AGENT_APP"]
    F3["AI_DEVELOPER"]
    F4["AI_PLATFORM_ADMIN"]
  end
  subgraph AR["Access roles (database roles)"]
    A1["SALES.DR_READ"]
    A2["SALES.DR_SEMANTIC"]
    A3["DOCS.DR_SEARCH"]
    A4["AI.DR_AGENT_USE"]
    A5["AI.DR_BUILD"]
  end
  subgraph SYS["Snowflake-provided"]
    S1["SNOWFLAKE.CORTEX_USER"]
  end
  U1 --> F1
  U2 --> F2
  U3 --> F3
  F1 --> A2
  F1 --> A3
  F1 --> A4
  F2 --> A2
  F2 --> A3
  F2 --> A4
  F3 --> A1
  F3 --> A5
  F1 --> S1
  F2 --> S1
  F3 --> S1
  F4 --> F3
```

- **Access roles** hold privileges on objects. Use **database roles** so the grants travel with the
  database: clones, replication and sharing.
- **Functional roles** describe *who* (a team, an app, an agent audience) and are granted bundles of access
  roles.
- **Ownership** of AI objects sits with a deploy role (`AI_DEPLOYER`) used by CI/CD, never with a person.
- **Managed-access schemas** (`WITH MANAGED ACCESS`) stop object owners from granting access ad hoc. Only the
  schema owner or `MANAGE GRANTS` can.

## AI-specific privileges (cheat sheet)

| Object / capability | Privilege needed to *use* it | Typical holder |
|---|---|---|
| Cortex LLM functions (`AI_COMPLETE`, `AI_EXTRACT`…) | Database role `SNOWFLAKE.CORTEX_USER` (granted to `PUBLIC` by default) | AI functional roles |
| Embedding functions only | `SNOWFLAKE.CORTEX_EMBED_USER` (narrower role, where available) | Pipelines |
| Specific models | Model-level RBAC: application roles on model objects in `SNOWFLAKE.MODELS`, where enabled | Restricted roles |
| Agent | `USAGE` on the `AGENT` | Agent audience roles |
| Cortex Search service | `USAGE` on the `CORTEX SEARCH SERVICE` | Roles that may retrieve that corpus |
| Semantic view (Cortex Analyst) | `SELECT` on the `SEMANTIC VIEW` **and** `SELECT` on its base tables | Analysts, agent roles |
| Custom tool (procedure / function) | `USAGE` on the procedure or function | Agent audience roles |
| Tool execution compute | `USAGE` on the warehouse named in the agent's tool resources | Agent audience roles |
| Streamlit app | `USAGE` on the `STREAMLIT` | App users |
| SPCS service endpoint | Service role granted, e.g. `GRANT SERVICE ROLE svc!app_user TO ROLE ...` | App users |
| Create AI objects | `CREATE AGENT`, `CREATE CORTEX SEARCH SERVICE`, `CREATE SEMANTIC VIEW`, `CREATE STREAMLIT` on the schema | Deploy role |
| Account AI settings | `ACCOUNTADMIN` (or a delegated admin role) | Platform admins |

!!! note "Caller's rights matter"
    Cortex Analyst generates SQL that runs **as the caller**, so masking and row-access policies apply to
    every agent answer. A Cortex Search index is built **with the owner's privileges**: any role with `USAGE`
    can retrieve any indexed chunk. See [ACL-aware retrieval](data-protection.md#acl-aware-rag).

## Bootstrap script

A complete, opinionated starting point for an AI platform. Run it in a sandbox account first.

```sql
-- =====================================================================
-- 0. Admin roles: separate security admin from platform admin
-- =====================================================================
USE ROLE SECURITYADMIN;
CREATE ROLE IF NOT EXISTS AI_PLATFORM_ADMIN  COMMENT = 'Owns AI settings, budgets, integrations';
CREATE ROLE IF NOT EXISTS AI_DEPLOYER        COMMENT = 'CI/CD role that owns AI objects';
CREATE ROLE IF NOT EXISTS AI_DEVELOPER       COMMENT = 'Builds in DEV; no PROD write';
CREATE ROLE IF NOT EXISTS AI_ANALYST         COMMENT = 'Business users of agents';
CREATE ROLE IF NOT EXISTS SALES_AGENT_APP    COMMENT = 'Identity of the external sales app';
GRANT ROLE AI_DEVELOPER      TO ROLE AI_DEPLOYER;
GRANT ROLE AI_DEPLOYER       TO ROLE AI_PLATFORM_ADMIN;
GRANT ROLE AI_PLATFORM_ADMIN TO ROLE SYSADMIN;   -- keep the hierarchy rooted in SYSADMIN
GRANT ROLE AI_ANALYST        TO ROLE SYSADMIN;
GRANT ROLE SALES_AGENT_APP   TO ROLE SYSADMIN;

-- =====================================================================
-- 1. Model access: take Cortex away from PUBLIC
-- =====================================================================
USE ROLE ACCOUNTADMIN;
REVOKE DATABASE ROLE SNOWFLAKE.CORTEX_USER FROM ROLE PUBLIC;
GRANT  DATABASE ROLE SNOWFLAKE.CORTEX_USER TO ROLE AI_ANALYST;
GRANT  DATABASE ROLE SNOWFLAKE.CORTEX_USER TO ROLE SALES_AGENT_APP;
GRANT  DATABASE ROLE SNOWFLAKE.CORTEX_USER TO ROLE AI_DEVELOPER;
ALTER ACCOUNT SET CORTEX_MODELS_ALLOWLIST = 'claude-sonnet-4-5,llama3.3-70b,snowflake-arctic-embed-l-v2.0';
-- Decide on cross-region inference explicitly (see Model governance):
ALTER ACCOUNT SET CORTEX_ENABLED_CROSS_REGION = 'DISABLED';

-- =====================================================================
-- 2. Containers: one AI database, managed-access schemas
-- =====================================================================
USE ROLE SYSADMIN;
CREATE DATABASE IF NOT EXISTS AI;
GRANT OWNERSHIP ON DATABASE AI TO ROLE AI_DEPLOYER COPY CURRENT GRANTS;
USE ROLE AI_DEPLOYER;
CREATE SCHEMA IF NOT EXISTS AI.AGENTS   WITH MANAGED ACCESS;
CREATE SCHEMA IF NOT EXISTS AI.SEARCH   WITH MANAGED ACCESS;
CREATE SCHEMA IF NOT EXISTS AI.SEMANTIC WITH MANAGED ACCESS;
CREATE SCHEMA IF NOT EXISTS AI.TOOLS    WITH MANAGED ACCESS;
CREATE SCHEMA IF NOT EXISTS AI.APPS     WITH MANAGED ACCESS;
CREATE SCHEMA IF NOT EXISTS AI.AUDIT    WITH MANAGED ACCESS;

-- Dedicated, budgeted compute
CREATE WAREHOUSE IF NOT EXISTS AGENT_WH WAREHOUSE_SIZE = 'SMALL'
  AUTO_SUSPEND = 60 AUTO_RESUME = TRUE INITIALLY_SUSPENDED = TRUE;

-- =====================================================================
-- 3. Access roles as database roles (travel with the database)
-- =====================================================================
CREATE DATABASE ROLE IF NOT EXISTS AI.DR_AGENT_USE;   -- run agents
CREATE DATABASE ROLE IF NOT EXISTS AI.DR_SEARCH_USE;  -- query search services
CREATE DATABASE ROLE IF NOT EXISTS AI.DR_SEMANTIC;    -- semantic views
CREATE DATABASE ROLE IF NOT EXISTS AI.DR_TOOLS;       -- custom tools
CREATE DATABASE ROLE IF NOT EXISTS AI.DR_BUILD;       -- create in DEV-like schemas

GRANT USAGE ON DATABASE AI TO DATABASE ROLE AI.DR_AGENT_USE;
GRANT USAGE ON SCHEMA AI.AGENTS TO DATABASE ROLE AI.DR_AGENT_USE;
GRANT USAGE ON FUTURE AGENTS IN SCHEMA AI.AGENTS TO DATABASE ROLE AI.DR_AGENT_USE;

GRANT USAGE ON DATABASE AI TO DATABASE ROLE AI.DR_SEARCH_USE;
GRANT USAGE ON SCHEMA AI.SEARCH TO DATABASE ROLE AI.DR_SEARCH_USE;
GRANT USAGE ON FUTURE CORTEX SEARCH SERVICES IN SCHEMA AI.SEARCH TO DATABASE ROLE AI.DR_SEARCH_USE;

GRANT USAGE ON DATABASE AI TO DATABASE ROLE AI.DR_SEMANTIC;
GRANT USAGE ON SCHEMA AI.SEMANTIC TO DATABASE ROLE AI.DR_SEMANTIC;
GRANT SELECT ON FUTURE SEMANTIC VIEWS IN SCHEMA AI.SEMANTIC TO DATABASE ROLE AI.DR_SEMANTIC;

GRANT USAGE ON DATABASE AI TO DATABASE ROLE AI.DR_TOOLS;
GRANT USAGE ON SCHEMA AI.TOOLS TO DATABASE ROLE AI.DR_TOOLS;
GRANT USAGE ON FUTURE PROCEDURES IN SCHEMA AI.TOOLS TO DATABASE ROLE AI.DR_TOOLS;
GRANT USAGE ON FUTURE FUNCTIONS  IN SCHEMA AI.TOOLS TO DATABASE ROLE AI.DR_TOOLS;

-- =====================================================================
-- 4. Functional roles get bundles of access roles
-- =====================================================================
GRANT DATABASE ROLE AI.DR_AGENT_USE  TO ROLE AI_ANALYST;
GRANT DATABASE ROLE AI.DR_SEARCH_USE TO ROLE AI_ANALYST;
GRANT DATABASE ROLE AI.DR_SEMANTIC   TO ROLE AI_ANALYST;
GRANT DATABASE ROLE AI.DR_TOOLS      TO ROLE AI_ANALYST;
GRANT DATABASE ROLE AI.DR_AGENT_USE  TO ROLE SALES_AGENT_APP;
GRANT DATABASE ROLE AI.DR_SEMANTIC   TO ROLE SALES_AGENT_APP;
GRANT USAGE ON WAREHOUSE AGENT_WH    TO ROLE AI_ANALYST;
GRANT USAGE ON WAREHOUSE AGENT_WH    TO ROLE SALES_AGENT_APP;

-- Base data: semantic views need SELECT on underlying tables for the caller
GRANT DATABASE ROLE SALES.DR_READ TO ROLE AI_ANALYST;      -- defined by the data domain team
GRANT DATABASE ROLE SALES.DR_READ TO ROLE SALES_AGENT_APP;
```

## Patterns that scale

| Pattern | When | How |
|---|---|---|
| **Role per agent audience** | Different user groups see different data | `FINANCE_AGENT_USERS`, `HR_AGENT_USERS`, each with its own access-role bundle and agent `USAGE` |
| **Agent object per audience** | The same tools, but different instructions or limits | Two `AGENT` objects with shared tools. Grant `USAGE` separately |
| **Search service per sensitivity tier** | Public, internal and confidential documents | `DOCS_PUBLIC`, `DOCS_INTERNAL`, `DOCS_CONFIDENTIAL` services with separate `USAGE` |
| **Domain-owned access roles** | Data mesh | Each domain database exposes `DR_READ` and `DR_SEMANTIC`. The AI platform only *consumes* them |
| **Environment parity** | DEV / TEST / PROD | Same role names with an environment suffix, objects deployed by `AI_DEPLOYER_<ENV>` from Git |
| **Break-glass** | Incidents | A disabled `AI_BREAKGLASS` user with MFA, used only with a ticket. Alert on login |

## Anti-patterns

- Granting `ACCOUNTADMIN` or `SYSADMIN` to a service user "to make the agent work".
- One `AI_ROLE` for every app: you lose attribution and least privilege.
- Agent objects owned by a person's role: ownership leaves when they do.
- `GRANT ALL ON SCHEMA ...` to developer roles in PROD.
- Relying on `instructions: "never reveal salaries"` instead of a masking policy.

## Verify what a role can do

```sql
SHOW GRANTS TO ROLE AI_ANALYST;
SHOW GRANTS TO DATABASE ROLE AI.DR_AGENT_USE;
SHOW GRANTS ON AGENT AI.AGENTS.SALES_ASSISTANT;
SHOW FUTURE GRANTS IN SCHEMA AI.AGENTS;

-- Who can run Cortex at all?
SHOW GRANTS OF DATABASE ROLE SNOWFLAKE.CORTEX_USER;

-- Effective role graph from ACCOUNT_USAGE (latency up to ~2h)
SELECT grantee_name, granted_on, name, privilege
FROM   SNOWFLAKE.ACCOUNT_USAGE.GRANTS_TO_ROLES
WHERE  deleted_on IS NULL
  AND  granted_on IN ('AGENT','CORTEX_SEARCH_SERVICE','SEMANTIC_VIEW','DATABASE_ROLE')
ORDER BY grantee_name;
```
