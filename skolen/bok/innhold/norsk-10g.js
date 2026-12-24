/* Norsk 10, kapittel 7: Hvem sier det? (l10-falske-nyheter, s10-kilder, l10-tall, l10-feilslutninger, l10-medier). Tallene om medievaner er fra Medietilsynet, Barn og medier 2026. Innlegget, kommentarene, KI-talen og tallene fra kantina er laget for boka. Wergeland-sitatet i KI-talen er oppdiktet, og det sies tydelig. */
{
const { nn, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, merk10, setn10, brev10, chat10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, GRO10, GRA10, LIL10, KANT10, BRUN10, BRUNM10, GULV10 } = BOKER["norsk-10"].v;
// Fotografiet fra 18. september. Beskåret i kap. 7, helt i kap. 8 (med et hvitt bord blant de brune ved døra, som ingen nevner).
const mobel = (x, y, brun, s = 1) => { const f = brun ? BRUN10 : "#fdfdfb", k = brun ? BRUNM10 : "#98a19e", b = 96 * s; return p10(`M${x + 8 * s} ${y}V${y + 44 * s}M${x + b - 8 * s} ${y}V${y + 44 * s}`, "none", k, 5 * s) + [22, 62].map(d => p10(`M${x + d * s} ${y - 26 * s}V${y}M${x + (d + 18) * s} ${y - 26 * s}V${y}`, "none", "#59605f", 3 * s) + r10(x + (d - 3) * s, y - 32 * s, 24 * s, 14 * s, "#59605f", 3)).join("") + r10(x, y - 6 * s, b, 13 * s, f, 2, `stroke="${k}" stroke-width="2"`); };
const foto10 = (helt, { vb = "", alt = "", maks = 0, ramme = 8 } = {}) => { const B = helt ? 900 : 540; const kl = [452, 74], viser = (g, l, w) => p10(`M${kl[0]} ${kl[1]}l${(Math.sin(g * Math.PI / 180) * l).toFixed(1)} ${(-Math.cos(g * Math.PI / 180) * l).toFixed(1)}`, "none", SV10, w, 'stroke-linecap="round"');
  const inni = r10(0, 0, 900, 190, "#e9e4d6") + r10(0, 190, 900, 150, GULV10) + [20, 150, 280].map(x => r10(x, 26, 104, 118, "#b9d6e6", 2, `stroke="#fff" stroke-width="7"`) + p10(`M${x + 52} 26V144`, "none", "#fff", 5)).join("") + `<circle cx="${kl[0]}" cy="${kl[1]}" r="38" fill="#fff" stroke="${SV10}" stroke-width="5"/>` + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, q = i % 3 ? 29 : 26; return p10(`M${(kl[0] + Math.sin(a) * q).toFixed(1)} ${(kl[1] - Math.cos(a) * q).toFixed(1)}L${(kl[0] + Math.sin(a) * 33).toFixed(1)} ${(kl[1] - Math.cos(a) * 33).toFixed(1)}`, "none", SV10, i % 3 ? 1.6 : 3); }).join("") + viser(70, 17, 5) + viser(120, 27, 3) +
    r10(770, 40, 84, 150, "#7b6a55", 2, `stroke="#5d4f3e" stroke-width="4"`) + c10(784, 118, 5, "#d9c65c") + mobel(16, 214, false) + mobel(140, 214, false) + mobel(264, 214, true) + mobel(388, 214, false) + mobel(512, 214, false) + r10(296, 196, 30, 12, ROD10, 2) + p10("M333 208L346 199L351 208Z", "#e3c38a", "#a9854c", 1.5) +
    mobel(556, 280, true, 1.12) + mobel(680, 280, false, 1.12) + mobel(802, 280, true, 1.12) + p10("M90 262Q180 256 270 264M380 300Q440 294 500 302", "none", "#fff", 3, `opacity=".45"`);
  return `<svg viewBox="${vb || `0 0 ${B} 340`}" role="img" aria-label="${alt ? alt : helt ? "Hele fotografiet av kantina: bordene ved vinduene til venstre, bordene ved døra til høyre." : "Beskåret fotografi av kantina: et brunt bord blant hvite ved vinduene. Det ligger en rød matboks på bordet. En klokke på veggen viser tjue over to."}" style="width:100%;max-width:${maks || (helt ? 700 : 520)}px;height:auto;display:block;margin:0 auto;border:${ramme}px solid #fff;box-shadow:0 1px 7px rgba(0,0,0,.3);overflow:hidden;box-sizing:border-box">${inni}</svg>`; };
