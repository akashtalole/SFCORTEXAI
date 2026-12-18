# Snowflake ML

Model training, Feature Store, Model Registry and ML functions (FORECAST, ANOMALY_DETECTION).

[:octicons-book-24: Learn more](../reference-architectures/patterns/predictive.md) · [:material-filter: Open in explorer](../explorer.md#product=snowflake-ml)

**61 use cases** use Snowflake ML.

## Industry use cases (43)

| Use case | Domain | Also uses |
|---|---|---|
| [Agronomy & yield advisor](../industries/agriculture-food.md#yield-advisor) | Agriculture & Food | Cortex Agents, Cortex Search, Snowpipe Streaming, Marketplace, Sharing & Clean Rooms, Agents REST API |
| [Commodity procurement intelligence](../industries/agriculture-food.md#commodity-procurement) | Agriculture & Food | Cortex Agents, Snowflake CoWork, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms |
| [Connected-vehicle diagnostics assistant](../industries/automotive-mobility.md#connected-vehicle) | Automotive & Mobility | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [EV battery health & warranty risk](../industries/automotive-mobility.md#ev-battery) | Automotive & Mobility | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowpipe Streaming |
| [Warranty claim fraud & quality analytics](../industries/automotive-mobility.md#warranty-analytics-auto) | Automotive & Mobility | AI Functions, Openflow |
| [Student success & early-alert agent](../industries/education.md#student-success) | Education | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Drone & visual asset inspection](../industries/energy-utilities.md#drone-inspection) | Energy & Utilities | AI Functions, Openflow, Agents REST API |
| [Predictive grid maintenance](../industries/energy-utilities.md#grid-maintenance) | Energy & Utilities | Cortex Agents, Snowflake CoWork, Cortex Search, AI Functions, Openflow |
| [Collections & hardship assistant](../industries/financial-services.md#collections-assistant) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Search, AI Functions, Openflow |
| [Liquidity, risk & regulatory reporting assistant](../industries/financial-services.md#liquidity-regulatory) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Real-time payments fraud scoring & analyst co-pilot](../industries/financial-services.md#payments-fraud-rt) | Financial Services (Banking & Capital Markets) | Cortex Agents, AI Functions, Openflow, Snowpipe Streaming, Dynamic Tables |
| [In-game economy & monetization analyst](../industries/gaming.md#economy-monetization) | Gaming & Interactive Entertainment | Snowflake CoWork, Cortex Analyst, Semantic Views, Snowpipe Streaming |
| [Live-ops & economy analyst agent](../industries/gaming.md#liveops-analyst) | Gaming & Interactive Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Snowpipe Streaming |
| [Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Claims fraud detection & SIU referral](../industries/insurance.md#fraud-siu) | Insurance | Cortex Agents, AI Functions, Openflow, Marketplace, Sharing & Clean Rooms |
| [Commercial underwriting submission triage](../industries/insurance.md#underwriting-triage) | Insurance | Cortex Agents, AI Functions, Openflow, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Subrogation opportunity detection](../industries/insurance.md#subrogation-recovery) | Insurance | AI Functions, Openflow, Streamlit in Snowflake |
| [Agent activation, retention & recruiting insights](../industries/insurance-distribution.md#agent-retention) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Analyst, Semantic Views, AI Functions, Openflow, Snowpipe Streaming |
| [Book-of-business persistency & cross-sell](../industries/insurance-distribution.md#book-persistency) | Insurance Distribution (IMO / FMO / Agencies) | AI Functions, Openflow, Marketplace, Sharing & Clean Rooms, Agents REST API, Horizon Governance |
| [Lead scoring & licensed-agent routing](../industries/insurance-distribution.md#lead-routing) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, AI Functions, Openflow, Snowpipe Streaming, Dynamic Tables |
| [Fleet maintenance & driver safety insights](../industries/logistics-transportation.md#fleet-maintenance) | Logistics & Transportation | Snowflake CoWork, Cortex Search, AI Functions, Snowpipe Streaming |
| [Predictive ETA & proactive notifications](../industries/logistics-transportation.md#eta-prediction) | Logistics & Transportation | AI Functions, Snowpipe Streaming, Dynamic Tables, Marketplace, Sharing & Clean Rooms, Agents REST API |
| [Shipment exception management agent](../industries/logistics-transportation.md#shipment-exceptions) | Logistics & Transportation | Cortex Agents, AI Functions, Openflow, Snowpipe Streaming, Dynamic Tables |
| [Golden batch & process optimization](../industries/manufacturing.md#golden-batch) | Manufacturing & Industrial | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance) | Manufacturing & Industrial | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Openflow |
| [Campaign performance agent](../industries/media-advertising.md#campaign-agent) | Media, Advertising & Entertainment | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions |
| [Subscriber churn & win-back](../industries/media-advertising.md#subscriber-churn) | Media, Advertising & Entertainment | Cortex Agents, AI Functions, Openflow, Snowpipe Streaming, Agents REST API |
| [Asset integrity & corrosion management](../industries/natural-resources.md#asset-integrity) | Mining, Oil & Gas | Cortex Agents, AI Functions, Snowpipe Streaming, Managed MCP Servers, MCP Gateway |
| [HSE incident analytics & learning](../industries/natural-resources.md#safety-incidents) | Mining, Oil & Gas | Snowflake CoWork, Cortex Search, AI Functions, Openflow |
| [Engagement margin & utilization analyst](../industries/professional-services.md#engagement-margin) | Professional Services | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Benefits program integrity](../industries/public-sector.md#benefits-integrity) | Public Sector | Cortex Agents, AI Functions, Openflow, Streamlit in Snowflake, Horizon Governance |
| [Construction project risk co-pilot](../industries/real-estate-construction.md#project-risk) | Real Estate & Construction | Cortex Agents, Snowflake CoWork, AI Functions, Openflow |
| [Smart building energy optimization](../industries/real-estate-construction.md#building-energy) | Real Estate & Construction | AI Functions, Openflow, Snowpipe Streaming, Agents REST API |
| [Demand forecasting with explainable narratives](../industries/retail-cpg.md#demand-forecast) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Markdown & promo pricing co-pilot](../industries/retail-cpg.md#markdown-pricing) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Real-time recommendations & agentic commerce](../industries/retail-cpg.md#realtime-reco) | Retail & Consumer Goods | Cortex Agents, Cortex Search, Openflow, Snowpipe Streaming, Managed MCP Servers |
| [Dynamic ticket pricing assistant](../industries/sports-entertainment.md#dynamic-ticket-pricing) | Sports & Live Entertainment | Cortex Agents, Snowpipe Streaming, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Fan 360 & personalized engagement](../industries/sports-entertainment.md#fan-360) | Sports & Live Entertainment | AI Functions, Openflow, Snowpipe Streaming, Marketplace, Sharing & Clean Rooms, Agents REST API |
| [Product-qualified leads & expansion signals](../industries/technology-saas.md#product-qualified-leads) | Technology & SaaS | Cortex Agents, Cortex Analyst, Semantic Views, Openflow, Snowpipe Streaming |
| [Care analytics & churn prevention](../industries/telecom.md#churn-care) | Telecommunications | Cortex Agents, AI Functions, Openflow, Agents REST API |
| [Network capacity planning](../industries/telecom.md#capacity-planning) | Telecommunications | Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow, Snowpipe Streaming |
| [Loyalty personalization & offers](../industries/travel-hospitality.md#loyalty-personalization) | Travel & Hospitality | AI Functions, Openflow, Snowpipe Streaming, Agents REST API |
| [Revenue management co-pilot](../industries/travel-hospitality.md#revenue-copilot) | Travel & Hospitality | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |

## Function use cases (8)

| Use case | Domain | Also uses |
|---|---|---|
| [Snowflake FinOps agent](../functions/data-platform.md#finops-agent) | Data & Analytics Platform | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views |
| [FP&A planning co-pilot](../functions/finance.md#fpa-copilot) | Finance & FP&A | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Workforce & attrition analytics](../functions/hr.md#workforce-analytics) | HR & People | Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions, Openflow |
| [Vulnerability prioritization agent](../functions/it-security.md#vuln-prioritization) | IT, Security & SOC | Cortex Agents, Cortex Search, Openflow, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [Supplier risk monitoring](../functions/procurement.md#supplier-risk) | Procurement & Sourcing | Snowflake CoWork, Cortex Search, AI Functions, Openflow, Marketplace, Sharing & Clean Rooms |
| [Lead scoring & next-best-action](../functions/sales-marketing.md#lead-scoring) | Sales & Marketing | AI Functions, Openflow, Marketplace, Sharing & Clean Rooms, Streamlit in Snowflake |
| [Marketing mix & budget co-pilot](../functions/sales-marketing.md#marketing-mix) | Sales & Marketing | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Inventory optimization assistant](../functions/supply-chain-ops.md#inventory-optimization) | Supply Chain & Procurement | Cortex Agents, Snowflake CoWork, Openflow |

## CoCo use cases (5)

| Use case | Domain | Also uses |
|---|---|---|
| [Exploratory data analysis in notebooks](../coco/data-science-ml.md#coco-eda) | CoCo · Data science & ML | Snowflake CoCo |
| [Forecasting and anomaly detection with ML functions](../coco/data-science-ml.md#coco-forecasting) | CoCo · Data science & ML | Snowflake CoCo |
| [Productionize features in the Feature Store](../coco/data-science-ml.md#coco-feature-store) | CoCo · Data science & ML | Snowflake CoCo, Dynamic Tables |
| [Set up model monitoring and drift alerts](../coco/data-science-ml.md#coco-ml-monitoring) | CoCo · Data science & ML | Snowflake CoCo, AI Observability & Evals |
| [Train, register and deploy a model to SPCS](../coco/data-science-ml.md#coco-train-register-deploy) | CoCo · Data science & ML | Snowflake CoCo, Snowpark Container Services, AI Observability & Evals |

## Blueprint use cases (5)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: custom model service on SPCS](../build/spcs-genai-app.md) | Build guide | Snowpark Container Services, Horizon Governance |
| [Real-time payments fraud & scam interdiction](../use-cases/payments-fraud-scams.md) | Financial services | Cortex Agents, Cortex Search, AI Functions, Snowpipe Streaming, Dynamic Tables |
| [Insurance distribution (IMO / FMO) agent network](../use-cases/insurance-distribution.md) | Insurance distribution | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, AI Functions |
| [Retail media network with clean-room AI](../use-cases/retail-media-clean-room.md) | Retail & advertising | Cortex Agents, Cortex Analyst, Semantic Views, AI Functions, Marketplace, Sharing & Clean Rooms |
| [Autonomous network operations (closed-loop AIOps)](../use-cases/autonomous-network-ops.md) | Telecom & infrastructure | Cortex Agents, Cortex Search, Snowpipe Streaming, Dynamic Tables, Streamlit in Snowflake |
