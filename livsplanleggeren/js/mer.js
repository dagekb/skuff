/* ============================================================
   Mer: ukesgjennomgang, avslutt dagen, statistikk, «Mer»-fanen,
   friskhet for gjentatte oppgaver, kalendereksport og sikkerhetskopi.
   ============================================================ */

/* ---------------- Ukesgjennomgang ---------------- */

// Fem minutter i uken (søndag som standard): sjekk dagene, matplanen, oppgavene og pengene for uken som kommer.
function gjennomgangKort(plan) {
  const uke = gjennomgangUke(), mIso = iso(uke), ferdig = state.gjennomgang === mIso;
  const wd = iDag().getDay(), tid = etterMandag(wd) >= etterMandag(state.innst.gjennomgangDag);
  const dager = Array.from({ length: 7 }, (_, i) => pluss(uke, i));
  const mp = matplan(), harMat = !!(mp && mp.weeks && mp.weeks[ukeNokkel(uke)]);
  const iPlan = plan.dager.filter(dg => dg.iso >= mIso && dg.iso <= iso(dager[6]));
  const antOppg = iPlan.reduce((s, dg) => s + dg.oppg.length, 0);
  const forrigeUke = pluss(uke, -7), fUkeTekst = iso(forrigeUke) === iso(mandagFor(iDag())) ? "denne uken" : "forrige uke";
  const vaneLinjer = state.vaner.map(v => `${v.ikon} ${vaneUke(v, forrigeUke)}/${v.maal}`).join(" · ");
  const sjekk = (ok, tekst) => `<li class="${ok ? "ok" : ""}"><span>${ok ? "✓" : "○"}</span><div>${tekst}</div></li>`;

  const innhold = `
    <p class="svak liten">Trykk ✨ over, så er uken ferdig planlagt. Vil du se over selv, tar det fem minutter:</p>
    <h3>1. Dagene</h3>
    <div class="gj-dager">${dager.map(d => {
      const st = LIVSPLAN.status(d, state), l = typeof avtalerFor === "function" ? avtalerFor(d) : [];
      return `<div class="gj-dag ${st.barn ? "barn" : ""} ${st.borte ? "borte" : st.besok ? "besok" : ""}"><b>${UKEDAG_KORT[d.getDay()]}</b><small>${d.getDate()}.</small>
        ${statusKnapper({ iso: iso(d), st }, true)}
        <span class="gj-avt">${l.map(a => a.type === "bursdag" ? "🎂" : "📌").join("")}</span></div>`;
    }).join("")}</div>
    <p class="svak liten">Trykk 👧, 🧳 eller ☕ (besøk) for dagene som ikke stemmer. <button type="button" class="lenkeknapp" data-a="nyAvtale" data-dato="${mIso}">+ Legg inn en avtale</button></p>
    <h3>2. Sjekkliste</h3>
    <ul class="sjekkliste">
      ${sjekk(harMat, harMat ? "Matplanen er klar." : `Ingen matplan ennå. <a href="/matplan/?uke=${mIso}">Lag matplan for uke ${ukeNr(uke)}</a>`)}
      ${sjekk(true, `${antOppg} oppgaver er lagt på uken${plan.venter.length ? `, og ${plan.venter.length} venter. <button type="button" class="lenkeknapp" data-a="fane" data-fane="oppgaver">Se oppgavene</button>` : "."}`)}
      ${typeof PENGER !== "undefined" && PENGER.manglerForrige() ? sjekk(false, `Bankfilene for ${PENGER.forrigeNavn()} er ikke lagt inn. <a href="/pengeplan/#inn">Legg dem inn</a>`) : ""}
      ${state.vaner.length ? sjekk(true, "Vanene " + fUkeTekst + ": " + vaneLinjer) : ""}
    </ul>
    <div class="knapper"><button type="button" class="knapp primar" data-a="gjFerdig" data-uke="${mIso}">✓ Uke ${ukeNr(uke)} er planlagt</button></div>`;

  if (tid && !ferdig) return `<section class="kort gjennomgang"><h2>🧭 Planlegg uke ${ukeNr(uke)}</h2>${innhold}</section>`;
  return `<details class="kort gjennomgang"><summary>🧭 Ukesgjennomgang${ferdig ? ` <span class="svak">· uke ${ukeNr(uke)} er planlagt ✓</span>` : ""}</summary>${innhold}</details>`;
}
HANDLING.gjFerdig = b => { state.gjennomgang = b.dataset.uke; lagre(); render(); visToast("Flott! Uken er planlagt."); };

