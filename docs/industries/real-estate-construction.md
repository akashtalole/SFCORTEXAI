# Real Estate & Construction

Leases, projects and buildings: document-heavy, schedule-driven and energy-intensive.

<a class="md-button md-button--primary" href="../../app/board.html?board=real-estate-construction">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Lease abstraction & portfolio Q&A](#lease-abstraction) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Construction project risk co-pilot](#project-risk) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Smart building energy optimization](#building-energy) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L1 · Recommend | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |

## Lease abstraction & portfolio Q&A { #lease-abstraction }

**Problem.** Critical dates and clauses sit in thousands of lease PDFs.

**Value.** Extract key terms into a lease register and answer portfolio questions with citations.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Lease PDFs and amendments<br/>• Property master"]
  ING["<b>② Ingest</b><br/>• Stage - documents"]
  STO["<b>③ Store & transform</b><br/>• Lease register"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - rent, options and dates<br/>• Cortex Search - leases<br/>• Semantic view - portfolio"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Alerts for critical dates"]
  CON["<b>⑥ Consume</b><br/>• Asset and lease managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=real-estate-construction&amp;uc=lease-abstraction">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| Cortex AI & ML | AI_EXTRACT - rent, options and dates · Cortex Search - leases · Semantic view - portfolio |
| KPIs | Abstraction cost per lease · Missed critical dates |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

## Construction project risk co-pilot { #project-risk }

**Problem.** Cost overruns show up too late in RFIs, change orders and daily logs.

**Value.** Read project documents, flag emerging risks and summarize them weekly against schedule and budget.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• RFIs and change orders<br/>• Daily logs<br/>• Schedule and cost"]
  ING["<b>② Ingest</b><br/>• Openflow - project systems<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Project controls mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - risk type<br/>• Snowflake ML - overrun risk<br/>• Cortex Agent - project controls"]
  SRV["<b>⑤ Serve</b><br/>• Weekly brief via CoWork"]
  CON["<b>⑥ Consume</b><br/>• Project managers<br/>• Executives"]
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

<a class="sf-board-link" href="../../app/board.html?board=real-estate-construction&amp;uc=project-risk">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_CLASSIFY - risk type · Snowflake ML - overrun risk · Cortex Agent - project controls |
| KPIs | Forecast-at-completion accuracy · Issues caught early |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Smart building energy optimization { #building-energy }

**Problem.** Buildings waste energy through poor schedules and faults that go unnoticed.

**Value.** Detect anomalies in BMS telemetry and recommend setpoint changes, with explanations.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• BMS sensors<br/>• Utility bills<br/>• Occupancy"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Building time-series tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• ANOMALY_DETECTION - consumption<br/>• AI_COMPLETE - fault explanation"]
  SRV["<b>⑤ Serve</b><br/>• Facilities dashboard<br/>• Work orders via REST API"]
  CON["<b>⑥ Consume</b><br/>• Facility managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=real-estate-construction&amp;uc=building-energy">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L1 · Recommend |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | ANOMALY_DETECTION - consumption · AI_COMPLETE - fault explanation |
| KPIs | kWh per sq ft · Faults resolved |

**Related quickstarts**

- [AI-Powered Energy Utilities Predictive Grid Maintenance](https://www.snowflake.com/en/developers/guides/ai-powered-predictive-grid-maintenance/)
