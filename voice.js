// Okiduo: één zin omzetten naar een afspraak. Draait helemaal op het toestel; er gaat niets naar een server.
// Herkent Nederlands en een beetje Engels: dag, datum, tijd, hele dag, voor/met wie, plaats en een passend plaatje.
const NL_DAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const EN_DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const MONTHS = { januari: 1, jan: 1, january: 1, februari: 2, feb: 2, february: 2, maart: 3, mrt: 3, march: 3, mar: 3, april: 4, apr: 4, mei: 5, may: 5, juni: 6, jun: 6, june: 6, juli: 7, jul: 7, july: 7, augustus: 8, aug: 8, august: 8, september: 9, sep: 9, sept: 9, oktober: 10, okt: 10, october: 10, oct: 10, november: 11, nov: 11, december: 12, dec: 12 };
const MON_RE = Object.keys(MONTHS).sort((a, b) => b.length - a.length).join("|");
const DAY_RE = [...NL_DAYS, ...EN_DAYS].join("|");
const EMO = [
  [/etentje|eten|diner|dinner|restaurant|lunch|pizza|sushi|pasta|brunch/, "🍝"], [/bioscoop|film|movie|cinema|netflix/, "🎬"],
  [/verjaardag|jarig|birthday/, "🎂"], [/feest|borrel|party|feestje|vrijmibo/, "🎉"], [/koffie|coffee|thee/, "☕"],
  [/boodschappen|supermarkt|groceries|ikea|winkelen|shoppen/, "🛒"], [/sport|gym|hardlopen|rennen|fitness|yoga|zwemmen|voetbal|padel|tennis|run\b/, "🏃"],
  [/wijn|drankje|drinks|bier|cocktail/, "🍷"], [/vakantie|vlucht|vliegen|weekendje weg|holiday|trip|reis/, "✈️"],
  [/tandarts|dokter|huisarts|ziekenhuis|dentist|doctor|fysio/, "🩺"], [/schoonma|cleaner/, "🧹"], [/oppas|babysit/, "🧸"],
  [/kapper|haar knippen|hairdresser/, "💇"], [/dierenarts|vet\b/, "🐾"], [/date|romantisch|uit eten met/, "💛"],
 [/klussen|verhuizen|verbouw/, "🔨"], [/concert|festival|muziek/, "🎵"],
  [/museum|expositie|theater|voorstelling/, "🎭"], [/wandelen|wandeling|strand|natuur|fietsen|walk/, "🌳"], [/werk|meeting|vergadering|work/, "💼"],
];
const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const addD = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; };
const dayIdx = (w) => { const i = NL_DAYS.indexOf(w); return i >= 0 ? i : EN_DAYS.indexOf(w); };

