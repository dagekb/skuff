/* ============================================================
   Stjernereisen: selve spillet

   Kartet (14 planeter), planetsiden (kapitler og ferdigheter),
   øktene, Planetmester, Meteorregn, mannskapet, raketten og
   sidene for de voksne. Adressen (#…) bestemmer hva som vises.

   Fremgangen ligger i localStorage (skuff-stjernereisen-v1) og
   følger med til andre enheter via /barn/synk.js. Tall slås sammen
   med «høyest vinner», tekst med «nyest vinner». Derfor er det som
   kan gå ned igjen (nivå, repetisjon, startplanet), lagret som tekst.
     p[id] = { s: stjerner 0–3, r: riktige, f: feil, m: rekord i Meteorregn, h: "nivå,boks,sist,neste" }
   ============================================================ */
const NOKKEL = "skuff-stjernereisen-v1";
const $ = s => document.querySelector(s), app = $("#app");
const objekt = o => o && typeof o === "object" && !Array.isArray(o) ? o : {};
const DAG = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const klem = (x, a, b) => Math.max(a, Math.min(b, x));
let S, okt = null;

function lesS() {
  let d = {}; try { d = objekt(JSON.parse(localStorage.getItem(NOKKEL))); } catch (e) {}
  for (const k of ["p", "mestre", "tekster", "dager", "innst"]) d[k] = objekt(d[k]);
  d.v = 1; if (typeof d.start !== "string" || !/^\d+,\d+,\d+$/.test(d.start)) d.start = ""; if (typeof d.rakett !== "string") d.rakett = "0,0,0,0";
  S = d; VALG.lyd = S.innst.lyd !== false; VALG.haand = S.innst.haand !== false;
}
function lagre() { try { localStorage.setItem(NOKKEL, JSON.stringify(S)); } catch (e) {} }
const P = id => S.p[id] || { s: 0, r: 0, f: 0 };
const H = id => { const [n, b, sist, neste] = String(P(id).h || "1,0,0,0").split(",").map(Number); return { n: klem(n || 1, 1, 5), b: b || 0, sist: sist || 0, neste: neste || 0 }; };
const settH = (id, h) => { const p = S.p[id] || (S.p[id] = { s: 0, r: 0, f: 0 }); p.h = [h.n, h.b, h.sist, h.neste].join(","); };
const startTrinn = fag => +(S.start || "1,1,0").split(",")[FAGLISTE.indexOf(fag)];
const settStart = (fag, n) => { const l = (S.start || "1,1,0").split(","); l[FAGLISTE.indexOf(fag)] = n; S.start = l.join(","); };
const navn = () => { try { return SKATT.profil().navn || ""; } catch (e) { return ""; } };
const alleStjerner = () => FERDIGHETER.reduce((n, f) => n + (P(f.id).s || 0), 0);
const mester = (fag, t) => !!S.mestre[fag + "-" + t];

/* ---------- Fremgang ---------- */
function omr(fag, t) { const l = omraade(fag, t), g = l.filter(f => P(f.id).s > 0).length; return { l, ferdig: g, andel: l.length ? g / l.length : 1, stj: l.reduce((n, f) => n + (P(f.id).s || 0), 0) }; }
function apen(fag, t) {
  if (S.innst.apent || t <= startTrinn(fag) + 1) return true;
  for (let i = t - 1; i > startTrinn(fag); i--) if (!mester(fag, i) && omr(fag, i).andel < .6) return false;
  return true;
}
// Planeten barnet er på nå i dette faget: den første åpne som ikke er ferdig
function her(fag) { for (let t = startTrinn(fag); t < 14; t++) if (omraade(fag, t).length && apen(fag, t) && omr(fag, t).andel < 1) return t; for (let t = 13; t >= 0; t--) if (omraade(fag, t).length && apen(fag, t)) return t; return 0; }
const INTERVALL = [1, 2, 4, 9, 21, 45, 90];
function noter(f, ok) {   // ett svar på en ferdighet (første forsøk)
  const p = S.p[f.id] || (S.p[f.id] = { s: 0, r: 0, f: 0 }); if (ok) p.r = (p.r || 0) + 1; else p.f = (p.f || 0) + 1;
  if (ok) S.dager[DAG()] = (S.dager[DAG()] || 0) + 1;
}
function repeter(id, ok) { const h = H(id), d = DAG(); if (ok) { if (h.neste <= d) h.b = Math.min(h.b + 1, INTERVALL.length); } else h.b = Math.max(0, h.b - 2); h.sist = d; h.neste = d + INTERVALL[Math.max(0, h.b - 1)]; settH(id, h); }
function dagerPaaRad() { let d = DAG(), n = 0; if (!S.dager[d]) d--; while (S.dager[d]) { n++; d--; } return n; }
const dagsmaal = () => +(S.innst.maal || 10);
function mynter(n, nokkel) { try { return SKATT.gi(n, "stjernereisen", nokkel); } catch (e) { return 0; } }

/* ---------- Ruten ---------- */
const FANER = [["", "🪐", "Kart"], ["mannskap", "👾", "Mannskap"], ["rakett", "🚀", "Raketten"], ["tekster", "📓", "Tekstene"], ["voksen", "🔒", "Voksne"]];
let forrigeRute = null;
function gaa(h) { if (location.hash === "#" + h) rute(); else location.hash = h; }
function rute() {
  TI(); if (okt) { okt.stopp(); okt = null; }
  const [a, b, c] = decodeURIComponent(location.hash.slice(1)).split("/"); document.body.dataset.side = a || "kart"; document.body.classList.toggle("i-okt", ["ov", "reise", "mester", "start", "meteor"].includes(a));
  document.querySelectorAll(".bunn a").forEach(x => x.classList.toggle("pa", x.dataset.f === (["mannskap", "rakett", "tekster", "voksen"].includes(a) ? a : "")));
  const sider = { "": kart, kart, planet: () => planet(+b, c), ov: () => ov(b), reise: reise, mester: () => mesterproven(b, +c), start: () => b ? plassering(b) : velkommen(), meteor: () => meteor(b), mannskap, rakett: verksted, tekster, voksen, diplom: () => diplom(+b) };
  if (!S.start && !["start", "voksen"].includes(a)) { velkommen(); return; }
  try { (sider[a] || kart)(); } catch (e) { console.error(e); app.innerHTML = `<div class="kort midt"><h2>Oi, noe gikk galt</h2><p>Trykk for å gå tilbake til kartet.</p><a class="knapp" href="#">Til kartet</a></div>`; }
  if (forrigeRute !== location.hash) { if (a && a !== "kart") scrollTo(0, 0); forrigeRute = location.hash; }
}
function toppen() {
  $("#t-stj").innerHTML = STJERNE(true, 20) + " " + alleStjerner(); $("#t-rad").innerHTML = "🔥 " + dagerPaaRad(); $("#t-rad").hidden = !dagerPaaRad();
}

