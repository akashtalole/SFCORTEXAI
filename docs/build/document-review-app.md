# Build: document review workbench

**Goal:** process thousands of documents a day (invoices, contracts, KYC packs, medical forms). Extract
structured fields with confidence scores, auto-accept the easy ones, and route the rest to reviewers in a
fast UI. Corrections feed evaluation and prompt improvement.

| | |
|---|---|
| **Users** | Operations reviewers, team leads |
| **Products** | Stages + directory tables, AI_PARSE_DOCUMENT, AI_EXTRACT, AI_CLASSIFY, Dynamic Tables, Streamlit, Horizon |
| **Autonomy** | L1: auto-accept above a threshold, otherwise a human decides |
| **Security highlights** | Masked PII for reviewers without PII roles, row access by business unit, an immutable decision log |

## Architecture

```mermaid
flowchart LR
  IN["<b>Inbound</b><br/>• Email / SFTP / API<br/>• Openflow → stage<br/>• directory table"]
  CL["<b>Classify</b><br/>• AI_CLASSIFY doc type<br/>• route per type"]
  EX["<b>Extract</b><br/>• AI_EXTRACT schema per type<br/>• AI_PARSE_DOCUMENT for tables"]
  VA["<b>Validate</b><br/>• rules: totals, dates, IDs<br/>• match to master data<br/>• confidence score"]
  RT["<b>Route</b><br/>• auto-accept ≥ threshold<br/>• else review queue"]
  UI["<b>Review UI</b><br/>• Streamlit: PDF + fields<br/>• correct · accept · reject"]
  OUT["<b>Downstream</b><br/>• ERP posting<br/>• gold tables<br/>• eval dataset"]
  IN --> CL --> EX --> VA --> RT
  RT -->|low confidence| UI --> OUT
  RT -->|high confidence| OUT
```

## Step 1: inbound and classify

```sql
CREATE STAGE docs.raw.inbound DIRECTORY = (ENABLE = TRUE AUTO_REFRESH = TRUE)
  ENCRYPTION = (TYPE = 'SNOWFLAKE_SSE');

CREATE OR REPLACE DYNAMIC TABLE docs.core.classified
  TARGET_LAG = '5 minutes' WAREHOUSE = docai_wh AS
SELECT relative_path, last_modified,
       AI_CLASSIFY(TO_FILE('@docs.raw.inbound', relative_path),
                   ['invoice', 'purchase_order', 'contract', 'bank_statement', 'other']):labels[0]::STRING
         AS doc_type
FROM DIRECTORY(@docs.raw.inbound);
```

## Step 2: extract with a typed schema

```sql
CREATE OR REPLACE DYNAMIC TABLE docs.core.invoice_extract
  TARGET_LAG = '5 minutes' WAREHOUSE = docai_wh AS
SELECT relative_path,
       AI_EXTRACT(
         file => TO_FILE('@docs.raw.inbound', relative_path),
         responseFormat => {
           'schema': {'type': 'object', 'properties': {
             'vendor_name':  {'type': 'string'},
             'vendor_vat':   {'type': 'string'},
             'invoice_no':   {'type': 'string'},
             'invoice_date': {'type': 'string', 'description': 'ISO date'},
             'currency':     {'type': 'string'},
             'total':        {'type': 'number'},
             'lines': {'type': 'array', 'items': {'type': 'object', 'properties': {
                 'description': {'type': 'string'}, 'qty': {'type': 'number'},
                 'unit_price': {'type': 'number'}, 'amount': {'type': 'number'}}}}
           }}
         }) AS x
FROM docs.core.classified
WHERE doc_type = 'invoice';
```

## Step 3: validate and score

