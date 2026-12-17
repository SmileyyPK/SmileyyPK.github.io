/* ==========================================================================
   Dane strony – tu dopisujesz nowe projekty i sociale.
   Teksty po angielsku są w polu `en` każdego projektu.
   ========================================================================== */

const GITHUB_USER = "SmileyyPK";

/* Sociale. Odkomentuj i uzupełnij, a pojawią się w sekcji Kontakt.
   Bez url, z copy: true – kliknięcie kopiuje handle (np. nick na Discordzie).
   icon: github | instagram | tiktok | youtube | discord | x | linkedin | mail */
const SOCIALS = [
  { label: "GitHub", handle: "@SmileyyPK", url: "https://github.com/SmileyyPK", icon: "github" },
  // { label: "Instagram", handle: "@twoj_nick", url: "https://instagram.com/twoj_nick", icon: "instagram" },
  // { label: "TikTok", handle: "@twoj_nick", url: "https://www.tiktok.com/@twoj_nick", icon: "tiktok" },
  // { label: "YouTube", handle: "@twoj_kanal", url: "https://youtube.com/@twoj_kanal", icon: "youtube" },
  // Discord bez linku: kliknięcie kopiuje nick do schowka.
  { label: "Discord", handle: "smileyy_ong", copy: true, icon: "discord" },
];

/* SmileyyHub – biblioteka wszystkich aplikacji (osobna sekcja HUB nad projektami).
   keys: główny skrót każdego modułu w demo (mac, win, opis pl, opis en); null = obsługa z menu. */
const HUB = {
  repo: "SmileyyHub",
  file: "SmileyyHub",
  icon: "assets/icons/smileyyhub.svg",
  platforms: ["mac-arm", "mac-intel", "win"],
  hues: {
    PocketDeck: "#ff2a3d",
    Downloadly: "#ff2a3d", SeeTheMusic: "#a855f7", Repopolis: "#22d3ee", MacFriend: "#fb923c", UsefulBar: "#3b82f6",
    FastQR: "#22c55e", Clipzy: "#facc15", TranslateIT: "#ec4899", ClassPing: "#818cf8", SweepIT: "#2dd4bf",
    WhatsRunning: "#84cc16", NetLens: "#0ea5e9", RetroHubby: "#ff2a3d",
  },
  keys: {
    PocketDeck: null,
    Downloadly: ["⌘V", "Ctrl+V", "Wklej link do filmu", "Paste a video link"],
    SeeTheMusic: ["⌘O", "Ctrl+O", "Wybierz utwór", "Choose a track"],
    Repopolis: null,
    MacFriend: ["2× klik", "2× klik", "Radosne podskoki smoczka", "Happy dragon hops", "Double-click"],
    UsefulBar: ["⌥Space", "Alt+Space", "Pokaż pasek poleceń", "Show the command bar"],
    FastQR: ["⌃⌥Q", "Ctrl+Alt+Q", "Schowek zamienia się w kod QR", "Clipboard becomes a QR code"],
    Clipzy: ["⌃⌘V", "Ctrl+Alt+V", "Historia schowka", "Clipboard history"],
    TranslateIT: ["⌃⌘T", "Ctrl+Alt+T", "Przetłumacz zaznaczony tekst", "Translate the selection"],
    ClassPing: null,
    SweepIT: ["⌘Z", "Ctrl+Z", "Cofnij ostatnie sprzątanie", "Undo the last cleanup"],
    WhatsRunning: ["⌘1", "Ctrl+1", "Co teraz obciąża komputer", "What loads the computer right now"],
    NetLens: ["⌘R", "Ctrl+R", "Skanuj sieć w poszukiwaniu urządzeń", "Scan the network for devices"],
    RetroHubby: null,
  },
  sizes: { PocketDeck: 23, Downloadly: 85, SeeTheMusic: 39, Repopolis: 20, MacFriend: 2, UsefulBar: 42, FastQR: 2, Clipzy: 19,
           TranslateIT: 21, ClassPing: 20, SweepIT: 17, WhatsRunning: 31, NetLens: 35, RetroHubby: 10 },
};

