# Industry reference architectures

**16 industries · 59 use cases.** Each is drawn on the same [swim-lane framework](../reference-architectures/framework.md) and mapped to Snowflake products, patterns and official quickstarts. Use the [Use-case explorer](../explorer.md) to filter by product.

| Domain | Use cases |
|---|---|
| :material-bank: **[Financial Services (Banking & Capital Markets)](financial-services.md)** | [AML / fraud alert investigation co-pilot](financial-services.md#aml-alert-triage) · [Research, filings & earnings-call intelligence](financial-services.md#research-intelligence) · [Wealth advisor co-pilot](financial-services.md#wealth-advisor) · [Liquidity, risk & regulatory reporting assistant](financial-services.md#liquidity-regulatory) · [Commercial credit memo generation](financial-services.md#credit-memo) · [Complaints & conduct-risk analytics](financial-services.md#complaints-conduct) |
| :material-shield: **[Insurance](insurance.md)** | [Claims intake & adjudication agent](insurance.md#claims-agent) · [Commercial underwriting submission triage](insurance.md#underwriting-triage) · [Policyholder service assistant](insurance.md#policy-servicing) · [Claims fraud detection & SIU referral](insurance.md#fraud-siu) |
| :material-hospital: **[Healthcare & Life Sciences](healthcare-life-sciences.md)** | [Payer contact-center agent](healthcare-life-sciences.md#payer-contact-center) · [Prior-authorization review automation](healthcare-life-sciences.md#prior-auth) · [Clinical trial design & site-selection assistant](healthcare-life-sciences.md#clinical-trials) · [Pharmacovigilance adverse-event extraction](healthcare-life-sciences.md#pharmacovigilance) · [Clinical documentation summarization](healthcare-life-sciences.md#provider-documentation) |
| :material-cart: **[Retail & Consumer Goods](retail-cpg.md)** | [Retail intelligence agent for business users](retail-cpg.md#retail-intelligence-agent) · [Voice-of-customer & review intelligence](retail-cpg.md#voc-reviews) · [Real-time recommendations & agentic commerce](retail-cpg.md#realtime-reco) · [Product catalog search & enrichment](retail-cpg.md#catalog-enrichment) · [Demand forecasting with explainable narratives](retail-cpg.md#demand-forecast) · [Store operations assistant](retail-cpg.md#store-ops-assistant) |
| :material-factory: **[Manufacturing & Industrial](manufacturing.md)** | [Predictive maintenance & technician co-pilot](manufacturing.md#predictive-maintenance) · [Golden batch & process optimization](manufacturing.md#golden-batch) · [Warranty & field-quality text mining](manufacturing.md#warranty-quality) · [Supplier risk & disruption response](manufacturing.md#supply-disruption) · [Engineering knowledge & design-spec search](manufacturing.md#engineering-knowledge) |
| :material-antenna: **[Telecommunications](telecom.md)** | [Network operations assistant](telecom.md#network-ops) · [Care analytics & churn prevention](telecom.md#churn-care) · [Field technician co-pilot](telecom.md#field-tech) · [Billing dispute resolution assistant](telecom.md#telco-billing-disputes) |
| :material-television: **[Media, Advertising & Entertainment](media-advertising.md)** | [Content metadata enrichment & discovery](media-advertising.md#content-enrichment) · [Natural-language audience & clean-room insights](media-advertising.md#audience-insights) · [Campaign performance agent](media-advertising.md#campaign-agent) |
| :material-account-balance: **[Public Sector](public-sector.md)** | [Constituent services assistant](public-sector.md#constituent-services) · [Grants & procurement document review](public-sector.md#grants-procurement) · [Policy research & legislative analysis agent](public-sector.md#policy-research) |
| :material-flash: **[Energy & Utilities](energy-utilities.md)** | [Predictive grid maintenance](energy-utilities.md#grid-maintenance) · [Outage response & customer communications](energy-utilities.md#outage-comms) · [Regulatory filings & ESG reporting assistant](energy-utilities.md#regulatory-esg) |
| :material-airplane: **[Travel & Hospitality](travel-hospitality.md)** | [Guest review & feedback intelligence](travel-hospitality.md#guest-feedback) · [Revenue management co-pilot](travel-hospitality.md#revenue-copilot) · [Disruption re-accommodation agent](travel-hospitality.md#disruption-reaccommodation) |
| :material-cloud: **[Technology & SaaS](technology-saas.md)** | [Embedded "ask your data" for SaaS tenants](technology-saas.md#embedded-analytics) · [Support ticket deflection & agent assist](technology-saas.md#support-deflection) · [Sales call & pipeline intelligence](technology-saas.md#sales-intelligence) · [AI control tower (FinOps & security for agents)](technology-saas.md#ai-control-tower) |
| :material-truck-fast: **[Logistics & Transportation](logistics-transportation.md)** | [Shipment exception management agent](logistics-transportation.md#shipment-exceptions) · [Freight document processing (BOL, customs, invoices)](logistics-transportation.md#freight-docs) · [Fleet maintenance & driver safety insights](logistics-transportation.md#fleet-maintenance) |
| :material-school: **[Education](education.md)** | [Student success & early-alert agent](education.md#student-success) · [Campus services assistant](education.md#campus-assistant) · [Research grants & publications intelligence](education.md#research-admin) |
| :material-car: **[Automotive & Mobility](automotive-mobility.md)** | [Connected-vehicle diagnostics assistant](automotive-mobility.md#connected-vehicle) · [Dealer service advisor co-pilot](automotive-mobility.md#dealer-service) · [Warranty claim fraud & quality analytics](automotive-mobility.md#warranty-analytics-auto) |
| :material-sprout: **[Agriculture & Food](agriculture-food.md)** | [Agronomy & yield advisor](agriculture-food.md#yield-advisor) · [Food safety & traceability investigations](agriculture-food.md#food-safety-trace) |
| :material-gamepad-variant: **[Gaming & Interactive Entertainment](gaming.md)** | [Player feedback & sentiment intelligence](gaming.md#player-feedback) · [Live-ops & economy analyst agent](gaming.md#liveops-analyst) |

## Pattern coverage

| Domain | RAG over documents | Conversational analytics (text-to-SQL) | Document & text intelligence | Agentic multi-tool | Multimodal (audio, image, video) | Predictive ML + GenAI | Real-time / event-driven AI |
|---|---|---|---|---|---|---|---|
| [Financial Services (Banking & Capital Markets)](financial-services.md) | 4 | 5 | 2 | 3 | 1 | 1 |  |
| [Insurance](insurance.md) | 2 | 2 | 3 | 3 | 1 | 2 |  |
| [Healthcare & Life Sciences](healthcare-life-sciences.md) | 4 | 2 | 3 | 3 | 1 |  | 1 |
| [Retail & Consumer Goods](retail-cpg.md) | 3 | 3 | 2 | 3 | 1 | 2 | 1 |
| [Manufacturing & Industrial](manufacturing.md) | 2 | 2 | 2 | 3 |  | 3 | 2 |
| [Telecommunications](telecom.md) | 1 | 2 |  | 4 | 2 | 1 |  |
| [Media, Advertising & Entertainment](media-advertising.md) | 1 | 2 | 1 | 2 | 1 | 1 |  |
| [Public Sector](public-sector.md) | 2 | 2 | 1 | 2 |  |  |  |
| [Energy & Utilities](energy-utilities.md) | 2 | 1 |  | 2 | 1 | 1 | 1 |
| [Travel & Hospitality](travel-hospitality.md) |  | 1 | 1 | 2 |  | 2 | 1 |
| [Technology & SaaS](technology-saas.md) | 1 | 3 | 1 | 3 | 1 |  |  |
| [Logistics & Transportation](logistics-transportation.md) | 1 |  | 1 | 1 |  | 2 | 1 |
| [Education](education.md) | 1 | 3 | 1 | 1 |  | 1 |  |
| [Automotive & Mobility](automotive-mobility.md) | 2 | 2 | 1 |  |  | 2 | 1 |
| [Agriculture & Food](agriculture-food.md) | 1 | 1 | 1 | 2 |  | 1 |  |
| [Gaming & Interactive Entertainment](gaming.md) |  | 1 | 1 | 1 |  | 1 | 1 |

## Product coverage

| Product | Use cases |
|---|---|
| [Openflow](../products/openflow.md) | 46 |
| [Cortex Agents](../products/cortex-agents.md) | 44 |
| [Cortex Analyst](../products/cortex-analyst.md) | 34 |
| [Semantic Views](../products/semantic-views.md) | 34 |
| [AI Functions](../products/ai-functions.md) | 34 |
| [Snowflake CoWork](../products/cowork.md) | 31 |
| [Cortex Search](../products/cortex-search.md) | 31 |
| [Marketplace, Sharing & Clean Rooms](../products/marketplace-sharing.md) | 21 |
| [Snowflake ML](../products/snowflake-ml.md) | 19 |
| [Snowpipe Streaming](../products/snowpipe-streaming.md) | 18 |
| [Managed MCP Servers](../products/managed-mcp.md) | 14 |
| [Agents REST API](../products/agents-rest-api.md) | 13 |
| [Streamlit in Snowflake](../products/streamlit.md) | 10 |
| [Dynamic Tables](../products/dynamic-tables.md) | 7 |
| [MCP Gateway](../products/mcp-gateway.md) | 5 |
| [Horizon Governance](../products/horizon.md) | 5 |
| [Cortex AI Guardrails](../products/guardrails.md) | 3 |
| [Iceberg Tables](../products/iceberg.md) | 2 |
| [Snowpark Container Services](../products/spcs.md) | 1 |
| [Cortex AI Gateway](../products/ai-gateway.md) | 1 |
| [AI Observability & Evals](../products/ai-observability.md) | 1 |
