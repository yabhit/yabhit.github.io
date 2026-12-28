(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (v) =>
    String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const dock = $("#dock");
  const pane = $("#pane");
  const supportLinks = $("#support-links");
  const supportTip = $("#support-tip");

  const PLATFORM_LABEL = { windows: "Windows", chrome: "Chrome" };

  const DOWNLOAD_TTL = 6 * 60 * 60 * 1000;
  const CHANGELOG_TTL = 15 * 60 * 1000;
  const DOWNLOAD_TIERS = [
    [1000000000, "1B+"], [500000000, "500M+"], [100000000, "100M+"],
    [50000000, "50M+"], [10000000, "10M+"], [5000000, "5M+"],
    [1000000, "1M+"], [500000, "500,000+"], [100000, "100,000+"],
    [50000, "50,000+"], [10000, "10,000+"], [5000, "5,000+"],
    [1000, "1,000+"], [500, "500+"], [100, "100+"],
  ];
  const downloadCounts = {};
  const changelogs = {};
  const changelogExpanded = {};
  let pendingAnchor = null;

  const ICON_CARD =
    '<svg class="channel-icon" viewBox="0 0 16 16" aria-hidden="true">' +
    '<rect x="1.6" y="3.6" width="12.8" height="8.8" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
    '<path d="M1.6 6.6h12.8" stroke="currentColor" stroke-width="1.2"/>' +
    '<rect x="3.6" y="9.2" width="3.2" height="1.3" rx="0.65" fill="currentColor"/>' +
    "</svg>";

  const CHANNEL_ICON = {
    afdian:
      '<svg class="channel-icon" viewBox="0 0 16 16" aria-hidden="true">' +
      '<circle cx="8" cy="8" r="7.6" fill="#1F9A5F"/>' +
      '<text x="8" y="8" font-size="10" font-weight="500" fill="#FFFFFF" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif">¥</text>' +
      "</svg>",
    kofi:
      '<svg class="channel-icon" viewBox="0 0 16 16" aria-hidden="true">' +
      '<circle cx="8" cy="8" r="7.6" fill="#0070BA"/>' +
      '<text x="8" y="8" font-size="10" font-weight="500" fill="#FFFFFF" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif">P</text>' +
      "</svg>",
  };

  let lang = detectLang();
  const initRoute = parseHash();
  let current = initRoute.slug || PRODUCTS[0].slug;
  pendingAnchor = initRoute.section;

  function detectLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "zh" || q === "en") return q;
    let saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    if (saved === "zh" || saved === "en") return saved;
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    return list.some((l) => /^zh/i.test(l)) ? "zh" : "en";
  }

  function parseHash() {
    const raw = location.hash.replace(/^#/, "");
    if (!raw) return { slug: null, section: null };
    const m = raw.match(/^([a-z0-9-]+)-(changelog)$/i);
    if (m && PRODUCTS.some((p) => p.slug === m[1])) {
      return { slug: m[1], section: m[2].toLowerCase() };
    }
    return PRODUCTS.some((p) => p.slug === raw)
      ? { slug: raw, section: null }
      : { slug: null, section: null };
  }

  function t(obj) {
    if (!obj || typeof obj !== "object") return "";
    return obj[lang] || obj.zh || "";
  }

  function bySlug(slug) {
    return PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  }

  function downloadTier(n) {
    if (!n || n <= 100) return "";
    const hit = DOWNLOAD_TIERS.find((tier) => n >= tier[0]);
    return hit ? hit[1] : "";
  }

  function downloadLabel(p) {
    const c = downloadCounts[p.slug];
    const tier = c ? downloadTier(c.n) : "";
    if (!tier) return "";
    return lang === "zh" ? "累计下载 " + tier : tier + " downloads";
  }

  function cachedDownload(p) {
    if (!p.downloads) return;
    try {
      const raw = localStorage.getItem("yabhit:dl:" + p.slug);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data && typeof data.n === "number" && typeof data.t === "number") downloadCounts[p.slug] = data;
    } catch (e) {}
  }

  function fetchDownloads(p) {
    if (!p.downloads) return;
    const c = downloadCounts[p.slug];
    if (c && Date.now() - c.t < DOWNLOAD_TTL) return;
    const { repo, assetPrefix } = p.downloads;
    fetch("https://api.github.com/repos/" + repo + "/releases?per_page=100", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then((releases) => {
        let n = 0;
        if (Array.isArray(releases)) {
          releases.forEach((rel) => {
            (rel.assets || []).forEach((a) => {
              if (typeof a.name === "string" && a.name.indexOf(assetPrefix) === 0) {
                n += a.download_count || 0;
              }
            });
          });
        }
        const data = { n: n, t: Date.now() };
        downloadCounts[p.slug] = data;
        try { localStorage.setItem("yabhit:dl:" + p.slug, JSON.stringify(data)); } catch (e) {}
        updateDownloadChip(p);
      })
      .catch(() => {});
  }

  function cachedChangelog(p) {
    if (!p.changelog) return;
    try {
      const raw = localStorage.getItem("yabhit:cl:" + p.slug);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data && Array.isArray(data.releases) && typeof data.t === "number") changelogs[p.slug] = data;
    } catch (e) {}
  }

  function fetchChangelog(p) {
    if (!p.changelog) return;
    const c = changelogs[p.slug];
    if (c && Date.now() - c.t < CHANGELOG_TTL) return;
    const { repo, path } = p.changelog;
    const urls = [
      "https://cdn.jsdelivr.net/gh/" + repo + "@main/" + path,
      "https://raw.githubusercontent.com/" + repo + "/main/" + path,
    ];
    const tryNext = (i) => {
      if (i >= urls.length) return;
      fetch(urls[i])
        .then((r) => {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then((obj) => {
          const list = obj && Array.isArray(obj.releases) ? obj.releases : (Array.isArray(obj) ? obj : []);
          if (!list.length) return;
          const data = { releases: list, t: Date.now() };
          changelogs[p.slug] = data;
          try { localStorage.setItem("yabhit:cl:" + p.slug, JSON.stringify(data)); } catch (e) {}
          updateChangelogSection(p);
        })
        .catch(() => tryNext(i + 1));
    };
    tryNext(0);
  }

  function releaseLines(rel) {
    const raw = lang === "en" ? (rel.notesEn || rel.notes || "") : (rel.notes || rel.notesEn || "");
    return String(raw)
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((s) => s.replace(/^[-*•·]\s*/, "").trim())
      .filter(Boolean);
  }

  function changelogHTML(p) {
    if (!p.changelog) return "";
    const data = changelogs[p.slug];
    const list = data && Array.isArray(data.releases) ? data.releases : [];
    if (!list.length) {
      return '<section class="changelog" id="changelog" hidden></section>';
    }
    const expanded = !!changelogExpanded[p.slug];
    const visible = expanded ? list : list.slice(0, 2);
    const items = visible
      .map((rel, idx) => {
        const lines = releaseLines(rel);
        const body = lines.length
          ? '<ul class="changelog-notes">' + lines.map((ln) => "<li>" + esc(ln) + "</li>").join("") + "</ul>"
          : "";
        return (
          '<div class="changelog-item">' +
          '<div class="changelog-head">' +
          '<span class="changelog-ver">v' + esc(String(rel.version || "").replace(/^v/i, "")) + "</span>" +
          (idx === 0 ? '<span class="chip changelog-latest">' + esc(t(SITE.labels.changelogLatest)) + "</span>" : "") +
          (rel.date ? '<span class="changelog-date">' + esc(rel.date) + "</span>" : "") +
          "</div>" +
          body +
          "</div>"
        );
      })
      .join("");
    const toggle = list.length > 2
      ? '<button type="button" class="changelog-toggle" data-cl-toggle="1">' +
        esc(expanded ? t(SITE.labels.changelogLess) : t(SITE.labels.changelogMore) + " (" + (list.length - 2) + ")") +
        "</button>"
      : "";
    return (
      '<section class="changelog" id="changelog">' +
      '<p class="section-label">' + esc(t(SITE.labels.changelog)) + "</p>" +
      '<div class="changelog-list">' + items + "</div>" +
      toggle +
      "</section>"
    );
  }

  function scrollToPendingAnchor() {
    if (!pendingAnchor) return;
    const el = $("#" + pendingAnchor);
    if (el && !el.hidden) {
      pendingAnchor = null;
      requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }

  function updateChangelogSection(p) {
    if (p.slug !== current) return;
    const host = $("#changelog");
    if (!host) return;
    const tmp = document.createElement("div");
    tmp.innerHTML = changelogHTML(p);
    const next = tmp.firstElementChild;
    if (next) host.replaceWith(next);
    scrollToPendingAnchor();
  }

  function updateDownloadChip(p) {
    if (p.slug !== current) return;
    const meta = $("#pane .pane-meta");
    if (!meta) return;
    const label = downloadLabel(p);
    const old = $("#dl-count");
    if (!label) {
      if (old) old.remove();
      return;
    }
    if (old) {
      old.textContent = label;
    } else {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.id = "dl-count";
      chip.textContent = label;
      meta.appendChild(chip);
    }
  }

  function dockCardHTML(p, selected) {
    const d = p[lang] || p.zh;
    return (
      '<button type="button" class="dock-card" role="tab" data-slug="' + esc(p.slug) + '"' +
      ' id="tab-' + esc(p.slug) + '" aria-controls="pane" aria-selected="' + (selected ? "true" : "false") + '"' +
      ' tabindex="' + (selected ? "0" : "-1") + '"' +
      ' title="' + esc(p.name + " — " + t(p.short)) + '">' +
      '<img class="dock-icon" src="' + esc(p.icon) + '" alt="" width="30" height="30">' +
      '<span class="dock-text">' +
      '<span class="dock-name">' + esc(p.name) + "</span>" +
      '<span class="dock-tag">' + esc(t(p.short)) + "</span>" +
      '<span class="dock-meta">' + esc(PLATFORM_LABEL[p.platform] || p.platform) + "</span>" +
      "</span></button>"
    );
  }

  function renderDock() {
    const order = ["app", "extension"];
    const html = order
      .map((g) => {
        const items = PRODUCTS.filter((p) => p.group === g);
        if (!items.length) return "";
        return (
          '<div class="dock-group" role="presentation">' +
          '<div class="dock-group-label">' + esc(t(SITE.groups[g])) + "</div>" +
          '<div class="dock-cards" role="presentation">' +
          items.map((p) => dockCardHTML(p, p.slug === current)).join("") +
          "</div></div>"
        );
      })
      .join("");
    dock.innerHTML = html;
    dock.setAttribute("aria-label", lang === "zh" ? "产品切换" : "Product switch");
  }

  function actionsHTML(p) {
    let primary = "";
    if (p.status === "store" && p.links.store) {
      primary = '<a class="btn btn-primary" href="' + esc(p.links.store) + '" target="_blank" rel="noopener noreferrer">' + esc(t(SITE.actions.store)) + "</a>";
    } else if (p.links.download) {
      const winSuffix = lang === "zh" && (p.platform === "windows" || p.links.android) ? " Windows 版" : (p.links.android ? " Windows" : "");
      const label = t(SITE.actions.download) + winSuffix;
      primary = '<a class="btn btn-primary" href="' + esc(p.links.download) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>";
    } else {
      primary = '<span class="btn btn-secondary" aria-disabled="true">' + esc(t(SITE.actions.pending)) + "</span>";
    }
    const androidBtn = p.links.android
      ? '<a class="btn btn-secondary" href="' + esc(p.links.android) + '" target="_blank" rel="noopener noreferrer">' +
        esc(t(SITE.actions.download) + (lang === "zh" ? " Android 版" : " Android")) + "</a>"
      : "";
    const clBtn = p.changelog
      ? '<a class="btn btn-secondary" href="#' + esc(p.slug) + '-changelog">' + esc(t(SITE.labels.changelog)) + "</a>"
      : "";
    return primary + androidBtn + clBtn;
  }

  function shotsOf(p) {
    // 双语截图：{zh:[...], en:[...]}；兼容其它产品仍用纯数组
    if (p.shots && !Array.isArray(p.shots)) {
      return p.shots[lang] || p.shots.zh || p.shots.en || [];
    }
    return p.shots || [];
  }

  function shotsHTML(p) {
    const shots = shotsOf(p);
    if (!shots.length) {
      return '<div class="shot-empty">' + esc(t(SITE.labels.placeholder)) + "</div>";
    }
    const many = shots.length > 1;
    const imgs = shots
      .map((src, i) => '<img class="gallery-img' + (i === 0 ? " is-on" : "") + '" src="' + esc(src) + '" alt="' + esc(p.name + " — " + (i + 1)) + '">')
      .join("");
    const nav = many
      ? '<button type="button" class="gallery-nav prev" data-dir="-1" aria-label="' + (lang === "zh" ? "上一张" : "Previous") + '">' +
        '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="gallery-nav next" data-dir="1" aria-label="' + (lang === "zh" ? "下一张" : "Next") + '">' +
        '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
      : "";
    const dots = many
      ? '<div class="gallery-dots">' +
        shots.map((src, i) => '<button type="button" class="gallery-dot' + (i === 0 ? " is-on" : "") + '" data-i="' + i + '" aria-label="' + (i + 1) + '"></button>').join("") +
        "</div>"
      : "";
    return '<div class="gallery"><div class="gallery-stage">' + imgs + nav + dots + "</div></div>";
  }

  function renderPane() {
    const p = bySlug(current);
    const d = p[lang] || p.zh;

    pane.innerHTML =
      '<h2 class="pane-title">' + esc(p.name) + "</h2>" +
      '<div class="pane-meta">' +
      "<span>" + esc(PLATFORM_LABEL[p.platform] || p.platform) + "</span>" +
      (p.status === "store" ? "" : '<span class="chip">' + esc(lang === "zh" ? t(SITE.labels.version) + " " + p.version : "v" + p.version) + "</span>") +
      (downloadLabel(p) ? '<span class="chip" id="dl-count">' + esc(downloadLabel(p)) + "</span>" : "") +
      "</div>" +
      '<div class="pane-actions">' + actionsHTML(p) + "</div>" +
      '<p class="intro">' + esc(d.intro) + "</p>" +
      '<div class="shots">' + shotsHTML(p) + "</div>" +
      '<ul class="features">' +
      d.features
        .map((f) => '<li><div class="feature-name">' + esc(f[0]) + '</div><p class="feature-desc">' + esc(f[1]) + "</p></li>")
        .join("") +
      "</ul>" +
      changelogHTML(p) +
      '<div class="privacy-note"><p class="section-label">' + esc(t(SITE.labels.privacy)) + "</p><p>" + esc(d.privacy) + "</p></div>";

    pane.setAttribute("aria-labelledby", "tab-" + p.slug);
    scrollToPendingAnchor();
  }

  function renderSupport() {
    supportTip.textContent = t(SITE.support.note);
    supportLinks.querySelectorAll(".channel, .support-tip").forEach((el) => {
      if (el.classList.contains("support-tip")) return;
      el.remove();
    });
    SITE.support.channels.forEach((c) => {
      const label = esc(t(c.label));
      const el = document.createElement(c.href ? "a" : "span");
      el.className = "channel" + (c.href ? "" : " is-pending");
      el.title = t(c.label);
      el.innerHTML = (CHANNEL_ICON[c.id] || ICON_CARD) + "<span>" + label + "</span>";
      if (c.href) {
        el.href = c.href;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else {
        el.setAttribute("aria-disabled", "true");
      }
      supportLinks.appendChild(el);
    });
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".").slice(1);
      let v = SITE;
      for (let i = 0; i < path.length; i++) v = v ? v[path[i]] : undefined;
      if (v && typeof v === "object") el.textContent = v[lang] || v.zh || "";
    });

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? "yabhit — 浏览器扩展与本地软件" : "yabhit — Browser extensions and local-first tools";

    const desc = $('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        "content",
        lang === "zh"
          ? "个人开发的浏览器扩展与本地软件。不需要账号，不收集数据，数据保存在本地。"
          : "Browser extensions and local-first software, built by one person. No accounts, no telemetry, your data stays on your device."
      );
    }

    document.querySelectorAll(".lang-btn").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    const cr = $("#copyright");
    if (cr) cr.textContent = "© " + SITE.year + " " + SITE.brand;
  }

  function renderAll() {
    applyI18n();
    renderDock();
    renderPane();
    renderSupport();
  }

  function initDownloads() {
    PRODUCTS.forEach((p) => {
      if (p.downloads) {
        cachedDownload(p);
        updateDownloadChip(p);
        fetchDownloads(p);
      }
      if (p.changelog) {
        cachedChangelog(p);
        updateChangelogSection(p);
        fetchChangelog(p);
      }
    });
  }

  function select(slug, opts) {
    opts = opts || {};
    if (!PRODUCTS.some((p) => p.slug === slug)) return;
    current = slug;

    dock.querySelectorAll(".dock-card").forEach((c) => {
      const on = c.dataset.slug === slug;
      c.setAttribute("aria-selected", on ? "true" : "false");
      c.tabIndex = on ? 0 : -1;
    });

    renderPane();

    if (opts.history !== false) history.replaceState(null, "", "#" + slug);
    if (opts.focus) {
      const el = $("#tab-" + slug);
      if (el) el.focus({ preventScroll: true });
    }
    if (opts.scroll) window.scrollTo(0, 0);
  }

  dock.addEventListener("click", (e) => {
    const card = e.target.closest(".dock-card");
    if (card) select(card.dataset.slug, { scroll: true });
  });

  dock.addEventListener("keydown", (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const cards = Array.prototype.slice.call(dock.querySelectorAll(".dock-card"));
    const idx = cards.findIndex((c) => c.dataset.slug === current);
    if (idx < 0) return;
    const next = cards[(idx + step + cards.length) % cards.length];
    select(next.dataset.slug, { focus: true, scroll: true });
  });

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      renderAll();
      select(current, { history: false });
    });
  });

  pane.addEventListener("click", (e) => {
    const clToggle = e.target.closest("[data-cl-toggle]");
    if (clToggle) {
      changelogExpanded[current] = !changelogExpanded[current];
      updateChangelogSection(bySlug(current));
      return;
    }
    const nav = e.target.closest(".gallery-nav");
    const dot = e.target.closest(".gallery-dot");
    if (!nav && !dot) return;
    const gallery = e.target.closest(".gallery");
    const imgs = Array.prototype.slice.call(gallery.querySelectorAll(".gallery-img"));
    const dots = Array.prototype.slice.call(gallery.querySelectorAll(".gallery-dot"));
    const cur = imgs.findIndex((im) => im.classList.contains("is-on"));
    const next = nav ? (cur + Number(nav.dataset.dir) + imgs.length) % imgs.length : Number(dot.dataset.i);
    imgs.forEach((im, i) => im.classList.toggle("is-on", i === next));
    dots.forEach((d, i) => d.classList.toggle("is-on", i === next));
  });

  window.addEventListener("hashchange", () => {
    const route = parseHash();
    if (route.section) pendingAnchor = route.section;
    if (route.slug && route.slug !== current) {
      select(route.slug, { history: false });
    } else if (route.section) {
      scrollToPendingAnchor();
    }
  });

  renderAll();
  select(current, { history: false });
  initDownloads();
})();
