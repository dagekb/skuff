// Kontosiden: innlogging, «Meg», profilene til den voksne, og for admin brukerne og innstillingene.
// Alt som vises, settes med textContent, for navn og tekster er skrevet av andre.
(() => {
  "use strict";
  const { el, knapp, kall, NAVN, API, AAPNE, BARNA, FIGURER, hode } = KONTO, LUKKEDE = Object.keys(NAVN).filter(o => !AAPNE.includes(o)) /* de åpne trenger man ikke tilgang til */, $ = id => document.getElementById(id), felt = $("innhold"), KN = "kn";
  const BARN = BARNA, FAMILIE = [...BARN, "tilbud", "kino", "livsplanleggeren", "matplan", "huset", "slektstre"];
  const STATUS = { ny: "Barnas sider", venter: "Venter", aktiv: "Har tilgang", sperret: "Stengt ute" };
  let meg = null, fane = "", nr = 0, skjult = [];
  const under18 = d => { if (!d) return false; const [a, m, dag] = d.split("-").map(Number), n = new Date(), i = new Date(a + 18, m - 1, dag); return i > n; }, fodtdato = d => new Date(d + "T12:00").toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" });

  /* ---------- hjelpere ---------- */
  const lag = (tagg, klasse, ...barn) => { const e = el(tagg, klasse); e.append(...barn.filter(b => b != null)); return e; };
  const dato = t => new Date(t * 1000), kl = t => dato(t).toLocaleTimeString("nb-NO", { hour: "2-digit", minute: "2-digit" }), dagen = t => dato(t).toDateString();
  const dagnavn = t => dagen(t) === new Date().toDateString() ? "I dag" : dagen(t) === new Date(Date.now() - 864e5).toDateString() ? "I går" : dato(t).toLocaleDateString("nb-NO", { weekday: "long", day: "numeric", month: "long", ...(dato(t).getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) });
  const naar = t => { if (!t) return "aldri"; const m = Math.round((Date.now() / 1000 - t) / 60); return m < 2 ? "nå" : m < 60 ? `for ${m} minutter siden` : `${dagnavn(t).toLowerCase()} kl. ${kl(t)}`; };
  let meldUr = 0; function meld(t, feil) { const m = $("melding"); m.textContent = t; m.className = "melding" + (feil ? " feil" : ""); m.hidden = false; clearTimeout(meldUr); if (!feil) meldUr = setTimeout(() => { m.hidden = true; }, 6000); m.scrollIntoView({ block: "nearest" }); }
  async function gjor(k, f) { if (k) k.disabled = true; $("melding").hidden = true; try { return await f(); } catch (e) { meld(e.message, true); } finally { if (k) k.disabled = false; } }
  const innfelt = (tekst, e) => { const l = lag("label", "felt", tekst, e); return l; };
  const inn = (type, navn, mer = {}) => Object.assign(el("input"), { type, name: navn, ...mer });

  function resultatliste(rader) {
    const ul = el("ul", "logg"); let dag = "";
    for (const r of rader) {
      if (dag !== dagen(r.tid)) { dag = dagen(r.tid); ul.append(el("li", "dag", dagnavn(r.tid))); } const d = lag("div", "", el("p", "", r.tekst)), t = Object.entries(r.data || {}).filter(([k, v]) => k !== "spill" && v != null && v !== "").map(([k, v]) => k[0].toUpperCase() + k.slice(1) + ": " + (Array.isArray(v) ? v.join(", ") : typeof v === "object" ? JSON.stringify(v) : v));
      if (t.length) d.append(lag("details", "", el("summary", "", "Detaljer"), ...t.map(x => el("p", "", x)))); ul.append(lag("li", "", el("time", "", kl(r.tid)), d));
    } return ul;
  }

  /* ---------- Meg ---------- */
  function visMeg() {
    const ut = []; const status = el("div", "kort");
    if (meg.admin) status.append(el("p", "", "Du er admin og har tilgang til alt."));
    else if (meg.eier) { const k = knapp("Send meg lenken", KN + " hoved", () => gjor(k, async () => { await kall("eier", {}); meld("Lenken er sendt. Åpne e-posten på denne enheten, og velg et passord."); })); status.append(el("p", "", `Du står som eier av skuff.no. For å bli admin må du bekrefte at ${meg.epost} er din: vi sender en lenke dit, og du velger et passord. Ser du den ikke, så sjekk søppelposten.`), k); }
    else if (meg.status === "aktiv") { status.append(el("p", "", meg.profil ? `Dette er en profil på kontoen til ${meg.eies}. Du har tilgang til disse sidene:` : "Du har tilgang til disse sidene:")); const s = el("div", "steder"); for (const o of (meg.omraader.includes("alt") ? ["spill", "barn", "skolen", "livsplanleggeren"] : [...new Set([...meg.omraader, ...AAPNE])]).filter(o => !meg.av.includes(o) && (AAPNE.includes(o) || !meg.skjult.includes(o)))) { const a = el("a", KN, NAVN[o] || o); a.href = o === "voksenspill" ? "/spill/18-pluss/" : `/${o}/`; s.append(a); } if (meg.omraader.includes("alt")) { const a = el("a", KN, "Alle sidene"); a.href = "/"; s.append(a); } status.append(s);
      if (!meg.profil && !meg.omraader.includes("alt")) { if (meg.bedt) status.append(el("p", "dempet", "Eieren har fått beskjed om at du vil inn på resten av skuff.no også.")); else if (meg.omraader.every(o => BARNA.includes(o))) { const k = knapp("Be om mer", KN, () => gjor(k, async () => { await kall("be", {}); await hentMeg(); meld("Eieren har fått beskjed."); })); status.append(el("p", "dempet", "Resten av skuff.no er familiens egne sider. Vil du inn der, må eieren slippe deg inn."), k); } } }
    else if (meg.status === "sperret") status.append(el("p", "", "Kontoen er stengt ute av skuff.no. Snakk med eieren hvis det er feil."));
    else { const k = knapp("Be om tilgang", KN + " hoved", () => gjor(k, async () => { await kall("be", {}); await hentMeg(); })); status.append(el("p", "", "Skolen er åpen for alle, og det du gjør der, lagres på brukeren din. " + (meg.status === "venter" ? "Eieren har fått beskjed om at du vil inn på resten av skuff.no, og må slippe deg inn." : "Vil du inn på resten av skuff.no, må eieren slippe deg inn.")), lag("div", "steder", Object.assign(el("a", KN, "Gå til Skolen"), { href: "/skolen/" }))); if (meg.status === "ny") status.append(k); }
    if (meg.mangler) { const d = el("div", "kort ko"); d.append(el("p", "", "Legg inn fødselsdatoen din. Noen sider er bare for dem over 18 år." + (meg.admin ? "" : " Du kan ikke endre den selv etterpå.")), KONTO.fodtskjema(async () => { await hentMeg(); meld("Lagret."); })); ut.push(d); }
    ut.push(status);
    const a = el("a", KN, "Navn, e-post og passord"), lu = knapp(meg.profil ? "Bytt profil" : "Bytt konto eller logg ut", KN, () => KONTO.velger()); a.href = API.replace("brukerkonto.php", "konto/"); ut.push(lag("div", "rad", meg.profil ? null : a, lu)); if (meg.fodt && !meg.profil) ut.push(el("p", "dempet fodt", `Født ${fodtdato(meg.fodt)}.` + (meg.admin ? "" : " Er det feil, må eieren rette det.")));
    const res = meg.resultater; ut.push(el("h2", "", "Resultatene dine"), res.length ? lag("div", "kort", resultatliste(res.slice(0, 50))) : el("p", "dempet", "Ingen ennå. Når du fullfører et spill, kommer det her."));
    if (meg.lagret.length) { const N = { spill: "Spill og innstillinger", barn: "Lærespillene", livsplan: "Livsplanleggeren", penger: "Pengeplanleggeren" }; ut.push(el("h2", "", "Lagret på kontoen"), lag("div", "kort", lag("ul", "liste", ...meg.lagret.map(l => lag("li", "", el("span", "", N[l.app] || l.app), el("small", "", naar(l.endret))))))); }
    felt.replaceChildren(...ut);
  }

  /* ---------- Profiler: til den voksne selv og barna ---------- */
  const MND = ["Januar", "Februar", "Mars", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Desember"];
  // Alderen: måned og år, så alderen følger med av seg selv uten at vi trenger hele fødselsdatoen til et barn
  function alderfelt(v) {
    const m = el("select"), a = el("select"), f = el("fieldset", "fodtfelt"), naa = new Date(), vis = el("p", "dempet"), valg = (s, tom, l) => s.append(new Option(tom, ""), ...l.map(([x, t]) => new Option(t, x))); m.name = "maaned"; a.name = "aar"; m.required = a.required = true; m.setAttribute("aria-label", "Måned"); a.setAttribute("aria-label", "År");
    valg(m, "Måned", MND.map((n, i) => [String(i + 1).padStart(2, "0"), n])); valg(a, "År", Array.from({ length: 100 }, (_, i) => [naa.getFullYear() - i, naa.getFullYear() - i])); if (v) [a.value, m.value] = v.split("-");
    const alder = () => { if (!m.value || !a.value) return null; const n = naa.getFullYear() - a.value - (+m.value > naa.getMonth() + 1 || +m.value === naa.getMonth() + 1 && naa.getDate() < new Date(naa.getFullYear(), naa.getMonth() + 1, 0).getDate() ? 1 : 0); return Math.max(0, n); };
    f.append(el("legend", "", "Født"), lag("div", "to", m, a), vis); const oppd = () => { const n = alder(); vis.textContent = n == null ? "Vi bruker alderen til å skjule sider som bare er for voksne." : `${n} år`; if (f.endret) f.endret(n); }; m.onchange = a.onchange = oppd; oppd(); return { f, hent: () => m.value && a.value ? `${a.value}-${m.value}` : "", alder, oppd };
  }
  function profilkort(p, d, aapen) { // p: null er en ny profil
    const ny = !p, k = el("details", "bruker profil"), s = el("summary"), fo = el("form"), navn = inn("text", "navn", { required: true, maxLength: 40, autocomplete: "off", value: ny ? "" : p.navn }), fodt = alderfelt(ny ? "" : p.fodt), sperret = new Set(ny ? [] : p.av); k.open = aapen; if (p) k.dataset.id = p.id;
    const antall = () => d.sider.filter(o => sperret.has(o) && !(p && p.under18 && d.skjult.includes(o))).length; if (ny) s.append(el("i", "pluss", "+"), el("b", "", "Ny profil")); else s.append(hode(p), el("b", "", p.navn), el("span", "brikke", `${p.alder} år`), el("small", "", antall() ? (antall() === 1 ? "Én side er slått av" : `${antall()} sider er slått av`) : "Har tilgang til alt"));
    const fig = el("fieldset", "figurer"), rf = el("div"); fig.append(el("legend", "", "Dyret på profilen"), rf); const valgt = ny ? d.figurer[Math.floor(Math.random() * d.figurer.length)] : p.figur || d.figurer[0]; for (const f of d.figurer) { const r = inn("radio", "figur", { value: f, checked: f === valgt }); r.setAttribute("aria-label", f === "love" ? "løve" : f === "enhjorning" ? "enhjørning" : f); rf.append(lag("label", "", r, el("span", "", FIGURER[f] || f))); }
    const til = el("fieldset"), rute = el("div", "kryss"), under = el("p", "dempet"), linjer = {}; for (const o of d.sider) { const c = inn("checkbox", o, { checked: !sperret.has(o) }); c.onchange = () => { c.checked ? sperret.delete(o) : sperret.add(o); }; rute.append(linjer[o] = lag("label", "", c, NAVN[o] || o)); }
    til.append(el("legend", "", "Skal ha tilgang til"), rute, under); fodt.f.endret = n => { const ung = n != null && n < 18, borte = d.sider.filter(o => ung && d.skjult.includes(o)); for (const o of d.sider) linjer[o].hidden = borte.includes(o); under.hidden = !borte.length; under.textContent = "Vises ikke før 18 år: " + borte.map(o => NAVN[o] || o).join(", ") + "."; }; fodt.oppd();
    const kopi = ny && d.kopi ? inn("checkbox", "kopi") : null, lk = el("button", KN + " hoved", ny ? "Lag profilen" : "Lagre"), feil = el("p", "ko-feil"); feil.setAttribute("role", "alert");
    fo.append(lag("div", "felter", innfelt("Navn eller kallenavn", navn), fodt.f), fig, til, ...(kopi ? [lag("label", "bryter", kopi, "Ta med det som alt er lagret på kontoen din"), el("p", "dempet kopitekst", "Mynter, stjerner, spill og tegninger kopieres til profilen. Bruk dette hvis barnet har brukt kontoen din til nå. Kontoen din beholder sitt.")] : []));
    const rad = lag("div", "rad", lk); if (!ny) rad.append(knapp("Bruk profilen nå", KN, e => gjor(null, () => KONTO.bytt(p.id))), knapp("Slett", KN, () => gjor(null, async () => { if (!confirm(`Slette profilen til ${p.navn}? Alle mynter, stjerner, tegninger og spill på profilen blir borte for godt.`)) return; KONTO.husk({ ...await kall("slettprofil", { id: p.id }), innlogget: true }); await visProfiler(); meld(`Profilen til ${p.navn} er slettet.`); }))); fo.append(rad);
    fo.onsubmit = e => { e.preventDefault(); gjor(lk, async () => { const n = navn.value.trim(); if (kopi && kopi.checked) { lk.textContent = "Kopierer …"; await KONTO.lagreNaa(); if (window.SYNK) await SYNK.oppdater(); } try { const r = await kall("profil", { ...(p ? { id: p.id } : {}), navn: n, fodt: fodt.hent(), figur: (fo.querySelector("[name=figur]:checked") || {}).value, av: [...sperret], ...(kopi ? { kopier: kopi.checked } : {}) }); KONTO.husk(r); await visProfiler(r.lagret); meld(r.beskjed || (ny ? `Profilen til ${n} er klar. Trykk på «Bruk profilen nå» når ${n} skal bruke siden.` : "Lagret.")); } finally { lk.textContent = ny ? "Lag profilen" : "Lagre"; } }); };
    k.append(s, lag("div", "", fo)); return k;
  }
  async function visProfiler(aapne) {
    const min = ++nr, d = await kall("profiler"); if (min !== nr) return; const ut = [el("p", "", "Lag en profil til hvert barn, og gjerne til deg selv. Hver profil har sine egne mynter, stjerner, tegninger og spill, og du bestemmer hva den skal ha tilgang til. Alt er på fra starten.")];
    ut.push(...d.profiler.map(p => profilkort(p, d, p.id === aapne))); if (d.profiler.length < d.maks) ut.push(profilkort(null, d, !d.profiler.length));
    ut.push(el("h2", "", "Slik virker det"), lag("div", "kort", lag("ul", "punkt", el("li", "", "Bytt profil ved å trykke på navnet øverst på forsiden, eller på dyret på Barnas side."), el("li", "", "Barna kan bytte mellom sine egne profiler. Skal de inn på kontoen din, må de ha passordet ditt."), el("li", "", "Profilene virker på alle enheter der du er logget inn."))));
    felt.replaceChildren(...ut);
  }

  /* ---------- Brukere ---------- */
  function omraadevelger(valgte) {
    const f = el("fieldset"), alle = LUKKEDE, kryss = {}, rute = el("div", "kryss"), alt = inn("checkbox", "alt"); alt.checked = valgte.includes("alt"); const l = lag("label", "bryter", alt, "Alt, også nye sider");
    const under = el("p", "dempet"), aapent = el("p", "dempet"), linjer = {}; for (const o of alle) { const c = kryss[o] = inn("checkbox", o); c.checked = valgte.includes(o); rute.append(linjer[o] = lag("label", "", c, NAVN[o])); }
    const vis = () => { rute.hidden = alt.checked; }, sett = liste => { alt.checked = false; for (const o of alle) kryss[o].checked = liste.includes(o); vis(); }; alt.onchange = vis; vis();
    f.append(el("legend", "", "Tilgang til"), lag("div", "rad", knapp("Barn", KN, () => sett(BARN)), knapp("Familie", KN, () => sett(FAMILIE)), knapp("Ingen", KN, () => sett([])), l), rute, aapent, under);
    // under 18: det som er skjult, står ikke i listen, og tjenesten stopper det uansett
    const alder = d => { const ung = under18(d), voksen = !!d && !ung; rute.classList.toggle("voksen", voksen); aapent.textContent = voksen ? "Barnas sider er åpne for alle voksne med konto, og står ikke her." : "Skolen er åpen for alle, og står ikke her."; under.hidden = !ung; under.textContent = "Skjult til 18 år: " + skjult.filter(o => alle.includes(o)).map(o => NAVN[o]).join(", ") + "."; for (const o of alle) linjer[o].hidden = ung && skjult.includes(o) || voksen && BARNA.includes(o); };
    return { f, alder, hent: () => alt.checked ? ["alt"] : alle.filter(o => kryss[o].checked) };
  }
  function brukerkort(b, aapen) {
    const d = el("details", "bruker"), s = el("summary"), inni = el("div"); d.open = aapen; d.dataset.id = b.id; s.append(el("b", "", b.navn), el("span", "brikke " + (b.admin ? "aktiv" : b.status), b.admin ? "Admin" : STATUS[b.status] || b.status), el("small", "", b.epost + " · " + (b.alder == null ? "" : b.alder + " år · ") + (b.profiler ? (b.profiler === 1 ? "én profil · " : b.profiler + " profiler · ") : "") + (b.sett ? "logget sist inn " + naar(b.sett) : "har ikke logget inn"))); d.append(s, inni);
    if (b.admin) { inni.append(el("p", "", "Har tilgang til alt.")); return d; }
    if (b.status === "ny" && !b.voksen) s.children[1].textContent = "Ikke spurt"; const v = omraadevelger(b.status === "aktiv" || b.omraader.length ? b.omraader : BARN), fd = KONTO.datofelt(), fi = fd.lastChild, fr = lag("div", "felter", fd); fd.className = "felt"; fr.style.marginTop = "12px"; fi.required = false; fi.autocomplete = "off"; fi.value = b.fodt || ""; fi.onchange = () => v.alder(fi.value); v.alder(fi.value); if (!b.fodt) fr.append(el("p", "dempet", "Står det tomt, blir brukeren spurt selv."));
    const lagre = (status, tekst) => async k => gjor(k, async () => { const o = v.hent(); if (status === "aktiv" && !o.length && !b.voksen) throw Error("Kryss av for minst én side, eller steng brukeren ute."); await kall("bruker", { id: b.id, status, omraader: o, ...(fi.value !== (b.fodt || "") ? { fodt: fi.value } : {}) }); await visBrukere(); meld(tekst); }), kn = (t, klasse, f) => { const k = knapp(t, klasse, () => f(k)); return k; };
    const rad = lag("div", "rad", kn(b.status === "aktiv" ? "Lagre" : "Slipp inn", KN + " hoved", lagre("aktiv", `${b.navn} har fått tilgangen.`)), b.status === "sperret" ? null : kn("Steng ute", KN, lagre("sperret", `${b.navn} er stengt ute.`)));
    const epost = b.epost.includes("@"), pf = el("div"); rad.append(kn("Nytt passord", KN, async k => { if (epost) { await gjor(k, async () => { await kall("nyttpassord", { id: b.id }); meld(`Vi har sendt en lenke til ${b.epost}.`); }); return; } if (pf.firstChild) return pf.replaceChildren(); const p = inn("text", "passord", { minLength: 8, required: true, autocomplete: "off", autocapitalize: "none" }), f = lag("form", "", lag("div", "felter", innfelt("Nytt passord, minst 8 tegn", p)), lag("div", "rad", el("button", KN + " hoved", "Bytt passord"))); f.style.marginTop = "14px"; f.onsubmit = e => { e.preventDefault(); gjor(f.querySelector("button"), async () => { await kall("nyttpassord", { id: b.id, passord: p.value }); pf.replaceChildren(); meld(`Passordet til ${b.navn} er byttet.`); }); }; pf.append(f); p.focus(); }));
    inni.append(fr, v.f, rad, pf); return d;
  }
  function nyBruker() {
    const d = el("details", "bruker"), f = el("form"), navn = inn("text", "fornavn", { required: true, maxLength: 60, autocomplete: "off" }), log = inn("text", "innlogging", { required: true, maxLength: 190, autocomplete: "off", autocapitalize: "none", spellcheck: false }), pass = inn("text", "passord", { required: true, minLength: 8, autocomplete: "off", autocapitalize: "none" }), v = omraadevelger(BARN), fd = KONTO.datofelt(), fi = fd.lastChild, k = el("button", KN + " hoved", "Lag bruker"); fd.className = "felt"; fi.autocomplete = "off"; fi.onchange = () => v.alder(fi.value); v.alder("");
    f.append(el("p", "dempet", "For barn og andre uten e-post. De logger inn med brukernavnet og passordet du velger her."), lag("div", "felter", innfelt("Navn", navn), fd, innfelt("Brukernavn", log), innfelt("Passord, minst 8 tegn", pass)), v.f, k); f.style.paddingTop = "14px";
    f.onsubmit = e => { e.preventDefault(); gjor(k, async () => { const n = navn.value.trim(); await kall("lagbruker", { fornavn: n, innlogging: log.value.trim().toLowerCase(), passord: pass.value, fodt: fi.value, omraader: v.hent() }); await visBrukere(); meld(`${n} kan logge inn nå.`); }); }; d.append(lag("summary", "", el("b", "", "Lag en bruker")), lag("div", "", f)); return d;
  }
  async function visBrukere() {
    const min = ++nr, d = await kall("brukere"); if (min !== nr) return; skjult = d.skjult; const vent = d.brukere.filter(b => b.status === "venter"), selv = d.brukere.filter(b => b.status === "ny"), resten = d.brukere.filter(b => !["venter", "ny"].includes(b.status)).sort((a, b) => b.admin - a.admin || (b.status === "aktiv") - (a.status === "aktiv") || b.sett - a.sett), aapne = new Set([...felt.querySelectorAll("details[open][data-id]")].map(x => +x.dataset.id)), ut = [];
    if (vent.length) ut.push(el("h2", "", "Venter på deg"), ...vent.map(b => brukerkort(b, vent.length === 1 || aapne.has(b.id)))); ut.push(el("h2", "", "Alle brukere"), ...resten.map(b => brukerkort(b, aapne.has(b.id))), nyBruker());
    if (selv.length) ut.push(el("h2", "", `Har laget konto selv (${selv.length})`), el("p", "dempet", "Voksne slipper inn på barnas sider av seg selv, og kan lage profiler til barna. De ser ikke resten før du slipper dem inn."), ...selv.map(b => brukerkort(b, aapne.has(b.id))));
    ut.push(el("p", "dempet", `${d.pin ? "Pinkoden er på, så de som har den, slipper inn uten konto." : "Pinkoden er av, så bare de med konto slipper inn."}`)); felt.replaceChildren(...ut); if (!ut[0].style) return; ut[0].style.marginTop = "0";
  }

  /* ---------- Innstillinger ---------- */
  async function visInnst() {
    const min = ++nr, d = await kall("brukere"); if (min !== nr) return; skjult = d.skjult; const pin = inn("checkbox", "pin", { checked: d.pin }), med = d.brukere.filter(b => b.status === "aktiv" && !b.admin).length;
    pin.onchange = () => gjor(pin, async () => { if (!pin.checked && !confirm(`Slå av pinkoden? Da slipper bare de med konto inn. ${med === 1 ? "Én bruker" : med + " brukere"} har tilgang i tillegg til deg.`)) { pin.checked = true; return; } const v = pin.checked; try { await kall("innstilling", { pin: v }); } catch (e) { pin.checked = !v; throw e; } meld(v ? "Pinkoden er på." : "Pinkoden er av. Alle må logge inn."); });
    const ung = el("fieldset"), rute = el("div", "kryss"), alle = LUKKEDE, valg = alle.map(o => { const c = inn("checkbox", o, { checked: skjult.includes(o), disabled: o === "voksenspill" }); c.onchange = () => gjor(null, async () => { const ny = alle.filter((x, i) => valg[i].checked); try { await kall("innstilling", { skjult: ny }); } catch (e) { c.checked = !c.checked; throw e; } skjult = ny; meld(`${NAVN[o]} ${c.checked ? "er skjult for" : "vises for"} dem under 18.`); }); rute.append(lag("label", "", c, NAVN[o])); return c; });
    ung.style.margin = "0"; ung.append(el("legend", "", "Skjult for dem under 18"), el("p", "dempet", "Gjelder uansett hva brukeren ellers har tilgang til. Spill 18+ er alltid skjult."), rute);
    felt.replaceChildren(lag("div", "kort", lag("label", "bryter", pin, "Pinkoden slipper inn uten konto"), el("p", "dempet", "Så lenge den er på, kommer alle som kan koden, inn på alt, uansett alder og hva du har krysset av på brukerne. Gi familien brukere først, og slå den av etterpå.")), lag("div", "kort", ung));
  }

  /* ---------- fanene ---------- */
  const FANER = { brukere: visBrukere, innstillinger: visInnst, profiler: visProfiler, meg: visMeg }, TITLER = { brukere: "Brukere", innstillinger: "Innstillinger", profiler: "Profiler" };
  async function visFane() {
    if (!meg) return; const mine = meg.admin ? ["brukere", "innstillinger", "profiler", "meg"] : meg.voksen && !meg.profil && meg.status === "aktiv" ? ["profiler", "meg"] : ["meg"], h = location.hash.slice(1); fane = mine.includes(h) ? h : meg.admin ? "brukere" : "meg"; $("tittel").textContent = TITLER[fane] || `Hei, ${meg.navn}!`; $("faner").hidden = mine.length < 2; for (const a of $("faner").children) a.hidden = !mine.includes(a.hash.slice(1)); $("melding").hidden = true;
    for (const a of $("faner").children) a.hash === "#" + fane ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); if (fane === "meg") nr++; else felt.replaceChildren(el("p", "dempet", "Henter …")); await gjor(null, () => FANER[fane]());
  }
  async function hentMeg() { meg = await kall("min"); KONTO.husk({ ...meg, pin: KONTO.hvem().pin }); await visFane(); }
  function visInn() { $("tittel").textContent = "Logg inn"; const s = el("div"); s.id = "logginn"; felt.replaceChildren(s); (KONTO.hvem().kontoer || []).length ? KONTO.kontoliste(s) : KONTO.skjema(s, (d, ny) => { if (ny && d.voksen) location.hash = "#profiler"; KONTO.paaNytt(); }); }
  addEventListener("hashchange", visFane);
  hentMeg().catch(e => { if (/ikke logget inn/.test(e.message)) return kall("hvem").then(KONTO.husk, () => { }).then(visInn); felt.replaceChildren(el("p", "", e.message), knapp("Prøv igjen", KN, () => location.reload())); });
})();
