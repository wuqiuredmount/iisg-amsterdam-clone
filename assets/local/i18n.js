/* Bilingual (EN / 简体中文) layer for the local IISG site clone. */
(function () {
  "use strict";

  var SELF_SRC = document.currentScript ? document.currentScript.src : "";
  var STORAGE_KEY = "iisg-lang";

  var DICT = {
    "Skip to main content": "跳转到主要内容",
    "Menu": "菜单",
    "Search": "搜索",
    "Search the website": "搜索网站",
    "Search the catalogue": "搜索馆藏目录",
    "Language": "语言",
    "Primary": "主导航",
    "IISG homepage, logo": "IISH 主页标志",
    "Home": "首页",
    "You are here": "当前位置",
    "Read more": "阅读更多",
    "Read more about": "了解详情：",
    "Previous": "上一页",
    "Next": "下一页",
    "First": "首页",
    "Last": "末页",
    "Page": "页",
    "Filter": "筛选",
    "Filters": "筛选条件",
    "Reset": "重置",
    "Apply": "应用",
    "Sort by": "排序方式",
    "Search results": "搜索结果",
    "Results": "结果",
    "No results found": "未找到结果",
    "Share": "分享",
    "Print": "打印",
    "Download": "下载",
    "Subscribe": "订阅",
    "Close": "关闭",
    "Publication date": "发布日期",
    "Author": "作者",
    "Tags": "标签",
    "Category": "分类",
    "Related": "相关内容",

    "News & Activities": "新闻与活动",
    "News": "新闻",
    "Events": "活动",
    "Thesis prize": "论文奖",
    "Workshops": "工作坊",
    "Stories": "馆藏故事",
    "Collections": "馆藏",
    "Visit & Use": "参观与使用",
    "Search & Browse": "检索与浏览",
    "Ordering Scans": "订购扫描件",
    "FAQ": "常见问题",
    "Collection Development": "馆藏建设",
    "Preservation & Management": "保存与管理",
    "Data": "数据",
    "Datasets": "数据集",
    "Linked Open Data": "关联开放数据",
    "About our data": "关于我们的数据",
    "Research": "研究",
    "Agenda": "研究议程",
    "Research clusters": "研究集群",
    "Commodities, Labour and Environment": "商品、劳动与环境",
    "Individual and collective action": "个体与集体行动",
    "Social and Economic Inequality": "社会与经济不平等",
    "Researchers": "研究人员",
    "Output": "研究成果",
    "Publications": "出版物",
    "Recent books": "新书",
    "IISH Journals & Online Series": "IISH 期刊与在线丛书",
    "IISH Book Series": "IISH 丛书",
    "About IISH": "关于 IISH",
    "Mission & Vision": "使命与愿景",
    "Organisation": "组织架构",
    "Foundation": "基金会",
    "Staff": "工作人员",
    "Jobs": "招聘",
    "History": "历史",
    "Friends": "之友",
    "Annual Reports": "年度报告",

    "Submenu News & Activities": "子菜单：新闻与活动",
    "Submenu Collections": "子菜单：馆藏",
    "Submenu Data": "子菜单：数据",
    "Submenu Research": "子菜单：研究",
    "Submenu Publications": "子菜单：出版物",
    "Submenu About IISH": "子菜单：关于 IISH",

    "Marx–Engels Archive": "马克思恩格斯档案",
    "Rights & takedown": "版权与下架",

    "International Institute of Social History": "国际社会史研究所",

    "The IISH manages a rich collection in the field of socio-economic history that is made available online and in the reading room as much as possible. The archives, publications and audiovisual collections cover more than 50 kilometres and offer (historical) information on organisations and persons in the field of labour and social and emancipatory movements.":
      "IISH 管理着社会经济史领域丰富的馆藏，并尽可能通过在线方式与阅览室向公众开放。档案馆、出版物与音像馆藏总长度超过 50 公里，提供劳动、社会与解放运动领域相关组织和人物的（历史）信息。",
    "Read about our research programme here; our four research clusters Global Labour Relations, Commodities, Environment and Labour, Social and Economic Inequality and Individual and Collective Action. This is also where you can find an overview of our researchers, their projects and their publications.":
      "在此了解我们的研究计划，以及四个研究集群：全球劳动关系，商品、环境与劳动，社会与经济不平等，个体与集体行动。您也可以在此查看研究人员、研究项目及其出版物的概览。",
    "View our thousands of datasets on demography, wages, life courses, inequality, prices, and labour relations here. The IISH is one of the world's leading data centres on socio-economic history.":
      "在此浏览我们数以千计的数据集，涵盖人口、工资、生命历程、不平等、价格与劳动关系。IISH 是全球领先的社会经济史数据中心之一。",
    "View the latest IISH news items and events here, as well as information about our workshops, the European Social Science History Conference (ESSHC) and the Thesis Prize. A series of collection stories can also be found here.":
      "在此查看 IISH 的最新新闻与活动，以及有关工作坊、欧洲社会科学史会议（ESSHC）和论文奖的信息。这里还收录了一系列馆藏故事。",

    "Contact": "联系方式",
    "Opening hours": "开放时间",
    "Address": "地址",
    "Follow us": "关注我们",
    "Newsletter": "订阅通讯",
    "The IISH building is open": "IISH 大楼开放时间",
    "Monday - Friday: 08:00 to 18:00": "周一至周五：08:00 – 18:00",
    "The Reading Room is open": "阅览室开放时间",
    "Monday - Thursday: 09:00 to 17:00": "周一至周四：09:00 – 17:00",
    "(enquiries on collections)": "（馆藏咨询）",
    "(information on IISH)": "（IISH 相关信息）",
    "(press, events)": "（媒体、活动）",
    "Privacy": "隐私",
    "Cookies": "Cookie 声明",
    "License": "许可",
    "Requesting Information (Woo)": "信息查询申请（Woo）",
    "Colophon": "版权说明",
    "Accessibility": "无障碍",

    "Cruquiusweg 31": "Cruquiusweg 31",
    "1019 AT Amsterdam": "1019 AT 阿姆斯特丹",
    "The Netherlands": "荷兰",
    "P.O. Box 2169": "邮政信箱 2169",
    "1000 CD Amsterdam": "1000 CD 阿姆斯特丹",

    "IISH is an institute of the": "IISH 是",
    "Royal Netherlands Academy of Arts and Sciences (KNAW)": "荷兰皇家艺术与科学学院（KNAW）",
    "and is part of the": "的所属机构，并隶属于",
    "KNAW Humanities Cluster (HuC)": "KNAW 人文集群（HuC）",

    "All future events": "所有未来活动",
    "informatie over het maken en bestellen van reproducties": "关于制作和订购复制品的信息",
    "System of datasets on life courses of Dutch in the 19th and 20th centuries":
      "19—20 世纪荷兰人生命历程数据集系统",

    "(external link)": "（外部链接）",
    "(external link, opens in a new window)": "（外部链接，在新窗口中打开）",
    "Close menu": "关闭菜单",
    "Close search": "关闭搜索",
    "Close filters": "关闭筛选"
  };

  /* Whole-block translations where a sentence is split across inline tags. */
  var ZH = window.IISG_ZH_TEXT || {};
  var BLOCKS = {
    ".site-slogan": function () {
      return "国际社会史研究所";
    },
    "#block-siteinfo .field__item p": function () {
      return '访问<a href="https://iisg.amsterdam/en/collections/prepare-your-visit" target="_blank" rel="noopener">阅览室</a>';
    },
    "#block-categorisationiisg .field__item p": function () {
      return 'IISH 是<a href="https://www.knaw.nl/en" target="_blank" rel="noopener">荷兰皇家艺术与科学学院（KNAW）</a>的所属机构，并隶属于<a href="https://huc.knaw.nl/en/" target="_blank" rel="noopener">KNAW 人文集群（HuC）</a>。';
    }
  };

  var TITLE_EN = "IISG | International Institute of Social History";
  var TITLE_ZH = "IISG | 国际社会史研究所";
  var originalTitle = document.title;

  var textOriginals = new WeakMap();
  var blockOriginals = new WeakMap();
  var attrOriginals = new WeakMap();
  var currentLang = "en";

  function normalize(value) {
    return value.replace(/\s+/g, " ").trim();
  }

  function translated(original) {
    var key = normalize(original);
    var hit = DICT[key] || ZH[key];
    if (!hit) return null;
    var leading = original.match(/^\s*/)[0];
    var trailing = original.match(/\s*$/)[0];
    return leading + hit + trailing;
  }

  function collectTextNodes(root) {
    var nodes = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var parent = node.parentNode;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(parent.nodeName)) return NodeFilter.FILTER_REJECT;
        if (parent.closest && parent.closest("[data-no-i18n]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function applyTextNodes(isZh) {
    collectTextNodes(document.body).forEach(function (node) {
      if (!textOriginals.has(node)) textOriginals.set(node, node.nodeValue);
      var original = textOriginals.get(node);
      var next = original;
      if (isZh) {
        var result = translated(original);
        if (result !== null) next = result;
      }
      if (node.nodeValue !== next) node.nodeValue = next;
    });
  }

  function applyBlocks(isZh) {
    Object.keys(BLOCKS).forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (element) {
        if (!blockOriginals.has(element)) blockOriginals.set(element, element.innerHTML);
        element.innerHTML = isZh ? BLOCKS[selector]() : blockOriginals.get(element);
      });
    });
  }

  function applyAttributes(isZh) {
    document.querySelectorAll("[placeholder], [title], [aria-label], img[alt], input[type=submit]").forEach(function (element) {
      var store = attrOriginals.get(element);
      if (!store) {
        store = {};
        attrOriginals.set(element, store);
      }
      ["placeholder", "title", "aria-label", "alt", "value"].forEach(function (name) {
        if (!element.hasAttribute(name)) return;
        if (name === "value" && element.tagName !== "INPUT") return;
        if (!(name in store)) store[name] = element.getAttribute(name);
        var original = store[name];
        var result = isZh ? (DICT[normalize(original)] || ZH[normalize(original)]) : null;
        element.setAttribute(name, result || original);
      });
    });
  }

  function setPressedButtons(lang) {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });
  }

  function syncNotice() {
    var existing = document.getElementById("local-zh-notice");
    if (existing) existing.parentNode.removeChild(existing);
  }

  function applyLang(lang, persist) {
    var isZh = lang === "zh";
    currentLang = lang;
    document.documentElement.setAttribute("lang", isZh ? "zh-CN" : "en");
    var titleZh = isZh ? (DICT[normalize(originalTitle)] || ZH[normalize(originalTitle)]) : null;
    document.title = titleZh || (originalTitle === TITLE_EN && isZh ? TITLE_ZH : originalTitle);
    applyBlocks(isZh);
    applyTextNodes(isZh);
    applyAttributes(isZh);
    setPressedButtons(lang);
    syncNotice(isZh);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {
        /* storage unavailable */
      }
    }
  }

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.setAttribute("data-no-i18n", "");
    button.addEventListener("click", function () {
      applyLang(button.getAttribute("data-lang"), true);
    });
  });

  /* The local copy has no backend: keep search forms from navigating away. */
  document
    .querySelectorAll(".iisg-search-additions-search-form, .iisg-search-additions-search-form-catalog")
    .forEach(function (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var note = form.querySelector(".local-search-note");
        if (!note) {
          note = document.createElement("p");
          note.className = "local-search-note";
          form.appendChild(note);
        }
        note.textContent =
          document.documentElement.getAttribute("lang") === "zh-CN"
            ? "本地副本不支持在线检索，请前往 iisg.amsterdam 搜索。"
            : "Online search is not available in this local copy. Please search on iisg.amsterdam.";
      });
    });

  /* Add the Marx–Engels Archive to the main navigation of every cloned page. */
  (function addArchiveNav() {
    var menu = document.querySelector("#block-mainnavigation ul.menu-depth--1");
    if (!menu || !SELF_SRC) return;
    var root = SELF_SRC.replace(/assets\/local\/i18n\.js.*$/, "");
    var li = document.createElement("li");
    li.className = "menu-item menu-item--archive";
    var actions = document.createElement("div");
    actions.className = "menu__actions";
    var link = document.createElement("a");
    link.href = root + "archive/index.html";
    var text = document.createElement("span");
    text.className = "text";
    text.textContent = "Marx–Engels Archive";
    link.appendChild(text);
    actions.appendChild(link);
    li.appendChild(actions);
    menu.insertBefore(li, menu.firstChild);
  })();

  /* Add a visible rights/source notice to every cloned page. */
  (function addRightsNotice() {
    if (!SELF_SRC) return;
    var root = SELF_SRC.replace(/assets\/local\/i18n\.js.*$/, "");
    var canonical = document.querySelector('link[rel="canonical"]');
    var source = canonical && canonical.href ? canonical.href : "https://iisg.amsterdam/";
    var label = source.replace(/^https?:\/\//, "").replace(/\/$/, "");
    var rightsHref = root + "archive/rights.html";
    var div = document.createElement("div");
    div.id = "local-rights-notice";
    div.innerHTML =
      '<div class="container">' +
      '<span class="rights-en">Independent non-commercial research copy · Website texts © International Institute of Social History, ' +
      '<a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener">CC BY-NC 4.0</a> · Source: ' +
      '<a href="' + source + '" target="_blank" rel="noopener">' + label + "</a> · Images and scans remain subject to third-party rights · " +
      '<a href="' + rightsHref + '">Rights &amp; takedown</a></span>' +
      '<span class="rights-zh">独立非商业研究副本 · 网站文本版权归国际社会史研究所所有，依 ' +
      '<a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener">CC BY-NC 4.0</a> 许可使用 · 来源：' +
      '<a href="' + source + '" target="_blank" rel="noopener">' + label + "</a> · 图片与扫描件权利归相关权利人 · " +
      '<a href="' + rightsHref + '">版权与下架</a></span>' +
      "</div>";
    var footer = document.querySelector("footer");
    if (footer && footer.parentNode) footer.parentNode.insertBefore(div, footer);
    else document.body.appendChild(div);
  })();

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    saved = null;
  }
  applyLang(saved === "zh" ? "zh" : "en", false);

  /* Drupal injects labels such as "(external link)" after page load. */
  var observer = new MutationObserver(function () {
    if (currentLang !== "zh") return;
    applyTextNodes(true);
    applyAttributes(true);
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
})();
