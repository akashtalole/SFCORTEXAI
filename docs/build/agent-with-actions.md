# Build: agent with governed actions

**Goal:** a customer-operations agent that investigates an issue (orders, shipments, tickets), then
**proposes** remediations (refund, reship, escalate). Humans approve, and a separate executor applies them
to external systems with full audit.

| | |
|---|---|
| **Users** | Support leads (CoWork or Streamlit), approvers (Streamlit) |
| **Products** | Cortex Agents, custom tools (procedures), Cortex Analyst, Cortex Search, Streamlit, tasks, external access integrations, MCP gateway |
| **Autonomy** | L2: acts after approval. Small reships auto-approved by policy |
| **Security highlights** | Tool tiers, owner's-rights validation, idempotency, 4-eyes approval, separate executor role, egress allow-list |

## Architecture

```mermaid
flowchart LR
  U["<b>Support lead</b><br/>• CoWork / Streamlit chat"]
  AG["<b>Ops agent</b><br/>• Analyst: orders, SLAs<br/>• Search: tickets, policies<br/>• propose_action()"]
  Q["<b>ACTION_REQUESTS</b><br/>• PENDING → APPROVED/REJECTED<br/>• policy auto-approve rules"]
  AP["<b>Approver UI</b><br/>• Streamlit queue<br/>• 4-eyes above limit"]
  EX["<b>Executor task</b><br/>• role OPS_EXECUTOR<br/>• EAI → OMS / payments API<br/>• retries, idempotency"]
  AU["<b>Audit</b><br/>• ACTION_LOG (append-only)<br/>• agent traces"]
  U --> AG --> Q
  AP --> Q
  Q --> EX --> AU
  AG -.-> AU
  style Q fill:#fffde7,stroke:#fbc02d,text-align:left
  style EX fill:#fff3e0,stroke:#ffb74d,text-align:left
```

## Step 1: roles (separation of duties)

```sql
CREATE ROLE ops_agent_user;      -- support leads: run agent, propose
CREATE ROLE ops_approver;        -- approve/reject requests
CREATE ROLE ops_tool_owner;      -- owns propose_action(); can INSERT into requests only
CREATE ROLE ops_executor;        -- owns executor; can use EAI; can update status
-- Nobody gets both ops_approver and ops_executor. A person never holds the tool-owner role.
GRANT INSERT ON TABLE ai.ops.action_requests TO ROLE ops_tool_owner;
GRANT SELECT, UPDATE (status, approved_by, approved_at, decision_note)
      ON TABLE ai.ops.action_requests TO ROLE ops_approver;
GRANT SELECT, UPDATE (status, executed_at, external_ref, error)
      ON TABLE ai.ops.action_requests TO ROLE ops_executor;
GRANT INSERT ON TABLE ai.ops.action_log TO ROLE ops_executor;   -- no UPDATE/DELETE anywhere
```

!!! note "Column-level UPDATE"
    If column-level `UPDATE` grants aren't available for your table type, route status changes through
    owner's-rights procedures (`approve_request`, `mark_executed`) and grant only `USAGE` on those.

## Step 2: request table and policy rules

```sql
CREATE TABLE ai.ops.action_requests (
  request_id    STRING PRIMARY KEY,           -- idempotency key from the agent turn
  action_type   STRING,                       -- REFUND | RESHIP | ESCALATE
  order_id      STRING,
  amount        NUMBER(10,2),
  rationale     STRING,
  evidence      VARIANT,                      -- tool results the agent relied on
  requested_by  STRING, requested_at TIMESTAMP_LTZ,
  status        STRING DEFAULT 'PENDING',
  approved_by   STRING, approved_at TIMESTAMP_LTZ, decision_note STRING,
  executed_at   TIMESTAMP_LTZ, external_ref STRING, error STRING);

CREATE TABLE ai.ops.action_policy (action_type STRING, auto_approve_max NUMBER, four_eyes_min NUMBER);
INSERT INTO ai.ops.action_policy VALUES ('RESHIP', 50, 500), ('REFUND', 0, 200), ('ESCALATE', 1e9, 1e9);
```

## Step 3: the propose tool (owner's rights, validated)

```sql
CREATE OR REPLACE PROCEDURE ai.tools.propose_action(
  request_id STRING, action_type STRING, order_id STRING, amount NUMBER(10,2), rationale STRING)
RETURNS VARIANT LANGUAGE SQL EXECUTE AS OWNER AS
$$
DECLARE
  who STRING DEFAULT CURRENT_USER();
  order_total NUMBER(10,2);
  auto_max NUMBER;
BEGIN
  IF (action_type NOT IN ('REFUND','RESHIP','ESCALATE')) THEN
    RETURN OBJECT_CONSTRUCT('status','rejected','why','unknown action');
  END IF;
  SELECT total INTO :order_total FROM oms.core.orders WHERE order_id = :order_id;
  IF (order_total IS NULL) THEN RETURN OBJECT_CONSTRUCT('status','rejected','why','order not found'); END IF;
  IF (amount < 0 OR amount > order_total) THEN
    RETURN OBJECT_CONSTRUCT('status','rejected','why','amount exceeds order total');
  END IF;
  SELECT auto_approve_max INTO :auto_max FROM ai.ops.action_policy WHERE action_type = :action_type;
  MERGE INTO ai.ops.action_requests t USING (SELECT :request_id AS rid) s ON t.request_id = s.rid
  WHEN NOT MATCHED THEN INSERT (request_id, action_type, order_id, amount, rationale,
                                requested_by, requested_at, status, approved_by, approved_at)
  VALUES (:request_id, :action_type, :order_id, :amount, LEFT(:rationale, 2000), :who,
          CURRENT_TIMESTAMP(),
          IFF(:amount <= :auto_max, 'APPROVED', 'PENDING'),
          IFF(:amount <= :auto_max, 'POLICY:auto', NULL),
          IFF(:amount <= :auto_max, CURRENT_TIMESTAMP(), NULL));
  RETURN OBJECT_CONSTRUCT('status', IFF(:amount <= :auto_max, 'auto_approved', 'pending_approval'),
                          'request_id', :request_id);
END;
$$;
GRANT USAGE ON PROCEDURE ai.tools.propose_action(STRING, STRING, STRING, NUMBER, STRING) TO ROLE ops_agent_user;
```

