/* ============================================================
   Forslag til oppgaver

   En stor liste med vanlige oppgaver i hus og hage, gruppert.
   Oppgaver-fanen viser noen få forslag, og «Se flere forslag»
   åpner et vindu der man kan velge mange på en gang (med tid for
   hver). Forslag man ikke vil ha, kan skjules for godt
   (state.skjultForslag, tekst i små bokstaver), og hentes tilbake
   nederst i vinduet.

   Hvert forslag: [tekst, inne/ute, liten/middels/stor, gjentas (dager, 0 = én gang)].
   Ikke foreslå elektrisk arbeid man skal ha elektriker til.
   ============================================================ */
const FORSLAGBANK = [
  { navn: "Kjøkken", ikon: "🍳", liste: [
    ["Vaske kjøleskapet", "inne", "liten", 30], ["Rengjøre stekeovnen", "inne", "middels", 0], ["Avkalke kaffetrakteren", "inne", "liten", 30],
    ["Rense filteret i kjøkkenviften", "inne", "liten", 30], ["Rense filteret i oppvaskmaskinen", "inne", "liten", 30],
    ["Tørke av kjøkkenskapene", "inne", "middels", 0], ["Rydde og sortere matskapet", "inne", "middels", 0], ["Avrime fryseren", "inne", "middels", 0],
    ["Vaske mikrobølgeovnen", "inne", "liten", 0], ["Slipe knivene", "inne", "liten", 0], ["Rydde krydderhylla", "inne", "liten", 0],
    ["Sjekke datoer i fryseren", "inne", "liten", 0], ["Vaske søppelbøtta", "inne", "liten", 30], ["Rengjøre platetoppen grundig", "inne", "liten", 0]
  ] },
  { navn: "Bad", ikon: "🛁", liste: [
    ["Vaske badet", "inne", "middels", 7], ["Rense sluket", "inne", "liten", 30], ["Vaske dusjveggen", "inne", "liten", 14],
    ["Avkalke dusjhodet", "inne", "liten", 0], ["Rydde baderomsskapet", "inne", "liten", 0], ["Sjekke silikonfugene", "inne", "liten", 0],
    ["Vaske toalettet grundig", "inne", "liten", 7], ["Skifte håndklær", "inne", "liten", 7], ["Vaske fliser og fuger", "inne", "middels", 0],
    ["Rengjøre vifta på badet", "inne", "liten", 0]
  ] },
  { navn: "Rengjøring", ikon: "🧽", liste: [
    ["Støvsuge hele huset", "inne", "middels", 7], ["Vaske gulv", "inne", "middels", 7], ["Tørke støv", "inne", "liten", 7],
    ["Vaske vinduer inne", "inne", "middels", 0], ["Vaske lister og dørkarmer", "inne", "middels", 0], ["Støvsuge sofaen", "inne", "liten", 0],
    ["Vaske lamper og taklamper", "inne", "liten", 0], ["Rengjøre ventilene", "inne", "liten", 0], ["Vaske dørhåndtak og brytere", "inne", "liten", 0],
    ["Vaske putetrekk og pledd", "inne", "middels", 0], ["Rense teppene", "inne", "middels", 0], ["Støvsuge under sengene", "inne", "liten", 0],
    ["Vaske gardinene", "inne", "middels", 0], ["Vaske inngangsparti og gang", "inne", "liten", 0]
  ] },
  { navn: "Soverom og klær", ikon: "🛏️", liste: [
    ["Skifte sengetøy", "inne", "liten", 14], ["Lufte dyner og puter", "inne", "liten", 0], ["Vaske dyner og puter", "inne", "middels", 0],
    ["Rydde garderoben", "inne", "middels", 0], ["Sortere klær til gjenbruk", "inne", "middels", 0], ["Bytte til vinterklær", "inne", "middels", 0],
    ["Bytte til sommerklær", "inne", "middels", 0], ["Stryke klær", "inne", "liten", 0], ["Snu madrassen", "inne", "liten", 0],
    ["Rydde nattbordet", "inne", "liten", 0], ["Sy på knapper og fikse klær", "inne", "liten", 0], ["Pusse sko", "inne", "liten", 0]
  ] },
  { navn: "Rydding og sortering", ikon: "📦", liste: [
    ["Rydde i boden", "inne", "stor", 0], ["Rydde loftet", "inne", "stor", 0], ["Rydde kjelleren", "inne", "stor", 0],
    ["Sortere papirer", "inne", "middels", 0], ["Rydde skrivebordet", "inne", "liten", 0], ["Gå gjennom skuffene", "inne", "middels", 0],
    ["Kaste gamle ledninger og elektronikk", "inne", "liten", 0], ["Levere pant", "inne", "liten", 0], ["Kjøre til gjenvinning", "ute", "middels", 0],
    ["Selge ting på Finn", "inne", "middels", 0], ["Rydde lekene", "inne", "liten", 0], ["Sortere bilder på mobilen", "inne", "middels", 0],
    ["Rydde i medisinskapet", "inne", "liten", 0], ["Rydde i bokhylla", "inne", "liten", 0], ["Gi bort ting du ikke bruker", "inne", "liten", 0]
  ] },
  { navn: "Vedlikehold inne", ikon: "🔧", liste: [
    ["Bytte lyspærer som er gått", "inne", "liten", 0], ["Stramme løse skruer og håndtak", "inne", "liten", 0], ["Smøre hengsler som knirker", "inne", "liten", 0],
    ["Bytte filter i ventilasjonsanlegget", "inne", "liten", 0], ["Rense filteret i varmepumpen", "inne", "liten", 30], ["Tette trekk rundt vinduer og dører", "inne", "middels", 0],
    ["Male over merker på veggene", "inne", "middels", 0], ["Bytte pakning i kran som drypper", "inne", "middels", 0], ["Sjekke for lekkasjer under vaskene", "inne", "liten", 0],
    ["Henge opp bilder", "inne", "middels", 0], ["Lufte radiatorene", "inne", "liten", 0], ["Justere skapdører som henger", "inne", "liten", 0],
    ["Bytte silikon på badet", "inne", "stor", 0], ["Rengjøre vaskemaskinen", "inne", "liten", 30], ["Rense lofilteret i tørketrommelen", "inne", "liten", 7]
  ] },
  { navn: "Oppussing", ikon: "🪚", liste: [
    ["Sparkle hull i veggene", "inne", "liten", 0], ["Male en vegg", "inne", "middels", 0], ["Male et tak", "inne", "stor", 0],
    ["Legge lister", "inne", "middels", 0], ["Sette opp hyller", "inne", "middels", 0], ["Bytte dørvridere", "inne", "liten", 0],
    ["Fuge fliser", "inne", "stor", 0], ["Silikone rundt benkeplaten", "inne", "liten", 0], ["Montere gardinstenger", "inne", "liten", 0],
    ["Bytte kjøkkenfronter", "inne", "stor", 0], ["Male dører", "inne", "stor", 0], ["Male vinduskarmer inne", "inne", "middels", 0],
    ["Slipe og lakke en benk eller et bord", "inne", "stor", 0], ["Rydde opp etter oppussingen", "inne", "middels", 0], ["Kjøpe materialer til neste prosjekt", "inne", "middels", 0]
  ] },
  { navn: "Sikkerhet", ikon: "🧯", liste: [
    ["Teste røykvarslerne", "inne", "liten", 30], ["Bytte batteri i røykvarslerne", "inne", "liten", 0], ["Sjekke brannslukkeren", "inne", "liten", 0],
    ["Gå gjennom rømningsveiene", "inne", "liten", 0], ["Fylle på førstehjelpsskrinet", "inne", "liten", 0], ["Sjekke komfyrvakten", "inne", "liten", 0],
    ["Lage et beredskapslager", "inne", "middels", 0], ["Sjekke at du har lommelykt og batterier", "inne", "liten", 0]
  ] },
  { navn: "Papirer og økonomi", ikon: "🗂️", liste: [
    ["Betale regninger", "inne", "liten", 30], ["Gå gjennom abonnementer", "inne", "liten", 0], ["Sammenligne strømavtaler", "inne", "liten", 0],
    ["Sjekke forsikringene", "inne", "middels", 0], ["Rydde i e-posten", "inne", "middels", 0], ["Ta sikkerhetskopi av bildene", "inne", "liten", 30],
    ["Bytte gamle passord", "inne", "middels", 0], ["Sjekke skattemeldingen", "inne", "middels", 0], ["Fornye passet", "inne", "liten", 0],
    ["Legge inn bankfilene i Pengeplanleggeren", "inne", "liten", 30], ["Sette opp budsjett", "inne", "middels", 0]
  ] },
  { navn: "Bil", ikon: "🚗", liste: [
    ["Vaske bilen", "ute", "middels", 0], ["Støvsuge bilen", "ute", "liten", 0], ["Sjekke dekktrykket", "ute", "liten", 30],
    ["Fylle spylervæske", "ute", "liten", 0], ["Bytte dekk", "ute", "middels", 0], ["Bestille EU-kontroll", "inne", "liten", 0],
    ["Sjekke oljen", "ute", "liten", 0], ["Rydde bilen", "ute", "liten", 0], ["Vaske bilen innvendig", "ute", "middels", 0], ["Bestille service på bilen", "inne", "liten", 0]
  ] },
  { navn: "Hage og plen", ikon: "🌱", liste: [
    ["Klippe plenen", "ute", "middels", 7], ["Luke bedene", "ute", "middels", 0], ["Vanne blomstene", "ute", "liten", 0],
    ["Beskjære busker", "ute", "stor", 0], ["Rake løv", "ute", "middels", 0], ["Plante blomster", "ute", "middels", 0],
    ["Gjødsle plenen", "ute", "liten", 0], ["Kalke plenen", "ute", "liten", 0], ["Så gress der det er bart", "ute", "liten", 0],
    ["Sette ut hagemøblene", "ute", "middels", 0], ["Ta inn hagemøblene", "ute", "middels", 0], ["Klippe hekken", "ute", "stor", 0],
    ["Tømme komposten", "ute", "middels", 0], ["Ta inn blomsterpotter for vinteren", "ute", "liten", 0], ["Rydde i redskapsboden", "ute", "middels", 0]
  ] },
  { navn: "Ute og fasade", ikon: "🏡", liste: [
    ["Rense takrennene", "ute", "middels", 0], ["Vaske vinduer ute", "ute", "middels", 0], ["Beise terrassen", "ute", "stor", 0],
    ["Vaske terrassen", "ute", "middels", 0], ["Spyle fliser og innkjørsel", "ute", "middels", 0], ["Male gjerdet", "ute", "stor", 0],
    ["Se over taket for løse takstein", "ute", "middels", 0], ["Feie trappa og inngangen", "ute", "liten", 7], ["Strø trappa", "ute", "liten", 0],
    ["Måke snø", "ute", "middels", 0], ["Rydde garasjen", "ute", "stor", 0], ["Bytte lyspære i utelyset", "ute", "liten", 0],
    ["Male vinduskarmer ute", "ute", "stor", 0], ["Stable ved", "ute", "middels", 0], ["Vaske husveggen", "ute", "stor", 0], ["Rense sluk og avløp ute", "ute", "liten", 0]
  ] },
  { navn: "Barn og familie", ikon: "🧸", liste: [
    ["Rydde barnerommet", "inne", "middels", 0], ["Sortere barneklær som er for små", "inne", "middels", 0], ["Planlegge bursdag", "inne", "middels", 0],
    ["Lage fotobok", "inne", "stor", 0], ["Kjøpe gave til neste bursdag", "inne", "liten", 0], ["Rydde og sortere leker", "inne", "middels", 0]
  ] }
];

