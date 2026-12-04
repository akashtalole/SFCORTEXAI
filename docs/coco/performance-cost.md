# CoCo for performance & cost (finops)

Find expensive queries, right-size warehouses and control AI spend.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Diagnose and optimize slow queries](#coco-query-optimization) | Data engineer, DBA | Snowsight, CLI |
| [Right-size warehouses and schedules](#coco-warehouse-rightsizing) | Platform engineer, FinOps | CLI, Automations |
| [Speed up long-running dbt builds](#coco-dbt-performance) | Analytics engineer | CLI, Cloud agents |
| [Analyze and control AI spend](#coco-ai-spend) | FinOps, Platform owner | Snowsight, Automations |
| [Build cost attribution by team and app](#coco-cost-attribution) | Platform engineer, FinOps | Snowsight, Automations |

## Diagnose and optimize slow queries { #coco-query-optimization }

| | |
|---|---|
| **Personas** | Data engineer, DBA |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in performance skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Why did query 01b2... take 40 minutes? Suggest fixes.

**What CoCo does**

1. Reads the query profile
2. Identifies spilling
3. pruning or exploding joins
4. Proposes rewrites
5. clustering or search optimization
6. Benchmarks the fix

**Controls**

- Test on a clone before applying

**Outcome.** Faster queries and lower credits.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Right-size warehouses and schedules { #coco-warehouse-rightsizing }

| | |
|---|---|
| **Personas** | Platform engineer, FinOps |
| **Surfaces** | CLI, Automations |
| **Skills** | Built-in cost skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Analyze the last 30 days of warehouse usage and recommend size, auto-suspend and multi-cluster settings.

**What CoCo does**

1. Queries ACCOUNT_USAGE metering and queueing
2. Finds idle and over-provisioned warehouses
3. Produces recommendations with estimated savings

**Controls**

- Changes applied via approved PR or ticket

**Outcome.** Typical double-digit percentage compute savings (environment-dependent).

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Speed up long-running dbt builds { #coco-dbt-performance }

| | |
|---|---|
| **Personas** | Analytics engineer |
| **Surfaces** | CLI, Cloud agents |
| **Skills** | Custom dbt optimization skill |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) |

!!! example "Example prompt"
    Our nightly dbt build takes 10 hours. Find the bottlenecks and propose incremental strategies.

**What CoCo does**

1. Parses run artifacts
2. Ranks slow models
3. Proposes incremental or Dynamic Table conversions
4. Tests changes

**Controls**

- Results compared to the full-refresh baseline

**Outcome.** Practitioners report multi-hour runtime reductions (anecdotal).

**Learn & build**

- [Docs: CoCo CLI bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills)

## Analyze and control AI spend { #coco-ai-spend }

| | |
|---|---|
| **Personas** | FinOps, Platform owner |
| **Surfaces** | Snowsight, Automations |
| **Skills** | Built-in cost skills |
| **Products** | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) [`Cortex AI Gateway`](../products/ai-gateway.md) |

!!! example "Example prompt"
    Break down AI credits by user, agent and model for October, and suggest where auto routing or smaller models would save money.

**What CoCo does**

1. Queries agent and AI gateway usage history
2. Attributes cost by tags
3. Identifies expensive patterns
4. Proposes budgets and routing changes

**Controls**

- Budget changes approved by the platform owner

**Outcome.** Owned, explainable AI costs.

**Learn & build**

- [Cortex AI Cost Dashboard](https://www.snowflake.com/en/developers/guides/ai-cost-dashboard/)

## Build cost attribution by team and app { #coco-cost-attribution }

| | |
|---|---|
| **Personas** | Platform engineer, FinOps |
| **Surfaces** | Snowsight, Automations |
| **Skills** | Built-in cost skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Streamlit in Snowflake`](../products/streamlit.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Attribute last month's credits to teams using query tags, warehouses and object tags, and create a showback dashboard.

**What CoCo does**

1. Analyzes tagging coverage
2. Builds attribution views with allocation rules
3. Creates a Streamlit showback app
4. Proposes tagging fixes for untagged spend

**Controls**

- Finance agrees on allocation rules

**Outcome.** Transparent showback and fewer cost surprises.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)
