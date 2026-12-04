# 6. Claims & clinical document intelligence

**Problem.** Insurers and providers process millions of unstructured documents: claim forms, invoices,
discharge summaries, prior-authorization requests. Manual review is slow, inconsistent and expensive.

**Goal.** A **two-stage** design:

1. **Batch AI Functions** turn documents into structured, governed facts at scale (cheap, deterministic,
   SQL-native).
2. **Agents** reason over those facts plus the source documents for adjudication support, exceptions and
   investigator questions.

## Architecture

```mermaid
flowchart TB
  D[Documents → internal stage<br/>PDF · scans · faxes] --> P[AI_PARSE_DOCUMENT<br/>OCR + layout]
  P --> X[AI_EXTRACT<br/>structured fields]
  P --> C[AI_CLASSIFY<br/>doc type · urgency]
  P --> CH[Chunking → Cortex Search<br/>clinical_docs_search]
  X & C --> F[(claims.facts<br/>masked PHI)]
  F --> R[Rules SP<br/>policy & coding checks]
  R -->|clean| STP[Straight-through processing]
  R -->|exception| AG[Adjudication Agent]
  AG --> SV[sv_claims + sv_policy]
  AG --> CH
  AG --> Q[(exception queue<br/>recommendation + citations)]
  Q --> ADJ[Human adjudicator]
```

## Stage 1: SQL pipeline (illustrative)

```sql
CREATE OR REPLACE TABLE claims.raw.parsed AS
SELECT relative_path,
       AI_PARSE_DOCUMENT(TO_FILE('@claims.raw.docs', relative_path),
                         {'mode': 'LAYOUT'}) AS doc
FROM DIRECTORY(@claims.raw.docs);

CREATE OR REPLACE TABLE claims.core.facts AS
SELECT relative_path,
       AI_CLASSIFY(doc:content::STRING,
         ['claim_form', 'itemized_bill', 'discharge_summary', 'prior_auth', 'other']):labels[0]::STRING
         AS doc_type,
       AI_EXTRACT(doc:content::STRING, {
         'member_id': 'Member or policy ID',
         'service_date': 'Date of service (YYYY-MM-DD)',
         'cpt_codes': 'List of CPT/HCPCS procedure codes',
         'icd10_codes': 'List of ICD-10 diagnosis codes',
         'billed_amount': 'Total billed amount in USD'
       }) AS fields
FROM claims.raw.parsed;
```

## Stage 2: adjudication agent

- **Analyst** over `sv_claims` (history, benefits used, provider patterns) and `sv_policy` (coverage rules).
- **Search** over clinical documents and medical policy manuals, with citations to page level.
- **Custom tools**: `check_medical_necessity(cpt, icd10)` and `duplicate_claim_check(member, date, amount)`.
- **Output**: a recommendation (approve, deny or pend) with the rule, evidence citations and a confidence
  score. A human adjudicator makes the decision.

## Privacy & compliance

| Requirement | Mechanism |
|---|---|
| PHI minimization | Masking policies on member identifiers. The agent role sees tokenized IDs |
| HIPAA | Snowflake's BAA-covered edition. Models restricted to in-region providers through gateway and RBAC |
| Explainability | Mandatory citations. Decision rules stored with each recommendation |
| Fairness | Evaluation slices by demographic proxies where lawful. Monitor denial-rate drift |
| No automated adverse decisions | The agent can't deny; it can only recommend. Denials require a human |

## Cost profile

Stage 1 is the volume driver. Run AI Functions in batch on right-sized warehouses and pick models for
extraction accuracy per dollar. Stage 2 only runs on **exceptions** (often 10–25% of claims), so agent
orchestration costs stay bounded.

## KPIs

- Straight-through processing rate ↑ (for example 40% → 65%).
- Adjudicator time per exception ↓ 50%.
- Extraction field accuracy ≥ 97% on the golden set.
- Overturn rate on appeals: no increase.
