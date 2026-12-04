# Snowflake Cortex AI reference architectures

A library of **reference architectures for AI on Snowflake**, modelled on the style of industry
reference-architecture collections. It uses one standard swim-lane notation for every diagram, reusable
technical patterns, and an industry catalog where each use case maps to **Cortex AI services** and
**official Snowflake quickstarts**.

```mermaid
flowchart LR
  F[Swim-lane framework] --> P[7 technical patterns]
  P --> I[20 industries · 11 functions · 145 use cases]
  I --> Q[Quickstarts to build a starter]
  S[Cortex AI services catalog] --> P
  I --> D[Advanced blueprints<br/>deep dives]
```

## How the library is organized

| Layer | What you get | Start here |
|---|---|---|
| **Framework** | Standard lanes, legend and the generic Snowflake AI Data Cloud reference architecture | [Swim-lane framework](framework.md) |
| **Services** | What each Cortex AI service does, its status, when to use it, and the lane it belongs to | [Cortex AI services catalog](services.md) |
| **Technical patterns** | Reusable, industry-agnostic blueprints with SQL sketches and pitfalls | [RAG](patterns/rag.md) · [Text-to-SQL](patterns/text2sql.md) · [Document intelligence](patterns/docintel.md) · [Agentic](patterns/agentic.md) · [Multimodal](patterns/multimodal.md) · [Predictive + GenAI](patterns/predictive.md) · [Real-time](patterns/streaming.md) |
| **Industries** | 101 use cases across 20 industries, each with a swim-lane diagram, services, autonomy level, KPIs and quickstarts | [Industry catalog](../industries/index.md) |
| **Business functions** | 44 cross-industry use cases (finance, HR, sales, service, legal, IT, procurement, ESG, R&D, ops, data platform) | [Functions](../functions/index.md) |
| **CoCo** | 66 developer and analyst use cases for Snowflake CoCo | [CoCo catalog](../coco/index.md) |
| **Explorer** | Filter everything by product, type, domain, pattern and autonomy | [Explorer](../explorer.md) · [Products](../products/index.md) |
| **Quickstarts** | Official guides indexed by technique and by use case | [Quickstarts index](quickstarts.md) |
| **Deep dives** | Production-shaped blueprints with code, controls and KPIs | [Advanced use cases](../use-cases/index.md) |

## Design principles

1. **One notation.** Every diagram uses the same six lanes, so architectures are comparable across industries.
2. **Pattern first, industry second.** Industry use cases are compositions of a small set of patterns. Learn
   the seven patterns and you can read any architecture here.
3. **Governance is a lane-crossing concern**, never an afterthought: Horizon RBAC and policies, Cortex AI
   Guardrails, the AI Gateway and AI Observability apply everywhere.
4. **Explicit autonomy.** Every use case states how much the AI may do on its own (L0–L3).
5. **Buildable.** Every use case links to at least one official quickstart for building a starter.

## Contributing a new use case

The industry pages are **generated** from `data/industries.yml` by `scripts/gen_reference.py`, so
contributions are one YAML entry:

```yaml
- id: my-use-case
  title: My use case
  problem: What hurts today.
  value: What the AI architecture changes.
  patterns: [rag, agentic]          # rag | text2sql | docintel | agentic | multimodal | predictive | streaming
  autonomy: L1                      # L0..L3
  sources: [System A, Documents]
  ingest: [Openflow]
  store: [Tables, Stage - docs]
  ai: [Cortex Search, Cortex Agent]
  serve: [CoWork]
  consume: [Business users]
  quickstarts: [agents]             # keys in data/quickstarts.yml
  kpis: [KPI 1, KPI 2]
```

Then run `python scripts/gen_reference.py && mkdocs serve`.
