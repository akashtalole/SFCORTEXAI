# 4. Supply-chain disruption war room

**Problem.** A port closure, supplier fire or tariff change hits. Planners need to know within hours which
orders, SKUs and customers are affected, what the options are (reroute, alternate supplier, re-allocate
inventory) and what each costs.

**Goal.** **Event-triggered agents** detect the disruption, quantify the impact, **simulate scenarios** in the
code sandbox, and present ranked options in a CoWork war-room thread.

## Architecture

```mermaid
sequenceDiagram
  participant EV as Openflow Endpoint<br/>(risk feed / supplier alerts)
  participant T as Stream + Task
  participant D as Detection Agent
  participant I as Impact Agent
  participant S as Scenario Agent (code sandbox)
  participant P as Planner (CoWork thread)
  EV->>T: event: "Supplier S12 plant outage, 3 weeks"
  T->>D: background run
  D->>D: classify severity, match supplier → parts (sv_bom)
  D->>I: affected parts list
  I->>I: SQL: open POs, inventory, demand forecast (sv_supply)
  I->>S: impact dataset (orders at risk, revenue at risk)
  S->>S: run LP / heuristic for 3–5 scenarios (PuLP / OR-Tools)
  S-->>P: ranked options + cost/service trade-offs + charts
  P->>P: planner chooses option → approval workflow → ERP via MCP gateway
```

## Components

| Component | Role |
|---|---|
| **Openflow Endpoints** | Push-based ingestion of risk feeds and supplier notifications |
| **Streams + Tasks** | Trigger a background agent run per material event |
| **Semantic views** | `sv_bom` (bill of materials, supplier-part mapping), `sv_supply` (inventory, POs, forecast) |
| **Cortex Search** | Supplier contracts (force majeure, alternate-source clauses), logistics SOPs |
| **Code sandbox** | Optimization (linear programming) and Monte Carlo on lead times |
| **Gateway `auto` routing** | Cheap models for classification and triage, frontier models for scenario reasoning |

## Scenario simulation (sandbox sketch)

```python
import pulp
# impact: rows of (order_id, sku, qty, due_date, margin_usd, priority)
# options per sku: alternate suppliers with cost, lead time, capacity
prob = pulp.LpProblem("reallocate", pulp.LpMaximize)
x = {(o, s): pulp.LpVariable(f"x_{o}_{s}", 0, 1, cat="Binary")
     for o in orders for s in sources[o]}
prob += pulp.lpSum(x[o, s] * (margin[o] - extra_cost[o, s] - late_penalty(o, s))
                   for (o, s) in x)
for o in orders:
    prob += pulp.lpSum(x[o, s] for s in sources[o]) <= 1
for s in all_sources:
    prob += pulp.lpSum(x[o, s] * qty[o] for o in orders if (o, s) in x) <= capacity[s]
prob.solve(pulp.PULP_CBC_CMD(msg=False))
```

The agent explains the solver output in business terms: which customers are protected, the margin impact and
the risks.

## Controls

- Read-only on ERP by default. Purchase-order changes go through an **approval workflow** and the MCP gateway.
- The war-room thread keeps the full reasoning trail through **threads** and observability spans.
- Budget: scenario runs cap tokens and sandbox time, and big runs are limited to severity ≥ high events.

## KPIs

- Time from event to quantified impact: days → under 2 hours.
- Revenue-at-risk recovered through chosen scenarios.
- Planner adoption: % of events handled in the war room.
