/* Snowflake AI reference-architecture board.
 * Renders one board (industry or business function) as SVG from window.SF_BOARDS.
 * All view options live in the URL so every view can be shared. */
(function () {
  "use strict";
  var DATA = window.SF_BOARDS;
  if (!DATA) { document.getElementById("stage").textContent = "boards.js missing"; return; }

  var DEFAULTS = { board: DATA.boards[0].slug, uc: "", cloud: "aws", view: "simplified", display: "branded",
                   shape: "lanes", theme: "light", palette: "snow", flow: "on", dock: "overlay", zoom: "fit" };
  var ENUMS = { cloud: ["aws", "azure", "gcp"], view: ["simplified", "detailed"], display: ["branded", "categorized"],
                shape: ["lanes", "stack", "z"], theme: ["light", "dark"], palette: ["snow", "contrast", "mono"],
                flow: ["on", "off"], dock: ["overlay", "docked"] };
  var state = readState();

  var CLOUDS = {
    aws:   { name: "AWS", storage: "Amazon S3", stream: "Amazon Kinesis / MSK", idp: "Okta / IAM Identity Center",
             net: "AWS PrivateLink", bi: "Amazon QuickSight / Tableau", collab: "Slack · Amazon Q", apps: "AWS Lambda / ECS" },
    azure: { name: "Azure", storage: "ADLS Gen2 / Blob Storage", stream: "Azure Event Hubs", idp: "Microsoft Entra ID",
             net: "Azure Private Link", bi: "Power BI", collab: "Microsoft Teams · M365 Copilot", apps: "Azure Functions / AKS" },
    gcp:   { name: "Google Cloud", storage: "Google Cloud Storage", stream: "Pub/Sub", idp: "Google Cloud Identity",
             net: "Private Service Connect", bi: "Looker", collab: "Google Workspace · Gemini", apps: "Cloud Run" }
  };
  var LANES = [
    { key: "sources", id: "SRC", name: "Sources", step: "1", group: "src" },
    { key: "cloud",   id: "CLD", name: "Cloud integrations", step: "☁", group: "cloud" },
    { key: "ingest",  id: "ING", name: "Ingest", step: "2", group: "data" },
    { key: "store",   id: "STO", name: "Store & transform", step: "3", group: "data", platform: true },
    { key: "ai",      id: "AI",  name: "Cortex AI & ML", step: "4", group: "ai", platform: true },
    { key: "serve",   id: "SRV", name: "Serve", step: "5", group: "serve" },
    { key: "consume", id: "CON", name: "Consume", step: "6", group: "con" }
  ];
  var TOUR = [
    ["", "This board shows how AI use cases for this domain run on one shared Snowflake platform. Use ‹ › to step through the lanes, or click any box for details."],
    ["SRC", "① <b>Sources</b>: the operational systems, documents, media and third-party data the use cases need."],
    ["CLD", "☁ <b>Cloud integrations</b>: the storage, streaming, identity and networking services on your cloud. Switch AWS, Azure or GCP in the toolbar."],
    ["ING", "② <b>Ingest</b>: Openflow connectors and CDC, Snowpipe Streaming, stages and Marketplace shares land the data in Snowflake."],
    ["STO", "③ <b>Store & transform</b>: tables, Dynamic Tables, dbt and Iceberg move data from raw to curated to semantic, inside the governance boundary."],
    ["AI", "④ <b>Cortex AI & ML</b>: AI Functions, Cortex Search, Cortex Analyst with semantic views, Snowflake ML and Cortex Agents do the reasoning."],
    ["GOV", "Governance runs across all lanes: Horizon RBAC and policies, AI Gateway, guardrails and AI observability."],
    ["SRV", "⑤ <b>Serve</b>: CoWork, Streamlit apps, the Agents REST API, MCP and Native Apps deliver results where people work."],
    ["CON", "⑥ <b>Consume</b>: the people and systems that act on the outcomes. Pick a use case in the toolbar to trace its path."]
  ];

  // ---------- palettes ----------
  function palette() {
    var dark = state.theme === "dark";
    var p = dark
      ? { bg: "#0d1520", ink: "#e6edf3", muted: "#9aabbd", lane: "#15202c", laneS: "#2a3a4c", tile: "#1b2836", tileS: "#30445a",
          plat: "#0e2a3b", platS: "#29b5e8", platInk: "#7fd3f5", arrow: "#6b8299", hl: "#ffab40", card: "#1b2836",
          g: { src: "#94a3b8", cloud: "#a3b1c2", data: "#2dd4bf", ai: "#60a5fa", agents: "#a78bfa", serve: "#fb923c", con: "#f472b6", govern: "#facc15" } }
      : { bg: "#f6f8fb", ink: "#14212e", muted: "#5d6d7e", lane: "#ffffff", laneS: "#d5dde6", tile: "#ffffff", tileS: "#cfd8e3",
          plat: "#eaf6fc", platS: "#29b5e8", platInk: "#0b5d82", arrow: "#7d8fa3", hl: "#e65100", card: "#ffffff",
          g: { src: "#64748b", cloud: "#475569", data: "#0f9d8a", ai: "#2563eb", agents: "#7c3aed", serve: "#ea7a0c", con: "#db2777", govern: "#b7791f" } };
    p.sw = 1;
    if (state.palette === "contrast") {
      p.tileS = p.ink; p.laneS = p.ink; p.sw = 1.6; p.arrow = p.ink;
      p.g = dark ? { src: "#ffffff", cloud: "#e0e0e0", data: "#00e5c0", ai: "#82b1ff", agents: "#d0a8ff", serve: "#ffb74d", con: "#ff80ab", govern: "#ffea00" }
                 : { src: "#000000", cloud: "#263238", data: "#00695c", ai: "#0d47a1", agents: "#4a148c", serve: "#bf360c", con: "#880e4f", govern: "#7a5c00" };
    } else if (state.palette === "mono") {
      var m = dark ? "#8fa3b8" : "#5f6f80";
      p.g = { src: m, cloud: m, data: m, ai: "#29b5e8", agents: "#29b5e8", serve: m, con: m, govern: m };
    }
    return p;
  }

  // ---------- helpers ----------
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function readState() {
    var q = new URLSearchParams(location.search), s = {};
    Object.keys(DEFAULTS).forEach(function (k) { s[k] = q.get(k) || DEFAULTS[k]; });
    if (q.get("industry")) s.board = q.get("industry");
    if (!DATA.boards.some(function (b) { return b.slug === s.board; })) s.board = DEFAULTS.board;
    Object.keys(ENUMS).forEach(function (k) { if (ENUMS[k].indexOf(s[k]) < 0) s[k] = DEFAULTS[k]; });
    return s;
  }
  function writeState() {
    var q = new URLSearchParams();
    Object.keys(DEFAULTS).forEach(function (k) { if (state[k] && state[k] !== DEFAULTS[k] || k === "board") q.set(k, state[k]); });
    history.replaceState(null, "", "?" + q.toString());
  }
  function board() { return DATA.boards.filter(function (b) { return b.slug === state.board; })[0]; }
  function ucById(id) { return board().ucs.filter(function (u) { return u.id === id; })[0]; }
  function wrap(text, maxChars, maxLines) {
    var words = String(text).split(/\s+/), lines = [], cur = "";
    words.forEach(function (w) {
      if ((cur + " " + w).trim().length > maxChars && cur) { lines.push(cur); cur = w; } else { cur = (cur + " " + w).trim(); }
    });
    if (cur) lines.push(cur);
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] = lines[maxLines - 1].replace(/.{0,2}$/, "") + "…"; }
    return lines.map(function (l) { return l.length > maxChars + 2 ? l.slice(0, maxChars) + "…" : l; });
  }
  function split(t) { var i = t.indexOf(" - "); return i < 0 ? [t.trim(), ""] : [t.slice(0, i).trim(), t.slice(i + 3).trim()]; }

  // ---------- model: tiles per lane ----------
  function buildModel() {
    var b = board(), cloud = CLOUDS[state.cloud], P = DATA.products, simplified = state.view === "simplified";
    var lanes = {};
    LANES.forEach(function (l) { lanes[l.key] = { lane: l, map: {}, tiles: [] }; });
    function add(laneKey, key, tile, ucId, text) {
      var L = lanes[laneKey], t = L.map[key];
      if (!t) { t = L.map[key] = tile; t.ucs = []; t.items = []; L.tiles.push(t); }
      if (ucId && t.ucs.indexOf(ucId) < 0) t.ucs.push(ucId);
      if (text && t.items.indexOf(text) < 0) t.items.push(text);
    }
    b.ucs.forEach(function (u) {
      ["sources", "ingest", "store", "ai", "serve", "consume"].forEach(function (k) {
        (u.lanes[k] || []).forEach(function (it) {
          var parts = split(it.t), base = parts[0], suffix = parts[1], p = it.p ? P[it.p] : null;
          var isStage = /^stage\b/i.test(base) && k === "ingest";
          var key = simplified ? (p ? "p:" + it.p : "b:" + base.toLowerCase()) : "t:" + it.t.toLowerCase();
          var label;
          if (simplified) label = p ? (state.display === "branded" ? p.name : p.cat) : base;
          else label = p && state.display === "categorized" ? p.cat + (suffix ? " · " + suffix : "") : it.t;
          if (isStage) label = (simplified ? "Stage" : label) + " · " + cloud.storage;
          var group = p ? p.group : (LANES.filter(function (l) { return l.key === k; })[0].group);
          add(k, key, { label: label, product: it.p, group: group, sub: simplified && p ? (state.display === "branded" ? p.cat : p.name) : "" }, u.id, it.t);
        });
      });
    });
    // cloud integrations (derived)
    var all = b.ucs.map(function (u) { return u.id; });
    function uses(re) { return b.ucs.filter(function (u) { return re.test(JSON.stringify(u.lanes)); }).map(function (u) { return u.id; }); }
    [["Object storage", cloud.storage, uses(/stage|s3|blob|files|pdf|image|audio|document/i)],
     ["Event streaming", cloud.stream, uses(/stream|event|telemetry|iot|sensor|real-time|click/i)],
     ["Identity (SSO / OAuth)", cloud.idp, all],
     ["Private networking", cloud.net, all],
     ["BI & analytics", cloud.bi, uses(/bi\b|dashboard|power bi|tableau|looker|excel/i)],
     ["Collaboration & copilots", cloud.collab, uses(/teams|slack|mcp|copilot|cowork/i)],
     ["App runtime", cloud.apps, uses(/rest api|app\b|portal|backend/i)]
    ].forEach(function (c) {
      if (!c[2].length) return;
      var label = state.display === "branded" ? c[1] : c[0];
      lanes.cloud.tiles.push({ label: label, sub: state.display === "branded" ? c[0] : c[1], group: "cloud", ucs: c[2], items: [], cloud: true });
    });
    // governance band
    var gov = { tiles: [] }, seen = {};
    function govTile(slug, ucs) {
      var p = P[slug]; if (!p || seen[slug]) return; seen[slug] = 1;
      gov.tiles.push({ label: state.display === "branded" ? p.name : p.cat, sub: state.display === "branded" ? p.cat : p.name, product: slug, group: "govern", ucs: ucs, items: [] });
    }
    govTile("horizon", all);
    ["ai-gateway", "guardrails", "ai-observability", "mcp-gateway"].forEach(function (s) {
      var ucs = b.ucs.filter(function (u) { return u.products.indexOf(s) >= 0; }).map(function (u) { return u.id; });
      govTile(s, ucs.length ? ucs : all);
    });
    var sel = state.uc, CAP = 9;
    LANES.forEach(function (l) {
      if (l.key === "cloud") return;
      var ts = lanes[l.key].tiles;
      ts.sort(function (a, b2) {
        var sa = sel && a.ucs.indexOf(sel) >= 0 ? 1 : 0, sb = sel && b2.ucs.indexOf(sel) >= 0 ? 1 : 0;
        return sb - sa || b2.ucs.length - a.ucs.length || a.label.localeCompare(b2.label);
      });
      if (simplified && ts.length > CAP) {
        var keep = ts.slice(0, CAP - 1), rest = ts.slice(CAP - 1), ucs = [];
        rest.forEach(function (t) { t.ucs.forEach(function (u) { if (ucs.indexOf(u) < 0) ucs.push(u); }); });
        keep.push({ label: "+" + rest.length + " more " + l.name.toLowerCase(), sub: "Detailed view shows all", group: l.group,
                    ucs: ucs, items: [], more: rest });
        lanes[l.key].tiles = keep;
      }
    });
    return { lanes: lanes, gov: gov };
  }

  // ---------- layout + render ----------
  var lastGeom = null;
  function render() {
    var b = board(), pal = palette(), model = buildModel(), detailed = state.view === "detailed";
    document.documentElement.setAttribute("data-theme", state.theme);
    document.body.classList.toggle("docked", state.dock === "docked");
    document.getElementById("board-title").textContent = b.name + " · AI reference architecture on " + CLOUDS[state.cloud].name;
    document.getElementById("board-intro").textContent = b.intro + " " + b.ucs.length + " use cases.";

    var M = 24, TW = detailed ? 214 : 176, LINES = detailed ? 3 : 2, TH = 14 + LINES * 13, TG = 8, HDR = 34, PAD = 10, CG = 48;
    var maxChars = Math.floor((TW - 22) / 6.3);
    var sel = state.uc;
    var out = [], geom = { lanes: {}, tiles: [] };

    function tileSvg(t, x, y, w, laneKey) {
      var active = !sel || t.ucs.indexOf(sel) >= 0;
      var color = pal.g[t.group] || pal.g.data;
      var lines = wrap(t.label, maxChars, t.sub && !detailed ? 1 : LINES);
      var id = "t" + geom.tiles.length;
      geom.tiles.push({ id: id, x: x, y: y, w: w, h: TH, lane: laneKey, t: t, active: active });
      var s = '<g data-kind="tile" data-id="' + id + '" tabindex="0" role="button" aria-label="' + esc(t.label) + '" opacity="' + (active ? 1 : 0.22) + '">';
      s += '<rect class="box" x="' + x + '" y="' + y + '" width="' + w + '" height="' + TH + '" rx="7" fill="' + pal.tile + '" stroke="' + (sel && active ? pal.hl : pal.tileS) + '" stroke-width="' + (sel && active ? 2 : pal.sw) + '"/>';
      s += '<rect x="' + x + '" y="' + y + '" width="5" height="' + TH + '" rx="2" fill="' + color + '"/>';
      var ty = y + (TH - (lines.length + (t.sub && !detailed ? 1 : 0)) * 13) / 2 + 10;
      lines.forEach(function (l, i) { s += '<text x="' + (x + 13) + '" y="' + (ty + i * 13) + '" font-size="11.5" font-weight="600" fill="' + pal.ink + '">' + esc(l) + "</text>"; });
      if (t.sub && !detailed) s += '<text x="' + (x + 13) + '" y="' + (ty + lines.length * 13) + '" font-size="10" fill="' + pal.muted + '">' + esc(wrap(t.sub, maxChars + 4, 1)[0]) + "</text>";
      if (t.ucs.length > 1 && !t.cloud && !t.more) {
        s += '<circle cx="' + (x + w - 11) + '" cy="' + (y + 11) + '" r="8" fill="' + color + '"/><text x="' + (x + w - 11) + '" y="' + (y + 14.5) + '" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff">' + t.ucs.length + "</text>";
      }
      return s + "</g>";
    }
    function laneBox(l, x, y, w, h, inPlatform) {
      geom.lanes[l.id] = { x: x, y: y, w: w, h: h };
      var color = pal.g[l.group];
      var s = '<g data-lane="' + l.id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (inPlatform ? pal.lane : pal.lane) + '" stroke="' + pal.laneS + '" stroke-width="' + pal.sw + '"/>';
      s += '<circle cx="' + (x + 18) + '" cy="' + (y + 17) + '" r="10" fill="' + color + '"/><text x="' + (x + 18) + '" y="' + (y + 21) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">' + l.step + "</text>";
      s += '<text x="' + (x + 34) + '" y="' + (y + 21.5) + '" font-size="12.5" font-weight="700" fill="' + pal.ink + '">' + esc(l.name) + "</text></g>";
      return s;
    }
    function colHeight(n) { return HDR + PAD + Math.max(n, 1) * (TH + TG); }
    var laneOf = {}; LANES.forEach(function (l) { laneOf[l.id] = l; });
    function tilesOf(id) { var l = laneOf[id]; return model.lanes[l.key].tiles; }

    // use-case strip
    var W, H, y0, body = [];
    var UCW = 236, UCH = 50, UCG = 10;
    function ucStrip(width) {
      var cols = Math.max(1, Math.floor((width - 2 * M + UCG) / (UCW + UCG))), s = "";
      var w = Math.floor((width - 2 * M - (cols - 1) * UCG) / cols);
      s += '<text x="' + M + '" y="' + (M + 4) + '" font-size="12" font-weight="700" fill="' + pal.muted + '" letter-spacing=".06em">USE CASES · click to trace a path</text>';
      b.ucs.forEach(function (u, i) {
        var cx = M + (i % cols) * (w + UCG), cy = M + 14 + Math.floor(i / cols) * (UCH + UCG);
        var on = sel === u.id, dim = sel && !on;
        var lines = wrap(u.title, Math.floor((w - 70) / 6.3), 2);
        s += '<g data-kind="uc" data-uc="' + esc(u.id) + '" tabindex="0" role="button" aria-label="Use case: ' + esc(u.title) + '" opacity="' + (dim ? 0.45 : 1) + '">';
        s += '<rect class="box" x="' + cx + '" y="' + cy + '" width="' + w + '" height="' + UCH + '" rx="9" fill="' + (on ? pal.hl : pal.card) + '" stroke="' + (on ? pal.hl : pal.laneS) + '" stroke-width="' + pal.sw + '"/>';
        lines.forEach(function (l, j) { s += '<text x="' + (cx + 12) + '" y="' + (cy + 21 + j * 14 - (lines.length === 1 ? -6 : 0)) + '" font-size="12" font-weight="600" fill="' + (on ? "#fff" : pal.ink) + '">' + esc(l) + "</text>"; });
        s += '<rect x="' + (cx + w - 46) + '" y="' + (cy + 15) + '" width="36" height="20" rx="10" fill="' + (on ? "rgba(255,255,255,.25)" : pal.plat) + '"/><text x="' + (cx + w - 28) + '" y="' + (cy + 29) + '" font-size="11" font-weight="700" text-anchor="middle" fill="' + (on ? "#fff" : pal.platInk) + '">' + esc(u.autonomy) + "</text></g>";
      });
      return { svg: s, h: 14 + Math.ceil(b.ucs.length / cols) * (UCH + UCG) + 16 };
    }

    if (state.shape === "stack") {
      W = 1240; var strip = ucStrip(W); out.push(strip.svg); y0 = M + strip.h;
      var LBL = 170, inner = W - 2 * M, perRow = function (w) { return Math.max(1, Math.floor((w - LBL - PAD + TG) / (TW + TG))); };
      var y = y0;
      LANES.forEach(function (l, idx) {
        var plat = l.platform, x = M + (plat ? 16 : 0), w = inner - (plat ? 32 : 0);
        if (l.id === "STO") { // platform header
          geom.platTop = y; y += 40;
        }
        var ts = tilesOf(l.id), n = perRow(w), rows = Math.max(1, Math.ceil(ts.length / n));
        var h = Math.max(46, rows * (TH + TG) + PAD * 2 - TG);
        body.push(laneBox(l, x, y, w, h, plat));
        ts.forEach(function (t, i) { body.push(tileSvg(t, x + LBL + (i % n) * (TW + TG), y + PAD + Math.floor(i / n) * (TH + TG), TW, l.id)); });
        y += h + (l.id === "AI" ? 14 : 40);
        if (l.id === "AI") {
          var gts = model.gov.tiles, gn = perRow(w), grow = Math.ceil(gts.length / gn), gh = grow * (TH + TG) + PAD * 2 - TG;
          geom.gov = { x: x, y: y, w: w, h: gh };
          body.push(govBox(x, y, w, gh));
          gts.forEach(function (t, i) { body.push(tileSvg(t, x + LBL + (i % gn) * (TW + TG), y + PAD + Math.floor(i / gn) * (TH + TG), TW, "GOV")); });
          y += gh + 16; geom.plat = { x: M, y: geom.platTop, w: inner, h: y - geom.platTop }; y += 40;
        }
      });
      H = y - 40 + M;
    } else {
      var lw = TW + 2 * PAD, z = state.shape === "z";
      var outside = ["SRC", "CLD", "ING", "SRV", "CON"], pl = ["STO", "AI"];
      var hOut = Math.max.apply(null, (z ? ["SRC", "CLD", "ING"] : outside).map(function (id) { return colHeight(tilesOf(id).length); }));
      var hPl = Math.max.apply(null, pl.map(function (id) { return colHeight(tilesOf(id).length); }));
      var govN = model.gov.tiles.length, govW = 2 * lw + CG, perGov = Math.max(1, Math.floor((govW - 2 * PAD + TG) / (TW + TG)));
      var govH = HDR + PAD + Math.ceil(govN / perGov) * (TH + TG);
      var platW = 2 * lw + CG + 32;
      var rowW = z ? Math.max(3 * lw + 2 * CG, platW + CG + 2 * lw + CG) : 5 * lw + 6 * CG + platW;
      W = rowW + 2 * M; var strip2 = ucStrip(W); out.push(strip2.svg); y0 = M + strip2.h;
      var x = M, yTop = y0 + 40;
      var place = function (id, px, py, h) {
        var l = laneOf[id]; body.push(laneBox(l, px, py, lw, h, l.platform));
        tilesOf(id).forEach(function (t, i) { body.push(tileSvg(t, px + PAD, py + HDR + i * (TH + TG), TW, id)); });
      };
      var platY, platX, hMain;
      if (!z) {
        hMain = Math.max(hOut, hPl);
        ["SRC", "CLD", "ING"].forEach(function (id) { place(id, x, yTop, hMain); x += lw + CG; });
        platX = x; platY = y0;
        place("STO", platX + 16, yTop, hMain); place("AI", platX + 16 + lw + CG, yTop, hMain);
        geom.gov = { x: platX + 16, y: yTop + hMain + 16, w: govW, h: govH };
        geom.plat = { x: platX, y: platY, w: platW, h: (yTop - platY) + hMain + 16 + govH + 16 };
        x = platX + platW + CG;
        ["SRV", "CON"].forEach(function (id) { place(id, x, yTop, hMain); x += lw + CG; });
        H = geom.plat.y + geom.plat.h + M;
      } else {
        var row1 = hOut;
        ["SRC", "CLD", "ING"].forEach(function (id) { place(id, x, yTop, row1); x += lw + CG; });
        platX = M; platY = yTop + row1 + 50; var yP = platY + 40;
        var hRow2 = Math.max(hPl, colHeight(tilesOf("SRV").length), colHeight(tilesOf("CON").length));
        place("STO", platX + 16, yP, hRow2); place("AI", platX + 16 + lw + CG, yP, hRow2);
        geom.gov = { x: platX + 16, y: yP + hRow2 + 16, w: govW, h: govH };
        geom.plat = { x: platX, y: platY, w: platW, h: 40 + hRow2 + 16 + govH + 16 };
        x = platX + platW + CG;
        ["SRV", "CON"].forEach(function (id) { place(id, x, yP, hRow2); x += lw + CG; });
        H = geom.plat.y + geom.plat.h + M;
      }
      body.push(govBox(geom.gov.x, geom.gov.y, geom.gov.w, geom.gov.h));
      model.gov.tiles.forEach(function (t, i) {
        body.push(tileSvg(t, geom.gov.x + PAD + (i % perGov) * (TW + TG), geom.gov.y + HDR + Math.floor(i / perGov) * (TH + TG), TW, "GOV"));
      });
    }
    function govBox(x, y, w, h) {
      geom.lanes.GOV = { x: x, y: y, w: w, h: h };
      return '<g data-lane="GOV"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + pal.g.govern + '" stroke-dasharray="6 4" stroke-width="1.5"/>' +
        '<text x="' + (x + 12) + '" y="' + (y + 21) + '" font-size="12" font-weight="700" fill="' + pal.g.govern + '">🛡 Horizon governance &amp; AI control plane (all lanes)</text></g>';
    }

    // platform panel (drawn first, beneath lanes)
    var pg = geom.plat;
    var plat = '<g><rect x="' + pg.x + '" y="' + pg.y + '" width="' + pg.w + '" height="' + pg.h + '" rx="16" fill="' + pal.plat + '" stroke="' + pal.platS + '" stroke-width="2"/>' +
      '<text x="' + (pg.x + 18) + '" y="' + (pg.y + 26) + '" font-size="14" font-weight="800" fill="' + pal.platInk + '">❄ Snowflake AI Data Cloud · ' + esc(CLOUDS[state.cloud].name) + "</text></g>";

    // arrows between lanes
    var order = ["SRC", "CLD", "ING", "STO", "AI", "SRV", "CON"], arrows = "";
    var flowCls = state.flow === "on" ? ' class="flow"' : "";
    for (var i = 0; i < order.length - 1; i++) {
      var a = geom.lanes[order[i]], c = geom.lanes[order[i + 1]], d;
      if (c.x >= a.x + a.w - 1 && c.y < a.y + a.h && c.y + c.h > a.y) {
        var yy = Math.max(a.y, c.y) + 17;
        d = "M" + (a.x + a.w + 3) + "," + yy + " L" + (c.x - 6) + "," + yy;
      } else {
        var x1 = a.x + a.w / 2, y1 = a.y + a.h + 3, x2 = c.x + Math.min(c.w / 2, 120), y2 = c.y - 6;
        if (order[i + 1] === "STO" && geom.plat && geom.plat.y < c.y) { x2 = geom.plat.x + geom.plat.w / 2; y2 = geom.plat.y - 6; }
        d = "M" + x1 + "," + y1 + " C" + x1 + "," + (y1 + 40) + " " + x2 + "," + (y2 - 40) + " " + x2 + "," + y2;
      }
      arrows += '<path' + flowCls + ' d="' + d + '" fill="none" stroke="' + pal.arrow + '" stroke-width="2.5" stroke-dasharray="' + (state.flow === "on" ? "7 6" : "0") + '" marker-end="url(#ah)"/>';
    }

    // selected use-case path
    var path = "";
    if (sel) {
      var chain = ["SRC", "ING", "STO", "AI", "SRV", "CON"];
      for (var k = 0; k < chain.length - 1; k++) {
        var A = geom.tiles.filter(function (g) { return g.lane === chain[k] && g.active; });
        var B = geom.tiles.filter(function (g) { return g.lane === chain[k + 1] && g.active; });
        var pairs = [];
        if (A.length * B.length <= 9) A.forEach(function (p) { B.forEach(function (q) { pairs.push([p, q]); }); });
        else { A.forEach(function (p) { pairs.push([p, B[0]]); }); B.slice(1).forEach(function (q) { pairs.push([A[0], q]); }); }
        pairs.forEach(function (pq) {
          var p = pq[0], q = pq[1]; if (!p || !q) return; var dd;
          if (q.x > p.x + p.w) {
            var sx = p.x + p.w, sy = p.y + p.h / 2, ex = q.x, ey = q.y + q.h / 2, mx = (sx + ex) / 2;
            dd = "M" + sx + "," + sy + " C" + mx + "," + sy + " " + mx + "," + ey + " " + ex + "," + ey;
          } else {
            var sx2 = p.x + p.w / 2, sy2 = p.y + p.h, ex2 = q.x + q.w / 2, ey2 = q.y, my = (sy2 + ey2) / 2;
            dd = "M" + sx2 + "," + sy2 + " C" + sx2 + "," + my + " " + ex2 + "," + my + " " + ex2 + "," + ey2;
          }
          path += '<path' + flowCls + ' d="' + dd + '" fill="none" stroke="' + pal.hl + '" stroke-width="2" stroke-dasharray="' + (state.flow === "on" ? "6 5" : "0") + '" opacity=".85"/>';
        });
      }
    }

    // legend
    var legY = H - 6, leg = "", lx = M;
    [["Sources", "src"], ["Cloud", "cloud"], ["Data", "data"], ["AI & ML", "ai"], ["Agents", "agents"], ["Serving", "serve"], ["Consumers", "con"], ["Governance", "govern"]].forEach(function (g) {
      leg += '<rect x="' + lx + '" y="' + (legY - 9) + '" width="10" height="10" rx="2" fill="' + pal.g[g[1]] + '"/><text x="' + (lx + 14) + '" y="' + legY + '" font-size="11" fill="' + pal.muted + '">' + g[0] + "</text>";
      lx += 22 + g[0].length * 6.5;
    });
    leg += '<text x="' + (lx + 10) + '" y="' + legY + '" font-size="11" fill="' + pal.muted + '">● n = used by n use cases · L0–L3 = autonomy level</text>';
    H += 14;

    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" font-family="Inter, Segoe UI, Roboto, Helvetica, Arial, sans-serif" role="img" aria-label="' + esc(b.name) + ' architecture">' +
      "<style>@keyframes sfflow{to{stroke-dashoffset:-26}} .flow{animation:sfflow 1.2s linear infinite} @media (prefers-reduced-motion:reduce){.flow{animation:none}}</style>" +
      '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + pal.arrow + '"/></marker></defs>' +
      '<rect width="100%" height="100%" fill="' + pal.bg + '"/>' + out.join("") + plat + arrows + body.join("") + path + leg + '<g id="focus"></g></svg>';
    var stage = document.getElementById("stage");
    stage.innerHTML = '<div class="zoom"><button class="btn" data-zoom="-">−</button><button class="btn" data-zoom="fit">Fit</button><button class="btn" data-zoom="+">+</button></div>' + svg;
    var el = stage.querySelector("svg");
    applyZoom(el, W);
    lastGeom = { geom: geom, model: model, W: W, H: H, pal: pal };
    syncControls();
    writeState();
  }

  function applyZoom(el, W) {
    if (state.zoom === "fit") { el.style.width = "100%"; return; }
    var z = parseFloat(state.zoom) || 1; el.style.width = Math.round(W * z) + "px";
  }

  // ---------- panel ----------
  function openPanel(html) {
    var p = document.getElementById("panel");
    document.getElementById("panel-body").innerHTML = html; p.hidden = false; p.focus();
  }
  function closePanel() { document.getElementById("panel").hidden = true; }
  function productChip(slug) {
    var p = DATA.products[slug]; if (!p) return "";
    return '<a class="chip dot" style="--c:' + palette().g[p.group] + '" href="' + p.url + '">' + esc(p.name) + "</a>";
  }
  function showTile(g) {
    var t = g.t, p = t.product ? DATA.products[t.product] : null, b = board(), h = "";
    if (t.more) {
      h = '<div class="kicker">' + esc(laneName(g.lane)) + "</div><h2>" + t.more.length + " more components</h2><ul>" +
        t.more.map(function (m) { return "<li>" + esc(m.label) + ' <span class="kicker">· ' + m.ucs.length + " use case" + (m.ucs.length === 1 ? "" : "s") + "</span></li>"; }).join("") +
        '</ul><p><button class="btn" data-view="detailed">Switch to detailed view</button></p>';
      return openPanel(h);
    }
    h += '<div class="kicker">' + esc(laneName(g.lane)) + "</div><h2>" + esc(t.label) + "</h2>";
    if (t.sub) h += '<p class="kicker" style="text-transform:none">' + esc(t.sub) + "</p>";
    if (p) h += "<p>" + esc(p.summary) + '</p><p><a href="' + p.url + '">Product page and all use cases →</a></p>';
    if (t.cloud) h += "<p>Integration point on <b>" + esc(CLOUDS[state.cloud].name) + "</b>. Switch clouds in the toolbar to compare.</p>";
    if (t.items.length && !(t.items.length === 1 && t.items[0] === t.label) && (state.view === "simplified" || state.display === "categorized")) {
      h += "<h3>In this board</h3><ul>" + t.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
    }
    h += "<h3>Used by " + t.ucs.length + " use case" + (t.ucs.length === 1 ? "" : "s") + "</h3><ul>";
    t.ucs.forEach(function (id) { var u = ucById(id); if (u) h += '<li><button class="linkbtn" data-pick="' + esc(id) + '">' + esc(u.title) + "</button></li>"; });
    openPanel(h + "</ul>");
    void b;
  }
  function laneName(id) {
    if (id === "GOV") return "Governance & control plane";
    var l = LANES.filter(function (x) { return x.id === id; })[0]; return l ? l.name : "";
  }
  function showUc(u) {
    var h = '<div class="kicker">' + esc(board().name) + " · use case</div><h2>" + esc(u.title) + "</h2>";
    h += '<p><span class="chip">' + esc(DATA.autonomy[u.autonomy] || u.autonomy) + "</span>" + u.patterns.map(function (p) { return '<span class="chip">' + esc(p) + "</span>"; }).join("") + "</p>";
    h += "<h3>Problem</h3><p>" + esc(u.problem) + "</p><h3>Value</h3><p>" + esc(u.value) + "</p>";
    if (u.kpis.length) h += "<h3>KPIs</h3><ul>" + u.kpis.map(function (k) { return "<li>" + esc(k) + "</li>"; }).join("") + "</ul>";
    h += "<h3>Snowflake products</h3><p>" + u.products.map(productChip).join("") + "</p>";
    if (u.qs.length) h += "<h3>Quickstarts</h3><ul>" + u.qs.map(function (q) { return '<li><a href="' + esc(q.u) + '" target="_blank" rel="noopener">' + esc(q.t) + "</a></li>"; }).join("") + "</ul>";
    h += '<p><a href="' + esc(u.url) + '">Full swim-lane architecture →</a></p>';
    openPanel(h);
  }

  // ---------- controls ----------
  function syncControls() {
    document.querySelectorAll(".seg[data-key]").forEach(function (seg) {
      seg.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.v === state[seg.dataset.key]); b.setAttribute("aria-pressed", b.dataset.v === state[seg.dataset.key]); });
    });
    var sb = document.getElementById("sel-board"); sb.value = state.board;
    var su = document.getElementById("sel-uc");
    su.innerHTML = '<option value="">All use cases</option>' + board().ucs.map(function (u) { return '<option value="' + esc(u.id) + '">' + esc(u.title) + "</option>"; }).join("");
    su.value = state.uc;
  }
  function set(k, v) { state[k] = v; if (k === "board") { state.uc = ""; closePanel(); } render(); }

  function initControls() {
    var sb = document.getElementById("sel-board"), html = "";
    ["Industry", "Function"].forEach(function (kind) {
      html += '<optgroup label="' + (kind === "Industry" ? "Industries" : "Business functions") + '">' +
        DATA.boards.filter(function (b) { return b.kind === kind; }).map(function (b) { return '<option value="' + b.slug + '">' + esc(b.name) + "</option>"; }).join("") + "</optgroup>";
    });
    sb.innerHTML = html;
    sb.addEventListener("change", function () { set("board", sb.value); });
    document.getElementById("sel-uc").addEventListener("change", function (e) { set("uc", e.target.value); if (e.target.value) showUc(ucById(e.target.value)); });
    document.querySelectorAll(".seg[data-key]").forEach(function (seg) {
      seg.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) set(seg.dataset.key, b.dataset.v); });
    });
    function toggleMenu(btnId, menuId) {
      var btn = document.getElementById(btnId), m = document.getElementById(menuId);
      btn.addEventListener("click", function (e) {
        e.stopPropagation(); var open = m.hidden;
        document.querySelectorAll(".menu").forEach(function (x) { x.hidden = true; });
        m.hidden = !open; btn.setAttribute("aria-expanded", open);
      });
      m.addEventListener("click", function (e) { e.stopPropagation(); });
    }
    toggleMenu("btn-options", "options"); toggleMenu("btn-export", "exports");
    document.addEventListener("click", function () { document.querySelectorAll(".menu").forEach(function (x) { x.hidden = true; }); });
    document.getElementById("btn-share").addEventListener("click", function () {
      var url = location.href;
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { toast("Link copied"); }, function () { prompt("Copy this link", url); });
    });
    document.getElementById("panel-close").addEventListener("click", closePanel);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closePanel(); endTour(); document.querySelectorAll(".menu").forEach(function (x) { x.hidden = true; }); }
    });
    document.getElementById("panel").addEventListener("click", function (e) {
      var b = e.target.closest("[data-pick]"); if (b) { set("uc", b.dataset.pick); showUc(ucById(b.dataset.pick)); }
      var v = e.target.closest("[data-view]"); if (v) { closePanel(); set("view", v.dataset.view); }
    });
    var stage = document.getElementById("stage");
    function activate(e) {
      var z = e.target.closest("[data-zoom]");
      if (z) {
        var cur = state.zoom === "fit" ? (stage.clientWidth / lastGeom.W) : parseFloat(state.zoom);
        state.zoom = z.dataset.zoom === "fit" ? "fit" : String(Math.max(0.3, Math.min(2.5, cur * (z.dataset.zoom === "+" ? 1.25 : 0.8))).toFixed(2));
        applyZoom(stage.querySelector("svg"), lastGeom.W); writeState(); return;
      }
      var g = e.target.closest("[data-kind]"); if (!g) return;
      if (g.dataset.kind === "uc") {
        var id = g.dataset.uc;
        if (state.uc === id) { set("uc", ""); closePanel(); } else { set("uc", id); showUc(ucById(id)); }
      } else {
        var t = lastGeom.geom.tiles.filter(function (x) { return x.id === g.dataset.id; })[0]; if (t) showTile(t);
      }
    }
    stage.addEventListener("click", activate);
    stage.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(e); } });
    document.querySelectorAll("[data-export]").forEach(function (b) { b.addEventListener("click", function () { doExport(b.dataset.export); }); });
    document.getElementById("btn-tour").addEventListener("click", function () { document.getElementById("options").hidden = true; startTour(); });
    document.getElementById("tour-next").addEventListener("click", function () { tourStep(tourIdx + 1); });
    document.getElementById("tour-prev").addEventListener("click", function () { tourStep(tourIdx - 1); });
    document.getElementById("tour-end").addEventListener("click", endTour);
  }
  function toast(msg) { var t = document.getElementById("toast"); t.textContent = msg; t.hidden = false; setTimeout(function () { t.hidden = true; }, 1800); }

  // ---------- tour ----------
  var tourIdx = -1;
  function startTour() { tourStep(0); }
  function tourStep(i) {
    if (i < 0 || i >= TOUR.length) return endTour();
    tourIdx = i; document.getElementById("tour").hidden = false;
    document.getElementById("tour-text").innerHTML = "<b>" + (i + 1) + "/" + TOUR.length + "</b> · " + TOUR[i][1];
    var f = document.querySelector("#stage svg #focus"), lane = lastGeom.geom.lanes[TOUR[i][0]];
    f.innerHTML = lane ? '<rect x="' + (lane.x - 5) + '" y="' + (lane.y - 5) + '" width="' + (lane.w + 10) + '" height="' + (lane.h + 10) + '" rx="13" fill="none" stroke="' + lastGeom.pal.hl + '" stroke-width="4"/>' : "";
    if (lane) {
      var svg = document.querySelector("#stage svg"), r = svg.getBoundingClientRect(), s = r.width / lastGeom.W;
      document.getElementById("stage").scrollTo({ left: Math.max(0, lane.x * s - 60), behavior: "smooth" });
      window.scrollTo({ top: window.scrollY + r.top + lane.y * s - 120, behavior: "smooth" });
    }
  }
  function endTour() { tourIdx = -1; document.getElementById("tour").hidden = true; var f = document.querySelector("#stage svg #focus"); if (f) f.innerHTML = ""; }

  // ---------- exports ----------
  function fileBase() { return "snowflake-" + state.board + "-" + state.cloud + "-" + state.view; }
  function download(name, blob) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function svgText() {
    var el = document.querySelector("#stage svg").cloneNode(true);
    el.querySelector("#focus").innerHTML = ""; el.removeAttribute("style");
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(el);
  }
  function doExport(kind) {
    document.getElementById("exports").hidden = true;
    if (kind === "svg") return download(fileBase() + ".svg", new Blob([svgText()], { type: "image/svg+xml" }));
    if (kind === "print") return window.print();
    if (kind === "png") {
      var img = new Image(), W = lastGeom.W, H = lastGeom.H;
      img.onload = function () {
        var c = document.createElement("canvas"); c.width = W * 2; c.height = H * 2;
        var ctx = c.getContext("2d"); ctx.scale(2, 2); ctx.drawImage(img, 0, 0, W, H);
        c.toBlob(function (b) { download(fileBase() + ".png", b); }, "image/png");
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText());
      return;
    }
    var m = lastGeom.model, b = board();
    if (kind === "json") {
      var desc = { board: b.name, kind: b.kind, cloud: CLOUDS[state.cloud].name, view: state.view, display: state.display,
        lanes: LANES.map(function (l) { return { lane: l.name, tiles: m.lanes[l.key].tiles.map(function (t) { return { label: t.label, product: t.product || null, use_cases: t.ucs, items: t.items }; }) }; }),
        governance: m.gov.tiles.map(function (t) { return { label: t.label, product: t.product }; }),
        use_cases: b.ucs.map(function (u) { return { id: u.id, title: u.title, autonomy: u.autonomy, patterns: u.patterns, products: u.products, kpis: u.kpis }; }) };
      return download(fileBase() + ".json", new Blob([JSON.stringify(desc, null, 2)], { type: "application/json" }));
    }
    if (kind === "drawio") {
      var cells = ['<mxCell id="0"/>', '<mxCell id="1" parent="0"/>'], n = 2, G = lastGeom.geom, pal = lastGeom.pal;
      function x(s) { return esc(s).replace(/\n/g, "&#xa;"); }
      function v(label, gm, style) { var id = "c" + (n++); cells.push('<mxCell id="' + id + '" value="' + x(label) + '" style="' + style + '" vertex="1" parent="1"><mxGeometry x="' + Math.round(gm.x) + '" y="' + Math.round(gm.y) + '" width="' + Math.round(gm.w) + '" height="' + Math.round(gm.h) + '" as="geometry"/></mxCell>'); return id; }
      v("Snowflake AI Data Cloud · " + CLOUDS[state.cloud].name, G.plat, "rounded=1;arcSize=4;fillColor=" + pal.plat + ";strokeColor=" + pal.platS + ";verticalAlign=top;align=left;spacingLeft=12;fontStyle=1;");
      var laneIds = {};
      Object.keys(G.lanes).forEach(function (k) { laneIds[k] = v(laneName(k), G.lanes[k], "rounded=1;arcSize=6;fillColor=" + (k === "GOV" ? "none" : pal.lane) + ";strokeColor=" + (k === "GOV" ? pal.g.govern : pal.laneS) + ";verticalAlign=top;align=left;spacingLeft=10;fontStyle=1;" + (k === "GOV" ? "dashed=1;" : "")); });
      G.tiles.forEach(function (t) { v(t.t.label + (t.t.sub ? "\n" + t.t.sub : ""), t, "rounded=1;whiteSpace=wrap;html=0;fillColor=" + pal.tile + ";strokeColor=" + (pal.g[t.t.group] || pal.tileS) + ";strokeWidth=2;align=left;spacingLeft=8;fontSize=11;"); });
      var ord = ["SRC", "CLD", "ING", "STO", "AI", "SRV", "CON"];
      for (var i = 0; i < ord.length - 1; i++) cells.push('<mxCell id="e' + i + '" style="endArrow=block;strokeWidth=2;strokeColor=' + pal.arrow + ';" edge="1" parent="1" source="' + laneIds[ord[i]] + '" target="' + laneIds[ord[i + 1]] + '"><mxGeometry relative="1" as="geometry"/></mxCell>');
      var xml = '<mxfile host="sf-board"><diagram name="' + x(b.name) + '"><mxGraphModel dx="0" dy="0" grid="0" pageWidth="' + Math.round(lastGeom.W) + '" pageHeight="' + Math.round(lastGeom.H) + '"><root>' + cells.join("") + "</root></mxGraphModel></diagram></mxfile>";
      return download(fileBase() + ".drawio", new Blob([xml], { type: "application/xml" }));
    }
  }

  initControls();
  render();
  if (state.uc && ucById(state.uc)) showUc(ucById(state.uc));
})();
