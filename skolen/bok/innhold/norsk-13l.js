/* Norsk VG3, kapittel 12: eksamen, vurdering, språkvask, muntlig og svaret på det store spørsmålet (s13-eksamen, s13-vurdering, s13-sprakvask, l13-muntlig, s13-fagsamtale, s13-fri). Se merknaden øverst i norsk-13.js. */
{
const { BLA13, OKER13, ROD13, GRO13, LIL13, GRA13, SV13, KANT13, nn, p13, r13, c13, t13, ark13, boks13, merk13, kjede13, manus13, dor13, dorkort13 } = BOKER["norsk-13"].v;

// Fem timer = 300 minutter, delt i fire
const timer13 = (() => { const D = [["Lese og velge", 30, GRA13, "9.00"], ["Kortsvar", 55, BLA13, "9.30"], ["Langsvar", 185, OKER13, "10.25"], ["Korrektur", 30, ROD13, "13.30"]]; let x = 14; const k = 612 / 300;
  return ark13(640, 168, D.map(([n, m, f, kl], i) => { const w = m * k, u = r13(x, 48, w - 3, 58, f, 5) + t13(x + w / 2 - 1, 84, m + (i === 2 ? " minutter" : ""), { s: 20, f: "#fff", v: 700 }) + t13(x + (i ? 2 : 0), 130, kl, { s: 17, a: "start" }) + t13(i === 3 ? x + w - 3 : x + (i ? 2 : 0), i % 2 ? 36 : 158, n, { s: 18, a: i === 3 ? "end" : "start", v: 700 }); x += w; return u; }).join("") + t13(626, 130 + 28, "14.00", { s: 17, a: "end" }), "Tidsplan: 30 minutter til å lese og velge, 55 til kortsvar, 185 til langsvar og 30 til korrektur, fra klokka 9 til 14.", 640); })();

// Fire stikkordskort
const kort13 = D => `<div style="display:flex;flex-wrap:wrap;gap:12px;max-width:640px;margin:0 auto">${D.map(([h, l], i) => `<div style="flex:1 1 270px;background:#fffdf6;color:${SV13};border:1.5px solid ${KANT13};border-radius:4px;padding:10px 14px;text-align:left;line-height:1.5"><b style="display:block;color:${[BLA13, GRO13, OKER13, ROD13][i]}">${i + 1}&nbsp; ${escT(h)}</b>${l.map(x => `<div>${T(x)}</div>`).join("")}</div>`).join("")}</div>`;

// Nora på gata, og fire dører med året de ble åpnet
const gate13 = (() => { const W = 640; let u = r13(0, 0, W, 300, "#1f2a36", 6) + r13(0, 232, W, 68, "#39444f") + p13("M0 262H640", "none", "#55626e", 3, `stroke-dasharray="26 20"`);
  u += r13(14, 60, 128, 172, "#59463a") + r13(50, 122, 56, 110, "#6d2f22", 2, `stroke="#2c130d" stroke-width="3"`) + c13(96, 180, 4, "#e2c264") + r13(30, 76, 30, 28, "#ffdf8f") + r13(96, 76, 30, 28, "#ffdf8f") + t13(78, 48, "Porten, i lås", { s: 17, f: "#fff", v: 700 });
  u += c13(204, 168, 11, "#f2d9c4") + p13("M190 236L198 184Q204 176 212 184L222 236z", "#c9d3dc") + r13(219, 214, 22, 17, "#8a5a34", 3) + t13(208, 146, "Nora", { s: 18, f: "#fff", v: 700 });
  [["Eksamen", "artium", 1882], ["Universitetet", "", 1884], ["Myndig", "som gift", 1888], ["Stemmerett", "for kvinner", 1913]].forEach(([a, b, y], i) => { const x = 280 + i * 92; u += r13(x, 104, 62, 128, ["#46586a", "#4a5a4e", "#6b5a45", "#5a4a63"][i], 2, `stroke="#0f1419" stroke-width="3"`) + c13(x + 52, 172, 4, "#e2c264") + t13(x + 31, 148, y, { s: 18, f: "#fff", v: 700 }) + t13(x + 31, b ? 70 + (i % 2 ? -26 : 0) : 70 - 26, a, { s: 15.5, f: "#fff", v: 700 }) + (b ? t13(x + 31, 90 + (i % 2 ? -26 : 0), b, { s: 15.5, f: "#fff", v: 500 }) : ""); });
  return ark13(W, 300, u, "Nora står på gata med en veske. Bak henne er porten i lås. Foran henne er fire dører med årstallene da de ble åpnet for kvinner: examen artium 1882, universitetet 1884, myndig som gift 1888 og alminnelig stemmerett 1913.", 640); })();

const VAAR = `Faen i støbejernssøilerne!
Faen i støbejernssøilerne!
Sss . . for en himmelsk slaphed,
sa..lig slap..hed!
Rødt i det grønne, grønt i det røde,
grønt i det grønne!
Vederlagskræfterne?

Faen i vederlagskræfterne!
Faen i vederlagskræfterne!
Det kvindfolk, som gaar derborte,
har hun sorg?
Hun skal klæ sig i blaat, blaaveisblaat,
hatten ranunkel!
Valsekiplagerne?`;
const VAAR2 = `Faen i valsekiplagerne!
Faen i valsekiplagerne!
Varme og . . . berberisser og . . . parasoller og . . .
og sommerfugler og . . .
og og og sølv i luften og sølv paa sjøen . .
Opvarter! Vin!
Huller paa hoserne?

Faen i huller paa hoserne!
Faen i huller paa hoserne!
Jeg har sol, jeg har skygge!
– hele verden!
Skulde bare havt . . en liden rødklædt
. . blond kjærest . . .`;

(BOKER["norsk-13"].mer = [...(BOKER["norsk-13"].mer || []), () => [{ navn: "Klokka ni", f: dor13(12), laer: ["å planlegge fem timer og velge riktig oppgave", "å bruke vurderingskriteriene på din egen tekst", "å vaske språket på begge målformer", "å legge fram og snakke om en faglig problemstilling", "å svare på spørsmålet boka begynte med"],
  inn: [`Klokka er åtte minutter på ni. Døra til gymsalen står åpen, og innenfor er det seksti pulter som ikke hører hjemme der. En vakt krysser av navn på en liste. Klokka ni blir døra lukket. For en gangs skyld er det de som er innenfor, som skal bevise noe.

Kapitlet har tre jobber. Det gjør deg klar for skriftlig eksamen i begge målformene og for den muntlige. Det lar deg se over skulderen på en som vurderer. Til slutt henter det fram dørkortene. Du har elleve. Det tolvte er tomt.`],
  del: [
    { navn: "Fem timer", ferd: ["s13-eksamen"], km: "KM14244 KM14239", inn: [
      `Skriftlig eksamen i norsk varer i fem timer, vanligvis fra klokka 9 til 14, uten forberedelsesdag. Alle kommer opp i hovedmålet. I tillegg kan du bli trukket ut til skriftlig eksamen i sidemålet, en annen dag og med et annet sett. Formen er den samme:`,
      { tab: [["Del", "Hva du gjør", "Lengde"], ["Oppgave 1: kortsvar", "Alle svarer på den samme oppgaven til ett eller to vedlegg.", "200–300 ord"], ["Oppgave 2: langsvar", "Du velger én av tre oppgaver. Det kan være en tolkning, en sammenligning, en retorisk analyse, en fagartikkel eller et essay.", "800–1300 ord er anbefalt"]], t: "Slik Utdanningsdirektoratet beskrev norskeksamen i 2026. Vedleggene kan være på begge målformene." },
      `Du må svare på begge oppgavene. To sensorer leser svaret uten å vite hvem du er.

Fra våren 2027 skal eksamen foregå i en *sikker nettleser*. Da skriver du i en tekstboks i eksamenssystemet og når bare de nettsidene settet lenker til, for eksempel ordbøkene. Hjelpemidler på papir er fortsatt lov. Oversettelsesprogrammer, samskriving og innhold laget av kunstig intelligens er ikke det. Detaljene kan endre seg. Se på udir.no i god tid, og spør læreren din.

### Fem oppgaveord

Oppgaven er en bestilling, og verbet sier hva som er bestilt. Den vanligste måten å bomme på er å levere noe pent som ingen har bedt om.`,
      { tab: [["Ord", "Du skal", "Til novellen i settet under"], ["gjøre rede for", "forklare klart og ordnet, uten å ta stilling", "Hva slags forteller har novellen?"], ["analysere", "ta fra hverandre og vise hvordan delene virker sammen", "Hvordan samarbeider replikkene og handlingene?"], ["tolke", "si hva teksten kan bety, med belegg", "Hva betyr det at far legger handa på vekta?"], ["sammenligne", "vise likheter og forskjeller, og hva de forteller", "Hvordan reiser de unge i to noveller hjemmefra?"], ["drøfte", "se saken fra flere sider og lande på noe", "Bør fortelleren ha sagt fra før?"]], t: "Ofte står det to verb i samme oppgave. Da må du gjøre begge deler." },
      `Møter du *reflektere* eller *utforske*, er det tanken i bevegelse sensor vil se. Strek under oppgaveordene før du leser vedleggene, og kontroller dem igjen til slutt.

### Regn på tida`,
      { f: timer13, t: "Ett forslag. 30 + 55 + 185 + 30 = 300 minutter." },
      `Prøv planen på en prøvedag og flytt på minuttene til de passer deg. To av dem bør du ikke røre: den første halvtimen og den siste. Den første sparer deg for å oppdage klokka tolv at du valgte feil. I den siste finner du språkfeil som er lette å rette og dumme å bli trukket for.

### Et helt sett

Under er et sett i samme form som det du får. Tekstene er nye for deg. Du kan ta tida og svare på det nå, eller lese videre og se hva to andre gjorde.`,
      { les: "Oppgavesett i norsk", tekst: `**Oppgave 1, kortsvar.** Les vedlegg 1. Gjør rede for noen virkemidler i diktet, og forklar hvilken funksjon de har. Skriv 200–300 ord.

**Oppgave 2, langsvar.** Velg én av oppgavene.

**A.** Les vedlegg 2. Tolk novellen.

**B.** Les vedlegg 3. Skriv en fagartikkel der du gjør rede for hvordan og hvorfor talemål endrer seg, og drøfter noen av påstandene i teksten.

**C.** Les vedlegg 1 og 4. Skriv et essay der du utforsker og reflekterer over innholdet i tekstene.`, av: "Settet er laget for boka." },
      { les: "Vedlegg 1: Vaar (Fra mine teknikerdage, 1890.)", dikt: true, tekst: VAAR },
      { les: "Vaar, slutten", dikt: true, tekst: VAAR2, av: "Sigbjørn Obstfelder: Digte (1893). Støbejernssøiler er støpejernssøyler. Vederlagskræfter holder en bue på plass. Valsekiplager sitter i en valsemaskin. Ranunkel og berberis er planter, og hoser er strømper." },
      { les: "Vedlegg 2: Vekta", tekst: nn(`Siste dagen er det ingen som handlar. Dei kjem likevel. Dei legg ei hand på disken, seier at det var synd, og går ut att.

Far står der han alltid har stått, mellom kassa og vekta. Han har teke på den kvite frakken. Eg pakkar.

– Har du teke hyllene bak?

– Ja.

– Og frysaren?

– Han òg.

Far vog alt. Då eg måtte stå på ein krakk for å sjå tala, fekk eg gjette. Eit eple: hundre og førti. Eit brev: tolv. Handa mi: hundre og åtti, dersom eg ikkje juksa. «Du held att», sa han når talet blei for lågt. «Du må leggje ho frå deg.»

På telefonen i lomma har eg ein e-post på fire linjer. Dei gler seg til å ta imot meg i Trondheim. Eg har hatt han i ni dagar.`), av: "Novelle, skriven for boka" },
      { les: "Vekta, slutten", tekst: nn(`Klokka halv fire kjem Solveig frå nummer seks. Ho vil ha to hekto servelat. Servelaten ligg i ein kartong ute i bilen. Far går ut og hentar han. Solveig og eg ser på klokka.

Han skjer fire skiver, legg dei på vekta og ventar til talet står stille.

– Hundre og nittiåtte, seier han.

– Det er då godt nok, seier Solveig.

Han skjer ei tynn skive til.

Når ho er gått, slår han av lyset i disken. Så tørkar han av vekta, først skåla og så glaset framfor tala.

– Du har vore stille i det siste, seier han.

– Eg er trøytt.

Han nikkar og legg frå seg kluten. Så legg han handa på vekta, heilt roleg, med handflata ned. Tala stig og stansar.

– Fire hundre og ti, seier eg, før eg har sett etter.

– Fire hundre og tolv.

Han let handa liggje litt. Så tek han ho bort, og vekta går attende til null.

– Din tur, seier han.

Eg tek handa ut av lomma.`) },
      { les: "Vedlegg 3: Vasen", tekst: `Mormor retter på meg. Hun gjør det slik andre plukker lo av en jakke, uten å tenke på at det sitter noen i den. «Det heter *kino*, ikke *sjino*», sier hun, og jeg sier *kino* pent og pyntelig og *sjino* igjen dagen etter.

Språket forfaller, mener hun, og hun er ikke alene. Men selv sier hun *mjølk* når hun er sint og *melk* når hun har gjester. Da hun var liten, var det moren hennes som rettet på henne. Hvem var det egentlig som begynte å ødelegge språket i denne familien?

De som klager, snakker om språket som om det var en vase, arvet og skjør. Jeg tror det ligner mer på en trapp i et gammelt hus. Den blir slitt der folk går, og det er slik du ser hvor de ville.`, av: "Leserinnlegg, skrevet for boka. Avsenderen er 19 år." },
      { les: "Vedlegg 4: Elleve faner", tekst: nn(`Eg skal lese. Eg har sagt det til to personar, så det er alvor. Fyrst må bordet ryddast. Under avisene ligg ei kvittering frå i fjor sommar, og ho må eg sjå litt på. To is, ein liter mjølk og ein fiskesluk. Kven av oss var det som fiska?

Når eg endeleg set meg, er elleve faner opne på maskina. Ingen av dei er den eg treng. Eg les om kor gamle skjelpadder kan bli. Det er ikkje latskap, dette. Eg er aldri så flittig som når eg let vere å gjere noko.

Klokka ti er bordet reint, og eg veit alt om skjelpadder. Boka ligg der og er tolmodig.`), av: "Personleg tekst, skriven for boka" },
      `### Hvilken av de tre?

Les alle vedleggene før du velger. Skriv én tese eller ett spørsmål til hver oppgave. Den som gir deg noe å si med en gang, er som regel den riktige, også når du hadde bestemt deg for en annen sjanger på bussen. Har du et leksikon av fagstoff om talemål i hodet, er B god. Har du en idé om vekta, er det A.

Lag så en disposisjon på fem–sju stikkord før du skriver den første setningen. Den tar ti minutter og sparer tretti.

### Når målet er sidemål

Kravene til innhold er de samme. For språket er de litt lavere, men sensor ser fort om du har øvd. Tre ting virker: Skriv på målformen fra første setning. Hold fast på én form av hvert ord gjennom hele teksten. Slå opp presens av de sterke verbene i ordboka, for der kommer feilene tettest. Er du i tvil, velger du ikke en blanding. Du velger en annen formulering.` ],
      oppg: [
        { grad: 2, sp: `Hvilket oppgaveord passer? a) «Vis hva som skiller fortellerne i de to utdragene.» b) «Hva mener du at vekta står for?» c) «Er det språket eller holdningen vår som forfaller? Vurder flere syn.»`, svar: `a) sammenligne b) tolke c) drøfte` },
        { grad: 2, sp: `Kaia bruker 45 minutter på å lese og velge, 70 på kortsvaret og vil ha 40 til korrektur. Hvor lang tid har hun til langsvaret?`, svar: `5 timer = 300 minutter. 300 − 45 − 70 − 40 = 145 minutter, altså 2 timer og 25 minutter.` },
        { grad: 3, sp: `Skriv en tese til oppgave A, en problemstilling til oppgave B og en åpningssetning til oppgave C.`, svar: `For eksempel: A) Far kan bare snakke om det som kan veies, og derfor bruker han vekta når han vil spørre. B) Hva må til for at en språkendring skal bli regnet som et forfall? C) Jeg vet hvor gammel en skilpadde kan bli, og jeg vet nøyaktig når jeg fant det ut.` },
        { grad: 4, sp: `Skriv kortsvaret til oppgave 1. Ta tida. Du har 55 minutter.`, svar: `Sammenlign med de to svarene i neste del. Kontroller at du har valgt høyst tre virkemidler, at hvert av dem har et eksempel, og at du har sagt hva de gjør.` },
        { grad: 5, sp: `Velg A, B eller C og skriv langsvaret på 800–1300 ord, på hovedmålet eller sidemålet ditt. La det ligge en dag før du vurderer det.`, svar: `Bruk kriteriene i neste del. Til B passer stoffet i kapittel 4, til C framgangsmåten i kapittel 10. Et godt essay lar de to vedleggene møtes: Studenten i «Vaar» banner over pensum, mens den andre later som hun eller han leser.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Over skulderen på sensor", ferd: ["s13-vurdering"], km: "KM14244 KM14239", inn: [
      `To sensorer skal lese svaret ditt. De kjenner deg ikke, og de har ikke lov til å gjette hva du mente. Alt de vet, står i teksten. Det er lettere å skrive for dem når du har sittet i stolen deres en gang.

### Fire spørsmål

Udir deler vurderingen i tre: *svar på oppgaven*, *struktur og sammenheng* og *språkføring og formelle ferdigheter*. Vi deler den siste i to, slik mange lærere gjør.`,
      { tab: [["Kriterium", "Sensor spør", "En typisk kommentar", "Hva du gjør"], ["Innhold", "Svarer du, med belegg og fagord?", "«God påstand, men hvor ser du det?»", "Sett inn et sitat eller pek på stedet."], ["Struktur", "Henger det sammen?", "«Avsnitt to kunne stått hvor som helst.»", "Gi det en temasetning, eller flytt det."], ["Språk og stil", "Er ordene presise, og passer tonen?", "«Fire setninger på rad begynner med *Dette*.»", "Sett et annet ledd først."], ["Formverk", "Er rettskriving, bøying og tegnsetting i orden?", "«Mange delte ord.»", "Søk opp ordene og skriv dem sammen."]], t: "Kommentar, kriterium og tiltak." },
      `Se på den siste kolonnen. «Skriv bedre» er ikke et tiltak. Når du får en tekst tilbake, bør hver kommentar bli til noe du kan gjøre på fem minutter.

### Tre trinn

Samme observasjon kan være svak, middels eller sterk. Det avgjør hva du gjør med den.`,
      { tab: [["", "Om far i «Vekta»"], ["Svak", "Far er snill og flink i jobben sin."], ["Middels", "Far er nøyaktig, for han skjærer en skive til selv om kunden er fornøyd."], ["Sterk", "Far skjærer «ei tynn skive til» selv om kunden er fornøyd. Han merker når to gram mangler, og derfor merker han også at barnet er blitt stille."]], t: "Lengden avgjør ikke. Den sterke setningen knytter to steder sammen." },
      `En lang setning kan godt være svak. «Far er en utrolig snill og omsorgsfull person som virkelig bryr seg om alle rundt seg, og det synes jeg er veldig fint å lese om» har 26 ord og ingen belegg.

### Kortsvaret: to utgaver

Oppgaven var: *Gjør rede for noen virkemidler i diktet, og forklar hvilken funksjon de har.*`,
      { f: merk13(`Diktet «Vaar» er skrevet av Sigbjørn Obstfelder og er fra 1893. Det handler om en student som er lei av skolen og heller vil ha det gøy om våren. Han banner mye. [1]

Forfatteren bruker mange virkemidler. Et virkemiddel er gjentakelse, for eksempel «Faen i vederlagskræfterne!», som står to ganger. [2] Det er også mange utropstegn og prikker. Utropstegnene viser at han er engasjert. [3] I tillegg bruker han farger som rødt, grønt og blått. Det gjør at man ser det for seg.

Diktet har ikke rim og er derfor moderne. [4] Det er skrevet på gammeldags norsk med ord som «kvindfolk» og «paa».

Til slutt ønsker han seg en kjæreste. Jeg synes diktet er morsomt, og mange elever kan nok kjenne seg igjen, siden man ofte er lei av skolen om våren. [5]`, ["Riktig, men sensor har lest diktet. Svaret begynner ikke før i neste avsnitt.", "Et godt eksempel. Hva gjør gjentakelsen?", "Funksjonen er så vid at den passer til alle utropstegn. Hva med prikkene?", "Frie vers er et godt poeng. Da må det sies hva de gjør med akkurat dette diktet.", "Koselig, men ikke bestilt."], { tittel: "Svar A" }), t: "Litt under middels. Eleven har funnet fem virkemidler og forklart nesten ingen av dem." },
      { f: merk13(`I «Vaar» (1893) lar Sigbjørn Obstfelder en teknikkstudent sitte ute i varmen med lærestoffet i hodet. Virkemidlene lar oss høre hvilken side som vinner. [1]

Det tydeligste er gjentakelsen. Tre fagord får samme behandling: «Faen i …!» to ganger på rad. To av dem dukker først opp med spørsmålstegn, som om noen hørte ham i leksa. «Vederlagskræfterne?» er et langt ord og tungt å få ut av munnen. Det våren har å by på, er derimot korte ord: «sol», «skygge», «Vin!». Ordlengden blir en del av motsetningen mellom plikt og lyst. [2]

Også rytmen skifter side. I «sa..lig slap..hed» deler prikkene opp ordet, så vi hører hvordan han synker sammen. Seinere går setningen i oppløsning: «og og og sølv i luften og sølv paa sjøen». Et fast versemål ville ha holdt ham på plass. I frie vers kan han slippe taket, og det er nettopp det han vil. [3]

Slutten tar brodden av opprøret. «Faen i huller paa hoserne» følger det samme mønsteret, men gjelder hull i strømpene. Nå er det fattigdommen han banner over. [4] Diktjeget roper at han har «hele verden», og i neste linje mangler han en kjæreste. Kontrasten gjør ham både morsom og litt ensom, og det holder diktet fra å bli bare en vits om en som ikke gidder. [5]`, ["Svarer med en gang, og «hvilken side» gir retning til resten.", "Ett virkemiddel fører til et annet: gjentakelse, så ordlengde. Belegg hele veien.", "Formen får en funksjon som henger sammen med innholdet.", "Ser at mønsteret fortsetter, men betyr noe nytt.", "Slutten løfter blikket uten å gjenta."], { tittel: "Svar B" }), t: "Et svært godt svar på rundt 210 ord. Tre virkemidler er nok.", stor: true },
      `### Langsvaret: oppgave A

Først et svar midt på skalaen. Legg merke til at eleven har funnet det meste som er å finne. Det som mangler, er å bli stående ved det.`,
      { f: merk13(`Novellen «Vekta» handler om en far som har butikk. Butikken skal legges ned, og fortelleren hjelper til med å pakke. Det kommer en dame som heter Solveig og vil ha servelat. Faren går ut i bilen og henter den, og så skjærer han fire skiver og veier dem. Det blir hundre og nittiåtte gram. Da skjærer han en skive til. Når hun er gått, snakker faren og fortelleren litt sammen, og faren legger hånda på vekta. [1]

Novellen har en førstepersonsforteller. Det gjør at vi kommer nærmere personen, og vi får vite hva fortelleren tenker. [2] Fortelleren har fått plass på en skole i Trondheim, men har ikke sagt det til faren. Det er en indre konflikt, for fortelleren vil reise, men får dårlig samvittighet. [3] Vi får vite at det er gått ni dager, og det er ganske lenge å holde på en hemmelighet.

Et viktig symbol er vekta. Den kan symbolisere at det er tungt å legge ned butikken, og at det er tungt å fortelle ting. Faren sier «Du må leggje ho frå deg», og det kan bety at fortelleren må legge fra seg hemmeligheten. [4] En vekt kan også symbolisere rettferdighet, for den er i balanse.`, ["Et referat. Det bruker plass som tolkningen trenger.", "Riktig, men gjelder alle jeg-fortellinger. Hva vet jeg-et som far ikke vet?", "Presist sett. Dette kunne ha vært åpningen.", "Det beste i svaret: En gammel replikk får ny mening. To setninger til, og dette er sterkt. I stedet kommer det et symbol som teksten ikke har noe belegg for."], { tittel: "Svar C" }), t: "Midt på skalaen, første del.", stor: true },
      { f: merk13(`Miljøet er en gammeldags butikk i nåtida. Det ser vi på den hvite frakken, disken og kundene som kjenner hverandre. Butikker blir lagt ned mange steder i Norge, så teksten er realistisk og aktuell. [1]

Språket er enkelt, med korte setninger, og det er på nynorsk. Dette gjør novellen lett å lese. [2] Det er også mye dialog, og det gjør teksten levende. Et eksempel er «Eg er trøytt». Dette er en kort replikk som viser at fortelleren ikke har lyst til å snakke.

Novellen har en åpen slutt. Faren sier «Din tur», og fortelleren tar hånda ut av lomma. Vi får ikke vite hva som skjer etterpå. Jeg tror at fortelleren forteller om Trondheim, fordi hånda kommer ut av lomma, og da er det ikke mer å skjule. [3]

Temaet er at man må være ærlig mot dem man er glad i. Hvis ikke, kan det gå ut over forholdet. [4] Novellen handler også om forholdet mellom foreldre og barn og om at ting forandrer seg. Jeg synes novellen er fin, for den viser at det kan være vanskelig å si noe selv om man er glad i hverandre. [5]`, ["Gode iakttakelser. Hva betyr miljøet for konflikten mellom de to?", "Nynorsk er ikke et virkemiddel, og «lett å lese» er ikke en funksjon. Den neste setningen om «Eg er trøytt» er mye bedre.", "God tolkning, og den har belegg.", "En moral i stedet for et tema. Teksten sier ikke hva noen bør gjøre.", "Her kommer tesen, i den aller siste setningen. Flytt den først."], { tittel: "Svar C, slutten" }), t: "Midt på skalaen, siste del. Svaret er kortere enn anbefalt, men lengden er ikke hovedproblemet.", stor: true },
      `Så et svar høyt på skalaen. Det er delt i tre her fordi det er langt.`,
      { f: merk13(`Når noe skal veies, må du slippe det. Den som holder igjen, får feil tall. I novellen «Vekta» er dette noe en butikkeier lærer bort til barnet sitt, og det er også det ingen av dem får til i resten av livet. Novellen handler om hvor vanskelig det er å si noe tungt til en man er glad i, og om at nærhet kan finne andre veier enn ordene. [1]

Handlingen varer én dag i ett rom. En familiebutikk legges ned, en siste kunde kommer, og vekta blir vasket. Under dette ligger en annen handling som bare leseren får vite om: Fortelleren er på vei til Trondheim og har tiet om det i «ni dagar». Opplysningen kommer i fortellerens tanker og aldri i en replikk. Dermed blir vi medskyldige i tausheten. Når far sier at jeg-et har vært stille, vet vi hvorfor, og vi får ikke sagt det til ham. [2]

Vekta er det sentrale symbolet, og den skifter betydning underveis. Først er den arbeid, for «Far vog alt». Så er den lek: Barnet får gjette hva et eple, et brev og en hånd veier. Til slutt er den et språk. Overgangen skjer i replikkene «Du held att» og «Du må leggje ho frå deg», som en gang handlet om en barnehånd på en skål. Den som har lest om e-posten, hører en annen mening: Den voksne hånda holder også igjen, og nå ligger den i en lomme rundt en telefon. Der ligger det også en fin ironi. Et brev veide «tolv» den gangen barnet sto på krakken. E-posten fra Trondheim er på fire linjer og veier ingenting. Likevel er den det tyngste i rommet, og den eneste tingen i butikken som far ikke har fått veid. [3]`, ["Åpner konkret, og tesen har to deler som resten av teksten skal vise.", "Går fra komposisjon til virkning: Hva gjør det med *oss* å vite?", "Følger ett symbol gjennom teksten i stedet for å slå fast hva det «er»."], { tittel: "Svar D: Fire hundre og tolv gram" }), t: "Et svært godt langsvar, første del.", stor: true },
      { f: merk13(`Språket er like sparsomt som menneskene. Replikkene er på noen få ord: «Ja», «Han òg», «Eg er trøytt». Ingen sier hva de føler, og fortelleren kommenterer det ikke. I stedet får vi tall. Novellen er full av dem: hundre og førti, tolv, hundre og åtti, ni dager, halv fire, to hekto. Tallene er tryggere enn ordene, for de kan kontrolleres. Nettopp derfor merker vi hva som *ikke* er tallfestet. Vi får vite at fortelleren har ventet i ni dager, men ikke hva det har kostet. [1]

Et annet motiv binder teksten sammen, og det er hendene. Kundene i åpningen kjøper ingenting. De «legg ei hand på disken, seier at det var synd, og går ut att». Siden følger barnehånda på skåla, hånda til far «med handflata ned» og til slutt hånda som kommer ut av lomma. Når folk i denne novellen mangler ord, legger de fra seg en hånd. Kundene gjør det for å si farvel. Kanskje er det også det far gjør. Butikken er jo borte i morgen, og det siste han veier der, er seg selv. [2]

Scenen med Solveig er viktigere enn den ser ut til. Servelaten er pakket bort, men far henter den. Hundre og nittiåtte gram er «godt nok» for kunden, men ikke for ham. Uten et eneste adjektiv har novellen fortalt hvem han er: en som merker når to gram mangler, og som gir dem uten å gjøre noe nummer av det. [3] Like etter sier han: «Du har vore stille i det siste.» Det er den samme nøyaktigheten. Også her har han merket at noe mangler, og denne gangen vet han ikke hvor mye.`, ["Fra stil til tolkning. Eleven spør hva det betyr at teksten teller.", "Følger et motiv ingen har pekt på i oppgaven, og våger et «kanskje».", "Handling som karakteristikk. Sitatene er korte og sitter i setningen."], { tittel: "Svar D, midten" }), t: "Språk, motiv og karakteristikk.", stor: true },
      { f: merk13(`Svaret er «Eg er trøytt», en replikk som lukker samtalen. Far presser ikke. Han legger sin egen hånd på vekta. Fortelleren gjetter «før eg har sett etter» og bommer med to gram. Så godt kjenner de hverandre. Tallet er det nærmeste novellen kommer en kjærlighetserklæring, og den er oppgitt i gram. Det er dessuten den gamle leken om igjen, med ombyttede roller: Nå er det hånda til far som ligger på skåla, og barnet som ikke trenger krakk. [1]

Man kan lese slutten mørkere. «Din tur» kan være et krav fra en far som har skjønt alt, og som vil ha en tilståelse. Jeg mener at rekkefølgen taler imot det. Han legger sin hånd fra seg først, og vekta får gå tilbake til null før han spør. [2]

Unge som må reise hjemmefra, finnes det mange av i norsk litteratur. I Arne Garborgs *Bondestudentar* (1883) drar Daniel til byen for å bli noe finere enn det han kommer fra, og han skammer seg over hjemmet sitt. Fortelleren i «Vekta» skammer seg også, men over noe annet: å dra akkurat når butikken dør. Det er ingen streng far å bryte med. Her er det vennligheten som gjør det vanskelig. En som er sint, kan man dra fra. En som skjærer en skive til, veier mer. [3]

Vi får ikke vite om det blir sagt noe om Trondheim. Novellen slutter i det øyeblikket hånda er ute av lomma og ennå ikke ligger på skåla. Da har fortelleren sluttet å holde igjen, og det er det eneste far noen gang har bedt om. [4]`, ["Den fineste detaljen i novellen er funnet og tolket.", "Tar en motlesning på alvor og avviser den med belegg.", "Linjen til tradisjonen viser en *forskjell*, og den gir ny innsikt i novellen.", "Slutten tar opp bildet fra åpningen, og nå betyr det mer."], { tittel: "Svar D, slutten" }), t: "Hele svaret er på litt over 800 ord. Det er innenfor det som er anbefalt.", stor: true },
      { tab: [["Kriterium", "Svar C", "Svar D"], ["Innhold", "Relevante momenter, noen med belegg. Mye blir nevnt og forlatt.", "Selvstendig tese, ett symbol fulgt hele veien, motlesning."], ["Struktur", "Ett avsnitt per virkemiddel, uten tråd mellom dem.", "Hvert avsnitt bygger på det forrige. Slutten svarer på åpningen."], ["Språk og stil", "Klart, men mange setninger begynner med *Det* og *Novellen*.", "Presist og variert, med egen stemme."], ["Formverk", "I orden.", "I orden."]], t: "De to langsvarene side om side. Formverket er like godt. Det er innholdet og strukturen som skiller." },
      `### Når sensorene er uenige

To lesere kan vurdere samme tekst ulikt. Derfor er de to, og derfor snakker de sammen. Uenigheten gjelder sjelden formverket. Den gjelder hvor selvstendig en tolkning er, eller om en digresjon i et essay har noe der å gjøre. Du kan ikke skrive for den ene av dem. Men du kan gjøre det lett for begge å finne det du er stolt av: Sett det beste poenget ditt først eller sist i avsnittet, ikke midt i en leddsetning.

### Bruk det på deg selv

Ta en tekst du har fått vurdert. Finn setningen du er mest fornøyd med, og spør om den er svak, middels eller sterk. Gjør det samme med den svakeste. Ofte er det ikke et nytt poeng som mangler. Det er én setning til etter det gode poenget, en som svarer på spørsmålet *og så?*` ],
      oppg: [
        { grad: 2, sp: `Hvilket kriterium gjelder kommentaren? a) «Du sier at slutten er ironisk, men viser ikke til noe.» b) «‘Superkult’ skurrer her.» c) «Konklusjonen kommer før drøftingen.» d) «*Visste* er skrevet med én s.»`, svar: `a) innhold b) språk og stil c) struktur d) formverk` },
        { grad: 3, sp: `Ta den fjerde merknaden til svar C på alvor: Skriv de to setningene som mangler.`, svar: `For eksempel: *Den gangen gjaldt det en barnehånd som jukset på vekta. Nå er det en hemmelighet som ligger i den samme hånda, og far vet det kanskje allerede.*` },
        { grad: 4, sp: `Skriv om svar A til et godt kortsvar uten å legge til nye virkemidler. Behold gjentakelsen, prikkene og de frie versene.`, svar: `Stryk hele første og siste avsnitt, og begynn med hva virkemidlene gjør sammen. Gi hvert av de tre en påstand, et sitat og en virkning. Har svaret under 200 ord til slutt, er det virkningene som er for korte.` },
        { grad: 5, sp: `Vurder et eget langsvar med tabellen over: Skriv én konkret merknad for hvert kriterium og ett tiltak til hver. Gjennomfør tiltaket du tror betyr mest, og begrunn valget.`, svar: `De fleste vinner mest på innhold eller struktur, for et kommatreff flytter lite hvis teksten er et referat. Er innholdet sterkt, kan formverket være det som holder karakteren nede. Begrunnelsen din bør vise til noe bestemt i teksten.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Det siste kvarteret", ferd: ["s13-sprakvask"], km: "KM14244", inn: [
      `Språkvask er ikke pynt. Det er å fjerne det som står mellom leseren og tanken. Gå fra det store til det små: først om svaret passer til oppgaven, så avsnittene, så setningene og til slutt ordene. Den som begynner med kommaene, risikerer å pusse setninger som skal strykes.

### Feilene som går igjen

Du har dine egne faste feil. De fleste gjør tre–fire slags feil mange ganger og nesten ingen av de andre. Finn dine i gamle tekster, og se etter dem først.`,
      { tab: [["Feil", "Slik tester du", "Galt", "Riktig"], ["Og/å", "Sett setningen i fortid. Bøyes begge verbene, er det *og*.", "Hun prøver og skrive.", "Hun prøver å skrive. Hun sitter og skriver."], ["Da/når", "*Den gang da, hver gang når.*", "Når hun var ti, flyttet de.", "Da hun var ti, flyttet de."], ["Dobbel konsonant", "Er vokalen kort? Hva betyr ordet med én?", "Leseren viste det ikke.", "Leseren visste det ikke."], ["Særskriving", "Si det høyt. Ett trykk er ett ord.", "en novelle samling", "en novellesamling"], ["Samsvar", "Finn subjektet. Er det flertall?", "Linjene er kort.", "Linjene er korte."]], t: "Fem tester, første halvdel." },
      { tab: [["Feil", "Slik tester du", "Galt", "Riktig"], ["Pronomen", "Ta bort den andre personen.", "Hun ga den til Omid og jeg.", "Hun ga den til Omid og meg."], ["Komma etter leddsetning", "Står leddsetningen først, skal det komma etter den.", "Når døra åpnes ser vi stua.", "Når døra åpnes, ser vi stua."], ["Komma ved *og*", "Kommer det en ny, hel setning etter *og*? Da skal det komma *foran*. Aldri etter.", "Hun reiste og, kom aldri igjen.", "Hun reiste og kom aldri igjen."], ["Setningsskille", "Er det to hele setninger? Da holder ikke komma alene.", "Diktet er kort, det har fire linjer.", "Diktet er kort. Det har fire linjer."]], t: "Fire tester til. De siste tre ser stavekontrollen sjelden." },
      `Stavekontrollen finner ord som ikke finnes. Den vet ikke hva du mente. *Viste* er et godt ord, *hoved person* er to gode ord, og *og* er riktig stavet hver gang. Sett dessuten kontrollen på riktig målform før du begynner å skrive, ellers får du enten rødt under alt eller ikke noe hjelp i det hele tatt.

### Lette på setningene

Tunge setninger oppstår når vi vil høres faglige ut. Kuren er nesten alltid den samme: Finn verbet, og finn ut hvem som gjør det.`,
      { tab: [["Tungt", "Lett"], ["gir en beskrivelse av", "beskriver"], ["på grunn av det faktum at", "fordi"], ["Det er slik at teksten slutter åpent.", "Teksten slutter åpent."], ["benytter seg av en rekke ulike virkemidler", "nevn dem: ironi og korte replikker"], ["i forhold til", "om, for, etter, sammenlignet med"]], t: "Fem tunge vendinger og hva de betyr." },
      { eks: `Vask denne setningen fra et langsvar: «I denne novellen er det slik at forfatteren gjør bruk av en symbolikk som er knyttet til vekta, og dette er noe som gjør at man som leser på mange måter får en følelse av at det er ting det er vanskelig å snakke om mellom faren og fortelleren, noe som også kommer fram gjennom dialogen.»`, los: ["*Finn tanken:* Vekta viser det de ikke får sagt. Dialogen er knapp av samme grunn.", "*Stryk* «I denne novellen er det slik at», «dette er noe som», «på mange måter» og «noe som også».", "*Sett inn verbet:* «gjør bruk av en symbolikk» blir «vekta måler».", "*Del i to:* «Vekta måler det far og fortelleren ikke klarer å si. Derfor er samtalen så kort og tallene så nøyaktige.»", "*Kontroll:* Fra 56 ord til 19. Meningen er den samme, og nå kan sensor finne den."] },
      `Ikke vask bort stemmen din. En setning kan være lang fordi tanken er det, og en gjentakelse kan være ment. Spør om ordet gjør en jobb. Gjør det en jobb, får det bli.

### Vask på nynorsk

På nynorsk finner du fleire feil hvis du leser etter én ordklasse om gangen, slik du gjorde i kapittel 6. Her er et avsnitt fra et sidemålssvar, før og etter:`,
      { feil: `Fortelleren vet noko som faren ikkje vet. Når han veier handa si, kommer sannheten nærare. Replikkene er korte, og dei gjev ein følelse av avstand.`, rett: nn(`Forteljaren veit noko som faren ikkje veit. Når han veg handa si, kjem sanninga nærare. Replikkane er korte, og dei gjev ei kjensle av avstand.`) },
      `Seks ord måtte rettes: *forteljaren*, *veit*, *veg*, *kjem*, *sanninga* og *replikkane*. *Følelse* måtte ikke. Ordet står i Nynorskordboka, men eleven likte *kjensle* bedre, og da måtte *ein* bli *ei*. Verbene er verst fordi de er vanligst. Søk på *vet* og *kommer* i din egen tekst før du gjør noe annet.

Har du nynorsk som hovedmål og skriver på bokmål, går det andre veien: Søk på *kva*, *-ane* og *ikkje*, og kontroller at *de* er subjekt og *dem* er objekt.

### Det aller siste

Les teksten høyt for deg selv, eller med leppene hvis du sitter i en gymsal. Der du snubler, snubler leseren. Kontroller til slutt tre ting som ikke har med språk å gjøre: Har du svart på begge oppgavene? Står det hvilken av A, B og C du har valgt? Er kildene ført opp?`,
      { regel: `**Fire blikk:** oppgaven, avsnittene, setningene, ordene. I den rekkefølgen, og med dine egne tre faste feil på en lapp.`, navn: "Når du har et kvarter igjen" } ],
      oppg: [
        { grad: 2, sp: `Rett setningene: a) «Han klarte ikke og svare.» b) «Når romanen kom ut i 1883, ble det bråk.» c) «Hoved personen er redd.» d) «Hvis vi snur på det blir bildet et annet.»`, svar: `a) Han klarte ikke å svare. b) Da romanen kom ut i 1883, ble det bråk. c) Hovedpersonen er redd. d) Hvis vi snur på det, blir bildet et annet.` },
        { grad: 3, sp: `Vask setningen, og bruk høyst 15 ord: «Forfatteren har valgt å benytte seg av et språk som er preget av at det er mange korte setninger, og dette er med på å skape en følelse av uro.»`, svar: `For eksempel: *De korte setningene skaper uro.* Fem ord. Har du plass igjen, kan du bruke dem på å vise hvor.` },
        { grad: 4, sp: nn(`Vask avsnittet til god nynorsk: «Obstfelder bruker lange ord når han skriver om skolen, og korte når han skriver om våren. Dette viser hvor mye han lengter ut. Diktjeget kommer aldri så langt som til å lese.»`), svar: nn(`Døme: *Obstfelder bruker lange ord når han skriv om skulen, og korte når han skriv om våren. Det viser kor mykje han lengtar ut. Diktjeget kjem aldri så langt som til å lese.*`) + ` *Skole* er også riktig på nynorsk. *Bruker* er riktig med *-er*, for det er et svakt verb. *Dette* kan stå, men blir ofte *det*.` },
        { grad: 5, sp: `Lag en språkvask-lapp til deg selv ut fra tre gamle tekster: tre feil du gjør ofte, en test til hver og ett eksempel fra dine egne setninger. Bruk lappen på en tekst du ikke har levert ennå, og skriv ned hvor mange feil du fant av hver sort.`, svar: `En god lapp er kort nok til å huskes. Fant du ingen feil av den ene sorten, er den kanskje ikke lenger blant dine tre. Da bytter du den ut.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Si det høyt", ferd: ["l13-muntlig", "s13-fagsamtale"], km: "KM14243", inn: [
      `Muntlig eksamen i norsk er lokal. Det vil si at den ikke er lik over hele landet. Du får en forberedelsesdel, legger fram noe, og så blir det samtale med en lærer og en sensor. Hvor lang tid du får, og hvordan oppgaven ser ut, får du vite på skolen. Det som er likt overalt, er hva de ser etter: om du kan bruke faget mens du snakker.

### En problemstilling som orker å bli snakket om

Et emne gir et foredrag. En problemstilling gir en samtale. «Henrik Ibsens liv og verk» har ingen slutt, og «Er *Sult* en god bok?» er over på ett sekund. En god problemstilling er avgrenset, kan ikke besvares med ja eller nei, og gjør det lettere å velge bort stoff.`,
      { tab: [["Emne", "For vid eller for smal", "Til å snakke om"], ["lyrikk", "Alt om modernismen", "Hvordan viser Obstfelder uro i språket i «Vaar»?"], ["språk i Norge", "Hvor mange språk finnes det?", "Hva skjer med et barns språk når skolen ikke bruker det?"], ["reklame", "Er reklame bra?", "Hvordan får en annonse oss til å si ja til noe lite?"]], t: "Fra emne til problemstilling." },
      `### Forberedelsen

Bruk den første delen av forberedelsen på å snevre inn. Velg to eller tre steder i teksten som du kan snakke om uten å se ned, og finn én linje til noe helt annet i faget: et språktrekk, en periode eller en tekst fra en annen tid. Mange bruker opp tida på å lete etter nytt stoff. Det er tryggere å kunne lite svært godt.

Si begynnelsen høyt minst tre ganger. Det som ser fint ut på papiret, kan være umulig å si. Bytt ut setninger som får deg til å snuble, og legg inn en pause etter påstanden. For deg føles den lang. For dem som hører på, er den stedet der de rekker å tenke. Snakk den dialekten du ellers snakker. Fagspråk handler om presise ord og har ingenting med uttalen å gjøre.

### Stikkord, ikke manus

Tiril har valgt problemstillingen «Hvordan blir talemål brukt til å plassere folk, i *Bondestudentar* (1883) og i dag?» Hun har fire kort. På hvert av dem står det bare det hun kan komme til å glemme.`,
      { f: kort13([["Påstanden", ["«Surbrød»", "Det er ikke lydene det er noe galt med."]], ["Teksten", ["Garborg 1883", "«eit Englemaal» → ironi", "landsmål hele veien"]], ["Linja", ["Purnell mfl. 1999: telefon, *hello*", "kapittel 4: skibbolet"]], ["Slutten", ["Høre ≠ dømme", "Spørsmål: Hva gjør *vi*?"]]]), t: "Fire kort: påstand, to–tre steder i teksten, en linje til noe annet og et spørsmål hun gjerne vil få." },
      `Hvorfor ikke skrive alt ned? Et manus er trygt til noen avbryter. Da finner du ikke tilbake, og en som leser opp, møter heller ikke blikket til dem hun snakker til. Lær deg den første og den siste setningen utenat. Resten skal du kunne, ikke huske.`,
      { les: "Tiril begynner", tekst: `«I romanen *Bondestudentar* fra 1883 begynner en gutt på Latinskolen. I papirene heter han Daniel Olsen Sørbrød. Det går ikke lenge før han heter *Surbrød*.

Jeg skal snakke om hvordan talemål blir brukt til å plassere folk, hos Arne Garborg og i dag. Påstanden min er at det sjelden er lydene det er noe galt med. Det er noen som står innenfor og lytter.

Først skal dere få høre hvordan Daniel selv tenker. Så tar jeg en amerikansk undersøkelse fra 1999, som jeg har fra læreboka, og til slutt spør jeg om vi har sluttet med dette.»`, av: "Skrevet for boka" },
      `Tiril begynner med et eksempel og ikke med livet til Garborg. Hun sier hva hun mener, hvor hun skal, og hvor hun har det fra. Kilder skal nevnes når du snakker også. Ett «ifølge» er nok. Leser hun opp et sitat, stopper hun etterpå og sier hva hun vil vise med det.

### Fire trekk i en samtale

Etter framlegget kommer spørsmålene. De er ikke en felle. «Er du sikker på det?» betyr som regel at du får sjansen til å begrunne. Her er fire ting du kan gjøre med et spørsmål:`,
      { tab: [["Trekk", "Hva du gjør", "Høres ut som"], ["Utdype", "går nærmere inn på det du sa, med et sted i teksten", "«Det ser vi for eksempel der hun …»"], ["Knytte sammen", "viser en forbindelse til en annen tekst, en periode eller språket", "«Det ligner på det Skram gjør i …»"], ["Presisere", "avgrenser eller retter det du sa", "«Jeg sa *metafor*. Mer nøyaktig er det en besjeling.»"], ["Tenke høyt", "resonnerer når du ikke er sikker", "«Det vet jeg ikke, men hvis …, så …»"]], t: "Fire trekk. Svar alltid med mer enn ett ord." },
      { f: merk13(`**Sensor:** Du sier at Garborg er ironisk. Hvor?

**Tiril:** For eksempel der Daniel tenker at embetsmennene snakker «eit Englemaal». Fortelleren skriver det på landsmål, altså på det språket Daniel skammer seg over. [1]

**Sensor:** Er det da Daniel som er ironisk?

**Tiril:** Nei, det må jeg si bedre. Daniel mener det han tenker. Ironien ligger hos fortelleren, og vi ser mer enn Daniel gjør. [2]

**Lærer:** Har dette noe med språkstriden å gjøre?

**Tiril:** Ja. Landsmålet ble jamstilt med det andre skriftspråket i 1885, to år etter romanen. Garborg skriver altså en hel roman på et språk som ennå ikke er godkjent, og det er et innlegg i seg selv. [3]`, ["*Utdyper:* sted, sitat og forklaring på under ti sekunder.", "*Presiserer.* Å rette seg selv er en styrke, for det viser at hun hører etter.", "*Knytter sammen* litteratur og språkhistorie."], { tittel: "Samtalen" }), t: "Skrevet for boka." },
      { f: merk13(`**Sensor:** Kunne det som skjedde med Daniel, ha skjedd med en nynorskelev i Oslo i dag?

**Tiril:** Det vet jeg ikke, for jeg har ikke lest noen undersøkelse om det. Men i det amerikanske forsøket holdt det ofte med ett ord for å gjenkjenne dialekten. Hvis vi er like raske, plasserer vi hverandre før vi har rukket å bestemme oss for det. Da blir det interessante hva vi gjør etterpå. [1]

**Sensor:** Jeg er ikke helt enig. Er det ikke bare naturlig å legge merke til en dialekt?

**Tiril:** Jo, du mener at det å høre forskjell ikke er noe galt, og det er jeg med på. Klassekameratene og vennene til Daniel hører det samme. Men de ene lager klengenavn av det, og de andre gir ham et nytt etternavn. Så kanskje spørsmålet er når lytting blir til dømming. Hvor ville du satt grensa? [2]`, ["*Tenker høyt:* sier hva hun ikke vet, og bygger videre på det hun vet.", "Fire trinn: Hun lytter ferdig, gjengir innvendingen, viser belegget på nytt og åpner for et nytt spørsmål."], { tittel: "Samtalen, fortsettelsen" }), t: "Skrevet for boka." },
      `### Når du ikke kan svaret

Det skjer i hver eneste prøve. Sensor skal finne ut hvor grensa for kunnskapen din går, og må derfor gå over den. Å tie gir ingenting å vurdere, og å dikte med stor sikkerhet er verre. Si hva du er usikker på, og resonner ut fra det du har. Får du en ukjent tekst, kan du se på språket: Skriver den *efter* og *sprog*, peker det mot tida før rettskrivingen av 1938, selv om noen holdt på formene lenge etterpå. Vet du ikke hva et grep heter, forklarer du det med egne ord.

Øv likevel på fagordene før prøven, særlig dem du bare kjenner igjen. Et bilde som fortsetter gjennom hele teksten, heter en *utvidet metafor*. Forteller teksten noe som har hendt før, er det et *tilbakeblikk*. Slike ord sparer deg for tre setninger.

Er en medelev eller sensor uenig med deg, er «Alle har rett til å mene det de vil» et høflig nei til å snakke sammen. Spør heller: «Hvilken linje bygger du det på?» Da handler samtalen om teksten igjen.

Er du ferdig to minutter før tida, skal du ikke lese opp kildelista. Trekk en linje til et annet emne i faget. Det gir sensor et sted å begynne.

### Hvordan det blir vurdert`,
      { tab: [["Nivå", "Hva eleven gjør", "Om klengenavnet"], ["Gjengir", "forteller hva som står der", "«De andre kaller ham Surbrød.»"], ["Analyserer", "viser hvordan det virker, med fagord", "«Navnet er laget av skriftformen, som ikke er hans egen uttale. Det er skolens språk som blir brukt mot ham.»"], ["Reflekterer", "setter det i sammenheng, vurderer og tviler", "«Vennene gir ham også et navn. Jeg er ikke sikker på om det er så mye snillere.»"]], t: "Tre nivåer. De høyeste karakterene krever at du kommer opp på det øverste." },
      `Tiril ligger høyt. Hun har en tydelig påstand, bruker *ironi* og *landsmål* presist, retter seg selv og tar imot en innvending uten å gi opp. Hva kunne vært bedre? Hun forklarer aldri hvordan den amerikanske undersøkelsen ble gjort, og en sensor kan lure på om hun vet det. Hadde hun sagt «den samme mannen ringte med tre ulike talemål», ville eksemplet ha tålt et spørsmål til.

En elev midt på skalaen ville ha fortalt handlingen i *Bondestudentar*, sagt at «dialekter er viktig for identitet» og svart riktig, men kort. Alt ville vært sant. Sensor måtte ha gjort jobben med å koble det sammen.

### Samtaler resten av året

De samme fire trekkene brukes i vanlige klassesamtaler, og læreren hører dem der også. Den som bare venter på tur for å si sitt, får vist kunnskap. Den som sier «Jeg vil bygge på det Omid sa», viser mer. Prøv å begynne hvert andre innlegg med noe en annen har sagt, enten du er enig eller ikke. Da må du ha hørt etter, og det er halve faget.

Samtaler om litteratur blir ofte best når noen har tatt feil. Et utsagn som «Hun er jo gal» kan sette i gang ti gode minutter hvis neste spørsmål er: «Hvem i teksten er det som tjener på at vi tror det?»

### Slik øver du

- Hold framlegget for noen, eller for telefonen. Hør på opptaket og tell hvor mange ganger du sier *liksom* og *på en måte*. Noen er greit. Førti er mange.
- Be en medelev avbryte deg midt i kort to. Finn tilbake.
- Skriv fem spørsmål du håper på, og fem du frykter. Svar høyt på de siste fem.
- Bytt roller. Den som har vært sensor, skjønner fort hvor hyggelig det er å få et langt svar.` ],
      oppg: [
        { grad: 2, sp: `Hva gjør eleven: utdyper, knytter sammen, presiserer eller tenker høyt? a) «Jeg mente ikke hele romanen, bare de to første kapitlene.» b) «Jeg har ikke lest slutten, men etter den åpningen ville det overraske meg om hun ble værende.» c) «Den samme tvilen finner vi i ‘Foran loven’.»`, svar: `a) presiserer b) tenker høyt c) knytter sammen` },
        { grad: 3, sp: `Lag en problemstilling av emnet *Et dukkehjem* som du kunne ha snakket om i ti minutter. Skriv fire stikkordskort til den.`, svar: `For eksempel: *Hvem får stille spørsmål i «Et dukkehjem», og når endrer det seg?* Kort 1: påstanden. Kort 2: låsescenen og sluttscenen. Kort 3: en linje til Strindbergs svar eller til kvinners rettigheter. Kort 4: Hva spør Helmer om til slutt?` },
        { grad: 3, sp: `Sensor sier: «Jeg synes ikke far i ‘Vekta’ er snill. Han er nysgjerrig.» Svar i fire trinn.`, svar: `Lytt ferdig. Gjengi: *Du mener at han bruker vekta for å få vite noe.* Vis belegget: *Det kan være, men han spør bare én gang og nøyer seg med «Eg er trøytt».* Åpne: *Kan han være begge deler?*` },
        { grad: 4, sp: `Skriv tre svar på det samme spørsmålet, ett på hvert nivå: «Hva er det med kroken i ‘Karens Jul’?»`, svar: `Gjengir: *Det er kroken som holder døra i ferjemannshuset lukket.* Analyserer: *Den er det eneste som skiller Karen fra politiet, og den viser hvor lite vern hun har.* Reflekterer: *Konstabelen får den opp første gang ved å true. At han lar henne hekte den på igjen, gjør ham snill og medskyldig på en gang.*` },
        { grad: 5, sp: `Gjennomfør en prøve med to medelever: én legger fram, én er sensor og én noterer hvilke av de fire trekkene som blir brukt. Bytt roller, og skriv 150 ord om hva du selv må øve på.`, svar: `Vurder notatet: Har du navngitt et trekk du sjelden bruker, og funnet et sted i samtalen der det ville ha passet? Mange utdyper godt, men knytter sjelden sammen. Da er kort tre det viktigste å forberede.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Én dør, seks sjangrer", ferd: ["s13-fri"], km: "KM14239 KM14242 KM14246 KM14244", inn: [
      `Du lærer ikke å skrive av å lese om det. Du må skrive, og helst oftere og kortere enn du tror. Dette delkapitlet er et verksted. Det begynner med en dør du har gått forbi hundre ganger: nødutgangen.

På skiltet over løper en hvit figur mot en åpning. På selve døra henger en lapp: *Døra skal holdes lukket.* Det er alt. Se hva seks sjangrer gjør med det.`,
      { tab: [["Sjanger", "Slik kan den begynne"], ["Kortsvar om en sammensatt tekst", "Skiltet og lappen gir to beskjeder som ser ut til å krangle. Figuren løper, og ordene stenger. Lappen *forankrer* bildet: Den sier når det *ikke* gjelder."], ["Retorisk analyse", "Skiltet overbeviser uten et eneste argument. Det låner autoritet fra alle de andre skiltene som ligner."], ["Essay", "Jeg har spist lunsj under en mann som flykter, i snart tre år."], ["Fagartikkel", "Hvordan kan et bilde bli forstått likt av folk uten felles språk?"], ["Novelle", "Alarmen gikk ti over to. Ingen reiste seg."], ["Nynorsk drøfting", nn("Skiltet treng ingen ord, og difor treng det heller inga omsetjing. Men kven har bestemt at alle forstår det?")]], t: "Samme observasjon, seks åpninger. Skrevet for boka." },
      `Observasjonen er den samme hele veien. Det er spørsmålet som skifter. Kortsvaret spør *hvordan virker det sammen?*, retorikken *hva vil det ha oss til?*, essayet *hva gjør det med meg?*, fagartikkelen *hva vet vi?* og novellen *hva om?* Når du sitter fast, kan du ofte komme løs ved å stille spørsmålet fra en annen sjanger.

### Tjue minutter

En hel eksamenstekst tar en dag. En del av den tar tjue minutter, og det er delene du trenger å øve på. Sett på en klokke og gjør én av disse:

- *Tese og ett avsnitt.* Ta en kort tale eller en annonse. Skriv én setning om hvordan den virker, og bevis den med ett grep.
- *En essayåpning.* Begynn med noe som kan ses eller høres. Slutt med et spørsmål du ikke vet svaret på.
- *Et avsnitt med to kilder.* La dem være uenige, og la den siste setningen være din.
- *Et avsnitt på sidemålet.* Drøft noe du faktisk mener noe om, og slå opp de sterke verbene etterpå.
- *Fire linjer dikt, fem setninger tolkning.* Bruk to begreper fra lyrikkanalysen, og skriv *kan leses som* minst én gang.

Stopp når klokka ringer. Teksten skal ikke bli ferdig. Den skal gi deg øvelse i å begynne, og det er begynnelsen som tar lengst tid når det gjelder. Gjør du det to ganger i uka fra jul, har du skrevet over tretti slike før eksamen.

### Tre begreper du bør ha i lomma

Et *tilbakeblikk* avbryter handlingen og forteller noe fra tidligere. I «Vekta» får vi ett når fortelleren husker krakken. En *utvidet metafor* er et bilde som fortsetter: Når et helt dikt gjør livet til en reise, med stasjoner, billett og forsinkelser, er alle detaljene deler av samme bilde. En *allegori* går enda lenger. Der har hele fortellingen en mening til. «Foran loven» blir ofte lest slik.

Spør alltid hva du vinner på begrepet. «Teksten har et tilbakeblikk» er en opplysning. «Tilbakeblikket kommer rett før e-posten, så vi får se tilliten før vi får se hemmeligheten» er en tolkning.

### Lån av deg selv

Du har nå en mappe. I den ligger dørkortet fra kapittel 1, kortsvaret, tesen, lyttingen fra kapittel 4, den nynorske teksten og essayet fra kapittel 10. Les alt på én gang. Du vil finne setninger du er stolt av, og noen du ville ha skrevet annerledes i dag. Begge deler er nyttige. De første kan du bygge videre på. De andre viser at du har lært noe siden sist.`,
      { regel: `*Tolkning:* Har hver påstand et sted i teksten? *Retorisk analyse:* Er mottakeren med? *Essay:* Har jeg ombestemt meg underveis? *Fagartikkel:* Vet leseren hvem som snakker? *Alle:* Har jeg svart på det oppgaven spør om?`, navn: "Ett spørsmål til hver sjanger før du leverer" } ],
      oppg: [
        { grad: 2, sp: `Hvilken sjanger er åpningen til? a) «Fiskehandleren åpner med å innrømme en feil, og det er grunnen til at vi tror på resten.» b) «Jeg sier alltid unnskyld til møbler.» c) «Heisen stoppet i tredje, der det aldri bodde noen.»`, svar: `a) retorisk analyse b) essay c) novelle` },
        { grad: 3, sp: `Skriv åpningen på et essay om å vente. Begynn med en lyd.`, svar: `For eksempel: *Køsystemet på legekontoret har en lyd som ligner en mikrobølgeovn. Hver gang den går, ser elleve mennesker opp og blir skuffet. Hvorfor er det lettere å vente når noen andre også gjør det?*` },
        { grad: 4, sp: `Skriv de seks åpningene til *din egen dør*, én for hver sjanger i tabellen. Bruk samme observasjon i alle.`, svar: `Se etter om spørsmålet faktisk skifter. Ligner essayåpningen på novelleåpningen, har essayet kanskje ikke noen tanke ennå, eller novellen mangler en hendelse. Den åpningen som får deg til å ville skrive videre, er verdt å ta vare på.` },
        { grad: 5, sp: `Velg den svakeste av tekstene i mappen din og den beste. Skriv 200–300 ord der du bruker faglige begreper til å forklare forskjellen.`, svar: `Et godt svar er like konkret om seg selv som om en fremmed: Hvor er belegget, hvor skifter tanken retning, hvilken setning gjør ingen jobb? Unngå «den er dårlig fordi jeg hadde lite tid». Tida er en årsak. Den er ikke en analyse.` }
      ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: Hvem har nøkkelen?", km: "KM14237 KM14239", inn: [
      `Legg de elleve dørkortene ved siden av hverandre. Prøv å svare selv før du leser videre.`,
      { tab: [["Dør", "Hvem vil gjennom?", "Retning"], ["1 Forstuedøra og porten", "Nora", "ut"], ["2 Kroken", "Karen", "inn"], ["3 Tegnekontoret", "ungdommen", "inn"], ["4 Vadestedet", "flyktningene", "hjem"], ["5 Porten i Nr. 13", "de unge", "ut"], ["6 Sjukestova", "den syke", "ut i dagen"], ["7 Døra bak skiltet", "den som vil ha noe", "inn"], ["8 Huset ved havet", "mannen", "inn"], ["9 Skoledøra", "barna", "inn"], ["10 Biblioteket", "kvinnen", "inn"], ["11 Fagartikkelen", "du", "inn"]], t: "Elleve dører. De fleste skal inn." },
      `### De fire ordene

