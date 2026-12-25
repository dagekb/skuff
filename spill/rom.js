/* ============================================================
   Rom: flere spiller mot hverandre på hver sin enhet

   Felles for spillene der man velger ett av flere svar (Flagg og
   Mattestykker). Én lager et rom og får en kode på fem tall, de andre
   skriver koden. Alle får samme oppgave samtidig, og når alle har svart
   (eller tiden er ute), ser alle hva som er riktig og hvem som valgte hva.

   Tjenesten er webhotell/onskeliste/spillrom.php. Den bestemmer alt: fasen,
   tiden og poengene. Denne filen spør omtrent én gang i sekundet og tegner
   det den får vite. Oppgavene lages på enheten til den som styrer.

   Siden må ha <div id="modus">, <div id="m-alene"> og <div id="m-flere"> i
   #s-oppsett, og laste /spill/quiz.css og /spill/felles.js. Resten lages her:
     ROM.start({
       spill, navn, ett, noe    id i SR_SPILL, navnet, «Flagg»/«Oppgave», «flagg»/«oppgaver»
       nivaaer                  [{ id, navn, ikon, antall }], antall = så mange oppgaver som finnes (valgfri)
       lag(nivå, antall, brukt) → [[oppgave, [svar], nummeret på det riktige], …]
       sporsmal(spm)            overskriften over svarene
       bilde(spm, vist)         det man skal se på. «vist» er sann når svaret vises
       hent(oppgave)            henter bildet til neste oppgave på forhånd (valgfri)
       svar(tekst, spm)         teksten på en svarknapp
       fasit(spm)               setningen med det riktige svaret
       etter(spm)               forklaringen under svaret (HTML)
       rad(spm)                 oppgaven i oversikten til slutt (HTML)
       les(spm), si(tekst, alltid)   opplesing
       tell(oppgave, riktig)    kalles én gang når svaret mitt vises
       hjem()                   tegner forsiden
     })
   ============================================================ */
