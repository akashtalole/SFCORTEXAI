# Build: LLMOps (CI/CD, evals & promotion)

**Goal:** treat agents, semantic views, search services, prompts and Streamlit apps as **code**. Every
change is a pull request, evaluated automatically and promoted DEV → TEST → PROD by a service identity. No one
edits production by hand.

| | |
|---|---|
| **Products** | Git integration, Snowflake CLI, CoCo (CLI / Agent SDK), AI Observability (evals), schemachange or DCM projects, GitHub Actions |
| **Identities** | `svc_ci_dev`, `svc_ci_prod` (`TYPE = SERVICE`, key-pair or workload identity federation) |
| **Security highlights** | Environment-scoped deploy roles, no human write access in PROD, eval gate, signed and approved releases |

## Repository layout

```text
ai-platform/
├── agents/
│   ├── sales_assistant.yaml          # agent specification (instructions, tools)
│   └── sales_assistant.sql.j2        # CREATE AGENT ... FROM SPECIFICATION $$ {{ spec }} $$
├── semantic/
│   └── sv_accounts.sql               # CREATE OR REPLACE SEMANTIC VIEW ...
├── search/
│   └── account_docs.sql              # CREATE OR REPLACE CORTEX SEARCH SERVICE ...
├── tools/                            # procedures / UDFs used as agent tools
├── apps/streamlit/sales_review/      # Streamlit app source + snowflake.yml
├── grants/                           # RBAC as code (database roles, grants)
├── evals/
│   ├── sales_assistant.jsonl         # question, expected facts / SQL / docs, persona
│   └── redteam.jsonl                 # injection, exfiltration, role-confusion prompts
└── .github/workflows/deploy.yml
```

## Pipeline

```mermaid
flowchart LR
  PR["<b>Pull request</b><br/>• spec / SQL / prompt change<br/>• CoCo can author it"]
  CI["<b>CI (DEV)</b><br/>• lint YAML / SQL<br/>• deploy to DEV clone<br/>• run evals + red-team"]
  G{"<b>Eval gate</b><br/>• accuracy ≥ baseline<br/>• groundedness ≥ 0.9<br/>• 0 red-team failures"}
  T["<b>TEST</b><br/>• UAT with business users<br/>• load test"]
  P["<b>PROD</b><br/>• approved release<br/>• svc_ci_prod deploys<br/>• tag version"]
  M["<b>Monitor</b><br/>• online evals on samples<br/>• cost, latency, feedback"]
  PR --> CI --> G
  G -->|pass| T --> P --> M
  G -->|fail| PR
  M -.->|regressions → new eval cases| PR
```

## Deploy step (Snowflake CLI)

```yaml
# .github/workflows/deploy.yml (excerpt)
jobs:
  deploy-dev:
    runs-on: ubuntu-latest
    environment: dev
    steps:
      - uses: actions/checkout@v4
      - uses: snowflakedb/snowflake-cli-action@v1
      - name: Deploy objects
        env:
          SNOWFLAKE_CONNECTIONS_CI_ACCOUNT: ${{ vars.SF_ACCOUNT }}
          SNOWFLAKE_CONNECTIONS_CI_USER: svc_ci_dev
          SNOWFLAKE_CONNECTIONS_CI_AUTHENTICATOR: SNOWFLAKE_JWT
          SNOWFLAKE_CONNECTIONS_CI_PRIVATE_KEY_RAW: ${{ secrets.SF_CI_DEV_KEY }}
        run: |
          python scripts/render_agents.py --env dev          # spec YAML -> CREATE AGENT SQL
          for f in grants/*.sql semantic/*.sql search/*.sql tools/*.sql build/agents/*.sql; do
            snow sql -c ci -f "$f" -D env=DEV
          done
          snow streamlit deploy --replace -c ci --project apps/streamlit/sales_review
      - name: Evaluate
        run: python scripts/run_evals.py --env dev --suite evals/sales_assistant.jsonl --suite evals/redteam.jsonl
```

## Eval runner (sketch)

```python
# scripts/run_evals.py: call the DEV agent, score answers, fail the build on regressions
import json, sys, requests
from judge import score_with_llm   # e.g. AI_COMPLETE-based judge or AI Observability run

def run_agent(question, persona_token):
    r = requests.post(AGENT_URL, headers={"Authorization": f"Bearer {persona_token}",
                                          "Accept": "application/json"},
                      json={"messages": [{"role": "user", "content": [{"type": "text", "text": question}]}],
                            "stream": False}, timeout=300)
    return r.json()

results = []
for case in map(json.loads, open(sys.argv[-1])):
    out = run_agent(case["question"], TOKENS[case["persona"]])
    results.append(score_with_llm(case, out))          # correctness, groundedness, leakage, refusal

summary = aggregate(results)
print(json.dumps(summary, indent=2))
if summary["accuracy"] < BASELINE["accuracy"] - 0.02 or summary["redteam_failures"] > 0 \
   or summary["entitlement_leaks"] > 0:
    sys.exit(1)
```

Persist runs to AI Observability (or an `EVAL_RUNS` table) so you can compare versions over time.

## RBAC for delivery

```sql
-- One deploy role per environment; humans get read-only in PROD
CREATE ROLE ai_deployer_prod;
GRANT OWNERSHIP ON SCHEMA ai_prod.agents   TO ROLE ai_deployer_prod COPY CURRENT GRANTS;
GRANT OWNERSHIP ON SCHEMA ai_prod.semantic TO ROLE ai_deployer_prod COPY CURRENT GRANTS;
GRANT ROLE ai_deployer_prod TO USER svc_ci_prod;   -- only the CI identity

CREATE ROLE ai_prod_observer;                       -- humans: read definitions, traces, usage
GRANT USAGE ON DATABASE ai_prod TO ROLE ai_prod_observer;
GRANT USAGE ON ALL SCHEMAS IN DATABASE ai_prod TO ROLE ai_prod_observer;
GRANT MONITOR ON FUTURE AGENTS IN SCHEMA ai_prod.agents TO ROLE ai_prod_observer;  -- where supported
```

## Using CoCo in the loop

- **Author:** "Add a metric `net_revenue_retention` to `sv_accounts` with two verified queries and update the
  evals." CoCo edits the files and opens a PR.
- **Review:** run CoCo with the Agent SDK in CI to explain the diff in business terms, and to flag grants or
  policies that the change widens.
- **Fix:** when evals fail, CoCo proposes instruction or semantic-model fixes as a follow-up PR.
- Run CoCo in CI with a **DEV-only role**. It never gets PROD deploy rights.

## Release checklist

- [ ] Spec, semantic view and tool changes reviewed by an owner (CODEOWNERS)
- [ ] Eval accuracy within 2 points of baseline, with no red-team or entitlement failures
- [ ] Cost check: tokens per answer and warehouse time compared with baseline
- [ ] Rollback is the previous Git tag, redeployed (`CREATE OR REPLACE` is idempotent)
- [ ] Release notes for users when behaviour changes
