# Audit, monitoring & response

You can't secure what you can't see. Snowflake records every query, access and Cortex call. The job is to
**join** these sources into an AI-specific view, and alert on it.

## Sources

| Question | Source |
|---|---|
| Which data did the agent read? | `SNOWFLAKE.ACCOUNT_USAGE.ACCESS_HISTORY` (objects and columns read and written per query) |
| What SQL did the agent generate and run? | `QUERY_HISTORY` (filter by warehouse, role or query tag) |
| Which tools, plans and spans ran? | AI observability events (`SNOWFLAKE.LOCAL.AI_OBSERVABILITY_EVENTS` / `GET_AI_OBSERVABILITY_EVENTS`) |
| Agent usage and tokens | `CORTEX_AGENT_USAGE_HISTORY` |
| LLM function usage | `CORTEX_FUNCTIONS_USAGE_HISTORY`, `CORTEX_FUNCTIONS_QUERY_USAGE_HISTORY` |
| Analyst and Search usage | `CORTEX_ANALYST_USAGE_HISTORY`, `CORTEX_SEARCH_SERVING_USAGE_HISTORY` |
| Gateway inference | `AI_GATEWAY_USAGE_HISTORY` |
| Who signed in and how | `LOGIN_HISTORY`, `SESSIONS` |
| Grant changes | `GRANTS_TO_ROLES`, `GRANTS_TO_USERS`, and `QUERY_HISTORY` for GRANT/REVOKE |
| Posture drift | **Trust Center** scanners (CIS benchmark, threat intelligence) |

*View names follow the Snowflake docs at the time of writing. Some are newer and may need a recent release.
`ACCOUNT_USAGE` latency is typically 45 minutes to 3 hours.*

## Tag everything an app runs

Set a query tag from your app or agent backend so that every statement is attributable:

```python
session.sql("""ALTER SESSION SET QUERY_TAG = '{"app":"sales_assistant","env":"prod","request_id":"%s"}'"""
            % request_id).collect()
```

## Queries

**Sensitive columns read through AI roles (last 7 days):**

```sql
SELECT ah.query_start_time, ah.user_name, qh.role_name,
       obj.value:"objectName"::STRING AS object_name,
       col.value:"columnName"::STRING  AS column_name
FROM   SNOWFLAKE.ACCOUNT_USAGE.ACCESS_HISTORY ah
JOIN   SNOWFLAKE.ACCOUNT_USAGE.QUERY_HISTORY  qh USING (query_id),
       LATERAL FLATTEN(ah.base_objects_accessed) obj,
       LATERAL FLATTEN(obj.value:"columns") col
JOIN   SNOWFLAKE.ACCOUNT_USAGE.TAG_REFERENCES tr
       ON  tr.object_name = SPLIT_PART(obj.value:"objectName"::STRING, '.', 3)
       AND tr.column_name = col.value:"columnName"::STRING
       AND tr.tag_name    = 'SEMANTIC_CATEGORY'
WHERE  ah.query_start_time > DATEADD('day', -7, CURRENT_TIMESTAMP())
  AND  qh.role_name IN ('AI_ANALYST', 'SALES_AGENT_APP')
ORDER BY ah.query_start_time DESC;
```

**Top agent consumers and token usage:**

```sql
SELECT user_name, agent_name,
       COUNT(*)                AS calls,
       SUM(token_credits)      AS credits
FROM   SNOWFLAKE.ACCOUNT_USAGE.CORTEX_AGENT_USAGE_HISTORY
WHERE  start_time > DATEADD('day', -30, CURRENT_TIMESTAMP())
GROUP BY ALL
ORDER BY credits DESC
LIMIT 20;
-- Column names vary by release; DESCRIBE the view first.
```

**Grant changes touching AI objects or Cortex roles:**

```sql
SELECT start_time, user_name, role_name, query_text
FROM   SNOWFLAKE.ACCOUNT_USAGE.QUERY_HISTORY
WHERE  start_time > DATEADD('day', -1, CURRENT_TIMESTAMP())
  AND  query_type IN ('GRANT', 'REVOKE')
  AND  REGEXP_LIKE(query_text, '.*(CORTEX_USER|AGENT|CORTEX SEARCH|SEMANTIC VIEW|MODELS).*', 'is')
ORDER BY start_time DESC;
```

**Rejected T2 tool calls (possible injection or abuse):**

```sql
SELECT requested_by, COUNT(*) AS rejected
FROM   ai.audit.action_requests
WHERE  status = 'REJECTED' AND created_at > DATEADD('hour', -1, CURRENT_TIMESTAMP())
GROUP BY requested_by HAVING COUNT(*) >= 5;
```

## Alerts

```sql
CREATE OR REPLACE ALERT ai.audit.alert_cortex_grant_change
  WAREHOUSE = ops_wh
  SCHEDULE  = '60 MINUTE'
  IF (EXISTS (
      SELECT 1 FROM SNOWFLAKE.ACCOUNT_USAGE.QUERY_HISTORY
      WHERE start_time > DATEADD('minute', -60, CURRENT_TIMESTAMP())
        AND query_type IN ('GRANT','REVOKE')
        AND query_text ILIKE '%CORTEX_USER%'))
  THEN CALL SYSTEM$SEND_SNOWFLAKE_NOTIFICATION(
         SNOWFLAKE.NOTIFICATION.TEXT_PLAIN('CORTEX_USER grant changed in the last hour'),
         SNOWFLAKE.NOTIFICATION.EMAIL_INTEGRATION_CONFIG('sec_email_int', 'AI grant change',
                                                         ARRAY_CONSTRUCT('secops@example.com')));
ALTER ALERT ai.audit.alert_cortex_grant_change RESUME;
```

Suggested alert set:

| Alert | Signal |
|---|---|
| Model access widened | GRANT of `CORTEX_USER`, model roles or `CORTEX_MODELS_ALLOWLIST` change |
| Spend spike | Daily agent or AI credits above 2× the 14-day median |
| Sensitive read spike | A user reads more PII columns through AI roles than their 30-day baseline |
| Guardrail blocks | More than N injection blocks per user per hour |
| Tool abuse | Repeated rejected T2/T3 calls |
| Dormant service user active | A service user signs in after 30 or more idle days |
| New egress | `CREATE/ALTER EXTERNAL ACCESS INTEGRATION` or `NETWORK RULE` |

## Incident runbook: "agent leaked or misused data"

1. **Contain.** Revoke `USAGE` on the agent from the affected role, or suspend the app's service user:
   `ALTER USER svc_x SET DISABLED = TRUE`. Disable EAIs with `ALTER EXTERNAL ACCESS INTEGRATION ... SET ENABLED = FALSE`.
2. **Scope.** Pull the agent's traces, generated SQL and `ACCESS_HISTORY` for the window. List the objects and
   columns read.
3. **Root cause.** Classify it: over-broad role, policy gap, owner's-rights tool flaw, injection or retrieval
   ACL gap.
4. **Fix.** Add a policy, narrow the role, add validation or split the search service. Add the attack to the
   eval and red-team set.
5. **Recover.** Re-enable the agent behind the eval gate and watch the alerts for 7 days.
6. **Report.** Follow your regulatory notification obligations. Keep the evidence queries with the ticket.
