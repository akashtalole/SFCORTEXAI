# CoWork & CoCo: the agent surfaces

Snowflake's two flagship "first-party" agent experiences are both **built on Cortex Agents** and both route
model traffic through the **Cortex AI Gateway** and its dynamic model routing.

## Snowflake CoWork (formerly Snowflake Intelligence)

**Audience:** business and knowledge workers. **Positioning:** a *personal work agent* that takes action, not
only a chat-with-your-data tool.

| Capability | What it does | Status at Summit 2026 |
|---|---|---|
| **Multi-agent orchestration** | One personal agent breaks a request down and routes work to the right agents, data, skills and tools, so users don't pick an agent from a list | Announced. One analysis notes it is not documented as a standalone capability |
| **Deep Research** | Multi-step reasoning across structured and unstructured data. Spawns and coordinates *teams of subagents* and produces a cited report | <span class="status pp">PREVIEW</span>. Snowflake claims its swarm beats single-agent systems by more than a third on an internal benchmark |
| **Artifacts** | Shareable outputs (reports, charts), some described as "certified" | <span class="status pp">PREVIEW</span> |
| **User Memory** | Learns each user's role and behaviour over time | <span class="status pp">PREVIEW</span> |
| **Skills & Skill Catalog** | Package workflows as reusable skills, share them across the org, or record a multi-step routine as a skill | Announced |
| **Automations** | Scheduled tasks that deliver role-specific actions through Gmail, Slack, etc. | <span class="status pp">PREVIEW</span> |
| **MCP integrations** | Connect to enterprise apps, governed by the MCP gateway | Announced |
| **Guardrails** | Run-time prompt and indirect injection protection | <span class="status ga">GA</span> (May 2026) |

```mermaid
sequenceDiagram
  actor U as User
  participant P as CoWork personal agent
  participant M as User memory / skills
  participant A1 as Sales agent (Cortex Agent)
  participant A2 as Finance agent (Cortex Agent)
  participant T as Tools (Analyst, Search, MCP)
  U->>P: "Why did EMEA margin drop, and draft a note to the CFO"
  P->>M: load role, preferences, relevant skills
  P->>A1: sub-task: EMEA bookings variance
  P->>A2: sub-task: COGS and discount analysis
  A1->>T: semantic view SQL + search
  A2->>T: semantic view SQL
  A1-->>P: findings + citations
  A2-->>P: findings + citations
  P-->>U: synthesized answer + artifact + email draft (via MCP)
```

!!! tip "Architect's view"
    Under the hood, each CoWork "agent" is still a **Cortex Agent object** with its own tools, instructions
    and RBAC. So the hard work is the same as in custom builds: good semantic views, scoped search services,
    clear tool descriptions and least-privilege roles. Traces from CoWork go to the same
    `SNOWFLAKE.LOCAL.AI_OBSERVABILITY_EVENTS` store as API-driven agents.

## Snowflake CoCo (formerly Cortex Code)

**Audience:** developers, data engineers, analytics engineers, admins. **Positioning:** an agentic
development environment that knows your Snowflake context.

| Surface / feature | Notes | Status |
|---|---|---|
| CoCo in **Snowsight** | In-product coding agent | <span class="status ga">GA</span> |
| CoCo **CLI** | Terminal agent; Snowflake CLI also launches third-party agents through the gateway (e.g. `snow ai opencode`) | <span class="status ga">GA</span> |
| CoCo **Desktop** | Desktop app | <span class="status ga">GA</span> (21 Jul 2026) |
| **Agent skills** | Packaged instructions, context and workflows; built-in skills for agent creation, ML, data engineering, governance | <span class="status ga">GA</span> |
| Skills & **plugin sharing** | Sources conflict: "public preview soon" in an earlier post, "now GA" in a later one | <span class="status pr">UNCONFIRMED</span> |
| **Cloud agents & automations** | Long-running and background agents | Announced 2026 |
| **Agent SDK** (Python, TypeScript) | Embed CoCo programmatically. It can call sub-agents (Cortex Agents, CrewAI, LangGraph) | Reported by phData |

The **Cortex Agents Coding Agent** (GA 26 Aug 2026) brings the CoCo runtime *into* customer agents. Adding
a code toolset gives an agent a sandbox with bash, file read/write/edit, grep, glob, web search, SQL
execution and skills.
