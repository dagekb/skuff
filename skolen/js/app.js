/* ============================================================
   Stjernereisen: tilstanden, fremgangen, utseendet og ruten
   (øktene ligger i okt.js, sidene i sider.js, og siden startes der)

   Hvert fag på hvert trinn har fem vanskelighetsgrader (GRADER i
   plan.js), og hver ferdighet har ett oppdrag på hver grad: 10
   riktige svar på første forsøk. Hvert oppdrag gir én stjerne.

   Fremgangen ligger i localStorage (skuff-stjernereisen-v1) og
   følger med til andre enheter via /barn/synk.js. Tall slås sammen
   med «høyest vinner», tekst med «nyest vinner». Derfor er det som
   kan gå ned igjen (repetisjon, startplanet), lagret som tekst.
     p[id] = { o: {"1": 10, "2": 4}  riktige i hvert oppdrag
               s: stjerner fra før det ble fem grader (1–3). Grad 1 til s regnes som fullført. Skrives aldri lenger
               r: riktige, f: feil i alt, m: rekord i hurtigtrening, h: "–,boks,sist,neste" (repetisjon) }
     mestre["matte-5"] = dagen man ble Planetmester (bestått prøve på grad 3)
     prover["matte-5:2"] = dagen prøven på grad 2 ble bestått (åpner grad 3 for alt)
     aapnet["matte"] = høyeste trinn som er åpnet. Det stenges aldri igjen, også om planen får flere ferdigheter
   ============================================================ */
const NOKKEL = "skuff-stjernereisen-v1";
const $ = s => document.querySelector(s), app = $("#app");
const objekt = o => o && typeof o === "object" && !Array.isArray(o) ? o : {};
const DAG = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const klem = (x, a, b) => Math.max(a, Math.min(b, x));
const listeTekst = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
let S, okt = null;

function lesS() {
  let d = {}; try { d = objekt(JSON.parse(localStorage.getItem(NOKKEL))); } catch (e) {}
  for (const k of ["p", "mestre", "prover", "aapnet", "tekster", "dager", "innst", "startx"]) d[k] = objekt(d[k]);
  d.v = 1; if (typeof d.start !== "string" || !/^\d+,\d+,\d+$/.test(d.start)) d.start = ""; if (typeof d.rakett !== "string") d.rakett = "0,0,0,0";
  S = d; VALG.lyd = S.innst.lyd !== false; VALG.haand = S.innst.haand !== false; omraadeHurtig = {}; settStil();
}
function lagre() { try { localStorage.setItem(NOKKEL, JSON.stringify(S)); } catch (e) {} }
const navn = () => { try { return SKATT.profil().navn || ""; } catch (e) { return ""; } };

/* ---------- Trinn og utseende ----------
   Utseendet følger det høyeste av trinnet eleven går på og trinnet som vises: en 13-åring som repeterer 4. trinn, skal ikke få planeter og romvesener,
   og ingen skal få dem på sidene for 8. trinn (eieren ba om det 28. desember 2026). visT er trinnet som vises, 0 på sidene som ikke hører til et trinn. */
