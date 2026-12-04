# Competitive landscape

A high-level, *non-exhaustive* comparison of how data and AI platforms approach agents and AI gateways
(late 2026). Competitor details are summarized from public positioning. Verify specifics with each vendor.

| Capability | Snowflake | Databricks | Microsoft | Standalone AI gateways |
|---|---|---|---|---|
| Agent runtime | Cortex Agents | Agent Bricks / Mosaic AI Agent Framework | Foundry Agent Service, Copilot Studio | — |
| Business-user agent surface | CoWork | Genie / Databricks One | Microsoft 365 Copilot | — |
| Developer agent | CoCo | Databricks Assistant / agent mode | GitHub Copilot | — |
| Multi-agent orchestration | CoWork orchestration, Deep Research subagents, MCP / router patterns | Supervisor Agent (Agent Bricks) | Foundry multi-agent / connected agents | — |
| Semantic layer for text-to-SQL | Semantic Views | Unity Catalog metric views | Fabric semantic models | — |
| AI gateway | **Cortex AI Gateway** (GA Nov 2026) incl. third-party agents, dynamic routing | Mosaic AI Gateway (reportedly evolving into "Unity AI Gateway") | Azure API Management AI gateway | LiteLLM, Portkey, Kong AI, TrueFoundry, Cloudflare |
| MCP | Managed MCP servers (inbound) + Natoma MCP gateway (outbound) | Managed MCP servers | Foundry MCP, APIM MCP | Various MCP gateways |
| Guardrails | Cortex AI Guardrails | Mosaic AI guardrails | Azure AI Content Safety, Prompt Shields | Vendor-specific |

## Positioning summary

- **Snowflake**: *govern how agents enter and act on the enterprise*. The control plane sits next to governed
  data, with RBAC, cost and audit reused across data and AI. Strongest when Snowflake is already the system of
  record for analytics.
- **Databricks**: *the environment where agents are built and do work*. Strong on ML/LLMOps, custom model
  training, and the Agent Bricks optimization loop.
- **Microsoft**: the end-user surface (M365, Teams) and enterprise identity (Entra). Increasingly orchestrates
  Snowflake and Fabric agents together through Foundry and MCP.
- **Standalone gateways**: cloud-neutral and feature-rich for routing and caching, but separate from data
  governance.

!!! tip "Practical take"
    These are not mutually exclusive. A common 2026 pattern: **Microsoft Copilot/Foundry as the user surface,
    Snowflake Cortex Agents as the governed data specialists through MCP, and Cortex AI Gateway or an
    existing enterprise gateway for model egress.** Decide the system of record for *AI cost and audit*
    first, then fit the rest around it.
