# Identity & authentication

Every AI request (a CoWork chat, an Agents REST call, an MCP tool call, a scheduled pipeline) resolves to a
**Snowflake user and an active role**. Decide that identity first. It determines which data the agent can see.

## Choose the identity model

```mermaid
flowchart TD
  Q1{"Does every end user<br/>have a Snowflake user?"}
  Q1 -->|Yes| A["<b>Per-user identity</b><br/>• OAuth (Snowflake or External OAuth: Entra, Okta)<br/>• Agent runs with the user's role<br/>• Policies use CURRENT_USER / roles"]
  Q1 -->|No| Q2{"Must data differ<br/>per end user or tenant?"}
  Q2 -->|Yes| B["<b>App identity + asserted context</b><br/>• Service user per app<br/>• Tenant / user passed as validated context<br/>• Row access via mapping table or secure procedures"]
  Q2 -->|No| C["<b>App identity only</b><br/>• Service user, narrow role<br/>• Shared, non-sensitive corpus"]
  style A fill:#e8f5e9,stroke:#81c784,text-align:left
  style B fill:#fff3e0,stroke:#ffb74d,text-align:left
  style C fill:#eceff1,stroke:#90a4ae,text-align:left
```

Per-user identity is the strongest option: masking, row access, audit and cost attribution all work without
extra effort. Use app identity only when end users have no Snowflake user, such as customers of a SaaS product.
Then enforce tenancy in data (see [embedded SaaS](../use-cases/embedded-saas.md)).

## Human users

- **SSO** through SAML2 or OAuth with your IdP. Provision with **SCIM** so that leavers lose access
  automatically.
- **MFA** is mandatory for password users. Snowflake is phasing out single-factor password sign-in, so plan
  for SSO, passkeys or authenticator apps.
- **Authentication policies** limit which methods and clients each user can use.

```sql
CREATE AUTHENTICATION POLICY sec.policies.human_sso_only
  AUTHENTICATION_METHODS = ('SAML')
  CLIENT_TYPES = ('SNOWFLAKE_UI', 'DRIVERS', 'SNOWSQL')
  MFA_ENROLLMENT = 'REQUIRED';
ALTER ACCOUNT SET AUTHENTICATION POLICY sec.policies.human_sso_only;
```

## Service identities for apps and agents

Use `TYPE = SERVICE` users: they can't sign in with a password or MFA, and they can't use Snowsight.

```sql
USE ROLE USERADMIN;
CREATE USER svc_sales_agent_app
  TYPE = SERVICE
  DEFAULT_ROLE = SALES_AGENT_APP
  DEFAULT_WAREHOUSE = AGENT_WH
  RSA_PUBLIC_KEY = 'MIIBIjANBgkqh...'          -- key-pair auth; rotate with RSA_PUBLIC_KEY_2
  COMMENT = 'Sales assistant backend (owner: team-sales-apps)';
GRANT ROLE SALES_AGENT_APP TO USER svc_sales_agent_app;

-- Lock it to the app's egress IPs
USE ROLE SECURITYADMIN;
CREATE NETWORK RULE sec.policies.sales_app_egress
  MODE = INGRESS TYPE = IPV4 VALUE_LIST = ('203.0.113.10/32', '203.0.113.11/32');
CREATE NETWORK POLICY sales_app_only ALLOWED_NETWORK_RULE_LIST = ('sec.policies.sales_app_egress');
ALTER USER svc_sales_agent_app SET NETWORK_POLICY = sales_app_only;
```

| Credential | Use for | Notes |
|---|---|---|
| **Key-pair JWT** | Backends, CI/CD, pipelines | Store the private key in a vault. Keep two key slots for rotation |
| **Programmatic access token (PAT)** | REST calls, MCP clients, quick integrations | Has an expiry and can be restricted to one role. Typically requires a network policy on the user |
| **OAuth (client credentials / authorization code)** | User-facing apps, MCP hosts | Authorization code propagates the **end user**. Prefer it for agents |
| **Workload identity federation** | Workloads in AWS, Azure or GCP | No long-lived secret. Uses the cloud workload's identity, where available |

```sql
-- PAT restricted to one role, short expiry
ALTER USER svc_sales_agent_app ADD PROGRAMMATIC ACCESS TOKEN sales_app_pat
  ROLE_RESTRICTION = 'SALES_AGENT_APP'
  DAYS_TO_EXPIRY = 30
  COMMENT = 'rotate monthly via pipeline';
```

## OAuth for user-delegated agents

For an internal web app where every user has a Snowflake user, sign the user in with your IdP and exchange the
token for a Snowflake OAuth token (External OAuth). Then call the Agents REST API **with that token**. The
agent then runs as the user:

```sql
CREATE SECURITY INTEGRATION entra_oauth
  TYPE = EXTERNAL_OAUTH
  ENABLED = TRUE
  EXTERNAL_OAUTH_TYPE = AZURE
  EXTERNAL_OAUTH_ISSUER = 'https://sts.windows.net/<tenant-id>/'
  EXTERNAL_OAUTH_JWS_KEYS_URL = 'https://login.microsoftonline.com/<tenant-id>/discovery/v2.0/keys'
  EXTERNAL_OAUTH_AUDIENCE_LIST = ('https://<account>.snowflakecomputing.com')
  EXTERNAL_OAUTH_TOKEN_USER_MAPPING_CLAIM = 'upn'
  EXTERNAL_OAUTH_SNOWFLAKE_USER_MAPPING_ATTRIBUTE = 'login_name'
  EXTERNAL_OAUTH_ANY_ROLE_MODE = 'DISABLE';   -- role comes from the token scope
```

- Map IdP groups to Snowflake roles with scopes such as `session:role:AI_ANALYST`. Keep `ANY_ROLE_MODE`
  disabled.
- **Blocked roles**: `ACCOUNTADMIN`, `SECURITYADMIN` and `ORGADMIN` can't be used through OAuth by default.
  Keep it that way.
- For MCP hosts (Claude, Cursor, Copilot), configure **Snowflake OAuth** for the managed MCP server so that
  each user authorizes their own session. See [Managed MCP](../orchestration/mcp.md).

## Network controls

| Control | Purpose |
|---|---|
| Account network policy | Baseline allowed IP ranges for humans |
| User-level network policy | Pin service users to app or CI egress IPs |
| Private connectivity (PrivateLink / Private Service Connect) | Keep app ↔ Snowflake traffic off the public internet |
| Network rules + external access integrations | Control **outbound** calls from procedures, the code sandbox and SPCS (see [Agent & tool security](agent-tool-security.md#egress)) |

## Lifecycle hygiene

- Each service user has an **owner** (in a comment or tag), a ticket and a review date.
- Rotate keys and PATs automatically. Alert on PATs that expire in fewer than 7 days, or that were never used.
- Disable users that haven't signed in for 90 days (`LOGIN_HISTORY`, `USERS.last_success_login`).
- Use the Trust Center to find users without MFA, broad network policies and other drift from the
  CIS benchmark.
