# smileyy. – portfolio

Strona z moimi aplikacjami na macOS i Windows: **[smileyypk.github.io](https://smileyypk.github.io)**

![podgląd](assets/img/og.png)

## Co jest na stronie

- wszystkie projekty z przyciskami **Pobierz**: strona sama wykrywa system (macOS Apple Silicon / Intel, Windows) i podaje właściwy plik,
- wersja, data wydania i rozmiar pliku pobierane na żywo z GitHub Releases,
- filtr aplikacji (wszystkie / macOS / Windows),
- **demo UsefulBara** działające w przeglądarce – kalkulator, jednostki, minutnik, hasła, a kursy walut (NBP) i pogoda (Open-Meteo) na żywo,
- instrukcja pierwszego uruchomienia (Gatekeeper na macOS, SmartScreen na Windows),
- tabela prywatności: z czym łączy się każda aplikacja,
- najczęstsze pytania (FAQ), o mnie, kontakt i sociale,
- wersja polska i angielska (przełącznik PL / EN, język wybierany automatycznie z przeglądarki).

Czysty HTML, CSS i JavaScript: bez frameworków i bez budowania. Czcionki (Space Grotesk, JetBrains Mono – licencja OFL) są w repozytorium, więc strona nie łączy się z Google Fonts ani innymi CDN-ami.

## Jak dodać projekt albo social

Wszystko jest w jednym pliku: [`assets/js/data.js`](assets/js/data.js).

- **Nowy projekt:** dopisz obiekt do `PROJECTS` i dodaj ikonę do `assets/icons/`. Pliki do pobrania muszą mieć w Releases nazwy
  `<file>-macOS-AppleSilicon.zip`, `<file>-macOS-Intel.zip` i `<file>-Windows.exe` – takie nazwy tworzy workflow `release.yml` w każdym repozytorium.
- **Sociale:** odkomentuj wpis w `SOCIALS` i wpisz swój link.
- **Teksty po angielsku:** opisy projektów są w polu `en` w `data.js`, a reszta strony w [`assets/js/i18n.js`](assets/js/i18n.js)
  (polski tekst jest w `index.html`, klucze łączy atrybut `data-i18n`).
- **Demo UsefulBara:** [`assets/js/demo.js`](assets/js/demo.js).

## Podgląd lokalnie

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Jak powstają pliki do pobrania

Każda aplikacja ma w swoim repozytorium workflow `.github/workflows/release.yml`. Po wypchnięciu tagu
(`git tag v1.0.1 && git push --tags`) GitHub Actions buduje ją na macOS (Apple Silicon i Intel) i Windows,
sprawdza spakowaną wersję i dodaje pliki do Releases. Strona zawsze linkuje do najnowszego wydania
(`releases/latest/download/...`), więc nie trzeba jej zmieniać przy nowych wersjach.
