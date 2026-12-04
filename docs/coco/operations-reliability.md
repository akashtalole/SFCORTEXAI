# CoCo for operations & reliability

Triage failures, monitor data health and automate run-books.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Root-cause failed tasks and pipelines](#coco-task-failure-triage) | Data engineer, On-call | Snowsight, CLI, Cloud agents |
| [Morning data-health digest automation](#coco-data-health-email) | Data platform lead | Automations |
| [Incident timeline and post-mortem drafts](#coco-incident-summary) | On-call, Data platform lead | CLI, Desktop |
| [Turn run-books into skills](#coco-runbook-automation) | Platform engineer | CLI, Desktop |
| [Create freshness SLAs and alerts](#coco-alert-on-sla) | Data engineer | Snowsight, Automations |

## Root-cause failed tasks and pipelines { #coco-task-failure-triage }

| | |
|---|---|
| **Personas** | Data engineer, On-call |
| **Surfaces** | Snowsight, CLI, Cloud agents |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Why did the NIGHTLY_LOAD task fail last night? Fix it if it is safe.

**What CoCo does**

1. Reads the task history and error
2. Checks upstream freshness and schema changes
3. Proposes and tests a fix on a clone
4. Opens a PR

**Controls**

- Production changes via PR only

**Outcome.** Lower MTTR.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

!!! tip "Deep dive"
    See the related [blueprint](../use-cases/self-healing-pipelines.md).

## Morning data-health digest automation { #coco-data-health-email }

| | |
|---|---|
| **Personas** | Data platform lead |
| **Surfaces** | Automations |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Managed MCP Servers`](../products/managed-mcp.md) |

!!! example "Example prompt"
    Every weekday at 7am, check freshness and DQ of executive dashboard tables and email a summary.

**What CoCo does**

1. Scheduled automation runs read-only checks
2. Summarizes issues and impact
3. Sends an email or posts a message via a connected MCP server

**Controls**

- Read-only by default
- MCP servers attached explicitly

**Outcome.** Issues surface before executives see stale dashboards.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Incident timeline and post-mortem drafts { #coco-incident-summary }

| | |
|---|---|
| **Personas** | On-call, Data platform lead |
| **Surfaces** | CLI, Desktop |
| **Skills** | Custom skill |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Build an incident timeline for the 3 June revenue dashboard outage and draft a blameless post-mortem.

**What CoCo does**

1. Collects query
2. task and login history
3. Correlates the events
4. Drafts the timeline and contributing factors

**Controls**

- Reviewed by the incident commander

**Outcome.** Post-mortems in hours instead of days.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)

## Turn run-books into skills { #coco-runbook-automation }

| | |
|---|---|
| **Personas** | Platform engineer |
| **Surfaces** | CLI, Desktop |
| **Skills** | Custom skill / plugin |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex AI Guardrails`](../products/guardrails.md) |

!!! example "Example prompt"
    Package our 'backfill a date range' run-book as a skill with guardrails.

**What CoCo does**

1. Converts the run-book into a skill
2. Adds parameter validation and dry-run
3. Shares it as a plugin

**Controls**

- Max backfill window
- Dry-run first

**Outcome.** Consistent operations across the team.

**Learn & build**

- [Docs: CoCo CLI plugins](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code-plugins)

## Create freshness SLAs and alerts { #coco-alert-on-sla }

| | |
|---|---|
| **Personas** | Data engineer |
| **Surfaces** | Snowsight, Automations |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Every gold table must be fresher than 2 hours on business days. Set that up with alerts to the owning team.

**What CoCo does**

1. Discovers gold tables and owners from tags
2. Creates data metric functions for freshness
3. Creates alerts routed to each owner channel
4. Builds an SLA report

**Controls**

- Owner tags required

**Outcome.** SLA breaches detected before stakeholders notice.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)
