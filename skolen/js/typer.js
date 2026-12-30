/* ============================================================
   Stjernereisen: oppgavetypene

   Hver type har
     gyldig(o)        liste over feil i oppgaven (brukes av test.js)
     fasit(o)         riktig svar som HTML
     bygg(el, o, api) tegner oppgaven, og gir { klar(), sjekk(), laas(ok) }
                      api.endret() når svaret endres, api.svar() for å svare med en gang
   sjekk() svarer { ok, gitt, melding }. «gitt» slås opp i o.hvis for en egen kommentar til akkurat den feilen.
   Beskrivelsen av feltene står i OPPSKRIFT.md.
   ============================================================ */
// Kommentaren til akkurat det svaret. Passer ikke skrivemåten, sammenliknes verdien: 5/2, 2,5 og 2 1/2 er samme feil, og 0,3846 er 5/13.
function hvisFor(h, gitt) {
  if (!h || gitt === undefined || gitt === null) return "";
  if (h[gitt]) return h[gitt];
  const v = lesTall(String(gitt)); if (!isFinite(v)) return "";
  const k = Object.keys(h).find(k => { const q = lesTall(k), d = (/[,.](\d+)$/.exec(k) || ["", ""])[1].length; return isFinite(q) && Math.abs(q - v) <= (d > 1 ? .501 * 10 ** -d : 1e-9); });
  return k === undefined ? "" : h[k];
}
const TYPER = {};
const E = (tag, klasse, html) => { const e = document.createElement(tag); if (klasse) e.className = klasse; if (html !== undefined) e.innerHTML = html; if (tag === "button") e.type = "button"; return e; };
// Flere svar etter hverandre i fasiten: tekst med komma, figurer på rad.
const visListe = (l, skille = ", ") => l.some(x => x && x.f) ? `<span class="fasitrad">${l.map(x => `<span class="fasitbit">${visBit(x)}</span>`).join(skille.trim() === "," ? "" : `<b>${skille}</b>`)}</span>` : l.map((x, i) => visBit(x) + (i === l.length - 1 ? "" : /^[,;] $/.test(skille) && /[.!?]»?$/.test(nk(x)) ? " " : skille)).join("");
const visBit = x => x && typeof x === "object" ? (x.f || "") + (x.t ? `<span>${T(x.t)}</span>` : "") : T(typeof x === "number" ? tall(x) : x);
const nk = x => typeof x === "object" && x ? JSON.stringify(x) : typeof x === "number" ? tall(x) : String(x);
const ulike = l => new Set(l.map(nk)).size === l.length;
const erTekst = x => typeof x === "string" && x.trim() !== "" || typeof x === "number" && isFinite(x) || x && typeof x === "object" && (x.f || x.t);
const stokk = l => tilfeldig().bland(l);
const ordne = (s, noye) => { s = String(s).normalize("NFC").replace(/[’´`]/g, "'").replace(/[“”«»]/g, '"').replace(/−/g, "-").replace(/\s+/g, " ").trim(); return noye ? s : s.toLowerCase().replace(/[¿¡]/g, "").replace(/–/g, "-").replace(/,(?!\d)/g, noye === "" ? "," : "").replace(/[.!?]+$/, "").trim(); };
// Hvor nøye svaret sjekkes: true (alt teller), "" (bare ord og komma) eller false (bare ordene). Komma teller når oppgaven handler om det, eller når en tekst skal rettes.
// Spansk: tastene for bokstavene som ikke står på et norsk tastatur, og ord som er riktige bortsett fra aksentene. Da får man prøve igjen uten at det teller som feil,
// med mindre oppgaven handler om aksentene (aksent: true)
const ESTEGN = l => ["á", "é", "í", "ó", "ú", "ü", "ñ", ...(l.some(x => /[ ¿¡]/.test(String(x).trim())) ? ["¿", "¡"] : [])];
const utenAksent = s => ordne(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const aksenthjelp = (o, g, s) => { if (o.sprak !== "es" || o.aksent || utenAksent(g) !== utenAksent(s) || ordne(g) === ordne(s)) return ""; const n = x => (ordne(x).match(/ñ/g) || []).length; return n(g) !== n(s) ? "Nesten! Husk at ñ og n er to ulike bokstaver." : "Nesten! Bokstavene er riktige, men se på aksentene: á, é, í, ó, ú."; };
const krav = o => o.noye ? true : o.start || /komma|comma/i.test(o.sp || "") ? "" : false;

/* ---------- Velg ett svar ----------  svar + feil (stokkes), eller valg (fast rekkefølge) + svar */
TYPER.valg = {
  gyldig: o => { const f = [], l = o.valg || [o.svar, ...(o.feil || [])]; if (!erTekst(o.svar)) f.push("svar mangler"); if (l.length < 2) f.push("for få valg"); if (l.length > 6) f.push("for mange valg"); if (!l.every(erTekst)) f.push("tomt valg"); if (!ulike(l)) f.push("like valg: " + l.map(nk).join(" / ")); if (o.valg && !o.valg.some(x => nk(x) === nk(o.svar))) f.push("svaret er ikke blant valgene"); return f; },
  fasit: o => visBit(o.svar),
  bygg(el, o, api) {
    const l = o.valg || stokk([o.svar, ...o.feil]), fig = l.some(x => x && x.f), kort = !fig && l.every(x => nk(x).replace(/\\(lor|approx|Rightarrow|leq|geq|neq|cdot|to|pm|cup|cap|in)\b/g, "= ").replace(/\$|\\[a-z]+/gi, "").length <= 12 && !/[^\s$]{11}/.test(nk(x).replace(/\$[^$]*\$/g, ""))); let valgt = -1;
    const boks = E("div", "valg" + (fig ? " fig" + (l.some(x => x && /class="(ftabb|fkode)/.test(x.f)) ? " bred" : "") : kort ? " kort" + trangt(l) : "")); el.append(boks);
    const kn = l.map((x, i) => { const b = E("button", "valgk", visBit(x)); b.onclick = () => { valgt = i; api.svar(); }; boks.append(b); return b; });
    return {
      klar: () => valgt >= 0, straks: true,
      sjekk: () => ({ ok: nk(l[valgt]) === nk(o.svar), gitt: nk(l[valgt]) }),
      feil() { kn[valgt].classList.add("feil"); kn[valgt].disabled = true; },
      laas() { kn.forEach((b, i) => { b.disabled = true; if (nk(l[i]) === nk(o.svar)) b.classList.add("riktig"); }); },
      tast: k => { const i = "123456".indexOf(k); if (i >= 0 && kn[i] && !kn[i].disabled) kn[i].click(); }
    };
  }
};

/* ---------- Velg alle som passer ----------  riktige, feil */
TYPER.flervalg = {
  gyldig: o => { const f = [], l = [...(o.riktige || []), ...(o.feil || [])]; if (!o.riktige || !o.riktige.length) f.push("riktige mangler"); if (!o.feil || !o.feil.length) f.push("feil mangler"); if (l.length > 9) f.push("for mange valg"); if (!l.every(erTekst)) f.push("tomt valg"); if (!ulike(l)) f.push("like valg: " + l.map(nk).join(" / ")); return f; },
  fasit: o => visListe(o.riktige),
  bygg(el, o, api) {
    const l = stokk([...o.riktige, ...o.feil]), r = new Set(o.riktige.map(nk)), pa = new Set(), fig = l.some(x => x && x.f), lyd = bildelyd(o, l), boks = E("div", "valg fler" + (fig ? " fig" + (l.some(x => x && /class="(ftabb|fkode)/.test(x.f)) ? " bred" : "") : l.every(x => nk(x).length <= 12) ? " kort" + trangt(l) : ""));
    el.append(boks);
    const kn = l.map((x, i) => { const b = E("button", "valgk", visBit(x)); b.setAttribute("aria-pressed", "false"); b.onclick = () => { pa.has(i) ? pa.delete(i) : pa.add(i); b.setAttribute("aria-pressed", pa.has(i)); lyd.si(i) || PLING.trykk(); api.endret(); }; boks.append(b); return b; });
    if (!/\b(alle|all)\b/i.test(o.sp || "")) el.append(E("p", "liten", HJ(o, "Trykk på alle som passer.", "Tap all the correct answers.")));
    lyd.tekst(el);
    return {
      klar: () => pa.size > 0,
      sjekk() { const mangler = l.filter((x, i) => r.has(nk(x)) && !pa.has(i)).length, gale = [...pa].filter(i => !r.has(nk(l[i]))).length; return { ok: !mangler && !gale, melding: gale ? (gale === 1 ? "Ett av dem du valgte, passer ikke." : `${gale} av dem du valgte, passer ikke.`) : `Du har funnet noen, men det mangler ${mangler === 1 ? "én" : mangler} til.` }; },
      laas() { kn.forEach((b, i) => { b.disabled = true; b.classList.add(r.has(nk(l[i])) ? "riktig" : pa.has(i) ? "feil" : "x"); }); }
    };
  }
};

/* ---------- Tastatur på skjermen ---------- */
function tastatur(el, taster, ved, klasse = "") {
  const t = E("div", "taster " + klasse);
  taster.forEach(x => { const [v, vis] = Array.isArray(x) ? x : [x, x]; const b = E("button", v === "⌫" ? "slett" : "", vis === "⌫" ? "⌫" : escT(vis)); if (v === "⌫") b.setAttribute("aria-label", "Slett"); b.onclick = () => { PLING.trykk(); ved(v); }; t.append(b); });
  el.append(t); return t;
}

/* ---------- Skriv et tall ----------  svar: tall, [teller, nevner] eller [hel, teller, nevner]; enhet, foran, tol, forkortet */
// Tall med enhet: «130°» uten mellomrom, og kroner med ører skrives «80,50 kr»
// Den lille hjelpeteksten under oppgaven er på engelsk når hele oppgaven er det, men bare for de eldste
const heltEngelsk = t => { t = String(t || "").trim(); if (!t.startsWith("{en:")) return false; let d = 0; for (let i = 0; i < t.length; i++) { if (t[i] === "{") d++; else if (t[i] === "}" && !--d) return !/\p{L}/u.test(t.slice(i + 1)); } return false; };
const HJ = (o, nb, en) => typeof document !== "undefined" && document.documentElement.dataset.stil === "ren" && heltEngelsk(o.sp) ? en : nb;
// Ber oppgaven om et fast antall desimaler, vises alle i svaret («1,70», ikke «1,7»)
const desI = o => { const m = /(?:rund(?: \S+)? av til|svar(?: i \S+)? med)\s+\**(én|to|tre|fire) desimal(?:er)?(?! om nødvendig)/i.exec(o.sp || ""), d = m && { én: 1, to: 2, tre: 3, fire: 4 }[m[1].toLowerCase()]; return d && typeof o.svar === "number" && Math.abs(+o.svar.toFixed(d) - o.svar) < 1e-9 ? d : 0; };
const medEnhet = (v, e, sif, des) => { const t = des && !sif ? tall(v, des) : medSifre(v, sif); return e ? (!des && /^kr/.test(e) && Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 && !Number.isInteger(v) ? tall(v) + "0" : t) + (/^(°(?!C)|[.,;:!?])/.test(e) ? "" : "\u00a0") + T(e) : t; };
// «Svar med tre gjeldende siffer»: fasiten viser nullene til slutt («0,300 m/s»), når svaret selv er oppgitt med så få siffer
const medSifre = (v, n) => { if (!n || !v || +v.toPrecision(n) !== v) return tall(v); const d = n - 1 - Math.floor(Math.log10(Math.abs(v)) + 1e-9); return d > 0 ? tall(v, d) : tall(v); };
const sifreI = o => o.sif || { to: 2, tre: 3, fire: 4 }[(/\b(to|tre|fire) gjeldende siffer/i.exec(o.sp || "") || [])[1]] || 0;
// Ord på elleve bokstaver eller mer får litt mindre skrift i to spalter på mobil, så de ikke deles midt i
// Bare et bilde (emoji), uten bokstaver, tall eller tegn
const bareBilde = x => typeof x === "string" && /\p{Extended_Pictographic}/u.test(x) && !/[\p{L}\d$]/u.test(x);
const trangt = l => l.some(x => typeof x === "string" && /[A-Za-zÆØÅæøåÀ-ÿ]{11}/.test(x)) ? " trang" : "";
const verdi0 = s => Array.isArray(s) ? Math.min(...s) : s;
TYPER.tall = {
  gyldig: o => { const f = [], s = o.svar; if (Array.isArray(s)) { if (!s.every(Number.isInteger) || s.length < 2 || s.length > 3 || s[s.length - 1] < 1) f.push("ugyldig brøk " + JSON.stringify(s)); if (o.forkortet && sfd(s[s.length - 2], s[s.length - 1]) !== 1) f.push("fasiten er ikke forkortet: " + s); if (s.length === 3 && s[1] >= s[2]) f.push("blandet tall med for stor brøk"); } else { if (typeof s !== "number" || !isFinite(s)) f.push("svar er ikke et tall: " + s); else if (o.tol === undefined && Math.abs(s * 1e4 - Math.round(s * 1e4)) > 1e-6) f.push("svaret har for mange desimaler (" + s + "), avrund eller sett tol"); } return f; },
  fasit: o => o.aar ? (o.foran ? T(o.foran) + " " : "") + o.svar : Array.isArray(o.svar) ? MT((o.svar.length === 3 ? o.svar[0] + "\\," : "") + `\\frac{${o.svar[o.svar.length - 2]}}{${o.svar[o.svar.length - 1]}}`) + (o.enhet ? " " + T(o.enhet) : "") : (o.foran ? T(o.foran) + " " : "") + medEnhet(o.svar, o.enhet, sifreI(o), desI(o)),
  bygg(el, o, api) {
    const br = Array.isArray(o.svar), n = br ? o.svar.length : 1, v = Array(n).fill(""); let a = 0;
    const rad = E("div", "tallrad"); if (o.foran) rad.append(E("span", "enhet", T(o.foran)));
    const felt = v.map((_, i) => { const b = E("button", "tallfelt"); b.setAttribute("aria-label", br ? (i === n - 1 ? "Nevner" : i === n - 2 ? "Teller" : "Hele") : "Svar"); b.onclick = () => { a = i; tegn(); }; return b; });
    if (br) { if (n === 3) rad.append(felt[0]); const d = E("div", "brokfelt"); d.append(felt[n - 2], E("i"), felt[n - 1]); rad.append(d); } else rad.append(felt[0]);
    if (o.enhet) rad.append(E("span", "enhet", T(o.enhet))); el.append(rad);
    const tegn = () => { felt.forEach((f, i) => { f.textContent = v[i].replace("-", "−") || ""; f.classList.toggle("aktiv", i === a); }); api.endret(); };
    const inn = k => { if (k === "⌫") { if (!v[a] && a) a--; else v[a] = v[a].slice(0, -1); } else if (k === "-") v[a] = v[a].startsWith("-") ? v[a].slice(1) : "-" + v[a]; else if (k === ",") { if (!v[a].includes(",")) v[a] = (v[a] || "0") + ","; } else if (v[a].length < 12) v[a] += k; tegn(); };
    const stor = !br && (o.trinn === undefined || o.trinn >= 5 || !Number.isInteger(o.svar) || o.svar < 0 || o.komma);
    // ±-tasten skal ikke røpe at svaret er negativt: den vises også når oppgaven bare handler om noe som kan bli negativt
    const minus = o.minus || o.trinn === undefined || o.trinn >= 6 || verdi0(o.svar) < 0 || /negativ|under null|minusgrad|temperatur|°|(^|[\s(«=,$*])[−-]\d/.test(o.sp || ""), pm = ["-", "±"];
    if (stor && minus) tastatur(el, ["1", "2", "3", "⌫", "4", "5", "6", pm, "7", "8", "9", ",", "0"], inn, "tallt fire");
    else tastatur(el, ["1", "2", "3", "4", "5", "6", "7", "8", "9", ...(stor ? [","] : minus ? [pm] : []), "0", "⌫"], inn, "tallt" + (stor || minus ? "" : " liten"));
    tegn();
    const les = () => br ? v.map(lesTall) : lesTall(v[0]), verdi = x => br ? (n === 3 ? Math.sign(x[0] || 1) * (Math.abs(x[0]) + x[1] / x[2]) : x[0] / x[1]) : x;
    return {
      klar: () => v.every(x => /\d/.test(x)) && (!br || lesTall(v[n - 1]) !== 0),
      sjekk() { const x = les(), y = verdi(x), s = verdi(o.svar), ok = Math.abs(y - s) <= (o.tol === undefined ? 1e-9 : o.tol + 1e-9); if (ok && br && o.forkortet && sfd(x[n - 2], x[n - 1]) !== 1) return { ok: false, nesten: true, melding: "Verdien er riktig, men brøken kan forkortes mer." }; return { ok, gitt: br ? x.join("/") : o.aar ? String(y) : tall(y), melding: !br && !ok && y === -s && s ? "Se på fortegnet." : undefined }; },
      laas(ok) { el.querySelector(".taster").hidden = true; felt.forEach(f => { f.disabled = true; f.classList.remove("aktiv"); f.classList.add(ok ? "riktig" : "feil"); }); },
      tast(k) { if (/^\d$/.test(k)) inn(k); else if (k === "Backspace") inn("⌫"); else if (k === "," || k === ".") { if (!br) inn(","); } else if (k === "-") inn("-"); else if ((k === "/" || k === "Tab") && br && a < n - 1) { a++; tegn(); } }
    };
  }
};

/* ---------- Skriv et ord eller en setning ----------  svar: tekst eller liste; noye: store bokstaver og tegn teller; start: tekst som skal rettes */
const harHand = () => !!(window.HAND && HAND.felt && HAND.spor);
const HAANDORD = /^[a-zæøå]{1,9}$/i;
// Skriverutene fra Skriveboka, én per bokstav. Hver bokstav sjekkes når den er skrevet, og en bokstav som ikke ble riktig, kan skrives på nytt.
// Vises riktig bokstav (etter to feil i samme rute), teller ikke svaret som riktig på første forsøk (hjelp).
function haandfelt(el, ord, hemmelig, api, skill = !hemmelig) {
  let r = null, sendt = false;
  const h = HAND.felt(el, { ord, hemmelig, storliten: skill ? "skill" : "likt", ved: (t, x) => { r = x; api.endret(); }, ferdig: x => { r = x; api.endret(); if (x.riktig && !sendt) { sendt = true; setTimeout(() => el.isConnected && api.svar(), 350); } } });
  return {
    klar: () => !!r && r.perTegn.some(x => x.lest), tast(k) { if (/^[a-zæøå0-9]$/i.test(k)) h.skriv(k); else if (k === "Backspace") h.slett(); },
    sjekk() { if (h.ruter.some(q => q.streker.length && !q.status)) h.sjekk(); r = h.resultat(); const hjelp = r.perTegn.some(x => x.forsok > 2); if (r.riktig) return { ok: true, hjelp, gitt: ord }; const feil = r.perTegn.filter(x => x.lest && !x.riktig).length, uferdig = r.perTegn.find(x => x.mangler); return { ok: false, nesten: true, gitt: r.tekst, melding: uferdig ? uferdig.mangler : /^\d+$/.test(ord) ? (feil ? "Ett av tallene er ikke riktig ennå. Skriv det en gang til." : "Skriv ett tall i hver rute.") : feil ? "Én av bokstavene er ikke riktig ennå. Skriv den en gang til." : "Skriv én bokstav i hver rute." }; },
    laas() { h.slutt(); }
  };
}
TYPER.tekst = {
  gyldig: o => { const f = [], l = [].concat(o.svar); if (!l.length || !l.every(x => typeof x === "string" && x.trim())) f.push("svar mangler"); if (o.start && l.some(x => ordne(x, krav(o)) === ordne(o.start, krav(o)))) f.push("teksten er riktig fra før: " + o.start); return f; },
  // Korte svar med flere godkjente former (kasta/kastet): vis høyst to av de andre også, fra 5. trinn.
  fasit: o => { const l = [].concat(o.svar), a = (o.trinn || 0) >= 3 && l[0].length <= 24 ? l.slice(1).filter((x, i, m) => { const b = y => ordne(y).toLowerCase().replace(/^(an?|the|en|ei|et) /, "").replace(/[^a-zæøåéèôóò]/g, ""), q = b(x), f = b(l[0]), forst = /(?:begynner|starter|begins|starts) (?:på|med|with) \**([a-zæøå])\b/i.exec(o.sp || ""); if (forst && q[0] !== forst[1].toLowerCase() || /lange? form|long form|kortform|short form/i.test(o.sp || "")) return false; return x.length <= 24 && !/\d/.test(x) && !q.includes(f) && !f.includes(q) && m.findIndex(y => b(y) === q) === i; }).slice(0, 2) : []; return T(l[0]) + (a.length ? ` <small class="ogsaa">(også riktig: ${a.map(x => T((/^[A-ZÆØÅ]/.test(l[0]) ? x[0].toUpperCase() + x.slice(1) : x).replace(/\.$/, ""))).join(" eller ")})</small>` : ""); },
  bygg(el, o, api) {
    const l = [].concat(o.svar), es = o.sprak === "es", boks = E("div", "tekstboks"); el.append(boks); let modus = VALG.haand && harHand() && !es && !o.start && !o.noye && o.haand !== false && HAANDORD.test(l[0]) ? "haand" : "tast", inp, hf, lest = "";
    const kan = harHand() && !es && !o.start && !o.noye && o.haand !== false && HAANDORD.test(l[0]);
    function tegn() {
      boks.innerHTML = ""; hf = null; inp = null;
      if (modus === "haand") { const d = E("div", "haandboks"); boks.append(d); lest = ""; hf = haandfelt(d, l[0], true, api); }
      else { inp = E(o.start || l[0].length > 40 ? "textarea" : "input", "skrivefelt"); Object.assign(inp, { value: o.start || "", spellcheck: false, autocomplete: "off" }); for (const [k, v] of [["autocapitalize", "none"], ["autocorrect", "off"], ["aria-label", "Svaret ditt"], ["lang", o.sprak || "nb"], ["enterkeyhint", "done"]]) inp.setAttribute(k, v); if (inp.tagName === "TEXTAREA") inp.rows = Math.max(2, Math.min(7, Math.ceil((o.start || "").length / 34) + 1)); else inp.placeholder = o.plass || HJ(o, "Skriv her", "Write here"); inp.oninput = api.endret; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); api.sjekk(); } }; boks.append(inp); if (matchMedia("(pointer:fine)").matches) inp.focus({ preventScroll: true }); }
      if (kan) { const b = E("button", "bytt", modus === "haand" ? "⌨️ Bruk tastaturet" : "✍️ Skriv for hånd"); b.onclick = () => { modus = modus === "haand" ? "tast" : "haand"; tegn(); api.endret(); }; boks.append(b); }
      if (!inp || o.tegn === undefined && !es) return;
      tastatur(boks, o.tegn || ESTEGN([...l, o.start || ""]), k => { inp.setRangeText(k, inp.selectionStart, inp.selectionEnd, "end"); inp.focus(); api.endret(); }, "ekstra");
    }
    tegn();
    const naa = () => inp ? inp.value : lest;
    return {
      klar: () => hf ? hf.klar() : naa().trim() !== "" && !(o.start && naa() === o.start),
      tast(k) { if (hf) hf.tast(k); },
      sjekk() {
        if (hf) return hf.sjekk();
        const g = ordne(naa(), krav(o)), ok = l.some(x => ordne(x, krav(o)) === g); if (ok) return { ok, gitt: g };
        const ak = l.map(x => aksenthjelp(o, naa(), x)).find(Boolean); if (ak) return { ok: false, nesten: true, gitt: g, melding: ak };
        const s = l.map(x => ordne(x, krav(o))).sort((a, b) => avstand(a, g) - avstand(b, g))[0]; let m;
        if (o.noye && ordne(s) === ordne(g)) m = s.toLowerCase() === g.toLowerCase() ? "Nesten! Se på store og små bokstaver." : "Ordene er riktige. Se på tegnene.";
        else if ((m = ordhjelp(naa(), g, s))) ;
        else if (avstand(s, g) === 1 && s.length > 2) m = g.length < s.length ? "Nesten! Det mangler en bokstav eller et tegn." : g.length > s.length ? "Nesten! Det er en bokstav eller et tegn for mye." : "Nesten! Én bokstav er feil.";
        return { ok: false, gitt: g, melding: m };
      },
      laas(ok) { if (inp) { inp.disabled = true; inp.classList.add(ok ? "riktig" : "feil"); } else if (hf) hf.laas(); el.querySelectorAll(".bytt,.taster").forEach(b => b.hidden = true); }
    };
  }
};
// I en hel setning sies det hvilket ord som ikke stemmer med det nærmeste riktige svaret
function ordhjelp(raa, g, s) {
  const a = g.split(" "), b = s.split(" "), R = raa.trim().split(/\s+/), delAv = (k, l) => { let i = 0; for (const x of l) if (x === k[i]) i++; return i === k.length; }; if (b.length < 3 || R.length !== a.length) return "";
  if (a.length === b.length) { const u = a.map((x, i) => i).filter(i => a[i] !== b[i]), O = u.map(i => R[i].replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, "")); if (O.some(x => !x)) return ""; if ([...a].sort().join(" ") === [...b].sort().join(" ")) return "Ordene er riktige. Se på rekkefølgen."; return u.length === 1 ? `Nesten! Se en gang til på ordet «${O[0]}».` : u.length === 2 && b.length > 4 ? `Nesten! Se en gang til på «${O[0]}» og «${O[1]}».` : ""; }
  return a.length === b.length - 1 && delAv(a, b) ? "Nesten! Det mangler ett ord." : a.length === b.length + 1 && delAv(b, a) ? "Nesten! Det er ett ord for mye." : "";
}
function avstand(a, b) { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const q = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } } return d[b.length]; }

/* ---------- Skriv for hånd ----------  ord, spor: følg strekene. Uten håndskrift bygges ordet av brikker. */
TYPER.haand = {
  gyldig: o => typeof o.ord === "string" && /^[A-Za-zÆØÅæøå0-9]{1,9}$/.test(o.ord) ? [] : ["ord kan bare ha 1–9 bokstaver eller sifre: " + o.ord],
  fasit: o => T(o.ord),
  bygg(el, o, api) {
    if (!harHand()) { const c = TYPER.bygg.bygg(el, { svar: [...o.ord], ekstra: stokk([...(/^\d+$/.test(o.ord) ? "0123456789" : "aeosltrnm")].filter(x => !o.ord.includes(x))).slice(0, 2) }, api); return c; }
    const d = E("div", "haandboks"); el.append(d); if (!o.spor) return haandfelt(d, o.ord, !!o.lyd, api, !o.lyd || /(^|[^a-zæøå])(stor|store|liten|lille|små)([^a-zæøå]|$)/i.test(o.sp || ""));
    let ferdig = false; const h = HAND.spor(d, o.ord, { ferdig: () => { ferdig = true; api.endret(); setTimeout(() => d.isConnected && api.svar(), 350); } });
    return { klar: () => ferdig, sjekk: () => ({ ok: true }), laas() { h.stopp(); } };
  }
};

/* ---------- Bygg av brikker ----------  svar: [biter], ekstra: [biter], skille: "" eller " ", ogsaa: [andre riktige som ferdig tekst] */
TYPER.bygg = {
  gyldig: o => { const f = []; if (!Array.isArray(o.svar) || o.svar.length < 2) f.push("svar må være minst to biter"); else if (!o.svar.every(erTekst)) f.push("tom bit"); if ((o.svar || []).length + (o.ekstra || []).length > 14) f.push("for mange biter"); if (o.ogsaa && o.ogsaa.some(x => typeof x !== "string")) f.push("ogsaa skal være ferdige tekster"); return f; },
  fasit: o => T(o.svar.join(o.skille || "")),
  bygg(el, o, api) {
    const b = stokk([...o.svar, ...(o.ekstra || [])]), lagt = [], felt = E("div", "byggfelt"), bank = E("div", "bank"); el.append(felt, bank); if (o.skille) felt.classList.add("ord");
    const bilder = b.every(x => bareBilde(x)), br = i => E("button", "brikke" + (bilder ? " bilde" : ""), T(b[i])); bank.classList.toggle("bilder", bilder);
    const tegn = () => { felt.innerHTML = lagt.length ? "" : `<span class="tomt">${o.tomt ? T(o.tomt) : o.svar.length < 2 || new Set(o.svar.map(nk)).size > 1 ? HJ(o, "Trykk på brikkene i riktig rekkefølge", "Tap the tiles in the right order") : HJ(o, "Trykk på brikkene du trenger", "Tap the tiles you need")}</span>`; lagt.forEach((i, p) => { const k = br(i); k.onclick = () => { lagt.splice(p, 1); PLING.trykk(); tegn(); }; felt.append(k); }); bank.innerHTML = ""; b.forEach((_, i) => { const k = br(i); if (lagt.includes(i)) { k.disabled = true; k.classList.add("brukt"); } k.onclick = () => { lagt.push(i); PLING.trykk(); if (o.lyd !== undefined || o.siBrikke) SI(b[i]); tegn(); }; bank.append(k); }); api.endret(); };
    tegn(); const naa = () => lagt.map(i => b[i]).join(o.skille || ""), tett = x => ordne(x, true).replace(/\s+/g, ""), rette = [o.svar.join(o.skille || ""), ...(o.ogsaa || [])].map(tett);   // mellomrom teller ikke
    return {
      klar: () => lagt.length > 1 || lagt.length === b.length,
      sjekk() { const g = ordne(naa(), true), ok = rette.includes(tett(g)); let i = 0; const s = o.svar; while (i < lagt.length && i < s.length && b[lagt[i]] === s[i]) i++; return { ok, gitt: g, melding: ok || o.ogsaa ? undefined : i ? (i === 1 ? "Den første brikken er riktig." : `De ${tallord(i)} første brikkene er riktige.`) : undefined }; },
      laas(ok) { bank.hidden = true; felt.classList.add(ok ? "riktig" : "feil"); felt.querySelectorAll("button").forEach(k => k.disabled = true); }
    };
  }
};

/* ---------- Sett i rekkefølge ----------  svar: [i riktig rekkefølge], liggende */
TYPER.rekke = {
  gyldig: o => !Array.isArray(o.svar) || o.svar.length < 3 || o.svar.length > 8 ? ["svar må ha 3–8 ting"] : !o.svar.every(erTekst) ? ["tom ting"] : ulike(o.svar) ? [] : ["to like ting: " + o.svar.map(nk).join(" / ")],
  fasit: o => o.liggende || o.svar.some(x => x && x.f && !x.t) ? visListe(o.svar, " → ") : `<ol class="fasitliste">${o.svar.map(x => `<li>${visBit(x)}</li>`).join("")}</ol>`,
  bygg(el, o, api) {
    let l; do l = stokk(o.svar); while (l.every((x, i) => x === o.svar[i])); const lyd = bildelyd(o, l), valgt = [], boks = E("div", "rekke" + (o.liggende ? " liggende" : "") + (o.mono ? " mono" : "")); el.append(boks);
    const kn = l.map((x, i) => { const b = E("button", "rekkek", `<i></i><span>${visBit(x)}</span>`); b.onclick = () => { const p = valgt.indexOf(i); if (p >= 0) valgt.splice(p); else valgt.push(i); if (valgt.length === l.length - 1 && p < 0) valgt.push(l.findIndex((_, j) => !valgt.includes(j))); lyd.si(i) || PLING.trykk(); tegn(); }; boks.append(b); return b; });
    const tegn = () => { kn.forEach((b, i) => { const p = valgt.indexOf(i); b.firstChild.textContent = p < 0 ? "" : p + 1; b.classList.toggle("pa", p >= 0); }); api.endret(); }; tegn();
    return {
      klar: () => valgt.length === l.length,
      sjekk() { const r = valgt.filter((i, p) => nk(l[i]) === nk(o.svar[p])).length; return { ok: r === l.length, melding: r ? `${r === 1 ? "Én står" : tallord(r)[0].toUpperCase() + tallord(r).slice(1) + " står"} på riktig plass.` : undefined }; },
      laas(ok) { const r = ok ? valgt.map(i => kn[i]) : o.svar.map(x => kn[l.findIndex(y => nk(y) === nk(x))]); r.forEach((b, i) => { boks.append(b); b.firstChild.textContent = i + 1; }); kn.forEach(b => { b.disabled = true; b.classList.add("riktig"); }); }
    };
  }
};

/* ---------- Finn par ----------  par: [[venstre, høyre], …] */
TYPER.par = {
  gyldig: o => { const f = []; if (!Array.isArray(o.par) || o.par.length < 2 || o.par.length > 6) return ["par må ha 2–6 par"]; if (!o.par.every(p => p.length === 2 && erTekst(p[0]) && erTekst(p[1]))) f.push("tomt i par"); if (!ulike(o.par.map(p => p[0]))) f.push("to like til venstre: " + o.par.map(p => nk(p[0])).join(" / ")); return f; },
  fasit: o => `<ul class="fasitliste par">${o.par.map(p => `<li>${visListe(p, " ↔ ")}</li>`).join("")}</ul>`,
  bygg(el, o, api) {
    const V = stokk(o.par), H = stokk(o.par), til = V.map(() => -1), boks = E("div", "par"), kv = E("div"), kh = E("div"); let a = 0; boks.append(kv, kh); el.append(boks);
    // Skal ordet leses og kobles til bildet, sier bildet ingenting: da ville det røpet svaret.
    const lyder = [V, H].map((R, s) => { const y = bildelyd(o, R.map(p => p[s])); return R.some((p, i) => y.ord[i] && nk(p[1 - s]).replace(/\*/g, "").toLowerCase() === y.ord[i]) ? bildelyd(o, []) : y; });
    const lag = (p, i, side, hvor) => { const b = E("button", "parkn", `<span>${visBit(p[side])}</span><i></i>`); hvor.append(b); b.onclick = () => { lyder[side].si(i) || PLING.trykk(); if (!side) { a = i; } else { const gml = til.indexOf(i); if (gml >= 0) til[gml] = -1; if (a < 0) a = til.indexOf(-1); til[a] = i; const n = til.findIndex((x, j) => x < 0 && j > a); a = n >= 0 ? n : til.indexOf(-1); } tegn(); }; return b; };
    const bv = V.map((p, i) => lag(p, i, 0, kv)), bh = H.map((p, i) => lag(p, i, 1, kh));
    const tegn = () => { bv.forEach((b, i) => { b.classList.toggle("aktiv", i === a); b.dataset.p = til[i] >= 0 ? i + 1 : ""; b.lastChild.textContent = til[i] >= 0 ? i + 1 : ""; }); bh.forEach((b, i) => { const p = til.indexOf(i); b.dataset.p = p >= 0 ? p + 1 : ""; b.lastChild.textContent = p >= 0 ? p + 1 : ""; }); api.endret(); }; tegn();
    const rett = i => til[i] >= 0 && nk(H[til[i]][1]) === nk(V[i][1]);
    return {
      klar: () => til.every(x => x >= 0),
      sjekk() { const r = V.filter((_, i) => rett(i)).length; return { ok: r === V.length, melding: r ? `${r} av ${V.length} par er riktige.` : undefined }; },
      feil() { til.forEach((x, i) => { if (!rett(i)) til[i] = -1; }); a = til.indexOf(-1); tegn(); },
      laas() { const brukt = new Set(); V.forEach((p, i) => { til[i] = H.findIndex((q, j) => !brukt.has(j) && nk(q[1]) === nk(p[1])); brukt.add(til[i]); }); a = -1; tegn(); [...bv, ...bh].forEach(b => { b.disabled = true; b.classList.add("riktig"); }); }
    };
  }
};

/* ---------- Sorter i kurver ----------  kurver: [navn], ting: [[tekst, kurvnummer], …] */
TYPER.sorter = {
  gyldig: o => { const f = []; if (!Array.isArray(o.kurver) || o.kurver.length < 2 || o.kurver.length > 4) return ["kurver må være 2–4"]; if (!Array.isArray(o.ting) || o.ting.length < 3 || o.ting.length > 10) return ["ting må være 3–10"]; o.ting.forEach(t => { if (!erTekst(t[0]) || !Number.isInteger(t[1]) || t[1] < 0 || t[1] >= o.kurver.length) f.push("ugyldig ting " + JSON.stringify(t)); }); if (!ulike(o.ting.map(t => t[0]))) f.push("to like ting"); return f; },
  fasit: o => `<ul class="fasitliste">${o.kurver.map((k, i) => `<li><b>${T(k)}${/[?!:]$/.test(k) ? "" : ":"}</b> ${visListe(o.ting.filter(t => t[1] === i).map(t => t[0]), o.ting.some(t => /, /.test(t[0])) ? "; " : ", ") || "ingen"}</li>`).join("")}</ul>`,
  bygg(el, o, api) {
    const l = stokk(o.ting), lyd = bildelyd(o, l.map(t => t[0])), hvor = l.map(() => -1), topp = E("div", "sortkort"), rad = E("div", "kurver"); el.append(topp, rad);
    const kb = o.kurver.map((k, j) => { const n = Math.max(...String(k).replace(/\{en:|[}*]/g, "").split(/[\s\/\u00ad-]+/).map(w => w.length)), d = E("div", "kurv"), b = E("button", "kurvkn" + (n > 15 ? " lang2" : n > 12 ? " lang1" : ""), T(k)), i = E("div", "kurvi"); b.onclick = () => { const n = hvor.indexOf(-1); if (n < 0) return; hvor[n] = j; tegn(); lyd.si(hvor.indexOf(-1)) || PLING.trykk(); }; d.append(b, i); rad.append(d); return i; });
    const tegn = () => { const n = hvor.indexOf(-1); topp.innerHTML = n < 0 ? `<span class="tomt">Alt er sortert. Trykk på et kort for å flytte det.</span>` : `<div class="sortnaa${lyd.ord[n] ? " medlyd" : ""}${l[n][0].f || bareBilde(l[n][0]) ? " bare" : ""}"><div>${visBit(l[n][0])}</div></div><small>${l.filter((_, i) => hvor[i] < 0).length} igjen</small>`; const kort = topp.querySelector(".medlyd"); if (kort) { kort.setAttribute("role", "button"); kort.setAttribute("aria-label", "Hør ordet"); kort.onclick = () => lyd.si(n); } kb.forEach((d, j) => { d.innerHTML = ""; l.forEach((t, i) => { if (hvor[i] !== j) return; const b = E("button", "brikke liten", visBit(t[0])); b.onclick = () => { hvor[i] = -1; PLING.trykk(); tegn(); }; b.dataset.i = i; d.append(b); }); }); api.endret(); }; tegn();
    return {
      klar: () => !hvor.includes(-1),
      sjekk() { const g = l.filter((t, i) => hvor[i] !== t[1]).length; return { ok: !g, melding: g ? `${g === 1 ? "Ett kort ligger" : g + " kort ligger"} i feil kurv.` : undefined }; },
      feil() { l.forEach((t, i) => { if (hvor[i] !== t[1]) hvor[i] = -1; }); tegn(); },
      laas() { l.forEach((t, i) => { hvor[i] = t[1]; }); tegn(); topp.hidden = true; el.querySelectorAll("button").forEach(b => { b.disabled = true; if (b.classList.contains("brikke")) b.classList.add("riktig"); }); }
    };
  }
};

/* ---------- Fyll inn ----------  tekst: "Jeg [har|hadde|ha] en [hund]." Første er riktig. Bare ett alternativ: man skriver selv, og godta: [["I am"], …] gir flere riktige svar per hull. */
const fyllDeler = t => String(t).split(/(\[[^\]]+\])/).filter(x => x !== "").map(x => x[0] === "[" ? { valg: x.slice(1, -1).split("|") } : { t: x });
TYPER.fyll = {
  gyldig: o => { const f = [], g = fyllDeler(o.tekst || "").filter(d => d.valg); if (!g.length) f.push("ingen hull i teksten: " + o.tekst); g.forEach(d => { if (d.valg.some(x => !x.trim())) f.push("tomt valg i " + d.valg.join("|")); if (!ulike(d.valg)) f.push("like valg i " + d.valg.join("|")); }); if (g.length > 8) f.push("for mange hull"); if (o.godta && (!Array.isArray(o.godta) || o.godta.length > g.length || o.godta.some((x, i) => x && (!Array.isArray(x) || (x.length && g[i].valg.length > 1))))) f.push("godta skal være én liste per hull, og bare for hull man skriver i selv"); return f; },
  fasit: o => fyllDeler(o.tekst).map(d => d.valg ? `<b class="gr">${T(d.valg[0])}</b>` : T(d.t)).join(""),
  bygg(el, o, api) {
    const deler = fyllDeler(o.tekst), hull = deler.filter(d => d.valg), svar = hull.map(() => ""), p = E("div", "fylltekst"), bank = E("div", "bank"); el.append(p, bank); hull.forEach(h => { h.l = stokk(h.valg); }); let a = 0, k = 0; const kn = [];
    deler.forEach(d => { if (!d.valg) { p.append(E("span", "", T(d.t))); return; } const i = k++; let b; if (d.valg.length === 1) { b = E("input", "hull skriv"); b.style.width = Math.max(3, d.valg[0].length + 1) + "ch"; for (const [q, v] of [["autocapitalize", "none"], ["autocorrect", "off"], ["spellcheck", "false"], ["autocomplete", "off"], ["lang", o.sprak || "nb"], ["aria-label", "Tomt felt " + (i + 1)]]) b.setAttribute(q, v); b.oninput = () => { svar[i] = b.value; api.endret(); }; b.onfocus = () => { a = i; tegn(); }; b.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); api.sjekk(); } }; } else { b = E("button", "hull"); b.setAttribute("aria-label", "Tomt felt " + (i + 1)); b.onclick = () => { a = i; tegn(); }; } kn.push(b); p.append(b); });
    // Tegn og orddeler som står inntil feltet, følger med det til neste linje: «beine▢», «▢.»
    kn.forEach(b => { const n = b.nextSibling, q = b.previousSibling, t = n && n.firstChild && n.firstChild.nodeType === 3 ? n.firstChild : null, u = q && q.tagName === "SPAN" && q.className !== "fast" && q.lastChild && q.lastChild.nodeType === 3 ? q.lastChild : null, m = t && (t.data.match(/^[^\s]{1,10}(?=\s|$)/) || t.data.match(/^[.,;:!?»)]+/)), f = u && u.data.match(/(?:^|\s)([^\s]{1,10})$/); if (!m && !f) return;
      const s = E("span", "fast"); p.insertBefore(s, b); if (f) { s.append(f[1]); u.data = u.data.slice(0, -f[1].length); } s.append(b); if (m) { s.append(m[0]); t.data = t.data.slice(m[0].length); } });
    const tegn = () => { kn.forEach((b, i) => { b.classList.toggle("aktiv", i === a && !b.disabled); if (b.tagName === "BUTTON") b.innerHTML = svar[i] ? T(svar[i]) : "&nbsp;"; }); bank.innerHTML = ""; const h = hull[a]; if (h && h.l.length > 1) h.l.forEach(x => { const b = E("button", "brikke", T(x)); b.setAttribute("aria-pressed", svar[a] === x); b.onclick = () => { svar[a] = x; PLING.trykk(); const n = svar.findIndex((s, j) => !s && hull[j].l.length > 1); if (n >= 0) a = n; tegn(); }; bank.append(b); }); api.endret(); }; tegn();
    if (o.sprak === "es" && hull.some(h => h.valg.length === 1)) tastatur(el, ESTEGN(hull.map(h => h.valg[0])), q => { const b = kn[a]; if (!b || b.tagName !== "INPUT" || b.disabled) return; b.setRangeText(q, b.selectionStart, b.selectionEnd, "end"); svar[a] = b.value; b.focus(); api.endret(); }, "ekstra");
    const ok1 = i => hull[i].valg.length === 1 ? [hull[i].valg[0], ...((o.godta || [])[i] || [])].some(x => ordne(svar[i], o.noye) === ordne(x, o.noye)) : svar[i] === hull[i].valg[0];
    return {
      klar: () => svar.every(s => s.trim()),
      sjekk() { const gale = hull.map((_, i) => i).filter(i => !ok1(i)), g = gale.length, ak = g && gale.map(i => hull[i].valg.length > 1 ? "" : [hull[i].valg[0], ...((o.godta || [])[i] || [])].map(x => aksenthjelp(o, svar[i], x)).find(Boolean) || ""); if (g && ak.every(Boolean)) return { ok: false, nesten: true, gitt: svar.join("|"), melding: ak[0] }; return { ok: !g, gitt: svar.join("|"), melding: g && hull.length > 1 ? `${g === 1 ? "Ett felt er" : g + " felt er"} feil.` : undefined }; },
      feil() { hull.forEach((_, i) => { kn[i].classList.toggle("riktig", ok1(i)); if (!ok1(i) && kn[i].tagName === "BUTTON") svar[i] = ""; }); a = Math.max(0, hull.findIndex((_, i) => !ok1(i))); tegn(); },
      laas() { bank.hidden = true; const ta = el.querySelector(".taster"); if (ta) ta.hidden = true; hull.forEach((h, i) => { svar[i] = h.valg[0]; kn[i].disabled = true; if (kn[i].tagName === "INPUT") kn[i].value = h.valg[0]; kn[i].classList.add("riktig"); }); tegn(); }
    };
  }
};

/* ---------- Trykk på ord i teksten ----------  tekst: "Den [store] hunden løp [fort]." Eller biter: [setninger] + svar: [nummer] */
function merkBiter(o) { if (o.biter) return o.biter.map((t, i) => ({ t, r: o.svar.includes(i), s: true })); const ut = []; String(o.tekst || "").replace(/\[([^\]]+)\]|([A-Za-zÆØÅæøåÀ-ÿ0-9]+(?:[-'’][A-Za-zÆØÅæøåÀ-ÿ0-9]+)*)|(\s+)|([^\sA-Za-zÆØÅæøåÀ-ÿ0-9[\]]+)/g, (m, r, w, rom, tegn) => { ut.push(r ? { t: r, r: true, o: true } : w ? { t: w, o: true } : { t: rom ? " " : tegn }); return ""; }); return ut; }
TYPER.merk = {
  gyldig: o => { const f = []; if (o.biter && (!Array.isArray(o.svar) || !o.svar.length || o.svar.some(i => !o.biter[i]))) f.push("svar skal være nummer i biter"); const b = merkBiter(o), r = b.filter(x => x.r).length; if (!r) f.push("ingenting er merket som riktig"); if (r === b.filter(x => x.o || x.s).length) f.push("alt er riktig"); return f; },
  fasit: o => o.biter ? o.svar.map(i => T(o.biter[i])).join("<br>") : merkBiter(o).map(b => b.r ? `<b class="gr">${escT(b.t)}</b>` : escT(b.t)).join(""),
  bygg(el, o, api) {
    const b = merkBiter(o), n = b.filter(x => x.r).length, ogsaa = (o.godta || []).map(x => String(x).toLowerCase()), okei = i => b[i].r || !b[i].s && ogsaa.includes(String(b[i].t).toLowerCase()), pa = new Set(), p = E("div", "merktekst" + (o.biter ? " setn" : "") + (o.mono ? " mono" : "")); el.append(p); if (o.visAntall !== false && !o.biter) el.append(E("p", "liten", b.every(x => !x.r || /^[a-zæøå]$/i.test(x.t)) ? (n === 1 ? "Finn én bokstav." : `Finn ${tallord(n)} bokstaver.`) : n === 1 ? HJ(o, "Finn ett ord.", "Find one word.") : HJ(o, `Finn ${tallord(n)}.`, `Find ${["", "", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] || n}.`)));
    let siste = null, foran = ""; const kn = b.map((x, i) => { if (!x.o && !x.s) { const m = /^([.,;:!?»)…]*)([^¿¡«(]*)([¿¡«(]*)$/.exec(x.t) || ["", "", x.t, ""]; if (siste && m[1]) { const s = E("span", "fast"); siste.replaceWith(s); s.append(siste, m[1]); } else if (m[1]) p.append(document.createTextNode(m[1])); if (m[2]) p.append(document.createTextNode(m[2])); foran = m[3]; if (foran && !b.slice(i + 1).length) p.append(document.createTextNode(foran)); siste = null; return null; } const k = E("button", "merko", x.s ? T(x.t) : escT(x.t)); k.setAttribute("aria-pressed", "false"); k.onclick = () => { if (pa.has(i)) pa.delete(i); else { if (n === 1) { pa.forEach(j => kn[j].setAttribute("aria-pressed", "false")); pa.clear(); } pa.add(i); } k.setAttribute("aria-pressed", pa.has(i)); PLING.trykk(); api.endret(); }; if (foran) { const s = E("span", "fast"); s.append(foran, k); p.append(s); foran = ""; } else p.append(k); siste = k; if (x.s) p.append(document.createTextNode(" ")); return k; });
    return {
      klar: () => pa.size > 0,
      sjekk() { const g = [...pa].filter(i => !okei(i)).length, m = Math.max(0, n - (pa.size - g)); return { ok: !g && !m, gitt: [...pa].map(i => b[i].t).join("|"), melding: g ? (g === 1 ? "Ett av dem du merket, er feil." : `${g} av dem du merket, er feil.`) : m ? `Det mangler ${m === 1 ? "ett" : m} til.` : undefined }; },
      feil() { pa.forEach(i => { if (!okei(i)) { pa.delete(i); kn[i].setAttribute("aria-pressed", "false"); } }); api.endret(); },
      laas() { kn.forEach((k, i) => { if (!k) return; k.disabled = true; if (b[i].r || pa.has(i) && okei(i)) k.classList.add("riktig"); else if (pa.has(i)) k.classList.add("feil"); }); }
    };
  }
};

/* ---------- Dra i en figur: felles for tallinje, koordinater og klokke ---------- */
function draI(el, ved) {
  const pos = e => { const s = el.querySelector("svg"), r = s.getBoundingClientRect(), v = s.viewBox.baseVal; return [(e.clientX - r.left) / r.width * v.width, (e.clientY - r.top) / r.height * v.height]; }; let ned = false;
  el.style.touchAction = "none";
  el.addEventListener("pointerdown", e => { if (el.dataset.laast) return; ned = true; try { el.setPointerCapture(e.pointerId); } catch (x) {} ved(pos(e), "ned"); e.preventDefault(); });
  el.addEventListener("pointermove", e => { if (ned && !el.dataset.laast) ved(pos(e), "dra"); });
  ["pointerup", "pointercancel"].forEach(n => el.addEventListener(n, e => { if (ned) { ned = false; if (!el.dataset.laast) ved(pos(e), "opp"); } }));
}

/* ---------- Plasser på tallinja ----------  svar, fra, til, steg (strekene), vis (hvilke tall som står), snapp, tol */
const linjetall = (o, v) => o.fmt && o.fmt(v) || tall(v);
TYPER.tallinje = {
  gyldig: o => { const f = []; if (![o.svar, o.fra, o.til].every(x => typeof x === "number" && isFinite(x))) return ["svar, fra og til må være tall"]; if (o.svar < o.fra || o.svar > o.til) f.push("svaret er utenfor linja"); if (o.vis !== undefined && !(o.vis > 0)) f.push("vis er avstanden mellom tallene på linja, for eksempel 10"); const s = o.snapp || o.steg || 1; if (o.tol === undefined && Math.abs((o.svar - o.fra) / s - Math.round((o.svar - o.fra) / s)) > 1e-6) f.push("svaret treffer ikke et steg på " + s); if ((o.til - o.fra) / (o.steg || 1) > 100) f.push("for mange streker"); return f; },
  fasit: o => F.tallinje({ fra: o.fra, til: o.til, steg: o.steg || 1, vis: o.vis, merk: [[o.svar, "gronn", linjetall(o, o.svar)]], fmt: o.fmt }),
  bygg(el, o, api) {
    const s = o.snapp || o.steg || 1, d = E("div", "dra"); let v = null; el.append(d);
    const tegn = (m = []) => { d.innerHTML = F.tallinje({ fra: o.fra, til: o.til, steg: o.steg || 1, vis: o.vis, fmt: o.fmt, merk: [...(o.merk || []), ...(v === null ? [] : [[v, "rod"]]), ...m], d: -9 }); }; tegn();
    draI(d, ([x]) => { const w = 460, ma = F.tallinjemarg({ fra: o.fra, til: o.til, steg: o.steg || 1, vis: o.vis, fmt: o.fmt }), r = o.fra + (x - ma) / (w - 2 * ma) * (o.til - o.fra); v = Math.max(o.fra, Math.min(o.til, Math.round(Math.round((r - o.fra) / s) * s * 1e6 + o.fra * 1e6) / 1e6)); tegn(); api.endret(); });
    const mange = (o.til - o.fra) / s > 15; if (mange) { const r = E("div", "steg1"); [["◀", -1, "Ett steg til venstre"], ["▶", 1, "Ett steg til høyre"]].forEach(([t, k, n]) => { const b = E("button", "brikke liten", t); b.setAttribute("aria-label", n); b.onclick = () => { v = v === null ? (k > 0 ? o.fra : o.til) : Math.max(o.fra, Math.min(o.til, Math.round((v + k * s) * 1e6) / 1e6)); PLING.trykk(); tegn(); api.endret(); }; r.append(b); }); el.append(r); }
    el.append(E("p", "liten", "Trykk på linja, eller dra prikken." + (mange ? " Pilene flytter ett steg." : "")));
    return { klar: () => v !== null, sjekk: () => ({ ok: Math.abs(v - o.svar) <= (o.tol === undefined ? 1e-6 : o.tol), gitt: linjetall(o, v), melding: v < o.svar ? "Tallet ligger lenger til høyre." : "Tallet ligger lenger til venstre." }), laas(ok) { d.dataset.laast = 1; el.querySelectorAll(".steg1 button").forEach(b => { b.disabled = true; }); if (!ok || v !== o.svar) tegn([[o.svar, "gronn", linjetall(o, o.svar)]]); } };
  }
};

/* ---------- Tegn punkter ----------  svar: [[x, y], …] eller paa: x => y med antall; x, y: [fra, til]; linje; graf: valg til F.graf */
TYPER.plott = {
  gyldig: o => { const f = [], X = o.x || [-5, 5], Y = o.y || [-5, 5], s = o.steg || 1; if (o.paa) { let n = 0; for (let x = X[0]; x <= X[1]; x += s) { const y = o.paa(x); if (isFinite(y) && y >= Y[0] && y <= Y[1] && Math.abs(y / (o.stegY || s) - Math.round(y / (o.stegY || s))) < 1e-9) n++; } if (n < (o.antall || 2)) f.push("grafen treffer for få rutepunkter: " + n); } else if (!Array.isArray(o.svar) || !o.svar.length) f.push("svar mangler"); else o.svar.forEach(([x, y]) => { if (!(x >= X[0] && x <= X[1] && y >= Y[0] && y <= Y[1])) f.push(`punktet (${x}, ${y}) er utenfor`); if (Math.abs(x / s - Math.round(x / s)) > 1e-9 || Math.abs(y / (o.stegY || s) - Math.round(y / (o.stegY || s))) > 1e-9) f.push(`punktet (${x}, ${y}) ligger ikke i et rutekryss`); }); return f; },
  fasit: o => F.graf({ x: o.x || [-5, 5], y: o.y || [-5, 5], steg: o.steg || 1, stegY: o.stegY, ...(o.graf || {}), f: [...((o.graf || {}).f || []), ...(o.paa ? [{ f: o.paa, farge: "gronn", d: 0 }] : [])], punkt: o.paa ? [] : [...((o.graf || {}).punkt || []).map(q => ({ ...q, d: 0 })), ...o.svar.map(p => ({ x: p[0], y: p[1], navn: `(${tall(p[0])}, ${tall(p[1])})`, farge: "gronn", d: 0 }))], linje: o.linje && !o.paa ? [{ x1: o.svar[0][0], y1: o.svar[0][1], x2: o.svar[1][0], y2: o.svar[1][1] }] : [] }),
  bygg(el, o, api) {
    const X = o.x || [-5, 5], Y = o.y || [-5, 5], s = o.steg || 1, sy = o.stegY || s, n = o.paa ? o.antall || 2 : o.svar.length, M = F.grafmaal({ ...(o.graf || {}), x: X, y: Y, b: 360, h: undefined, steg: s, stegY: sy }), { b, h, ml, m } = M, p = [], d = E("div", "dra plott"); el.append(d);
    const tegn = (ekstra = {}) => { const l = []; if (o.linje && p.length > 1) { const [q, r] = [p[0], p[p.length - 1]]; if (q[0] !== r[0]) { const a = (r[1] - q[1]) / (r[0] - q[0]), c = q[1] - a * q[0]; l.push({ x1: X[0], y1: a * X[0] + c, x2: X[1], y2: a * X[1] + c, farge: "bla" }); } } d.innerHTML = F.graf({ x: X, y: Y, b, h, steg: s, stegY: sy, ...(o.graf || {}), f: [...((o.graf || {}).f || []).map(g => ({ ...g, anim: false })), ...(ekstra.f || [])], linje: [...((o.graf || {}).linje || []), ...l], punkt: [...((o.graf || {}).punkt || []).map(q => ({ ...q, d: -9 })), ...p.map((q, i) => ({ x: q[0], y: q[1], d: -9, farge: "rod", navn: (o.navn || [])[i] })), ...(ekstra.p || [])] }); }; tegn();
    draI(d, ([x, y], hva) => { const r = (v, st, l) => Math.max(l[0], Math.min(l[1], Math.round(Math.round(v / st) * st * 1e6) / 1e6)), q = [r(X[0] + (x - ml) / (b - ml - m) * (X[1] - X[0]), s, X), r(Y[0] + (h - m - y) / (h - 2 * m) * (Y[1] - Y[0]), sy, Y)]; if (hva === "ned") { const i = p.findIndex(z => z[0] === q[0] && z[1] === q[1]); if (i >= 0) p.splice(i, 1); else { if (p.length >= n) p.shift(); p.push(q); } PLING.trykk(); } else if (hva === "dra" && p.length) { const z = p[p.length - 1]; if (z[0] !== q[0] || z[1] !== q[1]) p[p.length - 1] = q; } tegn(); api.endret(); });
    el.append(E("p", "liten", n === 1 ? "Trykk der punktet skal være." : `Sett ${tallord(n)} punkter. Trykk på et punkt for å fjerne det.`));
    const lik = (q, r) => Math.abs(q[0] - r[0]) < 1e-6 && Math.abs(q[1] - r[1]) < 1e-6;
    return { klar: () => p.length === n, sjekk: () => ({ ok: o.paa ? p.every(q => Math.abs(o.paa(q[0]) - q[1]) < 1e-6) && new Set(p.map(q => q[0])).size === n : o.ordnet ? o.svar.every((q, i) => lik(q, p[i])) : o.svar.every(q => p.some(r => lik(q, r))), gitt: p.map(q => q.map(z => tall(z)).join(";")).join(" "), melding: !o.paa && n === 1 && lik([p[0][1], p[0][0]], o.svar[0]) ? "Du har byttet om. Først bortover (x), så oppover (y)." : undefined }), laas(ok) { d.dataset.laast = 1; if (!ok) tegn(o.paa ? { f: [{ f: o.paa, farge: "gronn", d: 0 }] } : { p: o.svar.map(q => ({ x: q[0], y: q[1], farge: "gronn", navn: `(${tall(q[0])}, ${tall(q[1])})`, d: 0 })) }); } };
  }
};

/* ---------- Skriv et uttrykk ----------  svar: "2x+3"; vars: "x"; form: "faktorisert" | "utvidet"; konstant: +C godtas og kreves; foran: "f'(x) =" */
const ledd = t => t.o === "+" || t.o === "-" ? [...ledd(t.a), ...ledd(t.b)] : [t];
const harParentesSum = t => t && typeof t === "object" && ((t.o === "*" || t.o === "^") && [t.a, t.b].some(x => x && (x.o === "+" || x.o === "-") && variabler(x).length) || harParentesSum(t.a) || harParentesSum(t.b));
const blader = t => t.a === undefined ? 1 : blader(t.a) + (t.b ? blader(t.b) : 0);
// Faktorene i et uttrykk: 2(x+1)^2 -> [2, x+1, x+1]
const faktorer = t => t.o === "neg" ? faktorer(t.a) : t.o === "*" ? [...faktorer(t.a), ...faktorer(t.b)] : t.o === "^" && Number.isInteger(t.b.n) && t.b.n > 0 && t.b.n < 9 ? Array(t.b.n).fill(faktorer(t.a)).flat() : [t];
// Tallet som går opp i alle leddene i en sum: 3x+6 -> 3
const fellesTall = t => { const l = ledd(t); if (l.length < 2) return 1; const v = Object.fromEntries(variabler(t).map(x => [x, 1])), k = l.map(x => Math.abs(regn(x, v))); return k.every(x => Number.isInteger(x) && x > 0) ? k.reduce(sfd) : 1; };
// En brøk med hele tall som kan forkortes: 6/4 eller 4x/6
const koeff = t => t.n !== undefined ? t.n : t.o === "neg" ? koeff(t.a) : t.o === "*" ? koeff(t.a) * koeff(t.b) : fellesTall(t);
const ukortet = t => { if (!t || typeof t !== "object") return false; if (t.o === "/") { const a = koeff(t.a), b = koeff(t.b); let u = Math.abs(a), v = Math.abs(b); if (Number.isInteger(u) && Number.isInteger(v) && u && v) { while (v) [u, v] = [v, u % v]; if (u > 1) return true; } } return ukortet(t.a) || ukortet(t.b); };
// Har eleven bare skrevet av uttrykket som står i oppgaven?
const nakenTex = s => String(s).replace(/\\(?:left|right|cdot|[,;! ])|[\s{}()\\]/g, "");
const avskrift = (g, sp, svar) => { const n = nakenTex(uttrykkTex(lesUttrykk(g))); return n !== nakenTex(uttrykkTex(lesUttrykk(svar))) && (String(sp).match(/\$[^$]+\$/g) || []).some(x => nakenTex(x.slice(1, -1)) === n); };
function formOk(t, form, fasit) {
  const F0 = lesUttrykk(fasit);
  if (form === "faktorisert") {
    const x = t.o === "neg" ? t.a : t; if (x.o !== "*" && x.o !== "^") return "Uttrykket er riktig, men det skal faktoriseres (skrives som et produkt).";
    const f = faktorer(t), g = faktorer(F0), n = l => l.filter(q => variabler(q).length).length, s = l => l.reduce((a, q) => a * fellesTall(q), 1);
    return n(f) < n(g) || s(f) > s(g) ? "Riktig så langt, men du kan faktorisere mer." : true;
  }
  if (form === "utvidet") return harParentesSum(t) ? "Uttrykket er riktig, men gang ut parentesene." : ledd(t).length > ledd(F0).length ? "Riktig så langt, men du kan trekke sammen mer." : true;
  if (form === "enkel" && ukortet(t)) return "Riktig verdi, men brøken kan forkortes.";
  if (form === "enkel") return ledd(t).length > ledd(F0).length || blader(t) > blader(F0) + 2 ? "Riktig verdi, men skriv det enklere." : true;
  return true;
}
TYPER.uttrykk = {
  gyldig: o => { const f = []; try { const t = lesUttrykk(o.svar); if (!likeUttrykk(o.svar, o.svar)) f.push("svaret kan ikke regnes ut: " + o.svar); const ok = formOk(t, o.form, o.svar); if (ok !== true) f.push("fasiten har ikke riktig form: " + o.svar); MT(uttrykkTex(t)); (o.ogsaa || []).forEach(lesUttrykk); } catch (e) { f.push("svar: " + e.message + " (" + o.svar + ")"); } return f; },
  fasit: o => (o.foran ? T(o.foran) + " " : "") + MT(uttrykkTex(lesUttrykk(o.svar)) + (o.konstant ? "+C" : "")),
  bygg(el, o, api) {
    const vs = o.vars || variabler(lesUttrykk(o.svar)).join("") || "", boks = E("div", "uttrykk", `${o.foran ? `<span class="enhet">${T(o.foran)}</span>` : ""}<input class="skrivefelt" inputmode="none" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Svaret ditt" placeholder="Skriv uttrykket">`), forh = E("div", "forh"), inp = boks.querySelector("input"); el.append(boks, forh);
    const vis = () => { try { forh.innerHTML = inp.value.trim() ? MT(uttrykkTex(lesUttrykk(renset().replace(/\+C$/, ""))) + (/\+C$/.test(renset()) ? "+C" : ""), true) : ""; forh.classList.remove("rar"); } catch (e) { forh.classList.add("rar"); } api.endret(); }, renset = () => inp.value.replace(/\s/g, "");
    const inn = k => { if (k === "⌫") { const a = inp.selectionStart, b = inp.selectionEnd; if (a !== b) inp.setRangeText("", a, b, "end"); else if (a) inp.setRangeText("", a - 1, a, "end"); } else { inp.setRangeText(k, inp.selectionStart, inp.selectionEnd, "end"); } vis(); };
    const avansert = (o.trinn || 0) >= 12 || (o.trinn || 0) >= 11 && /ln|lg|sin|cos|tan|e\^|π/.test([].concat(o.svar).join(" ")), rad = ["7", "8", "9", "+", "-", "⌫", "4", "5", "6", ["*", "·"], ["/", "÷"], ["^", "xⁿ"], "1", "2", "3", "(", ")", ["√(", "√"], "0", ",", ...[...vs], ...(o.konstant ? ["C"] : []), ...(avansert ? ["e", "π", ["ln(", "ln"], ["lg(", "lg"], ["sin(", "sin"], ["cos(", "cos"], ["tan(", "tan"]] : o.pi ? ["π"] : [])];
    tastatur(el, rad, inn, "uttr"); inp.oninput = vis; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); api.sjekk(); } }; if (matchMedia("(pointer:fine)").matches) inp.focus({ preventScroll: true });
    return {
      klar: () => inp.value.trim() !== "" && !forh.classList.contains("rar"),
      sjekk() { let g = renset(); if (o.konstant) { if (!/\+C$/i.test(g)) { let nesten = false; try { nesten = likeUttrykk(g, o.svar); } catch (e) {} return { ok: false, nesten, melding: nesten ? "Nesten! Husk integrasjonskonstanten: + C." : "Husk også + C til slutt." }; } g = g.replace(/\+C$/i, ""); } try { let ok = likeUttrykk(g, o.svar, o.tol) || (o.ogsaa || []).some(x => likeUttrykk(g, x, o.tol)); if (o.konstant && !ok) { const d = lesUttrykk(`(${g})-(${o.svar})`), v = variabler(d)[0] || "x", a = [1.3, 2.1, 3.7].map(x => regn(d, { [v]: x })); ok = a.every(isFinite) && Math.max(...a) - Math.min(...a) < 1e-7; } if (ok) { const f = avskrift(g, o.sp, o.svar) ? "Det er uttrykket fra oppgaven. Nå skal du regne det om." : formOk(lesUttrykk(g), o.form, o.svar); if (f !== true) return { ok: false, nesten: true, melding: f }; } return { ok, gitt: g }; } catch (e) { return { ok: false, nesten: true, melding: e.message }; } },
      laas(ok) { inp.disabled = true; inp.classList.add(ok ? "riktig" : "feil"); el.querySelector(".taster").hidden = true; }
    };
  }
};