I kapittel 1 hoppet vi over fire ord. Her er replikken slik den står:`,
      { f: manus13([["NORA", "Så. Ja, nu er det altså forbi. **Her lægger jeg nøglerne.** Om alle sager i huset ved pigerne besked – bedre, end jeg."]]), t: "Et dukkehjem (1879), tredje akt." },
      `Nora hadde altså nøkler hele tida. Helmer hadde nøkkelen til brevkassen, og vi lot deg skrive det på kortet. Det var sant, men det var ikke alt. Hun styrte et hus og hadde nøkler til det. De åpnet mye, men ikke det hun trengte.

Se så på utgangen. Helmer låste forstuedøra én gang, men åpnet den selv da det ringte. Når Nora går, er det ingen som må låse opp. Hun trenger ingen nøkkel for å komme *ut*. Hør på den siste sceneanvisningen en gang til: «Nedefra høres drønnet af en port, som slåes *ilås*.» Den går i lås bak henne. Skal hun *inn* igjen, trenger hun nøkkelen, og den har hun nettopp lagt fra seg. Drønnet er lyden av noe som ikke kan gjøres om uten at noen slipper henne inn.

### Ut, eller inn?

Hvor skal hun? Hun sier det selv, noen sider før: «Jeg tror, at jeg er først og fremst et menneske, jeg, ligesåvel som du.» Det er ikke et ønske om å slippe *ut* av noe. Det er et krav om å slippe *inn* der han alt er.`,
      { f: gate13, t: "Gata i 1879. Fire dører Nora ikke kunne gå gjennom, og årene de ble åpnet." },
      `Da porten smalt i København i desember 1879, kunne ikke en kvinne i Norge ta examen artium eller gå på universitetet. Var hun gift, var hun ikke myndig. Stemme kunne hun ikke. Nora går ut av ett rom og blir stående på terskelen til et mye større. Det samme gjelder de unge i Nr. 13 og den syke hos Nygard: De vil ut av et rom for å komme inn i livet.