/* Projekty.
   file      – początek nazwy pliku w Releases, np. "UsefulBar" -> UsefulBar-Windows.exe
   platforms – mac-arm (Apple Silicon), mac-intel, win
   universal – true, gdy na Maca jest jeden plik dla obu procesorów (<file>-macOS.zip)
   demo      – true, gdy na stronie jest działające demo (przycisk „Wypróbuj”)
   net       – z czym aplikacja łączy się przez internet (sekcja Prywatność); [] = offline */
const PROJECTS = [
  {
    repo: "PocketDeck", name: "PocketDeck", file: "PocketDeck", icon: "assets/icons/pocketdeck.svg",
    tagline: "Steruj komputerem z telefonu. Ułóż własny panel do prezentacji, muzyki i pracy.",
    features: [
      "Parowanie kodem QR i osobne uprawnienia dla maksymalnie 16 urządzeń",
      "Sterowanie Keynote na Macu i PowerPointem na Windowsie",
      "Pad z układem Xbox lub PlayStation, dwoma drążkami i obsługą wielodotyku",
      "Makra, widżety systemowe, stoper i Pomodoro",
      "Edytor na telefonie i komputerze, profile dopasowane do aplikacji",
    ],
    tech: ["Python", "JavaScript", "HTML", "CSS"],
    platforms: ["mac-arm", "mac-intel", "win"],
    note: "Wersja 2.0 RC2. Używaj zaufanej sieci prywatnej. Pad, makra, gładzik i zapamiętywanie urządzeń wymagają HTTPS. Wirtualny pad na Windows wymaga ViGEmBus. Na Macu HID jest eksperymentalny. Oba systemy obsługują DSU i klawiaturę.",
    net: [
      { service: "Sieć lokalna", en_service: "Local network", pl: "sterowanie przez HTTP lub HTTPS", en: "controls over HTTP or HTTPS" },
      { service: "Spotify, OBS, Home Assistant", pl: "opcjonalne integracje", en: "optional integrations" },
    ],
    privacy: { pl: "Podstawowe funkcje działają bez konta. Bez certyfikatu ruch HTTP jest nieszyfrowany.", en: "Core features need no account. Without a certificate HTTP traffic is unencrypted." },
    en: {
      tagline: "Control your computer from your phone. Build a panel for presentations, music and everyday work.",
      features: [
        "QR pairing and separate permissions for up to 16 devices",
        "Keynote on Mac and PowerPoint on Windows",
        "Xbox or PlayStation layout with two sticks and multi-touch controls",
        "Macros, system widgets, stopwatch and Pomodoro",
        "Edit on your phone or computer and switch profiles by active app",
      ],
      note: "Version 2.0 RC2. Use a trusted private network. Gamepad, macros, touchpad and remembered devices require HTTPS. Virtual controllers on Windows require ViGEmBus. Mac HID is experimental. Both systems support DSU and keyboard output.",
    },
  },
  {
    repo: "Downloadly",
    name: "Downloadly",
    file: "Downloadly",
    icon: "assets/icons/downloadly.svg",
    tagline: "Filmy i muzyka z YouTube jako MP3, MP4, OGG albo WAV. Wklejasz link albo szukasz po nazwie, wybierasz format i gotowe.",
    features: [
      "Wyszukiwanie bez linku, podgląd filmu, wybór jakości (do 320 kb/s albo 1080p i wyżej)",
      "Tylko fragment od–do, napisy .srt obok MP4, wyrównana głośność MP3",
      "Kolejka, całe playlisty, okładka i tagi; ffmpeg w środku",
    ],
    tech: ["Python", "yt-dlp", "ffmpeg"],
    platforms: ["mac-arm", "mac-intel", "win"],
    featured: true,
    net: [
      { service: "YouTube", pl: "wyszukiwanie, informacje o filmie, miniatura, napisy i sam plik", en: "search, video details, thumbnail, subtitles and the file itself" },
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: {
      pl: "Bez logowania i statystyk. Konwersja odbywa się na Twoim komputerze.",
      en: "No sign-in, no analytics. Conversion happens on your computer.",
    },
    en: {
      tagline: "Videos and music from YouTube as MP3, MP4, OGG or WAV. Paste a link or search by name, pick a format, done.",
      features: [
        "Search without a link, video preview, choice of quality (up to 320 kb/s or 1080p and above)",
        "Just a clip from–to, .srt subtitles next to MP4, normalized MP3 loudness",
        "Queue, whole playlists, cover art and tags; ffmpeg built in",
      ],
    },
  },
  {
    repo: "SeeTheMusic",
    name: "See The Music",
    file: "SeeTheMusic",
    icon: "assets/icons/seethemusic.svg",
    tagline: "Utwór muzyczny jako plakat do druku: tempo, tonacja i energia zamienione w krajobraz.",
    features: [
      "Góry z pasm częstotliwości, słońce w najgłośniejszym momencie",
      "Kolory z tonacji, nastrój z tempa i energii",
      "PNG i PDF w 300 dpi (A4–50×70 cm) albo wektorowe SVG",
    ],
    tech: ["Python", "numpy", "PySide6"],
    platforms: ["mac-arm", "mac-intel", "win"],
    net: [
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: { pl: "Działa bez internetu. Utwór jest analizowany tylko na Twoim komputerze.", en: "Works without the internet. The song is analysed only on your computer." },
    en: {
      tagline: "A song as a printable poster: tempo, key and energy turned into a landscape.",
      features: [
        "Mountains from frequency bands, the sun at the loudest moment",
        "Colours from the key, mood from tempo and energy",
        "PNG and PDF at 300 dpi (A4–50×70 cm) or vector SVG",
      ],
    },
  },
  {
    repo: "Repopolis",
    name: "Repopolis",
    file: "Repopolis",
    icon: "assets/icons/kodopolis.svg",
    tagline: "Kod z GitHuba jako miasto 3D na tapecie. Pliki to budynki, wysokość to linie, kolor to liczba zmian.",
    features: [
      "Wpisujesz login i powstaje miasto ze wszystkich jego publicznych repozytoriów",
      "Animowana tapeta pod ikonami pulpitu, na każdym monitorze",
      "Wszystkie ustawienia w pasku menu (Mac) albo w zasobniku (Windows)",
    ],
    tech: ["Python", "Three.js", "dulwich"],
    platforms: ["mac-arm", "mac-intel", "win"],
    wide: true,
    note: "Pobiera publiczne repozytoria z GitHuba i liczy wszystko na Twoim komputerze.",
    net: [
      { service: "GitHub", pl: "lista publicznych repozytoriów, ich kod i sprawdzenie, czy jest nowa wersja", en: "the list of public repositories, their code and a check for a new version" },
    ],
    privacy: {
      pl: "Czyta tylko publiczne dane. Opcjonalny token zostaje na Twoim komputerze.",
      en: "Reads only public data. The optional token stays on your computer.",
    },
    en: {
      tagline: "Your GitHub code as a 3D city wallpaper. Files are buildings, height is lines, colour is how often they change.",
      features: [
        "Type a username and get a city built from all of its public repositories",
        "Animated wallpaper under your desktop icons, on every monitor",
        "All settings in the menu bar (Mac) or the system tray (Windows)",
      ],
      note: "Downloads public repositories from GitHub and does all the counting on your computer.",
    },
  },
  {
    repo: "MacFriend",
    name: "MacFriend",
    file: "MacFriend",
    icon: "assets/icons/macfriend.svg",
    tagline: "Pikselowy smoczek Spark mieszka nad Dockiem albo paskiem zadań, opowiada ciekawostki i przypomina o przerwach.",
    features: [
      "Pixel art z klatkowymi animacjami",
      "Przypomina o wodzie i przerwie od ekranu",
      "Ok. 90 ciekawostek (PL i EN) i Twoje własne z pliku",
      "Edytor wyglądu, stroje na pory roku, piżamka i urodziny",
    ],
    tech: ["Swift", "Python", "Qt"],
    platforms: ["mac-arm", "mac-intel", "win"],
    universal: true,
    note: "Na macOS wymaga wersji 14 Sonoma lub nowszej.",
    net: [
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: { pl: "Działa bez internetu. Twoje dane zostają na komputerze.", en: "Works without the internet. Your data stays on your computer." },
    en: {
      tagline: "Spark, a pixel-art dragon, lives above your Dock or taskbar, tells fun facts and reminds you to take breaks.",
      features: [
        "Pixel art with frame-by-frame animations",
        "Reminds you to drink water and take screen breaks",
        "About 90 fun facts (Polish and English) plus your own from a file",
        "Look editor, seasonal outfits, pyjamas and birthdays",
      ],
      note: "On macOS it needs version 14 Sonoma or newer.",
    },
  },
  {
    repo: "UsefulBar",
    name: "UsefulBar",
    file: "UsefulBar",
    icon: "assets/icons/usefulbar.svg",
    tagline: "Pasek szybkich akcji jak Spotlight albo Raycast. Jeden skrót i wpisujesz polecenie.",
    features: [
      "<code>calc 15% z 240</code>, <code>kurs eur</code>, <code>pogoda</code>, <code>timer 10m</code>",
      "Tłumacz w pasku (<code>tl hello</code>) i strefy czasowe (<code>czas tokio</code>, <code>15:00 nowy jork na pl</code>)",
      "16 wtyczek: notatki, hasła, jednostki, schowek, losowanie…",
      "Własne wtyczki w Pythonie – wrzucasz plik i działa",
    ],
    tech: ["Python", "PySide6", "Qt"],
    hotkey: { mac: "⌥ Spacja", win: "Alt + Spacja", macEn: "⌥ Space", winEn: "Alt + Space" },
    platforms: ["mac-arm", "mac-intel", "win"],
    wide: true,
    demo: true,
    net: [
      { service: "NBP", pl: "kursy walut po wpisaniu „kurs”", en: "exchange rates when you type “kurs”" },
      { service: "Open-Meteo", pl: "pogoda po wpisaniu „pogoda”", en: "weather when you type “pogoda”" },
      { service: "MyMemory", pl: "tekst wpisany po „tl” do przetłumaczenia", en: "the text you type after “tl”, to translate it" },
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: {
      pl: "Pozostałe 13 wtyczek działa bez internetu, także strefy czasowe. Wyszukiwarki otwierają się w Twojej przeglądarce.",
      en: "The other 13 plugins work without the internet, time zones included. Web searches open in your own browser.",
    },
    en: {
      tagline: "A quick-action bar like Spotlight or Raycast. One shortcut, then type a command.",
      features: [
        "<code>calc 15% z 240</code>, <code>kurs eur</code>, <code>pogoda</code>, <code>timer 10m</code>",
        "Translator in the bar (<code>tl hello</code>) and time zones (<code>czas tokio</code>, <code>15:00 nowy jork na pl</code>)",
        "16 plugins: notes, passwords, units, clipboard, random picks…",
        "Your own plugins in Python – drop in a file and it works",
      ],
    },
  },
  {
    repo: "FastQR",
    name: "FastQR",
    file: "FastQR",
    icon: "assets/icons/fastqr.svg",
    tagline: "Kody QR pod skrótem: link ze schowka od razu staje się kodem, a drugi skrót skanuje kod z ekranu.",
    features: [
      "Jeden skrót tworzy kod ze schowka, drugi odczytuje kod z ekranu",
      "Kopiowanie jako obrazek, zapis PNG, przeciąganie do innych aplikacji",
      "Rozpoznaje linki, e-maile, telefony i sieci Wi-Fi",
    ],
    tech: ["Swift", "Python", "zxing-cpp"],
    hotkey: { mac: "⌃⌥Q", win: "Ctrl + Alt + Q" },
    platforms: ["mac-arm", "mac-intel", "win"],
    universal: true,
    note: "Na macOS wymaga wersji 14 Sonoma lub nowszej i do skanowania poprosi o zgodę na nagrywanie ekranu.",
    net: [
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: {
      pl: "Kody tworzy i odczytuje bez internetu. Zrzut ekranu do skanowania zostaje w pamięci i nigdzie nie jest zapisywany.",
      en: "Creates and reads codes without the internet. The screen capture used for scanning stays in memory and is never saved.",
    },
    en: {
      tagline: "QR codes on a shortcut: a copied link instantly becomes a code, and a second shortcut scans a code on your screen.",
      features: [
        "One shortcut makes a code from the clipboard, another reads a code on screen",
        "Copy as an image, save as PNG, drag into other apps",
        "Recognises links, e-mails, phone numbers and Wi-Fi networks",
      ],
      note: "On macOS it needs version 14 Sonoma or newer and asks for Screen Recording permission to scan.",
    },
  },
  {
    repo: "Clipzy",
    name: "Clipzy",
    file: "Clipzy",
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
    wide: true,
    net: [
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: { pl: "Działa bez internetu. Historia zostaje na Twoim komputerze.", en: "Works without the internet. Your history stays on your computer." },
    en: {
      tagline: "A clipboard manager with history. Remembers the text and images you copy.",
      features: [
        "History of 100 items with live search",
        "Pin favourites and filter",
        "Ignores passwords from password managers",
      ],
    },
  },
  {
    repo: "TranslateIT",
    name: "TranslateIT",
    file: "TranslateIT",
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
    net: [
      { service: "MyMemory", pl: "tłumaczenie zaznaczonego tekstu", en: "translating the selected text" },
      { service: "Wiktionary", pl: "definicje pojedynczych słów", en: "definitions of single words" },
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: {
      pl: "Wysyła tylko tekst, który sam zaznaczysz i przetłumaczysz skrótem.",
      en: "Sends only the text you select and translate with the shortcut.",
    },
    en: {
      tagline: "Select text in any app, press a shortcut and get a translation next to your cursor.",
      features: [
        "English ⇄ Polish, language detected automatically",
        "Single-word definitions from Wiktionary",
        "7 target languages, no accounts or API keys",
      ],
      note: "On macOS it asks for Accessibility permission to copy the selection.",
    },
  },
  {
    repo: "ClassPing",
    name: "ClassPing",
    file: "ClassPing",
    icon: "assets/icons/zastepstwa.svg",
    tagline: "Zastępstwa i odwołane lekcje z Librusa prosto na Twojego Discorda.",
    features: [
      "Sprawdza plan co 15 min – 2 godz.",
      "Kolorowe powiadomienia przez webhook",
      "Hasło w systemowym pęku kluczy, nie w pliku",
    ],
    tech: ["Python", "BeautifulSoup", "customtkinter"],
    platforms: ["mac-arm", "mac-intel", "win"],
    net: [
      { service: "Librus", pl: "logowanie i plan lekcji", en: "signing in and the timetable" },
      { service: "Discord", pl: "powiadomienia przez Twój webhook", en: "notifications via your webhook" },
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: {
      pl: "Hasło trzyma w pęku kluczy systemu. Nie jest aplikacją firmy Librus.",
      en: "The password lives in the system keychain. Not an official Librus app.",
    },
    en: {
      tagline: "Substitutions and cancelled lessons from Librus, straight to your Discord.",
      features: [
        "Checks the timetable every 15 min – 2 h",
        "Colourful notifications via webhook",
        "Password in the system keychain, not in a file",
      ],
    },
  },
  {
    repo: "SweepIT",
    name: "SweepIT",
    file: "SweepIT",
    icon: "assets/icons/sprzatacz.svg",
    tagline: "Porządek w Pobranych i na Pulpicie: sortuje pliki według typu i Twoich reguł, a całe sprzątanie cofniesz jednym kliknięciem.",
    features: [
      "Własne reguły, np. „faktura*.pdf → Dokumenty/Faktury”, i zdjęcia w folderach Rok/Miesiąc",
      "Stare instalatory i duplikaty trafiają do kosza, a nie znikają na zawsze",
      "Przycisk „Cofnij” odwraca ostatnie sprzątanie jednym kliknięciem",
      "Kilka folderów naraz i tryb w tle, który pilnuje porządku na bieżąco",
    ],
    tech: ["Python", "customtkinter", "watchdog", "send2trash"],
    platforms: ["mac-arm", "mac-intel", "win"],
    note: "Zwykłe okno: wybierasz foldery, oglądasz podgląd i klikasz „Posprzątaj”. Dla zaawansowanych jest też wersja do terminala.",
    net: [
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: { pl: "Działa bez internetu. Twoje dane zostają na komputerze.", en: "Works without the internet. Your data stays on your computer." },
    en: {
      tagline: "Tidies your Downloads and Desktop: sorts files by type and your own rules, and undoes a whole cleanup in one click.",
      features: [
        "Custom rules like “invoice*.pdf → Documents/Invoices” and photos in Year/Month folders",
        "Old installers and duplicates go to the trash instead of being deleted for good",
        "An “Undo” button reverses the last cleanup in one click",
        "Several folders at once and a background mode that keeps things tidy as you go",
      ],
      note: "A regular window: pick your folders, check the preview and click “Clean up”. Power users can also run it from the terminal.",
    },
  },
  {
    repo: "WhatsRunning",
    name: "WhatsRunning",
    file: "WhatsRunning",
    icon: "assets/icons/whatsrunning.svg",
    tagline: "Monitor aktywności, który pamięta: CPU, GPU, pamięć, dyski i sieć na żywo, historia każdej aplikacji, nagłe skoki, alerty i oś czasu z 24 godzin.",
    features: [
      "CPU z każdym rdzeniem, GPU i pamięć GPU, RAM, dyski i sieć na żywo; tabela wszystkich procesów albo aplikacji",
      "Wykrywa aplikacje, które nagle zużywają dużo więcej niż zwykle, i alerty typu „90% CPU przez 30 s”",
      "Oś czasu: co obciążało komputer w ostatniej godzinie, dobie albo tygodniu; eksport do CSV i JSON",
      "Pokazuje programy uruchamiane z systemem i zauważa nowe",
    ],
    tech: ["Python", "PySide6", "psutil", "SQLite", "IOKit", "WinAPI"],
    platforms: ["mac-arm", "mac-intel", "win"],
    note: "Po zamknięciu okna dalej obserwuje z paska menu (Mac) albo zasobnika (Windows) i zapisuje historię.",
    net: [
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: { pl: "Działa bez internetu. Historia zostaje w pliku na Twoim komputerze.", en: "Works without the internet. History stays in a file on your computer." },
    en: {
      tagline: "An activity monitor that remembers: live CPU, GPU, memory, disks and network, every app's history, sudden spikes, alerts and a 24-hour timeline.",
      features: [
        "Live CPU with every core, GPU and GPU memory, RAM, disks and network; a table of every process or app",
        "Spots apps that suddenly use far more than usual, and alerts like “90% CPU for 30 s”",
        "Timeline: what loaded the computer in the last hour, day or week; export to CSV and JSON",
        "Lists programs that start with the computer and notices new ones",
      ],
      note: "When the window is closed it keeps watching from the menu bar (Mac) or tray (Windows) and records history.",
    },
  },
  {
    repo: "NetLens",
    name: "NetLens",
    file: "NetLens",
    icon: "assets/icons/netlens.svg",
    tagline: "Analizator sieci, który pamięta, kiedy internet padł i kto był wtedy w sieci. Więcej niż zwykły speedtest.",
    features: [
      "Wszystkie urządzenia w sieci z IP, MAC, producentem, nazwą i rodzajem; powiadomienie o nowym urządzeniu",
      "Mapa sieci, opóźnienie i utrata pakietów do routera i internetu na żywo, wykrywanie awarii",
      "Test prędkości z opóźnieniem pod obciążeniem i oceną bufferbloat, test serwerów DNS, traceroute",
      "Oś czasu sieci: kiedy były problemy i które urządzenia wtedy działały; eksport do CSV",
    ],
    tech: ["Python", "PySide6", "Scapy", "sockets", "SQLite"],
    platforms: ["mac-arm", "mac-intel", "win"],
    note: "Bez uprawnień administratora. Po zamknięciu okna dalej obserwuje z paska menu (Mac) albo zasobnika (Windows).",
    net: [
      { service: "Twoja sieć lokalna", pl: "router i urządzenia: ping, ARP, Bonjour, UPnP, NetBIOS", en: "router and devices: ping, ARP, Bonjour, UPnP, NetBIOS", en_service: "Your local network" },
      { service: "1.1.1.1 i 8.8.8.8", pl: "małe pingi do pomiaru opóźnienia internetu", en: "small pings to measure the internet delay", en_service: "1.1.1.1 and 8.8.8.8" },
      { service: "Cloudflare", pl: "test prędkości (speed.cloudflare.com)", en: "speed test (speed.cloudflare.com)" },
      { service: "Serwery DNS", pl: "test DNS: publiczne resolvery i Twój router", en: "DNS test: public resolvers and your router", en_service: "DNS servers" },
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: { pl: "Historia zostaje w pliku na Twoim komputerze. Bez konta i statystyk; NetLens tylko mierzy.", en: "History stays in a file on your computer. No account, no analytics; NetLens only measures." },
    en: {
      tagline: "A network analyzer that remembers when your internet failed and who was online at the time. More than a regular speed test.",
      features: [
        "Every device on your network with IP, MAC, maker, name and kind; a notification for new devices",
        "Network map, live delay and packet loss to the router and the internet, outage detection",
        "Speed test with delay under load and a bufferbloat grade, DNS server test, traceroute",
        "Network Timeline: when problems happened and which devices were online; CSV export",
      ],
      note: "No administrator rights needed. With the window closed it keeps watching from the menu bar (Mac) or tray (Windows).",
    },
  },
  {
    repo: "RetroHubby", name: "RetroHubby", file: "RetroHubby", icon: "assets/icons/retrohubby.svg",
    tagline: "Gry imprezowe na dużym ekranie, a telefony są kontrolerami. Znajomi skanują kod QR i grają w przeglądarce.",
    features: [
      "Dołączanie kodem QR, bez instalowania aplikacji na telefonie (Android i iPhone)",
      "Lobby z awatarami rysowanymi palcem, od 2 do 8 graczy, automatyczny powrót po zablokowaniu telefonu",
      "Dziewięć gier, m.in. Retrollion (najrzadsze odpowiedzi), Junk Auction (licytacja z blefem), Zoom Out (zdjęcia) i PanicRoom (kooperacja); maraton wybranych gier w dowolnej kolejności i do 16 graczy",
      "Wyniki rundy, podium, wyróżnienia i wyniki całego wieczoru; nowe pytania przy każdym spotkaniu",
    ],
    tech: ["Python", "WebSocket", "JavaScript", "HTML", "CSS"],
    platforms: ["mac-arm", "mac-intel", "win"],
    note: "Telefony i komputer muszą być w tej samej sieci Wi-Fi. Do gry internet niepotrzebny.",
    net: [
      { service: "Sieć lokalna", en_service: "Local network", pl: "telefony łączą się z komputerem przez Wi-Fi", en: "phones connect to the computer over Wi-Fi" },
      { service: "GitHub", pl: "tylko sprawdzenie, czy jest nowa wersja", en: "only to check for a new version" },
    ],
    privacy: { pl: "Bez konta i statystyk. Nicki i awatary znikają po zamknięciu aplikacji.", en: "No account, no analytics. Nicknames and avatars disappear when the app closes." },
    en: {
      tagline: "Party games on the big screen with phones as the controllers. Friends scan a QR code and play in the browser.",
      features: [
        "Join with a QR code, no app to install on the phone (Android and iPhone)",
        "Lobby with finger-drawn avatars, 2 to 8 players, automatic rejoin after a phone locks",
        "Nine games, including Retrollion (rarest answers), Junk Auction (bluff bidding), Zoom Out (photos) and PanicRoom (co-op); a marathon of the games you pick, in any order, and up to 16 players",
        "Round results, podium, awards and tonight's totals; new questions every time you meet",
      ],
      note: "Phones and the computer must be on the same Wi-Fi. No internet needed to play.",
    },
  },
];

const PLATFORMS = {
  "mac-arm": { label: "macOS", sub: "Apple Silicon", short: "Mac M1+", suffix: "-macOS-AppleSilicon.zip" },
  "mac-intel": { label: "macOS", sub: "Intel", short: "Mac Intel", suffix: "-macOS-Intel.zip" },
  win: { label: "Windows", sub: "10 / 11", short: "Windows", suffix: "-Windows.exe" },
};
