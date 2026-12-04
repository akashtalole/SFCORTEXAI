# Healthcare & Life Sciences

Payers, providers and pharma face strict privacy rules (HIPAA, GxP) and vast unstructured clinical text. Patterns here emphasize PHI masking, region-pinned models and human-in-the-loop decisions.

!!! info "How to read these architectures"
    Each use case follows the standard [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the industry scenario exactly.

## Use-case catalog

| Use case | Patterns | Autonomy | Starter quickstart |
|---|---|---|---|
| [Payer contact-center agent](#payer-contact-center) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) | L0 · Inform | [Building an AI Agent for Healthcare (payer contact center)](https://www.snowflake.com/en/developers/guides/ai-agent-health-payers-cc/) |
| [Prior-authorization review automation](#prior-auth) | [Document & text intelligence at scale](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html) |
| [Clinical trial design & site-selection assistant](#clinical-trials) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/) |
| [Pharmacovigilance adverse-event extraction](#pharmacovigilance) | [Document & text intelligence at scale](../reference-architectures/patterns/docintel.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) | L1 · Recommend | [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/) |

## Payer contact-center agent { #payer-contact-center }

**Problem.** Member calls about benefits, claims and prior auth need many lookups.

**Value.** An agent answers with member-specific benefits and claim status, classifies intent and summarizes calls.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Member eligibility<br/>• Claims<br/>• Benefit documents<br/>• Call audio"]
  ING["<b>② Ingest</b><br/>• Openflow CDC<br/>• Stage - audio and PDFs"]
  STO["<b>③ Store & transform</b><br/>• Member 360 with masking<br/>• Stage - documents"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_TRANSCRIBE<br/>• Snowflake ML classification - call intent<br/>• Cortex Search - benefit docs<br/>• Semantic view - claims<br/>• Cortex Agent"]
  SRV["<b>⑤ Serve</b><br/>• Agent desktop via REST API<br/>• CoWork"]
  CON["<b>⑥ Consume</b><br/>• Member services<br/>• Operations leaders"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) |
| Autonomy | L0 · Inform |
| Cortex AI & ML | AI_TRANSCRIBE · Snowflake ML classification - call intent · Cortex Search - benefit docs · Semantic view - claims · Cortex Agent |
| KPIs | Average handle time · Call deflection · Member satisfaction |

**Related quickstarts**

- [Building an AI Agent for Healthcare (payer contact center)](https://www.snowflake.com/en/developers/guides/ai-agent-health-payers-cc/)
- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)

## Prior-authorization review automation { #prior-auth }

**Problem.** Clinical reviewers manually compare requests and medical records to coverage criteria.

**Value.** Extract clinical facts, match them to policy criteria with citations, and fast-track clear approvals. Humans make all denials.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• PA requests<br/>• Medical records<br/>• Medical policies"]
  ING["<b>② Ingest</b><br/>• Openflow<br/>• Stage uploads"]
  STO["<b>③ Store & transform</b><br/>• Stage - clinical docs<br/>• Extracted facts table"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_PARSE_DOCUMENT<br/>• AI_EXTRACT - ICD-10 and CPT codes<br/>• Cortex Search - medical policy<br/>• Cortex Agent - criteria matcher"]
  SRV["<b>⑤ Serve</b><br/>• Clinical review queue app"]
  CON["<b>⑥ Consume</b><br/>• Nurse reviewers<br/>• Medical directors"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence at scale](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Cortex AI & ML | AI_PARSE_DOCUMENT · AI_EXTRACT - ICD-10 and CPT codes · Cortex Search - medical policy · Cortex Agent - criteria matcher |
| KPIs | Turnaround time · Auto-approval rate · Overturn rate |

**Related quickstarts**

- [Build an Agentic Application in Snowflake](https://quickstarts.snowflake.com/guide/build-agentic-application-in-snowflake/index.html)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)

!!! tip "Deep dive"
    A detailed blueprint for this scenario is in [Advanced use cases](../use-cases/claims-documents.md).

## Clinical trial design & site-selection assistant { #clinical-trials }

**Problem.** Protocol design and site selection need evidence from past trials, real-world data and literature.

**Value.** Search protocols and literature, query RWD cohorts in natural language, and rank sites on enrolment history.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Protocol documents<br/>• Real-world data<br/>• Site performance<br/>• Literature"]
  ING["<b>② Ingest</b><br/>• Marketplace data<br/>• Openflow<br/>• Secure data sharing"]
  STO["<b>③ Store & transform</b><br/>• OMOP / RWD tables<br/>• Stage - protocols"]
  AI["<b>④ Cortex AI & ML</b><br/>• Cortex Search - protocols and literature<br/>• Semantic view - cohort and sites<br/>• Cortex Agent - study design"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Streamlit"]
  CON["<b>⑥ Consume</b><br/>• Clinical operations<br/>• Biostatistics"]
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

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Cortex AI & ML | Cortex Search - protocols and literature · Semantic view - cohort and sites · Cortex Agent - study design |
| KPIs | Protocol amendments · Enrolment rate · Site activation time |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
- [Snowflake Developer Guides hub (filter by industry)](https://www.snowflake.com/en/developers/guides/)

## Pharmacovigilance adverse-event extraction { #pharmacovigilance }

**Problem.** Adverse events hide in case reports, call notes, social media and literature.

**Value.** Detect and extract AE entities (drug, event, seriousness) in batch, and route to safety reviewers.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Case reports<br/>• Call-center notes<br/>• Literature feeds"]
  ING["<b>② Ingest</b><br/>• Snowpipe Streaming<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Raw text tables<br/>• AE candidate table"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_FILTER - AE present<br/>• AI_EXTRACT - drug<br/>• event and seriousness<br/>• AI_CLASSIFY - seriousness<br/>• Cortex Search - MedDRA terms"]
  SRV["<b>⑤ Serve</b><br/>• Safety review queue<br/>• Regulatory reporting"]
  CON["<b>⑥ Consume</b><br/>• Drug safety scientists"]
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

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence at scale](../reference-architectures/patterns/docintel.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) |
| Autonomy | L1 · Recommend |
| Cortex AI & ML | AI_FILTER - AE present · AI_EXTRACT - drug · event and seriousness · AI_CLASSIFY - seriousness · Cortex Search - MedDRA terms |
| KPIs | Time to case intake · Recall of serious AEs · Reviewer throughput |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Zero to Snowflake (incl. Cortex AI module)](https://www.snowflake.com/en/developers/guides/zero-to-snowflake/)
