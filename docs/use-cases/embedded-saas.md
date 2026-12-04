# 7. Multi-tenant embedded analytics agent

**Problem.** A SaaS vendor wants an "Ask your data" assistant inside its product for thousands of customer
tenants. End users have **no Snowflake accounts**. Tenant isolation, per-tenant cost and predictable latency
are non-negotiable.

## Architecture

```mermaid
flowchart LR
  U[Tenant user] --> FE[Product UI]
  FE --> BE[Vendor backend<br/>authN/Z · rate limits · tenant plan]
  BE -->|REST :run + thread + tenant context| AG[Analytics Agent]
  AG --> SV[sv_product_analytics]
  SV --> D[(Multi-tenant tables<br/>ROW ACCESS POLICY on tenant_id)]
  AG -.usage.-> U1[(CORTEX_AGENT_USAGE_HISTORY)]
  BE -.request log: tenant_id, run_id.-> U2[(app.agent_requests)]
  U1 & U2 --> BILL[Per-tenant cost & metering]
```

## Tenant isolation: data layer, never prompts

```sql
-- Tenant context is set per request by the backend (e.g. session/query tag or a
-- per-request variable passed to the agent run). Illustrative policy:
CREATE OR REPLACE ROW ACCESS POLICY app.sec.tenant_rap
AS (tenant_id STRING) RETURNS BOOLEAN ->
  tenant_id = SYS_CONTEXT('SNOWFLAKE$SESSION', 'QUERY_TAG')   -- or a mapping-table lookup
  OR IS_ROLE_IN_SESSION('APP_ADMIN');

ALTER TABLE app.core.events ADD ROW ACCESS POLICY app.sec.tenant_rap ON (tenant_id);
```

!!! danger "Anti-pattern"
    Never isolate tenants with an instruction like *"only answer about tenant 42"*. Prompts are not a
    security boundary. Enforce isolation with **row-access policies**, and pick a context mechanism you have
    verified propagates to the SQL the agent generates. Test it with adversarial cross-tenant questions in
    your evaluation suite.

## Why REST and not MCP

| Requirement | REST API |
|---|---|
| End users without Snowflake identities | ✅ the backend carries identity and context |
| Streaming tokens to the UI | ✅ SSE |
| Conversation memory | ✅ server-side threads |
| Long reports | ✅ background runs |
| Per-request variables (tenant, locale, plan) | ✅ |

## Plan-based capability tiers

| Plan | Model | Tools | Budget per request |
|---|---|---|---|
| Free | Small model (pinned) | Analyst only | 8k tokens, 20 s |
| Pro | `auto` routing | Analyst + docs search | 16k tokens, 45 s |
| Enterprise | `auto` + code sandbox | + charts, exports, background reports | 32k tokens, 5 min background |

You can implement tiers as **separate agent objects** (for example `ANALYTICS_FREE`, `ANALYTICS_PRO`) that
the backend selects per tenant plan.

## Metering

Join `CORTEX_AGENT_USAGE_HISTORY` (credits per call) to the backend's request log on run or request ID to get
**per-tenant cost**. Feed that into usage-based pricing or fair-use limits.

## KPIs

- Weekly active tenants using the assistant.
- p95 latency to first token.
- Gross margin per AI request (credits cost vs. plan price).
- Cross-tenant leakage tests: **0 failures** (release gate).
