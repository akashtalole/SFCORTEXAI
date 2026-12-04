# Energy & Utilities

Utilities combine grid sensor data, asset records, inspection imagery and regulatory obligations. Cortex AI supports predictive maintenance, outage response and reporting.

!!! info "How to read these architectures"
    Each use case follows the standard [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the industry scenario exactly.

## Use-case catalog

| Use case | Patterns | Autonomy | Starter quickstart |
|---|---|---|---|
| [Predictive grid maintenance](#grid-maintenance) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) | L1 · Recommend | [AI-Powered Energy Utilities Predictive Grid Maintenance](https://www.snowflake.com/en/developers/guides/ai-powered-predictive-grid-maintenance/) |
| [Outage response & customer communications](#outage-comms) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/) |
| [Regulatory filings & ESG reporting assistant](#regulatory-esg) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/) |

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

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) |
| Autonomy | L1 · Recommend |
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

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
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

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Cortex AI & ML | Semantic view - ESG metrics · Cortex Search - prior filings and frameworks · Cortex Agent |
| KPIs | Report preparation time · Restatements |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
