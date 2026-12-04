# Security & RBAC for AI on Snowflake

AI apps on Snowflake inherit the platform's security model. Agents, Cortex Analyst, Cortex Search and AI
Functions all run **inside** the governance boundary, as a role, against objects protected by grants and
policies. The work is to **design that boundary deliberately** for AI workloads. Agents read more, combine
more and act faster than people do.

!!! warning "Illustrative SQL"
    The SQL on these pages shows the **shape** of the controls. Object types, privilege names and parameters
    for AI features change often. Check every statement against the
    [Snowflake access-control docs](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
    and the Cortex docs for your edition and region before you run it in production.

## The layered model

```mermaid
flowchart TB
  L1["<b>1 · Identity & network</b><br/>• SSO / SAML / External OAuth<br/>• Service users (TYPE=SERVICE): key-pair, PAT, OAuth<br/>• Authentication & network policies<br/>• Private connectivity"]
  L2["<b>2 · RBAC</b><br/>• Access roles (database roles) → functional roles<br/>• Managed-access schemas, future grants<br/>• CORTEX_USER / model-level grants<br/>• USAGE on agents, search services, semantic views"]
  L3["<b>3 · Data protection</b><br/>• Classification & tags<br/>• Masking, row access, projection, aggregation policies<br/>• Secure views · ACL attributes for RAG"]
  L4["<b>4 · AI runtime controls</b><br/>• Model allow-list & cross-region settings<br/>• Cortex AI Guardrails<br/>• Orchestration budgets · tool tiers<br/>• Owner's vs caller's rights tools"]
  L5["<b>5 · Egress & actions</b><br/>• External access integrations + secrets<br/>• MCP gateway policy<br/>• Approval queues for side-effects"]
  L6["<b>6 · Audit & response</b><br/>• ACCESS_HISTORY · QUERY_HISTORY<br/>• Cortex usage views · AI observability events<br/>• Trust Center · alerts · kill switches"]
  L1 --> L2 --> L3 --> L4 --> L5 --> L6
  style L1 fill:#eceff1,stroke:#90a4ae,text-align:left
  style L2 fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style L3 fill:#e8f5e9,stroke:#81c784,text-align:left
  style L4 fill:#ede7f6,stroke:#9575cd,text-align:left
  style L5 fill:#fff3e0,stroke:#ffb74d,text-align:left
  style L6 fill:#fffde7,stroke:#fbc02d,text-align:left
```

| Layer | Page |
|---|---|
| Role design, grants and a bootstrap script for an AI platform | [RBAC model for AI](rbac-model.md) |
| Users, service identities, OAuth, PATs and network rules | [Identity & authentication](identity-auth.md) |
| Masking, row access, classification and ACL-aware RAG | [Data protection for AI](data-protection.md) |
| Owner's vs caller's rights, tool tiers, egress, MCP and prompt injection | [Agent & tool security](agent-tool-security.md) |
| Model allow-lists, cross-region inference, gateway and budgets | [Model governance](model-governance.md) |
| Audit queries, alerts and incident response for agents | [Audit, monitoring & response](audit-monitoring.md) |
| SOC 2, GDPR, HIPAA, EU AI Act, NIST AI RMF and OWASP LLM Top 10 | [Compliance mapping](compliance.md) |

## Ten rules for AI security on Snowflake

1. **Agents act as someone.** Every request resolves to a user and role. Prefer the **end user's** identity
   (OAuth) over a shared service identity.
2. **Revoke default model access.** `SNOWFLAKE.CORTEX_USER` is granted to `PUBLIC` by default. Remove it and
   grant it to the roles that need it.
3. **Separate access roles from functional roles.** Database roles hold object privileges. Account roles
   represent people, apps and agents.
4. **Give every agent audience its own role.** Don't reuse `ANALYST` or `SYSADMIN` for an agent.
5. **Policies beat prompts.** Enforce PII and tenant rules with masking and row-access policies, not
   instructions in a system prompt.
6. **Know which components bypass row policies.** A Cortex Search index is built with the **owner's**
   privileges. Filter retrieval with ACL attributes or split services by sensitivity.
7. **Read freely, act carefully.** Side-effect tools are validated stored procedures with idempotency keys,
   limits and approval queues.
8. **Close egress by default.** Use external access integrations with exact network rules and secrets, and
   route MCP tools through a gateway.
9. **Pin the model list.** Use a model allow-list and decide cross-region inference explicitly.
10. **Make it auditable.** Agent traces, generated SQL, tool calls and approvals must be queryable and
    retained.

## Starter checklist

- [ ] `CORTEX_USER` revoked from `PUBLIC` and granted to AI functional roles only
- [ ] Model allow-list set, and cross-region inference decided and documented
- [ ] Cortex AI Guardrails enabled (`AI_SETTINGS`)
- [ ] Service users are `TYPE = SERVICE`, with key-pair or OAuth, network policy and no password
- [ ] Every agent has a dedicated role, warehouse and orchestration budget
- [ ] Sensitive columns classified and tagged, with tag-based masking in place
- [ ] Row-access policies on multi-tenant and regional data
- [ ] Cortex Search services split by sensitivity, or filtered by ACL attributes
- [ ] Write tools are owner's-rights procedures that validate input and log every call
- [ ] External access integrations use allow-listed hosts and secrets, with no wildcard egress
- [ ] Usage, access and AI observability monitored, with alerts on anomalies
- [ ] Evaluations and red-team prompts run in CI before promotion
