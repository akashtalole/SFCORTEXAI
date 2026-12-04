# Logistics & Transportation

Carriers, 3PLs and shippers run on events (scans, telematics, ETAs) and documents (bills of lading, customs forms, invoices). AI turns both into proactive exception management.

<a class="md-button md-button--primary" href="../../app/board.html?board=logistics-transportation">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Shipment exception management agent](#shipment-exceptions) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Freight document processing (BOL, customs, invoices)](#freight-docs) | [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L2 · Act with approval | [`AI Functions`](../products/ai-functions.md) |
| [Fleet maintenance & driver safety insights](#fleet-maintenance) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Predictive ETA & proactive notifications](#eta-prediction) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L2 · Act with approval | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Customs HS-code classification](#customs-classification) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

## Shipment exception management agent { #shipment-exceptions }

**Problem.** Delays and exceptions are discovered late, and customers call for status.

**Value.** Predict late shipments, explain causes, and proactively notify customers with options.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Telematics<br/>• Carrier scan events<br/>• Orders"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Shipment Dynamic Tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - ETA prediction<br/>• Cortex Agent - exception analyst<br/>• AI_COMPLETE - customer messages"]
  SRV["<b>⑤ Serve</b><br/>• Control-tower Streamlit app<br/>• Notifications via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Logistics coordinators<br/>• Customers"]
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

<a class="sf-board-link" href="../../app/board.html?board=logistics-transportation&amp;uc=shipment-exceptions">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | Snowflake ML - ETA prediction · Cortex Agent - exception analyst · AI_COMPLETE - customer messages |
| KPIs | On-time delivery · Proactive notification rate · WISMO calls |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Freight document processing (BOL, customs, invoices) { #freight-docs }

**Problem.** Manual keying of freight documents delays billing and customs clearance.

**Value.** Extract and validate fields, reconcile them against shipments, and route discrepancies.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Bills of lading<br/>• Customs declarations<br/>• Carrier invoices"]
  ING["<b>② Ingest</b><br/>• Stage uploads<br/>• Openflow - email"]
  STO["<b>③ Store & transform</b><br/>• Extracted document tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• AI_EXTRACT<br/>• AI_CLASSIFY - document type"]
  SRV["<b>⑤ Serve</b><br/>• Exception queue app"]
  CON["<b>⑥ Consume</b><br/>• Billing team<br/>• Customs brokers"]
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

<a class="sf-board-link" href="../../app/board.html?board=logistics-transportation&amp;uc=freight-docs">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L2 · Act with approval |
| Products | [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT · AI_EXTRACT · AI_CLASSIFY - document type |
| KPIs | Billing cycle time · Touchless rate |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)

## Fleet maintenance & driver safety insights { #fleet-maintenance }

**Problem.** Breakdowns and unsafe driving events are costly.

**Value.** Risk scores from telematics, with technician RAG over manuals and coaching summaries for drivers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Telematics<br/>• Maintenance logs<br/>• Manuals"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Vehicle time series"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - failure risk<br/>• Cortex Search - manuals<br/>• AI_SUMMARIZE - coaching notes"]
  SRV["<b>⑤ Serve</b><br/>• Fleet app<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Fleet managers<br/>• Technicians"]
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

<a class="sf-board-link" href="../../app/board.html?board=logistics-transportation&amp;uc=fleet-maintenance">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) |
| Cortex AI & ML | Snowflake ML - failure risk · Cortex Search - manuals · AI_SUMMARIZE - coaching notes |
| KPIs | Breakdowns · Safety incidents |

**Related quickstarts**

- [AI-Powered Predictive Maintenance on Snowflake](https://www.snowflake.com/en/developers/guides/predictive-maintenance-with-snowflake-cortex/)
- [Build a RAG-Based Equipment Maintenance App Using Snowflake Cortex](https://quickstarts.snowflake.com/guide/build_rag_based_equipment_maintenance_app_using_snowflake_cortex/index.html)

## Predictive ETA & proactive notifications { #eta-prediction }

**Problem.** Customers call to ask "where is my shipment?" because ETAs are wrong.

**Value.** Predict ETAs from telematics and history, and notify proactively with reason codes.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• GPS telematics<br/>• Shipment events<br/>• Weather / traffic (Marketplace)"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Marketplace"]
  STO["<b>③ Store & transform</b><br/>• Dynamic Tables - live positions"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - ETA model<br/>• AI_COMPLETE - customer message"]
  SRV["<b>⑤ Serve</b><br/>• Notifications via REST API"]
  CON["<b>⑥ Consume</b><br/>• Customers<br/>• Customer service"]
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

<a class="sf-board-link" href="../../app/board.html?board=logistics-transportation&amp;uc=eta-prediction">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L2 · Act with approval |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Snowflake ML - ETA model · AI_COMPLETE - customer message |
| KPIs | ETA accuracy · WISMO call volume |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Customs HS-code classification { #customs-classification }

**Problem.** Wrong tariff codes cause fines and delays.

**Value.** Suggest HS codes from product descriptions and invoices with rationale and reference rulings.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Commercial invoices<br/>• Product master<br/>• Rulings database"]
  ING["<b>② Ingest</b><br/>• Stage - invoices<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Trade compliance tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - line items<br/>• Cortex Search - rulings<br/>• AI_CLASSIFY - HS chapter"]
  SRV["<b>⑤ Serve</b><br/>• Broker review Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Customs brokers<br/>• Trade compliance"]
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

<a class="sf-board-link" href="../../app/board.html?board=logistics-transportation&amp;uc=customs-classification">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_EXTRACT - line items · Cortex Search - rulings · AI_CLASSIFY - HS chapter |
| KPIs | Classification accuracy · Clearance time |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
