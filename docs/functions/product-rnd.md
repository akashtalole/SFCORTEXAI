# Product & R&D

Product feedback, experimentation and technical knowledge.

<a class="md-button md-button--primary" href="../../app/board.html?board=product-rnd">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Product feedback synthesis](#feature-feedback) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) |
| [Experimentation analyst](#experiment-analysis) | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Patent & prior-art landscape](#patent-landscape) | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |

## Product feedback synthesis { #feature-feedback }

**Problem.** Feedback is spread across tickets, reviews, calls and community posts.

**Value.** Cluster feedback into themes linked to accounts and revenue, and draft PRD inputs.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Support tickets<br/>• App reviews<br/>• Call transcripts<br/>• CRM"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage - audio"]
  STO["<b>③ Store & transform</b><br/>• Feedback tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_CLASSIFY - themes<br/>• AI_AGG - theme summaries<br/>• Semantic view - feedback x revenue"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Product tools via MCP"]
  CON["<b>⑥ Consume</b><br/>• Product managers"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=product-rnd&amp;uc=feature-feedback">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Managed MCP Servers`](../products/managed-mcp.md) |
| Cortex AI & ML | AI_CLASSIFY - themes · AI_AGG - theme summaries · Semantic view - feedback x revenue |
| KPIs | Time to insight · Roadmap items backed by data |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)

## Experimentation analyst { #experiment-analysis }

**Problem.** A/B test analysis waits on scarce data scientists.

**Value.** Compute experiment results with guardrail metrics and explain them in plain language.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Exposure and event logs<br/>• Metric definitions"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming"]
  STO["<b>③ Store & transform</b><br/>• Experiment tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Semantic view - experiment metrics<br/>• Cortex Agent - stats (code sandbox)"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Notebooks"]
  CON["<b>⑥ Consume</b><br/>• Product teams"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=product-rnd&amp;uc=experiment-analysis">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Predictive ML + GenAI](../reference-architectures/patterns/predictive.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) |
| Cortex AI & ML | Semantic view - experiment metrics · Cortex Agent - stats (code sandbox) |
| KPIs | Experiments analyzed per week · Analysis errors |

**Related quickstarts**

- [Getting Started with Cortex Analyst: Augment BI with AI](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-analyst/)

## Patent & prior-art landscape { #patent-landscape }

**Problem.** Prior-art searches are expensive and slow.

**Value.** Search patents semantically, cluster them by technology and summarize white space.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Patent databases (Marketplace)<br/>• Invention disclosures"]
  ING["<b>② Ingest</b><br/>• Marketplace<br/>• Stage"]
  STO["<b>③ Store & transform</b><br/>• IP tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - patents<br/>• AI_CLASSIFY - technology clusters<br/>• Cortex Agent - IP analyst"]
  SRV["<b>⑤ Serve</b><br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• R&D<br/>• IP counsel"]
  SRC --> ING --> STO --> AI --> SRV --> CON
  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]
  GOV -.- AI
  style SRC fill:#eceff1,stroke:#90a4ae,text-align:left
  style ING fill:#e3f2fd,stroke:#64b5f6,text-align:left
  style STO fill:#e8f5e9,stroke:#81c784,text-align:left
  style AI fill:#ede7f6,stroke:#9575cd,text-align:left
  style SRV fill:#fff3e0,stroke:#ffb74d,text-align:left
  style CON fill:#fce4ec,stroke:#f06292,text-align:left
  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3
```

<a class="sf-board-link" href="../../app/board.html?board=product-rnd&amp;uc=patent-landscape">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | Cortex Search - patents · AI_CLASSIFY - technology clusters · Cortex Agent - IP analyst |
| KPIs | Search cost · Time to landscape |

**Related quickstarts**

- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
