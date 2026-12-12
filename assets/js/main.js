/* smileyy. – logika strony: projekty, filtr, język, wykrywanie systemu,
   prywatność i dane z GitHub Releases. */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const releases = {}; // repo -> dane najnowszego wydania z GitHub API
  let currentOS = "mac-arm";
  let currentFilter = "all";
  let lang = "pl";
  let projectsShown = false;

  /* ------------------------------------------------------------ pomocnicze */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const pad = (n) => String(n).padStart(2, "0");
  const locale = () => (lang === "en" ? "en-GB" : "pl-PL");
  const mb = (bytes) => (bytes / 1e6 >= 10 ? Math.round(bytes / 1e6) : (bytes / 1e6).toFixed(1)) + " MB";
  const fmtDate = (iso) => new Date(iso).toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" });
  const t = (key, vars = {}) => {
    const s = (STR[lang] && STR[lang][key]) ?? STR.pl[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (_, n) => (vars[n] ?? ""));
  };
  // tekst projektu w bieżącym języku (pole `en` w data.js)
  const pt = (p, field) => (lang === "en" && p.en && p.en[field] != null ? p.en[field] : p[field]);
  const isMac = (os) => os.startsWith("mac");

  function assetName(project, os) {
    if (isMac(os) && project.universal) return `${project.file}-macOS.zip`;
    return project.file + PLATFORMS[os].suffix;
  }
  function downloadUrl(project, os) {
    return `https://github.com/${GITHUB_USER}/${project.repo}/releases/latest/download/${assetName(project, os)}`;
  }
  function findAsset(project, os) {
    const rel = releases[project.repo];
    return rel ? rel.assets.find((a) => a.name === assetName(project, os)) : null;
  }

  /* ------------------------------------------------------------ język */
  const plText = new WeakMap(); // oryginalny polski HTML elementów z data-i18n

  function detectLang() {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "pl" || saved === "en") return saved;
    } catch (_) { /* tryb prywatny */ }
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "pl"];
    return langs.some((l) => /^pl\b/i.test(l)) ? "pl" : "en";
  }

  function applyStatic() {
    $$("[data-i18n]").forEach((el) => {
      if (!plText.has(el)) plText.set(el, el.innerHTML);
      const key = el.dataset.i18n;
      el.innerHTML = lang === "en" && I18N_EN[key] != null ? I18N_EN[key] : plText.get(el);
    });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(",").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        el.setAttribute(attr, t(key));
      });
    });
    document.documentElement.lang = lang;
    document.title = t("doc.title");
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("doc.desc"));
  }

  function setLang(l, { save = true } = {}) {
    lang = l === "en" ? "en" : "pl";
    if (save) { try { localStorage.setItem("lang", lang); } catch (_) { /* nic */ } }
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    applyStatic();
    renderProjects();
    renderPrivacy();
    showDetected();
    if (window.UBDemo) window.UBDemo.setLang(lang);
    if (window.HubDemo) window.HubDemo.setLang(lang);
    renderHub();
  }

  /* ------------------------------------------------------------ wykrywanie systemu */
  let detected = { os: "mac-arm" };
  let detectedShown = false;

  function macArchFromGPU() {
    try {
      const gl = document.createElement("canvas").getContext("webgl");
      const ext = gl && gl.getExtension("WEBGL_debug_renderer_info");
      const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "";
      if (/apple m\d|apple gpu/i.test(gpu)) return "mac-arm";
      if (/intel|amd|radeon|nvidia/i.test(gpu)) return "mac-intel";
    } catch (_) { /* brak WebGL */ }
    return "mac-arm";
  }

  async function detectOS() {
    const ua = navigator.userAgent;
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    const mobile = /iphone|ipad|ipod|android/i.test(ua) || (/mac/i.test(platform) && navigator.maxTouchPoints > 1);
    if (mobile) return { os: "mac-arm", mobile: true };
    if (/win/i.test(platform) || /windows/i.test(ua)) return { os: "win" };
    if (/mac/i.test(platform) || /mac os/i.test(ua)) {
      try {
        if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
          const { architecture } = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
          if (architecture === "arm") return { os: "mac-arm" };
          if (architecture === "x86") return { os: "mac-intel" };
        }
      } catch (_) { /* przeglądarka nie podaje architektury */ }
      return { os: macArchFromGPU() };
    }
    return { os: "win", other: true };
  }

  function showDetected() {
    const box = $("#os-detected");
    if (detected.mobile) box.innerHTML = t("os.mobile");
    else if (detectedShown && currentOS === detected.os) {
      box.innerHTML = t("os.detected", { os: `${esc(PLATFORMS[currentOS].label)} · ${esc(PLATFORMS[currentOS].sub)}` });
    } else box.textContent = "";
  }

  /* ------------------------------------------------------------ karty projektów */
  const matchesFilter = (p) => currentFilter === "all" || p.platforms.some((o) => (currentFilter === "mac" ? isMac(o) : o === currentFilter));

  function renderProjects() {
    const box = $("#projects");
    box.innerHTML = PROJECTS.map((p, i) => {
      const repoUrl = `https://github.com/${GITHUB_USER}/${p.repo}`;
      const note = pt(p, "note");
      return `
      <article class="card reveal${p.featured ? " featured" : ""}${p.wide ? " wide" : ""}" id="p-${esc(p.repo.toLowerCase())}" data-repo="${esc(p.repo)}" style="--delay:${(i % 3) * 0.08}s">
        <div class="card-top">
          <img class="card-icon" src="${esc(p.icon)}" alt="" width="84" height="84" loading="lazy">
          <span class="card-index">${pad(i + 1)} / ${pad(PROJECTS.length)}</span>
        </div>
        <h3>${esc(p.name)} ${p.featured ? `<span class="badge red">${esc(t("card.new"))}</span>` : ""}</h3>
        <p class="tagline">${esc(pt(p, "tagline"))}</p>
        <ul class="features">${pt(p, "features").map((f) => `<li>${f}</li>`).join("")}</ul>
        <ul class="tech" aria-label="${esc(t("card.tech"))}">${p.tech.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${p.hotkey ? `<p class="hotkey">${esc(t("card.hotkey"))} <kbd data-hotkey></kbd></p>` : ""}
        <div class="card-bottom">
          <p class="meta" data-meta></p>
          <div class="actions">
            <a class="btn-dl" data-dl href="#" rel="nofollow"></a>
            ${p.demo ? `<a class="btn-try" href="#demo" aria-label="${esc(t("card.tryAria", { name: p.name }))}"><svg class="i" aria-hidden="true"><use href="#i-search"/></svg><span>${esc(t("card.try"))}</span></a>` : ""}
            <a class="btn-icon" href="${repoUrl}" target="_blank" rel="noopener" aria-label="${esc(t("card.source", { name: p.name }))}" title="${esc(t("card.sourceTitle"))}">
              <svg class="i" aria-hidden="true"><use href="#i-github"/></svg>
            </a>
          </div>
          <p class="other" data-other></p>
          ${note ? `<p class="note">${esc(note)}</p>` : ""}
        </div>
      </article>`;
    }).join("") + `
      <a class="card card-cta reveal" href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener" style="--delay:.16s">
        <span class="card-index">${pad(PROJECTS.length + 1)} / ??</span>
        <h3>${esc(t("cta.title"))}<span>.</span></h3>
        <p>${esc(t("cta.text"))}</p>
        <svg class="i cta-arrow" aria-hidden="true"><use href="#i-arrow-up-right"/></svg>
      </a>`;
    applyFilter();
    updateCards();
    // przy zmianie języka karty są już widoczne – bez ponownej animacji wejścia
    if (projectsShown) $$(".card.reveal", box).forEach((c) => c.classList.add("in"));
    else observeReveal($$(".card.reveal", box));
    projectsShown = true;
    bindSpotlight();
  }

  function updateCards() {
    for (const p of PROJECTS) {
      const card = $(`.card[data-repo="${CSS.escape(p.repo)}"]`);
      if (!card) continue;
      const btn = $("[data-dl]", card);
      const supported = p.platforms.includes(currentOS);
      const plat = PLATFORMS[currentOS];
      const asset = findAsset(p, currentOS);
      // Gdy znamy wydanie, a pliku dla tego systemu w nim nie ma – nie linkujemy do 404.
      const missing = (os) => Boolean(releases[p.repo]) && !findAsset(p, os);

      // Mac z procesorem Apple: gdy brak wersji Apple Silicon, wersja Intel działa przez Rosettę.
      const rosetta = supported && currentOS === "mac-arm" && !p.universal && missing("mac-arm")
        && p.platforms.includes("mac-intel") && !missing("mac-intel");

      if (rosetta) {
        const intel = findAsset(p, "mac-intel");
        btn.className = "btn-dl";
        btn.removeAttribute("aria-disabled");
        btn.href = downloadUrl(p, "mac-intel");
        btn.innerHTML = `<svg class="i" aria-hidden="true"><use href="#i-download"/></svg>
          <span>${esc(t("dl.download"))}<small>${esc(t("dl.rosetta"))} · .zip · ${mb(intel.size)}</small></span>`;
        btn.setAttribute("aria-label", t("dl.rosettaAria", { name: p.name }));
      } else if (supported && missing(currentOS)) {
        btn.className = "btn-dl disabled";
        btn.removeAttribute("href");
        btn.innerHTML = `<span>${esc(t("dl.soon"))}<small>${esc(t("dl.soonSub", { os: `${plat.label} · ${plat.sub}` }))}</small></span>`;
        btn.setAttribute("aria-disabled", "true");
        btn.removeAttribute("aria-label");
      } else if (supported) {
        btn.removeAttribute("aria-disabled");
        const ext = assetName(p, currentOS).split(".").pop();
        const size = asset ? " · " + mb(asset.size) : "";
        const label = p.universal && isMac(currentOS) ? t("dl.universal") : `${plat.label} · ${plat.sub}`;
        btn.className = "btn-dl";
        btn.href = downloadUrl(p, currentOS);
        btn.innerHTML = `<svg class="i" aria-hidden="true"><use href="#i-download"/></svg>
          <span>${esc(t("dl.download"))}<small>${esc(label)} · .${ext}${size}</small></span>`;
        btn.setAttribute("aria-label", t("dl.aria", { name: p.name, label }));
      } else {
        btn.className = "btn-dl disabled";
        btn.removeAttribute("href");
        btn.innerHTML = `<span>${esc(t("dl.na", { os: plat.label }))}<small>${esc(t("dl.only", { os: p.platforms.some(isMac) ? "macOS" : "Windows" }))}</small></span>`;
        btn.setAttribute("aria-disabled", "true");
        btn.removeAttribute("aria-label");
      }

      // pozostałe systemy
      const others = p.platforms.filter((o) => o !== currentOS && !(p.universal && isMac(o) && isMac(currentOS)));
      const uniqueOthers = (p.universal ? [...new Set(others.map((o) => (isMac(o) ? "mac-arm" : o)))] : others)
        .filter((o) => !missing(o) && !(rosetta && o === "mac-intel"));
      $("[data-other]", card).innerHTML = uniqueOthers.length
        ? esc(t("dl.other")) + " " + uniqueOthers.map((o) => {
            const name = p.universal && isMac(o) ? "macOS" : PLATFORMS[o].short;
            return `<a href="${downloadUrl(p, o)}" rel="nofollow">${esc(name)}</a>`;
          }).join("")
        : "";

      // skrót klawiszowy dla wybranego systemu i języka
      const kbd = $("kbd[data-hotkey]", card);
      if (kbd && p.hotkey) {
        const win = currentOS === "win";
        kbd.textContent = lang === "en"
          ? (win ? p.hotkey.winEn || p.hotkey.win : p.hotkey.macEn || p.hotkey.mac)
          : (win ? p.hotkey.win : p.hotkey.mac);
      }

      // dane wydania
      const rel = releases[p.repo];
      const meta = $("[data-meta]", card);
      if (rel) {
        const total = rel.assets.reduce((s, a) => s + a.download_count, 0);
        meta.innerHTML = `<span class="live">${esc(rel.tag_name)}</span><span>${esc(fmtDate(rel.published_at))}</span>` +
          (total >= 10 ? `<span>${esc(t("dl.count", { n: total.toLocaleString(locale()) }))}</span>` : "");
      }
    }
    $$(".install-card").forEach((c) => c.classList.toggle("current", currentOS.startsWith(c.dataset.for)));
  }

  /* ------------------------------------------------------------ HUB: pobieranie SmileyyHub */
  let releasesLoaded = false;

  function renderHub() {
    const box = $("#hub-dl");
    if (!box || typeof HUB === "undefined") return;
    const rel = releases[HUB.repo];
    const plat = PLATFORMS[currentOS];
    const soon = releasesLoaded && !rel;
    const asset = rel && findAsset(HUB, currentOS);
    const label = `${plat.label} · ${plat.sub}`;
    const main = soon
      ? `<span class="btn-dl disabled" aria-disabled="true"><span>${esc(t("dl.soon"))}<small>${esc(t("dl.soonSub", { os: label }))}</small></span></span>`
      : `<a class="btn-dl" href="${downloadUrl(HUB, currentOS)}" aria-label="${esc(t("dl.aria", { name: "SmileyyHub", label }))}">
          <svg class="i" aria-hidden="true"><use href="#i-download"/></svg>
          <span>${esc(t("hub.download"))}<small>${esc(label)} · .${assetName(HUB, currentOS).split(".").pop()}${asset ? " · " + mb(asset.size) : ""}</small></span></a>`;
    const others = soon ? "" : HUB.platforms.filter((o) => o !== currentOS)
      .map((o) => `<a href="${downloadUrl(HUB, o)}" rel="nofollow">${esc(PLATFORMS[o].short)}</a>`).join("");
    box.innerHTML = main + (others ? `<span class="hub-other mono">${esc(t("dl.other"))} ${others}</span>` : "");
    const note = $("#hub-note");
    if (note) {
      note.textContent = rel ? t("hub.version", { v: rel.tag_name, date: fmtDate(rel.published_at) })
        : soon ? t("hub.soonNote") : "";
    }
    if (window.HubDemo) window.HubDemo.setOS(currentOS);
  }

  function setOS(os, { fromDetect = false } = {}) {
    currentOS = os;
    if (fromDetect) detectedShown = true;
    $$(".os-switch button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.os === os)));
    try { localStorage.setItem("os", os); } catch (_) { /* tryb prywatny */ }
    // filtr, który ukrywa wybrany system, wraca do „Wszystkie”
    if (currentFilter !== "all" && (currentFilter === "mac") !== isMac(os)) setFilter("all", { syncOS: false });
    showDetected();
    updateCards();
    renderHub();
    if (window.UBDemo) window.UBDemo.setOS(os);
  }

  /* ------------------------------------------------------------ filtr */
  function renderFilterCounts() {
    const count = (f) => PROJECTS.filter((p) => f === "all" || p.platforms.some((o) => (f === "mac" ? isMac(o) : o === f))).length;
    $$("[data-count]").forEach((el) => { el.textContent = pad(count(el.dataset.count)); });
  }

  function applyFilter() {
    for (const p of PROJECTS) {
      const card = $(`.card[data-repo="${CSS.escape(p.repo)}"]`);
      if (card) card.hidden = !matchesFilter(p);
    }
  }

  function setFilter(f, { syncOS = true } = {}) {
    currentFilter = f;
    $$(".filter button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === f)));
    applyFilter();
    if (syncOS) {
      if (f === "win" && currentOS !== "win") setOS("win");
      else if (f === "mac" && !isMac(currentOS)) setOS(isMac(detected.os) ? detected.os : "mac-arm");
    }
  }

  /* ------------------------------------------------------------ prywatność */
  function renderPrivacy() {
    const box = $("#privacy");
    const row = (cells) => `<div class="pv-row" role="row">${cells.join("")}</div>`;
    const cell = (html, cls = "", role = "cell") => `<div class="pv-cell ${cls}" role="${role}">${html}</div>`;
    const chip = (service, why) => `<span class="pv-chip"><b>${esc(service)}</b> ${esc(why)}</span>`;

    const head = row([
      cell(esc(t("privacy.app")), "pv-app", "columnheader"),
      cell(esc(t("privacy.connects")), "pv-net", "columnheader"),
      cell(esc(t("privacy.notes")), "pv-note", "columnheader"),
    ]);
    const apps = PROJECTS.map((p) => row([
      cell(`<img src="${esc(p.icon)}" alt="" width="36" height="36" loading="lazy"><span>${esc(p.name)}</span>`, "pv-app", "rowheader"),
      cell(p.net.length ? p.net.map((n) => chip((lang === "en" && n.en_service) || n.service, n[lang] || n.pl)).join("") : `<span class="pv-offline">● ${esc(t("privacy.offline"))}</span>`, "pv-net"),
      cell(esc((p.privacy && (p.privacy[lang] || p.privacy.pl)) || ""), "pv-note"),
    ]));
    const site = row([
      cell(`<img src="assets/img/logo.svg" alt="" width="36" height="36"><span>${esc(t("privacy.site"))}</span>`, "pv-app", "rowheader"),
      cell(chip("GitHub API", t("privacy.siteGh")) + chip("NBP · Open-Meteo", t("privacy.siteDemo")), "pv-net"),
      cell(esc(t("privacy.siteNote")), "pv-note"),
    ]);
    box.innerHTML = head + apps.join("") + site;
  }

  /* ------------------------------------------------------------ GitHub Releases */
  async function loadReleases() {
    const CACHE_KEY = "releases-v2"; // v2: z SmileyyHub
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.t < 10 * 60 * 1000) {
        Object.assign(releases, cached.data);
        releasesLoaded = true;
        updateCards();
        renderHub();
        return;
      }
    } catch (_) { /* brak sessionStorage */ }

    await Promise.all([...PROJECTS, HUB].map(async (p) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${p.repo}/releases/latest`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) return;
        const r = await res.json();
        releases[p.repo] = {
          tag_name: r.tag_name,
          published_at: r.published_at,
          assets: (r.assets || []).map((a) => ({ name: a.name, size: a.size, download_count: a.download_count })),
        };
      } catch (_) { /* offline albo limit API – przyciski i tak działają */ }
    }));
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data: releases })); } catch (_) { /* nic */ }
    releasesLoaded = true;
    updateCards();
    renderHub();
  }

  /* ------------------------------------------------------------ hero: ikony */
  function renderIconStack() {
    const spots = [
      { x: "4%", y: "6%", r: "-10deg", s: "150px", d: "0s" },
      { x: "40%", y: "0%", r: "8deg", s: "128px", d: "-1.2s" },
      { x: "26%", y: "34%", r: "-4deg", s: "170px", d: "-2.4s" },
      { x: "68%", y: "20%", r: "12deg", s: "132px", d: "-3.6s" },
      { x: "0%", y: "62%", r: "6deg", s: "118px", d: "-4.8s" },
      { x: "34%", y: "74%", r: "-8deg", s: "112px", d: "-6s" },
    ];
    $("#icon-stack").innerHTML = PROJECTS.slice(0, spots.length).map((p, i) => {
      const s = spots[i];
      return `<a href="#p-${esc(p.repo.toLowerCase())}" tabindex="-1" style="--x:${s.x};--y:${s.y};--r:${s.r};--s:${s.s};--d:${s.d}"><img src="${esc(p.icon)}" alt=""></a>`;
    }).join("");
  }

  /* ------------------------------------------------------------ sociale */
  function renderSocials() {
    // GitHub jest już wyżej jako duży link – tu pokazujemy pozostałe sociale.
    const list = SOCIALS.filter((s) => (s.url || s.copy) && s.icon !== "github");
    const inner = (s) => `
        <svg class="i" aria-hidden="true"><use href="#i-${esc(s.icon || "arrow-up-right")}"/></svg>
        ${esc(s.label)} <small>${esc(s.handle || "")}</small>`;
    $("#socials").innerHTML = list.map((s) => s.url
      ? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener me">${inner(s)}
      </a></li>`
      : `<li><button type="button" class="social-copy" data-copy="${esc(s.handle)}" title="${esc(t("social.copy"))}">${inner(s)}
      </button></li>`).join("");
    document.querySelectorAll("#socials .social-copy").forEach((b) => b.addEventListener("click", async () => {
      const small = b.querySelector("small");
      try { await navigator.clipboard.writeText(b.dataset.copy); small.textContent = t("social.copied"); }
      catch { small.textContent = b.dataset.copy; }
      setTimeout(() => { small.textContent = b.dataset.copy; }, 1600);
    }));
  }

  /* ------------------------------------------------------------ efekty */
  let revealObserver;
  function observeReveal(els) {
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    revealObserver = revealObserver || new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => revealObserver.observe(e));
  }

  function bindSpotlight() {
    $$(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--px", `${e.clientX - r.left}px`);
        card.style.setProperty("--py", `${e.clientY - r.top}px`);
      });
    });
  }

  function bindHeroGlow() {
    const hero = $(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      hero.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  }

  function bindNavHighlight() {
    const links = $$(".nav-links a");
    const sections = links.map((a) => $(a.getAttribute("href")));
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
        }
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => s && io.observe(s));
  }

  /* ------------------------------------------------------------ start */
  async function init() {
    $("#year").textContent = new Date().getFullYear();
    $("#stat-apps").textContent = pad(PROJECTS.length);
    renderIconStack();
    renderSocials();
    renderFilterCounts();

    let saved = null;
    try { saved = localStorage.getItem("os"); } catch (_) { /* nic */ }
    if (saved && PLATFORMS[saved]) currentOS = saved;

    setLang(detectLang(), { save: false });
    observeReveal($$(".reveal"));
    bindHeroGlow();
    bindNavHighlight();

    $$(".os-switch button").forEach((b) => b.addEventListener("click", () => setOS(b.dataset.os)));
    $$(".filter button").forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.filter)));
    $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

    detected = await detectOS();
    if (detected.mobile) setOS(saved && PLATFORMS[saved] ? saved : detected.os);
    else if (saved && PLATFORMS[saved]) setOS(saved, { fromDetect: saved === detected.os });
    else setOS(detected.os, { fromDetect: !detected.other });
    loadReleases();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
