#!/usr/bin/env python3
"""Generate industry reference-architecture pages and the quickstart index.

Inputs : data/industries.yml, data/quickstarts.yml
Outputs: docs/industries/*.md, docs/reference-architectures/quickstarts.md

Run from the repository root:  python scripts/gen_reference.py
"""
from __future__ import annotations

import pathlib
import sys
from collections import defaultdict

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
DOCS = ROOT / "docs"

PATTERNS = {
    "rag": ("RAG over documents", "Cortex Search"),
    "text2sql": ("Conversational analytics (text-to-SQL)", "Cortex Analyst + Semantic Views"),
    "docintel": ("Document & text intelligence at scale", "AI Functions"),
    "agentic": ("Agentic multi-tool", "Cortex Agents"),
    "multimodal": ("Multimodal (audio, image, video)", "AI_TRANSCRIBE / multimodal AI_COMPLETE"),
    "predictive": ("Predictive ML + GenAI", "Snowflake ML + Cortex"),
    "streaming": ("Real-time / event-driven AI", "Snowpipe Streaming + Dynamic Tables + agents"),
}
AUTONOMY = {
    "L0": "L0 · Inform",
    "L1": "L1 · Recommend",
    "L2": "L2 · Act with approval",
    "L3": "L3 · Act within limits",
}
LANES = [
    ("sources", "SRC", "① Sources"),
    ("ingest", "ING", "② Ingest"),
    ("store", "STO", "③ Store & transform"),
    ("ai", "AI", "④ Cortex AI & ML"),
    ("serve", "SRV", "⑤ Serve"),
    ("consume", "CON", "⑥ Consume"),
]
LANE_STYLE = {
    "SRC": "fill:#eceff1,stroke:#90a4ae",
    "ING": "fill:#e3f2fd,stroke:#64b5f6",
    "STO": "fill:#e8f5e9,stroke:#81c784",
    "AI": "fill:#ede7f6,stroke:#9575cd",
    "SRV": "fill:#fff3e0,stroke:#ffb74d",
    "CON": "fill:#fce4ec,stroke:#f06292",
}


def label(text: str) -> str:
    return str(text).replace('"', "'")


def mermaid(uc: dict) -> str:
    lines = ["```mermaid", "flowchart LR"]
    for key, sid, title in LANES:
        items = "<br/>".join(f"• {label(i)}" for i in uc.get(key, []))
        lines.append(f'  {sid}["<b>{title}</b><br/>{items}"]')
    lines.append("  " + " --> ".join(sid for _, sid, _ in LANES))
    lines.append('  GOV["<b>Governance plane</b><br/>Horizon RBAC & policies · Cortex AI Guardrails<br/>AI Gateway · AI Observability"]')
    lines.append("  GOV -.- AI")
    for sid, style in LANE_STYLE.items():
        lines.append(f"  style {sid} {style},text-align:left")
    lines.append("  style GOV fill:#fffde7,stroke:#fbc02d,stroke-dasharray: 4 3")
    lines.append("```")
    return "\n".join(lines)


def qs_links(keys, qs, missing):
    out = []
    for k in keys:
        if k not in qs:
            missing.append(k)
            continue
        out.append(f"[{qs[k]['title']}]({qs[k]['url']})")
    return out


def pattern_link(p: str, rel: str) -> str:
    name = PATTERNS[p][0]
    return f"[{name}]({rel}reference-architectures/patterns/{p}.md)"


def render_industry(ind: dict, qs: dict, missing: list) -> str:
    rel = "../"
    md = [f"# {ind['name']}", "", ind["intro"].strip(), ""]
    md += [
        '!!! info "How to read these architectures"',
        "    Each use case follows the standard [swim-lane framework](../reference-architectures/framework.md):",
        "    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance",
        "    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter",
        "    version. They show the *technique* and may not match the industry scenario exactly.",
        "",
        "## Use-case catalog",
        "",
        "| Use case | Patterns | Autonomy | Starter quickstart |",
        "|---|---|---|---|",
    ]
    for uc in ind["use_cases"]:
        pats = ", ".join(pattern_link(p, rel) for p in uc["patterns"])
        first = qs_links(uc.get("quickstarts", [])[:1], qs, missing)
        md.append(
            f"| [{uc['title']}](#{uc['id']}) | {pats} | {AUTONOMY[uc['autonomy']]} | {first[0] if first else '—'} |"
        )
    md.append("")
    for uc in ind["use_cases"]:
        md += [f"## {uc['title']} {{ #{uc['id']} }}", ""]
        md += [f"**Problem.** {uc['problem']}", "", f"**Value.** {uc['value']}", ""]
        md += [mermaid(uc), ""]
        md += ["| Aspect | Detail |", "|---|---|"]
        md.append("| Patterns | " + ", ".join(pattern_link(p, rel) for p in uc["patterns"]) + " |")
        md.append(f"| Autonomy | {AUTONOMY[uc['autonomy']]} |")
        md.append("| Cortex AI & ML | " + " · ".join(uc["ai"]) + " |")
        md.append("| KPIs | " + " · ".join(uc.get("kpis", [])) + " |")
        md.append("")
        links = qs_links(uc.get("quickstarts", []), qs, missing)
        if links:
            md += ["**Related quickstarts**", ""] + [f"- {l}" for l in links] + [""]
        if uc.get("deep_dive"):
            md += [f'!!! tip "Deep dive"\n    A detailed blueprint for this scenario is in [Advanced use cases]({uc["deep_dive"]}).', ""]
    return "\n".join(md).rstrip() + "\n"


