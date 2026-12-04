# Snowflake CoCo

Agentic development assistant (formerly Cortex Code) for Snowsight, CLI and Desktop, with cloud agents, automations, plugins and the Agent SDK.

[:octicons-book-24: Learn more](../coco/overview.md) · [:material-filter: Open in explorer](../explorer.md#product=coco)

**70 use cases** use Snowflake CoCo.

## Function use cases (2)

| Use case | Domain | Also uses |
|---|---|---|
| [AI-generated data catalog & documentation](../functions/data-platform.md#data-catalog-enrichment) | Data & Analytics Platform | AI Functions, dbt Projects on Snowflake, Horizon Governance |
| [Self-healing pipelines](../functions/data-platform.md#pipeline-reliability) | Data & Analytics Platform | Cortex Agents, Managed MCP Servers |

## CoCo use cases (66)

| Use case | Domain | Also uses |
|---|---|---|
| [Build a Cortex Agent end to end from the terminal](../coco/ai-apps-agents.md#coco-build-agent) | CoCo · AI apps & agents | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search |
| [Build an AI Functions enrichment pipeline](../coco/ai-apps-agents.md#coco-ai-functions-pipeline) | CoCo · AI apps & agents | AI Functions, Dynamic Tables |
| [Create a RAG pipeline and Cortex Search service over documents](../coco/ai-apps-agents.md#coco-rag-service) | CoCo · AI apps & agents | Cortex Search, AI Functions |
| [Create and run an agent evaluation suite](../coco/ai-apps-agents.md#coco-agent-evals) | CoCo · AI apps & agents | Cortex Agents, AI Observability & Evals |
| [Expose an agent through a managed MCP server](../coco/ai-apps-agents.md#coco-mcp-server) | CoCo · AI apps & agents | Cortex Agents, Managed MCP Servers |
| [Generate a Streamlit app on top of an agent or semantic view](../coco/ai-apps-agents.md#coco-streamlit-app) | CoCo · AI apps & agents | Cortex Agents, Cortex Analyst, Semantic Views, Streamlit in Snowflake, Agents REST API |
| [Package an agent as a Native App](../coco/ai-apps-agents.md#coco-native-app-package) | CoCo · AI apps & agents | Cortex Agents, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Security review of an agent definition](../coco/ai-apps-agents.md#coco-agent-security-review) | CoCo · AI apps & agents | Cortex Agents, Cortex AI Guardrails, Horizon Governance |
| [Build an analysis notebook with charts](../coco/analyst-productivity.md#coco-notebook-analysis) | CoCo · Analyst & business productivity |  |
| [Natural-language to SQL in Workspaces](../coco/analyst-productivity.md#coco-adhoc-sql) | CoCo · Analyst & business productivity |  |
| [Scheduled KPI insight reports](../coco/analyst-productivity.md#coco-scheduled-insights) | CoCo · Analyst & business productivity |  |
| [Turn a spreadsheet model into governed tables](../coco/analyst-productivity.md#coco-spreadsheet-to-model) | CoCo · Analyst & business productivity |  |
| [Weekly executive KPI briefing](../coco/analyst-productivity.md#coco-exec-briefing) | CoCo · Analyst & business productivity | Cortex Analyst, Semantic Views |
| [Author a semantic view from existing marts](../coco/analytics-engineering.md#coco-semantic-view) | CoCo · Analytics engineering & semantics | Cortex Analyst, Semantic Views |
| [Mine query history to suggest verified queries](../coco/analytics-engineering.md#coco-verified-queries) | CoCo · Analytics engineering & semantics | Cortex Analyst, Semantic Views |
| [Reconcile metric definitions across BI, dbt and semantic views](../coco/analytics-engineering.md#coco-metric-consistency) | CoCo · Analytics engineering & semantics | Cortex Analyst, Semantic Views, dbt Projects on Snowflake |
| [Tune a semantic view from Cortex Analyst failures](../coco/analytics-engineering.md#coco-semantic-view-tuning) | CoCo · Analytics engineering & semantics | Cortex Analyst, Semantic Views, AI Observability & Evals |
| [Add data-quality checks and data metric functions](../coco/data-engineering.md#coco-data-quality) | CoCo · Data engineering | Horizon Governance |
| [Build a Snowpipe Streaming pipeline](../coco/data-engineering.md#coco-streaming-pipeline) | CoCo · Data engineering | Snowpipe Streaming, Dynamic Tables |
| [Build an ingestion pipeline from a source description](../coco/data-engineering.md#coco-ingest-pipeline) | CoCo · Data engineering | Snowpipe Streaming, Dynamic Tables |
| [Configure Openflow CDC from an operational database](../coco/data-engineering.md#coco-openflow-connector) | CoCo · Data engineering | Openflow |
| [Convert task-and-stream pipelines to Dynamic Tables](../coco/data-engineering.md#coco-dynamic-tables) | CoCo · Data engineering | Dynamic Tables |
| [Generate dbt models, tests and docs](../coco/data-engineering.md#coco-dbt-models) | CoCo · Data engineering | dbt Projects on Snowflake |
| [Orchestrate dbt with Airflow Cosmos (Core or Fusion)](../coco/data-engineering.md#coco-dbt-orchestration) | CoCo · Data engineering | dbt Projects on Snowflake |
| [Set up Iceberg tables and catalog integration](../coco/data-engineering.md#coco-iceberg-lakehouse) | CoCo · Data engineering | Iceberg Tables |
| [Troubleshoot an Openflow connector](../coco/data-engineering.md#coco-openflow-troubleshoot) | CoCo · Data engineering | Openflow |
| [Exploratory data analysis in notebooks](../coco/data-science-ml.md#coco-eda) | CoCo · Data science & ML | Snowflake ML |
| [Forecasting and anomaly detection with ML functions](../coco/data-science-ml.md#coco-forecasting) | CoCo · Data science & ML | Snowflake ML |
| [Productionize features in the Feature Store](../coco/data-science-ml.md#coco-feature-store) | CoCo · Data science & ML | Snowflake ML, Dynamic Tables |
| [Set up model monitoring and drift alerts](../coco/data-science-ml.md#coco-ml-monitoring) | CoCo · Data science & ML | Snowflake ML, AI Observability & Evals |
| [Train, register and deploy a model to SPCS](../coco/data-science-ml.md#coco-train-register-deploy) | CoCo · Data science & ML | Snowflake ML, Snowpark Container Services, AI Observability & Evals |
| [Agent that finds and fixes bugs in pipeline scripts](../coco/devops-cicd.md#coco-pipeline-bugfix-sdk) | CoCo · DevOps & CI/CD automation |  |
| [Automated SQL and dbt PR review in CI](../coco/devops-cicd.md#coco-pr-review) | CoCo · DevOps & CI/CD automation | dbt Projects on Snowflake |
| [Generate Terraform for Snowflake resources](../coco/devops-cicd.md#coco-terraform-iac) | CoCo · DevOps & CI/CD automation | Horizon Governance |
| [Generate unit and data tests for changed models](../coco/devops-cicd.md#coco-test-generation) | CoCo · DevOps & CI/CD automation | dbt Projects on Snowflake |
| [Promote objects across DEV → TEST → PROD](../coco/devops-cicd.md#coco-deploy-environments) | CoCo · DevOps & CI/CD automation |  |
| [Draft data contracts for shared tables](../coco/docs-knowledge.md#coco-data-contracts) | CoCo · Documentation & knowledge | Marketplace, Sharing & Clean Rooms, Horizon Governance |
| [Explain lineage and impact of a change](../coco/docs-knowledge.md#coco-lineage-explain) | CoCo · Documentation & knowledge | Horizon Governance |
| [Generate documentation for schemas and pipelines](../coco/docs-knowledge.md#coco-auto-docs) | CoCo · Documentation & knowledge | Horizon Governance |
| [New-joiner onboarding tour of the data platform](../coco/docs-knowledge.md#coco-onboarding-guide) | CoCo · Documentation & knowledge |  |
| [Account security posture review](../coco/governance-security.md#coco-security-posture) | CoCo · Governance & security | Horizon Governance |
| [Audit roles, grants and least privilege](../coco/governance-security.md#coco-rbac-audit) | CoCo · Governance & security | Horizon Governance |
| [Classify sensitive data and apply masking policies](../coco/governance-security.md#coco-classify-mask) | CoCo · Governance & security | Horizon Governance |
| [Enable AI guardrails and gateway policies](../coco/governance-security.md#coco-guardrails-setup) | CoCo · Governance & security | AI Functions, Cortex AI Gateway, Cortex AI Guardrails |
| [Find PII leaking into AI prompts and logs](../coco/governance-security.md#coco-pii-in-prompts) | CoCo · Governance & security | AI Functions, AI Observability & Evals, Horizon Governance |
| [Implement row-level security for multi-tenant data](../coco/governance-security.md#coco-row-access) | CoCo · Governance & security | Horizon Governance |
| [Roll out network and authentication policies](../coco/governance-security.md#coco-network-policy-rollout) | CoCo · Governance & security | Horizon Governance |
| [Assess a legacy warehouse for migration](../coco/migration.md#coco-migration-assessment) | CoCo · Migration & modernization |  |
| [Convert legacy SQL and stored procedures](../coco/migration.md#coco-sql-conversion) | CoCo · Migration & modernization |  |
| [Migrate BI semantic layers to semantic views](../coco/migration.md#coco-bi-migration) | CoCo · Migration & modernization | Cortex Analyst, Semantic Views |
| [Migrate Spark / PySpark jobs to Snowpark](../coco/migration.md#coco-spark-to-snowpark) | CoCo · Migration & modernization | dbt Projects on Snowflake |
| [Modernize legacy ETL (e.g. Informatica) to dbt](../coco/migration.md#coco-etl-to-dbt) | CoCo · Migration & modernization | dbt Projects on Snowflake |
| [Validate migrated data and reports](../coco/migration.md#coco-migration-validation) | CoCo · Migration & modernization |  |
| [Create freshness SLAs and alerts](../coco/operations-reliability.md#coco-alert-on-sla) | CoCo · Operations & reliability | Dynamic Tables, Horizon Governance |
| [Incident timeline and post-mortem drafts](../coco/operations-reliability.md#coco-incident-summary) | CoCo · Operations & reliability |  |
| [Morning data-health digest automation](../coco/operations-reliability.md#coco-data-health-email) | CoCo · Operations & reliability | Managed MCP Servers |
| [Root-cause failed tasks and pipelines](../coco/operations-reliability.md#coco-task-failure-triage) | CoCo · Operations & reliability |  |
| [Turn run-books into skills](../coco/operations-reliability.md#coco-runbook-automation) | CoCo · Operations & reliability | Cortex AI Guardrails |
| [Analyze and control AI spend](../coco/performance-cost.md#coco-ai-spend) | CoCo · Performance & cost (FinOps) | Cortex Agents, Cortex AI Gateway |
| [Build cost attribution by team and app](../coco/performance-cost.md#coco-cost-attribution) | CoCo · Performance & cost (FinOps) | Streamlit in Snowflake, Horizon Governance |
| [Diagnose and optimize slow queries](../coco/performance-cost.md#coco-query-optimization) | CoCo · Performance & cost (FinOps) |  |
| [Right-size warehouses and schedules](../coco/performance-cost.md#coco-warehouse-rightsizing) | CoCo · Performance & cost (FinOps) |  |
| [Speed up long-running dbt builds](../coco/performance-cost.md#coco-dbt-performance) | CoCo · Performance & cost (FinOps) | Dynamic Tables, dbt Projects on Snowflake |
| [Bootstrap a new account or environment](../coco/platform-admin.md#coco-account-bootstrap) | CoCo · Platform administration |  |
| [Configure replication and failover](../coco/platform-admin.md#coco-replication-dr) | CoCo · Platform administration |  |
| [User and service-account lifecycle](../coco/platform-admin.md#coco-user-onboarding) | CoCo · Platform administration | Cortex AI Gateway, Horizon Governance |

## Blueprint use cases (2)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: LLMOps (CI/CD, evals & promotion)](../build/llmops-cicd.md) | Build guide | Cortex Agents, Semantic Views, Streamlit in Snowflake, AI Observability & Evals, Horizon Governance |
| [Self-healing data pipelines](../use-cases/self-healing-pipelines.md) | Data platform | Cortex Agents, Cortex Search, dbt Projects on Snowflake, Cortex AI Gateway, Horizon Governance |
