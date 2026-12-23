/* ============================================================
   Stjernereisen: planeter, raketten og romvesenene
   Alt er SVG som regnes ut her. Samme tall gir alltid samme tegning.
   ============================================================ */
const STREK = "#1d1a2f";

function planetSvg(i, { s = 120, laast = false, vri = true } = {}) {
  const t = TRINN[i], [a, b, c] = t.f, r = tilfeldig(i * 97 + 5), id = "pl" + i + "s" + s; let inni = "";
  if (t.form === "krater") for (let k = 0; k < 9; k++) { const x = r.hel(12, 88), y = r.hel(14, 86), q = r.hel(4, 11); inni += `<circle cx="${x}" cy="${y}" r="${q}" fill="${b}"/><circle cx="${x + 1.5}" cy="${y + 1.5}" r="${q * .7}" fill="${a}" opacity=".45"/>`; }
  else if (t.form === "flekk") for (let k = 0; k < 7; k++) { const x = r.hel(5, 95), y = r.hel(10, 90); inni += `<path d="M${x} ${y}q${r.hel(6, 14)} ${-r.hel(8, 16)} ${r.hel(16, 26)} ${-r.hel(0, 5)}t${r.hel(-4, 8)} ${r.hel(10, 20)}q${-r.hel(8, 16)} ${r.hel(6, 14)} ${-r.hel(18, 28)} ${r.hel(0, 4)}z" fill="${b}"/>`; }
  else if (t.form === "bolge") for (let k = 0; k < 6; k++) inni += `<path d="M-20 ${12 + k * 16}q15 -9 30 0t30 0 30 0 30 0 30 0" fill="none" stroke="${k % 2 ? c : b}" stroke-width="6" opacity="${k % 2 ? .75 : .85}"/>`;
  else if (t.form === "stripe") for (let k = 0; k < 5; k++) inni += `<path d="M-5 ${10 + k * 19}q55 ${r.hel(6, 16)} 110 0v${r.hel(6, 11)}q-55 ${r.hel(6, 16)} -110 0z" fill="${k % 2 ? c : b}" opacity=".85"/>`;
  else if (t.form === "sprekk") for (let k = 0; k < 6; k++) { let x = r.hel(8, 80), y = r.hel(8, 70), p = `M${x} ${y}`; for (let j = 0; j < 4; j++) { x += r.hel(-9, 16); y += r.hel(3, 14); p += `L${x} ${y}`; } inni += `<path d="${p}" fill="none" stroke="${k % 3 ? b : c}" stroke-width="4" stroke-linejoin="round"/>`; }
  else for (let k = 0; k < 4; k++) inni += `<ellipse cx="50" cy="${18 + k * 22}" rx="60" ry="6" fill="${b}" opacity=".55"/>`;
  const ring = t.form === "ring", bak = ring ? `<ellipse cx="60" cy="60" rx="58" ry="15" transform="rotate(-18 60 60)" fill="none" stroke="${STREK}" stroke-width="13"/><ellipse cx="60" cy="60" rx="58" ry="15" transform="rotate(-18 60 60)" fill="none" stroke="${c}" stroke-width="8"/>` : "", foran = ring ? `<clipPath id="${id}r"><path d="M-6 78L126 36v90h-132z"/></clipPath><g clip-path="url(#${id}r)">${bak}</g>` : "", R = ring ? 40 : 48;
  return `<svg viewBox="-4 -4 128 128" width="${s}" height="${s}" class="planet${laast ? " laast" : ""}" aria-hidden="true">${bak}<clipPath id="${id}"><circle cx="60" cy="60" r="${R}"/></clipPath><circle cx="60" cy="60" r="${R}" fill="${a}"/><g clip-path="url(#${id})"><g class="${vri ? "vri" : ""}" transform="translate(${60 - R} ${60 - R}) scale(${R / 50})">${inni}</g><path d="M60 ${60 + R}A${R} ${R} 0 0 0 ${60 + R} 60A${R} ${R} 0 0 0 ${60 + R * .55} ${60 - R * .83}A${R * 1.15} ${R * 1.15} 0 0 1 ${60 - R * .5} ${60 + R * .86}A${R} ${R} 0 0 0 60 ${60 + R}z" fill="${STREK}" opacity=".2"/></g><circle cx="60" cy="60" r="${R}" fill="none" stroke="${STREK}" stroke-width="4"/>${foran}</svg>`;
}

