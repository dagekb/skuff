/* Norsk 7: «Hvem er Ingen?» Fem elever på 7. trinn lager skoleavisa Ospeløvet, og noen legger tekster i postkassa deres, signert «Ingen».
   Byen Ospevik, skolen, avisa og alle folkene er funnet på. Det som står om språk, lover, presse, forfattere og osp, er fakta.
   Avisa: Ospeløvet, «bladet som beveger seg». Kommer ut fredager. Kassa ble hengt opp torsdag 1. april 2027.
   Kapittel og uke: 1 = uke 14 (5.–9. april), 2 = uke 15, 3 = uke 16 (19.–23. april), 4 = uke 17, 5 = uke 18 (3.–7. mai, Kristi himmelfart 6. mai, avisa kom onsdag 5.), 6 = uke 19 (møte torsdag 13. mai, avis fredag 14.),
   7 = uke 20 (tirsdag 18. mai, for mandag er 17. mai), 8 = uke 21, 9 = uke 22 (31. mai–4. juni), 10 = uke 23 og 24 (sommerfest torsdag 17. juni, siste avis fredag 18. juni).
   Folkene: Vilde (redaktør), Yusuf (tall, lister og fakta), Sindre (setter sidene og tar bilder), Zofia (tegner, snakker polsk hjemme), Inga (skriver reportasjer, familie fra Porsanger, skriver Iŋgá fra kapittel 9),
   Magnhild (norsklærer og rådgiver, fra Volda, skriver nynorsk), Reidar (vaktmester, fra Namdalen), Kristoffer i 7B (laget den falske teksten), rektor Tveit. 24 elever i 7A.
   Gåten: Ingen er Sindre. Skriver på oldemors danske skrivemaskin (fra før 1948, uten å) hjemme hos pappa. Bor der annenhver uke, så tekstene kommer bare i partallsuker (14, 16, 18, 20, 22, 24).
   Grunnen: i oktober 2024, i 5. klasse, tok Vilde bilde av diktet hans om oldemor og delte det i klassechatten uten å spørre. Klassen lo i ukevis. Vilde husker det ikke før i kapittel 10.
   Oldemor Agnete: født 1930 i Danmark, fikk maskinen til konfirmasjonen i 1945, kom til Norge i 1952, døde høsten 2022. Sindre er født i 2014.
   Spor: aa i stedet for å (1), «frokost klokka halv ett» (1, løses i 8: dansk frokost er lunsj), e-en som hopper (1), partallsuker (tidslinja i 1, 4 og 9), Sindre skriver loggen i passiv («ble lagt»), de andre skriver «jeg fant» (1, 5, 7; forklares i 10),
   den korte siste linja (2), svaret på spørsmål 6 som ble strøket på møtet (6 og 7), diktet i kapittel 7 der første bokstav i hver linje blir SINDRE (forklares først i 10), fem språkportretter der ett er signert Ingen (9).
   Løsningen skal ikke røpes før kapittel 10, verken i tekst, figur, fasit, ordliste eller baksidetekst.
   Tegnesakene her deles med norsk-7b.js … norsk-7h.js gjennom BOKER["norsk-7"].v. */
{
const PAPIR = "#fbf7ea", BL = "#25211c", OSP = "#7d9a35", OSP2 = "#a9c057", GUL = "#e8b93a", KORK = "#c99b63", ROD = "#c23f1c", BLAA = "#2f6690", LILLA = "#7a4b9a", GRONN = "#2f7a4c", ORA = "#c26a12", GRAA = "#6b6f76";
const p7 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const r7 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const c7 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const e7 = (x, y, a, b, f, x2 = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}" ${x2}/>`;
const g7 = (x, y, s, inni, rot = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${rot ? ` rotate(${rot})` : ""} scale(${s})">${inni}</g>`;
const lesbar7 = f => [ROD, BLAA, LILLA, GRONN, ORA].includes(f) ? `color-mix(in srgb,${f} 72%,var(--ink))` : f; // farget tekst må kunne leses også i mørkt tema
const t7 = (x, y, t, { s = 15, a = "middle", f = "var(--ink)", v = 700, font = "", kurs = false } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${lesbar7(f)}"${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}>${escT(String(t))}</text>`;
const ark7 = (b, h, inni, alt, maks) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
const pil7 = (x1, y1, x2, y2, f = "var(--ink)", w = 2.4) => { const v = Math.atan2(y2 - y1, x2 - x1), q = (a, l) => [rd(x2 - Math.cos(v + a) * l), rd(y2 - Math.sin(v + a) * l)], A = q(.45, 11), B = q(-.45, 11); return p7(`M${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}M${A}L${rd(x2)} ${rd(y2)}L${B}`, "none", f, w); };
const MONO = `'Liberation Mono','Courier New',Courier,monospace`;
/* ---------- Skrivemaskinteksten: å blir aa, og e-en sitter litt høyere enn de andre bokstavene ---------- */
const mtegn = s => escT(s.replace(/å/g, "aa").replace(/Å/g, "Aa")).replace(/&[a-z#0-9]+;|e/g, m => m === "e" ? `<span style="position:relative;top:-.17em">e</span>` : m);
const maskin = (t, { b = 460, s = 15, rot = 0, vers = false } = {}) => (rot ? `<div style="padding:${Math.ceil(b * Math.sin(Math.abs(rot) * Math.PI / 180) / 2) + 3}px 0">` : "") + `<div role="img" aria-label="${escT("Maskinskrevet ark: " + t.replace(/\s+/g, " ").replace(/"/g, ""))}" style="max-width:${b}px;margin:0 auto;padding:22px 24px 26px;background:${PAPIR};color:${BL};border:1px solid #d8cfb6;box-shadow:2px 3px 0 rgba(60,45,20,.14);font:400 ${s}px/1.62 ${MONO};text-align:left${rot ? `;transform:rotate(${rot}deg)` : ""}">${t.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .85em">${a.split("\n").map(l => vers ? `<span style="display:block;padding-left:1.6em;text-indent:-1.6em">${mtegn(l.trim())}</span>` : mtegn(l.trim()) || "&nbsp;").join(vers ? "" : "<br>")}</p>`).join("")}</div>` + (rot ? "</div>" : "");
/* ---------- En samtale delt i to figurer, så den kan brytes over to sider. Hver person beholder fargen sin ---------- */
const chat7 = (l, fra, til) => { const b = F.chat(l).slice(0, -6).split(/(?=<div class="fc )/); return b[0] + b.slice(1).slice(fra, til).join("") + "</div>"; };
/* ---------- Loggboka i redaksjonen: [[dato, tekst, navn], …] ---------- */
const logg = (rader, { tittel = "Loggboka" } = {}) => `<div style="max-width:520px;margin:0 auto;background:#f4f7f2;color:${BL};border:1px solid #c3cfc0;border-left:14px solid #44613b;border-radius:4px;padding:10px 16px 12px;text-align:left;font-size:.95em;line-height:1.45"><b style="display:block;font-size:.82em;letter-spacing:.05em;color:#44613b;margin-bottom:.2em">${escT(tittel)}</b>${rader.map(([d, t, n]) => `<p style="margin:0;padding:.38em 0;border-top:1px solid #cfdacb"><b>${escT(d)}.</b> ${T(t)}${n ? ` <i style="color:#44613b">${escT(n)}</i>` : ""}</p>`).join("")}</div>`;
/* ---------- Ospeblad: hjerterundt, bølgete kant, lang stilk. Origo er der stilken fester seg ---------- */
const blad = (f = OSP, k = "#5b7422", stilk = true) => (stilk ? p7("M0 0C6 18 2 34 10 54", "none", k, 3.4) : "") + p7("M0 0C-14 5 -26 0 -34 -9C-42 -14 -40 -24 -45 -31C-44 -40 -48 -48 -42 -56C-40 -65 -34 -68 -28 -75C-20 -80 -14 -87 -4 -92C4 -87 12 -83 18 -77C27 -73 30 -66 38 -60C40 -51 46 -46 44 -37C46 -29 40 -23 38 -14C29 -3 14 5 0 0Z", f, k, 2.2) + p7("M0 0C-2 -28 -2 -56 -4 -82M-1 -14C-14 -20 -24 -28 -31 -38M-2 -34C-14 -40 -22 -50 -26 -60M0 -14C12 -20 24 -28 31 -36M-1 -34C10 -40 20 -48 26 -58", "none", k, 1.5);
/* ---------- Avisforsiden ---------- */
const avis = (nr, dato, hoved, ingress, saker = [], { b = 470 } = {}) => `<div style="max-width:${b}px;margin:0 auto;background:#fffdf7;color:${BL};border:1px solid #cfc8b8;box-shadow:3px 4px 0 rgba(60,45,20,.13);padding:14px 18px 16px;text-align:left;font-family:Kildeserif,Georgia,serif;line-height:1.34"><div style="display:flex;align-items:center;justify-content:center;gap:8px;border-bottom:3px double ${BL};padding-bottom:6px"><svg viewBox="-52 -98 104 158" style="width:26px;height:38px;flex:none" aria-hidden="true">${blad()}</svg><b style="font-size:33px;font-weight:700;letter-spacing:.01em;line-height:1">Ospeløvet</b></div><div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px;border-bottom:1px solid ${BL};padding:3px 0;margin-bottom:9px"><span>Nr. ${nr}</span><i>Bladet som beveger seg</i><span>${escT(dato)}</span></div><b style="display:block;font-size:25px;line-height:1.1;margin-bottom:5px">${escT(hoved)}</b><p style="margin:0 0 9px;font-size:15.5px">${T(ingress)}</p>${saker.length ? `<div style="display:grid;grid-template-columns:repeat(${saker.length},1fr);gap:14px;border-top:1px solid ${BL};padding-top:8px">${saker.map(([h, t]) => `<div><b style="display:block;font-size:15.5px;line-height:1.15;margin-bottom:2px">${escT(h)}</b><span style="font-size:13px;line-height:1.3;display:block">${T(t)}</span></div>`).join("")}</div>` : ""}</div>`;
/* ---------- Veggen: korktavle med lapper. [tekst, farge?, strøket?] ---------- */
const vegg = (lapper, tittel = "HVA VET VI OM INGEN?") => `<div style="max-width:600px;margin:0 auto;background:${KORK};border:9px solid #7b5530;border-radius:6px;padding:14px 12px 16px;color:${BL};text-align:left"><b style="display:block;text-align:center;font-size:15px;letter-spacing:.06em;background:${PAPIR};width:max-content;max-width:100%;margin:0 auto 12px;padding:3px 12px;transform:rotate(-1deg)">${escT(tittel)}</b><div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px">${lapper.map(([t, f = "#fff3a8", strok], i) => `<div style="background:${f};width:158px;padding:15px 10px 9px;font-size:14px;line-height:1.32;box-shadow:2px 3px 0 rgba(50,30,10,.25);position:relative;transform:rotate(${[-1.6, 1.2, -.7, 1.8, -1.2, .8][i % 6]}deg)"><span style="position:absolute;left:50%;top:4px;width:9px;height:9px;margin-left:-4px;border-radius:50%;background:${ROD}"></span>${strok ? `<s>${T(t)}</s>` : T(t)}</div>`).join("")}</div></div>`;
/* ---------- Setningen delt i ledd: [[ord, navn på leddet, farge], …] ---------- */
const LF = { S: ["subjekt", BLAA], V: ["verbal", ROD], DO: ["direkte objekt", GRONN], IO: ["indirekte objekt", LILLA], P: ["predikativ", ORA], A: ["adverbial", GRAA], hel: ["helsetning", BLAA], ledd: ["leddsetning", ORA], bi: ["bindeord", LILLA] };
const setn = (biter, s = 18) => `<div style="display:flex;flex-wrap:wrap;gap:8px 6px;justify-content:center;font-size:${s}px;line-height:1.25">${biter.map(([o, k, f]) => { const [n, fa] = LF[k] || [k, f ? (FARGE[f] || f) : ""]; return n && fa ? `<span style="display:inline-flex;flex-direction:column;align-items:center"><span style="background:color-mix(in srgb,${fa} 15%,var(--kort));border:2px solid ${fa};border-radius:6px;padding:4px 9px;color:var(--ink)">${escT(o)}</span><small style="font-size:12.5px;font-weight:700;color:var(--ink);margin-top:3px">${escT(n)}</small></span>` : `<span style="padding:6px 1px">${escT(o)}</span>`; }).join("")}</div>`;
/* ---------- Pressekort ---------- */
const kort7 = l => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;max-width:620px;margin:0 auto">${l.map(([n, r, t, f]) => `<div style="border:2px solid ${f};border-radius:9px;background:var(--kort);text-align:left;overflow:hidden"><div style="background:${f};color:#fff;padding:3px 10px;font-size:11px;letter-spacing:.12em;font-weight:700">PRESSE</div><div style="padding:7px 10px 9px;line-height:1.3"><b style="font-size:18px">${escT(n)}</b><br><b style="font-size:13px;color:var(--svak)">${escT(r)}</b><p style="margin:4px 0 0;font-size:13.5px;line-height:1.33">${T(t)}</p></div></div>`).join("")}</div>`;
/* ---------- Skrivemaskinen sett forfra. Origo øverst i midten av valsen ---------- */
const maskinSvg = (linjer = [], { taster = false } = {}) => {
  const rad = (l, y, x0) => [...l].map((q, i) => c7(x0 + i * 31, y, 13, "#efe8d4", `stroke="#1d1a18" stroke-width="2.4"`) + (taster ? t7(x0 + i * 31, y + 5, q, { s: 14, f: "#1d1a18" }) : "")).join("");
  return r7(-120, -210, 240, 214, PAPIR, 2, `stroke="#cfc6ad" stroke-width="1.5"`) + linjer.map((q, i) => `<text x="-98" y="${-176 + i * 25}" font-size="17" font-family="${MONO}" fill="${BL}">${escT(q)}</text>`).join("")
    + r7(-178, -10, 356, 30, "#2a2724", 9) + c7(-186, 5, 15, "#1b1917") + c7(186, 5, 15, "#1b1917") + r7(-118, -15, 236, 7, "#8b8f94", 3) + p7("M-178 -2L-214 -26", "none", "#a9adb2", 6) + c7(-216, -28, 6, "#a9adb2")
    + p7("M-158 20H158L186 92L206 214Q206 236 184 236H-184Q-206 236 -206 214L-186 92Z", "#3d5a4c", "#22342b", 3) + p7("M-94 34H94Q86 78 0 82Q-86 78 -94 34Z", "#17211c") + Array.from({ length: 17 }, (_, i) => { const v = (i - 8) * .15; return p7(`M${rd(Math.sin(v) * 84)} ${rd(38 + Math.abs(v) * 3)}L${rd(Math.sin(v) * 26)} 74`, "none", "#aab0b0", 2.2); }).join("") + r7(-150, 40, 34, 26, "#2a4036", 13) + r7(116, 40, 34, 26, "#2a4036", 13)
    + rad("QWERTYUIOP", 112, -146) + rad("ASDFGHJKLÆØ", 144, -158) + rad("ZXCVBNM,.-", 176, -136) + r7(-108, 198, 216, 20, "#efe8d4", 10, `stroke="#1d1a18" stroke-width="2.4"`);
};
/* ---------- Postkassa ---------- */
const kasse = () => p7("M-70 -60Q-70 -92 -38 -92H70V70H-70Z", "#c0392b", "#7d2218", 4) + p7("M-38 -92Q-6 -92 -6 -60V70H70V-92Z", "#a93024", "#7d2218", 4) + r7(-60, -38, 44, 8, "#4b130d", 3) + r7(4, -46, 56, 42, PAPIR, 3) + t7(32, -30, "Tekster", { s: 11, f: BL }) + t7(32, -14, "til avisa", { s: 11, f: BL });
const konvolutt = (f = PAPIR) => r7(-60, -38, 120, 76, f, 3, `stroke="#b9ad8d" stroke-width="2"`) + p7("M-60 -36L0 10L60 -36", "none", "#b9ad8d", 2);
const forside7 = () => ark7(700, 780, r7(0, 0, 700, 780, "#e9efe0", 18) + [[70, 120, .8, 20, GUL], [610, 90, 1.05, -35, OSP], [640, 330, .7, 50, OSP2], [50, 420, .95, -25, OSP2], [96, 690, .8, 60, OSP], [612, 640, .9, -60, GUL], [330, 70, .55, 95, OSP2]].map(([x, y, s, r, f]) => g7(x, y, s, blad(f, f === GUL ? "#a97f16" : "#5b7422"), r)).join("") + r7(112, 700, 476, 16, "rgba(40,50,30,.18)", 8) + g7(350, 430, 1.18, maskinSvg(["Hvem har skrevet", "dette?", "", "", "          Ingen"])), "En gammel grønn skrivemaskin med et ark i. På arket står det: Hvem har skrevet dette? Ingen.", 640);
/* ---------- Ukelinja: uker7(14, 17, {14: "Ingen", 17: "?"}) ---------- */
const uker7 = (fra, til, m, farger = {}) => { const n = til - fra + 1, w = 64; return ark7(n * w + 16, 104, p7(`M8 40H${n * w + 8}`, "none", "var(--ink)", 3) + Array.from({ length: n }, (_, i) => { const u = fra + i, x = 8 + i * w + w / 2, k = m[u]; return c7(x, 40, 7, k ? farger[u] || ROD : "var(--kort)", `stroke="var(--ink)" stroke-width="2.4"`) + t7(x, 20, "uke " + u, { s: 14 }) + (k ? g7(x, 78, .4, konvolutt(farger[u] ? "#e3dccb" : PAPIR)) : ""); }).join(""), "Ukelinje. " + Object.entries(m).map(([u, k]) => `Uke ${u}: ${k}`).join(". "), Math.max(260, n * w + 16)); };
/* ---------- Kapittel 1 ---------- */
const T1 = `Før skolen er en skole, er den bare et hus.

Klokka sju står den med lysene av. Vaktmesteren låser opp en dør jeg ikke kan se, og så går lyset på, ett rom om gangen, som om noen går gjennom huset og vekker det.

Korridoren i andre etasje lukter grønnsåpe og våte votter, også i april. På veggen henger tjueseks knagger. Den nest siste er løs. Den har vært løs så lenge at ingen ser det lenger. Henger du jakka di der, faller den ned før du rekker å snu deg.

Så kommer de første. Man hører hvem det er på skrittene. Noen løper. Noen går som om gulvet er deres. Og noen går langs veggen, helt inntil, så de slipper å bestemme seg for hvem de skal si hei til.

Klokka åtte er det en skole igjen. Fire hundre stemmer på en gang.

Jakka mi ligger på gulvet.`;
const isfjell = ark7(420, 250, r7(0, 0, 420, 250, "#dcecf5", 8) + p7("M0 96H420V250H0Z", "#7fb0cc") + p7("M150 96L178 40L204 22L236 48L262 96Z", "#fff", "#9fc3d6", 2) + p7("M150 96H262L318 140L300 206L226 238L148 226L104 160Z", "#cfe5f0", "#9fc3d6", 2) + t7(206, 78, "«Jakka mi ligger på gulvet.»", { s: 13, f: BL }) + t7(208, 134, "Den hang på den løse knaggen.", { s: 13, f: BL }) + t7(206, 160, "Den som skriver, er på skolen.", { s: 13, f: BL }) + t7(204, 186, "Ingen tok den opp.", { s: 13, f: BL }) + t7(66, 30, "det som står", { s: 14, f: "#24506b" }) + t7(56, 122, "det vi må", { s: 14, f: "#123547" }) + t7(56, 139, "finne ut", { s: 14, f: "#123547" }), "Et isfjell. Over vannet: Jakka mi ligger på gulvet. Under vannet: Den hang på den løse knaggen. Den som skriver, er på skolen. Ingen tok den opp.");
const kapittel1 = { navn: "Ingen har skrevet", laer: ["å finne det som står mellom linjene, og bevise det", "å velge lesemåte og verktøy etter teksten og formålet", "å velge riktig sjanger, og kjenne igjen trekkene i den", "å skifte mellom formelt og uformelt språk", "å skrive med flyt for hånd og på tastatur"],
  inn: [`Utenfor vinduet til redaksjonen står en osp. Bladene på den skjelver selv når det nesten ikke blåser. Et *blad* er noe som vokser på et tre. Det er også noe man leser. Derfor heter skoleavisa i Ospevik *Ospeløvet*, og derfor står det under navnet: «Bladet som beveger seg».

Avisa har vært borte i elleve år. Våren 2027 får 7A lov til å starte den igjen. Redaksjonen er fem elever, en lærer og et rom i andre etasje der det før lå gymmatter. Det lukter fortsatt gymmatte.`,
    { f: kort7([["Vilde", "Redaktør", "Snakker fort. Vil vite alt, helst i går.", ROD], ["Yusuf", "Tall og fakta", "Lager liste over listene sine.", BLAA], ["Zofia", "Tegner", "Tegner når hun tenker. Teller på polsk.", LILLA], ["Sindre", "Sider og foto", "«Jeg flytter bare rundt på det dere skriver.»", GRONN], ["Inga", "Reporter", "Spør til hun får svar.", ORA], ["Magnhild", "Lærer og rådgiver", "Fra Volda. Skriv nynorsk på alt, også handlelista.", GRAA]]), t: "Pressekortene, tegnet av Zofia" },
    `Torsdag 1. april hengte de opp en rød postkasse utenfor kontoret. På lappen sto det *Tekster til avisa*. Siden det var 1. april, trodde hele skolen at kassa var en spøk, og fredag lå det bare en bananskrell i den.

Så kom mandag.`,
    { f: logg([["Torsdag 1. april", "Vi har hengt opp kassa. Den er KNALLRØD.", "Vilde"], ["Fredag 2. april", "Jeg fant ett bananskall. Ingen tekster.", "Yusuf"], ["Mandag 5. april", "En konvolutt ble lagt i kassa. Den er signert Ingen.", "Sindre"]]) },
    `I konvolutten lå to ark. Det øverste så slik ut:`,
    { f: maskin(`Til Ospeløvet

Her er en tekst. Dere kan trykke den hvis dere vil. Dere kan også la være.
Jeg skrev den på lørdag, rett etter frokost, klokka halv ett.

Ingen`), t: "Følgebrevet. Det er skrevet på en ekte skrivemaskin." },
    `«Hvem har skrevet det?» spurte Magnhild da hun kom inn.

«Ingen», sa Vilde.

«Nokon må ha gjort det», sa Magnhild.

Slik begynte det. I denne boka leser du det Ingen skriver, og alt det redaksjonen må lære for å lage avis og for å finne svaret. Sporene ligger framme hele veien. Du kan godt løse gåten før de gjør det.`],
  del: [
    { navn: "Skolen klokka sju", ferd: ["l7-mellom-linjene"], antall: 1, inn: [
      `Det andre arket hadde ingen overskrift. Vilde leste det høyt. Les det selv en gang i vanlig fart før du går videre.`,
      { les: "Skolen klokka sju", av: "Av Ingen. Overskriften er det Vilde som har laget.", tekst: T1 },
      `«Fint», sa Yusuf. «Men hva *handler* det om?»

På overflaten er det enkelt: En skole våkner, og ei jakke faller ned. Men de fleste som leser teksten, sitter igjen med noe mer. De blir litt triste, eller de tenker på noen bestemte. Det står ikke et eneste sted at noen er ensom. Likevel er det mange som tenker på akkurat det.`,
      { f: isfjell, t: "Det meste av et isfjell ligger under vannet. Slik er mange gode tekster også." },
      `### Spor + det du vet = det du skjønner

Å **lese mellom linjene** er å finne ut noe teksten ikke sier rett ut. Det er ikke det samme som å gjette. Du gjør tre ting:

1. Finn et **spor** i teksten, noe du kan peke på.
2. Tenk på hva du **vet** om mennesker og verden.
3. Legg de to sammen til en **slutning**.`,
      { eks: "«Og noen går langs veggen, helt inntil, så de slipper å bestemme seg for hvem de skal si hei til.» Hva slags elever er det snakk om?", los: ["Sporet: De går *helt inntil* veggen, og de *slipper* å bestemme seg.", "Det jeg vet: Den som er sikker på å få et hei tilbake, trenger ikke bestemme seg for noe. Man bare sier hei.", "Slutningen: De er usikre på om noen vil svare dem. De går der for ikke å bli sett.", "Kontroll: Finnes det noe i teksten som taler *mot*? Nei. De andre i avsnittet løper eller «går som om gulvet er deres». Motsetningen gjør slutningen sterkere."] },
      `### Når ord og handling ikke stemmer

Se ekstra nøye etter når en person *sier* én ting og *gjør* noe annet. Som regel er det handlingen du skal tro på. «Det går helt fint», sa hun og brettet servietten til den var på størrelse med et frimerke. Da går det nok ikke helt fint.

Se også etter det som **mangler**. Ingen skriver om lys, lukt, knagger og skritt. Men etter at jakka har falt, står det ikke at noen plukket den opp. Forfatteren kunne ha skrevet *Det var ingen som brydde seg*. I stedet stopper teksten, og så blir det stille. Det er sterkere, for da er det du som tenker setningen.`,
      { tenk: "Hvor mange ganger står ordet *ensom* i teksten? Hvilke tre steder får deg til å tenke på det likevel?", svar: "Null ganger. For eksempel: de som går langs veggen, knaggen «ingen ser lenger», og jakka som blir liggende." },
      { tab: [["Du sier …", "Du viser …"], ["Han var nervøs.", "Han leste den samme setningen fire ganger."], ["De var gode venner.", "Hun ga ham den største halvdelen uten å si noe om det."], ["Rommet var forlatt.", "Kalenderen på veggen viste februar."]], t: "Forfattere viser ofte i stedet for å si" },
      { feil: "Mange finner på en hel historie og kaller det å lese mellom linjene: «Ingen har flyttet hit fra en annen by, og derfor er han trist.»", rett: "Det står ikke noe om flytting i teksten, og det finnes ikke noe spor å peke på. Da er det dikting. En slutning må tåle spørsmålet «Hvor ser du det?»." },
      `Teksten sto på første side i nr. 1 fredag 9. april. Mandagen etter hadde Reidar, vaktmesteren, vært innom korridoren med skrutrekker. Den nest siste knaggen sitter nå som støpt. Hvem den hadde tilhørt, visste han ikke. Det sto ikke noe navn på den.`,
      { visste: "Den amerikanske forfatteren Ernest Hemingway sammenlignet god skriving med et isfjell. Forfatteren kan utelate mye, mente han, hvis han vet det selv. Leseren merker likevel at det er der." }],
      oppg: [
        { grad: 1, sp: "Finn setningen i «Skolen klokka sju» som viser at den som skriver, kjenner skolen godt. Skriv den av.", svar: "For eksempel: «Den nest siste er løs. Den har vært løs så lenge at ingen ser det lenger.» Det vet bare en som har vært der ofte." },
        { grad: 2, sp: "Fyll ut: spor + det jeg vet = slutning. a) *Hun hadde lagt fram skiftenøkkel, vaskeklut og tre bananer før hun krøp under bilen.* b) *Da bestefar ringte, skrudde Milo lyden av og la telefonen med skjermen ned.*", svar: "For eksempel: a) Hun regner med at det tar lang tid, for hun har med mat. b) Milo vil ikke snakke med bestefar akkurat nå, og kanskje har han litt dårlig samvittighet, siden han legger telefonen bort." },
        { grad: 3, sp: "Hvem sin jakke er det som ligger på gulvet, og hvor har den hengt? Bruk minst to spor i svaret.", linjer: 4, svar: "For eksempel: Det er jakka til den som skriver («jakka mi»). Den har trolig hengt på den nest siste knaggen, for der faller jakker ned." },
        { grad: 4, sp: "Skriv om, så leseren skjønner det uten at du sier det: a) Lina var misunnelig. b) Familien hadde dårlig råd. c) Han angret.", linjer: 6, svar: "For eksempel: a) «Så fint at du vant», sa Lina og så på skoene sine. b) Mor telte myntene to ganger og satte osten tilbake. c) Han skrev meldingen ferdig, slettet den og skrev den en gang til." },
        { grad: 5, sp: "Den første setningen er «Før skolen er en skole, er den bare et hus». Nest siste avsnitt sier «Klokka åtte er det en skole igjen». Hva er det egentlig som gjør et hus til en skole, ifølge teksten? Og hvorfor blir den siste setningen sterkere av det?", linjer: 6, svar: "For eksempel: Det er menneskene og stemmene som gjør huset til en skole. Når alle er på plass, burde alle høre til. Men jakka ligger på gulvet, så den som skriver, er en del av skolen uten at noen legger merke til det." }] },
    { navn: "Riktig verktøy til teksten", ferd: ["l7-strategi"], antall: [1, 1, 0, 1, 1], inn: [
      `Mandag morgen lå det fire ting på bordet i redaksjonen: arket fra Ingen, prislista fra trykkeriet, et klipp om avisas historie og et hefte på 23 sider som het *Regler for skoleaviser*. Vilde begynte øverst i heftet og leste. Etter et kvarter var hun på side fire, og hun husket ingenting.

Hun var ikke dårlig til å lese. Hun brukte feil verktøy.

En **lesestrategi** er et verktøy du velger. Før du leser, svarer du på to spørsmål: *Hva skal jeg bruke teksten til?* og *Hvordan er teksten bygd?* Det første bestemmer farten. Det andre bestemmer hva du gjør med blyanten.`,
      { tab: [["Formålet ditt", "Slik leser du", "På bordet i redaksjonen"], ["Finne én ting", "**Letelese:** la øynene løpe til du finner tallet eller ordet", "Hva koster 200 aviser?"], ["Få oversikt", "**Skumlese:** overskrifter, første setning i avsnittene, bilder", "Hva handler heftet om?"], ["Forstå og huske", "**Nærlese:** sakte, med pauser og blyant", "Regelen om bilder av elever"], ["Oppleve", "**Leseflyt:** i ett strekk, gjerne høyt", "Teksten fra Ingen"]], t: "Først: Hva skal du bruke den til?" },
      `Et verktøy kan byttes underveis. Yusuf skumleste heftet på to minutter, fant kapitlet «Bilder», og *der* satte han ned farten.

### Teksten bestemmer tegningen

En tekst er bygd på en bestemt måte. Finner du formen, vet du hva slags notat som passer.`,
      { tab: [["Teksten …", "Ord du ser etter", "Notatet"], ["går fram i tid", "først, i 1994, så, til slutt", "tidslinje"], ["sammenligner", "derimot, begge, mens", "tabell eller to ringer"], ["forklarer hvorfor", "fordi, derfor, førte til", "årsakskjede"], ["har mange sider ved ett tema", "også, dessuten, en annen", "tankekart"]], t: "Så: Hvordan er den bygd?" },
      { les: "Avisa som forsvant to ganger", av: "Klipp fra jubileumsheftet til Ospevik skole", tekst: `Ospeløvet kom ut første gang i 1994. Elevene skrev på papir, og ei av mødrene kopierte arkene på jobben sin om kvelden. Avisa ble så populær at hun måtte kjøpe med eget papir.

I 2003 fikk mora ny jobb. Da var det ingen kopimaskin lenger, og derfor ble det heller ingen avis.

Åtte år senere startet en ny gjeng den opp igjen, denne gangen på nett. De skrev om alt fra fotball til fiskekaker. Men i 2016 begynte redaktøren på ungdomsskolen, og hun var den eneste som visste passordet. Avisa ligger der ennå, sier de, men ingen kommer inn.` },
      { eks: "Lag et notat til klippet. Hvilken form passer?", los: ["Jeg ser årstall: 1994, 2003, åtte år senere, 2016. Teksten går i tid, så en *tidslinje* passer.", "Jeg ser også «derfor» og «men». Avisa forsvant ikke av seg selv. Skal jeg svare på *hvorfor*, trenger jeg en *årsakskjede*.", "Formålet avgjør. Skal jeg fortelle historien, velger jeg tidslinja. Skal jeg hindre at det skjer en tredje gang, velger jeg årsakskjeden.", "«Åtte år senere» må regnes ut: 2003 + 8 = 2011. En strategi er også å regne når teksten lar være."] },
      { f: F.flyt(["Bare én hadde kopimaskin", "Hun sluttet", "Ingen avis"], { farger: ["oransje", "oransje", "rod"] }), t: "Første gang. Tegn kjeden for andre gang selv. Hva er likt?" },
      { tenk: "Avisa forsvant to ganger av samme grunn, selv om det så forskjellig ut. Hvilken?", svar: "Begge gangene var det bare én person som kunne eller hadde det som trengtes (kopimaskinen, passordet). Da hun var borte, var avisa borte." },
      `### Når det butter

Gode lesere stopper oftere enn du tror. De merker at de har falt av, og gjør noe med det: går tilbake til siste sted de forsto, leser setningen høyt, slår opp ett ord eller spør noen. Prøv dette etter hver side: **Kan jeg si dette med egne ord?** Klarer du ikke det, har øynene vært der alene.

Skal du huske noe til en prøve, er det én ting som virker bedre enn å lese om igjen: å **teste deg selv**. Lukk boka og skriv ned det du husker. Åpne den igjen, og se hva du glemte. Det føles tyngre enn å streke under, og det er fordi hjernen arbeider.`,
      { feil: "Mange tror at et godt notat er et langt notat, og skriver av halve teksten.", rett: "Et notat skal være kortere enn teksten og ha dine egne ord. Klarer du å si et avsnitt med fem ord, har du forstått det." },
      { gjor: "Vilde og Yusuf fikk ti minutter hver på samme kapittel i heftet. Vilde leste det to ganger. Yusuf leste det én gang, lukket det og skrev ned alt han husket. Gjør det samme med en venn og en tekst på en side. Lag fem spørsmål til hverandre dagen etter. Hvem husker mest?", navn: "Prøv det på ordentlig" }],
      oppg: [
        { grad: 1, sp: "Letelese, skumlese eller nærlese? a) Du skal finne ut når bussen går. b) Du skal ha prøve i kapitlet. c) Du skal velge ett av fire hefter på biblioteket.", svar: "a) Letelese. b) Nærlese. c) Skumlese." },
        { grad: 2, sp: "Hvilket notat passer: tidslinje, tabell, årsakskjede eller tankekart? a) *Ulven og hunden har samme forfedre, men …* b) *Først støpes grunnmuren. Så …* c) *Isen forsvant. Derfor måtte selene …*", svar: "a) Tabell. b) Tidslinje. c) Årsakskjede." },
        { grad: 3, sp: "Tegn en tidslinje over historien til Ospeløvet, fra 1994 til 2027. Ta med minst fem punkter, også det året som ikke står rett ut.", svar: "1994: første avis. 2003: slutt. 2011: ny start på nett. 2016: slutt. 2027: tredje start." },
        { grad: 4, sp: "Skriv fem ord til hvert avsnitt i «Avisa som forsvant to ganger», og prøv så å gjenfortelle hele teksten bare fra de femten ordene.", linjer: 4, svar: "For eksempel: 1994, papir, mor, kopimaskin, populær. 2003, ny jobb, kopimaskin borte, slutt. 2011, nett, redaktør, passord, låst." },
        { grad: 5, sp: "Du skal lære en i 3. klasse å velge lesemåte. Skriv tre råd på høyst femti ord til sammen, med et eksempel barnet kjenner. Hva måtte du kutte?", linjer: 6, svar: "For eksempel: Spør først: Hva vil jeg finne ut? Leter du etter én ting, for eksempel hvilken dag det er pizza, så hopp til den. Vil du ha det morsomt, så les alt. Ble det rart? Les en gang til. (Jeg måtte kutte notatene.)" }] },
  ] };
/* Tastaturet, med fargene som viser hvilken finger som skal hvor */
const tastatur = (() => {
  const F8 = ["#d98a8a", "#e0b05f", "#a9c057", "#6fa8c9", "#b295cf"], fing = [0, 1, 2, 3, 3, 4, 4, 2, 1, 0, 0], navn = [["lillefinger", F8[0]], ["ringfinger", F8[1]], ["langfinger", F8[2]], ["venstre pekefinger", F8[3]], ["høyre pekefinger", F8[4]]];
  const rad = (l, y, x0) => [...l].map((q, i) => r7(x0 + i * 40, y, 36, 36, F8[fing[i]], 6, `stroke="#4a4a4a" stroke-width="${"FJ".includes(q) ? 3.4 : 1.2}"`) + t7(x0 + 18 + i * 40, y + 24, q, { s: 17, f: "#1d1a18" }) + ("FJ".includes(q) ? r7(x0 + 11 + i * 40, y + 29, 14, 3, "#1d1a18", 1) : "")).join("");
  return ark7(480, 212, rad("QWERTYUIOPÅ", 6, 8) + rad("ASDFGHJKLØÆ", 48, 20) + rad("ZXCVBNM,.-", 90, 36) + r7(130, 132, 210, 28, "#e6e2d8", 6, `stroke="#4a4a4a" stroke-width="1.2"`) + t7(235, 151, "tomlene", { s: 14, f: "#1d1a18" }) + navn.map(([n, f], i) => { const x = [10, 122, 234, 10, 182][i], y = i < 3 ? 172 : 194; return r7(x, y, 14, 14, f, 3, `stroke="#4a4a4a"`) + t7(x + 20, y + 12, n, { s: 14, a: "start", v: 600 }); }).join(""), "Et tastatur der fargen på hver tast viser hvilken finger som skal bruke den. F og J har en liten kant.");
})();
const hoppE = ark7(440, 150, r7(0, 0, 440, 150, PAPIR, 8, `stroke="#cfc6ad" stroke-width="2"`) + p7("M20 96H420", "none", "#c23f1c", 1.6, `stroke-dasharray="6 5"`) + [..."frokost"].map((q, i) => "").join("") + (() => { const o = "en tekst", x0 = 34, st = 47; return [...o].map((q, i) => q === " " ? "" : `<text x="${x0 + i * st}" y="${q === "e" ? 86 : 96}" font-size="78" font-family="${MONO}" fill="${BL}">${q}</text>`).join(""); })() + t7(220, 132, "Alle bokstavene står på linja, unntatt e.", { s: 15, f: BL }), "Forstørret skrift fra arket: en tekst. Hver e står litt høyere enn de andre bokstavene.");
Object.assign(kapittel1, { del: [...kapittel1.del,
    { navn: "Én måke, fem tekster", ferd: ["s7-sjanger"], antall: [1, 2, 1, 1, 1], inn: [
      `Tirsdag i uke 14 tok ei måke matpakka til rektor Tveit. Det skjedde midt i skolegården, i storefri, og cirka hundre og førti elever så på. Da redaksjonen møttes etterpå, hadde alle fem skrevet om det. Ingen av tekstene lignet på hverandre.`,
      { les: "Nyheten", av: "Yusuf", tekst: `**Måke stjal rektors lunsj**

En måke tok matpakka til rektor Tveit i storefri tirsdag. Rektoren hadde lagt fra seg maten på benken ved sykkelstativet for å hjelpe en elev med ei kjede. «Den så meg rett i øynene først», sier Tveit. Matpakka inneholdt to skiver med brunost.` },
      { les: "Novella (begynnelsen)", av: "Inga", tekst: `Den hadde sittet på taket siden mandag og ventet på et menneske med dårlig oversikt.` },
      { les: "Leserinnlegget", av: "Vilde", tekst: `**Gi oss lokk på søpla!**

Måkene er ikke frekke. De er mette på sju dager i uka med åpne søppelkasser. Jeg mener skolen må kjøpe kasser med lokk før skolegården blir en fuglerestaurant.` },
      { les: "Instruksen", av: "Sindre", tekst: `**Slik spiser du ute i fred**

1. Sett deg med ryggen mot en vegg.
2. Hold rundt maten med begge hender.
3. Ikke legg fra deg brunost.` },
      `Zofia hadde tegnet en plakat. Måka hadde lua på snei, og under sto det *ETTERLYST*.

En **sjanger** er en type tekst. Når du ser *Det var en gang*, vet du hva som kommer. Når du ser *Slik gjør du*, vet du det også. Sjangeren er en avtale mellom den som skriver, og den som leser: Leseren vet hva slags tekst det er, og hva den kan brukes til. Derfor velger du sjanger etter hva du **vil**.`,
      { tab: [["Jeg vil …", "Sjanger", "Det leseren venter"], ["fortelle hva som skjedde", "nyhet", "det viktigste først, hvem, hva, hvor, når, og ingen meninger fra deg"], ["forklare hvordan noe er", "fagtekst", "fakta, fagord, mellomtitler, tidløst"], ["få leseren til å mene noe", "leserinnlegg", "tydelig påstand, grunner, et forslag"], ["vurdere noe", "anmeldelse", "beskrivelse, dom, begrunnelse"], ["gi leseren noe å føle", "novelle, dikt", "personer, stemning, bilder"], ["få noe gjort riktig", "instruks", "steg i rekkefølge, verb som gir beskjed"]] },
      `### Bygget til en nyhet

Nyhetsartikkelen er bygd som en trekant på hodet. Det viktigste står i **overskriften** og **ingressen**, som er det korte avsnittet øverst. Så kommer det nest viktigste, og til slutt det som er kjekt å vite. Det er det to grunner til: Leseren kan slutte når som helst og likevel vite det viktigste. Og blir det for lite plass på siden, kan Sindre kutte nedenfra uten at noe går i stykker.`,
      { f: ark7(420, 220, p7("M10 8H410L210 214Z", "none", "none") + p7("M10 8H410L352 68H68Z", "color-mix(in srgb,#c23f1c 26%,var(--kort))", "var(--ink)", 2) + p7("M68 68H352L292 130H128Z", "color-mix(in srgb,#c26a12 26%,var(--kort))", "var(--ink)", 2) + p7("M128 130H292L210 214Z", "color-mix(in srgb,#2f6690 24%,var(--kort))", "var(--ink)", 2) + t7(210, 32, "Overskrift og ingress", { s: 17 }) + t7(210, 53, "hvem, hva, hvor, når", { s: 14, v: 600 }) + t7(210, 95, "Hvordan og hvorfor", { s: 16 }) + t7(210, 115, "sitater", { s: 14, v: 600 }) + t7(210, 152, "Mer å vite", { s: 15 }) + t7(210, 170, "kan kuttes", { s: 13, v: 600 }), "En trekant på hodet i tre lag. Øverst overskrift og ingress, så hvordan og hvorfor med sitater, og nederst det som kan kuttes."), t: "Nyhetstrekanten" },
      { eks: "Yusuf skrev først: *«Den slemme måka stjal dessverre maten til verdens beste rektor.»* Hvorfor passer det ikke i en nyhet?", los: ["Jeg leter etter ord som viser hva Yusuf *mener*: «slemme», «dessverre», «verdens beste».", "En nyhet skal være uten skribentens mening. Leseren skal gjøre seg opp sin egen.", "Han stryker de tre ordene og får: *En måke tok maten til rektor Tveit.*", "Vil han ha følelser med, må de komme fra noen andre, som *sitat*: «Den så meg rett i øynene først», sier Tveit."] },
      { feil: "Mange blander sjangrene uten å merke det: en fagtekst om måker som plutselig sier «og de er så irriterende!».", rett: "Det er lov å blande med vilje, for eksempel en oppskrift på et godt vennskap. Da er blandingen hele poenget. Men skjer det ved en feil, vet ikke leseren om han skal lære noe, le eller bli overbevist." },
      `### Og hva skriver Ingen?

Vilde hengte «Skolen klokka sju» på veggen og spurte hvilken sjanger det var. Ikke nyhet, for det var ikke skjedd noe bestemt. Ikke fagtekst, selv om det sto fakta der. Ikke leserinnlegg heller, for det sto ingen påstand. Magnhild kalte det en *skildring*: en tekst som får deg til å se, høre og lukte noe. «Og kanskje eit lesarinnlegg likevel», sa hun. «Berre utan å seie det.»`,
      { snakk: "Fem tekster om samme måke, og alle er sanne på sin måte. Hvilken ville du ha lest først? Hvilken ville du trodd mest på? Er svaret det samme?" }],
      oppg: [
        { grad: 1, sp: "Hvem i redaksjonen skrev for å: a) overbevise? b) informere? c) underholde? d) gi råd?", svar: "a) Vilde. b) Yusuf. c) Inga. d) Sindre." },
        { grad: 2, sp: "Stryk ordene som viser hva skribenten mener, og skriv det som en nyhet: *Heldigvis vant de fantastiske jentene i 7B den kjedelige volleyballturneringen på torsdag.*", svar: "For eksempel: Jentene i 7B vant volleyballturneringen torsdag." },
        { grad: 3, sp: "Skriv de tre neste setningene i Ingas måkenovelle. Måka er hovedpersonen.", linjer: 5, svar: "For eksempel: Mandag hadde gitt en halv banan. Det var under dens verdighet. Så gikk døra opp, og ut kom en mann med papir rundt noe som luktet brunt og søtt." },
        { grad: 4, sp: "Velg en hendelse fra din egen skole. Skriv overskrift og ingress til en nyhet om den, og så overskrift og første setning til et leserinnlegg om det samme.", linjer: 8, svar: "For eksempel: *Lyset gikk i gymsalen.* Tretti elever satt i mørket i ti minutter da strømmen gikk torsdag. / *Sjekk sikringene!* Ingen skal behøve å famle seg ut av en gymsal, og derfor mener jeg at …" },
        { grad: 5, sp: "Vilde sier at «Skolen klokka sju» kanskje er et leserinnlegg i forkledning. Hva kan påstanden være? Hva vinner forfatteren på å ikke si den? Hva kan han eller hun tape?", linjer: 6, svar: "For eksempel: Påstanden kan være at vi må se dem som går langs veggen. Leseren tenker det selv, og da sitter det bedre. Men noen kan lese teksten uten å oppdage meningen, og da skjer det ingenting." }] },
    { navn: "«Heisann, trykkeri!!»", ferd: ["s7-formelt-uformelt"], antall: [1, 1, 2, 1, 1], inn: [
      `Redaksjonen trengte en pris på trykking. Vilde skrev e-posten på et halvt minutt.`,
      { f: F.kilde("Heisann!!\n\nVi er en gjeng som skal lage verdens feteste avis og lurer på hva dere skal ha for det?? Må ha den til fredag asap. Den er på 4 sider eller noe, trenger sånn passe mange. Snakkes 😎\n\nVilde", { slag: "Utkast til e-post", tenkt: true }) },
      `«Er det noe galt med den?» spurte hun.

«Jeg skjønner den», sa Yusuf. «Men hun på trykkeriet må spørre deg om fem ting før hun kan svare.»

Språket ditt har flere innstillinger. Til venner bruker du **uformelt** språk: korte biter, forkortelser, slang og smilefjes. Til folk du ikke kjenner, og når noe er viktig, bruker du **formelt** språk: hele setninger, presise ord og en høflig tone. Ingen av delene er finest. Det er mottakeren som avgjør.`,
      { regel: `Spør før du skriver:

- **Hvem** skal lese det?
- **Hvorfor** skriver jeg?
- **Hvor** skal teksten stå?`, navn: "Tre spørsmål" },
      { f: F.kilde("Hei!\n\nVi er redaksjonen i skoleavisa ved Ospevik skole. Vi ønsker å få trykt 200 aviser på fire sider i svart-hvitt.\n\nHva vil det koste? Er det mulig å få avisene levert torsdag 8. april?\n\nMed vennlig hilsen\nVilde Aune, redaktør\nOspeløvet", { slag: "E-post", tittel: "Emne: Pris på trykking av skoleavis", tenkt: true }), t: "E-posten de sendte. Svaret kom etter en time." },
      `Legg merke til hva som er gjort. **Emnet** sier hva saken gjelder, så mottakeren vet det før hun åpner. «Sånn passe mange» er blitt et tall. «Til fredag» er blitt en dato. Hver opplysning har sin egen setning. Og e-posten er fortsatt vennlig.`,
      { eks: "Gjør dette mer formelt: *«Kan dere fikse døra eller, den er helt ødelagt lizzom»*", los: ["Hva er saken? Ei dør må repareres. Hvilken dør? Det må stå: *døra til musikkrommet*.", "Bytt slang og løse ord. *Fikse* blir *reparere*. *Helt ødelagt* blir det som faktisk er galt: *lar seg ikke lukke*. *Lizzom* strykes.", "Lag hele setninger, og sett spørsmålstegn der det er et spørsmål.", "Svar: *Døra til musikkrommet lar seg ikke lukke. Er det mulig å få den reparert denne uka?*"] },
      { tab: [["Uformelt", "Nøytralt", "Stivt"], ["Kan du komme en tur?", "Vi inviterer deg til et møte.", "De innkalles herved til møte."], ["Det var kjempeteit.", "Det var uheldig.", "Det må sies å ha vært svært beklagelig."], ["Hva skjer med maten?", "Når serveres maten?", "Vi anmoder om informasjon angående servering."]], t: "Sikt mot kolonnen i midten når du ikke kjenner mottakeren" },
      { feil: "Mange tror at formelt språk må være vanskelig, og skriver «Vi anmoder herved om en tilbakemelding vedrørende prisen».", rett: "God formell stil er *enkel, høflig og presis*: «Hva vil det koste?» Språkloven sier til og med at stat og kommune skal skrive klart, korrekt og tilpasset dem som skal lese." },
      `### Stil er også et spor

Yusuf leste følgebrevet fra Ingen en gang til. *Dere kan trykke den hvis dere vil. Dere kan også la være.* Hele setninger. Ingen utropstegn. Høflig, men verken stivt eller kompisaktig. «Den som skriver sånn, er voksen», sa han.

«Eller redd for å mase», sa Zofia.

Begge skrev det ned. Det første er en *slutning om alder*, det andre en *slutning om følelser*. Foreløpig passer begge like godt.`,
      { gjor: "Skriv den samme beskjeden tre ganger: Du kommer ikke på trening i kveld fordi du er syk. Den første går til bestevennen din, den andre til treneren, den tredje til en trener du aldri har møtt, i en klubb du nettopp har begynt i. Les dem høyt etter hverandre. Hva er det første som forandrer seg?", navn: "Tre innstillinger" }],
      oppg: [
        { grad: 1, sp: "Finn fem ting i det første utkastet til Vilde som ikke passer til et trykkeri.", svar: "For eksempel: «Heisann!!», «verdens feteste», to spørsmålstegn, «asap», «eller noe», «sånn passe mange», «Snakkes», smilefjeset." },
        { grad: 2, sp: "Skriv et godt emnefelt til hver e-post. a) Du har glemt gymbagen på bussen. b) Klassen din vil besøke museet 12. mai. c) Du kan ikke møte til time hos tannlegen.", svar: "For eksempel: a) Glemt gymbag på buss 12, mandag 3. mai. b) Klassebesøk 12. mai, 24 elever. c) Avbestilling av time torsdag 29. april." },
        { grad: 3, sp: "Skriv om til enkelt, høflig og presist språk: a) *Yo, når åpner dere a?* b) *Det anmodes herved om at sykler ikke hensettes foran inngangspartiet.*", svar: "For eksempel: a) Hei! Når åpner dere på lørdag? b) Vennligst ikke sett sykler foran inngangen." },
        { grad: 4, sp: "Du vil låne en fotball av naboklassen, få lov til å bruke gymsalen etter skoletid, og ønske bestefar til lykke med dagen. Skriv den første setningen i hver melding. Hvilken ble mest formell, og hvorfor?", linjer: 6, svar: "For eksempel: «Kan vi låne ballen deres i storefri?» / «Vi er åtte elever som ønsker å bruke gymsalen torsdag kl. 15–16.» / «Gratulerer så mye med dagen, verdens beste bestefar!» Den til skolen er mest formell, for der bes det om noe viktig, og andre skal ta en avgjørelse." },
        { grad: 5, sp: "En bedrift skriver til kundene sine: *«Heisann, gjengen! Vi har dessverre rotet bort passordene deres, oops 🙈»* Hva er galt med tonen? Skriv en bedre melding, og begrunn to av valgene dine.", linjer: 7, svar: "For eksempel: Saken er alvorlig, men tonen er en spøk, og da virker det som om bedriften ikke bryr seg. «Passordene til kundene våre kan ha kommet på avveie. Bytt passord i dag. Vi beklager.» Jeg valgte å si rett ut hva kunden må gjøre, og å be om unnskyldning uten smilefjes." }] },
    { navn: "Penn, tastatur og en gammel maskin", km: "KM14180", inn: [
      `«Hvem i all verden har skrivemaskin?» sa Vilde.

Yusuf hadde lånt en lupe på naturfagrommet. Han la den over ordet *tekst* og ble sittende så lenge at Zofia måtte dytte ham. «Se på e-en», sa han. «Den hopper.»`,
      { f: hoppE, t: "Slik ser skriften ut under lupen. Hver eneste e i begge arkene står litt for høyt." },
      `På en skrivemaskin sitter hver bokstav på sin egen lille metallarm. Når du slår på tasten, svinger armen opp og smeller bokstaven mot et fargebånd. Er armen til e-en bitte litt bøyd, treffer den for høyt, hver gang. Politiet har brukt slike feil til å finne ut hvilken maskin et brev var skrevet på. For Ospeløvet betydde det én ting: Alle tekster med en e som hopper, kommer fra **den samme maskinen**.

### Håndskriften: leselig og rask nok

Din egen skrift har også kjennetegn. Den trenger ikke være pen. Den må være **funksjonell**: Andre kan lese den, og hånda klarer å følge med tankene. Når du tar notater i et intervju, holder ikke tempoet hvis du skal tegne hver bokstav. Og en lapp ingen kan lese, er bare en strek på et ark.

- Hold bokstavene like høye og på linja. Det betyr mer enn om de er vakre.
- La det være luft mellom ordene, omtrent en liten o.
- Skriv i bølger: Skriv, løft hånda, slapp av, skriv videre. Gjør det vondt, klemmer du for hardt.
- I notater kan du korte ned: *m/* for med, *→* for fører til, *ca.*, og bare de viktigste ordene.

### Tastaturet: la øynene slippe fri

De fleste på 7. trinn skriver raskt med noen få fingre og ser ned hele tida. Det går fint til meldinger. I lange tekster blir det slitsomt, for blikket må hoppe mellom taster og tekst, og da oppdager du ikke feilene. **Touchmetoden** går ut på at hver finger har sine egne taster.`,
      { f: tastatur, t: "Pekefingrene hviler på F og J. Kjenn etter: De har en liten kant, så du finner fram uten å se." },
      { regel: `1. Legg pekefingrene på F og J, og la de andre følge etter.
2. Se på teksten, ikke på hendene. Det går saktere i starten. Slik skal det være.
3. Øv ti minutter om dagen i stedet for en time på søndag.
4. Gå for *riktig* først. Farten kommer av seg selv.`, navn: "Slik lærer du touch" },
      { eks: "Yusuf skrev i tre minutter og fikk 105 ord, med 6 feil. En uke senere skrev han 99 ord på tre minutter, med 1 feil. Er han blitt bedre eller dårligere?", los: ["Først farten: 105 : 3 = 35 ord i minuttet. Så 99 : 3 = 33 ord i minuttet.", "Så feilene: Han går fra 6 til 1.", "Hver feil må finnes og rettes. Bruker han fem sekunder på hver, går 30 sekunder i uke én og 5 sekunder i uke to.", "Han er blitt bedre. Farten falt litt, men den ferdige teksten kommer raskere."] },
      { tab: [["Penn og papir passer når …", "Tastatur passer når …"], ["du samler ideer og tegner piler", "teksten er lang og skal endres mye"], ["du vil huske det bedre", "andre skal lese og skrive i samme tekst"], ["du noterer mens du ser på et menneske", "du skal søke, flytte og telle ord"], ["det er en hilsen til noen", "det skal trykkes eller sendes til mange"]], t: "Velg verktøy etter jobben" },
      `En skrivemaskin er en blanding. Den har taster, men ingen slettetast. Skriver du feil, står feilen der. Magnhild lærte på en slik da hun var ung. «Du tenkjer deg om før du slår», sa hun. I de to arkene fra Ingen finnes det ikke en eneste skrivefeil. Det er også et spor.`,
      { visste: "Rekkefølgen QWERTY ble laget for skrivemaskiner i USA på 1870-tallet. Mobilen din har ingen metallarmer, men den har arvet rekkefølgen likevel." },
      { f: vegg([["Kjenner skolen godt. Vet hvilken knagg som er løs."], ["Skriver på gammel skrivemaskin. E-en hopper.", "#cfe5f0"], ["Skriver **aa** i stedet for å. Hvorfor?", "#f6cfc4"], ["Spiste frokost klokka halv ett på en lørdag.", "#d6e6b8"], ["Høflig. Voksen? Eller redd for å mase?"]]), t: "Veggen fredag 9. april. Den fylles opp utover i boka." }],
      oppg: [
        { grad: 1, sp: "Skriv denne setningen for hånd tre ganger: sakte og pent, i vanlig fart, og så raskt du klarer: *Vaktmesteren låser opp en dør jeg ikke kan se.* Hvilken er den raskeste som en annen kan lese?", linjer: 3, svar: "Den setningen viser den skriften du bør bruke i notater." },
        { grad: 2, sp: "Lag en kort notatform av setningen. Bruk høyst seks ord eller tegn: *Rektor Tveit sier at skolen skal kjøpe fire nye søppelkasser med lokk før sommerferien.*", svar: "For eksempel: Tveit: 4 nye kasser m/lokk → sommer." },
        { grad: 3, sp: "Skriv på tastatur i tre minutter fra ei bok, uten å se ned. Tell ordene og del på tre. Tell så feilene. Gjør det samme om en uke. Skriv begge resultatene her.", linjer: 2, svar: "Fart = antall ord : 3. Det viktigste er at det blir færre feil." },
        { grad: 4, sp: "Penn eller tastatur? Velg og begrunn. a) Intervju med en 90-åring hjemme hos henne. b) Tre venner skal skrive en rapport sammen. c) Du skal planlegge en novelle.", svar: "For eksempel: a) Penn, for da kan jeg se på henne og ikke på en skjerm. b) Tastatur, for alle kan skrive i samme dokument. c) Penn, for jeg vil tegne piler og stryke. Andre svar er like gode når grunnen passer." },
        { grad: 5, sp: "På skrivemaskin kan du ikke slette. Skriv fem linjer for hånd om morgenen din, uten å stryke eller rette noe. Hvordan påvirket det måten du skrev på? Hva sier det om tekstene til Ingen?", linjer: 7, svar: "For eksempel: Jeg tenkte lenger før hver setning, og setningene ble kortere. Ingen har trolig skrevet kladd først eller tenkt veldig nøye, for det er ingen feil i arkene." }] }],
  sam: ["Å **lese mellom linjene** er å legge sammen et spor i teksten og det du vet. Du må kunne peke på sporet.", "Velg lesemåte etter **formålet**: letelese, skumlese, nærlese eller leseflyt. Velg notat etter hvordan teksten er bygd.", "En **sjanger** er en avtale med leseren. Velg den etter hva du vil med teksten.", "En nyhet har det viktigste først og ingen meninger fra skribenten.", "**Formelt** språk er enkelt, høflig og presist. Spør hvem, hvorfor og hvor.", "**Funksjonell håndskrift** er leselig og rask nok. På tastatur skal øynene være på teksten."] });
bok("norsk-7", { navn: "Norsk 7", under: "Hvem er Ingen?", fag: ["lesing", "skriving"], trinn: 7, sett: ["norsk-7"], tegn: [],
  om: "En rød postkasse, en skoleavis som har vært borte i elleve år, og en tekst signert «Ingen». Bli med redaksjonen i Ospeløvet gjennom en hel vår og ti kapitler. Du får bruk for alt du kan i norsk: novelle og nyhet, grammatikk og kildekritikk, nynorsk, dansk og samisk, argumenter, dikt og nettvett. Sporene ligger framme for den som leser nøye.",
  forside: forside7,
  ord: {
    "aktiv": "En setning der subjektet gjør noe: Måka tok matpakka.",
    "algoritme": "Regler en datamaskin følger. På nettet bestemmer den blant annet hva du får se.",
    "anonym": "Uten navn, eller med et navn som er holdt hemmelig.",
    "argument": "En grunn du gir for det du mener.",
    "besjeling": "Å gi liv og vilje til noe som ikke lever: Regnet prøvde å viske den ut.",
    "bokstavrim": "Ord nær hverandre som begynner på samme lyd: tolv tunge tønner.",
    "definisjon": "En forklaring på nøyaktig hva et ord betyr.",
    "dialekt": "Måten folk snakker på i et område.",
    "enderim": "Like lyder i slutten av verselinjer: vogga og stogga.",
    "fagord": "Et presist ord folk bruker når de kan mye om noe, for eksempel bladstilk.",
    "fornorsking": "Statens forsøk på å få samer, kvener og skogfinner til å legge bort språket og kulturen sin.",
    "frampek": "En liten ting tidlig i en fortelling som får betydning seinere.",
    "helsetning": "En setning som kan stå alene og gi mening.",
    "identitet": "Hvem du er, og hva du føler at du hører til.",
    "imperativ": "Formen av verbet som gir en ordre eller et råd: Brett! Vent!",
    "ingress": "De første setningene i en artikkel. De sier det viktigste, ofte med litt større skrift.",
    "instruks": "En tekst som forklarer steg for steg hvordan noe skal gjøres.",
    "kildekritikk": "Å vurdere om du kan stole på det en kilde sier.",
    "kildevern": "At en journalist ikke røper hvem som har gitt en opplysning, når den har bedt om å være ukjent.",
    "klisjé": "Et uttrykk som er brukt så mye at ingen ser det lenger: hvit som snø.",
    "kontrast": "To motsetninger satt ved siden av hverandre, så begge blir tydeligere.",
    "kunstig intelligens (KI)": "Dataprogrammer som kan lage tekst, bilder og svar ut fra mønstre i store mengder data.",
    "kvensk": "Språket til kvenene, en nasjonal minoritet i Norge. Det er i slekt med finsk.",
    "leddsetning": "En setning som er en del av en annen setning og ikke kan stå alene: fordi det regnet.",
    "leder": "En tekst i avisa som sier hva avisa selv mener. Den er ofte skrevet av redaktøren.",
    "leserinnlegg": "En tekst i avisa der en leser sier det den mener, og gir grunner.",
    "metafor": "Et språklig bilde uten ordet som: Tida er ei elv.",
    "motargument": "En grunn mot det du selv mener.",
    "målgruppe": "De menneskene en tekst eller en reklame er laget for.",
    "nabospråk": "Svensk og dansk, sett fra Norge.",
    "novelle": "En kort fortelling med få personer og ett viktig øyeblikk.",
    "objekt": "Det eller den som handlingen går ut over: Måka tok matpakka.",
    "opphavsrett": "Retten den som har laget noe, har til å bestemme over det.",
    "passiv": "En setning der vi ikke får vite hvem som gjør noe, eller får vite det til slutt: Vinduet ble knust.",
    "personvern": "Retten til å bestemme over opplysninger om deg selv.",
    "pseudonym": "Et oppdiktet navn en forfatter bruker i stedet for sitt eget.",
    "redaktør": "Den som leder ei avis og har ansvaret for det som står der.",
    "retorisk spørsmål": "Et spørsmål du stiller for å få folk til å tenke, ikke for å få svar.",
    "rotskudd": "En ny stamme som vokser opp fra røttene til et tre.",
    "sammensatt tekst": "En tekst som bruker flere uttrykk på en gang, for eksempel ord, bilde og lyd.",
    "sitat": "Noe en annen har sagt eller skrevet, gjengitt ord for ord med tegn rundt.",
    "sjanger": "En type tekst med egne kjennetegn, for eksempel novelle, dikt eller nyhet.",
    "slang": "Uformelle ord som ofte hører til en gruppe eller en alder.",
    "strofe": "En gruppe verselinjer i et dikt.",
    "subjekt": "Den eller det som gjør noe eller er noe i setningen.",
    "synonym": "Et ord som betyr det samme eller nesten det samme som et annet: rask og hurtig.",
    "tekstreklame": "Reklame som er forkledd som en vanlig artikkel.",
    "tema": "Det en tekst egentlig handler om, for eksempel mot eller håp.",
    "temasetning": "Setningen som sier hva et avsnitt handler om. Den står ofte først.",
    "tretall": "Tre ting på rad, som gir rytme: tre stoler, ei lampe og en regel.",
    "utsnitt": "Hvor mye som er med i et bilde, fra totalbilde til ultranært bilde.",
    "verbal": "Verbet eller verbene i setningen. Det forteller hva som skjer.",
    "verselinje": "En linje i et dikt.",
    "virkemiddel": "Noe du gjør med språket eller bildet for at leseren skal merke det.",
    "Vær Varsom-plakaten": "Reglene norske aviser er blitt enige om for hvordan de skal oppføre seg."
  } }, () => [kapittel1]);
BOKER["norsk-7"].v = { PAPIR, BL, OSP, OSP2, GUL, KORK, ROD, BLAA, LILLA, GRONN, ORA, GRAA, MONO, p7, r7, c7, e7, g7, t7, ark7, pil7, maskin, logg, blad, avis, vegg, setn, kort7, maskinSvg, kasse, konvolutt, uker7, chat7 };
}