/* ---------- Løsninger av en likning ----------  svar: ["2", "-3"] (tom liste: ingen løsning), navn: "x" */
TYPER.losninger = {
  gyldig: o => { const f = []; if (!Array.isArray(o.svar)) return ["svar må være en liste"]; o.svar.forEach(s => { try { if (!isFinite(regn(lesUttrykk(String(s))))) f.push("kan ikke regnes ut: " + s); } catch (e) { f.push(e.message + " " + s); } }); const v = o.svar.map(s => { try { return regn(lesUttrykk(String(s))); } catch (e) { return NaN; } }); if (v.some((x, i) => v.some((y, j) => j > i && Math.abs(x - y) < 1e-9))) f.push("samme løsning to ganger"); return f; },
  fasit: o => o.svar.length ? MT(o.svar.map(s => `${o.navn || "x"}=${uttrykkTex(lesUttrykk(String(s)))}`).join(" \\lor ")) : "Ingen løsning",
  bygg(el, o, api) {
    const n = o.navn || "x", l = [""], boks = E("div", "losn"), kn = E("div", "bank"); let a = 0, ingen = false; el.append(boks, kn);
    const mer = E("button", "brikke liten", "+ en løsning til"), nei = E("button", "brikke liten", "Ingen løsning"); kn.append(mer, nei); mer.onclick = () => { if (l.length < 4) { l.push(""); a = l.length - 1; ingen = false; tegn(); } }; nei.onclick = () => { ingen = !ingen; tegn(); };
    const tegn = () => { boks.innerHTML = ""; nei.setAttribute("aria-pressed", ingen); if (!ingen) l.forEach((v, i) => { const r = E("div", "tallrad", `<span class="enhet">${MT(n + (l.length > 1 ? "_" + (i + 1) : "") + "=")}</span>`), b = E("button", "tallfelt" + (i === a ? " aktiv" : "")); try { b.innerHTML = v ? MT(uttrykkTex(lesUttrykk(v))) : ""; } catch (e) { b.textContent = v.replace(/-/g, "−").replace(/\*/g, "·"); } b.setAttribute("aria-label", "Løsning " + (i + 1)); b.onclick = () => { a = i; tegn(); }; r.append(b); if (l.length > 1) { const x = E("button", "fjern", "✕"); x.setAttribute("aria-label", "Fjern"); x.onclick = () => { l.splice(i, 1); a = Math.min(a, l.length - 1); tegn(); }; r.append(x); } boks.append(r); }); api.endret(); };
    const inn = k => { ingen = false; l[a] = k === "⌫" ? l[a].slice(0, -1) : l[a] + k; tegn(); };
    tastatur(el, ["7", "8", "9", ["-", "−"], "⌫", "4", "5", "6", ["/", "÷"], ["√(", "√"], "1", "2", "3", "(", ")", "0", ",", "+", ["^", "xⁿ"], ["π", "π"], ...((o.trinn || 0) >= 11 ? ["e", ["ln(", "ln"], ["lg(", "lg"], ["*", "·"]] : [])], inn, "losnt"); tegn();
    const verdi = s => regn(lesUttrykk(s));
    return {
      klar: () => ingen || l.every(v => { try { return isFinite(verdi(v)); } catch (e) { return false; } }),
      sjekk() { if (ingen) return { ok: !o.svar.length, gitt: "ingen", melding: o.svar.length ? "Det finnes en løsning." : undefined }; const v = l.map(verdi), s = o.svar.map(x => verdi(String(x))), tol = o.tol === undefined ? 1e-7 : o.tol, r = s.filter(x => v.some(y => Math.abs(x - y) <= tol)).length, g = v.filter(y => !s.some(x => Math.abs(x - y) <= tol)).length; return { ok: r === s.length && !g && s.length > 0, gitt: v.map(x => tall(x)).join(" "), melding: r && !g && r < s.length ? "Riktig, men det finnes flere løsninger." : r && g ? "Én av løsningene er riktig." : undefined }; },
      laas(ok) { kn.hidden = true; el.querySelector(".taster").hidden = true; boks.querySelectorAll("button").forEach(b => { b.disabled = true; if (b.classList.contains("tallfelt")) b.classList.add(ok ? "riktig" : "feil"); }); },
      tast(k) { if (/^[\d+\-(),/^]$/.test(k)) inn(k); else if (k === "Backspace") inn("⌫"); }
    };
  }
};

