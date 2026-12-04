# SFCORTEXAI: Snowflake Agentic AI Deep Research

A research site, built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/) and published to
GitHub Pages. It covers **Snowflake Cortex Agents**, **agent orchestration (single and multi-agent)**,
**Cortex AI Gateway** (including dynamic model routing), **managed MCP and the MCP gateway**,
**CoWork and CoCo**, and **governance** (guardrails, observability, cost).

Live site (after Pages is enabled): https://akashtalole.github.io/SFCORTEXAI/

## Local preview

```bash
pip install -r requirements.txt
mkdocs serve        # http://127.0.0.1:8000
mkdocs build --strict
```

## Publishing to GitHub Pages

The workflow `.github/workflows/docs.yml` builds the site and deploys it with GitHub's official Pages actions
on every push to `main`, or when run manually.

One-time setup: **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.

## Disclaimer

Independent research notes, current as of December 2026. Not affiliated with Snowflake Inc. Check syntax and
feature status against the official Snowflake documentation.