BOKER["norsk-10"].v.foto10 = foto10;
const post = () => boks10(`<div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><span style="width:34px;height:34px;border-radius:50%;background:${GRO10};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700">M</span><span><b>mathias_9b</b><br><small>tirsdag 2. februar kl. 20.14</small></span></div>${foto10(false, { maks: 400 })}<p style="margin:.7em 0 .3em">Nå må jeg bare si det. Det var jeg som flyttet bordet. Klokka sju om morgenen 18. september, før noen andre var der. Jeg var så lei av hvite og brune bord. Jeg ville vise at vi er ÉN skole. Del hvis du er enig!</p><p style="margin:0;font-weight:700">214 likerklikk · 61 delinger · 38 kommentarer</p>`, { b: 460, bg: "#fff" });
const KI = `Kjære medelever, lærere og foresatte! I dag står vi ved et veiskille. [1] Vår reise har ikke bare handlet om å finne et bord, men om å finne hverandre. [2] Som Henrik Wergeland så vakkert uttrykte det: «Et fellesskap bygges ikke av bord og vegger, men av hjerter som våger å møtes.» [3]

Hver og én av de 62 elevene på trinnet har sin unike historie. [4] Sammen har vi vist at ulikhet er en styrke. La oss ta med oss verdier som mot, mangfold og samhold når vi nå tar steget inn i framtiden. [5]`;
// Samme tall, to akser
const S = [["okt.", 1], ["nov.", 2], ["des.", 3], ["jan.", 5], ["feb.", 6]];
const soyler = (fra, til, f, navn) => { const h = v => (v - fra) / (til - fra) * 150; return ark10(300, 236, p10("M30 20V176H290", "none", "var(--ink)", 2) + t10(24, 182, fra, { s: 17, a: "end" }) + t10(24, 32, til, { s: 17, a: "end" }) + S.map(([m, v], i) => r10(44 + i * 50, 176 - Math.max(2, h(v)), 34, Math.max(2, h(v)), f, 2) + t10(61 + i * 50, 197, m, { s: 17 }) + t10(61 + i * 50, 170 - Math.max(2, h(v)), v, { s: 17, v: 700 })).join("") + t10(160, 228, navn, { s: 18, v: 700 }), `Søylediagram med akse fra ${fra} til ${til}. Blandede bord: ` + S.map(([m, v]) => m + " " + v).join(", ") + ".", 300); };
const sirkel = () => { const L = [["Du stopper", "ved et innlegg", 320, 40, NES10], ["Algoritmen", "noterer det", 530, 130, GRA10], ["Du får se", "mer av det", 320, 220, NES10], ["Annonsen ved", "siden av vises", 110, 130, BOTN10]]; return ark10(640, 268, `<g fill="none" stroke="var(--ink)" stroke-width="2.6">${p10("M424 44Q500 50 524 92M514 82L525 94L530 78", "none", "var(--ink)", 2.6)}${p10("M524 168Q500 212 426 220M440 210L425 220L441 228", "none", "var(--ink)", 2.6)}${p10("M214 220Q136 210 114 168M124 180L113 167L108 183", "none", "var(--ink)", 2.6)}${p10("M116 92Q140 50 214 44M200 35L215 44L201 54", "none", "var(--ink)", 2.6)}</g>` + L.map(([a, b, x, y, f]) => r10(x - 100, y - 34, 200, 68, `color-mix(in srgb,${f} 14%,var(--kort))`, 8, `stroke="${f}" stroke-width="2.4"`) + t10(x, y - 4, a, { s: 19, v: 700 }) + t10(x, y + 20, b, { s: 18, v: 500 })).join(""), "En runde: Du stopper ved et innlegg. Algoritmen noterer det. Du får se mer av det. Annonsen ved siden av vises. Og så om igjen.", 560); };

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Hvem sier det?", f: aapner10(7), laer: ["å avsløre et falskt innlegg uten å bli lurt av at det er fint", "å bruke kilder redelig, også når en maskin har hjulpet til", "å se hva tall viser, og hva de ikke viser", "å kjenne igjen flere tankefeil, og å forstå hvorfor akkurat du får se dem"],
  inn: [`Tirsdag 2. februar tilsto noen. Det sto på nettet, det var bilde til, og det var kommet 38 kommentarer før Iben hadde pusset tennene.

Onsdag sto det i ukebrevet fra rektor: *Vi er stolte av Mathias.* Torsdag klappet de for ham i kantina. Den eneste som ikke klappet, var Jostein, men han hadde begge hendene rundt en bøtte.

«Så fint at vi endelig vet det», sa Iben.

«Ja», sa Hodan, og hørtes ut som en som teller.

Halvard hadde zoomet inn på bildet. «K-klokka», sa han.`,
    { f: post(), t: "Bildet er beskåret. Høyre kant går tvers gjennom et bord." }],
  del: [
    { navn: "Klokka på veggen", ferd: ["l10-falske-nyheter"], km: "KM14190 KM14199", inn: [
      `Se på innlegget en gang til før du leser videre. Hva stemmer ikke?

De fleste oppdager det ikke første gang, og det er ikke fordi de er dumme. Det er fordi innlegget er *hyggelig*. Vi har lært å være på vakt mot det som gjør oss sinte. Det som gjør oss glade, slipper lettere gjennom.

### Tre slags usant

Ikke alt som er feil, er løgn. Du må vite hvilken av disse du har foran deg før du sier noe høyt:`,
      { tab: [["", "Vet avsenderen det?", "Hva vil hen?"], ["**Feil**", "nei", "ingenting. Hen tror på det selv."], ["**Desinformasjon**", "ja", "få deg til å tro noe usant"], ["**Satire**", "ja", "at du skal merke det og le"]] },
      `Det kompliserte er at den samme meldingen kan skifte sort underveis. Mathias visste at det ikke var sant. De 61 som delte det, visste det ikke. For dem var det en feil.

Mye av dette møter vi hver dag. I Medietilsynets undersøkelse *Barn og medier 2026* svarte 69 prosent av 13–18-åringene at de det siste halvåret hadde sett nyhetssaker som de mistenkte var falske. (Legg merke til ordet *mistenkte*. Noen av sakene kan ha vært sanne. Andre falske saker har de kanskje ikke lagt merke til.)

### Slik gjorde de det

**Først stoppet de.** Halvard skrev ikke en kommentar. Han skrev en liste.

**Så så de på selve bildet.** Klokka på veggen viser tjue over to. Mathias skriver at han flyttet bordet klokka sju. På bordet står det en rød matboks, og den er Hodans. Bildet er altså tatt *etter* lunsj. Det beviser ikke at Mathias lyver. Man kan jo ta et bilde seinere. Men det viser ikke det han sier at det viser.

**Så gikk de ut av innlegget.** Folk som sjekker fakta på jobb, blir ikke sittende og stirre på det mistenkelige. De forlater det og finner ut hva *andre* vet. Det kalles **sidelesing**. Halvard søkte på bildet og fant det igjen hos skoleavisa. Det var Vilde som hadde tatt det, den ettermiddagen.

**Til slutt lette de etter en primærkilde.** Hvem kan vite hvor en i 9B var den morgenen? Hodan fant årsplanen på skolens nettside: *Uke 38: leirskole for 9. trinn, mandag–fredag.* Den 18. september var en fredag i uke 38. Mathias var 160 kilometer unna og padlet kano.`,
      { f: `<div style="display:grid;gap:9px;max-width:600px;margin:0 auto;text-align:left">${[["1 Stopp", "Kjenn etter hva innlegget får deg til å føle. Ikke del.", ROD10], ["2 Se", "Passer bildet, tida og stedet med det som står?", BOTN10], ["3 Gå ut", "Hva sier andre? Hvor kommer bildet fra?", NES10], ["4 Finn kilden", "Hvem kan faktisk vite dette? Hva sier de?", GRO10], ["5 Si hva du vet", "… og hva du ikke vet. Ikke mer.", LIL10]].map(([a, b, f]) => `<div style="display:grid;grid-template-columns:8.2em 1fr;gap:12px;align-items:center;background:color-mix(in srgb,${f} 12%,var(--kort));border-left:6px solid ${f};padding:8px 12px"><b>${a}</b><span>${b}</span></div>`).join("")}</div>`, t: "Rekkefølgen er viktig. De fleste begynner på fem." },
      `Det siste punktet er vanskelig. Hva *vet* de nå? De vet at Mathias ikke kan ha flyttet bordet den morgenen. De vet fortsatt ikke hvem som gjorde det. Det er en stor forskjell på å avkrefte noe og å ha funnet svaret.

### Hva gjør man med Mathias?

De kunne ha skrevet det i kommentarfeltet, og det ville fått flere likerklikk enn 214. I stedet gikk Hodan bort til ham i friminuttet. Hun hadde med årsplanen og sa ikke stort.

Han slettet det samme kveld. «Ingen andre sa at det var dem», sa han.

«Nei», sa Hodan. «Er ikkje det litt rart?»`,
      { eks: "Du får tilsendt en skjermdump: «Ny lov: Fra august blir det karakter i oppførsel i friminuttene. Del før de sletter dette!» Hva gjør du?", f: null, los: ["**Stopp.** «Del før de sletter dette» er laget for at du ikke skal tenke. Det er et faresignal i seg selv.", "**Se.** En skjermdump har ingen lenke. Hvilken lov? Hvem har vedtatt den?", "**Gå ut.** Søk på saken. En ny lov for alle skoler ville ha stått i alle store medier. Finner du den bare i andre skjermdumper, er det én kilde som er kopiert.", "**Finn kilden.** Skoleregler står hos Utdanningsdirektoratet (udir.no), og lover står på lovdata.no.", "**Si hva du vet:** «Jeg finner ikke dette noe annet sted. Hvor har du det fra?» Det er høflig, og det er nok."] },
      { feil: "Det har stått på mange nettsider, så det må være sant.", rett: "Det har stått på mange nettsider, og alle viser til det samme innlegget.\n\nTi kopier er én kilde. Tell hvem som har *undersøkt* saken, ikke hvem som har gjentatt den." },
      { regel: "Bruk **TONE** når du vurderer en kilde:\n- **Troverdig:** Hvem står bak, og kan de dette?\n- **Objektiv:** Hva har de å tjene på at du tror dem?\n- **Nøyaktig:** Er det navn, dato og kilder som kan sjekkes?\n- **Egnet:** Svarer kilden på *ditt* spørsmål?\n\nOg husk sidelesing: Gå ut av siden før du går inn i detaljene.", navn: "Husk" },
      { tenk: "Hvorfor tror du rektor roste Mathias uten å sjekke?", svar: "For eksempel fordi han ønsket at det skulle være sant. Historien passet perfekt til det skolen trengte. Vi er alle dårligst til å kontrollere det vi håper på. Det kan også ha hastet, for ukebrevet skulle ut." }
    ], oppg: [
      { grad: 1, sp: "Feil, desinformasjon eller satire?\na) En nettside skriver at det er oppdaget en elg i Stortinget, og at den fikk flertall.\nb) Tanten din deler et gammelt bilde og tror at det er fra i går.\nc) Noen lager en falsk nettavis for å få folk til å la være å stemme.", svar: "a) Satire. b) Feil. c) Desinformasjon." },
      { grad: 2, sp: "Hvilke tre opplysninger i innlegget kunne kontrolleres? Hvordan ble de kontrollert?", svar: "Tidspunktet (klokka på veggen og matboksen), hvem som tok bildet og når (skoleavisa), og hvor Mathias var (årsplanen for 9. trinn). At han «var lei av hvite og brune bord», kan ikke kontrolleres." },
      { grad: 3, sp: "Årsplanen er en primærkilde for hvor klassen skulle være. Hva er den *ikke* et bevis for? Hva kunne de ha spurt om i tillegg?", svar: "Den viser hva som var planlagt, ikke hva som skjedde. Leirskolen kunne ha blitt avlyst, eller Mathias kunne ha vært syk og blitt hjemme. De kunne spurt læreren i 9B, sett på bilder fra leirskolen eller spurt Mathias selv, og det siste gjorde Hodan." },
      { grad: 4, sp: "Skriv en rettelse til ukebrevet på 60–80 ord. Den skal være sann og tydelig, og den skal ikke henge ut Mathias.", svar: "For eksempel: «I forrige ukebrev skrev vi at vi visste hvem som flyttet bordet 18. september. Det var feil. Vi hadde ikke kontrollert opplysningen før vi skrev den, og det skulle vi ha gjort. Vi vet fortsatt ikke hvordan bordet havnet der. Vet du noe, så snakk med oss.» Skolen tar ansvar for sin egen feil, og ingen navn trengs." },
      { grad: 5, sp: "Finn en sak som faktisk.no har undersøkt. Skriv 150–200 ord: Hva var påstanden, hvilke kilder brukte de, hva konkluderte de med, og hva var de *ikke* sikre på?", svar: "Et godt svar gjengir påstanden ordrett, nevner minst to av kildene og sier hvilke som er primærkilder. Det skiller mellom «feil», «delvis feil» og «ikke dokumentert». Oppgi dato, for saken kan være oppdatert." }
    ], antall: 1 },
    { navn: "Det Wergeland aldri sa", ferd: ["s10-kilder"], km: "KM14190 KM14191 KM14199", inn: [
      `Utkast 7 kom klokka 23.50. Iben hadde en matteprøve dagen etter, og hun var lei. Hun skrev to linjer til en språkmodell og fikk 455 ord tilbake på fire sekunder. Hun var veldig fornøyd med det i omtrent et kvarter.`,
      { f: merk10(KI, ["Et veiskille, sier den. Hvilket? Setningen passer til alle avslutninger på alle skoler.", "*Ikke bare … men …* Språkmodeller er glade i det mønsteret. Det høres klokt ut uten å være det.", "Et sitat. Hvem har sjekket det?", "Det er 58 elever.", "Tre abstrakte ord på rad. Ingen av dem kan sees."], { tittel: "Utkast 7 (utdrag)", bg: "#fffefa" }), t: "Laget av en maskin på fire sekunder." },
      `«Det ser ut som ansiktet til en som ikke hører etter», sa Vilde. Hun hadde lest hele uten å røre en mine.

Åsne sa ingenting. Hun skrev bare ett spørsmål i margen, ved sitatet: *Kvar står det?*

### Jakten på et sitat

Iben søkte på setningen i anførselstegn. Null treff. Hun søkte i Wergelands samlede skrifter, som ligger åpent på nettet. Null treff. Så leste hun setningen sakte, slik man leser et vitne:

- Den er på moderne bokmål. Wergeland brukte dansk rettskriving og stor forbokstav i substantivene. Se på *Mig Selv* i kapittel 3.
- Ingen sier hvor den står. Ikke dikt, ikke brev, ikke årstall.
- Den er bygd akkurat som resten av talen: *ikke av … men av …*

Wergeland har aldri sagt det. Maskinen hadde ikke løyet, for det krever at man vet hva som er sant. Den hadde laget en setning som *lignet* på noe en dikter kunne ha sagt. Det er det en språkmodell gjør. Den regner ut hvilke ord som pleier å følge etter hverandre.

### Hva er en kilde, da?

En **kilde** er noe leseren din kan gå til og kontrollere. Derfor kan ikke svaret fra en språkmodell stå som kilde for en opplysning. Du kan bruke den til å finne *mulige* spor, hvis skolen tillater det, og så må du finne opplysningen igjen hos en avsender med navn.`,
      { tab: [["Kilde", "Eksempel", "Godt til"], ["**Primærkilde**", "årsplanen, diktet selv, et intervju", "hva som faktisk ble sagt eller gjort"], ["**Sekundærkilde**", "et leksikon, en artikkel om diktet", "oversikt og forklaring"], ["**Ikke en kilde**", "svar fra en språkmodell, «alle vet», et bilde uten opphav", "ideer du må sjekke selv"]] },
      `### Tre redelige måter

Når du har funnet noe, kan du bruke det på tre måter. Alle tre krever at du sier hvor det er fra:

- **Sitat:** ordrett, i hermetegn. Collett skrev at hun satte navnet sitt på boka «med Bæven» (Collett, 1877).
- **Egne ord:** Camilla Collett skriver i forordet at hun er nervøs for å bruke eget navn (Collett, 1877).
- **Sammendrag:** Flere kvinnelige forfattere på 1800-tallet ga ut bøker uten navnet sitt (se for eksempel Collett, 1877).

Bytter du ut to ord i en setning og lar resten stå, har du verken sitert eller skrevet selv. Da er det **plagiat**, enten du har tatt det fra en bok, en venn eller en maskin.

### Når en maskin har hjulpet til

Reglene for språkmodeller er ulike fra skole til skole og fra oppgave til oppgave. Til skriftlig eksamen er det ikke tillatt å bruke KI til å lage innholdet. Ellers gjelder tre ting:

- **Spør** hva som er lov, før du begynner.
- **Fortell** hva du brukte den til: *Jeg brukte en språkmodell til å foreslå motargumenter. Teksten er skrevet av meg.*
- **Kontroller** alt den sier som kan være feil: tall, navn, årstall, sitater.

Og så er det et spørsmål som ikke står i noe reglement. Hvorfor skulle Halvard og Iben holde talen? Ikke fordi noen manglet en tale. Det finnes tusenvis av taler. De skulle holde den fordi de hadde vært der.`,
      { eks: "Skriv en kildeliste for en tekst der du har brukt novellen av Sigrid Undset fra kapittel 6 og en artikkel om matpakker fra Store norske leksikon.", f: null, los: ["**Bok:** Etternavn, fornavn (årstall). *Tittel*. Sted: Forlag. Er teksten hentet på nett, skriver du det også.", "Undset, Sigrid (1908). «Et halvt dusin lommetørklær». I *Den lykkelige alder*. Hentet fra bokselskap.no, 5. februar 2027.", "**Nettartikkel:** Forfatter eller nettsted (årstall eller dato). *Tittel*. Når du leste den, og adressen.", "Store norske leksikon. *Matpakke*. Hentet 5. februar 2027 fra snl.no/matpakke.", "**Alfabetisk** etter første ord. Det finnes flere godkjente måter å skrive lista på. Velg én, og vær konsekvent."] },
      { feil: "Kilder: Google, ChatGPT, nettet.", rett: "Kilder: Store norske leksikon, *Isak Saba* (lest 5. februar 2027), og Saba, Isak (1906), «Sámi soga lávlla», trykt i *Sagai Muittalægje*.\n\nGoogle er veien dit, ikke stedet du kom til. En språkmodell nevner du i en egen setning om hvordan du har arbeidet." },
      { regel: "- Kan leseren **gå til den** og sjekke? Da er det en kilde.\n- Sitat, egne ord eller sammendrag: **alltid** med henvisning.\n- Let etter kilder som er **uenige** med deg.\n- **Sjekk sitater** der de skal ha stått. Kjente døde mennesker blir ofte sitert på ting de ikke har sagt.\n- Bruk av KI: spør, fortell, kontroller.", navn: "Husk" },
      `### Det som ble igjen av utkast 7

Iben strøk alt maskinen hadde skrevet. Så skrev hun én setning selv, om noe som virkelig hadde hendt den uka.`,
      { f: igjen10(7) },
      { gjor: "**Din setning nr. 7.** Skriv ned noe som skjedde denne uka, og som en maskin ikke kan vite. Tall, navn på ting, hva noen sa. Ett tall og ett verb holder." }
    ], oppg: [
      { grad: 1, sp: "Du skal skrive om hvordan elever hadde det på skolen i 1950. Primær- eller sekundærkilde?\na) Et skolefotografi fra 1951\nb) En artikkel om skolehistorie fra 2019\nc) Et intervju med en som begynte på skolen i 1949", svar: "a) Primær. b) Sekundær. c) Primær, men husk at minner kan forandre seg på 75 år." },
      { grad: 2, sp: "Hva er galt, og hvordan kan det rettes?\n«Som Ibsen sa: Følg drømmene dine! (Ibsen).»", svar: "Sitatet mangler årstall og verk, og det ligner ikke på noe Ibsen skrev. Søk det opp i verkene hans, som ligger på nettet. Finner du det ikke, stryker du det. Vil du si at man skal følge drømmene sine, kan du si det selv." },
      { grad: 3, sp: "Finn tre setninger i utkast 7 som kunne ha stått i en tale på hvilken som helst skole. Skriv om én av dem slik at den bare passer på Nesbotn (eller på din skole).", svar: "For eksempel: «Hver og én har sin unike historie» → «Hodan har sittet ved det samme bordet i sju år, og det har et navn på undersida.» Prøven er om en annen skole kunne lånt setningen." },
      { grad: 4, sp: "Skriv et avsnitt på 120–150 ord om et emne du kan noe om. Bruk ett sitat, én opplysning med egne ord og én kilde som er uenig med deg. Alle tre skal ha henvisning og stå i en kildeliste.", svar: "Kontroller at sitatet er ordrett og kort, at opplysningen er skrevet om og ikke bare pyntet på, og at kilden som er uenig, blir tatt på alvor. Lista skal ha like mange punkter som du har brukt, og ingen flere." },
      { grad: 5, sp: "Bør det være lov å bruke en språkmodell når man skriver en tale? Skriv en drøftende tekst på 250 ord. Skill mellom å få *ideer*, *rettskriving* og *innhold*, og fortell til slutt hvordan du selv har arbeidet med teksten.", svar: "Et godt svar skiller mellom oppgaver der resultatet er poenget (et referat, en oversettelse av en meny) og oppgaver der det er *du* som er poenget. Det kan nevne at den som strever med å formulere seg, kan ha hjelp av et utkast, og at alle taler blir like hvis alle gjør det. Avslutningen er konkret og ærlig." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "500 prosent mer vennskap", ferd: ["l10-tall"], km: "KM14190 KM14201", inn: [
      `På foreldremøtet viste rektor et lysbilde. Antallet **blandede bord** i kantina hadde økt med 500 prosent siden oktober. Folk nikket. Noen klappet.

Er det sant? Ja. Er det imponerende? Det kommer an på hva du spør om.

### Fire spørsmål til et tall

**1. Av hva?** I oktober var det ett blandet bord. I februar var det seks. Fra én til seks er en økning på fem, og fem er 500 prosent av én. Når man begynner med nesten ingenting, blir prosenten alltid stor. Går det fra 40 til 45, er økningen også fem, men bare 12,5 prosent.

**2. Hva er telt?** Et blandet bord er her et bord med *minst én* fra hver skole. Sitter det fem fra Nes og én fra Botn der, er det blandet. Halvard telte på nytt og krevde minst *to* fra hver. Da var det ikke seks, men fire. Det er ingen som har løyet. De har bare bestemt seg for hver sin **definisjon**.

**3. Sammenlignet med hva?** Seks bord er flere enn ett. Men det er elleve bord i kantina. **Antallet** er seks, og **andelen** er seks av elleve, altså litt over halvparten.

**4. Hvem har talt, og når?** Tellingene er fra fem torsdager. Hvordan er det på en tirsdag?`,
      { rad: [{ f: soyler(0, 11, NES10, "Aksen går til 11"), t: "Alle bordene i kantina er med." }, { f: soyler(0, 6, ROD10, "Aksen går til 6"), t: "Toppen er der søylen slutter." }] },
      `Diagrammene over viser de samme fem tallene. Det venstre lar deg se hvor mye som gjenstår. Det høyre ser ut som om jobben er gjort. Aksen er et *valg*, og den som lager diagrammet, har tatt det for deg. Det er enda verre når aksen ikke begynner på null.

### Prosent og prosentpoeng

I november svarte 44 av 58 at de aldri hadde spist med noen fra den andre skolen. I februar var det 19 av 58. Det er en nedgang fra 76 til 33 prosent. Hvor stor er den?

- **43 prosentpoeng**, for 76 − 33 = 43.
- **Omtrent 57 prosent**, for 25 av de 44 er borte, og 25 : 44 er 0,57.

Begge er riktige, og de betyr ikke det samme. Står det bare «ned 57 prosent», bør du spørre: prosent *av hva*?

Her er det samme med ekte tall. I Medietilsynets undersøkelser svarte 72 prosent av 9–18-åringene i 2024 at de brukte Google eller lignende søketjenester. I 2026 var det 47 prosent. Det er 25 prosentpoeng ned. Samtidig svarte 51 prosent at de brukte KI-tjenester, som ikke var med i spørsmålet i 2024. Medietilsynet *tror* at de to henger sammen, og skriver at det er naturlig å se dem i sammenheng. De skriver ikke at det er bevist.

### Gjennomsnitt og median

Vilde spurte fem elever hvor mange fra den andre skolen de hadde blitt kjent med. Svarene var 2, 3, 3, 4 og 38. (Den siste var Iben.)

**Gjennomsnittet** er 10. **Medianen**, den midterste når tallene står i rekkefølge, er 3. Skriver du at «elevene i snitt er blitt kjent med ti nye», har du regnet riktig og fortalt noe som ikke stemmer for en eneste av dem.

### Samtidig er ikke det samme som derfor

I august var det 18 grader ute og ingen blandede bord. I februar var det seks minusgrader og seks blandede bord. Jo kaldere det blir, desto flere blir venner?

Når to ting endrer seg samtidig, kalles det en **sammenheng** (korrelasjon). At den ene *forårsaker* den andre, er en helt annen påstand. Her er forklaringen trolig en tredje ting, nemlig at tida gikk.`,
      { eks: "Vurder overskriften: «Skoler med brune bord har 20 prosent bedre trivsel».", f: null, los: ["**Av hva?** 20 prosent bedre enn hva? Hvordan måler man trivsel?", "**Hvem har talt?** Hvor mange skoler er med? Er det tre, kan én av dem dra opp hele tallet.", "**Hvem har betalt?** Er det en som selger brune bord, bør det stå.", "**Samtidig eller derfor?** Skoler med gamle, brune bord er kanskje små skoler. Da kan det være størrelsen som betyr noe.", "**Dom:** Tallet kan være riktig regnet og likevel ikke si noe om bord."] },
      { feil: "Andelen gikk fra 10 til 15 prosent, altså økte den med 5 prosent.", rett: "Andelen gikk fra 10 til 15 prosent, altså økte den med 5 prosentpoeng.\n\nI prosent er økningen 50, for 5 er halvparten av 10." },
      { regel: "- **Av hva? Hva er telt? Mot hva? Hvem har talt?**\n- Antall er ikke andel. Prosent er ikke prosentpoeng.\n- Er det én som skiller seg veldig ut, så se på **medianen**.\n- Se på **aksen** før du ser på søylene.\n- Samtidig betyr ikke derfor.", navn: "Husk" },
      { tenk: "Rektor kunne ha sagt: «Over halvparten av bordene er blandet.» Hvorfor valgte han heller 500 prosent? Hvilken av dem er mest ærlig?", svar: "500 prosent høres mye større ut. «Over halvparten» er lettere å forstå, for man kan se det for seg, og det lar folk selv vurdere om det er bra. Begge er sanne. Den mest ærlige er den som hjelper tilhøreren til å se hele bildet." }
    ], oppg: [
      { grad: 1, sp: "Antall eller andel?\na) 33 elever satt ved et blandet bord.\nb) Mer enn halvparten satt ved et blandet bord.\nc) To av fem svarte ja.", svar: "a) Antall. b) Andel. c) Andel." },
      { grad: 2, sp: "Regn ut gjennomsnitt og median av tallene 1, 1, 2, 2 og 14. Hvilket av dem beskriver gruppa best?", svar: "Gjennomsnittet er 20 : 5 = 4. Medianen er 2. Medianen beskriver gruppa best, for fire av fem ligger på 1 eller 2, og ingen er i nærheten av 4." },
      { grad: 3, sp: "Torsdag 4. mars var det sju blandede bord. Skriv to sanne overskrifter: én som får det til å høres stort ut, og én som får det til å høres lite ut.", svar: "Stort: «Sju ganger så mange blandede bord som i oktober.» Lite: «Fire av elleve bord er fortsatt helt delt.» Begge bygger på de samme tallene." },
      { grad: 4, sp: "Finn et diagram i en avis eller på nett. Svar på de fire spørsmålene, se på aksen, og skriv 100 ord om hva diagrammet viser, og hva det ikke viser.", svar: "Et godt svar sier hvor aksen begynner og slutter, hvem som har samlet tallene, og hva som er telt. Det nevner minst én ting leseren kan komme til å tro uten at diagrammet viser det." },
      { grad: 5, sp: "Gjennomfør en liten undersøkelse i klassen (minst ti svar). Skriv to avsnitt om resultatet: ett for en reklame og ett for en faktaartikkel. Begge skal være sanne. Forklar til slutt hva du valgte å utelate i reklamen.", svar: "Et godt svar viser tallene i en liten tabell, slik at leseren kan kontrollere begge tekstene. Reklamen velger det mest gunstige tallet (prosent av noe lite, gjennomsnitt i stedet for median). Artikkelen oppgir antall spurte, spørsmålet slik det ble stilt, og hva vi *ikke* kan si noe om." }
    ], antall: 1 },
    { navn: "38 kommentarer", ferd: ["l10-feilslutninger"], km: "KM14192 KM14186", inn: [
      `Innlegget til Mathias rakk å få 38 kommentarer før det ble borte. Halvard hadde tatt vare på dem. Han samlet på dårlige argumenter slik andre samler på kort.`,
      { f: `<div style="display:grid;gap:8px;max-width:600px;margin:0 auto;text-align:left">${[["1", "214 likerklikk. Så mange kan ikke ta feil."], ["2", "Hvis vi lar folk flytte bord som de vil, flytter de snart hele skolen."], ["3", "Etter at bordet ble flyttet, har det ikke vært en eneste slåsskamp. Der ser dere hva det gjorde."], ["4", "Fetteren min går i 9B, og han er kjempegrei. Det er bare bra folk i den klassen."], ["5", "Det er sant fordi han sier det, og han ville ikke sagt det hvis det ikke var sant."], ["6", "Ja vel, men hva med dem som kaster mat? Det er det ingen som skriver om."]].map(([n, s]) => `<div style="display:flex;gap:10px;align-items:flex-start;background:color-mix(in srgb,var(--ink) 6%,var(--kort));border-radius:12px;padding:9px 13px"><b style="background:${GRA10};color:#fff;border-radius:50%;min-width:1.6em;height:1.6em;display:inline-flex;align-items:center;justify-content:center">${n}</b><span>${s}</span></div>`).join("")}</div>`, t: "Seks av 38. Alle er vennlig ment." },
      `I kapittel 4 lærte du tre tankefeil som man gjerne gjør når man er sint: **personangrep, stråmann** og **falskt valg**. Her er seks til. De passer like godt når man er enig og i godt humør.`,
      { tab: [["Tankefeil", "Hva som skjer", "Spør"], ["**1 Flertallet har rett**", "Antall blir brukt som bevis.", "Hva vet de?"], ["**2 Skråplan**", "Ett lite steg må ende i katastrofe.", "Må det? Hvem stopper det på veien?"], ["**3 Falsk årsak**", "Det kom etter, altså kom det av.", "Hva annet skjedde?"], ["**4 Forhastet slutning**", "Ett eksempel gjelder alle.", "Hvor mange er undersøkt?"], ["**5 Ring**", "Påstanden er sitt eget bevis.", "Hva står igjen hvis jeg tviler?"], ["**6 «Hva med …»**", "Man bytter tema.", "Hører det til saken?"]] },
      `### Hvorfor de virker

Hver tankefeil er en god tommelfingerregel som er tøyd for langt. Det er ofte lurt å gjøre som flertallet. Kommer du til en badeplass der ingen bader, bør du kanskje la være. Små ting *kan* føre til store. Ofte skjer noe *fordi* noe annet skjedde rett før. Derfor føles argumentene riktige, og derfor hjelper det ikke å bare være smart. Man må stoppe.

Du finner feilen lettest med spørsmålet i høyre spalte. Det er mye bedre enn å rope navnet på den. Skriver du «Det er et skråplan!» i et kommentarfelt, har du rett og ingen nytte av det. Skriver du «Hva er det som gjør at det ikke stopper ved ett bord?», må den andre svare.

### Feilen er ikke fienden

Tenk på dem som steiner i skoen. De kan sitte i dine egne argumenter også, og der er de vanskeligst å kjenne. Halvard oppdaget det da han leste gjennom sitt eget innlegg om skolebussen: *Alle på Botn er enige i at bussen går for tidlig.* Han hadde spurt tre.

En siste ting må ikke bli borte. At argumentet er dårlig, betyr ikke at påstanden er gal. Kanskje *er* det bare bra folk i 9B. Fetteren er bare ikke nok til å vise det.`,
      { f: merk10(`Vi må forby matpakker med brunost. [1] I fjor fikk en gutt vondt i magen etter å ha spist brunost, [2] og tillater vi det, blir det snart geitost, og så går alle hjem med magevondt. [3] Alle jeg har snakket med, er enige. [4] Den som er for brunost, bryr seg ikke om barn. [5]`, ["Påstanden er tydelig. Det er alt godt vi kan si.", "Forhastet slutning og falsk årsak. Én gutt, og «etter» er ikke «av».", "Skråplan.", "Flertallet har rett. Hvor mange har hen snakket med?", "Personangrep og falskt valg."], { tittel: "Seks feil på fire setninger" }), t: "Det er mulig å være for et forbud og likevel synes at dette er pinlig." },
      { eks: "Et innlegg sier: «Siden skolen fikk skjermfrie friminutt, har karakterene i norsk gått opp. Skjermfrie friminutt virker.» Hva kan du svare?", f: null, los: ["**Finn formen:** Først skjedde A, så skjedde B, altså kom B av A.", "**Falsk årsak?** Kanskje. Vi vet ikke ennå.", "**Hva annet skjedde?** Ny lærer? Et annet årskull? En annen type prøver?", "**Hva ville overbevist oss?** At det samme skjedde på flere skoler, og ikke på skoler uten endringen.", "**Svar:** «Det kan godt henge sammen, og det ville vært fint. Var det noe annet nytt det året? Har noen sett på skoler som ikke gjorde det?» Du har ikke avvist påstanden. Du har spurt etter det som mangler."] },
      { feil: "Argumentet ditt er en stråmann, så du tar feil.", rett: "Jeg sa ikke at alle skal sitte sammen. Jeg sa at bordene kan stå blandet. Hva synes du om det?\n\nÅ sette navn på feilen vinner ingen over. Si hva du *mente*, og still spørsmålet på nytt." },
      { regel: "- Seks til å kjenne igjen: **flertall, skråplan, falsk årsak, forhastet slutning, ring, «hva med»**.\n- Still **spørsmålet** i stedet for å rope navnet.\n- Let i dine egne argumenter først.\n- Et dårlig argument beviser ikke at påstanden er gal.", navn: "Husk" }
    ], oppg: [
      { grad: 1, sp: "Hvilken tankefeil?\na) «Jeg fikk regn på meg etter at jeg vasket sykkelen. Slik er det alltid.»\nb) «Begynner man med sukker i kaffen, ender man med å spise bare godteri.»\nc) «Boka er god fordi den er så bra.»", svar: "a) Falsk årsak. b) Skråplan. c) Ring." },
      { grad: 2, sp: "Skriv ett spørsmål til hver av kommentarene 1, 2 og 4 som kan få den andre til å tenke seg om, uten å bli fornærmet.", svar: "For eksempel: 1: «Vet du om noen av de 214 har sjekket det?» 2: «Hva gjør at det ikke stopper med ett bord?» 4: «Så hyggelig! Kjenner du noen av de andre i klassen?»" },
      { grad: 3, sp: "Finn et argument i reklame som bygger på at mange gjør noe. Når er det et rimelig argument, og når er det en tankefeil?", svar: "Det er rimelig når mange har *prøvd* noe og kan vurdere det, for eksempel at 10 000 kunder har gitt en sykkelhjelm god karakter. Det er en tankefeil når antallet ikke sier noe om saken: «Norges mest solgte sjampo» kan være mest solgt fordi den er billig." },
      { grad: 4, sp: "Skriv et innlegg på 80 ord for noe helt urimelig (for eksempel at trapper bør avskaffes). Legg inn fire av de ni tankefeilene. Bytt med en annen, og finn dem.", svar: "Et godt innlegg får feilene til å virke naturlige, slik at leseren må lete. Fasiten din skal ha navnet på hver feil og hvor den står. Er du og leseren uenige om navnet, kan begge ha rett. Mange argumenter har to feil samtidig." },
      { grad: 5, sp: "Ta et standpunkt du er sikker på, og skriv det beste argumentet ditt. Gå gjennom det med spørsmålene i tabellen. Skriv 120–150 ord om hvilken svakhet du fant, og hvordan du ville ha rettet den.", svar: "De fleste finner en forhastet slutning (egne erfaringer) eller en falsk årsak. Rettelsen er som regel å gjøre påstanden litt mindre («ofte» i stedet for «alltid») eller å finne bedre belegg. Standpunktet kan fortsatt være det samme, og da er det sterkere." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "Strømmen din", ferd: ["l10-medier"], km: "KM14199 KM14190", inn: [
      `Iben og Hodan la telefonene ved siden av hverandre på bordet. Begge åpnet den samme tjenesten samtidig. Iben fikk innlegget til Mathias, en video om talere og reklame for hodetelefoner. Hodan fikk et klipp på somali om brødbaking, en påstand om at skolen hennes skulle legges ned (det var gammelt), og reklame for bakeformer. Ingen av dem hadde bedt om noe av det.

### Noen har valgt for deg

Det du ser, er valgt ut av en **algoritme**, en oppskrift som sorterer innhold. Den vet ikke hva som er sant eller viktig. Den vet hva folk som ligner på deg, har stoppet ved.`,
      { f: sirkel(), t: "Hver runde tar noen sekunder." },
      `Hvorfor er den laget slik? Mange av tjenestene er gratis å bruke, og de tjener penger på **annonser**. Jo lenger du blir, desto flere annonser kan de vise. Det er altså ikke meningen at du skal få vite noe. Det er meningen at du skal bli. Av og til får du vite noe likevel.

Det er ikke det samme som at alt der er dårlig. Hodan har lært å bake *muufo* av klippene sine. Poenget er at en strøm er *redigert*, akkurat som en avis er det. Forskjellen er at avisa har en redaktør med navn, som er ansvarlig for det som står, og at alle som kjøper avisa, får den samme.

### Mange strømmer, mange verdener

Får vi se hver vår verden, blir det vanskeligere å snakke sammen. Den som bare får se klipp om hvor farlig noe er, tror lett at det er vanlig. Du kan gjøre noen enkle ting med det:

- Søk etter noe med vilje, i stedet for å vente på hva som kommer.
- Følg noen du er uenig med, og som argumenterer skikkelig.
- Gå rett til en avis med redaktør når det skjer noe stort.
- Spør: *Hvorfor får akkurat jeg se dette nå?*

### Språket følger med

Digitale medier endrer også hvordan vi skriver, og det skjer raskere enn noen ordbok rekker. Se på denne tråden:`,
      { rad: [{ f: chat10([["Farmor", "Hei Iben. Gratulerer med dagen."], ["Iben", "tusen takk!!", 1], ["Iben", "er du sur?", 1], ["Farmor", "Nei? Hvorfor det."]], 330), t: "Punktum er ikke bare punktum." }, { f: chat10([["Halvard", nn("kjem du i mårå")], ["Hodan", nn("jau, viss æ rekk bussen"), 1], ["Halvard", nn("tar du me det derre du veit")], ["Hodan", nn("sjølvsagt"), 1]], 330), t: "Dialekt på skjerm." }] },
      `Tre ting er verdt å se etter:

**Tegn får ny betydning.** For farmor avslutter punktum en setning. For Iben er setningen alt slutt når meldingen er sendt, og da betyr et punktum noe *ekstra*. Ingen av dem tar feil. De har lært å skrive i hver sin tid.

**Tale blir skrift.** Mange skriver dialekt i meldinger, både de som har bokmål og de som har nynorsk som hovedmål. Trolig har aldri så mange skrevet slik de snakker, og det hver eneste dag.

**Ord reiser fort.** Et uttrykk kan komme fra et spill, et klipp eller en låt, bli brukt av alle i tre måneder og så være flaut. Noen blir igjen. *Å blokkere* betydde noe annet for foreldrene dine.

### Og så er det maskinene

Stadig mer av det vi leser, er skrevet av språkmodeller. I Medietilsynets undersøkelse fra 2026 svarte over 70 prosent av 15–18-åringene at de selv brukte KI-tjenester. Tekstene er ofte feilfrie og glatte. Leser vi mange av dem, begynner vi å skrive likt. Derfor er det du lærte i forrige delkapittel, også et språkråd: Bruk ord som er *dine*, og detaljer som bare finnes der du har vært.`,
      { eks: "Et klipp med 2 millioner visninger sier at et vanlig mattilsetningsstoff er forbudt i alle andre land. Hvorfor får du se det, og hva gjør du?", f: null, los: ["**Hvorfor jeg?** Du stoppet kanskje ved et klipp om mat i går. Klipp som skremmer, holder på folk, så de blir vist oftere.", "**Hva tjener avsenderen på det?** Se på profilen. Selger hen kosttilskudd?", "**Er det sant?** «Alle andre land» er lett å motbevise. Ett land er nok. Søk hos Mattilsynet.", "**Visninger er ikke bevis.** To millioner har *sett* det. Det sier ingenting om hvor mange som har sjekket det.", "**Gjør noe med strømmen:** Velg «ikke interessert». Algoritmen lærer av det også."] },
      { feil: "Ungdom ødelegger språket når de skriver meldinger.", rett: "Ungdom skriver på én måte i meldinger og på en annen i en søknad, og de fleste vet forskjellen.\n\nSkriv om det som et *skifte* mellom situasjoner. Er det noen som ikke får til å skifte, er det et argument for å øve, ikke mot meldinger." },
      { regel: "- En strøm er **redigert**, men uten redaktør.\n- Oppmerksomheten din er varen.\n- Spør: *Hvorfor får akkurat jeg se dette nå?*\n- Digitalt språk er en **tilpasning** til situasjonen.\n- Alle blir påvirket. Også den som tror at det bare gjelder de andre.", navn: "Husk" },
      { snakk: "Legg telefonene ved siden av hverandre, som Iben og Hodan, og sammenlign de fem første tingene dere får se. (Vis bare det dere har lyst til.) Hva tror algoritmen at dere er interessert i? Hvor tar den feil?" }
    ], oppg: [
      { grad: 1, sp: "Sant eller usant?\na) En algoritme vet hva som er sant.\nb) Mange gratis tjenester tjener penger på annonser.\nc) Alle som bruker samme tjeneste, får se det samme.", svar: "a) Usant. b) Sant. c) Usant." },
      { grad: 2, sp: "Skriv en melding på fire ord som kan virke sint på noen og vennlig på andre. Hva er det som avgjør?", svar: "For eksempel: «Ok. Gjør som du vil.» Punktum, lengde og hvem som sender den, avgjør. Kommer den fra en som pleier å skrive slik, er den nøytral. Kommer den fra en som ellers skriver «okei gjør det!», er den ikke det." },
      { grad: 3, sp: "Finn tre ord eller uttrykk du bruker på nett som foreldrene dine ikke bruker. Forklar hvor de kommer fra, og om du tror de blir værende.", svar: "Et godt svar har en begrunnet gjetning om opphavet (spill, engelsk, en bestemt person) og et argument for varigheten: Ord som fyller et hull i språket, blir oftere værende enn ord som bare viser at man er med." },
      { grad: 4, sp: "Sammenlign hvordan den samme nyheten blir presentert i en nettavis og i et kort klipp. Se på åpningen, språket, kildene og hva som mangler. Skriv 150 ord.", svar: "Et godt svar siterer kort fra begge. Klippet har ofte en krok i første sekund, muntlig språk og ingen kildeliste. Avisa har en ansvarlig redaktør, navn på journalisten og flere sider av saken. Klippet kan til gjengjeld være lettere å forstå, eller vise noe avisa bare beskriver." },
      { grad: 5, sp: "«Digitale medier har gjort oss til bedre skrivere.» Drøft påstanden på 250–300 ord. Bruk minst ett eksempel på hvordan språket er endret, og minst én kilde.", svar: "For: Unge skriver mer enn noen gang, de tilpasser språket til mottakeren, og dialekt og minoritetsspråk har fått plass i skrift. Mot: Tekstene er korte, mange leser mindre sammenhengende, og KI kan ta over øvingen. Et godt svar definerer hva «bedre» betyr, og skiller mellom det vi vet og det vi tror." }
    ], antall: 1 },
    { navn: "Test deg selv", km: "KM14190 KM14192 KM14199", inn: [
      `Uka etter kom det en ny tekst i gruppa. Ingen hadde signert den:`,
      { f: chat10([["ukjent", "OBS!! Kommunen har bestemt at Nesbotn skal deles igjen fra høsten. 80 % av foreldrene er for. En forsker har bevist at blandede bord gir dårligere karakterer. Som Snorre sa: «Sammen er vi svake.» Del før de stopper det!"]], 560), t: "Vist 312 ganger på to timer." },
      `Nå er det din tur til å gjøre det Halvard, Hodan og Vilde gjorde. Gå gjennom meldingen i rolig tempo. Det er sju steder å stoppe.

### En framgangsmåte

Begynn med det som er lettest å kontrollere. Et vedtak i en kommune står i et møtereferat, og møtereferater er offentlige. Finnes det ikke der, trenger du egentlig ikke å gå videre, men gjør det likevel. Du kommer til å møte disse grepene hver for seg.

**80 prosent** er en andel. Av hvem? Er det spurt fem foreldre, er det fire av dem. Finnes det ikke noe antall, noen dato eller noe spørsmål, finnes det heller ingen undersøkelse å stole på.

**En forsker** uten navn er ingen. Det er et av de vanligste triksene, for ordet låner bort tilliten sin. En ekte forsker har navn, et sted hen arbeider, og en artikkel du kan finne. *Bevist* er også et ord å stusse over. Forskere skriver oftere at noe *tyder på* noe.

**Snorre** har du møtt i kapittel 2. Du vet hvordan han skriver, og du vet hvordan man leter.

### Hva sier du?

Når du har sjekket, sitter du igjen med noe du vet, og noe du ikke vet. Den som svarer «Dette er LØGN!!!», har rett, men høres ut akkurat som meldingen. Prøv å skrive et svar som er kortere, roligere og lettere å kontrollere enn det du svarer på.

> «Jeg finner ikke noe vedtak i møtereferatene fra kommunen (sjekket i dag). Vet noen hvor dette kommer fra? Inntil da deler jeg det ikke.»

Der har Vilde brukt 24 ord. Hun sier hva hun har gjort, hva hun fant, og hva hun ikke vet. Den siste setningen forteller hva hun gjør, uten å si hva andre skal gjøre.

### Hvorfor virker det likevel?

Selv når alt er feil, kan en slik melding gjøre skade. Noen husker påstanden og glemmer rettelsen. Derfor bør en rettelse begynne med det som er *sant*, og ikke med å gjenta det som er galt. «Nesbotn skal fortsette som én skole» er en bedre åpning enn «Det er ikke sant at Nesbotn skal deles».

### Når det er en du kjenner

De fleste falske meldinger får du ikke fra fremmede. Du får dem fra en onkel, en venninne eller en trener, og de sender dem fordi de bryr seg om deg. Da er det lite lurt å svare slik at alle i gruppa ser det. Skriv til den ene:

- Begynn med det dere er enige om. *Jeg ble også stresset da jeg så den.*
- Fortell hva du *gjorde*, ikke hva den andre burde ha gjort. *Jeg lette i referatene og fant ingenting.*
- Gi en vei ut. *Kanskje den som sendte den først, har misforstått?*

Folk skifter sjelden mening mens andre ser på. Mathias slettet innlegget sitt samme kveld, og det var ikke fordi noen vant over ham.

Et siste råd gjelder deg selv. Kommer du til å dele noe som viser seg å være feil, så si det samme sted som du delte det. Det er ubehagelig i omtrent et minutt. Etterpå er du en som folk tror på.`
    ], oppg: [
      { grad: 1, sp: "Hva i meldingen er laget for at du skal føle noe før du tenker? Finn to ting.", svar: "«OBS!!» og «Del før de stopper det!». Også «skal deles igjen» kan gjøre folk redde eller glade." },
      { grad: 2, sp: "Hvilke spørsmål må du få svar på før «80 % av foreldrene er for» betyr noe?", svar: "Hvor mange er spurt? Når? Hvem spurte? Hvordan lød spørsmålet? Var det tilfeldig hvem som svarte, eller bare dem som var ivrige?" },
      { grad: 3, sp: "«Blandede bord gir dårligere karakterer.» Tenk deg at det *er* funnet en sammenheng. Gi to andre forklaringer enn at bordene er årsaken.", svar: "For eksempel: Det første året etter en sammenslåing kan være urolig på mange måter, og karakterene kan ha gått ned av den grunn. Eller prøvene kan ha vært vanskeligere det året. Eller lærerne på de to skolene satte karakterer ulikt før, og nå er de samkjørt." },
      { grad: 4, sp: "Skriv en rettelse på 60–80 ord til gruppa. Begynn med det som er sant.", svar: "For eksempel: «Nesbotn fortsetter som én skole. Det står i referatet fra kommunestyret, som ligger på kommunens nettside. Meldingen som går rundt, viser til en undersøkelse og en forsker, men verken navn eller tall er oppgitt, og vi har ikke funnet dem. Snorre har heller ikke skrevet setningen. Lurer du på noe, så spør på kontoret.»" },
      { grad: 5, sp: "Lag en falsk melding om noe helt ufarlig (for eksempel at skolens klokke går baklengs), der du bruker fire av grepene fra kapitlet. Skriv deretter 150 ord der du avslører den. Meldingen skal aldri sendes til noen, og det skal stå *øvelse* på arket.", svar: "Et godt svar viser at du kjenner grepene fra innsiden: hastverk, tall uten kilde, en navnløs ekspert, et falskt sitat, et ekte bilde i feil sammenheng. Avsløringen går fram i rekkefølge: stopp, se, gå ut, finn kilden, si hva du vet." }
    ] }
  ],
  sam: ["Stopp, se, gå ut, finn kilden. Si hva du vet, og ikke mer.", "Det hyggelige slipper lettere gjennom enn det som gjør oss sinte.", "En kilde er noe leseren kan gå til og kontrollere. En språkmodell er ikke det.", "Spør et tall: Av hva? Hva er telt? Mot hva? Hvem har talt?", "Samtidig betyr ikke derfor.", "En strøm er redigert, men uten redaktør."],
  samf: BOKER["norsk-10"].v.under10(saaLangt10(7), BOKER["norsk-10"].v.kjede10("Når du lurer på om noe er sant", [["Stopp", "hva får det|deg til å føle?", ROD10], ["Se", "passer bilde,|tid og sted?", BOTN10], ["Gå ut", "hva sier|andre?", NES10], ["Finn kilden", "hvem kan|vite det?", GRO10], ["Si fra", "det du vet,|og ikke mer", LIL10]]), BOKER["norsk-10"].v.kjede10("Fire spørsmål til et tall", [["Av hva?", "er grunntallet|stort eller lite?", GRA10], ["Hva er telt?", "hvordan er|det definert?", GRA10], ["Mot hva?", "antall eller|andel?", GRA10], ["Hvem?", "hvem har talt,|og når?", GRA10]], false)) }
]];
}
