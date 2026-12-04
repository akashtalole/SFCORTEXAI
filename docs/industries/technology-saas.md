# Technology & SaaS

Software companies build Cortex AI into products and go-to-market operations: embedded analytics, support deflection and sales intelligence.

<a class="md-button md-button--primary" href="../../app/board.html?board=technology-saas">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Embedded "ask your data" for SaaS tenants](#embedded-analytics) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Support ticket deflection & agent assist](#support-deflection) | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Sales call & pipeline intelligence](#sales-intelligence) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [AI control tower (FinOps & security for agents)](#ai-control-tower) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Product-qualified leads & expansion signals](#product-qualified-leads) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) |

## Embedded "ask your data" for SaaS tenants { #embedded-analytics }

**Problem.** Customers want self-service analytics inside the product.

**Value.** A REST-based agent with tenant isolation by row-access policies and per-tenant metering.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Product event data<br/>• Tenant metadata"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Multi-tenant tables with row access policy"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - product analytics<br/>• Cortex Agent per plan tier"]
  SRV["<b>⑤ Serve</b><br/>• Product UI via REST API<br/>• SSE"]
  CON["<b>⑥ Consume</b><br/>• Customer end users"]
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

<a class="sf-board-link" href="../../app/board.html?board=technology-saas&amp;uc=embedded-analytics">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Agents REST API`](../products/agents-rest-api.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Semantic view - product analytics · Cortex Agent per plan tier |
| KPIs | Feature adoption · Gross margin per AI request |

**Related quickstarts**

- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)
- [Getting Started with the Cortex Agent SDK](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agent-sdk/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/embedded-saas.md).

## Support ticket deflection & agent assist { #support-deflection }

**Problem.** Repetitive tickets overload support.

**Value.** Grounded answers from docs and resolved tickets, with an escalation summary when deflection fails.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Docs<br/>• Resolved tickets<br/>• Release notes"]
  ING["<b>② Ingest</b><br/>• Openflow - Zendesk and Confluence"]
  STO["<b>③ Store & transform</b><br/>• Stage - docs<br/>• Ticket tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search<br/>• AI_CLASSIFY - routing<br/>• AI_SUMMARIZE<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Help-center widget<br/>• Agent console"]
  CON["<b>⑥ Consume</b><br/>• Customers<br/>• Support engineers"]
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

<a class="sf-board-link" href="../../app/board.html?board=technology-saas&amp;uc=support-deflection">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | Cortex Search · AI_CLASSIFY - routing · AI_SUMMARIZE · Cortex Agent |
| KPIs | Deflection rate · Time to resolution |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
- [Build and Evaluate RAG with LangChain and Snowflake](https://www.snowflake.com/en/developers/guides/build-evaluate-rag-langchain-snowflake/)

## Sales call & pipeline intelligence { #sales-intelligence }

**Problem.** Insights from sales calls never reach CRM or forecasting.

**Value.** Transcribe and analyze calls, extract MEDDICC fields, and answer pipeline questions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Call recordings<br/>• CRM opportunities"]
  ING["<b>② Ingest</b><br/>• Stage - audio<br/>• Openflow - Salesforce"]
  STO["<b>③ Store & transform</b><br/>• Transcript tables<br/>• Pipeline marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• AI_EXTRACT - deal fields<br/>• Semantic view - pipeline<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• CRM via MCP"]
  CON["<b>⑥ Consume</b><br/>• Sales reps<br/>• Sales leadership"]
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

<a class="sf-board-link" href="../../app/board.html?board=technology-saas&amp;uc=sales-intelligence">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | AI_TRANSCRIBE · AI_EXTRACT - deal fields · Semantic view - pipeline · Cortex Agent |
| KPIs | Forecast accuracy · CRM data completeness |

**Related quickstarts**

- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## AI control tower (FinOps & security for agents) { #ai-control-tower }

**Problem.** Hundreds of agents and coding assistants with unclear cost and risk.

**Value.** Telemetry from AI Gateway and observability feeds FinOps, security and quality agents.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• AI Gateway usage<br/>• Agent usage<br/>• Observability events<br/>• MCP gateway audit"]
  ING["<b>② Ingest</b><br/>• ACCOUNT_USAGE views"]
  STO["<b>③ Store & transform</b><br/>• Dynamic Tables - ai-ops"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - AI ops<br/>• Cortex Agents - FinOps / Security / Quality"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Admin app"]
  CON["<b>⑥ Consume</b><br/>• Platform owners<br/>• CISO<br/>• FinOps"]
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

<a class="sf-board-link" href="../../app/board.html?board=technology-saas&amp;uc=ai-control-tower">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Cortex AI Gateway`](../products/ai-gateway.md) [`MCP Gateway`](../products/mcp-gateway.md) [`AI Observability & Evals`](../products/ai-observability.md) |
| Cortex AI & ML | Semantic view - AI ops · Cortex Agents - FinOps / Security / Quality |
| KPIs | AI spend per outcome · Unmanaged agents · Policy violations |

**Related quickstarts**

- [Cortex AI Cost Dashboard](https://www.snowflake.com/en/developers/guides/ai-cost-dashboard/)
- [AI Guardrails with Snowflake Cortex REST API](https://www.snowflake.com/en/developers/guides/cortex-rest-api-guardrails/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/ai-control-tower.md).

## Product-qualified leads & expansion signals { #product-qualified-leads }

**Problem.** Sales misses accounts that show expansion intent in product usage.

**Value.** Score usage patterns, explain the signals and draft personalized outreach for reps.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Product telemetry<br/>• CRM<br/>• Billing"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Openflow - CRM"]
  STO["<b>③ Store & transform</b><br/>• Account usage mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - PQL score<br/>• Semantic view - usage<br/>• Cortex Agent - expansion"]
  SRV["<b>⑤ Serve</b><br/>• CRM via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Account executives<br/>• Growth"]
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

<a class="sf-board-link" href="../../app/board.html?board=technology-saas&amp;uc=product-qualified-leads">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | Snowflake ML - PQL score · Semantic view - usage · Cortex Agent - expansion |
| KPIs | Expansion pipeline · PQL conversion |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