/* ---------- Velkommen og startplanet ---------- */
function velkommen() {
  document.body.classList.add("i-okt");
  app.innerHTML = `<div class="kort velk"><div class="velk-topp">${rakettSvg(S.rakett, { s: 130 })}<div><h1>Stjernereisen</h1><p>En romferd gjennom lesing, skriving og matte. Hver planet er ett trinn på skolen, fra førskolen og helt til siste året på videregående.</p></div></div>
    <label class="lbl" for="v-navn">Hva heter astronauten?</label><input id="v-navn" class="skrivefelt" maxlength="20" autocomplete="off" value="${escT(navn())}" placeholder="Navnet ditt">
    <p class="lbl">Hvilket trinn går du på?</p><div class="valg kort" id="v-trinn">${TRINN.map((t, i) => `<button type="button" class="valgk" data-i="${i}" aria-pressed="false">${t.navn}</button>`).join("")}</div>
    <button class="knapp stor" id="v-fram" disabled>Skyt opp raketten!</button><p class="liten">Er noe for lett eller for vanskelig? Du kan finne riktig startplanet for hvert fag etterpå.</p></div>`;
  let v = -1; app.querySelectorAll("#v-trinn button").forEach(b => b.onclick = () => { v = +b.dataset.i; app.querySelectorAll("#v-trinn button").forEach(x => x.setAttribute("aria-pressed", x === b)); $("#v-fram").disabled = false; PLING.trykk(); });
  $("#v-fram").onclick = () => { const n = $("#v-navn").value.trim(); if (n) try { SKATT.settProfil({ navn: n }); } catch (e) {} S.start = [v, v, v].join(","); lagre(); PLING.fanfare(); document.body.classList.remove("i-okt"); gaa(""); rute(); };
}
// Tre oppgaver per trinn. Går det bra, prøver vi neste trinn.
function plassering(fag) {
  if (!FAG[fag]) return gaa("");
  let t = Math.max(0, Math.min(startTrinn(fag), 12)), rett = 0, nr = 0, opp = null; const brukt = new Set(), bestaatt = () => nr > 0 && rett >= nr * .6;   // 2 av 3, 3 av 4: en tekst kan ha to spørsmål
  const ferdig = til => { til = klem(til, 0, 13); settStart(fag, til); lagre(); slutt({ tittel: "Startplaneten er funnet!", fig: planetSvg(til, { s: 150 }), tekst: `I ${FAG[fag].navn.toLowerCase()} starter du på **${TRINN[til].planet}** (${TRINN[til].navn}).`, knapper: [["Til planeten", `planet/${til}/${fag}`], ["Til kartet", ""]] }); };
  startOkt({
    tittel: "Finn startplaneten: " + FAG[fag].navn, farge: FAG[fag].farge, antall: 0, prove: true, vetIkke: true, maksDeler: 2,
    intro: { t: `Nå får du noen oppgaver i ${FAG[fag].navn.toLowerCase()}. De blir vanskeligere og vanskeligere, så det er helt meningen at du skal støte på noe du ikke kan. Trykk på «Vet ikke» når du er usikker.`, f: rakettSvg(S.rakett, { s: 120 }) },
    neste() {
      if (nr >= 3) { if (bestaatt()) { if (opp === false) return null; opp = true; t++; } else { if (opp === true) return null; opp = false; if (t === 0) return null; t--; } nr = 0; rett = 0; if (t > 13) return null; }
      const l = omraade(fag, t).filter(f => !f.uprovd); if (!l.length) return null; const ny = l.filter(f => !brukt.has(f.id)), f = tilfeldig().av(ny.length ? ny : l); brukt.add(f.id); return { f, n: 3 };
    },
    svart(x, ok) { nr++; if (ok) rett++; }, ferdig: () => ferdig(opp === false && bestaatt() ? t + 1 : t)
  });
}

/* ---------- Kartet ---------- */
function kart() {
  toppen(); const naa = FAGLISTE.map(her), hvor = Math.max(...naa), idag = S.dager[DAG()] || 0, maal = dagsmaal(), a = Math.min(1, idag / maal), nv = navn();
  app.innerHTML = `<section class="kort reisekort"><div class="ring" style="--a:${a}"><span>${idag >= maal ? "✓" : idag}</span></div><div><h2>${nv ? `Hei, ${escT(nv)}!` : "Hei, astronaut!"}</h2><p>${idag >= maal ? "Dagens mål er nådd!" : `${maal - idag} riktige svar igjen til dagens mål`}</p></div><a class="knapp stor" href="#reise">🚀 Dagens reise</a>${STEMME.knapp("ikon")}</section>
    <div class="kart" role="list">${TRINN.map((t, i) => {
      const o = FAGLISTE.map(f => omr(f, i)), er = FAGLISTE.some(f => apen(f, i) && omraade(f, i).length), alle = FAGLISTE.every(f => mester(f, i) || !omraade(f, i).length);
      return `<a role="listitem" class="stopp${er ? "" : " stengt"}${i === hvor ? " her" : ""}" href="#planet/${i}" style="--i:${i}" aria-label="${t.planet}, ${t.navn}${er ? "" : ", låst"}">
        ${i === hvor ? `<span class="rk">${rakettSvg(S.rakett, { s: 74, figur: figurInni() })}</span>` : ""}${planetSvg(i, { s: 118, laast: !er })}
        <span class="skilt"><b>${t.planet}</b><small>${t.navn}${alle && o.some(x => x.l.length) ? " 👑" : ""}</small><span class="streker">${FAGLISTE.map((f, k) => `<i style="--f:${FAG[f].farge};--a:${o[k].andel}"${o[k].l.length ? "" : " hidden"}></i>`).join("")}</span></span></a>`;
    }).join("")}</div>`;
  const el = app.querySelector(".stopp.her"); if (el && (forrigeRute === null || forrigeRute !== location.hash)) requestAnimationFrame(() => el.scrollIntoView({ block: "center" }));
}
function figurInni() { try { if (!window.FIGUR) return ""; const f = SKATT.profil().figur; return f ? FIGUR.svg(f, { storrelse: 100 }).replace(/^[^]*?<svg[^>]*>/, "").replace(/<\/svg>[^]*$/, "") : ""; } catch (e) { return ""; } }

/* ---------- En planet ---------- */
function planet(t, fag) {
  toppen(); if (!TRINN[t]) return kart(); const f0 = FAG[fag] ? fag : (sessionStorage.getItem("sr-fag") || FAGLISTE.find(f => omr(f, t).andel < 1) || "lesing"); fag = f0; try { sessionStorage.setItem("sr-fag", fag); } catch (e) {}
  const F0 = FAG[fag], o = omr(fag, t), er = apen(fag, t), kap = kapitler(fag, t), v = vesen(t, fag);
  app.innerHTML = `<a class="tilb" href="#">← Kartet</a><header class="phode">${planetSvg(t, { s: 104, laast: !er })}<div><h1>${TRINN[t].planet}</h1><p>${TRINN[t].navn}</p></div></header>
    <nav class="fagvalg" aria-label="Fag">${FAGLISTE.map(f => { const x = omr(f, t); return `<a href="#planet/${t}/${f}" class="${f === fag ? "pa" : ""}" style="--f:${FAG[f].farge};--l:${FAG[f].lys}"${x.l.length ? "" : " hidden"}><span aria-hidden="true">${FAG[f].ikon}</span>${FAG[f].navn}<small>${x.ferdig}/${x.l.length}</small></a>`; }).join("")}</nav>
    ${er ? "" : `<div class="kort laast"><b>🔒 Denne planeten er ikke åpen i ${F0.navn.toLowerCase()} ennå</b><p>Klar minst seks av ti ferdigheter på ${TRINN[t - 1].planet}, eller bli Planetmester der, så åpner den seg. Du kan se forklaringene nå.</p></div>`}
    <div style="--f:${F0.farge};--l:${F0.lys}">${kap.map(k => `<section class="kap"><h2>${escT(k.navn)}</h2><div class="ferd">${k.l.map(f => { const p = P(f.id), forfall = p.s > 0 && H(f.id).neste <= DAG(); return `<button type="button" class="fk${p.s ? " klart" : ""}" data-id="${f.id}"><span class="fi" aria-hidden="true">${f.ikon || F0.ikon}</span><span class="fn"><b>${T(f.navn)}</b>${stjerner(p.s || 0, 17)}</span>${forfall ? `<span class="rep" title="Fint å repetere nå">↻</span>` : ""}${f.rask ? `<span class="met" title="Har Meteorregn">☄️</span>` : ""}</button>`; }).join("")}</div></section>`).join("") || `<p class="kort">Det er ingen oppgaver i ${F0.navn.toLowerCase()} på denne planeten.</p>`}
    ${o.l.length ? `<section class="kort mesterk${mester(fag, t) ? " er" : ""}">${vesenSvg(t, fag, { s: 92, skygge: !mester(fag, t) })}<div><h2>Planetmester</h2><p>${mester(fag, t) ? `Du er Planetmester i ${F0.navn.toLowerCase()} på ${TRINN[t].planet}. ${v.navn} er med på laget!` : `Ti oppgaver fra hele planeten. Klarer du åtte, blir du Planetmester, og en ny venn blir med på reisen.`}</p><a class="knapp" href="#mester/${fag}/${t}">${mester(fag, t) ? "Ta den igjen" : "Prøv"}</a></div></section>` : ""}
    ${t >= 1 && o.l.length && !S.innst.apent ? `<p class="liten midt">For lett eller for vanskelig? <a href="#start/${fag}">Finn riktig startplanet i ${F0.navn.toLowerCase()}</a></p>` : ""}</div>`;
  app.querySelectorAll(".fk").forEach(b => b.onclick = () => ferdighetsboks(FERD[b.dataset.id], er));
}
const forklaringFor = f => { try { const s = typeof f.forklar === "function" ? f.forklar() : f.forklar; return (Array.isArray(s) ? s : [s]).filter(Boolean); } catch (e) { console.error(f.id, e); return [{ t: f.om || f.navn }]; } };
// Leser siden av seg selv? Bryteren for stemmen er felles for hele skuff.no (/stemme.js).
const lesNaa = () => STEMME.paa();

