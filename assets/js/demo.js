/* ==========================================================================
   Demo UsefulBara w przeglądarce.
   Uproszczone wersje prawdziwych wtyczek z aplikacji: kalkulator, jednostki,
   kursy walut (NBP, na żywo), pogoda (Open-Meteo, na żywo), tłumacz
   (MyMemory, na żywo), strefy czasowe, minutnik,
   wyszukiwarki, generator haseł, losowanie, daty i pomoc.
   Wyrażenia są liczone własnym parserem – bez eval().
   ========================================================================== */
(() => {
  "use strict";

  const bar = document.getElementById("demo-bar");
  if (!bar) return;
  const input = document.getElementById("demo-input");
  const list = document.getElementById("demo-list");
  const toastEl = document.getElementById("demo-toast");
  const timersEl = document.getElementById("demo-timers");
  const comboEl = document.getElementById("demo-combo");

  let lang = "pl";
  let os = "mac-arm";
  let results = [];
  let sel = 0;
  let seq = 0; // numer zapytania – spóźnione odpowiedzi z sieci są odrzucane
  let netTimer = 0;
  let toastTimer = 0;

  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ------------------------------------------------------------ teksty */
  const T = {
    pl: {
      placeholder: "Wpisz polecenie, np. calc 15% z 240",
      copy: "kopiuj", open: "otwórz", run: "uruchom", fill: "wpisz", go: "przejdź",
      copied: "Skopiowano: {v}", copyFail: "Nie udało się skopiować – przeglądarka zablokowała schowek",
      loading: "Pobieram dane…",
      try: "Spróbuj · Enter wpisuje", example: "Przykład · Enter wpisuje",
      badExpr: "Niepoprawne wyrażenie", divZero: "Nie dziel przez zero 🙂", bigPow: "Za duża potęga", bigFact: "Za duża silnia",
      calcSub: "{e} · Enter kopiuje wynik", pctSub: "{a} to {p} z {b} · Enter kopiuje",
      unitsSub: "Enter kopiuje wynik", unitsBad: "Nie da się zamienić: {a} → {b}", unitsUnknown: "Nie znam tych jednostek – spróbuj np. „5 km na mile”",
      fxSub: "Kurs średni NBP z {d} · Enter kopiuje", fxPln: "Kurs w złotówkach", fxChart: "Pokaż wykres kursu",
      fxChartSub: "Otwiera stronę z historią kursu", fxUnknown: "NBP nie zna waluty {c}", fxNet: "Brak połączenia z NBP – sprawdź internet",
      fxUsage: "Użyj np.: kurs eur, kurs 100 usd na eur",
      wNow: "{w}: {t}°C, {d}", wSub: "Odczuwalna {f}°C · wiatr {v} km/h · wilgotność {h}%", wTomorrow: "jutro",
      wDay: "{a}: {lo}…{hi}°C, {d}", wRain: "Szansa opadów {p}%", wNotFound: "Nie znaleziono miejscowości „{c}”",
      wNet: "Brak połączenia z serwisem pogody", wSearch: "pogoda",
      tTitle: "Minutnik: {d}", tSub: "Zadzwoni o {h} · Enter, aby uruchomić", tSet: "Minutnik ustawiony – {d}",
      tDone: "⏰ Czas minął!", tNone: "Brak aktywnych minutników", tNoneSub: "Wpisz np. „timer 10m herbata”",
      tLeft: "{l} – zostało {d}", tCancelSub: "Enter = anuluj ten minutnik", tCancelled: "Minutnik anulowany",
      tStopAll: "Anuluj wszystkie minutniki ({n})", tBad: "Nie rozumiem czasu – spróbuj „timer 10m” albo „timer 15:30”",
      tMax: "Maksymalnie 7 dni", tDefault: "Minutnik", tCancelAria: "Anuluj minutnik",
      pomo: "Start Pomodoro: {w} min pracy + {b} min przerwy", pomoSub: "Technika Pomodoro pomaga się skupić – Enter, aby zacząć",
      pomoBreak: "🍅 Pomodoro: czas na przerwę!", pomoBack: "🍅 Koniec przerwy – wracamy do pracy!",
      sTitle: "Szukaj w {n}: {q}", sEmpty: "Wpisz, czego szukać w {n}",
      pwSub: "{n} znaków, {s} · Enter kopiuje", pwPhrase: "Hasło-zdanie, {s} · Enter kopiuje",
      pwTip: "Wskazówka: nie używaj tego samego hasła w wielu miejscach", pwTipSub: "Najlepiej przechowuj hasła w menedżerze haseł",
      strength: ["słabe", "średnie", "silne", "bardzo silne"],
      heads: "Orzeł 🦅", tails: "Reszka 🪙", coinSub: "Rzut monetą · wpisz spację, by rzucić ponownie",
      diceSub: "{n}× kostka k{s} · wpisz spację, by rzucić ponownie", rangeSub: "Losowa liczba z zakresu {a}–{b}",
      pickSub: "Wylosowano 1 z {n} · Enter kopiuje", order: "Kolejność: ", orderSub: "Losowa kolejność · Enter kopiuje",
      group: "Grupa {n}: {p}", groupSub: "Enter kopiuje wszystkie grupy", groupFew: "Za mało osób na tyle grup",
      randBad: "Podaj zakres (1 100) albo listę po przecinkach",
      dLeft: "Zostało {n} {u} do {d}", dAgo: "Minęło {n} {u} od {d}", dToday: "To dzisiaj! 🎉",
      dSub: "To {w} tyg. i {r} {u} · Enter kopiuje liczbę dni", dBad: "Podaj datę, np. 24.12 albo 2027-06-25", dNone: "Taka data nie istnieje",
      dDateSub: "Enter kopiuje datę (RRRR-MM-DD)", dWeek: "Tydzień {w}. · dzień {d}. roku", dYearLeft: "Do końca roku: {n} dni",
      dIn: "Za {n} dni", dBefore: "{n} dni temu",
      day1: "dzień", dayN: "dni",
      helpSub: "np. {e}", desktop: "Wtyczka „{n}” działa tylko w aplikacji na komputer", desktopSub: "Enter – pobierz UsefulBar",
      desktopTag: " · tylko w aplikacji",
      search: "Szukaj w Google: {q}", oops: "Coś poszło nie tak – spróbuj jeszcze raz",
      tzSame: "ta sama godzina co u Ciebie", tzOffset: "{o} względem Ciebie", tzYou: "u Ciebie",
      tzNext: " (następnego dnia)", tzPrev: " (poprzedniego dnia)", tzConvSub: "{d} · Enter kopiuje godzinę",
      tzCopy: "Enter kopiuje godzinę", tzUnknown: "Nie znam tego miejsca – spróbuj np. „czas tokio”",
      tlSub: "{a} → {b} · Enter kopiuje tłumaczenie", tlGoogle: "Otwórz w Tłumaczu Google", tlGoogleSub: "Więcej wariantów i wymowa",
      tlNet: "Brak połączenia z serwisem tłumaczeń – sprawdź internet", tlQuota: "Wyczerpano dzienny limit darmowych tłumaczeń – spróbuj jutro",
      tlEmpty: "Serwis tłumaczeń nie zwrócił wyniku",
    },
    en: {
      placeholder: "Type a command, e.g. calc 15% of 240",
      copy: "copy", open: "open", run: "start", fill: "fill in", go: "go",
      copied: "Copied: {v}", copyFail: "Couldn't copy – the browser blocked the clipboard",
      loading: "Fetching data…",
      try: "Try it · Enter fills in", example: "Example · Enter fills in",
      badExpr: "Invalid expression", divZero: "Don't divide by zero 🙂", bigPow: "Exponent too large", bigFact: "Factorial too large",
      calcSub: "{e} · Enter copies the result", pctSub: "{a} is {p} of {b} · Enter copies",
      unitsSub: "Enter copies the result", unitsBad: "Can't convert {a} → {b}", unitsUnknown: "Unknown units – try e.g. “5 km na mile”",
      fxSub: "NBP average rate from {d} · Enter copies", fxPln: "Rate in Polish złoty", fxChart: "Show rate chart",
      fxChartSub: "Opens a page with the rate history", fxUnknown: "NBP doesn't list {c}", fxNet: "Can't reach NBP – check your connection",
      fxUsage: "Try: kurs eur, kurs 100 usd na eur",
      wNow: "{w}: {t}°C, {d}", wSub: "Feels like {f}°C · wind {v} km/h · humidity {h}%", wTomorrow: "tomorrow",
      wDay: "{a}: {lo}…{hi}°C, {d}", wRain: "Chance of precipitation {p}%", wNotFound: "Couldn't find “{c}”",
      wNet: "Can't reach the weather service", wSearch: "weather",
      tTitle: "Timer: {d}", tSub: "Rings at {h} · Enter to start", tSet: "Timer set – {d}",
      tDone: "⏰ Time's up!", tNone: "No active timers", tNoneSub: "Type e.g. “timer 10m tea”",
      tLeft: "{l} – {d} left", tCancelSub: "Enter = cancel this timer", tCancelled: "Timer cancelled",
      tStopAll: "Cancel all timers ({n})", tBad: "I don't get the time – try “timer 10m” or “timer 15:30”",
      tMax: "7 days max", tDefault: "Timer", tCancelAria: "Cancel timer",
      pomo: "Start Pomodoro: {w} min work + {b} min break", pomoSub: "The Pomodoro technique helps you focus – Enter to start",
      pomoBreak: "🍅 Pomodoro: time for a break!", pomoBack: "🍅 Break's over – back to work!",
      sTitle: "Search {n}: {q}", sEmpty: "Type what to search on {n}",
      pwSub: "{n} characters, {s} · Enter copies", pwPhrase: "Passphrase, {s} · Enter copies",
      pwTip: "Tip: don't reuse the same password in many places", pwTipSub: "A password manager is the best place to keep them",
      strength: ["weak", "medium", "strong", "very strong"],
      heads: "Heads 🦅", tails: "Tails 🪙", coinSub: "Coin flip · type a space to flip again",
      diceSub: "{n}× d{s} · type a space to roll again", rangeSub: "Random number from {a}–{b}",
      pickSub: "Picked 1 of {n} · Enter copies", order: "Order: ", orderSub: "Random order · Enter copies",
      group: "Group {n}: {p}", groupSub: "Enter copies all groups", groupFew: "Not enough people for that many groups",
      randBad: "Give a range (1 100) or a comma-separated list",
      dLeft: "{n} {u} until {d}", dAgo: "{n} {u} since {d}", dToday: "That's today! 🎉",
      dSub: "That's {w} wk and {r} {u} · Enter copies the number", dBad: "Give a date, e.g. 24.12 or 2027-06-25", dNone: "That date doesn't exist",
      dDateSub: "Enter copies the date (YYYY-MM-DD)", dWeek: "Week {w} · day {d} of the year", dYearLeft: "Days left this year: {n}",
      dIn: "In {n} days", dBefore: "{n} days ago",
      day1: "day", dayN: "days",
      helpSub: "e.g. {e}", desktop: "The “{n}” plugin only works in the desktop app", desktopSub: "Enter – download UsefulBar",
      desktopTag: " · desktop app only",
      search: "Search Google: {q}", oops: "Something went wrong – try again",
      tzSame: "same time as yours", tzOffset: "{o} from your time", tzYou: "your time",
      tzNext: " (next day)", tzPrev: " (previous day)", tzConvSub: "{d} · Enter copies the time",
      tzCopy: "Enter copies the time", tzUnknown: "Unknown place – try e.g. “czas tokio”",
      tlSub: "{a} → {b} · Enter copies the translation", tlGoogle: "Open in Google Translate", tlGoogleSub: "More variants and pronunciation",
      tlNet: "Can't reach the translation service – check your connection", tlQuota: "The free daily translation limit is used up – try tomorrow",
      tlEmpty: "The translation service returned nothing",
    },
  };
  const tr = (k, v = {}) => {
    const s = has(T[lang], k) ? T[lang][k] : T.pl[k];
    return typeof s === "string" ? s.replace(/\{(\w+)\}/g, (_, n) => (v[n] ?? "")) : s;
  };

  /* ------------------------------------------------------------ losowość */
  function randInt(n) { // 0..n-1, bez przekłamań (odrzucanie)
    const max = Math.floor(0x100000000 / n) * n;
    const buf = new Uint32Array(1);
    do { crypto.getRandomValues(buf); } while (buf[0] >= max);
    return buf[0] % n;
  }
  const pick = (arr) => arr[randInt(arr.length)];
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* ------------------------------------------------------------ kalkulator */
  class CalcError extends Error {}
  const fact = (n) => {
    if (!Number.isInteger(n) || n < 0) throw new CalcError(tr("badExpr"));
    if (n > 170) throw new CalcError(tr("bigFact"));
    let r = 1; for (let i = 2; i <= n; i++) r *= i; return r;
  };
  const rad = (x) => (x * Math.PI) / 180;
  const FUNCS = {
    sqrt: Math.sqrt, pierw: Math.sqrt, abs: Math.abs, round: Math.round,
    sin: (x) => Math.sin(rad(x)), cos: (x) => Math.cos(rad(x)), tan: (x) => Math.tan(rad(x)),
    log: Math.log10, ln: Math.log, silnia: fact, fact, floor: Math.floor, ceil: Math.ceil, min: Math.min, max: Math.max,
  };
  const CONSTS = { pi: Math.PI, e: Math.E };

  const PERCENT_OF = /^\s*(-?[\d.,]+)\s*(?:%|procent\S*)\s*(?:z|of|ze)\s+(.+)$/i;
  const PLUS_PERCENT = /^\s*(.+?)\s*([+-])\s*([\d.,]+)\s*%\s*$/;
  const WHAT_PERCENT = /^\s*(?:ile\s+procent\s+)?([\d.]+)\s+z\s+([\d.]+)(?:\s+w\s*%)?\s*$/i;
  const num = (s) => parseFloat(String(s).replace(",", "."));

  function normalize(expr) {
    let s = expr.trim().toLowerCase().replace(/×/g, "*").replace(/÷/g, "/").replace(/:/g, "/");
    s = s.replace(/(\d),(\d)/g, "$1.$2").replace(/ mod /g, " % ");
    // Samo "X%" (bez liczby po nim) to procent, a "a % b" – reszta z dzielenia.
    return s.replace(/(\d+(?:\.\d+)?)\s*%(?!\s*[\d(])/g, "($1/100)");
  }

  function tokenize(s) {
    const re = /\s*(?:(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?)|([a-z_]+)|(\/\/|\*\*|[-+*/%^(),]))/y;
    const out = [];
    let pos = 0;
    while (pos < s.length) {
      if (/^\s*$/.test(s.slice(pos))) break;
      re.lastIndex = pos;
      const m = re.exec(s);
      if (!m) throw new CalcError(tr("badExpr"));
      if (m[1] !== undefined) out.push({ t: "num", v: m[1], n: parseFloat(m[1]) });
      else if (m[2] !== undefined) out.push({ t: "id", v: m[2] });
      else out.push({ t: "op", v: m[3] });
      pos = re.lastIndex;
    }
    return out;
  }

  function parseExpr(tokens) {
    let i = 0;
    const bad = () => new CalcError(tr("badExpr"));
    const peek = () => tokens[i];
    const isOp = (...ops) => peek() && peek().t === "op" && ops.includes(peek().v);
    const expect = (v) => { if (!isOp(v)) throw bad(); i++; };

    function expr() {
      let v = term();
      while (isOp("+", "-")) { const op = tokens[i++].v; const r = term(); v = op === "+" ? v + r : v - r; }
      return v;
    }
    function term() {
      let v = unary();
      while (isOp("*", "/", "//", "%")) {
        const op = tokens[i++].v;
        const r = unary();
        if (op !== "*" && r === 0) throw new CalcError(tr("divZero"));
        if (op === "*") v *= r;
        else if (op === "/") v /= r;
        else if (op === "//") v = Math.floor(v / r);
        else v = ((v % r) + r) % r; // jak w Pythonie: znak dzielnika
      }
      return v;
    }
    function unary() {
      if (isOp("+", "-")) { const op = tokens[i++].v; const v = unary(); return op === "-" ? -v : v; }
      return power();
    }
    function power() {
      const base = atom();
      if (isOp("^", "**")) {
        i++;
        const ex = unary();
        if (Math.abs(ex) > 1000) throw new CalcError(tr("bigPow"));
        return Math.pow(base, ex);
      }
      return base;
    }
    function atom() {
      const t = tokens[i++];
      if (!t) throw bad();
      if (t.t === "num") return t.n;
      if (t.t === "op" && t.v === "(") { const v = expr(); expect(")"); return v; }
      if (t.t === "id") {
        if (isOp("(")) {
          if (!has(FUNCS, t.v)) throw bad();
          i++;
          const args = [];
          if (!isOp(")")) {
            args.push(expr());
            while (isOp(",")) { i++; args.push(expr()); }
          }
          expect(")");
          if (!args.length) throw bad();
          return FUNCS[t.v](...args);
        }
        if (has(CONSTS, t.v)) return CONSTS[t.v];
      }
      throw bad();
    }
    const v = expr();
    if (i < tokens.length) throw bad();
    return v;
  }

  function evaluate(expr) {
    let m = PERCENT_OF.exec(expr);
    if (m) return (num(m[1]) / 100) * evaluate(m[2]);
    m = PLUS_PERCENT.exec(expr);
    if (m) {
      const base = evaluate(m[1]);
      const p = num(m[3]) / 100;
      return m[2] === "+" ? base * (1 + p) : base * (1 - p);
    }
    const v = parseExpr(tokenize(normalize(expr)));
    if (typeof v !== "number" || !Number.isFinite(v)) throw new CalcError(tr("badExpr"));
    return v;
  }

  function fmtNum(v) {
    if (Number.isInteger(v) && Math.abs(v) < 1e15) return String(v);
    const a = Math.abs(v);
    if (a !== 0 && (a >= 1e15 || a < 1e-4)) return v.toExponential(9).replace(/\.?0+e/, "e");
    return String(parseFloat(v.toPrecision(10)));
  }

  function looksLikeMath(text) {
    if (!/\d/.test(text)) return false;
    if (PERCENT_OF.test(text)) return true;
    return /^[\d\s.,+\-*/^%()×÷:a-z]*$/.test(text.toLowerCase()) && /[+\-*/^%×÷:(]|sqrt|pierw|silnia/.test(text);
  }

  function calcResults(expr, score) {
    const m = WHAT_PERCENT.exec(expr);
    if (m && num(m[2]) !== 0) {
      const text = fmtNum(Math.round((num(m[1]) / num(m[2])) * 100 * 1e4) / 1e4) + "%";
      return [{ icon: "🧮", title: text, sub: tr("pctSub", { a: m[1], p: text, b: m[2] }), copy: text, score }];
    }
    const text = fmtNum(evaluate(expr));
    return [{ icon: "🧮", title: text, sub: tr("calcSub", { e: expr.trim() }), copy: text, score }];
  }

  /* ------------------------------------------------------------ jednostki */
  const U = (cat, f) => [cat, f];
  const UNITS = {
    mm: U("len", 0.001), cm: U("len", 0.01), dm: U("len", 0.1), m: U("len", 1), km: U("len", 1000),
    in: U("len", 0.0254), cal: U("len", 0.0254), cale: U("len", 0.0254), ft: U("len", 0.3048),
    stopa: U("len", 0.3048), stopy: U("len", 0.3048), yd: U("len", 0.9144),
    mi: U("len", 1609.344), mila: U("len", 1609.344), mile: U("len", 1609.344), mil: U("len", 1609.344), nmi: U("len", 1852),
    mg: U("mass", 1e-6), g: U("mass", 0.001), dag: U("mass", 0.01), kg: U("mass", 1), t: U("mass", 1000),
    lb: U("mass", 0.45359237), lbs: U("mass", 0.45359237), funt: U("mass", 0.45359237), funty: U("mass", 0.45359237), oz: U("mass", 0.028349523),
    ml: U("vol", 0.001), l: U("vol", 1), litr: U("vol", 1), litry: U("vol", 1), gal: U("vol", 3.785411784), galon: U("vol", 3.785411784),
    m3: U("vol", 1000), szklanka: U("vol", 0.25), szklanki: U("vol", 0.25), "łyżka": U("vol", 0.015), "łyżki": U("vol", 0.015),
    b: U("data", 1), kb: U("data", 1e3), mb: U("data", 1e6), gb: U("data", 1e9), tb: U("data", 1e12),
    kib: U("data", 1024), mib: U("data", 1024 ** 2), gib: U("data", 1024 ** 3), bit: U("data", 1 / 8), bity: U("data", 1 / 8),
    s: U("time", 1), min: U("time", 60), h: U("time", 3600), doba: U("time", 86400), dni: U("time", 86400),
    "dzień": U("time", 86400), "tydzień": U("time", 604800), tygodnie: U("time", 604800), rok: U("time", 31557600), lata: U("time", 31557600),
    "m/s": U("speed", 1), "km/h": U("speed", 1 / 3.6), mph: U("speed", 0.44704), "węzły": U("speed", 0.514444), kn: U("speed", 0.514444),
    m2: U("area", 1), km2: U("area", 1e6), ha: U("area", 1e4), ar: U("area", 100), a: U("area", 100), cm2: U("area", 1e-4), akr: U("area", 4046.8564224),
  };
  const CATS = {
    pl: { len: "długość", mass: "masa", vol: "objętość", data: "dane", time: "czas", speed: "prędkość", area: "powierzchnia" },
    en: { len: "length", mass: "mass", vol: "volume", data: "data", time: "time", speed: "speed", area: "area" },
  };
  const TEMPS = { c: "°C", "°c": "°C", f: "°F", "°f": "°F", k: "K" };
  const UNIT_RE = /^\s*(-?[\d.,]+)\s*([a-ząćęłńóśźż°/0-9]+)\s+(?:na|w|do|to|in|->|=)\s+([a-ząćęłńóśźż°/0-9]+)\s*$/i;
  const toC = (v, u) => ({ "°C": v, "°F": ((v - 32) * 5) / 9, K: v - 273.15 })[u];
  const fromC = (v, u) => ({ "°C": v, "°F": (v * 9) / 5 + 32, K: v + 273.15 })[u];

  function unitResults(text, score, strict) {
    const m = UNIT_RE.exec(text);
    if (!m) return strict ? [errRow(tr("unitsUnknown"))] : [];
    const value = num(m[1]);
    const src = m[2].toLowerCase();
    const dst = m[3].toLowerCase();
    let out, s = src, d = dst;
    if (has(TEMPS, src) && has(TEMPS, dst)) {
      s = TEMPS[src]; d = TEMPS[dst];
      out = fromC(toC(value, s), d);
    } else if (has(UNITS, src) && has(UNITS, dst)) {
      const [cs, fs] = UNITS[src];
      const [cd, fd] = UNITS[dst];
      if (cs !== cd) return [errRow(tr("unitsBad", { a: CATS[lang][cs], b: CATS[lang][cd] }))];
      out = (value * fs) / fd;
    } else {
      return strict ? [errRow(tr("unitsUnknown"))] : [];
    }
    const txt = fmtNum(Math.round(out * 1e6) / 1e6);
    return [{ icon: "📏", title: `${fmtNum(value)} ${s} = ${txt} ${d}`, sub: tr("unitsSub"), copy: txt, score }];
  }

  /* ------------------------------------------------------------ kursy walut (NBP) */
  const FX_ALIASES = {
    euro: "EUR", dolar: "USD", dolara: "USD", dolary: "USD", "dolarów": "USD", funt: "GBP", funty: "GBP",
    frank: "CHF", franki: "CHF", jen: "JPY", korona: "CZK", korony: "CZK", "zł": "PLN", zl: "PLN",
    "złoty": "PLN", "złotych": "PLN", hrywna: "UAH",
  };
  const FX_RE = /^\s*([\d.,]+)?\s*([a-ząćęłńóśźż]{2,8})(?:\s+(?:na|w|do|to|in|->)?\s*([a-ząćęłńóśźż]{2,8}))?\s*$/i;
  let nbpCache = null;

  async function nbpTable() {
    if (nbpCache && Date.now() - nbpCache.t < 30 * 60 * 1000) return nbpCache;
    try {
      const c = JSON.parse(sessionStorage.getItem("nbp-a") || "null");
      if (c && Date.now() - c.t < 30 * 60 * 1000) return (nbpCache = c);
    } catch (_) { /* brak sessionStorage */ }
    const res = await fetch("https://api.nbp.pl/api/exchangerates/tables/a/?format=json", { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("nbp " + res.status);
    const [table] = await res.json();
    const rates = { PLN: 1 };
    for (const r of table.rates) rates[r.code] = r.mid;
    nbpCache = { t: Date.now(), day: table.effectiveDate, rates };
    try { sessionStorage.setItem("nbp-a", JSON.stringify(nbpCache)); } catch (_) { /* nic */ }
    return nbpCache;
  }

  function fmtMoney(v) {
    const loc = lang === "en" ? "en-GB" : "pl-PL";
    const digits = v < 1 ? 4 : 2;
    return v.toLocaleString(loc, { minimumFractionDigits: v < 1 ? 0 : 2, maximumFractionDigits: digits });
  }

  async function fxResults(args) {
    const m = FX_RE.exec(args || "eur");
    if (!m) return [errRow(tr("fxUsage"))];
    const amount = m[1] ? num(m[1]) : 1;
    const src = FX_ALIASES[m[2].toLowerCase()] || m[2].toUpperCase();
    let dstRaw = m[3];
    if (dstRaw && ["na", "w", "do", "to", "in"].includes(dstRaw.toLowerCase())) dstRaw = null;
    let dst = dstRaw ? FX_ALIASES[dstRaw.toLowerCase()] || dstRaw.toUpperCase() : "PLN";
    if (src === "PLN" && dst === "PLN") dst = "EUR";
    if (!Number.isFinite(amount)) return [errRow(tr("fxUsage"))];

    let table;
    try { table = await nbpTable(); } catch (_) { return [errRow(tr("fxNet"))]; }
    for (const c of [src, dst]) if (!has(table.rates, c)) return [errRow(tr("fxUnknown", { c }))];

    const value = (amount * table.rates[src]) / table.rates[dst];
    const amountTxt = Number.isInteger(amount) ? String(amount) : fmtMoney(amount);
    const out = [{ icon: "💱", title: `${amountTxt} ${src} = ${fmtMoney(value)} ${dst}`, sub: tr("fxSub", { d: table.day }), copy: value.toFixed(2), score: 10 }];
    if (amount === 1 && dst !== "PLN" && src !== "PLN") {
      out.push({ icon: "💱", title: `1 ${src} = ${fmtMoney(table.rates[src])} PLN`, sub: tr("fxPln"), copy: table.rates[src].toFixed(4), score: 9 });
    }
    out.push({ icon: "📈", title: tr("fxChart"), sub: tr("fxChartSub"), open: `https://www.google.com/finance/quote/${src}-${dst}`, score: -1 });
    return out;
  }

  /* ------------------------------------------------------------ pogoda (Open-Meteo) */
  const WMO = {
    0: ["☀️", "bezchmurnie", "clear sky"], 1: ["🌤️", "przeważnie słonecznie", "mainly sunny"], 2: ["⛅", "częściowe zachmurzenie", "partly cloudy"],
    3: ["☁️", "pochmurno", "overcast"], 45: ["🌫️", "mgła", "fog"], 48: ["🌫️", "szadź", "rime fog"],
    51: ["🌦️", "lekka mżawka", "light drizzle"], 53: ["🌦️", "mżawka", "drizzle"], 55: ["🌧️", "gęsta mżawka", "dense drizzle"],
    56: ["🌧️", "marznąca mżawka", "freezing drizzle"], 57: ["🌧️", "marznąca mżawka", "freezing drizzle"],
    61: ["🌦️", "słaby deszcz", "light rain"], 63: ["🌧️", "deszcz", "rain"], 65: ["🌧️", "ulewa", "heavy rain"],
    66: ["🌧️", "marznący deszcz", "freezing rain"], 67: ["🌧️", "marznący deszcz", "freezing rain"],
    71: ["🌨️", "słaby śnieg", "light snow"], 73: ["🌨️", "śnieg", "snow"], 75: ["❄️", "intensywny śnieg", "heavy snow"],
    77: ["🌨️", "ziarna śniegu", "snow grains"], 80: ["🌦️", "przelotny deszcz", "rain showers"], 81: ["🌧️", "przelotne opady", "showers"],
    82: ["⛈️", "gwałtowne ulewy", "violent showers"], 85: ["🌨️", "przelotny śnieg", "snow showers"], 86: ["❄️", "śnieżyca", "heavy snow showers"],
    95: ["⛈️", "burza", "thunderstorm"], 96: ["⛈️", "burza z gradem", "thunderstorm with hail"], 99: ["⛈️", "silna burza z gradem", "severe thunderstorm with hail"],
  };
  const DAYS = { pl: ["niedz", "pon", "wt", "śr", "czw", "pt", "sob"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
  const weatherCache = new Map();
  const wmo = (code) => {
    const w = WMO[code] || ["🌡️", "?", "?"];
    return { icon: w[0], desc: lang === "en" ? w[2] : w[1] };
  };

  async function getJSON(url) {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  }

  async function weatherResults(args) {
    const city = args.trim() || "Warszawa";
    if (city.length < 2) return [];
    const key = `${lang}|${city.toLowerCase()}`;
    const cached = weatherCache.get(key);
    let place, data;
    if (cached && Date.now() - cached.t < 15 * 60 * 1000) {
      ({ place, data } = cached);
    } else {
      let geo;
      try {
        geo = await getJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=${lang}&format=json`);
      } catch (_) { return [errRow(tr("wNet"))]; }
      if (!geo.results || !geo.results.length) return [errRow(tr("wNotFound", { c: city }))];
      place = geo.results[0];
      try {
        data = await getJSON("https://api.open-meteo.com/v1/forecast?" + new URLSearchParams({
          latitude: place.latitude, longitude: place.longitude,
          current: "temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m",
          daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
          timezone: "auto", forecast_days: 4,
        }));
      } catch (_) { return [errRow(tr("wNet"))]; }
      weatherCache.set(key, { t: Date.now(), place, data });
    }

    const cur = data.current;
    const now = wmo(cur.weather_code);
    const where = place.name + (place.country ? `, ${place.country}` : "");
    const link = `https://www.google.com/search?q=${encodeURIComponent(tr("wSearch") + " " + place.name)}`;
    const out = [{
      icon: now.icon, open: link, score: 10,
      title: tr("wNow", { w: where, t: Math.round(cur.temperature_2m), d: now.desc }),
      sub: tr("wSub", { f: Math.round(cur.apparent_temperature), v: Math.round(cur.wind_speed_10m), h: cur.relative_humidity_2m }),
    }];
    const daily = data.daily;
    for (let i = 1; i <= 3 && i < daily.time.length; i++) {
      const [y, mo, d] = daily.time[i].split("-").map(Number);
      const date = new Date(y, mo - 1, d);
      const label = i === 1 ? tr("wTomorrow") : `${DAYS[lang][date.getDay()]} ${d}.${String(mo).padStart(2, "0")}`;
      const w = wmo(daily.weather_code[i]);
      const rain = daily.precipitation_probability_max ? daily.precipitation_probability_max[i] : null;
      out.push({
        icon: w.icon, open: link, score: 9 - i,
        title: tr("wDay", { a: label, lo: Math.round(daily.temperature_2m_min[i]), hi: Math.round(daily.temperature_2m_max[i]), d: w.desc }),
        sub: rain == null ? "" : tr("wRain", { p: rain }),
      });
    }
    return out;
  }

  /* ------------------------------------------------------------ minutnik */
  const UNIT_SECONDS = {
    s: 1, sek: 1, sec: 1, sekund: 1, sekundy: 1, m: 60, min: 60, minut: 60, minuty: 60, minuta: 60,
    h: 3600, godz: 3600, godzin: 3600, godziny: 3600, godzina: 3600,
  };
  const timers = [];
  let timerIds = 0;
  let tickId = 0;
  let audio = null;

  function parseDuration(text) {
    text = text.trim();
    const clock = /^(?:o\s+)?(\d{1,2})[:.](\d{2})\b\s*(.*)$/.exec(text);
    if (clock) {
      const h = +clock[1], mi = +clock[2];
      if (h > 23 || mi > 59) return [null, text];
      const now = new Date();
      const target = new Date(now);
      target.setHours(h, mi, 0, 0);
      if (target <= now) target.setDate(target.getDate() + 1);
      return [Math.round((target - now) / 1000), clock[3].trim()];
    }
    const joined = text.split(/\s+/).join(" ");
    const part = /(\d+(?:[.,]\d+)?)\s*([a-z]+)?/iy;
    let total = 0, pos = 0, used = 0;
    while (pos < joined.length) {
      part.lastIndex = pos;
      const m = part.exec(joined);
      if (!m) break;
      const unit = (m[2] || "m").toLowerCase();
      if (!has(UNIT_SECONDS, unit)) break;
      total += num(m[1]) * UNIT_SECONDS[unit];
      pos = part.lastIndex;
      while (joined[pos] === " ") pos++;
      used = pos;
    }
    if (total <= 0) return [null, text];
    return [Math.round(total), joined.slice(used).trim()];
  }

  function human(sec) {
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const parts = [];
    if (h) parts.push(`${h} h`);
    if (m) parts.push(`${m} min`);
    if (s && !h) parts.push(`${s} s`);
    return parts.join(" ") || "0 s";
  }
  const clock = (sec) => {
    sec = Math.max(0, Math.ceil(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? `${h}:${String(m).padStart(2, "0")}` : String(m)) + ":" + String(s).padStart(2, "0");
  };

  function unlockAudio() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx && !audio) audio = new Ctx();
      if (audio && audio.state === "suspended") audio.resume();
    } catch (_) { /* bez dźwięku */ }
  }
  function beep() {
    if (!audio) return;
    try {
      const t0 = audio.currentTime;
      [0, 0.22, 0.44].forEach((d) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = "sine"; o.frequency.value = 880;
        o.connect(g); g.connect(audio.destination);
        g.gain.setValueAtTime(0.0001, t0 + d);
        g.gain.exponentialRampToValueAtTime(0.12, t0 + d + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.16);
        o.start(t0 + d); o.stop(t0 + d + 0.18);
      });
    } catch (_) { /* nic */ }
  }

  function startTimer(seconds, label, onDone) {
    unlockAudio();
    const timer = { id: ++timerIds, label, ends: Date.now() + seconds * 1000 };
    timer.handle = setTimeout(() => {
      removeTimer(timer.id);
      beep();
      toast(`${tr("tDone")} ${label || ""}`.trim(), 4000);
      bar.classList.remove("ring"); void bar.offsetWidth; bar.classList.add("ring");
      if (onDone) onDone();
    }, seconds * 1000);
    timers.push(timer);
    toast(tr("tSet", { d: (label ? label + " – " : "") + human(seconds) }));
    renderTimers();
  }
  function removeTimer(id) {
    const i = timers.findIndex((t) => t.id === id);
    if (i >= 0) { clearTimeout(timers[i].handle); timers.splice(i, 1); }
    renderTimers();
  }
  function renderTimers() {
    if (!timers.length) {
      timersEl.innerHTML = "";
      clearInterval(tickId); tickId = 0;
      return;
    }
    timersEl.innerHTML = timers.map((t) => `
      <span class="ub-timer" data-id="${t.id}">
        <span aria-hidden="true">⏱</span> ${esc(t.label || tr("tDefault"))} <b class="mono" data-left>${clock((t.ends - Date.now()) / 1000)}</b>
        <button type="button" data-cancel="${t.id}" aria-label="${esc(tr("tCancelAria"))}">×</button>
      </span>`).join("");
    if (!tickId) {
      tickId = setInterval(() => {
        for (const t of timers) {
          const el = timersEl.querySelector(`[data-id="${t.id}"] [data-left]`);
          if (el) el.textContent = clock((t.ends - Date.now()) / 1000);
        }
      }, 500);
    }
  }
  timersEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cancel]");
    if (b) { removeTimer(+b.dataset.cancel); toast(tr("tCancelled")); }
  });

  function timerResults(kw, args) {
    if (kw === "pomodoro") {
      const parts = args.split(/\s+/).filter((p) => /^\d+$/.test(p)).map(Number);
      const w = parts[0] || 25, b = parts[1] || 5;
      return [{
        icon: "🍅", title: tr("pomo", { w, b }), sub: tr("pomoSub"), score: 10,
        run: () => startTimer(w * 60, tr("pomoBreak"), () => startTimer(b * 60, tr("pomoBack"))),
      }];
    }
    args = args.trim();
    if (!args || args === "lista" || args === "list") {
      if (!timers.length) return [{ icon: "⏱️", title: tr("tNone"), sub: tr("tNoneSub"), fill: "timer " }];
      return timers.slice().sort((a, b) => a.ends - b.ends).map((t) => ({
        icon: "⏳", title: tr("tLeft", { l: t.label || tr("tDefault"), d: human((t.ends - Date.now()) / 1000) }),
        sub: tr("tCancelSub"), run: () => { removeTimer(t.id); toast(tr("tCancelled")); },
      }));
    }
    if (["stop", "anuluj", "wszystkie stop"].includes(args)) {
      return [{ icon: "🛑", title: tr("tStopAll", { n: timers.length }), run: () => timers.slice().forEach((t) => removeTimer(t.id)) }];
    }
    const [seconds, label] = parseDuration(args);
    if (!seconds) return [errRow(tr("tBad"))];
    if (seconds > 7 * 24 * 3600) return [errRow(tr("tMax"))];
    const end = new Date(Date.now() + seconds * 1000).toLocaleTimeString(lang === "en" ? "en-GB" : "pl-PL");
    return [{
      icon: "⏱️", title: tr("tTitle", { d: human(seconds) }) + (label ? ` – ${label}` : ""),
      sub: tr("tSub", { h: end }), score: 10, run: () => startTimer(seconds, label),
    }];
  }

  /* ------------------------------------------------------------ wyszukiwarki */
  const ENGINES = {
    yt: ["YouTube", "https://www.youtube.com/results?search_query={q}", "▶️"],
    g: ["Google", "https://www.google.com/search?q={q}", "🔎"],
    ddg: ["DuckDuckGo", "https://duckduckgo.com/?q={q}", "🦆"],
    wiki: ["Wikipedia", "https://pl.wikipedia.org/w/index.php?search={q}", "📚"],
    mapa: ["Google Maps", "https://www.google.com/maps/search/{q}", "🗺️"],
    gh: ["GitHub", "https://github.com/search?q={q}", "🐙"],
    so: ["Stack Overflow", "https://stackoverflow.com/search?q={q}", "💬"],
    tlumacz: ["Google Translate (→ PL)", "https://translate.google.com/?sl=auto&tl=pl&text={q}", "🌍"],
    "tlumacz-en": ["Google Translate (→ EN)", "https://translate.google.com/?sl=auto&tl=en&text={q}", "🌍"],
    sjp: ["SJP PWN", "https://sjp.pwn.pl/szukaj/{q}.html", "📖"],
    pypi: ["PyPI", "https://pypi.org/search/?q={q}", "🐍"],
  };
  function searchRow(kw, q, score) {
    const [name, url, icon] = ENGINES[kw];
    const full = url.replace("{q}", encodeURIComponent(q).replace(/%20/g, "+"));
    const title = kw === "g" && score < 0 ? tr("search", { q }) : tr("sTitle", { n: name, q });
    return { icon, title, sub: full, open: full, score };
  }

  /* ------------------------------------------------------------ hasła */
  const WORDS = ("kot pies las rzeka góra słońce księżyc chmura deszcz wiatr drzewo kwiat morze " +
    "plaża zamek smok rycerz robot rakieta gwiazda planeta kometa ogień lód kamień " +
    "piasek wyspa most wieża okno drzwi lampa zegar mapa kompas klucz skarb piórko " +
    "orzeł sowa lis wilk żubr jeż bóbr wydra foka delfin wieloryb pingwin żyrafa " +
    "zebra tygrys lew słoń mrówka pszczoła motyl ślimak żaba kaczka gęś łabędź bocian " +
    "jabłko gruszka śliwka wiśnia malina jagoda cytryna banan arbuz melon kiwi mango " +
    "rower hulajnoga pociąg tramwaj autobus statek balon latawiec gitara bęben flet " +
    "skrzypce pianino farba pędzel kredka zeszyt plecak globus atlas ekran chmurka").split(" ");
  const LOWER = "abcdefghijklmnopqrstuvwxyz", UPPER = LOWER.toUpperCase(), DIGITS = "0123456789", SYMBOLS = "!@#$%^&*-_=+?";
  const ALPHABET = LOWER + UPPER + DIGITS + SYMBOLS;
  const strength = (bits) => tr("strength")[bits < 40 ? 0 : bits < 60 ? 1 : bits < 80 ? 2 : 3];

  function randomPassword(len) {
    for (;;) {
      let p = "";
      for (let i = 0; i < len; i++) p += ALPHABET[randInt(ALPHABET.length)];
      if (len < 8 || (/[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p) && [...p].some((c) => SYMBOLS.includes(c)))) return p;
    }
  }
  function passwordResults(args) {
    const parts = args.toLowerCase().split(/\s+/).filter(Boolean);
    const n = parseInt(parts.find((a) => /^\d+$/.test(a)) || "0", 10);
    const out = [];
    if (parts.some((a) => !/^\d+$/.test(a) && a.startsWith("s"))) {
      const count = Math.min(Math.max(n || 4, 3), 10);
      const bits = count * Math.log2(WORDS.length) + Math.log2(100);
      for (let i = 0; i < 3; i++) {
        const pwd = Array.from({ length: count }, () => { const w = pick(WORDS); return w[0].toUpperCase() + w.slice(1); }).join("-") + randInt(100);
        out.push({ icon: "🔑", title: pwd, sub: tr("pwPhrase", { s: strength(bits) }), copy: pwd });
      }
      return out;
    }
    const len = Math.min(Math.max(n || 16, 6), 128);
    const bits = len * Math.log2(ALPHABET.length);
    for (let i = 0; i < 3; i++) {
      const pwd = randomPassword(len);
      out.push({ icon: "🔑", title: pwd, sub: tr("pwSub", { n: len, s: strength(bits) }), copy: pwd });
    }
    out.push({ icon: "💡", title: tr("pwTip"), sub: tr("pwTipSub"), score: -5 });
    return out;
  }

  /* ------------------------------------------------------------ losowanie */
  function randomResults(kw, args) {
    args = args.trim();
    const row = (title, sub) => ({ icon: "🎲", title, sub, copy: title });
    if (kw === "moneta") return [row(pick([tr("heads"), tr("tails")]), tr("coinSub"))];
    if (kw === "kostka") {
      const m = /^(?:(\d+)\s*[dk])?\s*(\d*)$/.exec(args.toLowerCase());
      let count = m && m[1] ? +m[1] : 1, sides = m && m[2] ? +m[2] : 6;
      count = Math.min(Math.max(count, 1), 20); sides = Math.min(Math.max(sides, 2), 1000);
      const rolls = Array.from({ length: count }, () => randInt(sides) + 1);
      const title = rolls.join(" + ") + (count > 1 ? ` = ${rolls.reduce((a, b) => a + b, 0)}` : "");
      return [row(title, tr("diceSub", { n: count, s: sides }))];
    }
    if (kw === "grupy") {
      const m = /^(\d+)\s*[:;]?\s*(.+)$/.exec(args);
      if (!m) return usage("grupy");
      const n = Math.max(1, +m[1]);
      const people = m[2].split(/[,;\n]/).map((p) => p.trim()).filter(Boolean);
      if (people.length < n) return [errRow(tr("groupFew"))];
      const mixed = shuffle(people);
      const groups = Array.from({ length: n }, (_, i) => mixed.filter((_, j) => j % n === i));
      const all = groups.map((g, i) => tr("group", { n: i + 1, p: g.join(", ") })).join("\n");
      return groups.map((g, i) => ({ icon: "👥", title: tr("group", { n: i + 1, p: g.join(", ") }), sub: tr("groupSub"), copy: all }));
    }
    if (!args) return usage("losuj");
    const r = /^(-?\d+)\s*(?:-|do|\s)\s*(-?\d+)$/.exec(args);
    if (r) {
      const [lo, hi] = [+r[1], +r[2]].sort((a, b) => a - b);
      return [row(String(lo + randInt(hi - lo + 1)), tr("rangeSub", { a: lo, b: hi }))];
    }
    const items = args.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
    if (items.length >= 2) {
      const order = shuffle(items);
      return [row(pick(items), tr("pickSub", { n: items.length })),
        { icon: "🔀", title: tr("order") + order.join(" → "), sub: tr("orderSub"), copy: order.join("\n") }];
    }
    return [errRow(tr("randBad"))];
  }

  /* ------------------------------------------------------------ daty */
  const NAMED = {
    "święta": [12, 24], swieta: [12, 24], wigilia: [12, 24], sylwester: [12, 31], "nowy rok": [1, 1],
    walentynki: [2, 14], "dzień nauczyciela": [10, 14], "dzien nauczyciela": [10, 14],
  };
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const mkDate = (y, m, d) => {
    const dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) throw new RangeError("date");
    return dt;
  };
  function parseDate(text) {
    const today = today0();
    text = text.trim().toLowerCase();
    if (has(NAMED, text)) {
      const [mo, d] = NAMED[text];
      const dt = mkDate(today.getFullYear(), mo, d);
      return dt >= today ? dt : mkDate(today.getFullYear() + 1, mo, d);
    }
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text);
    if (m) return mkDate(+m[1], +m[2], +m[3]);
    m = /^(\d{1,2})[./-](\d{1,2})(?:[./-](\d{2,4}))?$/.exec(text);
    if (m) {
      const d = +m[1], mo = +m[2];
      if (m[3]) { let y = +m[3]; if (y < 100) y += 2000; return mkDate(y, mo, d); }
      const dt = mkDate(today.getFullYear(), mo, d);
      return dt >= today ? dt : mkDate(today.getFullYear() + 1, mo, d);
    }
    return null;
  }
  const longDate = (d) => d.toLocaleDateString(lang === "en" ? "en-GB" : "pl-PL", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dayDiff = (a, b) => Math.round((b - a) / 86400000);

  function dateResults(kw, args) {
    const today = today0();
    args = args.trim();
    if (kw === "ile") {
      const target = args.replace(/^(dni\s+)?do\s+/i, "");
      if (!target) return usage("ile");
      let d;
      try { d = parseDate(target); } catch (_) { return [errRow(tr("dNone"))]; }
      if (!d) return [errRow(tr("dBad"))];
      const diff = dayDiff(today, d);
      const unit = Math.abs(diff) === 1 ? tr("day1") : tr("dayN");
      const title = diff > 0 ? tr("dLeft", { n: diff, u: unit, d: longDate(d) })
        : diff < 0 ? tr("dAgo", { n: -diff, u: unit, d: longDate(d) }) : tr("dToday");
      return [{ icon: "📅", title, sub: tr("dSub", { w: Math.floor(Math.abs(diff) / 7), r: Math.abs(diff) % 7, u: Math.abs(diff) % 7 === 1 ? tr("day1") : tr("dayN") }), copy: String(Math.abs(diff)), score: 10 }];
    }
    const m = /^([+-])\s*(\d+)\s*(?:d|dni)?$/.exec(args);
    if (m) {
      const delta = +m[2] * (m[1] === "+" ? 1 : -1);
      const d = new Date(today); d.setDate(d.getDate() + delta);
      return [{ icon: "📅", title: longDate(d), sub: delta > 0 ? tr("dIn", { n: delta }) : tr("dBefore", { n: -delta }), copy: isoDate(d), score: 10 }];
    }
    const start = new Date(today.getFullYear(), 0, 1);
    const dayOfYear = dayDiff(start, today) + 1;
    const th = new Date(today); th.setDate(th.getDate() + 3 - ((th.getDay() + 6) % 7)); // ISO: czwartek tego tygodnia
    const week = Math.floor(dayDiff(new Date(th.getFullYear(), 0, 1), th) / 7) + 1;
    return [
      { icon: "📅", title: longDate(today), sub: tr("dDateSub"), copy: isoDate(today), score: 10 },
      { icon: "🗓️", title: tr("dWeek", { w: week, d: dayOfYear }), sub: tr("dYearLeft", { n: dayDiff(today, new Date(today.getFullYear(), 11, 31)) }), copy: String(week), score: 9 },
    ];
  }

  /* ------------------------------------------------------------ strefy czasowe (offline, Intl) */
  // [aliasy, nazwa PL, nazwa EN, strefa IANA] – ta sama lista co w aplikacji
  const ZONES = [
    [["pl", "polska", "polsce", "polski", "poland", "warszawa", "warszawie", "warsaw", "kraków", "krakow"], "Polska", "Poland", "Europe/Warsaw"],
    [["tokio", "tokyo", "japonia", "japan", "jp"], "Tokio", "Tokyo", "Asia/Tokyo"],
    [["nowy jork", "new york", "nyc", "ny", "nowym jorku"], "Nowy Jork", "New York", "America/New_York"],
    [["los angeles", "la", "kalifornia", "california", "san francisco", "sf"], "Los Angeles", "Los Angeles", "America/Los_Angeles"],
    [["chicago"], "Chicago", "Chicago", "America/Chicago"],
    [["denver"], "Denver", "Denver", "America/Denver"],
    [["toronto"], "Toronto", "Toronto", "America/Toronto"],
    [["vancouver"], "Vancouver", "Vancouver", "America/Vancouver"],
    [["meksyk", "mexico", "mexico city"], "Meksyk", "Mexico City", "America/Mexico_City"],
    [["sao paulo", "são paulo", "brazylia", "brazil"], "São Paulo", "São Paulo", "America/Sao_Paulo"],
    [["buenos aires", "argentyna", "argentina"], "Buenos Aires", "Buenos Aires", "America/Argentina/Buenos_Aires"],
    [["londyn", "london", "uk", "anglia", "england", "wielka brytania"], "Londyn", "London", "Europe/London"],
    [["dublin", "irlandia", "ireland"], "Dublin", "Dublin", "Europe/Dublin"],
    [["lizbona", "lisbon", "portugalia", "portugal"], "Lizbona", "Lisbon", "Europe/Lisbon"],
    [["paryż", "paryz", "paris", "francja", "france"], "Paryż", "Paris", "Europe/Paris"],
    [["berlin", "niemcy", "germany", "de"], "Berlin", "Berlin", "Europe/Berlin"],
    [["madryt", "madrid", "hiszpania", "spain"], "Madryt", "Madrid", "Europe/Madrid"],
    [["rzym", "rome", "włochy", "wlochy", "italy"], "Rzym", "Rome", "Europe/Rome"],
    [["amsterdam", "holandia", "netherlands"], "Amsterdam", "Amsterdam", "Europe/Amsterdam"],
    [["praga", "prague", "czechy", "czechia"], "Praga", "Prague", "Europe/Prague"],
    [["wiedeń", "wieden", "vienna", "austria"], "Wiedeń", "Vienna", "Europe/Vienna"],
    [["sztokholm", "stockholm", "szwecja", "sweden"], "Sztokholm", "Stockholm", "Europe/Stockholm"],
    [["oslo", "norwegia", "norway"], "Oslo", "Oslo", "Europe/Oslo"],
    [["helsinki", "finlandia", "finland"], "Helsinki", "Helsinki", "Europe/Helsinki"],
    [["ateny", "athens", "grecja", "greece"], "Ateny", "Athens", "Europe/Athens"],
    [["kijów", "kijow", "kyiv", "kiev", "ukraina", "ukraine"], "Kijów", "Kyiv", "Europe/Kyiv"],
    [["wilno", "vilnius", "litwa", "lithuania"], "Wilno", "Vilnius", "Europe/Vilnius"],
    [["stambuł", "stambul", "istanbul", "turcja", "turkey"], "Stambuł", "Istanbul", "Europe/Istanbul"],
    [["moskwa", "moscow", "rosja", "russia"], "Moskwa", "Moscow", "Europe/Moscow"],
    [["dubaj", "dubai", "zea", "uae"], "Dubaj", "Dubai", "Asia/Dubai"],
    [["kair", "cairo", "egipt", "egypt"], "Kair", "Cairo", "Africa/Cairo"],
    [["johannesburg", "rpa"], "Johannesburg", "Johannesburg", "Africa/Johannesburg"],
    [["delhi", "new delhi", "indie", "india", "mumbaj", "mumbai"], "Delhi", "Delhi", "Asia/Kolkata"],
    [["bangkok", "tajlandia", "thailand"], "Bangkok", "Bangkok", "Asia/Bangkok"],
    [["singapur", "singapore"], "Singapur", "Singapore", "Asia/Singapore"],
    [["hongkong", "hong kong"], "Hongkong", "Hong Kong", "Asia/Hong_Kong"],
    [["pekin", "beijing", "szanghaj", "shanghai", "chiny", "china"], "Pekin", "Beijing", "Asia/Shanghai"],
    [["seul", "seoul", "korea"], "Seul", "Seoul", "Asia/Seoul"],
    [["sydney", "australia"], "Sydney", "Sydney", "Australia/Sydney"],
    [["melbourne"], "Melbourne", "Melbourne", "Australia/Melbourne"],
    [["auckland", "nowa zelandia", "new zealand"], "Auckland", "Auckland", "Pacific/Auckland"],
    [["honolulu", "hawaje", "hawaii"], "Honolulu", "Honolulu", "Pacific/Honolulu"],
    [["utc", "gmt"], "UTC", "UTC", "UTC"],
  ];
  const ZONE_BY_ALIAS = new Map(ZONES.flatMap((z) => z[0].map((a) => [a, z])));
  const OVERVIEW = ["Europe/Warsaw", "Europe/London", "America/New_York", "America/Los_Angeles", "Asia/Tokyo", "Australia/Sydney"];
  const LOCAL_TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (_) { return "UTC"; } })();
  const zoneName = (z) => (lang === "en" ? z[2] : z[1]);

  function findZone(text) {
    const key = text.toLowerCase().split(/\s+/).filter(Boolean).join(" ");
    if (ZONE_BY_ALIAS.has(key)) return ZONE_BY_ALIAS.get(key);
    if (text.includes("/")) { // pełna nazwa strefy, np. America/Phoenix
      try {
        const iana = new Intl.DateTimeFormat("en", { timeZone: text.trim() }).resolvedOptions().timeZone;
        const name = iana.split("/").pop().replace(/_/g, " ");
        return [[], name, name, iana];
      } catch (_) { return null; }
    }
    return null;
  }

  // Ścienny czas w strefie dla chwili `ms`: { y, mo, d, h, mi, wd }
  function wallTime(ms, iana) {
    const parts = {};
    new Intl.DateTimeFormat("en-US", { timeZone: iana, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", weekday: "short" })
      .formatToParts(new Date(ms)).forEach((p) => { parts[p.type] = p.value; });
    return { y: +parts.year, mo: +parts.month, d: +parts.day, h: +parts.hour % 24, mi: +parts.minute,
      wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday) };
  }
  const zoneOffsetMin = (ms, iana) => {
    const w = wallTime(ms, iana);
    return Math.round((Date.UTC(w.y, w.mo - 1, w.d, w.h, w.mi) - Math.floor(ms / 60000) * 60000) / 60000);
  };
  // Chwila (ms UTC), gdy w strefie `iana` jest dana data i godzina
  function zonedToUtc(y, mo, d, h, mi, iana) {
    const guess = Date.UTC(y, mo - 1, d, h, mi);
    let utc = guess - zoneOffsetMin(guess, iana) * 60000;
    utc = guess - zoneOffsetMin(utc, iana) * 60000;
    return utc;
  }
  const hhmm = (w) => `${String(w.h).padStart(2, "0")}:${String(w.mi).padStart(2, "0")}`;
  const longDay = (wd) => (lang === "en" ? ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    : ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"])[wd];

  function offsetText(min) {
    if (min === 0) return tr("tzSame");
    const h = Math.abs(min) / 60;
    const num = Number.isInteger(h) ? String(h) : String(h).replace(".", lang === "en" ? "." : ",");
    return tr("tzOffset", { o: `${min > 0 ? "+" : "−"}${num} h` });
  }

  function parseConversion(text) {
    const m = text.match(/^\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\s+(.+?)\s*$/i);
    if (!m) return null;
    let h = +m[1];
    const mi = +(m[2] || 0);
    if (m[3]) {
      if (h < 1 || h > 12) return null;
      h = (h % 12) + (m[3].toLowerCase() === "pm" ? 12 : 0);
    }
    if (h > 23 || mi > 59) return null;
    const parts = m[4].split(/\s+(?:na|w|do|to|in)\s+|\s*->\s*/i);
    const src = findZone(parts[0]);
    if (!src) return null;
    let dst = null;
    if (parts.length > 1) { dst = findZone(parts.slice(1).join(" ")); if (!dst) return null; }
    return { h, mi, src, dst };
  }

  function conversionRow(c, score) {
    const now = Date.now();
    const today = wallTime(now, c.src[3]);
    const at = zonedToUtc(today.y, today.mo, today.d, c.h, c.mi, c.src[3]);
    const from = wallTime(at, c.src[3]);
    const dstIana = c.dst ? c.dst[3] : LOCAL_TZ;
    const to = wallTime(at, dstIana);
    const shift = Math.round((Date.UTC(to.y, to.mo - 1, to.d) - Date.UTC(from.y, from.mo - 1, from.d)) / 86400000);
    return {
      icon: "🕒", score, copy: hhmm(to),
      title: `${hhmm(from)} ${zoneName(c.src)} = ${hhmm(to)} ${c.dst ? zoneName(c.dst) : tr("tzYou")}`
        + (shift === 1 ? tr("tzNext") : shift === -1 ? tr("tzPrev") : ""),
      sub: tr("tzConvSub", { d: longDay(to.wd) }),
    };
  }

  function cityRow(z, score) {
    const now = Date.now();
    const w = wallTime(now, z[3]);
    return {
      icon: "🕒", score, copy: hhmm(w),
      title: `${zoneName(z)}: ${hhmm(w)} (${longDay(w.wd)})`,
      sub: `${offsetText(zoneOffsetMin(now, z[3]) - zoneOffsetMin(now, LOCAL_TZ))} · ${z[3]} · ${tr("tzCopy")}`,
    };
  }

  function timeResults(args) {
    try {
      if (!args) return OVERVIEW.map((iana, i) => cityRow(ZONES.find((z) => z[3] === iana), 10 - i));
      const c = parseConversion(args);
      if (c) return [conversionRow(c, 10)];
      const z = findZone(args);
      if (z) return [cityRow(z, 10)];
    } catch (_) { return [errRow(tr("oops"))]; }
    return [errRow(tr("tzUnknown"))];
  }

  /* ------------------------------------------------------------ tłumacz (MyMemory, na żywo) */
  const TL_LANGS = {
    pl: ["polski", "Polish"], en: ["angielski", "English"], de: ["niemiecki", "German"], es: ["hiszpański", "Spanish"],
    fr: ["francuski", "French"], it: ["włoski", "Italian"], uk: ["ukraiński", "Ukrainian"], cs: ["czeski", "Czech"],
    pt: ["portugalski", "Portuguese"], nl: ["niderlandzki", "Dutch"], sv: ["szwedzki", "Swedish"], ru: ["rosyjski", "Russian"],
    ja: ["japoński", "Japanese"], zh: ["chiński", "Chinese"], ko: ["koreański", "Korean"], tr: ["turecki", "Turkish"],
  };
  const tlName = (code) => (TL_LANGS[code] ? TL_LANGS[code][lang === "en" ? 1 : 0] : code);
  const tlCache = new Map();

  class TlError extends Error {}
  class SameLang extends TlError {}

  async function mymemory(text, pair) {
    const key = `${pair}|${text}`;
    if (tlCache.has(key)) return tlCache.get(key);
    let data;
    try {
      data = await getJSON(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(pair)}`);
    } catch (_) { throw new TlError(tr("tlNet")); }
    if (data.quotaFinished) throw new TlError(tr("tlQuota"));
    const details = String(data.responseDetails || "");
    if (details.toUpperCase().includes("DISTINCT LANGUAGES")) throw new SameLang(details);
    if (Number(data.responseStatus) !== 200) throw new TlError(details || tr("tlNet"));
    tlCache.set(key, data.responseData);
    return data.responseData;
  }

  const tidy = (s) => String(s || "").replace(/ ([!?.,:;])/g, "$1").trim();

  async function translateResults(args) {
    let target = "pl";
    let forced = false;
    let text = args.trim();
    const m = text.match(/^([a-z]{2})\s*:\s*([\s\S]+)$/i);
    if (m && TL_LANGS[m[1].toLowerCase()]) { target = m[1].toLowerCase(); forced = true; text = m[2].trim(); }
    text = text.split(/\s+/).join(" ").slice(0, 500);
    if (!text) return usage("tl");
    try {
      let data = null;
      let source;
      try {
        data = await mymemory(text, `autodetect|${target}`);
        source = String(data.detectedLanguage || "").split("-")[0].toLowerCase() || "?";
      } catch (e) {
        if (!(e instanceof SameLang)) throw e;
        source = target;
      }
      let out;
      if (source === target && !forced) {
        target = "en";
        out = tidy((await mymemory(text, `${source}|${target}`)).translatedText);
      } else if (source === target) {
        out = text;
      } else {
        out = tidy(data.translatedText);
      }
      if (!out) return [errRow(tr("tlEmpty"))];
      return [
        { icon: "🌍", title: out, sub: tr("tlSub", { a: tlName(source), b: tlName(target) }), copy: out, score: 10 },
        { icon: "🔗", title: tr("tlGoogle"), sub: tr("tlGoogleSub"), score: -1,
          open: `https://translate.google.com/?sl=auto&tl=${target}&text=${encodeURIComponent(text)}` },
      ];
    } catch (e) {
      return [errRow(e instanceof TlError && !(e instanceof SameLang) ? e.message : tr("tlNet"))];
    }
  }

  /* ------------------------------------------------------------ lista wtyczek (jak w aplikacji) */
  const P = (id, icon, pl, en, keywords, examples, extra = {}) => ({ id, icon, name: { pl: pl[0], en: en[0] }, desc: { pl: pl[1], en: en[1] }, keywords, examples, ...extra });
  const PLUGINS = [
    P("calc", "🧮", ["Kalkulator", "działania, procenty, funkcje"], ["Calculator", "maths, percentages, functions"], ["calc", "=", "oblicz", "licz"], ["calc 15% z 240", "calc 240 + 23%", "calc 30 z 120", "calc sqrt(2)^2 + silnia(5)"]),
    P("units", "📏", ["Jednostki", "długość, masa, temperatura, dane, czas…"], ["Units", "length, mass, temperature, data, time…"], ["jedn", "unit", "przelicz"], ["przelicz 5 km na mile", "przelicz 100 f na c", "przelicz 3 szklanki na ml"]),
    P("fx", "💱", ["Kursy walut", "aktualne kursy średnie NBP"], ["Exchange rates", "live NBP average rates"], ["kurs", "waluta", "fx"], ["kurs eur", "kurs 100 usd", "kurs 50 eur na gbp"], { net: true }),
    P("weather", "🌤️", ["Pogoda", "aktualna pogoda i prognoza"], ["Weather", "current weather and forecast"], ["pogoda", "weather", "prognoza"], ["pogoda", "pogoda Kraków", "pogoda Gdańsk"], { net: true }),
    P("tl", "🌍", ["Tłumacz", "tłumaczenie tekstu (MyMemory), obcy → PL, PL → EN"], ["Translator", "translate text (MyMemory), foreign → PL, PL → EN"], ["tl", "tł"], ["tl hello", "tl dzień dobry", "tl de: good morning"], { net: true }),
    P("time", "🕒", ["Strefy czasowe", "godzina na świecie i przeliczanie stref"], ["Time zones", "world clock and time zone conversion"], ["czas", "strefa", "godzina", "time"], ["czas tokio", "15:00 nowy jork na pl", "czas 9:30 pl na tokio", "czas"]),
    P("timer", "⏱️", ["Minutnik", "minutniki, przypomnienia, pomodoro"], ["Timer", "timers, reminders, pomodoro"], ["timer", "minutnik", "przypomnij", "pomodoro"], ["timer 10m", "timer 1h 30m pranie", "timer 15:45 wyjście", "pomodoro"]),
    P("search", "🔎", ["Wyszukiwarki", "YouTube, Google, Wikipedia, mapy, tłumacz…"], ["Web search", "YouTube, Google, Wikipedia, maps, translate…"], Object.keys(ENGINES), ["yt lofi", "wiki Maria Skłodowska-Curie", "mapa Kraków", "tlumacz good morning"]),
    P("password", "🔑", ["Generator haseł", "bezpieczne hasła i hasła-zdania"], ["Password generator", "strong passwords and passphrases"], ["haslo", "hasło", "password", "pass"], ["haslo", "haslo 24", "haslo 4 slowa"]),
    P("random", "🎲", ["Losowanie", "kostka, moneta, liczby, listy, grupy"], ["Random", "dice, coin, numbers, lists, groups"], ["kostka", "moneta", "losuj", "grupy"], ["kostka 2d6", "moneta", "losuj 1 100", "losuj Ala, Bartek, Celina", "grupy 2: Ala, Bartek, Celina, Darek"]),
    P("dates", "📅", ["Daty", "dzisiejsza data, odliczanie dni"], ["Dates", "today's date, day countdowns"], ["ile", "data", "dzis", "dziś", "kalendarz"], ["ile do 24.12", "ile do święta", "data", "data +100"]),
    P("help", "❓", ["Pomoc", "lista wtyczek i przykłady"], ["Help", "list of plugins and examples"], ["?", "pomoc", "help"], ["?", "pomoc pogoda"]),
    P("apps", "🚀", ["Aplikacje", "otwieranie programów"], ["Apps", "opening programs"], ["app", "otworz", "otwórz", "uruchom"], ["app spotify"], { desktop: true }),
    P("clipboard", "📋", ["Historia schowka", "ostatnio skopiowane teksty"], ["Clipboard history", "recently copied text"], ["schowek", "clip", "clipboard"], ["schowek"], { desktop: true }),
    P("notes", "📝", ["Notatki", "szybkie notatki z paska"], ["Notes", "quick notes from the bar"], ["notatka", "note", "notatki", "notes"], ["notatka zadanie z matmy na piątek"], { desktop: true }),
    P("system", "⚙️", ["System", "IP, blokada ekranu, ustawienia"], ["System", "IP, lock screen, settings"], ["ip", "zablokuj", "lock", "ustawienia", "settings", "wtyczki", "plugins", "wyjdz", "wyjdź", "quit", "info"], ["ip", "zablokuj"], { desktop: true }),
  ];
  const byKeyword = (kw) => PLUGINS.find((p) => p.keywords.includes(kw));
  const pluginById = (id) => PLUGINS.find((p) => p.id === id);

  function usage(id) {
    const p = pluginById(id === "grupy" || id === "losuj" ? "random" : id === "ile" ? "dates" : id);
    return p.examples.map((e) => ({ icon: p.icon, title: e, sub: tr("example"), fill: e }));
  }
  function errRow(title) { return { icon: "⚠️", title, err: true }; }

  function helpResults(args) {
    const needle = args.trim().toLowerCase();
    return PLUGINS
      .filter((p) => !needle || `${p.name.pl} ${p.name.en} ${p.desc[lang]} ${p.keywords.join(" ")}`.toLowerCase().includes(needle))
      .map((p) => ({
        icon: p.icon,
        title: `${p.name[lang]} – ${p.desc[lang]}`,
        sub: tr("helpSub", { e: p.examples[0] }) + (p.desktop ? tr("desktopTag") : ""),
        fill: p.desktop ? undefined : p.examples[0],
        go: p.desktop ? "#p-usefulbar" : undefined,
      }));
  }

  function completions(text) {
    text = text.trim().toLowerCase();
    if (!text || text.includes(" ")) return [];
    const out = [];
    for (const p of PLUGINS) {
      const kw = p.keywords.find((k) => k.startsWith(text) && k !== text);
      if (kw) out.push({ icon: p.icon, title: kw, sub: `${p.name[lang]} – ${p.desc[lang]}`, fill: kw + " ", score: -1 });
    }
    return out;
  }

  /* ------------------------------------------------------------ wyszukiwanie */
  function parseQuery(text) {
    const raw = text.trim();
    const sp = raw.search(/\s/);
    return sp < 0 ? { raw, kw: raw.toLowerCase(), args: "" } : { raw, kw: raw.slice(0, sp).toLowerCase(), args: raw.slice(sp + 1).trim() };
  }

  // Zwraca { now: [...wyniki od razu], later: Promise<[...]> | null }
  function search(text) {
    const q = parseQuery(text);
    if (!q.raw) {
      return {
        now: ["calc 15% z 240", "kurs eur", "pogoda Kraków", "tl hello", "15:00 nowy jork na pl", "5 km na mile", "timer 10s herbata", "haslo", "kostka 2d6", "?"]
          .map((e) => ({ icon: (byKeyword(parseQuery(e).kw) || pluginById(parseConversion(e) ? "time" : "units")).icon, title: e, sub: tr("try"), fill: e })),
        later: null,
      };
    }
    const p = byKeyword(q.kw);
    const safe = (fn) => { try { return fn(); } catch (e) { return [errRow(e instanceof CalcError ? e.message : tr("badExpr"))]; } };
    if (p) {
      if (p.desktop) {
        return { now: [{ icon: p.icon, title: tr("desktop", { n: p.name[lang] }), sub: tr("desktopSub"), go: "#p-usefulbar", score: 10 }], later: null };
      }
      switch (p.id) {
        case "calc": return { now: q.args ? safe(() => calcResults(q.args, 10)) : usage("calc"), later: null };
        case "units": return { now: q.args ? unitResults(q.args, 10, true) : usage("units"), later: null };
        case "fx": return { now: [], later: fxResults(q.args) };
        case "weather": return { now: [], later: weatherResults(q.args) };
        case "tl": return { now: [], later: translateResults(q.args) };
        case "time": return { now: timeResults(q.args), later: null };
        case "timer": return { now: timerResults(q.kw, q.args), later: null };
        case "search": return { now: q.args ? [searchRow(q.kw, q.args, 10)] : [{ icon: ENGINES[q.kw][2], title: tr("sEmpty", { n: ENGINES[q.kw][0] }) }], later: null };
        case "password": return { now: passwordResults(q.args), later: null };
        case "random": return { now: randomResults(q.kw, q.args), later: null };
        case "dates": return { now: dateResults(q.kw, q.args), later: null };
        case "help": return { now: helpResults(q.args), later: null };
        default: return { now: [], later: null };
      }
    }
    // bez słowa kluczowego: kalkulator, jednostki, podpowiedzi i Google na końcu
    const out = [];
    if (looksLikeMath(q.raw)) { try { out.push(...calcResults(q.raw, 20)); } catch (_) { /* to nie działanie */ } }
    out.push(...unitResults(q.raw, 25, false));
    const conv = parseConversion(q.raw);
    if (conv) { try { out.push(conversionRow(conv, 25)); } catch (_) { /* brak strefy w przeglądarce */ } }
    out.push(...completions(q.raw));
    out.push(searchRow("g", q.raw, -10));
    return { now: out, later: null };
  }

  /* ------------------------------------------------------------ widok */
  const hintFor = (r) => (r.copy != null ? tr("copy") : r.open ? tr("open") : r.run ? tr("run") : r.fill ? tr("fill") : r.go ? tr("go") : "");
  const sortRows = (rows) => rows.map((r, i) => [r, i]).sort((a, b) => (b[0].score || 0) - (a[0].score || 0) || a[1] - b[1]).map((x) => x[0]);

  function render() {
    list.innerHTML = results.map((r, i) => {
      const hint = hintFor(r);
      return `<li id="ub-opt-${i}" role="option" aria-selected="${i === sel}" class="ub-row${i === sel ? " sel" : ""}${r.err ? " err" : ""}${r.loading ? " loading" : ""}" data-i="${i}">
        <span class="ub-ico" aria-hidden="true">${r.loading ? '<span class="ub-spin"></span>' : esc(r.icon || "•")}</span>
        <span class="ub-text"><span class="ub-title">${esc(r.title)}</span>${r.sub ? `<span class="ub-sub">${esc(r.sub)}</span>` : ""}</span>
        ${hint ? `<span class="ub-hint mono">↵ ${esc(hint)}</span>` : ""}
      </li>`;
    }).join("");
    if (results.length) input.setAttribute("aria-activedescendant", `ub-opt-${sel}`);
    else input.removeAttribute("aria-activedescendant");
    keepVisible();
  }

  function setSel(i) {
    if (!results.length) return;
    sel = (i + results.length) % results.length;
    list.querySelectorAll(".ub-row").forEach((li, j) => {
      li.classList.toggle("sel", j === sel);
      li.setAttribute("aria-selected", String(j === sel));
    });
    input.setAttribute("aria-activedescendant", `ub-opt-${sel}`);
    keepVisible();
  }

  function keepVisible() {
    const li = list.children[sel];
    if (!li) return;
    // przewijamy tylko listę, nigdy całej strony
    if (li.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop;
    else if (li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop + li.offsetHeight - list.clientHeight;
  }

  function update() {
    const my = ++seq;
    clearTimeout(netTimer);
    const { now, later } = search(input.value);
    if (later) {
      results = [{ icon: "", title: tr("loading"), loading: true }];
      sel = 0;
      render();
      netTimer = setTimeout(() => {
        later.catch(() => [errRow(tr("oops"))]).then((rows) => {
          if (my !== seq) return;
          results = sortRows(rows);
          sel = 0;
          render();
        });
      }, 0);
      return;
    }
    results = sortRows(now);
    sel = 0;
    list.scrollTop = 0;
    render();
  }

  // Zapytania do sieci wysyłamy dopiero, gdy użytkownik przestanie pisać.
  let typingTimer = 0;
  function onInput() {
    const q = parseQuery(input.value);
    const p = byKeyword(q.kw);
    clearTimeout(typingTimer);
    if (p && p.net) {
      seq++;
      results = [{ icon: "", title: tr("loading"), loading: true }];
      sel = 0;
      render();
      typingTimer = setTimeout(update, 450);
    } else {
      update();
    }
  }

  function toast(msg, ms = 2200) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), ms);
  }

  function exec(r) {
    if (!r || r.loading) return;
    if (r.copy != null) {
      const done = () => toast(tr("copied", { v: r.copy.length > 40 ? r.copy.slice(0, 40) + "…" : r.copy }));
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(r.copy).then(done, () => toast(tr("copyFail")));
      else toast(tr("copyFail"));
    } else if (r.open) {
      window.open(r.open, "_blank", "noopener,noreferrer");
    } else if (r.run) {
      r.run();
      input.value = "";
      update();
    } else if (r.fill) {
      input.value = r.fill;
      input.focus({ preventScroll: true });
      onInput();
    } else if (r.go) {
      const target = document.querySelector(r.go);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.remove("flash"); void target.offsetWidth; target.classList.add("flash");
      }
    }
  }

  /* ------------------------------------------------------------ zdarzenia */
  input.addEventListener("input", onInput);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel(sel + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel(sel - 1); }
    else if (e.key === "Enter") { e.preventDefault(); exec(results[sel]); }
    else if (e.key === "Tab" && !e.shiftKey) {
      const r = results[sel];
      if (r && r.fill && input.value !== r.fill) { e.preventDefault(); input.value = r.fill; onInput(); }
    } else if (e.key === "Escape") {
      if (input.value) { input.value = ""; update(); } else input.blur();
    }
  });
  list.addEventListener("pointermove", (e) => {
    const li = e.target.closest(".ub-row");
    if (li && +li.dataset.i !== sel) setSel(+li.dataset.i);
  });
  list.addEventListener("click", (e) => {
    const li = e.target.closest(".ub-row");
    if (li) exec(results[+li.dataset.i]);
  });
  document.getElementById("demo-chips").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-q]");
    if (!b) return;
    input.value = b.dataset.q;
    input.focus({ preventScroll: true });
    onInput();
  });

  // „/” albo Alt/Option + Spacja na stronie – przejdź do demo.
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    const typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    const altSpace = e.altKey && !e.ctrlKey && !e.metaKey && e.code === "Space";
    if ((e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) || (altSpace && t !== input)) {
      e.preventDefault();
      document.getElementById("demo").scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus({ preventScroll: true });
      input.select();
    }
  });

  function renderCombo() {
    const space = lang === "en" ? "Space" : "Spacja";
    const mod = os === "win" ? "Alt" : "⌥";
    comboEl.innerHTML = `<kbd>${mod}</kbd><span>+</span><kbd>${space}</kbd>`;
  }

  window.UBDemo = {
    setLang(l) {
      lang = l === "en" ? "en" : "pl";
      input.placeholder = tr("placeholder");
      renderCombo();
      renderTimers();
      update();
    },
    setOS(o) { os = o; renderCombo(); },
  };

  input.placeholder = tr("placeholder");
  renderCombo();
  update();
})();
