/* Norsk 8, kapittel 4: setningsledd, sterke og svake verb, partisipp, samsvarsbøyning. Se norsk-8.js for rammen rundt. */
{
const { NATT, AMB, GUL8, ROD8, BLA8, GRO8, LIL8, ORA8, GRA8, PAP8, BLK8, nn, p8, r8, c8, t8, ark8, skilt8, boks8, rapport, ramme8, merk8, setn8, lapper8 } = BOKER["norsk-8"].v;

const KLOKKATO = `Klokka to begynner jeg. Da er det ingen som vil ha noe av meg, bortsett fra deigen.

Folk tror at natta er stille. Den er ikke det. Eltemaskinen dunker, og ovnene tikker når de blir varme. Klokka tre kommer lukta. Den går ut gjennom lufteluka og ned Industriveien, og der går den og ser seg om etter noen.

Jeg har bakt brød i trettien år. Brød er et rart yrke. Du lager noe som er borte dagen etter. En snekker kan peke på et hus. Jeg kan peke på deg. Du har sikkert spist noe jeg har laget, og du visste det ikke.

Jeg tar N8 seks minutter over ett. Det er fire minutter på bussen, og jeg har lært meg å sove i tre av dem. Rundt meg sitter de som skal hjem. De har danset, og de har finsko, og noen av dem har bare den ene igjen. De er på slutten av dagen sin, og jeg er på begynnelsen av min. Vi sitter på samme buss, men vi har ikke samme dato.

Klokka ni er jeg ferdig. Da går jeg hjem mot strømmen. Folk ser på meg og tenker at der går det en som har vært ute og festet. Jeg har mel i øyebrynene og en pose under armen.

Når du våkner og det lukter brød, da skal du vite at noen sto opp for det.`;

/* Figur: leddene i en setning flyttes rundt verbalet */
const flytt8 = () => { const rad = (y, l) => l.map(([t, x, b, f]) => r8(x, y, b, 42, `color-mix(in srgb,${f} 18%,var(--kort))`, 6, `stroke="${f}" stroke-width="2.4"`) + t8(x + b / 2, y + 28, t, { s: 19 })).join(""); return ark8(640, 238, r8(238, 6, 134, 218, `color-mix(in srgb,${ROD8} 9%,var(--kort))`, 10) + t8(305, 26, "plass 2", { s: 18, f: ROD8, v: 700 }) + rad(38, [["Jeg", 20, 206, BLA8], ["begynner", 246, 118, ROD8], ["klokka to", 384, 140, GRA8]]) + rad(98, [["Klokka to", 20, 206, GRA8], ["begynner", 246, 118, ROD8], ["jeg", 384, 80, BLA8]]) + rad(158, [["Når alle andre sover,", 20, 206, GRA8], ["begynner", 246, 118, ROD8], ["jeg", 384, 80, BLA8]]), "Tre setninger der verbalet begynner alltid står på andre plass, mens jeg og klokka to bytter plass.", 580); };

const kapittel4 = { navn: "Klokka to", f: skilt8(4), laer: ["å finne verbal, subjekt, objekt, predikativ og adverbial", "å flytte på leddene så setningen får rytme", "å bøye sterke og svake verb riktig", "å skille mellom ligge og legge, sitte og sette", "å bøye adjektivet etter det ordet det hører til"],
  inn: [`Den som går av på Industriveien ti minutter over ett om natta, er bakeren Tor-Arne. Han begynner klokka to. Redaksjonen får bare kjøre første runde og har aldri møtt ham, så Oddgeir sendte med ham en lapp: *Kan du fortelle om jobben din? Høyst fire minutter.*

Svaret kom som en talemelding, 3 minutter og 58 sekunder lang. Jakob skrev den ned ord for ord. Da han leste den høyt for de andre, ble de overrasket. På opptaket hadde det vært en god historie. På papiret var det et rot.

Det er slik det skal være. Vi snakker ikke i ferdige setninger. Vi begynner på nytt, hopper over ord og lar stemmen gjøre resten. Skal det bli en tekst, må noen gjøre jobben med setningene. Dette kapitlet handler om den jobben.`,
    { les: "Klokka to", av: "Tor-Arne, baker. Skrevet ned av Jakob Nes, rettet av Live Sætre. Ramme 4", tekst: KLOKKATO }],
  del: [
    { navn: "Setningen under lupen", ferd: ["s8-setningsledd"], km: "KM14194", inn: [
      `På opptaket begynte Tor-Arne slik: «Jeg begynner jo klokka to da.» I ramma står det «Klokka to begynner jeg.» Ordene er nesten de samme. Likevel er den ene en opplysning og den andre en åpning. For å forstå hva som skjedde, må du kunne plukke en setning fra hverandre.

Et **setningsledd** er en del av setningen med en bestemt jobb. Et ledd kan være ett ord eller mange. Begynn alltid med **verbalet**, for det er det alt henger på.`,
      { tab: [["Ledd", "Slik finner du det", "Eksempel"], ["**verbal**", "Hva skjer, eller hva er?", "Han **har bakt** brød."], ["**subjekt**", "Hvem eller hva + verbalet?", "**Bakeren** sover."], ["**direkte objekt**", "Hva eller hvem + verbal + subjekt?", "Han lager **brød**."], ["**indirekte objekt**", "Til (eller for) hvem?", "Han gir **naboen** et brød."], ["**subjektspredikativ**", "Hva er subjektet? (etter *være, bli, hete*)", "Natta er **stille**."], ["**adverbial**", "Når, hvor, hvordan, hvorfor?", "Han begynner **klokka to**."]] },
      { f: `<div style="display:grid;gap:16px">${setn8([["Tor-Arne", "S"], ["har bakt", "V"], ["brød", "DO"], ["i trettien år", "A"]])}${setn8([["Klokka fire", "A"], ["gir", "V"], ["han", "S"], ["katta", "IO"], ["en skorpe", "DO"]])}${setn8([["Brød", "S"], ["er", "V"], ["et rart yrke", "subjektspredikativ", ORA8]])}</div>` },
      `### Objekt eller predikativ?

*Han spiser et brød. Han er en baker.* De to setningene ser like ut, men *et brød* er noe annet enn han, og *en baker* er det samme som han. Etter verb som *være*, *bli* og *hete* kommer det ikke noe objekt, for ingenting blir gjort med noe. Leddet beskriver subjektet, og det heter **subjektspredikativ**.

### Verbalet står på plass nummer to

Norsk har en regel som er lett å glemme fordi vi alltid følger den: I en vanlig fortellende setning står verbalet på **andre plass**. Bare ett ledd kan stå foran det. Alt annet må vente.`,
      { f: flytt8(), t: "Flytter du et annet ledd fram, må subjektet vike. Verbalet rører seg ikke." },
      `Mange som lærer norsk, sier «Klokka to jeg begynner», for slik er det i mange andre språk, også i engelsk ({en:At two I start}). På norsk blir det feil fordi verbalet havner på plass tre.

### Hva skal vi med det?

Det som står først i setningen, får vekt. Tor-Arne begynner med *Klokka to*, for det er det som er spesielt med ham. Hadde teksten begynt med *Jeg*, ville den lignet på hundre andre.

Når du redigerer din egen tekst, ser du på det første leddet i setningene. Begynner fem på rad med *jeg*, *vi* eller *så*, er det en vane. Flytt fram et adverbial i to av dem, og avsnittet får rytme.`,
      { f: merk8(`Jeg våknet klokka seks. Jeg gikk ut på kjøkkenet. Jeg så en pose på bordet. Jeg kjente lukta av ferskt brød. [1]

Klokka seks våknet jeg. På kjøkkenbordet lå det en pose. Jeg kjente lukta før jeg så den. [2]`, ["Subjektet først fire ganger. Alt er riktig, og alt er like viktig.", "Tid først, så sted, så person. Nå styrer setningene hva vi legger merke til."], { tittel: "Samme morgen to ganger" }) },
      { eks: "Finn leddene: *I går ga Oddgeir passasjerene et valg.*", los: ["**Verbalet først:** Hva skjer? *ga*.", "**Hvem ga?** *Oddgeir*. Det er subjektet, selv om det ikke står først.", "**Hva ga Oddgeir?** *et valg*. Direkte objekt.", "**Til hvem?** *passasjerene*. Indirekte objekt. Prøv: «ga et valg til passasjerene».", "**Når?** *I går*. Adverbial. Det står på plass én, og derfor står subjektet etter verbalet."] },
      { feil: "I «Klokka tre kommer lukta» er *klokka tre* subjektet, for det står først.", rett: "*Lukta* er subjektet, for det er den som kommer. *Klokka tre* er et adverbial.\n\nPlassen sier ikke hvilket ledd det er. Spørsmålet gjør det." },
      { regel: "1. Finn verbalet.\n2. Hvem eller hva + verbalet? Subjekt.\n3. Hva + verbal + subjekt? Direkte objekt. (Etter *være, bli, hete*: predikativ.)\n4. Til hvem? Indirekte objekt.\n5. Når, hvor, hvordan, hvorfor? Adverbial.", navn: "Rekkefølgen er halve jobben" },
      { tenk: "«At du kom, gledet alle.» Hva er subjektet i denne setningen? Hvordan vet du det?", svar: "*At du kom*. Spør: Hva gledet alle? Svaret er hele leddsetningen. Et ledd kan altså være en setning i seg selv. I «Folk tror at natta er stille» er leddsetningen direkte objekt: Hva tror folk?" }
    ], oppg: [
      { grad: 1, sp: "Finn verbalet og subjektet:\na) Ovnene tikker.\nb) Om natta er byen en annen.\nc) Rundt meg sitter de andre.", svar: "a) Verbal: tikker. Subjekt: Ovnene. b) Verbal: er. Subjekt: byen. c) Verbal: sitter. Subjekt: de andre." },
      { grad: 2, sp: "Skriv leddene i setningene:\na) Hun sendte ham en talemelding.\nb) Posen ble våt.\nc) På bussen sov Tor-Arne i tre minutter.", svar: "a) Hun: subjekt. sendte: verbal. ham: indirekte objekt. en talemelding: direkte objekt. b) Posen: subjekt. ble: verbal. våt: subjektspredikativ. c) På bussen: adverbial. sov: verbal. Tor-Arne: subjekt. i tre minutter: adverbial." },
      { grad: 3, sp: "Skriv setningen på tre måter ved å flytte på leddene. Hva får vekt i hver av dem?\n«Oddgeir fant et brudeslør under setet etter midnatt.»", svar: "«Etter midnatt fant Oddgeir et brudeslør under setet.» (tida) «Under setet fant Oddgeir et brudeslør etter midnatt.» (stedet) «Et brudeslør fant Oddgeir under setet etter midnatt.» (tingen, som virker overraskende)" },
      { grad: 4, sp: "Lag én setning til hvert mønster:\na) adverbial – verbal – subjekt – direkte objekt\nb) subjekt – verbal – indirekte objekt – direkte objekt – adverbial\nc) subjekt – verbal – subjektspredikativ, der predikativet er på minst fire ord", svar: "For eksempel: a) Hver natt baker han fire hundre brød. b) Emine viste læreren bildet på mandag. c) Borghild ble en gåte for hele redaksjonen." },
      { grad: 5, sp: "Se på de seks avsnittene i «Klokka to». Skriv opp det første leddet i den første setningen i hvert avsnitt, og si hva slags ledd det er. Hvordan er teksten bygd opp? Hvorfor virker den siste setningen så sterkt?", svar: "Klokka to (adverbial), Folk (subjekt), Jeg (subjekt), Jeg (subjekt), Klokka ni (adverbial), Når du våkner og det lukter brød (adverbial). Klokkeslettene rammer inn teksten fra arbeidsdagen begynner til den er slutt. Den siste setningen flytter blikket fra «jeg» til «du» og sparer det viktigste, «noen sto opp for det», til slutt." }
    ], antall: 1 },
    { navn: "Verb som skifter vokal", ferd: ["s8-sterke-svake"], km: "KM14194 KM14191", inn: [
      `Slik skrev Jakob ned et stykke av talemeldingen, ord for ord:

> … så hang vi opp skiltet, og så hang det der til det brant, altså hele bakeriet brant jo, i nittini, og da hadde vi stått og stekt i to døgn og drikki kaffe, og så smalt det …

Live rettet *drikki* til *drukket* og *hang vi opp* til *hengte vi opp*. Resten lot hun stå. Hvorfor er noen av formene riktige og andre ikke?

### To slags verb

**Svake verb** får en endelse i preteritum: *baker – bakte, kaster – kastet, bor – bodde*. De fleste verb er svake, og nye verb blir det også: *strømmet, googlet, scrollet*.

**Sterke verb** får ingen endelse. De skifter som regel vokal i stedet: *drikker – drakk, skriver – skrev*. De er færre, men de er blant dem vi bruker mest, og derfor må de sitte.`,
      { tab: [["Mønster", "Infinitiv", "Preteritum", "Har …"], ["i – a – u", "drikke, finne, sitte", "drakk, fant, satt", "drukket, funnet, sittet"], ["i – e – e", "skrive, gripe, drive", "skrev, grep, drev", "skrevet, grepet, drevet"], ["y – ø – ø", "fryse, krype, lyve", "frøs, krøp, løy", "frosset, krøpet, løyet"], ["æ/e – a – å", "bære, stjele, skjære", "bar, stjal, skar", "båret, stjålet, skåret"], ["a/å – o – a/å", "dra, slå, ta", "dro, slo, tok", "dratt, slått, tatt"]], t: "Kan du ett verb i et mønster, kan du flere. Men mønstrene lekker: *sitte* får ikke u, og *fryse* får o." },
      `### Når samme verb finnes i to utgaver

Noen verb har både en sterk og en svak bøyning, og de betyr ikke helt det samme. Den **sterke** brukes når noe skjer av seg selv. Den **svake** brukes når noen gjør noe med noe.`,
      { tab: [["Av seg selv (sterk)", "Noen gjør det (svak)"], ["Skiltet **hang** over døra.", "Vi **hengte** opp skiltet."], ["Bakeriet **brant** i 1999.", "Han **brente** brødene."], ["Det **smalt** i kjelleren.", "Hun **smelte** igjen døra."], ["Blyanten **knakk**.", "Hun **knekte** blyanten."]] },
      `Et triks: Har setningen et **direkte objekt**, er det nesten alltid den svake formen. *Vi hengte opp hva? Skiltet.* Da er setningsledd nyttig igjen.

Det samme skillet finnes i par som *synke* og *senke*, *våkne* og *vekke*, *ligge* og *legge*. De to siste er så vanskelige at de får sitt eget delkapittel.

### Dialekten din har også regler

*Har drikki*, *har drukke*, *har drøkke*: Slik sier mange av oss det, og det er ikke feil. Det er dialekt, og dialekter følger sine egne mønstre. Men når du skriver bokmål, gjelder formene i Bokmålsordboka. De finner du på **ordbokene.no**. Skriv inn verbet, og velg «vis bøyning».`,
      { visste: "Noen verb kan bøyes på begge måter uten at betydningen endrer seg: *grov* eller *gravde*, *fnøs* eller *fnyste*. Gjennom historien har mange sterke verb gått over til å bli svake. Det går sjelden andre veien." },
      { eks: "Fyll inn riktig form av *henge* og *brenne*: «Jakka ___ på knaggen. Noen hadde ___ den der. Da det begynte å ___, var det han som ___ papirene i ovnen, som fikk skylda.»", los: ["*Jakka ___ på knaggen.* Ingen gjør noe med noe: sterk form, **hang**.", "*Noen hadde ___ den der.* Etter *hadde* kommer partisippet, og det er likt for begge: **hengt**.", "*Da det begynte å ___* Etter *å* står infinitiv: **brenne**.", "*han som ___ papirene* Papirene er objekt, altså svak form: **brente**."] },
      { feil: "Jeg har aldri stjelt noe, men i går springte jeg på rødt lys.", rett: "Jeg har aldri stjålet noe, men i går sprang jeg på rødt lys.\n\nÅ gi et sterkt verb svak endelse er den vanligste verbfeilen. Er du i tvil, slår du opp." },
      { regel: "- **Svake verb**: endelse i preteritum (*bakte, kastet, bodde*).\n- **Sterke verb**: ingen endelse, ofte ny vokal (*drakk, skrev, bar*).\n- To utgaver av samme verb: med objekt brukes den svake (*hengte noe*), uten objekt den sterke (*hang*).\n- Lær verbet i tre: *drikke – drakk – har drukket*.", navn: "Husk" },
      { tenk: "Et lite barn sier: «Jeg drikkte opp melka og finnte koppen.» Barnet har aldri hørt noen si *drikkte*. Hva viser det om hvordan vi lærer språk?", svar: "Barnet har funnet regelen for svake verb på egen hånd og bruker den på alle. Hadde barn bare hermet, ville de aldri laget slike former. De lærer regelen først og unntakene etterpå." }
    ], oppg: [
      { grad: 1, sp: "Skriv preteritum og *har*-formen:\na) skrive\nb) finne\nc) bære\nd) bake\ne) fryse", svar: "a) skrev, har skrevet b) fant, har funnet c) bar, har båret d) bakte, har bakt e) frøs, har frosset" },
      { grad: 2, sp: "Velg riktig form:\na) Lampa (hang / hengte) over bordet.\nb) Han (hang / hengte) opp plakaten.\nc) Døra (smalt / smelte) igjen av seg selv.\nd) Hun (brant / brente) seg på plata.", svar: "a) hang b) hengte c) smalt d) brente (*seg* er objekt)" },
      { grad: 3, sp: "Skriv en scene på seks–åtte setninger i preteritum. Bruk minst seks av disse verbene: *gripe, slippe, bite, le, stjele, løpe, skrike, bli, krype*.", svar: "Formene er: grep, slapp, bet, lo, stjal, løp, skrek, ble, krøp. (Ordboka godtar også *greip, beit, skreik* og *blei*.) Kontroller at alle står i preteritum, og at scenen henger sammen og ikke bare er en liste." },
      { grad: 4, sp: "Finn fem feil i verbformene og rett dem:\n«Klokka to hadde han alt drikket tre kopper. Ovnen brente godt, og på veggen hengte det gamle skiltet. Så skjærte han brødet og bærte det ut på trappa.»", svar: "drikket → drukket, brente → brant, hengte → hang, skjærte → skar, bærte → bar." },
      { grad: 5, sp: "Noen mener at alle sterke verb burde få svake endelser, så språket ble lettere å lære: *drikkte, skrivde, finnte*. Skriv et kort innlegg for eller imot. Ta med et argument om dem som lærer norsk som voksne, og et om alt som alt er skrevet.", svar: "For: Det blir færre former å pugge, og språket forandrer seg i den retningen likevel (*gravde* ved siden av *grov*). Imot: De sterke verbene er blant de vanligste, så folk hører dem hele tiden og lærer dem raskt. Eldre tekster ville blitt vanskeligere å lese, og ingen kan bestemme hvordan folk snakker. Et godt innlegg svarer på det beste motargumentet." }
    ], antall: 1 },
    { navn: "Ligget, lagt, sittet, satt", ferd: ["s8-partisipp"], km: "KM14194 KM14191", inn: [
      `Tor-Arne sa på opptaket: «Så hadde jeg lagt der og sovet i tre minutter.» Live stoppet avspillingen. «Hva hadde han lagt?» spurte hun. «Seg selv», sa Jakob. «Da må det stå *seg*», sa Live, «eller så må det stå *ligget*.»

*Ligge* og *legge* er to forskjellige verb. Det samme gjelder *sitte* og *sette*. De blandes fordi formene ligner på hverandre, og fordi noen av dem faktisk uttales likt i mange dialekter.`,
      { tab: [["", "Nå", "I går", "Har …"], ["**ligge** (være et sted)", "ligger", "lå", "ligget"], ["**legge** (plassere noe)", "legger", "la", "lagt"], ["**sitte** (være et sted)", "sitter", "satt", "sittet"], ["**sette** (plassere noe)", "setter", "satte", "satt"]] },
      { f: ark8(640, 236, r8(20, 150, 280, 12, "var(--ink)", 3) + r8(340, 150, 280, 12, "var(--ink)", 3) + p8("M86 150V206M234 150V206M406 150V206M554 150V206", "none", "var(--ink)", 7) + r8(100, 116, 120, 32, "#d9a45c", 14, `stroke="#8a5a24" stroke-width="3"`) + p8("M124 118L132 134M150 117L158 133M176 118L184 134", "none", "#8a5a24", 3) + `<g transform="rotate(-14 480 84)">${r8(420, 62, 120, 32, "#d9a45c", 14, `stroke="#8a5a24" stroke-width="3"`)}${p8("M444 64L452 80M470 63L478 79M496 64L504 80", "none", "#8a5a24", 3)}</g>` + p8("M480 104V134M470 124L480 136L490 124", "none", ROD8, 5) + t8(160, 34, "Brødet ligger.", { s: 23 }) + t8(480, 34, "Han legger brødet.", { s: 23 }) + t8(160, 228, "Det er der.", { s: 18, v: 500 }) + t8(480, 228, "Noen plasserer noe.", { s: 18, v: 500 }), "To bord. På det første ligger et brød. Over det andre holder noen på å legge ned et brød.", 540) },
      `### Trikset med e-en

Verbene med **e** i infinitiv, *l**e**gge* og *s**e**tte*, trenger et objekt. Du legger *noe*. Du setter *noe*. Verbene med **i** klarer seg alene. Spør derfor alltid: **Hva** har du lagt? Har du ikke noe svar, skal det stå *ligget*.

- Jeg har **ligget** på sofaen hele dagen. (Hva har jeg lagt? Ingenting.)
- Jeg har **lagt** telefonen på sofaen. (Hva? Telefonen.)
- Hun har **sittet** i sete 3 i mange år.
- Hun har **satt** fra seg veska.

*Å legge seg* er med *e* fordi det har et objekt, nemlig *seg*. Derfor heter det *jeg la meg klokka ti* når du gikk til sengs, og *jeg lå våken til tolv* etterpå.

### Formen etter *har* og *hadde*

Etter *har* og *hadde* står alltid **partisippet**, den tredje formen i verbrekka: *har drukket, har gått, hadde fått*. Aldri preteritum. «Jeg har drakk» sier nesten ingen, men «hadde han fikk vite det» glir fort forbi.

### Formen etter *kunne, skulle, burde* og *ville*

Etter disse hjelpeverbene står **infinitiv**: *kunne gjøre, skulle ha gjort*. Når det gjelder noe som ikke ble noe av, får du tre verb på rad. Da er det *ha* som er infinitiven, og ikke *hadde*:`,
      { tab: [["Feil", "Riktig"], ["Du kunne hadde sagt det.", "Du kunne ha sagt det."], ["Jeg skulle har vært der.", "Jeg skulle ha vært der."], ["Vi burde har ringt.", "Vi burde ha ringt."]], t: "Du kan ofte sløyfe *ha*: «Jeg skulle vært der» er også riktig." },
      { eks: "Rett teksten: «Jeg har satt på bussen i en time. Veska har lagt på setet, og jeg burde hadde lagt den på gulvet.»", los: ["*Har satt på bussen:* Hva har du satt? Ingenting. **Har sittet.**", "*Veska har lagt på setet:* Veska har ikke lagt noe. Den har vært der. **Har ligget.**", "*Burde hadde lagt den:* Etter *burde* står infinitiv: **burde ha lagt**. *Lagt* er riktig, for her er det et objekt: *den*.", "Ferdig: «Jeg har sittet på bussen i en time. Veska har ligget på setet, og jeg burde ha lagt den på gulvet.»"] },
      { feil: "Nøklene la på bordet da jeg gikk.", rett: "Nøklene lå på bordet da jeg gikk.\n\nHva la nøklene? Ingenting. De *var* der. *La* er fortid av *legge* og må ha et objekt: *Jeg la nøklene på bordet.*" },
      { regel: "- Kan du svare på **hva**? Bruk *legge/la/lagt* eller *sette/satte/satt*.\n- Er det bare noe som **er** et sted? Bruk *ligge/lå/ligget* eller *sitte/satt/sittet*.\n- Etter *har/hadde*: partisipp. Etter *kunne/skulle/burde/ville*: infinitiv (*ha*, ikke *hadde*).", navn: "Husk" },
      `Legg merke til at *satt* står to steder i tabellen. *Hun satt i sete 3* er fortid av *sitte*. *Hun har satt fra seg veska* er partisippet av *sette*. Samme form, to verb. Ordklassene lærte deg at setningen bestemmer. Det gjelder her også.`,
      { tenk: "«Det kunne ha gått bra» og «Det kunne gå bra» er begge riktige. Hva er forskjellen i betydning?", svar: "«Det kunne ha gått bra» sier at det ikke gjorde det: Muligheten er forbi. «Det kunne gå bra» sier at muligheten fantes, uten å si hvordan det endte. Ett lite *ha* flytter setningen fra det mulige til det tapte." }
    ], oppg: [
      { grad: 1, sp: "*Ligget* eller *lagt*?\na) Boka har ___ i skuffen siden mars.\nb) Hvem har ___ boka i skuffen?\nc) Snøen har ___ hele vinteren.\nd) Har du ___ deg allerede?", svar: "a) ligget b) lagt c) ligget d) lagt (objektet er *deg*)" },
      { grad: 2, sp: "*Sittet* eller *satt*?\na) Vi har ___ her i to timer.\nb) Hun har ___ koppen på hylla.\nc) I går ___ vi bakerst.\nd) De har ___ i gang et prosjekt.", svar: "a) sittet b) satt c) satt (fortid av *sitte*) d) satt" },
      { grad: 3, sp: "Skriv en kort historie om en katt på fem setninger. Du skal bruke *lå*, *la*, *ligget* og *lagt* riktig, minst én gang hver.", svar: "For eksempel: «Katta lå på vaskemaskinen. Jeg la en genser under den. Da jeg kom tilbake, hadde den ligget der i fire timer. Noen hadde lagt en fisk ved siden av. Det var ikke meg.»" },
      { grad: 4, sp: "Rett teksten. Det er fem feil.\n«Jeg skulle hadde sagt fra. Pakken har lagt på trappa siden fredag, og noen har satt på den. Se, den er helt flat! Jeg la og sov da den kom, så jeg har ikke fikk vite det før nå.»", svar: "skulle hadde → skulle ha (eller bare *skulle sagt*), har lagt → har ligget, har satt på → har sittet på, la og sov → lå og sov, har ikke fikk → har ikke fått." },
      { grad: 5, sp: "Lag en forklaring på *ligge* og *legge* for noen som lærer norsk som voksne. Du har plass til fem linjer og én tegning eller tabell. Prøv den på noen, og skriv hva du måtte forandre.", svar: "En god forklaring bruker få ord, har et eksempel med objekt og et uten, og gir et spørsmål man kan stille seg («Hva?»). Mange oppdager at de må bort fra ord som *objekt* og *infinitiv* og vise med en ting på et bord i stedet." }
    ], antall: 1 },
    { navn: "Adjektivet følger etter", ferd: ["s8-samsvar"], km: "KM14194 KM14191", inn: [
      `Lappen på døra til bakeriet har hengt der siden nittennittini:`,
      { f: boks8(`<div style="text-align:center;font:700 1.08em/1.7 'Schibsted Bok',system-ui,sans-serif">NYBAKTE BRØD HVER DAG!<br>VÅRE BRØD ER BILLIG OG GOD.<br>ET FERSKT BRØD ER ET BILLIGT MÅLTID.</div>`, { b: 430, bg: "#fff8e2" }), t: "Hvor mange feil finner du?" },
      `På norsk retter **adjektivet** seg etter substantivet det beskriver. *En stor bil, et stort hus, mange store hus.* Det heter **samsvarsbøyning**. Engelsk gjør det ikke: {en:a big car, a big house, big houses}. Derfor er det lett å glemme det, særlig når adjektivet står et stykke unna.`,
      { tab: [["", "en- og ei-ord", "et-ord", "flertall"], ["foran", "en **fersk** bolle", "et **ferskt** brød", "**ferske** boller"], ["etter verbet", "Bollen er **fersk**.", "Brødet er **ferskt**.", "Bollene er **ferske**."], ["bestemt", "den **ferske** bollen", "det **ferske** brødet", "de **ferske** bollene"]] },
      `Den midterste raden er den viktige. Adjektivet skal bøyes også når det står **etter** verbet, som subjektspredikativ. *Våre brød er billig*, sto det på lappen, men *brød* er flertall her: *Våre brød er billige*.

I den nederste raden får adjektivet **-e** overalt. Det skjer etter ord som *den, det, de, min* og *dette*: *det gamle huset, min nye sykkel*.

### Adjektiver som ikke vil ha -t

- Adjektiver på **-ig**: *et billig måltid, et viktig møte*. Ikke *billigt*.
- De fleste på **-sk**: *et norsk flagg, et typisk svar*. (Men *et ferskt brød* og *et friskt pust*. Korte ord som *fersk, frisk* og *rask* får -t, men ikke ord for land og språk, som *norsk* og *dansk*.)
- Noen kan ikke bøyes i det hele tatt: *en bra dag, et bra svar, bra folk*.

### Når det riktige ordet er langt unna

Den vanskeligste feilen kommer når det står et annet substantiv mellom:

> Kvaliteten på brødene var *gode*.

Øret hører *brødene … gode*, og det høres fint ut. Men spør som i setningsanalysen: Hva var gode? Ikke brødene. *Kvaliteten*. Da må det stå **god**.`,
      { f: `<div style="display:grid;gap:18px">${setn8([["Kvaliteten", "subjektet", BLA8], ["på brødene", "bare en del av leddet", GRA8], ["var", "verbal", ROD8], ["god", "bøyes etter subjektet", ORA8]])}</div>`, t: "Hele leddet er *kvaliteten på brødene*, men det er *kvaliteten* som er kjernen." },
      { eks: "Rett setningen: «Utvalget av boller og kaker var stort, men prisen på alle disse varene var altfor høye.»", los: ["Finn kjernen i det første subjektet: *Utvalget av boller og kaker*. Kjernen er *utvalget*, et et-ord i entall. **Stort** er riktig.", "Finn kjernen i det andre: *prisen på alle disse varene*. Kjernen er *prisen*, entall.", "Prisen var altfor **høy**. Det var varene som lurte deg til å skrive *høye*.", "Kontroller ved å stryke det som står mellom: «Prisen var altfor høy.»"] },
      { visste: "«Boller er godt» er ikke feil. Snakker vi om noe helt allment, for eksempel det å spise boller, kan vi bruke intetkjønn: *Boller er godt. Fisk er sunt. Svømming er moro.* Mener du bestemte boller, må du bøye: *Bollene er gode.* Språkforskere kaller slike setninger «pannekakesetninger»." },
      { feil: "Læreren ga oss et tydeligt svar, og alle ble glad.", rett: "Læreren ga oss et tydelig svar, og alle ble glade.\n\n*Tydelig* slutter på -ig og får ikke -t. *Alle* er flertall, så *glad* får -e." },
      { regel: "- Finn **kjernen** i det adjektivet beskriver, og bøy etter den.\n- Et-ord gir **-t** (*et ferskt brød*), men ikke etter *-ig* og sjelden etter *-sk*.\n- Flertall gir **-e**, også etter *er* og *ble*.\n- Etter *den, det, de, min, denne*: **-e**.", navn: "Husk" },
      `Da var teksten til Tor-Arne ferdig. Live hadde rettet elleve verb og fire adjektiver, og hun hadde latt være å rette *lufteluka*, *noen av dem har bare den ene igjen* og alt annet som hørtes ut som ham. «Det er forskjell på en feil og en stemme», sa Halvard. Teksten kom opp i den fjerde ramma. Tor-Arne har aldri sagt noe om den, men den fredagen lå det en papirpose på dashbordet til Oddgeir med fire boller i. På posen sto det *til redaksjonen*. De var gode, og boller er godt.`,
      { tenk: "Hva er forskjellen på «en feil» og «en stemme», slik Halvard sier det? Hvordan kan den som retter en tekst for en annen, vite hva som er hva?", svar: "En feil gjør teksten vanskeligere å lese eller får den til å si noe annet enn den skal, uten at skriveren har valgt det. En stemme er måten nettopp denne personen velger ord og rytme på. Den som retter, kan spørre: Ville skriveren ha rettet dette selv hvis hen hadde sett det? Er svaret usikkert, spør man skriveren." }
    ], oppg: [
      { grad: 1, sp: "Bøy adjektivet riktig:\na) et (stor) bakeri\nb) mange (varm) brød\nc) Kaffen var (kald).\nd) et (viktig) spørsmål", svar: "a) stort b) varme c) kald d) viktig" },
      { grad: 2, sp: "Skriv lappen på bakeriet riktig.", svar: "Nybakte brød hver dag! Våre brød er billige og gode. Et ferskt brød er et billig måltid." },
      { grad: 3, sp: "Velg riktig form, og skriv kjernen som avgjør det:\na) Lukta av nybakte boller var (deilig / deilige).\nb) Lysene i gata var (svak / svake).\nc) Antallet passasjerer var (lav / lavt / lave).", svar: "a) deilig, kjernen er *lukta*. b) svake, kjernen er *lysene*. c) lavt, kjernen er *antallet* (et-ord)." },
      { grad: 4, sp: "Lag tre setninger der kjernen i subjektet står i entall, mens det står et ord i flertall mellom kjernen og adjektivet. Skriv dem med feil, bytt med en medelev, og rett hverandres.", svar: "For eksempel: «Stemningen blant passasjerene var gode» (god). «Taket på begge husene er røde» (rødt). «Listen over gjenglemte ting var lange» (lang)." },
      { grad: 5, sp: "«Pannekaker er godt», «Pannekakene er gode» og «Pannekakene er godt». Hva er feil? Forklar regelen for en som lærer norsk, og lag to setninger av den første typen.", svar: "Den siste er feil. «Pannekaker» i ubestemt form betyr her pannekaker i sin alminnelighet, eller det å spise dem, og da kan adjektivet stå i intetkjønn. «Pannekakene» er bestemte pannekaker, og da må adjektivet bøyes i flertall. Egne eksempler: «Is er godt.» «Bananer er sunt.» «Nye sko er dyrt.»" }
    ], antall: 0 },
    { navn: "Test deg selv", km: "KM14194 KM14191", inn: [
      `Etter at teksten kom opp i ramma, sendte Tor-Arne en melding til, denne gangen skrevet på telefonen i pausen klokka halv fem om natta. Redaksjonen fikk lov til å bruke den i boka slik den kom. Den har ti feil i verbformer og adjektiver. Den har også noen steder som ser ut som feil, men som bare er stemmen hans.

Rett feilene, og la stemmen være i fred. Det er lettest å gjøre det i to omganger. Les først bare etter verbene, og spør: Hva står etter *har*, *hadde* og *burde*? Les så bare etter adjektivene, og finn det ordet de hører til. Den som leter etter alt på en gang, finner sjelden mer enn halvparten.`,
      { les: "Pause", av: "Melding fra Tor-Arne, sendt 04.46, natt til søndag 17. oktober. Med feil", tekst: `Hei. Nå har jeg satt meg på melsekken, og kaffen er varm. Her er en ting jeg glemte.

Det var den natta strømmen gikk. Det må ha vært for ti år siden, minst. Jeg hadde akkurat satt inn fire hundre brød, og så ble det svart. Helt svart. Ikke et lys i hele Industriveien. Jeg hadde aldri sett det så mørk før.

Først sto jeg der. Så leitet jeg etter lykta, og den hadde selvfølgelig lagt i bilen. Jeg gikk ut. Og da så jeg opp.

Du ser jo ikke stjernene her til vanlig. Det er for mange lamper. Men nå hang de der, alle sammen, og de var så tydelig at jeg ble stående med døra oppe. Kulda kom inn og varmen gikk ut, og jeg burde hadde lukket den. Jeg gjorde ikke det.

Så kom N8. Den stoppet midt i veien, og Oddgeir slukket lysene på bussen, og så gikk han ut, og så gikk alle passasjerene ut. Det var kanskje åtte stykker. Ingen av dem skulle av der. Vi bare sto der, og ingen sa noe, bortsett fra en ung kar som sa et veldig stygt ord, men på en fin måte.

Jeg gikk inn og hentet de brødene som hadde vært i ovnen lengst. De var ikke helt gjennomstekte, men de var varm. Så delte vi dem. Vi hadde ikke noen kniv, så vi reiv dem i biter. Hun dama i grå kåpe tok bare skorpa.

Etter tjue minutter kom strømmen. Alle lampene tentes på en gang, og stjernene forsvant, og folk ble litt flau og gikk om bord igjen. Kvaliteten på de andre brødene var elendige. Jeg kastet over tre hundre og femti den natta. Sjefen var sint. Jeg har aldri angret.

Det var bare det. Nå har klokka blitt kvart på fem, og deigen har heve for lenge.

Hilsen T-A

PS: Hvis dere vil ha med noe mer, så er skoene som folk har på nattbussen, et veldig viktigt kapittel. Det er skrivet for lite om sko.` },
      `Tips: Seks av feilene er adjektiver som ikke retter seg etter kjernen eller har fått en endelse de ikke skal ha. Fire er verbformer. *Reiv* er ikke en feil. Bokmålsordboka godtar både *rev* og *reiv*.`
    ], oppg: [
      { grad: 2, sp: "Finn de ti feilene i meldingen, og skriv ordene riktig.", svar: "Adjektivene: så mørk → så mørkt, så tydelig → så tydelige, de var varm → varme, litt flau → litt flaue, elendige → elendig, viktigt → viktig. Verbene: hadde lagt i bilen → hadde ligget, burde hadde lukket → burde ha lukket, har heve → har hevet (eller hevd), er skrivet → er skrevet." },
      { grad: 1, sp: "Finn subjektet og verbalet:\na) Så kom N8.\nb) Etter tjue minutter kom strømmen.\nc) Hun dama i grå kåpe tok bare skorpa.", svar: "a) Subjekt: N8. Verbal: kom. b) Subjekt: strømmen. Verbal: kom. c) Subjekt: Hun dama i grå kåpe. Verbal: tok." },
      { grad: 3, sp: "Tor-Arne skriver «Oddgeir slukket lysene» og «alle lampene tentes». Forklar hvilken av setningene som har et direkte objekt, og hva det sier om hvem som gjør noe.", svar: "«Lysene» er direkte objekt i den første: Oddgeir gjør noe med dem. I den andre er «alle lampene» subjekt, og vi får ikke vite hvem som tente dem. Det skjer liksom av seg selv, for strømmen kom tilbake." },
      { grad: 4, sp: "Hvilke steder i meldingen er *stemme* og ikke feil? Finn tre, og forklar hvorfor du ville latt dem stå.", svar: "For eksempel de korte bruddstykkene («Helt svart.»), «Hun dama i grå kåpe», «Vi bare sto der» og «Det var bare det». De følger ikke mønsteret for en fullstendig, pyntelig setning, men de sier noe om hvem som snakker, og de er lette å forstå." },
      { grad: 5, sp: "Gjør meldingen om til en tekst på høyst 150 ord som kunne ha hengt i ramma. Behold stemmen. Skriv etterpå hvilke tre ting du strøk, og hvorfor historien klarte seg uten.", svar: "Kjernen er mørket, stjernene, bussen og brødene som ble delt. Det som kan bort, er for eksempel lykta i bilen, sjefen, PS-en om sko og kvaliteten på resten av brødene. «Jeg har aldri angret» bør stå, gjerne sist. Tell ordene, og prøv regelen om neste stopp." }
    ] }
  ],
  sam: ["Finn verbalet først. Spør så: Hvem? (subjekt) Hva? (objekt) Til hvem? (indirekte objekt) Når, hvor, hvordan, hvorfor? (adverbial)", "Etter *være*, *bli* og *hete* står subjektspredikativ, ikke objekt.", "Verbalet står på andre plass i vanlige setninger. Det som står først, får vekt.", "Svake verb får endelse i preteritum. Sterke verb skifter som regel vokal.", "*Legge* og *sette* må ha et objekt. *Ligge* og *sitte* klarer seg uten.", "Adjektivet bøyes etter kjernen i det leddet det beskriver, også når kjernen står langt unna."] };

BOKER["norsk-8"].mer = [...(BOKER["norsk-8"].mer || []), () => [kapittel4]];
}
