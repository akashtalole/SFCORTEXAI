# Reference architectures

Four blueprints that combine the components covered on this site.

## A. Governed self-service analytics agent

**Goal:** business users ask questions in CoWork and Teams over finance and sales data.

```mermaid
flowchart LR
  U[Business users] --> CW[CoWork]
  U2[Teams / M365 Copilot] -->|MCP + OAuth| MCP[Managed MCP<br/>CORTEX_AGENT_RUN only]
  CW --> AG[Domain agents<br/>Sales · Finance]
  MCP --> AG
  AG --> SV[Semantic views<br/>+ verified queries]
  AG --> CS[Cortex Search<br/>policies & contracts]
  SV & CS --> D[(Governed tables<br/>masking · row policies)]
  AG -.traces.-> OBS[AI Observability]
  AG -.model calls.-> GW[Cortex AI Gateway]
```

**Key decisions:** one agent per domain, an MCP server exposing only agents, per-user OAuth, guardrails on,
and an evaluation gate in CI.

## B. Enterprise AI control plane (multi-vendor agents)

**Goal:** all AI traffic in the company is governed, wherever the agent runs.

```mermaid
flowchart TB
  subgraph Agents
    CC[Claude Code / Cursor / OpenCode]
    APP[Internal apps<br/>OpenAI & Anthropic SDKs]
    COCO[CoCo / CoWork]
  end
  Agents --> GW[Cortex AI Gateway<br/>RBAC · auto routing · guardrails · budgets · traces]
  GW --> LLM[(Model providers)]
  GW --> CT[Cortex Tools<br/>Search · Analyst · Agents]
  COCO --> MG[MCP gateway<br/>Natoma]
  MG --> SaaS[(Salesforce · Jira · ServiceNow · Slack)]
  GW -.-> UH[AI_GATEWAY_USAGE_HISTORY<br/>chargeback dashboards]
```

**Key decisions:** remove direct provider keys, one service user per app, tag-based team budgets, `MONITOR` for
the platform team only, and pinned models for regulated workloads.

## C. Agentic data engineering

**Goal:** CoCo and agents build and maintain pipelines with guardrails.

```mermaid
flowchart LR
  DEV[Engineer] --> COCO[CoCo CLI / Desktop<br/>skills: dbt, Openflow, governance]
  COCO -->|auto routing| GW[Cortex AI Gateway]
  COCO --> GIT[Git PRs]
  GIT --> CI[CI: dbt build + tests]
  CI --> SF[(Snowflake DEV → PROD)]
  BG[Background Cortex Agent<br/>code sandbox] -->|nightly DQ triage| SF
  BG --> HIL[Review table<br/>human approval]
```

**Key decisions:** agents propose and humans approve through PRs, sandboxed code execution, and budgets per
engineer team.

## D. Customer-facing embedded agent (no Snowflake users)

**Goal:** a SaaS product embeds an analytics agent for its customers.

```mermaid
sequenceDiagram
  participant C as Customer (app user)
  participant B as Your backend
  participant A as Cortex Agent :run
  participant D as Multi-tenant data (row policy on tenant_id)
  C->>B: question (app session)
  B->>B: authN/Z, resolve tenant_id
  B->>A: :run with service credential + per-request variables (tenant)
  A->>D: SQL via semantic view (row policy filters tenant)
  A-->>B: SSE stream
  B-->>C: streamed answer
```

**Key decisions:** use the REST API (not MCP), because end users don't have Snowflake identities. Make tenant
isolation a **row-access policy** keyed on a session or context variable, never a prompt instruction. Use
threads for conversation state and background runs for long reports.
