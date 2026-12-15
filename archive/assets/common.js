/* Shared UI strings and language handling for the archive section. */
(function () {
  "use strict";

  var DICT = {
    en: {
      navHome: "IISG Home",
      navArchive: "Marx–Engels Archive",
      rights: "Rights & takedown",
      eyebrow: "ARCH00860 · International Institute of Social History",
      h1: "Marx–Engels Archive",
      lede: "The papers of Karl Marx and Friedrich Engels held by the International Institute of Social History (IISH), digitised in full: manuscripts, excerpts, correspondence, documents and press cuttings. Titles are given in the original German.",
      statItems: "inventory items",
      statPages: "scans online",
      statSeries: "series",
      searchPh: "Search by title or inventory number (e.g. A 100, letters, Kapital)…",
      allSeries: "All series",
      resultsLabel: "items",
      resultsFor: "for",
      inventory: "Inventory",
      pagPrev: "Previous",
      pagNext: "Next",
      aboutTitle: "About this edition",
      about1: "This archive browser is part of an independent, non-commercial research copy of the IISH website. Catalogue data and page images were captured from access.iisg.amsterdam and are served here as a web reading edition (1200 px WebP). The original JPEG scans of every item can be downloaded as a zip from GitHub Releases.",
      about2: "Attribution: Collection International Institute of Social History (Amsterdam). Rights in the original documents and scans remain with the IISH and the respective rights holders. The material is provided for research, teaching and private study only; publication or commercial reuse requires permission from the rights holders. This copy is not affiliated with or endorsed by the IISH. See Rights & takedown.",
      footer: "Static clone · Marx–Engels Archive · Source: International Institute of Social History (Amsterdam)",
      cardPages: "pages",
      cardRestricted: "restricted",
      loading: "Loading…",
      noResults: "No items match your search.",
      back: "← All items",
      viewerSeries: "Series",
      viewerCollection: "Collection",
      viewerPages: "Pages",
      viewerSource: "Catalogue record",
      download: "Download original scans (.zip)",
      page: "Page",
      fit: "Fit",
      actual: "1:1",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      fullscreen: "Full screen",
      canvases: "Pages",
      imageErrorTitle: "The page image could not be loaded",
      imageErrorBody: "The image host may be unreachable from your network. You can still download the complete item as a zip.",
      restrictedTitle: "Scans not available",
      restrictedBody: "The source archive does not release these pages publicly (HTTP 401), so they are not part of this copy.",
      openItem: "Open item",
      retry: "Retry"
    },
    zh: {
      navHome: "IISG 首页",
      navArchive: "马克思恩格斯档案",
      rights: "版权与下架",
      eyebrow: "ARCH00860 · 国际社会史研究所",
      h1: "马克思恩格斯档案",
      lede: "国际社会史研究所（IISH）藏马克思与恩格斯文献全集数字化：手稿、摘录、书信、文档与剪报。条目标题保留德文原文。",
      statItems: "个档案条目",
      statPages: "页扫描件在线",
      statSeries: "个系列",
      searchPh: "按标题或档案编号检索（如 A 100、书信、Kapital）…",
      allSeries: "全部系列",
      resultsLabel: "个条目",
      resultsFor: "匹配",
      inventory: "档案目录",
      pagPrev: "上一页",
      pagNext: "下一页",
      aboutTitle: "关于本档案版",
      about1: "本档案浏览界面是 IISH 网站的独立非商业研究副本的一部分。目录数据与页面图像采集自 access.iisg.amsterdam，此处提供网页阅读版（1200 像素 WebP）。每个条目的原始 JPEG 扫描件可从 GitHub Releases 打包下载。",
      about2: "来源标注：Collection International Institute of Social History (Amsterdam)。原始文献与扫描件的权利归 IISH 及相关权利人所有。资料仅供研究、教学与私人学习使用；出版或商业再利用须取得权利人许可。本副本与 IISH 无隶属关系，也未获其背书。详见“版权与下架”。",
      footer: "静态克隆 · 马克思恩格斯档案 · 来源：国际社会史研究所（阿姆斯特丹）",
      cardPages: "页",
      cardRestricted: "受限",
      loading: "加载中…",
      noResults: "没有匹配的条目。",
      back: "← 全部条目",
      viewerSeries: "系列",
      viewerCollection: "子集",
      viewerPages: "页数",
      viewerSource: "目录记录",
      download: "下载原始扫描件（.zip）",
      page: "页",
      fit: "适应",
      actual: "1:1",
      zoomIn: "放大",
      zoomOut: "缩小",
      fullscreen: "全屏",
      canvases: "页面",
      imageErrorTitle: "页面图像加载失败",
      imageErrorBody: "可能是当前网络无法访问图片托管地址。您仍可下载该条目的完整压缩包。",
      restrictedTitle: "扫描件不可用",
      restrictedBody: "源站未公开这些页面（HTTP 401），因此本副本不含该条目的图像。",
      openItem: "打开条目",
      retry: "重试"
    }
  };

  var lang = "en";
  try {
    if (localStorage.getItem("iisg-lang") === "zh") lang = "zh";
  } catch (e) {
    lang = "en";
  }

  function t(key) {
    return (DICT[lang] && DICT[lang][key]) || (DICT.en[key] || key);
  }

  function apply() {
    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-title")));
    });
    var toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = lang === "zh" ? "EN" : "中文";
    document.dispatchEvent(new CustomEvent("archive:lang", { detail: lang }));
  }

  function setLang(next) {
    lang = next === "zh" ? "zh" : "en";
    try {
      localStorage.setItem("iisg-lang", lang);
    } catch (e) {
      /* storage unavailable */
    }
    apply();
  }

  window.ARCHIVE_I18N = {
    t: t,
    get lang() { return lang; },
    apply: apply,
    setLang: setLang
  };

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        setLang(lang === "zh" ? "en" : "zh");
      });
    }
    apply();
  });
})();
