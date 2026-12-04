# CoCo for data engineering

Build, test and maintain ingestion and transformation pipelines from natural-language intent.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Build an ingestion pipeline from a source description](#coco-ingest-pipeline) | Data engineer | Snowsight, CLI |
| [Configure Openflow CDC from an operational database](#coco-openflow-connector) | Data engineer | Snowsight, CLI |
| [Convert task-and-stream pipelines to Dynamic Tables](#coco-dynamic-tables) | Data engineer | CLI, Desktop |
| [Generate dbt models, tests and docs](#coco-dbt-models) | Analytics engineer, Data engineer | CLI, Desktop, Cloud agents |
| [Orchestrate dbt with Airflow Cosmos (Core or Fusion)](#coco-dbt-orchestration) | Data engineer, Platform engineer | CLI |
| [Set up Iceberg tables and catalog integration](#coco-iceberg-lakehouse) | Data engineer, Architect | CLI, Snowsight |
| [Add data-quality checks and data metric functions](#coco-data-quality) | Data engineer, Data steward | Snowsight, CLI |
| [Troubleshoot an Openflow connector](#coco-openflow-troubleshoot) | Data engineer | Snowsight, CLI |
| [Build a Snowpipe Streaming pipeline](#coco-streaming-pipeline) | Data engineer | CLI |

## Build an ingestion pipeline from a source description { #coco-ingest-pipeline }

| | |
|---|---|
| **Personas** | Data engineer |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) |

!!! example "Example prompt"
    Ingest the orders CSVs landing in s3://acme-raw/orders/ every hour into RAW.ORDERS, dedupe on order_id, and alert me if a file fails.

**What CoCo does**

1. Inspects the stage and infers the schema
2. Creates the file format and external stage
3. Creates a Snowpipe or COPY task with error handling
4. Adds a dedupe Dynamic Table
5. Creates an alert on load errors

**Controls**

- Review generated DDL before execution
- Run in a DEV database first

**Outcome.** Hours of boilerplate reduced to minutes, with consistent error handling.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)
- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)

## Configure Openflow CDC from an operational database { #coco-openflow-connector }

| | |
|---|---|
| **Personas** | Data engineer |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Openflow`](../products/openflow.md) |

!!! example "Example prompt"
    Set up Openflow CDC from our Postgres orders DB into RAW_PG with soft deletes.

**What CoCo does**

1. Checks the network rules and secrets needed
2. Generates Openflow connector configuration
3. Creates target schemas and roles
4. Validates the first sync row counts

**Controls**

- Secrets via Snowflake secrets only
- Least-privilege service role

**Outcome.** Repeatable CDC setup without hand-written connector configs.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Convert task-and-stream pipelines to Dynamic Tables { #coco-dynamic-tables }

| | |
|---|---|
| **Personas** | Data engineer |
| **Surfaces** | CLI, Desktop |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Dynamic Tables`](../products/dynamic-tables.md) |

!!! example "Example prompt"
    Refactor the STG→MART task graph in schema SALES into Dynamic Tables with a 15-minute target lag.

**What CoCo does**

1. Reads the task DAG and stream definitions
2. Proposes equivalent Dynamic Table SQL
3. Flags non-incremental constructs
4. Generates a cut-over and rollback plan

**Controls**

- Compare row counts and checksums before cut-over

**Outcome.** Simpler declarative pipelines and less orchestration code.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)

## Generate dbt models, tests and docs { #coco-dbt-models }

| | |
|---|---|
| **Personas** | Analytics engineer, Data engineer |
| **Surfaces** | CLI, Desktop, Cloud agents |
| **Skills** | `dbt-projects-on-snowflake` |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) |

!!! example "Example prompt"
    Create staging and mart models for the new SUBSCRIPTIONS source with not_null/unique tests and column docs.

**What CoCo does**

1. Profiles the source tables
2. Scaffolds staging and mart models following project conventions
3. Adds schema tests and documentation
4. Runs dbt build in DEV and fixes failures

**Controls**

- Changes delivered as a Git branch or PR

**Outcome.** New sources modelled in hours with tests from day one.

**Learn & build**

- [Docs: CoCo CLI bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills)
- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)

## Orchestrate dbt with Airflow Cosmos (Core or Fusion) { #coco-dbt-orchestration }

| | |
|---|---|
| **Personas** | Data engineer, Platform engineer |
| **Surfaces** | CLI |
| **Skills** | `cosmos-dbt-fusion` and related Cosmos skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) |

!!! example "Example prompt"
    Create an Airflow DAG using Cosmos to run our dbt project on the TRANSFORM_WH warehouse with the Fusion engine.

**What CoCo does**

1. Reads the dbt project and profiles
2. Generates the Cosmos DAG
3. Configures the warehouse and connection
4. Adds retries and SLAs

**Controls**

- Review the DAG in a non-prod Airflow

**Outcome.** Faster, standardized dbt orchestration.

**Learn & build**

- [Docs: CoCo CLI bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills)

## Set up Iceberg tables and catalog integration { #coco-iceberg-lakehouse }

| | |
|---|---|
| **Personas** | Data engineer, Architect |
| **Surfaces** | CLI, Snowsight |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Iceberg Tables`](../products/iceberg.md) |

!!! example "Example prompt"
    Create Snowflake-managed Iceberg tables for the EVENTS domain on our S3 external volume and expose them to Spark via the catalog.

**What CoCo does**

1. Creates the external volume and catalog integration
2. Generates Iceberg DDL
3. Explains catalog sync settings for external engines

**Controls**

- Storage IAM reviewed by the cloud team

**Outcome.** Interoperable open-format tables with less trial and error.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Add data-quality checks and data metric functions { #coco-data-quality }

| | |
|---|---|
| **Personas** | Data engineer, Data steward |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Add freshness, null-rate and duplicate checks to all MART tables and notify #data-alerts on failure.

**What CoCo does**

1. Inventories mart tables
2. Attaches data metric functions with thresholds
3. Creates alerts and notifications
4. Summarizes coverage

**Controls**

- Thresholds reviewed with data owners

**Outcome.** Broad DQ coverage in one session.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Troubleshoot an Openflow connector { #coco-openflow-troubleshoot }

| | |
|---|---|
| **Personas** | Data engineer |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in Openflow skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Openflow`](../products/openflow.md) |

!!! example "Example prompt"
    Why is the Postgres CDC connector lagging 2 hours behind since yesterday?

**What CoCo does**

1. Reads connector status and event logs
2. Checks source replication slots and throughput
3. Identifies the bottleneck (e.g. a large transaction)
4. Recommends configuration changes

**Controls**

- Changes applied by the owner role only

**Outcome.** Faster recovery without deep connector expertise.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Build a Snowpipe Streaming pipeline { #coco-streaming-pipeline }

| | |
|---|---|
| **Personas** | Data engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Dynamic Tables`](../products/dynamic-tables.md) |

!!! example "Example prompt"
    Create a Snowpipe Streaming ingest for our Kafka clickstream topic, with a 1-minute Dynamic Table sessionization.

**What CoCo does**

1. Generates the streaming client or connector config
2. Creates target tables and channels
3. Builds sessionization Dynamic Tables
4. Adds freshness monitoring

**Controls**

- Secrets via a secret manager
- Load-test in DEV

**Outcome.** Real-time pipeline scaffolded with best practices.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)
