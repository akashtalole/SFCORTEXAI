# Snowflake CoCo overview

**Snowflake CoCo** (formerly **Cortex Code**) is Snowflake's agentic development assistant for data teams.
It knows your account context (objects, lineage, query history, usage) and acts through skills, tools and
your Snowflake role. It runs on the same runtime as the Cortex Agents code sandbox.

!!! info "Status & sources"
    CoCo in Snowsight, the CLI and Desktop (GA 21 Jul 2026) are generally available. Cloud agents and
    automations were reported GA in late 2026, with region rollout continuing. Plugins, skills sharing and the
    Agent SDK are documented. Check the [CoCo docs](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code)
    for current status. See also the [use-case catalog](index.md).

## Surfaces

| Surface | What it is | Best for |
|---|---|---|
| **Snowsight** | CoCo inside the Snowflake UI (Workspaces, notebooks) | Analysts and engineers working in the browser |
| **CLI** | Terminal agent (`cortex`), sharing connections with the Snowflake CLI | Engineers working with Git repos, dbt projects, scripts |
| **Desktop** | Desktop app with plugins | Long sessions, multiple projects |
| **Cloud agents** | A sandboxed, Snowflake-managed Linux container behind a session (shell, Python, dbt, web search) | Heavy tasks without local setup |
| **Automations** | Scheduled CoCo runs that keep going when your machine is off. Read-only by default, MCP servers attached explicitly | Recurring checks, digests, reports |
| **Agent SDK** (Python, TypeScript) | Embed CoCo programmatically. There is also an async, event-driven API | CI/CD jobs, bulk migrations, custom agents |

```mermaid
flowchart LR
  U["<b>People</b><br/>• Data engineers<br/>• Analytics engineers<br/>• Data scientists<br/>• Analysts<br/>• Platform & security"]
  S["<b>CoCo surfaces</b><br/>• Snowsight<br/>• CLI · Desktop<br/>• Cloud agents<br/>• Automations<br/>• Agent SDK / CI"]
  K["<b>Skills & plugins</b><br/>• Bundled skills (dbt, migration,<br/>  agents, ML, governance…)<br/>• Custom skills<br/>• Plugins: skills + subagents +<br/>  commands + hooks + MCP"]
  T["<b>Acts on Snowflake</b><br/>• SQL · objects · dbt projects<br/>• Cortex Agents · Search · Analyst<br/>• ML · Registry · SPCS<br/>• Git · files · MCP tools"]
  G["<b>Governed by</b><br/>• Your role (RBAC)<br/>• Cortex AI Gateway: routing, cost<br/>• Cortex AI Guardrails<br/>• Review & PR workflows"]
  U --> S --> K --> T
  G -.- S
  G -.- T
  style S fill:#ede7f6,stroke:#9575cd,text-align:left
  style K fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style T fill:#e8f5e9,stroke:#81c784,text-align:left
  style U fill:#eceff1,stroke:#90a4ae,text-align:left
  style G fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3,text-align:left
```

## Skills, plugins and extensibility

- **Bundled skills** cover key workflows. Snowflake's docs name, for example, `dbt-projects-on-snowflake`,
  `migration-guide` (assessment, SnowConvert conversion, data migration, validation) and Cosmos/Airflow
  skills such as `cosmos-dbt-fusion`. A practitioner catalog counted about 60 bundled skills across data
  engineering, agents, ML and governance.
- **Custom skills** package *your* conventions: style guides, conversion patterns, run-books. Partners report
  the biggest gains here, for example legacy-ETL-to-dbt conversion skills (anecdotal).
- **Plugins** bundle skills, subagents, slash commands, hooks and MCP servers under one manifest. You share
  them through Git, the marketplace or a connection profile.
- **MCP and ACP**: the CoCo CLI acts as an MCP client, and CoCo supports the Agent Client Protocol for editor
  integrations.

## Governance for CoCo

| Concern | Control |
|---|---|
| Data access | CoCo acts with **your role**. Use least-privilege roles for automations and service users for CI |
| Production changes | Prefer **PR-based** delivery (Git) and DEV/clone execution. Require approval for PROD DDL |
| Model traffic & cost | Route through the **Cortex AI Gateway** (dynamic routing, budgets, per-user attribution) |
| Prompt injection | **Cortex AI Guardrails** cover CoCo (GA Apr 2026) |
| Automations | Read-only by default. Attach MCP servers explicitly. Review schedules and recipients |
| Audit | Query history plus gateway traces show what CoCo ran and which models it used |

## Getting started

1. [Snowflake CoCo Foundations](https://www.snowflake.com/en/developers/guides/coco-foundations/): Snowsight, CLI, skills.
2. [Getting Started with CoCo CLI](https://github.com/Snowflake-Labs/sfquickstarts/blob/master/site/sfguides/src/getting-started-with-cortex-code-cli/getting-started-with-cortex-code-cli.md): about 15 minutes.
3. [CoCo CLI for Data Science & ML](https://www.snowflake.com/en/developers/guides/getting-started-with-coco-cli-for-data-science-ml/): EDA → model → SPCS endpoint.
4. [Automating CoCo with the Python Agent SDK](https://www.snowflake.com/en/developers/guides/automating-cortex-code-with-agent-sdk/).
5. Docs: [bundled skills](https://docs.snowflake.com/en/user-guide/cortex-code/bundled-skills) · [plugins](https://docs.snowflake.com/en/user-guide/cortex-code/cortex-code-plugins) · [Agent SDK quickstart](https://docs.snowflake.com/en/user-guide/cortex-code-agent-sdk/quickstart).

Then browse the **[CoCo use-case catalog](index.md)**: about 50 use cases across 12 categories.
