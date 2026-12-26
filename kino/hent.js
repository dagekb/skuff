// Henter hele kino- og teaterprogrammet for Florø og Førde. Hver tittel får aldersgrense (alder) og om den er laget for barn og familie (familie).
// Hva som vises, velges på siden.
//   node kino/hent.js <datamappe>
// Skriver <datamappe>/program.json (det siden leser) og <datamappe>/raa.json (det som sist ble hentet per kilde).
// Feiler en kilde, brukes det som sist ble hentet derfra, og skriptet avslutter med kode 3. Kjøres av .github/workflows/hent-kino.yml.
"use strict";
const fs = require("fs"), path = require("path");

const PAUSE = 400;   // millisekunder mellom kallene til samme nettsted
// Kinoene bruker samme system (DX). Hver side har innholdet sitt som JSON under /page-data/, det samme som siden selv viser.
const HUS = {
  forde: { rot: "https://fordehuset.no", kommer: true },
  floro: { rot: "https://www.florokulturhus.no", kommer: false },   // har ingen side for kommende filmer
};
const TEATER = "https://www.teatervestland.no";   // bare de vanlige sidene: /wp-json/ er stengt i robots.txt

// Offisielle engelske trailere (YouTube) for filmer der kinoene ikke har noen. Brukes bare til kinoen legger inn sin egen. Nøkkelen er nokkel(tittel).
const RESERVE = {
  "the-angry-birds-movie-3": "FjYzudbOzlY",   // Paramount Pictures
  "drommen-om-narnia": "rUDxKRL2MPU",         // Netflix
};

const vent = ms => new Promise(r => setTimeout(r, ms));
async function hent(url) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "skuff-kino/1.0" }, signal: AbortSignal.timeout(25000) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.text();
    } catch (e) {
      if (i >= 2) throw new Error(url + ": " + e.message);
      await vent(2000 * (i + 1));
    }
  }
}

const TEGN = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", laquo: "«", raquo: "»", ndash: "–", mdash: "—", hellip: "…", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“",
  aring: "å", Aring: "Å", oslash: "ø", Oslash: "Ø", aelig: "æ", AElig: "Æ", eacute: "é", Eacute: "É", egrave: "è", agrave: "à", ouml: "ö", auml: "ä", uuml: "ü", oacute: "ó", ocirc: "ô" };
