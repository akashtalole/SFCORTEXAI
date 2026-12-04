# Agriculture & Food

Growers, processors and food companies combine weather, yield, quality and traceability data.

<a class="md-button md-button--primary" href="../../app/board.html?board=agriculture-food">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Agronomy & yield advisor](#yield-advisor) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Food safety & traceability investigations](#food-safety-trace) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Commodity procurement intelligence](#commodity-procurement) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Deforestation-free supply traceability (EUDR)](#deforestation-traceability) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |

## Agronomy & yield advisor { #yield-advisor }

**Problem.** Agronomists combine weather, soil and field data manually.

**Value.** Yield forecasts with an advisor agent that explains drivers and grounds its advice in agronomy guides.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Field sensors<br/>• Weather data<br/>• Agronomy guides"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Marketplace data - weather"]
  STO["<b>③ Store & transform</b><br/>• Field time series"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - yield forecast<br/>• Cortex Search - agronomy guides<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Mobile app via REST API"]
  CON["<b>⑥ Consume</b><br/>• Agronomists<br/>• Growers"]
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

<a class="sf-board-link" href="../../app/board.html?board=agriculture-food&amp;uc=yield-advisor">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Snowflake ML - yield forecast · Cortex Search - agronomy guides · Cortex Agent |
| KPIs | Yield · Input cost per acre |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Food safety & traceability investigations { #food-safety-trace }

**Problem.** Recalls need fast lot tracing across suppliers and plants.

**Value.** The agent traces lots across the supply chain and summarizes lab and inspection reports.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Lot genealogy<br/>• Lab results<br/>• Inspection reports"]
  ING["<b>② Ingest</b><br/>• Secure data sharing - suppliers<br/>• Stage uploads"]
  STO["<b>③ Store & transform</b><br/>• Traceability graph tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - traceability<br/>• AI_EXTRACT - lab reports<br/>• Cortex Agent - recall investigator"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Quality app"]
  CON["<b>⑥ Consume</b><br/>• Food safety teams"]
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

<a class="sf-board-link" href="../../app/board.html?board=agriculture-food&amp;uc=food-safety-trace">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Semantic view - traceability · AI_EXTRACT - lab reports · Cortex Agent - recall investigator |
| KPIs | Trace time · Recall scope |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Commodity procurement intelligence { #commodity-procurement }

**Problem.** Buyers react late to weather and market moves.

**Value.** Combine market, weather and inventory data with an agent that summarizes risks and hedging options.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Commodity prices (Marketplace)<br/>• Weather<br/>• Contracts and inventory"]
  ING["<b>② Ingest</b><br/>• Marketplace<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Procurement mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML FORECAST - prices<br/>• Cortex Search - market reports<br/>• Cortex Agent - buyer"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Commodity buyers"]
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

<a class="sf-board-link" href="../../app/board.html?board=agriculture-food&amp;uc=commodity-procurement">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Snowflake ML FORECAST - prices · Cortex Search - market reports · Cortex Agent - buyer |
| KPIs | Purchase price variance · Coverage ratio |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Deforestation-free supply traceability (EUDR) { #deforestation-traceability }

**Problem.** Importers must prove that commodities are deforestation-free down to the plot.

**Value.** Map supplier plots to satellite risk layers, extract certificates and generate due-diligence statements.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Supplier declarations<br/>• Plot geolocations<br/>• Satellite risk data (Marketplace)"]
  ING["<b>② Ingest</b><br/>• Stage - certificates<br/>• Marketplace"]
  STO["<b>③ Store & transform</b><br/>• Traceability tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - certificate data<br/>• Semantic view - plots and risk<br/>• Cortex Agent - compliance"]
  SRV["<b>⑤ Serve</b><br/>• Due-diligence Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Sustainability and compliance"]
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

<a class="sf-board-link" href="../../app/board.html?board=agriculture-food&amp;uc=deforestation-traceability">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_EXTRACT - certificate data · Semantic view - plots and risk · Cortex Agent - compliance |
| KPIs | Shipments with complete evidence · Prep time |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