/* ---------------- Avslutt dagen ---------------- */

// Om kvelden: hva ble gjort, flytt resten, og skriv et kort notat. (Inspirert av «shutdown»-rutinen i Sunsama.)
function kveldKort(plan) {
  const dg = plan.dager[0];
  if (new Date().getHours() < 17 || dg.st.borte) return "";
  const m = state.dager[dg.iso] || {}, gjort = dg.ferdige.length, igjen = dg.oppg.length;
  const vaner = state.vaner.filter(v => v.logg.includes(dg.iso)).length;
  return `<section class="kort kveld"><h2>🌙 Avslutt dagen</h2>
    <p>${gjort ? `Du fikk gjort ${gjort} ${gjort === 1 ? "oppgave" : "oppgaver"} i dag${vaner ? ` og ${vaner} ${vaner === 1 ? "vane" : "vaner"}` : ""}. Godt jobba!` : vaner ? `Du holdt ${vaner} ${vaner === 1 ? "vane" : "vaner"} i dag.` : "En rolig dag. Det trengs også."}</p>
    ${igjen ? `<p class="svak">${igjen} ${igjen === 1 ? "oppgave ble" : "oppgaver ble"} ikke gjort. <button type="button" class="knapp liten-knapp" data-a="flyttRest">Flytt til senere</button></p>` : ""}
    <label class="blokk">Notat for dagen
      <textarea class="felt" data-c="notat" rows="2" maxlength="300" placeholder="Hva gikk bra? Noe du vil huske?">${esc(m.notat || "")}</textarea></label>
  </section>`;
}
HANDLING.flyttRest = () => {
  const plan = lagPlan(), idag = iso(iDag());
  plan.dager[0].oppg.forEach(({ o }) => { const h = dagListe(idag, "hoppet"); if (!h.includes(o.id)) h.push(o.id); });
  state.dager[idag].ekstra = [];
  ryddDag(idag);
  lagre(); render();
  visToast("Flyttet. Planen har funnet nye dager til dem.");
};
ENDRING.notat = el => {
  const idag = iso(iDag()), m = state.dager[idag] = state.dager[idag] || {};
  m.notat = el.value.trim().slice(0, 300);
  if (!m.notat) delete m.notat;
  ryddDag(idag);
  lagre();
  visToast("Notatet er lagret.");
  return true;
};

/* ---------------- Statistikk ---------------- */

function statistikkKort() {
  if (!state.logg.length) return "";
  const idag = iDag(), uker = [];
  for (let i = 7; i >= 0; i--) {
    const m = pluss(mandagFor(idag), -7 * i), s = iso(m), e = iso(pluss(m, 6));
    uker.push({ m, n: state.logg.filter(x => x.d >= s && x.d <= e).length });
  }
  const maks = Math.max(1, ...uker.map(u => u.n));
  const tell = {};
  state.logg.filter(x => x.d >= iso(pluss(idag, -90))).forEach(x => { tell[x.t] = (tell[x.t] || 0) + 1; });
  const topp = Object.entries(tell).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const snitt = uker.slice(0, 7).reduce((s, u) => s + u.n, 0) / 7;
  return `<section class="kort stat"><h2>📊 Det du har fått gjort</h2>
    <div class="soyler" role="img" aria-label="Oppgaver gjort per uke, de siste åtte ukene">${uker.map((u, i) => `
      <div class="soyle ${i === uker.length - 1 ? "naa" : ""}"><b>${u.n || ""}</b><i style="height:${Math.round(u.n / maks * 100)}%"></i><small>${i === uker.length - 1 ? "nå" : "u" + ukeNr(u.m)}</small></div>`).join("")}</div>
    <p class="svak liten">${uker[7].n} oppgaver denne uken. Snittet de siste sju ukene er ${String(Math.round(snitt * 10) / 10).replace(".", ",")}.${topp.length ? " Oftest gjort: " + topp.map(([t, n]) => `${esc(t)} (${n})`).join(", ") + "." : ""}</p>
  </section>`;
}

/* ---------------- Friskhet for gjentatte oppgaver ---------------- */

