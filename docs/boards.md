---
hide: [toc]
---
# Interactive architecture boards

Interactive, shareable **reference-architecture boards** for every industry and business function. Each board
places a domain's AI use cases on one shared Snowflake platform:
**Sources → Cloud integrations → Ingest → Store & transform → Cortex AI & ML → Serve → Consume**, with Horizon
governance and the AI control plane across all lanes.

<a class="md-button md-button--primary" href="../app/index.html">Open the board gallery</a>
<a class="md-button" href="../app/board.html?board=logistics-transportation&amp;cloud=aws&amp;theme=dark&amp;view=detailed&amp;shape=z">Example: logistics on AWS (dark, detailed, Z-flow)</a>

## What you can do

| Feature | How |
|---|---|
| Trace a use case | Click a use-case card (or pick one in the toolbar). Its path lights up across the lanes |
| Details | Click any box: product summary, the items it covers, which use cases use it, product page link |
| Cloud | AWS, Azure or Google Cloud. Storage, streaming, identity, networking, BI and collaboration services change |
| View | **Simplified** (one box per product) or **Detailed** (every component) |
| Names | **Branded** (Cortex Search) or **Categorized** (Hybrid search / RAG) |
| Shape | **Lanes →**, **Stack ↓** or **Z-flow** |
| Theme & palette | Light or dark; Snow, high-contrast or mono palettes |
| Data flows | Animated or static connectors (respects reduced-motion settings) |
| Guided tour | Options → *Play guided tour* steps through each lane |
| Export | SVG, PNG (2×), draw.io, JSON descriptor, print / PDF |
| Share | Every option is in the URL. *Copy link* shares the exact view |

## URL parameters

| Parameter | Values | Default |
|---|---|---|
| `board` (alias `industry`) | an industry or function slug, e.g. `financial-services`, `finance` | first industry |
| `uc` | a use-case id to highlight, e.g. `aml-alert-triage` | none |
| `cloud` | `aws` · `azure` · `gcp` | `aws` |
| `view` | `simplified` · `detailed` | `simplified` |
| `display` | `branded` · `categorized` | `branded` |
| `shape` | `lanes` · `stack` · `z` | `lanes` |
| `theme` | `light` · `dark` | `light` |
| `palette` | `snow` · `contrast` · `mono` | `snow` |
| `flow` | `on` · `off` | `on` |
| `dock` | `overlay` · `docked` | `overlay` |

Short share links with social-preview metadata exist for every board and cloud, e.g.
`app/share/logistics-transportation_aws.html`.

Boards are generated from the same YAML catalog as the industry and function pages (`data/industries.yml`,
`data/functions.yml`), so adding a use case updates its board automatically.