```sql
CREATE OR REPLACE DYNAMIC TABLE docs.core.invoice_scored
  TARGET_LAG = '5 minutes' WAREHOUSE = docai_wh AS
WITH f AS (
  SELECT relative_path,
         x:response:vendor_vat::STRING  AS vendor_vat,
         x:response:invoice_no::STRING  AS invoice_no,
         TRY_TO_DATE(x:response:invoice_date::STRING) AS invoice_date,
         x:response:total::NUMBER(12,2) AS total,
         (SELECT SUM(l.value:amount::NUMBER(12,2))
          FROM TABLE(FLATTEN(x:response:lines)) l) AS lines_sum
  FROM docs.core.invoice_extract)
SELECT f.*, v.vendor_id,
       (IFF(v.vendor_id IS NOT NULL, 0.35, 0)
      + IFF(ABS(total - lines_sum) <= 0.01, 0.35, 0)
      + IFF(invoice_date BETWEEN DATEADD('day', -120, CURRENT_DATE()) AND CURRENT_DATE(), 0.15, 0)
      + IFF(invoice_no IS NOT NULL, 0.15, 0))                      AS confidence,
       IFF(confidence >= 0.95 AND dup.invoice_no IS NULL, 'AUTO_ACCEPT', 'REVIEW') AS route
FROM f
LEFT JOIN erp.master.vendors v ON v.vat_id = f.vendor_vat
LEFT JOIN erp.ap.invoices   dup ON dup.vendor_id = v.vendor_id AND dup.invoice_no = f.invoice_no;
```

Rule-based checks (sums, master-data match, duplicates) are usually a **better** confidence signal than the
model's own self-assessment. Combine both if you have them.

## Step 4: review UI

```python
import streamlit as st, json
from snowflake.snowpark.context import get_active_session
s = get_active_session()
row = s.sql("""SELECT * FROM docs.core.invoice_scored
               WHERE route = 'REVIEW' AND relative_path NOT IN (SELECT relative_path FROM docs.core.decisions)
               ORDER BY confidence LIMIT 1""").collect()
if not row:
    st.success("Queue empty"); st.stop()
r = row[0]
url = s.sql("SELECT GET_PRESIGNED_URL(@docs.raw.inbound, ?, 300)", params=[r.RELATIVE_PATH]).collect()[0][0]
left, right = st.columns([3, 2])
left.markdown(f'<iframe src="{url}" width="100%" height="800"></iframe>', unsafe_allow_html=True)
with right.form("fix"):
    st.metric("Confidence", f"{r.CONFIDENCE:.0%}")
    vat = st.text_input("Vendor VAT", r.VENDOR_VAT)
    inv = st.text_input("Invoice no", r.INVOICE_NO)
    total = st.number_input("Total", value=float(r.TOTAL or 0))
    decision = st.radio("Decision", ["ACCEPT", "REJECT"], horizontal=True)
    if st.form_submit_button("Submit"):
        s.call("docs.core.record_decision", r.RELATIVE_PATH, decision,
               json.dumps({"vendor_vat": vat, "invoice_no": inv, "total": total}))
        st.rerun()
```

`record_decision` is an owner's-rights procedure. It writes reviewer, original and corrected values, and a
timestamp, to an append-only table.

## Step 5: close the loop

```sql
-- Field-level accuracy of the extractor, measured on reviewer corrections
SELECT field, AVG(IFF(original = corrected, 1, 0)) AS accuracy, COUNT(*) n
FROM docs.core.decision_fields
WHERE decided_at > DATEADD('day', -30, CURRENT_DATE())
GROUP BY field ORDER BY accuracy;
```

Use the lowest-accuracy fields to refine schema descriptions, add examples, or fine-tune. Raise the
auto-accept share only when field accuracy on auto-accepted documents stays at 99% or more in sampled audits.

## Governance

- Mask `vendor_bank_account` and personal data for reviewers without `PII_READER`.
- Add a row-access policy on `business_unit` so that reviewers only see their unit's documents.
- Presigned URLs expire quickly (300 s). Stages use server-side encryption.
- Keep retention for raw files and extracted JSON aligned with your records policy.
