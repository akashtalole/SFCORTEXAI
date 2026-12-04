# 8. Enterprise AI control tower ("agents that govern agents")

**Problem.** By late 2026, large enterprises run hundreds of agents across Snowflake (CoWork, CoCo, custom
Cortex Agents) and outside it (Claude Code, Cursor, Copilot, LangGraph apps). The CISO, CFO and CDO each ask:
*What agents exist? What do they cost? What did they touch? Are they safe?*

**Goal.** A **control tower**: a governed data product plus a set of agents that continuously monitor AI usage
from Cortex AI Gateway, MCP gateway, observability and usage telemetry, and that **recommend or enforce**
policy.

## Architecture

```mermaid
flowchart TB
  subgraph Telemetry
    G1[AI_GATEWAY_USAGE_HISTORY]
    G2[CORTEX_AGENT_USAGE_HISTORY]
    G3[AI_OBSERVABILITY_EVENTS]
    G4[MCP gateway audit logs]
    G5[ACCESS_HISTORY / QUERY_HISTORY]
    G6[Guardrail detections]
  end
  Telemetry --> DT[Dynamic tables<br/>ai_ops.inventory · ai_ops.spend · ai_ops.risk]
  DT --> SV[sv_ai_ops semantic view]
  SV --> FA[FinOps Agent]
  SV --> SA[Security Agent]
  SV --> QA[Quality Agent]
  FA & SA & QA --> REC[(recommendations)]
  REC --> APPR[Platform owner approval]
  APPR --> ENF[Enforcement SPs<br/>revoke gateway USAGE · adjust budgets ·<br/>pin model · disable tool]
  SV --> CW[CoWork: exec Q&A<br/>'What did AI cost Marketing in Q3?']
```

## Agent responsibilities

| Agent | Detects | Recommends / enforces |
|---|---|---|
| **FinOps** | Spend anomalies by user, team or app. Expensive models on easy tasks. Budget burn rate | Switch to `auto` routing, tighten budgets, move apps to dedicated service users |
| **Security** | Guardrail hit spikes, unusual tool calls, PII-heavy queries, new unmanaged agents (direct provider egress), dormant agents with broad roles | Revoke gateway `USAGE`, disable tools, require approval policies on the MCP gateway, rotate credentials |
| **Quality** | Rising error or empty-answer rates, negative feedback, drift after model changes | Trigger an evaluation run, roll back the agent spec version, add verified queries |

## Data product sketch

```sql
CREATE OR REPLACE DYNAMIC TABLE ai_ops.core.daily_spend
  TARGET_LAG = '1 hour' WAREHOUSE = ai_ops_wh AS
SELECT DATE_TRUNC('day', start_time)        AS day,
       user_name,
       COALESCE(t.tag_value, 'untagged')    AS cost_center,
       model_name,
       SUM(credits)                         AS ai_credits,
       SUM(input_tokens + output_tokens)    AS tokens
FROM SNOWFLAKE.ACCOUNT_USAGE.AI_GATEWAY_USAGE_HISTORY g        -- columns illustrative
LEFT JOIN SNOWFLAKE.ACCOUNT_USAGE.TAG_REFERENCES t
  ON t.object_name = g.user_name AND t.domain = 'USER' AND t.tag_name = 'COST_CENTER'
GROUP BY ALL;
```

## Enforcement design

- Enforcement SPs run with a **dedicated admin role**, called only after approval (L2). Safe, reversible
  actions (for example lowering a budget threshold alert) may run at L3.
- Every enforcement writes a change record (who, what, why, rollback command).
- The control tower's own agents are governed too: budgets, guardrails and evaluations. No unchecked
  power to revoke production access.

## Executive questions it answers

- "Top 10 AI cost drivers this month, and what changed vs last month?"
- "Which agents can reach PII, and who used them this week?"
- "How many third-party coding agents bypass the gateway?"
- "Did quality drop after last Tuesday's model routing change?"
