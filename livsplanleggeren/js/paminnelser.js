/* ============================================================
   Smarte påminnelser og sesongoppgaver

   Livsplanleggeren holder selv styr på det som er lett å glemme, ut
   fra det den vet fra de andre delene:
     - matplan for denne og neste uke (Matplan), og handledagen
     - bankfilene for forrige måned og budsjettet (Pengeplanleggeren)
     - frister, avtaler og bursdager, og når barnet kommer
     - fint vær for uteoppgaver, ukesgjennomgang og sesongoppgaver
   Påminnelsene forsvinner av seg selv når det er gjort (matplanen
   finnes, måneden er lagt inn), og kan krysses av eller utsettes.
   Antallet vises på «I dag» i menyen.
   ============================================================ */

// [tekst, sted, størrelse] per måned. Typiske ting for et hjem i Norge.
const SESONG = [
  [["Rydde bort julepynten", "inne", "middels"], ["Sjekke strøsand og snøskuffe", "ute", "liten"], ["Lage budsjett for året", "inne", "middels"]],
  [["Rense filteret i kjøkkenviften", "inne", "liten"], ["Planlegge sommerferien", "inne", "liten"], ["Gå gjennom abonnementer og forsikringer", "inne", "liten"]],
  [["Sjekke sykkelen før våren", "ute", "middels"], ["Rydde i boden", "inne", "stor"], ["Sortere klær som er blitt for små", "inne", "middels"]],
  [["Bytte til sommerdekk", "ute", "middels"], ["Rake plenen", "ute", "middels"], ["Vaske vinduer", "inne", "stor"]],
  [["Klippe plenen første gang", "ute", "middels"], ["Sette ut hagemøblene", "ute", "middels"], ["Vaske terrassen", "ute", "stor"]],
  [["Olje eller beise terrassen", "ute", "stor"], ["Sjekke at grillen er klar", "ute", "liten"], ["Planlegge ferien med barnet", "inne", "liten"]],
  [["Vanne og luke bedene", "ute", "liten"], ["Rydde garasjen", "ute", "stor"], ["Sjekke reiseforsikringen", "inne", "liten"]],
  [["Avfrost fryseren", "inne", "middels"], ["Sjekke klær og utstyr før skole- og barnehagestart", "inne", "middels"], ["Høste og rydde i hagen", "ute", "middels"]],
  [["Rense takrennene", "ute", "middels"], ["Sjekke brannslukkeren", "inne", "liten"], ["Bestille time for dekkskift", "inne", "liten"]],
  [["Bytte til vinterdekk", "ute", "middels"], ["Ta inn hagemøblene", "ute", "middels"], ["Rake løv", "ute", "middels"], ["Tømme og ta inn hageslangen", "ute", "liten"]],
  [["Rense filteret i varmepumpen", "inne", "liten"], ["Planlegge julegaver", "inne", "liten"], ["Sjekke lys og batterier i bilen", "ute", "liten"]],
  [["Bytte batteri i røykvarslerne (1. desember)", "inne", "liten"], ["Teste røykvarslerne", "inne", "liten"], ["Kjøpe julegaver i god tid", "inne", "middels"]]
];
const SESONG_IKON = ["❄️", "❄️", "🌱", "🌱", "🌱", "☀️", "☀️", "☀️", "🍂", "🍂", "🍂", "❄️"];

function mandagFor(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
function ukeNr(d) { return +ukeNokkel(d).slice(-2); }
const etterMandag = wd => (wd + 6) % 7;   // mandag = 0 … søndag = 6
function mndKey(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); }
function kr(n) { return Math.round(n).toLocaleString("nb-NO").replace(/ /g, " ") + " kr"; }

function sesongForslag(d) {
  d = d || iDag();
  const finnes = new Set(state.oppgaver.filter(o => !o.ferdig || (o.gjort && LIVSPLAN.dagerMellom(fraIso(o.gjort), d) < 200)).map(o => o.tekst.toLowerCase()));
  const skjult = new Set(state.skjultForslag || []);   // «aldri foreslå»
  return SESONG[d.getMonth()].filter(([t]) => !finnes.has(t.toLowerCase()) && !skjult.has(t.toLowerCase()));
}

// Uken ukesgjennomgangen gjelder: neste uke fra torsdag, ellers denne.
function gjennomgangUke() {
  const idag = iDag();
  return etterMandag(idag.getDay()) >= 3 ? pluss(mandagFor(idag), 7) : mandagFor(idag);
}

