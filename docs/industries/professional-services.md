# Professional Services

Consulting, legal, accounting and agencies: knowledge reuse and utilization.

<a class="md-button md-button--primary" href="../../app/board.html?board=professional-services">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [RFP & proposal response agent](#rfp-response) | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Expertise & knowledge reuse finder](#expertise-finder) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Engagement margin & utilization analyst](#engagement-margin) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) |

## RFP & proposal response agent { #rfp-response }

**Problem.** Proposal teams rewrite the same answers for every RFP.

**Value.** Answer RFP questions from approved content and past wins, with confidence and reviewer routing.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• RFP documents<br/>• Answer library<br/>• Past proposals"]
  ING["<b>② Ingest</b><br/>• Stage - documents<br/>• Openflow - SharePoint"]
  STO["<b>③ Store & transform</b><br/>• Content library tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - questions<br/>• Cortex Search - answer library<br/>• Cortex Agent - proposal writer"]
  SRV["<b>⑤ Serve</b><br/>• Proposal workspace (Streamlit)"]
  CON["<b>⑥ Consume</b><br/>• Bid managers<br/>• SMEs"]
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

<a class="sf-board-link" href="../../app/board.html?board=professional-services&amp;uc=rfp-response">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_EXTRACT - questions · Cortex Search - answer library · Cortex Agent - proposal writer |
| KPIs | Hours per RFP · Win rate |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Expertise & knowledge reuse finder { #expertise-finder }

**Problem.** Teams can't find colleagues or deliverables that solved a problem before.

**Value.** Search past deliverables and staffing history to recommend experts and reusable assets.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Deliverables<br/>• Staffing and timesheets<br/>• CVs"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Knowledge tables with ACLs"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - deliverables (ACL filtered)<br/>• Semantic view - staffing"]
  SRV["<b>⑤ Serve</b><br/>• Teams via MCP<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Consultants"]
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

<a class="sf-board-link" href="../../app/board.html?board=professional-services&amp;uc=expertise-finder">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Cortex Search - deliverables (ACL filtered) · Semantic view - staffing |
| KPIs | Reuse rate · Time to staff |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Engagement margin & utilization analyst { #engagement-margin }

**Problem.** Partners discover margin erosion only at project close.

**Value.** Ask questions about utilization, write-offs and margin trends, with early-warning alerts.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Timesheets<br/>• Billing<br/>• Project plans"]
  ING["<b>② Ingest</b><br/>• Openflow CDC"]
  STO["<b>③ Store & transform</b><br/>• PSA mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - engagements<br/>• Cortex Analyst<br/>• Snowflake ML - overrun risk"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Alerts"]
  CON["<b>⑥ Consume</b><br/>• Partners<br/>• Practice leads"]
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

<a class="sf-board-link" href="../../app/board.html?board=professional-services&amp;uc=engagement-margin">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | Semantic view - engagements · Cortex Analyst · Snowflake ML - overrun risk |
| KPIs | Realization rate · Utilization |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
