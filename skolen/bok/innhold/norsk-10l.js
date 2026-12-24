/* Norsk 10, kapittel 12: To dager og fire minutter (l10-eksamen, s10-eksamen, muntlig eksamen og den ferdige talen). Tor Jonsson: «Klagar du –», Mogning i mørkret 1943 (Nynorsksenteret). Tallene om anger: Gilovich og Medvec 1994, Richardson og Gilovich 2023. Eksamensformen: udir.no, slik den var våren 2025. De andre tekstene er skrevet for boka. */
{
const { nn, r10, c10, p10, t10, ark10, boks10, manus10, foto10, plan10, bord10, IGJEN10, SV10, ROD10, NES10, BOTN10, BRUN10, BRUNM10, GRO10, GRA10, GULV10, KANT10, ordtall10 } = BOKER["norsk-10"].v;
const merker = (t, f = ROD10) => T(t).replace(/\[(\d+)\]/g, `<b style="display:inline-block;text-indent:0;text-align:center;min-width:1.35em;padding:0 .2em;border-radius:.8em;background:${f};color:#fff;font-size:.76em;line-height:1.45em">$1</b>`);
const salen = () => { const hode = (x, y, i) => c10(x, y - 15, 9, ["#5a3b22", "#c49a4b", "#2b2b2b", "#8c8c88", "#7a4b2a", "#b9b4aa"][i % 6]) + r10(x - 13, y - 5, 26, 24, ["#3f7cac", "#8aa39b", "#c4697a", "#5f6f94", "#a6865a", "#6d8f5e", "#7b6a86"][i % 7], 9); let s = ""; [[196, 0], [222, 1], [248, 2]].forEach(([y, r]) => { for (let i = 0; i < 18; i++) if (i !== 8 && i !== 9) s += hode(26 + i * 34.6 + (r % 2 ? 9 : 0) - (r % 2 && i === 17 ? 9 : 0), y, i * 5 + r * 3); }); return ark10(640, 292, t10(2, 22, "Torsdag 17. juni", { s: 21, a: "start", v: 700 }) + r10(0, 36, 640, 230, "#e9e2d1", 4) + p10("M0 36H44Q58 90 40 146H0ZM640 36H596Q582 90 600 146H640Z", "#8c3330") + r10(0, 146, 640, 20, "#b98f5e") + p10("M0 146H640", "none", "#7e5e39", 3) + r10(236, 96, 168, 13, BRUN10, 2, `stroke="${BRUNM10}" stroke-width="2"`) + p10("M252 109V146M388 109V146", "none", BRUNM10, 8) + s + r10(0, 266, 640, 26, "#fff"), "Gymsalen fra bakerste rad: en scene med et brunt bord, og tre rader med folk sett bakfra.", 600); };
const kort = () => { const R = [["siste dagene", 58, 42], ["hele livet", 51, 49]]; return ark10(620, 214, t10(196, 24, "noe jeg gjorde", { s: 18, a: "start", v: 700, f: NES10 }) + t10(610, 24, "noe jeg lot være", { s: 18, a: "end", v: 700, f: BOTN10 }) + R.map(([n, a, b], i) => { const y = 42 + i * 74, w = 414; return t10(180, y + 35, n, { s: 19, a: "end", v: 600 }) + r10(196, y, w * a / 100 - 1.5, 54, NES10, 3) + r10(196 + w * a / 100 + 1.5, y, w * b / 100 - 1.5, 54, BOTN10, 3) + t10(196 + w * a / 200, y + 34, a + " %", { s: 20, v: 700, f: "#fff" }) + t10(196 + w * a / 100 + w * b / 200, y + 34, b + " %", { s: 20, v: 700, f: "#fff" }); }).join("") + t10(196, 206, "2600 svar", { s: 17, a: "start", v: 500 }), "Delte søyler. De siste dagene: 58 prosent noe jeg gjorde, 42 prosent noe jeg lot være. Hele livet: 51 og 49 prosent.", 560); };
const tidslinje = (deler, sum, enhet, alt) => { let x = 4; const W = 632; return ark10(640, 128, deler.map(([n, v, f, u]) => { const w = W * v / sum, s = r10(x, 8, w - 4, 56, f, 5) + t10(x + w / 2 - 2, 43, `${v}${enhet}`, { s: 18, v: 700, f: "#fff" }) + n.split("|").map((l, j) => t10(x + w / 2 - 2, 88 + j * 21, l, { s: 17, v: 600 })).join(""); x += w; return s; }).join(""), alt, 620); };
const hylle = () => { const D = [["Fagmelding", "48 timer før", "Du får vite faget.", GRA10], ["Forberedelse", "24 timer", "Tema eller oppgave.", BOTN10], ["Samtale", "inntil 30 min", "Lærer og sensor.", ROD10]]; return ark10(640, 150, D.map(([a, b, c, f], i) => p10(`M${4 + i * 212} 8H${190 + i * 212}L${208 + i * 212} 47L${190 + i * 212} 86H${4 + i * 212}${i ? `L${22 + i * 212} 47` : ""}Z`, f) + t10(104 + i * 212, 41, a, { s: 20, v: 700, f: "#fff" }) + t10(104 + i * 212, 67, b, { s: 18, v: 500, f: "#fff" }) + t10(104 + i * 212, 118, c, { s: 18, v: 500 })).join(""), "Tre steg: fagmelding 48 timer før, 24 timer forberedelse, samtale på inntil 30 minutter.", 600); };
const FINAL = [["HALVARD", "Jeg heter Halvard, og jeg stammer. Det betyr at talen varer litt lenger enn dere har tenkt. Dere har ingen steder å gå. [11]"],
["IBEN", nn("Eg heiter Iben, og eg skriv bokmål. I dag les eg nynorsk. Vi har bytt, for då må vi tenkje før vi seier noko. [9]")],
["HALVARD", "I august kjente vi ikke hverandre, og det var ikke noens feil. [1]"],
["IBEN", nn("Kommunen slo saman to skular og gløymde borda. [4] Vi frå Nes hadde kvite. Dei frå Botn hadde brune. Vi åt der vi sat, og vi sat der vi høyrde til. [5] Fire meter linoleum kan vere breiare enn ein fjord. [3]")],
["HALVARD", "Så, en fredag i september, sto det et brunt bord blant de hvite."],
["IBEN", nn("Ingen visste kven som hadde sett det der. Nokre sa at det var eit opprør. Andre sa at det var ein strategi. Avisa ringde. Rektor skreiv brev. Ein i 9B tok på seg skulda og fekk 214 likarklikk. [7]")],
["HALVARD", "Så kom Hodan. Hun satte seg. [2]"], ["IBEN", nn("Det var ikkje modig. Ho hadde mat.")],
["HALVARD", "Etter henne kom vi andre, én og én. Vi lot som om det var fullt alle andre steder."],
["IBEN", nn("Heile vinteren leita vi etter den som hadde ei meining med det bordet. Vi spurde alle femtiåtte. I mai spurde vi endeleg den einaste vi ikkje hadde spurt. Han heiter Jostein, og han vaskar golvet. Vi hadde til og med intervjua han. Vi spurde om lyden.")],
["HALVARD", "Jostein sa: «Det bordet? Det ble stående feil.»"], ["IBEN", nn("Ingen meinte noko med det.")],
["HALVARD", "Det var bare et bord. Det var vi som satte oss. [6]"],
["IBEN", nn("Vi har skrive elleve talar. I den første var livet ei reise. Vi strauk alle saman. I Håvamål står det at ein skal seie det som trengst, eller teie, og vi treng ikkje seie at vi alltid kjem til å hugse kvarandre. Det gjer vi ikkje. [10]")],
["HALVARD", "Men dette vet vi: Det var lengre å gå dit enn det var å sitte der."],
["IBEN", nn("Til hausten går alle her inn i eit rom der ingen veit kvar dei skal sitje. Der står det eit bord feil. Det gjer det alltid.")],
["HALVARD", "Dere behøver ikke flytte det. Sett deg."], ["IBEN", nn("Ta med mat. [11]")]];
const talen = () => boks10(`<div style="font-style:italic;margin-bottom:.6em">(Et brunt bord på scenen.) ${merker("[8]")}</div>` + FINAL.map(([h, t]) => `<p style="margin:0 0 .4em;padding-left:1.4em;text-indent:-1.4em"><b style="font-size:.82em;letter-spacing:.05em">${h}</b>&nbsp; ${merker(t)}</p>`).join(""), { b: 610, bg: "#fffefa" });
const svarark = (tittel, avsn) => boks10(`<b style="display:block;border-bottom:1px solid ${KANT10};padding-bottom:5px;margin-bottom:.6em">${escT(tittel)}</b>${avsn.map(a => `<p style="margin:0 0 .55em">${merker(a)}</p>`).join("")}`, { b: 600, bg: "#fffefa" });
const MIDDELS = ["Det er mange grunner til at det er vanskelig å gjøre det første trekket. Mange er redde for hva andre skal tenke. I dagens samfunn er det også mye press på ungdom. [1]", "I tekst 4 er det en person som ikke hjelper en mann som mister appelsiner. Han går inn i stedet. Etterpå angrer han og klarer ikke å spise appelsiner. Teksten viser at det er viktig å hjelpe andre. [2]", "I tekst 2 står det at folk angrer på ting. 58 prosent angrer mest på noe de har gjort de siste dagene. [3] Det viser at man bør tenke seg om.", "Jeg mener at alle bør bli flinkere til å ta det første steget. Hvis alle hadde gjort det, ville verden vært et bedre sted. [4]"];
const GODT = ["Sju appelsiner ruller ned en trapp, og den første stopper mot skoen til fortelleren. Avstanden mellom dem er null. Likevel er det lenger ned til den appelsinen enn det er opp til tredje etasje. [1]", "Fortelleren gjør noe jeg kjenner igjen, nemlig å finne en grunn. Mannen vil kanskje ikke ha hjelp. Det er «en fin tanke», står det, og derfor er den farlig. [2] Vi lar sjelden være fordi vi er slemme. Oftere er vi høflige.", "Det koster ingenting der og da, men regningen kommer seinere. Da gjestene på museet tenkte på de siste dagene, angret de fleste på noe de hadde gjort. Da de tenkte på hele livet, var forskjellen nesten borte (tekst 2 og 3). Det pinlige krymper altså med tida. Det gjør ikke det vi lot være, og kanskje er det dette Tor Jonsson mener med å gå fra «usådd åker». [3]", "Jeg tror ikke løsningen er å bli modigere. Den er å gjøre avstanden kortere. Den som står med skoen mot en appelsin, trenger bare å bøye seg før tanken er ferdig tenkt. [4]"];
const KORT = nn(`På eit museum i Chicago heng det to knaggar på ein vegg. Dei som kjem inn, får eit kort. Er kortet blått, skal dei tenkje på dei siste dagane. Er det raudt, skal dei tenkje på heile livet. Så får alle det same spørsmålet: Kva angrar du mest på, noko du gjorde, eller noko du lét vere?

Forskarane talde 2600 kort. Dei fleste med blått kort angra mest på noko dei hadde gjort. Det er lett å forstå. Du hugsar kva du sa til bror din i går. Men blant dei med raudt kort var det omtrent like mange på kvar knagg (tekst 3).

I ei eldre og mykje mindre undersøking var skilnaden større. I 1994 vart 60 vaksne spurde om kva dei angra mest på i livet. 45 av dei svara at det var noko dei ikkje hadde gjort.

Kvifor veks det vi lét vere? Det vi gjorde, kan vi forklare, og vi kan seie orsak. Det vi ikkje gjorde, tek aldri slutt. Vi kan alltid tenkje oss korleis det kunne ha gått.

Tala fortel ikkje at vi skal gjere alt vi får lyst til. Kanskje fortel dei at det første steget er dyrast den dagen vi skal ta det.

**Kjelder:** Gilovich, T. og Medvec, V. H. (1994), *Journal of Personality and Social Psychology*. Richardson, J. og Gilovich, T. (2023), *Royal Society Open Science*.`);
const APPELSIN = `Posen revnet mellom andre og tredje etasje. Det var sju appelsiner, og de tok trappa hver for seg, ett trinn om gangen, som om de hadde god tid.

Mannen i tredje sto igjen med hanken i den ene hånda og stokken i den andre. Jeg sto under, med nøkkelen i døra. Den første stoppet mot skoen min.

Jeg kunne ha bøyd meg. Det hadde tatt ett minutt. Jeg husker at jeg tenkte at han kanskje ikke ville ha hjelp, og at det var en fin tanke. Så låste jeg opp.

Innenfra hørte jeg stokken gå ned og opp, ned og opp. Han gikk sju ganger.

Det er to år siden. Han hilser på meg som om ingenting har hendt, og det er jo det. Ingenting hendte. I vinter sto det en skål med appelsiner på bordet hos tante, og jeg spurte om vi kunne ta den bort.`;
const HODAN = nn(`HODAN|«Subax wanaagsan.» Det betyr god morgon, og det er det første eg høyrer kvar dag. Eg svarer på somali. Men når eg er sint, er eg sint på nynorsk.
SENSOR|`) + "Hvorfor tror du det er slik?" + nn(`
HODAN|Fordi eg har lært å krangle på skulen. (Pause.) Eg trur vi får orda der vi treng dei. Vi spurde heile trinnet kva dei snakkar heime. 58 elevar gav 67 svar, så nokre har meir enn eitt språk.
SENSOR|`) + "Hva sier de tallene om språk i Norge?" + nn(`
HODAN|Ikkje så mykje. Det er éin skule. Men dei viser at «morsmål» ikkje alltid er eitt språk.
ÅSNE|Kan du setje det inn i ein historisk samanheng?
HODAN|Ja. I 1898 kom det ein instruks om at samisk og kvensk skulle brukast så lite som råd i skulen. Då såg dei på det eine språket som eit hinder for det andre. Eg synest vi framleis gjer det, når vi seier «snakk norsk» i friminuttet.
SENSOR|`) + "Hva sier språkloven om det?" + nn(`
HODAN|Han seier at det offentlege skal verne om samisk og fleire andre språk. Om friminutt veit eg ikkje. Det måtte eg ha slått opp. Men eg trur ikkje ei lov hjelper så mykje der. Der hjelper det at nokon spør kva ordet betyr.`);
const manusrader = s => s.split("\n").filter(Boolean).map(l => l.split("|"));
const spm12 = [["1", "Hva gjør grepet, og hvorfor akkurat her?"], ["2", "Hva står det ikke?"], ["3", "Hvilken tid er diktet skrevet i?"], ["4", "Svarer jeg på det den andre faktisk sa?"], ["5", "Passer formene jeg har valgt, sammen?"], ["6", "Hva er likt, og hva er det som skiller?"], ["7", "Hvem sier det, og hvordan vet hen det?"], ["8", "Hva gjør bildet som ordene ikke gjør?"], ["9", "Hvem er det som må bytte språk?"], ["10", "Leter jeg etter én ting om gangen?"], ["11", "Hva kan jeg stryke?"], ["12", "Hva er bestillingen?"]];
const sporsmaal = () => boks10(`<b style="display:block;margin-bottom:.5em">Tolv spørsmål å ta med seg</b>${spm12.map(([n, s]) => `<p style="margin:0 0 .34em;padding-left:1.9em;text-indent:-1.9em;line-height:1.35"><span style="display:inline-block;width:1.9em;text-indent:0;color:${ROD10};font-weight:700">${n}</span>${s}</p>`).join("")}`, { b: 520, bg: "#fffefa" });
const DAG8 = `Kantina hadde elleve bord, og jeg visste ingenting om noen av dem. Det var hvite og brune om hverandre. Noen hadde sikkert tenkt på hvorfor.

Ved døra sto de store. De lo av noe, og jeg så ned på skoene mine, men det var ikke dem.

Et av bordene sto litt på skrå, som om det hadde vært på vei et sted og ombestemt seg. Det var seks krakker rundt det og ingen på dem.

På veggen hang det en plakat om hvorfor folk alltid sitter på samme plass. Jeg leste hele. Den tok to minutter, akkurat så lenge at det så ut som jeg hadde noe å gjøre.

Så satte jeg meg. Krakken var kald. Det gikk omtrent like lang tid som det tar å åpne en matboks.

«Er det ledig her?» sa noen.`;

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "To dager og fire minutter", f: salen(), laer: ["å bruke flere tekster sammen i ett svar", "å disponere tida og svare på akkurat det oppgaven spør om", "å skille et greit svar fra et godt", "å bruke faget i en samtale", "å holde en tale som er din egen"],
  inn: [`Onsdag 19. mai klokka ni satt hele tiendetrinnet i gymsalen, ved hver sin pult. På pultene lå det navnelapper. Det var den eneste dagen det året da noen hadde bestemt hvor de skulle sitte.

De var trukket ut til skriftlig eksamen i norsk. Hovedmål på onsdag, sidemål på torsdag. Etterpå var det fire uker til 17. juni, og talen manglet fortsatt én opplysning.

Den fikk de torsdag kveld, da Iben hadde glemt jakka si i kantina.`],
  del: [
    { navn: "Fire tekster og en knagg", ferd: ["l10-eksamen"], km: "KM14201 KM14193 KM14200", inn: [
      `Blir du trukket ut i norsk, skriver du i to dager: hovedmål den ene og sidemål den andre, fem timer hver dag. Siden våren 2025 har hver dag hatt tre oppgaver. Formen kan bli endret, så se på udir.no og hør med læreren din hva som gjelder for deg.`,
      { tab: [["Del", "Hva du gjør"], ["**Oppgave 1** (a, b, c)", "korte svar knyttet til et teksthefte: finne hovedinnholdet, forklare, underbygge, sammenligne"], ["**Oppgave 2**", "velge én av to: en skjønnlitterær tekst eller en sakpreget tekst, for eksempel en artikkel eller en reflekterende tekst"], ["**Oppgave 3**", "skrive en lengre tekst ut fra heftet: tolke, sammenligne, forklare og reflektere med fagord"]] },
      `Et **teksthefte** er en samling tekster om det samme emnet: dikt, sakprosa, figurer og fortellinger. Her er et lite hefte om *det vi lar være å gjøre*. Les oppgavene først:

> **1a** Hva er hovedinnholdet i tekst 2? Svar med to–tre setninger.

> **1b** Forklar hva «usådd åker» og «ufødd vår» kan bety i tekst 1.

> **1c** «Folk angrer mest på det de ikke har gjort.» Bruk tekst 2 og 3 til å vurdere om påstanden er riktig.`,
      { les: "Tekst 1. Klagar du –", av: "Tor Jonsson, Mogning i mørkret, 1943", dikt: true, tekst: nn(`Klagar du livet for gråe dagar,
umetta magar,
sorger og sår?
Verst er å gå frå usådd åker
og ufødd vår.`) },
      { les: "Tekst 2. Raude og blå kort", av: "Fagartikkel", tekst: KORT },
      { f: kort(), t: "Tekst 3. Hva angrer du mest på? Gjester på et museum i Chicago. (Richardson og Gilovich 2023)" },
      { les: "Tekst 4. Sju appelsiner", av: "Novelle", tekst: APPELSIN },
      `### Slik leser du et hefte

**1. Oppgavene først.** Da vet du hva du leter etter. Sett strek under *verbet*: *svar, forklar, vurder*.

**2. Skum alt.** Titler, forfattere, årstall, figurer. Ett minutt per tekst holder.

**3. Les nøye det du trenger.** Skriv ett stikkord i margen ved hver tekst: *aldri begynt – museum – 58/42 – trappa*.

**4. Se etter forbindelser.** Hva sier tekst 1 som tekst 2 kan forklare? Hva viser tekst 4 som tallene ikke kan vise? Det er her du viser at du har lest *heftet* og ikke bare tekstene.

På oppgave 1 er korte svar gode svar. Tre setninger som treffer, er bedre enn en halv side der svaret ligger gjemt et sted i midten.`,
      { eks: "Svar på 1a, 1b og 1c.", f: null, los: ["**1a:** «Teksten handler om hva folk angrer på. Når gjestene på et museum tenker på de siste dagene, angrer flest på noe de har gjort. Når de tenker på hele livet, er det omtrent like mange som angrer på noe de lot være.»", "**1b:** «En usådd åker er jord der noe kunne ha vokst, men der ingen sådde. En ufødd vår er en vår som aldri kom. Begge bildene handler om det som kunne ha blitt til noe. ‘Å gå frå’ kan bety å dø, og da sier diktet at det verste er å dø uten å ha prøvd. Det er verre enn sult og sorg.»", "**1c, se etter fella:** Tekst 2 har to undersøkelser, og de viser ikke det samme.", "**1c:** «Påstanden stemmer bare delvis. I undersøkelsen fra 1994 svarte 45 av 60 at de angret mest på noe de ikke hadde gjort. I den nye og mye større var det 49 prosent når folk tenkte på hele livet, og bare 42 prosent når de tenkte på de siste dagene. Det kommer altså an på hvor langt tilbake man ser, og på hvilken undersøkelse man stoler mest på.»"] },
      { feil: "I tekst 1 står det om åkre. I tekst 2 står det om et museum. I tekst 4 står det om appelsiner.", rett: "Diktet sier at det usådde er verst. Tallene i tekst 3 viser at det i hvert fall tar tid før vi merker det, og fortelleren i tekst 4 er fortsatt ikke ferdig etter to år.\n\nStill ett spørsmål til alle tekstene, og la dem svare hver for seg." },
      { regel: "- **Oppgavene først**, så skumming, så nærlesing.\n- Finn **verbet** i oppgaven. Det er bestillingen.\n- Skriv hvor du har det fra: *tekst 2, figuren, linje 4*.\n- **Kople:** *begge, derimot, mens, slik også*.\n- Oppgave 1: kort og presist.", navn: "Husk" },
      { tenk: "I undersøkelsen fra 1994 var det 60 som svarte, og i den fra 2023 var det 2600. Betyr det at den nye er riktig og den gamle gal?", svar: "Nei. Flere svar gir sikrere tall, men de to spurte ulike folk på ulike måter: ett utvalg fra telefonkatalogen i en by, og gjester som tilfeldigvis var på et museum. Hovedfunnet går igjen i begge: Det vi lot være, betyr mer når vi ser langt tilbake. Hvor stor forskjellen er, er mindre sikkert." }
    ], oppg: [
      { grad: 1, sp: "Hvilken tekst i heftet passer best som støtte til hver av disse setningene?\na) «Det kan ta lang tid før man angrer på noe man lot være.»\nb) «Folk finner fine grunner til ikke å hjelpe.»\nc) «Det verste er aldri å ha begynt.»", svar: "a) Tekst 2 og 3 (tekst 4 passer også). b) Tekst 4. c) Tekst 1." },
      { grad: 2, sp: "Forklar hva setningen «Ingenting hendte» betyr i tekst 4. Svar med tre–fire setninger.", svar: "For eksempel: «Bokstavelig er det sant: Det var ingen krangel og ingen ulykke. Men det er nettopp at ingenting hendte, som plager fortelleren. Hen kunne ha hjulpet og lot være. Setningen er ironisk, for resten av teksten viser at noe *har* hendt med fortelleren.»" },
      { grad: 3, sp: "Hvordan viser tekst 1 og tekst 4 det samme temaet med ulike virkemidler? Skriv 120–150 ord.", svar: "Begge handler om det som ikke ble gjort. Diktet er kort og gjelder alle. Det bruker metaforer fra jordbruket (*usådd åker, ufødd vår*), rim og en påstand: «Verst er». Novellen handler om én trapp og ett minutt. Der er appelsinene symbolet, og fortelleren sier aldri at hen angrer. Vi må forstå det av skålen hos tante." },
      { grad: 4, sp: "Tekst 2 er skrevet på nynorsk. Skriv en ny tekst til heftet på 150–200 ord på nynorsk, i en annen sjanger (for eksempel dikt, leserbrev eller dagboknotat). Den skal belyse emnet på en måte de andre ikke gjør.", svar: "Et godt svar tilfører noe: kanskje en som *gjorde* noe og ikke angrer, eller en som er glad for at hen lot være. Bruk de tre rundene fra kapittel 10 når du retter: verb, substantiv, småord." },
      { grad: 5, sp: "Lag et eget teksthefte om et emne du velger, med fire tekster fra denne boka eller andre steder. Minst én skal være fra før 1950, og minst én skal være en figur. Skriv tre oppgaver til (1a, 1b, 1c) og en fasit. Bytt med en annen.", svar: "Gode emner er smale nok til at tekstene kan snakke sammen: *å høre til, å bli trodd, å bytte språk, å vente*. Oppgavene bør ha hvert sitt verb. Kan alle tre besvares med én tekst, er det ikke et hefte." }
    ], antall: 1 },
    { navn: "Samme oppgave, to svar", ferd: ["s10-eksamen"], km: "KM14188 KM14194 KM14191 KM14189", inn: [
      `Her er en oppgave av den typen som ber deg om å bruke heftet og tenke selv:

> *Skriv en reflekterende tekst om hvorfor det kan være vanskelig å gjøre det første trekket. Bruk minst to av tekstene i heftet.*

To elever svarte. Begge er forkortet, og begge er til å stole på når det gjelder rettskriving. Les det første:`,
      { f: svarark("Svar A", MIDDELS), t: "Tallene viser til merknadene under." },
      `Dette er et **greit** svar. Det holder seg til oppgaven, bruker to tekster, sier hvor opplysningene er hentet fra, og har en mening. Mye er på plass. Likevel blir det litt flatt, og det er mulig å si hvorfor:

**1** *Mange grunner, i dagens samfunn, mye press*: Åpningen kunne stått i en tekst om nesten hva som helst.

**2** Først gjenfortelles novellen, og så kommer en moral. Men sier teksten at det er viktig å hjelpe? Den sier noe mer interessant: at den som lot være, trodde hen var hensynsfull.

**3** Tallet er riktig, men det handler om å angre på noe man *gjorde*. Oppgaven spør om å la være.

**4** Slutten er sann på en måte som ingen kan være uenig i.

Her er det andre:`,
      { f: svarark("Svar B", GODT) },
      `### Hva er det som skiller?

Svar B er **godt**. Det er ikke fordi ordene er finere. Se på hva hvert avsnitt gjør:`,
      { tab: [["", "Svar A", "Svar B"], ["**1** Åpning", "slår fast at emnet finnes", "et bilde fra tekst 4, brukt til å si noe nytt"], ["**2** Teksten", "gjenfortalt", "sitert, og så tolket: *derfor er den farlig*"], ["**3** Koplingen", "én tekst om gangen", "tall og dikt forklarer hverandre"], ["**4** Slutt", "alle bør bli flinkere", "en tanke som bare denne teksten kunne ha kommet fram til"]] },
      `Det er altså ikke lengden, og det er ikke antallet fagord. Svar B har **én tanke** (avstanden) som går gjennom hele teksten og har forandret seg på veien.

En oppskrift på en bestemt karakter finnes ikke. Sensorene leser hele besvarelsen og ser på innhold, oppbygning, språk og rettskriving samlet. Udir legger ut kjennetegnene de bruker. Les dem gjerne, men les dem før du skriver og ikke mens.

### Fem timer`,
      { f: tidslinje([["les, velg|og planlegg", 50, NES10], ["skriv", 200, GRO10], ["les over", 50, ROD10]], 300, " min", "En linje på 300 minutter: 50 minutter til å lese, velge og planlegge, 200 til å skrive, 50 til å lese over."), t: "Ett forslag til hvordan fem timer kan deles. Mat og pauser må få plass et sted." },
      `**Velg oppgave** etter hva du har noe å si om, og ikke etter hva som ser lettest ut. **Finn verbet:** *gjør rede for* (forklar saklig), *drøft* (se flere sider), *tolk* (forklar hva det kan bety), *reflekter* (tenk deg fram, og vis veien). **Les oppgaven på nytt** når du er halvveis. Mange gode tekster svarer på noe annet enn det de ble spurt om.

Sett en strek i disposisjonen når et avsnitt er ferdig. Blir tida knapp, er det bedre å gjøre teksten kortere enn å la den stoppe midt i.

**Skjønnlitterær oppgave?** Ikke bruk hele livet til en person. Velg ti minutter av det. Ofte skal du også bruke bestemte virkemidler, som *frampek* eller *symbol*. Da bør de gjøre en jobb i teksten, slik kapittel 1 viste.

**På sidemålsdagen** gjelder det samme, og to ting til. Skriv enkle setninger du er trygg på, og ikke oversett deg fast i en vanskelig. Sett av tid til tre runder på slutten: verb, substantiv, småord.

**Hjelpemidler:** Fra våren 2027 skriver du i en **sikker nettleser**. Der kommer du bare inn på nettsidene som er lenket i oppgaven, og det er vanligvis ordbøker og et leksikon. Resten av maskinen er stengt. Stavekontroll finnes, og alt på papir er lov: ordbøker, bøker og dine egne notater. Derfor bør normlista og feillista di ligge på et ark. Det er ikke lov å la kunstig intelligens lage innhold, å bruke oversettelsesprogram eller å ha kontakt med andre. Bruker du kilder, skal de oppgis. Spør læreren hva som gjelder på skolen din, for reglene kan bli endret.`,
      { eks: "Lag en disposisjon til Svar B, slik den kan ha sett ut etter ti minutter.", f: null, los: ["**Tanken:** *Avstanden er kort, men kjennes lang.*", "**Avsnitt 1:** Appelsinen mot skoen. Avstand null.", "**Avsnitt 2:** Hvorfor? «en fin tanke». Høflig, ikke slem.", "**Avsnitt 3:** Hva koster det? Blå og røde kort. Usådd åker.", "**Avsnitt 4:** Ikke modigere. Kortere vei. Tilbake til skoen.", "**Se etter:** Begynner og slutter teksten samme sted, og er noe annerledes når vi kommer tilbake? Ja."] },
      { feil: "Jeg har valgt oppgave 3, og jeg skal nå skrive om tekst 2 og tekst 4.", rett: "Sju appelsiner ruller ned en trapp, og den første stopper mot skoen til fortelleren.\n\nSensoren vet hvilken oppgave det er. Bruk den første setningen på noe annet." },
      { regel: "- **Hva er verbet?** Svar på det.\n- **Én tanke** gjennom hele teksten.\n- Siter kort, og si hva sitatet betyr.\n- La tekstene **forklare hverandre**.\n- Avslutt med noe du ikke visste da du begynte.\n- Sett av tid til å lese over.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Hvilket verb står det i oppgaven: *drøft, tolk* eller *gjør rede for*?\na) Du skal forklare saklig hvordan noe er.\nb) Du skal se saken fra flere sider og veie dem mot hverandre.\nc) Du skal forklare hva noe kan bety.", svar: "a) gjør rede for b) drøft c) tolk" },
      { grad: 2, sp: "Skriv en ny åpning til Svar A. Høyst tre setninger. Bruk noe konkret fra heftet.", svar: "For eksempel: «På museet i Chicago henger det to knagger. Jeg vet hvilken jeg ville valgt, og det er ikke den jeg skulle ønske.» Eller: «Det tar ett minutt å plukke opp sju appelsiner. Fortelleren i tekst 4 har brukt to år på å la være.»" },
      { grad: 3, sp: "Bearbeid avsnitt 3 i Svar A slik at tallet blir brukt riktig, og slik at det blir koplet til tekst 1 eller 4.", svar: "For eksempel: «I tekst 2 angrer 58 prosent mest på noe de har gjort de siste dagene. Når de tenker på hele livet, er det nesten like mange som angrer på det de lot være. Derfor er det kanskje ikke så rart at fortelleren i tekst 4 går rett forbi. Hen vet ikke ennå hva det kommer til å koste.»" },
      { grad: 4, sp: "Skriv ditt eget svar på oppgaven, 300–400 ord. Bruk ti minutter på disposisjonen og ti minutter på å lese over. Sett så numre på de fire stedene der *du* gjør det tabellen viser (åpning, tekst, kopling, slutt).", svar: "Et godt svar har én tanke som utvikler seg, minst to tekster som er brukt til noe, korte sitater med henvisning og en slutt som ikke bare gjentar. Finner du ikke alle fire stedene, vet du hva du skal arbeide med." },
      { grad: 5, sp: "Skjønnlitterær oppgave på **sidemålet** ditt: Skriv en kort novelle, 350–450 ord, om noen som lar være. Bruk frampek og et symbol. Fortelleren skal ikke si at hen angrer. Skriv 80 ord om virkemidlene etterpå.", svar: "Et godt svar holder seg til kort tid og ett sted. Symbolet er en ting som finnes i handlingen og kommer igjen, og det betyr noe annet siste gang. Frampeket oppdager man helst først ved andre gangs lesing. Bruk fire av de ti siste minuttene på verbene." }
    ], antall: [0, 1, 0, 1, 1] },
    { navn: "Samtalen", km: "KM14190 KM14196 KM14195", inn: [
      `Hodan ble trukket ut i norsk muntlig òg. Hun syntes det var helt greit. «Eg har snakka norsk i mange år», sa hun.

**Muntlig eksamen** lages lokalt, og derfor er den litt forskjellig fra sted til sted. Det gjelder også om du kan komme opp i samme fag både skriftlig og muntlig. Læreren din vet hvordan det er hos dere. Dette er felles:`,
      { f: hylle(), t: "De tre stegene." },
      `Du kan ofte begynne med noe du har forberedt, men eksamenen er en **samtale**. Læreren din leder samtalen, og en sensor fra en annen skole er med og kan også spørre. Notatene dine blir ikke vurdert. Det er det du viser mens dere snakker, som teller, og samtalen kan gå til andre deler av faget enn det du forberedte.

Her er et utdrag fra Hodans samtale. Temaet hennes var *språk og tilhørighet*:`,
      { f: manus10(manusrader(HODAN), { b: 600 }), t: "Utdrag, omtrent to minutter." },
      `### Hva er det hun gjør?

**Hun begynner i noe konkret.** Et ord, ikke en definisjon. Dermed har alle tre noe å snakke om.

**Hun svarer på spørsmålet, og legger til én ting.** Ett ledd til er passe. Fem er et foredrag.

**Hun tar pauser.** To sekunder kjennes lange, men de som hører på, tenker bare at hun tenker.

**Hun vet hva tallene lar være å vise.** «Ikkje så mykje. Det er éin skule.» Det er kildekritikk, uten at hun trenger å si ordet.

**Hun innrømmer noe hun ikke vet, og går videre derfra.** Det er kanskje det viktigste. Ingen kan alt om norskfaget, heller ikke sensoren.

### Når du ikke kan svare

Det kommer til å skje. Her er fire måter å gå videre på:`,
      { tab: [["Du kan si", "Da viser du"], ["«Kan du stille spørsmålet på en annen måte?»", "at du vil forstå det"], ["«Det husker jeg ikke, men jeg vet at det var etter 1885.»", "at du kan plassere det"], ["«Det måtte jeg ha slått opp. Jeg ville lett i …»", "at du vet hvor kunnskapen finnes"], ["«Jeg er usikker, men jeg tror … fordi …»", "at du kan resonnere"]] },
      `### Med ord i kroppen

De fleste er nervøse. Halvard hadde lært noe om det dette året: Det hjelper lite å bestemme seg for å være rolig, men det hjelper å ha den **første setningen** klar. Når den er sagt, er du i gang. Øv på den høyt og stående, og gjerne med noen som avbryter deg med spørsmål.

Trenger du tilrettelegging, for eksempel mer tid eller et annet rom, skal skolen hjelpe deg med det. Si fra i god tid. Og blir det for mye uro rundt eksamen, så snakk med noen: en lærer, helsesykepleieren eller Mental Helse på 116 123.`,
      { eks: "Sensor spør: «Hva er forskjellen på en dialekt og et språk?» Hvordan kan du svare når du ikke har øvd på det?", f: null, los: ["**Kjøp litt tid på en ærlig måte:** «Det er ikke så lett å si.»", "**Begynn med et eksempel:** «Jeg forstår svensk nesten like godt som noen norske dialekter.»", "**Trekk noe ut av det:** «Så det kan ikke bare handle om hvor like de er.»", "**Hent fram faget:** «Svensk har sin egen rettskriving, sin egen ordbok og et eget land. Det har ikke dialekten min.»", "**Avslutt med en forsiktig konklusjon:** «Forskjellen er kanskje like mye politikk som grammatikk.»"] },
      { feil: "Å lære hele åpningen utenat, ord for ord.", rett: "Lær den første og den siste setningen, og tre stikkord imellom.\n\nEn utenatlært tekst tåler ikke et spørsmål. Glemmer du ett ord, er resten også borte." },
      { snakk: "Arbeid tre og tre: elev, lærer og sensor. Eleven har fem minutter på å forberede en åpning om ett av kapitlene i boka. Snakk sammen i åtte minutter. Sensoren noterer to steder der eleven viser noe *utover* spørsmålet. Bytt roller." }
    ], oppg: [
      { grad: 1, sp: "Hvor mange minutter kan en muntlig eksamen vare, og hvem er til stede?", svar: "Inntil 30 minutter. Eleven, læreren og en sensor fra en annen skole." },
      { grad: 2, sp: "Finn et sted i samtalen der Hodan skiller mellom det hun vet, og det hun mener. Hvordan hører vi forskjellen?", svar: "For eksempel: «I 1898 kom det ein instruks» er en opplysning. «Eg synest vi framleis gjer det» er en mening. Hun merker overgangen med *eg synest* og *eg trur*." },
      { grad: 3, sp: "Skriv tre oppfølgingsspørsmål du ville ha stilt Hodan. De skal ikke kunne besvares med ja eller nei. Skriv så et svar på ett av dem.", svar: "For eksempel: «Hva tror du skjer med et språk som bare blir brukt hjemme?», «Hvordan kan en tekst vise at noen har flere språk?», «Hvorfor heter det *norsk tegnspråk*, og ikke bare tegnspråk?» Svaret bør ha en påstand, et eksempel og et forbehold." },
      { grad: 4, sp: "Forbered en åpning på to minutter til temaet «Tekster som endret noe». Bruk minst to tekster fra boka fra ulike århundrer. Noter bare første setning, tre stikkord og siste setning. Hold den for noen.", svar: "Forslag: Garborgs og Turis tekster, *Karens Jul*, Collett, Wergeland eller Gina Krog. Et godt opplegg sier *hva* som ble endret, og er forsiktig med å gi én tekst hele æren. Gina Krogs foredrag kom 28 år før stemmeretten." },
      { grad: 5, sp: "Ta opp en samtale på fem minutter der en annen spør deg om et emne fra norskfaget. Hør på opptaket, og skriv 150 ord: Hvor hjalp fagordene deg, hvor sto de i veien, og hva ville du svart annerledes? Slett opptaket etterpå, eller bli enige om hva dere skal gjøre med det.", svar: "Et godt svar viser til bestemte steder i samtalen. Mange oppdager at de svarer for raskt og for mye, og at det beste svaret kom etter en pause." }
    ] },
    { navn: "Talen", km: "KM14192 KM14190 KM14187 KM14189 KM14194", inn: [
      `Torsdag 20. mai klokka halv åtte om kvelden gikk Iben tilbake til skolen for å hente jakka. Halvard ble med, for han hadde ikke noe bedre å gjøre etter fem timer med bokmål.

Kantina var tom. Bordene sto ute på gangen, stablet to og to. Gulvet var vått og grønt, og inne i ekkoet sang en mann en vise om en båt.

«Me stengjer», sa Jostein da han så dem.

Jakka hang på en krok. De kunne ha gått. Men Halvard ble stående og se på bordene, først på stabelen og så på det tomme gulvet, der det ikke var et eneste merke etter hvor noe skulle stå.

«K-korleis veit du kvar dei skal?» sa han.

«Det veit eg ikkje», sa Jostein. «Eg set dei der eg trur dei stod.»

Det ble så stille at de hørte gulvet tørke.

«Fredag 18. september», sa Iben. «Det brune bordet.»

«Det bordet?» sa Jostein. «Det vart ståande feil. Eg tok feil på to. Dei er like lange.»

«Kvifor retta du det ikkje?» sa Halvard.

«Eg kom på jobb måndagen etter, og då sat det folk der», sa Jostein. «Ein flyttar ikkje eit bord med folk på.»`,
      { f: chat10Trygg(), t: "Iben til Hodan og Vilde, samme kveld." },
      `De hadde spurt alle femtiåtte. De hadde fått en falsk tilståelse, en leserdebatt og et møte om møbler. De hadde til og med intervjuet mannen som visste det, og da hadde de spurt om lyden.

Se på persontabellen i kapittel 1. Han står ikke der. Gå så tilbake til tegningen øverst i kapittel 2, og se ved døra. Det sto et hvitt bord der hele tida, blant de brune. Det var bare ingen som syntes at *det* var noe å spørre om.

### Hva gjør man med et svar som ødelegger talen?

De hadde elleve utkast om et bord som betydde noe. Nå viste det seg at ingen hadde ment noe med det. Iben var skuffet i omtrent fire minutter.

Så så hun at det ble en bedre tale. Hadde noen satt bordet der med vilje, ville talen ha handlet om den personen. Nå handlet den om alle de andre.

Slik er det ofte når du skriver. Finner du ut noe som ikke passer, så ikke skjul det. Undersøk om det er dette teksten egentlig skal handle om.

### Slik ble den`,
      { f: talen(), t: "Den ferdige talen, 348 ord. Tallene viser hvilket kapittel setningen kommer fra." },
      `Torsdag 17. juni sto det et brunt bord på scenen, og tolken sto ved siden av Iben. Moren til Vilde lo av linoleumen et halvt sekund etter alle andre.

Halvard kom til den siste setningen sin. *Sett*, begynte han, og ordet ble stående. Iben telte ikke.

Talen varte i fem minutter og elleve sekunder. Rektor hadde sagt fire. Han har aldri nevnt det.

### Din tale

Nå er det din tur. Du har elleve setninger fra elleve kapitler. De færreste kommer med, og det er helt i orden. De har gjort jobben sin.

**1. Velg rommet.** Hvem sitter der? En avslutning, en bursdag, et lag, en konfirmasjon, en klasse som skal skilles. Gjør om bestillingen til de fem spørsmålene fra 11D.

**2. Legg ut lappene.** Én setning på hver lapp. Ta bort alle som krever forklaring. Prøv de andre i ulike rekkefølger.

**3. Finn det du ikke visste.** En god tale vet mer på slutten enn i begynnelsen. Hva oppdaget du? Hvem glemte du å spørre?

**4. Skriv imellom.** Bare det som trengs for å komme fra den ene lappen til den neste.

**5. Regn på tida.** Les ett avsnitt høyt med klokke. Mange leser mellom 100 og 130 ord i minuttet når de holder tale, men det er et anslag. Mål ditt eget tempo. Fire minutter er 240 sekunder:`,
      { f: tidslinje([["åpning", 25, NES10], ["slik var det", 50, GRO10], ["det som skjedde", 65, GRO10], ["det jeg forsto", 60, BOTN10], ["slutt", 40, ROD10]], 240, " s", "En linje på 240 sekunder: åpning 25, slik var det 50, det som skjedde 65, det jeg forsto 60, slutt 40."), t: "Ett forslag til hvordan fire minutter kan deles." },
      `**6. Les for én.** Spør: *Hvor falt du av? Hva husker du?* Stryk ovenfra og ned.

**7. Slutt når du er ferdig.** Ikke si takk for oppmerksomheten. De ga deg den. Gi dem noe tilbake.`,
      { eks: "Nora har elleve setninger og skal holde tale for håndballaget. Hvordan kommer hun i gang?", f: null, los: ["**Bestillingen:** Fjorten jenter, to trenere, pizza. De skal le litt, og Amina, som slutter, skal vite at de har sett henne.", "**Lappene:** Hun beholder tre: «Vi tapte så ofte at vi begynte å glede oss til garderoben.» «Amina hadde alltid to par sokker.» «Det var kaldt, og ingen gikk.»", "**Det hun ikke visste:** Hvorfor hadde Amina to par? Nora spør. Det andre paret var til den som hadde glemt.", "**Slutten er funnet:** «Neste år må noen andre ha med to par.»", "**Tida:** 290 ord med 120 i minuttet er 2 minutter og 25 sekunder. Det er kort nok til at pizzaen fortsatt er varm."] },
      { gjor: "**Hold talen.** For klassen, for noen hjemme eller for en tom stol. Ta vare på manuset. Skriv datoen på det." },
      { regel: "- En tale har **én ting** å si.\n- **Vis** det som hendte. La salen finne ut hva det betyr.\n- Finn det du **ikke visste** da du begynte.\n- Spør også den ingen har spurt.\n- Slutt når du er ferdig.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Hvor i talen snakker de om seg selv, og hvor snakker de til salen? Gi ett eksempel på hver.", svar: "Om seg selv: for eksempel «Vi åt der vi sat». Til salen: for eksempel «Dere har ingen steder å gå», «Til hausten går alle her inn i eit rom» og «Sett deg»." },
      { grad: 2, sp: "Tre steder i boka gir et hint om hvordan bordet havnet feil. Finn dem.", svar: "For eksempel: I rektors første brev står det at kantina er stengt torsdager på grunn av gulvvask (kapittel 1). 18. september var en fredag, og kantina luktet grønnsåpe (kapittel 2). Tegningen i kapittel 2 og hele fotografiet i kapittel 8 viser et hvitt bord blant de brune. Jostein sier i intervjuet i kapittel 8 at alt må ut på gangen når gulvet vaskes. Jostein var den eneste som ikke klappet for Mathias. I kapittel 11 måtte de være ute av kantina før halv fire fordi det var torsdag, og Åsne skrev 58 i margen." },
      { grad: 3, sp: "Sammenlign åpningen i utkast 1 (kapittel 1) med åpningen i den ferdige talen. Hva er strøket, og hva har kommet i stedet? Skriv 100–150 ord.", svar: "Utkast 1 begynner med en lang hilsen til alle og en setning om dagen, tida og alt de har vært igjennom. Den kunne vært holdt på hvilken som helst skole. Den ferdige begynner med et navn, en opplysning og en vits. Den bygger etos ved å være ærlig, og den passer bare i dette rommet. Setningene er dessuten korte nok til å bli sagt." },
      { grad: 4, sp: "Undersøk talen: Hvilke virkemidler bruker den, og hvordan passer de til situasjonen? Skriv 200–250 ord med sitater. Bruk gjerne fagord fra kapittel 1, 6 og 11.", svar: "Et godt svar velger to–tre grep: kontrast («Det var bare et bord. Det var vi som satte oss»), ironi («Avisa ringde. Rektor skreiv brev»), gjentakelse («Vi åt der vi sat, og vi sat der …»), språkbyttet og bordet på scenen. Det forklarer hvorfor grepene passer: De skal samle to skoler, og derfor snakker de hver sin målform. Slutten er direkte henvendelse og kan forstås bokstavelig og som et råd." },
      { grad: 5, sp: "Skriv talen din ferdig. Legg ved en **logg** på 200 ord: Hvilke av de elleve setningene kom med? Hva strøk du sist? Hva fant du ut underveis?", svar: "Talen har ingen fasit. Loggen er god når den viser valgene: hva du ofret, og hva du fikk for det. Mange oppdager at setningen de var mest stolt av i oktober, ikke kom med." }
    ] },
    { navn: "Test deg selv", km: "KM14193 KM14197 KM14188 KM14191 KM14194 KM14199", inn: [
      `Den siste prøven er et lite, helt sett, i omtrent samme form som en eksamen. Sett av to økter, én for hver målform. Du kan bruke hele boka, og du kan gjøre oppgavene i den rekkefølgen du vil. Skriv ned hvor lang tid du bruker.

Tekst A har du lest før. Det er «Første dag», Ibens tekst i kapittel 1. Les den på nytt først. Tekst B ble skrevet ett år senere, på den samme skolen:`,
      { les: "Første dag", av: "Elev på 8. trinn, Nesbotn, august 2027", tekst: DAG8 },
      { f: planSkjev(), t: "Kantina i august 2027. Seks bord ved vinduene og fem ved døra." },
      `### Før du begynner

Se på de tolv spørsmålene i sammendraget. De virker også på tekster ingen har skrevet ennå.

**Når du leser:** Les teksten to ganger, én gang for å høre den og én gang for å se hvordan den er laget. Skriv i margen underveis. Finn stedet først og ordet etterpå. Spør hva grepet gjør, og hvorfor det står akkurat der. To tekster som ligner, forteller mest der de *ikke* ligner.

**Når du skriver:** Finn bestillingen og verbet. Bruk ti minutter på en disposisjon, også når du har lyst til å begynne med en gang. Ha én tanke, og la den ha flyttet seg før du er ferdig. Bearbeid ovenfra og ned. Rett til slutt, i runder.

**Når du bruker kilder:** Skriv hvor du har det fra, og sjekk om kilden faktisk sier det du sier at den sier. Er et tall for godt, så let etter hvem som har talt.

**Når du skal si noe høyt:** Kan setningen sies i ett åndedrag? Vet du hva den skal gjøre med dem som hører på? Da er den ferdig.

### Etter 10. trinn

Boka slutter her, men faget gjør ikke det. Du kommer til å skrive søknader, meldinger, klager og kanskje en tale i et bryllup der du ikke kjenner halvparten. Du kommer til å lese ting som vil ha deg til å mene noe. Da er det nyttig å ha undersøkt hvordan det gjøres.

Du kommer også til å komme inn i mange rom der du ikke vet hvor du skal sitte. Iben og Halvard gikk på hver sin videregående skole til høsten. De skrev til hverandre den første dagen, omtrent samtidig. Meldingene var på to ord.

*Fant bord*, skrev Iben.

*Same her*, skrev Halvard.`
    ], oppg: [
      { grad: 1, sp: "**1a** Hva er hovedinnholdet i tekst B? Svar med to–tre setninger.", svar: "For eksempel: «En ny elev på 8. trinn kommer inn i kantina og kjenner ingen. Eleven later som om hen har noe å gjøre, og setter seg til slutt ved et bord som står litt skjevt. Så kommer det noen og spør om det er ledig.»" },
      { grad: 2, sp: "**1b** Forklar hvorfor det siste avsnittet i tekst A og den siste replikken i tekst B gir to ulike slutter.", svar: "Hos Iben ender det med avstand: Hun hører noen le og lurer på hvorfor det ikke var ment for henne. I tekst B blir avstanden brutt av et spørsmål. Den ene slutter med noe jeg-personen ikke får vite, den andre med noe som kan begynne." },
      { grad: 3, sp: "**1c** Finn to detaljer i tekst B som leseren av denne boka forstår mer av enn eleven selv gjør. Hva heter det når leseren vet mer enn personen i teksten?", svar: "For eksempel det skjeve bordet, de hvite og brune bordene om hverandre («Noen hadde sikkert tenkt på hvorfor») og plakaten, som er Vildes artikkel. Når leseren vet mer enn personen, kan det kalles dramatisk ironi." },
      { grad: 4, sp: "**2** Velg én, på **hovedmålet** ditt, 400–600 ord:\na) Skriv fortsettelsen av tekst B som en novelle. Bruk minst ett symbol og dialog med undertekst.\nb) Skriv en reflekterende tekst med tittelen «Rom jeg har kommet inn i». Vis til minst én tekst fra boka.", svar: "a) Et godt svar begynner rett etter replikken og bruker få minutter. Dialogen sier mindre enn den mener. Symbolet kan være bordet, en matboks eller krakken. b) Et godt svar har en tanke som binder rommene sammen og ikke bare lister dem opp. Teksten fra boka er brukt til å forstå noe, og det står hvor den er hentet fra." },
      { grad: 5, sp: "**3** Skriv på **sidemålet** ditt, 350–500 ord: Sammenlign tekst A og tekst B. Hvordan bruker de rommet og bordene til å vise hvordan det er å være ny? Bruk fagord og korte sitater. Gå tre runder til slutt.", svar: "Et godt svar er bygd opp etter spørsmål og ikke etter tekst. I tekst A er gulvet symbolet, og fortelleren er en del av et «vi». I tekst B er jeg-et alene, og bordet ser ut som om det har «ombestemt seg» (besjeling). Begge bruker humor som skjuler usikkerhet: «Jeg har ikke vært der», og plakaten som tok akkurat to minutter. " + "Nynorske fagord: " + nn("*forteljar, synsvinkel, symbol, besjeling, verkemiddel, skildring, tema*") + "." }
    ] }
  ],
  sam: ["Les oppgavene før tekstene, og finn verbet.", "La tekstene i et hefte forklare hverandre.", "Et godt svar har én tanke som flytter seg underveis.", "Muntlig: Svar, legg til én ting, og si fra når du ikke vet.", "En tale har én ting å si. Spør også den ingen har spurt."],
  samf: sporsmaal() }
]];
function chat10Trygg() { return BOKER["norsk-10"].v.chat10([["Iben", "Det var Jostein", 1], ["Vilde", "JOSTEIN???"], ["Iben", "Han tok feil av to bord", 1], ["Hodan", nn("Eg spurde han om EKKOET")], ["Hodan", nn("Eg skal aldri intervjue nokon igjen")], ["Vilde", "Hvor var det andre bordet da"]], 520); }
function planSkjev() { return ark10(640, 224, r10(0, 0, 640, 220, GULV10, 4) + [0, 1, 2, 3, 4, 5].map(i => r10(20 + i * 104, 3, 80, 7, "#8fb7cf", 2)).join("") + r10(596, 207, 40, 13, "#7b6a55", 1) + [[false, 0], [true, 0], [false, 0], [false, 0], [true, 0], [false, 0]].map(([n], i) => bord10(60 + i * 104, 52, n, [0, 0], i)).join("") + [[true, 0], [false, 0], [true, 1], [true, 0], [false, 0]].map(([n, s], i) => s ? `<g transform="rotate(-11 ${60 + i * 104} 166)">${bord10(60 + i * 104, 166, n, [0, 0], i + 2)}</g>` : bord10(60 + i * 104, 166, n, [0, 0], i + 2)).join(""), "Kantina ovenfra: hvite og brune bord om hverandre. Ett av bordene ved døra står på skrå.", 370); }
}
