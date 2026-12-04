# Cost & pricing

!!! info "Always check the current consumption table"
    Rates per model are published in the **Snowflake Service Consumption Table** (AI section). Numbers here
    are structural, plus examples drawn from public sources. They are not quotes.

## AI Credits

- Snowflake bills AI features in **AI Credits**, a currency separate from Platform (compute) Credits.
- AI Credits have **flat pricing regardless of edition or region**. Snowflake's docs use **$2.00 per AI Credit**
  (global routing) in a worked example, against $3.00 per Platform Credit in the same example.
- There is **no separate fee** for gateway dynamic routing. You pay for the tokens of the selected model.

## What an agent request costs

Agent cost is **additive** across everything it touches:

```mermaid
flowchart LR
  Q[1 agent request] --> O[Orchestration tokens<br/>AI Credits per M tokens<br/>rate depends on model]
  Q --> A[Cortex Analyst<br/>per message + warehouse for SQL]
  Q --> S[Cortex Search<br/>query embedding tokens + serving]
  Q --> W[Virtual warehouse compute<br/>tool SQL, custom tools]
  Q --> C[Code sandbox / web search<br/>if used]
```

| Component | Billing basis |
|---|---|
| Orchestration | AI Credits per million tokens (input, output, cache read/write), **model-dependent** |
| Cortex Analyst | Per-message/token charges + **warehouse** time for generated SQL |
| Cortex Search | Query embedding tokens + service serving/indexing costs |
| Custom tools | Warehouse compute (and external API costs) |
| Gateway inference | AI Credits per million tokens of the routed model |

A secondary source cites **~1.95 AI Credits per million tokens** for a Claude Sonnet-class model through
Cortex Agents. Verify against the consumption table.

## Controls

| Control | Scope | Notes |
|---|---|---|
| `orchestration.budget` (seconds, tokens) | Per request | Stops runaway loops. Covers orchestrator tokens only |
| **Resource budgets for Cortex Agents** | Agent / account | Spend limits across agents |
| **Gateway budgets & quotas** | Users, tagged teams | Periodic evaluation (≤ ~6.5 h, ~1 h low-latency) |
| Snowflake Budgets | Account / custom groups | General spend alerts |
| Model RBAC | Role | Keep expensive frontier models for roles that need them |
| Dynamic routing `auto` | Request | Cheaper models for easy requests |
| Warehouse sizing | Tool SQL | Dedicated XS–S warehouse for agents, with auto-suspend |

## FinOps queries

```sql
-- Top agents by AI credits, last 30 days (column names illustrative)
SELECT agent_database_name || '.' || agent_schema_name || '.' || agent_name AS agent,
       COUNT(*)                     AS calls,
       SUM(token_credits)           AS ai_credits,
       AVG(total_tokens)            AS avg_tokens_per_call
FROM   SNOWFLAKE.ACCOUNT_USAGE.CORTEX_AGENT_USAGE_HISTORY
WHERE  start_time >= DATEADD(day, -30, CURRENT_TIMESTAMP())
GROUP  BY 1
ORDER  BY ai_credits DESC;
```

## Cost-optimization playbook

1. **Semantic views with verified queries** cut orchestration retries, which is the biggest hidden cost.
2. **Return compact tool outputs**: top-N rows and summaries, not raw dumps.
3. **Cap budgets** per agent based on p95 of evaluation runs, plus headroom.
4. **Use `auto` routing** for chat and coding, and pin cheaper models where quality is proven.
5. **Cache-friendly prompts**: stable instructions benefit from prompt caching (tracked as cache-read tokens).
6. **One service user per app** so every credit has an owner.
7. **Dashboards**: Snowflake publishes an *AI Cost Dashboard* developer guide built on usage views.
