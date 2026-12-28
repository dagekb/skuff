// Fremgangen til barnet, i nettleseren (localStorage). Er en voksen logget inn, følger den med til de andre enhetene
// via /barn/synk.js: tall slås sammen med det høyeste, og for tekst og valg vinner det nyeste. Derfor er valg som kan
// være lave tall, lagret som tekst. Navnet, de egne ordene og øvingen på dem synkes aldri: de ligger i MINE, bare her.
const NOKKEL = "skuff-skrivebok-v1", MINE = "skuff-skrivebok-mine-v1";
const STANDARD = () => ({
  v: 1, nullstilt: 0, navn: "", egne: "", ord: {}, bokst: {}, okter: {}, ant: 0, riktige: 0, merker: {}, diplom: {}, dager: [], forklart: {}, niva: 1,
  // skrift: "auto" (store bokstaver først, så små), "smaa" eller "store". fra: hvor «Fortsett» går, "auto" (der barnet var) eller et kapittel.
  // penn: skriv med penn/finger (ellers tastatur). likt: store og små bokstaver teller likt. vinkel: hvor skrått arket ligger.
  innst: { streng: "vanlig", likt: false, skrift: "auto", venstre: false, vinkel: "0", lyd: true, fart: "0.9", fra: "auto", penn: true, tast: "abc" }
});
function lesS() {
  const d = STANDARD(), obj = x => !!x && typeof x === "object" && !Array.isArray(x), m = les(MINE, null), l = les(NOKKEL, null);
  if (obj(l)) for (const k in d) if (k !== "v" && k !== "navn" && k !== "egne" && typeof l[k] === typeof d[k] && Array.isArray(l[k]) === Array.isArray(d[k]) && l[k] !== null) { if (k !== "innst") d[k] = l[k]; else for (const i in d.innst) if (typeof l.innst[i] === typeof d.innst[i]) d.innst[i] = l.innst[i]; }
  if (obj(l) && obj(l.innst) && l.innst.store === true && l.innst.skrift === undefined) d.innst.skrift = "store"; // valgt før det ble tre valg
  if (obj(m)) { if (typeof m.navn === "string") d.navn = m.navn; if (typeof m.egne === "string") d.egne = m.egne; if (obj(m.ord)) d.ord = { ...d.ord, ...m.ord }; }
  return d;
}
let S = lesS();
const egne = () => S.egne.split("\n").filter(Boolean);
let lagreFeil = false;
function lagre() {
  const { navn, egne, ord, ...felles } = S, mine = { navn, egne, ord: {} }; felles.ord = {};
  for (const w in ord) (ORDBOK[w] ? felles : mine).ord[w] = ord[w];
  try { localStorage.setItem(NOKKEL, JSON.stringify(felles)); localStorage.setItem(MINE, JSON.stringify(mine)); lagreFeil = false; } catch (e) { lagreFeil = true; }
  return !lagreFeil;
}
function brukInnst() {
  HAND.valg.venstre = S.innst.venstre; HAND.valg.helning = S.innst.venstre ? 0 : 0.06;
  document.documentElement.classList.toggle("venstre", S.innst.venstre);
}
const iDag = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const stjerner = () => Object.values(S.okter).reduce((a, o) => a + (o.stj || 0), 0);
const mestring = o => (S.ord[o] || {}).m || 0;
// Et ord som gikk bra, kommer igjen sjeldnere og sjeldnere. Et vanskelig ord kommer igjen med en gang.
function noterOrd(ord, feil) {
  const o = S.ord[ord] = S.ord[ord] || { r: 0, f: 0, m: 0, n: 0 };
  if (feil) { o.f++; o.m = Math.max(0, o.m - 1); o.n = S.ant + 1; } else { o.r++; o.m = Math.min(5, o.m + 1); o.n = S.ant + [1, 2, 4, 8, 16, 32][o.m]; S.riktige++; }
}
const vanskelige = () => Object.keys(S.ord).filter(o => S.ord[o].f && S.ord[o].m < 3).sort((a, b) => (S.ord[a].m - S.ord[b].m) || (S.ord[b].f - S.ord[a].f));
