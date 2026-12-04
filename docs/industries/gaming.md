# Gaming & Interactive Entertainment

Studios analyze massive telemetry, player feedback and economies, often in real time.

<a class="md-button md-button--primary" href="../../app/board.html?board=gaming">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Player feedback & sentiment intelligence](#player-feedback) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) | L0 · Inform | [`AI Functions`](../products/ai-functions.md) |
| [Live-ops & economy analyst agent](#liveops-analyst) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Player chat toxicity moderation](#toxicity-moderation) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L2 · Act with approval | [`AI Functions`](../products/ai-functions.md) |
| [In-game economy & monetization analyst](#economy-monetization) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) |

## Player feedback & sentiment intelligence { #player-feedback }

**Problem.** Reviews, forums and tickets surface issues faster than teams can read them.

**Value.** Classify and cluster feedback by feature and build, and alert on sentiment drops after patches.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Store reviews<br/>• Forums<br/>• Support tickets"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Feedback tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_SENTIMENT<br/>• AI_CLASSIFY - feature area<br/>• AI_AGG - patch insights"]
  SRV["<b>⑤ Serve</b><br/>• Live-ops dashboards<br/>• Slack via MCP"]
  CON["<b>⑥ Consume</b><br/>• Live-ops<br/>• Community managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=gaming&amp;uc=player-feedback">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) |
| Autonomy | L0 · Inform |
| Products | [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | AI_SENTIMENT · AI_CLASSIFY - feature area · AI_AGG - patch insights |
| KPIs | Time to detect regressions · Sentiment |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)

## Live-ops & economy analyst agent { #liveops-analyst }

**Problem.** Designers wait on analysts for retention and economy questions.

**Value.** Natural-language analytics over telemetry semantics, with anomaly detection on economy metrics.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Game telemetry<br/>• Store transactions"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Telemetry marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - player metrics<br/>• ANOMALY_DETECTION<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Game designers<br/>• Product managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=gaming&amp;uc=liveops-analyst">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) |
| Cortex AI & ML | Semantic view - player metrics · ANOMALY_DETECTION · Cortex Agent |
| KPIs | D7 retention · ARPDAU |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

## Player chat toxicity moderation { #toxicity-moderation }

**Problem.** Toxic chat drives players away, and human moderation can't scale.

**Value.** Classify chat in near real time, escalate severe cases and summarize offender history for moderators.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• In-game chat<br/>• Reports<br/>• Sanction history"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Chat event tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - toxicity categories<br/>• AI_COMPLETE - case summary"]
  SRV["<b>⑤ Serve</b><br/>• Moderation console (Streamlit)<br/>• Game backend via REST API"]
  CON["<b>⑥ Consume</b><br/>• Trust & safety"]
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

<a class="sf-board-link" href="../../app/board.html?board=gaming&amp;uc=toxicity-moderation">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L2 · Act with approval |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | AI_CLASSIFY - toxicity categories · AI_COMPLETE - case summary |
| KPIs | Time to action · Repeat offense rate |

**Related quickstarts**

- [Build an AI Assistant for Telco using AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-telco-with-aisql-and-snowflake-intelligence/)

## In-game economy & monetization analyst { #economy-monetization }

**Problem.** Designers can't easily see inflation, sinks and sources in the economy, or offer performance.

**Value.** Ask questions in natural language over economy telemetry, with anomaly alerts on currency flows.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Economy transactions<br/>• Store purchases<br/>• Player segments"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Economy mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - economy<br/>• Cortex Analyst<br/>• ANOMALY_DETECTION - currency flows"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Slack alerts"]
  CON["<b>⑥ Consume</b><br/>• Economy designers<br/>• Monetization"]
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

<a class="sf-board-link" href="../../app/board.html?board=gaming&amp;uc=economy-monetization">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) |
| Cortex AI & ML | Semantic view - economy · Cortex Analyst · ANOMALY_DETECTION - currency flows |
| KPIs | ARPDAU · Economy health index |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
