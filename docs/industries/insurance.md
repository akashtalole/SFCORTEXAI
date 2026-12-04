# Insurance

Insurers run on documents: FNOL forms, adjuster notes, medical bills, submissions, policies. Combining document intelligence with governed agents shortens claims and underwriting cycles while keeping humans in charge of decisions.

<a class="md-button md-button--primary" href="../../app/board.html?board=insurance">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Claims intake & adjudication agent](#claims-agent) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Commercial underwriting submission triage](#underwriting-triage) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Policyholder service assistant](#policy-servicing) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Claims fraud detection & SIU referral](#fraud-siu) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Subrogation opportunity detection](#subrogation-recovery) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Catastrophe exposure & event response](#cat-exposure) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

## Claims intake & adjudication agent { #claims-agent }

**Problem.** Adjusters read notes, photos and policy wording to decide coverage and reserves.

**Value.** An agent summarizes the claim, checks coverage against policy wording, flags fraud indicators and recommends next steps.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Claims system<br/>• Adjuster notes<br/>• Policy documents<br/>• Photos and invoices"]
  ING["<b>② Ingest</b><br/>• Openflow CDC<br/>• Stage uploads"]
  STO["<b>③ Store & transform</b><br/>• Claims tables<br/>• Stage - documents and images"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - invoices<br/>• AI_COMPLETE multimodal - damage photos<br/>• Cortex Search - notes and guidelines<br/>• Semantic view - claims<br/>• Cortex Agent - claims"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Adjuster Streamlit app"]
  CON["<b>⑥ Consume</b><br/>• Claims adjusters<br/>• SIU"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance&amp;uc=claims-agent">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_EXTRACT - invoices · AI_COMPLETE multimodal - damage photos · Cortex Search - notes and guidelines · Semantic view - claims · Cortex Agent - claims |
| KPIs | Claim cycle time · Leakage · Adjuster capacity |

**Related quickstarts**

- [Insurance Claims Agent](https://www.snowflake.com/en/developers/guides/insurance-claims-agent/)
- [Snowflake-Labs/sfguide-insurance-claims-agent (code)](https://github.com/Snowflake-Labs/sfguide-insurance-claims-agent)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Commercial underwriting submission triage { #underwriting-triage }

**Problem.** Broker submissions arrive as emails, SOVs and loss runs in inconsistent formats.

**Value.** Extract and normalize submission data, score appetite fit, and route to the right underwriter with a summary.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Broker email<br/>• SOV spreadsheets<br/>• Loss runs PDFs<br/>• Third-party risk data"]
  ING["<b>② Ingest</b><br/>• Openflow - email and SharePoint<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Stage - submissions<br/>• Normalized submission tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• AI_EXTRACT<br/>• AI_CLASSIFY - line of business<br/>• Snowflake ML - appetite score<br/>• Cortex Agent - triage summary"]
  SRV["<b>⑤ Serve</b><br/>• Underwriter workbench<br/>• Workflow via MCP"]
  CON["<b>⑥ Consume</b><br/>• Underwriters<br/>• Portfolio managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance&amp;uc=underwriting-triage">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT · AI_EXTRACT · AI_CLASSIFY - line of business · Snowflake ML - appetite score · Cortex Agent - triage summary |
| KPIs | Quote turnaround · Hit ratio · Submission data completeness |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Policyholder service assistant { #policy-servicing }

**Problem.** Contact-center agents search many systems to answer coverage and billing questions.

**Value.** Real-time answers grounded in the policy, billing and claim status, with call summaries.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Policy admin<br/>• Billing<br/>• Call recordings<br/>• Knowledge base"]
  ING["<b>② Ingest</b><br/>• Openflow CDC<br/>• Stage - audio"]
  STO["<b>③ Store & transform</b><br/>• Customer 360<br/>• Stage - KB and audio"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - KB and policy wording<br/>• Semantic view - policy and billing<br/>• AI_TRANSCRIBE + AI_SUMMARIZE<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Contact-center desktop via REST API"]
  CON["<b>⑥ Consume</b><br/>• Service reps<br/>• QA team"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance&amp;uc=policy-servicing">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Cortex Search - KB and policy wording · Semantic view - policy and billing · AI_TRANSCRIBE + AI_SUMMARIZE · Cortex Agent |
| KPIs | Average handle time · First-contact resolution · QA coverage |

**Related quickstarts**

- [Building an AI Agent for Healthcare (payer contact center)](https://www.snowflake.com/en/developers/guides/ai-agent-health-payers-cc/)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Claims fraud detection & SIU referral { #fraud-siu }

**Problem.** Fraud rings and padded claims slip through rules-based detection.

**Value.** ML fraud scores plus agent-written referral narratives that cite claim notes and network links.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Claims<br/>• Adjuster notes<br/>• Third-party data"]
  ING["<b>② Ingest</b><br/>• Openflow CDC<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Claims features"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - fraud score<br/>• AI_EXTRACT - entities from notes<br/>• Cortex Agent - SIU referral<br/>• Code sandbox - network analysis"]
  SRV["<b>⑤ Serve</b><br/>• SIU queue app"]
  CON["<b>⑥ Consume</b><br/>• SIU investigators"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance&amp;uc=fraud-siu">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Snowflake ML - fraud score · AI_EXTRACT - entities from notes · Cortex Agent - SIU referral · Code sandbox - network analysis |
| KPIs | Fraud detection rate · False positives |

**Related quickstarts**

- [Insurance Claims Agent](https://www.snowflake.com/en/developers/guides/insurance-claims-agent/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Subrogation opportunity detection { #subrogation-recovery }

**Problem.** Recoverable claims go unpursued because liability clues hide in notes.

**Value.** Read adjuster notes and police reports, score recovery potential and draft demand letters.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Claim notes<br/>• Police reports PDF<br/>• Payments"]
  ING["<b>② Ingest</b><br/>• Stage - documents<br/>• Openflow CDC"]
  STO["<b>③ Store & transform</b><br/>• Claims lakehouse"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - liability facts<br/>• Snowflake ML - recovery score<br/>• AI_COMPLETE - demand letter draft"]
  SRV["<b>⑤ Serve</b><br/>• Recovery queue (Streamlit)"]
  CON["<b>⑥ Consume</b><br/>• Subrogation unit"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance&amp;uc=subrogation-recovery">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_EXTRACT - liability facts · Snowflake ML - recovery score · AI_COMPLETE - demand letter draft |
| KPIs | Recovery rate · Leakage avoided |

**Related quickstarts**

- [Insurance Claims Agent](https://www.snowflake.com/en/developers/guides/insurance-claims-agent/)

## Catastrophe exposure & event response { #cat-exposure }

**Problem.** During a hurricane, carriers can't quickly see exposed policies and expected claims.

**Value.** Join live hazard footprints with the policy book, and give an agent for exposure Q&A and proactive outreach.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Hazard feeds (Marketplace)<br/>• Policy and location data<br/>• Reinsurance treaties"]
  ING["<b>② Ingest</b><br/>• Marketplace<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Geospatial exposure tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - exposure<br/>• Cortex Analyst<br/>• Cortex Agent - cat response"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Outreach lists to CRM"]
  CON["<b>⑥ Consume</b><br/>• Cat modelers<br/>• Claims leadership"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance&amp;uc=cat-exposure">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Semantic view - exposure · Cortex Analyst · Cortex Agent - cat response |
| KPIs | Time to exposure estimate · Proactive contacts |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
