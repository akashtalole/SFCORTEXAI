# Pattern: Predictive ML + GenAI

**Use when** you need **predictions** (risk, demand, failure, churn) *and* want people to understand and act
on them. ML provides the numbers, and GenAI provides explanation, context and action.

## Architecture

```mermaid
flowchart LR
  subgraph STO["③ Store & transform"]
    t1["Feature Store<br/>Dynamic Table refresh"]
    t2["Labels / history"]
  end
  subgraph ML["④ Snowflake ML"]
    m1["Train: Snowpark ML · Notebooks · ML Jobs"]
    m2["Model Registry"]
    m3["Batch / SPCS inference"]
    m4["ML functions<br/>FORECAST · ANOMALY_DETECTION"]
  end
  subgraph GEN["④ Cortex AI"]
    g1["Semantic view over predictions"]
    g2["Cortex Search over procedures / playbooks"]
    g3["Cortex Agent<br/>explain · what-if · recommend"]
  end
  subgraph SRV["⑤ Serve"]
    v1["CoWork · apps"]
    v2["Actions via SP / MCP"]
  end
  STO --> ML --> GEN --> SRV
  style ML fill:#e8eaf6,stroke:#7986cb
  style GEN fill:#ede7f6,stroke:#9575cd
```

## Build sketch

```sql
-- Forecast with the built-in ML function
CREATE OR REPLACE SNOWFLAKE.ML.FORECAST retail.ml.demand_fc(
  INPUT_DATA => TABLE(retail.ml.daily_sales_by_sku),
  SERIES_COLNAME => 'sku', TIMESTAMP_COLNAME => 'day', TARGET_COLNAME => 'units');

CREATE OR REPLACE TABLE retail.ml.demand_forecast AS
SELECT * FROM TABLE(retail.ml.demand_fc!FORECAST(FORECASTING_PERIODS => 28));
```

Then build a semantic view over forecast vs actuals and expose it to a **planner agent**, together with a
search tool over promotion calendars and a code tool for what-if simulation.

## Design notes

- Keep **predictions as governed tables**. The agent reads them and never re-implements the model in a prompt.
- Agents explain with **evidence**: feature contributions, recent anomalies, cited playbooks.
- Close the loop: capture user overrides as labels for retraining.

## Quickstarts

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)
- [AI-Powered Predictive Maintenance on Snowflake](https://www.snowflake.com/en/developers/guides/predictive-maintenance-with-snowflake-cortex/)
- [Build Real-Time Product Recommendations for Retail](https://www.snowflake.com/en/developers/guides/retail-realtime-recommendations/)
- [AI-Powered Predictive Grid Maintenance](https://www.snowflake.com/en/developers/guides/ai-powered-predictive-grid-maintenance/)
