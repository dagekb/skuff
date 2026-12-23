/* KRLE 6, kapittel 5: de fem nasjonale minoritetene, holocaust i Norge og menneskerettighetene. Ordene på porten gjengis aldri.
   Fortellingene til Ruth og Jonny er diktet opp, men bygger på det mange familier har opplevd. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { notat, S, FA, HAND, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, muren, hage, kortrad, sti, gren, sky, blad, kaal, lok, tomat, tagetes, tavle } = BOKER["krle-6"].v();
const blom = (x, y, k, f) => G(x, y, k, L("M0 0V-40M0 -14Q-12 -18 -16 -28M0 -20Q12 -24 16 -34", "#4f7f3f", 4) + [0, 72, 144, 216, 288].map(v => `<g transform="translate(0 -50) rotate(${v})">` + E(0, -9, 7, 10, f) + "</g>").join("") + C(0, -50, 6, "#f2cf3e"));
// Porten: ferdig malt
const port = () => scene(1000, 380, toning(1000, 230, "#cfe4ec", "#f1efd9") + sky(130, 54, 1) + sky(880, 60, 1) + muren(0, 130, 250, 150, 4) + muren(760, 130, 240, 150, 6) + R(0, 278, 1000, 102, "#dcc9a2") + R(236, 60, 30, 230, "#7d5434", 4) + R(744, 60, 30, 230, "#7d5434", 4) + [...Array(12)].map((_, i) => R(268 + i * 39.6, 84 + Math.abs(i - 5.5) * 5, 37, 200 - Math.abs(i - 5.5) * 5, i % 2 ? "#f4efe0" : "#ebe4cf", 3)).join("") + L("M268 130H744M268 252H744", "#c9bd9b", 9)
  + blom(300, 246, 1.5, "#8a6cc0") + G(362, 218, 1.4, tomat(0, 0, 1)) + G(420, 206, 1.35, lok(0, 0, 1)) + G(482, 226, 1.5, tagetes(0, 0, 1)) + blom(664, 246, 1.45, "#c95a78") + G(716, 206, 1.4, kaal(0, 0, 1)) + `<g transform="rotate(-2 574 190)">` + R(516, 146, 118, 84, FA.papir, 4, 2.4) + TL(575, 172, ["Her sto det", "noe stygt.", "Nå står det", "bønner."], { s: 15.5, h: HAND, v: 700, lh: 17 }) + "</g>"
  + G(178, 368, 1.18, kropp("ruth", { v: [14, 8], h: [70, 110], bukse: "#5c5468" })) + G(842, 368, 1.2, kropp("jonny", { v: [70, 116], h: [14, 8] })) + G(930, 368, 1.16, kropp("halima", { v: [16, 60], h: [14, 8], skjort: "#2f3b52" })) + G(70, 372, 1.16, kropp("kaare", { v: [14, 8], h: [16, 60] })) + [[232, 236, -40], [774, 232, 220]].map(([x, y, v]) => G(x, y, 1, R(0, -3, 30, 6, "#a9764a", 2) + R(29, -5, 10, 10, "#8b9497") + P("M39 -6Q52 -8 56 0Q52 8 39 6Z", "#8a6cc0"), v)).join("") + G(330, 372, 1, P("M-16 -26H16L13 0H-13Z", "#e9e4d4") + E(0, -26, 16, 4, "#5f9a57")) + G(690, 374, 1, P("M-16 -26H16L13 0H-13Z", "#e9e4d4") + E(0, -26, 16, 4, "#c95a78")), { alt: "Porten til Nonnehagen er malt hvit med blomster, tomater, løk og kål. Ruth, Jonny, Halima og Kåre står ved siden av med pensler." });
const snublestein = () => { const r = slump(8); return scene(560, 300, R(0, 0, 560, 300, "#7f7b74") + [...Array(7)].map((_, j) => [...Array(7)].map((_, i) => R(i * 88 - (j % 2 ? 44 : 0) + 3, j * 46 + 3, 82, 40, mork("#a39e94", .86 + r() * .26), 6)).join("")).join("") + R(186, 56, 188, 188, "#5f5a52", 8) + R(192, 62, 176, 176, "#d9b152", 6) + P("M192 62L250 62L192 150Z", "#f0d387", 0, S, 'opacity=".55"') + TX(280, 96, "HER BODDE", { s: 18, v: 700, f: "#5a4413" }) + L("M218 118H342M228 134H332", "#8a6c22", 6) + TL(280, 166, ["DEPORTERT 1942", "AUSCHWITZ", "DREPT 1.12.1942"], { s: 16, v: 700, f: "#5a4413", lh: 24 }), { maks: 380, alt: "En messingplate mellom brosteiner. På platen står det: Her bodde, et navn, deportert 1942, Auschwitz, drept 1.12.1942." }); };

const kap = { navn: "Ord på porten", f: hage({ tid: "mai", vis: [3, 12] }), inn: [
  `Morgenen etter 17. mai var det Kåre som kom først. Han ble stående foran porten med nøklene i hånda.

Noen hadde vært der om natta med svart spraymaling. Det sto noe om jøder, og det sto noe om tatere.

Eskil skrev ikke av ordene i hageboka. Han skrev bare: *Mandag 18. mai. Porten er ødelagt.* Så strøk han over «porten» og visste ikke hva han skulle skrive i stedet.

Klokka fire var alle der. Ingen sa stort. Ruth fra parsell 3 satt på krakken sin med stokken over knærne og så på ordene.

«Jaja», sa hun. «Det der er i hvert fall stavet feil.»

Så ba hun Eskil hente et stort ark og en tusj. «Hvis vi skal snakke om dette», sa hun, «så må folk vite hva de snakker om.»`
], laer: ["hvem de fem nasjonale minoritetene er", "hva som skjedde med jødene i Norge under andre verdenskrig", "hvordan staten behandlet romanifolket og rom", "hva religionsfrihet og ytringsfrihet er, og hvor grensa går"], del: [
  { navn: "Fem folk", ferd: ["kr6-minoriteter"], km: "KM14599 KM14608", antall: [1, 1, 2, 2, 1], inn: [
    `En **nasjonal minoritet** er en liten folkegruppe som har bodd i landet i minst hundre år og har sin egen kultur, og ofte et eget språk eller en egen religion. Norge har fem: jøder, kvener/norskfinner, skogfinner, romanifolket/tatere og rom. Samene er ikke på lista, fordi de er et urfolk.`,
    { f: F.kart("norge", { punkt: [["Børselv", 70.31, 25.55, "bla", "v"], ["Trondheim", 63.43, 10.4, "rod", "v"], ["Finnskogen", 60.6, 12.4, "gronn", "h"], ["Oslo", 59.91, 10.75, "rod", "v"]], d: -1, maks: 330 }), t: "Blått: et sted der mange snakker kvensk. Grønt: Finnskogen. Rødt: byene som har synagoge." },
    `**Kvener og norskfinner** kom fra områder som nå er Finland og Nord-Sverige, og de slo seg ned i Troms og Finnmark. De snakket kvensk eller finsk, og mange ble læstadianere. Også de fikk oppleve fornorskingen.

**Skogfinner** kom til de store skogene på Østlandet på 1600-tallet. De felte granskog, brente den og sådde rug i aska mens den fortsatt var varm. Det heter svedjebruk. Slik fikk de mat på steder der ingen andre klarte å dyrke noe. De laget sekker og sko av never. Mange mente at skogfinnene kunne trolldom, og naboene var både redde for dem og gikk til dem for å få hjelp.

Oddvar fra parsell 13 leste over skulderen til Eskil. «De burde skrive mer om rugen», sa han. Så gikk han.

### Jødene
Grunnloven stengte jøder ute i 1814. Dikteren **Henrik Wergeland** kjempet for å få forbudet bort, men han døde før det skjedde. I 1851 fikk jøder komme inn i landet. De bygde synagoger i Oslo og Trondheim, og de var skreddere, leger, musikere og naboer.

I april 1940 okkuperte Tyskland Norge. Nazistene hatet jøder. Hat og fordommer mot jøder heter **antisemittisme**. Høsten 1942 ble jødene i Norge arrestert, og det var for det meste norske politifolk som gjorde det. Over 770 mennesker ble sendt ut av landet, de fleste til dødsleiren Auschwitz. Færre enn 40 av dem overlevde.

Nazistene drepte seks millioner jøder i Europa. Det heter **holocaust**. Rundt to tredeler av jødene i Norge klarte å flykte, de fleste til Sverige.`,
    { f: snublestein(), t: "En **snublestein** ligger i gata foran huset der noen bodde. På hver stein står navnet på ett menneske." },
    { les: "Under en presenning", av: "Ruth, 78 år", tekst: `Faren min var nitten år i 1942. En nabo kom på kjøkkendøra om kvelden og sa at han hadde en lastebil og plass til tre.

Faren min ble med. Foreldrene hans ville vente til dagen etter. Moren hans skulle bare vaske klærne ferdig.

Han lå under en presenning sammen med to andre og en haug med poteter. Om natta gikk de over grensen. Han hørte aldri fra foreldrene sine igjen.

Etter krigen kom han hjem og giftet seg, og jeg ble født i 1948. Han snakket ikke så mye om det. Men hver høst satte han en sekk poteter foran døra til naboen. Det gjorde han til naboen døde, og etter det gjorde jeg det for datteren hans.` },
    `### Romanifolket og rom
**Romanifolket**, som også kalles **tatere**, har vært i Norge siden 1500-tallet. De reiste med hest, båt og vogn og levde av handel, musikk og håndverk. I 1897 ble det startet en kristen organisasjon som senere fikk navnet **Norsk misjon blant hjemløse**. Staten ga den penger og ansvar for å få dem til å slutte å reise. Rundt 1500 barn ble tatt fra foreldrene sine og sendt til barnehjem og fosterhjem.

«Mamma var fire år da de kom», sa Jonny fra parsell 12. «Hun fikk se moren sin igjen da hun var nitten.» I 1998 ba regjeringen om unnskyldning. Det gjorde også Kirkemøtet i Den norske kirke, først i 1998 og så i 2000.

**Rom** kom til Norge på 1800-tallet. I 1934 ble en gruppe norske rom nektet å komme hjem fra utlandet, enda flere av dem var født her. Da krigen kom, var de fanget i Europa. Over 60 norske rom ble drept av nazistene, og mange av dem var barn. Statsministeren ba om unnskyldning i 2015.`,
    { regel: "Fordommer kan vokse. Først er det bare ord. Så blir noen stengt ute. Og når nok mennesker har vent seg til det, kan det bli lett å gjøre det som er mye verre. Derfor er det viktig å si fra tidlig.", navn: "Hvorfor vi husker" },
    { tenk: "Naboen til faren til Ruth kunne blitt straffet hardt for å hjelpe. Hvorfor gjorde han det likevel, tror du?", svar: "Eksempel: Han kjente dem og ville ikke at de skulle bli drept. Kanskje tenkte han at det var verre å la være. Du kan ha et annet svar." },
    { visste: "Romani og romanes er to ulike språk. Noen vanlige norske ord kommer fra romani. *Kjei* er ett av dem. Det kommer fra et ord som betyr jente." }
  ], oppg: [
    { grad: 1, sp: "Hvilken minoritet passer?\na) De sådde rug i varm aske.\nb) De slo seg ned i Troms og Finnmark og snakket kvensk.\nc) De ble stengt ute av Grunnloven i 1814.", svar: "a) skogfinnene b) kvenene/norskfinnene c) jødene" },
    { grad: 2, sp: "Hvorfor er ikke samene en nasjonal minoritet?", linjer: 2, svar: "Fordi de er et urfolk. De bodde i området før landegrensene ble trukket." },
    { grad: 3, sp: "Hvem hadde ansvaret for at barna til romanifolket ble tatt fra foreldrene?", linjer: 2, svar: "Norsk misjon blant hjemløse, som var en kristen organisasjon, og staten, som ga den penger og ansvaret." },
    { grad: 5, sp: "Hvorfor satte faren til Ruth poteter foran døra til naboen i så mange år? Skriv hva du tror han ville si med det.", linjer: 4, svar: "Eksempel: Han kunne aldri gi tilbake noe som var like stort som livet. Potetene minnet dem begge om natta i lastebilen. Det var en måte å si takk på uten å måtte snakke om det. Du kan også mene at han ville vise at han aldri glemte, eller at han var redd for at ingen andre husket." }
  ] },
  { navn: "Retten til å tro og å la være", ferd: [], km: "KM14608 KM14604", inn: [
    `Etter krigen ble land over hele verden enige om at noe slikt aldri måtte skje igjen. I 1948 vedtok FN **Verdenserklæringen om menneskerettighetene**. En **menneskerettighet** er noe alle har rett til bare fordi de er mennesker. Du trenger ikke å gjøre deg fortjent til den.`,
    { f: F.bilde("menneskerett", { navn: true, anim: false }), t: "Den første artikkelen sier at alle er født frie og like mye verdt." },
    { tab: [["Rettighet", "Det betyr", "Det betyr ikke"], ["Religionsfrihet (artikkel 18)", "Du kan tro, bytte tro eller ikke tro.", "at du kan tvinge andre til å tro det samme"], ["Ytringsfrihet (artikkel 19)", "Du kan si hva du mener, også om religion.", "at ingen har lov til å være uenig med deg"], ["Vern mot diskriminering (artikkel 2)", "Ingen skal få dårligere behandling på grunn av tro, hudfarge, språk eller kjønn.", "at alle må ha de samme meningene"]], t: "Tre rettigheter fra Verdenserklæringen." },
    `### Når to rettigheter møtes
Å si «Jeg tror ikke på noen gud» er lov. Å si «Jeg synes den regelen i religionen din er dum» er også lov, selv om det kan såre. Religioner og livssyn må tåle kritikk.

Men **ytringsfriheten** har en grense. Å true mennesker eller oppfordre til hat mot dem på grunn av tro, hudfarge, funksjonsnedsettelse eller hvem de er glad i, kan være en **hatytring**. Det er forbudt og kan gi straff.`,
    { eks: "Er det kritikk, eller er det hat? Prøv tre spørsmål på setningen «Folk som tror på det der, burde ikke få bo her.»", los: ["**Handler det om en tanke eller om mennesker?** Her handler det om mennesker.", "**Gjelder det alle i en gruppe?** Ja. Den som sier det, vet ingenting om hver enkelt.", "**Tar det fra noen rettighetene deres?** Ja, retten til å bo i landet.", "Da er setningen ikke kritikk av en religion. Den er et angrep på mennesker."] },
    { f: sti([["1", ["fordom:", "en mening uten", "å ha sjekket"]], ["2", ["stygge ord:", "vitser og", "kommentarer"]], ["3", ["diskriminering:", "noen blir", "stengt ute"]], ["4", ["vold:", "noen blir", "skadet"]]], { w: 205, h: 196 }), t: "En vei ingen bør gå. **Hvor på veien ville du sagt stopp, og hva ville du sagt?**" },
    `### Hva gjør vi med porten?
Kåre ville male over med en gang. Halima mente at de måtte ta bilder og melde fra til politiet først. Jonny ville finne ut hvem som hadde gjort det. Luwam fra parsell 10, som er elleve år, sa at hun ikke ville gå gjennom porten i det hele tatt.

Alle så på Ruth.

«Anmeld det», sa hun. «Så maler vi. Og så vil jeg at det skal stå noe der om hva som har vært. Hvis alt er borte, er det ingen som husker det.»

«Hva skal det stå?» spurte Kåre.

«Det får du finne på. Du liker jo skilt.»`,
    { f: port(), t: "Lørdag 23. mai. Skiltet er det Kåre som har skrevet." },
    { snakk: "a) Skulle de malt over ordene, eller skulle de latt dem stå en stund, så flere fikk se dem?\n\nb) Luwam ville ikke gå gjennom porten. Hva kunne de andre gjøre for henne?\n\nc) Politiet fant aldri ut hvem det var. Hva ville du sagt til den som gjorde det?", navn: "Etterpå" },
    { feil: "«Det var jo bare en spøk.»", rett: "Den som sier noe, bestemmer ikke alene hva det betyr. Hvis ordene minner noen om at familien deres er blitt drept, er det ingen spøk for dem. Du kan ta feil uten å mene noe vondt. Da kan du si unnskyld." }
  ], oppg: [
    { grad: 1, sp: "Hva heter det?\na) En mening om noen uten å ha sjekket.\nb) Å gi noen dårligere behandling på grunn av hvem de er.\nc) Rettigheter alle har fordi de er mennesker.", svar: "a) fordom b) diskriminering c) menneskerettigheter" },
    { grad: 2, sp: "Hvilke av disse bryter med religionsfriheten?\na) En familie nekter en voksen sønn å bytte religion og truer ham.\nb) En lærer forteller om fem ulike religioner.\nc) Et land straffer folk som ikke tror på Gud.\nd) En venn sier at hun er uenig med deg om bønn.", svar: "a og c" },
    { grad: 3, sp: "Skriv en setning som er kritikk av en religiøs regel, men som ikke er hat mot noen.", linjer: 2, svar: "Eksempel: «Jeg synes det er urettferdig at bare menn kan være prester i den kirken.»" },
    { grad: 4, sp: "«Hvis alt er borte, er det ingen som husker det», sa Ruth. Bruk setningen til å forklare hvorfor det legges ned snublesteiner.", linjer: 3, svar: "Eksempel: Menneskene som ble drept, har ofte ingen grav. Steinene gjør at de som går forbi, får vite at det bodde noen akkurat der, og hva som skjedde med dem. Slik blir de husket én og én." },
    { grad: 5, sp: "I gruppechatten i klassen din skriver noen en stygg vits om en religion. Fem har alt satt en latter under. Hva gjør du? Skriv hva du ville gjort, hvorfor, og hva som kan være vanskelig.", linjer: 6, svar: "Eksempel: Jeg ville skrevet «Den var ikke grei», for hvis ingen sier noe, tror alle at det er greit. Jeg ville også sendt en melding til en som kan ha blitt såret. Det vanskelige er at noen kan bli sure på meg. Er det grovt, ville jeg vist det til en voksen. Et annet godt svar: Jeg ville snakket med den som skrev det, på tomannshånd. Da slipper hun å forsvare seg foran alle. Det vanskelige er at de andre ikke ser at noen sa fra." }
  ] }
], sam: [
  "Norge har fem nasjonale minoriteter: jøder, kvener/norskfinner, skogfinner, romanifolket/tatere og rom.",
  "I 1942 ble over 770 jøder sendt fra Norge til nazistenes leirer. Færre enn 40 av dem overlevde.",
  "Barn fra romanifolket ble tatt fra foreldrene. Norske rom ble stengt ute av landet, og over 60 ble drept.",
  "FN vedtok Verdenserklæringen om menneskerettighetene i 1948.",
  "Religionsfrihet er retten til å tro, bytte tro og la være å tro.",
  "Hatytring er å true mennesker eller oppfordre til hat mot dem på grunn av hvem de er. Det er forbudt.",
  "Religioner må tåle kritikk. Mennesker skal ikke måtte tåle hat."
], samf: notat("Hageboka, mai", ["18. mai. Porten er ødelagt.", "23. mai. Porten er malt. 14 pensler, 3 med hår igjen.", "Ruth sier at den er finere enn før.", "Oddvar sier: «De burde skrive mer om rugen.»", "Hvorfor sa han det?"]) };
return [kap]; }];
}