function boks(html, klasse = "") { const d = $("#boks"); d.className = klasse; d.innerHTML = `<button class="lukk" type="button" aria-label="Lukk">✕</button><div class="binni">${html}</div>`; d.querySelector(".lukk").onclick = () => d.close(); d.onclose = () => TI(); if (!d.open) d.showModal(); d.scrollTop = 0; return d.querySelector(".binni"); }
function ferdighetsboks(f, er = true) {
  const p = P(f.id), h = H(f.id), F0 = FAG[f.fag];
  const d = boks(`<div class="fb" style="--f:${F0.farge};--l:${F0.lys}"><span class="fi stor">${f.ikon || F0.ikon}</span><h2>${T(f.navn)}</h2>${stjerner(p.s || 0, 34)}<p>${T(f.om || "")}</p>
    ${p.r || p.f ? `<p class="liten">${p.r || 0} riktige svar så langt. Nivå ${h.n} av 5.${p.m ? ` Rekord i Meteorregn: ${p.m}.` : ""}</p>` : ""}
    <div class="fbkn"><button class="knapp stor" data-g="ov" ${er ? "" : "hidden"}>${p.r || p.f ? "Øv" : "Start"}</button><button class="knapp lys" data-g="fork">📘 Se forklaringen</button>${f.rask && er ? `<button class="knapp lys" data-g="meteor">☄️ Meteorregn</button>` : ""}</div>
    <ul class="stjhjelp"><li>${stjerner(1, 15)} Fullfør med minst seks av ti riktige</li><li>${stjerner(2, 15)} Kom til nivå 3 med tre av fire riktige</li><li>${stjerner(3, 15)} Kom til nivå 5 med ni av ti riktige</li></ul></div>`);
  d.onclick = e => { const g = e.target.closest("[data-g]"); if (!g) return; if (g.dataset.g === "fork") { const x = boks(`<div class="fb-fork"></div>`, "bred"); FORKLAR(x.firstChild, forklaringFor(f), { tittel: f.navn, les: lesNaa(f), knapp: er ? "Nå prøver jeg!" : "Ferdig", ferdig: () => { $("#boks").close(); if (er) gaa("ov/" + f.id); } }); } else { $("#boks").close(); gaa(g.dataset.g + "/" + f.id); } };
}

/* ============================================================
   En økt med oppgaver
   v: { tittel, farge, antall, neste() -> {f, n} | null, svart(x, ok), ferdig(res), intro, prove, vetIkke }
   ============================================================ */
