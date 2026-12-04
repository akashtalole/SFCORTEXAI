# Snowflake Cortex AI: Reference Architectures & Research

> Reference architectures, industry use cases, quickstarts and deep research on Cortex AI, agents,
> orchestration, AI gateway, MCP and governance on the Snowflake AI Data Cloud.
> Current as of **December 2026**.

<div class="grid cards" markdown>

-   :material-sitemap: **Reference architectures**

    ---

    A standard swim-lane framework, the Cortex AI services catalog and 7 reusable technical patterns.

    [:octicons-arrow-right-24: Explore](reference-architectures/index.md)

-   :material-domain: **Industries**

    ---

    20 industries and 101 use cases, each with a lane diagram, Cortex services, autonomy level, KPIs and quickstarts.

    [:octicons-arrow-right-24: Browse catalog](industries/index.md)

-   :material-hammer-wrench: **Build AI apps**

    ---

    6 step-by-step builds: ACL-aware RAG, REST agent apps, agents with approved actions, document review, SPCS models and LLMOps.

    [:octicons-arrow-right-24: Start building](build/index.md)

-   :material-shield-lock: **Security & RBAC**

    ---

    Role design, identity, masking and row access for AI, agent tool security, model governance, audit and compliance.

    [:octicons-arrow-right-24: Secure your AI](security/index.md)

-   :material-view-dashboard-variant: **Interactive architecture boards**

    ---

    31 shareable boards (industries and functions): trace use cases, switch AWS / Azure / GCP, simplified or detailed, light or dark, export to SVG, PNG or draw.io.

    [:octicons-arrow-right-24: Open boards](boards.md)

-   :material-filter-variant: **Use-case explorer**

    ---

    Filter all 227 use cases by **Snowflake product**, type, domain, pattern and autonomy.

    [:octicons-arrow-right-24: Open explorer](explorer.md)

-   :material-package-variant-closed: **Products**

    ---

    24 product pages (Cortex Agents, Analyst, Search, CoCo, AI Gateway, Openflow…) listing every use case that uses each one.

    [:octicons-arrow-right-24: Browse by product](products/index.md)

-   :material-code-braces-box: **CoCo use cases**

    ---

    66 Snowflake CoCo use cases across 12 categories, with example prompts, skills, surfaces and controls.

    [:octicons-arrow-right-24: CoCo catalog](coco/index.md)

-   :material-briefcase-outline: **Business functions**

    ---

    44 cross-industry use cases across 11 functions: finance, HR, sales, service, legal, IT, procurement, ESG, R&D, operations and the data platform.

    [:octicons-arrow-right-24: Browse functions](functions/index.md)

-   :material-rocket-launch: **Advanced use cases**

    ---

    11 production-shaped blueprints with code, controls and KPIs.

    [:octicons-arrow-right-24: Read blueprints](use-cases/index.md)

-   :material-book-open-variant: **Quickstarts**

    ---

    Official Snowflake guides indexed by technique and by use case.

    [:octicons-arrow-right-24: Find a quickstart](reference-architectures/quickstarts.md)

</div>