/* ---------- Raketten ---------- */
// Delene åpnes etter hvor mange stjerner man har. Valget lagres som tall i s.rakett («0,0,0,0»).
const RAKETT = {
  farge: { navn: "Farge", l: [["Rød", "#ff5a45", 0], ["Blå", "#3b82f6", 0], ["Grønn", "#22a559", 5], ["Lilla", "#8b5cf6", 15], ["Rosa", "#ec4899", 30], ["Gull", "#ffc83d", 60], ["Svart", "#2b2840", 100], ["Turkis", "#1fb5a8", 150]] },
  vinge: { navn: "Vinger", l: [["Spisse", 0, 0], ["Runde", 1, 10], ["Store", 2, 40], ["Tårn", 3, 90]] },
  flamme: { navn: "Flamme", l: [["Vanlig", ["#ff9a1f", "#ffd23f"], 0], ["Blå", ["#3b82f6", "#c9f2ff"], 20], ["Rosa", ["#ec4899", "#ffe1f0"], 50], ["Grønn", ["#22a559", "#d8ff8f"], 80], ["Regnbue", ["#8b5cf6", "#ff9a1f"], 200]] },
  merke: { navn: "Merke", l: [["Stjerne", "M0-9l2.6 5.8 6.4.7-4.800 4.300 1.300 6.200L0 3.900-5.500 7l1.300-6.200L-9-3.500l6.400-.7z", 0], ["Hjerte", "M0 8C-12-1-8-9-3.500-8.500 -1-8 0-5 0-5S1-8 3.500-8.500C8-9 12-1 0 8z", 3], ["Lyn", "M3-10L-6 2h5l-2 8 9-12H1z", 25], ["Måne", "M3-9A9 9 0 1 0 8 5 7.500 7.500 0 0 1 3-9z", 45], ["Krone", "M-9 6l-1-12 5.500 5L0-8l4.500 7 5.500-5-1 12z", 120], ["Atom", "M0-2a2 2 0 1 0 .1 0M-9 0a9 3.600 0 1 0 18 0 9 3.600 0 1 0-18 0", 250]] }
};
function rakettSvg(valg = "0,0,0,0", { s = 90, flamme = true, figur } = {}) {
  const n = String(valg).split(",").map(Number), D = RAKETT, [f, v, fl, m] = [D.farge.l[n[0]] || D.farge.l[0], (D.vinge.l[n[1]] || D.vinge.l[0])[1], (D.flamme.l[n[2]] || D.flamme.l[0])[1], (D.merke.l[n[3]] || D.merke.l[0])[1]], w = 3;
  const vinge = [`M34 92L14 124l22-8zM66 92l20 32-22-8z`, `M34 84C10 92 8 112 14 122c6-8 14-10 22-8zM66 84c24 8 26 28 20 38-6-8-14-10-22-8z`, `M36 70L4 108v18l32-12zM64 70l32 38v18l-32-12z`, `M34 92L18 96V66l-5 12v46l23-8zM66 92l16 4V66l5 12v46l-23-8z`][v];
  return `<svg viewBox="0 0 100 160" width="${s * .625}" height="${s}" class="rakett" aria-hidden="true">${flamme ? `<g class="flamme"><path d="M36 118Q34 142 50 158 66 142 64 118z" fill="${fl[0]}" stroke="${STREK}" stroke-width="${w}"/><path d="M43 118q-1 16 7 26 8-10 7-26z" fill="${fl[1]}"/></g>` : ""}
    <path d="${vinge}" fill="${f[1]}" stroke="${STREK}" stroke-width="${w}" stroke-linejoin="round"/><path d="M50 4C28 24 28 60 34 118h32C72 60 72 24 50 4z" fill="#fffaf0" stroke="${STREK}" stroke-width="${w}" stroke-linejoin="round"/>
    <path d="M50 4C40 13 34.500 24 32 36h36C65.500 24 60 13 50 4z" fill="${f[1]}" stroke="${STREK}" stroke-width="${w}" stroke-linejoin="round"/><path d="M33 108h34l-1 10H34z" fill="${f[1]}" stroke="${STREK}" stroke-width="${w}" stroke-linejoin="round"/>
    <circle cx="50" cy="60" r="15" fill="#bfe8ff" stroke="${STREK}" stroke-width="${w}"/>${figur ? `<clipPath id="rvi"><circle cx="50" cy="60" r="13.500"/></clipPath><g clip-path="url(#rvi)"><svg x="36" y="46" width="28" height="28" viewBox="0 0 100 100" overflow="hidden">${figur}</svg></g>` : `<path d="M41 56q4-6 10-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`}
    <path d="${m}" transform="translate(50 92) scale(.95)" fill="${m.startsWith("M0-2a") ? "none" : f[1]}" stroke="${STREK}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
}

