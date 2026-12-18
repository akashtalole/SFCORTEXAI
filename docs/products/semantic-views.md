# Semantic Views

Governed business semantics (dimensions, metrics, synonyms, verified queries) for text-to-SQL.

[:octicons-book-24: Learn more](../reference-architectures/patterns/text2sql.md) · [:material-filter: Open in explorer](../explorer.md#product=semantic-views)

**97 use cases** use Semantic Views.

## Industry use cases (57)

| Use case | Domain | Also uses |
|---|---|---|
| [Deforestation-free supply traceability (EUDR)](../industries/agriculture-food.md#deforestation-traceability) | Agriculture & Food | Cortex Agents, Cortex Analyst, AI Functions, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Food safety & traceability investigations](../industries/agriculture-food.md#food-safety-trace) | Agriculture & Food | Cortex Agents, Snowflake CoWork, Cortex Analyst, AI Functions, Marketplace, Sharing & Clean Rooms |
| [Connected-vehicle diagnostics assistant](../industries/automotive-mobility.md#connected-vehicle) | Automotive & Mobility | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Snowflake ML |
| [Dealer service advisor co-pilot](../industries/automotive-mobility.md#dealer-service) | Automotive & Mobility | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms |
| [EV battery health & warranty risk](../industries/automotive-mobility.md#ev-battery) | Automotive & Mobility | Snowflake CoWork, Cortex Analyst, Snowflake ML, Snowpipe Streaming |
| [Recall & field-issue investigation](../industries/automotive-mobility.md#recall-investigation) | Automotive & Mobility | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Campus services assistant](../industries/education.md#campus-assistant) | Education | Cortex Analyst, Cortex Search, Openflow, Agents REST API, Cortex AI Guardrails |
| [Course feedback & curriculum insights](../industries/education.md#course-feedback) | Education | Snowflake CoWork, Cortex Analyst, AI Functions, Openflow, AI Observability & Evals |
| [Research grants & publications intelligence](../industries/education.md#research-admin) | Education | Snowflake CoWork, Cortex Analyst, AI Functions, Marketplace, Sharing & Clean Rooms |
| [Student success & early-alert agent](../industries/education.md#student-success) | Education | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Energy trading desk analyst](../industries/energy-utilities.md#trading-analyst) | Energy & Utilities | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Regulatory filings & ESG reporting assistant](../industries/energy-utilities.md#regulatory-esg) | Energy & Utilities | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Complaints & conduct-risk analytics](../industries/financial-services.md#complaints-conduct) | Financial Services (Banking & Capital Markets) | Snowflake CoWork, Cortex Analyst, AI Functions, Openflow |
| [Liquidity, risk & regulatory reporting assistant](../industries/financial-services.md#liquidity-regulatory) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Snowflake ML |
| [Research, filings & earnings-call intelligence](../industries/financial-services.md#research-intelligence) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [In-game economy & monetization analyst](../industries/gaming.md#economy-monetization) | Gaming & Interactive Entertainment | Snowflake CoWork, Cortex Analyst, Snowflake ML, Snowpipe Streaming |
| [Live-ops & economy analyst agent](../industries/gaming.md#liveops-analyst) | Gaming & Interactive Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Snowpipe Streaming |
| [Clinical trial design & site-selection assistant](../industries/healthcare-life-sciences.md#clinical-trials) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Scientific literature & target discovery agent](../industries/healthcare-life-sciences.md#literature-discovery) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Catastrophe exposure & event response](../industries/insurance.md#cat-exposure) | Insurance | Cortex Agents, Snowflake CoWork, Cortex Analyst, Openflow, Marketplace, Sharing & Clean Rooms |
| [Claims intake & adjudication agent](../industries/insurance.md#claims-agent) | Insurance | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Policyholder service assistant](../industries/insurance.md#policy-servicing) | Insurance | Cortex Agents, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Agent activation, retention & recruiting insights](../industries/insurance-distribution.md#agent-retention) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Analyst, AI Functions, Snowflake ML, Openflow, Snowpipe Streaming |
| [Commission statement ingestion & reconciliation](../industries/insurance-distribution.md#commission-reconciliation) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Cortex Analyst, AI Functions, Openflow, Dynamic Tables |
| [Producer sales co-pilot (products, underwriting, quoting)](../industries/insurance-distribution.md#producer-copilot) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Sales call compliance (Medicare, TCPA, suitability)](../industries/insurance-distribution.md#sales-call-compliance) | Insurance Distribution (IMO / FMO / Agencies) | Snowflake CoWork, Cortex Analyst, AI Functions, Openflow, Streamlit in Snowflake |
| [Upline & agency production analytics](../industries/insurance-distribution.md#upline-analytics) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Openflow, Agents REST API |
| [Golden batch & process optimization](../industries/manufacturing.md#golden-batch) | Manufacturing & Industrial | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance) | Manufacturing & Industrial | Cortex Agents, Cortex Analyst, Cortex Search, Snowflake ML, Openflow |
| [Warranty & field-quality text mining](../industries/manufacturing.md#warranty-quality) | Manufacturing & Industrial | Snowflake CoWork, Cortex Analyst, AI Functions, Openflow, Marketplace, Sharing & Clean Rooms |
| [Campaign performance agent](../industries/media-advertising.md#campaign-agent) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, AI Functions, Snowflake ML |
| [Natural-language audience & clean-room insights](../industries/media-advertising.md#audience-insights) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Rights, licensing & royalty intelligence](../industries/media-advertising.md#rights-royalties) | Media, Advertising & Entertainment | Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Well & geological report intelligence](../industries/natural-resources.md#well-reports) | Mining, Oil & Gas | Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Engagement margin & utilization analyst](../industries/professional-services.md#engagement-margin) | Professional Services | Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Expertise & knowledge reuse finder](../industries/professional-services.md#expertise-finder) | Professional Services | Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow, Managed MCP Servers |
| [Constituent services assistant](../industries/public-sector.md#constituent-services) | Public Sector | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Agents REST API |
| [Policy research & legislative analysis agent](../industries/public-sector.md#policy-research) | Public Sector | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Lease abstraction & portfolio Q&A](../industries/real-estate-construction.md#lease-abstraction) | Real Estate & Construction | Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Demand forecasting with explainable narratives](../industries/retail-cpg.md#demand-forecast) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Markdown & promo pricing co-pilot](../industries/retail-cpg.md#markdown-pricing) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Retail intelligence agent for business users](../industries/retail-cpg.md#retail-intelligence-agent) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Store operations assistant](../industries/retail-cpg.md#store-ops-assistant) | Retail & Consumer Goods | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Agents REST API |
| [AI control tower (FinOps & security for agents)](../industries/technology-saas.md#ai-control-tower) | Technology & SaaS | Cortex Agents, Snowflake CoWork, Cortex Analyst, Dynamic Tables, Cortex AI Gateway |
| [Embedded "ask your data" for SaaS tenants](../industries/technology-saas.md#embedded-analytics) | Technology & SaaS | Cortex Agents, Cortex Analyst, Snowpipe Streaming, Agents REST API, Horizon Governance |
| [Product-qualified leads & expansion signals](../industries/technology-saas.md#product-qualified-leads) | Technology & SaaS | Cortex Agents, Cortex Analyst, Snowflake ML, Openflow, Snowpipe Streaming |
| [Sales call & pipeline intelligence](../industries/technology-saas.md#sales-intelligence) | Technology & SaaS | Cortex Agents, Snowflake CoWork, Cortex Analyst, AI Functions, Openflow |
| [B2B quote & solution assistant](../industries/telecom.md#b2b-quote-assistant) | Telecommunications | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Billing dispute resolution assistant](../industries/telecom.md#telco-billing-disputes) | Telecommunications | Cortex Agents, Cortex Analyst, Openflow, Snowpipe Streaming, Agents REST API |
| [Field technician co-pilot](../industries/telecom.md#field-tech) | Telecommunications | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Agents REST API |
| [Network capacity planning](../industries/telecom.md#capacity-planning) | Telecommunications | Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow, Snowpipe Streaming |
| [Network operations assistant](../industries/telecom.md#network-ops) | Telecommunications | Cortex Agents, Snowflake CoWork, Cortex Analyst, AI Functions, Snowpipe Streaming |
| [Revenue management co-pilot](../industries/travel-hospitality.md#revenue-copilot) | Travel & Hospitality | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Voice contact-center intelligence](../industries/travel-hospitality.md#voice-contact-center) | Travel & Hospitality | Snowflake CoWork, Cortex Analyst, AI Functions |

## Function use cases (18)

| Use case | Domain | Also uses |
|---|---|---|
| [Voice-of-customer call analytics](../functions/customer-service.md#voice-analytics) | Customer Service & Support | Snowflake CoWork, Cortex Analyst, AI Functions |
| [Enterprise self-service analytics](../functions/data-platform.md#self-service-analytics) | Data & Analytics Platform | Cortex Agents, Snowflake CoWork, Cortex Analyst, Managed MCP Servers |
| [Snowflake FinOps agent](../functions/data-platform.md#finops-agent) | Data & Analytics Platform | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML |
| [ESG disclosure drafting (CSRD / ISSB)](../functions/esg-sustainability.md#esg-disclosure) | ESG & Sustainability | Cortex Agents, Cortex Analyst, Cortex Search, Openflow, Streamlit in Snowflake |
| [Scope 3 emissions estimation](../functions/esg-sustainability.md#scope3-emissions) | ESG & Sustainability | Snowflake CoWork, Cortex Analyst, AI Functions, Marketplace, Sharing & Clean Rooms |
| [FP&A planning co-pilot](../functions/finance.md#fpa-copilot) | Finance & FP&A | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |
| [Internal audit & SOX evidence assistant](../functions/finance.md#audit-evidence) | Finance & FP&A | Cortex Agents, Cortex Analyst, Cortex Search, Openflow |
| [Spend & contract compliance analytics](../functions/finance.md#spend-analytics) | Finance & FP&A | Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Employee policy & benefits assistant](../functions/hr.md#hr-policy-assistant) | HR & People | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Workforce & attrition analytics](../functions/hr.md#workforce-analytics) | HR & People | Snowflake CoWork, Cortex Analyst, AI Functions, Snowflake ML, Openflow |
| [AI usage control tower](../functions/it-security.md#ai-governance-tower) | IT, Security & SOC | Cortex Agents, Snowflake CoWork, Cortex Analyst, Dynamic Tables, Cortex AI Gateway |
| [Access certification assistant](../functions/it-security.md#access-review) | IT, Security & SOC | Cortex Agents, Cortex Analyst, Openflow, Streamlit in Snowflake |
| [SOC threat-hunting co-pilot](../functions/it-security.md#soc-copilot) | IT, Security & SOC | Cortex Agents, Cortex Analyst, AI Functions, Snowpipe Streaming, Iceberg Tables |
| [Negotiation preparation brief](../functions/procurement.md#negotiation-prep) | Procurement & Sourcing | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Experimentation analyst](../functions/product-rnd.md#experiment-analysis) | Product & R&D | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowpipe Streaming |
| [Product feedback synthesis](../functions/product-rnd.md#feature-feedback) | Product & R&D | Snowflake CoWork, Cortex Analyst, AI Functions, Openflow, Managed MCP Servers |
| [Account research & meeting prep agent](../functions/sales-marketing.md#account-research) | Sales & Marketing | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Openflow |
| [Marketing mix & budget co-pilot](../functions/sales-marketing.md#marketing-mix) | Sales & Marketing | Cortex Agents, Snowflake CoWork, Cortex Analyst, Snowflake ML, Openflow |

## CoCo use cases (9)

| Use case | Domain | Also uses |
|---|---|---|
| [Build a Cortex Agent end to end from the terminal](../coco/ai-apps-agents.md#coco-build-agent) | CoCo · AI apps & agents | Cortex Agents, Snowflake CoCo, Cortex Analyst, Cortex Search |
| [Generate a Streamlit app on top of an agent or semantic view](../coco/ai-apps-agents.md#coco-streamlit-app) | CoCo · AI apps & agents | Cortex Agents, Snowflake CoCo, Cortex Analyst, Streamlit in Snowflake, Agents REST API |
| [Package an agent as a Native App](../coco/ai-apps-agents.md#coco-native-app-package) | CoCo · AI apps & agents | Cortex Agents, Snowflake CoCo, Cortex Analyst, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Weekly executive KPI briefing](../coco/analyst-productivity.md#coco-exec-briefing) | CoCo · Analyst & business productivity | Snowflake CoCo, Cortex Analyst |
| [Author a semantic view from existing marts](../coco/analytics-engineering.md#coco-semantic-view) | CoCo · Analytics engineering & semantics | Snowflake CoCo, Cortex Analyst |
| [Mine query history to suggest verified queries](../coco/analytics-engineering.md#coco-verified-queries) | CoCo · Analytics engineering & semantics | Snowflake CoCo, Cortex Analyst |
| [Reconcile metric definitions across BI, dbt and semantic views](../coco/analytics-engineering.md#coco-metric-consistency) | CoCo · Analytics engineering & semantics | Snowflake CoCo, Cortex Analyst, dbt Projects on Snowflake |
| [Tune a semantic view from Cortex Analyst failures](../coco/analytics-engineering.md#coco-semantic-view-tuning) | CoCo · Analytics engineering & semantics | Snowflake CoCo, Cortex Analyst, AI Observability & Evals |
| [Migrate BI semantic layers to semantic views](../coco/migration.md#coco-bi-migration) | CoCo · Migration & modernization | Snowflake CoCo, Cortex Analyst |

## Blueprint use cases (13)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: LLMOps (CI/CD, evals & promotion)](../build/llmops-cicd.md) | Build guide | Cortex Agents, Snowflake CoCo, Streamlit in Snowflake, AI Observability & Evals, Horizon Governance |
| [Build: customer-facing agent app (REST API)](../build/external-agent-app.md) | Build guide | Cortex Agents, Cortex Analyst, Cortex Search, Agents REST API, Horizon Governance |
| [Enterprise deep-research & market-intelligence platform](../use-cases/deep-research-platform.md) | Cross-industry | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, AI Functions |
| [Customer 360 resolution agent with actions](../use-cases/customer-360-actions.md) | Customer service | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, MCP Gateway |
| [Agent products in the Marketplace](../use-cases/marketplace-agents.md) | Data providers | Cortex Agents, Snowflake CoWork, Cortex Search, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Autonomous financial close & variance analysis](../use-cases/financial-close.md) | Finance | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Cortex AI Gateway |
| [KYC / AML investigation co-pilot](../use-cases/kyc-aml.md) | Financial services | Cortex Agents, Cortex Analyst, Cortex Search, AI Functions, Openflow |
| [Claims & clinical document intelligence](../use-cases/claims-documents.md) | Insurance / Healthcare | Cortex Agents, Cortex Search, AI Functions, Cortex AI Guardrails, Horizon Governance |
| [Insurance distribution (IMO / FMO) agent network](../use-cases/insurance-distribution.md) | Insurance distribution | Cortex Agents, Cortex Analyst, Cortex Search, AI Functions, Snowflake ML |
| [Supply-chain disruption war room](../use-cases/supply-chain.md) | Manufacturing | Cortex Agents, Snowflake CoWork, Cortex Search, Openflow, Cortex AI Gateway |
| [Sovereign, multi-region AI platform](../use-cases/sovereign-multi-region-ai.md) | Platform (regulated multinationals) | Cortex Agents, Cortex Search, Marketplace, Sharing & Clean Rooms, Cortex AI Gateway, Horizon Governance |
| [Retail media network with clean-room AI](../use-cases/retail-media-clean-room.md) | Retail & advertising | Cortex Agents, Cortex Analyst, AI Functions, Snowflake ML, Marketplace, Sharing & Clean Rooms |
| [Multi-tenant embedded analytics agent](../use-cases/embedded-saas.md) | Technology & SaaS | Cortex Agents, Cortex Analyst, Agents REST API, Horizon Governance |
