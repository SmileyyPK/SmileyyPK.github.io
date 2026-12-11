/* ==========================================================================
   Demo SmileyyHub w przeglądarce: miniatura okna aplikacji.
   Biblioteka, Odkrywaj i strona modułu (skrót, co potrafi, wymagania).
   Instalacja jest udawana (pasek postępu), dane modułów pochodzą z data.js.
   ========================================================================== */
(() => {
  "use strict";

  const root = document.getElementById("hub-demo");
  if (!root || typeof HUB === "undefined") return;
  const list = root.querySelector(".hw-list");
  const detail = root.querySelector(".hw-detail");
  const title = root.querySelector(".hw-title");
  const sub = root.querySelector(".hw-sub");
  const toastEl = root.querySelector(".hw-toast");
  const navButtons = [...root.querySelectorAll(".hw-nav button")];

  let lang = "pl";
  let os = "mac-arm";
  let view = "library";
  let open = null;
  let toastTimer = 0;
  const installed = new Set(["UsefulBar", "Schowek", "FastQR"]);
  const running = new Set(["Schowek"]);
  const progress = {};

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // opisy z data.js mają znaczniki <code>: zostawiamy tylko je, resztę escapujemy
  const rich = (s) => esc(s).replace(/&lt;(\/?)code&gt;/g, "<$1code>");
  const T = {
    pl: {
      library: "Biblioteka", discover: "Odkrywaj", updates: "Aktualizacje",
      libSub: "Zainstalowane: {i} · działa: {r}", discSub: "Do zainstalowania: {n}", discAll: "Masz już wszystkie moduły",
      install: "Zainstaluj · {mb} MB", installing: "Instaluję {p}%", open: "Otwórz", stop: "Zatrzymaj",
      running: "Działa", ready: "Gotowy", back: "Wróć", shortcut: "SKRÓT KLAWISZOWY", noKey: "Skrót nie jest potrzebny",
      noKeyText: "Wszystko jest w ikonie na pasku menu albo w zasobniku.", can: "Co potrafi", req: "Wymagania",
      systems: "Systemy", size: "Pobieranie", net: "Internet", offline: "Niepotrzebny", langs: "Języki",
      installed: "Zainstalowano {name}", opened: "{name} działa", stopped: "Zatrzymano {name}", empty: "Kliknij Odkrywaj i zainstaluj pierwszy moduł",
      menu: "menu", other: "Windows: {k}", otherMac: "macOS: {k}",
    },
    en: {
      library: "Library", discover: "Discover", updates: "Updates",
      libSub: "{i} installed · {r} running", discSub: "{n} more to install", discAll: "You have every module",
      install: "Install · {mb} MB", installing: "Installing {p}%", open: "Open", stop: "Stop",
      running: "Running", ready: "Ready", back: "Back", shortcut: "KEYBOARD SHORTCUT", noKey: "No shortcut needed",
      noKeyText: "Everything lives in its menu bar or tray icon.", can: "What it does", req: "Requirements",
      systems: "Systems", size: "Download", net: "Internet", offline: "Not needed", langs: "Languages",
      installed: "{name} is installed", opened: "{name} is running", stopped: "Stopped {name}", empty: "Open Discover and install your first module",
      menu: "menu", other: "Windows: {k}", otherMac: "macOS: {k}",
    },
  };
  const t = (key, vars = {}) => (T[lang][key] || key).replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ""));
  const pt = (p, field) => (lang === "en" && p.en && p.en[field] != null ? p.en[field] : p[field]);
  const isWin = () => os === "win";
  const hue = (p) => HUB.hues[p.repo] || "#ff2a3d";

  function keyFor(p) {
    const k = HUB.keys[p.repo];
    if (!k) return null;
    const mac = lang === "en" && k[4] ? k[4] : k[0];
    const win = lang === "en" && k[4] ? k[4] : k[1];
    return { main: isWin() ? win : mac, other: isWin() ? mac : win, what: lang === "en" ? k[3] : k[2] };
  }

  function state(p) {
    if (progress[p.repo] != null) return { label: t("installing", { p: progress[p.repo] }), cls: "busy" };
    if (!installed.has(p.repo)) return { label: t("install", { mb: HUB.sizes[p.repo] || "–" }), cls: "get" };
    return running.has(p.repo) ? { label: t("stop"), cls: "stop" } : { label: t("open"), cls: "open" };
  }

  function row(p) {
    const s = state(p);
    const key = keyFor(p);
    const pill = installed.has(p.repo)
      ? `<span class="hw-pill ${running.has(p.repo) ? "on" : ""}"><i></i>${running.has(p.repo) ? t("running") : t("ready")}</span>`
      : "";
    return `
      <li class="hw-row" style="--hue:${hue(p)}">
        <button type="button" class="hw-name" data-open="${esc(p.repo)}">
          <img src="${esc(p.icon)}" alt="" width="40" height="40">
          <span><b>${esc(p.name)}</b><small>${esc(pt(p, "tagline"))}</small></span>
        </button>
        <kbd class="hw-key ${key ? "" : "dim"}">${esc(key ? key.main : t("menu"))}</kbd>
        ${pill}
        <button type="button" class="hw-act ${s.cls}" data-act="${esc(p.repo)}">${esc(s.label)}</button>
      </li>`;
  }

  function renderList() {
    const shown = PROJECTS.filter((p) => (view === "library" ? installed.has(p.repo) || progress[p.repo] != null : !installed.has(p.repo)));
    title.textContent = t(view);
    sub.textContent = view === "library"
      ? t("libSub", { i: installed.size, r: running.size })
      : shown.length ? t("discSub", { n: shown.length }) : t("discAll");
    list.innerHTML = shown.length ? shown.map(row).join("") : `<li class="hw-empty">${esc(view === "library" ? t("empty") : t("discAll"))}</li>`;
  }

  function renderDetail() {
    const p = PROJECTS.find((x) => x.repo === open);
    if (!p) return;
    const s = state(p);
    const key = keyFor(p);
    const nets = (p.net || []).filter((n) => n.service !== "GitHub").map((n) => n.service);
    const keyBlock = key
      ? `<div class="hw-bigkey"><kbd>${esc(key.main)}</kbd><b>${esc(key.what)}</b></div>
         <small class="mono">${esc(t(isWin() ? "otherMac" : "other", { k: key.other }))}</small>`
      : `<b>${esc(t("noKey"))}</b><small>${esc(t("noKeyText"))}</small>`;
    detail.innerHTML = `
      <button type="button" class="hw-back" data-back>‹ ${esc(t(view))}</button>
      <div class="hw-hero" style="--hue:${hue(p)}">
        <img src="${esc(p.icon)}" alt="" width="76" height="76">
        <div class="hw-hero-text">
          <h4>${esc(p.name)}</h4>
          <p>${esc(pt(p, "tagline"))}</p>
          <button type="button" class="hw-act ${s.cls}" data-act="${esc(p.repo)}">${esc(s.label)}</button>
        </div>
        <div class="hw-keycard"><span class="mono">${esc(t("shortcut"))}</span>${keyBlock}</div>
      </div>
      <div class="hw-cols">
        <div class="hw-box"><h5>${esc(t("can"))}</h5><ol>${pt(p, "features").map((f) => `<li>${rich(f)}</li>`).join("")}</ol></div>
        <div class="hw-box"><h5>${esc(t("req"))}</h5><dl>
          <div><dt>${esc(t("systems"))}</dt><dd>macOS · Windows</dd></div>
          <div><dt>${esc(t("size"))}</dt><dd>${esc(HUB.sizes[p.repo] || "–")} MB</dd></div>
          <div><dt>${esc(t("net"))}</dt><dd>${esc(nets.length ? nets.join(", ") : t("offline"))}</dd></div>
          <div><dt>${esc(t("langs"))}</dt><dd>English · Polski</dd></div>
        </dl></div>
      </div>`;
  }

  function render() {
    root.classList.toggle("is-detail", Boolean(open));
    navButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
    const p = open && PROJECTS.find((x) => x.repo === open);
    root.style.setProperty("--accent", p ? hue(p) : "#7c3aed");
    renderList();
    if (open) renderDetail();
  }

  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function act(repo) {
    const p = PROJECTS.find((x) => x.repo === repo);
    if (!p || progress[repo] != null) return;
    if (!installed.has(repo)) {
      progress[repo] = 0;
      render();
      const tick = setInterval(() => {
        progress[repo] = Math.min(100, progress[repo] + 7 + Math.round(Math.random() * 9));
        if (progress[repo] >= 100) {
          clearInterval(tick);
          delete progress[repo];
          installed.add(repo);
          toast(t("installed", { name: p.name }));
        }
        render();
      }, 110);
    } else if (running.has(repo)) {
      running.delete(repo);
      toast(t("stopped", { name: p.name }));
      render();
    } else {
      running.add(repo);
      toast(t("opened", { name: p.name }));
      render();
    }
  }

  root.addEventListener("click", (e) => {
    const target = e.target.closest("[data-act],[data-open],[data-back],[data-view]");
    if (!target) return;
    if (target.dataset.act) act(target.dataset.act);
    else if (target.dataset.open) { open = target.dataset.open; render(); detail.scrollTop = 0; }
    else if ("back" in target.dataset) { open = null; render(); }
    else if (target.dataset.view) { view = target.dataset.view; open = null; render(); }
  });

  window.HubDemo = {
    setLang(l) { lang = l === "en" ? "en" : "pl"; render(); },
    setOS(o) { os = o; render(); },
  };
  render();
})();
