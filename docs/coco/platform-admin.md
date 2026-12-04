# CoCo for platform administration

Account setup, users and roles, networking, replication and resource controls.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Bootstrap a new account or environment](#coco-account-bootstrap) | Platform engineer | CLI |
| [User and service-account lifecycle](#coco-user-onboarding) | Platform engineer | CLI, Automations |
| [Configure replication and failover](#coco-replication-dr) | Platform engineer | CLI |

## Bootstrap a new account or environment { #coco-account-bootstrap }

| | |
|---|---|
| **Personas** | Platform engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in admin skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Set up databases, warehouses, functional roles and resource monitors for a new analytics domain.

**What CoCo does**

1. Generates a role hierarchy
2. Creates warehouses with monitors
3. Applies naming standards
4. Outputs Terraform or SQL

**Controls**

- Infrastructure-as-code review

**Outcome.** Standardized environments in minutes.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)

## User and service-account lifecycle { #coco-user-onboarding }

| | |
|---|---|
| **Personas** | Platform engineer |
| **Surfaces** | CLI, Automations |
| **Skills** | Built-in admin skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Cortex AI Gateway`](../products/ai-gateway.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Create a service user for the claims app with key-pair auth, a network policy and a dedicated role.

**What CoCo does**

1. Creates the user
2. role and network policy
3. Generates the key-pair setup
4. Documents ownership

**Controls**

- No passwords for service users

**Outcome.** Secure service identities and per-app cost attribution.

**Learn & build**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Configure replication and failover { #coco-replication-dr }

| | |
|---|---|
| **Personas** | Platform engineer |
| **Surfaces** | CLI |
| **Skills** | Built-in admin skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Set up a failover group for the FINANCE databases to our secondary region and test failover.

**What CoCo does**

1. Creates replication and failover groups
2. Schedules refresh
3. Writes a test plan

**Controls**

- DR test in a maintenance window

**Outcome.** Documented, tested DR.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)
