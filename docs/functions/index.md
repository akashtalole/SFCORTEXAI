# Business-function reference architectures

**11 business functions · 44 use cases.** Each is drawn on the same [swim-lane framework](../reference-architectures/framework.md) and mapped to Snowflake products, patterns and official quickstarts. Use the [Use-case explorer](../explorer.md) to filter by product.

| Domain | Use cases |
|---|---|
| :material-finance: **[Finance & FP&A](finance.md)** | [FP&A planning co-pilot](finance.md#fpa-copilot) · [Accounts payable invoice automation](finance.md#invoice-ap-automation) · [Spend & contract compliance analytics](finance.md#spend-analytics) · [Internal audit & SOX evidence assistant](finance.md#audit-evidence) · [Cash application & collections](finance.md#cash-application) |
| :material-account-group: **[HR & People](hr.md)** | [Employee policy & benefits assistant](hr.md#hr-policy-assistant) · [Workforce & attrition analytics](hr.md#workforce-analytics) · [Skills-based internal mobility & recruiting](hr.md#talent-matching) · [Skills inference & learning recommendations](hr.md#skills-learning) |
| :material-bullhorn: **[Sales & Marketing](sales-marketing.md)** | [Account research & meeting prep agent](sales-marketing.md#account-research) · [Lead scoring & next-best-action](sales-marketing.md#lead-scoring) · [Governed marketing content generation](sales-marketing.md#content-generation) · [Marketing mix & budget co-pilot](sales-marketing.md#marketing-mix) · [Competitive intelligence digest](sales-marketing.md#competitive-intel) |
| :material-headset: **[Customer Service & Support](customer-service.md)** | [Real-time agent assist & after-call summaries](customer-service.md#agent-assist) · [100% interaction QA & compliance scoring](customer-service.md#qa-compliance) · [Resolution agent with governed actions](customer-service.md#resolution-actions) · [Voice-of-customer call analytics](customer-service.md#voice-analytics) |
| :material-scale-balance: **[Legal, Risk & Compliance](legal-compliance.md)** | [Contract intelligence & obligation tracking](legal-compliance.md#contract-intelligence) · [Regulatory change management](legal-compliance.md#reg-change) · [eDiscovery & investigation triage](legal-compliance.md#ediscovery) · [Privacy DSAR fulfilment](legal-compliance.md#privacy-dsar) |
| :material-security: **[IT, Security & SOC](it-security.md)** | [SOC threat-hunting co-pilot](it-security.md#soc-copilot) · [IT service desk triage & resolution](it-security.md#itsm-triage) · [AI usage control tower](it-security.md#ai-governance-tower) · [Vulnerability prioritization agent](it-security.md#vuln-prioritization) · [Access certification assistant](it-security.md#access-review) |
| :material-truck: **[Supply Chain & Procurement](supply-chain-ops.md)** | [Supplier onboarding & risk screening](supply-chain-ops.md#supplier-onboarding) · [Inventory optimization assistant](supply-chain-ops.md#inventory-optimization) · [Disruption war room](supply-chain-ops.md#disruption-war-room) |
| :material-database-cog: **[Data & Analytics Platform](data-platform.md)** | [Enterprise self-service analytics](data-platform.md#self-service-analytics) · [AI-generated data catalog & documentation](data-platform.md#data-catalog-enrichment) · [Self-healing pipelines](data-platform.md#pipeline-reliability) · [Data quality triage agent](data-platform.md#dq-agent) · [Snowflake FinOps agent](data-platform.md#finops-agent) |
| :material-cart-arrow-down: **[Procurement & Sourcing](procurement.md)** | [Supplier bid evaluation](procurement.md#rfp-evaluation) · [Supplier risk monitoring](procurement.md#supplier-risk) · [Negotiation preparation brief](procurement.md#negotiation-prep) |
| :material-leaf: **[ESG & Sustainability](esg-sustainability.md)** | [Scope 3 emissions estimation](esg-sustainability.md#scope3-emissions) · [ESG disclosure drafting (CSRD / ISSB)](esg-sustainability.md#esg-disclosure) · [Supplier ESG screening](esg-sustainability.md#supplier-esg) |
| :material-flask-outline: **[Product & R&D](product-rnd.md)** | [Product feedback synthesis](product-rnd.md#feature-feedback) · [Experimentation analyst](product-rnd.md#experiment-analysis) · [Patent & prior-art landscape](product-rnd.md#patent-landscape) |

## Pattern coverage

| Domain | RAG over documents | Conversational analytics (text-to-SQL) | Document & text intelligence | Agentic multi-tool | Multimodal (audio, image, video) | Predictive ML + GenAI | Real-time / event-driven AI |
|---|---|---|---|---|---|---|---|
| [Finance & FP&A](finance.md) | 2 | 3 | 3 | 4 |  | 1 |  |
| [HR & People](hr.md) | 3 | 2 | 1 |  |  | 2 |  |
| [Sales & Marketing](sales-marketing.md) | 3 | 2 | 3 | 2 |  | 2 |  |
| [Customer Service & Support](customer-service.md) | 1 | 1 | 1 | 1 | 3 |  |  |
| [Legal, Risk & Compliance](legal-compliance.md) | 3 | 1 | 2 | 3 |  |  |  |
| [IT, Security & SOC](it-security.md) | 2 | 3 | 1 | 5 |  | 1 | 1 |
| [Supply Chain & Procurement](supply-chain-ops.md) |  |  | 1 | 3 |  | 1 | 1 |
| [Data & Analytics Platform](data-platform.md) |  | 3 | 1 | 4 |  | 1 | 1 |
| [Procurement & Sourcing](procurement.md) | 2 | 1 | 1 | 2 |  | 1 |  |
| [ESG & Sustainability](esg-sustainability.md) | 2 | 2 | 2 | 1 |  |  |  |
| [Product & R&D](product-rnd.md) | 2 | 2 |  | 1 |  | 1 |  |

## Product coverage

| Product | Use cases |
|---|---|
| [Cortex Agents](../products/cortex-agents.md) | 28 |
| [Openflow](../products/openflow.md) | 27 |
| [AI Functions](../products/ai-functions.md) | 26 |
| [Snowflake CoWork](../products/cowork.md) | 21 |
| [Cortex Analyst](../products/cortex-analyst.md) | 18 |
| [Semantic Views](../products/semantic-views.md) | 18 |
| [Cortex Search](../products/cortex-search.md) | 18 |
| [Managed MCP Servers](../products/managed-mcp.md) | 15 |
| [Marketplace, Sharing & Clean Rooms](../products/marketplace-sharing.md) | 10 |
| [Snowflake ML](../products/snowflake-ml.md) | 8 |
| [Streamlit in Snowflake](../products/streamlit.md) | 7 |
| [MCP Gateway](../products/mcp-gateway.md) | 6 |
| [Horizon Governance](../products/horizon.md) | 6 |
| [Snowpipe Streaming](../products/snowpipe-streaming.md) | 4 |
| [Dynamic Tables](../products/dynamic-tables.md) | 2 |
| [Agents REST API](../products/agents-rest-api.md) | 2 |
| [Snowflake CoCo](../products/coco.md) | 2 |
| [Cortex AI Guardrails](../products/guardrails.md) | 1 |
| [Iceberg Tables](../products/iceberg.md) | 1 |
| [Cortex AI Gateway](../products/ai-gateway.md) | 1 |
| [AI Observability & Evals](../products/ai-observability.md) | 1 |
| [dbt Projects on Snowflake](../products/dbt-projects.md) | 1 |