Her er svaret boka gir. **Den som har nøkkelen, er nesten alltid den som er innenfor og ikke trenger den.** Helmer, byggmester Solness, vaktene ved elva, bibliotekets vokter, skolen i 1898. Og de merker det sjelden. For den som sitter inne, høres det hele ut som et drønn, et stykke unna.

### Der svaret ikke passer

En god tolkning sier fra om det som ikke stemmer. I «Foran loven» har vokteren ingen nøkkel. Døra står åpen hele livet, og mannen går ikke inn. Karen blir inne bak kroken sin, og døra som skulle verne henne, skjuler henne. Ali Babas bror, som vi møtte i essayet i kapittel 10, kom seg inn og hadde glemt ordet som skulle slippe ham *ut*. Virginia Woolf tenkte på hvor ubehagelig det er å bli stengt ute, og så på at det kanskje er verre å bli stengt inne.

Og så er det den tyske versjonen fra kapittel 1, den der Helmer fører Nora til døra inn til barna, og hun synker sammen foran den. Ibsen skrev den selv for at ikke andre skulle gjøre det for ham. Der er det ingen som går, og derfor kommer det heller ikke noe drønn. Den utgaven spilles nesten aldri lenger. Kanskje er det døra vi savner.

### Der du har stått

Kortene har et felt til: *Du står.* Du har stått i stua med Helmer og ute på kaia med konstabelen. Du har stått hos vaktene med sverdet, på gata, på grusen og foran en betalingsmur. Ingen av personene i tekstene fikk være så mange steder. De hadde én side av døra hver.

