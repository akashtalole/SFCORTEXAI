# CoCo for ai apps & agents

Use CoCo to build Cortex Search services, Cortex Agents, MCP servers and Streamlit apps.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Build a Cortex Agent end to end from the terminal](#coco-build-agent) | AI engineer, Data engineer | CLI, Snowsight |
| [Create a RAG pipeline and Cortex Search service over documents](#coco-rag-service) | AI engineer | CLI, Cloud agents |
| [Expose an agent through a managed MCP server](#coco-mcp-server) | AI engineer, Platform engineer | CLI |
| [Generate a Streamlit app on top of an agent or semantic view](#coco-streamlit-app) | Analyst, App developer | Snowsight, CLI |
| [Create and run an agent evaluation suite](#coco-agent-evals) | AI engineer | CLI, Automations |
| [Build an AI Functions enrichment pipeline](#coco-ai-functions-pipeline) | Data engineer, Analyst | Snowsight, CLI |
| [Security review of an agent definition](#coco-agent-security-review) | AI engineer, Security engineer | CLI |
| [Package an agent as a Native App](#coco-native-app-package) | App developer | CLI, Desktop |

## Build a Cortex Agent end to end from the terminal { #coco-build-agent }

| | |
|---|---|
| **Personas** | AI engineer, Data engineer |
| **Surfaces** | CLI, Snowsight |
| **Skills** | Built-in agent-creation skill |
| **Products** | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) |

!!! example "Example prompt"
    Build a sales assistant agent over SV_SALES and a search service on call notes, then test it with five questions.

**What CoCo does**

1. Creates the search service and semantic view if missing
2. Writes the agent spec with instructions and tools
3. Runs test questions and iterates on descriptions

**Controls**

- Agent created in DEV with a scoped role

**Outcome.** A working agent in one session.

**Learn & build**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Create a RAG pipeline and Cortex Search service over documents { #coco-rag-service }

| | |
|---|---|
| **Personas** | AI engineer |
| **Surfaces** | CLI, Cloud agents |
| **Skills** | Built-in AI skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

!!! example "Example prompt"
    Parse the PDFs in @DOCS.POLICIES, chunk them, and create a Cortex Search service filterable by department.

**What CoCo does**

1. Runs AI_PARSE_DOCUMENT
2. Chunks with overlap
3. Creates the search service with attributes
4. Runs retrieval tests

**Controls**

- ACL attribute mapped to roles

**Outcome.** Production-shaped RAG in under an hour.

**Learn & build**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## Expose an agent through a managed MCP server { #coco-mcp-server }

| | |
|---|---|
| **Personas** | AI engineer, Platform engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in agent skills |
| **Products** | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) [`Managed MCP Servers`](../products/managed-mcp.md) |

!!! example "Example prompt"
    Create an MCP server exposing only the REVENUE agent and set up OAuth for Claude Desktop.

**What CoCo does**

1. Creates the MCP server spec
2. Creates the OAuth security integration
3. Grants usage to roles
4. Prints client config

**Controls**

- No SYSTEM_EXECUTE_SQL tool
- Per-user OAuth

**Outcome.** Governed access from external AI tools.

**Learn & build**

- [Getting Started with Managed Snowflake MCP Server](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-mcp-server/)

## Generate a Streamlit app on top of an agent or semantic view { #coco-streamlit-app }

| | |
|---|---|
| **Personas** | Analyst, App developer |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in app skills |
| **Products** | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Agents REST API`](../products/agents-rest-api.md) |

!!! example "Example prompt"
    Build a Streamlit chat app for the SALES agent with charts and a feedback button.

**What CoCo does**

1. Scaffolds the Streamlit app
2. Wires the Agents REST API with streaming
3. Adds charting and feedback logging
4. Deploys to Streamlit in Snowflake

**Controls**

- App role limited to agent usage

**Outcome.** Shareable AI app without frontend expertise.

**Learn & build**

- [Build AI Apps with Streamlit and Snowflake Cortex](https://www.snowflake.com/en/developers/guides/build-ai-apps-with-streamlit-and-snowflake-cortex/)
- [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)

## Create and run an agent evaluation suite { #coco-agent-evals }

| | |
|---|---|
| **Personas** | AI engineer |
| **Surfaces** | CLI, Automations |
| **Skills** | Custom skill |
| **Products** | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) [`AI Observability & Evals`](../products/ai-observability.md) |

!!! example "Example prompt"
    Generate 50 evaluation questions with expected answers for the CLAIMS agent and run them nightly.

**What CoCo does**

1. Generates golden and synthetic questions
2. Computes expected answers via SQL
3. Runs evaluations and tracks scores
4. Schedules nightly runs

**Controls**

- Gold answers reviewed by SMEs

**Outcome.** Regression protection for agent changes.

**Learn & build**

- [Best Practices for Building Cortex Agents](https://www.snowflake.com/en/developers/guides/best-practices-to-building-cortex-agents/)

## Build an AI Functions enrichment pipeline { #coco-ai-functions-pipeline }

| | |
|---|---|
| **Personas** | Data engineer, Analyst |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in AI skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`AI Functions`](../products/ai-functions.md) [`Dynamic Tables`](../products/dynamic-tables.md) |

!!! example "Example prompt"
    Classify all support tickets by product area and sentiment incrementally, and store the results in MART.TICKET_AI.

**What CoCo does**

1. Prototypes on a sample with several models
2. Picks the cheapest model meeting accuracy
3. Builds an incremental Dynamic Table
4. Adds cost monitoring

**Controls**

- Accuracy measured on a labelled sample

**Outcome.** SQL-native AI enrichment at controlled cost.

**Learn & build**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)

## Security review of an agent definition { #coco-agent-security-review }

| | |
|---|---|
| **Personas** | AI engineer, Security engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in agent skills, Custom security-review skill |
| **Products** | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) [`Cortex AI Guardrails`](../products/guardrails.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Review AI.AGENTS.SALES_ASSISTANT for least privilege, risky tools and prompt-injection exposure.

**What CoCo does**

1. Reads the agent spec and tool resources
2. Checks the grants each tool needs vs grants held
3. Flags owner's-rights tools that take free text
4. Generates red-team prompts and runs them in DEV
5. Writes findings with fixes

**Controls**

- Read-only role for review
- Findings tracked as tickets

**Outcome.** Agents ship with a consistent security bar.

**Learn & build**

- [Docs: CoCo CLI bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills)

## Package an agent as a Native App { #coco-native-app-package }

| | |
|---|---|
| **Personas** | App developer |
| **Surfaces** | CLI, Desktop |
| **Skills** | Built-in Native App skills |
| **Products** | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Native Apps`](../products/native-apps.md) |

!!! example "Example prompt"
    Package our pricing agent, its semantic view and its Streamlit UI as a Native App for the Marketplace.

**What CoCo does**

1. Creates the application package and manifest
2. Defines application roles and required privileges
3. Moves objects into versioned setup scripts
4. Runs local install tests

**Controls**

- Provider security review
- Listing approval

**Outcome.** Turns an internal agent into a distributable product.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)
