# Dynamic model routing

Announced **18 Aug 2026**, dynamic model routing adds an **`auto`** model option to the Cortex AI Gateway. It
is available to Snowflake CoCo, CoWork and third-party agents routed through the gateway.

## How it works (as described by Snowflake)

```mermaid
flowchart LR
  R[Incoming request<br/>model = auto] --> P[Policy evaluation<br/>allowed models for role,<br/>region, guardrails]
  P --> S[Router scores candidates on<br/>live cost · latency · quality]
  S --> M1[Small / fast model]
  S --> M2[Mid-tier model]
  S --> M3[Frontier model]
  M1 & M2 & M3 --> O[Response]
  O --> E[Evaluator model<br/>scores quality]
  E -->|feedback| S
```

1. **Policy first.** Only models the caller's role may use are candidates. Routing reuses the same access
   controls as data governance.
2. **Per-request selection** on **cost, latency and quality metrics updated in real time**.
3. **Closed-loop learning.** After a model finishes a task, a **separate evaluation model scores the
   result**, and that feeds back into future routing.
4. **Model churn is absorbed.** As providers ship new models or change prices, the gateway updates routing
   without application changes.
5. **Opt-in.** You can always **pin** a specific model.

## Claimed results (vendor benchmarks)

| Workload | Claim |
|---|---|
| Agents building a dbt pipeline | **Up to 3× token efficiency** vs frontier-only, "same quality" |
| Pull-request tasks | **~25% better token efficiency** |

!!! warning "Treat with care"
    These are Snowflake-run internal benchmarks. Snowflake has not published the router algorithm, candidate
    model list or evaluator design. Analysts advise judging routers on **control and transparency**. Before
    you rely on `auto` for regulated workloads, confirm you can see *which* model served each request (gateway
    traces) and constrain the candidate set.

## Pricing

There is **no separate routing fee**. You pay only for the tokens the selected model consumes, in AI Credits.

## When to pin vs. route

| Pin a model | Use `auto` |
|---|---|
| Regulated outputs that need reproducibility and model-risk sign-off | Exploratory chat, coding assistance, summarization |
| Evaluated prompts tuned to one model's behaviour | Mixed-difficulty traffic (many easy requests, a few hard) |
| Latency-critical paths with a known-good small model | Teams without capacity to re-benchmark models every quarter |
