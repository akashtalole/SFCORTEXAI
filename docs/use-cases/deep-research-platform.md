# Enterprise deep-research & market-intelligence platform

**Scenario.** Strategy, product, sales and investment teams spend days assembling research: internal data,
CRM notes, call transcripts, analyst reports, filings, news and third-party datasets. The goal is a
**multi-agent research platform** that plans an investigation, fans out to specialist agents, reconciles
evidence and writes a **cited report**. Every claim must trace to governed data the requester is allowed
to see.

| | |
|---|---|
| **Domain** | Cross-industry: corporate strategy, competitive intelligence, investment research, account planning |
| **Products** | Cortex Agents (orchestrator + sub-agents), CoWork (Deep Research surface), Cortex Search, Cortex Analyst & semantic views, Marketplace / Cortex Knowledge Extensions, AI Functions (AI_AGG), code sandbox, AI Observability, AI Gateway |
| **Autonomy** | L0: produces research. No external actions |
| **Typical asks** | "Assess the mid-market expansion opportunity in DACH", "Brief me on Acme Corp before the QBR", "Why did win rates fall in Q3?" |

## Architecture

```mermaid
flowchart TB
  Q["<b>Research request</b><br/>• question + scope + audience<br/>• requester identity (OAuth)"]
  PL["<b>Planner (orchestrator agent)</b><br/>• decomposes into sub-questions<br/>• picks specialists · sets budget"]
  subgraph SPEC["Specialist agents (parallel)"]
    S1["<b>Internal metrics</b><br/>Analyst over semantic views"]
    S2["<b>Voice of customer</b><br/>Search over calls, tickets, CRM notes"]
    S3["<b>Market & filings</b><br/>Search over licensed content<br/>(Marketplace / Knowledge Extensions)"]
    S4["<b>Quant</b><br/>code sandbox: sizing, cohorts, charts"]
  end
  EV["<b>Evidence store</b><br/>• claim · source · quote · confidence<br/>• per run, per requester"]
  SY["<b>Synthesizer & critic</b><br/>• drafts report from evidence only<br/>• critic checks unsupported claims"]
  OUT["<b>Report</b><br/>• executive summary · sections<br/>• citations · charts · open questions"]
  Q --> PL --> SPEC --> EV --> SY --> OUT
  SY -->|gaps| PL
```

## Design principles

1. **Evidence-first.** Specialists don't write prose. They write **claims with sources** into an evidence
   table. The synthesizer can only use claims from that table.
2. **The critic loop.** A second pass flags any sentence without a supporting claim ID, conflicting claims, and
   stale sources. The planner may run a further round within budget.
3. **Requester-scoped.** All specialists run as the requester (OAuth). Licensed content goes through
   entitlement-aware services. A report never contains data the requester couldn't query themselves.
4. **Budgeted.** Each run has token, time and tool-call budgets per depth level (quick brief, standard, deep),
   enforced by orchestration budgets and the AI Gateway.

## Evidence store

```sql
CREATE TABLE research.core.evidence (
  run_id STRING, sub_question STRING, claim STRING,
  source_type STRING,            -- METRIC | DOC | CALL | FILING | NEWS | DATASET
  source_ref STRING,             -- query id, file url + page, transcript id + timestamp
  quote STRING,                  -- verbatim support (for documents)
  value VARIANT,                 -- structured value for metrics
  as_of DATE, confidence FLOAT,
  produced_by STRING, requested_by STRING DEFAULT CURRENT_USER(),
  created_at TIMESTAMP_LTZ DEFAULT CURRENT_TIMESTAMP()
);
ALTER TABLE research.core.evidence ADD ROW ACCESS POLICY research.sec.rap_own_runs ON (requested_by);
```

## Specialist recipes

| Specialist | Tooling | Output to evidence |
|---|---|---|
| Internal metrics | Cortex Analyst over `sv_revenue`, `sv_pipeline`, `sv_product_usage` with verified queries | Metric claims with the query ID and the SQL |
| Voice of customer | Cortex Search over transcripts and tickets, then `AI_AGG` per theme | Theme claims with 2–3 quotes each |
| Market & filings | Cortex Search over licensed reports and filings (Marketplace / Knowledge Extensions) | Claims with publisher, date, page |
| Quant | Code sandbox (Python): market sizing, cohort curves, charts | Derived claims with method notes and input claim IDs |

```sql
-- Theme mining across thousands of calls in one statement
SELECT theme,
       AI_AGG(snippet, 'Summarize the main customer concern in this theme in 2 sentences, cite 2 short quotes')
         AS summary,
       COUNT(*) AS mentions
FROM (
  SELECT AI_CLASSIFY(snippet, ['pricing', 'integration', 'support', 'security', 'performance', 'other']):labels[0]::STRING AS theme,
         snippet
  FROM voc.core.call_snippets
  WHERE call_date >= DATEADD('month', -3, CURRENT_DATE()) AND segment = 'MID_MARKET' AND region = 'DACH'
)
GROUP BY theme ORDER BY mentions DESC;
```

## Report quality gates

| Gate | Check | Action on failure |
|---|---|---|
| Support coverage | Each sentence maps to ≥ 1 claim ID | Critic rewrites or removes it |
| Quote verification | The document quote exists verbatim in the source | Drop the claim |
| Freshness | Claims older than the run's freshness window are flagged | Re-query, or mark as dated |
| Conflicts | Contradictory claims are surfaced in a "Conflicting evidence" section | Never silently pick one |
| Sensitivity | No customer PII or MNPI in the report body | Masked or summarized |

## Operating the platform

- **Observability:** traces per run (planner steps, specialist calls, tokens), quality scores from LLM judges
  (groundedness, coverage) and user feedback, all in AI Observability.
- **Cost:** budgets by depth level, cached specialist results for 24 h on identical sub-questions, and
  smaller models for classification and aggregation.
- **Reuse:** published reports are indexed (with their evidence IDs) so later runs can cite them. Re-validate
  freshness before reuse.

## KPIs

Analyst hours per report · time to first draft · unsupported-claim rate after the critic · user rating ·
reuse rate of published research · cost per report by depth.
