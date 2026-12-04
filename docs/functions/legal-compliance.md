# Legal, Risk & Compliance

Contract, regulatory and policy use cases with strong citation requirements.

<a class="md-button md-button--primary" href="../../app/board.html?board=legal-compliance">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Contract intelligence & obligation tracking](#contract-intelligence) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Regulatory change management](#reg-change) | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) |
| [eDiscovery & investigation triage](#ediscovery) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Privacy DSAR fulfilment](#privacy-dsar) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |

## Contract intelligence & obligation tracking { #contract-intelligence }

**Problem.** Obligations, renewals and risky clauses are buried in thousands of contracts.

**Value.** Extract key terms and obligations, search clauses, and alert on renewals and deviations.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Contract repository<br/>• Clause library"]
  ING["<b>② Ingest</b><br/>• Openflow - SharePoint / CLM"]
  STO["<b>③ Store & transform</b><br/>• Stage - contracts<br/>• Obligations table"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• AI_EXTRACT - terms<br/>• Cortex Search - clauses<br/>• Cortex Agent - legal"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Legal app"]
  CON["<b>⑥ Consume</b><br/>• Legal ops<br/>• Procurement"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=legal-compliance&amp;uc=contract-intelligence">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT · AI_EXTRACT - terms · Cortex Search - clauses · Cortex Agent - legal |
| KPIs | Review time per contract · Missed renewals |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Regulatory change management { #reg-change }

**Problem.** New regulations must be mapped to policies and controls quickly.

**Value.** Summarize regulatory updates, map them to internal policies, and draft gap analyses.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Regulator publications<br/>• Internal policies<br/>• Control library"]
  ING["<b>② Ingest</b><br/>• Marketplace data<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Stage - regulations"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - regulations and policies<br/>• Cortex Agent - gap analysis"]
  SRV["<b>⑤ Serve</b><br/>• GRC tool via MCP<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Compliance officers"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=legal-compliance&amp;uc=reg-change">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Cortex Search - regulations and policies · Cortex Agent - gap analysis |
| KPIs | Time to impact assessment |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## eDiscovery & investigation triage { #ediscovery }

**Problem.** Reviewing large communication sets for matters is slow and costly.

**Value.** Classify relevance and privilege, cluster themes and summarize threads for reviewers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Email exports<br/>• Chat exports<br/>• Documents"]
  ING["<b>② Ingest</b><br/>• Stage uploads"]
  STO["<b>③ Store & transform</b><br/>• Message tables with legal hold"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - relevance and privilege<br/>• AI_SUMMARIZE<br/>• Cortex Search"]
  SRV["<b>⑤ Serve</b><br/>• Review app"]
  CON["<b>⑥ Consume</b><br/>• Legal reviewers"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=legal-compliance&amp;uc=ediscovery">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| Cortex AI & ML | AI_CLASSIFY - relevance and privilege · AI_SUMMARIZE · Cortex Search |
| KPIs | Documents reviewed per hour · Review cost |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)

## Privacy DSAR fulfilment { #privacy-dsar }

**Problem.** Data subject requests require hunting across many systems.

**Value.** Locate a person's data with classification tags, compile the response and propose deletions for approval.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Classified tables (tags)<br/>• Request intake<br/>• System inventory"]
  ING["<b>② Ingest</b><br/>• Openflow - ticketing"]
  STO["<b>③ Store & transform</b><br/>• DSAR case tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Horizon classification lookup<br/>• Cortex Agent - DSAR (SQL tools)<br/>• AI_COMPLETE - response letter"]
  SRV["<b>⑤ Serve</b><br/>• Privacy workbench Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Privacy office"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=legal-compliance&amp;uc=privacy-dsar">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Horizon classification lookup · Cortex Agent - DSAR (SQL tools) · AI_COMPLETE - response letter |
| KPIs | Days to fulfil · Requests per FTE |

**Related quickstarts**

- [Getting Started with Horizon Data Governance](https://github.com/Snowflake-Labs/sfguide-getting-started-with-horizon-data-governance-in-snowflake)
