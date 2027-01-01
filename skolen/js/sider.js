/* ============================================================
   Stjernereisen: sidene

   hjem()       kartet med planetene for de yngste, en oversikt for de eldre
   planet()     ett trinn: fag, vanskelighetsgrad, kapitler og ferdigheter
   omTrinnet()  hva man skal lære der, hva som kommer senere, og kompetansemålene fra Udir
   fremgang(), mannskap(), verksted(), tekster(), diplom(), voksen(), velkommen()
   ============================================================ */
// Fagene ved siden av hverandre: én rad på nettbrett, to eller tre like rader på mobil (3 + 2, 4 + 3, 3 + 3 + 3)
const fagRutenett = n => `${n > 8 ? " data-mange" : ""}${n > 9 ? " data-ti" : ""} style="--fn:${n};--fs:${n < 5 ? n : n === 7 || n === 8 ? 4 : n > 9 ? 4 : 3}"`;
const ringSvg = (a, tekst, s = 58) => `<span class="ringen" style="--a:${klem(a, 0, 1)};--s:${s}px"><b>${tekst}</b></span>`;
const strekene = (o, av) => `<span class="gradstrek" role="img" aria-label="${[1, 2, 3, 4, 5].map(i => `Grad ${i}: ${o.av ? Math.floor(o.g[i] / o.av * 100) : 0} prosent`).join(", ")}">${[1, 2, 3, 4, 5].map(i => `<i style="--a:${o.av ? o.g[i] / o.av : 0}"></i>`).join("")}</span>`;
// Merket på en ferdighet. Lange merker (0,5 > 0,45) får mindre skrift, så de får plass
const ikonet = (f, k = "") => { const t = f.ikon || FAG[f.fag].ikon, n = /\p{Extended_Pictographic}/u.test(t) ? t.includes("\u200d") || t.match(/\p{Extended_Pictographic}/gu).length < 2 ? 1 : 3.5 : [...t].reduce((n, c) => n + (/[¼-¾⅐-⅞]/.test(c) ? 1.8 : /[ .,:;|·i]/.test(c) ? .5 : /[→←↔∞⇒MW]/.test(c) ? 1.5 : /[A-ZÆØÅ]/.test(c) ? 1.15 : 1), 0); return `<span class="fi${k}${n > 6 ? " mini" : n > 4 ? " smaa" : n > 3 ? " halv" : ""}" aria-hidden="true">${t}</span>`; };
const prosent = a => a > 0 && a < .01 ? "under 1 %" : Math.floor(a * 100) + " %";
const ogListe = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const fagOrd = delt => { const F = FAGLISTE.filter(f => FERDIGHETER.some(x => x.fag === f)), n = f => fagLite(f); return (delt ? F.map(n) : ["matte", "norsk", ...F.filter(f => !["lesing", "skriving", "matte"].includes(f)).map(n)]); };   // fagene som finnes, til teksten på forsiden
const fagMed = t => FAGLISTE.filter(f => omraade(f, t).length);
const figurInni = () => { try { if (!window.FIGUR) return ""; const f = SKATT.profil().figur; return f ? FIGUR.svg(f, { storrelse: 100 }).replace(/^[^]*?<svg[^>]*>/, "").replace(/<\/svg>[^]*$/, "") : ""; } catch (e) { return ""; } };

/* ---------- Velkommen ---------- */
function velkommen() {
  visT = 0; settStil(); document.body.classList.add("i-okt"); const h0 = location.hash.slice(1), maal = /^(planet|om|ov)\//.test(h0) ? h0 : "", fo = /^ov\/([^/]+)/.exec(h0), t0 = /^(?:planet|om)\/(\d+)/.exec(h0) || fo && FERD[fo[1]] && [0, FERD[fo[1]].trinn]; let v = t0 && TRINN[t0[1]] ? +t0[1] : -1;   // kommer man fra Skolen, er trinnet alt valgt

  const tegn = () => {
    const ren = STIL === "ren", n = $("#v-navn") ? $("#v-navn").value : navn();
    app.innerHTML = `<div class="kort velk"><div class="velk-topp">${ren ? "" : rakettSvg(S.rakett, { s: 130 })}<div><h1>${O("app")}</h1><p>${ren ? `${ogListe(fagOrd()).replace(/^./, c => c.toUpperCase())} fra førskole til siste året på videregående, bygd på læreplanene.` : `En reise gjennom ${ogListe(fagOrd(true))}. Hver planet er ett trinn på skolen, fra førskolen og helt til siste året på videregående.`}</p></div></div>
    <label class="lbl" for="v-navn">Hva heter du?</label><input id="v-navn" class="skrivefelt" maxlength="20" autocomplete="off" value="${escT(n)}" placeholder="Navnet ditt">
    <p class="lbl">Hvilket trinn går du på?</p><div class="valg kort" id="v-trinn">${TRINN.map((t, i) => `<button type="button" class="valgk" data-i="${i}" aria-pressed="${i === v}">${t.navn}</button>`).join("")}</div>
    <button class="knapp stor" id="v-fram"${v < 0 ? " disabled" : ""}>${ren ? "Begynn" : "Skyt opp raketten!"}</button><p class="liten">Er noe for lett eller for vanskelig? Du kan finne riktig start for hvert fag etterpå.</p>${BRUKER.inne() ? "" : `<p class="liten">Fremdriften lagres bare i denne nettleseren. Vil du ta vare på den, kan du <button type="button" class="lagr-l" data-bruker="ny">lage en bruker</button> når som helst.</p>`}</div>`;
    app.querySelectorAll("#v-trinn button").forEach(b => b.onclick = () => { v = +b.dataset.i; S.innst.klasse = String(v); settStil(); tegn(); PLING.trykk(); });
    $("#v-fram").onclick = () => { const n = $("#v-navn").value.trim(); if (n) try { SKATT.settProfil({ navn: n }); } catch (e) {} S.start = [v, v, v].join(","); lagre(); PLING.fanfare(); document.body.classList.remove("i-okt"); gaa(maal); rute(); };
  };
  tegn();
}