// people: [{ slot, names: ["sofie"] }], me: "p1", partner: "p2" (of null bij alleen)
export function parseSpoken(input, { people = [], me = "p1", partner = null, now = new Date() } = {}) {
  let w = " " + String(input || "").replace(/\s+/g, " ").trim() + " ";
  const out = {};
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const take = (re) => { const m = w.match(re); if (m) w = w.slice(0, m.index) + " " + w.slice(m.index + m[0].length); return m; };
  const lc = () => w.toLowerCase();
  let pm = false, am = false;

  // hele dag / dagdelen
  if (take(/\s(de )?hele dag\s|\sall day\s/i)) out.allDay = true;
  if (take(/\svanavond\s|\stonight\s/i)) { out.date = ymd(today); pm = true; }
  if (take(/\svanmiddag\s|\sthis afternoon\s/i)) { out.date = ymd(today); pm = true; }
  if (take(/\svanochtend\s|\svanmorgen\s|\sthis morning\s/i)) { out.date = ymd(today); am = true; }
  if (take(/\s('s avonds|s avonds|in de avond|avond|evening|'s middags|s middags|middag|afternoon|pm)\s/i)) pm = true;
  if (take(/\s('s ochtends|s ochtends|'s morgens|s morgens|ochtend|morning|am)\s/i)) am = true;

  // datums
  const year = (m, d) => { let y = today.getFullYear(); if (new Date(y, m - 1, d) < today) y++; return y; };
  let m;
  if ((m = take(new RegExp("\\s(?:van\\s+|from\\s+)?(\\d{1,2})(?:e|ste|de)?\\s+(?:tot(?: en met)?|t/m|tm|-|–|to|until)\\s+(\\d{1,2})(?:e|ste|de)?\\s+(" + MON_RE + ")\\.?(?:\\s+(\\d{4}))?\\s", "i")))) {
    const mo = MONTHS[m[3].toLowerCase()], y = m[4] ? Number(m[4]) : year(mo, Number(m[1]));
    out.date = ymd(new Date(y, mo - 1, Number(m[1]))); out.end = ymd(new Date(y, mo - 1, Number(m[2]))); out.allDay = true;
  } else if ((m = take(new RegExp("\\s(?:op\\s+|on\\s+)?(?:(?:" + DAY_RE + ")\\s+)?(\\d{1,2})(?:e|ste|de|st|nd|rd|th)?\\s+(" + MON_RE + ")\\.?(?:\\s+(\\d{4}))?\\s", "i")))) {
    const mo = MONTHS[m[2].toLowerCase()], y = m[3] ? Number(m[3]) : year(mo, Number(m[1]));
    out.date = ymd(new Date(y, mo - 1, Number(m[1])));
  } else if ((m = take(/\s(?:op\s+|on\s+)?(\d{1,2})[-/](\d{1,2})(?:[-/](\d{2,4}))?\s/i))) {
    const d = Number(m[1]), mo = Number(m[2]); if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) { const y = m[3] ? (m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3])) : year(mo, d); out.date = ymd(new Date(y, mo - 1, d)); }
  }
  if (!out.date && (m = take(new RegExp("\\s(?:van\\s+|from\\s+)?(" + DAY_RE + ")\\s+(?:tot(?: en met)?|t/m|tm|to|until|-)\\s+(" + DAY_RE + ")\\s", "i")))) {
    const a = dayIdx(m[1].toLowerCase()), b = dayIdx(m[2].toLowerCase());
    const s = addD(today, (a - today.getDay() + 7) % 7); out.date = ymd(s); out.end = ymd(addD(s, (b - a + 7) % 7 || 7)); out.allDay = true;
  }
  if (!out.date && take(/\s(dit weekend|in het weekend|het weekend|this weekend|weekend)\s/i)) {
    const s = addD(today, (6 - today.getDay() + 7) % 7); out.date = ymd(s); out.end = ymd(addD(s, 1)); out.allDay = out.allDay ?? !/\d/.test(w);
  }
  if (!out.date && (m = take(new RegExp("\\s(?:op\\s+|on\\s+)?(volgende week|next week|aanstaande|komende|next|deze|this)?\\s*(" + DAY_RE + ")\\s", "i")))) {
    const t = dayIdx(m[2].toLowerCase()); let n = (t - today.getDay() + 7) % 7;
    const q = (m[1] || "").toLowerCase();
    if (q === "volgende week" || q === "next week") { const mon = addD(today, -((today.getDay() + 6) % 7) + 7); out.date = ymd(addD(mon, (t + 6) % 7)); }
    else out.date = ymd(addD(today, n));
  }
  if (!out.date && take(/\s(overmorgen|day after tomorrow)\s/i)) out.date = ymd(addD(today, 2));
  if (!out.date && take(/\s(morgen|tomorrow)\s/i)) out.date = ymd(addD(today, 1));
  if (!out.date && take(/\s(vandaag|today)\s/i)) out.date = ymd(today);
  if (!out.date && (m = take(/\s(?:over|in)\s+(\d{1,2})\s+(dagen|days|weken|weeks)\s/i))) out.date = ymd(addD(today, Number(m[1]) * (/^w/i.test(m[2]) ? 7 : 1)));
  if (!out.date && (m = take(/\s(?:op\s+)?de\s+(\d{1,2})(?:e|ste|de)\s/i))) { const d = Number(m[1]); let x = new Date(today.getFullYear(), today.getMonth(), d); if (x < today) x = new Date(today.getFullYear(), today.getMonth() + 1, d); out.date = ymd(x); }

  // tijden
  const hm = (h, mi) => { h = Number(h); mi = Number(mi || 0); if (h > 24 || mi > 59) return null; return { h, mi }; };
  let st = null, en = null;
  const word = (re, f) => { const x = take(re); if (x) return f(x); return null; };
  const rel = (str) => {
    let x;
    if ((x = str.match(/^half\s+(\d{1,2})$/i))) return hm((Number(x[1]) + 23) % 24 || 24, 30);
    if ((x = str.match(/^kwart over (?:half\s+)?(\d{1,2})$/i))) return /half/i.test(str) ? hm((Number(x[1]) + 23) % 24, 45) : hm(x[1], 15);
    if ((x = str.match(/^kwart voor (?:half\s+)?(\d{1,2})$/i))) return /half/i.test(str) ? hm((Number(x[1]) + 23) % 24, 15) : hm((Number(x[1]) + 23) % 24, 45);
    if ((x = str.match(/^(\d{1,2})(?:[:.](\d{2}))?\s*(?:uur|u|h|o'clock)?\s*(am|pm)?$/i))) { const r = hm(x[1], x[2]); if (r && x[3]) { if (/pm/i.test(x[3]) && r.h < 12) r.h += 12; if (/am/i.test(x[3]) && r.h === 12) r.h = 0; r.fixed = true; } return r; }
    return null;
  };
  const T1 = "(half\\s+\\d{1,2}|kwart (?:over|voor) (?:half\\s+)?\\d{1,2}|\\d{1,2}(?:[:.]\\d{2})?\\s*(?:uur|u|h|o'clock)?\\s*(?:am|pm)?)";
  if ((m = take(new RegExp("\\s(?:van|from|om|at)?\\s*" + T1 + "\\s+(?:tot|-|–|to|until|till)\\s+" + T1 + "\\s", "i")))) { st = rel(m[1].trim()); en = rel(m[2].trim()); }
  if (!st && (m = take(new RegExp("\\s(?:om|at|vanaf|from)\\s+" + T1 + "\\s", "i")))) st = rel(m[1].trim());
  if (!st && (m = take(/\s(half\s+\d{1,2}|kwart (?:over|voor) (?:half\s+)?\d{1,2})\s/i))) st = rel(m[1].trim());
  if (!st && (m = take(/\s(\d{1,2}[:.]\d{2}|\d{1,2}\s*(?:uur|pm|am))\s/i))) st = rel(m[1].trim());
  if (!en && (m = take(new RegExp("\\s(?:tot|until|till)\\s+" + T1 + "\\s", "i")))) en = rel(m[1].trim());
  const eve = /etentje|uit eten|diner|dinner|bioscoop|film|movie|borrel|feest|party|concert|theater|voorstelling|drankje|drinks|date/i.test(input);
  const fix = (t) => { if (!t || t.fixed) return t; if ((pm || (eve && !am && t.h >= 8)) && t.h < 12) t.h += 12; else if (!am && t.h >= 1 && t.h <= 7) t.h += 12; return t; };
  st = fix(st); if (en) { en = fix(en); if (st && en.h * 60 + en.mi <= st.h * 60 + st.mi && en.h < 12) en.h += 12; }
  if (st) { out.start = pad(st.h % 24) + ":" + pad(st.mi); out.allDay = false; if (en) out.endTime = pad(en.h % 24) + ":" + pad(en.mi); }
  else if (out.date && out.allDay === undefined) out.allDay = true;

  // voor wie / met wie
  const nm = (p) => p.names.filter(Boolean).map((x) => x.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const plus = [];
  if (take(/\s(samen|together|met z'?n tweeën|met ons tweeën)\s/i)) out.who = "samen";
  for (const p of people) {
    const re = nm(p); if (!re) continue;
    if (p.slot === partner) {
      if ((m = take(new RegExp("\\s(met|with|en)\\s+(" + re + ")\\s", "i")))) out.who = "samen";
      else if ((m = take(new RegExp("\\s(voor|for)\\s+(" + re + ")\\s", "i")))) out.who = partner;
      else if ((m = take(new RegExp("\\s(" + re + ")\\s+(moet|heeft|gaat|has|is)\\s", "i")))) out.who = partner;
    } else if (/^m/.test(p.slot)) {
      if ((m = take(new RegExp("\\s(voor|for)\\s+(" + re + ")\\s", "i")))) { if (!out.who) out.who = p.slot; else plus.push(p.slot); }
      else if ((m = w.match(new RegExp("\\s(" + re + ")\\s", "i")))) {
        if (!out.who && w.trim().toLowerCase().startsWith(m[1].toLowerCase())) { out.who = p.slot; take(new RegExp("\\s(" + re + ")\\s", "i")); }
        else plus.push(p.slot);
      }
    }
  }
  if (!out.who && take(/\s(alleen ik|voor mij|voor mezelf|ik alleen|for me|just me)\s/i)) out.who = me;
  if (plus.length) out.plus = [...new Set(plus)].filter((x) => x !== out.who);

  // plaats: wat na 'in', 'bij', 'naar' of 'at' komt, aan het eind van de zin
  if ((m = take(/\s(?:in|bij|at)\s+(?!de avond|de ochtend|de middag|het weekend)([^\s].{1,60}?)\s*$/i)) || (m = take(/\s(?:naar|to)\s+([A-ZÀ-Ý][^\s]*(?:\s.{0,50}?)?)\s*$/))) {
    const pl = m[1].trim().replace(/[.,!?]+$/, "");
    if (pl && !/^(de|het|een|the|a)$/i.test(pl)) out.place = pl.charAt(0).toUpperCase() + pl.slice(1);
  }

  // wat er overblijft is de titel
  w = w.replace(/\s(naar|to)\s+(de|het|the)\s+/gi, " ").replace(/\s(moet|heeft|gaat)\s/gi, " ");
  let t = w.replace(/\s(ik wil|ik heb|zet|plan|plannen|inplannen|in de agenda|afspraak|een afspraak|we gaan|wij gaan|gaan we|we hebben|op|om|van|tot|en|add|schedule|an?|appointment)(?=\s)/gi, " ").replace(/\s+/g, " ").trim().replace(/^[,.\-–]+|[,.\-–]+$/g, "").trim();
  if (t) out.title = (t.charAt(0).toUpperCase() + t.slice(1)).slice(0, 80);
  const all = (String(input) + " ").toLowerCase();
  for (const [re, e] of EMO) if (re.test(all)) { out.emoji = e; break; }
  return out;
}
