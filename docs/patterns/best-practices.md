# Best practices checklist

A consolidated checklist from Snowflake's *Best Practices for Building Cortex Agents* guide, practitioner
write-ups and the governance material on this site.

## Scope & design

- [ ] Define the agent's **audience, domain and out-of-scope list** before building.
- [ ] Start with **one agent, few tools**. Split into domain agents when evaluation shows routing errors.
- [ ] Choose the orchestration pattern deliberately (see [Multi-agent](../orchestration/multi-agent.md)).

## Semantics & tools

- [ ] Build **semantic views** with synonyms, comments, metrics and **verified queries** for top questions.
- [ ] Give each Cortex Search service filterable **attributes** and citation columns.
- [ ] Write tool descriptions as **contracts**: purpose, when to use, when *not* to use, grain, units.
- [ ] Keep tool outputs **compact**.
- [ ] Put side effects in **validated stored procedures**, with approval for irreversible actions.

## Instructions

- [ ] **System**: persona, domain, safety rules.
- [ ] **Orchestration**: explicit routing rules naming tools, plus multi-step recipes.
- [ ] **Response**: format, length, citation and chart preferences.
- [ ] Add **sample questions** for UI discoverability.

## Security

- [ ] Run as the **end user** (OAuth) wherever possible.
- [ ] Least-privilege roles per agent audience. Masking and row policies on sensitive data.
- [ ] Enable **Cortex AI Guardrails** (`AI_SETTINGS`).
- [ ] Disable web search, `SYSTEM_EXECUTE_SQL` and sandbox egress unless needed.
- [ ] For MCP business Q&A, expose **only the agent** tool.
- [ ] Route third-party agent model traffic through **Cortex AI Gateway**. Revoke gateway `USAGE` from `PUBLIC`.

## Quality

- [ ] Maintain an **evaluation set** (golden + synthetic + production samples).
- [ ] Gate promotions on evaluation thresholds in CI/CD.
- [ ] Review **monitoring traces** weekly. Add verified queries for recurring failures.
- [ ] Track tool-selection accuracy and refusal correctness.

## Cost

- [ ] Set `orchestration.budget` from p95 evaluation usage.
- [ ] Dedicated, auto-suspending warehouse for agent SQL.
- [ ] Service user per app. Tag users for team budgets.
- [ ] Use `auto` routing where reproducibility isn't required.
- [ ] Dashboard on `CORTEX_AGENT_USAGE_HISTORY` and `AI_GATEWAY_USAGE_HISTORY`.

## Operations

- [ ] Store agent specs, semantic views and search DDL in **Git**, deployed through CI.
- [ ] Use **background runs** for jobs longer than a few minutes, and persist results (the stream replay
      window is ~5 min).
- [ ] Document ownership: each agent has a business owner and a technical owner.
