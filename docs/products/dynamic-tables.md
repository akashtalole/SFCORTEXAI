# Dynamic Tables

Declarative, incrementally refreshed pipelines.

[:octicons-book-24: Learn more](../reference-architectures/framework.md) · [:material-filter: Open in explorer](../explorer.md#product=dynamic-tables)

**28 use cases** use Dynamic Tables.

## Industry use cases (12)

| Use case | Domain | Also uses |
|---|---|---|
| [Outage response & customer communications](../industries/energy-utilities.md#outage-comms) | Energy & Utilities | Cortex Agents, AI Functions, Snowpipe Streaming, Marketplace, Sharing & Clean Rooms, Managed MCP Servers |
| [AML / fraud alert investigation co-pilot](../industries/financial-services.md#aml-alert-triage) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Real-time payments fraud scoring & analyst co-pilot](../industries/financial-services.md#payments-fraud-rt) | Financial Services (Banking & Capital Markets) | Cortex Agents, AI Functions, Snowflake ML, Openflow, Snowpipe Streaming |
| [Commission statement ingestion & reconciliation](../industries/insurance-distribution.md#commission-reconciliation) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Cortex Analyst, Semantic Views, AI Functions, Openflow |
| [Lead scoring & licensed-agent routing](../industries/insurance-distribution.md#lead-routing) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, AI Functions, Snowflake ML, Openflow, Snowpipe Streaming |
| [New-business case status & NIGO resolution agent](../industries/insurance-distribution.md#case-status-nigo) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, AI Functions, Openflow, Managed MCP Servers, Agents REST API |
| [Predictive ETA & proactive notifications](../industries/logistics-transportation.md#eta-prediction) | Logistics & Transportation | AI Functions, Snowflake ML, Snowpipe Streaming, Marketplace, Sharing & Clean Rooms, Agents REST API |
| [Shipment exception management agent](../industries/logistics-transportation.md#shipment-exceptions) | Logistics & Transportation | Cortex Agents, AI Functions, Snowflake ML, Openflow, Snowpipe Streaming |
| [Predictive maintenance & technician co-pilot](../industries/manufacturing.md#predictive-maintenance) | Manufacturing & Industrial | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Snowflake ML |
| [Retail intelligence agent for business users](../industries/retail-cpg.md#retail-intelligence-agent) | Retail & Consumer Goods | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [AI control tower (FinOps & security for agents)](../industries/technology-saas.md#ai-control-tower) | Technology & SaaS | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex AI Gateway |
| [Disruption re-accommodation agent](../industries/travel-hospitality.md#disruption-reaccommodation) | Travel & Hospitality | Cortex Agents, Snowpipe Streaming, Managed MCP Servers, MCP Gateway |

## Function use cases (2)

| Use case | Domain | Also uses |
|---|---|---|
| [Accounts payable invoice automation](../functions/finance.md#invoice-ap-automation) | Finance & FP&A | Cortex Agents, AI Functions, Openflow, Streamlit in Snowflake, Managed MCP Servers |
| [AI usage control tower](../functions/it-security.md#ai-governance-tower) | IT, Security & SOC | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex AI Gateway |

## CoCo use cases (7)

| Use case | Domain | Also uses |
|---|---|---|
| [Build an AI Functions enrichment pipeline](../coco/ai-apps-agents.md#coco-ai-functions-pipeline) | CoCo · AI apps & agents | Snowflake CoCo, AI Functions |
| [Build a Snowpipe Streaming pipeline](../coco/data-engineering.md#coco-streaming-pipeline) | CoCo · Data engineering | Snowflake CoCo, Snowpipe Streaming |
| [Build an ingestion pipeline from a source description](../coco/data-engineering.md#coco-ingest-pipeline) | CoCo · Data engineering | Snowflake CoCo, Snowpipe Streaming |
| [Convert task-and-stream pipelines to Dynamic Tables](../coco/data-engineering.md#coco-dynamic-tables) | CoCo · Data engineering | Snowflake CoCo |
| [Productionize features in the Feature Store](../coco/data-science-ml.md#coco-feature-store) | CoCo · Data science & ML | Snowflake CoCo, Snowflake ML |
| [Create freshness SLAs and alerts](../coco/operations-reliability.md#coco-alert-on-sla) | CoCo · Operations & reliability | Snowflake CoCo, Horizon Governance |
| [Speed up long-running dbt builds](../coco/performance-cost.md#coco-dbt-performance) | CoCo · Performance & cost (FinOps) | Snowflake CoCo, dbt Projects on Snowflake |

## Blueprint use cases (7)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: document review workbench](../build/document-review-app.md) | Build guide | AI Functions, Openflow, Streamlit in Snowflake, Horizon Governance |
| [Build: governed knowledge assistant (ACL-aware RAG)](../build/governed-rag-app.md) | Build guide | Cortex Search, AI Functions, Openflow, Streamlit in Snowflake, Cortex AI Guardrails |
| [Real-time payments fraud & scam interdiction](../use-cases/payments-fraud-scams.md) | Financial services | Cortex Agents, Cortex Search, AI Functions, Snowflake ML, Snowpipe Streaming |
| [Payer prior authorization automation (FHIR + agents)](../use-cases/prior-authorization.md) | Healthcare payers | Cortex Agents, Cortex Search, AI Functions, Openflow, Streamlit in Snowflake |
| [Enterprise AI control tower](../use-cases/ai-control-tower.md) | IT & security | Cortex Agents, Snowflake CoWork, Cortex AI Gateway, MCP Gateway, Cortex AI Guardrails |
| [Insurance distribution (IMO / FMO) agent network](../use-cases/insurance-distribution.md) | Insurance distribution | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, AI Functions |
| [Autonomous network operations (closed-loop AIOps)](../use-cases/autonomous-network-ops.md) | Telecom & infrastructure | Cortex Agents, Cortex Search, Snowflake ML, Snowpipe Streaming, Streamlit in Snowflake |