const ROS = ["Riktig!", "Bra!", "Flott!", "Akkurat!", "Kjempebra!", "Der satt den!", "Helt riktig!", "Supert!", "Strålende!", "Knallbra!"];
const TROST = ["Ikke helt. Prøv én gang til.", "Nesten der. Se en gang til.", "Ikke denne gangen. Prøv igjen!"];
function lagOppgave(f, n) {   // -> liste med oppgaver (en tekst med spørsmål gir flere)
  for (let i = 0; i < 6; i++) try { const o = f.oppgave(n, tilfeldig()); const feil = sjekkOppgave(o); if (feil.length) { console.warn(f.id, feil); continue; } return Array.isArray(o.deler) ? o.deler.map((d, k) => ({ ...d, passasje: o.passasje, forst: !k })) : [o]; } catch (e) { console.warn(f.id, e); }
  return null;
}
function startOkt(v) {
  document.body.classList.add("i-okt"); let ko = [], nr = 0, rett = 0, stoppet = false, naa = null, ctrl = null, forsok = 0, nesten = 0, laast = false, forrige = ""; const sett = new Set();
  app.innerHTML = `<div class="okt" style="--f:${v.farge}"><header class="ohode"><button class="rund" id="o-ut" type="button" aria-label="Avslutt">✕</button><div class="fremdrift" role="progressbar" aria-label="Fremdrift"><i></i></div>${STEMME.knapp("ikon")}<button class="rund" id="o-fork" type="button" aria-label="Se forklaringen" title="Forklaring">📘</button></header><p class="otittel"></p><div class="ofelt"></div><footer class="ofot"></footer></div>`;
  const felt = $(".ofelt"), fot = $(".ofot"), strek = $(".fremdrift i");
  $("#o-ut").onclick = () => { if (nr === 0 || v.prove && !nr) return history.length > 1 ? history.back() : gaa(""); const d = boks(`<div class="midt"><h2>Vil du avslutte?</h2><p>Det du har klart så langt, er lagret.</p><div class="fbkn"><button class="knapp" id="b-nei">Fortsett</button><button class="knapp lys" id="b-ja">Avslutt</button></div></div>`); d.querySelector("#b-nei").onclick = () => $("#boks").close(); d.querySelector("#b-ja").onclick = () => { $("#boks").close(); gaa(v.tilbake || ""); }; };
  $("#o-fork").onclick = () => { if (!naa) return; const x = boks(`<div class="fb-fork"></div>`, "bred"); FORKLAR(x.firstChild, forklaringFor(naa.f), { tittel: naa.f.navn, les: lesNaa(naa.f), knapp: "Tilbake til oppgaven", ferdig: () => $("#boks").close() }); };
  $("#o-fork").hidden = !!v.prove;
  const tast = e => { if ($("#boks").open || !naa) return; const i = e.target; if (e.key === "Enter") { if (i.tagName === "BUTTON" && !laast && i.closest(".ofelt")) return; const k = fot.querySelector(".hoved:not(:disabled)"); if (k) { e.preventDefault(); k.click(); } } else if (ctrl && ctrl.tast && !laast && !/INPUT|TEXTAREA/.test(i.tagName) && !e.metaKey && !e.ctrlKey) ctrl.tast(e.key); };
  document.addEventListener("keydown", tast);
  okt = { stopp() { stoppet = true; document.removeEventListener("keydown", tast); } };

  function neste() {
    if (stoppet) return; TI(); laast = false; forsok = nesten = 0; ctrl = null;
    if (v.antall && nr >= v.antall) ko = [];
    if (!ko.length) {
      let g = null, l = null; for (let i = 0; i < 12 && !l; i++) { g = v.antall && nr >= v.antall ? null : v.neste(nr, rett); if (!g) break; for (let k = 0; k < 5; k++) { l = lagOppgave(g.f, g.n); if (!l) break; const nok = JSON.stringify([l[0].sp, l[0].svar, l[0].tekst, l[0].fig && l[0].fig.length]); if (!sett.has(nok) || k === 4) { sett.add(nok); break; } } }
      if (!g || !l) { naa = null; return v.ferdig({ nr, rett }); }
      if (v.maksDeler) l = l.slice(0, v.maksDeler);
      ko = l.map(o => ({ ...g, o: { trinn: g.f.trinn, minus: g.f.minus, ...o } }));
    }
    naa = ko.shift(); const nyF = !v.prove && naa.f.id !== forrige && !P(naa.f.id).r && !P(naa.f.id).f && v.forklarNye !== false; forrige = naa.f.id;
    strek.style.width = (v.antall ? nr / v.antall * 100 : Math.min(92, nr * 7)) + "%"; if (v.farger) $(".okt").style.setProperty("--f", FAG[naa.f.fag].farge);
    $(".otittel").innerHTML = T(v.tittel || naa.f.navn) + (v.visNivaa ? ` <span class="niv" title="Nivå ${naa.n} av 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= naa.n ? "pa" : ""}"></i>`).join("")}</span>` : "");
    if (nyF) { fot.innerHTML = ""; felt.innerHTML = `<div class="kort nyf"><span class="merkel">Nytt</span><div></div></div>`; felt.style.animation = ""; $(".otittel").innerHTML = T(naa.f.navn); FORKLAR(felt.querySelector(".nyf div"), forklaringFor(naa.f), { les: lesNaa(naa.f), ferdig: vis }); scrollTo(0, 0); } else vis();
  }
  function vis() {
    if (stoppet) return; const o = naa.o, f = naa.f; TI();
    felt.innerHTML = `${o.passasje ? `<details class="passasje kort"${o.forst || matchMedia("(min-width:1000px)").matches ? " open" : " open"}><summary>${escT(o.passasje.tittel || "Les teksten")}</summary><div class="ptekst">${o.passasje.fig || ""}${String(o.passasje.tekst).split(/\n\s*\n/).map(a => `<p>${T(a)}</p>`).join("")}</div>${LYD.kanLese && f.trinn <= 7 ? `<button class="bytt" id="o-lesp" type="button">🔊 Les teksten for meg</button>` : ""}</details>` : ""}
      <div class="opg"><div class="sprad">${LYD.kanLese ? `<button class="rund liten" id="o-les" type="button" aria-label="Les oppgaven høyt">🔊</button>` : ""}<h2 class="sp">${T(o.sp)}</h2></div>${o.lyd ? `<button class="lydkn" id="o-lyd" type="button">🔊 <span>Hør</span></button>` : ""}${o.fig ? `<div class="ofig">${o.fig}</div>` : ""}<div class="svar"></div></div><div class="etter" aria-live="polite"></div>`;
    felt.classList.remove("inn"); void felt.offsetWidth; felt.classList.add("inn"); $(".okt").classList.toggle("todelt", !!o.passasje);
    const l = $("#o-les"), ly = $("#o-lyd"), lp = $("#o-lesp"); if (l) l.onclick = () => SI(o.les || o.sp); if (ly) ly.onclick = () => SI(o.lyd); if (lp) lp.onclick = () => SI(o.passasje.tekst);
    const auto = lesNaa(f) && !o.passasje; if (o.lyd) { if (auto) SI(o.les || o.sp, () => { if (!stoppet && naa.o === o && !laast) SI(o.lyd); }); } else if (auto) SI(o.les || o.sp);
    const fl = felt.querySelector(".svar"); let klar = false;
    const api = { endret: () => { if (!ctrl || laast) return; klar = ctrl.klar(); const b = fot.querySelector(".hoved"); if (b) b.disabled = !klar; }, svar: () => svar(), sjekk: () => { if (ctrl && ctrl.klar() && !laast) svar(); } };
    ctrl = null; const c = TYPER[o.type].bygg(fl, o, api); ctrl = c;
    fot.className = "ofot"; fot.innerHTML = `<div class="fotinn">${o.hint && !v.prove ? `<button class="knapp lys" id="o-hint" type="button">💡 Hint</button>` : ""}${v.vetIkke ? `<button class="knapp lys" id="o-vet" type="button">Vet ikke</button>` : ""}${c.straks ? "" : `<button class="knapp hoved" type="button" disabled>${TYPER[o.type].fri ? "Ferdig" : "Sjekk"}</button>`}</div>`;
    const hb = $("#o-hint"), hv = fot.querySelector(".hoved"), vi = $("#o-vet"); if (hb) hb.onclick = () => { hb.disabled = true; hintet(); }; if (hv) hv.onclick = () => svar(); if (vi) vi.onclick = () => dom(false); api.endret(); if (!o.passasje || o.forst) scrollTo(0, 0);
    else { const op = felt.querySelector(".opg"); if (op && innerWidth < 1000) op.scrollIntoView({ block: "start", behavior: "auto" }); }
  }
  function hintet() { const e = felt.querySelector(".etter"); e.innerHTML = `<div class="hint">💡 ${T(naa.o.hint)}</div>`; if (lesNaa(naa.f)) SI(naa.o.hint); e.scrollIntoView({ block: "nearest", behavior: roBevegelse() ? "auto" : "smooth" }); }
  function svar() {
    if (laast || !ctrl) return; const r = ctrl.sjekk(), o = naa.o; if (TYPER[o.type].fri) { const t = Date.now().toString(36); S.tekster[t] = { t: r.tekst.slice(0, 6000), sp: tale(o.sp).slice(0, 200), d: DAG(), f: naa.f.id }; lagre(); return dom(true); }
    if (r.ok) return dom(true, r);
    if (r.nesten && ++nesten < 4) { PLING.feil(); return melding(r.melding); }
    if (v.prove) return dom(false, r);
    forsok++; if (forsok === 1) { PLING.feil(); if (ctrl.feil) ctrl.feil(); const m = hvisFor(o.hvis, r.gitt) || r.melding; melding(m || o.hint || TROST[nr % TROST.length], m && o.hint); api_endre(); const s = felt.querySelector(".svar"); s.classList.remove("rist"); void s.offsetWidth; s.classList.add("rist"); if (ctrl.straks && felt.querySelectorAll(".valgk:not(:disabled)").length < 2) dom(false, r); return; }
    dom(false, r);
  }
  const api_endre = () => { const b = fot.querySelector(".hoved"); if (b && ctrl) b.disabled = !ctrl.klar(); };
  function melding(t, hint) { const e = felt.querySelector(".etter"); e.innerHTML = `<div class="hint feil">${T(t)}${hint ? `<br><small>💡 ${T(hint)}</small>` : ""}</div>`; if (lesNaa(naa.f)) SI(t); e.scrollIntoView({ block: "nearest", behavior: roBevegelse() ? "auto" : "smooth" }); }
  function dom(ok, r) {
    laast = true; TI(); const o = naa.o, forste = ok && forsok === 0 && !(r && r.hjelp); if (ctrl.laas) ctrl.laas(ok); nr++; if (forste) rett++;
    noter(naa.f, forste); if (v.svart) v.svart(naa, forste); lagre(); if (forste && !v.prove) mynterFor();
    strek.style.width = (v.antall ? nr / v.antall * 100 : Math.min(92, nr * 7)) + "%"; const e = felt.querySelector(".etter"), fri = TYPER[o.type].fri;
    if (ok) { PLING.riktig(); gnist(felt.querySelector(".svar")); e.innerHTML = fri ? `<div class="kort eks"><b>Teksten er lagret under «Tekstene».</b><p>Slik kan den også skrives:</p><p class="sitat">${T(o.eksempel)}</p></div>` : ""; }
    else { PLING.feil(); e.innerHTML = `<div class="kort fasit"><p class="fasitl"><b>Riktig svar:</b> <span>${TYPER[o.type].fasit(o)}</span></p>${v.prove === "stille" ? "" : `<div class="forkl"></div>`}</div>`; const k = e.querySelector(".forkl"); if (k && o.losning) FORKLAR(k, o.losning, { les: lesNaa(naa.f) }); }
    if (v.stille) e.innerHTML = "";
    fot.className = "ofot " + (ok ? "ok" : "ikke"); fot.innerHTML = `<div class="fotinn"><b>${v.stille ? "Takk!" : ok ? (forste ? ROS[(nr * 7) % ROS.length] : "Ja, nå ble det riktig!") : "Sånn gjør vi det:"}</b>${ok && o.losning && !v.prove && !fri ? `<button class="knapp lys" id="o-hvf" type="button">Hvorfor?</button>` : ""}<button class="knapp hoved" type="button">Neste</button></div>`;
    const h = $("#o-hvf"); if (h) h.onclick = () => { h.disabled = true; e.innerHTML = `<div class="kort fasit"><div class="forkl"></div></div>`; FORKLAR(e.querySelector(".forkl"), o.losning, { les: lesNaa(naa.f) }); e.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
    fot.querySelector(".hoved").onclick = neste; if (!ok) requestAnimationFrame(() => e.scrollIntoView({ block: "nearest", behavior: roBevegelse() ? "auto" : "smooth" }));
  }
  if (v.intro) { felt.innerHTML = `<div class="kort nyf"><div></div></div>`; $(".otittel").innerHTML = T(v.tittel); FORKLAR(felt.querySelector(".nyf div"), [v.intro], { les: STEMME.paa(), knapp: "Start", ferdig: neste }); } else neste();
}
// En mynt per riktige svar på første forsøk, men høyst 40 om dagen herfra.
function mynterFor() { const k = "sr-mynt-" + DAG(); let n = 0; try { n = +localStorage.getItem(k) || 0; if (n >= 40) return; for (const x of Object.keys(localStorage)) if (x.startsWith("sr-mynt-") && x !== k) localStorage.removeItem(x); localStorage.setItem(k, n + 1); } catch (e) {} mynter(1); }

function gnist(el) { if (!el || roBevegelse()) return; const r = el.getBoundingClientRect(), b = E("div", "gnist"); b.style.left = r.left + r.width / 2 + "px"; b.style.top = Math.min(innerHeight - 160, r.top + r.height / 2) + "px"; for (let i = 0; i < 14; i++) { const s = E("i"); s.style.cssText = `--x:${Math.round(Math.cos(i / 14 * 6.28) * (60 + Math.random() * 90))}px;--y:${Math.round(Math.sin(i / 14 * 6.28) * (60 + Math.random() * 90))}px;background:${FARGE[FREK[i % 8]]}`; b.append(s); } document.body.append(b); setTimeout(() => b.remove(), 900); }
function slutt({ tittel, fig = "", tekst = "", stj, mynt = 0, knapper = [], fest = true }) {
  document.body.classList.add("i-okt"); app.innerHTML = `<div class="kort sluttk">${fig}<h1>${T(tittel)}</h1>${stj ? `<div class="sstj">${[1, 2, 3].map(i => `<span style="--d:${i * .35}s">${STJERNE(i <= stj.naa, 62)}</span>`).join("")}</div>` : ""}<p>${T(tekst)}</p>${mynt ? `<p class="smynt">${SKATT.MYNT} +${mynt} mynter</p>` : ""}<div class="fbkn">${knapper.map(([n, h], i) => `<a class="knapp${i ? " lys" : " stor"}" href="#${h}">${T(n)}</a>`).join("")}</div></div>`;
  scrollTo(0, 0); toppen(); app.querySelectorAll(".fbkn a").forEach(a => a.onclick = e => { if (a.getAttribute("href") === location.hash || a.getAttribute("href") === "#" && !location.hash) { e.preventDefault(); rute(); } });
  if (stj) for (let i = 1; i <= stj.naa; i++) setTimeout(() => PLING.stjerne(i - 1), i * 350 + 200); else if (fest) PLING.fanfare();
}

/* ---------- Øve på én ferdighet ---------- */
function ov(id) {
  const f = FERD[id]; if (!f) return gaa(""); let n = Math.max(1, H(id).n - (P(id).s >= 3 ? 0 : 1)), rad = 0, hoyest = n; const antall = f.antall || 8, F0 = FAG[f.fag];
  startOkt({
    tittel: f.navn, farge: F0.farge, antall, visNivaa: true, tilbake: `planet/${f.trinn}/${f.fag}`, neste: () => ({ f, n }),
    svart(x, ok) { if (ok) { rad++; if (rad >= 2 && n < 5 || rad === 1 && n < 2) { n++; rad = 0; } hoyest = Math.max(hoyest, x.n); } else { rad = 0; n = Math.max(1, n - 1); } const h = H(id); h.n = n; settH(id, h); },
    ferdig({ nr, rett }) {
      const a = rett / nr, naa = a >= .88 && hoyest >= 5 ? 3 : a >= .74 && hoyest >= 3 ? 2 : a >= .59 ? 1 : 0, p = S.p[id], for0 = p.s || 0; repeter(id, naa > 0); p.s = Math.max(for0, naa); lagre(); let m = 0; for (let i = 1; i <= naa; i++) m += mynter(4 + i * 2, id + ":s" + i);
      const l = omraade(f.fag, f.trinn), i = l.indexOf(f), nesteF = [...l.slice(i + 1), ...l.slice(0, i)].find(x => !P(x.id).s), alt = !nesteF && !mester(f.fag, f.trinn);
      slutt({ tittel: naa === 3 ? "Tre stjerner!" : naa === 2 ? "To stjerner!" : naa ? "En stjerne!" : "Godt forsøk!", stj: { naa }, mynt: m, tekst: `Du fikk ${rett} av ${nr} riktige på første forsøk.` + (naa === 0 ? " Se på forklaringen en gang til, og prøv igjen. Det er sånn man lærer." : naa < 3 ? (hoyest < 5 ? " Oppgavene blir vanskeligere neste gang." : " Du er på det øverste nivået!") : "") + (naa <= for0 && for0 ? "" : ""), knapper: naa === 0 ? [["Prøv igjen", "ov/" + id], ["Til planeten", `planet/${f.trinn}/${f.fag}`]] : [nesteF ? ["Neste: " + nesteF.navn, "ov/" + nesteF.id] : alt ? ["Bli Planetmester", `mester/${f.fag}/${f.trinn}`] : ["Til kartet", ""], ["En gang til", "ov/" + id], ["Til planeten", `planet/${f.trinn}/${f.fag}`]] });
    }
  });
}

/* ---------- Dagens reise ----------  det som er på tide å repetere, blandet med noe nytt i alle tre fagene */
function reise() {
  const r = tilfeldig(), d = DAG(), rep = FERDIGHETER.filter(f => P(f.id).s > 0 && H(f.id).neste <= d).sort((a, b) => H(a.id).neste - H(b.id).neste).slice(0, 4), l = rep.map(f => ({ f, n: H(f.id).n }));
  const ko = FAGLISTE.map(fag => { const t = her(fag), o = omraade(fag, t), pa = o.filter(f => !P(f.id).s && (P(f.id).r || P(f.id).f)), nye = o.filter(f => !P(f.id).r && !P(f.id).f); return [...pa, ...nye, ...r.bland(o)].filter(f => !f.lang); });
  for (let i = 0; l.length < 10 && i < 30; i++) { const k = ko[i % 3], f = k.shift(); if (!f) continue; const h = H(f.id).n; l.push({ f, n: h }); if (!P(f.id).s && l.length < 10) l.push({ f, n: Math.min(5, h + (P(f.id).r ? 1 : 0)) }); }
  const plan = l.slice(0, 10).sort((a, b) => a.f === b.f ? 0 : 0), res = {};
  // Repetisjon og nytt om hverandre
  const nye = plan.filter(x => !rep.includes(x.f)), gamle = plan.filter(x => rep.includes(x.f)), blandet = []; while (nye.length || gamle.length) { if (nye.length) blandet.push(nye.shift()); if (nye.length && nye[0].f === blandet[blandet.length - 1].f) blandet.push(nye.shift()); if (gamle.length) blandet.push(gamle.shift()); }
  startOkt({
    tittel: "", farge: "#6b5cff", farger: true, antall: blandet.length, neste: i => blandet[i] || null, svart(x, ok) { (res[x.f.id] = res[x.f.id] || []).push(ok); if (rep.includes(x.f)) repeter(x.f.id, ok); },
    ferdig({ nr, rett }) { const m = mynter(10, "reise-" + d); S.reiser = (S.reiser || 0) + 1; lagre(); const s = dagerPaaRad(); slutt({ tittel: "Dagens reise er ferdig!", fig: rakettSvg(S.rakett, { s: 150, figur: figurInni() }), mynt: m, tekst: `Du fikk ${rett} av ${nr} riktige på første forsøk.` + (s > 1 ? ` Du har reist ${tallord(s)} dager på rad!` : ""), knapper: [["Til kartet", ""], ["En reise til", "reise"]] }); }
  });
}

/* ---------- Planetmester ---------- */
function mesterproven(fag, t) {
  if (!FAG[fag] || !TRINN[t] || !omraade(fag, t).length) return gaa(""); const l0 = omraade(fag, t).filter(f => !f.uprovd), l = tilfeldig().bland(l0), v = vesen(t, fag);
  startOkt({
    tittel: "Planetmester: " + TRINN[t].planet, farge: FAG[fag].farge, antall: 10, prove: true, tilbake: `planet/${t}/${fag}`, neste: i => ({ f: l[i % l.length], n: 3 }),
    intro: { t: `Ti oppgaver i ${FAG[fag].navn.toLowerCase()} fra hele ${TRINN[t].planet}. Du får ett forsøk på hver, uten hint. Klarer du åtte, blir du Planetmester. Du kan prøve så mange ganger du vil.`, f: vesenSvg(t, fag, { s: 130, skygge: !mester(fag, t) }) },
    ferdig({ nr, rett }) {
      if (rett >= nr * .8 - .01) { const ny = !mester(fag, t); S.mestre[fag + "-" + t] = S.mestre[fag + "-" + t] || DAG(); l0.forEach(f => { const p = S.p[f.id] || (S.p[f.id] = { s: 0, r: 0, f: 0 }); if (!p.s) { p.s = 1; repeter(f.id, true); } }); lagre(); const alle = FAGLISTE.every(f => mester(f, t) || !omraade(f, t).length), m = mynter(25, "mester:" + fag + t) + (alle ? mynter(50, "planet:" + t) : 0);
        slutt({ tittel: "Du er Planetmester!", fig: `<div class="hopp">${vesenSvg(t, fag, { s: 150 })}</div>`, mynt: m, tekst: `${rett} av ${nr} riktige. ` + (ny ? `**${v.navn}** blir med på reisen!` : `${v.navn} er stolt av deg.`) + (t < 13 ? ` ${TRINN[t + 1].planet} er åpen.` : ""), knapper: [...(alle ? [["Se diplomet", "diplom/" + t]] : []), t < 13 && omraade(fag, t + 1).length ? ["Til " + TRINN[t + 1].planet, `planet/${t + 1}/${fag}`] : ["Til kartet", ""], ["Se mannskapet", "mannskap"]] }); }
      else slutt({ tittel: "Så nær!", fest: false, fig: vesenSvg(t, fag, { s: 120, skygge: !mester(fag, t) }), tekst: `Du fikk ${rett} av ${nr}. Du trenger ${Math.ceil(nr * .8)}. Øv litt på ferdighetene med færrest stjerner, og prøv igjen.`, knapper: [["Til planeten", `planet/${t}/${fag}`], ["Prøv igjen", `mester/${fag}/${t}`]] });
    }
  });
}

/* ---------- Meteorregn ----------  f.rask(r, n) -> { q, svar, feil: [tre] } */
function meteor(id) {
  const f = FERD[id]; if (!f || !f.rask) return gaa(""); document.body.classList.add("i-okt"); const F0 = FAG[f.fag]; let liv = 3, poeng = 0, q = null, y = 0, sist = 0, ute = false, raf = 0, venter = false, forrige = "";
  app.innerHTML = `<div class="okt meteor" style="--f:${F0.farge}"><header class="ohode"><button class="rund" id="o-ut" type="button" aria-label="Avslutt">✕</button><b class="mpoeng">0</b><span class="mliv" aria-label="Liv"></span></header><div class="himmel"><div class="met1"></div><div class="mrak">${rakettSvg(S.rakett, { s: 84, figur: figurInni() })}</div><div class="mbak"></div></div><div class="mvalg"></div></div>`;
  const him = $(".himmel"), me = $(".met1"), vl = $(".mvalg"); $("#o-ut").onclick = () => gaa(`planet/${f.trinn}/${f.fag}`);
  const tegnLiv = () => { $(".mliv").innerHTML = [1, 2, 3].map(i => `<span class="${i <= liv ? "" : "borte"}">❤️</span>`).join(""); $(".mpoeng").textContent = poeng; };
  const fart = () => 1 / Math.max(3.2, (f.sekunder || 11) - poeng * .22);
  function ny() { if (ute) return; for (let i = 0; i < 8; i++) { q = f.rask(tilfeldig(), klem(1 + Math.floor(poeng / 6), 1, 5)); if (JSON.stringify(q.q) !== forrige) break; } forrige = JSON.stringify(q.q); venter = false; y = 0; me.className = "met1"; me.style.left = 12 + Math.random() * 46 + "%"; me.innerHTML = `<span>${visBit(q.q)}</span>`; const l = stokk([q.svar, ...q.feil]); vl.innerHTML = ""; l.forEach(x => { const b = E("button", "valgk", visBit(x)); b.onclick = () => velg(b, x); vl.append(b); }); if (q.lyd) SI(q.lyd); }
  function velg(b, x) { if (venter || ute) return; if (nk(x) === nk(q.svar)) { venter = true; poeng++; PLING.laser(); me.classList.add("sprengt"); b.classList.add("riktig"); noter(f, true); if (poeng % 5 === 0) mynterFor(); tegnLiv(); setTimeout(ny, 420); } else { b.classList.add("feil"); b.disabled = true; treff(); } }
  function treff() { liv--; noter(f, false); PLING.smell(); him.classList.remove("rist"); void him.offsetWidth; him.classList.add("rist"); tegnLiv(); if (liv <= 0) return over(); if (y >= 1) { venter = true; [...vl.children].forEach(b => b.disabled = true); const i = [...vl.children].find(b => b.innerHTML === visBit(q.svar)); if (i) i.classList.add("riktig"); me.classList.add("sprengt"); setTimeout(ny, 1300); } }
  function ramme(t) { if (ute) return; const dt = Math.min(.05, (t - (sist || t)) / 1000); sist = t; if (!venter && !document.hidden && !$("#boks").open) { y += dt * fart(); me.style.top = `calc(${y * 100}% - ${y * 130}px)`; if (y >= 1) { y = 1; treff(); } } raf = requestAnimationFrame(ramme); }
  function over() { ute = true; cancelAnimationFrame(raf); const p = S.p[id] || (S.p[id] = { s: 0, r: 0, f: 0 }), rekord = poeng > (p.m || 0); p.m = Math.max(p.m || 0, poeng); lagre(); let m = 0; [10, 20, 30].forEach(g => { if (poeng >= g) m += mynter(5, id + ":m" + g); }); setTimeout(() => slutt({ tittel: rekord && poeng ? "Ny rekord!" : "Bra skutt!", fig: rakettSvg(S.rakett, { s: 130 }), mynt: m, tekst: `Du stoppet **${poeng}** meteorer. Rekorden din er ${p.m}. Det siste svaret var ${tale(typeof q.q === "string" ? q.q : "")} → **${typeof q.svar === "object" ? q.svar.t || "" : q.svar}**.`, knapper: [["En gang til", "meteor/" + id], ["Til planeten", `planet/${f.trinn}/${f.fag}`]] }), 600); }
  const tast = e => { const i = "1234".indexOf(e.key); if (i >= 0 && vl.children[i]) vl.children[i].click(); }; document.addEventListener("keydown", tast); okt = { stopp() { ute = true; cancelAnimationFrame(raf); document.removeEventListener("keydown", tast); } };
  tegnLiv(); const x = boks(`<div class="midt"><h2>☄️ Meteorregn</h2><p>${T(f.navn)}</p><p>Skyt ned meteorene med riktig svar før de treffer raketten. Det går fortere og fortere, og du har tre liv.</p><button class="knapp stor" id="m-start">Klar!</button></div>`); $("#boks").addEventListener("close", () => { if (!ute && !raf) { ny(); raf = requestAnimationFrame(ramme); } }, { once: true }); x.querySelector("#m-start").onclick = () => { LYD.start(); $("#boks").close(); };
}

/* ---------- Mannskapet ---------- */
function mannskap() {
  toppen(); const n = Object.keys(S.mestre).length, mulig = TRINN.reduce((s, _, t) => s + FAGLISTE.filter(f => omraade(f, t).length).length, 0);
  app.innerHTML = `<h1 class="lys">Mannskapet</h1><p class="lys">${n ? `${n} av ${mulig} venner er med på reisen.` : "Bli Planetmester på en planet, så får du en ny venn med på reisen."}</p><div class="vesener">${TRINN.map((t, i) => FAGLISTE.filter(f => omraade(f, i).length).map(f => { const er = mester(f, i), v = vesen(i, f); return `<a class="vk${er ? "" : " borte"}" href="#planet/${i}/${f}" style="--l:${FAG[f].lys}">${vesenSvg(i, f, { s: 84, skygge: !er })}<b>${er ? v.navn : "?"}</b><small>${FAG[f].ikon} ${t.planet}</small></a>`; }).join("")).join("")}</div>`;
}

/* ---------- Rakettverkstedet ---------- */
function verksted() {
  toppen(); const st = alleStjerner(), n = S.rakett.split(",").map(Number);
  app.innerHTML = `<h1 class="lys">Raketten din</h1><div class="kort verk"><div class="vrak">${rakettSvg(S.rakett, { s: 230, figur: figurInni() })}<p>${STJERNE(true, 22)} ${st} stjerner</p></div><div>${Object.values(RAKETT).map((d, i) => `<h2>${d.navn}</h2><div class="deler">${d.l.map((x, j) => `<button type="button" class="del" data-i="${i}" data-j="${j}" aria-pressed="${n[i] === j}" ${st < x[2] ? "disabled" : ""}>${i === 0 ? `<i style="background:${x[1]}"></i>` : i === 2 ? `<i style="background:${x[1][0]};box-shadow:inset 0 0 0 5px ${x[1][0]},inset 0 0 0 20px ${x[1][1]}"></i>` : ""}${x[0]}${st < x[2] ? `<small>⭐ ${x[2]}</small>` : ""}</button>`).join("")}</div>`).join("")}<p class="liten">Nye deler åpner seg når du får flere stjerner.</p></div></div>`;
  app.querySelectorAll(".del").forEach(b => b.onclick = () => { n[+b.dataset.i] = +b.dataset.j; S.rakett = n.join(","); lagre(); PLING.trykk(); $(".vrak svg").outerHTML = rakettSvg(S.rakett, { s: 230, figur: figurInni() }); app.querySelectorAll(`.del[data-i="${b.dataset.i}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); });
}

/* ---------- Tekstene ---------- */
function tekster() {
  toppen(); const l = Object.entries(S.tekster).filter(([, x]) => x && x.t && !x.slettet).sort((a, b) => b[1].d - a[1].d || (a[0] < b[0] ? 1 : -1)), dato = d => new Date(d * 864e5).toLocaleDateString("nb-NO", { day: "numeric", month: "long", timeZone: "UTC" });
  app.innerHTML = `<h1 class="lys">Tekstene ${navn() ? "til " + escT(navn()) : "mine"}</h1>${l.length ? l.map(([id, x]) => `<article class="kort tekstk"><p class="liten">${dato(x.d)} · ${escT(x.sp)}</p><p class="egentekst">${escT(x.t).replace(/\n/g, "<br>")}</p><div class="fbkn"><button class="knapp lys" data-les="${id}">🔊 Les høyt</button><button class="knapp lys" data-slett="${id}">Slett</button></div></article>`).join("") : `<p class="kort">Når du skriver egne tekster i skriveoppgavene, blir de tatt vare på her.</p>`}`;
  app.onclick = e => { const a = e.target.closest("[data-les]"), b = e.target.closest("[data-slett]"); if (a) SI(S.tekster[a.dataset.les].t); if (b) { if (b.dataset.sikker) { S.tekster[b.dataset.slett] = { t: "", slettet: true, d: DAG() }; lagre(); tekster(); } else { b.dataset.sikker = 1; b.textContent = "Trykk igjen for å slette"; } } };
}

/* ---------- Diplom ---------- */
function diplom(t) {
  if (!TRINN[t]) return gaa(""); const f = FAGLISTE.filter(x => mester(x, t)); if (!f.length) return gaa("planet/" + t); const sist = Math.max(...f.map(x => S.mestre[x + "-" + t]));
  app.innerHTML = `<a class="tilb ikkeskriv" href="#planet/${t}">← Tilbake</a><div class="diplom"><div class="dstj">${planetSvg(t, { s: 130, vri: false })}</div><p>Dette diplomet går til</p><h1>${escT(navn() || "Astronauten")}</h1><p>som er</p><h2>Planetmester på ${TRINN[t].planet}</h2><p>${f.map(x => FAG[x].navn.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " og $1")} for ${TRINN[t].navn.replace("Førskole", "førskolen")}</p><div class="dv">${f.map(x => vesenSvg(t, x, { s: 90 })).join("")}</div><p class="liten">${new Date(sist * 864e5).toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })} · Stjernereisen</p></div><button class="knapp ikkeskriv midtk" onclick="print()">Skriv ut</button>`;
}

/* ---------- For voksne ---------- */
let voksenApen = false;
function voksen() {
  toppen(); if (!voksenApen) { const r = tilfeldig(), a = r.hel(12, 19), b = r.hel(6, 9); app.innerHTML = `<form class="kort midt smal" id="v-port"><h1>For voksne</h1><p>Svar på regnestykket for å åpne siden.</p><label class="stort" for="v-sv">${a} · ${b} =</label><input id="v-sv" class="skrivefelt" inputmode="numeric" autocomplete="off"><button class="knapp stor">Åpne</button><p class="liten" id="v-feil" role="alert"></p></form>`; $("#v-port").onsubmit = e => { e.preventDefault(); if (lesTall($("#v-sv").value) === a * b) { voksenApen = true; voksen(); } else { $("#v-feil").textContent = "Det var ikke riktig."; $("#v-sv").select(); } }; return; }
  const I = S.innst, strev = FERDIGHETER.map(f => ({ f, p: P(f.id) })).filter(x => (x.p.r || 0) + (x.p.f || 0) >= 5 && x.p.f / (x.p.r + x.p.f) >= .35).sort((a, b) => b.p.f / (b.p.r + b.p.f) - a.p.f / (a.p.r + a.p.f)).slice(0, 8), d = DAG(), dg = Array.from({ length: 14 }, (_, i) => [d - 13 + i, S.dager[d - 13 + i] || 0]), mx = Math.max(5, ...dg.map(x => x[1])), tot = FERDIGHETER.filter(f => P(f.id).s).length;
  const valg = (k, l, v) => `<select data-i="${k}" class="skrivefelt">${l.map(([a, b]) => `<option value="${a}" ${String(v) === String(a) ? "selected" : ""}>${b}</option>`).join("")}</select>`;
  app.innerHTML = `<h1 class="lys">For voksne</h1>
    <section class="kort"><h2>Slik går det</h2><p>${tot} av ${FERDIGHETER.length} ferdigheter er klart, med ${alleStjerner()} stjerner til sammen.</p><div class="dagsoyler" role="img" aria-label="Riktige svar per dag de siste to ukene: ${dg.map(x => x[1]).join(", ")}">${dg.map(([x, n]) => `<div title="${n} riktige"><i style="height:${n / mx * 100}%"></i><small>${"SMTOTFL"[(x + 4) % 7]}</small></div>`).join("")}</div><p class="liten">Riktige svar på første forsøk per dag, de siste to ukene.</p>
      <div class="ftabb"><table class="ftab oversikt"><tr><th>Trinn</th>${FAGLISTE.map(f => `<th>${FAG[f].navn}</th>`).join("")}</tr>${TRINN.map((t, i) => `<tr><td>${t.navn}</td>${FAGLISTE.map(f => { const o = omr(f, i); return `<td>${o.l.length ? `${o.ferdig}/${o.l.length}${mester(f, i) ? " 👑" : ""}` : "–"}</td>`; }).join("")}</tr>`).join("")}</table></div></section>
    <section class="kort"><h2>Vanskelig akkurat nå</h2>${strev.length ? `<ul class="strev">${strev.map(x => `<li><a href="#planet/${x.f.trinn}/${x.f.fag}">${T(x.f.navn)}</a> <small>${FAG[x.f.fag].navn}, ${TRINN[x.f.trinn].navn}: ${x.p.f} feil av ${x.p.r + x.p.f}</small></li>`).join("")}</ul>` : "<p>Ingenting skiller seg ut. Her kommer ferdigheter der minst en tredel av svarene er feil.</p>"}</section>
    <section class="kort"><h2>Startplanet</h2><p>Alt til og med trinnet etter startplaneten er åpent. Resten åpner seg etter hvert.</p>${FAGLISTE.map(f => `<label class="irad"><span>${FAG[f].ikon} ${FAG[f].navn}</span><select data-start="${f}" class="skrivefelt">${TRINN.map((t, i) => `<option value="${i}" ${startTrinn(f) === i ? "selected" : ""}>${t.navn}</option>`).join("")}</select></label>`).join("")}<label class="irad"><span>Åpne alle planetene</span><input type="checkbox" data-b="apent" ${I.apent ? "checked" : ""}></label></section>
    <section class="kort"><h2>Innstillinger</h2><label class="irad"><span>Navn</span><input id="v-navn" class="skrivefelt" maxlength="20" value="${escT(navn())}"></label><div class="irad"><span>Stemmen som leser høyt<small> (gjelder alle sidene på denne enheten)</small></span>${STEMME.knapp()}</div><label class="irad"><span>Dagens mål (riktige svar)</span>${valg("maal", [5, 10, 15, 20, 30, 40].map(x => [x, x]), dagsmaal())}</label><label class="irad"><span>Skriv ord for hånd når det går</span><input type="checkbox" data-b="haand" ${I.haand !== false ? "checked" : ""}></label><label class="irad"><span>Lydeffekter</span><input type="checkbox" data-b="lyd" ${I.lyd !== false ? "checked" : ""}></label></section>
    <section class="kort"><h2>Lagring</h2><p id="v-synk"></p><button class="knapp lys" id="v-null">Nullstill hele reisen</button></section>`;
  const sy = () => { const e = $("#v-synk"); if (!e) return; const s = window.SYNK ? SYNK.status() : "av"; e.innerHTML = { ok: `Fremgangen lagres på alle enhetene${window.SYNK && SYNK.navn && SYNK.navn() ? " (innlogget som " + escT(SYNK.navn()) + ")" : ""}.`, henter: "Henter fremgangen …", ute: `Fremgangen ligger bare på denne enheten. <a href="${window.SYNK ? SYNK.innlogging() : "#"}">Logg inn</a> for å ha den med på alle enhetene.`, feil: "Får ikke kontakt med lagringen akkurat nå. Alt er lagret på enheten.", av: "Fremgangen ligger bare på denne enheten." }[s]; }; sy(); document.addEventListener("synk-status", sy);
  // lesS() lager et nytt S hver gang: skriv alltid til S.innst her, ikke til I fra tegningen
  app.onchange = e => { const x = e.target; if (x.dataset.start) settStart(x.dataset.start, +x.value); else if (x.dataset.i) S.innst[x.dataset.i] = x.value; else if (x.dataset.b) S.innst[x.dataset.b] = x.checked; else if (x.id === "v-navn") { try { SKATT.settProfil({ navn: x.value.trim() }); } catch (q) {} } else return; lagre(); lesS(); };
  $("#v-null").onclick = e => { const b = e.target; if (!b.dataset.s) { b.dataset.s = 1; b.textContent = "Er du sikker? Trykk igjen, så slettes alle stjernene"; return; } S = { v: 1, nullstilt: Date.now(), p: {}, mestre: {}, tekster: {}, dager: {}, innst: S.innst, start: "", rakett: "0,0,0,0" }; lagre(); lesS(); gaa(""); };
}

/* ---------- Oppstart ---------- */
app.addEventListener("click", () => {}, { passive: true });
window.SYNK_NYTT = n => { if (n.includes(NOKKEL)) { lesS(); if (!okt) rute(); } };
function start() {
  lesS(); $(".bunn").innerHTML = FANER.map(([f, i, n]) => `<a href="#${f}" data-f="${f}"><span aria-hidden="true">${i}</span>${n}</a>`).join(""); try { SKATT.vis($("#t-mynt")); } catch (e) {}
  addEventListener("hashchange", () => { app.onclick = app.onchange = null; if ($("#boks").open) $("#boks").close(); rute(); }); rute();
}
start();
