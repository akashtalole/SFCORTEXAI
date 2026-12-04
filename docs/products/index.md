# Products

Browse the library **by Snowflake product**. Each product page lists every industry, business-function, CoCo and blueprint use case that uses it. For combined filters, use the [Use-case explorer](../explorer.md).

## Agents & agent surfaces

| Product | Use cases | Summary |
|---|---|---|
| [Cortex Agents](cortex-agents.md) | 111 | Managed agent runtime. An orchestrator LLM plans and calls tools under the caller's RBAC. |
| [Snowflake CoWork](cowork.md) | 78 | Business-user agent surface (formerly Snowflake Intelligence) with orchestration, Deep Research, memory, skills and automations. |
| [Snowflake CoCo](coco.md) | 70 | Agentic development assistant (formerly Cortex Code) for Snowsight, CLI and Desktop, with cloud agents, automations, plugins and the Agent SDK. |

## AI & ML services

| Product | Use cases | Summary |
|---|---|---|
| [Cortex Analyst](cortex-analyst.md) | 85 | Natural language → SQL over semantic views. |
| [Semantic Views](semantic-views.md) | 88 | Governed business semantics (dimensions, metrics, synonyms, verified queries) for text-to-SQL. |
| [Cortex Search](cortex-search.md) | 78 | Managed hybrid vector and keyword retrieval for RAG. |
| [AI Functions](ai-functions.md) | 98 | SQL-native LLM functions (AI_COMPLETE, AI_EXTRACT, AI_CLASSIFY, AI_TRANSCRIBE...) for batch pipelines. |
| [Snowflake ML](snowflake-ml.md) | 54 | Model training, Feature Store, Model Registry and ML functions (FORECAST, ANOMALY_DETECTION). |

## Data & ingestion

| Product | Use cases | Summary |
|---|---|---|
| [Openflow](openflow.md) | 110 | Managed ingestion with connectors, CDC and push Endpoints. |
| [Snowpipe Streaming](snowpipe-streaming.md) | 38 | Low-latency row ingestion for events and IoT. |
| [Dynamic Tables](dynamic-tables.md) | 21 | Declarative, incrementally refreshed pipelines. |
| [dbt Projects on Snowflake](dbt-projects.md) | 10 | dbt projects as native Snowflake objects. |
| [Iceberg Tables](iceberg.md) | 4 | Open table format with Snowflake or external catalogs. |
| [Marketplace, Sharing & Clean Rooms](marketplace-sharing.md) | 44 | Third-party data, secure sharing and privacy-safe collaboration. |

## Serving & apps

| Product | Use cases | Summary |
|---|---|---|
| [Streamlit in Snowflake](streamlit.md) | 39 | Python apps running inside Snowflake. |
| [Managed MCP Servers](managed-mcp.md) | 39 | Exposes Search, Analyst, Agents, SQL and UDFs to MCP clients. |
| [Agents REST API](agents-rest-api.md) | 26 | Run agents from your own apps with streaming, threads and background runs. |
| [Native Apps](native-apps.md) | 2 | Package data, agents and MCP servers for the Marketplace. |
| [Snowpark Container Services](spcs.md) | 4 | Run containers (model serving, custom services) inside Snowflake. |

## Governance & control plane

| Product | Use cases | Summary |
|---|---|---|
| [Cortex AI Gateway](ai-gateway.md) | 9 | Governed inference endpoint with RBAC, dynamic routing, cost and traces, for Snowflake and third-party agents. |
| [MCP Gateway](mcp-gateway.md) | 17 | Identity and policy for agents' outbound tool calls (Natoma-based). |
| [Cortex AI Guardrails](guardrails.md) | 12 | Prompt, jailbreak and indirect injection protection. |
| [AI Observability & Evals](ai-observability.md) | 12 | Traces, monitoring and LLM-judge evaluations. |
| [Horizon Governance](horizon.md) | 40 | RBAC, masking, row access, tags, lineage and classification. |

## Product co-usage (agents & AI)

How often two products appear in the same use case.

| | Cortex Agents | Snowflake CoWork | Snowflake CoCo | Cortex Analyst | Semantic Views | Cortex Search | AI Functions | Snowflake ML |
|---|---|---|---|---|---|---|---|---|
| **Cortex Agents** | 111 | 53 | 10 | 60 | 63 | 52 | 44 | 32 |
| **Snowflake CoWork** | 53 | 78 |  | 58 | 59 | 40 | 36 | 26 |
| **Snowflake CoCo** | 10 |  | 70 | 9 | 10 | 3 | 5 | 5 |
| **Cortex Analyst** | 60 | 58 | 9 | 85 | 84 | 38 | 28 | 20 |
| **Semantic Views** | 63 | 59 | 10 | 84 | 88 | 40 | 29 | 20 |
| **Cortex Search** | 52 | 40 | 3 | 38 | 40 | 78 | 44 | 13 |
| **AI Functions** | 44 | 36 | 5 | 28 | 29 | 44 | 98 | 25 |
| **Snowflake ML** | 32 | 26 | 5 | 20 | 20 | 13 | 25 | 54 |
