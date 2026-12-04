# Insurance distribution (IMO / FMO): AI agents for a national agent network

**Scenario.** An insurance marketing organization (IMO/FMO) distributes life, annuity, health and Medicare
products from 40+ carriers through a very large network of **independent agents** (hundreds of thousands
to millions of producers, organized in upline/downline hierarchies) across all 50 US states. The IMO earns
overrides on its agents' production. It competes on how fast it can **onboard** agents, how easily they can
**sell**, how accurately and quickly they're **paid**, and how well it keeps the network **compliant**.

| | |
|---|---|
| **Domain** | Insurance distribution: IMO, FMO, BGA, large agencies, carrier-owned distribution |
| **Users** | Independent agents (no Snowflake users), agency owners and uplines, IMO staff (contracting, commissions, compliance, marketing, service) |
| **Products** | Cortex Agents, Agents REST API, Cortex Search, Cortex Analyst and semantic views, AI Functions, Snowflake ML, Openflow, Snowpipe Streaming, Dynamic Tables, Streamlit, Horizon, AI Gateway, Guardrails, MCP gateway |
| **Autonomy** | L1 for advice and compliance; L2 for contracting and service actions; L3 within limits for lead routing |
| **Interactive board** | <a href="../../app/board.html?board=insurance-distribution">Open the Insurance Distribution board</a> |

!!! warning "Regulatory content is a starting point"
    Insurance distribution is regulated state by state, and for Medicare by CMS. Rules cited here (licensing and
    appointments, CMS marketing and call-recording requirements, TCPA consent, NAIC suitability and best interest)
    are summarized for architecture purposes. Have your compliance and legal teams confirm the controls for each
    product line and state.

## Why Snowflake fits this business

- **Many carriers, many formats.** Commission statements, case status, product guides and appointments
  arrive as PDFs, CSVs, EDI and APIs from every carrier. AI Functions turn documents into tables without
  per-carrier parsers.
- **Hierarchy-shaped data.** Every number (production, commissions, overrides, persistency) has to roll up and
  down a deep hierarchy. That's a natural fit for SQL, semantic views and row-access policies.
- **Identity at scale.** Most agents never get a Snowflake user. The architecture below serves them through
  the Agents REST API with a trusted, signed context, while staff and uplines use per-user OAuth.
- **Regulation.** PII, PHI for Medicare, call recordings and consent stay inside one governed perimeter, with
  masking, audit and retention.

## Architecture

```mermaid
flowchart LR
  SRC["<b>Sources</b><br/>• Carrier feeds: statements, case status, appointments<br/>• NIPR / state licensing<br/>• Agent portal & mobile events<br/>• Leads & consent (TCPA)<br/>• Call recordings<br/>• CRM, LMS, E&O, AML training"]
  ING["<b>Ingest</b><br/>• Openflow connectors & CDC<br/>• Stages for PDFs & audio<br/>• Snowpipe Streaming (leads, events)<br/>• Marketplace data"]
  STO["<b>Store & transform</b><br/>• Producer master + licenses<br/>• Hierarchy closure table<br/>• Commission ledger<br/>• Case pipeline · book of business<br/>• Dynamic Tables"]
  AI["<b>Cortex AI & ML</b><br/>• AI_EXTRACT / AI_TRANSCRIBE<br/>• Cortex Search: products, UW, rules<br/>• Semantic views: production, commissions<br/>• Snowflake ML: routing, lapse, attrition<br/>• Cortex Agents: 6 specialist agents"]
  SRV["<b>Serve</b><br/>• Agent portal & mobile (REST API)<br/>• Staff workbenches (Streamlit)<br/>• CoWork for IMO staff<br/>• CRM / dialer / carriers via MCP gateway"]
  CON["<b>Consume</b><br/>• Independent agents<br/>• Uplines & agency owners<br/>• Contracting · commissions<br/>• Compliance · marketing · service"]
  GOV["<b>Governance</b><br/>• Hierarchy row access · PII/PHI masking<br/>• Signed agent context · tool tiers<br/>• Guardrails · AI Gateway · audit"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV -.- STO
  GOV -.- AI
  GOV -.- SRV
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3,text-align:left
```

