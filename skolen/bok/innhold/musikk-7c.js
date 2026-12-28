/* Musikk 7, kapittel 3: Tredje uke. Rammen og løsningen står øverst i musikk-7.js */
BOKER["musikk-7"].mer = [...(BOKER["musikk-7"].mer || []), () => {
const { forlop, S, GUL, ROD, BLA, FARGE, SVAK, PAPIR, P, C, E, R, G, TX, strek, pil, fig, seri, flate, instr, stykke, nummer, partitur, heisfasade, kinosal, byste, KORT, sang, O, liten, skjema, tomme, GROOVE } = BOKER["musikk-7"].v(), VERKTOY = BOKER["musikk-7"].v();
// Hvem som spiller i hvilken del: rader med navn, og ett felt per del
const lagkart = (deler, rader) => { const w = 480 / deler.length, h = 56 + rader.length * 40; return fig(640, h, R(0, 0, 640, h, "#f8f9fc", 12, 1.6, "#c9cfdd") + deler.map((d, i) => TX(148 + i * w + w / 2, 32, d, { s: 17 })).join("") + rader.map(([n, l, f], j) => TX(136, 72 + j * 40, n, { s: 18, a: "end" }) + deler.map((_, i) => R(150 + i * w, 48 + j * 40, w - 5, 33, l[i] === "x" ? f || FARGE[j + 1] : "#fff", 5, 1.6, l[i] === "x" ? S : "#c9cfdd")).join("")).join(""), `Kart over hvem som spiller i delene ${deler.join(", ")}. ${rader.map(([n, l]) => `${n} er med i ${[...l].filter(x => x === "x").length} av ${deler.length}`).join(", ")}`, 620); };
// Åtte ruter for åtte takter. ord: { takt: [ord, nummer] }
const taktruter = (ord, alt) => fig(640, 176, R(0, 0, 640, 176, PAPIR, 12, 1.8) + seri(8, i => { const x = 14 + i % 4 * 154, y = 12 + Math.floor(i / 4) * 78, o = ord[i + 1]; return R(x, y, 146, 70, o ? SVAK[o[1]] : "#fff", 7, 2) + TX(x + 10, y + 21, i + 1, { s: 16, a: "start", f: "#5a6480" }) + (o ? TX(x + 73, y + 50, o[0], { s: 23, f: FARGE[o[1]] }) : ""); }), alt, 640);
VERKTOY.taktruter = taktruter; VERKTOY.lagkart = lagkart;
// Lydbilde: grafisk partitur til heisen
const heislyd = () => fig(640, 250, R(0, 0, 640, 250, "#fffefa", 12, 1.8) + seri(7, i => strek(`M${40 + i * 93} 24V214`, "#e3e6ef", 1.4) + TX(40 + i * 93, 236, i * 5, { s: 16, v: 500, f: "#5a6480" })) + TX(620, 236, "s", { s: 16, v: 500, f: "#5a6480" })
  + P("M40 178Q70 168 100 178T160 178T220 178T280 178T340 178T400 178V200H40Z", "#cfd7ea", 2) + seri(5, i => C(66 + i * 14, 80, 5, ROD, 0)) + strek("M150 150C240 150 300 60 396 48", BLA, 7) + P("M404 30L420 90L436 26L446 104L460 40", "none", 4, ROD) + seri(4, i => C(570 + i * 16, 70 + i * 26, 11 - i * 2, GUL, 2)) + strek("M556 196H600", S, 3), "Grafisk partitur for heisen. Tiden går fra 0 til 30 sekunder: bølger nederst, fem prikker, en strek som stiger, takkete streker, tomt felt og fire sirkler som faller", 640);
// Pianorull med de seks tonene i trinnene C4 til C5. l: [[tone 0–7, start, lengde], …] på 16 ruter
const pianorull = (l, f = FARGE[6], { nett = 16 } = {}) => { const T = ["C", "D", "E", "F", "G", "A", "H", "C"], w = 560 / 16; return R(0, 0, 620, 8 * 26 + 26, "#f8f9fc", 8, 2) + seri(8, i => R(48, 22 + (7 - i) * 26, 562, 26, i % 2 ? "#fff" : "#eef2fa", 0, 0) + TX(24, 41 + (7 - i) * 26, T[i], { s: 17 })) + seri(17, i => strek(`M${48 + i * w} 22V230`, i % 4 ? "#dfe4ef" : "#9aa6c0", i % 4 ? 1 : 2)) + seri(4, i => TX(52 + i * 4 * w, 17, i + 1, { s: 15, a: "start", f: "#5a6480" })) + l.map(([t, s, d]) => R(48 + s * w, 24 + (7 - t) * 26, d * w - 2, 22, f, 4, 1.6)).join(""); };
VERKTOY.pianorull = pianorull;
return [
{ navn: "Tredje uke: Kle på musikken", f: kinosal({ etasje: 3, alt: "Kinosalen i uke 3. Lampen for tredje etasje lyser over heisdøra" }), laer: ["å bygge et arrangement i lag, så musikken får kontrast", "å lage lyder og lydbilder til en scene", "å bruke et musikkprogram til å ta opp, sette sammen og mikse"],
  inn: [
    `Alle de seks numrene finnes nå. De varer åtte takter hver, og så er det slutt.

«Åtte takter i 138 slag i minuttet er fjorten sekunder», sier Mio. «Vi kan ikke be folk kjøpe billett til fjorten sekunder rock.»

Denne uka skal åtte takter bli til en hel låt. Dessuten er heisen helt stille, og det kan den ikke være.`,
    { tenk: "Regn ut hvor lenge refrenget til hver gruppe varer. Alle har åtte takter i 4/4, altså 32 slag. Tempoet er 84, 92, 132, 138, 90 og 120 slag i minuttet.", linjer: 3, svar: "32 slag delt på tempoet og ganget med 60: ballade 22,9 s, barokk 20,9 s, jazz 14,5 s, rock 13,9 s, hiphop 21,3 s, elektronisk 16 s." }
  ],
  del: [
  { navn: "Arrangere: bygg i lag", ferd: ["mu7-arrangere"], antall: [1, 1, 1, 1, 0], inn: [
    `Elle spiller refrenget til gruppe 4 fire ganger på rad med alt på fullt. Etter andre gang begynner folk å se på telefonen.

Å **arrangere** er å bestemme alt rundt melodien: hvem som spiller, når de kommer inn, hvor høyt det ligger, og hvordan låta vokser. Melodien kan være helt lik hver gang. Det er resten som forteller.

Et arrangement er bygd av **lag**:

- **Melodien** er det vi nynner etterpå.
- **Bassen** er bunnen.
- **Akkordene** er fargen.
- **Trommene** er motoren.
- **Motstemmen** svarer når melodien puster.

Hvor mange lag som klinger samtidig, og hvor tett de ligger, heter **tekstur**. Tynn tekstur har få lag og mye luft. Tykk tekstur har mange. Vil du at refrenget skal føles stort, må verset være lite. Det er **kontrasten** folk hører.`,
    { f: lagkart(["Intro", "Vers", "Refr.", "Vers", "Refr.", "Bro", "Refr."], [["Sang", "-xxxxxx", FARGE[4]], ["Gitar", "x-x-x-x", FARGE[5]], ["Bass", "-xxxx-x", FARGE[3]], ["Trommer", "--xxx-x", FARGE[1]], ["Motstemme", "------x", FARGE[2]]]), t: "Formkartet til gruppe 4. En farget rute betyr at instrumentet er med. Se hvor tynn brua er, rett før det siste refrenget." },
    `### Hvert lag trenger plass

Ligger bass, gitar og piano i det samme **leiet**, blir det grøt. La bassen ha de dype tonene, akkordene midten og melodien det øverste. Spill gjerne færre toner. En pause er også et valg.

### Overganger

Lytteren må få vite at noe nytt kommer. Et **fill** er en liten overgang på trommene i den siste takten før en ny del. Du kan også stoppe alt i ett slag, eller la én tone gli oppover.

### Delene

- **Intro**: åpningen.
- **Vers**: samme melodi, ny tekst hver gang.
- **Refreng**: det alle husker.
- **Bro**: noe helt annet, som gir oss lyst på refrenget igjen.
- **Outro**: avslutningen.

I det siste refrenget kan noen synge en **overstemme** som ligger over melodien.`,
    { eks: "Refrenget til gruppe 4 er åtte takter. Lag en form som varer mellom halvannet og to minutter i 138 slag i minuttet.", los: ["**Hvor mange slag er det i minuttet?** 138. Det er 138 : 4 = 34,5 takter.", "**Hvor mange takter trengs?** 1,5 minutter er ca. 52 takter, og 2 minutter er 69.", "**Fordel dem:** intro 4, vers 8, refreng 8, vers 8, refreng 8, bro 8, refreng 16. Det blir 60 takter.", "**Sjekk:** 60 : 34,5 = 1,74 minutter, omtrent 1 minutt og 44 sekunder. Det holder."] },
    { ...nummer(4, "Nå er det nok!"), t: "Refrenget til gruppe 4, i A-dur. Det første ordet skal lande som et spark i døra." },
    { gjor: "1. Bassen spiller grunntonen fire ganger i hver takt: A, E, Fiss, D.\n2. Trommene spiller basstromme på 1 og 3 og skarptromme på 2 og 4.\n3. Rop det første ordet, og hold det i to slag. La instrumentene være stille der den første gangen.\n4. Er A-dur for høyt eller for lavt? Flytt til G-dur: G, D, Em, C.\n5. Lag formkart før dere øver. Bestem hvem som *ikke* spiller i verset.", navn: "Slik gjør dere" },
    { feil: "Å legge til ett instrument til hver gang noe låter tynt.", rett: "Prøv å ta bort noe i delen foran. Da låter refrenget større, uten at noen spiller mer." },
    `### Kle om en gammel sang

En sang kan bli en helt annen når du skifter instrumenter, groove, tempo eller akkorder. «Scarborough Fair» har vært sunget med lutt, gitar, kor og synth. Prøv selv.`,
    ...sang("scarborough_fair", { deler: [[1, 8], [9, 17]], oversatt: true, gjor: "Sangen er en gåte om umulige oppgaver. Melodien er gammel, og den høres verken ut som vanlig dur eller vanlig moll.\n\n1. **Utgave 1, tynn:** én stemme og én gitar som spiller bare på eneren.\n2. **Utgave 2, stor:** alle synger, trommene går i 3/4, og bassen spiller grunntonene.\n3. **Utgave 3, omvendt:** begynn stort, og ta bort ett lag for hver linje.\n4. Velg den dere liker best. Skriv formkart for den.", navn: "Tre utgaver" }),
    { gjor: "Lag et formkart for refrenget til din egen gruppe eller en sang du kan. Sett kryss der instrumentet eller stemmen er med. Minst én del skal ha bare ett eller to lag.", navn: "Ditt eget formkart", f: skjema([["", "Intro", "Vers", "Refreng", "Bro", "Refreng"], ["", "", "", "", "", ""], ["", "", "", "", "", ""], ["", "", "", "", "", ""], ["", "", "", "", "", ""]], 26), bred: true }
  ], oppg: [
    O(1, "Hvilket lag er det?\n\na) det vi nynner etterpå\n\nb) de dypeste tonene\n\nc) svarer når sangeren puster", "a) melodien b) bassen c) motstemmen"),
    O(2, "Se på formkartet til gruppe 4. I hvilken del er bare sangen med?", "I brua."),
    O(3, "Et vers har sang, bass, trommer, gitar og piano. Refrenget har akkurat de samme. Gi to forslag som gjør refrenget større uten nye instrumenter.", "For eksempel: Ta bort piano og trommer i verset, eller la bassen vente til refrenget. Man kan også spille svakere i verset eller synge en overstemme i refrenget.", { linjer: 3 }),
    O(4, "En låt på 72 takter går i 120 slag i minuttet i 4/4. Hvor lenge varer den?", "72 · 4 = 288 slag. 288 : 120 = 2,4 minutter, altså 2 minutter og 24 sekunder.", { linjer: 2 }),
    O(5, "Velg en låt du liker godt. Lytt og skriv formen med tid for hver del. Hvor kommer det største øyeblikket, og hva har artisten gjort rett før?", "Et godt svar har tidspunkter, navn på delene og minst ett virkemiddel, for eksempel at trommene forsvinner i to takter før siste refreng.", { linjer: 6 })
  ] },

  { navn: "Lyddesign: gi heisen en stemme", ferd: ["mu7-lyddesign"], antall: [1, 1, 1, 1, 1], inn: [
    `Gudveig låser opp maskinrommet bak scenen. Der står motoren til heisen, tung som en bil. «Den kan dere ikke starte», sier hun. «Men dere kan låne ørene mine. Først klikket det. Så brummet det. Så kom det et rykk, og så hvinte den hele veien opp.»

Mio skriver det ned. Klikk. Brum. Rykk. Hvin.

En **lyddesigner** lager lydene til film, spill og teater. Det meste du hører på kino, er ikke lyden som var der da de filmet. Noen har laget den etterpå. De som lager skritt, dører og klær for hånd i takt med bildet, heter **foley-artister**. Skritt i snø kan være potetmel i en pose. Bein som knekker, kan være en stilk selleri.

Lyden trenger ikke *være* ekte. Den må *høres* riktig ut.

### Tre lag

- **Atmosfæren** ligger der hele tiden: vind, trafikk, brummingen i en kjeller.
- **Effektene** er det som skjer: en knapp, en dør, et skritt.
- **Musikken** forteller hva vi skal føle.`,
    { eks: "Scenen: Heisføreren våkner i en heis som har stoppet mellom to etasjer. Lag lydbildet.", los: ["**Atmosfære:** svak brumming og et drypp langt nede. Da skjønner vi at det er dypt og tomt.", "**Effekter:** klikk på en knapp, ingenting skjer. Klikk, klikk. Et rykk i en kjetting.", "**Musikk:** to toner som gnisser, veldig svakt.", "**Ta bort:** Rett før døra går opp, blir alt stille i to sekunder. Da hører alle døra."] },
    `### Stillhet er også en lyd

Rett før noe viktig skjer, tar filmskapere ofte bort nesten alt. Da spisser vi ørene. Den neste lyden får all oppmerksomheten, også når den er svak.

### Ekko og romklang

Lyd går omtrent 340 meter i sekundet. Roper du mot en fjellvegg 170 meter unna, går lyden 170 meter fram og 170 meter tilbake. Det er 340 meter, og **ekkoet** kommer etter ett sekund. I en stor sal kommer det tusenvis av små ekko så tett at de flyter sammen. Det heter **romklang**. Et musikkprogram kan legge den til etterpå, så en stemme som er tatt opp i et klesskap, låter som en kirke.`,
    { sim: "ekkotid", o: { avstand: 170 }, tid: .5, t: "Lyden er på vei til veggen. Ekkoet kommer først når den har gått begge veier." },
    `### Skriv det med tegn

Noter passer dårlig til hvin og brumming. Da kan du tegne et **grafisk partitur**. Tiden går fra venstre mot høyre, og lyse lyder står høyt. Resten bestemmer du. Lag en liste over hva tegnene betyr, så andre kan spille det.`,
    { f: heislyd(), t: "Mios partitur for heisen: brumming (bølger), knapp (prikker), hvin (strek som stiger), rykk (takker), stille (tomt) og bjella når døra går opp (sirkler)." },
    { gjor: "Dette skal dere bruke:\n\n- **Brumming:** summ med lukket munn, eller snurr en vifte eller et kjøkkenredskap av plast mot bordet.\n- **Knapp:** en penn med klikk.\n- **Hvin:** en våt finger på et glass, eller en stemme som glir oppover.\n- **Rykk:** nøkler i en metallboks.\n- **Bjelle:** en gaffel i en snor mot en skje.\n\nFordel lydene, følg partituret og bruk en klokke med sekunder. Spill det med lukkede øyne for noen etterpå. Hva ser de for seg?", navn: "Framfør heisen" },
    `### Samme lyd, ny betydning

Et opptak kan bli til mye annet. I **halv fart** blir lyden dypere og større, så en katt kan bli en løve. I **dobbel fart** blir den lys og liten. **Baklengs** høres den ofte uhyggelig ut, for lyden vokser i stedet for å dø ut.`,
    { f: F.lyder([{ bpm: 100, i: "piano", n: "H3 C4 E4 C4 | H3 C4 F4:2 | H3 C4 E4 C4 | A3:4" }, { bpm: 50, i: "cello", n: "H2 C3 E3 C3 | A2:4" }].map(x => ({ bpm: x.bpm, spor: [{ n: x.n.replace(/H/g, "B"), i: x.i, s: .7 }] })), { navn: ["Heisen er i orden", "Heisen er ikke i orden"] }), t: "Samme lille motiv: først på piano i vanlig tempo, så på cello, dypt og sakte. Hør hvordan stedet forandrer seg." },
    { gjor: "Velg et sted: en brygge, en skog om natta, en kantine eller en fremmed planet. Finn fem lyder med ting dere har rundt dere. Tegn et grafisk partitur på 30 sekunder, og framfør det bak en duk eller en dør. De andre skal gjette hvor dere er.\n\nTar dere opp, må dere si fra til alle som kan høres på opptaket.", navn: "Hvor er vi?", f: fig(640, 170, R(0, 0, 640, 170, "#fffefa", 12, 1.8) + seri(7, i => strek(`M${30 + i * 96} 14V136`, "#e3e6ef", 1.4) + TX(30 + i * 96, 158, i * 5, { s: 16, v: 500, f: "#5a6480" })), "Tomt felt til å tegne et grafisk partitur på 30 sekunder", 640), bred: true }
  ], oppg: [
    O(1, "Er det atmosfære, effekt eller musikk?\n\na) en dør som smeller\n\nb) bølger som slår hele tiden\n\nc) en langsom melodi på cello", "a) effekt b) atmosfære c) musikk"),
    O(2, "Hvilke ting ville du brukt for å lage lyden av disse?\n\na) regn\n\nb) en hest på brostein\n\nc) et bål", "For eksempel: a) ris på en bakepapirplate b) to halve kokosnøtter eller begre mot bordet c) cellofan eller bobleplast som krølles", { linjer: 3 }),
    O(3, "Du roper mot en vegg og hører ekkoet etter 0,5 sekunder. Hvor langt unna er veggen?", "Lyden har gått 340 · 0,5 = 170 meter, fram og tilbake. Veggen er 85 meter unna.", { linjer: 2 }),
    O(4, "Hvorfor kan en film bli mer uhyggelig når musikken plutselig stopper?", "Vi blir vant til musikken. Når den forsvinner, skjønner vi at noe er galt, og vi lytter etter hva som kommer.", { linjer: 3 }),
    O(5, "Skriv lydmanus for en scene på 40 sekunder der noen mister noe viktig. Bruk alle de tre lagene, og ta med minst ett sted som er helt stille. Skriv sekundene i margen.", "Et godt manus lar lydene fortelle uten at noen sier hva som skjer. Sjekk at stillheten kommer rett før det viktigste.", { linjer: 7 })
  ] },

  { navn: "Produsenten: fra opptak til ferdig låt", ferd: ["mu7-produsere"], antall: [1, 1, 1, 0, 1], inn: [
    `Heisføreren skal synge en duett med seg selv. Det går ikke på scenen, så Mio tar opp den ene stemmen på forhånd. «Syng nå», sier hen. «Nei. Ikke ennå.»

En **produsent** leder arbeidet med en innspilling. Hen finner lyder, velger opptak og bestemmer hvordan alt skal låte til slutt. Verktøyet er et musikkprogram, ofte kalt en **DAW**. Det finnes gratis programmer til telefon, nettbrett og nettleser. De ser litt forskjellige ut, men delene er de samme.`,
    { f: F.bilde("daw", { navn: true, anim: false, maks: 580 }), t: "Et musikkprogram. Tiden går fra venstre mot høyre." },
    { tab: [["Ord", "Hva det er"], ["**Spor**", "én linje med ett instrument eller én stemme"], ["**Klipp**", "en bit på et spor"], ["**Loop**", "et klipp som gjentas"], ["**Lyd**", "et opptak, for eksempel av stemmen din"], ["**MIDI**", "beskjeder: hvilken tone, når, hvor lenge, hvor sterkt"]] },
    `MIDI er *ikke* lyd. Det ligner mer på noter. Derfor kan du spille inn på piano og etterpå bestemme at det skal være trompet. I en **pianorull** ser du beskjedene som streker: Høyden er tonen, og lengden er hvor lenge den varer.`,
    { f: fig(620, 234, pianorull([[0, 0, 2], [2, 2, 2], [4, 4, 4], [5, 8, 2], [4, 10, 2], [2, 12, 4]]), "Pianorull med seks toner. Fra C går det opp til A og ned igjen til E", 620), t: "En takt i pianorull: C og E er korte, G er lang, og så kommer A, G og en lang E. Rutene viser fire deler av hvert slag." },
    `### Rett opp, men ikke for mye

**Kvantisering** flytter hver tone til nærmeste linje i rutenettet. Det er nyttig når du har bommet litt. Men trommeslagere som svinger, ligger ofte ørlite foran eller bak. Kvantiserer du alt, kan det bli stivt som en metronom.`,
    { rad: [{ f: fig(300, 90, R(0, 0, 300, 90, "#f8f9fc", 8, 2) + seri(5, i => strek(`M${20 + i * 65} 8V82`, "#9aa6c0", 2)) + [14, 92, 143, 226].map(x => R(x, 32, 30, 26, FARGE[5], 4, 1.6)).join(""), "Fire toner som ligger litt utenfor linjene i rutenettet", 300), t: "Før: slik du spilte" }, { f: fig(300, 90, R(0, 0, 300, 90, "#f8f9fc", 8, 2) + seri(5, i => strek(`M${20 + i * 65} 8V82`, "#9aa6c0", 2)) + [20, 85, 150, 215].map(x => R(x, 32, 30, 26, FARGE[1], 4, 1.6)).join(""), "Fire toner som begynner nøyaktig på linjene i rutenettet", 300), t: "Etter kvantisering" }] },
    `### Miksen

Når alle sporene er på plass, skal låta **mikses**. Da bestemmer du hvor sterkt hvert spor skal være, og du kan gi hvert spor sin egen klang:

- **EQ** gir mer eller mindre bass, mellomtone eller diskant.
- **Kompressor** gjør forskjellen på sterkt og svakt mindre.
- **Romklang** får lyden til å høres ut som den er i et rom.

Er et opptak for sterkt, blir toppene kuttet av, og det skurrer stygt. Det heter **klipping**, og det kan ikke repareres etterpå. Hold derfor målerne i det grønne når du tar opp.

### Fra stemme til tall

Mikrofonen gjør lyd om til strøm. **Lydkortet** måler strømmen mange tusen ganger i sekundet og lagrer tallene. Når du spiller av, går det motsatt vei.`,
    { f: F.bilde("lydkort", { navn: true, anim: false, maks: 580 }), t: "Veien fra stemmen til øret." },
    { regel: "1. **Finn et stille rom** med mye tøy. Gardiner, puter og jakker demper klangen.\n2. **Hold avstand** til mikrofonen, omtrent en håndsbredd, og syng litt til siden for den.\n3. **Prøv det sterkeste stedet** først, og skru ned til det ikke klipper.\n4. **Bruk øretelefoner**, så ikke resten av låta kommer med på opptaket.\n5. **Ta tre opptak**, og velg det beste.\n6. **Spør** alle som er med, før du tar opp, og før du deler.", navn: "Et godt opptak på telefonen" },
    { eks: "I opptaket til heisføreren høres ikke teksten når bassen kommer inn. Hva gjør du?", los: ["**Lytt til hvert spor alene.** Er stemmen tydelig uten resten? Ja.", "**Skru ned** det som er i veien, før du skrur opp stemmen. Bassen ned litt.", "**Bruk EQ:** Ta bort det dypeste i stemmen, for der er det bare rumling.", "**Sjekk på to måter:** i øretelefoner og på telefonens egen høyttaler. Er teksten tydelig begge steder, er du ferdig."] },
    { gjor: "Lag åtte takter i et musikkprogram:\n\n1. En trommeloop.\n2. En bass med fire toner, én for hver takt, to ganger: A, F, C, G.\n3. En kort melodi.\n4. Noe som forandrer seg i takt 5.\n\nMiks så melodien høres tydelig. **Eksporter** låta (lagre den som en lydfil), gi den et navn, og spill den for noen.\n\nHar dere ikke noe program? Da er gruppa programmet: Hver person er et spor, og en «produsent» peker på hvem som skal opp, ned eller være stille.", navn: "Din første produksjon" },
    `### Tavla i garderoben

Torsdag ettermiddag tar Aida en tusj og skriver opp alle de seks ordene fra kortene. Ved siden av skriver hun taktnumrene. «Hvis vi setter dem i den rekkefølgen tallene sier, blir det nesten en setning.»`,
    { f: taktruter({ 1: ["NÅ", 4], 2: ["SYNGER", 1], 4: ["ETASJER", 5], 5: ["SEKS", 2], 7: ["SAMMEN", 3], 8: ["ALLE", 6] }, "Åtte ruter for åtte takter. I takt 1 står NÅ, i takt 2 SYNGER, i takt 4 ETASJER, i takt 5 SEKS, i takt 7 SAMMEN og i takt 8 ALLE"), t: "Ordene i taktene som står på kortene." },
    `«*Nå synger etasjer seks sammen alle*», leser Tobias. «Det høres ut som en dårlig oversettelse.»

«Men det er *nesten* riktig», sier Aida.

Fredag 20. november spør de: *Er ordene på kortene teksten til finalen?*

«Nei», sier Ragna. Hun smiler. «Men det var nesten riktig spørsmål.»`,
    { tenk: "Skriv setningen slik du tror den skulle vært. Hvilke ord måtte du flytte? Hvilke grupper hører de ordene til?", linjer: 3, svar: "To ord står på feil sted: *alle* og *etasjer*. De hører til gruppe 6 og gruppe 5. Skriv setningen din i margen, og ta vare på den." }
  ], oppg: [
    O(1, "Er det lyd eller MIDI?\n\na) et opptak av stemmen din\n\nb) beskjeden «spill G i to slag»\n\nc) en hund som bjeffer på et opptak", "a) lyd b) MIDI c) lyd"),
    O(2, "Hva kan du gjøre med et MIDI-spor som du ikke kan gjøre med et opptak av et piano?", "Bytte instrument og flytte eller rette enkelte toner uten å spille på nytt.", { linjer: 2 }),
    O(3, "Et opptak skurrer på de sterkeste ordene. Hva har skjedd, og hva gjør du neste gang?", "Det har klippet: Signalet var for sterkt. Skru ned inngangen eller gå lenger fra mikrofonen, og ta opp på nytt.", { linjer: 2 }),
    O(4, "Tegn melodien *G E C E G:2* i en pianorull. En åttedel er to ruter, og G på slutten varer dobbelt så lenge som de andre.", "G i rute 1–2, E i 3–4, C i 5–6, E i 7–8 og G i 9–12.", { bred: true, f: fig(620, 234, pianorull([]), "Tom pianorull med tonene fra C til C og 16 ruter bortover", 620) }),
    O(5, "Skriv en arbeidsplan for en låt på ett minutt: Hvem gjør hva, i hvilken rekkefølge, og hvordan vet dere at dere er ferdige?", "En god plan har form først, så grunnspor (trommer og bass), så melodi, miks, prøvelytting hos noen andre, retting og eksport.", { linjer: 6 })
  ] }
  ], sam: ["Et arrangement er bygd av lag. Få lag i verset gjør refrenget stort.", "Skriv formkart, så alle vet hvem som er med når.", "Et lydbilde har atmosfære, effekter og musikk. Stillhet er også et virkemiddel.", "Lyd er et opptak. MIDI er beskjeder om toner.", "Miks så det viktigste høres, og spør alltid før du tar opp eller deler."] }
]; }];