/* ---------- Forsiden ---------- */
function hjem() { toppen(); return STIL === "lek" ? kart() : oversikt(); }
function hilsen() {
  const idag = S.dager[DAG()] || 0, maal = dagsmaal(), nv = navn(), lek = STIL === "lek";
  return `<section class="kort reisekort${STIL === "lek" ? "" : " fast"}">${ringSvg(idag / maal, idag >= maal ? "✓" : idag)}<div><h2>${nv ? `Hei, ${escT(nv)}!` : lek ? "Hei, astronaut!" : "Hei!"}</h2><p>${idag >= maal ? "Dagens mål er nådd." : `${maal - idag} riktige svar igjen til dagens mål`}</p></div><a class="knapp stor" href="#reise">${STIL === "lek" ? "🚀 " : ""}${O("dagens")}</a>${STIL === "lek" ? STEMME.knapp("ikon") : ""}${STIL === "lek" && !BRUKER.inne() ? `<p class="lagr-k">Fremdriften lagres bare i denne nettleseren. <button type="button" class="lagr-l" data-bruker="ny">Lag en bruker</button></p>` : ""}</section>`;
}
function kart() {
  const naa = mineFag().map(her).sort((a, b) => a - b), hvor = naa[Math.floor(naa.length / 2)] || 0;
  app.innerHTML = `${hilsen()}<div class="kart" role="list">${TRINN.map((t, i) => {
    const l = fagMed(i), alle = l.length && l.every(f => mester(f, i));
    return `<a role="listitem" class="stopp${i === hvor ? " her" : ""}" href="#planet/${i}" style="--i:${i}" aria-label="${t.planet}, ${t.navn}">
        ${i === hvor ? `<span class="rk">${rakettSvg(S.rakett, { s: 74, figur: figurInni() })}</span>` : ""}${planetSvg(i, { s: 118 })}
        <span class="skilt"><b>${t.planet}</b><small>${t.navn}${alle ? " 👑" : ""}</small><span class="streker">${l.map(f => `<i style="--f:${farge(f)};--a:${omr(f, i).andel}"></i>`).join("")}</span></span></a>`;
  }).join("")}</div>`;
  const el = app.querySelector(".stopp.her"); if (el && (forrigeRute === null || forrigeRute !== location.hash)) requestAnimationFrame(() => el.scrollIntoView({ block: "center" }));
}
// Forsiden for de eldre: fortsett der du var, ett kort per fag, og alle trinnene
function oversikt() {
  const [sid, sg] = String(S.sist || "").split(","), sist = FERD[sid], ren = STIL === "ren", nv = spillnivaa(xp());
  const forts = sist && !klart(sist, +sg) ? `<a class="kort fortsett" href="#ov/${sid}/${sg}" style="--f:${farge(sist.fag)};--l:${lysfarge(sist.fag)}">${ikonet(sist)}<span><small>Fortsett der du slapp</small><b>${T(sist.navn)}</b><small>${fagNavn(sist.fag, sist.trinn)}, ${TRINN[sist.trinn].navn} · ${GRADER[sg - 1].navn} · ${riktige(sist, +sg)} av ${per(sist)}</small></span><i aria-hidden="true">→</i></a>` : "";
  app.innerHTML = `${hilsen()}${sokFelt()}${BOKHER.length ? `<p class="boklenke"><a href="../bok/">Lærebøkene: les her eller last ned som PDF</a></p>` : ""}<div id="sok-ut"></div><div id="sok-skjul">${ren ? "" : `<section class="kort xpkort"><b>Nivå ${nv.n}</b><span class="xp"><i style="width:${nv.x / nv.k * 100}%"></i></span><small>${nv.k - nv.x} riktige til nivå ${nv.n + 1}</small></section>`}${forts}
    <h2 class="paa">Fagene</h2><div class="fagkort">${mineFag().map(f => { const t = her(f), o = omr(f, t), g = herGrad(f, t), n = nesteOppdrag(f, t); return `<section class="kort fk2" style="--f:${farge(f)};--l:${lysfarge(f)}"><header><h3><a href="#planet/${t}/${f}">${fagNavn(f, t)}</a></h3><span>${TRINN[t].navn}</span></header>${strekene(o)}<p>${GRADER[g - 1].navn}, grad ${g} av 5 · ${tall(o.sum)} av ${tall(o.alt)} oppgaver</p>${n ? `<a class="knapp" href="#ov/${n.f.id}/${n.g}">${T(n.f.navn)}</a>` : ""}<a class="tekstl" href="#planet/${t}/${f}">Alle temaene</a></section>`; }).join("")}</div>
    <h2 class="paa">Alle trinnene</h2><div class="kort trinnliste">${TRINN.map((t, i) => { const l = fagMed(i); return `<a href="#planet/${i}"><span class="tn"><b>${t.navn}</b></span><span class="tf">${l.map(f => { const o = omr(f, i); return `<span style="--f:${farge(f)};--a:${o.andel}" title="${fagNavn(f, i)}: ${prosent(o.andel)}"><i></i><small>${fagNavn(f, i)}</small></span>`; }).join("")}</span></a>`; }).join("")}</div></div>`;
  sokStart();
}
// Søk i alle temaene på alle trinn. Alle ordene må finnes i navnet, forklaringen, kapitlet, faget eller trinnet
const sokFelt = () => `<label class="sokfelt"><span class="skjult">Søk etter et tema</span><input id="sok" type="search" class="skrivefelt" placeholder="Søk etter et tema: brøk, novelle, passiv …" autocomplete="off" value="${escT(husk("sr-sok") || "")}"></label>`;
function sokStart() {
  const inn = $("#sok"), ut = $("#sok-ut"), skjul = $("#sok-skjul"); if (!inn) return;
  const vask = x => x.toLowerCase().normalize("NFC"), tekst = f => f._sok || (f._sok = vask([f.navn, f.om, f.kap, FAG[f.fag].navn, fagNavn(f.fag, f.trinn), TRINN[f.trinn].navn, f.kurs].join(" ")));
  const sok = () => {
    const q = inn.value.trim(), ord = vask(q).split(/\s+/).filter(Boolean); husk("sr-sok", q); const paa = q.length > 1; skjul.hidden = paa; if (!paa) { ut.innerHTML = ""; return; }
    const k = klasse(), l = FERDIGHETER.filter(f => ord.every(o => tekst(f).includes(o))).sort((a, b) => (vask(b.navn).includes(ord[0]) - vask(a.navn).includes(ord[0])) || Math.abs(a.trinn - k) - Math.abs(b.trinn - k));
    ut.innerHTML = `<p class="paa2">${l.length ? `${l.length} ${l.length === 1 ? "tema" : "temaer"}${l.length > 40 ? ", viser de 40 som ligger nærmest trinnet ditt" : ""}` : "Fant ingen temaer. Prøv et annet ord."}</p><div class="ferd">${l.slice(0, 40).map(f => `<button type="button" class="fk" data-id="${f.id}" style="--f:${farge(f.fag)};--l:${lysfarge(f.fag)}">${ikonet(f)}<span class="fn"><b>${T(f.navn)}</b><small>${fagNavn(f.fag, f.trinn)}, ${TRINN[f.trinn].navn}${f.kurs ? " (" + f.kurs.replace(/ /g, ", ") + ")" : ""}</small></span></button>`).join("")}</div>`;
  };
  inn.oninput = sok; ut.onclick = e => { const b = e.target.closest("[data-id]"); if (b) { const f = FERD[b.dataset.id]; ferdighetsboks(f, [1, 2, 3, 4, 5].find(g => !klart(f, g)) || 1); } }; sok();
}

