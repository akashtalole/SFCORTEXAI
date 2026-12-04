# Business-function reference architectures

**8 business functions · 25 use cases.** Each is drawn on the same [swim-lane framework](../reference-architectures/framework.md) and mapped to Snowflake products, patterns and official quickstarts. Use the [Use-case explorer](../explorer.md) to filter by product.

| Domain | Use cases |
|---|---|
| :material-finance: **[Finance & FP&A](finance.md)** | [FP&A planning co-pilot](finance.md#fpa-copilot) · [Accounts payable invoice automation](finance.md#invoice-ap-automation) · [Spend & contract compliance analytics](finance.md#spend-analytics) · [Internal audit & SOX evidence assistant](finance.md#audit-evidence) |
| :material-account-group: **[HR & People](hr.md)** | [Employee policy & benefits assistant](hr.md#hr-policy-assistant) · [Workforce & attrition analytics](hr.md#workforce-analytics) · [Skills-based internal mobility & recruiting](hr.md#talent-matching) |
| :material-bullhorn: **[Sales & Marketing](sales-marketing.md)** | [Account research & meeting prep agent](sales-marketing.md#account-research) · [Lead scoring & next-best-action](sales-marketing.md#lead-scoring) · [Governed marketing content generation](sales-marketing.md#content-generation) |
| :material-headset: **[Customer Service & Support](customer-service.md)** | [Real-time agent assist & after-call summaries](customer-service.md#agent-assist) · [100% interaction QA & compliance scoring](customer-service.md#qa-compliance) · [Resolution agent with governed actions](customer-service.md#resolution-actions) |
| :material-scale-balance: **[Legal, Risk & Compliance](legal-compliance.md)** | [Contract intelligence & obligation tracking](legal-compliance.md#contract-intelligence) · [Regulatory change management](legal-compliance.md#reg-change) · [eDiscovery & investigation triage](legal-compliance.md#ediscovery) |
| :material-security: **[IT, Security & SOC](it-security.md)** | [SOC threat-hunting co-pilot](it-security.md#soc-copilot) · [IT service desk triage & resolution](it-security.md#itsm-triage) · [AI usage control tower](it-security.md#ai-governance-tower) |
| :material-truck: **[Supply Chain & Procurement](supply-chain-ops.md)** | [Supplier onboarding & risk screening](supply-chain-ops.md#supplier-onboarding) · [Inventory optimization assistant](supply-chain-ops.md#inventory-optimization) · [Disruption war room](supply-chain-ops.md#disruption-war-room) |
| :material-database-cog: **[Data & Analytics Platform](data-platform.md)** | [Enterprise self-service analytics](data-platform.md#self-service-analytics) · [AI-generated data catalog & documentation](data-platform.md#data-catalog-enrichment) · [Self-healing pipelines](data-platform.md#pipeline-reliability) |

## Pattern coverage

| Domain | RAG over documents | Conversational analytics (text-to-SQL) | Document & text intelligence | Agentic multi-tool | Multimodal (audio, image, video) | Predictive ML + GenAI | Real-time / event-driven AI |
|---|---|---|---|---|---|---|---|
| [Finance & FP&A](finance.md) | 2 | 3 | 2 | 3 |  | 1 |  |
| [HR & People](hr.md) | 2 | 2 | 1 |  |  | 1 |  |
| [Sales & Marketing](sales-marketing.md) | 2 | 1 | 2 | 1 |  | 1 |  |
| [Customer Service & Support](customer-service.md) | 1 |  | 1 | 1 | 2 |  |  |
| [Legal, Risk & Compliance](legal-compliance.md) | 3 |  | 2 | 2 |  |  |  |
| [IT, Security & SOC](it-security.md) | 1 | 2 | 1 | 3 |  |  | 1 |
| [Supply Chain & Procurement](supply-chain-ops.md) |  |  | 1 | 3 |  | 1 | 1 |
| [Data & Analytics Platform](data-platform.md) |  | 1 | 1 | 2 |  |  | 1 |

## Product coverage

| Product | Use cases |
|---|---|
| [Cortex Agents](../products/cortex-agents.md) | 16 |
| [Openflow](../products/openflow.md) | 16 |
| [AI Functions](../products/ai-functions.md) | 14 |
| [Snowflake CoWork](../products/cowork.md) | 11 |
| [Managed MCP Servers](../products/managed-mcp.md) | 11 |
| [Cortex Search](../products/cortex-search.md) | 10 |
| [Cortex Analyst](../products/cortex-analyst.md) | 9 |
| [Semantic Views](../products/semantic-views.md) | 9 |
| [Snowflake ML](../products/snowflake-ml.md) | 4 |
| [MCP Gateway](../products/mcp-gateway.md) | 4 |
| [Marketplace, Sharing & Clean Rooms](../products/marketplace-sharing.md) | 4 |
| [Horizon Governance](../products/horizon.md) | 3 |
| [Snowpipe Streaming](../products/snowpipe-streaming.md) | 3 |
| [Dynamic Tables](../products/dynamic-tables.md) | 2 |
| [Streamlit in Snowflake](../products/streamlit.md) | 2 |
| [Snowflake CoCo](../products/coco.md) | 2 |
| [Cortex AI Guardrails](../products/guardrails.md) | 1 |
| [Agents REST API](../products/agents-rest-api.md) | 1 |
| [Iceberg Tables](../products/iceberg.md) | 1 |
| [Cortex AI Gateway](../products/ai-gateway.md) | 1 |
| [AI Observability & Evals](../products/ai-observability.md) | 1 |
| [dbt Projects on Snowflake](../products/dbt-projects.md) | 1 |
