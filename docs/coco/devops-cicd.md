# CoCo for devops & ci/cd automation

Embed CoCo in pipelines with the Agent SDK for reviews, tests and deployments.

!!! note "About skills"
    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries
    describe built-in capability areas, or **custom skills and plugins** you would author for your team.
    See the [CoCo overview](overview.md).

| Use case | Personas | Surfaces |
|---|---|---|
| [Automated SQL and dbt PR review in CI](#coco-pr-review) | Analytics engineer, Platform engineer | Agent SDK |
| [Generate unit and data tests for changed models](#coco-test-generation) | Analytics engineer | Agent SDK, CLI |
| [Agent that finds and fixes bugs in pipeline scripts](#coco-pipeline-bugfix-sdk) | Data engineer | Agent SDK |
| [Promote objects across DEV → TEST → PROD](#coco-deploy-environments) | Platform engineer | CLI, Agent SDK |
| [Generate Terraform for Snowflake resources](#coco-terraform-iac) | Platform engineer | CLI, Desktop |

## Automated SQL and dbt PR review in CI { #coco-pr-review }

| | |
|---|---|
| **Personas** | Analytics engineer, Platform engineer |
| **Surfaces** | Agent SDK |
| **Skills** | Custom review skill |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) |

!!! example "Example prompt"
    (CI job) Review this PR for performance anti-patterns, missing tests and naming violations.

**What CoCo does**

1. CI calls the Agent SDK with the diff
2. CoCo checks the rules and runs dbt compile
3. Posts review comments

**Controls**

- Advisory only
- humans approve merges

**Outcome.** Consistent reviews and faster cycle time.

**Learn & build**

- [Automating Cortex Code (CoCo) with the Python Agent SDK](https://www.snowflake.com/en/developers/guides/automating-cortex-code-with-agent-sdk/)
- [Docs: Cortex Code Agent SDK quickstart](https://docs.snowflake.com/en/user-guide/cortex-code-agent-sdk/quickstart)

## Generate unit and data tests for changed models { #coco-test-generation }

| | |
|---|---|
| **Personas** | Analytics engineer |
| **Surfaces** | Agent SDK, CLI |
| **Skills** | Custom skill |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) |

!!! example "Example prompt"
    (CI job) For each changed model, add missing tests and fixtures.

**What CoCo does**

1. Detects changed models
2. Generates tests
3. Runs them on a zero-copy clone

**Controls**

- Tests committed to the PR branch

**Outcome.** Higher test coverage without extra toil.

**Learn & build**

- [Automating Cortex Code (CoCo) with the Python Agent SDK](https://www.snowflake.com/en/developers/guides/automating-cortex-code-with-agent-sdk/)

## Agent that finds and fixes bugs in pipeline scripts { #coco-pipeline-bugfix-sdk }

| | |
|---|---|
| **Personas** | Data engineer |
| **Surfaces** | Agent SDK |
| **Skills** | Built-in data-engineering skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    (SDK) Scan the pipelines/ folder, find bugs, fix them and run the tests.

**What CoCo does**

1. SDK session opens the repo
2. Runs tests and locates failures
3. Applies fixes and re-runs

**Controls**

- Runs in CI sandbox
- output as a PR

**Outcome.** Automated maintenance of pipeline code.

**Learn & build**

- [Docs: Cortex Code Agent SDK quickstart](https://docs.snowflake.com/en/user-guide/cortex-code-agent-sdk/quickstart)

## Promote objects across DEV → TEST → PROD { #coco-deploy-environments }

| | |
|---|---|
| **Personas** | Platform engineer |
| **Surfaces** | CLI, Agent SDK |
| **Skills** | Built-in DevOps skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) |

!!! example "Example prompt"
    Generate a deployment plan and scripts to promote the SALES schema changes from DEV to PROD.

**What CoCo does**

1. Diffs the environments
2. Generates ordered DDL and grants
3. Produces a rollback script
4. Runs in TEST

**Controls**

- Approval gate before PROD

**Outcome.** Safer, repeatable deployments.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)

## Generate Terraform for Snowflake resources { #coco-terraform-iac }

| | |
|---|---|
| **Personas** | Platform engineer |
| **Surfaces** | CLI, Desktop |
| **Skills** | Built-in IaC skills |
| **Products** | [`Snowflake CoCo`](../products/coco.md) [`Horizon Governance`](../products/horizon.md) |

!!! example "Example prompt"
    Generate Terraform for our warehouses, roles and grants from the current account state and open a PR.

**What CoCo does**

1. Reads the current objects and grants
2. Generates provider resources and modules
3. Plans against the account to show zero drift
4. Opens a PR with docs

**Controls**

- Plan reviewed before apply
- State stored securely

**Outcome.** Account configuration becomes reviewable code.

**Learn & build**

- [Getting Started with Cortex Code (CoCo) CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md)
