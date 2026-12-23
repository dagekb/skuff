/* Norsk 8: «Nattlinja». Fire elever på 8. trinn får fylle ti tomme reklamerammer på en nattbuss som kanskje skal legges ned.
   Byen Tverrsund, bussen, avisa og alle folkene er funnet på. Det som står om språk, lover, forfattere, søvn, vektere, nattehimmel og medier, er fakta.
   Tid: høsten 2027. Fredag 27. august (rapporten Emine får se), 3. september (kap. 1), 17.–24. september (2), 1. oktober (3), 15. oktober (4), 29. oktober (5; klokka stilles natt til søndag 31.),
   5. november (6), 12. november (7), 19.–26. november (8), 3. desember (9), 10.–17. desember (10; fylkestinget stemmer tirsdag 14.).
   N8 går natt til lørdag og natt til søndag, tre runder: 22.40, 23.50 og 01.00 (slutt 01.55). Runden er 32 km. 104 netter i året.
   Stopp (km): Kaia 0, Sykehuset 1, Torget 3, Industriveien 5, Kvernbrua 8, Idrettshallen 10, Steinåsen 13, Skolen 15, Kirkebakken 18, Vendeplassen 21, så 11 km rett tilbake til Kaia.
   Første runde i tallsaken: på 5 4 6 2 2 4 1 1 1 0 = 26, av 0 1 4 4 4 5 1 3 2 1 = 25, om bord etter stoppet 5 8 10 8 6 5 5 3 2 1. Det gir 128 passasjerkilometer : 32 km = 4,0 i belegg.
   26 påstigninger per runde, 78 per natt etter dørtelleren. Borghild har alltid én mindre (77): hun teller ikke seg selv.
   Folkene: Emine Yılmaz, Jakob Nes, Live Sætre (nynorsk hovedmål, flyttet fra Fyresdal i juni), Dawit Tesfay, norsklærer Halvard, sjåfør Oddgeir Hjelle (62, fra Stryn, skriver vaktrapportene på nynorsk),
   Borghild Strand (78, sete 3), bakeren Tor-Arne, Aksel (døv), politikerne Hauge og Lien.
   Gåten: hvorfor kjører Borghild i ring? Hun teller dem som går på, og dem som går av. Sønnen Terje døde i november 1992 da han gikk hjem om natta; da fantes det ingen nattbuss. Hun samlet 2 113 underskrifter, og linja startet fredag 4. november 1994.
   Spor: nikker når folk går på og av (1), notisbok, gul blyant og utsikt til dørene (3), 77 og 78 (7, 8), to kolonner (8). Løsningen skal ikke røpes før kapittel 10, verken i tekst, figur, fasit, ordliste eller baksidetekst.
   Tegnesakene her deles med norsk-8b.js … gjennom BOKER["norsk-8"].v. Tekst på nynorsk går gjennom nn(), så formene kan kontrolleres mot ordboka. */
{
const NATT = "#16233b", AMB = "#ffb52e", GUL8 = "#ffd166", ROD8 = "#c23f1c", BLA8 = "#2f6690", GRO8 = "#2f7a4c", LIL8 = "#7a4b9a", ORA8 = "#b8620f", GRA8 = "#6b6f76", PAP8 = "#fbf8ef", BLK8 = "#25211c";
const nn = s => { if (globalThis.NNTEKST) globalThis.NNTEKST.push(s); return s; };
const p8 = (d, f = "none", s = "", w = 2, x = "") => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ""} ${x}/>`;
const r8 = (x, y, b, h, f, r = 0, x2 = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" ${x2}/>`;
const c8 = (x, y, r, f, x2 = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}" ${x2}/>`;
const lesbar8 = f => [ROD8, BLA8, GRO8, LIL8, ORA8, GRA8].includes(f) ? `color-mix(in srgb,${f} 74%,var(--ink))` : f;
const t8 = (x, y, t, { s = 18, a = "middle", f = "var(--ink)", v = 600, font = "", kurs = false } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${lesbar8(f)}"${font ? ` font-family="${font}"` : ""}${kurs ? ` font-style="italic"` : ""}>${escT(String(t))}</text>`;
const ark8 = (b, h, inni, alt, maks) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks || b}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`;
const MONO8 = `'Liberation Mono','Courier New',Courier,monospace`;
/* ---------- Runden ---------- */
const STOPP = ["Kaia", "Sykehuset", "Torget", "Industriveien", "Kvernbrua", "Idrettshallen", "Steinåsen", "Skolen", "Kirkebakken", "Vendeplassen"];
const KM8 = [0, 1, 3, 5, 8, 10, 13, 15, 18, 21], R1 = ["22.40", "22.42", "22.46", "22.50", "22.55", "22.58", "23.03", "23.07", "23.12", "23.17"], R2 = ["23.50", "23.52", "23.56", "00.00", "00.05", "00.08", "00.13", "00.17", "00.22", "00.27"], R3 = ["01.00", "01.02", "01.06", "01.10", "01.15", "01.18", "01.23", "01.27", "01.32", "01.37"];
// Skiltet foran i bussen: neste stopp, og hvor langt man er kommet på runden (1–10). Åpner hvert kapittel.
const skilt8 = nr => { const n = STOPP[nr - 1].toUpperCase(), s = Math.min(70, 470 / (n.length * .6)); return ark8(640, 186, r8(4, 4, 632, 120, "#14161a", 10, `stroke="#3a3e46" stroke-width="4"`) + t8(26, 40, "N8", { s: 30, a: "start", f: AMB, v: 700, font: MONO8 }) + t8(614, 40, R1[nr - 1], { s: 30, a: "end", f: AMB, v: 700, font: MONO8 }) + t8(320, 102, n, { s: rd(s), f: AMB, v: 700, font: MONO8 }) + p8("M42 158H598", "none", "var(--ink)", 3) + STOPP.map((_, i) => c8(42 + i * 61.8, 158, i === nr - 1 ? 12 : 7, i < nr ? ROD8 : "var(--kort)", `stroke="var(--ink)" stroke-width="2.6"`)).join(""), `Skiltet i bussen viser N8, ${STOPP[nr - 1]}, klokka ${R1[nr - 1]}. Under er en linje med ti stopp. Bussen er ved stopp nummer ${nr}.`, 560); };
// Hele linja som en liggende løkke: ti stopp på rad og elleve kilometer tilbake uten stopp
const kart8 = () => { const X = [40, 40, 40, 40, 40, 40, 40, 40, 40, 40], y = i => 46 + i * 46; return ark8(420, 530, p8(`M60 46V460M60 460C60 520 330 520 330 460V70C330 14 60 -14 60 46`, "none", BLA8, 7) + p8("M320 262L330 240L340 262", "none", BLA8, 5) + STOPP.map((n, i) => c8(60, y(i), 11, "var(--kort)", `stroke="${BLA8}" stroke-width="5"`) + r8(82, y(i) - 15, n.length * 11.4 + 8, 28, "var(--kort)") + t8(86, y(i) + 6, n, { s: 19, a: "start" }) + t8(272, y(i) + 6, KM8[i] + " km", { s: 17, a: "end", f: GRA8 })).join("") + t8(376, 246, "11 km", { s: 18 }) + t8(376, 268, "uten", { s: 17, f: GRA8 }) + t8(376, 288, "stopp", { s: 17, f: GRA8 }), "Linjekart for N8. Ti stopp fra Kaia, 0 km, til Vendeplassen, 21 km. Derfra går bussen 11 kilometer uten stopp tilbake til Kaia.", 380); };
/* ---------- Papir og rammer ---------- */
const boks8 = (inni, { b = 520, bg = PAP8, kant = "#cfc8b8", ekstra = "", alt = "" } = {}) => `<div${alt ? ` role="img" aria-label="${escT(alt)}"` : ""} style="max-width:${b}px;margin:0 auto;background:${bg};color:${BLK8};border:1px solid ${kant};padding:13px 17px 14px;text-align:left;line-height:1.42;${ekstra}">${inni}</div>`;
// Vaktrapporten til Oddgeir: [[klokkeslett, merknad], …]. Alltid på nynorsk.
const rapport = (dato, rader, slutt = "") => { nn([dato, ...rader.map(r => r[1]), slutt].join(" \n ")); return boks8(`<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;border-bottom:2px solid ${BLK8};padding-bottom:5px;font-family:'Schibsted Bok',system-ui,sans-serif"><b style="font-size:1.02em">VAKTRAPPORT</b><span style="font-size:.8em">Linje N8 · Førar: O. Hjelle</span></div><p style="margin:5px 0 7px;font-size:.88em;font-family:'Schibsted Bok',system-ui,sans-serif"><b>${T(dato)}</b></p>${rader.map(([k, m]) => `<div style="display:flex;gap:12px;border-top:1px solid #d9d2c0;padding:.34em 0"><b style="flex:none;width:3em;font-variant-numeric:tabular-nums">${k}</b><span>${T(m)}</span></div>`).join("")}${slutt ? `<div style="border-top:1px solid #d9d2c0;padding:.45em 0 0"><i>${T(slutt)}</i></div>` : ""}`, { b: 540, ekstra: "box-shadow:2px 3px 0 rgba(60,45,20,.13);" }); };
// En reklameramme i bussen. Uten innhold er den tom
const ramme8 = (nr, inni = "", { b = 460, bg = PAP8 } = {}) => `<div style="max-width:${b}px;margin:0 auto"><div style="border:12px solid #8b9099;border-radius:7px;background:${bg};color:${BLK8};padding:16px 20px;text-align:left;line-height:1.45;box-shadow:inset 0 0 0 2px #6d727a;min-height:${inni ? 0 : 120}px">${inni}</div><p style="margin:5px 0 0;text-align:center;font:600 .84em 'Schibsted Bok',system-ui,sans-serif;color:var(--svak)">Ramme ${nr}</p></div>`;
// Tekst med nummererte merknader: skriv [1] i teksten. Ved siden av hverandre på bred skjerm og papir, under hverandre på mobil
const ring8 = n => `<span style="display:inline-block;min-width:1.35em;height:1.35em;line-height:1.35em;border-radius:1em;background:${ROD8};color:#fff;font:700 .72em/1.35em 'Schibsted Bok',system-ui,sans-serif;text-align:center;text-indent:0;vertical-align:.18em;margin:0 .1em">${n}</span>`;
const merk8 = (tekst, noter, { tittel = "", bg = PAP8 } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:14px 20px;max-width:680px;margin:0 auto;text-align:left;align-items:flex-start"><div style="flex:1.7 1 290px;background:${bg};color:${BLK8};border:1px solid #cfc8b8;padding:12px 16px 6px;line-height:1.55">${tittel ? `<b style="display:block;font-size:1.12em;margin-bottom:.35em">${escT(tittel)}</b>` : ""}${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .7em">${T(a).replace(/\[(\d)\]/g, (_, n) => ring8(n))}</p>`).join("")}</div><div style="flex:1 1 200px;font-size:.88em;line-height:1.4">${noter.map((n, i) => `<p style="margin:0 0 .6em;padding-left:2em;text-indent:-2em">${ring8(i + 1)}&nbsp; ${T(n)}</p>`).join("")}</div></div>`;
/* ---------- Setningen delt i ledd: [[ord, navn på leddet, farge], …] ---------- */
const LF8 = { S: ["subjekt", BLA8], V: ["verbal", ROD8], O: ["objekt", GRO8], DO: ["direkte objekt", GRO8], IO: ["indirekte objekt", LIL8], P: ["predikativ", ORA8], A: ["adverbial", GRA8] };
const setn8 = (biter, s = 18) => `<div style="display:flex;flex-wrap:wrap;gap:8px 6px;justify-content:center;font-size:${s}px;line-height:1.25">${biter.map(([o, k, f]) => { const [n, fa] = LF8[k] || [k, f || ""]; return n && fa ? `<span style="display:inline-flex;flex-direction:column;align-items:center"><span style="background:color-mix(in srgb,${fa} 15%,var(--kort));border:2px solid ${fa};border-radius:5px;padding:4px 9px;color:var(--ink)">${escT(o)}</span><small style="font-size:13px;font-weight:600;color:var(--ink);margin-top:3px">${escT(n)}</small></span>` : `<span style="padding:6px 1px">${escT(o)}</span>`; }).join("")}</div>`;
// Skilt og lapper i bussen: [[tekst, bakgrunn, skriftfarge], …]
const lapper8 = l => `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${l.map(([t, b = "#fff", f = BLK8]) => `<div style="background:${b};color:${f};border:2px solid ${BLK8};border-radius:5px;padding:9px 15px;font:700 17px/1.25 'Schibsted Bok',system-ui,sans-serif;text-align:center;max-width:230px">${escT(t).replace(/\n/g, "<br>")}</div>`).join("")}</div>`;
/* ---------- Bussen om natta (origo oppe til venstre, 560 x 190) ---------- */
const hode8 = (x, y, s = 1, f = "#22304c") => `<g transform="translate(${x} ${y}) scale(${s})">${c8(0, 0, 11, f)}${p8("M-19 40C-19 20 -10 13 0 13S19 20 19 40Z", f)}</g>`;
const buss8 = (folk = [0, 2, 3, 6]) => r8(0, 0, 560, 158, "#c23f1c", 20) + r8(0, 96, 560, 14, "#8f2c12") + Array.from({ length: 7 }, (_, i) => r8(20 + i * 62, 24, 54, 60, GUL8, 5)).join("") + folk.map(i => `<svg x="${20 + i * 62}" y="24" width="54" height="60" viewBox="0 0 54 60">${hode8(27, 27, 1)}</svg>`).join("") + r8(456, 24, 40, 116, "#f6e2a2", 4, `stroke="#8f2c12" stroke-width="3"`) + p8("M476 24V140", "none", "#8f2c12", 3) + p8("M508 24H536Q552 24 553 44L556 84H508Z", "#cfe3ee") + r8(180, 4, 130, 17, "#14161a", 3) + t8(245, 17, "N8 KAIA", { s: 14, f: AMB, font: MONO8 }) + c8(118, 158, 29, "#101319") + c8(118, 158, 12, "#8b9099") + c8(420, 158, 29, "#101319") + c8(420, 158, 12, "#8b9099") + r8(546, 118, 14, 14, "#fff3c4", 3);
const forside8 = () => ark8(700, 700, r8(0, 0, 700, 700, NATT) + [[80, 90], [150, 180], [240, 70], [330, 150], [430, 60], [520, 170], [610, 90], [640, 230], [60, 260], [380, 250]].map(([x, y], i) => c8(x, y, i % 3 ? 2 : 3, "#cfd8ea")).join("") + [[0, 330, 90, 250], [84, 290, 74, 290], [150, 360, 110, 220], [252, 310, 66, 270], [312, 372, 130, 210], [436, 330, 84, 250], [512, 280, 70, 300], [576, 350, 124, 230]].map(([x, y, b, h], i) => r8(x, y, b, h, i % 2 ? "#1f3050" : "#1b2a47") + (i % 3 ? r8(x + 18, y + 34, 13, 17, i % 2 ? GUL8 : "#2f4269") + r8(x + 40, y + 80, 13, 17, i === 4 ? GUL8 : "#2f4269") : "")).join("") + r8(0, 580, 700, 120, "#0e1626") + p8("M0 684H700", "none", "#e8edf6", 5, `stroke-dasharray="46 34"`) + p8("M628 588L700 560V640L628 612Z", GUL8, "", 0, `opacity=".28"`) + `<g transform="translate(66 462)">${buss8([0, 2, 5, 6])}</g>` + r8(60, 652, 580, 10, "rgba(0,0,0,.35)", 5), "En rød nattbuss med lys i vinduene kjører gjennom en mørk by. Fire hoder synes i vinduene. På skiltet står det N8 Kaia.", 640);
/* ---------- Side fra avisa ---------- */
const avis8 = (dato, tittel, ingress, spalter, { b = 560, bilde = "" } = {}) => boks8(`<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-bottom:3px double ${BLK8};padding-bottom:4px"><b style="font-size:1.35em">Tverrsund Blad</b><span style="font-size:.78em">${escT(dato)}</span></div><b style="display:block;font-size:1.65em;line-height:1.12;margin:.4em 0 .25em">${T(tittel)}</b><p style="margin:0 0 .7em;font-weight:600">${T(ingress)}</p>${bilde}<div style="columns:2 210px;column-gap:20px">${spalter.trim().split(/\n\s*\n/).map(a => a.startsWith("### ") ? `<b style="display:block;margin:.2em 0 .1em">${T(a.slice(4))}</b>` : `<p style="margin:0 0 .6em">${T(a)}</p>`).join("")}</div>`, { b, bg: "#fffdf7", ekstra: "font-size:.94em;box-shadow:3px 4px 0 rgba(60,45,20,.13);" });

const VEKTER = `I de gamle byene var det noen som hadde natta som arbeidsplass. De het vektere, og de var ansatt av byen. Ordningen er bestemt så tidlig som i byloven til Magnus Lagabøte fra 1270-årene.

Vekterne gikk faste runder i gatene. De skulle passe på at det var ro og orden, og slå alarm hvis det brant. Noen satt i kirketårnet hele natta og speidet etter røyk. Til utrustningen, altså det de hadde med seg, hørte en håndlykt og en morgenstjerne: en stokk så høy som en mann, med en kule full av pigger i enden.

De ropte også ut hva klokka var, og hvor vinden kom fra. Det høres unyttig ut å bli vekket for å få vite at klokka er tre. Men få hadde egen klokke, og vinden kunne avgjøre både om skipene kom seg av sted, og hvor en brann ville spre seg.

Yrket hadde lav status, og lønna var dårlig. I andre halvdel av 1800-tallet tok politiet over oppgavene. I Christiania ble de siste seksti vekterne avviklet i 1858. Etter det måtte folk finne ut selv hva klokka var.`;
const SOVN = `Trøtthet er ikke bare noe som kommer av at du har vært våken lenge. Kroppen har også en egen døgnrytme, en slags klokke som bestemmer når på døgnet du blir trøtt, og når du blir våken. Derfor kan du være søvnig klokka to om natta og nokså våken klokka åtte, selv om du ikke har sovet et minutt i mellomtida.

I tenårene blir denne klokka stilt om. Mange blir trøtte senere på kvelden enn både yngre søsken og foreldre. Skolen begynner likevel like tidlig. Mellom de to klokkene, den i kroppen og den på veggen, forsvinner det søvn.

Ung.no oppgir at de fleste mellom fjorten og sytten år trenger åtte til ti timer. Sover du seks timer på hverdagene, mangler det ti timer eller mer på fredag. Mange prøver å ta dem igjen i helga og sover til langt på dag. Da flytter klokka i kroppen seg enda lenger bak. Forskerne kaller det sosialt jetlag: Kroppen lever i én tidssone på lørdag og en annen på mandag.

Dagslys om morgenen, mindre lys fra skjermer sent på kvelden og omtrent samme leggetid hele uka hjelper mange. Noen forskere vil også flytte på den andre klokka. I forsøk i Oslo og Bergen fikk elever begynne senere på dagen, og de sov lenger på skoledagene. Søvn er altså ikke bare et spørsmål om viljen til den enkelte, men også om hvordan dagen er lagt opp.`;

const v8 = { NATT, AMB, GUL8, ROD8, BLA8, GRO8, LIL8, ORA8, GRA8, PAP8, BLK8, MONO8, nn, p8, r8, c8, t8, ark8, STOPP, KM8, R1, R2, R3, skilt8, kart8, boks8, rapport, ramme8, ring8, merk8, LF8, setn8, lapper8, hode8, buss8, avis8 };

const kapittel1 = { navn: "Tom ramme", f: skilt8(1), laer: ["å velge lesemåte etter hva du skal bruke teksten til", "å finne hovedpoenget og nøkkelordene i et avsnitt", "å skrive et sammendrag uten å ta med for mye", "å finne ut hva et ukjent ord betyr, uten å slå det opp", "å skrive sammensatte ord og faste uttrykk riktig"],
  inn: [`Nattbussen N8 i Tverrsund har ti reklamerammer, fem på hver side, skrudd fast over vinduene. Siden juni har de vært tomme. Ingen firmaer vil betale for plass på en buss som kanskje snart ikke finnes: I desember 2027 skal fylkestinget stemme over om nattlinja skal legges ned.

Den siste fredagen i august hang det likevel noe i en av dem. Det var ikke reklame. Det var en side av en vaktrapport, og sjåføren hadde hengt den opp selv.`,
    { f: rapport("Natt til laurdag 28. august 2027", [["22.40", "Avgang Kaia. Fem om bord. Varmt."], ["22.46", "Torget. Ein kar spør om bussen går til flyplassen. Tverrsund har ikkje flyplass."], ["23.17", "Vendeplassen. Seks minutt pause. Kaffien er frå i går."], ["00.08", "Idrettshallen. Heile handballaget går på. Alle har badehette. Eg spør ikkje."], ["01.06", "Torget. Ei brud går på."], ["01.27", "Skulen. Brura går av. Sløret vert med vidare."], ["01.55", "Kaia. Vakta er slutt. Eitt brudeslør på hittegods."]], "Sjefen les ikkje desse. Så no heng denne her."), t: "Det første som hang i ramma. Oddgeir Hjelle skriver nynorsk." },
    `Mora til Emine Yılmaz er sykepleier og tar N8 hjem når kveldsvakta er slutt. Hun tok bilde av rapporten. Emine viste bildet til norsklæreren i 8B, som heter Halvard og leser det meste én gang. Denne leste han to ganger. Så skrev han til busselskapet og spurte om klassen kunne få fylle de andre rammene.

Svaret var på én linje: «Dere kan få dem til jul. Det er uansett ingen andre som vil ha dem.»

Fire stykker tok jobben.`,
    { f: kart8(), side: true, t: "N8 kjører hele byen rundt på 55 minutter." },
    `Fredag 3. september kjørte de første runde sammen med Halvard, 32 kilometer på 55 minutter, for å se hvordan det er å lese på en buss om natta. Svaret er: dårlig. Lyset er svakt, bussen rister, og folk er trøtte. Oddgeir, som har kjørt linja i nitten år, hadde bare ett krav til tekstene:

> Det er fire minutt mellom stoppa. Held det ikkje til neste stopp, heng eg det ikkje opp.

Den regelen ble stående. **Holder den til neste stopp?** er et godt spørsmål å stille til alt du skriver. Leseren er trøtt og kan gå av når som helst.`,
    { tab: [["Redaksjonen", "Gjør", "Bør vites"], ["Emine", "setter i gang", "Skriver lange setninger. Har alltid et forslag til."], ["Jakob", "teller", "Keeper. Tror ikke på et tall før han har regnet det ut selv."], ["Live", "retter", "Flyttet hit fra Fyresdal i juni. Sier lite om det."], ["Dawit", "tegner", "Snakker tigrinja hjemme. Leser skilt for moro skyld."]] },
    `De la merke til én ting til på den første turen. En eldre dame i det tredje setet nikket til dem da de gikk på. Det gjør folk. Hun nikket også da de gikk av.`],
  del: [
    { navn: "Hva skal du bruke teksten til?", ferd: ["l8-strategier"], km: "KM14201", inn: [
      `Under den tomme ramma ved døra henger rutetabellen. Jakob ville vite når tredje runde er på Kvernbrua. Han fant det på tre sekunder. Hadde noen spurt hva resten av tabellen sier, ville han ikke hatt noe å svare. Det er ikke slurv. Det er riktig måte å lese en rutetabell på.`,
      { tab: [["Stopp", "Runde 1", "Runde 2", "Runde 3"], ...STOPP.map((s, i) => [s, R1[i], R2[i], R3[i]])], t: "Rutetabellen for N8. Du leser den ikke fra øverst til nederst." },
      `Gode lesere leser ikke alt likt. De spør først hva de skal bruke teksten til, og så velger de måten å lese på. Du trenger tre lesemåter:`,
      { tab: [["Lesemåte", "Slik gjør du", "Når"], ["skumlese", "Se på tittel, bilder, mellomtitler og første setning i hvert avsnitt.", "Du vil vite hva teksten handler om, og om den er noe for deg."], ["letelese", "Let etter ett ord eller ett tall. Hopp over resten.", "Du trenger én opplysning."], ["nærlese", "Les sakte. Stopp, spør og sjekk at du forstår.", "Du skal forstå, huske eller vurdere det som står."]] },
      `Ofte bruker du alle tre på samme tekst. Du skumleser en artikkel for å se om den kan brukes. Du leteleser etter det ene avsnittet som handler om det du lurer på. Så nærleser du akkurat det avsnittet.

### Hva hodet gjør når du nærleser

Å lese sakte er ikke det samme som å nærlese. Man kan lese svært sakte og tenke på noe helt annet. Den som nærleser, arbeider med teksten, og arbeidet består av fire ting:

- **Bruke det du kan.** Hva vet jeg om dette fra før?
- **Stille spørsmål.** Hva betyr det, og hvorfor var det slik?
- **Se det for deg.** Hvordan så det ut?
- **Oppsummere.** Hva sa egentlig dette avsnittet?

Her har Emine nærlest starten på en tekst om vektere, som redaksjonen vurderte til en av rammene. Hun skrev merknadene i margen.`,
      { f: merk8(`I de gamle byene var det noen som hadde natta som arbeidsplass. [1] De het vektere, og de var ansatt av byen.

De ropte også ut hva klokka var, og hvor vinden kom fra. [2] Det høres unyttig ut å bli vekket for å få vite at klokka er tre. Men få hadde egen klokke, og vinden kunne avgjøre både om skipene kom seg av sted, og hvor en brann ville spre seg. [3]`, ["**Det jeg kan:** Sånn som Oddgeir. Og mamma.", "**Spørsmål:** Hvorfor vinden? Hvem trenger å vite det midt på natta?", "**Oppsummering:** De ropte ut det folk måtte vite: klokka og vinden. De var værmelding og alarm."], { tittel: "Nattas ansatte" }), t: "Spørsmålet i merknad 2 får svar i setningen etter. Slik er det ofte: Den som har spurt, legger merke til svaret." },
      `Hvorfor virker det å oppsummere? Fordi du ikke kan gjenfortelle noe med egne ord uten å ha forstått det. Klarer du det ikke, har du funnet nøyaktig det stedet du må lese om igjen.`,
      { feil: "Jeg skjønte ikke teksten, så jeg leste hele en gang til. Like fort.", rett: "Jeg fant stedet der jeg falt av. Det var i tredje avsnitt, ved ordet «utrustning». Jeg leste den setningen sakte og så at forklaringen kom rett etterpå.\n\nHele teksten i samme tempo gir samme resultat." },
      { eks: "Du har fire oppdrag og ett kvarter. Hvilken lesemåte passer til hvert av dem?", los: ["*Finn ut hvilket år de siste vekterne i Christiania sluttet.* Letelese. Du ser etter et årstall og ordet «Christiania».", "*Finn ut om en artikkel på seks sider har noe om gatelys.* Skumlese. Se på mellomtitler, bilder og første setning i avsnittene. Finner du noe, kan du letelese etter «lys».", "*Forklar for en venn hvorfor vekterne ropte ut vindretningen.* Nærlese. Du kan ikke forklare noe du ikke har forstått.", "*Avgjør om et leserinnlegg har gode argumenter.* Nærlese, og gjerne to ganger: først for å forstå hva forfatteren mener, så for å vurdere grunnene."] },
      { regel: "Spør før du leser: **Hva skal jeg bruke dette til?**\n- Oversikt: skumles.\n- Én opplysning: letelese.\n- Forstå eller vurdere: nærles.\n\nFaller du av, så finn stedet der det skjedde, og les det på en annen måte.", navn: "Husk" },
      { tenk: "Skal du lese til en prøve, er det lurt å begynne med mellomtitlene og spørsmålene bak i kapitlet. Hvorfor det, når du likevel skal lese alt?", svar: "Da vet du hva teksten handler om, og hva du skal se etter. Du har noen knagger å henge det nye på, og du kan lese sakte der det trengs og raskere der du kan stoffet." }
    ], oppg: [
      { grad: 1, sp: "Bruk rutetabellen.\na) Når er tredje runde på Kvernbrua?\nb) Hvor er bussen i andre runde når det blir midnatt?", svar: "a) 01.15. b) På Industriveien (00.00)." },
      { grad: 2, sp: "Hvilken lesemåte passer best?\na) Du vil vite når svømmehallen åpner på lørdag.\nb) Du står i biblioteket med sju romaner og skal velge én.\nc) Du skal montere en hylle og har én sjanse til å bore riktig hull.", svar: "a) Letelese. b) Skumlese: baksiden, tittelen og første side. c) Nærlese." },
      { grad: 3, sp: "Les «Nattas ansatte» i delkapitlet «Ord du ikke kan» lenger bak i kapitlet. Skriv én merknad av hver type til teksten: det du kan, et spørsmål, noe du ser for deg, og en oppsummering av ett avsnitt.", svar: "For eksempel: Det jeg kan: Tårnvekteren minner om en røykvarsler. Spørsmål: Hvem betalte lønna? Noe jeg ser: en mann med håndlykt og en lang stokk i en mørk gate. Oppsummering av siste avsnitt: Politiet tok over, og vekterne forsvant." },
      { grad: 4, sp: "Jakob sier: «Jeg nærleser alt, for sikkerhets skyld.» Forklar hvorfor det er en dårlig plan, og gi to eksempler på tekster der det bare er bortkastet tid.", svar: "Nærlesing tar tid og krefter, og du trenger dem der teksten er vanskelig eller viktig. Skal du bare ha én opplysning, er resten unødvendig. Eksempler: rutetabell, telefonliste, meny, treffliste fra et nettsøk." },
      { grad: 5, sp: "Velg en tekst på minst to sider i en lærebok du bruker nå. Les den slik: skumles i ett minutt, skriv tre spørsmål du tror teksten svarer på, og nærles for å finne svarene. Skriv til slutt fire–fem setninger om hvilke av spørsmålene som var gode, og hvorfor.", svar: "Et godt spørsmål kan ikke besvares med ett ord, og det treffer noe viktig i teksten. Fikk du ikke svar, kan spørsmålet likevel ha vært godt: Da vet du hva teksten ikke sier. Vurder om du leste mer våkent fordi du lette etter noe." }
    ], antall: 1 },
    { navn: "Det viktigste, kort", ferd: ["l8-nokkelord"], km: "KM14201 KM14194", inn: [
      `Emine foreslo en tekst om søvn. Den som sitter på en buss klokka ett om natta, burde være interessert. Hun fant fram fakta og skrev fire avsnitt. Les teksten først slik den er, og legg merke til hva hvert avsnitt handler om.`,
      { les: "Klokka i deg", av: "Emine Yılmaz", tekst: SOVN },
      `Teksten holder ikke til neste stopp. Den tar over to minutter for en våken leser, og passasjerene er ikke våkne. Skal den i ramma, må den bli kort uten at det viktigste forsvinner. Da må man vite hva det viktigste er.

### Ett avsnitt, ett poeng

Et godt avsnitt har ett **hovedpoeng**. Ofte er det sagt rett ut i én setning. Den heter **temasetningen**, og resten av avsnittet forklarer den, begrunner den eller gir eksempler.

Temasetningen står gjerne først. I det første avsnittet til Emine står den nesten først: «Kroppen har også en egen døgnrytme …» I det siste avsnittet står den helt til slutt: «Søvn er altså ikke bare et spørsmål om viljen til den enkelte, men også om hvordan dagen er lagt opp.» Avsnittet bygger seg opp til poenget. Ordet *altså* er et tegn på det. *Derfor*, *dermed* og *kort sagt* gjør samme jobb.`,
      { f: F.svg(640, 236, [["Poenget først", 20, 0], ["Poenget sist", 340, 4]].map(([n, x, p]) => t8(x + 140, 24, n, { s: 20 }) + [0, 1, 2, 3, 4].map(i => r8(x, 42 + i * 37, [280, 262, 274, 240, 268][i], 27, i === p ? ROD8 : "color-mix(in srgb,var(--ink) 14%,var(--kort))", 4) + (i === p ? t8(x + 134, 61 + i * 37, "temasetning", { s: 18, f: "#fff" }) : t8(x + 120, 61 + i * 37, ["", "forklaring", "eksempel", "eksempel", "grunn"][i] || "eksempel", { s: 17, v: 500 }))).join("")).join(""), { alt: "To avsnitt tegnet som fem linjer. I det ene er temasetningen øverst, i det andre er den nederst.", maks: 600 }), t: "Temasetningen kan stå først eller sist. Noen ganger må du lage den selv, fordi forfatteren aldri sier den rett ut." },
      `### Nøkkelord

**Nøkkelord** er de få ordene du trenger for å bygge innholdet opp igjen. De er nesten alltid substantiver og verb. Prøven er enkel: Dekk til teksten og fortell den med bare nøkkelordene foran deg. Går det ikke, har du valgt feil ord. Går det helt fint med to av dem, var de andre pynt.`,
      { tab: [["Avsnitt", "Nøkkelord"], ["1", "trøtthet, døgnrytme"], ["2", "tenårene, senere, skolen like tidlig"], ["3", "åtte til ti timer, ta igjen, sosialt jetlag"], ["4", "dagslys, samme leggetid, senere skolestart"]] },
      `### Sammendrag

Et **sammendrag** gjengir det viktigste i en tekst med færre ord. Det skal være kort, ha med hovedpoengene, være skrevet med dine egne ord og ikke legge til noe som ikke står der. Meningene dine hører heller ikke hjemme i det. Her er to forsøk på samme tekst:`,
      { f: merk8(`I tenårene er det mange som er trøtte. Noen forsker på det i Bergen. [1] Man bør sove åtte til ti timer, og det synes jeg er helt urealistisk når man har trening. [2] Ung.no oppgir at de fleste mellom fjorten og sytten år trenger åtte til ti timer. [3]`, ["En detalj. At forskningen skjer i Bergen, er ikke poenget.", "En mening. Den kan være god, men den står ikke i teksten.", "Avskrift. Og det samme er sagt to ganger."], { tittel: "Første forsøk" }), t: "Det verste er ikke det som er feil, men det som mangler: Vi får aldri vite hvorfor tenåringer er trøtte." },
      { f: merk8(`Kroppen har sin egen døgnrytme, og i tenårene flyttes den slik at mange blir trøtte senere. [1] Siden skolen begynner like tidlig, får de for lite søvn. Tar de den igjen i helga, blir forskyvningen større. [2] Dagslys, mørkere kvelder og faste vaner hjelper, og senere skolestart har gitt mer søvn i norske forsøk. [3]`, ["Hovedpoenget kommer først, og det er forklart, ikke bare nevnt.", "Bindeordene *siden* og *tar de … blir* viser hva som er årsak og følge.", "Tre tiltak på én linje. Tallene er ute, for vi klarer oss uten."], { tittel: "Andre forsøk" }) },
      `Det andre forsøket er på 52 ord. Teksten til Emine har over 200. Likevel mangler det ikke noe du trenger for å forstå saken. Det gjorde inntrykk på Oddgeir. «Femti ord», sa han. «Det rekk dei på raudt lys.»`,
      { regel: "Slik lager du et sammendrag:\n1. Les hele teksten.\n2. Finn hovedpoenget i hvert avsnitt, og skriv to–tre nøkkelord til hvert.\n3. Legg bort teksten, og skriv ut fra nøkkelordene.\n4. Sjekk mot teksten: Er noe viktig glemt? Har du lagt til noe?", navn: "Fire steg" },
      { feil: "Hovedpoenget er at kroppen lever i én tidssone på lørdag og en annen på mandag.", rett: "Hovedpoenget er at døgnrytmen flytter seg i tenårene, og at det gir søvnmangel. Tidssonene er et bilde som skal gjøre det lettere å forstå.\n\nDet morsomste i teksten er lettest å huske, men det er ofte et eksempel." },
      { tenk: "Trinn 3 sier at du skal legge bort teksten før du skriver. Hva er vitsen med det?", svar: "Har du teksten foran deg, er det lett å skrive av den. Uten teksten må du bruke dine egne ord, og da merker du om du har forstått den. Det du ikke husker, var kanskje heller ikke så viktig, og det kan du sjekke etterpå." }
    ], oppg: [
      { grad: 1, sp: "Finn temasetningen i avsnittet:\n«Emine sovner på bussen omtrent hver gang. Jakob sovner aldri. Live sover med åpne øyne, påstår Dawit. Folk reagerer helt ulikt på å kjøre buss om natta.»", svar: "Den siste setningen: «Folk reagerer helt ulikt på å kjøre buss om natta.» De tre andre er eksempler på den." },
      { grad: 2, sp: "Skriv tre nøkkelord til dette avsnittet:\n«Nattbusser er dyre i drift. Sjåføren skal ha tillegg for å arbeide om natta, og det er færre passasjerer å dele utgiftene på. Derfor koster hver reise mer om natta enn om dagen.»", svar: "For eksempel: dyrt, nattillegg, få passasjerer. Med de tre ordene kan du fortelle hva avsnittet sier." },
      { grad: 3, sp: "Les «Klokka i deg» en gang til. Skriv én setning med hovedpoenget i tredje avsnitt. Bruk egne ord, og ta ikke med noen tall.", svar: "For eksempel: Den som sover for lite på hverdagene og tar det igjen i helga, forskyver døgnrytmen sin enda mer." },
      { grad: 4, sp: "En elev skriver dette sammendraget av «Klokka i deg»: «Skolen burde begynne klokka ti. Forskerne har bevist at alle ungdommer sover for lite på grunn av skolen.» Finn tre feil, og forklar hva som er galt med hver av dem.", svar: "1) «Skolen burde begynne klokka ti» er en mening, og klokkeslettet står ikke i teksten. 2) «Bevist» og «alle» er sterkere enn det teksten sier: Den skriver «mange». 3) Skolen er bare en del av grunnen. Sammendraget nevner ikke døgnrytmen, som er hovedpoenget." },
      { grad: 5, sp: "Oddgeir vil ha teksten om søvn på høyst 25 ord. Skriv den så kort uten at hovedpoenget blir borte. Skriv så to–tre setninger om hva du måtte ofre, og hvorfor du valgte akkurat det.", svar: "For eksempel (21 ord): «I tenårene stilles kroppens klokke seinere. Skolens klokke står stille. Mellom dem blir søvnen borte. Samme leggetid hele uka hjelper litt.» Her er tallene, forskerne og ordet sosialt jetlag ofret. Årsaken måtte bli med, ellers blir det bare et råd uten grunn." }
    ], antall: 1 },
    { navn: "Ord du ikke kan", ferd: ["l8-ordforraad"], km: "KM14201 KM14186", inn: [
      `Dawit leser skilt. Det begynte da han kom til Norge som femåring og ikke kunne noen av ordene på dem. Han fant ut at han stort sett klarte seg likevel. På et skilt står ordet alltid *ved* noe, og det er noe å gå ut fra.

Slik er det i tekster også. Du trenger ikke kunne alle ordene. Ofte ligger betydningen i **sammenhengen**, altså i det som står rundt. Les hele teksten om vekterne, og legg merke til ordene du er usikker på.`,
      { les: "Nattas ansatte", av: "Dawit Tesfay", tekst: VEKTER },
      `### Fire slags hint

Når du møter et ord du ikke kan, ser du etter hjelp i den samme setningen og i den neste. Hjelpen er som regel av ett av disse slagene:`,
      { tab: [["Hint", "Eksempel"], ["forklaring", "Til **utrustningen**, altså det de hadde med seg, hørte en håndlykt."], ["eksempel", "De hadde med seg **redskaper**, for eksempel stiger, bøtter og økser."], ["følge", "Han var så **utkjørt** at han sovnet stående."], ["motsetning", "Rutene om dagen ble utvidet, men nattlinja ble **avviklet**."]] },
      `En *morgenstjerne* er en stjerne på himmelen, vil mange si. (Det er egentlig planeten Venus.) I teksten er det noe annet, og det får du vite rett etter kolonet: «en stokk så høy som en mann, med en kule full av pigger i enden». Den som stoppet og slo opp ordet, ville ha brukt lengre tid på å finne riktig betydning enn den som leste tre ord til.

*Avviklet* har ingen forklaring ved siden av seg. Men setningen før sier at politiet tok over oppgavene, og setningen etter sier at folk måtte finne ut selv hva klokka var. Ordet må bety noe slikt som «lagt ned». Sett det inn og prøv: «I Christiania ble de siste seksti vekterne *lagt ned* i 1858.» Det skurrer litt, for man legger ikke ned folk. Men meningen er der, og du kan lese videre. Ordningen er lagt ned, og vekterne har sluttet.

### Bindeordene er skiltene

De små ordene mellom setningene forteller hvor teksten skal. *Derfor* varsler en følge. *For eksempel* varsler et eksempel. *Men*, *likevel* og *derimot* varsler at noe kommer motsatt vei. Overser du dem, kan du kjenne alle ordene i en tekst og likevel misforstå den.`,
      { f: F.flyt(["Ordføreren roste nattlinja.", "Likevel", "stemte hun for å legge den ned."]), t: "Uten *likevel* ser de to setningene ut som en skrivefeil. Med ordet er de en nyhet." },
      `### Se inn i ordet også

Mange lange ord er satt sammen av kortere. *Fylkeskommune* er en kommune for hele fylket. *Vindretning* er retningen på vinden. Forstavelsen **u-** snur meningen (*uvanlig*), **mis-** sier at noe er galt (*misforstå*), og **gjen-** betyr «igjen» eller «tilbake» (*gjenfortelle, gjenferd*). Men pass på: Ordet kan også lure deg. *Foreldet* har ingenting med foreldre å gjøre. Det kommer av *elde* og betyr at noe er gått ut på dato.`,
      { eks: "Fylkeskommunen har skrevet dette i et brev om N8: «Belegget på nattlinja er *marginalt*, i gjennomsnitt bare fire reisende. En videreføring er derfor ikke *forsvarlig*. Midlene bør *omdisponeres* til dagrutene.» Finn ut hva de tre ordene i kursiv betyr her.", los: ["**Marginalt** får et eksempel rett etter seg: «i gjennomsnitt bare fire reisende». Det betyr svært lite.", "**Forsvarlig** står etter *derfor*. Fordi det er få reisende, er det ikke forsvarlig å fortsette. Inne i ordet ligger *forsvare*: Det kan ikke forsvares, det er ikke riktig bruk av penger.", "**Omdisponeres** har forstavelsen *om-*, som i *ombygge*: gjøre på en annen måte. Pengene skal til dagrutene i stedet. Det betyr å brukes til noe annet.", "Sett inn: «Det er svært få på nattlinja. Det er derfor ikke riktig å fortsette. Pengene bør brukes til dagrutene i stedet.» Det gir mening."] },
      { regel: "Når du møter et ukjent ord:\n1. Les til punktum, og gjerne én setning til.\n2. Se etter forklaring, eksempel, følge eller motsetning.\n3. Del ordet opp. Kjenner du noen av delene?\n4. Sett inn gjetningen din. Gir setningen mening?\n\nEr ordet viktig for hele teksten og du fortsatt er usikker, slår du det opp på ordbokene.no.", navn: "Husk" },
      { feil: "«Hun var ambivalent» betyr at hun var i ambulansen.", rett: "«Hun var ambivalent: Hun ville ha pengene til dagrutene, men hun hadde selv kjørt med nattbussen.» Ordet betyr at noen har blandede følelser.\n\nAt et ord ligner på et annet, er et svakt hint. Det som står etter kolonet, er et sterkt." },
      { tenk: "Hvorfor skriver noen «omdisponere midlene» når de kunne skrevet «bruke pengene til noe annet»? Finn minst to mulige grunner. Er alle like gode?", svar: "Det kan være fagspråk som er presist og vanlig der de arbeider. Det kan også være vane, eller et ønske om å virke viktig. Og et vanskelig ord kan skjule at noe er ubehagelig: «omdisponere» høres mildere ut enn «ta fra». Presisjon er en god grunn. De andre er dårligere, i alle fall når brevet skal leses av folk som tar bussen." }
    ], oppg: [
      { grad: 1, sp: "Hva betyr ordet i kursiv? Skriv også hvilket hint du brukte.\na) Bussen var *overfylt*, så folk måtte stå i midtgangen.\nb) Han var *ordknapp*. Hun, derimot, snakket hele veien.", svar: "a) Det var altfor mange om bord. Hintet er en følge. b) Han sa lite. Hintet er en motsetning." },
      { grad: 2, sp: "Hvilket bindeord passer: *derfor*, *likevel* eller *for eksempel*?\na) Regnet høljet ned. ___ ventet ti stykker på Torget.\nb) Motoren var varm. ___ ventet Oddgeir med å fylle på vann.\nc) Folk glemmer rare ting på bussen, ___ brudeslør.", svar: "a) Likevel. b) Derfor. c) for eksempel." },
      { grad: 3, sp: "Del opp ordene og forklar dem uten å slå dem opp:\na) gjenbruk\nb) mistolke\nc) uforutsigbar", svar: "a) gjen + bruk: å bruke noe om igjen. b) mis + tolke: å tolke feil. c) u + forut + si + bar: noe man ikke kan si på forhånd hvordan blir." },
      { grad: 4, sp: "Skriv to setninger der sammenhengen gjør det klart hva *provisorisk* betyr (midlertidig, noe som bare er for en kort tid). Bruk en motsetning i den ene og en følge i den andre. Du har ikke lov til å skrive hva ordet betyr.", svar: "For eksempel: «Holdeplassen er provisorisk, men det nye leskuret blir stående i femti år.» (motsetning) «Skiltet var så provisorisk at det blåste ned før helga.» (følge)" },
      { grad: 5, sp: "Skriv om dette til språk som en trøtt passasjer forstår med en gang:\n«Reisende anmodes om å medbringe gyldig reisehjemmel, da det vil bli foretatt stikkprøvekontroll.»\nForklar etterpå hva du måtte vite eller gjette for å klare det.", svar: "For eksempel: «Husk billett. Noen ganger kontrollerer vi.» *Anmodes* = bes om. *Medbringe* = ta med. *Reisehjemmel* = billett eller kort som gir deg rett til å reise. *Da* betyr her «fordi». *Stikkprøve* er en kontroll av noen få, tilfeldig valgt. Det meste kan gjettes ut fra stedet: Hva pleier det å stå om på en buss?" }
    ], antall: 1 },
    { navn: "Ett ord eller flere?", ferd: ["s8-ordskilling"], km: "KM14191", inn: [
      `I bussen henger det skilt som er eldre enn de fleste passasjerene. Dawit har tegnet av fire av dem. De skulle hjelpe folk om bord. I stedet må folk stoppe og tenke.`,
      { f: lapper8([["BARNE VOGN\nHER", "#ffe08a"], ["NØD UTGANG", "#2f7a4c", "#fff"], ["RØYK FRI\nBUSS", "#fff"], ["FEM MANNS\nSETE BAKERST", "#cfe3ee"]]), t: "«Røyk fri buss» er nærmest en oppfordring." },
      `Norsk setter ord sammen. Når to eller flere ord blir **navnet på én ting**, skrives de i ett: *barnevogn, nødutgang, femmannssete*. Engelsk deler som regel ({en:emergency exit}), og siden vi leser mye engelsk, er det lett å la vanen følge med over. Å dele et ord som skulle vært ett, kalles **særskriving**, og det er en av de vanligste skrivefeilene i Norge.

Noen ganger blir det bare stygt. Andre ganger skifter setningen mening:`,
      { tab: [["Ett ord", "Delt"], ["Vi har **tunfiskbiter**.", "Vi har **tunfisk biter**. (Hvem biter den?)"], ["en **dyrebutikk** (selger ting til dyr)", "en **dyr butikk** (tar godt betalt)"], ["**lammelår** til middag", "**lamme lår** til middag (ring lege)"], ["en **engelsklærer** (underviser i engelsk)", "en **engelsk lærer** (kommer fra England)"]] },
      `### Hør etter trykket

Si *engelsklærer* høyt. Trykket ligger på første del, og ordet går i ett drag. Si så *en engelsk lærer*. Nå får både *engelsk* og *lærer* trykk. Slik er det nesten alltid: ett hovedtrykk betyr ett ord. Er du usikker, så si setningen høyt slik du ville sagt den til noen. Stemmen din kan mer rettskriving enn du tror.

Legg også merke til hva som skjer i skjøten. Mange sammensatte ord får en **s** eller en **e** mellom delene: *stasjonsvakt, arbeidsdag, barnevogn, sauebonde*. Får du lyst til å sette inn en slik bokstav, er det et sikkert tegn på at ordet skal skrives sammen. Møtes tre like konsonanter, stryker vi én: *buss + sjåfør* blir **bussjåfør**, *natt + tog* blir **nattog**.`,
      { visste: "Norsk kan lage nye ord i det uendelige på denne måten. *Nattbussjåførkaffekopp* står ikke i noen ordbok, men alle skjønner hva det er." },
      `### Faste uttrykk

Noen uttrykk av små ord er grodd sammen, og andre er det ikke. Her finnes det ingen regel å regne seg fram med. Du må lære dem, og heldigvis er de vanligste ikke så mange:`,
      { tab: [["Flere ord", "Ett ord"], ["i dag, i morgen, i kveld", "allerede, dessuten"], ["til slutt, til sammen, til stede", "overalt, ovenfor"], ["i alle fall, i hvert fall", "ifølge, iblant"], ["etter hvert, med en gang", "underveis, etterpå"], ["av sted, i stedet for", "altfor (mye), ettersom"]] },
      `### Bindestrek

Bindestreken holder sammen det som ellers blir vanskelig å lese:

- når en del er et tall, en bokstav eller en forkortelse: *8.-klassing, A4-ark, EM-kamp, N8-bussen*
- når en felles del er utelatt: *sol- og vindkraft, på- og avstigning*
- ofte når første del er et navn: *Tverrsund-bussen*

Bindestreken er kort og har ingen mellomrom rundt seg, bortsett fra når noe er utelatt. Den lange streken er et annet tegn. Den kommer i neste kapittel.`,
      { eks: "Rett oppslaget: «Glemte saker kan hentes på kontoret i Hav ne gata 4, man dag til fre dag. Sjåføren har dess verre ikke tid til å lete etter mobil telefoner under vegs. Ta kontakt på e post eller A4 ark i kassa.»", los: ["Navn på én ting skrives i ett: **Havnegata, mandag, fredag, mobiltelefoner**.", "Faste ord som er grodd sammen: **dessverre, underveis**. (Formen *undervegs* er også lov på bokmål, men skrives i ett den også.)", "Bindestrek etter bokstav og forkortelse: **e-post, A4-ark**.", "«Glemte saker» skal være to ord. Si det høyt: Begge får trykk. *Glemte* er en beskrivelse av sakene."] },
      { feil: "Jeg fikk sommer jobb på lager og hadde ihvertfall lyst til å prøve.", rett: "Jeg fikk sommerjobb på lager og hadde i hvert fall lyst til å prøve.\n\n«Sommerjobb» er én ting. «I hvert fall» er alltid tre ord." },
      { regel: "- Er det navnet på **én ting**, og ligger trykket på første del? Skriv ett ord.\n- Er det en **beskrivelse** foran et substantiv, med trykk på begge? Skriv to.\n- Tall, bokstav eller forkortelse i den ene delen? Bruk bindestrek.\n- Faste uttrykk: Slå opp når du er i tvil, og lær ett om gangen.", navn: "Husk" },
      `Redaksjonen gav Oddgeir en liste med rettelser til skiltene. Han leste den, skrudde ned «Røyk fri buss» og hengte det opp på kjøkkenet hjemme.`,
      { tenk: "Retteprogrammet på telefonen setter ikke strek under «Vi har tunfisk biter». Hvorfor ikke? Hva må du derfor gjøre selv?", svar: "Både «tunfisk» og «biter» er riktige ord hver for seg, og programmet kjenner ofte bare igjen ord som ikke finnes. Du må lese setningen og spørre om det er navnet på én ting." }
    ], oppg: [
      { grad: 1, sp: "Skriv de fire skiltene fra bussen riktig.", svar: "Barnevogn her. Nødutgang. Røykfri buss. Femmannssete bakerst." },
      { grad: 2, sp: "Forklar forskjellen i betydning:\na) en gammel bilselger / en gammelbilselger\nb) et rødvinsglass / et rødt vinglass", svar: "a) En bilselger som er gammel, og en som selger gamle biler. b) Et glass til rødvin, og et vinglass med rød farge." },
      { grad: 3, sp: "Sett sammen riktig:\na) kveld + vakt\nb) buss + stopp\nc) arbeid + gruppe\nd) TV + serie\ne) i + dag", svar: "a) kveldsvakt b) busstopp (tre s-er blir to) c) arbeidsgruppe (arbeidergruppe er noe annet) d) TV-serie (også skrevet tv-serie) e) i dag" },
      { grad: 4, sp: "Lag to skilt der en særskriving gir en annen mening enn den som var ment. Tegn eller skriv begge utgavene, og forklar hva leseren kan tro. Eksemplene i kapitlet teller ikke.", svar: "For eksempel: «Stekt kylling lever» (kyllinglever, eller en stekt kylling som er i live). «Hård pakket veske» er bare feil, for det gir ingen ny mening. En god løsning gir to setninger som begge går an å lese." },
      { grad: 5, sp: "Noen mener at særskriving ikke er så farlig, fordi vi stort sett skjønner hva som er ment. Andre mener at det gjør språket dårligere. Skriv et avsnitt der du tar stilling. Bruk minst to eksempler, og svar på det beste argumentet den andre siden har.", svar: "Et godt svar sier tydelig hva du mener, viser et eksempel der meningen endres («røyk fritt»), og et der den ikke gjør det («sommer jobb»). Det tar også med motparten: Den som mener det er ufarlig, må svare på at leseren må stoppe og lese om igjen. Den som mener det er farlig, må svare på at språk alltid har endret seg." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14201 KM14191 KM14194", inn: [
      `Hvert kapittel slutter med en tekst og et sett blandede oppgaver. Her får du ikke vite hvilken del av kapitlet du trenger. Det er med vilje. Utenfor lærebøkene står det heller aldri «bruk regelen om særskriving» øverst på arket.

### Slik kan du gå fram

1. **Skumles oppgavene først.** Da vet du hva du skal se etter i teksten.
2. **Nærles teksten én gang.** Er det noe du ikke skjønner, setter du et spørsmålstegn og leser videre.
3. **Finn verbet i oppgaven.** *Finn* betyr at svaret står der. *Forklar* betyr at du må si hvorfor. *Vurder* betyr at du må veie noe for og imot, og si hva du kom til.
4. **Bruk teksten som bevis.** Når du påstår noe om en tekst, viser du til stedet der du så det.
5. **Les svaret ditt som om du var en annen.** Ville du skjønt det uten å ha sett oppgaven?

Det fjerde rådet er det som oftest skiller et middels svar fra et godt. «Hun er glad» er en påstand. «Hun er glad, for hun skriver at de lo hele veien» er en påstand med bevis.

Blir du sittende fast, så gå videre og kom tilbake. Det er lov å lese teksten så mange ganger du vil. De som klarer slike oppgaver best, er ikke nødvendigvis raske lesere. De er lesere som blar tilbake. Og er du uenig med fasiten, er det ikke sikkert at det er du som tar feil. Sjekk begrunnelsen din mot teksten en gang til før du bestemmer deg.

Teksten nedenfor er et brev som lå på førersetet den andre helga i september. To av ordene i det er delt feil. Resten er slik det skal være.`,
      { les: "Til den det gjelder", av: "Brev funnet på førersetet, natt til søndag 12. september", tekst: `Jeg glemte brude sløret mitt på bussen deres natt til 28. august. Det er langt, hvitt og fullt av grus.

Vi hadde planlagt alt. Mannen min hadde laget et skjema med klokkeslett. Der sto det når kaka skulle skjæres, når bestefar skulle holde tale, og når noen skulle stoppe bestefar. Nederst sto det: «01.00 Drosje.» Den kom aldri. Vi ringte tre ganger. Den siste gangen fikk vi høre at det var fredag kveld for flere enn oss.

Så vi sto på Torget i silkesko, og det regnet, og alle gjestene hadde gått. Jeg hadde bestemt meg for ikke å gråte på bryllups dagen min. Jeg var ganske nær.

Da kom N8. Jeg visste ikke at den gikk ennå. Sjåføren åpnet døra, så på kjolen, så på meg og sa: «Studentbillett?»

Vi lo hele veien til Skolen. En kar som skulle på jobb, tok av seg lua og gratulerte. En dame i det tredje setet nikket til oss da vi gikk på, og en gang til da vi gikk av, som om hun krysset oss av på en liste. Ifølge mannen min er bussturen det beste minnet fra hele dagen. Jeg er ambivalent: Jeg synes vielsen også var fin.

Det haster ikke med sløret. Det kan ligge til noen trenger det.` }
    ], oppg: [
      { grad: 1, sp: "To ord i brevet er delt feil. Finn dem, og skriv dem riktig.", svar: "brudesløret og bryllupsdagen" },
      { grad: 2, sp: "Hva betyr *ambivalent* i brevet, og hva slags hint er det rundt ordet?", svar: "At hun har blandede følelser. Hintet er en forklaring etter kolonet: Hun liker minnet fra bussen, men hun synes vielsen også var fin." },
      { grad: 3, sp: "Skriv et sammendrag av brevet på høyst 25 ord.", svar: "For eksempel (23 ord): «En brud glemte sløret på nattbussen. Drosjen kom aldri, men bussturen ble et av dagens beste minner. Hun har ikke hastverk med sløret.» Kontroller at hovedpoenget er med: hva som skjedde, og hva hun synes om det." },
      { grad: 3, sp: "Oddgeir skrev om den samme brura i vaktrapporten først i kapitlet. Hva får vi vite i brevet som ikke står i rapporten? Hva tror du er grunnen til at han ikke skrev det?", svar: "For eksempel at drosjen aldri kom, at det regnet, at hun var på gråten, at en passasjer gratulerte, og at Oddgeir spurte om hun skulle ha studentbillett. Rapporten er korte merknader om det som skjer. Han kan ha syntes at det andre var for privat, eller at det ikke var noe å skrive om." },
      { grad: 4, sp: "«Vi sto på Torget i silkesko, og det regnet, og alle gjestene hadde gått.» Hun skriver ikke at de var lei seg. Hvordan vet du det likevel?", svar: "Silkesko og regn passer dårlig sammen, og de er alene på det som skulle være en fest. Setningen har tre ting etter hverandre med *og*, og hver av dem gjør det litt verre. Dessuten skriver hun rett etterpå at hun hadde bestemt seg for ikke å gråte." },
      { grad: 5, sp: "Skal brevet henge i en av de ti rammene? Gi råd til redaksjonen. Bruk regelen om neste stopp, og tenk også på den som skrev det.", svar: "For: Det er kort nok, det er morsomt, og det har en overraskelse. Det viser også hva nattbussen betyr for folk. Imot: Brevet er skrevet til sjåføren, ikke til alle passasjerene. Hun kan kjennes igjen. Et godt råd er å spørre henne først." }
    ] }
  ],
  sam: ["Spør hva du skal bruke teksten til. Skumles for oversikt, letelese for én opplysning, nærles for å forstå.", "Den som nærleser, bruker det hen kan, stiller spørsmål, ser det for seg og oppsummerer.", "Et avsnitt har ett hovedpoeng. Temasetningen sier det, og den står ofte først eller sist.", "Et sammendrag er kort, har med det viktigste, er skrevet med egne ord og legger ikke til noe.", "Ukjente ord får ofte hjelp av sammenhengen: forklaring, eksempel, følge eller motsetning.", "Navnet på én ting skrives i ett ord. Tall, bokstaver og forkortelser får bindestrek."] };

bok("norsk-8", { navn: "Norsk 8", under: "Nattlinja", fag: ["lesing", "skriving"], trinn: 8, sett: ["norsk-10"], tegn: [],
  om: "En nattbuss skal legges ned. De ti reklamerammene i den er tomme, for ingen vil kjøpe plass. Så får fire elever på 8. trinn lov til å fylle dem.\n\nTekstene må tåle en leser som er trøtt og kan gå av når som helst. De blir en novelle og et dikt, en reportasje, en graf som avslører et tall, og en liste over gjenglemte ting på nynorsk. Underveis lærer du å lese og skrive slike tekster selv: å velge forteller, å bygge et argument, å gjennomskue reklame, å bruke bilder i språket og å skrive nynorsk som henger sammen. Og i det tredje setet sitter det noen som nikker til alle som går på.",
  forside: forside8,
  bruk: `Boka følger fire elever som får fylle ti rammer på en nattbuss høsten 2027. Byen Tverrsund, linje N8, avisa og alle menneskene der er funnet på. Det som står om språk, lover, forfattere, søvn, medier og nattehimmelen, er sant, og de eldre diktene er ekte.

Lesing og skriving går om hverandre. Som regel leser du først en tekst, så ser du på hvordan den er laget, og så skriver du din egen. Noen av tekstene er på nynorsk. Kapittel 6 og 9 handler bare om det.

Oppgavene har fem grader, fra Start til Ekspert. Du skriver svarene i en egen bok eller på maskin. Hvert kapittel slutter med «Test deg selv», der oppgavene er blandet. Fasiten står bakerst. Står det «for eksempel» der, finnes det flere gode svar, og da er det grunnen din som teller.`,
  ord: {
    "adverbial": "Leddet som sier når, hvor, hvordan eller hvorfor: Hun ventet *på Torget*.",
    "algoritme": "Regler en datamaskin følger. På nettet bestemmer den blant annet hva du får se.",
    "allvitende forteller": "En forteller som står utenfor historien og vet hva alle tenker.",
    "andrehåndskilde": "En kilde som gjengir det andre har sagt, skrevet eller funnet ut.",
    "appellform": "En måte å overbevise på. De tre er etos, logos og patos.",
    "avkortet akse": "En akse som ikke starter på null, så små forskjeller ser store ut.",
    "belegg": "Hvor mye av plassen som er i bruk. For en buss: hvor mange som er om bord i snitt for hver kilometer.",
    "besjeling": "Å gi liv og vilje til noe som ikke lever: Bussen sukket.",
    "bestemt form": "Formen som peker ut noe bestemt: bussen, boka, husa.",
    "bindeord": "Ord som viser hvordan setninger henger sammen: fordi, likevel, derfor.",
    "brødtekst": "Hoveddelen av en artikkel, etter tittel og ingress.",
    "dialekt": "Måten folk snakker på i et område.",
    "direkte objekt": "Leddet som handlingen går ut over: Hun leste *plakaten*.",
    "essay": "En personlig tekst der skribenten tenker høyt om noe hen har opplevd eller lurer på.",
    "etos": "Appellformen som gjør at vi stoler på den som snakker.",
    "fagartikkel": "En saklig tekst som forklarer et emne og svarer på en problemstilling.",
    "fornorskingspolitikk": "Statens forsøk på å få samer, kvener og andre til å legge bort språket og kulturen sin.",
    "fremmedord": "Et lånt ord som fortsatt ser litt utenlandsk ut: kompromiss, garasje.",
    "froskeperspektiv": "Bildet er tatt nedenfra, så motivet virker stort.",
    "fugleperspektiv": "Bildet er tatt ovenfra, så motivet virker lite.",
    "førstehåndskilde": "En kilde som selv var til stede eller selv laget opplysningen.",
    "gjentakelse": "Å bruke det samme ordet eller mønsteret flere ganger for å forsterke noe.",
    "hovedmål": "Den av målformene bokmål og nynorsk som en elev skriver mest på.",
    "indirekte objekt": "Den som får eller mister noe: Han ga *Live* arket.",
    "ingress": "De første, uthevede linjene i en artikkel. De gir saken i kortform.",
    "innholdsmarkedsføring": "Reklame som er laget for å ligne på vanlig stoff i avis eller sosiale medier.",
    "kildekritikk": "Å undersøke hvem som står bak en kilde, når og hvorfor den ble laget, og om andre sier det samme.",
    "kommentar": "I en avis: en merket tekst der en journalist sier hva hen mener.",
    "kontrast": "To ting som settes opp mot hverandre, så forskjellen blir tydelig.",
    "leder": "I en avis: teksten der avisa selv sier hva den mener.",
    "leserinnlegg": "En tekst med navn under, der en leser argumenterer for noe.",
    "logos": "Appellformen som bruker fakta, tall og grunner.",
    "metafor": "Et språkbilde uten *som*: Vi frakter luft.",
    "motargument": "Det beste den som er uenig, kan si.",
    "nasjonal minoritet": "En folkegruppe med lang tilknytning til landet, for eksempel kvener eller rom.",
    "nynorsk": "Det ene av de to norske skriftspråkene. Bygger på dialektene Ivar Aasen samlet.",
    "omvendt pyramide": "Oppbygningen av en nyhet: det viktigste først, detaljene sist.",
    "partisipp": "En form av verbet: *skrevet* (perfektum) og *skrivende* (presens).",
    "patos": "Appellformen som vekker følelser hos den som lytter.",
    "personal forteller": "En forteller som sier *han* eller *hun*, men bare vet det én person vet.",
    "preteritum": "Fortidsformen av verbet: gikk, kastet, bodde.",
    "problemstilling": "Spørsmålet en fagtekst skal svare på.",
    "pronomen": "Ord som står i stedet for et substantiv: jeg, hun, den, noen.",
    "påstand": "Det du mener er sant, og som du må begrunne.",
    "reportasje": "En journalistisk tekst med scener, sitater og sanseinntrykk fra stedet.",
    "retorisk spørsmål": "Et spørsmål som ikke skal besvares, men få leseren til å tenke.",
    "rytme": "Mønsteret av trykk og pauser i en tekst.",
    "sammensatt tekst": "En tekst som bruker flere uttrykk på en gang, for eksempel ord, bilde og lyd.",
    "samsvar": "Når ord retter seg etter hverandre: et *stort* hus, flere *store* hus.",
    "skjult reklame": "Reklame som ikke er tydelig merket. Den er forbudt.",
    "språkloven": "Loven fra 2022 om språkene i Norge og ansvaret for dem.",
    "sterkt verb": "Et verb som ikke får endelse i preteritum: sitte – satt, skrive – skrev.",
    "strofe": "En gruppe verselinjer med luft før og etter.",
    "subjekt": "Den eller det som gjør noe eller er noe i setningen.",
    "svakt verb": "Et verb som får endelse i preteritum: kaste – kastet, bo – bodde.",
    "synsvinkel": "Hvem vi ser historien gjennom.",
    "tekstbinding": "Ordene og grepene som viser hvordan en tekst henger sammen.",
    "tilsvar": "Svaret ditt på et motargument.",
    "tomrom": "Det teksten ikke sier, og som leseren må fylle ut.",
    "urfolk": "Et folk som bodde i et område før statsgrensene ble trukket. I Norge: samene.",
    "utsnitt": "Hvor mye av motivet et bilde viser: totalbilde, halvnært, nærbilde.",
    "vendepunkt": "Stedet i en fortelling der noe forandrer seg for godt.",
    "verbal": "Verbene i setningen, sett som ett ledd: *har skrevet*.",
    "virkemiddel": "Et grep i en tekst som skal ha en bestemt virkning."
  } }, () => [kapittel1]);
BOKER["norsk-8"].v = v8;
}