let visT = 0;
const STILER = {
  lek: { navn: "Leken (0–4)", ros: ["Riktig!", "Bra!", "Flott!", "Akkurat!", "Kjempebra!", "Der satt den!", "Helt riktig!", "Supert!", "Strålende!", "Knallbra!"], trost: ["Ikke helt. Prøv én gang til.", "Nesten der. Se en gang til.", "Ikke denne gangen. Prøv igjen!"], rettet: "Ja, nå ble det riktig!", losning: "Sånn gjør vi det:",
    app: "Stjernereisen", hjem: "Kartet", tilHjem: "Til kartet", dagens: "Dagens reise", dagensFerdig: "Dagens reise er ferdig!", prove: "Planetprøven", hurtig: "Meteorregn", hurtigIkon: "☄️", sted: t => TRINN[t].planet, stedU: t => TRINN[t].navn },
  toff: { navn: "Tøff (5–7)", ros: ["Riktig!", "Treff!", "Sterkt!", "Der satt den!", "Presist!", "Helt riktig!", "Skarpt!"], trost: ["Ikke helt. Ett forsøk til.", "Nær. Se en gang til.", "Ikke den. Prøv igjen."], rettet: "Nå sitter den!", losning: "Slik løses den:",
    app: "Skolen", hjem: "Hjem", tilHjem: "Til forsiden", dagens: "Dagens oppdrag", dagensFerdig: "Dagens oppdrag er utført", prove: "Sluttprøven", hurtig: "Hurtigtrening", hurtigIkon: "⏱", sted: t => TRINN[t].navn, stedU: () => "" },
  ren: { navn: "Ren (8–VG3)", ros: ["Riktig.", "Riktig.", "Helt riktig.", "Stemmer."], trost: ["Ikke riktig. Du har ett forsøk til.", "Ikke helt. Se over én gang til."], rettet: "Riktig på andre forsøk.", losning: "Løsning:",
    app: "Skolen", hjem: "Hjem", tilHjem: "Til forsiden", dagens: "Dagens økt", dagensFerdig: "Dagens økt er ferdig", prove: "Nivåprøven", hurtig: "Hurtigtrening", hurtigIkon: "⏱", sted: t => TRINN[t].navn, stedU: () => "" }
};
const farge = fag => `var(--fag-${fag})`, lysfarge = fag => `color-mix(in srgb,var(--fag-${fag}) 22%,#fff)`;
let STIL = "lek"; const O = k => STILER[STIL][k];
// Trinnet eleven går på. Er det ikke valgt, brukes det midterste av startplanetene.
const klasse = () => { const k = parseInt(S.innst.klasse, 10); if (k >= 0 && k <= 13) return k; const l = (S.start || "1,1,1").split(",").map(Number).sort((a, b) => a - b); return klem(l[1] || 0, 0, 13); };
const stilFor = k => k <= 4 ? "lek" : k <= 7 ? "toff" : "ren";
function settStil() {
  STIL = STILER[S.innst.stil] ? S.innst.stil : stilFor(Math.max(klasse(), visT)); const h = document.documentElement; if (h.dataset.stil !== STIL) { h.dataset.stil = STIL; tegnMeny(); }
  h.classList.toggle("minst", STIL === "lek" && klasse() <= 1); try { localStorage.setItem("sr-stil", STIL); } catch (e) {} document.title = O("app"); const m = $("meta[name=theme-color]"); if (m) m.content = getComputedStyle(h).getPropertyValue("--rom").trim() || "#1b1740";
}

// Tegnene på knappene: emoji for de yngre, rolige streker for de eldre
const LINJE = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const KNT = k => STIL === "ren" ? { lyd: LINJE('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'), bok: LINJE('<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>'), hint: LINJE('<path d="M9 18h6M10 21h4M8.500 14.500a6 6 0 1 1 7 0c-.8.700-1 1.500-1 1.500h-5s-.2-.8-1-1.500z"/>') }[k] : { lyd: "🔊", bok: "📘", hint: "💡" }[k];

/* ---------- Kurs på videregående ---------- */
const KURS = { matte: { 11: ["1P", "1T"], 12: ["2P", "R1", "S1"], 13: ["R2", "S2"] }, samfunn: { 11: ["Geografi", "Samfunnskunnskap"] }, natur: { 11: ["Studieforberedende", "Yrkesfag"] } };
const kursene = (fag, t) => (KURS[fag] || {})[t] || [], kursNavn = (fag, t) => (fag === "matte" ? "kurs" : "kurs-" + fag) + t;   // hva valget heter i S.innst
const kursValg = (fag, t) => omraadeAlle(fag, t).some(f => f.kurs) ? kursene(fag, t) : [];
const omraadeAlle = (fag, t) => FERDIGHETER.filter(f => f.fag === fag && f.trinn === t);
kursFor = (fag, t) => S && kursene(fag, t).includes(S.innst[kursNavn(fag, t)]) ? S.innst[kursNavn(fag, t)] : "";
const nk2 = (fag, t) => fag + "-" + t + (kursFor(fag, t) ? "-" + kursFor(fag, t) : "");

/* ---------- Fremgang ---------- */
const P = id => S.p[id] || { r: 0, f: 0 };
const per = f => f.per || PER_OPPDRAG;
const riktige = (f, g) => { const p = P(f.id); return g <= (p.s || 0) ? per(f) : Math.min(per(f), (p.o && +p.o[g]) || 0); };
const klart = (f, g) => riktige(f, g) >= per(f);
const antStj = f => { let n = 0; for (let g = 1; g <= 5; g++) if (klart(f, g)) n++; return n; };
const provd = f => { const p = P(f.id); return !!(p.r || p.f); };
const alleStjerner = () => { let n = 0; for (const id in S.p) if (FERD[id]) n += antStj(FERD[id]); return n; };
const H = id => { const [, b, sist, neste] = String(P(id).h || "1,0,0,0").split(",").map(Number); return { b: b || 0, sist: sist || 0, neste: neste || 0 }; };
const skrivP = id => S.p[id] || (S.p[id] = { r: 0, f: 0 });
const settH = (id, h) => { skrivP(id).h = [1, h.b, h.sist, h.neste].join(","); };
const xp = () => { let n = 0; for (const id in S.p) n += S.p[id].r || 0; return n; };
// Nivå for de som liker det: hvert nivå trenger litt mer enn det forrige
const spillnivaa = x => { let n = 1, k = 25; while (x >= k) { x -= k; n++; k = 25 + n * 5; } return { n, x, k }; };

