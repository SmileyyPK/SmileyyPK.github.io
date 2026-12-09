/* ==========================================================================
   Dane strony – tu dopisujesz nowe projekty i sociale.
   ========================================================================== */

const GITHUB_USER = "SmileyyPK";

/* Sociale. Odkomentuj i uzupełnij, a pojawią się w sekcji Kontakt.
   icon: github | instagram | tiktok | youtube | discord | x | linkedin | mail */
const SOCIALS = [
  { label: "GitHub", handle: "@SmileyyPK", url: "https://github.com/SmileyyPK", icon: "github" },
  // { label: "Instagram", handle: "@twoj_nick", url: "https://instagram.com/twoj_nick", icon: "instagram" },
  // { label: "TikTok", handle: "@twoj_nick", url: "https://www.tiktok.com/@twoj_nick", icon: "tiktok" },
  // { label: "YouTube", handle: "@twoj_kanal", url: "https://youtube.com/@twoj_kanal", icon: "youtube" },
  // { label: "Discord", handle: "twoj_nick", url: "https://discord.com/users/ID", icon: "discord" },
];

/* Projekty.
   file      – początek nazwy pliku w Releases, np. "UsefulBar" -> UsefulBar-Windows.exe
   platforms – mac-arm (Apple Silicon), mac-intel, win
   universal – true, gdy na Maca jest jeden plik dla obu procesorów (<file>-macOS.zip) */
const PROJECTS = [
  {
    repo: "UsefulBar",
    name: "UsefulBar",
    file: "UsefulBar",
    icon: "assets/icons/usefulbar.svg",
    tagline: "Pasek szybkich akcji jak Spotlight albo Raycast. Jeden skrót i wpisujesz polecenie.",
    features: [
      "<code>calc 15% z 240</code>, <code>kurs eur</code>, <code>pogoda</code>, <code>timer 10m</code>",
      "14 wtyczek: notatki, hasła, jednostki, schowek, losowanie…",
      "Własne wtyczki w Pythonie – wrzucasz plik i działa",
    ],
    tech: ["Python", "PySide6", "Qt"],
    hotkey: { mac: "⌥ Spacja", win: "Alt + Spacja" },
    platforms: ["mac-arm", "mac-intel", "win"],
    featured: true,
  },
  {
    repo: "MacFriend",
    name: "MacFriend",
    file: "MacFriend",
    icon: "assets/icons/macfriend.svg",
    tagline: "Pikselowy smoczek Iskra mieszka nad Dockiem i opowiada ciekawostki o świecie.",
    features: [
      "Pixel art z klatkowymi animacjami",
      "Ok. 90 ciekawostek po polsku, bez powtórek",
      "Edytor wyglądu i stroje na każdą porę roku",
    ],
    tech: ["Swift", "SwiftUI", "AppKit"],
    platforms: ["mac-arm", "mac-intel"],
    universal: true,
    note: "Wymaga macOS 14 Sonoma lub nowszego.",
  },
  {
    repo: "schowek",
    name: "Schowek",
    file: "Schowek",
    icon: "assets/icons/schowek.svg",
    tagline: "Menedżer schowka z historią. Pamięta tekst i obrazki, które skopiujesz.",
    features: [
      "Historia 100 wpisów z wyszukiwaniem na żywo",
      "Przypinanie ulubionych i filtry",
      "Ignoruje hasła z menedżerów haseł",
    ],
    tech: ["Python", "customtkinter", "SQLite"],
    hotkey: { mac: "⌃⌘V", win: "Ctrl + Alt + V" },
    platforms: ["mac-arm", "mac-intel", "win"],
  },
  {
    repo: "tlumacz",
    name: "Tłumacz",
    file: "Tlumacz",
    icon: "assets/icons/tlumacz.svg",
    tagline: "Zaznacz tekst w dowolnym programie, wciśnij skrót i masz tłumaczenie przy kursorze.",
    features: [
      "Angielski ⇄ polski, język wykrywany sam",
      "Definicje pojedynczych słów z Wiktionary",
      "7 języków docelowych, bez kont i kluczy API",
    ],
    tech: ["Python", "Tkinter", "WinAPI / Quartz"],
    hotkey: { mac: "⌃⌘T", win: "Ctrl + Alt + T" },
    platforms: ["mac-arm", "mac-intel", "win"],
    note: "Na macOS poprosi o zgodę w Dostępności, żeby skopiować zaznaczenie.",
  },
  {
    repo: "zastepstwa",
    name: "Zastępstwa",
    file: "Zastepstwa",
    icon: "assets/icons/zastepstwa.svg",
    tagline: "Zastępstwa i odwołane lekcje z Librusa prosto na Twojego Discorda.",
    features: [
      "Sprawdza plan co 15 min – 2 godz.",
      "Kolorowe powiadomienia przez webhook",
      "Hasło w systemowym pęku kluczy, nie w pliku",
    ],
    tech: ["Python", "BeautifulSoup", "customtkinter"],
    platforms: ["mac-arm", "mac-intel", "win"],
  },
  {
    repo: "sprzatacz",
    name: "Sprzątacz",
    file: "Sprzatacz",
    icon: "assets/icons/sprzatacz.svg",
    tagline: "Porządek w folderze Pobrane: sortuje pliki według typu i usuwa stare instalatory.",
    features: [
      "PDF-y, zdjęcia, archiwa i dokumenty w osobnych folderach",
      "Najpierw podgląd, potem zgoda – nic nie znika przypadkiem",
      "Tryb w tle pilnuje porządku na bieżąco",
    ],
    tech: ["Python", "watchdog", "CLI"],
    platforms: ["mac-arm", "mac-intel", "win"],
    note: "Działa w oknie terminala – po uruchomieniu prowadzi krok po kroku.",
    wide: true,
  },
];

const PLATFORMS = {
  "mac-arm": { label: "macOS", sub: "Apple Silicon", short: "Mac M1+", suffix: "-macOS-AppleSilicon.zip" },
  "mac-intel": { label: "macOS", sub: "Intel", short: "Mac Intel", suffix: "-macOS-Intel.zip" },
  win: { label: "Windows", sub: "10 / 11", short: "Windows", suffix: "-Windows.exe" },
};