/* ---------- Still klokka ----------  svar: [time, minutt], steg: 5 */
TYPER.klokke = {
  gyldig: o => Array.isArray(o.svar) && o.svar[0] >= 0 && o.svar[0] < 24 && o.svar[1] >= 0 && o.svar[1] < 60 && o.svar[1] % (o.steg || 5) === 0 ? [] : ["ugyldig tid " + JSON.stringify(o.svar)],
  fasit: o => F.klokke(o.svar[0], o.svar[1], { s: 130, d: 0 }),
  bygg(el, o, api) {
    const st = o.steg || 5, d = E("div", "dra klokke"), k = E("div", "bank"); let t = (o.start || [12, 0])[0] * 60 + (o.start || [12, 0])[1], rort = false; el.append(d, k);
    const tegn = () => { d.innerHTML = F.klokke(Math.floor(t / 60) % 12, t % 60, { s: 230, anim: false }); api.endret(); }, flytt = n => { t = ((t + n) % 720 + 720) % 720; rort = true; tegn(); };
    draI(d, ([x, y]) => { const m = Math.round(((Math.atan2(x - 115, 115 - y) * 180 / Math.PI + 360) % 360) / 6 / st) * st % 60; let dm = m - t % 60; if (dm > 30) dm -= 60; if (dm < -30) dm += 60; if (dm) flytt(dm); });
    [["−1 time", -60], ["+1 time", 60]].forEach(([n, v]) => { const b = E("button", "brikke liten", n); b.onclick = () => { PLING.trykk(); flytt(v); }; k.append(b); }); tegn();
    el.append(E("p", "liten", "Dra den røde langviseren rundt. Den blå timeviseren følger med."));
    return { klar: () => rort, sjekk() { const h = Math.floor(t / 60) % 12, m = t % 60, H = o.svar[0] % 12, M = o.svar[1]; return { ok: h === H && m === M, gitt: h + ":" + m, melding: h === H ? "Timen er riktig. Se på langviseren." : m === M ? "Langviseren er riktig. Se på timen." : undefined }; }, laas(ok) { d.dataset.laast = 1; k.hidden = true; if (!ok) d.innerHTML = F.klokke(o.svar[0] % 12, o.svar[1], { s: 230 }); } };
  }
};

