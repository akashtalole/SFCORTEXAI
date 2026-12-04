# Mining, Oil & Gas

Asset-intensive operations with dense technical reports and strict safety obligations.

<a class="md-button md-button--primary" href="../../app/board.html?board=natural-resources">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Well & geological report intelligence](#well-reports) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [HSE incident analytics & learning](#safety-incidents) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L1 · Recommend | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Asset integrity & corrosion management](#asset-integrity) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |

## Well & geological report intelligence { #well-reports }

**Problem.** Decades of well reports and logs are unsearchable PDFs and scans.

**Value.** Parse reports, extract formation and production data, and make the archive searchable and queryable.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Well reports and logs (scanned)<br/>• Production data"]
  ING["<b>② Ingest</b><br/>• Stage - documents<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Subsurface tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT - OCR and layout<br/>• AI_EXTRACT - formations and depths<br/>• Cortex Search - reports<br/>• Semantic view - production"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Geoscience notebooks"]
  CON["<b>⑥ Consume</b><br/>• Geoscientists<br/>• Engineers"]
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

<a class="sf-board-link" href="../../app/board.html?board=natural-resources&amp;uc=well-reports">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT - OCR and layout · AI_EXTRACT - formations and depths · Cortex Search - reports · Semantic view - production |
| KPIs | Time to find data · Data recovered from archives |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## HSE incident analytics & learning { #safety-incidents }

**Problem.** Incident reports are filed but lessons don't propagate across sites.

**Value.** Classify incidents, find precursors and similar past events, and push lessons to crews.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Incident reports<br/>• Permits to work<br/>• Sensor alerts"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• HSE tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - incident type and severity<br/>• Cortex Search - past incidents<br/>• Snowflake ML - risk of serious incident"]
  SRV["<b>⑤ Serve</b><br/>• Safety briefings via CoWork"]
  CON["<b>⑥ Consume</b><br/>• HSE managers<br/>• Supervisors"]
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

<a class="sf-board-link" href="../../app/board.html?board=natural-resources&amp;uc=safety-incidents">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L1 · Recommend |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_CLASSIFY - incident type and severity · Cortex Search - past incidents · Snowflake ML - risk of serious incident |
| KPIs | TRIR · Repeat incident rate |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Asset integrity & corrosion management { #asset-integrity }

**Problem.** Inspection data and integrity reports aren't linked to risk-based plans.

**Value.** Combine inspections, sensor data and reports to rank integrity risk and draft inspection plans.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Inspection records<br/>• Corrosion sensors<br/>• Integrity reports"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Integrity tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - remaining life<br/>• AI_EXTRACT - findings<br/>• Cortex Agent - integrity engineer"]
  SRV["<b>⑤ Serve</b><br/>• EAM via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Integrity engineers"]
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

<a class="sf-board-link" href="../../app/board.html?board=natural-resources&amp;uc=asset-integrity">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | Snowflake ML - remaining life · AI_EXTRACT - findings · Cortex Agent - integrity engineer |
| KPIs | Unplanned shutdowns · Inspection cost |

**Related quickstarts**

- [AI-Powered Predictive Maintenance on Snowflake](https://www.snowflake.com/en/developers/guides/predictive-maintenance-with-snowflake-cortex/)
