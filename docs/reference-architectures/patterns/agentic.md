# Pattern: Agentic multi-tool (Cortex Agents)

**Use when** a request needs **planning across several tools**: mixing structured and unstructured data,
multi-step analysis, code execution, or taking actions.

## Architecture

```mermaid
flowchart LR
  subgraph SRV["⑤ Serve"]
    v1["CoWork"]
    v2["REST API app"]
    v3["MCP clients"]
  end
  subgraph AG["④ Cortex Agent"]
    o["Orchestrator LLM<br/>plan · tool · reflect"]
    t1["Analyst tool<br/>semantic views"]
    t2["Search tool<br/>Cortex Search"]
    t3["Custom tools<br/>UDF / SP"]
    t4["Code sandbox"]
    t5["MCP tools<br/>via MCP gateway"]
    o --> t1 & t2 & t3 & t4 & t5
  end
  subgraph CTRL["Governance"]
    g1["Caller's RBAC"]
    g2["Guardrails"]
    g3["Budgets"]
    g4["Traces & evals"]
  end
  SRV --> AG
  CTRL -.- AG
  style AG fill:#ede7f6,stroke:#9575cd
  style CTRL fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

## Variants

| Variant | Description | See |
|---|---|---|
| Single agent, many tools | Default. One domain, ≤ ~10 well-described tools | [Fundamentals](../../agents/cortex-agents.md) |
| Router + domain agents | A master agent delegates to sub-agents | [Multi-agent](../../orchestration/multi-agent.md) |
| CoWork orchestration | The personal agent routes to domain agents and skills | [CoWork](../../platform/cowork-coco.md) |
| Event-driven background agent | A Task or stream triggers a background run | [Real-time pattern](streaming.md) |
| Agent as MCP tool | External hosts call the agent | [MCP](../../orchestration/mcp.md) |

## Build checklist

1. Build the **tools first**: semantic views, search services, custom SPs.
2. Write tool descriptions as contracts (purpose, when to use, when not to, grain).
3. Add orchestration and response instructions, plus a budget.
4. Create an evaluation set and iterate until thresholds are met.
5. Choose the surface (CoWork, REST, MCP) and the autonomy level (L0–L3).

## Quickstarts

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Build a Cortex Agent from Scratch](https://www.snowflake.com/en/developers/guides/build-a-cortex-agent-from-scratch-with-snowflake/)
- [Best Practices for Building Cortex Agents](https://www.snowflake.com/en/developers/guides/best-practices-to-building-cortex-agents/)
- [Multi-Agent Orchestration in Snowflake CoWork](https://www.snowflake.com/en/developers/guides/multi-agent-orchestration-cowork/)
- [Getting Started with Managed Snowflake MCP Server](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-mcp-server/)
- [Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/)
