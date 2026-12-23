/* Norsk 7, kapittel 7. Rammen står øverst i norsk-7.js. Uke 20: konvolutten kommer tirsdag 18. mai (mandag er 17. mai), avis nr. 7 kommer fredag 21. mai.
   Viktig for gåten: Brevet svarer på seks spørsmål, men bare fem sto på trykk. Diktet «Skoletrappa» er et akrostikon (S-I-N-D-R-E).
   Det blir ikke påpekt før i kapittel 10. Endres diktet, må de seks første bokstavene beholdes. */
{
const { chat7, PAPIR, BL, OSP, OSP2, GUL, ROD, BLAA, LILLA, GRONN, ORA, GRAA, MONO, p7, r7, c7, e7, g7, t7, ark7, pil7, maskin, logg, blad, avis, vegg, setn, maskinSvg, konvolutt, uker7 } = BOKER["norsk-7"].v;
/* Rytmen: store prikker for tunge stavelser, små for lette */
const takt7 = l => `<div style="display:grid;gap:12px;max-width:470px;margin:0 auto">${l.map(r => `<div style="display:flex;justify-content:center;gap:5px 7px;font-size:18px">${r.map(([o, t]) => `<span style="display:inline-flex;flex-direction:column;align-items:center;${t ? "font-weight:700" : "color:var(--svak)"}"><span>${escT(o)}</span><span style="width:${t ? 13 : 6}px;height:${t ? 13 : 6}px;border-radius:50%;background:${t ? ROD : GRAA};margin-top:${t ? 2 : 5.5}px"></span></span>`).join("")}</div>`).join("")}</div>`;
const bilde7 = (a, m, b, f, ut) => ark7(460, 140, `<g transform="translate(0 10)">` + r7(4, 12, 128, 52, `color-mix(in srgb,${f} 15%,var(--kort))`, 9, `stroke="${f}" stroke-width="2.4"`) + t7(68, 44, a, { s: 16.5 }) + r7(328, 12, 128, 52, `color-mix(in srgb,${f} 15%,var(--kort))`, 9, `stroke="${f}" stroke-width="2.4"`) + t7(392, 44, b, { s: 16.5 }) + pil7(134, 38, 160, 38, f) + pil7(326, 38, 300, 38, f) + r7(161, 1, 138, 76, "var(--kort)", 26, `stroke="${f}" stroke-width="2.4" stroke-dasharray="5 4"`) + m.map((q, i) => t7(230, 43.5 - (m.length - 1) * 9 + i * 18, q, { s: 14, v: 600 })).join("") + t7(230, 100, "Felles", { s: 13, v: 600, f }) + t7(230, 118, ut, { s: 15 }) + `</g>`, `${a} og ${b} har felles: ${m.join(" ")}. ${ut}`);
const snegle7 = (() => { const trinn = Array.from({ length: 5 }, (_, i) => { const y = 176 - i * 34, x = 14 + i * 16, h = i ? 26 : 66, b = 432 - i * 32; return r7(x, i ? y - 26 : 122, b, i ? 26 : 66, ["#77746b", "#827f75", "#8d8a80", "#98958a", "#a3a094"][i]) + p7(`M${x} ${i ? y - 26 : 122}H${x + b}L${x + b - 16} ${(i ? y - 26 : 122) - 8}H${x + 16}Z`, "#c4c1b5", "#7f7c72", 1.2); }).reverse().join("");
  return ark7(460, 192, trinn + `<g fill="none" stroke="#fdfdf8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="translate(150 156) scale(1.02)"><path d="M-44 20C-14 14 0 20 26 18C36 16 40 4 46 -4C52 0 52 12 46 18C38 25 -18 25 -44 20Z"/><path d="M4 16C-24 18 -26 -22 2 -22C26 -22 24 10 6 8C-8 6 -6 -10 4 -9"/><path d="M46 -4L51 -18M42 -2L39 -17"/></g>` + Array.from({ length: 26 }, (_, i) => p7(`M${(i * 71) % 460} ${(i * 47) % 176}l-3 11`, "none", "#7fa3bd", 1.6, `opacity=".75"`)).join(""), "Ei steintrapp i regn. På det nederste trinnet er det tegnet en snegle med hvitt kritt."); })();
const DIKT = `Skoletrappa har tretti trinn.
I dag talte jeg dem to ganger.
Nederst har noen tegnet en snegle med kritt.
Den er på vei opp.
Regnet har prøvd å viske den ut i to dager.

Ennå går den.`;
const kapittel7 = { navn: "Det rimer på ingenting", laer: ["å lese dikt på bokmål og nynorsk og snakke om form og innhold", "å forklare metaforer, sammenligninger og besjeling", "å velge virkemidler og leke med språket", "å grunngi det du mener, og ta vare på andre i en samtale"],
  inn: [`Det regnet på 17. mai. Musikkorpset spilte med dusjhetter over notene, og 17. mai-nummeret ble brukt som paraply av halve byen. Vilde regnet det som en seier.

Tirsdag morgen lå det en konvolutt i den røde kassa. Den var bulkete av regn utenpå og helt tørr inni.`,
    { f: logg([["Tirsdag 18. mai", "En konvolutt ble lagt i kassa før første time. Den inneholder to ark.", "Sindre"], ["Tirsdag 18. mai", "HAN SVARTE!!!", "Vilde"]]) },
    { f: maskin(`Til Ospeløvet

1. Fordi det blir stille når jeg skriver.
2. En snegle. Ikke den på forsiden. En til.
3. Han som låser opp. Men det har dere gjort.
4. Likevel.
5. Det dere gjør nå.
6. At noen skal le før jeg er ferdig.

Ingen`, { rot: -.6 }), t: "Det første arket" },
    `«Likevel», sa Magnhild. «Det er eit fint ord å like.»

Vilde leste svarene så fort at hun hoppet over noe viktig. Det gjorde kanskje du også. Vi kommer tilbake til det.`],
  del: [
    { navn: "Få ord, god plass", ferd: ["l7-dikt"], antall: [1, 0, 1, 0, 1], inn: [
      `Det andre arket var nesten tomt.`,
      { f: maskin(DIKT, { b: 560, vers: true }), t: "Det andre arket" },
      { f: snegle7, t: "Zofia gikk ut i regnet for å se etter. Den var der." },
      `«Det rimer ikke», sa Yusuf. «Er det da et dikt?»

Ja. Et **dikt** er en tekst der hvert ord veier mer enn ellers, og der *linjene* er en del av meningen. Linjene kalles **verselinjer**, og en gruppe linjer kalles en **strofe**. Mange dikt rimer. Mange gjør det ikke.

### Se på det hvite

Skriver du ned diktet som vanlig tekst, blir det sånn: *Skoletrappa har tretti trinn. I dag talte jeg dem to ganger …* Alle ordene er der, men noe er borte. Et **linjeskift** er en liten pause. Et **strofeskift** er en lang. Foran *Ennå går den* må vi vente et helt øyeblikk i det hvite. Så kommer de tre ordene helt alene, slik sneglen er alene på trappa.`,
      { eks: "Hva handler diktet om, og hva handler det *egentlig* om?", los: ["Handlingen: Noen teller trinn, ser en krittsnegle og ser at regnet ikke har klart å viske den ut.", "Hva er motsetningen? En liten, langsom snegle mot tretti trinn og to dager med regn. Den burde ha tapt.", "Hvilket ord snur det? *Ennå.* Det betyr at den har holdt ut til nå. Det lover ikke noe om i morgen.", "Temaet kan være *å holde ut*, eller *håp*. Forfatteren sier det ikke. Han eller hun viser oss en snegle."] },
      `### Når diktet synger

I mange dikt er det lyden som bærer. Dette er skrevet av Per Sivle (1857–1904). Han mistet moren sin da han var liten, og mange nordmenn har sunget diktet hans siden. Les det høyt.`,
      { les: "Den fyrste songen", av: "Per Sivle. Første og andre strofe, med litt nyere rettskriving", dikt: 1, tekst: `Den fyrste song eg høyra fekk,
var mor sin song ved vogga;
dei mjuke ord til hjarta gjekk,
og kunde gråten stogga.

Dei sulla meg so underleg
so stilt og mjukt te sova;
dei synte meg ein fager veg
opp frå vår vesle stova.` },
      { f: takt7([[["Den", 0], ["fyr", 1], ["ste", 0], ["song", 1], ["eg", 0], ["høy", 1], ["ra", 0], ["fekk", 1]], [["var", 0], ["mor", 1], ["sin", 0], ["song", 1], ["ved", 0], ["vog", 1], ["ga", 0]]]), t: "Rytmen: annenhver stavelse er tung. Den vogger, akkurat som vogga." },
      `Her er det **enderim**: *fekk* og *gjekk*, *vogga* og *stogga*. Linje 1 rimer med 3, og linje 2 med 4. Det mønsteret heter *kryssrim*. Rytmen er helt jevn, for det er jo en vuggesang det handler om. Form og innhold drar i samme retning.

Kan du ikke alle ordene? *Stogga* betyr stanse, *sulla* er å synge lavt, og *fager* betyr vakker. *Kunde* er en gammel skrivemåte.`,
      { feil: "Mange spør: «Hva *mener* dikteren egentlig?», som om diktet er ei kiste med ett riktig svar i.", rett: "Et dikt kan bety flere ting på en gang. Men ikke hva som helst. Tolkningen din er god når du kan peke på ordene som førte deg dit. «Sneglen er en ny elev» kan være en god tolkning. «Diktet handler om pizza» er det ikke." }],
      oppg: [
        { grad: 1, sp: "Finn i «Den fyrste songen»: a) to ord som rimer, b) antall strofer som er tatt med, c) antall verselinjer i hver strofe.", svar: "a) For eksempel *vogga* og *stogga*, *fekk* og *gjekk*, *sova* og *stova*. b) To. c) Fire." },
        { grad: 2, sp: "Skriv av diktet om skoletrappa, og flytt linjeskiftene slik du vil. Les begge høyt. Hva forandrer seg?", linjer: 7, svar: "For eksempel: Setter jeg *opp* alene på en linje, blir det mer trykk på at sneglen skal oppover. Pausene kommer andre steder, og andre ord blir viktige." },
        { grad: 3, sp: "Hvorfor tror du forfatteren teller trinnene «to ganger»? Hva forteller det om den som skriver?", linjer: 3, svar: "For eksempel: Han eller hun er alene, venter kanskje på noen eller har god tid. Den som går sammen med andre, teller ikke trinn." },
        { grad: 4, sp: "Lag et dikt på seks linjer om noe lite som holder ut. Det skal ikke rime. La den siste linja stå alene, og bruk høyst fire ord i den.", linjer: 7, svar: "For eksempel: *Under benken bor en sokk. / Den har vært der siden høsten. / Noen har sparket den. / Noen har feid rundt den. / I dag hadde den fått selskap av en vott. / · / De holder varmen.*" },
        { grad: 5, sp: "Sammenlign de to diktene. Bruk ordene *strofe, rim, rytme* og *linjeskift*. Hvilket av dem ville tapt mest på å bli skrevet som vanlig tekst?", linjer: 7, svar: "For eksempel: Sivle har to strofer, fast rytme og kryssrim, og vi ville fortsatt ha hørt rimene. Diktet om trappa har verken rim eller fast rytme. Der er det linjeskiftene og det hvite som gjør jobben, så det ville tapt mest." }] },
    { navn: "Når ordene låner klær", ferd: ["l7-sprakbilder"], antall: 1, inn: [
      `«Regnet har prøvd å viske den ut», leste Inga. «Regn kan ikke *prøve* noe.»

«Nei», sa Zofia. «Men nå liker jeg det ikke.»

Akkurat det er poenget. Et **språklig bilde** låner noe fra ett sted og setter det inn et annet, så du plutselig ser, hører eller føler det. Det finnes tre slag du bør kunne navnet på.`,
      { tab: [["Bilde", "Slik kjenner du det igjen", "Eksempel"], ["**sammenligning**", "har *som* eller *lik*", "Korridoren var stille **som** en låst dør."], ["**metafor**", "sier at noe *er* noe annet, uten *som*", "Korridoren **var** en låst dør."], ["**besjeling** (personifikasjon)", "gir liv og vilje til noe som ikke lever", "Regnet **prøvde** å viske den ut."]] },
      `### Hva har de til felles?

Et bilde virker bare når de to tingene har noe til felles. Spør alltid: *På hvilken måte ligner de?* Og husk at de ikke skal ligne på *alle* måter.`,
      { f: bilde7("tida", ["renner av sted", "og kommer", "aldri tilbake"], "ei elv", BLAA, "«Tida er ei elv.»"), t: "At elva er våt, har ingenting å si her." },
      { eks: "Forklar bildet *De sto der på rad, som sko i en gang* fra «Tre prikker».", los: ["Slaget: Det har *som*, og to ting blir satt ved siden av hverandre. Sammenligning.", "De to tingene: atten elever som har ledd av et bilde, og sko i en gang.", "Hva er felles? De står på rad, tett, nesten like. Og sko blir satt der fordi de andre skoene står der.", "Virkningen: Elevene virker som *ting* uten egen vilje. Det sier mer enn «de fulgte flokken», og det er litt uhyggelig."] },
      `### Døde metaforer

Noen metaforer er brukt så lenge at ingen ser dem lenger. *Stolbein. Flaskehals. Å falle i søvn.* Andre er blitt til **faste uttrykk**: *å ha is i magen* (være rolig), *å tråkke i salaten* (dumme seg ut), *å snakke rett fra levra* (si akkurat hva man mener). De kan ikke oversettes ord for ord. På engelsk har man ikke is i magen, men man kan *keep your cool*. Moren til Zofia sier «ikke mitt sirkus, ikke mine apekatter» når hun ikke vil blande seg inn i noe. På polsk er det helt vanlig.

En **klisjé** er et bilde som er slitt ut: *hvit som snø, rask som lynet*. Det er ikke feil, men leseren ser ingenting. Vil du at leseren skal våkne, må du lete videre. Hvit som hva, da? *Hvit som innsiden av et eple. Hvit som et ark ingen har turt å skrive på.*`,
      { feil: "Mange tror at alle setninger med *som* er sammenligninger: «Eleven som sto i trappa, hadde lue.»", rett: "Her binder *som* bare sammen to setninger. Test: Bytt *som* med *akkurat lik*. «Eleven akkurat lik sto i trappa» blir tull. «Stille akkurat lik ei låst dør» går an. Da er det en sammenligning." },
      `Sigbjørn Obstfelder ga ut den første diktsamlingen sin i 1893. Der begynner et av diktene slik:`,
      { les: "Jeg ser", av: "Sigbjørn Obstfelder. De tre første linjene, med å for aa", dikt: 1, tekst: `Jeg ser på den hvide himmel,
jeg ser på de gråblå skyer,
jeg ser på den blodige sol.` },
      `Mange lesere syntes det var merkelig. En sol kan ikke være blodig! Men tenk etter: Hvordan har den det, han som ser sola slik? Bildet forteller mindre om sola enn om øynene som ser den.`,
      { gjor: "Skriv ti hverdagsting på hver sin lapp (*tannbørste, buss, bestefar* …) og ti andre ting på ti andre lapper (*fyrtårn, løk, orkester* …). Trekk én fra hver bunke, og fullfør: «___ er et ___, for …». Den som ikke finner noe felles på ett minutt, må trekke på nytt.", navn: "Bildemaskinen" }],
      oppg: [
        { grad: 1, sp: "Sammenligning, metafor eller besjeling? a) *Bussen sukket og ga opp i bakken.* b) *Mobilen er et svart hull.* c) *Hun var lett som en fjær.* d) *Høsten kom på besøk uten å ringe på.*", svar: "a) Besjeling. b) Metafor. c) Sammenligning. d) Besjeling." },
        { grad: 2, sp: "Hva er felles? a) *Rommet mitt er en søppelplass.* b) *Ordene hennes var små nåler.* c) *Læreren er en vandrende ordbok.*", svar: "a) Rot, ting som ligger overalt. b) De stikker og gjør vondt, selv om de er små. c) Begge har svar på hva ord betyr." },
        { grad: 3, sp: "Hva betyr uttrykkene? Slå opp hvis du er usikker. a) *å få blod på tann* b) *å kaste inn håndkleet* c) *å gå på limpinnen* d) *å være midt i smørøyet*", svar: "a) Få lyst på mer. b) Gi opp. c) La seg lure. d) Være på det beste stedet, midt i det." },
        { grad: 4, sp: "Bytt ut klisjéene med et bilde du aldri har hørt: a) *sulten som en ulv* b) *mørkt som i en sekk* c) *sint som et tordenvær*", linjer: 3, svar: "For eksempel: a) sulten som en minibank på julaften b) mørkt som på innsiden av en hatt c) sint som en veps i en brusboks" },
        { grad: 5, sp: "Forklar hvorfor bildet ikke virker, og lag et bedre: *Kjærligheten er en motorvei. Den vokser sakte og trenger vann.*", linjer: 5, svar: "For eksempel: Bildet begynner med en motorvei og går over til en plante. En motorvei vokser ikke og trenger ikke vann, så leseren ser to ting på en gang. Bedre: *Kjærligheten er et tomatfrø i en melkekartong. Den vokser sakte, og noen må huske på den.*" }] },
    { navn: "Ett krydder om gangen", ferd: ["s7-virkemidler"], antall: [1, 1, 1, 1, 1], inn: [
      `Zofia hengte en kopi av diktet på døra, og nå ville alle skrive. Torsdag var kassa full: 31 dikt. Ni handlet om kjærlighet, seks om fotball og ett om begge deler. Yusuf leverte dette:`,
      { f: F.ark("Den ville, vakre, veldige vinden var en ulv, en tyv og en trompet som hylte tusen millioner ganger høyere enn alle verdens vinder i verden!!!", { tittel: "Yusufs vind", farge: "bla" }) },
      `«Jeg brukte alle virkemidlene», sa han fornøyd.

«Ja», sa Sindre. «Det er som å helle hele kryddersylta i suppa.»

Et **virkemiddel** er noe du gjør med språket for at leseren skal *merke* det. Da kan ikke alt være virkemidler. Skal noe stikke seg fram, må noe annet holde seg i ro. Regelen i et godt dikt, og i en god tale, er som på kjøkkenet: **ett krydder om gangen, der det trengs mest.**`,
      { tab: [["Hva du gjør", "Eksempel", "Hva det gir"], ["**gjentakelse:** sier det samme flere ganger", "Hver dag går jeg hit. Hver dag står du der.", "rytme, trykk"], ["**bokstavrim:** lar ord begynne på samme lyd", "Tolv tunge tønner tok taket.", "sprett, humor"], ["**kontrast:** setter motsetninger sammen", "Ute raste stormen. Inne sov katta.", "begge blir tydeligere"], ["**overdrivelse:** tar i mye mer enn det er", "Sekken veide mer enn skolen.", "humor eller følelse"], ["**tretall:** nevner tre ting på rad", "tre stoler, ei lampe og en regel", "rytme, og en siste som overrasker"]], t: "Fem krydder" },
      { eks: "Hjelp Yusuf. Behold ett virkemiddel, og gjør resten rolig.", los: ["Hva vil han si? At det blåste kraftig, og at det var litt nifst.", "Hvilket bilde er best? *Vinden var en ulv.* Tyven og trompeten må gå. Tre bilder på en gang blir ingen.", "Adjektivene *ville, vakre, veldige* sier ikke noe ulven ikke alt har sagt. Stryk.", "Ferdig: *Vinden var en ulv i natt. Den gikk rundt huset tre ganger og snuste ved døra.* Ett bilde, brukt helt ut."] },
      `Legg merke til siste steg. I stedet for å finne *flere* bilder gikk han *lenger inn* i det ene. En ulv gjør ting: går, snuser, venter. Det er mye mer å hente i ett godt bilde enn i ti halvgode.

### Kontrast er gratis

Kontrast er det mest undervurderte krydderet. Det trenger ingen fine ord. *Fire hundre stemmer på en gang. Jakka mi ligger på gulvet.* Stort mot lite. Lyd mot stillhet. Skal du skrive om noe trist, prøv å sette noe lyst ved siden av.

### Lek deg fram

Språk er det billigste leketøyet som finnes. Her er fem leker redaksjonen hadde på veggen den uka.`,
      { regel: `- **Én vokal:** Skriv en setning der bare én vokal er lov. *Den tette, hete elven renner helt ned.*
- **Snøball:** Første ord har én bokstav, neste har to, så tre. *Å, du ser bare gamle spøker.*
- **Akrostikon:** Les den første bokstaven i hver linje nedover, så står det et ord. Mange har fått et slikt til bursdagen sin.
- **Funnet dikt:** Klipp ut ord fra ei gammel avis, og legg dem i en ny rekkefølge.
- **Pangram:** Få med alle bokstavene i alfabetet i én setning.`, navn: "Fem språkleker" },
      `### På scenen

Et dikt på papir er bare halvferdig. Fredag holdt redaksjonen åpen scene i biblioteket. Den som leser høyt, har virkemidler papiret ikke har: **pauser, tempo, volum og blikk**. Merk av i teksten på forhånd: en skråstrek for kort pause, to for lang, en strek under det ene ordet i hver linje som skal ha mest trykk. Og så det vanskeligste: å la det være *stille* etter siste ord, til du har telt til to.`,
      { feil: "Mange leser dikt med «diktstemme»: høytidelig, syngende og likt fra ende til annen.", rett: "Les det som om du fortalte det til én person. Hvert linjeskift er en mulighet for en pause, ikke en plikt. Finn ut hva du mener i hver linje, så kommer stemmen av seg selv." },
      { visste: "Overdrivelse med det motsatte fortegnet heter *underdrivelse*. Nordmenn er berømte for den. «Det var ikke så verst» kan bety at det var fantastisk, og «litt friskt» brukes gjerne når båten holder på å kantre." }],
      oppg: [
        { grad: 1, sp: "Hvilket krydder er det? a) *Seks sultne søsken satt og spiste.* b) *Jeg har ventet i tusen år.* c) *Kom, sa hun. Kom, sa hun. Kom.* d) *Huset var stort. Mannen i det var liten.*", svar: "a) Bokstavrim. b) Overdrivelse. c) Gjentakelse. d) Kontrast." },
        { grad: 2, sp: "Lag en snøball-setning på minst seks ord, der hvert ord har én bokstav mer enn det forrige.", linjer: 2, svar: "For eksempel: *I en hel time sover katten.* (1, 2, 3, 4, 5 og 6 bokstaver.)" },
        { grad: 3, sp: "Skriv to setninger om en skolegård ved hjelp av kontrast. Bruk ikke ett eneste adjektiv.", linjer: 3, svar: "For eksempel: *I hjørnet hylte tjue unger etter en ball. Ved veggen bandt en gutt skolissene om og om igjen.*" },
        { grad: 4, sp: "Lag et funnet dikt: Velg ei side i ei avis, en bruksanvisning eller denne boka. Skriv av 12–20 ord i den rekkefølgen de kommer, og hopp over resten. Finn en tittel.", linjer: 7, svar: "For eksempel fra oppskriften på minavis: *Legg arket foran deg. / Brett ut igjen. / Skyv / til du ser det ovenfra.* Tittel: *Problemet*." },
        { grad: 5, sp: "Skriv en tale på åtte setninger til noe som skal kastes, for eksempel et par joggesko. Bruk ett tretall og én gjentakelse, og ikke noe mer. Marker pauser med / og //. Hold talen for noen.", linjer: 9, svar: "For eksempel: *Kjære sko. // Dere har vært til Spania, / til tannlegen / og i elva. // Dere sa aldri at dere var slitne. / Dere sa aldri at dere var våte. / Dere sa det bare med lukta. //*" }] },
    { navn: "Nummer seks", km: "KM14169 KM14176", inn: [
      `Det var Yusuf som oppdaget det. Han skulle skrive av svarene til avisa og la spørsmålene ved siden av, ett for ett. Så stoppet han.

«Det er seks svar.»

«Ja?» sa Vilde.

«Vi trykte fem spørsmål.»`,
      { rad: [{ f: F.ark("1. Hvorfor skriver du?\n2. Hva så du i går som ingen andre la merke til?\n3. Hvem ville du ha intervjuet hvis du jobbet hos oss?\n4. Hvilket ord liker du best?\n5. Hva skal til for at du skriver videre?", { tittel: "Trykt i nr. 6", farge: "bla" }) }, { f: F.ark("1. Fordi det blir stille når jeg skriver.\n2. En snegle. Ikke den på forsiden. En til.\n3. Han som låser opp. Men det har dere gjort.\n4. Likevel.\n5. Det dere gjør nå.\n6. **At noen skal le før jeg er ferdig.**", { tittel: "Svarene", farge: "rod" }) }] },
      `«Hva er du redd for?» sa Inga lavt. «Det er svaret på *det* spørsmålet. Det vi strøk.»

Zofia hadde visket ut tavla. Døra hadde vært lukket. De spurte hverandre, en etter en, om noen hadde fortalt det videre.

«Nei», sa Vilde. «Ikke jeg», sa Yusuf. Inga ristet på hodet, og Zofia også. «Eg har ikkje sagt det til nokon», sa Magnhild. «Ikke jeg heller», sa Sindre.

Alle seks snakket sant.`,
      { eks: "Hva kan vi slutte av dette?", los: ["Fakta: Spørsmål 6 ble skrevet på tavla torsdag 13. mai, strøket og visket ut. Det sto aldri i avisa.", "Fakta: Seks mennesker var i rommet. Ingen av dem har fortalt det til andre.", "Ingen (den som skriver) kjenner spørsmålet, for svaret passer nøyaktig.", "Slutningen: Da må den som skriver, ha vært *i rommet*."] },
      `Det ble stille lenge.

«Det er en av oss», sa Yusuf.

### Hva gjør vi nå?

Vilde ville spørre rett ut, runde på runde, til noen ble rød. Magnhild sa nei, og forklarte hvorfor.

Journalister har et ord for det: **kildevern**. Har noen fortalt deg noe og bedt om å være ukjent, røper du ikke hvem det er, ikke til politiet, ikke til sjefen og ikke til bestevennen din. Vær Varsom-plakaten kaller kildevernet et grunnleggende prinsipp i et fritt samfunn. Tenk hva som ville skjedd uten: Den som ser noe galt på jobben sin, ville aldri tørre å si det til ei avis.

«Men det er jo *vår egen avis!*» sa Vilde.

«Nettopp», sa Inga.`,
      ...[0, 4].map(i => ({ f: chat7([["Vilde", "Jeg klarer ikke å la være å lure."], ["Zofia", "Man kan lure uten å spørre."], ["Yusuf", "Vi har svaret på hvorfor han ikke sier det. Nummer seks. Han er redd noen skal le før han er ferdig."], ["Inga", "Eller hun."], ["Yusuf", "Eller hun. Så da er det det vi må ordne. Ikke hvem."], ["Vilde", "Hvordan ordner man det?"], ["Sindre", "Ved å ikke le, kanskje."]], i, i + 4), t: i ? "Fra møtet onsdag 19. mai" : undefined })),
      `De ble enige om to ting. De skulle lete videre etter spor i *tekstene*, for det må en leser få lov til. Men ingen skulle presse noen i rommet. Og så skrev de tre regler på et ark og hengte det over bordet:`,
      { regel: `1. Den som leser opp, får lese **ferdig** før noen sier noe.
2. Det første du sier, skal være noe du **la merke til**, ikke noe du synes er dumt.
3. Det som blir lest her, blir **her** til den som har skrevet det, sier noe annet.`, navn: "Reglene over bordet" },
      `### Et dikt om å være Ingen

Magnhild kom med ei bok dagen etter. Emily Dickinson levde i USA fra 1830 til 1886. Hun skrev nesten 1800 dikt, og bare en håndfull ble trykt mens hun levde, de fleste uten navnet hennes. Etter at hun døde, fant søsteren hennes resten. Ett av dem begynner sånn:`,
      { les: "I’m nobody! Who are you?", av: "Emily Dickinson. Trykt første gang i 1891. Oversatt for denne boka", dikt: 1, tekst: `{en:I’m nobody! Who are you?}
{en:Are you nobody, too?}
{en:Then there’s a pair of us – don’t tell!}
{en:They’d banish us, you know.}

Jeg er Ingen! Hvem er du?
Er du også Ingen?
Da er vi to, så ikke si det!
De ville jagd oss bort, vet du.` },
      `«*Da er vi to*», sa Zofia. «Det er jo det motsatte av å være alene.»

Hun skrev linja på en lapp og la den i kassa. Uten navn.`,
      { snakk: "Regel 3 sier at det som blir lest i rommet, blir der. Når er det riktig å bryte en slik regel? (Tenk på noe som er farlig for den som skriver eller for andre. Da skal du si fra til en voksen du stoler på. Alarmtelefonen for barn og unge har nummer 116 111.)" }],
      oppg: [
        { grad: 1, sp: "Hvem var i rommet torsdag 13. mai? Skriv alle seks.", svar: "Vilde, Yusuf, Zofia, Sindre, Inga og Magnhild." },
        { grad: 2, sp: "Forklar *kildevern* med egne ord til en som går i 4. klasse. Bruk et eksempel.", linjer: 2, svar: "For eksempel: Hvis noen forteller avisa noe viktig og ber om å få være hemmelig, sier ikke avisa hvem det var. Det er som når du lover å ikke si hvem som fortalte deg at brusen i automaten er gammel." },
        { grad: 3, sp: "Kan vi være helt sikre på at Ingen er en av de seks? Finn to andre forklaringer, og vurder hvor sannsynlige de er.", linjer: 2, svar: "For eksempel: 1. Noen sto utenfor og hørte det. Mulig, men døra var lukket. 2. Svar 6 er bare noe Ingen ville si, uten å kjenne spørsmålet. Mulig, men det passer påfallende godt. 3. En av dem lyver. Boka sier at alle snakket sant." },
        { grad: 4, sp: "Hva betyr det at *noen skal le før jeg er ferdig*? Skriv om en gang noen avbrøt noe du holdt på med, eller finn på en slik situasjon. Hva skjedde med resten?", linjer: 3, svar: "For eksempel: Jeg skulle vise et trylletriks og mistet kortene. Alle lo, og jeg lo også. Men jeg viste aldri slutten, og den var det beste." },
        { grad: 5, sp: "I diktet til Dickinson er det fint å være ingen. Er det alltid det? Skriv en strofe på fire linjer som svarer henne, enten du er enig eller uenig.", linjer: 2, svar: "For eksempel: *Jeg er Noen. Jeg står her. / Jeg har en jakke og en krok. / Du kan godt være Ingen, du, / så lenge noen vet hvem du er.*" }] }],
  sam: ["Et **dikt** har verselinjer og strofer. Noen har enderim og fast rytme, andre bæres av bilder.", "**Sammenligning** har *som*, **metafor** sier at noe *er* noe annet, **besjeling** gir liv til ting.", "Bruk **ett virkemiddel om gangen**, og gå heller lenger inn i det: gjentakelse, bokstavrim, kontrast, overdrivelse, tretall.", "En god tolkning kan peke på ordene i teksten.", "**Kildevern:** Den som har bedt om å være ukjent, skal få være det."] };
BOKER["norsk-7"].mer = [...(BOKER["norsk-7"].mer || []), () => [kapittel7]];
}
