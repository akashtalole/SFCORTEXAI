# CoCo for analytics engineering & semantics

Author semantic views, metrics and verified queries that make text-to-SQL trustworthy.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Author a semantic view from existing marts](#coco-semantic-view) | Analytics engineer | Snowsight, CLI |
| [Mine query history to suggest verified queries](#coco-verified-queries) | Analytics engineer | CLI, Automations |
| [Reconcile metric definitions across BI, dbt and semantic views](#coco-metric-consistency) | Analytics engineer, Data governance | CLI, Desktop |
| [Tune a semantic view from Cortex Analyst failures](#coco-semantic-view-tuning) | Analytics engineer | Snowsight, CLI |

## Author a semantic view from existing marts { #coco-semantic-view }

| | |
|---|---|
| **Personas** | Analytics engineer |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in semantic-view and agent skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

!!! example "Example prompt"
    Create a semantic view for revenue analytics over MART.ORDERS and MART.CUSTOMERS with ARR, NRR and churn metrics.

**What CoCo does**

1. Profiles the tables and relationships
2. Drafts dimensions
3. facts
4. metrics and synonyms
5. Adds verified queries for top questions
6. Tests with Cortex Analyst

**Controls**

- Metric definitions approved by the data owner

**Outcome.** Accurate text-to-SQL foundations without hand-writing YAML.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)
- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

## Mine query history to suggest verified queries { #coco-verified-queries }

| | |
|---|---|
| **Personas** | Analytics engineer |
| **Surfaces** | CLI, Automations |
| **Skills** | Custom skill |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

!!! example "Example prompt"
    From the last 90 days of BI query history, propose the 25 most common business questions as verified queries for SV_SALES.

**What CoCo does**

1. Clusters frequent queries
2. Translates them into NL questions plus SQL
3. Validates them against the semantic view

**Controls**

- Owner approves each verified query

**Outcome.** Higher Analyst accuracy on real questions.

**Learn & build**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

## Reconcile metric definitions across BI, dbt and semantic views { #coco-metric-consistency }

| | |
|---|---|
| **Personas** | Analytics engineer, Data governance |
| **Surfaces** | CLI, Desktop |
| **Skills** | Custom skill |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) |

!!! example "Example prompt"
    Find every definition of 'active customer' across dbt models, semantic views and BI extracts and report the differences.

**What CoCo does**

1. Searches code and object definitions
2. Diffs the logic
3. Proposes a canonical definition and refactor plan

**Controls**

- Decision recorded in a metrics catalog

**Outcome.** One version of the truth for key metrics.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Tune a semantic view from Cortex Analyst failures { #coco-semantic-view-tuning }

| | |
|---|---|
| **Personas** | Analytics engineer |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in semantic-view skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Observability & Evals`](../products/ai-observability.md) |

!!! example "Example prompt"
    Look at last week's Cortex Analyst questions that failed or got thumbs-down and fix the semantic view.

**What CoCo does**

1. Pulls the Analyst request history and feedback
2. Clusters failure reasons
3. Adds synonyms, descriptions and verified queries
4. Re-runs failed questions to confirm

**Controls**

- Changes through a PR
- Eval set must not regress

**Outcome.** Steady accuracy gains driven by real usage.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)
