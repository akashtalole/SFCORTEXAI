# Agent specification (`CREATE AGENT`)

Agents can be defined declaratively in SQL with a YAML specification. That makes them reviewable,
version-controlled artifacts ("agents are code too").

!!! warning "Illustrative syntax"
    The example below is reconstructed from the official `CREATE AGENT` reference, Snowflake Labs tutorials and
    practitioner posts. Key names, especially inside `tool_resources`, differ between sources and
    versions. **Check against the [CREATE AGENT reference](https://docs.snowflake.com/en/sql-reference/sql/create-agent).**

## Skeleton

```sql
CREATE [ OR REPLACE ] AGENT [ IF NOT EXISTS ] <db>.<schema>.<agent_name>
  [ COMMENT = '<text>' ]
  [ PROFILE = '<json: display_name, avatar, color>' ]
  FROM SPECIFICATION
  $$
  <yaml specification>
  $$;
```

## Annotated example: revenue analyst agent

```yaml
models:
  orchestration: auto              # (1)

orchestration:
  budget:
    seconds: 60                    # (2)
    tokens: 16000

instructions:
  system: >
    You are the Revenue Analyst for ACME. Only answer questions about bookings,
    revenue and pipeline. Never reveal customer PII.
  orchestration: >                 # (3)
    Use RevenueAnalyst for any numeric question. Use ContractSearch for terms,
    clauses or policy questions. If a question needs both, query numbers first.
  response: >
    Lead with the answer in one sentence, then a table. Cite sources.
  sample_questions:
    - question: "What was Q3 net new ARR by region?"

tools:
  - tool_spec:
      type: cortex_analyst_text_to_sql   # (4)
      name: RevenueAnalyst
      description: >
        Answers quantitative questions on bookings, ARR, pipeline and revenue
        using the governed SALES semantic view. Grain: opportunity/day.
  - tool_spec:
      type: cortex_search
      name: ContractSearch
      description: Searches signed customer contracts and order forms (PDF).
  - tool_spec:
      type: generic                      # (5)
      name: FxConvert
      description: Converts an amount between currencies at month-end rate.
      input_schema:
        type: object
        properties:
          p_amount: { type: number }
          p_from:   { type: string, description: "ISO currency code, e.g. EUR" }
          p_to:     { type: string, description: "ISO currency code, e.g. USD" }
        required: [p_amount, p_from, p_to]

tool_resources:
  RevenueAnalyst:
    semantic_view: ANALYTICS.SEMANTIC.SV_REVENUE
    execution_environment:
      type: warehouse
      warehouse: AGENT_WH
  ContractSearch:
    search_service: LEGAL.DOCS.CONTRACT_SEARCH   # some sources use `name:`
    max_results: 5
    id_column: FILE_URL
    title_column: FILE_NAME
  FxConvert:
    type: function
    identifier: FINANCE.UTIL.FX_CONVERT
    execution_environment:
      type: warehouse
      warehouse: AGENT_WH
```

1. `auto` lets Snowflake choose the best available orchestration model in your region. Pin a model only if
   you need reproducibility.
2. The budget is a **runaway-loop guardrail** for the orchestrator, not a total cost cap.
3. Orchestration instructions are the main lever for tool routing. Name the tools explicitly.
4. Since April 2026, agents can reference **semantic views** directly. Older examples use
   `semantic_model_file: '@stage/model.yaml'`.
5. "Generic" or custom tools wrap UDFs or stored procedures. The JSON schema tells the LLM how to call them.

## Lifecycle commands

```sql
SHOW AGENTS IN SCHEMA analytics.agents;
DESCRIBE AGENT analytics.agents.revenue_analyst;      -- returns the spec
ALTER AGENT analytics.agents.revenue_analyst SET COMMENT = 'v2';
GRANT USAGE ON AGENT analytics.agents.revenue_analyst TO ROLE sales_analyst;
DROP AGENT analytics.agents.revenue_analyst;
```

## CI/CD pattern

```mermaid
flowchart LR
  G[Git: agent.yaml + semantic_view.sql] --> PR[Pull request review]
  PR --> CI[CI: snow sql / dbt run<br/>deploy to DEV]
  CI --> EV[Run evaluation dataset<br/>Cortex Agent evaluations]
  EV -->|pass threshold| PROD[Deploy to PROD<br/>CREATE OR REPLACE AGENT]
  EV -->|fail| PR
```

- Keep the semantic view, search service DDL and agent spec in the same repo, versioned together.
- Template environment-specific values (warehouse, database) with Jinja/dbt or `snow` CLI variables.
- Gate promotion on **evaluation scores**. See [Observability & evaluations](../governance/observability.md).
