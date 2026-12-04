# Pattern: Real-time / event-driven AI

**Use when** the AI must react to **events**: alerts, sensor thresholds, disruptions, new documents, and
produce analysis or actions within minutes.

## Architecture

```mermaid
flowchart LR
  subgraph SRC["① Sources"]
    s1["Kafka · IoT · webhooks"]
    s2["Partner / risk feeds"]
  end
  subgraph ING["② Ingest"]
    i1["Snowpipe Streaming"]
    i2["Openflow Endpoints (push)"]
  end
  subgraph STO["③ Store & transform"]
    t1["Dynamic Tables<br/>low TARGET_LAG"]
    t2["Streams on events"]
    t3["Triggered Tasks"]
  end
  subgraph AI["④ Cortex AI"]
    a1["AI_CLASSIFY / AI_FILTER<br/>triage at ingest"]
    a2["Background Cortex Agent run<br/>analysis · scenarios"]
  end
  subgraph SRV["⑤ Serve"]
    v1["Alert + thread in CoWork / Slack"]
    v2["Approval → action via MCP gateway"]
  end
  SRC --> ING --> STO --> AI --> SRV
  style AI fill:#ede7f6,stroke:#9575cd
```

## Build sketch

```sql
-- Stream of new high-severity events
CREATE OR REPLACE STREAM ops.core.events_stream ON TABLE ops.core.events;

-- Triggered task: runs when the stream has data
CREATE OR REPLACE TASK ops.core.on_event
  WAREHOUSE = ops_wh
  WHEN SYSTEM$STREAM_HAS_DATA('ops.core.events_stream')
AS
  CALL ops.core.dispatch_agent_runs();   -- SP: triage with AI_CLASSIFY, start background agent runs
```

## Design notes

- **Two-tier AI**: a cheap per-event triage (AI Functions or a small model) and an expensive agent run only
  for material events.
- **Idempotency**: key agent runs by event ID, and store `run_id`s so you can re-attach and avoid duplicates.
- **Back-pressure**: cap concurrent background runs, and queue the rest.
- **Human approval** for actions, unless they are reversible and low-impact (L3 with limits).

## Quickstarts

- [Build Workflows That Think, Decide, and Act Across Systems (Prefect)](https://www.snowflake.com/en/developers/guides/getting-started-with-prefect-and-snowflake/)
- [Build Real-Time Product Recommendations for Retail](https://www.snowflake.com/en/developers/guides/retail-realtime-recommendations/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
