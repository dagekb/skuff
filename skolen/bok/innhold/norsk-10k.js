/* Norsk 10, kapittel 11: Stryk (s10-bearbeide, s10-retorikk, s10-rett-tekst, s10-skriv). Torgny lagmanns tale: Snorre, Olav den helliges saga, Gustav Storms oversettelse 1899. Gina Krog: «Stemmeret for kvinder», foredrag 27. november 1885 (virksommeord.no). Studien om faste plasser: Clément og Bukley 2017. Utkast 11, rektors brev og Vildes artikkel er skrevet for boka. */
{
const { nn, da, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, chat10, manus10, merk10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, BRUN10, BRUNM10, GRO10, GRA10, LIL10, KANT10 } = BOKER["norsk-10"].v;
const U11 = [["HALVARD", "Hei, alle sammen, og velkommen til dere alle! Jeg heter Halvard, og jeg stammer, så denne talen kan ta litt lengre tid enn den egentlig skulle ha gjort, og det håper jeg dere har forståelse for. [1]"],
["IBEN", nn("Eg heiter Iben. Vi har bytt, for då må vi tenkje før vi seier noko. Det er eigentleg litt morosamt, for eg skriv eigentleg bokmål, og Halvard skriv eigentleg nynorsk. [2]")],
["HALVARD", "I august kjente vi ikke hverandre, og det var ikke noens feil. Kommunen slo sammen to skoler og glemte bordene."],
["IBEN", nn("Vi åt der vi sat, og vi sat der vi høyrde til. Fire meter linoleum kan vere breiare enn ein fjord, og med det meiner vi at det kan kjennast langt å gå bort til nokon, sjølv om det ikkje er det. [3]")],
["HALVARD", "Så en fredag sto det plutselig et brunt bord på feil plass. Vi vet fortsatt ikke hvem som satte det der, og det får vi kanskje aldri vite. En i 9B tok på seg skylden og fikk 214 likerklikk."],
["IBEN", nn("Så kom Hodan. Ho sette seg. Det var utruleg modig gjort av henne, og noko vi alle kan lære veldig mykje av. [4]")],
["HALVARD", "Det var bare et bord. Det var vi som satte oss. For det handler jo ikke om bord. Det handler om mennesker. [5]"],
["IBEN", nn("Vi treng ikkje seie at vi alltid kjem til å hugse kvarandre. Det gjer vi ikkje. Men vi kjem alltid til å hugse bordet. Takk til Åsne, som har lese alle utkasta, og til rektor, og til kommunen, trass alt.")],
["HALVARD", "Det vi vil si med alt dette, er at det er viktig å inkludere alle, å tørre å ta det første steget og å huske at små ting kan ha stor betydning. Det tar vi med oss videre på reisen. [6]"],
["IBEN", nn("Til hausten begynner alle på ein ny stad. Der kjem det til å stå bord, og nokre av dei står feil.")],
["HALVARD", "Sett deg."], ["IBEN", nn("Ta med mat.")], ["HALVARD", "Ja, det var alt vi hadde. Tusen takk for oppmerksomheten! [7]"]];
const utkast11 = () => boks10(`<div style="display:flex;justify-content:space-between;font-weight:600;border-bottom:1px solid ${KANT10};padding-bottom:5px;margin-bottom:.6em"><span>Utkast 11</span><span>327 ord</span></div>` + U11.map(([h, t]) => `<p style="margin:0 0 .42em;padding-left:1.4em;text-indent:-1.4em"><b style="font-size:.82em;letter-spacing:.05em">${h}</b>&nbsp; ${T(t).replace(/\[(\d)\]/g, `<b style="display:inline-block;text-indent:0;text-align:center;min-width:1.35em;border-radius:50%;background:${ROD10};color:#fff;font-size:.78em;line-height:1.35em">$1</b>`)}</p>`).join(""), { b: 610, bg: "#fffefa" });
const trapp = () => { const D = [["1. Innhold", "Sier teksten noe? Svarer den på bestillingen?", NES10], ["2. Oppbygning", "Kommer ting i rett rekkefølge?", GRO10], ["3. Setninger", "Kan det sies kortere og klarere?", BOTN10], ["4. Rettskriving", "Komma, og/å, dobbel konsonant", ROD10]]; return ark10(620, 262, D.map(([a, b, f], i) => { const w = 210 - i * 0, x = 6 + i * 26, y = 8 + i * 62; return r10(x, y, w, 50, f, 6) + t10(x + w / 2, y + 32, a, { s: 20, v: 700, f: "#fff" }) + t10(x + w + 14, y + 32, b, { s: 18, a: "start", v: 500 }); }).join(""), "Fire trinn nedover: " + D.map(d => d[0] + ": " + d[1]).join(" "), 580); };
const tinget = () => { const folk = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 17 - r; i++) folk.push(c10(48 + r * 16 + i * 33, 62 + r * 24, 9, ["#8d6b4a", "#6f7f61", "#7b6a86", "#a08256"][(i + r) % 4])); return ark10(620, 300, r10(0, 0, 620, 300, "#dfe8d5") + p10("M0 40Q150 6 310 26T620 30V0H0Z", "#bcd3d8") + folk.join("") + r10(120, 200, 66, 62, BRUNM10, 5) + c10(153, 192, 15, "#e8c39e") + p10("M138 184l5 -16l10 9l10 -9l5 16Z", "#d9a520") + r10(420, 206, 84, 56, BRUNM10, 5) + c10(440, 198, 14, "#e8c39e") + p10("M474 262V170", "none", "#5b4636", 26) + c10(474, 150, 16, "#e8c39e") + p10("M460 156Q474 214 488 156Q474 168 460 156Z", "#e9e6df") + t10(153, 286, "kongen", { s: 18, v: 600, f: SV10 }) + t10(424, 286, "jarlen", { s: 18, v: 600, f: SV10 }) + t10(500, 286, "Torgny", { s: 18, a: "start", v: 700, f: SV10 }), "Tegning av tinget: kongen med krone sitter til venstre, jarlen sitter til høyre, og ved siden av ham har Torgny reist seg. Bak dem står mange bønder.", 560); };
const brevRektor = tekst => boks10(avsn10(tekst), { b: 590, bg: "#fffefa", ekstra: "box-shadow:2px 3px 0 rgba(60,45,20,.12)" });
const ringt = (tekst, bg) => boks10(tekst.split("\n\n").map(p => `<p style="margin:0 0 .6em">${escT(p).replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, a, b) => `${a ? `<span style="text-decoration:line-through;text-decoration-color:${ROD10};text-decoration-thickness:2px">${a}</span> ` : ""}<b style="color:${ROD10}">${b}</b>`)}</p>`).join(""), { b: 590, bg: "#fffefa" });
const plasser = () => ark10(560, 232, p10("M66 186H530", "none", "var(--ink)", 2) + [["det korte kurset", "19 dager", 39, 150, GRA10], ["det lange kurset", "44 dager", 53, 360, NES10]].map(([a, b, n, x, f]) => r10(x, 186 - n * 2.6, 96, n * 2.6, f, 3) + t10(x + 48, 176 - n * 2.6, n + " %", { s: 21, v: 700 }) + t10(x + 48, 207, a, { s: 17, v: 600 }) + t10(x + 48, 227, b, { s: 17, v: 500 })).join(""), "To søyler: det korte kurset 39 prosent, det lange kurset 53 prosent.", 460);
const disp = () => { const D = [["Åpning", "«Ingen har bestemt …»"], ["Hva vet vi?", "to kurs, bilder hver time"], ["Hvorfor?", "slippe å forhandle"], ["Baksiden", "den som er ny"], ["Slutt", "flytt et bord"]]; return ark10(640, 118, D.map(([a, b], i) => r10(4 + i * 128, 10, 120, 44, [NES10, GRO10, GRO10, BOTN10, ROD10][i], 5) + t10(64 + i * 128, 39, a, { s: 17, v: 700, f: "#fff" }) + b.split(/(?<=^.{8,14}) /).slice(0, 2).map((l, j) => t10(64 + i * 128, 78 + j * 22, l, { s: 16, v: 500 })).join("")).join(""), "Disposisjonen: " + D.map(d => d.join(": ")).join(". "), 620); };
const REKTOR = `Kjære elever foresatte og venner av skolen!

Det er med stor glede jeg ønsker alle velkommen til avslutnings fest torsdag 17. juni. Når skolene ble slått sammen i fjor, viste vi ikke hvordan det skulle gå. Jeg husker at jeg gikk rundt i en tom kantine å tenkte at dette ble fint. Desverre tok jeg feil, men det ordnet seg etter hvert.

Elevene som har vært utrolig tolmodige har lært meg mye. Hvis det regner flytter vi serveringen inn. Alle må ta med seg litt og spise. Vi minner om at skolen er nøtte fri.

Talen blir holdt av to elever på 10. trinn. Jeg har ikke fått lese den på forhånd. Interresant blir det i hvert fall.

Vennlig hilsen
Arnfinn Moe, rektor`;
const REKTORRETT = `Kjære elever[|,] foresatte og venner av skolen!

Det er med stor glede jeg ønsker alle velkommen til [avslutnings fest|avslutningsfest] torsdag 17. juni. [Når|Da] skolene ble slått sammen i fjor, [viste|visste] vi ikke hvordan det skulle gå. Jeg husker at jeg gikk rundt i en tom kantine [å|og] tenkte at dette ble fint. [Desverre|Dessverre] tok jeg feil, men det ordnet seg etter hvert.

Elevene[|,] som har vært utrolig [tolmodige|tålmodige,] har lært meg mye. Hvis det regner[|,] flytter vi serveringen inn. Alle må ta med seg litt [og|å] spise. Vi minner om at skolen er [nøtte fri|nøttefri].

Talen blir holdt av to elever på 10. trinn. Jeg har ikke fått lese den på forhånd. [Interresant|Interessant] blir det i hvert fall.`;
const ARTIKKEL = `Ingen har bestemt hvor du skal sitte i kantina. Likevel vet du det. Hvorfor blir det slik, og hva skal til for at vi flytter oss?

Forskerne Gilles Clément og Angie Bukley (2017) fotograferte forelesningssalen hver time på to kurs, ett på 19 dager og ett på 44. Allerede den andre dagen begynte noen å havne på det samme stedet. Da det korte kurset var slutt, hadde 39 prosent fått en fast plass. I det lange hadde 53 prosent det (figur 1).

Hvorfor gjør vi dette? En mulig forklaring er at en fast plass sparer oss for en forhandling. Vi slipper å lure på om stolen er opptatt, og vi slipper å spørre. En vane er altså ikke latskap. Den er en avtale som ingen har sagt høyt.

Baksiden er at avtalen også gjelder dem som ikke var med på den. Den som er ny, ser bare ryggene. I august var ingen av de elleve bordene på Nesbotn blandet. I april var ti av dem det. Det skjedde ikke fordi noen ba oss om å være åpne. Det begynte da ett bord sto et annet sted enn det pleide.

Skal folk sitte annerledes, er det kanskje enklest å gjøre det litt uklart hvor de skal sitte.

**Kilder:** Clément, G. og Bukley, A. (2017). «Where Do You Sit in Class?». *Journal of Human Psychology*, 1(1). · Egne tellinger i kantina på Nesbotn 20. august 2026 og 29. april 2027.`;
const TORGNY = da(`Men den Konge, som nu er, lader ingen Mand vove at sige til ham andet end det ene, som han selv vil have […]. Nu vil vi Bønder, at Du skal gjøre Forlig med Olav Digre, Norges Konge, og gifte Din Datter Ingegerd med ham. […] Men om Du ikke vil have det, som vi siger, saa vil vi gaa imod Dig og dræbe Dig og ikke taale Ulov og Ufred af Dig. Saa har vore Forfædre gjort før; de stupte ned i en Kilde paa Mulating fem Konger, som havde været fulde af Overmod, som Du nu imod os. Sig nu strax, hvad Kaar Du vil vælge.`);
const KROG = da(`De fleste ting, som forhandles inden landenes lovgivende forsamlinger vedrører kvinder ligesaameget som mænd, enkelte sager kvinder mere end mænd. […] Er der rimelighed i, at kvinden ikke skal have indflydelse paa tilbliven af love, som angaar skole og kirke, moderens forhold til hendes barn, hustruens til ægtefællen, for ikke at tale om dem, som angaar hendes eget kjøns sikkerhed.

Jeg synes ogsaa, at vi af og til ser de sørgelige følger af, at mænd er alene om at give de love, som baade kvinder og mænd maa adlyde.

Altsaa fordi vi som menneskelige individer har interesser at forsvare, og fordi vi som kvinder har interesser at forsvare, kan vi fordre vor ret.`);

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Stryk", f: aapner10(11), laer: ["å bearbeide en tekst fra det store til det små", "å gi og ta imot tilbakemeldinger som hjelper", "å bruke etos, patos, logos og kairos uten å lure noen", "å finne feil i en hel tekst med system", "å gå fra bestilling til ferdig tekst i den sjangeren du velger"],
  inn: [`Torsdag 29. april lå det ti papirlapper på det blandede bordet, én for hver setning som hadde fått leve. Iben og Halvard flyttet på dem i to timer. De skrev det som manglet mellom lappene, og de skrev det i kor, og derfor ble det litt for mye av alt.

Utkast 11 er det første der begge er med hele veien. Det er også det første som nesten er en tale.`,
    { f: utkast11(), t: "Les det høyt, helst to stykker. Tallene viser til kommentarene i 11A." }],
  del: [
    { navn: "Fra det store til det små", ferd: ["s10-bearbeide"], km: "KM14194 KM14191 KM14186", inn: [
      `Tre personer fikk høre utkastet. De fikk ikke manus. En tale skal virke første gang, og da må de som gir råd, også høre den for første gang.`,
      { f: chat10([["Vilde", "Jeg ble med helt til fjorden. Så forklarte dere fjorden."], ["Hodan", nn("Eg var ikkje modig. Eg hadde mat.")], ["Åsne", nn("Kvifor seier de takk etter slutten?")], ["Iben", "Fordi man må si takk?", 1], ["Åsne", nn("De seier at de ikkje veit kven som sette bordet der. Kven har de spurt?")], ["Iben", "Alle. Alle femtiåtte.", 1]], 520), t: "Tre lyttere, etter første gjennomlesing." },
      `Åsne skrev tallet 58 i margen med blyant og så på det litt lenger enn et tall trenger. Så så hun på klokka og pakket sammen, for det var torsdag, og de måtte være ute av kantina før halv fire.

### Hva er en god tilbakemelding?

«Det var bra» er hyggelig og helt ubrukelig. Det samme gjelder «det var litt rart». En tilbakemelding som hjelper, har tre ledd: **hvor** i teksten, **hva** du opplevde, og gjerne et **spørsmål**. Se på Vilde. Hun sier *hvor* (fjorden) og *hva* (hun falt av da de forklarte). Hun sier ikke hva de skal gjøre. Det er deres jobb.

Når du får tilbakemelding, kan du sortere den i tre bunker:

- **Feil:** Hodan var ikke modig. Rett det med en gang.
- **Et sted leseren falt av:** Vilde og fjorden. Leseren har alltid rett i *at* hun falt av, men ikke alltid i hvorfor.
- **Smak:** «Jeg ville ha hatt med noe om fotball.» Si takk og gjør som du vil.

En språkmodell kan også gi tilbakemelding. Spør den om det samme som du ville spurt et menneske om: *Hvor mistet du tråden? Hva sier jeg to ganger?* Ber du den i stedet om å «gjøre teksten bedre», får du en annen tekst, og den var ikke din. Da er det heller ikke du som har lært noe.

### Rekkefølgen

Begynn alltid øverst:`,
      { f: trapp(), t: "Fra det store til det små. Hvorfor rette kommaene i et avsnitt du skal stryke?" },
      `Med utkast 11 gikk det slik:

**1. Innhold.** Punkt 4 er ikke sant, og punkt 6 kunne vært sagt om hva som helst. Dessuten er «reisen» kommet tilbake. Den ble strøket i kapittel 1, og den har gått hit til fots.

**2. Oppbygning.** Talen har tre slutter: punkt 6, «Ta med mat» og punkt 7. Bare én av dem er god. Stryk det som står etter.

**3. Setninger.** Punkt 1 ber om unnskyldning for å stamme. Punkt 2 har tre ganger *eigentleg*. Punkt 3 forklarer et bilde alle har forstått.

**4. Rettskriving** kommer til slutt, og den tar vi i 11C.

### Å stryke gjør vondt på en bestemt måte

Punkt 3 var Ibens stolthet. Hun forsvarte forklaringen i ti minutter. Så lenge hun snakket, var det tydelig for alle ved bordet at setningen *Fire meter linoleum kan være bredere enn en fjord* sto fint på egne bein, og at den andre halvparten var en krykke.

Det finnes et knep: Ikke slett. Flytt det du stryker, til et eget ark. Da er det ikke borte, og du tør mer. Nesten ingen henter noe tilbake.`,
      { eks: "Bearbeid åpningen av utkast 11 (punkt 1). Vis trinnene.", f: null, los: ["**Innhold:** Hva må salen vite? Hvem han er, at han stammer, og at det tar litt tid. *Ikke* at han er lei for det.", "**Oppbygning:** Navnet først. Hilsenen kan gå ut. De er der alt.", "**Setninger:** *Hei, alle sammen* og *velkommen til dere alle* sier det samme. *Litt, egentlig* og *håper dere har forståelse* gjør ham mindre enn han er.", "**Første forsøk:** «Jeg heter Halvard, og jeg stammer. Talen kan bli litt lengre enn planlagt.»", "**Andre forsøk:** «Jeg heter Halvard, og jeg stammer. Det betyr at talen varer litt lenger enn dere har tenkt. Dere har ingen steder å gå.»", "**Hva er vunnet?** 36 ord er blitt 23. Han ber ikke lenger om unnskyldning. Han lager en vits, og da kan de andre puste ut."] },
      { feil: "Det var utrolig modig, og noe vi alle virkelig kan lære veldig mye av.", rett: "Det var ikke modig. Hun hadde mat.\n\nNår en setning er vag, hjelper det ikke å gjøre den *sterkere*. Gjør den **sannere**. Forsterkerne *veldig, utrolig* og *virkelig* er ofte et tegn på at du vet at noe mangler." },
      { regel: "- **Innhold** først, så **oppbygning**, så **setninger**, og **rettskriving** til slutt.\n- God tilbakemelding: **hvor**, **hva** og et **spørsmål**.\n- Stryk det som blir sagt to ganger, og det som forklarer et bilde.\n- Slutt når du er ferdig.\n- Ta vare på det du stryker, i et eget dokument.", navn: "Husk" },
      { tenk: "Teksten har 327 ord, og det var plass til omtrent 360. Likevel tok den over fire minutter. Hvordan kan det ha seg?", svar: "Halvard har 169 av ordene, og han bruker omtrent ett minutt på 60 ord. Det blir 2 minutter og 49 sekunder. Iben har 158 ord og leser 120 i minuttet, altså 1 minutt og 19 sekunder. Til sammen 4 minutter og 8 sekunder, uten pauser. Det kommer altså ikke bare an på hvor mange ord det er, men på hvem som har dem." }
    ], oppg: [
      { grad: 1, sp: "Hvilken av disse tilbakemeldingene hjelper mest? Forklar.\na) «Slutten var kjedelig.»\nb) «Jeg trodde det var slutt da Iben sa ‘Ta med mat’, og så kom det mer.»\nc) «Kjempebra, dere er så flinke!»", svar: "b) Den sier hvor det skjedde, og hva lytteren opplevde. a) sier hva, men ikke hvorfor. c) er hyggelig, men gir ingenting å arbeide med." },
      { grad: 2, sp: "Skriv punkt 2 i utkast 11 på nytt så kort som mulig, uten å miste noe viktig.", svar: nn("Til dømes: «Eg heiter Iben, og eg skriv bokmål. I dag les eg nynorsk. Vi har bytt, for då må vi tenkje før vi seier noko.»") + " De tre *eigentleg* er borte, og *morosamt* er strøket. Er det morsomt, merker folk det." },
      { grad: 3, sp: "Punkt 6 er selve *budskapet* i talen, vil noen si. Bør det strykes likevel? Argumenter for og imot på 80–120 ord.", svar: "For å stryke: Budskapet ligger allerede i handlingen (Hodan satte seg, så satte de andre seg), og lytterne liker å finne det selv. Formuleringen kunne vært brukt om en hvilken som helst skole. Imot: I en stor sal vil noen gå glipp av poenget, og en tydelig setning hjelper. En løsning er å beholde én kort, konkret setning, som «Det var vi som satte oss»." },
      { grad: 4, sp: "Bytt en tekst på minst 250 ord med en annen. Gi tre tilbakemeldinger med *hvor*, *hva* og et *spørsmål*. Sorter så de du selv fikk, i tre bunker, og bearbeid teksten. Skriv til slutt 80 ord om én ting du *ikke* rettet deg etter, og hvorfor.", svar: "Et godt svar viser at du har tatt et valg. «Jeg beholdt den lange åpningssetningen, for den skal gjøre leseren andpusten» er en grunn. «Jeg orket ikke» er ikke det." },
      { grad: 5, sp: "Skriv om hele utkast 11 slik du mener det bør være. Høyst 360 ord. Husk hvem som har hvor mange ord. Du kan finne på en helt annen slutt. Ta vare på det du skriver. Du kan sammenligne med den ferdige talen i kapittel 12.", svar: "Det finnes ingen fasit. Regn ut tida: antall ord hos Halvard delt på 60, pluss antall ord hos Iben delt på 120. Les teksten høyt for noen som ikke har hørt den, og spør hvor de falt av." }
    ], antall: [1, 0, 1, 1, 1] },
    { navn: "Han som ventet med å reise seg", ferd: ["s10-retorikk"], km: "KM14192 KM14188 KM14197", inn: [
      `Året er rundt 1018. Kongene i Norge og Sverige er fiender, og folk på begge sider av grensen er lei av det. På tinget i Uppsala ber en jarl svenskekongen om å slutte fred og gifte datteren sin med Norges konge. Kongen reiser seg og kjefter ham ned. Så setter han seg, og det blir stille.

**Snorre** forteller hva som skjedde da:

> *men saa stod Torgny op. Men da han stod op, reiste alle Bønder sig op, de som før havde siddet, og alle strømmede til […] og vilde lytte til, hvad Torgny talte.*

Torgny er **lagmann**, den som kan loven utenat. Han er gammel, og skjegget rekker ned i fanget. Først forteller han om tre tidligere konger, og hvem i hans egen slekt som kjente dem. De var dyktige, og folk kunne snakke med dem. Så fortsetter han:`,
      { f: tinget(), t: "Tinget, slik det kan ha sett ut. Torgny er den som står." },
      { les: "Fra talen til Torgny lagmann", av: "Snorre, ca. 1230. Oversatt av Gustav Storm, 1899", tekst: TORGNY },
      `Bøndene slår på våpnene. Kongen reiser seg og sier at han vil gjøre som de vil.

### Hvorfor virket det?

**Etos.** Torgny trenger ikke skryte. Han nevner farfaren, faren og seg selv, og meningen er klar: Vi har kjent konger lenger enn du har vært konge. Etos er tilliten til den som snakker, og hans var der før han åpnet munnen. Derfor reiste folk seg.

**Logos.** Han sammenligner. Slik var kongene før, og slik er du. Så kommer et klart krav med to deler: fred og ekteskap.

**Patos.** Fem konger druknet i en kilde. Han roper ikke. Han forteller det som en opplysning.

**Kairos.** Dette er det viktigste. Han kunne ha avbrutt kongen. I stedet lot han ham snakke seg ferdig, og ventet til det var helt stille. Han valgte øyeblikket.

De tre appellformene arbeider altså sammen. Ber en oppgave deg om å finne «etos, patos og logos», så skriv helst om hvordan den ene *støtter* den andre.

### Er det redelig?

Talen til Torgny er en av de mest kjente i norrøn litteratur. Den er også en drapstrussel. Kongen ga seg ikke fordi han var overbevist, men fordi han kunne telle dem som sto der. Løftet holdt han ikke, forteller Snorre. Bryllupet ble det aldri noe av, og datteren ble siden giftet bort til en annen konge.

Det er verdt å huske: En trussel kan gi deg rett i dag, men den skifter ikke mening på noen. **Redelig retorikk** gir mottakeren en grunn hen kan *prøve*, og sjansen til å si nei.

Husk også hvem som skrev dette. Snorre var ikke der. Han levde to hundre år senere, og talen er hans. Han var selv politiker, og han likte åpenbart en bonde som kunne sette en konge på plass.`,
      { tab: [["Grep", "Hva det er", "Eksempel"], ["**Gjentakelse** (anafor)", "samme begynnelse flere ganger", "*Fordi vi er mennesker, fordi vi er kvinner*"], ["**Tretall**", "tre ledd, helst det lengste sist", "*et bord, en stol, en grunn til å bli*"], ["**Kontrast**", "to motsetninger ved siden av hverandre", "*Det var bare et bord. Det var vi som satte oss.*"], ["**Retorisk spørsmål**", "svaret er gitt", "*Hvem har råd til å sitte alene?*"], ["**Pause**", "ingenting, på rett sted", "*Sett deg.* (…) *Ta med mat.*"]] },
      `### Sett inn i en tale

I 11A ble åpningen til Halvard kortere. Se nå hva den gjør retorisk: *Jeg heter Halvard, og jeg stammer.* Det er **etos**, for han sier det selv før noen rekker å tenke det. *Dere har ingen steder å gå.* Det er **patos**, men i form av humor, og da slipper salen å synes synd på ham. *Det betyr at talen varer litt lenger.* Det er **logos**: en opplysning om hva som kommer til å skje. Tre appeller på 23 ord, og han trengte ikke kunne navnet på noen av dem.`,
      { eks: "Undersøk hvordan Torgny prøver å overbevise kongen. Skriv et avsnitt på ca. 100 ord.", f: null, los: ["**Situasjonen først:** Kongen har nettopp skjelt ut jarlen. Ingen andre tør si noe.", "**Velg to grep som henger sammen:** farfaren og faren (etos) og de fem kongene (patos).", "**Sitat:** «Saa har vore Forfædre gjort før».", "**Virkning:** Slekten er først et bevis på at han vet hva han snakker om. Så blir den en trussel.", "**Skriv:** «Torgny bygger tillit ved å vise til farfaren og faren, som kjente tidligere konger. Dermed snakker han på vegne av noe som er eldre enn kongen selv. Den samme slekten vender tilbake mot slutten, men da som trussel: ‘Saa har vore Forfædre gjort før’. Etos glir over i patos, og kongen forstår at mannen med det lange skjegget ikke gjetter. Talen virker, men mest fordi bøndene står rundt med våpen. Som argument for fred er den svakere: Torgny sier ikke hvorfor fred er best, bare hva det koster å si nei.»"] },
      { feil: "Han bruker patos ved at han bruker følelser i teksten.", rett: "Han nevner fem drepte konger uten å heve stemmen. Den rolige tonen gjør trusselen større, for den viser at han mener det.\n\nPatos er *navnet*. Du må si *hvordan* følelsen blir vekket, og *hva* den skal få noen til å gjøre." },
      { visste: "I antikken delte man arbeidet med en tale i fem: finne stoff, ordne det, formulere det, huske det og framføre det. Iben og Halvard har brukt åtte måneder på de tre første." },
      { regel: "- **Etos:** Hvorfor skal jeg tro på deg?\n- **Logos:** Hva er grunnen?\n- **Patos:** Hva står på spill?\n- **Kairos:** Hvorfor nå?\n- Vis hvordan de **støtter hverandre**.\n- Redelig: Mottakeren kan prøve grunnen og si nei.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Etos, patos eller logos?\na) «Jeg har kjørt denne bussen i 31 år.»\nb) «Bussen er i snitt tolv minutter for sein.»\nc) «I dag sto det en førsteklassing alene i snøen og ventet.»", svar: "a) Etos. b) Logos. c) Patos." },
      { grad: 2, sp: "Hva gjør Torgny *før* han kommer med kravet, og hvorfor?", svar: "Han forteller om tidligere konger som var dyktige og lyttet til folk. Det gir ham tillit, og det gir kongen en målestokk. Når kravet kommer, er sammenligningen allerede gjort i hodet på alle som hører på." },
      { grad: 3, sp: "Skriv tre åpninger (to–fire setninger hver) på en tale om at skolen bør ha lengre spisepause: én som bygger på etos, én på logos og én på patos. Hvilken ville du ha brukt for elevrådet, og hvilken for rektor?", svar: "Eksempel, etos: «Jeg har vært ordensvakt i kantina hele året.» Logos: «Vi har tjue minutter. Køen tar åtte.» Patos: «Hver dag kaster hun halve maten, for hun er den siste som får sette seg.» Tallene må være sanne. Mange ville valgt logos for rektor og patos for elevrådet, men det kan godt være omvendt." },
      { grad: 4, sp: "Sammenlign talen til Torgny med det Hodan sa til rektor i kapittel 1. Hvem bruker mest makt, og hvem overbeviser best? Skriv 150–200 ord med sitat fra begge.", svar: "Begge snakker rolig til en som er mektigere, og begge bygger etos på erfaring. Torgny har våpen bak seg og truer. Hodan har ingen makt, og hun gir rektor en grunn han må tenke over. Kongen holdt ikke løftet. Rektor fikk noe å tenke på. Et godt svar skiller mellom å *få viljen sin* og å *overbevise*." },
      { grad: 5, sp: "Skriv en tale på 250–300 ord til en som har makt over noe du bryr deg om. Bruk alle fire (etos, logos, patos, kairos) og minst to grep fra tabellen. Skriv så 80 ord om hva mottakeren kunne ha svart deg.", svar: "Et godt svar har ett tydelig krav, en grunn som kan prøves, og en åpning som passer til situasjonen. Svaret fra mottakeren bør være det *beste* motargumentet, ikke det dummeste. Er det bedre enn talen, skriver du talen om." }
    ], antall: [1, 0, 1, 1, 1] },
    { navn: "Rektors brev", ferd: ["s10-rett-tekst"], km: "KM14191 KM14194", inn: [
      `Rektor Arnfinn Moe hadde lært noe det siste året. Før han sendte ut invitasjonen til avslutningen, leverte han den til 10. trinn og spurte om de kunne se over den.

De så over den. Det tok femten minutter.`,
      { f: brevRektor(REKTOR), t: "Finn feilene før du leser videre. Det er tolv." },
      `### En plan for feiljakt

Alle gjør feil når de skriver. De som skriver godt, har en måte å *finne* dem på. På nynorsk brukte du tre runder i kapittel 10. På hovedmålet kan du mer, og da er det andre ting du må lete etter:

**Runde 1: punktum og komma.** Se etter setninger som begynner med *hvis, når, da, fordi, selv om*. Der skal det være komma før hovedsetningen fortsetter.

**Runde 2: småordene som ligner.** *Og/å, da/når, visste/viste, hver/vær/vært/verdt, de/dem.*

**Runde 3: ord som henger sammen.** Sett strek under hvert sammensatte ord. *Nøtte fri* er noe annet enn *nøttefri*.

**Runde 4: din egen liste.** De fem ordene du alltid stusser på.

Les gjerne **bakfra**, setning for setning, i den siste runden. Da klarer ikke hjernen å gjette, og du må lese det som faktisk står.`,
      { f: ringt(REKTORRETT), t: "Slik så brevet ut da rektor fikk det tilbake." },
      `### Kommaet du må tenke på

De fleste kommareglene sitter nå. Den vanskeligste handler om *som*-setninger, og der bestemmer **meningen**:

- *Elevene som har vært tålmodige, får kake.* Bare de tålmodige. *Som*-setningen peker ut hvem. Ett komma, der den slutter.
- *Elevene, som har vært tålmodige, får kake.* Alle får, og så blir det nevnt at de har vært tålmodige. *Som*-setningen er et innskudd. To kommaer.

Rektor mente den siste. Uten det første kommaet hadde halve trinnet begynt å regne på om de var tålmodige nok.

### Ord som ofte går galt`,
      { tab: [["Skriv", "Ikke", "Huskeregel"], ["dessverre", "desverre", "dess + verre"], ["interessant", "interresant", "én r, to s-er"], ["tålmodig", "tolmodig", "å tåle"], ["i hvert fall", "ihvertfall", "tre ord"], ["da jeg var liten", "når jeg var liten", "den gang *da*, hver gang *når*"], ["prøve å lese", "prøve og lese", "*å* foran infinitiv"], ["satt og leste", "satt å leste", "to ting på samme tid: *og*"]] },
      { eks: "Og eller å? «Hun begynte ___ le ___ måtte sette seg. Halvard sto ___ ventet. Det var ikke lett ___ la være ___ smile.»", f: null, los: ["**Prøv i fortid:** Kan verbet etterpå også stå i fortid, er det *og*.", "*Begynte … le:* «begynte lo» går ikke. **å** le.", "*… måtte sette seg:* Fortid, og en ny ting skjer. **og** måtte.", "*Sto … ventet:* To ting i fortid samtidig. **og** ventet.", "*Lett … la være … smile:* infinitiv begge steder. **å** la være **å** smile.", "**Ferdig:** «Hun begynte å le og måtte sette seg. Halvard sto og ventet. Det var ikke lett å la være å smile.»"] },
      { feil: "Hvis alle hjelper til blir vi ferdige før seks, og da kan vi og spise.", rett: "Hvis alle hjelper til, blir vi ferdige før seks, og da kan vi også spise.\n\nKomma etter leddsetningen når den står først. Skriv *også*, for *og* uten aksent leser de fleste som bindeordet. På nynorsk heter det " + nn("*òg*") + ", med aksent." },
      `Rektor fikk brevet tilbake med tolv rettelser og en liten lapp der det sto *Interessant blir det*. Han hengte lappen på kontoret.`,
      { regel: "- Legg teksten bort litt. Et kvarter hjelper.\n- **Fire runder:** tegn, småord, sammensatte ord, egen liste.\n- **Prøv i fortid** når du er i tvil om *og/å*.\n- Setninger med *som*: Peker de ut hvem? Ett komma. Er de et tillegg? To.\n- Les bakfra til slutt.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Sett inn *og* eller *å*:\na) Vi satt ___ pratet.\nb) Han glemte ___ låse.\nc) Hun prøvde ___ finne ut av det.\nd) Gå inn ___ se.", svar: "a) og b) å c) å d) og" },
      { grad: 2, sp: "Sett komma der det trengs:\na) Når bussen kommer må vi være klare.\nb) Broren min som bor i Bodø kommer på besøk.\nc) Hun leste avisa men husket ingenting.\nd) Boka jeg lånte var utrolig god.", svar: "a) Når bussen kommer, må vi være klare. b) Broren min, som bor i Bodø, kommer på besøk. (Har du flere brødre og peker ut én, er det bare komma etter *Bodø*.) c) Hun leste avisa, men husket ingenting. d) Boka jeg lånte, var utrolig god." },
      { grad: 3, sp: "Rett teksten: «Når jeg kom hjem i går viste jeg ikke at døren var låst. Jeg prøvde å ringe på, men ingen åpnet. Desverre hadde jeg lagt nøkkel knippet igjen på skolen. Naboen som er en hyggelig dame slapp meg inn og ga meg litt og drikke.»", svar: "«**Da** jeg kom hjem i går**,** **visste** jeg ikke at døren var låst. Jeg prøvde å ringe på, men ingen åpnet. **Dessverre** hadde jeg lagt **nøkkelknippet** igjen på skolen. Naboen**,** som er en hyggelig dame**,** slapp meg inn og ga meg litt **å** drikke.»" },
      { grad: 4, sp: "Forklar forskjellen på disse to setningene, og lag et eget par der kommaet endrer meningen:\n«Bordene som var brune, ble flyttet.»\n«Bordene, som var brune, ble flyttet.»", svar: "I den første ble bare de brune bordene flyttet. I den andre ble alle bordene flyttet, og alle var brune. Eget par, for eksempel: «Lærerne som sto på scenen, sang» og «Lærerne, som sto på scenen, sang»." },
      { grad: 5, sp: "Finn en nettside, et oppslag eller et brev med minst fem feil. Rett det, sorter feilene etter runde, og skriv en høflig melding på 60–80 ord til den som har skrevet det.", svar: "Et godt svar begynner med det som er bra eller viktig i teksten, peker på feilene uten å være ovenfra og ned, og tilbyr noe: «Jeg har lagt ved en rettet utgave, i tilfelle dere vil bruke den.» Kontroller at det du retter, faktisk er feil. Mange former er valgfrie." }
    ], antall: [1, 0, 1, 1, 1] },
    { navn: "Bestillingen", ferd: ["s10-skriv"], km: "KM14187 KM14188 KM14189 KM14190", inn: [
      `Elevrådet ville ha en tekst på veggen i kantina til høsten, for dem som begynner på 8. trinn. De spurte Vilde. Bestillingen var på én linje: *Noe om bordene, men ikke noe kjedelig.*

Vilde skrev den om til fem spørsmål før hun begynte. Du kan bruke de samme på enhver skriveoppgave:

1. **Hvem** skal lese det, og hvor lang tid har de? *13-åringer med mat i hånda. To minutter.*
2. **Hva** skal de sitte igjen med? *At det går an å flytte seg.*
3. **Hvilken sjanger** får til det? *Fagartikkel. De har hørt nok formaninger.*
4. **Hva vet jeg**, og hva må jeg finne ut? *Jeg har telt bord. Jeg trenger forskning.*
5. **Hva er vinkelen?** *Hvorfor blir vi sittende på samme plass?*

### Samme emne, åtte sjangrer

Emnet er bordene. Velger du sjanger, velger du også hva teksten kan gjøre:`,
      { tab: [["Sjanger", "Hva den gjør", "En første setning"], ["**Fagartikkel**", "forklarer", "Ingen har bestemt hvor du skal sitte."], ["**Leserinnlegg**", "vil ha noe gjort", "Flytt bordene. I dag."], ["**Essay**", "undersøker", "Jeg har aldri sittet på en stol uten å lure på hvem den tilhørte."], ["**Kåseri**", "får oss til å smile", "Et bord har fire bein og likevel ingen vilje."], ["**Novelle**", "lar noe skje med noen", "Hun holdt brettet med begge hender."], ["**Dikt**", "samler alt i lite", "fire bein / ingen av dem / på vei"], ["**Tolkning**", "leser en tekst for andre", "I «Rutetabellen» sier ingen hva de savner."], ["**Tale**", "samler et rom", "Dere har ingen steder å gå."]] },
      `### Disposisjon

Et stikkord per avsnitt er nok. Poenget er å se om rekkefølgen holder før du har skrevet fire hundre ord i feil retning:`,
      { f: disp(), t: "Disposisjonen til Vilde." },
      { les: "Hvorfor sitter vi alltid på samme plass?", av: "Vilde, 10A", tekst: ARTIKKEL },
      { f: plasser(), t: "Figur 1. Hvor mange som hadde fått en fast plass da kurset var slutt. (Clément og Bukley 2017)" },
      `### Hva er godt, og hva kunne vært bedre?

Spørsmålet i åpningen blir besvart. Kilden er nevnt der den blir brukt. Figuren viser tallene side om side, så teksten slipper å gjøre det. Hun forklarer hva en vane *er* med sine egne ord, og slutten gir leseren noe å gjøre.

En streng leser vil spørre: Var det et bord som sto feil, som *førte til* at folk blandet seg? Eller ville det ha skjedd uansett? Vilde skriver at «det begynte da», og det er riktig. Hadde hun skrevet «derfor», måtte hun ha visst det. Det er også bare to kurs, og de var for voksne studenter, langt fra en kantine ved en fjord. Ordene *en mulig forklaring* og *kanskje* er ikke feighet. De viser at hun vet hva hun ikke vet.`,
      { eks: "Du får bestillingen «Skriv om vennskap». Hvordan går du fra det til en åpning?", f: null, los: ["**Hvem og hvor?** Ikke oppgitt. Da velger du selv: medelever, skoleavis.", "**Smalne inn:** *Vennskap* er for stort. Hva vet du noe om? At du sluttet å snakke med en venn uten at noe hadde skjedd.", "**Vinkel:** Hva heter det når et vennskap bare *slutter*?", "**Sjanger:** Du har et spørsmål og ikke et svar. Det er et essay.", "**Åpning:** «Vi ble aldri uvenner, Jonas og jeg. Det hadde vært enklere å fortelle.»", "**Slutt i sikte:** Han hilser fortsatt med to fingre."] },
      { feil: "I denne teksten skal jeg skrive om vennskap, og først skal jeg si litt om hva vennskap er.", rett: "Vi ble aldri uvenner, Jonas og jeg. Det hadde vært enklere å fortelle.\n\nIkke skriv om at du skal skrive. Begynn med det." },
      `### Og så talen

«Vi har elleve setninger nå», sa Halvard. «Hva er bestillingen?»

Iben tenkte seg om. De hadde aldri spurt. *Fire minutter*, hadde rektor sagt i august. *Noe pent.*

«Jeg tror ikke vi skal si noe pent», sa hun. «Jeg tror vi skal si hvor man setter seg.»`,
      { f: igjen10(11) },
      { gjor: "**Din setning nr. 11.** Skriv den aller siste setningen i talen din. Den skal ikke forklare noe. Skriv så ned bestillingen din: Hvem er i rommet, og hva skal de gå ut med?" },
      { regel: "- Gjør bestillingen om til **fem spørsmål**.\n- Velg sjanger etter **hva teksten skal gjøre**.\n- **Disposisjon:** ett stikkord per avsnitt.\n- Førsteutkast uten stopp. Bearbeid ovenfra og ned.\n- Ikke skriv om at du skal skrive.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Hvilken sjanger passer best til bestillingen?\na) Få kommunen til å sette opp lys i undergangen.\nb) Forklar for 7. trinn hvorfor vi har to skriftspråk.\nc) Få folk på 17. mai-komiteens møte til å le av 17. mai-komiteer.", svar: "a) Leserinnlegg eller brev. b) Fagartikkel. c) Kåseri. Andre svar kan forsvares hvis du sier hva teksten skal gjøre." },
      { grad: 2, sp: "Skriv første setning til tre ulike sjangrer om emnet *nøkler*. Skriv hvilken sjanger det er.", svar: "Eksempler. Fagartikkel: «De eldste låsene vi kjenner, var laget av tre.» Kåseri: «Jeg eier elleve nøkler og fire dører.» Novelle: «Nøkkelen passet, og det var det verste.»" },
      { grad: 3, sp: "Finn tre steder der Vilde tar forbehold eller viser hvor hun har noe fra. Hva ville skjedd med tilliten hvis de ble strøket?", svar: "For eksempel: navn og årstall på forskerne, «En mulig forklaring», «kanskje enklest» og kildelista med datoene for tellingene. Uten dem ville teksten virket sikrere, men en kritisk leser ville stolt mindre på den, fordi det ikke går an å kontrollere noe." },
      { grad: 4, sp: "Skriv en sammensatt tekst på 250–300 ord til en vegg på skolen din: en fagartikkel med minst én figur du lager selv, tall du har telt opp, og minst én kilde i tillegg. Skriv bestillingen (fem spørsmål) øverst.", svar: "Et godt svar har en vinkel i form av et spørsmål, en figur med tittel og enhet som teksten viser til, og en kildeliste. Tellingene må ha dato og sted. Skill mellom det du har sett, og det du tror det skyldes." },
      { grad: 5, sp: "Velg en av tekstene du har skrevet i år, og lag den om til to andre sjangrer, 150–200 ord hver. Skriv 100 ord om hva hver sjanger fikk fram, som de andre ikke kunne.", svar: "Et godt svar viser at noe *måtte* endres: Novellen trenger en person og et øyeblikk, artikkelen et spørsmål og en kilde, diktet må ofre nesten alt. Refleksjonen bruker fagord som synsvinkel, vinkling og mottaker, og gir eksempel fra egne tekster." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14192 KM14194 KM14197 KM14191", inn: [
      `27. november 1885 holdt **Gina Krog** (1847–1916) foredrag i Norsk Kvinnesaksforening, som var knapt halvannet år gammel. Ingen kvinner i Norge hadde stemmerett. Mange av dem som satt i salen, var for bedre skoler og yrker for kvinner, men syntes at stemmerett var å gå for langt. Da Krog fikk lov til å holde foredraget, gikk lederen av foreningen av i protest. Lederen var en mann.

Hun visste altså at hun snakket til folk som *nesten* var enige. Det gjør noe med hvordan man argumenterer. Her er et utdrag. Les det høyt:`,
      { les: "Fra Stemmeret for kvinder", av: "Gina Krog, 1885", tekst: KROG },
      { f: boks10(`<b>Fire ledd i resonnementet</b>${["Lover handler om kvinner like mye som om menn.", "Noen lover handler mest om kvinner.", "Bare menn lager lovene.", "Altså har kvinner to grunner til å kreve stemmerett."].map((s, i) => `<p style="margin:.45em 0 0;padding-left:1.7em;text-indent:-1.7em"><b style="display:inline-block;width:1.7em;text-indent:0;color:${[NES10, NES10, ROD10, GRO10][i]}">${i + 1}</b>${s}</p>`).join("")}`, { b: 480 }), t: "Fjern ett av leddene, og se om resten holder." },
      `*Lovgivende forsamlinger* er Stortinget og andre lands parlamenter. *Vedrører* og *angaar* er det samme som angår. *Tilbliven* er det at noe blir til. *Hustruens til ægtefællen* betyr hustruens forhold til ektemannen. *Fordre* er å kreve, og *adlyde* er å lyde eller rette seg etter.

Legg merke til at hun ikke sier noe om menn som personer. Hun sier heller ikke at kvinner er bedre. Hun viser hvordan noe *er ordnet*, og hva som følger av det.

### Hva skjedde?

Noen dager etterpå stemte medlemmene over forslaget hennes, og det fikk stort flertall. I desember stiftet hun en egen forening for saken. Så begynte ventetida. I 1901 fikk kvinner med en viss inntekt stemme ved kommunevalg, og i 1907 ble det vedtatt at de også skulle få stemme ved stortingsvalg. Alminnelig stemmerett for kvinner kom i **1913**, 28 år etter foredraget. Krog fikk oppleve det. Da hun døde tre år senere, var hun den første kvinnen i Norge som ble begravet på statens bekostning.

Foredraget overbeviste altså salen på noen dager og Stortinget på 28 år. Noen taler må sies lenge før de virker, så de er sagt når tida er inne.

### Når du undersøker en gammel tale

Still de samme spørsmålene som du ville stilt til en tale fra i går: Hvem snakker, til hvem, hvor og når? Hva tror de fra før? Hva vil taleren at de skal gjøre? Se etter det spesielle: Hvorfor akkurat dette ordet, denne rekkefølgen, dette eksempelet? Bruk fagordene når de gjør forklaringen kortere, og la dem ligge ellers.

Vær også litt på vakt mot deg selv. Vi er enige med Gina Krog i dag, og da er det lett å tro at argumentene hennes er gode *fordi* vi er enige. Prøv dem som om du satt i salen i 1885 og var usikker.

Den samme prøven kan du bruke på din egen tale. Den er morsommere og litt verre.`
    ], oppg: [
      { grad: 1, sp: "Skriv det siste avsnittet hos Krog på dagens norsk.", svar: "For eksempel: «Fordi vi som mennesker har interesser å forsvare, og fordi vi som kvinner har interesser å forsvare, kan vi altså kreve retten vår.»" },
      { grad: 2, sp: "Finn og navngi to språklige grep i utdraget, og forklar hva de gjør.", svar: "For eksempel: «Er der rimelighed i …» er et retorisk spørsmål, og de som hører på, må svare nei selv. «fordi vi som … fordi vi som …» er gjentakelse (anafor), og den slår fast at det er to grunner, ikke én. «baade kvinder og mænd maa adlyde» er en kontrast til «mænd er alene om at give»." },
      { grad: 3, sp: "Rett teksten: «Når Gina Krog holdt foredraget i 1885 var det mange som ikke viste hva de skulle tro. Hun prøvde og overbevise dem med gode grunner, og det var desverre ikke alle som likte det. Kvinne saken hadde mange mot standere.»", svar: "«**Da** Gina Krog holdt foredraget i 1885**,** var det mange som ikke **visste** hva de skulle tro. Hun prøvde **å** overbevise dem med gode grunner, og det var **dessverre** ikke alle som likte det. **Kvinnesaken** hadde mange **motstandere**.»" },
      { grad: 4, sp: "Undersøk hvordan Gina Krog prøver å overbevise en sal der mange nesten er enige med henne. Skriv 200–250 ord med minst to korte sitater.", svar: "Et godt svar begynner i situasjonen: Tilhørerne er for forbedringer, men nøler. Krog bygger på logos: Lover angår kvinner, og bare menn lager dem. Hun velger eksempler alle i salen kjenner (skole, barn, ekteskap), og de gir også patos uten at hun hever stemmen. Hun sier *vi* og tar dem med seg. Vurderingen kan si at det var klokt å bygge på det de alt var enige om, eller at hun kunne ha svart tydeligere på frykten deres." },
      { grad: 5, sp: "Sammenlign Torgny og Gina Krog som talere. Hvilke midler har de, og hva risikerer de? Skriv en sammenhengende tekst på 300–350 ord. Bearbeid den ovenfra og ned, og legg ved det du strøk.", svar: "Et godt svar har ett spørsmål som bærer hele teksten, for eksempel: Hva gjør du når den andre har makten? Torgny har våpen og alder på sin side, Krog har bare grunner. Torgny vinner samme dag, og så brytes løftet. Krog vinner salen med en gang, men må vente i 28 år på resten av landet. Husk at Torgnys tale er skrevet av Snorre, mens Krogs er trykt slik hun selv ville ha den." }
    ] }
  ],
  sam: ["Bearbeid ovenfra og ned: innhold, oppbygning, setninger, rettskriving.", "En god tilbakemelding sier hvor, hva og stiller et spørsmål.", "Gjør en vag setning sannere, ikke sterkere.", "Etos, logos, patos og kairos støtter hverandre. En trussel overbeviser ingen.", "Feiljakt i fire runder. Prøv *og/å* i fortid.", "Gjør bestillingen om til fem spørsmål, og velg sjanger etter hva teksten skal gjøre."],
  samf: saaLangt10(11) }
]];
}
