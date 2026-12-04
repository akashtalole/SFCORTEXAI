# CoCo use-case catalog

**51 use cases across 12 categories** for **Snowflake CoCo** (formerly Cortex Code), the agentic development assistant for data teams. Read the [CoCo overview](overview.md) for surfaces, skills, plugins, automations and the Agent SDK.

## Categories

| Category | Use cases | What it covers |
|---|---|---|
| :material-pipe: [Data engineering](data-engineering.md) | 7 | Build, test and maintain ingestion and transformation pipelines from natural-language intent. |
| :material-swap-horizontal: [Migration & modernization](migration.md) | 4 | Assess, convert and validate legacy warehouses, ETL and stored procedures. |
| :material-chart-box: [Analytics engineering & semantics](analytics-engineering.md) | 3 | Author semantic views, metrics and verified queries that make text-to-SQL trustworthy. |
| :material-robot: [AI apps & agents](ai-apps-agents.md) | 6 | Use CoCo to build Cortex Search services, Cortex Agents, MCP servers and Streamlit apps. |
| :material-flask: [Data science & ML](data-science-ml.md) | 4 | EDA, feature engineering, training, registry and deployment, end to end in Snowflake. |
| :material-cash-multiple: [Performance & cost (FinOps)](performance-cost.md) | 4 | Find expensive queries, right-size warehouses and control AI spend. |
| :material-shield-lock: [Governance & security](governance-security.md) | 5 | Classify data, author policies, audit access and harden accounts. |
| :material-lifebuoy: [Operations & reliability](operations-reliability.md) | 4 | Triage failures, monitor data health and automate run-books. |
| :material-source-branch: [DevOps & CI/CD automation](devops-cicd.md) | 4 | Embed CoCo in pipelines with the Agent SDK for reviews, tests and deployments. |
| :material-cog: [Platform administration](platform-admin.md) | 3 | Account setup, users and roles, networking, replication and resource controls. |
| :material-book-open-page-variant: [Documentation & knowledge](docs-knowledge.md) | 3 | Generate and keep current the documentation, lineage explanations and onboarding material. |
| :material-account-search: [Analyst & business productivity](analyst-productivity.md) | 4 | Ad-hoc SQL, notebooks, charts and scheduled insight delivery for analysts. |

## Surface matrix

Which CoCo surface each use case is typically run from.

