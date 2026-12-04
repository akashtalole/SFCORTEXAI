# Cortex AI Gateway

**Cortex AI Gateway** is Snowflake's control plane for AI traffic. It is one governed front door through which
Snowflake's own agents **and third-party agents and apps** reach models and tools, with identity, policy,
observability and cost attribution on every call.

| Milestone | Date | Status |
|---|---|---|
| Unveiled at Black Hat 2026 (with "Advanced AI Security") | 28 Jul 2026 | <span class="status pr">ANNOUNCED</span> |
| Dynamic model routing announced | 18 Aug 2026 | <span class="status pr">ANNOUNCED</span> |
| Cortex AI Gateway preview (AWS commercial regions) | 15 Sep 2026 | <span class="status pp">PREVIEW</span> |
| **Cortex Tools for Cortex AI Gateway** | 19 Oct 2026 | <span class="status pp">PREVIEW</span> |
| **Inference, observability & cost management** | **3 Nov 2026** | <span class="status ga">GA</span> |

## Why a gateway?

By 2026, enterprises ran agents from many vendors (Claude Code, Cursor, Copilot, custom LangGraph apps,
CoCo, CoWork), each with its own API keys, logs and bills. Snowflake's pitch: **put the AI control plane
next to the governed data**, and reuse the RBAC, audit and cost tools enterprises already use for data.

```mermaid
flowchart LR
  subgraph Clients
    C1[CoCo / CoWork]
    C2[Claude Code · Cursor · OpenCode]
    C3[Custom apps<br/>OpenAI / Anthropic SDKs]
  end
  subgraph GW["Cortex AI Gateway"]
    AUTH[Identity & RBAC<br/>USAGE / MONITOR]
    POL[Model access policy<br/>allowlists]
    RT[Dynamic model routing<br/>'auto']
    GR[Cortex AI Guardrails]
    OBS[Traces & usage history]
    COST[Cost attribution & budgets]
    TOOLS[Cortex Tools<br/>preview]
  end
  C1 & C2 & C3 --> AUTH --> POL --> RT --> M[(Anthropic · OpenAI · Google · open models)]
  RT -.-> GR
  AUTH -.-> OBS -.-> COST
  POL --> TOOLS --> SF[(Cortex Search · Analyst · Agents)]
```

## Core capabilities

### 1. Inference endpoint (GA)

- A **separate endpoint** from classic Cortex Inference (`/api/v2/cortex/...`). Retrieve it with
  `DESCRIBE AI GATEWAY SNOWFLAKE`.
- **API-compatible**: the OpenAI **Chat Completions** API for OpenAI and other models, and the Anthropic
  **Messages** API for Claude. Existing SDKs only need a new **base URL** and a **Snowflake token**.

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://<gateway-endpoint-from-DESCRIBE>/v1",   # illustrative
    api_key="<snowflake-oauth-or-PAT>",
)
resp = client.chat.completions.create(
    model="auto",          # dynamic routing, or pin e.g. a claude-* / gpt-* model
    messages=[{"role": "user", "content": "Summarize yesterday's incident log."}],
)
print(resp.choices[0].message.content)
```

```python
import anthropic

client = anthropic.Anthropic(
    base_url="https://<gateway-endpoint-from-DESCRIBE>",      # illustrative
    api_key="<snowflake-oauth-or-PAT>",
)
msg = client.messages.create(
    model="claude-…",      # any Claude model your role is allowed to use
    max_tokens=1024,
    messages=[{"role": "user", "content": "Draft a data-quality runbook."}],
)
```

### 2. Access control (RBAC)

```sql
-- Who may send inference through the gateway
GRANT USAGE   ON AI GATEWAY SNOWFLAKE TO ROLE app_team_a;
-- Who may see everyone's usage and traces (otherwise users see only their own)
GRANT MONITOR ON AI GATEWAY SNOWFLAKE TO ROLE ai_platform_admin;

-- Gateway USAGE is reportedly granted to PUBLIC by default; to make the split real:
REVOKE USAGE ON AI GATEWAY SNOWFLAKE FROM ROLE PUBLIC;
```

- Gateway `USAGE` does **not** grant model access by itself. Callers also need model permissions
  (`SNOWFLAKE.CORTEX_USER` or RBAC model grants).
- The model wildcard `'*'` does **not** unlock every model. Gateway support and per-model permissions still
  apply.
- The legacy account parameter **`CORTEX_MODELS_ALLOWLIST` is deprecated** (retirement by Nov 2026) in
  favour of **RBAC-based model access control** (grant usage on specific models to roles).

### 3. Observability (GA)

- Every request is traced: caller, role, model chosen (including the routing decision), tokens, latency,
  status.
- Users with `USAGE` see their own traces. `MONITOR` sees all.
- Usage lands in **`AI_GATEWAY_USAGE_HISTORY`** in both `SNOWFLAKE.ACCOUNT_USAGE` and
  `SNOWFLAKE.ORGANIZATION_USAGE`.

```sql
SELECT user_name, model_name,
       SUM(input_tokens)  AS in_tok,
       SUM(output_tokens) AS out_tok,
       SUM(credits)       AS ai_credits
FROM   SNOWFLAKE.ACCOUNT_USAGE.AI_GATEWAY_USAGE_HISTORY   -- column names illustrative
WHERE  start_time >= DATEADD(day, -7, CURRENT_TIMESTAMP())
GROUP  BY 1, 2
ORDER  BY ai_credits DESC;
```

### 4. Cost management & budgets (GA)

- Cost is **attributed to the calling user**. For per-application chargeback, give **each application its own
  service user**.
- **Team budgets** work by **tagging users** (object tags), with budgets and quotas managed in Snowsight under
  *AI Gateway → Cost*.
- Budget evaluation is **periodic**: up to ~6.5 h delay by default, ~1 h with the low-latency option. Treat
  budgets as **governance**, not as a hard real-time cut-off.

### 5. Guardrails

The gateway extends **Cortex AI Guardrails** (prompt injection, jailbreak, indirect injection) from
Snowflake's own surfaces to **any third-party agent or harness routed through it**.

### 6. Cortex Tools for the gateway (Preview, Oct 2026)

Lets gateway clients use Snowflake-native capabilities (Cortex Search, Analyst, agents) as **tools** through
the same governed endpoint. External agents get governed data access without separate integration plumbing.

## Developer tooling

The **Snowflake CLI** can launch third-party coding agents pre-wired to the gateway:

```bash
snow ai opencode      # launch OpenCode with model traffic routed through Cortex AI Gateway
```

## Adoption checklist

- [ ] Revoke gateway `USAGE` from `PUBLIC`. Grant it to specific functional roles.
- [ ] Migrate off `CORTEX_MODELS_ALLOWLIST` to RBAC model grants.
- [ ] Create a **service user per app/agent** for cost attribution.
- [ ] Tag users by team/cost-center. Configure budgets with low-latency evaluation for high-spend teams.
- [ ] Enable guardrails through `AI_SETTINGS`.
- [ ] Point third-party agents (Claude Code, Cursor, custom SDK apps) at the gateway base URL. Remove direct
      provider keys.
- [ ] Build a dashboard on `AI_GATEWAY_USAGE_HISTORY` (Snowflake publishes an *AI Cost Dashboard* guide).
