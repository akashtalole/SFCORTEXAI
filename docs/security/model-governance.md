# Model governance

Decide **which models** may process your data, **where** inference may run and **who** pays for it. Then
enforce those decisions at account level so individual apps can't drift.

## Controls

| Decision | Control | Example |
|---|---|---|
| Which models are allowed | `CORTEX_MODELS_ALLOWLIST` account parameter | `'claude-sonnet-4-5,llama3.3-70b'` or `'None'` |
| Which roles may use a specific model | Model-level RBAC (application roles on model objects in `SNOWFLAKE.MODELS`) | Only `AI_RESEARCH` may use the most expensive model |
| Whether any role may call Cortex | `SNOWFLAKE.CORTEX_USER` grants | Revoked from `PUBLIC` |
| Where inference may run | `CORTEX_ENABLED_CROSS_REGION` | `'DISABLED'`, `'AWS_EU'`, `'ANY_REGION'` |
| Prompt-injection protection | `AI_SETTINGS` (Cortex AI Guardrails) | Account-wide enablement |
| Third-party agents and keys | **Cortex AI Gateway** as the single inference egress | Routing, budgets, per-user attribution, traces |
| Reproducibility | Pin model versions for regulated workloads. Use `auto` for the rest | Credit-decision explainer pinned to one model |
| Spend | Budgets, resource monitors, gateway budgets | Alert at 80% of the monthly AI budget |

```sql
USE ROLE ACCOUNTADMIN;

-- 1. Allow-list models (use 'All' or 'None' as special values)
ALTER ACCOUNT SET CORTEX_MODELS_ALLOWLIST = 'claude-sonnet-4-5,llama3.3-70b,snowflake-arctic-embed-l-v2.0';

-- 2. Data residency: keep inference in-region, or an explicit region group
ALTER ACCOUNT SET CORTEX_ENABLED_CROSS_REGION = 'AWS_EU';

-- 3. Model-level RBAC (where enabled): grant one model to one role
-- SHOW MODELS IN SNOWFLAKE.MODELS;
-- GRANT APPLICATION ROLE SNOWFLAKE."CORTEX-MODEL-ROLE-CLAUDE-SONNET-4-5" TO ROLE ai_research;

-- 4. Verify
SHOW PARAMETERS LIKE 'CORTEX%' IN ACCOUNT;
```

!!! note "Allow-list and model RBAC together"
    The allow-list is the account-wide ceiling. Model-level RBAC narrows it per role. When both are set, a
    model must pass both. Check the current interaction rules in the Cortex docs before you rely on them.

## Cross-region inference: decision guide

```mermaid
flowchart TD
  A{"Is the data subject to<br/>residency rules (GDPR transfer,<br/>sector regulation, contracts)?"}
  A -->|Yes| B["Keep DISABLED or a same-jurisdiction group<br/>(e.g. AWS_EU). Choose models available in-region"]
  A -->|No| C{"Do you need models<br/>not available in your region?"}
  C -->|Yes| D["Enable a region group (AWS_US, ANY_REGION).<br/>Document it in your DPIA / records"]
  C -->|No| E["Keep DISABLED<br/>for lower latency and simpler audits"]
  style B fill:#fff3e0,stroke:#ffb74d,text-align:left
  style D fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style E fill:#e8f5e9,stroke:#81c784,text-align:left
```

Snowflake states that data processed through cross-region inference isn't stored or cached in the processing
region. Your compliance team still has to accept the transfer.

## Model risk management (regulated industries)

| Practice | How on Snowflake |
|---|---|
| Model inventory | A table of agents, models, versions, owners and risk tier, generated from `SHOW AGENTS` and Git |
| Validation before use | An evaluation dataset per agent. Evaluation runs in CI with thresholds (AI Observability) |
| Change control | Model or instruction changes go through a PR, an eval gate and approval. Pin models for high-risk agents |
| Ongoing monitoring | Weekly evals on sampled production traces. Track drift in groundedness and refusal rate |
| Explainability | Return the generated SQL, cited chunks and tool trace with every answer. Retain them |
| Human oversight | L0/L1 autonomy for decisions about people (credit, hiring, claims) |

## Third-party and custom models

- **Bring-your-own model** in SPCS (vLLM, custom fine-tunes): the image comes from a governed image
  repository, the service runs under its own role, and egress is closed.
- **External providers** (OpenAI, Anthropic, Gemini directly): route through the **Cortex AI Gateway** so
  that keys, RBAC, budgets and traces are central. Revoke personal API keys.
- **Fine-tuned Cortex models** are objects with grants. Treat their training data like the source tables.
