# The orchestrator loop

Inside a Cortex Agent, the **orchestrator** is the LLM-driven control loop that turns a question into a
sequence of tool calls and a final response.

## The loop

```mermaid
stateDiagram-v2
  [*] --> Understand
  Understand: Understand intent<br/>(instructions + thread history + memory)
  Understand --> Plan
  Plan: Plan / decompose<br/>choose next tool
  Plan --> Act: tool selected
  Plan --> Respond: answerable / out of scope
  Act: Invoke tool<br/>(Analyst · Search · custom · code · MCP)
  Act --> Reflect
  Reflect: Reflect on result<br/>error? missing data? contradiction?
  Reflect --> Plan: need more & budget left
  Reflect --> Respond: sufficient OR budget exhausted
  Respond: Compose answer<br/>text · tables · charts · citations
  Respond --> [*]
```

Snowflake describes four phases: **planning** (break down ambiguous or multi-part requests, route between
tools), **tool use**, **reflection** (evaluate results, decide whether to iterate or answer) and **response
generation**. The orchestrator can:

- answer directly,
- use one tool,
- **chain** tools (for example, Search finds the right product SKU, then Analyst queries its sales),
- run **parallel** independent sub-queries,
- ask a clarifying question, or
- **decline** out-of-scope requests (driven by the instructions).

## Controls you have

| Control | Where | Effect |
|---|---|---|
| Orchestration model | `models.orchestration` | Quality, latency and cost. `auto` lets Snowflake pick and upgrade |
| Orchestration instructions | `instructions.orchestration` | Routing rules, tool priority, multi-step recipes |
| Response instructions | `instructions.response` | Tone, format, citation style |
| Tool descriptions | `tools[].tool_spec.description` | The **primary signal** for tool selection |
| Budget | `orchestration.budget.{seconds,tokens}` | Caps loops. Exhaustion ends the run with a best-effort answer or an error |
| Resource budgets | Account and object level | Spend control across agents (see [Cost](../governance/cost.md)) |
| Guardrails | `AI_SETTINGS` account parameter | Block prompt and indirect injection before or after tool calls |

## Why tool descriptions matter so much

The orchestrator only "sees" tools through their **names, descriptions and input schemas**. Practitioners
report that most misroutes trace back to descriptions that are:

- **Overlapping**: two Analyst tools that both claim to cover "sales".
- **Vague**: "Gets data".
- **Missing negative scope**: no "do NOT use for HR questions".
- **Missing grain or units**: daily vs monthly, USD vs local currency.

!!! example "Good description"
    *"Answers quantitative questions about **bookings, ARR and pipeline** from the SALES semantic view
    (grain: opportunity per day, currency: USD). Use for totals, trends, rankings and comparisons. Do **not**
    use for contract terms (use ContractSearch) or headcount (out of scope)."*

## Micro vs macro orchestration

A useful distinction from practitioners (phData):

| | **Micro-orchestration** | **Macro-orchestration** |
|---|---|---|
| Scope | One request inside one agent | Multi-step business processes across agents and systems |
| Driver | LLM orchestrator | **Deterministic**: Snowflake Tasks, stored procedures, DAGs, or CoWork Automations |
| Strength | Flexible reasoning, ad-hoc questions | Repeatability, SLAs, auditability, retries |
| Example | "Why did churn rise in EMEA?" | Nightly: classify tickets → summarize → agent drafts actions → human approval → write back |

**Recommendation:** let the LLM orchestrate *within* a request, and keep *process* control in deterministic
infrastructure that calls agents as steps. Snowflake's own multi-agent guide notes the approach "may evolve as
Snowflake adds native support for multi-agent workflows". CoWork's orchestration and Deep Research subagents
are the first native steps.
