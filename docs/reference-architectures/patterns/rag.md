# Pattern: RAG over documents (Cortex Search)

**Use when** users need answers grounded in documents (policies, manuals, contracts, tickets, research),
with citations, under the same access controls as the source content.

## Architecture

```mermaid
flowchart LR
  subgraph SRC["① Sources"]
    s1["SharePoint · Confluence · S3"]
    s2["PDFs · DOCX · HTML"]
  end
  subgraph ING["② Ingest"]
    i1["Openflow connectors"]
    i2["Internal stage + directory table"]
  end
  subgraph STO["③ Store & transform"]
    t1["AI_PARSE_DOCUMENT<br/>layout mode"]
    t2["Chunking<br/>SPLIT_TEXT_RECURSIVE_CHARACTER"]
    t3["Chunk table + metadata<br/>Dynamic Table"]
  end
  subgraph AI["④ Cortex AI"]
    a1["Cortex Search service<br/>hybrid + rerank + filters"]
    a2["AI_COMPLETE or Cortex Agent<br/>answer with citations"]
  end
  subgraph SRV["⑤ Serve"]
    v1["CoWork · Streamlit"]
    v2["REST · MCP"]
  end
  SRC --> ING --> STO --> AI --> SRV
  style AI fill:#ede7f6,stroke:#9575cd
```

## Build sketch

```sql
-- 1) Parse documents landed on a stage (directory table enabled)
CREATE OR REPLACE TABLE kb.raw.parsed AS
SELECT relative_path,
       AI_PARSE_DOCUMENT(TO_FILE('@kb.raw.docs', relative_path), {'mode': 'LAYOUT'}):content::STRING AS text
FROM DIRECTORY(@kb.raw.docs);

-- 2) Chunk
CREATE OR REPLACE TABLE kb.core.chunks AS
SELECT p.relative_path, c.index AS chunk_no, c.value::STRING AS chunk,
       SPLIT_PART(p.relative_path, '/', 1) AS department
FROM kb.raw.parsed p,
     LATERAL FLATTEN(SNOWFLAKE.CORTEX.SPLIT_TEXT_RECURSIVE_CHARACTER(p.text, 'markdown', 1500, 200)) c;

-- 3) Search service with a filterable attribute
CREATE OR REPLACE CORTEX SEARCH SERVICE kb.core.kb_search
  ON chunk ATTRIBUTES department
  WAREHOUSE = search_wh TARGET_LAG = '1 hour'
  AS SELECT chunk, relative_path, department FROM kb.core.chunks;
```

*(Illustrative. Check function signatures in the docs.)*

## Design choices

| Choice | Recommendation |
|---|---|
| Chunk size | ~300–500 tokens with overlap. Keep headings in each chunk (prepend the section title) |
| Metadata | Store `department`, `doc_type`, `effective_date`, `acl_group` as **attributes** for filters |
| Access control | Separate services per audience, or filter on an ACL attribute derived from the caller's role. Never rely on the prompt |
| Freshness | Dynamic Tables for chunks plus a Search `TARGET_LAG` matched to the source update cadence |
| Answering | Simple Q&A: `AI_COMPLETE` with retrieved chunks. Multi-step or mixed data: **Cortex Agent** with a `cortex_search` tool |
| Evaluation | Golden Q&A set, plus measured groundedness, context relevance and citation correctness (AI Observability) |

## Pitfalls

- Scanned PDFs without layout parsing produce poor chunks. Use `LAYOUT` mode.
- Huge chunks dilute relevance. Tiny chunks lose context.
- Stale documents: track `effective_date` and filter out superseded versions.

## Quickstarts

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
- [Build and Evaluate RAG with LangChain and Snowflake](https://www.snowflake.com/en/developers/guides/build-evaluate-rag-langchain-snowflake/)
- [Multi-Index Cortex Search: Retail Catalog Search App](https://www.snowflake.com/en/developers/guides/multi-index-cortex-search-build-a-retail-catalog-search-app/)
- [RAG-Based Equipment Maintenance App](https://quickstarts.snowflake.com/guide/build_rag_based_equipment_maintenance_app_using_snowflake_cortex/index.html)
