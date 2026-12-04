# Media, Advertising & Entertainment

Media companies manage large content libraries and audience data, often shared through clean rooms. Cortex AI enriches content, explains audiences and automates campaign analysis.

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Content metadata enrichment & discovery](#content-enrichment) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L2 · Act with approval | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Natural-language audience & clean-room insights](#audience-insights) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Campaign performance agent](#campaign-agent) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

## Content metadata enrichment & discovery { #content-enrichment }

**Problem.** Libraries of video, audio and articles have thin metadata.

**Value.** Transcribe, summarize and tag content, then power semantic discovery and rights-aware search.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Video and audio assets<br/>• Scripts<br/>• Rights database"]
  ING["<b>② Ingest</b><br/>• Stage - media files<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Stage - media<br/>• Content metadata tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• AI_SUMMARIZE<br/>• AI_CLASSIFY - genre and mood<br/>• AI_COMPLETE multimodal - frames<br/>• Cortex Search - library"]
  SRV["<b>⑤ Serve</b><br/>• Discovery API<br/>• Editorial tools"]
  CON["<b>⑥ Consume</b><br/>• Editors<br/>• Programmers<br/>• Viewers"]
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
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_TRANSCRIBE · AI_SUMMARIZE · AI_CLASSIFY - genre and mood · AI_COMPLETE multimodal - frames · Cortex Search - library |
| KPIs | Metadata coverage · Search-to-play rate · Tagging cost |

**Related quickstarts**

- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)
- [Multi-Index Cortex Search: Build a Retail Catalog Search App](https://www.snowflake.com/en/developers/guides/multi-index-cortex-search-build-a-retail-catalog-search-app/)

## Natural-language audience & clean-room insights { #audience-insights }

**Problem.** Marketers depend on analysts for audience sizing and overlap questions.

**Value.** Governed text-to-SQL over audience semantics, including privacy-safe clean-room outputs.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• First-party audiences<br/>• Partner data via clean room"]
  ING["<b>② Ingest</b><br/>• Secure data sharing<br/>• Clean rooms"]
  STO["<b>③ Store & transform</b><br/>• Audience tables with aggregation policies"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - audiences<br/>• Cortex Analyst<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Planning tools via MCP"]
  CON["<b>⑥ Consume</b><br/>• Media planners<br/>• Ad sales"]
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
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Semantic view - audiences · Cortex Analyst · Cortex Agent |
| KPIs | Planning cycle time · Self-service rate |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Campaign performance agent { #campaign-agent }

**Problem.** Cross-channel performance reviews are manual and slow.

**Value.** An agent that explains performance drivers, detects anomalies and drafts optimization recommendations.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Ad platforms<br/>• Web analytics<br/>• CRM"]
  ING["<b>② Ingest</b><br/>• Openflow connectors<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Marketing marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• ANOMALY_DETECTION<br/>• Semantic view - campaigns<br/>• Cortex Agent<br/>• AI_COMPLETE - recommendations"]
  SRV["<b>⑤ Serve</b><br/>• CoWork automations<br/>• Slack via MCP"]
  CON["<b>⑥ Consume</b><br/>• Performance marketers"]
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
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | ANOMALY_DETECTION · Semantic view - campaigns · Cortex Agent · AI_COMPLETE - recommendations |
| KPIs | ROAS · Time to detect underperformance |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
