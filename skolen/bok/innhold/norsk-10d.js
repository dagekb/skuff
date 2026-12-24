/* Norsk 10, kapittel 4: Under debatt (l10-epoker, l10-debatt, s10-debatt). Amalie Skram: «Karens Jul» etter 1892-utgaven (Bokselskap). Ibsen: En folkefiende, 1882 (Bokselskap). Innleggene i Fjordnytt er skrevet for boka. */
{
const { nn, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, merk10, setn10, avis10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, GRO10, GRA10, LIL10, KANT10, BRUN10, BRUNM10 } = BOKER["norsk-10"].v;
const KAREN1 = `Siden var der ingen, som tog Notits af den gamle, lille Rønne. Den blev staaende, hvor den stod, fordi Havnevæsenet ikke fik det Indfald at ta den bort, og fordi ingen indgik med Klage over, at den stod i Vejen for nogen eller noget.`;
const KAREN2 = `«Om jæ sitter her om Natten – kan naa det gjøre naa’e? Aa herregud la mig faa Lov til det, Ungen ska ikke faa skrike. Bare til Madammen kommer – aa go’e Hr. Polleti, bare til Madammen kommer.»

«Men Du fryser jo fordærvet, baade Du og Barne.» Han saa paa hendes usle Klær.

«Her er da alties likere her end ute paa aapne Gata, ser Dere.»`;
const KAREN3 = `De var stendød begge to. […]

«Stakkars Jente, for Jul hun fik,» mumled Konstablen, mens han visked sig i Øjet.

«Men kansje det er bedst, som det er for dem begge to. Vorherre, han har naa vel en Mening med det.»

Han gik ud igjen, trak Døren til og gjorde Krogen fast. Skyndte sig saa paa Stationen for at melde Tildragelsen.

Den første Arbejdsdag efter Julehælgen lod Havnevæsenet det gamle Færgemandshus rive ned og transportere bort. Det skulde ikke staa der og være Tilholdssted for alskens Løsgængere.`;
const INNLEGG = `Da skolene ble slått sammen, lovet kommunen oss én skole. Vi fikk to, i samme rom. [1] Ta en tur i kantina og se: hvite bord ved vinduene, brune ved døra, og elever som sitter der møblene sier at de skal sitte.

Rektor foreslår å bytte ut de brune bordene med hvite. Det koster 41 500 kroner, og det er mye penger. Men spør heller hva det koster å la være. I november svarte 44 av 58 tiendeklassinger at de aldri har spist sammen med noen fra den andre skolen. [2]

Noen vil si at det er urettferdig at bare Botn må gi fra seg bordene sine. Det er en god innvending. Derfor bør alle elleve males i samme farge. [3]

De som kjemper for de brune bordene, lever i fortida. [4] Et bord er et bord.`;
const SVAR = nn(`Eit bord er ikkje berre eit bord

Stein Aase har rett i to ting. Vi sit kvar for oss, og det er ikkje bra. Det er òg rett at det er dyrt å la det halde fram.

Men tala hans viser ikkje det han trur. At 44 av oss aldri har ete saman med nokon frå den andre skulen, fortel at vi ikkje kjenner kvarandre. Det fortel ikkje at det er fargen på borda som er grunnen. Vi sat kvar for oss i gymsalen òg, og der var det ingen bord.

Aase skriv at vi som vil ha dei brune borda, lever i fortida. Eg er femten år. Så mykje fortid har eg ikkje. Eg vil ha dei fordi dei er det einaste vi fekk med oss då dei stengde skulen vår.

Mitt framlegg er gratis: Bland borda. Set eit brunt mellom to kvite, heile vegen bortover. Vi har alt prøvd med eitt. Det gjekk fint.`);
const epoker = () => { const x = a => 20 + (a - 1800) * 2.62, E = [["Romantikk", 1830, 1855, NES10, "før: Europa fra 1790-åra"], ["Realisme", 1870, 1890, GRO10, ""], ["Naturalisme", 1880, 1895, LIL10, ""], ["Nyromantikk", 1890, 1905, NES10, ""], ["Mellomkrigstid", 1918, 1940, BOTN10, ""], ["Modernisme", 1916, 1975, ROD10, ""], ["Samtid", 1980, 2027, GRA10, ""]];
  return ark10(640, 306, [1800, 1850, 1900, 1950, 2000].map(a => p10(`M${x(a)} 34V286`, "none", "var(--ink)", 1, `opacity=".25"`) + t10(x(a), 22, a, { s: 17, v: 600 })).join("") + E.map(([n, a, b, f], i) => { const y = 46 + i * 34, w = (b - a) * 2.62, hoyre = i < 5; return r10(x(a), y, w, 22, f, 4) + t10(hoyre ? x(b) + 8 : x(a) - 8, y + 17, n, { s: 18, a: hoyre ? "start" : "end", v: 600 }); }).join("") + t10(320, 303, "Omtrentlige år for norsk litteratur", { s: 17, v: 500 }), "Omtrentlige perioder i norsk litteratur: " + E.map(e => `${e[0]} ${e[1]} til ${e[2] > 2020 ? "i dag" : e[2]}`).join(", ") + ".", 620); };
// Argumentet som bro: belegg og påstand over vann, hjemmelen under
const bro = (bel, pas, hje) => ark10(640, 262, p10("M0 130Q80 118 160 130T320 130T480 130T640 130V262H0Z", "#d5e5ee") + p10("M0 130Q80 118 160 130T320 130T480 130T640 130", "none", "#7fa9c2", 2.5) + r10(14, 28, 268, 74, "#fffdf6", 6, `stroke="${GRO10}" stroke-width="2.5"`) + r10(358, 28, 268, 74, "#fffdf6", 6, `stroke="${NES10}" stroke-width="2.5"`) + p10("M286 65H346M334 55L348 65L334 75", "none", SV10, 3) + [["Belegg", 148, GRO10, bel], ["Påstand", 492, NES10, pas]].map(([n, x, f, l]) => `<text x="${x}" y="20" font-size="18" font-weight="700" text-anchor="middle" fill="color-mix(in srgb,${f} 74%,var(--ink))">${n}</text>` + l.map((s, i) => `<text x="${x}" y="${58 + i * 24 + (l.length < 2 ? 12 : 0)}" font-size="18" font-weight="500" text-anchor="middle" fill="${SV10}">${escT(s)}</text>`).join("")).join("") + p10("M148 104V168H200M492 104V168H440", "none", ROD10, 2.5, `stroke-dasharray="6 6"`) + r10(200, 148, 240, 92, "#fffdf6", 6, `stroke="${ROD10}" stroke-width="2.5" stroke-dasharray="7 5"`) + `<text x="320" y="172" font-size="17" font-weight="700" text-anchor="middle" fill="${ROD10}">Hjemmel (ofte usagt)</text>` + hje.map((s, i) => `<text x="320" y="${197 + i * 23}" font-size="18" font-weight="500" text-anchor="middle" fill="${SV10}">${escT(s)}</text>`).join(""), `Belegg: ${bel.join(" ")} Påstand: ${pas.join(" ")} Hjemmelen ligger under vann, for den er usagt: ${hje.join(" ")}`, 600);

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Under debatt", f: aapner10(4), laer: ["å kjenne igjen romantikk, realisme og modernisme på mer enn ett trekk", "å lese en realistisk tekst som et innlegg i en debatt", "å undersøke om et debattinnlegg holder, også når du er enig", "å skrive et tilsvar som svarer på det den andre faktisk sa"],
  inn: [`Torsdag 12. november la rektor fram et forslag. De fem brune bordene skulle selges, og fem nye hvite kjøpes inn. Det ville koste 41 500 kroner og gi skolen «et helhetlig uttrykk».

Det var ingen som ropte. Men dagen etter hang det en lapp på hvert av de brune bordene der det sto *Eg er eit bord*, og på et av de hvite sto det *Jeg også*.

Bordet blant de hvite sto der det sto. Fem elever spiste der fast nå, tre fra Nes og to fra Botn, og iblant var det en sjette. Ingen hadde flyttet det tilbake. Ingen visste om de hadde lov.

«Bra», sa Åsne. «Då er vi i 1870-åra.»`],
  del: [
    { navn: "Fossen legges i rør", ferd: ["l10-epoker"], km: "KM14197 KM14194", inn: [
      `Her er tre setninger om den samme fossen:

> Å, du evige foss, hva hvisker du til den som sørger?

> Fossen skal legges i rør. Tre gårder mister beitet, og ingen har spurt dem.

> vann / det faller fortsatt / i meg

Du kan sikkert plassere dem allerede. Den første er romantisk, den andre realistisk og den tredje modernistisk. Fossen er den samme. Det som er byttet ut, er *spørsmålet* forfatteren stiller til den.

En **litterær epoke** er en periode der mange forfattere er opptatt av noe av det samme og skriver på måter som ligner.`,
      { f: epoker(), t: "Epokene overlapper. Ingen forfatter våknet en morgen og fikk beskjed om at romantikken var over." },
      { tab: [["Epoke", "Spør", "Slik merker du det"], ["**Romantikk**", "Hva føler vi, og hvem er vi?", "natur med sjel, lengsel, det nasjonale"], ["**Realisme**", "Hvordan er samfunnet, og hvem går det ut over?", "vanlige folk, penger, yrker, samtaler som ligner på ekte"], ["**Naturalisme**", "Hva bestemmer over oss?", "arv, miljø, fattigdom, ingen utvei, detaljer som er vonde å lese"], ["**Modernisme**", "Hvordan kan man si noe i en verden som er i stykker?", "frie vers, hull, bilder uten forklaring"]] },
      `Nyromantikken og mellomkrigstida kommer du til i kapittel 6.

### Problemer under debatt

I november 1871 holdt den danske kritikeren **Georg Brandes** en forelesning i København. Han sa at litteraturen bare lever hvis den «sætter Problemer under Debat». Mange av leserne ble rasende, og mange av forfatterne gikk rett hjem og gjorde det. **Henrik Ibsen** skrev om ekteskapet, **Alexander Kielland** om skolen og kirka, **Jonas Lie** om familien og **Bjørnstjerne Bjørnson** om næringslivet. De skrev om lærere, konsuler og hushjelper, ikke om konger og hulder. De ville at leseren skulle legge fra seg boka og mene noe.

**Amalie Skram** (1846–1905) gikk lengst. Hun regnes som en av de viktigste **naturalistene** i Norden. En naturalist er en realist som ikke tror at alt kan ordnes med en god samtale. Hvor du er født, hvem du er født av, og hva du har å spise, bestemmer det meste.

### «Karens Jul»

Novellen sto i en dansk avis i desember 1885, like før jul. Den foregår på en kai i Kristiania. Der står det en liten hytte som ingen lenger har bruk for:`,
      { les: "Fra Karens Jul", av: "Amalie Skram, 1885 (her etter utgaven fra 1892)", tekst: KAREN1 },
      `En natt i desember finner en politikonstabel en ung jente der inne. Hun heter Karen, og hun har et nyfødt barn i armene. Hun mistet plassen sin som tjenestejente da hun ble gravid, og nå venter hun på at den gamle arbeidsgiveren, madam Olsen, skal komme tilbake til byen. Konstabelen vil først kaste henne ut:`,
      { les: "Fra Karens Jul", av: "Amalie Skram", tekst: KAREN2 },
      `Hun får lov til å bli til jul. Så blir det tolv kuldegrader. På julaften ser konstabelen henne gjennom ruta. Hun sitter nøyaktig slik hun satt to netter før.`,
      { les: "Slutten på Karens Jul", av: "Amalie Skram", tekst: KAREN3 },
      `Konstabelen er ikke ond. Det er noe av det verste. Han har medlidenhet, han bøyer regelen litt, og han må tørke seg i øyet. Ingen i novellen har gjort noe ulovlig mot henne. Likevel er hun død, og når noe endelig blir gjort, og det skjer raskt, er det *huset* som blir fjernet.`,
      { f: merk10(`Den første Arbejdsdag efter Julehælgen [1] lod Havnevæsenet [2] det gamle Færgemandshus rive ned og transportere bort. Det skulde ikke staa der og være Tilholdssted for alskens Løsgængere. [3]`, ["Så fort går det når noen først vil. I årevis hadde ingen giddet å ta det bort.", "Ikke en person, men en etat. Ingen har skylda.", "Fortelleren sier ikke hva hun mener. Hun låner stemmen til myndighetene, og leseren må svare selv."], { tittel: "De to siste setningene" }) },
      `Les den siste setningen en gang til. *Alskens Løsgængere.* Vi har nettopp møtt en av dem, og hun het Karen. Dette er ironi av det kalde slaget, og hele novellen er bygd for å lande der.`,
      { eks: "Hvordan kan du vise at «Karens Jul» er naturalistisk, uten å ramse opp trekk?", f: null, los: ["**Begynn med spørsmålet epoken stiller:** Hva bestemmer over oss?", "**Finn det i teksten.** Karen velger nesten ingenting. Kulda, pengene, madam Olsens sykdom og havnevesenets regler avgjør.", "**Se på detaljene.** Støvler uten lisser, brødskorper, gasslys. Alt er noe en politimann kunne ha skrevet i en rapport.", "**Se etter det som bryter.** Kanskje smilet i ansiktet hennes til slutt? Det er nesten et eventyr, og leserne kjente *Den lille Pige med Svovlstikkerne* fra førtiårene.", "**Skriv:** «Novellen er naturalistisk fordi Karen ikke har noe valg som kunne ha reddet henne. Selv den vennlige konstabelen kan bare gi henne lov til å fryse.»"] },
      { feil: "Teksten beskriver natur, altså er den romantisk.", rett: "Teksten beskriver natur som føler med mennesket, og det er et romantisk trekk.\n\nNatur finnes i alle epokene. Spør hva naturen *gjør* i teksten: Trøster den, dreper den, eller er den bare der? I «Karens Jul» er været en grunn til at hun dør." },
      { regel: "Slik plasserer du en tekst:\n- Finn **minst to** ulike trekk: ett i innholdet og ett i formen.\n- Spør hva teksten vil: vekke lengsel, vekke debatt eller lage uro?\n- Se på årstallet *etterpå*, som en kontroll.\n- Nevn det som **ikke** passer. Epoker er merkelapper vi har satt på i ettertid.", navn: "Husk" },
      { tenk: "Huset på kaia sto der fordi ingen klaget på det. Hva har det til felles med det brune bordet?", svar: "Begge står på et sted der noen kunne ha fjernet dem, men ingen føler at det er deres ansvar. Begge blir et sted å være for noen som ikke har noen annen plass. Forskjellen er at huset blir revet, og at det på Nesbotn ennå ikke er avgjort. (Finn gjerne andre svar.)" }
    ], oppg: [
      { grad: 1, sp: "Hvilken epoke passer best?\na) En roman om en fabrikkarbeider som mister jobben.\nb) Et dikt der skogen gråter med den forlatte.\nc) Et dikt på ni ord uten tegn og uten forklaring.", svar: "a) Realisme (eller naturalisme, hvis alt er håpløst). b) Romantikk. c) Modernisme." },
      { grad: 2, sp: "Finn to detaljer i utdragene fra «Karens Jul» som viser at teksten vil virke virkelig.", svar: "For eksempel: Karen snakker slik fattige i Kristiania kunne snakke («jæ», «alties likere»). «Havnevæsenet» er en ekte etat. Konstabelen «trak Døren til og gjorde Krogen fast», en liten handling som ikke betyr noe, men som gjør det troverdig." },
      { grad: 3, sp: "Skriv tre korte tekster (30–40 ord hver) om en busstur: én romantisk, én realistisk og én modernistisk.", svar: "Den romantiske har natur som føler med, lengsel og kanskje utrop. Den realistiske har en bestemt person, et yrke, en pris eller et problem. Den modernistiske er oppstykket, har få ord og lar noe være uforklart. Sjekk at det er *spørsmålet* som er ulikt, ikke bare ordene." },
      { grad: 4, sp: "«Vorherre, han har naa vel en Mening med det.» Drøft hva Amalie Skram kan ha ment med å la konstabelen si akkurat dette. Skriv 120–150 ord.", svar: "Et godt svar skiller mellom konstabelen og forfatteren. Han sier det for å trøste seg selv, og kanskje for å slippe å tenke på hva han selv kunne ha gjort. Sammen med de to siste setningene blir det ironisk: Hvis det er Guds mening, trenger ingen å endre noe. Skram vil trolig at leseren skal protestere. Det kan også leses mildere, som en hjelpeløs mann som ikke har andre ord." },
      { grad: 5, sp: "Skriv et avsnitt på omtrent 150 ord der du sammenligner hvordan «Karens Jul» og «Horpa» (kapittel 2) lar en som er død, få siste ord eller ikke. Bruk begrepene *forteller* og *ironi*.", svar: "Et godt svar ser at søsteren i «Horpa» får stemmen sin tilbake og avslører hvem som er skyldig, mens Karen ikke får noen stemme. Siste ord har Havnevesenet. I visa er fortelleren nøytral, men verden er rettferdig. I novellen er fortelleren også nøktern, men bruker ironi: Hun gjengir myndighetenes syn slik at vi ser hvor galt det er. Dermed blir det leseren som må være harpa." }
    ], antall: 1 },
    { navn: "Et bord er et bord", ferd: ["l10-debatt"], km: "KM14186 KM14188", inn: [
      `En uke etter lappene sto det et innlegg i lokalavisa *Fjordnytt*. Stein Aase er far til en elev i 10A.`,
      { f: merk10(INNLEGG, ["Påstanden kommer tidlig, og den er lett å forstå.", "Belegg: et tall med kilde og tid. Men hva viser tallet egentlig?", "Tar opp et motargument og endrer forslaget sitt på grunn av det. Det er sjeldent og bra.", "Her går han fra saken til personene."], { tittel: "Ett bord, én skole", bg: "#fffdf7" }), t: "Innlegg av Stein Aase, Fjordnytt 19. november." },
      `Du skal nå svare på noe annet enn om du er enig. Du skal svare på om innlegget *holder*. Det er to forskjellige spørsmål, og de fleste av oss blander dem hver dag. Er vi enige, leser vi snilt. Er vi uenige, leter vi etter feil til vi finner en.

### Fem spørsmål til et innlegg

**1. Hva er hovedpåstanden?** Bordene i kantina skal ha samme farge. (Legg merke til at det ikke er det samme som rektors forslag.)

**2. Hvordan begrunner han det?** Elevene sitter der møblene deler dem, og da blir de ikke kjent.

**3. Hva er belegget?** 44 av 58 har aldri spist med noen fra den andre skolen. Det er et tall, det er nytt, og vi vet hvem som er spurt. Det er godt belegg for at elevene er delt. Det er dårligere belegg for at det er *fargen på bordene* som deler dem.

**4. Møter han motargumentene?** Ja, ett av dem, og han møter det så godt at han forandrer forslaget. Et annet nevner han ikke: at noen kan bry seg om de brune bordene av gode grunner.

**5. Hva gjør språket?** Åpningen er skarp og litt morsom: «Vi fikk to, i samme rom.» Slutten er også skarp, men da er det rettet mot folk og ikke mot forslaget. «De lever i fortida» er ikke et svar på noe de har sagt.`,
      { tab: [["Styrker", "Svakheter"], ["Klar påstand tidlig", "Tallet viser *at*, ikke *hvorfor*"], ["Tall med kilde", "«Møblene sier» er et bilde, ikke en årsak"], ["Tar en innvending på alvor", "Går på person til slutt"], ["Et konkret forslag", "Sier ikke hva maling koster"]] },
      `Innlegget er altså godt et stykke på vei. Du kan mene at han har rett om bordene, og likevel si at slutten svekker ham. Du kan mene at han tar feil, og likevel si at det tredje avsnittet er forbilledlig.

### Hvem skriver, og i hvilken avis?

En leser som vil forstå et innlegg, ser også på hvem som har skrevet det, og hvor. Aase er forelder. Det gir ham en grunn til å bry seg, og det er ikke noe galt med det. Hadde han solgt bord, ville det vært annerledes, og da burde det ha stått. Et innlegg i en avis er lest av en redaktør som har ansvaret for det som står der. Et innlegg i en kommentartråd er det ofte ingen som har lest før deg.

Det betyr også noe hva slags tekst det er. I en avis kan den samme saken stå som **nyhet** (hva har skjedd?), **leder** (hva mener avisa?), **kommentar** (hva mener en journalist?) og **debattinnlegg** (hva mener en leser?). Når noen deler et utklipp av en overskrift, forsvinner den forskjellen fort.`,
      { eks: "Undersøk avsnittet slik en kritisk leser ville gjort:\n\n«Alle vet at elever på små skoler har det bedre. Naboens sønn gikk på en liten skole, og han er lege nå. De som la ned Botn skule, har tydeligvis aldri satt sin fot i et klasserom.»", f: null, los: ["**Påstand:** Små skoler er bedre for elevene.", "**Belegg:** Én sønn av én nabo. Vi vet ikke om han ble lege på grunn av skolen eller på tross av den.", "**«Alle vet»** er ikke et belegg. Det er en måte å si at man ikke har noe.", "**Siste setning** handler om politikerne og ikke om saken, og ordet *tydeligvis* later som det er bevist.", "**Dom:** Påstanden *kan* være riktig. Men ingenting i avsnittet hjelper oss med å finne ut av det."] },
      { feil: "Innlegget er dårlig, for jeg er uenig i det.", rett: "Innlegget er dårlig begrunnet, for tallene viser ikke det skribenten sier at de viser.\n\nDet går an å være enig i et dårlig innlegg og uenig i et godt. Prøv å finne den største svakheten i et innlegg du *liker*. Det er den beste øvelsen som finnes." },
      { regel: "Når du vurderer et debattinnlegg:\n- Skill mellom **er jeg enig?** og **holder det?**\n- Hva viser belegget, og hva viser det *ikke*?\n- Hvilket motargument er det største, og er det med?\n- Er språket rettet mot saken eller mot personene?\n- Hvem skriver, hvor, og hva har de å vinne på det?", navn: "Husk" },
      { snakk: "Finn et innlegg der dere er uenige om saken. Bli enige om hva som er det sterkeste punktet i det. Hvor lang tid tok det?" }
    ], oppg: [
      { grad: 1, sp: "Påstand, belegg eller motargument?\na) «Bordene bør males.»\nb) «44 av 58 har aldri spist sammen med noen fra den andre skolen.»\nc) «Noen vil si at det er urettferdig.»", svar: "a) Påstand. b) Belegg. c) Motargument (som skribenten selv tar opp)." },
      { grad: 2, sp: "Finn det svakeste leddet: «Kantina er bråkete. Jeg målte den til 78 desibel på onsdag. Derfor må tiendeklassingene spise ute.»", svar: "Målingen er fin, men den ble gjort én dag og viser ikke *hvem* som bråker. Det finnes heller ingen begrunnelse for at akkurat tiendeklassingene må ut, eller for at dette er den beste løsningen." },
      { grad: 3, sp: "Skriv om den siste delen av Aases innlegg («De som kjemper …») slik at den er like tydelig, men retter seg mot saken.", svar: "For eksempel: «Jeg skjønner at de brune bordene betyr noe for dem som har vokst opp med dem. Men vi skal lage en skole for dem som begynner neste år, og de har ingen minner fra Botn.» Da er standpunktet det samme, og motstanderen er tatt på alvor." },
      { grad: 4, sp: "Finn et debattinnlegg i en avis på nettet. Svar på de fem spørsmålene, og skriv en samlet vurdering på 100 ord. Du skal ikke røpe om du er enig.", svar: "Svaret avhenger av innlegget. Et godt svar siterer hovedpåstanden, sier nøyaktig hva belegget viser, og nevner det viktigste motargumentet som *mangler*. La en annen lese vurderingen og gjette hva du mener. Klarer de det ikke, har du lykkes." },
      { grad: 5, sp: "Skriv et innlegg på 180–220 ord for et standpunkt du er *uenig* i. Bruk belegg som er sant, og svar på et motargument. Skriv så tre linjer: Hva var det beste argumentet du fant? Har det gjort noe med det du mener?", svar: "Et godt svar er ikke en parodi. Det skal kunne overbevise noen. Mange oppdager at det finnes minst ett argument på den andre siden som de ikke har noe godt svar på. Det er ikke farlig. Det er der neste diskusjon bør begynne." }
    ], antall: 1 },
    { navn: "Det som ligger under vann", ferd: ["s10-debatt"], km: "KM14186 KM14188 KM14192", inn: [
      `Hodan leste innlegget mens hun spiste, og svaret sto i avisa uka etter. Hun hadde skrevet det på nynorsk, og hun fikk trykt alt, også overskriften.`,
      { les: "Fjordnytt 26. november", av: "Hodan Warsame, 10B", tekst: SVAR },
      `Et **tilsvar** er et svar på noe en annen har skrevet. Dette er kort, høflig og nokså vanskelig å svare på. Hvordan er det laget?

### Påstand, belegg og hjemmel

Et argument har en **påstand** (det du mener) og et **belegg** (det du bygger på). Fra niende trinn kjenner du også det tredje leddet, **hjemmelen**. Det er regelen som gjør at belegget støtter påstanden. Den er som regel usagt, og da ligger den under vann, der den gjør størst skade.`,
      { f: bro(["44 av 58 har aldri", "spist sammen."], ["Bordene må få", "samme farge."], ["Folk setter seg", "etter farge."]), t: "Argumentet til Stein Aase. Han har ikke sagt den nederste delen høyt." },
      `Hodan angriper verken tallet eller påstanden. Hun dykker. *Stemmer det at folk setter seg etter farge?* Så viser hun til gymsalen, der de satt delt uten et eneste bord. Da ryker broen, og hun har ikke måttet si et vondt ord om noen av pilarene.

Slik gjør du det samme: Sett ordet *for* mellom belegget og påstanden, og fullfør setningen. «44 av 58 har aldri spist sammen. Derfor må bordene ha samme farge, *for* …» Det du må skrive for å få setningen til å henge sammen, er hjemmelen. Er du uenig med noen, er det ofte der uenigheten bor.

### Fire trekk i et godt tilsvar`,
      { tab: [["Trekk", "Hos Hodan"], ["**1. Gi rett** der den andre har rett", "«Vi sit kvar for oss, og det er ikkje bra.»"], ["**2. Gjengi** motparten riktig", "Hun bruker hans tall og hans ord."], ["**3. Finn det punktet** der det svikter", "«Det fortel ikkje at det er fargen …»"], ["**4. Kom med noe eget**", "«Mitt framlegg er gratis: Bland borda.»"]] },
      `Det første trekket kjennes som å tape. Det er omvendt. Den som innrømmer noe, blir trodd på resten. Det kalles å bygge **etos**, og det koster ingenting når den andre faktisk har rett.

### Feller som lokker når du er sint

Når man er oppgitt, er det visse grep som ligger øverst i skuffen. De ser ut som argumenter, men de er **tankefeil**, og en våken leser legger merke til dem. I kapittel 7 lærer du å avsløre flere. Her er de tre du oftest kommer til å gjøre selv:

- **Personangrep:** Du går på mannen og ikke på ballen. «Aase har sikkert ikke spist i en kantine på førti år.»
- **Stråmann:** Du svarer på noe dummere enn det som ble sagt. «Så Aase vil at alle elever skal være like.» Det skrev han ikke.
- **Falskt valg:** Du later som det bare finnes to muligheter. «Enten beholder vi bordene, eller så sletter vi Botn fra kartet.»

Hodan har ett sted der hun kunne ha gått i den første fella: «Aase skriv at vi som vil ha dei brune borda, lever i fortida.» Hun kunne ha svart med samme mynt. I stedet svarer hun med et tall: «Eg er femten år. Så mykje fortid har eg ikkje.»`,
      { eks: "Skriv et tilsvar til dette: «Mobilforbudet på skolen må bort. Uten mobil kan vi ikke ringe hjem hvis noe skjer.»", f: null, los: ["**Gi rett:** Det er viktig å kunne få tak i noen hjemme når det haster.", "**Finn hjemmelen:** «*for* mobilen er den eneste måten å ringe hjem på.» Stemmer det?", "**Der svikter det:** Skolen har telefon, og alle lærerne har mobil.", "**Kom med noe eget:** Skriv opp på døra til hvert klasserom hvem man går til for å ringe.", "**Tilsvaret:** «Det er riktig at vi må kunne nå noen hjemme når noe skjer. Men da trenger vi *en* telefon, ikke 58. Kontoret har to. Heng nummeret og romnummeret på hver klasseromsdør, så vet også sjetteklassingene hvor de skal gå.»", "Legg merke til at tilsvaret ikke har løst hele mobilsaken. Det har svart på det ene argumentet, og det er alt et tilsvar skal gjøre."] },
      { feil: "Dette er en stråmann, altså har jeg rett.", rett: "Dette er en stråmann. Det jeg faktisk mener, er at bordene kan blandes.\n\nAt den andre har argumentert dårlig, beviser ikke at påstanden er gal. Den kan være riktig av en annen grunn. Pek på feilen, og gå tilbake til saken." },
      { regel: "Slik skriver du et tilsvar:\n1. Gi rett i det som stemmer.\n2. Gjengi motparten slik at de selv ville nikket.\n3. Finn hjemmelen. Svar på *den*.\n4. Kom med et forslag eller et bedre spørsmål.\n5. Les gjennom før du sender: Hadde du sagt dette til noen som satt ved samme bord?", navn: "Husk" },
      `### Utkast 4

Iben skrev det fjerde utkastet som en realist. Problemet skulle fram, og noen skulle få høre det. Det ble 342 ord om budsjetter, kommunestyret og trekken fra døra. Et sted midt i kom dette:`,
      { f: merk10(`I juni i fjor vedtok kommunestyret at to skoler skulle bli én. De behandlet saken i 40 minutter. Papirene var på 112 sider, og de handlet om buss, tak, ventilasjon og strøm. Kommunen slo sammen to skoler og glemte bordene. [1] Det var det første *vi* la merke til, og det siste noen andre tenkte på. [2]`, ["En hel sak i én setning. To verb, den ene handlingen stor og den andre liten.", "Riktig, men setningen før hadde alt sagt det."], { tittel: "Fra utkast 4" }) },
      { f: igjen10(4) },
      { gjor: "**Din setning nr. 4.** Hva er *problemet* i rommet du skal tale i, det alle vet, men ingen sier? Skriv et utkast som setter det under debatt. Ta vare på den setningen som sier det uten å skylde på noen." }
    ], oppg: [
      { grad: 1, sp: "Hvilken tankefeil er dette?\na) «Du kan ikke mene noe om skolemat, du som spiser chips til frokost.»\nb) «Enten får vi lengre friminutt, eller så blir alle syke.»\nc) «Så du mener at vi bare skal gi opp skolen, du.»", svar: "a) Personangrep. b) Falskt valg. c) Stråmann (hvis den andre ikke har sagt noe slikt)." },
      { grad: 2, sp: "Finn hjemmelen i argumentene:\na) «Hun har vært statsråd i ti år, så hun vet hva hun snakker om.»\nb) «Boka er solgt i 100 000 eksemplarer, så den må være god.»", svar: "a) Den som har hatt en jobb lenge, har kunnskap om den. (Ofte rimelig, men ikke alltid.) b) Det mange kjøper, er godt. (Tvilsomt: Det kan være godt markedsført.)" },
      { grad: 3, sp: "Skriv den første setningen i et tilsvar til påstanden «Lekser er bortkastet tid», slik at du gir den andre rett i noe, men ikke i alt.", svar: "For eksempel: «Det er riktig at mange lekser er bortkastet, særlig når ingen ser på dem etterpå.» Ordene *mange* og *særlig når* gjør at du har innrømmet noe sant, og samtidig beholdt din egen sak." },
      { grad: 4, sp: "Skriv et tilsvar til Hodan på 120–150 ord, fra en som *ikke* vil blande bordene. Følg de fem punktene i regelen.", svar: "Et godt svar gir henne rett i at fargen ikke er årsaken, og kanskje i at forslaget er gratis. Så peker det på noe hun ikke har svart på: «Det gikk fint med ett» er bare ett forsøk, og kanskje gikk det fint fordi de som satte seg der, hadde lyst. Forslaget kan være å prøve i tre uker og telle. Det skal være mulig å lese høyt for Hodan." },
      { grad: 5, sp: "Hent fram en diskusjon du har vært i, på nett eller hjemme. Skriv opp det beste argumentet til den andre slik at de selv ville vært fornøyd. Finn hjemmelen, og skriv et tilsvar på 150–200 ord. Avslutt med å svare: Hva var dere *egentlig* uenige om?", svar: "Et godt svar viser at uenigheten ofte handler om noe annet enn den så ut til. En krangel om leggetid kan handle om hvem som bestemmer. En krangel om en kamp kan handle om hva som er rettferdig. Når hjemmelen er skrevet ut, kan man oppdage at man er enige om fakta, men vekter ting ulikt." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14197 KM14192 KM14186", inn: [
      `**Henrik Ibsen** ga ut *En folkefiende* i 1882. Badelege Stockmann har oppdaget at vannet i byens nye kurbad er forgiftet. Han har målinger, og han har rett. Men badet er det byen skal leve av, og broren hans, byfogden, vil ha det til å tie. Ingen avis tør å trykke det. Da kaller doktoren inn til folkemøte. Han skal tale om vannet, men det gjør han ikke:`,
      { les: "Fra En folkefiende, fjerde akt", av: "Henrik Ibsen, 1882", dikt: true, tekst: `HOVSTAD: Flertallet har altid retten på sin side.

BILLING: Og det har sandheden også; gud døde mig!

DOKTOR STOCKMANN: Flertallet har aldrig retten på sin side. Aldrig, siger jeg! Det er en af disse samfundsløgne, som en fri, tænkende mand må gøre oprør imod. Hvem er det, som udgør flertallet af beboerne i et land? Er det de kloge folk, eller er det de dumme? Jeg tænker, vi får være enige om, at dumme mennesker er tilstede i en ganske forskrækkelig overvældende majoritet rundt omkring på den hele vide jord. […]

(Larm og skrig.)

DOKTOR STOCKMANN: Ja, ja; I kan nok overskrige mig; men I kan ikke modsige mig. Flertallet har magten – desværre –; men retten har det ikke.` },
      { f: bro(["Vannet er", "forgiftet. (målt)"], ["Badet må", "stenges."], ["Folks helse veier", "tyngre enn penger."]), t: "Talen doktoren kunne ha holdt." },
      `Når møtet er over, har forsamlingen stemt over ham. De kaller ham en folkefiende. Vannet er like giftig som før.

Sammenlign figuren med replikkene. I figuren er det tre ledd, og hvert av dem er noe en hotelleier kan ta stilling til. I replikkene er ingen av de tre med. Doktoren har byttet ut spørsmålet *Er vannet giftig?* med spørsmålet *Hvem er de dumme?*, og det første har han målt svaret på. Det andre har han ikke annet enn sinne å bygge på.

### En som har rett, og taper

Det er lett å se hvem Ibsen har gitt fakta til. Men stykket er ikke så enkelt at doktoren er helten og de andre er dumme. Spør som en retoriker: Hva var situasjonen? Hvem satt i salen? Hva trengte han å få dem til å gjøre?

Han trengte flertallet, og han brukte talen på å fornærme det.

I et skriftlig svar er det nettopp slike spenninger du skal lete etter. *Han har rett i saken og tar feil i situasjonen* er en påstand det går an å bygge en hel tekst på. *Han er modig* er det ikke, for der er det ingenting igjen å undersøke.

### Pass på hvem som mener hva

Doktor Stockmann mener at flertallet aldri har rett. Det betyr ikke at Ibsen mente det, og heller ikke at stykket mener det. En dramatiker kan la en person si noe sant på en måte som er helt gal. Skriv derfor *doktoren hevder*, ikke *Ibsen hevder*, når det er en replikk du viser til. Hva stykket som helhet sier, kan du først mene noe om når du har sett hvordan det går med ham.

Det samme gjelder tekster fra i dag. En rapper som sier *jeg*, en komiker som later som, en fortelling med en ufyselig hovedperson: Spør alltid om det er forfatteren som snakker, eller noen forfatteren har funnet på.`
    ], oppg: [
      { grad: 1, sp: "Hvilken tankefeil gjør Hovstad når han sier «Flertallet har altid retten på sin side»? Og hvilken feil gjør doktoren når han svarer «aldrig»?", svar: "Hovstad mener at noe er riktig *fordi* mange mener det. Doktoren gjør den samme feilen med motsatt fortegn: At mange mener noe, beviser heller ikke at det er galt. Begge blander sammen antall og sannhet." },
      { grad: 2, sp: "Forklar etos, logos og patos i dette utdraget. Hvilken av dem ødelegger han for seg selv?", svar: "Etos: Han er lege og har målinger, men han kaller tilhørerne dumme, og da mister han tilliten. Logos: Han stiller spørsmål som skal lede til en slutning, men sier ikke noe om vannet. Patos: Han er sint, og de blir sinte. Det er etosen han ødelegger mest, for den kunne ha båret resten." },
      { grad: 3, sp: "Hva er realistisk ved *En folkefiende*? Finn to ulike trekk.", svar: "For eksempel: Handlingen gjelder et samfunnsproblem (forurensning mot penger, en presse som ikke tør). Personene har vanlige yrker, som lege, byfogd og redaktør. Replikkene ligner på tale, med banning og avbrytelser. Stykket setter et problem under debatt uten å løse det." },
      { grad: 4, sp: "Skriv talen doktoren burde ha holdt, på 120–150 ord. Bruk broen i figuren. Tilhørerne eier hoteller og butikker.", svar: "Et godt svar begynner der tilhørerne er: De er redde for pengene sine. Det gir dem rett i at stenging koster, legger fram målingen kort og sier hjemmelen høyt. Det har gjerne ett bilde (en gjest som blir syk) og et forslag de kan si ja til, for eksempel å legge om rørene i vinter. Ingen blir kalt dumme." },
      { grad: 5, sp: "«Den stærkeste mand i verden, det er han, som står mest alene», sier doktoren helt til slutt i stykket. Drøft om stykket gir ham rett. Skriv 200–250 ord og bruk både sak og situasjon.", svar: "Svaret kan gå begge veier. For: Han har rett om vannet, han lar seg ikke kjøpe, og uten slike folk hadde ingen fått vite noe. Mot: Badet er fortsatt åpent, familien lider, og alene får han ikke stengt noe. Et godt svar nevner at han sier det i en stue med familien rundt seg, så han står ikke helt alene, og skiller mellom hva doktoren mener, og hva publikum har sett." }
    ] }
  ],
  sam: ["En epoke stiller sitt eget spørsmål. Finn det, så finner du trekkene.", "Realistene satte problemer under debatt. Naturalistene spurte hva som bestemmer over oss.", "Skill mellom *er jeg enig?* og *holder det?*", "Hjemmelen ligger under vann. Sett inn *for*, så kommer den opp.", "Et godt tilsvar gir rett først og svarer på det som faktisk ble sagt.", "Man kan ha rett i saken og ta feil i situasjonen."],
  samf: saaLangt10(4) }
]];
}
