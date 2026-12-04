# Pattern: Conversational analytics (text-to-SQL)

**Use when** business users ask ad-hoc quantitative questions ("revenue by region last quarter vs plan")
over governed structured data.

## Architecture

```mermaid
flowchart LR
  subgraph STO["③ Store & transform"]
    t1["Curated marts<br/>dbt / Dynamic Tables"]
    t2["Masking & row access policies"]
  end
  subgraph AI["④ Cortex AI"]
    a1["Semantic View<br/>dimensions · metrics · synonyms<br/>verified queries"]
    a2["Cortex Analyst<br/>NL → SQL"]
    a3["Cortex Agent<br/>(optional: + search, charts)"]
  end
  subgraph SRV["⑤ Serve"]
    v1["CoWork"]
    v2["Streamlit / BI"]
    v3["REST / MCP"]
  end
  subgraph CON["⑥ Consume"]
    c1["Business users"]
  end
  STO --> AI --> SRV --> CON
  a1 --> a2 --> a3
  style AI fill:#ede7f6,stroke:#9575cd
```

## Build sketch

```sql
CREATE OR REPLACE SEMANTIC VIEW sales.semantic.sv_sales
  TABLES (
    o AS sales.mart.orders PRIMARY KEY (order_id) WITH SYNONYMS ('sales', 'transactions'),
    c AS sales.mart.customers PRIMARY KEY (customer_id)
  )
  RELATIONSHIPS (o (customer_id) REFERENCES c)
  DIMENSIONS (c.region AS region, o.order_date AS order_date, c.segment AS segment)
  METRICS (
    o.revenue AS SUM(o.net_amount) COMMENT = 'Net revenue in USD after discounts',
    o.orders  AS COUNT(o.order_id)
  )
  COMMENT = 'Sales semantic model for Cortex Analyst';
```

Add **verified queries** for the top business questions (through the semantic view's verified-query
support or Snowsight), then expose the view through Cortex Analyst or a `cortex_analyst_text_to_sql` agent
tool.

## Design choices

| Choice | Recommendation |
|---|---|
| Scope | One semantic view per domain, 5–15 tables. Split large domains |
| Naming | Business names, synonyms, comments on every metric. Define the grain explicitly |
| Verified queries | Start with the top 20 questions. Add more from failed production questions weekly |
| Security | Agents run as the caller, so masking and row policies apply to generated SQL |
| Compute | Dedicated XS–S warehouse with auto-suspend for generated SQL |
| Evaluation | Compare **result sets**, not SQL text, against golden answers |

## Pitfalls

- Pointing Analyst at raw, un-modelled tables leads to wrong joins and ambiguous metrics.
- Metrics defined differently in BI and in the semantic view lead to conflicting numbers. Have one source
  of truth.
- Fan-out joins inflate sums. Model relationships and grain carefully.

## Quickstarts

- [Getting Started with Cortex Analyst](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)
- [Multi-Domain Operations Agent with Semantic Views](https://www.snowflake.com/en/developers/blog/operations-intelligence-agent-semantic-views/)
- [Zero to Snowflake (Cortex Analyst module)](https://www.snowflake.com/en/developers/guides/zero-to-snowflake/)
