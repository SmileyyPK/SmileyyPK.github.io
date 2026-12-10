<p align="center">
  <img src="assets/img/logo.svg" width="128" height="128" alt="Logo smileyy.">
</p>

<h1 align="center">smileyy. – portfolio</h1>

<p align="center">
  <b>Strona ze wszystkimi moimi aplikacjami na macOS i Windows.</b><br>
  Każda aplikacja z przyciskiem „Pobierz”, który sam wybiera plik dla Twojego systemu.
</p>

<p align="center">
  <a href="https://smileyypk.github.io"><img src="https://img.shields.io/badge/strona-smileyypk.github.io-ff2a3d" alt="smileyypk.github.io"></a>
  <img src="https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-bez%20frameworków-111" alt="HTML, CSS i JS bez frameworków">
  <img src="https://img.shields.io/badge/GitHub%20Pages-hosting-222?logo=github" alt="GitHub Pages">
  <img src="https://img.shields.io/badge/język-PL%20%7C%20EN-6B7280" alt="Polski i angielski">
  <img src="https://img.shields.io/badge/CDN-żadnych-2ea043" alt="Bez zewnętrznych CDN-ów">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencja-MIT-blue" alt="Licencja MIT"></a>
</p>

<p align="center">
  <a href="https://smileyypk.github.io/"><b>smileyypk.github.io</b></a> · wszystkie moje aplikacje w jednym miejscu
</p>

<p align="center">
  <img src="assets/img/og.png" width="720" alt="Podgląd strony smileyy.">
</p>

---

## W skrócie

| Co | Gdzie |
|---|---|
| **Nowa aplikacja na stronie** | wpis w [`assets/js/data.js`](assets/js/data.js) + ikona w `assets/icons/` |
| **Teksty po angielsku** | pole `en` w `data.js` i [`assets/js/i18n.js`](assets/js/i18n.js) |
| **Demo UsefulBara** | [`assets/js/demo.js`](assets/js/demo.js) |
| **Podgląd lokalnie** | `python3 -m http.server 8000` → http://localhost:8000 |

Czysty HTML, CSS i JavaScript: bez frameworków i bez budowania. Po wypchnięciu zmian GitHub Pages publikuje
stronę sam.

## Spis treści

- [Co jest na stronie](#co-jest-na-stronie)
- [Jak dodać projekt albo social](#jak-dodać-projekt-albo-social)
- [Jak powstają pliki do pobrania](#jak-powstają-pliki-do-pobrania)
- [Prywatność](#prywatność)
- [Struktura](#struktura)
- [Licencja](#licencja)

## Co jest na stronie

| | Element | Opis |
|---|---|---|
| ⬇️ | **Przyciski Pobierz** | Strona wykrywa system (macOS Apple Silicon / Intel, Windows) i podaje właściwy plik. |
| 🏷️ | **Wersja na żywo** | Numer wersji, data wydania i rozmiar pliku prosto z GitHub Releases. |
| 🗂️ | **Filtr** | Wszystkie / macOS / Windows. |
| ⚡ | **Demo UsefulBara** | Działa w przeglądarce: kalkulator, jednostki, minutnik, hasła, a kursy (NBP) i pogoda (Open-Meteo) na żywo. |
| 🛡️ | **Pierwsze uruchomienie** | Instrukcja dla Gatekeepera (macOS) i SmartScreen (Windows). |
| 🔒 | **Tabela prywatności** | Z czym łączy się każda aplikacja. |
| ❓ | **FAQ, o mnie, kontakt** | Najczęstsze pytania i sociale. |
| 🌍 | **PL / EN** | Przełącznik języka, domyślnie język przeglądarki. |

## Jak dodać projekt albo social

Wszystko jest w jednym pliku: [`assets/js/data.js`](assets/js/data.js).

- **Nowy projekt:** dopisz obiekt do `PROJECTS` i dodaj ikonę do `assets/icons/`. Pliki w Releases muszą się
  nazywać `<file>-macOS-AppleSilicon.zip`, `<file>-macOS-Intel.zip` i `<file>-Windows.exe` (albo
  `<file>-macOS.zip` przy `universal: true`). Takie nazwy tworzy workflow `release.yml` w każdym repozytorium.
- **Układ kart:** `featured: true` (wyróżnienie „Nowość”) i `wide: true` zajmują dwie kolumny. Dobierz je tak,
  żeby rzędy były pełne.
- **Sociale:** odkomentuj wpis w `SOCIALS` i wpisz swój link.
- **Teksty po angielsku:** opisy projektów są w polu `en` w `data.js`, a reszta strony w
  [`assets/js/i18n.js`](assets/js/i18n.js) (polski tekst jest w `index.html`, klucze łączy atrybut `data-i18n`).

## Jak powstają pliki do pobrania

Każda aplikacja ma w swoim repozytorium workflow `.github/workflows/release.yml`. Po wypchnięciu tagu
(`git tag v1.0.1 && git push --tags`) GitHub Actions buduje ją na macOS (Apple Silicon i Intel) i Windows,
sprawdza spakowaną wersję i dodaje pliki do Releases. Strona zawsze linkuje do najnowszego wydania
(`releases/latest/download/...`), więc nie trzeba jej zmieniać przy nowych wersjach.

## Prywatność

- Czcionki (Space Grotesk, JetBrains Mono) są w repozytorium, więc strona nie łączy się z Google Fonts ani
  innymi CDN-ami.
- Jedyne zapytania z przeglądarki: GitHub API (wersje aplikacji) oraz NBP i Open-Meteo w demie UsefulBara.
- Brak ciasteczek i statystyk odwiedzin. Wybrany system i język strona pamięta tylko w Twojej przeglądarce.

## Struktura

```
index.html            // treść strony (po polsku)
404.html              // strona „nie znaleziono”
assets/
├── css/style.css     // czarno-czerwony motyw
├── js/
│   ├── data.js       // projekty i sociale
│   ├── main.js       // karty, pobieranie, wykrywanie systemu, wersje z Releases
│   ├── i18n.js       // teksty po angielsku
│   └── demo.js       // demo UsefulBara
├── icons/            // ikony aplikacji (SVG)
├── fonts/            // Space Grotesk, JetBrains Mono (OFL)
└── img/              // logo, podgląd do udostępniania
```

## Licencja

[MIT](LICENSE): możesz używać, zmieniać i rozpowszechniać ten kod, jeśli zostawisz informację o autorze.

Czcionki [Space Grotesk](https://github.com/floriankarsten/space-grotesk) i
[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) są na licencji SIL Open Font License.

---

<p align="center">Zrobione przez <a href="https://smileyypk.github.io">Smileyy</a> · więcej aplikacji na <a href="https://smileyypk.github.io">smileyypk.github.io</a></p>
