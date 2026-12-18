# AI Functions

SQL-native LLM functions (AI_COMPLETE, AI_EXTRACT, AI_CLASSIFY, AI_TRANSCRIBE...) for batch pipelines.

[:octicons-book-24: Learn more](../reference-architectures/patterns/docintel.md) · [:material-filter: Open in explorer](../explorer.md#product=ai-functions)

**113 use cases** use AI Functions.

## Industry use cases (74)

| Use case | Domain | Also uses |
|---|---|---|
| [Deforestation-free supply traceability (EUDR)](../industries/agriculture-food.md#deforestation-traceability) | Agriculture & Food | Cortex Agents, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Food safety & traceability investigations](../industries/agriculture-food.md#food-safety-trace) | Agriculture & Food | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms |
| [Recall & field-issue investigation](../industries/automotive-mobility.md#recall-investigation) | Automotive & Mobility | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Warranty claim fraud & quality analytics](../industries/automotive-mobility.md#warranty-analytics-auto) | Automotive & Mobility | Snowflake ML, Openflow |
| [Admissions document processing](../industries/education.md#admissions-docs) | Education | Streamlit in Snowflake, Horizon Governance |
| [Course feedback & curriculum insights](../industries/education.md#course-feedback) | Education | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow, AI Observability & Evals |
| [Research grants & publications intelligence](../industries/education.md#research-admin) | Education | Snowflake CoWork, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms |
| [Drone & visual asset inspection](../industries/energy-utilities.md#drone-inspection) | Energy & Utilities | Snowflake ML, Openflow, Agents REST API |
| [Outage response & customer communications](../industries/energy-utilities.md#outage-comms) | Energy & Utilities | Cortex Agents, Snowpipe Streaming, Dynamic Tables, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Predictive grid maintenance](../industries/energy-utilities.md#grid-maintenance) | Energy & Utilities | Cortex Agents, Snowflake CoWork, Cortex Search, Snowflake ML, Openflow |
| [AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Collections & hardship assistant](../industries/financial-services.md#collections-assistant) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Search, Snowflake ML, Openflow |
| [Commercial credit memo generation](../industries/financial-services.md#credit-memo) | Financial Services (Banking & Capital Markets) | Cortex Agents, Openflow, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Communications & trade surveillance triage](../industries/financial-services.md#trade-surveillance) | Financial Services (Banking & Capital Markets) | Cortex Agents, Cortex Search, Openflow, Streamlit in Snowflake |
| [Complaints & conduct-risk analytics](../industries/financial-services.md#complaints-conduct) | Financial Services (Banking & Capital Markets) | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Real-time payments fraud scoring & analyst co-pilot](../industries/financial-services.md#payments-fraud-rt) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake ML, Openflow, Snowpipe Streaming, Dynamic Tables |
| [Research, filings & earnings-call intelligence](../industries/financial-services.md#research-intelligence) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Player chat toxicity moderation](../industries/gaming.md#toxicity-moderation) | Gaming & Interactive Entertainment | Snowpipe Streaming, Streamlit in Snowflake, Agents REST API |
| [Player feedback & sentiment intelligence](../industries/gaming.md#player-feedback) | Gaming & Interactive Entertainment | Openflow, Snowpipe Streaming, Managed MCP Servers |
| [Clinical documentation summarization](../industries/healthcare-life-sciences.md#provider-documentation) | Healthcare & Life Sciences | Cortex Search, Openflow, Agents REST API, Cortex AI Guardrails, Horizon Governance |
| [Medical coding assistant (ICD-10 / CPT)](../industries/healthcare-life-sciences.md#medical-coding) | Healthcare & Life Sciences | Cortex Search, Openflow, Streamlit in Snowflake |
| [Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Pharmacovigilance adverse-event extraction](../industries/healthcare-life-sciences.md#pharmacovigilance) | Healthcare & Life Sciences | Cortex Search, Openflow, Snowpipe Streaming |
| [Prior-authorization review automation](../industries/healthcare-life-sciences.md#prior-auth) | Healthcare & Life Sciences | Cortex Agents, Cortex Search, Openflow |
| [Scientific literature & target discovery agent](../industries/healthcare-life-sciences.md#literature-discovery) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Claims fraud detection & SIU referral](../industries/insurance.md#fraud-siu) | Insurance | Cortex Agents, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms |
| [Claims intake & adjudication agent](../industries/insurance.md#claims-agent) | Insurance | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Commercial underwriting submission triage](../industries/insurance.md#underwriting-triage) | Insurance | Cortex Agents, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Policyholder service assistant](../industries/insurance.md#policy-servicing) | Insurance | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Subrogation opportunity detection](../industries/insurance.md#subrogation-recovery) | Insurance | Snowflake ML, Openflow, Streamlit in Snowflake |
| [Agent activation, retention & recruiting insights](../industries/insurance-distribution.md#agent-retention) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Analyst, Semantic Views, Snowflake ML, Openflow, Snowpipe Streaming |
| [Agent onboarding, contracting & licensing automation](../industries/insurance-distribution.md#contracting-licensing) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Openflow, Streamlit in Snowflake, Managed MCP Servers, MCP Gateway |
| [Annuity suitability & best-interest case review](../industries/insurance-distribution.md#suitability-review) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Cortex Search, Streamlit in Snowflake, Cortex AI Guardrails, Horizon Governance |
| [Book-of-business persistency & cross-sell](../industries/insurance-distribution.md#book-persistency) | Insurance Distribution (IMO / FMO / Agencies) | Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms, Agents REST API, Horizon Governance |
| [Commission statement ingestion & reconciliation](../industries/insurance-distribution.md#commission-reconciliation) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Cortex Analyst, Semantic Views, Openflow, Dynamic Tables |
| [Lead scoring & licensed-agent routing](../industries/insurance-distribution.md#lead-routing) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Snowflake ML, Openflow, Snowpipe Streaming, Dynamic Tables |
| [Marketing material generation & compliance pre-review](../industries/insurance-distribution.md#marketing-content-review) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Search, Streamlit in Snowflake, Agents REST API, Cortex AI Guardrails |
| [New-business case status & NIGO resolution agent](../industries/insurance-distribution.md#case-status-nigo) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Openflow, Dynamic Tables, Managed MCP Servers, Agents REST API |
| [Producer sales co-pilot (products, underwriting, quoting)](../industries/insurance-distribution.md#producer-copilot) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Sales call compliance (Medicare, TCPA, suitability)](../industries/insurance-distribution.md#sales-call-compliance) | Insurance Distribution (IMO / FMO / Agencies) | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow, Streamlit in Snowflake |
| [Customs HS-code classification](../industries/logistics-transportation.md#customs-classification) | Logistics & Transportation | Cortex Search, Openflow, Streamlit in Snowflake |
| [Fleet maintenance & driver safety insights](../industries/logistics-transportation.md#fleet-maintenance) | Logistics & Transportation | Snowflake CoWork, Cortex Search, Snowflake ML, Snowpipe Streaming |
| [Freight document processing (BOL, customs, invoices)](../industries/logistics-transportation.md#freight-docs) | Logistics & Transportation | Openflow |
| [Predictive ETA & proactive notifications](../industries/logistics-transportation.md#eta-prediction) | Logistics & Transportation | Snowflake ML, Snowpipe Streaming, Dynamic Tables, Marketplace, Sharing & Clean Rooms, Agents REST API |
| [Shipment exception management agent](../industries/logistics-transportation.md#shipment-exceptions) | Logistics & Transportation | Cortex Agents, Snowflake ML, Openflow, Snowpipe Streaming, Dynamic Tables |
| [Engineering knowledge & design-spec search](../industries/manufacturing.md#engineering-knowledge) | Manufacturing & Industrial | Snowflake CoWork, Cortex Search, Openflow |
| [Visual quality inspection with images](../industries/manufacturing.md#visual-inspection) | Manufacturing & Industrial | Cortex Agents, Snowpipe Streaming, Streamlit in Snowflake, Snowpark Container Services |
| [Warranty & field-quality text mining](../industries/manufacturing.md#warranty-quality) | Manufacturing & Industrial | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow, Marketplace, Sharing & Clean Rooms |
| [Campaign performance agent](../industries/media-advertising.md#campaign-agent) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML |
| [Content metadata enrichment & discovery](../industries/media-advertising.md#content-enrichment) | Media, Advertising & Entertainment | Cortex Search, Openflow |
| [Rights, licensing & royalty intelligence](../industries/media-advertising.md#rights-royalties) | Media, Advertising & Entertainment | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Subscriber churn & win-back](../industries/media-advertising.md#subscriber-churn) | Media, Advertising & Entertainment | Cortex Agents, Snowflake ML, Openflow, Snowpipe Streaming, Agents REST API |
| [Asset integrity & corrosion management](../industries/natural-resources.md#asset-integrity) | Mining, Oil & Gas | Cortex Agents, Snowflake ML, Snowpipe Streaming, Managed MCP Servers, MCP Gateway |
| [HSE incident analytics & learning](../industries/natural-resources.md#safety-incidents) | Mining, Oil & Gas | Snowflake CoWork, Cortex Search, Snowflake ML, Openflow |
| [Well & geological report intelligence](../industries/natural-resources.md#well-reports) | Mining, Oil & Gas | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [RFP & proposal response agent](../industries/professional-services.md#rfp-response) | Professional Services | Cortex Agents, Cortex Search, Openflow, Streamlit in Snowflake |
| [Benefits program integrity](../industries/public-sector.md#benefits-integrity) | Public Sector | Cortex Agents, Snowflake ML, Openflow, Streamlit in Snowflake, Horizon Governance |
| [FOIA / public-records request processing](../industries/public-sector.md#foia-records) | Public Sector | Cortex Search, Openflow, Streamlit in Snowflake, Horizon Governance |
| [Grants & procurement document review](../industries/public-sector.md#grants-procurement) | Public Sector | Cortex Agents, Cortex Search |
| [Construction project risk co-pilot](../industries/real-estate-construction.md#project-risk) | Real Estate & Construction | Cortex Agents, Snowflake CoWork, Snowflake ML, Openflow |
| [Lease abstraction & portfolio Q&A](../industries/real-estate-construction.md#lease-abstraction) | Real Estate & Construction | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Smart building energy optimization](../industries/real-estate-construction.md#building-energy) | Real Estate & Construction | Snowflake ML, Openflow, Snowpipe Streaming, Agents REST API |
| [Product catalog search & enrichment](../industries/retail-cpg.md#catalog-enrichment) | Retail & Consumer Goods | Cortex Search, Openflow |
| [Voice-of-customer & review intelligence](../industries/retail-cpg.md#voc-reviews) | Retail & Consumer Goods | Snowflake CoWork, Openflow, Streamlit in Snowflake |
| [Fan 360 & personalized engagement](../industries/sports-entertainment.md#fan-360) | Sports & Live Entertainment | Snowflake ML, Openflow, Snowpipe Streaming, Marketplace, Sharing & Clean Rooms, Agents REST API |
| [Game content tagging & highlights search](../industries/sports-entertainment.md#highlights-content) | Sports & Live Entertainment | Cortex Search, Openflow, Streamlit in Snowflake |
| [Sales call & pipeline intelligence](../industries/technology-saas.md#sales-intelligence) | Technology & SaaS | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Support ticket deflection & agent assist](../industries/technology-saas.md#support-deflection) | Technology & SaaS | Cortex Agents, Cortex Search, Openflow |
| [Care analytics & churn prevention](../industries/telecom.md#churn-care) | Telecommunications | Cortex Agents, Snowflake ML, Openflow, Agents REST API |
| [Network operations assistant](../industries/telecom.md#network-ops) | Telecommunications | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Snowpipe Streaming |
| [Guest review & feedback intelligence](../industries/travel-hospitality.md#guest-feedback) | Travel & Hospitality | Snowflake CoWork, Openflow, Marketplace, Sharing & Clean Rooms |
| [Loyalty personalization & offers](../industries/travel-hospitality.md#loyalty-personalization) | Travel & Hospitality | Snowflake ML, Openflow, Snowpipe Streaming, Agents REST API |
| [Voice contact-center intelligence](../industries/travel-hospitality.md#voice-contact-center) | Travel & Hospitality | Snowflake CoWork, Cortex Analyst, Semantic Views |

## Function use cases (26)

| Use case | Domain | Also uses |
|---|---|---|
| [100% interaction QA & compliance scoring](../functions/customer-service.md#qa-compliance) | Customer Service & Support |  |
| [Real-time agent assist & after-call summaries](../functions/customer-service.md#agent-assist) | Customer Service & Support | Cortex Search, Snowpipe Streaming, Agents REST API |
| [Voice-of-customer call analytics](../functions/customer-service.md#voice-analytics) | Customer Service & Support | Snowflake CoWork, Cortex Analyst, Semantic Views |
| [AI-generated data catalog & documentation](../functions/data-platform.md#data-catalog-enrichment) | Data & Analytics Platform | Snowflake CoCo, dbt Projects on Snowflake, Horizon Governance |
| [Data quality triage agent](../functions/data-platform.md#dq-agent) | Data & Analytics Platform | Cortex Agents, Managed MCP Servers, Horizon Governance |
| [Scope 3 emissions estimation](../functions/esg-sustainability.md#scope3-emissions) | ESG & Sustainability | Snowflake CoWork, Cortex Analyst, Semantic Views, Marketplace, Sharing & Clean Rooms |
| [Supplier ESG screening](../functions/esg-sustainability.md#supplier-esg) | ESG & Sustainability | Cortex Search, Marketplace, Sharing & Clean Rooms |
| [Accounts payable invoice automation](../functions/finance.md#invoice-ap-automation) | Finance & FP&A | Cortex Agents, Openflow, Dynamic Tables, Streamlit in Snowflake, Managed MCP Servers |
| [Cash application & collections](../functions/finance.md#cash-application) | Finance & FP&A | Cortex Agents, Openflow, Streamlit in Snowflake, Managed MCP Servers, MCP Gateway |
| [Spend & contract compliance analytics](../functions/finance.md#spend-analytics) | Finance & FP&A | Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Skills inference & learning recommendations](../functions/hr.md#skills-learning) | HR & People | Cortex Search, Openflow, Agents REST API, Horizon Governance |
| [Skills-based internal mobility & recruiting](../functions/hr.md#talent-matching) | HR & People | Openflow |
| [Workforce & attrition analytics](../functions/hr.md#workforce-analytics) | HR & People | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML, Openflow |
| [IT service desk triage & resolution](../functions/it-security.md#itsm-triage) | IT, Security & SOC | Cortex Agents, Cortex Search, Openflow, Managed MCP Servers, MCP Gateway |
| [SOC threat-hunting co-pilot](../functions/it-security.md#soc-copilot) | IT, Security & SOC | Cortex Agents, Cortex Analyst, Semantic Views, Snowpipe Streaming, Iceberg Tables |
| [Contract intelligence & obligation tracking](../functions/legal-compliance.md#contract-intelligence) | Legal, Risk & Compliance | Cortex Agents, Snowflake CoWork, Cortex Search, Openflow |
| [Privacy DSAR fulfilment](../functions/legal-compliance.md#privacy-dsar) | Legal, Risk & Compliance | Cortex Agents, Openflow, Streamlit in Snowflake, Horizon Governance |
| [eDiscovery & investigation triage](../functions/legal-compliance.md#ediscovery) | Legal, Risk & Compliance | Cortex Search |
| [Supplier bid evaluation](../functions/procurement.md#rfp-evaluation) | Procurement & Sourcing | Cortex Agents, Streamlit in Snowflake |
| [Supplier risk monitoring](../functions/procurement.md#supplier-risk) | Procurement & Sourcing | Snowflake CoWork, Cortex Search, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms |
| [Patent & prior-art landscape](../functions/product-rnd.md#patent-landscape) | Product & R&D | Cortex Agents, Snowflake CoWork, Cortex Search, Marketplace, Sharing & Clean Rooms |
| [Product feedback synthesis](../functions/product-rnd.md#feature-feedback) | Product & R&D | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow, Managed MCP Servers |
| [Competitive intelligence digest](../functions/sales-marketing.md#competitive-intel) | Sales & Marketing | Snowflake CoWork, Cortex Search, Openflow |
| [Governed marketing content generation](../functions/sales-marketing.md#content-generation) | Sales & Marketing | Cortex Search, Openflow, Managed MCP Servers |
| [Lead scoring & next-best-action](../functions/sales-marketing.md#lead-scoring) | Sales & Marketing | Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Supplier onboarding & risk screening](../functions/supply-chain-ops.md#supplier-onboarding) | Supply Chain & Procurement | Cortex Agents, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |

## CoCo use cases (4)

| Use case | Domain | Also uses |
|---|---|---|
| [Build an AI Functions enrichment pipeline](../coco/ai-apps-agents.md#coco-ai-functions-pipeline) | CoCo · AI apps & agents | Snowflake CoCo, Dynamic Tables |
| [Create a RAG pipeline and Cortex Search service over documents](../coco/ai-apps-agents.md#coco-rag-service) | CoCo · AI apps & agents | Snowflake CoCo, Cortex Search |
| [Enable AI guardrails and gateway policies](../coco/governance-security.md#coco-guardrails-setup) | CoCo · Governance & security | Snowflake CoCo, Cortex AI Gateway, Cortex AI Guardrails |
| [Find PII leaking into AI prompts and logs](../coco/governance-security.md#coco-pii-in-prompts) | CoCo · Governance & security | Snowflake CoCo, AI Observability & Evals, Horizon Governance |

## Blueprint use cases (9)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: document review workbench](../build/document-review-app.md) | Build guide | Openflow, Dynamic Tables, Streamlit in Snowflake, Horizon Governance |
| [Build: governed knowledge assistant (ACL-aware RAG)](../build/governed-rag-app.md) | Build guide | Cortex Search, Openflow, Dynamic Tables, Streamlit in Snowflake, Cortex AI Guardrails |
| [Enterprise deep-research & market-intelligence platform](../use-cases/deep-research-platform.md) | Cross-industry | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [KYC / AML investigation co-pilot](../use-cases/kyc-aml.md) | Financial services | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Real-time payments fraud & scam interdiction](../use-cases/payments-fraud-scams.md) | Financial services | Cortex Agents, Cortex Search, Snowflake ML, Snowpipe Streaming, Dynamic Tables |
| [Payer prior authorization automation (FHIR + agents)](../use-cases/prior-authorization.md) | Healthcare payers | Cortex Agents, Cortex Search, Openflow, Dynamic Tables, Streamlit in Snowflake |
| [Claims & clinical document intelligence](../use-cases/claims-documents.md) | Insurance / Healthcare | Cortex Agents, Semantic Views, Cortex Search, Cortex AI Guardrails, Horizon Governance |
| [Insurance distribution (IMO / FMO) agent network](../use-cases/insurance-distribution.md) | Insurance distribution | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Snowflake ML |
| [Retail media network with clean-room AI](../use-cases/retail-media-clean-room.md) | Retail & advertising | Cortex Agents, Cortex Analyst, Semantic Views, Snowflake ML, Marketplace, Sharing & Clean Rooms |
