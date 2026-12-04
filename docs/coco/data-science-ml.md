# CoCo for data science & ml

EDA, feature engineering, training, registry and deployment, end to end in Snowflake.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Exploratory data analysis in notebooks](#coco-eda) | Data scientist | Snowsight, CLI |
| [Train, register and deploy a model to SPCS](#coco-train-register-deploy) | Data scientist, ML engineer | CLI |
| [Forecasting and anomaly detection with ML functions](#coco-forecasting) | Analyst, Data scientist | Snowsight |
| [Productionize features in the Feature Store](#coco-feature-store) | ML engineer | CLI |
| [Set up model monitoring and drift alerts](#coco-ml-monitoring) | Data scientist, ML engineer | CLI, Snowsight |

## Exploratory data analysis in notebooks { #coco-eda }

| | |
|---|---|
| **Personas** | Data scientist |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in ML skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Snowflake ML`](../products/snowflake-ml.md) |

!!! example "Example prompt"
    Do EDA on TRANSACTIONS: distributions, missingness, leakage risks and candidate features for LTV.

**What CoCo does**

1. Profiles the data
2. Produces charts and summaries
3. Flags leakage and data issues

**Controls**

- Runs on sampled data by default

**Outcome.** EDA in minutes, not days.

**Learn & build**

- [Getting Started with CoCo CLI for Data Science & ML](https://www.snowflake.com/en/developers/guides/getting-started-with-coco-cli-for-data-science-ml/)

## Train, register and deploy a model to SPCS { #coco-train-register-deploy }

| | |
|---|---|
| **Personas** | Data scientist, ML engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in ML skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Snowpark Container Services`](../products/spcs.md) [`AI Observability & Evals`](../products/ai-observability.md) |

!!! example "Example prompt"
    Train an LTV model, log it to the Model Registry and deploy a real-time endpoint on SPCS.

**What CoCo does**

1. Feature engineering
2. Training and evaluation
3. Registry logging with metrics
4. SPCS service deployment and test call

**Controls**

- Model card and metrics stored in the registry

**Outcome.** End-to-end ML without leaving Snowflake.

**Learn & build**

- [Getting Started with CoCo CLI for Data Science & ML](https://www.snowflake.com/en/developers/guides/getting-started-with-coco-cli-for-data-science-ml/)

## Forecasting and anomaly detection with ML functions { #coco-forecasting }

| | |
|---|---|
| **Personas** | Analyst, Data scientist |
| **Surfaces** | Snowsight |
| **Skills** | Built-in ML skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Snowflake ML`](../products/snowflake-ml.md) |

!!! example "Example prompt"
    Forecast weekly demand per SKU for 12 weeks and flag anomalies in the last month.

**What CoCo does**

1. Prepares series data
2. Creates FORECAST and ANOMALY_DETECTION models
3. Writes results tables and charts

**Controls**

- Backtest error reported

**Outcome.** Baseline forecasts without custom ML code.

**Learn & build**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Productionize features in the Feature Store { #coco-feature-store }

| | |
|---|---|
| **Personas** | ML engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in ML skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Dynamic Tables`](../products/dynamic-tables.md) |

!!! example "Example prompt"
    Move the churn notebook features into Feature Store entities and feature views with daily refresh.

**What CoCo does**

1. Extracts feature logic
2. Creates entities and feature views
3. Backfills and validates point-in-time correctness

**Controls**

- Point-in-time tests

**Outcome.** Reusable, consistent features.

**Learn & build**

- [Getting Started with CoCo CLI for Data Science & ML](https://www.snowflake.com/en/developers/guides/getting-started-with-coco-cli-for-data-science-ml/)

## Set up model monitoring and drift alerts { #coco-ml-monitoring }

| | |
|---|---|
| **Personas** | Data scientist, ML engineer |
| **Surfaces** | CLI, Snowsight |
| **Skills** | Built-in ML skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Snowflake ML`](../products/snowflake-ml.md) [`AI Observability & Evals`](../products/ai-observability.md) |

!!! example "Example prompt"
    Add monitoring for the churn model in the registry: drift, performance on labelled data, and a weekly alert.

**What CoCo does**

1. Creates model monitors on inference logs
2. Defines baselines and drift metrics
3. Schedules performance computation when labels arrive
4. Adds alerts and a dashboard

**Controls**

- Owners for each alert
- Retraining stays a human decision

**Outcome.** Model decay caught before business impact.

**Learn & build**

- [Getting Started with CoCo CLI for Data Science & ML](https://www.snowflake.com/en/developers/guides/getting-started-with-coco-cli-for-data-science-ml/)
