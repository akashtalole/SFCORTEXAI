# Payer prior authorization automation (FHIR + agents)

**Scenario.** A health plan receives hundreds of thousands of prior authorization (PA) requests a month by
fax, portal and API. Nurses and physicians read clinical documents against medical policy, and providers wait
days. Regulation is pushing payers to **decide faster and electronically**. In the US, the CMS Interoperability
and Prior Authorization final rule (CMS-0057-F) sets decision timeframes for impacted payers (72 hours expedited,
7 calendar days standard, from 2026) and requires FHIR-based prior authorization APIs (from 2027).

| | |
|---|---|
| **Domain** | Health plans (Medicare Advantage, Medicaid managed care, commercial), utilization management vendors |
| **Products** | Openflow (FHIR, fax/OCR feeds), AI_PARSE_DOCUMENT, AI_EXTRACT, Cortex Search, Cortex Agents, Snowflake ML, Dynamic Tables, Streamlit, Horizon (PHI policies), Guardrails, AI Observability |
| **Autonomy** | L2: auto-**approve** only when every criterion is met with evidence. **Denials always need a clinician** |
| **Compliance** | HIPAA (BAA-covered account and edition), CMS UM rules, state laws, NCQA/URAC accreditation |

!!! danger "Never auto-deny"
    Automated systems may help approve. Adverse determinations require review by an appropriate clinician.
    Several states and CMS restrict algorithm-only denials. Design the workflow so the model can't deny.

## Architecture

```mermaid
flowchart LR
  IN["<b>Intake</b><br/>• FHIR PA API (CRD/DTR/PAS)<br/>• Portal submissions<br/>• Fax → OCR<br/>• Attachments: notes, labs, imaging reports"]
  NORM["<b>Normalize</b><br/>• Openflow FHIR ingest<br/>• AI_PARSE_DOCUMENT (layout/OCR)<br/>• Member, provider, benefit lookups"]
  CRIT["<b>Criteria engine</b><br/>• Medical policies → criteria tables<br/>• AI_EXTRACT clinical facts per criterion<br/>• Evidence spans + confidence"]
  AG["<b>Review agent</b><br/>• Checks each criterion<br/>• Retrieves policy text<br/>• Drafts clinical summary"]
  DEC{"<b>Decision routing</b>"}
  AUTO["<b>Auto-approve</b><br/>(all criteria met,<br/>high confidence)"]
  RN["<b>Nurse / MD review</b><br/>• Streamlit workbench<br/>• Evidence highlighted<br/>• Approve / pend / deny (clinician)"]
  OUT["<b>Outcomes</b><br/>• FHIR response to provider<br/>• Letters · audit · reporting"]
  IN --> NORM --> CRIT --> AG --> DEC
  DEC -->|meets all| AUTO --> OUT
  DEC -->|else| RN --> OUT
  style DEC fill:#fffde7,stroke:#fbc02d
  style AUTO fill:#e8f5e9,stroke:#81c784,text-align:left
  style RN fill:#fff3e0,stroke:#ffb74d,text-align:left
  style IN fill:#eceff1,stroke:#90a4ae,text-align:left
  style NORM fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style CRIT fill:#ede7f6,stroke:#9575cd,text-align:left
  style AG fill:#ede7f6,stroke:#9575cd,text-align:left
  style OUT fill:#fce4ec,stroke:#f06292,text-align:left
```

## Turn medical policy into data

The key design choice is to **decompose each medical policy into discrete, testable criteria**, stored as
rows. Clinical policy owners review them. The LLM checks the documents against each criterion; it doesn't
decide what the policy means.

```sql
CREATE TABLE um.policy.criteria (
  policy_id STRING, policy_version STRING, service_code STRING,   -- CPT/HCPCS
  criterion_id STRING, criterion_text STRING,                     -- "Failed >= 6 weeks of conservative therapy"
  evidence_hint STRING,                                           -- "PT notes, NSAID trial, dates"
  required BOOLEAN, logic_group STRING                            -- AND/OR groups
);

-- Extract evidence for every (request, criterion) pair
CREATE OR REPLACE DYNAMIC TABLE um.work.criterion_evidence
  TARGET_LAG = '5 minutes' WAREHOUSE = um_wh AS
SELECT r.request_id, c.criterion_id, c.required, c.logic_group,
       AI_COMPLETE(
         'claude-sonnet-4-5',
         'Criterion: ' || c.criterion_text || '\nWhat counts as evidence: ' || c.evidence_hint ||
         '\nClinical documents:\n' || r.clinical_text ||
         '\nReturn JSON {"met": "yes|no|unclear", "evidence_quote": "...", "source_page": n}. ' ||
         'Quote verbatim. If no clear evidence, answer "unclear".',
         {'temperature': 0, 'response_format': {'type': 'json'}}) AS verdict
FROM um.work.requests r
JOIN um.policy.criteria c ON c.service_code = r.service_code
WHERE r.status = 'READY_FOR_REVIEW';
```

Then compute the routing decision in SQL, not in the LLM:

```sql
CREATE OR REPLACE DYNAMIC TABLE um.work.routing
  TARGET_LAG = '5 minutes' WAREHOUSE = um_wh AS
SELECT request_id,
       BOOLAND_AGG(IFF(required, verdict:met::STRING = 'yes', TRUE))                        AS all_required_met,
       COUNT_IF(verdict:met::STRING = 'unclear')                                            AS n_unclear,
       BOOLAND_AGG(LENGTH(verdict:evidence_quote::STRING) > 20 OR verdict:met::STRING <> 'yes') AS quotes_present,
       IFF(all_required_met AND n_unclear = 0 AND quotes_present, 'AUTO_APPROVE', 'CLINICAL_REVIEW') AS route
FROM um.work.criterion_evidence
GROUP BY request_id;
```

Add a **verbatim-quote check**: confirm that each `evidence_quote` actually occurs in the source text before
it counts. That blocks hallucinated evidence.

## Review agent & workbench

- The agent drafts a **clinical summary** organized by criterion, with links to pages, plus relevant member
  history (prior authorizations, claims) through a semantic view.
- The nurse sees every criterion as met, unclear or not met, with the quote highlighted on the page image.
  They can approve or pend for information. Only physicians or appropriate clinicians can issue denials.
- Approved patterns and nurse overrides feed back into criterion `evidence_hint` refinement and the
  evaluation set.

## PHI governance

| Concern | Control |
|---|---|
| Minimum necessary | Agents get role-scoped views. Search indexes hold **policies**, not member records |
| Masking | SSN and member IDs are masked for non-clinical roles. Clinical text is visible only to UM roles |
| Model scope | Allow-listed models only, cross-region inference disabled unless approved, guardrails on |
| Audit | Every criterion verdict, quote, routing decision and human action is retained per UM record rules |
| Fairness | Monitor approval rates and turnaround by line of business, region, provider type and demographics |

## KPIs

Share of requests auto-approved · median decision time (standard / expedited) · decisions within the
regulatory timeframe · overturn rate on appeal · nurse cases per day · provider satisfaction · quote-verification
failure rate (should be ~0).

## Rollout

1. **Shadow mode** on 3–5 high-volume services (imaging, PT, DME), measuring agreement with nurses →
2. **Summaries only** in the workbench → 3. **Auto-approve** where agreement ≥ 99% with zero inappropriate
approvals in audit → 4. Expand services and add provider-facing FHIR status explanations.