// Som i Tody: hvor «moden» en gjentatt oppgave er. Grønn rett etter at den er gjort, rød når den er over tiden.
function friskhet(o) {
  if (!(o.gjenta > 0) || !o.gjort) return "";
  const dager = LIVSPLAN.dagerMellom(fraIso(o.gjort), iDag()), andel = Math.min(1.2, dager / o.gjenta);
  const klasse = andel >= 1 ? "rod" : andel >= 0.7 ? "gul" : "gronn";
  return `<span class="friskhet ${klasse}" title="Gjort for ${dager} dager siden"><i style="width:${Math.min(100, Math.round(andel * 100))}%"></i></span>`;
}

/* ---------------- Fane: Mer ---------------- */

// Innlogging: én for hele Livsplanleggeren og ønskelisten (se konto.js)
function kontoKort() {
  const i = typeof SKY !== "undefined" && SKY.info ? SKY.info() : { status: "ute" };
  if (i.status === "henter") return "";
  if (i.status === "ute") return `<section class="kort konto"><h2>👤 Logg inn</h2>
    <p>Logg inn én gang, så lagres dagene, matplanen og pengene i databasen og følger deg på alle enhetene dine. Du forblir innlogget.</p>
    <div class="knapper"><button type="button" class="knapp primar" data-konto="inn">Logg inn</button></div></section>`;
  return `<section class="kort konto"><h2>👤 ${i.navn ? esc(i.navn) : "Innlogget"}</h2>
    <p class="svak">Du er logget inn i hele Livsplanleggeren og på ønskelisten, og forblir innlogget på denne enheten.</p>
    <div class="knapper"><button type="button" class="knapp" data-konto="ut">Logg ut</button></div></section>`;
}
document.addEventListener("sky-status", () => { if (aktivFane === "mer") render(); });

function visMerFane() {
  const flis = (href, ikon, navn, under, data) => `<a class="flis" href="${href}" ${data || ""}><span>${ikon}</span><b>${navn}</b><small>${under}</small></a>`;
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent), app = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  return kontoKort() + `
  <div class="fliser">
    ${flis("#mal", "🎯", "Mål og vaner", `${state.mal.length} mål · ${state.vaner.length} vaner`)}
    ${flis("#avtaler", "📅", "Avtaler og bursdager", `${state.avtaler.filter(a => a.type !== "bursdag").length} avtaler · ${state.avtaler.filter(a => a.type === "bursdag").length} bursdager`)}
    ${flis("#autopilot", "✨", "Autopilot", state.autoPause ? "Tar en pause" : state.regler.some(r => r.paa) ? `${state.regler.filter(r => r.paa).length} regler passer på` : "Regler som gjør jobben for deg")}
    ${flis("#reise", "🧳", "Reise", (x => x ? `${esc(reiseNavn(x))}, ${reiseTidTekst(x)}` : "Pakkliste og huskelister")(reiseNeste()))}
    ${flis("#overlevering", "🎒", "Overlevering", `Når ${esc(barnNavn())} kommer og drar`)}
    ${flis("#rutiner", "🌅", "Rutiner og humør", `${state.rutiner.length} ${state.rutiner.length === 1 ? "rutine" : "rutiner"} · ${Object.keys(state.humor).length} dager med humør`)}
    ${flis("#kalender", "👧", "Kalender", `Når du har ${esc(barnNavn())}, er borte eller har besøk`)}
    ${flis("#innst", "⚙️", "Innstillinger", "Tid, påminnelser og sikkerhetskopi")}
    ${flis("/matplan/", "🍽️", "Matplan", "Ukemeny og handleliste")}
    ${flis("/pengeplan/", "💰", "Penger", "Forbruk, budsjett og sparetips")}
  </div>
  ${statistikkKort()}
  <section class="kort" id="lpl-meny-valg"></section>
  <section class="kort"><h2>Andre sider</h2>
    <ul class="lenker">
      <li><a href="/tilbud/">🏷️ Tilbud <small>Ukens mattilbud med historikk</small></a></li>
      <li><a href="https://onskeliste.skuff.no/">🎁 Ønskeliste <small>Lag, del og kryss av</small></a></li>
      <li><a href="/bokstaver/">🔤 Bokstaver <small>Navn i puffete 3D-bokstaver</small></a></li>
    </ul>
  </section>
  <section class="kort"><h2>🧒 For barnet</h2>
    <ul class="lenker">
      <li><a href="/barn/">🌈 Barnas side <small>Alt for barnet på ett sted</small></a></li>
      <li><a href="/skolen/">🏫 Skolen <small>Alle fagene fra førskole til VG3, med forklaringer, øving og lærebøker</small></a></li>
      <li><a href="/tegnebrettet/">🎨 Tegnebrettet <small>Tegne og male på iPaden</small></a></li>
      <li><a href="/skriveboka/">✏️ Skriveboka <small>Skrive bokstaver og ord på iPaden</small></a></li>
      <li><a href="/gitarboka/">🎸 Gitarboka <small>Lær å spille gitar</small></a></li>
      <li><a href="/floyteboka/">🎶 Fløyteboka <small>Lær å spille blokkfløyte</small></a></li>
      <li><a href="/pianoboka/">🎹 Pianoboka <small>Lær å spille piano</small></a></li>
    </ul>
  </section>
  ${app ? "" : `<section class="kort"><h2>📱 Legg den på hjemskjermen</h2>
    <p>${iOS ? "Trykk på del-knappen <b>⬆︎</b> i Safari, og velg <b>Legg til på Hjem-skjerm</b>." : "Åpne menyen i nettleseren, og velg <b>Installer app</b> eller <b>Legg til på startskjermen</b>."}
    Da åpnes Livsplanleggeren som en egen app, med Mat og Penger i samme meny.</p></section>`}
  <section class="kort"><h2>Slik virker Livsplanleggeren</h2>
    <ul class="enkel">
      <li>🗓️ <b>Planen lager seg selv.</b> Oppgavene fordeles på dagene etter tiden du har, været, avtalene og om du har ${esc(barnNavn())}.</li>
      <li>🔔 <b>Den husker for deg:</b> matplan for neste uke, handledagen, bankfilene hver måned, frister, bursdager og sesongting.</li>
      <li>⚡ <b>Si fra hvordan du har det.</b> Med lite energi får du færre oppgaver den dagen, med mye får du flere.</li>
      <li>✨ <b>Autopiloten legger inn resten.</b> Regler som «Dagen før jeg reiser bort: legg til tømme kjøleskapet» følger kalenderen, været og maten.</li>
      <li>🧳 <b>Reiser og overleveringer</b> får pakkliste og huskelister av seg selv, ut fra dagene i kalenderen.</li>
      <li>🧭 <b>Planlegg uken med ett trykk</b> på søndag, og <b>avslutt dagen om kvelden</b>.</li>
    </ul>
  </section>`;
}
FANER.mer = visMerFane;
TITLER.mer = "Mer";

