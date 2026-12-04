# Products

Browse the library **by Snowflake product**. Each product page lists every industry, business-function, CoCo and blueprint use case that uses it. For combined filters, use the [Use-case explorer](../explorer.md).

## Agents & agent surfaces

| Product | Use cases | Summary |
|---|---|---|
| [Cortex Agents](cortex-agents.md) | 75 | Managed agent runtime. An orchestrator LLM plans and calls tools under the caller's RBAC. |
| [Snowflake CoWork](cowork.md) | 47 | Business-user agent surface (formerly Snowflake Intelligence) with orchestration, Deep Research, memory, skills and automations. |
| [Snowflake CoCo](coco.md) | 54 | Agentic development assistant (formerly Cortex Code) for Snowsight, CLI and Desktop, with cloud agents, automations, plugins and the Agent SDK. |

## AI & ML services

| Product | Use cases | Summary |
|---|---|---|
| [Cortex Analyst](cortex-analyst.md) | 52 | Natural language → SQL over semantic views. |
| [Semantic Views](semantic-views.md) | 55 | Governed business semantics (dimensions, metrics, synonyms, verified queries) for text-to-SQL. |
| [Cortex Search](cortex-search.md) | 50 | Managed hybrid vector and keyword retrieval for RAG. |
| [AI Functions](ai-functions.md) | 53 | SQL-native LLM functions (AI_COMPLETE, AI_EXTRACT, AI_CLASSIFY, AI_TRANSCRIBE...) for batch pipelines. |
| [Snowflake ML](snowflake-ml.md) | 27 | Model training, Feature Store, Model Registry and ML functions (FORECAST, ANOMALY_DETECTION). |

## Data & ingestion

| Product | Use cases | Summary |
|---|---|---|
| [Openflow](openflow.md) | 65 | Managed ingestion with connectors, CDC and push Endpoints. |
| [Snowpipe Streaming](snowpipe-streaming.md) | 22 | Low-latency row ingestion for events and IoT. |
| [Dynamic Tables](dynamic-tables.md) | 15 | Declarative, incrementally refreshed pipelines. |
| [dbt Projects on Snowflake](dbt-projects.md) | 9 | dbt projects as native Snowflake objects. |
| [Iceberg Tables](iceberg.md) | 4 | Open table format with Snowflake or external catalogs. |
| [Marketplace, Sharing & Clean Rooms](marketplace-sharing.md) | 26 | Third-party data, secure sharing and privacy-safe collaboration. |

## Serving & apps

| Product | Use cases | Summary |
|---|---|---|
| [Streamlit in Snowflake](streamlit.md) | 13 | Python apps running inside Snowflake. |
| [Managed MCP Servers](managed-mcp.md) | 29 | Exposes Search, Analyst, Agents, SQL and UDFs to MCP clients. |
| [Agents REST API](agents-rest-api.md) | 16 | Run agents from your own apps with streaming, threads and background runs. |
| [Native Apps](native-apps.md) | 1 | Package data, agents and MCP servers for the Marketplace. |
| [Snowpark Container Services](spcs.md) | 2 | Run containers (model serving, custom services) inside Snowflake. |

## Governance & control plane

| Product | Use cases | Summary |
|---|---|---|
| [Cortex AI Gateway](ai-gateway.md) | 9 | Governed inference endpoint with RBAC, dynamic routing, cost and traces, for Snowflake and third-party agents. |
| [MCP Gateway](mcp-gateway.md) | 12 | Identity and policy for agents' outbound tool calls (Natoma-based). |
| [Cortex AI Guardrails](guardrails.md) | 10 | Prompt, jailbreak and indirect injection protection. |
| [AI Observability & Evals](ai-observability.md) | 7 | Traces, monitoring and LLM-judge evaluations. |
| [Horizon Governance](horizon.md) | 20 | RBAC, masking, row access, tags, lineage and classification. |

## Product co-usage (agents & AI)

How often two products appear in the same use case.

| | Cortex Agents | Snowflake CoWork | Snowflake CoCo | Cortex Analyst | Semantic Views | Cortex Search | AI Functions | Snowflake ML |
|---|---|---|---|---|---|---|---|---|
| **Cortex Agents** | 75 | 38 | 7 | 43 | 46 | 38 | 27 | 19 |
| **Snowflake CoWork** | 38 | 47 |  | 34 | 36 | 24 | 20 | 14 |
| **Snowflake CoCo** | 7 |  | 54 | 5 | 5 | 3 | 4 | 4 |
| **Cortex Analyst** | 43 | 34 | 5 | 52 | 52 | 26 | 17 | 12 |
| **Semantic Views** | 46 | 36 | 5 | 52 | 55 | 29 | 18 | 12 |
| **Cortex Search** | 38 | 24 | 3 | 26 | 29 | 50 | 25 | 8 |
| **AI Functions** | 27 | 20 | 4 | 17 | 18 | 25 | 53 | 11 |
| **Snowflake ML** | 19 | 14 | 4 | 12 | 12 | 8 | 11 | 27 |
