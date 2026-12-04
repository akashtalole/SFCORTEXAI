# CoCo for governance & security

Classify data, author policies, audit access and harden accounts.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Classify sensitive data and apply masking policies](#coco-classify-mask) | Data steward, Security engineer | Snowsight, CLI |
| [Audit roles, grants and least privilege](#coco-rbac-audit) | Security engineer | CLI, Automations |
| [Implement row-level security for multi-tenant data](#coco-row-access) | Data engineer, Security engineer | CLI |
| [Account security posture review](#coco-security-posture) | Security engineer | CLI, Automations |
| [Enable AI guardrails and gateway policies](#coco-guardrails-setup) | Platform owner | CLI |

## Classify sensitive data and apply masking policies { #coco-classify-mask }

| | |
|---|---|
| **Personas** | Data steward, Security engineer |
| **Surfaces** | Snowsight, CLI |
| **Skills** | Built-in governance skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Classify PII in the CUSTOMER database, tag it, and apply role-based masking for analysts.

**What CoCo does**

1. Runs classification
2. Reviews tags
3. Generates tag-based masking policies
4. Tests as different roles

**Controls**

- Steward approves tags before policies

**Outcome.** Consistent PII protection across schemas.

**Learn & build**

- [Getting Started with Horizon Data Governance](https://github.com/Snowflake-Labs/sfguide-getting-started-with-horizon-data-governance-in-snowflake)

## Audit roles, grants and least privilege { #coco-rbac-audit }

| | |
|---|---|
| **Personas** | Security engineer |
| **Surfaces** | CLI, Automations |
| **Skills** | Built-in governance skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Find users with ACCOUNTADMIN, unused roles, and grants that violate least privilege. Draft a remediation script.

**What CoCo does**

1. Queries the grants and login history
2. Builds the role hierarchy graph
3. Flags risks
4. Generates a revoke script

**Controls**

- Script reviewed
- never auto-executed

**Outcome.** Faster access reviews.

**Learn & build**

- [Getting Started with Horizon Data Governance](https://github.com/Snowflake-Labs/sfguide-getting-started-with-horizon-data-governance-in-snowflake)

## Implement row-level security for multi-tenant data { #coco-row-access }

| | |
|---|---|
| **Personas** | Data engineer, Security engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in governance skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Add tenant isolation to APP.EVENTS using a mapping table and generate cross-tenant leakage tests.

**What CoCo does**

1. Designs the row access policy
2. Applies it to tables
3. Generates adversarial tests
4. Runs them

**Controls**

- Leakage tests in CI

**Outcome.** Verified tenant isolation.

**Learn & build**

- [Getting Started with Horizon Data Governance](https://github.com/Snowflake-Labs/sfguide-getting-started-with-horizon-data-governance-in-snowflake)

## Account security posture review { #coco-security-posture }

| | |
|---|---|
| **Personas** | Security engineer |
| **Surfaces** | CLI, Automations |
| **Skills** | Built-in security skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Check MFA coverage, network policies, key-pair usage and Trust Center findings, and prioritize fixes.

**What CoCo does**

1. Queries security views and Trust Center
2. Scores findings
3. Produces a prioritized plan

**Controls**

- Weekly automation
- read-only

**Outcome.** Continuous security hygiene.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Enable AI guardrails and gateway policies { #coco-guardrails-setup }

| | |
|---|---|
| **Personas** | Platform owner |
| **Surfaces** | CLI |
| **Skills** | Built-in governance skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`AI Functions`](../products/ai-functions.md) [`Cortex AI Gateway`](../products/ai-gateway.md) [`Cortex AI Guardrails`](../products/guardrails.md) |

!!! example "Example prompt"
    Enable prompt-injection guardrails, revoke AI gateway usage from PUBLIC, and grant it to the AI_APPS role.

**What CoCo does**

1. Generates AI_SETTINGS and grant changes
2. Explains the impact
3. Applies with approval

**Controls**

- Change ticket required

**Outcome.** AI governance baseline in minutes.

**Learn & build**

- [AI Guardrails with Snowflake Cortex REST API](https://www.snowflake.com/en/developers/guides/cortex-rest-api-guardrails/)
