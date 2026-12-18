# Horizon Governance

RBAC, masking, row access, tags, lineage and classification.

[:octicons-book-24: Learn more](../security/index.md) · [:material-filter: Open in explorer](../explorer.md#product=horizon)

**49 use cases** use Horizon Governance.

## Industry use cases (13)

| Use case | Domain | Also uses |
|---|---|---|
| [Admissions document processing](../industries/education.md#admissions-docs) | Education | AI Functions, Streamlit in Snowflake |
| [Student success & early-alert agent](../industries/education.md#student-success) | Education | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Snowflake ML |
| [Wealth advisor co-pilot](../industries/financial-services.md#wealth-advisor) | Financial Services (Banking & Capital Markets) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Clinical documentation summarization](../industries/healthcare-life-sciences.md#provider-documentation) | Healthcare & Life Sciences | Cortex Search, AI Functions, Openflow, Agents REST API, Cortex AI Guardrails |
| [Payer contact-center agent](../industries/healthcare-life-sciences.md#payer-contact-center) | Healthcare & Life Sciences | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Agent onboarding, contracting & licensing automation](../industries/insurance-distribution.md#contracting-licensing) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, AI Functions, Openflow, Streamlit in Snowflake, Managed MCP Servers |
| [Annuity suitability & best-interest case review](../industries/insurance-distribution.md#suitability-review) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Cortex Search, AI Functions, Streamlit in Snowflake, Cortex AI Guardrails |
| [Book-of-business persistency & cross-sell](../industries/insurance-distribution.md#book-persistency) | Insurance Distribution (IMO / FMO / Agencies) | AI Functions, Snowflake ML, Openflow, Marketplace, Sharing & Clean Rooms, Agents REST API |
| [Upline & agency production analytics](../industries/insurance-distribution.md#upline-analytics) | Insurance Distribution (IMO / FMO / Agencies) | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Openflow |
| [Benefits program integrity](../industries/public-sector.md#benefits-integrity) | Public Sector | Cortex Agents, AI Functions, Snowflake ML, Openflow, Streamlit in Snowflake |
| [FOIA / public-records request processing](../industries/public-sector.md#foia-records) | Public Sector | Cortex Search, AI Functions, Openflow, Streamlit in Snowflake |
| [Fan 360 & personalized engagement](../industries/sports-entertainment.md#fan-360) | Sports & Live Entertainment | AI Functions, Snowflake ML, Openflow, Snowpipe Streaming, Marketplace, Sharing & Clean Rooms |
| [Embedded "ask your data" for SaaS tenants](../industries/technology-saas.md#embedded-analytics) | Technology & SaaS | Cortex Agents, Cortex Analyst, Semantic Views, Snowpipe Streaming, Agents REST API |

## Function use cases (6)

| Use case | Domain | Also uses |
|---|---|---|
| [AI-generated data catalog & documentation](../functions/data-platform.md#data-catalog-enrichment) | Data & Analytics Platform | Snowflake CoCo, AI Functions, dbt Projects on Snowflake |
| [Data quality triage agent](../functions/data-platform.md#dq-agent) | Data & Analytics Platform | Cortex Agents, AI Functions, Managed MCP Servers |
| [Employee policy & benefits assistant](../functions/hr.md#hr-policy-assistant) | HR & People | Cortex Agents, Snowflake CoWork, Cortex Analyst, Semantic Views, Cortex Search |
| [Skills inference & learning recommendations](../functions/hr.md#skills-learning) | HR & People | Cortex Search, AI Functions, Openflow, Agents REST API |
| [Workforce & attrition analytics](../functions/hr.md#workforce-analytics) | HR & People | Snowflake CoWork, Cortex Analyst, Semantic Views, AI Functions, Snowflake ML |
| [Privacy DSAR fulfilment](../functions/legal-compliance.md#privacy-dsar) | Legal, Risk & Compliance | Cortex Agents, AI Functions, Openflow, Streamlit in Snowflake |

## CoCo use cases (15)

| Use case | Domain | Also uses |
|---|---|---|
| [Security review of an agent definition](../coco/ai-apps-agents.md#coco-agent-security-review) | CoCo · AI apps & agents | Cortex Agents, Snowflake CoCo, Cortex AI Guardrails |
| [Add data-quality checks and data metric functions](../coco/data-engineering.md#coco-data-quality) | CoCo · Data engineering | Snowflake CoCo |
| [Generate Terraform for Snowflake resources](../coco/devops-cicd.md#coco-terraform-iac) | CoCo · DevOps & CI/CD automation | Snowflake CoCo |
| [Draft data contracts for shared tables](../coco/docs-knowledge.md#coco-data-contracts) | CoCo · Documentation & knowledge | Snowflake CoCo, Marketplace, Sharing & Clean Rooms |
| [Explain lineage and impact of a change](../coco/docs-knowledge.md#coco-lineage-explain) | CoCo · Documentation & knowledge | Snowflake CoCo |
| [Generate documentation for schemas and pipelines](../coco/docs-knowledge.md#coco-auto-docs) | CoCo · Documentation & knowledge | Snowflake CoCo |
| [Account security posture review](../coco/governance-security.md#coco-security-posture) | CoCo · Governance & security | Snowflake CoCo |
| [Audit roles, grants and least privilege](../coco/governance-security.md#coco-rbac-audit) | CoCo · Governance & security | Snowflake CoCo |
| [Classify sensitive data and apply masking policies](../coco/governance-security.md#coco-classify-mask) | CoCo · Governance & security | Snowflake CoCo |
| [Find PII leaking into AI prompts and logs](../coco/governance-security.md#coco-pii-in-prompts) | CoCo · Governance & security | Snowflake CoCo, AI Functions, AI Observability & Evals |
| [Implement row-level security for multi-tenant data](../coco/governance-security.md#coco-row-access) | CoCo · Governance & security | Snowflake CoCo |
| [Roll out network and authentication policies](../coco/governance-security.md#coco-network-policy-rollout) | CoCo · Governance & security | Snowflake CoCo |
| [Create freshness SLAs and alerts](../coco/operations-reliability.md#coco-alert-on-sla) | CoCo · Operations & reliability | Snowflake CoCo, Dynamic Tables |
| [Build cost attribution by team and app](../coco/performance-cost.md#coco-cost-attribution) | CoCo · Performance & cost (FinOps) | Snowflake CoCo, Streamlit in Snowflake |
| [User and service-account lifecycle](../coco/platform-admin.md#coco-user-onboarding) | CoCo · Platform administration | Snowflake CoCo, Cortex AI Gateway |

## Blueprint use cases (15)

| Use case | Domain | Also uses |
|---|---|---|
| [Build: LLMOps (CI/CD, evals & promotion)](../build/llmops-cicd.md) | Build guide | Cortex Agents, Snowflake CoCo, Semantic Views, Streamlit in Snowflake, AI Observability & Evals |
| [Build: agent with governed actions](../build/agent-with-actions.md) | Build guide | Cortex Agents, Snowflake CoWork, Cortex Analyst, Cortex Search, Streamlit in Snowflake |
| [Build: custom model service on SPCS](../build/spcs-genai-app.md) | Build guide | Snowflake ML, Snowpark Container Services |
| [Build: customer-facing agent app (REST API)](../build/external-agent-app.md) | Build guide | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, Agents REST API |
| [Build: document review workbench](../build/document-review-app.md) | Build guide | AI Functions, Openflow, Dynamic Tables, Streamlit in Snowflake |
| [Build: governed knowledge assistant (ACL-aware RAG)](../build/governed-rag-app.md) | Build guide | Cortex Search, AI Functions, Openflow, Dynamic Tables, Streamlit in Snowflake |
| [Cross-platform enterprise copilot](../use-cases/cross-platform-copilot.md) | Cross-industry | Cortex Agents, Managed MCP Servers |
| [Self-healing data pipelines](../use-cases/self-healing-pipelines.md) | Data platform | Cortex Agents, Snowflake CoCo, Cortex Search, dbt Projects on Snowflake, Cortex AI Gateway |
| [Real-time payments fraud & scam interdiction](../use-cases/payments-fraud-scams.md) | Financial services | Cortex Agents, Cortex Search, AI Functions, Snowflake ML, Snowpipe Streaming |
| [Payer prior authorization automation (FHIR + agents)](../use-cases/prior-authorization.md) | Healthcare payers | Cortex Agents, Cortex Search, AI Functions, Openflow, Dynamic Tables |
| [Claims & clinical document intelligence](../use-cases/claims-documents.md) | Insurance / Healthcare | Cortex Agents, Semantic Views, Cortex Search, AI Functions, Cortex AI Guardrails |
| [Insurance distribution (IMO / FMO) agent network](../use-cases/insurance-distribution.md) | Insurance distribution | Cortex Agents, Cortex Analyst, Semantic Views, Cortex Search, AI Functions |
| [Sovereign, multi-region AI platform](../use-cases/sovereign-multi-region-ai.md) | Platform (regulated multinationals) | Cortex Agents, Semantic Views, Cortex Search, Marketplace, Sharing & Clean Rooms, Cortex AI Gateway |
| [Retail media network with clean-room AI](../use-cases/retail-media-clean-room.md) | Retail & advertising | Cortex Agents, Cortex Analyst, Semantic Views, AI Functions, Snowflake ML |
| [Multi-tenant embedded analytics agent](../use-cases/embedded-saas.md) | Technology & SaaS | Cortex Agents, Cortex Analyst, Semantic Views, Agents REST API |
