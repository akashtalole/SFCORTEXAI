# Insurance Distribution (IMO / FMO / Agencies)

Insurance marketing organizations (IMOs, FMOs, BGAs) and large agency networks distribute many carriers' life, annuity, health and Medicare products through hundreds of thousands to millions of independent agents across all 50 states. The data is hierarchical (uplines and downlines), document-heavy (contracting, commission statements, applications) and highly regulated (state licensing, Medicare marketing, TCPA, suitability and best interest). Snowflake gives one governed hub for carrier, agent and client data. Cortex AI agents serve agents at scale without each agent needing a Snowflake user. See the [insurance distribution blueprint](../use-cases/insurance-distribution.md).

<a class="md-button md-button--primary" href="../../app/board.html?board=insurance-distribution">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Producer sales co-pilot (products, underwriting, quoting)](#producer-copilot) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Agent onboarding, contracting & licensing automation](#contracting-licensing) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |
| [Commission statement ingestion & reconciliation](#commission-reconciliation) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [Lead scoring & licensed-agent routing](#lead-routing) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L3 · Act within limits | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Sales call compliance (Medicare, TCPA, suitability)](#sales-call-compliance) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L1 · Recommend | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [Annuity suitability & best-interest case review](#suitability-review) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Marketing material generation & compliance pre-review](#marketing-content-review) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [New-business case status & NIGO resolution agent](#case-status-nigo) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |
| [Upline & agency production analytics](#upline-analytics) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Agent activation, retention & recruiting insights](#agent-retention) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Agent service desk agent (commissions, contracting, cases)](#agent-service-desk) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) |
| [Book-of-business persistency & cross-sell](#book-persistency) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |

## Producer sales co-pilot (products, underwriting, quoting) { #producer-copilot }

**Problem.** Independent agents sell many carriers' products and can't keep up with product rules, state availability and underwriting guidelines. Wrong answers cause declines and complaints.

**Value.** A mobile or portal co-pilot answers product and field-underwriting questions with citations, compares eligible products for a client profile, and pre-fills quote requests.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Carrier product guides and rate books<br/>• Field underwriting guidelines<br/>• State product availability<br/>• Quote engine APIs"]
  ING["<b>② Ingest</b><br/>• Stage - carrier PDFs<br/>• Openflow - carrier feeds"]
  STO["<b>③ Store & transform</b><br/>• Product and availability tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT - guides<br/>• Cortex Search - product and UW guides (by carrier and state)<br/>• Semantic view - product availability<br/>• Cortex Agent - producer co-pilot"]
  SRV["<b>⑤ Serve</b><br/>• Agent portal and mobile app via Agents REST API"]
  CON["<b>⑥ Consume</b><br/>• Independent agents<br/>• Agency managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=producer-copilot">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) [`Cortex AI Guardrails`](../products/guardrails.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT - guides · Cortex Search - product and UW guides (by carrier and state) · Semantic view - product availability · Cortex Agent - producer co-pilot |
| KPIs | Quote-to-app rate · Not-in-good-order (NIGO) rate · Time to answer |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/insurance-distribution.md#1-producer-co-pilot).

## Agent onboarding, contracting & licensing automation { #contracting-licensing }

**Problem.** Onboarding thousands of agents a month means checking licenses, appointments, E&O and AML training across 50 states and dozens of carriers by hand.

**Value.** Extract onboarding documents, verify licenses and lines of authority against licensing data, track carrier appointments, and route exceptions. Contracting staff approve.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Contracting packets (PDF)<br/>• NIPR / state licensing data<br/>• E&O certificates<br/>• AML and product training records<br/>• Carrier appointment feeds"]
  ING["<b>② Ingest</b><br/>• Stage - documents<br/>• Openflow - licensing and LMS feeds"]
  STO["<b>③ Store & transform</b><br/>• Producer master with license and appointment history"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - license, E&O and training fields<br/>• AI_CLASSIFY - document type<br/>• Cortex Agent - contracting (validation tools)"]
  SRV["<b>⑤ Serve</b><br/>• Contracting workbench (Streamlit)<br/>• Carrier submission via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Contracting team<br/>• Agents"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=contracting-licensing">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | AI_EXTRACT - license, E&O and training fields · AI_CLASSIFY - document type · Cortex Agent - contracting (validation tools) |
| KPIs | Days to ready-to-sell · Contracting cost per agent · Appointment errors |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
- [Insurance Claims Agent](https://www.snowflake.com/en/developers/guides/insurance-claims-agent/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/insurance-distribution.md#2-contracting-licensing).

## Commission statement ingestion & reconciliation { #commission-reconciliation }

**Problem.** Carriers send hundreds of commission statement formats. Mismatches, missing overrides and chargebacks across deep hierarchies cause disputes and agent churn.

**Value.** Extract statements into one ledger, reconcile against expected commission schedules and the hierarchy, explain variances, and answer "why was I paid this?" for each agent.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Carrier commission statements (PDF, CSV, EDI)<br/>• Commission schedules and contracts<br/>• Hierarchy (upline / downline)<br/>• Policy placement data"]
  ING["<b>② Ingest</b><br/>• Stage - statements<br/>• Openflow - carrier feeds"]
  STO["<b>③ Store & transform</b><br/>• Commission ledger and Dynamic Tables - expected vs paid"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - statement lines<br/>• AI_CLASSIFY - adjustment type<br/>• Semantic view - commissions<br/>• Cortex Agent - commission analyst"]
  SRV["<b>⑤ Serve</b><br/>• Agent portal via REST API<br/>• Finance Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Commission ops<br/>• Agents<br/>• Finance"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=commission-reconciliation">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | AI_EXTRACT - statement lines · AI_CLASSIFY - adjustment type · Semantic view - commissions · Cortex Agent - commission analyst |
| KPIs | Auto-reconciled share · Disputes per 1k agents · Days to pay |

**Related quickstarts**

- [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)
- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/insurance-distribution.md#3-commissions).

## Lead scoring & licensed-agent routing { #lead-routing }

**Problem.** Leads go to agents who aren't licensed or appointed for the state or product, or who are already overloaded. Speed-to-lead suffers and compliance risk rises.

**Value.** Score leads, then route each to the best eligible agent (license, appointment, product certification, capacity, conversion history) in seconds, with consent checks.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Web and call-center leads<br/>• Consent records (TCPA)<br/>• Producer licenses and appointments<br/>• Agent capacity and outcomes"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming - leads<br/>• Openflow CDC"]
  STO["<b>③ Store & transform</b><br/>• Dynamic Tables - eligible-agent matrix"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - conversion propensity<br/>• Cortex Agent - routing rules (deterministic procedure)<br/>• AI_CLASSIFY - lead intent"]
  SRV["<b>⑤ Serve</b><br/>• CRM and dialer via REST API"]
  CON["<b>⑥ Consume</b><br/>• Agents<br/>• Call centers<br/>• Marketing"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=lead-routing">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L3 · Act within limits |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Snowflake ML - conversion propensity · Cortex Agent - routing rules (deterministic procedure) · AI_CLASSIFY - lead intent |
| KPIs | Speed to lead · Lead-to-app conversion · Ineligible assignments (target 0) |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/insurance-distribution.md#4-lead-routing).

## Sales call compliance (Medicare, TCPA, suitability) { #sales-call-compliance }

**Problem.** Regulated sales calls (Medicare Advantage, annuities) need scripted disclosures and recordings, but QA samples only a tiny fraction.

**Value.** Transcribe every call, check required disclosures and prohibited statements, score risk and route flagged calls to compliance with evidence timestamps.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Call recordings<br/>• Enrollment records<br/>• Disclosure scripts and rules"]
  ING["<b>② Ingest</b><br/>• Stage - audio<br/>• Openflow - telephony"]
  STO["<b>③ Store & transform</b><br/>• Call compliance tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE - calls<br/>• AI_CLASSIFY - disclosure present / missing<br/>• AI_COMPLETE - evidence summary<br/>• Semantic view - compliance KPIs"]
  SRV["<b>⑤ Serve</b><br/>• Compliance review Streamlit<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Compliance<br/>• Agency managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=sales-call-compliance">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L1 · Recommend |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_TRANSCRIBE - calls · AI_CLASSIFY - disclosure present / missing · AI_COMPLETE - evidence summary · Semantic view - compliance KPIs |
| KPIs | Calls reviewed (target 100%) · Disclosure miss rate · Complaints and rapid disenrollments |

**Related quickstarts**

- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/insurance-distribution.md#5-compliance).

## Annuity suitability & best-interest case review { #suitability-review }

**Problem.** Annuity and life cases need suitability and best-interest documentation. Reviewers re-read long applications, fact-finders and replacement forms.

**Value.** Extract client facts, check them against suitability rules and product features, flag replacement and senior-investor risks, and draft the reviewer note.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Applications and fact-finders<br/>• Replacement forms<br/>• Product features<br/>• Suitability policies"]
  ING["<b>② Ingest</b><br/>• Stage - case documents"]
  STO["<b>③ Store & transform</b><br/>• Case tables with PII masking"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - client profile and replacement data<br/>• Cortex Search - suitability policies and product features<br/>• Cortex Agent - case reviewer"]
  SRV["<b>⑤ Serve</b><br/>• Principal review Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Suitability principals<br/>• Agents"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=suitability-review">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Cortex AI Guardrails`](../products/guardrails.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | AI_EXTRACT - client profile and replacement data · Cortex Search - suitability policies and product features · Cortex Agent - case reviewer |
| KPIs | Review time per case · Exceptions caught pre-submission |

**Related quickstarts**

- [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/insurance-distribution.md#5-compliance).

## Marketing material generation & compliance pre-review { #marketing-content-review }

**Problem.** Agents create their own ads, mailers and social posts. Most aren't filed for approval, and approvals take weeks.

**Value.** Generate on-brand, pre-approved templates per product and state, pre-screen agent-submitted material against carrier and regulatory rules, and track filing IDs.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Agent-submitted materials<br/>• Carrier marketing rules<br/>• Regulatory marketing guidelines<br/>• Approved template library"]
  ING["<b>② Ingest</b><br/>• Stage - uploads"]
  STO["<b>③ Store & transform</b><br/>• Material review tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• AI_CLASSIFY - rule violations<br/>• Cortex Search - rules and approved templates<br/>• AI_COMPLETE - compliant rewrite suggestions"]
  SRV["<b>⑤ Serve</b><br/>• Agent portal via REST API<br/>• Compliance queue (Streamlit)"]
  CON["<b>⑥ Consume</b><br/>• Agents<br/>• Marketing compliance"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=marketing-content-review">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Agents REST API`](../products/agents-rest-api.md) [`Cortex AI Guardrails`](../products/guardrails.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT · AI_CLASSIFY - rule violations · Cortex Search - rules and approved templates · AI_COMPLETE - compliant rewrite suggestions |
| KPIs | Approval cycle time · Non-compliant material in market |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)

## New-business case status & NIGO resolution agent { #case-status-nigo }

**Problem.** Agents and back offices chase carriers for pending requirements. Not-in-good-order (NIGO) applications delay placement and commissions.

**Value.** Normalize carrier status feeds, explain each case's pending requirements in plain language, and draft follow-ups to clients and underwriters.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Carrier case status feeds<br/>• Requirement letters<br/>• Application images"]
  ING["<b>② Ingest</b><br/>• Openflow - carrier feeds<br/>• Stage - letters"]
  STO["<b>③ Store & transform</b><br/>• Case pipeline Dynamic Tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - requirements<br/>• AI_CLASSIFY - NIGO reason<br/>• Cortex Agent - case manager"]
  SRV["<b>⑤ Serve</b><br/>• Agent portal via REST API<br/>• Email and SMS via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Agents<br/>• Case managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=case-status-nigo">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`Agents REST API`](../products/agents-rest-api.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | AI_EXTRACT - requirements · AI_CLASSIFY - NIGO reason · Cortex Agent - case manager |
| KPIs | Days to placement · NIGO rate · Placement ratio |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Upline & agency production analytics { #upline-analytics }

**Problem.** Agency owners with large downlines can't answer simple production, persistency or recruiting questions without spreadsheets.

**Value.** Natural-language analytics over production, persistency and recruiting, scoped automatically to each upline's hierarchy.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Production and placement data<br/>• Hierarchy closure table<br/>• Recruiting pipeline"]
  ING["<b>② Ingest</b><br/>• Openflow CDC"]
  STO["<b>③ Store & transform</b><br/>• Production mart with hierarchy row access"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - production, persistency and recruiting<br/>• Cortex Analyst<br/>• Cortex Agent - agency analyst"]
  SRV["<b>⑤ Serve</b><br/>• Agency portal via REST API<br/>• CoWork for IMO staff"]
  CON["<b>⑥ Consume</b><br/>• Agency owners<br/>• Field marketing<br/>• IMO executives"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=upline-analytics">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Semantic view - production, persistency and recruiting · Cortex Analyst · Cortex Agent - agency analyst |
| KPIs | Self-serve answers share · Report requests to ops |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/insurance-distribution.md#rbac-hierarchy).

## Agent activation, retention & recruiting insights { #agent-retention }

**Problem.** Most contracted agents write little or no business. Recruiting spend is wasted, and producing agents leave quietly.

**Value.** Predict activation and attrition, explain the drivers, and give agency managers next-best actions (training, leads, case support).

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Producer master<br/>• Production history<br/>• Portal engagement<br/>• Training completions"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe Streaming - portal events"]
  STO["<b>③ Store & transform</b><br/>• Producer 360"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - activation and attrition models<br/>• Semantic view - producer health<br/>• AI_COMPLETE - outreach suggestions"]
  SRV["<b>⑤ Serve</b><br/>• Manager dashboards (Streamlit)<br/>• CRM via REST API"]
  CON["<b>⑥ Consume</b><br/>• Agency managers<br/>• Recruiting"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=agent-retention">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Snowflake ML - activation and attrition models · Semantic view - producer health · AI_COMPLETE - outreach suggestions |
| KPIs | Writing-agent ratio · Producer retention · Cost per productive agent |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Agent service desk agent (commissions, contracting, cases) { #agent-service-desk }

**Problem.** Service centers get millions of agent calls and chats about commissions, contracting status and cases.

**Value.** A self-service agent answers from governed data for the signed-in agent only, files tickets with context, and hands off to humans.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Service knowledge base<br/>• Commission ledger<br/>• Contracting status<br/>• Case pipeline"]
  ING["<b>② Ingest</b><br/>• Openflow - ticketing"]
  STO["<b>③ Store & transform</b><br/>• Service tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - KB<br/>• Owner-rights tools - my commissions, my contracting, my cases<br/>• Cortex Agent - service desk"]
  SRV["<b>⑤ Serve</b><br/>• Portal chat and IVR via REST API"]
  CON["<b>⑥ Consume</b><br/>• Agents<br/>• Service reps"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=agent-service-desk">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) [`Cortex AI Guardrails`](../products/guardrails.md) |
| Cortex AI & ML | Cortex Search - KB · Owner-rights tools - my commissions, my contracting, my cases · Cortex Agent - service desk |
| KPIs | Containment rate · Average handle time · CSAT |

**Related quickstarts**

- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/insurance-distribution.md#identity-at-scale).

## Book-of-business persistency & cross-sell { #book-persistency }

**Problem.** Lapses and missed renewals erode agents' books, and cross-sell opportunities go unnoticed.

**Value.** Predict lapse risk and life events in each agent's book, then suggest compliant outreach and cross-sell, consent-aware.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• In-force policies<br/>• Billing and payment events<br/>• Client consent and preferences<br/>• Third-party life-event data (Marketplace)"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Marketplace"]
  STO["<b>③ Store & transform</b><br/>• Book of business with masking"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - lapse and cross-sell propensity<br/>• AI_COMPLETE - outreach drafts (approved templates)"]
  SRV["<b>⑤ Serve</b><br/>• Agent portal via REST API<br/>• Marketing automation"]
  CON["<b>⑥ Consume</b><br/>• Agents<br/>• Carrier partners"]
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

<a class="sf-board-link" href="../../app/board.html?board=insurance-distribution&amp;uc=book-persistency">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Agents REST API`](../products/agents-rest-api.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Snowflake ML - lapse and cross-sell propensity · AI_COMPLETE - outreach drafts (approved templates) |
| KPIs | 13-month persistency · Cross-sell rate · Retained premium |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [Build Real-Time Product Recommendations for Retail](https://www.snowflake.com/en/developers/guides/retail-realtime-recommendations/)
