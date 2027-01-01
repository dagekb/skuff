/* ============================================================
   For voksne: oppsettet av Barnas side, bak et lite regnestykke.

   Det barnet velger under «Hvordan har du det?», vises ikke her: det lagres aldri.
   Beskjeder om mynter og svar på bestilte premier legges i data().beskjeder og vises
   for barnet én gang (sjekkBeskjeder i start.js).
   ============================================================ */
let voksenTil = 0, stykke = null, planValgt = "";
const voksenAapen = () => Date.now() < voksenTil;
const VOKSENDELER = [["oversikt", "Oversikt"], ["planer", "Planer"], ["premier", "Premier"], ["netter", "Dager og netter"], ["mynter", "Mynter"], ["oppsett", "Oppsett"]];
const VOKSENVIS = {};
VIS.voksne = sub => {
  if (!voksenAapen()) {
    if (!stykke) stykke = [6 + Math.floor(Math.random() * 4), 6 + Math.floor(Math.random() * 4)];
    return `<section class="sluse"><span>${strek("valg", 54)}</span><h1>For voksne</h1><form id="sluse"><label for="sluse-inn">Hva er ${stykke[0]} × ${stykke[1]}?</label><input id="sluse-inn" class="felt stort" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off"><button class="knapp">Åpne</button></form><a class="pille" href="#hjem">Tilbake</a></section>`;
  }
  voksenTil = Date.now() + 5 * 60000;
  const s = VOKSENDELER.some(x => x[0] === sub) ? sub : "oversikt", venter = bestillinger().filter(b => b.status === "venter").length;
  return `<div class="voksen"><h1>For voksne</h1><nav class="vnav" aria-label="For voksne">${VOKSENDELER.map(([id, n]) => `<a href="#voksne/${id}" ${id === s ? 'aria-current="page"' : ""}>${n}${id === "oversikt" && venter ? ` <em>${venter}</em>` : ""}</a>`).join("")}</nav>${VOKSENVIS[s]()}</div>`;
};
LESE.voksne = () => "Denne siden er for de voksne.";
ETTER.voksne = () => {
  const f = $("sluse");
  if (!f) return;
  f.onsubmit = e => {
    e.preventDefault();
    if (+$("sluse-inn").value === stykke[0] * stykke[1]) { voksenTil = Date.now() + 5 * 60000; stykke = null; tegn(); }
    else { stykke = null; PLING.nei(); tegn(); melding("Det ble ikke riktig. Prøv en gang til."); }
  };
};
const kortV = (tittel, inn, forklar = "") => `<section class="vk"><h2>${tittel}</h2>${forklar ? `<p class="vf">${forklar}</p>` : ""}${inn}</section>`;
const velger = (c, valgene, naa, ekstra = "", merke = "") => `<select data-c="${c}" ${ekstra} ${merke ? `aria-label="${esc(merke)}"` : ""}>${valgene.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(naa) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
const hakeboks = (c, paa, tekst, ekstra = "") => `<label class="hb"><input type="checkbox" data-c="${c}" ${paa ? "checked" : ""} ${ekstra}><span>${tekst}</span></label>`;
const kortDato = t => { const d = new Date(t); return `${d.getDate()}. ${MND[d.getMonth()].slice(0, 3)}`; };
// Tegner på nytt uten at siden hopper.
const nyTegn = () => { const y = scrollY; tegn(); scrollTo(0, y); };
function sporVoksen(tittel, tekst, ja, f, farlig) { boks(`<div class="vsporsmal"><h2>${tittel}</h2><p>${tekst}</p><div class="rad"><button type="button" class="knapp hvit" data-svar="nei">Avbryt</button><button type="button" class="knapp ${farlig ? "" : "gronn"}" data-svar="ja">${ja}</button></div></div>`, s => { if (s === "ja") f(); }, "smal"); }
function velgIkon(f, naa) { boks(`<div class="ikonvelger"><h2>Velg bilde</h2><div class="ikonrute">${IKON.LISTE.map(i => `<button type="button" data-svar="${i.id}" ${i.id === naa ? 'aria-pressed="true"' : ""}>${IKON.svg(i.id)}<small>${i.navn}</small></button>`).join("")}</div><button type="button" class="knapp hvit" data-svar="">Avbryt</button></div>`, s => { if (s) f(s); }, "bred"); }
const siTil = (type, tekst, antall) => endre(d => { d.beskjeder[nyId()] = merk({ type, tekst: String(tekst).slice(0, 120), antall: antall || 0, t: Date.now() }); });

/* ---------------- Oversikt ---------------- */
function aktiveDager() { try { return (JSON.parse(localStorage.getItem(SKATT.NOKKEL)) || {}).dager || {}; } catch (e) { return {}; } }
function kildeRader() {
  const m = new Map();
  for (const [k, n] of Object.entries(SKATT.kilder())) { const x = KILDER.find(q => q[1].test(k)), navn = x ? x[2] : stor(k), o = m.get(navn) || { navn, ikon: x ? x[3] : "stjerne", n: 0 }; o.n += n; m.set(navn, o); }
  return [...m.values()].sort((a, b) => b.n - a.n);
}
VOKSENVIS.oversikt = () => {
  const best = bestillinger(), aapne = best.filter(b => b.status === "venter" || b.status === "ja"), gamle = best.filter(b => b.status === "delt" || b.status === "nei").slice(0, 6);
  const plan = planFor(iDag()), gjort = plan.kort.filter(k => erGjort(k.id)).length, rader = kildeRader(), maks = Math.max(1, ...rader.map(r => r.n)), akt = aktiveDager(), g = data().gjort;
  const dager14 = Array.from({ length: 14 }, (_, i) => { const d = pluss(iDag(), i - 13), k = iso(d), n = erObj(g[k]) ? Object.values(g[k]).filter(x => +x % 2 === 1).length : 0; return `<span class="d14 ${akt[k] || n ? "paa" : ""}" title="${stor(UKEDAG[d.getDay()])} ${datoTekst(d)}: ${n} kort gjort"><b>${n || ""}</b><small>${UKEDAG[d.getDay()].slice(0, 2)}</small></span>`; }).join("");
  return `${kortV("Bestilte premier", aapne.length ? aapne.map(b => `<div class="vrad2"><span class="vi">${IKON.svg(b.ikon)}</span><div><b>${esc(b.tekst)}</b><small>${b.pris} mynter, bestilt ${kortDato(b.t)}</small></div><div class="vknapper">${b.status === "venter" ? `<button type="button" class="pille gronn" data-a="best" data-id="${esc(b.id)}" data-til="ja">Si ja</button><button type="button" class="pille" data-a="best" data-id="${esc(b.id)}" data-til="nei">Ikke nå</button>` : `<button type="button" class="pille gronn" data-a="best" data-id="${esc(b.id)}" data-til="delt">Er gjort</button>`}</div></div>`).join("") : `<p class="vf">Ingen bestillinger nå.</p>`, "Barnet bestiller i Skattkammeret, og du svarer her. Sier du «Ikke nå», får barnet myntene tilbake og en vennlig beskjed.")}
    ${gamle.length ? `<details class="vk"><summary>Tidligere premier</summary>${gamle.map(b => `<div class="vrad2"><span class="vi">${IKON.svg(b.ikon)}</span><div><b>${esc(b.tekst)}</b><small>${kortDato(b.t)}, ${b.status === "delt" ? "gjort" : "ikke denne gangen"}</small></div></div>`).join("")}</details>` : ""}
    ${kortV("I dag", `<div class="vtall"><span><b>${gjort} av ${plan.kort.length}</b><small>kort er gjort (${esc(plan.navn)})</small></span><span><b>${SKATT.saldo()}</b><small>mynter nå</small></span><span><b>${SKATT.tjent()}</b><small>tjent til sammen</small></span><span><b>${SKATT.dager()}</b><small>dager på rad</small></span></div>`)}
    ${kortV("Siste 14 dager", `<div class="d14r">${dager14}</div>`, "Tallet er hvor mange kort som ble gjort i Min dag. Farget rute betyr at barnet har øvd eller gjort kort den dagen.")}
    ${kortV("Hva det er jobbet med", rader.length ? rader.map(r => `<div class="vstolpe"><span class="vi liten">${IKON.svg(r.ikon)}</span><b>${esc(r.navn)}</b><span class="maaler"><i style="width:${Math.max(3, Math.round(r.n / maks * 100))}%"></i></span><em>${r.n}</em></div>`).join("") : `<p class="vf">Ingen mynter er tjent ennå.</p>`, "Mynter tjent til sammen i hvert spill.")}`;
};
HANDLING.best = k => {
  const b = bestillinger().find(x => x.id === k.dataset.id), til = k.dataset.til; if (!b) return;
  endre(d => { const o = d.bestilt[b.id]; if (erObj(o)) { o.status = til; merk(o); } });
  if (til === "nei" && b.kjop) SKATT.angre(b.kjop);
  if (til === "ja") siTil("ja", b.tekst);
  if (til === "nei") siTil("nei", b.tekst);
  melding({ ja: "Barnet får beskjed om at det er en avtale.", nei: "Myntene er gitt tilbake.", delt: "Så fint!" }[til]); nyTegn();
};

/* ---------------- Planer ---------------- */
function lagrePlan(id, f) {
  const p = finnPlan(id); if (!p) return;
  const ny = { navn: p.navn, ikon: p.ikon, kort: p.kort.map(k => ({ ...k })) };
  f(ny);
  endre(d => { d.planer[id] = merk(ny); });
}
const sorterKort = p => { p.kort = DELER_DAG.flatMap(d => p.kort.filter(k => k.del === d)); };
VOKSENVIS.planer = () => {
  const alle = planer(); if (!alle.some(p => p.id === planValgt)) planValgt = planFor(iDag()).id || (alle[0] || {}).id;
  const p = finnPlan(planValgt), uke = valg("uke"), valgP = alle.map(x => [x.id, x.navn]), harSted = STED.kilde() !== null;
  const rad = (k, i, l) => `<div class="pk" data-kort="${esc(k.id)}"><button type="button" class="pk-i" data-a="pkikon" style="--c:${kortFarge(k.ikon)}" aria-label="Bytt bilde">${IKON.svg(k.ikon)}</button>
      <input class="felt pk-t" data-c="pktekst" value="${esc(k.tekst)}" maxlength="30" aria-label="Tekst på kortet">
      <div class="pk-v"><label>Kl.<input type="time" class="felt" data-c="pkkl" value="${k.kl}"></label><label>Mynter${velger("pkmynt", [0, 1, 2, 3, 4, 5].map(n => [n, n || "Ingen"]), k.mynt)}</label><label>Tidtaker${velger("pktid", Object.entries(TIDTAKERE), k.tid)}</label><label>Del${velger("pkdel", DELER_DAG.map(d => [d, DELNAVN[d]]), k.del)}</label></div>
      <div class="pk-r"><button type="button" class="rund" data-a="pkflytt" data-n="-1" ${i ? "" : "disabled"} aria-label="Flytt opp">${strek("opp", 22)}</button><button type="button" class="rund" data-a="pkflytt" data-n="1" ${i < l - 1 ? "" : "disabled"} aria-label="Flytt ned">${strek("ned", 22)}</button><button type="button" class="rund" data-a="pkslett" aria-label="Fjern kortet">${strek("soppel", 22)}</button></div></div>`;
  const dv = levende(data().dagsvalg).filter(x => gyldigIso(x.id) && x.id >= iso(iDag()) && finnPlan(x.plan)).sort((a, b) => a.id < b.id ? -1 : 1);
  return `${kortV("Hvilken plan gjelder når?", `<div class="ukerad">${[1, 2, 3, 4, 5, 6, 0].map(d => `<label>${stor(UKEDAG[d])}${velger("ukeplan", valgP, uke.dager[d], `data-dag="${d}"`)}</label>`).join("")}</div>
      ${harSted ? `<div class="ukerad to"><label>Når barnet er her${velger("ukeher", [["", "Samme som ukedagen"], ...valgP], uke.her)}</label><label>Dagen før et bytte${velger("ukereise", [["", "Samme som ellers"], ...valgP], uke.reise)}</label></div>` : `<p class="vf">Legg inn dagene under «Dager og netter» hvis du vil ha egne planer for dagene hos deg og for reisedager.</p>`}`, `I dag gjelder «${esc(planFor(iDag()).navn)}».`)}
    ${kortV("Bytt plan for én dag", `<form class="vskjema" id="dagsvalg"><input type="date" class="felt" id="dv-dato" value="${iso(iDag())}" min="${iso(iDag())}" aria-label="Dato"><select id="dv-plan" aria-label="Plan">${valgP.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join("")}</select><button type="button" class="pille gronn" data-a="dvlegg">Bruk</button></form>${dv.map(x => `<div class="vrad2"><div><b>${stor(UKEDAG[fraIso(x.id).getDay()])} ${datoTekst(fraIso(x.id))}</b><small>${esc(finnPlan(x.plan).navn)}</small></div><div class="vknapper"><button type="button" class="pille" data-a="dvslett" data-id="${esc(x.id)}">Fjern</button></div></div>`).join("")}`, "For eksempel ferie, reisedag eller en fridag.")}
    ${p ? kortV("Kortene i planen", `<div class="vchips">${alle.map(x => `<button type="button" data-a="planvelg" data-id="${esc(x.id)}" aria-pressed="${x.id === p.id}">${IKON.svg(x.ikon, 26)} ${esc(x.navn)}</button>`).join("")}<button type="button" data-a="planny">${strek("pluss", 20)} Ny plan</button></div>
      <div class="planhode"><button type="button" class="pk-i" data-a="planikon" style="--c:#fff3bf" aria-label="Bytt bilde for planen">${IKON.svg(p.ikon)}</button><label>Navn på planen<input class="felt" data-c="plannavn" value="${esc(p.navn)}" maxlength="24"></label></div>
      ${DELER_DAG.map(d => { const l = p.kort.filter(k => k.del === d); return `<h3>${DELNAVN[d]}</h3>${l.map((k, i) => rad(k, i, l.length)).join("") || '<p class="vf">Ingen kort.</p>'}<button type="button" class="pille" data-a="pkny" data-del="${d}">${strek("pluss", 20)} Legg til kort</button>`; }).join("")}
      <div class="rad venstre">${Object.hasOwn(STANDARDPLANER, p.id) ? `<button type="button" class="pille" data-a="planstandard">Tilbake til den opprinnelige</button>` : `<button type="button" class="pille" data-a="planslett">Slett planen</button>`}</div>`, "Få kort virker best. Et kort med mynt gir mynten én gang per dag.") : ""}`;
};
const kortId = k => k.closest("[data-kort]").dataset.kort;
const endreKort = (k, f) => { const id = kortId(k); lagrePlan(planValgt, p => { const x = p.kort.find(q => q.id === id); if (x) f(x, p); }); };
ENDRING.ukeplan = k => { const d = [...valg("uke").dager]; d[+k.dataset.dag] = k.value; settValg("uke", { dager: d }); nyTegn(); };
ENDRING.ukeher = k => { settValg("uke", { her: k.value }); nyTegn(); };
ENDRING.ukereise = k => { settValg("uke", { reise: k.value }); nyTegn(); };
ENDRING.plannavn = k => { const n = k.value.trim(); if (n) { lagrePlan(planValgt, p => { p.navn = n; }); nyTegn(); } else k.value = finnPlan(planValgt).navn; };
ENDRING.pktekst = k => { const t = k.value.trim(); if (t) endreKort(k, x => { x.tekst = t; }); else { const x = finnPlan(planValgt).kort.find(q => q.id === kortId(k)); if (x) k.value = x.tekst; } };
ENDRING.pkkl = k => endreKort(k, x => { x.kl = gyldigKl(k.value) ? k.value : ""; });
ENDRING.pkmynt = k => endreKort(k, x => { x.mynt = +k.value; });
ENDRING.pktid = k => endreKort(k, x => { x.tid = k.value; });
ENDRING.pkdel = k => { endreKort(k, (x, p) => { x.del = k.value; sorterKort(p); }); nyTegn(); };
HANDLING.planvelg = k => { planValgt = k.dataset.id; nyTegn(); };
HANDLING.planny = () => { const id = "p" + nyId(); endre(d => { d.planer[id] = merk({ navn: "Ny plan", ikon: "stjerne", kort: [] }); }); planValgt = id; nyTegn(); const n = document.querySelector('[data-c="plannavn"]'); if (n) { n.focus(); n.select(); } };
HANDLING.planikon = () => velgIkon(i => { lagrePlan(planValgt, p => { p.ikon = i; }); nyTegn(); }, finnPlan(planValgt).ikon);
HANDLING.planstandard = () => sporVoksen("Tilbake til den opprinnelige?", "Endringene i denne planen blir borte.", "Ja, sett tilbake", () => { const s = STANDARDPLANER[planValgt]; endre(d => { d.planer[planValgt] = merk({ navn: s.navn, ikon: s.ikon, kort: s.kort.map(k => ({ ...k })) }); }); nyTegn(); }, true);
HANDLING.planslett = () => sporVoksen("Slette planen?", "Dager som bruker den, får vanlig plan i stedet.", "Slett", () => { endre(d => { d.planer[planValgt] = merk({ navn: "", kort: [], slettet: true }); }); planValgt = ""; nyTegn(); }, true);
HANDLING.pkikon = k => { const id = kortId(k); velgIkon(i => { lagrePlan(planValgt, p => { const x = p.kort.find(q => q.id === id); if (x) x.ikon = i; }); nyTegn(); }, finnPlan(planValgt).kort.find(x => x.id === id).ikon); };
HANDLING.pkflytt = k => { const id = kortId(k), n = +k.dataset.n; lagrePlan(planValgt, p => { sorterKort(p); const i = p.kort.findIndex(x => x.id === id), j = i + n; if (p.kort[j] && p.kort[j].del === p.kort[i].del) [p.kort[i], p.kort[j]] = [p.kort[j], p.kort[i]]; }); nyTegn(); };
HANDLING.pkslett = k => { const id = kortId(k), for_ = finnPlan(planValgt); lagrePlan(planValgt, p => { p.kort = p.kort.filter(x => x.id !== id); }); nyTegn(); melding("Kortet er fjernet.", "Angre", () => { endre(d => { d.planer[for_.id] = merk({ navn: for_.navn, ikon: for_.ikon, kort: for_.kort }); }); tegn(); }); };
HANDLING.pkny = k => velgIkon(i => { lagrePlan(planValgt, p => { p.kort.push({ id: "k" + nyId(), ikon: i, tekst: IKON.navn(i), kl: "", mynt: 0, tid: "", del: k.dataset.del }); sorterKort(p); }); nyTegn(); });
HANDLING.dvlegg = () => { const d = $("dv-dato").value; if (!gyldigIso(d)) { melding("Velg en dato."); return; } const p = $("dv-plan").value; endre(x => { x.dagsvalg[d] = merk({ plan: p }); }); melding("Planen er byttet for " + datoTekst(fraIso(d)) + "."); nyTegn(); };
HANDLING.dvslett = k => { endre(x => { x.dagsvalg[k.dataset.id] = merk({ slettet: true }); }); nyTegn(); };

/* ---------------- Premier ---------------- */
const PREMIEFORSLAG = [["bok", "Ekstra kapittel på senga", 20], ["dans", "Dansefest i stua", 30], ["lekeplass", "Velge lekeplass", 40], ["spill", "Brettspill sammen", 40], ["is", "Is på en onsdag", 40], ["bake", "Bake boller sammen", 50], ["middag", "Velge fredagsmiddag", 60], ["film", "Filmkveld med popkorn", 60], ["sove", "Være oppe 30 min lenger", 60], ["sykkel", "Sykkeltur for to", 60], ["pizza", "Lage pizza sammen", 80], ["ake", "Aketur med kakao", 80], ["venn", "Ha en venn på besøk", 100], ["male", "Male et stort bilde sammen", 60], ["tur", "Bål og pølser ute", 120], ["natt", "Telt i stua", 120], ["svomme", "Dra i svømmehallen", 200], ["kino", "Kino", 300], ["fornoyelse", "Fornøyelsespark", 500]];
VOKSENVIS.premier = () => {
  const mine = premieListe(), har = new Set(mine.map(p => p.tekst.toLowerCase())), f = PREMIEFORSLAG.map((x, i) => [x, i]).filter(([x]) => !har.has(x[1].toLowerCase()));
  return `${kortV("Premiene", (mine.map(p => `<div class="vrad2 pr" data-premie="${esc(p.id)}"><button type="button" class="pk-i" data-a="prikon" style="--c:#fff3bf" aria-label="Bytt bilde">${IKON.svg(p.ikon)}</button><input class="felt" data-c="prtekst" value="${esc(p.tekst)}" maxlength="60" aria-label="Premie"><label class="prpris">${SKATT.MYNT}<input class="felt" type="number" inputmode="numeric" min="1" max="5000" data-c="prpris" value="${p.pris}" aria-label="Pris i mynter"></label><button type="button" class="rund" data-a="prslett" aria-label="Fjern">${strek("soppel", 22)}</button></div>`).join("") || `<p class="vf">Ingen premier ennå. Finn på noen sammen med barnet, eller velg fra forslagene.</p>`)
    + `<button type="button" class="pille" data-a="prny">${strek("pluss", 20)} Egen premie</button>`, "Barnet ser premiene i Skattkammeret og bestiller dem selv. Du må si ja før det er en avtale.")}
    ${f.length ? kortV("Forslag", `<div class="vchips">${f.map(([x, i]) => `<button type="button" data-a="prforslag" data-n="${i}">${IKON.svg(x[0], 26)} ${x[1]} <small>${x[2]}</small></button>`).join("")}</div>`, `Tid sammen og opplevelser varer lenger enn ting. En god blanding er noen små som nås på få dager, og en stor å spare til. ${tempo()}`) : ""}`;
};
// Hvor fort barnet faktisk tjener, så prisene kan settes etter det.
function tempo() {
  const n = antallI(aktiveDager());
  return n >= 3 ? `Til nå har barnet tjent omtrent ${Math.round(SKATT.tjent() / n)} mynter per dag det har vært aktivt.` : `Min dag gir høyst ${valg("mynter").grense} mynter per dag, og lærespillene gir i tillegg.`;
}
const premieId = k => k.closest("[data-premie]").dataset.premie;
const endrePremie = (id, f) => { const p = premieListe().find(x => x.id === id) || { tekst: "", ikon: "stjerne", pris: 50 }; const ny = { tekst: p.tekst, ikon: p.ikon, pris: p.pris }; f(ny); endre(d => { d.premier[id] = merk(ny); }); };
const nyPremie = (ikon, tekst, pris) => { const id = "q" + nyId(); endre(d => { d.premier[id] = merk({ ikon, tekst, pris }); }); return id; };
HANDLING.prforslag = k => { nyPremie(...PREMIEFORSLAG[+k.dataset.n]); PLING.plopp(); nyTegn(); };
HANDLING.prny = () => velgIkon(i => { const id = nyPremie(i, IKON.navn(i), 50); nyTegn(); const f = document.querySelector(`[data-premie="${id}"] [data-c="prtekst"]`); if (f) { f.focus(); f.select(); } });
HANDLING.prikon = k => { const id = premieId(k); velgIkon(i => { endrePremie(id, p => { p.ikon = i; }); nyTegn(); }); };
HANDLING.prslett = k => { const id = premieId(k), p = premieListe().find(x => x.id === id); endre(d => { d.premier[id] = merk({ slettet: true }); }); nyTegn(); melding("Premien er fjernet.", "Angre", () => { endre(d => { d.premier[id] = merk({ tekst: p.tekst, ikon: p.ikon, pris: p.pris }); }); tegn(); }); };
ENDRING.prtekst = k => { const t = k.value.trim(), id = premieId(k); if (t) endrePremie(id, p => { p.tekst = t; }); else k.value = (premieListe().find(x => x.id === id) || {}).tekst || ""; };
ENDRING.prpris = k => { const n = klem(Math.round(+k.value || 1), 1, 5000); k.value = n; endrePremie(premieId(k), p => { p.pris = n; }); };

/* ---------------- Dager og netter ---------------- */
VOKSENVIS.netter = () => {
  const h = levende(data().hendelser).filter(x => gyldigIso(x.dato)).sort((a, b) => a.dato < b.dato ? -1 : 1), m = valg("merke"), s = valg("steder"), k = STED.kilde(), o = valg("ordning");
  const status = s.kilde === "av" ? "Dagene vises ikke." : !k ? "Fant ingen dager ennå. Legg dem inn under, eller i Livsplanleggeren." : { livsplan: "Dagene hentes fra Livsplanleggeren på denne enheten.", kopi: "Dagene kommer fra Livsplanleggeren på en annen enhet.", egen: "Dagene kommer fra det du har lagt inn under." }[k.fra];
  const visEgen = s.kilde === "egen" || (s.kilde === "auto" && (!k || k.fra === "egen"));
  const start = pluss(iDag(), -((iDag().getDay() + 6) % 7));
  return `${kortV("Å glede seg til", `${h.map(x => `<div class="vrad2 hd" data-hend="${esc(x.id)}"><button type="button" class="pk-i" data-a="hdikon" style="--c:#fff3bf" aria-label="Bytt bilde">${IKON.svg(x.ikon)}</button><input class="felt" data-c="hdtekst" value="${esc(x.tekst)}" maxlength="30" aria-label="Hva"><input type="date" class="felt" data-c="hddato" value="${x.dato}" aria-label="Dato">${hakeboks("hdaar", x.aarlig, "Hvert år")}<button type="button" class="rund" data-a="hdslett" aria-label="Fjern">${strek("soppel", 22)}</button></div>`).join("")}
      <div class="vchips">${[["bursdag", "Bursdag", 1], ["ferie", "Ferie", 0], ["besteforeldre", "Besøk hos besteforeldre", 0], ["tur", "Tur", 0], ["venn", "Bursdagsselskap", 0], ["stjerne", "Noe annet", 0]].map(([i, t, a]) => `<button type="button" data-a="hdny" data-ikon="${i}" data-aar="${a}" data-tekst="${t}">${strek("pluss", 18)} ${t}</button>`).join("")}</div>`, "Barnet ser hvor mange netter det er igjen.")}
    ${kortV("Merkedager", `<div class="hbrad">${MERKEDAGER.map(x => hakeboks("merke", m[x.id], x.tekst, `data-id="${x.id}"`)).join("")}${hakeboks("merke", m.bytte, "Netter til neste gang barnet bytter sted", 'data-id="bytte"')}</div>`)}
    ${kortV("Hvor barnet er", `<div class="ukerad to"><label>Vis dagene${velger("stedkilde", [["auto", "Automatisk"], ["egen", "Bare det jeg legger inn her"], ["av", "Ikke vis"]], s.kilde)}</label></div><p class="vstatus">${status}</p>
      <div class="ukerad to"><label>Dagene her heter<input class="felt" data-c="stedher" value="${esc(s.her)}" maxlength="24" placeholder="Her"></label><label>De andre dagene heter<input class="felt" data-c="stedder" value="${esc(s.der)}" maxlength="24" placeholder="Et annet sted"></label></div>
      <div class="vchips">${[["Her", "Et annet sted"], ["Hos pappa", "Hos mamma"], ["Hos mamma", "Hos pappa"], ["Her", "Hos mamma"], ["Her", "Hos pappa"], ["Hjemme", "Hjemme nummer to"]].map(([a, b]) => `<button type="button" data-a="stednavn" data-her="${a}" data-der="${b}">${a} / ${b}</button>`).join("")}</div>`, "Barnet ser to like fine farger og navnene du velger. Bruk ord som er gode begge steder. Bare dagene brukes, aldri avtaler eller annet fra Livsplanleggeren.")}
    ${visEgen ? kortV("Legg inn dagene selv", `<div class="ukerad to"><label>Fast ordning${velger("ordtype", [["ingen", "Ingen"], ["annenhver", "Annenhver uke"], ["ukedager", "Faste ukedager"]], o.type)}</label>${o.type === "annenhver" ? `<label>Første dag i en uke her<input type="date" class="felt" data-c="ordstart" value="${gyldigIso(o.start) ? o.start : ""}"></label>` : ""}</div>
      ${o.type !== "ingen" ? `<div class="hbrad">${["Man", "Tir", "Ons", "Tor", "Fre", "Lør", "Søn"].map((d, i) => hakeboks("orddag", (o.ukedager || [])[i], d, `data-n="${i}"`)).join("")}</div>${o.type === "annenhver" ? '<p class="vf">Velg dager hvis det bare gjelder noen av dem, for eksempel annenhver helg. Ingen valgt betyr hele uken.</p>' : ""}` : ""}
      <h3>Enkeltdager</h3><p class="vf">Trykk på en dag for å bytte sted.</p><div class="kal-rute liten">${Array.from({ length: 42 }, (_, i) => { const d = pluss(start, i), p = STED.paa(d), egenM = erObj(data().dager[iso(d)]) && !data().dager[iso(d)].slettet; return `<button type="button" class="kd ${d < iDag() ? "forbi" : ""} ${p === null ? "" : p ? "her" : "der"} ${egenM ? "valgt" : ""}" data-a="orddagvalg" data-dato="${iso(d)}" aria-label="${datoTekst(d)}: ${p === null ? "ikke valgt" : esc(STED.navn(p))}"><span>${d.getDate()}</span>${p === null ? "" : `<i>${husSvg(p)}</i>`}</button>`; }).join("")}</div>
      <button type="button" class="pille" data-a="ordtom">Fjern enkeltdagene</button>`) : ""}`;
};
const hendId = k => k.closest("[data-hend]").dataset.hend;
const endreHend = (id, f) => { const x = data().hendelser[id]; if (!erObj(x)) return; const ny = { tekst: String(x.tekst || ""), ikon: x.ikon, dato: x.dato, aarlig: !!x.aarlig }; f(ny); endre(d => { d.hendelser[id] = merk(ny); }); };
HANDLING.hdny = k => { const id = "h" + nyId(), t = k.dataset.tekst === "Noe annet" ? "Noe gøy" : k.dataset.tekst; endre(d => { d.hendelser[id] = merk({ tekst: t, ikon: k.dataset.ikon, dato: iso(pluss(iDag(), 7)), aarlig: k.dataset.aar === "1" }); }); nyTegn(); const f = document.querySelector(`[data-hend="${id}"] input[type=date]`); if (f) f.focus(); melding("Velg riktig dato."); };
HANDLING.hdikon = k => { const id = hendId(k); velgIkon(i => { endreHend(id, x => { x.ikon = i; }); nyTegn(); }); };
HANDLING.hdslett = k => { const id = hendId(k), x = { ...data().hendelser[id] }; endre(d => { d.hendelser[id] = merk({ slettet: true }); }); nyTegn(); melding("Fjernet.", "Angre", () => { endre(d => { d.hendelser[id] = merk(x); }); tegn(); }); };
ENDRING.hdtekst = k => { const t = k.value.trim(); if (t) endreHend(hendId(k), x => { x.tekst = t; }); else k.value = data().hendelser[hendId(k)].tekst; };
ENDRING.hddato = k => { if (gyldigIso(k.value)) { endreHend(hendId(k), x => { x.dato = k.value; }); if (k.value < iso(iDag()) && !data().hendelser[hendId(k)].aarlig) melding("Den datoen er forbi, så den vises ikke for barnet."); } };
ENDRING.hdaar = k => endreHend(hendId(k), x => { x.aarlig = k.checked; });
ENDRING.merke = k => settValg("merke", { [k.dataset.id]: k.checked });
ENDRING.stedkilde = k => { settValg("steder", { kilde: k.value }); STED.nullstill(); STED.kopier(); nyTegn(); };
ENDRING.stedher = k => settValg("steder", { her: k.value.trim() });
ENDRING.stedder = k => settValg("steder", { der: k.value.trim() });
HANDLING.stednavn = k => { settValg("steder", { her: k.dataset.her, der: k.dataset.der }); nyTegn(); };
ENDRING.ordtype = k => { settValg("ordning", { type: k.value, ...(k.value === "annenhver" && !gyldigIso(valg("ordning").start) ? { start: iso(pluss(iDag(), -((iDag().getDay() + 6) % 7))) } : {}) }); STED.nullstill(); nyTegn(); };
ENDRING.ordstart = k => { if (gyldigIso(k.value)) { settValg("ordning", { start: k.value }); STED.nullstill(); nyTegn(); } };
ENDRING.orddag = k => { const u = Array.from({ length: 7 }, (_, i) => !!(valg("ordning").ukedager || [])[i]); u[+k.dataset.n] = k.checked; settValg("ordning", { ukedager: u }); STED.nullstill(); nyTegn(); };
HANDLING.orddagvalg = k => { const d = k.dataset.dato, naa = STED.paa(fraIso(d)); endre(x => { x.dager[d] = merk({ barn: naa === null ? true : !naa }); }); STED.nullstill(); nyTegn(); };
HANDLING.ordtom = () => { endre(x => { for (const k of Object.keys(x.dager)) if (erObj(x.dager[k])) x.dager[k] = merk({ slettet: true }); }); STED.nullstill(); nyTegn(); };

/* ---------------- Mynter ---------------- */
function kjopNavn(ting) {
  const [a, b] = String(ting).split(/:(.*)/s);
  if (a === "figur") { const [k, id] = b.split(/-(.*)/s), K = FIGUR.KATEGORIER.find(x => x.id === k), t = K && K.ting.find(x => x.id === id); return t ? `${t.navn} (${K.navn.toLowerCase()})` : ting; }
  if (a === "rom") return TING.finnes(b) ? TING.finn(b).navn + " (rommet)" : ting;
  if (a === "romvalg") return TING.finnRom(b).navn + " (rom)";
  if (a === "premie") { const p = data().premier[b]; return "Premie" + (erObj(p) && p.tekst ? ": " + p.tekst : ""); }
  if (a === "voksen") return "Tatt ut av en voksen" + (b ? ": " + b : "");
  return ting;
}
VOKSENVIS.mynter = () => {
  const m = valg("mynter"), kj = SKATT.kjop().slice(0, 25);
  return `${kortV("Mynter fra Min dag", `<div class="ukerad to"><label>Høyst per dag${velger("grense", [0, 5, 10, 15, 20, 30, 50].map(n => [n, n ? n + " mynter" : "Ingen mynter"]), m.grense)}</label><label>Ekstra når alt er gjort${velger("bonus", [0, 1, 2, 3, 5, 10].map(n => [n, n ? n + " mynter" : "Ingen"]), m.bonus)}</label></div>`, `Gitt i dag: ${gittIDag()} av ${m.grense}. Lærespillene gir mynter etter sine egne regler.`)}
    ${kortV("Gi eller ta mynter", `<div class="vskjema"><label>Antall<input class="felt" type="number" inputmode="numeric" id="gi-n" min="1" max="500" value="5"></label><label class="bredt">Beskjed til barnet<input class="felt" id="gi-t" maxlength="100" placeholder="For at du hjalp til så fint"></label></div><div class="rad venstre"><button type="button" class="knapp gronn" data-a="gimynter">Gi mynter</button><button type="button" class="knapp hvit" data-a="tamynter">Ta ut mynter</button></div>`, `Barnet har ${SKATT.saldo()} mynter. Beskjeden vises og leses høyt neste gang barnet er her. Mynter som er tjent, bør helst få være i fred: «Ta ut» passer best når dere har brukt dem på noe sammen.`)}
    ${kortV("Kjøp", kj.length ? kj.map(k => `<div class="vrad2"><div><b class="${k.angret ? "strok" : ""}">${esc(kjopNavn(k.ting))}</b><small>${kortDato(k.t)}, ${+k.pris || 0} mynter${k.angret ? ", angret" : ""}</small></div>${k.angret || String(k.ting).startsWith("premie:") ? "" : `<div class="vknapper"><button type="button" class="pille" data-a="kjopangre" data-id="${esc(k.id)}">Angre</button></div>`}</div>`).join("") : `<p class="vf">Ingenting er kjøpt ennå.</p>`, "Angrer du et kjøp, får barnet myntene tilbake og tingen går tilbake til butikken. Premier styres fra Oversikt.")}`;
};
ENDRING.grense = k => { settValg("mynter", { grense: +k.value }); nyTegn(); };
ENDRING.bonus = k => settValg("mynter", { bonus: +k.value });
HANDLING.gimynter = () => { const n = klem(Math.round(+$("gi-n").value || 0), 0, 500), t = $("gi-t").value.trim(); if (!n) { melding("Skriv hvor mange."); return; } SKATT.gi(n, "voksen", nyId()); siTil("gi", t, n); melding(`Barnet fikk ${n} mynter.`); nyTegn(); };
HANDLING.tamynter = () => { const n = Math.min(SKATT.saldo(), klem(Math.round(+$("gi-n").value || 0), 0, 500)), t = $("gi-t").value.trim(); if (!n) { melding("Det er ingen mynter å ta ut."); return; } sporVoksen(`Ta ut ${n} mynter?`, "Barnet får se beskjeden.", "Ta ut", () => { SKATT.bruk(n, "voksen:" + t.slice(0, 60)); siTil("ta", t, n); nyTegn(); }, true); };
HANDLING.kjopangre = k => { SKATT.angre(k.dataset.id); melding("Kjøpet er angret."); nyTegn(); };

/* ---------------- Oppsett ---------------- */
const SYNKTEKST = { av: ["Ikke slått på", "Siden er åpnet et sted uten synk."], henter: ["Kobler til …", ""], ute: ["Ikke logget inn", "Alt ligger bare på denne enheten."], ok: ["På", "Alt lagres i databasen og følger med til de andre enhetene som er logget inn."], feil: ["Får ikke kontakt akkurat nå", "Alt er lagret på enheten, og siden prøver igjen av seg selv."] };
const synkHtml = () => { const s = SYNKTEKST[SYNK.status()] || SYNKTEKST.av, inne = SYNK.status() === "ok" || (SYNK.status() === "feil" && SYNK.navn()); return `<p class="vstatus ${SYNK.status()}"><b>${s[0]}${SYNK.status() === "ok" && SYNK.navn() ? ` (${esc(SYNK.navn())})` : ""}</b><br>${s[1]}</p>${inne ? "" : SYNK.status() === "ute" ? `<a class="knapp gronn" href="${esc(SYNK.innlogging())}">Logg inn</a>` : ""}`; };
// Én profil per barn lages på kontosiden. Er det barnets profil som er i bruk, må den voksne bytte til sin egen først.
function profilKort() {
  const k = window.KONTO ? KONTO.hvem() : {}, fam = k.profil || (k.kontoer || []).some(x => x.familie);
  return kortV("Profiler", `<div class="rad venstre">${k.profil ? `<button type="button" class="pille" data-a="hvem">Bytt profil</button>` : `<a class="pille" href="/konto/#profiler">${fam ? "Profiler og tilgang" : "Lag profiler"}</a>`}</div>`,
    k.profil ? `Nå brukes profilen til ${esc(k.navn)}. Bytt til din egen for å endre profilene, eller hva hver av dem har tilgang til.` : "Har du flere barn, eller bruker du siden selv også? Lag en profil til hver, så har alle sine egne mynter, stjerner, planer og tegninger. Du bestemmer hva hver profil har tilgang til.");
}
HANDLING.hvem = () => { if (window.KONTO) KONTO.velger(); };
VOKSENVIS.oppsett = () => `${profilKort()}${kortV("Navnet til barnet", `<div class="vskjema"><label class="bredt">Navn<input class="felt" data-c="navn" value="${esc(navnet())}" maxlength="20" autocomplete="off"></label></div>`)}
    ${kortV("Lyd på denne enheten", `<div class="hbrad">${STEMME.knapp()}${hakeboks("lyd", ENHET.lyd, "Lyder og musikk")}</div>${STEMME.velgknapp("pille")}`, `${"speechSynthesis" in window && STEMME.har("nb") ? "" : "Fant ingen norsk stemme på enheten. "}Når stemmen er av, leser den bare når noen trykker på en høyttaler. Valget gjelder alle sidene på denne enheten. Under «Velg stemme» kan du høre stemmene og se hvordan man får en bedre.`)}
    ${kortV("Samme fremgang på alle enheter", `<div id="synk">${synkHtml()}</div>`, "Logg inn med den samme kontoen, én gang på hver enhet. Da følger mynter, stjerner, planer og premier med, og du kan endre alt fra din egen telefon.")}
    ${kortV("Legg siden på hjemskjermen", `<ol><li>Åpne skuff.no/barn/ i Safari på iPaden.</li><li>Trykk på Del (firkanten med pil opp).</li><li>Velg «Legg til på Hjem-skjerm».</li><li>Åpne siden fra det nye ikonet, og logg inn her inne.</li></ol>`, "Da åpnes siden uten adressefelt, som en app. Appen har sin egen lagring på iPaden, så gjør dette før barnet begynner å samle mynter, eller logg inn begge steder.")}
    ${kortV("Lås iPaden til denne siden", `<ol><li>Innstillinger → Tilgjengelighet → Veiledet tilgang: slå på, og velg en kode.</li><li>Åpne Barnas side.</li><li>Trykk tre ganger på sideknappen (eller Hjem-knappen), og velg «Start».</li><li>For å avslutte: tre trykk igjen, og koden.</li></ol>`, "Veiledet tilgang gjør at barnet ikke kommer ut av appen ved et uhell. Du kan også sette en tidsgrense der.")}
    ${kortV("Sikkerhetskopi", `<div class="rad venstre"><button type="button" class="pille" data-a="kopiut">Last ned kopi</button><label class="pille filknapp">Hent inn kopi<input type="file" id="kopiinn" accept="application/json,.json" data-c="kopiinn"></label></div>`, "Filen har fremgangen fra alle lærespillene. Når du er logget inn, tas det vare på alt i databasen i tillegg.")}
    ${kortV("Nullstill", `<div class="rad venstre"><button type="button" class="pille" data-a="nulldag">Dagens kort</button><button type="button" class="pille" data-a="nullmynt">Mynter, kjøp og medaljer</button><button type="button" class="pille" data-a="nullmin">Planer, premier og dager</button></div>`, "Gjelder også de andre enhetene når du er logget inn. Fremgangen inne i lærespillene røres ikke.")}
    ${kortV("Hva som lagres", `<p class="vf">Navn, planer, premier og fremgang ligger på enheten, og i databasen når du er logget inn. Det barnet velger under «Hvordan har du det?», lagres ikke noe sted. Siden har ingen reklame, ingen sporing og ingen kjøp for ekte penger. Barnet får klistremerker etter faste grenser, aldri ved tilfeldig trekning.</p>`)}`;
document.addEventListener("synk-status", () => { if ($("synk")) $("synk").innerHTML = synkHtml(); });
ENDRING.navn = k => { const n = k.value.trim().slice(0, 20); if (n) SKATT.settProfil({ navn: n }); else k.value = navnet(); };
ENDRING.lyd = k => ENHET.sett("lyd", k.checked);
const KOPINOKLER = ["skuff-skatt-v1", "skuff-stjernereisen-v1", "skuff-skrivebok-v1", "skuff-skrivebok-mine-v1", "skuff-pianobok-v1", "skuff-gitarbok-v1", "skuff-floytebok-v1", "skuff-mindag-v1", "skuff-puslespill-v1", "skuff-flagg-v1", "skuff-matte-v1", "skuff-reven-v1", "skuff-vende-v1", "skuff-is-v1", "skuff-let-v1"];
HANDLING.kopiut = async () => {
  const deler = {};
  for (const k of KOPINOKLER) { try { const o = JSON.parse(localStorage.getItem(k)); if (o) deler[k] = o; } catch (e) {} }
  const fil = new File([JSON.stringify({ type: "barnas-side", v: 1, laget: new Date().toISOString(), deler })], `barnas-side-${iso(new Date())}.json`, { type: "application/json" });
  // Apper på hjemskjermen på iPad kan ikke laste ned filer, men de kan dele dem til Filer.
  if (/iPad|iPhone|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 && navigator.canShare && navigator.canShare({ files: [fil] })) { try { await navigator.share({ files: [fil] }); return; } catch (e) { if (e.name === "AbortError") return; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(fil); a.download = fil.name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000); melding("Kopien er lastet ned.");
};
ENDRING.kopiinn = async k => {
  const f = k.files[0]; k.value = ""; if (!f) return;
  let d = null;
  try { d = JSON.parse(await f.text()); } catch (e) {}
  if (!d || d.type !== "barnas-side" || !erObj(d.deler) || !KOPINOKLER.some(n => erObj(d.deler[n]))) { melding("Dette er ikke en kopi fra Barnas side."); return; }
  sporVoksen("Hente inn kopien?", `Kopien er fra ${gyldigIso(String(d.laget).slice(0, 10)) ? datoTekst(fraIso(d.laget.slice(0, 10))) : "ukjent dato"}. Det som er på enheten nå, byttes ut. Er du logget inn, slås kopien sammen med det som ligger i databasen.`, "Hent inn", () => {
    for (const n of KOPINOKLER) if (erObj(d.deler[n])) { try { localStorage.setItem(n, JSON.stringify(d.deler[n])); } catch (e) {} }
    document.dispatchEvent(new Event("skatt-endret")); melding("Kopien er hentet inn."); nyTegn();
  });
};
HANDLING.nulldag = () => sporVoksen("Nullstille dagens kort?", "Alle kortene i Min dag legges tilbake for i dag. Mynter som er gitt, beholdes.", "Nullstill", () => { const dag = iso(new Date()); endre(d => { const g = d.gjort[dag]; if (erObj(g)) for (const k of Object.keys(g)) if (+g[k] % 2 === 1) g[k]++; }); melding("Kortene er lagt tilbake."); nyTegn(); }, true);
HANDLING.nullmynt = () => sporVoksen("Nullstille mynter, kjøp og medaljer?", "Mynter, figurklær, rommet, klistremerker, medaljer og bestilte premier blir borte. Dette kan ikke angres. Last gjerne ned en kopi først.", "Ja, nullstill", () => {
  try { localStorage.setItem(SKATT.NOKKEL, JSON.stringify({ nullstilt: Date.now(), profil: SKATT.profil(), gitt: {}, flyt: {}, kjop: {}, dager: {} })); } catch (e) {}
  endre(d => { for (const k of ["tall", "apnet", "hele", "ting", "rom", "bestilt", "beskjeder"]) d[k] = merk({}); });
  document.dispatchEvent(new Event("skatt-endret")); melding("Nullstilt."); nyTegn();
}, true);
HANDLING.nullmin = () => sporVoksen("Nullstille planer, premier og dager?", "Egne planer, premier, dager, rommet og fremgangen i Min dag blir borte. Mynter og kjøp beholdes. Dette kan ikke angres.", "Ja, nullstill", () => {
  try { localStorage.setItem(NOKKEL, JSON.stringify({ v: 1, nullstilt: Date.now() })); localStorage.removeItem("skuff-barn-livsplan"); } catch (e) {}
  STED.nullstill(); planValgt = ""; melding("Nullstilt."); nyTegn();
}, true);
