# Sports & Live Entertainment

Fans, ticketing, venues and content: personalization at event scale.

<a class="md-button md-button--primary" href="../../app/board.html?board=sports-entertainment">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Fan 360 & personalized engagement](#fan-360) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L2 · Act with approval | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Dynamic ticket pricing assistant](#dynamic-ticket-pricing) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Game content tagging & highlights search](#highlights-content) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L0 · Inform | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

## Fan 360 & personalized engagement { #fan-360 }

**Problem.** Fan data is split across ticketing, merchandise, app and streaming.

**Value.** Unify fan profiles and generate personalized offers and content with consent controls.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Ticketing<br/>• Merchandise<br/>• App events<br/>• Consent"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe Streaming<br/>• Data clean room"]
  STO["<b>③ Store & transform</b><br/>• Fan 360 with masking"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - propensity<br/>• AI_COMPLETE - offer copy"]
  SRV["<b>⑤ Serve</b><br/>• CRM and app via REST API"]
  CON["<b>⑥ Consume</b><br/>• Fan marketing"]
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

<a class="sf-board-link" href="../../app/board.html?board=sports-entertainment&amp;uc=fan-360">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L2 · Act with approval |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Agents REST API`](../products/agents-rest-api.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Snowflake ML - propensity · AI_COMPLETE - offer copy |
| KPIs | Revenue per fan · Opt-in rate |

**Related quickstarts**

- [Build Real-Time Product Recommendations for Retail](https://www.snowflake.com/en/developers/guides/retail-realtime-recommendations/)

## Dynamic ticket pricing assistant { #dynamic-ticket-pricing }

**Problem.** Prices are set once while demand changes daily.

**Value.** Forecast demand per event and seat zone, and explain recommended price changes for approval.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Sales velocity<br/>• Secondary market prices (Marketplace)<br/>• Event attributes"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Marketplace"]
  STO["<b>③ Store & transform</b><br/>• Pricing tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML FORECAST - demand<br/>• Cortex Agent - pricing"]
  SRV["<b>⑤ Serve</b><br/>• Pricing approval Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Revenue managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=sports-entertainment&amp;uc=dynamic-ticket-pricing">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | Snowflake ML FORECAST - demand · Cortex Agent - pricing |
| KPIs | Sell-through · Revenue per event |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Game content tagging & highlights search { #highlights-content }

**Problem.** Producers can't find clips fast enough for social and broadcast.

**Value.** Transcribe commentary, tag plays and make the archive searchable by moment.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Broadcast video<br/>• Commentary audio<br/>• Play-by-play data"]
  ING["<b>② Ingest</b><br/>• Stage - media<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Media metadata tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE - commentary<br/>• AI_CLASSIFY - play type<br/>• Cortex Search - moments"]
  SRV["<b>⑤ Serve</b><br/>• Producer search app (Streamlit)"]
  CON["<b>⑥ Consume</b><br/>• Producers<br/>• Social teams"]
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

<a class="sf-board-link" href="../../app/board.html?board=sports-entertainment&amp;uc=highlights-content">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_TRANSCRIBE - commentary · AI_CLASSIFY - play type · Cortex Search - moments |
| KPIs | Time to clip · Archive reuse |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
