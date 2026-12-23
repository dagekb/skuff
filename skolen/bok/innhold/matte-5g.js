/* Matte 5, kapittel 11: tid, og Fuglekongen lander. Figurene og hjelperne ligger i matte-5.js. */
{
const { fr, bl, M, FR, O, TX, G, R, P, C, svg, BR, TB, stang, linje, tidshopp, termo, logg, rens, fjell, himmel, sky, rekka, LAGET, skjerm, boks } = BOKER["matte-5"].hent();
const HV = "var(--kort)", ur = (t, m, s = 130) => F.klokke(t, m, { s, anim: false });
/* Kapittelbildet: Fuglekongen slippes */
const oppskyting = () => { const B = 640, H = 340; let u = himmel(B, H, "m5opp", [["0", "#4d95de"], [".6", "#a9d6f7"], ["1", "#e8f5ff"]]) + sky(112, 70, .8) + sky(540, 128, .6) + fjell(B, 236, "#7d9cb5", 74, 8) + `<path d="M0 238q120 -22 260 -8t380 -6V340H0z" fill="#9cbf6a"/><path d="M0 268q160 -20 330 -6t310 -4V340H0z" fill="#86ad55"/><path d="M0 268q160 -20 330 -6t310 -4" fill="none" stroke="#6c9142" stroke-width="2.4"/>`;
  u += [[36, 250, .7], [62, 246, .9], [596, 246, .85], [620, 252, .7]].map(([x, y, s]) => G(x, y, s, `<path d="M0 -44l15 24h-8l13 20h-40l13 -20h-8z" fill="#2c6b45" stroke="#1d1a2f" stroke-width="2" stroke-linejoin="round"/><path d="M0 0v10" stroke="#5a3a22" stroke-width="5"/>`)).join("");
  // flaskene med helium
  u += G(520, 306, 1, `<path d="M-13 0v-56q0 -13 13 -13t13 13V0z" fill="#c98b3a" stroke="#1d1a2f" stroke-width="2.4"/><path d="M-4 -69v-8h8v8M-9 -77h18" fill="none" stroke="#1d1a2f" stroke-width="3"/><text x="0" y="-24" font-size="13" font-weight="800" text-anchor="middle" fill="#1d1a2f">He</text>`) + G(550, 310, 1, `<path d="M-13 0v-56q0 -13 13 -13t13 13V0z" fill="#c98b3a" stroke="#1d1a2f" stroke-width="2.4"/><path d="M-4 -69v-8h8v8M-9 -77h18" fill="none" stroke="#1d1a2f" stroke-width="3"/><text x="0" y="-24" font-size="13" font-weight="800" text-anchor="middle" fill="#1d1a2f">He</text>`);
  u += G(318, 122, .78, rekka(66, { k: .92 }));
  const opp = { v: [-12, -34], h: [12, -34] };
  u += G(128, 318, .86, LAGET.johanne({ v: [-10, 34], h: [2, 26] })) + G(196, 322, .86, LAGET.sander(opp)) + G(262, 326, .86, LAGET.tuva(opp)) + G(386, 326, .86, LAGET.idris({ v: [-16, 38], h: [12, -34] })) + G(446, 320, .86, LAGET.mei(opp)) + G(590, 322, .86, LAGET.bjork({ v: [-12, 38], h: [10, 38] }));
  u += G(478, 34, 1, R(0, 0, 144, 58, "#1d1a2f", { r: 9, k: "#fff", w: 3 }) + `<text x="72" y="42" font-size="37" font-weight="800" text-anchor="middle" fill="#ffd23f" font-family="ui-monospace,Menlo,Consolas,monospace">10:04</text>`);
  return svg(B, H, `<clipPath id="m5tid"><rect width="${B}" height="${H}" rx="12"/></clipPath><g clip-path="url(#m5tid)">${u}</g>`, "En eng med fjell bak. Fuglekongen er nettopp sluppet og svever under ballongen. Fem barn og en voksen ser opp. En klokke viser 10:04.", 640); };
/* Høyden gjennom hele turen */
const PKT = [[0, 0], [20, 6000], [40, 12000], [60, 18000], [80, 24000], [100, 30000], [103, 30900], [110, 22000], [120, 13500], [130, 8000], [140, 4300], [150, 1100], [154, 0]];
const turen = ({ b = 540, h = 300, tegn = true, alt = "Linjediagram over høyden. Den stiger jevnt til 30 900 meter etter 103 minutter, og faller så raskt først og saktere mot slutten, til 0 etter 154 minutter." } = {}) => { const X = m => 66 + m / 160 * (b - 84), Y = v => h - 44 - v / 32000 * (h - 66); let u = "";
  for (let v = 0; v <= 30000; v += 5000) u += `<path d="M${X(0)} ${rd(Y(v))}H${X(160)}" stroke="var(--ink)" stroke-width="1" opacity=".25"/>` + TX(X(0) - 7, Y(v) + 5, tall(v), { s: 13, a: "end" });
  for (let m = 0; m <= 160; m += 20) u += `<path d="M${rd(X(m))} ${Y(0)}V${Y(31500)}" stroke="var(--ink)" stroke-width="1" opacity=".16"/>` + TX(X(m), Y(0) + 19, m, { s: 13 });
  u += F.linje(X(0), Y(0), X(160), Y(0), { b: 2.4 }) + F.linje(X(0), Y(0), X(0), Y(31500), { b: 2.4 }) + TX(X(0) - 40, 13, "meter", { s: 13, v: 500 }) + TX(X(160), Y(0) + 36, "minutter etter start", { s: 13, a: "end", v: 500 });
  if (tegn) u += P("M" + PKT.map(([m, v]) => rd(X(m)) + " " + rd(Y(v))).join("L"), "none", { k: "rod", w: 3.2 }) + PKT.filter(([m]) => m !== 100).map(([m, v]) => C(X(m), Y(v), 4, "rod", { w: 1.4 })).join("");
  return svg(b, h, u, alt, b); };

BOKER["matte-5"].mer = [...(BOKER["matte-5"].mer || []), () => rens([
/* ==================== 11 TID ==================== */
{ navn: "Tid", f: oppskyting(),
  laer: ["Regne ut hvor lenge noe varer, når det slutter og når det må begynne", "Lese rutetabeller og planlegge en reise", "Regne med dager, uker og datoer", "Regne med tidssoner", "Bruke alt du har lært i oppgaver med mange steg"],
  inn: [
    logg("Loggbok, oppskytingsdagen, klokka 07.50", `Alle kom for tidlig. Mei hadde med vindmåleren: 3 meter i sekundet. Himmelen er helt blå.

Bjørk har skrevet en liste over alt som må gjøres før klokka ti. Bak hvert punkt står det hvor mange minutter det tar. Nederst står det: *Regn bakover.*

Sander har sett på klokka fjorten ganger siden jeg begynte å skrive dette.`, "Skrevet av Johanne")
  ],
  del: [
  { navn: "Regne med tid", ferd: ["m5-tid"], km: "KM13273", antall: 1, inn: [
    `Klokka er det rareste tallsystemet du bruker. Etter 59 minutter kommer ikke 60, men en ny time. Etter 23 timer begynner alt på null igjen. Derfor kan du ikke stille opp klokkeslett som vanlige tall. I stedet **hopper** du på en tidslinje, og de hele timene er steinene du lander på.`,
    { eks: "Hvor lenge er det fra 14.35 til 16.10?", f: tidshopp(["14.35", "25 min", "15.00", "1 time", "16.00", "10 min", "16.10"], { alt: "Tidslinje: fra 14.35 til 15.00 er det 25 minutter, til 16.00 er det 1 time, og til 16.10 er det 10 minutter" }), los: ["Hopp til nærmeste hele time: 35 + 25 = 60, så det er 25 minutter til 15.00.", "Så hele timer: 1 time til 16.00.", "Til slutt resten: 10 minutter.", "25 min + 1 t + 10 min = **1 time og 35 minutter**, eller 60 + 35 = 95 minutter."] },
    { feil: "Fra 14.55 til 18.20: «1820 − 1455 = 365, altså 3 timer og 65 minutter.»", rett: "Regnestykket veksler 1 time til **100** minutter, men en time er 60. Hopp: 5 min til 15.00, 3 timer til 18.00 og 20 min. Det blir **3 timer og 25 minutter**. Et svar med mer enn 59 minutter bør alltid få deg til å stoppe." },
    `### Når må vi begynne?

Lista til Bjørk har fem punkter. Alt må være ferdig klokka 10.00:`,
    { tab: [["Hva", "Tid"], ["Kjøre til enga", "40 min"], ["Pakke ut og rigge", "35 min"], ["Fylle ballongen", "25 min"], ["Feste fallskjerm og boks", "15 min"], ["Siste sjekk", "10 min"]] },
    { eks: "Når må de kjøre?", f: tidshopp(["07.55", "5 min", "08.00", "2 timer", "10.00"], { bak: true, alt: "Tidslinje bakover fra 10.00: 2 timer tilbake er 08.00, og 5 minutter til er 07.55" }), los: ["Legg sammen: 40 + 35 + 25 + 15 + 10 = 125 minutter.", "Gjør om: 60 + 60 = 120, så 125 min = 2 timer og 5 minutter.", "Gå bakover fra 10.00: 2 timer tilbake er 08.00, og 5 minutter til er **07.55**.", "Johanne skrev i loggen klokka 07.50. De har fem minutter på seg."] },
    `### Over midnatt

Klokka 24.00 er det samme som 00.00. Skal du forbi midnatt, bruker du den som en av steinene.`,
    { eks: "Et nattog går 22.40 og er framme 06.30. Hvor lenge varer turen?", f: tidshopp(["22.40", "1 t 20 min", "00.00", "6 t 30 min", "06.30"], { b: 420, alt: "Tidslinje: fra 22.40 til midnatt er det 1 time og 20 minutter, og til 06.30 er det 6 timer og 30 minutter" }), los: ["Til midnatt: 20 min til 23.00 og 1 time til. Det er 1 t 20 min.", "Etter midnatt: klokka viser 06.30, så det er gått 6 t 30 min.", "Til sammen 7 t 50 min."] },
    `### Tid med komma

«Filmen varer i 1,5 time.» Kommaet betyr det samme som ellers: en hel og fem **tideler**. Og fem tideler er en halv. En halv time er 30 minutter.`,
    { rad: [[.25, "15 min"], [.5, "30 min"], [.75, "45 min"]].map(([v, t]) => ({ f: svg(110, 110, C(55, 55, 46, HV, { w: 3 }) + `<path d="M55 55V9A46 46 0 ${v > .5 ? 1 : 0} 1 ${rd(55 + 46 * Math.sin(v * 2 * Math.PI))} ${rd(55 - 46 * Math.cos(v * 2 * Math.PI))}z" fill="${FARGE.bla}" fill-opacity=".55" stroke="var(--ink)" stroke-width="2.4"/>` + Array.from({ length: 12 }, (_, i) => F.linje(55 + 40 * Math.sin(i * Math.PI / 6), 55 - 40 * Math.cos(i * Math.PI / 6), 55 + 46 * Math.sin(i * Math.PI / 6), 55 - 46 * Math.cos(i * Math.PI / 6), { b: 2 })).join(""), `En klokkeskive der ${tall(v)} er farget`, 110), t: `${tall(v)} t = ${t}` })) },
    { eks: "Hvor mange minutter er a) 2,75 timer b) 0,1 time?", los: ["a: 2 timer er 120 minutter. 0,75 er tre firedeler, 45 minutter. Til sammen **165 minutter**.", "b: En tidel av 60 er **6 minutter**. Da vet du også at 0,2 t er 12 min og 0,7 t er 42 min.", "Du kan alltid gange med 60: 0,7 · 60 = 42."] },
    { tenk: "En skrytepave sier at han løp en kilometer på 3,5 minutter. En annen løp den på 3 minutter og 45 sekunder. Hvem var raskest, og hvor mye skilte det?", svar: "3,5 minutter er 3 minutter og 30 sekunder. Skrytepaven var 15 sekunder raskere." },
    { gjor: `Hvor lang er dagen din egentlig? Skriv ned klokkeslettet hver gang du begynner på noe nytt i løpet av ett døgn: søvn, frokost, skolevei, timer, trening, lekser, skjerm, legging.

Regn ut hvor lenge hver ting varte. Alt skal til sammen bli **24 timer**. Blir det ikke det, har du mistet en bit av dagen et sted.

Hvor stor del av døgnet sov du? Skriv det som brøk, og så omtrent i prosent.`, navn: "Et døgn i regnskap" }
  ], oppg: [
    O(1, "Hvor lenge er det? a) fra 09.15 til 09.50 b) fra 12.40 til 13.10 c) fra 08.00 til 11.20", "a) 35 min b) 30 min c) 3 t 20 min"),
    O(1, "Gjør om til timer og minutter. a) 90 min b) 135 min c) 200 min", "a) 1 t 30 min b) 2 t 15 min c) 3 t 20 min"),
    O(2, "Hva er klokka? a) 45 minutter etter 16.30 b) 2 timer og 20 minutter før 12.00 c) 1 time og 50 minutter etter 21.25", "a) 17.15 b) 09.40 c) 23.15"),
    O(2, "Gjør om til minutter. a) 1,5 t b) 0,25 t c) 3,75 t d) 0,3 t", "a) 90 b) 15 c) 225 d) 18"),
    O(3, "Hvor lenge varer det? a) en natt fra 21.45 til 07.10 b) en flytur fra 13.55 til 16.20 c) en leir fra fredag 17.00 til søndag 14.00", "a) 9 t 25 min b) 2 t 25 min c) 45 timer"),
    O(3, "Du skal være på skolen 08.15. Du bruker 20 minutter på å gå, 15 på frokost, 10 på å kle på deg og 12 på alt annet. Du trykker alltid på slumreknappen to ganger, og den gir 9 minutter hver gang. Når må klokka ringe første gang?", "20 + 15 + 10 + 12 + 18 = 75 min. Klokka må ringe 07.00."),
    O(4, "Finn feilen, og rett den. a) «2,25 timer er 2 timer og 25 minutter.» b) «Fra 23.50 til 00.20 er det 23 timer og 30 minutter.»", "a) 0,25 time er en firedel av 60, altså 15 minutter: 2 t 15 min. b) Det er bare 10 min til midnatt og 20 min etter: 30 minutter."),
    O(5, "En turnering har 6 lag. Alle skal møte alle én gang. Hver kamp varer i 2 omganger på 10 minutter med 3 minutter pause, og det er 7 minutter mellom kampene. Det er bare én bane. a) Hvor mange kamper blir det? b) Når er siste kamp slutt hvis den første starter 09.00?", "a) 15 kamper (5 + 4 + 3 + 2 + 1) b) En kamp tar 23 min. 15 · 23 = 345, og 14 mellomrom · 7 = 98. 443 min = 7 t 23 min. Slutt 16.23.")
  ] },

  { navn: "Rutetabell, kalender og tidssoner", ferd: ["m5-rute"], km: "KM13273", antall: 1, inn: [
    `Det er ikke plass til alle i bilen. Mei og Idris tar toget til Moen og går de siste 25 minuttene til enga. De må være der når bilen kommer, 08.35.`,
    { f: F.tabell([["Tog", "Tur 1", "Tur 2", "Tur 3"], ["Byen", "07.12", "07.42", "08.12"], ["Elvebakken", "07.26", "07.56", "08.26"], ["Moen", "07.45", "08.15", "08.45"]]), t: "I en rutetabell er hver kolonne én tur. Stoppene står nedover." },
    { eks: "Hvilket tog må de ta fra Byen?", los: ["Begynn med målet: 08.35 på enga. De går i 25 minutter, så de må være på Moen **senest 08.10**.", "Se på raden for Moen: 07.45 er tidsnok. 08.15 er fem minutter for sent.", "Følg kolonnen til tur 1 opp til Byen: **07.12**.", "Da er de framme på enga 08.10 og har 25 minutter til overs. Fem minutter for sent er også for sent."] },
    { feil: "«Vi skal være der 08.10, så vi tar toget 08.12. Nesten!»", rett: "08.12 er når toget **går fra Byen**. Det er *ankomsten* som må passe med tida du skal være framme. Finn den først, og gå så oppover i kolonnen til avgangen." },
    `### Dager og datoer

Ukedagene gjentar seg hver **7.** dag. Er det tirsdag i dag, er det tirsdag om 7, 14, 21 og 70 dager. Skal du lenger fram enn det går an å telle, deler du på 7, og så er det bare **resten** som betyr noe.`,
    { eks: "Laget begynte tirsdag 23. februar, og da var det 60 dager igjen. Hvilken ukedag og dato ble det?", f: linje({ fra: 0, til: 60, n: .1, b: 490, merk: [[0, "23. feb", "bla", "ned"], [5, "", "graa", "ned"], [36, "31. mars", "graa", "ned"], [60, "24. april", "rod", "ned"]], hopp: [[0, 5, "5", "rod"], [5, 36, "31", "bla"], [36, 60, "24", "gronn"]], heltall: () => "", alt: "Tidslinje fra 23. februar. Hopp på 5 dager til 28. februar, 31 til 31. mars og 24 til 24. april." }), los: ["Ukedagen: 60 : 7 = 8 rest 4. Åtte hele uker, og så 4 dager etter tirsdag: **lørdag**.", "Datoen: Februar har 28 dager når det ikke er skuddår. Fra 23. til 28. er det 5 dager.", "Hele mars er 31 dager: 5 + 31 = 36. Da mangler det 60 − 36 = 24.", "24 dager inn i april: **24. april**."] },
    { regel: "Knytt neven, og tell knoker og groper bortover: januar er en knoke (31), februar en grop, mars en knoke … Alle knokene har **31 dager**. Gropene har 30, bortsett fra februar med 28 eller 29. Når du kommer til siste knoke (juli), begynner du på den første igjen med august. Den har også 31.", navn: "Hvor mange dager har måneden?" },
    `### Hva er klokka hos deg?

Jorda snurrer, så sola kan ikke stå høyt på himmelen overalt samtidig. Derfor er verden delt i **tidssoner**. Reiser du østover, må du stille klokka fram. Reiser du vestover, må du stille den tilbake.

Idris har en kusine i Tokyo som vil følge med når ballongen slippes klokka 10.00 norsk tid:`,
    { rad: [[4, 0, "New York", "04.00"], [9, 0, "London", "09.00"], [10, 0, "**Oslo**", "10.00"], [5, 0, "Tokyo", "17.00"]].map(([t, m, by, k]) => ({ f: ur(t, m, 104), t: `${by}: ${k}` })) },
    `Fra Oslo til Tokyo er det 7 timer *fram*, og til New York 6 timer *tilbake*. (Dette gjelder om sommeren. I Norge stiller vi klokka en time fram i slutten av mars. Det gjør de ikke i Japan, så om vinteren er forskjellen 8 timer.)`,
    { eks: "Et fly går fra Oslo 13.00 og er framme i New York 15.30 lokal tid. Hvor lenge var det i lufta?", los: ["15.30 − 13.00 er 2 t 30 min. Men flyet krysser et helt hav, så det kan ikke stemme.", "Klokkene viser ulik tid. New York ligger 6 timer bak, så 15.30 der er 21.30 i Oslo.", "Fra 13.00 til 21.30 er det **8 t 30 min**."] },
    { visste: "Hver dag, året rundt, slippes det værballonger fra flere hundre steder i verden, omtrent samtidig. For at det skal gå, bruker alle den samme klokka, som heter UTC. Klokka 12 UTC er 14.00 i Norge om sommeren. Og ikke alle land har valgt hele timer: Når klokka er 10.00 i Oslo om sommeren, er den 13.45 i Nepal." },
    { snakk: "Tenk om hele verden brukte den samme klokka, så det var 12.00 overalt på likt. Hva ville blitt enklere? Hva ville blitt rart? Når ville du stått opp?" },
    { gjor: `Finn en ekte rutetabell for buss, tog, båt eller fly, på papir eller på nettet. Lag en reise med minst ett bytte:

1. Bestem hvor du skal, og når du senest må være framme.
2. Regn bakover. Hvilke avganger må du ta? Hvor lang tid har du på hvert bytte?
3. Hva skjer hvis den første er 10 minutter forsinket?

Lag tre spørsmål til rutetabellen din, og bytt med noen. Minst ett av dem skal ha svaret «ingen av turene».`, navn: "Reisebyrå" }
  ], oppg: [
    O(1, "Bruk togtabellen først i delkapitlet. a) Når er tur 2 på Elvebakken? b) Hvor lang tid bruker toget fra Byen til Moen? c) Hvor lenge er det mellom hver avgang?", "a) 07.56 b) 33 min c) 30 min"),
    O(1, "I dag er det onsdag. Hvilken ukedag er det på disse dagene? a) om 7 dager b) om 10 dager c) for 3 dager siden", "a) onsdag b) lørdag c) søndag"),
    O(2, "Hvor mange dager er det? a) fra 12. mai til 30. mai b) fra 25. juni til 4. juli c) fra 28. august til 10. oktober", "a) 18 b) 9 c) 43 (3 + 30 + 10)"),
    O(2, "Klokka er 10.00 i Oslo om sommeren. Bruk klokkene i delkapitlet. a) Hva er klokka i London når den er 15.20 i Oslo? b) Hva er klokka i Oslo når den er 20.00 i New York?", "a) 14.20 b) 02.00 neste dag"),
    O(3, "Kristoffer kommer til Elvebakken 07.50 og skal til Moen. a) Hvor lenge må Kristoffer vente? b) Når er toget framme? c) Toget er 8 minutter forsinket hele veien. Rekker Kristoffer bussen fra Moen 08.20?", "a) 6 min b) 08.15 c) Nei, toget er framme 08.23."),
    O(3, "Hvilken ukedag er det 100 dager etter en mandag?", "100 : 7 = 14 rest 2. Onsdag."),
    O(4, "Året har 365 dager, og 1. januar er en torsdag. Hvilke ukedager er disse datoene? a) 1. februar b) 31. desember", "a) 31 dager senere: 31 : 7 = 4 rest 3, så søndag. b) 364 dager senere: 364 : 7 = 52 rest 0, så torsdag."),
    O(4, "Finn feilen. «Kampen i Tokyo begynner 19.00 der. Tokyo er 7 timer foran oss, så den begynner 02.00 hos oss.»", "Når Tokyo er foran, er klokka mindre hos oss. 19 − 7 = 12.00 midt på dagen."),
    O(5, "Lag din egen rutetabell for en båt som går mellom fire øyer, A, B, C og D. Den bruker 12 minutter fra A til B, 25 fra B til C og 18 fra C til D, og ligger 3 minutter ved kai på B og C. Første tur går fra A 08.00, og så går det en ny hvert 45. minutt. a) Skriv avgangene for de tre første turene. b) Hvor mange båter trengs, når hver båt må snu og bruker like lang tid tilbake?", "a) Fra A: 08.00, 08.45 og 09.30. Fra B: 08.15, 09.00 og 09.45. Fra C: 08.43, 09.28 og 10.13. Framme på D: 09.01, 09.46 og 10.31. b) En tur tar 61 min hver vei, altså 122 min fram og tilbake. 122 : 45 er mer enn 2, så det trengs 3 båter.")
  ] },

  { navn: "Fuglekongen lander", ferd: [], km: "KM13269 KM13273", inn: [
    { les: "Loggbok, oppskytingsdagen", av: "Skrevet av Johanne, for det meste mens jeg løp", tekst: `**10.04** En knute måtte knytes på nytt, så vi ble fire minutter forsinket. Så slapp Tuva. Det var ingen lyd. Den bare gikk.

**10.24** 6000 meter. Vi ser den ikke lenger. Minus 32 ute, pluss 4 inne i boksen. Varmeputa virker.

**11.44** 30 000! Sander hoppet så høyt at han mistet kjeksen.

**11.47** Tallene sluttet å stige. 30 900. Så 28 000. Så 25 000. Ballongen har sprukket, akkurat som den skal.

**12.38** Posisjonen står stille. Mei fant ruta på kartet. *Jorde.*

**14.10** Den lå midt på en åker, helt hel. Ved siden av sto en traktor og en bonde. «Den der kom rett ned foran meg,» sa bonden. «Er det dere som eier den?» Det var det.

**15.30** Vi har sett på bildene. På bilde nummer 21 er himmelen svart. Nederst er det en tynn, blå strek, og den er bøyd. Ingen sa noe på en stund.` },
    `Nå skal du bruke alt på en gang. Dette er høyden gjennom hele turen:`,
    { f: turen(), t: "Hver prikk er en måling." },
    { eks: "Hvor lenge var Fuglekongen i lufta? Stemte det med planen på 100 minutter opp og 50 ned?", f: tidshopp(["10.04", "56 min", "11.00", "1 time", "12.00", "38 min", "12.38"], { alt: "Tidslinje fra 10.04 til 12.38 med hopp på 56 minutter, 1 time og 38 minutter" }), los: ["56 min + 1 t + 38 min = 1 t 94 min = **2 t 34 min**, altså 154 minutter.", "Opp: fra 10.04 til 11.47 er 1 t 43 min = 103 min. Ned: 154 − 103 = 51 min.", "Planen var 150 minutter. Den bommet med bare 4."] },
    { eks: "Hvor høyt kom den over målet, og hvor mange prosent er det?", los: ["103 minutter · 300 meter = 30 900 meter. Målet var 30 000, så den kom 900 meter over.", `${M("\\frac{900}{30\\,000}=\\frac{9}{300}=\\frac{3}{100}")}`, "Den kom **3 %** høyere enn målet."] },
    { regel: `1. Skriv opp det du **vet**, med enhet. Skriv hva du skal **finne**.
2. Lag en skisse: stang, tidslinje, tabell eller tegning.
3. Ta **ett steg om gangen**, og skriv hva hvert svar betyr.
4. Er svaret rimelig? Prøv en annen vei hvis du kan.`, navn: "Når oppgaven har mange steg" },
    { feil: "«Hvor fort falt den i snitt? 30 900 meter på 154 minutter: ca. 200 meter i minuttet.»", rett: "154 minutter er *hele* turen. Den falt bare de siste 51. 30 900 : 51 er omtrent **600** meter i minuttet. Det er tallene som hører til spørsmålet, du skal bruke, ikke de som står nærmest." },
    { eks: "Bruk diagrammet: Falt den like fort hele veien?", los: ["Fra minutt 110 til 120 falt den fra 22 000 til 13 500: 8500 meter på ti minutter.", "Fra minutt 140 til 150 falt den fra 4300 til 1100: bare 3200 meter på ti minutter.", "Nei. Høyt oppe er det nesten ingen luft som bremser fallskjermen. Jo lenger ned den kommer, desto tykkere er lufta, og desto **saktere** går det. Du ser det på kurven: Den blir slakere."] },
    { visste: "I oktober 2012 hoppet østerrikeren Felix Baumgartner ut fra en kapsel under en heliumballong, nesten 39 000 meter over bakken. Han falt i over fire minutter før han løste ut fallskjermen. I den tynne lufta der oppe ble farten større enn lydens: over 1300 kilometer i timen. Så ble lufta tykkere, og da gikk det saktere og saktere, akkurat som for Fuglekongen." },
    { gjor: `Å slippe en ekte værballong er ikke noe du kan gjøre på egen hånd. Den skal opp der flyene går, så voksne må søke om lov og ha ansvaret. Men du kan lage en ferd i mindre størrelse: en fallskjerm til et kokt egg, en båt av melkekartonger, en drage, en robotbane på gulvet.

Lag en plan der du bruker minst fem kapitler fra denne boka. Hva må måles? Hva koster det? Hvor lang tid tar det? Hva kan gå galt, og hvor sannsynlig er det? Skriv loggbok underveis.

Når du er ferdig: Hva bommet du mest på? Det er det beste stedet å begynne neste gang.`, navn: "Din egen ferd" },
    { tenk: "**Siste sjekkpunkt.** Kameraet tok det første bildet ved start, og så ett hvert femte minutt. a) Hvor høyt var Fuglekongen da bilde nummer 21 ble tatt? b) Den var høyest etter 103 minutter. Hvorfor finnes det ikke noe bilde fra toppen? c) Hvordan måtte Idris ha endret programmet for å være sikker på å få det?", svar: "a) Bilde nummer 21 kommer etter 20 mellomrom: 20 · 5 = 100 minutter. 100 · 300 = 30 000 meter. b) Bildene ble tatt etter 100 og 105 minutter, og 103 ligger mellom dem. c) For eksempel ta bilde hvert minutt når høyden er over 29 000: et vilkår (if) inne i løkka." }
  ], oppg: [
    O(1, "Fuglekongen veide: boks 296 g, kamera 180 g, datamaskin 120 g, batterier 240 g, radiosender 90 g, fallskjerm 150 g, snor og kroker 120 g. a) Hvor mye ble det til sammen? b) Hvor langt var det fra grensa på 1200 g? c) En ekte fuglekonge veier omtrent 6 gram. Omtrent hvor mange av dem veier like mye?", "a) 1196 g b) 4 g c) omtrent 200"),
    O(1, "På bakken var det 6 grader. På det kaldeste var det −57 grader. a) Hvor stor var forskjellen? b) Inne i boksen var det aldri kaldere enn −8. Hvor mye varmere var det enn ute på det kaldeste?", "a) 63 grader b) 49 grader"),
    O(2, `Batteriene var fulle ved start og hadde 60 % igjen da laget fant boksen. a) Hvor mange prosent var brukt? b) Skriv det som en brøk, så enkel som mulig. c) Laget åpnet ti pakker kjeks på turen og spiste opp ${fr(4, 5)} av dem. Hvor mange pakker var igjen?`, `a) 40 % b) ${fr(2, 5)} c) 2 pakker`),
    O(2, "Hvor høyt var Fuglekongen på disse tidspunktene? a) 10.14 b) 10.54 c) 11.34", "Den startet 10.04 og steg 300 m i minuttet. a) 10 min: 3000 m b) 50 min: 15 000 m c) 90 min: 27 000 m"),
    O(3, `Av de 30 første bildene var ${fr(2, 3)} gode og ${fr(1, 6)} uskarpe. Resten viste bare skyer. a) Hvor mange var det av hver? b) Hvor stor del viste skyer? c) Du trekker ett av de 30 tilfeldig. Hva er sannsynligheten for at det *ikke* er godt?`, `a) 20 gode, 5 uskarpe og 5 med skyer b) ${fr(1, 6)} c) ${M("\\frac{10}{30}=\\frac{1}{3}")}`),
    O(3, "Laget har 500 kr igjen. Pizza koster 115 kr, og de kjøper også saft til 40 kr. a) Skriv en likning, og finn ut hvor mange pizzaer de får. b) Hver pizza deles i 8 biter, og de er 6 personer. Hvor mange biter får hver, og hvor mange blir til overs?", "a) 115x + 40 = 500, 115x = 460, x = 4 b) 32 : 6 = 5 rest 2"),
    O(4, "Radioen sendte posisjonen hvert 10. sekund i hele turen på 154 minutter. a) Omtrent hvor mange meldinger ble det? b) En firedel kom aldri fram. Hvor mange kom fram?", "a) 6 i minuttet: 6 · 154 = 924 b) 924 : 4 = 231 ble borte, og 693 kom fram."),
    O(4, "Finn feilen i programmet. Det skulle skrive «Over målet!» når høyden var mer enn 30 000, og «Ikke ennå» ellers. Hva skriver det når høyden er 30 900?", "Tegnet er snudd. Med 30 900 er vilkåret usant, så det skriver «Ikke ennå». Riktig: if hoyde > 30000:", { f: F.kode(["if hoyde < 30000:", "    print(\"Over målet!\")", "else:", "    print(\"Ikke ennå\")"]) }),
    O(5, "Neste år vil laget til 36 000 meter. Den nye ballongen stiger 400 meter i minuttet, veier 1000 g, skal løfte 1400 g og trenger 800 g ekstra løft. a) Hvor lang tid bruker den opp? b) Hvor mange liter helium trengs, når en liter løfter omtrent ett gram? c) Gassen koster 1 kr literen og ballongen 2500 kr. Hvor mange må kjøpe billett til 30 kr på en kinokveld for å betale begge deler, når popkornet koster 150 kr?", "a) 36 000 : 400 = 90 min b) 1000 + 1400 + 800 = 3200 liter c) 3200 + 2500 + 150 = 5850 kr. 5850 : 30 = 195 personer."),
    O(5, "Lag et eget sjekkpunkt til Fuglekongen. Oppgaven skal bruke tall fra boka og stoff fra minst tre kapitler, og den skal ha akkurat ett riktig svar. Skriv løsning med alle stegene.", "Forskjellige svar. La noen andre løse den. Hvis de får noe annet enn deg, må dere finne ut hvem som har rett.", { linjer: 6 })
  ] }
  ],
  sam: [
    "En time er 60 minutter. **Hopp** på en tidslinje, og bruk de hele timene som steiner.",
    "Skal du finne når noe må begynne, går du **bakover** fra slutten.",
    "0,25 t = 15 min, 0,5 t = 30 min, 0,75 t = 45 min, 0,1 t = 6 min.",
    "Rutetabell: Finn **ankomsten** du trenger først, og så avgangen i samme kolonne.",
    "Ukedager: Del antall dager på 7 og se på **resten**.",
    "Tidssoner: Østover er klokka mer, vestover er den mindre."
  ] }
])];
}
