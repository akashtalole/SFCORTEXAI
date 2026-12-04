# Education

Universities and edtech providers support students, faculty and administrators. Use cases emphasize student privacy (FERPA) and grounded answers.

<a class="md-button md-button--primary" href="../../app/board.html?board=education">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Student success & early-alert agent](#student-success) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Campus services assistant](#campus-assistant) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Research grants & publications intelligence](#research-admin) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [Admissions document processing](#admissions-docs) | [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L0 · Inform | [`AI Functions`](../products/ai-functions.md) |
| [Course feedback & curriculum insights](#course-feedback) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |

## Student success & early-alert agent { #student-success }

**Problem.** At-risk students are identified too late to intervene.

**Value.** Risk models from LMS engagement and grades, with advisor briefs and suggested interventions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• LMS activity<br/>• SIS grades<br/>• Advising notes"]
  ING["<b>② Ingest</b><br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Student 360 with row access by advisor"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - risk<br/>• Semantic view - student success<br/>• Cortex Agent - advisor brief"]
  SRV["<b>⑤ Serve</b><br/>• Advisor app<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Academic advisors"]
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

<a class="sf-board-link" href="../../app/board.html?board=education&amp;uc=student-success">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Snowflake ML - risk · Semantic view - student success · Cortex Agent - advisor brief |
| KPIs | Retention · Time to intervention |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Campus services assistant { #campus-assistant }

**Problem.** Students struggle to find answers on policies, financial aid and deadlines.

**Value.** A RAG assistant over catalogs and policies, with personalized deadlines.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Course catalog<br/>• Policies<br/>• Financial aid status"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Stage - documents"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - catalog and policies<br/>• Semantic view - student records<br/>• Cortex AI Guardrails"]
  SRV["<b>⑤ Serve</b><br/>• Web chat via REST API"]
  CON["<b>⑥ Consume</b><br/>• Students"]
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

<a class="sf-board-link" href="../../app/board.html?board=education&amp;uc=campus-assistant">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) [`Cortex AI Guardrails`](../products/guardrails.md) |
| Cortex AI & ML | Cortex Search - catalog and policies · Semantic view - student records · Cortex AI Guardrails |
| KPIs | Ticket deflection · Student satisfaction |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)

## Research grants & publications intelligence { #research-admin }

**Problem.** Research offices track grants, compliance and outputs manually.

**Value.** Extract grant terms, link them to publications and spend, and answer portfolio questions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Grant agreements<br/>• Publications<br/>• Financials"]
  ING["<b>② Ingest</b><br/>• Stage uploads<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Research marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - grant terms<br/>• Semantic view - research portfolio"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Research office"]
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

<a class="sf-board-link" href="../../app/board.html?board=education&amp;uc=research-admin">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | AI_EXTRACT - grant terms · Semantic view - research portfolio |
| KPIs | Compliance findings · Reporting time |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

## Admissions document processing { #admissions-docs }

**Problem.** Admissions teams manually read transcripts and essays in many formats.

**Value.** Extract grades and courses, normalize GPA and summarize applications for reviewers. Humans decide.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Transcripts PDF<br/>• Essays<br/>• Application forms"]
  ING["<b>② Ingest</b><br/>• Stage - documents"]
  STO["<b>③ Store & transform</b><br/>• Applicant tables with masking"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• AI_EXTRACT - courses and grades<br/>• AI_COMPLETE - neutral summary"]
  SRV["<b>⑤ Serve</b><br/>• Reader workbench (Streamlit)"]
  CON["<b>⑥ Consume</b><br/>• Admissions readers"]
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

<a class="sf-board-link" href="../../app/board.html?board=education&amp;uc=admissions-docs">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L0 · Inform |
| Products | [`AI Functions`](../products/ai-functions.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT · AI_EXTRACT - courses and grades · AI_COMPLETE - neutral summary |
| KPIs | Reader hours per application · Data-entry errors |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)

## Course feedback & curriculum insights { #course-feedback }

**Problem.** Thousands of course evaluations are never read.

**Value.** Theme and sentiment analysis per course and program, with a chat interface for deans.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Course evaluations<br/>• Enrollment<br/>• Outcomes"]
  ING["<b>② Ingest</b><br/>• Openflow - LMS"]
  STO["<b>③ Store & transform</b><br/>• Teaching analytics mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - themes<br/>• AI_SENTIMENT<br/>• AI_AGG - summaries<br/>• Semantic view - courses"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Deans<br/>• Faculty"]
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

<a class="sf-board-link" href="../../app/board.html?board=education&amp;uc=course-feedback">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`AI Observability & Evals`](../products/ai-observability.md) |
| Cortex AI & ML | AI_CLASSIFY - themes · AI_SENTIMENT · AI_AGG - summaries · Semantic view - courses |
| KPIs | Time to insight · Course improvement actions |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
