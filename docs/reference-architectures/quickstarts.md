# Quickstarts index

Official Snowflake developer guides (quickstarts) and Snowflake-Labs code repos referenced by the
reference architectures, grouped by technique, with the use cases that use them.

!!! note "Freshness"
    Collected December 2026. Snowflake renamed *Snowflake Intelligence* to *Snowflake CoWork* and
    *Cortex Code* to *CoCo* in 2026, so older guides may use the previous names. The legacy Document AI
    `!PREDICT` flow was reported decommissioned in March 2026 in favour of `AI_EXTRACT`. Browse the
    [Developer Guides hub](https://www.snowflake.com/en/developers/guides/) for the latest list.

## Getting started

| Quickstart | Used by |
|---|---|
| [Zero to Snowflake (incl. Cortex AI module)](https://www.snowflake.com/en/developers/guides/zero-to-snowflake/) | [Healthcare & Life Sciences: Pharmacovigilance adverse-event extraction](../industries/healthcare-life-sciences.md#pharmacovigilance)<br>[Retail & Consumer Goods: Voice-of-customer & review intelligence](../industries/retail-cpg.md#voc-reviews)<br>[Travel & Hospitality: Guest review & feedback intelligence](../industries/travel-hospitality.md#guest-feedback) |
| [Snowflake Developer Guides hub (filter by industry)](https://www.snowflake.com/en/developers/guides/) | [Healthcare & Life Sciences: Clinical trial design & site-selection assistant](../industries/healthcare-life-sciences.md#clinical-trials) |
| [Snowflake-Labs/sfquickstarts (source repo for guides)](https://github.com/Snowflake-Labs/sfquickstarts) | — |
| [Cortex AI Demo Framework](https://www.snowflake.com/en/developers/guides/cortex-ai-demo-framework/) | — |
| [Getting Started with Anthropic on Snowflake Cortex](https://www.snowflake.com/en/developers/guides/getting-started-with-anthropic-on-snowflake-cortex/) | — |

## Agents, MCP & orchestration

| Quickstart | Used by |
|---|---|
| [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/) | [Financial Services: AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage)<br>[Financial Services: Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor)<br>[Insurance: Claims intake & adjudication agent](../industries/insurance.md#claims-agent)<br>[Healthcare & Life Sciences: Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center)<br>[Healthcare & Life Sciences: Clinical trial design & site-selection assistant](../industries/healthcare-life-sciences.md#clinical-trials)<br>[Retail & Consumer Goods: Retail intelligence agent for business users](../industries/retail-cpg.md#retail-intelligence-agent)<br>[Retail & Consumer Goods: Demand forecasting with explainable narratives](../industries/retail-cpg.md#demand-forecast)<br>[Manufacturing & Industrial: Supplier risk & disruption response](../industries/manufacturing.md#supply-disruption)<br>[Media, Advertising & Entertainment: Natural-language audience & clean-room insights](../industries/media-advertising.md#audience-insights)<br>[Media, Advertising & Entertainment: Campaign performance agent](../industries/media-advertising.md#campaign-agent)<br>[Public Sector: Policy research & legislative analysis agent](../industries/public-sector.md#policy-research)<br>[Energy & Utilities: Outage response & customer communications](../industries/energy-utilities.md#outage-comms)<br>[Energy & Utilities: Regulatory filings & ESG reporting assistant](../industries/energy-utilities.md#regulatory-esg)<br>[Travel & Hospitality: Revenue management co-pilot](../industries/travel-hospitality.md#revenue-copilot)<br>[Travel & Hospitality: Disruption re-accommodation agent](../industries/travel-hospitality.md#disruption-reaccommodation)<br>[Technology & SaaS: Sales call & pipeline intelligence](../industries/technology-saas.md#sales-intelligence) |
| [Build a Cortex Agent from Scratch](https://www.snowflake.com/en/developers/guides/build-a-cortex-agent-from-scratch-with-snowflake/) | — |
| [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html) | [Financial Services: Commercial credit memo generation](../industries/financial-services.md#credit-memo)<br>[Insurance: Commercial underwriting submission triage](../industries/insurance.md#underwriting-triage)<br>[Healthcare & Life Sciences: Prior-authorization review automation](../industries/healthcare-life-sciences.md#prior-auth)<br>[Public Sector: Grants & procurement document review](../industries/public-sector.md#grants-procurement) |
| [Getting Started with Cortex Agents API and React](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-agents-api-and-react/) | [Financial Services: Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor)<br>[Telecommunications: Field technician co-pilot](../industries/telecom.md#field-tech)<br>[Public Sector: Constituent services assistant](../industries/public-sector.md#constituent-services)<br>[Technology & SaaS: Embedded "ask your data" for SaaS tenants](../industries/technology-saas.md#embedded-analytics) |
| [Getting Started with the Cortex Agent SDK](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agent-sdk/) | [Technology & SaaS: Embedded "ask your data" for SaaS tenants](../industries/technology-saas.md#embedded-analytics) |
| [Best Practices for Building Cortex Agents](https://www.snowflake.com/en/developers/guides/best-practices-to-building-cortex-agents/) | [Financial Services: AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage) |
| [Multi-Agent Orchestration in Snowflake CoWork](https://www.snowflake.com/en/developers/guides/multi-agent-orchestration-cowork/) | — |
| [Getting Started with Managed Snowflake MCP Server](https://www.snowflake.com/en/developers/guides/getting-started-with-snowflake-mcp-server/) | [Financial Services: Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor)<br>[Retail & Consumer Goods: Real-time recommendations & agentic commerce](../industries/retail-cpg.md#realtime-reco) |
| [Multi-Agent Orchestrator with Cortex MCP and Microsoft AI Foundry](https://www.snowflake.com/en/developers/guides/multi-agent-orchestration-with-snowflake-cortex-mcp-and-microsoft-ai-foundry/) | — |
| [Automating Cortex Code (CoCo) with the Python Agent SDK](https://www.snowflake.com/en/developers/guides/automating-cortex-code-with-agent-sdk/) | — |

## Conversational analytics (Cortex Analyst)

| Quickstart | Used by |
|---|---|
| [Multi-Domain Operations Agent with Semantic Views and Cortex Agents](https://www.snowflake.com/en/developers/blog/operations-intelligence-agent-semantic-views/) | [Financial Services: Liquidity, risk & regulatory reporting assistant](../industries/financial-services.md#liquidity-regulatory) |
| [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/) | [Financial Services: Liquidity, risk & regulatory reporting assistant](../industries/financial-services.md#liquidity-regulatory)<br>[Media, Advertising & Entertainment: Natural-language audience & clean-room insights](../industries/media-advertising.md#audience-insights)<br>[Energy & Utilities: Regulatory filings & ESG reporting assistant](../industries/energy-utilities.md#regulatory-esg) |

## RAG & search (Cortex Search)

| Quickstart | Used by |
|---|---|
| [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/) | [Financial Services: Research, filings & earnings-call intelligence](../industries/financial-services.md#research-intelligence)<br>[Insurance: Policyholder service assistant](../industries/insurance.md#policy-servicing)<br>[Healthcare & Life Sciences: Prior-authorization review automation](../industries/healthcare-life-sciences.md#prior-auth)<br>[Healthcare & Life Sciences: Clinical trial design & site-selection assistant](../industries/healthcare-life-sciences.md#clinical-trials)<br>[Public Sector: Constituent services assistant](../industries/public-sector.md#constituent-services)<br>[Public Sector: Policy research & legislative analysis agent](../industries/public-sector.md#policy-research)<br>[Technology & SaaS: Support ticket deflection & agent assist](../industries/technology-saas.md#support-deflection) |
| [Build and Evaluate RAG with LangChain and Snowflake](https://www.snowflake.com/en/developers/guides/build-evaluate-rag-langchain-snowflake/) | [Technology & SaaS: Support ticket deflection & agent assist](../industries/technology-saas.md#support-deflection) |
| [Multi-Index Cortex Search: Build a Retail Catalog Search App](https://www.snowflake.com/en/developers/guides/multi-index-cortex-search-build-a-retail-catalog-search-app/) | [Retail & Consumer Goods: Real-time recommendations & agentic commerce](../industries/retail-cpg.md#realtime-reco)<br>[Retail & Consumer Goods: Product catalog search & enrichment](../industries/retail-cpg.md#catalog-enrichment)<br>[Media, Advertising & Entertainment: Content metadata enrichment & discovery](../industries/media-advertising.md#content-enrichment) |
| [Build a RAG-Based Equipment Maintenance App Using Snowflake Cortex](https://quickstarts.snowflake.com/guide/build_rag_based_equipment_maintenance_app_using_snowflake_cortex/index.html) | [Manufacturing & Industrial: Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance)<br>[Telecommunications: Field technician co-pilot](../industries/telecom.md#field-tech) |

## Document & text intelligence (AI Functions)

| Quickstart | Used by |
|---|---|
| [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/) | [Healthcare & Life Sciences: Pharmacovigilance adverse-event extraction](../industries/healthcare-life-sciences.md#pharmacovigilance)<br>[Retail & Consumer Goods: Voice-of-customer & review intelligence](../industries/retail-cpg.md#voc-reviews)<br>[Manufacturing & Industrial: Warranty & field-quality text mining](../industries/manufacturing.md#warranty-quality)<br>[Travel & Hospitality: Guest review & feedback intelligence](../industries/travel-hospitality.md#guest-feedback) |

## Multimodal (audio, image)

| Quickstart | Used by |
|---|---|
| [Building an AI Assistant for Sales Calls in Snowflake Notebooks](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/) | [Financial Services: Research, filings & earnings-call intelligence](../industries/financial-services.md#research-intelligence)<br>[Telecommunications: Care analytics & churn prevention](../industries/telecom.md#churn-care)<br>[Media, Advertising & Entertainment: Content metadata enrichment & discovery](../industries/media-advertising.md#content-enrichment)<br>[Technology & SaaS: Sales call & pipeline intelligence](../industries/technology-saas.md#sales-intelligence) |

## Predictive ML

| Quickstart | Used by |
|---|---|
| [Getting Started with Snowflake ML Forecasting and Classification](https://quickstarts.snowflake.com/guide/getting-started-with-snowflake-cortex-ml-forecasting-and-classification/index.html) | [Financial Services: Liquidity, risk & regulatory reporting assistant](../industries/financial-services.md#liquidity-regulatory)<br>[Insurance: Commercial underwriting submission triage](../industries/insurance.md#underwriting-triage)<br>[Retail & Consumer Goods: Demand forecasting with explainable narratives](../industries/retail-cpg.md#demand-forecast)<br>[Manufacturing & Industrial: Golden batch & process optimization](../industries/manufacturing.md#golden-batch)<br>[Media, Advertising & Entertainment: Campaign performance agent](../industries/media-advertising.md#campaign-agent)<br>[Travel & Hospitality: Revenue management co-pilot](../industries/travel-hospitality.md#revenue-copilot) |

## Apps & workflows

| Quickstart | Used by |
|---|---|
| [Build AI Apps with Streamlit and Snowflake Cortex](https://www.snowflake.com/en/developers/guides/build-ai-apps-with-streamlit-and-snowflake-cortex/) | — |
| [Build Workflows That Think, Decide, and Act Across Systems (Prefect)](https://www.snowflake.com/en/developers/guides/getting-started-with-prefect-and-snowflake/) | [Manufacturing & Industrial: Supplier risk & disruption response](../industries/manufacturing.md#supply-disruption)<br>[Energy & Utilities: Outage response & customer communications](../industries/energy-utilities.md#outage-comms)<br>[Travel & Hospitality: Disruption re-accommodation agent](../industries/travel-hospitality.md#disruption-reaccommodation) |

## Governance, guardrails & cost

| Quickstart | Used by |
|---|---|
| [Cortex AI Cost Dashboard](https://www.snowflake.com/en/developers/guides/ai-cost-dashboard/) | [Technology & SaaS: AI control tower (FinOps & security for agents)](../industries/technology-saas.md#ai-control-tower) |
| [AI Guardrails with Snowflake Cortex REST API](https://www.snowflake.com/en/developers/guides/cortex-rest-api-guardrails/) | [Public Sector: Constituent services assistant](../industries/public-sector.md#constituent-services)<br>[Technology & SaaS: AI control tower (FinOps & security for agents)](../industries/technology-saas.md#ai-control-tower) |
| [Getting Started with Horizon Data Governance](https://github.com/Snowflake-Labs/sfguide-getting-started-with-horizon-data-governance-in-snowflake) | — |

## Industry solutions

| Quickstart | Used by |
|---|---|
| [Build an AI Assistant for FSI with AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-fsi-with-aisql-and-snowflake-intelligence/) | [Financial Services: AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage)<br>[Financial Services: Research, filings & earnings-call intelligence](../industries/financial-services.md#research-intelligence)<br>[Financial Services: Commercial credit memo generation](../industries/financial-services.md#credit-memo) |
| [Insurance Claims Agent](https://www.snowflake.com/en/developers/guides/insurance-claims-agent/) | [Insurance: Claims intake & adjudication agent](../industries/insurance.md#claims-agent) |
| [Snowflake-Labs/sfguide-insurance-claims-agent (code)](https://github.com/Snowflake-Labs/sfguide-insurance-claims-agent) | [Insurance: Claims intake & adjudication agent](../industries/insurance.md#claims-agent) |
| [Building an AI Agent for Healthcare (payer contact center)](https://www.snowflake.com/en/developers/guides/ai-agent-health-payers-cc/) | [Insurance: Policyholder service assistant](../industries/insurance.md#policy-servicing)<br>[Healthcare & Life Sciences: Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center) |
| [Snowflake for Retail & Consumer Goods: AI & Data Engineering Guides](https://www.snowflake.com/en/developers/guides/retail/) | [Retail & Consumer Goods: Retail intelligence agent for business users](../industries/retail-cpg.md#retail-intelligence-agent) |
| [Retail Snowflake CoWork with Cortex Agents](https://snowflake.com/en/developers/guides/retail-snowflake-intelligence) | [Retail & Consumer Goods: Retail intelligence agent for business users](../industries/retail-cpg.md#retail-intelligence-agent) |
| [Build Real-Time Product Recommendations for Retail](https://www.snowflake.com/en/developers/guides/retail-realtime-recommendations/) | [Retail & Consumer Goods: Real-time recommendations & agentic commerce](../industries/retail-cpg.md#realtime-reco) |
| [Entity Resolution: Retail Product Classification](https://quickstarts.snowflake.com/guide/getting-started-with-entity-resolution-retail-product-classification-for-aggregated-insights/index.html) | [Retail & Consumer Goods: Product catalog search & enrichment](../industries/retail-cpg.md#catalog-enrichment) |
| [Snowflake for Manufacturing: AI & Data Engineering Guides](https://www.snowflake.com/en/developers/guides/manufacturing/) | [Manufacturing & Industrial: Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance)<br>[Manufacturing & Industrial: Golden batch & process optimization](../industries/manufacturing.md#golden-batch)<br>[Manufacturing & Industrial: Warranty & field-quality text mining](../industries/manufacturing.md#warranty-quality) |
| [AI-Powered Predictive Maintenance on Snowflake](https://www.snowflake.com/en/developers/guides/predictive-maintenance-with-snowflake-cortex/) | [Manufacturing & Industrial: Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance)<br>[Energy & Utilities: Predictive grid maintenance](../industries/energy-utilities.md#grid-maintenance) |
| [Snowflake-Labs/sfguide-getting-started-with-predictive-maintenance (code)](https://github.com/Snowflake-Labs/sfguide-getting-started-with-predictive-maintenance) | [Manufacturing & Industrial: Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance) |
| [AI-Powered Energy Utilities Predictive Grid Maintenance](https://www.snowflake.com/en/developers/guides/ai-powered-predictive-grid-maintenance/) | [Energy & Utilities: Predictive grid maintenance](../industries/energy-utilities.md#grid-maintenance) |
| [Build an AI Assistant for Telco using AI SQL and Snowflake CoWork](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-telco-with-aisql-and-snowflake-intelligence/) | [Telecommunications: Network operations assistant](../industries/telecom.md#network-ops)<br>[Telecommunications: Care analytics & churn prevention](../industries/telecom.md#churn-care) |
| [Optimizing Network Operations with Snowflake Cortex AI](https://quickstarts.snowflake.com/guide/optimizing-network-operations-with-cortex-ai-call-transcripts-and-tower-data-analysis/index.html) | [Telecommunications: Network operations assistant](../industries/telecom.md#network-ops) |
