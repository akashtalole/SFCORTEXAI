# Agentic stack overview

Snowflake's 2026 messaging centres on the **"agentic enterprise"**: agents that *act* rather than only answer,
running next to governed data. This page maps the products onto a layered architecture.

## Layered view

```mermaid
flowchart TB
  L4["④ Agent surfaces<br/>CoWork · CoCo (Snowsight, CLI, Desktop) · Native Apps · your apps"]
  L3["③ Control plane<br/>Cortex AI Gateway · MCP gateway · Guardrails · Observability · Budgets"]
  L2["② Agent runtime<br/>Cortex Agents: orchestrator LLM, threads, runs, code sandbox, skills"]
  L1["① Tools & context<br/>Semantic Views + Cortex Analyst · Cortex Search · AI Functions · custom tools · MCP · Cortex Sense"]
  L0["⓪ Governed data plane<br/>Tables · Iceberg · unstructured stages · Openflow ingestion · Horizon catalog & policies"]
  L4 --> L3 --> L2 --> L1 --> L0
```

| # | Layer | Components | Notes |
|---|---|---|---|
| ⓪ | Data plane | Standard and Iceberg tables, stages with documents, Snowflake Postgres, Openflow connectors and Endpoints | Horizon RBAC, masking and row-access policies apply to every agent's data access |
| ① | Tools & context | **Semantic Views** (business model for text-to-SQL), **Cortex Analyst**, **Cortex Search** (hybrid keyword and vector retrieval), **AI Functions** (`AI_COMPLETE`, `AI_CLASSIFY`, `AI_AGG`…), custom tools, web search, MCP | *Cortex Sense* was announced at Summit 2026 as a shared context layer of business definitions and operational knowledge |
| ② | Runtime | **Cortex Agents**: agent objects, orchestration model, instructions, budgets, tools, threads, sync and background runs, code-execution sandbox (*Coding Agent*, GA Aug 2026) | Also packaged in Native Apps (Aug 2026) |
| ③ | Control plane | **Cortex AI Gateway** (inference, routing, cost, traces, gateway tools), **MCP gateway** (Natoma), **Cortex AI Guardrails**, **AI Observability**, resource budgets | Extends governance to *third-party* agents |
| ④ | Surfaces | **CoWork** (business users), **CoCo** (developers and data engineers), embedded apps through REST/MCP, Microsoft Copilot/Foundry, Slack/Teams | CoWork and CoCo are both built on Cortex Agents |

## Product naming cheat-sheet

Snowflake renamed several products in 2026. Older blogs use the earlier names.

| Current name (late 2026) | Previous name(s) | Audience |
|---|---|---|
| **Snowflake CoWork** | Snowflake Intelligence | Business and knowledge workers |
| **Snowflake CoCo** | Cortex Code (CLI, Snowsight, Desktop) | Developers, data engineers |
| **Cortex AI Functions** | Cortex AISQL, LLM functions | SQL users and pipelines |
| **Cortex AI Gateway** | *(new in 2026)* | Platform, security, FinOps |
| **Semantic Views** | Semantic model YAML files (on a stage) | Analytics engineers |

!!! note "Model providers"
    Orchestration and inference run on models from **Anthropic**, **OpenAI** and **Google**, plus open-weight
    families, subject to regional availability and cross-region inference settings. Snowflake announced
    US$200M partnerships with Anthropic (Dec 2025) and OpenAI (early 2026). Snowflake recommends leaving the
    orchestration model on **`auto`** where possible.

## Design principles behind the stack

1. **Bring the agent to the data.** Tools run inside Snowflake's security perimeter, under the caller's role,
   so the same masking and row policies govern humans and agents.
2. **Semantics before prompts.** Text-to-SQL quality depends on Semantic Views and verified queries, not
   on prompt tweaks.
3. **Govern every hop.** Model calls go through the AI Gateway, tool calls are traced, MCP calls go through the
   MCP gateway, and every hop gets identity, policy, audit and cost.
4. **Open protocols at the edges.** MCP for tools, OpenAI- and Anthropic-compatible APIs for inference, A2A and
   Agentic AI Foundation membership for agent-to-agent work.
