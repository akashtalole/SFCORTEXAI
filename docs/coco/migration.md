# CoCo for migration & modernization

Assess, convert and validate legacy warehouses, ETL and stored procedures.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Assess a legacy warehouse for migration](#coco-migration-assessment) | Migration architect | CLI, Desktop |
| [Convert legacy SQL and stored procedures](#coco-sql-conversion) | Migration engineer | CLI, Desktop |
| [Modernize legacy ETL (e.g. Informatica) to dbt](#coco-etl-to-dbt) | Migration engineer, Analytics engineer | CLI, Agent SDK |
| [Validate migrated data and reports](#coco-migration-validation) | Migration engineer, QA | CLI, Cloud agents |
| [Migrate Spark / PySpark jobs to Snowpark](#coco-spark-to-snowpark) | Data engineer | CLI, Desktop |
| [Migrate BI semantic layers to semantic views](#coco-bi-migration) | Analytics engineer | CLI |

## Assess a legacy warehouse for migration { #coco-migration-assessment }

| | |
|---|---|
| **Personas** | Migration architect |
| **Surfaces** | CLI, Desktop |
| **Skills** | `migration-guide` |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Assess our Teradata export: inventory objects, complexity, and propose migration waves.

**What CoCo does**

1. Runs SnowConvert assessment through the migration-guide workflow
2. Classifies objects by conversion complexity
3. Proposes waves and effort
4. Lists manual-review hotspots

**Controls**

- Assessment artifacts stored in Git

**Outcome.** A defensible migration plan in days instead of weeks.

**Learn & build**

- [Docs: CoCo CLI bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills)

## Convert legacy SQL and stored procedures { #coco-sql-conversion }

| | |
|---|---|
| **Personas** | Migration engineer |
| **Surfaces** | CLI, Desktop |
| **Skills** | `migration-guide` |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Convert these Oracle PL/SQL packages to Snowflake Scripting and fix SnowConvert EWIs.

**What CoCo does**

1. Runs schema and code conversion via SnowConvert
2. Resolves conversion warnings with context
3. Generates unit tests per procedure
4. Executes tests on sample data

**Controls**

- Human review of every converted procedure
- Side-by-side result validation

**Outcome.** Fewer manual rewrites and consistent conversion quality.

**Learn & build**

- [Docs: CoCo CLI bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills)

## Modernize legacy ETL (e.g. Informatica) to dbt { #coco-etl-to-dbt }

| | |
|---|---|
| **Personas** | Migration engineer, Analytics engineer |
| **Surfaces** | CLI, Agent SDK |
| **Skills** | Custom skill harvested from your conversion patterns |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) |

!!! example "Example prompt"
    Convert the Informatica mapping m_load_customers.xml into a dbt model following our style guide.

**What CoCo does**

1. Parses the mapping metadata
2. Maps transformations to SQL and dbt constructs
3. Generates models and tests
4. Batch-converts via the Agent SDK

**Controls**

- Golden-output comparison per mapping

**Outcome.** Partners report large reductions in conversion time with custom skills (anecdotal).

**Learn & build**

- [Automating Cortex Code (CoCo) with the Python Agent SDK](https://www.snowflake.com/en/developers/guides/automating-cortex-code-with-agent-sdk/)
- [Docs: CoCo CLI bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills)

## Validate migrated data and reports { #coco-migration-validation }

| | |
|---|---|
| **Personas** | Migration engineer, QA |
| **Surfaces** | CLI, Cloud agents |
| **Skills** | `migration-guide` |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Compare row counts, sums and sample hashes between SOURCE_MIRROR and the migrated MART for all wave-2 tables.

**What CoCo does**

1. Generates reconciliation queries
2. Runs them and tabulates diffs
3. Investigates mismatches and proposes fixes

**Controls**

- Sign-off report per wave

**Outcome.** Faster cut-over with evidence.

**Learn & build**

- [Docs: CoCo CLI bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills)

## Migrate Spark / PySpark jobs to Snowpark { #coco-spark-to-snowpark }

| | |
|---|---|
| **Personas** | Data engineer |
| **Surfaces** | CLI, Desktop |
| **Skills** | `migration-guide`, Built-in Snowpark skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) |

!!! example "Example prompt"
    Convert the PySpark jobs in ./jobs to Snowpark Python, keep the same outputs, and add tests comparing row counts and checksums.

**What CoCo does**

1. Inventories jobs and dependencies
2. Maps DataFrame APIs to Snowpark equivalents
3. Rewrites UDFs and flags unsupported APIs
4. Generates comparison tests
5. Opens a PR with a migration report

**Controls**

- Run against DEV clones
- Compare outputs before cutover

**Outcome.** Weeks of manual conversion reduced to reviewed PRs.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)

## Migrate BI semantic layers to semantic views { #coco-bi-migration }

| | |
|---|---|
| **Personas** | Analytics engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in semantic-view skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

!!! example "Example prompt"
    Convert our LookML explores for sales into Snowflake semantic views with the same measures and joins.

**What CoCo does**

1. Parses the BI model definitions
2. Generates semantic views with synonyms
3. Creates verified queries from popular dashboards
4. Diffs metric results against the BI tool

**Controls**

- Metric owners sign off each view

**Outcome.** Reuses existing BI logic for Cortex Analyst and agents.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)
