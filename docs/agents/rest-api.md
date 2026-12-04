# REST API, threads & runs

The Cortex Agents REST API is how custom applications run agents. It supports streaming, server-side
conversation state, background execution and per-request context.

## Endpoints (as documented / reported)

| Purpose | Method & path |
|---|---|
| Create agent | `POST /api/v2/databases/{db}/schemas/{schema}/agents` |
| Describe / update / delete agent | `GET` · `PUT` · `DELETE /api/v2/databases/{db}/schemas/{schema}/agents/{name}` |
| **Run a named agent** | `POST /api/v2/databases/{db}/schemas/{schema}/agents/{name}:run` |
| Run an inline (ephemeral) agent config | `POST /api/v2/cortex/agent:run` |
| Re-attach to a run's event stream | `GET /api/v2/cortex/agent/runs/{run_id}` |
| Threads | `POST /api/v2/cortex/threads` (create), then pass `thread_id` to `:run` |

Authentication uses OAuth, key-pair JWT or programmatic access tokens (PATs). Use OAuth for user-facing apps
so the agent runs **as the end user**.

## Streaming events (SSE)

Responses stream as **Server-Sent Events** by default. Typical event types:

| Event | Meaning |
|---|---|
| `response.status` | Planning, executing tool, reasoning… (use it for UI spinners) |
| `response.thinking.delta` | Incremental reasoning text (if enabled) |
| `response.tool_use` | The orchestrator chose a tool, with its input |
| `response.tool_result` | Tool output (SQL, rows, search hits) |
| `response.text.delta` | Incremental answer text |
| `response.table` / `response.chart` | Structured result and chart spec |
| `response` | Final aggregated response |
| `error` | Failure, including budget exhaustion or guardrail block |

*(Event names follow the documented pattern; check exact names in the API reference.)*

## Python example: run an agent with a thread

```python
import json, os, requests

ACCOUNT_URL = os.environ["SNOWFLAKE_ACCOUNT_URL"]   # https://<acct>.snowflakecomputing.com
TOKEN       = os.environ["SNOWFLAKE_TOKEN"]          # OAuth access token or PAT
HDRS = {"Authorization": f"Bearer {TOKEN}",
        "Content-Type": "application/json",
        "Accept": "text/event-stream"}

# 1) create a server-side thread
thread = requests.post(f"{ACCOUNT_URL}/api/v2/cortex/threads",
                       headers=HDRS, json={"origin_application": "revenue_app"}).json()
thread_id = thread["thread_id"] if isinstance(thread, dict) else thread

# 2) run the named agent; first message in a thread uses parent_message_id = 0
body = {
    "thread_id": thread_id,
    "parent_message_id": 0,
    "messages": [{"role": "user",
                  "content": [{"type": "text",
                               "text": "Q3 net new ARR by region vs Q2?"}]}],
}
url = f"{ACCOUNT_URL}/api/v2/databases/ANALYTICS/schemas/AGENTS/agents/REVENUE_ANALYST:run"
with requests.post(url, headers=HDRS, json=body, stream=True, timeout=900) as r:
    event = None
    for line in r.iter_lines(decode_unicode=True):
        if line.startswith("event:"):
            event = line.split(":", 1)[1].strip()
        elif line.startswith("data:") and event == "response.text.delta":
            print(json.loads(line[5:])["text"], end="", flush=True)
```

## Background (async) runs

For long research or code-sandbox jobs, start a run with a background flag. Then poll it or re-attach to the
SSE stream with `GET /api/v2/cortex/agent/runs/{run_id}`.

- Async runs went GA in late August 2026. Background runs are reported to allow up to **6 hours**, while
  synchronous runs time out at about **15 minutes**.
- The re-attach endpoint replays the same events as `:run`, but only **while the run is active and for about
  5 minutes after it completes**. Persist results yourself.

## Managed MCP vs REST: which to use?

Snowflake's own cookbook guidance:

| Choose **managed MCP** when… | Choose the **REST API** when… |
|---|---|
| The client is an MCP host (Claude, Cursor, Copilot, IDEs) | You build your own UI or backend |
| **Every end user has a Snowflake user** (OAuth per user) | End users may **not** have Snowflake accounts (the app carries identity) |
| You need simple request/response tool calls | You need **streaming events**, **server-side threads**, **background runs** or **per-request variables** |
