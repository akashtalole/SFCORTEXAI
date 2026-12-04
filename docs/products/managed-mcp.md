# Managed MCP Servers

Exposes Search, Analyst, Agents, SQL and UDFs to MCP clients.

[:octicons-book-24: Learn more](../orchestration/mcp.md) · [:material-filter: Open in explorer](../explorer.md#product=managed-mcp)

**41 use cases** use Managed MCP Servers.

## Industry use cases (22)

| Use case | Domain | Also uses |
|---|---|---|
| [Recall & field-issue investigation](../industries/automotive-mobility.md#recall-investigation) | Automotive & Mobility | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Energy trading desk analyst](../industries/energy-utilities.md#trading-analyst) | Energy & Utilities | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Outage response & customer communications](../industries/energy-utilities.md#outage-comms) | Energy & Utilities | Cortex Agents, AI Functions, Snowpipe Streaming, Dynamic Tables, Marketplace, Sharing & Clean Rooms |
| [AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Player feedback & sentiment intelligence](../industries/gaming.md#player-feedback) | Gaming & Interactive Entertainment | AI Functions, Openflow, Snowpipe Streaming |
| [Commercial underwriting submission triage](../industries/insurance.md#underwriting-triage) | Insurance | Cortex Agents, AI Functions, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms |
| [Agent onboarding, contracting & licensing automation](../industries/insurance-distribution.md#contracting-licensing) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, AI Functions, Openflow, Streamlit in Snowflake, MCP Gateway |
| [New-business case status & NIGO resolution agent](../industries/insurance-distribution.md#case-status-nigo) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, AI Functions, Openflow, Dynamic Tables, Agents REST API |
| [Shipment exception management agent](../industries/logistics-transportation.md#shipment-exceptions) | Logistics & Transportation | Cortex Agents, AI Functions, Snowflake ML, Openflow, Snowpipe Streaming |
| [Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance) | Manufacturing & Industrial | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Snowflake ML |
| [Supplier risk & disruption response](../industries/manufacturing.md#supply-disruption) | Manufacturing & Industrial | Cortex Agents, Snowflake CoWork, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms |
| [Campaign performance agent](../industries/media-advertising.md#campaign-agent) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions |
| [Natural-language audience & clean-room insights](../industries/media-advertising.md#audience-insights) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms |
| [Asset integrity & corrosion management](../industries/natural-resources.md#asset-integrity) | Mining, Oil & Gas | Cortex Agents, AI Functions, Snowflake ML, Snowpipe Streaming, MCP Gateway |
| [Expertise & knowledge reuse finder](../industries/professional-services.md#expertise-finder) | Professional Services | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Real-time recommendations & agentic commerce](../industries/retail-cpg.md#realtime-reco) | Retail & Consumer Goods | Cortex Agents, Cortex Search, Snowflake ML, Openflow, Snowpipe Streaming |
| [Retail intelligence agent for business users](../industries/retail-cpg.md#retail-intelligence-agent) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Product-qualified leads & expansion signals](../industries/technology-saas.md#product-qualified-leads) | Technology & SaaS | Cortex Agents, Cortex Analyst, Semantic Views, Snowflake ML, Openflow |
| [Sales call & pipeline intelligence](../industries/technology-saas.md#sales-intelligence) | Technology & SaaS | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions |
| [B2B quote & solution assistant](../industries/telecom.md#b2b-quote-assistant) | Telecommunications | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Disruption re-accommodation agent](../industries/travel-hospitality.md#disruption-reaccommodation) | Travel & Hospitality | Cortex Agents, Snowpipe Streaming, Dynamic Tables, MCP Gateway |

## Function use cases (15)

| Use case | Domain | Also uses |
|---|---|---|
| [Resolution agent with governed actions](../functions/customer-service.md#resolution-actions) | Customer Service & Support | Cortex Agents, Openflow, MCP Gateway |
| [Data quality triage agent](../functions/data-platform.md#dq-agent) | Data & Analytics Platform | Cortex Agents, AI Functions, Horizon Governance |
| [Enterprise self-service analytics](../functions/data-platform.md#self-service-analytics) | Data & Analytics Platform | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views |
| [Self-healing pipelines](../functions/data-platform.md#pipeline-reliability) | Data & Analytics Platform | Cortex Agents, Snowflake CoCo |
| [Accounts payable invoice automation](../functions/finance.md#invoice-ap-automation) | Finance & FP&A | Cortex Agents, AI Functions, Openflow, Dynamic Tables, Streamlit in Snowflake |
| [Cash application & collections](../functions/finance.md#cash-application) | Finance & FP&A | Cortex Agents, AI Functions, Openflow, Streamlit in Snowflake, MCP Gateway |
| [Employee policy & benefits assistant](../functions/hr.md#hr-policy-assistant) | HR & People | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [IT service desk triage & resolution](../functions/it-security.md#itsm-triage) | IT, Security & SOC | Cortex Agents, Cortex Search, AI Functions, Openflow, MCP Gateway |
| [SOC threat-hunting co-pilot](../functions/it-security.md#soc-copilot) | IT, Security & SOC | Cortex Agents, Cortex Analyst, Semantic Views, AI Functions, Snowpipe Streaming |
| [Vulnerability prioritization agent](../functions/it-security.md#vuln-prioritization) | IT, Security & SOC | Cortex Agents, Cortex Search, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms |
| [Regulatory change management](../functions/legal-compliance.md#reg-change) | Legal, Risk & Compliance | Cortex Agents, Snowflake CoWork, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms |
| [Product feedback synthesis](../functions/product-rnd.md#feature-feedback) | Product & R&D | Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions, Openflow |
| [Account research & meeting prep agent](../functions/sales-marketing.md#account-research) | Sales & Marketing | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Governed marketing content generation](../functions/sales-marketing.md#content-generation) | Sales & Marketing | Cortex Search, AI Functions, Openflow |
| [Supplier onboarding & risk screening](../functions/supply-chain-ops.md#supplier-onboarding) | Supply Chain & Procurement | Cortex Agents, AI Functions, Marketplace, Sharing & Clean Rooms |

## CoCo use cases (2)

| Use case | Domain | Also uses |
|---|---|---|
| [Expose an agent through a managed MCP server](../coco/ai-apps-agents.md#coco-mcp-server) | CoCo · AI apps & agents | Cortex Agents, Snowflake CoCo |
| [Morning data-health digest automation](../coco/operations-reliability.md#coco-data-health-email) | CoCo · Operations & reliability | Snowflake CoCo |

## Blueprint use cases (2)

| Use case | Domain | Also uses |
|---|---|---|
| [Cross-platform enterprise copilot](../use-cases/cross-platform-copilot.md) | Cross-industry | Cortex Agents, Horizon Governance |
| [Agent products in the Marketplace](../use-cases/marketplace-agents.md) | Data providers | Cortex Agents, Snowflake CoWork, Semantic Views, Cortex Search, Marketplace, Sharing & Clean Rooms |