Litteraturen er et sted der du kan stå på begge. Den låser ikke opp noe for Nora, og den gjør ingen til et bedre menneske av seg selv. Men den som har hørt drønnet både fra stua og fra gata, vet at det finnes en dør der. Noen av nøklene ligger hos deg nå. Artium åpnet i 1882. Du går ut av den samme døra til våren.`,
      { f: dorkort13(12, "Din dør", [["Verket", "…………"], ["Vil gjennom", "…………"], ["Nøkkelen", "…………"], ["Du står", "…………"]]), t: "Det tolvte dørkortet." } ],
      oppg: [
        { grad: 1, sp: `Hvilke fire ord ble utelatt i kapittel 1, og hva gjør Nora mens hun sier dem?`, svar: `«Her lægger jeg nøglerne.» Hun legger fra seg nøklene til huset.` },
        { grad: 2, sp: `Forklar med egne ord hvorfor det betyr noe at porten «slåes ilås».`, svar: `Den som går ut, trenger ingen nøkkel, men døra låser seg etterpå. Nora har lagt fra seg nøklene og kan ikke komme inn igjen uten hjelp. Lyden forteller at valget er endelig, og publikum hører det sammen med den som blir igjen.` },
        { grad: 3, sp: `Velg ett av dørkortene og bytt side: Hvem ville ha stått på den andre siden, og hva ville den personen ha sagt om den samme døra? Skriv 100–150 ord.`, svar: `For eksempel konstabelen, som sier at han ga henne noen dager, og at ingen kunne ha gjort mer. Et godt svar lar personen tro på det den sier. Ironien får leseren finne selv.` },
        { grad: 4, sp: `Boka hevder at den som har nøkkelen, nesten alltid er innenfor og ikke trenger den. Finn det beste argumentet *imot* fra et verk du har lest i år, og skriv 200–300 ord.`, svar: `Gode kandidater er «Foran loven», «Karens Jul» og Fosses hus ved havet, der de to som er inne, er de som er redde. Hos Solness er mannen innenfor låst inne av sin egen frykt. Du kan også angripe begrepet *nøkkel*: Hos Nygard er hindringen et spørsmål, og ingen annen kan svare på det.` },
        { grad: 5, sp: `Den siste oppgaven er din egen tekst. *Din egen dør* skal ha hovedrollen. Velg sjanger selv: novelle, essay, tale, dikt, fagartikkel eller noe annet. Tre krav: Noen vil gjennom døra. Teksten har minst ett ekko fra et av de elleve verkene. Leseren skal kunne finne ut hvem som har nøkkelen, uten at du sier det. Bruk det du har i mappen, og stryk mer enn du beholder. Fyll til slutt ut det tolvte dørkortet, og la noen lese teksten *før* de får se kortet.`, svar: `Her finnes det ingen fasit. Sammenlign leserens svar med kortet ditt. Er de like, har teksten virket. Er de ulike, bør du spørre hvilken linje leseren bygde på. Kanskje har du skrevet noe du ikke visste.` }
      ] }
  ],
  sam: ["Les verbet i oppgaven først og sist.", "Fem timer er 300 minutter. Vern den første og den siste halvtimen.", "Et sterkt poeng er ofte et middels poeng med én setning til.", "Vask fra det store til det små: oppgaven, avsnittene, setningene, ordene.", "Stikkord, ikke manus. Utdyp, knytt sammen, presiser og tenk høyt.", "Spør hvem som har nøkkelen, og hvilken side av døra du selv står på."],
  samf: kjede13("Fra blankt ark til levert", [["Les", "verb, vedlegg,|valg", GRA13], ["Skriv", "tese, belegg,|tolkning", BLA13], ["Vask", "stort før smått", OKER13], ["Lever", "begge|oppgavene", GRO13]])
}]]);
}
