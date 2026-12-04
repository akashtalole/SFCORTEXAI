# Automotive & Mobility

OEMs, suppliers and mobility providers combine connected-vehicle data with warranty, service and customer data.

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Connected-vehicle diagnostics assistant](#connected-vehicle) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Dealer service advisor co-pilot](#dealer-service) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Warranty claim fraud & quality analytics](#warranty-analytics-auto) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L1 · Recommend | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |

## Connected-vehicle diagnostics assistant { #connected-vehicle }

**Problem.** Engineers sift through vehicle signals and DTCs to find field issues.

**Value.** Natural-language questions over vehicle telemetry, with anomaly detection and links to service manuals.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Vehicle telemetry<br/>• DTC codes<br/>• Service manuals"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Iceberg"]
  STO["<b>③ Store & transform</b><br/>• Telemetry Iceberg tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• ANOMALY_DETECTION<br/>• Semantic view - fleet signals<br/>• Cortex Search - service manuals<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Engineering app<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Quality engineers"]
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
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Iceberg Tables`](../products/iceberg.md) |
| Cortex AI & ML | ANOMALY_DETECTION · Semantic view - fleet signals · Cortex Search - service manuals · Cortex Agent |
| KPIs | Issue detection lead time · Field fix rate |

**Related quickstarts**

- [AI-Powered Predictive Maintenance on Snowflake](https://www.snowflake.com/en/developers/guides/predictive-maintenance-with-snowflake-cortex/)
- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

## Dealer service advisor co-pilot { #dealer-service }

**Problem.** Service advisors lack vehicle history and repair guidance at the counter.

**Value.** VIN-based history, recall checks and repair procedure answers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Service history<br/>• Recalls<br/>• Repair procedures"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Secure data sharing - dealers"]
  STO["<b>③ Store & transform</b><br/>• Vehicle 360"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - procedures<br/>• Semantic view - vehicle history<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Dealer portal via REST API"]
  CON["<b>⑥ Consume</b><br/>• Service advisors<br/>• Technicians"]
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
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Cortex Search - procedures · Semantic view - vehicle history · Cortex Agent |
| KPIs | Repair time · Comebacks |

**Related quickstarts**

- [Build a RAG-Based Equipment Maintenance App Using Snowflake Cortex](https://quickstarts.snowflake.com/guide/build_rag_based_equipment_maintenance_app_using_snowflake_cortex/index.html)

## Warranty claim fraud & quality analytics { #warranty-analytics-auto }

**Problem.** Warranty costs include fraudulent or misclassified claims.

**Value.** Classify failure modes from technician narratives and score claims for anomalies.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Warranty claims<br/>• Technician narratives"]
  ING["<b>② Ingest</b><br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Warranty marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - failure mode<br/>• Snowflake ML - claim anomaly"]
  SRV["<b>⑤ Serve</b><br/>• Warranty review app"]
  CON["<b>⑥ Consume</b><br/>• Warranty auditors"]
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
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L1 · Recommend |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_CLASSIFY - failure mode · Snowflake ML - claim anomaly |
| KPIs | Warranty cost per unit · Fraud recovery |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
