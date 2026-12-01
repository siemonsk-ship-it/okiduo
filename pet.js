// Okiduo: de liefdesmascotte van een stel. Eigen ontwerp: een mollig hartje met grote ogen.
// Kleurt mee met de twee partnerkleuren (--p1 naar --p2) en het accent voor samen (--samen).
// stage: "ei" | "baby" | "kind" | "groot"
// mood:  "blij" | "tevreden" | "nieuwsgierig" | "honger" | "sip" | "slaap" | "kusje" | "giechel"
// look:  {x, y} tussen -1 en 1: waar de ogen heen kijken
let uidN = 0;
const INK = "#2b1f3d";
const heart = (x, y, k, fill = "var(--samen,#ff7a1a)", extra = "") =>
  `<path ${extra} transform="translate(${x} ${y}) scale(${k})" d="M0 3 c-2.600-5.200-10-3-8.400 2.400 C-7.400 9 -3 11.400 0 13.600 c3-2.200 7.400-4.600 8.400-8.200 C10 0 2.600 -2.200 0 3z" fill="${fill}"/>`;

const COLORS = { rood: ["#ff7a6b", "#d7263d"], roze: ["#ffb3d9", "#f0569f"], goud: ["#ffd45c", "#ff9f1c"], mint: ["#8be8c9", "#1fa99a"], paars: ["#c3a8ff", "#7a4be0"] };
const ACC = { kroon: ["👑", 60, 30, 30], pet: ["🧢", 62, 32, 34], strik: ["🎀", 86, 40, 22], bloem: ["🌸", 86, 38, 22] };
export function petSvg({ stage = "kind", mood = "tevreden", hat = false, color = "duo", acc = "geen" } = {}) {
  if (acc === "feesthoed") hat = true;
  const col = COLORS[color], onTop = acc === "kroon" || acc === "pet";
  const look = { x: 0, y: 0 };
  const id = "pg" + (++uidN);
  const g = `url(#${id})`;
  const defs = `<defs><linearGradient id="${id}" x1="0.100" y1="0" x2="0.900" y2="1"><stop offset="0" stop-color="${col ? col[0] : "var(--p1,#2f7bf6)"}"/><stop offset="1" stop-color="${col ? col[1] : "var(--p2,#e6409e)"}"/></linearGradient></defs>`;
  const zz = `<g class="pet-float"><text x="88" y="30" font-size="15" font-weight="800" fill="var(--muted,#8a84a3)" font-family="system-ui">z</text><text x="99" y="19" font-size="10" font-weight="800" fill="var(--muted,#8a84a3)" font-family="system-ui">z</text></g>`;

  if (stage === "ei") {
    const peek = mood === "slaap" ? "" :
      `<path d="M36 62 l8 -7 7 6 8 -7 8 7 7 -6 9 7 v9 H36z" fill="${INK}" opacity=".85"/>` +
      `<circle cx="${52 + look.x * 2}" cy="${67 + look.y}" r="4" fill="#fff"/><circle cx="${69 + look.x * 2}" cy="${67 + look.y}" r="4" fill="#fff"/>` +
      `<g class="pet-look"><circle cx="52.800" cy="67.400" r="2" fill="${INK}"/><circle cx="69.800" cy="67.400" r="2" fill="${INK}"/></g>`;
    return `<svg viewBox="0 0 120 120" class="pet pet-ei pet-${mood}" aria-hidden="true">${defs}<ellipse cx="60" cy="111" rx="22" ry="4.500" fill="#000" opacity=".1"/><g class="pet-body"><path d="M60 22 C81 22 93 51 93 74 C93 96 78 108 60 108 C42 108 27 96 27 74 C27 51 39 22 60 22Z" fill="${g}"/><ellipse cx="46" cy="46" rx="6" ry="11" fill="#fff" opacity=".28" transform="rotate(-22 46 46)"/>${heart(74, 84, 0.700, "#fff", 'opacity=".35"')}${heart(46, 90, 0.500, "#fff", 'opacity=".35"')}${heart(72, 40, 0.450, "#fff", 'opacity=".35"')}${peek}</g>${mood === "slaap" ? zz : ""}${mood === "blij" ? `<g class="pet-float">${heart(98, 26, 0.800)}</g>` : ""}</svg>`;
  }

  const s = stage === "baby" ? 0.640 : stage === "kind" ? 0.840 : 1;
  const tilt = mood === "nieuwsgierig" ? -9 : mood === "giechel" ? 5 : mood === "kusje" ? 6 : 0;
  const squish = mood === "sip" ? "scale(1.030 .940)" : mood === "slaap" ? "scale(1.040 .950)" : "";
  const droop = mood === "sip" ? 40 : mood === "slaap" ? 28 : mood === "honger" ? 14 : mood === "nieuwsgierig" ? -12 : 0;
  const lx = look.x, ly = look.y;

  // grote glimmende ogen
  const eye = (cx, big = 1, lid = 0) => {
    const rx = 7.600 * big, ry = 9.400 * big;
    return `<ellipse cx="${cx}" cy="58" rx="${rx}" ry="${ry}" fill="${INK}"/>` +
      `<g class="pet-look"><circle cx="${cx - 2.400}" cy="54.200" r="${3.300 * big}" fill="#fff"/>` +
      `<circle cx="${cx + 2.800}" cy="61.800" r="${1.600 * big}" fill="#fff" opacity=".9"/></g>` +
      (lid ? `<path d="M${cx - rx - 1} ${58 - ry - 1} h${2 * rx + 2} v${ry * lid} q${-rx - 1} ${4} ${-2 * rx - 2} 0z" fill="${g}"/>` : "");
  };
  const arc = (cx, up) => `<path d="M${cx - 7} ${up ? 60 : 57} q7 ${up ? -9 : 8} 14 0" fill="none" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/>`;
  const eyes = {
    blij: arc(45, true) + arc(75, true),
    tevreden: eye(45) + eye(75),
    nieuwsgierig: eye(45, 1.120) + eye(75, 1.120),
    honger: eye(45, 1.150) + eye(75, 1.150) + `<path d="M36 46 l11 -3" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><path d="M84 46 l-11 -3" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/>`,
    sip: eye(45, 1, 0.900) + eye(75, 1, 0.900) + `<path d="M84 68 c-3.500 5.500 -3.500 9 0 9 s3.500 -3.500 0 -9z" fill="#8fd0ff"/>`,
    slaap: arc(45, false) + arc(75, false),
    kusje: arc(45, true) + eye(75),
    giechel: `<path d="M39 53 l10 5 -10 5" fill="none" stroke="${INK}" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M81 53 l-10 5 10 5" fill="none" stroke="${INK}" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>`,
  }[mood];
  const mouth = {
    blij: `<path d="M52 70 q8 11 16 0z" fill="${INK}"/><path d="M56 75.500 q4 3 8 0 q-4 -2.600 -8 0z" fill="#ff8fa3"/>`,
    tevreden: `<path d="M54 71 q3 4 6 0 q3 4 6 0" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`,
    nieuwsgierig: `<ellipse cx="60" cy="73" rx="3.200" ry="3.800" fill="${INK}"/>`,
    honger: `<ellipse cx="60" cy="73.500" rx="4" ry="4.800" fill="${INK}"/><path d="M64 77 c-2 3.500 -2 6 0 6 s2 -2.500 0 -6z" fill="#8fd0ff"/>`,
    sip: `<path d="M54 76 q6 -5.500 12 0" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>`,
    slaap: `<ellipse cx="60" cy="73" rx="2.600" ry="2" fill="${INK}"/>`,
    kusje: `<path d="M58 70 q5 1.500 0 3.500 q5 1.500 0 3.500" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`,
    giechel: `<path d="M50 68 q10 14 20 0z" fill="${INK}"/><path d="M55 75.500 q5 3.500 10 0 q-5 -3 -10 0z" fill="#ff8fa3"/>`,
  }[mood];
  const blush = mood === "sip" || mood === "slaap" ? 0.300 : 0.650;
  const cheeks = `<ellipse cx="35" cy="70" rx="7" ry="4.400" fill="#ff9ec4" opacity="${blush}"/><ellipse cx="85" cy="70" rx="7" ry="4.400" fill="#ff9ec4" opacity="${blush}"/>`;

  // armpjes: omhoog als hij blij is, voor de mond bij giechelen
  const armUp = mood === "blij" || mood === "kusje" || mood === "giechel";
  const arms = `<ellipse cx="19" cy="${armUp ? 50 : 66}" rx="5.500" ry="8.500" fill="${g}" transform="rotate(${armUp ? -38 : 28} 19 ${armUp ? 50 : 66})"/><ellipse cx="101" cy="${armUp ? 50 : 66}" rx="5.500" ry="8.500" fill="${g}" transform="rotate(${armUp ? 38 : -28} 101 ${armUp ? 50 : 66})"/>`;
  const wings = stage === "groot" ? `<g class="pet-wings" fill="#fff" stroke="${INK}" stroke-opacity=".12" stroke-width="1.500"><path d="M24 58 C4 46 2 66 12 70 C6 74 12 82 26 76Z"/><path d="M96 58 C116 46 118 66 108 70 C114 74 108 82 94 76Z"/></g>` : "";
  const sprout = stage === "baby" || hat || onTop ? "" : `<g transform="rotate(${droop} 60 36)"><path d="M60 37 C60 31 60 27 60 23" stroke="${INK}" stroke-width="2.400" stroke-linecap="round" fill="none"/>${heart(60, 9, 0.850)}</g>`;
  const a = !hat && ACC[acc];
  const wear = a ? `<text x="${a[1]}" y="${a[2]}" font-size="${a[3]}" text-anchor="middle">${a[0]}</text>` : "";
  const party = hat ? `<g transform="rotate(-8 60 30)"><path d="M60 4 L48 34 L72 34Z" fill="var(--samen,#ff7a1a)" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/><path d="M52 24 l14 -6 M50 30 l20 -8" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="60" cy="3" r="4.200" fill="#fff"/></g>` : "";
  const extra = {
    blij: `<g class="pet-float">${heart(101, 20, 0.950)}${heart(16, 26, 0.650)}</g>`,
    tevreden: "",
    nieuwsgierig: `<g class="pet-float"><text x="92" y="30" font-size="24" font-weight="900" fill="var(--samen,#ff7a1a)" font-family="system-ui">?</text></g>`,
    honger: `<g class="pet-float"><ellipse cx="98" cy="22" rx="15" ry="12" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="84" cy="37" r="3" fill="#fff" stroke="${INK}" stroke-width="2"/>${heart(98, 14.500, 0.800)}</g>`,
    sip: "",
    slaap: zz,
    kusje: `<g class="pet-float">${heart(100, 44, 0.900)}${heart(110, 26, 0.550)}</g>`,
    giechel: `<g class="pet-float" stroke="var(--samen,#ff7a1a)" stroke-width="2.600" stroke-linecap="round"><path d="M100 30 l7 -5"/><path d="M103 40 l8 0"/><path d="M20 30 l-7 -5"/><path d="M17 40 l-8 0"/></g>`,
  }[mood];

  return `<svg viewBox="0 0 120 120" class="pet pet-${stage} pet-${mood}" aria-hidden="true">${defs}<ellipse cx="60" cy="112" rx="${26 * s}" ry="4.500" fill="#000" opacity=".1"/>` +
    `<g class="pet-breathe"><g class="pet-body" transform="translate(60 108) scale(${s}) rotate(${tilt}) ${squish} translate(-60 -108)">${wings}` +
    `<ellipse cx="48" cy="105" rx="9" ry="5" fill="${g}"/><ellipse cx="72" cy="105" rx="9" ry="5" fill="${g}"/>${arms}` +
    `<path d="M60 105 C24 82 13 55 25 38 C35 24 54 26 60 39 C66 26 85 24 95 38 C107 55 96 82 60 105Z" fill="${g}" stroke="${g}" stroke-width="7" stroke-linejoin="round"/>` +
    `<ellipse cx="37" cy="42" rx="5" ry="9" fill="#fff" opacity=".28" transform="rotate(32 37 42)"/>` +
    `${sprout}${party}${wear}${cheeks}<g class="pet-eyes">${eyes}</g>${mouth}</g></g>${extra}</svg>`;
}
