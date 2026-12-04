# Products

Browse the library **by Snowflake product**. Each product page lists every industry, business-function, CoCo and blueprint use case that uses it. For combined filters, use the [Use-case explorer](../explorer.md).

## Agents & agent surfaces

| Product | Use cases | Summary |
|---|---|---|
| [Cortex Agents](cortex-agents.md) | 78 | Managed agent runtime. An orchestrator LLM plans and calls tools under the caller's RBAC. |
| [Snowflake CoWork](cowork.md) | 48 | Business-user agent surface (formerly Snowflake Intelligence) with orchestration, Deep Research, memory, skills and automations. |
| [Snowflake CoCo](coco.md) | 55 | Agentic development assistant (formerly Cortex Code) for Snowsight, CLI and Desktop, with cloud agents, automations, plugins and the Agent SDK. |

## AI & ML services

| Product | Use cases | Summary |
|---|---|---|
| [Cortex Analyst](cortex-analyst.md) | 54 | Natural language → SQL over semantic views. |
| [Semantic Views](semantic-views.md) | 57 | Governed business semantics (dimensions, metrics, synonyms, verified queries) for text-to-SQL. |
| [Cortex Search](cortex-search.md) | 53 | Managed hybrid vector and keyword retrieval for RAG. |
| [AI Functions](ai-functions.md) | 55 | SQL-native LLM functions (AI_COMPLETE, AI_EXTRACT, AI_CLASSIFY, AI_TRANSCRIBE...) for batch pipelines. |
| [Snowflake ML](snowflake-ml.md) | 28 | Model training, Feature Store, Model Registry and ML functions (FORECAST, ANOMALY_DETECTION). |

## Data & ingestion

| Product | Use cases | Summary |
|---|---|---|
| [Openflow](openflow.md) | 67 | Managed ingestion with connectors, CDC and push Endpoints. |
| [Snowpipe Streaming](snowpipe-streaming.md) | 22 | Low-latency row ingestion for events and IoT. |
| [Dynamic Tables](dynamic-tables.md) | 17 | Declarative, incrementally refreshed pipelines. |
| [dbt Projects on Snowflake](dbt-projects.md) | 9 | dbt projects as native Snowflake objects. |
| [Iceberg Tables](iceberg.md) | 4 | Open table format with Snowflake or external catalogs. |
| [Marketplace, Sharing & Clean Rooms](marketplace-sharing.md) | 26 | Third-party data, secure sharing and privacy-safe collaboration. |

## Serving & apps

| Product | Use cases | Summary |
|---|---|---|
| [Streamlit in Snowflake](streamlit.md) | 17 | Python apps running inside Snowflake. |
| [Managed MCP Servers](managed-mcp.md) | 29 | Exposes Search, Analyst, Agents, SQL and UDFs to MCP clients. |
| [Agents REST API](agents-rest-api.md) | 17 | Run agents from your own apps with streaming, threads and background runs. |
| [Native Apps](native-apps.md) | 1 | Package data, agents and MCP servers for the Marketplace. |
| [Snowpark Container Services](spcs.md) | 3 | Run containers (model serving, custom services) inside Snowflake. |

## Governance & control plane

| Product | Use cases | Summary |
|---|---|---|
| [Cortex AI Gateway](ai-gateway.md) | 9 | Governed inference endpoint with RBAC, dynamic routing, cost and traces, for Snowflake and third-party agents. |
| [MCP Gateway](mcp-gateway.md) | 13 | Identity and policy for agents' outbound tool calls (Natoma-based). |
| [Cortex AI Guardrails](guardrails.md) | 11 | Prompt, jailbreak and indirect injection protection. |
| [AI Observability & Evals](ai-observability.md) | 8 | Traces, monitoring and LLM-judge evaluations. |
| [Horizon Governance](horizon.md) | 26 | RBAC, masking, row access, tags, lineage and classification. |

## Product co-usage (agents & AI)

How often two products appear in the same use case.

| | Cortex Agents | Snowflake CoWork | Snowflake CoCo | Cortex Analyst | Semantic Views | Cortex Search | AI Functions | Snowflake ML |
|---|---|---|---|---|---|---|---|---|
| **Cortex Agents** | 78 | 39 | 8 | 45 | 48 | 40 | 27 | 19 |
| **Snowflake CoWork** | 39 | 48 |  | 35 | 36 | 25 | 20 | 14 |
| **Snowflake CoCo** | 8 |  | 55 | 5 | 6 | 3 | 4 | 4 |
| **Cortex Analyst** | 45 | 35 | 5 | 54 | 53 | 28 | 17 | 12 |
| **Semantic Views** | 48 | 36 | 6 | 53 | 57 | 30 | 18 | 12 |
| **Cortex Search** | 40 | 25 | 3 | 28 | 30 | 53 | 26 | 8 |
| **AI Functions** | 27 | 20 | 4 | 17 | 18 | 26 | 55 | 11 |
| **Snowflake ML** | 19 | 14 | 4 | 12 | 12 | 8 | 11 | 28 |
