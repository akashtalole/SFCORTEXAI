# Supply Chain & Procurement

Planning, sourcing and logistics use cases common to product companies.

<a class="md-button md-button--primary" href="../../app/board.html?board=supply-chain-ops">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Supplier onboarding & risk screening](#supplier-onboarding) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) |
| [Inventory optimization assistant](#inventory-optimization) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Disruption war room](#disruption-war-room) | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) |

## Supplier onboarding & risk screening { #supplier-onboarding }

**Problem.** Supplier onboarding involves many documents and manual risk checks.

**Value.** Extract certificates and terms, screen against risk data, and summarize for approvers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Supplier documents<br/>• Risk data<br/>• Sanctions lists"]
  ING["<b>② Ingest</b><br/>• Stage uploads<br/>• Marketplace data"]
  STO["<b>③ Store & transform</b><br/>• Supplier master"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - certificates<br/>• Cortex Agent - risk screening"]
  SRV["<b>⑤ Serve</b><br/>• Procurement workflow via MCP"]
  CON["<b>⑥ Consume</b><br/>• Procurement<br/>• Compliance"]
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

<a class="sf-board-link" href="../../app/board.html?board=supply-chain-ops&amp;uc=supplier-onboarding">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`AI Functions`](../products/ai-functions.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | AI_EXTRACT - certificates · Cortex Agent - risk screening |
| KPIs | Onboarding time · Risk incidents |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)

## Inventory optimization assistant { #inventory-optimization }

**Problem.** Planners balance service levels and working capital with spreadsheets.

**Value.** Forecast-driven safety stock, with agent explanations and what-if simulation.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Inventory<br/>• Demand history<br/>• Lead times"]
  ING["<b>② Ingest</b><br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Supply marts"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML FORECAST<br/>• Code sandbox - optimization<br/>• Cortex Agent - planner"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Planning app"]
  CON["<b>⑥ Consume</b><br/>• Supply planners"]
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

<a class="sf-board-link" href="../../app/board.html?board=supply-chain-ops&amp;uc=inventory-optimization">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | Snowflake ML FORECAST · Code sandbox - optimization · Cortex Agent - planner |
| KPIs | Inventory turns · Fill rate |

**Related quickstarts**

- [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html)

## Disruption war room { #disruption-war-room }

**Problem.** Disruption impact analysis takes days.

**Value.** Event-triggered impact quantification and scenario simulation.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Risk feeds<br/>• ERP orders<br/>• BOM"]
  ING["<b>② Ingest</b><br/>• Openflow Endpoints"]
  STO["<b>③ Store & transform</b><br/>• Supply tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Agent - impact<br/>• Code sandbox - optimization"]
  SRV["<b>⑤ Serve</b><br/>• CoWork war room"]
  CON["<b>⑥ Consume</b><br/>• Supply planners"]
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

<a class="sf-board-link" href="../../app/board.html?board=supply-chain-ops&amp;uc=disruption-war-room">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Openflow`](../products/openflow.md) |
| Cortex AI & ML | Cortex Agent - impact · Code sandbox - optimization |
| KPIs | Time to impact |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/supply-chain.md).
