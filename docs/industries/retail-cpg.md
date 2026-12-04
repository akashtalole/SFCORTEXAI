# Retail & Consumer Goods

Retailers and CPG brands use Cortex AI to turn reviews, catalogs and transactions into decisions on merchandising, marketing and supply, and increasingly to power agentic commerce.

<a class="md-button md-button--primary" href="../../app/board.html?board=retail-cpg">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Retail intelligence agent for business users](#retail-intelligence-agent) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Voice-of-customer & review intelligence](#voc-reviews) | [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`AI Functions`](../products/ai-functions.md) |
| [Real-time recommendations & agentic commerce](#realtime-reco) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L3 · Act within limits | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Product catalog search & enrichment](#catalog-enrichment) | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) | L2 · Act with approval | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Demand forecasting with explainable narratives](#demand-forecast) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Store operations assistant](#store-ops-assistant) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Markdown & promo pricing co-pilot](#markdown-pricing) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

## Retail intelligence agent for business users { #retail-intelligence-agent }

**Problem.** Merchants and category managers wait on analysts for sales, promo and inventory questions.

**Value.** CoWork agents over governed sales, promotion and inventory semantics, with charts and drill-downs.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• POS<br/>• E-commerce<br/>• Promotions<br/>• Inventory"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Sales and inventory marts<br/>• Dynamic Tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - sales and promo<br/>• Cortex Search - promo briefs<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Slack / Teams via MCP"]
  CON["<b>⑥ Consume</b><br/>• Merchants<br/>• Category managers<br/>• Store ops"]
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

<a class="sf-board-link" href="../../app/board.html?board=retail-cpg&amp;uc=retail-intelligence-agent">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Semantic view - sales and promo · Cortex Search - promo briefs · Cortex Agent |
| KPIs | Self-service rate · Time to insight · Promo ROI |

**Related quickstarts**

- [Retail Snowflake CoWork with Cortex Agents](https://snowflake.com/en/developers/guides/retail-snowflake-intelligence)
- [Snowflake for Retail & Consumer Goods: AI & Data Engineering Guides](https://www.snowflake.com/en/developers/guides/retail/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Voice-of-customer & review intelligence { #voc-reviews }

**Problem.** Millions of reviews, tickets and survey comments go unread.

**Value.** Sentiment, themes and product-issue detection at SQL scale, aggregated by product and store.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Product reviews<br/>• Support tickets<br/>• NPS surveys"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe"]
  STO["<b>③ Store & transform</b><br/>• Feedback tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_SENTIMENT<br/>• AI_CLASSIFY - themes<br/>• AI_FILTER<br/>• AI_AGG - insights per product"]
  SRV["<b>⑤ Serve</b><br/>• Dashboards<br/>• CoWork<br/>• Hex / Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Product<br/>• CX<br/>• Merchandising"]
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

<a class="sf-board-link" href="../../app/board.html?board=retail-cpg&amp;uc=voc-reviews">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_SENTIMENT · AI_CLASSIFY - themes · AI_FILTER · AI_AGG - insights per product |
| KPIs | Return-rate reduction · Issue detection lead time · CSAT |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Zero to Snowflake (incl. Cortex AI module)](https://www.snowflake.com/en/developers/guides/zero-to-snowflake/)

## Real-time recommendations & agentic commerce { #realtime-reco }

**Problem.** Static recommendations miss session intent, and shoppers now arrive via AI assistants.

**Value.** Batch propensity plus real-time ranking, exposed to shopping agents through MCP with governed catalogs.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Clickstream<br/>• Orders<br/>• Catalog"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Feature Store<br/>• Online features"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - propensity and ranking<br/>• Model Registry<br/>• Cortex Search - catalog<br/>• Cortex Agent - shopping assistant"]
  SRV["<b>⑤ Serve</b><br/>• SPCS inference endpoint<br/>• MCP server for external agents"]
  CON["<b>⑥ Consume</b><br/>• Shoppers<br/>• External AI assistants"]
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

<a class="sf-board-link" href="../../app/board.html?board=retail-cpg&amp;uc=realtime-reco">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L3 · Act within limits |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`Snowpark Container Services`](../products/spcs.md) |
| Cortex AI & ML | Snowflake ML - propensity and ranking · Model Registry · Cortex Search - catalog · Cortex Agent - shopping assistant |
| KPIs | Conversion · Average order value · Latency p95 |

**Related quickstarts**

- [Build Real-Time Product Recommendations for Retail](https://www.snowflake.com/en/developers/guides/retail-realtime-recommendations/)
- [Multi-Index Cortex Search: Build a Retail Catalog Search App](https://www.snowflake.com/en/developers/guides/multi-index-cortex-search-build-a-retail-catalog-search-app/)
- [Getting Started with Managed Snowflake MCP Server](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-mcp-server/)

## Product catalog search & enrichment { #catalog-enrichment }

**Problem.** Inconsistent supplier product data hurts search and analytics.

**Value.** Classify, deduplicate and enrich attributes, plus hybrid semantic search across text and images.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Supplier feeds<br/>• Product images<br/>• Existing catalog"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage - images"]
  STO["<b>③ Store & transform</b><br/>• Product master<br/>• Stage - images"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - taxonomy<br/>• AI_EXTRACT - attributes<br/>• AI_COMPLETE multimodal - image tags<br/>• AI_EMBED<br/>• Cortex Search multi-index"]
  SRV["<b>⑤ Serve</b><br/>• Site search API<br/>• Data steward app"]
  CON["<b>⑥ Consume</b><br/>• Merchandising ops<br/>• Shoppers"]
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

<a class="sf-board-link" href="../../app/board.html?board=retail-cpg&amp;uc=catalog-enrichment">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_CLASSIFY - taxonomy · AI_EXTRACT - attributes · AI_COMPLETE multimodal - image tags · AI_EMBED · Cortex Search multi-index |
| KPIs | Attribute completeness · Search conversion · Duplicate rate |

**Related quickstarts**

- [Multi-Index Cortex Search: Build a Retail Catalog Search App](https://www.snowflake.com/en/developers/guides/multi-index-cortex-search-build-a-retail-catalog-search-app/)
- [Entity Resolution: Retail Product Classification](https://quickstarts.snowflake.com/guide/getting-started-with-entity-resolution-retail-product-classification-for-aggregated-insights/index.html)

## Demand forecasting with explainable narratives { #demand-forecast }

**Problem.** Planners don't trust black-box forecasts and spend hours explaining variances.

**Value.** ML forecasts plus agent narratives explaining drivers and anomalies, with what-if questions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Sales history<br/>• Promotions<br/>• Weather and events data"]
  ING["<b>② Ingest</b><br/>• Marketplace data<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Demand features"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML FORECAST<br/>• ANOMALY_DETECTION<br/>• Semantic view - forecast vs actual<br/>• Cortex Agent - planner assistant"]
  SRV["<b>⑤ Serve</b><br/>• Planning app<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Demand planners<br/>• Supply chain"]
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

<a class="sf-board-link" href="../../app/board.html?board=retail-cpg&amp;uc=demand-forecast">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Snowflake ML FORECAST · ANOMALY_DETECTION · Semantic view - forecast vs actual · Cortex Agent - planner assistant |
| KPIs | Forecast accuracy (WAPE) · Planner hours · Stockouts |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Store operations assistant { #store-ops-assistant }

**Problem.** Store managers juggle SOPs, staffing and stock issues.

**Value.** A mobile assistant answering SOP questions and showing store KPIs and actions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• SOP documents<br/>• Store KPIs<br/>• Workforce schedules"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Store marts<br/>• Stage - SOPs"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - SOPs<br/>• Semantic view - store KPIs<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Mobile app via REST API"]
  CON["<b>⑥ Consume</b><br/>• Store managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=retail-cpg&amp;uc=store-ops-assistant">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Cortex Search - SOPs · Semantic view - store KPIs · Cortex Agent |
| KPIs | Shrink · Labor efficiency |

**Related quickstarts**

- [Snowflake for Retail & Consumer Goods: AI & Data Engineering Guides](https://www.snowflake.com/en/developers/guides/retail/)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Markdown & promo pricing co-pilot { #markdown-pricing }

**Problem.** Merchants set markdowns by gut, leaving margin on the table.

**Value.** Elasticity models plus an agent that simulates markdown scenarios and explains trade-offs.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Sales and inventory<br/>• Price history<br/>• Competitor prices (Marketplace)"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Marketplace"]
  STO["<b>③ Store & transform</b><br/>• Pricing mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - elasticity<br/>• Semantic view - margin<br/>• Cortex Agent - pricing (code sandbox for simulation)"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Price-approval Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Merchants<br/>• Pricing analysts"]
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

<a class="sf-board-link" href="../../app/board.html?board=retail-cpg&amp;uc=markdown-pricing">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | Snowflake ML - elasticity · Semantic view - margin · Cortex Agent - pricing (code sandbox for simulation) |
| KPIs | Gross margin return · Sell-through |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [Retail Snowflake CoWork with Cortex Agents](https://snowflake.com/en/developers/guides/retail-snowflake-intelligence)
