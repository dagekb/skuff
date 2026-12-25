/* Norsk VG2, kapittel 3: folkediktning og gammel stil (l12-folkediktning, s12-stilart). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, nn, p12, r12, c12, t12, ark12, boks12, avsn12, merk12, lag12, funn12, vers12, merket12 } = BOKER["norsk-12"].v;

const lover12 = ark12(640, 300, [["Tretallsloven", "alt skjer tre ganger", OKER12, x => [0, 1, 2].map(i => c12(x + 34 + i * 34, 0, 13, OKER12)).join("")], ["Kontrastloven", "ond og god, rik og fattig", ROD12, x => r12(x + 24, -14, 34, 28, ROD12, 3) + r12(x + 70, -14, 34, 28, "none", 3, `stroke="${ROD12}" stroke-width="3"`)], ["To på scenen", "bare to snakker om gangen", BLA12, x => c12(x + 44, 0, 13, BLA12) + c12(x + 88, 0, 13, BLA12) + p12(`M${x + 58} 0h16`, "none", BLA12, 3)], ["Framvektsloven", "den første er mektigst", GRO12, x => [30, 21, 13].map((h, i) => r12(x + 26 + i * 30, 15 - h, 22, h, GRO12, 2)).join("")], ["Bakvektsloven", "den siste lykkes", LIL12, x => [13, 21, 30].map((h, i) => r12(x + 26 + i * 30, 15 - h, 22, h, LIL12, 2)).join("")]].map(([n, f, k, tegn], i) => `<g transform="translate(0 ${32 + i * 59})">` + tegn(10) + t12(160, -2, n, { s: 20, a: "start", v: 700, f: k }) + t12(160, 21, f, { s: 18, a: "start", v: 500 }) + `</g>` + (i ? p12(`M20 ${2 + i * 59}H620`, "none", "color-mix(in srgb,var(--ink) 18%,var(--kort))", 1.4) : "")).join(""), "Fem episke lover: tretallsloven, kontrastloven, loven om to på scenen, framvektsloven og bakvektsloven.", 560);

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Omkvedet", f: lag12(3), laer: ["å kjenne igjen eventyr, sagn og folkeviser på formen", "å bruke de episke lovene til å forklare en fortelling", "å spørre hvordan en muntlig tekst er blitt til trykk", "å skrive i en gammel stil, og se hva stilen gjør med innholdet"],
  inn: [`Noen tekster ble aldri skrevet. De ble sunget og fortalt, i hundrevis av år, av folk som ikke trengte papir for å huske tretti vers. Så kom det på 1800-tallet en prest eller en student med notatbok.

I 1846 satt presten Magnus Brostrup Landstad i Telemark og skrev ned en vise etter Bendik Ånundsson fra Skafså. Den handler om en ung kvinne som blir tatt av nøkken på vei til sitt eget bryllup. Landstad noterte så fort han kunne. Han strøk, rettet og satte spørsmålstegn der han ikke hørte ordene.`,
    { f: funn12(3, "«Trylharpen. Gautes Vise»", [["Skrevet ned", "1846"], ["Sunget av", "Bendik Ånundsson fra Skafså i Telemark"], ["Skrevet av", "presten M.B. Landstad (1802–1880)"], ["Alder", "ukjent. Slektninger av visa finnes i Danmark, Sverige, på Island, Orknøyene og Shetland"], ["Veien hit", "Den levde i hukommelsen til dem som sang den. Notatene ligger nå i Norsk Folkeminnesamling ved Universitetet i Oslo."]]) },
    `Visa er kjent under navnet *Villemann og Magnhild*, og det finnes rundt hundre varianter av den. I noen heter mannen Gaute, i andre Villemann eller Ragnvald. I dette kapitlet følger du den fra sang til trykk, og ser hva som skjer med en fortelling når ingen eier den.`],
  del: [
    { navn: "Magnhild i Vendings å", ferd: ["l12-folkediktning"], km: "KM14215 KM14217", inn: [
      { f: merk12(`Gaute rid seg sør onde Øy
*– fes Her Skogar ivi Heide –*
fester han Magnild vene Møy
*– Hosse kan Svenden den Jomfru faa,
som svarar vreie –* [1]

[…] Greter du for Guld, hel greter du for Fe
hel græter du for du hev lova me? [2]

Eg græte kje anten for Gull helle Fe
og inkje for det eg hev lova de.

Eg grete fast meir for mit gule Haar
de skal ljota rátne i Vendings Aa. [3]

[…] Aa dá dei kom seg pá Vendings Bro
Hesten snávar i firerøde Guldskor. [4]

Fire Guldskor og fire Guldsaum
Magnild dreiv at strie Straum.

[…] Gaute slær framte med Ristir
Fuglen mátte af Kviste. [5]

[…] Gaute ronar og Hárpa let
Nykkin sat pá Havi gret. [6]`, ["**Omkvedet** kommer igjen etter hver linje. Første del betyr omtrent «her er skog over heia», andre del «hvordan kan svennen få den jomfruen som svarer vredt?».", "*Hel* er «eller». Tre spørsmål på rad er et vanlig mønster.", "Hun vet hva som skal skje. *Ljota* er «måtte».", "Varselet: Hesten snubler i gullskoene.", "Harpa lokker fuglen av kvisten.", "*Nykkin* er nøkken. Han sitter på havet og gråter."], { tittel: "Trylharpen. Gautes Vise (utdrag)", dikt: true }), t: "Landstads oppskrift fra 1846. Han skrev omtrent det han hørte, blandet med dansk skrivemåte. Til slutt må nøkken gi slipp, og Magnhild kommer levende opp." },
      `En mann som henter kvinnen sin tilbake fra døden med musikk: Den gamle greske fortellingen om Orfeus er bygd på det samme. Der snur Orfeus seg for tidlig og mister Evrydike for alltid. Hvordan motivet kom til Telemark, vet ingen sikkert. Men fortellinger har alltid reist lettere enn folk.`,
      `### Tre sjangrer`,
      { tab: [["", "Eventyr", "Sagn", "Folkevise (ballade)"], ["**Form**", "prosa, faste formler", "kort, ofte uten formler", "sang, strofer og enderim, ofte omkved"], ["**Sted**", "«øst for sol», hvor som helst", "en navngitt bekk, gård eller kirke", "halvt navngitt: Vendings å, Øy"], ["**Skulle man tro det?**", "nei", "ja, eller i hvert fall kanskje", "varierer"], ["**Typisk begynnelse**", "«Der var engang»", "«På Nedre Haug bodde det en …»", "rett inn i handlingen"]] },
      `*Folkediktning* er altså fellesnavnet på det som ble overlevert muntlig uten kjent forfatter. Balladene deles etter hva de handler om: *naturmytiske* viser (nøkker, huldrefolk, bergtatte), *troll- og kjempeviser* (sterke helter mot troll), *ridderviser*, *historiske* viser (virkelige personer og hendelser), *legendeviser* (helgener og det hinsidige) og *skjemteviser*, som er til å le av. Magnhild hører hjemme i den første gruppa.

Tre samlinger fra 1800-tallet er verdt å huske. Presten Andreas Faye ga ut *Norske Sagn* i 1833. Peter Christen Asbjørnsen og Jørgen Moe begynte med *Norske Folkeeventyr* i 1841, og Magnus Brostrup Landstad ga ut *Norske Folkeviser* i 1853. Mange av visene og melodiene i Landstads bok kom fra Olea Crøger, som du møter lenger ute i kapitlet.

Balladeformen regnes for å stamme fra middelalderen, trolig med røtter tilbake til slutten av 1200-tallet i Norge. Det betyr ikke at hver enkelt vise er så gammel. Så lenge visene ble sunget, ble det også laget nye. Et av stedene sjangeren kan ha spredt seg fra, er kongens hoff i Bergen på 1200-tallet, der mye europeisk ridderdiktning ble oversatt til norrønt.`,
      `### Reglene ingen hadde skrevet ned

I 1908 pekte den danske forskeren Axel Olrik på at muntlige fortellinger fra mange land er bygd nesten likt. Han kalte mønstrene *episke lover*. De er ikke lover noen har vedtatt. De er spor etter hva det går an å huske og følge med på når alt må gå gjennom øret.`,
      { f: lover12, t: "Fem av de episke lovene. Olrik fant enda flere." },
      { les: "Fra «Askeladden som kapåd med Troldet»", av: "Asbjørnsen og Moe, Norske Folkeeventyr, 1840-årene", tekst: `Langt om længe fik han dem ogsaa paa det Trav, og den ældste skulde ud og hugge først. Da han var kommen bort i Skogen og begyndte at hugge paa en gammel skjægget Gran, kom der et stort digert Trold til ham. «Dersom du hugger i min Skog, skal jeg dræbe dig!» sagde Troldet. Da Gutten hørte det, kastede han øxen og lagde hjem igjen det bedste han kunde. […]

Anden Dag skulde den andre Sønnen afsted, og da gik det netop lige ens. […]

Tredje Dagen vilde Askeladden i Vei. «Ja du,» sagde de to ældste, «du skal vel klare det, du som aldrig har været ude af Døren!»` },
      `Tretallsloven ser du med en gang. *Framvektsloven* sier at den som nevnes først, har høyest rang: Den eldste får prøve seg først. *Bakvektsloven* sier at den som kommer sist, er den det går bra med, og at vi derfor skal følge ekstra med på nummer tre. Forventningen er så sterk at fortelleren kan spøke med den. *«Anden Dag … gik det netop lige ens.»* Han gidder ikke fortelle det en gang til, og det gidder ikke vi å høre heller.

Legg også merke til *loven om to på scenen*. Faren snakker med én sønn om gangen, og trollet møter én om gangen. Med tre stemmer samtidig i en mørk stue ville ingen visst hvem som sa hva.`,
      `### Når ordene slites

En vise som går fra munn til munn i flere hundre år, forandrer seg. Omkvedet er det stedet der det ofte går verst, for det synges av alle, også dem som ikke følger med på handlingen. Se på omkvedet i tre andre oppskrifter av den samme visa:`,
      { tab: [["Hvem sang", "Skrevet ned", "Omkvedet"], ["Bergjit Torsdotter Lintveit, Kviteseid", "1857, av Sophus Bugge", "*Før di Róninne lyster man vinne*"], ["Haddvor Bjaane, Bykle", "udatert, av Svein Hovda", "*E de Ronir so sille med vinne*"], ["Høye Strand, Telemark", "1900-tallet, noter av O.M. Sandvik", "med ordet *dragonene*"]], t: "Tre av rundt hundre varianter." },
      `*Róninne* og *Ronir* er runer. I balladene betyr ordet trolldomskunst, og da gir omkvedet god mening: Runene er det mannen må få makt over for å vinne henne tilbake. I Landstads variant er det også et spor. *Gaute ronar*, står det, det vil si at han spiller fram trolldom.

*Dragoner* er derimot soldater til hest. Trolig sa ikke *runer* folk så mye lenger, og så la noen inn et ord som lignet, enten den som sang, eller den som noterte. Sangen gikk videre uansett. Slik lever en tekst uten forfatter. Ingen passer på den, og derfor overlever den nesten alt.

På Bryggen betydde ordet *runar* bokstaver på en pinne. I Telemark, seks hundre år seinere, var det blitt til noe man kunne spille på en harpe.`,
      { regel: `**Variasjon** er regelen i muntlig diktning. Det finnes ingen original å gå tilbake til.
Skriv derfor *i denne oppskriften*, og oppgi hvem som sang, og hvem som skrev ned.`, navn: "Muntlig overlevering" },
      { visste: `Den danske viseforskeren Svend Grundtvig laget en «gjenopprettet» utgave av visa og diktet samtidig et helt nytt vers der harpa blåser kraften av armen til trollet. Verset kom i en norsk sangbok i 1854. Derfra vandret det ut i den muntlige tradisjonen, og siden sang folk det som om det alltid hadde vært der.` },
      { eks: `Bruk de episke lovene til å forklare hvorfor Magnhild-visa er lett å huske. Skriv ett avsnitt.`, los: [
        `**Let etter gjentakelser.** Mannen spør om det er gull, om det er fe, om det er løftet. Hun svarer med de samme ordene i samme rekkefølge.`,
        `**Sett navn på det.** Tre spørsmål er tretallsloven. Bare Gaute og Magnhild snakker, og det er loven om to på scenen.`,
        `**Forklar hva det gjør.** Den som husker spørsmålet, har svaret gratis. Sangeren trenger bare å lære halvparten.`,
        `**Skriv det ut.** «Når Magnhild svarer med de samme ordene som Gaute spør med, kan sangeren bygge neste strofe av den forrige. Gjentakelsen er dermed både et kunstnerisk grep og en huskelapp. Den gjør også bruddet sterkere: Når hun til slutt sier hva hun gråter for, er det det første nye på flere vers.»`] }
    ], oppg: [
      { grad: 1, sp: `Forklar disse ordene fra visa med dagens norsk: *fester*, *Møy*, *snávar*, *Nykkin*.`, svar: `*Fester*: forlover seg med. *Møy*: jomfru, ung kvinne. *Snávar*: snubler. *Nykkin*: nøkken.` },
      { grad: 3, sp: `Er dette et eventyr eller et sagn? Begrunn med to trekk.

*Ved Svartevatnet på Haukeseter kom det hver Sankthansaften en grå kalv opp av vannet. Farfar til Gunnar satte seil etter den én gang. Båten kom i land neste morgen, tørr innvendig.*`, svar: `Sagn. Stedet er navngitt og finnes i nærheten av den som forteller. Det vises til en kjent person (farfaren til Gunnar) som et slags vitne. Historien er kort, slutter uten løsning og er fortalt som noe som kan ha hendt. (Teksten er skrevet for boka.)` },
      { grad: 4, sp: `I én oppskrift fra 1900-tallet har omkvedet *dragonene* der andre har *runene*. En medelev mener at dette er «feil» og bør rettes i sangboka. Hva kan tale for, og hva kan tale mot?`, svar: `For: Med *runer* henger omkvedet sammen med handlingen, og flere eldre oppskrifter har det. Mot: Dersom noen faktisk sang *dragonene*, er det den visa som fantes, og en retting skjuler hvordan muntlig diktning fungerer. Grundtvigs nye vers viser hva som kan skje når en utgiver forbedrer. En god løsning er å trykke det som ble sunget, og forklare det i en merknad.` },
      { grad: 5, sp: `Velg en vits, en vandrehistorie eller en regle du kjenner, og undersøk den som om du var Olrik. Hvilke episke lover finner du? Skriv 150–200 ord, og ta med om du har hørt den i mer enn én variant.`, svar: `Mange vitser bruker tretallsloven: To gjør noe normalt, den tredje bryter mønsteret. Da er bakvektsloven også i bruk, for poenget ligger på nummer tre. Et godt svar viser hva loven gjør for den som lytter (skaper forventning), og sammenligner variantene: Hva er likt hver gang, og hva byttes ut? Det som er likt, er skjelettet. Det som byttes ut, er ofte steder og navn, slik at historien passer der den fortelles.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Olav som sov i tretten dager", ferd: [], km: "KM14215 KM14217", inn: [
      `På julaften legger en mann som heter Olav Åsteson, seg til å sove. Han våkner trettende dag jul, rir til kirken, setter seg i døra og forteller hva han har drømt, mens presten står ved alteret og leser. Drømmen er en reise gjennom dødsriket. Visa heter *Draumkvedet*, og denne utgaven er sunget av Maren Ramskeid fra Kviteseid:`,
      { f: vers12(`Han la sæg ne om Joleftansqvællen
den stærkan Svevnen fæk
han vakna inkji för om Trettandagjen
daa Folkje i Kyrkjun gjæk

[…] Aa Gjeddarbroi den æ vond
aa inkje go aa gange
Bikkjune bite aa Ormane sting
aa Stutæne stænd aa stangar
– For Maanen skjine aa Vægjene
fadde saa vie –

[…] Sæl æ dei i Foesheimen
den Fattike gjæve Skor
han tar no inkje bærfötte gange
paa kvasse Heklemoe.

[…] Men daa skolv alle Synde Sjæline
som Aaspelauv for Vinde
aa kvor den, kvor den Sjæl der va
dei gret for Syndine sine.`, `Han la seg ned på julekvelden
og falt i tung søvn.
Han våknet ikke før på trettendedagen,
da folk gikk til kirken.

Og Gjallarbrua, den er vond
og ikke god å gå på.
Bikkjene biter, og ormene stikker,
og stutene står og stanger.
– For månen skinner, og veiene
faller så vidt –

Salige er de som i livet
ga den fattige sko.
De trenger ikke gå barbeint
på den skarpe Heklemoen.

Men da skalv alle syndige sjeler
som ospeløv for vinden,
og hver eneste sjel som var der,
gråt for syndene sine.`, ["Etter Maren Ramskeid", "På bokmål, for boka"]), t: "Fra Draumkvedet, skrevet ned av M.B. Landstad i 1840-årene." },
      `Etter vandringen kommer dommen. Fra nord rir et følge med *Grutte Graaskjæggje* fremst, på svart hest. Fra sør kommer *Sancte Saale-Michael*, erkeengelen Mikael som veier sjeler, og Jesus. Så blåser Mikael i luren.

Bildet av livet etter døden er kristent: dom, vekt, synd og nåde. Men noe av inventaret er eldre. *Gjallarbrua* er brua over til dødsriket i norrøn mytologi. Regnestykket er også lett å kjenne igjen: Det du ga bort mens du levde, får du igjen når du trenger det. Sko, rug, en ku, brød og klær. Det er en svært praktisk himmel.`,
      { tab: [["Gave", "Hva den hjelper mot"], ["Skor (sko)", "å gå barbeint på den skarpe Heklemoen"], ["Rug", "å være svimmel på den høye brua"], ["Kaan (ei ku)", "å være redd stutene på brua"], ["Brau (brød)", "nød i den andre verden"], ["Klæi (klær)", "spott og hån"]], t: "Strofene om gaver er bygd likt. Legg merke til at mottakeren alltid er *den fattike*." },
      `### Hvem har laget Draumkvedet?

De fleste av dem som ble spurt i Telemark, kunne noen vers, og de sang dem i ulik rekkefølge. Maren Ramskeid er den eneste vi kjenner som hadde en klar sammenheng i det hun sang. Klokkeren Nils Sveinungsson i Vinje, som samlet vers, fikk høre dette: *«Ingen er så dum at han ikkje kan nokre vers av ‘Draumkvedet’, men ingen er heller så klok at han kan heile.»*

Samlerne trodde likevel at det måtte finnes et helt dikt et sted bak bitene, laget av en lærd mann i middelalderen. De kunne vanskelig tenke seg at fattige folk uten skolegang hadde laget noe så stort. I begynnelsen av 1890-årene satte professor Moltke Moe sammen vers fra mange sangere, valgte rekkefølgen selv og fikk en tekst som hang godt sammen. Den kom inn i lesebøkene, og lenge var det den folk mente når de sa «det ekte Draumkvedet».`,
      { f: kjede12("Fra sang til lesebok", [["Sangerne", "noen vers|hver, ulik|rekkefølge", GRO12], ["Samleren", "skriver ned,|velger, spør|om igjen", BLA12], ["Utgiveren", "retter, ordner,|legger til", OKER12], ["Leseboka", "én tekst med|ett navn på", ROD12]]), t: "For hvert ledd blir teksten ryddigere, og stemmene færre." },
      `I dag er mange forskere mer forsiktige. Hvor gammelt kvedet er, er omstridt, og det er foreslått alt fra tidlig middelalder til 1700-tallet. Det er fullt mulig at det vokste fram bit for bit blant dem som sang det. I så fall er det den muntlige tradisjonen som er dikteren.

### Hvorfor nettopp da

Norge fikk egen grunnlov i 1814, men manglet det meste av det andre land kalte nasjonal kultur: et eget skriftspråk, et stort epos, en lang litteraturhistorie. I Tyskland hadde brødrene Grimm samlet eventyr. Nå gikk norske studenter og prester til dalene med det samme for øye. Det kalles *det nasjonale gjennombruddet*, og vi kommer tilbake til det i kapittel 9.

De som samlet, var stort sett menn med embetseksamen. En av de aller første var likevel Olea Crøger (1801–1855), prestedatter, sanglærer og gårdbruker. Allerede i 1842 hadde hun en ferdig samling viser og leverte den til en forlegger i Christiania. Den ble ikke trykt. Året etter ble den annonsert som *«Norske Folkeviser, samlede af en norsk Dame»*, «gjennemseet» av en prest. Heller ikke det ble noe av. Til slutt gikk samlingen inn i Landstads *Norske Folkeviser* fra 1853. Crøger er nevnt i forordet. Det er regnet ut at hun står bak mellom en tredel og knapt halvparten av boka.`,
      { tenk: `Annonsen fra 1843 sier «en norsk Dame» uten navn. Finn to mulige grunner til det, og si hvor sikker du er på hver av dem.`, svar: `Mulig grunn 1: Det var uvanlig, og kunne bli sett på som upassende, at en ugift kvinne trådte fram som utgiver. Mulig grunn 2: Forleggeren eller presten mente at boka solgte bedre, eller virket mer solid, når en prest sto som garantist. Begge er rimelige slutninger, men annonsen forklarer det ikke, så «trolig» hører hjemme i svaret. En tredje mulighet er at hun ønsket det selv.` },
      { visste: `I 2024 vant folkrockgruppa Gåte Melodi Grand Prix med «Ulveham». Den første teksten bygde på en middelalderballade. Men i konkurransen er det ikke lov å bruke noe som finnes fra før, så teksten måtte skrives ny, og låta fikk navngitte opphavspersoner. En sjanger der alle lånte av alle, møtte en regel som krever at noen eier det.` },
      { eks: `Du skal bruke et sitat fra Draumkvedet i en fagartikkel. Hva må leseren få vite om kilden?`, los: [
        `**Hvilken oppskrift?** «Etter Maren Ramskeid, skrevet ned av Landstad i 1840-årene.»`,
        `**Hvilken utgave?** Oppgi boka eller nettstedet du har brukt. Mange av oppskriftene ligger på bokselskap.no.`,
        `**Hva er endret?** Skriv av ordlyden bokstav for bokstav. Står det *Gjeddarbroi*, retter du ikke til *Gjallarbrua* inne i sitatet. Forklar det utenfor.`,
        `**Hva kan du ikke vite?** «Kvedet regnes ofte til middelalderen, men alderen er omstridt.»`] },
      { feil: `«Draumkvedet er skrevet på 1200-tallet av en ukjent forfatter.»`, rett: `Det er ikke *skrevet* før på 1800-tallet, og vi vet ikke om det fantes noen enkelt forfatter. Bedre: «Draumkvedet er en legendevise som ble skrevet ned etter sangere i Telemark på 1800-tallet. Hvor gammel den er, er omstridt.»` }
    ], oppg: [
      { grad: 2, sp: `Finn i utdraget fra Draumkvedet:

a) to dyr som gjør brua farlig
b) en sammenligning (simile)
c) et ord som betyr «i dette livet», ordrett «i fødselsheimen»`, svar: `a) To av disse: bikkjene, ormene og stutene. b) Sjelene skjelver «som Aaspelauv for Vinde». c) *Foesheimen*.` },
      { grad: 3, sp: `Forklar forskjellen på *samler* og *forfatter*. Hvor vil du plassere Moltke Moe, og hvorfor?`, svar: `En samler skriver ned det andre har laget eller kan. En forfatter lager teksten selv. Moltke Moe diktet ikke versene, men han valgte ut, satte dem i rekkefølge og fikk dermed fram en helhet som ingen av sangerne hadde hatt. Han står et sted imellom, og *redaktør* er kanskje det beste ordet.` },
      { grad: 4, sp: `Sammenlign etterlivet i Draumkvedet med strofen «Fe dør» i Håvamål. Hva lønner seg å gjøre mens man lever, og hvorfor? Skriv 120–150 ord.`, svar: `I Håvamål er det ettermælet som overlever, altså det andre sier om deg. I Draumkvedet er det gjerningene dine mot de fattige som teller, og det er Gud og ikke naboene som gjør opp regnskapet. Begge tekstene sier at eiendommen ikke hjelper i seg selv: Fe dør, og skoene må gis bort for å ha verdi. Forskjellen henger sammen med troen. Håvamål har ingen dom etter døden i denne strofen, mens Draumkvedet er bygd rundt en. Likevel er rådet nesten det samme: Lev slik at det blir noe igjen etter deg som ikke er gods.` },
      { grad: 5, sp: `*«Moltke Moe ødela Draumkvedet ved å sette det sammen.»* Drøft påstanden på 200–250 ord med minst ett argument på hver side, og kom til en avveining.`, svar: `For: Teksten han laget, har aldri vært sunget av noen, og den skjulte lenge at sangerne hadde ulike utgaver. Lesebøkene ga inntrykk av ett fast verk fra middelalderen. Mot: Uten en sammenhengende tekst hadde få lest det, og kunstnere og komponister har skapt mye på grunnlag av den. Oppskriftene er dessuten bevart, så ingenting er ødelagt for den som vil lete. Avveining: «Ødela» er et for sterkt ord. Han laget en ny tekst og ga den en gammel tekst sitt navn. Problemet er navnet, og det kan rettes ved å fortelle hvordan den ble til.` }
    ] },
    { navn: "Fire stiler på Bybanen", ferd: ["s12-stilart"], km: "KM14215 KM14221", inn: [
      `Den raskeste måten å forstå en stil på er å prøve den. Da oppdager du hva den gjør lett å si, og hva den nekter deg. Her er den samme hendelsen fortalt fire ganger. Alle tekstene er skrevet for boka. En kveld i november går strømmen, og Bybanen blir stående i tunnelen under Løvstakken i Bergen.`,
      { les: "Første gang: som saga", av: "Skrevet for boka", tekst: `Torgeir het en mann. Han var sønn av Kåre fra Fyllingsdalen. Han var høy og talte lite.

Det var en kveld om høsten at Torgeir tok banen hjem. Det var mange folk der, og de fleste var tause. Midt i fjellet sluknet lyset, og vognen ble stående.

«Nå blir det sent til middag,» sa Torgeir.

En kvinne som het Ragnhild, spurte om han var redd.

«Jeg har stått lenger i kø,» sa han.

De sto der i førti minutter. Så kom lyset igjen. Det ble lagt merke til at Torgeir gikk av på feil stopp den kvelden, og at det var det samme som Ragnhild.` },
      { les: "Andre gang: som eventyr", av: "Skrevet for boka", tekst: `Det var en gang tre brødre som skulle med Bybanen så langt som skinnene gikk, og enda litt til. Den eldste satte seg fremst, for han var viktigst. Den nest eldste satte seg i midten. Den yngste, som de kalte Askeladden, fikk stå ved døra.

Da de kom midt inn i fjellet, ble det svart som i en støvel. «Det er noen som sitter på ledningen min,» sa en røst.

Den eldste ropte at han kjente direktøren. Det hjalp ikke. Den andre ropte at han skulle skrive i avisen. Det hjalp enda mindre.

«Kjære deg, bare sitt,» sa Askeladden, «men flytt deg litt til venstre.» Det gjorde trollet, og så gikk banen.` },
      { les: "Tredje gang: som folkevise", av: "Skrevet for boka", dikt: true, tekst: nn(`Liti Randi steig på bana i kveld
– og regnet det fell så stilt –
så bleik ho sat i det siste setet
– men ljoset vil ikkje lyse –

Dei køyrde seg inn i berget det blå
– og regnet det fell så stilt –
der stogga bana, der vart ho ståande
– men ljoset vil ikkje lyse –

«Å høyrer du, Randi, du ventar for lenge»
– og regnet det fell så stilt –
det var ikkje føraren som tala til henne
– men ljoset vil ikkje lyse –`) },
      { les: "Fjerde gang: som romantisk prosa", av: "Skrevet for boka", tekst: `Mørket kom ikke utenfra. Det steg opp i meg, som om det alltid hadde ventet der, og fjellet over oss var bare navnet på det. Hvor små vi var, vi som satt med våre poser og våre avtaler! Jeg la hånden mot ruten, og bak den, så kald og så nær, var steinen som hadde ligget her før det første mennesket ropte sitt første navn. Da var det som om berget åndet. Og jeg tenkte: Det er vi som er på besøk.` },
      `Hendelsen er den samme, men hver stil bestemmer hva hendelsen *er*. I sagaen er den en prøve på om en mann holder hodet kaldt. I eventyret er den en hindring som den yngste løser med vennlighet. I visa er den farlig, for noen kaller på Randi. I den romantiske teksten er det ingen andre til stede i det hele tatt.`,
      { tab: [["Stil", "Kjennetegn", "Prøv å unngå"], ["**Saga**", "tredjeperson, navn og ætt først, korte setninger, replikker, underdrivelser", "ord for følelser, forklaringer, utrop"], ["**Eventyr**", "faste formler, tretall, muntlig tone, rå humor uten kommentar", "stedsnavn og årstall, grubling"], ["**Folkevise**", "to- eller firelinjede strofer, omkved, gjentakelser, hopp i handlingen", "forklaring på hvorfor"], ["**Romantisk**", "jeg, natur som speil for følelser, lange setninger, bilder", "nøkternhet og tall"]] },
      `### Stilen sitter i det du lar være

De fleste som skal skrive sagastil, begynner med gamle ord. Det er det minst viktige. En saga blir ikke saga av at noen heter Torgrim og sier *eder*. Den blir det av at fortelleren tier om det alle skjønner. Prøv heller å stryke enn å legge til.

Ett ord fra feil tid kan velte hele teksten. *«Bolle var litt stresset»* er ikke sagastil, for *stresset* hører til i en verden med psykologi. Slike brudd kalles *anakronismer*. De kan brukes med vilje. Da heter det *parodi* når du vil gjøre narr av noe, og *pastisj* når du etterligner av kjærlighet eller for å lære.`,
      { eks: `Gjør om til sagastil: *«Han var egentlig ganske såret over at broren ikke hadde spurt ham, men han prøvde å late som ingenting.»*`, los: [
        `**Hva er følelsen, og hva er handlingen?** Følelsen er såret stolthet. Handlingen er at han later som ingenting.`,
        `**Stryk følelsesordet.** *Såret*, *egentlig* og *late som* må ut.`,
        `**Finn noe man kunne ha sett.** Hva gjør en som ikke vil vise noe? Han holder på med noe annet, og for lenge.`,
        `**La en replikk bære resten.** «Torstein hørte det mens han kvesset ljåen. ‘Da er det avgjort’, sa han. Han kvesset den til det ble mørkt.»`] },
      { regel: `1. Velg én hendelse på høyst fem minutter.
2. Skriv den først med dine egne ord.
3. Velg stil, og spør hva hendelsen *er* i den stilen.
4. Stryk alt stilen ikke tåler.
5. Les høyt. Et brudd høres før det synes.`, navn: "Slik skriver du i en gammel stil" },
      `Når du får en slik oppgave på skolen, hører det ofte en *kommentar* til: Du skal forklare valgene dine. Nevn to eller tre konkrete grep, vis dem med sitat fra din egen tekst, og si hva de gjør. «Jeg har brukt mange virkemidler» er ikke et grep.`
    ], oppg: [
      { grad: 2, sp: `Hvilken av de fire tekstene om Bybanen er denne setningen tatt fra, og hvordan ser du det uten å slå opp? «Den eldste ropte at han kjente direktøren. Det hjalp ikke.»`, svar: `Eventyret. Den eldste prøver først (framvektsloven), og forsøket mislykkes på én kort setning. Humoren er tørr og uten kommentar.` },
      { grad: 4, sp: `Skriv en femte versjon av hendelsen i Bybanen i en stil du kjenner fra vår egen tid: en trafikkmelding, en strøm av meldinger mellom venner, en krim eller en kåseritekst. Skriv 80–120 ord, og en kommentar på tre setninger.`, svar: `Vurder selv: Kan en leser kjenne igjen stilen etter to linjer? Er det noe stilen din *ikke* får sagt? En trafikkmelding kan for eksempel si varighet og årsak, men aldri at noen ble forelsket. Kommentaren bør peke på minst ett sitat fra teksten og si hva det gjør.` },
      { grad: 5, sp: `I den romantiske teksten står det: «Det er vi som er på besøk.» Kunne setningen stått i sagaen? Hva med Voluspå? Drøft hva svaret sier om forskjellen mellom de tre måtene å se naturen på.`, svar: `I sagaen er naturen stort sett noe man handler i: vær, avstand, en elv som må krysses. En slik betraktning ville bryte stilen, med mindre noen sa den som en replikk. I Voluspå er naturen eldre enn både guder og mennesker, og den kommer opp igjen etter dem. Tanken kan altså passe der, men volven ville sagt det som et syn og ikke som en følelse. I romantikken er det jeg-et som opplever, og naturen blir et speil for det mennesket kjenner på innsiden.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Olav rir hjem", ferd: [], km: "KM14215 KM14221", inn: [
      `Her er en vise du kanskje ikke har lest før. *Olav Liljekrans* er på vei for å be gjester til bryllupet sitt. Bergjit Torsdotter Lintveit sang den for Sophus Bugge i 1857. Hun er den samme som sang en av runevisene du så på tidligere i kapitlet. Les først hele utdraget uten å stoppe, selv om du ikke skjønner alt. Bruk så merknadene og les én gang til.`,
      { f: merk12(`Olav han rí mæ Otti
*– mæ vitari Haand –*
jósan Dagjen han totte.
*– så mó kjem Olav av Elskóg –* [1]

[…] Olav han rí seg framette mæ Aa,
så såg han Elvarkvinnunne store å små [2]

[…] Vi du trøa dæn Dansen mæ meg,
ei silkjestikka Skjurte eg gjeva ska deg. [3]

[…] Trøa Dansen mæ deg eg ikkje må,
i Morgo ska mítt Bryllaupe stå. [4]

Hokk vi du hell mæ kon Elvanne bú,
hell du vi’ sjúke flykje di Brúr? [5]

[…] Olav han spente sin Hest mæ Spori,
så rei ‘en igjenom dæn Elvelogji.

[…] Elvekvinna ho oto Dansen sprang,
ho slengde te Olav mæ røde Gullband. [6]

No ser eg Olav, no kjem han heim,
enten æ’ han drukkjen, hella vrei.`, ["*Otti*: grytidlig morgen. *Totte*: syntes. *Mó*: utslitt.", "*Elvarkvinnunne*: alvekvinnene.", "*Trøa*: trå, danse. *Silkjestikka Skjurte*: silkebrodert skjorte.", "Han skal gifte seg i morgen.", "*Hokk*: hva. Valget står mellom å bo hos alvene og å komme syk hjem til bruden.", "Slaget er dødelig. De som ser ham komme, tror han er full eller sint."], { tittel: "Olav Liljekrans (utdrag)", dikt: true }), t: "Etter Bergjit Torsdotter Lintveit, skrevet ned av Sophus Bugge i 1857." },
      `Slutten er ikke med i utdraget: Olav dør, og i mange varianter dør både bruden og moren av sorg.

Legg merke til det siste ordet i omkvedet. Bugge var ikke sikker på hva han hadde hørt. I margen til reinskriften spør han om ordet er *Elskov* (kjærlighet) eller *Elveskog* (alveskog). Ett ord avgjør om Olav kommer fra en elsker eller fra de underjordiske, og samleren lot spørsmålet stå. Det er god kildeskikk, og det gjør notatet hans mer verdt.

Prøv nå de fire spørsmålene du bør stille til enhver ballade:

- Hvordan er formen? Her er strofene på to linjer med rim, og omkvedet er delt i to.
- Hva hopper visa over? Vi får aldri vite hva Olav tenker, bare hva han gjør med hesten.
- Hvor er variantene uenige? Her er det selve omkvedet.
- Hva er folk redde for? Å komme bort fra det planlagte livet like før det begynner.`,
      { les: "Snarvei", av: "Skrevet for boka", tekst: `Jonas skulle levere drakten på renseriet før klokka fire. Bryllupet var lørdag. Han hadde femten uleste meldinger fra Ida og to fra broren hennes.

Han tok stien gjennom skogen, for det er raskest. Ved demningen satt en han hadde gått på videregående med. De hadde ikke snakket på seks år.

«Så det er deg,» sa hun.

«Jeg har egentlig ikke tid,» sa Jonas.

«Nei,» sa hun. «Det har du aldri.»

Hun flyttet sekken sin. Han ble stående. Vannet var helt svart og helt stille, og draktposen klistret seg til hånden hans.

Klokka var kvart på sju da han låste seg inn. Ida satt på kjøkkenet med bordkortene.

«Har du drukket?» sa hun.

«Nei,» sa Jonas. Det var det siste noen av dem sa på en stund.` },
      `### Et svar på oppgaven

Oppgaven var: *Sammenlign utdraget fra «Olav Liljekrans» med teksten «Snarvei». Hva har de to felles, og hvordan er det truende framstilt i hver av dem?* Her er begynnelsen på et svar, slik en elev kunne ha skrevet det.`,
      { les: "Fra et svar", av: "Mønstersvar laget for boka", tekst: `Både Olav og Jonas er på vei et sted med noe som har med bryllupet å gjøre, og begge kommer hjem forandret. Balladen «Olav Liljekrans» er skrevet ned i 1857 og bygger på troen på alver. «Snarvei» er en novelletekst fra vår egen tid uten noe overnaturlig i det hele tatt. Likevel følger den visa nesten skritt for skritt: en rytter eller vandrer alene, et møte ved vann, et tilbud, et nei som ikke er helt fast, og et spørsmål fra dem som venter hjemme.

Det truende i balladen er synlig og har et navn. Alvekvinnen tilbyr en silkeskjorte, truer med sykdom og slår. Olav svarer tydelig at han ikke vil: «Trøa Dansen mæ deg eg ikkje må». Han gjør altså ikke noe galt, og blir likevel rammet. I «Snarvei» er det ingen som truer. Kvinnen ved demningen flytter bare på en sekk, og resten overlates til leseren. Vi får vite at det har gått flere timer, men ikke hva som skjedde. Trusselen har dermed flyttet seg fra skogen og inn i Jonas.

Spørsmålet på slutten er nesten det samme i begge tekstene. I visa tror de at Olav er «drukkjen, hella vrei», og Ida spør om Jonas har drukket. De som står utenfor, ser at noe er galt, men gjetter feil. Slik viser begge tekstene hvor ensom en hemmelighet er.` }
    ], oppg: [
      { grad: 1, sp: `Hvilken type ballade er «Olav Liljekrans»? Begrunn med ett ord fra teksten.`, svar: `Naturmytisk ballade. *Elvarkvinnunne* (alvekvinnene) viser at den handler om møtet med overnaturlige vesener i naturen.` },
      { grad: 2, sp: `Hvem snakker i hver av de fire replikkstrofene i utdraget? Hvilken episk lov gjør at du kan finne det ut uten at det står «sa hun»?`, svar: `Alvekvinnen (tilbudet om skjorta), Olav (han må ikke danse), alvekvinnen (valget), og til slutt en hjemme som ser ham komme. Loven om to på scenen gjør at vi hele tiden vet at det er de to som veksler.` },
      { grad: 3, sp: `Les mønstersvaret én gang til. Finn a) setningen som sier hva hele svaret kommer til å handle om, b) et sitat med forklaring, og c) ett sted der eleven sammenligner i samme setning.`, svar: `a) «Både Olav og Jonas er på vei et sted … og begge kommer hjem forandret.» b) «Trøa Dansen mæ deg eg ikkje må», med forklaringen at han ikke gjør noe galt og likevel rammes. Også «drukkjen, hella vrei» er godt. c) For eksempel: «I visa tror de at Olav er ‘drukkjen, hella vrei’, og Ida spør om Jonas har drukket.»` },
      { grad: 4, sp: `Mønstersvaret mangler noe viktig om kilden. Hva bør legges til om hvordan «Olav Liljekrans» er overlevert? Skriv to setninger som passer inn i første avsnitt.`, svar: `Eksempel: «Utdraget følger oppskriften Sophus Bugge gjorde etter Bergjit Torsdotter Lintveit i Telemark. Visa finnes i mange varianter i hele Norden, så ordlyden i nettopp denne oppskriften er bare én av flere mulige.»` },
      { grad: 5, sp: `Skriv en kort novelletekst (200–300 ord) som bygger på en ballade slik «Snarvei» gjør. Behold tre ting fra visa, og bytt ut resten. Skriv deretter 100 ord om hva du beholdt, og hvorfor.`, svar: `Et godt svar beholder strukturen (oppdraget, møtet, tilbudet, hjemkomsten) framfor de ytre tingene som hest og gullbånd. Kommentaren bør nevne minst ett sted der noe usagt gjør nytte, og si hvilken episk lov du har brukt eller brutt.` }
    ] }
  ],
  sam: ["Folkediktning er overlevert muntlig uten kjent forfatter. Derfor finnes det mange varianter og ingen original.", "Sagnet vil bli trodd, eventyret vil det ikke, og folkevisa er en sang med strofer, rim og ofte omkved.", "De episke lovene er mønstre som gjør en fortelling lett å huske: tretall, kontrast, to på scenen, framvekt og bakvekt.", "Det du leser, er skrevet ned av en samler og ofte ordnet av en utgiver. Oppgi begge når du siterer.", "En stil er mer enn gamle ord. Den bestemmer hva som kan sies, og hva som må utelates."],
  samf: kjede12("Slik arbeider du med en folkevise", [["Form", "Omkved, rim,|gjentakelser", GRO12], ["Handling", "Hva skjer, og|hva hoppes over?", BLA12], ["Variant", "Hvem sang?|Hvem skrev?", OKER12], ["Mening", "Hva er folk|redde for?", ROD12]])
}]]);
}