/* ---------- Romvesen ----------  ett for hver Planetmester (trinn og fag) */
const VESENNAVN = [["Zi", "Blo", "Kra", "Pip", "Mu", "Fli", "Gro", "Ny", "Ta", "Skvi", "Dub", "Ro", "Vim", "Xo"], ["zi", "bli", "go", "lu", "ppe", "mo", "ffi", "ra", "ki", "do", "nu", "sa", "tti", "vo"], ["", "x", "n", "s", "p", "bo", "", "la", "r", "", "nk", "m", "", "z"]];
function vesen(trinn, fag) { const k = FAGLISTE.indexOf(fag), fro = trinn * 131 + k * 22 + 11, r = tilfeldig(fro + 3); return { navn: (VESENNAVN[0][(trinn + k * 5) % 14] + r.av(VESENNAVN[1]) + r.av(VESENNAVN[2])).replace(/(.)\1\1/g, "$1$1"), fro }; }
function vesenSvg(trinn, fag, { s = 90, skygge = false } = {}) {
  const r = tilfeldig(vesen(trinn, fag).fro + 1000), f = [FAG[fag].farge, TRINN[trinn].f[0], TRINN[trinn].f[1]][r.hel(0, 2)], f2 = r.av(["#ffd23f", "#7df9ff", "#ff9ec7", "#b8f28a", "#ffffff"]), kr = r.hel(0, 5), S = `stroke="${STREK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;
  const kropp = ["M50 24C76 24 84 50 82 74 81 92 66 96 50 96S19 92 18 74C16 50 24 24 50 24z", "M24 40q0-14 14-14h24q14 0 14 14v40q0 14-14 14H38q-14 0-14-14z", "M50 22L86 84q4 12-10 12H24q-14 0-10-12z", "M50 28c20 0 22 14 18 26 18 4 18 42-18 42S14 58 32 54C28 42 30 28 50 28z", "M20 62a30 32 0 0 1 60 0v30l-10-8-10 10-10-10-10 10-10-10-10 8z", "M50 20c10 12 34 16 34 44 0 20-16 32-34 32S16 84 16 64c0-28 24-32 34-44z"][kr];
  let ut = ""; const ant = r.hel(0, 3);
  if (ant) for (let i = 0; i < ant; i++) { const x = ant === 1 ? 50 : 50 + (i - (ant - 1) / 2) * 26, y = kr === 2 || kr === 5 ? 34 : 30; ut += `<path d="M${50 + (x - 50) * .5} ${y}Q${x} ${18} ${x} ${11}" fill="none" ${S}/><circle cx="${x}" cy="9" r="5" fill="${f2}" ${S}/>`; }
  const arm = r.hel(0, 2); if (arm) ut += arm === 1 ? `<path d="M20 66Q4 60 6 44M80 66q16-6 14-22" fill="none" ${S} stroke-width="7"/>` : `<path d="M20 70Q8 76 6 88M80 70q12 6 14 18" fill="none" ${S} stroke-width="7"/>`;
  ut += `<path d="M36 94v7M64 94v7" ${S} stroke-width="8"/><path d="${kropp}" fill="${f}" ${S}/>`;
  if (r.sjanse(.55)) ut += `<ellipse cx="50" cy="82" rx="15" ry="9" fill="${f2}" opacity=".75"/>`; else for (let i = 0; i < 4; i++) ut += `<circle cx="${r.hel(30, 70)}" cy="${r.hel(78, 90)}" r="${r.hel(2, 4)}" fill="${f2}" opacity=".9"/>`;
  const oy = r.av([1, 2, 2, 3, 4]), yy = kr === 2 ? 58 : 52, R = oy === 1 ? 13 : oy === 2 ? 9 : 6.5; for (let i = 0; i < oy; i++) { const x = 50 + (i - (oy - 1) / 2) * (R * 2 + 3), y = yy + (oy === 3 && i === 1 ? -7 : 0); ut += `<circle cx="${x}" cy="${y}" r="${R}" fill="#fff" ${S} stroke-width="2.6"/><circle class="pupill" cx="${x + 1}" cy="${y + 1}" r="${R * .5}" fill="${STREK}"/><circle cx="${x + R * .3}" cy="${y - R * .25}" r="${R * .18}" fill="#fff"/>`; }
  ut += [`<path d="M41 70q9 9 18 0" fill="none" ${S}/>`, `<path d="M39 68h22q-2 11-11 11t-11-11z" fill="#7a1f3d" ${S}/>`, `<path d="M42 70q8 6 16 0" fill="none" ${S}/><path d="M46 72v5h5v-4" fill="#fff" ${S} stroke-width="2"/>`, `<circle cx="50" cy="72" r="4.500" fill="#7a1f3d" ${S} stroke-width="2.6"/>`][r.hel(0, 3)];
  return `<svg viewBox="-2 0 104 108" width="${s}" height="${s}" class="vesen${skygge ? " skygge" : ""}" aria-hidden="true">${ut}</svg>`;
}

const STJERNE = (pa, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" class="stj${pa ? " pa" : ""}" aria-hidden="true"><path d="M12 2.500l2.900 6.100 6.700.8-4.900 4.600 1.300 6.600L12 17.300 6 20.600 7.300 14 2.400 9.400l6.700-.8z"/></svg>`;
const stjerner = (n, s) => `<span class="stjr" role="img" aria-label="${n} av 5 stjerner">${[1, 2, 3, 4, 5].map(i => STJERNE(i <= n, s)).join("")}</span>`;
if (typeof window === "undefined") Object.assign(globalThis, { planetSvg, rakettSvg, vesenSvg, vesen, RAKETT, STJERNE, stjerner });
