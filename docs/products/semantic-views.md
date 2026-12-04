# Semantic Views

Governed business semantics (dimensions, metrics, synonyms, verified queries) for text-to-SQL.

[:octicons-book-24: Learn more](../reference-architectures/patterns/text2sql.md) · [:material-filter: Open in explorer](../explorer.md#product=semantic-views)

**57 use cases** use Semantic Views.

## Industry use cases (34)

| Use case | Domain | Also uses |
|---|---|---|
| [Food safety & traceability investigations](../industries/agriculture-food.md#food-safety-trace) | Agriculture & Food | Cortex Agents, Snowflake CoWork, Cortex Analyst, AI Functions, Marketplace, Sharing & Clean Rooms |
| [Connected-vehicle diagnostics assistant](../industries/automotive-mobility.md#connected-vehicle) | Automotive & Mobility | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Snowflake ML |
| [Dealer service advisor co-pilot](../industries/automotive-mobility.md#dealer-service) | Automotive & Mobility | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms |
| [Campus services assistant](../industries/education.md#campus-assistant) | Education | Cortex Analyst, Cortex Search, Openflow, Agents REST API, Cortex AI Guardrails |
| [Research grants & publications intelligence](../industries/education.md#research-admin) | Education | Snowflake CoWork, Cortex Analyst, AI Functions, Marketplace, Sharing & Clean Rooms |
| [Student success & early-alert agent](../industries/education.md#student-success) | Education | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Regulatory filings & ESG reporting assistant](../industries/energy-utilities.md#regulatory-esg) | Energy & Utilities | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Complaints & conduct-risk analytics](../industries/financial-services.md#complaints-conduct) | Financial Services (Banking & Capital Markets) | Snowflake CoWork, Cortex Analyst, AI Functions, Openflow |
| [Liquidity, risk & regulatory reporting assistant](../industries/financial-services.md#liquidity-regulatory) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Snowflake ML |
| [Research, filings & earnings-call intelligence](../industries/financial-services.md#research-intelligence) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Live-ops & economy analyst agent](../industries/gaming.md#liveops-analyst) | Gaming & Interactive Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Snowpipe Streaming |
| [Clinical trial design & site-selection assistant](../industries/healthcare-life-sciences.md#clinical-trials) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Claims intake & adjudication agent](../industries/insurance.md#claims-agent) | Insurance | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Policyholder service assistant](../industries/insurance.md#policy-servicing) | Insurance | Cortex Agents, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Golden batch & process optimization](../industries/manufacturing.md#golden-batch) | Manufacturing & Industrial | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance) | Manufacturing & Industrial | Cortex Agents, Cortex Analyst, Cortex Search, Snowflake ML, Openflow |
| [Warranty & field-quality text mining](../industries/manufacturing.md#warranty-quality) | Manufacturing & Industrial | Snowflake CoWork, Cortex Analyst, AI Functions, Openflow, Marketplace, Sharing & Clean Rooms |
| [Campaign performance agent](../industries/media-advertising.md#campaign-agent) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, AI Functions, Snowflake ML |
| [Natural-language audience & clean-room insights](../industries/media-advertising.md#audience-insights) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Constituent services assistant](../industries/public-sector.md#constituent-services) | Public Sector | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Agents REST API |
| [Policy research & legislative analysis agent](../industries/public-sector.md#policy-research) | Public Sector | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Demand forecasting with explainable narratives](../industries/retail-cpg.md#demand-forecast) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Retail intelligence agent for business users](../industries/retail-cpg.md#retail-intelligence-agent) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Store operations assistant](../industries/retail-cpg.md#store-ops-assistant) | Retail & Consumer Goods | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Agents REST API |
| [AI control tower (FinOps & security for agents)](../industries/technology-saas.md#ai-control-tower) | Technology & SaaS | Cortex Agents, Snowflake CoWork, Cortex Analyst, Dynamic Tables, Cortex AI Gateway |
| [Embedded "ask your data" for SaaS tenants](../industries/technology-saas.md#embedded-analytics) | Technology & SaaS | Cortex Agents, Cortex Analyst, Snowpipe Streaming, Agents REST API, Horizon Governance |
| [Sales call & pipeline intelligence](../industries/technology-saas.md#sales-intelligence) | Technology & SaaS | Cortex Agents, Snowflake CoWork, Cortex Analyst, AI Functions, Openflow |
| [Billing dispute resolution assistant](../industries/telecom.md#telco-billing-disputes) | Telecommunications | Cortex Agents, Cortex Analyst, Openflow, Snowpipe Streaming, Agents REST API |
| [Field technician co-pilot](../industries/telecom.md#field-tech) | Telecommunications | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Agents REST API |
| [Network operations assistant](../industries/telecom.md#network-ops) | Telecommunications | Cortex Agents, Snowflake CoWork, Cortex Analyst, AI Functions, Snowpipe Streaming |
| [Revenue management co-pilot](../industries/travel-hospitality.md#revenue-copilot) | Travel & Hospitality | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |

## Function use cases (9)

| Use case | Domain | Also uses |
|---|---|---|
| [Enterprise self-service analytics](../functions/data-platform.md#self-service-analytics) | Data & Analytics Platform | Cortex Agents, Snowflake CoWork, Cortex Analyst, Managed MCP Servers |
| [FP&A planning co-pilot](../functions/finance.md#fpa-copilot) | Finance & FP&A | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Internal audit & SOX evidence assistant](../functions/finance.md#audit-evidence) | Finance & FP&A | Cortex Agents, Cortex Analyst, Cortex Search, Openflow |
| [Spend & contract compliance analytics](../functions/finance.md#spend-analytics) | Finance & FP&A | Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Employee policy & benefits assistant](../functions/hr.md#hr-policy-assistant) | HR & People | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Workforce & attrition analytics](../functions/hr.md#workforce-analytics) | HR & People | Snowflake CoWork, Cortex Analyst, AI Functions, Snowflake ML, Openflow |
| [AI usage control tower](../functions/it-security.md#ai-governance-tower) | IT, Security & SOC | Cortex Agents, Snowflake CoWork, Cortex Analyst, Dynamic Tables, Cortex AI Gateway |
| [SOC threat-hunting co-pilot](../functions/it-security.md#soc-copilot) | IT, Security & SOC | Cortex Agents, Cortex Analyst, AI Functions, Snowpipe Streaming, Iceberg Tables |
| [Account research & meeting prep agent](../functions/sales-marketing.md#account-research) | Sales & Marketing | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |

## CoCo use cases (5)

| Use case | Domain | Also uses |
|---|---|---|
| [Build a Cortex Agent end to end from the terminal](../coco/ai-apps-agents.md#coco-build-agent) | CoCo · AI apps & agents | Cortex Agents, Snowflake CoCo, Cortex Analyst, Cortex Search |
| [Generate a Streamlit app on top of an agent or semantic view](../coco/ai-apps-agents.md#coco-streamlit-app) | CoCo · AI apps & agents | Cortex Agents, Snowflake CoCo, Cortex Analyst, Streamlit in Snowflake, Agents REST API |
| [Author a semantic view from existing marts](../coco/analytics-engineering.md#coco-semantic-view) | CoCo · Analytics engineering & semantics | Snowflake CoCo, Cortex Analyst |
| [Mine query history to suggest verified queries](../coco/analytics-engineering.md#coco-verified-queries) | CoCo · Analytics engineering & semantics | Snowflake CoCo, Cortex Analyst |
| [Reconcile metric definitions across BI, dbt and semantic views](../coco/analytics-engineering.md#coco-metric-consistency) | CoCo · Analytics engineering & semantics | Snowflake CoCo, Cortex Analyst, dbt Projects on Snowflake |

## Blueprint use cases (9)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: LLMOps (CI/CD, evals & promotion)](../build/llmops-cicd.md) | Build guide | Cortex Agents, Snowflake CoCo, Streamlit in Snowflake, AI Observability & Evals, Horizon Governance |
| [Build: customer-facing agent app (REST API)](../build/external-agent-app.md) | Build guide | Cortex Agents, Cortex Analyst, Cortex Search, Agents REST API, Horizon Governance |
| [Customer 360 resolution agent with actions](../use-cases/customer-360-actions.md) | Customer service | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, MCP Gateway |
| [Agent products in the Marketplace](../use-cases/marketplace-agents.md) | Data providers | Cortex Agents, Snowflake CoWork, Cortex Search, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Autonomous financial close & variance analysis](../use-cases/financial-close.md) | Finance | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Cortex AI Gateway |
| [KYC / AML investigation co-pilot](../use-cases/kyc-aml.md) | Financial services | Cortex Agents, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Claims & clinical document intelligence](../use-cases/claims-documents.md) | Insurance / Healthcare | Cortex Agents, Cortex Search, AI Functions, Cortex AI Guardrails, Horizon Governance |
| [Supply-chain disruption war room](../use-cases/supply-chain.md) | Manufacturing | Cortex Agents, Snowflake CoWork, Cortex Search, Openflow, Cortex AI Gateway |
| [Multi-tenant embedded analytics agent](../use-cases/embedded-saas.md) | Technology & SaaS | Cortex Agents, Cortex Analyst, Agents REST API, Horizon Governance |