| Use case | Snowsight | CLI | Desktop | Cloud agents | Automations | Agent SDK |
|---|---|---|---|---|---|---|
| [Build an ingestion pipeline from a source description](data-engineering.md#coco-ingest-pipeline) | ✅ | ✅ |  |  |  |  |
| [Configure Openflow CDC from an operational database](data-engineering.md#coco-openflow-connector) | ✅ | ✅ |  |  |  |  |
| [Convert task-and-stream pipelines to Dynamic Tables](data-engineering.md#coco-dynamic-tables) |  | ✅ | ✅ |  |  |  |
| [Generate dbt models, tests and docs](data-engineering.md#coco-dbt-models) |  | ✅ | ✅ | ✅ |  |  |
| [Orchestrate dbt with Airflow Cosmos (Core or Fusion)](data-engineering.md#coco-dbt-orchestration) |  | ✅ |  |  |  |  |
| [Set up Iceberg tables and catalog integration](data-engineering.md#coco-iceberg-lakehouse) | ✅ | ✅ |  |  |  |  |
| [Add data-quality checks and data metric functions](data-engineering.md#coco-data-quality) | ✅ | ✅ |  |  |  |  |
| [Assess a legacy warehouse for migration](migration.md#coco-migration-assessment) |  | ✅ | ✅ |  |  |  |
| [Convert legacy SQL and stored procedures](migration.md#coco-sql-conversion) |  | ✅ | ✅ |  |  |  |
| [Modernize legacy ETL (e.g. Informatica) to dbt](migration.md#coco-etl-to-dbt) |  | ✅ |  |  |  | ✅ |
| [Validate migrated data and reports](migration.md#coco-migration-validation) |  | ✅ |  | ✅ |  |  |
| [Author a semantic view from existing marts](analytics-engineering.md#coco-semantic-view) | ✅ | ✅ |  |  |  |  |
| [Mine query history to suggest verified queries](analytics-engineering.md#coco-verified-queries) |  | ✅ |  |  | ✅ |  |
| [Reconcile metric definitions across BI, dbt and semantic views](analytics-engineering.md#coco-metric-consistency) |  | ✅ | ✅ |  |  |  |
| [Build a Cortex Agent end to end from the terminal](ai-apps-agents.md#coco-build-agent) | ✅ | ✅ |  |  |  |  |
| [Create a RAG pipeline and Cortex Search service over documents](ai-apps-agents.md#coco-rag-service) |  | ✅ |  | ✅ |  |  |
| [Expose an agent through a managed MCP server](ai-apps-agents.md#coco-mcp-server) |  | ✅ |  |  |  |  |
| [Generate a Streamlit app on top of an agent or semantic view](ai-apps-agents.md#coco-streamlit-app) | ✅ | ✅ |  |  |  |  |
| [Create and run an agent evaluation suite](ai-apps-agents.md#coco-agent-evals) |  | ✅ |  |  | ✅ |  |
| [Build an AI Functions enrichment pipeline](ai-apps-agents.md#coco-ai-functions-pipeline) | ✅ | ✅ |  |  |  |  |
| [Exploratory data analysis in notebooks](data-science-ml.md#coco-eda) | ✅ | ✅ |  |  |  |  |
| [Train, register and deploy a model to SPCS](data-science-ml.md#coco-train-register-deploy) |  | ✅ |  |  |  |  |
| [Forecasting and anomaly detection with ML functions](data-science-ml.md#coco-forecasting) | ✅ |  |  |  |  |  |
| [Productionize features in the Feature Store](data-science-ml.md#coco-feature-store) |  | ✅ |  |  |  |  |
| [Diagnose and optimize slow queries](performance-cost.md#coco-query-optimization) | ✅ | ✅ |  |  |  |  |
| [Right-size warehouses and schedules](performance-cost.md#coco-warehouse-rightsizing) |  | ✅ |  |  | ✅ |  |
| [Speed up long-running dbt builds](performance-cost.md#coco-dbt-performance) |  | ✅ |  | ✅ |  |  |
| [Analyze and control AI spend](performance-cost.md#coco-ai-spend) | ✅ |  |  |  | ✅ |  |
| [Classify sensitive data and apply masking policies](governance-security.md#coco-classify-mask) | ✅ | ✅ |  |  |  |  |
| [Audit roles, grants and least privilege](governance-security.md#coco-rbac-audit) |  | ✅ |  |  | ✅ |  |
| [Implement row-level security for multi-tenant data](governance-security.md#coco-row-access) |  | ✅ |  |  |  |  |
| [Account security posture review](governance-security.md#coco-security-posture) |  | ✅ |  |  | ✅ |  |
| [Enable AI guardrails and gateway policies](governance-security.md#coco-guardrails-setup) |  | ✅ |  |  |  |  |
| [Root-cause failed tasks and pipelines](operations-reliability.md#coco-task-failure-triage) | ✅ | ✅ |  | ✅ |  |  |
| [Morning data-health digest automation](operations-reliability.md#coco-data-health-email) |  |  |  |  | ✅ |  |
| [Incident timeline and post-mortem drafts](operations-reliability.md#coco-incident-summary) |  | ✅ | ✅ |  |  |  |
| [Turn run-books into skills](operations-reliability.md#coco-runbook-automation) |  | ✅ | ✅ |  |  |  |
| [Automated SQL and dbt PR review in CI](devops-cicd.md#coco-pr-review) |  |  |  |  |  | ✅ |
| [Generate unit and data tests for changed models](devops-cicd.md#coco-test-generation) |  | ✅ |  |  |  | ✅ |
| [Agent that finds and fixes bugs in pipeline scripts](devops-cicd.md#coco-pipeline-bugfix-sdk) |  |  |  |  |  | ✅ |
| [Promote objects across DEV → TEST → PROD](devops-cicd.md#coco-deploy-environments) |  | ✅ |  |  |  | ✅ |
| [Bootstrap a new account or environment](platform-admin.md#coco-account-bootstrap) |  | ✅ |  |  |  |  |
| [User and service-account lifecycle](platform-admin.md#coco-user-onboarding) |  | ✅ |  |  | ✅ |  |
| [Configure replication and failover](platform-admin.md#coco-replication-dr) |  | ✅ |  |  |  |  |
| [Generate documentation for schemas and pipelines](docs-knowledge.md#coco-auto-docs) |  | ✅ |  |  | ✅ |  |
| [Explain lineage and impact of a change](docs-knowledge.md#coco-lineage-explain) | ✅ | ✅ |  |  |  |  |
| [New-joiner onboarding tour of the data platform](docs-knowledge.md#coco-onboarding-guide) | ✅ | ✅ |  |  |  |  |
| [Natural-language to SQL in Workspaces](analyst-productivity.md#coco-adhoc-sql) | ✅ |  |  |  |  |  |
| [Build an analysis notebook with charts](analyst-productivity.md#coco-notebook-analysis) | ✅ |  |  |  |  |  |
| [Scheduled KPI insight reports](analyst-productivity.md#coco-scheduled-insights) |  |  |  |  | ✅ |  |
| [Turn a spreadsheet model into governed tables](analyst-productivity.md#coco-spreadsheet-to-model) | ✅ |  | ✅ |  |  |  |

## By persona

**AI engineer**: [Build a Cortex Agent end to end from the terminal](ai-apps-agents.md#coco-build-agent) · [Create a RAG pipeline and Cortex Search service over documents](ai-apps-agents.md#coco-rag-service) · [Expose an agent through a managed MCP server](ai-apps-agents.md#coco-mcp-server) · [Create and run an agent evaluation suite](ai-apps-agents.md#coco-agent-evals)

**Analyst**: [Generate a Streamlit app on top of an agent or semantic view](ai-apps-agents.md#coco-streamlit-app) · [Build an AI Functions enrichment pipeline](ai-apps-agents.md#coco-ai-functions-pipeline) · [Forecasting and anomaly detection with ML functions](data-science-ml.md#coco-forecasting) · [Explain lineage and impact of a change](docs-knowledge.md#coco-lineage-explain) · [Natural-language to SQL in Workspaces](analyst-productivity.md#coco-adhoc-sql) · [Build an analysis notebook with charts](analyst-productivity.md#coco-notebook-analysis) · [Scheduled KPI insight reports](analyst-productivity.md#coco-scheduled-insights) · [Turn a spreadsheet model into governed tables](analyst-productivity.md#coco-spreadsheet-to-model)

**Analytics engineer**: [Generate dbt models, tests and docs](data-engineering.md#coco-dbt-models) · [Modernize legacy ETL (e.g. Informatica) to dbt](migration.md#coco-etl-to-dbt) · [Author a semantic view from existing marts](analytics-engineering.md#coco-semantic-view) · [Mine query history to suggest verified queries](analytics-engineering.md#coco-verified-queries) · [Reconcile metric definitions across BI, dbt and semantic views](analytics-engineering.md#coco-metric-consistency) · [Speed up long-running dbt builds](performance-cost.md#coco-dbt-performance) · [Automated SQL and dbt PR review in CI](devops-cicd.md#coco-pr-review) · [Generate unit and data tests for changed models](devops-cicd.md#coco-test-generation) · [Explain lineage and impact of a change](docs-knowledge.md#coco-lineage-explain)

**App developer**: [Generate a Streamlit app on top of an agent or semantic view](ai-apps-agents.md#coco-streamlit-app)

**Architect**: [Set up Iceberg tables and catalog integration](data-engineering.md#coco-iceberg-lakehouse)

**Business lead**: [Scheduled KPI insight reports](analyst-productivity.md#coco-scheduled-insights)

**DBA**: [Diagnose and optimize slow queries](performance-cost.md#coco-query-optimization)

**Data engineer**: [Build an ingestion pipeline from a source description](data-engineering.md#coco-ingest-pipeline) · [Configure Openflow CDC from an operational database](data-engineering.md#coco-openflow-connector) · [Convert task-and-stream pipelines to Dynamic Tables](data-engineering.md#coco-dynamic-tables) · [Generate dbt models, tests and docs](data-engineering.md#coco-dbt-models) · [Orchestrate dbt with Airflow Cosmos (Core or Fusion)](data-engineering.md#coco-dbt-orchestration) · [Set up Iceberg tables and catalog integration](data-engineering.md#coco-iceberg-lakehouse) · [Add data-quality checks and data metric functions](data-engineering.md#coco-data-quality) · [Build a Cortex Agent end to end from the terminal](ai-apps-agents.md#coco-build-agent) · [Build an AI Functions enrichment pipeline](ai-apps-agents.md#coco-ai-functions-pipeline) · [Diagnose and optimize slow queries](performance-cost.md#coco-query-optimization) · [Implement row-level security for multi-tenant data](governance-security.md#coco-row-access) · [Root-cause failed tasks and pipelines](operations-reliability.md#coco-task-failure-triage) · [Agent that finds and fixes bugs in pipeline scripts](devops-cicd.md#coco-pipeline-bugfix-sdk) · [Generate documentation for schemas and pipelines](docs-knowledge.md#coco-auto-docs)

**Data governance**: [Reconcile metric definitions across BI, dbt and semantic views](analytics-engineering.md#coco-metric-consistency)

**Data platform lead**: [Morning data-health digest automation](operations-reliability.md#coco-data-health-email) · [Incident timeline and post-mortem drafts](operations-reliability.md#coco-incident-summary)

**Data scientist**: [Exploratory data analysis in notebooks](data-science-ml.md#coco-eda) · [Train, register and deploy a model to SPCS](data-science-ml.md#coco-train-register-deploy) · [Forecasting and anomaly detection with ML functions](data-science-ml.md#coco-forecasting) · [Build an analysis notebook with charts](analyst-productivity.md#coco-notebook-analysis)

**Data steward**: [Add data-quality checks and data metric functions](data-engineering.md#coco-data-quality) · [Classify sensitive data and apply masking policies](governance-security.md#coco-classify-mask) · [Generate documentation for schemas and pipelines](docs-knowledge.md#coco-auto-docs)

**FinOps**: [Right-size warehouses and schedules](performance-cost.md#coco-warehouse-rightsizing) · [Analyze and control AI spend](performance-cost.md#coco-ai-spend)

**Finance analyst**: [Turn a spreadsheet model into governed tables](analyst-productivity.md#coco-spreadsheet-to-model)

**ML engineer**: [Train, register and deploy a model to SPCS](data-science-ml.md#coco-train-register-deploy) · [Productionize features in the Feature Store](data-science-ml.md#coco-feature-store)

**Migration architect**: [Assess a legacy warehouse for migration](migration.md#coco-migration-assessment)

**Migration engineer**: [Convert legacy SQL and stored procedures](migration.md#coco-sql-conversion) · [Modernize legacy ETL (e.g. Informatica) to dbt](migration.md#coco-etl-to-dbt) · [Validate migrated data and reports](migration.md#coco-migration-validation)

**New engineer**: [New-joiner onboarding tour of the data platform](docs-knowledge.md#coco-onboarding-guide)

**On-call**: [Root-cause failed tasks and pipelines](operations-reliability.md#coco-task-failure-triage) · [Incident timeline and post-mortem drafts](operations-reliability.md#coco-incident-summary)

**Platform engineer**: [Orchestrate dbt with Airflow Cosmos (Core or Fusion)](data-engineering.md#coco-dbt-orchestration) · [Expose an agent through a managed MCP server](ai-apps-agents.md#coco-mcp-server) · [Right-size warehouses and schedules](performance-cost.md#coco-warehouse-rightsizing) · [Turn run-books into skills](operations-reliability.md#coco-runbook-automation) · [Automated SQL and dbt PR review in CI](devops-cicd.md#coco-pr-review) · [Promote objects across DEV → TEST → PROD](devops-cicd.md#coco-deploy-environments) · [Bootstrap a new account or environment](platform-admin.md#coco-account-bootstrap) · [User and service-account lifecycle](platform-admin.md#coco-user-onboarding) · [Configure replication and failover](platform-admin.md#coco-replication-dr)

**Platform owner**: [Analyze and control AI spend](performance-cost.md#coco-ai-spend) · [Enable AI guardrails and gateway policies](governance-security.md#coco-guardrails-setup)

**QA**: [Validate migrated data and reports](migration.md#coco-migration-validation)

**Security engineer**: [Classify sensitive data and apply masking policies](governance-security.md#coco-classify-mask) · [Audit roles, grants and least privilege](governance-security.md#coco-rbac-audit) · [Implement row-level security for multi-tenant data](governance-security.md#coco-row-access) · [Account security posture review](governance-security.md#coco-security-posture)