/* ---------------- Innstillinger: påminnelser, eksport og kopi ---------------- */

function innstEkstra() {
  const i = state.innst;
  const laas = typeof LAAS !== "undefined" ? LAAS.kort() : "";
  const dagvalg = (k) => `<select class="felt" data-c="innstDag" data-k="${k}">${[1, 2, 3, 4, 5, 6, 0].map(d => `<option value="${d}" ${d === i[k] ? "selected" : ""}>${stor(UKEDAG[d])}</option>`).join("")}</select>`;
  let varsling = "";
  try { if (typeof VARSLING !== "undefined" && VARSLING.kort) varsling = VARSLING.kort() || ""; } catch (e) {}
  return laas + varsling + `
  <section class="kort">
    <h2>Påminnelser</h2>
    <div class="tidrad"><span>Lag matplan for neste uke fra</span>${dagvalg("matplanDag")}</div>
    <div class="tidrad"><span>Handledag</span>${dagvalg("handledag")}</div>
    <div class="tidrad"><span>Ukesgjennomgang</span>${dagvalg("gjennomgangDag")}</div>
    <div class="tidrad"><span>Bursdager, dager før</span><select class="felt" data-c="bursdagVarsel">${[1, 3, 5, 7, 10, 14, 21].map(n => `<option ${n === i.bursdagVarsel ? "selected" : ""}>${n}</option>`).join("")}</select></div>
    <p class="svak liten">Påminnelsen om bankfilene kommer når en ny måned har begynt, så sant du bruker Pengeplanleggeren.</p>
  </section>
  <section class="kort">
    <h2>Kalenderfil (én gang)</h2>
    <p class="svak">Last ned planen for ukene framover, avtalene og bursdagene som en kalenderfil, og åpne den for å legge alt inn i Kalender-appen.</p>
    <div class="knapper"><button type="button" class="knapp" data-a="ics">📅 Last ned kalenderfil</button></div>
  </section>
  <section class="kort">
    <h2>Sikkerhetskopi</h2>
    <p class="svak">Alt lagres i nettleseren, og i databasen når du er logget inn. Du kan også ta en kopi selv.</p>
    <div class="knapper">
      <button type="button" class="knapp" data-a="eksport">⬇️ Last ned kopi</button>
      <label class="knapp">⬆️ Hent fra kopi<input type="file" accept="application/json,.json" data-c="import" hidden></label>
    </div>
  </section>`;
}
ENDRING.innstDag = el => { state.innst[el.dataset.k] = +el.value; return false; };
ENDRING.bursdagVarsel = el => { state.innst.bursdagVarsel = +el.value; return false; };

