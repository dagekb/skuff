/* Mat og helse 10, kapittel 6: Mat og kultur. Rammen og hjelperne står i mathelse-10.js. Naboene er oppdiktet. Samiske ord står slik de står i øvingsdelen. */
{
const { S, PET, TEGL, OKER, SALV, GRA, PAPIR, LYS, SAND, TRE, BLEKK, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kr, kl, KRAV, GRYTE, REGN, INNT, BRUKT, gata, kort200, tidsplan, liggende, profil, flyt, linje, ruter, sjekk, kort } = BOKER["mathelse-10"].v;
/* Kort som står ved fatene på bordet: [rett, innhold, allergener, linje] */
const fatkort = (l, alt) => fig(640, Math.ceil(l.length / 2) * 186, l.map(([n, i, a, s], k) => G((k % 2) * 324, Math.floor(k / 2) * 186, 1, R(3, 5, 306, 168, "#d9d2c0", 5, 0) + R(0, 0, 306, 168, "#fffcf3", 5, 2, "#8f866f") + R(0, 0, 306, 38, [PET, TEGL, "#5f7a4d", "#8a6a2f"][k % 4], 5, 0) + TX(14, 26, n, { s: 20, a: "start", f: "#fff", v: 700 }) + TX(14, 62, i, { s: 17, a: "start", v: 500, f: "#26303a" }) + TX(14, 112, a, { s: 17, a: "start", v: 700, f: "#8c2f1c" }) + TX(14, 150, s, { s: 17, a: "start", v: 400, f: BLEKK, serif: true, k: 'font-style="italic"' }))).join(""), alt || l.map(x => x.join(". ").replace(/\n/g, " ")).join(" / "));
const verden = () => F.kart("verden", { punkt: [["potet", -13, -72], ["mais, chili, tomat", 19, -99], ["linser, erter, hvete", 34, 42, "rod", "v"], ["løk", 38, 68, "rod", "h"], ["soya, ris", 32, 112, "rod", "h"], ["bønner", 5, -76, "rod", "h"]], alt: "Verdenskart med omtrentlige opprinnelsessteder: potet i Andesfjellene, mais, chili og tomat i Mexico, bønner i Mellom- og Sør-Amerika, linser, erter og hvete i Midtøsten, løk i Sentral-Asia, soya og ris i Kina" });
const trekant = () => F.kart("verden", { linje: [{ p: [[50, -3], [8, -2]], farge: "bla", pil: true }, { p: [[6, -2], [15, -61]], farge: "rod", pil: true }, { p: [[20, -62], [49, -6]], farge: "gronn", pil: true }], utsnitt: [-10, -95, 62, 25], tekst: [["varer", 28, -22, "bla"], ["mennesker som slaver", 4, -34, "rod"], ["sukker", 42, -48, "gronn"]], alt: "Kart over Atlanterhavet med tre piler: varer fra Europa til Afrika, mennesker som slaver fra Afrika til Amerika, og sukker fra Amerika til Europa" });
BOKER["mathelse-10"].mer = [...(BOKER["mathelse-10"].mer || []), () => [

{ navn: "Mat og kultur",
  laer: ["lage mat fra norsk og samisk kultur, og vite hvorfor den ble slik", "sammenligne råvarer og metoder fra ulike kjøkken", "følge råvarer over havet, også de mørke delene av historien", "forklare hvordan mat viser hvem vi er, og hvordan et bord kan åpne eller stenge", "planlegge og holde et måltid som forteller noe"],
  inn: [
    `Gryta er ferdig. Versjon 5 har norske, gule erter, godt brunet løk og eddik på slutten. Alle de 58 som har krysset av for noe, kan spise den. Vilde burde være fornøyd.

«Den er riktig», sier hun. «Men hvem går ut døra en lørdag for noe som er *riktig*?»

På veggen henger det tredje spørsmålet fra januar: Hvorfor skal de komme?

Det er fru Lorentzen som svarer. Hun er på skolen for å lære klassen å koke rabarbra uten at den blir til grøt, og hun ser på lista. «Dere har spurt hva de *ikke* kan spise», sier hun. «Har dere spurt hva de kan *lage*?»

Neste dag går Eskil runden med aviser og en ny lapp: *Har du en rett du gjerne vil ta med til bordet? Kom på skolekjøkkenet og vis oss den.* Innen fredag har 37 dører svart ja.

Det kommer ingen kort fra nummer 200. Det har ikke gjort det siden 22. april.`,
    { tab: [["Hvem", "Hvor", "Rett"], ["Kåre", "nr. 3", "bacalao"], ["Lúcia", "nr. 4", "feijão"], ["Wójcik", "nr. 7", "grochówka"], ["Selam", "nr. 10", "misir wot"], ["Inger Anna", "nr. 16", "gáhkku"]], t: "De fem første som kom på kjøkkenet, 12. og 19. mai. Alle sa ja til at navn og oppskrift kunne brukes." },
    `Planen er enkel nå. **Én felles gryte som alle kan spise, og rundt den det naboene har med, med et kort ved hvert fat.** Ingen må velge bort noe, og alle har noe å spørre om.`
  ],
  del: [

/* ---------- 6A ---------- */
{ navn: "Norsk og samisk mat", ferd: ["mh10-norsk"], km: "KM13641", antall: [1, 1, 2, 1, 1],
  inn: [
    `Kåre kommer fra Kristiansund og har med et brett som ser ut som en sammenlagt avis. Det er en klippfisk. Den er stiv, hvit av salt og kan ligge i måneder.

«Denne har betalt for halve byen», sier han og banker den i bordet.

### Vinteren bestemte
Mye av den gamle maten i Norge handler om ett problem: Alt vokste på noen få måneder, og det skulle vare til neste sommer. Løsningen var å ta bort vannet, for bakterier trenger vann. Det kan gjøres på flere måter.`,
    { rad: [{ f: F.bilde("torkfisk", { navn: true, maks: 300 }), t: "Tørrfisk: bare tørket, uten salt, i kald vårvind. Handelsvare siden vikingtida." }, { f: F.bilde("klippfisk", { navn: true, maks: 300 }), t: "Klippfisk: saltet først, så tørket. Laget i Kristiansund fra 1691." }], t: "Samme torsk, to metoder." },
    { tab: [["Metode", "Hva den gjør", "Eksempel"], ["tørking", "tar bort vannet", "tørrfisk, flatbrød, tørket kjøtt"], ["salting", "binder vannet", "klippfisk, spekemat"], ["røyking", "tørker og dekker overflaten", "røykt laks, røykt kjøtt"], ["syrning", "gjør det surt", "rømme, rakfisk"], ["koking med sukker", "binder vannet", "syltetøy"]], t: "Fem svar på samme spørsmål: Hvordan skal maten vare?" },
    `Klippfisken ble sendt til Spania, Portugal og Brasil. Skipene kom hjem med olivenolje, og etter hvert med tomat på boks og en oppskrift. Slik ble **bacalao** hverdagsmat på Nordvestlandet: norsk fisk, amerikanske planter, spansk navn. Kåre kaller den norsk. Det har han rett til.`,
    kort({ tittel: "Kåres bacalao", porsjoner: 4, tid: "1 t 15 min + utvanning i 24–48 timer", bilde: F.mat("klippfisk", { b: 170 }), ting: [[600, "g", "utvannet klippfisk"], [800, "g", "poteter"], [3, "stk.", "løk"], [1, "stk.", "rød paprika"], [3, "fedd", "hvitløk"], [2, "bokser", "hakkede tomater (à 400 g)"], [1, "dl", "olivenolje"], [1, "dl", "vann"], [1, "stk.", "laurbærblad"], [0.5, "ts", "chilipulver"], [1, "dl", "oliven"]], utstyr: ["stor bolle til utvanning", "vid gryte med lokk", "kokkekniv"], steg: ["Utvann fisken i rikelig kaldt vann i kjøleskapet i 24–48 timer. Bytt vann tre ganger. Smak på en flis: Den skal være så vidt salt.", "Skjær poteter og løk i skiver på en halv centimeter, og paprikaen i strimler. Del fisken i store biter, og ta ut bein.", "Legg lagvis i gryta: potet, løk, paprika, hvitløk, fisk, tomat. Slutt med tomat.", "Hell over olje og vann, og legg i laurbær og chili. Ikke salt.", "Kok opp forsiktig, og la gryta småkoke under lokk i 45–50 minutter. Rist i gryta. Rører du, går fisken i stykker.", "Ha i oliven de siste fem minuttene. Smak, og salt bare hvis det trengs."], tips: "Klippfisk veier omtrent halvannen gang så mye etter utvanning. 400 g tørr fisk blir altså til omtrent 600 g." }),
    sjekk("Bacalaoen", "potetene er møre, og fisken deler seg i store flak.", "utvannet, frossen klippfisk sparer to dager. Uten fisk: hvite bønner og litt ekstra oliven, men kall den noe annet på kortet.", "*For salt:* fisken var for kort i vann. Server med kokte poteter uten salt. *Tynn saus:* ta av lokket de siste ti minuttene."),
    `### Mat i Sápmi
Inger Anna er født i Finnmark og har bodd i Storgata i elleve år. Hun har med mel, sirup og en jernpanne som har vært til flere bryllup enn Birgitte.

**Samisk mat** lages i hele Sápmi, over fire land, og den er ulik fra sted til sted. Mange sjøsamer bruker mye fisk. Reindriftssamer lager mye mat av rein. En tanke går igjen: **Bruk hele dyret.** Kjøttet tørkes og røykes, margen spises, og skinn og horn blir til duodji, samisk håndverk.`,
    { f: F.bilde("arran", { navn: true, maks: 600 }), t: "Ildstedet, árran på nordsamisk, er midten i lávvuen." },
    `Å by på kaffe betyr at man har tid til deg. Noen har **gáffevuostá**, en mild ost som ikke smelter, i koppen. **Bidos** er festmat i mange hjem, ofte 6. februar, på samefolkets dag: reinkjøtt som trekker lenge i sin egen kraft. Potet og gulrot kom i gryta senere. En tradisjon som lever, tar opp nye ting.`,
    `### Flere tradisjoner, og en vond historie
Mange kvener lager kaffeost, **kaffijuusto** på kvensk. Skogfinnene har **motti**, en grov melrett av havre. Romanifolket, taterne, har mat fra et liv på reise. De som har kommet i vår tid, har gitt oss kebab, karri og taco.

I fornorskingstiden, fra midten av 1800-tallet til langt ut på 1900-tallet, ble samer og kvener presset til å skjule språk og skikker, også ved matbordet. Noen lærte å kalle retten noe annet når det kom gjester. Derfor betyr det noe å bruke de riktige navnene, og å spørre den som eier tradisjonen, før du forteller andre om den.`,
    `### Brød uten ovn
«Skal jeg lære dere noe», sier Inger Anna, «så er det det dere kan øve på hjemme.» Hun lærer dem **gáhkku**. Brødet heter gáhkko på lulesamisk og gahkkoe på sørsamisk.`,
    { f: F.bilde("gahkkusteg", { tall: false, navn: true, maks: 640 }), t: "Fra deig til brød. På høykant blir kantene ferdig stekt." },
    kort({ tittel: "Gáhkku", porsjoner: 15, enhet: "stykker", tid: "1 t 30 min", bilde: F.rett("gahkku", { b: 170 }), ting: [[5, "dl", "melk"], [50, "g", "smør"], [25, "g", "fersk gjær"], [1, "ss", "sirup"], [0.5, "ts", "salt"], [325, "g", "hvetemel"], [325, "g", "sammalt hvetemel, fint"]], utstyr: ["stor bolle", "kjevle", "takke eller tørr stekepanne", "rent håndkle"], steg: ["Smelt smøret, hell i melken, og varm til 37 °C. Rør ut gjæren.", "Rør inn sirup, salt og mel, og elt i 8 minutter. Deigen skal være myk.", "La den heve under håndkle i 45 minutter.", "Del deigen i 15 biter. Klapp eller kjevle dem til runde brød, omtrent 1 cm tykke. Prikk dem med en gaffel.", "Stek i tørr panne på middels varme i 2–3 minutter på hver side, til de har brune flekker.", "Still brødene på høykant i kanten av panna i et halvt minutt, så sidene også blir stekt. Pakk dem i håndkleet mens de er varme."], tips: "Spis dem med smør, brunost eller suppe. Ved bålet er de enda bedre, og litt mørkere enn planlagt." }),
    sjekk("Gáhkku", "den høres hul ut når du banker på den, og kantene er tørre.", "havredrikk og rapsolje i stedet for melk og smør. Rugmel for noe av det sammalte.", "*Rå i midten:* for høy varme eller for tykke brød. *Harde:* de fikk ligge uten håndkle.")
  ],
  oppg: [
    { grad: 1, sp: "Tørrfisk eller klippfisk? a) saltet først b) henger på hjell c) handelsvare siden vikingtida d) brukes i bacalao", svar: "a) klippfisk b) tørrfisk c) tørrfisk d) klippfisk" },
    { grad: 2, sp: "Kåre skal lage bacalao til 40 smaksporsjoner, en firedel av en vanlig porsjon til hver. Hvor mye utvannet klippfisk trenger han, og hvor mye tørr fisk er det?", svar: "$40 \\cdot \\frac{1}{4} = 10$ hele porsjoner. Faktoren er $\\frac{10}{4} = 2{,}5$. Utvannet fisk: $2{,}5 \\cdot 600 = 1500$ g. Tørr fisk: $1500 : 1{,}5 = 1000$ g." },
    { grad: 3, sp: "Forklar hvordan både tørking, salting og koking med sukker hindrer bakterier i å vokse.", svar: "Bakterier trenger vann. Tørking tar vannet bort. Salt og sukker binder vannet, så bakteriene ikke får brukt det. Derfor holder tørrfisk, klippfisk og syltetøy lenge uten kjøleskap." },
    { grad: 3, sp: "«Bacalao er ikke norsk, for tomat og poteter er fra Amerika.» Hva svarer du?", svar: "Nesten alle retter bruker råvarer som har kommet utenfra en gang. Fisken er norsk, retten har vært laget på Nordvestlandet lenge, og folk der regner den som sin. Det er bruken og historien som gjør en rett norsk, ikke hvor hver plante kom fra først. Navnet og ideen har den fra Spania og Portugal, og det bør også nevnes." },
    { grad: 4, sp: "Sammenlign gáhkku og et vanlig norsk brød: råvarer, varme, tid, utstyr og hvordan det holder seg. Forklar hvordan forskjellene kan henge sammen med livet folk levde.", svar: "Gáhkku er flatt, stekes i panne eller ved ildsted på noen minutter og trenger ikke ovn. Det passer når man flytter eller er ute lenge. Et tykt brød trenger ovn og nesten en time, og passer der man bor fast. Begge har mel, væske og gjær. Gáhkku blir fortere tørt, men kan stekes nytt når som helst." },
    { grad: 5, sp: "Lag et kort til gáhkku eller bacalao på langbordet, på høyst 60 ord. Det skal fortelle hva som er i, hvor retten hører hjemme, og én ting gjestene ikke vet. Skriv så hvem du ville spurt før du satte det fram, og hva du ville spurt om.", svar: "Et godt kort nevner allergener (gáhkku: hvete, melk; bacalao: fisk), bruker riktig navn, sier «mange lager» og ikke «alle samer», og har en opplysning som kan sjekkes. Du bør spørre den som har delt oppskriften, om navnet er skrevet riktig, om hen vil stå med navn, og om det er noe hen ikke vil ha med." }
  ] },

/* ---------- 6B ---------- */
{ navn: "Samme idé, ulike kjøkken", ferd: ["mh10-metoder"], km: "KM13641", antall: [1, 1, 2, 1, 1],
  inn: [
    `Når Inger Anna er ferdig, ligger det femten gáhkku på bordet. Selam tar opp en, bøyer den og lukter på den.

«Hos oss er den stor som et brett og full av hull», sier hun. «Og sur. Men det er den samme ideen.»

Hun har rett. Et flatt brød man kan rive, øse med eller pakke rundt noe, er funnet på nesten overalt der folk har hatt mel og ild. Det som skiller dem, er hva som vokste der, og hva de hadde å steke på.`,
    { tab: [["Brød", "Mel", "Heving", "Stekes"], ["gáhkku (Sápmi)", "hvete", "gjær", "panne, ildsted"], ["lefse (Norge)", "potet og mel", "ingen", "takke"], ["chapati (Sør-Asia)", "hvete", "ingen", "tørr panne"], ["naan (Sør- og Vest-Asia)", "hvete", "gjær", "veggen i en leirovn"], ["tortilla (Mexico)", "mais med kalk", "ingen", "tørr plate"], ["injera (Etiopia, Eritrea)", "teff", "gjærer i 1–4 døgn", "stor plate med lokk"]], t: "Seks flatbrød. Sammenlign én kolonne om gangen." },
    { regel: "Når du sammenligner to retter, spør:\n1. Hvilken **råvare**, og hvorfor akkurat den?\n2. Hvilken **metode** gir varme eller holdbarhet?\n3. Hva slags **utstyr og brensel** hadde folk?\n4. Hvordan blir maten **spist**?\n\nSi hva som er likt før du sier hva som er ulikt.", navn: "Fire spørsmål" },
    `### Varmen forteller om landskapet
Mat kan få varme fra vann, damp, fett, luft eller stein. Der det var lite ved, ble maten kuttet smått og stekt raskt. **Wok** er en brenselbesparende metode. Der ilden likevel brant hele dagen for å holde huset varmt, fikk gryta stå. Det norske og polske kjøkkenet er fullt av retter som tar tre timer, og det er ikke tilfeldig.`,
    { tab: [["Metode", "Varmen kommer fra", "Eksempler"], ["koking", "vann", "bidos, borsjtsj, pho"], ["damping", "vanndamp", "couscous, dumplings"], ["wok", "svært varm panne, litt fett", "grønnsaker i strimler"], ["leirovn", "varm luft og varm vegg", "naan"], ["kokegrop", "varme steiner i jord", "kjøtt, fisk, rotfrukter"]], t: "Fem måter å flytte varme på." },
    `Den eldste ovnen er et hull i bakken. I en **kokegrop** ligger maten pakket på varme steiner under jord og torv i flere timer. Arkeologer finner tusenvis av slike groper over hele Norge. Maorier på New Zealand lager fortsatt **hāngī** til store fester. De har ikke lært det av hverandre. De hadde stein, ild og mange gjester, og det førte til samme svar.`,
    { f: F.bilde("kokegrop", { navn: true, maks: 600 }), t: "En kokegrop i snitt. Varmen blir i jorda, som i en høykasse." },
    `### Kunnskap i en oppskrift
I Mexico kokes maisen med litt **kalk** før den males. Skallet slipper, deigen henger sammen, og kroppen får tak i et vitamin, B3, som ellers sitter fast i kornet. Folk gjorde dette i over tre tusen år uten å vite hva et vitamin er.

Så tok europeerne med seg maisen, men ikke kalken. I deler av Europa og USA ble mais det eneste fattige hadde å spise, og etter hvert fikk millioner av mennesker en alvorlig mangelsykdom som heter pellagra. Oppskriften hadde båret på viten som ingen hadde skrevet ned, og ingen spurte.

### Gjæring overalt
Surdeig, injera, yoghurt, kimchi og rakfisk er laget av samme idé: La små organismer spise litt av maten, så lager de syre eller gass. Syra gir smak og hindrer andre bakterier. Gassen gir luft. Folk har brukt gjæring i tusenvis av år, og først på 1800-tallet fant noen ut hva som egentlig skjedde.`,
    { eks: "Sammenlign injera og et norsk surdeigsbrød med de fire spørsmålene.", navn: "En sammenligning som sier noe", los: ["Likt: Begge er laget av korn og vann som gjærer med ville gjærsopper og bakterier. Begge blir syrlige.", "Råvare: Teff vokser i høylandet i Etiopia og Eritrea og har ikke gluten. Rug og hvete tåler norsk klima, og hvete har gluten som holder på lufta.", "Utstyr: Injera stekes på en stor plate over ild. Surdeigsbrød trenger en ovn.", "Bruk: Injera er både tallerken og bestikk. Brødet skjæres i skiver og får noe på seg.", "Konklusjon: Metoden er den samme. Forskjellen kommer av at teff ikke kan bli et høyt brød, og da ble det et flatt."] },
    { gjor: "Lag chapatideigen under, og del ut åtte emner. Stek tre på tørr panne, tre i panne med litt olje, og to i ovnen på 250 °C på en varm plate. Mål tiden. Vurder mykhet, smak og hvor godt de kan øse gryte, på en skala fra 1 til 5, først varme og så etter en halv time. Hva gjorde oljen? Hva gjorde den tørre ovnsluften?", navn: "Forsøk: Én deig, tre varmer" },
    kort({ tittel: "Chapati", porsjoner: 8, enhet: "brød", tid: "50 min", bilde: F.mat("chapati", { b: 160 }), ting: [[5, "dl", "sammalt hvetemel, fint (275 g)"], [4, "dl", "hvetemel (240 g)"], [1, "ts", "salt"], [4, "dl", "lunkent vann"], [1, "dl", "mel til å kjevle med"]], utstyr: ["bolle", "kjevle", "tørr stekepanne", "rent håndkle"], steg: ["Bland mel og salt. Hell i vannet, og elt i 5–8 minutter til deigen er glatt og myk.", "La den hvile under håndkle i 20 minutter. Glutenet slapper av, og deigen trekker seg ikke sammen når du kjevler.", "Del i 8 biter. Kjevle hver til en sirkel på omtrent 20 cm. Børst av overflødig mel.", "Varm panna godt. Stek uten fett i ett minutt, til det kommer bobler. Snu, og stek i ett minutt.", "Press forsiktig med en klut. Dampen inni blåser brødet opp.", "Legg dem i håndkleet med en gang. Dampen holder dem myke."], tips: "Ingen gjær, ingen ovn, tre ingredienser. Kan du én brødoppskrift utenat, bør det være denne." }),
    sjekk("Chapati", "de har brune flekker og kan bøyes uten å sprekke.", "pensle med smør og hvitløk, eller stek dem med spisskummen i deigen. Uten gluten: bruk maistortilla.", "*Harde som kjeks:* for lav varme for lenge, eller for mye mel. *De blåser seg ikke opp:* hull i deigen eller ujevn kjevling. De smaker likt.")
  ],
  oppg: [
    { grad: 1, sp: "Hvilken metode? a) Maten ligger på varme steiner under jord. b) Små strimler, svært varm panne, to minutter. c) Brødet klistres til veggen.", svar: "a) kokegrop b) wok c) leirovn (tandoor)" },
    { grad: 2, sp: "Hvilket av de seks flatbrødene kan en med cøliaki spise, hvis det er laget slik tabellen sier? Hva må likevel sjekkes?", svar: "Tortilla av mais og injera av ren teff har ikke gluten. Det må sjekkes at teffen eller maisen ikke er blandet med hvete, og at platen ikke er brukt til andre brød. Lefse har også mel, oftest hvete eller bygg." },
    { grad: 3, sp: "Hvorfor kan man si at wok er en metode for steder med lite brensel?", svar: "Maten er kuttet i små biter med stor overflate, så varmen når inn på et par minutter. Da trengs det lite ved eller kull per måltid. En gryte som koker i tre timer, krever mye mer." },
    { grad: 3, sp: "Hva forteller historien om mais og kalk om å ta i bruk mat fra en annen kultur?", svar: "At framgangsmåten kan ha en grunn selv om ingen forklarer den. Europeerne tok råvaren uten å spørre om metoden, og mange ble syke av vitaminmangel. Det er lurt å spørre hvorfor folk gjør som de gjør, før man kutter et trinn." },
    { grad: 4, sp: "Velg to retter som ligner, én du kjenner godt og én du ikke har laget før. Sammenlign dem med de fire spørsmålene, og finn én ting det ene kjøkkenet kunne lært av det andre.", svar: "Et godt svar begynner med likheten, bruker alle fire spørsmålene og forklarer minst én forskjell med klima, råvare eller brensel. Eksempel: kjøttkaker og kofta: Begge er kvernet kjøtt. Kofta har mer krydder og stekes ofte på spyd over høy varme. Kjøttkaker trekker i saus. Kjøttkakene kunne lært å bruke spisskummen og urter." },
    { grad: 5, sp: "«Dette er en ekte italiensk oppskrift, og sånn skal den lages.» Drøft hva ordet «ekte» kan bety om en oppskrift. Bruk minst to eksempler fra kapitlet.", svar: "«Ekte» kan bety at den er gammel, at den lages slik på et bestemt sted, eller at den som sier det, lærte den slik. Bidos fikk potet etter hvert, og bacalao har tomat fra Amerika, så gamle retter har også endret seg. Samtidig kan en metode bære på kunnskap, som kalken i maisen, og et navn kan tilhøre noen. Et godt svar skiller mellom å endre en rett og å kalle den det samme etterpå." }
  ] },

/* ---------- 6C ---------- */
{ navn: "Råvarer på reise", ferd: ["mh10-verden"], km: "KM13641", antall: [1, 1, 2, 1, 1],
  inn: [
    `Den 19. mai står det tre gryter side ved side på skolekjøkkenet. Selam rører i røde linser. Lúcia rører i brune bønner. Faren til Dawid rører i gule erter. De snakker ikke samme språk hjemme, og de er nokså sikre på at deres egen er best.

«Det er jo den samme gryta», sier Eskil.

Han får et blikk fra tre kanter.`,
    { tab: [["Gryte", "Belgvekst", "Smaken kommer fra", "Spises med"], ["misir wot (Etiopia)", "røde linser", "løk stekt lenge, berbere", "injera"], ["feijão (Brasil)", "brune bønner", "hvitløk, laurbær", "ris"], ["grochówka (Polen)", "gule splitterter", "merian, røyksmak", "brød"], ["Langbordgryta", "erter og linser", "brunet løk, eddik", "knekkebrød"]], t: "Fire gryter i én gate. Linser og erter kommer fra Midtøsten, brune bønner fra Amerika." },
    `### Hvor kom det fra?
Italia uten tomat. India uten chili. Norge og Polen uten potet. For 550 år siden var det slik. Mennesker tok planter i bruk noen få steder i verden, og derfra gikk de fra nabo til nabo, med karavaner og med skip.`,
    { f: verden(), stor: true, t: "Omtrent hvor noen av råvarene i Storgata først ble dyrket." },
    `Etter 1492 gikk skipene begge veier over Atlanterhavet. På noen hundre år endret matfatet seg på alle kontinenter.`,
    { tab: [["Fra Amerika", "Til Amerika"], ["potet, mais, tomat", "hvete, ris"], ["chili, paprika", "sukkerrør, kaffe"], ["bønner, kakao, peanøtter", "ku, gris, høne"]], t: "Etter 1492." },
    `Hver rett på bordet er et kart. Chilien i Selams berbere er fra Amerika, linsene er fra Midtøsten, og løken er trolig fra Sentral-Asia. Alt møttes i Etiopia og ble noe som smaker av Etiopia. Når folk flytter, bytter de ut det de ikke finner, og en ny rett blir til. **Endring er regelen.** Retter som *ikke* har endret seg, er det langt imellom.

### Det reisen kostet
Krydder var noe av det mest verdifulle som fantes. Nellik og muskat vokste bare på noen øyer i dagens Indonesia. Ønsket om å tjene på dem drev europeere ut på havet, og det førte til krig og kolonier.

**Sukker** er den mørkeste delen. For å dyrke sukkerrør i Amerika ble over tolv millioner afrikanere tvunget om bord i skip som slaver. Mange døde underveis, og de som levde, ble eid av andre. Danmark-Norge deltok også, og hadde egne sukkerøyer i Karibia: St. Thomas, St. Jan og St. Croix. Billig sukker i Europa var betalt med andres frihet.`,
    { f: trekant(), stor: true, t: "Varer til Afrika, mennesker til Amerika, sukker til Europa. Kakao, kaffe og bomull fulgte etter." },
    `Lúcia forteller at det i Brasil blir sagt mye pent om bønnegryta som nasjonalrett. «Og så glemmer de å si hvem som sto ved gryta», sier hun. Brasil var det landet i Amerika der flest mennesker ble solgt som slaver, og det siste som forbød slaveriet, i 1888.

Spørsmålene er ikke gamle. Soya fra Brasil blir til fôr i Norge, og kakao fra Vest-Afrika blir til sjokolade i Europa. Hvem tjener? Hvem gjør arbeidet? Hva skjer med naturen der det vokser?`,
    { tenk: "Shakshuka består av tomat, paprika, løk, egg, spisskummen og hvitløk. Hvor mange verdensdeler er representert?", svar: "Tomat og paprika kom fra Amerika. Høna, og dermed egget, kom fra Sørøst-Asia. Løk og hvitløk kom trolig fra Sentral-Asia, og spisskummen fra området rundt det østlige Middelhavet. Retten er kjent i Nord-Afrika og Midtøsten. Det blir minst tre: Amerika, Asia og Afrika." },
    `### Selams gryte
Hemmeligheten er løken. Den skal stekes så lenge at du tror noe er galt. **Berbere** er en krydderblanding med chili, bukkehornkløver, ingefær, koriander og mye annet. Styrken varierer, så begynn forsiktig.`,
    kort({ tittel: "Misir wot", porsjoner: 4, tid: "1 t", bilde: F.mat("linser", { b: 160 }), ting: [[3, "stk.", "store løk (400 g)"], [0.75, "dl", "rapsolje"], [3, "fedd", "hvitløk"], [1, "ss", "revet ingefær"], [2, "ss", "berbere"], [2, "ss", "tomatpuré"], [3, "dl", "røde linser (240 g)"], [8, "dl", "vann"], [1.5, "ts", "salt"]], utstyr: ["gryte med tykk bunn", "tresleiv", "kokkekniv"], steg: ["Hakk løken svært fint. Stek den i gryta på middels varme uten olje i 10 minutter. Rør, og ha i en skje vann når den begynner å feste seg.", "Hell i oljen, og stek i 10 minutter til. Løken skal være brun og nesten løst opp.", "Ha i hvitløk, ingefær, berbere og tomatpuré. Stek i 3 minutter på lav varme, så krydderet ikke svir seg.", "Skyll linsene, og ha dem i sammen med vannet. Kok opp.", "La det småkoke i 25 minutter, og rør ofte mot slutten. Gryta skal bli tykk nok til å plukkes opp med brød.", "Salt til slutt, og la den hvile i 10 minutter. Da samler smaken seg."], tips: "Har du ikke berbere: 1 ss paprikapulver, 1 ts spisskummen, 1 ts malt koriander, ½ ts chili, ½ ts ingefær og ¼ ts kardemomme. Det blir en annen blanding, så skriv det på kortet." }),
    sjekk("Misir wot", "oljen skiller seg så vidt ut i kanten, og en skje etterlater spor i bunnen.", "server med injera, chapati eller ris. Uten de 14 allergenene, men se på krydderpakken: Noen blandinger har sennep.", "*For sterk:* mer kokte linser, ikke mer vann. Yoghurt ved siden av hjelper. *Bitter:* krydderet ble svidd i trinn 3."),
    `**Feijão på fem setninger:** Fres løk og hvitløk. Ha i to bokser brune bønner med laken fra den ene, ett laurbærblad og 2 dl vann. Kok i 15 minutter. Mos en øse med bønner mot kanten av gryta, så sausen tykner. Salt, og server med ris.

**Grochówka på fem setninger:** Kok 300 g gule splitterter i 1,5 liter vann med laurbær i 45 minutter. Ha i potet, gulrot, selleri og stekt løk. Kok i 20 minutter til. Smak til med salt, hvitløk og mye merian, og røkt paprika når du vil ha røyksmak uten kjøtt. Mange lager den med pølse eller røkt svinekjøtt, og Wójcik satte fram en egen gryte med det, merket.`
  ],
  oppg: [
    { grad: 1, sp: "Fra Amerika eller til Amerika etter 1492? a) potet b) hvete c) kakao d) kaffe e) chili", svar: "Fra Amerika: a, c, e. Til Amerika: b, d." },
    { grad: 2, sp: "Finn to ting de fire grytene i tabellen har felles, og to ting som skiller dem.", svar: "Felles: Alle er laget av belgvekster, og alle bygger smak med løk eller hvitløk. Alle spises med noe laget av korn. Ulikt: hvilken belgvekst, og hvilket krydder som gir preget. De spises også ulikt, fra injera i hånda til ris på tallerken." },
    { grad: 3, sp: "Hvordan kunne potet bli så viktig i Norge at mange tror den alltid har vært her?", svar: "Den gir mye mat på lite jord, tåler kjølig klima, kan lagres om vinteren og kan spises på mange måter. Den kom på 1700-tallet og spredte seg fort på 1800-tallet. Etter noen generasjoner husker ingen tiden før." },
    { grad: 3, sp: "Hvorfor hører slavehandelen hjemme i en bok om mat?", svar: "Fordi sukker, kakao og kaffe var varer som slavebundne mennesker ble tvunget til å dyrke. Europeernes nye matvaner og rikdom bygget på det, også i Danmark-Norge. Uten den delen forteller vi bare om smaken og ikke om prisen." },
    { grad: 4, sp: "Lag et kart i ord over en rett du liker: Skriv opp ingrediensene, og finn ut hvor hver av dem først ble dyrket eller holdt. Hva overrasket deg? Hvilken ingrediens ville det vært vanskeligst å klare seg uten?", svar: "Et godt svar har minst fem ingredienser med opprinnelse fra en navngitt kilde, og skiller mellom hvor planten kommer fra og hvor retten ble til. Det begrunner valget av den viktigste ingrediensen med smak eller funksjon." },
    { grad: 5, sp: "«Man bør ikke lage andre kulturers mat uten å være derfra.» Drøft. Bruk minst to eksempler fra kapitlet, og kom fram til råd som klassen kunne brukt på Langbordet.", svar: "Mot påstanden: Alle kjøkken er blandinger, og mat blir til når folk lærer av hverandre. Bacalao og grytene viser det. For: Noen kulturer er blitt undertrykt eller har ikke fått æren, som samer i fornorskingstiden og de slavebundne kokkene i Brasil. Da kan det gjøre vondt å se andre få ros. Mulige råd: Spør den som kan retten, bruk riktig navn, fortell hvor du lærte den, si fra hva du har endret, og la den som eier historien, fortelle den selv." }
  ] },

/* ---------- 6D ---------- */
{ navn: "Mat, identitet og fellesskap", ferd: ["mh10-identitet"], km: "KM13642", antall: [1, 1, 2, 1, 1],
  inn: [
    `Alle 37 fat skal ha et kort. Klassen har bedt om fire opplysninger: navnet på retten, hva som er i, allergener og én setning til. Den siste setningen er fri. Det er den alle stopper ved.`,
    { f: fatkort([["Pierogi", "hvetemel, potet, kål,\nløk, sopp, rapsolje", "Hvete", "Mamma teller. Jeg spiser."], ["Rømmegrøt", "rømme, melk,\nhvetemel, salt", "Melk, hvete", "Laget slik i nr. 9 siden 1971."], ["Samosa", "hvetemel, potet, erter,\nspisskummen, chili", "Hvete", "Spinat i stedet for bladet vi savner."], ["Nudler med egg", "hvetenudler, egg, soya,\nvårløk, ingefær", "Hvete, egg, soya", "Det første jeg lærte å lage alene."]]), t: "Fire av kortene. Alle er laget for boka." },
    `Mat setter seg i minnet på en egen måte. En lukt kan ta deg rett tilbake til et kjøkken du ikke har vært i på ti år. Derfor er maten en del av **identiteten** vår, altså det vi opplever som oss selv.

### Mange på en gang
Maten kan fortelle om familie, sted, tro, generasjon, vennegjeng og meninger. Den samme personen kan ha mange slike tilhørigheter. Inger Anna lager bidos i februar, taco på fredager og har sluttet med rosiner av prinsipp. Dawid er polsk ved julebordet, avgangselev på skolen og best i gata på vafler.

Noen lager *ny* identitet med mat. En ungdom velger vegetarisk av hensyn til klimaet. En familie blander to kjøkken og finner på en egen fredagsrett. En by tar fram en gammel eplesort. Tradisjon er noe vi *gjør*, om igjen, til det blir vårt.`,
    { f: F.bilde("hoytidsmat", { navn: true, maks: 640 }), t: "Høytider har faste retter. Smaken er den samme hvert år, og det er poenget. Ingen høytid feires likt i alle hjem." },
    `### Måten vi spiser på
Pinner, hender, bestikk eller felles fat: Hver måte krever ferdighet og har egne regler for høflighet. Noen steder slurper man for å vise at suppa er god. Andre steder er det uhøflig. Ingen måte er finere enn en annen, men det kan føles slik når man er den eneste ved bordet som ikke kan reglene. En god vert viser hvordan det gjøres før gjesten rekker å lure.`,
    { f: F.bilde("bordskikk", { navn: true, maks: 600 }), t: "Fire måter å spise på. Mange veksler mellom dem i løpet av uka." },
    `### Et bord kan åpne og stenge
Å by på mat sier: *Du hører til her.* Et bord der én ikke kan spise noe, sier det motsatte, selv om ingen mente det. Å le av andres matpakke gjør vondt fordi det treffer mer enn maten. Og den som alltid må forklare hvorfor hen ikke spiser det alle andre spiser, blir sliten av det.

Det skal ikke så mye til. Klassen skriver opp hva de selv har opplevd som åpent og stengt.`,
    { tab: [["Åpner", "Stenger"], ["«Alt på dette fatet kan du spise.»", "«Du kan sikkert plukke ut bitene.»"], ["å spørre én gang, på forhånd", "å spørre høyt mens alle hører på"], ["«Hvordan spiser dere den?»", "«Æsj, hva er det?»"], ["en ledig stol", "vesker på alle stolene"], ["å la et nei være et nei", "«Bare smak litt, da.»"]], t: "Fra tavla i 10A." },
    { regel: "- Skriv «mange» og «ofte», ikke «alle» og «alltid».\n- Skriv om mat folk *lager*, i nåtid. De er ikke på museum.\n- Bruk navnet folk selv bruker, og skriv det riktig.\n- La folk fortelle selv, og la dem slippe når de ikke vil.\n- Si hva du har endret.", navn: "Når du forteller om andres mat" },
    { feil: "Italienere spiser pizza, og indere spiser karri.", rett: "Mange italienere spiser pizza av og til. India har over en milliard mennesker og hundrevis av kjøkken, og «karri» er et ord som ble vanlig i Europa." },
    `### Den tomme plassen
«Hva gjør vi med stol nummer 200?» spør Tobias. «Hen sa nei.»

«Vi dekker på», sier Dawid. «Hjemme setter vi alltid en ekstra tallerken på julaften. Til den som måtte komme.»

I mange polske hjem står det en tom plass ved bordet på **Wigilia**, som er julaften. Noen sier at den er til en reisende som banker på. Andre sier at den er til dem som ikke lever lenger. Folk er ikke enige om hvor skikken kommer fra, og faren til Dawid sier at det ikke er så viktig. Det viktige er at den står der.

Så de dekker på til 200.`,
    { gjor: "Intervju en du kjenner, om én rett. Spør: Når lager du den? Hvem lærte deg den? Hva har du endret? Hva ville vært galt å endre? Skriv svaret som et kort på høyst 50 ord, og les det for personen før du viser det til andre. Hen skal si ja til hvert ord.", navn: "Ett kort, ett intervju" }
  ],
  oppg: [
    { grad: 1, sp: "Åpner eller stenger? a) «Skal du virkelig spise det?» b) «Vil du vise meg hvordan man bretter den?» c) «Vi har merket alt som er uten melk.»", svar: "a) stenger b) åpner c) åpner" },
    { grad: 2, sp: "Skriv om setningene så de blir riktigere: a) «Samer spiser rein.» b) «Muslimer faster i ramadan.»", svar: "For eksempel: a) Mange samer lager mat av rein, og mange andre lager mest fisk. b) Mange muslimer faster fra daggry til solnedgang i ramadan. Noen gjør det ikke, for eksempel fordi de er syke, gravide eller små." },
    { grad: 3, sp: "Forklar hvordan det samme måltidet kan vise flere sider av en persons identitet. Bruk et tenkt eksempel.", svar: "For eksempel en som har med vegetarisk lapskaus: Lapskausen forteller om familien og stedet, at den er uten kjøtt forteller om meninger, og at den er laget sammen med laget, forteller om vennene. Et godt svar finner minst to tilhørigheter i samme rett." },
    { grad: 3, sp: "Hvorfor smaker høytidsmat ofte godt selv om retten er enkel?", svar: "Fordi smaken er knyttet til minner, folk og forventning. Man har ventet på den, spiser den sammen med de samme menneskene og kjenner den igjen fra år til år." },
    { grad: 4, sp: "En klasse har bare svinekjøtt og en grønn salat på avslutningsfesten. Læreren sier: «De som ikke spiser svin, kan jo ta salat.» Forklar hva som er problemet, og foreslå en løsning som ikke koster mer.", svar: "Noen får et tilbehør mens andre får et måltid. Det sier at de ikke var med da maten ble planlagt. Løsning: velg en hovedrett flest kan spise, for eksempel linsegryte, taco med bønner eller kylling merket halal, og ha svinekjøtt som et valgfritt tillegg med egen skje. Belgvekster koster som regel mindre enn kjøtt." },
    { grad: 5, sp: "Skriv en tekst på omtrent 200 ord om en rett som betyr noe for en person, ekte (med samtykke) eller oppdiktet. Vis identiteten gjennom maten i stedet for å forklare den. Skriv etterpå tre setninger om hvilke valg du tok.", svar: "Vurder deg selv: Er det konkrete detaljer (lukt, lyd, hender, redskaper)? Vises tilhørigheten gjennom det personen gjør, og ikke gjennom merkelapper? Er det unngått ord som «alltid» og «alle»? Har den ekte personen sagt ja? De tre setningene bør si noe om hva du utelot, og hvorfor." }
  ] },

/* ---------- 6E ---------- */
{ navn: "Et måltid som forteller noe", ferd: ["mh10-vertskap"], km: "KM13642", antall: 1,
  inn: [
    `Et måltid snakker på tre måter samtidig: gjennom **smaken**, gjennom **måten vi spiser på** og gjennom **samværet**. Før du velger mat, bør du vite hva du vil si. Langbordet har brukt fem måneder på å finne det ut, og nå får det plass på én linje øverst i planen: *Du bor her, og det har vi merket.*

### Fra setning til bord
Alt annet følger av den setningen. Hvis folk skal merke hverandre, kan de ikke stå i kø med hver sin tallerken. Derfor settes gryta på bordet, så noen må sende den videre. Derfor lånes grytene av naboene. Hvert av de 34 bordene får sin, med husnummer på en teipbit under.

Oppskriften er blitt versjon 6. Den eneste endringen siden april er at tomatene kommer sist. Det sparte tjue minutter koketid og en lang diskusjon om harde erter.`,
    { eks: "Det blir 79,2 liter gryte. Hvor mye får hvert av de 34 bordene, og holder det til 4 dl per person når det sitter seks ved hvert?", navn: "En gryte per bord", los: ["$79{,}2 : 34 \\approx 2{,}33$ liter per bord.", "Seks personer trenger $6 \\cdot 4 = 24$ dl $= 2{,}4$ liter.", "Det mangler litt over en halv desiliter per bord. Men det kommer ikke seks til alle bordene: 200 gjester på 204 plasser. $79{,}2 : 200 = 0{,}396$ liter, altså omtrent 4 dl til hver.", "I tillegg står det 37 fat fra naboene. Det holder."] },
    `Slik ser handlelista ut. Faktoren er 36 og ikke 50, for naboenes fat skal også få plass: 4 dl til hver er 80 liter, oppskriften gir 2,2 liter, og $80 : 2{,}2 \\approx 36$.`,
    { tab: [["Til 200 (faktor 36)", "Mengde", "Pris"], ...GRYTE.map(([n, m, e, p]) => [n, `${tall(m)} ${e}`, kr(m * p)]), ["Sum", "", kr(REGN[0][1])]], t: "Handlelista. Krydder, eddik og salt kommer i tillegg. Saltet ble smakt til, ikke ganget." },
    kort({ tittel: "Langbordgryta, versjon 6", porsjoner: 4, tid: "1 t 30 min", bilde: F.rett("gryterett", { b: 170 }), ting: [[2, "ss", "rapsolje"], [2, "stk.", "løk (200 g)"], [2, "fedd", "hvitløk"], [1, "ts", "spisskummen"], [1, "ts", "røkt paprikapulver"], [2, "dl", "gule splitterter (160 g)"], [1, "dl", "røde linser (80 g)"], [1, "liter", "vann"], [250, "g", "gulrot"], [200, "g", "kålrot"], [400, "g", "poteter"], [1, "boks", "hakkede tomater (400 g)"], [2, "ts", "salt"], [1, "ss", "eplesidereddik"], [0.5, "omgang", "«Tre redninger» (2B)"]], utstyr: ["stor gryte", "kokkekniv", "tresleiv"], steg: ["Hakk løken, og stek den i oljen på middels varme i 12–15 minutter til den er godt brun. Dette er halve smaken.", "Ha i hvitløk, spisskummen og paprika. Rør i ett minutt.", "Skyll erter og linser. Ha dem i gryta med vannet, kok opp, og la dem småkoke under lokk i 30 minutter. Skum av.", "Skjær gulrot, kålrot og potet i terninger på 1,5 cm. Ha dem i, og kok i 20 minutter til både erter og grønnsaker er møre.", "Nå kommer tomatene. Ikke før, for syre holder ertene harde. Kok i 10 minutter.", "Salt, og rør inn eddiken. Smak. Spe med vann hvis gryta er tykkere enn du vil ha den.", "Sett gryta på bordet med løk, olje og frø ved siden av."] }),
    sjekk("Langbordgryta", "ertene kan klemmes flate mellom to fingre, og linsene er blitt til saus.", "bruk de rotgrønnsakene som er billigst. Har du bare røde linser, holder det med 20 minutters koking før grønnsakene kommer i. Ferdigkokt laks, kylling eller bidos kan stå ved siden av.", "*Harde erter etter en time:* de er gamle, eller syra kom i for tidlig. Kok videre uten lokk, og spe med vann. *Svidd bunn:* hell over i ny gryte uten å skrape. Gryta er uten de 14 allergenene når krydderet er rent. Les på pakkene hver gang."),
    `### Dagene før
Tid er det klassen har minst av på lørdag, så de flytter arbeidet framover.
- **Mandag til onsdag:** 17 brett knekkebrød. Det tar fem omganger i de to ovnene, nesten seks timer, og kan ikke gjøres samme dag.
- **Torsdag:** syltet rødløk, ti ganger oppskriften fra del 2B. Det blir en god spiseskje til hver.
- **Fredag 4. juni:** Rabarbraen kokes. Urteoljen lages og settes kaldt. Nesten 38 kilo grønnsaker vaskes og kuttes. Tolv personer deler på det, og det blir drøyt tre kilo på hver. Potetene ligger i kaldt vann i kjøleskapet til neste dag.`,
    { f: tidsplan([["Bordene", [540, 660, "a", "bære, dekke"]], ["Løken", [630, 690, "a", "brune"]], ["Tre gryter", [690, 735, "p", ""], [735, 765, "p", ""], [765, 780, "a"], [780, 810, "p", ""], [810, 840, "a", ""], [840, 940, "p", "over 60 °C"], [940, 960, "a"]], ["Naboenes fat", [870, 935, "a", "merke"]], ["Pause", [700, 730, "a", ""]]], 540, 990, 60, "Tidsplan for lørdag 5. juni. Bordene bæres og dekkes fra 9.00 til 11.00, løken brunes fra 10.30 til 11.30, tre gryter kokes opp fra 11.30 og er ferdige klokka 14.00, holdes varme til 15.40 og fordeles til servering klokka 16.00. Naboenes fat merkes fra 14.30 til 15.35", 960), t: "Lørdag 5. juni. Gryta er ferdig to timer før servering. Det er margen, og den er planlagt." },
    { tab: [["Hvem", "Gjør"], ["Vilde og fem til", "gryter: smak, temperatur, fordeling"], ["Amina og to til", "fatbordet: kort, allergener, egne skjeer"], ["Dawid og tre til", "tar imot folk ved bordendene, viser plass"], ["Eskil og tre til", "vann, stoler, den som sitter alene"], ["Resten", "bord, oppvask, avfall, reserve"]], t: "Vertskap er å legge merke til folk. Derfor er det noens jobb." },
    { regel: "- **Varme fat** kommer rett fra ovnen eller gryta, eller holdes over 60 °C på Samfunnshuset.\n- **Kalde fat** med fisk, kjøtt, egg eller melk står i kjøleskapet til klokka 15.30.\n- **Tørre kaker og brød** kan settes fram når det passer.\n- **Klokka 17.30** er to timer gått. Da bæres fatene inn, og mat som har stått framme så lenge, spares ikke.", navn: "Mat fra 37 kjøkken" },
    { les: "Menykort", tekst: "**Langbordet, Storgata 5. juni 2027**\n\n*Langbordgryta:* gule erter, røde linser, potet, gulrot, kålrot, løk, tomat. Uten gluten, melk, egg, nøtter, soya, sesam, fisk og kjøtt.\n\n*På toppen:* syltet rødløk, urteolje, ristede frø.\n\n*Knekkebrød* av mais og frø, uten gluten.\n\n*37 fat fra naboene.* Les kortet før du forsyner deg. Hvert fat har sin egen skje. Den blir på fatet.\n\n*Rabarbra* fra tre hager i gata.\n\nVann i kannene. Send grytene videre.", av: "Tekst fra klassens menykort, laget for boka" },
    `### 15.35
Det er sytten grader og litt vind fra elva. Bordet går fra brua og nesten til stasjonen, og duken er festet med klesklyper. Tjuefem minutter før det hele begynner, ser Amina en kake hun ikke har sett før. Den er rund og brun og dekket med noe som kan være mandelflak. Det er ikke noe kort på fatet.

Fem har nøtteallergi. Hun roper ikke. Hun legger en ren tallerken over som lokk, bærer fatet bort til et eget bord, tar med kniven som lå ved siden av, vasker hendene og spør nedover rekken: «Hvem har bakt denne?»

En mann fra nummer 15 rekker opp hånda. «Jeg hørte at dere lagde mat til alle, så jeg ville bidra», sier han. Så leser han kortene på fatene ved siden av og blir stille. «Mandler, egg og smør. Og hvetemel. Kan den ikke stå der?»

«Den får eget bord», sier Amina og gir ham en penn. «Med utsikt.»

### 16.00
De første som kommer, setter seg i endene med en tom stol mellom seg og den neste. Slik gjør folk. Så kommer det flere, og etter hvert er det slutt på tomme stoler å gjemme seg bak. Grytene er varme, og de er for tunge til å sende videre uten å si noe. *Kan du ta den andre hanken?* Kåre og Selam blir sittende ved siden av hverandre og krangler vennlig om chili. Naboen til fru Lorentzen, han som trodde hun var bortreist, spør om hun vil ha mer. Det vil hun.

Amina går langs bordet med en teller. Ved brua stopper hun.

«Hundre og nittini», sier hun.

Dawid ser på stolen ved bordenden. Det er dekket med tallerken, glass og serviett. «Da regnet hen riktig», sier han.

Det er fru Lorentzen som får øye på det. «Nei, se», sier hun og peker med skjeen. «Der kommer det noe.»`,
    { f: fig(640, 372, gata({ naer: true, bord: true, kurv: 226 }), "En husvegg i Storgata med det lange, dekkede bordet foran. Fra et vindu høyt oppe senkes en kurv ned i et tau", 640), t: "Klokka 16.25." },
    `Fra et vindu i tredje etasje kommer det en kurv i et tau, litt og litt. Den snurrer en gang rundt og stopper en halv meter over bordet. Oppi ligger en dyp tallerken, en skje, en serviett og et kort.`,
    { f: kort200("Dere regnet riktig.", "5. juni"), t: "Sjette beskjed fra 200." },
    `Vilde fyller tallerkenen. Dawid legger på syltet løk og frø. Eskil legger ved et knekkebrød, tenker seg om og legger ved ett til. Ingen roper opp til vinduet, og ingen peker. Kurven går opp igjen, og litt etter hører de en skje mot en tallerken der oppe.

Amina setter et kryss på lista. «To hundre», sier hun.

Bordet i Storgata var 61,2 meter langt og åtte meter høyt.

### Etterpå
Et måltid er ikke ferdig før det er vurdert. Mandag 7. juni sitter klassen med tre spørsmål. Hva fortalte måltidet? Hva gikk ikke som planlagt? Hva ville vi gjort annerledes?`,
    { tab: [["Regnskap", "Kroner"], ...REGN.map(([n, v]) => [n, kr(v)]), ["Brukt", kr(BRUKT)], ["Inntekter", kr(INNT)], ["Igjen", kr(INNT - BRUKT)]], t: `Det ble ${kr(BRUKT / 200)} per gjest. Resten ligger i en konvolutt merket «Neste gang».` },
    `Kaka fra nummer 15 er det første de skriver opp. Alle fatene skulle vært meldt på forhånd, og det sto ikke på lappen. Systemet virket likevel, fordi det var *en* som hadde ansvar for kortene. Neste gang står det på innbydelsen. Det andre de skriver opp, er at det burde vært flere hanker på grytene. Det tredje er at det var fint at det ikke var det.`
  ],
  oppg: [
    { grad: 1, sp: "Nevn tre ting som må stå på et kort ved et fat på et felles bord.", svar: "Navnet på retten, hva den inneholder, og hvilke allergener den har. Gjerne også hvem som har laget den, hvis hen vil." },
    { grad: 2, sp: "Tolv personer kutter 37,8 kg grønnsaker. a) Hvor mye blir det på hver? b) Hver klarer omtrent 4 kg i timen. Hvor lang tid tar det?", svar: "a) $37{,}8 : 12 = 3{,}15$ kg b) $3{,}15 : 4 \\approx 0{,}79$ time, altså omtrent 47 minutter." },
    { grad: 3, sp: "Hva gjorde Amina riktig med den umerkede kaka? Nevn minst fire ting, og forklar hvorfor hver av dem er viktig.", svar: "Hun dekket til kaka, så smuler ikke spredte seg. Hun flyttet den til eget bord, så ingen forsynte seg ved en feil. Hun tok med kniven, som kunne hatt nøtter på seg. Hun vasket hendene før hun tok på noe annet. Hun spurte den som hadde bakt den, i stedet for å gjette. Hun kjeftet ikke og fant en løsning, så gjesten fortsatt fikk være med." },
    { grad: 4, sp: "Vurder Langbordet med de tre måtene et måltid snakker på: smaken, måten de spiste på og samværet. Hva fortalte hver av dem? Hva kunne vært gjort bedre?", svar: "For eksempel: Smaken: én gryte som alle kunne spise, og fat som viste hvem som bor der. Måten: gryter som måtte sendes, tvang fram samtaler. Samværet: tom stol til 200, noen som tok imot, og en kurv som viste at det går an å delta på sin egen måte. Bedre: fatene skulle vært meldt på forhånd, og flere kunne vært med i planleggingen fra starten." },
    { grad: 4, sp: "Klassen hadde 9 000 kr og brukte 6 420. En elev sier: «Da burde vi hatt kjøtt i gryta.» Regn ut hva 125 g storfekjøtt til 200 personer ville kostet med 130 kr per kilo, og vurder forslaget.", svar: "$200 \\cdot 0{,}125 = 25$ kg. $25 \\cdot 130 = 3250$ kr. De hadde 2580 kr igjen, og sparte 8,64 kg erter og linser til 360 kr. $2580 + 360 = 2940$ kr, så det manglet likevel 310 kr. Dessuten kunne ikke vegetarianere, veganere og noen av dem som spiser halal, ha spist den felles gryta, og klimaavtrykket ville vært omtrent sju ganger så stort. Poenget med gryta var at alle skulle kunne spise det samme." },
    { grad: 5, sp: "Planlegg et måltid for 10–20 personer som sier noe bestemt. Skriv setningen først. Lag så meny med allergener, handleliste med pris, tidsplan, ansvar og ett menykort. Forklar til slutt hvordan hver del av planen støtter setningen.", svar: "Et godt svar har en setning som er smal nok til å styre valg, for eksempel «Vi går ut av skolen, men ikke fra hverandre». Menyen har minst én rett alle kan spise. Tidsplanen regner baklengs og har margin. Ansvaret inkluderer å se etter gjester som sitter alene. Forklaringen viser sammenhenger, for eksempel at alle lager hver sin del av samme rett. Mangler det sammenheng mellom setningen og maten, er det en middag, og det er også bra, men det er en annen oppgave." }
  ] },

/* ---------- 6F ---------- */
{ navn: "Test deg selv: kapittel 6",
  inn: [
    `### Slik viser du det: fagsamtalen
I mat og helse blir mye av det du kan, vurdert mens du snakker: ved benken, ved bordet eller i en fagsamtale på slutten av året. Mange tror at læreren leter etter det du ikke kan. Det er omvendt. Læreren leter etter steder der du kan vise mer, og stiller derfor spørsmål helt til du ikke har mer å si.

Du kan forberede deg uten å pugge. Velg to eller tre ting du har laget, og kunn dem godt. Nesten alle spørsmål i faget kan besvares med en rett du kjenner.`,
    { tab: [["Trinn", "Hva du gjør", "Eksempel"], ["Vis", "si hva du laget", "«Jeg lagde bacalao til fire.»"], ["Forklar", "si hvorfor det virker", "«Fisken er saltet, så bakteriene får ikke vann.»"], ["Koble", "trekk inn et annet tema", "«Tomaten kom fra Amerika etter 1492.»"], ["Vurder", "si hva du ville endret", "«Jeg vannet ut for kort. Neste gang to døgn.»"]], t: "Fire trinn oppover. Stopp ikke på det første." },
    { les: "Fra en fagsamtale", tekst: "**Elev:** Jeg har laget chapati. Det er brød av mel, vann og salt.\n\n**Lærer:** Hvorfor lot du deigen hvile?\n\n**Elev:** Fordi glutenet strammer seg når man elter. Hviler den, slapper det av, og da kan den kjevles tynt. Jeg prøvde uten, og da krympet de.\n\n**Lærer:** Hvordan skiller den seg fra gáhkku?\n\n**Elev:** Gáhkku har gjær og er tykkere. Jeg vet ikke sikkert hvorfor bare den ene heves, men jeg tror det har med bruken å gjøre. Chapati er til å øse med, og da må den være tynn.", av: "Laget for boka" },
    `Se på det siste svaret. Eleven sier *jeg vet ikke sikkert*, og fortsetter med en begrunnet gjetning. Det er mye bedre enn å tie, og mye bedre enn å late som. Skill tydelig mellom det du vet, og det du tror. Og si tankene høyt, for læreren kan bare vurdere det du viser.

Øv høyt, gjerne med en medelev som spiller lærer og bare har lov til å spørre «hvorfor?» og «hvordan vet du det?». Etter tre minutter har dere funnet ut hvor det du kan, tar slutt. Det er dit du skal bla i boka, ikke til det du kan fra før. Og ta med noe å peke på: et bilde av deigen, tidsplanen din eller lappen der du skrev hva du endret.

### Saken
Sju elever på en annen skole vil lage et lite langbord på siste skoledag. De skal være 14 rundt bordet: elevene og én gjest hver. De har et skolekjøkken med to komfyrer i tre timer, og 700 kroner. Dette vet de om gjestene:
- Én har cøliaki, én har melkeallergi, og to spiser ikke svin.
- En bestefar kommer fra Lofoten og har tilbudt seg å ta med tørrfisk.
- En tante er fra Mexico og «sier alltid at vi steker tortillaen feil».
- En av elevene har ikke lyst til å si hvorfor hen ikke spiser kjøtt.
- Gjesten til en av dem kan ikke komme likevel. Da blir det en stol til overs.

De har foreslått fire retter: linsegryte, tortilla av hvetemel med kylling, rømmegrøt og jordbær.`
  ],
  oppg: [
    { grad: 1, sp: "Hvor mye penger har de per person?", svar: "$700 : 14 = 50$ kr per person." },
    { grad: 2, sp: "Hvilke av de fire rettene passer for alle, slik de er foreslått? Hva må endres på de andre?", svar: "Linsegryte (med trygg buljong) og jordbær passer for alle. Tortillaen må være av mais på grunn av cøliakien, og fyllet må finnes uten kjøtt. Rømmegrøt har både melk og hvete, så den kan bare være et ekstra fat med kort." },
    { grad: 3, sp: "Hvordan kan de spørre tanten om tortillaen på en måte som åpner?", svar: "For eksempel: «Vi vil gjerne lære å gjøre det slik du gjør. Har du lyst til å vise oss, eller vil du heller bare være gjest?» Da får hun ansvar hvis hun vil, og hun kan si nei. De bør også spørre hva som er feil med deres, uten å forsvare seg." },
    { grad: 3, sp: "Sammenlign tørrfisk og tortilla av mais som måter å bruke det man har. Hva er likt?", svar: "Begge bygger på en råvare det var mye av på stedet, og på en metode som løste et problem. Kald, tørr vind konserverte fisken uten salt og brensel. Kalk gjorde maisen lett å male og gjorde vitaminet B3 tilgjengelig. Begge er kunnskap som er prøvd ut over lang tid og båret videre uten å bli skrevet ned." },
    { grad: 4, sp: "En av elevene sier: «Hen må jo si hvorfor hen ikke spiser kjøtt, ellers kan vi ikke ta hensyn.» Svar eleven.", svar: "De trenger å vite *hva* gjesten ikke spiser, ikke *hvorfor*. Grunnen kan være tro, helse, økonomi eller en mening, og den er privat. Det eneste de må spørre om i tillegg, er om det er en allergi, for da må de også passe på smuler og redskaper." },
    { grad: 4, sp: "Lag et kort til et av fatene på bordet, og et menykort for hele måltidet på høyst 80 ord.", svar: "Et godt fatkort har navn, innhold, allergener og én setning som forteller noe. Menykortet viser hva alle kan spise, hva som er ekstra, og hvordan man forsyner seg. Det bruker riktige navn og lover ikke noe det ikke kan holde, for eksempel «trygt for alle»." },
    { grad: 5, sp: "Bruk boka til å svare på dette: a) Er det rimelig at bordet i Storgata var åtte meter høyt? Et trinn er 20 cm, og vinduskarmen er 80 cm over gulvet. b) Hva bør de 14 gjøre med stolen som blir til overs? Begrunn med noe du har lært om mat og fellesskap.", svar: "a) 36 trinn à 20 cm er $36 \\cdot 0{,}2 = 7{,}2$ meter opp til gulvet i tredje etasje. Med 0,8 meter til vinduskarmen blir det 8 meter. Det stemmer. b) Det finnes flere gode svar. De kan la den stå dekket, slik mange gjør på Wigilia, og si hvorfor. De kan spørre noen de vet er alene. Eller de kan sende en porsjon med gjesten hjem til den som ikke kunne komme. Et godt svar viser at det å ta hensyn til en som ikke er der, også er å være vert." }
  ] }
  ],
  sam: ["Mye norsk og samisk mat er blitt til fordi maten skulle vare: tørking, salting, røyking og syrning.", "Samisk mat er ulik fra sted til sted. Bruk riktige navn, og spør den som eier tradisjonen.", "Samme idé finnes i mange kjøkken. Råvare, varme, utstyr og bruk forklarer forskjellene.", "Oppskrifter kan bære på kunnskap ingen har skrevet ned, som kalken i maisen.", "Nesten alle retter har råvarer som har reist. Noe av reisen ble betalt med krig, kolonier og slaveri.", "Mat viser hvem vi er. Et bord kan åpne eller stenge, og ofte er det små ting som avgjør.", "Et måltid med mening begynner med hva du vil si. Så kommer menyen, planen og folkene."] },
]];
}
