# Build: custom model service on SPCS

**Goal:** run a **self-hosted or fine-tuned model** (an open-weights LLM, a vision model, a domain
classifier) next to your data in Snowpark Container Services (SPCS). Expose it to SQL as a service function
and to users as a full-stack web app, without data leaving Snowflake.

| | |
|---|---|
| **When** | You need a model Cortex doesn't host, custom GPU inference, or a custom web stack inside Snowflake |
| **Products** | SPCS (compute pools, services, image repository), Model Registry, service functions, Streamlit or a React UI on SPCS, external access integrations |
| **Autonomy** | L0 |
| **Security highlights** | Ingress requires Snowflake sign-in, service roles per endpoint, no egress by default, images from a governed repository |

## Architecture

```mermaid
flowchart LR
  U["<b>Users</b><br/>• browser (ingress, SSO)<br/>• SQL (service function)"]
  FE["<b>Web service</b><br/>• React + FastAPI<br/>• public endpoint (auth)<br/>• Sf-Context-Current-User header"]
  INF["<b>Inference service</b><br/>• vLLM / Triton on GPU pool<br/>• internal endpoint only"]
  REG["<b>Model Registry</b><br/>• versioned weights<br/>• lineage, metrics"]
  D["<b>Data</b><br/>• tables · stages<br/>• policies apply to SQL calls"]
  U --> FE --> INF
  U -->|"SELECT ai.svc.classify(text)"| INF
  REG --> INF
  FE --> D
```

## Step 1: compute pool, repository and roles

```sql
USE ROLE ACCOUNTADMIN;
CREATE ROLE spcs_app_owner;
GRANT CREATE COMPUTE POOL ON ACCOUNT TO ROLE spcs_app_owner;
GRANT BIND SERVICE ENDPOINT ON ACCOUNT TO ROLE spcs_app_owner;   -- needed for public endpoints

USE ROLE spcs_app_owner;
CREATE COMPUTE POOL gpu_pool MIN_NODES = 1 MAX_NODES = 2 INSTANCE_FAMILY = GPU_NV_S
  AUTO_SUSPEND_SECS = 1800;
CREATE COMPUTE POOL cpu_pool MIN_NODES = 1 MAX_NODES = 3 INSTANCE_FAMILY = CPU_X64_S;
CREATE IMAGE REPOSITORY ai.apps.images;
SHOW IMAGE REPOSITORIES IN SCHEMA ai.apps;   -- repository_url for docker push
```

## Step 2: register or log the model

Log the model to the **Model Registry** (with `snowflake-ml-python`) so that versions, metrics and lineage
are governed. Then either:

- **Deploy from the registry**: `model_version.create_service(service_name=..., service_compute_pool="gpu_pool", ...)`
  builds and runs an inference container for you. This is the simplest path for supported model types.
- **Bring your own container**, for example vLLM serving an open-weights LLM.

```bash
# Build & push a custom inference image (run from CI)
snow spcs image-registry login
docker build -t <repository_url>/vllm-server:1.0 ./inference
docker push <repository_url>/vllm-server:1.0
```

## Step 3: service specs

```yaml
# inference.yaml: internal-only GPU service
spec:
  containers:
    - name: vllm
      image: /ai/apps/images/vllm-server:1.0
      args: ["--model", "/models/domain-llm", "--max-model-len", "8192"]
      resources: { requests: { nvidia.com/gpu: 1 }, limits: { nvidia.com/gpu: 1 } }
      volumeMounts: [{ name: models, mountPath: /models }]
  volumes:
    - name: models
      source: "@ai.apps.model_stage"
  endpoints:
    - name: api
      port: 8000
      public: false          # reachable only by other services and service functions
serviceRoles:
  - name: inference_user
    endpoints: [api]
```

```yaml
# web.yaml: public web app, Snowflake sign-in required at ingress
spec:
  containers:
    - name: web
      image: /ai/apps/images/web:1.0
      env: { INFERENCE_URL: "http://inference-svc:8000" }
  endpoints:
    - name: ui
      port: 8080
      public: true
serviceRoles:
  - name: app_user
    endpoints: [ui]
```

```sql
CREATE SERVICE ai.apps.inference_svc IN COMPUTE POOL gpu_pool FROM @ai.apps.specs SPECIFICATION_FILE = 'inference.yaml';
CREATE SERVICE ai.apps.web_svc       IN COMPUTE POOL cpu_pool FROM @ai.apps.specs SPECIFICATION_FILE = 'web.yaml';

-- Who may open the UI, and who may call the model from SQL
GRANT SERVICE ROLE ai.apps.web_svc!app_user              TO ROLE ai_analyst;
GRANT SERVICE ROLE ai.apps.inference_svc!inference_user  TO ROLE ai_analyst;

SHOW ENDPOINTS IN SERVICE ai.apps.web_svc;   -- ingress URL
```

## Step 4: SQL access through a service function

```sql
CREATE OR REPLACE FUNCTION ai.apps.classify_ticket(text STRING)
RETURNS VARIANT
SERVICE = ai.apps.inference_svc
ENDPOINT = api
MAX_BATCH_ROWS = 64
AS '/v1/classify';

SELECT ticket_id, ai.apps.classify_ticket(body):label::STRING AS label
FROM support.core.tickets
WHERE created_at > DATEADD('day', -1, CURRENT_DATE());
```

The function receives batches of rows (`{"data": [[row_idx, text], ...]}`) and must return the same row
indices. Policies on `support.core.tickets` apply to the caller **before** data reaches the service.

## Step 5: identity inside the web app

At ingress, Snowflake authenticates the user and forwards headers such as `Sf-Context-Current-User`. The app
uses the header for **authorization decisions and audit**. To read data, it uses its service connection
(OAuth token file at `/snowflake/session/token`), which runs as the **service owner** role.

```python
# web/app.py (FastAPI)
from fastapi import FastAPI, Request
import snowflake.connector, os
app = FastAPI()
def conn():
    return snowflake.connector.connect(
        host=os.environ["SNOWFLAKE_HOST"], account=os.environ["SNOWFLAKE_ACCOUNT"],
        authenticator="oauth", token=open("/snowflake/session/token").read(),
        database="AI", schema="APPS", warehouse="APP_WH")

@app.get("/api/my-tickets")
def my_tickets(request: Request):
    user = request.headers.get("Sf-Context-Current-User")       # set by Snowflake ingress
    with conn() as c:
        return c.cursor().execute(
            "SELECT ticket_id, subject FROM support.core.tickets WHERE assignee = %s LIMIT 100",
            (user,)).fetchall()
```

!!! warning "Owner vs caller in SPCS"
    The service connection runs as the service's owner role, so **you** must enforce per-user filtering, as in
    the example above. Where available, use **caller's rights** for SPCS (the
    `executeAsCaller` capability with the `Sf-Context-Current-User-Token` header) so that queries run with the
    user's role and policies apply automatically. Check the current SPCS docs.

## Hardening

- No external access integration on the inference service. Weights come from a stage.
- Image scanning and signed images in CI. Pin image tags, never `:latest`.
- `AUTO_SUSPEND_SECS` and `MAX_NODES` caps on GPU pools, plus a budget alert.
- Log containers to the event table. Don't log prompts with PII.
- Load-test with realistic batch sizes, and tune `MAX_BATCH_ROWS` and vLLM concurrency.