/* ---------- Ett trinn ---------- */
const husk = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; };
function planet(t, fag, g) {
  toppen(); if (!TRINN[t]) return hjem(); const med = fagMed(t); if (!med.length) return hjem(); fag = med.includes(fag) ? fag : med.includes(husk("sr-fag")) ? husk("sr-fag") : med[0]; husk("sr-fag", fag);
  const F0 = FAG[fag], o = omr(fag, t), v = vesen(t, fag), ren = STIL === "ren", lek = STIL === "lek", kv = kursValg(fag, t), ku = kursFor(fag, t), pl = PLAN[fag + "-" + t]; if (!(g >= 1 && g <= 5)) g = herGrad(fag, t); const G = GRADER[g - 1], a = o.av ? o.g[g] / o.av : 0;
  const neste = lek ? null : nesteOppdrag(fag, t), kap = kapitler(fag, t), om = n => { const k = pl && pl.kap.find(x => x.navn === n); return k && k.om ? `<p>${T(k.om)}</p>` : ""; };
  app.innerHTML = `<div class="sidetopp"><a class="tilb" href="#">← ${O("hjem")}</a><span class="blad">${t > 0 ? `<a href="#planet/${t - 1}/${fag}" aria-label="${TRINN[t - 1].navn}">‹ ${TRINN[t - 1].navn}</a>` : ""}${t < 13 ? `<a href="#planet/${t + 1}/${fag}" aria-label="${TRINN[t + 1].navn}">${TRINN[t + 1].navn} ›</a>` : ""}</span></div>
    <header class="phode">${lek ? planetSvg(t, { s: 104 }) : ""}<div><h1>${lek ? O("sted")(t) : `${fagNavn(fag, t)} <small>${TRINN[t].navn}</small>`}</h1>${O("stedU")(t) ? `<p>${O("stedU")(t)}</p>` : ""}</div><span class="omkn2"><a class="knapp lys omkn" href="#om/${t}/${fag}">${STIL === "lek" ? "📋 " : ""}Hva skal jeg lære?</a>${BOKHER.includes(`${t}/${fag}/${ku || ""}`) ? `<a class="knapp lys omkn" href="../bok/#for/${t}/${fag}${ku ? "/" + encodeURIComponent(ku) : ""}">${STIL === "lek" ? "📖 " : ""}Lærebok</a>` : ""}</span></header>
    <nav class="fagvalg" aria-label="Fag"${fagRutenett(med.length)}>${med.map(f => { const x = omr(f, t); return `<a href="#planet/${t}/${f}" class="${f === fag ? "pa" : ""}"${f === fag ? ' aria-current="page"' : ""} style="--f:${farge(f)};--l:${lysfarge(f)}"><span aria-hidden="true">${FAG[f].ikon}</span>${fagNavn(f, t)}<small>${prosent(x.andel)}</small></a>`; }).join("")}</nav>
    ${kv.length ? `<div class="kursvalg" role="group" aria-label="Kurs"><span>Kurs:</span>${["", ...kv].map(k => `<button type="button" data-kurs="${k}" aria-pressed="${k === ku}">${k || "Alle"}</button>`).join("")}</div>${ku ? "" : `<p class="paa2">Velg kurset du har, så vises bare det.</p>`}` : ""}
    <div class="fagside" style="--f:${farge(F0.id)};--l:${lysfarge(F0.id)}">
    <div class="grader" role="group" aria-label="Vanskelighetsgrad">${GRADER.map(x => { const b = o.av ? o.g[x.n] / o.av : 0; return `<button type="button" data-g="${x.n}" aria-pressed="${x.n === g}" aria-label="Grad ${x.n}, ${x.navn}: ${Math.floor(b * 100)} prosent ferdig${bestaatt(fag, t, x.n) ? ", prøven er bestått" : ""}">${ringSvg(b, b >= 1 ? "✓" : x.n, 46)}<span>${x.navn}<small>${x.kort}</small></span>${bestaatt(fag, t, x.n) ? `<em aria-hidden="true">${lek ? "👑" : "✓"}</em>` : ""}</button>`; }).join("")}</div>
    <p class="gradtekst"><b>${G.navn}:</b> ${G.om}. ${lek ? "" : "Temaene er de samme på alle gradene, men oppgavene blir vanskeligere. "}${tall(o.g[g])} av ${tall(o.av)} oppgaver er gjort.</p>
    ${lek ? "" : `<div class="gradinfo"><section class="geks" id="eks" aria-live="polite"></section>${neste ? `<a class="nestek" href="#ov/${neste.f.id}/${neste.g}"><span><small>${riktige(neste.f, neste.g) ? "Fortsett med" : o.sum ? "Neste" : "Begynn her, eller velg selv"}</small><b>${T(neste.f.navn)}</b></span><i aria-hidden="true">→</i></a>` : ""}</div>`}
    <div class="kaps">${kap.map((k, ki) => `<section class="kap" style="--n:${k.l.length};--ki:${ki}"><div class="kaph">${lek ? "" : `<i aria-hidden="true">${ki + 1}</i>`}<div><h2>${escT(k.navn)}</h2>${om(k.navn)}</div>${lek ? "" : `<span class="kapf" role="img" aria-label="${k.l.filter(f => klart(f, g)).length} av ${k.l.length} temaer er ferdige på denne graden">${k.l.map(f => `<i style="--a:${riktige(f, g) / per(f)}"></i>`).join("")}</span>`}</div><div class="ferd">${k.l.map((f, fi) => { const n = riktige(f, g), m = per(f), forfall = antStj(f) > 0 && H(f.id).neste <= DAG() && H(f.id).neste > 0; return `<div class="fkb"><button type="button" class="fk${n >= m ? " klart" : ""}" data-id="${f.id}" style="--a:${n / m}">${lek ? ikonet(f) : `<span class="fnr" aria-hidden="true">${n >= m ? "✓" : `${ki + 1}.${fi + 1}`}</span>`}<span class="fn"><b>${T(f.navn)}</b><span class="fp"><i style="--a:${n / m}"></i><small>${n >= m ? "Ferdig" : lek ? n ? `${n} av ${m}` : "Ny" : `${G.navn}: ${n} av ${m}`}</small></span></span>${forfall ? `<span class="rep" title="Fint å repetere nå">↻</span>` : ""}</button>${harGang(f) ? `<a class="fkfilm${gangSett(f) ? " sett" : ""}" href="#laer/${f.id}" aria-label="Se filmen om ${escT(f.navn)}"><i aria-hidden="true">${gangSett(f) ? "✓" : "▶"}</i>Film</a>` : ""}</div>`; }).join("")}</div></section>`).join("")}</div>
    <section class="kort mesterk${bestaatt(fag, t, g) ? " er" : ""}">${!lek ? "" : g === 3 ? vesenSvg(t, fag, { s: 92, skygge: !mester(fag, t) }) : `<span class="medalje">${g}</span>`}<div><h2>${O("prove")}: ${G.navn}</h2><p>${bestaatt(fag, t, g) ? `Bestått.${g === 3 && lek ? ` ${v.navn} er med på laget!` : ""}` : `Ti oppgaver fra hele trinnet på denne graden. ${g < 5 ? `Klarer du åtte, er prøven bestått, og du kan ta den når du vil.` : "Den vanskeligste prøven på trinnet."}${g === 3 && lek ? " Da blir du Planetmester." : ""}`}</p><a class="knapp" href="#prove/${fag}/${t}/${g}">${bestaatt(fag, t, g) ? "Ta den igjen" : "Ta prøven"}</a></div></section>
    <p class="liten midt paa2">For lett eller for vanskelig? <a href="#start/${fag}">Finn riktig start i ${fagLite(fag, t)}</a></p></div>`;
  app.onclick = e => { const a = e.target.closest("[data-g]"), k = e.target.closest("[data-kurs]"), f = e.target.closest(".fk"); if (a) { history.replaceState(null, "", `#planet/${t}/${fag}/${a.dataset.g}`); forrigeRute = location.hash; const y = scrollY; PLING.trykk(); planet(t, fag, +a.dataset.g); scrollTo(0, y); const b = app.querySelector(`[data-g="${a.dataset.g}"]`); if (b) b.focus({ preventScroll: true }); } else if (k) { S.innst[kursNavn(fag, t)] = k.dataset.kurs; omraadeHurtig = {}; lagre(); planet(t, fag); } else if (f) ferdighetsboks(FERD[f.dataset.id], g); };
  hentFor(o.l).then(() => eksempel($("#eks"), o.l, g)).catch(() => {});   // så oppdragene er klare når de trykkes på
}
// En ekte oppgave fra graden, så man ser forskjellen når man bytter grad. l: ett tema eller flere. Samme tema vises på alle gradene
let eksNr = 0;
function eksempel(ut, l, g) {
  if (!ut || !ut.isConnected) return; const ren = o => !o.lyd && !o.hor, god = o => ren(o) && /^(valg|flervalg|tall|uttrykk|losninger|klokke)$/.test(o.type) && (o.fig || String(o.sp).length > 24); let v = null;
  for (const ok of [o => god(o) && !o.passasje, god, ren]) for (let i = 0; i < Math.min(l.length, 8) && !v; i++) { const f = l[(eksNr + i) % l.length]; if (!erHentet(f)) continue; for (let k = 0; k < 8 && !v; k++) { const o = lagOppgave(f, g); if (o && ok(o[0])) v = { f, o: o[0] }; } }
  if (!v) { ut.hidden = true; return; } ut.hidden = false; const { f, o } = v, ps = o.passasje, alle = o.type === "valg" ? o.valg || [o.svar, ...(o.feil || [])] : o.type === "flervalg" ? [...o.riktige, ...o.feil] : [], valg = !alle.every(x => typeof x === "string" && x.length < 90) ? [] : o.valg || tilfeldig().bland(alle), u = ps ? String(ps.tekst).replace(/\s+/g, " ") : "";
  ut.innerHTML = `<p class="eksh">Eksempel på ${GRADER[g - 1].navn}${l.length > 1 ? ` <span>${T(f.navn)}</span>` : ""}</p>${ps ? `<p class="ekst"><b>${escT(ps.tittel || "")}</b> ${T(u.length > 170 ? u.slice(0, 170).replace(/\s\S*$/, "") + " …" : u)}</p>` : ""}<div class="eksb">${o.fig ? `<div class="eksf">${o.fig}</div>` : ""}<div><p class="ekso">${T(o.sp)}</p>${valg.length ? `<p class="eksv">${valg.map(x => `<span>${T(x)}</span>`).join("")}</p>` : ""}</div></div><button type="button" class="eksn">${l.length > 1 ? "Vis et annet tema" : "Vis en annen oppgave"}</button>`;
  ut.querySelector(".eksn").onclick = () => { eksNr++; eksempel(ut, l, g); const b = ut.querySelector(".eksn"); if (b) b.focus({ preventScroll: true }); };
}
function ferdighetsboks(f, g) {
  const p = P(f.id), F0 = FAG[f.fag], m = per(f), ren = STIL === "ren";
  const tegn = () => {
    const n = riktige(f, g), d = boks(`<div class="fb" style="--f:${farge(F0.id)};--l:${lysfarge(F0.id)}">${ikonet(f, " stor")}<h2>${T(f.navn)}</h2><p>${T(f.om || "")}</p>
      <div class="grader sma" role="group" aria-label="Vanskelighetsgrad">${GRADER.map(x => { const b = riktige(f, x.n) / m; return `<button type="button" data-n="${x.n}" aria-pressed="${x.n === g}" aria-label="${x.navn}, ${riktige(f, x.n)} av ${m}">${ringSvg(b, b >= 1 ? "✓" : x.n, 44)}<span>${x.navn}<small>${x.kort}</small></span></button>`; }).join("")}</div>
      <p class="liten">${n >= m ? "Dette oppdraget er ferdig. Du kan øve på det igjen." : `${n} av ${m} riktige svar i dette oppdraget.`}</p>
      <section class="geks" id="eks-b"></section>
      ${harGang(f) ? `<div class="fbgang"><button data-h="laer/${f.id}"><i aria-hidden="true">🎬</i><span><b>Se filmen</b><small>${gangSett(f) ? "Sett" : "Forklart med animasjon"}</small></span></button><button data-h="laer/${f.id}/les"><i aria-hidden="true">📖</i><span><b>Les om det</b><small>Med bilder og tips</small></span></button></div>` : ""}<div class="fbkn"><button class="knapp stor" data-h="ov/${f.id}/${g}">${n >= m ? "Øv igjen" : n ? "Fortsett" : "Start"}</button>${harGang(f) ? "" : `<button class="knapp lys" data-fork>${STIL === "lek" ? "📘 " : ""}Se forklaringen</button>`}${f.rask ? `<button class="knapp lys" data-h="meteor/${f.id}">${ren ? "" : O("hurtigIkon") + " "}${O("hurtig")}${p.m ? ` (${p.m})` : ""}</button>` : ""}</div></div>`);
    hentFor(f).then(() => eksempel($("#eks-b"), [f], g)).catch(() => {});
    d.onclick = e => { const x = e.target.closest("[data-n]"), h = e.target.closest("[data-h]"); if (x) { g = +x.dataset.n; tegn(); const b = $("#boks").querySelector(`[data-n="${g}"]`); if (b) b.focus(); } else if (h) { $("#boks").close(); gaa(h.dataset.h); } else if (e.target.closest("[data-fork]")) visForklaring(f, { knapp: "Nå prøver jeg!", ferdig: () => gaa(`ov/${f.id}/${g}`) }); };
  };
  tegn();
}

