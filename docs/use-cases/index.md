# Advanced use cases

These use cases go beyond "chat with your data". Each one combines **several** Snowflake agentic building
blocks: Cortex Agents, multi-agent orchestration, managed MCP, Cortex AI Gateway, the MCP gateway,
guardrails, observability and cost controls. Each is a production-shaped blueprint.

!!! warning "Blueprints, not drop-in code"
    Object names, YAML keys, view columns and API payloads are **illustrative**. They show the shape of a
    solution. Check every statement against the current Snowflake docs (see [Sources](../reference/sources.md)).
    Features marked preview may change.

## Catalogue

| # | Use case | Industry | Orchestration pattern | Gateway / MCP | Autonomy level |
|---|---|---|---|---|---|
| 1 | [Autonomous financial close & variance analysis](financial-close.md) | Finance (all) | Router agent + domain sub-agents + Tasks | Gateway (pinned models) | Propose → approve |
| 2 | [KYC / AML investigation co-pilot](kyc-aml.md) | Banking, fintech | Deep-research style fan-out, deterministic case pipeline | Gateway + MCP gateway to case mgmt | Analyst-in-the-loop |
| 3 | [Customer 360 resolution agent with actions](customer-360-actions.md) | SaaS, telco, retail | Single agent + action tools through the MCP gateway | MCP gateway (Salesforce, ServiceNow, Slack) | Tiered autonomy |
| 4 | [Supply-chain disruption war room](supply-chain.md) | Manufacturing, CPG | Event-triggered background agents + code sandbox simulation | Gateway `auto` routing | Scenario → approve |
| 5 | [Self-healing data pipelines](self-healing-pipelines.md) | Any data platform team | CoCo + background agent + CI | Gateway for coding agents | PR-based |
| 6 | [Claims & clinical document intelligence](claims-documents.md) | Insurance, healthcare | AI Functions pipeline + agent over extracted facts | Gateway + guardrails | Straight-through with exceptions |
| 7 | [Multi-tenant embedded analytics agent](embedded-saas.md) | ISVs / SaaS | REST API + per-request context + row policies | Gateway cost attribution per tenant | Read-only |
| 8 | [Enterprise AI control tower](ai-control-tower.md) | Platform / CISO / FinOps | Agents that govern agents | Gateway + MCP gateway telemetry | Detect → recommend → enforce |
| 9 | [Cross-platform enterprise copilot](cross-platform-copilot.md) | Microsoft-centric enterprises | Foundry / M365 Copilot orchestrator → Snowflake agents through MCP | Managed MCP + per-user OAuth | Read + light actions |
| 10 | [Agent products in the Marketplace](marketplace-agents.md) | Data providers | Native App packaging agents + MCP servers | Consumer-side gateway | Read-only |
| 11 | [Insurance distribution (IMO / FMO) agent network](insurance-distribution.md) | Insurance distribution | Six specialist agents for independent agents at national scale | Signed agent context · hierarchy row access · deterministic routing | L1–L3 |
| 12 | [Real-time payments fraud & scam interdiction](payments-fraud-scams.md) | Banking & payments | Streaming features → hot-path model; triage, scam and mule-network agents | MCP gateway to case systems | L3 holds within limits, L1 narratives |
| 13 | [Payer prior authorization automation](prior-authorization.md) | Healthcare payers | Policy-as-criteria rows, per-criterion evidence, SQL routing | Guardrails, PHI scope | L2 auto-approve only |
| 14 | [Enterprise deep-research platform](deep-research-platform.md) | Cross-industry | Planner + parallel specialists + evidence store + critic loop | Gateway budgets per depth | L0 |
| 15 | [Retail media network with clean-room AI](retail-media-clean-room.md) | Retail & advertising | Agents over aggregate-only clean-room templates | Aggregation & projection policies | L0–L1 |
| 16 | [Autonomous network operations](autonomous-network-ops.md) | Telecom & infrastructure | Detect → correlate → diagnose → tiered action → verify/rollback | MCP gateway to orchestrators | L1–L3 |
| 17 | [Sovereign, multi-region AI platform](sovereign-multi-region-ai.md) | Regulated multinationals | Per-jurisdiction accounts, federated aggregate agents, failover groups | In-region inference, allow-lists | Platform |

## Common building blocks

```mermaid
flowchart LR
  subgraph Ingest
    OF[Openflow / Snowpipe / Iceberg]
    DOC[Documents on stages]
  end
  subgraph Enrich
    AIF[AI Functions<br/>AI_PARSE_DOCUMENT · AI_EXTRACT · AI_CLASSIFY]
    SV[Semantic Views]
    CS[Cortex Search]
  end
  subgraph Reason
    AG[Cortex Agents]
    SB[Code sandbox]
  end
  subgraph Act
    SP[Validated stored procedures]
    MG[MCP gateway → SaaS]
    HIL[Approval queue]
  end
  subgraph Govern
    GW[Cortex AI Gateway]
    GR[Guardrails]
    OBS[Observability + evals]
    COST[Budgets + usage views]
  end
  OF --> AIF --> SV & CS --> AG --> SP & MG
  DOC --> AIF
  AG --> SB
  SP & MG --> HIL
  AG -.-> GW & GR & OBS & COST
```

## Autonomy ladder used in these blueprints

| Level | Name | Agent may… | Typical controls |
|---|---|---|---|
| L0 | Inform | Answer questions | RBAC, guardrails |
| L1 | Recommend | Propose actions in a review table | + evaluations, citations |
| L2 | Act with approval | Execute after human approval | + approval workflow, audit |
| L3 | Act within limits | Execute automatically below thresholds | + policy limits, rollback, MCP gateway policies |
| L4 | Autonomous | Execute and report | Rare. Only for reversible, low-impact actions |

Most enterprise deployments in 2026 run at **L1–L2**. Moving up a level is an explicit, evidence-based
decision: evaluation scores, incident history, risk sign-off.
