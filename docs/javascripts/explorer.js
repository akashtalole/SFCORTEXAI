/* Use-case explorer: product-wise and faceted filtering over the generated catalog. */
(function () {
  function init() {
    var root = document.getElementById("uc-explorer");
    var dataEl = document.getElementById("uc-data");
    if (!root || !dataEl || root.dataset.ready) return;
    root.dataset.ready = "1";
    var data = JSON.parse(dataEl.textContent);
    var recs = data.records;
    var pname = {};
    data.products.forEach(function (p) { pname[p.slug] = p.name; });

    var state = { product: [], kind: "", domain: "", pattern: "", autonomy: "", q: "", match: "any" };
    readHash();

    function el(tag, attrs, children) {
      var e = document.createElement(tag);
      Object.keys(attrs || {}).forEach(function (k) {
        if (k === "text") e.textContent = attrs[k];
        else if (k === "html") e.innerHTML = attrs[k];
        else e.setAttribute(k, attrs[k]);
      });
      (children || []).forEach(function (c) { if (c) e.appendChild(c); });
      return e;
    }
    function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }).sort(); }
    function count(slug) { return recs.filter(function (r) { return r.products.indexOf(slug) >= 0; }).length; }

    // ---- controls
    var search = el("input", { type: "search", placeholder: "Search titles, domains, summaries…", class: "uc-search", "aria-label": "Search use cases" });
    search.value = state.q;
    function select(name, label, options) {
      var s = el("select", { "aria-label": label, "data-key": name });
      s.appendChild(el("option", { value: "", text: label + ": all" }));
      options.forEach(function (o) {
        var opt = el("option", { value: o[0], text: o[1] });
        if (state[name] === o[0]) opt.selected = true;
        s.appendChild(opt);
      });
      s.addEventListener("change", function () { state[name] = s.value; update(); });
      return s;
    }
    var kinds = uniq(recs.map(function (r) { return r.kind; }));
    var domains = uniq(recs.map(function (r) { return r.domain; }));
    var selects = el("div", { class: "uc-selects" }, [
      select("kind", "Type", kinds.map(function (k) { return [k, k]; })),
      select("domain", "Domain", domains.map(function (d) { return [d, d]; })),
      select("pattern", "Pattern", Object.keys(data.patterns).map(function (k) { return [k, data.patterns[k]]; })),
      select("autonomy", "Autonomy", Object.keys(data.autonomy).map(function (k) { return [k, data.autonomy[k]]; })),
    ]);
    var matchToggle = el("select", { "aria-label": "Product match mode" });
    [["any", "Match ANY selected product"], ["all", "Match ALL selected products"]].forEach(function (o) {
      var opt = el("option", { value: o[0], text: o[1] });
      if (state.match === o[0]) opt.selected = true;
      matchToggle.appendChild(opt);
    });
    matchToggle.addEventListener("change", function () { state.match = matchToggle.value; update(); });
    selects.appendChild(matchToggle);

    var chipsWrap = el("div", { class: "uc-chips" });
    Object.keys(data.groups).forEach(function (g) {
      var row = el("div", { class: "uc-chip-row" }, [el("span", { class: "uc-chip-group", text: data.groups[g] })]);
      data.products.filter(function (p) { return p.group === g; }).forEach(function (p) {
        var b = el("button", { type: "button", class: "uc-chip", "data-slug": p.slug, "aria-pressed": "false" });
        b.textContent = p.name + " ";
        b.appendChild(el("span", { class: "uc-count", text: String(count(p.slug)) }));
        b.addEventListener("click", function () {
          var i = state.product.indexOf(p.slug);
          if (i >= 0) state.product.splice(i, 1); else state.product.push(p.slug);
          update();
        });
        row.appendChild(b);
      });
      chipsWrap.appendChild(row);
    });
    var reset = el("button", { type: "button", class: "md-button uc-reset", text: "Reset filters" });
    reset.addEventListener("click", function () {
      state = { product: [], kind: "", domain: "", pattern: "", autonomy: "", q: "", match: "any" };
      search.value = "";
      root.querySelectorAll("select").forEach(function (s) { s.selectedIndex = 0; });
      update();
    });
    var summary = el("div", { class: "uc-summary", "aria-live": "polite" });
    var grid = el("div", { class: "uc-grid" });
    var timer;
    search.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = search.value.trim(); update(); }, 150);
    });
    root.appendChild(el("div", { class: "uc-controls" }, [search, selects, chipsWrap, reset]));
    root.appendChild(summary);
    root.appendChild(grid);

    // ---- filtering
    function matches(r) {
      if (state.kind && r.kind !== state.kind) return false;
      if (state.domain && r.domain !== state.domain) return false;
      if (state.pattern && r.patterns.indexOf(state.pattern) < 0) return false;
      if (state.autonomy && r.autonomy !== state.autonomy) return false;
      if (state.product.length) {
        var hit = state.product.map(function (s) { return r.products.indexOf(s) >= 0; });
        if (state.match === "all" ? hit.indexOf(false) >= 0 : hit.indexOf(true) < 0) return false;
      }
      if (state.q) {
        var hay = (r.title + " " + r.domain + " " + r.summary + " " + r.extra + " " +
          r.products.map(function (s) { return pname[s]; }).join(" ")).toLowerCase();
        var words = state.q.toLowerCase().split(/\s+/);
        for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) < 0) return false;
      }
      return true;
    }
    function card(r) {
      var tags = el("div", { class: "uc-tags" });
      r.products.forEach(function (s) {
        var t = el("button", { type: "button", class: "uc-tag" + (state.product.indexOf(s) >= 0 ? " on" : ""), text: pname[s], title: "Filter by " + pname[s] });
        t.addEventListener("click", function () {
          if (state.product.indexOf(s) < 0) state.product.push(s);
          update();
        });
        tags.appendChild(t);
      });
      var meta = r.kind + " · " + r.domain + (r.autonomy ? " · " + data.autonomy[r.autonomy] : "");
      return el("article", { class: "uc-card kind-" + r.kind.toLowerCase() }, [
        el("div", { class: "uc-meta", text: meta }),
        el("a", { class: "uc-title", href: r.url, text: r.title }),
        el("p", { class: "uc-desc", text: r.summary }),
        r.extra ? el("p", { class: "uc-extra", text: r.extra }) : null,
        tags,
      ]);
    }
    function update() {
      root.querySelectorAll(".uc-chip").forEach(function (b) {
        var on = state.product.indexOf(b.dataset.slug) >= 0;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var shown = recs.filter(matches);
      var byKind = {};
      shown.forEach(function (r) { byKind[r.kind] = (byKind[r.kind] || 0) + 1; });
      summary.textContent = shown.length + " of " + recs.length + " use cases" +
        (shown.length ? " (" + Object.keys(byKind).map(function (k) { return byKind[k] + " " + k; }).join(", ") + ")" : "") +
        (state.product.length ? " · products: " + state.product.map(function (s) { return pname[s]; }).join(state.match === "all" ? " AND " : " OR ") : "");
      grid.innerHTML = "";
      if (!shown.length) grid.appendChild(el("p", { text: "No use cases match these filters." }));
      shown.forEach(function (r) { grid.appendChild(card(r)); });
      writeHash();
    }
    function writeHash() {
      var parts = [];
      if (state.product.length) parts.push("product=" + state.product.join(","));
      ["kind", "domain", "pattern", "autonomy", "q"].forEach(function (k) {
        if (state[k]) parts.push(k + "=" + encodeURIComponent(state[k]));
      });
      if (state.match !== "any") parts.push("match=" + state.match);
      var h = parts.length ? "#" + parts.join("&") : "";
      if (location.hash !== h) history.replaceState(null, "", location.pathname + location.search + h);
    }
    function readHash() {
      location.hash.replace(/^#/, "").split("&").forEach(function (kv) {
        var i = kv.indexOf("=");
        if (i < 0) return;
        var k = kv.slice(0, i), v = decodeURIComponent(kv.slice(i + 1));
        if (k === "product") state.product = v.split(",").filter(function (s) { return s; });
        else if (k in state) state[k] = v;
      });
    }
    update();
  }
  if (typeof document$ !== "undefined") document$.subscribe(init);
  else if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