const ROM = (() => {
  // Rekkefølgen er lagret som tall i databasen. Nye figurer legges til sist, og SR_FIGURER i spillrom.php økes.
  const FIGURER = ["🦊", "🐻", "🐼", "🐯", "🦁", "🐸", "🐵", "🐰", "🐨", "🐷", "🐮", "🐔", "🐧", "🦉", "🐙", "🦄", "🐢", "🐬", "🦋", "🐝", "🦖", "🐳", "🦔", "🐞"];
  const API = /(^|\.)skuff\.no$/.test(location.hostname) ? "https://onskeliste.skuff.no/spillrom.php" : "http://" + location.hostname + ":8099/spillrom.php";
  const ANTALL = [5, 10, 15, 20], TIDER = [10, 20, 30, 0], MEG = "spill-meg";   // navn og figur huskes på enheten, felles for spillene

  let O, OKT, INNST;                 // oppsettet, nøkkelen i sessionStorage og nøkkelen til de siste innstillingene
  let rom = null, T = null;          // { kode, id, nokkel, talt, valg, brukt } og den siste tilstanden fra tjenesten
  let innst, start = 0, startFor = "", ur = 0, takt = 0, teller = 0, sisteSvar = 0, feil = 0, opptatt = false, lydFor = "", tikket = 0;

  const figur = n => FIGURER[n] || "🙂", kodetekst = k => k.slice(0, 2) + " " + k.slice(2);
  const runde = () => T.omgang + ":" + T.nr, spiller = id => T.spillere.find(s => s.id === id), jeg = () => spiller(T.meg), styrer = () => T.vert === T.meg;
  const verten = () => { const v = spiller(T.vert); return v ? v.navn : "den som styrer"; };
  const mitt = () => T.mitt != null ? T.mitt : rom.valg && rom.valg.r === runde() ? rom.valg.i : null;
  const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
  const niva = id => O.nivaaer.find(n => n.id === id) || O.nivaaer[0], tidtekst = t => t ? t + " sekunder" : "Uten tid";
  const husk = () => { try { rom ? sessionStorage.setItem(OKT, JSON.stringify(rom)) : sessionStorage.removeItem(OKT); } catch (e) {} };
  // Bare det som er endret, tegnes på nytt, så knapper og fokus ikke forsvinner hvert sekund
  const sett = (id, html) => { const e = $(id); if (e._html !== html) { e._html = html; e.innerHTML = html; return true; } };
  const vises = id => $(id).classList.contains("on"), tilSkjerm = id => { if (!vises(id)) { vis(id); return true; } };
  const brikke = (s, mer = "") => `<span class="brikke${s.id === T.meg ? " meg" : ""}${s.her ? "" : " borte"}"><span aria-hidden="true">${figur(s.figur)}</span> ${esc(s.navn)}${mer}</span>`;

  /* ---------- Samtalen med tjenesten ---------- */
  async function kall(gjor, felt = {}) {
    const nr = ++teller, hvem = rom, stopp = new AbortController(), t = setTimeout(() => stopp.abort(), 8000);
    try {
      // Vanlige skjemafelt, så nettleseren slipper å spørre om lov før hvert kall
      const svar = await fetch(API, { method: "POST", cache: "no-store", signal: stopp.signal, body: new URLSearchParams({ gjor, ...(rom ? { kode: rom.kode, id: rom.id, nokkel: rom.nokkel } : {}), ...felt }) });
      return { d: await svar.json(), nr, hvem };
    } finally { clearTimeout(t); }
  }
  async function gjor(navn, felt) {
    try {
      const { d, nr, hvem } = await kall(navn, felt);
      if (!rom || hvem !== rom) return;
      feil = 0; kontakt();
      if (d.borte) return forlat("Rommet er lukket, eller du er ikke med lenger.");
      if (!d.ok) melding(d.feil || "Noe gikk galt. Prøv igjen.");
      else if (nr > sisteSvar) { sisteSvar = nr; ta(d); }   // et gammelt svar som kommer sent, skal ikke ta oss tilbake
    } catch (e) { if (rom) { feil++; kontakt(); } }
    neste();
  }
  function spor() {
    if (!rom) return;
    // Kom ikke svaret mitt fram, sendes det igjen. Tjenesten bruker bare det første.
    const v = rom.valg, igjen = T && T.fase === "spm" && T.mitt == null && v && v.r === runde();
    return igjen ? gjor("svar", { omgang: T.omgang, nr: T.nr, valg: v.i, ms: v.ms }) : gjor("hent");
  }
  function neste() {
    clearTimeout(ur); if (!rom) return;
    let ms = !T || T.fase === "lobby" ? 1500 : T.fase === "slutt" ? 2500 : 1000;
    if (T && T.spillere.length > 10) ms *= 1.5;
    if (feil) ms = Math.min(4000, 1000 * feil);
    else if (T && T.fase === "spm" && T.innst.tid) { const til = start + T.innst.tid * 1000 + 750 - Date.now(); if (til > 0 && til < ms) ms = til; }
    ur = setTimeout(spor, ms);
  }
  const kontakt = () => { $("r-kontakt").hidden = feil < 2; };
  let meldUr = 0;
  function melding(t) { const m = $("r-melding"); m.textContent = t; m.hidden = false; clearTimeout(meldUr); meldUr = setTimeout(() => { m.hidden = true; }, 4000); }

  /* ---------- En ny tilstand ---------- */
  function ta(d) {
    const for_ = T; T = d;
    if (d.fase === "spm" || d.fase === "svar") {
      // Klokka på enheten kan gå feil, så vi får vite hvor lenge det er til start. Det raskeste svaret er nærmest sannheten.
      const s = Date.now() + d.tilStart; start = startFor === runde() ? Math.min(start, s) : s; startFor = runde();
      if (d.neste && O.hent) O.hent(d.neste);
    }
    if (styrer() && (!for_ || for_.vert !== d.meg)) { innst = { ...d.innst }; if (for_) melding("Nå er det du som styrer spillet."); }
    if (d.fase === "svar") {
      const r = runde(), ny = lydFor !== r; lydFor = r;
      if (d.mitt != null && rom.talt !== r) { rom.talt = r; husk(); O.tell(d.spm[0], d.mitt === d.spm[2]); }
      if (ny && for_) { if (d.mitt === d.spm[2]) { PIP.riktig(); vibrer(40); } else PIP.pass(); O.si(d.mitt === d.spm[2] ? "Riktig! " + O.fasit(d.spm) : O.fasit(d.spm)); }
    }
    if (d.fase === "slutt" && for_ && for_.fase !== "slutt") { PIP.seier(); if (rekke()[0].poeng === jeg().poeng && jeg().poeng) konfetti(); if (window.KONTO) { const l = rekke(), m = l.find(s => s.id === d.meg); KONTO.resultat(O.spill, `${O.navn} i rom: nummer ${m.plass} av ${l.length}, ${m.poeng} poeng`, { spillere: l.map(s => s.navn + " " + s.poeng) }); } }
    tegn();
  }

  /* ---------- Inn og ut av rommet ---------- */
  function meg() {
    const navn = $("r-navn").value.trim(), m = les(MEG, {});
    if (!navn) { feilmelding("Skriv navnet ditt først."); $("r-navn").focus(); return null; }
    skriv(MEG, { navn, figur: m.figur }); return { spill: O.spill, navn, figur: m.figur };
  }
  const feilmelding = t => { $("r-feil").textContent = t; $("r-feil").hidden = !t; };
  async function inn(gjorHva, felt) {
    const m = meg(); if (!m || opptatt) return;
    lyd(); opptatt = true; feilmelding("");
    try {
      const { d } = await kall(gjorHva, { ...m, ...felt });
      if (d.spill) { location.href = `/spill/${d.spill}/?rom=${felt.kode}`; return; }   // koden hører til et annet spill
      if (!d.ok) feilmelding(d.feil || "Noe gikk galt. Prøv igjen.");
      else { rom = { kode: d.kode, id: d.meg, nokkel: d.nokkel, brukt: [] }; T = null; sisteSvar = teller; husk(); $("r-kode").value = ""; vaaken(true); ta(d); neste(); }
    } catch (e) { feilmelding("Får ikke kontakt. Sjekk at du er på nett, og prøv igjen."); }
    opptatt = false;
  }
  const blimed = () => { const kode = $("r-kode").value.replace(/\D/g, ""); if (kode.length !== 5) { feilmelding("Koden har fem tall."); $("r-kode").focus(); return; } inn("med", { kode }); };
  function forlat(tekst) {
    const kode = rom ? rom.kode : ""; rom = null; T = null; startFor = lydFor = ""; feil = 0; clearTimeout(ur); clearInterval(takt); takt = 0; kontakt(); husk(); vaaken(false);
    O.hjem(); modus("flere"); feilmelding(tekst || ""); return kode;
  }
  function gaaUt() {
    kall("ut").catch(() => {});
    const iSpill = T && T.fase !== "lobby", kode = forlat(""); if (iSpill) { $("r-kode").value = kodetekst(kode); feilmelding("Du gikk ut. Trykk «Bli med» for å komme inn igjen med poengene dine."); }
  }
  function modus(m) {
    document.querySelectorAll("#modus button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === m)); $("m-alene").hidden = m !== "alene"; $("m-flere").hidden = m !== "flere";
  }

  /* ---------- Tegningen ---------- */
  function tegn() {
    if (T.fase === "lobby") tegnRom(); else if (T.fase === "slutt") tegnSlutt(); else tegnOppgave();
    if (T.fase === "spm" && !takt) takt = setInterval(tikk, 100); if (T.fase !== "spm" && takt) { clearInterval(takt); takt = 0; }
  }
  const valgrad = (navn, l, verdi, tekst) => `<p class="lbl">${navn}</p><div class="chips">${l.map(v => `<button type="button" class="chip" data-r="innst" data-felt="${verdi}" data-v="${esc(v)}" aria-pressed="${v === innst[verdi]}">${tekst(v)}</button>`).join("")}</div>`;
  function tegnRom() {
    tilSkjerm("s-rom"); const her = T.spillere.filter(s => s.her), alene = her.length < 2, i = T.innst;
    sett("r-kodevis", kodetekst(T.kode)); sett("r-antall", `${T.spillere.length === 1 ? "1 spiller" : T.spillere.length + " spillere"}`);
    sett("r-spillere", T.spillere.map(s => `<span class="brikke stor${s.id === T.meg ? " meg" : ""}${s.her ? "" : " borte"}"><span aria-hidden="true">${figur(s.figur)}</span> ${esc(s.navn)}${s.id === T.vert ? ` <span title="Styrer spillet" aria-label="styrer spillet">👑</span>` : ""}${styrer() && s.id !== T.meg ? `<button type="button" data-r="fjern" data-v="${s.id}" aria-label="Ta ${esc(s.navn)} ut av rommet">✕</button>` : ""}</span>`).join(""));
    sett("r-styr", styrer()
      ? `<div class="box romvalg">${valgrad("Nivå", O.nivaaer.map(n => n.id), "niva", v => niva(v).ikon + " " + niva(v).navn)}${valgrad(`Hvor mange ${O.noe}?`, ANTALL, "antall", v => v)}${valgrad("Tid på hver", TIDER, "tid", tidtekst)}<p class="small">${innst.tid ? "Riktig svar gir 50 poeng, og opptil 50 til for å svare fort." : "Alle riktige svar gir 100 poeng."}</p></div><button type="button" class="big gronn" data-r="start" ${alene ? "disabled" : ""}>${alene ? "Venter på flere spillere …" : "Start spillet"}</button>`
      : `<div class="box"><p class="lbl">${niva(i.niva).ikon} ${esc(niva(i.niva).navn)}</p><p class="small">${Math.min(i.antall, niva(i.niva).antall || i.antall)} ${O.noe}, ${i.tid ? i.tid + " sekunder på hver" : "uten tid"}</p></div><p class="lead venter">Venter på at ${esc(verten())} starter …</p>`);
  }

  function tegnOppgave() {
    const ny = tilSkjerm("s-duell"), spm = T.spm, vist = T.fase === "svar", nedtelling = !vist && Date.now() < start, m = mitt(), hoved = T.spillere.filter(s => s.her);
    $("s-duell").classList.toggle("vist", vist); $("s-duell").classList.toggle("nedtelling", nedtelling);
    sett("r-hvor", `${O.ett} ${T.nr + 1} av ${T.antall}<small>Rom ${kodetekst(T.kode)}</small>`); sett("r-poeng", String(jeg() ? jeg().poeng : 0));
    if (nedtelling) { sett("r-svarfelt", ""); return tikk(); }
    if (sett("r-bilde", O.bilde(spm, vist)) || ny) scrollTo(0, 0);
    if (!vist) {
      // Knappene tegnes bare på nytt når noe er endret for meg, så ingen trykk går tapt når de andre svarer
      sett("r-svarfelt", `<div class="tid" ${T.innst.tid ? "" : "hidden"}><span class="l"><i id="r-strek"></i></span><b id="r-sek"></b></div><div class="spm"><h2>${esc(O.sporsmal(spm))}</h2><button type="button" class="chip" data-r="les" aria-label="Les spørsmålet og svarene høyt">🔊</button></div>
        <div class="valgliste">${spm[1].map((v, i) => `<button type="button" class="valg${m === i ? " valgt" : ""}" data-r="svar" data-v="${i}" ${m != null ? "disabled" : ""}><small aria-hidden="true">${i + 1}</small>${esc(O.svar(v, spm))}</button>`).join("")}</div><div id="r-status" class="status" aria-live="polite"></div>`);
      const mangler = hoved.filter(s => !s.svart && !(s.id === T.meg && m != null)), n = hoved.length - mangler.length;
      sett("r-status", `<p>${m == null ? `${n} av ${hoved.length} har svart` : mangler.length ? `Venter på ${esc(og(mangler.slice(0, 4).map(s => s.navn).concat(mangler.length > 4 ? [mangler.length - 4 + " til"] : [])))} …` : "Alle har svart!"}</p><div class="brikker">${hoved.map(s => brikke(s, s.svart || s.id === T.meg && m != null ? ` <b aria-label="har svart">✓</b>` : "")).join("")}</div>${styrer() && m != null && mangler.length ? `<button type="button" class="chip" data-r="vis">Vis svaret nå</button>` : ""}`);
      if (startFor !== lestFor) { lestFor = startFor; O.si(O.les(spm)); }
      return tikk();
    }
    const valgte = i => T.svar.filter(s => s[1] === i).map(s => spiller(s[0])).filter(Boolean), uten = hoved.filter(s => !T.svar.some(v => v[0] === s.id)), min = T.svar.find(s => s[0] === T.meg), rett = m === spm[2], siste = T.nr + 1 >= T.antall;
    const nytt = sett("r-svarfelt", `<div class="box svar ${rett ? "ok" : "bom"}"><div class="rad1"><p class="dom">${rett ? "Riktig! " : m == null ? T.innst.tid ? "Tida gikk ut. " : "Du rakk ikke å svare. " : ""}${esc(O.fasit(spm))}${min && min[2] ? ` <b>+${min[2]}</b>` : ""}</p>${styrer() ? `<button type="button" class="big teal" data-r="neste">${siste ? "Se resultatet" : "Neste"}</button>` : ""}</div>${styrer() ? "" : `<p class="small">${esc(verten())} går videre når alle har sett.</p>`}</div>
      <div class="valgliste">${spm[1].map((v, i) => { const l = valgte(i), r = i === spm[2]; return `<div class="valg vist${r ? " riktig" : i === m ? " feil" : ""}"><span class="t">${r ? "✓ " : l.length ? "✕ " : ""}${esc(O.svar(v, spm))}</span>${l.length ? `<span class="hvem">${l.map(s => brikke(s)).join("")}</span>` : `<span class="ingen">Ingen valgte dette</span>`}</div>`; }).join("")}</div>
      ${uten.length ? `<p class="small">Svarte ikke: ${esc(og(uten.map(s => s.navn)))}</p>` : ""}
      <div class="box"><p class="lbl">Stillingen</p>${tabell(true)}</div><div class="etter">${O.etter(spm)}</div>`);
    if (nytt) { scrollTo(0, 0); const b = document.querySelector('#r-svarfelt [data-r="neste"]'); if (b) b.focus({ preventScroll: true }); }
  }
  let lestFor = "";

  // Klokka og nedtellingen, ti ganger i sekundet mens et spørsmål er i gang
  function tikk() {
    if (!T || T.fase !== "spm") return;
    const naa = Date.now();
    if (naa < start) { const s = Math.ceil((start - naa) / 1000); if (sett("r-bilde", T.nr ? `<p class="stor">${O.ett} ${T.nr + 1}</p>` : `<p class="nedtall">${Math.min(3, s)}</p>`) && !T.nr) PIP.tikk(); return; }
    if ($("s-duell").classList.contains("nedtelling")) { tegnOppgave(); return; }
    if (!T.innst.tid) return;
    const igjen = Math.max(0, start + T.innst.tid * 1000 - naa), s = Math.ceil(igjen / 1000), strek = $("r-strek"); if (!strek) return;
    strek.style.width = igjen / T.innst.tid / 10 + "%"; strek.parentNode.classList.toggle("lite", s <= 5); $("r-sek").textContent = s;
    if (s <= 3 && s && mitt() == null && tikket !== s) { PIP.tikk(); } tikket = s;
    if (!igjen && mitt() == null) document.querySelectorAll("#r-svarfelt button.valg").forEach(b => { b.disabled = true; });
  }

  // Alle etter poeng. Like mange poeng gir samme plass.
  const rekke = () => { const l = T.spillere.slice().sort((a, b) => b.poeng - a.poeng || b.riktige - a.riktige); return l.map(s => ({ ...s, plass: l.findIndex(x => x.poeng === s.poeng) + 1 })); };
  const tabell = sist => `<ol class="stilling">${rekke().map(s => { const v = sist && T.svar.find(x => x[0] === s.id); return `<li class="${s.id === T.meg ? "meg" : ""}${s.her ? "" : " borte"}"><span class="plass">${s.plass}</span><span class="n"><span aria-hidden="true">${figur(s.figur)}</span> ${esc(s.navn)}</span>${sist ? `<i>${v && v[2] ? "+" + v[2] : ""}</i>` : `<i>${s.riktige} av ${T.antall}</i>`}<b>${s.poeng}</b></li>`; }).join("")}</ol>`;
  function tegnSlutt() {
    tilSkjerm("s-tavle"); const l = rekke(), vant = l.filter(s => s.plass === 1), pall = [l[1], l[0], l[2]].filter(Boolean);
    sett("r-vinner", vant.length === l.length && l.length > 1 ? "Uavgjort!" : vant.some(s => s.id === T.meg) ? vant.length > 1 ? "Delt førsteplass!" : "Du vant!" : `${esc(og(vant.map(s => s.navn)))} vant!`);
    sett("r-pall", pall.map(s => `<div class="p${s.plass}"><span class="fig" aria-hidden="true">${figur(s.figur)}</span><b>${esc(s.navn)}</b><span class="trinn">${s.plass}</span></div>`).join("")); sett("r-liste", tabell(false));
    sett("r-flere", styrer() ? `<button type="button" class="big gronn" data-r="omigjen">Spill igjen</button>` : `<p class="lead venter">${esc(verten())} kan starte et nytt spill.</p>`);
    sett("r-gjennom", T.oppgaver.map((o, nr) => { const rett = T.svar.filter(s => s[0] === nr && s[2] === o[2]).map(s => spiller(s[1])).filter(Boolean); return `<li><button type="button" data-se="${esc(o[0])}">${O.rad(o)}</button><span class="hvem">${rett.length ? rett.map(s => brikke(s)).join("") : `<span class="ingen">Ingen klarte denne</span>`}</span></li>`; }).join(""));
  }

  /* ---------- Knappene ---------- */
  function svar(i) {
    if (!T || T.fase !== "spm" || mitt() != null || Date.now() < start || !T.spm[1][i]) return;
    if (T.innst.tid && Date.now() > start + T.innst.tid * 1000) return;
    rom.valg = { r: runde(), i, ms: Date.now() - start }; husk(); tone(520, 0, .1, .15, "triangle"); vibrer(20); tegnOppgave(); spor();
  }
  async function styr(hva, felt) { if (opptatt) return; opptatt = true; await gjor(hva, felt); opptatt = false; }
  const KNAPP = {
    modus: b => { modus(b.dataset.v); if (b.dataset.v === "flere" && !$("r-navn").value) $("r-navn").focus({ preventScroll: true }); },
    figurer: () => { $("r-figurliste").innerHTML = FIGURER.map((f, i) => `<button type="button" data-r="figur" data-v="${i}" aria-pressed="${i === les(MEG, {}).figur}" aria-label="Figur ${i + 1}">${f}</button>`).join(""); aapne($("r-figurer")); },
    figur: b => { skriv(MEG, { ...les(MEG, {}), figur: +b.dataset.v }); $("r-figur").textContent = figur(+b.dataset.v); lukk($("r-figurer")); },
    lag: () => inn("lag", { innst: JSON.stringify(innst) }),
    ut: gaaUt,
    del: async () => {
      const url = location.origin + location.pathname + "?rom=" + T.kode, text = `Bli med og spill ${O.navn}! Koden er ${kodetekst(T.kode)}.`;
      try { if (navigator.share) await navigator.share({ title: O.navn, text, url }); else { await navigator.clipboard.writeText(url); melding("Lenken er kopiert."); } } catch (e) { if (e.name !== "AbortError") melding("Fikk ikke delt lenken. Si koden høyt i stedet."); }
    },
    innst: b => { innst[b.dataset.felt] = b.dataset.felt === "niva" ? b.dataset.v : +b.dataset.v; skriv(INNST, innst); tegnRom(); gjor("innst", { innst: JSON.stringify(innst) }); },
    fjern: b => styr("fjern", { spiller: b.dataset.v }),
    start: () => { lyd(); const spm = O.lag(innst.niva, innst.antall, new Set(rom.brukt)); rom.brukt = rom.brukt.concat(spm.map(s => s[0])).slice(-300); husk(); styr("start", { spm: JSON.stringify(spm) }); },
    svar: b => svar(+b.dataset.v),
    vis: () => styr("vis", { nr: T.nr }),
    neste: () => styr("neste", { nr: T.nr }),
    omigjen: () => styr("omigjen"),
    les: () => O.si(O.les(T.spm), true)
  };

  function bygg() {
    $("modus").innerHTML = `<button type="button" data-r="modus" data-v="alene">🙂 Alene</button><button type="button" data-r="modus" data-v="flere">👥 Flere spillere</button>`; $("modus").setAttribute("role", "group"); $("modus").setAttribute("aria-label", "Hvem skal spille?");
    $("m-flere").innerHTML = `
      <p class="lead">Spill mot hverandre på hver deres enhet. Én lager et rom, og de andre skriver koden.</p>
      <div class="box"><p class="lbl"><label for="r-navn">Hva heter du?</label></p><div class="hvem-er"><button type="button" id="r-figur" data-r="figurer" aria-label="Bytt figur"></button><input class="felt" id="r-navn" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Fornavn eller kallenavn"></div></div>
      <p class="box feilboks" id="r-feil" role="alert" hidden></p>
      <form class="box" id="r-skjema" autocomplete="off"><p class="lbl"><label for="r-kode">Har du fått en kode?</label></p><div class="kodefelt"><input class="felt" id="r-kode" inputmode="numeric" maxlength="7" placeholder="12 345" autocomplete="off"><button class="big teal" type="submit">Bli med</button></div></form>
      <button type="button" class="big gronn" data-r="lag">Lag et nytt rom</button>`;
    document.querySelector("main").insertAdjacentHTML("beforeend", `
<section class="screen" id="s-rom">
  <div class="spilltopp"><button type="button" class="chip" data-r="ut">← Gå ut</button><h2>${esc(O.navn)}</h2></div>
  <div class="box romkode"><p class="lbl">Koden til rommet</p><p class="stor" id="r-kodevis"></p><p class="small">De andre åpner ${esc(O.navn)} under Spill, velger «Flere spillere» og skriver koden.</p><button type="button" class="chip" data-r="del">Del lenken</button></div>
  <div class="box"><p class="lbl" id="r-antall" aria-live="polite"></p><div class="brikker" id="r-spillere"></div></div>
  <div class="modusdel" id="r-styr"></div>
</section>
<section class="screen" id="s-duell">
  <div class="spilltopp"><button type="button" class="chip" data-r="ut" aria-label="Gå ut av rommet">✕</button><p class="hvor" id="r-hvor"></p><span class="poeng" id="r-poeng" aria-label="Poengene dine"></span></div>
  <div class="brett"><div class="visboks" id="r-bilde"></div><div class="svarfelt" id="r-svarfelt"></div></div>
</section>
<section class="screen" id="s-tavle">
  <div class="box tavle"><h2 id="r-vinner"></h2><div class="pall" id="r-pall"></div><div id="r-liste"></div></div>
  <div class="modusdel" id="r-flere"></div>
  <button type="button" class="big alt" data-r="ut">Gå ut av rommet</button>
  <div class="box"><p class="lbl">Hvem klarte hva?</p><ul class="gjennom" id="r-gjennom"></ul></div>
</section>
<dialog id="r-figurer" aria-label="Velg figur"><h2>Velg figur</h2><div class="figurvalg" id="r-figurliste"></div></dialog>
<p id="r-kontakt" class="sveve" role="status" hidden>Mistet kontakten. Prøver igjen …</p><p id="r-melding" class="sveve" role="status" hidden></p>`);
  }

  async function begynn(oppsett) {
    O = oppsett; OKT = "spill-rom-" + O.spill; INNST = O.spill + "-rominnst"; bygg();
    const m = les(MEG, {}), i = les(INNST, {}); if (!(m.figur in FIGURER)) { m.figur = Math.floor(Math.random() * FIGURER.length); skriv(MEG, m); }
    innst = { niva: O.nivaaer.some(n => n.id === i.niva) ? i.niva : O.nivaaer[1].id, antall: ANTALL.includes(i.antall) ? i.antall : 10, tid: TIDER.includes(i.tid) ? i.tid : 20 };
    $("r-navn").value = m.navn || ""; $("r-figur").textContent = figur(m.figur); modus("alene");
    document.addEventListener("click", e => { const b = e.target.closest("button[data-r]"); if (b && !b.disabled) KNAPP[b.dataset.r](b); });
    $("r-skjema").addEventListener("submit", e => { e.preventDefault(); blimed(); });
    $("r-navn").addEventListener("input", () => skriv(MEG, { ...les(MEG, {}), navn: $("r-navn").value.trim() }));
    document.addEventListener("keydown", e => { if (e.ctrlKey || e.metaKey || e.altKey || !/^[1-9]$/.test(e.key) || !vises("s-duell")) return; svar(+e.key - 1); });
    document.addEventListener("visibilitychange", () => { if (rom && document.visibilityState === "visible") { clearTimeout(ur); spor(); } });
    // Lenken fra «Del lenken», og siden lastet på nytt midt i et spill. Koden blir stående i adressen til pinkoden er skrevet.
    const kode = (new URLSearchParams(location.search).get("rom") || "").replace(/\D/g, "").slice(0, 5);
    if (location.search && !document.documentElement.classList.contains("pinmur")) history.replaceState(null, "", location.pathname + location.hash);
    let g = null; try { g = JSON.parse(sessionStorage.getItem(OKT)); } catch (e) {}
    if (g && g.nokkel && (!kode || kode === g.kode)) { rom = { brukt: [], ...g }; modus("flere"); vaaken(true); await gjor("hent"); }
    else if (kode) { modus("flere"); $("r-kode").value = kodetekst(kode); }
  }
  return { start: begynn, iRom: () => !!rom, modus };
})();
