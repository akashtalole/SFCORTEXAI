# Swim-lane framework

Every architecture in this library is drawn on the same **six lanes plus a governance plane**. That makes
architectures comparable, and it maps each box to a Snowflake capability.

## The lanes

| Lane | Question it answers | Typical Snowflake capabilities |
|---|---|---|
| **① Sources** | Where does the data and content come from? | Operational DBs, SaaS apps, files and documents, audio and images, IoT, partner data |
| **② Ingest** | How does it land in Snowflake? | **Openflow** (connectors, CDC, Endpoints), **Snowpipe / Snowpipe Streaming**, COPY, **Marketplace & Secure Data Sharing**, clean rooms, Iceberg catalog integration |
| **③ Store & transform** | How is it stored, modelled and kept fresh? | Standard and **Iceberg** tables, **stages** for unstructured files, **Dynamic Tables**, Streams & Tasks, dbt Projects, Snowpark, Feature Store, Snowflake Postgres |
| **④ Cortex AI & ML** | Where does intelligence happen? | **AI Functions** (`AI_COMPLETE`, `AI_EXTRACT`, `AI_CLASSIFY`…), **Cortex Search**, **Cortex Analyst + Semantic Views**, **Cortex Agents**, code sandbox, **Snowflake ML** (training, registry, forecasting, anomaly detection), fine-tuning |
| **⑤ Serve** | How do people and systems reach it? | **Snowflake CoWork**, **Streamlit**, Agents **REST API**, **managed MCP servers**, **Native Apps**, SPCS services, data sharing, BI tools |
| **⑥ Consume** | Who benefits? | Business users, analysts, operational staff, customers, partner systems, external AI agents |
| **Governance plane** | How is it kept safe, observable and affordable? | **Horizon** (RBAC, masking, row access, tags, lineage), **Cortex AI Guardrails**, **Cortex AI Gateway**, **MCP gateway**, **AI Observability & evaluations**, budgets |

## Generic reference architecture: Snowflake AI Data Cloud

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• ERP · CRM · core systems<br/>• SaaS apps<br/>• Documents · email · PDFs<br/>• Audio · images · video<br/>• IoT · logs · events<br/>• Partner & 3rd-party data"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Snowpipe Streaming<br/>• Marketplace & sharing<br/>• Clean rooms<br/>• Iceberg / external catalogs"]
  STO["<b>③ Store & transform</b><br/>• Tables · Iceberg tables<br/>• Stages for unstructured files<br/>• Dynamic Tables · Streams & Tasks<br/>• dbt Projects · Snowpark<br/>• Feature Store"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI Functions<br/>• Cortex Search<br/>• Semantic Views<br/>• Cortex Analyst<br/>• Cortex Agents<br/>• Code sandbox<br/>• Snowflake ML<br/>• Model Registry"]
  SRV["<b>⑤ Serve</b><br/>• Snowflake CoWork<br/>• Streamlit · Native Apps<br/>• Agents REST API<br/>• Managed MCP servers<br/>• SPCS services · BI"]
  CON["<b>⑥ Consume</b><br/>• Business users<br/>• Apps & customers<br/>• External AI agents"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC · masking · row access · lineage<br/>Cortex AI Guardrails · Cortex AI Gateway + MCP gateway<br/>AI Observability & evals · Budgets"]
  GOV -.- STO
  GOV -.- AI
  GOV -.- SRV
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

## Legend & conventions

| Convention | Meaning |
|---|---|
| Lane colors | Grey = sources, blue = ingest, green = store, purple = AI, orange = serve, pink = consume |
| Dashed yellow box | Governance plane, applied to every lane it touches |
| Lane box | One column per lane. Bullets are the components used in that lane |
| "Semantic view - X" | A governed semantic view used by Cortex Analyst or an agent for domain X |
| "Cortex Search - X" | A Cortex Search service indexing content X |
| "Cortex Agent - X" | An agent object with role X (it may orchestrate several tools) |
| "... via MCP" | Reached through a managed MCP server (inbound) or the MCP gateway (outbound) |
| **Autonomy L0–L3** | L0 inform · L1 recommend · L2 act with approval · L3 act within limits |

## From lanes to decisions

| Decision | Guidance |
|---|---|
| Ingest unstructured files | Land them in an **internal stage with a directory table**. Process with `AI_PARSE_DOCUMENT` and chunk for Search |
| Freshness | Use **Dynamic Tables** with `TARGET_LAG` for derived features and chunk tables. Cortex Search services have their own `TARGET_LAG` |
| Structured Q&A | Always go through **semantic views**, never point the LLM at raw tables |
| Unstructured Q&A | **Cortex Search** with attributes for filtering and citation columns |
| Multi-step reasoning or actions | **Cortex Agents**. Actions go through validated stored procedures or the MCP gateway |
| Serving to business users | **CoWork** first. Use Streamlit when you need a bespoke workflow UI |
| Serving to apps without Snowflake users | **Agents REST API** with app-level auth |
| Serving to external AI tools | **Managed MCP** with per-user OAuth |
| Model traffic from any agent | Through **Cortex AI Gateway** for RBAC, routing, cost and traces |
