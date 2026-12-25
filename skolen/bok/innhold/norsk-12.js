/* Norsk VG2: «Lag på lag». Bergen gjennom åtte hundre år, fortalt gjennom tekster som er skrevet eller funnet der. Alt som siteres, er ekte og eldre enn 1955 hvis det ikke står at det er skrevet til boka.
   Fagartiklene, svarene, talene, samtalene og nynorsktekstene som er «skrevet til boka», er oppdiktet.

   DET STORE SPØRSMÅLET (svaret røpes ikke før siste kapittel, verken i tekst, figur, fasit, ordliste, forside eller baksidetekst): Hvem fikk skrive, og hvorfor kan vi lese det ennå?
   Hvert kapittel har et funnkort der linja «Veien hit» sier hvordan teksten har overlevd. Leseren samler dem i en egen liste. SVARET i kapittel 12: Det som ble tatt vare på, brant (Kringla i København 1728), og det som ble kastet, ligger der ennå (pinnen til Gyda).
   Vanlige folk kjenner vi mest når noe gikk galt: brann, rettssak, politilister. De som ville bli lest, trengte at noen skrev av. Ingen av dem som skrev, bestemte dette selv.
   Kringla-brannen nevnes i kapittel 2 som et faktum uten å kobles til pinnen, og hverandrevendingen (tatt vare på / kastet) skal ikke sies før til slutt.

   Kildene til de gamle tekstene står i merkelinjene. Nynorsk går gjennom nn(), svensk gjennom sv() og dansk gjennom da(), så ordene kan kontrolleres. Tegnesakene deles med norsk-12b.js … gjennom BOKER["norsk-12"].v. */
{
const ARK12 = "#fbf8ef", SV12 = "#24211d", BRUN12 = "#8b5a34", BRUNM12 = "#6a4123", GULV12 = "#cfdcd3", BLA12 = "#1f5f99", OKER12 = "#b4540a", ROD12 = "#b5301f", GRO12 = "#2f6f55", LIL12 = "#6a4a92", GRA12 = "#676c74", KANT12 = "#d2cab6";
const saml12 = n => s => { if (globalThis[n]) globalThis[n].push(s); return s; };
const nn = saml12("NNTEKST"), sv = saml12("SVTEKST"), da = saml12("DATEKST");
const les12 = f => [BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12].includes(f) ? `color-mix(in srgb,${f} 74%,var(--ink))` : f;
const p12 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const r12 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const c12 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const t12 = (x, y, t, { s = 18, a = "middle", f = "var(--ink)", v = 600, font = "", kurs = false } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${les12(f)}"${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}>${escT(String(t))}</text>`;
const ark12 = (b, h, inni, alt, maks) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
const SANS12 = `'Schibsted Bok',system-ui,sans-serif`, SERIF12 = `Kildeserif,Georgia,serif`;
const boks12 = (inni, { b = 540, bg = ARK12, kant = KANT12, ekstra = "", alt = "", f = SV12 } = {}) => `<div${alt ? ` role="img" aria-label="${escT(alt)}"` : ""} style="max-width:${b}px;margin:0 auto;background:${bg};color:${f};border:1px solid ${kant};padding:14px 18px 15px;text-align:left;line-height:1.45;${ekstra}">${inni}</div>`;
const avsn12 = (s, x = "") => s.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .65em;${x}">${T(a).replace(/\n/g, "<br>")}</p>`).join("");
const brev12 = (tekst, { topp = "", hils = "", b = 560, bg = "#fffefa" } = {}) => boks12(`${topp ? `<p style="margin:0 0 .8em;font-weight:700">${escT(topp)}</p>` : ""}${avsn12(tekst)}${hils ? `<p style="margin:.2em 0 0">${escT(hils).replace(/\n/g, "<br>")}</p>` : ""}`, { b, bg, ekstra: "box-shadow:2px 3px 0 rgba(60,45,20,.12)" });
const ring12 = n => `<span style="display:inline-block;min-width:1.35em;height:1.35em;border-radius:1em;background:${ROD12};color:#fff;font:700 .72em/1.35em 'Schibsted Bok',system-ui,sans-serif;text-align:center;text-indent:0;vertical-align:.18em;margin:0 .1em">${n}</span>`;
// Tekst med nummererte merknader: skriv [1] i teksten
const merk12 = (tekst, noter, { tittel = "", bg = ARK12, dikt = false } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:14px 20px;max-width:700px;margin:0 auto;text-align:left;align-items:flex-start"><div style="flex:${dikt ? 1.25 : 1.7} 1 290px;background:${bg};color:${SV12};border:1px solid ${KANT12};padding:12px 16px 6px;line-height:1.55">${tittel ? `<b style="display:block;font-size:1.12em;margin-bottom:.35em">${escT(tittel)}</b>` : ""}${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .7em">${T(a).replace(/\n/g, "<br>").replace(/\[(\d)\]/g, (_, n) => ring12(n))}</p>`).join("")}</div><div style="flex:1 1 210px;font-size:.88em;line-height:1.4">${noter.map((n, i) => `<p style="margin:0 0 .6em;padding-left:2em;text-indent:-2em">${ring12(i + 1)}&nbsp; ${T(n)}</p>`).join("")}</div></div>`;
// Setning delt i biter: [[ord, navn, farge], …]
const setn12 = (biter, s = 18) => `<div style="display:flex;flex-wrap:wrap;gap:8px 6px;justify-content:center;font-size:${s}px;line-height:1.25">${biter.map(([o, n, f = GRA12]) => n ? `<span style="display:inline-flex;flex-direction:column;align-items:center;max-width:100%"><span style="background:color-mix(in srgb,${f} 15%,var(--kort));border:2px solid ${f};border-radius:5px;padding:4px 9px;color:var(--ink)">${escT(o)}</span><small style="font-size:13px;font-weight:600;color:var(--ink);margin-top:3px;text-align:center">${escT(n)}</small></span>` : `<span style="padding:6px 1px">${escT(o)}</span>`).join("")}</div>`;
// Manus: [[navn, replikk], …], uten navn = sceneanvisning
const manus12 = (l, { b = 580 } = {}) => boks12(l.map(([h, t]) => h ? `<p style="margin:0 0 .5em;padding-left:1.4em;text-indent:-1.4em"><b style="font-size:.84em;letter-spacing:.05em">${escT(h)}</b>&nbsp; ${T(t).replace(/^\(([^)]*)\)/, "<i>($1)</i>")}</p>` : `<p style="margin:.5em 0 .7em;font-style:italic">${T(t)}</p>`).join(""), { b });
// Setningslengder som søyler: teller ordene i hver setning
const ordtall12 = s => (s.replace(/[*_]/g, "").match(/[A-Za-zÆØÅæøåéèêòóôÉ0-9]+(?:[-’'][A-Za-zÆØÅæøåé]+)*/g) || []).length;
const setninger12 = s => s.replace(/\[\d\]/g, "").replace(/\s+/g, " ").match(/[^.!?]+[.!?]+[»]?/g).map(x => x.trim()).filter(x => ordtall12(x));
const rytme12 = (tekst, navn, f = BLA12) => { const L = setninger12(tekst).map(ordtall12), h = 20, m = Math.max(...L), k = Math.min(12, 470 / m); return ark12(640, 34 + L.length * (h + 6), t12(2, 20, navn, { s: 19, a: "start", v: 700 }) + L.map((n, i) => r12(48, 32 + i * (h + 6), n * k, h, f, 3) + t12(40, 48 + i * (h + 6), n, { s: 17, a: "end", v: 600 })).join(""), `${navn}. Antall ord i hver setning: ${L.join(", ")}.`, 560); };
const under12 = (...f) => `<div style="display:grid;gap:1.1em;width:100%">${f.join("")}</div>`;
const kjede12 = (navn, D, pil = true) => { const n = D.length, w = (640 - (n - 1) * 16) / n, m = Math.max(...D.map(d => d[1] ? d[1].split("|").length : 0)); return ark12(640, 80 + m * 23, t12(2, 20, navn, { s: 19, a: "start", v: 700 }) + D.map(([a, b = "", f = BLA12], i) => { const x = i * (w + 16); return r12(x, 34, w, 40, f, 5) + (i && pil ? p12(`M${x - 13} 47l9 7l-9 7`, "none", "var(--ink)", 2.5) : "") + t12(x + w / 2, 60, a, { s: 18, v: 700, f: "#fff" }) + b.split("|").map((l, j) => t12(x + w / 2, 96 + j * 22, l, { s: 17, v: 500 })).join(""); }).join(""), `${navn}. ${D.map(d => d[0] + (d[1] ? ": " + d[1].replace(/\|/g, " ") : "")).join(". ")}.`, 600); };
// Situasjonen rundt en ytring: ytringen i midten, delene rundt
const situasjon12 = (midt, D) => ark12(640, 342, r12(8, 8, 624, 326, "color-mix(in srgb," + OKER12 + " 9%,var(--kort))", 16, `stroke="${OKER12}" stroke-width="2" stroke-dasharray="7 6"`) + t12(320, 34, "Den retoriske situasjonen", { s: 18, f: OKER12, v: 700 }) + r12(210, 132, 220, 74, BLA12, 8) + midt.split("|").map((l, i, a) => t12(320, 175 - (a.length - 1) * 12 + i * 23, l, { s: 18, f: "#fff", v: 700 })).join("") +
  D.map(([n, v], i) => { const [x, y, a, b, c, d] = [[112, 72, 180, 112, 220, 132], [528, 72, 460, 112, 420, 132], [96, 176, 172, 170, 208, 170], [544, 176, 468, 170, 432, 170], [320, 278, 320, 240, 320, 208]][i]; return p12(`M${a} ${b}L${c} ${d}`, "none", GRA12, 2) + t12(x, y, n, { s: 18, v: 700, f: BLA12 }) + v.split("|").map((l, j) => t12(x, y + 21 + j * 20, l, { s: 17, v: 500 })).join(""); }).join(""), `Den retoriske situasjonen. I midten: ${midt.replace("|", " ")}. ${D.map(d => d[0] + ": " + d[1].replace(/\|/g, " ")).join(". ")}.`, 600);
const trakt12 = L => ark12(640, L.length * 76 + 6, L.map(([n, t], i) => { const b = 620 - i * 74, x = (640 - b) / 2, y = 4 + i * 76, c = [GRA12, BLA12, OKER12, GRO12][i]; return r12(x, y, b, 62, c, 8) + t12(320, y + 24, n, { s: 17, f: "#fff", v: 500 }) + t12(320, y + 47, t, { s: 19, f: "#fff", v: 700 }); }).join(""), `En trakt. ${L.map(l => l[0] + ": " + l[1]).join(". ")}.`, 560);
/* ---------- Runer, tegnet som streker (skriftene på leserens maskin mangler dem ofte) ---------- */
const RUN12 = { f: "M3 0V20M3 6L8 0M3 10L9 3", u: "M2 20V0Q9 6 9 20", y: "M2 20V0Q9 6 9 20", þ: "M3 0V20M3 5L9 10.5L3 16", o: "M6 0V20M6 6L2 10M6 10L2 14", r: "M2 0V20M2 0L8 5L4 11L8 20", k: "M3 0V20M3 6L9 0", g: "M3 0V20M3 7L9 1", h: "M5 0V20M2 6L8 14M8 6L2 14", n: "M4 0V20M4 9L8 13", i: "M5 0V20", e: "M5 0V20", a: "M6 0V20M6 10L2 14", æ: "M5 0V20M8 6.5L2 13.5", s: "M2 0V13L8 6.5V20", t: "M6 0V20M6 0L2 5", d: "M6 0V20M6 0L2 5", b: "M2 0V20M2 0L8 5L2 10L8 15L2 20", p: "M2 0V20M2 0L8 5L2 10L8 15L2 20", m: "M5 0V20M1 0Q1 6 5 6Q9 6 9 0", l: "M3 0V20M3 0L8 5",
  E: "M1 20V0L5 5L9 0V20", K: "M8 5L3 10L8 15", H: "M2 0V20M8 0V20M2 8L8 14", L: "M3 0V20M3 0L8 5", W: "M3 0V20M3 0L9 6L3 12", A: "M3 0V20M3 0L8 5M3 5L8 10", G: "M0 0L10 20M10 0L0 20", S: "M7 0L3 5L8 13L4 18", T: "M5 0V20M1 5L5 0L9 5", I: "M5 0V20", Z: "M5 0V20M0 0L5 6L10 0", O: "M1 20L8.5 9L5 4L1.5 9L9 20", J: "M6 4L2 9L6 14M5 8L9 12L5 17", R: "M2 0V20M2 0L8 5L4 11L8 20", N: "M5 0V20M2 7L8 13", D: "M0 0V20L10 0V20L0 0" };
const PRIKK12 = { y: [[5.6, 11]], g: [[7.6, 7]], e: [[5, 10]], d: [[6, 12]], p: [[4.3, 5], [4.3, 15]] };
// runer12(tekst, x, y, h): små bokstaver = middelalderrunene, store = den eldste rekka. «:» er skilletegn. Gir [svg, bredde]
const runer12 = (s, x, y, h, f = "#2c1c10", w = 3) => { let u = "", X = x; const k = h / 20; for (const c of s) { if (c === " ") { X += 7 * k; continue; } if (c === ":") { u += c12(X + 3 * k, y + 6 * k, w * .8, f) + c12(X + 3 * k, y + 14 * k, w * .8, f); X += 9 * k; continue; } u += `<g transform="translate(${rd(X)} ${rd(y)}) scale(${rd(k)})"><path d="${RUN12[c]}" fill="none" stroke="${f}" stroke-width="${rd(w / k)}" stroke-linecap="round" stroke-linejoin="round"/>${(PRIKK12[c] || []).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${rd(w * .72 / k)}" fill="${f}"/>`).join("")}</g>`; X += 12.5 * k; } return [u, X - x]; };
// En kvist med runer: under hver rune står bokstaven
const pinne12 = (s, bokst, { alt = "", h = 42, b = 640 } = {}) => { const [g, w] = runer12(s, 0, 0, h), sk = Math.min(1, (b - 70) / w), H = h * sk, hele = H + 40; let X = 0; const k = h / 20, L = []; [...s].forEach((c, i) => { L.push([X + (c === ":" ? 3 : c === " " ? 0 : 5) * k, bokst[i]]); X += (c === " " ? 7 : c === ":" ? 9 : 12.5) * k; });
  return ark12(b, hele + 34, p12(`M6 ${20}Q60 6 180 9T420 7T${b - 14} 14Q${b + 4} ${hele / 2} ${b - 10} ${hele - 6}Q470 ${hele + 4} 300 ${hele - 1}T8 ${hele - 6}Q-4 ${hele / 2} 6 20z`, "#c9a06a", "#7d5a2f", 2) + p12(`M20 ${hele - 14}Q200 ${hele - 6} 380 ${hele - 10}T${b - 24} ${hele - 14}M30 17Q220 10 430 15`, "none", "#a77d47", 1.6) + `<g transform="translate(35 ${20}) scale(${rd(sk)})">${g}</g>` + L.map(([x, c]) => c && c !== " " ? t12(35 + x * sk, hele + 26, c, { s: 19, v: 600 }) : "").join(""), alt); };

/* ---------- Tverrsnittet av bakken: øverst i hvert kapittel. Ikke i målestokk. ---------- */
// [årstall, hva som ligger i laget], nederst først
const LAG12 = [["ca. 1200", "en kvist med runer"], ["1200-tallet", "blad av skinn"], ["1840-årene", "en vise på papir"], ["ca. 400–1536", "ord fra mange land"], ["1552–1716", "en dagbok og en dom"], ["1684–1754", "en komedie"], ["1784 og nå", "to elevtekster"], ["1814–1851", "taler og krav"], ["1826–1855", "et maleri og en roman"], ["1832–2022", "to ordbøker"], ["1863–nå", "et visehefte"], ["nå", "det du skriver"]];
const BRANN12 = { 0: "1248", 1: "1332", 3: "1476", 4: "1702", 9: "1955" }; // svart strek over laget
const ting12 = (n, x, y) => `<g transform="translate(${x} ${y})">` + [
  () => p12("M-62 6L58 -12L62 -2L-58 16z", "#c9a06a", "#7d5a2f", 2) + `<g transform="rotate(-8.5) translate(-46 1)">${runer12("gya:sæhir", 0, 0, 11, "#2c1c10", 1.5)[0]}</g>`,
  () => p12("M-40 -26Q-20 -31 0 -24Q20 -31 40 -26V24Q20 19 0 26Q-20 19 -40 24z", "#ead9b3", "#8f7340", 2) + p12("M0 -24V26M-33 -15h26M-33 -7h26M-33 1h22M-33 9h26M8 -15h26M8 -7h24M8 1h26M8 9h18", "none", "#8f7340", 1.6) + r12(-34, -20, 9, 9, "#a83b26", 1),
  () => p12("M-30 -28H26L32 -20V28H-30z", "#f6f1e2", "#978a6b", 1.8) + p12("M-22 -16h40M-22 -8h32M-22 4h44M-22 12h30M-22 20h38", "none", "#5a5346", 1.6) + p12("M44 24q10 -30 18 -46q-2 30 -14 47z", "#efeade", "#8c8267", 1.4),
  () => p12("M-24 -26Q-34 0 -24 26H24Q34 0 24 -26z", "#b98550", "#5f3f1f", 2) + p12("M-28 -12H28M-28 12H28M-8 -26V26M10 -26V26", "none", "#5f3f1f", 1.8),
  () => p12("M-34 -26H28V26H-34z", "#7c4a2b", "#4a2a15", 2) + r12(-27, -20, 50, 40, "#f3ead2", 1) + p12("M-20 -11h36M-20 -3h30M-20 5h36M-20 13h20", "none", "#5a4a30", 1.5) + c12(40, 16, 11, "#a63324", `stroke="#6f1f14" stroke-width="2"`) + p12("M35 16h10M40 11v10", "none", "#6f1f14", 1.8),
  () => p12("M-34 -22Q-10 -30 10 -22Q12 6 -12 26Q-36 6 -34 -22z", "#f2e6c8", "#7a6a45", 2) + p12("M-25 -8q5 -5 10 0M-7 -8q5 -5 10 0M-22 6Q-12 18 -1 6", "none", "#3a3022", 2.4) + p12("M18 -14Q36 -22 50 -14Q50 8 34 24Q18 10 18 -14z", "#c9d2dc", "#5d6874", 2) + p12("M25 -3q4 4 8 0M37 -3q4 4 8 0M27 14Q34 6 42 14", "none", "#2f3942", 2.2),
  () => p12("M-40 -24H-4V26H-40z", "#fff", "#8c8f94", 1.8) + p12("M6 -28H42V22H6z", "#fff", "#8c8f94", 1.8) + p12("M-33 -14h22M-33 -6h20M-33 2h22M-33 10h12M13 -18h22M13 -10h22M13 -2h18M13 6h22M13 14h14", "none", "#6d747c", 1.6) + p12("M-12 18l6 5 12 -14", "none", "#b5301f", 2.6),
  () => p12("M-26 -4H26L20 28H-20z", "#9a6b3c", "#5a3a1b", 2) + p12("M-30 -10H30V-3H-30z", "#7d5228", "#5a3a1b", 2) + p12("M-14 -10V-26H14V-10", "#fbf8ef", "#8c8267", 1.6) + p12("M-8 -20h16M-8 -15h12", "none", "#6d5f44", 1.5),
  () => r12(-40, -28, 80, 56, "#b88a3a", 2, `stroke="#7a5a1f" stroke-width="2"`) + r12(-32, -20, 64, 40, "#a9c7d6", 0) + p12("M-32 6L-14 -12L0 0L16 -16L32 2V20H-32z", "#5d7d74") + p12("M-32 10H32V20H-32z", "#6f98ab") + p12("M-12 13h22l-4 5h-14z", "#5a3a1b"),
  () => p12("M-42 -24H-6V26H-42z", "#1f5f99", "#123b60", 2) + p12("M4 -28H40V22H4z", "#2f6f55", "#1b4535", 2) + p12("M-35 -14h22M-35 -7h22M11 -18h22M11 -11h22", "none", "#f3ead2", 2.4),
  () => p12("M-28 -28H24V26H-28z", "#e9dfc3", "#8f7f55", 2) + p12("M-20 -18h36M-20 14h36", "none", "#8f7f55", 1.6) + p12("M-2 8V-8M-2 -8q-9 -2 -9 -9q8 0 9 9q1 -9 9 -9q0 7 -9 9M-2 2q-7 0 -9 -5M-2 2q7 0 9 -5", "none", "#2f6f55", 2.2),
  () => r12(-36, -24, 72, 46, "#33383e", 5) + r12(-31, -19, 62, 36, "#fbfbf8", 2) + p12("M-23 -10h34M-23 -2h44M-23 6h20", "none", "#6d747c", 2.2) + p12("M0 3v9", "none", "#b5301f", 2.4) + p12("M-46 27H46L40 22H-40z", "#5a6169")
][n - 1]() + `</g>`;
const lag12 = nr => { const h = 17, H = 88, topp = 78, tot = topp + 11 * h + H, F = ["#6b4a30", "#74533a", "#7e5e43", "#88694c", "#927556", "#9c8262", "#a88f6d", "#b49d7b", "#c0ab8a", "#ccb99a", "#d8c8ab", "#e4d7bd"]; let y = tot, u = "";
  u += r12(0, 0, 640, topp, "#c6d6db") + p12(`M0 ${topp}V56L70 22L150 40L236 12L330 44L420 26L520 52L640 30V${topp}z`, "#8fa5a4") +
    [[330, "#a8442f"], [368, "#c98d2f"], [406, "#8c3a2a"], [444, "#b9b19c"], [482, "#a8442f"], [520, "#c98d2f"], [558, "#93402d"]].map(([x, f]) => p12(`M${x} ${topp}V50L${x + 18} 26L${x + 36} 50V${topp}z`, f, "#3f2a1e", 1.6) + p12(`M${x + 11} ${topp}V64h14V${topp}M${x + 13} 46h10v7h-10z`, "#2f2118", "", 0)).join("") + p12(`M596 ${topp}V52h10V34l8 -14l8 14V52h6V${topp}z`, "#b3aea1", "#59554c", 1.4);
  LAG12.forEach(([aar, hva], i) => { const n = i + 1, hh = n === nr ? H : h; y -= hh; const kjent = n <= nr; u += r12(0, y, 640, hh, kjent ? F[i] : "#efe9dc") + (kjent ? "" : p12(Array.from({ length: 26 }, (_, j) => `M${j * 26 + (i % 2) * 13} ${rd(y + hh)}l9 ${-hh}`).join(""), "none", "#d9cfbb", 1.2));
    if (n < nr) u += p12(Array.from({ length: 9 }, (_, j) => `M${rd((j * 73 + i * 41) % 610 + 8)} ${rd(y + 5 + (j * 7 + i * 3) % 9)}h${8 + (j * 5) % 16}`).join(""), "none", "rgba(30,18,8,.4)", 2.4);
    if (n === nr) { u += r12(0, y, 640, hh, "#f1dfb4") + ting12(n, 540, y + hh / 2 + 1) + t12(26, y + 40, aar, { s: 28, a: "start", f: "#24211d", v: 800 }) + t12(26, y + 66, hva, { s: 19, a: "start", f: "#24211d", v: 500 }); }
    if (BRANN12[i] && n <= nr) u += p12(`M0 ${y + 1}Q90 ${y - 3} 180 ${y + 1}T360 ${y}T520 ${y + 2}T640 ${y - 1}V${y + 4}Q520 ${y + 7} 400 ${y + 4}T160 ${y + 6}T0 ${y + 4}z`, "#15100c");
  });
  return ark12(640, tot, `<clipPath id="lag12-${nr}"><rect width="640" height="${tot}"/></clipPath><g clip-path="url(#lag12-${nr})">${u}</g>` + r12(1, 1, 638, tot - 2, "none", 0, `stroke="#6d5f44" stroke-width="2"`), `Et tverrsnitt av bakken under Bryggen, med tolv lag. Lag ${nr} nedenfra er framhevet: ${LAG12[nr - 1].join(", ")}.`, 620); };

/* ---------- Funnkort: hvem, til hvem og hvordan teksten har kommet fram til oss ---------- */
const funn12 = (nr, tittel, D, b = 600) => `<div style="max-width:${b}px;margin:0 auto;background:#fffdf6;color:${SV12};border:1.5px solid #a99a74;border-radius:3px;text-align:left;line-height:1.42;box-shadow:2px 3px 0 rgba(60,45,20,.13)"><div style="display:flex;justify-content:space-between;gap:12px;border-bottom:2px solid ${ROD12};padding:8px 16px 6px"><b style="font-size:1.14em">${escT(tittel)}</b><span style="font-family:${SERIF12};font-size:.92em;white-space:nowrap">Funn ${nr}</span></div><div style="padding:9px 16px 10px;display:grid;grid-template-columns:minmax(5.6em,auto) 1fr;gap:5px 14px">${D.map(([a, t]) => `<span style="font-weight:700;font-size:.86em;color:#6f3a12;padding-top:.12em">${escT(a)}</span><span>${T(t)}</span>`).join("")}</div></div>`;
// To tekster ved siden av hverandre: original og oversettelse. Linjer skilles med linjeskift, strofer med tom linje.
const vers12 = (a, b, [na, nb] = ["Norrønt", "Oversatt"], { bredde = 620, kurs = false } = {}) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 24px;max-width:${bredde}px;margin:0 auto;background:${ARK12};color:${SV12};border:1px solid ${KANT12};padding:12px 18px 14px;text-align:left;line-height:1.5"><b style="font-size:.84em;color:#6f3a12">${escT(na)}</b><b style="font-size:.84em;color:#6f3a12">${escT(nb)}</b>${(() => { const A = a.trim().split(/\n\s*\n/), B = b.trim().split(/\n\s*\n/); return A.map((s, i) => `<div style="margin-bottom:.6em;${kurs ? "font-style:italic" : ""}">${T(s).replace(/\n/g, "<br>")}</div><div style="margin-bottom:.6em">${T(B[i] || "").replace(/\n/g, "<br>")}</div>`).join(""); })()}</div>`;
// Tidslinje: [[år, tekst med | for linjeskift, farge], …], annenhver over og under
const tid12 = (fra, til, D, { alt = "", h = 236, merker = [], m = h / 2 } = {}) => { const X = a => 24 + (a - fra) / (til - fra) * 592; return ark12(640, h, r12(18, m - 5, 604, 10, "color-mix(in srgb,var(--ink) 22%,var(--kort))", 5) + merker.map(a => p12(`M${rd(X(a))} ${m - 9}V${m + 9}`, "none", "var(--ink)", 1.6)).join("") + D.map(([a, t, f = BLA12, opp, dx = 0], i) => { const L = t.split("|"), o = opp === undefined ? i % 2 === 0 : opp > 0, lang = Math.abs(opp || 1), x = X(a), len = 18 + (lang - 1) * 42; return p12(`M${rd(x)} ${m}V${o ? m - len : m + len}`, "none", f, 2) + c12(x, m, 7, f) + (o ? L.map((l, j) => t12(x + dx, m - len - 8 - (L.length - 1 - j) * 20, l, { s: 17, v: j ? 500 : 700 })) : L.map((l, j) => t12(x + dx, m + len + 19 + j * 20, l, { s: 17, v: j ? 500 : 700 }))).join(""); }).join(""), alt); };
// Vannrette søyler: [[navn, tall, farge], …]
const soyler12 = (navn, D, { enhet = "", mx, b = 640, x0 = 210 } = {}) => { const m = mx || Math.max(...D.map(d => d[1])), k = (b - x0 - 70) / m; return ark12(b, 34 + D.length * 40, t12(2, 20, navn, { s: 19, a: "start", v: 700 }) + D.map(([n, v, f = BLA12, vis], i) => t12(x0 - 10, 58 + i * 40, n, { s: 17, a: "end", v: 500 }) + r12(x0, 38 + i * 40, Math.max(3, v * k), 28, f, 3) + t12(x0 + Math.max(3, v * k) + 8, 59 + i * 40, vis || `${v}${enhet}`, { s: 18, a: "start", v: 700 })).join(""), `${navn}. ${D.map(d => `${d[0]}: ${d[3] || d[1] + enhet}`).join(". ")}.`, 600); };
// Avsnitt der setningene er merket med hva de gjør: [[tekst, merkelapp, farge], …]
const merket12 = (biter, { b = 640 } = {}) => boks12(biter.map(([t, m, f]) => `<div style="display:grid;grid-template-columns:7.2em 1fr;gap:2px 12px;margin:0 0 .55em;border-left:5px solid ${f};padding-left:10px"><b style="font-size:.82em;line-height:1.5;padding-top:.1em">${escT(m)}</b><span>${T(t)}</span></div>`).join(""), { b, bg: "#fffefa" });
// Periodene som bjelker over en felles tidsakse
const perioder12 = (() => { const X = a => 20 + (a - 700) / 1200 * 600, D = [["Norrøn tid", 700, 1350, BLA12, 0], ["Folkediktning på folkemunne", 1200, 1850, OKER12, 1], ["Renessanse", 1500, 1600, GRO12, 2], ["Barokk", 1600, 1700, LIL12, 3], ["Opplysningstid", 1700, 1800, ROD12, 4], ["Romantikk", 1800, 1850, BLA12, 5]];
  return ark12(640, 292, [700, 900, 1100, 1300, 1500, 1700, 1900].map(a => p12(`M${rd(X(a))} 10V258`, "none", "color-mix(in srgb,var(--ink) 22%,var(--kort))", 1.4) + t12(X(a), 282, a, { s: 18, v: 500, a: a === 1900 ? "end" : a === 700 ? "start" : "middle" })).join("") + D.map(([n, a, b, f, r]) => { const y = 16 + r * 40, w = X(b) - X(a), inn = w > 250; return r12(X(a), y, w, 28, f, 3) + t12(inn ? X(a) + 12 : X(a) - 9, y + 20, n, { s: 18, a: inn ? "start" : "end", f: inn ? "#fff" : "var(--ink)", v: 700 }); }).join(""), `Tidslinje fra 700 til 1900. ${D.map(d => `${d[0]}: ca. ${d[1]}–${d[2]}`).join(". ")}.`, 620); })();
// Forsiden: hele tverrsnittet med en ting i hvert lag
const forside12 = () => { const F = ["#5d3f28", "#6b4a30", "#7a5a40", "#8b6a4c", "#9c7d5c", "#ab8d6b", "#bb9f7c", "#cbb08d", "#dac3a1", "#e6d4b6", "#efe2ca", "#f6eedd"], H = 82, topp = 170, b = 700, tot = topp + 6 * H + 14; let u = r12(0, 0, b, topp + 4, "#c6d6db") + p12(`M0 ${topp}V96L80 40L176 74L268 22L372 80L480 46L590 92L700 54V${topp}z`, "#8fa5a4");
  u += [[352, "#a8442f"], [400, "#c98d2f"], [448, "#8c3a2a"], [496, "#b9b19c"], [544, "#a8442f"], [592, "#c98d2f"]].map(([x, f]) => p12(`M${x} ${topp}V102L${x + 24} 64L${x + 48} 102V${topp}z`, f, "#3f2a1e", 2) + p12(`M${x + 14} ${topp}V146h20V${topp}z`, "#2f2118") + p12([0, 1].map(j => `M${x + 9} ${110 + j * 17}h12v9h-12zM${x + 27} ${110 + j * 17}h12v9h-12z`).join("") + `M${x + 18} 84h12v11h-12z`, "#efe6d2", "#2f2118", 1)).join("");
  for (let i = 5; i >= 0; i--) { const y = topp + (5 - i) * H, f = F[i * 2 + (i > 2 ? 1 : 0)]; u += p12(`M0 ${y + 3}Q120 ${y - 5} 260 ${y + 2}T520 ${y}T700 ${y + 3}V${y + H + 6}H0z`, f) + p12(Array.from({ length: 13 }, (_, j) => `M${(j * 97 + i * 61) % 670 + 8} ${y + 16 + (j * 29 + i * 11) % 56}h${8 + (j * 7) % 18}`).join(""), "none", i > 3 ? "rgba(90,60,30,.22)" : "rgba(25,14,6,.34)", 3);
    if (i < 5) u += p12(`M0 ${y + 1}Q120 ${y - 7} 260 ${y}T520 ${y - 2}T700 ${y + 1}V${y + 6}Q560 ${y + 10} 420 ${y + 5}T140 ${y + 8}T0 ${y + 6}z`, "#15100c"); u += `<g transform="translate(${i % 2 ? 190 : 130} ${y + H / 2 + 3})">${ting12(i * 2 + 1, 0, 0)}</g><g transform="translate(${i % 2 ? 520 : 440} ${y + H / 2 + 3})">${ting12(i * 2 + 2, 0, 0)}</g>`; }
  return `<div style="--fh:62cqw;width:100%;display:flex;justify-content:center">` + ark12(b, tot, u + r12(0, tot - 16, b, 16, "#3a2616"), "Tverrsnitt av bakken under Bryggen i Bergen, med svarte brannlag og en ting i hvert lag: blant annet en runepinne, et skinnblad, en bok med segl, to masker og et maleri.", 640) + `</div>`; };
/* ---------- */
const v12 = { under12, kjede12, ARK12, SV12, BRUN12, BRUNM12, GULV12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, KANT12, SANS12, SERIF12, nn, sv, da, p12, r12, c12, t12, ark12, boks12, avsn12, brev12, ring12, merk12, setn12, manus12, ordtall12, setninger12, rytme12, situasjon12, trakt12, perioder12, runer12, pinne12, lag12, ting12, funn12, vers12, tid12, soyler12, merket12 };

const kapittel1 = { navn: "Pinnen", f: lag12(1), laer: ["å bruke kontekst til å forklare noe i en tekst", "å skille det kilden sier, fra det vi gjetter", "å beskrive den retoriske situasjonen rundt en ytring", "å plassere tekster fra åtte hundre år på én tidslinje"],
  inn: [`Mandag 4. juli 1955 brant den nordlige delen av Bryggen i Bergen. Trehusene der var bygd opp etter forrige gang byen brant, i 1702.

Om høsten begynte arkeologen Asbjørn Herteig å grave i den tomme tomta. Hovedgravingen varte til 1968. Laget hans gikk nedover gjennom trespon, hustufter, matrester og svarte striper av kull. Hver av de tykke stripene var en bybrann. Flere av brannene er nevnt med årstall i sagaer og andre skrevne kilder, så stripene kunne leses som en kalender. Det som lå mellom kullet fra 1248 og kullet fra 1332, var fra tida mellom 1248 og 1332.

I 1957 fant de en pinne med runer på. Så fant de en til. Arbeiderne fikk fem kroner for hver innskrift, og det var nesten en dagslønn for de unge mennene som grov der i stedet for å avtjene verneplikten. De ble gode til å se etter.

Før gravingen kjente forskerne rundt 500 runeinnskrifter fra middelalderen i hele Norge. De fleste satt i kirker. I dag er det kjent over 650 fra Bergen alene: eiermerker, beskjeder, bønner, vers, kjærlighetserklæringer og en god del ingen skjønner noe av.`,
    { f: tid12(1070, 1960, [[1070, "ca. 1070|Byen blir til", BLA12, 1, 62], [1200, "ca. 1200|Gyda-pinnen", GRO12, -1, 0], [1248, "1248|Brann", ROD12, 2, 20], [1332, "1332|Brann", ROD12, 1, 18], [1476, "1476|Brann", ROD12, -1, 0], [1702, "1702|Brann", ROD12, 1, 0], [1955, "1955|Brann", ROD12, -1, -22]], { alt: "Tidslinje fra 1070 til 1960 med grunnleggingen av Bergen, Gyda-pinnen fra rundt 1200 og bybrannene i 1248, 1332, 1476, 1702 og 1955.", h: 212, m: 136 }), t: "Fem av brannene som har satt spor i bakken på Bryggen. Det finnes flere." },
    `### Hvorfor Bergen

Denne boka følger tekster som er skrevet i Bergen, om Bergen eller av folk som kom derfra, fra en pinne til to skriftspråk. Byen er valgt av en praktisk grunn: Her ligger tekstene i lag. Når litteraturhistorien krever det, reiser vi til Island, Telemark, Eidsvoll og København, og kommer tilbake.

Mens du leser, skal du holde fast ved ett spørsmål:

> **Hvem fikk skrive, og hvorfor kan vi lese det ennå?**

Hvert kapittel har et *funnkort*. Der står det hvem som skrev teksten, hvem den var til, og hvordan den har kommet fram til oss. Skriv av den siste linja, «Veien hit», i en egen liste. Den trenger du i siste kapittel, og der får du også svaret boka gir. Forsøk gjerne på ditt eget før det.

### Din egen tekst

Finn én gammel tekst fra ditt eget sted eller din egen familie, eldre enn deg selv. Det kan være et brev, en gravstein, en møteprotokoll, en oppskrift, et opprop, en avisnotis eller et skilt. Lokalhistoriske samlinger på biblioteket og nb.no (Nasjonalbiblioteket) er gode steder å lete. Spør den det gjelder før du bruker noe privat, og la opplysninger om levende mennesker bli hjemme.

Gjennom boka skriver du korte tekster til den: først et funnkort, så litt kontekst, en språkanalyse, en drøfting. Til slutt blir det en fagartikkel.`],
  del: [
    { navn: "Gyda sier", ferd: ["s12-kontekst"], km: "KM14215 KM14219", inn: [
      { f: pinne12("gya:sæhir:atþu:kakhæim", ["g", "y", "a", ":", "s", "æ", "h", "i", "r", ":", "a", "t", "þ", "u", ":", "k", "a", "k", "h", "æ", "i", "m"], { alt: "En kvist med innskriften gya : sæhir : at þu : kak hæim i runer. Under hver rune står bokstaven." }), t: "Gyda-pinnen. Runene er tegnet etter forskernes lesing, ikke skåret av etter originalen.", stor: true },
      `På kvisten står det *Gyða segir at þú gakk heim*. Slik blir det med vanlig norrøn rettskriving. Ord for ord betyr det «Gyda sier at du gå hjem», med ordren i den formen Gyda ville brukt om hun sto der selv: *gå hjem!*

Risteren skrev *gya* for *Gyða* og *sæhir* for *segir*. Runene hadde ingen rettskriving. Man skrev omtrent det man hørte. Kvisten har runer på en side til, men dem har ingen klart å tyde sikkert.`,
      { f: funn12(1, "Kvist fra Bryggen (N B149)", [["Skrevet", "kan være fra rundt 1200"], ["Av", "ukjent. Kanskje Gyda, kanskje noen andre"], ["Til", "ukjent, et «du»"], ["Språk", "norrønt, med runer"], ["Veien hit", "Den lå i bakken på Bryggen til den ble gravd fram etter brannen i 1955."]]), t: "Det første funnkortet." },
      `### Hva vet vi egentlig?

Du har kanskje alt laget deg en liten film. En mann sitter på et vertshus. Kona hjemme er sint. Et bud kommer med en pinne, og mannen gjemmer den i ermet mens de andre ler.

Alt dette er diktet til. Pinnen sier at en Gyda vil at noen skal gå hjem. Den sier ikke at «du» var mannen hennes, at han drakk, eller at hun var sint. Det kan ha vært en sønn, en tjener, en gjest eller en venn hun advarte.

Runeforskeren Kristel Zilmer har pekt på en gjetning til som er lett å overse: at Gyda fikk noen andre til å riste for seg. Den kommer av at hun er kvinne, og av at det står «Gyda sier» og ikke «jeg sier». Men mange runeristere omtaler seg selv i tredje person. På en pinne fra Trondheim står det: «Tora eier meg, og hun gjorde meg.»`,
      { tab: [["", "Gyda-pinnen"], ["Det står der", "Navnet Gyda, et «du», en ordre om å gå hjem"], ["Det kan sluttes", "Noen regnet med at mottakeren, eller en i nærheten, kunne lese runer"], ["Det er gjetning", "Ekteskap, vertshus, sinne, at en mann holdt kniven"]], t: "Tre nivåer. Hold dem fra hverandre når du skriver." },
      { regel: `- **Det teksten sier** kan du sitere.
- **Det du slutter** må du begrunne.
- **Det du gjetter** må du merke som gjetning, eller stryke.`, navn: "Tre nivåer i tolkningen" },
      `### Fire slags kontekst

*Kontekst* betyr sammenheng. En setning på seks ord har ikke stort med innhold i seg selv. Det vi legger rundt den, gjør at den begynner å si noe. Det finnes fire steder å hente kontekst fra:

- **Den som skrev:** livet, yrket, utdanningen, andre tekster fra samme hånd. For Gyda har vi ingenting her.
- **Litteraturen og andre tekster:** Hvordan pleide slike tekster å se ut? Flere brev fra Bryggen begynner med en fast hilsen. Gyda-pinnen har det ikke. Den er rett på sak.
- **Samfunnet:** lover, økonomi, religion, hendelser. Rundt 1200 var Bergen den viktigste byen i landet, med kongsgård, bispesete og handel, og mange levde av å gjøre avtaler med andre.
- **Vår egen tid:** hva vi reagerer på, og hvorfor. Vi synes pinnen ligner en tekstmelding. Det sier noe om pinnen, men også noe om oss.`,
      { les: "Fire pinner til", av: "Runeinnskrifter fra Bryggen, 1100- og 1200-tallet. Oversatt for boka.", tekst: `**Mun þú mik, man ek þik. Unn þú mér, ann ek þér.**
Husk du meg, jeg husker deg. Elsk du meg, jeg elsker deg. (N B465, ca. 1185)

**Guð gefi oss byr.**
Gud gi oss bør. (N B13. *Bør* er medvind.)

**Slíka vilda ek mína sem þú est.**
En slik som du er, ville jeg hatt til min. (N B192)

**Eysteinn á mik.**
Øystein eier meg. (N B1)`, dikt: true },
      { tenk: `Øystein-pinnen er et eiermerke. Hva slags ting tror du den satt på, og hva må du vite om samfunnet for å gjette godt?`, svar: `Eiermerker ble festet til varer, for eksempel sekker eller bunter som skulle på lager eller om bord. Da må du vite at Bryggen var en handelshavn, der varer fra mange eiere lå side om side. Konteksten gjør en setning på tre ord forståelig.` },
      `### Kontekst som forklarer, og kontekst som pynter

I en fagartikkel er det fristende å begynne med å vise at man har lest seg opp:

> Middelalderen varte i Norge fra rundt 1050 til 1537. Bergen var en stor by. Det var mange kirker der. Gyda-pinnen er fra Bryggen.

Alt stemmer, og ingenting hjelper. Leseren vet ikke mer om pinnen enn før. Prøv å stryke setningene én for én. Kan teksten tåle det, var de pynt.

Kontekst skal svare på et spørsmål teksten reiser. En trygg framgangsmåte har fire ledd:`,
      { f: merket12([["Gyda-pinnen er skrevet for en leser som visste nøyaktig hva det gjaldt.", "Påstand", BLA12], ["Den nevner verken hvem «du» er, hvor «hjem» er, eller hvorfor det haster.", "Detalj", OKER12], ["Pinnen er liten og kunne bæres med bud gjennom en by der avsender og mottaker trolig var noen få minutter fra hverandre.", "Kontekst", GRO12], ["Det som virker gåtefullt på oss, er altså ikke et mangelfullt brev. Det er et brev som aldri var ment for oss.", "Betydning", LIL12]]), t: "Fire ledd: påstand om teksten, detalj fra teksten, kontekst og betydning." },
      { eks: `Du skal bruke denne opplysningen i et avsnitt om pinnen N B465 («Husk du meg …»): *Den samme formelen, «elsk du meg, jeg elsker deg», står på flere pinner fra Bryggen.* Gjør den om fra pynt til forklaring.`, los: [
        `**Spør hva opplysningen kan forklare.** Når samme ordlyd går igjen, er den neppe funnet på av den ene risteren. Den var en formel, noe man kunne.`,
        `**Finn en detalj i teksten som peker samme vei.** Setningene er bygd likt to og to: *mun–man, unn–ann*. Slikt er lett å huske.`,
        `**Skriv påstanden først.** «Kjærlighetspinnen N B465 er trolig mer lik et vers enn en privat bekjennelse.»`,
        `**Avslutt med hva det betyr.** «Det gjør den ikke mindre ekte. Også i dag låner folk en sangtekst når de skal si noe vanskelig.»`] },
      { feil: `«Gyda var en sterk kvinne som ikke fant seg i at mannen drakk.»`, rett: `«Pinnen gir en kvinne ordet, og hun bruker det til å gi en ordre. Hvem hun ga den til, vet vi ikke.» Den første setningen forteller om en person vi har funnet på. Den andre sier noe om teksten, og sier fra hvor kunnskapen slutter.` },
      `### Skriv selv

Et kontekstavsnitt trenger sjelden mer enn 80–120 ord. Skriv påstanden først, og spar årstallene til de trengs. Kommer du til en opplysning du synes er interessant, men som ikke forklarer noe, så legg den i en fil for seg. Mange gode avsnitt i neste oppgave begynner der.`,
      { gjor: `Skriv funnkortet til din egen gamle tekst: *skrevet, av, til, språk, veien hit*. Skriv «ukjent» der du ikke vet, og ikke fyll ut med noe som virker rimelig. Skriv så ett avsnitt på rundt 100 ord med de fire leddene over.`, navn: "Din egen tekst: funnkortet" }
    ], oppg: [
      { grad: 1, sp: `Hvilket nivå hører påstanden til: *det står der*, *det kan sluttes* eller *gjetning*?

a) Gyda-pinnen inneholder en ordre.
b) Mottakeren hadde vært borte i flere dager.
c) Noen regnet med at pinnen ville bli lest.`, svar: `a) Det står der: *gakk heim* er en ordre. b) Gjetning. c) Det kan sluttes: Ellers var det ingen grunn til å riste den.` },
      { grad: 3, sp: `Les dette avsnittet, og stryk alt som er pynt:

*Tora-merket er formet som et kors. Middelalderen var en lang periode. På korset står det «Tora eier meg». Det var kaldt i husene om vinteren. Eiermerker ble brukt på varer, og merket kan derfor tyde på at Tora hadde noe hun ville holde fra andres.*

Hva er detalj, og hva er kontekst i det som står igjen?`, svar: `Stryk «Middelalderen var en lang periode» og «Det var kaldt i husene om vinteren». Detaljer: formen og innskriften. Kontekst: at eiermerker ble brukt på varer. Betydningen er at Tora trolig eide noe som måtte skilles fra andres. Ordene «kan tyde på» viser at det er en slutning.` },
      { grad: 4, sp: `Kristel Zilmer skriver at forskere gjerne regner med at mannen sto bak når det står et mannsnavn på et eiermerke, men er mer usikre når det står et kvinnenavn. Drøft kort: Hvorfor er dette et problem for den som vil vite hvem som kunne skrive i middelalderen?`, svar: `Et svar bør ha med at forskerne da finner det de ventet å finne. Bruker de ulike krav til bevis for menn og kvinner, vil resultatet vise færre skrivende kvinner uansett hva pinnene sier. Samtidig er det sant at et navn på et merke ikke beviser at eieren selv ristet det, og det gjelder menn også. En rimelig konklusjon er at det samme kravet må gjelde for alle, og at svaret da oftere blir «vi vet ikke».` },
      { grad: 5, sp: `Lag to avsnitt om pinnen N B13, «Gud gi oss bør», hvert på 60–100 ord. I det første skal konteksten være samfunnet, i det andre vår egen tid. Vis med ett eksempel hvordan betydningen endrer seg.`, svar: `Eksempel på det første: Innskriften er en bønn, og den gjelder noe helt praktisk. En by som levde av seilskip, kunne ligge stille i dagevis hvis vinden sto feil vei. Ordet *oss* viser at flere var avhengige av den samme vinden. Eksempel på det andre: For oss er bønnen nesten poetisk, fordi få av oss trenger vind for å komme på jobb. Det alvorlige i den må vi tenke oss til. Se etter at du har en detalj fra teksten i begge avsnittene (*oss*, *gi*, *bør*), og at konteksten forklarer noe.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Tore mangler øl", ferd: ["s12-retorisk-situasjon"], km: "KM14222 KM14215", inn: [
      `Gyda-pinnen er for kort til at vi kan si stort om situasjonen. Hundre år senere skrev en mann et langt brev på en firkantet pinne, med runer på alle fire sidene. Han het Tore og ble kalt Fager, det vil si *den vakre*. Brevet gikk til kompanjongen hans, Havgrim.`,
      { f: vers12(`Hafgrími, félaga sínum, sendir Þórir Fagr kveðju Guðs ok sína, sannan félagskap ok vináttu.

Mart skortir mik, félagi! Ekki er mungátit, eingi fiskarnir. Vil ek at þú vitir, en eigi kref þú.

Bið bóndann koma suðr til vár ok sjá hvat oss líðr. Eggja hann til, en kref þú einskis hluta mér, ok eigi lát þú Þorstein Lang vita.

Send mér hanzka nǫkkura. Ef Sigríðr þarf nǫkkurs, þá bjóð henni.

Heit þú mér ekki vetta hýð válaði.`, `Til Havgrim, kompanjongen sin, sender Tore Fager Guds hilsen og sin egen, sant kompaniskap og vennskap.

Det er mye jeg mangler, kompanjong! Det er ikke noe øl, og ikke noen fisk. Jeg vil at du skal vite det, men ikke still krav.

Be bonden komme sørover til oss og se hvordan vi har det. Egg ham til det, men krev ikke noe av meg, og la ikke Torstein Lange få vite det.

Send meg noen hansker. Hvis Sigrid trenger noe, så by henne det.

Lov meg at du ikke slår meg fordi jeg er fattig.`, ["Norrønt (normalisert)", "Oversatt for boka"]), t: "Brevet fra Tore Fager til Havgrim (N 648), tidlig på 1300-tallet. Den siste setningen er usikker, og forskerne leser den ulikt.", stor: true },
      `Språket kjenner vi igjen i glimt: *vil ek at þú vitir* er «vil eg at du veit», *send mér hanzka* er «send meg hansker». I kapittel 4 ser vi på hva som skjedde på veien fra *ek* til *jeg*. Her skal vi spørre hva brevet gjør.

### Fem deler

Den *retoriske situasjonen* er alt som påvirker hva som kan sies, og hvordan det blir forstått. Du kjenner den fra VG1 og kan beskrive den med fem deler:`,
      { f: situasjon12("Brevet fra|Tore Fager", [["Avsender", "Tore, i knipe,|med mest å tape"], ["Mottaker", "Havgrim, som har|penger i handelen"], ["Formål", "å få hjelp uten|å få skylda"], ["Anledning", "øl og fisk er|sluppet opp"], ["Kanal", "runer på en pinne med fire sider,|sendt med bud"]]), t: "Noe av dette står i brevet. Noe er sluttet ut fra det, blant annet at de to delte økonomi: Norrønt *félagi* er en man legger penger sammen med." },
      `Delene er lette å ramse opp. Det interessante er hvordan de drar i hverandre. Tore må innrømme at det går dårlig, ellers får han ingen hjelp. Samtidig må han hindre at Havgrim krever å få pengene sine igjen. Derfor sier han det samme på tre måter: *still ikke krav*, *krev ikke noe av meg*, *lov meg …*. Den som gjentar en bønn tre ganger, regner med å få nei.

Se også på rekkefølgen. Først Guds hilsen og vennskapet. Så problemet. Så bonden, som skal komme og se med egne øyne. Så en mann som ikke må få vite noe. Hanskene kommer til slutt, som om alt annet var ordnet.`,
      { visste: `Ordet *félagi* er sammensatt av *fé* (gods, penger) og en form av *leggja* (legge). En *felage* er altså «en som legger penger sammen» med deg. Det engelske *fellow* er lånt fra det samme norrøne ordet. Vennskapet kom til senere.` },
      `### Problem, publikum og tvang

På 1960-tallet foreslo den amerikanske retorikkforskeren Lloyd F. Bitzer en skarpere måte å se det på. Han mente at en retorisk situasjon oppstår når noe er galt, og når ord kan gjøre noe med det. Han brukte tre begreper:`,
      { tab: [["Begrep", "Spørsmål", "I brevet til Tore"], ["**Påtrengende problem**", "Hva er galt, og kan ord rette på det?", "Varene er borte, og kreditoren kan bli sint."], ["**Retorisk publikum**", "Hvem kan faktisk gjøre noe?", "Havgrim. Torstein Lange kunne kanskje også, men skal ikke vite det."], ["**Tvingende omstendig\u00adheter**", "Hva begrenser eller hjelper avsenderen?", "Avstand, en liten skriveflate, gjeld, vennskap, en kristen hilseform."]] },
      `Legg merke til *retorisk publikum*. Det er ikke alle som hører på. Det er de som kan endre noe. Skriver du et innlegg om skolebussen, er medelevene dine lesere, men fylkeskommunen er det retoriske publikummet. Blander du dem sammen, skriver du et innlegg som får mange hjerter og ingen buss.

Det gamle ordet *kairos* betyr det rette øyeblikket. Et brev om manglende øl er helt uinteressant en måned for seint. Da er enten ølet kommet eller vennskapet over.`,
      { regel: `**Avsender, mottaker, formål, anledning, kanal** beskriver situasjonen.
**Problem, publikum, omstendigheter** forklarer hvorfor den krever ord.
Bruk dem bare når de forklarer et valg i teksten.`, navn: "Den retoriske situasjonen" },
      `### Samme knipe i dag

Situasjoner av dette slaget har ikke forsvunnet. Denne e-posten er skrevet til boka:`,
      { f: brev12(`Hei Ingrid,

håper alt er bra med deg og ungene! Jeg skriver fordi jeg vil være åpen om tallene for mars før du ser dem selv. Vi har solgt mindre enn vi trodde, og lageret er nesten tomt. Det skyldes i hovedsak leverandøren.

Jeg håper vi kan ta dette med ro og ikke begynne å snakke om tilbakebetaling nå. Kunne du få faren din til å ta turen innom butikken? Jeg tror han ville forstått det når han så det. Fint om du ikke nevner det for Karsten ennå.

PS: Har du fremdeles den drillen?`, { topp: "Emne: Litt om mars", hils: "Hilsen Jonas" }), t: "Oppdiktet e-post, laget etter mønster av runebrevet." },
      `Grepene er de samme: vennlighet først, dårlig nytt pakket inn, en tredjeperson som skal komme og se, en som ikke må få vite det, og en liten bønn til slutt. Ulikhetene er minst like nyttige. Jonas forklarer og legger skylda på leverandøren. Tore gir ingen forklaring i det hele tatt. Han ber om nåde, og nevner Gud før seg selv.

Når du sammenligner en gammel og en ny tekst, trenger du begge deler. Bare likheter gir setningen «mennesker er like til alle tider», som er for stor til å være sann. Bare ulikheter gir «alt var annerledes før», og den er for lat.`,
      { eks: `Hvordan skriver du om den retoriske situasjonen uten å lage en liste? Gjør disse notatene om til et avsnitt: *avsender: Tore. mottaker: Havgrim. problem: tomt for varer. omstendighet: gjeld.*`, los: [
        `**Start med valget i teksten.** Det mest påfallende er at Tore ber om ikke å bli krevd, flere ganger.`,
        `**Bruk situasjonen som forklaring.** «Tore har et problem som ikke kan løses uten Havgrim, men Havgrim er også den som kan gjøre det verre.»`,
        `**Vis det i teksten.** «Derfor følges hver opplysning av en bønn: *Vil ek at þú vitir, en eigi kref þú.*»`,
        `**Si hva det fører til.** «Brevet blir et forsøk på å gi fra seg informasjon uten å gi fra seg kontrollen.»`] },
      { feil: `«Avsenderen er Tore, mottakeren er Havgrim, formålet er å få hansker, og kanalen er en pinne.»`, rett: `Alt er riktig bortsett fra at formålet er større enn hanskene, men setningen forklarer ingenting. Velg én del, og vis hva den gjorde med ordene.` },
      { gjor: `Skriv en melding på høyst 80 ord der du må fortelle om noe som har gått galt, til en som både kan hjelpe deg og bli sint. Bytt så med en medelev. Leseren skriver ned problemet, publikummet og den sterkeste omstendigheten. Stemmer det med det du hadde tenkt?`, navn: "En vanskelig melding" }
    ], oppg: [
      { grad: 2, sp: `Finn det stedet i brevet der Tore prøver å styre hvem som får vite hva. Hvem er mennesket det gjelder, og hva kan vi si om ham?`, svar: `«La ikke Torstein Lange få vite det.» Vi kan si at Tore mente det ville være til skade for ham om Torstein fikk vite hvordan det sto til. Hvem Torstein var, og hvorfor det var farlig, står det ikke noe om. Det blir gjetning.` },
      { grad: 3, sp: `Hvem er det *retoriske publikummet* i disse situasjonene?

a) Et leserinnlegg om at svømmehallen ikke må legges ned, trykt i lokalavisa uka før budsjettmøtet.
b) En plakat i garderoben om å henge opp våte klær.
c) En tale i retten der forsvareren ber om en mildere straff.`, svar: `a) Kommunestyret, som vedtar budsjettet. Andre lesere er viktige først og fremst fordi de kan påvirke politikerne. b) De som bruker garderoben. c) Dommerne, selv om salen er full av andre tilhørere.` },
      { grad: 4, sp: `Tore ber bonden komme «og se hvordan vi har det». Hvorfor kan det være et sterkere middel enn å beskrive nøden i brevet? Bruk minst ett av begrepene *etos*, *patos* og *logos*.`, svar: `En som har sett det selv, er et bevis utenfra (logos), og det han forteller, blir trodd fordi han ikke er Tore (etos). Synet av tomme lagre vekker også medfølelse (patos) på en måte som en opplisting på en pinne ikke gjør. Tore bruker altså en annens troverdighet fordi hans egen er svekket.` },
      { grad: 5, sp: `Skriv svaret fra Havgrim, 80–120 ord, på dagens norsk. Bestem deg på forhånd for om han vil hjelpe eller ikke. Skriv så tre setninger om hvordan Tores brev har gjort noen svar vanskeligere å gi.`, svar: `Vurder svaret ditt slik: Svarer Havgrim på alle kravene (bonden, Torstein, hanskene, Sigrid, løftet)? Merkes det hva han vil, uten at han sier det rett ut? Kommentaren bør vise at Tore har stengt noen veier: Havgrim kan ikke be om penger uten å bryte det han er bedt om tre ganger, og han kan ikke fortelle det til Torstein uten å svike et vennskap som er nevnt i første setning.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Åtte hundre år på ett ark", ferd: [], km: "KM14216 KM14217", inn: [
      `En litteraturhistorie er en måte å rydde på. Vi deler tida i perioder og gir dem navn, slik at en salme fra 1678 og en komedie fra 1723 ikke havner i samme skuff. Navnene er satt på etterpå. Dorothe Engelbretsdatter visste ikke at hun levde i barokken.`,
      { f: perioder12, t: "Periodene i denne boka. Grensene er omtrentlige, og de overlapper." },
      { tab: [["Periode", "Hva som var viktig", "I denne boka"], ["**Norrøn tid** ca. 700–1350", "ætt, ære, skjebne, etter hvert kristendom", "Edda-dikt, sagaer, Kongespeilet, runebrev"], ["**Renessanse** 1500-tallet", "reformasjon, historie, antikken, kunnskap om landet", "dagboka til Absalon Pederssøn Beyer"], ["**Barokk** 1600-tallet", "kontraster, død og evighet, praktfull form", "Dorothe Engelbretsdatter og Petter Dass"], ["**Opplysnings\u00adtid** 1700-tallet", "fornuft, nytte, latter som skal lære oss noe", "Ludvig Holberg"], ["**Romantikk** ca. 1800–1850", "følelse, natur, geniet, etter hvert nasjonen", "Wergeland, Welhaven, J.C. Dahl, Collett"]], t: "Folkediktningen passer ikke inn i noen av rutene. Visene og eventyrene ble fortalt gjennom flere av periodene, og de fleste ble skrevet ned på 1800-tallet." },
      `### Hvorfor vi trenger dem, og når de er i veien

En periode er et sett med forventninger. Når vi vet at barokkens diktere likte motsetninger, legger vi merke til at Dorothe Engelbretsdatter setter lys mot mørke, og vi ser at hun ikke var alene om det. Da har perioden hjulpet oss.

Men den kan også gjøre oss late. «Diktet er barokt, derfor er det kontraster i det» er en runddans. Vi kaller det jo barokt fordi det har kontraster. Og ingen skriver for å passe inn i en lærebok. Holberg regnes som en av opplysningstidas store forfattere, og han skrev komedier som bruker figurer fra det gamle Roma.

Bruk derfor perioden som et spørsmål: *Er dette typisk for tida, eller er det noe som stikker seg ut?* Begge svarene gir deg noe å skrive om.`,
      `### Slik har tekstene kommet fram til oss

Av alt som er skrevet, er det meste borte. En tekst fra 1200-tallet kan ha nådd oss på tre måter:`,
      { tab: [["Vei", "Eksempel", "Spør om"], ["**Originalen er bevart**", "Gyda-pinnen, den eneste av sitt slag", "Kan vi lese den riktig? Hva mangler?"], ["**Avskrift**", "Sagaene. De eldste håndskriftene er nesten alltid kopier av noe eldre.", "Hva har avskriveren endret, gjettet eller rettet?"], ["**Trykt utgave**", "Dagboka til Beyer, først trykt i sin helhet i 1858, nesten tre hundre år etter at den ble skrevet", "Hvem trykte den, når, og hvorfor da?"]], t: "Alle de tre veiene brukes i denne boka." },
      `Holberg visste godt hva som skjer når tekster skrives av. I et av de korte essayene sine fra 1748, som han kalte *epistler* (brev), sammenligner han trykte bøker med dem som må skrives av for hånd: *«ligesaa mange Copiister, saa mange Skrive-Feil»*. Like mange skrivefeil som avskrivere, altså, og det var nok lavt regnet.

En avskrift på 1200-tallet kunne være bestilt av en konge, betalt av et kloster eller laget av en som var redd for at noe skulle bli glemt. Den som betaler for skinnet, bestemmer ofte hva som skal stå på det. Husk det når du leser om konger i neste kapittel.`,
      { tenk: `Dagboka til Beyer ble trykt i sin helhet i 1858. Hva kan ha gjort at folk i Norge var interessert i den akkurat da?`, svar: `Norge hadde vært et eget land med egen grunnlov siden 1814, og på 1840- og 1850-tallet samlet og trykte man mye som kunne fortelle om landets egen historie: sagaer, folkeviser, eventyr, gamle dokumenter. En dagbok fra landets største by på 1500-tallet passet godt inn. Konteksten rundt trykkingen er altså en annen enn konteksten rundt skrivingen.` },
      { regel: `Spør om **to tidspunkter**: når teksten ble skrevet, og når den utgaven du leser, ble laget.
Begge har en avsender med en hensikt.`, navn: "To tidspunkter" },
      { eks: `Du leser en folkevise i ei bok fra 1853. Under står det «fra middelalderen, etter en sanger i Telemark». Hvilken periode hører visa til?`, los: [
        `**Skill mellom tre tidspunkter.** Når ble visa laget? Når ble den sunget for samleren? Når ble den trykt?`,
        `**Se hva som er sikkert.** Trykkeåret er sikkert. Sangeren levde på 1800-tallet. Alderen på visa er en slutning som samleren har trukket.`,
        `**Se etter grunnen til slutningen.** Samleren kan bygge på språket, på lignende viser i andre land eller på motivet. Han kan også ha ønsket at den skulle være gammel.`,
        `**Skriv det presist.** «Visa, som trolig har røtter i middelalderen, er kjent i den formen en sanger i Telemark brukte på 1800-tallet.»`] },
      { gjor: `Sett din egen tekst inn på tidslinja over. Skriv to setninger: én om når den ble laget, og én om hvordan den har overlevd til du fikk tak i den. Noter hvem som tok vare på den, hvis noen gjorde det.`, navn: "Din egen tekst: to tidspunkter" }
    ], oppg: [
      { grad: 1, sp: `Hvilken periode hører beskrivelsen til?

a) Følelser, natur og det geniale mennesket.
b) Ætt, ære og skjebne.
c) Latter som skal lære oss noe, og tro på fornuften.`, svar: `a) Romantikken. b) Norrøn tid. c) Opplysningstida.` },
      { grad: 3, sp: `En medelev skriver: *«Siden diktet er fra 1600-tallet, handler det om døden.»* Hva er galt med tankegangen, og hvordan kan setningen reddes?`, svar: `Perioden kan ikke bevise hva et enkelt dikt handler om. Det må vises i teksten. En bedre setning: «Diktet dveler ved døden, slik mange dikt fra 1600-tallet gjør, og det kommer fram i …» Da kommer funnet fra teksten, og perioden forklarer det.` },
      { grad: 4, sp: `Holberg skrev i 1748 om skrivefeil i håndskrevne bøker. I dag kopierer vi digitalt, uten skrivefeil. Er problemet borte? Skriv et kort svar med ett argument for og ett mot.`, svar: `For: En digital kopi er lik originalen, tegn for tegn, og vi kan ofte finne originalen og sammenligne. Mot: Digitale tekster blir klippet, forkortet, oversatt og gjenfortalt, gjerne uten kilde, og en feil kan spre seg fortere enn noen avskriver kunne. I tillegg kan filformater og nettsteder forsvinne. En rimelig konklusjon er at skrivefeilene er borte, men at spørsmålet «hvem har endret noe på veien?» er like nyttig.` }
    ] },
    { navn: "Test deg selv: to pinner til", km: "KM14219 KM14222", inn: [
      `Hvert kapittel slutter med noe du ikke har sett før. Her er to tekster. Les dem først, og les så rådene under.`,
      { les: "Pinnen fra Lom", av: "Gjenfortalt etter forskernes lesing. 1200- eller 1300-tallet", tekst: `I Lom i Gudbrandsdalen ble det funnet en runepinne nede i golvet i stavkirken, på den siden der kvinnene sto. En mann som heter Håvard, hilser en kvinne. Han ber henne tenke over ekteskapsplanene sine og heller gifte seg med ham.

På det stedet der navnet hennes sto, har noen spikket vekk runene. Navnet er trolig Gudny eller Gunnhild.` },
      { f: ark12(560, 96, p12("M8 34Q120 20 260 28T548 26V74Q400 84 260 78T8 82z", "#c9a06a", "#7d5a2f", 2) + runer12("hauarþr", 26, 38, 30, "#2c1c10", 2.6)[0] + runer12("sendir", 170, 38, 30, "#2c1c10", 2.6)[0] + p12("M300 32Q360 48 420 31L426 52Q360 72 296 54z", "#ecd8af", "#a77d47", 1.6) + p12("M312 42l18 7M342 48l18 4M374 49l18 -5M402 42l12 -5", "none", "#a77d47", 1.6) + runer12("guþs", 446, 36, 30, "#2c1c10", 2.6)[0], "Skisse av en runepinne der et felt midt på er spikket rent."), t: "Skisse. Slik kan en pinne med et bortskåret navn se ut." },
      { les: "Vokstavla fra Bryggen", av: "N B368, trolig 1160-årene. Oversatt for boka", tekst: `Dette vil jeg be deg om, at du forlater den flokken. Skjær et brev til søsteren til Olav Hettusvein. Hun er i Bergen, i nonneklosteret. Søk råd hos henne og hos frendene dine når du vil bli forlikt.` },
      `Vokstavler var trebrett med et lag voks som man skrev i og glattet ut igjen. Disse runene er skåret i selve treet, så brevet kan ha ligget gjemt under voksen med noe hverdagslig skrevet oppå. Olav Hettusvein er trolig Olav Ugjæva, som en gruppe opprørere tok til konge i borgerkrigstida på 1160-tallet. *Flokk* er her en slik væpnet gruppe.

### Når teksten er ukjent

1. **Les hele teksten før du slår opp noe.** Skriv ned det du legger merke til, også det som virker rart.
2. **Skriv opp hva som er sikkert.** Hvem er nevnt? Hva blir noen bedt om å gjøre?
3. **Finn det som krever forklaring.** I brevet på vokstavla er det påfallende at en mann i et opprør blir bedt om å skrive til en nonne.
4. **Hent kontekst bare til det.** Klostrene var steder der det fantes folk som kunne lese og skrive, og en søster av opprørernes konge kunne kjenne begge sider.
5. **Si hvor sikkert det er.** Bruk ord som *trolig*, *kan ha* og *vi vet ikke*, men ikke i annenhver setning.

Her er begynnelsen på et svar, skrevet for boka:`,
      { f: merk12(`Brevet på vokstavla er farlig. [1] Det ber mottakeren forlate opprørerne, og det sier at han skal *skjære et brev* til en kvinne i et kloster. [2] Rådet forutsetter at hun kan få lest runer, enten av seg selv eller av noen hun stoler på. [3]

Det er lett å tenke at en nonne levde utenfor politikken. [4] Her er hun den som skal gi råd om et forlik i en borgerkrig. Olav Hettusvein var trolig opprørernes konge, og søsteren hans hadde derfor grunn til å følge med. [5]`, ["Påstand først, kort og klar.", "To detaljer fra teksten. Den ene er sitert i oversettelse.", "En slutning som sier fra hva den bygger på.", "En vanlig forestilling som teksten utfordrer.", "Kontekst som forklarer hvorfor akkurat hun blir spurt. «Trolig» står der det trengs, én gang."], { tittel: "Utdrag av et svar" }), t: "Svaret er drøyt 80 ord langt og bruker to opplysninger om samfunnet. Begge forklarer noe." },
      { les: "Hvem kunne lese en pinne?", av: "Kort fagtekst, skrevet for boka", tekst: `Vi har ingen tall for hvor mange som kunne lese i Bergen på 1200-tallet. Ingen telte. Det vi har, er spor, og de peker i litt ulike retninger.

Det første sporet er mengden. Over 650 runeinnskrifter fra én by tyder på at runer var noe folk brukte, og ikke noe de beundret på avstand. Det andre sporet er kvaliteten. Mange pinner har feil, glemte runer og rekker av tegn som ikke gir mening. Noen av dem kan være skriveøvelser. Den som øver, har tenkt å bruke det til noe.

Det tredje sporet er innholdet. Ingen skjærer «Tora eier meg» på et merke hvis alle i nærheten bare ser streker. Et eiermerke forutsetter at fremmede kan lese det, eller i det minste kjenne igjen navnet.

Mot dette står at de fleste nordmenn bodde på gårder, og at vi har få funn derfra. Tre er dessuten borte de fleste steder. Vi vet altså noe om byen og om kirkene, og ganske lite om resten. Det er et svar det også.` },
      `Fagteksten sier hele tida hva den bygger på. Det gjorde ikke dette svaret, som handlet om vokstavla: *«På 1100-tallet var det borgerkrig i Norge. Det var mange konger. Runer er en gammel skrift som ble brukt av vikingene.»* Tre setninger, og ingen av dem har rørt teksten ennå. Den siste er i tillegg misvisende, for nettopp Bryggen viser at runer var i vanlig bruk lenge etter vikingtida.

Forskjellen på de to svarene er ikke at det ene har lest mer. Begge vet at det var borgerkrig. Det første bruker det til å forklare hvorfor et råd måtte gjemmes under voks. Det andre bruker det til å komme i gang.

Løs oppgavene uten å bla tilbake.`
    ], oppg: [
      { grad: 1, sp: `Skriv funnkortet til Lom-pinnen med linjene *skrevet, av, til, veien hit*.`, svar: `Skrevet: 1200- eller 1300-tallet. Av: en mann som heter Håvard (han kan ha ristet selv eller fått hjelp). Til: en kvinne, trolig Gudny eller Gunnhild. Veien hit: Den lå i golvet i stavkirken til den ble funnet flere hundre år senere.` },
      { grad: 2, sp: `Sorter i de tre nivåene *står der*, *kan sluttes*, *gjetning*:

a) Kvinnen vurderte en annen.
b) Navnet er skåret bort med vilje.
c) Hun skammet seg.`, svar: `a) Står der, eller så godt som: Han ber henne tenke over planene sine og heller velge ham. b) Kan sluttes: Bare det ene stedet er spikket vekk. c) Gjetning. Hun kan ha vært redd, irritert, forsiktig eller noe helt annet, og vi vet ikke sikkert at det var hun som gjorde det.` },
      { grad: 3, sp: `Beskriv den retoriske situasjonen for Lom-pinnen med Bitzers tre begreper.`, svar: `Påtrengende problem: Kvinnen er i ferd med å gifte seg med en annen, og ord kan ennå endre det. Retorisk publikum: kvinnen selv, siden hun blir bedt om å ombestemme seg. I middelalderen kunne slekta også ha noe å si, men den blir ikke tiltalt i det vi har fått gjengitt. Tvingende omstendigheter: tida er knapp, saken er følsom, og pinnen kan bli lest av feil person.` },
      { grad: 3, sp: `Brevet på vokstavla kan ha ligget skjult under voks. Hvilken del av den retoriske situasjonen gjelder det, og hva røper det om resten av situasjonen?`, svar: `Det gjelder kanalen. En skjult kanal tyder på at avsenderen regnet med uønskede lesere, altså at det var farlig både å gi og å få dette rådet. Kanalen forteller dermed noe om de tvingende omstendighetene: Mottakeren var omgitt av folk som ikke måtte få vite at noen ba ham gå.` },
      { grad: 4, sp: `Skriv et avsnitt på 90–130 ord der du bruker kontekst til å forklare hvorfor det var viktig hvem som så denne pinnen. Bruk de fire leddene påstand, detalj, kontekst og betydning.`, svar: `Eksempel: Pinnen fra Lom har minst to lesere, og bare den ene var ønsket. Det ser vi av at navnet til kvinnen er skåret vekk, mens resten av teksten står igjen. Et ekteskap i middelalderen var også en avtale mellom to slekter, og et frieri til en kvinne som var i ferd med å bli lovet bort, kunne bli en alvorlig sak. Den som fjernet navnet, fjernet altså ikke kjærligheten, men beviset. For oss er resultatet nesten omvendt. Hullet i pinnen er det vi legger merke til først, og det forteller at teksten ble lest av en som forstod hva den kunne føre til.` },
      { grad: 5, sp: `*«Middelalderens skriftkultur var for prester og konger.»* Drøft påstanden i en kort tekst på 200–250 ord. Bruk minst tre tekster fra dette kapitlet, og ta med ett argument som støtter påstanden.`, svar: `Se etter dette i svaret: 1) Påstanden har noe for seg. Bøker på skinn var dyre, og de fleste av dem ble laget for kirken, kongen og rike folk. 2) Runepinnene viser en annen skriftbruk: Tore skriver om øl og hansker, Øystein merker varer, Gyda sender en beskjed. Vokstavla kan brukes begge veier: Den er politikk på høyt nivå, men den er skrevet med runer, og en kvinne skal svare. 3) Et forbehold: Vi vet ofte ikke hvem som holdt kniven, og Bergen var en by. Funnene sier mindre om hvordan det var i en dal på innlandet, men Lom-pinnen er et eksempel derfra. 4) En konklusjon som er nyansert, for eksempel at skriftkulturen besto av minst to lag, og at bare det ene lenge var kjent.` }
    ] }
  ],
  sam: ["Kontekst er det som ligger rundt teksten: den som skrev, andre tekster, samfunnet og vår egen tid.", "Kontekst skal forklare noe i teksten. Kan den strykes uten tap, er den pynt.", "Skill mellom det teksten sier, det du kan slutte, og det du gjetter.", "Den retoriske situasjonen er avsender, mottaker, formål, anledning og kanal. Bitzer spør etter problemet, publikummet og omstendighetene.", "Perioder er navn vi har satt på etterpå. Spør når teksten ble til, og når utgaven du leser, ble laget."],
  samf: kjede12("Fra detalj til betydning", [["Påstand", "hva du mener|om teksten", BLA12], ["Detalj", "sitat eller trekk|som viser det", OKER12], ["Kontekst", "det som|forklarer", GRO12], ["Betydning", "hva vi forstår|nå", LIL12]])
};

bok("norsk-12", { navn: "Norsk VG2", under: "Lag på lag", fag: ["lesing", "skriving"], trinn: 12, sett: ["norsk-vg2"], tegn: [],
  om: "Rundt år 1200 ristet noen seks ord på en kvist i Bergen: Gyda sier at du skal gå hjem. Vi vet ikke hvem Gyda var. Vi vet ikke om du gikk.\n\nHvem fikk skrive, og hvorfor kan vi lese det ennå? Boka følger tekster fra én by gjennom åtte hundre år, fra runepinner og skinnbøker til taler, romaner og to norske skriftspråk. Underveis lærer du å lese dem i original og å skrive fagartikler om dem.",
  forside: forside12,
  bruk: `**Boka følger ett spørsmål: hvem fikk skrive, og hvorfor kan vi lese det ennå?** Kapitlene henger sammen, men du kan slå opp i dem hver for seg.

**Bergen er ekte, og det er de gamle tekstene også.** De er gjengitt med den rettskrivingen kilden har, og kilden står ved siden av. Noen lange tekster er kortet ned. Da står det […]. Norrøn tekst er stort sett normalisert, det vil si skrevet etter samme rettskriving. Der det står «oversatt for boka», er oversettelsen laget til denne boka.

**Fagartiklene, svarene, e-postene, samtalene og de moderne tekstene er skrevet for boka,** og personene i dem er oppdiktet. Det står ved hver av dem.

**«Test deg selv»** står til slutt i hvert kapittel, med en ukjent tekst og oppgaver som blander det du har lært. Prøv uten å bla tilbake.

**Nynorsk** møter du gjennom hele boka, og kapittel 11 er et samlet opplegg for deg som har nynorsk som sidemål. Har du nynorsk som hovedmål, kan du snu rekkefølgen og bruke tabellene den andre veien.

**Oppgavene** er merket med fem grader. På de øverste finnes det ofte flere gode svar. Da viser fasiten et forslag og hva som gjør det godt.`,
  ord: {
    "aktiv": "setning der den som handler, er subjekt",
    "anførselstegn": "tegnene « og » rundt sitater og titler på korte verk",
    "avskrift": "tekst som er skrevet av for hånd etter en annen",
    "avveining": "delen av en drøfting der argumentene veies mot hverandre",
    "barokk": "periode på 1600-tallet med kraftige bilder, kontraster og tanker om at alt jordisk forgår",
    "belegg": "sitat eller detalj fra teksten som støtter det du påstår",
    "besjeling": "når dyr, ting eller natur får menneskelige følelser eller tanker",
    "bokmål": "det ene av de to norske skriftspråkene. Vokste fram av dansk gjennom gradvis fornorsking",
    "bokstavrim": "når trykktunge ord begynner på samme lyd",
    "dativ": "kasus som i norrønt blant annet viste hvem noe ble gitt til. Finnes i noen dialekter",
    "dialekt": "talemålet på et sted eller i et område",
    "diftong": "to vokaler som uttales i samme stavelse, som i stein og høy",
    "domenetap": "når et språk slutter å bli brukt på et område, for eksempel i forskning",
    "drøfte": "veie minst to syn mot hverandre og komme fram til noe",
    "etos": "troverdigheten til avsenderen",
    "eufemisme": "mildt ord som brukes i stedet for et ubehagelig",
    "fagartikkel": "saklig tekst som svarer på et faglig spørsmål med forklaring, belegg og drøfting",
    "fellestida": "tida 1536–1814, da Danmark og Norge ble styrt sammen og hadde felles skriftspråk",
    "folkeeventyr": "oppdiktet fortelling som gikk fra munn til munn før den ble skrevet ned",
    "folkevise": "gammel sang uten kjent forfatter, overlevert muntlig",
    "forbehold": "ord som viser at du ikke er helt sikker",
    "fornorsking": "politikk som skulle få samer og kvener til å bli norske. Brukes også om å gjøre dansk skrift mer norsk",
    "genitiv": "kasus som viser hvem som eier noe",
    "humanisme": "her: studiet av antikke tekster og språk i renessansen",
    "innskrift": "tekst som er ristet eller hugget i noe hardt",
    "ironi": "når det som blir sagt, tydelig ikke er det som blir ment",
    "jamstilling": "at bokmål og nynorsk har samme rettigheter",
    "kairos": "det rette øyeblikket å si noe på",
    "kasus": "bøyning som viser hvilken oppgave ordet har i setningen",
    "kenning": "omskriving med to ledd i norrøn diktning, der noe kalles noe annet",
    "kolon": "tegnet : som varsler en forklaring, en liste eller et sitat",
    "komedie": "skuespill som skal få folk til å le, og som ofte gjør narr av en svakhet",
    "kontekst": "sammenhengen rundt en tekst: den som skrev, andre tekster, samfunnet og leserens egen tid",
    "landsmål": "navnet Aasen brukte på skriftspråket sitt. Heter nynorsk fra 1929",
    "logos": "argumenter og bevis som appellerer til fornuften",
    "målform": "bokmål eller nynorsk",
    "nasjonalromantikk": "retning på 1800-tallet som lette etter det særegne ved folket i natur, bygdeliv og folkediktning",
    "norrønt": "språket i Norge og på Island fra rundt 700 til 1350",
    "nynorsk": "det ene av de to norske skriftspråkene. Bygger på dialektene",
    "omkved": "linje som gjentas i hvert vers i en folkevise",
    "opplysningstid": "periode på 1700-tallet som satte fornuft, kunnskap og nytte høyt",
    "partisipp": "verbformen etter har og er, som i skrevet og kastet",
    "passiv": "setning der den eller det som blir utsatt for noe, er subjekt",
    "patos": "det i en tekst som vekker følelser hos mottakeren",
    "petisjon": "skriftlig krav som mange undertegner",
    "renessanse": "periode på 1500-tallet da lærde vendte tilbake til antikken",
    "replikk": "det en person sier i et skuespill eller en fortelling",
    "retorisk publikum": "de mottakerne som faktisk kan gjøre noe med problemet",
    "retorisk situasjon": "alt rundt en ytring som påvirker hva som kan sies og hvordan det blir forstått",
    "riksmål": "navnet på det dansk-norske skriftspråket før 1929. Kalles bokmål etterpå",
    "romantikk": "periode fra rundt 1800 som satte følelser, fantasi og natur høyt",
    "runer": "skrifttegn med rette streker, laget for å ristes i tre, bein og stein",
    "sagastil": "knapp og saklig fortellemåte der følelser vises gjennom handling og replikker",
    "samnorsk": "det felles skriftspråket bokmål og nynorsk skulle smelte sammen til",
    "samsvar": "at et ord får form etter ordet det hører til, som boka er skriven",
    "semikolon": "tegnet ; mellom to helsetninger som hører tett sammen",
    "sidemål": "den målformen du ikke har som hovedmål",
    "skald": "dikter i norrøn tid",
    "språknormering": "arbeidet med å bestemme hvordan ord skal skrives og bøyes",
    "sterke verb": "verb som får ny vokal i fortid og ingen endelse, som skrive og skrev",
    "substantivsyke": "når verb gjøres om til substantiver så teksten blir tung",
    "svake verb": "verb som får en endelse i fortid, som kastet og bodde",
    "temasetning": "setningen som sier hva avsnittet handler om",
    "tese": "påstanden en artikkel eller tolkning skal vise",
    "tvingende omstendigheter": "forhold som begrenser eller hjelper avsenderen",
    "underdrivelse": "å si mindre enn man mener. Vanlig i sagaer",
  } }, () => [kapittel1]);
BOKER["norsk-12"].v = v12;
}