function lagPaminnelser(plan) {
  const ut = [], idag = iDag(), dIso = iso(idag), wd = idag.getDay(), I = state.innst;
  const mp = matplan();
  const denne = mandagFor(idag), neste = pluss(denne, 7);
  const harUke = m => !!(mp && mp.weeks && mp.weeks[ukeNokkel(m)]);

  // Matplan
  if (!harUke(denne) && etterMandag(wd) < 5) {
    ut.push({ id: "mat-" + ukeNokkel(denne), pri: 2, ikon: "🍽️", tekst: "Ingen matplan for denne uken",
      under: "Lag den nå, så får du middager fra ukens tilbud og en ferdig handleliste.", lenke: { tekst: "Lag matplan", href: "/matplan/?uke=" + iso(denne) } });
  }
  if (etterMandag(wd) >= etterMandag(I.matplanDag) && !harUke(neste)) {
    ut.push({ id: "mat-" + ukeNokkel(neste), pri: 3, ikon: "🍽️", tekst: `Lag matplan for neste uke (uke ${ukeNr(neste)})`,
      under: "Kundeavisene for neste uke kommer nå, så middagene kan bygges på de nye tilbudene.", lenke: { tekst: "Lag matplan", href: "/matplan/?uke=" + iso(neste) } });
  }
  if (wd === I.handledag) {
    const uke = etterMandag(wd) >= etterMandag(I.matplanDag) && harUke(neste) ? neste : denne;
    if (harUke(uke)) ut.push({ id: "handle-" + dIso, pri: 2, ikon: "🛒", tekst: "Handledag i dag",
      under: "Handle etter handlelisten fra Matplan, så slipper du ekstra turer i butikken.", lenke: { tekst: "Handlelisten", href: "/matplan/?fane=handleliste&uke=" + iso(uke) } });
  }

  // Penger
  if (typeof PENGER !== "undefined") {
    const forrige = new Date(idag.getFullYear(), idag.getMonth() - 1, 1), fm = mndKey(forrige);
    if (PENGER.manglerForrige()) {
      ut.push({ id: "penger-" + fm, pri: idag.getDate() > 7 ? 3 : 2, ikon: "💰", tekst: `Last opp bankfilene for ${PENGER.forrigeNavn()}`,
        under: "Last ned transaksjonene fra banken og kortene, og legg dem inn. Da får du oversikt og sparetips.", lenke: { tekst: "Legg inn", href: "/pengeplan/#inn" } });
    } else if (!PENGER.les() && !localStorage.getItem("penger_v1") && idag.getDate() <= 15) {
      ut.push({ id: "penger-start-" + fm, pri: 0, ikon: "💰", tekst: "Få oversikt over pengene",
        under: `Legg inn ${MAANED[forrige.getMonth()]} i Pengeplanleggeren, så ser du hva pengene går til og hvor du kan spare.`, lenke: { tekst: "Kom i gang", href: "/pengeplan/" } });
    }
    const st = PENGER.les(), m = PENGER.mnd(fm);
    const usikre = PENGER.usikre ? PENGER.usikre() : 0;
    if (usikre) ut.push({ id: "penger-sp-" + usikre, pri: 1, ikon: "❓", tekst: `Pengeplanleggeren lurer på ${usikre === 1 ? "én ting" : usikre + " ting"}`,
      under: "Noen kjøp eller innbetalinger vet den ikke hva er. Svar, så blir oversikten riktig.", lenke: { tekst: "Svar", href: "/pengeplan/#oversikt" } });
    if (st && PENGER.mnder().length && !Object.keys(st.budsjett || {}).length) {
      ut.push({ id: "budsjett-start", pri: 0, ikon: "🧮", tekst: "Sett opp et budsjett",
        under: "Pengeplanleggeren lager det for deg ut fra det du faktisk bruker, og viser hva som skal til for å spare.", lenke: { tekst: "Lag budsjett", href: "/pengeplan/#budsjett" } });
    }
    if (st && m && st.budsjett) {
      const over = Object.keys(st.budsjett).filter(k => st.budsjett[k] > 0 && (m.kat[k] || 0) > st.budsjett[k] * 1.05);
      if (over.length) {
        const sum = over.reduce((s, k) => s + m.kat[k] - st.budsjett[k], 0);
        ut.push({ id: "budsjett-" + fm, pri: 1, ikon: "⚠️", tekst: `Over budsjettet i ${MAANED[forrige.getMonth()]}`,
          under: `${over.map(k => PENGER.navn(k).toLowerCase()).join(", ")}: til sammen ${kr(sum)} over.`, lenke: { tekst: "Se sparetips", href: "/pengeplan/" } });
      }
    }
  }

  // Frister
  // (Oppgaver som hører til en bestemt dag, står i planen den dagen og trenger ikke en påminnelse i tillegg.)
  state.oppgaver.filter(o => !o.ferdig && o.frist && o.gjort !== dIso && !(o.dag && o.dag >= dIso)).forEach(o => {
    const n = LIVSPLAN.dagerMellom(idag, fraIso(o.frist));
    if (n > 1) return;
    ut.push({ id: "frist-" + o.id + "-" + o.frist, pri: n < 0 ? 4 : 3, ikon: n < 0 ? "⏰" : "📌",
      tekst: (n < 0 ? "Fristen har gått ut: " : n === 0 ? "Frist i dag: " : "Frist i morgen: ") + o.tekst, knapp: { tekst: "✓ Gjort", a: "ferdig", id: o.id } });
  });

  // Avtaler og bursdager
  if (typeof kommendeAvtaler === "function") kommendeAvtaler(idag, Math.max(I.bursdagVarsel, 1)).forEach(({ a, d }) => {
    const n = LIVSPLAN.dagerMellom(idag, d);
    if (a.type === "bursdag") {
      if (n > I.bursdagVarsel) return;
      ut.push({ id: "bursdag-" + a.id + "-" + d.getFullYear(), pri: n <= 1 ? 3 : 1, ikon: "🎂",
        tekst: n === 0 ? `${a.tittel} har bursdag i dag!` : `${a.tittel} har bursdag ${dagTekst(d)}`,
        under: n > 1 ? "Tid for å finne en gave?" : "", lenke: n > 1 ? { tekst: "Ønskelister", href: "https://onskeliste.skuff.no/" } : null });
    } else if (n === 1) {
      ut.push({ id: "avtale-" + a.id + "-" + iso(d), pri: 2, ikon: "📌", tekst: `I morgen: ${a.tittel}${a.tid ? " kl. " + a.tid : ""}` });
    }
  });

  // Barnet kommer
  if (LIVSPLAN.status(pluss(idag, 1), state).barn && !LIVSPLAN.status(idag, state).barn) {
    ut.push({ id: "barn-" + iso(pluss(idag, 1)), pri: 1, ikon: "👧", tekst: `${barnNavn()} kommer i morgen`,
      under: "Morgendagen får bare små oppgaver, og middagen kan være enkel." });
  }

  // Fint vær i morgen
  const m1 = plan.dager[1];
  if (m1 && m1.fint && m1.oppg.some(x => x.o.sted === "ute")) {
    ut.push({ id: "vaer-" + m1.iso, pri: 1, ikon: "☀️", tekst: "Fint vær i morgen",
      under: "Planen har lagt " + m1.oppg.filter(x => x.o.sted === "ute").map(x => x.o.tekst).join(", ") + " til i morgen." });
  }

  // Ukesgjennomgang
  const gUke = gjennomgangUke();
  if (etterMandag(wd) >= etterMandag(I.gjennomgangDag) && state.gjennomgang !== iso(gUke)) {
    ut.push({ id: "gjennomgang-" + iso(gUke), pri: 2, ikon: "🧭", tekst: `Planlegg uke ${ukeNr(gUke)}`,
      under: "Ett trykk, så går jeg gjennom kalenderen, avtalene og oppgavene for deg.",
      knapp: typeof HANDLING.planleggUken === "function" ? { tekst: "✨ Planlegg uken for meg", a: "planleggUken", id: "" } : null, lenke: typeof HANDLING.planleggUken === "function" ? null : { tekst: "Start", href: "#uke" } });
  }

  // Autopiloten (reglene brukeren har slått på)
  if (typeof apPaminnelser === "function") ut.push(...apPaminnelser(dIso));

  // Sesong
  const ses = sesongForslag(idag);
  if (ses.length && idag.getDate() <= 15) {
    ut.push({ id: "sesong-" + mndKey(idag), pri: 0, ikon: SESONG_IKON[idag.getMonth()], tekst: `${ses.length} ting som hører ${MAANED[idag.getMonth()]} til`,
      under: ses.map(x => x[0]).join(", "), lenke: { tekst: "Se forslagene", href: "#oppgaver" } });
  }

  return ut.filter(p => { const v = state.paminnelser[p.id]; return !v || (v !== "ferdig" && v <= dIso); })
    .sort((a, b) => b.pri - a.pri);
}

