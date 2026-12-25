/* Naturfag påbygging, kapittel 9: miljøgifter (KM13969). Fyller inn L i Drakes likning (gjettet).
   Kilder: Molina og Rowland, Nature 249 (1974); Farman, Gardiner og Shanklin, Nature 315 (16. mai 1985, Halley Bay);
   Montrealprotokollen vedtatt i september 1987, i kraft 1989; WMO desember 2026 (ozonhullet over Antarktis lukket 5. desember, areal 27,44 mill. km²,
   tredje største siden 1979, forklart med en sterk polarvirvel; ozonlaget er i bedring, hullet ventes tilbake til 1980-nivå i 2060-årene);
   PCB i isbjørn på Svalbard −5,6 % per år 1991–2024 (MOSJ 2026, kurven regnet ut av den raten); tallene for næringskjeden fra øvingsdelen;
   PFAS i drikkevann: 4 ng/l for summen av fire fra 2026; ECHAs komiteer (RAC 2. mars 2026, SEAC endelig uttalelse 14. desember 2026, så til EU-kommisjonen);
   prioritetslista med 90 stoffer (Miljødirektoratet 2025); Stockholmkonvensjonen fra 2004, Minamatakonvensjonen fra 2017;
   U-864 utenfor Fedje: om lag 67 tonn kvikksølv lastet om bord (anslag), vraket på rundt 150 meters dyp, over 840 kg hentet opp,
   Kystverket anbefalte tildekking i september 2026, ikke avgjort. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, LILLA, HVIT, MORK, NATT, BRUN, SAND, HAV, FARGER, P, C, E, R, G, TX, strek, pil, fig, seri, terning, flytkort, diagram, soylediagram, likning } = BOKER["natur-pb"].v;

const venn = () => {
  const r = 104, pos = [[228, 136, "giftig", 228, 18], [412, 136, "brytes sakte ned", 412, 18], [320, 272, "hoper seg opp", 320, 400]];
  return fig(640, 414, pos.map(([x, y], i) => C(x, y, r, ["#f3c3b4", "#cfe5c6", "#cbd9ef"][i], 2.6, S, 'opacity=".78"')).join("")
    + pos.map(([, , t, tx, ty]) => TX(tx, ty, t, { s: 20, v: 600 })).join("")
    + TX(320, 180, "miljøgift", { s: 21, v: 700 }),
    "Tre sirkler som overlapper hverandre: giftig, brytes sakte ned og hoper seg opp. I feltet der alle tre møtes, står ordet miljøgift", 560);
};
const kjede = () => soylediagram([["dyreplankton", 2, "#9fc48a"], ["lodde", 12, "#7fa9d4"], ["torsk", 65, "#5f87b5"], ["sel", 700, "#b56a52"]],
  { yn: "gift (mikrogram per kg)", xn: "", b: 560, h: 290, maks: 540, alt: "Søyler som viser gift per kilo: 2 i dyreplankton, 12 i lodde, 65 i torsk og 700 i sel. De tre første søylene er nesten usynlige ved siden av den siste" });
const halv = () => diagram({ x: [0, 6, 1], y: [0, 100, 25], xn: "antall halveringstider", yn: "igjen i kroppen (%)", b: 540, h: 250, L: 46,
  serier: [{ p: [[0, 100], [1, 50], [2, 25], [3, 12.5], [4, 6.25], [5, 3.1], [6, 1.6]], f: ROD }], maks: 540,
  alt: "Kurven faller fra 100 prosent til 50, 25, 12,5, 6,2, 3,1 og 1,6 prosent. Den blir slakere og slakere, men når aldri null" });
const isbjorn = () => diagram({ x: [1991, 2024, 11], y: [0, 100, 25], xn: "år", yn: "PCB i isbjørn (1991 = 100)", b: 540, h: 250, L: 52, xt: v => String(v),
  serier: [{ p: [[1991, 100], [1994, 84], [1997, 71], [2000, 60], [2003, 50], [2006, 42], [2009, 35], [2012, 30], [2015, 25], [2018, 21], [2021, 18], [2024, 15]], f: BLA, glatt: false }],
  maks: 540, alt: "Kurven faller fra 100 i 1991 til 50 i 2003 og 15 i 2024. Den faller raskt i starten og slakere mot slutten" });
const trapp = () => { const t = [["Unngå stoffet", "trengs det i det hele tatt?"], ["Bytt til noe tryggere", "finnes det et annet stoff?"], ["Stopp utslippet", "lukket anlegg, riktig avfall"], ["Rens", "filter, renseanlegg"], ["Rydd opp", "grav, dekk til eller overvåk"]];
  return fig(600, t.length * 58 + 10, t.map(([a, b], i) => R(4 + i * 18, i * 58 + 4, 580 - i * 36, 50, [FARGER.g, FARGER.g, FARGER.y, FARGER.o, FARGER.r][i], 9, 2)
    + TX(24 + i * 18, i * 58 + 35, a, { s: 19, a: "start", v: 600 }) + TX(576 - i * 18, i * 58 + 34, b, { s: 16.5, a: "end" })).join(""),
    "Fem trinn under hverandre, der hvert trinn er smalere enn det over: unngå stoffet, bytt til noe tryggere, stopp utslippet, rens, rydd opp", 580); };

BOKER["natur-pb"].mer = [...(BOKER["natur-pb"].mer || []), () => [
{ navn: "Miljøgifter", f: venn(),
  laer: ["si hva som skal til for at et stoff kalles en miljøgift", "forklare forskjellen på bioakkumulering og biomagnifisering", "regne med halveringstid og lese av hva som er igjen", "vurdere tiltak mot forurensning, fra kilden til oppryddingen", "forklare hvorfor noen problemer kan løses, og hvorfor det tar tid"],
  inn: [
    `I 1928 fikk en amerikansk kjemiker en bestilling: Finn et kjølemiddel som ikke er giftig, ikke brenner og ikke lukter. Kjøleskapene den gangen brukte ammoniakk og svoveldioksid, og folk døde når det lakk.

Han fant det på kort tid. Stoffet var **freon**, en gass av karbon, klor og fluor. Den gjorde alt den skulle og ingenting annet. Den var så lite reaktiv at han pustet den inn foran et publikum og blåste ut et stearinlys for å vise at den ikke brant. I femti år ble den brukt i kjøleskap, frysere, sprayflasker og brannslokkere.

Spørsmålet ingen stilte, var hva som skjedde med gassen etterpå. Svaret kommer i slutten av kapitlet.

Her er problemet i korte trekk: Et stoff kan være trygt i rommet du står i, og likevel være et problem for verden. Det avgjøres ikke bare av hvor giftig det er, men av hvor det havner, hvor lenge det blir, og hvem som får det i seg til slutt.`
  ],
  del: [
  { navn: "Det som blir igjen", ferd: ["nfp-miljogifter"], antall: [1, 1, 1, 1, 1], inn: [
    { regel: "Et stoff kalles en **miljøgift** når tre ting er oppfylt:\n\n1. Det er **giftig**, også i små mengder.\n2. Det **brytes sakte ned**.\n3. Det **hoper seg opp** i levende organismer.\n\nTo av tre er ikke nok.", navn: "Tre krav" },
    `Kloakk er forurensning, men ikke en miljøgift: Bakterier bryter den ned på dager. Saltsyre er giftig, men blir nøytralisert og blir borte. Det som gjør de farligste stoffene farlige, er at de *blir værende*.

### Hvorfor fett er problemet

De fleste stoffer du får i deg, er vannløselige. De følger blodet til nyrene og går ut med urinen i løpet av timer eller dager.

Miljøgiftene er stort sett **fettløselige**. De blir ikke med urinen, men lagres i fettvevet. Der kan de ligge i årevis, og de kommer ut igjen når kroppen tærer på fettet: ved sult, ved sykdom og ved amming.`,
    { tab: [["Egenskap", "Vannløselig stoff", "Fettløselig miljøgift"], ["hvor det havner", "blod og vann i kroppen", "fettvev"], ["hvordan det går ut", "urin, i løpet av timer eller dager", "sakte, over år"], ["oppover i næringskjeden", "blir borte", "følger med maten"]], t: "Det er løseligheten som avgjør hva som skjer videre." },
    `### To ord som ofte blandes

**Bioakkumulering** er at ett individ får i seg stoffet raskere enn det blir kvitt det. Mengden i kroppen øker med alderen. En gammel gjedde har mer kvikksølv enn en liten.

**Biomagnifisering** er at konsentrasjonen øker for hvert ledd i næringskjeden.`,
    { f: F.bilde("miljogift", { navn: true }), t: "Samme gift, fire ledd. Tallene gjelder en næringskjede i havet." },
    `Hvorfor øker den oppover? En torsk må spise mange kilo lodde for å legge på seg én kilo. Mesteparten av maten blir brukt til energi og blir til avfall og varme. Giften blir derimot værende i torsken. Da er all giften fra alle kiloene lodde samlet i ett dyr.`,
    { f: kjede(), t: "Fra 2 til 700 mikrogram per kilo er 350 ganger. Tallene er typiske for et måleprogram, ikke for en bestemt fjord." },
    { eks: "En sel spiser 1800 kg torsk i løpet av et år, og torsken inneholder 65 mikrogram gift per kilo. Hvor mye gift får selen i seg, og hvorfor blir ikke alt værende?", navn: "Eksempel: regnskapet til en sel", los: ["Gift i maten: $1800\\cdot 65 = 117\\,000$ mikrogram, altså 117 milligram.", "Det meste blir sittende, men ikke alt. Noe går ut med avføringen, noe brytes ned i leveren over lang tid, og hunner gir fra seg en del gjennom melka til ungen.", "**Svar:** rundt 117 milligram i løpet av året, og det er derfor konsentrasjonen i selen blir mye høyere enn i torsken.", "**Legg merke til:** Den første ungen til et pattedyr får mest, fordi moren tømmer en del av lageret sitt i melka. Det er målt hos både sel og isbjørn."] },
    `### Halveringstid

**Halveringstiden** er tida det tar før halvparten av det du har i kroppen, er borte. Etter to halveringstider er det en fjerdedel igjen, etter tre en åttedel.`,
    { f: halv(), t: "Kurven er den samme formen som for radioaktivitet i kapittel 3. Den når aldri helt ned til null." },
    { tab: [["Stoff", "Omtrentlig halveringstid i kroppen"], ["alkohol", "noen timer"], ["metylkvikksølv", "rundt to måneder"], ["PFOS (et av PFAS-stoffene)", "flere år"], ["PCB", "mange år, og lengst hos dem som har mye fett"]], t: "Tallene er anslag, og de varierer mye mellom mennesker. De er likevel nok til å si hvilken skala vi snakker om." },
    `### De som går igjen

**PCB** ble brukt i maling, fugemasse og elektrisk utstyr. Ny bruk ble forbudt i Norge i 1980. Stoffet sitter fortsatt i gamle bygg og i havbunnen.

**DDT** var et insektmiddel som reddet mange liv fra malaria og tyfus, og som samtidig gjorde eggeskallet til rovfugler så tynt at eggene knuste under foreldrene.

**Kvikksølv** er et grunnstoff. Det kan ikke brytes ned av noen. Bakterier i bunnen av vann gjør det om til **metylkvikksølv**, som binder seg til proteiner og går oppover i næringskjeden. Det meste av utslippene i verden kommer fra kullkraft og fra gullutvinning i liten skala.

**PFAS** er flere tusen stoffer med en binding mellom karbon og fluor som er den sterkeste i hele organisk kjemi. Derfor kalles de evighetskjemikalier. De brukes der noe skal tåle vann, fett og varme: impregnering, stekepanner, matpapir og brannskum.

**Dioksiner** lages ikke med vilje. De dannes ved forbrenning, særlig når det brennes avfall ved for lav temperatur.

### Langt fra kilden

Vind og havstrømmer frakter stoffene nordover. I kulda brytes de ned enda saktere, og øverst i næringskjeden i Arktis sitter isbjørnen og spiser fet sel.`,
    { f: isbjorn(), t: "PCB i isbjørn på Svalbard, der nivået i 1991 er satt til 100. Kurven er regnet ut av den målte nedgangen på 5,6 prosent i året, som svarer til en halvering hvert tolvte år." },
    `Legg merke til to ting. Forbudet virker. Og det er 46 år siden forbudet kom, mens det fortsatt er PCB igjen.

### Farlig er ikke det samme som risiko

**Risiko** avhenger av to ting: hvor giftig stoffet er, og hvor mye du faktisk får i deg. Det siste heter **eksponering**. Et stoff i et skap er ikke en risiko. Det samme stoffet i maten er det.

Derfor er kostholdsrådene så presise som de er. Mattilsynet fraråder stor gjedde, abbor over rundt 25 centimeter og ørret og røye over én kilo, og sier at gravide, ammende og små barn ikke bør spise selvfisket ferskvannsfisk. Sjømat ellers er sunt for de aller fleste.

Hos mennesker er foster og små barn mest utsatt, fordi nervesystemet er under utvikling.

### På jobben

PCB finnes i fugemasse rundt vinduer i bygg fra 1950 til 1980, og i gamle lysarmaturer. Brannskum med PFAS ligger i grunnen rundt flyplasser og øvingsfelt. Gamle brytere og termometre inneholder kvikksølv. Den som river, graver eller bytter ut slikt, skal sortere det som farlig avfall, merke det og levere det til godkjent mottak. **Sikkerhetsdatabladet** sier hvordan stoffet skal håndteres, og det skal være tilgjengelig der stoffet brukes.`,
    { feil: "Naturlige stoffer er trygge, og syntetiske er farlige.", rett: "Kvikksølv, bly og arsen er grunnstoffer og helt naturlige. Mange syntetiske stoffer brytes ned på dager. Det er egenskapene som avgjør, ikke opphavet. Det nye med de syntetiske er at noen av dem er laget nettopp for å tåle alt, og da tåler de også kroppen og naturen." }
  ], oppg: [
    { grad: 1, sp: "Hva skal til for at et stoff kalles en miljøgift?", svar: "Det må være giftig i små mengder, brytes sakte ned og hope seg opp i levende organismer. Alle tre kravene må være oppfylt." },
    { grad: 2, sp: "Forklar forskjellen på bioakkumulering og biomagnifisering med et eksempel.", svar: "Bioakkumulering skjer i ett individ: En gjedde får i seg mer kvikksølv enn den blir kvitt, så mengden øker med alderen. Biomagnifisering skjer mellom ledd: Konsentrasjonen er høyere i gjedda enn i fisken den spiser, og høyere der enn i insektene." },
    { grad: 3, sp: "Et stoff har en halveringstid i kroppen på fem år.\na) Hvor mye er igjen etter 15 år?\nb) Hvor lang tid tar det før det er under 1 prosent igjen?\nc) Hvorfor er dette et argument for å stoppe utslipp tidlig?", svar: "a) 15 år er tre halveringstider: $\\frac{1}{2^3}=\\frac{1}{8}$, altså 12,5 prosent.\nb) Under 1 prosent krever sju halveringstider ($1:2^7$ er 0,8 prosent), altså 35 år.\nc) Alt som slippes ut i dag, blir i kroppene og i naturen i flere tiår. Det hjelper ikke å stoppe når skaden er synlig, for da er stoffet allerede ute." },
    { grad: 4, sp: "To fjorder har like mye PCB i bunnen. I den ene er det mest flyndre og krabbe, i den andre mest torsk og sel. Hvor venter du å finne de høyeste verdiene i fisken, og hvilke målinger ville du gjort for å sjekke det?", svar: "Der det er torsk og sel. De står høyere i næringskjeden, lever lenger og har mer fett, så både biomagnifisering og bioakkumulering slår sterkere ut.\nMålinger: Ta prøver av flere arter i begge fjordene, og mål fett i tillegg til PCB, slik at verdiene kan sammenlignes per gram fett. Noter alder og størrelse på hvert dyr, for gamle dyr har mer. Mål også i sedimentet og i bunndyr, så kjeden kan følges nedenfra. Krabbe og flyndre som lever på bunnen, kan ha mye selv om de står lavt, fordi de er i kontakt med slammet hele tida." },
    { grad: 5, sp: "«Dosen gjør giften», sa Paracelsus på 1500-tallet. Er det fortsatt riktig for miljøgifter? Gi det beste argumentet for og mot.", svar: "For: Setningen er en påminnelse om at alt kan være giftig i stor nok mengde, og at ingenting er giftig i liten nok. Det er grunnen til at vi setter grenseverdier i stedet for å forby alt, og til at sjømat fortsatt anbefales.\nMot: Setningen passer dårlig for stoffer som hoper seg opp. Dosen er ikke én hendelse, men summen av alle små doser i et helt liv, og den du får i deg i dag, er fortsatt der om tjue år. For noen stoffer, blant annet dem som ligner på hormoner, kan virkningen dessuten være større ved lave doser enn ved middels, og den kan avhenge av *når* i utviklingen man får dem.\nEn rimelig konklusjon: Dosen betyr alt, men for miljøgifter må dosen regnes over en hel livstid og for hele næringskjeden, ikke per måltid." }
  ] },

  { navn: "Hva som virker", ferd: ["nfp-tiltak"], antall: [1, 1, 1, 1, 1], inn: [
    `Et tiltak kan settes inn mange steder. Rekkefølgen betyr noe, for det er nesten alltid billigst og best å stoppe problemet ved kilden. Når giften først er spredd i et hav, finnes det ingen måte å samle den inn på.`,
    { f: trapp(), t: "Jo lenger ned, desto dyrere og desto mindre virkning per krone." },
    `Legg merke til at det nederste trinnet alltid kommer for sent. Det er ikke et argument mot å rydde opp. Det er et argument for å spørre på toppen av trappa hver gang noe nytt tas i bruk.

### Avtaler på tvers av grenser

Gift bryr seg ikke om landegrenser, og derfor må mye avgjøres i avtaler mellom land.

**Stockholmkonvensjonen** gjelder fra 2004 og forbyr eller begrenser stoffer som brytes sakte ned og hoper seg opp. PCB og DDT var blant de første, og nye stoffer kan tas inn etter hvert.

**Minamatakonvensjonen** gjelder fra 2017 og handler om kvikksølv. Den er oppkalt etter en by i Japan. Der slapp en fabrikk ut kvikksølv i sjøen fra 1930-årene, og fra 1950-årene ble folk som levde av fisk fra bukta, alvorlig syke. Mange døde, og barn ble født med skader. Det tok tolv år fra de første tilfellene til kilden ble offisielt erkjent.

### Lover her hjemme

**REACH** er EUs regelverk, som også gjelder i Norge. Hovedregelen er at den som vil selge et stoff, må dokumentere hvor farlig det er. Før var det myndighetene som måtte bevise at noe var farlig. Den norske **prioritetslista** har 90 stoffer og stoffgrupper som skal fases ut.

Fra 2026 er grensen i norsk drikkevann 4 nanogram per liter for summen av fire PFAS-stoffer.`,
    { eks: "Hvor lite er 4 nanogram per liter? Regn det om til noe du kan se for deg. Et svømmebasseng på 50 ganger 25 meter og 2 meters dyp rommer 2500 kubikkmeter.", navn: "Eksempel: hvor lite er en grenseverdi?", los: ["$1$ nanogram er $10^{-9}$ gram, altså en milliarddels gram.", "Bassenget rommer $2500\\cdot 1000 = 2\\,500\\,000$ liter.", "Mengde ved grensen: $2\\,500\\,000\\cdot 4 = 10\\,000\\,000$ nanogram.", "Det er $10\\,000\\,000\\cdot 10^{-9} = 0{,}01$ gram, altså 10 milligram.", "**Svar:** Ti milligram i hele bassenget. Et riskorn veier mer enn det dobbelte.", "**Og likevel:** Grensen er satt så lavt fordi stoffet ikke forsvinner. Det du drikker, blir i deg, og det kommer litt nytt hver dag i mange år."] },
    `Et stort forbud mot PFAS i Europa er under arbeid. Det begynte med et forslag fra fem land i 2023, og i 2026 ble de to vitenskapelige komiteene i det europeiske kjemikaliebyrået ferdige med sine vurderinger: den ene i mars, den andre i desember. Begge støtter et bredt forbud med unntak for bruk der det ennå ikke finnes alternativer. Nå skal EU-kommisjonen lage selve regelen, og den skal stemmes over. Legg merke til hvor lang tid dette tar, og hvor mange år stoffene har vært i bruk før det.

### Rensing

Et renseanlegg fjerner søppel, sand og slam, og bakterier bryter ned det organiske.`,
    { f: F.bilde("renseanlegg", { navn: true }), t: "Et renseanlegg er bygget for det som kan brytes ned." },
    `Miljøgifter er vanskeligere, nettopp fordi de *ikke* brytes ned. De havner i slammet, eller de renner rett gjennom. Derfor skal de aller helst aldri i avløpet.

### Opprydding: et eksempel

Utenfor Fedje i Vestland ligger vraket av en tysk ubåt fra andre verdenskrig på rundt 150 meters dyp. Den hadde med seg om lag 67 tonn kvikksølv i flasker i kjølen, trolig på vei til Japan. Over 840 kilo er hentet opp. Resten ligger der.`,
    { tab: [["Mulighet", "Fordel", "Ulempe"], ["la det ligge og overvåke", "billig, ingen risiko nå", "problemet står igjen til noen andre"], ["dekke til vraket og bunnen", "stenger giften inne, varig hvis den holder", "må vedlikeholdes og følges med på"], ["heve lasten", "fjerner giften for godt", "dyrt, og det kan virvle opp slam. Det ligger også ammunisjon i vraket"]], t: "Saken har vært utredet i over tjue år. I september 2026 anbefalte Kystverket tildekking. Da dette ble skrevet, var det ikke avgjort." },
    `Dette er den vanlige situasjonen ved gammel forurensning: Alle valgene har en pris, ingen av dem er perfekte, og å vente er også et valg.

### Hva du kan gjøre

Lever maling, elektronikk, batterier og lyspærer som farlig avfall. Hell aldri kjemikalier i sluken, heller ikke rester av medisiner. Se etter merkingen på det du kjøper. Og bruk tingene lenger: En jakke som varer dobbelt så lenge, er en impregnering mindre.`,
    { tab: [["Merking", "Hva den betyr"], ["Svanemerket", "strenge krav til miljø og kjemikalier"], ["død fisk og tre", "skadelig for livet i vann"], ["utropstegn", "kan irritere hud eller øyne"], ["overkrysset søppeldunk", "skal leveres som elektrisk avfall"]], t: "Faresymbolene sier hva stoffet gjør, ikke hvor mye som skal til." },
    { regel: "Når du skal vurdere et tiltak, spør:\n\n1. Hvor mye virker det, og hvor raskt?\n2. Hva koster det, og hvem betaler?\n3. Kan det skape nye problemer?\n4. Hvor sikker er kunnskapen?\n\nDe første spørsmålene er faglige. Hvor mye det er verdt, må vi bestemme sammen.", navn: "Fire spørsmål" },
    { feil: "Det hjelper ikke at Norge gjør noe, så lenge andre land slipper ut mer.", rett: "To ting i ett. Det stemmer at utslipp i andre land havner her, og derfor er avtalene så viktige. Men avtalene finnes bare fordi enkeltland har gått foran og vist at det går an. Ozonsaken i slutten av kapitlet er det tydeligste eksemplet: Den begynte med at noen få land forbød noe, mens andre mente det var umulig." }
  ], oppg: [
    { grad: 1, sp: "Hvorfor er det best å sette inn tiltak øverst i trappa?", svar: "Fordi et stoff som aldri blir brukt eller sluppet ut, ikke trenger å renses eller ryddes opp. Jo lenger ned i trappa, desto dyrere er tiltaket, og desto mindre av giften får man fatt i." },
    { grad: 2, sp: "Hvorfor fjerner ikke et vanlig renseanlegg miljøgifter?", svar: "Anlegget bygger på at bakterier bryter ned det organiske. Miljøgifter er nettopp de stoffene som ikke brytes ned. De følger med slammet eller renner gjennom, og dermed flyttes de bare til et annet sted." },
    { grad: 3, sp: "Et stoff har en halveringstid på 25 år i naturen. Utslippene stoppes i dag.\na) Hvor mye er igjen i 2051?\nb) Hvor mye i 2101?\nc) Hva betyr det for hvordan et tiltak bør vurderes?", svar: "a) Omtrent 50 prosent.\nb) Omtrent 12,5 prosent, siden det er tre halveringstider.\nc) At virkningen må måles over mange tiår. Et tiltak som ikke gir utslag på fem år, kan likevel være det riktige, og måleprogrammet må vare like lenge som problemet." },
    { grad: 4, sp: "En kommune oppdager PFAS i grunnvannet ved et gammelt brannøvingsfelt. Sett opp en plan med minst fire tiltak, i den rekkefølgen du ville gjort det, og si hva hvert tiltak koster i tid og penger.", svar: "Eksempel:\n1. Straks: finn ut hvem som drikker vannet, og skaff dem annet vann. Raskt og rimelig, og det fjerner selve risikoen for folk.\n2. Kartlegg: mål i brønner, bekker og fisk, og finn hvor skyen i grunnvannet beveger seg. Tar måneder, og må gjentas.\n3. Stopp kilden: slutt å bruke skum med PFAS, og fjern eller dekk til den mest forurensede massen. Dyrt, men engangs.\n4. Rens: kullfilter på drikkevannet der det trengs. Virker, men filtrene må byttes og leveres som farlig avfall.\n5. Følg med i flere tiår, og si fra til naboene underveis.\nDet som *ikke* står her, er like viktig: å grave opp alt kan virvle opp mer enn det fjerner, og det bør vurderes mot å la massen ligge under tett dekke." },
    { grad: 5, sp: "«Føre var» kan brukes både for å forby et stoff og for å la være å rydde opp i en fjord. Forklar hvordan, og si hva som bør avgjøre i hvert tilfelle.", svar: "For et forbud: Vi vet lite om langtidsvirkningene, skaden kan bli stor og umulig å angre, og alternativet finnes. Da taler føre var for å vente med å ta stoffet i bruk.\nMot opprydding: Å grave i en forurenset bunn kan virvle opp gift som i dag ligger i ro under et lag med rent slam. Da kan føre var tale for å la den ligge, med overvåking.\nDet som bør avgjøre: hvor stor risikoen er ved å gjøre noe, mot risikoen ved å la være, hvor sikre målingene er, og om tiltaket kan gjøres om igjen hvis det går galt. Et tiltak som ikke kan angres, krever mer kunnskap enn et som kan stoppes. Og den som bærer risikoen, bør få si noe, enten det er naboene til fjorden eller de som skal bruke stoffet." }
  ] },

  { navn: "Test deg selv", km: "KM13969", inn: [
    `Kompetansemålet sier «gjøre rede for hvordan noen miljøgifter kan akkumuleres i næringskjeder, og vurdere tiltak for å ta vare på helse og miljø». To deler, og den siste er en vurdering, ikke en oppramsing.`,
    { tab: [["Ser du …", "tenk på …"], ["«hoper seg opp»", "fettløselig, og hvem som spiser hvem"], ["ett dyr blir eldre", "bioakkumulering"], ["flere ledd i en kjede", "biomagnifisering"], ["«hvor mye er igjen?»", "halveringstid, og del på 2 for hver"], ["«bør vi …»", "trappa, og de fire spørsmålene"], ["«det hjelper ikke»", "spør: hva er målt etter tiltaket?"]], t: "De to siste radene er de som skiller en vurdering fra en mening." },
    { feil: "«Nivåene går ned, så problemet er løst.»", rett: "Nivåene av de gamle stoffene går ned, fordi de ble forbudt. Samtidig kommer det nye stoffer som ikke er målt like lenge. Det riktige svaret er: Dette stoffet går ned, og det viser at tiltaket virket. Det sier ingenting om de andre." },
    { feil: "«Alt er jo giftig i store nok mengder, så grenseverdier er meningsløse.»", rett: "Det er nettopp derfor grenseverdier finnes. En grense er et forsøk på å si hvor mye som kan tåles over et helt liv, med en god margin. At grensen er satt lavt, betyr ikke at én dråpe over er farlig, men at summen over tid skal holdes nede." },
    { eks: "«Gjør rede for hvordan kvikksølv hoper seg opp i en næringskjede, og vurder ett tiltak.» Her er to svar.", navn: "Mønstersvar: middels og godt", los: ["**Middels:** «Kvikksølv kommer fra industri og havner i havet. Fisken spiser det, og store fisker får mest. Derfor bør vi slutte å slippe ut kvikksølv.» Alt er riktig. Men ingenting forklarer *hvorfor* store fisker får mest, og tiltaket er ikke vurdert, bare nevnt.", "**Godt:** «Kvikksølv er et grunnstoff og kan ikke brytes ned. Bakterier på bunnen gjør det om til metylkvikksølv, som binder seg til proteiner i dyra. Plankton tar det opp fra vannet. En fisk som spiser plankton, bruker mesteparten av maten til energi, men kvikksølvet blir igjen. Derfor stiger konsentrasjonen for hvert ledd, og den stiger også med alderen hos det enkelte dyret. Det er derfor rådet gjelder stor gjedde og ikke liten abbor.", "Tiltak: Minamatakonvensjonen fra 2017 begrenser utslipp og handel i hele verden. Det virker øverst i trappa, altså ved kilden, og det er nødvendig fordi kvikksølv flyttes med lufta over landegrenser. Svakheten er at mye av utslippet kommer fra gullutvinning i liten skala, der det er vanskelig å kontrollere, og at kvikksølv som alt ligger i havbunnen, ikke blir borte. Jeg ville vurdert tiltaket som nødvendig, men ikke tilstrekkelig, og jeg ville målt kvikksølv i fisk i flere tiår for å se om det virker.»", "**Forskjellen:** Det gode svaret forklarer mekanismen, knytter tiltaket til trappa, og sier både hva som taler for og hva som er svakheten."] },
    `### Loggen: historien om et hull

Nå kan vi ta opp igjen gassen fra starten av kapitlet.

I 1974 regnet to kjemikere, Mario Molina og Frank Sherwood Rowland, på hva som skjer med freon når den slipper ut. Svaret: ingenting, i lang tid. Gassen er så stabil at den ikke reagerer med noe i lufta. Den stiger sakte oppover, og etter noen år er den i stratosfæren. Der oppe er det ultrafiolett stråling som er sterk nok til å rive løs et kloratom. Og ett kloratom kan ødelegge mange tusen ozonmolekyler, fordi det kommer ut igjen etter hver reaksjon og kan ta et nytt.

Regnestykket deres var en hypotese. Industrien mente det var spekulasjon, og at det ikke fantes målinger.

I mai 1985 kom målingene. Tre britiske forskere hadde holdt øye med ozonen over en forskningsstasjon på Antarktis siden 1950-årene. Hver vår manglet det mer. Til slutt var over en tredel av ozonen borte.

Det underlige er at satellittene hadde sett det samme hele tiden. Men programmet som behandlet tallene, var satt opp til å merke så lave verdier som sannsynlige feil, for ingen hadde trodd at de kunne være ekte. Dataene lå lagret. Da noen gikk tilbake til dem med en ny forventning, lå hullet der.`,
    { f: F.bilde("ozonlag", { navn: true }), t: "Ozonlaget ligger i stratosfæren og stopper det meste av den farligste ultrafiolette strålingen." },
    { tab: [["År", "Hva som skjedde"], ["1928", "freon blir funnet opp, og den er trygg å puste inn"], ["1974", "to kjemikere regner ut at den ødelegger ozon"], ["1985", "målinger fra Antarktis viser et hull"], ["1987", "Montrealprotokollen blir vedtatt, i september"], ["1989", "avtalen trer i kraft"], ["i dag", "alle land i verden er med, og laget er i bedring"]], t: "Fra hypotese til bindende avtale tok det tretten år. Fra målingen tok det to." },
    `Hvordan går det nå? Ozonlaget er i bedring, og hullet over Antarktis ventes å være tilbake på 1980-nivå i 2060-årene. Men det går ikke rett fram. Hullet i 2026 ble uvanlig stort i areal, det tredje største i måleserien til Copernicus, som går tilbake til 1979. Andre måleserier rangerer det lavere, fordi de måler arealet på litt ulike måter. Årsaken var at vinden rundt Sydpolen var sterk og kald den vinteren. Det lukket seg 5. desember. Ett år sier lite. Trenden sier mye.

### Det siste leddet

Nå har du alt du trenger.

$L$ er hvor lenge en sivilisasjon holder på med å sende. Dette kapitlet er det eneste stedet i boka der vi har noe å gå på, for vi har sett oss selv gjøre begge deler.

Vi har laget et stoff som kunne ha ødelagt beskyttelsen mot stråling for alt liv på land, oppdaget det, og fjernet det. Det tok tretten år. Og vi har forbudt PCB, og sitter mer enn førti år senere med 15 prosent igjen i isbjørnen, fordi det som er sluppet ut, ikke kan hentes inn.

Begge deler er målt. Men hvor lenge *vi* kommer til å holde på, og hvor lenge noen andre ville ha gjort det, er **gjettet**. Det finnes ingen målinger av en sivilisasjons levetid. Vi har aldri sett en slutte, og vi har bare sett én begynne.`,
    { f: likning(9), t: "Alle leddene er på plass. Tre av dem er målt, ett er anslått, og tre er gjettet. Det siste er det eneste vi selv kan gjøre noe med." },
    { gjor: "Sett inn dine egne tall i alle sju leddene og regn ut $N$.\n\nFor $L$: Radioen er 131 år gammel. Velg et tall du kan forsvare, og skriv én setning om hvorfor.\n\nSammenlign med det du fikk i kapittel 7. Hvor mye endret svaret seg bare av det siste tallet? Ta vare på regnestykket. Du får bruk for det i neste kapittel.", navn: "Din egen likning" }
  ], oppg: [
    { grad: 2, sp: "Forklar kort: miljøgift, eksponering, halveringstid, biomagnifisering.", svar: "Miljøgift: et stoff som er giftig i små mengder, brytes sakte ned og hoper seg opp i organismer.\nEksponering: hvor mye du faktisk kommer i kontakt med eller får i deg.\nHalveringstid: tida det tar før halvparten er borte.\nBiomagnifisering: at konsentrasjonen øker for hvert ledd i næringskjeden." },
    { grad: 3, sp: "Hvorfor virket Montrealprotokollen så raskt, mens PCB fortsatt finnes i isbjørn mer enn førti år etter forbudet?", svar: "Freon ble brukt i produkter som ble skiftet ut i løpet av noen år, og det fantes erstatninger. Når utslippet stanser, slutter det å komme nytt, og mengden i lufta faller av seg selv.\nPCB er fettløselig og hoper seg opp. Det som alt lå i bygg, i havbunnen og i dyrene, ble ikke borte av et forbud, og det sirkulerer videre i næringskjeden. Forskjellen er ikke hvor strengt forbudet var, men hvor stoffet befinner seg." },
    { grad: 4, sp: "Satellittene hadde dataene om ozonhullet før noen oppdaget det, men programmet merket de laveste verdiene som sannsynlige feil. Hva kan vi lære av det, og hvordan ville du laget et måleprogram som unngår den fellen?", svar: "At en forventning kan skjule en oppdagelse. Grensen var satt av hva noen trodde var mulig, og det er en modell, ikke en måling.\nEt bedre opplegg: Ta vare på rådataene, også dem som merkes som mistenkelige, og la dem kunne hentes fram. Skill mellom «sannsynlig feil» og «slettet». Sjekk de merkede verdiene med jevne mellomrom, særlig hvis de kommer samme sted og samme tid på året. Og mål med to uavhengige metoder, som her, der bakkemålinger fanget det satellitten overså." },
    { grad: 5, sp: "Noen sier at ozonsaken viser at store miljøproblemer kan løses, og at vi derfor ikke trenger å bekymre oss for de andre. Hvor langt rekker sammenligningen? Nevn minst to måter klimasaken er ulik på.", svar: "Så langt rekker den: Et globalt problem ble oppdaget av grunnforskning, bekreftet med målinger og løst med en bindende avtale som alle land sluttet seg til. Det viser at det er mulig.\nForskjeller: Freon ble laget av noen få bedrifter og brukt i noen få produkter, og det fantes erstatninger som virket nesten like godt. Fossilt brensel er hele grunnlaget for transport, industri og oppvarming i alle land. Mengdene er helt andre. Skaden fra freon var dessuten lett å forklare og å se for seg, og den rammet alle likt. Og freon forsvinner av seg selv i løpet av tiår, mens CO₂ blir i systemet i hundrevis av år.\nKonklusjonen bør derfor være: Ozonsaken viser at det går an, ikke at det blir lett. Den viser også hva som skal til: målinger over lang tid, en forklaring folk kan forstå, og et alternativ som faktisk finnes." }
  ] }
  ],
  sam: ["En **miljøgift** er giftig i små mengder, brytes sakte ned og hoper seg opp. Alle tre må være oppfylt.", "Miljøgifter er som regel **fettløselige**. Derfor lagres de i fettvev i stedet for å gå ut med urinen.", "**Bioakkumulering** skjer i ett individ over tid. **Biomagnifisering** skjer mellom ledd i næringskjeden.", "**Halveringstid** er tida til halvparten er borte. Etter $n$ halveringstider er $1:2^n$ igjen.", "**Risiko** er giftighet ganger **eksponering**. Derfor er kostholdsråd knyttet til art, størrelse og sted.", "Tiltakstrappa: unngå, bytt, stopp utslippet, rens, rydd opp. Øverst er billigst og best.", "**Stockholmkonvensjonen** (2004) gjelder stoffer som hoper seg opp, **Minamatakonvensjonen** (2017) kvikksølv.", "Ozonsaken: hypotese i 1974, måling i 1985, avtale i 1987. Laget er i bedring.", "PCB ble forbudt i 1980 og finnes fortsatt i isbjørn. Det som er sluppet ut, kan ikke hentes inn."],
  samf: likning(9, { stille: true }) }
]];
}