/* ---------- Hva skal man lære? ---------- */
const laereKort = (p, navn) => `<section class="kort">${navn ? `<h2>${escT(navn)}</h2>` : ""}<p class="ingress">${T(p.kort)}</p><div class="toer"><div><h2>Dette skal du lære</h2><ul class="laere">${p.laere.map(x => `<li>${T(x)}</li>`).join("")}</ul></div><div><h2>Dette kommer senere</h2>${p.ikke.length ? `<ul class="senere">${p.ikke.map(([x, n]) => `<li>${T(x)} <small>${TRINN[n].navn}</small></li>`).join("")}</ul>` : `<p>Dette er siste året.</p>`}</div></div></section>`;
function omTrinnet(t, fag) {
  toppen(); if (!TRINN[t]) return hjem(); const med = fagMed(t); if (!med.includes(fag)) fag = med[0]; if (!fag) return hjem(); const F0 = FAG[fag], pl = PLAN[fag + "-" + t], o = omr(fag, t), norsk = fag === "lesing" || fag === "skriving";
  const sett = pl ? pl.sett.concat(pl.mot ? [pl.mot] : []).map(id => MAALSETTENE.find(s => s.id === id)).filter(Boolean) : [], ku = kursFor(fag, t), kv = kursValg(fag, t);
  const uten = {}; Object.values(PLAN).forEach(p => Object.assign(uten, p.uten)); const over = {}; FERDIGHETER.forEach(f => (f.maal || []).forEach(m => (over[m] = over[m] || []).push(f)));
  const maalliste = s => `<details class="kort maalsett"${sett.length === 1 ? " open" : ""}><summary>${escT(s.navn)} <small>${s.maal.length} mål</small></summary><ol>${s.maal.map(([k, tx]) => { const l = over[k] || [], a = l.length ? l.reduce((n, f) => n + [1, 2, 3].reduce((q, g) => q + riktige(f, g), 0) / (per(f) * 3), 0) / l.length : 0; return `<li><p>${escT(tx[0].toUpperCase() + tx.slice(1))}</p>${l.length ? `<span class="fp"><i style="--a:${a}"></i><small>${prosent(a)}</small></span><p class="liten">Øves i ${l.map(f => `<a href="#planet/${f.trinn}/${f.fag}">${T(f.navn)}</a>`).join(", ")}</p>` : ""}${uten[k] ? `<p class="liten">${l.length ? "I tillegg: " : "Ikke her: "}${T(uten[k])}</p>` : ""}</li>`; }).join("")}</ol><p class="liten"><a href="${s.kilde}" target="_blank" rel="noopener">Målene hos Utdanningsdirektoratet</a></p></details>`;
  app.innerHTML = `<div class="sidetopp"><a class="tilb" href="#planet/${t}/${fag}">← ${O("sted")(t)}</a><button class="knapp lys ikkeskriv" type="button" onclick="print()">Skriv ut</button></div>
    <h1 class="paa">${fagNavn(fag, t)} på ${TRINN[t].navn.replace("Førskole", "førskolen")}</h1><nav class="fagvalg ikkeskriv" aria-label="Fag"${fagRutenett(med.length)}>${med.map(f => `<a href="#om/${t}/${f}" class="${f === fag ? "pa" : ""}" style="--f:${farge(f)};--l:${lysfarge(f)}"><span aria-hidden="true">${FAG[f].ikon}</span>${fagNavn(f, t)}</a>`).join("")}</nav>
    ${kv.length ? `<div class="kursvalg ikkeskriv" role="group" aria-label="Kurs"><span>Kurs:</span>${["", ...kv].map(k => `<button type="button" data-kurs="${k}" aria-pressed="${k === ku}">${k || "Alle"}</button>`).join("")}</div>` : ""}
    ${pl ? (pl.deler ? Object.entries(pl.deler).filter(([k]) => !ku || k === ku).map(([, d]) => laereKort(d, d.navn)).join("") : laereKort(pl)) : `<section class="kort"><p>Oversikten for dette trinnet er ikke skrevet ennå.</p></section>`}
    <section class="kort"><h2>Så mye er gjort</h2><div class="gradrader" style="--f:${farge(F0.id)}">${GRADER.map(x => `<div><b>${x.navn}</b><span class="fp"><i style="--a:${o.av ? o.g[x.n] / o.av : 0}"></i></span><small>${tall(o.g[x.n])} av ${tall(o.av)}</small></div>`).join("")}</div><p class="liten">${o.l.length} temaer med fem vanskelighetsgrader. ${tall(o.av)} oppgaver på hver grad, ${tall(o.alt)} i alt. Oppgavene lages på nytt hver gang, så det blir sjelden to like.</p></section>
    ${sett.length ? `<h2 class="paa">Kompetansemålene</h2><p class="paa2">${pl.sett.length ? "Dette skal elevene kunne etter trinnet, ifølge læreplanen." : `${TRINN[t].navn === "Førskole" ? "Førskolen har ingen kompetansemål" : `Læreplanen har ingen egne mål for ${TRINN[t].navn}`}. Her er målene man arbeider mot.`}${norsk ? " Norskfaget deles her i lesing og skriving, og målene gjelder begge." : ""}</p>${sett.filter(s => !ku || !/^matte-(1P|1T|2P|R1|S1|R2|S2)$/.test(s.id) || s.id === "matte-" + ku).map(maalliste).join("")}` : ""}`;
  app.onclick = e => { const k = e.target.closest("[data-kurs]"); if (k) { S.innst[kursNavn(fag, t)] = k.dataset.kurs; omraadeHurtig = {}; lagre(); omTrinnet(t, fag); } };
}

