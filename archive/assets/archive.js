/* Archive landing page: statistics, search, series filter, pagination. */
(function () {
  "use strict";

  var PAGE_SIZE = 60;
  var state = { q: "", series: "", page: 1 };
  var items = [];
  var series = [];
  var filtered = [];
  var grid, resultCount, chips, pagination, loading;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readState() {
    var p = new URLSearchParams(location.search);
    state.q = p.get("q") || "";
    state.series = p.get("series") || "";
    state.page = Math.max(1, parseInt(p.get("page") || "1", 10) || 1);
  }

  function writeState() {
    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.series) p.set("series", state.series);
    if (state.page > 1) p.set("page", String(state.page));
    var qs = p.toString();
    history.replaceState(null, "", qs ? "?" + qs : location.pathname);
  }

  function normalize(value) {
    return String(value || "").toLowerCase();
  }

  function applyFilter() {
    var q = normalize(state.q).trim();
    filtered = items.filter(function (it) {
      if (state.series && it.series !== state.series) return false;
      if (!q) return true;
      return (
        normalize(it.title).indexOf(q) >= 0 ||
        normalize(it.slug).indexOf(q) >= 0 ||
        normalize(it.collection).indexOf(q) >= 0 ||
        normalize(it.seriesTitle).indexOf(q) >= 0
      );
    });
    var pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (state.page > pages) state.page = pages;
  }

  function renderChips() {
    chips.innerHTML = "";
    var all = document.createElement("button");
    all.type = "button";
    all.className = "chip";
    all.setAttribute("data-series", "");
    all.innerHTML = esc(window.ARCHIVE_I18N.t("allSeries")) +
      '<span class="count">' + items.length + "</span>";
    all.setAttribute("aria-pressed", state.series === "" ? "true" : "false");
    chips.appendChild(all);

    series.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute("data-series", s.code);
      b.innerHTML = esc(s.code) + '<span class="count">' + s.items + "</span>";
      b.setAttribute("aria-pressed", state.series === s.code ? "true" : "false");
      b.title = s.label;
      chips.appendChild(b);
    });
  }

  function card(it) {
    var a = document.createElement("a");
    a.className = "card";
    a.href = "viewer.html?slug=" + encodeURIComponent(it.slug);

    var thumb = document.createElement("div");
    thumb.className = "card__thumb";
    if (it.restricted) {
      thumb.innerHTML = '<div class="placeholder">' + esc(it.slug) + "</div>";
    } else {
      var img = document.createElement("img");
      img.loading = "lazy";
      img.src = "data/thumbs/" + encodeURIComponent(it.slug) + ".webp";
      img.alt = "";
      thumb.appendChild(img);
    }
    var badge = document.createElement("span");
    badge.className = "card__badge";
    badge.textContent = it.series;
    thumb.appendChild(badge);

    var body = document.createElement("div");
    body.className = "card__body";
    var slug = document.createElement("div");
    slug.className = "card__slug";
    slug.textContent = it.slug;
    var title = document.createElement("h3");
    title.className = "card__title";
    title.textContent = it.title;
    var meta = document.createElement("div");
    meta.className = "card__meta";
    meta.textContent = it.pages + " " + window.ARCHIVE_I18N.t("cardPages") +
      (it.restricted ? " · " + window.ARCHIVE_I18N.t("cardRestricted") : "");
    body.appendChild(slug);
    body.appendChild(title);
    body.appendChild(meta);

    a.appendChild(thumb);
    a.appendChild(body);
    return a;
  }

  function renderPagination(totalPages) {
    pagination.innerHTML = "";
    if (totalPages <= 1) return;

    function add(label, page, opts) {
      opts = opts || {};
      var el = document.createElement(opts.span ? "span" : "button");
      el.textContent = label;
      if (!opts.span) {
        el.type = "button";
        el.disabled = !!opts.disabled;
        if (opts.current) el.setAttribute("aria-current", "page");
        el.addEventListener("click", function () {
          if (el.disabled) return;
          state.page = page;
          render();
          writeState();
          window.scrollTo({ top: grid.offsetTop - 120, behavior: "smooth" });
        });
      } else {
        el.className = "ellipsis";
      }
      pagination.appendChild(el);
    }

    add(window.ARCHIVE_I18N.t("pagPrev"), state.page - 1, { disabled: state.page <= 1 });
    var pages = [];
    var addPage = function (n) { pages.push(n); };
    if (totalPages <= 9) {
      for (var i = 1; i <= totalPages; i++) addPage(i);
    } else {
      addPage(1);
      var start = Math.max(2, state.page - 2);
      var end = Math.min(totalPages - 1, state.page + 2);
      if (start > 2) pages.push("…");
      for (var j = start; j <= end; j++) addPage(j);
      if (end < totalPages - 1) pages.push("…");
      addPage(totalPages);
    }
    pages.forEach(function (p) {
      if (p === "…") add("…", 0, { span: true });
      else add(String(p), p, { current: p === state.page });
    });
    add(window.ARCHIVE_I18N.t("pagNext"), state.page + 1, { disabled: state.page >= totalPages });
  }

  function render() {
    renderChips();
    grid.innerHTML = "";
    var start = (state.page - 1) * PAGE_SIZE;
    var pageItems = filtered.slice(start, start + PAGE_SIZE);
    if (!pageItems.length) {
      grid.innerHTML = '<p class="empty">' + esc(window.ARCHIVE_I18N.t("noResults")) + "</p>";
    } else {
      pageItems.forEach(function (it) { grid.appendChild(card(it)); });
    }
    var label = filtered.length.toLocaleString("en-US") + " " + window.ARCHIVE_I18N.t("resultsLabel");
    if (state.q) label += " " + window.ARCHIVE_I18N.t("resultsFor") + ' "' + state.q + '"';
    if (state.series) label += " · " + state.series;
    resultCount.textContent = label;
    renderPagination(Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
  }

  function renderStats() {
    var totalPages = 0;
    var available = 0;
    items.forEach(function (it) {
      totalPages += it.pages;
      available += it.availablePages || 0;
    });
    document.getElementById("stat-items").textContent = items.length.toLocaleString("en-US");
    document.getElementById("stat-pages").textContent = available.toLocaleString("en-US");
    document.getElementById("stat-series").textContent = series.length;
  }

  function init() {
    grid = document.getElementById("grid");
    resultCount = document.getElementById("result-count");
    chips = document.getElementById("series-chips");
    pagination = document.getElementById("pagination");
    loading = document.getElementById("loading");

    readState();
    Promise.all([
      fetch("data/items.json").then(function (r) { return r.json(); }),
      fetch("data/series.json").then(function (r) { return r.json(); })
    ]).then(function (res) {
      items = res[0];
      series = res[1];
      loading.style.display = "none";
      renderStats();
      renderChips();
      chips.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-series]");
        if (!btn) return;
        state.series = btn.getAttribute("data-series") || "";
        state.page = 1;
        applyFilter();
        render();
        writeState();
      });
      var input = document.getElementById("search");
      input.value = state.q;
      var timer = null;
      input.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          state.q = input.value;
          state.page = 1;
          applyFilter();
          render();
          writeState();
        }, 180);
      });
      document.querySelector(".controls form").addEventListener("submit", function (e) {
        e.preventDefault();
        state.q = input.value;
        state.page = 1;
        applyFilter();
        render();
        writeState();
      });
      applyFilter();
      render();
    }).catch(function (err) {
      loading.textContent = "Failed to load archive data: " + err;
    });

    document.addEventListener("archive:lang", function () {
      if (!items.length) return;
      renderStats();
      render();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
