# Pattern: Multimodal (audio, image, video)

**Use when** insight is locked in **calls, recordings, photos, scans or video**.

## Architecture

```mermaid
flowchart LR
  subgraph ING["② Ingest"]
    i1["Stage: audio · video"]
    i2["Stage: images · scans"]
  end
  subgraph AI["④ Cortex AI"]
    a1["AI_TRANSCRIBE<br/>text + timestamps + speakers"]
    a2["AI_COMPLETE (multimodal)<br/>describe · inspect · tag images"]
    a3["AI_CLASSIFY / AI_EXTRACT<br/>on transcripts and images"]
    a4["AI_SENTIMENT · AI_SUMMARIZE"]
  end
  subgraph STO["③ Curated"]
    t1["Transcript & tag tables"]
    t2["Cortex Search over transcripts"]
  end
  subgraph SRV["⑤ Serve"]
    v1["Agent: Q&A over calls"]
    v2["QA / compliance dashboards"]
  end
  ING --> AI --> STO --> SRV
  style AI fill:#ede7f6,stroke:#9575cd
```

## Build sketch

```sql
-- Transcribe call recordings
CREATE OR REPLACE TABLE care.core.transcripts AS
SELECT relative_path,
       AI_TRANSCRIBE(TO_FILE('@care.raw.calls', relative_path)) AS transcript
FROM DIRECTORY(@care.raw.calls);

-- Classify intent from transcript text
SELECT relative_path,
       AI_CLASSIFY(transcript:text::STRING,
                   ['billing', 'cancel', 'technical issue', 'upgrade']):labels AS intents
FROM care.core.transcripts;

-- Inspect an image (multimodal completion)
SELECT AI_COMPLETE('claude-…',   -- any multimodal model available in your region
         PROMPT('Describe visible vehicle damage and severity (minor/moderate/severe): {0}',
                TO_FILE('@claims.raw.photos', 'claim123/front.jpg')));
```

## Design notes

- **Privacy**: redact PII from transcripts (`AI_REDACT`) before broad access, and mask speaker identities.
- **Cost**: transcription is the volume driver. Sample for analytics use cases and transcribe everything only
  where compliance requires it.
- **Accuracy**: evaluate per language, accent and audio quality. Keep a labelled sample.

## Quickstarts

- [AI Assistant for Sales Calls (Notebooks)](https://quickstarts.snowflake.com/guide/ai_assistant_for_sales_calls/)
- [AI Assistant for Telco using AI SQL (AI_TRANSCRIBE)](https://www.snowflake.com/en/developers/guides/build-an-ai-assistant-for-telco-with-aisql-and-snowflake-intelligence/)
- [Optimizing Network Operations with Cortex AI (call transcripts)](https://quickstarts.snowflake.com/guide/optimizing-network-operations-with-cortex-ai-call-transcripts-and-tower-data-analysis/index.html)
