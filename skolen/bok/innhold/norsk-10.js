/* Norsk 10: «Fire minutter». To skoler er slått sammen. Iben (bokmål) og Halvard (nynorsk, stammer) skal holde avslutningstalen sammen.
   Skolene Nes, Botn og Nesbotn og alle folkene der er funnet på. Det som står om språk, lover, medier, eksamen, forfattere og verk, er fakta, og de eldre tekstene er ekte.

   LØSNINGEN (røpes ikke før siste kapittel, verken i tekst, figur, fasit, ordliste, forside eller baksidetekst): Ingen flyttet det brune bordet for å si noe. Jostein, renholderen, setter bordene
   tilbake etter gulvvasken torsdag kveld, og den 17. september tok han feil av to: et brunt bord havnet blant de hvite, og et hvitt havnet blant de brune. Han hadde tenkt å rette det, men mandag satt det folk der.
   Spor: gulvet vaskes torsdager (rektors brev i kap. 1, og løst i 2, 4, 7, 8), ingen la merke til det hvite bordet ved døra (tegningene øverst fra og med kap. 2, fotografiet i kap. 7 er beskåret, det hele bildet står i kap. 8),
   Jostein er nevnt i flere kapitler, men står ikke i persontabellen i kap. 1, og ingen spør ham.

   Handlingen (ukedagene er regnet ut for skoleåret 2026–2027, men årstallet står ikke i boka): torsdag 20. august første skoleuke, mandag 24. august loddtrekning, fredag 18. september bordet, torsdag 15. oktober, 12. november,
   3. desember, 14. januar, 4. februar, 4. mars, 18. mars, 15. april, 29. april. Onsdag 19. og torsdag 20. mai skriftlig norsk. Torsdag 10. juni manus til tolken. Torsdag 17. juni avslutning.
   58 elever: 31 fra Nes, 27 fra Botn. 11 bord med seks plasser: 6 hvite ved vinduene, 5 brune ved døra. 18. september var det 30 plasser ved de hvite bordene ved vinduene, og Iben ble stående.
   Taletempo: Iben 120 ord i minuttet, Halvard 60.

   Fra hvert utkast blir én setning igjen (IGJEN10). Talen i kap. 12 er bygd av dem. Tegnesaker deles med norsk-10b.js … gjennom BOKER["norsk-10"].v. Nynorsk går gjennom nn(), svensk gjennom sv() og dansk gjennom da(), så ordene kan kontrolleres. */
{
const ARK10 = "#fbf8ef", SV10 = "#24211d", BRUN10 = "#8b5a34", BRUNM10 = "#6a4123", GULV10 = "#cfdcd3", NES10 = "#1f5f99", BOTN10 = "#b4540a", ROD10 = "#b5301f", GRO10 = "#2f6f55", LIL10 = "#6a4a92", GRA10 = "#676c74", KANT10 = "#d2cab6";
const saml10 = n => s => { if (globalThis[n]) globalThis[n].push(s); return s; };
const nn = saml10("NNTEKST"), sv = saml10("SVTEKST"), da = saml10("DATEKST");
const les10 = f => [NES10, BOTN10, ROD10, GRO10, LIL10, GRA10, BRUN10].includes(f) ? `color-mix(in srgb,${f} 74%,var(--ink))` : f;
const p10 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const r10 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const c10 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const t10 = (x, y, t, { s = 18, a = "middle", f = "var(--ink)", v = 600, font = "", kurs = false } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${les10(f)}"${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}>${escT(String(t))}</text>`;
const ark10 = (b, h, inni, alt, maks) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
const SANS10 = `'Schibsted Bok',system-ui,sans-serif`, SERIF10 = `Kildeserif,Georgia,serif`;

/* ---------- Kantina ovenfra: øverst i hvert kapittel ---------- */
// Hvert bord: [antall fra Nes, antall fra Botn]. Seks bord ved vinduene, fem ved døra.
const KANT = {
  1: ["Torsdag 20. august", [[5, 0], [5, 0], [5, 0], [5, 0], [5, 0], [6, 0]], [[0, 5], [0, 6], [0, 5], [0, 6], [0, 5]]],
  2: ["Fredag 18. september", [[6, 0], [6, 0], [0, 1], [6, 0], [6, 0], [6, 0]], [[0, 5], [0, 6], [0, 5], [0, 5], [0, 5]], 1],
  3: ["Torsdag 15. oktober", [[6, 0], [5, 0], [3, 2], [6, 0], [6, 0], [5, 0]], [[0, 5], [0, 5], [0, 5], [0, 5], [0, 5]]],
  4: ["Torsdag 12. november", [[5, 0], [5, 0], [3, 3], [6, 0], [5, 0], [5, 0]], [[0, 5], [0, 5], [2, 3], [0, 6], [0, 5]]],
  5: ["Torsdag 3. desember", [[5, 0], [5, 0], [3, 3], [5, 0], [4, 2], [5, 0]], [[0, 6], [0, 5], [4, 2], [0, 5], [0, 4]]],
  6: ["Torsdag 14. januar", [[5, 0], [3, 2], [3, 3], [5, 0], [4, 2], [5, 0]], [[0, 6], [0, 5], [4, 2], [0, 4], [2, 3]]],
  7: ["Torsdag 4. februar", [[5, 0], [3, 2], [3, 3], [4, 1], [4, 2], [4, 0]], [[0, 6], [0, 5], [4, 2], [0, 5], [4, 1]]],
  8: ["Torsdag 4. mars", [[4, 1], [3, 2], [3, 3], [4, 1], [3, 2], [5, 0]], [[0, 6], [0, 5], [5, 1], [0, 5], [4, 1]]],
  9: ["Torsdag 18. mars", [[4, 1], [3, 2], [3, 3], [3, 2], [3, 2], [5, 0]], [[0, 6], [3, 2], [4, 2], [0, 5], [3, 2]]],
  10: ["Torsdag 15. april", [[4, 1], [3, 2], [3, 3], [3, 2], [3, 2], [4, 1]], [[0, 5], [4, 2], [4, 2], [0, 5], [3, 2]]],
  11: ["Torsdag 29. april", [[3, 2], [3, 2], [3, 3], [3, 2], [3, 2], [4, 1]], [[3, 2], [3, 2], [3, 3], [0, 6], [3, 2]]]
};
const elev10 = (x, y, nes, r = 6.5) => nes ? c10(x, y, r, NES10) : c10(x, y, r - 1.2, "#fff", `stroke="${BOTN10}" stroke-width="3.4"`);
const bord10 = (x, y, brun, [a, b], fro = 0) => { const plass = [[-22, -25], [22, 25], [0, -25], [-22, 25], [22, -25], [0, 25]], n = a + b, L = Array.from({ length: n }, (_, i) => i); // fordeler de to gruppene rundt bordet
  const rekke = L.map(i => (a && b) ? (Math.floor((i + 1) * a / n) > Math.floor(i * a / n)) : a > 0);
  return r10(x - 36, y - 15, 72, 30, brun ? BRUN10 : "#fdfdfb", 5, `stroke="${brun ? BRUNM10 : "#9aa3a0"}" stroke-width="2"`) + L.map(i => { const q = plass[(i + fro) % 6]; return elev10(x + q[0], y + q[1], rekke[i]); }).join(""); };
const plan10 = (vindu, dor, feil, y0 = 0) => r10(0, y0, 640, 220, GULV10, 4) + [0, 1, 2, 3, 4, 5].map(i => r10(20 + i * 104, y0 + 3, 80, 7, "#8fb7cf", 2)).join("") + r10(596, y0 + 207, 40, 13, "#7b6a55", 1) +
  vindu.map((b, i) => bord10(60 + i * 104, y0 + 52, feil && i === 2, b, i)).join("") + dor.map((b, i) => bord10(60 + i * 104, y0 + 166, !(feil && i === 3), b, i + 2)).join("");
const tegnf10 = y => elev10(10, y - 6, true) + t10(24, y, "fra Nes", { s: 18, a: "start", v: 500 }) + elev10(122, y - 6, false) + t10(136, y, "fra Botn", { s: 18, a: "start", v: 500 });
const aapner10 = nr => { const [dag, vindu, dor, staar] = KANT[nr]; return ark10(640, 260, t10(2, 22, dag, { s: 21, a: "start", v: 700 }) + `<g transform="translate(430 0)">${tegnf10(21)}</g>` + plan10(vindu, dor, nr > 1, 36) + (staar ? elev10(322, 148, true) : ""),
  `Kantina sett ovenfra, ${dag.toLowerCase()}. Seks bord ved vinduene og fem ved døra.`, 600); };

/* ---------- Papirer ---------- */
const boks10 = (inni, { b = 540, bg = ARK10, kant = KANT10, ekstra = "", alt = "", f = SV10 } = {}) => `<div${alt ? ` role="img" aria-label="${escT(alt)}"` : ""} style="max-width:${b}px;margin:0 auto;background:${bg};color:${f};border:1px solid ${kant};padding:14px 18px 15px;text-align:left;line-height:1.45;${ekstra}">${inni}</div>`;
const avsn10 = (s, x = "") => s.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .65em;${x}">${T(a).replace(/\n/g, "<br>")}</p>`).join("");
const brev10 = (tekst, { topp = "", hils = "", b = 560, bg = "#fffefa" } = {}) => boks10(`${topp ? `<p style="margin:0 0 .8em;font-weight:700">${escT(topp)}</p>` : ""}${avsn10(tekst)}${hils ? `<p style="margin:.2em 0 0">${escT(hils).replace(/\n/g, "<br>")}</p>` : ""}`, { b, bg, ekstra: "box-shadow:2px 3px 0 rgba(60,45,20,.12)" });
const ring10 = n => `<span style="display:inline-block;min-width:1.35em;height:1.35em;border-radius:1em;background:${ROD10};color:#fff;font:700 .72em/1.35em 'Schibsted Bok',system-ui,sans-serif;text-align:center;text-indent:0;vertical-align:.18em;margin:0 .1em">${n}</span>`;
// Tekst med nummererte merknader: skriv [1] i teksten
const merk10 = (tekst, noter, { tittel = "", bg = ARK10, dikt = false } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:14px 20px;max-width:700px;margin:0 auto;text-align:left;align-items:flex-start"><div style="flex:${dikt ? 1.25 : 1.7} 1 290px;background:${bg};color:${SV10};border:1px solid ${KANT10};padding:12px 16px 6px;line-height:1.55">${tittel ? `<b style="display:block;font-size:1.12em;margin-bottom:.35em">${escT(tittel)}</b>` : ""}${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .7em">${T(a).replace(/\n/g, "<br>").replace(/\[(\d)\]/g, (_, n) => ring10(n))}</p>`).join("")}</div><div style="flex:1 1 210px;font-size:.88em;line-height:1.4">${noter.map((n, i) => `<p style="margin:0 0 .6em;padding-left:2em;text-indent:-2em">${ring10(i + 1)}&nbsp; ${T(n)}</p>`).join("")}</div></div>`;
// Setning delt i biter: [[ord, navn, farge], …]
const setn10 = (biter, s = 18) => `<div style="display:flex;flex-wrap:wrap;gap:8px 6px;justify-content:center;font-size:${s}px;line-height:1.25">${biter.map(([o, n, f = GRA10]) => n ? `<span style="display:inline-flex;flex-direction:column;align-items:center;max-width:100%"><span style="background:color-mix(in srgb,${f} 15%,var(--kort));border:2px solid ${f};border-radius:5px;padding:4px 9px;color:var(--ink)">${escT(o)}</span><small style="font-size:13px;font-weight:600;color:var(--ink);margin-top:3px;text-align:center">${escT(n)}</small></span>` : `<span style="padding:6px 1px">${escT(o)}</span>`).join("")}</div>`;
const avis10 = (navn, dato, tittel, ingress, spalter, { b = 570, bilde = "" } = {}) => boks10(`<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-bottom:3px double ${SV10};padding-bottom:4px"><b style="font-size:1.25em">${escT(navn)}</b><span style="font-size:.78em">${escT(dato)}</span></div><b style="display:block;font-size:1.5em;line-height:1.16;margin:.4em 0 .25em">${T(tittel)}</b>${ingress ? `<p style="margin:0 0 .7em;font-weight:600">${T(ingress)}</p>` : ""}${bilde}<div style="columns:2 210px;column-gap:20px">${avsn10(spalter)}</div>`, { b, bg: "#fffdf7", ekstra: "font-size:.94em;box-shadow:3px 4px 0 rgba(60,45,20,.13);" });
// Meldinger: [[hvem, tekst, til høyre?], …]
const chat10 = (linjer, b = 440) => `<div style="max-width:${b}px;margin:0 auto;background:color-mix(in srgb,var(--ink) 6%,var(--kort));border-radius:14px;padding:14px;text-align:left">${linjer.map(([hvem, t, h]) => `<div style="display:flex;flex-direction:column;align-items:${h ? "flex-end" : "flex-start"};margin:0 0 9px"><small style="font-weight:600;font-size:.74em;color:var(--ink);margin:0 6px 2px">${escT(hvem)}</small><span style="background:${h ? NES10 : "#fff"};color:${h ? "#fff" : SV10};border:1px solid ${h ? NES10 : "#cfd2d6"};border-radius:12px;padding:6px 12px;max-width:85%;line-height:1.35">${T(t)}</span></div>`).join("")}</div>`;
// Manus: [[navn, replikk], …], uten navn = sceneanvisning
const manus10 = (l, { b = 580 } = {}) => boks10(l.map(([h, t]) => h ? `<p style="margin:0 0 .5em;padding-left:1.4em;text-indent:-1.4em"><b style="font-size:.84em;letter-spacing:.05em">${escT(h)}</b>&nbsp; ${T(t).replace(/^\(([^)]*)\)/, "<i>($1)</i>")}</p>` : `<p style="margin:.5em 0 .7em;font-style:italic">${T(t)}</p>`).join(""), { b });
// Setningslengder som søyler: teller ordene i hver setning
const ordtall10 = s => (s.replace(/[*_]/g, "").match(/[A-Za-zÆØÅæøåéèêòóôÉ0-9]+(?:[-’'][A-Za-zÆØÅæøåé]+)*/g) || []).length;
const setninger10 = s => s.replace(/\[\d\]/g, "").replace(/\s+/g, " ").match(/[^.!?]+[.!?]+[»]?/g).map(x => x.trim()).filter(x => ordtall10(x));
const rytme10 = (tekst, navn, f = NES10) => { const L = setninger10(tekst).map(ordtall10), h = 20, m = Math.max(...L), k = Math.min(12, 470 / m); return ark10(640, 34 + L.length * (h + 6), t10(2, 20, navn, { s: 19, a: "start", v: 700 }) + L.map((n, i) => r10(48, 32 + i * (h + 6), n * k, h, f, 3) + t10(40, 48 + i * (h + 6), n, { s: 17, a: "end", v: 600 })).join(""), `${navn}. Antall ord i hver setning: ${L.join(", ")}.`, 560); };
/* ---------- Setningen som ble igjen ---------- */
const IGJEN10 = [["I august kjente vi ikke hverandre, og det var ikke noens feil.", 1320, "Iben"], ["Så kom Hodan. Ho sette seg.", 95, "Halvard"], ["Fire meter linoleum kan være bredere enn en fjord.", 268, "Iben"], ["Kommunen slo sammen to skoler og glemte bordene.", 342, "Iben"], ["Vi åt der vi sat, og vi sat der vi høyrde til.", 187, "Halvard"], ["Det var bare et bord. Det var vi som satte oss.", 41, "Iben og Halvard"], ["En i 9B tok på seg skylden og fikk 214 likerklikk.", 455, "en maskin, og så Iben"], ["(Et brunt bord på scenen.)", 14, "fjorten lysbilder"], ["Vi har bytt, for då må vi tenkje før vi seier noko.", 233, "Iben"], ["Vi treng ikkje seie at vi alltid kjem til å hugse kvarandre. Det gjer vi ikkje.", 402, "Halvard"], ["Sett deg. Ta med mat.", 327, "Halvard og Iben"]];
const igjen10 = nr => { const [s, n, hvem] = IGJEN10[nr - 1]; const bredder = [96, 88, 93, 71, 94, 90, 60]; const linjer = Array.from({ length: Math.max(2, Math.min(7, Math.round(n / 60))) }, (_, i) => `<div style="height:.5em;width:${bredder[i]}%;background:#bdb7a7;border-radius:3px;margin:.5em 0"></div>`).join("");
  return boks10(`<div style="display:flex;justify-content:space-between;gap:10px;font-size:.86em;font-weight:600;border-bottom:1px solid ${KANT10};padding-bottom:5px"><span>Utkast ${nr}, av ${escT(hvem)}</span><span>${nr === 8 ? n + " lysbilder" : n + " ord"}</span></div><div style="position:relative;padding:.1em 0"><div>${linjer}</div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"><path d="M2 94L97 8" stroke="${ROD10}" stroke-width="3" vector-effect="non-scaling-stroke" fill="none"/></svg></div><p style="margin:.5em 0 0;font-size:1.22em;font-weight:600;line-height:1.35">${escT(s)}</p>`, { b: 470, bg: "#fffefa", alt: `Utkast ${nr} er strøket. Igjen står: ${s}`, ekstra: "box-shadow:2px 3px 0 rgba(60,45,20,.12)" }); };
// Talen så langt, til sammendraget
const saaLangt10 = nr => { const L = IGJEN10.slice(0, nr), n = L.filter((_, i) => i !== 7).reduce((s, l) => s + ordtall10(l[0]), 0); return boks10(`<b style="display:block;margin-bottom:.45em">Talen så langt</b>${L.map(([s], i) => `<p style="margin:0 0 .42em;padding-left:1.7em;text-indent:-1.7em;line-height:1.35"><span style="display:inline-block;width:1.7em;text-indent:0;color:${GRA10};font-weight:600">${i + 1}</span>${escT(s)}</p>`).join("")}<p style="margin:.6em 0 0;font-size:.88em">${n} ord. Det er plass til omtrent 360.</p>`, { b: 520, bg: "#fffefa" }); };

const UTKAST1 = `Kjære alle elever, lærere, foreldre, besteforeldre, søsken og andre som har møtt opp på denne helt spesielle dagen, som på mange måter er en dag vi har sett fram til i lang tid, men som også er en dag da vi ser oss tilbake og tenker på alt vi har vært igjennom sammen.

Livet er en reise. På denne reisen har vi hatt både oppturer og nedturer, men vi har alltid kommet styrket ut av det, og det er fordi vi har hatt hverandre, noe som virkelig har betydd utrolig mye for hver enkelt av oss på hver vår måte. I august kjente vi ikke hverandre, og det var ikke noens feil. Nå er vi som én stor familie, og selv om veiene våre skilles her i dag, og selv om noen skal til den ene kanten og noen til den andre, så vil vi alltid bære med oss minnene som vi har skapt her på denne skolen, som et lys i mørket.`;
const FORSTEDAG = `Det sto to slags bord i kantina. De hvite var våre. Vi hadde aldri eid et bord før, men nå eide vi seks.

De andre kom inn døra i en klynge, og jeg så at de lette etter noe de kjente igjen. De fant de brune bordene og satte seg fort, som om noen hadde ropt dem opp.

Mellom oss lå gulvet. Det var grønt og blankt, og taklampene lå nede i det og fløt.

«Er det glatt?» spurte noen ved bordet vårt.

«Vet ikke», sa jeg. «Jeg har ikke vært der.»

Så spiste vi. Ved det nærmeste brune bordet lo en gutt med hånda foran munnen. Jeg ble sittende og lure på hva som var så morsomt, og hvorfor det ikke var ment for meg.`;
// Til sammendragene: flere figurer under hverandre, og en rekke med steg
const under10 = (...f) => `<div style="display:grid;gap:1.1em;width:100%">${f.join("")}</div>`;
const kjede10 = (navn, D, pil = true) => { const n = D.length, w = (640 - (n - 1) * 16) / n, m = Math.max(...D.map(d => d[1] ? d[1].split("|").length : 0)); return ark10(640, 80 + m * 23, t10(2, 20, navn, { s: 19, a: "start", v: 700 }) + D.map(([a, b = "", f = NES10], i) => { const x = i * (w + 16); return r10(x, 34, w, 40, f, 5) + (i && pil ? p10(`M${x - 13} 47l9 7l-9 7`, "none", "var(--ink)", 2.5) : "") + t10(x + w / 2, 60, a, { s: 18, v: 700, f: "#fff" }) + b.split("|").map((l, j) => t10(x + w / 2, 96 + j * 22, l, { s: 17, v: 500 })).join(""); }).join(""), `${navn}. ${D.map(d => d[0] + (d[1] ? ": " + d[1].replace(/\|/g, " ") : "")).join(". ")}.`, 600); };
const v10 = { under10, kjede10, ARK10, SV10, BRUN10, BRUNM10, GULV10, NES10, BOTN10, ROD10, GRO10, LIL10, GRA10, KANT10, SANS10, SERIF10, nn, sv, da, p10, r10, c10, t10, ark10, KANT, elev10, bord10, plan10, tegnf10, aapner10, boks10, avsn10, brev10, ring10, merk10, setn10, avis10, chat10, manus10, ordtall10, setninger10, rytme10, IGJEN10, igjen10, saaLangt10, UTKAST1, FORSTEDAG };
const kapittel1 = { navn: "To hatter", f: aapner10(1), laer: ["å bruke fagbegreper nøyaktig, og bare når de sier noe", "å undersøke hvordan en situasjon former en tekst", "å si hva kairos er, og å merke når noe blir sagt for sent", "å bygge setninger som lar seg si høyt"],
  inn: [`Rektor kom inn i gymsalen med en hatt i hver hånd. Det var mandag 24. august, og 58 tiendeklassinger satt på gulvet i to halvdeler med en gang imellom. Ingen hadde bestemt at det skulle være en gang der.

Før sommeren var det to skoler. Nes skole hadde hvite bord i kantina, og elevene skrev bokmål. Botn skule hadde brune bord, og elevane skreiv nynorsk. Det var fjorten kilometer mellom dem, og de snakket omtrent likt, men det var det ingen som visste. Så slo kommunen skolene sammen. Navnet på den nye, Nesbotn, ble til etter tre avstemninger, og ingen fikk det som de ville. På skiltet står det *skole* på den siden som vender mot Nes, og *skule* på den andre.

«I juni skal noen holde talen på avslutningen», sa rektor. «Siden vi er én skole, blir det to.»

Fra den første hatten trakk han Iben, fra Nes. Iben hadde holdt alle talene på Nes siden fjerde klasse, også dem ingen hadde bedt om. Fra den andre trakk han Halvard, fra Botn.

Da ble det stille på den ene siden av gangen. En lærer hvisket noe til rektor.

«Vi kan jo trekke en gang til», sa rektor.

Halvard reiste seg. Han begynte på et ord, og ordet ble stående. Iben telte sekundene uten å ville det. Hun kom til seks, og det skammet hun seg over siden.

«Nei», sa Halvard. «Trekt er trekt.»

Slik fikk de talen, og de fikk fire minutter. I fjor hadde talen på Nes vart i 23, og en bestemor måtte hjelpes inn i skyggen.`,
    { tab: [["Navn", "Fra", "Bør vites"], ["Iben", "Nes", "Skriver bokmål. Snakker før hun tenker, og ofte etterpå også."], ["Halvard", "Botn", "Skriver nynorsk. Stammer, og bruker ikke flere ord enn han trenger."], ["Hodan", "Botn", "Skriver nynorsk. Sier det hun ser. Snakker somali med bestemoren sin."], ["Vilde", "Nes", "Foreldrene er døve, og norsk tegnspråk er det første språket hennes. Merker når ansiktet og ordene ikke passer sammen."], ["Åsne", "Botn", "Norsklærer. Stryker med blyant."], ["Arnfinn", "begge", "Rektor. Har hattene."]] },
    `Åsne hadde én regel.

«Kvar gong de har lese noko gammalt, skriv de eit utkast i den stilen», sa hun. «Så stryk de alt, bortsett frå éi setning.»

«Hvorfor det?» sa Iben, som pleide å like det hun skrev.

«For då er det berre den gode att.»

Fire minutter fordelt på ti måneder blir 24 sekunder i måneden. Det hørtes overkommelig ut. Det var før de visste om bordet.`,
    `### Du skriver med

Iben og Halvard skal gjennom tusen år med tekster før de er ferdige: sagaer, viser, dikt, skuespill, avisinnlegg og en tale skrevet av en maskin. Du leser det samme som de gjør, undersøker utkastene deres og skriver dine egne. Når et kapittel er ferdig, har også du én setning igjen. I det siste kapitlet bygger du en tale av dem, på fire minutter, for et rom du velger selv.

Tegningen øverst i hvert kapittel viser kantina ovenfra den dagen kapitlet begynner. Den blir ikke forklart.`],
  del: [
    { navn: "Verktøykassa", ferd: ["l10-begreper"], km: "KM14194 KM14186", inn: [
      `Den første oppgaven fikk de allerede samme uke: Skriv om en vanlig dag på den nye skolen, og fortell den ferdig på under en side. Iben leverte dette.`,
      { les: "Første dag", av: "Iben, 10. trinn", tekst: FORSTEDAG },
      `Teksten er kort, og det skjer nesten ingenting i den. Likevel er det mye å si om den, og da trenger du ord å si det med. Du har samlet slike ord siden åttende trinn. Her er de, sortert etter hvor du får bruk for dem:`,
      { tab: [["Når du leser", "Ord som ligger i kassa"], ["en fortelling", "forteller, synsvinkel, frampek, undertekst, vendepunkt, komposisjon"], ["et dikt", "metafor, besjeling, gjentakelse, kontrast, klang"], ["begge deler", "motiv, tema, symbol, stemning"], ["et argument", "påstand, belegg, hjemmel, etos, logos, patos"], ["en saktekst", "ingress, temasetning, kilde, sjanger"]] },
      `Et fagbegrep er en forkortelse. *Undertekst* er ett ord for «det personene mener, men ikke sier». Når begge vet hva ordet betyr, slipper du å forklare det hver gang, og du kan bruke plassen på det du faktisk har oppdaget.

Det er her mange stopper for tidlig. De finner et virkemiddel, setter navn på det og går videre til neste, som om teksten var en søppelsortering. Men navnet er bare merkelappen. Analysen begynner når du sier hva virkemidlet **gjør**.

### Fire ledd

På niende trinn brukte du tre ledd: begrep, eksempel, virkning. I år legger du til ett: **Hvorfor her?** Det siste leddet kopler det lille grepet til det hele teksten handler om.`,
      { f: merk10(`Iben bruker et **symbol** [1] når hun skriver at «mellom oss lå gulvet». [2] Gulvet er et vanlig gulv, men vi begynner å se på det som noe som skiller folk, [3] og det passer med at teksten handler om to grupper som ser på hverandre uten å gå over. [4]`, ["**Begrep:** hva grepet heter.", "**Eksempel:** nøyaktig hvor det står.", "**Virkning:** hva det gjør med leseren.", "**Hvorfor her?** Hva grepet har med tema å gjøre."], { tittel: "Fire ledd i én setning" }) },
      `Du trenger ikke skrive leddene i akkurat denne rekkefølgen, og de trenger ikke stå i én setning. Men mangler det siste, får du en liste. Er det med, får du en tolkning.

### Par som blir forvekslet

Noen begreper ligger så nær hverandre at de blir tatt for det samme. Forskjellene er små, og det er nettopp derfor det lønner seg å kunne dem.`,
      { tab: [["Par", "Forskjellen", "I «Første dag»"], ["motiv og tema", "det du kan se, og det teksten handler om", "to grupper bord / å høre til, eller ikke"], ["symbol og metafor", "en ting i handlingen, og et bilde i språket", "gulvet / lampene «lå nede i det og fløt»"], ["forfatter og forteller", "den som skrev, og den som sier *jeg*", "Iben kan ha diktet opp hele samtalen"], ["tema og budskap", "hva det handler om, og hva teksten vil at du skal mene om det", "fellesskap / kanskje: noen må gå først"]] },
      { feil: "Gulvet er en metafor for avstanden mellom skolene.", rett: "Gulvet er et symbol på avstanden mellom skolene.\n\nGulvet finnes i fortellingen. Man kan gå på det. En metafor finnes bare i språket: Lampene ligger ikke virkelig og flyter noe sted." },
      `Bommer du på et slikt par, er ikke det en katastrofe. Den som skriver «gulvet kan stå for avstanden mellom dem», uten noe fagord, viser mer enn den som skriver «her brukes symbolikk» og går videre.`,
      { eks: "Hvordan ville du svart på spørsmålet: *Hvordan viser teksten at jeg-personen er utenfor?*", f: null, los: ["**Finn stedet først.** «Hvorfor det ikke var ment for meg.» Der er det nesten sagt rett ut. Let også etter noe mindre tydelig: «Jeg har ikke vært der.»", "**Sett navn på grepet, hvis det har et navn.** Svaret «Jeg har ikke vært der» handler om noen få meter gulv. Det er *undertekst*: Hun sier noe om gulvet og mener noe om dem.", "**Si hva det gjør.** Svaret er litt morsomt, for hun snakker om andre siden av rommet som om det var et fremmed land. Så blir det mindre morsomt.", "**Hvorfor her?** Setningen står midt i teksten, rett før hun hører noen le. Først er avstanden en spøk, og så er den vond.", "**Skriv det ut:** «Da jeg-personen sier ‘Jeg har ikke vært der’, snakker hun om gulvet, men underteksten er at de andre er fremmede. Det høres ut som en spøk, helt til latteren fra det andre bordet viser at hun gjerne skulle ha visst hva de lo av.»"] },
      `### Når begrepet er i veien

Et fagbegrep skal gjøre teksten kortere og klarere. Gjør det ikke det, lar du det ligge. «Forfatteren benytter seg av virkemidlet kontrast ved hjelp av kontraster» inneholder tre fine ord og ingen opplysning. En god prøve er å stryke fagordet og se hva som forsvinner. Forsvinner ingenting, var det pynt.`,
      { regel: "- Et fagbegrep er en forkortelse, ikke et svar.\n- **Begrep, eksempel, virkning, hvorfor her?**\n- Finn stedet i teksten først og ordet etterpå.\n- Er du i tvil om begrepet, så forklar det du ser, med vanlige ord.", navn: "Husk" },
      { tenk: "Hvem sier «Er det glatt?» i Ibens tekst, og hva spør den personen egentlig om?", svar: "Vi får bare vite at det er «noen ved bordet vårt». At ingen navn blir nevnt, passer med at gruppa tenker likt. Bokstavelig gjelder spørsmålet gulvet. Underteksten kan være: Er det trygt å gå dit?" }
    ], oppg: [
      { grad: 1, sp: "Hvilket begrep fra tabellen passer?\na) Den som sier *jeg* i en novelle\nb) Det en person mener uten å si det\nc) Et tidlig hint om noe som kommer senere\nd) Den delen av argumentasjonen som vekker følelser", svar: "a) Forteller. b) Undertekst. c) Frampek. d) Patos." },
      { grad: 2, sp: "Symbol eller metafor?\na) I en roman henger det en nøkkel på veggen gjennom hele boka. Ingen bruker den.\nb) «Stemmen hans var en rusten hengsel.»\nc) I en film slukker lyset i vinduet i det øyeblikket gutten gir opp.", svar: "a) Symbol: Nøkkelen finnes i handlingen. b) Metafor: Hengselen finnes bare i språket. c) Symbol: Lyset slukker virkelig i filmen, men det betyr også noe mer." },
      { grad: 3, sp: "Skriv om dette svaret med alle fire leddene: «I ‘Første dag’ bruker forfatteren et bilde om lampene. Det gjør teksten spennende.»", svar: "For eksempel: «Fortelleren skriver at taklampene ‘lå nede i’ gulvet ‘og fløt’ (eksempel). Metaforen (begrep) gjør det blanke gulvet til vann, og da virker det farligere å krysse (virkning). Det passer i en tekst der ingen tør å gå over til de andre (hvorfor her).»" },
      { grad: 4, sp: "Finn to steder i «Første dag» som viser at de to gruppene er like, og ikke forskjellige. Bruk minst ett fagbegrep når du forklarer hva stedene gjør med teksten.", svar: "For eksempel: «De lette etter noe de kjente igjen» gjelder også dem som har satt seg ved de hvite bordene. Og alle spiser den samme slags matpakka hver for seg. Man kan kalle det *ironi* (leseren ser likheten, men fortelleren gjør det ikke helt) eller peke på *synsvinkelen*: Vi ser bare fra den ene siden, så likheten må vi oppdage selv." },
      { grad: 5, sp: "Skriv en tekst på høyst 150 ord om et rom med to grupper i. Legg inn ett symbol, én metafor og én replikk med undertekst. Skriv deretter tre linjer der du forklarer grepene dine med fire ledd. Hva var vanskeligst: å lage grepet eller å forklare det?", svar: "Et godt svar har et symbol som *også* er en vanlig ting i rommet (en dør, en lysbryter, en ledig stol). Metaforen er ny, og replikken kan forstås bokstavelig. Forklaringen sier hva grepet har med tema å gjøre. Mange synes det er vanskeligst å forklare. Da er det ofte et tegn på at grepet var tilfeldig." }
    ], antall: [1, 0, 1, 0, 1] },
    { navn: "Hvem, til hvem og hvorfor nå?", ferd: ["l10-retorikk"], km: "KM14192 KM14186", inn: [
      `To dager etter loddtrekningen hadde 41 foreldre skrevet til skolen. Flere av dem brukte ordet *møbler*. Rektor svarte alle med det samme brevet:`,
      { f: merk10(`Til foresatte

I forbindelse med sammenslåingen har det oppstått enkelte utfordringer knyttet til møbleringen av kantina. [1] Det beklages dersom noen har opplevd dette som uheldig. [2] Situasjonen vil bli fulgt opp på egnet måte. [3]

Kantina er stengt torsdager etter kl. 15.30 på grunn av gulvvask. [4]

Vennlig hilsen skolens ledelse [5]`, ["*Har oppstått.* Som regnvær. Ingen har gjort noe.", "*Det beklages.* Av hvem? Og *dersom noen har opplevd* legger skylda på dem som klager.", "Ingen får vite hva som skal skje, når, eller hvem som skal gjøre det.", "Den eneste setningen der du vet nøyaktig hva som kommer til å skje.", "Ikke en gang et navn."], { bg: "#fffefa" }), t: "Rektors første brev." },
      `Brevet er retorikk. Det er ment å roe folk ned, og ordene er valgt for å oppnå det. At det ikke virket, er en annen sak. Neste dag hadde 63 foreldre skrevet.

Fra før kan du **etos** (tilliten til den som snakker), **logos** (fornuften i det som blir sagt) og **patos** (følelsene det vekker). Nå skal du bruke dem på en hel tekst, og da må du begynne et annet sted enn i ordene. Du må begynne i situasjonen.

### Den retoriske situasjonen`,
      { tab: [["Spør", "Rektors brev"], ["**Hvem** snakker, og hva vet mottakerne om dem?", "En rektor de har kjent i to uker. Etos er ikke bygd ennå."], ["**Til hvem?** Hva tror og føler de på forhånd?", "Foreldre som er redde for at noen skal bli utenfor."], ["**Hvorfor nå?**", "Fordi folk har klaget. Brevet er et svar, enda det ikke sier det."], ["**Hva står i veien?**", "At avgjørelsen om bordene alt er tatt, og at ingen ble spurt."]] },
      `Først når du har svart på dette, er det noen vits i å lete etter virkemidler. Et virkemiddel er godt eller dårlig *for noen*, i en bestemt situasjon. En vits kan redde et foreldremøte og ødelegge en begravelse.

### Kairos

Grekerne hadde to ord for tid. *Khronos* er tida som går på klokka. ***Kairos*** er det rette øyeblikket, det som kommer og blir borte igjen. I retorikken betyr kairos at noe blir sagt til riktig tid, på riktig sted og i riktig tone. En unnskyldning har en svært kort kairos. Kommer den samme dag, koster den litt stolthet. Kommer den etter tre brev, koster den mer og virker mindre.

Se på et brev fra 1877 der tidspunktet er halve saken. **Camilla Collett** var 64 år da hun ga ut en samling artikler om kvinners stilling. Den heter *Fra de Stummes Leir*, altså leiren til dem som ikke har stemme. Mer enn tjue år tidligere hadde hun gitt ut *Amtmandens Døttre*, en av de første norske romanene, uten å sette navnet sitt på den. I forordet skriver hun om seg selv som «hun»:`,
      { les: "Fra forordet til Fra de Stummes Leir", av: "Camilla Collett, 1877", dikt: true, tekst: `Den, som sender disse Blade ud i Verden,
idet hun med Bæven sætter sit Navn derpaa,
er ikke den mere, som hun engang var
eller syntes at være,
det vil sige maatte være.` },
      `Hun forteller videre at hun var «stille og taus», mindre av natur enn på grunn av «Forholdenes Tryk». Og så: «Men tale vil jeg nu!»

(Linjene er delt her for at det skal være lettere å lese. I boka står det som vanlig løpende tekst.)

Legg merke til hva Collett gjør med de tre appellformene. **Etos** bygger hun ved å innrømme at hun er redd: *med Bæven*. Den som sier at hun skjelver, og likevel setter navnet sitt på, er det vanskelig å kalle feig. **Patos** ligger i hele bildet av leiren, der mange venter i stillhet. **Logos** er tydeligst i den lille rettelsen på slutten. Hun *syntes* å være stille, nei, hun *måtte* være det. Med ett ord flytter hun årsaken fra seg selv til samfunnet, og det er det boka handler om.

Og kairos? I 1877 hadde kvinner i Norge ikke stemmerett, og de fikk ikke ta examen artium før i 1882. Norsk Kvinnesaksforening ble stiftet i 1884. Hun skrev altså før det fantes en bevegelse å støtte seg til. Forordet handler om nettopp det: Hvorfor nå? Fordi ingen andre gjør det, og fordi hun ikke har tid til å vente lenger.`,
      { eks: "Undersøk rektors andre brev slik du ville gjort på en prøve:\n\n«Vi satte sammen to skoler og spurte dere ikke hvor dere ville sitte. Det var feil av meg. Onsdag i tredje time er jeg i kantina og hører på. Arnfinn Moe, rektor»", f: null, los: ["**Situasjonen.** Det første brevet gjorde vondt verre. Leserne er mer irriterte enn før, og etos må bygges opp igjen fra kjelleren.", "**Etos.** «Det var feil *av meg*.» Han bruker *jeg*, sier hva han gjorde, og setter navnet sitt under. Den som tar skylda, blir lettere trodd på resten.", "**Logos.** Tid og sted er oppgitt. Leseren kan kontrollere om han holder det han lover.", "**Patos.** Nesten ingen følelsesord. «Spurte dere ikke» viser likevel at han har skjønt hva folk er lei seg for.", "**Kairos.** Sent, men ikke for sent. Hadde han skrevet dette først, hadde han sluppet to dager med e-post.", "**Samlet vurdering:** Det andre brevet er halvparten så langt og virker bedre fordi det har noen som handler i hver setning."] },
      `### Se etter det som mangler

En retorisk analyse handler også om det teksten *ikke* sier. I rektors første brev var det ingen som gjorde noe. Setninger som «det har blitt gjort feil» og «uheldige forhold førte til» er bygd for å skjule det. Når du leser en unnskyldning, en forklaring fra en bedrift eller et svar fra en myndighet, er det én ting du alltid kan spørre om: **Hvem gjorde det?** Finner du ikke svaret i teksten, har du funnet noe å skrive om.

Det samme gjelder spørsmål ingen har stilt. Står det «alle parter er hørt», kan du se etter hvem som ikke regnes som en part.`,
      { feil: "Retorikk er triks for å lure folk til å mene noe.", rett: "Retorikk er kunsten å overbevise, og den kan brukes både ærlig og uærlig.\n\nEn lege som får en redd pasient til å ta en nødvendig medisin, bruker etos, logos og patos hele veien. Det som avgjør om det er ærlig, er om det hun sier er sant, og om hun ville tålt at pasienten så hvordan hun gjorde det." },
      { regel: "Slik undersøker du en tekst som vil noe:\n1. **Situasjon:** Hvem snakker til hvem, og hva står på spill?\n2. **Kairos:** Hvorfor blir det sagt nå?\n3. **Grep:** To eller tre, med eksempel. Etos, logos, patos, ordvalg, oppbygning.\n4. **Det som mangler:** Hvem er skjult? Hva blir ikke nevnt?\n5. **Vurdering:** Virker det på dem det er ment for? Er det redelig?", navn: "Husk" },
      { snakk: "Husk en unnskyldning du har fått, og som ikke virket. Hva var galt: ordene, tidspunktet eller den som sa det?" }
    ], oppg: [
      { grad: 1, sp: "Etos, logos eller patos?\na) «Jeg har vært trener for jentelaget i ni år.»\nb) «Hallen er stengt 14 av 30 kvelder i måneden.»\nc) «Sist fredag sto fem tolvåringer i regnet og så på en låst dør.»", svar: "a) Etos. b) Logos. c) Patos. (Setning c inneholder også et tall, men det er bildet som virker.)" },
      { grad: 2, sp: "Skriv om setningene så det går fram hvem som gjorde det. Dikt opp hvem det var.\na) Det har dessverre oppstått en feil med påmeldingen.\nb) Beslutningen ble tatt etter en helhetsvurdering.", svar: "For eksempel: a) «Jeg glemte å åpne påmeldingen på mandag.» b) «Rektor og FAU-lederen bestemte dette på et møte 3. september.» Det viktige er at noen handler i setningen, og at verbet sier hva de gjorde." },
      { grad: 3, sp: "Collett skriver om seg selv som «hun» i det meste av forordet. Først mot slutten, der hun snakker til sin døde mann, blir hun «jeg», og like etter kommer det: «Men tale vil jeg nu!» Hva oppnår hun med å bytte?", svar: "Så lenge hun er «hun», ser vi henne utenfra, som en av de stumme. Når «jeg» kommer, skjer det rett før hun bestemmer seg for å tale. Stemmen dukker altså opp i språket omtrent samtidig med at hun sier at hun tar den i bruk. Byttet gjør det hun forteller om." },
      { grad: 4, sp: "Finn en ekte beklagelse fra en bedrift, en kjendis eller en myndighet. Undersøk den med de fem punktene i regelen. Avslutt med å svare: Hvem er den egentlig skrevet for?", svar: "Svaret avhenger av teksten. Et godt svar siterer minst to steder, sier hvem som handler (eller at ingen gjør det) og vurderer tidspunktet. Mange beklagelser er skrevet for dem som *ikke* ble rammet: kunder, aksjeeiere, velgere eller følgere. Se etter om den som ble rammet, er nevnt." },
      { grad: 5, sp: "Du er rektor. Skolen har glemt å bestille buss, og 58 elever sto en time i regnet. Skriv to brev på høyst 80 ord: ett som skjuler så mye som mulig, og ett som er ærlig. Skriv så fem linjer om hva som var vanskeligst å skrive.", svar: "Et godt første brev bruker passiv («det ble dessverre ikke»), vage substantiv («forhold», «utfordringer») og *dersom*. Det andre sier hvem, hva, hva som skjer nå, og har et navn under. Mange oppdager at det første var lettest å skrive. Slikt språk er en vane, og derfor er det så mye av det." }
    ], antall: 1 },
    { navn: "Setninger som kan sies høyt", ferd: ["s10-setningsbygning"], km: "KM14194 KM14191", inn: [
      `Iben skrev det første utkastet på én kveld. Det var på 1320 ord. Leser hun rolig, blir det omtrent 120 ord i minuttet, og da varer talen i elleve minutter. (Tallet er et anslag. Folk snakker i ulikt tempo.) Halvard hadde ikke fått et eneste. Slik begynte det:`,
      { les: "Utkast 1 (begynnelsen)", av: "Iben", tekst: UTKAST1 },
      `«Les det høyt», sa Åsne. «I eitt pust.»

Iben kom til *lang tid*. Så måtte hun puste, og da hun hadde pustet, husket hun ikke hvordan setningen hadde begynt. Det gjorde ingen andre heller. Den første setningen er på 53 ord, og verbet som skulle ha båret den, finnes ikke. Den er en hilsen med hale.`,
      { f: rytme10(UTKAST1.replace(/^[\s\S]*?\n\n/, UTKAST1.split("\n\n")[0] + " "), "Utkast 1: ord i hver setning", ROD10), t: "Den korteste er en klisjé. Den nest korteste er verdt å lete opp." },
      `### To måter å binde sammen på

En lang setning er ikke en feil. Det som teller, er om den er bygd slik at den holder. Du har to byggemåter å velge mellom:

- **Sideordning:** To helsetninger som er like viktige, står side om side med *og, men, for, eller* eller *så*. «Vi kom i august, og ingen kjente noen.»
- **Underordning:** Den ene blir en leddsetning med *fordi, selv om, da, hvis* eller *som*. «Da vi kom i august, kjente ingen noen.»

Underordning sier hva som er viktigst. Det viktigste får helsetningen, og bakgrunnen får leddsetningen. Bytter du om, bytter du mening:`,
      { rad: [{ f: setn10([["Selv om skolen er ny,", "bakgrunn", GRA10], ["er bordene gamle.", "hovedsak", NES10]]) }, { f: setn10([["Selv om bordene er gamle,", "bakgrunn", GRA10], ["er skolen ny.", "hovedsak", BOTN10]]) }], t: "De samme opplysningene. Den første setningen klager, den andre trøster." },
      `Ibens siste setning har «selv om» to ganger, «så vil vi», «som vi har skapt» og «som et lys». Leseren kan gå tilbake og lete etter hovedsaken. Den som hører på, kan ikke det. Når en tale først har gått forbi, er den borte.

### Skriv for øret

En setning som skal høres, trenger tre ting.

**Den må ha verbet tidlig.** «At vi i august, da vi kom hit fra to ulike skoler med to ulike slags bord, ikke kjente hverandre, var ikke noens feil.» Her må du bære på 20 ord før du får vite hva de skal brukes til. Slike setninger kalles forvekttunge: All vekta ligger foran verbet. Snu den: «I august kjente vi ikke hverandre, og det var ikke noens feil.»

**Den må ha én hovedsak.** Har du to, skal du ha to setninger.

**Den må tåle å bli sagt.** Halvard vet mer om dette enn de fleste. Han stammer, og før han sier en setning, vet han hvor den er bratt. Lange tilløp er verst. Derfor hadde han en vane som Iben etter hvert stjal: Han skrev hver setning på egen linje. Ble linja lengre enn arket, var det to setninger.`,
      { f: merk10(`I august kjente vi ikke hverandre, og det var ikke noens feil. [1]
Vi hadde seks hvite bord.
Dere hadde fem brune. [2]
Mellom oss var det et gulv, og det var så blankt at taklampene lå nede i det. [3]
Ingen gikk over. [4]
Så kom september.`, ["Sideordning. To korte helsetninger som er like viktige.", "To like bygde setninger. Øret hører kontrasten.", "En lengre setning med leddsetning til slutt. Verbet kommer tidlig, så den er lett å følge.", "Tre ord. De får vekt fordi den forrige var lang."], { tittel: "Samme innhold, skrevet for øret" }) },
      { f: rytme10("I august kjente vi ikke hverandre, og det var ikke noens feil. Vi hadde seks hvite bord. Dere hadde fem brune. Mellom oss var det et gulv, og det var så blankt at taklampene lå nede i det. Ingen gikk over. Så kom september.", "Etterpå: ord i hver setning", GRO10), t: "Bare korte setninger hakker. Bare lange mister folk. Rytmen ligger i blandingen." },
      `### Hvordan setningen begynner

Se på åtte setninger på rad i en tekst du har skrevet, og stryk under det første ordet i hver. Er seks av dem *Jeg*, *Vi* eller *Så*, har du et problem som er lett å løse: Flytt noe annet fram. Et tidspunkt, et sted eller en leddsetning kan stå først, og da må subjektet bytte plass med verbet.`,
      { eks: "Bygg om til tre setninger som kan sies høyt: «Vi som gikk på Nes, og som var vant til å sitte ved vinduet, noe vi hadde gjort siden første klasse, syntes at det var rart da det kom noen nye som også ville ha lys.»", f: null, los: ["**Finn hovedsaken.** Noen nye ville ha lys, og vi syntes det var rart.", "**Finn verbene.** *Gikk, var vant til, hadde gjort, syntes, var, kom, ville ha.* Sju verb er for mange å holde styr på i ett pust.", "**Gi bakgrunnen en egen setning, og sett den først.** «På Nes hadde vi sittet ved vinduet siden første klasse.»", "**Si hva som skjedde.** «Så kom det noen nye, og de ville også ha lys.»", "**La det viktigste stå kort til slutt.** «Det syntes vi var rart.»", "Tre setninger på 10, 11 og 5 ord. Den siste er litt morsom nå, for den har fått stå alene."] },
      { feil: "Vi kjente ikke hverandre i august, det var ikke noens feil.", rett: "Vi kjente ikke hverandre i august, og det var ikke noens feil.\n\nTo helsetninger kan ikke settes sammen med bare et komma. Bruk punktum, eller sett inn et bindeord. (Skjønnlitterære forfattere gjør det av og til med vilje. Da bør det synes at det er med vilje.)" },
      { regel: "- **Sideordne** det som er like viktig. **Underordne** det som er bakgrunn.\n- Få verbet tidlig i setningen.\n- Én hovedsak per setning.\n- La en kort setning komme etter en lang.\n- Les høyt. Der du snubler, er det setningen det er noe galt med, ikke tunga.", navn: "Husk" },
      `### Setningen som ble igjen

Åsne ga dem blyanten. De strøk elleve minutter på et kvarter. Iben ville beholde lyset i mørket. Halvard ristet på hodet. De ble enige om den ene setningen der ingen var i familie og ingenting var en reise.`,
      { f: igjen10(1) },
      { gjor: "**Din setning nr. 1.** Velg et rom og en anledning for talen din: en avslutning, en sekstiårsdag, en siste kamp, en flytting. Skriv et utkast på ti minutter uten å stoppe. Stryk alt bortsett fra én setning. Skriv den på en egen side bakerst i skriveboka di, og la det være plass til ti til." }
    ], oppg: [
      { grad: 1, sp: "Sideordning eller underordning?\na) Det regnet, men de gikk likevel.\nb) Fordi det regnet, ble de inne.\nc) Hun leste høyt, og han hørte på.\nd) Hatten som lå på bordet, var tom.", svar: "a) Sideordning. b) Underordning (*fordi*). c) Sideordning. d) Underordning (*som*)." },
      { grad: 2, sp: "Slå sammen setningene på to måter: først med sideordning, så med underordning.\n«Kantina var full. Hodan fant en plass.»", svar: "Sideordning: «Kantina var full, men Hodan fant en plass.» Underordning: «Selv om kantina var full, fant Hodan en plass.» eller «Hodan fant en plass da kantina var full.»" },
      { grad: 3, sp: "Snu setningene så verbet kommer tidligere:\na) At så mange som 63 foreldre på bare to dager skrev til skolen om et bord, overrasket rektor.\nb) Den grønne, blanke og nyvaskede gulvflata mellom de to gruppene krysset ingen.", svar: "For eksempel: a) «Det overrasket rektor at 63 foreldre skrev til skolen om et bord på bare to dager.» b) «Ingen krysset gulvet mellom de to gruppene. Det var grønt, blankt og nyvasket.»" },
      { grad: 4, sp: "Tell ordene i åtte setninger på rad i en tekst du har levert i år. Tegn dem som søyler. Hva ser du? Skriv om de åtte setningene slik at minst én har under fem ord og minst én har over femten.", svar: "Svaret avhenger av teksten. Er alle søylene nesten like lange, mangler teksten rytme. En god omskriving gir den korte setningen det viktigste poenget. Blir den korte setningen noe tilfeldig («Det var fint.»), står den på feil sted." },
      { grad: 5, sp: "Skriv åpningen av en tale på 60–70 ord der ingen setning er lengre enn det du kan si i ett pust. Bruk både sideordning og underordning. Ta tida når du leser den høyt. Regn ut hvor lang talen må være i ord for å vare i fire minutter i *ditt* tempo.", svar: "Et godt svar har varierte setningslengder og en grunn til at det viktigste står kort. Regnestykket: ord delt på sekunder, ganget med 240. Leser du 65 ord på 30 sekunder, blir det 65 : 30 · 240 = 520 ord. Leser du dem på 40 sekunder, blir det 390. Det er normalt å lese raskere på øving enn på dagen." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "Test deg selv", km: "KM14186 KM14192 KM14194", inn: [
      `Den onsdagen rektor satt i kantina og hørte på, kom det ni elever. Hodan var en av dem. Hun hadde ikke tenkt å si noe, men så sa hun dette:`,
      { les: "Det Hodan sa", av: "gjengitt av Vilde, som skrev ned", tekst: `Eg heiter Hodan. Eg er frå Botn. Eg har gått på den skulen i ni år, og eg har sete ved det same bordet i sju av dei. Det har eit merke på undersida der broren min skreiv namnet sitt med passar.

No står bordet ved døra. Det trekkjer.

Eg klagar ikkje på trekken. Eg har jakke. Men når eg kjem inn, ser eg rett på seks bord som står i sola, og eg tenkjer kvar dag at nokon har bestemt det. Og så spør eg folk kven som bestemte det, og då er det ingen.

Eg trur på dei. Eg trur ikkje at nokon bestemte det. Det er nesten verre.` },
      { f: merk10(nn(`Eg klagar ikkje på trekken. Eg har jakke. [1] Men når eg kjem inn, ser eg rett på seks bord som står i sola, [2] og eg tenkjer kvar dag at nokon har bestemt det. Og så spør eg folk kven som bestemte det, og då er det ingen. [3]`), ["Hva gjør disse to setningene med tilliten til henne?", "Bare det hun ser. Ingen vurdering.", "Kjenner du igjen brevet fra rektor?"]), t: "Tre steder å begynne." },
      `Les det først høyt, så hører du hvordan det er bygd. Hodan snakker dialekt, og hun skriver nynorsk. Derfor valgte Vilde å skrive svarene på nynorsk, så nær det hun sa, som hun kunne.

### Hvordan du svarer på en slik tekst

Når en oppgave ber deg «undersøke hvordan Hodan prøver å overbevise», er det fristende å begynne med å lete etter etos, logos og patos i tur og orden. Prøv denne rekkefølgen i stedet:

1. Si hva situasjonen er, i én setning. Hun snakker til en rektor som nettopp har sagt unnskyld.
2. Si hva hun vil. Det er ikke opplagt. Hun ber faktisk ikke om noe.
3. Velg to eller tre steder som virker, og bruk fire ledd på hvert av dem.
4. Avslutt med en vurdering: Hvor ligger styrken?

Da får du en tekst som henger sammen, og ikke en liste med tre overskrifter.

### To måter å begynne på

> «Hodan bruker etos, patos og logos. Etos er at hun sier navnet sitt. Patos er at det trekker. Logos er at det er seks bord.»

> «Hodan snakker til en rektor som nettopp har beklaget seg, og hun gjør noe uventet: Hun sier at hun tror på alle hun har spurt. Dermed kan ingen forsvare seg, og problemet blir større. Når ingen har bestemt noe, er det heller ingen som kan ombestemme seg.»

Det første svaret er riktig. Ingenting i det er feil. Men det kunne vært skrevet om hvilken som helst tale, og leseren vet ikke noe nytt etterpå. Det andre bruker ikke et eneste fagbegrep i åpningen, og har likevel allerede sagt noe om situasjonen, grepet og virkningen. Fagbegrepene kan komme i neste avsnitt, når det er noe å feste dem til.

### Når teksten har en annen målform enn deg

Svarene til Hodan står på nynorsk, og du svarer kanskje på bokmål. Da skriver du din egen tekst på bokmål og siterer henne på nynorsk, nøyaktig slik det står. Du skal ikke oversette et sitat, for ordvalget er en del av det du undersøker. «Det trekker» og «Det trekkjer» betyr det samme, men bare det ene står i intervjuet. Passer ikke sitatet inn i setningen din, så bygg om din egen setning, ikke hennes.`
    ], oppg: [
      { grad: 1, sp: "Hvor mange ord er det i den korteste setningen Hodan sier? Hva gjør den med rytmen?", svar: "To: «Det trekkjer.» («Eg har jakke» er på tre.) Den kommer rett etter at vi har fått vite hvor bordet står nå, og den får vekt fordi den er så kort. Vi kjenner trekken før hun forteller at hun ikke klager på den." },
      { grad: 2, sp: "Hvorfor forteller Hodan om broren og passeren? Bruk et fagbegrep.", svar: "Det gjør bordet til mer enn et møbel. Hun viser at hun hører til ved det, og at det har en historie. Det er *patos*, for vi forstår hva hun har mistet, og kanskje et *symbol*: Navnet på undersida er noe bare de på Botn vet om." },
      { grad: 3, sp: "«Eg klagar ikkje på trekken. Eg har jakke.» Forklar hva dette gjør for etosen hennes.", svar: "Hun viser at hun ikke er kommet for å sutre, og at hun selv løser små problemer. Da virker det hun *faktisk* reagerer på, viktigere. Samtidig har hun jo nevnt trekken, så rektor har fått vite om den likevel." },
      { grad: 4, sp: "Hva mener Hodan med «Det er nesten verre»? Knytt svaret til rektors første brev.", svar: "Hvis noen hadde bestemt plasseringen, kunne man spurt dem og fått den endret. Når ingen har tenkt på det, betyr det at ingen har tenkt på *dem*. I rektors første brev hadde utfordringene «oppstått» av seg selv. Hodan tar ham på ordet og viser hva det egentlig betyr." },
      { grad: 5, sp: "Skriv et avsnitt på 120–150 ord der du undersøker hvordan Hodan prøver å overbevise. Begynn i situasjonen, bruk fire ledd på to steder, og avslutt med en vurdering.", svar: "Et godt svar sier hvem hun snakker til og hva hun vil oppnå (kanskje bare at noen skal se det hun ser). Det siterer to korte steder, for eksempel «Det trekkjer» og «då er det ingen», og sier hva stedene gjør og hvorfor det passer her. Vurderingen kan være at hun overbeviser fordi hun ikke anklager noen, eller at hun er uklar fordi hun ikke sier hva hun ønsker. Begge deler går an hvis de er begrunnet." }
    ] }
  ],
  sam: ["Et fagbegrep er en forkortelse. Begrep, eksempel, virkning, og så: hvorfor her?", "Begynn i situasjonen: hvem, til hvem, hvorfor nå?", "Kairos er det rette øyeblikket. En unnskyldning blir dyrere for hver dag.", "Se etter det som mangler. Finnes det noen som handler i setningen?", "Sideordne det som er like viktig, og underordne bakgrunnen. Få verbet tidlig.", "Skriv for øret: én hovedsak per setning, og en kort etter en lang."],
  samf: under10(saaLangt10(1), kjede10("Fire ledd i en analyse", [["Begrep", "", GRA10], ["Eksempel", "", NES10], ["Virkning", "", GRO10], ["Hvorfor her?", "", ROD10]])) };

const forside10 = () => { const B = [[118, 96], [350, 96], [582, 96], [118, 268], [350, 268], [582, 268], [118, 440], [350, 440], [582, 440], [118, 612], [350, 612]]; const krakk = (x, y) => c10(x, y + 3, 15, "rgba(20,40,34,.22)") + c10(x, y, 15, "#e9ede9", `stroke="#a9b5ae" stroke-width="2"`);
  const bord = ([x, y], brun) => [-52, 0, 52].map(d => krakk(x + d, y - 50) + krakk(x + d, y + 50)).join("") + r10(x - 88, y - 26, 176, 62, "rgba(20,40,34,.25)", 9) + r10(x - 88, y - 32, 176, 62, brun ? BRUN10 : "#fbfcfa", 9) + (brun ? [-18, -4, 11, 22].map((d, i) => p10(`M${x - 80} ${y + d - 1}Q${x - 30 + i * 12} ${y + d - 5} ${x + 20} ${y + d}T${x + 80} ${y + d - 2}`, "none", BRUNM10, 1.6)).join("") + `<g transform="translate(${x - 14} ${y - 3}) rotate(-9)">` + r10(-25, -17, 50, 34, "#f3ead6", 2) + p10("M-25 -17L-13 -6M25 -17L13 -6M-25 17L-13 6M25 17L13 6", "none", "#c9b994", 2) + r10(-13, -9, 26, 18, "#d9a861", 2) + "</g>" : "");
  return ark10(700, 700, r10(0, 0, 700, 700, "#5f8a7b") + Array.from({ length: 26 }, (_, i) => p10(`M0 ${14 + i * 27}H700`, "none", "#6b9586", 1)).join("") + p10("M430 0L700 0L700 200L170 700L0 700L0 398Z", "#fff", "", 0, `opacity=".09"`) + B.map((b, i) => bord(b, i === 7)).join(""), "En kantine sett ovenfra. Ti hvite bord og ett brunt står på et grønt gulv. På det brune ligger en matpakke.", 640); };

bok("norsk-10", { navn: "Norsk 10", under: "Fire minutter", fag: ["lesing", "skriving"], trinn: 10, sett: ["norsk-10"], tegn: [],
  om: "To skoler er slått sammen til én. Den ene hadde hvite bord, den andre brune, og ingen kjenner hverandre. I juni skal Iben og Halvard holde avslutningstalen sammen. De har fire minutter og helt ulike meninger om hvor mange ord det er plass til.\n\nLæreren gir dem én regel: Les tusen år med tekster, skriv et utkast i stilen til hver av dem, og stryk alt unntatt én setning. Det blir en saga om et bord, en romantisk hyllest til linoleum og en tale skrevet av en maskin. Underveis lærer du å tolke, å argumentere redelig, å avsløre det som ikke er sant, og å skrive en hel tekst på nynorsk. Og én fredag står det et bord på feil plass.\n\nTil slutt skal noen reise seg og si noe. Det gjelder deg også.",
  forside: forside10,
  bruk: `Boka følger et skoleår på Nesbotn, en skole som ikke finnes. Elevene, lærerne, brevene og innleggene derfra er funnet på. Det som står om litteratur, språk, lover, medier og eksamen, er sant. De eldre diktene og tekstene er ekte og gjengitt med den skrivemåten de hadde da de ble trykt.

Kapitlene går fra august til juni. De første seks tar for seg litteraturen fra norrøn tid til i dag, og de siste handler om påvirkning, språk og ferdige tekster. Kapittel 5 og 10 er om nynorsk. Som regel leser du en tekst, undersøker hvordan den er laget, og skriver så noe selv med de samme grepene.

I hvert kapittel skriver Iben og Halvard et utkast til talen sin. Du gjør det samme, og du tar vare på én setning hver gang. Bruk én fast side i skriveboka til dem.

Dette er den siste av tre bøker fram mot målene etter 10. trinn. Den forklarer ikke om igjen det som står i Norsk 8 og Norsk 9, men sier fra når du får bruk for det.

Oppgavene har fem grader, fra Start til Ekspert. Hvert kapittel slutter med «Test deg selv». Fasiten står bakerst. Står det «for eksempel» der, finnes det flere gode svar, og da er det begrunnelsen din som teller.`,
  ord: {
    "algoritme": "En oppskrift som en datamaskin følger, for eksempel for å velge hva du får se.",
    "allegori": "En fortelling der nesten alt kan leses som et bilde på noe annet.",
    "anafor": "At flere setninger eller ledd etter hverandre begynner likt. Samme sak som gjentakelse i begynnelsen.",
    "apokope": "At den siste vokalen i et ord faller bort i en dialekt: *å vær* for *å være*.",
    "belegg": "Grunnen eller beviset som skal støtte en påstand.",
    "besjeling": "At en ting eller noe i naturen får menneskelige følelser eller egenskaper.",
    "bokstavrim": "At flere trykksterke ord begynner med samme lyd.",
    "desinformasjon": "Usann informasjon som noen sprer med vilje for å påvirke andre.",
    "disposisjon": "En plan for hva hvert avsnitt i en tekst skal handle om.",
    "drøfte": "Å se en sak fra flere sider og veie dem mot hverandre.",
    "Eddadikt": "Norrøne dikt om guder og helter, uten kjent forfatter.",
    "epoke": "En periode der mange forfattere er opptatt av noe av det samme.",
    "essay": "En tekst der en person undersøker noe ved å tenke fritt rundt det, uten å måtte komme fram til ett svar.",
    "etos": "Den tilliten mottakeren har til den som snakker eller skriver.",
    "falske venner": "Ord som ser like ut på to språk, men betyr noe forskjellig.",
    "forankre": "Å bruke tekst til å peke ut hvilken av bildets mange betydninger som gjelder.",
    "fornorsking": "Politikken der staten ville få samer og kvener til å bytte ut språket og kulturen sin med det norske.",
    "frampek": "Et hint om noe som skal skje senere i en fortelling.",
    "frie vers": "Dikt uten fast rim, rytme eller linjelengde.",
    "hjemmel": "Regelen eller tanken som forklarer hvorfor belegget støtter påstanden.",
    "infinitiv": "Verbformen med *å* foran: *å lese*.",
    "ironi": "Å si noe annet enn det man mener, slik at mottakeren likevel forstår.",
    "kairos": "Det rette øyeblikket for å si noe.",
    "kasus": "Bøying som viser hvilken oppgave et ord har i setningen. Norrønt hadde fire.",
    "kodeveksling": "Å bytte mellom to språk eller varianter i samme samtale eller tekst.",
    "konteksten": "Det som er rundt en tekst: tid, sted, avsender, mottaker og anledning.",
    "kontrast": "To motsetninger som er satt opp mot hverandre.",
    "kåseri": "En lett og ofte morsom tekst om noe hverdagslig.",
    "lagmann": "I norrøn tid: en mann som kunne loven og la den fram på tinget.",
    "landsmål": "Navnet på nynorsk fram til 1929.",
    "leddsetning": "En setning som er en del av en større setning og ikke kan stå alene.",
    "logos": "Den delen av argumentasjonen som bygger på fornuft, fakta og grunner.",
    "medianen": "Det midterste tallet når alle er stilt opp etter størrelse.",
    "metafor": "Et språklig bilde der noe blir kalt noe annet, uten *som*.",
    "modernisme": "En retning i litteraturen på 1900-tallet som brøt med faste former for å uttrykke en ny tid.",
    "motiv": "Det konkrete en tekst eller et bilde viser.",
    "multietnolekt": "En måte å snakke norsk på som har vokst fram blant ungdom i miljøer med mange språk.",
    "målmerker": "Trekk i talen som viser hvor noen kommer fra.",
    "naturalisme": "En retning sist på 1800-tallet som viste hvordan arv og miljø styrer mennesket, gjerne det mørke.",
    "normliste": "En liste over hvilke valgfrie former du har bestemt deg for å bruke.",
    "norrønt": "Språket i Norge og på Island i vikingtid og middelalder.",
    "nyromantikk": "En retning rundt 1890 som vendte seg mot sinnet, drømmen og det gåtefulle.",
    "omkved": "Linjer som kommer igjen i hvert vers i en folkevise.",
    "parodi": "En etterligning som overdriver for å gjøre narr.",
    "pastisj": "En etterligning av en stil, gjort for å ligne og ikke for å gjøre narr.",
    "patos": "Den delen av argumentasjonen som vekker følelser.",
    "plagiat": "Å levere noe andre har laget, som om det var ditt eget.",
    "primærkilde": "Kilden der opplysningen står for første gang, for eksempel selve undersøkelsen eller diktet.",
    "realisme": "En retning fra 1870-årene som ville vise virkeligheten slik den er og sette problemer under debatt.",
    "retorikk": "Læren om å overbevise med ord, bilder og handling.",
    "riksmål": "Navnet på bokmål fram til 1929.",
    "romantikken": "En retning fra slutten av 1700-tallet som satte følelser, natur og fantasi høyt.",
    "sakprosa": "Tekster som handler om virkeligheten, for eksempel artikler, brev og lover.",
    "sammensatt tekst": "En tekst som bruker flere uttrykk samtidig, for eksempel skrift, bilde og lyd.",
    "satire": "Kritikk med latter: noe blir gjort latterlig for å avsløre det.",
    "sekundærkilde": "En kilde som gjengir eller tolker det noen andre har funnet eller skrevet.",
    "sidelesing": "Å sjekke en nettside ved å se hva andre kilder sier om den.",
    "sidemål": "Den av de to skriftlige målformene du ikke har som hovedmål.",
    "skaldekvad": "Norrøne dikt laget av navngitte diktere, ofte for en konge og med innviklede bilder.",
    "symbol": "En ting i handlingen som også står for noe annet.",
    "synsvinkel": "Hvem vi ser det som skjer, sammen med.",
    "tankefeil": "Feil i måten vi trekker slutninger på, som alle gjør uten å merke det.",
    "tema": "Det en tekst egentlig handler om.",
    "tilsvar": "Et innlegg som svarer på et annet innlegg.",
    "undertekst": "Det personene mener, men ikke sier.",
    "universell utforming": "Å lage noe slik at flest mulig kan bruke det.",
    "utsnitt": "Hvor mye av motivet et bilde viser.",
    "valgfrie former": "Ulike skrivemåter av samme ord som alle er riktige."
  } }, () => [kapittel1]);
BOKER["norsk-10"].v = v10;
}
