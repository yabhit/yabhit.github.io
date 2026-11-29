(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (v) =>
    String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const rail = $("#rail");
  const pane = $("#pane");
  const channels = $("#channels");

  let lang = detectLang();
  let current = slugFromHash() || PRODUCTS[0].slug;

  function detectLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "zh" || q === "en") return q;
    let saved = null;
    try {
      saved = localStorage.getItem("lang");
    } catch (e) {}
    if (saved === "zh" || saved === "en") return saved;
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    return list.some((l) => /^zh/i.test(l)) ? "zh" : "en";
  }

  function slugFromHash() {
    const h = location.hash.replace(/^#/, "");
    return PRODUCTS.some((p) => p.slug === h) ? h : null;
  }

  function t(obj) {
    if (!obj || typeof obj !== "object") return "";
    return obj[lang] || obj.zh || "";
  }

  function bySlug(slug) {
    return PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  }

  const PLATFORM_LABEL = { windows: "Windows", chrome: "Chrome" };

  function cardHTML(p, selected) {
    const d = p[lang] || p.zh;
    return (
      '<button type="button" class="card" role="tab" data-slug="' + esc(p.slug) + '"' +
      ' id="tab-' + esc(p.slug) + '" aria-controls="pane" aria-selected="' + (selected ? "true" : "false") + '"' +
      ' tabindex="' + (selected ? "0" : "-1") + '">' +
      '<img class="card-icon" src="' + esc(p.icon) + '" alt="" width="40" height="40" loading="lazy">' +
      '<span class="card-body">' +
      '<span class="card-name">' + esc(p.name) + "</span>" +
      '<span class="card-tag">' + esc(d.tagline) + "</span>" +
      "</span></button>"
    );
  }

  function renderRail() {
    const groups = [["app", t(SITE.groups.app)], ["extension", t(SITE.groups.extension)]];
    rail.innerHTML = groups
      .map(function (g) {
        const items = PRODUCTS.filter((p) => p.group === g[0]);
        if (!items.length) return "";
        return (
          '<div class="rail-group" role="presentation">' +
          '<p class="group-label">' + esc(g[1]) + " · " + items.length + "</p>" +
          items.map((p) => cardHTML(p, p.slug === current)).join("") +
          "</div>"
        );
      })
      .join("");
    rail.setAttribute("aria-label", lang === "zh" ? "软件列表" : "Product list");
  }

  function actionsHTML(p) {
    const out = [];
    const primary = [];
    const secondary = [];

    if (p.status === "store" && p.links.store) {
      primary.push('<a class="btn btn-primary" href="' + esc(p.links.store) + '" target="_blank" rel="noopener noreferrer">' + esc(t(SITE.actions.store)) + "</a>");
    }
    if (p.links.download) {
      const label = t(SITE.actions.download) + (lang === "zh" && p.platform === "windows" ? " Windows 版" : "");
      primary.push('<a class="btn btn-primary" href="' + esc(p.links.download) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>");
    }
    if (p.links.source) secondary.push('<a class="btn btn-secondary" href="' + esc(p.links.source) + '" target="_blank" rel="noopener noreferrer">' + esc(t(SITE.actions.source)) + "</a>");

    if (!primary.length && secondary.length) {
      return '<a class="btn btn-primary" href="' + esc(p.links.source) + '" target="_blank" rel="noopener noreferrer">' + esc(t(SITE.actions.source)) + "</a>";
    }
    return primary.join("") + secondary.join("");
  }

  function shotsHTML(p) {
    if (!p.shots || !p.shots.length) {
      return '<div class="shot-empty">' + esc(t(SITE.labels.placeholder)) + "</div>";
    }
    return p.shots
      .map(function (src, i) {
        return (
          '<figure class="shot"><img src="' + esc(src) + '" alt="' + esc(p.name + " — " + (i + 1)) + '"' +
          ' loading="' + (i === 0 ? "eager" : "lazy") + '" decoding="async"></figure>'
        );
      })
      .join("");
  }

  function renderPane() {
    const p = bySlug(current);
    const d = p[lang] || p.zh;

    pane.innerHTML =
      '<div class="pane-head">' +
      '<h2 class="pane-title">' + esc(p.name) + "</h2>" +
      '<div class="pane-meta">' +
      "<span>" + esc(PLATFORM_LABEL[p.platform] || p.platform) + "</span>" +
      '<span class="chip">' + esc(lang === "zh" ? t(SITE.labels.version) + " " + p.version : "v" + p.version) + "</span>" +
      "</div>" +
      '<div class="pane-actions">' + actionsHTML(p) + "</div>" +
      "</div>" +
      '<p class="intro">' + esc(d.intro) + "</p>" +
      '<ul class="features">' +
      d.features
        .map(function (f) {
          return '<li><div class="feature-name">' + esc(f[0]) + '</div><p class="feature-desc">' + esc(f[1]) + "</p></li>";
        })
        .join("") +
      "</ul>" +
      '<p class="section-label">' + esc(t(SITE.labels.screenshots)) + "</p>" +
      '<div class="shots">' + shotsHTML(p) + "</div>" +
      '<div class="privacy-note"><span class="section-label">' + esc(t(SITE.labels.privacy)) + "</span><p>" + esc(d.privacy) + "</p></div>";

    pane.setAttribute("aria-labelledby", "tab-" + p.slug);
  }

  function renderChannels() {
    channels.innerHTML = SITE.support.channels
      .map(function (c) {
        const label = esc(t(c.label));
        if (!c.href) {
          return '<span class="channel is-pending" aria-disabled="true">' + label + "</span>";
        }
        return '<a class="channel" href="' + esc(c.href) + '" target="_blank" rel="noopener noreferrer">' + label + "</a>";
      })
      .join("");
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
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
          ? "个人开发的浏览器扩展与本地软件。不要账号，不收集数据，全部本地运行。"
          : "Browser extensions and local-first software, built by one person. No accounts, no telemetry."
      );
    }

    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("is-on", b.dataset.lang === lang);
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });

    $("#copyright").textContent = "© " + SITE.year + " " + SITE.brand;
  }

  function renderAll() {
    applyI18n();
    renderRail();
    renderPane();
    renderChannels();
  }

  function select(slug, opts) {
    if (!PRODUCTS.some((p) => p.slug === slug)) return;
    current = slug;

    rail.querySelectorAll(".card").forEach(function (c) {
      const on = c.dataset.slug === slug;
      c.setAttribute("aria-selected", on ? "true" : "false");
      c.tabIndex = on ? 0 : -1;
    });

    renderPane();

    if (opts && opts.history !== false) {
      history.replaceState(null, "", "#" + slug);
    }
    if (opts && opts.focus) {
      const el = $("#tab-" + slug);
      if (el) el.focus({ preventScroll: true });
      if (opts.scroll) pane.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  rail.addEventListener("click", function (e) {
    const card = e.target.closest(".card");
    if (card) select(card.dataset.slug);
  });

  rail.addEventListener("keydown", function (e) {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const cards = Array.prototype.slice.call(rail.querySelectorAll(".card"));
    const idx = cards.findIndex((c) => c.dataset.slug === current);
    if (idx < 0) return;
    const next = cards[(idx + keys[e.key] + cards.length) % cards.length];
    select(next.dataset.slug, { focus: true });
  });

  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try {
        localStorage.setItem("lang", lang);
      } catch (e) {}
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      renderAll();
      select(current, { history: false });
    });
  });

  window.addEventListener("hashchange", function () {
    const s = slugFromHash();
    if (s && s !== current) select(s, { history: false });
  });

  renderAll();
  select(current, { history: false });
})();