/* ---------- Fargelegg en brøk ----------  svar: [teller, nevner], deler: antall biter i figuren, form */
TYPER.brokfarg = {
  gyldig: o => { const [t, n] = o.svar || [], d = o.deler || n; return Number.isInteger(t) && Number.isInteger(n) && t <= n && Number.isInteger(t * d / n) && d <= 24 ? [] : ["brøken går ikke opp i figuren: " + o.svar + " av " + d]; },
  fasit: o => F.brok(o.svar[0] * (o.deler || o.svar[1]) / o.svar[1], o.deler || o.svar[1], { form: o.form, f: "gronn", d: 0, tekst: false }),
  bygg(el, o, api) {
    const n = o.deler || o.svar[1], pa = new Set(), d = E("div", "fargbrok"); el.append(d); d.innerHTML = F.brok(0, n, { form: o.form, tekst: false, s: 190 });
    const p = [...d.querySelectorAll("path,rect")]; p.forEach((x, i) => { x.style.cursor = "pointer"; x.setAttribute("tabindex", "0"); x.setAttribute("role", "button"); x.setAttribute("aria-label", "Del " + (i + 1)); const v = () => { if (d.dataset.laast) return; pa.has(i) ? pa.delete(i) : pa.add(i); x.style.fill = pa.has(i) ? FARGE.rod : ""; PLING.trykk(); api.endret(); }; x.onclick = v; x.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); e.stopPropagation(); v(); } }; });
    el.append(E("p", "liten", "Trykk på delene for å fargelegge dem.")); const rett = o.svar[0] * n / o.svar[1];
    return { klar: () => pa.size > 0, sjekk: () => ({ ok: pa.size === rett, gitt: String(pa.size), melding: pa.size > rett ? "Det er for mange." : "Det er for få." }), laas(ok) { d.dataset.laast = 1; if (!ok) p.forEach((x, i) => { x.style.fill = i < rett ? FARGE.gronn : ""; }); } };
  }
};

