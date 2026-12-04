# Data & Analytics Platform

Use cases for data teams themselves. Many are delivered with Snowflake CoCo.

<a class="md-button md-button--primary" href="../../app/board.html?board=data-platform">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Enterprise self-service analytics](#self-service-analytics) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [AI-generated data catalog & documentation](#data-catalog-enrichment) | [Document & text intelligence](../reference-architectures/patterns/docintel.md) | L2 · Act with approval | [`Snowflake CoCo`](../products/coco.md) [`AI Functions`](../products/ai-functions.md) |
| [Self-healing pipelines](#pipeline-reliability) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) |
| [Data quality triage agent](#dq-agent) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |
| [Snowflake FinOps agent](#finops-agent) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

## Enterprise self-service analytics { #self-service-analytics }

**Problem.** The BI backlog grows faster than the team.

**Value.** CoWork agents over certified semantic views per domain.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• All curated marts"]
  ING["<b>② Ingest</b><br/>• Existing pipelines"]
  STO["<b>③ Store & transform</b><br/>• Certified marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic views per domain<br/>• Cortex Agents per domain"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Teams via MCP"]
  CON["<b>⑥ Consume</b><br/>• Business users"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=data-platform&amp;uc=self-service-analytics">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | Semantic views per domain · Cortex Agents per domain |
| KPIs | BI tickets · Self-service adoption |

**Related quickstarts**

- [Retail Snowflake CoWork with Cortex Agents](https://snowflake.com/en/developers/guides/retail-snowflake-intelligence)
- [Multi-Agent Orchestration in Snowflake CoWork](https://www.snowflake.com/en/developers/guides/multi-agent-orchestration-cowork/)

## AI-generated data catalog & documentation { #data-catalog-enrichment }

**Problem.** Undocumented tables slow analysts and reduce agent accuracy.

**Value.** CoCo generates descriptions, owners and glossary terms, with steward review.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Information schema<br/>• dbt manifests<br/>• Query history"]
  ING["<b>② Ingest</b><br/>• ACCOUNT_USAGE views"]
  STO["<b>③ Store & transform</b><br/>• Object comments<br/>• Glossary tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• CoCo - documentation skill<br/>• AI_COMPLETE - descriptions"]
  SRV["<b>⑤ Serve</b><br/>• Horizon catalog"]
  CON["<b>⑥ Consume</b><br/>• Analysts<br/>• Data stewards"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=data-platform&amp;uc=data-catalog-enrichment">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Snowflake CoCo`](../products/coco.md) [`AI Functions`](../products/ai-functions.md) [`dbt Projects on Snowflake`](../products/dbt-projects.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | CoCo - documentation skill · AI_COMPLETE - descriptions |
| KPIs | Documented object coverage |

**Related quickstarts**

- [Snowflake CoCo Foundations (Snowsight, CLI, skills)](https://www.snowflake.com/en/developers/guides/coco-foundations/)

## Self-healing pipelines { #pipeline-reliability }

**Problem.** On-call engineers fight pipeline breakages at night.

**Value.** Diagnose failures and propose fixes as PRs.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Task history<br/>• DQ results<br/>• Git"]
  ING["<b>② Ingest</b><br/>• ACCOUNT_USAGE views"]
  STO["<b>③ Store & transform</b><br/>• Ops tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• CoCo cloud agents<br/>• Cortex Agent - reliability"]
  SRV["<b>⑤ Serve</b><br/>• Git PRs<br/>• Slack via MCP"]
  CON["<b>⑥ Consume</b><br/>• Data engineers"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=data-platform&amp;uc=pipeline-reliability">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoCo`](../products/coco.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | CoCo cloud agents · Cortex Agent - reliability |
| KPIs | MTTR · After-hours pages |

**Related quickstarts**

- [Automating Cortex Code (CoCo) with the Python Agent SDK](https://www.snowflake.com/en/developers/guides/automating-cortex-code-with-agent-sdk/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/self-healing-pipelines.md).

## Data quality triage agent { #dq-agent }

**Problem.** Data metric function alerts fire, but nobody knows the impact or the fix.

**Value.** The agent explains failed checks, traces lineage to affected dashboards and suggests fixes.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Data metric function results<br/>• Lineage<br/>• Query history"]
  ING["<b>② Ingest</b><br/>• ACCOUNT_USAGE views"]
  STO["<b>③ Store & transform</b><br/>• DQ results tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Agent - DQ triage<br/>• AI_COMPLETE - impact summary"]
  SRV["<b>⑤ Serve</b><br/>• Slack / Teams via MCP"]
  CON["<b>⑥ Consume</b><br/>• Data engineers<br/>• Data owners"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=data-platform&amp;uc=dq-agent">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | Cortex Agent - DQ triage · AI_COMPLETE - impact summary |
| KPIs | Mean time to detect · Mean time to repair |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Snowflake FinOps agent { #finops-agent }

**Problem.** Credit spikes are explained days later.

**Value.** Answer cost questions, detect anomalies and recommend warehouse and query fixes.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• METERING_HISTORY<br/>• Query history<br/>• Budgets"]
  ING["<b>② Ingest</b><br/>• ACCOUNT_USAGE views"]
  STO["<b>③ Store & transform</b><br/>• FinOps mart"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - cost<br/>• ANOMALY_DETECTION - credits<br/>• Cortex Agent - FinOps"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Alerts"]
  CON["<b>⑥ Consume</b><br/>• Platform team<br/>• Finance"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=data-platform&amp;uc=finops-agent">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| Cortex AI & ML | Semantic view - cost · ANOMALY_DETECTION - credits · Cortex Agent - FinOps |
| KPIs | Credits per workload · Anomalies caught |

**Related quickstarts**

- [Cortex AI Cost Dashboard](https://www.snowflake.com/en/developers/guides/ai-cost-dashboard/)
