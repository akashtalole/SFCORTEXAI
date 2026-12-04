# Observability & evaluations

Snowflake splits agent quality work into **live observability** (what happened in production) and **batch
evaluations** (how good is this agent version). AI Observability went <span class="status ga">GA</span> on
31 Jul 2025, building on TruLens.

| | Live monitoring | Evaluations |
|---|---|---|
| Purpose | Debug real conversations | Score an agent on a dataset before or after deploy |
| Data | Threads, turns, **spans** (planning, tool calls, LLM calls) | Golden questions, synthetic queries, imported production queries |
| Metrics | Latency, token usage, errors, user feedback | Answer correctness, groundedness, relevance, tool-selection accuracy, **custom LLM judges** |
| UI | Snowsight → Agent → **Monitoring/Observability** tab | Snowsight → Agent → **Evaluations** tab |
| SQL | `GET_AI_OBSERVABILITY_EVENTS` | `GET_AI_OBSERVABILITY_LOGS` |

## Where traces live

Agents deployed through the **Agent API** or **CoWork** automatically log threads, turns and execution spans to:

```
SNOWFLAKE.LOCAL.AI_OBSERVABILITY_EVENTS
```

```sql
-- Illustrative: recent agent spans for one agent
SELECT *
FROM TABLE(SNOWFLAKE.LOCAL.GET_AI_OBSERVABILITY_EVENTS(
        'ANALYTICS', 'AGENTS', 'REVENUE_ANALYST', 'CORTEX AGENT'))
WHERE timestamp >= DATEADD(hour, -24, CURRENT_TIMESTAMP())
ORDER BY timestamp DESC
LIMIT 100;
```

!!! note
    Telemetry is **best-effort**: a span can occasionally be dropped or arrive late. Don't use it as a
    billing-grade ledger. Use the usage-history views for cost.

## Usage & token views

| View | Contents |
|---|---|
| `SNOWFLAKE.ACCOUNT_USAGE.CORTEX_AGENT_USAGE_HISTORY` | One row per agent call: input, output, cache-read and cache-write tokens, credits per category |
| `SNOWFLAKE.ACCOUNT_USAGE.AI_GATEWAY_USAGE_HISTORY` | Gateway inference usage by user and model (also in `ORGANIZATION_USAGE`) |
| Cortex Analyst / Search / AI Functions usage views | Per-service consumption that agents trigger |

## Evaluation workflow

```mermaid
flowchart LR
  D[Build eval set<br/>golden Qs + expected answers] --> S[+ synthetic queries<br/>from agent config]
  S --> P[+ sampled production queries<br/>from monitoring]
  P --> R[Run evaluation<br/>agent version N]
  R --> J[LLM judges + exact checks<br/>correctness · groundedness · tool choice]
  J --> C{Meets threshold?}
  C -->|yes| PROMOTE[Promote to PROD]
  C -->|no| FIX[Fix: semantic view, verified queries,<br/>tool descriptions, instructions]
  FIX --> R
```

**What to measure for data agents**

- **SQL correctness**: compare result sets with verified answers, not SQL text.
- **Tool-selection accuracy**: did it pick Analyst vs Search correctly?
- **Groundedness and citations** for search answers.
- **Refusal correctness**: out-of-scope questions should be declined.
- **Cost and latency per answer**: tokens and seconds, tracked over versions.

## Integrations

AI Observability is built on **OpenTelemetry**-style spans and **TruLens**. TruLens can also instrument
*external* agents (LangGraph etc.) and log into Snowflake. Third-party observability tools (Datadog, Arize,
LangSmith) can consume exported events.
