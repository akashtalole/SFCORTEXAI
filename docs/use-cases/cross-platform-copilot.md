# 9. Cross-platform enterprise copilot

**Problem.** Employees live in Microsoft 365 (Teams, Outlook, Copilot). Governed analytics lives in Snowflake,
some operational data in Microsoft Fabric, and documents in SharePoint. Users want **one assistant**.

**Goal.** **Microsoft 365 Copilot / Foundry** is the orchestrator and user surface. **Snowflake Cortex
Agents** are governed data specialists reached through **managed MCP** with **per-user OAuth**, so Snowflake
RBAC applies to every answer.

## Architecture

```mermaid
flowchart LR
  U[Employee in Teams / M365 Copilot] --> O[Foundry orchestrator agent]
  O -->|Graph| SP[SharePoint / Outlook]
  O -->|Fabric data agent| FB[Fabric]
  O -->|MCP + OAuth user token| MCP[Snowflake managed MCP<br/>finance-mcp · sales-mcp]
  MCP --> A1[Finance Cortex Agent]
  MCP --> A2[Sales Cortex Agent]
  A1 & A2 --> SFD[(Snowflake governed data)]
  subgraph ID[Identity]
    E[Entra ID] -->|federated SSO / External OAuth| SFO[Snowflake OAuth]
  end
```

## Key design points

1. **Identity propagation.** Entra ID → Snowflake External OAuth, so the MCP call carries the *employee's*
   identity, and their Snowflake role filters rows and masks columns.
2. **Expose agents, not SQL.** Each MCP server exposes only `CORTEX_AGENT_RUN` tools, so the Microsoft
   orchestrator can't bypass Snowflake's semantic layer and instructions.
3. **Routing descriptions.** The Foundry orchestrator chooses between Fabric, Snowflake and SharePoint based
   on tool descriptions. Write them as clear domain contracts ("Finance actuals, budgets, forecasts:
   system of record Snowflake").
4. **Answer provenance.** Snowflake agents return citations and the generated SQL, and the orchestrator must
   keep them in the final answer.

## MCP server per domain

```sql
CREATE OR REPLACE MCP SERVER fin.mcp.finance_mcp FROM SPECIFICATION $$
tools:
  - name: finance-agent
    type: CORTEX_AGENT_RUN
    identifier: FIN.AGENTS.FINANCE_ANALYST
    title: Finance Analyst
    description: >
      Governed answers on actuals, budget, forecast, opex and headcount cost
      (system of record: Snowflake). Returns tables, SQL and citations.
$$;
GRANT USAGE ON MCP SERVER fin.mcp.finance_mcp TO ROLE fin_readers;
```

## Pitfalls

| Pitfall | Mitigation |
|---|---|
| Service-account MCP connection (everyone sees everything) | Per-user OAuth only. PATs for dev only |
| Double orchestration latency (Foundry → Cortex Agent → tools) | Lean Snowflake agents, budgets, fast models for routing |
| Conflicting numbers between Fabric and Snowflake | Declare a system of record per metric in tool descriptions |
| Untraceable cross-platform answers | Correlate the Foundry trace ID with Snowflake observability (pass it as a request attribute) |