function lastNed(navn, type, tekst) {
  const url = URL.createObjectURL(new Blob([tekst], { type }));
  const a = document.createElement("a");
  a.href = url; a.download = navn;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
HANDLING.eksport = () => {
  lastNed("livsplanleggeren-" + iso(iDag()) + ".json", "application/json", JSON.stringify({ app: "livsplanleggeren", laget: new Date().toISOString(), data: state }, null, 1));
  visToast("Kopien er lastet ned.");
};
ENDRING.import = el => {
  const fil = el.files && el.files[0];
  if (!fil) return true;
  fil.text().then(t => {
    let d = JSON.parse(t);
    if (d && d.app === "livsplanleggeren") d = d.data;
    if (!d || !d.innst || !Array.isArray(d.oppgaver)) throw new Error("feil");
    if (!confirm("Erstatte alt i Livsplanleggeren med kopien?")) return;
    state = migrer(d);
    lagre(); render();
    visToast("Kopien er hentet inn.");
  }).catch(() => visToast("Fila var ikke en kopi fra Livsplanleggeren."));
  return true;
};

// .ics: planlagte oppgaver (heldag), avtaler og bursdager (hvert år)
HANDLING.ics = () => {
  const plan = lagPlan(), naa = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const dato = s => s.replace(/-/g, ""), etter = s => dato(iso(pluss(fraIso(s), 1)));
  const tekst = s => String(s).replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const linjer = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//skuff.no//Livsplanleggeren//NO", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Livsplanleggeren"];
  const hendelse = (uid, felt) => linjer.push("BEGIN:VEVENT", "UID:" + uid + "@livsplanleggeren.skuff.no", "DTSTAMP:" + naa, ...felt, "END:VEVENT");
  plan.dager.forEach(dg => dg.oppg.forEach(({ o }) => hendelse("o-" + o.id + "-" + dg.iso,
    ["DTSTART;VALUE=DATE:" + dato(dg.iso), "DTEND;VALUE=DATE:" + etter(dg.iso), "SUMMARY:" + tekst("✅ " + o.tekst), "TRANSP:TRANSPARENT"])));
  state.avtaler.forEach(a => {
    const felt = [];
    if (a.type === "bursdag") felt.push("DTSTART;VALUE=DATE:" + dato(a.dato), "DTEND;VALUE=DATE:" + etter(a.dato), "SUMMARY:" + tekst("🎂 " + a.tittel), "RRULE:FREQ=YEARLY", "TRANSP:TRANSPARENT");
    else if (a.tid) {
      const [t, m] = a.tid.split(":").map(Number), slutt = t * 60 + m + (+a.varighet || 60);
      const kl = (min) => String(Math.floor(min / 60) % 24).padStart(2, "0") + String(min % 60).padStart(2, "0") + "00";
      felt.push("DTSTART:" + dato(a.dato) + "T" + kl(t * 60 + m), "DTEND:" + (slutt >= 1440 ? etter(a.dato) : dato(a.dato)) + "T" + kl(slutt), "SUMMARY:" + tekst(a.tittel));
    } else felt.push("DTSTART;VALUE=DATE:" + dato(a.dato), "DTEND;VALUE=DATE:" + etter(a.dato), "SUMMARY:" + tekst(a.tittel));
    if (a.gjenta === "uke") felt.push("RRULE:FREQ=WEEKLY");
    if (a.gjenta === "aar" && a.type !== "bursdag") felt.push("RRULE:FREQ=YEARLY");
    hendelse("a-" + a.id, felt);
  });
  linjer.push("END:VCALENDAR");
  lastNed("livsplanleggeren.ics", "text/calendar", linjer.join("\r\n") + "\r\n");
  visToast("Kalenderfila er lastet ned. Åpne den for å legge den inn.");
};