Add it to the agent as a generic tool, with a description that says it **proposes, never executes**:

```yaml
tools:
  - tool_spec:
      type: generic
      name: ProposeAction
      description: >
        Propose (never execute) REFUND, RESHIP or ESCALATE for an order. Use only after you have
        checked the order, shipment status and policy. Always explain the evidence in rationale.
      input_schema:
        type: object
        properties:
          request_id: { type: string, description: "Unique id; reuse it if retrying" }
          action_type: { type: string, enum: [REFUND, RESHIP, ESCALATE] }
          order_id: { type: string }
          amount: { type: number }
          rationale: { type: string }
        required: [request_id, action_type, order_id, amount, rationale]
tool_resources:
  ProposeAction:
    type: procedure
    identifier: AI.TOOLS.PROPOSE_ACTION
    execution_environment: { type: warehouse, warehouse: AGENT_WH }
```

## Step 4: approver UI (Streamlit, sketch)

```python
import streamlit as st
from snowflake.snowpark.context import get_active_session
s = get_active_session()
pending = s.sql("""SELECT r.*, p.four_eyes_min FROM ai.ops.action_requests r
                   JOIN ai.ops.action_policy p USING (action_type)
                   WHERE status = 'PENDING' ORDER BY requested_at""").to_pandas()
for _, r in pending.iterrows():
    with st.container(border=True):
        st.write(f"**{r.ACTION_TYPE}** · order {r.ORDER_ID} · ${r.AMOUNT} · by {r.REQUESTED_BY}")
        st.caption(r.RATIONALE)
        note = st.text_input("Note", key=f"n{r.REQUEST_ID}")
        c1, c2 = st.columns(2)
        if c1.button("Approve", key=f"a{r.REQUEST_ID}"):
            s.call("ai.ops.approve_request", r.REQUEST_ID, True, note)   # enforces approver != requester,
            st.rerun()                                                   # and 4-eyes above four_eyes_min
        if c2.button("Reject", key=f"r{r.REQUEST_ID}"):
            s.call("ai.ops.approve_request", r.REQUEST_ID, False, note); st.rerun()
```

## Step 5: executor (task + external access)

```sql
CREATE OR REPLACE PROCEDURE ai.ops.execute_approved()
RETURNS STRING LANGUAGE PYTHON RUNTIME_VERSION = '3.11'
PACKAGES = ('snowflake-snowpark-python', 'requests')
EXTERNAL_ACCESS_INTEGRATIONS = (oms_eai)
SECRETS = ('oms' = ai.ops.oms_api_token)
HANDLER = 'run' EXECUTE AS OWNER
AS $$
import _snowflake, requests
def run(session):
    token = _snowflake.get_generic_secret_string('oms')
    rows = session.sql("SELECT request_id, action_type, order_id, amount FROM ai.ops.action_requests "
                       "WHERE status = 'APPROVED' LIMIT 50").collect()
    for r in rows:
        resp = requests.post("https://api.oms.example.com/v1/remediations",
            headers={"Authorization": f"Bearer {token}", "Idempotency-Key": r.REQUEST_ID},
            json={"type": r.ACTION_TYPE, "order_id": r.ORDER_ID, "amount": float(r.AMOUNT)}, timeout=20)
        ok = resp.status_code < 300
        session.sql("UPDATE ai.ops.action_requests SET status = ?, executed_at = CURRENT_TIMESTAMP(), "
                    "external_ref = ?, error = ? WHERE request_id = ?",
                    params=["EXECUTED" if ok else "FAILED", resp.headers.get("x-ref"),
                            None if ok else resp.text[:500], r.REQUEST_ID]).collect()
        session.sql("INSERT INTO ai.ops.action_log SELECT ?, ?, CURRENT_TIMESTAMP()",
                    params=[r.REQUEST_ID, resp.status_code]).collect()
    return f"processed {len(rows)}"
$$;

CREATE OR REPLACE TASK ai.ops.t_execute_approved WAREHOUSE = ops_wh SCHEDULE = '5 MINUTE'
  AS CALL ai.ops.execute_approved();
ALTER TASK ai.ops.t_execute_approved RESUME;
```

## Graduating autonomy

| Stage | Rule | Evidence to move up |
|---|---|---|
| L1 | All actions need approval | Four weeks: approval rate ≥ 95%, no wrong-order or amount errors |
| L2 | Auto-approve RESHIP ≤ $50 | Monthly sample audit, complaint and fraud rate unchanged |
| L2+ | Raise thresholds per segment | Evals cover edge cases; finance sign-off |

Kill switch: `UPDATE ai.ops.action_policy SET auto_approve_max = 0`, plus `ALTER TASK ... SUSPEND`.
