# Finance & FP&A

Close, planning, spend and audit use cases that apply in every industry.

<a class="md-button md-button--primary" href="../../app/board.html?board=finance">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [FP&A planning co-pilot](#fpa-copilot) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Accounts payable invoice automation](#invoice-ap-automation) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |
| [Spend & contract compliance analytics](#spend-analytics) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Internal audit & SOX evidence assistant](#audit-evidence) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Cash application & collections](#cash-application) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |

## FP&A planning co-pilot { #fpa-copilot }

**Problem.** Budget-vs-actual questions and reforecasts consume analyst time every month.

**Value.** Natural-language variance analysis over certified finance semantics, with drafted commentary.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• ERP GL<br/>• Planning system<br/>• HR headcount"]
  ING["<b>② Ingest</b><br/>• Openflow CDC"]
  STO["<b>③ Store & transform</b><br/>• Finance marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - actuals vs plan<br/>• Snowflake ML FORECAST<br/>• Cortex Agent - FP&A"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Excel / BI"]
  CON["<b>⑥ Consume</b><br/>• FP&A<br/>• Business finance partners"]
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

<a class="sf-board-link" href="../../app/board.html?board=finance&amp;uc=fpa-copilot">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | Semantic view - actuals vs plan · Snowflake ML FORECAST · Cortex Agent - FP&A |
| KPIs | Reforecast cycle time · Forecast accuracy |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/financial-close.md).

## Accounts payable invoice automation { #invoice-ap-automation }

**Problem.** AP clerks key in invoices and chase mismatches by hand.

**Value.** Extract invoice fields, 3-way match against POs and receipts, and route exceptions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Supplier invoices PDF<br/>• ERP POs and receipts"]
  ING["<b>② Ingest</b><br/>• Stage - invoices<br/>• Openflow CDC"]
  STO["<b>③ Store & transform</b><br/>• Dynamic Tables - invoice fields"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - invoice fields<br/>• AI_CLASSIFY - exception type<br/>• Cortex Agent - exception resolver"]
  SRV["<b>⑤ Serve</b><br/>• AP exception Streamlit app<br/>• ERP via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• AP team<br/>• Controllers"]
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

<a class="sf-board-link" href="../../app/board.html?board=finance&amp;uc=invoice-ap-automation">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | AI_EXTRACT - invoice fields · AI_CLASSIFY - exception type · Cortex Agent - exception resolver |
| KPIs | Touchless rate · Cost per invoice · Days payable accuracy |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)

## Spend & contract compliance analytics { #spend-analytics }

**Problem.** Off-contract spend and duplicate payments go unnoticed.

**Value.** Classify spend lines to a taxonomy, compare them with contract terms, and flag leakage.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• AP lines<br/>• Contracts<br/>• Supplier master"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage - contracts"]
  STO["<b>③ Store & transform</b><br/>• Spend cube"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - spend taxonomy<br/>• AI_EXTRACT - contract terms<br/>• Cortex Search - contracts<br/>• Semantic view - spend"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Procurement dashboards"]
  CON["<b>⑥ Consume</b><br/>• Procurement<br/>• Finance"]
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

<a class="sf-board-link" href="../../app/board.html?board=finance&amp;uc=spend-analytics">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_CLASSIFY - spend taxonomy · AI_EXTRACT - contract terms · Cortex Search - contracts · Semantic view - spend |
| KPIs | Addressable leakage · Contract coverage |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

## Internal audit & SOX evidence assistant { #audit-evidence }

**Problem.** Auditors spend weeks gathering evidence and testing controls.

**Value.** The agent pulls access logs, change tickets and approvals per control and drafts test workpapers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• ACCESS_HISTORY<br/>• Change tickets<br/>• Control matrix"]
  ING["<b>② Ingest</b><br/>• ACCOUNT_USAGE views<br/>• Openflow - ITSM"]
  STO["<b>③ Store & transform</b><br/>• Controls evidence tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - controls<br/>• Cortex Search - policies<br/>• Cortex Agent - audit<br/>• Code sandbox - sampling"]
  SRV["<b>⑤ Serve</b><br/>• Audit workbench"]
  CON["<b>⑥ Consume</b><br/>• Internal audit<br/>• External auditors"]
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

<a class="sf-board-link" href="../../app/board.html?board=finance&amp;uc=audit-evidence">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | Semantic view - controls · Cortex Search - policies · Cortex Agent - audit · Code sandbox - sampling |
| KPIs | Hours per control test · Findings rework |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Cash application & collections { #cash-application }

**Problem.** Unmatched remittances delay cash posting and inflate DSO.

**Value.** Extract remittance details, match them to open invoices and draft collector follow-ups.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Bank statements<br/>• Remittance emails / PDFs<br/>• AR ledger"]
  ING["<b>② Ingest</b><br/>• Openflow - bank<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• AR tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - remittance lines<br/>• Cortex Agent - matcher<br/>• AI_COMPLETE - dunning email"]
  SRV["<b>⑤ Serve</b><br/>• AR Streamlit<br/>• ERP via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• AR team"]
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

<a class="sf-board-link" href="../../app/board.html?board=finance&amp;uc=cash-application">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | AI_EXTRACT - remittance lines · Cortex Agent - matcher · AI_COMPLETE - dunning email |
| KPIs | Auto-match rate · DSO |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
