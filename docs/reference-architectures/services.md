# Cortex AI services catalog

What each service does, which lane it lives in, and when to reach for it. Status as reported in December
2026. See the [timeline](../platform/timeline.md) and check the Snowflake docs for current availability by
region and cloud.

## AI Functions (SQL)

| Function | What it does | Typical use |
|---|---|---|
| `AI_COMPLETE` | LLM generation over text and **images** (multimodal), structured outputs | Summaries, drafting, image tagging, JSON extraction |
| `AI_EXTRACT` | Extract fields from text or **files** (documents, images) | Invoices, forms, contracts. Replaces the legacy Document AI `!PREDICT` flow |
| `AI_PARSE_DOCUMENT` | OCR and layout-aware parsing of PDFs and documents | Pre-processing for RAG and extraction |
| `AI_CLASSIFY` | Classify text or images into your labels (single or multi-label) | Routing, tagging, triage |
| `AI_FILTER` | Boolean semantic predicate usable in `WHERE` / `JOIN` | "Rows that mention a safety issue" |
| `AI_AGG` / `AI_SUMMARIZE_AGG` | Insights or summaries across many rows, not bound by the context window | Per-product review insights |
| `AI_SENTIMENT` | Overall and aspect-level sentiment | VoC, reviews, calls |
| `AI_TRANSLATE` | Translation | Multilingual feedback |
| `AI_TRANSCRIBE` | Audio and video → text with timestamps and speakers | Call centers, media |
| `AI_EMBED` / `AI_SIMILARITY` | Embeddings and similarity | Dedup, clustering, custom retrieval |
| `AI_REDACT` | Detect and redact PII | Privacy pre-processing |

**Lane:** ④ AI, usually inside ③ transforms (Dynamic Tables, Tasks). **Pattern:**
[Document & text intelligence](patterns/docintel.md).

## Retrieval & analytics services

| Service | What it does | Status | Pattern |
|---|---|---|---|
| **Cortex Search** | Managed hybrid (vector + keyword) search with reranking, filters, incremental refresh, multi-index | <span class="status ga">GA</span> | [RAG](patterns/rag.md) |
| **Semantic Views** | Schema objects that encode business meaning: tables, relationships, dimensions, facts, metrics, synonyms, verified queries | <span class="status ga">GA</span> | [Text-to-SQL](patterns/text2sql.md) |
| **Cortex Analyst** | Natural language → SQL over semantic views, via REST or as an agent tool | <span class="status ga">GA</span> | [Text-to-SQL](patterns/text2sql.md) |

## Agentic services

| Service | What it does | Status | Learn more |
|---|---|---|---|
| **Cortex Agents** | Orchestrator LLM + tools (Analyst, Search, custom, web, code sandbox, MCP), threads, background runs | <span class="status ga">GA</span> | [Fundamentals](../agents/cortex-agents.md) |
| **Coding Agent / code sandbox** | Bash, files, SQL and skills in a sandbox for agents | <span class="status ga">GA</span> Aug 2026 | [Tools](../agents/tools.md) |
| **Snowflake CoWork** | Business-user agent surface: orchestration, Deep Research, memory, skills, automations | <span class="status ga">GA</span> core, several features in preview | [CoWork & CoCo](../platform/cowork-coco.md) |
| **Snowflake CoCo** | Developer agent (Snowsight, CLI, Desktop, SDK) | <span class="status ga">GA</span> | [CoWork & CoCo](../platform/cowork-coco.md) |
| **Managed MCP servers** | Expose Search, Analyst, Agents, SQL and UDFs to MCP clients | <span class="status ga">GA</span> | [MCP](../orchestration/mcp.md) |
| **Agents in Native Apps** | Package agents and MCP servers for the Marketplace | Aug 2026 | [Marketplace](../use-cases/marketplace-agents.md) |

## ML services

| Service | What it does |
|---|---|
| **Snowflake ML** (Snowpark ML, Notebooks, ML Jobs) | Train models with Python on warehouses or SPCS compute pools |
| **Feature Store** | Managed features with Dynamic Table refresh |
| **Model Registry** | Versioned models with SQL and Python inference, plus SPCS serving |
| **ML functions** | `FORECAST`, `ANOMALY_DETECTION`, `TOP_INSIGHTS`, `CLASSIFICATION` |
| **Cortex Fine-tuning** | Fine-tune supported LLMs on your data |

## Control plane & governance

| Service | What it does | Status | Learn more |
|---|---|---|---|
| **Cortex AI Gateway** | Governed inference endpoint (OpenAI and Anthropic compatible), RBAC, cost, traces, dynamic routing, gateway tools | <span class="status ga">GA</span> Nov 2026 (core) | [Gateway](../gateway/cortex-ai-gateway.md) |
| **MCP gateway** (Natoma) | Identity and policy for agents' outbound tool calls | Announced 2026 | [MCP gateway](../gateway/mcp-gateway.md) |
| **Cortex AI Guardrails** | Prompt, jailbreak and indirect injection protection | <span class="status ga">GA</span> | [Security](../governance/security.md) |
| **AI Observability & evaluations** | Traces, monitoring and LLM-judge evaluations | <span class="status ga">GA</span> | [Observability](../governance/observability.md) |
| **Horizon** | RBAC, masking, row access, tags, lineage, classification | <span class="status ga">GA</span> | [Security](../governance/security.md) |

## Selection guide

```mermaid
flowchart TD
  Q{What is the input?} -->|Structured tables| S{Ad-hoc questions?}
  S -->|Yes| A1[Semantic View + Cortex Analyst]
  S -->|Predict / forecast| A2[Snowflake ML]
  Q -->|Documents / text| D{Need answers or fields?}
  D -->|Answers with citations| B1[Cortex Search RAG]
  D -->|Fields / labels at scale| B2[AI Functions<br/>EXTRACT · CLASSIFY · FILTER]
  Q -->|Audio / images| M[AI_TRANSCRIBE · AI_COMPLETE multimodal]
  A1 & A2 & B1 & B2 & M --> G{Multi-step or actions?}
  G -->|Yes| AG[Cortex Agent]
  G -->|No| SV[Serve directly: CoWork · Streamlit · REST]
```
