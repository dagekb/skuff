// Kontosiden: innlogging, «Meg», og for admin brukerne, loggen og innstillingene.
// Alt som vises, settes med textContent, for navn og tekster er skrevet av andre.
(() => {
  "use strict";
  const { el, knapp, kall, NAVN, API } = KONTO, $ = id => document.getElementById(id), felt = $("innhold"), KN = "kn";
  const BARN = ["spill", "barn", "skolen", "skriveboka", "tegnebrettet", "pianoboka", "gitarboka", "floyteboka", "bokstaver"], FAMILIE = [...BARN, "tilbud", "livsplanleggeren", "matplan", "huset", "slektstre"];
  const STATUS = { ny: "Ikke spurt", venter: "Venter", aktiv: "Har tilgang", sperret: "Stengt ute" };
  const TYPER = { side: "Besøk", trykk: "Knappetrykk", resultat: "Resultater", lagret: "Lagring", inn: "Innlogging", ut: "Utlogging", avvist: "Feil passord", konto: "Kontoendringer", tilgang: "Spørsmål om tilgang", admin: "Admin", feil: "Feil på sidene" };
  let meg = null, brukerne = null, fane = "", nr = 0; const filter = { bruker: "", type: "", dag: "", sok: "" };

  /* ---------- hjelpere ---------- */
  const lag = (tagg, klasse, ...barn) => { const e = el(tagg, klasse); e.append(...barn.filter(b => b != null)); return e; };
  const dato = t => new Date(t * 1000), kl = t => dato(t).toLocaleTimeString("nb-NO", { hour: "2-digit", minute: "2-digit" }), dagen = t => dato(t).toDateString();
  const dagnavn = t => dagen(t) === new Date().toDateString() ? "I dag" : dagen(t) === new Date(Date.now() - 864e5).toDateString() ? "I går" : dato(t).toLocaleDateString("nb-NO", { weekday: "long", day: "numeric", month: "long", ...(dato(t).getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) });
  const naar = t => { if (!t) return "aldri"; const m = Math.round((Date.now() / 1000 - t) / 60); return m < 2 ? "nå" : m < 60 ? `for ${m} minutter siden` : `${dagnavn(t).toLowerCase()} kl. ${kl(t)}`; };
  const tid = s => s < 60 ? s + " s" : s < 3600 ? Math.round(s / 60) + " min" : Math.floor(s / 3600) + " t " + Math.round(s % 3600 / 60) + " min";
  const sted = s => { if (s === "/") return "Forsiden"; if (!s) return ""; const d = s.replace(/index\.html$/, "").split("/").filter(Boolean); if (d[0] === "spill" && d[1] === "18-pluss") d.splice(0, 2, "voksenspill"); const f = d.shift(); return [f === "konto" ? "Konto" : NAVN[f] || f, ...d.map(x => x.replace(/-/g, " "))].join(": "); };
  const steder = o => o.includes("alt") ? "alt" : o.length ? o.map(x => NAVN[x] || x).join(", ") : "ingenting";
  let meldUr = 0; function meld(t, feil) { const m = $("melding"); m.textContent = t; m.className = "melding" + (feil ? " feil" : ""); m.hidden = false; clearTimeout(meldUr); if (!feil) meldUr = setTimeout(() => { m.hidden = true; }, 6000); m.scrollIntoView({ block: "nearest" }); }
  async function gjor(k, f) { if (k) k.disabled = true; $("melding").hidden = true; try { return await f(); } catch (e) { meld(e.message, true); } finally { if (k) k.disabled = false; } }
  const innfelt = (tekst, e) => { const l = lag("label", "felt", tekst, e); return l; };
  const inn = (type, navn, mer = {}) => Object.assign(el("input"), { type, name: navn, ...mer });
  function valg(par, v) { const s = el("select"); for (const [k, t] of par) { const o = el("option", "", t); o.value = k; s.append(o); } s.value = v; return s; }

  /* ---------- loggen, brukt av «Logg» og «Meg» ---------- */
  function beskriv(r) {
    const s = sted(r.side);
    if (r.type === "side") return [r.tekst.startsWith("Stoppet") || r.tekst.startsWith("Kom ikke") ? `${r.tekst} (${s})` : "Åpnet " + s, [r.sek ? "var der i " + tid(r.sek) : "", r.tekst.startsWith("Gjest") ? r.tekst : ""]];
    if (r.type === "trykk") return [`Trykket «${r.tekst}»`, [s]]; if (r.type === "lagret") return ["Lagret " + r.tekst, [s]]; if (r.type === "feil") return ["Feil på siden: " + r.tekst, [s]]; if (r.type === "avvist") return ["Fikk ikke logget inn: " + r.tekst.toLowerCase(), []]; return [r.tekst, [r.side ? s : ""]];
  }
  function loggliste(rader, medNavn, ul = el("ul", "logg")) {
    for (const r of rader) {
      if (ul.dataset.dag !== dagen(r.tid)) { ul.dataset.dag = dagen(r.tid); ul.append(el("li", "dag", dagnavn(r.tid))); }
      const [hva, mer] = beskriv(r), d = el("div"), p = el("p", "", (medNavn ? r.navn + ": " : "") + hva), sm = [...mer, medNavn ? r.enhetsnavn : ""].filter(Boolean).join(" · "); d.append(p); if (sm) d.append(el("small", "", sm));
      if (r.data) { const t = Object.entries(r.data).filter(([k, v]) => k !== "spill" && v != null && v !== "").map(([k, v]) => k[0].toUpperCase() + k.slice(1) + ": " + (Array.isArray(v) ? v.join(", ") : typeof v === "object" ? JSON.stringify(v) : v)); if (t.length) d.append(lag("details", "", el("summary", "", "Detaljer"), ...t.map(x => el("p", "", x)))); }
      ul.append(lag("li", "t-" + r.type, el("time", "", kl(r.tid)), d));
    } return ul;
  }

  /* ---------- Meg ---------- */
  function visMeg() {
    const ut = []; const status = el("div", "kort");
    if (meg.admin) status.append(el("p", "", "Du er admin og har tilgang til alt."));
    else if (meg.eier) { const k = knapp("Send meg lenken", KN + " hoved", () => gjor(k, async () => { await kall("eier", {}); meld("Lenken er sendt. Åpne e-posten på denne enheten, og velg et passord."); })); status.append(el("p", "", `Du står som eier av skuff.no. For å bli admin må du bekrefte at ${meg.epost} er din: vi sender en lenke dit, og du velger et passord. Ser du den ikke, så sjekk søppelposten.`), k); }
    else if (meg.status === "aktiv") { status.append(el("p", "", "Du har tilgang til " + (meg.omraader.length ? "disse sidene:" : "ingenting ennå. Eieren kan gi deg mer."))); const s = el("div", "steder"); for (const o of meg.omraader.includes("alt") ? ["spill", "barn", "skolen", "livsplanleggeren"] : meg.omraader) { const a = el("a", KN, NAVN[o] || o); a.href = o === "voksenspill" ? "/spill/18-pluss/" : `/${o}/`; s.append(a); } if (meg.omraader.includes("alt")) { const a = el("a", KN, "Alle sidene"); a.href = "/"; s.append(a); } status.append(s); }
    else if (meg.status === "sperret") status.append(el("p", "", "Kontoen er stengt ute av skuff.no. Snakk med eieren hvis det er feil."));
    else { const k = knapp("Be om tilgang", KN + " hoved", () => gjor(k, async () => { await kall("be", {}); await hentMeg(); })); status.append(el("p", "", meg.status === "venter" ? "Eieren har fått beskjed, og må slippe deg inn. Spillene dine lagres på kontoen så lenge." : "Eieren må slippe deg inn på skuff.no.")); if (meg.status === "ny") status.append(k); }
    ut.push(status);
    const a = el("a", KN, "Navn, e-post og passord"), lu = knapp("Logg ut", KN, () => gjor(lu, async () => { if (await KONTO.loggUt()) location.reload(); })); a.href = API.replace("brukerkonto.php", "konto/"); ut.push(lag("div", "rad", a, lu));
    const res = meg.resultater; ut.push(el("h2", "", "Resultatene dine"), res.length ? lag("div", "kort", loggliste(res.slice(0, 30))) : el("p", "dempet", "Ingen ennå. Når du fullfører et spill, kommer det her."));
    if (meg.lagret.length) { const N = { spill: "Spill og innstillinger", barn: "Lærespillene", livsplan: "Livsplanleggeren", penger: "Pengeplanleggeren" }; ut.push(el("h2", "", "Lagret på kontoen"), lag("div", "kort", lag("ul", "liste", ...meg.lagret.map(l => lag("li", "", el("span", "", N[l.app] || l.app), el("small", "", naar(l.endret))))))); }
    ut.push(el("h2", "", "Enhetene dine"), lag("div", "kort", meg.enheter.length ? lag("ul", "liste", ...meg.enheter.map(e => lag("li", "", el("span", "", e.navn), el("small", "", "sist brukt " + naar(e.sist))))) : el("p", "dempet", "Ingen ennå.")));
    ut.push(el("h2", "", "Loggen din"), el("p", "dempet", "Dette er det som er logget om deg, og eieren kan se det. Det du skriver, logges ikke."), lag("div", "kort", loggliste(meg.logg))); felt.replaceChildren(...ut);
  }

  /* ---------- Brukere ---------- */
  function omraadevelger(valgte) {
    const f = el("fieldset"), alle = Object.keys(NAVN), kryss = {}, rute = el("div", "kryss"), alt = inn("checkbox", "alt"); alt.checked = valgte.includes("alt"); const l = lag("label", "bryter", alt, "Alt, også nye sider");
    for (const o of alle) { const c = kryss[o] = inn("checkbox", o); c.checked = valgte.includes(o); rute.append(lag("label", "", c, NAVN[o])); }
    const vis = () => { rute.hidden = alt.checked; }, sett = liste => { alt.checked = false; for (const o of alle) kryss[o].checked = liste.includes(o); vis(); }; alt.onchange = vis; vis();
    f.append(el("legend", "", "Tilgang til"), lag("div", "rad", knapp("Barn", KN, () => sett(BARN)), knapp("Familie", KN, () => sett(FAMILIE)), knapp("Ingen", KN, () => sett([])), l), rute); return { f, hent: () => alt.checked ? ["alt"] : alle.filter(o => kryss[o].checked) };
  }
  function brukerkort(b, aapen) {
    const d = el("details", "bruker"), s = el("summary"), inni = el("div"); d.open = aapen; d.dataset.id = b.id; s.append(el("b", "", b.navn), el("span", "brikke " + (b.admin ? "aktiv" : b.status), b.admin ? "Admin" : STATUS[b.status] || b.status), el("small", "", b.epost + " · " + (b.sett ? "sist inne " + naar(b.sett) : "har ikke vært inne") + (b.besok ? ` · ${b.besok} besøk og ${tid(b.sek)} siste uke` : ""))); d.append(s, inni);
    const visLogg = knapp("Se loggen", KN, () => { Object.assign(filter, { bruker: String(b.id), type: "", dag: "", sok: "" }); location.hash = "logg"; }); if (b.admin) { inni.append(lag("div", "rad", visLogg)); return d; }
    const v = omraadevelger(b.status === "aktiv" || b.omraader.length ? b.omraader : BARN), lagre = (status, tekst) => async k => gjor(k, async () => { const o = v.hent(); if (status === "aktiv" && !o.length) throw Error("Kryss av for minst én side, eller steng brukeren ute."); await kall("bruker", { id: b.id, status, omraader: o }); await visBrukere(); meld(tekst); }), kn = (t, klasse, f) => { const k = knapp(t, klasse, () => f(k)); return k; };
    const rad = lag("div", "rad", kn(b.status === "aktiv" ? "Lagre" : "Slipp inn", KN + " hoved", lagre("aktiv", `${b.navn} har fått tilgangen.`)), b.status === "sperret" ? null : kn("Steng ute", KN, lagre("sperret", `${b.navn} er stengt ute.`)), visLogg);
    const epost = b.epost.includes("@"), pf = el("div"); rad.append(kn("Nytt passord", KN, async k => { if (epost) { await gjor(k, async () => { await kall("nyttpassord", { id: b.id }); meld(`Vi har sendt en lenke til ${b.epost}.`); }); return; } if (pf.firstChild) return pf.replaceChildren(); const p = inn("text", "passord", { minLength: 8, required: true, autocomplete: "off", autocapitalize: "none" }), f = lag("form", "", lag("div", "felter", innfelt("Nytt passord, minst 8 tegn", p)), lag("div", "rad", el("button", KN + " hoved", "Bytt passord"))); f.style.marginTop = "14px"; f.onsubmit = e => { e.preventDefault(); gjor(f.querySelector("button"), async () => { await kall("nyttpassord", { id: b.id, passord: p.value }); pf.replaceChildren(); meld(`Passordet til ${b.navn} er byttet.`); }); }; pf.append(f); p.focus(); }));
    inni.append(v.f, rad, pf); return d;
  }
  function nyBruker() {
    const d = el("details", "bruker"), f = el("form"), navn = inn("text", "fornavn", { required: true, maxLength: 60, autocomplete: "off" }), log = inn("text", "innlogging", { required: true, maxLength: 190, autocomplete: "off", autocapitalize: "none", spellcheck: false }), pass = inn("text", "passord", { required: true, minLength: 8, autocomplete: "off", autocapitalize: "none" }), v = omraadevelger(BARN), k = el("button", KN + " hoved", "Lag bruker");
    f.append(el("p", "dempet", "For barn og andre uten e-post. De logger inn med brukernavnet og passordet du velger her."), lag("div", "felter", innfelt("Navn", navn), innfelt("Brukernavn", log), innfelt("Passord, minst 8 tegn", pass)), v.f, k); f.style.paddingTop = "14px";
    f.onsubmit = e => { e.preventDefault(); gjor(k, async () => { const n = navn.value.trim(); await kall("lagbruker", { fornavn: n, innlogging: log.value.trim().toLowerCase(), passord: pass.value, omraader: v.hent() }); await visBrukere(); meld(`${n} kan logge inn nå.`); }); }; d.append(lag("summary", "", el("b", "", "Lag en bruker")), lag("div", "", f)); return d;
  }
  async function visBrukere() {
    const min = ++nr, d = await kall("brukere"); if (min !== nr) return; brukerne = d; const vent = d.brukere.filter(b => b.status === "venter"), resten = d.brukere.filter(b => b.status !== "venter").sort((a, b) => b.admin - a.admin || (b.status === "aktiv") - (a.status === "aktiv") || b.sett - a.sett), aapne = new Set([...felt.querySelectorAll("details[open][data-id]")].map(x => +x.dataset.id)), ut = [];
    if (vent.length) ut.push(el("h2", "", "Venter på deg"), ...vent.map(b => brukerkort(b, vent.length === 1 || aapne.has(b.id)))); ut.push(el("h2", "", "Alle brukere"), ...resten.map(b => brukerkort(b, aapne.has(b.id))), nyBruker());
    ut.push(el("p", "dempet", `Uten konto: ${d.gjester.besok} besøk og ${tid(d.gjester.sek)} siste uke. ${d.pin ? "Pinkoden er på, så de som har den, slipper inn uten konto." : "Pinkoden er av, så bare de med konto slipper inn."}`)); felt.replaceChildren(...ut); if (!ut[0].style) return; ut[0].style.marginTop = "0";
  }

  /* ---------- Logg ---------- */
  async function visLogg() {
    const min = ++nr; if (!brukerne) brukerne = await kall("brukere"); if (min !== nr) return;
    const hvem = valg([["", "Alle"], ["0", "Uten konto"], ...brukerne.brukere.map(b => [String(b.id), b.navn])], filter.bruker), hva = valg([["", "Alt"], ...Object.entries(TYPER)], filter.type), dag = inn("date", "dag", { value: filter.dag }), sok = inn("search", "sok", { value: filter.sok, placeholder: "For eksempel sjakk" }), ut = el("div"), csv = el("a", KN, "Last ned som regneark");
    let sist = 0, ul = null, denne = 0; const adr = mer => { const p = new URLSearchParams(); for (const k in filter) if (filter[k]) p.set(k, filter[k]); if (mer) p.set("for", sist); return "&" + p; };
    const mer = knapp("Vis eldre", KN, () => gjor(mer, () => hent(true)));
    async function hent(videre) { const n = ++denne; if (!videre) { sist = 0; csv.href = API + "?gjor=loggfil" + adr(); } const d = await kall("logg" + adr(videre)); if (n !== denne) return; if (!videre) { ul = loggliste(d.logg, true); ut.replaceChildren(d.logg.length ? ul : el("p", "dempet", "Ingenting passer med det du har valgt.")); } else loggliste(d.logg, true, ul); if (d.logg.length) sist = d.logg[d.logg.length - 1].id; mer.hidden = !d.mer; }
    let ur = 0; const nytt = () => { Object.assign(filter, { bruker: hvem.value, type: hva.value, dag: dag.value, sok: sok.value.trim() }); gjor(null, () => hent()); }; hvem.onchange = hva.onchange = dag.onchange = nytt; sok.oninput = () => { clearTimeout(ur); ur = setTimeout(nytt, 350); };
    felt.replaceChildren(lag("div", "filter", innfelt("Hvem", hvem), innfelt("Hva", hva), innfelt("Dag", dag), innfelt("Søk", sok)), lag("div", "rad", csv), ut, mer); mer.hidden = true; mer.style.marginTop = "16px"; await hent();
  }

  /* ---------- Innstillinger ---------- */
  async function visInnst() {
    const min = ++nr, d = await kall("brukere"); if (min !== nr) return; brukerne = d; const pin = inn("checkbox", "pin", { checked: d.pin }), med = d.brukere.filter(b => b.status === "aktiv" && !b.admin).length;
    pin.onchange = () => gjor(pin, async () => { if (!pin.checked && !confirm(`Slå av pinkoden? Da slipper bare de med konto inn. ${med === 1 ? "Én bruker" : med + " brukere"} har tilgang i tillegg til deg.`)) { pin.checked = true; return; } const v = pin.checked; try { await kall("innstilling", { pin: v }); } catch (e) { pin.checked = !v; throw e; } meld(v ? "Pinkoden er på." : "Pinkoden er av. Alle må logge inn."); });
    const behold = valg([["0", "For alltid"], ["1095", "I tre år"], ["365", "I ett år"], ["90", "I tre måneder"]], String(d.behold)); behold.onchange = () => gjor(behold, async () => { await kall("innstilling", { behold: +behold.value }); meld("Lagret."); });
    felt.replaceChildren(lag("div", "kort", lag("label", "bryter", pin, "Pinkoden slipper inn uten konto"), el("p", "dempet", "Så lenge den er på, kommer alle som kan koden, inn på alt, uansett hva du har krysset av på brukerne. Gi familien brukere først, og slå den av etterpå.")), lag("div", "kort", innfelt("Behold loggen", behold), el("p", "dempet", `Loggen har ${d.antall.toLocaleString("nb-NO")} linjer nå. Velger du en grense, slettes det eldste for godt.`)));
    felt.querySelector("label.felt").style.marginBottom = "10px";
  }

  /* ---------- fanene ---------- */
  const FANER = { brukere: visBrukere, logg: visLogg, innstillinger: visInnst, meg: visMeg };
  async function visFane() {
    if (!meg) return; fane = meg.admin ? (FANER[location.hash.slice(1)] ? location.hash.slice(1) : "brukere") : "meg"; $("tittel").textContent = fane === "meg" ? `Hei, ${meg.navn}!` : { brukere: "Brukere", logg: "Logg", innstillinger: "Innstillinger" }[fane]; $("faner").hidden = !meg.admin; $("melding").hidden = true;
    for (const a of $("faner").children) a.hash === "#" + fane ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); if (fane === "meg") nr++; else felt.replaceChildren(el("p", "dempet", "Henter …")); await gjor(null, FANER[fane]);
  }
  async function hentMeg() { meg = await kall("min"); KONTO.husk({ ...meg, pin: KONTO.hvem().pin }); await visFane(); }
  function visInn() { $("tittel").textContent = "Logg inn"; const s = el("div"); s.id = "logginn"; felt.replaceChildren(s); KONTO.skjema(s, () => location.reload()); }
  addEventListener("hashchange", visFane);
  hentMeg().catch(e => { if (/ikke logget inn/.test(e.message)) return visInn(); felt.replaceChildren(el("p", "", e.message), knapp("Prøv igjen", KN, () => location.reload())); });
})();