!!! warning "Read this first"
    These are independent research notes, compiled from Snowflake documentation, release notes, blogs, press
    releases, analyst coverage and practitioner write-ups (see [Sources & methodology](reference/sources.md)).
    Snowflake ships AI features quickly, and names, preview/GA status and syntax change often.
    **Check every code sample and status label against the
    [official Snowflake documentation](https://docs.snowflake.com/) before you use it in production.**
    Code blocks are *illustrative* reconstructions, not copies of vendor reference material.

## TL;DR

In 2025 and 2026 Snowflake turned Cortex AI from "LLM functions in SQL" into a full **agentic platform**
with four layers:

| Layer | What it is | Key products |
|---|---|---|
| **Agent surfaces** | Where people (or other agents) work with AI | **Snowflake CoWork** (formerly *Snowflake Intelligence*), **Snowflake CoCo** (formerly *Cortex Code*) |
| **Agent runtime & orchestration** | An LLM planner that picks and chains tools inside Snowflake's security boundary | **Cortex Agents** (agent objects, REST/Run API, threads, background runs, code sandbox) |
| **Tools & context** | Governed capabilities an agent can call | Cortex Analyst + **Semantic Views**, Cortex Search, AI Functions, custom tools (UDF/procedures), web search, **managed MCP servers**, *Cortex Sense* context layer |
| **Control plane** | Governs model and tool traffic, including from *third-party* agents | **Cortex AI Gateway** (inference, observability, cost, **dynamic model routing**, gateway tools), Natoma-based **MCP gateway**, **Cortex AI Guardrails**, AI Observability |

```mermaid
flowchart TB
  subgraph Surfaces["Agent surfaces"]
    CW[Snowflake CoWork]
    CC[Snowflake CoCo]
    EXT[3rd-party agents<br/>Claude Code, Cursor, custom apps]
  end
  subgraph CP["Control plane"]
    GW[Cortex AI Gateway<br/>routing · cost · traces · guardrails]
    MCPGW[MCP gateway<br/>Natoma-based]
  end
  subgraph RT["Runtime"]
    AG[Cortex Agents<br/>orchestrator LLM]
  end
  subgraph Tools["Tools & context"]
    AN[Cortex Analyst / Semantic Views]
    SR[Cortex Search]
    CT[Custom tools / UDFs / SPs]
    CODE[Code sandbox]
    MCP[Managed MCP servers]
  end
  subgraph Data["Governed data (Horizon RBAC, masking, row policies)"]
    D[(Tables · Iceberg · Documents)]
  end
  CW --> AG
  CC --> GW
  EXT --> GW
  EXT --> MCP
  AG --> GW
  GW --> LLM[(Model providers<br/>Anthropic · OpenAI · Google · others)]
  AG --> AN & SR & CT & CODE
  AG --> MCPGW
  MCP --> AG
  AN & SR & CT --> D
```

## Key findings

1. **Cortex Agents is the core runtime.** It went GA in November 2025 and now runs underneath CoWork, CoCo and
   customer apps. An LLM orchestrator *plans, calls tools, reflects and responds*. Agents are first-class,
   RBAC-governed schema objects (`CREATE AGENT`).
2. **Orchestration happens at three levels.** (a) *Within* an agent, the LLM orchestrator chains tools.
   (b) *Across* agents: CoWork's personal agent routes to domain agents, skills and tools, and Deep Research
   fans out to subagents. Builders still often use router agents, MCP wrapping or deterministic Tasks.
   (c) *Across platforms*: Microsoft Foundry orchestrators, A2A wrappers and MCP clients call Cortex Agents.
3. **Cortex AI Gateway is Snowflake's bid to own the AI control plane.** It was announced at Black Hat in
   July 2026, previewed in September 2026, and its inference, observability and cost management went GA on
   **3 Nov 2026**. It gives one governed endpoint (OpenAI Chat Completions and Anthropic Messages style) for
   Snowflake *and third-party* agents, plus RBAC, per-user cost attribution, budgets, traces and guardrails.
4. **Dynamic model routing** (announced 18 Aug 2026) adds an `auto` model choice. Each request is routed on
   live cost, latency and quality signals, and an evaluator model scores the results in a feedback loop.
   Snowflake claims up to **3× token efficiency** on an internal dbt benchmark. That is a vendor benchmark,
   not independent evidence.
5. **MCP is a first-class integration protocol.** Managed MCP servers (`CREATE MCP SERVER`) expose Cortex
   Search, Analyst, SQL, agents and UDFs to any MCP client. The pending **Natoma** acquisition (announced
   27 May 2026) adds an identity-aware MCP *gateway* for outbound tool calls.
6. **Governance is the differentiator Snowflake leads with.** Agents inherit the caller's RBAC, Cortex AI
   Guardrails (GA) block prompt and indirect injection, AI Observability traces every span, and AI Credits
   plus usage views and budgets make spend attributable.

## How to read this site

- **New to the topic?** Start with the [Agentic stack overview](platform/stack.md) and the [Timeline](platform/timeline.md).
- **Building agents?** Read [Cortex Agents fundamentals](agents/cortex-agents.md), then the [Specification](agents/specification.md) and [REST API](agents/rest-api.md).
- **Designing multi-agent systems?** See [The orchestrator loop](orchestration/orchestrator.md) and [Multi-agent orchestration](orchestration/multi-agent.md).
- **Looking for production blueprints?** See the [Advanced use cases](use-cases/index.md): financial close, AML, Customer 360 actions, supply chain, self-healing pipelines, claims, embedded SaaS, AI control tower and more.
- **Platform, security or FinOps owner?** Go to [Cortex AI Gateway](gateway/cortex-ai-gateway.md), [Security](governance/security.md) and [Cost](governance/cost.md).

Status labels used on this site: <span class="status ga">GA</span> generally available ·
<span class="status pp">PREVIEW</span> public or private preview · <span class="status pr">ANNOUNCED</span>
announced, pending, or status unconfirmed.
