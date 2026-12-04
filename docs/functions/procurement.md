# Procurement & Sourcing

Sourcing events, supplier risk and negotiations.

<a class="md-button md-button--primary" href="../../app/board.html?board=procurement">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Supplier bid evaluation](#rfp-evaluation) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |
| [Supplier risk monitoring](#supplier-risk) | [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L1 · Recommend | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Negotiation preparation brief](#negotiation-prep) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

## Supplier bid evaluation { #rfp-evaluation }

**Problem.** Comparing supplier bids across long documents is slow and inconsistent.

**Value.** Extract bid terms into a comparison matrix, score them against criteria and flag deviations.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Supplier bids<br/>• RFQ criteria"]
  ING["<b>② Ingest</b><br/>• Stage - bids"]
  STO["<b>③ Store & transform</b><br/>• Sourcing event tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - prices and terms<br/>• AI_COMPLETE - deviation notes<br/>• Cortex Agent - evaluator"]
  SRV["<b>⑤ Serve</b><br/>• Sourcing Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Category managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=procurement&amp;uc=rfp-evaluation">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_EXTRACT - prices and terms · AI_COMPLETE - deviation notes · Cortex Agent - evaluator |
| KPIs | Cycle time per event · Savings |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)

## Supplier risk monitoring { #supplier-risk }

**Problem.** Supplier distress and sanctions hits are noticed too late.

**Value.** Monitor financial, news and ESG signals per supplier and summarize risk changes weekly.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Supplier master<br/>• Risk data (Marketplace)<br/>• News"]
  ING["<b>② Ingest</b><br/>• Marketplace<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Supplier risk tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - news<br/>• Snowflake ML - risk score<br/>• AI_AGG - weekly digest"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Alerts"]
  CON["<b>⑥ Consume</b><br/>• Procurement risk"]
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

<a class="sf-board-link" href="../../app/board.html?board=procurement&amp;uc=supplier-risk">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L1 · Recommend |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Cortex Search - news · Snowflake ML - risk score · AI_AGG - weekly digest |
| KPIs | Risk events caught early · Single-source exposure |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Negotiation preparation brief { #negotiation-prep }

**Problem.** Buyers enter negotiations without full spend and performance history.

**Value.** Generate a brief with spend, price trends, performance and contract levers per supplier.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Spend cube<br/>• Contracts<br/>• Supplier scorecards"]
  ING["<b>② Ingest</b><br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Procurement mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - spend<br/>• Cortex Search - contracts<br/>• Cortex Agent - negotiation prep"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Buyers"]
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

<a class="sf-board-link" href="../../app/board.html?board=procurement&amp;uc=negotiation-prep">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | Semantic view - spend · Cortex Search - contracts · Cortex Agent - negotiation prep |
| KPIs | Negotiated savings · Prep time |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
