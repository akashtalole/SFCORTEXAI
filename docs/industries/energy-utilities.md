# Energy & Utilities

Utilities combine grid sensor data, asset records, inspection imagery and regulatory obligations. Cortex AI supports predictive maintenance, outage response and reporting.

<a class="md-button md-button--primary" href="../../app/board.html?board=energy-utilities">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Predictive grid maintenance](#grid-maintenance) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Outage response & customer communications](#outage-comms) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |
| [Regulatory filings & ESG reporting assistant](#regulatory-esg) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Energy trading desk analyst](#trading-analyst) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Drone & visual asset inspection](#drone-inspection) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L1 · Recommend | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |

## Predictive grid maintenance { #grid-maintenance }

**Problem.** Aging assets fail unexpectedly, and inspections are costly.

**Value.** Risk-score assets from sensor and inspection data, with an agent that explains risk and prioritizes crews.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• SCADA / AMI<br/>• Asset registry<br/>• Inspection reports and images"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Openflow<br/>• Stage - images"]
  STO["<b>③ Store & transform</b><br/>• Asset and sensor tables<br/>• Stage - inspections"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - failure risk<br/>• AI_COMPLETE multimodal - inspection images<br/>• Cortex Search - standards<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Asset management app<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Asset managers<br/>• Field crews"]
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

<a class="sf-board-link" href="../../app/board.html?board=energy-utilities&amp;uc=grid-maintenance">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) |
| Cortex AI & ML | Snowflake ML - failure risk · AI_COMPLETE multimodal - inspection images · Cortex Search - standards · Cortex Agent |
| KPIs | SAIDI / SAIFI · Failures avoided · Inspection cost |

**Related quickstarts**

- [AI-Powered Energy Utilities Predictive Grid Maintenance](https://www.snowflake.com/en/developers/guides/ai-powered-predictive-grid-maintenance/)
- [AI-Powered Predictive Maintenance on Snowflake](https://www.snowflake.com/en/developers/guides/predictive-maintenance-with-snowflake-cortex/)

## Outage response & customer communications { #outage-comms }

**Problem.** During storms, call volumes spike and messages are inconsistent.

**Value.** Real-time outage summaries, ETR explanations and drafted, approved customer messages.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• OMS outage events<br/>• Customer contacts<br/>• Weather"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Outage Dynamic Tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Agent - outage analyst<br/>• AI_COMPLETE - message drafts"]
  SRV["<b>⑤ Serve</b><br/>• Comms approval app<br/>• SMS / email via MCP"]
  CON["<b>⑥ Consume</b><br/>• Operations<br/>• Communications team"]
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

<a class="sf-board-link" href="../../app/board.html?board=energy-utilities&amp;uc=outage-comms">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Cortex Agent - outage analyst · AI_COMPLETE - message drafts |
| KPIs | Call deflection · Message latency · Customer satisfaction |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Build Workflows That Think, Decide, and Act Across Systems (Prefect)](https://www.snowflake.com/en/developers/guides/getting-started-with-prefect-and-snowflake/)

## Regulatory filings & ESG reporting assistant { #regulatory-esg }

**Problem.** Rate-case and ESG disclosures need consistent numbers and narratives.

**Value.** Certified metrics through semantic views, with drafted narratives that cite sources.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Emissions data<br/>• Financials<br/>• Prior filings"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• ESG marts<br/>• Stage - filings"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - ESG metrics<br/>• Cortex Search - prior filings and frameworks<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Reporting workbench"]
  CON["<b>⑥ Consume</b><br/>• Regulatory affairs<br/>• Sustainability"]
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

<a class="sf-board-link" href="../../app/board.html?board=energy-utilities&amp;uc=regulatory-esg">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Semantic view - ESG metrics · Cortex Search - prior filings and frameworks · Cortex Agent |
| KPIs | Report preparation time · Restatements |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Energy trading desk analyst { #trading-analyst }

**Problem.** Traders juggle weather, load, outage and market data under time pressure.

**Value.** An agent answers position and P&L questions, summarizes market news and runs quick scenarios.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• ETRM positions<br/>• Weather and market feeds (Marketplace)<br/>• News"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Marketplace"]
  STO["<b>③ Store & transform</b><br/>• Trading mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - positions and P&L<br/>• Cortex Search - market news<br/>• Cortex Agent - desk analyst (code sandbox)"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Teams via MCP"]
  CON["<b>⑥ Consume</b><br/>• Traders<br/>• Risk"]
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

<a class="sf-board-link" href="../../app/board.html?board=energy-utilities&amp;uc=trading-analyst">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Semantic view - positions and P&L · Cortex Search - market news · Cortex Agent - desk analyst (code sandbox) |
| KPIs | Time to answer · Risk breaches caught |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Drone & visual asset inspection { #drone-inspection }

**Problem.** Inspection imagery piles up unreviewed while defects grow.

**Value.** Classify images for defects, prioritize work orders and summarize findings per asset.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Drone imagery<br/>• Asset registry<br/>• Work orders"]
  ING["<b>② Ingest</b><br/>• Stage - images<br/>• Openflow - EAM"]
  STO["<b>③ Store & transform</b><br/>• Asset condition tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - defect on images<br/>• AI_COMPLETE - inspection summary<br/>• Snowflake ML - failure risk"]
  SRV["<b>⑤ Serve</b><br/>• Work order system via REST API"]
  CON["<b>⑥ Consume</b><br/>• Asset managers<br/>• Field crews"]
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

<a class="sf-board-link" href="../../app/board.html?board=energy-utilities&amp;uc=drone-inspection">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L1 · Recommend |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | AI_CLASSIFY - defect on images · AI_COMPLETE - inspection summary · Snowflake ML - failure risk |
| KPIs | Backlog of unreviewed images · Failures avoided |

**Related quickstarts**

- [AI-Powered Energy Utilities Predictive Grid Maintenance](https://www.snowflake.com/en/developers/guides/ai-powered-predictive-grid-maintenance/)
