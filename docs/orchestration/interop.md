# Interop: Foundry, A2A & frameworks

Snowflake positions Cortex Agents as the **governed data specialist** inside larger multi-vendor agent
estates. Below are the main integration paths.

## Microsoft (Foundry, Copilot, Fabric, Teams)

- A Snowflake developer guide shows a **multi-agent orchestrator in Microsoft AI Foundry** that routes
  natural-language queries across **Snowflake Cortex Agents** (through Snowflake MCP) and **Microsoft Fabric
  data agents**.
- The expanded Azure partnership (reported around Ignite 2026) links Cortex Agents to **Microsoft 365 Copilot**
  and Fabric, and lists an MCP server for Foundry as GA.
- Typical pattern: the Foundry/Copilot orchestrator handles conversation and Microsoft Graph, and delegates
  data questions to Snowflake agents through MCP with Entra → Snowflake OAuth.

## Anthropic & OpenAI

- Claude (Anthropic) and GPT (OpenAI) models are available as **orchestration and inference models** inside
  Cortex. Both companies announced ~US$200M partnerships with Snowflake (Dec 2025 and early 2026).
- **Claude Code**, **Cursor**, **OpenCode** and other coding agents can route *their* model traffic through the
  **Cortex AI Gateway** (e.g. `snow ai opencode`) and call Snowflake through managed MCP.

## Agent2Agent (A2A)

- Snowflake is a **Gold member of the Linux Foundation's Agentic AI Foundation** and names A2A among the open
  standards it builds on.
- No native A2A endpoint on Cortex Agents was confirmed in this research. Community guides wrap a Cortex Agent
  in an **A2A server**: an agent card on a discovery endpoint, with JSON-RPC `message/send` mapped to `:run`.

```mermaid
flowchart LR
  EXT[External A2A agent] -->|discover /.well-known/agent.json| W[A2A wrapper service<br/>SPCS or cloud function]
  EXT -->|JSON-RPC task| W
  W -->|OAuth / PAT| R[Cortex Agent :run]
  R --> T[Analyst · Search · tools]
```

## Open-source frameworks

| Framework | Integration approach |
|---|---|
| LangGraph / LangChain | Call `:run` as a tool node, or use `langchain-snowflake` integrations. Use Cortex Search as a retriever |
| CrewAI | Wrap Cortex Agent as a crew tool for "data analyst" roles |
| Any MCP-capable framework | Connect to the managed MCP server |
| CoCo Agent SDK | Embed CoCo and orchestrate Cortex Agents plus third-party agents as sub-agents |

## Hosting your own components: SPCS

**Snowpark Container Services (SPCS)** runs custom orchestrators, A2A wrappers, LangGraph services or
self-hosted MCP servers *inside* Snowflake. That keeps traffic in the security perimeter and lets you use
Snowflake OAuth and caller's rights.
