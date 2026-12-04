#!/usr/bin/env python3
"""Generate catalog pages for the reference-architecture library.

Inputs (data/):
  products.yml     product taxonomy (drives product-wise filters)
  industries.yml   industry use cases
  functions.yml    cross-industry business-function use cases
  coco.yml         Snowflake CoCo use cases
  blueprints.yml   hand-written advanced blueprints (docs/use-cases/)
  quickstarts.yml  official quickstarts / guides

Outputs (docs/):
  industries/*.md, functions/*.md, coco/index.md + coco/<category>.md,
  products/*.md, explorer.md, reference-architectures/quickstarts.md

Run from the repository root:  python scripts/gen_reference.py
"""
from __future__ import annotations

import html
import json
import pathlib
import re
import sys
from collections import defaultdict

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
DOCS = ROOT / "docs"

PATTERNS = {
    "rag": "RAG over documents",
    "text2sql": "Conversational analytics (text-to-SQL)",
    "docintel": "Document & text intelligence",
    "agentic": "Agentic multi-tool",
    "multimodal": "Multimodal (audio, image, video)",
    "predictive": "Predictive ML + GenAI",
    "streaming": "Real-time / event-driven AI",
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
GROUPS = {
    "agents": "Agents & agent surfaces",
    "ai": "AI & ML services",
    "data": "Data & ingestion",
    "serve": "Serving & apps",
    "govern": "Governance & control plane",
}
KIND_ORDER = ["Industry", "Function", "CoCo", "Blueprint"]

problems: list[str] = []


# --------------------------------------------------------------------------- helpers
def load(name):
    return yaml.safe_load((DATA / name).read_text())


def label(text) -> str:
    return str(text).replace('"', "'")


def md_to_url(md_path: str, from_depth: int) -> str:
    """docs-relative 'a/b.md#x' -> built URL relative to a page `from_depth` dirs deep."""
    path, _, frag = md_path.partition("#")
    if path.endswith("index.md"):
        path = path[: -len("index.md")]
    elif path.endswith(".md"):
        path = path[:-3] + "/"
    url = "../" * from_depth + path
    return url + (f"#{frag}" if frag else "")


def rel(from_dir: str, target: str) -> str:
    """Relative markdown link from a docs sub-directory ('' for root) to a docs-relative target."""
    depth = 0 if not from_dir else from_dir.count("/") + 1
    return "../" * depth + target


def qs_links(keys, qs):
    out = []
    for k in keys or []:
        if k not in qs:
            problems.append(f"unknown quickstart key: {k}")
            continue
        out.append(f"[{qs[k]['title']}]({qs[k]['url']})")
    return out


def detect_products(text: str, explicit, products) -> list[str]:
    found = set(explicit or [])
    low = text.lower()
    for p in products:
        if any(k in low for k in p["keywords"]):
            found.add(p["slug"])
    order = [p["slug"] for p in products]
    for s in found:
        if s not in order:
            problems.append(f"unknown product slug: {s}")
    return [s for s in order if s in found]


def product_links(slugs, pmap, from_dir):
    return " ".join(f"[`{pmap[s]['name']}`]({rel(from_dir, f'products/{s}.md')})" for s in slugs)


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


# --------------------------------------------------------------------------- domain pages
def render_domain(dom, kind, folder, qs, pmap):
    md = [f"# {dom['name']}", "", dom["intro"].strip(), "",
          f'<a class="md-button md-button--primary" href="../../app/board.html?board={dom["slug"]}">'
          ':material-view-dashboard-variant: Open the interactive architecture board</a>', ""]
    md += [
        '!!! info "How to read these architectures"',
        "    Each use case follows the [swim-lane framework](../reference-architectures/framework.md):",
        "    **Sources → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with governance",
        "    across all lanes. Quickstarts are the closest official Snowflake guides for building a starter",
        "    version. They show the *technique* and may not match the scenario exactly. Filter across all",
        "    use cases by product in the [Use-case explorer](../explorer.md).",
        "",
        "## Use-case catalog",
        "",
        "| Use case | Patterns | Autonomy | Key products |",
        "|---|---|---|---|",
    ]
    for uc in dom["use_cases"]:
        pats = ", ".join(f"[{PATTERNS[p]}](../reference-architectures/patterns/{p}.md)" for p in uc["patterns"])
        key = [s for s in uc["_products"] if pmap[s]["group"] in ("agents", "ai")][:4]
        md.append(f"| [{uc['title']}](#{uc['id']}) | {pats} | {AUTONOMY[uc['autonomy']]} | {product_links(key, pmap, folder)} |")
    md.append("")
    for uc in dom["use_cases"]:
        md += [f"## {uc['title']} {{ #{uc['id']} }}", ""]
        md += [f"**Problem.** {uc['problem']}", "", f"**Value.** {uc['value']}", ""]
        md += [mermaid(uc), "",
               f'<a class="sf-board-link" href="../../app/board.html?board={dom["slug"]}&amp;uc={uc["id"]}">'
               'Open this use case on the interactive board →</a>', ""]
        md += ["| Aspect | Detail |", "|---|---|"]
        md.append("| Patterns | " + ", ".join(f"[{PATTERNS[p]}](../reference-architectures/patterns/{p}.md)" for p in uc["patterns"]) + " |")
        md.append(f"| Autonomy | {AUTONOMY[uc['autonomy']]} |")
        md.append("| Products | " + product_links(uc["_products"], pmap, folder) + " |")
        md.append("| Cortex AI & ML | " + " · ".join(uc["ai"]) + " |")
        md.append("| KPIs | " + " · ".join(uc.get("kpis", [])) + " |")
        md.append("")
        links = qs_links(uc.get("quickstarts"), qs)
        if links:
            md += ["**Related quickstarts**", ""] + [f"- {l}" for l in links] + [""]
        if uc.get("deep_dive"):
            md += ['!!! tip "Deep dive"', f"    A detailed blueprint for this scenario is in [Advanced use cases]({uc['deep_dive']}).", ""]
    return "\n".join(md).rstrip() + "\n"


def render_domain_index(doms, title, blurb, kind_folder, pmap):
    total = sum(len(d["use_cases"]) for d in doms)
    md = [f"# {title}", "", f"**{len(doms)} {blurb} · {total} use cases.** Each is drawn on the same "
          "[swim-lane framework](../reference-architectures/framework.md) and mapped to Snowflake products, "
          "patterns and official quickstarts. Use the [Use-case explorer](../explorer.md) to filter by product.", "",
          "| Domain | Use cases |", "|---|---|"]
    for d in doms:
        ucs = " · ".join(f"[{u['title']}]({d['slug']}.md#{u['id']})" for u in d["use_cases"])
        md.append(f"| :material-{d.get('icon', 'domain')}: **[{d['name']}]({d['slug']}.md)** | {ucs} |")
    md += ["", "## Pattern coverage", "", "| Domain | " + " | ".join(PATTERNS.values()) + " |", "|---|" + "---|" * len(PATTERNS)]
    for d in doms:
        c = defaultdict(int)
        for u in d["use_cases"]:
            for p in u["patterns"]:
                c[p] += 1
        md.append(f"| [{d['name']}]({d['slug']}.md) | " + " | ".join(str(c[p] or "") for p in PATTERNS) + " |")
    md += ["", "## Product coverage", "", "| Product | Use cases |", "|---|---|"]
    counts = defaultdict(int)
    for d in doms:
        for u in d["use_cases"]:
            for s in u["_products"]:
                counts[s] += 1
    for s, n in sorted(counts.items(), key=lambda x: -x[1]):
        md.append(f"| [{pmap[s]['name']}](../products/{s}.md) | {n} |")
    return "\n".join(md) + "\n"


# --------------------------------------------------------------------------- CoCo pages
def render_coco_category(cat, ucs, qs, pmap):
    md = [f"# CoCo for {cat['name'].lower()}", "", cat["intro"], "",
          '!!! note "About skills"',
          "    Skill names in backticks are bundled skills named in Snowflake's docs (Dec 2026). Other entries",
          "    describe built-in capability areas, or **custom skills and plugins** you would author for your team.",
          "    See the [CoCo overview](overview.md).", "",
          "| Use case | Personas | Surfaces |", "|---|---|---|"]
    for u in ucs:
        md.append(f"| [{u['title']}](#{u['id']}) | {', '.join(u['personas'])} | {', '.join(u['surfaces'])} |")
    md.append("")
    for u in ucs:
        md += [f"## {u['title']} {{ #{u['id']} }}", ""]
        md += ["| | |", "|---|---|",
               f"| **Personas** | {', '.join(u['personas'])} |",
               f"| **Surfaces** | {', '.join(u['surfaces'])} |",
               f"| **Skills** | {', '.join(u['skills'])} |",
               f"| **Products** | {product_links(u['_products'], pmap, 'coco')} |", ""]
        md += ['!!! example "Example prompt"', f"    {u['prompt']}", ""]
        md += ["**What CoCo does**", ""] + [f"{i}. {s}" for i, s in enumerate(u["steps"], 1)] + [""]
        md += ["**Controls**", ""] + [f"- {c}" for c in u["controls"]] + [""]
        md += [f"**Outcome.** {u['outcome']}", ""]
        links = qs_links(u.get("quickstarts"), qs)
        if links:
            md += ["**Learn & build**", ""] + [f"- {l}" for l in links] + [""]
        if u.get("deep_dive"):
            md += ['!!! tip "Deep dive"', f"    See the related [blueprint]({u['deep_dive']}).", ""]
    return "\n".join(md).rstrip() + "\n"


def render_coco_index(coco, pmap):
    cats = coco["categories"]
    ucs = coco["use_cases"]
    surfaces = ["Snowsight", "CLI", "Desktop", "Cloud agents", "Automations", "Agent SDK"]
    md = ["# CoCo use-case catalog", "",
          f"**{len(ucs)} use cases across {len(cats)} categories** for **Snowflake CoCo** (formerly Cortex Code), "
          "the agentic development assistant for data teams. Read the [CoCo overview](overview.md) for surfaces, "
          "skills, plugins, automations and the Agent SDK.", "",
          "## Categories", "", "| Category | Use cases | What it covers |", "|---|---|---|"]
    for c in cats:
        n = sum(1 for u in ucs if u["category"] == c["slug"])
        md.append(f"| :material-{c['icon']}: [{c['name']}]({c['slug']}.md) | {n} | {c['intro']} |")
    md += ["", "## Surface matrix", "",
           "Which CoCo surface each use case is typically run from.", "",
           "| Use case | " + " | ".join(surfaces) + " |", "|---|" + "---|" * len(surfaces)]
    for c in cats:
        for u in [x for x in ucs if x["category"] == c["slug"]]:
            md.append(f"| [{u['title']}]({c['slug']}.md#{u['id']}) | " +
                      " | ".join("✅" if s in u["surfaces"] else "" for s in surfaces) + " |")
    personas = defaultdict(list)
    for u in ucs:
        for p in u["personas"]:
            personas[p].append(u)
    md += ["", "## By persona", ""]
    for p in sorted(personas):
        items = " · ".join(f"[{u['title']}]({u['category']}.md#{u['id']})" for u in personas[p])
        md += [f"**{p}**: {items}", ""]
    return "\n".join(md)


# --------------------------------------------------------------------------- products
def render_product(p, recs, pmap):
    md = [f"# {p['name']}", "", p["summary"], "",
          f"[:octicons-book-24: Learn more]({rel('products', p['learn'])}) · "
          f"[:material-filter: Open in explorer](../explorer.md#product={p['slug']})", ""]
    mine = [r for r in recs if p["slug"] in r["products"]]
    md += [f"**{len(mine)} use cases** use {p['name']}.", ""]
    for kind in KIND_ORDER:
        group = [r for r in mine if r["kind"] == kind]
        if not group:
            continue
        md += [f"## {kind} use cases ({len(group)})", "", "| Use case | Domain | Also uses |", "|---|---|---|"]
        for r in sorted(group, key=lambda r: (r["domain"], r["title"])):
            others = [s for s in r["products"] if s != p["slug"]][:5]
            also = ", ".join(pmap[s]["name"] for s in others)
            md.append(f"| [{r['title']}](../{r['md']}) | {r['domain']} | {also} |")
        md.append("")
    return "\n".join(md)


def render_product_index(products, recs):
    md = ["# Products", "",
          "Browse the library **by Snowflake product**. Each product page lists every industry, business-function, "
          "CoCo and blueprint use case that uses it. For combined filters, use the [Use-case explorer](../explorer.md).", ""]
    for g, gname in GROUPS.items():
        md += [f"## {gname}", "", "| Product | Use cases | Summary |", "|---|---|---|"]
        for p in [x for x in products if x["group"] == g]:
            n = sum(1 for r in recs if p["slug"] in r["products"])
            md.append(f"| [{p['name']}]({p['slug']}.md) | {n} | {p['summary']} |")
        md.append("")
    # co-usage matrix for the core AI products
    core = [p for p in products if p["group"] in ("agents", "ai")]
    md += ["## Product co-usage (agents & AI)", "", "How often two products appear in the same use case.", "",
           "| | " + " | ".join(p["name"] for p in core) + " |", "|---|" + "---|" * len(core)]
    for a in core:
        row = []
        for b in core:
            n = sum(1 for r in recs if a["slug"] in r["products"] and b["slug"] in r["products"])
            row.append(str(n) if n else "")
        md.append(f"| **{a['name']}** | " + " | ".join(row) + " |")
    return "\n".join(md) + "\n"


# --------------------------------------------------------------------------- explorer
def render_explorer(recs, products):
    data = {
        "products": [{"slug": p["slug"], "name": p["name"], "group": p["group"]} for p in products],
        "groups": GROUPS,
        "patterns": PATTERNS,
        "autonomy": AUTONOMY,
        "records": [{k: r[k] for k in ("title", "kind", "domain", "summary", "products", "patterns",
                                       "autonomy", "url", "extra")} for r in recs],
    }
    payload = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")  # JSON in <script> is not HTML-decoded
    return f"""---
hide:
  - toc
---

# Use-case explorer

Filter **{len(recs)} use cases** (industries, business functions, CoCo and advanced blueprints) by **product**,
type, domain, pattern and autonomy. Filters are saved in the URL, so you can share a filtered view.
Prefer static pages? Browse [by product](products/index.md).

<div id="uc-explorer" class="uc-explorer">
  <noscript>The explorer needs JavaScript. Browse the <a href="products/">product pages</a> instead.</noscript>
</div>

<script type="application/json" id="uc-data">{payload}</script>
"""


# --------------------------------------------------------------------------- quickstarts
def render_quickstarts(recs_by_qs, qs):
    cats = {
        "getting-started": "Getting started",
        "agents": "Agents, MCP & orchestration",
        "coco": "Snowflake CoCo",
        "text2sql": "Conversational analytics (Cortex Analyst)",
        "rag": "RAG & search (Cortex Search)",
        "docintel": "Document & text intelligence (AI Functions)",
        "multimodal": "Multimodal (audio, image)",
        "ml": "Predictive ML",
        "apps": "Apps & workflows",
        "governance": "Governance, guardrails & cost",
        "industry": "Industry solutions",
    }
    md = ["# Quickstarts index", "",
          "Official Snowflake developer guides (quickstarts), docs and Snowflake-Labs code repos referenced by the",
          "library, grouped by technique, with the use cases that use them.", "",
          '!!! note "Freshness"',
          "    Collected December 2026. Snowflake renamed *Snowflake Intelligence* to *Snowflake CoWork* and",
          "    *Cortex Code* to *CoCo* in 2026, so older guides may use the previous names. The legacy Document AI",
          "    `!PREDICT` flow was reported decommissioned in March 2026 in favour of `AI_EXTRACT`. Browse the",
          "    [Developer Guides hub](https://www.snowflake.com/en/developers/guides/) for the latest list.", ""]
    for cat, title in cats.items():
        items = [(k, v) for k, v in qs.items() if v.get("category") == cat]
        if not items:
            continue
        md += [f"## {title}", "", "| Quickstart | Used by |", "|---|---|"]
        for k, v in items:
            users = recs_by_qs.get(k, [])
            shown = "<br>".join(f"[{r['title']}](../{r['md']})" for r in users[:8])
            if len(users) > 8:
                shown += f"<br>… and {len(users) - 8} more"
            md.append(f"| [{v['title']}]({v['url']}) | {shown or '—'} |")
        md.append("")
    return "\n".join(md)


# --------------------------------------------------------------------------- main
PRODUCT_CATEGORY = {
    "cortex-agents": "Agent runtime", "cowork": "Business agent workspace", "coco": "AI coding agent",
    "cortex-analyst": "Text-to-SQL", "semantic-views": "Semantic layer", "cortex-search": "Hybrid search (RAG)",
    "ai-functions": "LLM SQL functions", "snowflake-ml": "ML platform", "openflow": "Managed ingestion / CDC",
    "snowpipe-streaming": "Streaming ingest", "dynamic-tables": "Declarative pipelines",
    "dbt-projects": "Transformations (dbt)", "iceberg": "Open table format", "marketplace-sharing": "Data sharing",
    "streamlit": "Data apps", "managed-mcp": "MCP server", "agents-rest-api": "Agent API",
    "native-apps": "Packaged apps", "spcs": "Container runtime", "ai-gateway": "AI gateway",
    "mcp-gateway": "Tool gateway", "guardrails": "Prompt guardrails", "ai-observability": "AI evals & tracing",
    "horizon": "Governance & policies",
}


def best_product(text, products):
    """The single most specific product for one lane item (longest matching keyword wins)."""
    low, best = text.lower(), (0, None)
    if "semantic view" in low and "cortex analyst" not in low:
        return "semantic-views"
    for p in products:
        for k in p["keywords"]:
            if k in low and len(k) > best[0]:
                best = (len(k), p["slug"])
    return best[1]


def write_boards(industries, functions, products, pmap, qs):
    """Data + share stubs for the interactive architecture boards (docs/app/)."""
    import json as _json
    out = DOCS / "app"
    (out / "share").mkdir(parents=True, exist_ok=True)
    boards = []
    for kind, doms, folder in (("Industry", industries, "industries"), ("Function", functions, "functions")):
        for d in doms:
            ucs = []
            for uc in d["use_cases"]:
                lanes = {}
                for key, _, _ in LANES:
                    items = []
                    for t in uc.get(key, []):
                        items.append({"t": str(t), "p": best_product(str(t), products)})
                    lanes[key] = items
                ucs.append({
                    "id": uc["id"], "title": uc["title"], "problem": uc["problem"], "value": uc["value"],
                    "patterns": [PATTERNS[x] for x in uc["patterns"] if x in PATTERNS],
                    "autonomy": uc["autonomy"], "kpis": uc.get("kpis", []), "lanes": lanes,
                    "products": uc.get("_products", []),
                    "url": f"../{folder}/{d['slug']}/#{uc['id']}",
                    "qs": [{"t": qs[k]["title"], "u": qs[k]["url"]} for k in uc.get("quickstarts", []) if k in qs],
                })
            boards.append({"slug": d["slug"], "name": d["name"], "kind": kind, "intro": re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", d.get("intro", "")),
                           "icon": d.get("icon", ""), "page": f"../{folder}/{d['slug']}/", "ucs": ucs})
    prods = {p["slug"]: {"name": p["name"], "cat": PRODUCT_CATEGORY.get(p["slug"], p["name"]),
                         "group": p["group"], "summary": p["summary"],
                         "url": f"../products/{p['slug']}/"} for p in products}
    payload = {"boards": boards, "products": prods, "autonomy": AUTONOMY}
    (out / "boards.js").write_text("// generated by scripts/gen_reference.py\nwindow.SF_BOARDS = "
                                   + _json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n")
    clouds = {"aws": "AWS", "azure": "Azure", "gcp": "Google Cloud"}
    for b in boards:
        for c, cname in clouds.items():
            title = html.escape(f"{b['name']} on Snowflake ({cname}): AI reference architecture")
            desc = html.escape(f"{len(b['ucs'])} AI use cases: " + "; ".join(u["title"] for u in b["ucs"][:4]))
            target = f"../board.html?board={b['slug']}&cloud={c}"
            (out / "share" / f"{b['slug']}_{c}.html").write_text(f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary">
<meta http-equiv="refresh" content="0; url={target}">
<script>location.replace("{target}" + (location.search ? "&" + location.search.slice(1) : "") + location.hash);</script>
</head><body><p><a href="{target}">Open the {html.escape(b['name'])} board</a></p></body></html>
""")
    return len(boards)


def main() -> int:
    products = load("products.yml")
    pmap = {p["slug"]: p for p in products}
    qs = load("quickstarts.yml")
    industries = load("industries.yml")
    functions = load("functions.yml")
    coco = load("coco.yml")
    blueprints = load("blueprints.yml")

    recs = []
    recs_by_qs = defaultdict(list)

    def add_rec(r, qkeys):
        r["url"] = md_to_url(r["md"], 1)
        recs.append(r)
        for k in qkeys or []:
            recs_by_qs[k].append(r)

    for kind, doms, folder in (("Industry", industries, "industries"), ("Function", functions, "functions")):
        for d in doms:
            for uc in d["use_cases"]:
                for p in uc["patterns"]:
                    if p not in PATTERNS:
                        problems.append(f"unknown pattern {p} in {uc['id']}")
                text = " ".join(" ".join(map(str, uc.get(k, []))) for k, _, _ in LANES)
                uc["_products"] = detect_products(text, uc.get("products"), products)
                add_rec({"title": uc["title"], "kind": kind, "domain": d["name"], "summary": uc["value"],
                         "products": uc["_products"], "patterns": uc["patterns"], "autonomy": uc["autonomy"],
                         "md": f"{folder}/{d['slug']}.md#{uc['id']}", "extra": ""}, uc.get("quickstarts"))

    catmap = {c["slug"]: c for c in coco["categories"]}
    for u in coco["use_cases"]:
        if u["category"] not in catmap:
            problems.append(f"unknown CoCo category {u['category']}")
            continue
        text = " ".join([u["title"], u["prompt"], " ".join(u["steps"])])
        u["_products"] = detect_products(text, ["coco"] + list(u.get("products", [])), products)
        add_rec({"title": u["title"], "kind": "CoCo", "domain": "CoCo · " + catmap[u["category"]]["name"],
                 "summary": u["outcome"], "products": u["_products"], "patterns": [], "autonomy": "",
                 "md": f"coco/{u['category']}.md#{u['id']}",
                 "extra": "Personas: " + ", ".join(u["personas"]) + " · Surfaces: " + ", ".join(u["surfaces"])},
                u.get("quickstarts"))

    for b in blueprints:
        prods = detect_products("", b["products"], products)
        add_rec({"title": b["title"], "kind": "Blueprint", "domain": b["domain"], "summary": b["summary"],
                 "products": prods, "patterns": b.get("patterns", []), "autonomy": b.get("autonomy", ""),
                 "md": b["md"], "extra": ""}, b.get("quickstarts"))

    # write pages
    for folder, doms, title, blurb in (
        ("industries", industries, "Industry reference architectures", "industries"),
        ("functions", functions, "Business-function reference architectures", "business functions"),
    ):
        out = DOCS / folder
        out.mkdir(parents=True, exist_ok=True)
        for d in doms:
            (out / f"{d['slug']}.md").write_text(render_domain(d, folder, folder, qs, pmap))
        (out / "index.md").write_text(render_domain_index(doms, title, blurb, folder, pmap))

    out = DOCS / "coco"
    out.mkdir(parents=True, exist_ok=True)
    for c in coco["categories"]:
        ucs = [u for u in coco["use_cases"] if u["category"] == c["slug"]]
        (out / f"{c['slug']}.md").write_text(render_coco_category(c, ucs, qs, pmap))
    (out / "index.md").write_text(render_coco_index(coco, pmap))

    out = DOCS / "products"
    out.mkdir(parents=True, exist_ok=True)
    for p in products:
        (out / f"{p['slug']}.md").write_text(render_product(p, recs, pmap))
    (out / "index.md").write_text(render_product_index(products, recs))

    (DOCS / "explorer.md").write_text(render_explorer(recs, products))
    nboards = write_boards(industries, functions, products, pmap, qs)
    print(f"boards: {nboards}")
    (DOCS / "reference-architectures" / "quickstarts.md").write_text(render_quickstarts(recs_by_qs, qs))

    # sanity: ids unique per page
    seen = set()
    for r in recs:
        if r["md"] in seen:
            problems.append(f"duplicate anchor {r['md']}")
        seen.add(r["md"])
    unused = [p["slug"] for p in products if not any(p["slug"] in r["products"] for r in recs)]
    if unused:
        print("note: products with no use cases: " + ", ".join(unused))
    if problems:
        print("\n".join(sorted(set(problems))), file=sys.stderr)
        return 1
    kinds = defaultdict(int)
    for r in recs:
        kinds[r["kind"]] += 1
    print("generated " + ", ".join(f"{v} {k}" for k, v in kinds.items()) + f" = {len(recs)} use cases")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
