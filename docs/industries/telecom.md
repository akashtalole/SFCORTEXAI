# Telecommunications

Telcos join network telemetry with customer interactions. Cortex AI helps NOC teams and customer care find root causes and act before customers churn.

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Network operations assistant](#network-ops) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Care analytics & churn prevention](#churn-care) | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Field technician co-pilot](#field-tech) | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |
| [Billing dispute resolution assistant](#telco-billing-disputes) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L3 · Act within limits | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

## Network operations assistant { #network-ops }

**Problem.** NOC engineers correlate tower alarms, KPIs and customer complaints by hand.

**Value.** Natural-language questions over tower data, joined with call-transcript insights to rank incidents.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Tower telemetry<br/>• Alarms<br/>• Customer call audio"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Stage - audio"]
  STO["<b>③ Store & transform</b><br/>• Network KPI tables<br/>• Transcript tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• AI_SENTIMENT<br/>• Semantic view - network KPIs<br/>• Cortex Analyst<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• NOC Streamlit app<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• NOC engineers<br/>• Network planning"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_TRANSCRIBE · AI_SENTIMENT · Semantic view - network KPIs · Cortex Analyst · Cortex Agent |
| KPIs | MTTR · Incidents correlated · Customer-impact minutes |

**Related quickstarts**

- [Optimizing Network Operations with Snowflake Cortex AI](https://quickstarts.snowflake.com/guide/optimizing-network-operations-with-cortex-ai-call-transcripts-and-tower-data-analysis/index.html)
- [Build an AI Assistant for Telco using AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-telco-with-aisql-and-snowflake-intelligence/)

## Care analytics & churn prevention { #churn-care }

**Problem.** Churn signals in calls and tickets are found too late.

**Value.** Transcribe and classify interactions, score churn risk, and give agents next-best-action suggestions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Call recordings<br/>• Billing<br/>• Usage CDRs"]
  ING["<b>② Ingest</b><br/>• Stage - audio<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Customer 360"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• AI_CLASSIFY - intent and churn cues<br/>• Snowflake ML - churn model<br/>• Cortex Agent - retention assistant"]
  SRV["<b>⑤ Serve</b><br/>• Care desktop via REST API"]
  CON["<b>⑥ Consume</b><br/>• Care agents<br/>• Retention team"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | AI_TRANSCRIBE · AI_CLASSIFY - intent and churn cues · Snowflake ML - churn model · Cortex Agent - retention assistant |
| KPIs | Churn rate · Save rate · Average handle time |

**Related quickstarts**

- [Build an AI Assistant for Telco using AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-telco-with-aisql-and-snowflake-intelligence/)
- [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)

## Field technician co-pilot { #field-tech }

**Problem.** Technicians need equipment procedures and site history on the go.

**Value.** Mobile RAG over procedures and site records, with work-order actions.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Equipment manuals<br/>• Site inventory<br/>• Work orders"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• Asset tables<br/>• Stage - manuals"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - procedures<br/>• Semantic view - sites<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Mobile app via REST API"]
  CON["<b>⑥ Consume</b><br/>• Field technicians"]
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

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Cortex Search - procedures · Semantic view - sites · Cortex Agent |
| KPIs | Truck rolls · First-time fix rate |

**Related quickstarts**

- [Build a RAG-Based Equipment Maintenance App Using Snowflake Cortex](https://quickstarts.snowflake.com/guide/build_rag_based_equipment_maintenance_app_using_snowflake_cortex/index.html)
- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)

## Billing dispute resolution assistant { #telco-billing-disputes }

**Problem.** Bill-shock calls are expensive and repetitive.

**Value.** Explain bill changes line by line from usage and plan data, and issue policy-bound adjustments.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Billing<br/>• CDRs<br/>• Plans"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Billing marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - bills and usage<br/>• Cortex Agent - bill explainer<br/>• Policy SP - adjustments"]
  SRV["<b>⑤ Serve</b><br/>• Care desktop via REST API<br/>• Self-service app"]
  CON["<b>⑥ Consume</b><br/>• Care agents<br/>• Customers"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L3 · Act within limits |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Agents REST API`](../products/agents-rest-api.md) |
| Cortex AI & ML | Semantic view - bills and usage · Cortex Agent - bill explainer · Policy SP - adjustments |
| KPIs | Dispute AHT · Repeat calls |

**Related quickstarts**

- [Build an AI Assistant for Telco using AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-telco-with-aisql-and-snowflake-intelligence/)
