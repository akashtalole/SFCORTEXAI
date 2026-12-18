# Sovereign, multi-region AI platform (residency, DR & cross-cloud)

**Scenario.** A multinational (bank, insurer, pharma, public-sector supplier) runs AI agents for staff in
the EU, UK, US and APAC. Regulators and customers require that **personal data and AI processing stay in
region**, that the platform survives a regional outage, and that global teams still get consistent agents
and global, non-personal insights.

| | |
|---|---|
| **Domain** | Cross-industry, regulated multinationals |
| **Products** | Snowflake organizations (multiple accounts and regions), database replication & failover groups, client redirect (connections), secure data sharing, Cortex settings (`CORTEX_ENABLED_CROSS_REGION`, model allow-lists), Cortex Agents, Cortex Search, semantic views, Horizon, Git integration / CI |
| **Autonomy** | Unchanged per use case. This is a platform blueprint |

## Topology

```mermaid
flowchart TB
  subgraph ORG["Snowflake organization"]
    subgraph EU["EU account · AWS eu-central-1"]
      EUD["EU personal data<br/>EU agents & search"]
    end
    subgraph EU2["EU DR account · Azure westeurope"]
      EUR["Replica (failover group)"]
    end
    subgraph US["US account · AWS us-east-1"]
      USD["US personal data<br/>US agents & search"]
    end
    subgraph APAC["APAC account · AWS ap-southeast-2"]
      APD["APAC personal data<br/>APAC agents & search"]
    end
    subgraph GLB["Global analytics account"]
      GA["Aggregated, de-identified KPIs<br/>Global semantic views & agents"]
    end
  end
  CI["Git + CI/CD<br/>(one definition of agents, semantic views, policies)"]
  EUD -->|failover group| EUR
  EUD -->|aggregates only| GA
  USD -->|aggregates only| GA
  APD -->|aggregates only| GA
  CI --> EUD & USD & APD & GA
```

## Design decisions

| Decision | Choice | Why |
|---|---|---|
| Unit of residency | **One account per jurisdiction** | Account region = storage and compute region. Simple to prove |
| AI inference location | `CORTEX_ENABLED_CROSS_REGION = 'DISABLED'`, or a same-jurisdiction group (e.g. `AWS_EU`) | Inference never leaves the jurisdiction |
| Model choice | A per-account allow-list of models **available in that region** | Agents must degrade gracefully where a model is missing |
| Global insights | Regions share **aggregated, de-identified** data to the global account | No personal data crosses borders |
| DR | Failover groups replicate databases, roles and grants to a second region or cloud **in the same jurisdiction** | Survives regional outages without breaking residency |
| Consistency | Agents, semantic views, policies and roles are deployed from **one Git repo** to every account | Same behaviour everywhere, environment-specific parameters only |

## Residency controls per account

```sql
-- In each regional account (run by the platform admin role)
ALTER ACCOUNT SET CORTEX_ENABLED_CROSS_REGION = 'DISABLED';          -- or 'AWS_EU' in the EU account
ALTER ACCOUNT SET CORTEX_MODELS_ALLOWLIST = 'claude-sonnet-4-5,llama3.3-70b,snowflake-arctic-embed-l-v2.0';

-- Tag personal data and block it from global shares by policy
CREATE TAG gov.tags.residency ALLOWED_VALUES 'local_only', 'shareable_aggregate';
ALTER TABLE crm.core.customers SET TAG gov.tags.residency = 'local_only';
```

Add a CI check that fails a deployment if any share to the global account includes an object tagged
`local_only`. Check `TAG_REFERENCES` against the share's object list.

## Disaster recovery that keeps AI working

```sql
-- Primary EU account: replicate data, roles and AI objects to the EU DR account
CREATE FAILOVER GROUP eu_ai_fg
  OBJECT_TYPES = DATABASES, ROLES, WAREHOUSES, INTEGRATIONS, NETWORK POLICIES
  ALLOWED_DATABASES = crm, docs, ai
  ALLOWED_ACCOUNTS = myorg.eu_dr
  REPLICATION_SCHEDULE = '10 MINUTE';

-- Client redirect: apps and agents connect via one URL that follows the primary
CREATE CONNECTION eu_ai_conn;
ALTER CONNECTION eu_ai_conn ENABLE FAILOVER TO ACCOUNTS myorg.eu_dr;
```

Plan which AI objects replicate and which you **rebuild** on failover. Check the current replication support for
agents, Cortex Search services, semantic views, Streamlit apps and SPCS services. Keep a runbook that
re-creates anything not replicated from Git, and test it in game days. Search indexes can usually be rebuilt
from replicated source tables.

## Global agents over local data, without moving it

When a global user asks a question that needs regional detail ("top complaint themes in each region this
month"), use a **federated pattern**:

1. The global agent calls a regional tool (Agents REST API or an MCP endpoint in each regional account) with
   the global user's delegated identity, or with a service identity limited to aggregate-only semantic views.
2. Each region computes an **aggregate answer locally**: counts, themes, AI_AGG summaries with no personal data.
3. The global agent merges the regional aggregates and cites each region.

This keeps personal data and the LLM processing of it in region. Only aggregates travel.

## Operating model

- **Org-level visibility:** `ORGANIZATION_USAGE` views for cost and usage across accounts. Gateway usage per
  region.
- **Release trains:** the same agent version promoted region by region, with regional eval sets (language,
  local regulation).
- **Access:** regional admins own regional roles. A small global platform team owns CI and org settings.
  Break-glass per region.

## KPIs

Residency violations (0) · RPO/RTO achieved in DR tests · deployment drift between regions · time to roll an
agent release to all regions · cost per region per active user.
