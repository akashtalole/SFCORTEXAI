# HR & People

Talent, policy and workforce analytics, with strict PII governance.

<a class="md-button md-button--primary" href="../../app/board.html?board=hr">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Employee policy & benefits assistant](#hr-policy-assistant) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Workforce & attrition analytics](#workforce-analytics) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [Skills-based internal mobility & recruiting](#talent-matching) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`AI Functions`](../products/ai-functions.md) |
| [Skills inference & learning recommendations](#skills-learning) | [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L0 · Inform | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

## Employee policy & benefits assistant { #hr-policy-assistant }

**Problem.** HR teams answer the same policy and benefits questions repeatedly.

**Value.** Grounded answers from policy documents, personalized by eligibility, with HR escalation.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• HR policies<br/>• Benefits plans<br/>• HRIS eligibility"]
  ING["<b>② Ingest</b><br/>• Openflow - Workday / SharePoint"]
  STO["<b>③ Store & transform</b><br/>• Stage - policies<br/>• HRIS tables with masking"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - policies<br/>• Semantic view - eligibility<br/>• Cortex Agent<br/>• Cortex AI Guardrails"]
  SRV["<b>⑤ Serve</b><br/>• Teams / Slack via MCP<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Employees<br/>• HR business partners"]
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

<a class="sf-board-link" href="../../app/board.html?board=hr&amp;uc=hr-policy-assistant">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`Cortex AI Guardrails`](../products/guardrails.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Cortex Search - policies · Semantic view - eligibility · Cortex Agent · Cortex AI Guardrails |
| KPIs | HR ticket deflection · Answer accuracy |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
- [Getting Started with Managed Snowflake MCP Server](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-mcp-server/)

## Workforce & attrition analytics { #workforce-analytics }

**Problem.** Leaders ask ad-hoc headcount and attrition questions that need HR analysts.

**Value.** Governed natural-language analytics with an aggregation-only view of sensitive data.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• HRIS<br/>• Engagement surveys<br/>• Payroll"]
  ING["<b>② Ingest</b><br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• People marts with row access and masking"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - workforce<br/>• Snowflake ML - attrition risk<br/>• AI_AGG - survey themes"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• People leaders<br/>• Executives"]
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

<a class="sf-board-link" href="../../app/board.html?board=hr&amp;uc=workforce-analytics">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Semantic view - workforce · Snowflake ML - attrition risk · AI_AGG - survey themes |
| KPIs | Regretted attrition · Time to insight |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Skills-based internal mobility & recruiting { #talent-matching }

**Problem.** Matching people to roles relies on keywords and recruiter memory.

**Value.** Extract skills from CVs and job descriptions, rank matches by semantic similarity, and explain each match.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• CVs<br/>• Job descriptions<br/>• Learning records"]
  ING["<b>② Ingest</b><br/>• Stage uploads<br/>• Openflow - ATS"]
  STO["<b>③ Store & transform</b><br/>• Skills graph tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - skills<br/>• AI_EMBED + AI_SIMILARITY<br/>• AI_COMPLETE - match rationale"]
  SRV["<b>⑤ Serve</b><br/>• Recruiter app"]
  CON["<b>⑥ Consume</b><br/>• Recruiters<br/>• Employees"]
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

<a class="sf-board-link" href="../../app/board.html?board=hr&amp;uc=talent-matching">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_EXTRACT - skills · AI_EMBED + AI_SIMILARITY · AI_COMPLETE - match rationale |
| KPIs | Time to fill · Internal fill rate |

**Related quickstarts**

- [Multi-Index Cortex Search: Build a Retail Catalog Search App](https://www.snowflake.com/en/developers/guides/multi-index-cortex-search-build-a-retail-catalog-search-app/)

## Skills inference & learning recommendations { #skills-learning }

**Problem.** Skills data is stale, so learning offers are generic.

**Value.** Infer skills from roles, projects and CVs, and recommend learning paths with employee consent.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• HRIS<br/>• Project history<br/>• Learning catalog"]
  ING["<b>② Ingest</b><br/>• Openflow - HRIS"]
  STO["<b>③ Store & transform</b><br/>• Skills graph with masking"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - skills<br/>• Cortex Search - courses<br/>• AI_COMPLETE - learning plan"]
  SRV["<b>⑤ Serve</b><br/>• Employee portal via REST API"]
  CON["<b>⑥ Consume</b><br/>• Employees<br/>• L&D"]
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

<a class="sf-board-link" href="../../app/board.html?board=hr&amp;uc=skills-learning">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | AI_EXTRACT - skills · Cortex Search - courses · AI_COMPLETE - learning plan |
| KPIs | Internal mobility · Course completion |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
