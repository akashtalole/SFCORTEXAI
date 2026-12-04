# Financial Services (Banking & Capital Markets)

Banks, asset managers and capital-markets firms combine highly regulated structured data (ledgers, transactions, positions) with huge volumes of unstructured content (research, filings, call transcripts, KYC files). Cortex AI lets them apply LLMs to both without moving data out of the governed perimeter.

<a class="md-button md-button--primary" href="../../app/board.html?board=financial-services">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [AML / fraud alert investigation co-pilot](#aml-alert-triage) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Research, filings & earnings-call intelligence](#research-intelligence) | [RAG over documents](../reference-architectures/patterns/rag.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Wealth advisor co-pilot](#wealth-advisor) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Liquidity, risk & regulatory reporting assistant](#liquidity-regulatory) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Commercial credit memo generation](#credit-memo) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |
| [Complaints & conduct-risk analytics](#complaints-conduct) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [Real-time payments fraud scoring & analyst co-pilot](#payments-fraud-rt) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Communications & trade surveillance triage](#trade-surveillance) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Collections & hardship assistant](#collections-assistant) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

## AML / fraud alert investigation co-pilot { #aml-alert-triage }

**Problem.** Thousands of transaction-monitoring alerts per day, over 90% false positives, and 45–90 minutes of manual evidence gathering per alert.

**Value.** An agent assembles evidence packs and drafts dispositions and SAR narratives. Investigators decide.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Core banking transactions<br/>• TM alert system<br/>• KYC / CDD files<br/>• Adverse media feed"]
  ING["<b>② Ingest</b><br/>• Openflow CDC<br/>• Snowpipe Streaming<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Dynamic Tables - alert features<br/>• Iceberg txn history<br/>• Stage - KYC PDFs"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT + AI_EXTRACT on KYC<br/>• Cortex Search - KYC and prior cases<br/>• Semantic view - transactions<br/>• Cortex Agent - investigation lead<br/>• Code sandbox - graph features"]
  SRV["<b>⑤ Serve</b><br/>• Investigator Streamlit app<br/>• CoWork<br/>• Case mgmt via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• AML investigators<br/>• QA / model risk"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=aml-alert-triage">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Iceberg Tables`](../products/iceberg.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT + AI_EXTRACT on KYC · Cortex Search - KYC and prior cases · Semantic view - transactions · Cortex Agent - investigation lead · Code sandbox - graph features |
| KPIs | Minutes per alert · True-positive recall vs baseline · SAR QA defects |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)
- [Best Practices for Building Cortex Agents](https://www.snowflake.com/en/developers/guides/best-practices-to-building-cortex-agents/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/kyc-aml.md).

## Research, filings & earnings-call intelligence { #research-intelligence }

**Problem.** Analysts read hundreds of filings, broker notes and call transcripts each quarter.

**Value.** Ask cross-document questions with citations, track sentiment and guidance changes, and join them to market data.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• SEC / regulatory filings<br/>• Broker research PDFs<br/>• Earnings call audio<br/>• Market data"]
  ING["<b>② Ingest</b><br/>• Marketplace data<br/>• Openflow - SharePoint and S3<br/>• Snowpipe"]
  STO["<b>③ Store & transform</b><br/>• Stage - documents and audio<br/>• Chunk tables<br/>• Price and fundamentals tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE - calls<br/>• AI_PARSE_DOCUMENT<br/>• AI_SENTIMENT / AI_CLASSIFY<br/>• Cortex Search<br/>• Semantic view - fundamentals<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Streamlit research app<br/>• MCP to analyst IDE"]
  CON["<b>⑥ Consume</b><br/>• Research analysts<br/>• Portfolio managers"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=research-intelligence">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_TRANSCRIBE - calls · AI_PARSE_DOCUMENT · AI_SENTIMENT / AI_CLASSIFY · Cortex Search · Semantic view - fundamentals · Cortex Agent |
| KPIs | Hours saved per earnings season · Coverage breadth · Citation accuracy |

**Related quickstarts**

- [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)
- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Wealth advisor co-pilot { #wealth-advisor }

**Problem.** Advisors prepare for client meetings by stitching together portfolios, CRM notes, market views and product shelves.

**Value.** A meeting brief agent with portfolio drift, life events, house views and suitable products, all governed by client entitlements.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Portfolio and holdings<br/>• CRM notes<br/>• House research<br/>• Product shelf"]
  ING["<b>② Ingest</b><br/>• Openflow - Salesforce<br/>• Snowpipe<br/>• Secure data sharing"]
  STO["<b>③ Store & transform</b><br/>• Client 360 tables<br/>• Row access policy by advisor book<br/>• Stage - research"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - client portfolio<br/>• Cortex Search - research and notes<br/>• Cortex Agent - advisor brief<br/>• AI_COMPLETE - email draft"]
  SRV["<b>⑤ Serve</b><br/>• CRM embedded panel via REST API<br/>• CoWork<br/>• Teams via MCP"]
  CON["<b>⑥ Consume</b><br/>• Financial advisors<br/>• Supervision / compliance"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=wealth-advisor">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`Agents REST API`](../products/agents-rest-api.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Semantic view - client portfolio · Cortex Search - research and notes · Cortex Agent - advisor brief · AI_COMPLETE - email draft |
| KPIs | Meeting prep time · Advisor NPS · Suitability exceptions |

**Related quickstarts**

- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Getting Started with Managed Snowflake MCP Server](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-mcp-server/)

## Liquidity, risk & regulatory reporting assistant { #liquidity-regulatory }

**Problem.** Treasury and risk teams answer ad-hoc regulator and ALCO questions over complex metric definitions, such as LCR and NSFR.

**Value.** Governed text-to-SQL over certified risk metrics, with explanations that cite the policy definition.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Treasury systems<br/>• GL<br/>• Regulatory rulebooks"]
  ING["<b>② Ingest</b><br/>• Openflow CDC<br/>• Snowpipe"]
  STO["<b>③ Store & transform</b><br/>• Certified risk marts<br/>• Stage - rulebooks"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - risk metrics with verified queries<br/>• Cortex Search - rulebooks and policies<br/>• Snowflake ML forecasting - LCR<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Streamlit dashboards"]
  CON["<b>⑥ Consume</b><br/>• Treasury<br/>• Risk<br/>• Regulatory reporting"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=liquidity-regulatory">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | Semantic view - risk metrics with verified queries · Cortex Search - rulebooks and policies · Snowflake ML forecasting - LCR · Cortex Agent |
| KPIs | Time to answer regulator queries · Metric consistency · Forecast error |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [Multi-Domain Operations Agent with Semantic Views and Cortex Agents](https://www.snowflake.com/en/developers/blog/operations-intelligence-agent-semantic-views/)

## Commercial credit memo generation { #credit-memo }

**Problem.** Credit analysts spend days writing memos from financial statements, covenants and industry data.

**Value.** Extract financials from statements, compute ratios, and draft a memo with cited sources for the analyst to edit.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Borrower financial statements<br/>• Loan system<br/>• Industry data"]
  ING["<b>② Ingest</b><br/>• Stage uploads<br/>• Openflow<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Stage - statements<br/>• Extracted financials table"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• AI_EXTRACT - spreads<br/>• Code sandbox - ratios<br/>• Cortex Agent - memo drafter"]
  SRV["<b>⑤ Serve</b><br/>• Streamlit memo workbench"]
  CON["<b>⑥ Consume</b><br/>• Credit analysts<br/>• Credit committee"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=credit-memo">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_PARSE_DOCUMENT · AI_EXTRACT - spreads · Code sandbox - ratios · Cortex Agent - memo drafter |
| KPIs | Memo cycle time · Spreading accuracy · Rework rate |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
- [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)

## Complaints & conduct-risk analytics { #complaints-conduct }

**Problem.** Complaint root causes and conduct risks are hidden in free text.

**Value.** Classify complaints, detect vulnerable-customer and conduct signals, and report trends to risk committees.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Complaints<br/>• Call transcripts<br/>• Product data"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage - audio"]
  STO["<b>③ Store & transform</b><br/>• Complaints marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• AI_CLASSIFY - root cause<br/>• AI_FILTER - vulnerability cues<br/>• Semantic view - complaints"]
  SRV["<b>⑤ Serve</b><br/>• Risk dashboards<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Conduct risk<br/>• Customer ops"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=complaints-conduct">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | AI_TRANSCRIBE · AI_CLASSIFY - root cause · AI_FILTER - vulnerability cues · Semantic view - complaints |
| KPIs | Complaint resolution time · Regulatory breaches |

**Related quickstarts**

- [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)
- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)

## Real-time payments fraud scoring & analyst co-pilot { #payments-fraud-rt }

**Problem.** Instant payments leave seconds to stop fraud, and analysts drown in alerts.

**Value.** Stream scoring with an ML model plus an agent that explains each alert and drafts the case.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Payment messages (ISO 20022)<br/>• Device and login events<br/>• Customer profile"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Openflow CDC"]
  STO["<b>③ Store & transform</b><br/>• Dynamic Tables - features (1 min lag)"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML model - fraud score (Model Registry)<br/>• AI_COMPLETE - alert explanation<br/>• Cortex Agent - fraud analyst"]
  SRV["<b>⑤ Serve</b><br/>• Case management Streamlit<br/>• REST API to payment hub"]
  CON["<b>⑥ Consume</b><br/>• Fraud analysts<br/>• Payments ops"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=payments-fraud-rt">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Snowflake ML model - fraud score (Model Registry) · AI_COMPLETE - alert explanation · Cortex Agent - fraud analyst |
| KPIs | Fraud loss bps · False-positive rate · Time to decision |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Communications & trade surveillance triage { #trade-surveillance }

**Problem.** Surveillance teams review thousands of lexicon hits that are mostly noise.

**Value.** Transcribe and classify voice and chat, link them to trades, and rank true-risk alerts with a narrative.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Voice recordings<br/>• Chat / email archives<br/>• Order and trade blotter"]
  ING["<b>② Ingest</b><br/>• Stage - audio<br/>• Openflow - archive connector"]
  STO["<b>③ Store & transform</b><br/>• Comms and trades graph tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE - voice<br/>• AI_CLASSIFY - misconduct typology<br/>• Cortex Search - comms<br/>• Cortex Agent - surveillance"]
  SRV["<b>⑤ Serve</b><br/>• Surveillance workbench (Streamlit)"]
  CON["<b>⑥ Consume</b><br/>• Compliance surveillance"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=trade-surveillance">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_TRANSCRIBE - voice · AI_CLASSIFY - misconduct typology · Cortex Search - comms · Cortex Agent - surveillance |
| KPIs | Alert precision · Review hours per alert |

**Related quickstarts**

- [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)
- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)

## Collections & hardship assistant { #collections-assistant }

**Problem.** Collectors use one script for every customer, and hardship cases are missed.

**Value.** Segment by propensity-to-pay, detect hardship in conversations and suggest compliant treatment.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Loan ledger<br/>• Call transcripts<br/>• Hardship policy"]
  ING["<b>② Ingest</b><br/>• Openflow CDC<br/>• Stage - call audio"]
  STO["<b>③ Store & transform</b><br/>• Collections mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - propensity to pay<br/>• AI_SENTIMENT - hardship signals<br/>• Cortex Search - policy<br/>• Cortex Agent - collections"]
  SRV["<b>⑤ Serve</b><br/>• Agent desktop<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Collectors<br/>• Collections strategy"]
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

<a class="sf-board-link" href="../../app/board.html?board=financial-services&amp;uc=collections-assistant">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | Snowflake ML - propensity to pay · AI_SENTIMENT - hardship signals · Cortex Search - policy · Cortex Agent - collections |
| KPIs | Cure rate · Complaints per 1k contacts |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)
