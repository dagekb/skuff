/* Biologi 1, kapittel 3: Cellen. Vinteren 2016-17: hva er det egentlig som skjer inne i dyret?
   Ekte: celleteorien, Prusiner (prioner beskrevet tidlig på 1980-tallet, nobelprisen i fysiologi eller medisin 1997),
   prionproteinet sitter på utsiden av cellemembranen med et GPI-anker og finnes mest på nerveceller og i lymfevev,
   omdanningen fra alfaheliks til betaplater (seeding/mal), motstandsdyktighet mot varme og desinfeksjon (SNL, store medisinske leksikon),
   salteplasser som smittested (Veterinærinstituttet/NINA statusrapport 2026, kap. 3.5 og 4). Tegnesakene kommer fra biologi-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, bokser } = BOKER["biologi-1"].v;
const spiral = (x, y, b, h, f) => { let d = `M${x} ${y + h}`; const n = 7; for (let i = 0; i < n; i++) d += `C${x + b} ${y + h - (i + .3) * h / n} ${x + b} ${y + h - (i + .9) * h / n} ${x} ${y + h - (i + 1) * h / n}`; return strek(d, f, 5, 'stroke-linecap="round" fill="none"'); };
const plater = (x, y, b, h, f) => { let d = `M${x} ${y}`; const n = 5, s = h / n; for (let i = 0; i < n; i++) d += `h${i % 2 ? -b : b}v${s}`; return strek(d, f, 5, 'stroke-linecap="round" stroke-linejoin="round" fill="none"'); };
const foldefig = () => fig(640, 250, R(8, 8, 300, 234, "#eef3f8", 10, 2) + R(332, 8, 300, 234, "#fdefe9", 10, 2) + TX(158, 36, "friskt prionprotein", { s: 19 }) + TX(482, 36, "prion", { s: 19 }) + spiral(100, 60, 34, 150, BLA) + spiral(190, 60, 34, 150, BLA) + plater(410, 60, 110, 150, "#c0462a") + TX(158, 232, "mest spiraler, brytes lett ned", { s: 17 }) + TX(482, 232, "mest flate plater, klumper seg", { s: 17 }), "Til venstre et protein tegnet som to spiraler. Til høyre det samme proteinet brettet som et sikksakkmønster av flate plater", 620);
const kjedereaksjon = () => { const y = 70, par = [[70, 1], [230, 2], [390, 4], [550, 8]]; return fig(640, 200, par.map(([x, n], i) => (i ? pil(x - 92, y + 20, x - 58, y + 20, S, 2.6) : "") + Array.from({ length: Math.min(n, 8) }, (_, j) => plater(x - 30 + (j % 2) * 30, 24 + Math.floor(j / 2) * 32, 20, 26, "#c0462a")).join("") + TX(x, 162, n === 1 ? "1 prion" : n + " prioner", { s: 18 }) + (n === 8 ? TX(x, 186, "og videre", { s: 16, f: "#5a6275" }) : "")).join(""), "Fire trinn: ett prion, to prioner, fire prioner og åtte prioner. Antallet dobler seg for hvert trinn", 620); };
const prpmembran = () => { const y = 120, b = 640; let u = ""; for (let x = 20; x < 620; x += 22) u += C(x, y - 10, 9, "#f3c969", 1.6, S) + strek(`M${x - 3} ${y - 2}v30M${x + 3} ${y - 2}v30`, "#e0b04a", 2.6) + C(x, y + 44, 9, "#f3c969", 1.6, S) + strek(`M${x - 3} ${y + 36}v-30M${x + 3} ${y + 36}v-30`, "#e0b04a", 2.6);
  u += TX(16, 40, "utsiden av cellen", { s: 18, a: "start", f: "#5a6275" }) + TX(16, 210, "inne i cellen", { s: 18, a: "start", f: "#5a6275" }) + spiral(300, 44, 26, 56, BLA) + strek("M306 100v18", "#7a6a3a", 3.2) + C(306, 124, 6, "#7a6a3a", 0) + TX(348, 72, "prionproteinet", { s: 18, a: "start" }) + TX(348, 96, "ankeret holder det fast", { s: 16, a: "start", f: "#5a6275" });
  u += R(120, 44, 60, 26, "#dcead4", 6, 2) + TX(150, 62, "kanal", { s: 16 }) + strek("M150 70v44", GRONN, 3.4, 'stroke-dasharray="5 4"');
  return fig(b, 230, u, "Et snitt av cellemembranen med to lag fettmolekyler. Prionproteinet står på utsiden, festet med et lite anker. Ved siden av står et kanalprotein som går tvers gjennom", 620); };
const saltfig = () => fig(640, 230, R(0, 150, 640, 80, "#e3d9c6", 0, 0) + P("M0 150C120 130 200 160 320 146C440 132 520 160 640 142V150Z", "#cbbfa8", 0) + C(300, 150, 46, "#ded3bd", 2, "#a89b80") + TX(300, 196, "salteplass", { s: 18 }) + inn(F.dyr("rein", { b: 150, tett: true, skygge: false }), 180, 20, 150, 120) + inn(F.dyr("rein", { b: 110, tett: true, skygge: false, snu: true }), 370, 52, 110, 90) + pil(300, 120, 300, 142, ORANSJE, 3) + TX(470, 120, "spytt, urin og avføring\nblir i jorda", { s: 17, a: "start" }), "To rein ved en salteplass der jorda er slitt bar. En pil peker ned i jorda", 620);
const terningfig = (x, y, st, f) => { const d = st * .38; return P(`M${x} ${y}h${st}v${st}h${-st}Z`, f, 2, "#5a6275") + P(`M${x} ${y}l${d} ${-d}h${st}l${-d} ${d}Z`, blande("dbe8f5", "ffffff", .5), 2, "#5a6275") + P(`M${x + st} ${y}l${d} ${-d}v${st}l${-d} ${d}Z`, blande("dbe8f5", "5a6275", .18), 2, "#5a6275"); };
const ovfig = () => { const d = [[1, 6, 1], [2, 24, 8], [3, 54, 27]], b = 640; let u = ""; d.forEach(([s, o, v], i) => { const x = 90 + i * 200, st = s * 30; u += terningfig(x - st / 2, 158 - st, st, "#dbe8f5") + TX(x, 190, s + " mm", { s: 18 }) + TX(x, 216, "overflate " + o + " mm\u00b2", { s: 16, f: "#5a6275" }) + TX(x, 238, "volum " + v + " mm\u00b3", { s: 16, f: "#5a6275" }) + TX(x, 264, "O : V = " + (o / v) + " : 1", { s: 18, f: MORK }); }); return fig(b, 276, u, "Tre terninger p\u00e5 1, 2 og 3 millimeter. Forholdet mellom overflate og volum er 6 til 1, 3 til 1 og 2 til 1", 620); };
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [

/* ==================== 3 CELLEN ==================== */
{ navn: "Cellen", f: prpmembran(),
  laer: ["forklare hva de viktigste celledelene gjør, og hvorfor celler er små", "gjøre rede for hvordan cellemembranen er bygd opp, og hva som slipper gjennom den", "regne med og forklare diffusjon, osmose og aktiv transport", "bruke mikroskop og beskrive det du ser", "forklare hvordan celler sender og mottar signaler, og hvorfor formen på et protein avgjør alt"],
  inn: [
    `Simla fra mars hadde hull i hjernen. Ikke hull man ser med det blotte øye, men små tomrom i vevet, som i en svamp. Patologene kaller det **spongiform**, av det latinske ordet for svamp.

Hullene er blærer: små, væskefylte rom inne i nervecellene og mellom utløperne deres. Etter hvert dør også nerveceller, og nerveceller blir ikke erstattet.

For å forstå hvordan et protein kan tømme en hjerne for celler, må vi ned på det nivået der sykdommen faktisk foregår.`,
    { f: F.bilde("storrelser", { navn: true }), t: "Størrelser fra et menneske til et atom. Legg merke til at skalaen hopper i tiere." },
    `En rein veier 70 kilo. En celle er omtrent 0,02 millimeter. Et protein er omtrent 10 nanometer, altså 0,00001 millimeter. Mellom dyret og proteinet er det like mange trinn som mellom Norge på langs og en ert.`
  ],
  del: [
  { navn: "Cellen og delene", ferd: ["bi1-celler"], antall: [2, 1, 1, 1, 1], inn: [
    `**Celleteorien** sier tre ting: Alt levende består av celler. Cellen er den minste enheten som lever. Nye celler kommer bare fra celler som finnes fra før.

Det siste punktet er verdt å stoppe ved. Hver eneste celle i reinen stammer fra en annen celle, i en ubrutt rekke tilbake til den befruktede eggcellen, og derfra tilbake gjennom alle generasjoner av rein, og videre bakover til de første cellene. Ingen celle har noen gang startet fra ingenting.

### To hovedtyper

**Prokaryoter** er bakterier og arkeer: celler uten kjerne og uten organeller med egen membran. DNA-et ligger fritt i cytoplasmaet, ofte i tillegg til små DNA-ringer som kalles plasmider. De er små, typisk 1–5 mikrometer.

**Eukaryoter** er alle andre: dyr, planter, sopp og protister. De har cellekjerne og en rekke organeller, og de er stort sett ti ganger så brede, og dermed omkring tusen ganger så store i volum.`,
    { f: F.bilde("dyrecelle", { navn: true }), t: "En dyrecelle. Organellene har hver sin oppgave, og membraner skiller dem fra hverandre." },
    `### Veien til et protein

Følg en beskjed gjennom cellen. Den er verdt å kunne, for det er denne veien prionproteinet også går.

1. Oppskriften ligger i **DNA-et** i **kjernen**.
2. En kopi av oppskriften føres ut av kjernen.
3. **Ribosomene** setter sammen aminosyrer til en lang kjede etter oppskriften.
4. Kjeden føres inn i **endoplasmatisk nettverk (ER)**, der den brettes til riktig form og får påsatt sukkerkjeder.
5. **Golgiapparatet** merker og pakker proteinet i små blærer.
6. Blæren smelter sammen med **cellemembranen**, og proteinet havner på utsiden.

Et protein er altså ikke ferdig når kjeden er bygd. Det må brettes. Formen er det som gjør jobben, og vi kommer tilbake til nettopp det.

### De andre delene

**Mitokondriene** lager ATP, cellens energivaluta. Innermembranen er foldet i mange ganger, og foldene gir overflate. Mer overflate betyr plass til flere av proteinene som lager ATP. Celler som arbeider mye, som muskelceller og nerveceller, har mange mitokondrier.

**Lysosomene** er blærer med fordøyelsesenzymer. De bryter ned slitte deler og ting cellen har tatt inn. De spiller en rolle i denne sykdommen også: prioner som er tatt inn i en celle, havner blant annet der, og de tåler enzymene.

**Cytoskjelettet** er trådene som gir cellen form og flytter ting internt. Uten dem ville en celle vært en pose.`,
    { f: F.bilde("plantecelle", { navn: true }), t: "Plantecellen har alt dyrecellen har, og i tillegg cellevegg, kloroplaster og en stor vakuole." },
    { feil: "Planteceller har kloroplaster i stedet for mitokondrier.", rett: "De har begge deler. Kloroplasten lager sukker når det er lys. Mitokondriet frigjør energien i sukkeret, også om natta og i røtter som aldri ser sol." },
    `### Hvorfor er celler små?

Alt cellen trenger, må inn gjennom overflaten, og alt avfall må ut samme vei. Når noe vokser, øker volumet raskere enn overflaten.`,
    { f: ovfig(), t: "Dobler du siden, blir volumet åtte ganger så stort, men overflaten bare fire ganger." },
    `Forholdet mellom overflate og volum synker. En stor celle har mindre overflate per kubikkmillimeter å forsyne, og i tillegg har stoffene lengre vei inn til midten. Diffusjon er rask over mikrometer og håpløst treg over millimeter.

Løsningen i naturen er ikke store celler, men mange små, og organer som er foldet eller greinet for å få overflate: tarmtotter, alveoler, nefroner, rotspisser.`,
    { tab: [["", "Dyr", "Plante", "Bakterie"], ["kjerne", "ja", "ja", "nei"], ["ribosomer", "ja", "ja", "ja"], ["mitokondrier", "ja", "ja", "nei"], ["cellevegg", "nei", "ja", "ja"], ["kloroplaster", "nei", "ja", "nei"]], t: "Alle celler har membran, cytoplasma, DNA og ribosomer." },
    { eks: "En nervecelle kan være over en meter lang, fra ryggmargen og helt ut i foten, men bare 0,01 mm tykk. Hvordan går det sammen med regelen om at celler må være små?", navn: "Den lange cellen", los: ["**Hva er problemet?** Stoffer må komme fram til hele cellen.", "**Se på formen:** Cellen er lang, men svært tynn. Et punkt inne i tråden er aldri mer enn 0,005 mm fra overflaten.", "**Overflate mot volum:** En tynn tråd har stor overflate i forhold til volumet, akkurat som en spagetti mot en kjøttbolle.", "**Men transporten?** Diffusjon ville tatt år over en meter. Derfor har nervecellen et eget transportsystem langs cytoskjelettet, som frakter blærer av gårde med motorproteiner.", "**Svar:** Regelen gjelder avstanden til overflaten, ikke lengden. Formen løser det ene, og transporten langs cytoskjelettet løser det andre."] }
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse har bakterier? kjerne, ribosomer, cellemembran, mitokondrier, DNA", svar: "Bakterier har ribosomer, cellemembran og DNA. De mangler kjerne og mitokondrier." },
    { grad: 2, sp: "En terning har side 4 mm.\na) Regn ut overflate og volum.\nb) Regn ut forholdet overflate : volum.\nc) Sammenlign med en terning med side 2 mm.", svar: "a) Overflate $6 \\cdot 4^2 = 96$ mm², volum $4^3 = 64$ mm³.\nb) $96 : 64 = 1{,}5 : 1$.\nc) For side 2 mm: overflate 24 mm², volum 8 mm³, altså $3 : 1$. Den lille terningen har dobbelt så mye overflate per volum." },
    { grad: 3, sp: "Forklar hvorfor en muskelcelle har flere mitokondrier enn en hudcelle, og hvorfor innermembranen i mitokondriet er foldet.", svar: "Muskelceller bruker mye energi når de trekker seg sammen, og ATP lages i mitokondriene. Mange mitokondrier gir mer ATP per sekund.\nFoldene gir større overflate på innermembranen. Proteinene som lager ATP, sitter i den membranen, så mer overflate gir plass til flere av dem på samme volum. Det er den samme sammenhengen mellom struktur og funksjon som i tarmtotter og alveoler." },
    { grad: 4, sp: "En elev sier: «Hvis celler er så små fordi overflaten må rekke til, kunne en kjempecelle hatt mange små hull i overflaten i stedet.» Vurder forslaget.", svar: "Hull ville gitt mer overflate, og det er faktisk det foldede membraner gjør inne i cellen.\nProblemet er avstanden. Selv med mye overflate må stoffene transporteres fram til midten, og diffusjon over en millimeter tar mange minutter, over en centimeter et døgn. I tillegg må en celle styres: Ett sett DNA skal forsyne hele cellen med oppskrifter, og jo større cellen er, jo mer blir det å styre.\nNoen store celler finnes likevel, for eksempel eggceller og muskelfibre, og de løser det på hver sin måte: opplagsnæring og flere kjerner i samme celle." },
    { grad: 5, sp: "Lag en forklaring på hvorfor et protein som skal ut av cellen, må innom ER og golgiapparatet, mens et protein som skal bli i cytoplasmaet, ikke trenger det. Bruk minst fire fagord.", svar: "Eksempel: Ribosomer finnes både fritt i cytoplasmaet og festet på ER. Proteiner som skal bli værende i cytoplasmaet, lages på frie ribosomer og brettes der.\nProteiner som skal ut, eller som skal sitte i cellemembranen, har en startsekvens som sender ribosomet til ER. Der føres kjeden inn i ER-rommet, brettes med hjelp av andre proteiner og får ofte sukkerkjeder. Derfra går den videre i blærer til golgiapparatet, som sorterer, merker og pakker. Til slutt smelter blæra sammen med cellemembranen ved eksocytose, og innholdet havner utenfor. Veien gjennom ER og golgi er altså både et verksted og et postkontor." }
  ] },

  { navn: "Membranen", ferd: ["bi1-membran"], antall: [2, 1, 1, 1, 1], inn: [
    `Cellemembranen er omtrent 7 nanometer tykk. Den er tynn nok til at tusen av dem stablet oppå hverandre ville vært tynnere enn et ark, og likevel er den grensen mellom liv og omgivelser.`,
    { f: F.bilde("cellemembran", { navn: true }), t: "Et dobbelt lag av fosfolipider med proteiner som flyter i det." },
    `### Bygningen

Hvert **fosfolipid** har et hode som liker vann (**hydrofilt**) og to haler som skyr vann (**hydrofobe**). I vann stiller de seg automatisk med halene mot hverandre og hodene ut mot vannet på begge sider. Ingen styrer det; det er den eneste måten å få fred på for halene.

Proteiner ligger i og på laget og kan flytte seg sideveis, som isflak i en råk. Modellen kalles derfor **den flytende mosaikkmodellen**. Membranen er ikke en vegg, men en væske med ting i.

### Hva kommer gjennom?

Fettlaget slipper gjennom små molekyler uten ladning: O₂, CO₂, vann i noen grad, og fettløselige stoffer som steroidhormoner. Ladde ioner som Na⁺ og K⁺, og større molekyler som glukose, kommer ikke gjennom fettet. De må ha protein.

Membranen er derfor **selektivt permeabel**: Noe slipper gjennom, noe ikke, og cellen bestemmer en god del av det selv.

### Diffusjon

**Diffusjon** er at partikler sprer seg fra høy til lav konsentrasjon fordi de beveger seg tilfeldig. Ingen partikkel «vil» noen vei. Det er bare flere som tilfeldig går fra den tette siden enn fra den tynne.

Diffusjon koster ingen energi og stopper når konsentrasjonen er lik. Da går det like mange hver vei.

Går stoffet gjennom et protein, men fortsatt fra høy til lav konsentrasjon, heter det **fasilitert diffusjon**. Fortsatt gratis.

### Osmose`,
    { sim: "osmose", o: { salt: 3 }, tid: 9, t: "En dyrecelle i saltvann. Vannet går ut, og cellen krymper." },
    `**Osmose** er diffusjon av vann gjennom en membran som ikke slipper gjennom det oppløste stoffet. Netto går vannet dit det er mest oppløst stoff, fordi det er der færrest vannmolekyler er frie til å gå den andre veien.

Tre ord du trenger, og de beskriver væsken **utenfor** cellen:

- **Isoton:** like mye oppløst stoff ute og inne. Ingen netto endring.
- **Hyperton:** mer utenfor. Vann går ut, og cellen krymper.
- **Hypoton:** mindre utenfor. Vann går inn, og cellen sveller.

En dyrecelle i rent vann kan sprekke. En plantecelle har cellevegg og sprekker ikke; den blir stiv, og trykket kalles **turgor**. I svært salt vann mister plantecellen vann, og membranen løsner fra veggen. Det heter **plasmolyse**.`,
    { tab: [["Utenfor cellen", "Dyrecelle", "Plantecelle"], ["rent vann", "sveller, kan sprekke", "blir stiv (turgor)"], ["isoton", "uendret", "litt slapp"], ["mye salt", "krymper", "plasmolyse"]] },
    `### Aktiv transport

Noen ganger må stoffer flyttes **mot** konsentrasjonsforskjellen. Det er **aktiv transport**, og det koster ATP.

Den viktigste pumpen i dyreceller er **natrium-kalium-pumpen**. Den sender 3 Na⁺ ut og 2 K⁺ inn for hver ATP den bruker. Resultatet er at det er mye natrium utenfor cellen og mye kalium inne, og at innsiden er litt negativ i forhold til utsiden. Den forskjellen er grunnlaget for nervesignaler, og vi bruker den i kapittel 7.

Pumpen er dyr. En stor del av energien en kropp bruker i hvile, går med til å holde disse forskjellene ved like. Celler som har sluttet å lage ATP, mister forskjellen i løpet av minutter.

Store ting kan ikke gjennom i det hele tatt. De tas inn med blærer, **endocytose**, eller ut med blærer, **eksocytose**. Dette er måten celler tar opp partikler på, og det er slik immunceller i tarmveggen får tak i et prion.

### Salt`,
    { f: saltfig(), t: "En salteplass. Dyr samles på det samme lille området, år etter år." },
    `Hvorfor leter rein etter salt? Fordi natrium er et ion de må ha, og fordi planter inneholder lite av det. Pumpene i hver eneste celle bruker natrium, og dyret mister natrium i urin og svette. Planteetere i innlandet lever på kanten av natriumunderskudd hele sommeren.

Derfor har bønder og jegere i generasjoner satt ut saltstein. Dyrene finner den, og de kommer tilbake. De slikker på jorda rundt, og de spiser jord, også flere år etter at saltsteinen er borte.

Her møtes cellebiologi og smittevern. Et sted der mange dyr av flere arter putter den samme jorda i munnen, er et sted der noe kan gå fra dyr til dyr. Prionet tåler å ligge i jord. Noen år senere ble det tatt jordprøver fra salteplasser i Nordfjella, og i flere av dem fant Veterinærinstituttet aktivitet fra prioner.`,
    { feil: "«Saltet trekker vannet ut av cellen.»", rett: "Salt trekker ikke. Når det er mye salt utenfor, er færre vannmolekyler frie til å krysse membranen den veien. Netto går det derfor flere ut enn inn. Resultatet er det samme, men forklaringen er tilfeldig bevegelse, ikke en kraft." },
    { eks: "En celle har 0,9 % salt inni seg. Du legger den i tre glass: rent vann, 0,9 % saltvann og 5 % saltvann. Hva skjer, og hvorfor?", navn: "Tre glass", los: ["**Rent vann (hypotont):** Mest oppløst stoff inne i cellen. Netto går vann inn. Cellen sveller, og en dyrecelle kan sprekke.", "**0,9 % (isotont):** Like mye begge veier. Vann går begge veier like mye, og cellen er uendret. Dette er grunnen til at saltvann til infusjon lages med 0,9 %.", "**5 % (hypertont):** Mest oppløst stoff utenfor. Netto går vann ut, og cellen krymper og får rynket overflate.", "**Legg merke til:** Saltet selv kommer ikke gjennom membranen. Det er bare vannet som flytter seg."] }
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse kommer rett gjennom fettlaget i membranen, uten protein? O₂, Na⁺, CO₂, glukose, et steroidhormon", svar: "O₂, CO₂ og steroidhormonet. Na⁺ og glukose må gjennom proteiner." },
    { grad: 2, sp: "En plantecelle legges i konsentrert sukkerløsning.\na) Hvilken vei går vannet?\nb) Hva heter det som skjer med cellen?\nc) Hva ville skjedd med en dyrecelle i det samme glasset?", svar: "a) Ut av cellen, fordi det er mest oppløst stoff utenfor.\nb) Plasmolyse: membranen trekker seg fra celleveggen.\nc) Dyrecellen ville krympet og fått rynket overflate. Den har ingen vegg som holder formen." },
    { grad: 3, sp: "Natrium-kalium-pumpen sender 3 Na⁺ ut og 2 K⁺ inn per ATP. Forklar hvorfor dette gjør innsiden av cellen negativ, og nevn én ting i kroppen som er avhengig av det.", svar: "For hver runde går det tre positive ladninger ut og to inn. Netto forsvinner én positiv ladning fra innsiden hver gang. Innsiden blir derfor litt negativ i forhold til utsiden.\nNervesignaler er avhengig av dette. Hvilespenningen over membranen er utgangspunktet for aksjonspotensialet. Muskelceller og opptak av næring i tarmen bruker også natriumforskjellen." },
    { grad: 4, sp: "Hvorfor er salteplasser et problem i et område med en smittsom sykdom hos hjortedyr? Bruk det du vet om hvorfor dyr søker salt, og om hvordan smitte kan overføres. Nevn også hvorfor tiltaket «fjerne saltsteinen» ikke nødvendigvis er nok.", svar: "Dyr trenger natrium fordi alle celler pumper natrium, og fordi planter inneholder lite av det. Derfor oppsøker de salt, og de kommer tilbake til det samme stedet.\nPå salteplassen samles mange dyr, ofte av flere arter. De slikker på de samme steinene og på jorda og legger igjen spytt, urin og avføring. Smittestoff som skilles ut, blir liggende der andre tar det i munnen.\nÅ fjerne saltsteinen er ikke nok, fordi dyrene fortsetter å komme og spise jord i flere år etterpå, og fordi prionet kan bli liggende i jorda. Derfor må plassene gjerdes inn eller dekkes til." },
    { grad: 5, sp: "Du skal planlegge et forsøk som viser at det er *vann* og ikke *salt* som beveger seg i osmose. Beskriv forsøket, hva du måler, hva du forventer, og hvordan en kritiker kunne angripe konklusjonen din.", svar: "Eksempel: Fyll en dialysepose med 10 % sukkerløsning, vei den, og legg den i et beger med rent vann. Vei posen etter 10, 20 og 30 minutter.\nMåling: massen av posen. Forventning: massen øker, fordi vann går inn.\nKontroll: en pose med rent vann i rent vann, som ikke skal endre masse. En pose med sukkerløsning i like sterk sukkerløsning skal heller ikke endre masse.\nFor å vise at sukkeret stort sett blir igjen, kan vannet i begeret testes for sukker til slutt. Dialysemembranen slipper riktignok gjennom litt sukker, så enda bedre er det å bruke stivelse, som er for stor til å komme gjennom, og påvise den med jod.\nKritikk: Massen kan endre seg fordi posen tar opp vann i selve materialet, fordi det drypper vann på vekta, eller fordi posen ikke var tett. En kritiker kan også si at membranen slipper gjennom litt sukker, og da må sukkertesten være følsom nok til å avgjøre det." }
  ] },

  { navn: "Celler i mikroskop", km: "KM6300", inn: [
    `Et lysmikroskop forstørrer 40 til 1000 ganger. Det er nok til å se celler, cellekjerner og store organeller som kloroplaster, men ikke nok til å se en membran eller et protein. Til det trengs elektronmikroskop, og da er prøven død.`,
    { f: F.bilde("mikroskop", { navn: true }), t: "Delene på et lysmikroskop. Grovinnstillingen brukes bare på den minste forstørrelsen." },
    `### Framgangsmåte: løkhud

**Du trenger:** en løk, pinsett, skalpell eller kniv, objektglass, dekkglass, pipette, vann, jodløsning eller metylenblått, saltløsning (5 %), tørkepapir.

1. Del løken. Mellom to lag ligger en tynn, gjennomsiktig hinne. Løsne en bit på omtrent 5 x 5 mm med pinsett.
2. Legg biten flatt i en dråpe vann på objektglasset. Den må ikke krølle seg.
3. Legg dekkglasset ned skrått fra den ene kanten, så det ikke blir luftbobler.
4. Start på minste forstørrelse. Finn kanten av hinnen, for der er det lettest å se noe. Still skarpt med grovinnstillingen, bytt til større forstørrelse, og bruk bare fininnstillingen etterpå.
5. Tegn det du ser. Skriv forstørrelsen ved siden av tegningen.
6. Farg: Legg en dråpe farge ved den ene kanten av dekkglasset og hold tørkepapir mot den andre. Fargen trekkes inn under glasset. Nå ser du kjernene tydelig.

### Framgangsmåte: plasmolyse

7. Lag et nytt preparat, uten farge. Jod og metylenblått dreper cellene, og plasmolyse skjer bare i levende celler. Bruk gjerne hinnen fra en rødløk: der har cellene sin egen farge, så du ser kanten av innholdet uten å farge noe.
8. Finn et felt med tydelige celler, og tegn eller fotografer det.
9. Trekk inn 5 % saltløsning i den ene kanten, med tørkepapir mot den andre.
10. Se på det samme feltet med én gang, og igjen etter 5 minutter.
11. Trekk inn rent vann, og se en gang til etter 5 minutter.

### Hva du skal se

I vann ligger membranen tett inntil celleveggen, og cellene er stive. I saltløsningen trekker innholdet seg sammen, og det blir et tydelig mellomrom mellom membranen og veggen. Med rent vann går de fleste cellene tilbake til det de var, hvis de ikke har stått for lenge.

Cellene er rektangulære, ligger som murstein i en vegg, og hver har en kjerne som ofte ligger inntil veggen. Kloroplaster finnes ikke i løkhud, for den delen av løken har aldri sett lys. Det er en god anledning til å teste en hypotese: Se på et blad fra en vannpest eller mose i stedet, og sammenlign.

### Å måle hvor stor en celle er

Du trenger ikke målestokk i okularet for å gjøre et brukbart anslag.

1. Legg et objektglass med en millimeterskala, eller en linjal, på bordet og se på synsfeltet.
2. Alternativt: ved 100 ganger forstørrelse er synsfeltet i et vanlig skolemikroskop omtrent 1,8 mm, altså 1800 µm. Ved 400 ganger blir det en firedel: omtrent 450 µm.
3. Tell hvor mange celler som ligger på rad tvers over synsfeltet.
4. Del bredden på antallet.

Ligger det 15 løkceller på rad over et synsfelt på 450 µm, er hver celle omtrent 30 µm bred. Skriv svaret som et anslag, ikke som en nøyaktig måling, og si hvilket tall du brukte for synsfeltet.`,
    { tab: [["Vurdering", "Middels", "God"], ["Tegning", "Viser celler og kjerner", "Viser celler, kjerner og vegg, med forstørrelse og målestokk"], ["Beskrivelse", "«Cellene krympet»", "«Membranen løsnet fra veggen på omtrent 8 av 10 celler etter 5 minutter»"], ["Forklaring", "«Saltet tok vannet»", "Hyperton løsning gir netto vanntransport ut; veggen blir stående"], ["Feilkilder", "Nevner ingen", "Luftbobler, ujevn tykkelse på hinnen, at fargen tar tid, at noen celler var skadet av pinsetten"]], t: "Det er beskrivelsen som skiller, ikke tegneferdighetene." },
    { gjor: "**Se på membranen i arbeid**\n\nGjør plasmolyseforsøket, og tell. Velg ut et felt med minst 20 celler, og tell hvor mange som har tydelig løsnet membran etter 1, 3 og 5 minutter. Sett tallene i en tabell.\n\nDa har du gjort om «det skjedde noe» til tall, og du kan tegne en kurve. Dette er den samme øvelsen som i kapittel 1: Et inntrykk blir en måling først når noen teller.", navn: "Tell, ikke bare se" },
    `### Hvorfor dette henger sammen med sykdommen

Når patologen ser på hjernevev fra et sykt dyr, gjør hen i prinsippet det samme som du gjør med løkhuden: snitt, farging, mikroskop, beskrivelse.

To ting gjør det vanskeligere. Vevet må snittes i skiver som er tynnere enn en celle, og fargen må treffe akkurat det man leter etter. Til prionsykdommer brukes antistoffer som binder seg til prionproteinet og gir en farge der proteinet er. Metoden heter **immunhistokjemi**, og den ble brukt på simla fra Nordfjella.

Vakuolene, altså hullene, ser man med vanlig farging. Men vakuoler kan ha mange årsaker, blant annet at vevet har ligget for lenge. Derfor holder det ikke med ett funn og én metode, og derfor ble tre uavhengige tester brukt.`
  ], oppg: [
    { grad: 1, sp: "Hvorfor skal dekkglasset legges ned skrått fra den ene kanten?", svar: "For å unngå luftbobler under glasset. Bobler ser ut som svarte ringer i mikroskopet og kan forveksles med celler." },
    { grad: 2, sp: "Ved 400 ganger forstørrelse er synsfeltet omtrent 450 µm. Du teller 12 celler på rad tvers over. Hvor brede er cellene i gjennomsnitt?", svar: "$450 : 12 = 37{,}5$ µm, altså omtrent 38 µm. Svaret er et anslag, fordi bredden på synsfeltet er et standardtall og fordi cellene ikke er helt like." },
    { grad: 3, sp: "I løkhud finner du ingen kloroplaster. Forklar hvorfor, og foreslå hvor i løkplanten du ville lett etter dem.", svar: "Kloroplaster lager sukker ved hjelp av lys. De delene av løken vi bruker, er bladbaser som vokser under jorda og aldri får lys, så cellene har ingen nytte av kloroplaster. Planten lager dem ikke der.\nJeg ville sett på de grønne bladene som stikker opp over jorda, eller på en løk som har begynt å spire. Spiren er grønn fordi kloroplastene utvikles i lys." },
    { grad: 4, sp: "En elev skriver i rapporten: «Cellene døde av saltet.» En annen skriver: «Cellene mistet vann.» Hvilken av dem kan du begrunne ut fra forsøket, og hvordan kunne du avgjort spørsmålet?", svar: "Bare den andre kan begrunnes direkte: Vi så at innholdet trakk seg sammen, og det stemmer med netto vanntransport ut i en hyperton løsning.\nAt cellene døde, har vi ikke vist. Tvert imot er det et argument mot: Når rent vann trekkes inn igjen, går mange celler tilbake til utgangspunktet, og døde celler gjør ikke det.\nFor å avgjøre det kunne jeg brukt en farge som bare trenger inn i celler med ødelagt membran, og telt hvor mange som ble farget før og etter saltbehandlingen." },
    { grad: 5, sp: "Skriv en kort rapport fra plasmolyseforsøket, slik en kritisk leser vil ha den: hensikt, framgangsmåte i stikkord, resultat med tall, forklaring og feilkilder. Maks én side.", svar: "Eksempel på hva som må være med:\nHensikt: undersøke hvordan løkceller reagerer på saltløsning, og om endringen er reversibel.\nFramgangsmåte: ufarget hinne av rødløk i vann, 5 % NaCl trukket inn, observert etter 1, 3 og 5 min, så rent vann trukket inn.\nResultat: av 22 celler i synsfeltet hadde 3 løsnet membran etter 1 min, 14 etter 3 min og 19 etter 5 min. Etter 5 min i rent vann var 15 tilbake til utgangspunktet.\nForklaring: 5 % NaCl er hypertont, netto vanntransport ut, cellen krymper, veggen blir stående.\nFeilkilder: vanskelig å avgjøre når en membran «har løsnet», tellingen er subjektiv; saltløsningen når ikke alle cellene samtidig; noen celler var skadet fra før; tiden ble målt med klokke fra løsningen ble lagt på, ikke fra den nådde cellene.\nEn god rapport sier også hva som ville styrket konklusjonen: flere synsfelt, blindet telling, og en kontroll med rent vann hele veien." }
  ] },

  { navn: "Signaler og form", ferd: ["bi1-signaler"], antall: [2, 1, 1, 1, 1], inn: [
    `Reinen i en flokk på 2000 dyr holder sammen uten at noen bestemmer. Cellene i den samme reinen, grovt anslått tretti tusen milliarder av dem, gjør det samme. De holder sammen fordi de snakker sammen.

### Signalstoff, reseptor, svar

Et **signalstoff** sendes ut av en celle. Det når en annen celle. Der fester det seg til en **reseptor**, et protein som passer akkurat til det stoffet. Reseptoren endrer form, og inne i cellen settes en kjede av hendelser i gang. Cellen svarer: åpner en kanal, starter et enzym, slår på et gen.

Poenget er at **en celle uten riktig reseptor merker ingenting**. Adrenalin skyller gjennom hele kroppen når du blir redd, men bare celler med adrenalinreseptorer reagerer. Derfor kan ett stoff gi hjertebank, store pupiller og glukose ut i blodet samtidig, og ingenting i de cellene som ikke har reseptoren.`,
    { tab: [["Type signal", "Vei", "Fart"], ["hormon", "blodet", "sekunder til timer"], ["nervesignal", "nervecelle og synapse", "millisekunder"], ["lokalt signal", "vevsvæsken til nabocellen", "sekunder til minutter"]], t: "Rekkevidde og fart henger sammen med hvilken vei signalet går." },
    `Vannløselige signalstoffer, som adrenalin og insulin, kommer ikke gjennom fettlaget. Reseptoren deres sitter **utenpå** membranen, og beskjeden må føres videre innover av andre proteiner. Fettløselige stoffer, som kortisol og kjønnshormoner, går rett gjennom og finner reseptoren **inne** i cellen. Der virker de ofte på gener. Det tar lengre tid og varer lenger.

### Forsterkning

Inne i cellen går signalet fra protein til protein. Hvert ledd kan sette i gang mange i neste ledd. Ett molekyl på utsiden kan ende i millioner av reaksjoner inne. Det kalles **forsterkning**, og det er grunnen til at svært små mengder hormon kan ha stor virkning.`,
    { tab: [["Ledd", "Antall molekyler (modell)"], ["signalstoff", "1"], ["budbringer i cellen", "100"], ["neste enzym", "10 000"], ["produkt", "1 000 000"]] },
    `### Celler som henger sammen

Nabocellene er også fysisk koblet. **Tette forbindelser** tetter mellomrommet mellom tarmcellene, så ikke tarminnholdet lekker rett ut i kroppen. **Desmosomer** er sterke klinkpunkter i hud og hjertemuskel. **Åpne forbindelser** er kanaler der ioner går rett fra celle til celle, slik at hjertemuskelcellene trekker seg sammen i takt. Planteceller har **plasmodesmer**, kanaler gjennom celleveggen.

### Form er funksjon

Alle disse proteinene har til felles at de virker fordi de har en bestemt form. En reseptor passer til sitt signalstoff slik en hanske passer til en hånd. Et enzym holder sine stoffer i en lomme som har akkurat riktig fasong. En kanal har et hull med riktig vidde og riktig ladning innvendig.

Formen kommer av at kjeden av aminosyrer bretter seg. Rekkefølgen av aminosyrer bestemmer hvordan, og i cellen hjelper egne proteiner til med brettingen. Noen deler blir til **alfaheliks**, en spiral. Andre legger seg som flate **betaplater**.

Blir et protein brettet feil, virker det ikke. Det vanlige er at cellen oppdager det og bryter det ned. Prionsykdommer er unntaket.

### Prionproteinet

Alle pattedyr har et protein som heter **prionproteinet**, PrP. Hos rein er kjeden 256 aminosyrer lang når den lages, og et stykke i hver ende klippes av før proteinet er ferdig. Det sitter på **utsiden** av cellemembranen, festet med et lite anker av fett og sukker, og det finnes mest på nerveceller og på celler i lymfevev. Hva det gjør i en frisk celle, er ikke avklart, selv etter 40 års forskning. Mus som mangler det, lever.

Den friske formen har mest spiraler. Den syke formen har mest flate plater.`,
    { f: foldefig(), t: "Samme kjede av aminosyrer, to former. Den til høyre klumper seg sammen og tåler både varme og vanlige desinfeksjonsmidler." },
    `Et **prion** er den feilbrettede formen. Ordet er satt sammen av «protein» og «infeksjon», og det ble tatt i bruk av Stanley Prusiner, som fikk nobelprisen i fysiologi eller medisin i 1997 for arbeidet med dette.

Det spesielle er hva den feilbrettede formen gjør når den møter en frisk: Den fungerer som en **mal**. Den friske kjeden legger seg etter den syke og bretter seg om. Nå er det to. De to blir fire.`,
    { f: kjedereaksjon(), t: "Ingen celle blir smittet av et gen her. Det er formen som kopieres." },
    `Dette er grunnen til at prionsykdommer er så uvanlige. Det finnes ingen arvestoff i et prion. Det finnes ingenting å drepe med antibiotika, og ingenting som immunforsvaret kjenner igjen som fremmed, for proteinet er kroppens eget. Det er bare brettet feil.

Klumpene av feilbrettet protein hoper seg opp, særlig i og rundt nervecellene. Det kommer blærer i og mellom cellene, og nerveceller dør. Det er de blærene patologen ser som hull.

Fra dyret får i seg prioner til det blir sykt, går det hos rein gjerne to til fire år. I mesteparten av den tiden ser dyret friskt ut, og det skiller ut prioner i spytt, urin og avføring lenge før det blir sykt.`,
    { f: prpmembran(), t: "Prionproteinet står på utsiden av cellen. Derfor møter det det som kommer utenfra." },
    { visste: "Prioner tåler koking, vanlig autoklavering, formalin og de fleste desinfeksjonsmidler. For å ødelegge dem kreves enten svært sterk lut eller autoklavering ved høyere temperatur og trykk enn vanlig, over lang tid. Det er også grunnen til at kadaver av smittede dyr behandles som spesialavfall.", navn: "Hvorfor koking ikke hjelper" },
    { feil: "Signalstoffet går inn i cellen og gjør jobben der inne.", rett: "Som oftest blir signalstoffet utenfor. Reseptoren tar imot beskjeden og sender den videre innover. Bare fettløselige stoffer går selv gjennom membranen." },
    { eks: "Hvorfor kjenner ikke immunforsvaret igjen et prion som noe fremmed?", navn: "Et usynlig angrep", los: ["**Hva kjenner immunforsvaret igjen?** Molekyler som ikke finnes i kroppen fra før: proteiner fra virus og bakterier.", "**Hva består prionet av?** Nøyaktig de samme aminosyrene i nøyaktig samme rekkefølge som kroppens eget prionprotein.", "**Hva er forskjellen?** Bare brettingen.", "**Følgen:** Det er ikke noe fremmed å lage antistoffer mot. Kroppen reagerer i praksis ikke, og det kommer ingen feber eller betennelse som forteller at noe er galt.", "**Konsekvens for diagnose:** Man kan ikke måle antistoffer, slik man gjør for mange virus. Man må finne selve proteinet i vev, og lenge var det bare mulig etter døden."] }
  ], oppg: [
    { grad: 1, sp: "Hva er en reseptor, og hva skjer hvis en celle mangler reseptoren for et hormon?", svar: "En reseptor er et protein som passer til et bestemt signalstoff. Mangler cellen reseptoren, merker den ingenting, selv om hormonet er til stede i blodet rundt den." },
    { grad: 2, sp: "Hvorfor virker adrenalin på hjertet, på pupillene og på leveren samtidig, men ikke på alle celler i kroppen?", svar: "Fordi adrenalinet følger blodet og når alle cellene, men bare cellene som har adrenalinreseptorer, reagerer. Hjertemuskelceller, musklene i pupillen og leverceller har slike reseptorer, og de svarer hver på sin måte, avhengig av hvilke proteiner de har inni seg." },
    { grad: 3, sp: "Forklar hvordan ett molekyl kan føre til at millioner av molekyler reagerer inne i en celle, og hvorfor det er nyttig.", svar: "Signalet går gjennom en kjede av proteiner inne i cellen. Hvert ledd kan aktivere mange i neste ledd, så antallet vokser for hvert trinn. Det kalles forsterkning.\nDet er nyttig fordi kroppen da klarer seg med svært små mengder hormon, og fordi signalet kan skrus raskt av igjen: Når det ene molekylet på utsiden slipper taket, stopper kjeden." },
    { grad: 4, sp: "Et prion har verken DNA eller RNA. Forklar hvordan det likevel kan øke i antall inne i et dyr, og hva som er den viktigste forskjellen fra et virus.", svar: "Prionet er et protein som er brettet feil. Når det møter kroppens egne, friskt brettede prionproteiner, virker det som en mal: Den friske kjeden legger seg etter den syke formen og bretter seg om. Antallet dobler seg uten at noe arvestoff kopieres.\nForskjellen fra et virus: Et virus har arvestoff og bruker cellens maskineri til å lage nye kopier av seg selv, med nye proteiner. Prionet lager ingenting. Det forandrer bare formen på proteiner cellen allerede har laget selv. Derfor finnes det heller ingenting fremmed som immunforsvaret kan angripe." },
    { grad: 5, sp: "Et legemiddelfirma vil lage en medisin mot en prionsykdom. Foreslå to ulike angrepspunkter ut fra det du vet om cellen og membranen, og pek på en vanskelighet ved hvert av dem.", svar: "Eksempel på to forslag.\n1. Hindre at det friske proteinet lages, eller fjerne det fra celleoverflaten. Uten mal å bruke stopper kjedereaksjonen. Vanskelighet: Vi vet ikke sikkert hva proteinet gjør i friske celler, så vi vet ikke hva vi ødelegger. I tillegg må medisinen nå inn i hjernen.\n2. Binde seg til den feilbrettede formen og hindre at den fungerer som mal, eller hjelpe cellen å bryte den ned. Vanskelighet: Molekylet må skille mellom to former av det samme proteinet, og klumpene er allerede tungt nedbrytbare.\nFelles for begge: Sykdommen går i flere år uten symptomer, så en medisin må gis før noen vet at dyret eller mennesket er sykt. Da må det finnes en test på levende individer, og den testen er i seg selv et forskningsproblem." }
  ] },

  { navn: "Test deg selv", inn: [
    `Oppgavene er blandet. Et godt førstespørsmål: Handler dette om **struktur** (hvordan noe er bygd) eller om **transport og signaler** (hva som skjer)? Og hvis noe beveger seg: koster det ATP eller ikke?`,
    { tab: [["Ser du …", "tenk på …"], ["«fra mye til lite»", "diffusjon, gratis"], ["«mot» en forskjell", "aktiv transport, ATP"], ["vann og salt", "osmose, og si hva som er utenfor"], ["et hormon som bare virker noen steder", "reseptor"], ["en form som ikke passer", "proteinets bretting"]] },
    `### Hvorfor dette kapitlet kom nå

En hel vinter gikk med til spørsmål som bare kan besvares på cellenivå. Noen av dem var praktiske.

**Hvor i dyret skal man lete?** Prionproteinet finnes mest på nerveceller og i lymfevev. I hjernen samler prionene seg i et lite område bak i hjernestammen som heter obex, og det er derfor den prøven tas der. Men lymfeknutene reagerer tidligere. Fra 15. september 2016 analyserte Veterinærinstituttet derfor hjerne og lymfeknute sammen når begge deler var levert. Alle hoder kom ikke med lymfeknuter, så det gjaldt ikke alle dyr. Det var et valg tatt ut fra hva man vet om hvilke celler som har mest av proteinet, og det gjorde det mulig å oppdage dyr som ennå ikke hadde fått forandringer i hjernen.

**Kan et levende dyr testes?** Ikke på noen enkel måte. Det finnes en prøve fra endetarmen der det sitter lymfevev, men den fanger ikke opp alle, og dyret må fanges inn. For en villreinflokk i fjellet er det ikke en metode man bruker på tusen dyr.

**Hva skjer med smitten i naturen?** Prionet er et protein uten celle rundt seg. Det kan verken formere seg eller dø. Det ligger. Det bindes til leire i jorda, og det kan tas opp i planter. Regn, sol og frost bryter det langsomt ned, men «langsomt» kan bety flere år.

Og en som ikke lar seg besvare på cellenivå i det hele tatt: **Hvor lenge har det vært her?** Et dyr som smittes, blir sykt etter to til fire år. Den første simla var 3–4 år gammel. Hun kan ha fått smitten som kalv. Smitten må da ha kommet fra et annet dyr eller fra jorda, og det dyret ble selv smittet enda tidligere. Regnestykket peker bakover i tid, men det stopper aldri på et bestemt år.

### Hva vinterens kunnskap betydde i praksis

Tre ting fulgte direkte av cellebiologien.

For det første: Alt som har vært i kontakt med et sykt dyr, må behandles som smittefarlig lenger enn vi er vant til. Kniver, sager og bord kan ikke bare kokes. Kadaver kan ikke graves ned og glemmes. Et prion som ligger i jorda, er fortsatt et prion om fem år.

For det andre: Jakt og slakting måtte legges om i det berørte området. Hoder og slakteavfall skulle ikke bli liggende i fjellet, der andre dyr kommer til.

For det tredje: Testing er en flaskehals. Hver prøve er en bit vev fra et bestemt sted i et dødt dyr, og hver analyse tar tid. Da bestemmer kapasiteten hvor mye man kan få vite, og hvor fort.

Imens gikk flokken i Nordfjella sin vanlige vinter. Dyrene gravde seg ned til lav gjennom snøen, slik de har gjort i ti tusen år, og de samlet seg der det var mat. Flokkatferd er en styrke mot rovdyr og vær. Mot en smitte som går gjennom spytt og avføring, er den det motsatte.

### Tavla, vinteren 2016–17`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Prionet er kroppens eget protein, brettet feil.", "Hvor lenge har smitten vært i Nordfjella?", "Skal salteplassene stenges?"], ["Det tåler varme, formalin og vanlig desinfeksjon.", "Hvor mye smitte ligger i bakken?", "Hva skal gjøres med kadaver som finnes?"], ["Lymfeknuter viser smitten før hjernen gjør det.", "Smitter det til elg, hjort og rådyr her?", "Skal flere dyr felles for å få testet nok?"]], t: "Tavla etter vinteren." },
    `Det siste punktet i siste kolonne er ubehagelig, og det kommer igjen i resten av boka: Den eneste måten å finne ut hvor mange som er syke, er å undersøke døde dyr. Jo sikrere svar man vil ha, jo flere dyr må felles. Kunnskap koster her, og den betales i dyr.`
  ], oppg: [
    { grad: 1, sp: "Koster det ATP? Svar ja eller nei på hver.\na) oksygen inn i en celle\nb) natrium pumpet ut av en celle\nc) vann som går inn i en celle i rent vann\nd) en stor partikkel som tas inn i en blære", svar: "a) Nei (diffusjon).\nb) Ja (aktiv transport).\nc) Nei (osmose).\nd) Ja (endocytose)." },
    { grad: 2, sp: "Sett navn på delene ut fra oppgaven:\na) lager ATP\nb) bretter og merker proteiner før de sendes ut\nc) inneholder oppskriftene\nd) gir plantecellen form og stivhet", svar: "a) Mitokondriet.\nb) ER og golgiapparatet.\nc) Kjernen (DNA-et).\nd) Celleveggen, sammen med trykket fra vakuolen (turgor)." },
    { grad: 3, sp: "Prionproteinet sitter på utsiden av cellemembranen. Forklar hvorfor nettopp den plasseringen har betydning for hvordan sykdommen sprer seg fra celle til celle.", svar: "Når proteinet sitter ytterst, møter det alt som kommer utenfra. Et prion som ligger i vevsvæsken, kommer i kontakt med det uten å måtte inn i cellen først, og omformingen kan skje på overflaten.\nDet betyr også at nye prioner blir liggende der neste celle kan nås, og at de kan tas med i blærer mellom celler. Hadde proteinet ligget innelåst inne i cellen, måtte smittestoffet ha kommet seg gjennom membranen hver gang." },
    { grad: 4, sp: "En elev sier: «Hvis prionet bare er et feilbrettet protein, burde kroppen bare bryte det ned, slik den gjør med andre feil.» Forklar hvorfor det ikke skjer, og bruk minst to opplysninger fra kapitlet.", svar: "Cellen har et system for å bryte ned feilbrettede proteiner, og det virker på de fleste.\nTo grunner til at det svikter her: For det første er den feilbrettede formen bygd av flate betaplater som klumper seg sammen og er svært motstandsdyktig. De samme egenskapene som gjør at prionet tåler koking og desinfeksjon, gjør at enzymene i lysosomet ikke klarer det.\nFor det andre lages det hele tiden nytt. Så lenge cellen produserer friskt prionprotein, har prionet nye maler å omforme. Nedbrytingen må altså vinne over en kjedereaksjon som dobler seg selv.\nI tillegg kjenner ikke immunforsvaret det igjen som fremmed, siden aminosyrerekkefølgen er kroppens egen." },
    { grad: 5, sp: "Bruk det du har lært om celler og membraner til å forklare hvorfor et prion i jorda på en salteplass er et større problem enn det samme prionet i lufta eller i rennende vann. Trekk inn både egenskapene til proteinet og atferden til dyrene.", svar: "Eksempel. Prionet er et protein som klumper seg og binder seg til leirpartikler. I jord blir det derfor liggende på stedet, i stedet for å fortynnes. I rennende vann blir det spredt og fortynnet, og i lufta finnes det ikke i noen mengde, siden det ikke er flyktig.\nSalteplassen gjør tre ting i tillegg. Dyrene har en grunn til å komme dit: natrium, som alle cellene bruker i natrium-kalium-pumpen, og som det er lite av i planter. De kommer tilbake til det samme punktet år etter år. Og de putter jorda i munnen, der slimhinnen og lymfevevet tar opp det som er i den.\nSummen er høy konsentrasjon av smittestoff, mange dyr på et lite areal, og en opptaksvei rett til de cellene som har mest prionprotein. Det er omtrent den verst tenkelige kombinasjonen, og det er grunnen til at salteplasser er blitt et eget tiltaksområde." }
  ] }
  ],
  samf: flytkort([["DNA i kjernen", "#dbe8f5"], ["ribosom", "#dcead4"], ["ER: bretting", "#fdf0c8"], ["golgi: pakking", "#f6dccb"], ["membranen", "#e3dcf0"]], { h: 70, alt: "Veien til et protein, fra DNA i kjernen til cellemembranen" }),
  sam: [
    "Celleteorien: alt levende består av celler, cellen er den minste levende enheten, og nye celler kommer fra celler.",
    "Prokaryoter mangler kjerne og membranorganeller. Eukaryoter har begge deler.",
    "Et protein lages på ribosomet, brettes i ER, pakkes i golgi og sendes ut i en blære.",
    "Celler er små fordi forholdet mellom overflate og volum synker når noe vokser.",
    "Cellemembranen er et dobbelt lag fosfolipider med proteiner i: den flytende mosaikkmodellen. Den er selektivt permeabel.",
    "Diffusjon og osmose går fra høy til lav konsentrasjon og koster ingen energi. Aktiv transport går motsatt vei og koster ATP.",
    "Natrium-kalium-pumpen sender 3 Na⁺ ut og 2 K⁺ inn per ATP og gjør innsiden negativ.",
    "Hyperton væske utenfor gir krymping og plasmolyse. Hypoton gir svelling og turgor.",
    "Et signalstoff virker bare på celler som har reseptoren. Signalet forsterkes inne i cellen.",
    "Formen på et protein avgjør hva det gjør. Prionproteinet er kroppens eget protein; et prion er den samme kjeden brettet feil, og den brettes om de friske som en mal."
  ] }
]];
}
