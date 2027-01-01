// Sidene utenom selve tegningen: hjem, lær å tegne, fargelegg, oppdrag, galleri og siden for voksne. Styrer også adressen (#…).
const SIDER = (() => {
  const minier = new Map();
  // Miniatyren ligger som JPEG i databasen. Adressene gjenbrukes til bildet er endret.
  function mini(m) { const k = m.id + m.endret; if (!minier.has(m.id) || minier.get(m.id).k !== k) { if (minier.has(m.id)) URL.revokeObjectURL(minier.get(m.id).u); minier.set(m.id, { k, u: URL.createObjectURL(new Blob([m.mini], { type: "image/jpeg" })) }); } return minier.get(m.id).u; }
  const TEMA = `<button class="rund" type="button" data-temabryter hidden><svg class="ik maane" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/></svg><svg class="ik sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></svg></button>`;
  const topp = (tittel, ikon, til = "#", ord = "Hjem") => `<div class="topp"><a class="tilbake" href="${til}">${IKONER.svg("venstre")}<span>${ord}</span></a>${tittel ? `<h1>${ikon ? IKONER.svg(ikon) : ""}<span>${tittel}</span></h1>` : "<span></span>"}<span class="topphoyre">${STEMME.knapp()}${TEMA}</span></div>`;
  const temaNaa = () => { // tema.js setter knappene når siden lastes. Knapper som lages etterpå, må settes her.
    const mork = document.documentElement.dataset.tema ? document.documentElement.dataset.tema === "mork" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.querySelectorAll("[data-temabryter]").forEach(b => { b.hidden = false; b.setAttribute("aria-pressed", mork); b.setAttribute("aria-label", mork ? "Bytt til lyst tema" : "Bytt til mørkt tema"); });
  };

  // Den lille linjen som sier om tegningene er lagret på kontoen. synk.js holder teksten ved like.
  const synklinje = () => `<p class="synk" role="status" data-synk="${esc(TSYNK.naa.s)}">${esc(TSYNK.tekst().replace(/ {2,}/g, " "))}</p>`;

  // ---------- Hjem ----------
  async function hjem() {
    const alle = (await LAGER.alle()).filter(m => m.mini && !m.bok), siste = alle[0], ide = dagensIde(), gjort = les("tegnebrett-dagens", null) === dagNokkel();
    const kort = (href, ik, navn, tekst, c) => `<a class="kort" href="${href}" style="--c:${c}"><span class="e">${IKONER.svg(ik)}</span><span class="t"><b>${navn}</b><span>${tekst}</span></span></a>`;
    $("s-hjem").innerHTML = `<div class="topp"><nav class="veier" aria-label="Tilbake"><a class="tilbake" href="/barn/">${IKONER.svg("venstre")}<span>Barnas side</span></a></nav><span class="topphoyre">${STEMME.knapp()}${TEMA}</span></div>
      <div class="helt"><div class="h-art" aria-hidden="true">${heltebilde()}</div><div class="h-tekst"><h1 class="stor">Tegnebrettet</h1><p class="lead">Tegn, mal og lag historier.</p><button type="button" class="knapp svaer" id="h-ny">${IKONER.svg("blyant")}<span>Tegn!</span></button></div></div>
      <div class="to">${siste ? `<a class="stort fortsett" href="${siste.slag === "bok" ? "#bok/" : "#tegn/"}${esc(siste.id)}"><span class="mini" style="background-image:url(${mini(siste)})"></span><span class="t"><small>Fortsett</small><b>${esc(siste.navn || siste.oppdrag || "Tegningen din")}</b></span>${IKONER.svg("hoyre")}</a>` : ""}
      <div class="stort dagens">${IKONER.svg("ide")}<span class="t"><small>Dagens oppdrag</small><b>${esc(ide)}</b></span><button type="button" class="rund" id="h-les" aria-label="Les oppdraget høyt">${IKONER.svg("les")}</button><button type="button" class="knapp ${gjort ? "gronn" : ""}" id="h-dagens">${gjort ? "Gjort!" : "Tegn det"}</button></div></div>
      <div class="kortliste">${kort("#laer", "laer", "Lær å tegne", `${LEKSJONER.length} tegninger, steg for steg`, "#a8e6cf")}${kort("#farge", "farger", "Fargelegg", `${FARGELEGG.liste.length} bilder du kan fargelegge`, "#ffd23f")}${kort("#oppdrag", "ide", "Oppdrag", `${IDELISTE.length} ideer og rare streker`, "#ff9ec7")}${kort("#bok", "bok", "Bildebok", "Lag din egen bok med tekst", "#6cc6ff")}${kort("#film", "film", "Tegnefilm", "Få tegningen til å leve", "#c9b6ff")}${kort("#galleri", "galleri", "Mine tegninger", alle.length ? `${alle.length} ${alle.length === 1 ? "tegning" : "tegninger"}` : "Alt du lager, kommer hit", "#ffb37a")}</div>
      ${LAGER.bareMinne ? `<p class="boks midt">Nettleseren vil ikke lagre noe her. Det skjer ofte i private faner. Du kan tegne, men tegningene blir borte når siden lukkes.</p>` : ""}
      <p class="midt"><a class="tilbake svak" href="#voksen">For voksne</a></p>`;
    $("h-ny").onclick = () => nyTegning({}); $("h-les").onclick = () => TALE.si(ide); $("h-dagens").onclick = () => nyTegning({ meta: { oppdrag: ide, dagens: dagNokkel() } });
    temaNaa();
  }
  const heltebilde = () => { const S = (id, f, x, y, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${b / 100})">${STEMPLER.svg(id, f).replace(/<\/?svg[^>]*>/g, "")}</g>`; return `<svg viewBox="0 0 420 300"><g transform="rotate(-4 210 150)"><rect x="46" y="34" width="318" height="226" rx="14" fill="#fff" stroke="#1d1a2f" stroke-width="5"/><path d="M64 226Q120 196 178 220T300 212T346 224V244H64Z" fill="#a8e6a1" stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round"/>${S("regnbue", "", 88, 52, 170)}${S("hus", "#6ec6ff", 206, 118, 106)}${S("katt", "", 96, 146, 84, -4)}${S("sol", "", 284, 46, 62)}${S("blomst", "#ff8fc0", 312, 176, 44)}${S("hjerte", "#ff4f3b", 184, 106, 34, 10)}</g><g transform="translate(330 262) scale(3.1)" stroke="#1d1a2f" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round"><path d="M0 0L4 -11L11 -4Z" fill="#f0d3a8"/><path d="M4 -11L18 -25L25 -18L11 -4Z" fill="#ffd23f"/><path d="M18 -25L21 -28Q23 -30 25 -28L28 -25Q30 -23 28 -21L25 -18Z" fill="#ff8fa8"/><path d="M0 0L1.600 -4.200L4.200 -1.600Z" fill="#1d1a2f"/></g></svg>`; };

  let lager = false;
  // Et blankt ark skal ikke starte med «Fyll» eller «Visk» fra forrige tegning.
  async function nyTegning(valg) { if (lager) return; lager = true; LYD.trykk(); if (valg.slag !== "farge") TEGN.tilPensel(); try { const m = await TEGN.ny(valg); location.hash = "#tegn/" + m.id; } finally { lager = false; } }

  // ---------- Lær å tegne ----------
  function laer() {
    const g = LEKSJON.gjort(), f = les("tegnebrett-nivaa", 0);
    $("s-laer").innerHTML = topp("Lær å tegne", "laer") + `<p class="lead">Velg en tegning. Blyanten viser deg én strek om gangen, og du tegner etter.</p>
      <div class="brikker" role="group" aria-label="Hvor vanskelig">${["Alle", "Lett", "Middels", "Vanskelig"].map((t, i) => `<button type="button" class="brikke" data-n="${i}" aria-pressed="${i === f}">${t}</button>`).join("")}</div>
      <div class="rutenett">${LEKSJONER.filter(l => !f || l.nivaa === f).map(l => `<button type="button" class="rute" data-id="${l.id}" style="--c:${l.farge}">${LEKSJON.svg(l, { farget: true, strek: 7 })}<b>${esc(l.navn)}</b><small>${"●".repeat(l.nivaa)}${"○".repeat(3 - l.nivaa)} ${LEKSJON.NIVAA[l.nivaa]}</small>${g[l.id] ? `<span class="merke" aria-label="Tegnet">${IKONER.svg("stjerne")}</span>` : ""}</button>`).join("")}</div>`;
    $("s-laer").onclick = e => { const n = e.target.closest("[data-n]"), b = e.target.closest("[data-id]"); if (n) { skriv("tegnebrett-nivaa", +n.dataset.n); laer(); } if (b) { const l = LEKSJONER.find(x => x.id === b.dataset.id); nyTegning({ slag: "leksjon", meta: { leksjon: l.id, navn: l.navn } }); } };
    temaNaa();
  }

  // ---------- Fargelegg ----------
  function farge() {
    $("s-farge").innerHTML = topp("Fargelegg", "farger") + `<p class="lead">Trykk på et bilde. Bruk «Fyll» for å fylle et felt, eller mal fritt med hvilken som helst pensel. Strekene ligger alltid øverst.</p>
      <div class="rutenett brede">${FARGELEGG.liste.map(f => `<button type="button" class="rute" data-id="${f.id}" style="--c:#fff">${FARGELEGG.svg(f.id)}<b>${esc(f.navn)}</b></button>`).join("")}</div>`;
    $("s-farge").onclick = e => { const b = e.target.closest("[data-id]"); if (!b) return; const f = FARGELEGG.liste.find(x => x.id === b.dataset.id); TEGN.velgVerktoy("fyll", true); nyTegning({ slag: "farge", meta: { ark: f.id, navn: f.navn } }); };
    temaNaa();
  }

  // ---------- Oppdrag ----------
  let naIde = null;
  function oppdrag() {
    naIde = naIde || trekk(IDELISTE); const emner = Object.keys(IDEER), valgt = les("tegnebrett-emne", "");
    const vis = () => { $("o-ide").textContent = naIde; };
    $("s-oppdrag").innerHTML = topp("Oppdrag", "ide") + `<div class="ideboks"><p id="o-ide" class="ide" aria-live="polite"></p><div class="rad midtstilt"><button type="button" class="knapp alt" id="o-ny">${IKONER.svg("terning")}<span>En til</span></button><button type="button" class="rund" id="o-les" aria-label="Les høyt">${IKONER.svg("les")}</button><button type="button" class="knapp svaer" id="o-tegn">Tegn det!</button></div></div>
      <div class="brikker" role="group" aria-label="Emne">${["", ...emner].map(n => `<button type="button" class="brikke" data-e="${esc(n)}" aria-pressed="${n === valgt}">${n || "Alt mulig"}</button>`).join("")}</div>
      <h2>Fortsett streken</h2><p class="lead">Her er en rar strek. Hva kan det bli? Tegn videre på den.</p><div class="krusrad"></div><div class="rad midtstilt"><button type="button" class="knapp alt" id="o-krus">${IKONER.svg("terning")}<span>Nye streker</span></button></div>`;
    let krus = [];
    const visKrus = () => { krus = Array.from({ length: 4 }, () => krusedull()); $("s-oppdrag").querySelector(".krusrad").innerHTML = krus.map((k, i) => `<button type="button" class="krus" data-k="${i}" aria-label="Rar strek ${i + 1}"><svg viewBox="0 0 100 70" fill="none" stroke="#1d1a2f" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M${k.map(([x, y]) => (x * 100).toFixed(1) + " " + (y * 70).toFixed(1)).join("L")}"/></svg></button>`).join(""); };
    vis(); visKrus();
    $("s-oppdrag").onclick = e => {
      const b = e.target.closest("[data-e]"), k = e.target.closest("[data-k]");
      const ny = () => { const l = IDEER[les("tegnebrett-emne", "")] || IDELISTE; let n = naIde; while (n === naIde) n = trekk(l); naIde = n; vis(); $("o-ide").classList.remove("sprett"); void $("o-ide").offsetWidth; $("o-ide").classList.add("sprett"); LYD.trykk(); };
      if (b) { skriv("tegnebrett-emne", b.dataset.e); $("s-oppdrag").querySelectorAll("[data-e]").forEach(x => x.setAttribute("aria-pressed", x === b)); ny(); }
      if (e.target.closest("#o-ny")) ny(); if (e.target.closest("#o-les")) TALE.si(naIde); if (e.target.closest("#o-krus")) { visKrus(); LYD.trykk(); }
      if (e.target.closest("#o-tegn")) nyTegning({ meta: { oppdrag: naIde, dagens: naIde === dagensIde() ? dagNokkel() : null } });
      if (k) { const p = krus[+k.dataset.k]; nyTegning({ meta: { oppdrag: "Gjør streken om til noe!" }, etter: m => { const s = m.begynn({ pensel: "tusj", farge: "#1b1a22", str: 20, stab: 0, sym: 0 }); for (const [x, y] of p) s.legg(x * m.b, y * m.h, .5, 0, 8); m.avslutt(); } }); }
    };
    temaNaa();
  }

  // ---------- Galleri ----------
  const SLAG = { tegning: "Tegning", farge: "Fargelagt", leksjon: "Leksjon", film: "Tegnefilm", bok: "Bok" };
  async function galleri() {
    const alle = (await LAGER.alle()).filter(m => !m.bok && (m.mini || m.slag === "bok"));
    for (const b of alle) if (b.slag === "bok") { const s = b.sider[0] && await LAGER.hentMeta(b.sider[0].id); b.omslag = s && s.mini ? s : null; }
    $("s-galleri").innerHTML = topp("Mine tegninger", "galleri") + (alle.length ? `<div class="rad"><button type="button" class="knapp" id="g-ny">${IKONER.svg("pluss")}<span>Ny tegning</span></button><button type="button" class="knapp alt" id="g-zip">${IKONER.svg("last")}<span>Lagre alle</span></button></div>${synklinje()}
      <div class="rutenett galleri">${alle.map(m => { const h = m.slag === "bok" ? m.omslag : m; return `<div class="rute bilde" data-id="${esc(m.id)}"><a href="${m.slag === "bok" ? "#bok/" : "#tegn/"}${esc(m.id)}" aria-label="Åpne ${esc(m.navn || "tegningen")}"><span class="mini" ${h ? `style="background-image:url(${mini(h)})"` : ""}>${m.slag === "film" ? IKONER.svg("spill") : m.slag === "bok" ? IKONER.svg("bok") : ""}</span></a><div class="g-rad"><span class="g-t"><b>${esc(m.navn || m.oppdrag || SLAG[m.slag] || "Tegning")}</b><small>${dato(m.endret)}</small></span><button type="button" class="rund liten" data-g aria-label="Mer om ${esc(m.navn || "tegningen")}">${IKONER.svg("mer")}</button></div></div>`; }).join("")}</div>` : `<div class="tomt">${STEMPLER.svg("spokelse")}<p>Her er det tomt ennå. Alt du tegner, kommer hit helt av seg selv.</p><button type="button" class="knapp" id="g-ny">${IKONER.svg("blyant")}<span>Tegn noe</span></button></div>${synklinje()}`);
    $("s-galleri").onclick = async e => {
      if (e.target.closest("#g-ny")) nyTegning({}); if (e.target.closest("#g-zip")) alleZip();
      const g = e.target.closest("[data-g]"); if (g) meny(alle.find(m => m.id === g.closest("[data-id]").dataset.id));
    };
    temaNaa();
  }
  function meny(m) {
    const navn = m.navn || m.oppdrag || SLAG[m.slag] || "Tegning", k = (id, ik, t, kl = "") => `<button type="button" class="${kl}" data-m="${id}">${IKONER.svg(ik)}<span>${t}</span></button>`;
    const d = dialog(navn, `<div class="merliste">${k("apne", "blyant", "Åpne")}${k("navn", "navn", "Gi navn")}${k("kopi", "kopi", "Lag en kopi")}${k("del", "del", "Lagre eller del")}${k("slett", "slett", "Slett")}</div>`, { kl: "liten" });
    d.addEventListener("click", async e => {
      const b = e.target.closest("[data-m]"); if (!b) return; d.lukk(); const v = b.dataset.m;
      if (v === "apne") location.hash = (m.slag === "bok" ? "#bok/" : "#tegn/") + m.id;
      if (v === "navn") { const n = await spoerNavn("Hva heter den?", m.navn); if (n != null) { const x = await hentHel(m); if (x) { x.navn = n; await LAGER.lagreMeta(x); galleri(); } } }
      if (v === "kopi" && await hentHel(m)) { await LAGER.kopier(m.id, (navn + " (kopi)").slice(0, 60)); brod("Kopien er laget", "kopi"); galleri(); }
      if (v === "del") EKSPORT.delDialog("Lagre", navn, fr => filAv(m, fr));
      if (v === "slett" && await sporsmaal("Slette «" + navn + "»?", TSYNK.paaKonto ? "Den blir borte for alltid, på alle enhetene." : "Den blir borte for alltid.", "Slett", "Behold", true)) { await LAGER.slett(m.id); LYD.bla(); galleri(); }
    });
  }
  // Navnet kan bare endres når hele tegningen er her, ellers har ikke denne enheten noe å sende til kontoen
  async function hentHel(m) { if (m.bare) brod("Henter tegningen …", "last"); try { return await LAGER.klar(m.id); } catch (e) { brod("Får ikke hentet tegningen. Sjekk nettet.", "galleri"); return null; } }
  // Filen som passer til det som er laget: bilde, film (GIF) eller bok (PDF)
  async function filAv(m, fr) {
    if (m.slag === "bok") return BOK.lagPdf(await LAGER.hentMeta(m.id), fr);
    if (m.slag === "film") { const r = await LAGER.hent(m.id, { angre: false }), b = r.motor.lag.map((_, i) => r.motor.bilde(600, { bare: i })); r.motor.slipp(); if (b.length < 2) return EKSPORT.blobAv(b[0]); const g = await EKSPORT.gif(b, 1000 / (m.fart || 6), fr); b.forEach(c => { c.width = 0; }); return g; }
    const c = await LAGER.bilde(await LAGER.hentMeta(m.id)); const b = await EKSPORT.blobAv(c); c.width = 0; return b;
  }
  function alleZip() {
    EKSPORT.delDialog("Lagre alle", "Tegnebrettet " + dagNokkel(), async fr => {
      const alt = await LAGER.alle(), alle = alt.filter(m => !m.bok), z = EKSPORT.zipper();
      for (let i = 0; i < alle.length; i++) { const m = alle[i]; try { const b = await filAv(m); z.legg({ navn: EKSPORT.filnavn(m.navn || m.oppdrag || SLAG[m.slag]) + "." + EKSPORT.endelse(b), data: new Uint8Array(await b.arrayBuffer()), tid: m.endret }); } catch (e) { /* én ødelagt tegning skal ikke stoppe resten */ } fr((i + 1) / alle.length * .7); }
      for (let i = 0; i < alt.length; i++) { try { const d = await LAGER.pakkUt(alt[i].id); if (d) z.legg({ navn: "For Tegnebrettet/" + alt[i].id + ".tegn", data: d, tid: alt[i].endret }); } catch (e) { /* samme her */ } fr(.7 + (i + 1) / alt.length * .28); }
      return z.ferdig();
    }, { tekst: "Alt samles i én zip-fil: tegninger som bilder, filmer som GIF og bøker som PDF. Legg den et trygt sted, for eksempel i iCloud eller på en PC. Filen kan også brukes til å hente alt tilbake." });
  }
  // Leser en zip fra «Lagre alle» og legger inn det som mangler
  async function hentTilbake(fil) {
    let inn = 0, sett = 0, feil = 0;
    try {
      for (const f of (await EKSPORT.lesZip(fil)).filter(f => /\.tegn$/.test(f.navn))) { sett++; brod("Henter " + sett + " …", "last"); try { if (await LAGER.pakkInn(await f.hent())) inn++; } catch (e) { feil++; } }
    } catch (e) { feil++; }
    const d = dialog(inn ? "Hentet!" : "Hent tilbake", `<p>${!sett ? "Fant ingen tegninger i filen. Bruk zip-filen du fikk fra «Lagre alle»." : inn ? `${inn} tegninger og sider er lagt inn.` : "Alt i filen finnes her fra før."}${feil && sett ? ` ${feil} kunne ikke leses.` : ""}</p>`, { kl: "liten" });
    if (inn) { LYD.fin(); voksen(); } return { inn, sett, feil, d };
  }

  // ---------- For voksne ----------
  async function voksen() {
    const p = await LAGER.plass(), trygt = await LAGER.trygg(), alt = await LAGER.metaer(), alle = alt.filter(LAGER.min), andre = alt.filter(m => !LAGER.min(m) && !m.bok).length, k = TSYNK.paaKonto, meg = window.KONTO ? KONTO.hvem() : les("skuff-konto", {}), hvem = meg.id ? meg.navn || "deg" : "";
    const antall = `${alle.filter(m => m.mini).length} tegninger og sider er lagret`, stort = n => (n / 1e6).toLocaleString("nb-NO", { maximumFractionDigits: n < 1e7 ? 1 : 0 });
    const mb = p && p.usage ? (p.usage / 1e6).toLocaleString("nb-NO", { maximumFractionDigits: p.usage < 1e7 ? 1 : 0 }) : null;
    $("s-voksen").innerHTML = topp("For voksne", "innst") + `
      <section class="boks"><h2>Hvor er tegningene?</h2>${k ? `<p><b>Tegningene er lagret på kontoen til ${esc(hvem)}.</b> De kommer fram på alle enheter der den samme kontoen er logget inn, og det som tegnes på én, kommer til de andre av seg selv. De ligger på serveren til skuff.no og vises bare for den som er logget inn på kontoen.</p>
      <p>${antall}, og de bruker ${stort(TSYNK.naa.brukt)} av ${stort(TSYNK.naa.maks)} MB på kontoen. Alt kan også brukes uten nett. Da lagres det på kontoen neste gang det er nett.</p>${synklinje()}<div class="rad"><button type="button" class="knapp alt" id="v-synk">${IKONER.svg("igjen")}<span>Lagre på kontoen nå</span></button></div>`
      : `<p>Alt ligger bare på denne enheten, i nettleserens eget lager. ${hvem ? "" : "Logger du inn, lagres tegningene på kontoen også. Da kommer de fram på alle enheter der den samme kontoen er logget inn, og du har dem hvis noe skjer med denne."}</p>${hvem ? synklinje() : `<div class="rad"><a class="knapp" href="/konto/">Logg inn</a></div>`}
      <p>${antall}${mb ? `, og de bruker ${mb} MB` : ""}. ${trygt ? "Nettleseren har lovet å ikke rydde dem bort av seg selv." : "Nettleseren kan i sjeldne tilfeller rydde dem bort hvis det blir veldig lite plass, eller hvis siden ikke brukes på lenge. Legg Tegnebrettet på hjemskjermen, da er de tryggere."}</p>`}${andre ? `<p>${andre === 1 ? "Én tegning på denne enheten hører" : andre + " tegninger på denne enheten hører"} til en annen konto. ${andre === 1 ? "Den" : "De"} vises når den kontoen er logget inn.</p>` : ""}
      <p><b>${k ? "Vil du ha en egen kopi?" : "Ta en sikkerhetskopi av og til.</b> Sletter noen nettleserdataene, er tegningene borte.<b>"}</b> «Lagre alle» gir én zip-fil med bilder du kan åpne hvor som helst, og «Hent tilbake» legger alt fra en slik fil inn igjen, også på en annen iPad.</p><div class="rad"><button type="button" class="knapp" id="v-zip">${IKONER.svg("last")}<span>Lagre alle</span></button><button type="button" class="knapp alt" id="v-inn">${IKONER.svg("opp")}<span>Hent tilbake</span></button><input type="file" id="v-fil" accept=".zip,application/zip" class="skjult-felt" tabindex="-1" aria-hidden="true"></div></section>
      <section class="boks"><h2>Legg den på hjemskjermen</h2><p>På iPad: trykk på del-knappen i Safari, og velg «Legg til på Hjem-skjerm». Da åpnes Tegnebrettet i hele skjermen, uten adressefelt og faner i veien. Appen på hjemskjermen har sitt eget lager. ${k ? "Logg inn på den samme kontoen der, så kommer tegningene av seg selv." : "Har dere alt tegnet noe i Safari, trykker du «Lagre alle» der og «Hent tilbake» i appen."}</p></section>
      <section class="boks"><h2>Finger og Apple Pencil</h2><ul class="triks"><li>Når en penn er brukt én gang, tegner bare pennen. Hånda kan hvile på skjermen, og fingrene flytter arket. Dette kan endres under «Valg».</li><li>To fingre zoomer og dreier arket. Trykk med to fingre for å angre, med tre for å gjøre om.</li><li>Trykk hardere med pennen for tykkere strek, og hold den på skrå for å skyggelegge med blyant og stift.</li><li>Barnet kan skrive ord med pennen rett i tekstfeltene når «Skriv» er slått på under Innstillinger, Apple Pencil.</li><li>Vil du låse iPaden til Tegnebrettet, bruk «Veiledet tilgang» under Innstillinger, Tilgjengelighet.</li></ul></section>
      <section class="boks"><h2>Enkel og Alt</h2><p>«Enkel» viser de viktigste verktøyene. «Alt» legger til flere pensler, former, ord, pipette og lag, og passer når barnet vil mer, eller når du vil tegne selv.</p><button type="button" class="knapp alt" id="v-valg">${IKONER.svg("innst")}<span>Åpne valgene</span></button></section>
      <section class="boks"><h2>Stemmen som leser høyt</h2>${STEMME.velgknapp()}</section>
      <section class="boks"><h2>Mynter</h2><p>Barnet får mynter i skattkista første gang en tegning i «Lær å tegne» er ferdig, og for dagens oppdrag.</p></section>`;
    if ($("v-synk")) $("v-synk").onclick = async () => { LYD.trykk(); await TSYNK.kjor(); if (TSYNK.naa.s === "ok") { LYD.fin(); brod("Alt er lagret på kontoen", "stjerne"); } };
    $("v-zip").onclick = alleZip; $("v-inn").onclick = () => $("v-fil").click(); $("v-fil").onchange = e => { const f = e.target.files[0]; if (f) hentTilbake(f); }; $("v-valg").onclick = VINDU.valg; temaNaa();
  }

  // ---------- Film ----------
  async function film() {
    const alle = (await LAGER.alle()).filter(m => m.slag === "film" && m.mini);
    $("s-galleri").innerHTML = topp("Tegnefilm", "film") + `<p class="lead">Tegn ett bilde om gangen. Du ser det forrige svakt bak, så er det lett å flytte litt på ting.</p><div class="rutenett galleri"><button type="button" class="rute ny" id="f-ny">${IKONER.svg("pluss")}<b>Ny film</b></button>${alle.map(m => `<div class="rute bilde" data-id="${esc(m.id)}"><a href="#tegn/${esc(m.id)}" aria-label="Åpne ${esc(m.navn || "filmen")}"><span class="mini" style="background-image:url(${mini(m)})">${IKONER.svg("spill")}</span></a><div class="g-rad"><span class="g-t"><b>${esc(m.navn || "Tegnefilm")}</b><small>${m.lag.length} bilder</small></span></div></div>`).join("")}</div>`;
    $("s-galleri").onclick = e => { if (e.target.closest("#f-ny")) nyFilm(); }; visSkjerm("s-galleri"); temaNaa();
  }
  const nyFilm = () => nyTegning({ slag: "film", meta: { navn: "", fart: 6 } });

  // ---------- Adressen ----------
  let ko = Promise.resolve();
  async function rute() {
    const [s, id] = location.hash.replace(/^#/, "").split("/");
    document.querySelectorAll("dialog[open]").forEach(d => { try { d.close(); } catch (e) {} });
    if (s !== "tegn" && TEGN.T) await TEGN.lukk();
    TALE.stopp(); if ($("brod")) $("brod").classList.remove("vis");
    if (s === "tegn" && id) { if (!(await TEGN.apne(id))) { location.replace("#"); } return; }
    if (s === "laer") { laer(); visSkjerm("s-laer"); } else if (s === "farge") { farge(); visSkjerm("s-farge"); } else if (s === "oppdrag") { oppdrag(); visSkjerm("s-oppdrag"); }
    else if (s === "galleri") { await galleri(); visSkjerm("s-galleri"); } else if (s === "voksen") { await voksen(); visSkjerm("s-voksen"); } else if (s === "film") { await film(); }
    else if (s === "bok") { if (id) await BOK.rediger(id); else await BOK.hylle(); visSkjerm("s-bok"); temaNaa(); } else { await hjem(); visSkjerm("s-hjem"); }
  }
  const gaa = () => { ko = ko.then(rute).catch(e => { console.error(e); }); return ko; };
  const iKo = f => { const p = ko.then(f); ko = p.catch(e => { console.error(e); }); return p; }; // etter tur, så noe ikke byttes ut midt i et sideskift
  // Kom det noe nytt fra kontoen, tegnes siden man ser på, på nytt. Er en boks åpen, venter det til den er lukket.
  let friskTid = 0;
  function oppfrisk() {
    clearTimeout(friskTid); if (document.querySelector("dialog[open]")) { friskTid = setTimeout(oppfrisk, 2500); return; }
    iKo(async () => {
      const [s, id] = location.hash.replace(/^#/, "").split("/"), y = scrollY, f = { "": hjem, galleri, film, voksen, bok: id ? null : BOK.hylle }[s]; if (!f || TEGN.T) return;
      await f(); temaNaa(); scrollTo(0, y);
    });
  }

  function start() {
    $("midt").innerHTML = IKONER.svg("midt"); VINDU.side(); VINDU.kortHendelser(); LEKSJON.hendelser(); FILM.hendelser(); TEKST.start();
    SYN.start($("flate"), $("ark"), {
      begynn: TEGN.begynn, flytt: TEGN.flytt, slutt: TEGN.slutt, avbryt: TEGN.avbryt, angre: () => TEGN.angre(-1), gjenta: () => TEGN.angre(1), svev: TEGN.svev,
      vedSyn: (v, t) => { $("midt").hidden = t; TEKST.plasser(); TEGN.oppdaterRing(); }, vedPenn: () => { if (INNST.finger === "auto") brod("Nå tegner pennen. Fingrene flytter arket.", "blyant"); }
    });
    $("midt").onclick = () => SYN.tilpass(true);
    $("verktoy").addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (b) TEGN.velgVerktoy(b.dataset.v); });
    $("topplinje").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || !TEGN.T) return; const m = TEGN.T.meta;
      ({ "t-hjem": () => { LYD.trykk(); if (m.bok) BOK.tilbake(m); else location.hash = m.leksjon ? "#laer" : m.ark ? "#farge" : m.slag === "film" ? "#film" : "#"; }, "t-angre": () => TEGN.angre(-1), "t-gjenta": () => TEGN.angre(1), "t-lag": VINDU.lag, "t-inne": TEGN.byttInne, "t-speil": VINDU.speil, "t-papir": VINDU.papir, "t-mer": VINDU.mer, "t-les": () => TALE.si(m.oppdrag), "t-ferdig": async () => { TEGN.lukkKort(); TEKST.ferdig(); if (m.dagens && TEGN.m.logg.length > 3) skriv("tegnebrett-dagens", m.dagens); await VINDU.ferdig(); } }[b.id] || (() => {}))();
    });
    // Fargene: trykk velger, hold leser navnet
    let hold = 0, holdt = false; const fp = $("fargepanel");
    fp.addEventListener("pointerdown", e => { const b = e.target.closest("[data-f]"); holdt = false; clearTimeout(hold); if (b) hold = setTimeout(() => { holdt = true; const n = fargenavn(b.dataset.f); if (STEMME.paa()) TALE.si(n); brod(n, "farger"); }, 420); });
    for (const n of ["pointerup", "pointercancel", "pointerleave"]) fp.addEventListener(n, () => clearTimeout(hold));
    fp.addEventListener("contextmenu", e => e.preventDefault());
    fp.addEventListener("click", e => {
      const f = e.target.closest("[data-f]"), s = e.target.closest("[data-str]");
      if (f) TEGN.velgFarge(f.dataset.f, { stille: holdt }); if (s) { TEGN.settStr(+s.dataset.str); LYD.trykk(); TEGN.tegnFarger(); if (!$("penselkort").hidden) VINDU.kort(); }
      if (e.target.closest("#na")) { $("penselkort").hidden ? TEGN.visKort() : TEGN.lukkKort(); } if (e.target.closest("#bland")) VINDU.bland(); if (e.target.closest("#flere")) VINDU.hjul();
    });
    document.addEventListener("keydown", tast);
    addEventListener("hashchange", gaa); gaa(); TSYNK.start();
  }
  function tast(e) {
    if (!TEGN.T || !$("s-tegn").classList.contains("on") || document.querySelector("dialog[open]") || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey;
    if (c && k === "z") { e.preventDefault(); TEGN.angre(e.shiftKey ? 1 : -1); } else if (c && k === "y") { e.preventDefault(); TEGN.angre(1); } else if (c && k === "s") { e.preventDefault(); VINDU.lagreBilde(); }
    else if (c && k === "0" || k === "0") { e.preventDefault(); SYN.tilpass(true); } else if (c || e.altKey) return;
    else if (k === "+" || k === "=") SYN.zoomOm(...SYN.midt(), 1.25); else if (k === "-") SYN.zoomOm(...SYN.midt(), .8);
    else if (k === "[" || k === "]") { const [a, b] = TEGN.STRUTVALG(INNST.verktoy); TEGN.settStr(klem(TEGN.str() * (k === "]" ? 1.15 : .87), a, b)); TEGN.tegnFarger(); }
    else if (k === "escape") { TEKST.avbryt(); TEGN.lukkKort(); } else { const v = { b: "tusj", p: "penn", y: "blyant", c: "stift", m: "maling", e: "visk", f: "fyll", s: "stempel", i: "hent", t: "tekst", u: "form" }[k]; if (v) TEGN.velgVerktoy(v, true); }
  }
  return { topp, mini, start, gaa, iKo, oppfrisk, nyTegning, filAv, alleZip, hentTilbake, temaNaa };
})();
function visSkjerm(id) { document.querySelectorAll(".skjerm").forEach(s => s.classList.toggle("on", s.id === id)); if (id !== "s-tegn") scrollTo(0, 0); }
SIDER.start();
