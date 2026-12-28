/* Musikk 10, kapittel 4: verk, sjangre, protest og samtid. Forklaringene om gåten står øverst i musikk-10.js */
{
BOKER["musikk-10"].mer = [...(BOKER["musikk-10"].mer || []), () => { const { S, GUL, ROD, BLA, GRONN, ORA, LILLA, TURKIS, P, C, R, TX, strek, pil, fig, seri, VENT, rekke, partitur, kapbilde, skjema, sang, O } = BOKER["musikk-10"].v();
// Sjangrenes slektstre, fra venstre mot høyre
const tre = () => { const B = { a: ["arbeidssanger og spirituals", 92, 150, "#ffe5a3"], bl: ["blues", 262, 70], go: ["gospel", 262, 230], ja: ["jazz", 398, 30], rb: ["R&B", 398, 110], so: ["soul", 398, 230], rr: ["rock ’n’ roll", 540, 70], fu: ["funk", 540, 170], di: ["disco", 540, 260], hi: ["hiphop", 672, 130], ho: ["house", 672, 260] }, l = ["a-bl", "a-go", "bl-ja", "bl-rb", "rb-rr", "rb-so", "go-so", "so-fu", "so-di", "fu-hi", "di-ho"], br = n => n.length > 14 ? 164 : n.length * 10 + 28;
  return fig(740, 300, R(0, 0, 740, 300, "#f8f9fc", 12, 1.6, "#c9cfdd") + l.map(q => { const [a, b] = q.split("-").map(k => B[k]), rett = a[1] === b[1]; return rett ? pil(a[1], a[2] + (b[2] > a[2] ? 20 : -20), b[1], b[2] + (b[2] > a[2] ? -22 : 22), "#5a6480") : pil(a[1] + br(a[0]) / 2, a[2], b[1] - br(b[0]) / 2 - 3, b[2], "#5a6480"); }).join("") + Object.values(B).map(([n, x, y, f]) => { const lang = n.length > 14; return R(x - br(n) / 2, y - (lang ? 30 : 19), br(n), lang ? 60 : 38, f || "#dfe9f6", 8, 2) + (lang ? TX(x, y - 4, "arbeidssanger", { s: 19 }) + TX(x, y + 19, "og spirituals", { s: 19 }) : TX(x, y + 6, n, { s: 19 })); }).join(""), "Slektstre: Arbeidssanger og spirituals ledet til blues og gospel. Blues ledet til jazz og R&B. R&B ledet til rock ’n’ roll og soul, og gospel ledet også til soul. Soul ledet til funk og disco. Funk ledet til hiphop, og disco til house", 740); };
// Tall som søyler med toner under
const maaling = () => { const l = [["man", 9, "D5"], ["tirs", 6, "A4"], ["ons", 4, "F4"], ["tors", 4, "F4"], ["fre", 1, "C4"]]; return fig(560, 250, R(0, 0, 560, 250, "#f8f9fc", 12, 1.6, "#c9cfdd") + l.map(([d, v, t], i) => R(50 + i * 98, 176 - v * 15, 66, v * 15, BLA, 5, 2) + TX(83 + i * 98, 168 - v * 15, v, { s: 19 }) + TX(83 + i * 98, 200, d, { s: 18, v: 500 }) + TX(83 + i * 98, 232, t.replace(/\d/, ""), { s: 20, f: ROD })).join("") + strek("M36 176H534", S, 2.4), "Ventetid i minutter: mandag 9, tirsdag 6, onsdag 4, torsdag 4, fredag 1. Under hver dag står tonen: D, A, F, F, C", 520); };
return [
{ navn: "Verk, sjangre og historie", f: kapbilde("3", ["piano", "altsaks", "trommesett"]), laer: ["å høre hvordan små ideer blir til store verk", "å beskrive hva du hører før du sier hva du opplever", "hvor sjangrene kommer fra, og hvem som skapte dem", "hva protestsanger gjør, og hva de har kostet", "å gjøre et stort tema fra vår tid til en skarp musikalsk idé"],
  inn: [
    `I mars vet 10B dette: Melodien i ventemusikken begynte med B og ikke H. Den er laget av noen som kunne harmonikk, for en lånt akkord i første takt er ikke noe man snubler over. Den ble rettet i 2011. Og en gang i 1994 skrev noen en lapp: *Jeg har signert på eneren.*

«Vi har lett etter en underskrift på et papir», sier Vetle. «Hva om det ikke er et papir?»

Torunn har stått og ryddet noter. Hun legger en bunke Bach på bordet, litt hardere enn nødvendig. «Kanskje dere skal lese litt om verk nå», sier hun.`
  ],
  del: [
  { navn: "Mye av lite", ferd: ["mu10-verk"], antall: [1, 1, 0, 1, 1], inn: [
    `### Motiv, ostinat, sekvens

Beethovens femte symfoni varer i over en halv time. Den er bygd av fire toner: kort – kort – kort – lang. En slik kort idé heter et **motiv**. Du hører det i strykerne, i hornene, i bassen, oppå seg selv og opp ned. Det er ikke fordi Beethoven hadde for få ideer. Det er fordi øret kjenner igjen, og gjenkjennelse holder et langt stykke sammen.`,
    { f: partitur([{ navn: "motiv", n: "r:.5 G4:.5 G4:.5 G4:.5 E4:2 | r:4" }, { navn: "sekvens", n: "r:.5 G4:.5 G4:.5 G4:.5 E4:2 | r:.5 F4:.5 F4:.5 F4:.5 D4:2" }, { navn: "ostinat", n: "G4:.5 G4:.5 G4:.5 E4:.5 G4:.5 G4:.5 G4:.5 E4:.5 | G4:.5 G4:.5 G4:.5 E4:.5 G4:.5 G4:.5 G4:.5 E4:.5" }], { per: 2, b: 640, alt: "Tre partiturlinjer med samme lille idé: ett motiv, en sekvens som flyttes ett trinn ned, og et ostinat som gjentas uten stopp" }) + F.lyder([{ bpm: 100, spor: [{ n: "r:.5 G4:.5 G4:.5 G4:.5 E4:4", i: "strykere", s: .8 }] }, { bpm: 100, spor: [{ n: "r:.5 G4:.5 G4:.5 G4:.5 E4:2 r:.5 F4:.5 F4:.5 F4:.5 D4:2", i: "strykere", s: .8 }] }, { bpm: 100, spor: [{ n: "G4:.5 G4:.5 G4:.5 E4:.5 G4:.5 G4:.5 G4:.5 E4:.5 G4:.5 G4:.5 G4:.5 E4:.5 G4:.5 G4:.5 G4:.5 E4:.5", i: "strykere", s: .8 }] }], { navn: ["motiv", "sekvens", "ostinat"] }), t: "Tre ting å gjøre med en liten idé. En **sekvens** flytter den opp eller ned. Et **ostinat** gjentar den uten å forandre den." },
    `### To toner som ikke vil slutte

**Für Elise** åpner med to nabotoner, E og D♯, som vipper frem og tilbake. Harmonien er helt vanlig a-moll. Det er denne vippingen som gjør det til et av verdens mest gjenkjennelige stykker. Beethoven skrev det i 1810, men det ble ikke trykt før 1867, førti år etter at han døde. Ingen vet sikkert hvem Elise var.`,
    ...sang("fur_elise", { vers: false, noter: { takter: [1, 9] }, deler: [[1, 9]], t: "Begynnelsen. Tell hvor mange ganger E og D♯ veksler før melodien slipper ned.", gjor: "1. Spill bare de to vekslende tonene, sakte og jevnt.\n2. Legg til resten av frasen. Pausen er like viktig som tonene.\n3. Spill den *uten* D♯, bare med gjentatt E. Hva mistet stykket?\n4. Lag ditt eget åpningsmotiv av to nabotoner." }),
    `### Forventning

Musikk er lyd i tid, og derfor gjetter øret hele tiden på hva som kommer. Gjentakelse lærer deg et mønster. Når du har lært det, har komponisten makt over deg: Hen kan gi deg det du venter på, la deg vente eller gjøre noe annet. **Haydn** spilte dette spillet i en symfoni fra 1791. Først et svakt, barnslig enkelt tema, to ganger. Så én voldsom akkord. Smellet virker bare *fordi* det var så trygt rett før.`,
    { eks: "Ventemusikken går i loop. Hvorfor blir den slitsom når Preludium i C ikke blir det, enda begge gjentar et mønster?", los: ["**Hva gjentas?** I preludiet gjentas *mønsteret*, men akkorden er ny i hver takt. I telefonen gjentas *alt*.", "**Hva kan øret gjette?** I preludiet vet du hvordan neste takt er bygd, men ikke hvor den går. I telefonen vet du alt etter to runder.", "**Hvem bestemmer slutten?** Et verk har en slutt som er en del av formen. Loopen slutter når noen tar telefonen, og det har ingenting med musikken å gjøre.", "Konklusjon: Det er ikke gjentakelse som er slitsomt. Det er gjentakelse *uten at noe står på spill*."] },
    `### Tre grunner til å lage musikk

- **Programmusikk** skildrer noe. Smetanas *Moldau* (1874) følger en elv fra kilden til byen.
- **Bruksmusikk** skal gjøre en jobb: få folk til å danse, marsjere, sovne eller vente.
- **Absolutt musikk** viser ikke til noe utenfor seg selv. En fuge handler om fugen.

Grensene er ikke skarpe. Mye dansemusikk er blitt konsertmusikk, og en symfoni kan brukes i en reklamefilm. Spør heller: *Hva var den laget for, og hva brukes den til nå?*

### Tittelen lurer deg

Beethoven kalte ikke stykket sitt **Måneskinnssonaten**. Han kalte det «sonate nesten som en fantasi». Navnet kom etter at han var død, da en kritiker skrev at første sats fikk ham til å tenke på måneskinn over en innsjø. Siden har nesten alle hørt måneskinn.`,
    ...sang("maaneskinnssonaten", { vers: false, t: "De første taktene, flyttet til a-moll. Tre og tre toner ligger som et ostinat, mens bassen synker under.", gjor: "1. Hør begynnelsen. Skriv tre ord om hva du *hører*: tempo, register, bevegelse, styrke.\n2. Skriv tre ord om hva du *opplever*.\n3. Gi stykket en ny tittel som peker et helt annet sted. Spill det for noen som bare får vite din tittel.\n4. Hvor mye av opplevelsen kom fra tonene, og hvor mye fra ordene?" }),
    `### Hør først, opplev så

«Musikken er trist» er ikke en observasjon. Det er en konklusjon, og andre kan ikke kontrollere den. Si først hva du **hører**: langsomt, dypt, moll, bassen går trinnvis ned. Si så hva du **opplever**, og knytt de to sammen: «Fordi bassen synker, føles det som om gulvet gir etter.» Nå kan andre si seg uenige på en måte som er til hjelp.`,
    ...sang("gnossienne", { vers: false, t: "**Gnossienne nr. 1** av Erik Satie, 1890. Han skrev den uten taktstreker. Her er de satt inn, så det blir lettere å lese. Mellom notene skrev han beskjeder til pianisten, som «spør» og «på tunga».", gjor: "1. Spill venstre hånd først: én dyp tone, så to akkorder. Det er et ostinat.\n2. Spill melodien fritt over, som om du snakker for deg selv.\n3. Skriv tre egne beskjeder til en pianist. De skal ikke si noe om tempo eller styrke.\n4. La noen spille etter beskjedene dine. Hvilken virket?" }),
    `### Navn gjemt i toner

Toner har bokstavnavn. Da kan man skrive med dem. **Johann Sebastian Bach** hadde flaks: Med tysk og norsk tonespråk kan hele etternavnet hans spilles. I den siste, ufullførte fugen i *Die Kunst der Fuge* er ett av temaene B – A – C – H.`,
    { f: F.noter("Bb4 A4 C5 H4 | D4 Eb4 C4 H3 | A4 Bb4 E4 G4:.5 G4:.5", { takt: "4/4", b: 600, tekst: ["B", "A", "C", "H", "D", "Es", "C", "H", "A", "B", "E", "G", "G"], alt: "Tre navn i toner: BACH, DSCH og ABEGG" }) + F.lyder([{ n: "Bb4 A4 C5 H4:3", i: "orgel", bpm: 70 }, { n: "D4 Eb4 C4 H3:3", i: "strykere", bpm: 70 }], { navn: ["B – A – C – H", "D – Es – C – H"] }), t: "Takt 1: Bach. Takt 2: **Dmitrij Sjostakovitsj** brukte initialene D. Sch., slik de skrives på tysk. Ess heter *Es* på tysk og blir S. Du hører dem blant annet i den tiende symfonien hans fra 1953. Takt 3: Robert Schumann laget sitt første trykte verk over navnet *Abegg*, A – B – E – G – G." },
    `Det blir stille i klasserommet.

Vetle skriver opp de åtte første tonene i ventemusikken fra 1998: B – A – F – E – F – G – A – G.

«Bafefgag», leser Dawit.

«Kanskje det er et etternavn», sier Vetle. Ingen svarer på det.`,
    { tenk: "Vetle er på sporet, men leter på feil sted. Les lappen i begynnelsen av kapittel 1 en gang til, og se på notene til ventemusikken. Husk at første tone egentlig var en B. Skriv ned ideene dine.", svar: "Løsningen står ikke her, men i del 6C. Et hint: Hva betyr ordet «eneren» når en musiker sier det?" }
  ], oppg: [
    O(1, "Hva er forskjellen på en sekvens og et ostinat?", "En sekvens flytter motivet opp eller ned. Et ostinat gjentar det uendret."),
    O(2, "Skriv motivet C – D – E – C som en sekvens som begynner ett trinn høyere for hver gang. Lag tre ledd i C-dur.", "C – D – E – C, D – E – F – D, E – F – G – E."),
    O(3, "Hvilke av disse navnene kan spilles med norske tonenavn: Ada, Per, Ebba, Else, Gabe? Skriv tonene.", "Ada: A – D – A. Ebba: E – B – B – A. Gabe: G – A – B – E. Per og Else har bokstaver som ikke er tonenavn."),
    O(4, "Skriv om til en beskrivelse andre kan være enige eller uenige i: «Låta er kjempeskummel.»", "For eksempel: «Låta har en dyp tone som ligger stille mens to lyse toner gnisser mot hverandre. Rytmen stopper uten varsel to ganger. Fordi jeg ikke kan gjette når den neste stoppen kommer, blir jeg urolig.»"),
    O(5, "Velg et verk på minst fire minutter. Lag en lytteskisse med fem tidspunkter, og bruk den til å forklare hvordan komponisten arbeider med forventning.", "Et godt svar har konkrete tider, beskriver hva som skjer med fagord, og viser minst ett sted der forventningen oppfylles og ett der den brytes eller utsettes.")
  ] },

  { navn: "Hvor lyden kommer fra", ferd: ["mu10-sjangre"], antall: [1, 1, 1, 0, 1], inn: [
    `Dawit setter på tre trommemønstre etter hverandre og ber de andre bevege seg uten å tenke. Alle tre går i fire. Ingen beveger seg likt.`,
    { f: ["Rock|x.x.x.x.x.x.x.x.|....x.......x...|x.......x.x.....", "Reggae|x.x.x.x.x.x.x.x.|........x.......|........x.......", "House|..x...x...x...x.|....x.......x...|x...x...x...x..."].map(q => { const [n, h, s, b] = q.split("|"); return `<div style="font-weight:700;margin:.5em 0 .1em">${n}</div>` + F.trommer({ hihat: h, [n === "Reggae" ? "kantslag" : "skarptromme"]: s, basstromme: b }, { navn: n, tall: true }); }).join("") + F.lyder(["groove_rock", "groove_reggae", "groove_house"].map(k => ({ bpm: F.SANGER[k].bpm, gj: 2, tr: F.SANGER[k].tr })), { navn: ["Rock", "Reggae", "House"] }), t: "Se bare på basstromma. **Rock** legger den på 1 og 3, pluss et ekstra slag. **Reggae** har ingenting på 1, og tyngden på 3. **House** har den på alle fire." },
    `Forskjellene er ikke tilfeldige. De er laget av bestemte mennesker på bestemte steder, og kan leses som et kart.

### Slektstreet

Det meste av populærmusikken du hører, kan spores tilbake til musikken som slavebundne afrikanere i Amerika og etterkommerne deres skapte. De ble fratatt nesten alt, men ikke måten å synge sammen på: rop og svar, rytmer mot rytmer, toner som bøyes mellom dur og moll.`,
    { f: tre(), t: "Et sterkt forenklet slektstre. Virkeligheten har piler i alle retninger, og disse sjangrene har også tatt imot mye fra andre, som harmonier fra europeisk musikk." },
    `### Ragtime: ett trinn på veien

**Scott Joplin** var sønn av en mann som hadde vært slave. I 1899 ga han ut *Maple Leaf Rag*. Venstre hånd går jevnt som en marsj. Høyre hånd legger tonene *mellom* slagene. Det er i gnisningen mellom de to at svingen oppstår. Joplin fikk én cent for hvert hefte som ble solgt. Det var uvanlig godt for en svart komponist på den tiden, og sier mye om hva som var vanlig.`,
    ...sang("maple_leaf_rag", { vers: false, t: "«Ragtime» betyr omtrent «fillete takt». Finn to steder der høyre hånd slår mellom slagene.", gjor: "1. Klapp jevne slag med føttene: 1 – 2 – 1 – 2.\n2. Klapp melodirytmen med hendene over, svært langsomt.\n3. Bytt: Halve gruppa er venstre hånd, og halve er høyre.\n4. Øk tempoet til det ryker. Hvem falt av først, og hvorfor?" }),
    `### Slik blir en sjanger til

Tre ting går igjen nesten hver gang.

**1. Et møte.** DJ Kool Herc kom fra Jamaica til Bronx i New York som barn. Han kjente tradisjonen med store lydanlegg ute i gata. 11. august 1973 spilte han på en fest i boligblokka der familien bodde. Han forlenget delene av platene der bare trommene gikk, fordi han så at det var da folk danset. Festen regnes som hiphopens symbolske start.

**2. En teknologi.** Uten elgitaren finnes ingen hardrock. Uten billige trommemaskiner finnes ingen house. Ofte er det *feil* bruk som gir noe nytt: Platespilleren skulle spille musikk, ikke skrape. En basslinjemaskin som nesten ingen ville ha, ga lyden til en hel sjanger da folk kjøpte den brukt og vred på knappene.

**3. Et behov.** House har navn etter klubben The Warehouse i Chicago, der mange av gjestene var svarte, latinamerikanske og skeive. De trengte et sted å danse i fred. Reggae ga stemme til folk i fattige strøk i Kingston. Punken sa at du ikke trengte å kunne spille for å ha noe å si.`,
    { f: fig(640, 62, ["ska", "rocksteady", "reggae", "dancehall", "reggaeton"].map((n, i) => R(4 + i * 130, 8, 112, 44, ["#dfe9f6", "#dfe9f6", "#ffe5a3", "#dfe9f6", "#dfe9f6"][i], 8, 2) + TX(60 + i * 130, 36, n, { s: 18 }) + (i ? pil(i * 130 - 13, 30, i * 130 + 2, 30, "#5a6480") : "")).join(""), "Ska, rocksteady, reggae, dancehall, reggaeton, i den rekkefølgen", 640), t: "En annen gren: Musikken fra Jamaica ble langsommere på 1960-tallet, så digital på 1980-tallet. Rytmene reiste videre til Panama og Puerto Rico, der de ble til reggaeton." },
    { eks: "Du hører en ukjent låt. Rundt 126 slag i minuttet, basstromme på alle fire, åpen hi-hat mellom slagene, et kort gospelkor som gjentas. Hvor plasserer du den?", los: ["**Basstromma på alle fire** peker på disco, house eller noe som kommer etter dem.", "**Åpen hi-hat mellom slagene** er felles for disco og house.", "**Tempoet** passer begge.", "**Et kort kor som gjentas** i stedet for en hel sang peker på house, der biter av eldre plater ble brukt om igjen.", "**Gospel** viser røttene: gospel → soul → disco → house.", "Svar: Trolig house, med gospelsampling. Sjekk ved å høre etter trommene: Er de helt like hver gang, er det en maskin."] },
    `### Dansen kommer samtidig

En ny groove er nesten alltid en ny måte å bevege seg på. Breaking vokste fram på festene i Bronx, i de delene av platene der bare trommene gikk. Danserne ventet på akkurat de sekundene, og derfor begynte DJ-ene å forlenge dem. Det var altså ikke slik at musikken kom først og dansen fulgte etter. De laget hverandre.

Prøv det selv: Gå til de tre mønstrene i begynnelsen av delen. **Rock** får tyngden din til å gå fra fot til fot. **Reggae** får knærne til å gi etter på 3, og kroppen henger litt bak. **House** får deg til å løfte deg mellom slagene, fordi hi-haten ligger der. Den som vil lage en beat, bør danse til den før den er ferdig. Stopper kroppen, er det noe som må endres.`,
    `### Hvem laget navnet?

Sjangernavn høres nøytrale ut, men de er laget av noen. Fram til **1949** kalte det amerikanske musikkbladet Billboard listene over svart musikk for *race records*. Så ble navnet byttet til *rhythm & blues*. Musikken var den samme på fredag som på torsdag. På 1950-tallet ble låter av svarte artister ofte spilt inn på nytt av hvite, og det var disse utgavene som ble spilt på de største radiostasjonene.

Spør derfor alltid: *Hvem laget navnet? Hvem ble samlet av det, og hvem ble holdt utenfor? Hvem tjente penger?*`,
    { gjor: "1. Velg en låt du liker som er kommet de to siste årene.\n2. Følg den tre ledd bakover: Hva heter sjangeren, hva kom den fra, og hva kom *den* fra?\n3. Finn én låt fra hvert ledd, og hør dem i rekkefølge, eldst først.\n4. Programmer trommene fra hvert ledd i et musikkprogram. Fire takter av hver, uten stopp.\n5. Framfør rekken som en mikrokonsert på ett minutt, med én setning om hvert ledd.", navn: "Tre ledd bakover" },
    { feil: "«Jazz ble oppfunnet av én person i New Orleans.»", rett: "Sjangre blir til i miljøer. Noen enkeltpersoner betyr svært mye, men de står alltid i et rom fullt av andre. Pass på setninger med «oppfant» og «den første»." }
  ], oppg: [
    O(1, "Hvilken av de tre har basstromme på alle fire slag: rock, reggae eller house?", "House."),
    O(2, "Sett i rekkefølge fra eldst til yngst: reggaeton, ska, dancehall, reggae.", "Ska, reggae, dancehall, reggaeton."),
    O(3, "Velg en sjanger, og fyll inn: Hvilket møte, hvilken teknologi og hvilket behov skapte den?", "For eksempel hiphop. Møte: jamaicansk lydanleggkultur og funk i Bronx. Teknologi: to platespillere og en mikser. Behov: et sted å samles og danse for unge som hadde lite."),
    O(4, "Hvorfor er 1949 et interessant år for den som vil forstå sjangernavn?", "Da sluttet Billboard å bruke betegnelsen «race records» om listene over svart musikk og gikk over til «rhythm & blues». Det viser at sjangernavn kan handle om hvem som lager og kjøper musikken, ikke bare om hvordan den låter."),
    O(5, "«Elvis stjal rock ’n’ roll.» Vurder påstanden. Hva stemmer, hva er for enkelt, og hva ville du spurt om for å finne ut mer?", "Et godt svar sier at rock ’n’ roll bygger på svart rhythm & blues, og at hvite artister fikk større publikum og flere penger av grunner som hadde med rasisme å gjøre. Det skiller mellom hva én artist gjorde, og hvordan bransjen virket. Det spør for eksempel om opphaverne ble navngitt og betalt, og hva svarte artister på den tiden selv sa.")
  ] },

  { navn: "Tre linjer mot makten", ferd: ["mu10-protest"], antall: [0, 1, 1, 1, 1], inn: [
    `En sang kan ikke stoppe en stridsvogn. Likevel har makthavere igjen og igjen forbudt sanger, fengslet sangere og brent plater. Hvorfor bruker noen som har en hær, tid på å være redd for en vise?

### Tre ting en protestsang kan gjøre

1. **Samle.** Når mange synger det samme samtidig, puster de i takt og hører hvor mange de er. Det gjør folk modigere.
2. **Avsløre.** En sang kan vise en urett til folk som ikke har sett den, eller som har valgt å la være.
3. **Sørge.** Noen er borte. Sangen nekter å la dem bli glemt.

De sterkeste gjør mer enn én av delene.

### Stille kan være sterkest

I 1939 sto **Billie Holiday** på en liten klubb i New York og avsluttet konserten med *Strange Fruit*. Lyset ble slukket, unntatt på ansiktet hennes. Sangen er langsom. Den beskriver et tre i Sørstatene med noe hengende i greinene, og det går opp for deg litt etter litt at det er mennesker som er lynsjet. Hun begynner stille og nesten uten pynt, så hvert ord må høres. Teksten og melodien var skrevet av en lærer, Abel Meeropol. Plateselskapet hennes ville ikke gi den ut, så hun gjorde det hos et mindre.

Det er et valg du kan lære av: Når saken er forferdelig nok, trenger ikke musikken å rope. Den kan la lytteren gjøre jobben.

### Prisen

**Miriam Makeba** sang om livet under apartheid og vitnet mot styret i FN. Passet hennes ble erklært ugyldig, plater ble forbudt, og hun levde i eksil fra 1960 i omkring tretti år. **Victor Jara** var visesanger i Chile. Etter militærkuppet i september 1973 ble han fengslet på et stadion sammen med tusenvis av andre, torturert og drept. Stadionet bærer nå navnet hans.

Når noen dreper en mann for å ha sunget, har de sagt hvor sterk de mener sangen er.

### En bønn som ble en motstandssang

**Enoch Sontonga** var lærer og korleder i Sør-Afrika. I 1897 skrev han en salme til koret sitt: *Nkosi Sikelel’ iAfrika*, «Herre, velsign Afrika». Da apartheidstyret skilte folk etter hudfarge, ble den sunget på møter, i begravelser og i fengsler. Etter apartheid ble den en del av den nye nasjonalsangen, sammen med deler av den gamle. Flere språk får plass i én sang.`,
    ...sang("nkosi_sikelel", { oversatt: true, t: "Første del, på xhosa. Den går langsomt, og alle synger samtidig. Det er en bønn, og det høres.", gjor: "1. Lær ordene muntlig, linje for linje, med rop og svar. Bruk uttalen under.\n2. Hør et opptak med et sørafrikansk kor, og legg merke til hvordan stemmene legger seg i akkorder.\n3. Syng den rett opp og ned uten pynt. Stå stille.\n4. Fortell publikum hva sangen er, før dere synger. Den er en del av et lands nasjonalsang." }),
    `### Grep som virker

**Rop og svar** gjør at alle kan være med uten å ha øvd. **Én blir til mange** lar publikum høre bevegelsen vokse. **Gjentakelse** gjør at linja sitter før låta er slutt.`,
    { f: F.lyder([{ bpm: 96, spor: [{ n: "G4 G4:.5 A4:.5 H4:2 r:4 G4 G4:.5 A4:.5 D5:2 r:4", i: "trompet", s: .7 }, { n: "r:4 H4 A4:.5 A4:.5 G4:2 r:4 H4 A4:.5 A4:.5 G4:2", i: "kor", s: .8 }] }, { bpm: 80, spor: [{ n: "G4 A4 H4 G4 G4 A4 H4 G4 G4 A4 H4 G4:3", i: "kor", s: .8 }, { n: "r:4 D4 F#4 G4 D4 D4 F#4 G4 D4:3", i: "kor", s: .7 }, { n: "r:8 G3 D3 G3 G3:3", i: "kor", s: .8 }] }], { navn: ["Rop og svar", "Én blir til mange"] }) + partitur([{ navn: "roper", n: "G4 G4:.5 A4:.5 H4:2 | r:4" }, { navn: "svarer", n: "r:4 | H4 A4:.5 A4:.5 G4:2" }], { per: 2, toneart: 1, b: 600, alt: "Ropet i første takt og svaret i andre takt" }), t: "Ropet slutter høyt og åpent. Svaret kommer hjem til G. Det er derfor folk kjenner når det er deres tur." },
    { eks: "Biblioteket i Lomvær skal ha åpent én dag i uka i stedet for fem. Lag et rop til en markering.", los: ["**For stort:** «Vi krever kultur til folket!» Det kunne handlet om hva som helst.", "**Finn det konkrete:** Fire dager er borte. Døra er låst.", "**Ett bilde, få ord:** «Fire dager låst dør.» Tell stavelser: fi – re – da – ger – låst – dør = **6**.", "**Svar som lukker:** «Lås opp!» To stavelser, begge tunge.", "**Prøv i takt:** FI-re DA-ger | LÅST DØR | LÅS OPP. Trykket ligger på slagene.", "**Sjekk fakta:** Er det fire dager? Gjelder det fra en bestemt dato? Er ropet feil, kan motstanderne snakke om det i stedet for om biblioteket."] },
    { regel: "**Én tanke** i refrenget. **Ett bilde** i verset. **Ingen fakta** du ikke har kontrollert.", navn: "Tommelfingerregel" },
    `### Når du er uenig med sangen

Musikk virker like godt for dem du er uenig med. Sanger har samlet folk om hat også, og diktaturer har alltid hatt sine egne kor. Grepene er de samme: fellesskap, gjentakelse, et sterkt refreng. Derfor er dette kunnskap du trenger både når du synger, og når du merker at du får lyst til å synge med. *Hva er det jeg egentlig sier ja til nå?*`,
    { gjor: "1. Finn en sak der dere bor som alle i gruppa mener er viktig. Er dere uenige om saken, så skriv ett rop for hver side.\n2. Finn tre fakta, og skriv ned hvor dere har dem fra.\n3. Lag et rop på høyst åtte stavelser og et svar på høyst fire.\n4. Lag ett vers på fire linjer med ett konkret bilde. Ikke nevn saken med ord.\n5. Framfør. Spør publikum hva de tror saken er.", navn: "Lag en sang som vil noe" },
    { feil: "«En protestsang må være sint og høylytt.»", rett: "Noen av de sterkeste er bønner, vuggeviser og sørgesanger. Velg styrke etter hva sangen skal gjøre: samle, avsløre eller sørge." }
  ], oppg: [
    O(1, "Hvilke tre ting kan en protestsang gjøre?", "Samle folk, avsløre urett og sørge over noe eller noen."),
    O(2, "Hvorfor egner rop og svar seg godt når mange skal synge uten å ha øvd?", "De som svarer, trenger bare å kunne noen få ord eller gjenta det de nettopp har hørt. Forsangeren viser når det er deres tur."),
    O(3, "Hva gjorde Billie Holiday i framføringen av «Strange Fruit» som støttet teksten? Nevn to ting.", "For eksempel: Hun sang langsomt og nesten uten pynt, og lyset var slukket unntatt på ansiktet. Det tvang publikum til å høre etter."),
    O(4, "Skriv om dette refrenget så det har én tanke og et konkret bilde: «Vi vil ha mindre stress og bedre skole og mer respekt og fred på jorda.»", "For eksempel: «Lyset er på i alle vinduer, / klokka er halv ett.» Nå er temaet bare presset, og lytteren ser det."),
    O(5, "«Artister bør holde seg unna politikk.» Finn det beste argumentet for påstanden og det beste mot. Hvilket ville du selv vektlagt mest hvis det var din egen konsert?", "For: Publikum har kommet for musikken, mange kan føle seg presset, og artister har makt uten å ha mer kunnskap enn andre. Mot: Artister har ytringsfrihet som alle andre, musikk har alltid handlet om samfunnet, og taushet kan også være et standpunkt. Et godt svar begrunner vektleggingen.")
  ] },

  { navn: "Åtte toner om i dag", ferd: ["mu10-samtid"], antall: [1, 1, 0, 1, 1], inn: [
    `Nummer fire på konserten skal handle om noe som skjer *nå*. 10B begynner med «ensomhet». Etter tre uker har de et piano som spiller triste akkorder, og alle er lei. «Problemet er at vi har valgt et ord», sier Samira. «Vi må velge en ting.»

### Fra ord til ting

Store temaer er vanskelige å høre. Gjør dem mindre til de får en form.`,
    { tab: [["For stort", "Mindre", "Lite nok til å høres"], ["klima", "snøen kommer senere", "skiheisen som gikk elleve dager"], ["ensomhet", "folk som venter", "en som ringer kommunen for å høre en stemme"], ["stress", "varsler på mobilen", "en melodi som blir avbrutt midt i hver frase"], ["krig", "folk som har flyktet", "nøkkelen til en dør som ikke finnes mer"]], t: "Den siste kolonnen gir deg noe å lage lyd av." },
    `Eksemplet om ensomhet er sant i Lomvær. Birk fortalte det: Noen ringer hver dag, uten å ville noe spesielt. De venter til noen svarer, sier «å, feil nummer», og legger på.

### Fem steg fra tema til musikk

1. **Gjør det lite.** Finn én ting, ett øyeblikk, ett tall.
2. **Finn ut noe.** Les, spør, snakk med dem det gjelder. Du blir overrasket.
3. **Velg en vinkling.** Hvor står du? Er du den som venter, den som svarer, eller telefonen?
4. **Finn en lyd som selv er ideen.** Ikke en lyd som pynter på den.
5. **Prøv den på noen.** Fortell ingenting. Spør hva de hørte.

Steg 4 er det vanskeligste og viktigste. Her er tre skisser der ideen ligger i selve oppførselen til musikken.`,
    { f: F.noter("C4:.5 E4:.5 G4:.5 A4:.5 H4:.5 G4:.5 E4:.5 D4:.5 | C4:.5 E4:.5 G4:.5 r:.5 H4:.5 G4:.5 r:.5 D4:.5 | C4:.5 r:.5 G4:.5 r:.5 H4:.5 r:1.5 | r:1 G4:.5 r:2.5", { takt: "4/4", b: 640, alt: "Et mønster på åtte toner der flere og flere blir borte, til én er igjen" }) + F.lyder([{ bpm: 92, spor: [{ n: "C4:.5 E4:.5 G4:.5 A4:.5 H4:.5 G4:.5 E4:.5 D4:.5 C4:.5 E4:.5 G4:.5 r:.5 H4:.5 G4:.5 r:.5 D4:.5 C4:.5 r:.5 G4:.5 r:.5 H4:.5 r:1.5 r:1 G4:.5 r:2.5", i: "marimba", s: .8 }] }, { bpm: 92, spor: [{ n: "C4:.5 E4:.5 G4 C4:.5 E4:.5 G4 C4:.5 E4:.5 G4 C4:.5 E4:.5 G4", i: "piano", s: .7 }, { n: "r:.5 F#4:.5 D#4:.5 F#4 r:.5 F#4:.5 D#4 F#4:.5 r:.5 F#4:.5 D#4:.5 F#4", i: "trompet", s: .7 }] }, { bpm: 80, spor: [{ n: "C4+E4+G4:4 F4+A4+C5:4 G4+H4+D5:4 C4+E4+G4:4", i: "kor", s: .7 }, { n: "r:2 F#5:.5 r:3.5 F#5:.5 r:3.5 F#5:.5 r:3.5 F#5:.5 r:1", i: "klokkespill", s: .7 }] }], { navn: ["Skisse 1", "Skisse 2", "Skisse 3"] }), t: "Skisse 1 (i notene): Åtte toner mister flere og flere, til én er igjen. Det kan være et språk, en fugleart eller en bygd. Skisse 2: To stemmer i hver sin toneart avbryter hverandre. Skisse 3: Alle synger det samme, og én tone passer aldri inn." },
    `### La tallene spille

**Sonifisering** betyr å gjøre tall om til lyd. Regelen er din: Høyere tall kan gi høyere tone, lengre tone, flere slag eller mer stillhet. Men den må være fast, ellers forteller lyden noe annet enn tallene.`,
    { eks: "Birk gir klassen gjennomsnittlig ventetid på kommunens telefon i én uke: 9, 6, 4, 4 og 1 minutter. Lag en melodi av det.", f: maaling(), los: ["**Velg område:** Minste tall er 1, og største er 9. Velg en skala med nok toner: d-moll-skalaen fra C4 og oppover.", "**Lag regelen:** 1 minutt = C, og hvert minutt mer er ett trinn opp i skalaen: 1 = C, 2 = D, 3 = E, 4 = F, 5 = G, 6 = A, 7 = B, 8 = C, 9 = D.", "**Bruk den:** 9 → D (høy), 6 → A, 4 → F, 4 → F, 1 → C.", "**Hør etter:** D – A – F – F – C går nedover, som et sukk. Fredag er best.", "**Er regelen ærlig?** Ja: Avstanden mellom tonene følger avstanden mellom tallene. Hadde vi valgt fritt «fordi det låt bedre», ville det bare vært en melodi.", "**Ekstra idé:** La lengden på *pausen* mellom tonene være ventetiden. Ett slag per minutt gir 24 slag stillhet. Da må publikum vente selv."] },
    `Dawit prøvde den siste ideen på klassen. Etter seks slag stillhet begynte folk å se på hverandre. Etter ni kremtet noen. «Der», sa han. «Der er låta.»

### Folk eier sin egen historie

Musikk om samtiden handler nesten alltid om noen. Spør deg:

- Vet den det gjelder, om dette?
- Kan hen kjennes igjen, selv uten navn?
- Hva ville hen sagt om hen satt på første rad?
- Er det min historie å fortelle, eller kan jeg fortelle om *møtet* med den?

Samira valgte det siste. I sangen hennes er det ikke den ensomme som snakker, men den som tar telefonen.

### Vis, ikke si

«Hun er så ensom at det gjør vondt» forteller lytteren hva hen skal føle. «Hun legger fram to kopper, av gammel vane» lar lytteren finne det ut. Det samme gjelder i lyd. Ikke legg triste fioliner under noe trist. La noe mangle.`,
    { gjor: "1. Velg et tema fra lista eller et eget. Gjør det mindre tre ganger, til det er én ting.\n2. Finn ett tall eller én setning fra noen det gjelder. Skriv ned kilden, og spør om lov hvis det er en person.\n3. Lag en skisse på 30 sekunder der ideen ligger i oppførselen: noe forsvinner, noe avbrytes, noe kommer for sent.\n4. Spill den uten forklaring for to personer. Skriv ned nøyaktig hva de sier.\n5. Endre én ting. Gi den en tittel som hjelper, men ikke røper alt.", navn: "Fra tema til skisse" },
    { feil: "«Det må være tekst, ellers skjønner ingen hva det handler om.»", rett: "De trenger ikke skjønne alt. En tittel og en lyd som oppfører seg på en bestemt måte, kan være nok. Spør hva de opplevde, og ikke om de gjettet riktig." }
  ], oppg: [
    O(1, "Hva er sonifisering?", "Å gjøre tall eller målinger om til lyd etter en fast regel."),
    O(2, "Gjør temaet «plast i havet» mindre to ganger, til noe som kan høres.", "For eksempel: plast på stranda her → den ene hansken som skyller inn hver vår. Eller: lyden av en flaske som ruller mellom steinene."),
    O(3, "Bruk regelen 1 = G, 2 = A, 3 = H, 4 = C, 5 = D på tallene 5 – 4 – 2 – 2 – 1. Hvilke toner blir det, og hvilken vei går melodien?", "D – C – A – A – G. Den går nedover."),
    O(4, "Tre elever vil lage en låt om en medelev som har flyttet hit alene fra et land i krig. Hva bør de gjøre før de skriver noe, og hva kan de gjøre hvis svaret er nei?", "De må spørre eleven, uten press og uten at andre hører på. Sier hen nei, kan de skrive om noe annet eller om sitt eget møte med temaet, uten detaljer som gjør at noen kan kjenne hen igjen."),
    O(5, "Lag to ulike sonifiseringer av de samme fem tallene, én som gjør utviklingen dramatisk og én som gjør den rolig. Hva sier det om hvor ærlig lyd kan være?", "For eksempel samme tall som tonehøyde i dype, sterke messingtoner og i en svak harpe. Tallene er like, men valgene rundt styrer hva vi føler. Derfor bør den som bruker sonifisering, fortelle hvilken regel og hvilke valg som er brukt.")
  ] },

  { navn: "Test deg selv: kapittel 4", km: "KM13736 KM13733", inn: [
    `Nå skal du skrive om musikk så noen som ikke har hørt den, får lyst til å høre. Og så noen som *har* hørt den, sier: «Ja, akkurat der.»

### Et eksempel å plukke fra hverandre

Teksten er skrevet av en elev om en tenkt låt, «Rom 14».`,
    { f: F.kilde("«Rom 14» begynner med bare en ventilasjonslyd og et piano som spiller de samme to tonene. Jeg trodde først at noe var galt med filen. Etter 40 sekunder kommer stemmen, svært nær, som om noen hvisker på den andre siden av en vegg.\n\nTrommene kommer ikke før 1:55. Da har jeg ventet på dem så lenge at det nesten gjør vondt når de er der. Og så varer de bare i åtte takter.\n\nLåta er i dur, men jeg opplever den som trist. Jeg tror det er fordi melodien alltid stopper ett trinn over grunntonen. Den kommer aldri hjem.", { slag: "Elevtekst", tittel: "Om å vente på trommene", tenkt: true }) },
    `**Hva eleven gjør bra**

- Hen gir **tidspunkter**: 40 sekunder, 1:55. Vi kan lete selv.
- Hen skiller mellom det hen **hører** («i dur», «ett trinn over grunntonen») og det hen **opplever** («trist»), og kobler dem med *fordi*.
- Hen innrømmer at hen først tok feil. Det gjør teksten troverdig.
- Hen beskriver **forventning** uten å bruke ordet: å vente på trommene, og at de varer for kort.

**Hva som kan bli bedre**

- Vi får ikke vite hvem som har laget låta, eller når. Opphav skal alltid være med.
- «Ventilasjonslyden» fortjener én setning til. Hvorfor er den der? Er det en virkelig lyd fra et sted? Da er vi over i lydkunst og kan knytte det til Schaeffer og lydlandskap.
- Hva slags musikk er dette i slekt med? En setning om sjanger kunne hjulpet leseren.

### Når du skal knytte musikk til historie

Den vanligste svakheten i slike svar er at historien og musikken står i hvert sitt avsnitt og ikke snakker sammen. Først tre linjer om apartheid, så tre linjer om en melodi. Bind dem med spørsmålet: **Hvor i musikken kan jeg høre dette?** I *Nkosi Sikelel’ iAfrika* synger alle samtidig, langsomt og uten solist. Det passer for en folkemengde som skal være samlet uten å ha øvd. *Der* møtes historien og musikken.`,
{ eks: "Bruk spørsmålet «Hvor i musikken kan jeg høre dette?» på ragtime.", los: ["**Historien, kort:** I årene rundt 1899 ble noter til piano solgt i store mengder i USA. Mange svarte musikere levde av å spille på barer og i dansesaler, og hadde få andre veier inn i musikklivet.", "**Hvor hører jeg dansesalen?** I venstre hånd: jevn bass og akkord, som en marsj. Folk skal finne beina.", "**Hvor hører jeg den afroamerikanske tradisjonen?** I høyre hånd: tonene legges mellom slagene, og to rytmer går mot hverandre.", "**Hvor hører jeg notesalget?** I formen: korte deler på 16 takter som gjentas, slik at stykket kan læres av folk som spilte hjemme.", "**Sett sammen:** «I *Maple Leaf Rag* møtes to verdener i to hender. Den venstre marsjerer slik publikum var vant til, og den høyre nekter å følge slagene.» Nå snakker historien og musikken sammen."] },
    `### Tre feil som er lette å rette

**For mange adjektiver.** «Vakker, vemodig og suggererende» er tre ord for at du likte det. Velg ett, og bruk plassen på *hvorfor*.

**Alt i samme rekkefølge.** «Først kommer introen, så kommer verset, så kommer refrenget.» Da lager du en innholdsliste. Begynn heller med det øyeblikket du husker best, og forklar hvordan musikken førte deg dit.

**Fagord uten jobb.** «Låta har et ostinat.» Ja vel, og så? Fortell hva ostinatet gjør: Det holder deg fast på stedet mens alt rundt forandrer seg.

Les til slutt teksten høyt for noen. Der du selv snubler, snubler nesten alltid leseren også. Der den andre ser opp, har du skrevet noe hen fikk lyst til å høre.`,
  ], oppg: [
    O(1, "Hvilket ord i elevteksten viser at hen kobler det hen hører, med det hen opplever?", "«Fordi»: Hen opplever låta som trist fordi melodien alltid stopper ett trinn over grunntonen."),
    O(2, "Hva heter en figur på to toner som gjentas uendret, som i pianoet i «Rom 14»?", "Et ostinat."),
    O(3, "Trommene kommer etter 1:55. Låta går i 96 slag i minuttet og 4/4. Omtrent hvor mange takter har lytteren ventet?", "1:55 er 115 sekunder. 115 · 96 : 60 = 184 slag. 184 : 4 = 46 takter."),
    O(4, "Velg en sjanger og en historisk hendelse, og skriv tre setninger som svarer på «Hvor i musikken kan jeg høre dette?».", "For eksempel: Reggae vokste fram på Jamaica på slutten av 1960-tallet, få år etter at landet ble selvstendig i 1962. Du kan høre et ønske om noe eget i at tyngden er flyttet bort fra eneren, der amerikansk pop la den. Tekstene sang om fattigdom og frihet på det språket folk snakket."),
    O(5, "Skriv en omtale på 120 til 150 ord av et stykke fra dette kapitlet. Den skal ha to tidspunkter eller taktnumre, tre fagord, ett «fordi» og en opplysning om historien.", "Et godt svar er så konkret at en annen kan finne stedene du skriver om. Kontroller: Er opphav og år med? Forklarer «fordi» noe man kan høre? Henger historien sammen med musikken?")
  ] }
  ],
  sam: ["Motiv, sekvens og ostinat: store verk kan bygges av svært lite.", "Si hva du hører før du sier hva du opplever, og bind det sammen med «fordi».", "Sjangre blir til av møter, teknologi og behov. Slavebundne afrikanere og etterkommerne deres la grunnlaget for mye av dagens popmusikk.", "Protestsanger samler, avslører og sørger. Én tanke i refrenget, ett bilde i verset.", "Gjør temaet lite, og finn en lyd som er ideen.", "Folk eier sin egen historie."] }
]; }];
}
