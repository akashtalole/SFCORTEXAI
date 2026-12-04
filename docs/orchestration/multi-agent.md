# Multi-agent orchestration

As agent counts grow (coverage of the Nov 2025 GA cited 15,000+ agents across 1,000+ customers),
organizations move from one big agent to **many domain agents** coordinated by an orchestrator. This page
compares the patterns available on Snowflake in late 2026.

## Pattern overview

| # | Pattern | Orchestrator | Native? | Best for |
|---|---|---|---|---|
| 1 | **Single agent, many tools** | Cortex Agent orchestrator | ✅ | ≤ ~8–10 well-separated tools, one domain |
| 2 | **CoWork personal-agent orchestration** | CoWork | ✅ (2026, partly preview) | Business users across many domain agents |
| 3 | **Deep Research subagent swarm** | CoWork Deep Research | ✅ (preview) | Long, multi-source research reports |
| 4 | **Router / master agent + custom tools** | Cortex Agent calling sub-agents through UDF/SP tools | ⚙️ build | Custom apps that need domain isolation |
| 5 | **Agent-as-MCP-tool** | Any MCP host (Claude, Cursor, Copilot, CoCo) | ✅ managed MCP | Cross-vendor agents calling Snowflake agents |
| 6 | **External orchestrator** | Microsoft Foundry, LangGraph, CrewAI, CoCo Agent SDK | ⚙️ integrate | Heterogeneous estates (Snowflake + Fabric + SaaS) |
| 7 | **Deterministic pipeline** | Snowflake Tasks / stored procedures / DAGs | ✅ | Scheduled, auditable business processes |
| 8 | **A2A wrapper** | A2A-compatible agents | ⚙️ community | Agent-to-agent interop standards |

## 1. Single agent, many tools

Start here. Add tools until routing accuracy drops (measure it with evaluations), then split.

## 2–3. Native CoWork orchestration & Deep Research

```mermaid
flowchart TB
  U[User] --> PA[CoWork personal agent<br/>memory · skills]
  PA -->|route| A1[Sales agent]
  PA -->|route| A2[Finance agent]
  PA -->|route| A3[Support agent]
  PA -->|skill| SK[Skill: weekly QBR pack]
  PA -->|deep research| DR[Deep Research lead]
  DR --> S1[subagent: structured]
  DR --> S2[subagent: documents]
  DR --> S3[subagent: web]
  S1 & S2 & S3 --> DR --> ART[Cited report / artifact]
```

Users no longer pick an agent from a list. The personal agent routes the request. Each domain agent keeps its
own RBAC, so a user only gets answers from agents and data they are entitled to.

## 4. Router (master) agent with sub-agents as custom tools

Snowflake's developer guide on multi-agent orchestration describes a **master agent** that routes queries to
domain **sub-agents**, with communication through **custom UDFs/procedures** that call the sub-agent's Run API.

```mermaid
sequenceDiagram
  participant App
  participant M as Master agent
  participant UDF as Tool: ask_finance_agent (SP)
  participant F as Finance agent
  App->>M: :run "Compare marketing spend to pipeline created"
  M->>UDF: {question: "Marketing spend by month FY26"}
  UDF->>F: POST .../agents/FINANCE:run (non-streaming)
  F-->>UDF: answer + table
  UDF-->>M: compact JSON
  M->>M: call Sales tool directly for pipeline
  M-->>App: combined answer
```

```python
# Stored procedure (Python) that wraps a sub-agent call — illustrative.
# Requires an external access integration / network rule permitting the
# account's own REST endpoint, plus a secret holding an OAuth token or PAT.
import _snowflake, json, requests

def ask_finance_agent(session, question: str) -> str:
    token = _snowflake.get_generic_secret_string("agent_token")
    url = ("https://<account>.snowflakecomputing.com/api/v2/databases/"
           "FIN/schemas/AGENTS/agents/FINANCE_AGENT:run")
    body = {"messages": [{"role": "user",
                          "content": [{"type": "text", "text": question}]}],
            "stream": False}
    r = requests.post(url, json=body, timeout=600,
                      headers={"Authorization": f"Bearer {token}"})
    r.raise_for_status()
    return json.dumps(r.json())[:20000]   # keep tool output compact
```

!!! warning "Identity caveat"
    A sub-agent called with a **service credential** runs as the *service* role, not as the end user. That
    breaks per-user row-level security. Prefer patterns where the user's token propagates (MCP with per-user
    OAuth, or REST with the user's OAuth token), or make sure the service role is no more privileged than the
    least-privileged caller.

## 5. Agent-as-MCP-tool

Expose each domain agent on a **managed MCP server** with tool type `CORTEX_AGENT_RUN`. Any MCP host (Claude,
Cursor, VS Code Copilot, CoCo, Foundry) then orchestrates them, and **per-user OAuth** keeps RBAC intact.
Snowflake recommends that an exposed Cortex Agent be the **only client-facing tool** on an MCP server used for
governed business questions, so the host cannot bypass the agent by calling raw SQL tools. See
[Managed MCP servers](mcp.md).

## 6. External orchestrators

- **Microsoft Foundry**: Snowflake's guide shows a Foundry orchestrator agent routing across Snowflake Cortex
  Agents (through MCP) and Microsoft Fabric data agents.
- **LangGraph / CrewAI / custom**: call `:run` as a tool node. Keep the Snowflake agent as the *governed data
  specialist*.
- **CoCo Agent SDK** (Python/TS): embed CoCo and let it call Cortex Agents and other frameworks as
  sub-agents.

## 7. Deterministic macro-orchestration

```sql
-- Nightly: let an agent triage new support tickets, then write results back.
CREATE OR REPLACE TASK support.ops.nightly_triage
  WAREHOUSE = ops_wh
  SCHEDULE = 'USING CRON 0 2 * * * UTC'
AS
  CALL support.ops.run_triage_agent();   -- SP: loops tickets → agent :run → INSERT results
```

Add human-in-the-loop by writing proposed actions to a review table, and only execute them after approval.

## Choosing a pattern

```mermaid
flowchart TD
  A{Who is the user?} -->|Business users in Snowflake UI| CW[CoWork orchestration]
  A -->|Developers / IDE / 3rd-party agent| MCP[Agent-as-MCP-tool]
  A -->|Your own app| B{Need many domains?}
  B -->|No| S[Single agent, many tools]
  B -->|Yes| C{End users have Snowflake identities?}
  C -->|Yes| R1[Router via MCP / user OAuth]
  C -->|No| R2[Router agent + SP tools<br/>app-level authorization]
  A -->|Scheduled process| T[Tasks/SP macro-orchestration]
```