/* ---------- Fremgangen ---------- */
function dagsoyler(n = 14) { const d = DAG(), dg = Array.from({ length: n }, (_, i) => [d - n + 1 + i, S.dager[d - n + 1 + i] || 0]), mx = Math.max(5, ...dg.map(x => x[1])); return `<div class="dagsoyler" role="img" aria-label="Riktige svar per dag de siste to ukene: ${dg.map(x => x[1]).join(", ")}">${dg.map(([x, n]) => `<div title="${n} riktige"><i style="height:${n / mx * 100}%"></i><small>${"SMTOTFL"[(x + 4) % 7]}</small></div>`).join("")}</div><p class="liten">Riktige svar på første forsøk per dag, de siste to ukene.</p>`; }
const strevListe = () => { const l = Object.keys(S.p).map(id => ({ f: FERD[id], p: S.p[id] })).filter(x => x.f && (x.p.r || 0) + (x.p.f || 0) >= 5 && x.p.f / (x.p.r + x.p.f) >= .35).sort((a, b) => b.p.f / (b.p.r + b.p.f) - a.p.f / (a.p.r + a.p.f)).slice(0, 8); return l.length ? `<ul class="strev">${l.map(x => `<li><a href="#planet/${x.f.trinn}/${x.f.fag}">${T(x.f.navn)}</a> <small>${fagNavn(x.f.fag, x.f.trinn)}, ${TRINN[x.f.trinn].navn}: ${x.p.f} feil av ${x.p.r + x.p.f}</small></li>`).join("")}</ul>` : "<p>Ingenting skiller seg ut. Her kommer temaer der minst en tredel av svarene er feil.</p>"; };
const trinnTabell = () => { const fag = mineFag(); return `<div class="ftabb"><table class="ftab oversikt"><tr><th>Trinn</th>${fag.map(f => `<th>${FAG[f].navn}</th>`).join("")}</tr>${TRINN.map((t, i) => `<tr><td>${t.navn}</td>${fag.map(f => { const o = omr(f, i); return `<td>${o.l.length ? `<a href="#om/${i}/${f}">${prosent(o.andel)}</a>${mester(f, i) ? " ✓" : ""}` : "–"}</td>`; }).join("")}</tr>`).join("")}</table></div><p class="liten">Trykk på et tall for å se hva man skal lære der, og hvor langt det er kommet. ✓ betyr at prøven på grad 3 er bestått.</p>`; };
function fremgang() { toppen(); app.innerHTML = `<h1 class="paa">Fremgang</h1>${STIL === "toff" ? `<p class="boklenke"><a href="#mannskap">Figurene du har samlet</a><a href="#rakett">Raketten din</a></p>` : ""}<section class="kort"><p>${tall(xp())} riktige svar i alt, ${alleStjerner()} oppdrag ferdig${dagerPaaRad() > 1 ? `, og ${tallord(dagerPaaRad())} dager på rad` : ""}.</p>${dagsoyler()}</section><section class="kort"><h2>Trinn og fag</h2>${trinnTabell()}</section><section class="kort"><h2>Vanskelig akkurat nå</h2>${strevListe()}</section>`; }

