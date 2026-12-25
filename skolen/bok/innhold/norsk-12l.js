/* Norsk VG2, kapittel 12: bearbeiding, eget arbeid og svaret på det store spørsmålet (s12-respons, s12-aktiv, s12-tegn, s12-fri). Se merknaden øverst i norsk-12.js. */
{
const { SV12, ARK12, KANT12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, p12, r12, c12, t12, ark12, merk12, lag12, funn12, tid12, merket12 } = BOKER["norsk-12"].v;

/* Pyramiden: rekkefølgen når du bearbeider */
const rekke12 = ark12(640, 262, [["1 Innhold", "Svarer teksten på oppgaven?", 20, 600, ROD12], ["2 Struktur", "Står avsnittene i riktig rekkefølge?", 60, 520, OKER12], ["3 Kilder og sitater", "Kan leseren finne dem igjen?", 100, 440, GRO12], ["4 Språk", "Setninger, tegn, skriveregler", 140, 360, BLA12]].map(([a, b, x, w, f], i) => r12(x, 8 + i * 61, w, 54, f, 6) + t12(320, 30 + i * 61, a, { s: 19, f: "#fff", v: 700 }) + t12(320, 51 + i * 61, b, { s: 17, f: "#fff" })).join(""), "Fire nivåer ovenfra og ned: innhold, struktur, kilder og sitater, språk.", 580);

/* Et tegn med plass til to helsetninger, og ett med plass til en liste */
const tegn12 = ark12(640, 214, [[":", "Kolon", "Nå kommer det.", 20, OKER12], [";", "Semikolon", "To hører sammen.", 226, BLA12], ["–", "Tankestrek", "Vent litt.", 432, ROD12]].map(([a, b, c, x, f]) => r12(x, 14, 188, 184, "none", 8, `stroke="${f}" stroke-width="3"`) + t12(x + 94, 98, a, { s: 84, v: 700, f }) + t12(x + 94, 146, b, { s: 20, v: 700 }) + t12(x + 94, 174, c, { s: 17.5 })).join(""), "Tre tegn. Kolon: Nå kommer det. Semikolon: To som hører sammen. Tankestrek: Vent litt.", 580);

/* Hva skjedde med tekstene? To akser */
const skjebne12 = ark12(640, 372, p12("M96 30V318H626", "none", "currentColor", 2.5) + t12(362, 352, "Hvor viktig noen syntes teksten var", { s: 18, v: 700 }) + `<g transform="translate(34 174) rotate(-90)">${t12(0, 0, "Hvor mye vi har igjen", { s: 18, v: 700 })}</g>` + t12(110, 340, "lite", { s: 16, a: "start" }) + t12(622, 340, "svært", { s: 16, a: "end" }) +
  [["Gyda-pinnen", 150, 66, GRO12, "start"], ["Klager mot Anne", 330, 104, ROD12, "start"], ["Thranes navnelister", 208, 150, ROD12, "start"], ["Bylova", 508, 62, BLA12, "start"], ["Kringla", 500, 282, GRA12, "start"], ["Annes egne ord", 236, 250, ROD12, "start"], ["Pinnene ingen fant", 126, 296, GRO12, "start"]].map(([a, x, y, f]) => c12(x, y, 9, f) + t12(x + 15, y + 6, a, { s: 17.5, a: "start" })).join(""), "Et diagram over hvor viktig noen syntes teksten var, og hvor mye vi har igjen. Gyda-pinnen var lite viktig og kan leses ennå. Kringla var svært viktig og er nesten borte.", 600);

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Det øverste laget", f: lag12(12), laer: ["å gi tilbakemeldinger noen kan bruke, og å bruke dem du får", "å skrive aktivt, og å vite når passiv er riktig", "å bruke tegn til å styre leseren", "å vurdere og fullføre din egen fagartikkel", "hvem som fikk skrive, og hvorfor vi kan lese det ennå"],
  inn: [`Gravde noen seg ned gjennom denne boka, ville de finne en pinne nederst. Over den ligger skinnbøker, viser, dagboka til en lærer, en komedie, en baker, et opprop, en brudebåt og to ordbøker. Øverst ligger det du skriver.

Her er det siste funnkortet. Det er ikke fylt ut.`,
    { f: funn12(12, "Teksten din", [["Skrevet", "i år"], ["Av", "deg"], ["Til", "en leser du kjenner, og kanskje noen du aldri får møte"], ["Språk", "bokmål eller nynorsk"], ["Veien hit", "vet vi ikke ennå"]]) },
    `Dette kapitlet handler om å gjøre en tekst ferdig. Til slutt henter du fram lista med «Veien hit» fra de elleve andre funnkortene. Da får du svaret boka har skyldt deg siden kapittel 1.`],
  del: [
    { navn: "Fra utkast til artikkel", ferd: ["s12-respons"], km: "KM14221 KM14219", inn: [
      `Få av tekstene i denne boka ble ferdige i første forsøk. Wergeland skrev om sitt lengste dikt mens han lå dødssyk, femten år etter at det først kom ut. Forskjellen på et utkast og en ferdig tekst er sjelden talent. Den er at noen har lest utkastet og sagt noe nyttig om det.

### En god tilbakemelding har tre deler

Den peker på et *sted* i teksten, sier hva som *skjer med leseren* der, og foreslår gjerne et *neste steg*.`,
      { tab: [["Vag", "Nyttig"], ["Bra jobba!", "Åpningen fungerer: Jeg ville vite hvem Gyda var."], ["Litt rotete.", "I avsnitt 3 går du fra pinnen til Hansaen og tilbake igjen. Jeg mistet tråden. Kan Hansaen strykes?"], ["Du må drøfte mer.", "Du skriver at pinnen var fra en ektefelle. Hva sier de som tror noe annet?"], ["Dårlig språk.", "Den første setningen er på 31 ord. Prøv å dele den ved «og»."]] },
      `Ros er også en tilbakemelding, og den skal være like presis som kritikken. Skriver du at en overgang er god *fordi* den gjentar ordet fra forrige avsnitt, vet skribenten hva som kan gjøres igjen.

### Først det store

Tilbakemeldinger kommer i vilkårlig rekkefølge. Bruk dem ikke i den rekkefølgen. Det er bortkastet å flytte et komma i et avsnitt du skal stryke.`,
      { f: rekke12, t: "Begynn øverst. Gå ikke videre før nivået over er på plass." },
      `### Et utkast

Oppgaven var: *Skriv en fagartikkel der du gjør rede for hva Gyda-pinnen kan fortelle om skriftbruk i Bergen omkring 1200, og drøft hvor langt tolkningen kan gå.* Edvin leverte dette utkastet og fikk fem kommentarer i margen.`,
      { f: merk12(`Middelalderen varte i Norge fra ca. 1050 til 1537, og på den tida var Bergen en stor by med mange kirker og kongsgård, og der fant arkeologene på 1950-tallet en pinne. [1]

På pinnen står det «Gyda sier at du skal gå hjem». Gyda var lei av at mannen satt på vertshuset, og derfor sendte hun en beskjed. [2] Dette viser at kvinner i Bergen kunne skrive. [3]

Man fant også andre pinner. En er et eiermerke og en er en bønn om god vind. Det viser at runer ble brukt til mye forskjellig. [4]

Det er ikke lett å vite alt om en pinne som er så gammel. Men den er veldig spennende, og det blir gjort en tolkning av den av mange. [5]`, ["Jeg må vente i to linjer på det artikkelen handler om. Begynn med pinnen?", "Hvor står det at mannen var på vertshus? Jeg ble usikker på hva du vet, og hva du tror.", "Kan det ha vært noen andre som ristet for henne? Da faller konklusjonen.", "Dette er det beste avsnittet! Du har eksempler. Kan du si hva de har til felles?", "Her venter jeg på drøftingen oppgaven ber om. Hvem er «mange»?"], { tittel: "Utkast 1: Gyda-pinnen" }) },
      `### Hva gjør man med fem kommentarer?

Edvin setter dem i rekkefølge etter nivå. Ved siden av skriver han *problemet* leseren har oppdaget. Det er ikke alltid det samme som forslaget.`,
      { tab: [["Kommentar", "Problemet", "Det jeg gjør"], ["5, innhold", "Oppgaven er ikke besvart", "Skriver et helt nytt drøftingsavsnitt"], ["2 og 3, innhold", "Gjetning står som fakta", "Skiller mellom det pinnen sier og det vi tror"], ["1, struktur", "Leseren må vente", "Flytter pinnen først, stryker årstallene"], ["4, innhold", "Eksempler uten poeng", "Legger til én setning om hva de viser"], ["5, språk", "Passiv uten person", "Navngir forskeren"]] },
      { les: "En beskjed på en kvist", av: "Utkast 2, skrevet for boka", tekst: `«Gyda sier at du skal gå hjem», står det med runer på en kvist fra Bryggen i Bergen. Den er kanskje åtte hundre år gammel, og den ligner en tekstmelding så mye at det er fristende å lese den som en. Denne artikkelen undersøker hva kvisten kan fortelle om hvordan folk brukte skrift, og hvor tolkningen må stoppe.

Innskriften viser først og fremst at skrift kunne brukes til små ting. Teksten har ingen høytidelig hilsen og ingen forklaring. Den nevner heller ikke hvem «du» er. Det tyder på at mottakeren visste det, og at avsender og mottaker levde tett på hverandre. Den som sendte pinnen, regnet dessuten med at noen i nærheten kunne lese den.

Flere funn fra samme sted peker i samme retning. «Øystein eier meg» er et eiermerke, og «Gud gi oss bør» er en bønn om medvind. Felles for dem er at de gjør en jobb i hverdagen. Runene hørte altså til både på kirkevegger og på varer som skulle om bord.

Hvor langt kan vi gå? Mange ser for seg en kone som henter mannen sin fra vertshuset. Pinnen sier ingenting om verken ekteskap eller øl. Også spørsmålet om hvem som skrev, er åpent. Man kan mene at Gyda fikk hjelp, siden hun omtales i tredje person. Runeforskeren Kristel Zilmer peker imidlertid på at mange ristere skrev om seg selv på den måten. Vi kan derfor ikke slutte at Gyda *ikke* skrev selv, men heller ikke at hun gjorde det.

Det sikreste kvisten forteller, er at noen i Bergen omkring 1200 fant det naturlig å skrive en beskjed på seks ord. Alt det andre er det vi som legger til. Det gjør ikke fortellingene våre verdiløse, men de handler mer om oss enn om Gyda.

**Kilder:** Kvist fra Bryggen, N B149. Kapittel 1 i denne boka, med Zilmers lesning av innskriften.` },
      `### Det Edvin ikke fulgte

Den ene medeleven skrev også: «Ta med mer om Hansaen, det er kult.» Edvin lot være. Hansatida begynte lenge etter pinnen, og opplysningen svarte ikke på oppgaven. Det er skribenten som bestemmer. Men still deg alltid spørsmålet først: *Hvilket problem har leseren oppdaget?* Kanskje kjedet leseren seg der. Da er problemet ekte, selv om forslaget er dårlig.

Legg også merke til hva utkast 2 beholdt. Avsnittet om de andre pinnene er nesten som før, for det var godt. Å bearbeide er ikke å skrive alt på nytt.`,
      { gjor: `Hent planen din fra kapittel 7 og skriv et utkast på 400–600 ord om den gamle teksten din. Bytt med en medelev. Hver leser gir nøyaktig tre kommentarer: ett sted som virker, ett sted der du mistet tråden, og ett spørsmål du sitter igjen med. Lag så tabellen over, og velg selv hva du følger.`, navn: "Din egen tekst: utkast og tre kommentarer" }
    ], oppg: [
      { grad: 2, sp: `Gjør kommentaren nyttig: *Konklusjonen er dårlig.*`, svar: `Den må peke på et sted, si hva som skjer med leseren, og helst foreslå noe. For eksempel: «Den siste setningen sier at temaet er spennende. Jeg vet fortsatt ikke hva du har kommet fram til. Kan du svare på spørsmålet fra innledningen med én setning?»` },
      { grad: 3, sp: `Finn to steder i utkast 2 der Edvin har dempet en påstand fra utkast 1. Hvilke ord gjør jobben?`, svar: `Utkast 1: «Gyda var lei av at mannen satt på vertshuset.» Utkast 2: «Mange ser for seg …», «Pinnen sier ingenting om …». Utkast 1: «kvinner i Bergen kunne skrive.» Utkast 2: «Vi kan derfor ikke slutte …, men heller ikke …». Også «Det tyder på» og «det sikreste» demper eller graderer.` },
      { grad: 4, sp: `Skriv tre tilbakemeldinger til *utkast 2*. Én skal være ros med begrunnelse, og én skal gjelde strukturen.`, svar: `Ros: «Fjerde avsnitt begynner med et spørsmål, og da vet jeg at drøftingen kommer.» Struktur: «Tredje avsnitt nevner to andre pinner, men du kommer ikke tilbake til dem i konklusjonen. Kan de støtte det sikreste punktet ditt?» Innhold: «Du sier at de levde tett på hverandre. Er det den eneste forklaringen på at teksten er så kort?»` },
      { grad: 5, sp: `Drøft på 200–250 ord: *Bør en skribent følge flertallet når tre lesere mener det samme?*`, svar: `For: Når tre uavhengige lesere snubler på samme sted, er det trolig noe i teksten og ikke i leseren. Mot: Lesere kan være enige om å ønske seg det vante, og skribenten kan ville noe annet, slik Holberg og Wessel gjorde narr av smaken i sin tid. En rimelig løsning er å ta problemet på alvor hver gang, men å velge løsningen selv.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Hvem gjorde det?", ferd: ["s12-aktiv"], km: "KM14221 KM14222", inn: [
      `*Bryggen brant.* Setningen er grei, for brann er noe som skjer. Men skriver en etat at *det ble gjort feil*, bør du spørre hvem som gjorde dem.

Forskjellen ligger i verbet. I en *aktiv* setning er den som handler, subjekt. I en *passiv* setning er det den eller det som blir utsatt for handlingen, som er subjekt.`,
      { tab: [["Form", "Eksempel", "Hvem handler?"], ["Aktiv", "Myndighetene samlet inn navnelistene.", "myndighetene"], ["Bli-passiv", "Navnelistene ble samlet inn av myndighetene.", "myndighetene, men sist"], ["Bli-passiv uten *av*", "Navnelistene ble samlet inn.", "sies ikke"], ["S-passiv", "Navnelistene oppbevares i Riksarkivet.", "sies ikke"]] },
      `*Bli-passiv* brukes gjerne om en enkelt hendelse. *S-passiv* brukes mest om det som vanligvis skjer, og i regler: *Kildene føres opp til slutt.*

### Når passiv er riktig

Passiv har fått et dårligere rykte enn den fortjener. Den er nyttig i tre tilfeller:

- **Vi vet ikke hvem som handlet:** *Pinnen ble kastet en gang på 1200-tallet.*
- **Det er uviktig hvem som handlet:** *Diktet ble trykt i 1784.*
- **Det vi skriver om, er den som ble utsatt for noe:** *Anne Pedersdotter ble dømt til døden i 1590.* Her skal hun stå først, for avsnittet handler om henne.

Passiv er *galt* når den skjuler et ansvar leseren har krav på å få vite om. Tenk på pressemeldingen i kapittel 7, der hyggelige setninger flyttet skylda fra noen til en annen. Setningen *Det ble besluttet å gå videre med en annen løsning* har ingen avsender. Den har noen som håper at du ikke spør.`,
      { f: merket12([["*Feil ble begått*, og rutinene *vil bli gjennomgått*.", "Skjuler hvem", ROD12], ["Håndskriftet *ble skadet* i brannen i 1728.", "Passer", GRO12], ["*Det ble ropt* noe stygt etter henne.", "Skjuler hvem", ROD12], ["Kildene *føres opp* til slutt.", "Passer", GRO12]]), t: "Samme grammatikk, ulik virkning. Spør: Har leseren bruk for å vite hvem?" },
      `### Substantivsyken

Den andre måten å gjemme en person på er å gjøre verbet om til et substantiv. *Å undersøke* blir *en undersøkelse*, *å kritisere* blir *en kritikk*, og så trenger man et nytt og blodfattig verb til å bære dem: *foreta, gi uttrykk for, være preget av*. Dette kalles gjerne *substantivsyke*. Den er smittsom og sprer seg i skoletekster fordi den ser faglig ut.`,
      { eks: `Gjør avsnittet friskt: *I diktet finnes det en skildring av havet. Bruken av gjentakelser fører til en forsterking av uroen hos leseren, og det gis uttrykk for en kritikk av rederen.*`, los: [
        `**Finn substantivene som egentlig er verb.** *Skildring* (skildre), *bruk* (bruke), *gjentakelse* (gjenta), *forsterking* (forsterke), *uttrykk* og *kritikk* (kritisere).`,
        `**Spør hvem som gjør det.** Dikteren skildrer, gjentar og kritiserer.`,
        `**La personen bli subjekt.** *Dikteren skildrer havet.*`,
        `**Bind sammen.** *Dikteren skildrer havet og gjentar linjene om bølgene, slik at leseren blir uroligere for hver strofe. Samtidig kritiserer hun rederen.*`,
        `**Tell.** 28 ord er blitt til 20, og nå vet vi hvem som gjør hva.`] },
      `Ikke alle substantiver på *-ing* er syke. *Handling, stemning* og *betydning* er vanlige og presise ord. Prøven er om du kan bytte dem ut med verbet uten å miste noe. Kan du ikke det, er substantivet på plass.

### Slik leter du

Du trenger ikke lese hele teksten på nytt for å finne passiv og substantivsyke. Søk etter *ble, blir* og *blitt*, og se på hvert treff. Søk så etter *-ing, -else* og *-sjon*. Still det samme spørsmålet hver gang: *Hvem gjør dette?* Finnes svaret i setningen, og er det viktig, flytter du det fram. Finnes det ikke, må du enten skrive det inn eller vite hvorfor det er borte.

Vær særlig på vakt der du er usikker på stoffet. Passiv kommer ofte snikende når skribenten selv ikke vet: *Det blir sagt at diktet er nasjonalromantisk.* Hvem sier det, og er du enig?

### Et valg, ikke en regel

Tekster om historie trenger begge deler. Se på disse to setningene om samme sak:

> Thrane og flere av lederne ble arrestert i 1851.

> I 1851 arresterte myndighetene Thrane og flere av lederne.

Den første holder blikket på de arresterte. Den andre peker på dem som gjorde det. Ingen av dem er feil, men de forteller ulike historier, og du bør vite hvilken du forteller. Det er dette kompetansemålet mener når det snakker om å bruke språkkunnskap i arbeidet med egne tekster. Du velger, og du kan si hvorfor.`
    ], oppg: [
      { grad: 2, sp: `Gjør setningene aktive: a) *Visa ble sunget av Bendik.* b) *Det ble bestemt av styret at butikken skal stenges.*`, svar: `a) Bendik sang visa. b) Styret bestemte at butikken skal stenge.` },
      { grad: 3, sp: `Passer passiv? Begrunn: a) *Kringla ble skrevet på Island.* b) *Det blir hevdet at sagaene er sanne.* c) *Mor ble skuffet.*`, svar: `a) Ja. Vi vet ikke navnet på skriveren, og boka er det viktige. b) Nei. Leseren trenger å vite hvem som hevder det, ellers kan påstanden ikke vurderes. c) Dette er ikke passiv i vanlig forstand: *Skuffet* fungerer som et adjektiv, og *ble* betyr at tilstanden begynte. En god begrunnelse for å la den stå er at det er mor vi bryr oss om.` },
      { grad: 4, sp: `Skriv en unnskyldning fra en skole som har mistet elevarbeider, først slik at ingen har skyld, så slik at skolen tar ansvar. Forklar tre språklige forskjeller.`, svar: `Uten skyld: «Det har dessverre oppstått en situasjon der enkelte arbeider er gått tapt.» Med ansvar: «Vi har mistet arbeidene deres. Vi ryddet et skap uten å spørre faglærerne.» Forskjeller: passiv eller upersonlig *det* mot *vi*, substantiv (*en situasjon*) mot verb (*mistet, ryddet*), og vage ord (*enkelte, dessverre*) mot konkrete.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Tegn som styrer", ferd: ["s12-tegn"], km: "KM14221", inn: [
      `Runepinnene fra Bryggen har kolon mellom ordene. Skinnbøkene har punktum på rare steder. Tegnsetting er laget for øyet, og reglene har endret seg like mye som stavemåten. Her er setningen til Knudsen fra 10E med tegnene uthevet:

> De Norske skammer sig derfor ofte ved sin Udtale**;** man bruger den gjerne hjemme i sit Hus, under sine Forretninger og i Samtale med jevne Folk**;** derimod opgiver Mange den, naar Sproget skal være mere omhyggeligt **[…]**.

To semikolon på tre linjer. I dag ville de fleste satt punktum. Men semikolonet gjør noe punktumet ikke kan: Det sier at tankene hører sammen.`,
      { f: tegn12 },
      `### Kolon: Nå kommer det

Kolon ser framover. Etter det kommer en forklaring, en liste eller et sitat: *Pinnen har én svakhet som kilde: Vi vet ikke hvem som skrev den.* Kommer det en helsetning etter kolon, skal den ha stor forbokstav på bokmål. Kommer det en liste eller et enkelt ord, bruker du liten: *Tre ting er borte: navnet, stedet og grunnen.*

### Semikolon: To som hører sammen

Semikolon krever en helsetning på begge sider. Prøv å bytte det ut med punktum. Går ikke det, er semikolon feil.

- **Riktig:** *Pinnen ble kastet; boka ble brent.*
- **Galt:** *Pinnen ble kastet; av noen vi ikke kjenner.*

Det er lett å bli glad i semikolon når man først har lært det. Ett eller to i en artikkel er en fordel. Elleve er en vane.

### Tankestrek: Vent litt

Tankestreken lager en pause før noe uventet, eller rammer inn et innskudd: *Gyda ville at noen skulle gå hjem – med en gang.* Den er lengre enn bindestreken og har mellomrom på begge sider. Bindestreken holder ord sammen: *1200-tallet, Gyda-pinnen, norsk-dansk*. Et vanlig tegn på en tekst som er skrevet i hast, er bindestreker der det skulle stått tankestreker.`,
      { regel: `- **1200-tallet, LP-plate:** bindestrek uten mellomrom.
- **Hun skrev – og strøk det igjen:** tankestrek med mellomrom.
- **1814–1905, s. 12–15:** tankestrek uten mellomrom når den betyr *til*.`, navn: "Bindestrek eller tankestrek?" },
      `### Kommaet som endrer hvem det gjelder

Du kan de fleste kommareglene fra før. Komma foran *men*, mellom helsetninger, etter en leddsetning som står først, og etter en innskutt leddsetning. Her er regelen som påvirker *meningen*:`,
      { tab: [["Setning", "Betyr"], ["Elevene som hadde lest boka, fikk gå tidlig.", "Bare de som hadde lest, fikk gå."], ["Elevene, som hadde lest boka, fikk gå tidlig.", "Alle hadde lest. Alle fikk gå."]], t: "Uten komma foran som velger setningen ut noen. Med komma forteller den noe ekstra om alle." },
      `Tenk deg setningen i en kontrakt eller et testament. Da kan ett komma koste penger. I en fagartikkel koster det mindre, men leseren kan misforstå hvem du skriver om: *Dikterne som var i København, skrev dansk* er sant om noen. *Dikterne, som var i København, skrev dansk* påstår at alle var der.

### Anførselstegn: tre jobber

Anførselstegn viser at ordene er noen andres, at noe er en tittel på et kort verk (*«Tyteberet»*), eller at skribenten holder ordet på en armlengdes avstand: *Han fikk hjelp av «vennene» sine.* Den siste bruken bør du spare på. Settes det gåsetegn rundt halvparten av ordene, begynner leseren å lure på om du mener noe av det.

### Tegn og lyd

Tegn gir teksten pust. Les disse tre versjonene høyt:

- *Boka brant. Pinnen ble liggende.*
- *Boka brant; pinnen ble liggende.*
- *Boka brant – pinnen ble liggende.*

Den første er nøktern. Den andre sier at de to tingene bør veies mot hverandre. Den tredje gjør pinnen til en overraskelse. Ordene er helt like.

Prøv det samme med en setning fra din egen artikkel. Skriv den på tre måter, les den for noen, og spør hvilken de tror på. Er du i tvil, velger du punktum. Det er det mest undervurderte tegnet i språket: Det tvinger deg til å bli ferdig med en tanke før du begynner på den neste. Mange lange setninger i skoletekster er to korte som ikke turte å stå alene.`
    ], oppg: [
      { grad: 2, sp: `Sett inn riktig tegn (kolon, semikolon, tankestrek eller bindestrek): a) Hun ventet i tretti år ▢ forgjeves. b) Boka er fra 1800▢tallet. c) Svaret er enkelt ▢ Ingen vet det. d) Noen skrev ▢ andre skrev av.`, svar: `a) tankestrek b) bindestrek c) kolon d) semikolon (punktum og tankestrek er også mulig, men semikolon viser best at de to hører sammen).` },
      { grad: 3, sp: `Forklar forskjellen: *Brevene som lå i kista, var ødelagt* og *Brevene, som lå i kista, var ødelagt.*`, svar: `Uten komma foran «som»: Bare de brevene som lå i kista, var ødelagt. Det kan finnes andre brev som er hele. Med komma: Alle brevene det er snakk om, lå i kista, og alle var ødelagt.` },
      { grad: 4, sp: `Skriv et avsnitt på 80–100 ord om en gjenstand du har mistet. Bruk ett kolon, ett semikolon og én tankestrek. Skriv etterpå hva hvert tegn gjør.`, svar: `Eksempel på forklaring: «Kolonet kommer rett før jeg avslører hva jeg mistet. Semikolonet binder to helsetninger der den andre er en følge av den første. Tankestreken gir et øyeblikks tvil før den siste opplysningen.» Kontroller at semikolonet har helsetning på begge sider, og at tankestreken ikke er en bindestrek.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Din artikkel", ferd: ["s12-fri"], km: "KM14219 KM14221 KM14218", inn: [
      `Nå har du et utkast, kommentarer og et verktøy for setninger og tegn. Før du skriver siste versjon, bør du se på oppgaven en gang til. Mange gode artikler svarer på noe annet enn det som ble spurt om.

### Les oppgaven med blyant

Strek under *verbene*. De forteller hva du skal gjøre. Sett ring rundt det teksten *skal* inneholde, for eksempel et bestemt verk eller en periode.`,
      { tab: [["Oppgaven sier", "Du skal"], ["Gjør rede for", "forklare ryddig det leseren må vite, uten å ta stilling"], ["Analyser", "vise hvordan delene i teksten virker"], ["Tolk", "si hva teksten kan bety, og begrunne det"], ["Sammenlign", "bruke de samme punktene på begge tekstene"], ["Drøft", "veie minst to syn mot hverandre og konkludere"]] },
      `Lag så din egen formulering av oppgaven som et spørsmål. *Hva kan pinnen fortelle om hvordan folk brukte skrift, og hva kan den ikke fortelle?* Klarer du ikke å gjøre oppgaven om til et spørsmål, har du ikke forstått den ennå. Det er bedre å oppdage det nå enn på side to.

### Kriterier du kan bruke på deg selv

Læreren din har egne kriterier, og de går foran. De fleste bygger på fire ting:`,
      { tab: [["", "Noe på plass", "Mye på plass", "Alt henger sammen"], ["**Innhold**", "Teksten gjengir fakta og handling.", "Den forklarer hva fakta betyr.", "Den har en tese som drøftes og blir skjerpet underveis."], ["**Struktur**", "Innledning og avslutning finnes.", "Hvert avsnitt har én hovedtanke.", "Avsnittene bygger på hverandre."], ["**Kilder**", "Kilder er nevnt.", "Sitater er nøyaktige og oppgitt.", "Sitatene blir brukt i argumentet."], ["**Språk**", "Det er mulig å følge teksten.", "Setningene er klare og stort sett riktige.", "Språket er presist og har sin egen stemme."]], t: "Bruk tabellen til å finne ditt neste steg, ikke til å regne ut en karakter." },
      `Vurder én rad om gangen, og finn et *belegg* i din egen tekst for hvor du står. Det er vanskelig å se egne tekster utenfra. Et godt triks er å la den ligge en natt, skifte skrifttype eller skrive den ut. Hjernen leser da det som står der, og ikke det du mente å skrive.`,
      { regel: `1. Står svaret på oppgaven i både innledningen og avslutningen?
2. Kan jeg si hva hvert avsnitt gjør, med tre ord?
3. Har hvert sitat en forklaring etter seg?
4. Står det noe sikrere enn jeg kan vise?
5. Er det setninger der ingen gjør noe?
6. Er alle kildene oppgitt, også hjelpemidlene jeg har brukt?`, navn: "Seks spørsmål før du leverer" },
      `### Om hjelpemidler som skriver

Verktøy som lager tekst, kan foreslå struktur, finne kommafeil og forklare en regel. De finner også på sitater og årstall, og de gjør det med stor selvtillit. I denne boka har du sett hva en skriver kan gjøre med en tekst: Bokstaver byttes, og dommere sammenfatter. En maskin er enda en skriver mellom deg og leseren. Sjekk derfor alt den hevder, følg skolens regler, og si fra om hva du har brukt. Tesen må være din egen, for du skal kunne forsvare den når noen spør.

### Si det høyt

Artikkelen kan også bli en presentasjon eller utgangspunktet for en fagsamtale (kapittel 6). Da stryker du halvparten. Behold spørsmålet, det beste belegget og innvendingen du syntes var vanskeligst. Å bli spurt om noe du *ikke* har svar på, er ikke et nederlag. Du kan si: «Det vet jeg ikke, men jeg ville lett her.»

### Hva du tar med deg til VG3

Etter VG2 får du ingen egen standpunktkarakter i norsk. Det du har lært, er likevel en del av grunnlaget for karakterene du får etter VG3: én i skriftlig hovedmål, én i skriftlig sidemål og én i muntlig. På VG3 har alle skriftlig eksamen i hovedmål, og du kan i tillegg bli trukket ut til eksamen i sidemål eller muntlig. Skriftlig eksamen varer i fem timer. Reglene for hjelpemidler kan endre seg, så se udir.no og spør læreren.

I VG3 møter du realisme, modernisme og samtidslitteratur. Du kommer til å skrive lengre, og sidemålet får sin egen karakter. Tre ting fra dette året er verdt å ta godt vare på:

- **Fagartikkelen i 12A og 12D**, med kommentarene. Den viser deg hva du pleier å glemme.
- **Nynorsktabellene i kapittel 11.** De blir ikke utdaterte til neste år.
- **Vanen med å spørre** hvem som skriver, til hvem og hvorfor. Den virker på alle tekster, også på dem som ikke er laget ennå.`,
      { gjor: `Skriv den endelige fagartikkelen om den gamle teksten din, 700–1000 ord. Bruk funnkortet (kapittel 1), konteksten (5), planen (7), den retoriske situasjonen (8), sammenligningen (9) og språkfunnene (10). Du trenger ikke bruke alt. Velg det som svarer på spørsmålet ditt. Avslutt med de seks spørsmålene over.`, navn: "Din egen tekst: siste versjon" }
    ], oppg: [
      { grad: 3, sp: `Gjør oppgaven om til et spørsmål: *Gjør rede for det nasjonalromantiske i «Brudeferd i Hardanger», og drøft hvem som mangler i bildet.*`, svar: `For eksempel: «Hvilket Norge viser maleriet, og hvem fikk ikke være med?» Spørsmålet tar med begge deler av oppgaven og kan besvares med belegg fra bildet og fra kapittel 9.` },
      { grad: 4, sp: `Vurder utkast 1 om Gyda-pinnen i 12A med kriterietabellen. Finn et belegg i teksten for hver rad, og velg det ene steget som ville hjulpet mest.`, svar: `Innhold: Noe på plass. Fakta står der, men gjetning blir behandlet som fakta, og drøftingen mangler. Struktur: Innledning og avslutning finnes, men innledningen er lang og avslutningen svarer ikke. Kilder: nesten ingenting er oppgitt. Språk: forståelig, men «det blir gjort en tolkning» er både passiv og substantivsyke. Mest nyttig er å skille mellom det pinnen sier og det vi gjetter, for da må drøftingen komme.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Hvem fikk skrive?", ferd: [], km: "KM14215 KM14216", inn: [
      `Nå kan du legge listene på bordet. Her er «Veien hit» fra elleve funnkort, i kortform.`,
      { tab: [["Tekst", "Hva skjedde med den?"], ["1 Gyda-pinnen", "kastet, funnet etter en brann"], ["2 Kringla", "passet på i flere hundre år, brant i 1728"], ["3 Visa om Gaute", "sunget, til en prest skrev den ned"], ["4 Bylova", "skrevet av, fordi den ble brukt"], ["5 Dagboka og dommen", "lagret i København og i arkivet"], ["6 Erasmus Montanus", "trykt i mange like eksemplarer"], ["7 Smeden og Bageren", "ble til et uttrykk folk bruker"], ["8 Grunnloven § 2", "strøket, men står i originalen"], ["9 Brudeferd", "kjøpt, vist fram og kopiert"], ["10 Om vort Skriftsprog", "lagt i en skuff, trykt 73 år seinere"], ["11 Symra", "sunget"]] },
      `### Hvem fikk skrive?

Det korte svaret er: flere enn vi tror, og færre enn vi skulle ønske. På 1200-tallet kunne en kjøpmann, en sjømann og kanskje en kvinne ved navn Gyda riste en beskjed. Men de store bøkene ble laget av folk med tid, skinn og noen som betalte. På 1500-tallet skrev en lærer om alle i byen, og ingen av dem skrev om ham. Dorothe Engelbretsdatter kunne utgi en salmebok, og ble likevel beskyldt for at det var menn som hadde skrevet diktene. Collett ga ut romanen sin uten navn. Aasen lot navnet stå borte fra *Symra*. Mot slutten av 1800-tallet kunne de fleste i Norge skrive. Å få noe trykt var fortsatt forbeholdt dem som fant noen som ville trykke det.

### Og hvorfor kan vi lese det ennå?

Her ligger overraskelsen. Man skulle tro at det som ble tatt vare på, er det vi har igjen. Se på de to første funnkortene en gang til.

*Kringla* var en av de viktigste avskriftene av kongesagaene. Den var skrevet på skinn, lest av lærde menn, fraktet til hovedstaden og stilt i et bibliotek sammen med mange andre håndskrifter. I oktober 1728 brant byen i flere dager. Ett blad er igjen.

Gyda-pinnen var en kvist. Noen leste den, eller lot være, og slapp den på bakken. Der ble den liggende i våt jord, under avfall, mens huset over brant og ble bygd opp igjen gang på gang. Ingen passet på den. Vi kan lese den ennå.`,
      { f: skjebne12, t: "Hvor viktig teksten var for noen, og hvor mye vi har. Plasseringen er omtrentlig, og du kan være uenig." },
      `*Det som ble tatt vare på, brant. Det som ble kastet, ligger der ennå.* Slik er det ikke alltid, men det skjer ofte nok til at vi bør være ydmyke. Holberg visste det. I 1748 skrev han om bøker som ble kopiert for hånd:`,
      { les: "Epistel III", av: "Ludvig Holberg: «Epistler», første bind, 1748", tekst: `Thi ligesaa mange Copiister, saa mange Skrive-Feil, og hender det sig ofte, at de rigtigste Exemplarier forkomme, og de urigtigste blive tilbage.` },
      `*Forkomme* betyr å gå tapt. Vi har ikke det beste som ble skrevet. Vi har det som ble igjen.

### Tre veier gjennom tida

Ser du på hele lista, finnes det tre måter en tekst har overlevd på.

**Noen skrev den av.** Kringla er borte, men innholdet lever fordi lærde skrivere hadde kopiert den før brannen. Bylova ble kopiert fordi den ble brukt. Holberg ble trykt i så mange eksemplarer at ingen brann kunne ta alle. Den som ville bli lest, trengte noen som skrev av.

**Noen sang den.** Visa om Gaute var bare lyd i mange generasjoner. «Smeden og Bageren» ble til et fast uttrykk. *Symra* synges fortsatt. En tekst folk kan utenat, trenger ikke et hus å ligge i.

**Noe gikk galt.** Dette er den dystreste, og for vanlige folk den viktigste. Vi vet hva Anne Pedersdotter svarte fordi hun ble dømt til døden, og retten ville vise at den hadde gjort riktig. Vi har navnene på tusenvis av arbeidere og husmenn fordi de klaget, og fordi myndighetene ville vite hvem de var. Vi har Gyda fordi Bryggen brant. Vanlige mennesker blir oftest synlige i kildene når det er brann, rettssak eller politi. En rolig og lykkelig dag i 1590 har ikke etterlatt seg ett ord.`,
      { regel: `Når du leser en gammel tekst, spør du ikke bare hva den sier. Spør også:

- Hvorfor finnes den ennå?
- Hvem har kopiert, lagret eller trykt den, og hva ville de med det?
- Hva fra samme tid er borte, og hvem gikk det ut over?`, navn: "Tre spørsmål til alt som har overlevd" },
      `### Ingen av dem bestemte det selv

Skriveren av Kringla kunne ikke vite at boka skulle ende i København og brenne der nesten fem hundre år seinere. Aasen la bort et utkast og trodde kanskje at det var ferdig med det. Gyda, hvem hun var, ville at noen skulle gå hjem. At vi kjenner navnet hennes etter åtte hundre år, var ikke en del av planen.

Den som skriver, bestemmer mye: hvem teksten er til, hva den sier, hvordan den er bygd. Resten bestemmer andre, og litt av den bestemmer været. Det er en grunn til å være beskjeden, og til å skrive likevel. Du vet ikke hvilken av tekstene dine noen kommer til å finne. Det er neppe den du er mest stolt av.`,
      { tenk: `Tenk på alt du skrev i går: meldinger, søk, notater, en innlevering. Hva av det finnes om femti år, og hvem har bestemt det?`, svar: `Vi vet det ikke, og det er litt av poenget. Meldingene ligger hos et selskap som kan slette dem, legge ned eller bytte format. Papirlappen på kjøkkenet kan overleve bak et skap. Det som er trykt, samles inn av Nasjonalbiblioteket etter loven om pliktavlevering. Kanskje er det en skolestil i en eske som sier mest om deg en gang.` }
    ], oppg: [
      { grad: 2, sp: `Plasser tre av tekstene i tabellen i de tre gruppene *skrevet av, sunget* og *noe gikk galt*. Begrunn.`, svar: `For eksempel: Bylova er skrevet av fordi den ble brukt. Visa om Gaute ble sunget til noen skrev den ned. Dommen over Anne Pedersdotter overlevde fordi hun ble stilt for retten. Noen passer i flere: Kringla brant, men innholdet ble skrevet av.` },
      { grad: 3, sp: `Holberg skriver at de *«rigtigste»* eksemplarene ofte går tapt. Hvorfor er dette et problem for den som vil lese en gammel tekst i dag?`, svar: `Vi har ofte bare avskrifter, og avskrifter kan ha feil. Når de beste er borte, må forskere sammenligne dem som er igjen, og vurdere hvilken form som er eldst. Det betyr at en gammel tekst i en ny utgave alltid er et resultat av noens valg.` },
      { grad: 4, sp: `Tegn diagrammet over, men med fem tekster fra *ditt* liv: for eksempel en dagbok, en melding, en skolestil, et bryllupsdikt og et notat. Skriv 100 ord om hvor du er mest usikker.`, svar: `Det finnes ingen fasit. Et godt svar forklarer plasseringene: Et bryllupsdikt er trykt i mange eksemplarer og kan ligge i flere hjem, mens en melding er viktig for to og lagres hos et selskap. Usikkerheten bør handle om hva som skjer med lagringen, og ikke bare om hvor viktig teksten er.` },
      { grad: 5, sp: `Drøft på 400 ord: *Skal vi stole på en historie der bare noen fikk skrive?* Bruk minst tre tekster fra boka, og én stemme som mangler.`, svar: `Et godt svar skiller mellom å *stole på* og å *bruke*. Kilder fra embetsmenn, prester og domstoler er ikke falske, men de har en hensikt. Dommen over Anne Pedersdotter viser både rettens syn og, mot sin vilje, hennes forsvar. Thranes navnelister viser hvor mange som protesterte, men ikke hva hver enkelt tenkte. Runepinnene viser at andre også skrev, og at mye er borte. Avslutningen bør si hvordan man kan lese slike kilder ærlig, for eksempel ved å nevne hvem som mangler.` }
    ] },
    { navn: "Test deg selv: for mange gjester", ferd: [], km: "KM14216 KM14219 KM14221 KM14222", inn: [
      `Dette er den siste testen i boka. Den første teksten er fra samme epistel som du nettopp leste. Den andre er skrevet for boka.`,
      { les: "Tekst A", av: "Ludvig Holberg: Epistel III, i «Epistler», første bind, 1748", tekst: `Derimod kand indvendes, at den Lethed og Magelighed, som Trykken fører med sig, foraarsager adskillige Uleiligheder. […] Thi, ligesom en kand opfylde sit Huus med saa mange Giester, at han selv ikke faaer Rum til at vende sig, saa kand og en opfylde Hiernen med saa mange fremmede Meeninger, at han intet Rum haver til egne Tanker.

[…] Og, saasom Boghandlere merke, at disse Tiders lærde Kiøbmænd see meere efter et Skrifts Form end efter dets Materie, og at det nu er med Bøger ligesom med Mennesker, hvilke meere agtes og ansees af gallonerede Klæder, end af deres Meriter, saa beflitte de sig fornemmeligen paa Papiir, nette Characterer, Kaaberstykker og andre deslige Ziirligheder, hvorved slette Skrifter blive solte dyrere, end gode, som ere i hverdags Klæder.` },
      `*Magelighed* er bekvemmelighet, *Materie* er innhold, og *gallonerede Klæder* er klær pyntet med bånd av gull og sølv. *Kaaberstykker* er bilder trykt med kobberplater.`,
      { les: "Tekst B: Vi beklager", av: "Leder i en skoleavis, skrevet for boka", tekst: `I går brukte jeg fire timer på å lese om en krangel mellom to mennesker jeg ikke kjenner. Krangelen gjaldt en brødrister. Da jeg la meg, hadde jeg en mening om brødristeren, om begge menneskene og om tre av dem som støttet dem. Jeg hadde ikke skrevet fagartikkelen.

Det er lett å skylde på meg. Jeg gjør det selv. Men de som lager plattformene, tjener penger på at jeg ikke legger dem fra meg. Overskriftene er skrevet for tommelen, ikke for hodet. Ingen har bestemt at jeg skal bli dum. Det har bare lønt seg at jeg blir værende.

Skolen vår har svart med et forbud mot telefon i timen. Det hjelper oss å følge med på det læreren sier. Det hjelper oss ikke å velge når klokka er elleve om kvelden. Det må vi lære å gjøre selv, og kanskje sammen.

Så her er forslaget mitt: én kveld i uka der hele avisredaksjonen legger bort alt og skriver for hånd. Papiret spør ikke om vi fortsatt er der.

Og brødristeren? Den ble visst reparert.` },
      { f: tid12(1200, 2026, [[1200, "ca. 1200|Pinner|i hverdagen", GRO12, 1, 46], [1500, "Omkring 1500|Boktrykken|sprer seg", BLA12, -1, 0], [1748, "1748|Holberg:|for mange bøker", ROD12, 1, 0], [2026, "I dag|Alle kan|publisere", OKER12, -1, -52]], { alt: "Tidslinje: runepinner rundt 1200, boktrykken sprer seg omkring 1500, Holberg klager i 1748, og i dag kan alle publisere.", h: 220 }), t: "Hver gang det blir lettere å publisere, klager noen over at det er blitt for mye. Tar de feil?" },
      `### Før du svarer

Tekstene har det samme problemet og nesten 280 år mellom seg. Begge sier at lette kanaler gir mye tekst, og at noen tjener på det. Hos Holberg er det *Boghandlere*. I skoleavisa er det *de som lager plattformene*. Begge bruker et bilde fra hverdagen: et hus med for mange gjester, og en krangel om en brødrister.

Forskjellene er minst like interessante. Holberg skriver som en lærd til andre lærde, og han er mest bekymret for tenkningen til *studerende Folk*. Skribenten i skoleavisa bruker *jeg*, legger noe av skylda på seg selv og foreslår et tiltak. Hva sier det om den retoriske situasjonen? Holberg har ingen konkret mottaker som kan gjøre noe. Skribenten har en hel redaksjon.

Pass på fella med årstall. Det er sant at Holberg var bekymret for trykte bøker. Det betyr ikke at alle bekymringer for ny teknologi er like dumme, eller like riktige. Drøftingen din må gjelde *denne* påstanden, og ikke at folk alltid har klaget.

### Fagstoffet du har med deg

- den retoriske situasjonen: hvem, til hvem, hvorfor nå (kapittel 1 og 8)
- opplysningstida og Holbergs ironi (kapittel 6)
- sitatregler for eldre tekster (kapittel 5)
- sammenligning punkt for punkt (kapittel 9)
- bearbeiding, aktiv form og tegn (dette kapitlet)

Se særlig på tegnene i tekst A. Utdraget er på bare tre setninger. Hvor ville du satt punktum, og hva ville Holberg tapt på det?

Velg selv hvor mye tid du bruker på hver del, men sett av de siste ti minuttene til å lese det du har skrevet. En leser som ikke er deg, skal kunne følge det uten å spørre. Det er til syvende og sist det en tekst er til for.`
    ], oppg: [
      { grad: 1, sp: `Hva sammenligner Holberg en hjerne full av andres meninger med? Hva er likt?`, svar: `Et hus med så mange gjester at eieren ikke får snu seg. I begge tilfeller er det det fremmede som tar plassen fra det egne.` },
      { grad: 2, sp: `Gjør siste del av tekst A om til to korte setninger på dagens norsk.`, svar: `For eksempel: «Bokhandlerne ser at kjøperne bryr seg mer om form enn innhold. Derfor satser de på fint papir, pen skrift og bilder, og dårlige bøker selges dyrere enn gode.»` },
      { grad: 3, sp: `Finn én setning i tekst B der skribenten bruker passiv eller upersonlig form, eller en setning uten tydelig ansvarlig. Passer det der?`, svar: `«Ingen har bestemt at jeg skal bli dum» og «Det har bare lønt seg» er gode eksempler. Skribenten vil si at ingen har planlagt det, og da passer den upersonlige formen. Samtidig kan den gjøre det lettere for plattformene å slippe unna. «Den ble visst reparert» er en passiv som passer, fordi ingen bryr seg om hvem som gjorde det.` },
      { grad: 4, sp: `Skriv en tilbakemelding til skribenten av tekst B. Ta med ett sted som fungerer, og ett sted der argumentet kan bli sterkere.`, svar: `For eksempel: «Setningen om at overskriftene er skrevet for tommelen, er konkret og huskbar. I tredje avsnitt går du fra forbud til forslag uten å si hvorfor akkurat én kveld skulle hjelpe. Kan du vise at dere har prøvd, eller si hva dere skal gjøre med dem som ikke har lyst?»` },
      { grad: 5, sp: `Skriv en fagartikkel på 600–800 ord der du sammenligner tekst A og tekst B og drøfter påstanden *Vi leser mer enn noen gang, og tenker mindre.* Bruk minst tre sitater, og sett Holberg i sin egen tid.`, svar: `Artikkelen bør ha en tese som tar stilling til påstanden, for eksempel at begge tekstene er mindre bekymret for mengden enn for at noen tjener på den. Kontekst: Bøker var blitt billigere, og en forfatter kunne leve av å skrive for salg. Sammenlign bilder, stemme, ansvar og løsning. I drøftingen må «leser mer» og «tenker mindre» vurderes hver for seg, for ingen av tekstene dokumenterer noen av delene. Avslutt med hva sammenligningen viser. Bruk de seks spørsmålene fra 12D før du leverer.` }
    ] }
  ],
  sam: ["En god tilbakemelding peker på et sted, sier hva som skjer med leseren, og foreslår et neste steg. Rett innholdet før kommaene.", "Aktiv form viser hvem som handler. Passiv passer når det er ukjent eller uviktig, og ikke når den skjuler et ansvar.", "Kolon ser framover, semikolon binder to helsetninger, og komma foran som avgjør hvem setningen gjelder.", "Gjør oppgaven om til et spørsmål, og vurder egen tekst etter innhold, struktur, kilder og språk.", "Det vi kan lese i dag, er ikke det beste eller det viktigste som ble skrevet. Det er det som ble skrevet av, sunget eller lagt igjen da noe gikk galt.", "Kringla ble passet på og brant. Gyda-pinnen ble kastet og kan leses ennå."],
  samf: kjede12("Fra lag til lag", [["Pinnen", "funnet fordi|noe brant", GRO12], ["Boka", "skrevet av|før den brant", GRA12], ["Visa", "sunget til|noen skrev", LIL12], ["Protokollen", "lagret fordi|noen ble dømt", ROD12], ["Teksten din", "vet vi ikke|ennå", OKER12]])
}]]);
}