## The agent roster

Six specialist agents share one data foundation. A thin router in the portal backend picks the agent by
intent. Each agent has its own instructions, tools, budget and role.

| Agent | Audience | Tools | Autonomy |
|---|---|---|---|
| **Producer co-pilot** | Agents | Product and UW search (filtered by carrier and state), product availability (Analyst), quote API (via MCP gateway) | L1 |
| **Contracting agent** | Contracting staff, agents | Document extraction, license and appointment checks, carrier submission (approval required) | L2 |
| **Commission analyst** | Agents, uplines, commission ops | `my_commissions` tool, commission semantic view (staff), variance explainer | L1 |
| **Lead router** | System (no chat) | Deterministic eligibility procedure + ML score, consent check | L3 within limits |
| **Compliance reviewer** | Compliance, principals | Call transcripts, disclosure classifier, suitability rules search | L1 |
| **Service desk agent** | Agents | `my_cases`, `my_contracting`, `my_commissions`, KB search, ticket creation | L2 |

```mermaid
sequenceDiagram
  autonumber
  participant A as Agent (mobile app)
  participant BFF as Portal backend
  participant SF as Agents REST API
  participant AG as Service desk agent
  participant T as Owner-rights tools
  A->>BFF: "Why is my March commission from Carrier X lower?"
  BFF->>BFF: Authenticate agent (portal IdP) and mint signed context token
  BFF->>SF: :run (service user, token in request, SSE)
  SF->>AG: Orchestrate
  AG->>T: my_commissions(ctx_token, carrier, month)
  T->>T: Verify signature, resolve agent_id, apply hierarchy scope
  T-->>AG: Ledger lines + expected vs paid
  AG-->>BFF: Answer with variance reasons (chargeback on policy …123)
  BFF-->>A: Stream answer, offer "open a dispute"
```

## Identity at scale { #identity-at-scale }

Creating a Snowflake user for every independent agent isn't practical, and it isn't needed.

| Population | Size | Identity | Data scope enforced by |
|---|---|---|---|
| IMO staff | Hundreds to thousands | SSO + OAuth, per-user roles | RBAC, masking, row access |
| Agency owners / top uplines | Thousands | Per-user OAuth **or** portal identity | Hierarchy row-access policy (per-user) or signed context (portal) |
| Independent agents | Hundreds of thousands to millions | **Portal identity only** (agent IdP). Backend uses a service user | **Signed context token** verified inside owner's-rights tools |

**Signed context pattern.** The portal backend authenticates the agent, then creates a short-lived token,
HMAC-signed with a secret that is also stored as a Snowflake `SECRET`: `agent_id | scope | expiry`. The token
goes into the agent run. Every data tool is an owner's-rights procedure that **verifies the signature and
expiry** and derives the agent ID itself. The model can pass the token along but can't forge or alter it, so
prompt injection can't widen the scope.

```sql
CREATE SECRET dist.sec.ctx_hmac_key TYPE = GENERIC_STRING SECRET_STRING = '<rotated by vault>';

CREATE OR REPLACE PROCEDURE dist.tools.my_commissions(ctx_token STRING, carrier STRING, month DATE)
RETURNS VARIANT
LANGUAGE PYTHON RUNTIME_VERSION = '3.11'
PACKAGES = ('snowflake-snowpark-python')
SECRETS = ('k' = dist.sec.ctx_hmac_key)
HANDLER = 'run' EXECUTE AS OWNER
AS $$
import _snowflake, hmac, hashlib, base64, time, json
def verify(token):
    body, sig = token.rsplit(".", 1)
    key = _snowflake.get_generic_secret_string("k").encode()
    good = base64.urlsafe_b64encode(hmac.new(key, body.encode(), hashlib.sha256).digest()).decode().rstrip("=")
    if not hmac.compare_digest(good, sig):
        raise ValueError("bad token")
    ctx = json.loads(base64.urlsafe_b64decode(body + "==="))
    if ctx["exp"] < time.time():
        raise ValueError("expired")
    return ctx
def run(session, ctx_token, carrier, month):
    ctx = verify(ctx_token)
    rows = session.sql("""
        SELECT l.policy_no_masked, l.line_type, l.paid_amount, l.expected_amount, l.variance_reason
        FROM dist.core.commission_ledger l
        WHERE l.agent_id = ? AND l.carrier = ? AND l.statement_month = ?
        ORDER BY ABS(l.paid_amount - l.expected_amount) DESC LIMIT 50""",
        params=[ctx["agent_id"], carrier, month]).collect()
    session.sql("INSERT INTO dist.audit.tool_calls SELECT ?, 'my_commissions', CURRENT_TIMESTAMP()",
                params=[ctx["agent_id"]]).collect()
    return [r.as_dict() for r in rows]
$$;
```

