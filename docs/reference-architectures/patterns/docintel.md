# Pattern: Document & text intelligence at scale (AI Functions)

**Use when** you need **structured outputs** (fields, labels, sentiment, summaries) from large volumes of
documents or text, in batch pipelines, with SQL-native governance and cost control.

## Architecture

```mermaid
flowchart LR
  subgraph ING["② Ingest"]
    i1["Stage + directory table<br/>PDFs · images · forms"]
    i2["Text tables<br/>tickets · reviews · notes"]
  end
  subgraph STO["③ Transform (pipelines)"]
    t1["AI_PARSE_DOCUMENT"]
    t2["AI_EXTRACT · AI_CLASSIFY<br/>AI_SENTIMENT · AI_FILTER · AI_REDACT"]
    t3["AI_AGG / AI_SUMMARIZE_AGG"]
    t4["Dynamic Tables / Tasks<br/>incremental processing"]
  end
  subgraph OUT["③ Curated outputs"]
    o1["Structured facts table"]
    o2["Exception queue"]
  end
  subgraph SRV["⑤ Serve"]
    v1["Dashboards · semantic views"]
    v2["Review apps (human in the loop)"]
  end
  ING --> STO --> OUT --> SRV
  style STO fill:#ede7f6,stroke:#9575cd
```

## Build sketch

```sql
-- Incremental extraction over newly landed invoices
CREATE OR REPLACE DYNAMIC TABLE ap.core.invoice_fields
  TARGET_LAG = '15 minutes' WAREHOUSE = ai_wh AS
SELECT relative_path,
       AI_EXTRACT(
         file => TO_FILE('@ap.raw.invoices', relative_path),
         responseFormat => {
           'vendor': 'Vendor legal name',
           'invoice_number': 'Invoice number',
           'invoice_date': 'Invoice date (YYYY-MM-DD)',
           'total': 'Total amount due as a number',
           'currency': 'ISO currency code'
         }) AS fields
FROM DIRECTORY(@ap.raw.invoices);

-- Per-review sentiment
SELECT review_id, AI_SENTIMENT(review_text) AS sentiment
FROM retail.core.reviews;

-- Aggregate insights per product, only over reviews about quality
SELECT product_id,
       AI_AGG(review_text, 'List the top 3 complaints and top 3 praises') AS insights
FROM retail.core.reviews
WHERE AI_FILTER(PROMPT('Does this review mention product quality? {0}', review_text))
GROUP BY product_id;
```

*(Illustrative. Argument names and output shapes vary by function version.)*

## Design choices

| Choice | Recommendation |
|---|---|
| Batch vs agent | Use AI Functions for **every-row** processing. Reserve agents for exceptions and questions |
| Incrementality | Dynamic Tables or Streams so each document is processed once |
| Model choice | Smallest model that meets accuracy on a labelled sample. Re-test on model upgrades |
| Quality | Keep a labelled golden set and track field-level precision and recall |
| Human in the loop | Route low-confidence or high-impact records to a review queue |
| Cost | Monitor with AI Functions usage views. Pre-filter cheaply (keywords, `AI_FILTER` on a small model) before expensive calls |

## Quickstarts

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Build an Agentic Application in Snowflake (PDF and image processing)](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
- [Build an AI Assistant for FSI with AI SQL](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/)
