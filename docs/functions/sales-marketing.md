# Sales & Marketing

Revenue-team use cases across pipeline, campaigns and customer insight.

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Account research & meeting prep agent](#account-research) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Lead scoring & next-best-action](#lead-scoring) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L1 · Recommend | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Governed marketing content generation](#content-generation) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L2 · Act with approval | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

## Account research & meeting prep agent { #account-research }

**Problem.** Reps spend hours researching accounts before meetings.

**Value.** The agent combines CRM, product usage, support history and web news into a meeting brief.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• CRM<br/>• Product usage<br/>• Support tickets<br/>• Web news"]
  ING["<b>② Ingest</b><br/>• Openflow - Salesforce<br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Account 360"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - accounts<br/>• Cortex Search - tickets and notes<br/>• Cortex Agent - web search enabled"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• CRM via MCP"]
  CON["<b>⑥ Consume</b><br/>• Account executives<br/>• CSMs"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Semantic view - accounts · Cortex Search - tickets and notes · Cortex Agent - web search enabled |
| KPIs | Prep time · Win rate |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)

## Lead scoring & next-best-action { #lead-scoring }

**Problem.** Marketing hands sales too many low-quality leads.

**Value.** An ML propensity model with AI-written reasons and suggested outreach.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Marketing automation<br/>• Web analytics<br/>• CRM"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Marketplace data - firmographics"]
  STO["<b>③ Store & transform</b><br/>• Feature Store"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - propensity<br/>• AI_COMPLETE - reasons and email draft"]
  SRV["<b>⑤ Serve</b><br/>• CRM fields<br/>• Streamlit"]
  CON["<b>⑥ Consume</b><br/>• SDRs<br/>• Marketing ops"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L1 · Recommend |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | Snowflake ML - propensity · AI_COMPLETE - reasons and email draft |
| KPIs | MQL→SQL conversion · Pipeline per lead |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Governed marketing content generation { #content-generation }

**Problem.** Content teams need on-brand, compliant copy at scale.

**Value.** Generate segment-specific copy grounded in product facts, with brand and compliance checks.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Product catalog<br/>• Brand guidelines<br/>• Segment data"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage - guidelines"]
  STO["<b>③ Store & transform</b><br/>• Content tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - brand and claims library<br/>• AI_COMPLETE - copy<br/>• AI_FILTER - compliance check"]
  SRV["<b>⑤ Serve</b><br/>• Approval app<br/>• Marketing platform via MCP"]
  CON["<b>⑥ Consume</b><br/>• Marketers<br/>• Legal review"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Cortex Search - brand and claims library · AI_COMPLETE - copy · AI_FILTER - compliance check |
| KPIs | Content throughput · Compliance rejects |

**Related quickstarts**

- [Build AI Apps with Streamlit and Snowflake Cortex](https://www.snowflake.com/en/developers/guides/build-ai-apps-with-streamlit-and-snowflake-cortex/)
