/* KRLE 9, kapittel 7: Kjønn og seksualitet, med lån nr. 8. Tegnehjelperne ligger på boka (v) i krle-9.js. Øyvind, Mikael og spørsmålsboksen er diktet opp. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, TING, seddel, notat, tidslinje, lys, mork } = v;
// Tre måter å lese samme tekst på
const treLesere = () => { const l = [["Ordrett", ["Teksten gjelder", "slik den står,", "også i dag."], FA.natt], ["Historisk", ["Hva betydde den", "for dem som", "skrev den?"], FA.oker], ["Ut fra helheten", ["Hva er det", "viktigste i", "religionen?"], FA.rust]]; return fig(640, 300, R(210, 6, 220, 74, "#fbf5e4", 4, 2, "#8a7f6c") + [0, 1, 2, 3].map(i => L(`M230 ${24 + i * 13}H${i === 3 ? 340 : 410}`, "#b9ab8a", 4)).join("") + l.map(([a, t, f], i) => { const x = 108 + i * 212; return L(`M${320 + (i - 1) * 60} 84L${x} 128`, f, 4) + R(x - 98, 128, 196, 166, lys(f, .86), 10, 2.4, f) + C(x - 17, 158, 13, "#fffdf8", 3, f) + C(x + 17, 158, 13, "#fffdf8", 3, f) + L(`M${x - 4} 158H${x + 4}`, f, 3) + TX(x, 200, a, { s: 20, v: 800, f: S }) + TL(x, 226, t, { s: 17, v: 500, f: S, lh: 22 }); }).join(""), { maks: 600, alt: "Én tekst med tre lesere. Ordrett: Teksten gjelder slik den står, også i dag. Historisk: Hva betydde den for dem som skrev den? Ut fra helheten: Hva er det viktigste i religionen?" }); };
// Hvor frihetene møtes
const toFriheter = () => fig(640, 214, E(230, 104, 212, 96, lys(FA.sjo, .7), 2.6, FA.sjo) + E(410, 104, 212, 96, FA.oker, 2.6, "#8d6218", `fill-opacity=".34"`) + TL(116, 84, ["Frihet til å", "tro, mene og", "følge egne", "regler"], { s: 18.5, v: 700, f: S, lh: 23 }) + TL(524, 84, ["Vern mot å bli", "diskriminert", "for den", "man er"], { s: 18.5, v: 700, f: S, lh: 23 }) + TL(320, 84, ["Her må det", "veies: Hvem", "rammes, og", "kan de gå?"], { s: 18.5, v: 800, f: S, lh: 23 }), { maks: 580, alt: "To ellipser som overlapper. Den ene: frihet til å tro, mene og følge egne regler. Den andre: vern mot å bli diskriminert for den man er. I overlappingen: Her må det veies. Hvem rammes, og kan de gå?" });
return [
{ navn: "Kjønn og seksualitet", f: seddel(8, () => G(2, 0, 1.12, TING.ring()), { av: "Øyvind og Mikael", dato: "14. mai 1997", naar: "når den kan brukes" }),
  laer: ["å vise hvordan samme tekst kan gi ulike syn på kjønn og samliv", "å gjøre rede for uenighet *innenfor* kristendommen og andre religioner", "å skille mellom å være like mye verdt og å ha like roller", "å drøfte hva som skjer når religionsfrihet og vern mot diskriminering møtes"],
  inn: [
    { les: "Frids liste, fredag 18. september", av: "Rom 23. Til stede: alle tre, Øyvind (58) og Mikael (61)", tekst: `1. **Først:** Barnet ble født i går kveld. Ristens sønn skrev kl. 23.41. Gutt, 3610 gram. Han kjører hit i morgen for å hente kula. Frid gråt litt. Det skal stå i lista.

2. **Hva er det?** En gullring i eske. Inngravert på innsiden: *1931*.

3. **Hvem eier den?** Øyvind. Den var bestefarens. Han og Mikael lånte den ut i mai 1997.

4. **Betingelsen.** «Når den kan brukes.» Kacper spurte om den var for liten. Mikael sa: «Nei. Det var det loven som var.»` },
    `Øyvind er kristen og har sunget i kirkekor hele livet. Mikael er humanist og synes orgel er litt i overkant. I 1997 kunne to menn inngå partnerskap på et offentlig kontor, og det hadde de gjort. Men i kirka, der Øyvinds besteforeldre ble viet i 1931, kunne de ikke gifte seg.

    Så da Aud spurte om de hadde noe hun kunne vise elevene, fikk hun ringen. «Vi skulle jo ikke bruke den», sa Øyvind.`
  ],
  del: [
  { navn: "Den samme teksten", km: "KM14615", inn: [
    `Alle samfunn har hatt regler om **kjønn** og **seksualitet**. Hvem kan lede? Hvem kan gifte seg? Hvem skal lage maten? Religioner har vært med på å lage reglene, forsvare dem og forandre dem. Alle tre på en gang.

    Det finnes ikke ett kristent, ett muslimsk eller ett hinduistisk syn. Uenigheten går *innenfor* hver religion, ofte innenfor den samme familien. En viktig grunn er at folk leser de samme tekstene på ulike måter.`,
    { f: treLesere(), t: "Én tekst, tre lesere. De fleste veksler mellom måtene uten å legge merke til det." },
    { eks: "I et av brevene sine skriver Paulus at kvinner skal tie i forsamlingen (1. Korinterbrev 14,34). I et annet skriver han at det ikke er mann og kvinne, for alle er én i Kristus (Galaterbrevet 3,28). Kan en kvinne være prest?", los: ["**Ordrett:** Det første verset er tydelig. Noen kirker sier derfor nei. De legger ofte til at Jesus valgte tolv menn som apostler.", "**Historisk:** Brevet ble skrevet til én menighet i en by der det var uro i møtene. Noen forskere mener også at verset kan ha kommet inn i teksten senere. Da er det ikke sikkert at det gjelder alle, for alltid.", "**Ut fra helheten:** Hvis likeverdet i Kristus er det viktigste, må enkeltversene leses i lys av det. Da blir svaret ja.", "**Merk:** Alle tre leser Bibelen, og alle tre tar den på alvor."] },
    `### Hvem kan lede?
    Den norske kirke fikk sin første kvinnelige prest i 1961, **Ingrid Bjerkås**. Seks av biskopene tok offentlig avstand fra det. Den første kvinnelige biskopen, **Rosemarie Köhn**, kom i 1993. Den katolske kirken og de ortodokse kirkene ordinerer bare menn.

    Samtalen føres i andre religioner også. I jødedommen ble **Regina Jonas** rabbiner i Tyskland i 1935. I dag er det mange kvinnelige rabbinere, men sjelden i ortodokse menigheter. I islam er det vanligst at en mann leder fredagsbønnen når menn og kvinner ber sammen, mens kvinner er lærere og lærde. Noen få steder, blant annet i Mariam-moskeen i København, som åpnet i 2016, er det kvinner som er imamer. I buddhismen er det uenighet om kvinner kan bli fullt ordinerte nonner i alle retninger. Det leste du om i kapittel 2.

    ### To spørsmål som blir blandet
    De fleste troende vil si at kvinner og menn er **like mye verdt**. Det de er uenige om, er om de derfor bør ha **like roller**. Skiller du de to spørsmålene fra hverandre, blir det mye lettere å forstå hva folk faktisk krangler om.`,
    { tab: [["", "Like mye verdt?", "Like roller?"], ["Rita, katolikk", "Ja", "Nei. Prest er en oppgave for menn, og mor er ikke mindre"], ["Samira, muslim", "Ja. Det står i Koranen", "Ja. Reglene ble laget av menn i en annen tid"], ["Jon, humanist", "Ja", "Ja. Hver enkelt må få velge"]], t: "Tre oppdiktede personer. Ingen av dem snakker for hele religionen eller livssynet sitt." },
    `Forventningene til hvordan et kjønn skal være, heter **kjønnsroller**. Hellige tekster er som oftest blitt skrevet ned og tolket av menn. **Feministiske teologer** leser dem på nytt og spør hvem som mangler: Hva het hun som bare kalles «kvinnen»? Hva hadde hun sagt? Andre mener at slike lesninger legger noe i teksten som ikke var der. Da har de samtalen i gang.`,
    { f: F.bilde("klaer", { navn: true, anim: false }), t: "Religiøse plagg. Noen brukes bare av ett kjønn, og hvem som bruker dem og hvorfor, varierer fra sted til sted. For mange er plagget et valg. For andre er det noe de blir presset til, eller blir hindret i. Kofta er ikke et religiøst plagg, men blir ofte brukt ved religiøse høytider." }
  ], oppg: [
    { grad: 1, sp: "Hvem var *Ingrid Bjerkås*, *Rosemarie Köhn* og *Regina Jonas*?", svar: "Ingrid Bjerkås var den første kvinnelige presten i Den norske kirke (1961). Rosemarie Köhn var den første kvinnelige biskopen der (1993). Regina Jonas ble rabbiner i Tyskland i 1935." },
    { grad: 2, sp: "Forklar de tre måtene å lese en tekst på med dine egne ord.", svar: "Ordrett: Teksten betyr det den sier, også i dag. Historisk: Man spør hva den betydde for dem som skrev og leste den den gangen. Ut fra helheten: Man leser enkeltversene i lys av det viktigste i religionen, for eksempel kjærlighet eller rettferd." },
    { grad: 3, sp: "Rita sier at kvinner og menn er like mye verdt, men at bare menn bør være prester. Mener hun mot seg selv?", svar: "Ikke nødvendigvis. Hun skiller mellom verdi og rolle og mener at ulike oppgaver kan være like viktige. Kritikere vil svare at når den ene gruppa aldri kan få makten, er det vanskelig å tro at den regnes som like mye verdt. Et godt svar får fram begge." },
    { grad: 4, sp: "«De som leser ordrett, tar teksten mer på alvor enn de andre.» Drøft påstanden. Bruk eksemplet om Paulus.", svar: "Man kan si at den som leser ordrett, prøver å ikke legge noe til. Men også den må velge, for de to versene peker hver sin vei. Den som leser historisk, tar på alvor at teksten er skrevet av noen, til noen. Å ta en tekst på alvor kan altså bety ulike ting." },
    { grad: 5, sp: "Finn en regel fra et område som ikke er religion, for eksempel en grunnlov, en husregel eller reglene i en idrett. Tolk den på de tre måtene. Hvilken gir best resultat i dag, og hvorfor?", svar: "For eksempel husregelen «Ingen telefon ved bordet». Ordrett: aldri, heller ikke hvis noen ringer fra sykehuset. Historisk: Regelen kom da alle satt og spilte, og ikke for å hindre at man ser på bilder sammen. Ut fra helheten: Målet er å være til stede for hverandre. Den siste gir mest fornuftige svar, men er også lettest å tøye. Andre valg kan være like gode hvis de er begrunnet." }
  ] },

  { navn: "Ringen som måtte vente", km: "KM14615", inn: [
    `«Den er for stor for Øyvind og for liten for meg», sa Mikael. «Vi hadde tenkt å krangle om den.»

    **Seksuell orientering** handler om hvem man blir forelsket i eller tiltrukket av. **Kjønnsidentitet** er hvilket kjønn man opplever å ha. *Skeiv* er et samleord mange bruker om seg selv når de ikke er heterofile eller ikke kjenner seg hjemme i kjønnet de fikk ved fødselen.

    ### Litt over tretti år på fem punkter`,
    { f: tidslinje([["1993", "Lov om|partnerskap", 0], ["1997", "Ringen|lånes ut", .15], ["2009", "Felles|ekteskapslov", .5], ["2017", "Kirka vier par|av samme kjønn", .75], ["2025", "Biskopene ber|om unnskyldning", 1]], { alt: "Tidslinje: 1993 lov om partnerskap, 1997 ringen lånes ut, 2009 felles ekteskapslov, 2017 kirka vier par av samme kjønn, 2025 biskopene ber om unnskyldning." }), t: "Lov og kirke i Norge, med ett lån i midten" },
    `Loven som gjorde ekteskapet likt for alle, kom i 2009. Men et trossamfunn bestemmer selv hvem det vil vie. I Den norske kirke var det strid i mange år. I 2016 vedtok Kirkemøtet, som er kirkas øverste organ, at par av samme kjønn kan vies i kirka. Fra 1. februar 2017 var det mulig. Samtidig ble det slått fast at kirka har *to* syn på saken, og at en prest har **reservasjonsrett**, altså rett til å si nei av samvittighetsgrunner. 16. oktober 2025 ba biskopene skeive om unnskyldning for hvordan kirka hadde behandlet dem.

    Øyvind og Mikael giftet seg i 2017, i den samme kirka som besteforeldrene. Da hadde ringen stått i skapet i tjue år.

    «Vi ringte skolen», sa Mikael. «Ingen visste hvem Aud var. Så vi brukte en gardinring.» Han holdt opp hånda. Den satt der fortsatt.

    ### Hva mener de andre?
    Listen under er grov. Innenfor hver linje finnes det folk som er uenige med lederne sine.

    - **Den katolske kirken** lærer at ekteskapet er mellom mann og kvinne, og at sex hører til der. Den lærer også at man ikke skal bruke kunstig **prevensjon**. Mange katolikker gjør det likevel.
    - **Mange protestantiske kirker** er delt. Noen vier alle, andre mener at Bibelen ikke åpner for det.
    - **Innenfor islam** regner de fleste lærde ekteskapet som en pakt mellom mann og kvinne. Noen muslimske teologer argumenterer for å lese tekstene på nytt, og det finnes organisasjoner for skeive muslimer, også i Norge.
    - **Jødiske retninger** er svært ulike. Liberale rabbinere vier par av samme kjønn. Ortodokse gjør det ikke.
    - **Humanister** flest legger vekt på at voksne selv må få velge hvem de vil leve med, så lenge alle er med på det frivillig.

    Noen velger **sølibat**, å leve uten ekteskap og sex, for å bruke livet på Gud eller på øvelse. Det gjelder blant andre katolske prester og nonner og mange buddhistiske munker og nonner.

    ### Mer enn to
    Forestillinger om kjønn har variert mer enn mange tror. I hinduismen blir Shiva noen ganger framstilt som **Ardhanarishvara**, halvt mann og halvt kvinne i den samme kroppen. De eldste bildene av dette er nesten 2000 år gamle. I Sør-Asia har **hijraer** hatt en egen plass i flere hundre år, både æret og utstøtt. De blir ofte bedt om å velsigne nyfødte og brudepar, og mange blir likevel nektet jobb og bolig. I 2014 anerkjente Indias høyesterett et tredje kjønn.`,
    { feil: "Mange tror at religiøse er imot skeive, og at skeive er imot religion.", rett: "Mange er begge deler. Øyvind har vært det i 58 år. Spør heller: *Hvem* mener *hva*, og *hvorfor*?" },
    { visste: `Partnerskapsloven fra 1993 var nesten lik ekteskapsloven, men ordet *ekteskap* ble ikke brukt. Norge var det andre landet i verden som fikk en slik lov. Danmark var først, i 1989.` }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på *seksuell orientering* og *kjønnsidentitet*?", svar: "Seksuell orientering handler om hvem man blir forelsket i eller tiltrukket av. Kjønnsidentitet handler om hvilket kjønn man opplever å ha." },
    { grad: 2, sp: "Fra hvilket år kunne Øyvind og Mikael a) inngå partnerskap, b) gifte seg etter norsk lov, c) gifte seg i Den norske kirke?", svar: "a) 1993 b) 2009 c) 2017" },
    { grad: 3, sp: "Kirkemøtet sa at kirka har to syn på saken. Hva er fordelen ved å si det høyt, og hva er ulempen for et par som vil gifte seg?", svar: "Fordelen er at folk med ulike syn kan bli i den samme kirka, og at ingen må late som om uenigheten ikke finnes. Ulempen er at paret kan møte en prest som sier nei, og at de kan oppleve at kirka ikke helt har bestemt seg for om de er velkomne." },
    { grad: 4, sp: "Hijraer blir både æret og utstøtt. Hvordan kan en gruppe være begge deler? Finn et annet eksempel, fra historien eller fra boka.", svar: "Man kan gi noen en spesiell rolle og samtidig holde dem på avstand: De er viktige ved en fødsel, men ikke som naboer. Et annet eksempel er de som gjorde nødvendig arbeid, men ble kalt «urørlige» (kapittel 1), eller artister som er elsket på scenen og møter fordommer når de går av den." },
    { grad: 5, sp: "Bør en prest ha rett til å si nei til å vie et par av samme kjønn? Skriv først det beste argumentet for den siden du er *uenig* i. Skriv så ditt eget syn, og svar på argumentet.", svar: "For retten: Ingen bør tvinges til å gjøre noe de mener er galt, særlig ikke i en religiøs handling, og paret kan få en annen prest. Mot: Presten er ansatt i en kirke som er for alle, og et nei på dette grunnlaget rammer paret for hvem de er. Et godt svar gjengir motparten så godt at den ville kjent seg igjen, og viser hvorfor man likevel lander på sitt eget." }
  ] },

  { navn: "Når to friheter møtes", ferd: ["kr9-kjonn"], antall: [2, 2, 2, 0, 0], km: "KM14615 KM14618", inn: [
    `«Så hvem har rett?» spurte Kacper.

    «Det spørs hva du spør om», sa Øyvind. «Hva Gud mener, må du finne ut selv. Hva folk har lov til å gjøre mot hverandre, er bestemt.»

    Menneskerettighetene er en felles ramme for folk som ikke er enige om religion. Her er to av dem viktige på en gang. **Religionsfriheten** gir deg rett til å tro, mene og leve etter troen din. **Diskrimineringsvernet** sier at ingen skal behandles dårligere på grunn av kjønn, seksuell orientering, kjønnsidentitet, religion eller livssyn. Grunnloven § 98 sier at alle er like for loven.`,
    { f: toFriheter(), t: "De to frihetene beskytter ofte de samme menneskene. Men noen steder kommer de i veien for hverandre." },
    `Et trossamfunn kan bestemme hvem som skal være prest eller imam, og hvem det vil vie. En arbeidsgiver ellers i samfunnet kan ikke si nei til en søker fordi hen er skeiv eller går med hijab. Forskjellen er at et trossamfunn er noe man *velger* å høre til, og at læren er en del av det det *er*. Men hvor fritt velger et barn, eller en som mister hele familien ved å gå? Det spørsmålet er ikke ferdig drøftet, og det kommer du til å høre mer om.

    ### Noe er ikke til forhandling
    - Sex uten **samtykke** i ord eller handling er voldtekt. Loven ble tydeligere 1. juli 2025. Ingen tro og ikke noe ekteskap endrer på det.
    - Ingen kan tvinges til å gifte seg.
    - **Konverteringsterapi**, altså forsøk på å få noen til å endre eller skjule orienteringen eller kjønnsidentiteten sin, ble forbudt ved lov i desember 2023.
    - Press og tvang som styrer hvordan noen lever, hvem de er sammen med eller hva de tror, kalles **negativ sosial kontroll**. Det finnes i ulike miljøer, religiøse og ikke.

    Vanlige grenser hjemme er noe annet. «Du må være hjemme klokka ti» er en regel du kan være uenig i. «Du får ikke ha venner vi ikke har valgt, og hvis du sier fra, blir du sendt bort» er kontroll. Grensen går der du ikke lenger tør å si nei.`,
    { les: "Hvis dette gjelder deg", av: "", tekst: `Det er aldri din skyld at noen presser deg eller gjør deg noe vondt. Du kan snakke med helsesykepleier på skolen, eller ringe **Alarmtelefonen for barn og unge, 116 111**. På **ung.no** kan du spørre uten å si hvem du er. **Mental Helse** svarer på **116 123**. Alle er åpne for spørsmål du synes er små.` },
    `### Å være uenig med noen som sitter foran deg
    Mens de snakket, hadde Mikael og Øyvind vært uenige fire ganger. De hadde en fast måte å gjøre det på. Frid skrev den ned:

    1. **Si det den andre mener, først**, slik at hen nikker.
    2. **Si «jeg mener»**, ikke «alle vet».
    3. **Gå på saken.** «Det argumentet holder ikke» er noe annet enn «du er dum».
    4. **Spør hva som skulle til** for at den andre ombestemte seg. Spør deg selv om det samme.

    «Det er lettere når du skal spise middag med vedkommende etterpå», sa Mikael.`,
    { les: "Kvittering nr. 8", av: "Skrevet i låneboka", tekst: `**Gullring, 1931.** Levert tilbake til Øyvind og Mikael fredag 18. september, 29 år etter at de lånte den ut.

    Betingelsen: når den kan brukes. Den har kunnet brukes i ni år. Ingen sa fra til ringen.

    De ble ikke enige om hvem som skal ha den. Den skal ligge i en skål i gangen, og den som går først ut om morgenen, kan ta den. Mikael vil fortsatt bruke gardinringen til hverdags.

    *Hvem har vi glemt å spørre?* «Dere sier hele tida at Aud *var*», sa Øyvind. Kacper har ringt Folkeregisteret. De sier ikke om folk lever, til en på fjorten år som ringer og spør.` }
  ], oppg: [
    { grad: 3, sp: "Hvor går grensen mellom en vanlig regel hjemme og *negativ sosial kontroll*? Lag ett eksempel på hver side av grensen, om det samme temaet.", svar: "For eksempel om venner. Vanlig regel: «Jeg vil hilse på dem du overnatter hos.» Kontroll: «Du får ikke snakke med noen vi ikke har godkjent, og broren din skal følge med på deg.» Grensen går der man mister friheten til å velge selv i vanlige ting, og er redd for hva som skjer hvis man sier nei." },
    { grad: 4, sp: "En menighet sier nei til å ansette en kvinnelig prest. En kafé sier nei til å ansette en kvinne. Hvorfor ser loven ulikt på dem? Er det riktig, synes du?", svar: "Hvem som kan være prest, er en del av troen til menigheten, og religionsfriheten gir trossamfunn rom for å bestemme det selv. Kaféen har ingen slik grunn. Man kan mene at det er riktig, fordi staten ellers ville bestemt over troen, eller at det er galt, fordi diskriminering rammer like hardt uansett hvem som gjør det." },
    { grad: 4, sp: "I en gammel skoleregel står det: «Jenter skal bruke skjørt.» Skriv hva tre personer ville sagt om regelen i dag: en som leser *ordrett*, en som leser *historisk*, og en som ser etter hva regelen var ment å oppnå. Hva er likt når folk leser hellige tekster, og hva er annerledes?", svar: "Ordrett: «Det står der, så det gjelder.» Historisk: «Den ble skrevet da nesten ingen jenter gikk i bukser.» Hensikten: «Den skulle sikre pene klær på skolen, og det kan man ha i bukser også.» Likt er at den samme setningen gir tre svar. Annerledes er at mange troende mener at teksten kommer fra Gud, og da er det mye større å si at den bare gjaldt før." },
    { grad: 5, sp: "Velg en sak i kapitlet du har en mening om. Skriv en samtale på 8–10 replikker der begge følger de fire rådene til Mikael og Øyvind. Avslutt med det de *fortsatt* er uenige om.", svar: "Et godt svar har to personer som virkelig lytter: Den ene gjengir den andres syn slik at den nikker, begge sier «jeg mener», og ingen angriper personen. Slutten skal være ærlig, for eksempel: «Da er vi enige om at ingen skal tvinges, og uenige om hvem som burde fått bestemme.»" },
    { grad: 5, sp: "En elev skriver: «Buddhismen er positiv til skeive.» Forklar hva som er galt med setningen, og skriv den om så den holder. Gjør det samme med en like enkel setning om kristendommen eller islam.", svar: "Setningen sier ikke hvem, hvor eller hva den bygger på, og den får millioner av mennesker til å mene det samme. Bedre: «Noen buddhistiske munker og nonner vier par av samme kjønn, mens andre holder på en eldre tolkning.» For kristendommen: «I Den norske kirke kan par av samme kjønn vies, men prester kan reservere seg. Den katolske kirken vier dem ikke.»" }
  ] },

  { navn: "Test deg selv", inn: [
    `I mai 1997 satte Aud en skoeske med sprekk i lokket på kateteret i 10B. Elevene kunne legge i spørsmål uten navn. Hun svarte på noen av dem på et ark som ble hengt opp.`,
    { les: "Løst ark 7: Spørsmål fra esken", av: "Rom 23, mai 1997", tekst: `**Er det synd å være homofil?**
    *Synd er et religiøst ord, så da må du spørre: ifølge hvem? Noen kristne svarer ja, noen svarer at det er handlingen og ikke følelsen, og noen svarer nei. Jeg er lærer og ikke prest. Som lærer kan jeg si at det ikke er noe galt med deg.*

    **Hvorfor er Gud alltid mann?**
    *Er han det? I Jesaja 66 sammenlignes Gud med en mor som trøster barnet sitt. I hinduismen finnes det mange gudinner. Og mange troende vil si at Gud verken er mann eller kvinne, og at det er språket vårt som er for lite.*

    **Bestemoren min bruker skaut, mammaen min gjør det ikke, og jeg vil. Hva er riktig?**
    *Tre voksne eller nesten voksne mennesker har tenkt gjennom det og kommet til tre svar. Det høres ut som en god familie.*

    **Må man gifte seg?**
    *Nei. Jeg har prøvd å la være i 51 år, og det går fint.*

    **Har du svart på mitt spørsmål hvis det ikke står her?**
    *Nei. Noen spørsmål trenger mer enn et ark på en vegg. Døra til rom 23 er åpen til klokka fire.*` },
    `Se på hva Aud gjør i det første svaret. Hun svarer ikke på vegne av kristendommen. Hun sier *hvem* som mener hva, hun sier hvilken rolle hun selv snakker fra, og så sier hun det hun kan stå for som menneske og lærer. De tre tingene i den rekkefølgen er en god oppskrift når du får spørsmål om noe folk er uenige om.

    Legg også merke til at hun lar et spørsmål få være åpent. «Hva er riktig?» i det tredje spørsmålet er ikke noe Aud kan avgjøre. Det hun kan gjøre, er å vise at det går an å velge ulikt og fortsatt høre sammen.

    ### Fire ord som gjør en tekst mer presis
    Når du skriver om et tema der folk er uenige, er det ofte små ord som avgjør om det du skriver, er sant.

    - **Hvem?** Ikke «islam mener», men «mange muslimske lærde mener». En religion har ingen munn.
    - **Hvor mange?** *Alle*, *de fleste*, *mange* og *noen* betyr ulike ting. Velg det du har dekning for.
    - **Når?** «Kirka sier nei» var sant i 1997. I 2017 var det ikke det.
    - **Lærer eller gjør?** Det ledere *lærer*, og det medlemmer *gjør*, er ofte to ulike ting. Si hvilken av dem du skriver om.

    Prøv å finne eksempler på alle fire i det du har lest i dette kapitlet. De er der, og noen av dem sto det lenge noe annet i.`,
    { tab: [["Upresist", "Bedre", "Hva ble rettet?"], ["Kristne er imot kvinnelige prester.", "Den katolske kirken ordinerer bare menn.", "Hvem"], ["Kirka vier ikke par av samme kjønn.", "Før 2017 viet ikke Den norske kirke par av samme kjønn.", "Hvem og når"], ["Katolikker bruker ikke prevensjon.", "Den katolske kirken lærer at man ikke skal bruke kunstig prevensjon.", "Lærer eller gjør"]], t: "Tre setninger før og etter" }
  ], oppg: [
    { grad: 1, sp: "Rett eller galt? a) Alle kristne kirker har kvinnelige prester. b) Konverteringsterapi er forbudt i Norge. c) Ardhanarishvara er halvt mann og halvt kvinne. d) Et trossamfunn i Norge må vie alle par som spør.", svar: "a) galt b) rett c) rett d) galt" },
    { grad: 2, sp: "Skriv setningen mer presis: «Muslimer mener at kvinner ikke kan være imamer.»", svar: "For eksempel: «I de fleste moskeer leder en mann fredagsbønnen, men noen få steder er kvinner imamer.» Setningen sier hvor vanlig det er, og at muslimer er uenige." },
    { grad: 3, sp: "Hva gjør Aud når hun svarer på det første spørsmålet? Finn de tre stegene, og bruk dem til å svare på «Er det galt å skille seg?».", svar: "Hun sier hvem som mener hva, hvilken rolle hun svarer fra, og hva hun selv kan stå for. For eksempel: «Den katolske kirken lærer at ekteskapet varer til døden, mens mange andre kirker godtar skilsmisse. Jeg er medelev og ikke dommer. Jeg synes ikke at noen skal skamme seg over at foreldrene bor hver for seg.»" },
    { grad: 4, sp: "Ringen til Øyvind kunne vært brukt fra 2009 eller fra 2017. Hvilket år ville *du* sagt at betingelsen «når den kan brukes» var oppfylt? Begrunn med hvem som bestemmer hva et ekteskap er.", svar: "Fra 2009 var ekteskapet gyldig etter loven, så hvis det er staten som bestemmer, kunne ringen brukes da. Men Øyvind ønsket å bli viet i kirka, og det var først mulig i 2017. For ham var ekteskapet også et løfte foran Gud. Mikael kunne ha svart 2009, eller 1993." },
    { grad: 4, sp: "«Religionsfrihet er retten til å slippe å høre at man tar feil.» Rett opp påstanden.", svar: "Religionsfrihet er retten til å ha, praktisere, bytte og forlate en religion eller et livssyn. Den verner mot tvang og diskriminering, men ikke mot kritikk. Andre har ytringsfrihet og kan si at de er uenige, så lenge de ikke truer eller hetser." },
    { grad: 5, sp: "Skriv et spørsmål du kunne ha lagt i esken, og et svar på 60–100 ord. Svaret skal være til å stole på, vise minst to syn og være skrevet slik at den som spurte, blir tryggere og ikke mindre. Ikke skriv noe du ikke vil at andre skal lese.", svar: "Et godt svar sier hvem som mener hva, bruker «mange» og «noen» riktig, skiller mellom fakta og egen mening og viser omsorg for den som spør. Hvis spørsmålet kan handle om noe vanskelig, er det fint å si hvor man kan få snakke med noen." }
  ] }
  ],
  samf: v.hylle(7),
  sam: ["Uenigheten om kjønn og samliv går **innenfor** religionene. En viktig grunn er at de samme tekstene blir lest ordrett, historisk eller ut fra helheten.", "Å være **like mye verdt** og å ha **like roller** er to ulike spørsmål.", "Den norske kirke fikk sin første kvinnelige prest i 1961 og biskop i 1993. Den katolske og de ortodokse kirkene ordinerer bare menn.", "Partnerskapsloven kom i 1993 og felles ekteskapslov i 2009. Fra 2017 kan par av samme kjønn vies i Den norske kirke. Prester har **reservasjonsrett**.", "Forestillinger om kjønn varierer. **Hijraer** og **Ardhanarishvara** er to eksempler fra Sør-Asia.", "**Religionsfrihet** og **vern mot diskriminering** må noen ganger veies mot hverandre.", "Tvang er aldri greit: ikke til sex, ikke til ekteskap og ikke til å endre hvem man er. **Alarmtelefonen: 116 111.**", "Skriv presist: *hvem*, *hvor mange*, *når*, og om det er noe som *læres* eller *gjøres*."] }
]; }];
}
