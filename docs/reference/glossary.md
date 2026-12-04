# Glossary

A2A (Agent2Agent)
:   Open protocol for agent-to-agent communication (agent cards, JSON-RPC tasks). Snowflake supports it through the Agentic AI Foundation. Community wrappers expose Cortex Agents over A2A.

AI Credits
:   Snowflake's billing currency for AI features, separate from Platform Credits. Flat price across editions and regions.

AI Functions (formerly Cortex AISQL)
:   SQL functions such as `AI_COMPLETE`, `AI_CLASSIFY`, `AI_FILTER`, `AI_AGG`, `AI_EXTRACT`, `AI_PARSE_DOCUMENT`.

AI Observability
:   Snowflake's tracing and evaluation capability (TruLens-based). Events land in `SNOWFLAKE.LOCAL.AI_OBSERVABILITY_EVENTS`.

Background run
:   An asynchronous Cortex Agent run for long tasks (reported up to 6 hours), re-attachable by `run_id`.

CoCo (Snowflake CoCo)
:   Formerly Cortex Code. Snowflake's agentic development assistant (Snowsight, CLI, Desktop, SDK).

Cortex Agent
:   A schema-level object combining an orchestration model, instructions, tools and budgets. Runs a plan–tool–reflect loop.

Cortex AI Gateway
:   Governed endpoint and control plane for model and tool traffic from Snowflake and third-party agents (GA Nov 2026 for inference, observability and cost).

Cortex AI Guardrails
:   Run-time protection against prompt injection, jailbreaks and indirect injection in tool outputs.

Cortex Analyst
:   Text-to-SQL service over semantic views.

Cortex Search
:   Managed hybrid (keyword + vector) retrieval service.

Cortex Sense
:   Shared context layer (business definitions, operational knowledge) announced at Summit 2026.

CoWork (Snowflake CoWork)
:   Formerly Snowflake Intelligence. A personal work agent for business users, with multi-agent orchestration, Deep Research, memory, skills and automations.

Dynamic model routing
:   Gateway `auto` model mode that picks a model per request on live cost, latency and quality, with an evaluator feedback loop.

Managed MCP server
:   Snowflake-hosted MCP server object (`CREATE MCP SERVER`) exposing Search, Analyst, SQL, Agents and UDFs as MCP tools.

MCP gateway
:   Natoma-based layer that governs agents' outbound MCP tool calls: identity, policy, credential brokering, audit.

Orchestration budget
:   Per-request seconds and token caps on the orchestrator LLM.

Semantic View
:   Schema object that defines business semantics (tables, relationships, dimensions, facts, metrics, synonyms) for text-to-SQL.

Skills
:   Packaged instructions, context and workflows that CoCo, CoWork and the agent code sandbox can load.

SPCS
:   Snowpark Container Services, for running custom containers (orchestrators, MCP or A2A servers) inside Snowflake.
