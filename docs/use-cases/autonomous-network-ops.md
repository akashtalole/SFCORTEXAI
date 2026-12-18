# Autonomous network operations (closed-loop AIOps)

**Scenario.** A telecom operator (or any large infrastructure operator: utility, cloud provider, large
enterprise IT) runs millions of network elements. Alarms flood NOC screens, and engineers correlate them by hand
across domains (RAN, transport, core, cloud). The goal is to move up the **autonomous network levels**, from
"AI explains what's happening" to "AI fixes known problems within guardrails", with every action reversible and
audited.

| | |
|---|---|
| **Domain** | Telecommunications, utilities, data centers, enterprise IT operations |
| **Products** | Snowpipe Streaming, Dynamic Tables, Snowflake ML (ANOMALY_DETECTION, forecasting, custom models on SPCS), Cortex Search (runbooks, past incidents), Cortex Agents, AI Functions, MCP gateway (OSS/BSS, ITSM, orchestrators), Streamlit, AI Observability |
| **Autonomy** | L1 diagnosis → L2 remediation with approval → L3 automatic for whitelisted, reversible actions |

## Closed loop

```mermaid
flowchart LR
  OBS["<b>Observe</b><br/>• Alarms & events<br/>• KPIs / counters (PM)<br/>• Config & topology<br/>• Tickets & changes"]
  DET["<b>Detect</b><br/>• Dynamic Tables: per-cell & per-link KPIs<br/>• ANOMALY_DETECTION<br/>• Alarm dedup & storm suppression"]
  COR["<b>Correlate</b><br/>• Topology graph (code sandbox)<br/>• Change correlation<br/>• Incident clustering"]
  DIA["<b>Diagnose (agent)</b><br/>• Runbooks & past incidents (Search)<br/>• KPI evidence (Analyst)<br/>• Probable cause + confidence"]
  ACT["<b>Act</b><br/>• Action catalogue (tiered)<br/>• Approval / auto within policy<br/>• Orchestrator via MCP gateway"]
  VER["<b>Verify & learn</b><br/>• KPI recovery check<br/>• Auto-rollback<br/>• Post-incident notes"]
  OBS --> DET --> COR --> DIA --> ACT --> VER
  VER -->|feedback| DIA
  style ACT fill:#fff3e0,stroke:#ffb74d,text-align:left
  style VER fill:#e8f5e9,stroke:#81c784,text-align:left
  style OBS fill:#eceff1,stroke:#90a4ae,text-align:left
  style DET fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style COR fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style DIA fill:#ede7f6,stroke:#9575cd,text-align:left
```

## Detect & correlate at scale

```sql
-- 5-minute KPI rollups per cell from streamed counters
CREATE OR REPLACE DYNAMIC TABLE noc.kpi.cell_5m
  TARGET_LAG = '2 minutes' WAREHOUSE = noc_wh AS
SELECT cell_id, TIME_SLICE(ts, 5, 'MINUTE') AS bucket,
       AVG(prb_util) AS prb_util, AVG(drop_rate) AS drop_rate,
       SUM(attach_fail) AS attach_fail, AVG(throughput_mbps) AS thpt
FROM raw.pm_counters
GROUP BY cell_id, bucket;

-- Multi-series anomaly model, trained on weeks of history
CREATE OR REPLACE SNOWFLAKE.ML.ANOMALY_DETECTION noc.ml.cell_drop_ad(
  INPUT_DATA => TABLE(SELECT cell_id, bucket, drop_rate FROM noc.kpi.cell_5m
                      WHERE bucket < DATEADD('day', -1, CURRENT_DATE())),
  SERIES_COLNAME => 'cell_id', TIMESTAMP_COLNAME => 'bucket', TARGET_COLNAME => 'drop_rate',
  LABEL_COLNAME => '');
```

Correlation combines **topology** (which cells share a transport link or site), **time** (anomalies within a
window) and **change records** (a config push 10 minutes earlier). A Python step in the code sandbox, or a
scheduled Snowpark job, groups anomalies into **incident candidates** with a root-cause hypothesis such as
"transport link X degraded; 37 downstream cells affected".

## The action catalogue (the heart of safe autonomy)

| Action | Tier | Preconditions | Rollback |
|---|---|---|---|
| Open or enrich incident ticket | Auto | Incident candidate confidence ≥ 0.6 | Close ticket |
| Reset a cell / restart a pod | Auto (L3) | Known signature, no active change window, ≤ 3 per site per day | Self-healing. Escalate if KPIs don't recover |
| Shift load / neighbour parameter change | Approval (L2) | Simulated impact acceptable, within parameter bounds | Restore previous config snapshot |
| Reroute transport traffic | Approval (L2), 4-eyes | Capacity check passes | Revert route |
| Firmware or config rollback of a change | Approval (L2) | Linked change identified | Re-apply |
| Anything not in the catalogue | Not allowed | — | — |

```sql
CREATE TABLE noc.actions.catalogue (
  action_code STRING, tier STRING,            -- AUTO | APPROVAL | APPROVAL_4EYES
  max_per_site_day INT, requires_no_change_window BOOLEAN,
  parameter_bounds VARIANT, rollback_action STRING, mcp_tool STRING);
```

The agent can only call `propose_action(action_code, target, params, evidence)`, an owner's-rights procedure
that validates against the catalogue and limits. Tier AUTO actions are executed by a separate **executor**
through the MCP gateway to the network orchestrator. The executor re-checks preconditions at execution time and
schedules a **verification job**: if KPIs don't recover within N minutes, it rolls back and escalates.

## Diagnosis agent

- **Tools:** `KpiEvidence` (Analyst over a NOC semantic view), `Runbooks` and `PastIncidents` (Cortex Search,
  with resolution steps and outcomes), `Topology` (sandbox graph queries), `ProposeAction`.
- **Instructions:** cite KPI evidence and similar past incidents. State the confidence. Prefer the least
  disruptive action, and never propose actions outside the catalogue.
- **Output:** a structured incident brief (impact, probable cause, evidence, proposed action) posted to the
  ticket and the NOC Streamlit console.

## Safety & governance

- Change windows, freeze periods and critical sites (emergency services, hospitals) block automatic actions.
- Global **kill switch**: a single flag disables the AUTO tier. The executor checks it on every action.
- Every proposal, approval, execution, verification and rollback is linked by `incident_id` for audit and
  regulatory reporting.
- Weekly review of automatic actions: success rate, rollbacks, near misses. Promote or demote actions between
  tiers based on the evidence.

## KPIs

Mean time to detect / repair · alarms per incident (noise reduction) · share of incidents auto-resolved ·
rollback rate of automatic actions · customer-impacting minutes · NOC engineer hours per 1k elements.
