# MCP gateway & Natoma

The AI Gateway governs **model** traffic. The **MCP gateway** governs **tool** traffic: agents reaching *out*
to enterprise systems (Salesforce, Jira, ServiceNow, Slack, Gmail…) through MCP servers.

## Natoma acquisition

| Item | Detail |
|---|---|
| Announced | **27 May 2026**: definitive agreement / intent to acquire |
| Natoma | MCP gateway startup (~20 people). Founders previously built and sold companies to Okta and Google, with deep identity-governance expertise |
| Terms | Not disclosed. Closing subject to customary conditions. Later coverage implies it closed by mid-2026, but sources disagree |
| Plan | Natively integrated **governance and identity layer for AI agents and MCP tool access**. Cortex Agents, CoWork (Intelligence) and CoCo connect to enterprise apps **through the Natoma-based MCP gateway** |

## What an MCP gateway does

```mermaid
flowchart LR
  A[Agent<br/>CoWork / Cortex Agent / CoCo / 3rd-party] --> G
  subgraph G[MCP gateway]
    ID[Agent & user identity<br/>cryptographic agent IDs]
    AZ[Per-tool-call policy<br/>allow · deny · require approval]
    CR[Credential brokering<br/>no secrets in agents]
    AU[Audit log per tool call]
  end
  G --> S1[Salesforce MCP]
  G --> S2[Jira MCP]
  G --> S3[Slack / Gmail MCP]
  G --> S4[Internal MCP servers]
```

- **Identity verification** at the level of *individual tool calls*: who (user) via which agent requested what.
- **Access policies**: which agents and roles may call which tools and operations (read vs write).
- **Credential brokering**: the gateway holds the downstream OAuth tokens, so agents never see raw secrets.
- **Audit**: tool-call-level audit trail. Summit 2026 coverage highlights **cryptographic agent identities**
  and **auditable tool-call actions**.

## Inbound vs outbound MCP

| Direction | Product | Question it answers |
|---|---|---|
| **Inbound** (others → Snowflake) | [Managed MCP server](../orchestration/mcp.md) | "How do external agents use Snowflake data and agents safely?" |
| **Outbound** (Snowflake agents → others) | **MCP gateway** (Natoma) | "How do Snowflake agents act in other systems safely?" |
| **Model calls** (any agent → LLMs) | [Cortex AI Gateway](cortex-ai-gateway.md) | "Which models, at what cost, with what guardrails?" |

!!! note "Analyst perspective"
    Analysts read the deal as Snowflake's push to **own the AI control plane**. They also caution that
    *"MCP is a protocol, not a governance model"*. The gateway only adds value if policies, identities and
    approvals are actually designed and maintained.
