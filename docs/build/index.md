# Build AI apps on Snowflake

Six end-to-end build guides for **complex, production-shaped AI apps**. Each guide covers the architecture,
step-by-step SQL and Python, the security model ([RBAC & governance](../security/index.md)), evaluation and a
go-live checklist.

!!! warning "Illustrative code"
    The code shows the shape of a working build, assembled from Snowflake docs, quickstarts and practitioner
    material. APIs and option names for Cortex features change often. Check them against the current docs before
    you run them in production.

## Pick an archetype

| # | Build guide | App shape | Key products | Identity | Autonomy |
|---|---|---|---|---|---|
| 1 | [Governed knowledge assistant](governed-rag-app.md) | Streamlit in Snowflake chat with RAG and ACL-aware retrieval | Cortex Search, AI_COMPLETE, Streamlit, Openflow | Snowflake users | L0 |
| 2 | [Customer-facing agent app](external-agent-app.md) | Next.js/React web app on the Agents REST API with streaming and threads | Cortex Agents, Analyst, Search, REST API | External OAuth (per user) or app identity | L0–L1 |
| 3 | [Agent with governed actions](agent-with-actions.md) | Multi-tool agent that proposes actions, with a human approval queue and an executor | Agents, custom tools, EAI, Streamlit, tasks | Per user + owner's-rights tools | L2 |
| 4 | [Document review workbench](document-review-app.md) | Batch extraction pipeline plus a human-in-the-loop review UI | AI_EXTRACT, AI_PARSE_DOCUMENT, Dynamic Tables, Streamlit | Snowflake users | L1 |
| 5 | [Custom model service on SPCS](spcs-genai-app.md) | Full-stack app with a self-hosted model and API in containers | SPCS, Model Registry, service functions, EAI | Ingress OAuth + service roles | L0 |
| 6 | [LLMOps: CI/CD, evals & promotion](llmops-cicd.md) | Git-driven delivery of agents, semantic views and apps with an eval gate | Git integration, CoCo, AI Observability, Snowflake CLI | CI service user | — |

```mermaid
flowchart LR
  subgraph UX["Experience"]
    S1["Streamlit in Snowflake"]
    S2["External web / mobile app"]
    S3["CoWork · Teams · MCP hosts"]
  end
  subgraph AGT["Reasoning"]
    A1["Cortex Agents"]
    A2["AI Functions"]
    A3["Custom model (SPCS)"]
  end
  subgraph TOOLS["Governed tools"]
    T1["Cortex Analyst + semantic views"]
    T2["Cortex Search"]
    T3["Procedures · UDFs"]
    T4["EAI / MCP (actions)"]
  end
  subgraph DATA["Data & governance"]
    D1["Tables · Iceberg · stages"]
    D2["Policies · tags · roles"]
  end
  S1 --> A1
  S2 --> A1
  S3 --> A1
  S1 --> A2
  S2 --> A3
  A1 --> T1
  A1 --> T2
  A1 --> T3
  T3 --> T4
  T1 --> D1
  T2 --> D1
  T3 --> D1
  D2 -.- D1
```

## Decisions you make in every build

| Decision | Options | Guidance |
|---|---|---|
| **Where does the UI run?** | Streamlit in Snowflake · SPCS · external host | SiS is the fastest path for internal users. Use external hosting for customer-facing UX or a custom stack |
| **Whose identity?** | End user (OAuth) · app service user | End user when possible. See [Identity](../security/identity-auth.md) |
| **Agent or pipeline?** | Agents for interactive multi-step work · AI Functions for batch | Run batch over many rows in SQL. Don't loop an agent over a table |
| **Retrieval scope** | One service + ACL filter · services per tier | See [ACL-aware RAG](../security/data-protection.md#acl-aware-rag) |
| **Actions** | None · propose · execute with approval · autonomous | Start at *propose*. Graduate per action type with evidence |
| **Evaluation** | Offline eval set · online sampling · LLM judge | Both. Gate releases on offline evals and monitor production |
