/* Fysikk 1, kapittel 7. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 7 ---------- */
const stromloop = () => fig(640, 232, R(0, 0, 640, 164, "#eef4fa", 0, 0) + strek("M0 61H640", S, 3) + strek("M0 164H640", "#5b5048", 7) + G(150, 160, 1.42, lok()) + pil(40, 38, 140, 38, ROD, 4) + pil(188, 38, 288, 38, ROD, 4) + TX(300, 44, "720 A", { s: 20, a: "start", f: ROD }) + TX(628, 90, "ledningen: 15 000 V", { s: 18, a: "end" }) + pil(330, 190, 230, 190, ROD, 4) + pil(180, 190, 80, 190, ROD, 4) + TX(344, 196, "720 A tilbake i skinnene: 0 V", { s: 18, a: "start" }) + TX(320, 226, "10,8 megawatt imellom", { s: 18, v: 500 }), "Et lokomotiv under kontaktledningen. 720 ampere går i ledningen på 15 000 volt, ned gjennom lokomotivet og tilbake i skinnene på 0 volt");
const trapp = () => { const X = [70, 170, 250, 370, 430, 560, 610], Y = v => 232 - v * 14, d = `M${X[0]} ${Y(0)}V${Y(12)}H${X[2]}L${X[3]} ${Y(8)}H${X[4]}L${X[5]} ${Y(0)}H${X[6]}`; return fig(640, 286, [0, 4, 8, 12].map(v => strek(`M56 ${Y(v)}H630`, S, 1, 'opacity=".2"') + TX(48, Y(v) + 6, String(v), { s: 17, a: "end", v: 500 })).join("") + strek(d, BLA, 4.5) + TX(4, 20, "spenning mot jord (V)", { s: 17.5, a: "start" }) + pil(92, Y(0) - 6, 92, Y(12) + 14, GRONN, 3.6) + TX(104, Y(5.5), "batteriet:\n12 V opp", { s: 18, a: "start", f: GRONN, halo: "#fff" }) + TX(X[3] - 4, Y(10.9), "20 Ω: 4,0 V ned", { s: 18, a: "start", f: "#b35c1e", halo: "#fff" }) + TX(X[4] + 78, Y(5.6), "40 Ω:\n8,0 V ned", { s: 18, a: "start", f: "#b35c1e", halo: "#fff" }) + TX(340, 272, "én runde i kretsen, 0,20 A hele veien", { s: 18, v: 500 }), "Spenningen i en seriekrets. Batteriet løfter 12 volt, en motstand på 20 ohm senker 4 volt og en på 40 ohm senker 8 volt, så vi er tilbake på null"); };
const uigraf = () => diagram({ b: 580, h: 350, x: [0, 6, 1], y: [0, 100, 20], xn: "spenning (V)", yn: "strøm (mA)", serier: [{ p: [[0, 0], [6, 27.7]], f: BLA, w: 2.6 }, { p: [[1, 4.6], [2, 9.2], [3, 13.9], [4, 18.4], [5, 23.1], [6, 27.6]], linje: false, punkt: true, f: BLA, navn: "motstand: 4,61 mA/V", sted: [4.1, 6], a: "middle" }, { p: pkt(u => 100 * Math.pow(u / 6, .55), 0, 6, 60), f: ROD, w: 2.6 }, { p: [[1, 37], [2, 55], [3, 68], [4, 80], [5, 90], [6, 100]], linje: false, punkt: true, f: ROD, navn: "lyspære", sted: [3.6, 62], a: "start" }], alt: "Strøm mot spenning. Målingene for motstanden ligger på en rett linje gjennom origo. For lyspæra bøyer kurven av og blir slakere" });
const tapstolper = () => stolper([["15 kV", 4.8, "#d0604c", "4,8 % (720 A)"], ["25 kV", 1.73, "#e07b2c", "1,7 % (432 A)"], ["132 kV", .062, "#eeb43a", "0,06 % (82 A)"]], { topp: "Tapt i 1,0 Ω når 10,8 MW skal fram", L: 90, maksX: 7, alt: "Tapet i en ledning på 1 ohm når 10,8 megawatt skal fram. Ved 15 kilovolt 4,8 prosent, ved 25 kilovolt 1,7 prosent og ved 132 kilovolt 0,06 prosent" });
const totog = () => { const v = -7; return fig(640, 270, `<g transform="translate(0 -60)">` + R(0, 60, 640, 270, "#eef4fa", 0, 0) + P("M0 250L640 172V330H0Z", "#c9b79f", 0) + strek("M0 250L640 172", "#5b5048", 6) + strek("M0 190L640 112", S, 3) + G(14, 246, .82, `<g transform="translate(332 0) scale(-1 1)">` + lok() + `<g transform="translate(229 0)">${vogn({ last: false })}</g></g>`, v) + G(372, 202, .82, lok() + `<g transform="translate(229 0)">${vogn({ last: true })}</g>`, v) + pil(420, 122, 230, 145, ROD, 5) + TX(320, 116, "strømmen", { s: 19, f: ROD }) + TX(16, 292, "tomt på vei opp\ntar 4,1 MW: 273 A", { s: 18.5, a: "start" }) + TX(624, 262, "lastet på vei ned\ngir 4,0 MW: 265 A", { s: 18.5, a: "end" }) + "</g>", "To tog under samme ledning i en bakke. Det lastede toget på vei ned gir 4,0 megawatt, 265 ampere, og det tomme på vei opp tar 4,1 megawatt, 273 ampere"); };
const samfig7 = () => samfig([
  { t: "Tre størrelser", f: "#e7eff7", u: TX(16, 72, "strøm: I = Q : t (A)", { s: 18, a: "start" }) + TX(16, 106, "spenning: U = W : Q (V)", { s: 18, a: "start" }) + TX(16, 140, "resistans: R = U : I (Ω)", { s: 18, a: "start" }) },
  { t: "To lover", f: "#e7eff7", u: TX(16, 72, "i et knutepunkt: inn = ut", { s: 18, a: "start", v: 500 }) + TX(16, 106, "rundt en krets:", { s: 18, a: "start", v: 500 }) + TX(16, 130, "opp = ned", { s: 18, a: "start", v: 500 }) },
  { t: "Serie og parallell", f: "#fbf0d8", u: TX(16, 72, "serie: samme strøm", { s: 18, a: "start", v: 500 }) + TX(16, 98, "R = R_1 + R_2", { s: 18, a: "start" }) + TX(16, 130, "parallell: samme spenning", { s: 18, a: "start", v: 500 }) },
  { t: "Effekt", f: "#fbf0d8", u: TX(16, 72, "P = U · I", { s: 19, a: "start" }) + TX(16, 106, "tap i ledning: R · I²", { s: 18, a: "start" }) + TX(16, 140, "høy spenning gir lite tap", { s: 18, a: "start", v: 500 }) }
], "Fire ruter: strøm, spenning og resistans, Kirchhoffs to lover, serie- og parallellkobling, og effekt");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Elektriske kretser", f: stromloop(),
  laer: ["forklare hva ladning, strøm og spenning er, og hvordan de henger sammen med energi", "regne på serie- og parallellkoblinger med Kirchhoffs lover og Ohms lov", "måle resistansen til en komponent og avgjøre om den følger Ohms lov", "regne ut effekt, energibruk og tap i ledninger", "forklare hvorfor strøm sendes med høy spenning"],
  inn: [
    `I kapittel 6 sa vi at bremsen «sender strøm tilbake til ledningen». Det gikk litt fort. Hva er det egentlig som sendes? Ledningen er en kobbertråd, og den er like tung etterpå som før. Ingenting har kommet ut av den, og ingenting har gått inn.

Likevel går det 10,8 megawatt fra tråden til toget. Det er like mye som 5000 vannkokere på en gang. Hvordan kommer det seg gjennom en ledning?`
  ],
  del: [
  { navn: "Ladning og spenning", ferd: ["fy1-ladning"], antall: [1, 1, 1, 1, 1], inn: [
    `Når toget trekker for fullt, passerer $4{,}5 \\cdot 10^{21}$ elektroner gjennom ledningen hvert eneste sekund. Hvor fort går de? Omtrent en halv millimeter i sekundet. En snegle ville vunnet.

### Ladning

Noen partikler har en egenskap som får dem til å trekke på hverandre eller skyve hverandre fra seg. Vi kaller den **ladning**, og det finnes to slag, positiv og negativ. Like slag frastøter hverandre, ulike slag tiltrekker.`,
    { f: F.ladning(2, -1, { avstand: 130 }), t: "Kreftene er like store og motsatt rettet, også når ladningene er ulike. Newtons tredje lov gjelder her også." },
    `Enheten er **coulomb** (C). Den minste ladningen man finner alene, er **elementærladningen** $e = 1{,}60 \\cdot 10^{-19}\\text{ C}$. Et proton har $+e$ og et elektron $-e$. Nøyaktig like mye, så et vanlig atom er nøytralt.

**Ladning er bevart.** Den kan flyttes, men aldri lages eller bli borte. Når du drar en genser over hodet og det knitrer, har elektroner flyttet seg fra det ene til det andre. Ingen nye er kommet til.

### Strøm

I et metall sitter de fleste elektronene fast i hvert sitt atom, men noen få er felles for alle og kan drive fritt. Dytter noe dem samme vei, får vi en **elektrisk strøm**.`,
    { f: F.bilde("leder", { navn: true }), t: "Strømretningen ble bestemt før noen visste om elektroner. Den er satt fra pluss til minus, motsatt av veien elektronene går." },
    { regel: "**Strøm** er ladning per tid:\n\n$$I = \\frac{Q}{t}$$\n\nEnheten er ampere: $1\\text{ A} = 1\\text{ C/s}$.", navn: "Strøm" },
    `Hvorfor lyser lampa med en gang når elektronene er så trege? Fordi ledningen er full av dem fra før. Tenk på en hageslange full av vann: Når du åpner krana, kommer det vann ut i den andre enden straks, men det er ikke det vannet som nettopp kom fra krana. Dyttet går gjennom slangen nesten med en gang. Vannet selv bruker lengre tid.

### Spenning

Så hva er det som når fram, hvis det ikke er elektronene? Det er *energien*. Batteriet eller kraftverket gjør et arbeid på ladningene, og ladningene gjør et like stort arbeid i lampa eller motoren.`,
    { regel: "**Spenning** er energi per ladning:\n\n$$U = \\frac{W}{Q}$$\n\nEnheten er volt: $1\\text{ V} = 1\\text{ J/C}$.", navn: "Spenning" },
    `En coulomb som går gjennom et batteri på 1,5 V, får 1,5 J. En coulomb i ledningen over toget bærer 15 000 J. Det er samme slags ladning, bare med ti tusen ganger så mye energi hver.

Spenning er alltid en forskjell *mellom to punkter*, akkurat som høydeforskjell. Det gir ingen mening å si hvor høyt et fjell er uten å si hva du måler fra. For toget måles spenningen mellom ledningen og skinnene. En fugl som sitter på ledningen, klarer seg fint, for begge føttene har 15 000 V. Det er ingen forskjell mellom dem.

Et menneske som klatrer opp på en vogn, står derimot på skinnene og nærmer seg ledningen. Da er forskjellen 15 000 V, og strømmen slår gjennom lufta *før* man rekker å ta på noe. Slik er flere ungdommer blitt drept og hardt skadd, også i Norge. Klatre aldri på togvogner, heller ikke på dem som står stille.`,
    { eks: "Et AA-batteri er merket 1,5 V og 2500 mAh. Hvor mye ladning, energi og hvor mange elektroner kan det sende gjennom kretsen?", navn: "Hva står det på batteriet?", los: [
      "**Hva er mAh?** Milliampere ganger timer er strøm ganger tid, altså *ladning*: $Q = 2{,}5\\text{ A} \\cdot 3600\\text{ s} = 9{,}0 \\cdot 10^{3}\\text{ C}$.",
      "**Energi:** $W = UQ = 1{,}5 \\cdot 9000\\text{ J} = 13{,}5\\text{ kJ}$.",
      "**Elektroner:** $\\frac{9000}{1{,}60 \\cdot 10^{-19}} = 5{,}6 \\cdot 10^{22}$.",
      "**Rimelig?** 13,5 kJ løfter en person på 70 kg omtrent 20 m opp. Ikke dårlig av noe du kan holde mellom to fingrer. Men elektronene var *ikke* lagret i batteriet. De lå i ledningen hele tida. Batteriet er en pumpe, ikke en tank."] },
    `### Å måle

Spenning er en forskjell mellom to punkter, så **voltmeteret** kobles *utenpå* det du måler, i parallell. Strøm går *gjennom* noe, så **amperemeteret** må settes inn i kretsen, i serie.`,
    { f: F.krets({ serie: ["amperemeter", { t: "paere", r: 60, navn: "", volt: true }], spenning: 6 }), t: "Voltmeteret slipper nesten ingen strøm gjennom seg. Amperemeteret slipper alt gjennom." },
    { feil: "Å koble amperemeteret rett over polene på et batteri «for å måle strømmen i batteriet».", rett: "Amperemeteret har nesten ingen resistans. Da blir strømmen svært stor, ledningene blir varme, og sikringen i instrumentet ryker. Det skal alltid stå noe annet i kretsen også." },
    { tenk: "En fugl sitter trygt på ledningen over toget. Hvorfor er det livsfarlig hvis vingen samtidig kommer borti stolpen, som står i bakken?", svar: "Da er det 15 000 V mellom vingen og føttene, for stolpen har samme spenning som bakken. Så lenge begge føttene er på ledningen, er forskjellen nesten null, og da går det nesten ingen strøm gjennom fuglen. Det er alltid forskjellen mellom to punkter som teller." },
    { visste: "I stikkontakten og over jernbanen er det **vekselstrøm**: Dyttet går fram og tilbake hele tida, 50 ganger i sekundet hjemme og 16,7 ganger på de norske togene. Elektronene rister med, men bare noen tusendels millimeter. Elektronene i ledningen over deg kommer altså aldri til toget. Reglene i dette kapitlet gjelder likevel, når 230 V og 15 kV er det som kalles effektivverdier.", navn: "Fram og tilbake" }
  ], oppg: [
    { grad: 2, sp: "En mobil lades med 2,0 A i 1,5 timer på 5,0 V. Finn ladningen og energien. Gjør om energien til wattimer.", svar: "$Q = 2{,}0 \\cdot 5400 = 1{,}1 \\cdot 10^4$ C\n$W = 5{,}0 \\cdot 10\\,800 = 54$ kJ $= 15$ Wh" },
    { grad: 3, sp: "I en ledning på 1,0 cm² er det $8{,}5 \\cdot 10^{28}$ frie elektroner per kubikkmeter. Strømmen er 720 A. Vis at elektronene driver med omtrent 0,5 mm/s. (Tegn en bit av ledningen, og spør hvor mye ladning som ligger i den.)", svar: "En bit med lengden $v \\cdot 1\\text{ s}$ inneholder ladningen som passerer på ett sekund, 720 C.\nVolumet er $1{,}0 \\cdot 10^{-4}v$, så den inneholder $8{,}5 \\cdot 10^{24}v$ elektroner.\nLadningen er $1{,}36 \\cdot 10^{6}v$.\n$v = \\frac{720}{1{,}36 \\cdot 10^6} = 5{,}3 \\cdot 10^{-4}$ m/s" },
    { grad: 4, sp: "En klassekamerat sier: «Strømmen er størst nærmest plusspolen, for der er den ikke brukt opp ennå.» Hvilken bevaringslov bryter det med? Foreslå en måling som avgjør saken, og forklar hva klassekameraten kan ha blandet strøm sammen med.", svar: "Bevaring av ladning. Var strømmen mindre etter lampa, ville det hope seg opp ladning i den, mer og mer for hvert sekund.\nMål strømmen med amperemeteret på begge sider av lampa. Den er lik.\nTrolig er strøm blandet med energi. Energien *er* levert i lampa, og spenningen måler nettopp det." },
    { grad: 5, sp: "Bruk analogien mellom en elektrisk krets og et rørsystem med pumpe og vann. Lag en tabell med hva som svarer til batteri, ledning, strøm, spenning og lampe. Finn to steder der bildet *svikter*, og vurder om det er verdt å bruke likevel.", svar: "Pumpe – batteri, rør – ledning, liter per sekund – strøm, trykkforskjell – spenning, turbin – lampe.\nSvikter: Kutter du et rør, renner vannet ut, men kutter du en ledning, stopper strømmen. Vann kan stå stille i et rør med trykk, og man kan se det; ladningene i en ledning må ha en lukket krets. Ladninger finnes i to slag, vann bare i ett.\nBildet er nyttig fordi det viser at strømmen er den samme rundt hele kretsen, og at det er energi som leveres. Det må forlates når man skal forklare krefter mellom ladninger." }
  ] },
  { navn: "Kretser", ferd: ["fy1-kretser"], antall: [1, 1, 1, 1, 1], inn: [
    `Skru ut en pære i en gammeldags lyslenke, og alle de andre slukner. Skru ut en pære på kjøkkenet, og resten av huset lyser som før. Begge steder er det mange lamper på samme strømkilde. Forskjellen er hvordan de er koblet.

### Resistans

Elektronene som driver gjennom et metall, støter hele tida mot atomene og gir fra seg energi. Hvor mye spenning som må til for å drive en bestemt strøm, kaller vi **resistansen**:

$$R = \\frac{U}{I} \\qquad \\text{eller} \\qquad U = R \\cdot I$$

Enheten er ohm: $1\\text{ Ω} = 1\\text{ V/A}$. Er $R$ den samme uansett spenning, følger komponenten **Ohms lov**. Det gjør metaller så lenge temperaturen er konstant. Mye annet gjør det ikke, og Ohms lov er derfor mer en beskrivelse av noen stoffer enn en naturlov.

### To lover som gjelder i alle kretsene

De to neste er derimot bevaringslover, funnet i 1845 av Gustav Kirchhoff, en student på 21 år:

- **Kirchhoffs første lov:** I et knutepunkt er strømmen inn lik strømmen ut. (Ladning er bevart.)
- **Kirchhoffs andre lov:** Går du en runde i kretsen, er spenningen du får i kilden, lik summen av spenningene du mister underveis. (Energi er bevart.)

Den andre er lettest å se hvis du tenker på spenning som høyde. Batteriet er heisen. Motstandene er trappene ned.`,
    { f: F.krets({ serie: [{ t: "motstand", r: 20, navn: "R1" }, { t: "motstand", r: 40, navn: "R2" }], spenning: 12 }), t: "To motstander i serie. Det er bare én vei å gå." },
    { f: trapp(), t: "Samme krets sett som et landskap. Er du tilbake der du startet, er du like høyt som før." },
    `### Serie

I en **seriekobling** er strømmen den samme overalt, for det finnes ingen knutepunkter. Spenningene legges sammen: $U = R_1I + R_2I = (R_1 + R_2)I$. For batteriet virker det altså som én motstand med

$$R = R_1 + R_2$$

Her er $R = 60\\text{ Ω}$, strømmen $\\frac{12}{60}\\text{ A} = 0{,}20\\text{ A}$, og spenningene 4,0 V og 8,0 V. Den største motstanden får den største delen av spenningen.

### Parallell

I en **parallellkobling** er begge ender av alle grenene koblet til de samme to punktene. Da er *spenningen* den samme over alle, og strømmene legges sammen.`,
    { f: F.krets({ parallell: [{ t: "motstand", r: 20, navn: "R1" }, { t: "motstand", r: 30, navn: "R2" }], spenning: 12 }), t: "To motstander i parallell. Strømmen deler seg i det ene knutepunktet og samles i det andre." },
    `Kirchhoffs første lov gir $I = \\frac{U}{R_1} + \\frac{U}{R_2}$. Deler vi på $U$, står det

$$\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}$$

Med 20 Ω og 30 Ω blir $\\frac{1}{R} = \\frac{3 + 2}{60} = \\frac{1}{12}$, så $R = 12\\text{ Ω}$ og strømmen 1,0 A. Kontroll: 0,60 A i den ene grenen og 0,40 A i den andre.

Den samlede resistansen er *mindre* enn den minste av dem. Det virker rart til du tenker på en butikk: Åpner de en kasse til, går køen fortere, også når den nye kassa er treg.

I huset ditt er alt koblet i parallell. Hver kontakt har 230 V, uansett hva som ellers står på. Det samme gjelder togene: Hvert lokomotiv er en gren mellom ledningen og skinnene.`,
    { eks: "En krets har 8,0 Ω i serie med en parallellkobling av 20 Ω og 30 Ω. Batteriet gir 10 V. Finn strømmen gjennom hver motstand.", navn: "Inn og ut igjen", f: F.krets({ serie: [{ t: "motstand", r: 8, navn: "R1" }, { parallell: [{ t: "motstand", r: 20, navn: "R2" }, { t: "motstand", r: 30, navn: "R3" }] }], spenning: 10 }), los: [
      "**Slå sammen innenfra:** Parallellen er 12 Ω. Med 8,0 Ω i serie blir det 20 Ω.",
      "**Hele strømmen:** $I = \\frac{10}{20}\\text{ A} = 0{,}50\\text{ A}$. Den går gjennom $R_1$.",
      "**Gå ut igjen:** $R_1$ tar $8{,}0 \\cdot 0{,}50 = 4{,}0\\text{ V}$. Da er det 6,0 V igjen til parallellen.",
      "**Grenene:** $\\frac{6{,}0}{20} = 0{,}30\\text{ A}$ og $\\frac{6{,}0}{30} = 0{,}20\\text{ A}$.",
      "**Rimelig?** $0{,}30 + 0{,}20 = 0{,}50$, så knutepunktet stemmer. Spenningene: $4{,}0 + 6{,}0 = 10$. Begge lovene er oppfylt, og da *er* svaret riktig."] },
    { feil: "Å bruke $U = 10$ V sammen med $R = 20$ Ω og få 0,50 A gjennom $R_2$.", rett: "$U$, $R$ og $I$ må gjelde for *samme* del. Over $R_2$ er det bare 6,0 V." },
    `### Måle i stedet for å slå opp

Følger en komponent Ohms lov? Det kan bare en måling avgjøre.`,
    { gjor: "**Utstyr:** en spenningskilde på 0–6 V likestrøm (eller fire AA-batterier i holder), to multimetre, en motstand merket 220 Ω, en liten lyspære for 6 V (0,1 A), ledninger.\n\n**Slik gjør dere (på skolen, med lærer):**\n\n1. Koble amperemeter og motstand i serie, og voltmeter over motstanden. Vis koblingen til en annen *før* dere slår på.\n2. Mål strømmen ved 1, 2, 3, 4, 5 og 6 V.\n3. Bytt motstanden med lyspæra, og gjenta.\n4. Tegn strøm mot spenning for begge i samme graf.\n\n**Risiko:** liten under 6 V, men en kortslutning gir varme ledninger. Bruk aldri strøm fra stikkontakten til forsøk. 220 Ω ved 6 V gir 0,16 W, og det tåler en vanlig motstand.", navn: "Forsøk: følger den Ohms lov?" },
    `Figuren under viser en måleserie. For motstanden ligger punktene på en rett linje gjennom origo, og stigningstallet er $\\frac{I}{U} = \\frac{1}{R}$. Det gir

$$R = \\frac{1}{4{,}61 \\cdot 10^{-3}\\text{ A/V}} = 217\\text{ Ω}$$

Med 2 % samlet usikkerhet i instrumentene er det $217 \\pm 4\\text{ Ω}$. Merkingen sier 220 Ω ± 5 %, altså 209–231, så de to er enige. Legg merke til at *vår* måling har den minste usikkerheten.

Lyspæra er annerledes. Ved 1 V er $\\frac{U}{I} = 27\\text{ Ω}$, ved 6 V er det 60 Ω. Tråden er blitt over to tusen grader varm, atomene rister mer, og elektronene støter oftere. Den følger ikke Ohms lov, men *definisjonen* $R = \\frac{U}{I}$ gjelder like fullt. Man må bare si ved hvilken spenning.`,
    { f: uigraf(), t: "Måleserie laget for boka. For motstanden er strømmen 4,6, 9,2, 13,9, 18,4, 23,1 og 27,6 mA." },
    { visste: "At resistansen i metall øker med temperaturen, er selve prinsippet i mange elektriske termometre. Et tynt platinaspor på 100 Ω ved 0 °C øker med omtrent 0,39 Ω for hver grad. Man måler strøm og leser av temperatur.", navn: "Tråden som termometer" }
  ], oppg: [
    { grad: 2, sp: "Tre motstander på 6,0 Ω kobles først i serie, så i parallell. Finn den samlede resistansen i begge tilfeller. Hvilken av koblingene trekker mest strøm fra et batteri, og hvor mange ganger så mye?", svar: "Serie: 18 Ω. Parallell: 2,0 Ω.\nParallellen trekker ni ganger så mye." },
    { grad: 3, sp: "Et batteri er merket 9,0 V. Kobler du til en lampe på 20 Ω, måler du bare 8,0 V over polene. Forklar det ved å tenke deg at batteriet har en liten motstand inni seg. Hvor stor er den?", svar: "Strømmen er $\\frac{8{,}0}{20} = 0{,}40$ A. Da er 1,0 V «borte» inne i batteriet.\n$R_{\\text{indre}} = \\frac{1{,}0}{0{,}40} = 2{,}5$ Ω\nI et gammelt batteri er den indre resistansen større. Derfor kan et flatt batteri vise nesten 9 V når ingenting er koblet til." },
    { grad: 4, sp: "Vis at to like motstander i parallell har halvparten av resistansen til én, og at $n$ like har $\\frac{R}{n}$. Bruk det til å forklare hvorfor en tykk ledning leder bedre enn en tynn.", svar: "$\\frac{1}{R_{\\text{tot}}} = \\frac{1}{R} + \\frac{1}{R} = \\frac{2}{R}$, så $R_{\\text{tot}} = \\frac{R}{2}$. Med $n$ like ledd blir det $\\frac{n}{R}$, og $R_{\\text{tot}} = \\frac{R}{n}$.\nEn ledning med dobbelt så stort tverrsnitt er som to like ledninger ved siden av hverandre, i parallell. Resistansen halveres." },
    { grad: 5, sp: "Du har en boks med to kontakter på utsiden. Inni er det enten én motstand, to i serie, to i parallell eller en lyspære. Du har et batteri, en variabel spenningskilde og to multimetre, men får ikke åpne boksen. Hva kan du finne ut, og hva er umulig å avgjøre? Hva sier det om modeller?", svar: "Mål $I$ for flere spenninger. Er grafen rett, er det motstander; bøyer den av, er det trolig en lyspære.\nEn 40 Ω motstand, to på 20 Ω i serie og to på 80 Ω i parallell gir nøyaktig samme graf. Fra utsiden er de umulige å skille.\nTo ulike modeller kan passe like godt med alle målinger. Man velger da den enkleste, men må ikke påstå at det er slik det ser ut inni." }
  ] },
  { navn: "Elektrisk effekt", ferd: ["fy1-effekt"], antall: [1, 1, 1, 1, 1], inn: [
    `En hårføner og en fryser bruker omtrent like mye energi, hvis føneren går et kvarter hver dag og fryseren går hele døgnet. Bare den ene kan få sikringen til å ryke. Det er ikke energien som avgjør det, men hvor fort den kommer.

### Spenning ganger strøm

Spenningen forteller hvor mye energi hver coulomb leverer. Strømmen forteller hvor mange coulomb som kommer hvert sekund. Ganger vi de to, får vi energi per sekund:

$$P = \\frac{W}{t} = \\frac{QU}{t} = U \\cdot I$$

Setter vi inn $U = RI$, får vi to former til:`,
    { regel: "$$P = UI \\qquad P = RI^2 \\qquad P = \\frac{U^2}{R}$$\n\nDen første gjelder alltid. De to andre gjelder når alt blir til varme i en motstand.", navn: "Elektrisk effekt" },
    `De to siste ser ut til å si imot hverandre. Gir stor resistans stor eller liten effekt? Det kommer an på hva som holdes fast. I *parallell* er spenningen gitt, og $\\frac{U^2}{R}$ sier at den *minste* motstanden får størst effekt. I *serie* er strømmen gitt, og $RI^2$ sier det motsatte.`,
    { tenk: "En vannkoker på 2200 W og en leselampe på 5 W er begge laget for 230 V. Hvilken har størst resistans?", svar: "Lampa. $R = \\frac{U^2}{P}$ gir 24 Ω for kokeren og over 10 kΩ for lampa. Det som skal gi mye varme, må slippe mye strøm gjennom." },
    `### Når det blir mørkt

Alle kontaktene på en **kurs** får strømmen gjennom de samme to ledningene inne i veggen. Blir strømmen for stor, blir ledningene varme, og da kan det begynne å brenne. **Sikringen** bryter kretsen før det skjer.`,
    { f: F.bilde("sikring", { navn: true }), t: "Hver kurs har sin egen sikring. Jordfeilautomaten bryter også når strøm lekker ut til jord, for eksempel gjennom et menneske." },
    { eks: "På kjøkkenet står en vannkoker (2200 W), en airfryer (1500 W) og en brødrister (900 W) på samme kurs. Sikringen er på 16 A, og spenningen er 230 V. Hva skjer når alle er på? Hvilke to kan brukes samtidig?", navn: "Frokost i mørket", los: [
      "**I parallell legger vi sammen effektene:** $P = 2200 + 1500 + 900 = 4600\\text{ W}$.",
      "**Strømmen:** $I = \\frac{P}{U} = \\frac{4600}{230}\\text{ A} = 20\\text{ A}$. Sikringen går.",
      "**Grensen:** $16 \\cdot 230\\text{ W} = 3680\\text{ W}$. Kokeren og airfryeren til sammen (3700 W) er akkurat for mye. Kokeren og brødristeren (3100 W) går bra, og airfryeren og brødristeren også.",
      "**Rimelig?** Ja, og det forklarer hvorfor sikringen ofte ryker først etter en stund: Er strømmen bare litt for stor, tar det tid før den løser ut."] },
    `Arbeid på det faste anlegget, altså alt i veggen og i skapet, er forbudt for andre enn elektrikere. Det gjelder også om du har toppkarakter i fysikk. Selv kan du lese av, skru av en kurs og bytte lyspærer.

### Energi og penger

Energi er effekt ganger tid. Med kilowatt og timer får du kilowattimer rett ut. En dusj på ti minutter bruker rundt 100 L vann som er varmet 30 grader, og det er 3,5 kWh. Mobilen din trenger under 10 kWh på et helt *år*. Den som vil spare strøm, bør begynne på badet.`,
    { gjor: "**Du trenger:** strømmåleren hjemme (den digitale, som nesten alle hus i Norge har) og noe å skrive på. Mange nettselskaper viser de samme tallene på nett.\n\n1. Finn visningen som gir effekten *nå*, i watt eller kilowatt.\n2. Noter effekten når så mye som mulig er av. Hva er det som fortsatt går?\n3. Slå på ett apparat av gangen, vent et halvt minutt, og noter økningen.\n4. Sammenlign med merkingen under apparatet.\n5. Lag en liste over de tre største, og regn ut hva hvert av dem bruker på en uke.\n\n**Risiko:** ingen, så lenge du bare leser av. Rør ingenting annet i skapet.", navn: "Prøv: på jakt etter effekten hjemme" },
    `### Derfor er det 15 000 volt

En ledning har også resistans, og energien som går tapt i den, blir til varme. Tapet er $RI^2$. *Dobbel strøm gir fire ganger så stort tap.* Men strømmen kan vi velge! Samme effekt kan komme som mye strøm med lav spenning eller lite strøm med høy spenning.`,
    { eks: "Et lokomotiv trekker 10,8 MW. Regn med at ledningen fram og skinnene tilbake har til sammen 1,0 Ω. Hvor mye går tapt ved 15 kV? Hva om spenningen var 3,0 kV, som i noen andre land?", navn: "Tapet i ledningen", los: [
      "**Strøm ved 15 kV:** $I = \\frac{10{,}8 \\cdot 10^{6}}{15\\,000}\\text{ A} = 720\\text{ A}$.",
      "**Tap:** $RI^2 = 1{,}0 \\cdot 720^2\\text{ W} = 0{,}52\\text{ MW}$. Det er 4,8 % av effekten.",
      "**Strøm ved 3,0 kV:** 3600 A.",
      "**Tap:** $1{,}0 \\cdot 3600^2\\text{ W} = 13\\text{ MW}$. Det er *mer* enn hele effekten som ble sendt.",
      "**Hva betyr det?** At det er umulig. Bare i ledningen måtte spenningen falt $1{,}0 \\cdot 3600 = 3600\\text{ V}$, mer enn det som finnes. Så mye effekt kan ikke komme fram. Der man bruker 3 kV, må matestasjonene stå mye tettere, og ledningene må være tykkere.",
      "**Rimelig?** Ja. En femdel av spenningen gir fem ganger så mye strøm og 25 ganger så stort tap. $25 \\cdot 4{,}8\\,\\% = 120\\,\\%$."] },
    { f: tapstolper(), t: "Fem ganger så høy spenning gir 25 ganger så lite tap. Strømmen i de lange linjene over fjellet har opptil 420 kV." },
    `Hvorfor ikke 420 kV over togene også? Fordi høy spenning krever avstand. Ledningen måtte henge flere meter over taket, og det er det ikke plass til i en tunnel. 15 kV er et kompromiss. Slik er det nesten alltid i teknologi: Fysikken sier hva som er best, og virkeligheten sier hva det er plass til.`,
    { feil: "Å regne tapet med $\\frac{U^2}{R}$ og sette inn 15 000 V.", rett: "15 000 V ligger over *toget*, ikke over ledningen. Over ledningen er det bare $RI = 720$ V. Bruk $RI^2$, for strømmen er den samme i begge." }
  ], oppg: [
    { grad: 2, sp: "En varmeovn på 230 V trekker 4,35 A.\na) Finn effekten og resistansen.\nb) Hva koster det å ha den på i ett døgn når strømmen koster 1,50 kr per kWh?", svar: "a) $P = 1000$ W, $R = \\frac{230}{4{,}35} = 53$ Ω\nb) $1{,}0 \\cdot 24 \\cdot 1{,}50 = 36$ kr" },
    { grad: 3, sp: "En skjøteledning på 25 m har resistansen 0,58 Ω til sammen i de to lederne. Den er rullet sammen på en trommel og driver en ovn som trekker 13 A.\na) Hvor stor effekt blir til varme i ledningen?\nb) Hvorfor står det på trommelen at den skal rulles helt ut?", svar: "a) $0{,}58 \\cdot 13^2 = 98$ W\nb) Rullet ut slipper varmen ut langs 25 m. På trommelen er alt samlet på ett sted, som en stor lyspære pakket inn i plast. Temperaturen kan bli så høy at isolasjonen smelter." },
    { grad: 4, sp: "To lyspærer er merket 230 V, 60 W og 230 V, 25 W. De kobles i *serie* til 230 V. Hvilken lyser sterkest? Regn først som om resistansene er konstante. Forklar etterpå hvorfor svaret i virkeligheten blir enda tydeligere.", svar: "$R_{60} = \\frac{230^2}{60} = 882$ Ω og $R_{25} = 2116$ Ω. Strømmen er lik i begge, så $RI^2$ er størst for den på 25 W. Den lyser sterkest.\nStrømmen: $\\frac{230}{2998} = 77$ mA. Effektene: 5,2 W og 12,4 W.\nDen på 60 W er nesten kald, og kald tråd har mye mindre resistans enn varm. Da får den enda mindre av spenningen." },
    { grad: 5, sp: "En hytte ligger 800 m fra nærmeste vei og trenger 2,0 kW. En ledning dit har resistansen 1,8 Ω fram og tilbake. Sammenlign tapet ved 12 V, 230 V og 1000 V. Hvilke andre hensyn enn tapet må man ta? Gi en begrunnet anbefaling, og nevn et alternativ til å legge ledning.", svar: "12 V: 167 A og tap $1{,}8 \\cdot 167^2 = 50$ kW, altså umulig. 230 V: 8,7 A og 136 W, 7 %. 1000 V: 2,0 A og 7 W.\n1000 V sparer 130 W, men krever transformator i begge ender, mer isolasjon og fagfolk, og er farligere. For en hytte som brukes noen uker i året, er 7 % tap uten betydning. Anbefaling: 230 V.\nAlternativ: solceller og batteri på hytta. Da er spørsmålet om man virkelig trenger 2,0 kW." }
  ] },
  { navn: "Test deg selv", km: "KM5126", inn: [
    `En kretsoppgave ser vanskelig ut fordi alt henger sammen med alt. Den er enkel hvis du går fram i samme rekkefølge hver gang: Tegn, slå sammen, finn hele strømmen, gå baklengs, kontroller med Kirchhoff.

### Hvilken formel?`,
    { tab: [["Du vet at", "Da er", "Bruk gjerne"], ["delene står i serie", "strømmen lik", "$P = RI^2$"], ["delene står i parallell", "spenningen lik", "$P = \\frac{U^2}{R}$"], ["noe går i en viss tid", "energien $Pt$", "J eller kWh"], ["det er et batteri i Ah", "ladningen $It$", "$W = QU$"], ["det er en lang ledning", "strømmen lik", "$P_{\\text{tap}} = RI^2$"]], t: "Start alltid med å spørre hva som er *likt* for delene." },
    `### Vanlige feller

- **Strømmen «brukes opp».** Den er lik før og etter lampa. Spenningen er det som synker.
- **Å dele spenningen i en parallellkobling.** Hver gren får hele.
- **Å glemme å snu brøken.** Er $\\frac{1}{R} = \\frac{1}{12}$, er $R = 12$ Ω.
- **mA og A, kW og W, minutter og timer.** Regn om *før* du setter inn.
- **Å si at noe «har» 0,5 A.** En komponent har en resistans. Strømmen avhenger av hva den er koblet til.
- **Voltmeter i serie.** Da stopper strømmen nesten helt, og instrumentet viser hele batterispenningen.`,
    { eks: "Et lastet malmtog ruller ned fra Riksgränsen i 48 km/h og bremser med 336 kN elektrisk. Samtidig skal et tomt tog opp i samme fart og trenger 273 kN ved hjulene. Virkningsgraden mellom hjul og ledning er 0,889 begge veier. Kan det ene drive det andre?", navn: "To tog under samme ledning", f: totog(), los: [
      "**Farten:** $\\frac{48}{3{,}6}\\text{ m/s} = 13{,}3\\text{ m/s}$.",
      "**Fra det lastede:** $P = Fv = 336 \\cdot 13{,}3\\text{ kW} = 4{,}48\\text{ MW}$ ved hjulene, og $4{,}48 \\cdot 0{,}889 = 3{,}98\\text{ MW}$ til ledningen. Strømmen er $\\frac{3{,}98 \\cdot 10^6}{15\\,000}\\text{ A} = 265\\text{ A}$.",
      "**Til det tomme:** $273 \\cdot 13{,}3\\text{ kW} = 3{,}64\\text{ MW}$ ved hjulene, og $\\frac{3{,}64}{0{,}889} = 4{,}09\\text{ MW}$ fra ledningen: 273 A.",
      "**Tapet på veien,** hvis det er 1,0 Ω mellom dem: $1{,}0 \\cdot 265^2\\text{ W} = 70\\text{ kW}$, under 2 %.",
      "**Svar:** Nesten. Det lastede toget dekker 95 % av det det tomme trenger. Resten, 0,2 MW, må komme fra nettet.",
      "**Rimelig?** Det lastede er 4,5 ganger så tungt og kunne gitt mye mer, men det meste av bremsingen i dette eksempelet skjer med klosser. Og alt forutsetter at de to er i bakken *samtidig*. Er det ingen som kan bruke strømmen, må den sendes videre ut på nettet."] },
    `Her møtes alt fra de fire siste kapitlene: kreftene, effekten $Fv$, virkningsgraden og strømmen. Legg merke til hvor like tallene 265 og 273 A er. Det er et tilfelle at de treffer så godt, men det er ikke tilfeldig at de er i samme størrelse. Banen er bygd for å frakte tungt ned og lett opp.

### Kroppen er også en krets

Fra hånd til hånd er resistansen i kroppen gjerne 1–2 kΩ, og lavere når huden er våt. Med 230 V blir det godt over 100 mA. Allerede 30 mA gjennom brystet kan være livsfarlig hvis det varer, og derfor er jordfeilbryteren laget for å løse ut ved 30 mA. Med 6 V blir det bare noen få milliampere, og det er grunnen til at skoleforsøk holder seg der.

Får noen strøm i seg: Bryt strømmen *før* du tar på dem, og ring 113. Den som har hatt strøm gjennom kroppen, skal snakke med lege selv om alt kjennes bra.

### To svar på samme spørsmål

*«Hvorfor sendes strøm over lange avstander med høy spenning?»*`,
    { les: "Middels svar", tekst: "Fordi høy spenning gir mindre motstand i ledningen, så strømmen går lettere. Da blir det mindre tap, og strømmen kommer fortere fram." },
    { les: "Godt svar", tekst: "Resistansen i ledningen er den samme uansett. Men effekten er $P = UI$, så med høyere spenning trengs mindre strøm for å overføre like mye. Tapet i ledningen er $RI^2$. Ti ganger så høy spenning gir en tidel av strømmen og en hundredel av tapet. For et malmtog på 10,8 MW er det forskjellen på 4,8 % tap ved 15 kV og et umulig regnestykke ved 3 kV, hvis ledningen er 1,0 Ω. Prisen man betaler, er at høy spenning krever god isolasjon og stor avstand, og derfor transformeres den ned før den når husene." },
    "Middelssvaret har riktig konklusjon og gal grunn. Hos en sensor teller begrunnelsen mest. Kontroller deg selv: Kan du skrive ned formelen som støtter hver setning du sier?",
    { les: "Togets regnskap, etter kapittel 7", tekst: `**Sikkert:** Full kraft er 720 A ved 15 kV. Et lastet tog som bremses elektrisk, kan dekke nesten alt et tomt tog trenger for å komme opp.

**Nytt:** Bremseenergien kan altså sendes flere kilometer med under 2 % tap. Den må bare brukes i samme øyeblikk.

**Mangler:** Energien som gikk til klossene, 6600 kWh på den gode turen. Den ble varme. Hvor varmt blir et hjul av det?` }
  ], oppg: [
    { grad: 2, sp: "Tegn en krets med batteri, bryter og tre like lamper der to lamper slukner når bryteren åpnes, og den tredje lyser videre. Forklar hvorfor.", svar: "De to lampene og bryteren står i serie i én gren. Den tredje lampa står alene i en gren i parallell med dem, rett på batteriet. Bryteren stopper bare strømmen i sin egen gren." },
    { grad: 3, sp: "En rød lysdiode trenger 2,1 V og 20 mA. Du har et batteri på 9,0 V.\na) Hvor stor motstand må settes i serie med den?\nb) Hvor stor del av effekten fra batteriet går til lysdioden?\nc) Foreslå en bedre løsning hvis du skal ha tre dioder.", svar: "a) $\\frac{9{,}0 - 2{,}1}{0{,}020} = 345$ Ω. Velg 360 Ω.\nb) $\\frac{2{,}1}{9{,}0} = 23\\,\\%$\nc) Alle tre i serie: 6,3 V. Da trengs $\\frac{2{,}7}{0{,}020} = 135$ Ω, og 70 % av effekten går til diodene. Batteriet varer tre ganger så lenge som med tre separate grener." },
    { grad: 4, sp: "En elev måler resistansen til en motstand med et voltmeter og et amperemeter og får 9,4 kΩ. Motstanden er merket 10 kΩ ± 1 %. Voltmeteret har selv en resistans på 150 kΩ og er koblet over motstanden, innenfor amperemeteret. Forklar avviket med tall. Er det en tilfeldig eller en systematisk feil?", svar: "Amperemeteret måler strømmen gjennom motstanden *og* voltmeteret, som står i parallell. Samlet resistans: $\\frac{10 \\cdot 150}{160} = 9{,}4$ kΩ.\nDet er nøyaktig det som ble målt, så motstanden er trolig helt i orden.\nFeilen er systematisk: Den går samme vei hver gang, og blir ikke mindre av flere målinger. Den er liten når motstanden er mye mindre enn 150 kΩ." },
    { grad: 5, sp: "Togene i eksempelet møtes ikke alltid i bakken. Foreslå tre måter å ta vare på bremseenergien på når det ikke er noe annet tog i nærheten. Vurder hver av dem med virkningsgrad, pris og hvor mye plass eller masse som trengs. Hint: 3000 kWh er rundt 50 elbilbatterier.", svar: "Sende den ut på det vanlige strømnettet gjennom omformerstasjonen: Utstyret finnes, tapet er noen få prosent, og noen bruker alltid strøm. Klart best.\nBatteri ved banen: virkningsgrad rundt 0,85–0,90 tur-retur, men stort og dyrt. Kan også dempe topper.\nBatteri på toget: 50 bilbatterier à 400 kg er 20 tonn. Det er lite for et tog på 8000 tonn, men det er dyrt og må tåle flere ladinger hver dag.\nEndre rutetabellen så opp- og nedgående tog er i bakken samtidig: nesten gratis, men banen er enkeltsporet, så togene må møtes på stasjonene.\nEt godt svar bruker tall, og sier hva som avgjør valget." }
  ] }
  ],
  sam: ["Strøm er ladning per tid, $I = \\frac{Q}{t}$. Spenning er energi per ladning, $U = \\frac{W}{Q}$.", "Ladning og energi er bevart. Det gir Kirchhoffs to lover.", "Serie: samme strøm, og $R = R_1 + R_2$.", "Parallell: samme spenning, og $\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}$.", "Ohms lov gjelder når $\\frac{U}{I}$ er konstant. Metaller følger den når temperaturen er fast.", "Effekten er $P = UI$. Tapet i en ledning er $RI^2$, og derfor brukes høy spenning."],
  samf: samfig7() }
]];
}