/* ---------- Betal med penger ----------  svar: kroner, mynter: [verdier som kan brukes] */
TYPER.penger = {
  gyldig: o => { const l = o.mynter || [1, 5, 10, 20]; if (!Number.isInteger(o.svar) || o.svar < 1) return ["svar må være hele kroner"]; let r = o.svar, n = 0; l.slice().sort((a, b) => b - a).forEach(m => { n += Math.floor(r / m); r %= m; }); return r ? ["beløpet kan ikke betales med " + l] : n > 12 ? ["krever for mange mynter (" + n + ")"] : []; },
  fasit: o => { const ut = []; let r = o.svar; (o.mynter || [1, 5, 10, 20]).slice().sort((a, b) => b - a).forEach(m => { while (r >= m) { ut.push(m); r -= m; } }); return F.penger(ut, { d: 0 }); },
  bygg(el, o, api) {
    const l = (o.mynter || [1, 5, 10, 20]).slice().sort((a, b) => a - b), lagt = [], bord = E("div", "bord"), bank = E("div", "bank"); el.append(bord, bank); const sum = () => lagt.reduce((a, b) => a + b, 0);
    const tegn = () => { bord.innerHTML = lagt.length ? "" : `<span class="tomt">Legg pengene her</span>`; lagt.forEach((v, i) => { const b = E("button", "mynt", F.penger([v], { d: -9 })); b.setAttribute("aria-label", "Ta bort " + v + " kroner"); b.onclick = () => { lagt.splice(i, 1); PLING.trykk(); tegn(); }; bord.append(b); }); api.endret(); };
    l.forEach(v => { const b = E("button", "mynt", F.penger([v], { d: -9 })); b.setAttribute("aria-label", v + " kroner"); b.onclick = () => { if (lagt.length < 20) { lagt.push(v); PLING.trykk(); tegn(); } }; bank.append(b); }); tegn();
    return { klar: () => lagt.length > 0, sjekk: () => ({ ok: sum() === o.svar, gitt: String(sum()), melding: `Du har lagt ${tall(sum())} kroner. ` + (sum() > o.svar ? "Det er for mye." : "Det er for lite.") }), laas() { bank.hidden = true; bord.querySelectorAll("button").forEach(b => b.disabled = true); } };
  }
};