const fNokkel = t => String(t).trim().toLowerCase();
function erSkjult(t) { return state.skjultForslag.includes(fNokkel(t)); }
function paListen(t) { const k = fNokkel(t); return state.oppgaver.some(o => !o.ferdig && fNokkel(o.tekst) === k); }

// De korte forslagene i Oppgaver-fanen: først de faste, så fra den store listen.
function forslagFor(sted, antall) {
  const ut = [], sett = new Set();
  const legg = (t, s, str, gj) => { const k = fNokkel(t); if (sett.has(k) || erSkjult(t) || state.oppgaver.some(o => fNokkel(o.tekst) === k)) return; sett.add(k); ut.push([t, s, str, gj || 0]); };
  FORSLAG[sted].forEach(t => legg(t, sted, "middels"));
  FORSLAGBANK.forEach(g => g.liste.forEach(([t, s, str, gj]) => { if (s === sted) legg(t, s, str, gj); }));
  return ut.slice(0, antall);
}
function forslagChip(t, sted, str, ekstra) {
  return `<span class="fchip"><button type="button" ${ekstra || `data-a="forslag" data-sted="${sted}" data-str="${str}"`} data-tekst="${esc(t)}">+ ${esc(t)}</button><button type="button" class="fchip-x" data-a="skjulForslag" data-tekst="${esc(t)}" aria-label="Aldri foreslå «${esc(t)}»" title="Aldri foreslå denne">✕</button></span>`;
}
HANDLING.skjulForslag = b => {
  const k = fNokkel(b.dataset.tekst);
  if (!state.skjultForslag.includes(k)) state.skjultForslag.push(k);
  lagre(); render();
  visToast("«" + b.dataset.tekst + "» blir ikke foreslått igjen. Du kan hente den tilbake under «Se flere forslag».");
};
HANDLING.flereForslag = b => fdApne(b.dataset.sted || "alle");

