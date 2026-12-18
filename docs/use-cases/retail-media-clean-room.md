# Retail media network with clean-room AI

**Scenario.** A retailer runs a **retail media network**: brands buy ads on its site, app and in-store
screens, and expect audience targeting and closed-loop measurement on purchase data. Neither side may see
the other's raw customer data. The retailer wants **AI agents** that help brands plan campaigns, build
audiences and read results in plain language, **inside a clean room** with privacy guarantees.

| | |
|---|---|
| **Domain** | Retail, CPG, media and advertising |
| **Products** | Snowflake Data Clean Rooms, secure data sharing, Native Apps, Cortex Agents, Cortex Analyst (aggregate-only semantic views), Snowflake ML (lookalikes, incrementality), AI Functions, aggregation and projection policies, Streamlit |
| **Autonomy** | L0–L1: plans and insights. Audience activation needs brand and retailer approval |
| **Privacy model** | Aggregate outputs only, minimum group sizes, optional differential privacy, approved query templates |

## Architecture

```mermaid
flowchart LR
  subgraph RET["Retailer account (clean-room provider)"]
    R1["<b>Data</b><br/>• Transactions & loyalty<br/>• Ad exposures (onsite/offsite)<br/>• Product & store hierarchy"]
    R2["<b>Clean room</b><br/>• Approved templates<br/>• Aggregation & projection policies<br/>• Differential privacy (optional)"]
    R3["<b>AI services</b><br/>• Planning agent (aggregate semantic view)<br/>• Lookalike & incrementality models<br/>• Insight narratives (AI_COMPLETE)"]
  end
  subgraph BR["Brand account (consumer)"]
    B1["<b>Brand data</b><br/>• CRM / first-party IDs (hashed)<br/>• Campaign plans & budgets"]
    B2["<b>Brand UI</b><br/>• Streamlit / Native App<br/>• Campaign co-pilot chat"]
  end
  ACT["<b>Activation</b><br/>• Onsite ad server<br/>• Offsite partners (approved)"]
  R1 --> R2
  B1 -->|secure share| R2
  R2 --> R3 --> B2
  R3 -->|approved audiences only| ACT
```

## What the agents do

| Agent | Users | What it answers | Privacy guard |
|---|---|---|---|
| **Campaign planner** | Brand managers | "Who buys our category but not our brand? How many are reachable on site in the Midwest?" | Analyst over an **aggregate-only** semantic view. Counts below the threshold are suppressed |
| **Audience builder** | Brand and retailer ad ops | Lookalike and propensity audiences from seed segments | Audiences stay inside the retailer. Only IDs for approved activation channels are exported |
| **Measurement analyst** | Brands, retailer sales | Incremental ROAS, new-to-brand share, halo effects, in plain language | Template-based queries. Exposed vs control groups meet minimum sizes |
| **Insight writer** | Retailer account teams | Post-campaign narrative decks | Built only from template outputs |

## Privacy controls that make AI safe here

```sql
-- Brands can only get aggregates over at least 50 households
CREATE AGGREGATION POLICY rmn.sec.min_50 AS () RETURNS AGGREGATION_CONSTRAINT ->
  CASE WHEN IS_ROLE_IN_SESSION('RMN_INTERNAL_ANALYST') THEN NO_AGGREGATION_CONSTRAINT()
       ELSE AGGREGATION_CONSTRAINT(MIN_GROUP_SIZE => 50) END;
ALTER TABLE rmn.core.household_purchases SET AGGREGATION POLICY rmn.sec.min_50;

-- Join keys usable for matching but never returned
CREATE PROJECTION POLICY rmn.sec.no_project_ids AS () RETURNS PROJECTION_CONSTRAINT ->
  PROJECTION_CONSTRAINT(ALLOW => IS_ROLE_IN_SESSION('RMN_INTERNAL_ANALYST'));
ALTER TABLE rmn.core.household_purchases MODIFY COLUMN hh_id_hash SET PROJECTION POLICY rmn.sec.no_project_ids;
```

Because Cortex Analyst runs generated SQL **as the caller**, these policies also constrain the planning agent.
A question that would single out a small group fails or is suppressed, and the agent explains why.

!!! tip "Clean-room templates vs free-form text-to-SQL"
    For external brands, prefer **approved clean-room templates** (overlap, reach, attribution, incrementality)
    with parameters chosen by the agent, over free-form SQL. Use free-form Analyst only for retailer-internal
    roles, or over aggregate-only views. Template outputs are easier to review and can carry differential privacy.

## Measurement: incrementality the agent can explain

1. Define exposed and holdout groups at campaign launch (randomized or matched controls).
2. Compute lift with an approved template: sales, units, new-to-brand, with confidence intervals.
3. The agent turns the template output into a narrative with the caveats: sample sizes, confidence and
   seasonality.

```sql
-- Template output feeding the narrative (aggregates only)
SELECT campaign_id, segment,
       exposed_buyers, control_buyers, exposed_rate, control_rate,
       (exposed_rate - control_rate) / NULLIF(control_rate, 0) AS lift,
       ci_low, ci_high, incremental_sales, spend,
       incremental_sales / NULLIF(spend, 0) AS iroas
FROM rmn.templates.incrementality_results
WHERE campaign_id = :campaign_id;
```

## Commercial packaging

- Deliver the brand experience as a **Native App** (UI + agent + templates) installed in the brand's
  account or used through the retailer-hosted clean room. Usage can be metered per brand.
- Offer tiers: self-serve insights (agent), managed service (retailer analysts), premium (custom models).

## KPIs

Ad revenue per active brand · time from brief to launch · share of campaigns with incrementality reads ·
iROAS · brand self-serve adoption · privacy incidents (0) · suppressed-query rate (watch for over-suppression).
