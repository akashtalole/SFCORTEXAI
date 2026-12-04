# Cortex Agents fundamentals

**Cortex Agents** is Snowflake's managed agent runtime (<span class="status ga">GA</span> since Nov 2025). It
is the orchestration layer underneath Snowflake CoWork, CoCo and customer-built agent apps.

## Mental model

A Cortex Agent is a **schema-level object** that bundles:

| Element | Purpose |
|---|---|
| **Orchestration model** | The LLM that plans and chooses tools (`auto` recommended; Anthropic, OpenAI and Google families depending on region) |
| **Instructions** | System, orchestration and response guidance: persona, scope, formatting, refusal rules |
| **Tools** | Typed capabilities: Cortex Analyst (text-to-SQL over semantic views), Cortex Search, custom tools (UDFs/procedures), web search, code sandbox, MCP connectors, other agents |
| **Tool resources** | Bindings from each tool to concrete objects: which semantic view, which search service, which warehouse |
| **Budget** | Per-request ceilings on orchestration time and tokens |
| **Profile / metadata** | Display name, avatar, sample questions for UIs such as CoWork |

At runtime the agent runs a **plan → tool → reflect** loop (see [The orchestrator loop](../orchestration/orchestrator.md)):

```mermaid
flowchart LR
  Q[User question] --> P[Plan<br/>orchestrator LLM]
  P -->|select tool| T1[Cortex Analyst<br/>SQL on semantic view]
  P -->|select tool| T2[Cortex Search<br/>retrieval]
  P -->|select tool| T3[Custom tool / code / MCP]
  T1 & T2 & T3 --> R[Reflect<br/>enough evidence?]
  R -->|no, within budget| P
  R -->|yes| A[Response<br/>text + tables + charts + citations]
  P -->|out of scope| X[Decline / clarify]
```

## Ways to build

| Method | When to use |
|---|---|
| **Snowsight UI** (AI & ML → Agents) | Prototyping, business-owned agents, CoWork publishing |
| **SQL**: `CREATE AGENT … FROM SPECIFICATION` | CI/CD, code review, dbt-style deployment (community `dbt_cortex_agent` materialization exists) |
| **REST API**: `POST /api/v2/databases/{db}/schemas/{schema}/agents` | Programmatic provisioning from apps and platforms |
| **CoCo built-in skill** | Let the coding agent scaffold the semantic view, search service and agent |

## Where agents get consumed

- **Snowflake CoWork**: business users chat with or delegate to the agent.
- **Agent Run REST API**: your own app (streamed SSE, threads, background runs). See [REST API](rest-api.md).
- **Managed MCP server**: expose the agent as a `CORTEX_AGENT_RUN` tool to Claude, Cursor, Copilot and others. See [MCP](../orchestration/mcp.md).
- **Native Apps**: ship agents and MCP servers inside a Snowflake Native App (Aug 2026).
- **Microsoft Foundry / Copilot / Teams**: through the expanded Microsoft partnership. See [Interop](../orchestration/interop.md).

## Security model in one paragraph

Agents run **as the calling user's role** (owner's rights is not the default pattern). The tools inherit
that role's grants, so Cortex Analyst can only generate SQL over semantic views the role can `SELECT`, and
masking and row-access policies apply. Cortex Search returns only what the role may read. Using an agent needs
`USAGE` on the agent object, plus the `SNOWFLAKE.CORTEX_USER` (or more granular) database role for model
access. [Cortex AI Guardrails](../governance/security.md) screen prompts and tool outputs for injection.

## Limits and gotchas reported by practitioners

- **Budget ≠ cost cap.** The orchestration `budget` caps the *orchestrator's* time and tokens. Tool costs
  (Analyst SQL, warehouse compute, search embedding) are extra.
- **Request timeouts.** Synchronous REST requests time out at about **15 minutes**. Use **background runs**
  (reported up to 6 h) for long jobs.
- **Tool descriptions drive routing.** Vague or overlapping descriptions are the #1 cause of wrong-tool
  selection.
- **Native multi-agent is limited.** Outside CoWork's orchestration, one Cortex Agent does not natively call
  another as a tool. Builders use router agents with custom tools, MCP wrapping, or external orchestrators.
  See [Multi-agent orchestration](../orchestration/multi-agent.md).
- **Telemetry is best-effort.** Spans can occasionally arrive late or be dropped.
