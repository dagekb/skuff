/* Norsk VG1: «Ordet fritt». Selam Habte (19) er vikar på debattsiden i Oterstraum Avis det året kommunen skal bestemme hva som skal stå på de to tomme linjene på skiltet i Brødvika / Leaibeluokta / Leipälahti.
   Oterstraum kommune, avisa, Brødvika og alle folkene der er funnet på. Det som står om språk, lover, presse, historie, forfattere og verk, er fakta, og de eldre tekstene (Elsa Laula 1904, Anders Larsen 1917, Grundtvig 1837) er ekte.

   LØSNINGEN (røpes ikke før siste kapittel, verken i tekst, figur, fasit, ordliste, forside eller baksidetekst): Alle tror at de tre navnene betyr «brødvika», for kvensk leipä og nordsamisk láibi betyr brød. Men det samiske navnet er av
   leaibi, 'older, (grå)or'. Kvenene som flyttet hit, hørte det samiske ordet som leipä, og en embetsmann fikk det kvenske navnet oversatt til Brødvika. De tre navnene er altså én fortelling, og ikke tre konkurrenter.
   Brevet fra Inger Mikalsen forklarer dette allerede i august, men det er på samisk, ingen i redaksjonen kan lese det, og hun får standardsvar nummer 7. Spor: ordet leaibi (kap. 1), oreskogen (flere steder), «det heter láibi» (kap. 7), Børselv/Bissojohka/Pyssyjoki
   (kap. 10), og busken ved skiltet, som er en or. Den blir ikke kommentert før i siste kapittel. Melskuta fra 1809 er et sagn som ikke stemmer (kap. 6).

   Handlingen følger skoleåret 2025–2026 (ukedagene er regnet ut): skiltet kom opp torsdag 14. august, Selam begynte mandag 18. august, avisa kommer ut på fredager. Folkemøte onsdag 17. september. Samenes nasjonaldag er en fredag.
   Selam besøker Inger lørdag 6. juni, kommunestyret møtes onsdag 10. juni, og siste avis er fredag 19. juni. Inger er født 3. juni 1941 (84 år til hun fyller 85) og begynte på internatskole høsten 1948.

   Kommunen ligger utenfor forvaltningsområdet for samiske språk. Stadnamnlova § 11 og forskriften § 7 gjelder likevel: Navn på samisk og kvensk som er i bruk, skal brukes sammen med det norske, og det kommunen selv avgjør, er rekkefølgen og når.
   Tegnesaker deles med norsk-11b.js … gjennom BOKER["norsk-11"].v. Nynorsk går gjennom nn(), svensk gjennom sv() og dansk gjennom da(), så ordene kan kontrolleres. */
{
const ARK11 = "#fbf8ef", SV11 = "#24211d", BRUN11 = "#8b5a34", BRUNM11 = "#6a4123", GULV11 = "#cfdcd3", BLA11 = "#1f5f99", OKER11 = "#b4540a", ROD11 = "#b5301f", GRO11 = "#2f6f55", LIL11 = "#6a4a92", GRA11 = "#676c74", KANT11 = "#d2cab6";
const saml11 = n => s => { if (globalThis[n]) globalThis[n].push(s); return s; };
const nn = saml11("NNTEKST"), sv = saml11("SVTEKST"), da = saml11("DATEKST");
const les11 = f => [BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, BRUN11].includes(f) ? `color-mix(in srgb,${f} 74%,var(--ink))` : f;
const p11 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const r11 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const c11 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const t11 = (x, y, t, { s = 18, a = "middle", f = "var(--ink)", v = 600, font = "", kurs = false } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${les11(f)}"${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}>${escT(String(t))}</text>`;
const ark11 = (b, h, inni, alt, maks) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
const SANS11 = `'Schibsted Bok',system-ui,sans-serif`, SERIF11 = `Kildeserif,Georgia,serif`;

/* ---------- Papirer ---------- */
const boks11 = (inni, { b = 540, bg = ARK11, kant = KANT11, ekstra = "", alt = "", f = SV11 } = {}) => `<div${alt ? ` role="img" aria-label="${escT(alt)}"` : ""} style="max-width:${b}px;margin:0 auto;background:${bg};color:${f};border:1px solid ${kant};padding:14px 18px 15px;text-align:left;line-height:1.45;${ekstra}">${inni}</div>`;
const avsn11 = (s, x = "") => s.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .65em;${x}">${T(a).replace(/\n/g, "<br>")}</p>`).join("");
const brev11 = (tekst, { topp = "", hils = "", b = 560, bg = "#fffefa" } = {}) => boks11(`${topp ? `<p style="margin:0 0 .8em;font-weight:700">${escT(topp)}</p>` : ""}${avsn11(tekst)}${hils ? `<p style="margin:.2em 0 0">${escT(hils).replace(/\n/g, "<br>")}</p>` : ""}`, { b, bg, ekstra: "box-shadow:2px 3px 0 rgba(60,45,20,.12)" });
const ring11 = n => `<span style="display:inline-block;min-width:1.35em;height:1.35em;border-radius:1em;background:${ROD11};color:#fff;font:700 .72em/1.35em 'Schibsted Bok',system-ui,sans-serif;text-align:center;text-indent:0;vertical-align:.18em;margin:0 .1em">${n}</span>`;
// Tekst med nummererte merknader: skriv [1] i teksten
const merk11 = (tekst, noter, { tittel = "", bg = ARK11, dikt = false } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:14px 20px;max-width:700px;margin:0 auto;text-align:left;align-items:flex-start"><div style="flex:${dikt ? 1.25 : 1.7} 1 290px;background:${bg};color:${SV11};border:1px solid ${KANT11};padding:12px 16px 6px;line-height:1.55">${tittel ? `<b style="display:block;font-size:1.12em;margin-bottom:.35em">${escT(tittel)}</b>` : ""}${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .7em">${T(a).replace(/\n/g, "<br>").replace(/\[(\d)\]/g, (_, n) => ring11(n))}</p>`).join("")}</div><div style="flex:1 1 210px;font-size:.88em;line-height:1.4">${noter.map((n, i) => `<p style="margin:0 0 .6em;padding-left:2em;text-indent:-2em">${ring11(i + 1)}&nbsp; ${T(n)}</p>`).join("")}</div></div>`;
// Setning delt i biter: [[ord, navn, farge], …]
const setn11 = (biter, s = 18) => `<div style="display:flex;flex-wrap:wrap;gap:8px 6px;justify-content:center;font-size:${s}px;line-height:1.25">${biter.map(([o, n, f = GRA11]) => n ? `<span style="display:inline-flex;flex-direction:column;align-items:center;max-width:100%"><span style="background:color-mix(in srgb,${f} 15%,var(--kort));border:2px solid ${f};border-radius:5px;padding:4px 9px;color:var(--ink)">${escT(o)}</span><small style="font-size:13px;font-weight:600;color:var(--ink);margin-top:3px;text-align:center">${escT(n)}</small></span>` : `<span style="padding:6px 1px">${escT(o)}</span>`).join("")}</div>`;
const avis11 = (navn, dato, tittel, ingress, spalter, { b = 570, bilde = "" } = {}) => boks11(`<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0 8px;border-bottom:3px double ${SV11};padding-bottom:4px"><b style="font-size:1.25em">${escT(navn)}</b><span style="font-size:.78em">${escT(dato)}</span></div><b style="display:block;font-size:${b < 400 ? 1.2 : 1.5}em;line-height:1.16;margin:.4em 0 .25em">${T(tittel)}</b>${ingress ? `<p style="margin:0 0 .7em;font-weight:600">${T(ingress)}</p>` : ""}${bilde}<div style="${b < 400 ? "" : "columns:2 210px;column-gap:20px"}">${avsn11(spalter)}</div>`, { b, bg: "#fffdf7", ekstra: "font-size:.94em;box-shadow:3px 4px 0 rgba(60,45,20,.13);" });
// Meldinger: [[hvem, tekst, til høyre?], …]
const chat11 = (linjer, b = 440) => `<div style="max-width:${b}px;margin:0 auto;background:color-mix(in srgb,var(--ink) 6%,var(--kort));border-radius:14px;padding:14px;text-align:left">${linjer.map(([hvem, t, h]) => `<div style="display:flex;flex-direction:column;align-items:${h ? "flex-end" : "flex-start"};margin:0 0 9px"><small style="font-weight:600;font-size:.74em;color:var(--ink);margin:0 6px 2px">${escT(hvem)}</small><span style="background:${h ? BLA11 : "#fff"};color:${h ? "#fff" : SV11};border:1px solid ${h ? BLA11 : "#cfd2d6"};border-radius:12px;padding:6px 12px;max-width:85%;line-height:1.35">${T(t)}</span></div>`).join("")}</div>`;
// Manus: [[navn, replikk], …], uten navn = sceneanvisning
const manus11 = (l, { b = 580 } = {}) => boks11(l.map(([h, t]) => h ? `<p style="margin:0 0 .5em;padding-left:1.4em;text-indent:-1.4em"><b style="font-size:.84em;letter-spacing:.05em">${escT(h)}</b>&nbsp; ${T(t).replace(/^\(([^)]*)\)/, "<i>($1)</i>")}</p>` : `<p style="margin:.5em 0 .7em;font-style:italic">${T(t)}</p>`).join(""), { b });
// Setningslengder som søyler: teller ordene i hver setning
const ordtall11 = s => (s.replace(/[*_]/g, "").match(/[A-Za-zÆØÅæøåéèêòóôÉ0-9]+(?:[-’'][A-Za-zÆØÅæøåé]+)*/g) || []).length;
const setninger11 = s => s.replace(/\[\d\]/g, "").replace(/\s+/g, " ").match(/[^.!?]+[.!?]+[»]?/g).map(x => x.trim()).filter(x => ordtall11(x));
const rytme11 = (tekst, navn, f = BLA11) => { const L = setninger11(tekst).map(ordtall11), h = 20, m = Math.max(...L), k = Math.min(12, 470 / m); return ark11(640, 34 + L.length * (h + 6), t11(2, 20, navn, { s: 19, a: "start", v: 700 }) + L.map((n, i) => r11(48, 32 + i * (h + 6), n * k, h, f, 3) + t11(40, 48 + i * (h + 6), n, { s: 17, a: "end", v: 600 })).join(""), `${navn}. Antall ord i hver setning: ${L.join(", ")}.`, 560); };
const under11 = (...f) => `<div style="display:grid;gap:1.1em;width:100%">${f.join("")}</div>`;
const kjede11 = (navn, D, pil = true) => { const n = D.length, w = (640 - (n - 1) * 16) / n, m = Math.max(...D.map(d => d[1] ? d[1].split("|").length : 0)); return ark11(640, 80 + m * 23, t11(2, 20, navn, { s: 19, a: "start", v: 700 }) + D.map(([a, b = "", f = BLA11], i) => { const x = i * (w + 16); return r11(x, 34, w, 40, f, 5) + (i && pil ? p11(`M${x - 13} 47l9 7l-9 7`, "none", "var(--ink)", 2.5) : "") + t11(x + w / 2, 60, a, { s: 18, v: 700, f: "#fff" }) + b.split("|").map((l, j) => t11(x + w / 2, 96 + j * 22, l, { s: 17, v: 500 })).join(""); }).join(""), `${navn}. ${D.map(d => d[0] + (d[1] ? ": " + d[1].replace(/\|/g, " ") : "")).join(". ")}.`, 600); };
/* ---------- Skiltet ved innkjøringen: øverst i hvert kapittel ---------- */
// Dato, og hva som står på de to linjene: "" tomt, "?" blyant, "to" to navn på tape, "revet", "graa" malt over, "snodd" nede i snøen, "en"/"begge" treplater under skiltet
const SKILT11 = { 1: ["Fredag 22. august", "", 1], 2: ["Fredag 19. september", "?", .85], 3: ["Fredag 17. oktober", "to", .3], 4: ["Fredag 14. november", "revet", 0], 5: ["Fredag 12. desember", "graa", 0, 1], 6: ["Fredag 16. januar", "graa", 0, 2], 7: ["Fredag 6. februar", "en", 0, 2], 8: ["Fredag 13. mars", "begge", 0, 1], 9: ["Fredag 17. april", "begge", 0, 0, 1], 10: ["Fredag 15. mai", "begge", .3, 0, 1], 11: ["Fredag 12. juni", "begge", 1.9] };
const terning11 = fro => () => { fro = (fro * 16807) % 2147483647; return fro / 2147483647; };
const busk11 = (x, y, blad, snoo, rakler, hoy = 1) => { const R = terning11(77), grener = [], topp = []; // orekratt: flere stammer fra samme rot, og blad ut fra kvistene
  const gren = (x0, y0, v, l, w, n) => { const x1 = x0 + Math.cos(v) * l, y1 = y0 + Math.sin(v) * l; grener.push([x0, y0, x1, y1, w]); topp.push([x1, y1, n], [(x0 + x1) / 2, (y0 + y1) / 2, n]); if (n < 4) for (let i = 0; i < (n < 2 ? 3 : 2); i++) gren(x1, y1, v + (R() - .5) * 1.25, l * (.62 + R() * .2), w * .62, n + 1); };
  for (let i = 0; i < 6; i++) gren(x + (i - 2.5) * 9, y, -Math.PI / 2 - .62 + i * .2 + (R() - .5) * .14, (50 + R() * 16) * hoy, 6, 0);
  const B = terning11(311), alle = topp.filter(t => t[2] > 0), n = Math.round(alle.length * Math.min(1, blad) * (blad > 1 ? 1 : .8)), farge = blad > 1 ? ["#3f7d45", "#4f9150", "#356d3c"] : blad > .9 ? ["#3c7341", "#4a8049", "#33653a"] : blad > .5 ? ["#4a7c45", "#5f8546", "#7d8a3e"] : ["#6c9a4d", "#87a94f", "#5f8f4a"];
  const bl = Array.from({ length: Math.round(n * (blad > 1 ? 2.1 : 1)) }, (_, i) => { const [a, b] = alle[Math.floor(B() * alle.length)], q = 6 + B() * 5 + (blad > 1 ? 3 : 0), s = blad > 1 ? 26 : 12; return `<ellipse cx="${rd(a + (B() - .5) * s)}" cy="${rd(b + (B() - .5) * s)}" rx="${rd(q)}" ry="${rd(q * .74)}" fill="${farge[i % 3]}" transform="rotate(${Math.round(B() * 180)} ${rd(a)} ${rd(b)})"/>`; }).join("");
  return grener.map(([a, b, c, d, w]) => p11(`M${rd(a)} ${rd(b)}L${rd(c)} ${rd(d)}`, "none", "#6f655c", Math.max(1.1, rd(w)))).join("") + (rakler ? topp.filter((t, i) => t[2] > 2 && i % 5 === 0).map(([a, b]) => p11(`M${rd(a)} ${rd(b)}q2 6 0 13`, "none", "#a5793a", 3.4)).join("") : "") + (snoo ? topp.filter((t, i) => t[2] > 1 && i % 4 === 0).map(([a, b]) => `<ellipse cx="${rd(a)}" cy="${rd(b - 2)}" rx="7" ry="3" fill="#fff"/>`).join("") : "") + bl; };
const plate11 = (x, y, tekst, v) => `<g transform="rotate(${v} ${x} ${y})">` + p11(`M${x - 92} ${y - 22}V${y - 2}M${x + 92} ${y - 22}V${y - 2}`, "none", "#5a5148", 2.4) + r11(x - 112, y - 4, 224, 34, "#c9a573", 2, `stroke="#8a6636" stroke-width="1.6"`) + t11(x, y + 20, tekst, { s: 22, f: "#2c2118", v: 700 }) + `</g>`;
const skilt11 = (nr, { b = 640, h = 322, dato = true } = {}) => { const [dag, s, blad, snoo = 0, rakler = 0] = SKILT11[nr], g = h - 34, vinter = snoo > 0, X = 216, Y = nr > 7 ? 20 : 44, vs = nr > 6 ? 4 : 13, himmel = { 1: "#cfe0e6", 2: "#d8dfda", 3: "#d9d3c8", 4: "#8e9bab", 5: "#42526d", 6: "#5b6f90", 7: "#c7cfe0", 8: "#d7e2ea", 9: "#dbe6e8", 10: "#d5e6e6", 11: "#dcebe4" }[nr];
  const mork = nr === 5 || nr === 6, bakke = vinter ? "#f3f6f8" : nr === 4 || nr === 9 ? "#a39a7c" : nr === 3 ? "#ab9a5f" : nr === 10 ? "#a3aa73" : "#8fa86b", fjell = mork ? "#33415a" : nr === 4 ? "#6d7c8b" : "#8ea3ad", snofjell = vinter || nr === 4 || nr >= 9 && nr < 11;
  const felt = y => r11(X - 128, y, 256, 34, nr > 4 && nr < 9 ? "#b9bdc0" : "#ffffff", 1);
  const tape = (y, t, halv) => `<g transform="rotate(${halv ? -3 : 1.2} ${X} ${y})">` + (halv ? p11(`M${X - 104} ${y + 4}h92l-8 8 10 9-9 8h-85z`, "#d9c98d") + t11(X - 96, y + 24, t.slice(0, 5), { s: 21, a: "start", f: "#2c2118", v: 600 }) : r11(X - 108, y + 4, 216, 26, "#d9c98d") + t11(X, y + 24, t, { s: 21, f: "#2c2118", v: 600 })) + `</g>`;
  return ark11(b, h, `<clipPath id="sk11-${nr}"><rect width="${b}" height="${h}" rx="4"/></clipPath><g clip-path="url(#sk11-${nr})">` + r11(0, 0, b, h, himmel) + p11(`M0 ${g - 62}L70 ${g - 128}L128 ${g - 84}L214 ${g - 150}L300 ${g - 88}L372 ${g - 122}L462 ${g - 72}L540 ${g - 112}L${b} ${g - 66}V${g}H0z`, fjell) + (snofjell ? p11(`M48 ${g - 107}L70 ${g - 128}L88 ${g - 115}L76 ${g - 112}L68 ${g - 105}zM186 ${g - 131}L214 ${g - 150}L240 ${g - 132}L224 ${g - 128}L212 ${g - 120}L202 ${g - 129}zM350 ${g - 112}L372 ${g - 122}L394 ${g - 111}L374 ${g - 106}z`, mork ? "#8c9bb5" : "#f4f7f8") : "") + r11(0, g - 46, b, 30, mork ? "#26334c" : nr === 4 ? "#5c6b7a" : "#7f9fb0") + p11(`M0 ${g - 22}Q160 ${g - 34} 320 ${g - 24}T${b} ${g - 26}V${h}H0z`, bakke) +
    r11(X - 112, Y + 100, 9, g - Y - 96, "#7d8387") + r11(X + 103, Y + 100, 9, g - Y - 96, "#7d8387") + r11(X - 146, Y, 292, 148, "#eceeed", 7, `stroke="#2a2d30" stroke-width="3"`) + t11(X, Y + 44, "Brødvika", { s: 38, f: "#1f2224", v: 700 }) + felt(Y + 60) + felt(Y + 102) +
    (s === "?" ? t11(X + 96, Y + 88, "?", { s: 30, f: "#7b7f86", v: 500 }) : "") + (s === "to" ? tape(Y + 60, "Leaibeluokta") + tape(Y + 102, "Leipälahti") : "") + (s === "revet" ? tape(Y + 60, "Leaibeluokta", 1) + tape(Y + 102, "Leipälahti") : "") + (s === "en" || s === "begge" ? plate11(X, Y + 170, "Leaibeluokta", nr === 9 ? 4 : 0) : "") + (s === "begge" ? plate11(X, Y + 214, "Leipälahti", nr === 9 ? 4 : 0) : "") +
    (snoo ? `<ellipse cx="${X}" cy="${Y}" rx="146" ry="${5 + snoo * 5}" fill="#fff"/>` + p11(`M0 ${g - 8 - snoo * vs}Q180 ${g - 16 - snoo * vs * 1.5} 330 ${g - 10 - snoo * vs}T${b} ${g - 14 - snoo * 16}V${h}H0z`, "#fbfcfd") : "") + busk11(nr === 11 ? 400 : nr === 10 ? 452 : 474, g + 6 - (snoo ? snoo * 9 : 0), blad, snoo, rakler, nr === 11 ? 1.5 : nr === 10 ? 1.2 : 1) + (nr === 11 ? `<g transform="translate(-206 14)">${busk11(436, g + 4, 1.9, 0, 0, 1.42)}</g><g transform="translate(-150 34)">${busk11(436, g + 4, 1.9, 0, 0, .86)}</g>` : "") +
    (snoo ? p11(`M0 ${g + 4}Q200 ${g - 14} 400 ${g + 2}T${b} ${g - 4}V${h}H0z`, "#e9eef2") : "") + `</g>` + (dato ? r11(b - 222, 12, 210, 32, "rgba(255,255,255,.86)", 3) + t11(b - 117, 34, dag, { s: 19, f: "#1f2224", v: 700 }) : ""),
    `Skiltet ved innkjøringen til Brødvika, ${dag.toLowerCase()}. Ved siden av står det en busk.`, 600); };
const LOGG11 = [
  ["August", "«Ett sted, ett navn» av Odd Brødvik", "Trykt"], ["August", "Ni innsendere fikk standardsvar", "Svart"],
  ["September", "Talen til Henry Mikkola, med dekkende overskrift", "Trykt"], ["September", "To påstander fra folkemøtet er kontrollert", "Rettet"],
  ["Oktober", "Det skarpe innlegget mot redaksjonen", "Trykt"], ["Oktober", "Innlegget med hets. Avsenderen fikk vite hvorfor", "Svart"],
  ["November", "Kommaet som gjaldt halve bygda", "Rettet"], ["Desember", "Leserbrevet om nynorsk", "Svart"],
  ["Januar", "Spørsmålet på førstesiden fra august", "Rettet"], ["Januar", "Innlegget fra en som ikke fantes", "Svart"],
  ["Februar", "Et svar som ble sendt i august", "Svart"], ["Mars", "Fagartikkelen til Ailin", "Trykt"], ["Mars", "Funnet til Emre i kommentarfeltet", "Trykt"],
  ["April", "En novelle uten etternavn", "Trykt"], ["Mai", "Regelen om hvilke språk vi trykker", "Rettet"],
  ["Juni", "Brevet fra Inger Mikalsen, kommet i august", "Trykt"], ["Juni", "Hva de tre navnene betyr", "Rettet"], ["Juni", "Et brev ingen andre på kontoret kunne lese", "Spurt"]];
const LFARGE11 = { Trykt: GRO11, Rettet: ROD11, Svart: BLA11, Spurt: LIL11 };
const logg11 = m => { const M = [...new Set(LOGG11.map(l => l[0]))].slice(0, m), L = LOGG11.filter(l => M.includes(l[0])); return boks11(`<b style="display:block;margin-bottom:.5em">Hva redaksjonen har gjort så langt</b>` + L.map(([a, b, c], i) => `<div style="display:flex;gap:10px;align-items:baseline;border-top:1px solid ${KANT11};padding:.28em 0"><span style="flex:0 0 5.4em;font-size:.84em;color:${GRA11}">${i && L[i - 1][0] === a ? "" : a}</span><span style="flex:1;min-width:0">${escT(b).replace("kommentarfeltet", "kommentar&shy;feltet")}</span><b style="flex:0 0 3.9em;font-size:.84em;text-align:right;color:${LFARGE11[c]}">${c}</b></div>`).join(""), { b: 560, bg: "#fffefa", ekstra: "font-size:.9em;width:100%;min-width:0;box-sizing:border-box;" }); };
const stempel11 = (t, f = LFARGE11[t]) => `<span style="display:inline-block;border:2px solid ${f};color:${f};border-radius:4px;padding:0 .5em;font-weight:700;font-size:.86em;transform:rotate(-2deg)">${t}</span>`;
// Situasjonen rundt en ytring: ytringen i midten, delene rundt
const situasjon11 = (midt, D) => ark11(640, 330, r11(8, 8, 624, 314, "color-mix(in srgb," + OKER11 + " 9%,var(--kort))", 16, `stroke="${OKER11}" stroke-width="2" stroke-dasharray="7 6"`) + t11(320, 34, "Aptum: passer delene sammen?", { s: 18, f: OKER11, v: 700 }) + r11(210, 132, 220, 74, BLA11, 8) + midt.split("|").map((l, i, a) => t11(320, 175 - (a.length - 1) * 11 + i * 23, l, { s: 18, f: "#fff", v: 700 })).join("") +
  D.map(([n, v], i) => { const [x, y, a, b, c, d] = [[112, 72, 180, 112, 220, 132], [528, 72, 460, 112, 420, 132], [96, 176, 172, 170, 208, 170], [544, 176, 468, 170, 432, 170], [320, 278, 320, 240, 320, 208]][i]; return p11(`M${a} ${b}L${c} ${d}`, "none", GRA11, 2) + t11(x, y, n, { s: 18, v: 700, f: BLA11 }) + v.split("|").map((l, j) => t11(x, y + 21 + j * 20, l, { s: 17, v: 500 })).join(""); }).join(""), `Den retoriske situasjonen. I midten: ${midt.replace("|", " ")}. ${D.map(d => d[0] + ": " + d[1].replace(/\|/g, " ")).join(". ")}.`, 600);
const trakt11 = L => ark11(640, L.length * 76 + 6, L.map(([n, t], i) => { const b = 620 - i * 74, x = (640 - b) / 2, y = 4 + i * 76, c = [GRA11, BLA11, OKER11, GRO11][i]; return r11(x, y, b, 62, c, 8) + t11(320, y + 24, n, { s: 17, f: "#fff", v: 500 }) + t11(320, y + 47, t, { s: 19, f: "#fff", v: 700 }); }).join(""), `En trakt. ${L.map(l => l[0] + ": " + l[1]).join(". ")}.`, 560);
/* ---------- */
const v11 = { under11, kjede11, ARK11, SV11, BRUN11, BRUNM11, GULV11, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, SANS11, SERIF11, nn, sv, da, p11, r11, c11, t11, ark11, boks11, avsn11, brev11, ring11, merk11, setn11, avis11, chat11, manus11, ordtall11, setninger11, rytme11, busk11, skilt11, logg11, stempel11, situasjon11, trakt11 };

/* ---------- Tekstene i kapittel 1 ---------- */
const ETTNAVN = `Torsdag fikk Brødvika nytt skilt. Det er jeg glad for. Det gamle ble påkjørt av brøytebilen i 2011 og har stått på skakke siden.

Men under navnet vårt er det to tomme linjer. De ser ut som et skjema noen har glemt å fylle ut.

Et skilt har én jobb. Det skal si til en som aldri har vært her før, at nå er du framme. Ambulansen bruker 23 minutter hit fra Straumneset. Den som sitter ved rattet, skal ikke måtte lese tre linjer for å finne den rette.

Jeg har ikke noe imot at folk bruker navnene de har arvet. Moren min sa Leipälahti når hun snakket med søsteren sin, og de fant alltid hjem. De trengte ikke noe skilt til det.

Bygdelaget har hatt et brød i merket sitt siden 1974. Alle vet hva stedet heter. Fyll linjene med noe nyttig, for eksempel at det er 40-sone.`;
const MELDING = `**Nytt stedsnavnskilt på kommunal vei**

I forbindelse med oppgradering av kommunal vei er det montert nytt skilt ved innkjøringen til Brødvika. [1]

Skiltet er forberedt for inntil tre navn. Navnesak for nordsamisk og kvensk parallellnavn er under behandling. [2] Inntil saken er avgjort, er to felt holdt åpne.

Det understrekes at kommunen er positiv til språklig mangfold. [3] Innbyggerne bes om forståelse for at dette kan ta noe tid. [4]`;
const KVITELINJER = nn(`Eg har sett på skiltet i Brødvika. Det er godt skrudd fast.

Øvst står namnet. Under namnet står det ingenting, og så står det ingenting ein gong til. Det er sjeldan ein kommune er så ærleg. Som regel dekkjer dei til det dei ikkje veit, med eit avsnitt eller to. Her har dei late det stå ope og måla det kvitt.

No ringjer folk til meg og spør kva eg meiner. Eg meiner at to tomme linjer er dei mest leste linjene i kommunen. Ingen har nokon gong ringt meg om den øvste.

Eg har ein kjenning som set tomme blomsterpotter på trappa kvar vår. Ho seier at det er for å minne seg sjølv på at ho skal så. Det har stått potter der i elleve år. Ein dag spurde eg om det ikkje var betre å ta dei inn.

«Nei», sa ho. «Då gløymer eg det jo.»`);
const kapittel1 = { navn: "Spørsmålet", f: skilt11(1), laer: ["å beskrive situasjonen rundt en tekst, og bruke den i analysen", "å lese sakprosa kritisk, også det som ikke står der", "å lage en problemstilling som kan besvares", "å se hva et spørsmål tar for gitt"],
  inn: [`Skiltet kom opp på en torsdag. To menn fra kommunen skrudde det fast ved innkjøringen til Brødvika, tørket av det med en fille og kjørte tilbake til Straumneset før lunsj.

Det var et pent skilt. Øverst sto det *Brødvika*, med store bokstaver. Under navnet var det to linjer til. De var hvite, og det sto ingenting på dem.

Fredag morgen lå det fire innlegg i innboksen til Oterstraum Avis. Mandag var det nitten.

Den mandagen begynte Selam Habte i jobben. Hun var 19 år, ferdig med videregående og hadde søkt på et vikariat i arkivet. Arkivet var lagt ned i mellomtida, men stillingen sto fortsatt i budsjettet. Dessuten hadde debattredaktøren falt på en rullestein og brukket høyre håndledd, og noen måtte skrive for henne.

«Du skal vere handa mi», sa Magnhild Øvrebø. «Til gipsen er av.»

Gipsen kom av i oktober. Ingen sa noe mer om det, og Selam ble sittende til juni.

På pulten sto det tre papirskuffer av den gamle sorten. Noen hadde skrevet på dem med tusj: *Trykkast. Rettast. Svarast.*

«Alt som kjem inn, skal i ei av dei», sa Magnhild. «Det finst inga fjerde.»`,
    { tab: [["Hvem", "Rolle", "Bør vites"], ["Selam Habte", "vikar, 19", "Skriver bokmål. Snakker tigrinja hjemme. Tolket for foreldrene sine fra hun var ni."], ["Magnhild Øvrebø", "debatt\u00adredaktør, 58", "Fra Vestlandet. Skriver nynorsk. Har styrt side 14 i 26 år."], ["Roald Nymo", "ansvarlig redaktør", "Har svar på det meste. Noen av dem stemmer."], ["Odd Brødvik", "leder i bygdelaget, 67", "Vil ha ett navn på skiltet."], ["Henry Mikkola", "pensjonert elektriker, 71", "Vil ha tre. Har ventet lenge."], ["Elle Marit Nilsen", "lærer, 34", "Er ikke sikker på hva hun vil."]] },
    `Brødvika har 212 innbyggere og tre navn. *Brødvika* er det norske. På nordsamisk heter stedet *Leaibeluokta*, og på kvensk heter det *Leipälahti*. I mer enn hundre år har folk her brukt alle tre, ofte ved det samme kjøkkenbordet. Kommunen hadde bare ikke skrevet dem på noe skilt.

Side 14 i avisa heter «Ordet fritt». Der kan hvem som helst få trykt en mening, så lenge den er saklig og ikke for lang. Fredag 22. august sto dette spørsmålet på førstesiden, og Selam hadde skrevet det selv:

> **Ja eller nei til tre navn? Si din mening på side 14.**

Hun var ganske stolt av det.`,
    `### Du skriver med

Du skal følge debattsiden i ti måneder. Du leser det som kommer inn, og er med på å bestemme hva som skal i hvilken skuff. Hvert kapittel slutter med en avgjørelse, og redaksjonens svar er ikke alltid det beste.

Samtidig skriver du selv. Velg en sak fra ditt eget sted: noe folk er uenige om, eller burde vært det. Det kan være en busstid, et navn, en skolegård eller en regel. Skriv én kort tekst til den hver måned, og legg alle i den samme mappa. I juni velger du en av dem og gjør den ferdig.

Tegningen øverst i hvert kapittel viser skiltet den dagen kapitlet begynner. Den blir ikke forklart.`],
  del: [
    { navn: "Noen sier noe til noen", ferd: ["l11-retorisk-situasjon"], km: "KM14226", inn: [
      `Det første innlegget Selam leste, var kort og skrevet uten en eneste skrivefeil.`,
      { les: "Ett sted, ett navn", av: "Odd Brødvik, leder i Brødvika bygdelag", tekst: ETTNAVN },
      `«Kva seier du?» spurte Magnhild.

«At han tar feil», sa Selam.

«Det spurde eg ikkje om. Kva *gjer* han?»

Det er en god arbeidsfordeling. Før du mener noe om en tekst, må du finne ut hva slags handling den er. Noen sier noe til noen, av en grunn, på et bestemt tidspunkt. Alt dette til sammen kalles **den retoriske situasjonen**. Du møtte begrepet på ungdomsskolen. På videregående skal du bruke det til mer enn å fylle ut et skjema.`,
      { f: situasjon11("Ett sted, ett navn|(innlegg)", [["Avsender", "leder i bygdelaget,|67, fra Brødvika"], ["Mottaker", "leserne, og politikerne|som skal bestemme"], ["Formål", "å få bort|de to linjene"], ["Medium", "leserinnlegg|i lokalavisa"], ["Kairos", "dagen etter at skiltet kom opp"]]), t: "Fem deler, og en ramme rundt. Delene påvirker hverandre: Bytter du ut én av dem, må ofte teksten endres." },
      `### Mottakeren er sjelden bare én

Hvem skriver Odd til? Han sier «du er framme» og «alle vet hva stedet heter», og det er bygda han snakker til. Men bygda skal ikke bestemme noe. Det skal kommunen. Et leserinnlegg har nesten alltid to mottakere: de det er rettet mot, og de som ser på. Politikerne leser også side 14, og de legger merke til hvor mange andre som gjør det.

Slike ting er verdt å si i en analyse, for de forklarer valg. Når Odd skriver om ambulansen, er det neppe for å lære innbyggerne noe om skilt. Han gir politikerne en grunn de kan gjenta i et møte.

### Kairos: to hvite linjer

**Kairos** er det rette øyeblikket for å si noe. Henry Mikkola ringte til redaksjonen klokka ti på åtte den mandagen, før Selam hadde funnet ut hvordan man tok telefonen.

«Jeg har skrevet til dere om det kvenske navnet siden 1987», sa han. «Det har aldri passet. Det var alltid valgkamp, eller fiskekrise, eller sommer. Men nå har kommunen satt opp to tomme linjer. Nå må de fylle dem med noe.»

Argumentene hans var de samme som før. Det var øyeblikket som var nytt. Før måtte Henry overbevise folk om at det fantes et spørsmål. Nå sto spørsmålet på to stolper ved kommunal vei, og det var de andre som måtte forklare seg.`,
      { visste: "I gresk mytologi var Kairos også en gud. Han ble framstilt med en lang lokk i pannen og skallet bakhode. Du kunne gripe ham idet han kom mot deg, men når han først hadde løpt forbi, var det ingenting å holde i." },
      `### Aptum: når delene passer

**Aptum** er at innhold, språk og tone passer til situasjonen. Det samme budskapet må se ulikt ut på en telefon, i en avis og i et kommunestyre. Her er tre versjoner av nyheten om skiltet, alle fra ordfører Siv Pettersen:`,
      { tab: [["Hvor", "Hva hun skrev", "Hvorfor det passer"], ["SMS til Odd", "Skiltet er oppe. Ta det med ro med de to linjene, så snakkes vi.", "De kjenner hverandre. Hun vet hva han kommer til å si."], ["Innlegg på nettet", "Endelig nytt skilt i Brødvika! Og ja, vi vet at det mangler noe.", "Lett tone, og hun tar kritikken før den kommer."], ["Svar til Statsforvalteren", "Navnesaken er ikke avsluttet. Kommunen ventet derfor med å sette inn parallellnavnene.", "Presist, og bare det mottakeren trenger."]] },
      `Prøv å bytte om på dem. Send den tredje til Odd, og han tror hun er sint. Send den første til Statsforvalteren, og hun får et brev tilbake. Ingen av tekstene er dårlige. De ville bare vært dårlige på feil sted.

Aptum er ikke det samme som å være høflig. Det kan være helt på sin plass å være skarp i et debattinnlegg, og helt feil å være det i en minnetale. Spør alltid: Hva venter denne mottakeren seg her, og hva skjer hvis avsenderen gjør noe annet? Noen ganger er bruddet meningen. En konfirmant som åpner talen sin med «Til orientering», får latter fordi alle vet at det er feil.

### Fra skjema til analyse

Mange elever fyller ut de fem delene, setter punktum og går videre til neste oppgave. Da er skjemaet ferdig, men analysen har ikke begynt. Les disse to:`,
      { rad: [{ f: boks11(avsn11(`Avsenderen er Odd Brødvik. Mottakeren er leserne. Formålet er å si at han vil ha ett navn. Mediet er leserinnlegg. Kairos er at skiltet nettopp har kommet.`), { b: 330 }), t: "Alt er riktig. Leseren har fått en liste." }, { f: boks11(avsn11(`Odd Brødvik skriver som leder i bygdelaget, og det gir ham rett til å snakke på vegne av flere. Innlegget kommer dagen etter at skiltet ble satt opp, mens linjene ennå er tomme. Da er det lettere å be om at de skal forbli det enn å be noen ta bort et navn som alt står der.`), { b: 330 }), t: "De samme opplysningene, men nå forklarer de noe." }], t: "Situasjonen er ikke målet. Den er det du forklarer teksten med." },
      `I den andre teksten er *fordi* underforstått hele veien. Avsenderens rolle **gir** ham noe, og tidspunktet **gjør** noe lettere. Når du skriver om en retorisk situasjon, bør hver del du nevner, gjøre en jobb. Finner du ikke jobben, kan du la delen ligge.`,
      { regel: "Hvem snakker til hvem, hva vil de oppnå, hvor sies det, og hvorfor akkurat nå? Bruk svarene til å forklare valgene i teksten. En del som ikke forklarer noe, trenger du ikke nevne.", navn: "Når du begynner en analyse" },
      `### Når situasjonen endrer seg

En tekst kan flytte seg uten at et ord blir byttet ut. Innlegget til Odd ble klippet ut og hengt opp på butikken i Brødvika samme ettermiddag. Der leste folk det mens de sto i kø ved siden av noen de var uenige med. På fredag var det en mening i avisa. På lørdag var det en grunn til å se en annen vei.

Slik er det med innlegg som blir delt på nettet også. Avsenderen tenkte på 200 lesere, og så kommer det 20 000 som ikke kjenner stedet, ikke vet hva som sto i avisa uka før, og ikke hører tonen. Teksten er den samme, men ingen av delene rundt den er det. Det er verdt å huske når du leser en skjermdump, og enda mer når du skal til å skrive noe som kan bli en.`,
      { gjor: "Finn tre ytringer du har møtt siden i går: en melding, et skilt og en reklame, for eksempel. Skriv én setning om hver som forklarer *hvorfor den er laget akkurat slik*, ut fra hvem som snakker til hvem, og når. Bruk ordet «fordi» i alle tre.", navn: "Prøv selv" }
    ], oppg: [
      { grad: 3, sp: "Odd skriver at moren sa *Leipälahti*. Hvorfor tar han med det, når han vil ha bort det kvenske navnet? Bruk situasjonen i svaret.", svar: "Han vet at noen av leserne bruker navnet, og at de kan tro at han ser ned på det. Ved å fortelle at navnet finnes i hans egen familie viser han at han ikke er imot folkene, bare imot skiltet. Det gjør det vanskeligere å avvise ham som en som ikke forstår saken." },
      { grad: 4, sp: "Henry har skrevet om det samme siden 1987. Skriv åpningen på det innlegget han burde sende *nå* (to–tre setninger). Bruk kairos.", svar: "For eksempel: «Kommunen har satt opp et skilt med to tomme linjer. Jeg har noe å fylle i den ene. Navnet er Leipälahti, og det har vært i bruk her lenger enn veien har.» Åpningen er god hvis den griper tak i det som er nytt, altså de to linjene, og ikke begynner med hvor lenge Henry har ventet." },
      { grad: 5, sp: "Velg en av de tre meldingene fra ordføreren og flytt den til en annen mottaker. Skriv den om så den passer, og forklar med *aptum* hva du måtte endre.", svar: "For eksempel SMS-en til Odd gjort om til svar på et spørsmål i kommunestyret: «Skiltet i Brødvika er satt opp. To felt står åpne fordi navnesaken ikke er avsluttet. Jeg vil be om at vi venter med å diskutere navnene til høringen er ferdig.» Tonen er blitt formell, den personlige oppfordringen er blitt en saksopplysning, og «vi snakkes» er borte. Budskapet, at det er for tidlig å krangle, er det samme." }
    ], antall: [1, 1, 1, 1, 1] },

    { navn: "Det som ikke står der", ferd: ["l11-sakprosa"], km: "KM14226 KM14227", inn: [
      `**Sakprosa** er tekster som handler om virkeligheten: nyheter, innlegg, lover, annonser, bruksanvisninger og brev. De har én ting til felles. Forfatteren påstår at dette er sant, eller at det bør bli det. Derfor kan en sakprosatekst lyve, og det kan ikke en novelle.

På debattsiden er det nyttig å vite hvilken sjanger noe er, for sjangeren sier hvor mye av teksten som er fakta, og hvem som står bak.`,
      { tab: [["Sjanger", "Hvem mener?", "Kjennes på"], ["Leder", "avisa", "Usignert. Sier ofte «vi» eller «denne avisa»."], ["Kommentar", "én journalist", "Navn og bilde. Tolker en nyhet."], ["Kronikk", "en utenfra, ofte fagperson", "Lengre, mer forklarende."], ["Leserinnlegg", "hvem som helst", "Kort, én sak, tydelig mening."], ["Petit", "en skribent", "Kort og lett. Tar gjerne en omvei."], ["Annonse", "den som betaler", "Skal være merket når den ligner en artikkel."]], t: "Seks avissjangrer der noen mener noe. Nyhetsartikkelen er ikke med, for der skal journalisten holde sin egen mening utenfor." },
      `### Tre spørsmål til en stiv tekst

Kommunen sendte en melding til avisa samme dag som skiltet kom opp. Magnhild ga Selam en rød penn og sa at hun skulle sette et tall hver gang teksten lot være å si noe.`,
      { f: merk11(MELDING, ["Hvem har gjort det? Setningen har ingen person i seg.", "Siden når? Hvem ba om det? Og hvem skal avgjøre?", "Ingen har spurt om akkurat dette. Hvorfor må det «understrekes»?", "Hvor lenge er «noe tid»? En uke og ni år går begge an."], { tittel: "Fra Oterstraum kommune" }), t: "Fire steder der teksten holder noe tilbake." },
      `Ingenting i meldingen er usant. Likevel sitter leseren igjen uten det viktigste. Når du leser sakprosa kritisk, holder det derfor ikke å spørre om det som står der, er riktig. Du må spørre om tre ting:

1. **Hva vil teksten?** Den vil at folk skal slutte å ringe.
2. **Hva bygger den på?** På at en sak «er under behandling». Det oppgis ingen dato, ikke noe saksnummer og ikke noe navn på den som svarer.
3. **Hva mangler?** Hvem som tok opp navnesaken, når den begynte, og når den er ferdig.

Det tredje spørsmålet er vanskeligst, for du kan ikke peke på noe som ikke er der. Et knep er å tenke på hva *du* ville spurt om hvis du satt overfor avsenderen. Et annet er å se etter passiv. I «det er montert nytt skilt» har setningen mistet den som handler. Som regel er det uskyldig. Noen ganger er det hele poenget.`,
      { regel: "Spør hva teksten vil med deg, hva den bygger påstandene sine på, og hva en kritisk leser ville spurt om, men ikke får svar på.", navn: "Tre spørsmål til sakprosa" },
      `### Påstander med tynne bein

Mandag kom det også en annonse, fra et byggefirma som solgte hyttetomter ved fjorden. Nederst sto det: «Ni av ti i Brødvika sier ja til flere tomter.¹» Den lille ettallen viste til en linje så smått trykt at Selam måtte ta bilde av den og forstørre. «Ti spurt.»

Ni av ti var altså ni personer. Tallet var ikke usant, men belegget var så tynt at det ikke bar noe. Når du ser et tall, spør **hvem som er spurt, hvor mange, og hvem som spurte**. Mangler svaret, er det i seg selv en opplysning.

### Å møte motargumentet først

En god skribent vet hva du kommer til å innvende. Odd skrev: «Jeg har ikke noe imot at folk bruker navnene de har arvet.» Han har hørt innvendingen før den er sagt, og han svarer på den i forbifarten. Slikt styrker tilliten. Men følg med på om svaret virkelig *er* et svar. Odd svarer på «du er imot de andre navnene». Han svarer ikke på «hvorfor skal bare det norske navnet stå der?».

### Når teksten smiler

Den fredagen skrev Magnhild petiten på side 14. Selam holdt pennen.`,
      { les: "To kvite linjer", av: "Magnhild Øvrebø", tekst: KVITELINJER },
      `En petit argumenterer ofte uten å si det. Magnhild skriver ikke at kommunen bør bestemme seg, og heller ikke hva den bør bestemme. Hun forteller om en kjenning med blomsterpotter. Men leseren har akkurat lest om to tomme linjer, og overfører potta til skiltet helt på egen hånd. Tomme linjer minner om noe som ikke er gjort. Tar du dem bort, blir ikke saken løst. Den blir glemt.

Det er en annen måte å overbevise på enn den Odd bruker. Han gir deg en slutning og ber deg være enig. Hun gir deg to bilder og lar deg trekke slutningen selv. Det sitter ofte bedre, men det har en pris: Noen lesere trekker en annen slutning, og noen trekker ingen. Dagen etter ringte en mann og spurte hvor han kunne få kjøpt slike potter.`,
      { tenk: "Hva er egentlig påstanden i «To kvite linjer»? Formuler den i én setning, og finn det stedet i teksten som støtter den best.", svar: "For eksempel: «De tomme linjene bør stå til kommunen har bestemt seg, for de minner oss på at saken ikke er ferdig.» Best støtte er replikken til slutt: «Då gløymer eg det jo.» Men petiten sier det aldri rett ut, så andre formuleringer kan være like gode." },
      { snakk: "Odd og Magnhild er på en måte uenige om de to linjene, men de skriver helt forskjellig. Hvem av dem ville overbevist deg hvis du ikke visste noe om saken? Hvem ville overbevist deg hvis du alt hadde bestemt deg for det motsatte?" }
    ], oppg: [
      { grad: 2, sp: "Skriv om setningen «Innbyggerne bes om forståelse for at dette kan ta noe tid» slik at det går fram hvem som ber, og hvor lang tid det er snakk om. Du må finne på opplysningene.", svar: "For eksempel: «Vi i kommunen ber dere ha tålmodighet. Vi regner med at saken er ferdig før sommeren.» Nå er det et «vi» som ber, og en frist noen kan holde dem til. Det er antakelig derfor fristen ikke sto der." },
      { grad: 4, sp: "Les annonsen: «Fjordgløtt. Bygd av folk herfra, for folk herfra. Åtte av ti tomter er alt reservert.» Skriv ned to spørsmål en kritisk leser bør stille, og hvorfor de er viktige.", svar: "For eksempel: «Hva betyr reservert? Er noe betalt, eller har noen bare sagt at de er interessert?» og «Hvem er *folk herfra*, og gjelder det de som selger, de som bygger, eller begge?». Det første avgjør om tallet er et argument for å skynde seg. Det andre avgjør om setningen sier noe som helst, eller bare skal vekke en god følelse." },
      { grad: 5, sp: "Skriv en petit på 120–150 ord om en liten ting på ditt eget sted. Du skal mene noe, men du får ikke lov til å si hva.", svar: "Vurder den slik: Er det *én* liten ting teksten handler om? Finnes det et bilde eller en scene som gjør at leseren trekker slutningen selv? Be noen andre lese den og si hva de tror du mener. Treffer de omtrent, virker petiten. Sier de noe helt annet, mangler det et hint, ofte i den siste setningen." }
    ], antall: [0, 1, 0, 1, 0] },

    { navn: "Et spørsmål det går an å svare på", ferd: ["s11-problemstilling"], km: "KM14234", inn: [
      `Onsdag sto det to elever fra Oterstraum videregående i døra. De het Ailin og Emre og gikk på VG1. Norsklæreren hadde sagt at de skulle skrive en fagartikkel i løpet av året, og at temaet kunne være hva som helst.

«Vi har valgt stedsnavn», sa Emre.

«Hva med dem?» sa Selam.

Det ble stille.

«Det er det vi lurte på om dere visste», sa Ailin.

En **fagartikkel** er en sakprosatekst som undersøker ett spørsmål, bruker kilder og viser leseren hvordan den kommer fram til svaret. Du kommer til å skrive minst én i år, og den er hovedsjangeren på VG1. Fagartikkelen til Ailin og den til Emre leser du begge i mars. Men alt i en slik tekst henger på spørsmålet, og det kalles **problemstillingen**. Er den dårlig, hjelper det ikke at resten er godt skrevet.

### Fra tema til spørsmål

Et tema er et område, og et område kan du ikke svare på. «Stedsnavn» kunne fylt en bokhylle. Veien til et spørsmål går gjennom en trakt:`,
      { f: trakt11([["Tema", "Stedsnavn"], ["Avgrensning", "Flerspråklige skilt i Nord-Norge"], ["Problemstilling", "Hvorfor blir det strid om skilt?"], ["Underspørsmål", "Hva sier motstanderne?"]]), t: "Trakten til Ailin, slik den så ut den dagen. Den ble endret to ganger senere." },
      `Hvert steg gjør området mindre. Det føles som om du mister noe, men det er motsatt. Et stort spørsmål gir plass til én setning om hver ting. Et lite spørsmål gir plass til eksempler, forbehold og en hel avsnittslang tanke.

Her er en grei måte å avgrense på. Velg minst to:

- **sted:** ikke Norge, men én kommune eller én skole
- **tid:** ikke «gjennom historien», men fra 1990 til i dag
- **gruppe:** ikke folk, men elever på VG1 eller ansatte på et sykehjem
- **materiale:** ikke reklame, men fem annonser fra samme kjede

### Fire feller

Selam skrev ned det første forslaget til hver av dem, og tre til som hun fant på selv.`,
      { tab: [["Forslag", "Hva er galt?", "Kan bli til"], ["Hvilken betydning har stedsnavn?", "For vid. Betydning for hvem?", "Hva kan navnene på gårdene i én bygd fortelle om hvem som har bodd der?"], ["Når kom stadnamnlova?", "Kan slås opp. Svaret er ett årstall.", "Hva endret seg på skiltene etter at stadnamnlova kom?"], ["Hvorfor er flerspråklige skilt så forvirrende?", "Ledende. Svaret ligger i spørsmålet.", "Hvordan påvirker flere navn på samme skilt lesbarheten?"], ["Bør vi ha tre navn på skiltet?", "Ber om en mening. Det passer i et innlegg.", "Hvilke argumenter brukes i striden om skiltet, og hva bygger de på?"]], t: "Til venstre: spørsmål som ikke fører noe sted. Til høyre: de samme spørsmålene etter ti minutters arbeid." },
      `Den fjerde fella er den vanligste på VG1. Et spørsmål som begynner med *bør*, kan fint drøftes i en fagartikkel, men da må svaret bygge på noe mer enn hva du liker. Ofte er det lettere å spørre *hvorfor*, *hvordan*, *hvilken rolle* eller *i hvilken grad*. Spørsmål som kan besvares med ja eller nei, stopper fort. Setter du «i hvilken grad» foran, må du veie.`,
      { eks: "Emre har skrevet: «Hvordan ødelegger krangling på nettet lokalsamfunnet?» Gjør det til en problemstilling som egner seg.", los: ["*Hva tar spørsmålet for gitt?* At det krangles, at det skjer på nettet, og at det ødelegger noe. Tre påstander i forkledning.", "Snu påstandene til noe som kan undersøkes: Hvordan snakker folk egentlig til hverandre om saken?", "Avgrens til noe Emre kan få tak i: kommentarfeltet til Oterstraum Avis de tre første ukene etter at skiltet kom opp.", "*Resultat:* «Hvordan argumenterer deltakerne i kommentarfeltet til Oterstraum Avis om skiltet i Brødvika?» Kanskje viser det seg at noe blir ødelagt. Da er det et funn, og ikke noe han bestemte på forhånd."] },
      `### Underspørsmålene er planen

En problemstilling er for stor til å svares på i ett jafs. Del den i to til fire **underspørsmål**. Hvert av dem kan bli ett eller to avsnitt, og da har du nesten disposisjonen ferdig før du har skrevet en linje.

Problemstillingen til Ailin var: *Hvorfor blir det strid når stedsnavn på samisk og kvensk kommer på skilt?* Den fikk disse tre:

1. Hva sier loven om slike navn, og hva er det egentlig kommunen kan bestemme?
2. Hvilke grunner oppgir de som er imot, og de som er for?
3. Hva handler uenigheten om, når begge parter er enige om hva stedet heter?

Test hvert underspørsmål slik: Hvis jeg svarer på dette, vet jeg da mer om hovedspørsmålet? «Hvor mange skilt finnes det i Norge?» kan være interessant, men svaret bringer henne ikke nærmere. Da skal det ut.`,
      { regel: "En god problemstilling har ikke svaret i seg, den er liten nok til at du kan si noe skikkelig, og det finnes kilder du får tak i. Kan den besvares med ett oppslag eller med ja eller nei, er den ikke ferdig.", navn: "Tre krav til en problemstilling" },
      `### Hva tar spørsmålet for gitt?

Alle spørsmål hviler på noe. «Når sluttet du å jukse?» hviler på at du har jukset. Slike innebygde påstander kalles **forutsetninger**, og de er lette å overse fordi blikket går rett til spørretegnet. Når du leser en problemstilling, din egen eller en annens, bør du derfor skrive ned hva som må være sant for at spørsmålet skal gi mening. Er forutsetningen feil, blir alle svarene det også, uansett hvor grundige de er.

Det gjelder i fagartikler. Det gjelder også på førstesider.`,
      { gjor: "Lag en trakt for ditt eget tema i mappa: tema, avgrensning, problemstilling og tre underspørsmål. Skriv under hva spørsmålet ditt tar for gitt. Bytt så trakt med en medelev, og prøv å finne én forutsetning den andre ikke har sett.", navn: "Til mappa" }
    ], oppg: [
      { grad: 3, sp: "Gjør temaet «ungdom og nyheter» om til en problemstilling. Avgrens med minst to av disse: sted, tid, gruppe, materiale.", svar: "For eksempel: «Hvor får elevene på VG1 ved skolen vår nyhetene sine fra i løpet av én uke, og hvor mye av det kommer fra redigerte aviser?» Den er avgrenset med gruppe, sted og tid, den er åpen, og du kan undersøke den selv." },
      { grad: 4, sp: "En elev vil skrive om «Hvorfor er unge dårligere til å skrive enn før?». Hva tar spørsmålet for gitt? Lag en problemstilling som ikke gjør det.", svar: "Det tar for gitt at unge *er* dårligere, og at det finnes et «før» de kan sammenlignes med. For eksempel: «Hvordan har kravene til skriftlig norsk på videregående endret seg de siste tretti årene?» eller «Hva mener folk når de sier at unge skriver dårligere enn før, og hva bygger de det på?»" },
      { grad: 5, sp: "Se på spørsmålet på førstesiden: «Ja eller nei til tre navn?» Skriv ned det spørsmålet tar for gitt, og foreslå et bedre spørsmål til leserne. Du vet ikke nok ennå til å si om alt det forutsetter, stemmer. Hva måtte du ha undersøkt?", svar: "Det tar for gitt at det finnes to svar, at tre navn er noe man kan si ja eller nei til, at de tre navnene er klare til bruk, og at det er meninger som skal avgjøre saken. Et bedre spørsmål kan være: «Hva betyr det for deg hva som står på skiltet?» Du måtte ha undersøkt hvem som bestemmer, og om det finnes regler for slike navn." }
    ], antall: [1, 0, 1, 1, 1] },

    { navn: "Test deg selv: tre skuffer", km: "KM14226 KM14227 KM14234", inn: [
      `Fredag var det 41 innlegg, og side 14 har plass til tre. Selam skrev ut alle og la dem utover gulvet. De fleste sa omtrent det samme som et annet. Til slutt lå det fire igjen som hun ikke ble ferdig med.`,
      { tab: [["Hvem", "Hva de skrev", "Lengde"], ["Odd Brødvik", "«Ett sted, ett navn.» Har du alt lest.", `${ordtall11(ETTNAVN)} ord`], ["Henry Mikkola", "Om det kvenske navnet. Seks sider for hånd. Han begynner i 1866.", "1 900 ord"], ["En mor på Straumneset", "«Hvem bryr seg? Fiks taket på skolen først.»", "8 ord"], ["Inger Mikalsen, 84", "Et brev på samisk. Én side, blå penn.", "vet ikke"]] },
      `Det siste brevet kunne ingen i redaksjonen lese. Det begynte med *Bures*, og det visste Selam at var en hilsen. Resten kunne hun bare se på. Bokstavene var jevne og litt skrå, og noen av dem hadde strek gjennom seg. Ett ord kom igjen hele veien nedover. Hun telte: *leaibi* sto der sju ganger.

«Leaibi, det må være brød», sa Nymo, som gikk forbi med en kopp kaffe. «Det heter jo Brødvika.»

Det hørtes rimelig ut. Selam skrev et tegn i margen og la brevet for seg selv.

### Slik løser du en blandet oppgave

Resten av dette kapitlet er blandede oppgaver. De sier ikke hva du skal bruke, og slik er det på en skriveøkt også. Les oppgaven to ganger, og spør: Skal jeg si hva teksten *gjør*, hva den *mangler*, eller hva den *spør om*? De tre spørsmålene svarer til de tre delkapitlene du har lest.

Når du skal vurdere hva som bør trykkes, er det lurt å skille mellom tre ting som lett blandes sammen:

- **Er det viktig?** Hvor mange angår det, og sier det noe nytt?
- **Er det godt?** Er det klart, saklig og til å forstå?
- **Er det rettferdig?** Får ulike syn plass, også de som skrives av folk som ikke er vant til å skrive?

De tre trekker ofte i hver sin retning, og da må du si hvilken som veier tyngst, og hvorfor. Et innlegg kan være viktig og dårlig skrevet, eller godt skrevet og helt unødvendig. En redaktør som bare velger de best skrevne, ender med en side der de samme fem menneskene står hver uke.`,
      { eks: "Hva gjør innlegget «Hvem bryr seg? Fiks taket på skolen først»? Svar på fem–seks linjer.", los: ["*Les to ganger.* Første gang lyder det som et sukk. Andre gang ser du at det er to setninger som gjør hver sin jobb.", "*Finn handlingen.* Den første setningen avviser hele saken. Den andre foreslår en annen.", "*Se etter det som mangler.* Hun sier ikke hva som er galt med taket, eller hvorfor skiltet og taket ikke kan ordnes samtidig.", "*Skriv svaret:* «Innlegget er på åtte ord, men det flytter hele diskusjonen. Først avviser avsenderen saken med et retorisk spørsmål, og så setter hun opp en konkurrent, skoletaket. Slik blir skiltet et spørsmål om penger, og ikke om navn. Hun sier ikke hva som hindrer kommunen i å gjøre begge deler, og der er argumentet svakest. Styrken er at alle leserne vet hvilket tak hun mener.»"] },
      `Legg merke til at svaret ikke er enig eller uenig med moren på Straumneset. Det sier hva innlegget gjør, og hvor det er sterkt og svakt. Meningen din om saken får plass etterpå, hvis oppgaven spør om den.

### Avgjørelsen

Magnhild satt med armen på en pute og hørte på Selam lese høyt. Så bestemte hun.

Odd ble trykt først, for han var først ute, og han hadde skrevet kort. Moren på Straumneset ble trykt under, fordi hun hadde et poeng. Henry fikk beskjed om å korte ned til 300 ord. Han ble så fornærmet at han brukte en måned på det.

Ni andre skulle ha det redaksjonen kalte et standardsvar. Det lå tretten av dem i en mappe på maskinen: for langt, for sent, trykket et annet sted, og så videre. Selam fant det som passet til Inger Mikalsen, og sendte det i posten. Det gikk på et halvt minutt.`,
      { f: brev11(`Hei, og takk for innlegget ditt.

Vi kan dessverre bare trykke innlegg på norsk.

Du er hjertelig velkommen til å skrive til oss igjen.`, { topp: "Oterstraum Avis, debattredaksjonen", hils: "Vennlig hilsen\nSelam Habte", b: 460 }), t: "Standardsvar nummer 7." },
      `Så la hun det samiske brevet i skuffen der det sto *Svarast*, for nå var det jo gjort.`
    ], oppg: [
      { grad: 1, sp: "Hva er kairos for innlegget til Odd? Svar i én setning.", svar: "At skiltet nettopp er satt opp, og at de to linjene ennå er tomme. Nå kan saken ennå påvirkes." },
      { grad: 2, sp: "«Hvem bryr seg? Fiks taket på skolen først.» Hvilken påstand ligger bak det første spørsmålet? Er det egentlig et spørsmål?", svar: "Påstanden er at ingen bryr seg, eller at ingen burde det. Det er et retorisk spørsmål: Hun venter ikke noe svar. At redaksjonen fikk 41 innlegg, tyder på at mange bryr seg, men poenget hennes, at kommunen har andre oppgaver som haster, er fortsatt et ordentlig poeng." },
      { grad: 3, sp: "Er du enig i at moren på Straumneset skulle trykkes? Bruk de tre spørsmålene (viktig, godt, rettferdig), og kom fram til ett svar.", svar: "Begge svar går an. *For:* Hun sier det mange tenker (viktig), hun er tydelig (godt), og hun er en ny stemme (rettferdig). *Imot:* Åtte ord gir ingen begrunnelse, og leserne lærer ikke noe av det. Et godt svar bruker alle tre spørsmålene og sier hvilket som veier tyngst, og hvorfor." },
      { grad: 4, sp: "Vurder standardsvar nummer 7 som en ytring. Hvem er avsender, hvem er mottaker, og hvor god er *aptum*? Hva burde Selam ha gjort annerledes med det hun visste den dagen?", svar: "Avsenderen er redaksjonen, med Selams navn under. Mottakeren er en kvinne på 84 år som har skrevet for hånd på sitt eget språk. Svaret er høflig i formen, men det er sendt uten at noen har forstått brevet, og det er på et annet språk enn det hun skrev. «Hjertelig velkommen» skurrer når det rett før står at språket hennes ikke kan trykkes. Selam kunne ha ringt, spurt om noen kunne oversette, eller i det minste skrevet at de ikke hadde klart å lese brevet." },
      { grad: 5, sp: "Du er redaktør. Velg hvilke tre av de fire innleggene som skal på side 14, og skriv svaret til den fjerde. Begrunn valget i et avsnitt på 100–120 ord som kunne stått trykt på siden.", svar: "Det finnes ingen fasit, men avsnittet bør vise at du har veid flere hensyn, og svaret bør være skrevet til *denne* mottakeren. En mulighet er å trykke Odd, moren og et kortet innlegg fra Henry, og skrive til Inger Mikalsen: «Brevet ditt er kommet fram. Ingen av oss kan lese samisk, og det er vår feil og ikke din. Vi leter etter en som kan oversette. Vil du at vi skal trykke det på samisk, på norsk eller begge deler?» Da koster svaret mer enn et halvt minutt." }
    ] }
  ],
  sam: ["Den retoriske situasjonen er avsender, mottaker, formål, medium og kairos. Bruk den til å forklare valgene i teksten.", "Aptum er at innhold, språk og tone passer til situasjonen.", "Spør hva sakprosa vil, hva den bygger på, og hva som mangler.", "En problemstilling er åpen, avgrenset og mulig å svare på med kilder du får tak i.", "Alle spørsmål tar noe for gitt. Skriv ned hva."],
  samf: under11(logg11(1), kjede11("Fra tema til plan", [["Tema", "stort", GRA11], ["Avgrensning", "sted, tid,|gruppe", BLA11], ["Spørsmål", "åpent", OKER11], ["Plan", "to til fire|underspørsmål", GRO11]])) };

const konv11 = (x, y, v, s = 1, f = "#fffdf6") => `<g transform="translate(${x} ${y}) rotate(${v}) scale(${s})">` + r11(-62, -40, 128, 84, "rgba(20,30,30,.22)", 3) + r11(-65, -43, 128, 84, f, 3, `stroke="#b9b09a" stroke-width="1.6"`) + p11("M-64 -42L-1 8L62 -42", "none", "#b9b09a", 2) + r11(34, 8, 20, 24, "#a63a2a", 1) + p11("M-50 20h46M-50 29h32", "none", "#8f8a7c", 2.4) + `</g>`;
const forside11 = () => `<div style="--fh:59cqw;width:100%;display:flex;justify-content:center">` + ark11(700, 700, `<clipPath id="fk11"><rect width="700" height="700"/></clipPath><g clip-path="url(#fk11)">` + r11(0, 0, 700, 700, "#c9dbe0") + p11("M0 360L90 250L170 310L290 190L400 306L500 240L610 322L700 262V460H0z", "#8ba1ab") + p11("M250 231L290 190L326 228L306 236L290 224L272 240zM62 285L90 250L116 270L100 280L88 274zM474 256L500 240L522 253L500 262z", "#f6f9fa") + r11(0, 400, 700, 80, "#7b9dae") + p11("M0 456Q180 436 360 452T700 446V700H0z", "#8ca669") + p11("M0 610Q200 590 420 616T700 604V700H0z", "#7d975c") +
  r11(128, 330, 15, 250, "#777d81") + r11(436, 330, 15, 250, "#777d81") + r11(70, 110, 440, 252, "#eceeed", 11, `stroke="#2a2d30" stroke-width="5"`) + t11(290, 190, "Brødvika", { s: 62, f: "#1f2224", v: 700 }) + r11(98, 218, 384, 54, "#fff", 2) + r11(98, 288, 384, 54, "#fff", 2) +
  `<g transform="translate(-92 134) scale(1.4)">${busk11(494, 330, 1, 0, 0, 1.06)}</g>` + konv11(150, 604, -8, 1.05) + konv11(248, 634, 5, 1.05, "#f4ecd8") + konv11(205, 588, 14, 1.05, "#fbf6e8") + konv11(330, 610, -13, 1.05) + konv11(292, 662, 9, 1.05, "#fbf6e8") + `</g>`, "Et skilt med navnet Brødvika og to tomme linjer under. Foran ligger en haug med brev, og ved siden av står en busk.", 640) + `</div>`;

bok("norsk-11", { navn: "Norsk VG1", under: "Ordet fritt", fag: ["lesing", "skriving"], trinn: 11, sett: ["norsk-vg1"], tegn: [],
  om: "En kommune i nord setter opp et nytt skilt. Øverst står navnet på bygda. Under er det to tomme linjer, og alle har en mening om hva som skal stå der.\n\nSelam er 19 år og vikar på debattsiden i lokalavisa. På pulten står det tre skuffer: *Trykkast*, *Rettast*, *Svarast*. Alt som kommer inn, skal i én av dem. Det kommer sinte innlegg og kloke innlegg, to fagartikler, en novelle uten etternavn, et brev som en maskin har skrevet, og et som ingen i redaksjonen klarer å lese.\n\nUnderveis lærer du å undersøke en tale, å drøfte uten å jukse, å skrive en fagartikkel som holder, og å lese skjønnlitteratur på flere språk enn ett. Du får et kurs i nynorsk, du møter de samiske språkene og kvensk, og du ser hva et komma kan gjøre med halve bygda.\n\nHver måned må redaksjonen bestemme seg. Det må du også.",
  forside: forside11,
  bruk: `Boka følger debattsiden i Oterstraum Avis fra august til juni. Kommunen, avisa og bygda Brødvika finnes ikke. Folkene der, innleggene, novellene, diktene og fagartiklene deres er skrevet til boka. Det som står om språk, historie, lover, presse, forfattere og bøker, er sant. Lover og regler er gjengitt slik de er i desember 2026, og de kan bli endret. De eldre tekstene er ekte, og de har den skrivemåten de hadde da de ble trykt, hvis ikke noe annet står.

Lesing og skriving er flettet sammen. Som regel leser du en tekst, undersøker hvordan den er laget, og skriver så noe selv med de samme grepene. Kapittel 1 til 3 handler om å overbevise og å være uenig, kapittel 4 og 5 om setninger og nynorsk, kapittel 6 til 8 om kilder, språkene i nord og fagartikkelen, og kapittel 9 til 11 om skjønnlitteratur, språkmøter og ferdige tekster.

Du trenger en mappe. Hver måned legger du én egen tekst i den, og i juni gjør du en av dem ferdig.

Boka bygger på det du lærte på ungdomsskolen. Den forklarer ikke alt om igjen, men sier fra når du får bruk for det.

Oppgavene har fem grader, fra Start til Ekspert. Hvert kapittel slutter med «Test deg selv» og en avgjørelse. Fasiten står bakerst. Står det «for eksempel» der, finnes det flere gode svar, og da er det begrunnelsen din som teller.`,
  ord: {
    "allitterasjon": "At flere ord nær hverandre begynner på samme lyd. Heter også bokstavrim.",
    "allmenn kunnskap": "Kunnskap som alle i målgruppa regnes for å ha, og som derfor ikke trenger kilde.",
    "allvitende forteller": "En forteller som kjenner tankene til alle og vet mer enn personene.",
    "anafor": "At flere setninger eller ledd etter hverandre begynner likt.",
    "appell": "En kort tale som skal få noen til å handle.",
    "aptum": "At innhold, språk og tone passer til situasjonen.",
    "avløserord": "Et norsk ord som er laget for å ta plassen til et importord.",
    "belegg": "Det som viser at en påstand stemmer: tall, eksempler, erfaring eller kilder.",
    "bestemthet": "Om vi snakker om en bestemt ting (*båten*) eller en hvilken som helst (*en båt*).",
    "denotasjon": "Det et ord eller bilde viser helt bokstavelig.",
    "dramatisk ironi": "At leseren eller publikum vet mer enn personen som handler.",
    "drøfte": "Å veie grunner for og imot mot hverandre og komme fram til et begrunnet svar.",
    "ekkokammer": "Et sted der man bare hører meninger som ligner ens egne.",
    "enjambement": "At en setning i et dikt går over linjeskiftet uten pause.",
    "etos": "Den tilliten mottakeren har til den som snakker eller skriver.",
    "eufemisme": "Et mildere ord for noe ubehagelig.",
    "falske venner": "Ord som ser like ut på to språk, men betyr noe forskjellig.",
    "fagartikkel": "En sakprosatekst som svarer på en problemstilling med kilder og forklaringer.",
    "forankring": "At teksten peker ut hvilken av bildets mange betydninger som gjelder.",
    "forfelt": "Plassen foran verbalet i en helsetning.",
    "fornorsking": "Politikken der staten ville få samer, kvener og andre til å bytte ut språket og kulturen sin med det norske.",
    "forutsetning": "Noe som må være sant for at et spørsmål eller en påstand skal gi mening.",
    "frie vers": "Dikt uten fast rim, rytme eller linjelengde.",
    "hjemmel": "Den ofte usagte tanken som gjør at belegget støtter påstanden.",
    "hypotakse": "Setninger bygd med mange leddsetninger, så noe blir hovedsak og noe bakgrunn.",
    "importord": "Et ord som er hentet inn fra et annet språk.",
    "in medias res": "At en fortelling begynner midt i handlingen.",
    "indirekte objekt": "Den som får noe i en setning: Hun ga *ham* brevet.",
    "innholdsmarkedsføring": "Reklame som ser ut som en vanlig artikkel.",
    "kairos": "Det rette øyeblikket for å si noe.",
    "kasus": "Bøying som viser hvilken oppgave et ord har i setningen.",
    "kildehenvisning": "Opplysning inne i teksten om hvor noe er hentet fra.",
    "kodeveksling": "Å bytte mellom to språk eller varianter i samme samtale eller tekst.",
    "konnotasjon": "Det et ord eller bilde får oss til å tenke på, ut over det bokstavelige.",
    "kven": "Etterkommer av finskspråklige som flyttet til Nord-Norge fra Nord-Finland og Nord-Sverige. Noen kaller seg heller norskfinner.",
    "kvensk": "Språket til kvenene i Nord-Norge, i nær slekt med finsk. Fikk status som eget språk i 2005.",
    "leddsetning": "En setning som er et ledd i en større setning og ikke kan stå alene.",
    "likestilt": "At to språk har samme rettigheter på bestemte områder. *Likeverdig* handler om verdi.",
    "logos": "Den delen av argumentasjonen som bygger på fornuft, fakta og grunner.",
    "modalitet": "Et uttrykksmiddel i en sammensatt tekst, for eksempel skrift, bilde, lyd eller tall.",
    "motiv": "Det konkrete en tekst eller et bilde viser.",
    "multietnolekt": "En måte å snakke norsk på som har vokst fram blant ungdom i miljøer med mange språk.",
    "parafrase": "Å gjengi noe andre har skrevet, med egne ord. Krever kilde.",
    "parallellnavn": "Navn på ulike språk på det samme stedet.",
    "paratakse": "Setninger som står side om side uten at den ene er underordnet den andre.",
    "patos": "Den delen av argumentasjonen som vekker følelser.",
    "pidgin": "Et enkelt hjelpespråk som oppstår når folk uten felles språk må snakke sammen, ofte i handel.",
    "plagiat": "Å levere noe andre har laget, som om det var ditt eget.",
    "predikativ": "Et ledd som sier hva eller hvordan subjektet er: Hun er *lærer*.",
    "primærkilde": "Kilden der opplysningen står for første gang.",
    "problemstilling": "Det spørsmålet en fagartikkel skal svare på.",
    "redaktøransvar": "At redaktøren bestemmer og svarer for alt som står i avisa, også rettslig.",
    "retorisk situasjon": "Hvem som snakker til hvem, hvorfor, hvor og når.",
    "sekundærkilde": "En kilde som gjengir eller tolker det andre har funnet eller skrevet.",
    "sidemål": "Den av de to norske målformene du ikke har som hovedmål.",
    "sirkelargument": "Et argument der begrunnelsen er det samme som påstanden, sagt på en annen måte.",
    "stadieveksling": "At konsonantene inne i et ord veksler når ordet bøyes, som i samiske språk og finsk.",
    "stråmann": "Å svare på noe motparten ikke har ment, fordi det er lettere å slå.",
    "tekstbinding": "Alt som gjør at setningene i en tekst henger sammen.",
    "temasetning": "Setningen som sier hva et avsnitt handler om.",
    "tilbakevisning": "Et svar som viser hvorfor en innvending ikke holder.",
    "tonelag": "To melodier som skiller ord med samme lyder: *bønder* og *bønner*.",
    "totall": "En bøyning for akkurat to, som i samiske språk: «vi to».",
    "undertekst": "Det personene mener, men ikke sier.",
    "urfolk": "Et folk som bodde i et område før statene og grensene der ble til.",
    "V2-regelen": "At verbalet står på andre plass i norske fortellende helsetninger.",
    "virkemiddel": "Et valg i teksten som gir en bestemt virkning."
  } }, () => [kapittel1]);
BOKER["norsk-11"].v = v11;
}
