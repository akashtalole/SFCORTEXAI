# 1. Autonomous financial close & variance analysis

**Problem.** Month-end close takes 8–12 days. Analysts spend most of it pulling numbers from the GL,
sub-ledgers and CRM, reconciling them, and writing variance commentary for flux reviews.

**Goal.** Agents produce reconciliations, flux analysis and draft commentary **within hours of the sub-ledger
lock**. Controllers review and approve. Nothing posts to the GL without a human.

## Architecture

```mermaid
flowchart TB
  T[Snowflake Task<br/>trigger: sub-ledger lock event] --> SP[SP: close_orchestrator]
  SP -->|background run| M[Close Router Agent]
  M --> A1[GL Agent<br/>sv_general_ledger]
  M --> A2[Revenue Agent<br/>sv_revenue + contract search]
  M --> A3[Opex Agent<br/>sv_spend + PO/invoice search]
  M --> A4[Treasury Agent<br/>sv_cash + FX tool]
  A1 & A2 & A3 & A4 --> M
  M --> SB[Code sandbox<br/>flux tables · charts · materiality tests]
  SB --> OUT[(close.flux_commentary<br/>status = DRAFT)]
  OUT --> REV[Controller review in CoWork<br/>approve / edit / reject]
  REV --> AUD[(Audit trail + evaluation feedback)]
```

## Key design choices

| Decision | Choice | Why |
|---|---|---|
| Orchestration | **Deterministic macro** (Task → SP) + **LLM micro** inside the router | The close is a calendar-driven process with SLAs. Reasoning only happens inside steps |
| Sub-agents | One per sub-ledger domain | Each has its own semantic view and RBAC, so the Revenue agent can't see payroll |
| Model | **Pinned** orchestration model through the gateway | Reproducibility for SOX. Re-evaluate before each model change |
| Runs | **Background runs** | Multi-entity flux can exceed the ~15 min sync limit |
| Output | Draft table, not email | Gives a reviewable, auditable artifact |

## Semantic view excerpt (GL)

```sql
CREATE OR REPLACE SEMANTIC VIEW fin.semantic.sv_general_ledger
  TABLES (
    je  AS fin.gl.journal_lines PRIMARY KEY (line_id),
    acc AS fin.gl.chart_of_accounts PRIMARY KEY (account_id),
    ent AS fin.gl.entities PRIMARY KEY (entity_id)
  )
  RELATIONSHIPS (je (account_id) REFERENCES acc, je (entity_id) REFERENCES ent)
  DIMENSIONS (acc.account_group AS account_group, ent.entity_code AS entity,
              je.fiscal_period AS fiscal_period)
  METRICS (
    je.net_amount_usd AS SUM(je.debit_usd - je.credit_usd)
      COMMENT = 'Signed net balance movement in USD',
    je.prior_period_net AS SUM(CASE WHEN je.is_prior_period THEN je.debit_usd - je.credit_usd END)
  )
  COMMENT = 'General ledger movements by account, entity and period';
```

## Router agent instructions (excerpt)

```yaml
instructions:
  orchestration: >
    For a close request for period P and entity E:
    1) Call GLAgent for account-group variances P vs P-1 and P vs budget.
    2) For any variance > materiality (max(5%, $250k)), call the domain agent
       (Revenue/Opex/Treasury) for drivers, citing transactions or contracts.
    3) Use the code tool to build the flux table and a waterfall chart.
    4) Never state a driver without a cited query or document.
  response: >
    Output JSON: {account_group, variance_usd, variance_pct, drivers[], citations[], confidence}.
```

## Orchestrator stored procedure (sketch)

```python
def close_orchestrator(session, period: str, entity: str) -> str:
    run = start_background_run(               # helper wrapping POST .../CLOSE_ROUTER:run
        agent="FIN.AGENTS.CLOSE_ROUTER",
        prompt=f"Run flux analysis for period {period}, entity {entity}.",
        background=True)
    result = wait_for_run(run["run_id"], timeout_s=4 * 3600)
    rows = parse_flux_json(result)
    session.write_pandas(rows, "FLUX_COMMENTARY", database="FIN", schema="CLOSE",
                         auto_create_table=False, overwrite=False)
    return f"{len(rows)} draft lines for {entity} {period}"
```

## Controls

- **SOX**: every commentary line stores `run_id`, model, generated SQL and citations. The controller approval
  is recorded. Agents cannot post journals (no write tools on the GL).
- **Evaluations**: a golden set of the prior 12 closes' approved commentary. Score driver correctness and
  citation validity before each model or prompt change.
- **Cost**: budget per close run. Typical consumption is visible in `CORTEX_AGENT_USAGE_HISTORY` and tagged
  to the `finance-close` service user.

## KPIs

| KPI | Baseline | Target |
|---|---|---|
| Days to close | 8–12 | 4–6 |
| Analyst hours on flux commentary | ~60 h / month | < 15 h |
| % commentary approved without edits | — | > 70% after 3 cycles |
| Uncited driver statements | — | 0 (hard check) |
