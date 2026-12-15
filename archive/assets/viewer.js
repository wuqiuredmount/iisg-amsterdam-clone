/* Item viewer: page turning, zoom, thumbnails and downloads. */
(function () {
  "use strict";

  var cfg = window.ARCHIVE_CONFIG;
  var T = function (k) { return window.ARCHIVE_I18N.t(k); };
  var item = null;
  var pages = null;
  var index = 0;
  var baseIndex = 0;
  var mode = "fit";
  var zoom = 1;
  var stage, img, pageInput, pageLabel, btnPrev, btnNext, thumbs, downloadLink;

  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function webpName(name) {
    return name.replace(/\.jpe?g$/i, ".webp");
  }

  function scanUrl(i) {
    return cfg.scanBases[baseIndex] + encodeURIComponent(item.slug) + "/" + encodeURIComponent(webpName(pages.files[i]));
  }

  function zipUrl() {
    var tag = "arch00860-" + item.series.toLowerCase();
    return cfg.releaseBase + tag + "/" + encodeURIComponent(item.slug) + ".zip";
  }

  function label(i) {
    return (pages.labels && pages.labels[i]) || String(i + 1);
  }

  function updateUrl() {
    var p = new URLSearchParams(location.search);
    if (index > 0) p.set("p", String(index + 1));
    else p.delete("p");
    history.replaceState(null, "", "?" + p.toString());
  }

  function scrollThumbIntoView() {
    var active = thumbs.querySelector('[aria-current="true"]');
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  }

  function applyZoom() {
    if (mode === "fit") {
      stage.className = "stage fit";
      img.style.width = "";
      return;
    }
    stage.className = "stage actual";
    if (img.naturalWidth) img.style.width = Math.round(img.naturalWidth * zoom) + "px";
  }

  function showError(err) {
    stage.className = "stage";
    stage.innerHTML =
      '<div class="viewer-error">' +
      "<h2>" + esc(T("imageErrorTitle")) + "</h2>" +
      "<p>" + esc(T("imageErrorBody")) + "</p>" +
      "<p><code>" + esc(err || scanUrl(index)) + "</code></p>" +
      '<p><a class="btn" href="' + esc(zipUrl()) + '" rel="noopener">' + esc(T("download")) + "</a></p>" +
      "</div>";
  }

  function loadImage(direction) {
    if (!item || item.restricted) return;
    var url = scanUrl(index);
    img.onerror = function () {
      if (baseIndex < cfg.scanBases.length - 1) {
        baseIndex += 1;
        img.src = scanUrl(index);
        return;
      }
      showError(url);
    };
    img.onload = function () {
      applyZoom();
      preload(direction);
    };
    img.src = url;
    img.alt = item.slug + " — " + label(index);

    Array.prototype.forEach.call(thumbs.querySelectorAll("button"), function (b, i) {
      b.setAttribute("aria-current", i === index ? "true" : "false");
    });
    scrollThumbIntoView();

    pageInput.value = String(index + 1);
    pageLabel.textContent = label(index) + " / " + pages.files.length;
    btnPrev.disabled = index <= 0;
    btnNext.disabled = index >= pages.files.length - 1;
    document.title = item.slug + " · " + label(index) + " · Marx–Engels Archive";
    updateUrl();
  }

  function preload(direction) {
    var n = direction === "prev" ? index - 1 : index + 1;
    if (n < 0 || n >= pages.files.length) return;
    var pre = new Image();
    pre.src = cfg.scanBases[baseIndex] + encodeURIComponent(item.slug) + "/" + encodeURIComponent(webpName(pages.files[n]));
  }

  function go(delta) {
    goTo(index + delta);
  }

  function goTo(n) {
    if (!pages || !pages.files.length) return;
    n = Math.max(0, Math.min(pages.files.length - 1, n));
    var direction = n > index ? "next" : "prev";
    index = n;
    loadImage(direction);
  }

  function buildThumbs() {
    thumbs.innerHTML = "";
    pages.files.forEach(function (file, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.title = label(i);
      b.setAttribute("aria-label", T("page") + " " + label(i));
      b.addEventListener("click", function () { goTo(i); });
      var im = document.createElement("img");
      im.loading = "lazy";
      im.decoding = "async";
      im.src = cfg.scanBases[0] + encodeURIComponent(item.slug) + "/" + encodeURIComponent(webpName(file));
      im.alt = "";
      im.addEventListener("error", function () { im.style.display = "none"; });
      b.appendChild(im);
      thumbs.appendChild(b);
    });
    thumbs.addEventListener("wheel", function (e) {
      if (e.deltaY !== 0) {
        thumbs.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });
  }

  function renderSide() {
    var side = document.getElementById("side");
    var rows = [
      [T("viewerSeries"), item.seriesTitle],
      [T("viewerCollection"), item.collection],
      [T("viewerPages"), String(item.pages)]
    ];
    var dl = rows.map(function (r) {
      return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>";
    }).join("");
    var actions = '<a class="btn btn--ghost" href="' + esc(item.source) + '" target="_blank" rel="noopener">' + esc(T("viewerSource")) + "</a>" +
      '<a class="btn btn--ghost" href="rights.html">' + esc(T("rights")) + "</a>";
    if (!item.restricted) {
      actions = '<a class="btn" id="download" href="' + esc(zipUrl()) + '" rel="noopener">' + esc(T("download")) + "</a>" + actions;
    }
    side.innerHTML =
      '<a class="back" href="index.html">' + esc(T("back")) + "</a>" +
      "<h1>" + esc(item.title) + "</h1>" +
      '<div class="slug">' + esc(item.slug) + "</div>" +
      "<dl>" + dl + "</dl>" +
      '<div class="actions">' + actions + "</div>";
  }

  function renderRestricted() {
    stage.className = "stage";
    stage.innerHTML =
      '<div class="viewer-error">' +
      "<h2>" + esc(T("restrictedTitle")) + "</h2>" +
      "<p>" + esc(T("restrictedBody")) + "</p>" +
      '<p><a class="btn btn--ghost" href="' + esc(item.source) + '" target="_blank" rel="noopener">' + esc(T("viewerSource")) + "</a></p>" +
      "</div>";
    document.querySelector(".stage-toolbar").style.display = "none";
    thumbs.style.display = "none";
  }

  function init() {
    var slug = new URLSearchParams(location.search).get("slug");
    stage = document.getElementById("stage");
    img = document.getElementById("page-image");
    pageInput = document.getElementById("page-input");
    pageLabel = document.getElementById("page-label");
    btnPrev = document.getElementById("prev");
    btnNext = document.getElementById("next");
    thumbs = document.getElementById("thumbs");

    if (!slug) {
      location.replace("index.html");
      return;
    }

    fetch("data/items.json").then(function (r) { return r.json(); }).then(function (list) {
      item = list.filter(function (x) { return x.slug === slug; })[0];
      if (!item) throw new Error("Unknown item: " + slug);
      return fetch("data/pages/" + encodeURIComponent(slug) + ".json").then(function (r) { return r.json(); });
    }).then(function (data) {
      pages = data;
      renderSide();
      document.querySelector(".viewer-side").classList.remove("loading");
      if (item.restricted) {
        renderRestricted();
        return;
      }
      buildThumbs();
      var p = parseInt(new URLSearchParams(location.search).get("p") || "1", 10) || 1;
      index = Math.max(0, Math.min(pages.files.length - 1, p - 1));
      loadImage("next");
    }).catch(function (err) {
      stage.className = "stage";
      stage.innerHTML = '<div class="viewer-error"><h2>Failed to load item</h2><p>' + esc(err.message) + "</p></div>";
    });

    document.getElementById("prev").addEventListener("click", function () { go(-1); });
    document.getElementById("next").addEventListener("click", function () { go(1); });
    pageInput.addEventListener("change", function () {
      var n = parseInt(pageInput.value, 10);
      if (!isNaN(n)) goTo(n - 1);
    });
    pageInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") pageInput.blur();
    });

    document.getElementById("zoom-in").addEventListener("click", function () {
      mode = "zoom";
      zoom = Math.min(4, zoom + 0.25);
      applyZoom();
    });
    document.getElementById("zoom-out").addEventListener("click", function () {
      mode = "zoom";
      zoom = Math.max(0.25, zoom - 0.25);
      applyZoom();
    });
    document.getElementById("fit").addEventListener("click", function () {
      mode = "fit";
      zoom = 1;
      applyZoom();
    });
    document.getElementById("actual").addEventListener("click", function () {
      mode = "zoom";
      zoom = 1;
      applyZoom();
    });
    document.getElementById("fullscreen").addEventListener("click", function () {
      var el = document.querySelector(".viewer-stage");
      if (!document.fullscreenElement) {
        if (el.requestFullscreen) el.requestFullscreen();
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    });
    img.addEventListener("dblclick", function () {
      if (mode === "fit") { mode = "zoom"; zoom = 2; }
      else { mode = "fit"; zoom = 1; }
      applyZoom();
    });

    document.addEventListener("keydown", function (e) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
      else if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
      else if (e.key === "Home") { goTo(0); e.preventDefault(); }
      else if (e.key === "End") { goTo(pages ? pages.files.length - 1 : 0); e.preventDefault(); }
      else if (e.key === "+" || e.key === "=") { mode = "zoom"; zoom = Math.min(4, zoom + 0.25); applyZoom(); }
      else if (e.key === "-") { mode = "zoom"; zoom = Math.max(0.25, zoom - 0.25); applyZoom(); }
      else if (e.key === "f") {
        var el = document.querySelector(".viewer-stage");
        if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen();
        else if (document.exitFullscreen) document.exitFullscreen();
      }
    });

    document.addEventListener("archive:lang", function () {
      if (!item) return;
      renderSide();
      if (item.restricted) renderRestricted();
      Array.prototype.forEach.call(thumbs.querySelectorAll("button"), function (b, i) {
        b.setAttribute("aria-label", T("page") + " " + label(i));
        b.title = label(i);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