/* ---------- Mannskapet ---------- */
function mannskap() {
  toppen(); const mulig = TRINN.reduce((s, _, t) => s + fagMed(t).length, 0), n = TRINN.reduce((s, _, t) => s + fagMed(t).filter(f => mester(f, t)).length, 0);
  app.innerHTML = `<h1 class="paa">Mannskapet</h1><p class="paa2">${n ? `${n} av ${mulig} venner er med på reisen.` : "Bestå prøven på grad 3, så blir du Planetmester og får en ny venn med på reisen."}</p><div class="vesener">${TRINN.map((t, i) => fagMed(i).map(f => { const er = mester(f, i), v = vesen(i, f); return `<a class="vk${er ? "" : " borte"}" href="#planet/${i}/${f}/3" style="--l:${lysfarge(f)}">${vesenSvg(i, f, { s: 84, skygge: !er })}<b>${er ? v.navn : "?"}</b><small>${FAG[f].ikon} ${O("sted")(i)}</small></a>`; }).join("")).join("")}</div>`;
}

/* ---------- Rakettverkstedet ---------- */
function verksted() {
  toppen(); const st = alleStjerner(), n = S.rakett.split(",").map(Number);
  app.innerHTML = `<h1 class="paa">Raketten din</h1><div class="kort verk"><div class="vrak">${rakettSvg(S.rakett, { s: 230, figur: figurInni() })}<p>${STJERNE(true, 22)} ${st} stjerner</p></div><div>${Object.values(RAKETT).map((d, i) => `<h2>${d.navn}</h2><div class="deler">${d.l.map((x, j) => `<button type="button" class="del" data-i="${i}" data-j="${j}" aria-pressed="${n[i] === j}">${i === 0 ? `<i style="background:${x[1]}"></i>` : i === 2 ? `<i style="background:${x[1][0]};box-shadow:inset 0 0 0 5px ${x[1][0]},inset 0 0 0 20px ${x[1][1]}"></i>` : ""}${x[0]}</button>`).join("")}</div>`).join("")}<p class="liten">Alle delene er åpne. Bygg raketten akkurat slik du vil.</p></div></div>`;
  app.querySelectorAll(".del").forEach(b => b.onclick = () => { n[+b.dataset.i] = +b.dataset.j; S.rakett = n.join(","); lagre(); PLING.trykk(); $(".vrak svg").outerHTML = rakettSvg(S.rakett, { s: 230, figur: figurInni() }); app.querySelectorAll(`.del[data-i="${b.dataset.i}"]`).forEach(x => x.setAttribute("aria-pressed", x === b)); });
}