function paminnelseKort(plan) {
  const liste = lagPaminnelser(plan);
  if (!liste.length) return "";
  // De viktigste vises, resten ligger bak «Vis flere» så kortet ikke blir for langt.
  const linje = p => `
    <li>
      <span class="h-ikon">${p.ikon}</span>
      <div class="h-tekst"><b>${esc(p.tekst)}</b>${p.under ? `<small>${esc(p.under)}</small>` : ""}
        <div class="h-knapper">
          ${p.lenke ? `<a class="knapp liten-knapp primar" href="${esc(p.lenke.href)}">${esc(p.lenke.tekst)}</a>` : ""}
          ${p.knapp ? `<button type="button" class="knapp liten-knapp primar" data-a="${p.knapp.a}" data-id="${esc(p.knapp.id)}">${esc(p.knapp.tekst)}</button>` : ""}
          <button type="button" class="knapp liten-knapp" data-a="pSenere" data-p="${esc(p.id)}">I morgen</button>
          <button type="button" class="knapp liten-knapp" data-a="pFerdig" data-p="${esc(p.id)}" aria-label="Fjern">✓</button>
        </div>
      </div>
    </li>`;
  const vis = liste.length > 5 ? 4 : liste.length;
  return `<section class="kort husk"><h2>🔔 Husk <span class="svak">${liste.length}</span></h2><ul class="husk-liste">${liste.slice(0, vis).map(linje).join("")}</ul>
    ${liste.length > vis ? `<details class="husk-mer"><summary>Vis ${liste.length - vis} til</summary><ul class="husk-liste">${liste.slice(vis).map(linje).join("")}</ul></details>` : ""}</section>`;
}