const startTrinn = fag => { const i = FAGLISTE.indexOf(fag); return i < 3 ? +(S.start || "1,1,0").split(",")[i] : S.startx[fag] !== undefined ? klem(parseInt(S.startx[fag], 10) || 0, 0, 13) : klasse(); };
const settStart = (fag, n) => { const i = FAGLISTE.indexOf(fag); if (i >= 3) { S.startx[fag] = String(n); return; } const l = (S.start || "1,1,0").split(","); l[i] = n; S.start = l.join(","); };
const mester = (fag, t) => !!S.mestre[nk2(fag, t)] || !!S.mestre[fag + "-" + t];
const bestaatt = (fag, t, g) => !!S.prover[nk2(fag, t) + ":" + g] || g <= 3 && mester(fag, t);

// Alt i ett fag på ett trinn: a = riktige svar, av = alle oppgavene, for hver grad og i alt
function omr(fag, t) {
  const l = omraade(fag, t), g = [0, 0, 0, 0, 0, 0]; let av = 0, stj = 0;
  for (const f of l) { av += per(f); if (!S.p[f.id]) continue; for (let i = 1; i <= 5; i++) { const n = riktige(f, i); g[i] += n; if (n >= per(f)) stj++; } }
  const sum = g.reduce((a, b) => a + b, 0); return { l, g, av, sum, alt: av * 5, andel: av ? sum / (av * 5) : 0, kjerne: av ? (g[1] + g[2] + g[3]) / (av * 3) : 1, stj };
}
// Et trinn åpner seg når 60 % av grad 1–3 på trinnet før er gjort, eller når man er Planetmester der. I den rene stilen er alt åpent.
function apen(fag, t) {
  if (S.innst.apent || STIL === "ren" || t <= startTrinn(fag) + 1 || t <= (S.aapnet[fag] || 0)) return true;
  let vei = false; for (let i = t - 1; i > startTrinn(fag); i--) if (omraade(fag, i).length) { vei = true; if (!mester(fag, i) && omr(fag, i).kjerne < .6) return false; }
  if (!vei) return false;   // faget begynner lenger oppe (fysikk, kjemi og biologi på VG2): ikke åpent for de yngre
  S.aapnet[fag] = Math.max(S.aapnet[fag] || 0, t); return true;
}
// En grad er åpen når den forrige er gjort, eller når prøven på den forrige er bestått
const gradApen = (f, g) => g === 1 || S.innst.apent || STIL === "ren" || klart(f, g - 1) || klart(f, g) || riktige(f, g) > 0 || bestaatt(f.fag, f.trinn, g - 1);
const ferdigGrad = (fag, t, g) => { const o = omr(fag, t); return o.av > 0 && o.g[g] >= o.av; };
// Graden man er på: den laveste som ikke er ferdig
const herGrad = (fag, t) => { const o = omr(fag, t); for (let g = 1; g <= 5; g++) if (o.g[g] < o.av && !bestaatt(fag, t, g)) return g; for (let g = 1; g <= 5; g++) if (o.g[g] < o.av) return g; return 5; };
// Fagene eleven har nå. Fysikk vises ikke for en seksåring, men er alltid å finne under trinnet sitt, og blir med når man har begynt på det
const fagHer = f => !!omraade(f, klasse()).length && !(f === "natur" && klasse() > 11) || !klasse() && !!omraade(f, 1).length || S.startx[f] !== undefined || Object.keys(S.p).some(id => FERD[id] && FERD[id].fag === f);
const mineFag = () => FAGLISTE.filter(f => FAGLISTE.indexOf(f) < 3 ? omraadeFinnes(f) : omraadeFinnes(f) && fagHer(f)), omraadeFinnes = f => FERDIGHETER.some(x => x.fag === f);
// Trinnet man er på i faget nå: det første åpne der grad 1–3 ikke er ferdig
function her(fag) { for (let t = startTrinn(fag); t < 14; t++) if (omraade(fag, t).length && apen(fag, t) && !mester(fag, t) && omr(fag, t).kjerne < 1) return t; for (let t = 13; t >= 0; t--) if (omraade(fag, t).length && apen(fag, t)) return t; return 0; }
// Neste oppdrag i faget på trinnet: laveste grad først, i planens rekkefølge. Ett man er i gang med, går foran de andre på samme grad
function nesteOppdrag(fag, t, utenom = []) {
  const l = omraade(fag, t).filter(f => !utenom.includes(f.id)); const g0 = herGrad(fag, t);
  for (const g of [g0, 1, 2, 3, 4, 5]) { const k = l.filter(f => !klart(f, g) && gradApen(f, g)); if (k.length) return { f: k.find(f => riktige(f, g) > 0) || k[0], g }; }
  return null;
}

