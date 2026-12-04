# 5. Self-healing data pipelines

**Problem.** Data teams spend 30–50% of their time on pipeline breakages: schema drift, late sources, failing
dbt tests, cost spikes. On-call engineers triage at 3 a.m.

**Goal.** A **data reliability agent** detects failures, diagnoses the root cause, and opens a **pull request
with a fix** (or a runbook action). Humans merge. CoCo handles the coding, and the AI Gateway governs and
attributes the model spend.

## Architecture

```mermaid
flowchart LR
  subgraph Signals
    TH[Task history failures]
    DQ[Data metric functions / dbt test results]
    QH[Query history: cost spikes]
    SD[Schema drift on sources]
  end
  Signals --> TR[Triage Task<br/>every 15 min]
  TR --> RA[Reliability Agent<br/>background run]
  RA --> DIAG[Diagnose:<br/>lineage · recent commits · error logs]
  DIAG --> D1{Fix type}
  D1 -->|config / rerun| RB[Runbook SP<br/>retry, backfill, suspend task]
  D1 -->|code| COCO[CoCo cloud agent<br/>branch + patch + tests]
  COCO --> PR[Git PR with diagnosis]
  PR --> CI[CI: dbt build on clone]
  CI --> H[Engineer review & merge]
  RB --> LOG[(incident log)]
  PR --> LOG
```

## Diagnosis toolkit (agent tools)

| Tool | Type | Purpose |
|---|---|---|
| `PipelineOps` | Analyst over `sv_pipeline_ops` (task history, dbt results, freshness) | "What failed, since when, how often?" |
| `Lineage` | Custom SP over Horizon lineage | Upstream and downstream impact |
| `RecentChanges` | MCP → Git provider (read-only) | Commits touching the failing model |
| `ErrorSearch` | Cortex Search over error logs and past incidents | Known-issue matching |
| `RunbookActions` | SP with an allow-list (retry, backfill window ≤ 7 days, suspend) | Safe operational fixes |
| Code sandbox | Coding agent toolset | Reproduce on a zero-copy clone, draft the patch |

## Example: schema drift

1. A source adds column `discount_code` and renames `amt` → `amount`. A dbt test fails.
2. The agent queries `PipelineOps` (first failure 02:10), `RecentChanges` (no internal commit) and the source
   schema diff (rename detected).
3. In the sandbox it creates a **zero-copy clone**, patches `stg_orders.sql` (`amount AS amt` plus the new
   column), and runs `dbt build --select stg_orders+` on the clone.
4. It opens a PR containing the diagnosis, the diff, the clone test results and the downstream impact list.
5. It runs a runbook action to **suspend** the dependent dashboard refresh task and posts to Slack.

## Guardrails

- The agent's role has **no DDL on production schemas**. Fixes reach production only through CI.
- Runbook actions are idempotent, scoped (max backfill window) and logged.
- Coding-agent model traffic goes through the **Cortex AI Gateway** with `auto` routing and a per-team budget.
- The evaluation set is a replay of the last 50 incidents with known root causes. It measures diagnosis
  accuracy and fix acceptance rate.

## KPIs

| KPI | Target |
|---|---|
| Mean time to detect | < 15 min |
| Mean time to resolve | ↓ 50% |
| % incidents with correct auto-diagnosis | > 70% |
| PR acceptance rate | > 50% initially, trending up |
| After-hours pages | ↓ 40% |
