import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm";
import { LANG, LOCALE, T as TT, setLang, langExplicit, translateDom } from "./i18n.js?v=136";
let SOLO = false; // alleen verder: geen partner, dus ook geen goedkeuring
// teksten die over 'jullie' gaan krijgen in de solo-stand een eigen versie
const SOLO_NL = {"Jullie ei is uitgekomen! 🎉": "Je ei is uitgekomen! 🎉", "Ik mis jullie.": "Ik mis je.", "Ik lees een boek over jullie. Spannend.": "Ik lees een boek over jou. Spannend.", "Ik zie een date aankomen! Ik zwaai alvast.": "Ik zie iets leuks aankomen! Ik zwaai alvast.", "Ik zoek jullie volgende date. Nog niks te zien.": "Ik zoek je volgende uitje. Nog niks te zien.", ". Jullie ook?": ". Jij ook?", "Misschien iets voor jullie: ": "Misschien iets voor jou: ", "Ik rende op jullie af. De muur was eerder.": "Ik rende op je af. De muur was eerder.", "Ik viel bijna. Voor jullie.": "Ik viel bijna. Voor jou.", "Zo zie ik jullie veel beter.": "Zo zie ik je veel beter.", "Zal ik iets leuks voor jullie uitzoeken?": "Zal ik iets leuks voor je uitzoeken?", "Ik heb geteld: jullie hebben ": "Ik heb geteld: je hebt ", " dingen samen gepland. Ik nul. Oneerlijk.": " leuke dingen gepland. Ik nul. Oneerlijk.", "Ik bots overal tegenaan. Vooral tegen jullie. Uit liefde.": "Ik bots overal tegenaan. Vooral tegen jou. Uit liefde.", "Er staat niks samen gepland. Ik val bijna flauw.": "Er staat niks leuks gepland. Ik val bijna flauw.", "Ik heb honger… stuur eens een hartje?": "Ik heb honger… plan eens iets leuks?", "Wanneer gaan jullie weer iets leuks doen?": "Wanneer ga je weer iets leuks doen?", "Ik denk aan jullie. De hele dag eigenlijk.": "Ik denk aan je. De hele dag eigenlijk.", "Kies de kleur van jouw stipjes en van wat jullie samen doen. Elke kleur kan maar één keer.": "Kies de kleur van je stipjes. Elke kleur kan maar één keer.", "Geef kinderen of huisdieren een eigen stipje. Ze krijgen geen account: jullie plannen voor ze in.": "Geef kinderen of huisdieren een eigen stipje. Ze krijgen geen account: jij plant voor ze in.", "Met een persoonlijke link (iCal) zie je jullie Okiduo-afspraken in Google Agenda, Apple Agenda of Outlook. Alleen lezen. De andere app haalt de link zelf op en dat kan uren duren: Google Agenda doet er soms een dag over. Vernieuwen daar helpt niet.": "Met een persoonlijke link (iCal) zie je je Okiduo-afspraken in Google Agenda, Apple Agenda of Outlook. Alleen lezen. De andere app haalt de link zelf op en dat kan uren duren: Google Agenda doet er soms een dag over. Vernieuwen daar helpt niet.", "Deel deze link met niemand: wie hem heeft, kan jullie afspraken lezen. Uitgelekt? Maak een nieuwe link.": "Deel deze link met niemand: wie hem heeft, kan je afspraken lezen. Uitgelekt? Maak een nieuwe link.", "Kies wat je wilt aanpassen. Zodra jullie met z'n tweeën zijn, doen jullie dit om de beurt.": "Kies wat je wilt aanpassen.", "Wij plannen onze dates met Okiduo. Gratis en erg leuk voor stellen: ": "Ik plan mijn leuke dingen met Okiduo. Gratis en erg handig: ", "Nog geen speciale dagen. Begin met de dag dat jullie samen zijn, of jullie verjaardagen.": "Nog geen speciale dagen. Begin met een verjaardag of een dag die je niet wilt vergeten.", "Nog geen eigen ideeën. Wat zouden jullie graag eens samen doen?": "Nog geen eigen ideeën. Wat zou je graag eens doen?", "Het potje is nog leeg. Wat zouden jullie graag eens samen doen?": "Het potje is nog leeg. Wat zou je graag eens doen?", "Wat dachten jullie van…": "Wat dacht je van…", "Kies jullie plaats…": "Kies je plaats…", "Kies jullie plaats, dan komen er ook date-tips uit de buurt in het potje.": "Kies je plaats, dan komen er ook tips uit de buurt in het potje.", "Hiervoor moet je reserveren. Doe dat eerst, zodat jullie niet voor niets gaan.": "Hiervoor moet je reserveren. Doe dat eerst, zodat je niet voor niets gaat.", "🎯 Tips die bij jullie passen": "🎯 Tips die bij je passen", "Jullie plaats": "Je plaats", "Wat vinden jullie leuk? Dan passen de tips beter bij jullie.": "Wat vind je leuk? Dan passen de tips beter bij je.", "Wij": "Voor mij", "Jullie twee kleuren": "Twee kleuren", "Date-ideeën en vrije dagen aanwijzen": "Ideeën en vrije dagen aanwijzen", "Samen koken": "Lekker koken", "Samen in bad": "Lang in bad", "Markt en samen koken": "Markt en lekker koken", "Samen sinds, trouwdag, eerste date…": "Jubileum, trouwdag, eerste werkdag…", "Nieuw idee, bijv. samen sushi maken": "Nieuw idee, bijv. sushi maken"};
// Bumpy past zijn toon aan de uitstraling van wie kijkt: vrouwelijk zoals hij was, mannelijk als maatje, neutraal rustig
var LOOK_NOW = "neutraal";
const LOOK_ALT = {"mannelijk": {"Aww. Zeg het vanavond eens hardop. Ik luister mee.": "Goed antwoord. Zeg het vanavond eens hardop. Scoort altijd.", "Doei! Mwah!": "Later! Boks.", "Slijmbal. Maar wel een lieve.": "Charmeur. Respect.", "Kom hier. Dikke knuffel van een klein hartje.": "Kop op. Ik sta naast je, ook al ben ik klein.", "Je bent iemands lievelingsmens. Ik weet toevallig wie.": "Je bent iemands favoriet. Ik verklap niet wie.", "Ik heb honger… stuur eens een hartje?": "Ik heb honger… stuur eens een boks?", "Even pauze. Lief zijn is hard werken.": "Even pauze. Topper zijn is zwaar werk.", "Ik geef de liefde water. Moet af en toe.": "Ik check de banden van de liefde. Staat goed op spanning.", "Ik brei een sjaal. Voor een hartje. Lastige maat.": "Ik sleutel aan de agenda. Er zat een dinsdag los.", "Ik vis naar complimentjes.": "Ik vis. Gewoon vissen. Geen complimentjes.", "Zeeotters houden elkaars pootje vast als ze slapen. Lief hè.": "Een hart pompt zo'n 7.000 liter bloed per dag. Ik doe er een beetje van.", "Soms droom ik dat ik een aardbei ben.": "Soms droom ik dat ik een bal ben. Dan stuiter ik.", "Je mag er best om lachen. Aardbeien zijn sterk.": "Lach maar. Ballen komen altijd terug.", "Mijn lievelingsdag is die met een stipje.": "Mijn favoriete dag is die met een plan.", "Psst. Je ziet er goed uit vandaag.": "Psst. Lekker bezig vandaag.", "Je ziet er goed uit vanaf hier beneden.": "Vanaf hier beneden zie je er sterk uit.", "Zal ik een hartje sturen naar ": "Zal ik een boks sturen naar ", " eens een hartje. Kost niks. Ik krijg er ook een hapje van.": " eens een boks. Kost niks. Ik krijg er ook een hapje van.", " een hartje willen sturen? Daar wordt iemand blij van.": " een boks willen sturen? Daar knapt iemand van op.", " wacht al de hele dag op een hartje. Ik zeg het maar. Tikken.": " wacht al de hele dag op een boks. Ik zeg het maar. Tikken.", " heeft honger. Stuur een hartje of plan iets leuks.": " heeft honger. Stuur een boks of plan iets leuks.", " slaapt. Eén hartje maakt hem wakker.": " slaapt. Eén boks maakt hem wakker.", "Ik wacht op post. Hartjes tellen ook.": "Ik wacht op post. Boksen tellen ook.", "Ik spaar hartjes. Stuur er gerust een.": "Ik spaar boksen. Stuur er gerust een.", "Ik zie een date aankomen! Ik zwaai alvast.": "Ik zie een date aankomen. Strak plan.", "Het ei komt bijna uit. Blijf lief voor elkaar, dan gaat het sneller.": "Het ei komt bijna uit. Blijf goed voor elkaar, dan gaat het sneller."}, "neutraal": {"Doei! Mwah!": "Doei! Tot zo.", "Slijmbal. Maar wel een lieve.": "Goed antwoord. Daar kan niemand iets tegenin brengen.", "Kom hier. Dikke knuffel van een klein hartje.": "Dat mag er zijn. Ik blijf even bij je.", "Aww. Zeg het vanavond eens hardop. Ik luister mee.": "Mooi. Zeg het vanavond eens hardop.", "Ik heb honger… stuur eens een hartje?": "Ik heb honger… stuur eens een seintje?", "Zal ik een hartje sturen naar ": "Zal ik een seintje sturen naar ", " eens een hartje. Kost niks. Ik krijg er ook een hapje van.": " eens een seintje. Kost niks. Ik krijg er ook een hapje van.", " een hartje willen sturen? Daar wordt iemand blij van.": " een seintje willen sturen? Daar wordt iemand blij van.", " wacht al de hele dag op een hartje. Ik zeg het maar. Tikken.": " wacht al de hele dag op een seintje. Ik zeg het maar. Tikken.", " heeft honger. Stuur een hartje of plan iets leuks.": " heeft honger. Stuur een seintje of plan iets leuks.", " slaapt. Eén hartje maakt hem wakker.": " slaapt. Eén seintje maakt hem wakker.", "Ik wacht op post. Hartjes tellen ook.": "Ik wacht op post. Seintjes tellen ook.", "Ik spaar hartjes. Stuur er gerust een.": "Ik spaar seintjes. Stuur er gerust een.", "Je bent iemands lievelingsmens. Ik weet toevallig wie.": "Je bent voor iemand heel belangrijk. Ik weet toevallig wie."}};
const T = (s) => { let x = SOLO && SOLO_NL[s] ? SOLO_NL[s] : s; const a = LOOK_ALT[LOOK_NOW]; if (a && a[x]) x = a[x]; return TT(x); };
import { petSvg } from "./pet.js?v=136";
translateDom(document);

const SUPABASE_URL = "https://zmrwhlsnftvdpmcsjuii.supabase.co";
const SUPABASE_KEY = "sb_publishable_iOJIZswa4AIfuipwxB76TQ_7Lbd_Do1";
const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
});

/* ---------- uitstraling ---------- */
const LOOKS = {
  vrouwelijk: { label: T("Vrouwelijk"), desc: T("Zacht, rond en met hartjes"), emoji: "💛", burst: ["💛", "💖", "💗", "🧡", "💕"], thing: T("hartje"), Thing: T("Hartje"), how: T("Tik op het hart") },
  mannelijk: { label: T("Mannelijk"), desc: T("Strak, donkerblauw en hoekig"), emoji: "👊", burst: ["👊", "🤜", "🤛", "⚡", "🔥"], thing: T("boks"), Thing: T("Boks"), how: T("Tik op de vuist") },
  neutraal: { label: T("Neutraal"), desc: T("Rustig groen, niet te zoet en niet te stoer"), emoji: "✨", burst: ["✨", "💫", "⭐", "🌟"], thing: T("seintje"), Thing: T("Seintje"), how: T("Tik op de ster") },
};
let look = "neutraal";
function applyLook(v) {
  look = LOOKS[v] ? v : "neutraal"; LOOK_NOW = look;
  document.documentElement.dataset.look = look;
  try { localStorage.setItem("ok-look", look); } catch {}
  try {
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    if (bg) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", bg));
  } catch {}
  const b = document.getElementById("loveBtn");
  if (b) { b.textContent = LOOKS[look].emoji; b.setAttribute("aria-label", T("Stuur een ") + LOOKS[look].thing); }
}
try { applyLook(localStorage.getItem("ok-look") || "neutraal"); } catch { applyLook("neutraal"); }
const EMOJI = ["💛", "🍝", "🎬", "🎉", "✈️", "🏠", "🏃", "🎂", "☕", "🛒", "👨‍👩‍👧", "🍷"];
const NAME = { p1: "", p2: "" };
const WHO_LABEL = { samen: T("Samen"), p1: "", p2: "" };
const nm = (slot) => NAME[slot] || T("je partner");
const oSlot = () => (me === "p1" ? "p2" : "p1");
const oName = () => nm(oSlot());
const $ = (id) => document.getElementById(id);
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};

let me = null;          // "p1" of "p2"
let uid = null, coupleCode = "";
let events = [], extEvents = [], sharedEvents = [], SHARES = [];
// alleen-lezen in de agenda: gekoppelde agenda's en wat een ex deelt over een kind of huisdier
// staat iets zowel in Okiduo als in je eigen Google- of Outlook-agenda (zelfde dag, tijd en titel), dan tonen we het één keer: de Okiduo-afspraak
const dupKey = (e) => e.date + "|" + (e.all_day ? "" : e.start_time || "") + "|" + String(e.title || "").trim().toLowerCase();
// een losse afspraak uit Google of Outlook die je niet in Okiduo wilt zien: alleen voor jou, op naam van je account
const extHidden = () => { try { return new Set(JSON.parse(ls.get("ok-ext-hide-" + uid) || "[]")); } catch { return new Set(); } };
function extHide(e, on) {
  const h = extHidden(); if (on) h.add(e.ext_id); else h.delete(e.ext_id);
  ls.set("ok-ext-hide-" + uid, JSON.stringify([...h].slice(-300))); render();
}
const readOnly = () => {
  const mine = new Set(events.filter((e) => e.status !== "declined").map(dupKey)), hid = extHidden();
  return extEvents.filter((x) => !mine.has(dupKey(x)) && !hid.has(x.ext_id)).concat(sharedEvents);
};
let loaded = false;
const now = new Date();
let cur = new Date(now.getFullYear(), now.getMonth(), 1);
let sel = ymd(now);
let form = { who: "samen", plus: [], emoji: EMOJI[0] };
let confirmDel = null;
let channel = null;
let isAdmin = false, tips = [], tipStats = [], city = null, tipsLoaded = false, confirmTip = null, tipEditId = null;
let specialDays = [], ideas = [], wijLoaded = false, confirmIdea = null, lastSurprise = null;

/* ---------- helpers ---------- */
function ymd(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function parse(s) { const p = s.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]); }
const fMonth = new Intl.DateTimeFormat(LOCALE, { month: "long", year: "numeric" });
const fDay = new Intl.DateTimeFormat(LOCALE, { weekday: "long", day: "numeric", month: "long" });
const fShort = new Intl.DateTimeFormat(LOCALE, { weekday: "short", day: "numeric", month: "short" });
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
const fDM = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" });
function addDays(k, n) { const d = parse(k); d.setDate(d.getDate() + n); return ymd(d); }
function spans(ev) { return !!ev.end_date && ev.end_date > ev.date; }
function daysOf(ev) { const out = [ev.date]; if (!spans(ev)) return out; let k = ev.date; while (k < ev.end_date && out.length < 64) { k = addDays(k, 1); out.push(k); } return out; }
function timeText(ev) {
  if (!spans(ev)) return ev.all_day ? T("Hele dag") : (ev.start_time || "") + (ev.end_time ? " – " + ev.end_time : "");
  const a = fDM.format(parse(ev.date)), b = fDM.format(parse(ev.end_date));
  return ev.all_day ? a + T(" t/m ") + b : a + " " + ev.start_time + " – " + b + (ev.end_time ? " " + ev.end_time : "");
}
function whenText(ev) { return spans(ev) ? timeText(ev) : fShort.format(parse(ev.date)) + " · " + timeText(ev); }
function sortEv(a, b) { return (a.date + (a.all_day ? "00" : a.start_time || "")).localeCompare(b.date + (b.all_day ? "00" : b.start_time || "")); }
function showNote(t) { $("note").textContent = t || ""; $("note").hidden = !t; }

/* ---------- holidays ---------- */
function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1); }
const hCache = {};
function holidays(y) {
  if (hCache[y]) return hCache[y];
  const H = {}; const D = (m, d) => new Date(y, m - 1, d); const E = easter(y); const off = (n) => new Date(y, E.getMonth(), E.getDate() + n);
  const add = (d, full, short, icon) => { const k = ymd(d); if (H[k]) H[k].full += " & " + full; else H[k] = { full, short, icon }; };
  const nthSun = (m, n) => { const f = D(m, 1); return D(m, 1 + (7 - f.getDay()) % 7 + 7 * (n - 1)); };
  const NL = LANG === "nl";
  add(D(1, 1), T("Nieuwjaarsdag"), T("Nieuwjaar"), "🎆"); add(D(2, 14), T("Valentijnsdag"), T("Valentijn"), "💝");
  if (NL) add(off(-2), "Goede Vrijdag", "Goede Vr.", "🌿"); add(E, T("Eerste Paasdag"), T("Pasen"), "🐣"); if (NL) add(off(1), "Tweede Paasdag", "2e Pasen", "🐣");
  if (NL) {
    let kd = D(4, 27); if (kd.getDay() === 0) kd = D(4, 26); add(kd, "Koningsdag", "Koningsdag", "👑");
    add(D(5, 5), "Bevrijdingsdag", "Bevrijding", "🕊️"); add(off(39), "Hemelvaartsdag", "Hemelvaart", "☁️");
    add(nthSun(5, 2), "Moederdag", "Moederdag", "💐"); add(off(49), "Eerste Pinksterdag", "Pinksteren", "🔥"); add(off(50), "Tweede Pinksterdag", "2e Pinkst.", "🔥");
    add(nthSun(6, 3), "Vaderdag", "Vaderdag", "👔"); add(D(12, 5), "Pakjesavond", "Sinterklaas", "🎁");
  }
  add(D(12, 25), T("Eerste Kerstdag"), T("Kerst"), "🎄"); if (NL) add(D(12, 26), "Tweede Kerstdag", "2e Kerst", "🎄"); add(D(12, 31), T("Oudejaarsavond"), T("Oudjaar"), "🥂");
  return (hCache[y] = H);
}

/* ---------- foutcodes van de server ---------- */
const ERR = {
  E_EMAIL: T("Dit e-mailadres is geen geldig adres."),
  E_PASSWORD: T("Je wachtwoord moet minstens 8 tekens hebben."),
  E_EXISTS: T("Voor dit e-mailadres bestaat al een account. Log gewoon in."),
  E_BUSY: T("Het is nu erg druk. Probeer het over een uur opnieuw."),
  E_CHECK: T("De controle lukte niet. Ververs de pagina en probeer het opnieuw."),
  E_NAME: T("Vul je naam in (hooguit 24 tekens)."),
  E_CODE: T("Deze code klopt niet. Vraag je partner hem opnieuw te sturen."),
  E_FULL: T("Bij deze agenda horen al twee mensen."),
  E_DECIDED: T("Dit verzoek is al beslist."),
  E_PENDING_CHANGE: T("Er wacht al een wijziging op goedkeuring."),
  E_NOT_YOURS: T("Alleen wie het toevoegde kan dit aanpassen."),
  E_INVALID: T("Niet alles is goed ingevuld."),
  E_OTHER_ONLY: T("Alleen de ander kan dit goedkeuren."),
  E_NOT_FOUND: T("Deze afspraak bestaat niet meer."),
};
function errText(e, fallback) {
  const raw = typeof e === "string" ? e : (e && (e.message || e.error)) || "";
  const m = /E_[A-Z_]+/.exec(raw);
  return (m && ERR[m[0]]) || fallback;
}

/* ---------- login ---------- */
// een uitnodiging van iemand anders, via "Zet in mijn Okiduo" op de uitnodigingspagina
const invPending = (() => {
  try {
    const q = new URLSearchParams(location.search); const t = q.get("inv");
    if (t && /^[0-9a-f]{32}$/.test(t)) {
      ls.set("ok-inv-pending", t + "|" + Date.now());
      q.delete("inv"); history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
    }
    const v = (ls.get("ok-inv-pending") || "").split("|");
    return /^[0-9a-f]{32}$/.test(v[0] || "") && Date.now() - Number(v[1] || 0) < 3600000 ? v[0] : "";
  } catch { return ""; }
})();
// een uitnodiging om de afspraken van een kind te delen (co-ouderschap): okiduo.com/?deel=CODE
const coPending = (() => {
  try {
    const q = new URLSearchParams(location.search); const c = (q.get("deel") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
    if (c) { ls.set("ok-co-pending", c + "|" + Date.now()); q.delete("deel"); history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash); }
    const v = (ls.get("ok-co-pending") || "").split("|");
    return v[0] && Date.now() - Number(v[1] || 0) < 7 * 86400000 ? v[0] : "";
  } catch { return ""; }
})();
const joinCode = (() => {
  try {
    const c = new URLSearchParams(location.search).get("join");
    const q = new URLSearchParams(location.search);
    if (q.get("via") === "share") ls.set("ok-via", "share");
    if (c) ls.set("ok-join", c.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8));
    if (c || q.get("via")) history.replaceState(null, "", location.pathname);
  } catch {}
  return ls.get("ok-join") || "";
})();
function showView(v) {
  document.documentElement.classList.remove("boot-app");
  if (v === "land") siteHit("start");
  $("landView").hidden = v !== "land"; $("loginView").hidden = v !== "login"; $("onboardView").hidden = v !== "onboard"; $("appView").hidden = v !== "app";
  if (v !== "app") { $("fab").hidden = true; $("petMini").hidden = true; $("petSay").hidden = true; }
  else $("petMini").hidden = view !== "cal" && view !== "req";
}
/* ---------- controle bij aanmelden: onzichtbaar, alleen bij twijfel een vinkje (Cloudflare Turnstile) ---------- */
const TS_KEY = "0x4AAAAAAGd8RhqwFDbKgmLx";
let tsId = null, tsToken = "", tsWait = null, tsLoading = false;
function tsLoad() {
  if (window.turnstile) return tsRender();
  if (tsLoading) return;
  tsLoading = true;
  const s = document.createElement("script"); s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; s.async = true;
  s.onload = tsRender; s.onerror = () => { tsLoading = false; };
  document.head.appendChild(s);
}
function tsRender() {
  if (!window.turnstile || tsId !== null || !createMode) return;
  try {
    tsId = window.turnstile.render("#tsBox", { sitekey: TS_KEY, appearance: "interaction-only", language: LANG,
      callback: (t) => { tsToken = t; if (tsWait) tsWait(t); },
      "expired-callback": () => { tsToken = ""; try { window.turnstile.reset(tsId); } catch {} },
      "error-callback": () => { tsToken = ""; return true; } });
  } catch {}
}
// het bewijs van de controle; leeg als de controle niet geladen kon worden (de server beslist dan)
function tsGet() {
  if (tsToken || !window.turnstile || tsId === null) return Promise.resolve(tsToken);
  return new Promise((ok) => { const t = setTimeout(() => { tsWait = null; ok(""); }, 10000); tsWait = (v) => { clearTimeout(t); tsWait = null; ok(v); }; });
}
function tsReset() { tsToken = ""; try { if (window.turnstile && tsId !== null) window.turnstile.reset(tsId); } catch {} }

// bezoekteller voor de website: alleen een aantal per dag, één keer per bezoek, geen cookies. Zoekmachines en wie hier al een account heeft tellen niet mee.
function siteHit(page) {
  try {
    if (/bot|crawl|spider|slurp|google|bing|duckduck|yandex|baidu|lighthouse|facebookexternalhit|whatsapp/i.test(navigator.userAgent || "")) return;
    if (ls.get("ok-known") || sessionStorage.getItem("ok-hit-" + page)) return;
    sessionStorage.setItem("ok-hit-" + page, "1");
    sb.rpc("ok_site_hit", { p_page: page }).then(() => {}, () => {});
  } catch {}
}
let createMode = false;
function setLoginMode(c) {
  createMode = c;
  $("loginLead").textContent = coPending ? (c ? T("Iemand wil de afspraken van jullie kind met je delen. Maak eerst je eigen gratis agenda; daarna start het delen vanzelf.") : T("Log in om het delen te starten."))
    : c ? T("Kies je eigen wachtwoord. Dat doe je maar één keer.") : T("Log in om jullie agenda te openen.");
  $("loginBtn").textContent = c ? T("Account aanmaken") : T("Inloggen");
  $("modeBtn").textContent = c ? T("Ik heb al een account") : T("Nieuw hier? Maak een account");
  $("lPass").autocomplete = c ? "new-password" : "current-password";
  $("forgotBtn").hidden = c;
  $("loginErr").hidden = true;
  if (c) tsLoad();
}
setLoginMode(!!joinCode);
$("modeBtn").onclick = () => setLoginMode(!createMode);
/* wachtwoord vergeten: mail met een link, daarna een nieuw wachtwoord kiezen */
$("forgotBtn").onclick = async () => {
  const email = $("lEmail").value.trim().toLowerCase();
  const say = (m) => { $("loginErr").textContent = m; $("loginErr").hidden = false; };
  if (!email) return say(T("Vul eerst je e-mailadres in en tik dan opnieuw op Wachtwoord vergeten."));
  $("forgotBtn").disabled = true;
  try {
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    say(error && /rate|seconds/i.test(error.message) ? T("Je hebt net al een mail aangevraagd. Probeer het over een minuut opnieuw.")
      : T("Als dit adres bij ons bekend is, krijg je binnen een paar minuten een mail met een link. Kijk ook bij ongewenste mail."));
  } catch { say(T("Geen verbinding. Controleer je internet.")); }
  finally { $("forgotBtn").disabled = false; }
};
$("pwForm").onsubmit = async (e) => {
  e.preventDefault();
  const err = (m) => { $("pwErr").textContent = m; $("pwErr").hidden = false; };
  if ($("pwNew").value.length < 8) return err(T("Je wachtwoord moet minstens 8 tekens hebben."));
  $("pwSave").disabled = true;
  try {
    const { error } = await sb.auth.updateUser({ password: $("pwNew").value });
    if (error) return err(T("Opslaan lukte niet. Vraag een nieuwe mail aan en probeer het opnieuw."));
    // nieuw wachtwoord: alle andere apparaten worden uitgelogd, zodat niemand met een oude sessie kan blijven meekijken
    try { await sb.auth.signOut({ scope: "others" }); } catch {}
    $("pwScrim").hidden = true; $("pwNew").value = ""; toast(T("Je nieuwe wachtwoord is opgeslagen"), "");
  } catch { err(T("Geen verbinding. Controleer je internet.")); }
  finally { $("pwSave").disabled = false; }
};
const fromLand = (create) => { $("landView").dataset.skip = "1"; setLoginMode(create); showView("login"); setTimeout(() => { try { $("lEmail").focus(); } catch {} }, 60); };
try { $("landPet").innerHTML = petSvg({ stage: "kind", mood: "blij" }); } catch {}
// vanaf een onderwerppagina ("Maak een datumprikker") meteen naar account maken
try { if (coPending && !ls.get("ok-known")) { $("landView").dataset.skip = "1"; setLoginMode(true); } } catch {}
try { if (new URLSearchParams(location.search).get("start")) { $("landView").dataset.skip = "1"; setLoginMode(true); history.replaceState(null, "", location.pathname + location.hash); } } catch {}
$("landStart").onclick = () => fromLand(true); $("landStart2").onclick = () => fromLand(true); $("landLogin").onclick = () => fromLand(false);
$("backLand").onclick = () => showView("land");
$("landLang").textContent = LANG === "nl" ? "🇬🇧 English" : "🇳🇱 Nederlands";
$("landLang").onclick = () => { setLang(LANG === "nl" ? "en" : "nl"); location.reload(); };
$("loginForm").onsubmit = async (e) => {
  e.preventDefault();
  const email = $("lEmail").value.trim().toLowerCase();
  const password = $("lPass").value;
  const err = (m) => { $("loginErr").textContent = m; $("loginErr").hidden = false; };
  if (!email) return err(T("Vul je e-mailadres in."));
  if (password.length < 8) return err(T("Je wachtwoord moet minstens 8 tekens hebben."));
  $("loginBtn").disabled = true;
  try {
    if (createMode) {
      const r = await fetch(SUPABASE_URL + "/functions/v1/okiduo-account", {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY },
        body: JSON.stringify({ action: "signup", email, password, check: await tsGet() }),
      });
      tsReset();
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return err(errText(j, T("Account aanmaken lukte niet.")));
    }
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) return err(/invalid/i.test(error.message) ? T("E-mailadres of wachtwoord klopt niet.") : T("Inloggen lukte niet. Controleer je internet."));
  } catch {
    err(T("Geen verbinding. Controleer je internet."));
  } finally {
    $("loginBtn").disabled = false;
  }
};

/* ---------- welkom: naam kiezen, agenda starten of meedoen ---------- */
let joinMode = !!joinCode, obSolo = !!coPending;
function syncOnboard() {
  $("obCodeWrap").hidden = !joinMode;
  $("obBtn").textContent = joinMode ? T("Meedoen") : T("Nieuwe agenda starten");
  $("obMode").textContent = joinMode ? T("Nieuwe agenda starten") : T("Ik heb een code van mijn partner");
  $("obErr").hidden = true;
  $("obKind").hidden = joinMode;
  $("obKind").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.v === "solo") === obSolo));
  $("obLead").textContent = coPending && !joinMode ? T("Welkom! Hoe mogen we je noemen? Daarna starten we het delen.") : joinMode || !obSolo ? T("Welkom! Hoe mag je partner je noemen?") : T("Welkom! Hoe mogen we je noemen?");
}
$("obKind").querySelectorAll("button").forEach((b) => (b.onclick = () => { obSolo = b.dataset.v === "solo"; syncOnboard(); }));
$("obCode").value = joinCode;
syncOnboard();
$("obMode").onclick = () => { joinMode = !joinMode; syncOnboard(); };
$("obOut").onclick = () => sb.auth.signOut();
$("obForm").onsubmit = async (e) => {
  e.preventDefault();
  const err = (m) => { $("obErr").textContent = m; $("obErr").hidden = false; };
  const name = $("obName").value.trim();
  if (!name || name.length > 24) return err(T("Vul je naam in (hooguit 24 tekens)."));
  $("obBtn").disabled = true;
  try {
    let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
    const r = joinMode
      ? await sb.rpc("join_couple", { p_code: $("obCode").value, p_name: name, p_lang: LANG })
      : await sb.rpc("create_couple", { p_name: name, p_lang: LANG, p_tz: tz });
    if (r.error) return err(errText(r.error, T("Dat lukte niet. Probeer het opnieuw.")));
    ls.set("ok-join", "");
    const solo = !joinMode && obSolo;
    if (solo) await sb.rpc("set_solo", { p_on: true }).then(() => {}, () => {});
    if (joinMode) notify(null, "joined");
    else if (ls.get("ok-via") === "share") sb.rpc("ok_share_hit", { p_kind: "signup" }).then(() => {}, () => {});
    ls.set("ok-via", "");
    const fresh = !joinMode;
    const { data } = await sb.auth.getSession();
    await startApp(data.session);
    if (fresh && me && !solo) { if (!$("tourScrim").hidden) tourDone = openInvite; else openInvite(); }
  } catch {
    err(T("Geen verbinding. Controleer je internet."));
  } finally { $("obBtn").disabled = false; }
};

/* ---------- session ---------- */
async function loadPartners() {
  const [p, c, f] = await Promise.all([
    sb.from("partners").select("user_id,slot,name,look,lang,is_admin,color,remind_min,remind_day,share_ideas"),
    sb.from("couples").select("code,city,samen_color,solo").maybeSingle(),
    sb.from("family").select("slot,name,icon,color").order("slot"),
  ]);
  if (p.error) return null;
  const mine = (p.data || []).find((x) => x.user_id === uid) || null;
  if (mine) {
    shareIdeas = mine.share_ideas == null ? null : !!mine.share_ideas; renderIdeaAsk();
    if (document.activeElement !== $("remMin")) $("remMin").value = String(mine.remind_min == null ? 60 : mine.remind_min);
    if (document.activeElement !== $("remDay")) $("remDay").value = mine.remind_day || "morning";
    NAME.p1 = ""; NAME.p2 = "";
    COLOR.p1 = ""; COLOR.p2 = ""; COLOR.samen = "";
    p.data.forEach((x) => { NAME[x.slot] = x.name; COLOR[x.slot] = x.color || ""; });
    if (!c.error && c.data) { coupleCode = c.data.code; city = c.data.city; COLOR.samen = c.data.samen_color || ""; SOLO = !!c.data.solo; document.documentElement.dataset.solo = SOLO ? "1" : ""; }
    Object.keys(COLOR).forEach((k) => { if (/^m/.test(k)) delete COLOR[k]; });
    if (f && !f.error) { FAMILY = (f.data || []).slice(0, 6); FAMILY.forEach((m) => (COLOR[m.slot] = m.color)); }
    applyColors(); renderColors(); renderFamily();
  }
  return { mine };
}
function applyNames() {
  WHO_LABEL.p1 = nm("p1"); WHO_LABEL.p2 = nm("p2");
  Object.keys(WHO_LABEL).forEach((k) => { if (/^m/.test(k)) delete WHO_LABEL[k]; });
  FAMILY.forEach((m) => (WHO_LABEL[m.slot] = m.icon + " " + m.name));
  WHO_LABEL.samen = SOLO ? T("Wij allemaal") : T("Samen");
  const W = $("fWho");
  W.querySelectorAll("button").forEach((b) => { if (/^m/.test(b.dataset.v)) b.remove(); else b.textContent = WHO_LABEL[b.dataset.v]; });
  // alleen verder: de ander valt weg, en 'wij allemaal' heeft pas zin als er kinderen of huisdieren zijn
  // ook als je partner nog niet meedoet: 'samen' en de ander kun je pas kiezen als er iemand is die ja kan zeggen
  const noMate = !SOLO && !NAME[oSlot()];
  W.querySelectorAll("button").forEach((b) => { b.hidden = (SOLO && ((b.dataset.v === "samen" && !FAMILY.length) || (/^p/.test(b.dataset.v) && b.dataset.v !== me))) || (noMate && (b.dataset.v === "samen" || (/^p/.test(b.dataset.v) && b.dataset.v !== me))); });
  $("whoRow").hidden = (SOLO || noMate) && !FAMILY.length;
  $("tipsTitle").textContent = T("🎯 Tips die bij jullie passen"); $("cityLbl").textContent = T("Jullie plaats"); $("tipsLead").textContent = T("Wat vinden jullie leuk? Dan passen de tips beter bij jullie."); $("tabWijTxt").textContent = T("Wij"); $("ideaTitle").placeholder = T("Nieuw idee, bijv. samen sushi maken");
  $("jarTitle").textContent = SOLO ? T("Leuke-dingen-potje") : T("Date-potje");
  $("jarHint").textContent = SOLO ? T("Gooi er ideeën in. Weet je het even niet? Laat de app er eentje kiezen.") : T("Gooi er ideeën in. Weten jullie het even niet? Laat de app er eentje kiezen.");
  $("daysTitle").textContent = SOLO ? T("Mijn dagen") : T("Onze dagen");
  $("shareAsk").textContent = SOLO ? T("Ken je iemand die dit ook leuk vindt?") : T("Ken je een stel dat dit ook leuk vindt?");
  FAMILY.forEach((m) => { const b = el("button", "o-" + m.slot, WHO_LABEL[m.slot]); b.type = "button"; b.dataset.v = m.slot; b.setAttribute("aria-pressed", "false"); b.onclick = () => { form.who = m.slot; syncForm(); }; W.appendChild(b); });
  W.classList.toggle("many", FAMILY.length > 0);
  const both = !!(NAME.p1 && NAME.p2);
  const short = both && (NAME.p1 + NAME.p2).length <= 14;
  $("bn1").textContent = short ? NAME.p1 : "Oki"; $("bn2").textContent = short ? NAME.p2 : "duo";
  $("inviteCard").hidden = both || SOLO; $("mInvite").hidden = both; $("mLeave").hidden = !both; $("mSolo").hidden = both || SOLO; $("mMove").hidden = both;
  if (SOLO && view === "req") setView("cal");
  renderMe();
}
async function refreshPartners() {
  if (!me) return;
  const had = !!NAME[oSlot()];
  const r = await loadPartners();
  if (!r || !r.mine) return;
  applyNames(); render();
  if (had && !NAME[oSlot()] && SOLO) toast(T("Je agenda is nu van jou alleen"), T("Alles wat er stond blijft staan. Niets wacht meer op een ja."), null, 9000);
  if (!had && NAME[oSlot()]) { $("invScrim").hidden = true; burst(16); toast(NAME[oSlot()] + T(" doet mee! 🎉"), T("Jullie agenda is nu van jullie samen."), null, 7000); }
}
async function startApp(session) {
  if (!session) {
    me = null; uid = null; loaded = false; events = []; extEvents = []; sharedEvents = []; SHARES = []; NAME.p1 = ""; NAME.p2 = "";
    if (channel) { sb.removeChannel(channel); channel = null; }
    // nieuwe bezoekers zien eerst de welkom-pagina; wie hier al eens inlogde of een uitnodiging heeft niet
    showView(joinCode || invPending || coPending || ls.get("ok-known") || $("landView").dataset.skip ? "login" : "land");
    if (invPending && !joinCode && !createMode) $("loginLead").textContent = T("Log in om de afspraak in je Okiduo te zetten.");
    return;
  }
  uid = session.user.id;
  const r = await loadPartners();
  if (!r) {
    showView("login");
    $("loginErr").textContent = T("De agenda is nog niet bereikbaar. Even geduld, of check je internet."); $("loginErr").hidden = false;
    return;
  }
  if (!r.mine) { showView("onboard"); setTimeout(() => { try { $("obName").focus(); } catch {} }, 60); return; }
  if (r.mine.lang !== LANG) {
    if (langExplicit()) sb.rpc("set_profile", { p_lang: LANG }).then(() => {}, () => {});
    else { setLang(r.mine.lang); location.reload(); return; }
  }
  ls.set("ok-known", "1");
  me = r.mine.slot; isAdmin = !!r.mine.is_admin; $("mAdmin").hidden = !isAdmin;
  applyLook(r.mine.look);
  applyNames();
  showView("app"); $("fab").hidden = view === "wij" || view === "admin";
  render();
  await loadEvents();
  openHit();
  inviteFromLink();
  loadExt();
  subscribe();
  refreshPushCard(); syncInstall();
  if (!ls.get("ok-tour-" + uid)) startTour();
  coFromLink();
  await loadWij(true);
  loadTips();
}
let started = false;
sb.auth.onAuthStateChange((evt, session) => {
  if (evt === "PASSWORD_RECOVERY") { $("pwErr").hidden = true; $("pwScrim").hidden = false; }
  if (evt === "INITIAL_SESSION" || evt === "SIGNED_IN" || evt === "SIGNED_OUT") {
    if (evt === "SIGNED_IN" && started && uid) return;
    started = true;
    // niet wachten binnen de auth-callback zelf
    setTimeout(() => startApp(session), 0);
  }
});

/* ---------- partner uitnodigen ---------- */
function inviteLink() { return location.origin + location.pathname + "?join=" + coupleCode; }
function openInvite() {
  if (!coupleCode) return;
  $("invCode").textContent = coupleCode.slice(0, 4) + " " + coupleCode.slice(4);
  $("invScrim").hidden = false;
}
$("inviteBtn").onclick = openInvite;
$("mInvite").onclick = () => { $("menu").hidden = true; openInvite(); };
$("mCo").onclick = () => { $("menu").hidden = true; openCo(); };
$("mSolo").onclick = async () => {
  $("menu").hidden = true;
  const { error } = await sb.rpc("set_solo", { p_on: true });
  if (error) return toast(T("Dat lukte niet"), T("Controleer je internet."));
  await refreshPartners(); await loadEvents();
  toast(T("Okiduo is nu van jou alleen"), T("Niets wacht meer op een ja. Een partner uitnodigen kan later altijd nog."), null, 9000);
};
$("mLeave").onclick = () => { $("menu").hidden = true; $("leaveErr").hidden = true; $("leaveTxt").textContent = T("Je stapt uit de gedeelde agenda en gaat alleen verder. Je eigen afspraken gaan mee, net als jullie kinderen en huisdieren. Wat jullie samen hadden staan, de bijzondere dagen en het potje blijven bij ") + oName() + T(". Jullie zien elkaars agenda daarna niet meer. Een gekoppelde Google- of Outlook-agenda koppel je opnieuw. Dit kan niet ongedaan worden."); 
  const LS = $("leaveShare"); LS.textContent = ""; LS.hidden = !FAMILY.length;
  if (FAMILY.length) {
    LS.appendChild(el("p", "hint", T("Wil je de afspraken van jullie kinderen of huisdieren blijven delen? Jullie zien dan van elkaar alleen de afspraken waar zij bij staan: titel, tijd en plek, geen notitie. Ieder kan dit later stoppen.")));
    FAMILY.forEach((m) => { const l = el("label", "check"), i = el("input"); i.type = "checkbox"; i.value = m.slot; l.appendChild(i); l.appendChild(document.createTextNode(" " + m.icon + " " + m.name + T(" blijven delen met ") + oName())); LS.appendChild(l); });
  }
  $("leaveScrim").hidden = false; };
// met een eigen agenda instappen bij een partner: eerst laten zien bij wie, dan pas verhuizen
let movePeek = "";
function renderMove() {
  $("moveErr").hidden = true;
  $("moveCodeRow").hidden = !!movePeek; $("moveNext").hidden = !!movePeek; $("moveYes").hidden = !movePeek;
  $("moveTxt").textContent = movePeek
    ? T("Je stapt in de agenda van ") + movePeek + T(". Alles van jou gaat mee: je afspraken, kinderen en huisdieren, speciale dagen, ideeën en gekoppelde agenda's. Wat je met een ander deelt over een kind of huisdier blijft gedeeld. Jouw Bumpy gaat op in die van ") + movePeek + T(". Dit kan niet ongedaan worden, wel kun je later weer uitstappen.")
    : T("Heeft je partner al een eigen Okiduo en heb je een uitnodigingscode gekregen? Vul hem hier in. Je eigen agenda gaat dan mee naar die van je partner.");
}
const moveErr = (error) => { const m = (error && error.message) || ""; $("moveErr").textContent = /E_CODE/.test(m) ? T("Deze code klopt niet. Vraag je partner hem opnieuw te sturen.") : /E_SELF/.test(m) ? T("Dit is de code van je eigen agenda.") : /E_FULL\b/.test(m) ? T("In die agenda zitten al twee mensen.") : /E_NOT_ALONE/.test(m) ? T("Je deelt je agenda nu met iemand. Kies eerst 'Verder zonder partner'.") : /E_FAMILY_FULL/.test(m) ? T("Samen hebben jullie meer dan zes kinderen en huisdieren. Haal er eerst een paar weg.") : T("Dat lukte niet. Controleer je internet en probeer het opnieuw."); $("moveErr").hidden = false; };
$("mMove").onclick = () => { $("menu").hidden = true; movePeek = ""; $("moveCode").value = ""; renderMove(); $("moveScrim").hidden = false; };
$("moveCancel").onclick = () => { $("moveScrim").hidden = true; };
$("moveScrim").onclick = (e) => { if (e.target === $("moveScrim")) $("moveScrim").hidden = true; };
$("moveNext").onclick = async () => {
  const { data, error } = await sb.rpc("ok_move_peek", { p_code: $("moveCode").value });
  if (error || !data) return moveErr(error || { message: "E_CODE" });
  movePeek = String(data); renderMove();
};
$("moveYes").onclick = async () => {
  $("moveYes").disabled = true;
  const { error } = await sb.rpc("ok_move_in", { p_code: $("moveCode").value });
  $("moveYes").disabled = false;
  if (error) return moveErr(error);
  try { await notify(null, "joined"); } catch {}
  location.reload();
};
$("leaveCancel").onclick = () => { $("leaveScrim").hidden = true; };
$("leaveScrim").onclick = (e) => { if (e.target === $("leaveScrim")) $("leaveScrim").hidden = true; };
$("leaveYes").onclick = async () => {
  $("leaveYes").disabled = true;
  const { error } = await sb.rpc("ok_leave_couple", { p_share: [...$("leaveShare").querySelectorAll("input:checked")].map((i) => i.value) });
  $("leaveYes").disabled = false;
  if (error) { $("leaveErr").textContent = T("Dat lukte niet. Controleer je internet en probeer het opnieuw."); $("leaveErr").hidden = false; return; }
  try { ls.set("ok-gcal-" + uid, ""); ls.set("ok-ms-" + uid, ""); } catch {}
  location.reload();
};
$("invClose").onclick = () => { $("invScrim").hidden = true; };
$("invScrim").onclick = (e) => { if (e.target === $("invScrim")) $("invScrim").hidden = true; };
$("invShare").onclick = async () => {
  const text = T("Doe mee met onze agenda op Okiduo. Open deze link en maak een account: ") + inviteLink();
  try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast(T("Gekopieerd"), ""); }
  catch { const r = document.createRange(); r.selectNodeContents($("invCode")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
};

/* ---------- taal, privacy, account verwijderen ---------- */
$("mLang").textContent = LANG === "nl" ? "Switch to English" : "Naar Nederlands";
$("mLang").onclick = async () => {
  const next = LANG === "nl" ? "en" : "nl";
  setLang(next);
  try { await sb.rpc("set_profile", { p_lang: next }); } catch {}
  location.reload();
};
$("mPrivacy").onclick = () => { location.href = "privacy.html"; };

/* ---------- de liefdesmascotte: een hartje dat leeft van aandacht voor elkaar ---------- */
let pet = { name: "", xp: 0, fed: { p1: null, p2: null } };
let petOverride = null, petLook = { x: 0, y: 0 }, petTimer = null, petSayTimer = null, petLookTimer = null, petReady = false;
const PET_STEPS = [5, 30, 100];
const petStage = () => (pet.xp < 5 ? "ei" : pet.xp < 30 ? "baby" : pet.xp < 100 ? "kind" : "groot");
const sinceDays = (t) => (t ? (Date.now() - new Date(t).getTime()) / 86400000 : 0);
const petNight = () => { const h = new Date().getHours(); return h >= 23 || h < 7; };
function petBaseMood() {
  const a = sinceDays(pet.fed[SOLO ? me : "p1"]), b = sinceDays(pet.fed[SOLO ? me : "p2"]), last = Math.min(a, b);
  if (petNight() && last <= 14) return "slaap";
  if (last > 14) return "slaap"; if (last > 7) return "sip"; if (last > 3) return "honger";
  return Math.max(a, b) <= 3 ? "blij" : "tevreden";
}
const petName = () => "Bumpy"; // de mascotte heet bij iedereen Bumpy
function petStatus(mood) {
  if (SOLO) {
    if (petStage() === "ei") return T("Het ei komt bijna uit. Blijf lief voor jezelf, dan gaat het sneller.");
    if (mood === "blij" || mood === "tevreden") return petName() + T(" is dolgelukkig. Je zorgt goed voor jezelf.");
    if (mood === "honger") return petName() + T(" heeft honger. Plan iets leuks voor jezelf.");
    if (mood === "sip") return petName() + T(" mist je. Plan iets waar je zin in hebt.");
    return petName() + (petNight() && sinceDays(pet.fed[me]) <= 14 ? T(" slaapt. Het is laat. Welterusten.") : T(" slaapt. Plan iets leuks en hij wordt wakker."));
  }
  if (petStage() === "ei") return T("Het ei komt bijna uit. Blijf lief voor elkaar, dan gaat het sneller.");
  if (mood === "blij") return petName() + T(" is dolgelukkig. Jullie zijn allebei lief bezig.");
  if (mood === "tevreden") { const lazy = sinceDays(pet.fed[me]) > 3 ? null : oSlot(); return petName() + (lazy ? T(" is tevreden, maar mist ") + nm(lazy) + "." : T(" is tevreden, maar mist jou een beetje.")); }
  if (mood === "honger") return petName() + T(" heeft honger. Stuur een hartje of plan iets leuks.");
  if (mood === "sip") return petName() + T(" voelt zich een beetje alleen.");
  if (petNight() && Math.min(sinceDays(pet.fed.p1), sinceDays(pet.fed.p2)) <= 14) return petName() + T(" slaapt. Het is laat. Welterusten.");
  return petName() + T(" slaapt. Eén hartje maakt hem wakker.");
}
function renderPet() {
  if (!me) return;
  const mood = petOverride || petBaseMood(), stage = petForce.stage || petStage();
  $("petMini").innerHTML = petSvg({ stage, mood, hat: !!petForce.hat, color: petStyle.kleur, acc: petStyle.acc });
  $("petBig").innerHTML = petSvg({ stage, mood, hat: !!petForce.hat, color: petStyle.kleur, acc: petStyle.acc });
  if (petProp) $("petMini").appendChild(el("span", "petprop", petProp));
  applyPetLook();
  $("petName").textContent = petStage() === "ei" ? (SOLO ? T("Je ei") : T("Jullie ei")) : petName();
  $("petStatus").textContent = petStatus(petBaseMood());
  const next = PET_STEPS.find((n) => pet.xp < n), prev = [0, ...PET_STEPS].filter((n) => n <= pet.xp).pop();
  $("petBar").style.width = (next ? Math.round(((pet.xp - prev) / (next - prev)) * 100) : 100) + "%";
  $("petNext").textContent = next ? T("Nog ") + (next - pet.xp) + (next - pet.xp === 1 ? T(" hapje tot de volgende groei") : T(" hapjes tot de volgende groei")) : T("Helemaal volgroeid 💛");
  // volgroeid: het kaartje blijft nog twee dagen staan en verdwijnt dan; Bumpy zelf blijft rondlopen
  let gone = false;
  if (!next) { try { let t = Number(localStorage.getItem("ok-pet-full")); if (!t) { t = Date.now(); localStorage.setItem("ok-pet-full", String(t)); } gone = Date.now() - t > 2 * 86400000; } catch {} }
  $("petBig").closest(".petcard").hidden = gone;
}
// ogen en lijfje volgen je vinger, zonder alles opnieuw te tekenen
let petForce = {}, petProp = "";
let petStyle = {}, petProposal = null, petTurnSlot = null;
const st = (k, d) => petStyle[k] || d;
const on = (k) => petStyle[k] !== "uit";
// zijn toon: lief, grappig (standaard) of brutaal
const tone = (lief, grappig, brutaal) => (petStyle.toon === "lief" ? lief : petStyle.toon === "brutaal" ? brutaal : grappig);
function applyPetLook() {
  [$("petMini"), $("petBig")].forEach((h) => {
    h.querySelectorAll(".pet-look").forEach((g) => g.setAttribute("transform", "translate(" + (petLook.x * 2.6).toFixed(2) + " " + (petLook.y * 2.6).toFixed(2) + ")"));
    h.style.setProperty("--lean", (petLook.x * 7).toFixed(1) + "deg");
  });
}
function petHost() { return !$("petMini").hidden ? $("petMini") : $("petBig"); }
function placeSay() {
  const b = $("petSay"), r = petHost().getBoundingClientRect(), W = innerWidth;
  const left = Math.max(10, Math.min(W - 250, r.left + r.width * 0.2));
  b.style.left = left + "px"; b.style.right = "auto";
  if (r.top > 190) { b.style.bottom = innerHeight - r.top + 6 + "px"; b.style.top = "auto"; b.classList.remove("below"); }
  else { b.style.top = r.bottom + 6 + "px"; b.style.bottom = "auto"; b.classList.add("below"); }
}
// tekstballon, met eventueel antwoordknoppen
function petSay(text, opts) {
  const b = $("petSay"); clearTimeout(petSayTimer);
  if (!text || !me || (view !== "cal" && view !== "req" && view !== "wij")) { b.hidden = true; return; }
  b.textContent = ""; b.appendChild(el("div", "saytxt", text));
  if (opts && opts.length) {
    const row = el("div", "sayopts");
    opts.forEach(([label, fn]) => { const c = el("button", null, label); c.type = "button"; c.onclick = (e) => { e.stopPropagation(); fn(); }; row.appendChild(c); });
    b.appendChild(row);
  }
  b.hidden = false; placeSay();
  petSayTimer = setTimeout(() => { b.hidden = true; document.querySelectorAll(".cell.petpoint").forEach((c) => c.classList.remove("petpoint")); if (opts) { petOverride = null; renderPet(); } }, opts ? 14000 : 3800);
}
function petAnim(cls, ms) { const m = petHost(); m.classList.remove("hop", "spin", "flip", "big", "hik", "moon", "wiggle"); void m.offsetWidth; m.classList.add(cls); if (ms) setTimeout(() => m.classList.remove(cls), ms); }
function petReact(mood, say, ms) {
  if (!me || !petReady) return;
  if (petStage() === "ei") mood = "blij";
  petOverride = mood; clearTimeout(petTimer); renderPet(); petSay(say);
  if (mood === "blij" || mood === "giechel" || mood === "kusje") petAnim("hop");
  petTimer = setTimeout(() => { petOverride = null; renderPet(); }, ms || 2600);
}
// praten: stemming blijft staan tot het gesprek klaar is
function petTalk(mood, say, opts) {
  if (mood === "kusje" && look !== "vrouwelijk") mood = look === "mannelijk" ? "giechel" : "blij";
  clearTimeout(petTimer); petOverride = mood; renderPet(); petSay(say, opts);
  if (!opts) petTimer = setTimeout(() => { petOverride = null; renderPet(); }, 3600);
}
// nieuw gevoerd, uitgekomen of gegroeid
function petArrived() {
  const first = !petReady; petReady = true;
  const key = "ok-pet-stage-" + uid, was = ls.get(key), now = petStage();
  renderPet();
  if (was && was !== now && PET_STEPS.length) {
    burst(26);
    if (was === "ei") toast(T("Jullie ei is uitgekomen! 🎉"), T("Dit is Bumpy. Hij botst overal tegenaan, vooral van blijdschap."), null, 9000);
    else toast(petName() + T(" is gegroeid! 🎉"), "", null, 7000);
    petReact("blij", was === "ei" ? T("Hallo! Daar ben ik!") : T("Kijk hoe groot ik ben!"), 4000);
  } else if (first) {
    const mood = petBaseMood();
    setTimeout(() => { if (now !== "ei" && (mood === "honger" || mood === "sip" || mood === "slaap")) petSay(mood === "honger" ? T("Ik heb honger…") : mood === "sip" ? T("Ik mis jullie.") : "zzz…"); else petDaily(); }, 1400);
  }
  ls.set(key, now);
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];
// kiezen zonder in herhaling te vallen: wat Bumpy net zei of deed komt pas terug als de rest ook aan de beurt is geweest
function pickFresh(key, arr) {
  if (!arr.length) return undefined;
  const id = (x, i) => (typeof x === "string" ? x : Array.isArray(x) && typeof x[2] === "string" ? x[2] : "#" + i);
  let bag = {}; try { bag = JSON.parse(ls.get("ok-pet-bag") || "{}") || {}; } catch {}
  let seen = Array.isArray(bag[key]) ? bag[key] : [];
  let pool = arr.map((x, i) => [x, id(x, i)]).filter(([, k]) => !seen.includes(k));
  if (!pool.length) { seen = seen.slice(-1); pool = arr.map((x, i) => [x, id(x, i)]).filter(([, k]) => !seen.includes(k)); if (!pool.length) pool = arr.map((x, i) => [x, id(x, i)]); }
  const [x, k] = pool[Math.floor(Math.random() * pool.length)];
  bag[key] = seen.concat(k).slice(-80); try { ls.set("ok-pet-bag", JSON.stringify(bag)); } catch {}
  return x;
}

/* het hartje leest mee in de agenda en heeft overal iets over te zeggen */
const PET_TOPICS = [
  [/pizza|sushi|eten|etentje|diner|dinner|restaurant|lunch|ontbijt|brunch|bbq|barbecue|borrel|food|tapas|high tea/i, "blij", ["Lekker, {t} {w}! Neem je een hapje voor mij mee?", "{t} {w}. Ik ruik het nu al."]],
  [/film|bios|movie|cinema|netflix|serie/i, "nieuwsgierig", ["{t} {w}? Ik wil de popcorn vasthouden.", "{t} {w}. Niet verklappen hoe het afloopt."]],
  [/sport|gym|hardlop|\brun|fitness|yoga|klim|voetbal|tennis|zwem|padel|fiets|workout/i, "giechel", ["{t} {w}. Ik moedig aan vanaf de bank.", "{t} {w}? Ik krijg het al warm van het kijken."]],
  [/kapper|hair|knippen/i, "nieuwsgierig", ["{t} {w}? Niet te kort, hè.", "{t} {w}. Ik wil ook een kuifje."]],
  [/verjaardag|jarig|birthday|feest|party/i, "blij", ["{t} {w}! Mag ik taart?", "{t} {w}. Ik blaas de kaarsjes wel uit."]],
  [/vakantie|weekend|vlucht|vliegen|trip|reis|holiday|flight|hotel|camping|texel|parijs|paris/i, "blij", ["{t} {w}! Pas ik in de koffer?", "{t} {w}. Ik zit al op de bagageband."]],
  [/werk|meeting|vergader|overleg|kantoor|work|deadline|presentatie/i, "tevreden", ["{t} {w}. Saai. Daarna weer aan mij denken?", "{t} {w}. Succes. Ik hou hier de boel in de gaten."]],
  [/dokter|tandarts|huisarts|ziekenhuis|dentist|doctor|fysio/i, "kusje", ["{t} {w}. Dapper zijn. Ik denk aan je.", "{t} {w}. Daarna iets lekkers, afgesproken?"]],
  [/mama|papa|ouders|oma|opa|familie|schoon|family|\bmum|\bmom|\bdad/i, "tevreden", ["{t} {w}. Doe ze de groeten van een hartje."]],
  [/concert|festival|theater|musical|show|optreden/i, "giechel", ["{t} {w}! Ik zing mee. Vals."]],
  [/boodschap|supermarkt|shopping|winkel|groceries/i, "honger", ["{t} {w}? Koekjes. Ik zeg alleen: koekjes."]],
  [/schoonmak|klus|verhuiz|opruim|clean|ikea|stofzuig/i, "giechel", ["{t} {w}. Ik help mee. Met kijken."]],
];
const fWeekday = new Intl.DateTimeFormat(LOCALE, { weekday: "long" });
function petWhen(k) { const n = daysBetween(ymd(new Date()), k); return n === 0 ? T("vandaag") : n === 1 ? T("morgen") : n === -1 ? T("gisteren") : (LANG === "en" ? "on " : "") + fWeekday.format(parse(k)); }
function petAbout(e) {
  const hit = PET_TOPICS.find(([re]) => re.test(e.title));
  const [mood, lines] = hit ? [hit[1], hit[2]] : e.who === "samen" ? ["blij", ["{t} {w}, samen. Daar leef ik van.", "{t} {w}. Mag ik mee?"]] : ["nieuwsgierig", ["Ik zag {t} staan, {w}. Vertel je me later hoe het was?", "{t} {w}. Ik onthoud het voor je."]];
  return [mood, T(pick(lines)).replace("{t}", e.title).replace("{w}", petWhen(e.date))];
}
const petUpcoming = () => { const t = ymd(new Date()); return events.filter((e) => e.status === "approved" && e.date >= t && e.date <= addDays(t, 6)).sort(sortEv); };
function petAgenda() {
  const list = petUpcoming(); if (!list.length) return petTalk("honger", T("De komende week is leeg. Ik verveel me nu al."), [[T("Ik plan iets"), () => { $("petSay").hidden = true; petOverride = null; setView("cal"); openAdd(); }], [T("Klaar"), () => petTalk("kusje", T("Doei! Mwah!"))]]);
  const [mood, say] = petAbout(pick(list.slice(0, 5)));
  petTalk(mood, say, [[T("Nog een"), petAgenda], [T("Praat met me"), () => openTalk()], [T("Klaar"), () => petTalk("kusje", T("Doei! Mwah!"))]]);
}
// één keer per dag begint hij er zelf over: hoe was het gisteren, of wat staat er vandaag
function petDaily() {
  if (!me || petStage() === "ei" || petBaseMood() === "slaap" || !$("tourScrim").hidden) return;
  const t = ymd(new Date()), key = "ok-pet-day-" + uid; if (ls.get(key) === t) return; ls.set(key, t);
  const past = events.filter((e) => e.who === "samen" && e.status === "approved" && e.date === addDays(t, -1))[0];
  if (past) return petTalk("nieuwsgierig", T("Hoe was {t} gisteren?").replace("{t}", past.title), [
    [T("Heel leuk"), () => petTalk("blij", T("Dat dacht ik al. Ik voelde het kloppen."))],
    [T("Ging wel"), () => petTalk("tevreden", T("Volgende keer kies ik iets uit. Ik heb smaak."))]]);
  const next = petUpcoming().filter((e) => e.date <= addDays(t, 1))[0];
  if (next) { const [mood, say] = petAbout(next); petReact(mood, say, 4200); }
}

/* het hartje leidt zijn eigen leven: rondlopen, dingen doen, en je af en toe ergens toe aanzetten */
let petBusyUntil = 0, petLastTouch = 0, petPerch = false, petLastAsk = 0;
const petCalm = () => ls.get("ok-pet-calm") === "1";
document.addEventListener("pointerdown", () => { petLastTouch = Date.now(); }, { passive: true });
function petFree() {
  return me && petReady && !petCalm() && !document.hidden && petStage() !== "ei" && !petNight() && !$("petMini").hidden && $("petSay").hidden && !petOverride
    && Date.now() > petBusyUntil && Date.now() - petLastTouch > 2500 && $("menu").hidden && !$("petMini").classList.contains("drag") && !document.querySelector(".scrim:not([hidden])");
}
function petGo(x, bottom, then) {
  if (!on("lopen")) { if (then) then(); return; }
  const m = $("petMini"), r = m.getBoundingClientRect();
  x = Math.max(4, Math.min(innerWidth - r.width - 4, x)); bottom = Math.max(8, Math.min(innerHeight - r.height - 70, bottom));
  // het plusje staat in de weg: op de grond loopt hij er niet onderdoor
  const fb = fabBox(); if (fb && bottom < innerHeight - fb.top - 30) x = Math.min(x, fb.left - r.width + 14);
  if (!petOnFabNow) m.classList.remove("onfab"); petOnFabNow = false;
  const dist = Math.hypot(x - r.left, innerHeight - bottom - r.height - r.top), ms = Math.round(Math.max(500, Math.min(2800, dist * 7)));
  // eerst vastzetten in pixels, anders kan de browser niet vloeiend vanaf de startplek lopen
  m.style.transition = "none"; m.style.left = r.left + "px"; m.style.bottom = (innerHeight - r.bottom) + "px"; void m.offsetWidth;
  m.style.setProperty("--face", x < r.left ? -1 : 1);
  m.style.setProperty("transition", "left " + ms + "ms linear, bottom " + ms + "ms linear", "important"); m.classList.add("walk");
  m.style.left = x + "px"; m.style.bottom = bottom + "px";
  petBusyUntil = Date.now() + ms + 600;
  setTimeout(() => { m.classList.remove("walk"); m.style.transition = ""; m.style.setProperty("--face", 1); if (then) then(); }, ms + 40);
}
let petOnFabNow = false;
function fabBox() { const f = $("fab"); if (!f || f.hidden) return null; const b = f.getBoundingClientRect(); return b.width ? b : null; }
function fabHit(cls) { const f = $("fab"); if (reduceMotion) return; f.classList.remove("hit", "squish"); void f.offsetWidth; f.classList.add(cls); setTimeout(() => f.classList.remove(cls), 600); }
// op het plusje klimmen: zitten, staan of springen
function petOnFab() {
  const fb = fabBox(); if (!fb || !on("lopen")) return petWander();
  const m = $("petMini"), w = m.getBoundingClientRect().width;
  petPerch = true; petOnFabNow = true; m.classList.add("onfab");
  petGo(fb.left + fb.width / 2 - w / 2, innerHeight - fb.top - 14, () => {
    const what = pick(["zit", "sta", "spring", "spring"]);
    if (what === "spring") {
      [0, 750, 1500].forEach((d) => setTimeout(() => { if (!m.classList.contains("onfab")) return; petAnim("hop", 700); setTimeout(() => fabHit("squish"), 520); }, d));
      petBusyUntil = Date.now() + 3200;
      petReact("giechel", pick([T("Trampoline!"), T("Boing. Boing. Het plusje veert lekker."), T("Hoger! Nee, toch niet hoger.")]));
    } else if (what === "zit") { fabHit("squish"); petReact("tevreden", pick([T("Lekker zitje, dit plusje."), T("Even uitrusten. Druk gerust, ik schuif wel op."), T("Mooi uitzicht hier.")])); }
    else { petAnim("hop", 700); petReact("blij", pick([T("Kijk mij! Ik sta op het plusje."), T("Vanaf hier zie ik de hele week."), T("Ik pas op het plusje. Iemand moet het doen.")])); }
  });
}
const petFloorX = () => 8 + Math.random() * Math.max(20, innerWidth - 190);
function petWander() { petPerch = false; petGo(petFloorX(), 12); }
function petDo() {
  const samenNext = events.some((e) => e.who === "samen" && e.status !== "declined" && e.date >= ymd(new Date()));
  const acts = [
    ["📖", "tevreden", T("Ik lees een boek over jullie. Spannend.")],
    ["🎈", "blij", T("Kijk, een ballon! Geen idee van wie.")],
    ["🔭", "nieuwsgierig", samenNext ? T("Ik zie een date aankomen! Ik zwaai alvast.") : T("Ik zoek jullie volgende date. Nog niks te zien.")],
    ["🌱", "tevreden", T("Ik geef de liefde water. Moet af en toe.")],
    ["🎧", "giechel", T("♪ la la… oh, je luistert mee.")],
    ["☕", "tevreden", T("Even pauze. Lief zijn is hard werken.")],
    ["🧹", "tevreden", T("Ik veeg de agenda aan. Stoffig hier.")],
    ["🎣", "nieuwsgierig", T("Ik vis naar complimentjes.")],
    ["🪁", "blij", T("Ik laat een vlieger op. Binnen. Gaat matig.")],
    ["🧶", "tevreden", T("Ik brei een sjaal. Voor een hartje. Lastige maat.")],
    ["🍪", "honger", T("Ik heb een koekje gevonden. Het was van mij.")],
    ["🪴", "tevreden", T("Ik praat tegen de plant. Hij zegt weinig terug.")],
    ["🎨", "blij", T("Ik schilder de agenda. Alleen de randjes.")],
    ["🧩", "nieuwsgierig", T("Er mist een puzzelstukje. Ik zit erop, denk ik.")],
    ["📸", "blij", T("Even lachen! Klik. Die bewaar ik.")],
    ["🛼", "giechel", T("Ik kan rolschaatsen. Remmen leer ik morgen.")],
    ["🔦", "nieuwsgierig", T("Ik zoek een vrije avond. Ze verstoppen zich goed.")],
    ["🧺", "tevreden", T("Ik pak een picknickmand in. Alleen kruimels tot nu toe.")],
    ["🎂", "blij", T("Ik oefen op verjaardagen. Hiep hiep!")],
    ["🪩", "giechel", T("Discobal aan. Niemand kijkt, toch?")],
    ["📮", "nieuwsgierig", T("Ik wacht op post. Hartjes tellen ook.")],
    ["🧦", "tevreden", T("Ik heb één sok gevonden. De andere blijft een raadsel.")],
    ["🌙", "tevreden", T("Ik kijk naar de maan. Hij kijkt terug.")],
    ["🍵", "tevreden", T("Thee met een koekje. Het leven is goed.")],
    ["🎲", "giechel", T("Ik gooi een dobbelsteen. Zes! Wat win ik?")],
    ["🧽", "tevreden", T("Ik poets mijn glimmer op. Zie je het?")],
    ["🗺️", "nieuwsgierig", T("Ik teken een schatkaart. Het kruisje is zaterdag.")],
    ["⏰", "nieuwsgierig", T("Ik zet de wekker voor iets leuks.")],
    ["🫧", "blij", T("Bellen blazen! Plop. Plop. Oeps.")],
  ];
  if (look === "mannelijk") acts.push(...[["🏋️", "blij", T("Ik train. Twee kilo. Hartjeskilo's.")], ["⚽", "giechel", T("Ik hou hem hoog. Drie keer. Record.")], ["🔧", "tevreden", T("Ik draai de schroefjes van de week aan.")], ["🍖", "honger", T("Ik steek de barbecue aan. In gedachten.")], ["🎮", "giechel", T("Nog één potje. Echt de laatste.")], ["🏁", "blij", T("Ik race door de agenda. Bocht naar vrijdag.")]]);
  if (look === "neutraal") acts.push(...[["🌿", "tevreden", T("Ik zit even in het groen. Rustig.")], ["📚", "tevreden", T("Ik lees. Hoofdstuk drie. Het wordt spannend.")], ["🧘", "tevreden", T("Ademen. In. Uit. Hartje blijft kloppen.")], ["☕", "tevreden", T("Koffie en een raam. Meer hoeft niet.")]]);
  const [prop, mood, say] = pickFresh("do", acts);
  petProp = prop; petOverride = mood; clearTimeout(petTimer); renderPet(); petSay(say);
  petBusyUntil = Date.now() + 7000;
  petTimer = setTimeout(() => { petProp = ""; petOverride = null; renderPet(); }, 6500);
}
function petVisitToday() {
  const c = document.querySelector(".cell.today"); if (!c || view !== "cal") return petWander();
  const r = c.getBoundingClientRect(); if (r.top < 150 || r.bottom > innerHeight - 110) return petWander();
  petPerch = true;
  const n = events.filter((e) => e.status === "approved" && daysOf(e).includes(ymd(new Date()))).length;
  petGo(r.left + r.width / 2 - 37, innerHeight - r.top - 16, () => { petAnim("hop"); petSay(n ? T("Vandaag! Hier staan we. Er is van alles te doen.") : T("Vandaag is nog leeg. Ik ga er even op zitten.")); });
}
function petPeek() {
  const m = $("petMini"); petPerch = false;
  petGo(-40 + 44, 12, () => { m.style.transition = "left .5s"; m.style.left = "-46px"; setTimeout(() => { m.style.left = "6px"; petReact("giechel", T("Kiekeboe!")); setTimeout(() => { m.style.transition = ""; }, 600); }, 1700); petBusyUntil = Date.now() + 3200; });
}
const petClose = () => { document.querySelectorAll(".cell.petpoint").forEach((c) => c.classList.remove("petpoint")); $("petSay").hidden = true; petOverride = null; renderPet(); };
function petAskPlan() {
  const f = $("fab").getBoundingClientRect(); if ($("fab").hidden || !f.width) return petWander();
  petPerch = false;
  petGo(f.left - 60, innerHeight - f.bottom, () => { petAnim("bonk", 900); fabHit("hit"); petTalk("nieuwsgierig", tone(T("Hoi lieverd. Zullen we samen iets fijns plannen? Alleen als je zin hebt."), T("Boink. O, de plusknop. Nu ik hier toch ben: zullen we iets leuks plannen?"), T("Boink. Deze knop is er niet voor de sier. Plannen. Nu.")), [[T("Ja, kom maar"), () => petAskFree()], [T("Nu niet"), () => petTalk("tevreden", T("Oké. Ik blijf hier nog even hangen."))]]); });
}
function petAskHeart() {
  if (!NAME[oSlot()]) return petWander();
  petTalk("kusje", tone(T("Zou je ") + nm(oSlot()) + T(" een hartje willen sturen? Daar wordt iemand blij van."), T("Stuur ") + nm(oSlot()) + T(" eens een hartje. Kost niks. Ik krijg er ook een hapje van."), nm(oSlot()) + T(" wacht al de hele dag op een hartje. Ik zeg het maar. Tikken.")), [[T("Stuur maar"), () => { petClose(); sendLove(); }], [T("Straks"), () => petTalk("tevreden", T("Ik help je herinneren. Dat is mijn werk."))]]);
}
function petAskIdea() {
  const pool = [...ideas.filter((x) => !x.used_at).map((x) => ["idea", x]), ...cityTips().map((x) => ["tip", x])];
  if (!pool.length) return petAskPlan();
  const [kind, x] = pick(pool);
  petTalk("blij", T("Ik heb ergens zin in: ") + x.title + T(". Jullie ook?"), [
    [T("Plan het"), () => { petClose(); setView("cal"); if (kind === "tip") planTip(x); else planIdea(x); }],
    [T("Ander idee"), petAskIdea],
    [T("Nee"), () => petTalk("sip", T("Dan droom ik er wel over."))]]);
}
// vrije avonden en weekenddagen aanwijzen, met een idee erbij
const EVE_IDEAS = [["Samen koken", "🍝"], ["Filmavond met dekentje", "🎬"], ["Spelletjesavond", "🎲"], ["Uit eten", "🍽️"], ["Avondwandeling", "🌙"], ["Borrel in de stad", "🍷"], ["Naar de bioscoop", "🍿"], ["Samen in bad", "🛁"], ["Nieuw recept proberen", "👩‍🍳"], ["Avondje zonder telefoon", "📵"]];
const DAY_IDEAS = [["Dagje uit", "🚗"], ["Lange wandeling met lunch", "🥾"], ["Museum en koffie", "🖼️"], ["Uitgebreid ontbijten", "🥐"], ["Fietstocht", "🚲"], ["Markt en samen koken", "🧺"], ["Stad ontdekken waar je nog nooit was", "🗺️"], ["Sauna", "🧖"], ["Picknick, binnen of buiten", "🧀"], ["Dagje strand of bos", "🌲"]];
function petFreeSlots() {
  const out = [], t = ymd(new Date()), busy = {};
  [...events.filter((e) => e.status !== "declined"), ...readOnly()].forEach((e) => daysOf(e).forEach((k) => { (busy[k] = busy[k] || []).push(e); }));
  for (let i = 1; i <= 21 && out.length < 6; i++) {
    const k = addDays(t, i), wd = parse(k).getDay(), list = busy[k] || [];
    if (specialOn(k).length) continue;
    if ((wd === 6 || wd === 0) && !list.length) out.push({ k, day: true });
    else if (!list.some((e) => e.all_day || spans(e) || !e.start_time || e.start_time >= "17:00" || (e.end_time && e.end_time > "17:30"))) out.push({ k, day: false });
  }
  // weekenddagen en vrijdagavond eerst, dat zijn de mooiste
  return out.sort((a, b) => (b.day || parse(b.k).getDay() === 5) - (a.day || parse(a.k).getDay() === 5) || (a.k < b.k ? -1 : 1));
}
let petSlotI = 0;
function petSlotIdea(s) {
  const pool = [...ideas.filter((x) => !x.used_at).map((x) => ["idea", x]), ...cityTips().filter((x) => openOn(x, s.k)).map((x) => ["tip", x]), ...(s.day ? DAY_IDEAS : EVE_IDEAS).map(([title, emoji]) => ["own", { title: T(title), emoji }])];
  return pick(pool);
}
function petAskFree(next) {
  const slots = petFreeSlots(); if (!slots.length) return petAskIdea();
  if (next === true) petSlotI++; const s = slots[petSlotI % slots.length];
  const ask = () => {
    const [kind, x] = petSlotIdea(s), d = fDay.format(parse(s.k)), D = d.charAt(0).toUpperCase() + d.slice(1);
    document.querySelectorAll(".cell.petpoint").forEach((c) => c.classList.remove("petpoint"));
    const cell = view === "cal" && document.querySelector('.cell[data-k="' + s.k + '"]'); if (cell) cell.classList.add("petpoint");
    petTalk("nieuwsgierig", (s.day ? D + T(" is nog helemaal vrij.") : T("De avond van ") + d + T(" is nog vrij.")) + " " + tone(T("Misschien iets voor jullie: "), T("Zullen we: "), T("Geen smoesjes meer: ")) + x.title + "?", [
      [T("Plan het"), () => {
        petClose(); setView("cal");
        openAdd({ title: x.title, emoji: x.emoji, who: "samen", date: s.k, all_day: false, start_time: s.day ? "11:00" : "19:00", end_time: "", note: kind === "tip" && x.business ? T("Bij ") + x.business : "" });
        if (kind === "tip") { form.tipId = x.id; form.tip = x; renderTipWarn(); } else if (kind === "idea") form.ideaId = x.id;
      }],
      [T("Ander idee"), ask],
      [T("Andere dag"), () => petAskFree(true)]]);
  };
  // staat de dag in beeld, dan loopt hij ernaartoe en wijst hem aan
  if (view === "cal") {
    const p = parse(s.k); if (p.getMonth() !== cur.getMonth() || p.getFullYear() !== cur.getFullYear()) { cur = new Date(p.getFullYear(), p.getMonth(), 1); renderCal(); }
    const c = document.querySelector('.cell[data-k="' + s.k + '"]'), r = c && c.getBoundingClientRect();
    if (r && r.top > 150 && r.bottom < innerHeight - 110) { petPerch = true; return petGo(r.left + r.width / 2 - 37, innerHeight - r.top - 16, () => { petAnim("hop"); ask(); }); }
  }
  ask();
}
// initiatief: wie bedacht de laatste dingen voor samen?
function petTurn() {
  const last = events.filter((e) => e.who === "samen" && e.status !== "declined").sort((a, b) => (a.created_at < b.created_at ? 1 : -1)).slice(0, 3);
  return last.length === 3 && last.every((e) => e.created_by === oSlot());
}
function petAskTurn() {
  petTalk("nieuwsgierig", tone(nm(oSlot()) + T(" bedacht de laatste paar dingen voor samen. Zou het niet lief zijn om nu zelf iets te verzinnen?"), nm(oSlot()) + T(" bedacht de laatste drie dingen voor samen. Jouw beurt om te verrassen?"), nm(oSlot()) + T(" doet al het denkwerk. Drie-nul. Kom op, jij bent aan zet.")), [
    [T("Ik verzin iets"), () => { petClose(); setView("cal"); openAdd(); }],
    [T("Help me kiezen"), petAskFree],
    [T("Straks"), () => petTalk("tevreden", T("Ik hou de stand bij. Geen druk. Een beetje druk."))]]);
}
// ook iets leuks voor jezelf
const ME_IDEAS = [["Uurtje helemaal niks", "😴"], ["Sporten", "🏃"], ["Koffie met een vriend of vriendin", "☕"], ["Lange wandeling", "🥾"], ["Boek lezen", "📚"], ["Naar de kapper", "💇"], ["Hobby-avond", "🎨"], ["Bellen met iemand die je mist", "📞"], ["Sauna of massage", "🛁"], ["Uitslapen", "😴"]];
const petMeSoon = () => { const t = ymd(new Date()); return events.some((e) => e.who === me && e.date >= t && e.date <= addDays(t, 14)); };
function petAskMe(again) {
  const [title, emoji] = pick(ME_IDEAS);
  petTalk("kusje", (again === true ? "" : tone(T("Je zorgt goed voor iedereen. Nu even voor jezelf. "), T("Je hebt de komende tijd niks voor jezelf gepland. Dat mag ook. "), T("Niks voor jezelf in de agenda. Niks! Dat gaan we nu regelen. "))) + T("Wat dacht je van: ") + T(title) + "?", [
    [T("Plan het"), () => { petClose(); setView("cal"); openAdd({ title: T(title), emoji, who: me, date: nextSaturday(), all_day: false, start_time: "10:00", end_time: "", note: "" }); }],
    [T("Iets anders"), () => petAskMe(true)],
    [T("Later"), () => petTalk("tevreden", T("Goed. Maar ik vraag het nog een keer."))]]);
}
// Bumpy doet zijn naam eer aan: hij botst, stuitert en struikelt
function petBonk(say, then) {
  const m = $("petMini"); petAnim("bonk", 900); petProp = "💫"; petOverride = "giechel"; clearTimeout(petTimer); renderPet(); if (say) petSay(say);
  try { if (navigator.vibrate && !reduceMotion) navigator.vibrate(18); } catch {}
  petBusyUntil = Date.now() + 2600;
  petTimer = setTimeout(() => { petProp = ""; petOverride = null; renderPet(); if (then) then(); }, 2200);
}
function petBump() {
  if (!on("lopen")) return petDo();
  petPerch = false;
  const m = $("petMini"), r = m.getBoundingClientRect();
  const fb0 = fabBox(), fb = fb0 && r.bottom > fb0.top + 6 && r.left < fb0.left ? fb0 : null; // alleen als hij op de grond naast het plusje staat
  const right = fb ? Math.random() < 0.7 || r.left < innerWidth / 2 : r.left < innerWidth / 2, hitFab = !!(fb && right);
  const edge = hitFab ? fb.left - r.width + 16 : right ? innerWidth - r.width + 14 : -14;
  m.classList.remove("onfab");
  // met een vaartje tegen de rand van het scherm
  m.style.setProperty("transition", "none", "important"); m.style.left = r.left + "px"; m.style.bottom = (innerHeight - r.bottom) + "px"; void m.offsetWidth;
  const ms = Math.round(Math.max(350, Math.abs(edge - r.left) * 3));
  m.style.setProperty("--face", right ? 1 : -1); m.style.setProperty("transition", "left " + ms + "ms ease-in", "important"); m.classList.add("walk");
  m.style.left = edge + "px"; petBusyUntil = Date.now() + ms + 3200;
  setTimeout(() => {
    m.classList.remove("walk"); m.style.setProperty("transition", "left .35s ease-out", "important"); m.style.left = (hitFab ? fb.left - r.width - 26 : right ? innerWidth - r.width - 34 : 34) + "px";
    setTimeout(() => { m.style.transition = ""; m.style.setProperty("--face", 1); }, 400);
    if (hitFab) { fabHit("hit"); return petBonk(pick([T("Boink. Het plusje stond in de weg."), T("Au. Dat plusje is harder dan het lijkt."), T("Ik wilde alleen even aankloppen."), T("Bonk! Sorry, plusje."), T("Ik heet niet voor niets Bumpy.")])); }
    petBonk(pick([T("Boink."), T("Au. Die rand stond er gisteren nog niet."), T("Ik heet niet voor niets Bumpy."), T("Niks aan de hand. Dat was de bedoeling."), T("Bonk! Dit scherm is te klein voor mijn gevoelens."), T("Ik rende op jullie af. De muur was eerder.")]));
  }, ms);
}
function petTrip() {
  petPerch = false;
  petGo(petFloorX(), 12, () => { petAnim("hik", 1400); petSay(pickFresh("trip", [T("Oeps. Gestruikeld over een afspraak."), T("Hobbel. Bobbel. Bumpy."), T("Ik viel bijna. Voor jullie."), T("Wie legt hier nou een dinsdag neer?"), T("Niks aan de hand. Ik deed het expres."), T("De vloer is hier ineens hoger.")])); });
}
function petLife() {
  const en = st("energie", "gewoon");
  if (!petFree() || Math.random() < (en === "rustig" ? 0.75 : en === "druk" ? 0 : 0.12)) return;
  const walkDo = () => petGo(petFloorX(), 12, petDo);
  const acts = on("lopen") ? [petWander, petWander, walkDo, walkDo, walkDo, petVisitToday, petPeek, petBump, petBump, petTrip, petOnFab, petOnFab] : [petDo];
  if (Date.now() - petLastAsk > (en === "rustig" ? 600000 : en === "druk" ? 90000 : 240000)) {
    const soon = events.some((e) => (SOLO || e.who === "samen") && e.status !== "declined" && e.date >= ymd(new Date()) && e.date <= addDays(ymd(new Date()), 14));
    const asks = []; if (on("ideeen")) { asks.push(petAskIdea, petAskFree, petAskFree); if (!soon) asks.push(...(SOLO ? [] : [petAskPlan]), petAskFree, petAskFree); }
    if (!SOLO && sinceDays(pet.fed[me]) > 0.8) asks.push(petAskHeart);
    if (tipsLoaded && !city && Date.now() - Number(ls.get("ok-city-asked") || 0) > 4 * 86400000) asks.push(petAskCity, petAskCity);
    if (gcalStale()) asks.push(petAskGcal, petAskGcal, petAskGcal);
    if (msStale()) asks.push(petAskMs, petAskMs, petAskMs);
    if (!SOLO && on("beurt") && petTurn()) asks.push(petAskTurn, petAskTurn); if ((SOLO || on("jezelf")) && !petMeSoon()) asks.push(petAskMe, petAskMe); if (SOLO) asks.push(petAskMe);
    if (asks.length && Math.random() < (en === "druk" ? 0.7 : 0.45)) { petLastAsk = Date.now(); return pick(asks)(); }
  }
  pick(acts)();
}
setInterval(petLife, 6000);
// kort na het openen meteen een eerste wandelingetje
let petFirstWalk = setInterval(() => { if (petFree()) { clearInterval(petFirstWalk); petWander(); } }, 1500);
// zit hij ergens bovenop en scrol je, dan stapt hij weer naar beneden
addEventListener("scroll", () => { if (petPerch && Date.now() > petBusyUntil) petWander(); }, { passive: true });
$("petCalm").checked = petCalm();
$("petCalm").onchange = () => { ls.set("ok-pet-calm", $("petCalm").checked ? "1" : ""); if ($("petCalm").checked) { petProp = ""; $("petSay").hidden = true; renderPet(); } };

/* iets geks doen */
function petTrick() {
  const tricks = [
    () => { petTalk("giechel", T("Woeiii!")); petAnim("spin", 900); },
    () => { petTalk("nieuwsgierig", T("Zo zie ik jullie veel beter.")); petAnim("flip", 2400); },
    () => { petTalk("blij", T("Kijk! Ik ben een reus!")); petAnim("big", 1800); setTimeout(() => petSay(T("…oeps, te veel gegeten.")), 1900); },
    () => { petTalk("giechel", T("Hik! Hik! …hik.")); petAnim("hik", 1400); },
    () => { petTalk("kusje", T("Moonwalk. Niet aan Sofie vertellen.").replace("Sofie", nm(oSlot()))); petAnim("moon", 2600); },
    () => { petForce = { stage: "ei" }; petTalk("blij", T("Ik oefen even hoe het vroeger was.")); setTimeout(() => { petForce = {}; petTalk("giechel", T("Tadaa! Weer terug.")); petAnim("hop"); }, 2200); },
    () => { petForce = { hat: true }; petTalk("blij", T("Feestje! Waarom? Daarom.")); burst(12); setTimeout(() => { petForce = {}; renderPet(); }, 4000); },
    () => { petTalk("slaap", "zzz…"); setTimeout(() => { petTalk("nieuwsgierig", T("Ik sliep niet! Ik dacht na.")); petAnim("hop"); }, 2000); },
  ];
  pickFresh("trick", tricks)();
}

/* een gesprekje: vraag, een paar antwoorden, een reactie */
function petChat() {
  const o = nm(oSlot());
  const more = [[T("Nog een"), petChat], [T("Klaar"), () => petTalk("kusje", T("Doei! Mwah!"))]];
  const end = (mood, say) => () => petTalk(mood, say, more);
  const samen = events.filter((e) => e.who === "samen" && e.status === "approved");
  const today = ymd(new Date());
  const nextDate = samen.filter((e) => e.date >= today).sort(sortEv)[0];
  const since = specialDays.filter((x) => x.milestones).sort((a, b) => (a.date < b.date ? -1 : 1))[0];
  const chats = [
    () => SOLO ? petAskMe() : petTalk("nieuwsgierig", T("Wat vind je het liefst aan ") + o + "?", [
      [T("De lach"), end("blij", T("Aww. Zeg het vanavond eens hardop. Ik luister mee."))],
      [T("Alles"), end("giechel", T("Slijmbal. Maar wel een lieve."))],
      [T("Dat zeg ik zelf wel"), end("kusje", T("Goed zo. Ik hou je in de gaten."))]]),
    () => petTalk("honger", T("Belangrijke vraag. Pizza of sushi?"), [
      ["🍕", end("blij", T("Goede keuze. Plan het maar, ik lust alles."))],
      ["🍣", end("blij", T("Chique! Mag ik de gember?"))],
      [T("Allebei"), end("giechel", T("Jij snapt het leven."))]]),
    () => SOLO ? petAskMe() : petTalk("nieuwsgierig", T("Zal ik een hartje sturen naar ") + o + "?", [
      [T("Ja, doe maar"), () => { sendLove(); }],
      [T("Nee, nu niet"), end("tevreden", T("Oké. Ik bewaar hem voor je."))]]),
    () => petTalk("tevreden", T("Soms droom ik dat ik een aardbei ben."), [
      [T("Oké…"), end("giechel", T("Je mag er best om lachen. Aardbeien zijn sterk."))],
      [T("Ik ook"), end("blij", T("Dan zijn we met z'n tweeën. Fijn."))]]),
    () => petTalk("nieuwsgierig", T("Zal ik iets leuks voor jullie uitzoeken?"), [
      [T("Verras me"), () => { $("petSay").hidden = true; petOverride = null; setView("wij"); setTimeout(() => $("surpriseBtn").onclick(), 250); }],
      [T("Straks"), end("tevreden", T("Ik blijf hier. Ik kan nergens heen."))]]),
    () => petTalk("giechel", T("Ik heb geteld: jullie hebben ") + samen.length + T(" dingen samen gepland. Ik nul. Oneerlijk."), [
      [T("Sorry"), end("kusje", T("Vergeven. Ik ga wel mee in je broekzak."))],
      [T("Jij bent een hartje"), end("blij", T("Dat is waar. Ik heb het druk met kloppen."))]]),
    () => petTalk("kusje", T("Wil je een compliment?"), [
      [T("Ja graag"), end("blij", pick([T("Je bent iemands lievelingsmens. Ik weet toevallig wie."), T("Jij onthoudt afspraken. Dat is knap."), T("Je ziet er goed uit vanaf hier beneden.")]))],
      ...(SOLO ? [] : [[T("Geef er een aan ") + o, end("giechel", o + T(" heeft er net ook een gehad. Ik ben eerlijk."))]])]),
    () => petTalk("nieuwsgierig", T("Zal ik een geheim vertellen?"), [
      [T("Ja!"), end("giechel", SOLO ? T("Ik vind jou de leukste. Niet verder vertellen.") : o + T(" tikt ook wel eens op mij. Meer zeg ik niet."))],
      [T("Liever niet"), end("tevreden", T("Verstandig. Ik kan slecht geheimen bewaren."))]]),
  ];
  const monthN = events.filter((e) => e.status === "approved" && e.date.slice(0, 7) === today.slice(0, 7)).length;
  chats.push(
    () => petTalk("nieuwsgierig", T("Raad eens hoeveel afspraken er deze maand staan?"), [
      [T("Veel"), end("blij", monthN + T(". Ik heb ze allemaal geaaid."))],
      [T("Weinig"), end("giechel", monthN + T(". Er past er nog wel eentje bij."))]]),
    () => petTalk("nieuwsgierig", T("Wat is jouw lievelingsdag van de week?"), [
      [T("Vrijdag"), end("blij", T("Vrijdag ruikt naar weekend. Goede keuze."))],
      [T("Zondag"), end("giechel", T("Zondag is voor pannenkoeken. Dat staat in de wet."))],
      [T("Maandag"), end("kusje", T("Maandag? Jij bent bijzonder. Ik mag je."))]]),
    () => petTalk("nieuwsgierig", T("Wil je een weetje?"), [
      [T("Ja!"), end("blij", pickFresh("fact", [T("Een hart klopt zo'n honderdduizend keer per dag. Ik ook, ongeveer."), T("Zeeotters houden elkaars pootje vast als ze slapen. Lief hè."), T("Een dag heeft 1440 minuten. Genoeg voor iets leuks.")]))],
      [T("Nee"), end("sip", T("Jammer. Het was een goeie."))]]),
    () => petTalk("giechel", T("Ik heb een mop."), [
      [T("Vertel"), end("giechel", pickFresh("joke", [T("Wat doet een hartje in de sportschool? Kloppen."), T("Waarom ging de agenda naar de dokter? Hij zat vol."), T("Wat zegt de ene afspraak tegen de andere? Tot zo.")]))],
      [T("Liever niet"), end("tevreden", T("Hij was ook niet zo goed."))]]),
    () => petTalk("nieuwsgierig", T("Steen, papier, schaar?"), ["✊", "✋", "✌️"].map((x) => [x, end("giechel", pick([T("Gelijkspel! Grote geesten."), T("Jij wint. Ik heb geen handen, dus dit is al knap."), T("Ik win! Dat komt nooit voor. Ik ga het vieren.")]))])),
    () => petTalk("nieuwsgierig", T("Hoe voel je je vandaag?"), [
      ["😊", end("blij", T("Mooi. Ik voel het aan mijn puntje."))],
      ["😐", end("tevreden", T("Dat mag. Ik blijf even bij je zitten."))],
      ["😔", end("kusje", T("Kom hier. Dikke knuffel van een klein hartje."))]]),
    () => petTalk("nieuwsgierig", T("Wat was het leukste van deze week?"), [
      [T("Iets kleins"), end("blij", T("Kleine dingen zijn stiekem de grote."))],
      [T("Moet nog komen"), end("tevreden", T("Dan is er nog tijd. Ik duim voor je."))]]),
  );
  FAMILY.forEach((m) => chats.push(() => petTalk("nieuwsgierig", T("Hoe is het met ") + m.name + "?", [
    [T("Goed"), end("blij", m.icon === "🐶" || m.icon === "🐱" ? T("Fijn. Geef een aai van mij.") : T("Fijn. Doe de groeten van mij."))],
    [T("Druk"), end("kusje", T("Dan plannen we iets rustigs."))]])));
  if (look === "mannelijk") chats.push(() => petTalk("nieuwsgierig", T("Wat doen we dit weekend? Ik heb een voorstel."), [
    [T("Sporten"), end("blij", T("Goed plan. Ik doe de warming-up."))], [T("Uit eten"), end("giechel", T("Ik bestel het grootste wat ze hebben."))], [T("Niks"), end("tevreden", T("Ook een plan. Bank, film, klaar."))]]));
  chats.push(petAskFree, petAskFree);
  chats.push(() => petTalk("giechel", T("Weet je waarom ik Bumpy heet?"), [
    [T("Nou?"), end("giechel", T("Ik bots overal tegenaan. Vooral tegen jullie. Uit liefde."))],
    [T("Ik heb een vermoeden"), end("blij", T("Het zijn de muren. Die springen steeds voor mijn neus."))]]));
  if (!SOLO && petTurn()) chats.push(petAskTurn);
  if (!petMeSoon()) chats.push(petAskMe);
  if (nextDate) chats.push(() => petTalk("blij", T("Ik kijk uit naar: ") + nextDate.title + T(". Mag ik mee?"), [
    [T("Natuurlijk"), end("blij", T("Jaaa! Ik neem geen plek in."))],
    [T("Jij blijft thuis"), end("sip", T("Goed. Ik pas wel op de agenda."))]]));
  else chats.push(() => petTalk("honger", T("Er staat niks samen gepland. Ik val bijna flauw."), [
    [T("Ik plan iets"), () => { $("petSay").hidden = true; petOverride = null; setView("cal"); openAdd(); }],
    [T("Drama"), end("giechel", T("Een klein beetje maar."))]]));
  if (since && !SOLO) chats.push(() => petTalk("blij", T("Wist je dat jullie al ") + daysBetween(since.date, today).toLocaleString(LOCALE) + T(" dagen bij elkaar horen?"), [
    [T("Wauw"), end("blij", T("Ik tel elke dag. Ik heb verder weinig te doen."))],
    [T("Dat wist ik"), end("giechel", T("Opschepper."))]]));
  pickFresh("chat", chats)();
}
function petHello() {
  if (petStage() === "ei") return petReact("blij", T("Tik tik… bijna!"));
  const base = petBaseMood();
  const hi = base === "slaap" ? T("Hm? Is er iemand?") : base === "honger" || base === "sip" ? pick([T("Ik heb honger… stuur eens een hartje?"), T("Wanneer gaan jullie weer iets leuks doen?")])
    : pick([T("Hoi! Wat zullen we doen?"), T("Daar ben je! Ik verveelde me."), T("Psst. Ik heb een vraag."), T("Hihi, dat kietelt!")]);
  petTalk(base === "slaap" ? "nieuwsgierig" : pick(["nieuwsgierig", "blij", "giechel"]), hi, [[T("Praat met me"), () => openTalk()], [T("Wat staat er?"), petAgenda], [T("Doe iets geks"), petTrick]]);
  petAnim("wiggle", 500);
}

// tikken = praten; vasthouden en slepen = hem verplaatsen
(() => {
  const m = $("petMini"); let start = null, dragged = false;
  try { const pos = JSON.parse(ls.get("ok-pet-pos") || "null"); if (pos) { m.style.left = Math.min(pos.x, innerWidth - 80) + "px"; m.style.bottom = Math.min(pos.y, innerHeight - 160) + "px"; } } catch {}
  m.addEventListener("pointerdown", (e) => { start = { x: e.clientX, y: e.clientY, r: m.getBoundingClientRect() }; dragged = false; try { m.setPointerCapture(e.pointerId); } catch {} });
  m.addEventListener("pointermove", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!dragged && Math.hypot(dx, dy) < 9) return;
    if (!dragged) { dragged = true; $("petSay").hidden = true; petOverride = "nieuwsgierig"; renderPet(); m.classList.add("drag"); }
    const x = Math.max(4, Math.min(innerWidth - start.r.width - 4, start.r.left + dx));
    const y = Math.max(70, Math.min(innerHeight - start.r.height - 6, start.r.top + dy));
    m.style.left = x + "px"; m.style.bottom = innerHeight - y - start.r.height + "px";
  });
  const up = () => {
    if (!start) return; start = null; m.classList.remove("drag");
    if (dragged) { const r = m.getBoundingClientRect(); ls.set("ok-pet-pos", JSON.stringify({ x: Math.round(r.left), y: Math.round(innerHeight - r.bottom) })); petAnim("bonk", 900); petReact("giechel", pick([T("Woeiii!"), T("Hier is het ook leuk."), T("Ik word er duizelig van."), T("Boing!"), T("Zachte landing. Voor mijn doen.")])); }
  };
  m.addEventListener("pointerup", up); m.addEventListener("pointercancel", up);
  m.addEventListener("click", (e) => { if (dragged) { dragged = false; e.preventDefault(); return; } petTap(); });
})();
// een keer tikken = hij zegt iets; twee keer snel tikken = met hem praten
let petTapAt = 0;
function petTap() { const n = Date.now(); if (n - petTapAt < 450) { petTapAt = 0; openTalk(); return; } petTapAt = n; petHello(); }
$("petBig").onclick = petTap;
document.addEventListener("pointerdown", (e) => { if (!$("petSay").hidden && !(e.target.closest && e.target.closest(".petsay,.petmini,.petbig"))) { $("petSay").hidden = true; document.querySelectorAll(".cell.petpoint").forEach((c) => c.classList.remove("petpoint")); if (petOverride) { petOverride = null; renderPet(); } } }, { passive: true });

// hij volgt je vinger over het scherm
let petRaf = 0;
function petTrack(e) {
  if (!me || !petReady || petRaf) return;
  const x = e.clientX, y = e.clientY;
  petRaf = requestAnimationFrame(() => {
    petRaf = 0;
    const r = petHost().getBoundingClientRect(); if (!r.width) return;
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 60);
    petLook = { x: (dx / d) * k, y: (dy / d) * k }; applyPetLook();
    clearTimeout(petLookTimer); petLookTimer = setTimeout(() => { petLook = { x: 0, y: 0 }; applyPetLook(); }, 1800);
  });
}
document.addEventListener("pointerdown", petTrack, { passive: true });
document.addEventListener("pointermove", petTrack, { passive: true });
// knipperen, en af en toe even rondkijken of iets mompelen
setInterval(() => { [$("petMini"), $("petBig")].forEach((h) => { h.classList.add("blink"); setTimeout(() => h.classList.remove("blink"), 170); }); }, 4300);
setInterval(() => {
  if (!me || !petReady || petOverride || document.hidden || petLook.x || petLook.y) return;
  petLook = { x: Math.random() * 2 - 1, y: Math.random() * 0.8 - 0.4 }; applyPetLook();
  clearTimeout(petLookTimer); petLookTimer = setTimeout(() => { petLook = { x: 0, y: 0 }; applyPetLook(); }, 1100);
}, 9000);
setInterval(() => {
  if (!me || !petReady || petCalm() || petOverride || document.hidden || petStage() === "ei" || !$("petSay").hidden || !$("addScrim").hidden || petBaseMood() === "slaap") return;
  if (Math.random() < 0.3 && petUpcoming().length) return petSay(petAbout(pick(petUpcoming().slice(0, 5)))[1]);
  if (Math.random() < 0.5) petSay(pickFresh("idle", petIdleLines()));
}, 45000);
// alles wat Bumpy zomaar kan zeggen: vaste zinnetjes plus wat past bij het moment
function petIdleLines() {
  const now = new Date(), h = now.getHours(), d = now.getDay(), mo = now.getMonth() + 1, t0 = ymd(now);
  const L = [T("Tik eens op mij."), T("Ik zag dat."), T("…ladida…"), T("Je kunt me ook verslepen. Voorzichtig.")].concat([T("Ik heb net de agenda geteld. Alles zit er nog in."), T("Wist je dat ik kan kloppen? Ik doe het de hele dag."), T("Als ik groot ben word ik een heel groot hartje."), T("Ik oefen op stilstaan. Het lukt niet."), T("Psst. Je ziet er goed uit vandaag."), T("Ik bewaar je afspraken. En mijn kruimels."), T("Hoe laat is het? Tijd voor iets leuks."), T("Ik heb een nieuw hoekje ontdekt. Rechtsonder. Aanrader."), T("Zal ik een dansje doen? Nee? Ik doe het toch."), T("Ik tel de dagen. Niet omdat het moet. Ik vind het leuk."), T("Even rekken. Hartjes worden ook stijf."), T("Mijn lievelingsdag is die met een stipje."), T("Niet schrikken. Ik sta hier al een tijdje."), T("Ik heb vandaag nog niets omgegooid. Trots."), T("Ik ruik plannen. Of koffie. Het is een van de twee.")]);
  if (SOLO) L.push(T("Heb je al iets leuks voor jezelf gepland?"), ...[T("Wanneer deed je voor het laatst iets alleen voor jezelf?"), T("Jij en ik. Goed team."), T("Ik ben trots op je. Zomaar."), T("Ik verveel me nooit. Ik heb jou.")]);
  else L.push(T("Is het al tijd voor een date?"), T("Ik denk aan jullie. De hele dag eigenlijk."), ...[T("Wanneer waren jullie voor het laatst samen uit eten?"), T("Ik spaar hartjes. Stuur er gerust een."), T("Jullie twee, dat vind ik de mooiste kleuren.")]);
  if (h >= 6 && h < 10) L.push(...[T("Goedemorgen! Ik heb al drie rondjes gelopen."), T("Ik ruik koffie. Of ik hoop het.")]);
  if (h >= 12 && h < 14) L.push(...[T("Is het al lunchtijd? Ik vraag het voor een vriend.")]);
  if (h >= 18 && h < 22) L.push(...[T("Fijne avond. Wat eten we?"), T("De dag zit er bijna op. Goed gedaan.")]);
  if (h >= 22) L.push(...[T("Het is laat. Ik doe alsof ik niet moe ben.")]);
  if (d === 1) L.push(...[T("Maandag. We slaan ons er wel doorheen.")]);
  if (d === 5) L.push(...[T("Vrijdag! Ik voel het in mijn puntje.")]);
  if (d === 0 || d === 6) L.push(...[T("Weekend. Mijn favoriete twee dagen.")]);
  if (mo === 12) L.push(...[T("Het ruikt naar kerst. Of naar oliebollen. Allebei goed.")]);
  if (mo >= 6 && mo <= 8) L.push(...[T("Warm hè. Ik smelt bijna. Ik ben toch geen chocola?")]);
  const week = events.filter((e) => e.status === "approved" && e.date >= t0 && e.date <= addDays(t0, 6)).length;
  if (loaded && week === 0) L.push(...[T("Deze week is nog helemaal leeg. Spannend of saai?")]);
  if (week >= 6) L.push(...[T("Wat een week. Ik word al moe van het kijken.")]);
  if (look === "mannelijk") L.push(...[T("Boks? Boks."), T("Lekker bezig, kerel."), T("Ik heb geteld. We liggen op schema."), T("Plan iets. Ik regel de snacks.")]);
  if (look === "neutraal") L.push(...[T("Rustig aan. Er is tijd genoeg."), T("Fijn dat je even kijkt.")]);
  const o = NAME[oSlot()];
  if (!SOLO && o) L.push(T("Wat doet ") + o + T(" nu, denk je?"), T("Zeg eens iets liefs tegen ") + o + T(". Ik wacht wel."));
  FAMILY.forEach((m) => { L.push(m.icon === "🐶" ? T("Heeft ") + m.name + T(" al gewandeld? Ik vraag het maar.") : T("Doe je de groeten aan ") + m.name + "?"); });
  const sd = specialDays.map((x) => [x, Math.round((parse(nextOcc(x, t0)) - parse(t0)) / 86400000)]).filter(([, n]) => n > 0 && n <= 30).sort((a, b) => a[1] - b[1])[0];
  if (sd) L.push(T("Nog ") + sd[1] + (sd[1] === 1 ? T(" dag tot ") : T(" dagen tot ")) + sd[0].title + T(". Ik tel mee."));
  return L;
}
// alleen in de testomgeving: Bumpy van buitenaf kunnen aanroepen
if (location.hostname === "app.test") window.__okt = { petIdleLines, petChat, petDo, petTrip, pickFresh, petOnFab, petBump, petGo };
/* ---------- zelf de kleur van de stipjes kiezen ---------- */
const COLORS = [["blauw", "Blauw"], ["roze", "Roze"], ["oranje", "Oranje"], ["rood", "Rood"], ["groen", "Groen"], ["turquoise", "Turquoise"], ["paars", "Paars"], ["geel", "Geel"], ["bruin", "Bruin"], ["grijs", "Grijsblauw"]];
const COLOR = { p1: "", p2: "", samen: "" };
let FAMILY = [];
const colorSlots = () => ["p1", "p2", "samen"].concat(Object.keys(COLOR).filter((k) => /^m[1-6]$/.test(k)).sort());
const COLOR_DEF = { p1: "blauw", p2: "roze", samen: "oranje" };
// wat er echt getoond wordt: de keuze, anders de standaardkleur; bij een dubbele schuift de laatste op naar een vrije kleur
function colorsNow() {
  const out = {}, used = new Set(), ok = (k) => COLORS.some((c) => c[0] === k);
  colorSlots().forEach((w) => {
    let k = ok(COLOR[w]) ? COLOR[w] : COLOR_DEF[w] || "grijs";
    if (used.has(k)) k = (COLORS.find((c) => !used.has(c[0])) || COLORS[0])[0];
    used.add(k); out[w] = k;
  });
  return out;
}
function applyColors() {
  const now = colorsNow(), st = document.documentElement.style;
  Object.keys(now).forEach((w) => {
    st.setProperty("--" + w, "var(--c-" + now[w] + ")");
    st.setProperty("--" + w + "-soft", "color-mix(in srgb, var(--c-" + now[w] + ") 20%, var(--surface))");
  });
  try { ls.set("ok-colors", JSON.stringify(now)); } catch {}
}
// meteen bij het opstarten de laatst bekende kleuren, zodat het scherm niet verspringt
try { const sv = JSON.parse(localStorage.getItem("ok-colors") || "null"); if (sv) { Object.assign(COLOR, sv); applyColors(); } } catch {}
async function setColor(which, key) {
  const { error } = await sb.rpc("set_colors", which === "samen" ? { p_samen: key } : { p_mine: key });
  if (error) return toast(/E_TAKEN/.test(error.message) ? T("Die kleur is al in gebruik") : T("Dat lukte niet"), /E_TAKEN/.test(error.message) ? T("Kies er een die nog vrij is.") : T("Controleer je internet."));
  COLOR[which === "samen" ? "samen" : me] = key; applyColors(); renderColors(); renderFamily(); render();
}
function renderColors() {
  const B = document.getElementById("colorBox"); if (!B || !me) return; B.textContent = "";
  const now = colorsNow(), o = oSlot(), nameOf = (k) => T((COLORS.find((c) => c[0] === k) || ["", k])[1]);
  B.appendChild(el("p", "labhint", T("Kies de kleur van jouw stipjes en van wat jullie samen doen. Elke kleur kan maar één keer.")));
  [[me, T("Jouw kleur")], ...(SOLO && !FAMILY.length ? [] : [["samen", WHO_LABEL.samen]])].forEach(([w, label]) => {
    const r = el("div", "labrow"); r.appendChild(el("span", "lablbl", label));
    const row = el("div", "swrow");
    COLORS.forEach(([k, name]) => {
      const taken = Object.entries(now).some(([x, v]) => x !== w && v === k);
      const b = el("button", "sw"); b.type = "button"; b.style.background = "var(--c-" + k + ")";
      b.setAttribute("aria-label", T(name) + (taken ? " · " + T("al in gebruik") : "")); b.title = T(name);
      b.setAttribute("aria-pressed", now[w] === k); b.disabled = taken;
      b.onclick = () => { if (now[w] !== k) setColor(w, k); };
      row.appendChild(b);
    });
    r.appendChild(row); B.appendChild(r);
  });
  if (NAME[o]) {
    const r = el("div", "labrow"), s = el("span", "swother"), dot = el("i"); dot.style.background = "var(--c-" + now[o] + ")";
    s.appendChild(dot); s.appendChild(document.createTextNode(nm(o) + T(" kiest zelf · nu ") + nameOf(now[o]).toLowerCase()));
    r.appendChild(s); B.appendChild(r);
  }
}

/* ---------- gezinsleden: kinderen en huisdieren met een eigen stipje ---------- */
// wie er nog meer bij is: gezinsleden die bij een afspraak zijn aangetikt
const plusOf = (e) => (Array.isArray(e && e.plus) ? e.plus : []).filter((x) => x !== e.who && FAMILY.some((m) => m.slot === x));
const whoText = (e) => [WHO_LABEL[e.who] || WHO_LABEL.samen].concat(plusOf(e).map((x) => WHO_LABEL[x])).join(" + ");
const whoDots = (e, extra) => [e.who || "samen"].concat(plusOf(e)).map((w) => el("span", "dot d-" + w + (extra || "")));
const FAM_ICONS = ["👶", "🧒", "👧", "👦", "🧑", "🐶", "🐱", "🐰", "🐹", "🐦", "🐴", "🐟", "🧹", "🧸", "👵", "👴", "🧑‍🔧", "🚗"];
let famEdit = null; // null = lijst, anders { slot, name, icon, color, ask }
async function famSave() {
  const f = famEdit, name = f.name.trim();
  if (!name) return toast(T("Vul een naam in"), "");
  const { error } = await sb.rpc("ok_member_save", { p_slot: f.slot || null, p_name: name, p_icon: f.icon, p_color: f.color });
  if (error) return toast(/E_TAKEN/.test(error.message) ? T("Die kleur is al in gebruik") : /E_FULL/.test(error.message) ? T("Zes is het maximum") : T("Dat lukte niet"), /E_TAKEN/.test(error.message) ? T("Kies er een die nog vrij is.") : /E_FULL/.test(error.message) ? "" : T("Controleer je internet."));
  famEdit = null; await refreshPartners(); renderFamily();
  toast(name + T(" staat erbij"), T("Kies ") + name + T(" bij 'Voor wie' als je iets inplant."));
}
async function famDelete() {
  const f = famEdit; if (!f || !f.slot) return;
  const { error } = await sb.rpc("ok_member_delete", { p_slot: f.slot });
  if (error) return toast(T("Dat lukte niet"), T("Controleer je internet."));
  famEdit = null; await refreshPartners(); await loadEvents(); renderFamily();
}
function renderFamily() {
  const B = document.getElementById("famBox"); if (!B || !me) return; B.textContent = "";
  const now = colorsNow();
  if (!famEdit) {
    B.appendChild(el("p", "labhint", T("Geef kinderen, huisdieren of hulp zoals de schoonmaker of oppas een eigen stipje. Ze krijgen geen account: jullie plannen voor ze in.")));
    FAMILY.forEach((m) => {
      const r = el("div", "labrow famrow"), dot = el("i", "famdot"); dot.style.background = "var(--c-" + (now[m.slot] || m.color) + ")";
      const sh = SHARES.find((x) => x.slot === m.slot);
      const nmw = el("span", "famname"); nmw.appendChild(el("b", null, m.name)); if (sh) nmw.appendChild(el("small", null, T("gedeeld met ") + (sh.with_name || T("de ander"))));
      r.appendChild(el("span", "famico", m.icon)); r.appendChild(nmw); r.appendChild(dot);
      const ed = el("button", "mini", T("Aanpassen")); ed.type = "button"; ed.onclick = () => { famEdit = { ...m }; renderFamily(); };
      r.appendChild(ed); B.appendChild(r);
    });
    if (FAMILY.length < 6) {
      const add = el("button", "btn nope famadd", T("+ Toevoegen")); add.type = "button";
      add.onclick = () => { const used = new Set(Object.values(now)); famEdit = { slot: "", name: "", icon: FAM_ICONS[1], color: (COLORS.find((c) => !used.has(c[0])) || COLORS[0])[0] }; renderFamily(); };
      B.appendChild(add);
    } else B.appendChild(el("p", "labhint", T("Zes is het maximum.")));
    const cb = el("button", "mini famcode", T("Ik heb een deelcode")); cb.type = "button"; cb.onclick = () => { famEdit = { mode: "code", code: "" }; renderFamily(); };
    B.appendChild(cb);
    return;
  }
  const f = famEdit;
  const shErr = (error) => { const m = (error && error.message) || ""; toast(/E_CODE/.test(m) ? T("Deze code klopt niet of is verlopen") : /E_SELF/.test(m) ? T("Dit is je eigen code") : /E_SHARED/.test(m) ? T("Dit wordt al met iemand gedeeld") : /E_FULL/.test(m) ? T("Zes is het maximum") : T("Dat lukte niet"), /E_CODE/.test(m) ? T("Vraag om een nieuwe code.") : /E_SELF/.test(m) ? T("Stuur hem naar de ander.") : /E_SHARED/.test(m) ? T("Stop eerst het bestaande delen.") : /E_FULL/.test(m) ? "" : T("Controleer je internet.")); };
  if (f.mode === "code") {
    if (!f.peek) {
      B.appendChild(el("p", "labhint", T("Heeft iemand je een deelcode gestuurd voor een kind of huisdier? Vul hem hier in.")));
      const inp = el("input", "faminput famcodein"); inp.type = "text"; inp.maxLength = 12; inp.value = f.code; inp.placeholder = "ABCD2345"; inp.autocapitalize = "characters"; inp.autocomplete = "off"; inp.oninput = () => (f.code = inp.value);
      B.appendChild(inp);
      const btns = el("div", "labbtns fambtns");
      const go = el("button", "btn primary", T("Verder")); go.type = "button";
      go.onclick = async () => { const { data, error } = await sb.rpc("ok_share_peek", { p_code: f.code }); if (error || !data || !data[0]) return shErr(error || { message: "E_CODE" }); f.peek = data[0]; const same = FAMILY.find((m) => !SHARES.some((x) => x.slot === m.slot) && m.name.trim().toLowerCase() === String(f.peek.name).trim().toLowerCase()); f.pick = same ? same.slot : ""; renderFamily(); };
      const cancel = el("button", "btn nope", T("Annuleren")); cancel.type = "button"; cancel.onclick = () => { famEdit = null; renderFamily(); };
      btns.appendChild(go); btns.appendChild(cancel); B.appendChild(btns);
      return;
    }
    const pk = f.peek, w = pk.from_name || T("de ander");
    B.appendChild(el("p", "labhint", w + T(" wil de afspraken van ") + pk.icon + " " + pk.name + T(" met je delen. Jullie zien van elkaar alleen de afspraken waar ") + pk.name + T(" bij staat. Titel, tijd en plek, geen notitie en niet wie er nog meer bij is.")));
    const free = FAMILY.filter((m) => !SHARES.some((x) => x.slot === m.slot));
    const r = el("div", "labrow"); r.appendChild(el("span", "lablbl", T("Wie is dit in jouw agenda?")));
    const row = el("div", "labchips");
    const opt = (v, label) => { const b = el("button", "prefchip", label); b.type = "button"; b.setAttribute("aria-pressed", f.pick === v); b.onclick = () => { f.pick = v; renderFamily(); }; row.appendChild(b); };
    free.forEach((m) => opt(m.slot, m.icon + " " + m.name));
    if (FAMILY.length < 6) opt("", T("Nieuw: ") + pk.icon + " " + pk.name);
    else if (f.pick === "") f.pick = free[0] ? free[0].slot : null;
    r.appendChild(row); B.appendChild(r);
    const btns = el("div", "labbtns fambtns");
    const ok = el("button", "btn primary", T("Delen starten")); ok.type = "button"; ok.disabled = f.pick == null;
    ok.onclick = async () => {
      const { error } = await sb.rpc("ok_share_accept", { p_code: f.code, p_slot: f.pick || null });
      if (error) return shErr(error);
      famEdit = null; await refreshPartners(); await loadShared(); renderFamily(); renderCal();
      toast(T("Delen is gestart"), T("De afspraken van ") + pk.name + T(" staan nu ook in jouw agenda."));
    };
    const cancel = el("button", "btn nope", T("Annuleren")); cancel.type = "button"; cancel.onclick = () => { famEdit = null; renderFamily(); };
    btns.appendChild(ok); btns.appendChild(cancel); B.appendChild(btns);
    return;
  }
  const r1 = el("div", "labrow"); r1.appendChild(el("span", "lablbl", T("Naam")));
  const inp = el("input", "faminput"); inp.type = "text"; inp.maxLength = 20; inp.value = f.name; inp.placeholder = T("Bijvoorbeeld Saar of Max"); inp.oninput = () => (f.name = inp.value);
  r1.appendChild(inp); B.appendChild(r1);
  const r2 = el("div", "labrow"); r2.appendChild(el("span", "lablbl", T("Icoon")));
  const icons = el("div", "swrow");
  FAM_ICONS.forEach((ic) => { const b = el("button", "famic", ic); b.type = "button"; b.setAttribute("aria-pressed", f.icon === ic); b.onclick = () => { f.icon = ic; renderFamily(); }; icons.appendChild(b); });
  r2.appendChild(icons); B.appendChild(r2);
  const r3 = el("div", "labrow"); r3.appendChild(el("span", "lablbl", T("Kleur van het stipje")));
  const row = el("div", "swrow");
  COLORS.forEach(([k, name]) => {
    const taken = Object.entries(now).some(([x, v]) => x !== f.slot && v === k);
    const b = el("button", "sw"); b.type = "button"; b.style.background = "var(--c-" + k + ")";
    b.setAttribute("aria-label", T(name) + (taken ? " · " + T("al in gebruik") : "")); b.title = T(name);
    b.setAttribute("aria-pressed", f.color === k); b.disabled = taken;
    b.onclick = () => { f.color = k; renderFamily(); };
    row.appendChild(b);
  });
  r3.appendChild(row); B.appendChild(r3);
  const btns = el("div", "labbtns fambtns");
  const save = el("button", "btn primary", T("Opslaan")); save.type = "button"; save.onclick = famSave; btns.appendChild(save);
  const cancel = el("button", "btn nope", T("Annuleren")); cancel.type = "button"; cancel.onclick = () => { famEdit = null; renderFamily(); }; btns.appendChild(cancel);
  if (f.slot) {
    const del = el("button", "mini famdel", f.ask ? T("Ja, weghalen") : T("Weghalen")); del.type = "button";
    del.onclick = () => { if (f.ask) return famDelete(); f.ask = true; renderFamily(); };
    btns.appendChild(del);
  }
  B.appendChild(btns);
  if (f.ask) B.appendChild(el("p", "labhint", T("De afspraken blijven staan en komen op naam van wie ze heeft gemaakt.")));
  const sh = f.slot && SHARES.find((x) => x.slot === f.slot);
  if (f.slot && !sh) {
    if (!f.offer) {
      const ob = el("button", "mini", T("Delen met iemand anders")); ob.type = "button";
      ob.onclick = async () => { const { data, error } = await sb.rpc("ok_share_offer", { p_slot: f.slot }); if (error || !data) return shErr(error); f.offer = String(data); renderFamily(); };
      B.appendChild(ob);
      B.appendChild(el("p", "labhint", T("Bijvoorbeeld met de andere ouder of het andere baasje, die een eigen Okiduo heeft. Jullie zien dan van elkaar alleen de afspraken waar ") + f.name + T(" bij staat. Titel, tijd en plek, geen notitie en niet wie er nog meer bij is.")));
    } else {
      B.appendChild(el("p", "labhint", T("Stuur deze code naar de ander. Die vult hem in bij Kinderen, huisdieren en hulp, onder 'Ik heb een deelcode'. De code werkt één keer en is 7 dagen geldig.")));
      B.appendChild(el("div", "famcodeout", f.offer));
      const sb2 = el("button", "btn primary", T("Code versturen")); sb2.type = "button";
      sb2.onclick = async () => {
        const text = T("Ik wil de afspraken van ") + f.name + T(" met je delen in Okiduo. Tik op de link om te beginnen: ") + coLink(f.offer);
        try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
        try { await navigator.clipboard.writeText(text); toast(T("Gekopieerd"), ""); } catch { toast(T("Kopiëren lukte niet"), f.offer); }
      };
      B.appendChild(sb2);
    }
  }
  if (sh) {
    const w = sh.with_name || T("de ander");
    B.appendChild(el("p", "labhint", T("Gedeeld met ") + w + T(": jullie zien van elkaar alleen de afspraken waar ") + f.name + T(" bij staat. Titel, tijd en plek, geen notitie en niet wie er nog meer bij is.")));
    const st = el("button", "mini", f.stopAsk ? T("Ja, stop met delen") : T("Stoppen met delen")); st.type = "button";
    st.onclick = async () => {
      if (!f.stopAsk) { f.stopAsk = true; return renderFamily(); }
      const { error } = await sb.rpc("ok_share_stop", { p_slot: f.slot });
      if (error) return toast(T("Dat lukte niet"), T("Controleer je internet."));
      famEdit = null; await loadShared(); renderFamily(); renderCal();
      toast(T("Delen gestopt"), w + T(" krijgt hier geen melding van."));
    };
    B.appendChild(st);
    if (f.stopAsk) B.appendChild(el("p", "labhint", T("Jullie zien elkaars afspraken voor ") + f.name + T(" dan niet meer. Opnieuw delen kan later met een nieuwe code.")));
  }
}

/* ---------- co-ouderschap: in drie tikken een kind delen met de andere ouder, die alleen op een link hoeft te tikken ---------- */
let co = null;
const coLink = (code) => location.origin + location.pathname + "?deel=" + code;
const coErr = (error) => {
  const m = (error && error.message) || "";
  return /E_CODE/.test(m) ? T("Deze link klopt niet of is verlopen. Vraag om een nieuwe.") : /E_SELF/.test(m) ? T("Dit is je eigen link. Stuur hem naar de andere ouder.")
    : /E_SHARED/.test(m) ? T("Dit wordt al met iemand gedeeld. Stop eerst het bestaande delen.") : /E_FULL/.test(m) ? T("Zes is het maximum. Haal eerst iemand weg bij Kinderen, huisdieren en hulp.")
    : /E_TAKEN/.test(m) ? T("Die kleur is al in gebruik") : T("Dat lukte niet. Controleer je internet.");
};
function closeCo() { co = null; $("coScrim").hidden = true; }
function openCo() {
  const free = FAMILY.filter((m) => !SHARES.some((x) => x.slot === m.slot));
  co = { step: "kid", pick: free.length ? free[0].slot : "", name: "", err: "" };
  renderCo(); $("coScrim").hidden = false;
}
// wie via een link binnenkomt: eerst de rondleiding en andere vensters laten uitspelen, dan het delen starten
function coFromLink() {
  const code = (ls.get("ok-co-pending") || "").split("|")[0];
  if (!code) return;
  const go = async () => {
    if (!me) return;
    if (document.querySelector(".scrim:not([hidden])")) return setTimeout(go, 700);
    try { await loadShared(); } catch {}
    const { data, error } = await sb.rpc("ok_share_peek", { p_code: code });
    if (error || !data || !data[0]) {
      const m = (error && error.message) || "E_CODE";
      if (/E_CODE|E_SELF/.test(m)) { try { localStorage.removeItem("ok-co-pending"); } catch {} }
      if (!/E_SELF/.test(m)) toast(T("Delen lukte niet"), coErr(error || { message: "E_CODE" }), null, 7000);
      return;
    }
    const pk = data[0];
    const same = FAMILY.find((m) => !SHARES.some((x) => x.slot === m.slot) && m.name.trim().toLowerCase() === String(pk.name).trim().toLowerCase());
    co = { step: "accept", code, peek: pk, pick: same ? same.slot : "", err: "" };
    renderCo(); $("coScrim").hidden = false;
  };
  setTimeout(go, 500);
}
function renderCo() {
  const B = $("coBox"); if (!B || !co) return; B.textContent = "";
  const c = co, P = (t, cls) => B.appendChild(el("p", cls || "hint", t));
  const foot = (...btns) => { const f = el("div", "sheetfoot"); btns.forEach((b) => f.appendChild(b)); B.appendChild(f); };
  const btn = (cls, label, fn) => { const b = el("button", "btn " + cls, label); b.type = "button"; b.onclick = fn; return b; };
  const sees = (name) => {
    const u = el("ul", "colist");
    [T("Jullie houden elk je eigen agenda."), T("Van elkaar zie je alleen de afspraken waar ") + name + T(" bij staat: wat, wanneer en waar."), T("Notities, privé-afspraken en de rest van je agenda blijven van jou."), T("Stoppen kan altijd, door elk van jullie.")].forEach((t) => u.appendChild(el("li", null, t)));
    B.appendChild(u);
  };
  if (c.step === "kid") {
    $("coH").textContent = T("Co-ouderschap instellen");
    const free = FAMILY.filter((m) => !SHARES.some((x) => x.slot === m.slot)), shared = FAMILY.filter((m) => SHARES.some((x) => x.slot === m.slot));
    P(T("Deel de afspraken van je kind met de andere ouder. Zwemles, de tandarts of wie er wanneer ophaalt staat dan bij jullie allebei."));
    B.appendChild(el("div", "lablbl", T("Om welk kind gaat het?")));
    const row = el("div", "labchips cochips");
    const opt = (v, label) => { const b = el("button", "prefchip", label); b.type = "button"; b.setAttribute("aria-pressed", c.pick === v); b.onclick = () => { c.pick = v; c.err = ""; renderCo(); if (v === "") setTimeout(() => { try { $("coName").focus(); } catch {} }, 40); }; row.appendChild(b); };
    free.forEach((m) => opt(m.slot, m.icon + " " + m.name));
    if (FAMILY.length < 6) opt("", free.length ? T("+ Ander kind") : T("+ Nieuw kind"));
    if (row.children.length) B.appendChild(row);
    if (c.pick === "" && FAMILY.length < 6) {
      const inp = el("input", "faminput"); inp.id = "coName"; inp.type = "text"; inp.maxLength = 20; inp.value = c.name; inp.placeholder = T("Naam van je kind"); inp.autocomplete = "off"; inp.oninput = () => (c.name = inp.value);
      B.appendChild(inp);
    }
    shared.forEach((m) => { const sh = SHARES.find((x) => x.slot === m.slot); P("✓ " + m.icon + " " + m.name + T(" is al gedeeld met ") + (sh.with_name || T("de ander")) + ".", "hint coshared"); });
    if (!free.length && FAMILY.length >= 6) P(T("Zes is het maximum. Haal eerst iemand weg bij Kinderen, huisdieren en hulp."), "hint");
    if (c.err) P(c.err, "err");
    const go = btn("primary", T("Maak de uitnodiging"), async () => {
      let slot = c.pick, name = "";
      go.disabled = true;
      if (!slot) {
        name = c.name.trim();
        if (!name) { c.err = T("Vul de naam van je kind in."); return renderCo(); }
        const now = colorsNow(), used = new Set(Object.values(now));
        const r = await sb.rpc("ok_member_save", { p_slot: null, p_name: name, p_icon: "🧒", p_color: (COLORS.find((k) => !used.has(k[0])) || COLORS[0])[0] });
        if (r.error || !r.data) { c.err = coErr(r.error); return renderCo(); }
        slot = String(r.data); c.pick = slot; await refreshPartners();
      } else name = (FAMILY.find((m) => m.slot === slot) || {}).name || "";
      const o = await sb.rpc("ok_share_offer", { p_slot: slot });
      if (o.error || !o.data) { c.err = coErr(o.error); return renderCo(); }
      c.step = "send"; c.kid = name; c.code = String(o.data); c.err = ""; renderCo();
    });
    go.disabled = c.pick === "" && FAMILY.length >= 6;
    foot(go, btn("nope", T("Annuleren"), closeCo));
    return;
  }
  if (c.step === "send") {
    $("coH").textContent = T("Stuur de link");
    P(T("Stuur deze link naar de andere ouder van ") + c.kid + T(". Die tikt erop, maakt een eigen gratis agenda (of logt in) en het delen start."));
    sees(c.kid);
    const text = (NAME[me] || T("Ik")) + T(" wil de afspraken van ") + c.kid + T(" met je delen in Okiduo, zodat we allebei zien wat er voor ") + c.kid + T(" gepland staat. Je ziet alleen de afspraken van ") + c.kid + T(", niet de rest van elkaars agenda. Tik op de link om te beginnen: ") + coLink(c.code);
    const copy = async () => { try { await navigator.clipboard.writeText(text); toast(T("Gekopieerd"), T("Plak het in een bericht.")); } catch { toast(T("Kopiëren lukte niet"), coLink(c.code), null, 9000); } };
    const send = btn("primary", T("Verstuur de link"), async () => {
      try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
      copy();
    });
    foot(send, btn("nope", T("Kopieer"), copy));
    P(T("De link werkt één keer en is 7 dagen geldig. Tot de ander hem gebruikt, verandert er niets."), "hint cosmall");
    const done = el("button", "linkbtn", T("Klaar")); done.type = "button"; done.onclick = () => { closeCo(); renderFamily(); }; B.appendChild(done);
    return;
  }
  // de ontvanger
  const pk = c.peek, w = pk.from_name || T("De andere ouder");
  $("coH").textContent = T("Afspraken delen");
  P(w + T(" wil de afspraken van ") + pk.icon + " " + pk.name + T(" met je delen."));
  sees(pk.name);
  const free = FAMILY.filter((m) => !SHARES.some((x) => x.slot === m.slot));
  if (free.length) {
    B.appendChild(el("div", "lablbl", T("Wie is dit in jouw agenda?")));
    const row = el("div", "labchips cochips");
    const opt = (v, label) => { const b = el("button", "prefchip", label); b.type = "button"; b.setAttribute("aria-pressed", c.pick === v); b.onclick = () => { c.pick = v; renderCo(); }; row.appendChild(b); };
    free.forEach((m) => opt(m.slot, m.icon + " " + m.name));
    if (FAMILY.length < 6) opt("", T("Nieuw: ") + pk.icon + " " + pk.name); else if (c.pick === "") c.pick = free[0].slot;
    B.appendChild(row);
  }
  if (c.err) P(c.err, "err");
  const forget = () => { try { localStorage.removeItem("ok-co-pending"); } catch {} };
  const ok = btn("primary", T("Delen starten"), async () => {
    ok.disabled = true;
    const { error } = await sb.rpc("ok_share_accept", { p_code: c.code, p_slot: c.pick || null });
    if (error) { c.err = coErr(error); if (/E_CODE/.test(error.message || "")) forget(); return renderCo(); }
    forget(); closeCo(); await refreshPartners(); await loadShared(); renderFamily(); renderCal();
    toast(T("Delen is gestart"), T("De afspraken van ") + pk.name + T(" staan nu ook in jouw agenda."), null, 7000);
  });
  foot(ok, btn("nope", T("Niet nu"), () => { forget(); closeCo(); }));
}

/* ---------- wat komt eraan: lijst met zoeken ---------- */
function renderUpcoming() {
  const L = $("upList"); L.textContent = "";
  const q = $("upQ").value.trim().toLowerCase(), t = ymd(new Date());
  const hit = (e) => !q || [e.title, e.note, e.place, whoText(e)].some((x) => (x || "").toLowerCase().includes(q));
  const all = events.filter((e) => e.status !== "declined").concat(readOnly()).filter(hit);
  const ahead = all.filter((e) => (e.end_date || e.date) >= t).sort(sortEv);
  const past = q ? all.filter((e) => (e.end_date || e.date) < t).sort((a, b) => sortEv(b, a)) : [];
  const row = (e) => {
    const b = el("button", "uprow"); b.type = "button";
    const dw = el("span", "dotcol"); whoDots(e).forEach((d) => dw.appendChild(d)); b.appendChild(dw);
    const tx = el("span", "bt"); tx.appendChild(el("b", null, (e.emoji ? e.emoji + " " : "") + e.title));
    tx.appendChild(el("small", null, whenText(e) + " · " + whoText(e) + (e.place ? " · 📍 " + e.place : "") + (e.shared ? " · " + T("van ") + (e.by || T("de ander")) : "") + (e.status === "pending" ? T(" · wacht op goedkeuring") : "")));
    b.appendChild(tx); b.onclick = () => { $("upScrim").hidden = true; goTo(e); };
    return b;
  };
  const fMon = new Intl.DateTimeFormat(LOCALE, { month: "long", year: "numeric" });
  let lastM = "";
  ahead.slice(0, 150).forEach((e) => { const mk = e.date.slice(0, 7); if (mk !== lastM) { lastM = mk; L.appendChild(el("h4", "uphead", fMon.format(parse(e.date)))); } L.appendChild(row(e)); });
  if (past.length) { L.appendChild(el("h4", "uphead", T("Eerder"))); past.slice(0, 60).forEach((e) => L.appendChild(row(e))); }
  if (!ahead.length && !past.length) L.appendChild(el("p", "hint", q ? T("Niets gevonden. Probeer een ander woord.") : T("Er staat nog niets gepland.")));
}
$("calSyncBtn").onclick = () => { if (msOn()) msSync(); if (gcalOn()) gcalSync(); renderCalSync(); };
setInterval(renderCalSync, 60000);
$("upBtn").onclick = () => { $("upQ").value = ""; renderUpcoming(); $("upScrim").hidden = false; };
$("upQ").oninput = renderUpcoming;
$("upClose").onclick = () => { $("upScrim").hidden = true; };
$("upScrim").onclick = (e) => { if (e.target === $("upScrim")) $("upScrim").hidden = true; };

// op de iPhone kan het ook vanuit Chrome (en Edge): daar zit het deel-icoon rechtsboven in de adresbalk
function iosAddStep() {
  const ua = navigator.userAgent || "";
  if (/CriOS|EdgiOS/.test(ua)) return T("Tik rechtsboven in de adresbalk op het deel-icoon, scrol naar beneden en kies Zet op beginscherm.");
  if (/FxiOS/.test(ua)) return T("Open deze pagina in Safari of Chrome. Tik daar op het deel-icoon en kies Zet op beginscherm.");
  return T("Tik onderin Safari op het deel-icoon en kies Zet op beginscherm.");
}
/* ---------- eigen agenda koppelen (Google, alleen lezen) ---------- */
const GCAL_CLIENT = "658672201207-h1aa19ftvb54fcqgauqjvl8vq0cnfr5n.apps.googleusercontent.com";
const GCAL_SCOPE = "https://www.googleapis.com/auth/calendar.events.readonly";
const gcalOn = () => ls.get("ok-gcal-" + uid) === "1";
const gcalMode = () => ls.get("ok-gcal-mode-" + uid) || "titel";
async function loadExt() {
  if (!me) return;
  const { data, error } = await sb.from("ext_events").select("*");
  if (error) return;
  extEvents = (data || []).map((x) => ({ ...x, id: "x" + x.id, ext: true, who: x.slot, created_by: x.slot, status: "approved", emoji: "📅", note: "" }));
  renderCal(); renderGcal();
}
function gcalScript() {
  return new Promise((ok, no) => {
    if (window.google && google.accounts && google.accounts.oauth2) return ok();
    const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true;
    s.onload = () => ok(); s.onerror = () => no(new Error("script")); document.head.appendChild(s);
  });
}
const two = (n) => String(n).padStart(2, "0");
function gcalMap(items) {
  const busyOnly = gcalMode() === "bezet", out = [];
  (items || []).forEach((it) => {
    if (!it || it.status === "cancelled" || !it.start) return;
    if (it.eventType === "birthday" || it.eventType === "workingLocation") return;
    // wie zelf heeft afgezegd, is niet bezet
    if ((it.attendees || []).some((a) => a.self && a.responseStatus === "declined")) return;
    const title = busyOnly || it.visibility === "private" ? T("Bezet") : (it.summary || T("Bezet"));
    if (it.start.date) {
      const end = it.end && it.end.date ? addDays(it.end.date, -1) : it.start.date;
      out.push({ id: it.id, title, date: it.start.date, end_date: end > it.start.date ? end : "", all_day: true, start_time: "", end_time: "" });
    } else if (it.start.dateTime) {
      const a = new Date(it.start.dateTime), b = it.end && it.end.dateTime ? new Date(it.end.dateTime) : null;
      const d = ymd(a), e = b ? ymd(b) : d;
      out.push({ id: it.id, title, date: d, end_date: e > d ? e : "", all_day: false, start_time: two(a.getHours()) + ":" + two(a.getMinutes()), end_time: b ? two(b.getHours()) + ":" + two(b.getMinutes()) : "" });
    }
  });
  return out.slice(0, 500);
}
let gcalBusy = false;
async function gcalSync() {
  if (gcalBusy) return; gcalBusy = true; renderGcal();
  const done = (title, sub) => { gcalBusy = false; renderGcal(); if (title) toast(title, sub || ""); };
  try { await withTimeout(gcalScript(), 12000, "script"); } catch { return done(T("Google is niet bereikbaar"), T("Controleer je internet en probeer het opnieuw.")); }
  const client = google.accounts.oauth2.initTokenClient({
    client_id: GCAL_CLIENT, scope: GCAL_SCOPE,
    error_callback: () => done(T("Koppelen is gestopt"), T("Het venster van Google is gesloten of geblokkeerd.")),
    callback: async (tok) => {
      if (!tok || !tok.access_token) return done(T("Koppelen is niet gelukt"), T("Google gaf geen toestemming."));
      try {
        const from = new Date(); from.setHours(0, 0, 0, 0); const to = new Date(from); to.setDate(to.getDate() + 90);
        const u = "https://www.googleapis.com/calendar/v3/calendars/primary/events?singleEvents=true&showDeleted=false&eventTypes=default&eventTypes=outOfOffice&eventTypes=focusTime&eventTypes=fromGmail&orderBy=startTime&maxResults=500&timeMin=" + encodeURIComponent(from.toISOString()) + "&timeMax=" + encodeURIComponent(to.toISOString());
        const r = await fetch(u, { headers: { Authorization: "Bearer " + tok.access_token } });
        if (!r.ok) throw new Error("api " + r.status);
        const list = gcalMap((await r.json()).items);
        const { error } = await sb.rpc("ok_ext_sync", { p_events: list, p_source: "google" });
        if (error) throw error;
        ls.set("ok-gcal-" + uid, "1"); ls.set("ok-gcal-at-" + uid, String(Date.now()));
        await loadExt();
        done(T("Je Google Agenda is bijgewerkt"), list.length + T(" afspraken voor de komende 3 maanden."));
        petReact("blij", T("Zo, nu weet ik wanneer je echt niet kunt."), 4000);
      } catch { done(T("Bijwerken is niet gelukt"), T("Probeer het straks opnieuw.")); }
    },
  });
  // bij de eerste keer koppelen altijd het toestemmingsscherm van Google tonen
  client.requestAccessToken({ prompt: gcalOn() ? "" : "consent" });
}
async function gcalUnlink() {
  const { error } = await sb.rpc("ok_ext_sync", { p_events: [], p_source: "google" });
  if (error) return toast(T("Dat lukte niet"), T("Controleer je internet."));
  ls.set("ok-gcal-" + uid, ""); ls.set("ok-gcal-at-" + uid, "");
  await loadExt(); toast(T("Ontkoppeld"), T("Je Google-afspraken zijn uit Okiduo gehaald."));
}
/* Outlook (Microsoft): zelfde idee, alleen lezen. Inloggen via een klein venster, zonder dat wij een code bewaren. */
const MS_CLIENT = "6f60c0eb-60e1-41d1-a47e-37ed963cc33a";
const msOn = () => ls.get("ok-ms-" + uid) === "1";
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const rnd = (n) => b64url(crypto.getRandomValues(new Uint8Array(n)));
function msMap(items) {
  const busyOnly = gcalMode() === "bezet", out = [];
  (items || []).forEach((it) => {
    if (!it || it.isCancelled || !it.start || !it.start.dateTime) return;
    if (it.responseStatus && it.responseStatus.response === "declined") return;
    const title = busyOnly || it.sensitivity === "private" || it.sensitivity === "confidential" ? T("Bezet") : (it.subject || T("Bezet"));
    if (it.isAllDay) {
      const d = it.start.dateTime.slice(0, 10), e = it.end && it.end.dateTime ? addDays(it.end.dateTime.slice(0, 10), -1) : d;
      out.push({ id: it.id, title, date: d, end_date: e > d ? e : "", all_day: true, start_time: "", end_time: "" });
    } else {
      // Graph geeft de tijd in UTC (zonder Z)
      const a = new Date(it.start.dateTime.slice(0, 19) + "Z"), b = it.end && it.end.dateTime ? new Date(it.end.dateTime.slice(0, 19) + "Z") : null;
      const d = ymd(a), e = b ? ymd(b) : d;
      out.push({ id: it.id, title, date: d, end_date: e > d ? e : "", all_day: false, start_time: two(a.getHours()) + ":" + two(a.getMinutes()), end_time: b ? two(b.getHours()) + ":" + two(b.getMinutes()) : "" });
    }
  });
  return out.slice(0, 500);
}
let msBusy = false;
async function msSync() {
  if (msBusy) return;
  // het venster moet meteen bij de tik open, anders houdt de browser het tegen
  const w = window.open("", "okms", "width=480,height=680");
  if (!w) return toast(T("Het venster van Microsoft is geblokkeerd"), T("Sta pop-ups toe voor okiduo.com en probeer het opnieuw."));
  msBusy = true; renderGcal();
  const done = (title, sub) => { msBusy = false; renderGcal(); try { w.close(); } catch {} if (title) toast(title, sub || ""); };
  try {
    const redirect = location.origin + "/ms.html", verifier = rnd(48), state = rnd(12);
    const challenge = b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
    const q = new URLSearchParams({ client_id: MS_CLIENT, response_type: "code", redirect_uri: redirect, response_mode: "query", scope: "Calendars.Read", state, code_challenge: challenge, code_challenge_method: "S256", prompt: "select_account" });
    w.location.href = "https://login.microsoftonline.com/common/oauth2/v2.0/authorize?" + q;
    const opened = Date.now();
    const params = await new Promise((ok, no) => {
      const got = (s) => { if (typeof s !== "string") return; clean(); ok(new URLSearchParams(s)); };
      const onMsg = (ev) => { if (ev.origin === location.origin && ev.data) got(ev.data.okms); };
      const onStore = (ev) => { if (ev.key === "ok-ms-result" && ev.newValue) got(ev.newValue.split("|t=")[0]); };
      let bc = null; try { bc = new BroadcastChannel("okms"); bc.onmessage = (ev) => got(ev.data && ev.data.okms); } catch {}
      // sommige browsers melden het venster meteen als gesloten zodra het naar Microsoft gaat; dan wachten we gewoon op het antwoord
      let trustClosed = true;
      const poll = setInterval(() => { let closed = false; try { closed = w.closed; } catch {} if (!closed) return; if (Date.now() - opened < 4000) { trustClosed = false; return; } if (trustClosed) setTimeout(() => { clean(); no(new Error("closed")); }, 1500); }, 700);
      const timer = setTimeout(() => { clean(); no(new Error("timeout")); }, 180000);
      const clean = () => { removeEventListener("message", onMsg); removeEventListener("storage", onStore); clearInterval(poll); clearTimeout(timer); try { bc && bc.close(); } catch {} };
      addEventListener("message", onMsg); addEventListener("storage", onStore);
    });
    if (params.get("state") !== state || !params.get("code")) throw new Error(params.get("error") || "state");
    const tr = await fetch("https://login.microsoftonline.com/common/oauth2/v2.0/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: MS_CLIENT, grant_type: "authorization_code", code: params.get("code"), redirect_uri: redirect, code_verifier: verifier, scope: "Calendars.Read" }) });
    const tok = await tr.json(); if (!tr.ok || !tok.access_token) throw new Error("token");
    const from = new Date(); from.setHours(0, 0, 0, 0); const to = new Date(from); to.setDate(to.getDate() + 90);
    const u = "https://graph.microsoft.com/v1.0/me/calendarView?startDateTime=" + encodeURIComponent(from.toISOString()) + "&endDateTime=" + encodeURIComponent(to.toISOString()) + "&$top=500&$orderby=start/dateTime&$select=id,subject,start,end,isAllDay,isCancelled,sensitivity,responseStatus";
    const r = await fetch(u, { headers: { Authorization: "Bearer " + tok.access_token, Prefer: 'outlook.timezone="UTC"' } });
    if (!r.ok) throw new Error("api " + r.status);
    const list = msMap((await r.json()).value);
    const { error } = await sb.rpc("ok_ext_sync", { p_events: list, p_source: "ms" });
    if (error) throw error;
    ls.set("ok-ms-" + uid, "1"); ls.set("ok-ms-at-" + uid, String(Date.now()));
    await loadExt();
    done(T("Je Outlook-agenda is bijgewerkt"), list.length + T(" afspraken voor de komende 3 maanden."));
    petReact("blij", T("Zo, nu weet ik wanneer je echt niet kunt."), 4000);
  } catch (e) {
    const m = String((e && e.message) || "");
    if (m === "closed" || m === "timeout" || m === "access_denied") done(T("Koppelen is gestopt"), T("Het venster van Microsoft is gesloten."));
    else done(T("Koppelen met Outlook is niet gelukt"), m === "consent_required" || m === "interaction_required" ? T("Je organisatie moet Okiduo eerst toestaan.") : T("Probeer het straks opnieuw."));
  }
}
async function msUnlink() {
  const { error } = await sb.rpc("ok_ext_sync", { p_events: [], p_source: "ms" });
  if (error) return toast(T("Dat lukte niet"), T("Controleer je internet."));
  ls.set("ok-ms-" + uid, ""); ls.set("ok-ms-at-" + uid, "");
  await loadExt(); toast(T("Ontkoppeld"), T("Je Outlook-afspraken zijn uit Okiduo gehaald."));
}
const msStale = () => msOn() && Date.now() - Number(ls.get("ok-ms-at-" + uid) || 0) > 20 * 3600000;
function petAskMs() {
  petTalk("nieuwsgierig", T("Je Outlook-agenda is van gisteren. Zal ik hem even bijwerken?"), [[T("Ja, doe maar"), () => { petClose(); msSync(); }], [T("Nu niet"), petClose]]);
}
const gcalStale = () => gcalOn() && Date.now() - Number(ls.get("ok-gcal-at-" + uid) || 0) > 20 * 3600000;
function petAskCity() {
  ls.set("ok-city-asked", String(Date.now()));
  petTalk("nieuwsgierig", T("Waar woon je eigenlijk? Dan zoek ik ideeën bij jou in de buurt."), [[T("Plaats kiezen"), () => { petClose(); setView("wij"); $("tipsWrap").open = true; setTimeout(() => $("tipsWrap").scrollIntoView({ behavior: "smooth", block: "start" }), 250); }], [T("Nu niet"), petClose]]);
}
function petAskGcal() {
  petTalk("nieuwsgierig", T("Je Google Agenda is van gisteren. Zal ik hem even bijwerken?"), [[T("Ja, doe maar"), () => { petClose(); gcalSync(); }], [T("Nu niet"), petClose]]);
}
/* Okiduo delen als iCal-feed: een geheime link per persoon, om te abonneren in een andere agenda-app */
let icalToken = "", icalBusy = false;
const icalUrl = () => SUPABASE_URL + "/functions/v1/okiduo-ical?t=" + icalToken + ".ics";
async function icalLoad(rotate) {
  if (icalBusy) return; icalBusy = true;
  const { data, error } = await sb.rpc("ok_ical_token", { p_rotate: !!rotate });
  icalBusy = false;
  if (error || !data) return toast(T("Dat lukte niet"), T("Controleer je internet."));
  icalToken = data; ls.set("ok-ical-" + uid, "1"); renderGcal();
  if (rotate) toast(T("Nieuwe link gemaakt"), T("De oude link werkt niet meer."));
}
async function icalOff() {
  const { error } = await sb.rpc("ok_ical_off");
  if (error) return toast(T("Dat lukte niet"), T("Controleer je internet."));
  icalToken = ""; ls.set("ok-ical-" + uid, ""); renderGcal(); toast(T("Delen is uitgezet"), T("De link werkt niet meer."));
}
async function icalCopy() {
  const text = icalUrl();
  try { await navigator.clipboard.writeText(text); toast(T("Link gekopieerd"), T("Plak hem in je agenda-app bij 'Agenda toevoegen via URL'.")); }
  catch { const i = $("icalField"); if (i) { i.focus(); i.select(); } toast(T("Kopieer de link hierboven"), ""); }
}
function renderIcal(B) {
  const r = el("div", "labrow"); r.appendChild(el("span", "lablbl", T("Okiduo in je eigen agenda-app")));
  r.appendChild(el("p", "labhint", T("Met een persoonlijke link (iCal) zie je jullie Okiduo-afspraken in Google Agenda, Apple Agenda of Outlook. Alleen lezen. De andere app haalt de link zelf op en dat kan uren duren: Google Agenda doet er soms een dag over. Vernieuwen daar helpt niet.")));
  const btns = el("div", "labbtns");
  if (!icalToken) {
    if (ls.get("ok-ical-" + uid) === "1" && !icalBusy) icalLoad(false);
    const b = el("button", "btn primary small", T("Maak mijn link")); b.type = "button"; b.onclick = () => icalLoad(false); btns.appendChild(b);
  } else {
    const inp = el("input", "icalfield"); inp.id = "icalField"; inp.readOnly = true; inp.value = icalUrl(); inp.setAttribute("aria-label", T("Jouw iCal-link")); inp.onclick = () => inp.select(); r.appendChild(inp);
    const c = el("button", "btn primary small", T("Kopieer link")); c.type = "button"; c.onclick = icalCopy; btns.appendChild(c);
    const o = el("a", "btn small", T("Open in agenda-app")); o.href = icalUrl().replace(/^https:/, "webcal:"); btns.appendChild(o);
    const n = el("button", "btn small", T("Nieuwe link")); n.type = "button"; n.onclick = () => icalLoad(true); btns.appendChild(n);
    const x = el("button", "btn small", T("Zet uit")); x.type = "button"; x.onclick = icalOff; btns.appendChild(x);
    r.appendChild(el("p", "labhint", T("Deel deze link met niemand: wie hem heeft, kan jullie afspraken lezen. Uitgelekt? Maak een nieuwe link.")));
  }
  r.appendChild(btns); B.appendChild(r);
}
// onder de kalender: wanneer de gekoppelde agenda's voor het laatst zijn opgehaald, met een knop om dat nu te doen
function renderCalSync() {
  const R = document.getElementById("calSync"); if (!R) return;
  const on = [gcalOn() && ["ok-gcal-at-", T("Google")], msOn() && ["ok-ms-at-", T("Outlook")]].filter(Boolean);
  R.hidden = !me || !on.length; if (R.hidden) return;
  const at = Math.min(...on.map((x) => Number(ls.get(x[0] + uid) || 0))), mins = Math.round((Date.now() - at) / 60000);
  const ago = !at ? T("nog niet opgehaald") : mins < 2 ? T("zojuist bijgewerkt") : mins < 60 ? T("bijgewerkt ") + mins + T(" min geleden") : mins < 1440 ? T("bijgewerkt ") + Math.round(mins / 60) + T(" uur geleden") : T("bijgewerkt ") + Math.round(mins / 1440) + T(" dagen geleden");
  const busy = gcalBusy || msBusy;
  $("calSyncTxt").textContent = "📅 " + on.map((x) => x[1]).join(" + ") + " · " + (busy ? T("bezig met ophalen…") : ago);
  $("calSyncBtn").disabled = busy; $("calSyncBtn").textContent = busy ? T("Even geduld") : T("Nu bijwerken");
}
function renderGcal() {
  renderCalSync();
  const B = $("gcalBox"); if (!B || !me) return; B.textContent = "";
  const fmt = (at) => new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(at));
  const mineOf = (src) => extEvents.filter((e) => e.slot === me && (e.source || "google") === src).length;
  const PROV = [
    { src: "google", name: T("Google Agenda"), on: gcalOn(), at: Number(ls.get("ok-gcal-at-" + uid) || 0), busy: gcalBusy, sync: gcalSync, unlink: gcalUnlink },
    { src: "ms", name: T("Outlook"), on: msOn(), at: Number(ls.get("ok-ms-at-" + uid) || 0), busy: msBusy, sync: msSync, unlink: msUnlink },
  ];
  PROV.forEach((p) => { p.n = mineOf(p.src); p.linked = p.on || p.n > 0; });
  const anyLinked = PROV.some((p) => p.linked);
  B.appendChild(el("p", "labhint", T("Laat Okiduo zien wanneer je al iets hebt. We lezen alleen je afspraken van de komende 3 maanden en veranderen niets in je eigen agenda.")));
  const f = el("div", "labrow"); f.appendChild(el("span", "lablbl", T("Wat ziet ") + (NAME[oSlot()] ? nm(oSlot()) : T("je partner")) + "?"));
  const row = el("div", "labchips");
  [["titel", T("Titel en tijd")], ["bezet", T("Alleen dat ik bezet ben")]].forEach(([v, name]) => {
    const b = el("button", "prefchip", name); b.type = "button"; b.setAttribute("aria-pressed", gcalMode() === v);
    b.onclick = () => { ls.set("ok-gcal-mode-" + uid, v); renderGcal(); if (anyLinked) toast(T("Geldt vanaf de volgende keer bijwerken"), ""); };
    row.appendChild(b);
  });
  f.appendChild(row); if (!SOLO) B.appendChild(f);
  PROV.forEach((p) => {
    const r = el("div", "labrow"); r.appendChild(el("span", "lablbl", p.name));
    if (p.linked) r.appendChild(el("p", "labhint", p.n + T(" afspraken staan in Okiduo.") + (p.at ? " " + T("Laatst bijgewerkt: ") + fmt(p.at) + "." : "")));
    const btns = el("div", "labbtns");
    const go = el("button", "btn primary small", p.busy ? T("Bezig…") : p.linked ? T("Nu bijwerken") : T("Koppel ") + p.name); go.type = "button"; go.disabled = p.busy; go.onclick = p.sync; btns.appendChild(go);
    if (p.linked) { const u = el("button", "btn small", T("Ontkoppelen")); u.type = "button"; u.onclick = p.unlink; btns.appendChild(u); }
    r.appendChild(btns); B.appendChild(r);
  });
  renderIcal(B);
  $("gcalCard").hidden = !(view === "cal" && !anyLinked && !ls.get("ok-gcal-later-" + uid) && petStage() !== "ei" && $("installCard").hidden && $("inviteCard").hidden);
}
$("gcalLater").onclick = () => { ls.set("ok-gcal-later-" + uid, "1"); renderGcal(); };
$("gcalCardBtn").onclick = gcalSync; $("msCardBtn").onclick = msSync;

/* ---------- Bumpy samen vormgeven: om de beurt één aanpassing, de ander keurt goed ---------- */
const PET_OPTS = {
  kleur: ["Kleur", { duo: "Jullie twee kleuren", rood: "Rood", roze: "Roze", goud: "Goud", mint: "Mint", paars: "Paars" }, "duo"],
  acc: ["Wat hij draagt", { geen: "Niks", feesthoed: "🥳 Feesthoed", kroon: "👑 Kroon", strik: "🎀 Strik", bloem: "🌸 Bloem", pet: "🧢 Pet" }, "geen"],
  energie: ["Hoe vaak hij in beeld komt", { rustig: "Rustig", gewoon: "Gewoon", druk: "Druk" }, "gewoon"],
  toon: ["Hoe hij praat", { lief: "Lief", grappig: "Grappig", brutaal: "Brutaal" }, "grappig"],
  lopen: ["Rondlopen en botsen", { aan: "Aan", uit: "Uit" }, "aan"],
  ideeen: ["Date-ideeën en vrije dagen aanwijzen", { aan: "Aan", uit: "Uit" }, "aan"],
  beurt: ["Zeggen wie aan de beurt is om iets te verzinnen", { aan: "Aan", uit: "Uit" }, "aan"],
  jezelf: ["Aansporen om iets voor jezelf te plannen", { aan: "Aan", uit: "Uit" }, "aan"],
};
const petOptText = (pr) => { const o = PET_OPTS[pr.key]; return o ? T(o[0]) + ": " + T(o[1][pr.value] || pr.value) : ""; };
async function petPropose(key, value) {
  const { data, error } = await sb.rpc("ok_pet_propose", { p_key: key, p_value: value });
  if (error) { toast(/not_your_turn/.test(error.message) ? nm(oSlot()) + T(" is aan de beurt") : /pending/.test(error.message) ? T("Er staat al een voorstel open") : T("Dat lukte niet"), /not_your_turn|pending/.test(error.message) ? "" : T("Controleer je internet.")); return loadTips(); }
  if (data && data.applied) toast(T("Aangepast"), ""); else { toast(T("Voorgesteld aan ") + nm(oSlot()), T("Zodra het goedgekeurd is, verandert Bumpy.")); sb.functions.invoke("okiduo-notify", { body: { kind: "pet" } }).catch(() => {}); }
  loadTips();
}
async function petDecide(ok) {
  const mine = petProposal && petProposal.by === me;
  const { error } = await sb.rpc("ok_pet_decide", { p_accept: ok });
  if (error) return toast(T("Dat lukte niet"), T("Controleer je internet."));
  petClose(); await loadTips();
  if (!mine) petReact(ok ? "blij" : "tevreden", ok ? T("Staat me goed, hè? Nu mag jij iets kiezen.") : T("Oké, dan blijf ik zo. Nu mag jij iets kiezen."), 4000);
}
let petAsked = "";
function petProposalAsk() {
  if (!petProposal || petProposal.by === me || petAsked === petProposal.at || !petReady) return;
  petAsked = petProposal.at;
  setTimeout(() => petTalk("nieuwsgierig", nm(petProposal.by) + T(" wil iets aan mij veranderen. ") + petOptText(petProposal) + T(". Mag dat?"), [[T("Goed idee"), () => petDecide(true)], [T("Liever niet"), () => petDecide(false)], [T("Straks"), petClose]]), 1800);
}
function renderPetLab() {
  const L = $("petLab"); if (!L) return; L.textContent = "";
  const egg = petStage() === "ei"; $("petLabWrap").hidden = egg; if (egg) return;
  const alone = !NAME[oSlot()];
  if (petProposal) {
    if (petProposal.by !== me) $("petLabWrap").open = true; // een voorstel van de ander meteen laten zien
    const mine = petProposal.by === me, box = el("div", "labprop");
    const pv = el("div", "labprev"); pv.innerHTML = petSvg({ stage: petStage(), mood: "blij", color: petProposal.key === "kleur" ? petProposal.value : petStyle.kleur, acc: petProposal.key === "acc" ? petProposal.value : petStyle.acc }); box.appendChild(pv);
    const tx = el("div", "labtxt"); tx.appendChild(el("b", null, mine ? T("Wacht op ") + nm(oSlot()) : nm(petProposal.by) + T(" stelt voor"))); tx.appendChild(el("span", null, petOptText(petProposal)));
    const row = el("div", "labbtns");
    if (mine) { const b = el("button", "btn small", T("Intrekken")); b.type = "button"; b.onclick = () => petDecide(false); row.appendChild(b); }
    else { const y = el("button", "btn primary small", T("Goed idee")); y.type = "button"; y.onclick = () => petDecide(true); const n = el("button", "btn small", T("Liever niet")); n.type = "button"; n.onclick = () => petDecide(false); row.appendChild(y); row.appendChild(n); }
    tx.appendChild(row); box.appendChild(tx); L.appendChild(box); return;
  }
  const myTurn = alone || !petTurnSlot || petTurnSlot === me;
  L.appendChild(el("p", "labhint", alone ? T("Kies wat je wilt aanpassen. Zodra jullie met z'n tweeën zijn, doen jullie dit om de beurt.") : myTurn ? T("Jij bent aan de beurt. Kies één aanpassing. ") + nm(oSlot()) + T(" keurt hem goed, en mag daarna zelf iets kiezen.") : nm(oSlot()) + T(" is aan de beurt om iets aan Bumpy te veranderen. Daarna jij weer.")));
  Object.entries(PET_OPTS).forEach(([key, [label, vals, def]]) => {
    const f = el("div", "labrow"); f.appendChild(el("span", "lablbl", T(label)));
    const row = el("div", "labchips");
    Object.entries(vals).forEach(([v, name]) => {
      const cur = (petStyle[key] || def) === v, b = el("button", "prefchip", T(name)); b.type = "button"; b.setAttribute("aria-pressed", cur); b.disabled = !myTurn || cur;
      b.onclick = () => { L.querySelectorAll("button").forEach((x) => { x.disabled = true; }); petPropose(key, v); };
      row.appendChild(b);
    });
    f.appendChild(row); L.appendChild(f);
  });
}

/* ---------- korte rondleiding bij de eerste keer ---------- */
const TOUR_DUO = [
  ["blij", "Welkom bij Okiduo!", "Ik ben Bumpy, jullie hartje. Ik laat je in een minuutje zien wat hier allemaal kan."],
  ["nieuwsgierig", "Plan iets met de plus", "Kies voor wie het is. Iets voor samen of voor de ander komt pas in de agenda als de ander ja zegt. Je eigen afspraken staan er meteen in. Een plek en een herinnering kun je erbij zetten."],
  ["tevreden", "Ieder een eigen kleur", "Jullie hebben elk een kleur, en samen heeft er ook een. Kinderen, huisdieren en hulpen zoals de oppas krijgen een eigen stipje. Dat regel je bij Wij, onder Instellingen."],
  ["blij", "Nodig iemand uit", "Tik bij een afspraak op Nodig iemand uit en stuur de link. Je gast ziet alleen die ene afspraak en zegt of hij komt. Een account is niet nodig."],
  ["tevreden", "Taakjes en herinneringen", "Onder de agenda staat jullie lijstje om af te vinken. Een taakje kan ook alleen voor jou zijn. Een herinnering duikt pas op de dag zelf op, met een seintje."],
  ["nieuwsgierig", "Vind alles terug", "Kies bovenaan Maand, Week of Lijst. Onder Verzoeken zie je wat nog op een ja wacht. Met het vergrootglas zie je wat eraan komt en kun je zoeken."],
  ["kusje", "Het tabblad Wij", "Stuur een hartje, bewaar verjaardagen en jullie speciale dagen en vul het date-potje. Weet je het even niet? Tik op Verras me."],
  ["giechel", "Praat met mij", "Tik twee keer op mij en zeg of typ wat je wilt: een afspraak, taakje, herinnering of verjaardag, of iets verzetten. Ik zet het klaar en jij zegt ja. Dit loopt via een AI."],
  ["honger", "Vergeet mij niet", "Ik leef van jullie aandacht voor elkaar. Plan dates en stuur hartjes, dan groei ik met jullie mee."],
  ["giechel", "Nog twee tips", "Zet Okiduo op je beginscherm en zet meldingen aan via je naam rechtsboven. Bij Wij, onder Seintjes, kies je wanneer je een herinnering wilt."],
];
const TOUR_SOLO = [
  ["blij", "Welkom bij Okiduo!", "Ik ben Bumpy, je hartje. Ik laat je in een minuutje zien wat hier allemaal kan."],
  ["nieuwsgierig", "Plan iets met de plus", "Alles wat je plant staat meteen in je agenda. Een plek en een herinnering kun je erbij zetten."],
  ["tevreden", "Kinderen, huisdieren en hulpen", "Geef ze onder Instellingen een eigen stipje en kleur. Daarna kies je bij een afspraak voor wie het is."],
  ["blij", "Nodig iemand uit", "Tik bij een afspraak op Nodig iemand uit en stuur de link. Je gast ziet alleen die ene afspraak en zegt of hij komt. Een account is niet nodig."],
  ["tevreden", "Taakjes en herinneringen", "Onder de agenda staat je lijstje om af te vinken. Een herinnering duikt pas op de dag zelf op, met een seintje."],
  ["nieuwsgierig", "Vind alles terug", "Kies bovenaan Maand, Week of Lijst. Met het vergrootglas zie je wat eraan komt en kun je zoeken op naam, plek of persoon."],
  ["kusje", "Het tabblad Voor mij", "Bewaar verjaardagen en je speciale dagen en vul het potje met leuke dingen. Weet je het even niet? Tik op Verras me."],
  ["giechel", "Praat met mij", "Tik twee keer op mij en zeg of typ wat je wilt: een afspraak, taakje, herinnering of verjaardag, of iets verzetten. Ik zet het klaar en jij zegt ja. Dit loopt via een AI."],
  ["honger", "Vergeet mij niet", "Ik leef ervan dat je goed voor jezelf zorgt. Plan iets leuks, dan groei ik met je mee."],
  ["giechel", "Nog twee tips", "Zet Okiduo op je beginscherm en zet meldingen aan via je naam rechtsboven. Onder Seintjes kies je wanneer je een herinnering wilt."],
];
let TOUR = TOUR_DUO;
let tourStep = 0, tourDone = null;
function renderTour() {
  const [mood, title, text] = TOUR[tourStep];
  $("tourPet").innerHTML = petSvg({ stage: "kind", mood });
  $("tourH").textContent = T(title); $("tourTxt").textContent = T(text);
  const D = $("tourDots"); D.textContent = ""; TOUR.forEach((_, i) => D.appendChild(el("i", i === tourStep ? "on" : null)));
  const last = tourStep === TOUR.length - 1;
  $("tourNext").textContent = last ? T("Aan de slag") : T("Volgende");
  $("tourSkip").hidden = last; $("tourBack").hidden = tourStep === 0;
}
function startTour() { TOUR = SOLO ? TOUR_SOLO : TOUR_DUO; tourStep = 0; renderTour(); $("tourScrim").hidden = false; }
function endTour() {
  $("tourScrim").hidden = true; if (uid) ls.set("ok-tour-" + uid, "1");
  const f = tourDone; tourDone = null; if (f) f();
}
$("tourNext").onclick = () => { if (tourStep === TOUR.length - 1) return endTour(); tourStep++; renderTour(); };
$("tourBack").onclick = () => { if (tourStep > 0) { tourStep--; renderTour(); } };
$("tourSkip").onclick = endTour;
$("mTour").onclick = () => { $("menu").hidden = true; startTour(); };
// vegen kan ook
(() => {
  let x0 = null;
  $("tourCard").addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  $("tourCard").addEventListener("touchend", (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (dx < -45 && tourStep < TOUR.length - 1) { tourStep++; renderTour(); } else if (dx > 45 && tourStep > 0) { tourStep--; renderTour(); }
  }, { passive: true });
})();

/* ---------- Okiduo delen met vrienden ---------- */
async function shareOkiduo() {
  $("menu").hidden = true;
  const text = T("Wij plannen onze dates met Okiduo. Gratis en erg leuk voor stellen: ") + location.origin + location.pathname + "?via=share";
  const count = () => sb.rpc("ok_share_hit", { p_kind: "share" }).then(() => {}, () => {});
  try { if (navigator.share) { await navigator.share({ text }); count(); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast(T("Gekopieerd"), T("Plak het in een berichtje aan je vrienden.")); count(); }
  catch { toast(T("Delen lukte niet"), location.origin + location.pathname); }
}
const saveRem = async (args) => { const { error } = await sb.rpc("set_reminders", args); if (error) toast(T("Opslaan lukte niet"), T("Controleer je internet.")); else toast(T("Opgeslagen"), T("Geldt voor jouw meldingen op al je toestellen.")); };
$("remMin").onchange = () => saveRem({ p_min: Number($("remMin").value) });
$("remDay").onchange = () => saveRem({ p_day: $("remDay").value });
$("nudgeChk").onchange = async () => {
  const { error } = await sb.rpc("set_nudges", { p_on: $("nudgeChk").checked });
  if (error) { $("nudgeChk").checked = !$("nudgeChk").checked; toast(T("Opslaan lukte niet"), T("Controleer je internet.")); }
};
$("mShare").onclick = shareOkiduo; $("wijShare").onclick = shareOkiduo;
// bij "zegt ja" hooguit één keer per week een deelknop
function shareNudge() {
  const last = Number(ls.get("ok-share-asked") || 0);
  if (Date.now() - last < 7 * 86400000) return null;
  ls.set("ok-share-asked", String(Date.now()));
  return [["nope", T("Vertel het vrienden"), shareOkiduo]];
}
$("mDelete").onclick = () => { $("menu").hidden = true; $("delErr").hidden = true; $("delScrim").hidden = false; };
$("delCancel").onclick = () => { $("delScrim").hidden = true; };
$("delScrim").onclick = (e) => { if (e.target === $("delScrim")) $("delScrim").hidden = true; };
$("delYes").onclick = async () => {
  $("delYes").disabled = true;
  try {
    const { data } = await sb.auth.getSession();
    await unsubscribePush();
    const r = await fetch(SUPABASE_URL + "/functions/v1/okiduo-account", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Authorization: "Bearer " + (data.session ? data.session.access_token : "") },
      body: JSON.stringify({ action: "delete" }),
    });
    if (!r.ok) throw new Error("failed");
    $("delScrim").hidden = true;
    await sb.auth.signOut({ scope: "local" });
  } catch {
    $("delErr").textContent = T("Verwijderen lukte niet. Probeer het later opnieuw."); $("delErr").hidden = false;
  } finally { $("delYes").disabled = false; }
};

async function loadEvents() {
  const slow = setTimeout(() => { if (!loaded) showNote(T("De agenda is nog niet bereikbaar. Even geduld, of check je internet.")); }, 10000);
  const { data, error } = await sb.from("plans").select("*").order("date");
  clearTimeout(slow);
  if (error) { showNote(T("De agenda kon niet geladen worden. Trek omlaag of open de app opnieuw.")); return; }
  if ($("note").textContent.startsWith(T("De agenda"))) showNote("");
  events = data || []; loaded = true;
  render(); processNotices(); loadShared(); loadInvites(); loadTasks(); loadShop(); loadMeals(); loadPolls();
}

/* ---------- boodschappen: één gedeeld lijstje per agenda. Afvinken in de winkel, de ander ziet het meteen. ---------- */
let SHOP = [];
let shopShut = (() => { try { return localStorage.getItem("ok-shop-shut") !== "0"; } catch { return true; } })();
async function loadShop() {
  if (!me) return;
  const { data, error } = await sb.from("groceries").select("*").order("created_at");
  if (error) return;
  SHOP = data || []; renderShop();
}
// "melk, brood en eieren" wordt drie regels; wat al op het lijstje staat komt er niet dubbel op
async function shopAdd(text) {
  // een lijst (van Bumpy) gaat er regel voor regel op; getypte tekst wordt eerst gesplitst
  const names = (Array.isArray(text) ? text.map(String) : String(text || "").split(/[,\n;]|\s+en\s+|\s+and\s+/i)).map((x) => x.trim().slice(0, 80)).filter(Boolean);
  if (!names.length) return false;
  const rows = [], back = [];
  for (const n of names) {
    const k = n.toLowerCase();
    const old = SHOP.find((x) => x.title.toLowerCase() === k);
    if (old) { if (old.done_at) back.push(old); continue; }
    if (rows.some((r) => r.title.toLowerCase() === k)) continue;
    rows.push({ title: n, created_by: me });
  }
  let bad = false;
  if (rows.length) { const { data, error } = await sb.from("groceries").insert(rows).select(); if (error) bad = true; else SHOP.push(...(data || [])); }
  if (back.length) { const { error } = await sb.from("groceries").update({ done_at: null }).in("id", back.map((x) => x.id)); if (error) bad = true; else back.forEach((x) => { x.done_at = null; }); }
  if (bad) { toast(T("Dat lukte niet"), T("Probeer het zo nog eens.")); return false; }
  return true;
}
async function shopTick(g, done) {
  const was = g.done_at; g.done_at = done ? new Date().toISOString() : null; renderShop();
  const { error } = await sb.from("groceries").update({ done_at: g.done_at }).eq("id", g.id);
  if (error) { g.done_at = was; renderShop(); toast(T("Dat lukte niet"), T("Probeer het zo nog eens.")); }
}
async function shopRemove(list) {
  const ids = list.map((x) => x.id); if (!ids.length) return;
  const keep = SHOP; SHOP = SHOP.filter((x) => !ids.includes(x.id)); renderShop();
  const { error } = await sb.from("groceries").delete().in("id", ids);
  if (error) { SHOP = keep; renderShop(); toast(T("Dat lukte niet"), T("Probeer het zo nog eens.")); }
}
function renderShop(focus) {
  const box = $("shopBox"); if (!box) return;
  const typed = $("shopNew") ? $("shopNew").value : "";
  box.textContent = "";
  if (!me) { box.hidden = true; return; }
  box.hidden = false;
  const open = SHOP.filter((x) => !x.done_at), got = SHOP.filter((x) => x.done_at);
  const head = el("div", "taskhead");
  const fold = el("button", "taskfold"); fold.type = "button"; fold.setAttribute("aria-expanded", shopShut ? "false" : "true");
  fold.appendChild(el("h4", null, "🛒 " + T("Boodschappen")));
  fold.appendChild(el("span", "muted", open.length ? String(open.length) : T("niks nodig")));
  fold.appendChild(el("span", "taskarrow", shopShut ? "▾" : "▴"));
  fold.setAttribute("aria-label", T("Boodschappen") + ": " + (shopShut ? T("uitklappen") : T("inklappen")));
  fold.onclick = () => { shopShut = !shopShut; try { localStorage.setItem("ok-shop-shut", shopShut ? "1" : "0"); } catch {} renderShop(); };
  head.appendChild(fold);
  if (shopShut) { const add = el("button", "mini", "+ " + T("Boodschap")); add.type = "button"; add.onclick = () => { shopShut = false; try { localStorage.setItem("ok-shop-shut", "0"); } catch {} renderShop(true); }; head.appendChild(add); }
  box.appendChild(head);
  box.classList.toggle("shut", shopShut);
  if (shopShut) return;
  const w = el("form", "shopform"); w.noValidate = true;
  const i = el("input"); i.id = "shopNew"; i.maxLength = 200; i.placeholder = T("Bijv. melk, brood, eieren"); i.value = typed; i.autocomplete = "off"; i.setAttribute("enterkeyhint", "done"); i.setAttribute("aria-label", T("Boodschap toevoegen"));
  const go = el("button", "shopgo", "+"); go.type = "submit"; go.setAttribute("aria-label", T("Toevoegen"));
  w.onsubmit = async (e) => { e.preventDefault(); const v = i.value; if (!v.trim()) return; go.disabled = true; const ok = await shopAdd(v); if (ok && $("shopNew")) $("shopNew").value = ""; renderShop(true); };
  w.appendChild(i); w.appendChild(go); box.appendChild(w);
  const row = (g) => {
    const r = el("div", "task shoprow" + (g.done_at ? " got" : ""));
    const c = el("button", "taskchk" + (g.done_at ? " on" : "")); c.type = "button"; c.setAttribute("aria-label", (g.done_at ? T("Terugzetten") : T("Afvinken")) + ": " + g.title); c.onclick = () => shopTick(g, !g.done_at); r.appendChild(c);
    const b = el("button", "taskbody"); b.type = "button"; b.onclick = () => shopTick(g, !g.done_at); b.appendChild(el("span", "tasktitle", g.title)); r.appendChild(b);
    const x = el("button", "mini shopdel", "✕"); x.type = "button"; x.setAttribute("aria-label", T("Weghalen") + ": " + g.title); x.onclick = () => shopRemove([g]); r.appendChild(x);
    return r;
  };
  open.forEach((g) => box.appendChild(row(g)));
  if (!SHOP.length) box.appendChild(el("p", "hint shopempty", SOLO ? T("Nog niks op het lijstje.") : T("Nog niks op het lijstje. Wat jij toevoegt, ziet je partner ook.")));
  if (got.length) {
    const bar = el("div", "shopbar"); bar.appendChild(el("span", "taskmeta", T("In het mandje") + " · " + got.length));
    const clr = el("button", "mini", T("Wissen")); clr.type = "button"; clr.onclick = () => shopRemove(got); bar.appendChild(clr);
    box.appendChild(bar);
    got.forEach((g) => box.appendChild(row(g)));
  }
  if (focus) setTimeout(() => { const n = $("shopNew"); if (n) n.focus(); }, 30);
}
/* ---------- weekmenu: de week als een whiteboard. Per dag één regel, vaste dagen vullen zichzelf, ingrediënten gaan zo naar het boodschappenlijstje ---------- */
let MEALS = {}, MEAL_FIXED = {}, DISHES = [], mealWeek = 0, mealEdit = null, mealTimer = null;
let mealShut = (() => { try { return localStorage.getItem("ok-meal-shut") !== "0"; } catch { return true; } })();
const mealDow = (day) => parse(day).getDay() || 7; // maandag = 1 … zondag = 7
const mealMonday = (off) => addDays(ymd(new Date()), 1 - mealDow(ymd(new Date())) + 7 * off);
const mealKey = (t) => String(t || "").trim().toLowerCase().replace(/\s+/g, " ").slice(0, 80);
function mealFor(day) {
  if (MEALS[day]) return { title: MEALS[day], fixed: false };
  const f = MEAL_FIXED[mealDow(day)];
  return f ? { title: f, fixed: true } : null;
}
async function loadMeals() {
  if (!me) return;
  const [m, f, d] = await Promise.all([
    sb.from("meals").select("day,title").gte("day", addDays(ymd(new Date()), -35)),
    sb.from("meal_fixed").select("dow,title"),
    sb.from("meal_dishes").select("key,title,items,uses").order("uses", { ascending: false }).limit(300),
  ]);
  if (m.error || f.error) return;
  MEALS = {}; (m.data || []).forEach((x) => { MEALS[x.day] = x.title; });
  MEAL_FIXED = {}; (f.data || []).forEach((x) => { MEAL_FIXED[x.dow] = x.title; });
  if (!d.error) DISHES = d.data || [];
  renderMeals(); renderCal();
}
function renderMeals() {
  const box = $("mealBox"); if (!box) return;
  box.textContent = "";
  if (!me) { box.hidden = true; return; }
  box.hidden = false;
  const today = ymd(new Date()), now = mealFor(today);
  const head = el("div", "taskhead");
  const fold = el("button", "taskfold"); fold.type = "button"; fold.setAttribute("aria-expanded", mealShut ? "false" : "true");
  fold.appendChild(el("h4", null, "🍽️ " + T("Weekmenu")));
  fold.appendChild(el("span", "muted mealnow", now ? T("vandaag: ") + now.title : T("vandaag nog niks")));
  fold.appendChild(el("span", "taskarrow", mealShut ? "▾" : "▴"));
  fold.setAttribute("aria-label", T("Weekmenu") + ": " + (mealShut ? T("uitklappen") : T("inklappen")));
  fold.onclick = () => { mealShut = !mealShut; mealWeek = 0; try { localStorage.setItem("ok-meal-shut", mealShut ? "1" : "0"); } catch {} renderMeals(); };
  head.appendChild(fold); box.appendChild(head);
  box.classList.toggle("shut", mealShut);
  if (mealShut) return;
  const mon = mealMonday(mealWeek);
  const nav = el("div", "mealnav");
  const prev = el("button", "mini", "‹ " + T("Vorige")); prev.type = "button"; prev.disabled = mealWeek <= -4; prev.onclick = () => { mealWeek--; renderMeals(); };
  const next = el("button", "mini", T("Volgende") + " ›"); next.type = "button"; next.disabled = mealWeek >= 8; next.onclick = () => { mealWeek++; renderMeals(); };
  nav.appendChild(prev);
  nav.appendChild(el("span", "mealweek", mealWeek === 0 ? T("Deze week") : mealWeek === 1 ? T("Volgende week") : mealWeek === -1 ? T("Vorige week") : T("Week van ") + fDM.format(parse(mon))));
  nav.appendChild(next); box.appendChild(nav);
  for (let i = 0; i < 7; i++) {
    const day = addDays(mon, i), m = mealFor(day);
    const r = el("button", "mealrow" + (day === today ? " today" : "") + (day < today ? " past" : "") + (m ? "" : " none")); r.type = "button";
    const d = el("span", "mealday"); d.appendChild(el("b", null, fWeekday.format(parse(day)).slice(0, 2))); d.appendChild(el("i", null, String(parse(day).getDate()))); r.appendChild(d);
    const t = el("span", "mealtitle", m ? m.title : T("Kies iets")); r.appendChild(t);
    if (m && m.fixed) r.appendChild(el("span", "mealfix", T("vast")));
    r.setAttribute("aria-label", fDay.format(parse(day)) + ": " + (m ? m.title : T("nog niks gekozen")));
    r.onclick = () => openMeal(day);
    box.appendChild(r);
  }
}
function openMeal(day) {
  const m = mealFor(day), dish = m ? DISHES.find((x) => x.key === mealKey(m.title)) : null;
  mealEdit = { day, had: m, title: m ? m.title : "", items: dish ? (dish.items || []).join(", ") : "", weekly: !!(m && m.fixed), err: "" };
  renderMealSheet(); $("mealScrim").hidden = false;
  if (!m) setTimeout(() => { try { $("mealTitle").focus(); } catch {} }, 60);
}
function closeMeal() { mealEdit = null; $("mealScrim").hidden = true; }
const mealItems = (txt) => String(txt || "").split(/[,\n;]/).map((x) => x.trim().slice(0, 80)).filter(Boolean).slice(0, 40);
function renderMealSheet() {
  const B = $("mealSheet"), c = mealEdit; if (!B || !c) return; B.textContent = "";
  const wd = fWeekday.format(parse(c.day));
  { const h = fDay.format(parse(c.day)); $("mealH").textContent = "🍽️ " + h.charAt(0).toUpperCase() + h.slice(1); }
  const ti = el("input", "faminput"); ti.id = "mealTitle"; ti.maxLength = 80; ti.value = c.title; ti.placeholder = T("Wat eten we? Bijv. pasta pesto"); ti.autocomplete = "off"; ti.setAttribute("aria-label", T("Gerecht"));
  const it = el("textarea", "faminput mealitems"); it.id = "mealItems"; it.rows = 2; it.maxLength = 600; it.value = c.items; it.placeholder = T("Bijv. pasta, pesto, tomaatjes");
  const pick = (dsh) => { c.title = dsh.title; c.items = (dsh.items || []).join(", "); renderMealSheet(); };
  ti.oninput = () => { c.title = ti.value; const dsh = DISHES.find((x) => x.key === mealKey(ti.value)); if (dsh && !it.value.trim()) { it.value = (dsh.items || []).join(", "); c.items = it.value; } };
  it.oninput = () => { c.items = it.value; };
  B.appendChild(ti);
  const favs = DISHES.filter((x) => x.key !== mealKey(c.title)).slice(0, 8);
  if (favs.length) {
    B.appendChild(el("div", "lablbl", T("Eerder gegeten")));
    const row = el("div", "labchips cochips");
    favs.forEach((x) => { const b = el("button", "prefchip", x.title); b.type = "button"; b.onclick = () => pick(x); row.appendChild(b); });
    B.appendChild(row);
  }
  B.appendChild(el("div", "lablbl", T("Wat heb je ervoor nodig? (mag leeg blijven)")));
  B.appendChild(it);
  const shop = el("button", "btn small mealshop", "🛒 " + T("Zet op het boodschappenlijstje")); shop.type = "button";
  shop.onclick = async () => {
    const items = mealItems(it.value); if (!items.length) { c.err = T("Vul eerst in wat je nodig hebt, met komma's ertussen."); return renderMealSheet(); }
    shop.disabled = true; const ok = await shopAdd(items); shop.disabled = false;
    if (ok) { renderShop(); toast(T("Op het lijstje ") + "✓", items.join(", ")); }
  };
  B.appendChild(shop);
  const lab = el("label", "check mealweekly"); const cb = el("input"); cb.type = "checkbox"; cb.checked = c.weekly; cb.onchange = () => { c.weekly = cb.checked; };
  lab.appendChild(cb); lab.appendChild(document.createTextNode(" " + T("Elke ") + wd + T(" hetzelfde"))); B.appendChild(lab);
  if (c.err) B.appendChild(el("p", "err", c.err));
  const fail = () => { c.err = T("Opslaan lukte niet. Controleer je internet."); renderMealSheet(); };
  const save = el("button", "btn primary", T("Opslaan")); save.type = "button";
  save.onclick = async () => {
    const title = ti.value.trim().slice(0, 80), items = mealItems(it.value), dow = mealDow(c.day);
    if (!title) { c.err = T("Vul in wat je eet."); return renderMealSheet(); }
    save.disabled = true;
    if (c.weekly) {
      const a = await sb.from("meal_fixed").upsert({ dow, title }, { onConflict: "couple_id,dow" }); if (a.error) return fail();
      if (MEALS[c.day]) { const d = await sb.from("meals").delete().eq("day", c.day); if (d.error) return fail(); delete MEALS[c.day]; }
      MEAL_FIXED[dow] = title;
    } else {
      const a = await sb.from("meals").upsert({ day: c.day, title, updated_at: new Date().toISOString() }, { onConflict: "couple_id,day" }); if (a.error) return fail();
      MEALS[c.day] = title;
      if (c.had && c.had.fixed) { const d = await sb.from("meal_fixed").delete().eq("dow", dow); if (!d.error) delete MEAL_FIXED[dow]; }
    }
    // het gerecht onthouden, met wat je ervoor nodig hebt
    const key = mealKey(title), old = DISHES.find((x) => x.key === key), again = !c.had || mealKey(c.had.title) !== key;
    const row = { key, title, items: items.length ? items : old ? old.items || [] : [], uses: (old ? old.uses : 0) + (again ? 1 : 0) || 1, updated_at: new Date().toISOString() };
    const r = await sb.from("meal_dishes").upsert(row, { onConflict: "couple_id,key" });
    if (!r.error) { if (old) Object.assign(old, row); else DISHES.push(row); DISHES.sort((x, y) => y.uses - x.uses); }
    closeMeal(); renderMeals(); renderCal();
  };
  const foot = el("div", "sheetfoot"); foot.appendChild(save);
  const no = el("button", "btn nope", T("Annuleren")); no.type = "button"; no.onclick = closeMeal; foot.appendChild(no); B.appendChild(foot);
  if (c.had) {
    const del = el("button", "linkbtn", c.had.fixed ? T("Niet meer elke ") + wd : T("Deze dag leegmaken")); del.type = "button";
    del.onclick = async () => {
      del.disabled = true;
      const q = c.had.fixed ? await sb.from("meal_fixed").delete().eq("dow", mealDow(c.day)) : await sb.from("meals").delete().eq("day", c.day);
      if (q.error) return fail();
      if (c.had.fixed) delete MEAL_FIXED[mealDow(c.day)]; else delete MEALS[c.day];
      closeMeal(); renderMeals(); renderCal();
    };
    B.appendChild(del);
  }
}

/* ---------- taakjes: iets wat een keer moet, zonder vaste dag. Blijft staan tot je hem afvinkt. ---------- */
let TASKS = [], taskForm = null, taskAll = false, taskLater = false;
let taskShut = (() => { try { return localStorage.getItem("ok-tasks-shut") === "1"; } catch { return false; } })();
async function loadTasks() {
  if (!me) return;
  const since = new Date(Date.now() - 7 * 86400000).toISOString();
  const { data, error } = await sb.from("tasks").select("*").or("done_at.is.null,done_at.gt." + since).order("created_at");
  if (error) return;
  TASKS = data || []; renderTasks(); if (view === "cal") renderCal();
}
function taskSort(a, b) {
  if (!!a.due !== !!b.due) return a.due ? -1 : 1;
  if (a.due && b.due && a.due !== b.due) return a.due < b.due ? -1 : 1;
  return a.created_at < b.created_at ? -1 : 1;
}
const REPEAT = { dag: "elke dag", week: "elke week", "2week": "elke 2 weken", maand: "elke maand" };
function repeatNext(k, r) {
  if (r === "dag") return addDays(k, 1);
  if (r === "week") return addDays(k, 7);
  if (r === "2week") return addDays(k, 14);
  const d = parse(k), day = d.getDate(); const n = new Date(d.getFullYear(), d.getMonth() + 1, 1);
  n.setDate(Math.min(day, new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate())); return ymd(n);
}
async function taskRepeat(t) {
  const today = ymd(new Date()); let next = repeatNext(t.due || today, t.repeat);
  for (let i = 0; next <= today && i < 400; i++) next = repeatNext(next, t.repeat);
  const old = t.due || null, oldSteps = t.steps || [], fresh = oldSteps.map((x) => ({ t: x.t, d: false }));
  const { error } = await sb.from("tasks").update({ due: next, steps: fresh }).eq("id", t.id);
  if (error) return toast(T("Dat lukte niet"), T("Probeer het zo nog eens."));
  t.due = next; t.steps = fresh; renderTasks(); renderCal(); petReact("blij", null, 1500);
  toast(T("Afgevinkt ✓"), t.title + " · " + T("volgende keer ") + fShort.format(parse(next)), [["nope", T("Terugzetten"), async () => { await sb.from("tasks").update({ due: old, steps: oldSteps }).eq("id", t.id); t.due = old; t.steps = oldSteps; renderTasks(); renderCal(); }]], 6000);
}
async function taskDone(t, done) {
  if (done && t.repeat) return taskRepeat(t);
  const { error } = await sb.from("tasks").update({ done_at: done ? new Date().toISOString() : null }).eq("id", t.id);
  if (error) return toast(T("Dat lukte niet"), T("Probeer het zo nog eens."));
  t.done_at = done ? new Date().toISOString() : null; renderTasks(); renderCal();
  if (done) { petReact("blij", null, 1500); toast(T("Afgevinkt ✓"), t.title, [["nope", T("Terugzetten"), () => taskDone(t, false)]], 6000); }
}
// stappen binnen een taakje: elk apart af te vinken; is de laatste gedaan, dan is het taakje klaar
const stepLines = (txt) => String(txt || "").split("\n").map((x) => x.replace(/\s+/g, " ").trim().slice(0, 80)).filter(Boolean).slice(0, 15);
async function stepTick(t, i) {
  const was = t.steps || [], now = was.map((x, n) => (n === i ? { t: x.t, d: !x.d } : x));
  t.steps = now; renderTasks(); renderCal();
  const { error } = await sb.from("tasks").update({ steps: now }).eq("id", t.id);
  if (error) { t.steps = was; renderTasks(); renderCal(); return toast(T("Dat lukte niet"), T("Probeer het zo nog eens.")); }
  if (now.length && now.every((x) => x.d) && !t.done_at) taskDone(t, true);
}
function stepsEl(t) {
  const st = t.steps || []; if (!st.length) return null;
  const w = el("div", "steps");
  st.forEach((x, i) => {
    const b = el("button", "step" + (x.d ? " on" : "")); b.type = "button"; b.setAttribute("aria-pressed", !!x.d);
    b.appendChild(el("span", "stepchk", x.d ? "✓" : "")); b.appendChild(el("span", "steptxt", x.t));
    b.onclick = () => stepTick(t, i); w.appendChild(b);
  });
  return w;
}
const stepCount = (t) => { const st = t.steps || []; return st.length ? st.filter((x) => x.d).length + "/" + st.length + " " + T("stappen") : ""; };
async function taskSave() {
  const f = taskForm; const err = (m) => { $("taskErr").textContent = m; $("taskErr").hidden = false; };
  const title = $("taskTitle").value.replace(/\s+/g, " ").trim();
  if (!title) { $("taskTitle").focus(); return err(T("Wat moet er gebeuren?")); }
  const row = { title: title.slice(0, 120), due: f.due || null, repeat: f.repeat || null, on_day: !!(f.due && f.onDay) };
  // een stap die al gedaan was en nog net zo heet, blijft afgevinkt
  { const had = f.had || [], lines = stepLines($("taskSteps") ? $("taskSteps").value : f.steps); row.steps = lines.map((l) => ({ t: l, d: !!(had.find((x) => x.t === l) || {}).d })); if (row.steps.length && row.steps.every((x) => x.d)) row.steps = row.steps.map((x) => ({ t: x.t, d: false })); }
  if (row.repeat && !row.due) row.due = ymd(new Date());
  if (!SOLO && (!f.id || f.mine)) row.private = $("taskPriv").checked;
  $("taskSave").disabled = true;
  const q = f.id ? sb.from("tasks").update(row).eq("id", f.id) : sb.from("tasks").insert({ ...row, created_by: me });
  const { error } = await q;
  $("taskSave").disabled = false;
  if (error) return err(T("Opslaan lukte niet. Controleer je internet."));
  taskForm = null; await loadTasks();
}
async function taskDelete(id) {
  const { error } = await sb.from("tasks").delete().eq("id", id);
  if (error) return toast(T("Dat lukte niet"), T("Probeer het zo nog eens."));
  taskForm = null; await loadTasks();
}
function openTask(t) { taskForm = t ? { id: t.id, title: t.title, due: t.due || "", onDay: !!t.on_day, repeat: t.repeat || "", priv: !!t.private, mine: t.created_by === me, del: false, cal: false, steps: (t.steps || []).map((x) => x.t).join("\n"), had: t.steps || [] } : { id: null, title: "", due: "", repeat: "", priv: false, mine: true, del: false, cal: false, steps: "", had: [] }; renderTasks(); setTimeout(() => { const i = $("taskTitle"); if (i) i.focus(); }, 30); }
function renderTasks() {
  const box = $("tasksBox"); if (!box) return;
  box.textContent = "";
  if (!me) return;
  const today = ymd(new Date());
  // een taakje met een datum in de toekomst staat nog niet in de lijst: het komt erin op de dag zelf (taakjes zonder datum staan er altijd)
  const open = TASKS.filter((t) => !t.done_at && !(t.due && t.due > today)).sort(taskSort);
  const later = TASKS.filter((t) => !t.done_at && t.due && t.due > today).sort(taskSort);
  const head = el("div", "taskhead");
  // tik op de kop om de lijst in of uit te klappen; de keuze blijft bewaard op dit toestel
  const fold = el("button", "taskfold"); fold.type = "button"; fold.setAttribute("aria-expanded", taskShut ? "false" : "true");
  fold.appendChild(el("h4", null, "✅ " + T("Taakjes")));
  fold.appendChild(el("span", "muted", open.length ? String(open.length) : T("niks open")));
  fold.appendChild(el("span", "taskarrow", taskShut ? "▾" : "▴"));
  fold.setAttribute("aria-label", T("Taakjes") + ": " + (taskShut ? T("uitklappen") : T("inklappen")));
  fold.onclick = () => { taskShut = !taskShut; try { localStorage.setItem("ok-tasks-shut", taskShut ? "1" : ""); } catch {} renderTasks(); };
  head.appendChild(fold);
  const add = el("button", "mini", "+ " + T("Taakje")); add.type = "button"; add.onclick = () => openTask(null); head.appendChild(add);
  box.appendChild(head);
  box.classList.toggle("shut", taskShut);
  const f = taskForm;
  if (f && !f.id) box.appendChild(taskFormEl(f));
  // ingeklapt: alleen de kop, en het formulier als je net een taakje toevoegt
  if (taskShut) { if (f && f.id) box.appendChild(taskFormEl(f)); return; } // ingeklapt en een taakje aangetikt in de agenda: alleen dat formulier
  const show = taskAll ? open : open.slice(0, 4);
  for (const t of show) {
    if (f && f.id === t.id) { box.appendChild(taskFormEl(f)); continue; }
    const row = el("div", "task" + (t.due && t.due < today && !t.on_day ? " late" : ""));
    const c = el("button", "taskchk"); c.type = "button"; c.setAttribute("aria-label", T("Afvinken")); c.onclick = () => taskDone(t, true); row.appendChild(c);
    const body = el("button", "taskbody"); body.type = "button"; body.onclick = () => openTask(t);
    body.appendChild(el("span", "tasktitle", t.title));
    const meta = [];
    if (t.due && t.on_day) meta.push("🔔 " + (t.due === today ? T("vandaag") : T("sinds ") + fShort.format(parse(t.due))));
    else if (t.due) meta.push(t.due < today ? T("te laat") + " · " + fShort.format(parse(t.due)) : t.due === today ? T("vandaag") : T("vóór ") + fShort.format(parse(t.due)));
    if (t.repeat) meta.push("🔁 " + T(REPEAT[t.repeat]));
    if (t.private && !SOLO) meta.push("🔒 " + T("alleen jij"));
    if (!SOLO && t.created_by !== me && NAME[t.created_by]) meta.push(T("van ") + NAME[t.created_by]);
    if (stepCount(t)) meta.unshift(stepCount(t));
    if (meta.length) body.appendChild(el("span", "taskmeta", meta.join(" · ")));
    row.appendChild(body); box.appendChild(row);
    { const se = stepsEl(t); if (se) box.appendChild(se); }
  }
  if (open.length > 4) { const m = el("button", "mini taskmore", taskAll ? T("Minder tonen") : T("Nog ") + (open.length - 4) + T(" meer")); m.type = "button"; m.onclick = () => { taskAll = !taskAll; renderTasks(); }; box.appendChild(m); }
  if (later.length) {
    const lb = el("button", "mini taskmore tasklater", "🗓️ " + later.length + T(" gepland voor later") + (taskLater ? " ▴" : " ▾")); lb.type = "button";
    lb.onclick = () => { taskLater = !taskLater; renderTasks(); }; box.appendChild(lb);
    // vanuit de agenda een taakje van later aangetikt: alleen dat ene taakje openen, niet de hele lijst uitklappen
    if (!taskLater && f && f.id && later.some((t) => t.id === f.id)) box.appendChild(taskFormEl(f));
    if (taskLater) later.forEach((t) => {
      if (f && f.id === t.id) { box.appendChild(taskFormEl(f)); return; }
      const row = el("div", "task later");
      const body = el("button", "taskbody"); body.type = "button"; body.onclick = () => openTask(t);
      body.appendChild(el("span", "tasktitle", t.title));
      const meta = [(t.on_day ? "🔔 " : "") + T("op ") + fShort.format(parse(t.due))];
      if (t.repeat) meta.push("🔁 " + T(REPEAT[t.repeat]));
      if (t.private && !SOLO) meta.push("🔒 " + T("alleen jij"));
      body.appendChild(el("span", "taskmeta", meta.join(" · ")));
      row.appendChild(body); box.appendChild(row);
    });
  }
}
function taskFormEl(f) {
  const w = el("form", "taskform"); w.noValidate = true; w.onsubmit = (e) => { e.preventDefault(); taskSave(); };
  const i = el("input"); i.id = "taskTitle"; i.maxLength = 120; i.placeholder = T("Bijv. band plakken, oppas regelen…"); i.value = f.title; i.autocomplete = "off"; i.setAttribute("enterkeyhint", "done"); i.oninput = () => { f.title = i.value; }; w.appendChild(i);
  const keep = () => { f.title = $("taskTitle").value; if ($("taskSteps")) f.steps = $("taskSteps").value; };
  const redraw = () => { keep(); renderTasks(); };
  // wanneer: snelle keuzes, of een dag uit het kalendertje
  const today = ymd(new Date()), tdw = (parse(today).getDay() + 6) % 7;
  const quick = [[T("Geen datum"), ""], [T("Vandaag"), today], [T("Morgen"), addDays(today, 1)], [T("Dit weekend"), addDays(today, tdw >= 5 ? 0 : 5 - tdw)], [T("Volgende week"), addDays(today, 7 - tdw)]];
  const wl = el("div", "tlbl", T("Wanneer?")); w.appendChild(wl);
  const qc = el("div", "tchips");
  let hit = false;
  quick.forEach(([lab, v]) => { const b = el("button", "tchip", lab); b.type = "button"; const on = !f.cal && f.due === v && !hit; if (on) hit = true; b.setAttribute("aria-pressed", on); b.onclick = () => { f.due = v; f.cal = false; redraw(); }; qc.appendChild(b); });
  const pick = el("button", "tchip", "📅 " + (f.due && !hit ? fShort.format(parse(f.due)) : T("Kies dag"))); pick.type = "button"; pick.setAttribute("aria-pressed", !!(f.cal || (f.due && !hit)));
  pick.onclick = () => { f.cal = !f.cal; if (f.cal && !f.month) { const p0 = parse(f.due || today); f.month = new Date(p0.getFullYear(), p0.getMonth(), 1); } redraw(); };
  qc.appendChild(pick); w.appendChild(qc);
  if (f.cal) {
    const m = f.month || new Date(parse(today).getFullYear(), parse(today).getMonth(), 1);
    const box = el("div", "tpick taskcal");
    const hd = el("div", "tpick-h");
    const pv = el("button", "iconbtn", "‹"); pv.type = "button"; pv.setAttribute("aria-label", T("Vorige maand")); pv.onclick = () => { f.month = new Date(m.getFullYear(), m.getMonth() - 1, 1); redraw(); };
    const nx = el("button", "iconbtn", "›"); nx.type = "button"; nx.setAttribute("aria-label", T("Volgende maand")); nx.onclick = () => { f.month = new Date(m.getFullYear(), m.getMonth() + 1, 1); redraw(); };
    hd.appendChild(pv); hd.appendChild(el("span", null, fMonth.format(m))); hd.appendChild(nx); box.appendChild(hd);
    const dw = el("div", "dow"); ["ma", "di", "wo", "do", "vr", "za", "zo"].forEach((x) => dw.appendChild(el("div", null, T(x)))); box.appendChild(dw);
    const g = el("div", "dpgrid"); const off = (m.getDay() + 6) % 7; const st = new Date(m.getFullYear(), m.getMonth(), 1 - off);
    for (let i = 0; i < 42; i++) {
      const day = new Date(st.getFullYear(), st.getMonth(), st.getDate() + i); const k = ymd(day);
      const c = el("button", "dpcell"); c.type = "button";
      if (day.getMonth() !== m.getMonth()) c.classList.add("out");
      if (k === today) c.classList.add("today"); if (k === f.due) c.classList.add("sel");
      if (k < today) c.disabled = true;
      c.appendChild(el("span", "n", day.getDate())); c.setAttribute("aria-label", fDay.format(day));
      c.onclick = () => { f.due = k; f.cal = false; redraw(); };
      g.appendChild(c);
    }
    box.appendChild(g); w.appendChild(box);
  }
  // vóór die dag (nu al zichtbaar), of op die dag (pas dan zichtbaar, met een melding)
  if (f.due) {
    const mc = el("div", "tchips");
    [[false, T("Zonder seintje")], [true, "🔔 " + T("Met seintje om 9 uur")]].forEach(([v, lab]) => { const b = el("button", "tchip", lab); b.type = "button"; b.setAttribute("aria-pressed", !!f.onDay === v); b.onclick = () => { f.onDay = v; redraw(); }; mc.appendChild(b); });
    w.appendChild(mc);
    w.appendChild(el("p", "hint taskhint", f.onDay ? T("Tot die dag zie je hem niet in de lijst. Op de dag zelf krijg je om 9 uur een seintje en staat hij erbij tot je hem afvinkt.") : T("Tot die dag zie je hem niet in de lijst. Op de dag zelf staat hij erbij tot je hem afvinkt.")));
  }
  // herhalen
  w.appendChild(el("div", "tlbl", T("Herhalen?")));
  const rc = el("div", "tchips");
  [["", T("Niet")], ["dag", T("Elke dag")], ["week", T("Elke week")], ["2week", T("Elke 2 weken")], ["maand", T("Elke maand")]].forEach(([v, lab]) => { const b = el("button", "tchip", lab); b.type = "button"; b.setAttribute("aria-pressed", (f.repeat || "") === v); b.onclick = () => { f.repeat = v; if (v && !f.due) f.due = today; redraw(); }; rc.appendChild(b); });
  w.appendChild(rc);
  if (f.repeat) w.appendChild(el("p", "hint taskhint", T("Vink je hem af, dan komt hij vanzelf terug op de volgende keer.")));
  // stappen
  w.appendChild(el("div", "tlbl", T("Stappen (één per regel, mag leeg blijven)")));
  { const ta = el("textarea", "tasksteps"); ta.id = "taskSteps"; ta.rows = Math.min(8, Math.max(2, String(f.steps || "").split("\n").length + 1)); ta.maxLength = 1200; ta.value = f.steps || ""; ta.placeholder = T("Bijv.\nwastafel\nwc\ndouche\nvloer"); ta.oninput = () => { f.steps = ta.value; }; w.appendChild(ta); }
  const r = el("div", "taskopts");
  if (!SOLO && f.mine) { const pl = el("label", "check"); const c = el("input"); c.type = "checkbox"; c.id = "taskPriv"; c.checked = f.priv; c.onchange = () => { f.priv = c.checked; }; pl.appendChild(c); pl.appendChild(document.createTextNode(" " + T("Alleen voor mij"))); r.appendChild(pl); }
  w.appendChild(r);
  const e = el("p", "err"); e.id = "taskErr"; e.hidden = true; w.appendChild(e);
  const b = el("div", "evbtns");
  const sv = el("button", "btn small primary", T("Opslaan")); sv.type = "submit"; sv.id = "taskSave"; b.appendChild(sv);
  const cn = el("button", "mini", T("Annuleer")); cn.type = "button"; cn.onclick = () => { taskForm = null; renderTasks(); }; b.appendChild(cn);
  if (f.id) {
    if (f.del) { const y = el("button", "mini danger", T("Ja, verwijder")); y.type = "button"; y.onclick = () => taskDelete(f.id); b.appendChild(y); }
    else { const x = el("button", "mini danger", T("Verwijder")); x.type = "button"; x.onclick = () => { f.del = true; renderTasks(); }; b.appendChild(x); }
  }
  w.appendChild(b);
  return w;
}
// uitnodigingen per afspraak: een geheime link voor mensen buiten de agenda, met wie er komt
// ---------- datumprikker ----------
let POLLS = [], pollAsk = null;
async function loadPolls() {
  if (!me) return;
  const { data, error } = await sb.from("polls").select("id,token,created_by,title,emoji,place,who,options,chosen,closed_at,created_at,poll_votes(name,picks)").is("closed_at", null).order("created_at");
  if (error) return;
  POLLS = data || []; renderPolls();
}
const pollWhen = (o) => fShort.format(parse(o.d)) + " · " + (o.t || T("hele dag"));
const pollUrl = (p) => location.origin + "/p.html#" + p.token;
async function pollShare(p) {
  const text = ((p.emoji || "") + " " + p.title).trim() + "\n" + T("Wanneer kun jij? Prik hier je data: ") + pollUrl(p);
  try { if (navigator.share) { await navigator.share({ text }); return; } } catch (x) { if (x && x.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); toast(T("Link gekopieerd"), T("Plak hem in een berichtje.")); } catch { toast(T("Kopiëren lukte niet"), pollUrl(p)); }
}
async function pollChoose(p, i) {
  const o = p.options[i];
  const { error } = await sb.from("polls").update({ chosen: i, closed_at: new Date().toISOString() }).eq("id", p.id);
  if (error) return toast(T("Dat lukte niet"), T("Probeer het zo nog eens."));
  POLLS = POLLS.filter((x) => x.id !== p.id); renderPolls();
  // de gekozen datum staat klaar als gewone afspraak: nog even kijken en opslaan
  openAdd({ title: p.title, emoji: p.emoji, date: o.d, all_day: !o.t, start_time: o.t || "", end_time: "", place: p.place || "", who: p.who });
}
async function pollDelete(p) {
  const { error } = await sb.from("polls").delete().eq("id", p.id);
  if (error) return toast(T("Dat lukte niet"), T("Probeer het zo nog eens."));
  POLLS = POLLS.filter((x) => x.id !== p.id); pollAsk = null; renderPolls(); toast(T("Datumprikker verwijderd"), T("De link werkt niet meer."));
}
function renderPolls() {
  const box = $("pollsBox"); if (!box) return;
  box.textContent = ""; box.hidden = !POLLS.length || !me;
  if (box.hidden) return;
  const head = el("div", "taskhead"); head.appendChild(el("h4", null, "🗓️ " + T("Datumprikker"))); box.appendChild(head);
  for (const p of POLLS) {
    const votes = p.poll_votes || [], opts = Array.isArray(p.options) ? p.options : [];
    const card = el("div", "poll");
    card.appendChild(el("div", "polltitle", ((p.emoji || "") + " " + p.title).trim()));
    card.appendChild(el("div", "taskmeta", votes.length ? (votes.length === 1 ? T("1 antwoord") : votes.length + T(" antwoorden")) : T("Nog geen antwoorden. Deel de link.")));
    const counts = opts.map((_, i) => votes.filter((v) => (v.picks || []).includes(i)).length), best = Math.max(0, ...counts);
    opts.forEach((o, i) => {
      const row = el("div", "pollopt" + (best && counts[i] === best ? " best" : ""));
      const main = el("div", "pollmain"); main.appendChild(el("span", "pollday", pollWhen(o)));
      const names = votes.filter((v) => (v.picks || []).includes(i)).map((v) => v.name);
      main.appendChild(el("span", "taskmeta", names.length ? names.join(", ") : T("nog niemand")));
      row.appendChild(main); row.appendChild(el("span", "pollnum", String(counts[i])));
      const k = el("button", "mini", T("Kies")); k.type = "button"; k.onclick = () => pollChoose(p, i); row.appendChild(k);
      card.appendChild(row);
    });
    const none = votes.filter((v) => !(v.picks || []).length).map((v) => v.name);
    if (none.length) card.appendChild(el("div", "taskmeta", T("Kan geen enkele keer: ") + none.join(", ")));
    const act = el("div", "evbtns");
    if (pollAsk === p.id) {
      act.appendChild(el("span", "taskmeta", T("Prikker verwijderen?")));
      const y = el("button", "mini danger", T("Ja, verwijder")); y.type = "button"; y.onclick = () => pollDelete(p); act.appendChild(y);
      const n = el("button", "mini", T("Nee")); n.type = "button"; n.onclick = () => { pollAsk = null; renderPolls(); }; act.appendChild(n);
    } else {
      const sh = el("button", "mini", T("Deel de link")); sh.type = "button"; sh.onclick = () => pollShare(p); act.appendChild(sh);
      const x = el("button", "mini danger", T("Verwijder")); x.type = "button"; x.onclick = () => { pollAsk = p.id; renderPolls(); }; act.appendChild(x);
    }
    card.appendChild(act); box.appendChild(card);
  }
}
// in het formulier voor een nieuwe afspraak: data verzamelen voor een prikker
function pollOptNow() { return { d: $("fDate").value, t: $("fAllDay").checked ? "" : $("fStart").value }; }
function renderPollRow() {
  const box = $("pollRow"); if (!box) return; box.textContent = "";
  box.hidden = !form || !!form.editEv || !!form.reofferId;
  if (box.hidden) return;
  const opts = form.pollOpts || [];
  if (opts.length) {
    box.appendChild(el("span", "lbl", T("Datumprikker: deze data stel je voor")));
    const chips = el("div", "pollchips");
    opts.forEach((o, i) => { const c = el("button", "pollchip", pollWhen(o) + "  ✕"); c.type = "button"; c.setAttribute("aria-label", T("Haal weg: ") + pollWhen(o)); c.onclick = () => { form.pollOpts.splice(i, 1); syncForm(); }; chips.appendChild(c); });
    box.appendChild(chips);
  }
  if (opts.length < 6) {
    const a = el("button", "mini polladd", opts.length ? "+ " + T("Deze datum er ook bij") : "🗓️ " + T("Weet je de datum nog niet? Maak een datumprikker")); a.type = "button";
    a.onclick = () => {
      const o = pollOptNow(); if (!o.d) return;
      form.pollOpts = form.pollOpts || [];
      if (!form.pollOpts.some((x) => x.d === o.d && x.t === o.t)) form.pollOpts.push(o);
      form.pollOpts.sort((x, y) => (x.d + x.t < y.d + y.t ? -1 : 1));
      syncForm();
      if (form.pollOpts.length === 1) toast(T("Eerste datum staat erbij"), T("Kies nu een andere datum of tijd en tik op 'Deze datum er ook bij'."), null, 7000);
    };
    box.appendChild(a);
  }
  if (opts.length) box.appendChild(el("p", "hint", opts.length < 2 ? T("Voeg minstens nog één datum toe.") : T("Je krijgt een link om te delen. Iedereen prikt zonder account, daarna kies jij de datum.")));
}
async function pollCreate(title) {
  const opts = (form.pollOpts || []).slice(0, 6);
  const r = { created_by: me, title, emoji: form.emoji || "🗓️", place: $("fPlace") ? $("fPlace").value.trim().slice(0, 120) : "", who: form.who, options: opts };
  const { data, error } = await sb.from("polls").insert(r).select("id,token,created_by,title,emoji,place,who,options,chosen,closed_at,created_at").single();
  if (error || !data) { $("formErr").textContent = T("De datumprikker maken lukte niet. Probeer het zo nog eens."); $("formErr").hidden = false; return; }
  data.poll_votes = []; POLLS.push(data); closeAdd(); renderPolls();
  toast(T("Datumprikker gemaakt 🗓️"), T("Deel de link. De antwoorden zie je onder je taakjes."), null, 7000);
  pollShare(data);
}
// ---------- Waar: echte plekken zoeken en erheen navigeren ----------
// Op Android opent een geo-link het eigen keuzescherm van de telefoon (Maps, Waze, Uber…). iPhone kent dat niet: daar tonen we zelf drie keuzes.
const placeHref = (p) => (/android/i.test(navigator.userAgent) ? "geo:0,0?q=" : "https://www.google.com/maps/search/?api=1&query=") + encodeURIComponent(p);
function placeChoose(p) {
  const q = encodeURIComponent(p), sc = el("div", "scrim"), sh = el("div", "sheet");
  sh.setAttribute("role", "dialog"); sh.appendChild(el("h2", null, T("Openen met"))); sh.appendChild(el("p", "hint", "📍 " + p));
  const col = el("div", "navlist");
  [[T("Apple Kaarten"), "https://maps.apple.com/?q=" + q], ["Google Maps", "https://www.google.com/maps/search/?api=1&query=" + q], ["Waze", "https://waze.com/ul?q=" + q + "&navigate=yes"]].forEach(([n, u]) => {
    const a = el("a", "btn", n); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.onclick = () => setTimeout(() => sc.remove(), 200); col.appendChild(a);
  });
  const x = el("button", "btn", T("Sluiten")); x.type = "button"; x.onclick = () => sc.remove(); col.appendChild(x);
  sh.appendChild(col); sc.appendChild(sh); sc.addEventListener("click", (e) => { if (e.target === sc) sc.remove(); }); document.body.appendChild(sc);
}
// suggesties tijdens het typen. Lukt het zoeken niet, dan typ je gewoon verder.
let placeTimer = null, placeSeq = 0;
function placeHide() { const b = $("placeSug"); if (b) { b.hidden = true; b.textContent = ""; } }
// De zoektekst gaat via onze eigen functie naar de adressendienst van het Kadaster (PDOK): alle Nederlandse adressen, gratis.
// Namen van zaken en het buitenland kent die niet; die typ je zelf.
async function placeSearch(q) {
  const my = ++placeSeq;
  placeNote(T("Plekken zoeken…"));
  let list = null, viaGoogle = false;
  try { const { data, error } = await sb.functions.invoke("okiduo-places", { body: { q, lang: LANG === "en" ? "en" : "nl" } }); if (!error && data && Array.isArray(data.items)) { list = data.items; viaGoogle = !!data.google; } } catch {}
  if (my !== placeSeq) return;
  if (!list) return placeNote(T("Zoeken lukt nu even niet. Typ het adres gewoon zelf."));
  if (!list.length) return placeNote(T("Geen adres gevonden. Typ de naam of het adres gewoon zelf."));
  const box = $("placeSug"); box.textContent = "";
  for (const it of list.slice(0, 6)) {
    if (!it || !it.full) continue;
    const b = el("button", "placeopt"); b.type = "button"; b.setAttribute("role", "option");
    b.appendChild(el("span", "placemain", "📍 " + String(it.main || it.full))); if (it.sub) b.appendChild(el("span", "placesub", String(it.sub)));
    // pointerdown: het veld houdt de focus, zodat de lijst niet verdwijnt voor de tik aankomt
    b.addEventListener("pointerdown", (e) => e.preventDefault());
    b.onclick = () => { $("fPlace").value = String(it.full).slice(0, 120); placeHide(); };
    box.appendChild(b);
  }
  if (box.childElementCount) box.appendChild(el("span", "placecredit", viaGoogle ? "© Kadaster (PDOK) · powered by Google" : "© Kadaster (PDOK)"));
  box.hidden = !box.childElementCount;
  placeReveal();
}
// de lijst staat onder het veld, vlak boven de knoppen: schuif hem in beeld
function placeReveal() { const box = $("placeSug"); if (box.hidden) return; try { box.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch {} }
function placeNote(msg) { const box = $("placeSug"); box.textContent = ""; box.appendChild(el("span", "placenote", msg)); box.hidden = false; placeReveal(); }
$("fPlace").addEventListener("input", () => {
  clearTimeout(placeTimer); const q = $("fPlace").value.trim();
  if (q.length < 3) { placeSeq++; return placeHide(); }
  placeTimer = setTimeout(() => placeSearch(q), 450);
});
$("fPlace").addEventListener("blur", () => setTimeout(placeHide, 150));
$("fPlace").addEventListener("keydown", (e) => { if (e.key === "Escape") placeHide(); });
let INVITES = {};
async function loadInvites() {
  if (!me) return;
  const { data, error } = await sb.rpc("ok_invites");
  if (error || !Array.isArray(data)) return;
  const before = JSON.stringify(INVITES);
  INVITES = Object.fromEntries(data.map((x) => [x.plan_id, { token: x.token, replies: x.replies || [], by: x.by_name || "", mine: !!x.mine }]));
  if (JSON.stringify(INVITES) !== before) renderCal();
}
// ook een afspraak die "alleen voor mij" is: dan kan alleen de maker uitnodigen, en ziet alleen die wie er komt
const canInvite = (e) => e.status === "approved" && !e.change && (!e.private || e.created_by === me);
async function inviteShare(e) {
  let tok = INVITES[e.id] && INVITES[e.id].token, fresh = false;
  if (!tok) {
    const { data, error } = await sb.rpc("ok_invite", { p_plan: e.id });
    if (error || !data) return toast(T("Uitnodigen lukte niet"), T("Probeer het zo nog eens."));
    tok = data; fresh = true;
  }
  const keep = () => { if (fresh) { INVITES[e.id] = { token: tok, replies: [], by: NAME[me] || "", mine: true }; renderCal(); } };
  const url = location.origin + "/u.html#" + tok;
  const text = T("Je bent uitgenodigd: ") + ((e.emoji || "") + " " + e.title).trim() + " · " + fShort.format(parse(e.date)) + (e.all_day || !e.start_time ? "" : " · " + e.start_time) + "\n" + T("Laat hier weten of je komt: ") + url;
  try { if (navigator.share) { await navigator.share({ text }); keep(); return; } }
  catch (x) { if (x && x.name === "AbortError") { if (fresh) sb.rpc("ok_invite_stop", { p_plan: e.id }).then(() => {}, () => {}); return; } }
  try { await navigator.clipboard.writeText(text); keep(); toast(T("Uitnodiging gekopieerd"), T("Plak hem in een berichtje.")); }
  catch { keep(); toast(T("Kopiëren lukte niet"), url); }
}
async function inviteStop(e) {
  const { error } = await sb.rpc("ok_invite_stop", { p_plan: e.id });
  if (error) return toast(T("Intrekken lukte niet"), T("Probeer het zo nog eens."));
  delete INVITES[e.id]; inviteAsk = null; renderCal(); toast(T("Uitnodiging ingetrokken"), T("De link werkt niet meer."));
}
let inviteAsk = null;
function goToDate(d) { const x = parse(d); cur = new Date(x.getFullYear(), x.getMonth(), 1); sel = d; if (view !== "cal") setView("cal"); renderCal(); }
async function inviteFromLink() {
  const tok = (ls.get("ok-inv-pending") || "").split("|")[0];
  if (!/^[0-9a-f]{32}$/.test(tok)) return;
  try { localStorage.removeItem("ok-inv-pending"); } catch {}
  const { data: j, error } = await sb.rpc("ok_invite_peek", { p_token: tok });
  if (error || !j) return toast(T("Deze uitnodiging is er niet meer"), "");
  const what = ((j.emoji || "") + " " + j.title).trim() + " · " + fShort.format(parse(j.date)) + (j.all_day || !j.start_time ? "" : " · " + j.start_time);
  if (j.own) return toast(T("Dit is jullie eigen afspraak"), what);
  if (j.have) { goToDate(j.date); return toast(T("Staat al in je agenda"), what); }
  toast(T("Zet deze afspraak in je Okiduo?"), what, [["primary", T("Zet erbij"), async () => {
    const r = await sb.rpc("ok_invite_add", { p_token: tok });
    if (r.error) return toast(T("Dat lukte niet"), T("Probeer het zo nog eens."));
    await loadEvents(); goToDate(j.date);
    toast(T("Staat in je agenda"), T("Het is een kopie: past de ander de afspraak aan, dan verandert die bij jou niet mee."));
  }], ["nope", T("Nee"), () => {}]], 60000);
}
// na uit elkaar gaan: de afspraken van een gedeeld kind of huisdier uit de agenda van de ander (zonder notitie)
async function loadShared() {
  if (!me) return;
  const [a, b] = await Promise.all([sb.rpc("ok_shares"), sb.rpc("ok_shared_plans")]);
  if (a.error || b.error) return;
  const before = JSON.stringify([SHARES, sharedEvents.map((e) => [e.id, e.title, e.date, e.start_time, e.end_time, e.place])]);
  SHARES = Array.isArray(a.data) ? a.data : [];
  sharedEvents = (Array.isArray(b.data) ? b.data : []).filter((x) => FAMILY.some((m) => m.slot === x.slot))
    .map((x) => ({ ...x, id: "sh" + x.id, ext: true, shared: true, who: x.slot, created_by: "", by: x.by_name, status: "approved", note: "", plus: [] }));
  if (before !== JSON.stringify([SHARES, sharedEvents.map((e) => [e.id, e.title, e.date, e.start_time, e.end_time, e.place])])) { renderCal(); renderFamily(); }
}
let reloadTimer = null, wijTimer = null, tipTimer = null, partnerTimer = null, extTimer = null;
let taskTimer = null, shopTimer = null;
function subscribe() {
  if (channel) return;
  channel = sb.channel("okiduo-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "plans" }, () => {
      clearTimeout(reloadTimer); reloadTimer = setTimeout(loadEvents, 250);
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "tasks" }, () => { clearTimeout(taskTimer); taskTimer = setTimeout(loadTasks, 300); })
    .on("postgres_changes", { event: "*", schema: "public", table: "groceries" }, () => { clearTimeout(shopTimer); shopTimer = setTimeout(loadShop, 300); })
    .on("postgres_changes", { event: "*", schema: "public", table: "meals" }, () => { clearTimeout(mealTimer); mealTimer = setTimeout(loadMeals, 300); })
    .on("postgres_changes", { event: "*", schema: "public", table: "meal_fixed" }, () => { clearTimeout(mealTimer); mealTimer = setTimeout(loadMeals, 300); })
    .on("postgres_changes", { event: "*", schema: "public", table: "gifts" }, () => { clearTimeout(giftTimer); giftTimer = setTimeout(async () => { const { data, error } = await sb.from("gifts").select("*").order("created_at"); if (!error) { GIFTS = data || []; renderWij(); if (giftFor) renderGifts(); } }, 300); })
    .on("postgres_changes", { event: "*", schema: "public", table: "days" }, () => { clearTimeout(wijTimer); wijTimer = setTimeout(loadWij, 250); })
    .on("postgres_changes", { event: "*", schema: "public", table: "ideas" }, () => { clearTimeout(wijTimer); wijTimer = setTimeout(loadWij, 250); })
    .on("postgres_changes", { event: "*", schema: "public", table: "tips" }, () => { clearTimeout(tipTimer); tipTimer = setTimeout(loadTips, 250); })
    .on("postgres_changes", { event: "*", schema: "public", table: "couples" }, () => { clearTimeout(tipTimer); tipTimer = setTimeout(loadTips, 250); clearTimeout(partnerTimer); partnerTimer = setTimeout(refreshPartners, 400); })
    .on("postgres_changes", { event: "*", schema: "public", table: "family" }, () => { clearTimeout(partnerTimer); partnerTimer = setTimeout(refreshPartners, 400); })
    .on("postgres_changes", { event: "*", schema: "public", table: "partners" }, () => { clearTimeout(partnerTimer); partnerTimer = setTimeout(refreshPartners, 400); })
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "pings" }, (p) => {
      if (p.new && p.new.from_slot && p.new.from_slot !== me) { ls.set("ok-love-seen-" + uid, p.new.created_at); receiveLove(p.new.from_slot, 1, p.new.kind); }
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "ext_events" }, () => { clearTimeout(extTimer); extTimer = setTimeout(loadExt, 600); })
    .subscribe();
}
// telt hoe vaak de app geopend wordt en door hoeveel mensen: de beheerder ziet alleen totalen, nooit wie; de beheerder telt zelf niet mee.
// Hooguit eens per half uur per toestel, zodat even wegklikken en terugkomen als één keer telt.
function openHit() {
  if (!me || isAdmin) return;
  let last = 0; try { last = +localStorage.getItem("ok-open") || 0; } catch {}
  if (Date.now() - last < 30 * 60000) return;
  try { localStorage.setItem("ok-open", String(Date.now())); } catch {}
  sb.rpc("ok_open_hit").then(() => {}, () => {});
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && me) { openHit(); loadEvents(); loadPolls(); if (!NAME[oSlot()]) refreshPartners(); } });

/* ---------- menu ---------- */
function renderMe() {
  $("meName").textContent = NAME[me];
  $("meAv").textContent = (NAME[me] || "?").slice(0, 1).toUpperCase(); $("meAv").className = "avatar av-" + me;
  $("menuWho").textContent = T("Ingelogd als ") + NAME[me];
}
$("meBtn").onclick = (e) => { e.stopPropagation(); refreshPushCard(); const open = $("menu").hidden; $("menu").hidden = !open; $("meBtn").setAttribute("aria-expanded", open); };
document.addEventListener("click", (e) => { if (!$("menu").hidden && !e.target.closest(".mewrap")) $("menu").hidden = true; });
function renderLooks() {
  const L = $("lookList"); L.textContent = "";
  Object.entries(LOOKS).forEach(([k, v]) => {
    const b = el("button", "lookopt"); b.type = "button"; b.dataset.look = k; b.setAttribute("aria-pressed", k === look);
    const sw = el("span", "sw"); sw.appendChild(el("i")); sw.appendChild(el("i")); sw.appendChild(el("span", null, v.emoji)); b.appendChild(sw);
    const t = el("span", "lt"); t.appendChild(el("b", null, v.label)); t.appendChild(el("small", null, v.desc)); b.appendChild(t);
    b.onclick = async () => {
      applyLook(k); renderLooks(); render();
      const { error } = await sb.rpc("set_profile", { p_look: k });
      if (error) toast(T("Opslaan lukte niet"), T("Je keuze geldt nu alleen op deze telefoon."));
    };
    L.appendChild(b);
  });
}
$("mLook").onclick = () => { $("menu").hidden = true; renderLooks(); $("lookScrim").hidden = false; };
$("lookDone").onclick = () => { $("lookScrim").hidden = true; };
$("lookScrim").onclick = (e) => { if (e.target === $("lookScrim")) $("lookScrim").hidden = true; };
$("mAdmin").onclick = () => { $("menu").hidden = true; setView("admin"); };
$("mOut").onclick = async () => { $("menu").hidden = true; await unsubscribePush(); await sb.auth.signOut(); };
$("mPush").onclick = () => { $("menu").hidden = true; pushOn ? disablePush() : enablePush(); };
$("mTest").onclick = async () => {
  $("menu").hidden = true;
  const r = await sb.functions.invoke("okiduo-notify", { body: { test: true } });
  if (r.error) toast(T("Testmelding lukte niet"), T("Probeer het later nog eens."));
  else if (!r.data?.sent) toast(T("Geen melding verstuurd"), T("Zet eerst meldingen aan op deze telefoon."));
};

/* ---------- tabs & nav ---------- */
let view = "cal";
function setView(v) {
  view = v;
  for (const [t, name] of [["Cal", "cal"], ["Req", "req"], ["Wij", "wij"]]) { $("tab" + t).setAttribute("aria-selected", v === name); $("view" + t).hidden = v !== name; }
  $("viewAdmin").hidden = v !== "admin";
  if (me) $("fab").hidden = v === "wij" || v === "admin";
  if (me) { $("petMini").hidden = v !== "cal" && v !== "req"; if ($("petMini").hidden) $("petSay").hidden = true; }
  render();
  if (v === "admin") loadTips();
}
$("tabCal").onclick = () => setView("cal"); $("tabReq").onclick = () => setView("req"); $("tabWij").onclick = () => { loveShown = []; return (() => setView("wij"))(); };
$("todayBtn").onclick = () => { const t = new Date(); cur = new Date(t.getFullYear(), t.getMonth(), 1); sel = ymd(t); agendaOpen = calMode === "maand" ? null : sel; renderCal(); if (calMode === "lijst") window.scrollTo({ top: 0, behavior: "smooth" }); };
if (location.hash === "#verzoeken") setView("req");
if (location.hash === "#wij") setView("wij");

/* ---------- swipe between months ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function shiftMonth(dir) {
  cur = new Date(cur.getFullYear(), cur.getMonth() + dir, 1);
  renderCal();
  if (reduceMotion) return;
  const g = $("grid");
  g.classList.remove("slide-l", "slide-r"); void g.offsetWidth;
  g.classList.add(dir > 0 ? "slide-l" : "slide-r");
}
/* ---------- overzichten: maand, week of lijst. De keuze wordt per toestel onthouden. ---------- */
let calMode = ["maand", "week", "lijst"].includes(ls.get("ok-calmode")) ? ls.get("ok-calmode") : "maand";
let agendaOpen = null, listDays = 45;
document.querySelectorAll("#calModes .cm").forEach((b) => { b.onclick = () => { calMode = b.dataset.m; ls.set("ok-calmode", calMode); agendaOpen = null; listDays = 45; renderCal(); }; });
const weekStart = (k) => { const d = parse(k); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); };
function isoWeek(k) { const d = parse(k); d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7)); const y = new Date(d.getFullYear(), 0, 4); return 1 + Math.round(((d - y) / 86400000 - 3 + ((y.getDay() + 6) % 7)) / 7); }
function shiftView(dir) {
  if (calMode === "week") { sel = addDays(sel, 7 * dir); const d = parse(sel); cur = new Date(d.getFullYear(), d.getMonth(), 1); agendaOpen = null; renderCal(); return; }
  shiftMonth(dir);
}
$("prevBtn").onclick = () => shiftView(-1);
$("nextBtn").onclick = () => shiftView(1);
(() => {
  const area = document.querySelector(".cal");
  let x0 = 0, y0 = 0, t0 = 0, tracking = false;
  area.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) { tracking = false; return; }
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); tracking = true;
  }, { passive: true });
  area.addEventListener("touchend", (e) => {
    if (!tracking) return; tracking = false;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - t0 < 800) shiftMonth(dx < 0 ? 1 : -1);
  }, { passive: true });
})();

/* ---------- rendering ---------- */
const approved = () => events.filter((e) => e.status === "approved");
const changeForMe = () => events.filter((e) => e.change && e.change_by !== me);
function render() { if (!me) return; renderColors(); renderFamily(); renderCal(); renderReq(); renderWij(); renderTips(); renderAdmin(); renderBadge(); renderGcal(); }
/* herhaalafspraken: losse afspraken met dezelfde reeks; bij Verzoeken telt een reeks als één voorstel */
function seriesHeads(list) { const seen = new Set(); return list.filter((e) => { if (!e.series_id) return true; if (seen.has(e.series_id)) return false; seen.add(e.series_id); return true; }); }
const seriesCount = (list, e) => (e.series_id ? list.filter((x) => x.series_id === e.series_id).length : 1);
function shiftDate(k, mode, i) {
  if (!i) return k;
  if (mode !== "m1") return addDays(k, (mode === "w2" ? 14 : 7) * i);
  const d = parse(k); const t = new Date(d.getFullYear(), d.getMonth() + i, 1);
  t.setDate(Math.min(d.getDate(), new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate()));
  return ymd(t);
}
function renderBadge() {
  const n = seriesHeads(events.filter((e) => e.status === "pending" && e.created_by !== me)).length + changeForMe().length;
  $("badge").hidden = !n; $("badge").textContent = n;
  document.title = (n ? "(" + n + ") " : "") + "Okiduo";
  try { if (navigator.setAppBadge) n ? navigator.setAppBadge(n) : navigator.clearAppBadge(); } catch {}
}
function renderCal() {
  renderCalSync();
  $("monthTitle").textContent = fMonth.format(cur);
  const byDay = {}; [...approved(), ...readOnly()].forEach((e) => daysOf(e).forEach((k) => { (byDay[k] = byDay[k] || []).push(e); }));
  document.querySelectorAll("#calModes .cm").forEach((b) => b.setAttribute("aria-selected", b.dataset.m === calMode));
  const month = calMode === "maand";
  document.querySelector(".cal").hidden = !month; $("agendaBox").hidden = month;
  $("prevBtn").hidden = $("nextBtn").hidden = calMode === "lijst";
  if (!month) {
    const det = $("dayDetail");
    $("monthTitle").classList.add("plain");
    if (calMode === "week") $("monthTitle").textContent = T("Week ") + isoWeek(weekStart(sel));
    else $("monthTitle").textContent = T("Wat komt eraan");
    renderAgenda(byDay);
    // de details van een dag klappen open onder die dag
    const anchor = agendaOpen && $("agendaBox").querySelector('[data-k="' + agendaOpen + '"]');
    if (anchor) { anchor.after(det); det.hidden = false; renderDay(byDay[sel] || []); }
    else { $("agendaBox").after(det); det.hidden = true; }
    return;
  }
  $("monthTitle").classList.remove("plain");
  { const det = $("dayDetail"); det.hidden = false; $("agendaBox").after(det); }
  const g = $("grid"); g.textContent = "";
  const off = (cur.getDay() + 6) % 7; const start = new Date(cur.getFullYear(), cur.getMonth(), 1 - off);
  const today = ymd(new Date());
  for (let i = 0; i < 42; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i); const k = ymd(d);
    const c = el("button", "cell"); c.type = "button"; c.dataset.k = k;
    if (d.getMonth() !== cur.getMonth()) c.classList.add("out");
    if (k === today) c.classList.add("today"); if (k === sel) c.classList.add("sel");
    c.appendChild(el("span", "n", d.getDate()));
    const hol = holidays(d.getFullYear())[k];
    const sds = specialOn(k);
    const miles = milestonesOn(k);
    // in het vakje alleen icoontjes en bolletjes; de namen staan in de lijst onder de maand
    const marks = [];
    sds.forEach((x) => marks.push(el("span", "ic", x.emoji)));
    miles.forEach(() => marks.push(el("span", "ic", "🎉")));
    if (hol) { const hi = el("span", "ic", hol.icon || "★"); hi.title = hol.full; marks.push(hi); }
    if (sds.length || miles.length) c.classList.add("special");
    const list = (byDay[k] || []).slice().sort(sortEv);
    c.setAttribute("aria-label", fDay.format(d) + sds.map((x) => ", " + sdLabel(x, k)).join("") + (hol ? ", " + hol.full : "") + (list.length ? ", " + list.length + T(" afspraken") : ""));
    list.forEach((e) => whoDots(e).forEach((d) => marks.push(d)));
    if (marks.length) {
      const row = el("span", "dots");
      marks.slice(0, marks.length > 3 ? 2 : 3).forEach((m) => row.appendChild(m));
      if (marks.length > 3) row.appendChild(el("span", "more", "+"));
      c.appendChild(row);
    }
    c.onclick = () => { sel = k; if (d.getMonth() !== cur.getMonth()) cur = new Date(d.getFullYear(), d.getMonth(), 1); confirmDel = null; renderCal(); };
    g.appendChild(c);
  }
  renderDay(byDay[sel] || []);
}
function agendaItems(k, byDay) {
  const out = [];
  const hol = holidays(Number(k.slice(0, 4)))[k];
  specialOn(k).forEach((x) => out.push({ icon: x.emoji, t: sdLabel(x, k), time: "", cls: "a-sd" }));
  milestonesOn(k).forEach((m) => out.push({ icon: "🎉", t: mileLabel(m), time: "", cls: "a-sd" }));
  if (hol) out.push({ icon: hol.icon || "★", t: hol.full, time: "", cls: "a-hol" });
  TASKS.filter((t) => !t.done_at && t.due === k).forEach((t) => out.push({ icon: t.on_day ? "🔔" : "☑️", t: t.title, time: t.on_day ? T("herinnering") : T("taakje"), cls: "a-sd" }));
  (byDay[k] || []).slice().sort((a, b) => (spans(b) - spans(a)) || sortEv(a, b)).forEach((e) => out.push({ e, icon: e.emoji || "💛", t: e.title, time: spans(e) ? (e.date === k ? T("begint") : T("loopt door")) : e.all_day ? T("hele dag") : (e.start_time || "") + (e.end_time ? "–" + e.end_time : ""), cls: e.ext ? "a-ext" : "" }));
  return out;
}
function agendaDay(k, byDay, showEmpty) {
  const items = agendaItems(k, byDay);
  if (!items.length && !showEmpty) return null;
  const today = ymd(new Date()), d = parse(k);
  const row = el("button", "aday" + (k === today ? " today" : "") + (k === agendaOpen ? " open" : "") + (items.length ? "" : " none")); row.type = "button"; row.dataset.k = k;
  const lab = el("div", "adate"); lab.appendChild(el("span", "dw", new Intl.DateTimeFormat(LOCALE, { weekday: "short" }).format(d))); lab.appendChild(el("span", "dn", String(d.getDate()))); row.appendChild(lab);
  const col = el("div", "aitems");
  if (!items.length) col.appendChild(el("div", "aempty", T("Niks gepland")));
  items.forEach((x) => {
    const it = el("div", "aitem " + x.cls);
    if (x.e) { const dots = el("span", "adots"); whoDots(x.e).forEach((dd) => dots.appendChild(dd)); it.appendChild(dots); }
    it.appendChild(el("span", "aic", x.icon));
    const tx = el("span", "atx"); tx.appendChild(el("span", "at", x.t)); if (x.time) tx.appendChild(el("span", "atime", x.time)); it.appendChild(tx);
    col.appendChild(it);
  });
  row.appendChild(col);
  row.onclick = () => { sel = k; agendaOpen = agendaOpen === k ? null : k; confirmDel = null; renderCal(); };
  return row;
}
function renderAgenda(byDay) {
  const A = $("agendaBox"); A.textContent = "";
  if (!loaded) { A.appendChild(el("div", "empty", T("De agenda wordt geladen…"))); return; }
  if (calMode === "week") {
    const w0 = weekStart(sel);
    A.appendChild(el("div", "amonth", fDM.format(parse(w0)) + " – " + fDM.format(parse(addDays(w0, 6)))));
    for (let i = 0; i < 7; i++) A.appendChild(agendaDay(addDays(w0, i), byDay, true));
    return;
  }
  // lijst: vanaf vandaag, alleen dagen waarop iets is; per maand een kopje
  const today = ymd(new Date()); let lastMonth = "", n = 0;
  for (let i = 0; i < listDays; i++) {
    const k = addDays(today, i); const r = agendaDay(k, byDay, i === 0);
    if (!r) continue;
    const m = k.slice(0, 7);
    if (m !== lastMonth) { A.appendChild(el("div", "amonth", fMonth.format(parse(k)))); lastMonth = m; }
    A.appendChild(r); n++;
  }
  if (n <= 1 && !agendaItems(today, byDay).length) A.appendChild(el("div", "empty", T("De komende weken staat er nog niks. Tik op + om iets toe te voegen.")));
  if (listDays < 400) { const more = el("button", "btn small foldadd amore", T("Verder kijken")); more.type = "button"; more.onclick = () => { listDays += 60; renderCal(); }; A.appendChild(more); }
}
function card(e) {
  const c = el("div", "ev w-" + (e.who || "samen"));
  c.appendChild(el("div", "emo", e.emoji || "💛"));
  const b = el("div", "body");
  b.appendChild(el("div", "t", e.title));
  const m = el("div", "meta", timeText(e)); m.appendChild(el("span", "chip c-" + (e.who || "samen"), WHO_LABEL[e.who] || WHO_LABEL.samen)); plusOf(e).forEach((x) => m.appendChild(el("span", "chip c-" + x, WHO_LABEL[x]))); if (e.series_id) m.appendChild(el("span", "lock", "🔁")); if (e.private) { const lk = el("span", "lock", "🔒"); lk.title = T("Alleen jij ziet dit."); m.appendChild(lk); } b.appendChild(m);
  if (e.place) { const a = el("a", "place", "📍 " + e.place); a.href = placeHref(e.place); if (!isAndroid) { a.target = "_blank"; a.rel = "noopener"; } a.title = T("Navigeer hierheen"); a.onclick = (ev) => { if (isIOS) { ev.preventDefault(); placeChoose(e.place); } }; b.appendChild(a); }
  if (e.note) b.appendChild(el("div", "txt", e.note));
  c.appendChild(b); return c;
}
const canEdit = (e) => e.status !== "declined" && !e.change && (SOLO || (e.created_by === me && (e.status === "approved" || e.status === "pending")) || (e.status === "approved" && (e.who === "samen" || e.who === me)) || /^m/.test(e.who));
// een afspraak van de ander alleen kan alleen diegene zelf verwijderen (je eigen voorstel mag je wel intrekken)
const canDelete = (e) => SOLO || e.who === "samen" || e.who === me || !/^p[12]$/.test(e.who) || (e.created_by === me && e.status !== "approved");
// de ander krijgt een seintje als iets van jullie samen of van het gezin verdwijnt; moet voor het wissen, daarna bestaat de afspraak niet meer
async function tellGone(e) {
  if (SOLO || !e || e.status !== "approved" || e.private || !(e.who === "samen" || /^m/.test(e.who))) return;
  try { await Promise.race([sb.functions.invoke("okiduo-gone", { body: { event_id: e.id } }), new Promise((r) => setTimeout(r, 4000))]); } catch {}
}
function renderDay(list) {
  const d = parse(sel); const t = ymd(new Date());
  $("dayTitle").textContent = sel === t ? T("Vandaag, ") + fDay.format(d).replace(/^\S+ /, "") : fDay.format(d);
  const hol = holidays(d.getFullYear())[sel]; $("dayHol").hidden = !hol; $("dayHol").textContent = hol ? hol.full : "";
  list = list.slice().sort((a, b) => (spans(b) - spans(a)) || sortEv(a, b));
  $("dayCount").textContent = list.length ? (list.length === 1 ? T("1 afspraak") : list.length + T(" afspraken")) : "";
  const L = $("dayList"); L.textContent = "";
  if (!loaded) { L.appendChild(el("div", "empty", T("De agenda wordt geladen…"))); return; }
  milestonesOn(sel).forEach((m) => {
    const c = el("button", "ev w-sd"); c.type = "button"; c.onclick = () => openDay(m.x);
    c.appendChild(el("div", "emo", "🎉"));
    const b = el("div", "body"); b.appendChild(el("div", "t", mileLabel(m)));
    b.appendChild(el("div", "meta", T("Mijlpaal"))); c.appendChild(b);
    L.appendChild(c);
  });
  specialOn(sel).forEach((x) => {
    const c = el("button", "ev w-sd"); c.type = "button"; c.onclick = () => openDay(x);
    c.appendChild(el("div", "emo", x.emoji));
    const b = el("div", "body"); b.appendChild(el("div", "t", sdLabel(x, sel)));
    b.appendChild(el("div", "meta", T("Onze dag · elk jaar sinds ") + x.date.slice(0, 4))); c.appendChild(b);
    L.appendChild(c);
  });
  const meal = mealFor(sel);
  if (meal) {
    const c = el("button", "ev w-sd mealcard"); c.type = "button"; c.onclick = () => openMeal(sel);
    c.appendChild(el("div", "emo", "🍽️"));
    const b = el("div", "body"); b.appendChild(el("div", "t", meal.title));
    b.appendChild(el("div", "meta", T("Avondeten") + (meal.fixed ? " · " + T("elke week") : ""))); c.appendChild(b);
    L.appendChild(c);
  }
  const dayTasks = TASKS.filter((t) => !t.done_at && t.due === sel);
  dayTasks.forEach((t) => {
    // het rondje vinkt af; tik op de tekst om het taakje aan te passen
    const c = el("div", "ev w-sd daytask");
    const k = el("button", "daychk"); k.type = "button"; k.setAttribute("aria-label", T("Afvinken") + ": " + t.title);
    k.onclick = async () => { k.disabled = true; k.classList.add("on"); await taskDone(t, true); if (k.isConnected) { k.disabled = false; k.classList.remove("on"); } };
    c.appendChild(k);
    const b = el("button", "body daybody"); b.type = "button";
    b.onclick = () => { openTask(t); setTimeout(() => $("tasksBox").scrollIntoView({ block: "center", behavior: "smooth" }), 60); };
    b.appendChild(el("div", "t", t.title));
    b.appendChild(el("div", "meta", (t.on_day ? "🔔 " + T("Herinnering · taakje") : T("Taakje")) + (stepCount(t) ? " · " + stepCount(t) : ""))); c.appendChild(b);
    { const se = stepsEl(t); if (se) c.appendChild(se); }
    L.appendChild(c);
  });
  if (!list.length) { if (!specialOn(sel).length && !milestonesOn(sel).length && !dayTasks.length && !meal) L.appendChild(el("div", "empty", T("Nog niks gepland. Tik op + om iets toe te voegen."))); return; }
  list.forEach((e) => {
    const c = card(e); const body = c.querySelector(".body");
    if (e.ext) {
      c.classList.add("extev"); body.querySelector(".meta").appendChild(el("span", "lock", e.shared ? T("van ") + (e.by || T("de ander")) : e.source === "ms" ? T("uit Outlook") : T("uit Google Agenda")));
      if (!e.shared && e.slot === me && e.ext_id) {
        const hb = el("div", "evbtns"); const h = el("button", "mini", T("Niet tonen")); h.type = "button";
        h.onclick = () => { extHide(e, true); toast(T("Verborgen in Okiduo"), T("In je eigen agenda verandert niets."), [["nope", T("Terugzetten"), () => extHide(e, false)]], 6000); };
        hb.appendChild(h); c.appendChild(hb);
      }
      L.appendChild(c); return;
    }
    if (spans(e)) {
      const all = daysOf(e); const idx = all.indexOf(sel) + 1;
      body.querySelector(".meta").insertBefore(document.createTextNode(T("Dag ") + idx + T(" van ") + all.length + " · "), body.querySelector(".meta").firstChild);
    }
    if (e.change) {
      const p = el("div", "pendingchg", e.change_by === me ? T("✏️ Je wijziging wacht op ") + oName() : T("✏️ ") + nm(e.change_by) + T(" wil dit aanpassen"));
      if (e.change_by !== me) { p.classList.add("tap"); p.onclick = () => setView("req"); }
      body.appendChild(p);
    }
    const box = el("div", "evbtns");
    if (confirmDel === e.id) {
      const y = el("button", "mini danger", e.series_id ? T("Alleen deze") : T("Ja, weg")); y.type = "button"; y.onclick = () => remove(e.id);
      const n = el("button", "mini", T("Nee")); n.type = "button"; n.onclick = () => { confirmDel = null; renderCal(); };
      box.appendChild(y);
      if (e.series_id) { const all = el("button", "mini danger", T("Deze en volgende")); all.type = "button"; all.onclick = () => removeSeries(e, "from"); box.appendChild(all); }
      box.appendChild(n);
    } else {
      if (e.booked === false) {
        const tip = tips.find((t) => t.id === e.tip_id); const u = tip ? bookUrl(tip) : "";
        const bk = el("div", "pendingchg bookrow", T("Nog reserveren"));
        if (u) { const a = el("a", "mini", T("Reserveer")); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; bk.appendChild(a); }
        const ok = el("button", "mini", T("Is gereserveerd ✓")); ok.type = "button"; ok.onclick = () => setBooked(e.id, true); bk.appendChild(ok);
        body.appendChild(bk);
      } else if (e.booked === true) body.appendChild(el("div", "booked", T("✓ gereserveerd")));
      const inv = INVITES[e.id];
      if (inv) {
        const yes = inv.replies.filter((r) => r.coming).map((r) => r.name), no = inv.replies.filter((r) => !r.coming).map((r) => r.name);
        const row = el("div", "invrow");
        const who = inv.mine ? T("Jij hebt") : (inv.by || T("Je partner")) + T(" heeft");
        row.appendChild(el("div", "invhead", "📨 " + who + T(" een uitnodigingslink gedeeld") + (inv.replies.length ? "" : T(" · nog geen antwoord"))));
        if (yes.length) row.appendChild(el("div", "invyes", "✓ " + yes.join(", ")));
        if (no.length) row.appendChild(el("div", "invno", "✗ " + no.join(", ")));
        const rb = el("div", "evbtns");
        if (inviteAsk === e.id) {
          rb.appendChild(el("span", "invq", T("Link laten vervallen?")));
          const y = el("button", "mini danger", T("Ja, trek in")); y.type = "button"; y.onclick = () => inviteStop(e); rb.appendChild(y);
          const n = el("button", "mini", T("Nee")); n.type = "button"; n.onclick = () => { inviteAsk = null; renderCal(); }; rb.appendChild(n);
        } else {
          const again = el("button", "mini", T("Deel de link")); again.type = "button"; again.onclick = () => inviteShare(e); rb.appendChild(again);
          const stop = el("button", "mini", T("Trek in")); stop.type = "button"; stop.onclick = () => { inviteAsk = e.id; renderCal(); }; rb.appendChild(stop);
        }
        row.appendChild(rb); body.appendChild(row);
      }
      if (canEdit(e)) { const ed = el("button", "mini", T("Aanpassen")); ed.type = "button"; ed.onclick = () => openEdit(e); box.appendChild(ed); }
      if (!inv && canInvite(e)) { const iv = el("button", "mini", T("Nodig iemand uit")); iv.type = "button"; iv.onclick = () => inviteShare(e); box.appendChild(iv); }
      if (canDelete(e)) { const x = el("button", "mini", T("Verwijder")); x.type = "button"; x.onclick = () => { confirmDel = e.id; renderCal(); }; box.appendChild(x); }
    }
    c.appendChild(box); L.appendChild(c);
  });
}
function renderReq() {
  const V = $("viewReq"); V.textContent = "";
  const other = oName();
  const allForMe = events.filter((e) => e.status === "pending" && e.created_by !== me).sort(sortEv);
  const forMe = seriesHeads(allForMe);
  const chgForMe = changeForMe().sort(sortEv);
  const allMine = events.filter((e) => e.status === "pending" && e.created_by === me).sort(sortEv);
  const mine = seriesHeads(allMine);
  const lbl = (list, e) => { const n = seriesCount(list, e); return T("Nieuw voorstel") + (n > 1 ? " · 🔁 " + n + T(" keer") : ""); };
  const chgMine = events.filter((e) => e.change && e.change_by === me).sort(sortEv);
  const decl = events.filter((e) => e.status === "declined" && e.created_by === me).sort(sortEv);
  const btn = (cls, txt, fn) => { const b = el("button", "btn " + cls, txt); b.type = "button"; b.onclick = fn; return b; };
  const item = (L, e, actions, label) => {
    const shown = e.change ? { ...e, ...e.change } : e;
    const c = card(shown); const body = c.querySelector(".body");
    body.querySelector(".meta").firstChild.textContent = whenText(shown);
    if (label) body.insertBefore(el("div", "reqlabel", label), body.firstChild);
    if (e.change) body.appendChild(el("div", "was", T("Was: ") + e.title + " · " + whenText(e) + (e.who !== shown.who ? " · " + WHO_LABEL[e.who] : "")));
    const a = el("div", "actions"); actions(e).forEach((x) => a.appendChild(x)); body.appendChild(a);
    L.appendChild(c);
  };
  const section = (title, rows, emptyText) => {
    V.appendChild(el("h4", null, title));
    const L = el("div", "list");
    if (!rows.length && emptyText) L.appendChild(el("div", "empty", emptyText));
    rows.forEach(([e, actions, label]) => item(L, e, actions, label));
    V.appendChild(L);
  };
  section(T("Wacht op jou"), [
    ...forMe.map((e) => [e, (x) => [btn("yes", T("Goedkeuren"), () => decide(x.id, "approved")), btn("nope", T("Afwijzen"), () => decide(x.id, "declined"))], lbl(allForMe, e)]),
    ...chgForMe.map((e) => [e, (x) => [btn("yes", T("Goedkeuren"), () => resolveChange(x.id, true)), btn("nope", T("Afwijzen"), () => resolveChange(x.id, false))], T("Wijziging")]),
  ], T("Niks te keuren. Lekker rustig."));
  section(T("Wacht op ") + other, [
    ...mine.map((e) => [e, (x) => [btn("primary", T("Aanpassen"), () => openEdit(x)), btn("nope", T("Intrekken"), () => (x.series_id ? removeSeries(x, "status") : remove(x.id)))], lbl(allMine, e)]),
    ...chgMine.map((e) => [e, (x) => [btn("nope", T("Wijziging intrekken"), () => resolveChange(x.id, false))], T("Wijziging")]),
  ], T("Je hebt niks openstaan."));
  if (decl.length) section(T("Afgewezen door ") + other, decl.map((e) => [e, (x) => [btn("primary", T("Opnieuw voorstellen"), () => openAdd(x)), btn("nope", T("Weghalen"), () => remove(x.id))]]), "");
}

/* ---------- in-app popups ---------- */
function toast(title, sub, actions, ms) {
  const t = el("div", "toast"); const cap = (x) => (x ? x.charAt(0).toUpperCase() + x.slice(1) : x);
  t.appendChild(el("div", "tt", cap(title))); if (sub) t.appendChild(el("div", "ts", cap(sub)));
  if (actions && actions.length) { const a = el("div", "actions"); actions.forEach(([cls, txt, fn]) => { const b = el("button", "btn " + cls, txt); b.type = "button"; b.onclick = () => { fn(); t.remove(); }; a.appendChild(b); }); t.appendChild(a); }
  else t.onclick = () => t.remove();
  $("toasts").appendChild(t);
  setTimeout(() => t.remove(), ms || (actions ? 12000 : 4500));
}
function goTo(e) { sel = e.date; const d = parse(e.date); cur = new Date(d.getFullYear(), d.getMonth(), 1); setView("cal"); }
const seenVal = (e) => e.status + (e.change ? "|c:" + e.change_by : "");
function processNotices() {
  if (!me || !loaded) return;
  const key = "ok-seen-" + uid; const raw = ls.get(key); let seen = {}; try { seen = JSON.parse(raw || "{}"); } catch {}
  const other = oName();
  const newReq = [], decided = [], added = [], chgReq = [], chgDone = [];
  events.forEach((e) => {
    const prev = seen[e.id]; const base = prev === undefined ? undefined : prev.split("|")[0];
    if (prev === undefined && e.status === "pending" && e.created_by !== me) newReq.push(e);
    if (prev === undefined && raw && e.status === "approved" && e.created_by !== me && !e.decided_by) added.push(e);
    if (base === "pending" && e.created_by === me && (e.status === "approved" || e.status === "declined")) decided.push(e);
    if (raw && e.change && e.change_by !== me && !(prev || "").includes("|c:")) chgReq.push(e);
    if (prev && prev.includes("|c:" + me) && !e.change) chgDone.push(e);
  });
  const next = {}; events.forEach((e) => (next[e.id] = seenVal(e))); ls.set(key, JSON.stringify(next));
  const line = (e) => (e.emoji || "") + " " + e.title + " · " + whenText(e);
  if (newReq.length > 2) toast(other + T(" heeft ") + newReq.length + T(" nieuwe voorstellen"), T("Bekijk ze en keur goed of af."), [["primary", T("Bekijken"), () => setView("req")]]);
  else newReq.forEach((e) => toast(other + T(" wil iets in de agenda zetten"), line(e), [["yes", T("Goedkeuren"), () => decide(e.id, "approved")], ["nope", T("Afwijzen"), () => decide(e.id, "declined")]]));
  if (added.length > 2) toast(other + T(" heeft ") + added.length + T(" dingen toegevoegd"), T("Kijk in de agenda."));
  else added.forEach((e) => toast(other + T(" heeft iets toegevoegd"), line(e) + T(" · voor ") + whoText(e), [["primary", T("Bekijken"), () => goTo(e)]]));
  decided.forEach((e) => { const ok = e.status === "approved"; const act = ok ? shareNudge() : null; toast(ok ? other + T(" zegt ja! 🎉") : other + T(" heeft afgewezen"), e.title + " · " + whenText(e), act, act ? 10000 : 6000); });
  chgReq.forEach((e) => toast(other + T(" wil iets aanpassen"), line({ ...e, ...e.change }), [["yes", T("Goedkeuren"), () => resolveChange(e.id, true)], ["nope", T("Bekijken"), () => setView("req")]]));
  chgDone.forEach((e) => {
    const ok = e.decided_by === oSlot() && e.decided_at && Date.now() - Date.parse(e.decided_at) < 15 * 60 * 1000;
    toast(ok ? other + T(" is akkoord met je wijziging 🎉") : other + T(" heeft je wijziging niet overgenomen"), e.title + " · " + whenText(e), null, 6000);
  });
}

/* ---------- writes ---------- */
function notify(event_id, kind, extra) { sb.functions.invoke("okiduo-notify", { body: { event_id, kind, ...(extra || {}) } }).catch(() => {}); }
async function decide(id, status) {
  const ev = events.find((e) => e.id === id);
  const q = sb.from("plans").update({ status });
  const { error } = await (ev && ev.series_id ? q.eq("series_id", ev.series_id).eq("status", "pending") : q.eq("id", id));
  if (error) return toast(T("Dat lukte niet"), errText(error, T("Controleer je internet en probeer het opnieuw.")));
  notify(id, "decided");
  toast(status === "approved" ? T("Staat in de agenda") : T("Afgewezen"), oName() + T(" krijgt een seintje."));
  if (status === "approved") petReact("blij", T("Jaaa, een date!")); else petReact("sip", T("Oh… volgende keer dan."));
  loadEvents();
}
async function resolveChange(id, accept) {
  const { data, error } = await sb.rpc("resolve_plan_change", { p_id: id, p_accept: accept });
  if (error) return toast(T("Dat lukte niet"), errText(error, T("Controleer je internet en probeer het opnieuw.")));
  if (data === "accepted" || data === "declined") notify(id, "change_resolved", { result: data });
  toast(data === "accepted" ? T("Wijziging staat erin") : data === "withdrawn" ? T("Wijziging ingetrokken") : T("Wijziging afgewezen"), data === "withdrawn" ? "" : oName() + T(" krijgt een seintje."));
  loadEvents();
}
async function removeSeries(e, mode) {
  confirmDel = null;
  if (mode !== "status") await tellGone(e);
  let q = sb.from("plans").delete().eq("series_id", e.series_id);
  q = mode === "status" ? q.eq("status", e.status) : q.gte("date", e.date);
  const { error } = await q;
  if (error) return toast(T("Verwijderen lukte niet"), T("Controleer je internet en probeer het opnieuw."));
  loadEvents();
}
async function remove(id) {
  confirmDel = null;
  await tellGone(events.find((x) => x.id === id));
  const { error } = await sb.from("plans").delete().eq("id", id);
  if (error) return toast(T("Verwijderen lukte niet"), T("Controleer je internet en probeer het opnieuw."));
  loadEvents();
}

/* ---------- add / edit sheet ---------- */
const emoBox = $("fEmo");
// plaatjes: bovenaan wat jullie het vaakst gebruiken, de rest onder "Meer"
const EMOJI_MORE = ["❤️", "💕", "😍", "🥰", "💋", "🌹", "💐", "🎁", "💍", "👶",
  "🍕", "🍣", "🍔", "🌮", "🥗", "🍜", "🧀", "🍰", "🍦", "🍫", "🥐", "🍳", "🍺", "🍸", "🥂", "🫖",
  "🎭", "🎵", "🎤", "🎸", "🎨", "📚", "🎲", "🎮", "🧩", "🎳", "🎟️", "📸",
  "⚽", "🏋️", "🚴", "🏊", "🧘", "⛷️", "🎾", "🧗", "⛳", "💃", "🥾",
  "🏖️", "⛰️", "🌳", "🌅", "⛺", "🚗", "🚆", "🚲", "⛵", "🧳", "🗺️", "🏨", "🎡", "🎄", "🎃", "🎆",
  "💼", "💻", "📞", "🏫", "🎓", "📝", "💰", "🏦",
  "🩺", "🦷", "💊", "💇", "💅", "🛁", "😴",
  "🧹", "🧺", "🔧", "📦", "🛠️", "🪴", "🐶", "🐱", "👪", "👵", "👯", "🤝", "⭐", "❗", "🔔"];
// het plaatje dat bij de naam van de afspraak past: "eten en bios" geeft 🍝 en 🎬
const EMO_WORDS = [
  ["🍕", "pizza"], ["🍣", "sushi"], ["🍔", "burger hamburger friet snackbar mcdonalds"], ["🥐", "ontbijt ontbijten brunch brunchen breakfast"], ["🍰", "taart gebak high-tea hightea"], ["🍦", "ijs ijsje ijssalon"],
  ["🍝", "eten etentje diner dineren restaurant pasta lunch lunchen koken dinner uiteten bbq barbecue"],
  ["🎬", "bios bioscoop film filmavond filmpje movie cinema netflix serie"],
  ["☕", "koffie coffee thee koffiedrinken"], ["🍺", "bier biertje kroeg cafe café beer pub"], ["🍷", "wijn wijntje borrel borrelen borreltje wine drinks proeverij"], ["🍸", "cocktail cocktails"],
  ["🎂", "verjaardag jarig birthday verjaardagsfeest"], ["🎉", "feest feestje party feestavond"],
  ["🏖️", "strand beach"], ["⛺", "camping kamperen"], ["🏨", "hotel"], ["🧳", "weekendje citytrip stedentrip trip"], ["✈️", "vliegen vlucht vakantie flight holiday reis schiphol"],
  ["🏋️", "sportschool gym fitness crossfit"], ["⚽", "voetbal voetballen football soccer"], ["🎾", "tennis tennissen padel"], ["🏊", "zwemmen zwemles zwembad swim swimming"], ["🚴", "fietsen fietstocht wielrennen cycling"],
  ["🧘", "yoga pilates"], ["💃", "dansen dansles dance salsa"], ["🥾", "wandelen wandeling hike hiking"], ["⛷️", "ski skiën skien wintersport"], ["⛳", "golf golfen"], ["🧗", "klimmen boulderen"], ["🏃", "hardlopen rennen run sport sporten training"],
  ["🦷", "tandarts dentist mondhygiënist mondhygienist orthodontist"], ["🩺", "dokter huisarts arts ziekenhuis doctor hospital fysio fysiotherapeut"], ["💇", "kapper hairdresser"], ["💅", "nagels manicure schoonheidsspecialiste"], ["💊", "apotheek"],
  ["🛒", "boodschappen supermarkt groceries winkelen shoppen markt"],
  ["🧹", "schoonmaken schoonmaker schoonmaakster poetsen cleaning cleaner"], ["🧺", "wassen wasdag"], ["🔧", "monteur garage apk klussen loodgieter"], ["📦", "verhuizen verhuizing pakket"], ["🪴", "tuin tuinieren tuincentrum"],
  ["🐶", "hond uitlaten dierenarts puppy puppycursus vet"], ["🐱", "kat"],
  ["💻", "thuiswerken"], ["📞", "bellen call belafspraak"], ["💼", "werk werken vergadering meeting kantoor overleg sollicitatie"], ["🏫", "school ouderavond oudergesprek"], ["🎓", "diploma afstuderen diploma-uitreiking"], ["📝", "tentamen examen toets"],
  ["🎭", "theater toneel musical cabaret voorstelling"], ["🎵", "concert festival muziek"], ["🎨", "museum expositie schilderen"], ["📚", "bibliotheek boekenclub"], ["🎲", "spelletjes spelletjesavond bordspel"], ["🎮", "gamen"], ["🎳", "bowlen bowling"], ["🎡", "pretpark kermis efteling dierentuin"],
  ["👶", "oppas babysitter kraamvisite baby"], ["👵", "oma opa"], ["👪", "familie ouders schoonouders familiedag"],
  ["💍", "bruiloft trouwen trouwdag wedding"], ["🎄", "kerst kerstdiner kerstmis christmas"], ["🎆", "oudjaar oudjaarsavond nieuwjaar"], ["🎃", "halloween"], ["🎁", "cadeau cadeautje sinterklaas pakjesavond"],
  ["🛁", "sauna wellness spa"], ["🚗", "auto rijles"], ["🚆", "trein"], ["💛", "date datenight dateavond"],
].map(([e, w]) => [e, w.split(" ")]);
function emojiMatches(title) {
  const t = " " + String(title || "").toLowerCase().replace(/[^a-zà-ÿ0-9-]+/g, " ") + " ";
  const hits = [];
  for (const [e, words] of EMO_WORDS) {
    let at = -1;
    for (const w of words) { const i = t.indexOf(" " + w + " "); if (i >= 0 && (at < 0 || i < at)) at = i; }
    if (at >= 0 && !hits.some((h) => h[0] === e)) hits.push([e, at]);
  }
  return hits.sort((a, b) => a[1] - b[1]).map((h) => h[0]).slice(0, 4);
}
// tijdens het typen: het best passende plaatje kiezen en vooraan zetten, tot je er zelf een kiest
$("fTitle").addEventListener("input", () => {
  if (!form || form.emoPicked || form.editEv) return;
  const m = emojiMatches($("fTitle").value); form.emoHints = m;
  if (form.emoBase === undefined) form.emoBase = form.emoji;
  form.emoji = m.length ? m[0] : form.emoBase; // past er niets meer, dan terug naar het gewone plaatje
  renderEmo();
});
let emoOpen = false;
function renderEmo() {
  const count = {}; events.forEach((e) => { if (e.emoji) count[e.emoji] = (count[e.emoji] || 0) + 1; });
  const used = Object.keys(count).sort((a, b) => count[b] - count[a]);
  let top = [...new Set([...((form && form.emoHints) || []), ...used, ...EMOJI])].slice(0, 8);
  if (form.emoji && !top.includes(form.emoji)) top = [form.emoji, ...top.slice(0, 7)];
  const mk = (x) => { const b = el("button", null, x); b.type = "button"; b.setAttribute("aria-pressed", x === form.emoji); b.setAttribute("aria-label", T("Plaatje ") + x); b.onclick = () => { form.emoji = x; form.emoPicked = true; emoOpen = false; syncForm(); }; return b; };
  emoBox.textContent = "";
  top.forEach((x) => emoBox.appendChild(mk(x)));
  const t = el("button", "emomore", emoOpen ? T("Minder") : T("Meer…")); t.type = "button"; t.setAttribute("aria-expanded", emoOpen);
  t.onclick = () => { emoOpen = !emoOpen; renderEmo(); }; emoBox.appendChild(t);
  if (emoOpen) { const g = el("div", "emogrid"); [...new Set([...EMOJI, ...used, ...EMOJI_MORE])].filter((x) => !top.includes(x)).forEach((x) => g.appendChild(mk(x))); emoBox.appendChild(g); }
}
$("fWho").querySelectorAll("button").forEach((b) => (b.onclick = () => { form.who = b.dataset.v; syncForm(); }));
$("fPrivate").onchange = () => syncForm();
[2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 26, 52].forEach((n) => { const o = el("option", null, n + "×"); o.value = n; $("fRepCount").appendChild(o); });
$("fRepeat").onchange = () => { if (!$("fRepCount").dataset.set) { $("fRepCount").value = "8"; $("fRepCount").dataset.set = "1"; } syncForm(); };
$("fAllDay").onchange = syncForm;
/* ---------- eigen datumkiezer met puntjes, plus "wat staat er al" ---------- */
let dpField = null, dpMonth = null;
const fBtnDate = new Intl.DateTimeFormat(LOCALE, { weekday: "short", day: "numeric", month: "short" });
function busyByDay() {
  const skip = form.editEv ? form.editEv.id : null; const map = {};
  events.filter((e) => e.status !== "declined" && e.id !== skip).forEach((e) => daysOf(e).forEach((k) => { (map[k] = map[k] || []).push(e); }));
  return map;
}
function closeDatePicker() { dpField = null; $("dpick").hidden = true; }
function syncDates() {
  const d = $("fDate").value, e = $("fEndDate").value || d;
  $("bDate").textContent = d ? fBtnDate.format(parse(d)) : T("Kies");
  $("bEndDate").textContent = e ? fBtnDate.format(parse(e)) : T("Kies");
  $("bDate").setAttribute("aria-expanded", dpField === "fDate"); $("bEndDate").setAttribute("aria-expanded", dpField === "fEndDate");
  renderBusy();
}
function renderBusy() {
  renderTipWarn();
  const B = $("dayBusy"); const d = $("fDate").value; if (!d) { B.hidden = true; return; }
  let e = $("fEndDate").value || d; if (e < d) e = d;
  const map = busyByDay(); const rows = []; const seen = new Set();
  for (let k = d, i = 0; k <= e && i < 64; k = addDays(k, 1), i++) (map[k] || []).slice().sort(sortEv).forEach((ev) => { if (!seen.has(ev.id)) { seen.add(ev.id); rows.push(ev); } });
  B.textContent = ""; B.hidden = false; B.className = "busy" + (rows.length ? " has" : "");
  const multi = e > d;
  if (!rows.length) { B.appendChild(el("div", "busyh", multi ? T("✓ In deze periode staat nog niks in de agenda.") : T("✓ Op deze dag staat nog niks in de agenda."))); return; }
  B.appendChild(el("div", "busyh", multi ? T("In deze periode staat al:") : T("Op deze dag staat al:")));
  rows.forEach((ev) => {
    const r = el("div", "busyrow");
    { const dw = el("span", "dotcol"); whoDots(ev).forEach((d) => dw.appendChild(d)); r.appendChild(dw); }
    const t = el("span", "bt"); t.appendChild(el("b", null, (ev.emoji ? ev.emoji + " " : "") + ev.title));
    t.appendChild(el("small", null, (multi || spans(ev) ? whenText(ev) : timeText(ev)) + " · " + whoText(ev) + (ev.status === "pending" ? T(" · wacht op goedkeuring") : "")));
    r.appendChild(t); B.appendChild(r);
  });
}
function renderDatePicker() {
  if (!dpField) return;
  $("dpTitle").textContent = fMonth.format(dpMonth);
  const G = $("dpGrid"); G.textContent = "";
  const map = busyByDay(); const today = ymd(new Date());
  const d = $("fDate").value, e = $("fEndDate").value || d;
  const off = (dpMonth.getDay() + 6) % 7; const start = new Date(dpMonth.getFullYear(), dpMonth.getMonth(), 1 - off);
  for (let i = 0; i < 42; i++) {
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i); const k = ymd(day);
    const c = el("button", "dpcell"); c.type = "button";
    if (day.getMonth() !== dpMonth.getMonth()) c.classList.add("out");
    if (k === today) c.classList.add("today");
    if (k > d && k < e) c.classList.add("inrange");
    if (k === d || k === e) c.classList.add("sel");
    if (dpField === "fEndDate" && k < d) c.disabled = true;
    c.appendChild(el("span", "n", day.getDate()));
    const list = map[k] || [];
    const dots = el("span", "dots");
    list.slice(0, 3).forEach((ev) => whoDots(ev, ev.status === "pending" ? " pend" : "").forEach((d) => dots.appendChild(d)));
    c.appendChild(dots);
    c.setAttribute("aria-label", fDay.format(day) + (list.length ? ", " + (list.length === 1 ? T("1 afspraak") : list.length + T(" afspraken")) : T(", nog vrij")));
    c.onclick = () => setDate(dpField, k);
    G.appendChild(c);
  }
}
function setDate(field, k) {
  if (field === "fDate") {
    const oldD = $("fDate").value, oldE = $("fEndDate").value || oldD;
    const len = oldD && oldE > oldD ? daysBetween(oldD, oldE) : 0;
    $("fDate").value = k; $("fEndDate").value = len ? addDays(k, len) : k;
  } else $("fEndDate").value = k < $("fDate").value ? $("fDate").value : k;
  closeDatePicker(); syncForm();
}
function openDatePicker(field) {
  if (dpField === field) { closeDatePicker(); syncDates(); return; }
  closePicker();
  dpField = field; const v = $(field).value || $("fDate").value || ymd(new Date()); const p = parse(v);
  dpMonth = new Date(p.getFullYear(), p.getMonth(), 1);
  $("dpick").hidden = false; renderDatePicker(); syncDates();
  setTimeout(() => { try { $("dpick").scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch {} }, 30);
}
$("bDate").onclick = () => openDatePicker("fDate");
$("bEndDate").onclick = () => openDatePicker("fEndDate");
$("dpPrev").onclick = () => { dpMonth = new Date(dpMonth.getFullYear(), dpMonth.getMonth() - 1, 1); renderDatePicker(); };
$("dpNext").onclick = () => { dpMonth = new Date(dpMonth.getFullYear(), dpMonth.getMonth() + 1, 1); renderDatePicker(); };
const needsOk = (who) => !SOLO && (who === "samen" || (/^p[12]$/.test(who || "") && who !== me));
const editNeedsApproval = () => !SOLO && form.editEv && form.editEv.status === "approved" && (needsOk(form.editEv.who) || needsOk(form.who));
function syncForm() {
  $("fWho").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === form.who));
  // erbij: de gezinsleden die niet zelf de hoofdkeuze zijn
  form.plus = (form.plus || []).filter((x) => x !== form.who && FAMILY.some((m) => m.slot === x));
  const others = FAMILY.filter((m) => m.slot !== form.who), PW = $("fPlus");
  $("plusRow").hidden = !others.length; PW.textContent = "";
  others.forEach((m) => { const b = el("button", "o-" + m.slot, WHO_LABEL[m.slot]); b.type = "button"; b.setAttribute("aria-pressed", form.plus.includes(m.slot)); b.onclick = () => { form.plus = form.plus.includes(m.slot) ? form.plus.filter((x) => x !== m.slot) : form.plus.concat(m.slot); syncForm(); }; PW.appendChild(b); });
  // verbergen voor de ander kan alleen bij iets van jezelf
  $("repRow").hidden = !!form.editEv || !!form.tipId; if ($("repRow").hidden) $("fRepeat").value = "";
  $("repCountWrap").hidden = !$("fRepeat").value;
  $("privRow").hidden = form.who !== me || SOLO; if ($("privRow").hidden) $("fPrivate").checked = false;
  const priv = $("fPrivate").checked;
  renderEmo();
  $("timeRow").hidden = $("fAllDay").checked;
  // hele dag: alleen 'zoals ingesteld' of 'geen'; de minuten gelden voor afspraken met een tijd
  $("fRemind").querySelectorAll("option").forEach((o) => { o.hidden = o.disabled = $("fAllDay").checked && Number(o.value) > 0; });
  if ($("fAllDay").checked && Number($("fRemind").value) > 0) $("fRemind").value = "";
  { const ev = form.editEv; $("seriesRow").hidden = !(ev && ev.series_id && !(ev.status === "approved" && (needsOk(ev.who) || needsOk(form.who)))); if ($("seriesRow").hidden) $("fSeriesAll").checked = false; }
  if ($("fAllDay").checked) closePicker();
  syncTimes();
  syncDates();
  const multi = $("fEndDate").value && $("fEndDate").value > $("fDate").value;
  $("lStart").textContent = multi ? T("Begint om (eerste dag)") : T("Van");
  $("lEnd").textContent = multi ? T("Eindigt om (laatste dag)") : T("Tot");
  if (form.editEv) {
    $("addH").textContent = T("Afspraak aanpassen");
    const needs = editNeedsApproval();
    $("addHint").textContent = needs ? T("Dit is iets voor jullie samen. De wijziging gaat eerst naar ") + oName() + T(". Tot dan blijft het zoals het was.") : "";
    $("addHint").hidden = !needs;
    $("sendBtn").textContent = needs ? T("Wijziging voorstellen") : T("Opslaan");
    renderPollRow();
    return;
  }
  $("addH").textContent = T("Nieuwe afspraak"); $("addHint").hidden = false;
  const needs = needsOk(form.who);
  $("addHint").textContent = SOLO ? T("Komt meteen in je agenda.") : needs ? (form.who === "samen" ? T("Iets voor jullie samen: komt in de agenda zodra ") : T("Iets voor ") + oName() + T(": komt in de agenda zodra ")) + oName() + T(" hem goedkeurt.") : priv ? T("Alleen jij ziet dit. ") + oName() + T(" ziet het niet en krijgt geen melding.") : (/^m/.test(form.who) || (form.plus || []).length ? T("Voor ") : T("Alleen voor ")) + whoText(form) + T(": komt meteen in de agenda.");
  $("sendBtn").textContent = form.pollOpts && form.pollOpts.length ? T("Maak datumprikker") : needs ? T("Voorstellen") : T("Toevoegen");
  renderPollRow();
}
function fillForm(from) {
  emoOpen = false;
  $("addForm").reset(); $("formErr").hidden = true;
  $("fDate").value = from ? from.date : sel;
  $("fEndDate").value = from && from.end_date ? from.end_date : $("fDate").value;
  if (from) { $("fTitle").value = from.title; $("fNote").value = from.note || ""; $("fAllDay").checked = !!from.all_day; $("fPrivate").checked = !!from.private; $("fPlace").value = from.place || ""; $("fRemind").value = from.remind == null ? "" : String(from.remind); }
  $("fSeriesAll").checked = false;
  $("fStart").value = from && from.start_time ? from.start_time : "19:00";
  $("fEnd").value = from ? from.end_time || "" : "21:00";
  closePicker(); closeDatePicker();
}
function openAdd(from) {
  fillForm(from);
  form = { who: from && !(SOLO && !FAMILY.length) ? (SOLO && /^p/.test(from.who) ? me : from.who) : SOLO ? me : "samen", plus: from ? plusOf(from) : [], emoji: from ? from.emoji : EMOJI[0], reofferId: from ? from.id : null, editEv: null, emoPicked: !!from };
  $("chatOpen").hidden = true;
  if (!SOLO && !NAME[oSlot()] && (form.who === "samen" || form.who === oSlot())) form.who = me; // partner doet nog niet mee: het is voor jou
  syncForm(); $("addScrim").hidden = false; setTimeout(() => { try { $("fTitle").focus(); } catch {} }, 60);
  petReact("nieuwsgierig", "", 4000);
}
function openEdit(e) {
  confirmDel = null; $("chatOpen").hidden = true;
  fillForm(e);
  form = { who: e.who, plus: plusOf(e), emoji: e.emoji || EMOJI[0], reofferId: null, editEv: e };
  syncForm(); $("addScrim").hidden = false;
}
// toetsenbord: ruimte vrijhouden als het over de pagina heen schuift, en inklappen zodra je een knop in het formulier aantikt
if (window.visualViewport) {
  const kb = () => document.documentElement.style.setProperty("--kb", Math.max(0, Math.round(window.innerHeight - visualViewport.height - visualViewport.offsetTop)) + "px");
  visualViewport.addEventListener("resize", kb); visualViewport.addEventListener("scroll", kb);
}
$("addForm").addEventListener("click", (e) => {
  const a = document.activeElement;
  if (e.target.closest("button") && a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && a.type !== "checkbox") a.blur();
});
/* ---------- plannen in een gesprekje met Bumpy (via een AI). Niets komt in de agenda zonder jouw ja. ---------- */
let chatMsgs = [], chatBusy = false;
const chatPetSvg = () => { try { return petSvg({ stage: "kind", mood: "blij", color: petStyle.kleur, acc: petStyle.acc }); } catch { return ""; } };
function chatAdd(role, text, extra) {
  const L = $("chatLog");
  const b = el("div", "cmsg " + (role === "user" ? "cu" : "cb"));
  b.appendChild(el("div", "cbub", text));
  if (extra) b.appendChild(extra);
  L.appendChild(b); L.scrollTop = L.scrollHeight;
  return b;
}
function chatIntro() {
  const L = $("chatLog"); L.textContent = ""; chatMsgs = [];
  const other = SOLO ? "" : NAME[oSlot()];
  chatAdd("bot", SOLO ? T("Hoi! Zeg maar wat je wilt: een afspraak, taakje, boodschappen of verjaardag.") : T("Hoi! Zeg maar wat je wilt: een afspraak, taakje, boodschappen of verjaardag. Bijvoorbeeld: zaterdag uit eten met ") + other + ".");
  let seen = false; try { seen = !!localStorage.getItem("ok-chat-ok"); } catch {}
  if (!seen) {
    const n = el("div", "cnote");
    n.appendChild(el("p", null, T("Dit gesprekje loopt via een AI (Claude van Anthropic). Wat je typt en wanneer je al iets hebt, wordt daarvoor naar Anthropic gestuurd. Okiduo bewaart het gesprek niet, en zonder jouw ja komt er niets in de agenda.")));
    const ok = el("button", "btn small", T("Prima")); ok.type = "button"; ok.onclick = () => { try { localStorage.setItem("ok-chat-ok", "1"); } catch {} n.remove(); if (talkWant) { talkWant = false; startTalk(true); } else $("chatText").focus(); };
    n.appendChild(ok); L.appendChild(n);
  }
}
function openChat(noFocus) {
  $("chatPet").innerHTML = chatPetSvg();
  if (!chatMsgs.length) chatIntro();
  $("chatScrim").hidden = false; if (!noFocus) setTimeout(() => { try { $("chatText").focus(); } catch {} }, 60);
  try { speechSynthesis.getVoices(); } catch {}
}
const closeChat = () => { $("chatScrim").hidden = true; talkMode = false; talkWant = false; try { stopListen(); speechSynthesis.cancel(); } catch {} };
function planCard(pl) {
  const c = el("div", "cplan");
  const when = fDay.format(parse(pl.date)) + (pl.end_date ? " – " + fDay.format(parse(pl.end_date)) : "") + " · " + (pl.all_day ? T("hele dag") : pl.start_time + (pl.end_time ? "–" + pl.end_time : ""));
  c.appendChild(el("div", "cpt", (pl.emoji || "💛") + " " + pl.title));
  c.appendChild(el("div", "cpm", when));
  c.appendChild(el("div", "cpm", (WHO_LABEL[pl.who] || pl.who) + (pl.place ? " · 📍 " + pl.place : "")));
  const row = el("div", "evbtns");
  const needs = needsOk(pl.who);
  const yes = el("button", "btn small primary", needs ? T("Ja, stel voor") : T("Ja, zet erin")); yes.type = "button";
  yes.onclick = () => {
    const keep = talkMode; cardUsed(c); closeChat(); openAdd(pl); setTimeout(() => $("addForm").requestSubmit(), 50); chatMsgs = [];
    if (keep) resumeTalk(needs ? T("Voorgesteld!") : T("Staat erin!"));
  };
  const edit = el("button", "mini", T("Zelf aanpassen")); edit.type = "button";
  edit.onclick = () => { closeChat(); openAdd(pl); chatMsgs = []; };
  row.appendChild(yes); row.appendChild(edit); c.appendChild(row);
  return c;
}
function bdayCard(bd) {
  const c = el("div", "cplan");
  const d = parse(bd.date);
  c.appendChild(el("div", "cpt", "🎂 " + bd.name));
  c.appendChild(el("div", "cpm", new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long" }).format(d) + (bd.year_known ? " · " + T("geboren in ") + d.getFullYear() : "") + " · " + T("elk jaar")));
  const row = el("div", "evbtns");
  const yes = el("button", "btn small primary", T("Ja, zet erbij")); yes.type = "button";
  yes.onclick = async () => {
    yes.disabled = true;
    const { error } = await sb.from("days").insert({ title: bd.name, date: bd.date, emoji: "🎂", show_years: !!bd.year_known, milestones: false, kind: "verjaardag", created_by: me });
    if (error) { yes.disabled = false; return toast(T("Dat lukte niet"), T("Probeer het zo nog eens.")); }
    chatMsgs = []; loadWij();
    const spoke = talkMode; closeChat(); if (spoke) bumpySay(T("Staat erbij!"));
    toast(T("Toegevoegd ") + "🎂", T("Staat bij Verjaardagen, elk jaar met een seintje."));
  };
  const edit = el("button", "mini", T("Zelf aanpassen")); edit.type = "button";
  edit.onclick = () => { closeChat(); chatMsgs = []; openDay(null, "verjaardag"); $("sdTitle").value = bd.name; $("sdDate").value = bd.date; $("sdYears").checked = !!bd.year_known; };
  row.appendChild(yes); row.appendChild(edit); c.appendChild(row);
  return c;
}
function cardUsed(c) { c.classList.add("used"); c.querySelectorAll("button").forEach((b) => { b.disabled = true; }); }
function taskCard(tk) {
  const c = el("div", "cplan");
  c.appendChild(el("div", "cpt", (tk.on_day ? "🔔 " : "☑️ ") + tk.title));
  const bits = [];
  if (tk.due) bits.push(fDay.format(parse(tk.due)));
  if (tk.on_day) bits.push(T("herinnering op die dag"));
  if (tk.repeat) bits.push(T(REPEAT[tk.repeat] || ""));
  if (tk.private) bits.push(T("alleen voor jou"));
  c.appendChild(el("div", "cpm", bits.length ? bits.join(" · ") : T("Taakje zonder datum")));
  const row = el("div", "evbtns");
  const yes = el("button", "btn small primary", T("Ja, zet erbij")); yes.type = "button";
  yes.onclick = async () => {
    yes.disabled = true;
    const r = { title: tk.title, due: tk.due || null, repeat: tk.repeat || null, on_day: !!(tk.due && tk.on_day), created_by: me };
    if (!SOLO) r.private = !!tk.private;
    const { error } = await sb.from("tasks").insert(r);
    if (error) { yes.disabled = false; return toast(T("Dat lukte niet"), T("Probeer het zo nog eens.")); }
    chatMsgs = []; loadTasks();
    const spoke = talkMode; closeChat(); if (spoke) bumpySay(T("Staat erbij!"));
    toast(T("Toegevoegd ") + "✓", tk.title);
  };
  row.appendChild(yes); c.appendChild(row);
  return c;
}
// een bestaande afspraak verzetten of aanpassen: gaat via het gewone aanpas-formulier, dus met dezelfde regels (voorstel aan de ander waar dat hoort)
function changeCard(ch) {
  const ev = events.find((x) => x.id === ch.id);
  const c = el("div", "cplan");
  if (!ev || !canEdit(ev)) { c.appendChild(el("div", "cpt", "✏️ " + ch.title)); c.appendChild(el("div", "cpm", T("Deze afspraak kun je hier niet aanpassen."))); c.classList.add("used"); return c; }
  const nw = { ...ev, ...ch.set };
  if (ch.set.date && !ch.set.end_date) nw.end_date = null;
  if (nw.end_date && nw.end_date <= nw.date) nw.end_date = null;
  if (nw.all_day) { nw.start_time = ""; nw.end_time = ""; }
  const when = (p) => fDay.format(parse(p.date)) + (p.end_date ? " – " + fDay.format(parse(p.end_date)) : "") + " · " + (p.all_day ? T("hele dag") : (p.start_time || "") + (p.end_time ? "–" + p.end_time : ""));
  c.appendChild(el("div", "cpt", "✏️ " + (ev.emoji || "💛") + " " + nw.title));
  if (nw.title !== ev.title) c.appendChild(el("div", "cpm", T("Was: ") + ev.title));
  if (when(nw) !== when(ev)) { c.appendChild(el("div", "cpm", T("Nieuw: ") + when(nw))); c.appendChild(el("div", "cpm", T("Was: ") + when(ev))); }
  if ((nw.place || "") !== (ev.place || "")) c.appendChild(el("div", "cpm", "📍 " + (nw.place ? nw.place : T("geen plaats meer")) + (ev.place ? " (" + T("Was: ") + ev.place + ")" : "")));
  const fill = () => { closeChat(); openEdit(ev); fillForm(nw); syncForm(); chatMsgs = []; };
  const row = el("div", "evbtns");
  const yes = el("button", "btn small primary", T("Ja, pas aan")); yes.type = "button";
  yes.onclick = () => { const keep = talkMode; cardUsed(c); fill(); setTimeout(() => $("addForm").requestSubmit(), 50); if (keep) resumeTalk(T("Aangepast!")); };
  const edit = el("button", "mini", T("Zelf aanpassen")); edit.type = "button"; edit.onclick = fill;
  row.appendChild(yes); row.appendChild(edit); c.appendChild(row);
  return c;
}
// boodschappen via Bumpy: eerst laten zien wat erop komt, dan pas op het lijstje
function shopCard(g) {
  const items = (Array.isArray(g.items) ? g.items : []).map(String).filter(Boolean);
  const c = el("div", "cplan");
  c.appendChild(el("div", "cpt", "🛒 " + items.join(", ")));
  c.appendChild(el("div", "cpm", items.length === 1 ? T("Op het boodschappenlijstje zetten?") : items.length + T(" dingen op het boodschappenlijstje zetten?")));
  const row = el("div", "evbtns");
  const yes = el("button", "btn small primary", T("Ja, zet erop")); yes.type = "button";
  yes.onclick = async () => {
    yes.disabled = true;
    if (!(await shopAdd(items))) { yes.disabled = false; return; }
    renderShop(); chatMsgs = [];
    const spoke = talkMode; closeChat(); if (spoke) bumpySay(T("Staat erop!"));
    toast(T("Op het lijstje ") + "✓", items.join(", "));
  };
  row.appendChild(yes); c.appendChild(row);
  return c;
}
function doneCard(d) {
  const c = el("div", "cplan");
  c.appendChild(el("div", "cpt", "✅ " + d.title));
  c.appendChild(el("div", "cpm", T("Dit taakje afvinken?")));
  const row = el("div", "evbtns");
  const yes = el("button", "btn small primary", T("Ja, afvinken")); yes.type = "button";
  yes.onclick = async () => {
    const t = TASKS.find((x) => x.id === d.id);
    if (!t) return toast(T("Dat lukte niet"), T("Probeer het zo nog eens."));
    yes.disabled = true; await taskDone(t, true); chatMsgs = [];
    const spoke = talkMode; closeChat(); if (spoke) bumpySay(T("Afgevinkt!"));
  };
  row.appendChild(yes); c.appendChild(row);
  return c;
}
// Bumpy laat een stuk van de app zien
function chatOpenScreen(o) {
  const s = o.screen;
  if (s === "verzoeken") return setView("req");
  if (s === "wij" || s === "verjaardagen") { loveShown = []; setView("wij"); if (s === "verjaardagen") setTimeout(() => { try { $("bdayWrap").scrollIntoView({ behavior: "smooth", block: "start" }); } catch {} }, 150); return; }
  setView("cal");
  if (["maand", "week", "lijst"].includes(s)) { calMode = s; ls.set("ok-calmode", calMode); listDays = 45; }
  const d = s === "vandaag" || !o.date ? (s === "vandaag" ? ymd(new Date()) : null) : o.date;
  if (d) { sel = d; const p = parse(d); cur = new Date(p.getFullYear(), p.getMonth(), 1); }
  agendaOpen = d && calMode !== "maand" ? d : null;
  renderCal();
  if (s === "boodschappen") { shopShut = false; try { localStorage.setItem("ok-shop-shut", "0"); } catch {} renderShop(); setTimeout(() => { try { $("shopBox").scrollIntoView({ behavior: "smooth", block: "start" }); } catch {} }, 150); }
  if (s === "taakjes") setTimeout(() => { try { $("tasksBox").scrollIntoView({ behavior: "smooth", block: "start" }); } catch {} }, 150);
}
async function chatSend() {
  const t = $("chatText").value.trim(); if (!t || chatBusy) return;
  $("chatText").value = ""; chatAdd("user", t); chatMsgs.push({ role: "user", content: t });
  chatBusy = true; $("chatSend").disabled = true;
  const wait = chatAdd("bot", "…"); wait.classList.add("typing");
  try {
    const { data, error } = await sb.functions.invoke("okiduo-chat", { body: { messages: chatMsgs, talk: talkMode } });
    wait.remove();
    let code = data && data.error;
    if (error) { try { code = (await error.context.json()).error; } catch { code = code || "E_AI"; } }
    if (code) {
      chatMsgs.pop();
      chatAdd("bot", code === "E_NOKEY" ? T("Dit werkt nog niet: het wordt binnenkort aangezet.") : code === "E_BUSY" ? T("Ik ben even moe van al het plannen. Probeer het later nog eens, of vul het zelf in.") : T("Dat lukte even niet. Probeer het nog eens, of vul het zelf in."));
      return;
    }
    chatMsgs.push({ role: "assistant", content: data.reply });
    chatAdd("bot", data.reply, data.plan ? planCard(data.plan) : data.birthday ? bdayCard(data.birthday) : data.task ? taskCard(data.task) : data.groceries ? shopCard(data.groceries) : data.done ? doneCard(data.done) : data.change ? changeCard(data.change) : null);
    const hasCard = !!(data.plan || data.birthday || data.task || data.groceries || data.done || data.change);
    if (data.open && !hasCard) {
      // het scherm staat klaar achter het gesprek; na zijn zin gaat het gesprek dicht
      try { chatOpenScreen(data.open); } catch {}
      chatMsgs = []; const wasTalk = talkMode; talkMode = false;
      if (wasTalk && chatSpeakOn) bumpySay(data.reply, closeChat); else setTimeout(closeChat, 900);
      return;
    }
    bumpySay(data.reply + (hasCard && talkMode ? " " + T("Zeg ja, of tik op de knop.") : ""), () => { if (talkMode) listen(); });
  } catch { wait.remove(); chatMsgs.pop(); chatAdd("bot", T("Dat lukte even niet. Probeer het nog eens, of vul het zelf in.")); }
  finally { chatBusy = false; $("chatSend").disabled = false; if (!talkMode) { try { $("chatText").focus(); } catch {} } }
}
/* praatstand: jij praat, Bumpy praat terug met de stem van je telefoon, en luistert daarna weer */
const CSR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
let chatRec = null, talkMode = false, talkWant = false, talkQuiet = 0, chatSpeakOn = false; // de stem is uitgezet: Bumpy antwoordt alleen in tekst
if (!CSR) $("chatMic").hidden = true;
$("chatSpeak").hidden = true;
function syncSpeakBtn() { $("chatSpeak").textContent = chatSpeakOn ? "🔊" : "🔈"; $("chatSpeak").setAttribute("aria-pressed", chatSpeakOn); }
syncSpeakBtn();
$("chatSpeak").onclick = () => { chatSpeakOn = !chatSpeakOn; try { localStorage.setItem("ok-chat-voice", chatSpeakOn ? "1" : "0"); } catch {} syncSpeakBtn(); if (!chatSpeakOn) { try { speechSynthesis.cancel(); } catch {} } else { sayWarned = false; bumpySay(T("Hoi, ik ben Bumpy!")); } };
const voiceNorm = (x) => String(x || "").replace("_", "-");
function pickVoice(lang) {
  try { const vs = [...speechSynthesis.getVoices()]; return vs.find((v) => voiceNorm(v.lang) === lang && /google|siri|enhanced|premium/i.test(v.name)) || vs.find((v) => voiceNorm(v.lang) === lang) || vs.find((v) => voiceNorm(v.lang).slice(0, 2) === lang.slice(0, 2)) || null; } catch { return null; }
}
const IS_ANDROID = /android/i.test(navigator.userAgent);
let sayWarned = false, sayKeep = null;
function sayInfo() { try { const vs = [...speechSynthesis.getVoices()], l = LANG === "en" ? "en" : "nl"; return T("stemmen: ") + vs.length + ", " + l + ": " + vs.filter((v) => voiceNorm(v.lang).slice(0, 2) === l).length; } catch { return ""; } }
function sayWarn(why) {
  if (sayWarned) return; sayWarned = true;
  chatAdd("bot", T("Ik kan op dit toestel even niet hardop praten. Staat het mediavolume aan, en heeft je telefoon een Nederlandse stem?") + " (" + [why, sayInfo()].filter(Boolean).join("; ") + ")");
}
function bumpySay(text, after) {
  if (!canSpeak || !chatSpeakOn || !text) { if (after) after(); return; }
  try {
    const u = new SpeechSynthesisUtterance(text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ""));
    const want = LANG === "en" ? "en-GB" : "nl-NL", v = pickVoice(want);
    let any = 0; try { any = speechSynthesis.getVoices().length; } catch {}
    // is er een stem in de goede taal: die taal vragen. Zijn er wel stemmen maar geen in deze taal: de standaardstem, liever dat dan stilte.
    if (v) { u.lang = voiceNorm(v.lang); if (!IS_ANDROID) u.voice = v; } else if (!any) u.lang = want;
    u.rate = 1.05; u.pitch = 1.3; u.volume = 1;
    sayKeep = u; // vasthouden, anders ruimt de browser hem soms op voor hij klinkt
    $("chatPet").classList.add("talking");
    // sommige telefoons melden het einde nooit: dan na een poosje zelf verder
    let done = false, started = false;
    const fin = () => { if (done) return; done = true; clearTimeout(tm); clearTimeout(ts); $("chatPet").classList.remove("talking"); if (after) after(); };
    const tm = setTimeout(fin, 2500 + text.length * 90);
    const ts = setTimeout(() => { if (!started && !done) sayWarn(T("geen geluid gestart")); }, 2200);
    u.onstart = () => { started = true; };
    u.onend = fin;
    u.onerror = (ev) => { const why = (ev && ev.error) || ""; if (why !== "interrupted" && why !== "canceled") sayWarn(why || "error"); fin(); };
    // op Android slikt Chrome de zin in als er vlak ervoor is afgebroken: alleen afbreken als er echt iets loopt, en dan even wachten
    const go = () => { try { speechSynthesis.resume(); speechSynthesis.speak(u); } catch { fin(); } };
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(go, 120); } else go();
  } catch { if (after) after(); }
}
function stopListen() { if (chatRec) { try { chatRec.abort(); } catch {} chatRec = null; } $("chatMic").classList.remove("on"); }
function listen() {
  if (!CSR || chatRec || $("chatScrim").hidden) return;
  try {
    const rec = new CSR(); chatRec = rec;
    rec.lang = LANG === "en" ? "en-GB" : "nl-NL"; rec.interimResults = true; rec.maxAlternatives = 1;
    $("chatMic").classList.add("on"); $("chatText").placeholder = T("Ik luister…");
    let finalText = "";
    rec.onresult = (ev) => { let t = ""; for (const r of ev.results) t += r[0].transcript; $("chatText").value = t; if (ev.results[ev.results.length - 1].isFinal) finalText = t; };
    rec.onerror = (ev) => {
      stopListen(); $("chatText").placeholder = T("Bijv. volgende week uit eten met…");
      if (ev.error === "not-allowed" || ev.error === "service-not-allowed") { talkMode = false; chatAdd("bot", T("Ik mag je microfoon niet gebruiken. Je kunt ook de microfoon van je toetsenbord gebruiken.")); }
    };
    rec.onend = () => {
      const was = chatRec === rec; stopListen(); $("chatText").placeholder = T("Bijv. volgende week uit eten met…");
      if (!was) return;
      const t = (finalText || $("chatText").value).trim();
      // even stil: nog een keer luisteren; blijft het stil, dan stopt hij met luisteren
      if (!t) { if (talkMode && ++talkQuiet < 2) return listen(); talkMode = false; return; }
      talkQuiet = 0;
      // bij een voorstel: 'ja' is genoeg
      const lastMsg = $("chatLog").lastElementChild;
      const card = lastMsg ? lastMsg.querySelector(".cplan:not(.used)") : null;
      if (card && /^(ja|jazeker|yes|yep|prima|goed|klopt|doe maar|top|perfect|okay|oké|ok)\b/i.test(t)) { $("chatText").value = ""; chatAdd("user", t); card.querySelector(".btn.primary").click(); return; }
      if (card && /^(nee|no|stop|laat maar)\b/i.test(t) && t.split(" ").length <= 3) { $("chatText").value = ""; chatAdd("user", t); cardUsed(card); chatMsgs = []; return talkOn(T("Oké, dan laat ik het zo.")); }
      // klaar met praten
      if (!card && t.split(" ").length <= 5 && /^(nee|no|klaar|dat was het|dat is alles|dank|bedankt|thanks|thank you|doei|dag bumpy|tot zo|stop|laat maar|niks|niets|that's all|bye)\b/i.test(t)) {
        $("chatText").value = ""; chatAdd("user", t); talkMode = false; chatMsgs = [];
        const bye = T("Oké, tot zo!"); chatAdd("bot", bye);
        if (chatSpeakOn) bumpySay(bye, closeChat); else setTimeout(closeChat, 900);
        return;
      }
      chatSend();
    };
    rec.start();
  } catch { stopListen(); talkMode = false; $("chatMic").hidden = true; }
}
function startTalk(greet) {
  try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch {}
  talkMode = true; talkQuiet = 0;
  if (greet) bumpySay(T("Hoi! Zeg het maar."), () => { if (talkMode) listen(); }); else listen();
}
// na een ja: Bumpy zegt dat het gelukt is, vraagt of er nog iets is en luistert weer
function talkOn(msg) {
  const t = msg + " " + T("Nog iets?");
  $("chatScrim").hidden = false; talkMode = true; talkQuiet = 0; chatAdd("bot", t);
  bumpySay(t, () => { if (talkMode) listen(); });
}
// een afspraak gaat via het gewone formulier; zodra dat dicht is, loopt het gesprek door
function resumeTalk(msg) {
  let n = 0;
  const iv = setInterval(() => {
    if (++n > 25) return clearInterval(iv);
    if (n < 3 || !$("addScrim").hidden) return;
    clearInterval(iv); bumpySay(msg);
  }, 200);
}
// twee keer op Bumpy tikken: het gesprek gaat open en hij luistert meteen
function openTalk() {
  $("petSay").hidden = true; if (petOverride) { petOverride = null; renderPet(); }
  if (!me || !$("chatScrim").hidden) return;
  try { closeAdd(); } catch {}
  const fresh = !chatMsgs.length;
  openChat(!!CSR);
  if (!CSR) return;
  let seen = false; try { seen = !!localStorage.getItem("ok-chat-ok"); } catch {}
  if (!seen) { talkWant = true; return; }
  try { $("chatText").blur(); } catch {}
  startTalk(fresh);
}
$("chatMic").onclick = () => {
  if (chatRec) { talkMode = false; stopListen(); return; }
  startTalk(false);
};
$("chatForm").onsubmit = (e) => { e.preventDefault(); talkMode = false; chatSend(); };
$("chatClose").onclick = closeChat;
$("chatScrim").addEventListener("click", (e) => { if (e.target === $("chatScrim")) closeChat(); });
$("chatOpen").onclick = () => { closeAdd(); openChat(); };
/* ---------- eigen tijdkiezer ---------- */
let tpField = null; // "fStart" | "fEnd"
const pad2 = (n) => String(n).padStart(2, "0");
function syncTimes() {
  $("bStart").textContent = $("fStart").value || T("Kies");
  $("bEnd").textContent = $("fEnd").value || T("Geen");
  $("bStart").setAttribute("aria-expanded", tpField === "fStart");
  $("bEnd").setAttribute("aria-expanded", tpField === "fEnd");
}
function closePicker() { tpField = null; $("tpick").hidden = true; syncTimes(); }
function setTime(field, v) {
  $(field).value = v;
  if (field === "fStart" && $("fEnd").value && $("fEnd").value <= v && !($("fEndDate").value > $("fDate").value)) {
    const h = Number(v.slice(0, 2)) + 1;
    $("fEnd").value = h <= 23 ? pad2(h) + v.slice(2) : "";
  }
  renderPicker(); syncTimes();
}
function renderPicker() {
  if (!tpField) return;
  const v = $(tpField).value || (tpField === "fEnd" ? $("fStart").value : "") || "19:00";
  const [hh, mm] = v.split(":");
  const H = $("tpHours"), M = $("tpMins"); H.textContent = ""; M.textContent = "";
  for (let h = 0; h < 24; h++) {
    const b = el("button", null, pad2(h)); b.type = "button";
    b.setAttribute("aria-pressed", !!$(tpField).value && pad2(h) === hh);
    b.setAttribute("aria-label", h + T(" uur"));
    b.onclick = () => setTime(tpField, pad2(h) + ":" + (mm && Number(mm) % 5 === 0 ? mm : "00"));
    H.appendChild(b);
  }
  for (let m = 0; m < 60; m += 5) {
    const b = el("button", null, ":" + pad2(m)); b.type = "button";
    b.setAttribute("aria-pressed", !!$(tpField).value && pad2(m) === mm);
    b.setAttribute("aria-label", m + T(" minuten"));
    b.onclick = () => setTime(tpField, hh + ":" + pad2(m));
    M.appendChild(b);
  }
  $("tpTitle").textContent = tpField === "fStart" ? T("Begintijd") : T("Eindtijd");
  $("tpNone").hidden = tpField !== "fEnd";
}
function openPicker(field) {
  if (tpField === field) return closePicker();
  closeDatePicker(); syncDates();
  tpField = field; $("tpick").hidden = false; renderPicker(); syncTimes();
  setTimeout(() => { try { $("tpick").scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch {} }, 30);
}
$("bStart").onclick = () => openPicker("fStart");
$("bEnd").onclick = () => openPicker("fEnd");
$("tpDone").onclick = closePicker;
$("tpNone").onclick = () => { $("fEnd").value = ""; closePicker(); };

const closeAdd = () => { $("addScrim").hidden = true; };
$("fab").onclick = () => openAdd();
$("cancelAdd").onclick = closeAdd;
$("addScrim").onclick = (e) => { if (e.target === $("addScrim")) closeAdd(); };
$("addForm").onsubmit = async (e) => {
  e.preventDefault();
  const title = $("fTitle").value.trim(), date = $("fDate").value, allDay = $("fAllDay").checked, start = $("fStart").value, end = $("fEnd").value;
  const endDateRaw = $("fEndDate").value;
  const err = (m) => { $("formErr").textContent = m; $("formErr").hidden = false; };
  if (!title) return err(T("Geef de afspraak een naam."));
  if (!form.editEv && form.pollOpts && form.pollOpts.length) {
    if (form.pollOpts.length < 2) return err(T("Voeg minstens nog één datum toe, of haal de datum weg om een gewone afspraak te maken."));
    $("formErr").hidden = true; return pollCreate(title);
  }
  if (!date) return err(T("Kies een datum."));
  if (endDateRaw && endDateRaw < date) return err(T("De einddatum ligt voor de begindatum."));
  const endDate = endDateRaw && endDateRaw > date ? endDateRaw : null;
  if (endDate && endDate > addDays(date, 62)) return err(T("Een afspraak mag hooguit 2 maanden duren."));
  if (!allDay && !start) return err(T("Vul een begintijd in, of kies Hele dag."));
  if (!allDay && !endDate && end && end < start) return err(T("De eindtijd ligt voor de begintijd."));
  const fields = { title, date, end_date: endDate, all_day: allDay, start_time: allDay ? "" : start, end_time: allDay ? "" : end || "", who: form.who, plus: (form.plus || []).slice().sort(), emoji: form.emoji, note: $("fNote").value.trim(), place: $("fPlace").value.trim(), remind: $("fRemind").value === "" ? null : Number($("fRemind").value), private: form.who === me && $("fPrivate").checked };
  $("sendBtn").disabled = true;
  try {
    if (form.editEv) {
      const id = form.editEv.id;
      const all = $("fSeriesAll").checked && !$("seriesRow").hidden;
      const { data: raw, error } = await sb.rpc(all ? "edit_series" : "edit_plan", { p_id: id, p_fields: fields });
      if (error) return err(errText(error, T("Opslaan lukte niet. Controleer je internet.")));
      const data = all ? "updated" : raw;
      if (all) { closeAdd(); await loadEvents(); if (!fields.private) notify(id, "changed"); toast(T("Aangepast"), (Number(raw) || 1) + T(" keer in de reeks bijgewerkt.")); return; }
      if (!fields.private) notify(id, data === "requested" ? "change_request" : "changed");
      closeAdd();
      toast(data === "requested" ? T("Wijziging verstuurd naar ") + oName() : T("Aangepast"), data === "requested" ? T("Tot ") + oName() + T(" ja zegt, blijft het zoals het was.") : SOLO ? "" : fields.private ? T("Alleen jij ziet dit.") : oName() + T(" krijgt een seintje."));
    } else {
      const needs = needsOk(form.who);
      const base = { ...fields, created_by: me, status: needs ? "pending" : "approved", ...(form.tipId ? { tip_id: form.tipId } : {}), ...(form.tip && form.tip.needs_booking ? { booked: false } : {}) };
      const mode = $("fRepeat").value; const times = mode ? Math.min(52, Number($("fRepCount").value) || 1) : 1;
      let rows = [base];
      if (times > 1) {
        const sid = crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16)); const span = endDate ? daysBetween(date, endDate) : 0;
        rows = Array.from({ length: times }, (_, i) => { const d = shiftDate(date, mode, i); return { ...base, date: d, end_date: span ? addDays(d, span) : null, series_id: sid }; });
      }
      const ins = await sb.from("plans").insert(rows).select("id");
      const error = ins.error; const data = ins.data && ins.data[0];
      if (error) return err(T("Opslaan lukte niet. Controleer je internet en probeer het opnieuw."));
      if (form.reofferId) await sb.from("plans").delete().eq("id", form.reofferId);
      if (form.ideaId) { await sb.from("ideas").update({ used_at: new Date().toISOString() }).eq("id", form.ideaId); loadWij(); }
      if (!fields.private && data) notify(data.id, "new");
      closeAdd();
      { const [pm, ps] = petAbout({ title, date, who: form.who }); petReact(pm, ps, 4200); }
      if (needs) toast(T("Verstuurd naar ") + oName(), T("Het staat in de agenda zodra ") + oName() + T(" ja zegt."));
      else toast(times > 1 ? T("Staat ") + times + T(" keer in de agenda") : T("Staat in de agenda"), SOLO ? "" : fields.private ? T("Alleen jij ziet dit.") : oName() + T(" krijgt een seintje."));
    }
    sel = date; const d = parse(date); cur = new Date(d.getFullYear(), d.getMonth(), 1);
    await loadEvents();
  } finally { $("sendBtn").disabled = false; }
};

/* ---------- Wij: onze dagen, date-potje, hartjes, aftellen ---------- */
const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
function occurrence(orig, year) { let [, m, d] = orig.split("-").map(Number); if (m === 2 && d === 29 && !isLeap(year)) d = 28; return year + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0"); }
function nextOcc(sd, from) { const y = Number(from.slice(0, 4)); const o = occurrence(sd.date, y); return o >= from ? o : occurrence(sd.date, y + 1); }
function specialOn(k) { const y = Number(k.slice(0, 4)); return specialDays.filter((x) => occurrence(x.date, y) === k && x.date <= k); }
function sdLabel(x, occ) { const yrs = Number(occ.slice(0, 4)) - Number(x.date.slice(0, 4)); if (x.kind === "verjaardag") return x.show_years && yrs > 0 ? x.title + T(" wordt ") + yrs : T("Verjaardag ") + x.title; return x.show_years && yrs > 0 ? x.title + " · " + yrs + T(" jaar") : x.title; }
const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
/* mijlpalen in dagen: een verrassing op de dag zelf, dus nooit vooruit laten zien */
const MILE = new Set([100, 200, 250, 300, 400, 500, 750, 1111, 2222, 3333, 4444, 5555, 6666, 7777, 8888, 9999]);
const isMilestone = (n) => n > 0 && (MILE.has(n) || (n >= 1000 && n % 500 === 0));
function milestonesOn(k) {
  if (k > ymd(new Date())) return [];
  return specialDays.filter((x) => x.milestones).map((x) => ({ x, n: daysBetween(x.date, k) })).filter((m) => isMilestone(m.n));
}
const mileLabel = (m) => m.n.toLocaleString(LOCALE) + T(" dagen") + " · " + m.x.title;
function celebrateMilestones() {
  const today = ymd(new Date());
  milestonesOn(today).forEach((m) => {
    const key = "ok-mile-" + m.x.id + "-" + m.n; if (ls.get(key)) return; ls.set(key, "1");
    burst(24); toast("🎉 " + mileLabel(m), T("Vandaag precies. Gefeliciteerd!"), null, 9000);
  });
}

async function loadWij(first) {
  if (!me) return;
  const [d, i, g] = await Promise.all([
    sb.from("days").select("*").order("date"),
    sb.from("ideas").select("*").order("created_at", { ascending: false }).limit(300),
    sb.from("gifts").select("*").order("created_at"),
  ]);
  if (!d.error) specialDays = d.data || [];
  if (!g.error) GIFTS = g.data || [];
  if (!i.error) ideas = i.data || [];
  wijLoaded = true;
  celebrateMilestones();
  render();
  if (first) {
    // hartjes die binnenkwamen terwijl de app dicht was
    const key = "ok-love-seen-" + uid; const since = ls.get(key);
    const { data: pings } = await sb.from("pings").select("created_at,kind").eq("from_slot", oSlot()).gt("created_at", since || new Date(Date.now() - 86400000).toISOString()).order("created_at");
    if (pings && pings.length) { ls.set(key, pings[pings.length - 1].created_at); if (since) receiveLove(oSlot(), pings.length, pings[pings.length - 1].kind); }
    else if (!since) ls.set(key, new Date().toISOString());
  }
}

function renderWij() {
  if (!me) return;
  $("loveSub").textContent = T("Tik er een aan en ") + oName() + T(" krijgt het meteen.");
  renderLove();
  const today = ymd(new Date());
  // onze dagen
  const ours = specialDays.filter((x) => x.kind !== "verjaardag"), bdays = specialDays.filter((x) => x.kind === "verjaardag");
  const drawDays = (L, list, emptyText) => {
  L.textContent = "";
  if (!wijLoaded) L.appendChild(el("div", "empty", T("Laden…")));
  else if (!list.length) L.appendChild(el("div", "empty", emptyText));
  else {
    list.map((x) => ({ x, o: nextOcc(x, today) })).sort((a, b) => a.o.localeCompare(b.o)).forEach(({ x, o }) => {
      const n = daysBetween(today, o);
      const bd = x.kind === "verjaardag";
      const r = el(bd ? "div" : "button", "ev w-sd" + (bd ? " bdrow" : "")); if (!bd) { r.type = "button"; r.onclick = () => openDay(x); }
      r.appendChild(el("div", "emo", x.emoji));
      const b = el(bd ? "button" : "div", "body" + (bd ? " daybody" : "")); if (bd) { b.type = "button"; b.onclick = () => openDay(x); }
      b.appendChild(el("div", "t", sdLabel(x, o)));
      b.appendChild(el("div", "meta", (n === 0 ? T("Vandaag! 🎉") : n === 1 ? T("Morgen") : T("Over ") + n + T(" dagen")) + " · " + fDM.format(parse(o))));
      r.appendChild(b);
      if (bd) {
        // cadeaulijstje: het getal telt wat nog gekocht moet worden
        const mine = GIFTS.filter((q) => q.day_id === x.id), todo = mine.filter((q) => !q.bought_at).length;
        const gb = el("button", "giftbtn" + (mine.length ? " has" : "")); gb.type = "button";
        gb.appendChild(el("span", "giftico", "🎁"));
        gb.appendChild(el("span", "gifttxt", !mine.length ? T("Cadeau-ideeën") : T("Cadeaus") + " · " + (todo ? todo + T(" te kopen") : T("alles gekocht") + " ✓")));
        gb.appendChild(el("span", "giftgo", "›"));
        gb.setAttribute("aria-label", T("Cadeaulijstje van ") + x.title + (mine.length ? ": " + mine.length : ""));
        gb.onclick = () => openGifts(x); r.appendChild(gb);
      }
      L.appendChild(r);
    });
  }
  };
  $("daysCount").textContent = ours.length === 1 ? T("1 dag") : ours.length + T(" dagen");
  drawDays($("sdList"), ours, SOLO ? T("Nog geen speciale dagen. Bijvoorbeeld de dag dat je ergens begon of iets bereikte.") : T("Nog geen speciale dagen. Begin met de dag dat jullie samen zijn."));
  $("bdayCount").textContent = bdays.length ? String(bdays.length) : "";
  drawDays($("bdList"), bdays, T("Nog geen verjaardagen. Zet je eigen erin, en die van wie je niet wilt vergeten."));
  renderPotje();
}

/* date-potje: eigen ideeën met de tips uit de buurt ertussendoor */
function cityTips() {
  const list = tips.filter((x) => x.active && (SOLO ? x.audience === "solo" || x.audience === "both" : x.audience !== "solo") && (!x.needs || (x.needs === "kid" ? hasKid() : hasDog())) && (!x.adult || prefs.includes("intiem")) && (x.everywhere || (city && (x.city === city || x.city === nearCity()))) && !expired(x) && inSeason(x, ymd(new Date())));
  return list.sort((p, q) => (q.sponsored - p.sponsored) || p.title.localeCompare(q.title, LANG));
}
// kind of hond in huis: bepaalt welke tips passen (aan het gekozen icoon te zien)
const hasKid = () => FAMILY.some((m) => ["👶", "🧒", "👧", "👦", "🧑"].includes(m.icon));
const hasDog = () => FAMILY.some((m) => m.icon === "🐶");
function ideaRow(x) {
  const r = el("div", "idea" + (x.used_at ? " done" : ""));
  r.appendChild(el("span", "ie", x.emoji));
  const t = el("span", "it"); t.appendChild(el("span", null, x.title)); t.appendChild(el("small", null, x.used_at ? T("✓ gepland") : SOLO ? "" : T("van ") + nm(x.created_by))); r.appendChild(t);
  const a = el("span", "ia");
  if (confirmIdea === x.id) {
    const y = el("button", "mini danger", T("Weg")); y.type = "button"; y.onclick = () => deleteIdea(x.id);
    const n = el("button", "mini", T("Nee")); n.type = "button"; n.onclick = () => { confirmIdea = null; renderPotje(); };
    a.append(y, n);
  } else {
    const p = el("button", "mini", T("Plannen")); p.type = "button"; p.onclick = () => planIdea(x);
    const d = el("button", "mini", "×"); d.type = "button"; d.setAttribute("aria-label", T("Idee verwijderen")); d.onclick = () => { confirmIdea = x.id; renderPotje(); };
    a.append(p, d);
  }
  r.appendChild(a); return r;
}
function tipLabel(x) { return el("span", "spons" + (x.sponsored ? "" : " off"), x.sponsored ? T("Gesponsord") : x.everywhere ? T("Idee") : T("Tip")); }
function tipRow(x) {
  const r = el("div", "idea tiprow");
  r.appendChild(el("span", "ie", x.emoji));
  const t = el("span", "it"); t.appendChild(el("span", null, x.title));
  const sm = el("small", null, (x.business ? x.business + " " : "") + (!x.everywhere && city && x.city !== city ? T("in ") + x.city + " " : "")); sm.appendChild(tipLabel(x)); t.appendChild(sm);
  if (x.description) t.appendChild(el("small", null, x.description));
  r.appendChild(t);
  const a = el("span", "ia");
  const u = safeUrl(x.url);
  if (u) { const w = el("a", "mini", T("Website")); w.href = u; w.target = "_blank"; w.rel = "noopener noreferrer"; a.appendChild(w); }
  const p = el("button", "mini", T("Plannen")); p.type = "button"; p.onclick = () => planTip(x); a.appendChild(p);
  r.appendChild(a); return r;
}
function renderPotje() {
  if (!me) return;
  const I = $("ideaList"); I.textContent = "";
  { const open = ideas.filter((x) => !x.used_at).length; $("jarCount").textContent = open === 1 ? T("1 idee") : open + T(" ideeën"); }
  const open = ideas.filter((x) => !x.used_at), done = ideas.filter((x) => x.used_at);
  const mine = cityTips();
  $("surpriseBtn").disabled = !(ideas.length || mine.length);
  if (wijLoaded && !ideas.length) I.appendChild(el("div", "empty", mine.length ? T("Nog geen eigen ideeën. Wat zouden jullie graag eens samen doen?") : T("Het potje is nog leeg. Wat zouden jullie graag eens samen doen?")));
  // tips uit de buurt staan niet in de lijst; ze komen alleen voorbij via Verras me
  [...open, ...done].forEach((x) => I.appendChild(ideaRow(x)));
}

/* onze dagen: toevoegen / aanpassen */
const SD_EMOJI = ["💛", "💍", "🎂", "🥂", "🌹", "⭐", "🏠", "🐶"];
let sdForm = { id: null, emoji: SD_EMOJI[0], confirmDel: false };
SD_EMOJI.forEach((x) => { const b = el("button", null, x); b.type = "button"; b.setAttribute("aria-label", T("Plaatje ") + x); b.onclick = () => { sdForm.emoji = x; syncSd(); }; $("sdEmo").appendChild(b); });
function syncSd() {
  $("sdEmo").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === sdForm.emoji));
  $("sdDelWrap").hidden = !sdForm.id;
  $("sdDel").textContent = sdForm.confirmDel ? T("Zeker weten? Tik nog een keer") : T("Deze dag verwijderen");
}
function openDay(x, kind) {
  const bd = (x ? x.kind : kind) === "verjaardag";
  sdForm = { id: x ? x.id : null, emoji: x ? x.emoji : bd ? "🎂" : SD_EMOJI[0], confirmDel: false, kind: bd ? "verjaardag" : "dag" };
  $("sdH").textContent = bd ? (x ? T("Verjaardag aanpassen") : T("Nieuwe verjaardag")) : x ? T("Speciale dag aanpassen") : T("Nieuwe speciale dag");
  $("sdHint").textContent = bd ? T("Komt elk jaar terug in de agenda. Weet je het geboortejaar niet? Kies dan een willekeurig jaar en zet het vinkje uit.") : T("Komt elk jaar terug in jullie agenda.");
  $("sdTitleLbl").textContent = bd ? T("Van wie?") : T("Naam");
  $("sdTitle").placeholder = bd ? T("Sofie, oma, Ben…") : T("Samen sinds, trouwdag, eerste date…");
  $("sdDateLbl").textContent = bd ? T("Geboortedatum") : T("Datum (met het jaar waarin het begon)");
  $("sdYearsLbl").textContent = bd ? T("Laat zien hoe oud iemand wordt") : T("Laat zien hoeveel jaar het is");
  $("sdMilesRow").hidden = bd;
  $("sdTitle").value = x ? x.title : ""; $("sdDate").value = x ? x.date : ""; $("sdYears").checked = x ? x.show_years : true; $("sdMiles").checked = x ? !!x.milestones : false;
  $("sdErr").hidden = true; syncSd(); $("sdScrim").hidden = false;
}
$("addDayBtn").onclick = () => openDay(null);
$("addBdayBtn").onclick = () => openDay(null, "verjaardag");
$("sdCancel").onclick = () => { $("sdScrim").hidden = true; };
$("giftClose").onclick = closeGifts;
$("mealScrim").onclick = (e) => { if (e.target === $("mealScrim")) closeMeal(); };
$("giftScrim").onclick = (e) => { if (e.target === $("giftScrim")) closeGifts(); };
$("sdScrim").onclick = (e) => { if (e.target === $("sdScrim")) $("sdScrim").hidden = true; };
$("sdDel").onclick = async () => {
  if (!sdForm.confirmDel) { sdForm.confirmDel = true; syncSd(); return; }
  const { error } = await sb.from("days").delete().eq("id", sdForm.id);
  if (error) return toast(T("Verwijderen lukte niet"), T("Controleer je internet."));
  $("sdScrim").hidden = true; loadWij();
};
$("sdForm").onsubmit = async (e) => {
  e.preventDefault();
  const title = $("sdTitle").value.trim(), date = $("sdDate").value;
  const err = (m) => { $("sdErr").textContent = m; $("sdErr").hidden = false; };
  if (!title) return err(sdForm.kind === "verjaardag" ? T("Van wie is de verjaardag?") : T("Geef de dag een naam."));
  if (!date) return err(T("Kies de datum."));
  const row = { title, date, emoji: sdForm.emoji, show_years: $("sdYears").checked, milestones: sdForm.kind === "verjaardag" ? false : $("sdMiles").checked, kind: sdForm.kind || "dag" };
  const q = sdForm.id ? sb.from("days").update(row).eq("id", sdForm.id) : sb.from("days").insert({ ...row, created_by: me });
  $("sdSave").disabled = true;
  const { error } = await q; $("sdSave").disabled = false;
  if (error) return err(T("Opslaan lukte niet. Controleer je internet."));
  $("sdScrim").hidden = true; toast(sdForm.id ? T("Aangepast") : T("Toegevoegd ") + sdForm.emoji, T("Staat elk jaar in de agenda.")); loadWij();
};

/* ---------- cadeaulijstje per verjaardag: ideeën bewaren, afvinken wat gekocht is; gekocht blijft staan tot je het weghaalt ---------- */
let GIFTS = [], giftFor = null, giftSecret = false, giftTimer = null;
const giftErr = () => toast(T("Dat lukte niet"), T("Probeer het zo nog eens."));
function openGifts(x) {
  giftFor = x;
  // het lijstje van je partner is standaard een verrassing
  const mate = NAME[oSlot()] || "";
  giftSecret = !SOLO && !!mate && x.title.trim().toLowerCase() === mate.trim().toLowerCase();
  renderGifts(); $("giftScrim").hidden = false;
}
function closeGifts() { giftFor = null; $("giftScrim").hidden = true; }
async function giftAdd(title) {
  const t = String(title || "").trim().slice(0, 120); if (!t || !giftFor) return false;
  const { data, error } = await sb.from("gifts").insert({ day_id: giftFor.id, title: t, created_by: me, private: giftSecret }).select();
  if (error) { giftErr(); return false; }
  GIFTS.push(...(data || [])); return true;
}
async function giftTick(g, bought) {
  const was = g.bought_at; g.bought_at = bought ? new Date().toISOString() : null; renderGifts(); renderWij();
  const { error } = await sb.from("gifts").update({ bought_at: g.bought_at }).eq("id", g.id);
  if (error) { g.bought_at = was; renderGifts(); renderWij(); giftErr(); }
}
async function giftRemove(g) {
  const keep = GIFTS; GIFTS = GIFTS.filter((q) => q.id !== g.id); renderGifts(); renderWij();
  const { error } = await sb.from("gifts").delete().eq("id", g.id);
  if (error) { GIFTS = keep; renderGifts(); renderWij(); giftErr(); return; }
  toast(T("Weggehaald"), g.title, [["nope", T("Terugzetten"), async () => {
    const { data, error: e2 } = await sb.from("gifts").insert({ day_id: g.day_id, title: g.title, created_by: me, private: g.private && g.created_by === me }).select();
    if (e2) return giftErr();
    const n = (data || [])[0]; if (n && g.bought_at) { n.bought_at = g.bought_at; await sb.from("gifts").update({ bought_at: g.bought_at }).eq("id", n.id); }
    if (n) GIFTS.push(n); renderGifts(); renderWij();
  }]], 6000);
}
function renderGifts(focus) {
  const B = $("giftBox"); if (!B || !giftFor) return;
  const typed = $("giftNew") ? $("giftNew").value : "";
  B.textContent = "";
  $("giftH").textContent = "🎁 " + T("Cadeaus voor ") + giftFor.title;
  const list = GIFTS.filter((g) => g.day_id === giftFor.id), open = list.filter((g) => !g.bought_at), got = list.filter((g) => g.bought_at);
  const w = el("form", "shopform giftform"); w.noValidate = true;
  const i = el("input"); i.id = "giftNew"; i.maxLength = 120; i.placeholder = T("Bijv. boek, bon, oorbellen"); i.value = typed; i.autocomplete = "off"; i.setAttribute("enterkeyhint", "done"); i.setAttribute("aria-label", T("Cadeau-idee toevoegen"));
  const go = el("button", "shopgo", "+"); go.type = "submit"; go.setAttribute("aria-label", T("Toevoegen"));
  w.onsubmit = async (e) => { e.preventDefault(); const v = i.value; if (!v.trim()) return; go.disabled = true; const ok = await giftAdd(v); if (ok && $("giftNew")) $("giftNew").value = ""; renderGifts(true); renderWij(); };
  w.appendChild(i); w.appendChild(go); B.appendChild(w);
  if (!SOLO && NAME[oSlot()]) {
    const lab = el("label", "check giftsecret"); const cb = el("input"); cb.type = "checkbox"; cb.checked = giftSecret; cb.onchange = () => { giftSecret = cb.checked; };
    lab.appendChild(cb); lab.appendChild(document.createTextNode(" " + T("Verrassing: ") + oName() + T(" ziet dit idee niet"))); B.appendChild(lab);
  }
  const row = (g) => {
    const r = el("div", "task shoprow giftrow" + (g.bought_at ? " got" : ""));
    const c = el("button", "taskchk" + (g.bought_at ? " on" : "")); c.type = "button"; c.setAttribute("aria-label", (g.bought_at ? T("Toch nog niet gekocht") : T("Gekocht")) + ": " + g.title); c.onclick = () => giftTick(g, !g.bought_at); r.appendChild(c);
    const b = el("button", "taskbody"); b.type = "button"; b.onclick = () => giftTick(g, !g.bought_at);
    b.appendChild(el("span", "tasktitle", g.title));
    const bits = [g.bought_at ? T("Gekocht") : "", g.private ? "🔒 " + T("alleen jij ziet dit") : (!SOLO && NAME[oSlot()] && g.created_by !== me ? T("idee van ") + oName() : "")].filter(Boolean);
    if (bits.length) b.appendChild(el("span", "taskmeta", bits.join(" · ")));
    r.appendChild(b);
    const x = el("button", "mini shopdel", "✕"); x.type = "button"; x.setAttribute("aria-label", T("Weghalen") + ": " + g.title); x.onclick = () => giftRemove(g); r.appendChild(x);
    return r;
  };
  if (!list.length) B.appendChild(el("p", "hint shopempty", T("Nog geen ideeën. Schrijf ze op zodra je iets hoort of ziet, dan weet je het straks nog.")));
  open.forEach((g) => B.appendChild(row(g)));
  if (got.length) {
    const bar = el("div", "shopbar"); bar.appendChild(el("span", "taskmeta", T("Gekocht") + " · " + got.length + " · " + T("blijft staan tot je het weghaalt"))); B.appendChild(bar);
    got.forEach((g) => B.appendChild(row(g)));
  }
  if (focus) setTimeout(() => { const n = $("giftNew"); if (n) n.focus(); }, 30);
}

/* date-potje */
function ideaEmoji(t) {
  const m = [[/sushi/i, "🍣"], [/pizza/i, "🍕"], [/(eten|diner|restaurant|kook|lunch|ontbijt|brunch)/i, "🍝"], [/(film|bios)/i, "🎬"], [/(wandel|hike|bos)/i, "🥾"],
    [/(strand|zee)/i, "🏖️"], [/fiets/i, "🚲"], [/(spel|game)/i, "🎲"], [/picknick/i, "🧺"], [/(koffie|cafe|café)/i, "☕"], [/(museum|expo)/i, "🖼️"],
    [/(concert|festival|muziek)/i, "🎵"], [/(zwem|sauna|spa)/i, "🧖"], [/(dans)/i, "💃"], [/(weekend|reis|trip|hotel)/i, "✈️"], [/(zon|sterren)/i, "🌅"], [/(klim|boulder)/i, "🧗"]];
  for (const [re, e] of m) if (re.test(t)) return e;
  return "💡";
}
$("ideaForm").onsubmit = async (e) => {
  e.preventDefault();
  const title = $("ideaTitle").value.trim(); if (!title) return;
  const { error } = await sb.from("ideas").insert({ title, emoji: ideaEmoji(title), created_by: me });
  if (error) return toast(T("Toevoegen lukte niet"), T("Controleer je internet."));
  $("ideaTitle").value = ""; loadWij();
};
async function deleteIdea(id) { confirmIdea = null; ideas = ideas.filter((x) => x.id !== id); renderWij(); await sb.from("ideas").delete().eq("id", id); }
function nextSaturday() { const d = new Date(); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); return ymd(d); }
function planIdea(x) {
  openAdd({ title: x.title, emoji: x.emoji, who: "samen", date: nextSaturday(), all_day: false, start_time: "19:00", end_time: "", note: "" });
  form.ideaId = x.id;
}
$("surpriseBtn").onclick = () => {
  const openIdeas = ideas.filter((x) => !x.used_at).map((x) => ({ kind: "idea", x }));
  const tipPool = cityTips().map((x) => ({ kind: "tip", x }));
  let from = [...openIdeas, ...tipPool];
  if (!from.length) from = ideas.map((x) => ({ kind: "idea", x }));
  if (!from.length) return;
  if (from.length > 1 && lastSurprise) from = from.filter((p) => p.x.id !== lastSurprise);
  // eigen ideeën wegen 1; een tip weegt zijn score (populair bij anderen, past bij jullie voorkeuren)
  const w = (p) => (p.kind === "tip" ? Math.max(0.2, tipScore[p.x.id] || 1) : 1);
  let r = Math.random() * from.reduce((a, p) => a + w(p), 0); let pick = from[from.length - 1];
  for (const p of from) { r -= w(p); if (r <= 0) { pick = p; break; } }
  lastSurprise = pick.x.id;
  const x = pick.x, isTip = pick.kind === "tip";
  if (isTip) markShown([x]);
  const O = $("surpriseOut"); O.textContent = "";
  const c = el("div", "surprisecard");
  c.appendChild(el("div", "se", x.emoji));
  const t = el("div", "st"); t.appendChild(el("small", null, T("Wat dachten jullie van…"))); t.appendChild(el("b", null, x.title));
  if (isTip) { const sm = el("small", null, (x.business ? x.business + " " : "") + (!x.everywhere && city && x.city !== city ? T("in ") + x.city + " " : "")); sm.appendChild(tipLabel(x)); t.appendChild(sm); }
  c.appendChild(t);
  const a = el("div", "actions");
  const p = el("button", "btn as-samen", T("Plannen")); p.type = "button"; p.onclick = () => { O.textContent = ""; isTip ? planTip(x) : planIdea(x); };
  const n = el("button", "btn nope", T("Nog een keer")); n.type = "button"; n.onclick = () => { if (isTip) sb.rpc("ok_tip_skip", { p_tip: x.id }).then(() => {}, () => {}); $("surpriseBtn").onclick(); };
  a.append(p, n); c.appendChild(a); O.appendChild(c);
};

/* denk aan je */
let loveCooldown = 0;
function burst(n) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const H = $("hearts"); const set = LOOKS[look].burst;
  for (let i = 0; i < (n || 14); i++) {
    const h = el("span", "fh", set[i % set.length]);
    h.style.left = 8 + Math.random() * 84 + "%"; h.style.animationDelay = Math.random() * 0.6 + "s"; h.style.fontSize = 18 + Math.random() * 22 + "px";
    H.appendChild(h); setTimeout(() => h.remove(), 3200);
  }
}
// drie wisselende manieren om aan elkaar te denken; sleutels gelijk aan de meldingen op de server
const LOVE_KINDS = [
  ["hart", "💛", "Hartje", " denkt aan je 💛"], ["kus", "😘", "Kusje", " stuurt je een kus 😘"], ["knuffel", "🤗", "Knuffel", " geeft je een dikke knuffel 🤗"],
  ["mis", "🥺", "Ik mis je", " mist je 🥺"], ["trots", "🌟", "Trots op je", " is trots op je 🌟"], ["succes", "🍀", "Succes vandaag", " wenst je succes vandaag 🍀", 6, 15],
  ["zin", "🥰", "Zin in jou", " heeft zin om je te zien 🥰"], ["dank", "🙏", "Dankjewel", " zegt: dankjewel voor alles 🙏"], ["leuk", "😍", "Jij bent leuk", " vindt jou de leukste 😍"],
  ["koffie", "☕", "Koffie?", " wil koffie met je drinken ☕", 7, 17], ["boks", "👊", "Boks", " geeft je een boks 👊"], ["lach", "😄", "Lach even", " hoopt dat je even lacht 😄"],
  ["vanavond", "🍷", "Tot vanavond", " kijkt uit naar vanavond 🍷", 11, 19], ["slaap", "🌙", "Slaap lekker", " wenst je welterusten 🌙", 20, 28], ["morgen", "☀️", "Goedemorgen", " wenst je een mooie dag ☀️", 5, 11],
  ["kunt", "💪", "Je kunt het", " gelooft in je 💪"], ["thuis", "🏡", "Zin in thuis", " heeft zin om thuis te komen 🏡", 14, 20], ["dans", "💃", "Dansje", " doet een dansje voor je 💃"],
];
let loveShown = [], loveCooldown2 = 0;
function loveFits(k) { if (k[4] == null) return true; let hr = new Date().getHours(); if (hr < 4) hr += 24; return hr >= k[4] && hr < k[5]; }
function lovePick(keep) {
  // telkens drie andere; wat bij het moment van de dag past krijgt voorrang
  const pool = LOVE_KINDS.filter((k) => loveFits(k) && !(keep || []).includes(k[0]));
  const timed = pool.filter((k) => k[4] != null), rest = pool.filter((k) => k[4] == null);
  const out = []; const take = (arr) => { if (arr.length) out.push(arr.splice(Math.floor(Math.random() * arr.length), 1)[0]); };
  if (Math.random() < 0.7) take(timed);
  while (out.length < 3 && rest.length) take(rest);
  return out.map((k) => k[0]);
}
function renderLove(fresh) {
  const R = $("loveRow"); if (!R || !me) return;
  if (fresh || loveShown.length !== 3) loveShown = lovePick(fresh ? loveShown : []);
  R.textContent = "";
  loveShown.forEach((key) => {
    const k = LOVE_KINDS.find((x) => x[0] === key); if (!k) return;
    const b = el("button", "lovetile"); b.type = "button"; b.appendChild(el("span", "le", k[1])); b.appendChild(el("span", "ll", T(k[2])));
    b.onclick = () => sendLove(k[0]);
    R.appendChild(b);
  });
}
async function sendLove(kind) {
  const k = LOVE_KINDS.find((x) => x[0] === kind) || LOVE_KINDS[0];
  if (Date.now() < loveCooldown) return toast(T("Er is er al een onderweg ") + k[1], T("Over een paar tellen kun je er weer een sturen."));
  loveCooldown = Date.now() + 8000;
  burst(10);
  const { error } = await sb.from("pings").insert({ from_slot: me, kind: k[0] });
  if (error) return toast(T("Versturen lukte niet"), T("Controleer je internet."));
  notify(null, "love");
  petReact("kusje", T("Die komt aan!"));
  toast(T(k[2]) + T(" verstuurd naar ") + oName() + " " + k[1], "");
  renderLove(true); // daarna staan er drie nieuwe
}
function receiveLove(from, count, kind) {
  burst(18); petReact("blij", T("Aww!"));
  const L = LOOKS[look], k = LOVE_KINDS.find((x) => x[0] === kind);
  from = nm(from);
  toast(count > 1 ? from + T(" dacht ") + count + T("× aan je ") + L.emoji : from + (k ? T(k[3]) : T(" denkt aan je ") + L.emoji), count > 1 ? T("Terwijl de app dicht was.") : "", [["primary", T("Stuur iets terug"), () => sendLove(k ? k[0] : "hart")]], 8000);
}
$("brandHeart").addEventListener("click", () => { if (me) sendLove(); });

/* ---------- tips in de buurt ---------- */
const DEFAULT_CITIES = ["Amsterdam"];
// plaatsen in de buurt van een stad met tips: die krijgen de tips van die stad erbij
let REGION = {}, adminMissing = [];
const nearCity = () => (city && REGION[city]) || null;
const CATS = { eten: ["🍝", T("Eten & drinken")], actief: ["🏃", T("Actief")], cultuur: ["🎭", T("Cultuur")], buiten: ["🌳", T("Buiten")], creatief: ["🎨", T("Creatief")], uitgaan: ["🎲", T("Uitgaan & spel")], intiem: ["🔥", T("Intiem (18+)")] };
let prefs = [], tipScore = {}, adminSum = null, adminIdeas = [];
// toestemming: mogen jouw ideeën anoniem gebruikt worden om tips te verbeteren? null = nog niet gevraagd
let shareIdeas = null;
function renderIdeaAsk() {
  const A = document.getElementById("ideaAsk"); if (!A) return;
  A.hidden = shareIdeas !== null;
  if (document.activeElement !== $("shareIdeasChk")) $("shareIdeasChk").checked = shareIdeas === true;
}
async function setShareIdeas(on, quiet) {
  const { error } = await sb.rpc("set_share_ideas", { p_on: on });
  if (error) { renderIdeaAsk(); return toast(T("Opslaan lukte niet"), T("Controleer je internet.")); }
  shareIdeas = on; renderIdeaAsk();
  if (!quiet) toast(on ? T("Dank je wel!") : T("Prima, we gebruiken ze niet"), on ? T("Je kunt dit altijd weer uitzetten bij de tips onder Instellingen.") : T("Je ideeën blijven alleen van jou."));
}
$("ideaAskYes").onclick = () => setShareIdeas(true);
$("ideaAskNo").onclick = () => setShareIdeas(false);
$("shareIdeasChk").onchange = () => setShareIdeas($("shareIdeasChk").checked);
const expired = (x) => !!(x.sponsored && x.paid_until && x.paid_until < ymd(new Date()));
function renderPrefs() {
  const P = $("prefList"); P.textContent = "";
  Object.entries(CATS).filter(([k]) => !(SOLO && k === "intiem")).forEach(([k, [emo, label]]) => {
    const b = el("button", "prefchip", emo + " " + label); b.type = "button"; b.setAttribute("aria-pressed", prefs.includes(k));
    b.onclick = async () => {
      prefs = prefs.includes(k) ? prefs.filter((x) => x !== k) : [...prefs, k]; renderPrefs();
      const { error } = await sb.rpc("set_prefs", { p_prefs: prefs });
      if (error) return toast(T("Opslaan lukte niet"), T("Controleer je internet."));
      loadTips();
    };
    P.appendChild(b);
  });
}
async function loadTips() {
  if (!me) return;
  const [t, c, s, sc, sm, ai, rg, mp] = await Promise.all([
    sb.from("tips").select("*").order("created_at", { ascending: false }),
    sb.from("couples").select("city,prefs,nudges,pet_name,pet_xp,pet_fed_p1,pet_fed_p2,pet_style,pet_proposal,pet_turn,pet_turn_at").maybeSingle(),
    isAdmin ? sb.from("tip_stats").select("*") : Promise.resolve({ data: [] }),
    sb.rpc("ok_tip_scores"),
    isAdmin ? sb.rpc("ok_admin_summary") : Promise.resolve({ data: null }),
    isAdmin ? sb.rpc("ok_admin_ideas") : Promise.resolve({ data: [] }),
    sb.from("regions").select("place,city"),
    isAdmin ? sb.rpc("ok_admin_missing_places") : Promise.resolve({ data: [] }),
  ]);
  if (!t.error) tips = t.data || [];
  // Engelstalige gebruikers zien de Engelse tekst waar die er is (de beheerder ziet altijd het origineel)
  if (LANG === "en" && !isAdmin) tips.forEach((x) => { if (x.title_en) x.title = x.title_en; if (x.description_en) x.description = x.description_en; });
  if (!c.error && c.data) { pet = { name: c.data.pet_name || "", xp: c.data.pet_xp || 0, fed: { p1: c.data.pet_fed_p1, p2: c.data.pet_fed_p2 } }; petStyle = c.data.pet_style || {}; petProposal = c.data.pet_proposal || null; petTurnSlot = c.data.pet_turn && c.data.pet_turn_at && Date.now() - new Date(c.data.pet_turn_at).getTime() < 3 * 86400000 ? c.data.pet_turn : null; petArrived(); renderPetLab(); petProposalAsk(); renderGcal(); }
  if (!c.error) { city = c.data ? c.data.city : null; prefs = (c.data && c.data.prefs) || []; if (document.activeElement !== $("nudgeChk")) $("nudgeChk").checked = !c.data || c.data.nudges !== false; }
  if (!s.error) tipStats = s.data || [];
  if (!sc.error && Array.isArray(sc.data)) { tipScore = {}; sc.data.forEach((r) => { tipScore[r.tip_id] = r.score; }); }
  if (!sm.error && sm.data && typeof sm.data === "object") adminSum = sm.data;
  adminIdeas = !ai.error && Array.isArray(ai.data) ? ai.data : [];
  if (!rg.error && Array.isArray(rg.data)) { REGION = {}; rg.data.forEach((r) => { REGION[r.place] = r.city; }); }
  adminMissing = !mp.error && Array.isArray(mp.data) ? mp.data : [];
  tipsLoaded = true;
  renderTips(); renderAdmin(); if (view === "cal") renderCal();
}
function cityList() {
  const set = new Set(DEFAULT_CITIES); tips.filter((x) => x.active && !x.everywhere).forEach((x) => set.add(x.city)); Object.keys(REGION).forEach((p) => set.add(p)); if (city) set.add(city);
  return [...set].sort((a, b) => a.localeCompare(b, LANG));
}
async function saveCity(v) {
  const { error } = await sb.rpc("set_city", { p_city: v || "" });
  if (error) return toast(T("Opslaan lukte niet"), T("Controleer je internet."));
  city = v; $("cityOtherRow").hidden = true; renderTips();
  // nog geen tips hier of in de buurt: de beheerder krijgt een seintje met alleen de plaatsnaam
  if (v && !tips.some((x) => x.active && !x.everywhere && (x.city === v || x.city === REGION[v]))) sb.functions.invoke("okiduo-place", { body: {} }).catch(() => {});
}
$("citySel").onchange = () => {
  const v = $("citySel").value;
  if (v === "__other") { $("cityOtherRow").hidden = false; $("cityOther").value = ""; $("cityOther").focus(); return; }
  saveCity(v || null);
};
$("cityOtherSave").onclick = () => {
  let v = $("cityOther").value.trim().replace(/\s+/g, " ").slice(0, 60);
  if (!v) return;
  v = v.charAt(0).toUpperCase() + v.slice(1);
  // staat de plaats al in de lijst (ook met andere hoofdletters), neem dan die schrijfwijze
  const known = cityList().find((c) => c.toLowerCase() === v.toLowerCase());
  saveCity(known || v);
};
function markShown(list) {
  if (view !== "wij" || !list.length) return;
  const today = ymd(new Date()); let seen = { d: today, ids: [] };
  try { const p = JSON.parse(ls.get("ok-tips-shown") || "null"); if (p && p.d === today) seen = p; } catch {}
  const fresh = list.map((x) => x.id).filter((id) => !seen.ids.includes(id));
  if (!fresh.length) return;
  seen.ids.push(...fresh); ls.set("ok-tips-shown", JSON.stringify(seen));
  sb.rpc("ok_tips_shown", { p_ids: fresh }).then(() => {}, () => {});
}
function safeUrl(u) { return typeof u === "string" && /^https:\/\//.test(u) ? u : ""; }
function renderTips() {
  if (!me) return;
  const S = $("citySel");
  if (document.activeElement !== S) {
    S.textContent = "";
    const o0 = el("option", null, T("Kies jullie plaats…")); o0.value = ""; S.appendChild(o0);
    cityList().forEach((c) => { const o = el("option", null, c); o.value = c; S.appendChild(o); });
    const oo = el("option", null, T("Andere plaats…")); oo.value = "__other"; S.appendChild(oo);
    S.value = city || "";
  }
  renderPrefs();
  const mine = cityTips().filter((x) => !x.everywhere);
  $("tipsHint").textContent = !tipsLoaded ? ""
    : !city ? T("Kies jullie plaats, dan komen er ook date-tips uit de buurt in het potje.")
    : !mine.length ? T("Voor ") + city + T(" staan er nog geen tips.") + (isAdmin ? T(" Voeg ze toe via je naam rechtsboven, onder Beheer tips.") : T(" We hebben het doorgegeven en gaan op zoek. Tot die tijd krijg je de algemene ideeën."))
    : nearCity() && !mine.some((x) => x.city === city) ? T("Er ") + (mine.length === 1 ? T("zit 1 tip") : T("zitten ") + mine.length + T(" tips")) + T(" uit ") + nearCity() + T(", vlak bij ") + city + T(", in het potje. Ze komen voorbij als je op Verras me tikt.")
    : T("Er ") + (mine.length === 1 ? T("zit 1 tip") : T("zitten ") + mine.length + T(" tips")) + T(" uit ") + city + T(" in het potje. Ze komen voorbij als je op Verras me tikt.");
  renderPotje();
}
/* kan deze tip op die dag? (openingsdagen en seizoen die de beheerder heeft ingevuld) */
function inSeason(x, k) {
  if (!x.season_from || !x.season_to) return true;
  const m = Number(k.slice(5, 7));
  return x.season_from <= x.season_to ? m >= x.season_from && m <= x.season_to : m >= x.season_from || m <= x.season_to;
}
const openOn = (x, k) => (!x.open_days || !x.open_days.length || x.open_days.includes(parse(k).getDay())) && inSeason(x, k);
function firstOpenDay(x) { let k = nextSaturday(); for (let i = 0; i < 21; i++) { if (openOn(x, k)) return k; k = addDays(k, 1); } return nextSaturday(); }
const bookUrl = (x) => safeUrl(x.booking_url) || safeUrl(x.url);
function renderTipWarn() {
  const W = $("tipWarn"); const x = form.tip; W.textContent = ""; W.hidden = true;
  if (!x || form.editEv) return;
  const d = $("fDate").value; const closed = d && !openOn(x, d);
  if (!closed && !x.needs_booking) return;
  W.hidden = false;
  if (closed) W.appendChild(el("div", "tw-bad", T("Let op: op deze dag kan dit niet. Kies een andere dag.")));
  if (x.needs_booking) {
    W.appendChild(el("div", null, T("Hiervoor moet je reserveren. Doe dat eerst, zodat jullie niet voor niets gaan.")));
    const u = bookUrl(x);
    if (u) { const a = el("a", "mini", T("Reserveer eerst")); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; W.appendChild(a); }
  }
}
function planTip(x) {
  openAdd({ title: x.title, emoji: x.emoji, who: "samen", date: firstOpenDay(x), all_day: false, start_time: "19:00", end_time: "", note: x.business ? T("Bij ") + x.business : "" });
  form.tipId = x.id; form.tip = x; renderTipWarn();
}
async function setBooked(id, v) {
  const { error } = await sb.rpc("set_plan_booked", { p_id: id, p_booked: v });
  if (error) return toast(T("Dat lukte niet"), T("Controleer je internet."));
  loadEvents();
}

/* beheer (alleen de beheerder) */
const fMonthName = new Intl.DateTimeFormat(LOCALE, { month: "long" });
function statsFor(id) {
  const now = new Date(); const m = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-01";
  const rows = tipStats.filter((s) => s.tip_id === id);
  const sum = (list) => list.reduce((a, s) => ({ shown: a.shown + s.shown, planned: a.planned + s.planned, approved: a.approved + s.approved, couples: a.couples + (s.couples || 0) }), { shown: 0, planned: 0, approved: 0, couples: 0 });
  return { month: sum(rows.filter((s) => s.month === m)), total: sum(rows) };
}
function renderAdmin() {
  if (!me || !isAdmin || view !== "admin") return;
  $("adminMonth").textContent = T("Cijfers van ") + fMonthName.format(new Date()) + T(" en totaal");
  const S = $("adminSum"); S.textContent = ""; $("adminCities").textContent = "";
  // ideeën van mensen die daar zelf ja op zeiden, per titel opgeteld
  const AI = $("adminIdeas"); AI.textContent = "";
  if (!adminIdeas.length) AI.appendChild(el("p", "hint", T("Nog geen ideeën. Je ziet hier alleen wat mensen met toestemming delen.")));
  adminIdeas.forEach((x) => {
    const r = el("div", "idea"); r.appendChild(el("span", "ie", x.emoji || "💡"));
    const t = el("span", "it"); t.appendChild(el("span", null, x.title)); t.appendChild(el("small", null, x.n + "× · " + (x.solo ? T("Alleen") : T("Stellen")))); r.appendChild(t);
    const a = el("span", "ia"), b = el("button", "mini", T("Maak tip")); b.type = "button";
    b.onclick = () => { resetTipForm(); $("tTitle").value = x.title; $("tEvery").checked = true; $("tCity").value = ""; $("tAud").value = x.solo ? "solo" : "duo"; $("tipForm").scrollIntoView({ behavior: "smooth", block: "start" }); };
    a.appendChild(b); r.appendChild(a); AI.appendChild(r);
  });
  if (adminSum) {
    const sc = (a, label) => { const d = el("div", "stat"); d.appendChild(el("b", null, a)); d.appendChild(el("span", null, label)); return d; };
    S.append(sc(adminSum.people == null ? "–" : adminSum.people, T("mensen")), sc(adminSum.couples, T("agenda's")), sc(adminSum.full, T("stellen, compleet")), sc(adminSum.solo || 0, T("alleen")), sc(adminSum.waiting || 0, T("wacht op partner")), sc(adminSum.tip_plans, T("tips ingepland deze maand")), sc(tips.filter((x) => x.sponsored && x.active && !expired(x)).length, T("betaalde plekken")), sc(adminSum.shares || 0, T("keer gedeeld deze maand")), sc(adminSum.share_signups || 0, T("nieuwe stellen via delen")), sc(adminSum.opens || 0, T("keer geopend door anderen") + (adminSum.opens_since ? T(", sinds ") + new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" }).format(parse(adminSum.opens_since)) : "")), sc(adminSum.opens_week || 0, T("keer geopend, laatste 7 dagen")), sc(adminSum.opens_today || 0, T("keer geopend vandaag")));
    S.append(sc(adminSum.active_today || 0, T("mensen actief vandaag")), sc(adminSum.active_3 || 0, T("mensen actief, laatste 3 dagen")), sc(adminSum.active_7 || 0, T("mensen actief, laatste 7 dagen") + (adminSum.active_since ? T(", geteld sinds ") + new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" }).format(parse(adminSum.active_since)) : "")));
    const pageName = { start: T("startpagina"), "gedeelde-agenda": T("gedeelde agenda"), gezinsagenda: T("gezinsagenda"), datumprikker: T("datumprikker"), "co-ouderschap": T("co-ouders") };
    S.append(sc(adminSum.visits || 0, T("bezoeken aan de website") + (adminSum.visits_since ? T(", sinds ") + new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" }).format(parse(adminSum.visits_since)) : "")), sc(adminSum.visits_week || 0, T("bezoeken, laatste 7 dagen")), sc(adminSum.visits_today || 0, T("bezoeken vandaag")));
    let av = $("adminVisits"); if (!av) { av = el("p", "hint"); av.id = "adminVisits"; $("adminCities").insertAdjacentElement("afterend", av); }
    av.textContent = (adminSum.visits_pages || []).length ? T("Website per pagina (7 dagen / totaal): ") + adminSum.visits_pages.map((x) => (pageName[x.page] || x.page) + " " + (x.week || 0) + " / " + x.total).join(" · ") + T(". Zonder zoekmachines en zonder mensen die al een account hebben.") : T("Website: nog geen bezoeken geteld.");
    $("adminCities").textContent = (adminSum.cities || []).map((x) => x.city + " " + x.n).join(" · ") + (adminMissing.length ? " — " + T("Nog zonder tips in de buurt: ") + adminMissing.map((x) => x.place + " " + x.n).join(" · ") : "");
  }
  const L = $("adminList"); L.textContent = "";
  if (!tipsLoaded) { L.appendChild(el("div", "empty", T("Laden…"))); return; }
  if (!tips.length) { L.appendChild(el("div", "empty", T("Nog geen tips. Voeg hierboven de eerste toe."))); return; }
  const withStats = tips.map((x) => ({ x, s: statsFor(x.id) })).sort((a, b) => (b.s.month.planned - a.s.month.planned) || (b.s.total.planned - a.s.total.planned) || a.x.title.localeCompare(b.x.title, LANG));
  withStats.forEach(({ x, s }) => {
    const c = el("div", "admintip" + (x.active ? "" : " off"));
    const head = el("div", "ath"); head.appendChild(el("span", "ie", x.emoji));
    const t = el("span", "it"); t.appendChild(el("span", null, x.title));
    const sm = el("small", null, [x.business, x.everywhere ? T("Overal") : x.city].filter(Boolean).join(" · "));
    if (x.sponsored) sm.appendChild(el("span", "spons", T("Gesponsord")));
    if (!x.active) sm.appendChild(el("span", "spons off", T("Verborgen")));
    t.appendChild(sm);
    const rate = s.total.shown ? Math.round((s.total.planned / s.total.shown) * 100) + "%" : "–";
    const pay = !x.sponsored ? T("gratis vermelding") : !x.paid_until ? T("betaald, geen einddatum") : (expired(x) ? T("verlopen op ") : T("betaald t/m ")) + fDM.format(parse(x.paid_until));
    t.appendChild(el("small", null, (x.audience === "solo" ? T("Alleen") : x.audience === "both" ? T("Allebei") : T("Stellen")) + (x.needs === "kid" ? " · " + T("met kind") : x.needs === "dog" ? " · " + T("met hond") : "") + " · " + (x.adult ? CATS.intiem[1] : CATS[x.category] ? CATS[x.category][1] : T("Overig")) + " · " + T("ingepland na tonen: ") + rate + " · " + pay));
    if (expired(x)) c.classList.add("off");
    head.appendChild(t); c.appendChild(head);
    const g = el("div", "statgrid");
    const cell = (label, a, b) => { const d = el("div", "stat"); d.appendChild(el("b", null, a)); d.appendChild(el("span", null, label)); d.appendChild(el("small", null, T("totaal ") + b)); return d; };
    g.append(cell(T("getoond"), s.month.shown, s.total.shown), cell(T("ingepland"), s.month.planned, s.total.planned), cell(T("goedgekeurd"), s.month.approved, s.total.approved), cell(T("stellen"), s.month.couples, s.total.couples));
    c.appendChild(g);
    const a = el("div", "actions");
    const b = (cls, txt, fn) => { const k = el("button", "mini " + cls, txt); k.type = "button"; k.onclick = fn; return k; };
    if (confirmTip === x.id) a.append(b("danger", T("Ja, verwijder met cijfers"), () => deleteTip(x.id)), b("", T("Nee"), () => { confirmTip = null; renderAdmin(); }));
    else a.append(b("", T("Aanpassen"), () => editTip(x)), b("", x.active ? T("Verbergen") : T("Weer tonen"), () => toggleTip(x)), b("danger", T("Verwijderen"), () => { confirmTip = x.id; renderAdmin(); }));
    c.appendChild(a); L.appendChild(c);
  });
}
let tipDays = [0, 1, 2, 3, 4, 5, 6];
const fWd = new Intl.DateTimeFormat(LOCALE, { weekday: "short" }), fMon = new Intl.DateTimeFormat(LOCALE, { month: "long" });
[1, 2, 3, 4, 5, 6, 0].forEach((d) => {
  const b = el("button", null, fWd.format(new Date(2024, 0, d === 0 ? 7 : d))); b.type = "button"; b.dataset.d = d;
  b.onclick = () => { tipDays = tipDays.includes(d) ? tipDays.filter((x) => x !== d) : [...tipDays, d]; syncTipDays(); };
  $("tDays").appendChild(b);
});
["tFrom", "tTo"].forEach((id) => { for (let m = 1; m <= 12; m++) { const o = el("option", null, fMon.format(new Date(2024, m - 1, 1))); o.value = m; $(id).appendChild(o); } });
function syncTipDays() { $("tDays").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", tipDays.includes(Number(b.dataset.d)))); }
syncTipDays();
function resetTipForm() {
  tipEditId = null; $("tipForm").reset(); $("tCity").value = city || "Amsterdam"; tipDays = [0, 1, 2, 3, 4, 5, 6]; syncTipDays();
  $("tipFormH").textContent = T("Nieuwe tip"); $("tipSave").textContent = T("Tip toevoegen"); $("tipCancel").hidden = true; $("tipErr").hidden = true;
}
function editTip(x) {
  tipEditId = x.id; $("tTitle").value = x.title; $("tBusiness").value = x.business; $("tCity").value = x.city; $("tDesc").value = x.description; $("tUrl").value = x.url; $("tSponsored").checked = x.sponsored; $("tCat").value = x.category || "overig"; $("tPaid").value = x.paid_until || "";
  $("tEvery").checked = !!x.everywhere; $("tAdult").checked = !!x.adult; $("tAud").value = x.audience || "duo"; $("tNeeds").value = x.needs || ""; $("tTitleEn").value = x.title_en || ""; if (x.everywhere) $("tCity").value = "";
  $("tBook").checked = !!x.needs_booking; $("tBookUrl").value = x.booking_url || ""; $("tFrom").value = x.season_from || ""; $("tTo").value = x.season_to || ""; tipDays = x.open_days && x.open_days.length ? x.open_days.slice() : [0, 1, 2, 3, 4, 5, 6]; syncTipDays();
  $("tipFormH").textContent = T("Tip aanpassen"); $("tipSave").textContent = T("Opslaan"); $("tipCancel").hidden = false; $("tipErr").hidden = true;
  try { $("tipForm").scrollIntoView({ block: "start", behavior: "smooth" }); } catch {}
}
$("tipCancel").onclick = resetTipForm;
$("adminBack").onclick = () => setView("wij");
$("tipForm").onsubmit = async (e) => {
  e.preventDefault();
  const err = (m) => { $("tipErr").textContent = m; $("tipErr").hidden = false; };
  const title = $("tTitle").value.trim(), cityV = $("tCity").value.trim(), url = $("tUrl").value.trim();
  if (!title) return err(T("Vul in wat het idee is."));
  const every = $("tEvery").checked;
  if (!cityV && !every) return err(T("Vul de plaats in."));
  if (url && !/^https:\/\//.test(url)) return err(T("Een website moet beginnen met https://"));
  const bUrl = $("tBookUrl").value.trim();
  if (bUrl && !/^https:\/\//.test(bUrl)) return err(T("Een website moet beginnen met https://"));
  if (!tipDays.length) return err(T("Kies minstens één dag waarop het kan."));
  const sf = Number($("tFrom").value) || null, st = Number($("tTo").value) || null;
  if (!!sf !== !!st) return err(T("Kies bij het seizoen een begin- en een eindmaand, of laat beide leeg."));
  const row = { title, city: every ? "*" : cityV, everywhere: every, adult: $("tAdult").checked, audience: $("tAud").value, needs: $("tNeeds").value || null, title_en: $("tTitleEn").value.trim(), business: $("tBusiness").value.trim(), description: $("tDesc").value.trim(), url, sponsored: $("tSponsored").checked, category: $("tCat").value, paid_until: $("tSponsored").checked && $("tPaid").value ? $("tPaid").value : null,
    needs_booking: $("tBook").checked, booking_url: bUrl, open_days: tipDays.length === 7 ? null : tipDays.slice().sort(), season_from: sf, season_to: st };
  $("tipSave").disabled = true;
  const q = tipEditId ? sb.from("tips").update(row).eq("id", tipEditId) : sb.from("tips").insert({ ...row, emoji: ideaEmoji(title + " " + row.description) });
  const { error } = await q; $("tipSave").disabled = false;
  if (error) return err(T("Opslaan lukte niet. Controleer je internet."));
  toast(tipEditId ? T("Tip aangepast") : T("Tip toegevoegd"), cityV); resetTipForm(); loadTips();
};
async function toggleTip(x) { const { error } = await sb.from("tips").update({ active: !x.active }).eq("id", x.id); if (error) return toast(T("Dat lukte niet"), T("Controleer je internet.")); loadTips(); }
async function deleteTip(id) { confirmTip = null; const { error } = await sb.from("tips").delete().eq("id", id); if (error) return toast(T("Verwijderen lukte niet"), T("Controleer je internet.")); loadTips(); }

/* ---------- push notifications ---------- */
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); // iPad meldt zich als Mac
const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const pushSupported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
let swReg = null;
let pushBusy = false;
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((r) => { swReg = r; refreshPushCard(); r.update().catch(() => {}); }).catch(() => {});
  // a new version took over: reload once so page and code match
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && swReg) swReg.update().catch(() => {}); });
  navigator.serviceWorker.addEventListener("message", (e) => { if (e.data === "open-requests") setView("req"); if (e.data === "open-wij") setView("wij"); });
}
function b64ToUint8(b64) { const p = "=".repeat((4 - (b64.length % 4)) % 4); const raw = atob((b64 + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from([...raw].map((c) => c.charCodeAt(0))); }
async function currentSub() { try { const r = swReg || (await navigator.serviceWorker.ready); return await r.pushManager.getSubscription(); } catch { return null; } }
let pushOn = false;
async function refreshPushCard() {
  if (!me) return;
  let on = false;
  if (pushSupported && Notification.permission === "granted") {
    const sub = await currentSub();
    if (sub) { on = true; saveSub(sub); }
  }
  pushOn = on;
  $("mPush").textContent = on ? T("Meldingen uitzetten") : T("Meldingen aanzetten");
  $("mTest").hidden = !on;
}
async function saveSub(sub) {
  const j = sub.toJSON();
  await sb.from("devices").upsert({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth }, { onConflict: "endpoint" });
}
function askPermission() {
  // oudere browsers geven het antwoord via een callback in plaats van een promise
  return new Promise((resolve) => {
    let done = false; const fin = (v) => { if (!done) { done = true; resolve(v || Notification.permission); } };
    try { const r = Notification.requestPermission(fin); if (r && r.then) r.then(fin, () => fin()); } catch { fin(); }
    setTimeout(() => fin(), 60000);
  });
}
const withTimeout = (p, ms, label) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(label)), ms))]);
async function activeRegistration() {
  let r = swReg || (await navigator.serviceWorker.getRegistration());
  if (!r) r = await navigator.serviceWorker.register("sw.js", { updateViaCache: "none" });
  swReg = r;
  if (r.active) return r;
  return await withTimeout(navigator.serviceWorker.ready, 10000, T("De app is nog niet klaar met laden"));
}
function pushHelp(title, lines, retry) {
  $("infoH").textContent = title;
  const B = $("infoBody"); B.textContent = ""; lines.forEach((l) => B.appendChild(el("p", "hint", l)));
  $("infoRetry").hidden = !retry;
  $("infoScrim").hidden = false;
}
$("infoClose").onclick = () => { $("infoScrim").hidden = true; };
$("infoScrim").onclick = (e) => { if (e.target === $("infoScrim")) $("infoScrim").hidden = true; };
$("infoRetry").onclick = () => { $("infoScrim").hidden = true; enablePush(); };
async function enablePush() {
  if (pushBusy) return;
  if (isIOS && !standalone) return pushHelp(T("Zet de app eerst op je beginscherm"), [iosAddStep(), T("Open de app daarna vanaf het icoon en zet meldingen aan via je naam rechtsboven.")], false);
  if (!pushSupported) return pushHelp(T("Meldingen werken hier niet"), [T("Open de app in Chrome of Samsung Internet, of vanaf het icoon op je startscherm.")], false);
  pushBusy = true; toast(T("Meldingen aanzetten…"), "", null, 2500);
  const HOW = T("Zo zet je ze aan: houd het app-icoon op je startscherm ingedrukt, tik op App-info (ⓘ), kies Meldingen en zet ze aan. Tik daarna op Opnieuw proberen.");
  let step = T("toestemming vragen");
  try {
    const perm = await askPermission();
    if (perm === "denied") return pushHelp(T("Meldingen zijn geblokkeerd"), [T("Je telefoon of je browser staat meldingen voor deze app niet toe."), HOW, T("Staan ze daar al aan? Open dan okiduo.com in Chrome, tik op het icoontje links van het adres, kies Machtigingen en zet Meldingen op toestaan. Tik daarna hier op Opnieuw proberen.")], true);
    if (perm !== "granted") return pushHelp(T("Je telefoon vroeg niet om toestemming"), [T("Dat gebeurt als de vraag eerder is weggetikt."), HOW], true);
    step = T("app klaarzetten");
    const r = await activeRegistration();
    step = T("sleutel ophalen");
    const { data, error } = await withTimeout(sb.functions.invoke("okiduo-notify", { method: "GET" }), 15000, T("Geen antwoord van de server"));
    if (error || !data?.publicKey) throw new Error(error?.message || T("Geen sleutel ontvangen"));
    step = T("aanmelden bij de meldingsdienst");
    let sub = await r.pushManager.getSubscription();
    if (!sub) sub = await withTimeout(r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToUint8(data.publicKey) }), 20000, T("De meldingsdienst van je telefoon reageert niet"));
    step = T("opslaan");
    const s = sub.toJSON();
    const { error: e2 } = await sb.from("devices").upsert({ endpoint: s.endpoint, p256dh: s.keys.p256dh, auth: s.keys.auth }, { onConflict: "endpoint" });
    if (e2) throw new Error(e2.message);
    step = T("testmelding sturen");
    const t = await sb.functions.invoke("okiduo-notify", { body: { test: true } });
    if (t.error || !t.data?.sent) toast(T("Meldingen staan aan"), T("De testmelding kon niet worden verstuurd. Probeer hem later via je naam rechtsboven."));
    else toast(T("Meldingen staan aan"), T("Je krijgt nu een testmelding."));
  } catch (e) {
    pushHelp(T("Meldingen aanzetten lukte niet"), [T("Het ging mis bij: ") + step + ".", T("Melding van je telefoon: ") + String((e && e.message) || e).slice(0, 140)], true);
  } finally {
    pushBusy = false; refreshPushCard();
  }
}
/* ---------- als app op de telefoon zetten ---------- */
let installEvt = window.__bip || null;
const isAndroid = /android/i.test(navigator.userAgent);
let installed = false;
function syncInstall() {
  // op een telefoon altijd aanbieden zolang hij niet als app draait; op de computer alleen als de browser het kan
  const show = !standalone && !installed && (!!installEvt || isIOS || isAndroid);
  $("installBtn").hidden = !show; $("mInstall").hidden = !show; $("landInstall").hidden = !show;
  $("installCard").hidden = !(show && me && (isIOS || isAndroid) && !ls.get("ok-install-later"));
}
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; syncInstall(); });
window.addEventListener("appinstalled", () => { installEvt = null; installed = true; syncInstall(); });
async function doInstall() {
  $("menu").hidden = true;
  if (installEvt) { const ev = installEvt; installEvt = null; ev.prompt(); try { await ev.userChoice; } catch {} syncInstall(); return; }
  if (isIOS) return pushHelp(T("Zet Okiduo op je beginscherm"), [iosAddStep(), T("Daarna open je Okiduo vanaf het icoon, net als een gewone app.")], false);
  // Android zonder installatievraag: meestal geopend in het venster van een andere app
  pushHelp(T("Installeer Okiduo via Chrome"), [T("Installeren als app kan alleen vanuit Chrome zelf. Tik hieronder om deze pagina in Chrome te openen en tik daar opnieuw op installeren."), T("Zit je al in Chrome? Tik dan rechtsboven op de drie puntjes en kies App installeren.")], false);
  const a = el("a", "btn primary", T("Open in Chrome")); a.href = "intent://" + location.host + location.pathname + "#Intent;scheme=https;package=com.android.chrome;end";
  a.style.cssText = "display:block;text-align:center;text-decoration:none;margin-top:6px"; $("infoBody").appendChild(a);
}
$("installBtn").onclick = doInstall; $("landInstall").onclick = doInstall; $("installCardBtn").onclick = doInstall;
$("installLater").onclick = () => { ls.set("ok-install-later", "1"); syncInstall(); }; $("mInstall").onclick = doInstall;
syncInstall();

async function disablePush() {
  await unsubscribePush();
  toast(T("Meldingen staan uit"), T("Aanzetten kan weer via je naam rechtsboven."));
  refreshPushCard();
}

async function unsubscribePush() {
  const sub = await currentSub();
  if (sub) { try { await sb.from("devices").delete().eq("endpoint", sub.endpoint); await sub.unsubscribe(); } catch {} }
}

// het date-potje onthoudt of het open of dicht stond
try { if (ls.get("ok-jar-closed") === "1") $("jarWrap").open = false; } catch {}
try { if (ls.get("ok-days-closed") === "1") $("daysWrap").open = false; } catch {}
$("daysWrap").addEventListener("toggle", () => ls.set("ok-days-closed", $("daysWrap").open ? "" : "1"));
$("jarWrap").addEventListener("toggle", () => ls.set("ok-jar-closed", $("jarWrap").open ? "" : "1"));
