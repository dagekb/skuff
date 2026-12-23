/* Mattestykker: regnestykkene. Et stykke er bare en tekst («7 · 8», «6 + ? = 10»), og alt annet regnes ut av teksten: svaret, tipset, forklaringen
   og tegningen. Da holder det å sende teksten mellom enhetene når flere spiller. Alle svar er hele tall fra 0 og oppover.
   Virker også i Node: kjør «node spill/matte/test.js» etter endringer. Et nytt slags stykke må også godtas av SR_SPILL i spillrom.php. */
const tilf = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), en = l => l[Math.floor(Math.random() * l.length)], stokk = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = tilf(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const tier = n => n - n % 10, ener = n => n % 10, gangenokkel = (a, b) => Math.min(a, b) + "·" + Math.max(a, b);

/* ---------- Tegninger ---------- */
const prikk = (x, y, k = "a") => `<circle cx="${x}" cy="${y}" r="8" class="${k}"/>`, ramme = (b, h, s, om) => `<svg class="tegning" viewBox="0 0 ${b} ${h}" style="max-width:${Math.round(b * 1.35)}px" role="img" aria-label="${om}">${s}</svg>`;
// Prikker i rekker på fem, to rekker under hverandre for hver tier
function prikker(n, klasse, x0 = 0, y0 = 0) { let s = ""; for (let i = 0; i < n; i++) s += prikk(x0 + 12 + i % 5 * 21, y0 + 12 + Math.floor(i / 5) * 21 + Math.floor(i / 10) * 9, typeof klasse === "function" ? klasse(i) : klasse); return s; }
const hoyde = n => 24 + (Math.ceil(n / 5) - 1) * 21 + Math.floor((n - 1) / 10) * 9;
function rekker(r, per, om) { let s = ""; const dx = i => 12 + i * 21 + (per > 5 && i > 4 ? 8 : 0), dy = i => 12 + i * 21 + (r > 5 && i > 4 ? 8 : 0); for (let i = 0; i < r; i++) for (let j = 0; j < per; j++) s += prikk(dx(j), dy(i), i % 2 ? "b" : "a"); return ramme(dx(per - 1) + 12, dy(r - 1) + 12, s, om); }
// Tiere som staver og enere som prikker
function staver(n, k, x0) { let s = "", x = x0; for (let i = 0; i < Math.floor(n / 10); i++, x += 15) s += `<rect x="${x}" y="4" width="11" height="84" rx="4" class="${k}"/>` + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(j => `<path d="M${x} ${4 + j * 8.4}h11"/>`).join(""); if (n % 10) x += 4; for (let i = 0; i < n % 10; i++) s += prikk(x + 9 + Math.floor(i / 4) * 21, 13 + i % 4 * 21, k); return [s, x + Math.ceil(n % 10 / 4) * 21]; }
const stolpe = (deler, fylt, om) => ramme(260, 54, Array.from({ length: deler }, (_, i) => `<rect x="${2 + i * 256 / deler}" y="6" width="${256 / deler}" height="42" class="${i < fylt ? "a" : "tom"}"/>`).join(""), om);

/* ---------- Slagene ----------
   re      hvordan teksten ser ut. Tallene i parentes sendes til funksjonene.
   svar    svaret
   tips    hjelp til å komme i gang. Røper aldri svaret.
   slik    hele utregningen, vist etterpå
   feil    svar man får av vanlige feil, brukt som gale svar å velge i
   tegn    en tegning som hjelper (kan mangle) */
const delte = (a, b) => `${tier(a)} + ${tier(b)} = ${tier(a) + tier(b)}`;
const LETTEST = [1, 10, 2, 5, 9, 4, 3, 6, 8, 7];
const SLAG = {
  pluss: {
    re: /^(\d+) \+ (\d+)$/, svar: (a, b) => a + b, feil: (a, b) => a + b <= 10 ? [a + b + 1, a + b - 1, Math.abs(a - b)] : [a + b - 10, a + b + 10, Math.abs(a - b)],
    tips(a, b) {
      const s = Math.max(a, b), l = Math.min(a, b), rest = 10 - ener(s);
      if (a + b <= 10) return `Start på ${s} og tell ${l} videre.`;
      if (l < 10) return ener(s) && l > rest ? `Legg først til ${rest}, så er du på ${s + rest}. Da har du ${l - rest} igjen å legge til.` : ener(s) && l === rest ? `Hvor mye mangler ${ener(s)} på å bli 10?` : `Enerne først: ${ener(s)} + ${l}. Tierne er de samme.`;
      if (!ener(l) && (l % 100 === 0 || l < 100) && (s > 99 || !ener(s))) return l % 100 ? `Tenk på tiere: ${Math.floor(s / 10)} tiere + ${l / 10} tiere.${ener(s) ? " Enerne er de samme." : ""}` : `Tenk på hundrere: ${Math.floor(s / 100)} + ${l / 100}. Resten er det samme.`;
      if (s < 100) return ener(a) && ener(b) ? `Tierne først: ${delte(a, b)}. Så enerne: ${ener(a)} + ${ener(b)} = ${ener(a) + ener(b)}.` : `Legg sammen tierne først: ${delte(a, b)}.`;
      return `Ta ett tall om gangen: ${s} + ${l - l % 100 || tier(l)} = ${s + (l - l % 100 || tier(l))}. Hva er igjen?`;
    },
    slik(a, b) {
      const s = Math.max(a, b), l = Math.min(a, b), rest = 10 - ener(s), sum = a + b;
      if (sum <= 10) return `${a} + ${b} = ${sum}`;
      if (l < 10) return ener(s) && l > rest ? `${s} + ${l} = ${s} + ${rest} + ${l - rest} = ${s + rest} + ${l - rest} = ${sum}` : `${a} + ${b} = ${sum}`;
      if (s < 100 && ener(a) && ener(b)) return `${tier(a) + tier(b)} + ${ener(a) + ener(b)} = ${sum}`;
      const d = l - l % 100 || tier(l); return l === d ? `${a} + ${b} = ${sum}` : `${s} + ${d} + ${l - d} = ${s + d} + ${l - d} = ${sum}`;
    },
    tegn(a, b) { if (a <= 10 && b <= 10) { const h = Math.max(hoyde(a), hoyde(b)); return ramme(248, h, prikker(a, "a") + prikker(b, "b", 138) + `<path class="pl" d="M112 ${h / 2}h20M122 ${h / 2 - 10}v20"/>`, "To grupper med prikker"); } if (a < 100 && b < 100) { const [s, x] = staver(a, "a", 2), [t, y] = staver(b, "b", x + 24); return ramme(y + 4, 94, s + t, "Tiere og enere for de to tallene"); } }
  },
  minus: {
    re: /^(\d+) − (\d+)$/, svar: (a, b) => a - b, feil: (a, b) => a <= 10 ? [a - b + 1, a - b - 1, b] : [a - b + 10, a - b - 10, ener(a) < ener(b) ? tier(a) - tier(b) + ener(b) - ener(a) : a - b + 2],
    tips(a, b) {
      const e = ener(a);
      if (a <= 10) return `Start på ${a} og tell ${b} bakover.`;
      if (b < 10) return !e ? `Ta ${b} fra den ene tieren: 10 − ${b} = ${10 - b}. Hva er da igjen til sammen?` : e < b ? `Ta først bort ${e}, så er du på ${a - e}. Da er det ${b - e} igjen å ta bort.` : `Ta bort fra enerne: ${e} − ${b}. Tierne er de samme.`;
      if (a - b <= 12) return `Tallene er nær hverandre. Hvor langt er det fra ${b} opp til ${a}?`;
      const d = b - b % 100 || tier(b); return d === b ? `Ta bort tierne: ${tier(a) / 10} tiere minus ${b / 10} tiere.` : `Ta først bort ${d}: ${a} − ${d} = ${a - d}. Så tar du bort ${b - d}.`;
    },
    slik(a, b) {
      const e = ener(a), s = a - b;
      if (a <= 10) return `${a} − ${b} = ${s}`;
      if (b < 10) return e && e < b ? `${a} − ${e} − ${b - e} = ${a - e} − ${b - e} = ${s}` : `${a} − ${b} = ${s}`;
      if (s <= 12) return `Fra ${b} til ${a} er det ${s}, så ${a} − ${b} = ${s}`;
      const d = b - b % 100 || tier(b); return d === b ? `${a} − ${b} = ${s}` : `${a} − ${d} − ${b - d} = ${a - d} − ${b - d} = ${s}`;
    },
    tegn: (a, b) => a > 20 ? "" : ramme(108, hoyde(a), prikker(a, i => i >= a - b ? "bort" : "a"), `${a} prikker der ${b} er tatt bort`)
  },
  gange: {
    re: /^(\d+) · (\d+)$/, svar: (a, b) => a * b, feil: (a, b) => a > 10 || b > 10 ? [a * b + 10, a * b - 10, a * b + Math.min(a, b), a * b - Math.min(a, b), a + b] : [(a + 1) * b, (a - 1) * b, a * (b + 1), a * (b - 1), a + b],
    tips(a, b) {
      const s = Math.max(a, b), l = Math.min(a, b);
      if (s > 10 && s % 10 === 0) return `Regn først ut ${s / 10} · ${l} = ${s / 10 * l}. Så gjør du det ti ganger så stort.`;
      if (s > 10) { const o = l > 10 ? l : s, r = l > 10 ? s : l; return `Del opp ${o}: ${tier(o)} · ${r} = ${tier(o) * r}, og ${ener(o)} · ${r} = ${ener(o) * r}.`; }
      const x = LETTEST.find(n => n === a || n === b), y = x === a ? b : a;
      return { 1: "Når du ganger med 1, får du det samme tallet.", 10: `${y} tiere. Hvor mye er det?`, 2: `Det er det dobbelte: ${y} + ${y}.`, 5: `Ta 10 · ${y} = ${10 * y}, og så halvparten.`, 9: `Ta 10 · ${y} = ${10 * y}, og trekk fra ${y}.`, 4: `2 · ${y} = ${2 * y}. Doble det en gang til.`, 3: `2 · ${y} = ${2 * y}. Legg til ${y} til.`, 6: `5 · ${y} = ${5 * y}. Legg til ${y} til.`, 8: `4 · ${y} = ${4 * y}. Doble det.`, 7: `5 · ${y} = ${5 * y}, og 2 · ${y} = ${2 * y}. Legg dem sammen.` }[x];
    },
    slik(a, b) {
      const s = Math.max(a, b), l = Math.min(a, b), p = a * b;
      if (s > 10 && s % 10 === 0) return `${s / 10} · ${l} = ${s / 10 * l}, så ${a} · ${b} = ${p}`;
      if (s > 10) { const o = l > 10 ? l : s, r = l > 10 ? s : l; return `${tier(o) * r} + ${ener(o) * r} = ${p}`; }
      const x = LETTEST.find(n => n === a || n === b), y = x === a ? b : a;
      return { 5: `10 · ${y} = ${10 * y}, og halvparten er ${p}`, 9: `10 · ${y} − ${y} = ${10 * y} − ${y} = ${p}`, 4: `${2 * y} + ${2 * y} = ${p}`, 3: `${2 * y} + ${y} = ${p}`, 6: `${5 * y} + ${y} = ${p}`, 8: `${4 * y} + ${4 * y} = ${p}`, 7: `${5 * y} + ${2 * y} = ${p}`, 2: `${y} + ${y} = ${p}` }[x] || `${a} · ${b} = ${p}`;
    },
    tegn: (a, b) => a > 10 || b > 10 ? "" : rekker(a, b, `${a} rekker med ${b} prikker`)
  },
  dele: {
    re: /^(\d+) : (\d+)$/, svar: (a, b) => a / b, feil: (a, b) => [a / b + 1, a / b - 1, a / b + 2, a / b - 2, b],
    tips: (a, b) => `Tenk gange: ${b} · hva = ${a}?` + (a / b > 10 ? ` ${b} · 10 = ${b * 10}, så det er mer enn 10.` : a / b > 5 && a / b < 10 ? ` ${b} · 5 = ${b * 5}, så det er mer enn 5.` : ""), slik: (a, b) => `${b} · ${a / b} = ${a}, så ${a} : ${b} = ${a / b}`,
    tegn: (a, b) => a / b > 10 || b > 10 ? "" : rekker(b, a / b, `${a} prikker delt i ${b} like rekker`)
  },
  venn: {
    re: /^(\d+) \+ \? = (\d+)$/, svar: (a, c) => c - a, feil: (a, c) => c > 20 ? [c - a + 10, c - a - 10, a] : [c - a + 1, c - a - 1, a, c],
    tips: (a, c) => c > 20 && a % 10 === 0 && c % 10 === 0 ? `Tenk på tiere: ${a / 10} + hva = ${c / 10}?` : `Start på ${a} og tell til du kommer til ${c}.`, slik: (a, c) => `${a} + ${c - a} = ${c}`,
    tegn: (a, c) => c > 20 ? "" : ramme(108, hoyde(c), prikker(c, i => i < a ? "a" : "tom"), `${a} fylte prikker og noen tomme ringer`)
  },
  gangehull: { re: /^(\d+) · \? = (\d+)$/, svar: (a, c) => c / a, feil: (a, c) => [c / a + 1, c / a - 1, c / a + 2, c - a], tips: (a, c) => `Hvor mange ganger går ${a} opp i ${c}?` + (c / a > 5 && c / a < 10 ? ` ${a} · 5 = ${a * 5}, så det er mer enn 5.` : ""), slik: (a, c) => `${a} · ${c / a} = ${c}`, tegn: (a, c) => a > 10 || c / a > 10 ? "" : rekker(a, c / a, `${c} prikker i ${a} like rekker`) },
  tre: {
    re: /^(\d+) \+ (\d+) \+ (\d+)$/, svar: (a, b, c) => a + b + c, feil: (a, b, c) => [a + b, a + b + c - 10, a + b + c + 10],
    tips(a, b, c) { const [x, y, z] = [[a, b, c], [a, c, b], [b, c, a]].find(([p, q]) => p + q === 10) || []; return x ? `${x} og ${y} er tiervenner. Ta dem først.` : `Ta to tall om gangen: ${a} + ${b} = ${a + b}.`; },
    slik(a, b, c) { const [x, y, z] = [[a, b, c], [a, c, b], [b, c, a]].find(([p, q]) => p + q === 10) || [a, b, c]; return `${x} + ${y} = ${x + y}, og ${x + y} + ${z} = ${a + b + c}`; }
  },
  foran: {
    re: /^(\d+) ([+−]) (\d+) · (\d+)$/, svar: (a, t, b, c) => t === "+" ? a + b * c : a - b * c, feil: (a, t, b, c) => [t === "+" ? (a + b) * c : (a - b) * c, b * c, a + b + c],
    tips: (a, t, b, c) => `Gange går alltid foran pluss og minus: ${b} · ${c} = ${b * c}.`, slik: (a, t, b, c) => `${a} ${t} ${b * c} = ${t === "+" ? a + b * c : a - b * c}`
  },
  parentes: {
    re: /^\((\d+) ([+−]) (\d+)\) · (\d+)$/, svar: (a, t, b, c) => (t === "+" ? a + b : a - b) * c, feil: (a, t, b, c) => [t === "+" ? a + b * c : a - b * c, t === "+" ? a * c + b : a * c - b, ((t === "+" ? a + b : a - b) + 1) * c],
    tips: (a, t, b, c) => `Regn ut parentesen først: ${a} ${t} ${b} = ${t === "+" ? a + b : a - b}.`, slik: (a, t, b, c) => { const p = t === "+" ? a + b : a - b; return `${p} · ${c} = ${p * c}`; }
  },
  prosent: {
    re: /^(\d+) % av (\d+)$/, svar: (p, n) => p * n / 100, feil: (p, n) => [n / 10, n - p, p, p * n / 50, p * n / 200, n / 4],
    tips: (p, n) => ({ 50: "50 % er halvparten.", 25: "25 % er en firedel. Halver to ganger.", 10: "10 % er en tidel. Del på 10.", 75: `25 % av ${n} er ${n / 4}. Ta det tre ganger.`, 5: `10 % av ${n} er ${n / 10}. 5 % er halvparten av det.` })[p] || `10 % av ${n} er ${n / 10}. Ta det ${p / 10} ganger.`,
    slik: (p, n) => ({ 50: `${n} : 2 = ${n / 2}`, 25: `${n} : 4 = ${n / 4}`, 10: `${n} : 10 = ${n / 10}`, 75: `${n / 4} · 3 = ${n * .75}`, 5: `${n / 10} : 2 = ${n / 20}` })[p] || `${n / 10} · ${p / 10} = ${p * n / 100}`,
    tegn: p => p % 25 ? p % 10 ? stolpe(20, p / 5, `En stolpe der ${p} prosent er farget`) : stolpe(10, p / 10, `En stolpe der ${p} prosent er farget`) : stolpe(4, p / 25, `En stolpe der ${p} prosent er farget`)
  },
  brok: {
    re: /^(\d+)\/(\d+) av (\d+)$/, svar: (t, n, m) => m / n * t, feil: (t, n, m) => [m / n, m / n * (t + 1), m - n, m / n + t, m / 2],
    tips: (t, n, m) => t === 1 ? `Del ${m} i ${n} like deler.` : `Del først på ${n}: ${m} : ${n} = ${m / n}. Så tar du ${t} slike deler.`, slik: (t, n, m) => t === 1 ? `${m} : ${n} = ${m / n}` : `${m} : ${n} = ${m / n}, og ${m / n} · ${t} = ${m / n * t}`, tegn: (t, n) => stolpe(n, t, `En stolpe delt i ${n}, der ${t} er farget`)
  },
  andre: { re: /^(\d+)²$/, svar: a => a * a, feil: a => [a * 2, a * a + a, a * a - a, a * a + 10], tips: a => `${a}² betyr ${a} · ${a}.`, slik: a => `${a} · ${a} = ${a * a}`, tegn: a => a > 10 ? "" : rekker(a, a, `${a} rekker med ${a} prikker`) },
  tredje: { re: /^(\d+)³$/, svar: a => a ** 3, feil: a => [a * 3, a * a, a ** 3 + a], tips: a => `${a}³ betyr ${a} · ${a} · ${a}. Start med ${a} · ${a} = ${a * a}.`, slik: a => `${a * a} · ${a} = ${a ** 3}` },
  rot: { re: /^√(\d+)$/, svar: n => Math.round(Math.sqrt(n)), feil: n => { const r = Math.round(Math.sqrt(n)); return [r + 1, r - 1, r + 2, Math.floor(n / 2)]; }, tips: n => `Hvilket tall ganget med seg selv blir ${n}?`, slik: n => { const r = Math.round(Math.sqrt(n)); return `${r} · ${r} = ${n}, så √${n} = ${r}`; } },
  likning: {
    re: /^(\d+)x ([+−]) (\d+) = (\d+)$/, svar: (k, t, b, c) => (t === "+" ? c - b : c + b) / k, feil: (k, t, b, c) => { const h = t === "+" ? c - b : c + b; return [h, h - k, h / k + 1, h / k - 1, h / k + 2]; },
    tips: (k, t, b, c) => t === "+" ? `Trekk fra ${b} på begge sider: ${k}x = ${c - b}.` : `Legg til ${b} på begge sider: ${k}x = ${c + b}.`, slik: (k, t, b, c) => { const h = t === "+" ? c - b : c + b; return `${k}x = ${h}, så x = ${h} : ${k} = ${h / k}`; }
  },
  dobbelt: { re: /^Det dobbelte av (\d+)$/, svar: a => 2 * a, feil: a => [2 * a + 2, 2 * a - 2, 2 * a + 10, a + 2], tips: a => a > 10 && ener(a) ? `Doble tierne og enerne hver for seg: ${2 * tier(a)} og ${2 * ener(a)}.` : `Legg sammen ${a} + ${a}.`, slik: a => `${a} + ${a} = ${2 * a}`, tegn: a => a > 10 ? "" : rekker(2, a, `To rekker med ${a} prikker`) },
  halv: { re: /^Halvparten av (\d+)$/, svar: a => a / 2, feil: a => [a / 2 + 1, a / 2 - 1, a / 2 + 5, a - 2, a / 2 + 10], tips: a => a > 20 && tier(a) % 20 === 0 && ener(a) ? `Halver tierne og enerne hver for seg: ${tier(a) / 2} og ${ener(a) / 2}.` : a > 20 && tier(a) % 20 ? `Del opp ${a} i ${tier(a) - 10} og ${10 + ener(a)}. Halver hver del.` : `Hvilket tall pluss seg selv blir ${a}?`, slik: a => `${a / 2} + ${a / 2} = ${a}`, tegn: a => a > 20 ? "" : rekker(2, a / 2, `${a} prikker i to like rekker`) }
};
function tolk(t) { for (const id in SLAG) { const m = SLAG[id].re.exec(t); if (m) return { id, s: SLAG[id], v: m.slice(1).map(x => /^\d+$/.test(x) ? +x : x) }; } throw new Error("Ukjent stykke: " + t); }
const fasit = t => { const { s, v } = tolk(t); return s.svar(...v); }, tipset = t => { const { s, v } = tolk(t); return s.tips(...v); }, slikt = t => { const { s, v } = tolk(t); return s.slik(...v); }, tegning = t => { const { s, v } = tolk(t); return s.tegn && s.tegn(...v) || ""; };
// Hele stykket med svaret på plass
const medSvar = t => { const { id } = tolk(t), n = fasit(t); return id === "likning" ? "x = " + n : id === "dobbelt" || id === "halv" ? `${t} er ${n}` : t.includes("?") ? t.replace("?", n) : `${t} = ${n}`; };
// Gangestykket som hører til i gangetabellen, eller null
const tabellrute = t => { const { id, v } = tolk(t); return id === "gange" && v[0] <= 10 && v[1] <= 10 ? gangenokkel(...v) : null; };
// Gale svar som er fristende: vanlige feil først, så tall som er like ved
function lagSvar(t, antall) {
  const { s, v } = tolk(t), rett = s.svar(...v), ut = [rett], legg = (l, n) => { for (const x of l) { if (n <= 0 || ut.length >= antall) return; if (Number.isInteger(x) && x >= 0 && !ut.includes(x)) { ut.push(x); n--; } } };
  legg(stokk(s.feil(...v)), antall > 3 ? 2 : 1); legg(stokk([rett + 1, rett - 1, rett + 2, rett - 2, ...(rett > 12 ? [rett + 10, rett - 10] : [])]), 9); legg([rett + 3, rett + 4, rett + 5], 9); return stokk(ut);
}
const NEVNER = { 2: "halv", 3: "tredel", 4: "firedel", 5: "femdel", 6: "seksdel", 8: "åttedel", 10: "tidel" };
const uttale = t => t.replace(/^(\d+)\/(\d+) av/, (_, a, b) => `${a === "1" ? "en" : a} ${NEVNER[b] || b + "-del"}${a === "1" ? "" : "er"} av`).replace(/\((.*?)\)/, "parentes, $1, slutt på parentes,").replace(/ \+ /g, " pluss ").replace(/ − /g, " minus ").replace(/ · /g, " ganger ").replace(/ : /g, " delt på ").replace(/ = /g, " er lik ").replace(/\?/g, "hvor mye").replace(/ %/g, " prosent").replace(/²/, " i andre").replace(/³/, " i tredje").replace(/√/, "kvadratroten av ").replace(/(\d)x/, "$1 x");

/* ---------- Nivåene ---------- */
const plussTil = (maks, min = 1) => { const s = tilf(min + 1, maks), a = tilf(1, s - 1); return `${a} + ${s - a}`; }, minusFra = maks => { const a = tilf(3, maks); return `${a} − ${tilf(1, a - 1)}`; };
const gang = (a, b) => Math.random() < .5 ? `${a} · ${b}` : `${b} · ${a}`, del = (b, s) => `${b * s} : ${b}`, doble = maks => { const n = tilf(2, maks); return Math.random() < .5 ? `Det dobbelte av ${n}` : `Halvparten av ${2 * n}`; };
const overTi = () => { const a = tilf(3, 9); return `${a} + ${tilf(11 - a, 9)}`; }, underTi = () => { const a = tilf(11, 18); return `${a} − ${tilf(a - 9, 9)}`; }, vennAv = c => `${c === 100 ? tilf(1, 9) * 10 : c === 20 ? tilf(11, 19) : tilf(1, 9)} + ? = ${c}`;
const toplus = () => { const a = tilf(12, 78), b = tilf(11, Math.max(11, 99 - a)); return `${a} + ${b}`; }, tominus = () => { const a = tilf(31, 99), b = tilf(11, a - 6); return `${a} − ${b}`; };
const NIVAAER = [
  { id: "1", navn: "Start", ikon: "🐣", om: "Pluss og minus til 10", valg: 3, lag: () => en([() => plussTil(10), () => plussTil(10), () => minusFra(10)])() },
  { id: "2", navn: "Lett", ikon: "🙂", om: "Pluss og minus til 20", valg: 4, lag: () => en([overTi, underTi, () => plussTil(20, 10), () => vennAv(10), () => doble(10)])() },
  { id: "3", navn: "Middels", ikon: "😎", om: "Til 100, og de første gangetabellene", valg: 4, lag: () => en([toplus, tominus, () => `${tilf(12, 89)} + ${tilf(3, 9)}`, () => `${tilf(21, 98)} − ${tilf(3, 9)}`, () => gang(en([2, 3, 4, 5, 10]), tilf(2, 10)), () => gang(en([2, 3, 4, 5]), tilf(2, 10)), () => doble(50)])() },
  { id: "4", navn: "Vanskelig", ikon: "🤔", om: "Hele gangetabellen og deling", valg: 4, lag: () => en([() => gang(tilf(3, 9), tilf(4, 9)), () => gang(tilf(6, 9), tilf(6, 9)), () => del(tilf(2, 9), tilf(3, 10)), () => del(tilf(3, 9), tilf(3, 9)), () => { const a = tilf(3, 9); return `${a} · ? = ${a * tilf(3, 9)}`; }, toplus, tominus])() },
  { id: "5", navn: "Ekspert", ikon: "🤯", om: "Store tall, parenteser og regnerekkefølge", valg: 4, lag: () => en([
    () => gang(tilf(3, 9), tilf(12, 29)), () => gang(tilf(3, 9), tilf(2, 9) * 10), () => `${tilf(120, 780)} + ${tilf(45, 199)}`, () => { const a = tilf(210, 900); return `${a} − ${tilf(45, 190)}`; }, () => del(tilf(3, 9), tilf(11, 25)),
    () => `${tilf(3, 30)} + ${tilf(2, 9)} · ${tilf(3, 9)}`, () => { const b = tilf(2, 8), c = tilf(3, 9); return `${b * c + tilf(3, 40)} − ${b} · ${c}`; }, () => `(${tilf(2, 9)} + ${tilf(2, 9)}) · ${tilf(3, 8)}`, () => { const a = tilf(8, 20); return `(${a} − ${tilf(2, a - 3)}) · ${tilf(3, 8)}`; }])() },
  { id: "6", navn: "Mattemester", ikon: "👑", om: "Prosent, brøk, potenser og likninger. Alene skriver du svaret selv", valg: 4, skriv: true, lag: () => en([
    () => { const p = en([5, 10, 20, 25, 30, 40, 50, 60, 75, 80]); return `${p} % av ${p % 25 === 0 ? tilf(2, 25) * 4 : p === 5 ? tilf(2, 15) * 20 : tilf(3, 30) * 10}`; }, () => { const [t, n] = en([[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [3, 10], [7, 10]]); return `${t}/${n} av ${n * tilf(2, 12)}`; },
    () => en([() => `${tilf(6, 15)}²`, () => `${tilf(2, 5)}³`, () => { const r = tilf(4, 12); return `√${r * r}`; }])(), () => { const k = tilf(2, 9), x = tilf(2, 12), b = tilf(2, 20); return Math.random() < .5 || k * x <= b ? `${k}x + ${b} = ${k * x + b}` : `${k}x − ${b} = ${k * x - b}`; }, () => gang(tilf(11, 15), tilf(11, 19)), () => { const b = tilf(6, 9), c = tilf(6, 12); return `${b * c + tilf(15, 60)} − ${b} · ${c}`; }])() },
  { id: "pluss", navn: "Pluss", ikon: "➕", om: "Til 100", tema: true, valg: 4, lag: () => en([overTi, toplus, () => `${tilf(12, 89)} + ${tilf(3, 9)}`, () => stokk([tilf(2, 9), tilf(2, 9), tilf(2, 9)]).join(" + ")])() },
  { id: "minus", navn: "Minus", ikon: "➖", om: "Til 100", tema: true, valg: 4, lag: () => en([underTi, tominus, () => `${tilf(21, 98)} − ${tilf(3, 9)}`])() },
  { id: "gange", navn: "Gange", ikon: "✖️", om: "Tabellen til 10", tema: true, valg: 4, lag: () => gang(tilf(1, 10), tilf(1, 10)) },
  { id: "dele", navn: "Deling", ikon: "➗", om: "Tabellen til 10", tema: true, valg: 4, lag: () => del(tilf(2, 10), tilf(2, 10)) },
  { id: "venner", navn: "Tiervenner", ikon: "🤝", om: "Hva mangler?", tema: true, valg: 4, lag: () => vennAv(en([10, 10, 20, 100])) },
  { id: "dobbelt", navn: "Dobbelt", ikon: "👯", om: "Og halvparten", tema: true, valg: 4, lag: () => doble(en([10, 25, 50])) }
];
// Ulike stykker til en runde. vekt(stykke) over 1 gjør at det oftere blir med: vi trekker flere og beholder de tyngste.
function lagRunde(n, antall, vekt = () => 1, brukt = new Set()) {
  const alle = new Set(); for (let i = 0; i < antall * 30 && alle.size < antall * 3; i++) alle.add(n.lag());
  const l = [...alle], friske = l.filter(t => !brukt.has(t)), p = friske.length >= antall ? friske : [...friske, ...l.filter(t => brukt.has(t))];
  return stokk(p.map(t => [Math.random() ** (1 / vekt(t)), t]).sort((a, b) => b[0] - a[0]).slice(0, antall).map(x => x[1]));
}
if (typeof module !== "undefined") module.exports = { SLAG, NIVAAER, tolk, fasit, tipset, slikt, tegning, medSvar, tabellrute, lagSvar, lagRunde, uttale };