/* ---------------- Vinduet med mange forslag ---------------- */

let fd = null;                                   // <dialog>
const fdTilstand = { sted: "alle", sok: "", valgt: new Map() };   // valgt: nøkkel -> størrelse

// Alle forslag med gruppe, også sesongforslagene for denne måneden (de får frist i slutten av måneden).
function fdGrupper() {
  const grupper = [];
  if (typeof sesongForslag === "function") {
    const idag = iDag(), ses = sesongForslag(idag);
    const frist = iso(new Date(idag.getFullYear(), idag.getMonth() + 1, 0));
    if (ses.length) grupper.push({ navn: "Denne måneden", ikon: SESONG_IKON[idag.getMonth()], liste: ses.map(([t, s, str]) => [t, s, str, 0, frist]) });
  }
  grupper.push({ navn: "Vanlige", ikon: "⭐", liste: [...FORSLAG.inne.map(t => [t, "inne", "middels", 0]), ...FORSLAG.ute.map(t => [t, "ute", "middels", 0])] });
  return grupper.concat(FORSLAGBANK);
}
function fdAlle() {
  const m = new Map();
  fdGrupper().forEach(g => g.liste.forEach(x => { if (!m.has(fNokkel(x[0]))) m.set(fNokkel(x[0]), x); }));
  return m;
}
// Navnet slik det er skrevet, også for sesongforslag fra andre måneder.
function fdNavn(alle, k) {
  if (alle.has(k)) return alle.get(k)[0];
  const ses = typeof SESONG !== "undefined" ? SESONG.flat().find(([t]) => fNokkel(t) === k) : null;
  return ses ? ses[0] : k.charAt(0).toUpperCase() + k.slice(1);
}
function fdApne(sted) {
  if (!fd) {
    fd = document.createElement("dialog");
    fd.className = "fdialog";
    fd.setAttribute("aria-labelledby", "fd-tittel");
    document.body.appendChild(fd);
    fd.addEventListener("click", fdKlikk);
    fd.addEventListener("input", e => { if (e.target.dataset.fd === "sok") { fdTilstand.sok = e.target.value; fdListe(); } });
    fd.addEventListener("change", e => {
      if (e.target.dataset.fd !== "velg") return;
      const k = e.target.dataset.k, x = fdAlle().get(k);
      if (e.target.checked && x) fdTilstand.valgt.set(k, x[2]); else fdTilstand.valgt.delete(k);
      fdListe();
    });
    fd.addEventListener("close", () => document.documentElement.classList.remove("fd-aapen"));
    // Trykk utenfor boksen lukker
    fd.addEventListener("mousedown", e => { if (e.target === fd) fd.close(); });
  }
  fdTilstand.sted = sted || "alle";
  fdTilstand.sok = "";
  fdTilstand.valgt = new Map();
  fd.innerHTML = `<div class="fd-boks">
    <div class="fd-topp"><h2 id="fd-tittel">💡 Forslag til oppgaver</h2><button type="button" class="ikon" data-fd="lukk" aria-label="Lukk" autofocus>✕</button></div>
    <div class="fd-verktoy">
      <input class="felt" type="search" data-fd="sok" placeholder="Søk, f.eks. «bad» eller «male»" aria-label="Søk i forslagene">
      <div class="fd-filter" role="group" aria-label="Vis">${[["alle", "Alle"], ["inne", "🏠 Inne"], ["ute", "🌳 Ute"]].map(([v, t]) =>
        `<button type="button" data-fd="sted" data-v="${v}" aria-pressed="${v === fdTilstand.sted}">${t}</button>`).join("")}</div>
    </div>
    <div class="fd-liste"></div>
    <div class="fd-bunn"><button type="button" class="knapp primar" data-fd="legg"></button></div>
  </div>`;
  fdListe();
  document.documentElement.classList.add("fd-aapen");
  fd.showModal();
  fd.querySelector(".fd-liste").scrollTop = 0;
}
function fdListe() {
  const boks = fd.querySelector(".fd-liste"), topp = boks.scrollTop;
  const q = fNokkel(fdTilstand.sok), st = fdTilstand.sted, sett = new Set();
  const radValg = (k, v) => `<span class="m-valg">${Object.keys(STORRELSE).map(s => `<button type="button" data-fd="str" data-k="${esc(k)}" data-s="${s}" aria-pressed="${s === v}">${STORRELSE[s].navn}</button>`).join("")}</span>`;
  let html = "";
  for (const g of fdGrupper()) {
    const rader = g.liste.filter(([t, s, , , frist]) => {
      const k = fNokkel(t);
      if (sett.has(k) || erSkjult(t) || (st !== "alle" && s !== st) || (q && !k.includes(q) && !fNokkel(g.navn).includes(q))) return false;
      sett.add(k); return true;
    });
    if (!rader.length) continue;
    html += `<section class="fd-gruppe"><h3>${g.ikon} ${esc(g.navn)}</h3><ul>${rader.map(([t, s, str, gj, frist]) => {
      const k = fNokkel(t), brukt = paListen(t), valgt = fdTilstand.valgt.get(k);
      const meta = [s === "ute" ? "🌳 Ute" : "🏠 Inne", STORRELSE[str].navn, gj ? GJENTA[gj].toLowerCase() : "", frist ? "frist i slutten av måneden" : ""].filter(Boolean).join(" · ");
      return `<li class="fd-rad ${valgt ? "valgt" : ""} ${brukt ? "brukt" : ""}">
        <label><input type="checkbox" data-fd="velg" data-k="${esc(k)}" ${valgt ? "checked" : ""} ${brukt ? "disabled" : ""}>
          <span><b>${esc(t)}</b><small>${brukt ? "✓ Står allerede på listen" : meta}</small></span></label>
        <button type="button" class="fd-skjul" data-fd="skjul" data-k="${esc(k)}" aria-label="Aldri foreslå «${esc(t)}»" title="Aldri foreslå denne">✕</button>
        ${valgt ? `<div class="fd-tid"><span class="svak liten">Tid:</span>${radValg(k, valgt)}</div>` : ""}
      </li>`;
    }).join("")}</ul></section>`;
  }
  if (!html) html = `<p class="svak fd-tom">Ingen forslag passer${q ? ` «${esc(fdTilstand.sok)}»` : ""}.</p>`;
  const skjulte = state.skjultForslag;
  if (skjulte.length) {
    const alle = fdAlle();
    html += `<details class="fd-skjulte"><summary>Skjulte forslag (${skjulte.length})</summary><ul>${skjulte.map(k =>
      `<li><span>${esc(fdNavn(alle, k))}</span><button type="button" class="lenkeknapp" data-fd="vis" data-k="${esc(k)}">Vis igjen</button></li>`).join("")}</ul></details>`;
  }
  const aapne = boks.querySelector(".fd-skjulte[open]");
  boks.innerHTML = html;
  if (aapne && boks.querySelector(".fd-skjulte")) boks.querySelector(".fd-skjulte").open = true;
  boks.scrollTop = topp;
  const n = fdTilstand.valgt.size, k = fd.querySelector("[data-fd=legg]");
  k.disabled = !n;
  k.textContent = n ? `➕ Legg til ${n} ${n === 1 ? "oppgave" : "oppgaver"}` : "Velg oppgavene du vil ha";
}
function fdKlikk(e) {
  const b = e.target.closest("[data-fd]");
  if (!b || b.tagName === "INPUT") return;
  const t = fdTilstand, k = b.dataset.k;
  switch (b.dataset.fd) {
    case "lukk": fd.close(); break;
    case "sted":
      t.sted = b.dataset.v;
      fd.querySelectorAll("[data-fd=sted]").forEach(x => x.setAttribute("aria-pressed", x === b));
      fd.querySelector(".fd-liste").scrollTop = 0;
      fdListe();
      break;
    case "str": t.valgt.set(k, b.dataset.s); fdListe(); break;
    case "skjul":
      if (!state.skjultForslag.includes(k)) state.skjultForslag.push(k);
      t.valgt.delete(k);
      lagre(); fdListe(); render();
      break;
    case "vis":
      state.skjultForslag = state.skjultForslag.filter(x => x !== k);
      lagre(); fdListe(); render();
      break;
    case "legg": {
      const alle = fdAlle(), naa = Date.now();
      let n = 0;
      [...t.valgt].forEach(([key, str], i) => {
        const x = alle.get(key);
        if (!x || paListen(x[0])) return;
        state.oppgaver.push({ id: nyId(), tekst: x[0], sted: x[1], str: STORRELSE[str] ? str : x[2], frist: x[4] || null, gjenta: x[3] || 0,
          viktig: false, laget: naa + i, neste: null, gjort: null, ferdig: false });
        n++;
      });
      fd.close();
      lagre(); render();
      visToast(`${n} ${n === 1 ? "oppgave er" : "oppgaver er"} lagt til. De er med i planen nå.`);
      break;
    }
  }
}