/* ---------- Skriv fritt ----------  sjekk: [punkter å sjekke selv], eksempel: et forslag, min: antall ord, start: begynnelse */
TYPER.fri = {
  gyldig: o => { const f = []; if (!Array.isArray(o.sjekk) || o.sjekk.length < 2 || !o.sjekk.every(x => typeof x === "string")) f.push("sjekk må ha minst to punkter"); if (typeof o.eksempel !== "string" || o.eksempel.length < 10) f.push("eksempel mangler"); return f; },
  fasit: o => T(o.eksempel), fri: true,
  bygg(el, o, api) {
    const min = o.min || 5, ta = E("textarea", "skrivefelt stor"); Object.assign(ta, { rows: min > 40 ? 9 : 5, value: o.start || "", placeholder: HJ(o, "Skriv her …", "Write here …"), lang: o.sprak || "nb" }); ta.setAttribute("aria-label", "Teksten din"); const tel = E("p", "liten"), sj = E("div", "sjekkliste"); el.append(ta); if (o.sprak === "es") tastatur(el, ESTEGN(["¿"]), k => { ta.setRangeText(k, ta.selectionStart, ta.selectionEnd, "end"); ta.focus(); ta.oninput(); }, "ekstra"); el.append(tel, sj); ta.onkeydown = e => e.stopPropagation();
    const ord = () => (ta.value.match(/[A-Za-zÆØÅæøåÀ-ÿ0-9]+/g) || []).length; sj.innerHTML = `<b>Sjekk teksten din før du er ferdig:</b>` + o.sjekk.map(x => `<label><input type="checkbox"><span>${T(x)}</span></label>`).join("");
    const tegn = () => { tel.textContent = ord() < min ? `${ord()} av minst ${min} ord` : `${ord()} ord`; api.endret(); }; ta.oninput = tegn; sj.onchange = tegn; tegn();
    return { klar: () => ord() >= min && [...sj.querySelectorAll("input")].every(i => i.checked), sjekk: () => ({ ok: true, tekst: ta.value.trim() }), laas() { ta.disabled = true; sj.hidden = true; const t = el.querySelector(".taster"); if (t) t.hidden = true; } };
  }
};

