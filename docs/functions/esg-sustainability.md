# ESG & Sustainability

Emissions accounting, disclosures and supplier sustainability.

<a class="md-button md-button--primary" href="../../app/board.html?board=esg-sustainability">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Scope 3 emissions estimation](#scope3-emissions) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [ESG disclosure drafting (CSRD / ISSB)](#esg-disclosure) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Supplier ESG screening](#supplier-esg) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

## Scope 3 emissions estimation { #scope3-emissions }

**Problem.** Scope 3 relies on spend-based guesses and supplier surveys.

**Value.** Classify spend to emission factors, ingest supplier PCFs and compute auditable emissions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• AP spend<br/>• Supplier PCF documents<br/>• Emission factor databases (Marketplace)"]
  ING["<b>② Ingest</b><br/>• Marketplace<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Emissions ledger"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - spend category<br/>• AI_EXTRACT - PCF values<br/>• Semantic view - emissions"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Disclosure tooling"]
  CON["<b>⑥ Consume</b><br/>• Sustainability team"]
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

<a class="sf-board-link" href="../../app/board.html?board=esg-sustainability&amp;uc=scope3-emissions">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | AI_CLASSIFY - spend category · AI_EXTRACT - PCF values · Semantic view - emissions |
| KPIs | Primary-data coverage · Close time |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)

## ESG disclosure drafting (CSRD / ISSB) { #esg-disclosure }

**Problem.** Disclosure drafting pulls data and narrative from dozens of owners.

**Value.** Map datapoints to standards, check completeness and draft narrative sections with citations.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• ESG datapoints<br/>• Policies<br/>• Prior reports"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Disclosure tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - policies and reports<br/>• Semantic view - ESG metrics<br/>• Cortex Agent - disclosure drafter"]
  SRV["<b>⑤ Serve</b><br/>• Review Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Sustainability and finance"]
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

<a class="sf-board-link" href="../../app/board.html?board=esg-sustainability&amp;uc=esg-disclosure">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | Cortex Search - policies and reports · Semantic view - ESG metrics · Cortex Agent - disclosure drafter |
| KPIs | Datapoint completeness · Drafting time |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Supplier ESG screening { #supplier-esg }

**Problem.** Supplier questionnaires are long and rarely compared.

**Value.** Extract answers, score against policy, and flag missing evidence and controversies.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Supplier questionnaires<br/>• Certificates<br/>• Controversy news"]
  ING["<b>② Ingest</b><br/>• Stage<br/>• Marketplace"]
  STO["<b>③ Store & transform</b><br/>• Supplier ESG tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - answers<br/>• Cortex Search - controversies<br/>• AI_CLASSIFY - risk tier"]
  SRV["<b>⑤ Serve</b><br/>• Procurement portal"]
  CON["<b>⑥ Consume</b><br/>• Procurement<br/>• Sustainability"]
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

<a class="sf-board-link" href="../../app/board.html?board=esg-sustainability&amp;uc=supplier-esg">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | AI_EXTRACT - answers · Cortex Search - controversies · AI_CLASSIFY - risk tier |
| KPIs | Suppliers screened · High-risk suppliers engaged |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
