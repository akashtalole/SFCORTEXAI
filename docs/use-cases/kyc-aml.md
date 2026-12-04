# 2. KYC / AML investigation co-pilot

**Problem.** Transaction-monitoring systems generate thousands of alerts, and over 90% are false positives.
Each investigation means pulling transactions, KYC files, adverse media and prior cases, then writing a
narrative. That takes 45–90 minutes per alert.

**Goal.** An investigation agent assembles the evidence pack and drafts the disposition narrative, including
the SAR (Suspicious Activity Report) draft where warranted, in minutes. **The investigator decides.** The
regulatory record stays auditable end to end.

## Architecture

```mermaid
flowchart LR
  TM[TM alerts<br/>Openflow / Snowpipe] --> Q[(alerts queue)]
  Q --> T[Task: per-alert SP]
  T --> L[Investigation Lead Agent<br/>background run]
  L --> S1[Txn Pattern Agent<br/>sv_transactions + code sandbox<br/>graph & velocity analysis]
  L --> S2[KYC Agent<br/>Cortex Search: KYC docs, UBO]
  L --> S3[Adverse Media Agent<br/>licensed news search via MCP gateway]
  L --> S4[Case History Agent<br/>search prior cases & SARs]
  S1 & S2 & S3 & S4 --> L
  L --> PACK[(evidence_pack + draft narrative)]
  PACK --> INV[Investigator UI<br/>accept · edit · escalate]
  INV -->|MCP gateway, approved| CM[Case management system]
```

## Why this pattern

- **Fan-out like Deep Research.** The four evidence streams are independent, so they run in parallel, and the
  lead agent reconciles them.
- **Deterministic shell.** Alert intake, SLA timers and case-status transitions live in Tasks and tables, not
  in the LLM.
- **Pinned models.** Model-risk management (SR 11-7 style) needs a validated, versioned model, so you don't
  use `auto` routing here.

## Guardrails specific to AML

| Risk | Control |
|---|---|
| Tipping-off / leakage | No outbound tools except case management via the **MCP gateway** with an allow-list. Web search disabled |
| Injection via adverse media or customer documents | **Cortex AI Guardrails** on tool outputs (indirect injection) |
| Hallucinated facts in a SAR | Narrative template requires a citation per fact. A post-check SP rejects drafts with uncited claims |
| Bias / fair treatment | Evaluation slices by customer segment. Monitor disposition rates |
| Data residency | Region-pinned models. `CORTEX_ENABLED_CROSS_REGION` restricted |

## Code sandbox task: transaction graph features

```python
# Runs inside the agent's code sandbox (illustrative)
import networkx as nx, pandas as pd
tx = run_sql("""SELECT src_account, dst_account, amount_usd, ts
                FROM aml.core.transactions
                WHERE (src_account = :acct OR dst_account = :acct)
                  AND ts >= DATEADD(day, -90, CURRENT_DATE)""", acct=ALERT_ACCOUNT)
G = nx.from_pandas_edgelist(tx, "src_account", "dst_account", ["amount_usd"], nx.DiGraph)
features = {
  "fan_in": G.in_degree(ALERT_ACCOUNT),
  "fan_out": G.out_degree(ALERT_ACCOUNT),
  "round_trip_paths": sum(1 for _ in nx.simple_cycles(G.subgraph(
        nx.ego_graph(G, ALERT_ACCOUNT, radius=3).nodes))),
  "structuring_days": int((tx.groupby(tx.ts.dt.date).amount_usd
                          .apply(lambda s: ((s > 8000) & (s < 10000)).sum()) >= 2).sum()),
}
print(features)
```

## Evaluation design

- **Golden set**: 500 historical alerts with final dispositions and QA-approved narratives.
- **Metrics**: disposition agreement, recall on true-positive alerts (most important), citation precision,
  narrative completeness against the regulator template, time-to-pack.
- **Release gate**: recall on true positives must be ≥ the human baseline. Any regression blocks promotion.

## KPIs

| KPI | Target |
|---|---|
| Time per alert | 60 min → 15 min |
| Investigator capacity | 3–4× alerts per FTE |
| QA defects in SAR narratives | ↓ 50% |
| Missed true positives vs baseline | No increase (hard gate) |
