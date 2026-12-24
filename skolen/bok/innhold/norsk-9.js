/* Norsk 9: «Seks ord». 9B holder rettssak mot Alma Voll, telegrafist i en oppdiktet roman. Leseren er meddommer.
   Romanen «Seks ord» av Randi Skogvoll (1974), øya Gråvær, klassen og alle folkene i begge er funnet på. Det som står om språk, telegrafi, lover, forfattere og medier, er fakta.

   LØSNINGEN (røpes ikke før siste kapittel, verken i tekst, figur, fasit, ordliste, forside eller baksidetekst): Peder, telegrafbudet på tolv år, satte kommaet med blyant. Hanna hadde lært ham å lese,
   og han ville ikke miste henne. Alma så det onsdag, forsto hvem, og tidde for å beskytte ham mot vergerådet (og litt for sin egen skyld: hun ville også ha Hanna der).
   Regel: Alt fortelleren og Alma sier, er bokstavelig sant. Fortelleren sier aldri at Alma satte kommaet. Der han kommer til det, bruker han passiv («ble det satt et komma»).

   Handlingen (alle ukedager er regnet ut): mandag 13.11.1911: linja er nede fra morgenen, oppe igjen fra kvelden. Telegrammet kommer 21.40. Alma gir det til Peder 22.05, og linja ryker igjen. Veien er ti minutter.
   Klokka slår elleve når Peder banker på hos Hanna. Tirsdag 14.11 går skipet sørover (kl. 6, for tidlig). Onsdag 15.11 ser Alma telegrammet hos Hanna. Torsdag 16.11 er linja i orden. Fredag 17.11 går neste skip sørover (hadde rukket det).
   Torsdag 23.11 kommer Edvards brev. Fredag 24.11 går skipet (for sent: reisen tar fem–seks døgn). Lørdag 25.11 er fristen hos fotograf fru Winther. Mandag 4.12.1911: forhøret, og Alma mister stillingen.
   Peder er født 1899 (12 år i 1911) og forteller i 1971, 72 år gammel. Alma er født 1892 (19 år), Hanna 1893 (18 år), Edvard er typograf i København. Alma døde i 1946.
   Spor: kommaet er grått, ikke blått (figuren i kap. 1, Hannas brev i kap. 5); 22.05 + ti minutter er ikke elleve (kap. 1, 5); konvolutten var åpen (3, 5); Peder har lest et telegram på veien før (2); et komma er en dør, lærte Hanna ham (2);
   vergerådet (2); han unnviker i forhøret (3); han visste at hun slapp å reise før hun hadde lest (5); blyanten bak øret på fotografiet (6); julekortet «Tenk ikke mer på det» (6); passivsetningen (8); «eg la til tre ord ein gong, og dei betalte eg for» (9).

   Rettsdagene er torsdager: 13., 20. og 27. januar, 3., 10. og 17. februar, 2., 9., 16., 23. og 30. mars (vinterferie 24. februar). Strimlene øverst i kapitlene staver: LES BREVET EN GANG TIL OG SE PÅ KLOKKA OG BLEKKET.
   Folkene: Ingunn (norsklærer, dommer), Ylva (aktor), Sunniva (forsvarer, nynorsk), Linh (rettsskriver), Noah (presse), Ravdna (sakkyndig i språk, nordsamisk hjemme), Samir (leser inspektøren), Tiril (leser Alma), Birk (leser Peder). 26 elever.
   Tegnesaker og romantekster deles med norsk-9b.js … gjennom BOKER["norsk-9"].v. Nynorsk går gjennom nn(), svensk gjennom sv() og dansk gjennom da(), så formene kan kontrolleres. */
{
const ARK9 = "#f7f1df", BLEKK9 = "#1d2c54", GRAF9 = "#8a8d93", SV9 = "#24211d", ROD9 = "#b2321f", BLA9 = "#2b5f8a", GRO9 = "#2f6f55", OKR9 = "#9a6512", LIL9 = "#6c4a8c", GRA9 = "#6a6e75", GUL9 = "#f0cf7a";
const saml9 = n => s => { if (globalThis[n]) globalThis[n].push(s); return s; };
const nn = saml9("NNTEKST"), sv = saml9("SVTEKST"), da = saml9("DATEKST");
const p9 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const r9 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const c9 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const les9 = f => [ROD9, BLA9, GRO9, OKR9, LIL9, GRA9].includes(f) ? `color-mix(in srgb,${f} 74%,var(--ink))` : f;
const t9 = (x, y, t, { s = 18, a = "middle", f = "var(--ink)", v = 600, font = "", kurs = false } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${les9(f)}"${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}>${escT(String(t))}</text>`;
const ark9 = (b, h, inni, alt, maks) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
const SANS9 = `'Schibsted Bok',system-ui,sans-serif`, SERIF9 = `Kildeserif,Georgia,serif`, MONO9 = `'Liberation Mono','Courier New',Courier,monospace`;
/* ---------- Morse ---------- */
const MORSE = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..", Æ: ".-.-", Ø: "---.", Å: ".--.-" };
// Tegner et ord eller en setning som prikker og streker: enhet e, midtlinje y. Gir [svg, bredde]
const kode9 = (s, x, y, e, f = BLEKK9, bokst = null) => { let X = x, u = ""; for (const o of s.toUpperCase().split(" ")) { for (const b of o) { const x0 = X; for (const k of MORSE[b]) { const l = k === "." ? e : 3 * e; u += r9(X, y - e / 2, l, e, f, k === "." ? e / 2 : e * .25); X += l + e; } if (bokst) u += t9((x0 + X - e) / 2, y + bokst, b, { s: 17, f: "var(--ink)" }); X += 2 * e; } X += 4 * e; } return [u, X - 7 * e - x]; };
const strek9 = (y, h, b = 640) => r9(0, y, b, h, ARK9, 0, `stroke="#c9bd9c" stroke-width="1.5"`);
// Kapittelåpneren: strimmelen med ett ord, og hvilken rettsdag det er
const ORD9 = ["LES", "BREVET", "EN", "GANG", "TIL", "OG", "SE", "PÅ", "KLOKKA", "OG", "BLEKKET"], DAG9 = ["13. januar", "20. januar", "27. januar", "3. februar", "10. februar", "17. februar", "2. mars", "9. mars", "16. mars", "23. mars", "30. mars"];
const aapner9 = nr => { const [, l] = kode9(ORD9[nr - 1], 0, 0, 1), e = Math.min(9, 560 / l); return ark9(640, 116, t9(2, 24, "Rettsdag " + nr, { s: 22, a: "start", v: 700 }) + t9(638, 24, "Torsdag " + DAG9[nr - 1], { s: 20, a: "end", f: GRA9 }) + strek9(44, 64) + Array.from({ length: 32 }, (_, i) => c9(10 + i * 20, 52, 1.6, "#c9bd9c")).join("") + kode9(ORD9[nr - 1], (640 - l * e) / 2, 80, e)[0], `Rettsdag ${nr}, torsdag ${DAG9[nr - 1]}. Under er en papirstrimmel med morsetegn: ${[...ORD9[nr - 1]].map(b => MORSE[b].replace(/\./g, "prikk ").replace(/-/g, "strek ").trim()).join(", så ")}.`, 560); };
const alfabet9 = () => { const L = Object.keys(MORSE), n = 10; return ark9(640, 352, L.map((b, i) => { const x = 8 + Math.floor(i / n) * 216, y = 26 + (i % n) * 34; return t9(x + 12, y + 7, b, { s: 22 }) + kode9(b, x + 40, y, 9, "var(--ink)")[0]; }).join(""), "Morsealfabetet: " + L.map(b => b + " er " + MORSE[b].replace(/\./g, "prikk ").replace(/-/g, "strek ").trim()).join(", ") + ".", 540); };
const bevisA = () => { const e = 3.62, A = kode9("KOM IKKE", 22, 34, e)[0], B = kode9("VENT PAA BREV", 22, 96, e)[0], C = kode9("EDVARD", 22, 158, e)[0]; return ark9(640, 184, [8, 70, 132].map(y => strek9(y, 46)).join("") + A + B + C, "En papirstrimmel i tre biter med morsetegn for ordene KOM IKKE VENT PAA BREV EDVARD, uten skilletegn.", 620); };
/* ---------- Papirer ---------- */
const boks9 = (inni, { b = 520, bg = ARK9, kant = "#cdc3a6", ekstra = "", alt = "", f = SV9 } = {}) => `<div${alt ? ` role="img" aria-label="${escT(alt)}"` : ""} style="max-width:${b}px;margin:0 auto;background:${bg};color:${f};border:1px solid ${kant};padding:14px 18px 15px;text-align:left;line-height:1.45;${ekstra}">${inni}</div>`;
const avsn9 = (s, x = "") => s.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .65em;${x}">${T(a).replace(/\n/g, "<br>")}</p>`).join("");
// Telegramblanketten. Kommaet er med vilje grått (blyant), mens resten er blått blekk
const blankett9 = (tekst, { fra = "København", til = "Frøken Hanna Lind, Gråvær", ord = 6, tid = "13/11 1911 kl. 21.40", alt = "" } = {}) => boks9(`<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;border-bottom:2px solid ${SV9};padding-bottom:4px;font-family:${SANS9.replace(/'/g, "&#39;")}"><b style="letter-spacing:.14em">TELEGRAM</b><span style="font-size:.76em">Telegrafverket</span></div><div style="display:flex;flex-wrap:wrap;gap:2px 20px;font:500 .78em ${SANS9.replace(/'/g, "&#39;")};margin:7px 0 12px"><span>Fra: ${escT(fra)}</span><span>Til: ${escT(til)}</span><span>Tekst: ${ord} ord</span><span>Mottatt: ${escT(tid)}</span></div><p style="margin:0 0 4px;font:italic 600 1.55em/1.35 ${SERIF9};color:${BLEKK9}">${tekst}</p>`, { b: 500, alt });
const komma9 = `<span style="color:${GRAF9};font-weight:700">,</span>`;
const bevisB = () => blankett9(`Kom ikke${komma9} vent paa brev<br>Edvard`, { alt: "Telegramblankett. Fra København til frøken Hanna Lind, Gråvær. Seks ord. Mottatt 13. november 1911 klokka 21.40. Teksten er skrevet med blått blekk: Kom ikke, vent paa brev Edvard. Det står et komma etter ikke." });
// Et bevis fra saken: liten merkelapp over figuren
const bevis9 = (bokstav, navn, fig) => `<div style="padding-top:5px"><p style="max-width:620px;margin:0 auto 7px;text-align:center;font:600 .86em ${SANS9.replace(/'/g, "&#39;")};color:var(--ink)"><span style="border:2px solid ${ROD9};border-radius:3px;padding:1px 8px;margin-right:8px">Bevis ${bokstav}</span>${escT(navn)}</p>${fig}</div>`;
const brev9 = (tekst, { sted = "", hils = "", b = 540, kurs = false } = {}) => boks9(`${sted ? `<p style="margin:0 0 .8em;text-align:right">${escT(sted)}</p>` : ""}${avsn9(tekst)}${hils ? `<p style="margin:.2em 0 0;text-align:right">${escT(hils).replace(/\n/g, "<br>")}</p>` : ""}`, { b, ekstra: `font-family:${SERIF9};${kurs ? "font-style:italic;" : ""}box-shadow:2px 3px 0 rgba(60,45,20,.12)` });
// Tekst med nummererte merknader: skriv [1] i teksten. Ved siden av hverandre på bred skjerm og papir, under hverandre på mobil
const ring9 = n => `<span style="display:inline-block;min-width:1.35em;height:1.35em;border-radius:1em;background:${ROD9};color:#fff;font:700 .72em/1.35em 'Schibsted Bok',system-ui,sans-serif;text-align:center;text-indent:0;vertical-align:.18em;margin:0 .1em">${n}</span>`;
const merk9 = (tekst, noter, { tittel = "", bg = ARK9 } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:14px 20px;max-width:690px;margin:0 auto;text-align:left;align-items:flex-start"><div style="flex:1.7 1 290px;background:${bg};color:${SV9};border:1px solid #cdc3a6;padding:12px 16px 6px;line-height:1.55">${tittel ? `<b style="display:block;font-size:1.12em;margin-bottom:.35em">${escT(tittel)}</b>` : ""}${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .7em">${T(a).replace(/\n/g, "<br>").replace(/\[(\d)\]/g, (_, n) => ring9(n))}</p>`).join("")}</div><div style="flex:1 1 200px;font-size:.88em;line-height:1.4">${noter.map((n, i) => `<p style="margin:0 0 .6em;padding-left:2em;text-indent:-2em">${ring9(i + 1)}&nbsp; ${T(n)}</p>`).join("")}</div></div>`;
// Setningen delt i biter: [[ord, navn, farge], …]
const setn9 = (biter, s = 18) => `<div style="display:flex;flex-wrap:wrap;gap:8px 6px;justify-content:center;font-size:${s}px;line-height:1.25">${biter.map(([o, n, f = GRA9]) => n ? `<span style="display:inline-flex;flex-direction:column;align-items:center;max-width:100%"><span style="background:color-mix(in srgb,${f} 15%,var(--kort));border:2px solid ${f};border-radius:5px;padding:4px 9px;color:var(--ink)">${escT(o)}</span><small style="font-size:13px;font-weight:600;color:var(--ink);margin-top:3px">${escT(n)}</small></span>` : `<span style="padding:6px 1px">${escT(o)}</span>`).join("")}</div>`;
// Avisside
const avis9 = (navn, dato, tittel, ingress, spalter, { b = 560, bilde = "" } = {}) => boks9(`<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-bottom:3px double ${SV9};padding-bottom:4px"><b style="font-size:1.3em">${escT(navn)}</b><span style="font-size:.78em">${escT(dato)}</span></div><b style="display:block;font-size:1.6em;line-height:1.14;margin:.4em 0 .25em">${T(tittel)}</b>${ingress ? `<p style="margin:0 0 .7em;font-weight:600">${T(ingress)}</p>` : ""}${bilde}<div style="columns:2 210px;column-gap:20px">${spalter.trim().split(/\n\s*\n/).map(a => a.startsWith("### ") ? `<b style="display:block;margin:.2em 0 .1em">${T(a.slice(4))}</b>` : `<p style="margin:0 0 .6em">${T(a)}</p>`).join("")}</div>`, { b, bg: "#fffdf7", ekstra: "font-size:.94em;box-shadow:3px 4px 0 rgba(60,45,20,.13);" });
// Meldinger på en skjerm: [[hvem, tekst, til høyre?], …]
const chat9 = (linjer, b = 430) => `<div style="max-width:${b}px;margin:0 auto;background:color-mix(in srgb,var(--ink) 6%,var(--kort));border-radius:14px;padding:14px;text-align:left">${linjer.map(([hvem, t, h]) => `<div style="display:flex;flex-direction:column;align-items:${h ? "flex-end" : "flex-start"};margin:0 0 9px"><small style="font-weight:600;font-size:.74em;color:var(--ink);margin:0 6px 2px">${escT(hvem)}</small><span style="background:${h ? BLA9 : "#fff"};color:${h ? "#fff" : SV9};border:1px solid ${h ? BLA9 : "#cfd2d6"};border-radius:12px;padding:6px 12px;max-width:85%;line-height:1.35">${T(t)}</span></div>`).join("")}</div>`;
/* ---------- Utdrag fra romanen (alt er skrevet for denne boka) ---------- */
const ROM1 = `Jeg var tolv år og hadde de beste støvlene på Gråvær. De var Telegrafverkets. Jeg hadde fått dem fordi jeg var bud, og et bud skulle komme fram.

Stasjonen lå ytterst på neset, for der kom kabelen i land. Alma Voll satt ved apparatet, og jeg satt på benken ved døra og ventet på at noen skulle bli født, dø eller selge fisk. Andre ting telegraferte folk sjelden om. Det kostet penger for hvert ord.

Den mandagen i november røk linja før frokost. Vi hørte ikke en lyd fra apparatet hele dagen. Alma skulle ha stengt klokka åtte, men hun ble sittende i tilfelle, og jeg ble sittende fordi hun gjorde det. Tjue på ti begynte det å tikke.

Strimmelen kom ut av apparatet, og Alma leste den med fingeren. Hun leste den to ganger. Så tok hun fram en blankett, dyppet pennen og skrev det rent. Seks ord, sa hun. Hun talte alltid høyt.

«Det er til Hanna», sa hun. «Fra broren.»

Hun la blanketten i en konvolutt og ga den til meg. Klokka på veggen var fem over ti. I det samme jeg gikk ut, ble apparatet stille igjen. Linja hadde røket for andre gang den dagen.

Til vanlig tok det ti minutter å gå til Hanna Lind. Den kvelden blåste det så hardt at jeg måtte gå baklengs forbi naustene. Det lyste i kjøkkenvinduet hennes. Hun åpnet før jeg hadde banket ferdig.

Et sted mellom apparatet og det kjøkkenbordet ble det satt et komma.

Jeg så henne lese det tre ganger. Så satte hun seg.

«Jeg skal ikke komme», sa hun. «Jeg skal vente på brev.»

Hun gråt litt. Så sluttet hun med det, og sa at jeg måtte ha noe varmt før jeg gikk ut i været.

Seks ord og ett komma. Jeg har talt dem mange ganger siden.`;
const ROM2 = `Folk sa at Alma Voll var streng. Det var hun ikke. Hun var nøyaktig, og det er noe annet.

Hun var nitten år og den første kvinnen jeg visste om som tjente sine egne penger uten å lukte fisk. Hun hadde ikke mange å snakke med. De gamle syntes hun var for ung, og de unge syntes hun visste for mye. Det gjorde hun også. Den som sitter ved apparatet, vet hvem som er syk, hvem som skylder penger, og hvem som kommer hjem i kiste. Hun hadde lovet å aldri si et ord om det. Bare Hanna Lind kom innom uten å ha noe å sende.

Én gang så jeg Alma gjøre noe hun ikke hadde lov til. Det var vinteren før, da det kom telegram til gamle Marit Nøst. NILS DØD BEGRAVET TIRSDAG sto det, og ikke mer. Alma satt lenge. Så skrev hun det rent og la til tre ord. HAN LED IKKE. Hun tok pengene av sin egen pung og la dem i kassa, for ordene skulle være betalt. Jeg vet hva som sto, for jeg leste det på veien. Det skulle jeg heller ikke ha gjort.

Marit hadde det telegrammet liggende i salmeboka til hun døde.

At jeg kunne lese, var det Hanna som hadde ordnet. På skolen hadde de gitt meg opp. Hanna satte meg ved kjøkkenbordet med ei gammel avis og sa at ordene var folk, og at tegnene var døråpninger og vegger. Et punktum var en vegg. Et komma var en dør. «Du må stoppe», sa hun, «men du kan gå videre.» Jeg gikk dit tre kvelder i uka i nesten to år. Det var det eneste kjøkkenet på Gråvær der ingen spurte hva jeg hadde gjort nå.

De andre hadde sine grunner til å spørre. Far ble borte på havet da jeg var åtte, og mor var mye syk. Jeg hadde tatt et brød og siden et par votter, og vergerådet hadde skrevet navnet mitt i protokollen sin. Presten sa at det fantes en skole på fastlandet for slike som meg. Han sa det vennlig.

Da Hanna begynte å snakke om København, sa jeg at det hørtes ut som en fin by.`;
const ROM3 = [
  ["", "Stasjonsrommet på Gråvær, mandag 4. desember 1911. Et bord, fire stoler, et apparat som er slått av. INSPEKTØR RIEBER sitter bak bordet med to papirer foran seg. En SKRIVER noterer. ALMA VOLL sitter midt på gulvet. HANNA LIND og PEDER sitter på benken ved døra."],
  ["RIEBER", "Hvem har skrevet denne blanketten?"],
  ["ALMA", "Jeg."],
  ["RIEBER", "Hvert ord?"],
  ["ALMA", "Hvert ord."],
  ["RIEBER", "(løfter strimmelen) Her er det som ble sendt fra København. Seks ord. Avsenderen har ikke bedt om skilletegn, og han har ikke betalt for noen. (løfter blanketten) Her er det frøken Lind fikk. Seks ord og et komma. Kan De forklare det?"],
  ["", "Alma ser på blanketten. Så ser hun mot benken. Peder ser ned på støvlene sine."],
  ["ALMA", "Skriv at det var jeg som hadde vakt."],
  ["RIEBER", "Det var ikke det jeg spurte om."],
  ["ALMA", "Det er det jeg svarer."],
  ["RIEBER", "(til Hanna) Var konvolutten lukket da De fikk den?"],
  ["HANNA", "Nei. Han var ikkje limt att."],
  ["RIEBER", "Frøken Voll?"],
  ["ALMA", "Jeg limer alltid."],
  ["RIEBER", "Frøken Lind sier at den var åpen."],
  ["ALMA", "Da var den vel det."],
  ["RIEBER", "(til Peder) Og du, gutten min. Gikk du rett til frøken Lind?"],
  ["PEDER", "Jeg var ikke innom noen."],
  ["RIEBER", "Så du hva som sto i telegrammet?"],
  ["PEDER", "Det er ikke lov å lese andres telegrammer."],
  ["RIEBER", "(fornøyd, til skriveren) Der hører De. En pålitelig gutt."],
  ["", "Stillhet. Det drypper fra taket og ned i en bøtte."],
  ["RIEBER", "Når forsto De at frøken Lind hadde misforstått, frøken Voll?"],
  ["ALMA", "Onsdag."],
  ["RIEBER", "Skipet sørover gikk fredag."],
  ["ALMA", "Ja."],
  ["RIEBER", "Og linja var i orden fra torsdag. De kunne ha spurt København."],
  ["ALMA", "Ja."],
  ["RIEBER", "Hva sa De til frøken Lind?"],
  ["ALMA", "Ingenting."],
  ["", "Hanna reiser seg og går ut. Døra blir stående åpen. Ingen lukker den."]
];
const manus9 = (l, { b = 560, start = 0, slutt } = {}) => boks9(l.slice(start, slutt).map(([h, t]) => h ? `<p style="margin:0 0 .45em;padding-left:1.4em;text-indent:-1.4em"><b style="font-size:.86em;letter-spacing:.04em">${escT(h)}</b>&nbsp; ${T(t).replace(/^\(([^)]*)\)/, "<i>($1)</i>").replace(/ \(([^)]*)\) /g, " <i>($1)</i> ")}</p>` : `<p style="margin:.5em 0 .7em;font-style:italic">${T(t)}</p>`).join(""), { b });

// Oppsummerende figur til kapittel 1: hvor kommaet står
const kommakart9 = () => { const del = (x, y, b, s, f) => r9(x, y, b, 46, `color-mix(in srgb,${f} 16%,var(--kort))`, 6, `stroke="${f}" stroke-width="2.4"`) + t9(x + b / 2, y + 30, s, { s: 20 }), k = (x, y) => c9(x, y + 23, 15, ROD9) + `<text x="${x}" y="${y + 28}" font-size="32" font-weight="800" text-anchor="middle" fill="#fff">,</text>`;
  return ark9(640, 322, r9(20, 8, 20, 20, `color-mix(in srgb,${BLA9} 16%,var(--kort))`, 4, `stroke="${BLA9}" stroke-width="2.4"`) + t9(50, 25, "leddsetning", { s: 18, a: "start" }) + r9(190, 8, 20, 20, `color-mix(in srgb,${GRO9} 16%,var(--kort))`, 4, `stroke="${GRO9}" stroke-width="2.4"`) + t9(220, 25, "resten av helsetningen", { s: 18, a: "start" })
    + t9(20, 66, "Først: komma der den slutter", { s: 18, a: "start", v: 500 }) + del(20, 76, 232, "Da Peder kom fram", BLA9) + k(273, 76) + del(294, 76, 180, "var det mørkt.", GRO9)
    + t9(20, 162, "Inni: komma der den slutter", { s: 18, a: "start", v: 500 }) + del(20, 172, 100, "Gutten", GRO9) + del(126, 172, 226, "som bar telegrammet", BLA9) + k(373, 172) + del(394, 172, 176, "var tolv år.", GRO9)
    + t9(20, 258, "Sist: ikke komma", { s: 18, a: "start", v: 500 }) + del(20, 268, 160, "Det var mørkt", GRO9) + del(186, 268, 232, "da Peder kom fram.", BLA9), "Tre setninger. Da Peder kom fram, var det mørkt: komma etter leddsetningen. Gutten som bar telegrammet, var tolv år: komma etter leddsetningen. Det var mørkt da Peder kom fram: ikke komma.", 540); };
const v9 = { ARK9, BLEKK9, GRAF9, SV9, ROD9, BLA9, GRO9, OKR9, LIL9, GRA9, GUL9, SANS9, SERIF9, MONO9, nn, sv, da, p9, r9, c9, t9, ark9, MORSE, kode9, strek9, aapner9, alfabet9, bevisA, bevisB, bevis9, boks9, avsn9, blankett9, komma9, brev9, ring9, merk9, setn9, avis9, chat9, manus9, ROM1, ROM2, ROM3 };

const tiltale9 = () => boks9(`<b style="display:block;font-size:1.2em;margin-bottom:.4em">Tiltale</b><p style="margin:0 0 .5em">Alma Voll, født 1892, telegrafist på Gråvær, tiltales for</p><p style="margin:0 0 .5em;padding-left:1.6em;text-indent:-1.6em"><b>1.</b>&nbsp; å ha endret et telegram mandag 13. november 1911, og for</p><p style="margin:0;padding-left:1.6em;text-indent:-1.6em"><b>2.</b>&nbsp; å ha tidd da hun forsto hva endringen hadde ført til.</p>`, { b: 500, bg: "#fffdf7" });

const kapittel1 = { navn: "Seks ord", f: aapner9(1), laer: ["å se hvordan en tekst er bygd, og hva hvert avsnitt gjør", "å skille helsetninger fra leddsetninger, og å bruke begge", "å sette komma etter regler i stedet for etter pusten", "å finne ut hva et fagord betyr, og å bruke det riktig"],
  inn: [`Telegrammet var på seks ord. Det kom til fiskeværet Gråvær en mandagskveld i november 1911, og da det nådde fram, hadde det fått et komma som ingen hadde sendt. På grunn av det kommaet ble Hanna Lind hjemme da hun skulle ha reist. Alma Voll, som satt ved telegrafen, mistet stillingen.

Ingenting av dette har hendt. Det står i *Seks ord*, en roman av Randi Skogvoll fra 1974, og verken øya, romanen eller Randi Skogvoll finnes. I klasserommet til 9B ligger det likevel 26 eksemplarer av den, og læreren, Ingunn, har lest den elleve ganger. Den tolvte gangen ville hun ha hjelp. Hun satte tre pulter på tvers foran tavla og hengte opp dette:`,
    { f: tiltale9(), t: "Elleve torsdager denne vinteren er norsktimen rettssal." },
    `«Romanen forteller aldri rett ut hvem som gjorde det», sa Ingunn. «Folk har lest den i femti år uten å legge merke til at de ikke vet det.»

De siste sidene i alle bøkene var holdt sammen med en binders. Dem leser klassen når dommen skal falle, ikke før.`,
    { tab: [["I retten", "Rolle", "Bør vites"], ["Ingunn", "dommer", "Sier ikke hva hun selv mener."], ["Ylva", "aktor", "Skal bevise at Alma er skyldig. Vinner gjerne diskusjoner hun ikke har noe med."], ["Sunniva", "forsvarer", "Skriver nynorsk. Ba selv om å få forsvare Alma."], ["Linh", "rettsskriver", "Skriver ned alt, også det folk ikke sier ferdig."], ["Noah", "presse", "Driver en nettavis med 41 følgere. Én av dem er mormor."], ["Ravdna", "sakkyndig i språk", "Snakker nordsamisk hjemme og leser svensk uten å tenke over det."]] },
    `Samir, Tiril og Birk leser rollene når noe skal høres. Resten av klassen er **meddommere**, og det er du også. Meddommere er vanlige folk som dømmer sammen med dommeren. Du skal lese bevisene, høre på begge sider og til slutt stemme. Det eneste kravet er at du kan vise til stedet i teksten når noen spør: Hvor står det?

Her er begynnelsen av romanen. Fortelleren heter Peder. Han var telegrafbud i 1911 og er en gammel mann når han forteller.`,
    { les: "Seks ord, side 5–7", av: "Randi Skogvoll, 1974", tekst: ROM1 },
    { rad: [{ f: bevis9("A", "Strimmelen fra apparatet", bevisA()) }] },
    { rad: [{ f: bevis9("B", "Blanketten Hanna fikk", bevisB()) }] },
    `«Kom ikke, vent på brev.» Slik leste Hanna det, og hun ble. Men broren Edvard hadde sendt seks ord uten noe tegn mellom, og de ordene kan leses på en måte til. Finn den før du leser videre.`,
    { tenk: "Sett kommaet et annet sted, så telegrammet betyr det motsatte. Hva skulle Hanna gjort da?", svar: "«Kom, ikke vent på brev.» Da betyr det at hun skal reise med en gang, uten å vente på noe brev. De samme fem ordene kan altså bety både «bli» og «reis»." }],
  del: [
    { navn: "Skjelettet i teksten", ferd: ["l9-tekststruktur"], km: "KM14201 KM14194", inn: [
      `Hvorfor sendte ikke Edvard et komma? Før retten kunne begynne, måtte noen finne ut hvordan et telegram egentlig ble til. Linh skrev en fagtekst om det, og alt i den er sant. Merknadene i margen sier ikke hva avsnittene handler om. De sier hva avsnittene *gjør*.`,
      { f: merk9(`Fra 1855 kunne nordmenn sende ord gjennom en ledning. Den første linja gikk mellom Christiania og Drammen. Før det kom de fleste beskjeder fram like fort som hesten eller skipet som bar dem. [1]

Raskt var det altså, men ikke billig. Avsenderen betalte for hvert ord, også i adressen. Derfor strøk folk alt de kunne klare seg uten: hilsener, småord og høflighet. Den knappe måten å skrive på heter fremdeles *telegramstil*. [2]

Skilletegn var et eget problem. Etter de internasjonale reglene på begynnelsen av 1900-tallet ble punktum og komma ikke sendt med mindre avsenderen ba om det og betalte for det. De fleste lot være. Dermed måtte mottakeren selv finne ut hvor setningene sluttet. [3]

Riktignok gikk det nesten alltid bra. Den som får GRATULERER MED DAGEN, savner ikke noe punktum. Men noen ganger kan de samme ordene bety to ting, og da hjelper det ikke å lese dem en gang til. [4]

Kort sagt: Telegrafen sendte ord. Meningen måtte folk ordne selv. [5]`, ["Starter med **tid**: før og etter 1855.", "Viser **årsak og følge**: Det kostet penger, *derfor* ble språket kort.", "Legger fram et **problem**. Ordet *dermed* sier hva det førte til.", "**Innrømmer** noe (*riktignok*) og snur (*men*).", "**Samler** det hele i to korte setninger (*kort sagt*)."], { tittel: "Ord som koster" }), t: "Fagtekst av Linh, lagt fram for retten 13. januar." },
      `Under ordene har hver tekst et **skjelett**. Ser du skjelettet, vet du hva som kommer. Leser du «riktignok», kan du vente deg et «men». Leser du et problem, venter du på en løsning, og får du den ikke, har teksten lurt deg eller glemt deg.

### De fire vanligste måtene å bygge på`,
      { tab: [["Bygd etter", "Ord som røper det", "Fra saken"], ["tid (kronologisk)", "først, så, senere, i 1911", "Peder forteller kvelden fra morgen til midnatt."], ["årsak og følge", "fordi, derfor, dermed, så", "Ordene kostet penger. Derfor sendte Edvard få."], ["sammenligning", "mens, derimot, begge, like", "Strimmelen har seks ord. Blanketten har seks ord og et komma."], ["problem og løsning", "vansken, for å, slik kan", "Linja var nede. Alma ble sittende utover kvelden i tilfelle."]] },
      `Romanutdraget er bygd etter tid. Hver gang fortelleren nevner klokka, står du på et nytt punkt på ei linje. En saktekst gjør sjelden det. Linhs tekst *begynner* i 1855, men den dominerende oppbygningen er årsak og følge: Fordi ord kostet penger, ble meldingene korte, og fordi de ble korte, ble noen av dem tvetydige.

### Avsnittet har en jobb

Spør to ting om hvert avsnitt: Hva handler det om? Og hva *gjør* det her? Det andre spørsmålet er det viktigste. Et avsnitt kan vekke interesse, forklare, gi et eksempel, innrømme noe, svare på en innvending, oppsummere eller be leseren om noe. Kan du ikke si hva et avsnitt i din egen tekst gjør, kan du som regel stryke det uten at noen savner det.

Det er også lettere å huske fem jobber enn tjueto setninger. Når du skal gjenfortelle en tekst, går du fra jobb til jobb: tid, pris, problem, innrømmelse, samling.`,
      { f: F.flyt(["Tid: Slik var det før og etter 1855", "Årsak: Ordene kostet, derfor ble de få", "Problem: Tegnene ble borte", "Innrømmelse: Det gikk som regel bra", "Samling: Ord er ikke det samme som mening"]), t: "Skjelettet i «Ord som koster»." },
      `### Hva binder setningene sammen?

En tekst henger også sammen fra setning til setning. To ting gjør det meste av arbeidet. Det ene er **bindeordene**: *derfor, likevel, for eksempel*. Det andre er ord som peker tilbake. Se på begynnelsen av romanen: «Jeg hadde *de beste støvlene* på Gråvær. *De* var Telegrafverkets. Jeg hadde fått *dem* fordi jeg var bud.» *De* og *dem* peker på støvlene. Slike kjeder går gjennom hele teksten. Blir det uklart hvem *hun* er, er kjeden brutt.`,
      { eks: "Noah skrev en kort sak til nettavisa si. Setningene kom i den rekkefølgen han tenkte dem. Bygg teksten på nytt.\n\n«Kommaet var ikke sendt. Hanna Lind bodde på Gråvær. Alma mistet jobben. I 1911 fikk hun et telegram. Hun ble hjemme. Broren mente at hun skulle reise.»", f: null, los: ["**Velg skjelett.** Det skjer noe i tid, men leseren vil vite hvorfor. Da kan teksten gå i tid og ha årsak og følge i leddene.", "**Finn rekkefølgen.** Hvem og når, så hva hun gjorde, så hva broren mente, så hvorfor det ble slik, så følgen.", "**Pass på pekeordene.** «Alma mistet jobben. I 1911 fikk *hun* et telegram.» Her peker *hun* på Alma, som om det var hun som fikk telegrammet.", "**Bedre:** «I 1911 fikk Hanna Lind på Gråvær et telegram fra broren sin. Han mente at hun skulle reise. *Likevel* ble hun hjemme, *for* i telegrammet sto det et komma som ikke var sendt. *Derfor* mistet telegrafisten Alma Voll jobben.»"] },
      { feil: "Teksten er kronologisk, for den starter med et årstall.", rett: "Teksten *starter* med tid, men det meste av den forklarer årsaker.\n\nLange tekster bruker flere mønstre. Finn ut hvilket som styrer, og hvilke som bare er innom." },
      { regel: "Når du leser en saktekst:\n- Skriv ett ord i margen for hvert avsnitt: Hva **gjør** det?\n- Se etter bindeordene. De er veiviserne.\n- Følg pekeordene (*hun, den, dette*) tilbake til det de peker på.\n- Si til slutt hvilket mønster som **dominerer**.", navn: "Husk" },
      `### Strimmelen øverst

Strimmelen øverst i hvert kapittel er ikke pynt. Den staver ett ord. Til sammen er det elleve strimler, og de henger sammen. Med alfabetet under kan du lese dem, og du kan kontrollere bevis A selv. Alma skrev AA, for Å kom ikke inn i norsk rettskrivning før i 1917.`,
      { f: alfabet9(), t: "Morse. Bokstaver folk bruker ofte, har korte tegn: E er en eneste prikk." }
    ], oppg: [
      { grad: 1, sp: "Hvilket mønster er dette: tid, årsak og følge, sammenligning eller problem og løsning?\na) Hanna leste telegrammet og ble. Derfor mistet hun plassen.\nb) Et brev tok ti dager. Et telegram tok noen minutter.\nc) Først tikket det i apparatet. Så skrev Alma teksten rent.", svar: "a) Årsak og følge. b) Sammenligning. c) Tid (kronologisk)." },
      { grad: 2, sp: "Hvem eller hva peker ordene i kursiv på?\n«Hanna åpnet konvolutten. *Den* var ikke limt. Broren hennes hadde skrevet kort, for *han* måtte betale for hvert ord. *Det* visste hun.»", svar: "*Den* peker på konvolutten. *Han* peker på broren. *Det* peker på hele setningen før: at broren skrev kort fordi han måtte betale for hvert ord." },
      { grad: 3, sp: "Les bevis A med morsealfabetet. Skriv av bokstavene, og sjekk to ting: Er det seks ord? Er det noe tegn på et komma?", svar: "KOM IKKE VENT PAA BREV EDVARD. Seks ord og ikke noe komma. (Komma har også et morsetegn, men det er ikke der.)" },
      { grad: 4, sp: "Finn en saktekst på en halv til en side i en lærebok eller en avis. Skriv hva hvert avsnitt **gjør**, med ett til tre ord. Hvilket mønster dominerer, og hvilket bindeord viser det best?", svar: "Svaret avhenger av teksten. Et godt svar bruker ord som *vekker interesse, forklarer, gir eksempel, innrømmer, oppsummerer*, ikke ord for temaet. Mønsteret er begrunnet med et bindeord fra teksten, for eksempel «derfor» for årsak og følge." },
      { grad: 5, sp: "Skriv en fagtekst på fire avsnitt om en melding som kan misforstås (et skilt, en melding på telefonen, en instruks). Avsnittene skal gjøre dette: 1) vise eksempelet, 2) forklare hvorfor det kan misforstås, 3) innrømme noe, 4) samle. Sett til slutt ring rundt bindeordene dine.", svar: "Et godt svar holder seg til én jobb per avsnitt. Avsnitt 2 har ord for årsak (*fordi, dermed*). Avsnitt 3 har *riktignok … men* eller noe som ligner. Avsnitt 4 sier det viktigste på nytt med andre ord, uten å legge til noe. Les teksten for en annen, og spør hva hvert avsnitt gjorde." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "Setninger inni setninger", ferd: ["s9-leddsetninger"], km: "KM14194 KM14191", inn: [
      `*Kom* er en hel setning. Den har et verb, den kan stå alene, og alle skjønner den. *Vent på brev* er også en hel setning. Edvard rakk altså to setninger på fem ord, og det var nettopp det som var vansken.

En setning som kan stå alene, heter **helsetning**. En **leddsetning** kan ikke det. Den er en del av en annen setning, på samme måte som et ledd, og den faller om hvis du tar bort resten.`,
      { rad: [{ f: setn9([["Hanna ble hjemme", "helsetning: kan stå alene", GRO9]]) }, { f: setn9([["fordi hun ventet på brev", "leddsetning: kan ikke stå alene", ROD9]]) }] },
      `Leddsetningene begynner som regel med et lite ord som kopler dem til resten: *at, om, som, når, da, hvis, fordi, selv om, mens, siden, før*. Slike ord kalles **subjunksjoner**. (*Og, men, eller, for* og *så* binder sammen setninger som er like mye verdt. De heter konjunksjoner.)

### Tre slags leddsetninger

Leddsetningene gjør ulike jobber. Prøv å bytte dem ut med ett ord, så ser du hvilken:`,
      { tab: [["Slag", "Svarer på", "Eksempel"], ["nominal", "hva? (bytt med *det*)", "Alma visste **at linja var i orden**."], ["relativ", "hvilken?", "Skipet **som gikk fredag**, var det siste hun kunne rekke."], ["adverbial", "når? hvorfor? hvordan? på hvilket vilkår?", "**Da Alma så blanketten**, ble hun stille."]] },
      `En nominal leddsetning kan også begynne med et spørreord: «Rieber spurte *hvem som hadde skrevet den*.» Og noen ganger er *at* eller *som* utelatt: «Peder sa *(at) han ikke var innom noen*.» Leddsetningen er der fortsatt, og det merkes på ordstillingen.

### Prøven med *ikke*

Det finnes ett godt kjennetegn. I en helsetning som begynner med subjektet, står *ikke* etter verbet. I en leddsetning står *ikke* foran:`,
      { rad: [{ f: setn9([["Han"], ["kom", "verb", ROD9], ["ikke", "etter", BLA9]]), t: "helsetning" }, { f: setn9([["… fordi han"], ["ikke", "foran", BLA9], ["kom", "verb", ROD9]]), t: "leddsetning" }] },
      `Prøven avslører også *fordi* og *for*, som mange blander: «Hun ble, *for* hun ville *ikke* gå glipp av brevet.» Her står *ikke* etter verbet, så det er en helsetning. «Hun ble *fordi* hun *ikke* ville gå glipp av brevet.» Her står det foran.

### Når punktumet kommer for tidlig

En leddsetning som står alene mellom to punktum, er løsrevet fra setningen den hører til:`,
      { feil: "Hanna pakket ut kofferten. Fordi hun trodde at Edvard ville det.", rett: "Hanna pakket ut kofferten fordi hun trodde at Edvard ville det.\n\nI romaner og chat gjør folk det med vilje: «Hun svarte ikke. Fordi hun visste.» Da er det et virkemiddel. I en sakprosatekst ser det ut som en feil, så der bør du ha en god grunn." },
      `### Hva leddsetninger kan brukes til

Setter du to helsetninger ved siden av hverandre, må leseren gjette hvordan de henger sammen. En leddsetning sier det:

- *Linja var i orden. Alma tidde.* (To ting er sanne. Leseren må selv finne ut hva de har med hverandre å gjøre.)
- *Selv om linja var i orden, tidde Alma.* (Nå er det en anklage.)
- *Da linja var i orden, tidde Alma.* (Nå er det bare et tidspunkt.)

Valget av subjunksjon er altså også et valg av mening. Her er to versjoner av det samme avsnittet fra åpningen til Ylva. Hun er aktor og skal overbevise.`,
      { f: merk9(`Alma leste telegrammet hos Hanna på onsdag. Linja var i orden på torsdag. Skipet gikk på fredag. Hun sa ingenting. Hanna mistet plassen.`, ["Fem helsetninger på rad, alle like lange og like viktige. Leseren får opplysningene, men ingen sak."], { tittel: "Første utkast" }) },
      { f: merk9(`Alma leste telegrammet hos Hanna på onsdag, og hun forsto med en gang at det var galt. [1] Selv om linja var i orden dagen etter, spurte hun ikke København. [2] Da skipet gikk på fredag, sto Hanna på kaia og så på det. Alma visste hvorfor hun sto der. Hun sa ingenting. [3]`, ["En nominal leddsetning: *at det var galt*. Den sier hva Alma visste.", "*Selv om* gjør opplysningen til en anklage.", "Den korte setningen virker *fordi* de andre er lange."], { tittel: "Andre utkast" }), t: "Bland lange og korte setninger. Den korte får plass til å slå." },
      { eks: "Slå sammen til én setning med minst to leddsetninger: «Peder var bud. Han hadde støvler. Støvlene var for store. Det blåste. Han gikk baklengs.»", los: ["**Finn hovedsaken.** Han gikk baklengs. Det skal være helsetningen.", "**Når eller hvorfor?** *Fordi det blåste.* En adverbial leddsetning.", "**Hvilken?** *Som hadde på seg for store støvler.* En relativ leddsetning til Peder.", "**Sett sammen:** «Peder, som hadde på seg for store støvler, gikk baklengs fordi det blåste.»", "**Les høyt.** Fire opplysninger, én setning, og leseren mister ikke tråden. Med en femte hadde det blitt for mye."] },
      { regel: "- **Helsetning:** kan stå alene. *Ikke* etter verbet.\n- **Leddsetning:** kan ikke stå alene. *Ikke* foran verbet.\n- **Nominal** (hva), **relativ** (hvilken), **adverbial** (når, hvorfor, på hvilket vilkår).\n- Subjunksjonen bestemmer hvordan leseren skal forstå sammenhengen. Velg den med vilje.", navn: "Husk" },
      { tenk: "Rieber spør: «Når forsto De at frøken Lind hadde misforstått?» Finn leddsetningen. Hva tar Rieber for gitt når han legger det i en leddsetning?", svar: "Leddsetningen er «at frøken Lind hadde misforstått» (nominal). Rieber tar for gitt at Alma visste det, og spør bare *når*. Svarer hun med en dag, har hun samtidig innrømmet resten. Slike spørsmål kalles ledende." }
    ], oppg: [
      { grad: 1, sp: "Helsetning (H) eller leddsetning (L)?\na) linja røk før frokost\nb) hvis linja ryker igjen\nc) som lå på bordet\nd) hun talte alltid høyt", svar: "a) H b) L c) L d) H" },
      { grad: 2, sp: "Finn leddsetningen, og si om den er nominal, relativ eller adverbial.\na) Peder visste hva som sto der.\nb) Konvolutten som Hanna fikk, var åpen.\nc) Hvis hun hadde spurt, ville hun fått svar.", svar: "a) *hva som sto der*, nominal. b) *som Hanna fikk*, relativ. c) *Hvis hun hadde spurt*, adverbial." },
      { grad: 3, sp: "Hvilken av setningene har en leddsetning? Sett *ikke* inn på riktig sted i begge, og bruk det til å begrunne svaret:\na) Alma svarte.\nb) Rieber ble sint fordi Alma svarte.", svar: "a) Alma svarte ikke. b) Rieber ble sint fordi Alma ikke svarte. I b) står *ikke* foran verbet, så «fordi Alma ikke svarte» er en leddsetning." },
      { grad: 4, sp: "Bruk disse to opplysningene: «Hanna gråt. Peder fikk kaffe.» Skriv tre setninger der du kopler dem med *mens*, *selv om* og *før*. Forklar hvordan inntrykket av Hanna endrer seg.", svar: "For eksempel: «Hanna gråt mens Peder fikk kaffe.» (To ting skjer samtidig, og det virker ensomt.) «Selv om Hanna gråt, fikk Peder kaffe.» (Hun er omsorgsfull.) «Hanna gråt før Peder fikk kaffe.» (Bare rekkefølgen. Hun har tatt seg sammen.)" },
      { grad: 5, sp: "Skriv åpningen til Sunniva, forsvareren, på fem–sju setninger. Bruk minst én leddsetning av hvert slag og minst én svært kort setning. Strek under leddsetningene, og skriv hva hver av dem gjør for saken hennes.", svar: "For eksempel: «Alma Voll var nitten år *da dette skjedde*. Hun satt på vakt alene *selv om stasjonen skulle ha vært stengt*. Ingen har sagt *at de så henne sette kommaet*. Aktor sier *at hun hadde en grunn*. Det har mange. Et motiv er ikke et bevis.» Adverbial, adverbial, nominal, nominal. En relativ kan være: «Den *som hadde vakt*, får skylden.» Et godt svar viser hvordan leddsetningen løfter fram noe eller demper noe." }
    ], antall: 1 },
    { navn: "Kommaet", ferd: ["s9-komma"], km: "KM14191", inn: [
      `Ordet *komma* er gresk. Det betyr en del av en setning og kommer av et verb som betyr «hogge av». Et komma er altså et hogg: Her slutter noe, og her begynner noe annet. Det har ingenting med pusten å gjøre.

Det er her de fleste tar feil. De leser setningen høyt og setter komma der de trekker pusten. Men kommaet følger grammatikken, og derfor lønte det seg å lære forskjellen på helsetning og leddsetning først.

### Sju steder du trenger det`,
      { tab: [["Regel", "Eksempel"], ["1. Etter en leddsetning som står **først**", "Når du får dette, må du reise."], ["2. Etter en leddsetning som er skutt **inn midt i**", "Skipet som gikk fredag, var fullt."], ["3. Mellom to **helsetninger** med *og, eller, for, så*", "Alma skrev, og Peder ventet."], ["4. Foran **men**", "Kort, men tydelig."], ["5. I **oppramsing** (ikke foran siste *og*)", "blekk, penn og papir"], ["6. Rundt **innskudd**", "Edvard, broren hennes, var typograf."], ["7. Ved **tiltale**, **svarord** og **utrop**", "Hanna, kom! Ja, det gjør jeg."]] },
      `Regel 1 og 2 er de viktigste, og de sier det samme: **Kommaet kommer der leddsetningen slutter.** Finn verbet i leddsetningen, finn siste ord, og sett kommaet der.

Regel 3 krever en prøve: Kan begge delene stå alene? «Alma skrev, og Peder ventet.» Ja. «Alma skrev og ventet.» Nei, for *ventet* mangler subjekt. Da er det ikke komma.

### Når leddsetningen kommer til slutt

Står leddsetningen sist, er det som regel ikke komma foran den: «Hun ble hjemme fordi hun ventet på brev.» Ett unntak må du kjenne. En relativ leddsetning kan enten være **nødvendig** eller bare gi en **tilleggsopplysning**, og kommaet forteller hvilken:`,
      { tab: [["Uten komma", "Med komma"], ["Rieber snakket med gutten som var bud. (Det finnes flere gutter. Han valgte den ene.)", "Rieber snakket med Peder, som var bud. (Vi vet hvem det er. Resten er noe ekstra.)"], ["Brødrene som bodde i København, skrev sjelden. (bare de brødrene)", "Brødrene, som bodde i København, skrev sjelden. (alle brødrene)"]] },
      `### Fem steder du *ikke* skal ha det

- Etter et langt ledd uten verb: *Mandag kveld klokka tjue på ti* begynte det å tikke. Det finnes ikke noe verb i leddet, og da er det ikke en leddsetning.
- Mellom subjektet og verbet: *Den gamle mannen på benken* husket alt.
- Foran *og* når det bare er to verb med samme subjekt: *Hun tok kåpen og gikk*.
- Foran *enn* og *som* i sammenligninger uten verb: *eldre enn meg, sterk som en okse*.
- Foran *at* når leddsetningen står sist: *Hun visste at han ventet*.`,
      { eks: "Peder skrev et brev da han var tretten. Sett inn kommaene, og si hvilken regel du bruker: «Kjære Hanna hvis du får dette er du framme. Jeg har spart penger men det er ikke nok. Mor som har vært syk er bedre og presten hilser.»", los: ["«Kjære Hanna**,**» Tiltale. (I brev setter man gjerne komma, utropstegn eller ingenting, og så ny linje.)", "«hvis du får dette**,** er du framme» Leddsetningen står først. Den slutter etter *dette*. Regel 1.", "«penger**,** men» Regel 4.", "«Mor**,** som har vært syk**,** er bedre» Et innskudd med ekstra opplysning. Vi vet hvem mor er. Regel 2 og 6.", "«bedre**,** og presten hilser» To helsetninger. Regel 3.", "**Ferdig:** «Kjære Hanna, hvis du får dette, er du framme. Jeg har spart penger, men det er ikke nok. Mor, som har vært syk, er bedre, og presten hilser.»"] },
      { feil: "I et klasserom på 9. trinn, sitter en meddommer og teller komma.", rett: "I et klasserom på 9. trinn sitter en meddommer og teller komma.\n\nDet er naturlig å stoppe litt når man leser setningen høyt, men «I et klasserom på 9. trinn» har ikke noe verb. Ingen leddsetning, ikke noe komma." },
      `### Spiller det noen rolle?

Som regel klarer leseren seg. Noen ganger gjør hen ikke det. Ingunn skrev fire setninger på tavla og ba klassen flytte på kommaene:`,
      { tab: [["Slik", "Eller slik"], ["Vent, ikke skriv!", "Vent ikke, skriv!"], ["Nå leser vi, Alma!", "Nå leser vi Alma!"], ["Hun svarte ikke, som avtalt.", "Hun svarte ikke som avtalt."], ["Dommeren, sier Ylva, tar feil.", "Dommeren sier: «Ylva tar feil.»"]] },
      { visste: "Tegnene har mening også der ingen har regler for dem. I 2015 lot amerikanske forskere 126 studenter lese korte svar på meldinger. Svar som sluttet med punktum, ble oppfattet som mindre oppriktige enn de samme svarene uten. Sto svarene på en håndskrevet lapp, var det ingen forskjell. Undersøkelsen var liten, og den gjaldt engelsk, men mange kjenner igjen følelsen av å få «ok.» i stedet for «ok»." },
      { regel: "Finn verbene først. Hvert verb hører til en setning.\n1. Slutter en leddsetning her, og fortsetter helsetningen? **Komma.**\n2. Binder *og, eller, for* eller *så* sammen to setninger som kan stå alene? **Komma.**\n3. Er det *men*, innskudd, oppramsing eller tiltale? **Komma.**\n4. Trekker du bare pusten? Pust, og skriv videre.", navn: "Fire spørsmål" },
      { tenk: "Edvard kunne ha skrevet seks andre ord. Lag et telegram på høyst seks ord (navnet medregnet) som ikke kan misforstås, selv uten skilletegn.", svar: "For eksempel: REIS STRAKS PLASSEN ER DIN EDVARD (seks ord). Eller KOM MED FØRSTE BÅT EDVARD (fem ord). Et godt svar har ikke noe *ikke*, for det er det ordet som kan høre til begge sider." }
    ], oppg: [
      { grad: 1, sp: "Sett inn ett komma i hver setning:\na) Hvis linja er nede må vi vente.\nb) Hun var ung men nøyaktig.\nc) Kom inn Peder!", svar: "a) Hvis linja er nede, må vi vente. b) Hun var ung, men nøyaktig. c) Kom inn, Peder!" },
      { grad: 2, sp: "Komma foran *og*, eller ikke?\na) Vinden økte og Peder snudde ryggen til.\nb) Peder snudde ryggen til og gikk baklengs.\nc) Hun kjøpte blekk konvolutter og frimerker.", svar: "a) Vinden økte, og Peder snudde ryggen til. (To helsetninger.) b) Ikke komma. (Samme subjekt.) c) Hun kjøpte blekk, konvolutter og frimerker. (Oppramsing. Ikke foran siste *og*.)" },
      { grad: 3, sp: "Hva er forskjellen i mening?\na) Elevene som hadde lest boka, var enige.\nb) Elevene, som hadde lest boka, var enige.", svar: "a) Bare noen hadde lest boka, og de var enige. b) Alle hadde lest boka, og alle var enige. «Som hadde lest boka» er da bare en ekstra opplysning." },
      { grad: 4, sp: "Rett kommaene, og skriv hvilken regel som gjelder hver gang:\n«Den andre torsdagen i januar, satte Linh seg ved vinduet. Hun skrev alt ned og da timen var slutt hadde hun fylt elleve sider. Protokollen som ligger i skapet er åpen for alle.»", svar: "«Den andre torsdagen i januar satte Linh seg ved vinduet. Hun skrev alt ned, og da timen var slutt, hadde hun fylt elleve sider. Protokollen, som ligger i skapet, er åpen for alle.» 1) Ikke komma etter et langt ledd uten verb. 2) Komma mellom helsetninger med *og*. 3) Komma etter leddsetning som står først. 4) Komma rundt en leddsetning som gir ekstra opplysning. (Finnes det flere protokoller, er bare kommaet etter *skapet* riktig.)" },
      { grad: 5, sp: "Lag et eget telegram uten skilletegn på fem til åtte ord som kan bety to motsatte ting. Skriv så begge versjonene med tegn, og et avsnitt på fem–seks setninger om hva som skjer med den som leser det feil. Bruk minst tre av de sju kommareglene i avsnittet, og skriv hvilke.", svar: "Et eksempel på telegram: SELG IKKE VENT TIL VÅREN. «Selg! Ikke vent til våren.» eller «Selg ikke. Vent til våren.» Prøven på et godt svar er at begge versjonene er helt vanlig norsk, og at det er noe som står på spill. Få en annen til å lese telegrammet uten tegn og si hva hen tror det betyr." }
    ], antall: [1, 1, 1, 0, 1] },
    { navn: "Ord fra retten", ferd: ["l9-fagsprak"], km: "KM14186 KM14201", inn: [
      `Da Ingunn delte ut rollene, spurte Samir hva en aktor er. «En skuespiller», sa noen bakerst. Det var feil, men ikke dumt. Ordet kommer av latin og betyr egentlig «en som handler», og det er i slekt med det engelske {en:actor}. I en norsk rettssal er **aktor** den som fører saken mot den som er anklaget.

Ord som brukes på en bestemt måte i et fag, heter **fagord**, og et språk fullt av dem heter **fagspråk**. Fagspråk er ikke til for å stenge folk ute, selv om det kan kjennes slik. Det er til for å være nøyaktig. Skulle Linh ha skrevet «det dokumentet der det står hva hun er anklaget for» hver gang, ville protokollen ha blitt dobbelt så lang. Hun skriver *tiltalen*.`,
      { tab: [["Fagord", "Betyr"], ["tiltale", "den skriftlige anklagen: hva noen er anklaget for"], ["aktor", "den som fører saken mot tiltalte"], ["forsvarer", "den som taler tiltaltes sak"], ["vitne", "en som forteller retten det hen har sett eller hørt"], ["sakkyndig", "en ekspert som forklarer noe retten ikke kan nok om"], ["prosedyre", "avslutningen, der aktor og forsvarer hver for seg samler saken"], ["dom", "avgjørelsen"]], t: "Sju ord du trenger resten av boka." },
      `### Del ordet

Mange fagord er satt sammen av greske og latinske deler. Kan du delene, kommer du langt med ord du aldri har sett:`,
      { tab: [["Del", "Betyr", "Finnes i"], ["tele-", "fjern", "telegram, telefon, teleskop"], ["-gram", "noe skrevet", "telegram, diagram"], ["-graf", "en eller noe som skriver", "telegraf, typograf, seismograf"], ["bio-", "liv", "biologi, biografi"], ["krim(in)-", "forbrytelse", "kriminell, kriminologi"], ["-logi", "læren om", "biologi, kriminologi, geologi"]] },
      `*Telegram* er altså «fjernskrift», og en *typograf* er en som skriver med typer, det vil si blybokstaver. Edvard var typograf. Han satte komma for andre folk hele dagen.

Andre fagord er hentet rett inn. *Alibi* er latin og betyr «et annet sted». Har du alibi, var du et annet sted da det skjedde, og da kan du ikke ha gjort det. Et *indisium* er et tegn, noe som peker mot en person uten å bevise at det var hen. Forskjellen på et indisium og et bevis er ganske nøyaktig det denne saken handler om.

### Når et vanlig ord blir et fagord

De farligste fagordene er dem du tror du kan. De ser ut som helt vanlige ord, men betyr noe mer bestemt i faget:`,
      { tab: [["Ord", "Til daglig", "I retten"], ["forklaring", "at noen gjør noe forståelig", "det et vitne eller en tiltalt sier"], ["anke", "noe man klager over", "å kreve at en høyere domstol prøver saken"], ["sak", "nesten hva som helst", "det retten skal avgjøre"], ["part", "en del av noe", "en av sidene i en tvist"]] },
      `Ordet *bevis* er et godt eksempel på at fagene ikke er enige. I matematikk er et bevis en rekke med steg som ikke gir rom for tvil. I retten er det alt som kan kaste lys over saken: et vitne, et brev, et komma. Der kan et bevis være svakt, og to bevis kan peke hver sin vei. Naturfagene sier helst at en hypotese er *styrket*. Når du leser et ord som *bevis, kraft, produkt* eller *kultur*, må du altså vite hvilket fag du er i.`,
      { f: merk9(`Tiltalte forklarte at hun hadde vakt den aktuelle kvelden. [1] Forsvareren anførte at det ikke forelå bevis for hvem som hadde satt kommaet, [2] og at enhver rimelig tvil skulle komme tiltalte til gode. [3]`, ["*Forklarte* betyr her at hun sa det i retten. Det betyr ikke at det er sant.", "*Anføre* er å legge fram som argument. *Foreligge* er å finnes.", "En regel: Er retten i tvil om skylden, skal den frifinne."], { tittel: "Fra protokollen" }), t: "Fagspråk er tett. Les én bit om gangen, og oversett for deg selv." },
      { eks: "Hva betyr setningen, og hvordan kan du finne det ut uten å slå opp alt? «Retten var enstemmig i at tiltalte måtte frifinnes for post 1.»", los: ["**Finn ord du kan noe av.** *Enstemmig* har *en* og *stemme* i seg: Alle var enige.", "**Se inn i ordet.** *Frifinne* er finne + fri: å komme til at noen ikke skal dømmes.", "**Bruk sammenhengen.** *Post 1* kan ikke ha med brev å gjøre. Teksten rundt handler om en tiltale med nummer på. Post er ett punkt på en liste.", "**Sett sammen:** Alle i retten var enige om at hun ikke kunne dømmes for det første punktet.", "**Bruk det selv** i en ny setning. Først da er ordet ditt."] },
      `### Uskyldig til det motsatte er bevist

Ett begrep må alle meddommere kunne. **Uskyldspresumsjonen** er regelen om at alle skal regnes som uskyldige til skylden er bevist. *Presumsjon* er noe man går ut fra. Regelen står i Grunnloven, i paragraf 96, og den har to følger. Aktor må bevise at Alma er skyldig. Alma trenger ikke bevise noe som helst. Og er du i rimelig tvil, skal hun frifinnes, også om du *tror* at hun gjorde det.`,
      { feil: "Alma kunne ikke bevise at hun var uskyldig, så hun må dømmes.", rett: "Aktor må bevise at Alma er skyldig. Klarer hun ikke det, skal Alma frifinnes.\n\nDette er bevisbyrden, altså hvem som har plikten til å bevise noe. Den ligger hos den som anklager." },
      { visste: "Du hører ofte om juryen i filmer. Norge har ikke jury lenger. Stortinget vedtok i 2017 å avvikle ordningen, og den siste jurysaken var ferdig tidlig i 2019. I dag blir skyldspørsmålet avgjort av dommere og meddommere sammen." },
      { regel: "Når du møter et fagord:\n1. **Del det opp.** Kjenner du en del av det?\n2. **Les setningen etter.** Der står ofte forklaringen.\n3. **Spør hvilket fag du er i.** Samme ord kan bety noe annet.\n4. **Slå opp** hvis du fortsatt lurer, og bruk ordet selv samme dag.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Hvilket ord passer: *vitne, sakkyndig, aktor* eller *forsvarer*?\na) Hun forklarer hvordan blekk og blyant ser ut under lupe.\nb) Han sier at han så lys i vinduet.\nc) Hun sier at tiltalte må dømmes.", svar: "a) Sakkyndig. b) Vitne. c) Aktor." },
      { grad: 2, sp: "Bruk orddelene i kapitlet til å forklare: *seismograf* (*seismo-* betyr jordskjelv), *telepati* (*-pati* betyr følelse) og *kriminologi*.", svar: "Seismograf: et apparat som «skriver» jordskjelv, altså måler og tegner dem. Telepati: «fjernfølelse», å skulle kjenne andres tanker på avstand. Kriminologi: læren om forbrytelser." },
      { grad: 3, sp: "Ordet *kultur* brukes i samfunnsfag, naturfag og dagligtale. Skriv én setning for hvert av de tre, der ordet betyr noe ulikt.", svar: "For eksempel: Samfunnsfag: «Joik er en viktig del av samisk kultur.» Naturfag: «De dyrket en kultur av bakterier i en skål.» Dagligtale: «Kommunen bruker mer penger på kultur enn før» (konserter, teater og kino)." },
      { grad: 4, sp: "Skriv om til vanlig norsk for en på tolv år:\n«Vitnet avga forklaring uten forbehold. Aktor anførte at forklaringen måtte tillegges betydelig vekt, da vitnet ikke hadde noen egeninteresse i saken.»\nHva går tapt når fagordene blir borte?", svar: "For eksempel: «Vitnet fortalte det hen visste, og var ikke i tvil. Aktor mente at retten måtte stole mye på det, fordi vitnet ikke hadde noe å tjene på å lyve.» Det som går tapt, er nøyaktighet: *Forklaring* sier at det skjedde i retten, og *tillegges vekt* sier at retten skal veie det mot andre bevis." },
      { grad: 5, sp: "Velg et fag eller en hobby du kan mye om. Skriv et avsnitt på 80–120 ord med minst fem fagord til en som kan like mye som deg. Skriv så det samme til en som ikke kan noe. Hvilken tekst ble lengst, og hvorfor?", svar: "Den siste blir nesten alltid lengst, fordi hvert fagord må pakkes ut. Et godt svar velger bort noen av fagordene, forklarer resten i setningen der de står, og sier noe om når den korte er best (mellom folk som kan det) og når den stenger folk ute." }
    ], antall: [1, 1, 1, 0, 0] },
    { navn: "Test deg selv", km: "KM14191 KM14194 KM14201", inn: [
      `Her er oppgavene blandet, og ingen forteller deg hvilken del av kapitlet du trenger. Teksten er en melding Yusuf, en av meddommerne, sendte til Ingunn etter den første torsdagen. Han var syk den dagen og hadde lest seg opp på egen hånd. To kommaer mangler, og ett er til overs. Resten er riktig.`,
      { les: "Melding til dommeren", av: "Yusuf, meddommer", tekst: `Hei. Jeg har lest begynnelsen tre ganger nå.

Fordi jeg var hjemme hadde jeg god tid. Jeg begynte med strimmelen og blanketten. Det er de samme seks ordene. Det eneste som er forskjellig, er kommaet. Så langt er jeg enig med Ylva.

Da jeg leste det en gang til skrev jeg ned alt fortelleren faktisk sier om Alma. Han sier at hun leste strimmelen to ganger, og at hun talte høyt. Han sier *ikke* at hun satte et komma. I begynnelsen av neste rettsdag, skal Ylva si at det er det samme.

Riktignok er det vanskelig å se hvem det ellers skulle være. Det var Alma som skrev. Men «vanskelig å se» er ikke det samme som «bevist». Derfor ber jeg om at Linh skriver dette i protokollen: Det står ikke hvem som satte kommaet.

God bedring til meg.` },
      `### Det står, eller jeg tror

Yusuf gjør noe du kan ta etter. Han skiller mellom det teksten **sier**, og det han selv **slutter** av det. Skriver du «Alma satte kommaet» som om det sto der, har du alt dømt. Skriver du «teksten sier at Alma skrev telegrammet rent, og derfor tror jeg …», kan andre følge deg og eventuelt være uenige.

Lag en side bakerst i boka di med to spalter: *Det står* og *Jeg tror*. Den får du bruk for i elleve uker.`,
      { tab: [["Det står", "Jeg tror"], ["Alma skrev blanketten.", "Hun kan ha satt kommaet uten å tenke over det."], ["Klokka var fem over ti da Peder gikk.", ""], ["Det blåste så hardt at han gikk baklengs.", "Det må ha tatt lengre tid enn ti minutter."], ["Hanna leste det tre ganger.", "Hun ville så gjerne at det skulle bety noe annet."]], t: "Begynnelsen på en slik side. Den andre raden mangler noe. Fyll ut hvis du får en tanke." },
      `Venstre spalte skal kunne kontrolleres av hvem som helst. Høyre spalte er din, og den kan du stryke i senere. Det er ikke et nederlag å stryke der. Det er det spalten er til for.

### Slik går du fram med blandede oppgaver

1. **Skumles oppgavene før teksten.** Da vet du hva du skal se etter.
2. **Se på verbet i oppgaven.** *Finn* betyr at svaret står der. *Forklar* betyr at du må si hvorfor. *Skriv om* betyr at innholdet skal være det samme, men formen en annen.
3. **Svar med hele setninger**, og vis til stedet i teksten: «I det tredje avsnittet skriver Yusuf at …»
4. **Les korrektur i to omganger.** Den første gangen ser du bare etter komma. Finn verbene, og spør hvor hver setning slutter. Den andre gangen leser du alt annet.

Det siste rådet virker rart til du har prøvd det. Den som leter etter alt på en gang, finner stort sett det hen alt visste at hen pleier å gjøre feil.

Blir du sittende fast, hopper du videre. Oppgavene står i vanskelighetsrekkefølge, men det som er vanskelig for andre, er ikke sikkert vanskelig for deg.`,
      { eks: "Del opp denne setningen i det som står, og det du tror: «Hun åpnet før jeg hadde banket ferdig.»", los: ["**Det står:** Hanna åpnet mens Peder fortsatt banket.", "**Jeg tror:** Hun var våken, og hun hadde hørt at noen kom.", "**Kan det bety noe annet?** Kanskje ventet hun på noe. Da er det en ny linje i høyre spalte.", "**Hva står det ikke?** Hva hun holdt på med, og når dette var.", "**Hvor står det?** I første utdrag, side 7. Noter siden med en gang, så slipper du å lete senere."] },
      { snakk: "Hvem har mest å tape på at kommaet kom dit? Hvem har mest å vinne? Gå sammen to og to, bruk bare det som står i utdraget, og bli enige om tre spørsmål dere ville ha stilt hvis dere kunne kalle inn vitner." }
    ], oppg: [
      { grad: 1, sp: "Finn og rett de tre kommafeilene i meldingen til Yusuf.", svar: "1) «Fordi jeg var hjemme**,** hadde jeg god tid.» 2) «Da jeg leste det en gang til**,** skrev jeg ned alt …» Begge gangene står leddsetningen først. 3) «I begynnelsen av neste rettsdag skal Ylva si …» Ikke komma." },
      { grad: 2, sp: "Hva gjør avsnittet som begynner med «Riktignok»? Hvilket ord snur det?", svar: "Det innrømmer en innvending: Det er vanskelig å se hvem andre det kan være. *Men* snur det og svarer: Det er ikke det samme som at det er bevist." },
      { grad: 3, sp: "Finn én leddsetning av hvert slag i meldingen: nominal, relativ og adverbial.", svar: "Nominal: «at hun leste strimmelen to ganger». Relativ: «som er forskjellig». Adverbial: «Fordi jeg var hjemme»." },
      { grad: 4, sp: "Yusuf skriver slik han snakker. Skriv det tredje avsnittet hans («Da jeg leste …») om til en protokoll i fagspråk. Bruk minst tre av ordene *vitne, forklaring, tiltalte, anføre, bevis*.", svar: "For eksempel: «Vitnet forklarer at tiltalte leste strimmelen to ganger, og at hun talte ordene høyt. Vitnets forklaring inneholder ingen opplysning om at tiltalte satte kommaet. Aktor vil trolig anføre at dette er uten betydning.» Legg merke til hvor mye strengere det høres ut." },
      { grad: 5, sp: "Skriv den første siden i din egen protokoll (150–200 ord). Den skal ha et tydelig skjelett: Hva er saken? Hva vet vi sikkert? Hva vet vi ikke? Bruk bindeord mellom avsnittene, og marker hva som er sagt, og hva du slutter.", svar: "Et godt svar holder det sikre (tid, ord, komma, at Hanna ble) skilt fra slutningene. Det bruker ord som *dette viser, derimot, det er uklart om*. Et avsnitt om det vi ikke vet, bør ha konkrete spørsmål: Når ble kommaet satt? Hvem hadde konvolutten i hendene?" }
    ] }
  ],
  sam: ["Hver tekst har et skjelett: tid, årsak og følge, sammenligning eller problem og løsning. Bindeordene røper det.", "Spør hva et avsnitt gjør, og ikke bare hva det handler om.", "En helsetning kan stå alene. En leddsetning kan ikke, og der står *ikke* foran verbet.", "Kommaet kommer der leddsetningen slutter. Pusten har ikke noe med det å gjøre.", "Fagord er nøyaktige. Del dem opp, og husk at samme ord kan bety noe annet i et annet fag.", "Aktor må bevise skylden. Er retten i rimelig tvil, skal tiltalte frifinnes."], samf: kommakart9() };
// Forsiden: blanketten under en lampe, strimmelen på tvers og binders
const forside9 = () => ark9(700, 700, r9(0, 0, 700, 700, "#18233a") + p9("M320 0H380L700 594V700H0V594Z", "#24324f") + p9("M338 0H362L630 700H70Z", "#30405f") + `<g transform="translate(118 186) rotate(-3)">` + r9(8, 10, 470, 316, "rgba(0,0,0,.35)", 3) + r9(0, 0, 470, 316, ARK9, 3) + t9(26, 46, "TELEGRAM", { s: 27, a: "start", f: SV9, v: 700 }) + p9("M26 60H444", "none", SV9, 2.5) + t9(26, 90, "Fra København", { s: 17, a: "start", f: SV9, v: 500 }) + t9(26, 114, "Til frøken Hanna Lind, Gråvær", { s: 17, a: "start", f: SV9, v: 500 }) + `<text x="26" y="186" font-size="42" font-style="italic" font-weight="600" fill="${BLEKK9}" font-family="${SERIF9}">Kom ikke<tspan fill="${GRAF9}">,</tspan> vent</text><text x="26" y="238" font-size="42" font-style="italic" font-weight="600" fill="${BLEKK9}" font-family="${SERIF9}">paa brev</text><text x="26" y="290" font-size="42" font-style="italic" font-weight="600" fill="${BLEKK9}" font-family="${SERIF9}">Edvard</text>` + p9("M404 -16V44Q404 62 419 62T434 44V-6Q434 -26 412 -26T390 -6V56", "none", "#c3c8d0", 5) + `</g><g transform="translate(4 574) rotate(3.4)">` + r9(0, 4, 688, 56, "rgba(0,0,0,.3)") + r9(0, 0, 688, 52, "#efe5c8") + kode9("SEKS ORD", 44, 26, 9)[0] + "</g>", "En telegramblankett ligger under en lampe. Det står: Kom ikke, vent paa brev Edvard. En binders holder arket. Nederst går en papirstrimmel med morsetegn.", 640);
bok("norsk-9", { navn: "Norsk 9", under: "Seks ord", fag: ["lesing", "skriving"], trinn: 9, sett: ["norsk-10"], tegn: [],
  om: "Et telegram på seks ord når fram med et komma som ingen har sendt. Hanna blir hjemme. Alma mister stillingen. Hvem hadde skylden?\n\nTelegrammet står i en gammel roman, og klassen 9B holder rettssak om det. Elleve torsdager legges bevisene fram: en morsestrimmel, brev på nynorsk og på språket fra 1911, et fotografi, avisutklipp og uttalelser fra vennskapsklasser i Sverige og Danmark. Underveis lærer du å lese det som står mellom linjene, å bruke kilder, å drøfte og overbevise, og å skrive nynorsk som henger sammen. Til slutt må noen avgjøre saken. Det er du som har den siste stemmen.",
  forside: forside9,
  bruk: `Boka følger en skolerettssak gjennom elleve torsdager. Romanen *Seks ord*, øya Gråvær, klassen og alle menneskene i begge er funnet på. Det som står om språk, telegrafi, lover, medier og forfattere, er sant, og de eldre diktene og tekstene er ekte.

Du er meddommer. Det betyr at du leser bevisene selv, og at du ikke skal tro på aktor eller forsvarer før du har sjekket hva som står. Løsningen kommer i siste kapittel. Sporene ligger framme hele veien.

Lesing og skriving går om hverandre. Som regel leser du først en tekst, så ser du på hvordan den er laget, og så skriver du din egen. Kapittel 5 og 9 handler om nynorsk, og kapittel 7 om svensk, dansk og de andre språkene rundt oss. Boka er en av tre fram mot målene etter 10. trinn.

Oppgavene har fem grader, fra Start til Ekspert. Du skriver svarene i en egen bok eller på maskin. Hvert kapittel slutter med «Test deg selv», der oppgavene er blandet. Fasiten står bakerst. Står det «for eksempel» der, finnes det flere gode svar, og da er det begrunnelsen din som teller.`,
  ord: {
    "adapsjon": "Når innholdet i en tekst flyttes til et nytt medium, for eksempel fra bok til film.",
    "adverbial": "Setningsledd som forteller når, hvor, hvordan eller hvorfor noe skjer.",
    "aktor": "Den som fører saken mot tiltalte i en straffesak.",
    "alibi": "Bevis for at en person var et annet sted da noe skjedde.",
    "avveiing": "Den delen av en drøfting der sidene settes opp mot hverandre, og du sier hva svaret kommer an på.",
    "budskap": "Det en tekst vil at leseren skal tenke eller gjøre.",
    "drøfte": "Å undersøke et spørsmål fra flere sider før man konkluderer.",
    "essay": "Personlig sakprosa som undrer seg over et emne. Det trenger ikke ende med et svar.",
    "etos": "Tilliten til den som snakker eller skriver.",
    "fagspråk": "Språk med ord som har en nøyaktig betydning i et fag.",
    "forsvarer": "Den som hjelper tiltalte i en straffesak og taler deres sak.",
    "frampek": "Et lite hint tidlig i en tekst om noe som blir viktig senere.",
    "haiku": "Kort dikt fra Japan med 5, 7 og 5 stavelser.",
    "helsetning": "Setning som kan stå alene.",
    "indisium": "Noe som peker mot at en påstand er sann, uten å bevise det alene. Flertall: indisier.",
    "ingress": "Den korte innledningen under tittelen i en artikkel. Den sier det viktigste.",
    "ironi": "Å si noe annet enn man mener, slik at den andre skal forstå det.",
    "jamstillingsvedtaket": "Vedtaket i Stortinget i 1885 om å likestille de to norske skriftspråkene.",
    "kontrast": "To ting som er svært ulike, satt ved siden av hverandre.",
    "kronikk": "Lang artikkel i avis der en som kan noe om emnet, forklarer og drøfter det under fullt navn.",
    "kvensk": "Språket til kvenene, en nasjonal minoritet i Norge. Det er i slekt med finsk.",
    "kåseri": "Kort, personlig og lett tekst, ofte med ironi og noe alvorlig under.",
    "leddsetning": "Setning som er en del av en annen setning, og som ikke kan stå alene.",
    "leder": "Artikkel der avisa selv mener noe.",
    "limerick": "Tullevers på fem linjer med rimmønsteret aabba.",
    "logos": "Den delen av argumentasjonen som bygger på fornuft: fakta, tall og grunner.",
    "meddommer": "Vanlig borger som dømmer sammen med dommeren i en rettssak.",
    "monolog": "Tekst der bare én person snakker eller tenker.",
    "motiv": "I en tekst: det konkrete du kan se for deg. I en rettssak: grunnen til at noen kan ha gjort noe.",
    "norrønt": "Språket i Norge og på Island i vikingtida og middelalderen.",
    "opphavsrett": "Retten den som har laget noe, har til å bestemme over det.",
    "parafrase": "Å gjengi innholdet i en tekst med egne ord. Kilden må være med.",
    "parodi": "Etterlikning som overdriver for å gjøre narr.",
    "passiv": "Setning der det som blir gjort noe med, står først. Den som gjør det, kan være utelatt.",
    "pastisj": "Tekst som hermer en stil med respekt.",
    "patos": "Følelsene en tekst vekker hos mottakeren.",
    "plagiat": "Å bruke andres ord eller tanker som om de var ens egne.",
    "problemstilling": "Det åpne spørsmålet en tekst skal svare på.",
    "prosedyre": "Den siste talen til aktor eller forsvarer i en rettssak.",
    "protokoll": "Skriftlig referat av det som blir sagt og bestemt i et møte eller en rettssak.",
    "retorikk": "Kunsten å overbevise.",
    "riksmål": "Navnet på det ene norske skriftspråket før 1929. Etterpå heter det bokmål.",
    "sakprosa": "Tekster som handler om virkeligheten, for eksempel artikler, brev og anmeldelser.",
    "samsvar": "At ord må ha former som passer sammen, for eksempel i kjønn og tall.",
    "sceneanvisning": "Det som står i en dramatekst om hva personene gjør, og hvordan scenen ser ut.",
    "sjanger": "Teksttype med trekk som leseren kjenner igjen, for eksempel novelle eller nyhet.",
    "storyboard": "Tegnet plan for en film, rute for rute.",
    "symbol": "En ting i en tekst som også betyr noe mer enn seg selv.",
    "synsvinkel": "Hvem vi ser handlingen gjennom.",
    "taushetsplikt": "Plikten til ikke å fortelle videre det man får vite i jobben sin.",
    "tema": "Det en tekst egentlig handler om.",
    "tiltale": "Dokumentet som sier hva en person er anklaget for.",
    "undertekst": "Det en tekst eller en person mener uten å si det."
  } }, () => [kapittel1]);
BOKER["norsk-9"].v = v9;
}
