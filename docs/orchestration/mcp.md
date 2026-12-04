# Managed MCP servers

Snowflake's **managed MCP server** (<span class="status ga">GA</span>) lets any Model Context Protocol client
discover and call governed Snowflake capabilities, with no server for you to host.

## Tool types

| Tool type | Exposes | Required privileges (in addition to MCP server `USAGE`) |
|---|---|---|
| `CORTEX_SEARCH_SERVICE_QUERY` | A Cortex Search service | `USAGE` on the search service |
| `CORTEX_ANALYST_MESSAGE` | Cortex Analyst over a **semantic view** (semantic views only) | `SELECT` on the semantic view and underlying tables |
| `CORTEX_AGENT_RUN` | A full Cortex Agent (it orchestrates its own tools) | `USAGE` on the agent and its tools' objects |
| `SYSTEM_EXECUTE_SQL` | Arbitrary SQL execution as the caller | The caller's grants. **High risk**, not supported inside Native Apps |
| `GENERIC` | A UDF or stored procedure | `USAGE` on the function or procedure |

## Example

```sql
CREATE OR REPLACE MCP SERVER analytics.mcp.revenue_mcp
  FROM SPECIFICATION $$
tools:
  - name: "revenue-agent"
    type: "CORTEX_AGENT_RUN"
    identifier: "ANALYTICS.AGENTS.REVENUE_ANALYST"
    description: "Governed answers to revenue, ARR and pipeline questions."
    title: "Revenue Analyst"
  - name: "contract-search"
    type: "CORTEX_SEARCH_SERVICE_QUERY"
    identifier: "LEGAL.DOCS.CONTRACT_SEARCH"
    description: "Search signed customer contracts."
    title: "Contract Search"
$$;

GRANT USAGE ON MCP SERVER analytics.mcp.revenue_mcp TO ROLE sales_analyst;
```

*(Illustrative. Check the [CREATE MCP SERVER reference](https://docs.snowflake.com/en/sql-reference/sql/create-mcp-server).)*

`CREATE OR REPLACE` keeps existing `USAGE` grants, so you can start small (for example search only) and add
tools later.

## Authentication

```mermaid
sequenceDiagram
  participant H as MCP host (Claude / Cursor / Copilot)
  participant AS as Snowflake OAuth (security integration)
  participant S as Managed MCP server endpoint
  participant A as Cortex Agent / tools
  H->>AS: OAuth authorization code flow (user logs in)
  AS-->>H: access token (user + role scoped)
  H->>S: tools/list (Bearer token)
  S-->>H: tools the user's role may use
  H->>S: tools/call revenue-agent {question}
  S->>A: run as user's role (RBAC, masking, row policies)
  A-->>S: answer
  S-->>H: result
```

1. Create the MCP server object.
2. Create an **OAuth security integration** for the client, and register the redirect URI.
3. Grant roles `USAGE` on the MCP server and on the underlying objects.
4. Register the server URL in the MCP host.

Use **programmatic access tokens (PATs) for dev and test only**. Use **per-user OAuth in production** so
every call carries the end user's identity.

## Design guidance

- For governed business Q&A, expose **only a `CORTEX_AGENT_RUN` tool**. That way the host LLM cannot bypass
  your agent's instructions, semantic layer and guardrails by calling raw SQL.
- Reserve `SYSTEM_EXECUTE_SQL` for trusted developer tooling with a tightly scoped role.
- Split MCP servers by **audience and domain** (finance-mcp, sales-mcp), not one server with everything.
- Monitor MCP-originated calls through AI Observability and, for outbound third-party MCP, the
  [MCP gateway](../gateway/mcp-gateway.md).

## MCP inside Native Apps

Since Aug 2026, providers can package **Cortex Agents and MCP servers in Snowflake Native Apps**, so consumers
install governed agent capabilities from the Marketplace. Limitation: `SYSTEM_EXECUTE_SQL` is not supported for
Native App MCP servers.