/* ---------- Tekstene ---------- */
function tekster() {
  toppen(); const l = Object.entries(S.tekster).filter(([, x]) => x && x.t && !x.slettet).sort((a, b) => b[1].d - a[1].d || (a[0] < b[0] ? 1 : -1)), dato = d => new Date(d * 864e5).toLocaleDateString("nb-NO", { day: "numeric", month: "long", timeZone: "UTC" });
  app.innerHTML = `<h1 class="paa">Tekstene ${navn() ? "til " + escT(navn()) : "mine"}</h1>${l.length ? l.map(([id, x]) => `<article class="kort tekstk"><p class="liten">${dato(x.d)} · ${escT(x.sp)}</p><p class="egentekst">${escT(x.t).replace(/\n/g, "<br>")}</p><div class="fbkn"><button class="knapp lys" data-les="${id}">🔊 Les høyt</button><button class="knapp lys" data-slett="${id}">Slett</button></div></article>`).join("") : `<p class="kort">Når du skriver egne tekster i skriveoppgavene, blir de tatt vare på her.</p>`}`;
  app.onclick = e => { const a = e.target.closest("[data-les]"), b = e.target.closest("[data-slett]"); if (a) { const x = S.tekster[a.dataset.les]; SI(x.t, null, FERD[x.f] && SPRAAKFAG[FERD[x.f].fag] || false); } if (b) { if (b.dataset.sikker) { S.tekster[b.dataset.slett] = { t: "", slettet: true, d: DAG() }; lagre(); tekster(); } else { b.dataset.sikker = 1; b.textContent = "Trykk igjen for å slette"; } } };
}

/* ---------- Diplom ---------- */
function diplom(t) {
  if (!TRINN[t]) return gaa(""); const f = fagMed(t).filter(x => mester(x, t)); if (!f.length) return gaa("planet/" + t); const sist = Math.max(...f.map(x => S.mestre[nk2(x, t)] || S.mestre[x + "-" + t] || 0));
  app.innerHTML = `<a class="tilb ikkeskriv" href="#planet/${t}">← Tilbake</a><div class="diplom"><div class="dstj">${planetSvg(t, { s: 130, vri: false })}</div><p>Dette diplomet går til</p><h1>${escT(navn() || "Astronauten")}</h1><p>som er</p><h2>Planetmester på ${TRINN[t].planet}</h2><p>${listeTekst(f.map(x => fagLite(x, t)))} for ${TRINN[t].navn.replace("Førskole", "førskolen")}</p><div class="dv">${f.map(x => vesenSvg(t, x, { s: 90 })).join("")}</div><p class="liten">${new Date(sist * 864e5).toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })} · Stjernereisen</p></div><button class="knapp ikkeskriv midtk" onclick="print()">Skriv ut</button>`;
}