!!! note "Why not one Snowflake user per agent?"
    User lifecycle at that scale (licensing churn, terminations), MFA and authentication policy, and cost
    attribution all get harder. Keep per-user identity for staff and the largest uplines. For everyone else,
    use the signed-context pattern with **narrow, parameterized tools**. Give the mass audience no free-form
    text-to-SQL.

## Hierarchy security (uplines see their downline) { #rbac-hierarchy }

Store the hierarchy as a **closure table** (every ancestor–descendant pair), refreshed by a Dynamic Table.
Then one row-access policy serves every fact table.

```sql
-- Every (ancestor, descendant) pair, including self; depth for override levels
CREATE OR REPLACE DYNAMIC TABLE dist.core.hierarchy_closure
  TARGET_LAG = '15 minutes' WAREHOUSE = dist_wh AS
WITH RECURSIVE h (ancestor_id, descendant_id, depth) AS (
  SELECT agent_id, agent_id, 0 FROM dist.core.producers
  UNION ALL
  SELECT h.ancestor_id, p.agent_id, h.depth + 1
  FROM h JOIN dist.core.producers p ON p.upline_id = h.descendant_id
)
SELECT * FROM h;

-- Staff with per-user identity map to an agent_id (agency owners) or to global roles
CREATE TABLE dist.sec.user_agent_map (user_name STRING, agent_id STRING);

CREATE OR REPLACE ROW ACCESS POLICY dist.sec.rap_downline AS (row_agent_id STRING) RETURNS BOOLEAN ->
  IS_ROLE_IN_SESSION('DIST_HOME_OFFICE')
  OR EXISTS (
    SELECT 1 FROM dist.sec.user_agent_map m
    JOIN dist.core.hierarchy_closure c ON c.ancestor_id = m.agent_id
    WHERE m.user_name = CURRENT_USER() AND c.descendant_id = row_agent_id);

ALTER TABLE dist.core.production       ADD ROW ACCESS POLICY dist.sec.rap_downline ON (writing_agent_id);
ALTER TABLE dist.core.commission_ledger ADD ROW ACCESS POLICY dist.sec.rap_downline ON (agent_id);
```

Cortex Analyst over `sv_production` now answers "top 10 producers in my downline by issued premium this
quarter" correctly for each agency owner. For portal-only uplines, the owner's-rights tools join the
closure table on the `agent_id` from the verified token.

Additional data protections:

- **Mask** client PII and PHI (SSN, DOB, health answers) for all AI roles. Agents see their own clients only
  through tools that return masked identifiers and the fields needed for the task.
- **Medicare data** follows your HIPAA/BAA scope. Keep PHI out of Cortex Search indexes. Index rules and
  product documents, not member records.
- Tag recordings, consent records and applications for **retention** according to the regulatory schedule for
  each line.

## Use-case deep dives

### 1 · Producer co-pilot { #1-producer-co-pilot }

- **Index** carrier product guides, field-underwriting guides and state availability notices in one Cortex
  Search service. Use attributes `carrier`, `product_line`, `state` and `effective_date`. The tool **always
  filters to the agent's licensed states and appointed carriers**, which come from the signed context, not the
  question.
