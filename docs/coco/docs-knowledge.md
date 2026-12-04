# CoCo for documentation & knowledge

Generate and keep current the documentation, lineage explanations and onboarding material.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Generate documentation for schemas and pipelines](#coco-auto-docs) | Data engineer, Data steward | CLI, Automations |
| [Explain lineage and impact of a change](#coco-lineage-explain) | Analytics engineer, Analyst | Snowsight, CLI |
| [New-joiner onboarding tour of the data platform](#coco-onboarding-guide) | New engineer | Snowsight, CLI |

## Generate documentation for schemas and pipelines { #coco-auto-docs }

| | |
|---|---|
| **Personas** | Data engineer, Data steward |
| **Surfaces** | CLI, Automations |
| **Skills** | Custom skill |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Document every table in MART with descriptions, grain, owners and lineage, and write the comments back.

**What CoCo does**

1. Profiles the tables
2. Infers descriptions from code and data
3. Writes COMMENTs and a markdown catalog

**Controls**

- Owner review for critical tables

**Outcome.** A useful catalog that also improves agent accuracy.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Explain lineage and impact of a change { #coco-lineage-explain }

| | |
|---|---|
| **Personas** | Analytics engineer, Analyst |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in governance skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    If I drop column DISCOUNT_CODE from STG_ORDERS, what breaks downstream?

**What CoCo does**

1. Traverses lineage
2. Lists affected models
3. dashboards and agents
4. Suggests a safe deprecation path

**Controls**

- Read-only

**Outcome.** Safer changes.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## New-joiner onboarding tour of the data platform { #coco-onboarding-guide }

| | |
|---|---|
| **Personas** | New engineer |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Custom skill |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Give me a tour of our data platform: key domains, pipelines, conventions and where to start.

**What CoCo does**

1. Summarizes databases and owners
2. Explains conventions from the repo
3. Suggests starter tasks

**Controls**

- Respects the user's role visibility

**Outcome.** Faster ramp-up.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)