const INTERVALL = [1, 2, 4, 9, 21, 45, 90];
function noter(f, ok, g) {   // ett svar på en ferdighet (første forsøk). g: graden, eller 0 når svaret ikke skal telle i et oppdrag
  const p = skrivP(f.id), for0 = g ? klart(f, g) : true; if (ok) p.r = (p.r || 0) + 1; else p.f = (p.f || 0) + 1;
  if (ok) { S.dager[DAG()] = (S.dager[DAG()] || 0) + 1; if (g && !for0) { p.o = objekt(p.o); p.o[g] = Math.min(per(f), (+p.o[g] || 0) + 1); } }
  return !!g && !for0 && klart(f, g);   // sant når oppdraget ble ferdig nå
}
function repeter(id, ok) { const h = H(id), d = DAG(); if (ok) { if (h.neste <= d) h.b = Math.min(h.b + 1, INTERVALL.length); } else h.b = Math.max(0, h.b - 2); h.sist = d; h.neste = d + INTERVALL[Math.max(0, h.b - 1)]; settH(id, h); }
function dagerPaaRad() { let d = DAG(), n = 0; if (!S.dager[d]) d--; while (S.dager[d]) { n++; d--; } return n; }
const dagsmaal = () => +(S.innst.maal || 10);
function mynter(n, nokkel) { try { return SKATT.gi(n, "stjernereisen", nokkel); } catch (e) { return 0; } }
// En mynt per riktige svar på første forsøk, men høyst 40 om dagen herfra.
function mynterFor() { const k = "sr-mynt-" + DAG(); let n = 0; try { n = +localStorage.getItem(k) || 0; if (n >= 40) return; for (const x of Object.keys(localStorage)) if (x.startsWith("sr-mynt-") && x !== k) localStorage.removeItem(x); localStorage.setItem(k, n + 1); } catch (e) {} mynter(1); }

// Før det ble fem grader, var et trinn ferdig med én stjerne på 60 % av ferdighetene. Det som var åpent da, skal fortsatt være åpent.
const FOR = { lesing: [12, 16, 15, 11, 12, 8, 7, 7, 6, 7, 8, 13, 7, 10], skriving: [12, 14, 19, 17, 13, 9, 10, 9, 9, 8, 7, 7, 7, 8], matte: [14, 15, 14, 19, 19, 17, 15, 16, 15, 16, 15, 37, 43, 34] };
function flyttGammelt() {
  const gamle = Object.keys(S.p).filter(id => S.p[id].s > 0 && FERD[id]); if (!gamle.length) return;
  for (const fag in FOR) for (let t = startTrinn(fag); t < 13; t++) { const n = gamle.filter(id => FERD[id].fag === fag && FERD[id].trinn === t).length; if (n >= FOR[fag][t] * .6 || S.mestre[fag + "-" + t]) S.aapnet[fag] = Math.max(S.aapnet[fag] || 0, t + 1); else break; }
}

/* ---------- Boksen ---------- */
const lesNaa = () => STEMME.paa();   // Leser siden av seg selv? Bryteren for stemmen er felles for hele skuff.no (/stemme.js).
function boks(html, klasse = "") { const d = $("#boks"); d.className = klasse; d.innerHTML = `<button class="lukk" type="button" aria-label="Lukk">✕</button><div class="binni">${html}</div>`; d.querySelector(".lukk").onclick = () => d.close(); d.onclose = () => TI(); if (!d.open) d.showModal(); d.scrollTop = 0; return d.querySelector(".binni"); }
const forklaringFor = f => { SIMTRINN = f.trinn; try { const s = typeof f.forklar === "function" ? f.forklar() : f.forklar; return (Array.isArray(s) ? s : [s]).filter(Boolean); } catch (e) { console.error(f.id, e); return [{ t: f.om || f.navn }]; } };
function visForklaring(f, { knapp, ferdig } = {}) {
  const x = boks(`<div class="fb-fork"><p class="midt">Henter forklaringen …</p></div>`, "bred");
  hentFor(f).then(() => { if ($("#boks").open) FORKLAR(x.firstChild, forklaringFor(f), { tittel: f.navn, les: lesNaa(), knapp: knapp || "Ferdig", ferdig: () => { $("#boks").close(); if (ferdig) ferdig(); } }); }).catch(() => { x.firstChild.innerHTML = nettfeil(); });
}
const nettfeil = () => `<div class="midt"><h2>Får ikke hentet oppgavene</h2><p>Sjekk nettet, og prøv igjen.</p></div>`;

