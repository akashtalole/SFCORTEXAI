# IT, Security & SOC

Security analytics, IT operations and data-platform operations use cases.

<a class="md-button md-button--primary" href="../../app/board.html?board=it-security">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [SOC threat-hunting co-pilot](#soc-copilot) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [IT service desk triage & resolution](#itsm-triage) | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [AI usage control tower](#ai-governance-tower) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Vulnerability prioritization agent](#vuln-prioritization) | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) |
| [Access certification assistant](#access-review) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L1 · Recommend | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

## SOC threat-hunting co-pilot { #soc-copilot }

**Problem.** Analysts write complex queries over huge log volumes during investigations.

**Value.** Natural-language hunting over a security semantic model, with enrichment and an incident narrative.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• EDR / firewall logs<br/>• Identity logs<br/>• Threat intel"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Marketplace data - threat intel"]
  STO["<b>③ Store & transform</b><br/>• Security data lake - Iceberg"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - security events<br/>• Cortex Agent - hunt<br/>• Code sandbox - detections<br/>• AI_COMPLETE - incident narrative"]
  SRV["<b>⑤ Serve</b><br/>• SOC console<br/>• SOAR via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• SOC analysts"]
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

<a class="sf-board-link" href="../../app/board.html?board=it-security&amp;uc=soc-copilot">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) [`Iceberg Tables`](../products/iceberg.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | Semantic view - security events · Cortex Agent - hunt · Code sandbox - detections · AI_COMPLETE - incident narrative |
| KPIs | MTTD · MTTR · Analyst queries per incident |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## IT service desk triage & resolution { #itsm-triage }

**Problem.** Tickets are misrouted, and known fixes are re-discovered.

**Value.** Classify and route tickets, suggest fixes from resolved tickets, and auto-resolve simple requests.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• ITSM tickets<br/>• KB<br/>• CMDB"]
  ING["<b>② Ingest</b><br/>• Openflow - ServiceNow"]
  STO["<b>③ Store & transform</b><br/>• Ticket tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - routing<br/>• Cortex Search - resolved tickets<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• ITSM via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• IT support"]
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

<a class="sf-board-link" href="../../app/board.html?board=it-security&amp;uc=itsm-triage">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | AI_CLASSIFY - routing · Cortex Search - resolved tickets · Cortex Agent |
| KPIs | Mean time to resolve · Auto-resolution rate |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

## AI usage control tower { #ai-governance-tower }

**Problem.** AI usage spreads across tools without central visibility.

**Value.** Monitor gateway, agent and MCP telemetry. Recommend and enforce cost, security and quality policies.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• AI Gateway usage<br/>• Agent usage<br/>• Observability events"]
  ING["<b>② Ingest</b><br/>• ACCOUNT_USAGE views"]
  STO["<b>③ Store & transform</b><br/>• Dynamic Tables - ai-ops"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - AI ops<br/>• Cortex Agents - FinOps and security"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Admin app"]
  CON["<b>⑥ Consume</b><br/>• CISO<br/>• Platform owners"]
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

<a class="sf-board-link" href="../../app/board.html?board=it-security&amp;uc=ai-governance-tower">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Dynamic Tables`](../products/dynamic-tables.md) [`Cortex AI Gateway`](../products/ai-gateway.md) [`AI Observability & Evals`](../products/ai-observability.md) |
| Cortex AI & ML | Semantic view - AI ops · Cortex Agents - FinOps and security |
| KPIs | Unmanaged agents · AI spend per outcome |

**Related quickstarts**

- [Cortex AI Cost Dashboard](https://www.snowflake.com/en/developers/guides/ai-cost-dashboard/)
- [AI Guardrails with Snowflake Cortex REST API](https://www.snowflake.com/en/developers/guides/cortex-rest-api-guardrails/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/ai-control-tower.md).

## Vulnerability prioritization agent { #vuln-prioritization }

**Problem.** Scanners produce thousands of CVEs, and teams patch by CVSS alone.

**Value.** Combine exploit intelligence, asset criticality and exposure to rank fixes and draft tickets.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Scanner findings<br/>• Asset inventory<br/>• Threat intel (Marketplace)"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Marketplace"]
  STO["<b>③ Store & transform</b><br/>• Security data lake"]
  AI["<b>④ Cortex AI & ML</b><br/>• Snowflake ML - exploit likelihood<br/>• Cortex Search - advisories<br/>• Cortex Agent - vuln analyst"]
  SRV["<b>⑤ Serve</b><br/>• ITSM via MCP gateway"]
  CON["<b>⑥ Consume</b><br/>• Vulnerability management"]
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

<a class="sf-board-link" href="../../app/board.html?board=it-security&amp;uc=vuln-prioritization">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Managed MCP Servers`](../products/managed-mcp.md) [`MCP Gateway`](../products/mcp-gateway.md) |
| Cortex AI & ML | Snowflake ML - exploit likelihood · Cortex Search - advisories · Cortex Agent - vuln analyst |
| KPIs | Mean time to remediate critical · Risk reduced |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Access certification assistant { #access-review }

**Problem.** Managers rubber-stamp quarterly access reviews.

**Value.** Summarize each user's access, flag toxic combinations and unused privileges, and recommend revocations.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• GRANTS_TO_USERS / IdP groups<br/>• Login history<br/>• SoD rules"]
  ING["<b>② Ingest</b><br/>• ACCOUNT_USAGE views<br/>• Openflow - IdP"]
  STO["<b>③ Store & transform</b><br/>• Access tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - entitlements<br/>• Cortex Agent - reviewer assistant"]
  SRV["<b>⑤ Serve</b><br/>• Review Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Managers<br/>• IAM team"]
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

<a class="sf-board-link" href="../../app/board.html?board=it-security&amp;uc=access-review">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | Semantic view - entitlements · Cortex Agent - reviewer assistant |
| KPIs | Revocation rate · Review completion time |

**Related quickstarts**

- [Getting Started with Horizon Data Governance](https://github.com/Snowflake-Labs/sfguide-getting-started-with-horizon-data-governance-in-snowflake)
