# Customer Service & Support

Contact-center and support use cases that span industries.

<a class="md-button md-button--primary" href="../../app/board.html?board=customer-service">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Real-time agent assist & after-call summaries](#agent-assist) | [RAG over documents](../reference-architectures/patterns/rag.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [100% interaction QA & compliance scoring](#qa-compliance) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L1 · Recommend | [`AI Functions`](../products/ai-functions.md) |
| [Resolution agent with governed actions](#resolution-actions) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L3 · Act within limits | [`Cortex Agents`](../products/cortex-agents.md) |
| [Voice-of-customer call analytics](#voice-analytics) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |

## Real-time agent assist & after-call summaries { #agent-assist }

**Problem.** Agents search KBs during calls and write notes afterwards.

**Value.** Suggested answers during the interaction, plus auto-summaries and dispositions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Call audio / chat<br/>• Knowledge base<br/>• Customer 360"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Stage - audio"]
  STO["<b>③ Store & transform</b><br/>• Interaction tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• Cortex Search - KB<br/>• AI_SUMMARIZE<br/>• AI_CLASSIFY - disposition"]
  SRV["<b>⑤ Serve</b><br/>• Agent desktop via REST API"]
  CON["<b>⑥ Consume</b><br/>• Contact-center agents"]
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

<a class="sf-board-link" href="../../app/board.html?board=customer-service&amp;uc=agent-assist">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | AI_TRANSCRIBE · Cortex Search - KB · AI_SUMMARIZE · AI_CLASSIFY - disposition |
| KPIs | AHT · After-call work time |

**Related quickstarts**

- [Building an AI Agent for Healthcare (payer contact center)](https://www.snowflake.com/en/developers/guides/ai-agent-health-payers-cc/)
- [Build an AI Assistant for Telco using AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-telco-with-aisql-and-snowflake-intelligence/)

## 100% interaction QA & compliance scoring { #qa-compliance }

**Problem.** QA teams sample about 2% of calls.

**Value.** Score every interaction against a rubric and flag compliance breaches for review.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Call recordings<br/>• QA rubric"]
  ING["<b>② Ingest</b><br/>• Stage - audio"]
  STO["<b>③ Store & transform</b><br/>• Transcripts<br/>• QA scores"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• AI_COMPLETE - rubric scoring<br/>• AI_FILTER - compliance phrases"]
  SRV["<b>⑤ Serve</b><br/>• QA dashboards"]
  CON["<b>⑥ Consume</b><br/>• QA analysts<br/>• Compliance"]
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

<a class="sf-board-link" href="../../app/board.html?board=customer-service&amp;uc=qa-compliance">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L1 · Recommend |
| Products | [`AI Functions`](../products/ai-functions.md) |
| Cortex AI & ML | AI_TRANSCRIBE · AI_COMPLETE - rubric scoring · AI_FILTER - compliance phrases |
| KPIs | QA coverage · Compliance incidents |

**Related quickstarts**

- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)

## Resolution agent with governed actions { #resolution-actions }

**Problem.** Simple resolutions (credits, replacements) wait in queues.

**Value.** An agent diagnoses the issue and executes policy-limited actions through the MCP gateway.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• CRM<br/>• Billing<br/>• Ticketing"]
  ING["<b>② Ingest</b><br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Customer 360"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Agent - resolution<br/>• Policy SP - entitlements"]
  SRV["<b>⑤ Serve</b><br/>• Support console<br/>• SaaS actions via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Support reps<br/>• Customers"]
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

<a class="sf-board-link" href="../../app/board.html?board=customer-service&amp;uc=resolution-actions">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L3 · Act within limits |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Openflow`](../products/openflow.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | Cortex Agent - resolution · Policy SP - entitlements |
| KPIs | First-contact resolution · Cost per contact |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Getting Started with Managed Snowflake MCP Server](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-mcp-server/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/customer-360-actions.md).

## Voice-of-customer call analytics { #voice-analytics }

**Problem.** Supervisors listen to a small sample of calls.

**Value.** Transcribe 100% of calls, auto-score them and reveal top contact drivers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Call recordings<br/>• Case outcomes"]
  ING["<b>② Ingest</b><br/>• Stage - audio"]
  STO["<b>③ Store & transform</b><br/>• Contact analytics tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• AI_CLASSIFY - drivers<br/>• AI_SENTIMENT<br/>• Semantic view - contact center"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• QA dashboards"]
  CON["<b>⑥ Consume</b><br/>• Service leaders"]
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

<a class="sf-board-link" href="../../app/board.html?board=customer-service&amp;uc=voice-analytics">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| Cortex AI & ML | AI_TRANSCRIBE · AI_CLASSIFY - drivers · AI_SENTIMENT · Semantic view - contact center |
| KPIs | QA coverage · Repeat contact rate |

**Related quickstarts**

- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)