- **Answer** "Which IUL products can I sell in Florida for a 62-year-old smoker with Type 2 diabetes?" by
  combining the availability semantic view, UW-guide retrieval, and a comparison table with citations.
- **Guardrails:** product information only, no tax or legal advice, a disclosure footer, and refusal when no
  cited source supports the answer. Log the question and sources for compliance review.

### 2 · Contracting & licensing { #2-contracting-licensing }

```sql
-- Extract onboarding documents into structured checks
CREATE OR REPLACE DYNAMIC TABLE dist.contracting.doc_facts
  TARGET_LAG = '10 minutes' WAREHOUSE = dist_wh AS
SELECT d.packet_id, d.relative_path,
       AI_CLASSIFY(TO_FILE('@dist.contracting.inbound', d.relative_path),
                   ['eo_certificate','aml_certificate','license','w9','direct_deposit','other']):labels[0]::STRING AS doc_type,
       AI_EXTRACT(file => TO_FILE('@dist.contracting.inbound', d.relative_path),
                  responseFormat => ['name','npn','state','license_number','expiration_date','coverage_amount']) AS f
FROM DIRECTORY(@dist.contracting.inbound) d;

-- Ready-to-sell = active license + line of authority + appointment + E&O + AML, per state x carrier x product
CREATE OR REPLACE DYNAMIC TABLE dist.core.ready_to_sell
  TARGET_LAG = '15 minutes' WAREHOUSE = dist_wh AS
SELECT l.agent_id, l.state, a.carrier, a.product_line
FROM dist.core.licenses l
JOIN dist.core.appointments a ON a.agent_id = l.agent_id AND a.state = l.state AND a.status = 'ACTIVE'
JOIN dist.ref.loa_product_map m ON m.line_of_authority = l.line_of_authority  -- e.g. LIFE -> IUL, TERM
                               AND m.product_line = a.product_line
JOIN dist.core.producers p    ON p.agent_id = l.agent_id
WHERE l.status = 'ACTIVE'
  AND p.eo_expiration > CURRENT_DATE() AND p.aml_training_valid;
```

The contracting agent explains what's missing ("Texas appointment with Carrier X pending; E&O expires in
12 days") and drafts the carrier submission. A contracting specialist approves before anything is sent.

### 3 · Commissions { #3-commissions }

1. **Extract** every carrier statement (PDF, CSV or EDI) into `commission_ledger` with `AI_EXTRACT`, using a
   schema for each statement family.
