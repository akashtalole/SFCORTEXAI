# AI Functions

SQL-native LLM functions (AI_COMPLETE, AI_EXTRACT, AI_CLASSIFY, AI_TRANSCRIBE...) for batch pipelines.

[:octicons-book-24: Learn more](../reference-architectures/patterns/docintel.md) · [:material-filter: Open in explorer](../explorer.md#product=ai-functions)

**55 use cases** use AI Functions.

## Industry use cases (34)

| Use case | Domain | Also uses |
|---|---|---|
| [Food safety & traceability investigations](../industries/agriculture-food.md#food-safety-trace) | Agriculture & Food | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms |
| [Warranty claim fraud & quality analytics](../industries/automotive-mobility.md#warranty-analytics-auto) | Automotive & Mobility | Snowflake ML, Openflow |
| [Research grants & publications intelligence](../industries/education.md#research-admin) | Education | Snowflake CoWork, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms |
| [Outage response & customer communications](../industries/energy-utilities.md#outage-comms) | Energy & Utilities | Cortex Agents, Snowpipe Streaming, Dynamic Tables, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Predictive grid maintenance](../industries/energy-utilities.md#grid-maintenance) | Energy & Utilities | Cortex Agents, Snowflake CoWork, Cortex Search, Snowflake ML, Openflow |
| [AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Commercial credit memo generation](../industries/financial-services.md#credit-memo) | Financial Services (Banking & Capital Markets) | Cortex Agents, Openflow, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Complaints & conduct-risk analytics](../industries/financial-services.md#complaints-conduct) | Financial Services (Banking & Capital Markets) | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Research, filings & earnings-call intelligence](../industries/financial-services.md#research-intelligence) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Player feedback & sentiment intelligence](../industries/gaming.md#player-feedback) | Gaming & Interactive Entertainment | Openflow, Snowpipe Streaming, Managed MCP Servers |
| [Clinical documentation summarization](../industries/healthcare-life-sciences.md#provider-documentation) | Healthcare & Life Sciences | Cortex Search, Openflow, Agents REST API, Cortex AI Guardrails, Horizon Governance |
| [Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Pharmacovigilance adverse-event extraction](../industries/healthcare-life-sciences.md#pharmacovigilance) | Healthcare & Life Sciences | Cortex Search, Openflow, Snowpipe Streaming |
| [Prior-authorization review automation](../industries/healthcare-life-sciences.md#prior-auth) | Healthcare & Life Sciences | Cortex Agents, Cortex Search, Openflow |
| [Claims fraud detection & SIU referral](../industries/insurance.md#fraud-siu) | Insurance | Cortex Agents, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms |
| [Claims intake & adjudication agent](../industries/insurance.md#claims-agent) | Insurance | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Commercial underwriting submission triage](../industries/insurance.md#underwriting-triage) | Insurance | Cortex Agents, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Policyholder service assistant](../industries/insurance.md#policy-servicing) | Insurance | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Fleet maintenance & driver safety insights](../industries/logistics-transportation.md#fleet-maintenance) | Logistics & Transportation | Snowflake CoWork, Cortex Search, Snowflake ML, Snowpipe Streaming |
| [Freight document processing (BOL, customs, invoices)](../industries/logistics-transportation.md#freight-docs) | Logistics & Transportation | Openflow |
| [Shipment exception management agent](../industries/logistics-transportation.md#shipment-exceptions) | Logistics & Transportation | Cortex Agents, Snowflake ML, Openflow, Snowpipe Streaming, Dynamic Tables |
| [Engineering knowledge & design-spec search](../industries/manufacturing.md#engineering-knowledge) | Manufacturing & Industrial | Snowflake CoWork, Cortex Search, Openflow |
| [Warranty & field-quality text mining](../industries/manufacturing.md#warranty-quality) | Manufacturing & Industrial | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow, Marketplace, Sharing & Clean Rooms |
| [Campaign performance agent](../industries/media-advertising.md#campaign-agent) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML |
| [Content metadata enrichment & discovery](../industries/media-advertising.md#content-enrichment) | Media, Advertising & Entertainment | Cortex Search, Openflow |
| [Grants & procurement document review](../industries/public-sector.md#grants-procurement) | Public Sector | Cortex Agents, Cortex Search |
| [Product catalog search & enrichment](../industries/retail-cpg.md#catalog-enrichment) | Retail & Consumer Goods | Cortex Search, Openflow |
| [Voice-of-customer & review intelligence](../industries/retail-cpg.md#voc-reviews) | Retail & Consumer Goods | Snowflake CoWork, Openflow, Streamlit in Snowflake |
| [Sales call & pipeline intelligence](../industries/technology-saas.md#sales-intelligence) | Technology & SaaS | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Support ticket deflection & agent assist](../industries/technology-saas.md#support-deflection) | Technology & SaaS | Cortex Agents, Cortex Search, Openflow |
| [Care analytics & churn prevention](../industries/telecom.md#churn-care) | Telecommunications | Cortex Agents, Snowflake ML, Openflow, Agents REST API |
| [Network operations assistant](../industries/telecom.md#network-ops) | Telecommunications | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Snowpipe Streaming |
| [Guest review & feedback intelligence](../industries/travel-hospitality.md#guest-feedback) | Travel & Hospitality | Snowflake CoWork, Openflow, Marketplace, Sharing & Clean Rooms |

## Function use cases (14)

| Use case | Domain | Also uses |
|---|---|---|
| [100% interaction QA & compliance scoring](../functions/customer-service.md#qa-compliance) | Customer Service & Support |  |
| [Real-time agent assist & after-call summaries](../functions/customer-service.md#agent-assist) | Customer Service & Support | Cortex Search, Snowpipe Streaming, Agents REST API |
| [AI-generated data catalog & documentation](../functions/data-platform.md#data-catalog-enrichment) | Data & Analytics Platform | Snowflake CoCo, dbt Projects on Snowflake, Horizon Governance |
| [Accounts payable invoice automation](../functions/finance.md#invoice-ap-automation) | Finance & FP&A | Cortex Agents, Openflow, Dynamic Tables, Streamlit in Snowflake, Managed MCP Servers |
| [Spend & contract compliance analytics](../functions/finance.md#spend-analytics) | Finance & FP&A | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Skills-based internal mobility & recruiting](../functions/hr.md#talent-matching) | HR & People | Openflow |
| [Workforce & attrition analytics](../functions/hr.md#workforce-analytics) | HR & People | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML, Openflow |
| [IT service desk triage & resolution](../functions/it-security.md#itsm-triage) | IT, Security & SOC | Cortex Agents, Cortex Search, Openflow, Managed MCP Servers, MCP Gateway |
| [SOC threat-hunting co-pilot](../functions/it-security.md#soc-copilot) | IT, Security & SOC | Cortex Agents, Cortex Analyst, Semantic Views, Snowpipe Streaming, Iceberg Tables |
| [Contract intelligence & obligation tracking](../functions/legal-compliance.md#contract-intelligence) | Legal, Risk & Compliance | Cortex Agents, Snowflake CoWork, Cortex Search, Openflow |
| [eDiscovery & investigation triage](../functions/legal-compliance.md#ediscovery) | Legal, Risk & Compliance | Cortex Search |
| [Governed marketing content generation](../functions/sales-marketing.md#content-generation) | Sales & Marketing | Cortex Search, Openflow, Managed MCP Servers |
| [Lead scoring & next-best-action](../functions/sales-marketing.md#lead-scoring) | Sales & Marketing | Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Supplier onboarding & risk screening](../functions/supply-chain-ops.md#supplier-onboarding) | Supply Chain & Procurement | Cortex Agents, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |

## CoCo use cases (3)

| Use case | Domain | Also uses |
|---|---|---|
| [Build an AI Functions enrichment pipeline](../coco/ai-apps-agents.md#coco-ai-functions-pipeline) | CoCo · AI apps & agents | Snowflake CoCo, Dynamic Tables |
| [Create a RAG pipeline and Cortex Search service over documents](../coco/ai-apps-agents.md#coco-rag-service) | CoCo · AI apps & agents | Snowflake CoCo, Cortex Search |
| [Enable AI guardrails and gateway policies](../coco/governance-security.md#coco-guardrails-setup) | CoCo · Governance & security | Snowflake CoCo, Cortex AI Gateway, Cortex AI Guardrails |

## Blueprint use cases (4)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: document review workbench](../build/document-review-app.md) | Build guide | Openflow, Dynamic Tables, Streamlit in Snowflake, Horizon Governance |
| [Build: governed knowledge assistant (ACL-aware RAG)](../build/governed-rag-app.md) | Build guide | Cortex Search, Openflow, Dynamic Tables, Streamlit in Snowflake, Cortex AI Guardrails |
| [KYC / AML investigation co-pilot](../use-cases/kyc-aml.md) | Financial services | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Claims & clinical document intelligence](../use-cases/claims-documents.md) | Insurance / Healthcare | Cortex Agents, Semantic Views, Cortex Search, Cortex AI Guardrails, Horizon Governance |
