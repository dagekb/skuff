/* ============================================================
   Leser transaksjoner fra filer og tekst

   Bankene har hvert sitt format, og de er ikke beskrevet noe sted.
   Derfor gjettes alt fra innholdet:
     - CSV/tekst med ; , tab eller | mellom kolonnene, UTF-8 eller Windows-1252
     - Excel (.xlsx), lest direkte i nettleseren (zip + XML, ingen bibliotek)
     - tekst limt inn fra en PDF eller en app: én transaksjon per linje,
       med dato først og beløp sist
     - skjermbilder og PDF (via bilde.js), der datoen også kan stå som
       overskrift over kjøpene eller på linjen under
   Kolonnene finnes fra overskriftene, eller fra innholdet når det ikke
   er overskrifter. Ingenting sendes noe sted: alt skjer i nettleseren.
   ============================================================ */
const LES = (() => {
  const MND = ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"];

  /* ---------- Tall og datoer ---------- */

  function tall(v) {
    if (typeof v === "number") return isFinite(v) ? v : NaN;
    let s = String(v == null ? "" : v).trim();
    if (!s) return NaN;
    let neg = false;
    s = s.replace(/[−–‒]/g, "-").replace(/kr\.?|nok/gi, "").replace(/[\s  ']/g, "");
    if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
    if (/-$/.test(s) && !/^-/.test(s)) { neg = true; s = s.slice(0, -1); }
    if (/^\+/.test(s)) s = s.slice(1);
    if (/^-/.test(s)) { neg = !neg; s = s.slice(1); }
    if (!/^[\d.,]+$/.test(s) || !/\d/.test(s)) return NaN;
    const k = s.lastIndexOf(","), p = s.lastIndexOf(".");
    if (k >= 0 && p >= 0) s = k > p ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
    else if (k >= 0) s = /,\d{1,2}$/.test(s) && (s.match(/,/g) || []).length === 1 ? s.replace(",", ".") : s.replace(/,/g, "");
    else if (p >= 0 && /^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    const n = parseFloat(s);
    return isNaN(n) ? NaN : neg ? -n : n;
  }

  function lagIso(a, m, d) {
    if (a < 100) a += 2000;
    if (m < 1 || m > 12 || d < 1 || d > 31 || a < 2000 || a > 2100) return null;
    const dt = new Date(a, m - 1, d);
    if (dt.getMonth() !== m - 1) return null;
    return a + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  }
  // Gir "YYYY-MM-DD" eller null. aar brukes når datoen er uten år («12.11»).
  function dato(v, aar) {
    if (typeof v === "number") {
      if (v > 30000 && v < 80000) {   // Excel-dato
        const d = new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 864e5);
        return lagIso(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
      }
      return null;
    }
    const s = String(v == null ? "" : v).trim().toLowerCase();
    let m;
    if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return lagIso(+m[1], +m[2], +m[3]);
    if ((m = s.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/))) return lagIso(+m[3], +m[2], +m[1]);
    if ((m = s.match(/^(\d{1,2})\.(\d{1,2})\.?$/)) && aar) return lagIso(aar, +m[2], +m[1]);
    if ((m = s.match(/^(\d{1,2})\.?\s*([a-zæøå]{3})[a-zæøå]*\.?(?:\s+(\d{4}))?$/))) {
      const mnd = MND.indexOf(m[2]) + 1 || { may: 5, oct: 10, dec: 12 }[m[2]] || 0;
      if (mnd && (m[3] || aar)) return lagIso(+(m[3] || aar), mnd, +m[1]);
    }
    return null;
  }

  /* ---------- Tekst og CSV ---------- */

  function dekod(buf) {
    try { return new TextDecoder("utf-8", { fatal: true }).decode(buf).replace(/^﻿/, ""); }
    catch (e) { return new TextDecoder("windows-1252").decode(buf); }
  }

  function delCsv(txt, skille) {
    const rader = [];
    let rad = [], felt = "", i = 0, iAnf = false;
    while (i < txt.length) {
      const c = txt[i];
      if (iAnf) {
        if (c === '"') { if (txt[i + 1] === '"') { felt += '"'; i++; } else iAnf = false; }
        else felt += c;
      } else if (c === '"' && felt === "") iAnf = true;
      else if (c === skille) { rad.push(felt); felt = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && txt[i + 1] === "\n") i++;
        rad.push(felt); felt = "";
        if (rad.some(x => x.trim() !== "")) rader.push(rad);
        rad = [];
      } else felt += c;
      i++;
    }
    rad.push(felt);
    if (rad.some(x => x.trim() !== "")) rader.push(rad);
    return rader;
  }

  // Finner skilletegnet som gir like mange kolonner på flest linjer.
  function tabellFraTekst(txt) {
    const linjer = txt.split(/\r?\n/).filter(l => l.trim()).slice(0, 30);
    let best = null, bestPoeng = 0;
    for (const sk of [";", "\t", ",", "|"]) {
      const ant = linjer.map(l => l.split(sk).length - 1).filter(n => n > 0);
      if (ant.length < Math.max(2, linjer.length * 0.6)) continue;
      const vanlig = ant.sort((a, b) => ant.filter(x => x === b).length - ant.filter(x => x === a).length)[0];
      const poeng = ant.filter(n => n === vanlig).length * Math.min(vanlig, 6);
      if (poeng > bestPoeng) { bestPoeng = poeng; best = sk; }
    }
    return best ? delCsv(txt, best) : null;
  }

  /* ---------- Excel (.xlsx) ---------- */

  async function pakkUt(buf) {
    const v = new DataView(buf), u8 = new Uint8Array(buf);
    let e = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 70000); i--) {
      if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
    }
    if (e < 0) throw new Error("Ikke en gyldig Excel-fil.");
    const antall = v.getUint16(e + 10, true);
    let p = v.getUint32(e + 16, true);
    const filer = {};
    for (let n = 0; n < antall; n++) {
      if (v.getUint32(p, true) !== 0x02014b50) break;
      const metode = v.getUint16(p + 10, true), storrelse = v.getUint32(p + 20, true);
      const navnLen = v.getUint16(p + 28, true), ekstraLen = v.getUint16(p + 30, true), kommLen = v.getUint16(p + 32, true);
      const lokal = v.getUint32(p + 42, true);
      const navn = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + navnLen));
      filer[navn] = { metode, storrelse, lokal };
      p += 46 + navnLen + ekstraLen + kommLen;
    }
    async function hent(navn) {
      const f = filer[navn];
      if (!f) return null;
      const start = f.lokal + 30 + v.getUint16(f.lokal + 26, true) + v.getUint16(f.lokal + 28, true);
      const data = u8.subarray(start, start + f.storrelse);
      if (f.metode === 0) return new TextDecoder().decode(data);
      const strom = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return await new Response(strom).text();
    }
    return { navn: Object.keys(filer), hent };
  }

  function kolonneNr(ref) {
    const m = /^([A-Z]+)/.exec(ref || "");
    if (!m) return -1;
    let n = 0;
    for (const c of m[1]) n = n * 26 + c.charCodeAt(0) - 64;
    return n - 1;
  }

  async function tabellFraXlsx(buf) {
    const zip = await pakkUt(buf);
    const xml = s => new DOMParser().parseFromString(s, "application/xml");
    const delte = [];
    const ss = await zip.hent("xl/sharedStrings.xml");
    if (ss) for (const si of xml(ss).getElementsByTagName("si")) {
      delte.push(Array.from(si.getElementsByTagName("t")).map(t => t.textContent).join(""));
    }
    // Første ark i arbeidsboken
    let arkSti = null;
    const wb = await zip.hent("xl/workbook.xml"), rels = await zip.hent("xl/_rels/workbook.xml.rels");
    if (wb && rels) {
      const ark = xml(wb).getElementsByTagName("sheet")[0];
      const rid = ark && (ark.getAttribute("r:id") || ark.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id"));
      for (const r of xml(rels).getElementsByTagName("Relationship")) {
        if (r.getAttribute("Id") === rid) arkSti = "xl/" + r.getAttribute("Target").replace(/^\/?xl\//, "").replace(/^\//, "");
      }
    }
    if (!arkSti || !zip.navn.includes(arkSti)) arkSti = zip.navn.filter(n => /^xl\/worksheets\/[^/]+\.xml$/.test(n)).sort()[0];
    if (!arkSti) throw new Error("Fant ikke noe ark i Excel-filen.");
    const dok = xml(await zip.hent(arkSti));
    const rader = [];
    for (const r of dok.getElementsByTagName("row")) {
      const rad = [];
      for (const c of r.getElementsByTagName("c")) {
        const i = kolonneNr(c.getAttribute("r"));
        const t = c.getAttribute("t");
        const vEl = c.getElementsByTagName("v")[0];
        let verdi = "";
        if (t === "s") verdi = delte[+(vEl && vEl.textContent)] || "";
        else if (t === "inlineStr") verdi = Array.from(c.getElementsByTagName("t")).map(x => x.textContent).join("");
        else if (t === "str" || t === "d") verdi = vEl ? vEl.textContent : "";
        else if (t === "b") verdi = vEl ? vEl.textContent : "";
        else if (vEl) verdi = parseFloat(vEl.textContent);
        rad[i >= 0 ? i : rad.length] = verdi;
      }
      for (let i = 0; i < rad.length; i++) if (rad[i] === undefined) rad[i] = "";
      if (rad.some(x => String(x).trim() !== "")) rader.push(rad);
    }
    return rader;
  }

  /* ---------- Kolonnene ---------- */

  const HODE = {
    dato: [/^(bokført|bokføringsdato|bokført dato|dato|transaksjonsdato|kjøpsdato|date|transactiondate|transaction date|booking date|posted date|utført|utført dato|trans\.? ?dato|dato utført|registrert)$/,
      /dato|date/],
    tekst: [/^(beskrivelse|tekst|text|forklaring|description|transaksjonstekst|mottaker|merchant|butikk|spesifikasjon|detaljer|melding|navn|brukersted|forretning)$/,
      /beskriv|tekst|text|forklar|descr|merchant|mottaker|butikk|brukersted/],
    belop: [/^(beløp|belop|amount|sum|beløp i nok|beløp nok|amount nok|nok|kroner|bokført beløp|beløp \(nok\)|beløp i kr)$/,
      /beløp|belop|amount/],
    inn: [/^(inn|innskudd|inn på konto|kredit|credit|innbetalt|inngående)$/],
    ut: [/^(ut|uttak|ut fra konto|debet|debit|utbetalt|utgående)$/],
    kat: [/^(kategori|category|merchantcategory|merchant category|hovedkategori)$/]
  };
  const ren = s => String(s == null ? "" : s).trim().toLowerCase().replace(/\s+/g, " ");

  function finnIHode(hode, nokkel, brukt) {
    for (const re of HODE[nokkel]) {
      const i = hode.findIndex((h, n) => !brukt.has(n) && re.test(ren(h)) &&
        !(nokkel !== "dato" && /valuta|currency|kurs|rate|saldo|balance/.test(ren(h))) &&
        !(nokkel === "dato" && /rente|valør|value/.test(ren(h))));
      if (i >= 0) return i;
    }
    return -1;
  }

  // { hodeRad, dato, tekst, belop, inn, ut, kat } (indekser, -1 = mangler), eller null.
  function finnKolonner(rader) {
    for (let r = 0; r < Math.min(15, rader.length); r++) {
      const hode = rader[r], brukt = new Set();
      const k = { hodeRad: r };
      for (const n of ["dato", "belop", "inn", "ut", "tekst", "kat"]) {
        k[n] = finnIHode(hode, n, brukt);
        if (k[n] >= 0) brukt.add(k[n]);
      }
      if (k.dato >= 0 && (k.belop >= 0 || k.inn >= 0 || k.ut >= 0)) {
        if (k.tekst < 0) k.tekst = gjettTekst(rader.slice(r + 1), brukt);
        return k;
      }
    }
    // Uten overskrifter: se på innholdet.
    const prove = rader.slice(0, 40), bredde = Math.max(...prove.map(x => x.length));
    const andel = f => Array.from({ length: bredde }, (_, i) => prove.filter(x => f(x[i])).length / prove.length);
    const datoer = andel(x => !!dato(x, 2000)), tallene = andel(x => !isNaN(tall(x)) && !dato(x, 2000));
    const d = datoer.indexOf(Math.max(...datoer));
    if (datoer[d] < 0.6) return null;
    let b = -1, bAndel = 0.6;
    tallene.forEach((a, i) => { if (i !== d && a >= bAndel) { b = i; bAndel = a; } });
    if (b < 0) return null;
    const brukt = new Set([d, b]);
    return { hodeRad: -1, dato: d, belop: b, inn: -1, ut: -1, tekst: gjettTekst(prove, brukt), kat: -1 };
  }
  function gjettTekst(rader, brukt) {
    const bredde = Math.max(0, ...rader.slice(0, 40).map(x => x.length));
    let best = -1, lengst = 0;
    for (let i = 0; i < bredde; i++) {
      if (brukt.has(i)) continue;
      const tekster = rader.slice(0, 40).map(x => String(x[i] == null ? "" : x[i])).filter(s => /[a-zæøå]/i.test(s));
      const snitt = tekster.reduce((s, t) => s + t.length, 0) / Math.max(1, rader.slice(0, 40).length);
      if (snitt > lengst) { lengst = snitt; best = i; }
    }
    return best;
  }

  function fraTabell(rader, k, aar) {
    const ut = [];
    for (let r = k.hodeRad + 1; r < rader.length; r++) {
      const x = rader[r];
      const d = dato(x[k.dato], aar);
      if (!d) continue;
      let b;
      if (k.belop >= 0) b = tall(x[k.belop]);
      else {
        const inn = tall(x[k.inn]), utB = tall(x[k.ut]);
        b = (isNaN(inn) ? 0 : Math.abs(inn)) - (isNaN(utB) ? 0 : Math.abs(utB));
        if (isNaN(inn) && isNaN(utB)) b = NaN;
      }
      if (isNaN(b) || b === 0) continue;
      const tekst = String(k.tekst >= 0 ? x[k.tekst] : "").trim() || "(uten tekst)";
      if (/^(saldo|sum|totalt|inngående saldo|utgående saldo)\b/i.test(tekst)) continue;
      ut.push({ d, t: tekst.slice(0, 140), b: Math.round(b * 100) / 100, bk: k.kat >= 0 ? String(x[k.kat] || "") : "" });
    }
    return ut;
  }

  /* ---------- Innlimt tekst (fra PDF eller app) ---------- */

  const DATO_START = /^\s*(\d{1,2}[./-]\d{1,2}(?:[./-]\d{2,4})?\.?|\d{4}-\d{2}-\d{2}|\d{1,2}\.?\s+[a-zæøå]{3}[a-zæøå]*\.?(?:\s+\d{4})?)\s+/i;
  const BELOP_SLUTT = /\s(-?\s?(?:\d{1,3}(?:[  .]\d{3})+|\d+)(?:,\d{2}|\.\d{2})?-?)\s*(?:kr|nok)?\s*$/i;

  function fraLinjer(txt, aar) {
    const ut = [];
    for (let linje of txt.split(/\r?\n/)) {
      linje = linje.replace(/\t/g, " ").trim();
      const md = DATO_START.exec(linje);
      if (!md) continue;
      const d = dato(md[1].replace(/\.$/, ""), aar) || dato(md[1], aar);
      if (!d) continue;
      let rest = linje.slice(md[0].length);
      // Noen lister har to datoer først (kjøpsdato og bokført dato).
      const md2 = DATO_START.exec(rest);
      if (md2 && dato(md2[1], aar)) rest = rest.slice(md2[0].length);
      const mb = BELOP_SLUTT.exec(" " + rest);
      if (!mb) continue;
      let tekst = (" " + rest).slice(0, mb.index).trim();
      // Står saldo sist, er beløpet tallet foran.
      const mb2 = BELOP_SLUTT.exec(" " + tekst);
      if (mb2 && /,\d{2}-?$/.test(mb2[1].trim()) && /,\d{2}-?$/.test(mb[1].trim())) {
        tekst = (" " + tekst).slice(0, mb2.index).trim();
        const b2 = tall(mb2[1]);
        if (!isNaN(b2) && b2 !== 0 && tekst) ut.push({ d, t: tekst.slice(0, 140), b: b2, bk: "" });
        continue;
      }
      const b = tall(mb[1]);
      if (isNaN(b) || b === 0 || !tekst) continue;
      ut.push({ d, t: tekst.slice(0, 140), b, bk: "" });
    }
    return ut;
  }

  /* ---------- Tekst lest fra skjermbilder og PDF ---------- */

  // Appene viser kjøpene på to måter:
  //  - «før»: datoen som overskrift («I dag», «Fredag 5. desember»), og så kjøpene
  //    den dagen med beløpet til høyre.
  //  - «etter»: hvert kjøp med navnet øverst og datoen under («30.11.2026 - Kjøp»),
  //    og beløpet til høyre (lest på navnelinjen, på datolinjen eller alene mellom dem).
  // Tekstgjenkjenningen gir linjene ovenfra og ned, så kjøpene settes sammen ut fra rekkefølgen.
  const MND_ORD = "jan|feb|mar|apr|mai|jun|jul|aug|sep|okt|nov|des|may|oct|dec";
  const DATO_I = new RegExp("(?:^|[^\\d,.])(\\d{1,2})\\.?\\s?(" + MND_ORD + ")[a-zæøå]*\\.?(?:\\s+(20\\d{2}))?(?![a-zæøå])" +
    "|(?:^|[^\\d,.])(\\d{1,2})[./](\\d{1,2})(?:[./](\\d{2}(?:\\d{2})?))?\\.?(?![\\d,])" +
    "|(20\\d{2})-(\\d{2})-(\\d{2})" +
    "|(?:^|[^\\d,.])(\\d{3,4})\\.(20\\d{2})(?!\\d)", "i");   // «311.2026»: punktet etter dagen ble ikke lest
  const BELOP_I = /(?:^|\s)([-+]?\s?(?:kr\.?\s?)?[-+]?(?:\d{1,3}(?:[ .]\d{3})+|\d+)(?:,\d{2}|\.\d{2})?-?)\s*(kr\.?|nok)?\s*$/i;
  const STOY_LINJE = /saldo|disponibel|tilgjengelig|kredittgrense|totalt|^sum\b|å betale|minstebeløp|minimum|utestående|forfall|bonus opptjent|opptjent bonus|kontonummer|kortnummer|side \d+ av|brukt:|innbetalt:|^\d{1,2}:\d{2}\b/i;
  const TYPE_UT = /\b(kjøp|kjop|varekjøp|gebyr|uttak|renter|avgift|reservert|reservasjon|trekk)\b/i;
  const TYPE_INN = /\b(innbetaling|innbetalt|retur|refusjon|tilbakebetaling|innskudd|kreditering)\b/i;

  function iso(dt) { return lagIso(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()); }
  // Finner en dato i linjen. mnd (1–12) er måneden man legger inn, og avgjør tvilstilfeller.
  function finnDato(linje, aar, mnd) {
    const l = linje.toLowerCase();
    if (/^\s*(i dag|idag)\b/.test(l) && l.length < 30) return { d: iso(new Date()), i: 0, n: 6 };
    if (/^\s*(i går|igår|i gar)\b/.test(l) && l.length < 30) { const d = new Date(); d.setDate(d.getDate() - 1); return { d: iso(d), i: 0, n: 6 }; }
    const m = DATO_I.exec(l);
    if (!m) return null;
    let d = null;
    if (m[1]) { const k = m[2].slice(0, 3), mm = MND.indexOf(k) + 1 || { may: 5, oct: 10, dec: 12 }[k]; d = lagIso(+(m[3] || aar), mm, +m[1]); }
    else if (m[4]) d = lagIso(m[6] ? +m[6] : aar, +m[5], +m[4]);
    else if (m[7]) d = lagIso(+m[7], +m[8], +m[9]);
    else if (m[10]) {
      const tall = m[10], a = +m[11];
      const valg = [[tall.slice(0, -2), tall.slice(-2)], [tall.slice(0, -1), tall.slice(-1)]]
        .map(([dd, mm]) => ({ d: lagIso(a, +mm, +dd), mm: +mm })).filter(x => x.d);
      const best = valg.find(x => x.mm === mnd) || valg[0];
      d = best ? best.d : null;
    }
    if (!d) return null;
    const hopp = /^\d/.test(m[0]) ? 0 : 1;
    return { d, i: m.index + hopp, n: m[0].length - hopp };
  }

  // Rydder i teksten: ikoner til venstre blir lest som korte rare ord («()», «PÅ», «Ø»).
  function rensTekst(t) {
    return t.replace(/\b\d{1,2}:\d{2}\b/g, " ")
      .replace(/^\s*\S{1,3}\s{3,}(?=\S)/, "")
      .replace(/^(?:\s*\(?[^\s()]{0,2}\)\s*)+/, "")
      .replace(/^[ØøOo0@©®eD]\s+(?=\S{2})/, "")
      .replace(/^[OoQ0()[\]{}@©®Øø]{2,3}\s+(?=\S{2})/, "")
      .replace(/^[^a-zæøå0-9*]+|[^a-zæøå0-9)*]+$/gi, "")
      .replace(/\s+/g, " ").trim();
  }

  function lesLinje(raa, aar, mnd) {
    const linje = raa.replace(/[−–—‒]/g, "-").replace(/[|©®«»“”"_~]/g, " ").replace(/\t/g, "   ").trim();
    if (linje.replace(/\s/g, "").length < 2 || STOY_LINJE.test(linje)) return null;
    const dt = finnDato(linje, aar, mnd);
    const mb = BELOP_I.exec(linje);
    // Et beløp må ha øre, «kr» eller fortegn, så butikknummer ikke tas for beløp.
    const erBelop = mb && (/[,.]\d{2}-?$/.test(mb[1].trim()) || mb[2] || /^[-+]/.test(mb[1].trim())) &&
      !(dt && dt.i >= mb.index && dt.i < mb.index + mb[0].length);
    let tekst = erBelop ? linje.slice(0, mb.index) : linje;
    if (dt && dt.i < tekst.length) {
      tekst = tekst.slice(0, dt.i) + "   " + tekst.slice(dt.i + dt.n);
      // Noen lister har to datoer først (kjøpsdato og bokført dato).
      const dt2 = finnDato(tekst, aar, mnd);
      if (dt2 && !tekst.slice(0, dt2.i).trim()) tekst = tekst.slice(dt2.i + dt2.n);
    }
    const b = erBelop ? tall(mb[1]) : NaN;
    const type = TYPE_INN.test(linje) ? "inn" : TYPE_UT.test(linje) ? "ut" : "";
    tekst = rensTekst(tekst);
    // Datolinjer som «30.11.2026 - Kjøp»: typen er ikke et navn.
    if (dt && /^(-\s*)?\S+$/.test(tekst) && (TYPE_INN.test(tekst) || TYPE_UT.test(tekst))) tekst = "";
    return {
      dato: dt ? dt.d : null,
      b: !isNaN(b) && b !== 0 && Math.abs(b) < 500000 ? b : null,
      tekst: /[a-zæøå]{2}/i.test(tekst) ? tekst.slice(0, 140) : "",
      type, harTypeOrd: !!dt && (!!type || /\s-\s/.test(linje))
    };
  }

  function medType(b, type) { return type === "ut" ? -Math.abs(b) : type === "inn" ? Math.abs(b) : b; }

  function fraSkjerm(txt, aar, mnd) {
    const L = txt.split(/\r?\n/).map(l => lesLinje(l, aar, mnd)).filter(Boolean);
    const datoer = L.filter(x => x.dato);
    const forsteBelop = L.findIndex(x => x.b !== null && !x.dato), forsteDato = L.findIndex(x => x.dato);
    // «Etter» har én dato per kjøp. «Før» har gjerne flere kjøp under hver dato.
    const belopLinjer = L.filter(x => x.b !== null && !x.dato).length;
    const etter = datoer.length > 0 && (datoer.filter(x => x.harTypeOrd).length >= datoer.length / 2 ||
      (forsteBelop >= 0 && forsteBelop < forsteDato && datoer.length >= belopLinjer * 0.8));
    const ut = [];
    if (etter) {
      let ven = null;   // { tekst, b }
      for (const x of L) {
        if (x.dato) {
          const b = x.b !== null ? x.b : ven && ven.b;
          const tekst = (ven && ven.tekst) || x.tekst;
          if (b !== null && b !== undefined && tekst) ut.push({ d: x.dato, t: tekst, b: medType(b, x.type) });   // typen på datolinjen («Kjøp», «Innbetaling») avgjør fortegnet
          ven = null;
        } else if (x.tekst) ven = { tekst: x.tekst, b: x.b, type: x.type };
        else if (x.b !== null) { if (ven && ven.b === null) ven.b = x.b; else if (!ven) ven = { tekst: "", b: x.b }; }
      }
    } else {
      let dag = null, sisteTekst = "", forrige = null;
      for (const x of L) {
        if (x.dato && x.b === null) { dag = x.dato; sisteTekst = ""; forrige = null; continue; }
        const d = x.dato || dag;
        if (x.b !== null) {
          const tekst = x.tekst || sisteTekst;
          forrige = null;
          if (d && tekst) { forrige = { d, t: tekst, b: x.b, bk: "" }; ut.push(forrige); }
          sisteTekst = "";
        } else if (x.tekst) {
          // Linjen rett under et kjøp er bankens undertekst («Matvarer», «Overføring»).
          if (forrige && !forrige.bk && x.tekst.length <= 30) { forrige.bk = x.tekst; continue; }
          sisteTekst = x.tekst;
          forrige = null;
        }
      }
    }
    return ut.map(x => ({ d: x.d, t: x.t, b: Math.round(x.b * 100) / 100, bk: x.bk || "" }));
  }

  // Tekst fra et bilde eller en PDF: bruk den lesemåten som finner flest transaksjoner.
  function skjerm(txt, aar, mnd) {
    const linjer = fraLinjer(txt, aar), s = fraSkjerm(txt, aar, mnd);
    const trans = linjer.length >= s.length ? linjer : s;
    const r = { trans, rader: null, kolonner: null, lest: txt };
    if (!trans.length) r.feil = "Fant ingen transaksjoner. Prøv et skarpere bilde, eller se teksten som ble lest.";
    return r;
  }

  /* ---------- Inngangene ---------- */

  // Leser en fil. Gir { rader, kolonner, trans, feil }.
  async function fil(f, aar, fremdrift, mnd) {
    if (typeof BILDE !== "undefined" && (BILDE.erBilde(f) || BILDE.erPdf(f))) {
      const r = skjerm(await BILDE.les(f, fremdrift), aar, mnd);
      r.bilde = true;
      return r;
    }
    const buf = await f.arrayBuffer();
    const u8 = new Uint8Array(buf.slice(0, 4));
    if (u8[0] === 0x50 && u8[1] === 0x4b) return fraRader(await tabellFraXlsx(buf), aar);
    if (u8[0] === 0xd0 && u8[1] === 0xcf) return { feil: "Gamle Excel-filer (.xls) kan ikke leses. Lagre den som .xlsx eller CSV først." };
    return tekst(dekod(buf), aar);
  }
  function tekst(txt, aar) {
    const rader = tabellFraTekst(txt);
    if (rader) {
      const r = fraRader(rader, aar);
      if (r.trans && r.trans.length) return r;
    }
    const trans = fraLinjer(txt, aar);
    return trans.length ? { trans, rader: null, kolonner: null } : { feil: "Fant ingen transaksjoner. Hver linje må ha en dato og et beløp." };
  }
  function fraRader(rader, aar) {
    const kolonner = finnKolonner(rader);
    if (!kolonner) return { rader, kolonner: null, trans: [], feil: "Fant ikke kolonnene for dato og beløp. Velg dem selv under." };
    return { rader, kolonner, trans: fraTabell(rader, kolonner, aar) };
  }

  return { fil, tekst, skjerm, fraSkjerm, fraTabell, tall, dato, finnKolonner };
})();
