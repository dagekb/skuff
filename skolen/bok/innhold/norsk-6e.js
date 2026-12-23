/* Norsk 6, kapittel 5: Rollene våkner. Tegnesakene og rammen er forklart øverst i norsk-6.js. */
{
const { TEPPE, GULL, NATT, PAPP, PAPIR, SOT, IS, KANT, SERIF, p6, c6, e6, r6, g6, t6, ark6, ton6, glod6, klipp6, slump6, scene6, dukke6, ROLLER6, hefte6, ledd6, O } = BOKER["norsk-6"].v;
// Fem dukker til tørk på en snor, og en tom klype
const snor = () => { const b = 680, h = 330, [d, f] = ton6(["#3b4a63", "#24304a"]), X = [80, 184, 288, 392, 496, 600], S = x => 44 + 26 * (1 - ((x - 340) / 340) ** 2); return ark6(b, h, d + klipp6(r6(0, 0, b, h, "#000", 10), r6(0, 0, b, h, f) + glod6(340, 40, 280, "#ffe2a0", .35) + p6("M0 40Q340 100 680 40", "none", "#e9d9b3", 3) + X.map((x, i) => { const y = S(x), n = [...ROLLER6, null][i], hoyde = n === "Jenta" ? 118 : n === "Gamla" ? 134 : 156; return (n ? g6(x, y + hoyde * 1.080, 1.080, `<g>${dukke6(n, { pinne: 44 })}</g>`, ` rotate(${[-3, 2, -2, 3, -1, 0][i]} 0 -${hoyde})`) : "") + r6(x - 4, y - 12, 8, 26, "#d9b98a", 2, `stroke="#8d6a3f" stroke-width="1.500"`); }).join("") + r6(0, 290, b, 40, "#8a5b39") + r6(0, 286, b, 6, "#a87b4c") + g6(560, 284, 1, r6(-20, -34, 26, 34, "#c9402f", 3) + p6("M-14 -34L-18 -62M-6 -34L-4 -66M2 -34L10 -58", "none", "#e9d9b3", 4)) + g6(630, 284, 1, r6(-22, -22, 40, 22, "#e2ab3f", 3) + t6(-2, -6, "LIM", { s: 13 }))), 680, "Fem papirdukker henger til tørk på en snor over et bord med pensler og lim. Den sjette klypa er tom."); };
const natta = () => scene6(p6("M80 278V60H600V278Z", "#1d2b4d") + p6("M80 278V190L150 130L230 200L300 90H390L450 190L520 140L600 200V278Z", "#111a31") + c6(500, 84, 15, "#f3ecd2") + p6("M312 92H376C370 150 384 200 396 278H292C304 200 318 150 312 92Z", IS) + p6("M326 96V170L332 190L338 96M350 96V206L356 226L362 96M314 200V240L320 256L326 190M372 180V236L378 252L384 200", "none", "#9fbcd6", 4) + g6(176, 262, 1, r6(-22, -44, 44, 60, "#cfd6e4") + r6(-34, -86, 22, 102, "#cfd6e4") + p6("M-38 -84L-23 -124L-8 -84Z", "#59637c") + c6(-23, -66, 7.500, "#f6e7b8") + p6("M-23 -66V-71M-23 -66h4", "none", SOT, 1.500)) + Array.from({ length: 34 }, (_, i) => { const r = slump6(i * 53 + 9); r(); return c6(90 + r() * 500, 66 + r() * 190, .8 + r() * 1.300, "#fff", `opacity="${rd(.4 + r() * .5)}"`); }).join(""), { foran: p6("M60 282Q200 262 340 274T640 270V300H60Z", "#e8eef7") + dukke6("Nattvakten", { x: 452, y: 292, s: .92, pinne: 0 }) + glod6(494, 250, 44, "#ffd98a", .8) + dukke6("Jenta", { x: 556, y: 294, s: .86, pinne: 0 }), alt: "Papirteater: vinternatt i Dunfoss. Fossen er frosset til is. Nattvakten står i snøen med lykta, og Jenta står ved siden av ham." });
const kurve = () => { const b = 640, h = 290, [d, f] = ton6(["#f0b8a6", "#fdf1ea"]), K = "M30 236C110 232 150 216 210 190S330 138 398 98C430 80 452 92 470 126S540 200 612 210"; const P = (x, y, tx, ty, t, u, a) => c6(x, y, 8, "#fff", `stroke="#c23f1c" stroke-width="4"`) + t6(tx, ty - 4, t, { s: 19, a }) + t6(tx, ty + 16, u, { s: 16.5, v: 500, a }); return ark6(b, h, d + r6(0, 0, b, h, "#fffaf4", 8) + p6(K + "V262H30Z", f) + p6(K, "none", "#c23f1c", 5) + p6("M30 262H622M612 255l10 7 -10 7M30 262V22M23 32l7 -10 7 10", "none", SOT, 2) + t6(618, 282, "tid", { s: 17, a: "end", v: 600 }) + t6(42, 30, "spenning", { s: 17, a: "start", v: 600 }) + P(92, 231, 46, 186, "Start", "en vanlig runde", "start") + P(236, 178, 118, 122, "Problem", "noen gråter bak ruta", "start") + P(414, 91, 404, 44, "Vendepunkt", "han banker på", "middle") + P(590, 207, 628, 138, "Slutt", "hjem klokka fem", "end"), 640, "Spenningskurve for Den natta: start, problem, vendepunkt og slutt"); };
// Trykktunge og trykklette stavelser: [["En", 1], ["er", 0], …] per linje
const takt = l => { const b = 600, h = l.length * 74 + 8; return ark6(b, h, r6(0, 0, b, h, "#fdf7ea", 8) + l.map((r, j) => { const n = r.length, w = Math.min(80, 580 / n), x0 = 300 - w * (n - 1) / 2; return r.map(([t, k], i) => c6(x0 + i * w, 28 + j * 74, k ? 17 : 7, k ? "#c23f1c" : "#d9a08e") + t6(x0 + i * w, 66 + j * 74, t, { s: 18, v: k ? 800 : 500 })).join(""); }).join(""), 600, "Rytmen i to linjer: store sirkler for trykktunge stavelser og små for trykklette"); };
const sanser = l => ark6(640, 190, r6(0, 0, 640, 190, "#fdf7ea", 8) + l.map(([n, a, c, f], i) => { const x = 66 + i * 127; return c6(x, 56, 34, f) + t6(x, 62, n, { s: 16.500, f: "#fff", v: 800 }) + t6(x, 122, a, { s: 17.5, v: 600 }) + t6(x, 146, c, { s: 17.5, v: 600 }); }).join("") + t6(320, 178, "Stikkord til scenebildet i 3. akt", { s: 17, v: 500, kurs: true }), 640, "Fem sanser med stikkord til en vinternatt");

BOKER["norsk-6"].mer = [...(BOKER["norsk-6"].mer || []), () => [
  {
    navn: "Rollene våkner", f: snor(),
    laer: ["å finne vendepunktet og temaet i en fortelling", "å velge synsvinkel og bygge spenning", "å skrive dialog som lever, med riktige tegn", "å skildre med sansene og med språklige bilder", "å lese og skrive dikt"],
    inn: [
      { les: "Rolleliste i siste liten", av: "Skuespill i én svært kort akt, av Oline", tekst: `*(Prøverommet i Folkets Hus, en mandag i slutten av oktober. Fem papirdukker henger til tørk på ei snor. TEODOR står på en stol. Ingen har bedt ham om det.)*

TEODOR: Jeg er født til å være Ingeniøren.

NAYLA: *(uten å se opp fra limet)* Fordi du alltid vil bygge i rør det som renner fritt?

LAMIN: *(til LYDEN i taket)* Så du den? Den var god.

ESKIL: *(oppe i taket, der han henger lamper)* Jeg er ikke Lyden. Jeg er sufflør. Og lys.

WIKTORIA: Jeg vil være Gamla. Hun har færrest replikker som vi vet om, og det betyr at jeg må finne på mest.

*(Pause. De ser på dukkene. Ei klype er tom.)*

OLINE: Hvem tar den sjette?

*(Ingen svarer. Det trekker fra bakteppet. Dukkene snurrer en halv omgang, alle fem, og blir hengende med ryggen til.)*

TEPPE.` },
      `Oline har skrevet det som skjedde, men som et skuespill. Se hvordan hun gjør det: Navnene står foran **replikkene**. Alt som *ikke* skal sies høyt, står i parentes. Det er **sceneanvisninger**.

Nå er rollene delt ut. Lamin er Nattvakten, Oline er Kjøpmannen, Wiktoria er Gamla, Teodor er Ingeniøren, og Nayla er Jenta. Eskil er sufflør og styrer lys og lyd. De har bare Jentas ord fra 1952. Resten må de skrive selv, og da må de kjenne menneskene.`
    ],
    del: [
      {
        navn: "Øyeblikket der alt snur", ferd: ["l6-fortelling"], antall: [0, 1, 0, 1, 0],
        inn: [
          `I heftet er tredje akt den korteste. Slik ser den ut:`,
          { f: hefte6(["(Natt. Ingen roper lenger.)", ["Hva var det?", "Det er kirkeklokka."], ["så sent? Har den alltid slått om natta?", "Ja. Den har vel det."], ["trenger da ikke hviske.", "Jeg hvisker ikke. Jeg bare snakker."], ["Hva gjør vi nå?", "Hysj. Hør."]], { akt: "3. AKT", side: "– 8 –" }), t: "Tredje akt slutter med to ord. Etter dem kommer bare «4. AKT» og den tomme siden." },
          `Gruppa leste dette mange ganger. I første akt må alle rope. I tredje akt roper ingen. Hva er det som har skjedd? Til slutt sa Nayla: «Husker dere Niagara?» Da falt det på plass. **Isen.** Den har stoppet fossen, bare for én natt, og folk hører alt det andre for første gang.

Lamin ville forstå Nattvakten før han skulle spille ham. Derfor skrev han tredje akt som en fortelling.`,
          { les: "Den natta", av: "Av Lamin", f: natta(), t: "Tredje akt i papirteatret til Nayla", tekst: `Nattvakten hadde gått den samme runden i tjueto år, og han hadde aldri hørt sine egne skritt.

Det tenkte han ikke på. Man tenker ikke på det man aldri har hørt. Klokka elleve låste han porten på bruket. Klokka tolv lyste han inn i lagerskuret. Klokka ett gikk han forbi butikken og løftet hånda til hilsen, selv om det var mørkt der inne. Kjøpmannen og han hadde ikke snakket sammen siden våren. Det gjaldt en regning. Den ene hadde ropt et tall, og den andre hadde ropt at det var løgn.

Denne natta var det så kaldt at snøen lyste. Han låste porten. Da hørte han det. *Klikk.*

Han snudde seg. Det var ingen der. Han tok et skritt, og noen tok et skritt sammen med ham. *Knirk.* Han sto stille, og den andre sto stille. Hjertet slo så hardt at han kunne høre det også.

«Er det noen her?» ropte han. Det smalt mellom husene, og han ble så skremt av sin egen stemme at han la hånda over munnen.

Resten av runden gikk han på tå. Hele bygda var full av små lyder. En hund som drømte. En takrenne som strammet seg i frosten. Kirkeklokka, som slo så rolig som om den alltid hadde gjort det.

Utenfor butikken stoppet han for å løfte hånda. Da hørte han noen gråte.

Det var ikke høyt. Det var slik man gråter når man er helt sikker på at ingen kan høre det. Nattvakten så på den mørke ruta. I tjueto år hadde han gått forbi her klokka ett. Hvor mange av de nettene?

Han kunne gå videre. Det var tre hus igjen på runden.

Han banket på.

Det tok lang tid. Så gikk døra opp på gløtt, og kjøpmannen sto der i skjorteermene med rød nese.

«Hva vil du?» sa kjøpmannen. Han ropte det ikke. Det var første gang nattvakten la merke til at han hadde en ganske lys stemme.

Nattvakten hadde en hel tale klar om regningen. Den hadde ligget ferdig siden våren.

«Jeg hørte deg», sa han.

Det var alt. Kjøpmannen åpnet døra litt mer.

Klokka fem om morgenen, da nattvakten gikk hjem, hadde han glemt å lyse inn i tre av husene. Det var første gang på tjueto år.` },
          `### Vendepunktet
I nesten alle gode fortellinger er det et punkt der noe **snur**. Før det går alt én vei. Etterpå er ingenting helt likt. Det kalles **vendepunktet**. Det trenger ikke smelle. I «Den natta» er det tre ord: *Han banket på.*

Finn det med to spørsmål: *Hva ville personen før? Hva vil hen nå?* Nattvakten ville gå runden sin og være sint i fred. Så velger han noe annet.`,
          { f: kurve(), t: "Spenningen stiger til vendepunktet og synker etterpå. Merk at det skumleste stedet (skrittene) ikke er vendepunktet. Der blir han skremt, men han forandrer seg ikke." },
          `### Handling og tema
**Handlingen** er det som skjer: En nattvakt hører noen gråte og banker på. **Temaet** er det fortellingen får deg til å tenke på: *å høre hverandre, å ta det første skrittet, å være ensom ved siden av noen*. Et tema kan ofte skrives som «å …».

Forfatteren sier ikke temaet rett ut. Lamin skriver aldri at kjøpmannen er ensom. Han lar deg høre det gjennom ei rute.`,
          { eks: "«Resten av runden gikk han på tå.» Hva forteller den setningen om nattvakten?", los: ["Hva *gjør* han? Han går forsiktig, uten å lage lyd.", "Hva har skjedd rett før? Han har skremt seg selv ved å rope.", "Hva betyr det? Han er blitt var for lyd. For første gang tar han hensyn til at noen kan *høre* ham.", "Setningen viser at noe er i ferd med å skje inni ham, lenge før han banker på. Slike setninger gjør at vendepunktet virker sant når det kommer."] },
          { feil: "Mange svarer på «Hva handler teksten om?» ved å fortelle hele handlingen fra begynnelse til slutt.", rett: "Det er et referat. Spørsmålet gjelder oftest temaet. Prøv å begynne slik: «Den handler om å …», og vis så ett sted i teksten som beviser det." }
        ],
        oppg: [
          O(1, "Hvorfor har ikke nattvakten hørt skrittene sine før?", "Fordi fossen alltid har overdøvet dem. Den durer hele tiden, også om natta."),
          O(2, "Finn to ting forfatteren *viser* i stedet for å si rett ut, og skriv hva de betyr.", "Eksempler: Kjøpmannen har rød nese: Han har grått. Nattvakten legger hånda over munnen: Han er skremt av hvor høyt han roper. Han glemte å lyse inn i tre hus: Han ble sittende lenge hos kjøpmannen."),
          O(3, "«Jeg hørte deg», sier nattvakten. Setningen har to betydninger. Hvilke?", "Den ene er at han faktisk hørte gråten gjennom ruta. Den andre er at han har forstått at kjøpmannen har det vondt, og at han bryr seg. Det er også et svar på krangelen, der ingen av dem hørte på den andre.", { linjer: 4 }),
          O(4, "Skriv temaet i «Den natta» på to ulike måter, og bevis den ene med et sitat fra teksten.", "Eksempler: *Å tørre å ta det første skrittet* («Han kunne gå videre. … Han banket på.»). *Å være ensom uten at noen vet det* («Det var slik man gråter når man er helt sikker på at ingen kan høre det.»).", { linjer: 5 }),
          O(5, "Hva ville gått tapt hvis fortellingen sluttet med: *«Etter dette ble de gode venner igjen, og nattvakten lærte at det er viktig å snakke sammen»*? Skriv to grunner.", "Eksempler: Leseren får ikke finne temaet selv, for forfatteren sier det rett ut. Vi får dessuten vite noe vi allerede har skjønt av at han var der til klokka fem. Den åpne slutten lar oss tenke videre.", { linjer: 5 })
        ]
      },
      {
        navn: "Gjennom hvilke øyne?", ferd: ["s6-fortelling"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Oline leste «Den natta» og ble sur. «Kjøpmannen er *min* rolle», sa hun, «og han får nesten ikke være med.» Hun gikk hjem og skrev den samme scenen på nytt.

**Synsvinkelen** er øynene vi ser gjennom. Bytter du dem, bytter du fortelling.`,
          { tab: [["Synsvinkel", "Slik høres det ut", "Hva får vi vite?"], ["**Jeg-forteller**", "Det banket. Jeg tørket meg i ansiktet med forkleet. Hvem i all verden banker på klokka ett?", "Bare det jeg-et ser, tenker og føler"], ["**Følger én person** (han, hun, hen)", "Det banket. Kjøpmannen tørket seg i ansiktet med forkleet. Hvem i all verden banket på klokka ett?", "Det samme, men vi står rett bak skulderen hans"], ["**Allvitende forteller**", "Det banket. Kjøpmannen trodde det var fulle folk. Ute i snøen sto nattvakten og angret allerede.", "Hva alle tenker, også det de ikke vet om hverandre"]] },
          { regel: "Velg **én** synsvinkel, og hold deg til den. Er du *jeg*, kan du ikke vite hva andre tenker. Du kan bare se det på dem, eller gjette:\n\n*Han angret.* (umulig for et jeg å vite)\n\n*Han tråkket fram og tilbake som om han angret.* (mulig)" },
          `### Vis, ikke bare fortell
«Kjøpmannen var lei seg» er en opplysning. «Kjøpmannen tørket seg i ansiktet med forkleet» er et bilde. Leseren gjør resten av jobben selv, og det man har funnet ut selv, tror man mest på.

### Gass og brems
Du styrer farten i fortellingen med setningene. **Korte setninger** gir gass: *Han lyttet. Ingenting. Så et klikk.* **Lange setninger** gir ro, for leseren må følge dem hele veien fram, forbi kommaene og rundt svingene, før hen får puste. Bruk begge. En tekst som bare er spennende, blir ikke spennende.

### Frampek
Et **frampek** er et lite hint om noe som kommer. I «Den natta» står det tidlig at kjøpmannen og nattvakten ikke har snakket sammen siden våren. Du glemmer det nesten. Når nattvakten stopper utenfor butikken, husker du det igjen, og da kjennes det som om det *måtte* skje.

Et godt frampek er ikke en reklame. «Han visste ikke at denne natta skulle forandre alt» roper til leseren. «En takrenne som strammet seg i frosten» hvisker.`,
          { eks: "Skriv om fra jeg-forteller til en som følger én person: *Jeg holdt pusten. Hadde vaktmesteren sett meg? Jeg kjente lua mi gli ned over øynene.*", los: ["Bytt *jeg* med et navn eller *hen, hun, han*: *Nayla holdt pusten.*", "Bytt *meg* og *mi*: *Hadde vaktmesteren sett henne? Hun kjente lua si gli ned over øynene.* (Husk: *si*, for lua er subjektets.)", "Les gjennom. Er alt fortsatt noe Nayla selv kan vite? Ja. Da er synsvinkelen riktig."] },
          `### Planen før du skriver
1. **Hvem** forteller eller følger vi, og hva vil hen?
2. **Hva** står i veien?
3. **Vendepunktet:** Hvilket valg tar hen?
4. **Ett frampek** du kan legge inn tidlig.
5. **Siste setning.** Vet du hvor du skal, går du sjelden vill.

Planen trenger bare fem linjer. Det er lov å bryte den. Mange forfattere sier at det beste skjer når en person i teksten nekter å gjøre som planlagt.`,
          { feil: "Mange tror at de må forklare alt om personen helt i starten: navn, alder, hårfarge og familie.", rett: "Begynn der noe skjer. Lamin røper ikke hva nattvakten heter i det hele tatt. Vi får vite det viktigste om ham (tjueto år, samme runde, uvenn med kjøpmannen) *mens* han går." }
        ],
        oppg: [
          O(1, "Hvilken synsvinkel er dette? *Gamla lo høyt. Hun visste ikke at Jenta sto bak døra og hørte alt.*", "Allvitende forteller. Vi får vite noe Gamla ikke vet."),
          O(2, "Hvilken setning bryter synsvinkelen? *Jeg satte meg på første rad. Oddvar så på klokka si. Han tenkte på middagen sin og gledet seg. Jeg gjespet.*", "«Han tenkte på middagen sin og gledet seg.» Et jeg kan ikke vite hva Oddvar tenker."),
          O(3, "Vis det i stedet for å si det. Skriv én eller to setninger til hver.\n\na) Teodor var nervøs.\n\nb) Det hadde vært fest i rommet.", "Eksempler: a) Teodor kneppet opp den øverste knappen og kneppet den igjen. b) På golvet lå det flate ballonger og én enslig sko.", { linjer: 4 }),
          O(4, "Skriv scenen der nattvakten banker på, sett fra kjøpmannen. Bruk jeg-forteller, og skriv åtte til ti setninger. Kjøpmannen skal ikke si at han er ensom.", "Du vurderer selv. Sjekk at du bare forteller det kjøpmannen kan vite, og at leseren likevel skjønner hvordan han har det.", { linjer: 10 }),
          O(5, "Skriv en fortelling på omtrent én side om en lyd som blir borte. Lag planen på fem linjer først. Teksten skal ha én fast synsvinkel, ett frampek og et vendepunkt der noen tar et valg. Skriv den i skriveboka eller på en datamaskin.", "Du vurderer selv. Be en annen lese og peke på det stedet der hen mener det snur. Peker hen på det samme stedet som du tenkte?", { linjer: 3 })
        ]
      },
      {
        navn: "Når folk åpner munnen", ferd: ["s6-dialog"], antall: [1, 1, 1, 1, 0],
        inn: [
          `Ord mellom to mennesker kan skrives på to måter. I et **skuespill** står navnet foran replikken, og sceneanvisningene står i parentes. I en **fortelling** må du bruke **dialogtegn** («…», også kalt anførselstegn eller hermetegn) og fortelle hvem som snakker. Her er det samme øyeblikket på begge måter:`,
          { rad: [{ f: F.ark("KJØPMANNEN: *(på gløtt)* Hva vil du?\n\nNATTVAKTEN: Jeg hørte deg.\n\n*(Kjøpmannen åpner døra litt mer.)*", { tittel: "Skuespill", farge: "rod" }) }, { f: F.ark("«Hva vil du?» sa kjøpmannen gjennom døråpningen.\n\n«Jeg hørte deg», sa nattvakten.\n\nKjøpmannen åpnet døra litt mer.", { tittel: "Fortelling", farge: "bla" }) }] },
          `### Tegnene i en fortelling
Dialogtegnene viser leseren hvor stemmen begynner og slutter. Reglene er få, men strenge:`,
          { tab: [["Regel", "Eksempel"], ["Ny person får **ny linje**.", "«Hører du det?»\n«Hører hva?»"], ["Komma **etter** sluttegnet, og liten bokstav i *sa*.", "«Kom inn», sa hun."], ["Etter **?** og **!** trengs ikke komma.", "«Hvor er du?» ropte han."], ["Kommer *sa* først, bruker du **kolon**.", "Hun sa: «Kom inn.»"], ["Fortsetter setningen etter *sa han*, blir det liten bokstav.", "«Jeg tror», sa han, «at noen går der ute.»"]] },
          `Du kan også bruke tankestrek: *– Kom inn, sa hun.* Begge måtene er riktige. Velg én, og bruk den i hele teksten.

### Hvordan blir det sagt?
Et verb kan gjøre jobben til en hel setning. Prøv replikken «Kom hit» med *hvisket, bjeffet, sukket, lokket* og *mumlet*. Det er fem ulike mennesker. Men hvis alle *jubler, brøler* og *stønner* hele tiden, blir leseren sliten. *Sa* er nesten usynlig, og det er en fordel. Bruk det ofte, og spar de sterke verbene til der de trengs.

Aller best er det ofte å bytte ut verbet med en **handling**. Da trenger du ikke *sa* i det hele tatt:

> Kjøpmannen lukket døra igjen. «Det er natt.»`,
          { regel: "En replikk må gjøre minst én av tre ting:\n\n- fortelle noe leseren trenger å vite\n- vise hvordan personen er\n- flytte handlingen videre\n\nGjør den ingen av dem, stryker du den.", navn: "Replikktesten" },
          `Sammenlign:

> «Hei», sa Gamla. «Hei», sa Jenta. «Hvordan går det?» sa Gamla. «Bra», sa Jenta.

> «Du har grått», sa Gamla. «Jeg har skrelt løk», sa Jenta.

Den første samtalen er høflig og tom. Den andre er to setninger, og vi vet at Jenta lyver, at Gamla ser det, og at de kjenner hverandre godt.`,
          { eks: "Sett inn tegn og linjeskift: *har du hørt det spurte nayla hørt hva sa teodor det er helt stille sa hun*", los: ["Finn stemmene. Nayla: *har du hørt det*. Teodor: *hørt hva*. Nayla: *det er helt stille*.", "Ny person, ny linje. Stor bokstav først i hver replikk og i navn.", "Spørsmål får spørsmålstegn inni hermetegnene, og da trengs ikke komma: *«Har du hørt det?» spurte Nayla.*", "Ferdig:\n\n> «Har du hørt det?» spurte Nayla.\n> «Hørt hva?» sa Teodor.\n> «Det er helt stille», sa hun."] },
          { feil: "Mange setter kommaet inni hermetegnene: *«Kom inn,» sa hun.*", rett: "Slik gjør man det på engelsk. På norsk står kommaet utenfor: *«Kom inn», sa hun.* Spørsmålstegn og utropstegn hører derimot til replikken og står inni." },
          { gjor: "Sitt et sted der folk snakker, for eksempel på bussen. Hør hvordan de avbryter hverandre, svarer på noe annet og lar være å si ting ferdig. Skriv ned *hvordan* de snakker, ikke hva de sier, for det er deres egen sak. Lag så en oppdiktet samtale der folk snakker på den måten.", navn: "Tjuvlytt etter rytmen" }
        ],
        oppg: [
          O(1, "Hvilken er riktig skrevet? a) «Vi må gå nå,» sa Oddvar. b) «Vi må gå nå», sa Oddvar. c) «Vi må gå nå», Sa Oddvar.", "b)"),
          O(2, "Sett inn tegn og store bokstaver.\n\na) kan jeg få lykta spurte jenta\n\nb) gamla svarte ta den", "a) «Kan jeg få lykta?» spurte Jenta. b) Gamla svarte: «Ta den.»", { linjer: 2 }),
          O(3, "Skriv om fra skuespill til fortelling: *INGENIØREN: (retter på slipset) Dere kommer til å venne dere til det. GAMLA: Det er det jeg er redd for.*", "Eksempel: Ingeniøren rettet på slipset. «Dere kommer til å venne dere til det», sa han. (ny linje) «Det er det jeg er redd for», sa Gamla.", { linjer: 4 }),
          O(4, "Skriv en samtale på seks replikker der den ene vil si unnskyld, men aldri klarer å si selve ordet. Leseren skal likevel forstå det.", "Du vurderer selv. Personen kan for eksempel tilby noe, reparere noe eller spørre om noe helt annet. Ta replikktesten på hver linje.", { linjer: 8 }),
          O(5, "Skriv 2. akt på nytt som en liten scene med replikker for minst tre av rollene: Ingeniøren, Kjøpmannen, Gamla, Nattvakten og Jenta. Stikkordene «det er jo bare en foss» og «Hvem i all verden skulle jeg spørre?» skal være med, og Jentas replikker må være de samme som i heftet. Ingen av partene skal være dum.", "Du vurderer selv. Sjekk at stikkordene er det *siste* som blir sagt før Jentas replikk, og at både de som er for, og de som er imot tunnelen, får én god grunn hver. Jentas replikker: «Om natta også?», «Har De spurt den?» og at hun peker uten å si noe.", { linjer: 8 }),
          O(5, "«Du har grått.» «Jeg har skrelt løk.» Lag to nye par av replikker der svaret er en løgn som leseren gjennomskuer.", "Eksempler: «Var det du som tok den siste kaka?» «Hvilken kake?» sa han og børstet smuler av genseren. · «Er du redd?» «Jeg liker bare å stå nær veggen.»", { linjer: 4 })
        ]
      },
      {
        navn: "Mal med ord", ferd: ["s6-skildring"], antall: [1, 1, 1, 1, 1],
        inn: [
          `Eskil fikk en umulig jobb. Han skulle lage lyden av fossen til første akt, og ingen i gruppa hadde hørt den. Han spurte de gamle i bygda hvordan den låt. Her er tre av svarene:

> «Som et tog som aldri kommer fram.»
> «Du hørte den ikke med ørene. Du kjente den i magen.»
> «Den var bestefar. Han snorket bak huset hele livet mitt.»

Ingen av dem sa «høy» eller «sterk». De brukte **språklige bilder**, og Eskil forsto med en gang.

### Tre slags bilder`,
          { tab: [["Bildet", "Slik lages det", "Eksempel"], ["**Sammenligning**", "Noe *ligner* noe annet. Du finner ordet **som**.", "Fossen låt *som et tog*."], ["**Metafor**", "Noe *er* noe annet, uten *som*.", "Fossen *var* et tog."], ["**Besjeling**", "Ting og natur gjør det bare mennesker (og noen ganger dyr) gjør.", "Fossen *snorket*."]] },
          `Hvorfor virker det? Fordi bildet låner bort noe leseren allerede har. Du har aldri hørt fossen i Dunfoss, men du vet hvordan et tog låter, og du vet hvordan det er å vente på det. Med tre ord får du både lyden og følelsen.

### Skriv med alle sansene
Å **skildre** er å male med ord, så leseren kan stå i det du skriver om. De fleste begynner og slutter med det de *ser*. Men lukt, lyd, smak og det du kjenner på huden, går rett inn. Til tredje akt laget gruppa stikkord for hver sans:`,
          { f: sanser([["se", "snø som", "lyser", "#3b6d8c"], ["høre", "egne", "skritt", "#c23f1c"], ["lukte", "røyk fra", "ovner", "#6b5a8c"], ["smake", "frost på", "leppene", "#2f7d53"], ["kjenne", "frossen", "nøkkel", "#b0742a"]]) },
          { eks: "Gjør skildringen bedre: *Det var kaldt, og nattvakten frøs.*", los: ["Spør hvordan leseren kan *merke* kulden. Hva gjør den med ting og kropper?", "Velg to sanser. Kjenne: *Nøkkelen satt fast i votten.* Høre: *Snøen skrek under støvlene.*", "Sjekk bildene. *Snøen skrek* er en besjeling, og den passer, for den gir samtidig et hint om at noe er galt.", "Ferdig: *Nøkkelen satt fast i votten, og snøen skrek under støvlene.* Ordet *kaldt* er borte, men ingen er i tvil."] },
          `### Sterke verb
Bytt ut *er, var, går* og *ligger* der du kan. *Røyken var over takene* blir *Røyken krøp langs takene*. Det sterke verbet gir både bildet og stemningen, og du sparer et adjektiv.

### Ett godt bilde er nok
Da Lamin oppdaget metaforene, skrev han: *Månen var en mynt, snøen var et teppe, trærne var soldater, og stillheten var en elefant.* Hver for seg er de ikke så verst. Sammen snubler de i hverandre. Velg det beste og stryk resten. (De beholdt elefanten.)

Og se opp for bildene alle bruker: *hvit som snø, rød som blod, stille som en mus*. De er slitt helt tynne. Leseren ser ikke lenger noen mus.`,
          { regel: "En god skildring\n\n- bruker flere sanser enn synet\n- har sterke verb\n- har ett eller to bilder du har funnet selv\n- viser følelsen i stedet for å si navnet på den." },
          { feil: "Mange tror at en skildring blir bedre jo flere adjektiver den har: *den store, mørke, skumle, gamle, kalde kjelleren*.", rett: "Fem adjektiver på rad er en liste, ikke et bilde. Velg heller én ting og se nøye på den: *I kjelleren hang det en frakk. Den dryppet fortsatt.*" }
        ],
        oppg: [
          O(1, "Sammenligning, metafor eller besjeling?\n\na) Trappa klaget under oss.\n\nb) Bakteppet er et vindu til en annen verden.\n\nc) Lampene lyste som øyne.", "a) besjeling b) metafor c) sammenligning"),
          O(2, "Bytt ut det svake verbet med et sterkt.\n\na) Vinden **var** i trærne.\n\nb) Teodor **gikk** opp på scenen.\n\nc) Vannet **var** nedover veggen.", "Eksempler: a) rusket, suste b) sprang, trampet, listet seg c) rant, silte, dryppet"),
          O(3, "Lag en ny sammenligning for hver av disse, uten å bruke de vanligste:\n\na) stille som …\n\nb) glatt som …\n\nc) rar som …", "Eksempler: a) stille som et klasserom i juli b) glatt som en nyvasket løgn c) rar som en sokk på en måke. Du vurderer selv om bildet er ditt eget.", { linjer: 3 }),
          O(4, "Skildre lyden av skolen din klokka åtte om morgenen for en som aldri har hørt den. Bruk ett språklig bilde, og minst én sans til enn hørselen. Fem setninger.", "Du vurderer selv. Kunne en annen gjettet at det var en skole uten at du skrev ordet?", { linjer: 6 }),
          O(5, "«Stillheten var en elefant.» Forklar hva Lamin kan ha ment, og skriv to–tre setninger der bildet blir brukt slik at leseren forstår det.", "Eksempel på forklaring: Stillheten var så stor og tung at alle merket den, selv om ingen sa noe. Eksempel på bruk: Stillheten sto midt i rommet som en elefant. Vi måtte gå rundt den for å komme til døra.", { linjer: 5 })
        ]
      },
      {
        navn: "Fra stikkord til skildring", ferd: ["s6-skriv"], antall: [0, 1, 0, 1, 1],
        inn: [
          `I et teaterstykke må publikum forstå hvor de er før noen har sagt et ord. Derfor starter hver akt med et **scenebilde**: et øyeblikk der ingenting skjer, og alt kan ses. En skildring gjør det samme. Du **stopper tida** og lar leseren se seg om.`,
          { tab: [["Fortelling", "Skildring"], ["Noe skjer. Tida går.", "Tida står nesten stille."], ["Så gikk vi inn, og så satte vi oss.", "Døra ga seg med et sukk. Støvet i lyset fra vinduet sto helt stille."], ["Leseren lurer på hva som skjer nå.", "Leseren står der sammen med deg."]] },
          `Nayla skulle skrive scenebildet til første akt. Se hvordan teksten vokser i fire runder.`,
          { eks: "Skriv en skildring av torget i Dunfoss i første akt.", navn: "Slik jobbet Nayla", los: ["**Stikkord.** Hun lukket øynene og var på stedet i ett minutt: *høst, vått, alle lener seg mot hverandre, hender rundt munnen, kraftig dur, fiskelukt, en hatt som blåser.*", "**Første utkast.** Hun skrev fort, uten å rette: *Det er høst på torget. Det er vått. Folk roper til hverandre fordi fossen er så høy. Det lukter fisk. En mann mister hatten.*", "**Bedre verb og ett bilde.** Hun strøk alle *det er*: *Høstregnet henger over torget. Folk lener seg inntil hverandre og roper med hendene rundt munnen, som om de satt i hver sin båt. En hatt triller forbi fiskebua. Ingen hører at den tilhører noen.*", "**Høytlesing.** Hun leste det for Eskil. Han sa: «Siste setning er best. Kan du slutte der?» Hun hadde egentlig to setninger til. Hun strøk dem."] },
          `Legg merke til at det tredje utkastet ikke er mye lengre enn det første. Det er bare mer *presist*. *Som om de satt i hver sin båt* sier alt om avstanden mellom folk som står rett ved siden av hverandre.

### Rekkefølgen leser for deg
En skildring trenger en vei for øynene. Velg én:

- **utenfra og inn:** dalen → bygda → torget → hatten
- **nært til fjernt:** hånda på rekkverket → trappa → salen
- **først det alle ser, så det ingen legger merke til.** Den siste gir ofte den beste avslutningen.

Hopper du fram og tilbake, blir leseren svimmel.`,
          { regel: "Sjekk skildringen din:\n\n- Har jeg brukt minst to sanser?\n- Har jeg strøket *det er* og *det var* der jeg kan?\n- Har jeg ett godt bilde, ikke fem halvgode?\n- Står alle verbene i samme tid?\n- Vet leseren hvilken stemning det er, uten at jeg har sagt det?" },
          { feil: "Mange avslutter en skildring med å forklare den: *Det var en veldig skummel stemning.*", rett: "Har du skildret godt, vet leseren det allerede. Har du ikke det, hjelper ikke forklaringen. Stryk den siste setningen og se om teksten klarer seg. Som oftest blir den bedre." },
          `I oppgavene under skal du skrive selv. Ikke begynn med en ferdig setning. Begynn med ett minutt i ro og sju stikkord.`
        ],
        oppg: [
          O(1, "Fortelling eller skildring?\n\na) Lamin løp ned trappa, snublet og mistet lykta.\n\nb) Nederst i trappa luktet det jord. En dråpe hang under røret og ble tyngre.", "a) fortelling b) skildring"),
          O(2, "Skriv sju stikkord om et sted du kjenner godt. Minst fire av dem skal handle om andre sanser enn synet.", "Du vurderer selv. Eksempel fra et bakeri: varme mot ansiktet, bakepapir som krøller seg, søt gjær, klirring, mel i luftrøret, gul lampe, noen som nynner.", { linjer: 3 }),
          O(3, "Bruk stikkordene fra forrige oppgave til en skildring på fem til sju setninger. Velg en vei for øynene, og skriv hvilken du har valgt.", "Du vurderer selv med sjekklista. Les teksten høyt, og stryk den setningen du snubler i.", { linjer: 8 }),
          O(4, "Skriv det samme stedet én gang til, tretti år senere. Alle er flyttet. Bare to ting fra den første teksten skal være igjen.", "Du vurderer selv. Virker den andre teksten sterkere fordi leseren husker den første? Da har du brukt et gjentak med vilje.", { linjer: 8 })
        ]
      },
      {
        navn: "Dikt på scenen", ferd: ["l6-dikt"], km: "KM14176 KM14171", antall: [1, 0, 0, 1, 0],
        inn: [
          `Nederst på side 4 i heftet har noen skrevet en linje med blyant: *Regn, regn, regn, regn.* Wiktoria kjente den igjen. Den er fra et dikt av **Sigbjørn Obstfelder**, fra den første boka hans, som kom i 1893. Han var 27 år og fra Stavanger, der de kan litt om temaet.`,
          { les: "Regn", av: "Sigbjørn Obstfelder, fra «Digte» (1893). Rettskrivingen er gjort litt mer moderne.", dikt: true, tekst: `En er en, og to er to –
vi hopper i vann,
vi triller i sand.
Zik zak,
vi drypper på tak,
tik tak,
det regner i dag.

Regn, regn, regn, regn,
øsende regn,
pøsende regn,
regn, regn, regn, regn,
deilig og vått,
deilig og rått!

En er en, og to er to –
vi hopper i vann,
vi triller i sand.
Zik zak,
vi drypper på tak,
tik tak,
det regner i dag.` },
          `Les det høyt. Så en gang til mens du trommer med to fingre i bordet. Merker du at det er vanskelig å lese det *langsomt*? Det er med vilje.

**Rytmen** i et dikt kommer av at noen stavelser er tunge og andre er lette. **Rimet** gjør at ord henger sammen i lyd: *vann – sand, zik zak – tik tak, øsende – pøsende.* Og hvem er egentlig *vi* i diktet? Det er dråpene selv. Diktet **besjeler** regnet.`,
          { f: takt([[["En", 1], ["er", 0], ["en,", 1], ["og", 0], ["to", 1], ["er", 0], ["to", 1]], [["vi", 0], ["hop-", 1], ["per", 0], ["i", 0], ["vann", 1]]]), t: "Store sirkler er tunge stavelser. Første linje marsjerer. I den andre får vi to lette på rad, og da *hopper* den." },
          `### Et dikt som ikke rimer
I den samme boka står et helt annet dikt. Slik begynner og slutter det:`,
          { les: "Jeg ser (utdrag)", av: "Sigbjørn Obstfelder, fra «Digte» (1893). Rettskrivingen er gjort litt mer moderne.", dikt: true, tekst: `Jeg ser på den hvite himmel,
jeg ser på de gråblå skyer,
jeg ser på den blodige sol.

Dette er altså verden.
Dette er altså klodenes hjem.

En regndråpe!

[…]

Jeg ser, jeg ser …
Jeg er visst kommet på en feil klode!
Her er så underlig …` },
          `Ingen rim. Likevel hører du at det er et dikt. **Gjentakelsen** *Jeg ser* går igjen som en puls. **Linjene** er delt med vilje. *En regndråpe!* får stå helt alene, slik at du stopper og ser opp. Det tomme rommet rundt er også en del av diktet.

Den som sier *jeg* her, er **diktets jeg**. Det trenger ikke være Obstfelder selv. Vi vet ikke om han følte seg som en fremmed på jorda. Vi vet at *jeg-et* gjør det.`,
          { regel: "Slik leser du et dikt:\n\n1. Les det høyt én gang uten å tenke.\n2. Les igjen: Hva *ser* og *hører* du?\n3. Hvilken stemning får du, og hvilke ord gir deg den?\n4. Hva kan det handle om? Vis det med ord fra diktet." },
          { eks: "Skriv et kort dikt om noe som er stille.", los: ["Skriv en vanlig setning: *Når heisen stopper mellom to etasjer, ser alle ned i gulvet, og ingen sier noe.*", "Del den i linjer. Hvor vil du at leseren skal vente?\n\n> Når heisen stopper\n> mellom to etasjer,\n> ser alle ned.", "Stryk det du kan klare deg uten: *i gulvet, og ingen sier noe*. Vi skjønner det.", "Gi det en siste linje som åpner i stedet for å lukke:\n\n> Når heisen stopper\n> mellom to etasjer,\n> ser alle ned.\n> Jeg teller sko."] },
          { feil: "Mange tror at et dikt må rime, og at det har ett hemmelig svar.", rett: "Rim er ett av mange virkemidler. Og et dikt kan bety flere ting. Men du kan ikke si *hva som helst*: Tolkningen din må kunne vises med ord som faktisk står der." }
        ],
        oppg: [
          O(1, "Finn tre par som rimer i «Regn».", "Eksempler: vann – sand, tak – zak (og tik tak), øsende – pøsende, vått – rått"),
          O(2, "Les «Regn» høyt som om dråpene er redde, og så som om de er på ferie. Hvilken passer best? Bevis det med to ord fra diktet.", "På ferie passer best, for det står at det er *deilig*, og de *hopper* og *triller*. Du kan også ha andre ord som bevis."),
          O(3, "Hvorfor tror du «En regndråpe!» står helt alene i «Jeg ser»? Hva ville skjedd hvis den sto midt på en linje?", "Alene får den ekstra kraft, og leseren stopper opp slik jeg-et gjør når noe treffer hen. Den ser til og med ut som en dråpe: liten og alene på et stort ark. Midt på en linje ville vi lest forbi.", { linjer: 4 }),
          O(4, "Skriv et dikt på seks til ti linjer om noe du ser fra vinduet. Begynn tre av linjene med *Jeg ser*. Den siste linja skal være noe du *ikke* ser.", "Du vurderer selv. Les diktet høyt, og flytt linjeskiftene til pausene sitter der du vil ha dem.", { linjer: 9 }),
          O(5, "Skriv en prolog til *Da fossen tidde*: et dikt på åtte til tolv linjer som leses før teppet går opp. Det skal få publikum til å bli stille uten at noen ber dem om det. Velg selv om det skal rime.", "Du vurderer selv. Prøv det på noen. Ble de stille? Hvilken linje var det som gjorde det?", { linjer: 11 })
        ]
      }
    ],
    samf: BOKER["norsk-6"].v.vegg6("29. oktober", [["3. akt: Isen", "stopper fossen", "én natt."], ["Siste replikk:", "«Hysj. Hør.»"], ["Hva skulle Jenta", "gjøre i 4. akt?"]], ["Halfdan", "Johan"]),
    sam: ["**Vendepunktet** er stedet der noen forandrer seg eller tar et valg. **Handlingen** er det som skjer, **temaet** er det teksten får deg til å tenke på.", "Velg én **synsvinkel**, og hold deg til den. Korte setninger gir fart, lange gir ro. Et **frampek** hvisker.", "Ny person, ny linje. Komma etter sluttegnet: *«Kom inn», sa hun.* En replikk skal gjøre en jobb.", "**Sammenligning** (som), **metafor** (er) og **besjeling** (ting gjør som mennesker). Bruk flere sanser, sterke verb og få, gode bilder.", "I et **dikt** er rytme, rim, gjentakelse, linjeskift og tomrom virkemidler. Vis tolkningen din med ord fra diktet."]
  }
]];
}
