# Healthcare & Life Sciences

Payers, providers and pharma face strict privacy rules (HIPAA, GxP) and vast unstructured clinical text. Patterns here emphasize PHI masking, region-pinned models and human-in-the-loop decisions.

<a class="md-button md-button--primary" href="../../app/board.html?board=healthcare-life-sciences">:material-view-dashboard-variant: Open the interactive architecture board</a>

!!! info "How to read these architectures"
    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):
    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance
    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter
    version. They show the *technique* and may not match the scenario exactly. Filter across all
    use cases by product in the [Use-case explorer](../explorer.md).

## Use-case catalog

| Use case | Patterns | Autonomy | Key products |
|---|---|---|---|
| [Payer contact-center agent](#payer-contact-center) | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Prior-authorization review automation](#prior-auth) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L2 · Act with approval | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Clinical trial design & site-selection assistant](#clinical-trials) | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |
| [Pharmacovigilance adverse-event extraction](#pharmacovigilance) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Clinical documentation summarization](#provider-documentation) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Medical coding assistant (ICD-10 / CPT)](#medical-coding) | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) | L1 · Recommend | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) |
| [Scientific literature & target discovery agent](#literature-discovery) | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) | L0 · Inform | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) |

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

<a class="sf-board-link" href="../../app/board.html?board=healthcare-life-sciences&amp;uc=payer-contact-center">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Multimodal (audio, image, video)](../reference-architectures/patterns/multimodal.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Snowflake ML`](../products/snowflake-ml.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) [`Horizon Governance`](../products/horizon.md) |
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

<a class="sf-board-link" href="../../app/board.html?board=healthcare-life-sciences&amp;uc=prior-auth">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L2 · Act with approval |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) |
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

<a class="sf-board-link" href="../../app/board.html?board=healthcare-life-sciences&amp;uc=clinical-trials">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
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

<a class="sf-board-link" href="../../app/board.html?board=healthcare-life-sciences&amp;uc=pharmacovigilance">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [Real-time / event-driven AI](../reference-architectures/patterns/streaming.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Snowpipe Streaming`](../products/snowpipe-streaming.md) |
| Cortex AI & ML | AI_FILTER - AE present · AI_EXTRACT - drug · event and seriousness · AI_CLASSIFY - seriousness · Cortex Search - MedDRA terms |
| KPIs | Time to case intake · Recall of serious AEs · Reviewer throughput |

**Related quickstarts**

- [AI-Powered Product Review Intelligence with Cortex AI Functions and Hex](https://www.snowflake.com/en/developers/guides/cortex-ai-functions-hex-review-intelligence/)
- [Zero to Snowflake (incl. Cortex AI module)](https://www.snowflake.com/en/developers/guides/zero-to-snowflake/)

## Clinical documentation summarization { #provider-documentation }

**Problem.** Clinicians spend hours on documentation and chart review.

**Value.** Summarize patient histories and encounters for clinicians, with source citations and PHI controls.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• EHR notes<br/>• Discharge summaries<br/>• Lab results"]
  ING["<b>② Ingest</b><br/>• Openflow - FHIR"]
  STO["<b>③ Store & transform</b><br/>• Clinical notes with masking"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_SUMMARIZE<br/>• Cortex Search - patient notes<br/>• Cortex AI Guardrails"]
  SRV["<b>⑤ Serve</b><br/>• EHR-embedded app via REST API"]
  CON["<b>⑥ Consume</b><br/>• Clinicians"]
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

<a class="sf-board-link" href="../../app/board.html?board=healthcare-life-sciences&amp;uc=provider-documentation">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Agents REST API`](../products/agents-rest-api.md) [`Cortex AI Guardrails`](../products/guardrails.md) [`Horizon Governance`](../products/horizon.md) |
| Cortex AI & ML | AI_SUMMARIZE · Cortex Search - patient notes · Cortex AI Guardrails |
| KPIs | Chart review time · Clinician satisfaction |

**Related quickstarts**

- [Building an AI Agent for Healthcare (payer contact center)](https://www.snowflake.com/en/developers/guides/ai-agent-health-payers-cc/)

## Medical coding assistant (ICD-10 / CPT) { #medical-coding }

**Problem.** Coders read long encounter notes, and denials come from under- or mis-coding.

**Value.** Suggest codes with evidence spans from the note, flag documentation gaps and route complex charts.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• Encounter notes (EHR)<br/>• Code sets<br/>• Payer rules"]
  ING["<b>② Ingest</b><br/>• Openflow - EHR / HL7 FHIR"]
  STO["<b>③ Store & transform</b><br/>• Encounters with PHI policies"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - diagnoses and procedures<br/>• Cortex Search - code descriptions<br/>• AI_COMPLETE - code suggestions with evidence"]
  SRV["<b>⑤ Serve</b><br/>• Coder workbench (Streamlit)"]
  CON["<b>⑥ Consume</b><br/>• Coders<br/>• CDI specialists"]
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

<a class="sf-board-link" href="../../app/board.html?board=healthcare-life-sciences&amp;uc=medical-coding">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [Document & text intelligence](../reference-architectures/patterns/docintel.md), [RAG over documents](../reference-architectures/patterns/rag.md) |
| Autonomy | L1 · Recommend |
| Products | [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Streamlit in Snowflake`](../products/streamlit.md) |
| Cortex AI & ML | AI_EXTRACT - diagnoses and procedures · Cortex Search - code descriptions · AI_COMPLETE - code suggestions with evidence |
| KPIs | Coder throughput · Denial rate |

**Related quickstarts**

- [Building an AI Agent for Healthcare (payer contact center)](https://www.snowflake.com/en/developers/guides/ai-agent-health-payers-cc/)

## Scientific literature & target discovery agent { #literature-discovery }

**Problem.** Scientists can't keep up with papers, patents and internal assay results.

**Value.** An agent searches literature and internal data, extracts entities and summarizes evidence for target hypotheses.

```mermaid
flowchart LR
  SRC["<b>① Sources</b><br/>• PubMed / patents (Marketplace)<br/>• ELN notes<br/>• Assay results"]
  ING["<b>② Ingest</b><br/>• Marketplace<br/>• Openflow"]
  STO["<b>③ Store & transform</b><br/>• Research knowledge tables"]
  AI["<b>④ Cortex AI & ML</b><br/>• AI_EXTRACT - genes and compounds<br/>• Cortex Search - literature<br/>• Semantic view - assays<br/>• Cortex Agent - research"]
  SRV["<b>⑤ Serve</b><br/>• CoWork<br/>• Notebooks"]
  CON["<b>⑥ Consume</b><br/>• Discovery scientists"]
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

<a class="sf-board-link" href="../../app/board.html?board=healthcare-life-sciences&amp;uc=literature-discovery">Open this use case on the interactive board →</a>

| Aspect | Detail |
|---|---|
| Patterns | [RAG over documents](../reference-architectures/patterns/rag.md), [Agentic multi-tool](../reference-architectures/patterns/agentic.md), [Conversational analytics (text-to-SQL)](../reference-architectures/patterns/text2sql.md) |
| Autonomy | L0 · Inform |
| Products | [`Cortex Agents`](../products/cortex-agents.md) [`Snowflake CoWork`](../products/cowork.md) [`Cortex Analyst`](../products/cortex-analyst.md) [`Semantic Views`](../products/semantic-views.md) [`Cortex Search`](../products/cortex-search.md) [`AI Functions`](../products/ai-functions.md) [`Openflow`](../products/openflow.md) [`Marketplace, Sharing & Clean Rooms`](../products/marketplace-sharing.md) |
| Cortex AI & ML | AI_EXTRACT - genes and compounds · Cortex Search - literature · Semantic view - assays · Cortex Agent - research |
| KPIs | Time to evidence summary · Hypotheses screened |

**Related quickstarts**

- [Getting Started with Cortex Agents](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agents/)
- [Building AI Applications with Snowflake Cortex: RAG, Text-to-SQL & CoCo](https://www.snowflake.com/en/developers/guides/accelerate-app-dev-coco/)
