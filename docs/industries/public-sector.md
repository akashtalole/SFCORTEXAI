# Public Sector

Agencies need sovereign, auditable AI. Patterns here favour region-pinned models, strict RBAC, full audit trails and read-only or approval-gated agents.

<a class="md-button md-button--primary" href="../../app/board.html?board=public-sector">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Constituent services assistant](#constituent-services) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Grants & procurement document review](#grants-procurement) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Policy research & legislative analysis agent](#policy-research) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Benefits program integrity](#benefits-integrity) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [FOIA / public-records request processing](#foia-records) | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

## Constituent services assistant { #constituent-services }

**Problem.** Citizens and caseworkers struggle to navigate programs, eligibility rules and case status.

**Value.** Grounded answers on program rules, and case-status lookups for authenticated caseworkers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Program rules and FAQs<br/>• Case management system"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Case tables with row policies<br/>• Stage - policy docs"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - rules<br/>• Semantic view - cases<br/>• Cortex Agent<br/>• Cortex AI Guardrails"]
  SRV["<b>⑤ Serve</b><br/>• Caseworker app<br/>• Public web chatbot via REST API"]
  CON["<b>⑥ Consume</b><br/>• Caseworkers<br/>• Citizens"]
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

<a class="sf-board-link" href="../../app/board.html?board=public-sector&amp;uc=constituent-services">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) [`Cortex AI Guardrails`](../products/guardrails.md) |
| Cortex AI & ML | Cortex Search - rules · Semantic view - cases · Cortex Agent · Cortex AI Guardrails |
| KPIs | Call volume deflected · Case processing time |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)
- [AI Guardrails with Snowflake Cortex REST API](https://www.snowflake.com/en/developers/guides/cortex-rest-api-guardrails/)

## Grants & procurement document review { #grants-procurement }

**Problem.** Reviewers check long applications and bids for compliance and scoring criteria.

**Value.** Extract required elements, check compliance with citations, and draft scoring rationales for reviewers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Applications and bids<br/>• Solicitation criteria"]
  ING["<b>② Ingest</b><br/>• Stage uploads"]
  STO["<b>③ Store & transform</b><br/>• Stage - submissions<br/>• Extracted elements"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• AI_EXTRACT<br/>• Cortex Search - criteria<br/>• Cortex Agent - compliance checker"]
  SRV["<b>⑤ Serve</b><br/>• Review workbench"]
  CON["<b>⑥ Consume</b><br/>• Grant officers<br/>• Contracting officers"]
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

<a class="sf-board-link" href="../../app/board.html?board=public-sector&amp;uc=grants-procurement">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT · AI_EXTRACT · Cortex Search - criteria · Cortex Agent - compliance checker |
| KPIs | Review time per submission · Compliance defects |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)

## Policy research & legislative analysis agent { #policy-research }

**Problem.** Analysts trace impacts across statutes, regulations and program data.

**Value.** Search legal corpora and link them to program metrics for impact briefs.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Statutes and regulations<br/>• Program outcome data"]
  ING["<b>② Ingest</b><br/>• Marketplace data<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Stage - legal texts<br/>• Program marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search<br/>• Semantic view - programs<br/>• Cortex Agent - research"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Policy analysts"]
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

<a class="sf-board-link" href="../../app/board.html?board=public-sector&amp;uc=policy-research">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Cortex Search · Semantic view - programs · Cortex Agent - research |
| KPIs | Brief turnaround · Citation accuracy |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Benefits program integrity { #benefits-integrity }

**Problem.** Improper payments are found long after money is gone.

**Value.** Score applications for risk, explain anomalies and draft caseworker referrals, with humans deciding.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Applications<br/>• Supporting documents<br/>• Payments"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage - documents"]
  STO["<b>③ Store & transform</b><br/>• Case tables with row access by agency"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - document facts<br/>• Snowflake ML - anomaly scoring<br/>• Cortex Agent - integrity analyst"]
  SRV["<b>⑤ Serve</b><br/>• Caseworker Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Program integrity units"]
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

<a class="sf-board-link" href="../../app/board.html?board=public-sector&amp;uc=benefits-integrity">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | AI_EXTRACT - document facts · Snowflake ML - anomaly scoring · Cortex Agent - integrity analyst |
| KPIs | Improper payment rate · Referral precision |

**Related quickstarts**

- [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)

## FOIA / public-records request processing { #foia-records }

**Problem.** Records requests take months of searching and manual redaction.

**Value.** Find responsive records, propose PII redactions and draft response letters for officer review.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Email and document archives<br/>• Request intake"]
  ING["<b>② Ingest</b><br/>• Openflow - archive<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Records index"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - records<br/>• AI_EXTRACT - PII spans<br/>• AI_COMPLETE - response letter"]
  SRV["<b>⑤ Serve</b><br/>• Records officer Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Records officers"]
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

<a class="sf-board-link" href="../../app/board.html?board=public-sector&amp;uc=foia-records">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Cortex Search - records · AI_EXTRACT - PII spans · AI_COMPLETE - response letter |
| KPIs | Backlog age · Hours per request |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
