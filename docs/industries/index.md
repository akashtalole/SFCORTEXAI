# Industry reference architectures

**11 industries · 40 use cases**, each drawn on the same [swim-lane framework](../reference-architectures/framework.md) and mapped to Cortex AI services and
official Snowflake quickstarts.

| Industry | Use cases |
|---|---|
| :material-bank: **[Financial Services (Banking & Capital Markets)](financial-services.md)** | [AML / fraud alert investigation co-pilot](financial-services.md#aml-alert-triage) · [Research, filings & earnings-call intelligence](financial-services.md#research-intelligence) · [Wealth advisor co-pilot](financial-services.md#wealth-advisor) · [Liquidity, risk & regulatory reporting assistant](financial-services.md#liquidity-regulatory) · [Commercial credit memo generation](financial-services.md#credit-memo) |
| :material-shield: **[Insurance](insurance.md)** | [Claims intake & adjudication agent](insurance.md#claims-agent) · [Commercial underwriting submission triage](insurance.md#underwriting-triage) · [Policyholder service assistant](insurance.md#policy-servicing) |
| :material-hospital: **[Healthcare & Life Sciences](healthcare-life-sciences.md)** | [Payer contact-center agent](healthcare-life-sciences.md#payer-contact-center) · [Prior-authorization review automation](healthcare-life-sciences.md#prior-auth) · [Clinical trial design & site-selection assistant](healthcare-life-sciences.md#clinical-trials) · [Pharmacovigilance adverse-event extraction](healthcare-life-sciences.md#pharmacovigilance) |
| :material-cart: **[Retail & Consumer Goods](retail-cpg.md)** | [Retail intelligence agent for business users](retail-cpg.md#retail-intelligence-agent) · [Voice-of-customer & review intelligence](retail-cpg.md#voc-reviews) · [Real-time recommendations & agentic commerce](retail-cpg.md#realtime-reco) · [Product catalog search & enrichment](retail-cpg.md#catalog-enrichment) · [Demand forecasting with explainable narratives](retail-cpg.md#demand-forecast) |
| :material-factory: **[Manufacturing & Industrial](manufacturing.md)** | [Predictive maintenance & technician co-pilot](manufacturing.md#predictive-maintenance) · [Golden batch & process optimization](manufacturing.md#golden-batch) · [Warranty & field-quality text mining](manufacturing.md#warranty-quality) · [Supplier risk & disruption response](manufacturing.md#supply-disruption) |
| :material-antenna: **[Telecommunications](telecom.md)** | [Network operations assistant](telecom.md#network-ops) · [Care analytics & churn prevention](telecom.md#churn-care) · [Field technician co-pilot](telecom.md#field-tech) |
| :material-television: **[Media, Advertising & Entertainment](media-advertising.md)** | [Content metadata enrichment & discovery](media-advertising.md#content-enrichment) · [Natural-language audience & clean-room insights](media-advertising.md#audience-insights) · [Campaign performance agent](media-advertising.md#campaign-agent) |
| :material-account-balance: **[Public Sector](public-sector.md)** | [Constituent services assistant](public-sector.md#constituent-services) · [Grants & procurement document review](public-sector.md#grants-procurement) · [Policy research & legislative analysis agent](public-sector.md#policy-research) |
| :material-flash: **[Energy & Utilities](energy-utilities.md)** | [Predictive grid maintenance](energy-utilities.md#grid-maintenance) · [Outage response & customer communications](energy-utilities.md#outage-comms) · [Regulatory filings & ESG reporting assistant](energy-utilities.md#regulatory-esg) |
| :material-airplane: **[Travel & Hospitality](travel-hospitality.md)** | [Guest review & feedback intelligence](travel-hospitality.md#guest-feedback) · [Revenue management co-pilot](travel-hospitality.md#revenue-copilot) · [Disruption re-accommodation agent](travel-hospitality.md#disruption-reaccommodation) |
| :material-cloud: **[Technology & SaaS](technology-saas.md)** | [Embedded "ask your data" for SaaS tenants](technology-saas.md#embedded-analytics) · [Support ticket deflection & agent assist](technology-saas.md#support-deflection) · [Sales call & pipeline intelligence](technology-saas.md#sales-intelligence) · [AI control tower (FinOps & security for agents)](technology-saas.md#ai-control-tower) |

## Pattern coverage matrix

| Industry | RAG over documents | Conversational analytics (text-to-SQL) | Document & text intelligence at scale | Agentic multi-tool | Multimodal (audio, image, video) | Predictive ML + GenAI | Real-time / event-driven AI |
|---|---|---|---|---|---|---|---|
| [Financial Services (Banking & Capital Markets)](financial-services.md) | 4 | 4 | 1 | 3 | 1 | 1 |  |
| [Insurance](insurance.md) | 2 | 2 | 2 | 2 | 1 | 1 |  |
| [Healthcare & Life Sciences](healthcare-life-sciences.md) | 3 | 2 | 2 | 3 | 1 |  | 1 |
| [Retail & Consumer Goods](retail-cpg.md) | 2 | 2 | 2 | 3 | 1 | 2 | 1 |
| [Manufacturing & Industrial](manufacturing.md) | 1 | 2 | 1 | 3 |  | 3 | 2 |
| [Telecommunications](telecom.md) | 1 | 1 |  | 3 | 2 | 1 |  |
| [Media, Advertising & Entertainment](media-advertising.md) | 1 | 2 | 1 | 2 | 1 | 1 |  |
| [Public Sector](public-sector.md) | 2 | 2 | 1 | 2 |  |  |  |
| [Energy & Utilities](energy-utilities.md) | 2 | 1 |  | 2 | 1 | 1 | 1 |
| [Travel & Hospitality](travel-hospitality.md) |  | 1 | 1 | 2 |  | 2 | 1 |
| [Technology & SaaS](technology-saas.md) | 1 | 3 | 1 | 3 | 1 |  |  |

*Numbers are how many use cases in that industry use the pattern.*
