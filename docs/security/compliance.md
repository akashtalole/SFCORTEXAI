# Compliance mapping

A starting map from common frameworks to Snowflake mechanisms for AI workloads. It's a design aid, not
legal advice. Your auditors decide what counts as evidence.

## OWASP Top 10 for LLM applications → Snowflake controls

| OWASP LLM risk (2025) | Snowflake controls |
|---|---|
| LLM01 Prompt injection | Cortex AI Guardrails (including indirect injection), caller's-rights tools, instructions that treat tool output as data |
| LLM02 Sensitive information disclosure | Masking, row-access, projection and aggregation policies, retrieval ACLs, redaction before indexing |
| LLM03 Supply chain | Snowflake-hosted models, model allow-list, governed SPCS image repositories, gateway for third-party providers |
| LLM04 Data and model poisoning | Governed ingestion (Openflow), lineage, document provenance attributes, review of verified queries |
| LLM05 Improper output handling | No raw HTML in UIs, parameterized tools, no execution of model-written SQL outside Analyst |
| LLM06 Excessive agency | Tool tiers, owner's-rights validation, approval queues, autonomy levels L0–L3 |
| LLM07 System prompt leakage | No secrets in instructions. Policies in data, not prompts |
| LLM08 Vector and embedding weaknesses | Search services per sensitivity tier, ACL attributes, owner-role awareness |
| LLM09 Misinformation | Grounding with citations, evaluations (groundedness, answer relevance), verified queries |
| LLM10 Unbounded consumption | Orchestration budgets, resource monitors, budgets, gateway limits |

## Frameworks

| Framework / requirement | What it asks | Snowflake evidence |
|---|---|---|
| **SOC 2** CC6 (logical access) | Least privilege, access reviews | Role design, `GRANTS_TO_ROLES` reviews, SCIM deprovisioning |
| **SOC 2** CC7 (monitoring) | Detect anomalies and incidents | Alerts, Trust Center, `ACCESS_HISTORY` |
| **ISO 27001** A.5.15 / A.8.2–8.5 | Access control and privileged access | Managed-access schemas, admin-role separation, break-glass procedure |
| **ISO/IEC 42001** (AI management) | AI inventory, risk, lifecycle | Agent and model inventory, eval gates, change control |
| **GDPR** Art. 5, 25, 32 | Minimization, privacy by design, security | Classification, masking, retention, regional inference settings |
| **GDPR** Art. 44+ (transfers) | Lawful cross-border transfers | `CORTEX_ENABLED_CROSS_REGION`, region-locked accounts |
| **HIPAA** Security Rule | PHI access control and audit | BAA-covered account and edition, policies on PHI, access logs |
| **PCI DSS** 7, 10 | Need-to-know, logging | Row-access and masking on card data. Keep card data out of indexes |
| **EU AI Act** (high-risk systems) | Risk management, data governance, logging, human oversight, transparency | Eval datasets, lineage, trace retention, L0/L1 autonomy, user disclosures |
| **NIST AI RMF** Govern / Map / Measure / Manage | AI risk lifecycle | Inventory, threat model, evaluations, monitoring and incident runbooks |
| **SR 11-7 / model risk** (banking) | Validation, monitoring, documentation | Pinned models, validation evals, change logs, independent review role |

## Evidence pack (what to export each quarter)

1. Role hierarchy and grants for AI roles (`GRANTS_TO_ROLES`, `GRANTS_TO_USERS`)
2. Account AI parameters (`SHOW PARAMETERS LIKE 'CORTEX%'`, `AI_SETTINGS`)
3. Policy inventory: masking, row-access and aggregation policies and where they're attached (`POLICY_REFERENCES`)
4. Agent inventory: definitions from Git, owners, models, tools, autonomy level
5. Evaluation results per release, with thresholds
6. Alert history and incident tickets
7. Access reviews signed off by data owners