def render_industry_index(inds: list, qs: dict) -> str:
    total = sum(len(i["use_cases"]) for i in inds)
    md = [
        "# Industry reference architectures",
        "",
        f"**{len(inds)} industries · {total} use cases**, each drawn on the same "
        "[swim-lane framework](../reference-architectures/framework.md) and mapped to Cortex AI services and",
        "official Snowflake quickstarts.",
        "",
        "| Industry | Use cases |",
        "|---|---|",
    ]
    for ind in inds:
        ucs = " · ".join(f"[{u['title']}]({ind['slug']}.md#{u['id']})" for u in ind["use_cases"])
        md.append(f"| :material-{ind.get('icon', 'domain')}: **[{ind['name']}]({ind['slug']}.md)** | {ucs} |")
    md += ["", "## Pattern coverage matrix", "", "| Industry | " + " | ".join(v[0] for v in PATTERNS.values()) + " |",
           "|---|" + "---|" * len(PATTERNS)]
    for ind in inds:
        counts = defaultdict(int)
        for uc in ind["use_cases"]:
            for p in uc["patterns"]:
                counts[p] += 1
        md.append(f"| [{ind['name']}]({ind['slug']}.md) | " + " | ".join(str(counts[p] or "") for p in PATTERNS) + " |")
    md += ["", "*Numbers are how many use cases in that industry use the pattern.*", ""]
    return "\n".join(md)


def render_quickstarts(inds: list, qs: dict) -> str:
    used = defaultdict(list)
    for ind in inds:
        for uc in ind["use_cases"]:
            for k in uc.get("quickstarts", []):
                used[k].append(f"[{ind['name'].split(' (')[0]}: {uc['title']}](../industries/{ind['slug']}.md#{uc['id']})")
    cats = {
        "getting-started": "Getting started",
        "agents": "Agents, MCP & orchestration",
        "text2sql": "Conversational analytics (Cortex Analyst)",
        "rag": "RAG & search (Cortex Search)",
        "docintel": "Document & text intelligence (AI Functions)",
        "multimodal": "Multimodal (audio, image)",
        "ml": "Predictive ML",
        "apps": "Apps & workflows",
        "governance": "Governance, guardrails & cost",
        "industry": "Industry solutions",
    }
    md = [
        "# Quickstarts index",
        "",
        "Official Snowflake developer guides (quickstarts) and Snowflake-Labs code repos referenced by the",
        "reference architectures, grouped by technique, with the use cases that use them.",
        "",
        '!!! note "Freshness"',
        "    Collected December 2026. Snowflake renamed *Snowflake Intelligence* to *Snowflake CoWork* and",
        "    *Cortex Code* to *CoCo* in 2026, so older guides may use the previous names. The legacy Document AI",
        "    `!PREDICT` flow was reported decommissioned in March 2026 in favour of `AI_EXTRACT`. Browse the",
        "    [Developer Guides hub](https://www.snowflake.com/en/developers/guides/) for the latest list.",
        "",
    ]
    for cat, title in cats.items():
        items = [(k, v) for k, v in qs.items() if v.get("category") == cat]
        if not items:
            continue
        md += [f"## {title}", "", "| Quickstart | Used by |", "|---|---|"]
        for k, v in items:
            users = "<br>".join(used.get(k, [])) or "—"
            md.append(f"| [{v['title']}]({v['url']}) | {users} |")
        md.append("")
    return "\n".join(md)


def main() -> int:
    inds = yaml.safe_load((DATA / "industries.yml").read_text())
    qs = yaml.safe_load((DATA / "quickstarts.yml").read_text())
    missing: list[str] = []
    out_dir = DOCS / "industries"
    out_dir.mkdir(parents=True, exist_ok=True)
    for ind in inds:
        for uc in ind["use_cases"]:
            for p in uc["patterns"]:
                if p not in PATTERNS:
                    print(f"unknown pattern {p} in {uc['id']}", file=sys.stderr)
                    return 1
        (out_dir / f"{ind['slug']}.md").write_text(render_industry(ind, qs, missing))
    (out_dir / "index.md").write_text(render_industry_index(inds, qs))
    (DOCS / "reference-architectures" / "quickstarts.md").write_text(render_quickstarts(inds, qs))
    if missing:
        print("unknown quickstart keys: " + ", ".join(sorted(set(missing))), file=sys.stderr)
        return 1
    print(f"generated {len(inds)} industry pages, "
          f"{sum(len(i['use_cases']) for i in inds)} use cases")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
