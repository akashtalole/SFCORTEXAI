# Manufacturing & Industrial

Manufacturers combine sensor time series with manuals, work orders and quality reports. Agents give technicians and engineers one place to diagnose problems and act.

<a class="md-button md-button--primary" href="../../app/board.html?board=manufacturing">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Predictive maintenance & technician co-pilot](#predictive-maintenance) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Golden batch & process optimization](#golden-batch) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Warranty & field-quality text mining](#warranty-quality) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [Supplier risk & disruption response](#supply-disruption) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) |
| [Engineering knowledge & design-spec search](#engineering-knowledge) | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Visual quality inspection with images](#visual-inspection) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |

## Predictive maintenance & technician co-pilot { #predictive-maintenance }

**Problem.** Unplanned downtime, plus technicians searching manuals and past work orders.

**Value.** Failure-risk models plus an agent that cites OEM procedures and similar past repairs, and drafts work orders.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• IoT sensors / historians<br/>• CMMS work orders<br/>• OEM manuals"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Openflow - OPC UA and historians<br/>• Stage - manuals"]
  STO["<b>③ Store & transform</b><br/>• Time-series tables<br/>• Dynamic Tables - features<br/>• Stage - manuals"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - failure risk<br/>• Cortex Search - manuals and repair logs<br/>• Semantic view - assets and work orders<br/>• Cortex Agent - technician"]
  SRV["<b>⑤ Serve</b><br/>• Mobile / Streamlit app<br/>• CMMS via MCP"]
  CON["<b>⑥ Consume</b><br/>• Maintenance technicians<br/>• Reliability engineers"]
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

<a class="sf-board-link" href="../../app/board.html?board=manufacturing&amp;uc=predictive-maintenance">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Snowflake ML - failure risk · Cortex Search - manuals and repair logs · Semantic view - assets and work orders · Cortex Agent - technician |
| KPIs | Unplanned downtime · MTTR · First-time fix rate |

**Related quickstarts**

- [AI-Powered Predictive Maintenance on Snowflake](https://www.snowflake.com/en/developers/guides/predictive-maintenance-with-snowflake-cortex/)
- [Snowflake-Labs/sfguide-getting-started-with-predictive-maintenance (code)](https://github.com/Snowflake-Labs/sfguide-getting-started-with-predictive-maintenance)
- [Build a RAG-Based Equipment Maintenance App Using Snowflake Cortex](https://quickstarts.snowflake.com/guide/build_rag_based_equipment_maintenance_app_using_snowflake_cortex/index.html)
- [Snowflake for Manufacturing: AI & Data Engineering Guides](https://www.snowflake.com/en/developers/guides/manufacturing/)

## Golden batch & process optimization { #golden-batch }

**Problem.** Yield and quality vary between batches, and root causes are hard to find.

**Value.** Compare batches to golden profiles, explain deviations in plain language, and recommend setpoints.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• MES batch records<br/>• Process historians<br/>• Lab / QC results"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Batch genealogy<br/>• Process features"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - quality prediction<br/>• Semantic view - batch KPIs<br/>• Code sandbox - statistical comparison<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Process engineering app<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Process engineers<br/>• Plant managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=manufacturing&amp;uc=golden-batch">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) |
| Cortex AI & ML | Snowflake ML - quality prediction · Semantic view - batch KPIs · Code sandbox - statistical comparison · Cortex Agent |
| KPIs | Yield · Right-first-time · Batch variability |

**Related quickstarts**

- [Snowflake for Manufacturing: AI & Data Engineering Guides](https://www.snowflake.com/en/developers/guides/manufacturing/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Warranty & field-quality text mining { #warranty-quality }

**Problem.** Early defect signals are buried in warranty claims and dealer notes.

**Value.** Classify failure modes, cluster emerging issues, and link them to suppliers and production lots.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Warranty claims<br/>• Dealer technician notes<br/>• Production lots"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Secure data sharing - suppliers"]
  STO["<b>③ Store & transform</b><br/>• Claims tables<br/>• Lot genealogy"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - failure mode<br/>• AI_EXTRACT - part and symptom<br/>• AI_EMBED clustering<br/>• Semantic view - quality"]
  SRV["<b>⑤ Serve</b><br/>• Quality dashboards<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Quality engineers<br/>• Supplier quality"]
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

<a class="sf-board-link" href="../../app/board.html?board=manufacturing&amp;uc=warranty-quality">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | AI_CLASSIFY - failure mode · AI_EXTRACT - part and symptom · AI_EMBED clustering · Semantic view - quality |
| KPIs | Detection lead time · Warranty cost · Recall scope |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Snowflake for Manufacturing: AI & Data Engineering Guides](https://www.snowflake.com/en/developers/guides/manufacturing/)

## Supplier risk & disruption response { #supply-disruption }

**Problem.** Disruptions require fast impact analysis across BOMs, orders and inventory.

**Value.** Event-triggered agents quantify impact and simulate mitigation scenarios.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Risk feeds<br/>• ERP orders<br/>• BOM<br/>• Supplier contracts"]
  ING["<b>② Ingest</b><br/>• Openflow Endpoints<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Supply tables<br/>• Stage - contracts"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Agent - detection and impact<br/>• Code sandbox - optimization<br/>• Cortex Search - contracts"]
  SRV["<b>⑤ Serve</b><br/>• CoWork war room<br/>• ERP via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Supply planners<br/>• Procurement"]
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

<a class="sf-board-link" href="../../app/board.html?board=manufacturing&amp;uc=supply-disruption">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | Cortex Agent - detection and impact · Code sandbox - optimization · Cortex Search - contracts |
| KPIs | Time to impact assessment · Revenue at risk recovered |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Build Workflows That Think, Decide, and Act Across Systems (Prefect)](https://www.snowflake.com/en/developers/guides/getting-started-with-prefect-and-snowflake/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/supply-chain.md).

## Engineering knowledge & design-spec search { #engineering-knowledge }

**Problem.** Engineers re-solve problems documented in specs, CAD notes and test reports.

**Value.** Search across specifications and test reports, and compare requirements to test results.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Specifications<br/>• Test reports<br/>• Change requests"]
  ING["<b>② Ingest</b><br/>• Openflow - PLM"]
  STO["<b>③ Store & transform</b><br/>• Stage - engineering docs"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• Cortex Search - specs<br/>• AI_EXTRACT - requirements"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Design engineers"]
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

<a class="sf-board-link" href="../../app/board.html?board=manufacturing&amp;uc=engineering-knowledge">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT · Cortex Search - specs · AI_EXTRACT - requirements |
| KPIs | Engineering hours saved · Rework |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Visual quality inspection with images { #visual-inspection }

**Problem.** Manual inspection is slow and inconsistent across shifts.

**Value.** Classify defect images, link them to process parameters and summarize root-cause hypotheses.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Line camera images<br/>• MES process data<br/>• Defect catalog"]
  ING["<b>② Ingest</b><br/>• Stage - images<br/>• Snowpipe Streaming - MES"]
  STO["<b>③ Store & transform</b><br/>• Image metadata and process tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - defect type on images<br/>• Custom vision model on SPCS<br/>• Cortex Agent - quality engineer"]
  SRV["<b>⑤ Serve</b><br/>• Quality dashboard (Streamlit)"]
  CON["<b>⑥ Consume</b><br/>• Quality engineers<br/>• Line supervisors"]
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

<a class="sf-board-link" href="../../app/board.html?board=manufacturing&amp;uc=visual-inspection">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Snowpark Container Services`](../products/spcs.md) |
| Cortex AI & ML | AI_CLASSIFY - defect type on images · Custom vision model on SPCS · Cortex Agent - quality engineer |
| KPIs | Escape rate · Inspection cost per unit |

**Related quickstarts**

- [Snowflake for Manufacturing: AI & Data Engineering Guides](https://www.snowflake.com/en/developers/guides/manufacturing/)