/* ---------- For voksne og innstillinger ---------- */
let voksenApen = false;
function voksen() {
  toppen(); const ren = STIL === "ren";
  if (!voksenApen && !ren) { const r = tilfeldig(), a = r.hel(12, 19), b = r.hel(6, 9); app.innerHTML = `<form class="kort midt smal" id="v-port"><h1>For voksne</h1><p>Svar på regnestykket for å åpne siden.</p><label class="stort" for="v-sv">${a} · ${b} =</label><input id="v-sv" class="skrivefelt" inputmode="numeric" autocomplete="off"><button class="knapp stor">Åpne</button><p class="liten" id="v-feil" role="alert"></p></form>`; $("#v-port").onsubmit = e => { e.preventDefault(); if (lesTall($("#v-sv").value) === a * b) { voksenApen = true; voksen(); } else { $("#v-feil").textContent = "Det var ikke riktig."; $("#v-sv").select(); } }; return; }
  const I = S.innst, fag = mineFag();
  const valg = (k, l, v) => `<select data-i="${k}" class="skrivefelt">${l.map(([a, b]) => `<option value="${a}" ${String(v) === String(a) ? "selected" : ""}>${b}</option>`).join("")}</select>`;
  app.innerHTML = `<h1 class="paa">${ren ? "Innstillinger" : "For voksne"}</h1>
    ${ren ? "" : `<section class="kort"><h2>Slik går det</h2><p>${tall(xp())} riktige svar i alt, og ${alleStjerner()} oppdrag er ferdig.</p>${dagsoyler()}${trinnTabell()}</section><section class="kort"><h2>Vanskelig akkurat nå</h2>${strevListe()}</section>`}
    <section class="kort"><h2>Trinn og utseende</h2><label class="irad"><span>Går på</span>${valg("klasse", TRINN.map((t, i) => [i, t.navn]), klasse())}</label><label class="irad"><span>Utseende<small> (følger trinnet av seg selv)</small></span>${valg("stil", [["", "Etter trinnet"], ...Object.entries(STILER).map(([k, x]) => [k, x.navn])], I.stil || "")}</label></section>
    <section class="kort"><h2>Hvor man starter i hvert fag</h2><p>Alt er åpent. Startpunktet styrer bare hva «Dagens økt» foreslår.</p>${fag.map(f => `<label class="irad"><span>${FAG[f].ikon} ${FAG[f].navn}</span><select data-start="${f}" class="skrivefelt">${TRINN.map((t, i) => `<option value="${i}" ${startTrinn(f) === i ? "selected" : ""}>${t.navn}</option>`).join("")}</select></label>`).join("")}</section>
    <section class="kort"><h2>${O("dagens")}</h2><p>Fag som skal være med:</p>${fag.map(f => `<label class="irad"><span>${FAG[f].ikon} ${FAG[f].navn}</span><input type="checkbox" data-med="${f}" ${I["uten-" + f] ? "" : "checked"}></label>`).join("")}<label class="irad"><span>Dagens mål (riktige svar)</span>${valg("maal", [5, 10, 15, 20, 30, 40, 60].map(x => [x, x]), dagsmaal())}</label></section>
    <section class="kort"><h2>Innstillinger</h2><label class="irad"><span>Navn</span><input id="v-navn" class="skrivefelt" maxlength="20" value="${escT(navn())}"></label><div class="irad"><span>Stemmen som leser høyt<small> (gjelder alle sidene på denne enheten)</small></span>${STEMME.knapp()}</div><div class="irad"><span>Hvilken stemme</span>${STEMME.velgknapp()}</div><label class="irad"><span>Skriv ord for hånd når det går</span><input type="checkbox" data-b="haand" ${I.haand !== false ? "checked" : ""}></label><label class="irad"><span>Lydeffekter</span><input type="checkbox" data-b="lyd" ${I.lyd !== false ? "checked" : ""}></label></section>
    <section class="kort"><h2>Lagring</h2><p id="v-synk"></p><div class="fbkn"><button class="knapp lys" id="v-null">Nullstill alt</button></div></section>
    <section class="kort"><h2>Kilder</h2><p class="liten">Kart: Natural Earth og <a href="https://www.kartverket.no/" rel="noopener">Kartverket</a> (fylkene, CC BY 4.0). Jordplater: Peter Bird, 2003 (ODC-By). Flagg: flag-icons (MIT). Kunstverk: <a href="${window.FAGROT || ""}kunst/">bildene og fotografene</a>. Kompetansemål: Utdanningsdirektoratet.</p></section>`;
  const sy = () => { const e = $("#v-synk"); if (!e) return; const s = window.SYNK ? SYNK.status() : "av"; e.innerHTML = { ok: `Fremgangen lagres på alle enhetene${window.SYNK && SYNK.navn && SYNK.navn() ? " (innlogget som " + escT(SYNK.navn()) + ")" : ""}.`, henter: "Henter fremgangen …", ute: `Fremgangen ligger bare i denne nettleseren. Vil du ta vare på den og ha den med på alle enhetene, må du <button type="button" class="lagr-l" data-bruker="ny">lage en bruker</button> eller <button type="button" class="lagr-l" data-bruker="inn">logge inn</button>.`, feil: "Får ikke kontakt med lagringen akkurat nå. Alt er lagret på enheten.", av: "Fremgangen ligger bare på denne enheten." }[s]; }; sy(); document.addEventListener("synk-status", sy);
  // lesS() lager et nytt S hver gang: skriv alltid til S.innst her, ikke til I fra tegningen
  app.onchange = e => {
    const x = e.target; if (x.dataset.start) settStart(x.dataset.start, +x.value); else if (x.dataset.i) S.innst[x.dataset.i] = x.value; else if (x.dataset.b) S.innst[x.dataset.b] = x.checked; else if (x.dataset.med) S.innst["uten-" + x.dataset.med] = !x.checked; else if (x.id === "v-navn") { try { SKATT.settProfil({ navn: x.value.trim() }); } catch (q) {} } else return;
    const for0 = STIL; lagre(); lesS(); if (STIL !== for0) { const y = scrollY; voksenApen = true; voksen(); scrollTo(0, y); document.querySelectorAll(".bunn a").forEach(a => a.classList.toggle("pa", a.dataset.f === "voksen")); }
  };
  $("#v-null").onclick = e => { const b = e.target; if (!b.dataset.s) { b.dataset.s = 1; b.textContent = "Er du sikker? Trykk igjen, så slettes all fremgang"; return; } S = { v: 1, nullstilt: Date.now(), p: {}, mestre: {}, prover: {}, aapnet: {}, tekster: {}, dager: {}, startx: {}, innst: S.innst, start: "", rakett: "0,0,0,0" }; lagre(); lesS(); gaa(""); };
}

/* ---------- Oppstart ---------- */
window.SYNK_NYTT = n => { if (n.includes(NOKKEL)) { lesS(); if (!okt) rute(); } };
(function () {
  lesS(); tegnMeny(); try { SKATT.vis($("#t-mynt")); } catch (e) {}
  addEventListener("hashchange", () => { app.onclick = app.onchange = null; if ($("#boks").open) $("#boks").close(); rute(); }); rute();
})();
