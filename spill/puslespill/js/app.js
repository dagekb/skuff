// Sidene rundt puslingen: bildene, nivåene, lagring og det som skjer når bildet er ferdig.
{
const NIVAA = [4, 6, 12, 20, 30, 48, 70, 108, 154, 192, 300, 500], MYNT = [2, 2, 3, 3, 4, 5, 6, 8, 10, 12, 15, 20], MYNT_DAG = 30;
const N_S = "skuff-puslespill-v1", N_P = "skuff-puslespill-paagar";
let S, paagar, egne = [], miniURL = {}, gruppe = "Alle", valgt = null, spill = null, naa = null, lagreT = 0, tikkT = 0;
const lesAlt = () => { const o = x => x && typeof x === "object" && !Array.isArray(x) ? x : {}; S = o(les(N_S, {})); S.ferdig = o(S.ferdig); S.mynt = o(S.mynt); S.innst = Object.assign({ lyd: true, svak: "auto", snudd: false }, o(S.innst)); paagar = o(les(N_P, {})); }; lesAlt();
const lagreS = () => skriv(N_S, S), lagreP = () => { const k = Object.keys(paagar).sort((a, b) => (paagar[b].endret || 0) - (paagar[a].endret || 0)); k.slice(12).forEach(x => delete paagar[x]); skriv(N_P, paagar); };
const flertall = (n, en, flere) => n + " " + (n === 1 ? en : flere), iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const klokka = s => { s = Math.round(s); const t = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return t ? `${t} t ${m} min` : m ? `${m} min ${s % 60} s` : `${s} s`; };
const spiller = f => { if (S.innst.lyd) try { f(); } catch (e) {} };
const LYD = { ta: () => tone(420, 0, .05, .06, "triangle"), vri: () => tone(520, 0, .06, .07, "triangle"), sammen: () => { tone(620, 0, .07, .14, "triangle"); tone(830, .05, .1, .12, "triangle"); }, plass: () => { tone(740, 0, .08, .16, "triangle"); tone(1110, .06, .16, .14, "triangle"); } };

const finn = id => { const b = BILDELISTE.find(x => x[0] === id); if (b) return { id, navn: b[1], gruppe: b[2], mini: `bilder/${id}-liten.webp`, stor: `bilder/${id}.webp`, forhold: 4 / 3 }; const e = egne.find(x => x.id === id); return e ? { id, navn: e.navn, gruppe: "Mine bilder", mini: miniURL[id] = miniURL[id] || EGNE.url(e.mini), egen: e } : null; };
const klarePaa = id => Object.keys(S.ferdig).filter(k => k.slice(0, k.lastIndexOf(":")) === id).map(k => +k.slice(k.lastIndexOf(":") + 1));
const andel = t => { const n = t.c * t.r; return Math.round((t.t.laast.length + t.t.g.reduce((s, g) => s + Math.max(0, g[3].length - 1), 0) * .8) / n * 100); };

// ---------- Forsiden ----------
function forside() {
  document.body.classList.remove("spiller"); const F = Object.entries(S.ferdig), ant = F.reduce((s, [, v]) => s + (v.n || 0), 0), brikker = F.reduce((s, [k, v]) => s + (v.n || 0) * NIVAA[+k.slice(k.lastIndexOf(":") + 1) - 1] || s, 0), hoy = Math.max(0, ...F.map(([k]) => +k.slice(k.lastIndexOf(":") + 1)));
  $("status").innerHTML = ant ? `<div class="box statuslinje"><span><b>${ant}</b> puslespill lagt</span><span><b>${brikker.toLocaleString("nb")}</b> brikker</span><span>Høyeste nivå: <b>${hoy}</b> av 12</span></div>` : "";
  const P = Object.entries(paagar).map(([k, v]) => [k, v, finn(k.slice(0, k.lastIndexOf(":")))]).filter(x => x[2] && x[1].t).sort((a, b) => b[1].endret - a[1].endret).slice(0, 6);
  $("fortsett").innerHTML = P.length ? `<p class="lbl">Fortsett der du slapp</p><div class="fort">${P.map(([k, v, b]) => { const a = andel(v); return `<button type="button" class="fk" data-fort="${esc(k)}"><img src="${b.mini}" alt=""><span>${esc(b.navn)}<small>${v.c * v.r} brikker, ${a} % ferdig</small><em class="maaler"><i data-b="${a}"></i></em></span></button>`; }).join("")}</div>` : "";
  $("fortsett").querySelectorAll("[data-b]").forEach(i => { i.style.width = i.dataset.b + "%"; });
  const G = ["Alle", ...new Set(BILDELISTE.map(b => b[2])), "Mine bilder"]; if (!G.includes(gruppe)) gruppe = "Alle";
  $("grupper").innerHTML = G.map(g => `<button type="button" class="chip" data-g="${esc(g)}" aria-pressed="${g === gruppe}">${esc(g)}</button>`).join("");
  const mine = gruppe === "Mine bilder", l = mine ? egne.map(e => finn(e.id)) : BILDELISTE.filter(b => gruppe === "Alle" || b[2] === gruppe).map(b => finn(b[0]));
  $("egne").innerHTML = mine ? `<div class="egneknapper"><button type="button" class="chip" data-a="foto">Velg et foto</button><button type="button" class="chip" data-a="tegning">Velg en tegning fra Tegnebrettet</button></div><p class="tom">${egne.length ? "" : "Lag puslespill av dine egne foto og tegninger. "}Bildene ligger bare på denne enheten og sendes ikke noe sted.</p>` : "";
  $("galleri").innerHTML = l.map(b => { const k = klarePaa(b.id); return `<button type="button" class="bk" data-id="${b.id}"><img src="${b.mini}" alt="" loading="lazy" width="480" height="360"><span class="u"><b>${esc(b.navn)}</b><small>${k.length ? `Klart ${k.length === 1 ? "nivå " + k[0] : flertall(k.length, "nivå", "nivåer")}` : "Ikke lagt ennå"}</small></span></button>`; }).join("");
  vis("s-oppsett");
}
const tilForsiden = () => { history.replaceState(null, "", location.pathname + location.search); forside(); };
$("grupper").onclick = e => { const b = e.target.closest("[data-g]"); if (b) { gruppe = b.dataset.g; const y = scrollY; forside(); scrollTo(0, y); } };
$("galleri").onclick = e => { const b = e.target.closest("[data-id]"); if (b) location.hash = b.dataset.id; };
$("fortsett").onclick = e => { const b = e.target.closest("[data-fort]"); if (b) { const k = b.dataset.fort, i = k.lastIndexOf(":"); valgt = finn(k.slice(0, i)); fortsett(+k.slice(i + 1)); } };
$("egne").onclick = async e => { const a = e.target.closest("[data-a]"); if (!a) return; if (a.dataset.a === "foto") $("fil").click(); else velgTegning(); };
$("fil").onchange = async e => { const f = e.target.files[0]; e.target.value = ""; if (!f) return; try { const b = await EGNE.fraFil(f, "Bildet mitt " + new Date().toLocaleDateString("nb", { day: "numeric", month: "long" })); egne = await EGNE.alle(); location.hash = b.id; } catch (x) { spor("Det gikk ikke", "Bildet kan ikke åpnes her. Prøv et annet bilde.", null); } };
async function velgTegning() {
  $("tegninger").innerHTML = `<p class="tom">Henter tegningene …</p>`; aapne($("d-tegn")); let l = []; try { l = await EGNE.tegninger(); } catch (e) {}
  if (!l.length) { $("tegninger").innerHTML = `<p class="tom">Det er ingen tegninger på denne enheten ennå. Lag en på Tegnebrettet først.</p>`; return; }
  $("tegninger").innerHTML = l.slice(0, 60).map((m, i) => `<button type="button" class="bk" data-t="${i}"><img src="${EGNE.url(m.mini)}" alt=""><span class="u"><b>${esc(m.navn || "Tegning")}</b></span></button>`).join("");
  $("tegninger").onclick = async e => { const b = e.target.closest("[data-t]"); if (!b) return; $("tegninger").onclick = null; try { const n = await EGNE.fraTegning(l[+b.dataset.t]); egne = await EGNE.alle(); lukk($("d-tegn")); location.hash = n.id; } catch (x) { $("tegninger").innerHTML = `<p class="tom">Tegningen kan ikke åpnes her.</p>`; } };
}
// Et spørsmål med to knapper. Uten «ja» er det bare en beskjed.
function spor(tit, tekst, ja, gjor, nei = "Avbryt", neiGjor = null) { $("sp-nei").onclick = neiGjor; $("sp-t").textContent = tit; $("sp-i").textContent = tekst; $("sp-ja").hidden = !ja; $("sp-ja").textContent = ja || ""; $("sp-nei").textContent = ja ? nei : "OK"; $("sp-ja").onclick = () => { lukk($("d-spor")); gjor(); }; aapne($("d-spor")); }
document.addEventListener("click", e => { const l = e.target.closest("[data-lukk]"); if (l) lukk(l.closest("dialog")); const t = e.target.closest("[data-til]"); if (t) tilForsiden(); });

// ---------- Nivåene ----------
const nettFor = (b, n) => PUSLE.nett(b.forhold, NIVAA[n - 1]);
async function nivaaside(id) {
  const b = finn(id); if (!b) return tilForsiden(); valgt = b; document.body.classList.remove("spiller"); if (b.egen && !b.egen.forhold) { try { const i = await EGNE.bilde(b.mini); b.egen.forhold = i.naturalWidth / i.naturalHeight; } catch (e) { b.egen.forhold = 4 / 3; } } if (b.egen) b.forhold = b.egen.forhold;
  $("n-bilde").src = b.mini; $("n-navn").textContent = b.navn; const k = klarePaa(id); $("n-info").textContent = k.length ? `Du har klart ${flertall(k.length, "nivå", "nivåer")} med dette bildet.` : "Hvor mange brikker vil du ha?";
  $("nivaaer").innerHTML = NIVAA.map((_, i) => { const n = i + 1, g = nettFor(b, n), kl = k.includes(n), p = paagar[id + ":" + n]; return `<button type="button" class="nv${kl ? " klar" : ""}${p && p.t ? " i-gang" : ""}" data-n="${n}"><small>Nivå ${n}</small><b>${g.c * g.r}</b><span>${p && p.t ? andel(p) + " % ferdig" : "brikker"}</span>${kl ? `<i class="m" role="img" aria-label="Klart"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></i>` : ""}</button>`; }).join("");
  $("v-svak").checked = S.innst.svak !== "av"; $("v-snudd").checked = !!S.innst.snudd; $("v-lyd").checked = !!S.innst.lyd; $("n-slett").hidden = !b.egen; vis("s-nivaa"); $("n-navn").focus({ preventScroll: true });
}
$("v-svak").onchange = e => { S.innst.svak = e.target.checked ? "auto" : "av"; lagreS(); }; $("v-snudd").onchange = e => { S.innst.snudd = e.target.checked; lagreS(); }; $("v-lyd").onchange = e => { S.innst.lyd = e.target.checked; lagreS(); };
$("nivaaer").onclick = e => { const b = e.target.closest("[data-n]"); if (!b) return; const n = +b.dataset.n, p = paagar[valgt.id + ":" + n]; if (p && p.t) { spor("Du er alt i gang", `Du har lagt ${andel(p)} % av dette puslespillet.`, "Fortsett", () => fortsett(n), "Start på nytt", () => nytt(n)); } else nytt(n); };
$("n-slett").onclick = () => spor("Slette bildet?", "Bildet og puslespillene med det forsvinner fra denne enheten.", "Slett", async () => { const id = valgt.id; try { await EGNE.slett(id); } catch (e) {} Object.keys(paagar).filter(k => k.startsWith(id + ":")).forEach(k => delete paagar[k]); lagreP(); egne = await EGNE.alle(); tilForsiden(); });

// ---------- Puslingen ----------
const svakhet = n => S.innst.svak === "av" ? 0 : n <= 3 ? .34 : n <= 6 ? .24 : .16;
const nytt = n => { delete paagar[valgt.id + ":" + n]; lagreP(); const g = nettFor(valgt, n); begynn(n, { c: g.c, r: g.r, fro: Math.floor(Math.random() * 1e9) + 1, snudd: !!S.innst.snudd, sek: 0, hjelp: 0 }); };
const fortsett = n => { const p = paagar[valgt.id + ":" + n]; p ? begynn(n, p) : nytt(n); };
async function lastBilde(b, maks) { const u = b.egen ? EGNE.url(b.egen.jpg) : b.stor, i = await EGNE.bilde(u), s = Math.min(1, maks / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(i.naturalWidth * s); c.height = Math.round(i.naturalHeight * s); const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(i, 0, 0, c.width, c.height); if (b.egen) URL.revokeObjectURL(u); return c; }
async function begynn(n, p) {
  stopp(); const b = valgt, nokkel = b.id + ":" + n; naa = { b, n, nokkel, p, sist: Date.now(), aktiv: Date.now() }; const denne = naa; document.body.classList.add("spiller"); vis("s-spill"); $("fasit").hidden = true; $("k-kant").setAttribute("aria-pressed", "false"); lagt(p.t ? p.t.laast.length : 0, p.c * p.r); tips("Gjør klar brikkene …", 0); if (location.hash !== "#" + b.id) history.replaceState(null, "", "#" + b.id); history.pushState({ spill: 1 }, "", "#" + b.id);
  let c; try { c = await lastBilde(b, Math.max(screen.width, screen.height) * Math.min(3, devicePixelRatio || 1) > 1500 ? 2000 : 1500); } catch (e) { if (naa === denne) { ut(); spor("Bildet lastes ikke", "Sjekk nettet, og prøv igjen.", null); } return; }
  if (naa !== denne) return; await new Promise(r => setTimeout(r, 30)); if (naa !== denne) return;
  spill = PUSLE.start({ lerret: $("lerret"), bilde: c, c: p.c, r: p.r, fro: p.fro, snudd: p.snudd, svak: svakhet(n), tilstand: p.t, ved: { endret: () => { naa.aktiv = Date.now(); clearTimeout(lagreT); lagreT = setTimeout(lagreSpill, 350); }, lagt, klikk: s => { spiller(LYD[s]); if (s === "plass" || s === "sammen") vibrer(12); if (s === "ta") tips(""); }, si: t => { $("sier").textContent = t; }, ferdig } });
  $("zoom").hidden = p.c * p.r < 20; vaaken(true); tikkT = setInterval(tikk, 1000); tips(p.t ? "" : p.snudd ? "Dra brikkene opp på bordet. Trykk på en brikke for å snu den." : "Dra brikkene fra skuffen og inn i rammen.", 5000); $("lerret").focus({ preventScroll: true });
}
let tipsT = 0; function tips(t, ms) { clearTimeout(tipsT); $("tips").hidden = !t; $("tips").textContent = t || ""; if (t && ms) tipsT = setTimeout(() => { $("tips").hidden = true; }, ms); }
function lagt(a, t) { const f = $("framdrift"); f.setAttribute("aria-valuemax", t); f.setAttribute("aria-valuenow", a); f.querySelector("i").style.width = a / t * 100 + "%"; f.querySelector("span").textContent = `${a} av ${t}`; }
// Tiden går bare når siden er synlig og det er gjort noe det siste minuttet
function tikk() { if (!naa || !spill || naa.ferdig) return; if (document.visibilityState === "visible" && Date.now() - naa.aktiv < 60000) naa.p.sek++; }
function lagreSpill() { clearTimeout(lagreT); if (!naa || !spill || naa.ferdig) return; const t = spill.tilstand(); if (!t.laast.length && !t.g.length && !naa.p.t) return; naa.p.t = t; naa.p.endret = Date.now(); paagar[naa.nokkel] = naa.p; lagreP(); }
function stopp() { lagreSpill(); clearInterval(tikkT); clearTimeout(tipsT); $("tips").hidden = true; if (spill) spill.slipp(); spill = null; naa = null; vaaken(false); }
function ut() { const id = naa ? naa.b.id : valgt && valgt.id; stopp(); lukk($("d-mer")); lukk($("d-ferdig")); id ? nivaaside(id) : tilForsiden(); }
function ferdig() {
  const { nokkel, n, p, b } = naa; clearTimeout(lagreT); naa.ferdig = true; vaaken(false); delete paagar[nokkel]; lagreP(); lesAlt(); const forste = !S.ferdig[nokkel], f = S.ferdig[nokkel] = S.ferdig[nokkel] || { n: 0 }; f.n = (f.n || 0) + 1; f.b = f.b ? Math.max(f.b, -p.sek) : -p.sek; if (!p.hjelp) f.u = (f.u || 0) + 1; if (p.snudd) f.s = (f.s || 0) + 1;
  // Mynter til skattkisten på Barnas side: første gang for hvert bilde og nivå, og høyst 30 om dagen
  let m = 0; const dag = iso(new Date()); if (forste && typeof SKATT !== "undefined") { m = Math.min(MYNT[n - 1], MYNT_DAG - (S.mynt[dag] || 0)); if (m > 0) { m = SKATT.gi(m, "puslespill", "pusle-" + (b.egen ? "eget-" + dag + "-" + n : nokkel)); S.mynt = Object.fromEntries(Object.entries(S.mynt).filter(([k]) => k >= iso(new Date(Date.now() - 6048e5)))); S.mynt[dag] = (S.mynt[dag] || 0) + m; } else m = 0; } lagreS();
  spiller(PIP.seier); setTimeout(() => { if (naa && naa.ferdig) konfetti(); }, 500);
  if (window.KONTO) KONTO.resultat("puslespill", `Puslespill, ${b.egen ? "eget bilde" : b.navn}: ${p.c * p.r} brikker på ${klokka(p.sek)}`, { hjelp: p.hjelp || 0 });
  $("f-info").textContent = `${p.c * p.r} brikker på ${klokka(p.sek)}${p.hjelp ? `, med hjelp til ${flertall(p.hjelp, "brikke", "brikker")}` : ""}.`; $("f-mynt").hidden = !m; $("f-mynt").textContent = m ? `+ ${flertall(m, "mynt", "mynter")} til skattkisten` : "";
  const nn = n < 12 ? n + 1 : 0; $("f-neste").hidden = !nn; if (nn) { const g = nettFor(b, nn); $("f-neste").textContent = `Nivå ${nn}: ${g.c * g.r} brikker`; $("f-neste").onclick = () => { lukk($("d-ferdig")); valgt = b; fortsett(nn); }; }
  const denne = naa; setTimeout(() => { if (naa === denne) { aapne($("d-ferdig")); $("f-t").focus(); } }, rolig() ? 300 : 1700);
}
$("f-nytt").onclick = () => { stopp(); lukk($("d-ferdig")); tilForsiden(); };
$("k-ut").onclick = () => history.state && history.state.spill ? history.back() : ut();
$("k-hint").onclick = () => { if (spill && !naa.ferdig && spill.hint()) naa.p.hjelp = (naa.p.hjelp || 0) + 1; };
$("k-bilde").onclick = () => { const f = $("fasit"); f.querySelector("img").src = naa.b.egen ? naa.b.mini : naa.b.stor; f.querySelector("img").alt = naa.b.navn; f.hidden = !f.hidden; if (!f.hidden) f.focus(); };
$("fasit").onclick = () => { $("fasit").hidden = true; $("k-bilde").focus(); };
$("k-kant").onclick = e => { if (spill) e.currentTarget.setAttribute("aria-pressed", spill.kanter()); };
$("k-mer").onclick = () => { $("m-svak").checked = S.innst.svak !== "av"; $("m-lyd").checked = S.innst.lyd; aapne($("d-mer")); };
$("m-svak").onchange = e => { S.innst.svak = e.target.checked ? "auto" : "av"; lagreS(); if (spill) spill.svak(svakhet(naa.n)); }; $("m-lyd").onchange = e => { S.innst.lyd = e.target.checked; lagreS(); };
$("m-rydd").onclick = () => { if (spill) spill.rydd(); lukk($("d-mer")); }; $("m-bland").onclick = () => { if (spill) spill.bland(); lukk($("d-mer")); };
$("m-nytt").onclick = () => { lukk($("d-mer")); spor("Starte på nytt?", "Alle brikkene går tilbake i skuffen.", "Start på nytt", () => { const n = naa.n; valgt = naa.b; naa.ferdig = true; stopp(); nytt(n); }); };
$("zoom").onclick = e => { const b = e.target.closest("[data-z]"); if (b && spill) +b.dataset.z ? spill.zoom(+b.dataset.z) : spill.tilpass(); };

// ---------- Adressen: #<bilde> er nivåsiden ----------
function rute() { const id = decodeURIComponent(location.hash.slice(1)); if (naa) stopp(); document.querySelectorAll("dialog[open]").forEach(lukk); id ? nivaaside(id) : forside(); }
addEventListener("hashchange", () => { if (!naa) rute(); }); addEventListener("popstate", () => { if (naa || document.body.classList.contains("spiller")) rute(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") lagreSpill(); }); addEventListener("pagehide", lagreSpill);
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("fasit").hidden) $("fasit").hidden = true; });
window.SYNK_NYTT = () => { lesAlt(); if (!naa && $("s-oppsett").classList.contains("on")) forside(); };
window.PUSLETEST = { spill: () => spill, naa: () => naa };
(async () => { egne = await EGNE.alle(); if (history.state && history.state.spill) history.replaceState(null, "", location.hash || location.pathname); rute(); })();
}