/* ---------- Ruten ---------- */
let forrigeRute = null;
function gaa(h) { if (location.hash === "#" + h) rute(); else location.hash = h; }
function rute() {
  TI(); if (okt) { okt.stopp(); okt = null; } if (window.film0) film0();
  const [a, b, c, e] = decodeURIComponent(location.hash.slice(1)).split("/"), D = document.body; D.dataset.side = a || "kart"; D.classList.toggle("i-okt", ["ov", "reise", "prove", "mester", "start", "meteor"].includes(a));
  visT = klem(["planet", "om"].includes(a) ? +b || 0 : ["ov", "laer"].includes(a) && FERD[b] ? FERD[b].trinn : ["prove", "mester"].includes(a) ? +c || 0 : 0, 0, 13); settStil();
  document.querySelectorAll(".bunn a").forEach(x => x.classList.toggle("pa", x.dataset.f === (MENY().some(m => m[0] === a) ? a : "")));
  const sider = { "": hjem, kart: hjem, planet: () => planet(+b, c, +e), om: () => omTrinnet(+b, c), laer: () => gangside(b, c), ov: () => ov(b, +c), reise, prove: () => mesterproven(b, +c, +e || 3), mester: () => mesterproven(b, +c, 3), start: () => b ? plassering(b) : velkommen(), meteor: () => meteor(b), mannskap, rakett: verksted, tekster, fremgang, voksen, diplom: () => diplom(+b) };
  if (!S.start && !["start", "voksen"].includes(a)) { velkommen(); return; }
  try { (sider[a] || hjem)(); } catch (x) { console.error(x); app.innerHTML = `<div class="kort midt"><h2>Oi, noe gikk galt</h2><p>Trykk for å gå tilbake.</p><a class="knapp" href="#">Til forsiden</a></div>`; }
  if (forrigeRute !== location.hash) { if (a && a !== "kart") scrollTo(0, 0); forrigeRute = location.hash; }
}
// Noen nettlesere legger for mye luft etter rottegnet. Den måles én gang når matteskriften er lastet, og trekkes fra i stilen (msqrt).
function rotluft() { const d = document.createElement("div"); d.style.cssText = "position:absolute;visibility:hidden;font-size:100px"; d.innerHTML = MT("\\sqrt{25}"); document.body.append(d); const r = d.querySelector("msqrt"), n = r && r.querySelector("mn"); if (n) { const x = (r.getBoundingClientRect().right - n.getBoundingClientRect().right) / 100; if (x > .15 && x < 1) document.documentElement.style.setProperty("--rotluft", (.05 - x).toFixed(3) + "em"); } d.remove(); }
if (document.fonts && document.fonts.load) document.fonts.load('20px "Skuff Matte"').then(rotluft, rotluft);
const MENY = () => STIL !== "lek" ? [["", LINJE('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'), "Hjem"], ["fremgang", LINJE('<path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-7"/>'), "Fremgang"], ["tekster", LINJE('<path d="M4 20l1-4L16 5l3 3L8 19zM13 8l3 3"/>'), "Tekstene"], ["voksen", LINJE('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'), STIL === "ren" ? "Innstillinger" : "Voksne"]]
  : [["", "🪐", "Kart"], ["mannskap", "👾", "Mannskap"], ["rakett", "🚀", "Raketten"], ["tekster", "📓", "Tekstene"], ["voksen", "🔒", "Voksne"]];
function tegnMeny() { const b = $(".bunn"); if (b) b.innerHTML = MENY().map(([f, i, n]) => `<a href="#${f}" data-f="${f}"><span aria-hidden="true">${i}</span>${n}</a>`).join(""); const h = $(".topp .hjem"); if (h) { h.href = "../"; h.textContent = "← Skolen"; } }
function toppen() {
  $("#t-stj").innerHTML = STJERNE(true, 20) + " " + alleStjerner(); $("#t-rad").innerHTML = "🔥 " + dagerPaaRad(); $("#t-rad").hidden = !dagerPaaRad(); $("#t-mynt").hidden = STIL === "ren";
}