function ryddPaminnelser() {
  const k = Object.keys(state.paminnelser);
  if (k.length > 80) k.slice(0, k.length - 80).forEach(x => delete state.paminnelser[x]);
}
HANDLING.pFerdig = b => { state.paminnelser[b.dataset.p] = "ferdig"; ryddPaminnelser(); lagre(); render(); };
HANDLING.pSenere = b => { state.paminnelser[b.dataset.p] = iso(pluss(iDag(), 1)); ryddPaminnelser(); lagre(); render(); visToast("Du blir minnet på det i morgen."); };

// Antallet påminnelser vises i menyen nederst, også i Matplan og Pengeplanleggeren.
function oppdaterMerke() {
  try {
    localStorage.setItem("lpl_merke", String(lagPaminnelser(lagPlan()).length));
    if (window.LPL_MENY) LPL_MENY.oppdater();
  } catch (e) {}
}

// Forslagene for måneden i Oppgaver-fanen
function sesongBoks() {
  const idag = iDag(), ses = sesongForslag(idag);
  if (!ses.length) return "";
  const slutt = iso(new Date(idag.getFullYear(), idag.getMonth() + 1, 0));
  return `<section class="kort sesong"><h2>${SESONG_IKON[idag.getMonth()]} Forslag for ${MAANED[idag.getMonth()]}</h2>
    <p class="svak liten">Ting som pleier å høre denne tiden til. Trykk for å legge dem til, med frist i slutten av måneden.</p>
    <div class="forslag">${ses.map(([t, sted, str]) => forslagChip(t, sted, str, `data-a="sesong" data-sted="${sted}" data-str="${str}" data-frist="${slutt}"`)).join("")}</div>
    <button type="button" class="knapp flere-forslag" data-a="flereForslag">💡 Se flere forslag</button>
  </section>`;
}
HANDLING.sesong = b => {
  state.oppgaver.push({ id: nyId(), tekst: b.dataset.tekst, sted: b.dataset.sted, str: b.dataset.str, frist: b.dataset.frist, gjenta: 0,
    viktig: false, laget: Date.now(), neste: null, gjort: null, ferdig: false });
  lagre(); render();
  visToast("«" + b.dataset.tekst + "» er lagt til i planen.");
};