2. **Compute expected** commissions from contracts, schedules and the hierarchy (overrides per level, from the
   closure table's `depth`).
3. **Reconcile** expected vs paid in a Dynamic Table. Variance reasons come from rules (chargeback, rate
   change, split case) first, then `AI_CLASSIFY` for the remainder.
4. **Serve** agents through `my_commissions`, and commission ops through the semantic view and a dispute
   workbench.

### 4 · Lead routing { #4-lead-routing }

Routing is **deterministic and auditable**. The LLM doesn't choose the agent:

```sql
CREATE OR REPLACE PROCEDURE dist.routing.route_lead(lead_id STRING)
RETURNS VARIANT LANGUAGE SQL EXECUTE AS OWNER AS
$$
DECLARE chosen STRING;
BEGIN
  -- consent is mandatory for outbound contact
  IF (NOT EXISTS (SELECT 1 FROM dist.core.consent c JOIN dist.core.leads l ON l.contact_id = c.contact_id
                  WHERE l.lead_id = :lead_id AND c.channel = 'PHONE' AND c.revoked_at IS NULL)) THEN
    RETURN OBJECT_CONSTRUCT('status','blocked','why','no valid consent');
  END IF;
  SELECT r.agent_id INTO :chosen
  FROM dist.core.leads l
  JOIN dist.core.ready_to_sell r ON r.state = l.state AND r.product_line = l.product_line
  JOIN dist.routing.agent_capacity cap ON cap.agent_id = r.agent_id AND cap.open_leads < cap.max_leads
  JOIN dist.routing.conversion_scores s ON s.agent_id = r.agent_id AND s.product_line = l.product_line
  WHERE l.lead_id = :lead_id
  ORDER BY s.score DESC, cap.open_leads ASC
  LIMIT 1;
  INSERT INTO dist.routing.assignments(lead_id, agent_id, assigned_at, reason)
    SELECT :lead_id, :chosen, CURRENT_TIMESTAMP(), 'eligible+capacity+score';
  RETURN OBJECT_CONSTRUCT('status','assigned','agent_id', :chosen);
END;
$$;
```

Snowflake ML maintains `conversion_scores`. `AI_CLASSIFY` can label lead intent from free-text forms. The
**eligibility join** guarantees that no lead ever reaches an unlicensed or unappointed agent.

### 5 · Compliance: calls, suitability and marketing { #5-compliance }

| Control | Implementation |
|---|---|
| Required disclosures on Medicare and annuity calls | `AI_TRANSCRIBE` → `AI_CLASSIFY` per required statement → missing-disclosure flags with timestamps |
| Prohibited statements | Classifier for pressure tactics, misleading claims and unapproved terms. Route to a principal |
| Suitability / best interest | `AI_EXTRACT` client profile → rule checks (age, liquidity, surrender period, replacement) → reviewer note |
| Marketing materials | Pre-screen against rules plus an approved-template library, and track filing or approval IDs |
| Consent (TCPA) | A consent table checked by routing and outreach procedures. Revocations apply within minutes |
| Recording retention | Stage lifecycle and tags per line of business and regulator schedule |

## Governance & security summary

- **Roles:** `DIST_HOME_OFFICE`, `DIST_CONTRACTING`, `DIST_COMMISSIONS`, `DIST_COMPLIANCE`, `DIST_UPLINE`
  (per-user), `DIST_PORTAL_APP` (service user for the agent portal; key-pair, network-policy pinned).
- **Tools:** everything the portal agents call is an owner's-rights procedure with signed context, limits and
  an audit row. The portal role has no direct table access.
- **Guardrails** on, **AI Gateway** budgets per agent population, and **evaluations** with hierarchy-leak and
  cross-agent-leak tests in CI. See [LLMOps](../build/llmops-cicd.md).
- More detail: [RBAC model](../security/rbac-model.md) · [Agent & tool security](../security/agent-tool-security.md) ·
  [Customer-facing agent app](../build/external-agent-app.md).

## KPIs

| Area | KPI |
|---|---|
| Growth | Speed to lead, lead-to-app conversion, quote-to-app rate, writing-agent ratio |
| Operations | Days to ready-to-sell, NIGO rate, days to placement, auto-reconciled commission share |
| Experience | Service containment, agent NPS, commission disputes per 1k agents |
| Risk | Ineligible assignments (0), disclosure miss rate, complaints, rapid disenrollments |
| Cost | AI credits per active agent, cost per contracted agent, cost per reconciled statement |

## Rollout plan

| Phase | Scope | Exit criteria |
|---|---|---|
| 0 · Foundation (6–8 weeks) | Producer master, licenses and appointments, hierarchy closure, commission ledger, governance | Ready-to-sell table matches contracting system ≥ 99.5% |
| 1 · Staff copilots | Commission analyst and upline analytics for staff and top uplines (per-user OAuth). Compliance call review | Evals ≥ target; zero hierarchy leaks in tests |
| 2 · Agent self-service | Portal service desk and producer co-pilot with signed context, starting with a pilot cohort | Containment ≥ 40%; no cross-agent data exposure |
| 3 · Automation | Lead routing at L3 within limits; contracting agent at L2 | Ineligible assignments = 0 for 60 days |
| 4 · Scale | All agents, all carriers; marketing pre-review; persistency | Cost per active agent within budget |

Related: the [Insurance Distribution industry page](../industries/insurance-distribution.md) has a swim-lane
diagram for each of its 12 use cases.