const avkod = s => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (h, x, d, n) => x ? String.fromCodePoint(parseInt(x, 16)) : d ? String.fromCodePoint(+d) : TEGN[n] ?? h);
/** HTML til ren tekst, én linje per tekstbit. */
const linjer = html => avkod(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, "\n")).split("\n").map(l => l.replace(/\s+/g, " ").trim()).filter(Boolean);
const flat = html => avkod(String(html || "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/** Kort omtale: de første setningene, høyst n tegn. */
function kort(tekst, n = 170, tittel = "") {
  let t = flat(tekst);
  if (tittel && t.toLowerCase().startsWith(tittel.toLowerCase() + " ")) t = t.slice(tittel.length + 1).replace(/^Av (?:\p{Lu}[\p{L}-]+ ){2,3}(?=\p{Lu})/u, "");
  if (t.length <= n) return t;
  const bit = t.slice(0, n + 1), slutt = Math.max(bit.lastIndexOf(". "), bit.lastIndexOf("! "), bit.lastIndexOf("? "));
  return slutt > 50 ? bit.slice(0, slutt + 1) : bit.slice(0, bit.lastIndexOf(" ")).replace(/[,;:–-]+$/, "") + " …";
}

/** Aldersgrensen på en film: «A» = 0, «6 år» = 6, ukjent = null. */
const filmalder = v => { const s = String(v ?? "").trim(); return /^(a|alle)\b/i.test(s) ? 0 : /^\d+/.test(s) ? parseInt(s, 10) : null; };
const barnefilm = (sjanger, passer) => /barn|familie/i.test(passer || "") || /barnefilm|familiefilm|animasjon/i.test(sjanger || "");

/** Alderen en forestilling er anbefalt fra, lest av omtalen («Passar for barn frå 5 år», «Alder: Tilrådd … frå 8 til 100»). */
function scenealder(tekst) {
  const t = flat(tekst);
  const m = t.match(/\baldersgrense\D{0,12}(\d{1,2})\b/i) || t.match(/\b(?:alder|aldersgrense|tilrådd|tilrådt|anbefalt|passer|passar|høver|egner seg|eignar seg)\b[^.!?]{0,70}?\b(?:fr[åa]|over|:)\s*(?:ca\.?\s*)?(\d{1,2})\s*(?:år|til|[-–+])/i)
    || t.match(/\b(?:barn|born|familie|alle|små)\b[^.!?]{0,40}?\bfr[åa]\s*(\d{1,2})\s*år/i);
  return m ? parseInt(m[1], 10) : null;
}
const forFamilien = tekst => /(heile|hele) familien|familieframsyning|familieforestilling|barneteater|barneframsyning|barneforestilling|\b(for|til) (barn|born)\b/i.test(flat(tekst));

/** Teater, show, revy, dans og opera er med. Konserter, foredrag og dansetilstelninger bare når de er for barn og familie. */
const paaScenen = (kategori, tittel) => /^(tea|teater|teaterframsyning|teaterforestilling|show|sup|standup|stand-up|rev|revy|musikal|opera|ballett|humor)/i.test((kategori || "").trim())
  || /teater|teatret|musikal|revy|opera|ballett|standup|stand-up/i.test(tittel);
const forBarn = (alder, tekst) => forFamilien(tekst) || (alder != null && alder <= 10);

const ARRANGOR = /^\s*(riksteat(?:e)?ret|teater vestland|operakysten)\s*[:–-]\s*/i;
const ARRNAVN = s => /^riks/i.test(s) ? "Riksteatret" : /^teater/i.test(s) ? "Teater Vestland" : "OperaKysten";
function navn(tittel) {
  const t = flat(tittel), m = t.match(ARRANGOR);
  return m ? { tittel: t.slice(m[0].length), arrangor: ARRNAVN(m[1]) } : { tittel: t, arrangor: null };
}
/** Samme film eller stykke på to steder skal bli ett kort. */
const nokkel = tittel => tittel.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ø/g, "o").replace(/æ/g, "ae").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const bildeadr = u => /^https:\/\//.test(u || "") ? u.split("?")[0] : null;
/** «76» og «1t 16min» skrives likt. */
const lengde = v => { const s = String(v ?? "").trim(), n = /^\d+$/.test(s) ? +s : 0; return n ? (n >= 60 ? Math.floor(n / 60) + "t " : "") + (n % 60) + "min" : s || null; };
const https = u => /^https:\/\//.test(u || "") ? u : null;

async function dxSide(rot, sti) {
  await vent(PAUSE);
  const d = JSON.parse(await hent(rot + "/page-data" + sti + "/page-data.json"));
  return d.result.pageContext.blocks;
}
const finn = (blokker, navnet) => blokker.filter(b => b.component === navnet).map(b => b.data);

/** Omtale, plakat og trailer fra siden til en film eller et arrangement. */
async function detaljer(rot, lenke) {
  const b = await dxSide(rot, lenke), info = finn(b, "cw-component-movie-info").map(d => d.movie).filter(Boolean);
  const m = info[0] || {}, video = finn(b, "cw-component-cover").map(d => d.video).find(v => v && v.provider === "youtube" && /^[\w-]{6,20}$/.test(v.key || ""));
  return { ...m, trailer: video ? video.key : null };
}

const TID = /^\d{4}-\d\d-\d\d \d\d:\d\d/;
const visninger = (e, sted) => (e.tickets || []).filter(t => TID.test(t.date || ""))
  .map(t => ({ sted, tid: t.date.slice(0, 16), sal: flat(t.location) || null, billett: https(t.link) }));

async function hus(sted) {
  const { rot, kommer } = HUS[sted], ut = [], sett = new Set();

  // Kino
  const program = finn(await dxSide(rot, "/kinoprogram"), "cw-component-program")[0];
  if (!program || !Array.isArray(program.events)) throw new Error(rot + ": fant ikke kinoprogrammet");
  for (const e of program.events) {
    const p = Object.fromEntries((e.properties || []).map(x => [x.property, x.value]));
    const alder = filmalder(p.rating_age_limit), sjanger = p.genre || p.genres || "", v = visninger(e, sted);
    sett.add(e.link);
    if (!v.length) continue;
    const d = await detaljer(rot, e.link).catch(() => ({}));
    ut.push({ slag: "film", tittel: flat(e.title), alder, familie: barnefilm(sjanger, p.rating_suitability), sjanger, lengde: lengde(p.length || d.runTime), premiere: p.first_night || null,
      norskTale: (e.features || []).some(f => /^norsk tale$/i.test(f.name || "")), tekst: kort(d.summary || d.description), bilde: bildeadr(d.image) || bildeadr(e.image),
      trailer: d.trailer || null, lenker: { [sted]: rot + e.link }, visninger: v });
  }

  // Filmer som kommer, men som ikke har fått klokkeslett ennå
  if (kommer) for (const c of finn(await dxSide(rot, "/pa-kino-no"), "cw-component-events").flatMap(d => d.cards || [])) {
    if (c.type !== "movie_coming" || sett.has(c.link)) continue;
    const d = await detaljer(rot, c.link).catch(() => null);
    if (!d) continue;
    const alder = filmalder(d.ageLimit);
    ut.push({ slag: "film", tittel: flat(c.title), alder, familie: barnefilm(d.genres, ""), sjanger: d.genres || "", lengde: lengde(d.runTime), premiere: (c.date || d.premiere || "").slice(0, 10) || null, norskTale: false,
      tekst: kort(d.summary || d.description), bilde: bildeadr(d.image) || bildeadr(c.image), trailer: d.trailer, lenker: { [sted]: rot + c.link }, visninger: [] });
  }

  // Teater og annet på scenen
  const kultur = finn(await dxSide(rot, "/kulturprogram"), "cw-component-culture-program")[0];
  if (!kultur || !Array.isArray(kultur.events)) throw new Error(rot + ": fant ikke kulturprogrammet");
  for (const e of kultur.events) {
    const v = visninger(e, sted);
    if (!v.length) continue;
    const d = await detaljer(rot, e.link).catch(() => ({})), tekst = [e.title, d.summary, d.description].join(". "), alder = scenealder(tekst), familie = forBarn(alder, tekst);
    if (!familie && !paaScenen(e.category, flat(e.title))) continue;
    ut.push({ slag: "scene", ...navn(e.title), alder, familie, tekst: kort(d.description || d.summary, 170, navn(e.title).tittel), bilde: bildeadr(d.image) || bildeadr(e.image), lenker: { [sted]: rot + e.link }, visninger: v });
  }
  return ut;
}

/** Teater Vestland: egne forestillinger på Nynorskhuset i Førde, og turneen til Florø. */
async function teater() {
  const forside = await hent(TEATER + "/program/"), ut = [];
  const sider = [...new Set([...forside.matchAll(/href="(https:\/\/www\.teatervestland\.no\/program\/[a-z0-9-]+\/(?:\d{4}-\d\d-\d\d\/)?)"/g)].map(m => m[1]))];
  if (!sider.length) throw new Error(TEATER + ": fant ingen forestillinger");
  for (const url of sider) {
    await vent(PAUSE);
    const html = await hent(url), l = linjer(html), v = [];
    const start = l.lastIndexOf("Billettar");
    if (start < 0) continue;   // gratis på nett o.l.
    for (let i = start + 1; i < l.length - 1; i++) {
      const m = l[i].match(/^(\d\d)\.(\d\d)\.(\d{4}) (\d\d:\d\d)$/);
      if (!m) continue;
      const sal = l[i + 1], sted = /nynorskhuset|førdehuset/i.test(sal) ? "forde" : /florø/i.test(sal) ? "floro" : null;
      if (sted) v.push({ sted, tid: `${m[3]}-${m[2]}-${m[1]} ${m[4]}`, sal, billett: null });
    }
    const forst = l.indexOf("Skip to content"), omtale = l.slice(forst + 1, start).filter(x => x !== "Meny");
    const tekst = omtale.join(" "), alder = scenealder(tekst);
    if (!v.length || /faglege innlegg|fagdag|seminar|foredrag/i.test(tekst)) continue;   // huset leies også ut til annet enn teater
    const bilde = html.match(/<meta property="og:image" content="(https:[^"]+)"/) || html.match(/"thumbnailUrl":"(https:[^"]+)"/);
    ut.push({ slag: "scene", tittel: omtale[0], arrangor: "Teater Vestland", alder, familie: forBarn(alder, tekst), tekst: kort(omtale.slice(1).join(" ")), bilde: bilde ? bilde[1].replace(/\\\//g, "/") : null,
      lenker: { teater: url }, visninger: v });
  }
  return ut;
}

function samle(raa) {
  const alle = new Map();
  for (const t of ["teater", "forde", "floro"].flatMap(k => (raa[k] && raa[k].ting) || [])) {
    // Husene skriver undertittelen på scenen ulikt («Rusalka» og «Rusalka – ein eventyropera»)
    const id = t.slag + "-" + nokkel(t.slag === "scene" ? t.tittel.split(/ [–-] /)[0] : t.tittel), a = alle.get(id);
    if (!a) { alle.set(id, { id, ...t, lenker: { ...t.lenker }, visninger: [...t.visninger] }); continue; }
    for (const f of ["alder", "sjanger", "lengde", "premiere", "tekst", "bilde", "trailer", "arrangor"]) if (a[f] == null || a[f] === "") a[f] = t[f];
    a.norskTale = a.norskTale || t.norskTale;
    a.familie = a.familie || t.familie;
    Object.assign(a.lenker, t.lenker);
    for (const v of t.visninger) {   // samme forestilling hos teateret og kulturhuset: behold den med billettlenke
      const lik = a.visninger.find(x => x.sted === v.sted && x.tid === v.tid);
      if (!lik) a.visninger.push(v); else if (!lik.billett) Object.assign(lik, v);
    }
  }
  const ut = [...alle.values()];
  for (const t of ut) if (t.slag === "film" && !t.trailer && RESERVE[nokkel(t.tittel)]) { t.trailer = RESERVE[nokkel(t.tittel)]; t.trailerEngelsk = true; }
  ut.forEach(t => t.visninger.sort((a, b) => a.tid.localeCompare(b.tid)));
  const forst = t => t.visninger.length ? t.visninger[0].tid : t.premiere || "9";
  return ut.sort((a, b) => forst(a).localeCompare(forst(b)) || a.tittel.localeCompare(b.tittel, "nb"));
}

async function main() {
  const mappe = process.argv[2];
  if (!mappe) { console.error("Bruk: node kino/hent.js <datamappe>"); process.exit(1); }
  fs.mkdirSync(mappe, { recursive: true });
  const les = f => { try { return JSON.parse(fs.readFileSync(path.join(mappe, f), "utf8")); } catch { return {}; } };
  const raa = les("raa.json"), feil = [];
  await Promise.all([["forde", () => hus("forde")], ["floro", () => hus("floro")], ["teater", teater]].map(async ([k, f]) => {
    try { raa[k] = { hentet: new Date().toISOString(), ting: await f() }; console.log(`${k}: ${raa[k].ting.length} titler`); }
    catch (e) { feil.push(k); console.error(`::warning::${k}: ${e.message}`); }
  }));
  if (feil.length === 3) { console.error("::error::Ingen av kildene svarte."); process.exit(1); }
  const ting = samle(raa);
  const kilder = Object.fromEntries(Object.entries(raa).map(([k, r]) => [k, r.hentet]));
  const skriv = (f, d) => fs.writeFileSync(path.join(mappe, f), JSON.stringify(d, null, 1) + "\n");
  skriv("raa.json", raa);
  skriv("program.json", { oppdatert: new Date().toISOString(), kilder, ting });
  for (const t of ting) console.log(`  ${t.slag} ${t.tittel} (${t.alder ?? "?"}${t.familie ? ", barn/familie" : ""}): ${t.visninger.length ? t.visninger.length + " visninger fra " + t.visninger[0].tid : "kommer " + t.premiere}`);
  if (feil.length) process.exit(3);
}

module.exports = { lengde, filmalder, barnefilm, scenealder, forFamilien, paaScenen, forBarn, navn, nokkel, kort, samle };
if (require.main === module) main();
