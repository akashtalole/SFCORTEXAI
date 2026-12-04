# Travel & Hospitality

Airlines, hotels and OTAs work with guest feedback, dynamic pricing and disruptions. Cortex AI improves guest experience and revenue decisions.

<a class="md-button md-button--primary" href="../../app/board.html?board=travel-hospitality">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Guest review & feedback intelligence](#guest-feedback) | [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`AI Functions`](../products/ai-functions.md) |
| [Revenue management co-pilot](#revenue-copilot) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Disruption re-accommodation agent](#disruption-reaccommodation) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L3 · Act within limits | [`Cortex Agents`](../products/cortex-agents.md) |
| [Loyalty personalization & offers](#loyalty-personalization) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L2 · Act with approval | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Voice contact-center intelligence](#voice-contact-center) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |

## Guest review & feedback intelligence { #guest-feedback }

**Problem.** Reviews across platforms and languages aren't turned into property-level actions.

**Value.** Multilingual sentiment and theme extraction, with property-level action lists.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Review sites<br/>• Surveys<br/>• Service tickets"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Feedback tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSLATE<br/>• AI_SENTIMENT<br/>• AI_CLASSIFY<br/>• AI_AGG"]
  SRV["<b>⑤ Serve</b><br/>• Property dashboards<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• GMs<br/>• Guest experience"]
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

<a class="sf-board-link" href="../../app/board.html?board=travel-hospitality&amp;uc=guest-feedback">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | AI_TRANSLATE · AI_SENTIMENT · AI_CLASSIFY · AI_AGG |
| KPIs | Review score · Issue resolution time |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Zero to Snowflake (incl. Cortex AI module)](https://www.snowflake.com/en/developers/guides/zero-to-snowflake/)

## Revenue management co-pilot { #revenue-copilot }

**Problem.** Revenue managers juggle forecasts, competitor rates and events.

**Value.** Forecasts plus an agent answering "why" and "what-if" questions over pricing and demand semantics.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Bookings<br/>• Competitor rates<br/>• Events calendar"]
  ING["<b>② Ingest</b><br/>• Marketplace data<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Demand and pricing marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML FORECAST<br/>• Semantic view - RevPAR and pricing<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• RM tools"]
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

<a class="sf-board-link" href="../../app/board.html?board=travel-hospitality&amp;uc=revenue-copilot">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Snowflake ML FORECAST · Semantic view - RevPAR and pricing · Cortex Agent |
| KPIs | RevPAR · Forecast accuracy |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Disruption re-accommodation agent { #disruption-reaccommodation }

**Problem.** Irregular operations strand travellers, and agents rebook manually.

**Value.** Prioritize impacted travellers by value and connections, and propose rebooking options for approval or limited auto-rebooking.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Ops events<br/>• Reservations<br/>• Loyalty"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Disruption Dynamic Tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Agent - re-accommodation<br/>• Code sandbox - optimization<br/>• Policy SP - entitlements"]
  SRV["<b>⑤ Serve</b><br/>• Ops console<br/>• Booking system via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Ops controllers<br/>• Travellers"]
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

<a class="sf-board-link" href="../../app/board.html?board=travel-hospitality&amp;uc=disruption-reaccommodation">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L3 · Act within limits |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | Cortex Agent - re-accommodation · Code sandbox - optimization · Policy SP - entitlements |
| KPIs | Re-accommodation time · Compensation cost · NPS |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Build Workflows That Think, Decide, and Act Across Systems (Prefect)](https://www.snowflake.com/en/developers/guides/getting-started-with-prefect-and-snowflake/)

## Loyalty personalization & offers { #loyalty-personalization }

**Problem.** Members get the same offers regardless of trip purpose or preferences.

**Value.** Build traveler profiles from stays and reviews and generate next-best offers with guardrails.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Bookings and stays<br/>• Reviews<br/>• Loyalty ledger"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Guest 360"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - propensity<br/>• AI_EXTRACT - preferences from reviews<br/>• AI_COMPLETE - offer copy"]
  SRV["<b>⑤ Serve</b><br/>• Email / app via REST API"]
  CON["<b>⑥ Consume</b><br/>• Loyalty marketing"]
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

<a class="sf-board-link" href="../../app/board.html?board=travel-hospitality&amp;uc=loyalty-personalization">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L2 · Act with approval |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Snowflake ML - propensity · AI_EXTRACT - preferences from reviews · AI_COMPLETE - offer copy |
| KPIs | Offer conversion · Incremental revenue per member |

**Related quickstarts**

- [Build Real-Time Product Recommendations for Retail](https://www.snowflake.com/en/developers/guides/retail-realtime-recommendations/)

## Voice contact-center intelligence { #voice-contact-center }

**Problem.** Reservation calls are long and quality reviews sample under 2%.

**Value.** Transcribe all calls, score them for quality and compliance and surface the drivers of long calls.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Call audio<br/>• Booking outcomes"]
  ING["<b>② Ingest</b><br/>• Stage - audio"]
  STO["<b>③ Store & transform</b><br/>• Call analytics tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• AI_CLASSIFY - call reason<br/>• AI_SENTIMENT<br/>• Semantic view - contact center"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• QA dashboards"]
  CON["<b>⑥ Consume</b><br/>• Contact-center leaders"]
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

<a class="sf-board-link" href="../../app/board.html?board=travel-hospitality&amp;uc=voice-contact-center">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| Cortex AI & ML | AI_TRANSCRIBE · AI_CLASSIFY - call reason · AI_SENTIMENT · Semantic view - contact center |
| KPIs | Average handle time · QA coverage |

**Related quickstarts**

- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)
