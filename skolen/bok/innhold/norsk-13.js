/* Norsk VG3: «Døra». En dør i hvert kapittel, fra 1879 til i dag. Alt som siteres, er ekte og skrevet av noen som døde i 1955 eller før, hvis det ikke står at det er skrevet til boka. Nyere verk omtales uten sitat.
   Elevsvarene, artiklene, essayene, samtalene, reklamen, podkasten og nynorsktekstene som er «skrevet for boka», er oppdiktet.

   DET STORE SPØRSMÅLET (svaret røpes ikke før siste kapittel, verken i tekst, figur, fasit, ordliste, forside eller baksidetekst): Hvem har nøkkelen?
   Hvert kapittel har et dørkort med «Vil gjennom», «Nøkkelen» og «Du står». Leseren samler kortene. I kapittel 1 sier vi at fire ord er utelatt fra sluttscenen i Et dukkehjem.
   SVARET i kapittel 12: (a) Ordene er «Her lægger jeg nøglerne.» Nora hadde nøklene til huset hele tida og la dem fra seg. (b) Porten «slåes ilås»: å gå ut krever ingen nøkkel, å komme inn igjen gjør det.
   (c) Nesten alle på dørkortene vil INN, og Nora også: ut av stua, inn i samfunnet («et menneske, jeg, ligesåvel som du»). Den som alt er inne, har nøkkelen og hører bare et drønn.
   (d) Litteraturen lar oss stå på begge sider av døra. Unntaket er Kiellands Karen, som går ut, og som ingen spør. Mønsteret inn/ut, nøklene i sluttscenen og ordet «ilås» skal ikke forklares før til slutt.

   Nynorsk går gjennom nn(), svensk gjennom sv() og dansk gjennom da(), så ordene kan kontrolleres. Tegnesakene deles med norsk-13b.js … gjennom BOKER["norsk-13"].v. */
{
const ARK13 = "#fbf8ef", SV13 = "#24211d", BRUN13 = "#8b5a34", BRUNM13 = "#6a4123", GULV13 = "#cfdcd3", BLA13 = "#1f5f99", OKER13 = "#b4540a", ROD13 = "#b5301f", GRO13 = "#2f6f55", LIL13 = "#6a4a92", GRA13 = "#676c74", KANT13 = "#d2cab6";
const saml13 = n => s => { if (globalThis[n]) globalThis[n].push(s); return s; };
const nn = saml13("NNTEKST"), sv = saml13("SVTEKST"), da = saml13("DATEKST");
const les13 = f => [BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, BRUN13].includes(f) ? `color-mix(in srgb,${f} 74%,var(--ink))` : f;
const p13 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const r13 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const c13 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const t13 = (x, y, t, { s = 18, a = "middle", f = "var(--ink)", v = 600, font = "", kurs = false } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${les13(f)}"${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}>${escT(String(t))}</text>`;
const ark13 = (b, h, inni, alt, maks) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
const SANS13 = `'Schibsted Bok',system-ui,sans-serif`, SERIF13 = `Kildeserif,Georgia,serif`;
const boks13 = (inni, { b = 540, bg = ARK13, kant = KANT13, ekstra = "", alt = "", f = SV13 } = {}) => `<div${alt ? ` role="img" aria-label="${escT(alt)}"` : ""} style="max-width:${b}px;margin:0 auto;background:${bg};color:${f};border:1px solid ${kant};padding:14px 18px 15px;text-align:left;line-height:1.45;${ekstra}">${inni}</div>`;
const avsn13 = (s, x = "") => s.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .65em;${x}">${T(a).replace(/\n/g, "<br>")}</p>`).join("");
const brev13 = (tekst, { topp = "", hils = "", b = 560, bg = "#fffefa" } = {}) => boks13(`${topp ? `<p style="margin:0 0 .8em;font-weight:700">${escT(topp)}</p>` : ""}${avsn13(tekst)}${hils ? `<p style="margin:.2em 0 0">${escT(hils).replace(/\n/g, "<br>")}</p>` : ""}`, { b, bg, ekstra: "box-shadow:2px 3px 0 rgba(60,45,20,.12)" });
const ring13 = n => `<span style="display:inline-block;min-width:1.35em;height:1.35em;border-radius:1em;background:${ROD13};color:#fff;font:700 .72em/1.35em 'Schibsted Bok',system-ui,sans-serif;text-align:center;text-indent:0;vertical-align:.18em;margin:0 .1em">${n}</span>`;
// Tekst med nummererte merknader: skriv [1] i teksten
const merk13 = (tekst, noter, { tittel = "", bg = ARK13, dikt = false } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:14px 20px;max-width:700px;margin:0 auto;text-align:left;align-items:flex-start"><div style="flex:${dikt ? 1.25 : 1.7} 1 290px;background:${bg};color:${SV13};border:1px solid ${KANT13};padding:12px 16px 6px;line-height:1.55">${tittel ? `<b style="display:block;font-size:1.12em;margin-bottom:.35em">${escT(tittel)}</b>` : ""}${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .7em">${T(a).replace(/\n/g, "<br>").replace(/\[(\d)\]/g, (_, n) => ring13(n))}</p>`).join("")}</div><div style="flex:1 1 210px;font-size:.88em;line-height:1.4">${noter.map((n, i) => `<p style="margin:0 0 .6em;padding-left:2em;text-indent:-2em">${ring13(i + 1)}&nbsp; ${T(n)}</p>`).join("")}</div></div>`;
// Setning delt i biter: [[ord, navn, farge], …]
const setn13 = (biter, s = 18) => `<div style="display:flex;flex-wrap:wrap;gap:8px 6px;justify-content:center;font-size:${s}px;line-height:1.25">${biter.map(([o, n, f = GRA13]) => n ? `<span style="display:inline-flex;flex-direction:column;align-items:center;max-width:100%"><span style="background:color-mix(in srgb,${f} 15%,var(--kort));border:2px solid ${f};border-radius:5px;padding:4px 9px;color:var(--ink)">${escT(o)}</span><small style="font-size:13px;font-weight:600;color:var(--ink);margin-top:3px;text-align:center">${escT(n)}</small></span>` : `<span style="padding:6px 1px">${escT(o)}</span>`).join("")}</div>`;
// Manus: [[navn, replikk], …], uten navn = sceneanvisning
const manus13 = (l, { b = 580 } = {}) => boks13(l.map(([h, t]) => h ? `<p style="margin:0 0 .5em;padding-left:1.4em;text-indent:-1.4em"><b style="font-size:.84em;letter-spacing:.05em">${escT(h)}</b>&nbsp; ${T(t).replace(/^\(([^)]*)\)/, "<i>($1)</i>")}</p>` : `<p style="margin:.5em 0 .7em;font-style:italic">${T(t)}</p>`).join(""), { b });
// Setningslengder som søyler: teller ordene i hver setning
const ordtall13 = s => (s.replace(/[*_]/g, "").match(/[A-Za-zÆØÅæøåéèêòóôÉ0-9]+(?:[-’'][A-Za-zÆØÅæøåé]+)*/g) || []).length;
const setninger13 = s => s.replace(/\[\d\]/g, "").replace(/\s+/g, " ").match(/[^.!?]+[.!?]+[»]?/g).map(x => x.trim()).filter(x => ordtall13(x));
const rytme13 = (tekst, navn, f = BLA13) => { const L = setninger13(tekst).map(ordtall13), h = 20, m = Math.max(...L), k = Math.min(12, 470 / m); return ark13(640, 34 + L.length * (h + 6), t13(2, 20, navn, { s: 19, a: "start", v: 700 }) + L.map((n, i) => r13(48, 32 + i * (h + 6), n * k, h, f, 3) + t13(40, 48 + i * (h + 6), n, { s: 17, a: "end", v: 600 })).join(""), `${navn}. Antall ord i hver setning: ${L.join(", ")}.`, 560); };
const under13 = (...f) => `<div style="display:grid;gap:1.1em;width:100%">${f.join("")}</div>`;
const kjede13 = (navn, D, pil = true) => { const n = D.length, w = (640 - (n - 1) * 16) / n, m = Math.max(...D.map(d => d[1] ? d[1].split("|").length : 0)); return ark13(640, 80 + m * 23, t13(2, 20, navn, { s: 19, a: "start", v: 700 }) + D.map(([a, b = "", f = BLA13], i) => { const x = i * (w + 16); return r13(x, 34, w, 40, f, 5) + (i && pil ? p13(`M${x - 13} 47l9 7l-9 7`, "none", "var(--ink)", 2.5) : "") + t13(x + w / 2, 60, a, { s: 18, v: 700, f: "#fff" }) + b.split("|").map((l, j) => t13(x + w / 2, 96 + j * 22, l, { s: 17, v: 500 })).join(""); }).join(""), `${navn}. ${D.map(d => d[0] + (d[1] ? ": " + d[1].replace(/\|/g, " ") : "")).join(". ")}.`, 600); };
// Situasjonen rundt en ytring: ytringen i midten, delene rundt
const situasjon13 = (midt, D) => ark13(640, 342, r13(8, 8, 624, 326, "color-mix(in srgb," + OKER13 + " 9%,var(--kort))", 16, `stroke="${OKER13}" stroke-width="2" stroke-dasharray="7 6"`) + t13(320, 34, "Den retoriske situasjonen", { s: 18, f: OKER13, v: 700 }) + r13(210, 132, 220, 74, BLA13, 8) + midt.split("|").map((l, i, a) => t13(320, 175 - (a.length - 1) * 12 + i * 23, l, { s: 18, f: "#fff", v: 700 })).join("") +
  D.map(([n, v], i) => { const [x, y, a, b, c, d] = [[112, 72, 180, 112, 220, 132], [528, 72, 460, 112, 420, 132], [96, 176, 172, 170, 208, 170], [544, 176, 468, 170, 432, 170], [320, 278, 320, 240, 320, 208]][i]; return p13(`M${a} ${b}L${c} ${d}`, "none", GRA13, 2) + t13(x, y, n, { s: 18, v: 700, f: BLA13 }) + v.split("|").map((l, j) => t13(x, y + 21 + j * 20, l, { s: 17, v: 500 })).join(""); }).join(""), `Den retoriske situasjonen. I midten: ${midt.replace("|", " ")}. ${D.map(d => d[0] + ": " + d[1].replace(/\|/g, " ")).join(". ")}.`, 600);
const trakt13 = L => ark13(640, L.length * 76 + 6, L.map(([n, t], i) => { const b = 620 - i * 74, x = (640 - b) / 2, y = 4 + i * 76, c = [GRA13, BLA13, OKER13, GRO13][i]; return r13(x, y, b, 62, c, 8) + t13(320, y + 24, n, { s: 17, f: "#fff", v: 500 }) + t13(320, y + 47, t, { s: 19, f: "#fff", v: 700 }); }).join(""), `En trakt. ${L.map(l => l[0] + ": " + l[1]).join(". ")}.`, 560);
// To tekster ved siden av hverandre: original og oversettelse. Linjer skilles med linjeskift, strofer med tom linje.
const vers13 = (a, b, [na, nb] = ["Norrønt", "Oversatt"], { bredde = 620, kurs = false } = {}) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 24px;max-width:${bredde}px;margin:0 auto;background:${ARK13};color:${SV13};border:1px solid ${KANT13};padding:12px 18px 14px;text-align:left;line-height:1.5"><b style="font-size:.84em;color:#6f3a13">${escT(na)}</b><b style="font-size:.84em;color:#6f3a13">${escT(nb)}</b>${(() => { const A = a.trim().split(/\n\s*\n/), B = b.trim().split(/\n\s*\n/); return A.map((s, i) => `<div style="margin-bottom:.6em;${kurs ? "font-style:italic" : ""}">${T(s).replace(/\n/g, "<br>")}</div><div style="margin-bottom:.6em">${T(B[i] || "").replace(/\n/g, "<br>")}</div>`).join(""); })()}</div>`;
// Tidslinje: [[år, tekst med | for linjeskift, farge], …], annenhver over og under
const tid13 = (fra, til, D, { alt = "", h = 236, merker = [], m = h / 2 } = {}) => { const X = a => 24 + (a - fra) / (til - fra) * 592; return ark13(640, h, r13(18, m - 5, 604, 10, "color-mix(in srgb,var(--ink) 22%,var(--kort))", 5) + merker.map(a => p13(`M${rd(X(a))} ${m - 9}V${m + 9}`, "none", "var(--ink)", 1.6)).join("") + D.map(([a, t, f = BLA13, opp, dx = 0], i) => { const L = t.split("|"), o = opp === undefined ? i % 2 === 0 : opp > 0, lang = Math.abs(opp || 1), x = X(a), len = 18 + (lang - 1) * 42; return p13(`M${rd(x)} ${m}V${o ? m - len : m + len}`, "none", f, 2) + c13(x, m, 7, f) + (o ? L.map((l, j) => t13(x + dx, m - len - 8 - (L.length - 1 - j) * 20, l, { s: 17, v: j ? 500 : 700 })) : L.map((l, j) => t13(x + dx, m + len + 19 + j * 20, l, { s: 17, v: j ? 500 : 700 }))).join(""); }).join(""), alt); };
// Vannrette søyler: [[navn, tall, farge], …]
const soyler13 = (navn, D, { enhet = "", mx, b = 640, x0 = 210 } = {}) => { const m = mx || Math.max(...D.map(d => d[1])), k = (b - x0 - 70) / m; return ark13(b, 34 + D.length * 40, t13(2, 20, navn, { s: 19, a: "start", v: 700 }) + D.map(([n, v, f = BLA13, vis], i) => t13(x0 - 10, 58 + i * 40, n, { s: 17, a: "end", v: 500 }) + r13(x0, 38 + i * 40, Math.max(3, v * k), 28, f, 3) + t13(x0 + Math.max(3, v * k) + 8, 59 + i * 40, vis || `${v}${enhet}`, { s: 18, a: "start", v: 700 })).join(""), `${navn}. ${D.map(d => `${d[0]}: ${d[3] || d[1] + enhet}`).join(". ")}.`, 600); };
// Avsnitt der setningene er merket med hva de gjør: [[tekst, merkelapp, farge], …]
const merket13 = (biter, { b = 640 } = {}) => boks13(biter.map(([t, m, f]) => `<div style="display:grid;grid-template-columns:7.2em 1fr;gap:2px 12px;margin:0 0 .55em;border-left:5px solid ${f};padding-left:10px"><b style="font-size:.82em;line-height:1.5;padding-top:.1em">${escT(m)}</b><span>${T(t)}</span></div>`).join(""), { b, bg: "#fffefa" });
/* ---------- Dørene: ett bilde øverst i hvert kapittel, og en rad med tolv små dører under ---------- */
// Dør med speil: x, y, bredde, høyde, farge, kant, speil per høyde
const blad13 = (x, y, b, h, f, k, { sp = [[.08, .42], [.54, .38]], to = false, v = 2.2 } = {}) => r13(x, y, b, h, f, 1, `stroke="${k}" stroke-width="${v}"`) + (to ? [[.08, .38], [.54, .38]] : [[.14, .72]]).map(([a, w]) => sp.map(([t, s]) => r13(x + a * b, y + t * h, w * b, s * h, "none", 1, `stroke="${k}" stroke-width="${v * .8}"`)).join("")).join("");
const klinke13 = (x, y, s = 1, f = "#d9b24c", ret = 1) => p13(`M${x} ${y}h${16 * s * ret}`, "none", f, 5 * s) + c13(x, y, 4.5 * s, f) + c13(x, y + 15 * s, 3 * s, "#1a1612") + p13(`M${x} ${y + 15 * s}v${6 * s}`, "none", "#1a1612", 2.4 * s);
const snofnugg13 = (n, f = "#fff", H = 250, fro = 7) => Array.from({ length: n }, (_, i) => c13((i * 97 + fro * 31) % 636 + 2, (i * 53 + fro * 17) % H, 1.2 + (i * 7 % 5) * .35, f, `opacity=".85"`)).join("");
const bygg13 = [
  // 1 Porten i Kristiania, 1879
  () => r13(0, 0, 640, 250, "#3a4152") + p13(Array.from({ length: 9 }, (_, r) => `M0 ${r * 26 + 12}H640` + Array.from({ length: 11 }, (_, i) => `M${i * 60 + (r % 2) * 30} ${r * 26 + 12}v26`).join("")).join(""), "none", "#4b5367", 1.4) + p13("M206 232V104Q320 8 434 104V232z", "#565f73", "#262b38", 3) + p13("M226 232V112Q320 32 414 112V232z", "#2c4a40", "#16241f", 3) + p13("M320 52V232", "none", "#16241f", 3) + [[240, 0], [332, 1]].map(([x]) => r13(x, 116, 68, 50, "none", 2, `stroke="#4c7365" stroke-width="3"`) + r13(x, 178, 68, 44, "none", 2, `stroke="#4c7365" stroke-width="3"`)).join("") + p13("M240 102Q276 64 308 58V102zM332 58Q364 64 400 102H332z", "#f2c867", "#16241f", 2) + c13(310, 172, 5, "#d9b24c") + c13(330, 172, 5, "#d9b24c") +
    `<circle cx="112" cy="84" r="58" fill="#f6d27c" opacity=".2"/><circle cx="112" cy="84" r="34" fill="#f6d27c" opacity=".35"/>` + p13("M112 232V104", "none", "#15181f", 6) + p13("M96 62h32l-6 40h-20zM92 62h40l-20 -16z", "#f8dc8e", "#15181f", 3) + r13(510, 44, 74, 92, "#1c2130", 1, `stroke="#5c657a" stroke-width="5"`) + p13("M547 44v92M510 90h74", "none", "#5c657a", 3) + p13("M0 232Q160 222 320 230T640 226V250H0z", "#e9eef5") + snofnugg13(46),
  // 2 Huset ved bryggen, med krok
  () => r13(0, 0, 640, 250, "#27303f") + r13(120, 0, 520, 236, "#868c8d") + p13(Array.from({ length: 13 }, (_, i) => `M${160 + i * 40} 0V236`).join(""), "none", "#6b7172", 2) + r13(236, 22, 128, 214, "#8b5a2e", 0, `stroke="#5a371a" stroke-width="4"`) + p13("M268 22V236M300 22V236M332 22V236", "none", "#5a371a", 2) + r13(236, 54, 128, 14, "#6f4623") + r13(236, 186, 128, 14, "#6f4623") + r13(384, 100, 18, 40, "#5a371a", 2) + p13("M340 118L388 112Q398 110 394 122", "none", "#20242b", 6) + c13(340, 118, 6, "#20242b") + c13(393, 118, 8, "none", `stroke="#20242b" stroke-width="4"`) +
    r13(466, 58, 104, 88, "#f3c25a", 1, `stroke="#f1ead8" stroke-width="7"`) + p13("M518 58v88M466 102h104", "none", "#f1ead8", 5) + p13("M466 146V118Q490 132 512 146zM570 146V112Q548 134 526 146zM466 58h34Q474 70 466 90z", "#eef4f8", "", 0, `opacity=".9"`) + p13("M0 170h120M0 186h120", "none", "#4d6176", 3) + p13("M22 170V60M22 74L78 156M22 74L4 120", "none", "#11161e", 3) + p13("M0 236Q200 220 380 232T640 224V250H0z", "#e9eef5") + p13("M236 236Q300 214 364 236z", "#f7fafc") + snofnugg13(50, "#fff", 240, 3),
  // 3 Det banker: innsida av en dør om natta
  () => r13(0, 0, 640, 250, "#31465e") + p13(Array.from({ length: 16 }, (_, i) => `M${i * 42 + 10} 0V214`).join(""), "none", "#3b526c", 2) + r13(0, 214, 640, 36, "#4d3a2b") + r13(214, 8, 176, 206, "#22303f") + blad13(226, 18, 152, 196, "#7a5236", "#3f2716", { to: true }) + r13(226, 209, 152, 6, "#ffd87a") + p13("M226 215H378L430 250H176z", "#ffd87a", "", 0, `opacity=".33"`) + klinke13(362, 122, 1.1, "#d9b24c", -1) + p13("M300 78q9 9 0 20M314 70q16 17 0 36M328 62q23 25 0 52", "none", "#ffe3a0", 4) +
    r13(470, 34, 120, 128, "#a9c8dd", 1, `stroke="#e8e2d2" stroke-width="8"`) + p13("M470 124L500 92L528 116L556 84L590 118V162H470z", "#53788f") + c13(560, 62, 12, "#fbf3d0") + p13("M530 34v128M470 98h120", "none", "#e8e2d2", 5) + p13("M68 214V150h76v64M62 150h88M80 150V96h52v54", "none", "#1c2835", 7),
  // 4 Skibbolet: dørtelefonen
  () => r13(0, 0, 640, 250, "#8d5a45") + p13(Array.from({ length: 11 }, (_, r) => `M0 ${r * 23 + 11}H640` + Array.from({ length: 12 }, (_, i) => `M${i * 56 + (r % 2) * 28} ${r * 23 + 11}v23`).join("")).join(""), "none", "#7a4c39", 1.6) + r13(388, 0, 212, 250, "#2b3138") + r13(402, 12, 184, 238, "#8fb3bf") + p13("M402 150L520 12H586V90L450 250H402z", "#a9c8d1") + r13(402, 12, 184, 238, "none", 0, `stroke="#1c2126" stroke-width="10"`) + p13("M430 110V190", "none", "#e4e6e8", 9) +
    r13(118, 28, 132, 196, "#c4c9ce", 8, `stroke="#5c646c" stroke-width="3"`) + p13([0, 1, 2, 3].map(i => `M146 ${50 + i * 9}h76`).join(""), "none", "#5c646c", 4) + [0, 1, 2, 3].map(i => r13(136, 98 + i * 30, 66, 20, "#fff", 2, `stroke="#8a929a" stroke-width="1.5"`) + p13(`M143 ${108 + i * 30}h${[42, 50, 34, 46][i]}`, "none", "#6b737b", 3) + c13(224, 108 + i * 30, 9, i === 1 ? "#e2b43c" : "#59626b")).join("") + p13("M272 66q14 14 0 30M288 56q24 25 0 50M304 46q34 35 0 70", "none", "#f6e3b5", 5),
  // 5 Bygården nummer 13
  () => r13(0, 0, 640, 250, "#59616b") + [0, 1, 2, 3, 4, 5, 6, 7].map(i => [18, 98].map((y, j) => i === 3 && j || i === 4 && j ? "" : r13(18 + i * 78, y, 46, 58, [3, 9, 12].includes(i * 2 + j) ? "#f2c867" : "#2c343d", 1, `stroke="#8a929b" stroke-width="3"`) + p13(`M${41 + i * 78} ${y}v58M${18 + i * 78} ${y + 24}h46`, "none", "#8a929b", 2)).join("")).join("") + p13("M238 240V128Q320 62 402 128V240z", "#1d2329", "#9aa2ab", 5) + p13("M258 240V136Q320 88 382 136V240z", "#0f1317") + p13("M382 136V240L352 230V120z", "#4a5a4e", "#20282d", 2.5) + r13(420, 142, 56, 40, "#1f4f8a", 5, `stroke="#f2f4f6" stroke-width="3"`) + t13(448, 170, "13", { s: 26, f: "#fff", v: 800 }) + r13(0, 240, 640, 10, "#2a2f35") + p13("M70 240V176h20v64M560 240v-52h34v52", "none", "#20262c", 5),
  // 6 Døralåsen: stokkvegg og rim
  () => r13(0, 0, 640, 250, "#cfdde8") + [0, 1, 2, 3, 4, 5].map(i => r13(0, i * 42 - 6, 640, 40, i % 2 ? "#7d664f" : "#735c46", 16, `stroke="#4d3b2b" stroke-width="2"`)).join("") + r13(232, 14, 172, 222, "#5a4634", 0, `stroke="#33261a" stroke-width="4"`) + r13(248, 28, 140, 208, "#8d7458") + p13("M283 28V236M318 28V236M353 28V236", "none", "#5f4a35", 2.4) + p13("M252 66H384M252 196H384", "none", "#33261a", 8) + r13(256, 112, 40, 52, "#33302d", 3) + p13("M276 128h34", "none", "#22201d", 9) + c13(276, 128, 8, "#22201d") + c13(276, 148, 4, "#cfdde8") + p13("M276 148v9", "none", "#cfdde8", 3.4) +
    p13("M248 236V180Q270 206 300 212T388 200V236zM388 28V76Q372 50 330 40T300 28z", "#f3f8fb", "", 0, `opacity=".82"`) + p13("M256 172l9 10m0 -10l-9 10M372 84l9 10m0 -10l-9 10M350 172l9 10m0 -10l-9 10", "none", "#fff", 2.4) + p13("M0 226Q150 200 300 222T640 208V250H0z", "#f3f8fb") + p13("M452 60q18 -14 40 -4M470 92q22 -16 50 -4M500 128q20 -14 44 -4", "none", "#eef4f8", 4, `opacity=".7"`),
  // 7 Foten i døra
  () => r13(0, 0, 640, 250, "#e2d8c4") + r13(0, 214, 640, 36, "#a98a62") + p13("M0 226H640M90 214v12M260 226v24M470 214v12M560 226v24", "none", "#8a6e4a", 2) + r13(196, 0, 236, 222, "#f6f2e8", 0, `stroke="#b8ad95" stroke-width="3"`) + r13(212, 0, 204, 222, "#2d3a48") + p13("M212 0L352 0V214L212 222z", "#9c3b2f", "#5a1d16", 3) + p13("M232 18L334 16V90L232 92zM232 112L334 110V196L232 202z", "none", "#5a1d16", 3) + klinke13(332, 118, 1, "#e2c264", -1) +
    p13("M416 214H344Q338 200 352 196L378 190Q386 176 396 172H416z", "#1f1a17") + p13("M342 214h74", "none", "#d9d2c4", 5) + p13("M378 190l9 7M386 181l8 7", "none", "#d9d2c4", 2.4) + p13("M396 172Q392 90 400 0H416V172z", "#4a5666") + r13(480, 90, 74, 100, "#8a6a45", 4, `stroke="#5d4529" stroke-width="3"`) + p13("M500 90v-12h34v12", "none", "#5d4529", 5),
  // 8 Noen på trappa
  () => r13(0, 0, 640, 250, "#26364a") + p13("M0 150H640V250H0z", "#1b2a3b") + p13("M0 166h120M40 182h160M10 204h110", "none", "#3b5570", 3) + c13(92, 56, 20, "#e8e3cf") + p13("M52 166h80", "none", "#6d8296", 3, `opacity=".6"`) + p13("M286 250V96L452 14L620 96V250z", "#e6e2d6", "#8b8b84", 3) + p13("M272 104L452 12L634 104L626 114L452 28L280 114z", "#323b44") + p13(Array.from({ length: 7 }, (_, i) => `M286 ${122 + i * 20}H620`).join(""), "none", "#cbc7ba", 1.6) + r13(516, 122, 66, 60, "#f4c964", 1, `stroke="#fff" stroke-width="6"`) + p13("M549 122v60M516 152h66", "none", "#fff", 4) + r13(372, 116, 74, 104, "#3f5f58", 0, `stroke="#fff" stroke-width="6"`) + r13(384, 128, 50, 34, "none", 1, `stroke="#28413c" stroke-width="3"`) + r13(384, 172, 50, 38, "none", 1, `stroke="#28413c" stroke-width="3"`) + c13(436, 172, 4, "#e2c264") +
    p13("M340 250V240H352V230H364V220H456V230H468V240H480V250z", "#9b9a92", "#5d5d58", 2) + p13("M322 250v-52q0 -14 13 -14t13 14v52z", "#0f1822") + c13(335, 172, 11, "#0f1822"),
  // 9 Uksa: lavvoen
  () => r13(0, 0, 640, 250, "#15233a") + p13("M0 90Q120 30 250 74T470 46T640 72V20Q500 -10 380 26T140 6T0 36z", "#3fa37f", "", 0, `opacity=".45"`) + p13("M0 62Q160 14 300 52T640 34V22Q480 4 320 36T0 40z", "#7fd3a6", "", 0, `opacity=".5"`) + snofnugg13(26, "#e9f1ff", 120, 11) + p13("M0 214L90 166L190 200L300 172L420 198L540 160L640 192V250H0z", "#2a3d57") + p13("M0 226Q180 206 340 222T640 214V250H0z", "#dfe8f2") + p13("M146 236L306 42L334 42L494 236z", "#8a7554", "#4f4029", 3) + p13("M306 42L292 14M334 42L352 12M320 42L322 8", "none", "#4f4029", 6) + p13("M222 236L311 60M418 236L329 60", "none", "#6b5838", 2.4) + p13("M282 236L308 92H332L358 236z", "#ffcf6e", "#4f4029", 3) + p13("M306 236q-10 -22 6 -38q2 12 8 14q-2 -20 6 -32q18 26 12 56z", "#e2662c") + p13("M358 236L332 92L366 128L392 236z", "#6f5c3e", "#4f4029", 2) + p13("M546 224V150M546 178l18 -18M546 166l-16 -16M546 196l22 -14M578 226v-54M578 192l12 -12", "none", "#cfd8e2", 4),
  // 10 Rom med lås: innsida av tårnrommet
  () => r13(0, 0, 640, 250, "#a89f8d") + p13(Array.from({ length: 7 }, (_, r) => `M0 ${r * 36 + 14}H640` + Array.from({ length: 8 }, (_, i) => `M${i * 92 + (r % 2) * 46 - 10} ${r * 36 + 14}v36`).join("")).join(""), "none", "#8d8472", 2) + p13("M216 236V92Q302 -4 388 92V236z", "#6d6557") + p13("M230 236V96Q302 14 374 96V236z", "#6a4123", "#3a2312", 4) + p13("M266 66V236M302 48V236M338 66V236", "none", "#3a2312", 2.4) + p13("M234 100H312l12 -8l-12 -8M234 194H312l12 -8l-12 -8", "none", "#22201d", 7) + r13(334, 126, 30, 44, "#22201d", 3) + c13(349, 144, 4.5, "#c9a24a") + p13("M349 144V176M349 166h9M349 174h9", "none", "#e2c264", 5) + c13(349, 134, 9, "none", `stroke="#e2c264" stroke-width="5"`) +
    [[440, 58], [440, 130], [440, 202]].map(([x, y], r) => r13(x, y, 180, 8, "#4d3522") + Array.from({ length: 11 }, (_, i) => r13(x + 6 + i * 15.6, y - 34 - (i * 7 + r * 3) % 14, 13, 34 + (i * 7 + r * 3) % 14, ["#7a2f22", "#2f4d44", "#b08a3a", "#33506e", "#5a4634"][(i + r * 2) % 5], 1)).join("")).join("") + p13("M58 236V160H176V236M48 160H186", "none", "#3a2312", 8) + p13("M96 152q12 -44 40 -56q-6 32 -30 56z", "#f4efe2", "#8d8472", 2) + r13(66, 148, 50, 8, "#f4efe2"),
  // 11 Betalingsmuren
  () => r13(0, 0, 640, 250, "#dfe5ea") + [[26, 60], [26, 126], [26, 192], [446, 60], [446, 126], [446, 192]].map(([x, y], r) => r13(x, y, 168, 7, "#8a6a45") + Array.from({ length: 11 }, (_, i) => r13(x + 3 + i * 15, y - 32 - (i * 5 + r * 7) % 14, 12.5, 32 + (i * 5 + r * 7) % 14, ["#33506e", "#7a2f22", "#2f6f55", "#b08a3a", "#676c74"][(i * 2 + r) % 5], 1)).join("")).join("") + r13(0, 226, 640, 24, "#9aa4ad") + r13(216, 0, 208, 230, "#3a444e") + r13(228, 12, 90, 218, "#a9c4d2", 0, `opacity=".95"`) + r13(322, 12, 90, 218, "#a9c4d2") + p13("M228 150L318 40M228 206L318 96M322 150L412 40M322 206L412 96", "none", "#c8dbe4", 7) + p13("M306 96V160M334 96V160", "none", "#eceff1", 7) +
    r13(252, 98, 136, 64, "#fbfcfd", 5, `stroke="#3a444e" stroke-width="3"`) + r13(306, 122, 28, 24, "#b5301f", 4) + p13("M312 122v-7q0 -8 8 -8t8 8v7", "none", "#b5301f", 4) + c13(320, 133, 3, "#fff"),
  // 12 Klokka ni: dørene til gymsalen
  () => r13(0, 0, 640, 250, "#c9d2c6") + r13(0, 150, 640, 82, "#9aab97") + r13(0, 232, 640, 18, "#b98f5a") + r13(196, 40, 248, 194, "#6b5a44") + r13(208, 52, 112, 182, "#d8a657", 0, `stroke="#8a6330" stroke-width="3"`) + r13(228, 70, 72, 74, "#eef4f3", 1, `stroke="#8a6330" stroke-width="4"`) + p13("M228 94h72M228 118h72M252 70v74M276 70v74", "none", "#b9c4c2", 1.6) + r13(320, 52, 112, 182, "#f7eccb") + p13("M432 52V234L372 226V60z", "#d8a657", "#8a6330", 3) + p13("M420 76V146L384 142V80z", "#eef4f3", "#8a6330", 3) + [[338, 150], [338, 190], [354, 162], [354, 206]].map(([x, y]) => p13(`M${x - 8} ${y}h18l3 7h-24z`, "#a98a62") + p13(`M${x - 6} ${y + 7}v12M${x + 9} ${y + 7}v12`, "none", "#7c6547", 2)).join("") + p13("M306 150v26", "none", "#5c4a30", 6) +
    c13(320, 20, 18, "#fff", `stroke="#2b3138" stroke-width="4"`) + p13("M320 20V8M320 20H309", "none", "#2b3138", 3) + r13(36, 78, 110, 74, "#f6f1e2", 1, `stroke="#8a8f84" stroke-width="2"`) + p13("M50 96h80M50 110h66M50 124h80M50 138h40", "none", "#8d938a", 4) + p13("M500 232V176h100v56M490 176h120", "none", "#6b5a44", 7)
];
const DORNAVN13 = ["en port i en by på 1800-tallet, om vinteren", "en tredør med jernkrok i et gulmalt hus ved havna", "innsida av en stuedør om natta, med lys under", "en dørtelefon ved en glassdør", "porten til en bygård med nummer 13", "en gammel dør i en stokkvegg, med rim og lås", "en dør på gløtt med en sko i åpningen", "et hvitt hus ved sjøen med noen på trappa", "en lavvo med åpning og ild, under nordlys", "innsida av en tung dør med nøkkelen i låsen", "glassdøra til et bibliotek med hengelås på et skilt", "dørene til en gymsal med pulter innenfor og klokka på ni"];
const FARGE13 = ["#2c4a40", "#8b5a2e", "#7a5236", "#59626b", "#4a5a4e", "#8d7458", "#9c3b2f", "#3f5f58", "#8a7554", "#6a4123", "#7f9fae", "#d8a657"];
const dor13 = nr => { const W = 640, u = `<clipPath id="dor13-${nr}"><rect width="640" height="250"/></clipPath><g clip-path="url(#dor13-${nr})">${bygg13[nr - 1]()}</g>`;
  const rad = Array.from({ length: 12 }, (_, i) => { const n = i + 1, x = 16 + i * 51.6, y = 266, b = 40, h = 58; return n < nr ? r13(x, y, b, h, "#ffdf8f", 0, `stroke="#0f1114" stroke-width="2"`) + p13(`M${x} ${y}L${x + 13} ${y + 6}V${y + h + 5}L${x} ${y + h}z`, FARGE13[i], "#0f1114", 1.6) + p13(`M${x} ${y + h}H${x + b}L${x + b + 7} 338H${x + 4}z`, "#ffdf8f", "", 0, `opacity=".28"`) : n === nr ? r13(x - 4, y - 4, b + 8, h + 8, "#ffdf8f", 2) + blad13(x, y, b, h, FARGE13[i], "#0f1114", { v: 1.8 }) + c13(x + b - 8, y + 31, 2.6, "#ffdf8f") : blad13(x, y, b, h, "#3b4047", "#22262b", { v: 1.6 }) + c13(x + b - 8, y + 31, 2.2, "#22262b"); }).join("");
  return ark13(W, 340, u + r13(0, 250, W, 90, "#17191d") + rad + r13(1, 1, W - 2, 338, "none", 0, `stroke="#17191d" stroke-width="2"`), `Bildet viser ${DORNAVN13[nr - 1]}. Under står tolv små dører på rad. ${nr === 1 ? "Den første er framhevet, resten er mørke." : nr === 12 ? "Den siste er framhevet, og de elleve andre står åpne." : `Nummer ${nr} er framhevet, de før den står åpne, og de etter er mørke.`}`, 620); };
// Dørkortet: samme felt i alle kapitlene, så kortene kan legges ved siden av hverandre
const dorkort13 = (nr, tittel, D, b = 600) => `<div style="max-width:${b}px;margin:0 auto;background:#fffdf6;color:${SV13};border:1.5px solid #8f8a7c;border-radius:4px;text-align:left;line-height:1.42;box-shadow:2px 3px 0 rgba(40,40,45,.16);overflow:hidden"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;background:#24303c;color:#fff;padding:8px 16px 7px"><b style="font-size:1.12em">${escT(tittel)}</b><span style="display:inline-flex;align-items:center;gap:8px;white-space:nowrap;font-size:.92em">Dør ${nr}<svg viewBox="0 0 20 30" width="13" height="20" aria-hidden="true"><path d="M10 1a8 8 0 0 0-4 15L3 29h14l-3-13a8 8 0 0 0-4-15z" fill="#ffdf8f"/></svg></span></div><div style="padding:9px 16px 11px;display:grid;grid-template-columns:minmax(6em,auto) 1fr;gap:5px 14px">${D.map(([a, t]) => `<span style="font-weight:700;font-size:.86em;color:#6f3a12;padding-top:.12em">${escT(a)}</span><span>${T(t)}</span>`).join("")}</div></div>`;
// Forsiden: en dør på gløtt i en mørk vegg
const forside13 = () => { const b = 700, h = 640; let u = r13(0, 0, b, h, "#1f2a36") + p13(Array.from({ length: 12 }, (_, i) => `M${i * 60 + 20} 0V508`).join(""), "none", "#263443", 2) + r13(0, 508, b, 18, "#141c25") + p13(`M0 526H${b}V${h}H0z`, "#3d2c20") + p13("M0 560H700M0 600H700M120 526v34M330 560v40M560 526v34M80 600v40M480 600v40", "none", "#2e2118", 3);
  u += r13(206, 60, 288, 458, "#0f151c") + r13(224, 78, 252, 440, "#ffd982") + p13("M224 78H476V518H224z", "#ffe7ad", "", 0, `opacity=".5"`) + p13("M224 518H476L640 640H40z", "#ffd982", "", 0, `opacity=".55"`) + p13("M300 518H476L640 640H190z", "#ffe7ad", "", 0, `opacity=".35"`);
  u += p13("M224 78L404 104V552L224 518z", "#8c3a2a", "#3f1710", 4) + p13("M250 118L376 134V270L250 262zM250 298L376 304V500L250 476z", "none", "#5e2318", 5) + p13("M260 130L366 144V262L260 254zM260 308L366 314V488L260 466z", "#983f2e") + c13(386, 326, 10, "#e2c264") + p13("M386 326h-26", "none", "#e2c264", 9) + c13(386, 356, 5, "#1a0c08") + p13("M386 356v13", "none", "#1a0c08", 5);
  return `<div style="--fh:60cqw;width:100%;display:flex;justify-content:center">` + ark13(b, h, u, "En rød dør på gløtt i en mørk vegg. Lyset fra rommet innenfor faller ut over gulvet.", 640) + `</div>`; };
/* ---------- */
// Scenen i Et dukkehjem sett ovenfra, etter sceneanvisningen til første akt
const scene13 = ark13(640, 392, r13(60, 66, 520, 250, "color-mix(in srgb,#c9a87a 26%,var(--kort))") + p13("M60 66H580V316M60 66V316", "none", "var(--ink)", 7) +
  [[128, 66, 1], [440, 66, 1]].map(([x, y]) => r13(x, y - 6, 78, 12, "var(--kort)") + p13(`M${x} ${y}L${x + 58} ${y - 48}`, "none", OKER13, 6) + p13(`M${x + 58} ${y - 48}Q${x + 80} ${y - 34} ${x + 78} ${y}`, "none", OKER13, 1.8, `stroke-dasharray="5 5"`)).join("") +
  r13(54, 142, 12, 66, "var(--kort)") + p13("M60 142L14 170", "none", GRA13, 5) + r13(574, 128, 12, 66, "var(--kort)") + p13("M580 128L626 156", "none", GRA13, 5) + p13("M60 240V296", "none", "#7fb0c9", 9) +
  r13(268, 74, 104, 26, "#5a4634", 3) + c13(140, 276, 24, "#b98a55") + r13(500, 226, 66, 30, "#8a929a", 3) + r13(470, 270, 30, 30, "#9c3b2f", 6) + r13(526, 270, 30, 30, "#9c3b2f", 6) +
  t13(136, 26, "Helmers", { s: 18, f: OKER13, v: 700, a: "end" }) + t13(136, 48, "arbeidsrom", { s: 18, f: OKER13, v: 700, a: "end" }) + r13(462, 28, 20, 16, "#c9a87a", 2) + t13(448, 42, "brevkasse", { s: 18, f: OKER13, v: 700, a: "end" }) + t13(526, 26, "forstua,", { s: 18, f: OKER13, v: 700, a: "start" }) + t13(526, 48, "trapp, port", { s: 18, f: OKER13, v: 700, a: "start" }) + t13(320, 122, "piano", { s: 17, v: 500 }) + t13(172, 282, "bord", { s: 17, v: 500, a: "start" }) + t13(76, 236, "vindu", { s: 17, v: 500, a: "start" }) + t13(490, 246, "ovn", { s: 17, v: 500, a: "end" }) + t13(76, 180, "andre rom", { s: 17, v: 500, a: "start" }) + t13(562, 166, "andre rom", { s: 17, v: 500, a: "end" }) +
  t13(320, 200, "Nora er her nesten", { s: 19, v: 700 }) + t13(320, 224, "hele stykket", { s: 19, v: 700 }) + p13("M60 326H580", "none", "var(--ink)", 2, `stroke-dasharray="4 7"`) + t13(320, 352, "den fjerde veggen", { s: 18, v: 600 }) + t13(320, 378, "publikum", { s: 18, v: 700, f: BLA13 }), "Stua i Et dukkehjem sett ovenfra. Bak til venstre er døra til Helmers arbeidsrom, bak til høyre døra til forstua med brevkassen. Det er også en dør på hver sidevegg. Publikum sitter foran, der den fjerde veggen mangler.", 600);
// Ordbudsjettet for et kortsvar
const budsjett13 = (() => { const D = [["Svar", 35, ROD13], ["Punkt 1", 85, BLA13], ["Punkt 2", 85, GRO13], ["Slutt", 45, OKER13]], k = 2.4; let x = 20; return ark13(640, 150, D.map(([n, v, f]) => { const w = v * k, u = r13(x, 30, w - 4, 58, f, 4) + t13(x + w / 2 - 2, 66, n, { s: 18, f: "#fff", v: 700 }) + t13(x + w / 2 - 2, 114, `${v} ord`, { s: 18 }); x += w; return u; }).join("") + t13(320, 142, "til sammen 250 ord", { s: 18, v: 700 }), "Et kortsvar på 250 ord fordelt på fire deler: svaret 35 ord, første punkt 85, andre punkt 85, avslutningen 45.", 580); })();
const v13 = { under13, kjede13, ARK13, SV13, BRUN13, BRUNM13, GULV13, BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, KANT13, SANS13, SERIF13, nn, sv, da, p13, r13, c13, t13, ark13, boks13, avsn13, brev13, ring13, merk13, setn13, manus13, ordtall13, setninger13, rytme13, situasjon13, trakt13, vers13, tid13, soyler13, merket13, dor13, blad13, klinke13, dorkort13 };

const LAAS13 = manus13([
  ["HELMER", "(kysser hende på panden) Godnat, du min lille sangfugl. Sov godt, Nora. Nu læser jeg brevene igennem."],
  ["", "Han går med pakken ind i sit værelse og lukker døren efter sig."],
  ["NORA", "(med forvildede øjne, famler omkring, griber Helmers domino, slår den omkring sig og hvisker hurtigt, hæst og afbrudt) Aldrig se ham mere. Aldrig. Aldrig. Aldrig. […]"],
  ["", "Hun vil styrte ud igennem forstuen; i det samme river Helmer sin dør op og står der med et åbent brev i hånden."],
  ["HELMER", "Nora!"], ["NORA", "(skriger højt) Ah –!"]]);
const LAAS13B = manus13([
  ["HELMER", "Hvad er det? Ved du, hvad der står i dette brev?"],
  ["NORA", "Ja, jeg ved det. Lad mig gå! Lad mig komme ud!"],
  ["HELMER", "(holder hende tilbage) Hvor vil du hen?"], ["", "[…]"],
  ["NORA", "Lad mig komme bort. Du skal ikke bære det for min skyld. Du skal ikke tage det på dig."],
  ["HELMER", "Ikke noget komediespil. (låser forstuedøren af) Her blir du og står mig til regnskab. Forstår du, hvad du har gjort? Svar mig! Forstår du det?"],
  ["NORA", "(ser ufravendt på ham og siger med et stivnende udtryk) Ja, nu begynder jeg at forstå det tilbunds."]]);

const kapittel1 = { navn: "Porten", f: dor13(1), laer: ["å kjenne igjen realistiske og naturalistiske tekster", "å analysere scenerom, replikker og sceneanvisninger", "å se makt i små bevegelser på en scene", "å skrive et kortsvar på 200–300 ord"],
  inn: [`Søndag 21. desember 1879 var det første forestilling på et nytt stykke ved Det Kongelige Teater i København. Kongefamilien satt i salen. Folk hadde betalt overpris for billettene. Stykket het *Et dukkehjem*, var skrevet av Henrik Ibsen (1828–1906) og sluttet med en lyd:

> Nedefra høres drønnet af en port, som slåes ilås.

Det er en sceneanvisning. På scenen sitter Torvald Helmer igjen i stua si. Kona hans, Nora, har nettopp gått fra ham og tre barn. Porten er nede ved gata, og publikum får aldri se den. De hører den.

Boka hadde kommet ut to og en halv uke før premieren, i 8000 eksemplarer. Etter seksten dager måtte forlaget trykke flere. I januar ble Nora diskutert i norske aviser av folk som ellers skrev om jernbaner og teologi. En tysk skuespiller nektet å spille slutten, fordi hun selv aldri ville gått fra barna sine, og Ibsen skrev da en versjon der Nora blir. Han kalte den en «barbarisk voldshandling» mot stykket.`,
    `### Én dør i hvert kapittel

Denne boka går fra 1879 til i dag, og den går gjennom dører: en krok på et skur, en port med nummer 13, et passord ved et vadested, en åpning i en lavvo, et bibliotek. For den som skal tolke, er dører nyttige. En dør har to sider. Den kan låses, og da er det noen som har nøkkelen. Når en forfatter lar en dør gå opp eller igjen, skjer det som regel noe mellom mennesker også.

Hold fast ved ett spørsmål gjennom hele boka:

> **Hvem har nøkkelen?**

Hvert kapittel har et *dørkort*. Skriv av kortene i en egen liste. I siste kapittel legger du dem ved siden av hverandre, og da får du svaret boka gir. Prøv på ditt eget først.

To ting må du vite allerede nå. I sluttscenen i *Et dukkehjem* sier Nora en setning på fire ord som vi kommer til å hoppe over. Vi sier fra når det skjer, og du får dem i kapittel 12. Den siste sceneanvisningen, den om porten, bør du dessuten lese en gang til, langsomt. Den skal brukes.

### Din egen dør

Finn én dør du har et forhold til. Det kan være døra til et klasserom, et kontor, en garderobe, et sykehus eller en butikk som er borte. Den skal kunne beskrives uten å avsløre noe privat om andre. Gjennom boka skriver du korte tekster om den: et dørkort, et kortsvar, en tese, et stykke essay. Til slutt skriver du en egen tekst der den har hovedrollen.`],
  del: [
    { navn: "Problemer under debatt", ferd: ["l13-realisme"], km: "KM14237 KM14238", inn: [
      `I november 1871 begynte den danske kritikeren Georg Brandes (1842–1927) en forelesningsrekke ved universitetet i København. Han mente at litteraturen i Norden hadde stivnet. Den drømte om fortida og handlet ikke om noe som angikk folk. En litteratur som lever, sa han, må *sette problemer under debatt*.

Forfatterne tok ham på ordet. I de neste tjue årene kom det romaner og skuespill om ekteskap, penger, skole, sykdom, prester og klasse. Perioden heter *realismen*, og i Norden kalles den også *det moderne gjennombruddet*. I Norge regner vi den gjerne fra midten av 1850-årene, da Camilla Colletts *Amtmandens Døttre* kom, til rundt 1890.`,
      `### Slik kjenner du igjen en realistisk tekst

- Handlingen er lagt til forfatterens egen tid.
- Personene er vanlige mennesker som er formet av yrke, penger, familie og språk.
- Fortelleren holder seg i bakgrunnen. Vi får se og høre, og dømmer selv.
- Det ene fører til det andre. Ingen reddes av et under eller et tilfeldig treff.
- Detaljene er mange, konkrete og valgt med hensikt.

Se på begynnelsen av *Et dukkehjem*. Nora kommer hjem med pakker, og et bybud bærer juletreet. «Femti øre», sier budet. «Der er en krone. Nej, behold det hele», svarer hun. På noen få sekunder har vi fått vite at det er jul, at handlingen foregår i samtida, at Nora har penger mellom hendene, og at hun er raus med dem. Ingen har forklart oss det.`,
      { tab: [["Verk", "Forfatter", "Problemet"], ["Et dukkehjem (1879)", "Henrik Ibsen", "Hva er en gift kvinne som ikke er myndig?"], ["Garman & Worse (1880)", "Alexander L. Kielland", "Rike og fattige i samme kystby"], ["Gengangere (1881)", "Henrik Ibsen", "Løgner og sykdom som går i arv"], ["En folkefiende (1882)", "Henrik Ibsen", "Kan flertallet bestemme hva som er sant?"], ["Gift (1883)", "Alexander L. Kielland", "En skole som pugger i hjel"], ["Familien paa Gilje (1883)", "Jonas Lie", "Døtre som skal giftes bort fornuftig"], ["Bondestudentar (1883)", "Arne Garborg", "Hva klassereisen koster"], ["Vildanden (1884)", "Henrik Ibsen", "Tåler alle å høre sannheten?"], ["Constance Ring (1885)", "Amalie Skram", "Én seksualmoral for menn, en annen for kvinner"], ["Fra Kristiania-Bohêmen (1885)", "Hans Jæger", "Ekteskap, kristendom og ytringsfrihet"], ["Hellemyrsfolket (1887–1898)", "Amalie Skram", "En slekt i forfall, fortalt i fire romaner"]], t: "Elleve verk og det de satte under debatt." },
      `Bjørnstjerne Bjørnson var med fra begynnelsen. *En fallit* (1875) handler om en forretningsmann som pynter på regnskapet. I 1903 ble han den første fra Norge som fikk Nobelprisen i litteratur.

Prisen for å debattere kunne være høy. *Fra Kristiania-Bohêmen* ble beslaglagt med en gang den kom ut. Forfatteren ble dømt til fengsel og bot, og han mistet jobben som referent på Stortinget.`,
      { regel: `**Realisme er en skrivemåte.** Teksten ligner virkeligheten fordi forfatteren har valgt detaljer som får den til å gjøre det. Når du analyserer, skriver du om valgene.` },
      `### Naturalismen: arv og miljø

Noen forfattere gikk lenger. *Naturalismen* lånte tankegangen fra naturvitenskapen og så på mennesket som et resultat av *arv og miljø*. Den franske forfatteren Émile Zola (1840–1902) var det store forbildet. En realistisk tekst spør hva samfunnet burde gjøre annerledes. En naturalistisk tekst viser hva som må skje med akkurat dette mennesket, født der og oppdratt slik. Miljøet er ofte fattig, detaljene er harde, og det finnes sjelden noen utvei.

En av dem som skrev i avisen om Nora, var Amalie Müller, 33 år. Hun giftet seg på nytt noen år seinere og ble kjent som Amalie Skram (1846–1905), det viktigste navnet i norsk naturalisme. Hun hadde allerede formelen klar:`,
      { les: "Om personene i «Et dukkehjem»", tekst: "Hver eneste Skikkelse er en ægte Type, oprunden i Slægten, udsprungen af Tiden […] Samfundet og Slægtsforhold sætter Mærke paa Individerne og bestemmer deres Vej og Maal", av: "Amalie Müller i Dagbladet 19. januar 1880, undertegnet «ie». Sitert etter innledningen i Henrik Ibsens skrifter" },
      `Helmer tenker likt når han er rasende. «Alle din faders letsindige grundsætninger har du taget i arv», roper han til Nora. Men se hva han bruker tanken til. Er alt arv, slipper han å tenke på sin egen skyld. Noen minutter seinere svarer Nora at det er faren og ektemannen, de som har oppdratt henne og levd med henne, som er skyld i «at der ikke er blevet noget af mig». Da snakker hun om miljø, og miljø kan man forlate.`,
      { tab: [["Retning", "Mennesket", "Typisk"], ["Romantikk (til ca. 1850)", "har en sjel som svarer på naturen", "natur, følelser, folkeeventyr og sagn som nasjonens arv"], ["Realisme (ca. 1855–1890)", "kan velge, men samfunnet setter grenser", "samtid, dialog, samfunnsproblemer"], ["Naturalisme (1880-årene)", "styres av arv, drifter og miljø", "fattigdom, fyll, sykdom, forfall uten utvei"], ["Nyromantikk (1890-årene)", "er en gåte, også for seg selv", "nerver, stemninger, drømmer, det ubevisste"]], t: "Fire retninger. Grensene er flytende, og ett verk kan ha trekk fra flere. Nyromantikken kommer i kapittel 3." },
      `### Nora og loven

Nora har lånt penger for å redde livet til mannen sin, og hun har skrevet farens navn på papiret. «En kone kan jo ikke låne uden sin mands samtykke», sier venninnen hennes. Det var riktig. En gift kvinne var *umyndig*: Hun kunne ikke råde over penger eller inngå avtaler på egen hånd.`,
      { f: tid13(1860, 1892, [[1863, "1863|Ugifte kvinner|blir myndige", BLA13, 1, 22], [1871, "1871|Brandes|foreleser", GRA13, -1], [1879, "1879|Et dukkehjem", ROD13, 1], [1884, "1884|Kvinner får adgang|til universitetet", BLA13, -1, 0], [1888, "1888|Gifte kvinner|blir myndige", BLA13, 1, 6]], { alt: "Tidslinje: 1863 ugifte kvinner blir myndige, 1871 Brandes foreleser, 1879 Et dukkehjem, 1884 kvinner får adgang til universitetet, 1888 gifte kvinner blir myndige.", h: 206, m: 100 }), t: "Loven og stykket. Det gikk ni år fra premieren til gifte kvinner ble myndige." },
      `Slik kontekst er nyttig når den forklarer noe i teksten. At Nora er umyndig, forklarer hvorfor et lån kan være farlig for henne, og hvorfor Helmer kan snakke til henne som til et barn. Å skrive at «kvinner hadde det vanskelig før» forklarer ingenting.` ],
      oppg: [
        { grad: 1, sp: `Hva mente Brandes med at litteraturen skulle sette problemer under debatt? Svar med én setning og ett verk som eksempel.`, svar: `Han mente at litteraturen skulle ta opp saker i samtida som folk var uenige om. Eksempel: *Gift* av Kielland tar opp en skole som bare pugger. Alle verkene i tabellen kan brukes.` },
        { grad: 3, sp: `Er tanken realistisk eller naturalistisk? Begrunn kort. a) Hadde loven vært en annen, ville hun ikke trengt å lyve. b) Hun er datter av en dranker og vokste opp på et loft, og derfor går det som det går. c) Forfatteren viser fram skolen slik den er, så leseren kan bli sint nok til å endre den.`, svar: `a) Realistisk: Problemet ligger i samfunnet og kan endres. b) Naturalistisk: Arv og miljø bestemmer, og det finnes ingen utvei. c) Realistisk: Teksten vil skape debatt og forandring.` },
        { grad: 4, sp: `Fredrik Petersen anmeldte *Et dukkehjem* i januar 1880 og savnet en slutt som forsonet. Et kunstverk uten forsoning mangler ideal og er ikke sann kunst, mente han. Forklar med fagord hvorfor realistene ikke kunne gi ham rett.`, svar: `Petersen bygger på et ideal der kunsten skal vise det skjønne og ende i harmoni. Realistene ville sette problemer under debatt, og da må problemet stå uløst når teppet faller. En forsonende slutt ville sagt at ekteskapet kunne repareres med en unnskyldning. Da hadde loven og vanene som gjorde Nora umyndig, sluppet unna.` },
        { grad: 5, sp: `I den tyske versjonen fører Helmer Nora til døra inn til barna. Hun synker sammen og blir. Drøft med 120–180 ord hvordan den slutten endrer stykket. Bruk begrepene *realisme*, *arv og miljø* og *debatt*.`, svar: `Gode poeng: Slutten flytter problemet fra ekteskapet til morsfølelsen, og da ser det ut som om naturen avgjør saken, ikke loven eller miljøet. Debatten blir borte fordi publikum får vite hva som er riktig. Mot dette kan man si at slutten også er realistisk på sin måte: De fleste kvinner i 1880 ville ha blitt, og en Nora som blir og vet alt hun vet, er kanskje mørkere enn en som går. Et godt svar peker på den siste muligheten uten å glemme hvorfor teatrene ville ha slutten.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Scenen har fire dører", ferd: ["l13-drama"], km: "KM14237 KM14238", inn: [
      `Et drama er skrevet for å spilles. Det har ingen forteller som kan forklare hva folk føler. Leseren har to kilder: *replikkene*, som er det personene sier, og *sceneanvisningene*, som er det forfatteren vil at vi skal se og høre. De små ordene i kursiv er derfor halve teksten.

Ibsen begynner med rommet. Han bruker over hundre ord på stua før noen sier noe, og han er nøye med dørene.`,
      { f: scene13, t: "Stua i Et dukkehjem sett ovenfra, tegnet etter sceneanvisningen til første akt." },
      `Se hvem som går hvor. Helmer har et eget rom med en dør han kan lukke. Når stykket begynner, sitter han bak den og roper ut til Nora. Nora har ingen dør. Hun går mellom de andres: lytter ved mannens, åpner for bybudet, holder øye med den som ringer på. Den fjerde veien ut går gjennom forstua, forbi *brevkassen*. Den henger på døra, har en glassrute og er låst.`,
      { f: manus13([["FRU LINDE", "Og din mand har nøglen?"], ["NORA", "Ja, altid."]]), t: "Fra andre akt. Brevet som avslører Nora, ligger i kassen. Hun kan se det gjennom ruta." },
      { f: dorkort13(1, "Forstuedøra og porten", [["Verket", "*Et dukkehjem* (1879)"], ["Vil gjennom", "Nora"], ["Nøkkelen", "Helmer har den til brevkassen, og han låser forstuedøra i tredje akt."], ["Du står", "inne i stua, sammen med ham som blir igjen"]]), t: "Det første dørkortet." },
      `### Fagordene du trenger

*Undertekst* er det personene mener uten å si det. I tredje akt sier Helmer at han må tømme brevkassen, fordi «der blir ikke plads til aviserne imorgen». Nora spør om han vil arbeide i natt. Replikkene handler om aviser og arbeid. Underteksten er at livet hennes ligger i kassen.

*Dramatisk ironi* oppstår når publikum vet mer enn en person på scenen. Vi har sett brevet falle, og vi vet hva det står i det. Helmer finner en brukket hårnål i låsen og tror at barna har lekt der. Vi vet hvem som har prøvd å dirke den opp.

*Retrospektiv teknikk* betyr at det avgjørende har hendt før stykket begynner. Lånet og den falske underskriften er mange år gamle. Handlingen består i at de blir avslørt.

*Vendepunktet* er stedet der forholdet mellom personene snur. Finn det ved å spørre når noen slutter å gjøre det de har gjort til nå.`,
      `Nå skal vi se fire minutter av tredje akt. Helmer har hentet brevet i kassen, men ikke lest det. Nora tror at hun må dø.`,
      { f: LAAS13, t: "Fra tredje akt av Et dukkehjem (1879). En domino er en vid kappe til maskeball.", stor: true },
      { f: LAAS13B, t: "Fortsettelsen. Ordlyden følger Henrik Ibsens skrifter.", stor: true },
      `Helmer låser døra med hendene mens munnen krever svar. Det er han som bestemmer om noen skal ut. Men se på den siste sceneanvisningen. Nora ser «ufravendt» på ham, altså uten å ta blikket vekk, og ansiktet stivner. Hun slutter å be. Fra nå av er det han som må forklare seg.`,
      { eks: `Fra det du ser, til det du mener`, los: ["*Observasjon:* Helmer låser forstuedøra mens han snakker. Nora har bedt om å få slippe ut to ganger.", "*Spørsmål:* Hvorfor viser Ibsen dette som en handling når Helmer kunne ha sagt «du blir her»?", "*Tolkning:* Låsen gjør et usynlig forhold synlig. Ekteskapet er et rom der den ene kan vri om nøkkelen.", "*Kontroll:* Stemmer det med resten? Ja: Den samme mannen har nøkkelen til brevkassen «altid»."] },
      `### Sluttscenen

Et par sider seinere er brevet brent, og Helmer vil at alt skal være som før. Nora skifter til hverdagsklær, setter seg ved bordet og ber om den første alvorlige samtalen på åtte år. Så går hun. Dette er replikkene rett før:`,
      { f: manus13([["NORA", "[…] Se, her har du din ring tilbage. Giv mig min."], ["HELMER", "Også dette?"], ["NORA", "Dette også."], ["HELMER", "Her er den."], ["NORA", "Så. Ja, nu er det altså forbi. [Her er fire ord utelatt.] Om alle sager i huset ved pigerne besked – bedre, end jeg."]]), t: "Fra tredje akt. Ordene du får i kapittel 12, hører hjemme i den siste replikken." },
      `Stykket ligger fritt på nettet, så du kan slå opp ordene nå hvis du ikke orker å vente.

### Når veggen brytes

I *Et dukkehjem* later alle som om publikum ikke finnes. Vi kikker inn gjennom en usynlig *fjerde vegg*. Mange dramatikere etter Ibsen har revet den. Tyskeren Bertolt Brecht (1898–1956) lagde *episk teater*: Skuespillerne snakker rett til salen, holder opp plakater eller stopper midt i scenen. Publikum skal ikke leve seg så dypt inn at de slutter å tenke. Dette grepet, å gjøre det kjente fremmed, kalles *verfremdung*.

I det *absurde teatret* fra 1950-årene er det handlingen som blir borte. I *Mens vi venter på Godot* av Samuel Beckett venter to menn på en tredje som ikke kommer. Replikkene går i ring, og nettopp det er poenget: Stykket sier noe om å leve uten å vite hva man venter på. Hos Jon Fosse (født 1959) er replikkene korte, uten tegnsetting og fulle av pauser. Mye av det viktige skjer i stillheten.`,
      { tab: [["Spør", "Se etter"], ["Hvem er i rommet?", "inn- og utganger, hvem som sitter og står, dører"], ["Hvem spør, og hvem svarer?", "imperativ, spørsmål uten svar, avbrytelser"], ["Hva blir ikke sagt?", "undertekst, pauser, skifte av tema"], ["Hva vet vi som de ikke vet?", "dramatisk ironi, ting fra fortida"], ["Når snur det?", "vendepunkt, noen slutter eller begynner med noe"]], t: "Fem spørsmål til et dramautdrag." },
      { feil: `«Ibsen skriver at Nora vil styrte ut. Det viser at Ibsen er for skilsmisse.»`, rett: `«Sceneanvisningen viser en Nora i panikk. Den Nora som går til slutt, er rolig og har pakket. Forskjellen gjør utgangen til et valg.» Hold forfatteren ute og bruk teksten som bevis.` } ],
      oppg: [
        { grad: 1, sp: `Hva heter det? a) Det forfatteren skriver om rom, lyd og bevegelse. b) Når salen vet mer enn personen på scenen. c) Det en person mener uten å si det. d) Når det viktigste har hendt før stykket begynner.`, svar: `a) Sceneanvisning b) Dramatisk ironi c) Undertekst d) Retrospektiv teknikk` },
        { grad: 2, sp: `Finn to steder i utdraget der Nora prøver å komme ut, og to der Helmer hindrer henne. Skriv av ordene.`, svar: `Nora: «Lad mig gå! Lad mig komme ud!», «Lad mig komme bort», eller sceneanvisningen «Hun vil styrte ud igennem forstuen». Helmer: «holder hende tilbage» og «låser forstuedøren af». «Her blir du» kan også brukes.` },
        { grad: 3, sp: `Nora svarer «Ja, nu begynder jeg at forstå det tilbunds». Hva spør Helmer om, og hva svarer hun egentlig på? Bruk ordet undertekst.`, svar: `Helmer spør om hun forstår hva *hun* har gjort. Underteksten i svaret er at hun begynner å forstå hvem *han* er: en som tenker på sin egen ære mens hun tenker på å dø for ham.` },
        { grad: 4, sp: `En regissør vil flytte handlingen til i dag. Hva kan gjøre samme jobb som brevkassen med glassrute og lås? Foreslå én løsning og forklar hva som går tapt.`, svar: `Eksempel: en melding som vises på låst skjerm mens Helmer dusjer. Nora ser at den er kommet, men kan ikke slette den. Da beholder vi at hun ser faren uten å kunne stoppe den. Det som går tapt, er at hele huset har én kasse, og at mannen har nøkkelen etter vane og lov. I dag har de fleste hver sin telefon, så låsen sier mindre om hvem som bestemmer over familien.` },
        { grad: 5, sp: `Sluttscenen kan leses som en seier, en flukt eller en ulykke. Velg to av lesningene og drøft dem med belegg fra utdragene. Hva ville du bedt skuespilleren gjøre med stemmen i «Dette også»?`, svar: `*Seier:* Nora er rolig, deler ringer som likeverdig part og bruker korte, ferdige setninger. *Ulykke:* Hun forlater tre barn og går ut i natta uten inntekt i et samfunn der hun ikke er myndig. *Flukt:* I låsescenen vil hun ut i panikk, og man kan spørre om noe av det er igjen. Et godt svar holder belegg og tolkning fra hverandre og velger en regi som følger av lesningen, for eksempel en lav og flat stemme hvis utgangen er et valg hun har tenkt gjennom.` }
      ], antall: [0, 1, 1, 1, 1] },
    { navn: "To hundre og femti ord", ferd: ["s13-kortsvar"], km: "KM14239 KM14244", inn: [
      `På skriftlig eksamen i norsk er den første oppgaven et *kortsvar*. Du får ett eller to tekstvedlegg og skriver 200–300 ord. Så lite plass krever at hver setning gjør en jobb.

Et kortsvar er en liten, ferdig tekst med svar, bevis og slutt. Den har hele setninger og avsnitt, og den trenger ingen overskrift. Skriver du «I denne oppgaven skal jeg», har du brukt fem ord på ingenting.

### Påstand, eksempel, virkning

Hvert avsnitt i hoveddelen bygger du av tre ledd:

- *Påstand:* det du mener teksten gjør.
- *Eksempel:* stedet som viser det, gjerne med et kort sitat.
- *Virkning:* hva dette gjør med leseren eller med meningen i teksten.`,
      { f: merket13([["Helmer styrer hvem som får forlate rommet.", "Påstand", ROD13], ["Først «holder [han] hende tilbage», og så «låser [han] forstuedøren af».", "Eksempel", BLA13], ["Når makten vises som en nøkkel som blir vridd om, kan også den bakerste raden i salen se den.", "Virkning", GRO13]]), t: "Tre ledd, 37 ord." },
      `Virkningen er leddet som oftest mangler. «Det skaper spenning» teller ikke, for det kan sies om alt. Spør deg selv: Hva ville leseren ha tenkt eller følt annerledes hvis forfatteren ikke hadde gjort dette?

De samme tre leddene virker når oppgaven gjelder en reklame, et dikt eller et språktrekk. Er fortellingen i gang fra første setning, uten noen innledning, kan du skrive at den begynner *in medias res*, sitere åpningen og si hva det gjør med leseren. Et svar om *metaspråk*, altså språk om språk, trenger også et belegg.

### Les oppgaven som en bestilling

En kortsvarsoppgave har nesten alltid tre deler: et verb, et faglig redskap og en sak. «Gjør rede for hvordan *scenerommet og replikkene* viser *maktforholdet*» ber deg om å forklare (verbet) ved hjelp av scenerom og replikker (redskapet) hvem som bestemmer (saken). Strek under de tre før du åpner vedlegget. De som bommer på kortsvaret, har ofte forstått teksten, men svart på noe annet enn det oppgaven spør om.

Du kan for eksempel bli bedt om å

- sammenligne form eller innhold i to korte tekster
- gjøre rede for den retoriske situasjonen til en sakprosatekst, eller forklare hvordan appellformene er brukt
- vise hvordan en person, naturen eller samfunnet er framstilt
- beskrive særtrekk ved språket i en tekst
- plassere en tekst i den tida den er skrevet i
- reflektere over noe som gjelder språk, kultur og identitet

Alt dette kommer i boka. Formen på svaret er den samme hver gang.`,
      { tab: [["Åpning", "Vurdering"], ["Jeg har fått et utdrag fra et skuespill av Henrik Ibsen, som er en av Norges mest kjente forfattere.", "Sant, men uten svar. 19 ord brukt."], ["Ibsen bruker mange virkemidler i utdraget.", "Kan stå foran alle tekster som er skrevet."], ["Utdraget viser et ekteskap der den ene bestemmer hvem som får gå hvor.", "Svarer på oppgaven og lar leseren ane hvor resten går."]], t: "Tre måter å begynne på." },
      `### Et budsjett`,
      { f: budsjett13, t: "Et kortsvar på 250 ord. Tallene er et forslag. Har du ett sterkt punkt, kan du bruke mer på det." },
      `Legg svaret i den første eller andre setningen. Skriv så ett avsnitt om hvert punkt, og la det siste avsnittet være kort: Si hva punktene viser sammen, eller pek på noe som ikke passer helt inn. En oppsummering som gjentar åpningen, er bortkastet på så liten plass. Velg to punkter og la resten ligge. Fem virkemidler på 250 ord gir femti ord til hvert, og da rekker du bare å nevne dem.

### Den samme oppgaven, to svar

> Utdraget er fra tredje akt av *Et dukkehjem*. Gjør rede for hvordan scenerommet og replikkene viser maktforholdet mellom Nora og Helmer. Skriv 200–300 ord.

Utdraget er det du leste i forrige del, fra «Godnat, du min lille sangfugl» til «forstå det tilbunds». Svarene er skrevet for boka.`,
      { f: merk13(`I utdraget fra Et dukkehjem skal Helmer lese et brev. Nora tar på seg en kappe og sier at hun aldri skal se ham mer. Hun vil løpe ut, men da kommer Helmer ut av rommet sitt med brevet i hånda og roper «Nora!». Hun sier at hun vet hva som står i det, og at hun vil gå. Så låser han døra og sier at hun må stå til regnskap. [1]

Maktforholdet er at Helmer har makten. [2] Dette ser vi på at han låser døra, som er et virkemiddel. [3] Det er også mange utropstegn, noe som skaper spenning. Nora har mindre makt, for hun vil ut og får ikke lov. På denne tida hadde menn mer makt enn kvinner, så det er typisk for realismen. [4]

Replikkene er korte og viser at de krangler. Helmer sier «Svar mig!», og det er ikke hyggelig sagt. Nora svarer ikke så mye. Til slutt sier hun «Ja, nu begynder jeg at forstå det tilbunds». Det betyr at hun skjønner at hun har gjort noe galt. [5]

Jeg synes utdraget er spennende, og det viser godt hvordan det var å være kvinne før i tiden. Heldigvis er det annerledes i dag, men det finnes fortsatt land der kvinner ikke får bestemme selv. [6]`, ["En tredel av svaret er *parafrase*: Handlingen fortelles på nytt. Sensoren har lest utdraget.", "Riktig påstand, men så vid at den ikke sier noe om dette utdraget.", "Et godt eksempel som blir kastet bort. Hvorfor er det sterkere enn en replikk?", "Kontekst uten kobling. Hva i utdraget blir klarere av den?", "Overser underteksten. Noras blikk og «stivnende udtryk» peker en annen vei.", "Meninger om temaet svarer ikke på oppgaven."], { tittel: "Svar A" }), t: "Middels eller litt under. Eleven har forstått handlingen og har ett godt eksempel, men analyserer lite." },
      { f: merk13(`Utdraget viser et ekteskap der den ene bestemmer hvem som får gå hvor. [1] Ibsen viser det først i rommet og så i språket.

Når utdraget begynner, går Helmer inn på arbeidsrommet sitt og «lukker døren efter sig». Nora har ikke noe slikt rom. Hun «famler omkring» i stua, pakker seg inn i Helmers kappe og vil «styrte ud igennem forstuen». To ganger ber hun om å få slippe ut. Helmer svarer med kroppen: Først holder han henne tilbake, så låser han døra. [2] En gift kvinne var umyndig i 1879. I denne sceneanvisningen kan publikum se loven bli vridd om i låsen. [3]

Replikkene følger samme mønster. Helmer bruker imperativ og spørsmål som ikke gir rom for svar: «Svar mig! Forstår du det?» Ordet «regnskab» gjør ham til sjef og henne til en ansatt som har tatt av kassa. [4] Mens han krever, tenker Nora på hvordan det skal gå med ham: «Du skal ikke bære det for min skyld.»

I den siste replikken begynner makten likevel å flytte seg. [5] Nora slutter å be. Hun ser «ufravendt på ham», og svaret hennes gjelder noe annet enn spørsmålet. Helmer spør om hun forstår hva hun har gjort. «Ja, nu begynder jeg at forstå det tilbunds», sier hun, og det hun forstår, er hvem han er. Døra er fremdeles låst, men nå er det Helmer som ikke skjønner hva som skjer i rommet. [6]`, ["Svaret kommer i første setning, og neste setning viser planen.", "Tre korte sitater som er vevd inn i egne setninger.", "Kontekst som forklarer akkurat dette stedet.", "Et enkelt ord tolkes presist.", "Et «likevel» som viser at eleven ser mer enn én ting i teksten.", "Kort slutt som går et skritt videre uten å gjenta."], { tittel: "Svar B" }), t: "Et svært godt svar på omtrent 220 ord. Det nevner få ting og går langt inn i dem.", stor: true },
      { regel: `**Tre spørsmål før du leverer et kortsvar:** Står svaret i de to første setningene? Har hvert avsnitt et sitat eller en presis henvisning? Kan du stryke noe uten at svaret blir dårligere?` } ],
      oppg: [
        { grad: 2, sp: `Hvilket ledd mangler: påstand, eksempel eller virkning? a) «Nora hvisker ordet *Aldrig* tre ganger på rad.» b) «Sceneanvisningen gjør at vi kjenner panikken i kroppen.» c) «Helmer snakker til Nora som om hun var hans ansatte.»`, svar: `a) Dette er et eksempel. Påstanden og virkningen mangler. b) Dette er en virkning. Eksemplet (hvilken sceneanvisning?) og påstanden mangler. c) Dette er en påstand. Eksemplet mangler, for eksempel «står mig til regnskab», og så virkningen.` },
        { grad: 3, sp: `Stryk alt som ikke gjør en jobb. Skriv om til høyst 25 ord: «I dette utdraget som jeg nå har lest, kan man på mange måter si at forfatteren bruker mange virkemidler, blant annet gjentakelse, og dette er med på å skape en viss spenning for den som leser.»`, svar: `Eksempel på 21 ord: «Nora gjentar «Aldrig» fire ganger, og de korte ordene lar oss høre hvordan pusten går fortere enn hun klarer å tenke.»` },
        { grad: 4, sp: `Skriv om svar A så det blir et svar til karakteren 4. Du skal beholde eksemplet med låsen og bruke høyst 220 ord.`, svar: `Et godt svar stryker første avsnitt og begynner med påstanden. Låsen får sitt eget avsnitt med påstand, eksempel og virkning. Konteksten om umyndige kvinner kobles til låsen. Siste avsnitt om nåtida strykes. Den siste replikken til Nora trenger en tolkning som tar med blikket hennes. Kontroller at du har minst tre korte sitater.` },
        { grad: 5, sp: `Lag en egen kortsvarsoppgave til replikkene fra sluttscenen (fra «Se, her har du din ring tilbage»). Skriv oppgaveteksten slik den kunne stått på en prøve, og svar på den med 200–300 ord.`, svar: `Oppgaven bør ha et verb (*gjør rede for*, *sammenlign*, *forklar*), si hva svaret skal handle om, og kunne besvares ut fra teksten alene. Eksempel: «Gjør rede for hvordan setningslengden og ringen viser at forholdet mellom Nora og Helmer har endret seg.» I svaret kan du peke på at replikkene er korte og like lange, at Helmer spør og Nora avgjør, og at bytting av ringer er et bryllup baklengs.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: tre dommer", km: "KM14237 KM14238 KM14239", inn: [
      `Vinteren 1879–1880 ble *Et dukkehjem* vurdert av mange. Her er tre av dem. Les dem før du ser på oppgavene.`,
      { les: "Morgenbladets anmelder", tekst: "Digteren maa stille Kravet i hele dets ubønhørlige Strenghed og Konsekvense uden Hensyn til – den jævne Hverdagslighed", av: "Usignert anmeldelse i Morgenbladet 10. desember 1879" },
      { les: "Fredrik Petersen", tekst: "Samfundet behøver den guddommelige Idealitet, behøver Troen paa det Godes og det Skjønnes Ide for at kunne bestaa.", av: "Aftenbladet, januar 1880. Petersen var teolog" },
      { les: "Gina Krog", tekst: "for os, som har ventet paa, at dette skulde siges, for os var det, da vi hørte [Bogens Ord om ‹det Vidunderlige›], som naar Festen begynder at ringes ind efter de mange Hverdage", av: "Aftenbladet 1880, undertegnet «G–g». Krog ble seinere en av lederne i kampen for stemmerett" },
      { f: kjede13("Tre målestokker", [["Kunsten", "Er det|konsekvent?", GRA13], ["Samfunnet", "Er det|oppbyggelig?", OKER13], ["Oss", "Er det|sant for oss?", GRO13]], false), t: "Tekstene er sitert etter innledningen til Et dukkehjem i Henrik Ibsens skrifter." },
      `De tre leser den samme slutten og kommer til hvert sitt svar, fordi de måler med ulike ting. Å finne målestokken i en anmeldelse er ofte mer opplysende enn å finne ut om anmelderen likte stykket. Morgenbladet var en konservativ avis. At den forsvarte slutten, viser at man ikke uten videre kan slutte fra avisens politikk til anmelderens dom.

Slike tekster kalles *resepsjon*: måten et verk er blitt mottatt på. I en tolkning er resepsjonen en kilde til tida, og den kan gi deg en motstander å diskutere med. Den er ikke bevis for hva teksten betyr. At mange ble sinte i 1880, viser først og fremst hva de tok for gitt.

### Det vidunderlige

Krog viser til «det vidunderlige». Ordet går igjen gjennom hele stykket, og leseren får vite hva Nora legger i det først til slutt. Da er brevet lest og brent, og Helmer har spurt hvordan han mistet kjærligheten hennes. Les replikkene langsomt, som et regnskap: Nora fører opp det hun ventet, og det hun fikk. Legg merke til hvem som nå har de lange replikkene, og hvem som får spørsmål. I låsescenen var det omvendt.`,
      { les: "Fra tredje akt av «Et dukkehjem»", tekst: `**NORA:** Ja, det kan jeg godt. Det var iaften, da det vidunderlige ikke kom; for da så jeg, at du ikke var den mand, jeg havde tænkt mig.

**HELMER:** Forklar dig nøjere; jeg begriber dig ikke.

**NORA:** Jeg har ventet så tålmodigt nu i otte år; for, Herregud, jeg indså jo nok, at det vidunderlige kommer ikke sådan til hverdags. Så brød dette knusende ind over mig; og da var jeg så usvigelig viss på: nu kommer det vidunderlige. Da Krogstads brev lå derude, – aldrig faldt det mig med en tanke ind, at du kunde ville bøje dig under dette menneskes vilkår. Jeg var så usvigelig viss på, at du vilde sige til ham: gør sagen bekendt for hele verden. Og når det var sket –

**HELMER:** Ja hvad så? Når jeg havde prisgivet min egen hustru til skam og skændsel –!

**NORA:** Når det var sket, da tænkte jeg så usvigelig sikkert, at du vilde træde frem og tage alt på dig og sige: jeg er den skyldige.

**HELMER:** Nora –!

**NORA:** Du mener, at jeg aldrig vilde taget imod et sligt offer af dig? Nej, det forstår sig. Men hvad vilde mine forsikringer gælde ligeover for dine? – Det var det vidunderlige, som jeg gik og håbed på i rædsel. Og for at hindre det, var det, at jeg vilde ende mit liv.

**HELMER:** Jeg skulde gladelig arbejde nætter og dage for dig, Nora, – bære sorg og savn for din skyld. Men der er ingen, som ofrer sin ære for den man elsker.

**NORA:** Det har hundrede tusend kvinder gjort.

**HELMER:** Å, du både tænker og du taler som et uforstandigt barn.

**NORA:** Lad gå. Men du hverken tænker eller taler som den mand, jeg skal kunne slutte mig til.`, av: "Henrik Ibsen: Et dukkehjem (1879), etter Henrik Ibsens skrifter" } ],
      oppg: [
        { grad: 1, sp: `Hvem av de tre er for slutten, og hvem er imot?`, svar: `Morgenbladets anmelder og Gina Krog er for. Fredrik Petersen er imot.` },
        { grad: 2, sp: `Finn et bilde i teksten til Gina Krog og forklar det.`, svar: `Hun sammenligner replikken om det vidunderlige med klokker som ringer inn en høytid etter mange hverdager. Bildet sier at noe man lenge har ventet på, endelig begynner.` },
        { grad: 3, sp: `Hvilken av de tre bygger på et kunstsyn som realismen gjorde opprør mot? Begrunn med to ord fra teksten.`, svar: `Fredrik Petersen. Ordene «Idealitet» og «Skjønnes» viser at han vil at kunsten skal løfte leseren mot et ideal. Realismen ville vise det som er, også når det er stygt og uløst.` },
        { grad: 3, sp: `Krog skriver «for os» to ganger. Hvem er «os», og hva gjør gjentakelsen med avsenderen?`, svar: `«Os» er kvinnene som har ventet på at noen skulle si dette. Gjentakelsen gjør henne til talsperson for en gruppe. Hun låner styrke av de andre, og leseren må ta stilling til om hun eller han hører til.` },
        { grad: 3, sp: `«Hvad vilde mine forsikringer gælde ligeover for dine?» Forklar hva Nora mener, og koble det til loven i 1879.`, svar: `Nora mener at ingen ville tro henne hvis hun sa sannheten og Helmer sa noe annet. Ordet til en mann veide tyngre. En gift kvinne var umyndig og kunne ikke ta økonomisk ansvar på egen hånd. Setningen viser at hun kjenner reglene for hvem som blir hørt, enda Helmer sier at hun ikke forstår samfunnet.` },
        { grad: 4, sp: `Skriv et kortsvar på 200–300 ord: Gjør rede for hvordan Petersen og Krog begrunner synet sitt på *Et dukkehjem*. Hva er de uenige om?`, svar: `Svaret bør komme raskt: De er uenige om hva litteraturen skal gjøre for samfunnet. Petersen begrunner med samfunnet som helhet: Det trenger troen på det gode og skjønne «for at kunne bestaa». Krog begrunner med en erfaring hos en gruppe. Vis hvordan ordvalget følger av dette: han har store, abstrakte ord med stor bokstav, hun har et bilde av kirkeklokker og hverdager. Et svært godt svar ser at begge låner språk fra religionen, men bruker det hver sin vei.` },
        { grad: 5, sp: `I dag spilles *Et dukkehjem* over hele verden. Skriv en anmeldelse på 150–200 ord av slutten, slik en leser i dag kunne skrevet den, og gjør målestokken din tydelig uten å si «min målestokk er».`, svar: `Anmeldelsen må ha en dom, en begrunnelse med minst én detalj fra teksten og et språk som avslører hva du verdsetter. Måler du med troverdighet, skriver du om hvor Nora skal sove den natta. Måler du med form, skriver du om lyden av en port vi aldri ser. La noen lese den og gjette målestokken. Klarer de det, har du lyktes.` }
      ] }
  ],
  sam: ["Realismen setter problemer under debatt med vanlige mennesker, egen samtid og konkrete detaljer.", "Naturalismen ser mennesket som et resultat av arv og miljø, og viser sjelden en utvei.", "I et drama ligger meningen i replikkene, sceneanvisningene og det som ikke blir sagt.", "Følg dørene: Hvem kan gå, hvem må bli, og hvem har nøkkelen?", "Et kortsvar er 200–300 ord med svaret først, to punkter og en kort slutt.", "Påstand, eksempel, virkning. Virkningen er leddet som oftest mangler."],
  samf: kjede13("Slik bygger du et avsnitt", [["Påstand", "Hva gjør|teksten?", ROD13], ["Eksempel", "Hvor ser|du det?", BLA13], ["Virkning", "Hva gjør det|med leseren?", GRO13]]) };

bok("norsk-13", { navn: "Norsk VG3", under: "Døra", fag: ["lesing", "skriving"], trinn: 13, sett: ["norsk-vg3"], tegn: [],
  om: "Rett før jul i 1879 hørte et teaterpublikum i København en port smelle igjen. Ingen så den. Lyden ble diskutert i avisene hele vinteren, og den er ikke ferdig diskutert ennå.\n\nHvem har nøkkelen? Boka går gjennom tolv dører, fra Ibsens stue til i dag: en krok på et skur, en port med nummer 13, et passord ved en elv, et bibliotek som var stengt for den som spurte. Underveis lærer du å tolke litteratur og sakprosa, å skrive essay og fagartikler og å stå støtt på eksamen i begge målformene.",
  forside: forside13,
  bruk: `**Boka følger ett spørsmål: Hvem har nøkkelen?** Hvert kapittel har sin egen dør. Kapitlene henger sammen, men du kan slå opp i dem hver for seg.

**Dørene er ekte, og de siterte tekstene er det også.** De er gjengitt med den rettskrivingen kilden har. Der noe er utelatt, står det […]. Tekster av forfattere som døde etter 1955, er vernet av opphavsretten. Dem forteller vi om uten å sitere, og du finner dem på biblioteket eller på nb.no.

**Elevsvarene, artiklene, essayene, samtalene, annonsene og andre moderne tekster er skrevet for boka,** og personene i dem er oppdiktet. Det står ved hver av dem.

**«Test deg selv»** står til slutt i hvert kapittel, med en ukjent tekst og oppgaver som blander det du har lært. Prøv uten å bla tilbake.

**Nynorsk** møter du gjennom hele boka. Kapittel 6 er et samlet opplegg for deg som har nynorsk som sidemål. Har du nynorsk som hovedmål, kan du bruke tabellene den andre veien.

**Eksamen** er beskrevet slik Utdanningsdirektoratet beskrev den i 2026. Slikt endrer seg. Se på udir.no og spør læreren din om hva som gjelder for deg.

**Oppgavene** er merket med fem grader. På de øverste finnes det ofte flere gode svar. Da viser fasiten et forslag og hva som gjør det godt.`,
  ord: {
    "absurd teater": "drama fra 1950-årene der handling og språk går i ring",
    "adaptasjon": "at et verk blir laget om til en annen form",
    "affordans": "det en uttrykksform er særlig godt egnet til",
    "allusjon": "indirekte hentydning til en annen tekst",
    "allvitende forteller": "forteller som kan være overalt og kjenne tankene til alle",
    "apokope": "at den siste vokalen i et ord faller bort",
    "arv og miljø": "tanken om at mennesket formes av slekt og omgivelser. Sentral i naturalismen",
    "avløsning": "at ord og bilde gir ulike deler av meningen",
    "belegg": "steder i en tekst som støtter det du påstår",
    "besjeling": "når noe i naturen eller en ting får menneskelige trekk",
    "denotasjon": "det et ord viser til",
    "dialekt": "talemål som hører til et geografisk område",
    "diegetisk lyd": "lyd som hører til i handlingen, så personene kan høre den",
    "diftong": "to vokaler i samme staving",
    "digresjon": "sidesprang i en tekst, som gjerne kommer hjem med noe nytt",
    "dobbel bestemthet": "at bestemt form markeres både foran og bak: *den store bilen*",
    "dramatisk ironi": "når publikum vet mer enn en person på scenen",
    "episk teater": "teater som bryter innlevelsen så publikum skal tenke. Knyttet til Bertolt Brecht",
    "etterrettelig": "slik at leseren alltid ser hva som er ditt, og hva som er hentet fra andre",
    "fagfellevurdert": "lest og vurdert av andre forskere før publisering",
    "fjerde vegg": "den usynlige veggen mellom scenen og salen",
    "fonologi": "læren om språklydene",
    "forankring": "at ord forteller hvordan et bilde skal forstås",
    "formverk": "reglene for hvordan ord bøyes",
    "frie vers": "dikt uten fast rim og rytme",
    "idiolekt": "måten én person snakker på",
    "in medias res": "å begynne fortellingen midt i handlingen",
    "innrømmelse": "at avsenderen gir motparten rett i noe før svaret kommer",
    "intertekstualitet": "forbindelsene mellom tekster",
    "inversjon": "at verbet kommer før subjektet når noe annet står først",
    "jambisk": "rytme der en svak staving følges av en sterk",
    "kampdiktning": "litteratur som vil få leseren til å handle",
    "kasus": "bøyingsform som viser hva ordet gjør i setningen",
    "kodeveksling": "å veksle mellom to språk i samme samtale",
    "konnotasjon": "det et ord vekker av følelser og tanker",
    "ladd ord": "ord som bærer med seg en dom, positiv eller negativ",
    "leksikon": "ordforrådet i et språk",
    "manipulerende design": "utforming som gjør ett valg lett og et annet tungt",
    "metafiksjon": "at en tekst gjør oppmerksom på at den er diktning",
    "modernisme": "kunst som bryter med vant form for å vise en verden i oppløsning",
    "morfologi": "læren om bøying og ordlaging",
    "multietnolekt": "måte å snakke på i flerspråklige miljøer, med trekk fra mange språk",
    "målmerke": "språktrekk som skiller talemål fra hverandre på kartet",
    "naturalisme": "retning i 1880-årene som viste mennesket styrt av arv, drifter og miljø",
    "novellette": "liten novelle",
    "nyrealisme": "brede, troverdige romaner om slekt, arbeid og moral, omkring 1905–1940",
    "nyromantikk": "retning i 1890-årene som var opptatt av stemninger, drømmer og det ubevisste",
    "palatalisering": "j-aktig uttale av n, l, t eller d",
    "parafrase": "gjenfortelling med egne ord",
    "parallell oppbygning": "sammenligning der den ene teksten behandles ferdig før den andre",
    "pastisj": "etterligning av en stil uten å gjøre narr",
    "primærkilde": "det du selv undersøker, for eksempel et dikt, et intervju eller en lov",
    "problemstilling": "spørsmålet en fagtekst eller et framlegg skal svare på",
    "punktvis oppbygning": "sammenligning der hvert avsnitt tar ett punkt i begge tekstene",
    "realisme": "retning på 1800-tallet som satte problemer i samtida under debatt. Også en skrivemåte",
    "regionalisering": "at talemålene i en region blir likere hverandre",
    "resepsjon": "måten et verk blir mottatt på",
    "retrospeksjon": "tilbakeblikk i en fortelling",
    "retrospektiv teknikk": "når det avgjørende har hendt før handlingen begynner og avsløres underveis",
    "revitalisering": "arbeid for å få et truet språk i bruk igjen",
    "ringkomposisjon": "når en tekst slutter slik den begynte",
    "sammenligningspunkt": "sted der to tekster møtes og kan holdes opp mot hverandre",
    "sceneanvisning": "forfatterens beskrivelse av rom, bevegelser og lyder i et drama",
    "skibbolet": "kjennetegn som røper hvilken gruppe noen hører til",
    "skjult premiss": "noe et argument forutsetter uten å si det",
    "sosiolekt": "talemål som hører til en sosial gruppe",
    "språkbytte": "at en gruppe går over fra ett språk til et annet",
    "synsvinkel": "hvem vi opplever handlingen sammen med",
    "syntaks": "læren om hvordan ord blir til setninger",
    "tese": "hovedpåstanden i en tolkning eller en artikkel",
    "tilsvar": "svar på en innvending",
    "tolkning": "begrunnet forslag til hva noe i en tekst kan bety",
    "tonegang": "om et ord begynner lavt (lågtone) eller høyt (høgtone)",
    "umyndig": "uten rett til å inngå avtaler og råde over egne penger",
    "undertekst": "det en person mener uten å si det",
    "utvidet metafor": "bilde som fortsetter gjennom hele teksten",
    "vektor": "linje eller retning som leder blikket i et bilde",
    "vendepunkt": "stedet i en handling der forholdet mellom personene snur",
    "verfremdung": "grep som gjør det kjente fremmed, så publikum tenker over det",
    "virkelighetslitteratur": "litteratur som bruker virkelige mennesker og hendelser fra forfatterens liv, også kalt autofiksjon",
  } }, () => [kapittel1]);
BOKER["norsk-13"].v = v13;
}
