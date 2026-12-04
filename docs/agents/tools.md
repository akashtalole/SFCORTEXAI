# Tools catalogue

Tools are how an agent acts. Each tool runs under the caller's role and is traced as a span.

| Tool | Type key (agent spec) | What it does | Typical use |
|---|---|---|---|
| **Cortex Analyst** | `cortex_analyst_text_to_sql` | Natural language → SQL over a **semantic view**, run on a warehouse, results returned to the agent | KPIs, aggregates, trends over structured data |
| **Cortex Search** | `cortex_search` | Hybrid (keyword + vector) retrieval with reranking over a search service | RAG over documents, tickets, transcripts, catalogs |
| **Custom tool** | `generic` | Calls a UDF or stored procedure with a JSON-schema input | Business logic, writes and actions, external API calls via external access integrations |
| **Web search** | *(web search tool)* | Public web retrieval | Market context, news. Disable for strictly internal agents |
| **Code sandbox** | *(code / coding agent toolset)* | Bash, file ops, grep/glob, SQL execution, skills in an isolated sandbox (same runtime as CoCo) | Python analysis, charting, file transforms, multi-step data work. <span class="status ga">GA</span> Aug 2026 |
| **Data to chart** | *(built-in)* | Generates visualization specs from tool results | Charts in CoWork and apps |
| **MCP connectors** | *(MCP)* | Call tools on external MCP servers, governed through the MCP gateway | SaaS actions (CRM, ticketing, email) |

## Cortex Analyst + Semantic Views

Semantic Views are schema-level objects that encode **business meaning**: logical tables, relationships,
dimensions, facts, metrics, synonyms and **verified queries**. They are the most important factor in
text-to-SQL accuracy.

```sql
CREATE OR REPLACE SEMANTIC VIEW analytics.semantic.sv_revenue
  TABLES (
    opp AS sales.core.opportunities PRIMARY KEY (opp_id)
      WITH SYNONYMS ('deals', 'opportunities'),
    acct AS sales.core.accounts PRIMARY KEY (account_id)
  )
  RELATIONSHIPS (
    opp_to_acct AS opp (account_id) REFERENCES acct
  )
  FACTS (
    opp.amount_usd AS amount_usd
  )
  DIMENSIONS (
    acct.region AS region,
    opp.close_date AS close_date
  )
  METRICS (
    opp.net_new_arr AS SUM(CASE WHEN opp.type = 'New' THEN opp.amount_usd END)
      COMMENT = 'Net new ARR from won new-logo deals'
  )
  COMMENT = 'Governed revenue model for agents';
```

*(Illustrative. Check the `CREATE SEMANTIC VIEW` reference for exact grammar.)*

**Tips**

- Add **verified queries** for the top 20 business questions. Analyst reuses them.
- Use **synonyms** and **comments** generously. They feed the LLM context.
- Keep one semantic view per domain and give each agent one or two of them.

## Cortex Search

```sql
CREATE OR REPLACE CORTEX SEARCH SERVICE legal.docs.contract_search
  ON chunk_text
  ATTRIBUTES region, contract_type
  WAREHOUSE = search_wh
  TARGET_LAG = '1 hour'
  AS (
    SELECT chunk_text, file_url, file_name, region, contract_type
    FROM legal.docs.contract_chunks
  );
```

- Parse and chunk documents first, e.g. with `AI_PARSE_DOCUMENT` and a text splitter.
- Expose **attributes** so the agent can filter (region, date, doc type).
- Return `file_url` or `title` columns so the agent can **cite**.

## Custom tools (UDF / stored procedure)

```sql
CREATE OR REPLACE FUNCTION finance.util.fx_convert(p_amount FLOAT, p_from STRING, p_to STRING)
RETURNS FLOAT
COMMENT = 'Convert an amount between currencies at the latest month-end rate'
AS $$
  p_amount * (SELECT rate FROM finance.ref.fx_month_end
              WHERE from_ccy = p_from AND to_ccy = p_to
              ORDER BY as_of DESC LIMIT 1)
$$;
```

Guidance for action-taking tools:

- Use **stored procedures** for side effects (writes, tickets, emails), and wrap them in validation.
- Use **owner's rights** procedures carefully. They bypass the caller's grants, so they are the place to
  enforce business authorization.
- Return **compact JSON**. Large payloads waste orchestration tokens.
- Write the tool `description` as an API contract: purpose, when to use it, when *not* to use it, units and
  grain.

## AI Functions as building blocks

AI Functions (<span class="status ga">GA</span> Nov 2025) are not agent tools themselves, but they power the
pipelines that feed agents and can be wrapped as custom tools:

| Function | Use |
|---|---|
| `AI_COMPLETE` | General generation over text and images |
| `AI_CLASSIFY` | Classify text or images into user-defined labels |
| `AI_FILTER` | Boolean semantic filtering in `WHERE` / `JOIN` |
| `AI_AGG` / `AI_SUMMARIZE_AGG` | Aggregate insight across rows, not limited by context window |
| `AI_EXTRACT` | Structured field extraction from text or documents |
| `AI_PARSE_DOCUMENT` | OCR and layout parsing of PDFs and docs for RAG |
| `AI_EMBED` / `AI_SIMILARITY` | Embeddings and semantic similarity |
| `AI_TRANSCRIBE` | Audio → text |
