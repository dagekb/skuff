/* Norsk 7, kapittel 8. Rammen står øverst i norsk-7.js. Uke 21 (24.–28. mai), avis nr. 8 kommer fredag 28. mai. Ingen tekst fra Ingen denne uka.
   Viktig for gåten: Maskinen er dansk og laget før 1948, og «frokost klokka halv ett» er dansk for lunsj. Teksten til Magnhild viser at det ikke er hennes maskin.
   Sindres to setninger på nynorsk («Det kjem an på kva veke det er») er et spor som ikke blir kommentert her. */
{
const { PAPIR, BL, OSP, OSP2, GUL, ROD, BLAA, LILLA, GRONN, ORA, GRAA, MONO, p7, r7, c7, e7, g7, t7, ark7, pil7, maskin, logg, blad, avis, vegg, setn, maskinSvg, konvolutt, uker7 } = BOKER["norsk-7"].v;
/* Klokkene: samme ord, to tider */
const kl8 = (x, h, m, ov, un, f) => { const v = (g, l, w) => { const a = g * Math.PI / 180; return p7(`M${x} 74L${rd(x + Math.sin(a) * l)} ${rd(74 - Math.cos(a) * l)}`, "none", "var(--ink)", w); }; return t7(x, 18, ov, { s: 17, f }) + c7(x, 74, 44, "var(--kort)", `stroke="${f}" stroke-width="4"`) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return p7(`M${rd(x + Math.sin(a) * 36)} ${rd(74 - Math.cos(a) * 36)}L${rd(x + Math.sin(a) * 40)} ${rd(74 - Math.cos(a) * 40)}`, "none", "var(--ink)", 2); }).join("") + v((h % 12 + m / 60) * 30, 22, 5) + v(m * 6, 33, 3) + t7(x, 140, un, { s: 15 }); };
const frokost8 = ark7(460, 150, kl8(110, 7, 30, "Frokost på norsk", "om morgenen", BLAA) + kl8(350, 12, 30, "Frokost på dansk", "midt på dagen", ROD), "To klokker. Frokost på norsk: halv åtte om morgenen. Frokost på dansk: halv ett midt på dagen.");
const runder8 = l => `<div style="display:grid;gap:8px;max-width:520px;margin:0 auto">${l.map(([n, t, f]) => `<div style="display:grid;grid-template-columns:104px 1fr;border:2px solid ${f};border-radius:8px;overflow:hidden;text-align:left;background:var(--kort)"><b style="background:color-mix(in srgb,${f} 18%,var(--kort));padding:7px 9px;font-size:14px;line-height:1.25">${escT(n)}</b><span style="padding:7px 11px;font-size:15.5px;line-height:1.4">${T(t)}</span></div>`).join("")}</div>`;
const kapittel8 = { navn: "Frokost klokka halv ett", laer: ["å lese danske og svenske tekster, også litt eldre", "å kjenne igjen falske venner", "å lese lengre nynorske tekster", "å bøye substantiv og verb på nynorsk", "å skrive egne tekster på nynorsk"],
  inn: [`Yusuf hadde sovet dårlig. En av de seks. Men ingen av dem var 117 år.

«Magnhild», hvisket Vilde på vei opp trappa. «Hun har *skrevet på maskin* før. Hun er voksen. Hun skriver aldri feil.»

«Hun skriver nynorsk», sa Yusuf. «Ingen skriver bokmål.»

«Hun kan jo late som!»

Det kunne hun. Men de hadde avtalt å lete etter spor i tekstene, ikke å se rart på folk. Yusuf gikk tilbake til begynnelsen: trefflista fra uke 17. Fire treff. Han hadde bare åpnet ett.`],
  del: [
    { navn: "Treffet Yusuf hoppet over", ferd: ["l7-nabotekst"], antall: 1, inn: [
      { les: "Bogstavet å", av: "Dansk. Fra treff D", tekst: `I 1948 fik det danske alfabet et nyt bogstav. Før den tid skrev man *aa*: paa, maatte, Aar. Samtidig holdt man op med at skrive navneord med stort begyndelsesbogstav.

Mange steder har beholdt det gamle aa i navnet, for eksempel Aabenraa og Aalborg.` },
      `*1948.* Ikke 1917.

Yusuf leste det høyt for de andre. Norge fikk å-en i 1917, men Danmark ventet i over tretti år til. En dansk skrivemaskin som ble laget før 1948, trengte ingen å. «Så Ingen er ikke gammel», sa han. «*Maskinen* er gammel. Og den er dansk.»

### Dansk på papiret, svensk i øret

For tusen år siden snakket folk i Norge, Sverige og Danmark nesten likt. Språkene har skilt lag siden, men ikke mer enn at vi fortsatt forstår hverandre når vi gidder.

**Dansk** ligner mest på bokmål når du *leser*, og det er ikke rart. Skriftspråket i Norge var dansk i flere hundre år, og bokmål er vokst fram av det. Lurer du på et ord, prøver du å bytte *b, d, g* med *p, t, k*: *kage → kake, tabe → tape, gade → gate*.

**Svensk** ser fremmedere ut, men ligner mer på norsk når du *hører* det. Les høyt, så løsner det: *sjukhus, kväll, flicka*.`,
      { eks: "Hva betyr dette? *Børnene legede i haven, indtil det begyndte at regne.*", los: ["Les hele setningen først, uten å stoppe.", "Kjente ord: *i, det, at regne*. *Børnene* ligner på *barna*.", "Bytt: *legede* → *lekede* → lekte. *indtil* → inntil. *begyndte* → begynte.", "*Haven* er en falsk venn: Det er ikke havet, men *hagen*. (*g* i norsk er blitt *v* i dansk.)", "Svar: Barna lekte i hagen til det begynte å regne."] },
      `**Falske venner** er ord som ser kjente ut, men betyr noe annet. De er farligere enn ukjente ord, for de lyver uten å blunke.`,
      { tab: [["Ordet", "Ser ut som", "Betyr"], ["*frokost* (dansk)", "frokost", "**lunsj**. Frokost heter *morgenmad*."], ["*grine* (dansk)", "gråte, sutre", "le"], ["*rar* (dansk)", "merkelig", "snill, hyggelig"], ["*rolig* (svensk)", "stille", "morsom"], ["*rar* (svensk)", "merkelig", "søt, snill"], ["*by* (svensk)", "by", "landsby"]], t: "Falske venner" },
      `Yusuf hadde skrevet halve tabellen da han stoppet med blyanten i lufta.

*Jeg skrev den paa lørdag, rett etter frokost, klokka halv ett.*`,
      { f: frokost8 },
      `«Han jobber ikke natt!» ropte han. «Han spiste *lunsj!*»

Inga tenkte høyt. Hvis du skriver «frokost» om lunsj uten å merke det, er det fordi noen hjemme hos deg sier det. Ikke fordi du er dansk. Noen ord er slik. Man tror at alle har dem.

Sindre satte sider. Han hadde hodetelefonene på.

### En keiser og et barn

Hos H.C. Andersen (1805–1875) er både aa-ene og de store bokstavene på plass. Eventyret er fra 1837. To bedragere sier at de har sydd klær som er usynlige for alle som er dumme eller dårlige i jobben sin. Så keiseren går naken gjennom byen, og ingen tør å si noe.`,
      { les: "Keiserens nye Klæder", av: "H.C. Andersen, 1837. Litt av slutten", tekst: `»Men han har jo ikke noget paa,« sagde et lille Barn. »Herre Gud, hør den Uskyldiges Røst,« sagde Faderen; og den Ene hvidskede til den Anden, hvad Barnet sagde.

»Men han har jo ikke noget paa,« raabte tilsidst hele Folket.` },
      `*Den Uskyldiges Røst* er «stemmen til den uskyldige». *Hvidskede* er hvisket. Legg merke til hvem som sier det alle ser, og hvordan én stemme først blir til hvisking og så til rop.`,
      { les: "Ja visst gör det ont", av: "Karin Boye (1900–1941), svensk. Begynnelsen på diktet, 1935", dikt: 1, tekst: `Ja visst gör det ont när knoppar brister.
Varför skulle annars våren tveka?
Varför skulle all vår heta längtan
bindas i det frusna bitterbleka?` },
      `*Ont* er vondt, *brister* er sprekker, og *tveka* er å nøle. Diktet sier at det gjør vondt å åpne seg, også for en knopp. Hvorfor skulle våren ellers komme så langsomt?`],
      oppg: [
        { grad: 1, sp: "Dansk eller svensk? a) *Jag vet inte vad du menar.* b) *Hvad hedder du?* c) *Vi ses på fredag efter skolan.* d) *Kagen er spist.*", svar: "a) Svensk (*jag, inte, vad*). b) Dansk (*hvad, hedder*). c) Svensk (*efter skolan*). d) Dansk (*kagen* med g)." },
        { grad: 2, sp: "Bytt til norsk: a) *tag* b) *løbe* c) *bog* d) *æble* e) *måge*", svar: "a) tak (eller ta) b) løpe c) bok d) eple e) måke" },
        { grad: 3, sp: "Oversett programmet fra vennskapsklassen i Danmark: *Kl. 10.00 Velkomst i skolegården. Kl. 12.30 Fælles frokost i kantinen. Kl. 13.30 Kage og grin med 7. klasse. Det er forbudt at fodre mågerne.*", linjer: 4, svar: "Kl. 10.00 Velkomst i skolegården. Kl. 12.30 Felles lunsj i kantina. Kl. 13.30 Kake og moro (latter) med 7. klasse. Det er forbudt å mate måkene." },
        { grad: 4, sp: "Skriv replikkene til H.C. Andersen på moderne norsk. Hvilke tre ting i skrivemåten viser at teksten er gammel?", linjer: 4, svar: "For eksempel: «Men han har jo ikke noe på seg», sa et lite barn. «Herregud, hør stemmen til den uskyldige», sa faren, og folk hvisket til hverandre det barnet hadde sagt. Gammelt: *aa* for å, stor bokstav i substantiv, og former som *raabte* og *tilsidst*." },
        { grad: 5, sp: "Forklar bildet i diktet til Karin Boye. Hva er knoppen, og hva kan den ha til felles med et menneske? Hvem i denne boka passer diktet til?", linjer: 5, svar: "For eksempel: Knoppen er trygg så lenge den er lukket, men da blir det aldri noen blomst. Et menneske som viser noe det har laget, åpner seg på samme måte, og det kan gjøre vondt. Det passer til Ingen, som er redd for at noen skal le." }] },
    { navn: "Maskina på loftet", ferd: ["l7-nynorsk"], antall: [1, 1, 0, 0, 1], inn: [
      `Tirsdag la Magnhild et ark på bordet. «De har ikkje spurt», sa hun, «men eg ser at de lurer. Så eg har skrive noko.»`,
      { les: "Maskina på loftet", av: "Av Magnhild. Trykt i nr. 8", tekst: `Då eg var fjorten, fekk eg ei skrivemaskin av tante mi. Ho var tung som ein kalv og grå som eit skjer. Eg sette ho på kjøkenbordet, og far min sa at no kunne dei ikkje høyre radioen lenger.

Eg skreiv brev til alle eg kjende, og til nokre eg ikkje kjende. Eg skreiv til ein forfattar i Oslo og spurde korleis ein vart forfattar. Ho svara på eit kort. Der stod det: «Skriv. Stryk. Skriv.»

Maskina mi hadde alle bokstavane eg trong. Æ, ø og å stod på rad og venta. Berre éin ting mangla ho: Ho kunne ikkje gløyme. Skreiv eg feil, vart feilen ståande.

Seinare budde eg eit år i København. Der lærte eg å seie *rødgrød*, og eg lærte at frukost og *frokost* ikkje er det same. Men maskina var heime i Volda heile tida. Ho er der enno.

Somme tider saknar eg lyden av ho. Han var ikkje vakker. Men han fortalde heile huset at her sat det nokon som hadde noko å seie.` },
      `Vilde leste det to ganger. *Æ, ø og å stod på rad.* Maskinen til Magnhild har å. Da er det ikke den.

«Unnskyld», sa hun.

«For kva?» sa Magnhild. «Du les nøye. Det er jobben min å få deg til det.»

### Slik leser du en lengre nynorsk tekst

Du trenger ikke kunne alle ordene. Finn **hvem, hva, hvor** og **hvorfor** først. På nynorsk heter spørreordene *kven, kva, kvar* og *kvifor*, og *hvordan* heter *korleis*. Spørreord som begynner på *hv* på bokmål, begynner altså på *k* på nynorsk.`,
      { tab: [["Mønster", "Bokmål", "Nynorsk"], ["hv- → kv-", "hva, hvit", "kva, kvit"], ["-lig → -leg", "farlig, vanlig", "farleg, vanleg"], ["-het → -leik (ofte)", "kjærlighet, trygghet", "kjærleik, tryggleik"], ["e → ei, ø → au/øy", "sten, drøm", "stein, draum"], ["egne ord", "sannhet, bare, forskjell", "sanning, berre, skilnad"]], t: "Mønstre som hjelper" },
      { eks: "Hva betyr *trong* i «alle bokstavane eg trong»? Du kan ikke slå det opp akkurat nå.", los: ["Les setningen uten ordet: *Maskina mi hadde alle bokstavene jeg ___.*", "Hva slags ord mangler? Et verb i fortid, for det står etter *eg*.", "Hva ville passe? *Ville ha? Trengte?* Begge gir mening.", "*Trong* ligner på *trenge*. Altså: *trengte*. (Etterpå kan jeg sjekke i Nynorskordboka på ordbøkene.no.)"] },
      `Legg merke til at skrivemaskinen er *ho*. På nynorsk har ord som er hankjønn eller hunkjønn, ofte *han* eller *ho* som pronomen, også når de er ting. *Ho var tung som ein kalv.* Lyden er *han*, for det heter *ein lyd*. Det gjør at tingene i en nynorsk tekst nesten virker levende.`,
      { feil: "Noen tror at nynorsk er en dialekt, eller «gammel norsk».", rett: "Nynorsk er et skriftspråk, akkurat som bokmål. Ivar Aasen reiste rundt i Norge på 1840-tallet og samlet ord og bøyning fra dialektene, og av dem laget han et felles skriftspråk. Nynorsk og bokmål er likestilte i Norge, og det har de vært siden 1885." },
      { visste: "Det å skrive, stryke og skrive igjen er et av de eldste rådene som finnes. Den svenske forfatteren Astrid Lindgren stenograferte førsteutkastene sine i blokker, og så skrev hun dem rent på maskin." }],
      oppg: [
        { grad: 1, sp: "Finn ordene i teksten til Magnhild: a) *da* b) *noen* c) *hvordan* d) *hjemme* e) *si*", svar: "a) då b) nokre (eller nokon) c) korleis d) heime e) seie" },
        { grad: 2, sp: "Svar på bokmål: a) Hvilket råd fikk hun på kortet? b) Hva kunne ikke maskinen? c) Hva savner hun?", svar: "a) Skriv. Stryk. Skriv. b) Den kunne ikke glemme. Feil ble stående. c) Lyden av maskinen." },
        { grad: 3, sp: "Finn beviset i teksten for at skrivemaskinen til Magnhild ikke er den Ingen bruker. Finn gjerne to.", linjer: 3, svar: "1. Maskinen hennes hadde å («Æ, ø og å stod på rad»), men Ingen skriver aa. 2. Maskinen står i Volda." },
        { grad: 4, sp: "Hva er likt mellom det siste avsnittet til Magnhild og det Ingen har skrevet? Se både på innhold og stil.", linjer: 5, svar: "For eksempel: Begge skriver om det å ha noe å si og om å bli hørt. Begge legger merke til lyder. Men Magnhild slutter med en lang setning, mens Ingen slutter med en kort." },
        { grad: 5, sp: "Skriv av de to første setningene i teksten, og gjør dem om til bokmål. Hva mistet du på veien? Er det noe som låter bedre på nynorsk, eller omvendt?", linjer: 5, svar: "*Da jeg var fjorten, fikk jeg en skrivemaskin av tanten min. Den var tung som en kalv og grå som et skjær.* For eksempel: *Ho* gjorde maskinen til en person. *Den* gjør den til en ting." }] },
    { navn: "Tre kjønn og ingen endelse", ferd: ["s7-nynorsk-2"], antall: [1, 1, 2, 1, 1], inn: [
      `Nr. 8 skulle ha ei hel side på nynorsk. Zofia ble satt til å skrive værmeldingen. «Jeg har lært polsk, norsk og engelsk», sa hun. «En til fra eller til.» På polsk er det forresten sju kasus, så hun syntes ikke tre kjønn var noe å bråke om.

### Substantiv: kjønnet bestemmer halen

Hvert substantiv på nynorsk er **hankjønn** (*ein*), **hunkjønn** (*ei*) eller **intetkjønn** (*eit*). Kjønnet bestemmer hvilken endelse ordet får. Kjenner du ett mønster fra hvert kjønn, kan du tusenvis av ord.`,
      { tab: [["", "én", "den", "mange", "alle"], ["**ein**", "ein båt", "båt**en**", "båt**ar**", "båt**ane**"], ["**ei**", "ei bygd", "bygd**a**", "bygd**er**", "bygd**ene**"], ["**eit**", "eit tak", "tak**et**", "tak", "tak**a**"]], t: "De tre mønstrene" },
      `Huskeregel: Hankjønn har **a** (*-ar, -ane*). Hunkjønn har **e** (*-er, -ene*). Intetkjønn har **ingenting** når det er mange, og **a** når det er alle.

Noen få ord går sin egen vei, slik de gjør på bokmål: *ein mann, menn* og *ei bok, bøker*. Dem må du bare lære.

### Verb: de korte er de sterke

På bokmål slutter nesten alle verb på *-er* i presens. På nynorsk er det tre grupper:`,
      { rad: [{ f: F.ark("kaste → kast**ar**\nsnakke → snakk**ar**\nlage → lag**ar**", { tittel: "a-verb", farge: "bla" }), t: "fortid: kasta" }, { f: F.ark("kjøpe → kjøp**er**\nkøyre → køyr**er**\nhøyre → høyr**er**", { tittel: "e-verb", farge: "gronn" }), t: "fortid: kjøpte, høyrde" }, { f: F.ark("skrive → skriv\nkomme → kjem\nfinne → finn", { tittel: "sterke verb", farge: "rod" }), t: "fortid: skreiv, kom, fann" }] },
      `De **sterke** verbene har ingen endelse i presens. Det er de samme verbene som bytter vokal i fortid: *skriv, skreiv*. Kjenner du et sterkt verb på bokmål (*skrive, skrev*), er det som regel sterkt på nynorsk også, og da vet du at presens skal være kort.`,
      { eks: "Sett inn riktig form: *Dei (komme) med tre (båt), og alle (barn) (vente) på kaia.*", los: ["*komme* er et sterkt verb. Presens uten endelse, og vokalen skifter: *kjem*.", "*båt* er hankjønn, *ein båt*. Mange: *båtar*.", "*barn* er intetkjønn, *eit barn*. Alle: *barna*.", "*vente* er et a-verb: *ventar*.", "Svar: *Dei kjem med tre båtar, og alle barna ventar på kaia.*"] },
      { feil: "Mange skriver *skriver, kommer, finner* og *spiser* på nynorsk fordi det er slik på bokmål.", rett: "*Skriv, kjem* og *finn* er sterke og har ingen endelse. *Å ete* er også sterkt: *eg et*. Men obs: Ikke stryk *-er* på alt. *Kjøper* og *høyrer* skal ha den." },
      `Her er Zofias værmelding. Hun leste den opp med alvorlig stemme:`,
      { f: F.ark("I dag **kjem** regnet frå vest og **legg** seg over byen som ein katt. **Skyene** er grå. **Måsane** **skrik**. Ute på fjorden **ligg** det tre **båtar** og **ventar** på betre tider. Det gjer vi òg.", { tittel: "Vêret", farge: "bla" }) },
      { gjor: "Lag tre lapper med *ein, ei* og *eit* og tjue lapper med ting i klasserommet. Legg hver ting under riktig kjønn, og si alle fire formene høyt: *ein stol, stolen, stolar, stolane*. Er dere uenige, slår dere opp i Nynorskordboka. Noen ord har to kjønn, og da har begge rett.", navn: "Kjønnssortering" }],
      oppg: [
        { grad: 1, sp: "Ein, ei eller eit? a) ___ hus b) ___ jente c) ___ gut d) ___ hytte e) ___ brev", svar: "a) eit b) ei c) ein d) ei e) eit" },
        { grad: 2, sp: "Skriv *mange* og *alle*: a) ein bil b) ei klokke c) eit vindauge d) ein hest", svar: "a) bilar, bilane b) klokker, klokkene c) vindauge, vindauga d) hestar, hestane" },
        { grad: 3, sp: "Skriv i presens: a) Eg (skrive) eit brev. b) Ho (kaste) ballen. c) Vi (kjøpe) is. d) Han (komme) snart. e) Dei (sove) enno.", svar: "a) skriv b) kastar c) kjøper d) kjem e) søv" },
        { grad: 4, sp: "Finn fem feil, og rett dem: *Guttene kommer med to eplar. Ho finner tre nøkler.*", svar: "*Gutane kjem med to eple. Ho finn tre nøklar.* (Hankjønn får *-ar* og *-ane*, intetkjønn får ingen endelse når det er mange, og *komme* og *finne* er sterke verb.)" },
        { grad: 5, sp: "Skriv en værmelding på nynorsk på 40–60 ord der været er en person. Bruk minst tre sterke verb i presens.", linjer: 6, svar: "For eksempel: *Vinden kjem inn frå havet og ber om kaffi. Sola søv lenge i dag. Ho ligg bak fjellet og vil ikkje opp. Utpå dagen dreg skyene heim, og då stig temperaturen til tolv grader.*" }] },
    { navn: "Tre runder", ferd: ["s7-nynorsk-tekst"], antall: [1, 1, 1, 1, 1], inn: [
      `Kristoffer hadde begynt å komme innom. Først for å levere en unnskyldning, så for å hente en penn, og nå fordi han bare var der. Han hadde skrevet et referat fra volleyballkampen og ville ha det på nynorsksiden.

«Eg skreiv det på nynorsk», sa han stolt. Magnhild leste:

*Eg så kampen på torsdag. Det var ikke mange som kom, men de som var der, ropte høyt.*

«Du byrja godt», sa hun. «Så gjekk du heim etter det første ordet.»

### Ikke alt på en gang

Når du skal gjøre om en hel tekst, er det lett å rette litt her og der og miste oversikten. Gå gjennom teksten **tre ganger** i stedet, og se bare etter én ting hver gang.`,
      { regel: `**Runde 1: pronomen.** jeg → eg, hun → ho, vi → vi, dere → de (eller dokker), de → dei

**Runde 2: verb.** Slå opp fortid av de sterke: gikk → gjekk, så → såg, sto → stod, lå → låg, kom → kom, ble → vart (eller blei)

**Runde 3: resten.** ikke → ikkje, noe → noko, noen → nokon (eller nokre), en → ein, fra → frå, også → også (eller òg), hva → kva`, navn: "Tre runder" },
      { f: runder8([["Bokmål", "Hun kom ikke inn, for noen hadde låst døra. Da gikk hun ned og spurte Reidar.", GRAA], ["Runde 1: pronomen", "**Ho** kom ikke inn, for noen hadde låst døra. Da gikk **ho** ned og spurte Reidar.", BLAA], ["Runde 2: verb", "Ho kom ikke inn, for noen hadde låst døra. Da **gjekk** ho ned og **spurde** Reidar.", ROD], ["Runde 3: resten", "Ho kom **ikkje** inn, for **nokon** hadde låst døra. **Då** gjekk ho ned og spurde Reidar.", GRONN]]), t: "Den samme teksten tre ganger" },
      { eks: "Hjelp Kristoffer med å gjøre referatet ferdig: *Eg så kampen på torsdag. Det var ikke mange som kom, men de som var der, ropte høyt.*", los: ["Runde 1: *Eg* er riktig. *De* må bli *dei*.", "Runde 2: *så* → *såg*. *ropte* kan være både *ropte* og *ropa* på nynorsk. *Kom* er likt.", "Runde 3: *ikke* → *ikkje*. *Høyt* → *høgt*.", "Svar: *Eg såg kampen på torsdag. Det var ikkje mange som kom, men dei som var der, ropte høgt.*"] },
      `### Hvorfor er noen ord valgfrie?

I både bokmål og nynorsk kan du velge mellom flere former: *vart* eller *blei*, *dykk* eller *dokker*, *først* eller *fyrst*. Reglene er laget slik at folk med ulik dialekt skal kjenne seg igjen. Men velger du *vart* i første setning, bør du bruke *vart* hele veien. Det heter å være **konsekvent**.`,
      { feil: "Mange stopper etter runde 1: «Eg så noe rart ute i hagen.»", rett: "Bare *eg* er rettet. *Så* skal være *såg*, og *noe* skal være *noko*: *Eg såg noko rart ute i hagen.* Gå alle tre rundene, også når du er lei." },
      { regel: `Slå opp på **ordbøkene.no**. Der ligger Bokmålsordboka og Nynorskordboka side om side. Skriv ordet, velg nynorsk, og åpne bøyningen. Da ser du både kjønnet, flertallet og fortiden. Rettskrivingen og bøyningen der er den som gjelder.`, navn: "Fasiten som ligger på nett" },
      { tenk: "Kristoffer skrev til slutt: *Vi tapte, men vi tapte saman.* Hvilket ord er annerledes på bokmål?", svar: "*saman* → *sammen*. Resten er likt på begge skriftspråkene." }],
      oppg: [
        { grad: 1, sp: "Gjør runde 1 (bare pronomen): *Jeg ser at hun leser. De vet ikke at vi er her.*", svar: "Eg ser at ho leser. Dei vet ikke at vi er her. (Etter alle rundene: *Eg ser at ho les. Dei veit ikkje at vi er her.*)" },
        { grad: 2, sp: "Fortid på nynorsk: a) gikk b) så c) sto d) skrev e) lå", svar: "a) gjekk b) såg c) stod d) skreiv e) låg" },
        { grad: 3, sp: "Skriv om til nynorsk: *Noen hadde lagt en konvolutt i kassa. Hun åpnet den og så to ark. Hva var dette?*", linjer: 3, svar: "Nokon hadde lagt ein konvolutt i kassa. Ho opna han og såg to ark. Kva var dette?" },
        { grad: 4, sp: "Skriv om til nynorsk: *Vi gikk ned til kaia. Det var ikke noen der, bare en gammel båt. Jeg sa ingenting. Da hørte vi en stemme fra vannet.*", linjer: 4, svar: "For eksempel: Vi gjekk ned til kaia. Det var ikkje nokon der, berre ein gammal båt. Eg sa ingenting. Då høyrde vi ei stemme frå vatnet. (*Ein stemme* går ikke, for ordet er hunkjønn.)" },
        { grad: 5, sp: "Skriv om seks linjer av «Skolen klokka sju» til nynorsk med alle tre rundene. Slå opp minst fire ord. Skriv en liste over ordene du slo opp, og hva du fant.", linjer: 9, svar: "For eksempel begynnelsen: *Før skulen er ein skule, er han berre eit hus. Klokka sju står han med lysa av.* Slått opp: *skule* (hankjønn, skulen), *berre*, *knagg* (hankjønn, knaggar), *vekkje* (vekkjer)." }] },
    { navn: "Det eg ser frå vindauget", ferd: ["s7-nynorsk-skriv"], antall: [1, 0, 1, 0, 1], inn: [
      `Nå skulle siden fylles. Magnhild ga alle den samme oppgaven: *Skriv to setningar om det du ser frå vindauget ditt heime.* Ikke mer. Ikke på bokmål først. Rett på.`,
      { f: `<div style="max-width:560px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px">${[["Vilde", "Eg ser ein buss. Han er sein, og det er eg òg!", ROD], ["Yusuf", "Eg ser 14 vindauge, 3 kattar og 1 mann. No tel han meg.", BLAA], ["Zofia", "Eg ser ei høg heisekran. Mamma seier at ho er ein sjiraff som ikkje får sove.", LILLA], ["Sindre", "Eg ser to ulike ting. Det kjem an på kva veke det er.", GRONN], ["Inga", "Eg ser fjorden mellom to hus. Han er smal, men han går heilt til Porsanger om du berre held fram.", ORA], ["Kristoffer", "Eg ser rett inn i kjøkenet til naboen. Dei et alltid taco.", GRAA]].map(([n, t, f]) => `<div style="border:3px solid ${f};border-radius:6px;background:var(--kort);padding:10px 13px;text-align:left;line-height:1.4"><span style="font-size:15.5px">${escT(t)}</span><br><i style="font-size:14px;color:var(--svak)">${n}</i></div>`).join("")}</div>`, t: "Frå vindauget mitt. Nynorsksida i nr. 8" },
      `Se hvor lite som skal til. To setninger, vanlige ord, og likevel vet du noe om alle seks.

### Tenk på nynorsk, ikke oversett

Skriver du teksten på bokmål først og bytter ord for ord etterpå, får du fort noe tungt og rart. Prøv heller å spørre: *Hva ville jeg ha sagt?* Mange dialekter ligger nær nynorsk, så kanskje sier du alt *ikkje, eg, noko* eller *kvar*. Da kan du bare skrive det.

- Hold deg til **korte setninger** i starten.
- Bruk **verb** i stedet for lange substantiv. *Vi vart einige* er bedre enn *Det vart oppnådd einigheit*.
- Slå opp **ett ord om gangen**. Står du fast i tre på en gang, bytter du til en enklere setning.
- Ha en lapp med **de nyttigste ordene** ved siden av deg:`,
      { tab: [["Bokmål", "Nynorsk", "Bokmål", "Nynorsk"], ["jeg", "eg", "ikke", "ikkje"], ["hun", "ho", "noe", "noko"], ["de", "dei", "noen", "nokon, nokre"], ["en, et", "ein, eit", "fra", "frå"], ["hva, hvem", "kva, kven", "nå, da", "no, då"], ["hvor", "kvar", "bare", "berre"]], t: "Lappen" },
      { eks: "Skriv to setninger på nynorsk om det du ser *akkurat nå*. Slik kan du tenke:", los: ["Hva ser jeg? En stol, et vindu, en som gjesper. Jeg velger den som gjesper.", "Hva ville jeg sagt? *Læreren min gjesper. Jeg tror hun har vært oppe hele natta.*", "Ord jeg er sikker på: *min, eg, ho, har vore*. Slår opp: *gjespe* (gjespar), *tru* (trur), *lærar*, *heile*.", "Ferdig: *Læraren min gjespar. Eg trur ho har vore oppe heile natta.*"] },
      { feil: "Mange venter med å skrive til de er sikre på alt.", rett: "Da blir arket tomt. Skriv med feil, og rett etterpå. En nynorsk tekst med tre feil er mye mer nynorsk enn et blankt ark." },
      `### Hvorfor i all verden skal jeg kunne to?

Litt over én av ti elever i grunnskolen har nynorsk som hovedmål, og alle i Norge møter begge skriftspråkene i aviser, på nett, i sanger og i brev fra staten. Kan du begge, kan du lese alt. Du får også dobbelt så mange ord å velge mellom når du skriver. Og den som leser nynorsk, har ofte lettere for å forstå både dialekter og islandsk.`,
      { f: vegg([["Maskinen er dansk og fra før 1948. **Ingen trenger ikke være gammel!**"], ["«Frokost» = lunsj. Noen hjemme sier det på dansk.", "#cfe5f0"], ["Ikke Magnhild. Maskinen hennes har å.", "#d6e6b8", 1], ["Nattarbeider?", "#f6cfc4", 1], ["En av de seks i rommet. (Nå fem.)", "#f0dcf5"], ["Annenhver uke: 14, 16, 18, 20. **Hvorfor?**"]]), t: "Veggen etter nr. 8" }],
      oppg: [
        { grad: 1, sp: "Hva heter det på nynorsk? a) jeg b) ikke c) hvorfor d) noen e) hun", svar: "a) eg b) ikkje c) kvifor d) nokon (nokre) e) ho" },
        { grad: 2, sp: "Fullfør på nynorsk: a) *Når eg vaknar, …* b) *Det beste eg veit, er …* c) *Eg likar ikkje …*", linjer: 3, svar: "For eksempel: a) … høyrer eg måsane. b) … å stå i ein varm dusj. c) … når nokon seier at eg må skunde meg." },
        { grad: 3, sp: "Skriv to setninger om det du ser fra vinduet ditt hjemme. Den andre setningen skal overraske.", linjer: 3, svar: "For eksempel: *Eg ser eit epletre. Det har aldri hatt eple, men vi seier god morgon til det likevel.*" },
        { grad: 4, sp: "Skriv en melding på nynorsk til en som skal passe katten din (eller et annet dyr) i helga. Ta med fire beskjeder og en advarsel.", linjer: 7, svar: "For eksempel: *Hei! Ho får mat klokka sju og klokka seks. Vatnet må vere kaldt. Ikkje lat vindauget stå ope. Ho likar å sove i vasken. Du må aldri, aldri kalle ho «pusen».*" },
        { grad: 5, sp: "Skriv et dikt eller en liten tekst på 60–90 ord på nynorsk om en lyd du savner, slik Magnhild gjorde. La den siste setningen stå alene.", linjer: 9, svar: "For eksempel: *Bestemor hadde ei dør som song. Kvar gong nokon kom, gav ho frå seg tre tonar … No har dei nye folka smurt ho. / · / Eg stod utanfor og høyrde ingenting.*" }] }],
  sam: ["**Dansk** ligner mest på bokmål i skrift (prøv *b, d, g → p, t, k*). **Svensk** ligner mest på norsk i tale.", "**Falske venner:** *frokost* er lunsj på dansk, *rolig* er morsom på svensk.", "Danmark fikk bokstaven å i 1948, Norge i 1917.", "**Nynorsk substantiv:** *-ar, -ane* (ein), *-er, -ene* (ei), ingenting og *-a* (eit).", "**Nynorsk verb i presens:** *kastar, kjøper*, og sterke verb uten endelse: *skriv, kjem*.", "Skriv om i **tre runder**: pronomen, verb, resten. Slå opp på ordbøkene.no."] };
BOKER["norsk-7"].mer = [...(BOKER["norsk-7"].mer || []), () => [kapittel8]];
}