/* ---------- Felles for alle ---------- */
// Alt som må være på plass i en oppgave. Brukes av test.js, og av spillet for å hoppe over en ødelagt oppgave.
function sjekkOppgave(o) {
  if (!o || typeof o !== "object") return ["oppgaven er tom"];
  if (o.passasje || Array.isArray(o.deler)) { const f = []; if (!o.passasje || !o.passasje.tekst) f.push("passasje mangler tekst"); if (!Array.isArray(o.deler) || !o.deler.length) f.push("deler er tom"); else o.deler.forEach((d, i) => sjekkOppgave(d).forEach(x => f.push(`del ${i + 1}: ${x}`))); return f; }
  const t = TYPER[o.type]; if (!t) return ["ukjent type: " + o.type];
  const f = t.gyldig(o); if (typeof o.sp !== "string" || !o.sp.trim()) f.push("sp (spørsmålet) mangler");
  if (o.losning === undefined && !t.fri) f.push("losning (forklaringen) mangler");
  if (o.hor) { if (!o.hortekst) f.push("hor må ha hortekst: det eleven får lese i stedet når man ikke kan høre"); try { [].concat(o.hor).forEach(s => F.lyd(s)); } catch (e) { f.push("hor: " + e.message); } }   // musikk som spilles (tegn/musikk.js)
  const steg = [].concat(o.losning === undefined ? [] : o.losning).map(s => typeof s === "string" ? { t: s } : s); if (steg.some(s => !s || typeof s.t !== "string")) f.push("losning har et steg uten t");
  try { [o.sp, o.hint, o.hortekst, o.enhet, o.foran, ...steg.map(s => s.t), ...Object.values(o.hvis || {}), ...[].concat(o.valg || [], o.feil || [], o.riktige || []).filter(x => typeof x === "string")].forEach(x => { if (x !== undefined) { T(x); tale(x); } }); if (!f.length) t.fasit(o); } catch (e) { f.push(e.message); }
  const alt = [o.sp, o.hint, o.fig, ...steg.map(s => s.t + (s.f || ""))].join(" "); if (/undefined|NaN|\[object|Infinity/.test(alt)) f.push("«undefined», «NaN» eller lignende i teksten: " + (/.{0,40}(undefined|NaN|\[object|Infinity).{0,20}/.exec(alt) || [""])[0]);
  return f;
}
/* ---------- Trykk på kartet ----------
   kart: "europa", svar: "FR" eller ["NO", "SE"] (alle skal trykkes på), eller punkt: [["Oslo", 59.9, 10.7], …] + svar: "Oslo" (ett av punktene, uten navn).
   Utsnitt og pynt som i F.kart: utsnitt, rundt, farg, navn, elver, tekst, linje. Navnet på det riktige landet må ikke stå på kartet. */
TYPER.kart = {
  gyldig: o => { const f = [], K = typeof KARTET !== "undefined" && KARTET && KARTET.kart[o.kart]; if (!K) return ["ukjent kart: " + o.kart]; const l = [].concat(o.svar);
    if (o.punkt) { const n = o.punkt.map(p => p[0]); if (!n.includes(o.svar)) f.push("svaret er ikke blant punktene"); if (n.length < 3) f.push("minst tre punkter"); if (!ulike(n)) f.push("like punkter"); const [vx, vy, vb, vh] = kartUtsnitt(o.kart, o), q = o.punkt.map(p => kartPunkt(o.kart, p[1], p[2])); q.forEach((z, i) => { if (!z || z[0] < vx || z[1] < vy || z[0] > vx + vb || z[1] > vy + vh) f.push("punktet er utenfor kartet: " + n[i]); q.forEach((y, j) => { if (j > i && z && y && Math.hypot(z[0] - y[0], z[1] - y[1]) < vb / 18) f.push(`punktene ligger for tett til å trykke på: ${n[i]} og ${n[j]}`); }); }); }
    else { const egne = K.egne.split(" ").concat(o.kart === "norge" ? [] : Object.keys(K.d)); if (!l.length || l.some(k => !egne.includes(k) || !K.m[k])) f.push(`kartet ${o.kart} har ikke ${l.filter(k => !egne.includes(k))}`); else { const [vx, vy, vb, vh] = kartUtsnitt(o.kart, o); l.forEach(k => { const m = K.m[k]; if (m[0] < vx || m[1] < vy || m[0] > vx + vb || m[1] > vy + vh) f.push("svaret er utenfor utsnittet: " + k); }); } if (o.navn === true || [].concat(o.navn || []).some(k => l.includes(k))) f.push("navnet på svaret står på kartet"); if (o.farg && !Array.isArray(o.farg) && l.length === 1 && o.farg[l[0]] && Object.values(o.farg).filter(x => x === o.farg[l[0]]).length < 2) f.push("fargen røper svaret"); }
    return f; },
  fasit: o => T([].concat(o.svar).map(k => o.punkt ? k : kartNavn(o.kart, k)).join(", ")),
  bygg(el, o, api) {
    const K = KARTET.kart[o.kart], l = [].concat(o.svar), flere = l.length > 1, pa = new Set(), d = E("div", "kartb"), hele = kartUtsnitt(o.kart, o); let v = hele.slice(), laast = false, vis = {}; el.append(d);
    const egne = K.egne.split(" ").filter(k => K.m[k]), punkt = o.punkt && o.punkt.map(p => [p[0], ...kartPunkt(o.kart, p[1], p[2])]), pynt = { utsnitt: o.utsnitt, rundt: o.rundt, luft: o.luft, navn: o.navn, elver: o.elver, fjell: o.fjell, tekst: o.tekst, linje: o.linje, plater: o.plater, farg: o.farg, deler: o.deler, maks: 620, d: -9, smaa: !punkt };
    const tegn = () => {
      const farg = { ...(Array.isArray(o.farg) ? Object.fromEntries(o.farg.map(k => [k, "bla"])) : o.farg || {}) }; if (!punkt) { pa.forEach(k => { farg[k] = "gul"; }); Object.assign(farg, vis); }
      d.innerHTML = F.kart(o.kart, { ...pynt, farg, navn: laast && !punkt ? [...new Set([...Object.keys(vis), ...(Array.isArray(o.navn) ? o.navn : [])])] : o.navn, alt: "Kart. Trykk på riktig sted." }); const s = d.querySelector("svg"), k = v[2] / 360;
      if (punkt) s.insertAdjacentHTML("beforeend", punkt.map(([n, x, y]) => { const f = vis[n] || (pa.has(n) ? "gul" : "rod"); return `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd((pa.has(n) || vis[n] ? 9 : 7) * k)}" fill="${fv(f)}" stroke="var(--ink)" stroke-width="${rd(1.8 * k)}"/>${vis[n] ? `<text x="${rd(x)}" y="${rd(y - 12 * k)}" font-size="${rd(13 * k)}" font-weight="800" text-anchor="middle" fill="var(--ink)" paint-order="stroke" stroke="var(--kort)" stroke-width="${rd(3 * k)}">${escT(n)}</text>` : ""}`; }).join(""));
      s.setAttribute("viewBox", v.map(rd).join(" "));
    };
    // Det nærmeste landet (eller punktet) innen en fingerbredde
    const finn = (x, y) => { const k = v[2] / 360; if (punkt) { const q = punkt.map(p => [Math.hypot(p[1] - x, p[2] - y), p[0]]).sort((a, b) => a[0] - b[0])[0]; return q[0] < 34 * k ? q[1] : null; } const s = d.querySelector("svg"), p = s.createSVGPoint(), hit = (x, y) => { p.x = x; p.y = y; for (const e of s.querySelectorAll(".k-land path")) if (egne.includes(e.dataset.k) && e.isPointInFill(p)) return e.dataset.k; return null; };
      // Treffer man et land, gjelder det, unntatt rett på ringen rundt et bitte lite land. Ellers det nærmeste.
      const smaa = grense => { let b = [grense, null]; for (const e of egne) { const m = K.m[e]; if (Math.max(m[3], m[4]) / k < 11) { const a = Math.hypot(m[0] - x, m[1] - y); if (a < b[0]) b = [a, e]; } } return b[1]; }, rett = hit(x, y), m0 = rett && K.m[rett], n = smaa((rett ? 5 : 16) * k);
      if (rett && (!n || Math.max(m0[3], m0[4]) / k < 11 || Math.hypot(m0[0] - x, m0[1] - y) < Math.hypot(K.m[n][0] - x, K.m[n][1] - y))) return rett; if (n) return n;
      for (const r of [5, 10, 15]) for (let i = 0; i < 8; i++) { const h = hit(x + Math.cos(i * Math.PI / 4) * r * k, y + Math.sin(i * Math.PI / 4) * r * k); if (h) return h; } return null; };
    const holdInne = () => { v[2] = Math.max(hele[2] / 8, Math.min(hele[2], v[2])); v[3] = v[2] * hele[3] / hele[2]; v[0] = Math.max(hele[0], Math.min(hele[0] + hele[2] - v[2], v[0])); v[1] = Math.max(hele[1], Math.min(hele[1] + hele[3] - v[3], v[1])); }, zoom = (f, x = v[0] + v[2] / 2, y = v[1] + v[3] / 2) => { const a = (x - v[0]) / v[2], b = (y - v[1]) / v[3]; v[2] *= f; holdInne(); v[0] = x - a * v[2]; v[1] = y - b * v[3]; holdInne(); tegn(); kn(); };
    // Ett trykk velger, to fingre (eller knappene) forstørrer, og er kartet forstørret, kan det dras
    const f = new Map(); let dratt = 0, start = null; const pkt = e => { const s = d.querySelector("svg"), r = s.getBoundingClientRect(), q = Math.min(r.width / v[2], r.height / v[3]); return [v[0] + (e.clientX - r.left - (r.width - v[2] * q) / 2) / q, v[1] + (e.clientY - r.top - (r.height - v[3] * q) / 2) / q, q]; };
    d.addEventListener("pointerdown", e => { f.set(e.pointerId, [e.clientX, e.clientY]); if (f.size === 1) { dratt = 0; start = [e.clientX, e.clientY]; } else dratt = 99; d.style.touchAction = v[2] < hele[2] - .1 || f.size > 1 ? "none" : "pan-y"; if (v[2] < hele[2] - .1) try { d.setPointerCapture(e.pointerId); } catch (x) {} });
    d.addEventListener("pointermove", e => { const a = f.get(e.pointerId); if (!a) return; const q = pkt(e)[2]; if (f.size === 2) { const andre = [...f].find(([i]) => i !== e.pointerId)[1], for0 = Math.hypot(a[0] - andre[0], a[1] - andre[1]), naa = Math.hypot(e.clientX - andre[0], e.clientY - andre[1]); f.set(e.pointerId, [e.clientX, e.clientY]); if (for0 > 8 && naa > 8) { const m = pkt({ clientX: (e.clientX + andre[0]) / 2, clientY: (e.clientY + andre[1]) / 2 }); zoom(for0 / naa, m[0], m[1]); } return; } dratt = Math.max(dratt, Math.hypot(e.clientX - start[0], e.clientY - start[1])); if (v[2] < hele[2] - .1 && dratt > 6) { v[0] -= (e.clientX - a[0]) / q; v[1] -= (e.clientY - a[1]) / q; holdInne(); d.querySelector("svg").setAttribute("viewBox", v.map(rd).join(" ")); } f.set(e.pointerId, [e.clientX, e.clientY]); });
    d.addEventListener("pointercancel", e => f.delete(e.pointerId));
    d.addEventListener("pointerup", e => { const hadde = f.delete(e.pointerId); if (!hadde || laast || dratt > 9) return; const [x, y] = pkt(e), k = finn(x, y); if (!k) return; if (pa.has(k)) pa.delete(k); else { if (!flere) pa.clear(); else if (pa.size >= l.length) return; pa.add(k); } PLING.trykk(); tegn(); api.endret(); });
    const r = E("div", "kartkn"), b1 = E("button", "brikke liten", "＋"), b2 = E("button", "brikke liten", "－"); b1.setAttribute("aria-label", "Større kart"); b2.setAttribute("aria-label", "Mindre kart"); b1.onclick = () => { const s = [...pa][0], m = s && (punkt ? punkt.find(p => p[0] === s).slice(1) : K.m[s]); zoom(.55, ...(m ? [m[0], m[1]] : [])); }; b2.onclick = () => zoom(1 / .55); const kn = () => { b2.disabled = v[2] > hele[2] - .1; b1.disabled = v[2] < hele[2] / 7; }; r.append(b2, E("span", "liten", flere ? `Trykk på ${tallord(l.length)} steder.` : "Trykk på kartet."), b1); el.append(r); tegn(); kn();
    const navn = k => punkt ? k : kartNavn(o.kart, k);
    return {
      klar: () => pa.size === l.length,
      sjekk() { const g = [...pa], ok = g.length === l.length && g.every(k => l.includes(k)), feil = g.filter(k => !l.includes(k)); return { ok, gitt: g.map(navn).join(", "), melding: ok || punkt && !o.navngi && punkt.length < 3 ? undefined : flere ? `${feil.map(navn).join(" og ")} ${feil.length > 1 ? "er ikke med" : "er ikke med"}.` : `Du trykte på ${navn(g[0])}.` }; },
      laas() { laast = true; v = hele.slice(); pa.forEach(k => { vis[k] = l.includes(k) ? "gronn" : "rod"; }); l.forEach(k => { vis[k] = "gronn"; }); tegn(); }
    };
  }
};
/* ---------- Trykk på en del av en tegning ----------
   bilde: "oye", svar: "linse" eller ["linse", "iris"] (alle skal trykkes på), blant: nøklene som kan velges (alle delene ellers), o: valgene til F.bilde (aldri navnet på svaret). */
TYPER.trykk = {
  gyldig: o => { const f = [], B = typeof BILDER !== "undefined" && BILDER[o.bilde]; if (!B) return ["ukjent bilde: " + o.bilde]; const l = [].concat(o.svar), kan = o.blant || Object.keys(B.deler); if (!l.length || !l.every(k => kan.includes(k))) f.push("svaret kan ikke velges: " + l); if (kan.some(k => !B.deler[k])) f.push("bildet har ikke delen " + kan.filter(k => !B.deler[k])); if (kan.length < 3) f.push("minst tre deler å velge mellom"); const v = o.o || {}; if (v.navn === true || [].concat(v.navn || [], v.spor || [], v.lys || []).some(k => l.includes(k))) f.push("tegningen røper svaret"); if (!f.length) { const s = F.bilde(o.bilde, { ...v, anim: false }); kan.forEach(k => { if (!s.includes(`data-d="${k}"`)) f.push("delen er ikke på tegningen: " + k); }); } return f; },
  fasit: o => T([].concat(o.svar).map(k => delNavn(o.bilde, k)).join(", ")),
  bygg(el, o, api) {
    const l = [].concat(o.svar), kan = o.blant || Object.keys(BILDER[o.bilde].deler), flere = l.length > 1, pa = new Set(); let laast = false; const d = E("div", "trykkb"); d.innerHTML = F.bilde(o.bilde, { ...o.o, alt: `${/^verk_/.test(o.bilde) ? "Bilde" : "Tegning"}. Trykk på riktig del.` }); el.append(d, E("p", "liten midtt", flere ? `Trykk på ${tallord(l.length)} deler.` : `Trykk på ${/^verk_/.test(o.bilde) ? "bildet" : "tegningen"}.`)); const svg = d.querySelector("svg");
    const merk = (kl, k, paa) => svg.querySelectorAll(`[data-d="${k}"]`).forEach(g => g.classList.toggle(kl, paa));
    d.addEventListener("click", e => { if (laast) return; const k = finnDel(svg, e.clientX, e.clientY, kan); if (!k) return; if (pa.has(k)) { pa.delete(k); merk("valgt", k, false); } else { if (!flere) { pa.forEach(x => merk("valgt", x, false)); pa.clear(); } else if (pa.size >= l.length) return; pa.add(k); merk("valgt", k, true); } PLING.trykk(); api.endret(); });
    return {
      klar: () => pa.size === l.length,
      sjekk() { const g = [...pa], ok = g.length === l.length && g.every(k => l.includes(k)), feil = g.filter(k => !l.includes(k)); return { ok, gitt: g.join(","), melding: ok ? undefined : flere ? `${stor1(feil.map(k => delNavn(o.bilde, k)).join(" og "))} er ikke med.` : `Du trykte på ${delNavn(o.bilde, g[0])}.` }; },
      laas() { laast = true; pa.forEach(k => { merk("valgt", k, false); merk(l.includes(k) ? "ok" : "gal", k, true); }); l.forEach(k => merk("ok", k, true)); d.insertAdjacentHTML("beforeend", ""); const h = document.createElement("div"); h.innerHTML = F.bilde(o.bilde, { ...o.o, anim: false, navn: [...new Set([...[].concat(((o.o || {}).navn) || []), ...l])] }); const n = h.querySelector(".b-navn"); if (n) { const g = svg.querySelector(".b-navn"); if (g) g.remove(); svg.append(n); } }
    };
  }
};
const delNavn = (b, k) => (BILDER[b].deler[k] || [k])[0].replace(/-?\n/g, m => m[0] === "-" ? "" : " "), stor1 = t => t ? t[0].toUpperCase() + t.slice(1) : t;
/* ---------- Still på en modell ----------
   sim: "kast", start: {…} (der modellen står når oppgaven åpnes), maal: { rekkevidde: [39, 42] } (verdiene fra modellen, minst og størst), riktige: { v: 20, a: 45 } (en innstilling som er riktig),
   vis: ["a"] (gliderne eleven får bruke, alle ellers), avlesning: false (skjul tallene). */
TYPER.sim = {
  gyldig: o => { const f = [], S = typeof SIM !== "undefined" && SIM[o.sim]; if (!S) return ["ukjent modell: " + o.sim]; if (!o.maal || !Object.keys(o.maal).length) return ["maal mangler"]; if (!o.riktige) return ["riktige mangler"]; const st = { ...S.start, ...o.start }, r = { ...st, ...o.riktige }; for (const k of Object.keys(o.maal)) if (S.verdi(r)[k] === undefined) f.push("modellen har ikke verdien " + k); if (f.length) return f; if (!simOk(o, r)) f.push("riktige er ikke innenfor maal: " + JSON.stringify(S.verdi(r))); if (simOk(o, st)) f.push("modellen står riktig fra start"); for (const [k, v] of Object.entries(o.riktige)) { const g = S.styr[k]; if (!g) f.push("ukjent glider: " + k); else if (o.vis && !o.vis.includes(k) && v !== st[k]) f.push("glideren er skjult: " + k); else if ((o.bare || {})[k] && !(o.bare[k].includes(v) && o.bare[k].includes(st[k]))) f.push("knappen er ikke med i bare: " + k); else if (typeof g[1] !== "object" && (v < g[1] || v > g[2] || Math.abs((v - g[1]) / g[3] - Math.round((v - g[1]) / g[3])) > 1e-6)) f.push(`${k} = ${v} kan ikke stilles inn`); } return f; },
  fasit: o => T(Object.entries(o.riktige).map(([k, v]) => `${SIM[o.sim].styr[k][0]}: ${simVerdi(SIM[o.sim].styr[k], v)}`).join(", ") + " (for eksempel)"),
  bygg(el, o, api) {
    let rort = false; const d = E("div", "simb"); d.dataset.klar = 1; el.append(d); const m = simKoble(d, o.sim, o.start || {}, { vis: o.vis, avlesning: o.avlesning, bare: o.bare, stille: true }, () => { rort = true; api.endret(); });
    return { klar: () => rort, sjekk() { const ok = simOk(o, m.o), S = SIM[o.sim]; return { ok, gitt: Object.entries(S.styr).filter(([k]) => !o.vis || o.vis.includes(k)).map(([k, s]) => simVerdi(s, m.o[k])).join(", ") }; }, laas(ok) { if (!simOk(o, m.o)) m.sett({ ...o.start, ...o.riktige }); m.laas(); } };
  }
};
const simOk = (o, v) => { const x = SIM[o.sim].verdi(v); return Object.entries(o.maal).every(([k, m]) => Array.isArray(m) ? x[k] >= m[0] - 1e-9 && x[k] <= m[1] + 1e-9 : x[k] === m); };
/* ---------- Balanser en reaksjonslikning ----------
   venstre: ["H2", "O2"], hoyre: ["H2O"], svar: [2, 1, 2] (de minste hele tallene, i rekkefølge), tell: true viser hvor mange atomer det er på hver side, tilstand: ["g", "g", "l"], navn: ["hydrogen", "oksygen", "vann"] */
const balSum = (l, k) => { const n = {}; l.forEach((f, i) => { const a = atomer(f); for (const x in a) n[x] = (n[x] || 0) + a[x] * k[i]; }); return n; };
const balOk = (o, k) => { const v = balSum(o.venstre, k), h = balSum(o.hoyre, k.slice(o.venstre.length)); return [...new Set([...Object.keys(v), ...Object.keys(h)])].every(x => (v[x] || 0) === (h[x] || 0)); };
TYPER.balanser = {
  gyldig: o => { const f = []; if (!Array.isArray(o.venstre) || !Array.isArray(o.hoyre) || !Array.isArray(o.svar)) return ["trenger venstre, hoyre og svar"]; if (o.svar.length !== o.venstre.length + o.hoyre.length) return ["like mange tall i svar som stoffer"]; try { if (!balOk(o, o.svar)) f.push("svaret er ikke balansert"); } catch (e) { return [e.message]; } if (o.svar.reduce((a, b) => { while (b) [a, b] = [b, a % b]; return a; }) !== 1) f.push("svaret må være de minste hele tallene"); if (o.svar.some(n => n < 1 || n > 12)) f.push("tallene må være 1–12"); if (o.svar.every(n => n === 1) && !o.lett) f.push("er balansert fra start: sett lett: true hvis det er meningen"); return f; },
  fasit: o => { const s = (l, d) => l.map((f, i) => (o.svar[i + d] > 1 ? o.svar[i + d] + " " : "") + kjem(f)).join(" + "); return T(`${s(o.venstre, 0)} → ${s(o.hoyre, o.venstre.length)}`); },
  bygg(el, o, api) {
    const n = o.venstre.length, alle = [...o.venstre, ...o.hoyre], k = alle.map(() => 1), boks = E("div", "bal"), tabell = E("div", "balt"); let laast = false, rort = false; el.append(boks); if (o.tell) el.append(tabell); const vis = [];
    const tell = () => { if (!o.tell) return; const v = balSum(o.venstre, k), h = balSum(o.hoyre, k.slice(n)); tabell.innerHTML = Object.keys(v).map(x => `<span class="${v[x] === h[x] ? "lik" : "ulik"}"><b>${x === "+" ? "ladning" : x}</b> ${tall(v[x])} <i aria-label="${v[x] === h[x] ? "er lik" : "er ikke lik"}">${v[x] === h[x] ? "=" : "≠"}</i> ${tall(h[x] || 0)}</span>`).join(""); };
    alle.forEach((f, i) => {
      if (i) boks.append(E("span", "balp", i === n ? "→" : "+")); const d = E("div", "bals"), tl = E("b", "", "1"), kn = (t, u, a) => { const b = E("button", "balk", t); b.type = "button"; b.setAttribute("aria-label", a); b.onclick = () => { if (laast) return; const ny = klem(k[i] + u, 1, 12); if (ny === k[i]) return; k[i] = ny; rort = true; tl.textContent = ny; PLING.trykk(); tell(); api.endret(); }; return b; }, fo = E("span", "balf", kjem(f) + (o.tilstand ? `(${o.tilstand[i]})` : ""));
      d.append(kn("+", 1, "Flere " + ((o.navn || [])[i] || f)), tl, kn("−", -1, "Færre " + ((o.navn || [])[i] || f)), fo); if (o.navn) d.append(E("small", "", o.navn[i])); vis.push(tl); boks.append(d); });
    tell();
    return { klar: () => rort || !!o.lett, sjekk() { const b = balOk(o, k), del = k.reduce((x, y) => { while (y) [x, y] = [y, x % y]; return x; }, 0), ok = alle.every((_, i) => k[i] === o.svar[i]) || b && del === 1; if (ok) return { ok, gitt: k.join(",") }; const v = balSum(o.venstre, k), h = balSum(o.hoyre, k.slice(n)), x = Object.keys(v).find(a => v[a] !== h[a]); return { ok, gitt: k.join(","), melding: b ? "Den er balansert, men tallene kan deles på det samme. Bruk de minste hele tallene." : x === "+" ? "Atomene kan stemme, men ladningen er ikke lik på begge sider." : `Tell atomene av ${x}: ${v[x]} til venstre og ${h[x] || 0} til høyre.` }; },
      laas(ok) { laast = true; boks.querySelectorAll("button").forEach(b => { b.disabled = true; }); if (!ok) { o.svar.forEach((s, i) => { k[i] = s; vis[i].textContent = s; }); tell(); } boks.classList.add("ferdig"); } };
  }
};
if (typeof window === "undefined") Object.assign(globalThis, { TYPER, sjekkOppgave, merkBiter, fyllDeler });

/* ---------- Plass på smale skjermer ----------
   En lang formel kan ikke brytes. Får den ikke plass i en knapp, brukes først én kolonne, så mindre skrift (aldri under 70 %). */
// Utregninger og tabeller som er bredere enn kortet på mobil, får litt mindre skrift (minst 70 %). Er det ikke nok, kan de rulles.
function passFig(rot = document) {
  rot.querySelectorAll(".fsteg:not([data-pass]),.ftabb:not([data-pass])").forEach(e => {
    if (!e.clientWidth) return; e.dataset.pass = 1; if (e.scrollWidth <= e.clientWidth + 1) return;
    const l = e.matches(".fsteg") ? [...e.children] : [...e.querySelectorAll("table")], px = l.map(x => parseFloat(getComputedStyle(x).fontSize)), sm = [...e.querySelectorAll("small")], spx = sm.map(x => parseFloat(getComputedStyle(x).fontSize));
    for (let k = .94; k > .69 && e.scrollWidth > e.clientWidth + 1; k -= .06) { l.forEach((x, i) => { x.style.fontSize = rd(px[i] * k) + "px"; }); sm.forEach((x, i) => { x.style.fontSize = rd(Math.max(13, spx[i] * k)) + "px"; }); }
  });
}
if (typeof MutationObserver === "function" && typeof document !== "undefined" && document.documentElement) {
  let venter = false; const kjor = () => { venter = false; passFig(); };
  new MutationObserver(() => { if (!venter) { venter = true; requestAnimationFrame(kjor); } }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.fonts) document.fonts.ready.then(() => { document.querySelectorAll("[data-pass]").forEach(e => e.removeAttribute("data-pass")); passFig(); });
}
function passInn(el) {
  const kn = [...el.querySelectorAll("button.valgk, button.parkn, button.rekkek, button.brikke")]; if (!kn.length || !el.isConnected) return;
  const over = b => { const h = b.getBoundingClientRect().right, s = getComputedStyle(b), kant = h - parseFloat(s.paddingRight) / 2; return !!h && (b.scrollWidth > b.clientWidth + 1 || [...b.querySelectorAll("math")].some(m => m.getBoundingClientRect().right > kant)); };
  const v = el.querySelector(".valg.kort"); if (v && kn.some(over)) v.classList.remove("kort", "trang");
  kn.forEach(b => { b.style.fontSize = ""; if (!b.querySelector("math")) return; const px = parseFloat(getComputedStyle(b).fontSize); for (let k = .92; k > .68 && over(b); k -= .08) b.style.fontSize = Math.round(px * k * 10) / 10 + "px"; });
}
for (const k of ["valg", "flervalg", "par", "rekke", "bygg"]) { const bygg = TYPER[k].bygg; TYPER[k].bygg = function (el, o, api) { const r = bygg.call(this, el, o, api); passInn(el); if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => passInn(el)); return r; }; }
