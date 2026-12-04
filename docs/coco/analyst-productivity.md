# CoCo for analyst & business productivity

Ad-hoc SQL, notebooks, charts and scheduled insight delivery for analysts.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Natural-language to SQL in Workspaces](#coco-adhoc-sql) | Analyst | Snowsight |
| [Build an analysis notebook with charts](#coco-notebook-analysis) | Analyst, Data scientist | Snowsight |
| [Scheduled KPI insight reports](#coco-scheduled-insights) | Analyst, Business lead | Automations |
| [Turn a spreadsheet model into governed tables](#coco-spreadsheet-to-model) | Analyst, Finance analyst | Snowsight, Desktop |
| [Weekly executive KPI briefing](#coco-exec-briefing) | Business analyst | Automations, Snowsight |

## Natural-language to SQL in Workspaces { #coco-adhoc-sql }

| | |
|---|---|
| **Personas** | Analyst |
| **Surfaces** | Snowsight |
| **Skills** | Built-in SQL skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Top 10 customers by revenue growth this quarter vs last, excluding internal accounts.

**What CoCo does**

1. Finds the relevant tables
2. Writes and runs SQL
3. Explains the logic and caveats

**Controls**

- Runs as the analyst's role

**Outcome.** Faster analysis with explainable SQL.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Build an analysis notebook with charts { #coco-notebook-analysis }

| | |
|---|---|
| **Personas** | Analyst, Data scientist |
| **Surfaces** | Snowsight |
| **Skills** | Built-in notebook skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Create a notebook analyzing cohort retention by acquisition channel with charts.

**What CoCo does**

1. Creates notebook cells
2. Runs the queries
3. Adds visualizations and narrative

**Controls**

- Shared via role-based access

**Outcome.** Reproducible analyses.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Scheduled KPI insight reports { #coco-scheduled-insights }

| | |
|---|---|
| **Personas** | Analyst, Business lead |
| **Surfaces** | Automations |
| **Skills** | Built-in SQL skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Every Monday, summarize last week's KPIs vs target with the three biggest movers and email the team.

**What CoCo does**

1. Runs the KPI queries
2. Computes variances
3. Writes the narrative
4. Delivers via email

**Controls**

- Read-only automation

**Outcome.** Proactive insights without manual reporting.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Turn a spreadsheet model into governed tables { #coco-spreadsheet-to-model }

| | |
|---|---|
| **Personas** | Analyst, Finance analyst |
| **Surfaces** | Snowsight, Desktop |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Load this pricing spreadsheet, normalize it into tables, and create a view the BI team can use.

**What CoCo does**

1. Uploads and parses the file
2. Designs a normalized schema
3. Creates tables and views
4. Documents them

**Controls**

- Data owner sign-off

**Outcome.** Shadow spreadsheets become governed data.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Weekly executive KPI briefing { #coco-exec-briefing }

| | |
|---|---|
| **Personas** | Business analyst |
| **Surfaces** | Automations, Snowsight |
| **Skills** | Built-in analytics skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

!!! example "Example prompt"
    Every Monday at 7am, summarize the business KPIs vs plan with 3 notable drivers and email the leadership list.

**What CoCo does**

1. Queries semantic views for KPIs
2. Detects notable changes and drivers
3. Writes a narrative with a chart
4. Emails recipients via a notification integration

**Controls**

- Read-only role
- Recipient list reviewed

**Outcome.** Consistent leadership briefings without manual prep.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)
