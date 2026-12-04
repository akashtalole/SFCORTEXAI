# Cortex Agents

Managed agent runtime. An orchestrator LLM plans and calls tools under the caller's RBAC.

[:octicons-book-24: Learn more](../agents/cortex-agents.md) · [:material-filter: Open in explorer](../explorer.md#product=cortex-agents)

**78 use cases** use Cortex Agents.

## Industry use cases (44)

| Use case | Domain | Also uses |
|---|---|---|
| [Agronomy & yield advisor](../industries/agriculture-food.md#yield-advisor) | Agriculture & Food | Cortex Search, Snowflake ML, Snowpipe Streaming, Marketplace, Sharing & Clean Rooms, Agents REST API |
| [Food safety & traceability investigations](../industries/agriculture-food.md#food-safety-trace) | Agriculture & Food | Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions, Marketplace, Sharing & Clean Rooms |
| [Connected-vehicle diagnostics assistant](../industries/automotive-mobility.md#connected-vehicle) | Automotive & Mobility | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Snowflake ML |
| [Dealer service advisor co-pilot](../industries/automotive-mobility.md#dealer-service) | Automotive & Mobility | Cortex Analyst, Semantic Views, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms |
| [Student success & early-alert agent](../industries/education.md#student-success) | Education | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML, Openflow |
| [Outage response & customer communications](../industries/energy-utilities.md#outage-comms) | Energy & Utilities | AI Functions, Snowpipe Streaming, Dynamic Tables, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Predictive grid maintenance](../industries/energy-utilities.md#grid-maintenance) | Energy & Utilities | Snowflake CoWork, Cortex Search, AI Functions, Snowflake ML, Openflow |
| [Regulatory filings & ESG reporting assistant](../industries/energy-utilities.md#regulatory-esg) | Energy & Utilities | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage) | Financial Services (Banking & Capital Markets) | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, AI Functions |
| [Commercial credit memo generation](../industries/financial-services.md#credit-memo) | Financial Services (Banking & Capital Markets) | AI Functions, Openflow, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Liquidity, risk & regulatory reporting assistant](../industries/financial-services.md#liquidity-regulatory) | Financial Services (Banking & Capital Markets) | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Snowflake ML |
| [Research, filings & earnings-call intelligence](../industries/financial-services.md#research-intelligence) | Financial Services (Banking & Capital Markets) | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, AI Functions |
| [Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor) | Financial Services (Banking & Capital Markets) | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, AI Functions |
| [Live-ops & economy analyst agent](../industries/gaming.md#liveops-analyst) | Gaming & Interactive Entertainment | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML, Snowpipe Streaming |
| [Clinical trial design & site-selection assistant](../industries/healthcare-life-sciences.md#clinical-trials) | Healthcare & Life Sciences | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center) | Healthcare & Life Sciences | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, AI Functions |
| [Prior-authorization review automation](../industries/healthcare-life-sciences.md#prior-auth) | Healthcare & Life Sciences | Cortex Search, AI Functions, Openflow |
| [Claims fraud detection & SIU referral](../industries/insurance.md#fraud-siu) | Insurance | AI Functions, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms |
| [Claims intake & adjudication agent](../industries/insurance.md#claims-agent) | Insurance | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, AI Functions |
| [Commercial underwriting submission triage](../industries/insurance.md#underwriting-triage) | Insurance | AI Functions, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Policyholder service assistant](../industries/insurance.md#policy-servicing) | Insurance | Cortex Analyst, Semantic Views, Cortex Search, AI Functions, Openflow |
| [Shipment exception management agent](../industries/logistics-transportation.md#shipment-exceptions) | Logistics & Transportation | AI Functions, Snowflake ML, Openflow, Snowpipe Streaming, Dynamic Tables |
| [Golden batch & process optimization](../industries/manufacturing.md#golden-batch) | Manufacturing & Industrial | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML, Openflow |
| [Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance) | Manufacturing & Industrial | Cortex Analyst, Semantic Views, Cortex Search, Snowflake ML, Openflow |
| [Supplier risk & disruption response](../industries/manufacturing.md#supply-disruption) | Manufacturing & Industrial | Snowflake CoWork, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Campaign performance agent](../industries/media-advertising.md#campaign-agent) | Media, Advertising & Entertainment | Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions, Snowflake ML |
| [Natural-language audience & clean-room insights](../industries/media-advertising.md#audience-insights) | Media, Advertising & Entertainment | Snowflake CoWork, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Constituent services assistant](../industries/public-sector.md#constituent-services) | Public Sector | Cortex Analyst, Semantic Views, Cortex Search, Openflow, Agents REST API |
| [Grants & procurement document review](../industries/public-sector.md#grants-procurement) | Public Sector | Cortex Search, AI Functions |
| [Policy research & legislative analysis agent](../industries/public-sector.md#policy-research) | Public Sector | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Demand forecasting with explainable narratives](../industries/retail-cpg.md#demand-forecast) | Retail & Consumer Goods | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML, Openflow |
| [Real-time recommendations & agentic commerce](../industries/retail-cpg.md#realtime-reco) | Retail & Consumer Goods | Cortex Search, Snowflake ML, Openflow, Snowpipe Streaming, Managed MCP Servers |
| [Retail intelligence agent for business users](../industries/retail-cpg.md#retail-intelligence-agent) | Retail & Consumer Goods | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Store operations assistant](../industries/retail-cpg.md#store-ops-assistant) | Retail & Consumer Goods | Cortex Analyst, Semantic Views, Cortex Search, Openflow, Agents REST API |
| [AI control tower (FinOps & security for agents)](../industries/technology-saas.md#ai-control-tower) | Technology & SaaS | Snowflake CoWork, Cortex Analyst, Semantic Views, Dynamic Tables, Cortex AI Gateway |
| [Embedded "ask your data" for SaaS tenants](../industries/technology-saas.md#embedded-analytics) | Technology & SaaS | Cortex Analyst, Semantic Views, Snowpipe Streaming, Agents REST API, Horizon Governance |
| [Sales call & pipeline intelligence](../industries/technology-saas.md#sales-intelligence) | Technology & SaaS | Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions, Openflow |
| [Support ticket deflection & agent assist](../industries/technology-saas.md#support-deflection) | Technology & SaaS | Cortex Search, AI Functions, Openflow |
| [Billing dispute resolution assistant](../industries/telecom.md#telco-billing-disputes) | Telecommunications | Cortex Analyst, Semantic Views, Openflow, Snowpipe Streaming, Agents REST API |
| [Care analytics & churn prevention](../industries/telecom.md#churn-care) | Telecommunications | AI Functions, Snowflake ML, Openflow, Agents REST API |
| [Field technician co-pilot](../industries/telecom.md#field-tech) | Telecommunications | Cortex Analyst, Semantic Views, Cortex Search, Openflow, Agents REST API |
| [Network operations assistant](../industries/telecom.md#network-ops) | Telecommunications | Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions, Snowpipe Streaming |
| [Disruption re-accommodation agent](../industries/travel-hospitality.md#disruption-reaccommodation) | Travel & Hospitality | Snowpipe Streaming, Dynamic Tables, Managed MCP Servers, MCP Gateway |
| [Revenue management co-pilot](../industries/travel-hospitality.md#revenue-copilot) | Travel & Hospitality | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML, Openflow |

## Function use cases (16)

| Use case | Domain | Also uses |
|---|---|---|
| [Resolution agent with governed actions](../functions/customer-service.md#resolution-actions) | Customer Service & Support | Openflow, Managed MCP Servers, MCP Gateway |
| [Enterprise self-service analytics](../functions/data-platform.md#self-service-analytics) | Data & Analytics Platform | Snowflake CoWork, Cortex Analyst, Semantic Views, Managed MCP Servers |
| [Self-healing pipelines](../functions/data-platform.md#pipeline-reliability) | Data & Analytics Platform | Snowflake CoCo, Managed MCP Servers |
| [Accounts payable invoice automation](../functions/finance.md#invoice-ap-automation) | Finance & FP&A | AI Functions, Openflow, Dynamic Tables, Streamlit in Snowflake, Managed MCP Servers |
| [FP&A planning co-pilot](../functions/finance.md#fpa-copilot) | Finance & FP&A | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML, Openflow |
| [Internal audit & SOX evidence assistant](../functions/finance.md#audit-evidence) | Finance & FP&A | Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Employee policy & benefits assistant](../functions/hr.md#hr-policy-assistant) | HR & People | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [AI usage control tower](../functions/it-security.md#ai-governance-tower) | IT, Security & SOC | Snowflake CoWork, Cortex Analyst, Semantic Views, Dynamic Tables, Cortex AI Gateway |
| [IT service desk triage & resolution](../functions/it-security.md#itsm-triage) | IT, Security & SOC | Cortex Search, AI Functions, Openflow, Managed MCP Servers, MCP Gateway |
| [SOC threat-hunting co-pilot](../functions/it-security.md#soc-copilot) | IT, Security & SOC | Cortex Analyst, Semantic Views, AI Functions, Snowpipe Streaming, Iceberg Tables |
| [Contract intelligence & obligation tracking](../functions/legal-compliance.md#contract-intelligence) | Legal, Risk & Compliance | Snowflake CoWork, Cortex Search, AI Functions, Openflow |
| [Regulatory change management](../functions/legal-compliance.md#reg-change) | Legal, Risk & Compliance | Snowflake CoWork, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Account research & meeting prep agent](../functions/sales-marketing.md#account-research) | Sales & Marketing | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Disruption war room](../functions/supply-chain-ops.md#disruption-war-room) | Supply Chain & Procurement | Snowflake CoWork, Openflow |
| [Inventory optimization assistant](../functions/supply-chain-ops.md#inventory-optimization) | Supply Chain & Procurement | Snowflake CoWork, Snowflake ML, Openflow |
| [Supplier onboarding & risk screening](../functions/supply-chain-ops.md#supplier-onboarding) | Supply Chain & Procurement | AI Functions, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |

## CoCo use cases (5)

| Use case | Domain | Also uses |
|---|---|---|
| [Build a Cortex Agent end to end from the terminal](../coco/ai-apps-agents.md#coco-build-agent) | CoCo · AI apps & agents | Snowflake CoCo, Cortex Analyst, Semantic Views, Cortex Search |
| [Create and run an agent evaluation suite](../coco/ai-apps-agents.md#coco-agent-evals) | CoCo · AI apps & agents | Snowflake CoCo, AI Observability & Evals |
| [Expose an agent through a managed MCP server](../coco/ai-apps-agents.md#coco-mcp-server) | CoCo · AI apps & agents | Snowflake CoCo, Managed MCP Servers |
| [Generate a Streamlit app on top of an agent or semantic view](../coco/ai-apps-agents.md#coco-streamlit-app) | CoCo · AI apps & agents | Snowflake CoCo, Cortex Analyst, Semantic Views, Streamlit in Snowflake, Agents REST API |
| [Analyze and control AI spend](../coco/performance-cost.md#coco-ai-spend) | CoCo · Performance & cost (FinOps) | Snowflake CoCo, Cortex AI Gateway |

## Blueprint use cases (13)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: LLMOps (CI/CD, evals & promotion)](../build/llmops-cicd.md) | Build guide | Snowflake CoCo, Semantic Views, Streamlit in Snowflake, AI Observability & Evals, Horizon Governance |
| [Build: agent with governed actions](../build/agent-with-actions.md) | Build guide | Snowflake CoWork, Cortex Analyst, Cortex Search, Streamlit in Snowflake, MCP Gateway |
| [Build: customer-facing agent app (REST API)](../build/external-agent-app.md) | Build guide | Cortex Analyst, Semantic Views, Cortex Search, Agents REST API, Horizon Governance |
| [Cross-platform enterprise copilot](../use-cases/cross-platform-copilot.md) | Cross-industry | Managed MCP Servers, Horizon Governance |
| [Customer 360 resolution agent with actions](../use-cases/customer-360-actions.md) | Customer service | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, MCP Gateway |
| [Self-healing data pipelines](../use-cases/self-healing-pipelines.md) | Data platform | Snowflake CoCo, Cortex Search, dbt Projects on Snowflake, Cortex AI Gateway, Horizon Governance |
| [Agent products in the Marketplace](../use-cases/marketplace-agents.md) | Data providers | Snowflake CoWork, Semantic Views, Cortex Search, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Autonomous financial close & variance analysis](../use-cases/financial-close.md) | Finance | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Cortex AI Gateway |
| [KYC / AML investigation co-pilot](../use-cases/kyc-aml.md) | Financial services | Cortex Analyst, Semantic Views, Cortex Search, AI Functions, Openflow |
| [Enterprise AI control tower](../use-cases/ai-control-tower.md) | IT & security | Snowflake CoWork, Dynamic Tables, Cortex AI Gateway, MCP Gateway, Cortex AI Guardrails |
| [Claims & clinical document intelligence](../use-cases/claims-documents.md) | Insurance / Healthcare | Semantic Views, Cortex Search, AI Functions, Cortex AI Guardrails, Horizon Governance |
| [Supply-chain disruption war room](../use-cases/supply-chain.md) | Manufacturing | Snowflake CoWork, Semantic Views, Cortex Search, Openflow, Cortex AI Gateway |
| [Multi-tenant embedded analytics agent](../use-cases/embedded-saas.md) | Technology & SaaS | Cortex Analyst, Semantic Views, Agents REST API, Horizon Governance |
