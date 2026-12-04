# 10. Agent products in the Snowflake Marketplace

**Problem.** Data providers (market data, ESG, healthcare reference, geospatial) sell datasets, but consumers
struggle to use them. Providers want to sell **answers and workflows**, not just tables.

**Goal.** Package **Cortex Agents + MCP servers + semantic views** inside a **Snowflake Native App**
(supported since Aug 2026). Consumers install a ready-made *agent product* that runs in **their** account, on
the provider's data joined with their own.

## Architecture

```mermaid
flowchart LR
  subgraph Provider account
    PD[(Licensed dataset)]
    PKG[Native App package<br/>semantic views · search services ·<br/>agent specs · MCP server · skills]
  end
  PKG -->|Marketplace listing| INST
  subgraph Consumer account
    INST[Installed app]
    INST --> AG[Provider's Agent<br/>e.g. ESG Risk Analyst]
    INST --> MCP[App MCP server<br/>CORTEX_AGENT_RUN · SEARCH]
    CD[(Consumer's own data<br/>granted via references)] --> AG
    CW[Consumer CoWork] --> AG
    EXT[Consumer's Claude / Copilot] --> MCP
  end
```

## What the provider ships

| Asset | Purpose |
|---|---|
| Semantic views over the provider data | Accurate text-to-SQL without consumer modelling work |
| Cortex Search over methodology docs | Cited answers about how metrics are computed |
| Agent spec(s) with domain instructions | The provider's expertise, encoded |
| MCP server (no `SYSTEM_EXECUTE_SQL`, which Native Apps don't support) | Use from the consumer's AI tools |
| Skills | Repeatable workflows (for example "portfolio ESG screen") for CoWork and CoCo |
| Reference requests | Consumer grants access to *their* tables (for example portfolio holdings) for joins |

## Example: ESG risk analyst agent

A consumer asks in CoWork: *"Which holdings in my EU equity portfolio have rising controversy scores and weak
transition plans?"*

1. The agent joins the consumer's `holdings` table (granted through an app reference) with the provider's ESG
   semantic view.
2. It searches the provider's methodology docs to explain the score definitions.
3. It returns a ranked table, citations and a chart, and can be scheduled as a CoWork automation.

## Commercial & governance notes

- **Data never leaves the consumer account**. The app runs there, which simplifies procurement and security
  review.
- **Consumer pays compute and AI credits** for agent runs in their account. Monetize the listing separately.
- Version agent specs with the app. Run the provider's evaluation suite before each release.
- Respect consumer guardrail settings and gateway policies. Do not hard-pin models the consumer's region or
  RBAC may not allow.
