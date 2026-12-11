<p align="center">
  <img src="assets/img/logo.svg" width="128" height="128" alt="smileyy. logo">
</p>

<h1 align="center">smileyy. – portfolio</h1>

<p align="center">
  <b>A website with all my apps for macOS and Windows.</b><br>
  Every app has a “Download” button that picks the right file for your system.
</p>

<p align="center">
  <a href="https://smileyypk.github.io"><img src="https://img.shields.io/badge/site-smileyypk.github.io-ff2a3d" alt="smileyypk.github.io"></a>
  <img src="https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-no%20frameworks-111" alt="HTML, CSS and JS without frameworks">
  <img src="https://img.shields.io/badge/GitHub%20Pages-hosting-222?logo=github" alt="GitHub Pages">
  <img src="https://img.shields.io/badge/language-PL%20%7C%20EN-6B7280" alt="Polish and English">
  <img src="https://img.shields.io/badge/CDN-none-2ea043" alt="No external CDNs">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://smileyypk.github.io/"><b>smileyypk.github.io</b></a> · all my apps in one place
</p>

<p align="center">
  <img src="assets/img/og.png" width="720" alt="Preview of the smileyy. website">
</p>

---

## At a glance

| What | Where |
|---|---|
| **New app on the site** | entry in [`assets/js/data.js`](assets/js/data.js) + icon in `assets/icons/` |
| **English texts** | `en` field in `data.js` and [`assets/js/i18n.js`](assets/js/i18n.js) |
| **UsefulBar demo** | [`assets/js/demo.js`](assets/js/demo.js) |
| **Local preview** | `python3 -m http.server 8000` → http://localhost:8000 |

Plain HTML, CSS and JavaScript: no frameworks and no build step. After a push, GitHub Pages publishes the site
on its own.

## Contents

- [What's on the site](#whats-on-the-site)
- [Adding a project or a social link](#adding-a-project-or-a-social-link)
- [Where the downloads come from](#where-the-downloads-come-from)
- [Privacy](#privacy)
- [Structure](#structure)
- [License](#license)

## What's on the site

| | Element | Description |
|---|---|---|
| ⬇️ | **Download buttons** | The site detects your system (macOS Apple Silicon / Intel, Windows) and offers the right file. |
| 🏷️ | **Live version** | Version number, release date and file size straight from GitHub Releases. |
| 🗂️ | **Filter** | All / macOS / Windows. |
| ⚡ | **UsefulBar demo** | Runs in the browser: calculator, units, timer, passwords, plus live exchange rates (NBP) and weather (Open-Meteo). |
| 🛡️ | **First launch** | Instructions for Gatekeeper (macOS) and SmartScreen (Windows). |
| 🔒 | **Privacy table** | What each app connects to. |
| ❓ | **FAQ, about, contact** | Common questions, GitHub and Discord (click to copy the username). |
| 🌍 | **PL / EN** | Language switch, defaults to the browser's language. |

## Adding a project or a social link

Everything lives in one file: [`assets/js/data.js`](assets/js/data.js).

- **New project:** add an object to `PROJECTS` and an icon to `assets/icons/`. Release files must be named
  `<file>-macOS-AppleSilicon.zip`, `<file>-macOS-Intel.zip` and `<file>-Windows.exe` (or
  `<file>-macOS.zip` with `universal: true`). The `release.yml` workflow in each repository produces these names.
- **Card layout:** `featured: true` (“New” highlight) and `wide: true` span two columns. Pick them so that rows
  stay full.
- **Social links:** add an entry to `SOCIALS` with `url`, or with `copy: true` and no `url` to make a chip that
  copies the handle (used for Discord).
- **English texts:** project descriptions are in the `en` field in `data.js`, the rest of the site is in
  [`assets/js/i18n.js`](assets/js/i18n.js) (the Polish text is in `index.html`; the `data-i18n` attribute links the keys).

## Where the downloads come from

Every app has a `.github/workflows/release.yml` workflow in its repository. After a tag is pushed
(`git tag v1.0.1 && git push --tags`), GitHub Actions builds it for macOS (Apple Silicon and Intel) and Windows,
tests the packaged app and attaches the files to Releases. The site always links to the latest release
(`releases/latest/download/...`), so it doesn't need changes for new versions.

## Privacy

- The fonts (Space Grotesk, JetBrains Mono) are in the repository, so the site doesn't connect to Google Fonts or
  any other CDN.
- The only requests from the browser: the GitHub API (app versions), and NBP and Open-Meteo in the UsefulBar demo.
- No cookies and no visitor analytics. The chosen system and language are remembered only in your browser.

## Structure

```
index.html            // page content (Polish)
404.html              // “not found” page
assets/
├── css/style.css     // black-and-red theme
├── js/
│   ├── data.js       // projects and social links
│   ├── main.js       // cards, downloads, system detection, versions from Releases
│   ├── i18n.js       // English texts
│   └── demo.js       // UsefulBar demo
├── icons/            // app icons (SVG)
├── fonts/            // Space Grotesk, JetBrains Mono (OFL)
└── img/              // logo, social preview image
```

## License

[MIT](LICENSE): you can use, change and share this code as long as you keep the author notice.

The [Space Grotesk](https://github.com/floriankarsten/space-grotesk) and
[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) fonts are licensed under the SIL Open Font License.

---

<p align="center">Made by <a href="https://smileyypk.github.io">Smileyy</a> · more apps at <a href="https://smileyypk.github.io">smileyypk.github.io</a></p>
