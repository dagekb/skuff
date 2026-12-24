/* Norsk 9, kapittel 9: Ord for Alma (nynorsk II: s9-nynorsk-4, s9-nynorsk-rett, s9-nynorsk-skriv). Alle nynorsktekster går gjennom nn() og er kontrollert i Nynorskordboka. Almas brev følger riksmålet av 1907. */
{
const { nn, r9, c9, p9, t9, ark9, aapner9, merk9, boks9, avsn9, brev9, bevis9, avis9, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9 } = BOKER["norsk-9"].v;
const HA = nn(`Kjære Alma!

Eg har byrja på dette brevet fem gonger. Adressa fekk eg av presten.

No har eg vore elev hos ein fotograf her i byen sidan i haust. Det er ikkje det store atelieret i København. Det er eit lite rom med dårleg lys, og kaffien må eg koke sjølv. Men eg er den einaste som får ta bilete av ungane, for dei sit stille hos meg.

Først var eg sint på deg. Så var eg sint på meg sjølv, fordi eg ikkje var sint nok. Eg hadde fått ei unnskyldning til å bli heime, og ho hadde eit komma i seg.

Eg gjekk frå forhøyret før det var slutt. Det har eg ikkje gløymt. Eg spurde deg aldri om det var du. No spør eg.`);
const AS = `Kjære Hanna!

Tak for brevet. Jeg har læst det mange ganger, og jeg har drukket kaffe til.

Jeg la til tre ord i et telegram en gang, og dem betalte jeg for. Mer end det har jeg aldrig lagt til.

Det andet du vil vite, kan jeg ikke svare paa uten at svare for en til. Du faar heller være sint. Det er du god til.

Jeg sitter i en butik og tæller knapper. Kom hit naar du har lært at ta billeder. Jeg skal sitte helt stille.`;
const STEG = nn(`Det er elleve steg frå kjøkkenbordet til døra. Eg har talt dei. Eg tel alt, det er blitt ein uvane.

Ho har lagt papiret framfor meg og spør om det ikkje er rart. Jau, seier eg. Det er det einaste sanne eg får til.

Om eg seier det no, rekk ho skipet på fredag. Men då må eg seie resten òg. Det er resten som er for tung.

Koppen er varm. Ho har gitt meg den med blå kant, slik ho alltid gjer. Ho trur framleis at eg er den som bruker å sitje her.

Eitt steg. To. Eg kunne ha snudd på fire. På sju høyrer eg at ho flyttar stolen min inn til bordet.

Elleve.

Ute er det stille. Måndag kunne ein ikkje høyre sitt eige namn i vinden. I dag høyrer eg alt.`);
const FOTO = nn(`Kva skjedde med Hanna? Ho reiste til Trondheim og vart elev hos ein fotograf. Sjefen hennar var ein streng mann, men han forstod at ho hadde evner. Bileta hennar vart kjende i heile byen, for ho kunne få barn til å sitje stille.

I 1919 opna ho sitt eige atelier. Der vart det teke bilete av nesten alle i bydelen. Når ho viste fram det eldste biletet sitt, sa ho aldri kven guten var.`);
const kort2 = (l, h = 60) => { const n = Math.ceil(l.length / 2); return ark9(640, n * (h + 10) + 4, l.map(([a, b, f], i) => { const x = i % 2 ? 326 : 4, y = 4 + Math.floor(i / 2) * (h + 10); return r9(x, y, 310, h, `color-mix(in srgb,${f} 14%,var(--kort))`, 6, `stroke="${f}" stroke-width="2"`) + t9(x + 155, y + 25, a, { s: 17, v: 500, f: "var(--ink)" }) + t9(x + 155, y + 49, b, { s: 19, v: 700, f }); }).join(""), l.map(x => x[0] + ": " + x[1]).join(". "), 600); };
const eie = () => ark9(640, 208, [["Bokmål", "min bok", "vårt hus", "hennes bil", GRA9], ["Nynorsk", "boka mi", "huset vårt", "bilen hennar", GRO9]].map((r, i) => t9(96, 50 + i * 106, r[0], { s: 20, a: "end" }) + r.slice(1, 4).map((o, k) => r9(112 + k * 176, 12 + i * 106, 168, 60, `color-mix(in srgb,${r[4]} 15%,var(--kort))`, 6, `stroke="${r[4]}" stroke-width="2.2"`) + t9(196 + k * 176, 49 + i * 106, o, { s: 21, v: 700 })).join("")).join("") + [0, 1, 2].map(k => p9(`M${196 + k * 176} 76V106M${188 + k * 176} 98L${196 + k * 176} 108L${204 + k * 176} 98`, "none", GRO9, 3)).join(""), "Min bok blir boka mi. Vårt hus blir huset vårt. Hennes bil blir bilen hennar.", 580);

const passiv9 = () => { const b = (x, y, w, s, f) => r9(x, y, w, 46, `color-mix(in srgb,${f} 16%,var(--kort))`, 6, `stroke="${f}" stroke-width="2.4"`) + t9(x + w / 2, y + 30, s, { s: 20 }), h = (y, s, u) => t9(8, y + 22, s, { s: 20, a: "start", v: 700 }) + t9(8, y + 44, u, { s: 17, a: "start", v: 500 });
  return ark9(640, 262, h(6, "Aktiv", "hvem først") + b(150, 6, 120, "Hanna", BLA9) + b(278, 6, 80, "les", GRA9) + b(366, 6, 120, "brevet", OKR9)
    + h(110, "Passiv", "hva først") + b(150, 110, 120, "Brevet", OKR9) + b(278, 110, 130, "blir lese", GRA9) + b(416, 110, 140, "av Hanna", BLA9) + p9("M426 55C426 88 210 76 210 106", "none", OKR9, 2.8) + p9("M210 55C210 88 486 76 486 106", "none", BLA9, 2.8, `stroke-dasharray="7 6"`)
    + h(206, "Hjelpeverb", "+ -ast") + b(150, 206, 120, "Brevet", OKR9) + b(278, 206, 80, "må", GRA9) + b(366, 206, 120, "lesast", GRA9), "Aktiv: Hanna les brevet. Passiv: Brevet blir lese av Hanna. Med hjelpeverb og endelsen -ast: Brevet må lesast.", 540); };
BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Ord for Alma", f: aapner9(9), laer: ["å bruke passiv, eiendomsord og tidsuttrykk på nynorsk", "å finne og rette bokmål som har sneket seg inn i en nynorsktekst", "å skrive monolog, debattinnlegg og andre sjangrer på nynorsk", "å velge ord som er nøyaktige, ikke bare riktige"],
  inn: [`Sunniva hadde spart to brev til slutt. De lå i det nest siste kapitlet av romanen, og hun hadde håpet at Ylva ikke hadde kommet så langt. Det hadde Ylva.`,
    { f: bevis9("K", "Hanna til Alma (side 140)", brev9(HA, { sted: "Trondhjem, 2. mars 1913", hils: "Hanna", b: 610 })) },
    { f: bevis9("L", "Svaret (side 141)", brev9(AS, { sted: "Aalesund, 20. mars 1913", hils: "Alma", b: 610 })) },
    `«Mer end det har jeg aldrig lagt til», leste Sunniva. ${nn("«Kor mykje tydelegare kan ho seie det?»")}

«Ganske mye tydeligere», sa Ylva. «Hun kunne skrevet *nei*.»

De så på hverandre, og så begynte begge å le. Ingunn lot dem holde på litt.`],
  del: [
    { navn: "Passiv og eiendomsord", ferd: ["s9-nynorsk-4"], km: "KM14191", inn: [
      `«Oversett svaret til nynorsk», sa Ingunn. «Da må dere bestemme dere for hva hun faktisk sier.» Birk begynte: ${nn("*Dei betalte eg for.*")} Så stoppet han ved *la til*. Når du flytter en tekst fra ett språk til et annet, får du øye på hvert eneste ord.

Tre ting skiller seg ut når teksten blir litt lengre: passiv, eiendomsord og tidsuttrykk.

### Passiv: *blir* eller *vert*

På bokmål finnes to slags passiv i presens: *maten blir laget* og *maten lages*. På nynorsk bruker vi som regel bare den første: ${nn("*maten blir laga*")} eller ${nn("*maten vert laga*")}. Husk samsvaret fra kapittel 5: ${nn("*Brevet blir skrive. Breva blir skrivne.*")}

Etter **hjelpeverb** som *må, kan, skal, bør* har nynorsk likevel en kort form, og den slutter på **-ast**:`,
      { f: kort2([["Boka blir lånt ut.", nn("Boka blir lånt ut."), GRO9], ["Boka kan lånes.", nn("Boka kan lånast."), BLA9], ["Døra åpnes klokka åtte.", nn("Døra blir opna klokka åtte."), GRO9], ["Døra må åpnes.", nn("Døra må opnast."), BLA9]]), t: "Øverst i hver rute: bokmål. Under: nynorsk. Blått: etter hjelpeverb." },
      `Noen få verb har *-st* i seg og er ikke passiv i det hele tatt: ${nn("*dei møtest, det finst, eg synest*")}. De beskriver noe man gjør med hverandre, eller noe som bare er.

Husk også spørsmålet fra kapittel 8. ${nn("*Telegrammet vart endra*")} skjuler like mye på nynorsk som på bokmål. Av hvem?

### Eiendomsordet kommer etterpå`,
      { f: eie(), t: "Substantivet først, i bestemt form. Så eiendomsordet." },
      `Eiendomsordet retter seg etter det man *eier*, ikke etter eieren: ${nn("*koppen min, boka mi, brevet mitt, breva mine*")}. Mange dialekter gjør det samme, også der folk skriver bokmål.

Genitiv med *-s* (*naboens hytte*) er sjelden på nynorsk. Skriv ${nn("*hytta til naboen*")} eller ${nn("*naboen si hytte*")}. I den siste retter *si* seg også etter det man eier: ${nn("*Hanna sin kopp, Hanna si bok, Hanna sitt brev*")}.

Vær oppmerksom på *til*. ${nn("*Brevet til Alma*")} kan være brevet hun eier, brevet hun har skrevet, eller brevet hun skal få. I en rettssak er det tre forskjellige brev. Da er ${nn("*Alma sitt brev*")} eller ${nn("*brevet frå Alma*")} tryggere. Se også om du trenger eiendomsordet i det hele tatt: ${nn("*Ho tok på seg kåpa*")} er nok. Alle skjønner hvem sin kåpe det var.

### Når var det?

Tidsuttrykk må læres som hele biter:`,
      { tab: [["Bokmål", "Nynorsk", "Bokmål", "Nynorsk"], ["for to år siden", nn("for to år sidan"), "mandag", nn("måndag")], ["om to uker", nn("om to veker"), "tirsdag", nn("tysdag")], ["i morgen", nn("i morgon"), "lørdag", nn("laurdag")], ["fremdeles", nn("framleis"), "nå", nn("no")], ["noen ganger", nn("nokre gonger"), "hvor lenge", nn("kor lenge")]] },
      { eks: "Skriv på nynorsk: «Hannas brev ble skrevet for over hundre år siden, men det kan fremdeles leses.»", los: ["**Genitiv:** *Hannas brev* blir " + nn("*Hanna sitt brev*") + ". *Brevet til Hanna* er også god nynorsk, men her kunne noen tro at det var hun som fikk det.", "**Passiv i fortid:** *ble skrevet* blir " + nn("*vart skrive*") + " eller " + nn("*blei skrive*") + ". Brevet er intetkjønn, altså *skrive*.", "**Tid:** *for over hundre år siden* blir " + nn("*for over hundre år sidan*") + ".", "**Hjelpeverb + passiv:** *kan leses* blir " + nn("*kan lesast*") + ".", "**Hele:** " + nn("«Hanna sitt brev vart skrive for over hundre år sidan, men det kan framleis lesast.»")] },
      { feil: nn("Maten lages på kjøkkenet, og min bror hjelper til."), rett: nn("Maten blir laga på kjøkenet, og bror min hjelper til.") + "\n\nPassiv med *blir*, og eiendomsordet etterpå. *Kjøken* har én *k* på nynorsk. *Bror min* står uten bestemt form, slik som *mor mi* og *far din*." },
      { regel: "- Passiv: *blir* eller *vert* + partisipp. Ikke *-es*.\n- Etter hjelpeverb: *-ast* (" + nn("*kan lesast, må opnast*") + ").\n- Eiendomsordet etter: " + nn("*boka mi, huset vårt*") + ".\n- Eier med *til* eller *sin, si, sitt*, ikke med *-s*.\n- Tidsuttrykk pugges.", navn: "Kort fortalt" }
    ], oppg: [
      { grad: 1, sp: "Skriv på nynorsk:\na) min kopp\nb) vårt brev\nc) hennes bok\nd) dine venner", svar: nn("a) koppen min b) brevet vårt c) boka hennar d) venene dine") + " (*Venane dine* er også riktig.)" },
      { grad: 2, sp: "Skriv på nynorsk:\na) Døra må lukkes.\nb) Brevene leses høyt.\nc) Det skjedde for tre uker siden.", svar: nn("a) Døra må lukkast (eller: må latast att). b) Breva blir lesne høgt. c) Det skjedde for tre veker sidan.") },
      { grad: 3, sp: "Oversett det tredje avsnittet i svaret til Alma («Jeg la til tre ord …») til nynorsk. Er det noe i meningen du måtte ta stilling til?", svar: nn("«Eg la til tre ord i eit telegram ein gong, og dei betalte eg for. Meir enn det har eg aldri lagt til.»") + " Man må ta stilling til *Mer end det*: Gjelder det ord, eller gjelder det alt, også et komma? På begge språk er det åpent." },
      { grad: 4, sp: "Skriv åtte setninger på nynorsk om hvordan et brev ble sendt i 1911 eller en pakke sendes i dag. Bruk passiv i minst fem setninger, og *-ast* i minst to.", svar: nn("For eksempel: «Pakken blir levert på butikken. Så blir ein lapp limt på. Lappen må ikkje rivast av. Om kvelden blir pakkane henta. Dei blir køyrde til terminalen og blir sorterte etter stad. Neste dag kan pakken hentast.»") },
      { grad: 5, sp: "Skriv en regel eller en instruks på nynorsk (80–120 ord) i to utgaver: først med mye passiv, så med *du* og aktive verb. Hvilken er best, og når ville den andre passet bedre?", svar: "Den aktive utgaven er nesten alltid lettere å følge («Lukk døra» i stedet for " + nn("«Døra skal lukkast»") + "). Passiv kan passe når regelen gjelder alle, eller når det viktige er tingen og ikke personen. Kontroller at *-ast* bare står etter hjelpeverb." }
    ], antall: 1 },
    { navn: "Rett en nynorsktekst", ferd: ["s9-nynorsk-rett"], km: "KM14191 KM14194", inn: [
      `Noah ville skrive om hva som skjedde med Hanna. Han skrev på nynorsk uten å spørre noen, og det var modig. Her er første utkast. Les det høyt før du leser videre. Hvor stopper du, og hvorfor akkurat der?`,
      { f: boks9(`<b style="display:block;margin-bottom:.4em">Utkast 1</b>` + avsn9(`Kva skjedde med Hanna? Hun reiste til Trondheim og ble elev hos ein fotograf. Sjefen hennes var ein streng mann, men han forstod at ho hadde evner. Bileta hennar vart kjent i heile byen, for ho kunne få barn til å sitje stille.

I 1919 åpnet ho sitt eige atelier. Der tas det bilete av nesten alle i bydelen. Når ho viste fram det eldste biletet sitt, sa ho aldri hvem gutten var.`), { b: 600 }) },
      `Alle blander litt når de skriver sidemål. Det viktige er å **oppdage** det når du leser gjennom, og da hjelper det ikke å se etter alt på en gang. Ta tre runder:

### Runde 1: småordene

Pronomen, spørreord og bindeord. De er korte, de er mange, og det er få av dem å lære: ${nn("*eg, ho, dei, hennar, kven, kva, korleis, ikkje, frå, men, sjølv om*")}. Noah hadde tre feil her: *Hun, hennes* og *hvem*.

### Runde 2: verbene

Fortid, presens og partisipp. Her fant han fire: *ble* og *åpnet*, *tas* (passiv med *-s*) og *kjent*, som skulle vært flertall: ${nn("*bileta … vart kjende*")}.

### Runde 3: substantivene

Kjønn og endelser. Én feil: *gutten*. På nynorsk heter det ${nn("*guten*")}, med én t.

Så leste han alt en siste gang, bare for å høre om det var en god tekst. Der oppdaget han noe ingen retterunde hadde fanget opp: Den siste setningen var den beste han hadde skrevet i år, og han hadde ikke tenkt over den.`,
      { f: merk9(FOTO.replace("Ho reiste", "Ho [1] reiste").replace("vart kjende", "vart kjende [2]").replace("vart det teke", "vart det teke [3]").replace("guten var.", "guten var. [4]"), ["Pronomenet var feil i første setning, men riktig i den tredje. Slik er det ofte: Vi kan det, men glemmer det.", "Partisippet står etter *vart* og må passe til *bileta*.", "Passiv i fortid, ikke *tas*.", "Hvilken gutt er det? Les bevis F en gang til."], { tittel: "Ferdig" }) },
      `### Hvorfor akkurat tre runder?

Øyet finner det det leter etter. Ber du det finne *feil*, vet det ikke hva det skal se etter, og da glir det over teksten og nikker. Ber du det finne *pronomen*, stopper det på hvert eneste ett. Derfor går tre raske runder fortere enn én grundig.

Du kan bytte ut rundene når du blir kjent med dine egne feil. Skriver du alltid *noe* i stedet for ${nn("*noko*")}, får det ordet en egen runde til det sitter. En **feilliste** med tre linjer, limt på innsida av permen, er bedre enn en grammatikk du aldri åpner.

### Ord som lurer deg

Noen feil ser riktige ut, fordi begge ordene finnes:

- ${nn("*viste*")} (av *å vise*) og ${nn("*visste*")} (av *å vite*)
- ${nn("*da*")} og ${nn("*då*")} er begge tillatt. Velg én.
- ${nn("*bilete*")} og ${nn("*bilde*")}, ${nn("*sitje*")} og ${nn("*sitte*")}, ${nn("*først*")} og ${nn("*fyrst*")}: Alle er riktige. Velg, og hold fast ved valget.

Retteprogrammet på maskinen tar mye, men det vet ikke om du mente *viste* eller *visste*. Det kan heller ikke høre at en setning er bokmål med nynorske endelser.`,
      { eks: "Finn feilene i setningen: «Når ho kom hjem, viste ho ikkje hva hun skulle gjere.»", los: ["**Runde 1, småord:** *Når* om én gang i fortid blir " + nn("*då* (eller *da*)") + ". *Hva* blir " + nn("*kva*") + ", og *hun* blir " + nn("*ho*") + ".", "**Runde 2, verb:** Mente skribenten *vise* eller *vite*? Hun *visste* ikke.", "**Runde 3, substantiv og andre ord:** *Hjem* blir " + nn("*heim*") + ".", "**Ferdig:** " + nn("«Då ho kom heim, visste ho ikkje kva ho skulle gjere.»")] },
      { feil: "Jeg har kjørt teksten gjennom retteprogrammet, så den er feilfri.", rett: "Retteprogrammet fant fem feil. Jeg fant tre til da jeg leste høyt.\n\nMaskinen kjenner ordene. Du kjenner meningen." },
      { regel: "1. **Småord:** " + nn("*eg, ho, dei, kva, kven, ikkje, frå*") + ".\n2. **Verb:** fortid, *blir* + partisipp, samsvar.\n3. **Substantiv:** *-ar, -ane, -er, -ene, -a*.\n4. Les høyt. Er det en god tekst?\n5. Lag din egen **feilliste** med de tre feilene du gjør oftest.", navn: "Tre runder og en til" }
    ], oppg: [
      { grad: 1, sp: "Rett ett ord i hver setning:\na) Eg veit ikkje hvem det er.\nb) Dei kommer i morgon.\nc) Jeg har to brør.", svar: nn("a) kven b) kjem c) Eg") },
      { grad: 2, sp: "*Viste* eller *visste*?\na) Alma ___ det onsdag.\nb) Hanna ___ henne telegrammet.\nc) Ingen ___ kva som hadde hendt.\nd) Peder ___ veg.", svar: nn("a) visste b) viste c) visste d) viste") },
      { grad: 3, sp: "Rett teksten i tre runder, og skriv hvor mange feil du fant i hver runde:\n«Søsteren min har skrive to bøker. Bøkene er skrive på nynorsk. Hun sier at det tas for lite hensyn til barn som lærer nynorsk hjemme.»", svar: nn("«Syster mi har skrive to bøker. Bøkene er skrivne på nynorsk. Ho seier at det blir teke for lite omsyn til barn som lærer nynorsk heime.»") + " Småord: 2 (Hun, hjemme). Verb: 3 (er skrive, sier, tas). Substantiv og eiendomsord: 2 (Søsteren min, hensyn). *Søstera mi* er også riktig." },
      { grad: 4, sp: "Finn en nynorsktekst du har skrevet før (eller skriv 120 ord nå). Rett den i tre runder. Lag en feilliste med tre punkter og en huskeregel til hvert.", svar: "Et godt svar viser feilene som mønstre («Jeg glemmer samsvar etter *er*») og ikke som enkeltord. Huskereglene er dine egne, for eksempel «Er det flere? Da må partisippet ha *-ne*»." },
      { grad: 5, sp: "Lag en lærerik «feiltekst» på nynorsk på 80–100 ord med åtte feil: tre i småord, tre i verb og to i substantiv. Bytt med en annen, og rett. Skriv til slutt fasit med forklaring til hver feil.", svar: "Vurder om feilene er slike som folk faktisk gjør, og om alt annet er riktig. Slå opp hver form i ordboka: Er formen tillatt, er den ikke en feil. Forklaringene viser til en regel, ikke bare til riktig svar." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "Skriv på nynorsk", ferd: ["s9-nynorsk-skriv"], km: "KM14191 KM14188", inn: [
      nn(`Dette delkapittelet har Sunniva skrive. Ho meinte at det måtte vere på nynorsk, elles var det som å lære å symje på land.

### Tenk på nynorsk frå starten

Mange skriv først på bokmål og set om etterpå. Då blir teksten stiv, og du får dobbelt arbeid. Prøv heller dette: Skriv enklare enn du pleier, men skriv på nynorsk heile vegen. Manglar du eit ord, set du ein strek og går vidare. Slå opp til slutt.

Sjangrane er dei same på begge skriftspråka. Ein monolog treng ei stemme. Eit innlegg treng ei meining. Ein nyhendeartikkel treng det viktigaste først.

### Ein monolog

I ein **monolog** er det éin person som snakkar eller tenkjer. Eg skreiv om Alma den onsdagen. Eg veit ikkje kva ho tenkte. Difor har eg halde meg til det ho kan ha høyrt, sett og talt:`),
      { les: "Elleve steg", av: "Sunniva, 9B", tekst: STEG },
      nn(`Legg merke til kva som ikkje står der. Ho seier ikkje kva «resten» er. Det veit ikkje eg heller. Når du skriv om nokon som held noko tilbake, kan du la dei gjere det i teksten òg.

Språket er enkelt. Setningane er korte, og verba er vanlege: *tel, seier, høyrer, flyttar*. Eg slo opp tre ord: *uvane, framleis* og *rekkje*. Det var nok.

### Eit debattinnlegg

Samir hadde aldri skrive nynorsk frivillig før. Så gjorde han det likevel, og her er starten på det første utkastet og heile det siste:`),
      { f: merk9(nn(`Eg meiner at skulen burde ha meir nynorsk. Nynorsk er viktig. Det er mange som ikkje kan det så godt. [1] Det er eit problem. [2] Difor bør ein gjere noko med det. [3]`), [nn("Kven? Kor mange? Lesaren ser ingenting."), nn("Kvifor er det eit problem, og for kven?"), nn("Kva då? Eit innlegg må våge å seie det.")], { tittel: nn("Utkast") }) },
      { f: merk9(nn(`**Gi oss éin nynorsk dag i veka**

Eg har skrive nynorsk i fire timar i år. Eg har rekna på det. [1] Likevel ventar alle at eg skal kunne det. Ingen lærer å spele gitar av fire timar.

Lat torsdag vere nynorskdag. Meldingane på skjermane, menyen i kantina og beskjedane frå rektor kan vere på nynorsk den dagen. [2] Det kostar ingenting, og vi får sjå orda utan å måtte pugge dei.

Nokon vil seie at det er synd på dei som strevar med norsk frå før. Det er eit godt poeng. [3] Difor skal det vere lov å lese, ikkje plikt å skrive.

Fire timar held ikkje. Eg vil gjerne ha fleire torsdagar.`), [nn("Eit tal, og ein person som står for det."), nn("Eit framlegg som let seg gjere. Ein kan sjå det for seg."), nn("Han tek motargumentet på alvor og endrar framlegget.")], { tittel: "9B Nytt: Debatt" }), t: nn("Samir, 9B. Merk at han brukar *gi* og *lat*. *Gje* og *la* er òg rette.") },
      nn(`Dei fleste endringane handlar ikkje om nynorsk. Dei handlar om å ha noko å seie. Når du veit kva du vil seie, kjem orda lettare.

### Ver litt modig

Den vanlegaste feilen er å berre bruke trygge ord. Då blir alt *bra, fint* og *viktig*. Slå opp eitt nytt ord til kvar tekst. *Løyndom* er betre enn *hemmelegheit*, synest eg, og *å tvile* seier meir enn *å vere usikker*.`),
      { eks: nn("Skriv om til god nynorsk: «Det er en kjensgjerning at mange ungdommer har en opplevelse av å ikke bli hørt.»"), los: nn("**Kva er meininga?** Mange unge kjenner at ingen høyrer på dei.|**Stryk det som ikkje trengst:** *Det er en kjensgjerning at* kan strykast.|**Byt tungt substantiv mot verb:** *har en opplevelse av* blir *kjenner* eller *opplever*.|**Ver aktiv:** Kven høyrer ikkje? *Ingen høyrer på dei.*|**Ferdig:** «Mange unge kjenner at ingen høyrer på dei.»").split("|") },
      { feil: nn("Eg skriv på bokmål først, og så byter eg ut orda."), rett: nn("Eg skriv på nynorsk med ein gong, lagar strek der eg manglar eit ord, og slår opp til slutt.\n\nByter du berre ut orda, står setningane att på bokmål.") },
      { regel: nn("1. Vel sjanger og mottakar.\n2. Skriv heile teksten på nynorsk utan å stoppe.\n3. Slå opp der du sette strek.\n4. Ta dei tre rundane: småord, verb, substantiv.\n5. Bruk eitt ord du ikkje har brukt før."), navn: nn("Slik skriv du") }
    ], oppg: [
      { grad: 1, sp: "Skriv fem setninger på nynorsk som begynner med *Eg høyrer*. Beskriv lydene i et rom du kjenner.", svar: nn("For eksempel: «Eg høyrer kjøleskapet. Eg høyrer at nokon går i trappa. Eg høyrer ein bil som ikkje vil starte. Eg høyrer regnet mot ruta. Eg høyrer at eg pustar.»") },
      { grad: 2, sp: "Skriv en melding til klassen på nynorsk på 40–60 ord om noe som skal skje til uka. Ta med dag, klokkeslett, sted og hva de må ha med.", svar: nn("For eksempel: «Hei! Tysdag klokka halv ti går vi til biblioteket. Vi møtest ved hovudinngangen. Ta med skrivebok, lånekort og regnklede. Vi er attende til matfriminuttet. Ver presis, for bussen ventar ikkje.»") },
      { grad: 3, sp: "Finn tre steder i «Elleve steg» der Sunniva viser i stedet for å forklare. Skriv dem om til forklaringer, og si hva som ble dårligere.", svar: "For eksempel: «På sju høyrer eg at ho flyttar stolen min inn til bordet» kunne blitt " + nn("«Hanna trudde ikkje at eg kom tilbake»") + ". Da slipper leseren å skjønne det selv, og lyden av stolen er borte. «Eg tel alt» viser at hun er nervøs og nøyaktig uten å si det." },
      { grad: 4, sp: "Skriv en monolog på nynorsk på 150–200 ord. En person skal gjøre noe helt vanlig (vaske opp, vente på bussen) mens hen holder noe tilbake. Ikke røp hva det er.", svar: "Et godt svar har en stemme som er lett å kjenne igjen, konkrete handlinger og ett ord eller én ting som kommer igjen. Kontroller de tre rundene. Prøv teksten på en annen: Merket hen at noe manglet?" },
      { grad: 5, sp: "Skriv et debattinnlegg på nynorsk på 250–300 ord om noe du faktisk vil endre. Ta med et forslag som lar seg gjøre, ett tall du har funnet eller telt selv, og svar på det beste motargumentet.", svar: "Et godt svar har meningen i tittelen, et konkret forslag, et tall med kilde og et motargument som får skribenten til å justere forslaget. Språket er enkelt og nynorsk hele veien, og minst ett ord er slått opp og brukt riktig." }
    ], antall: [0, 0, 1, 0, 1] },
    { navn: "Test deg selv", km: "KM14191 KM14194", inn: [
      `Et intervju til slutt. Noah har skrevet det på nynorsk og rettet det i tre runder. Personen han snakker med, er Sunnivas mormor, og hun er 81 år.`,
      { f: avis9("9B Nytt", nn("Fredag 17. mars"), nn("Var telefonist i fire år"), nn("Gudrun (81) sat ved sentralen då ho var ung. Ho høyrde alt og sa ingenting."), nn(`– Folk trudde at vi lytta. Det gjorde vi òg, av og til.

Gudrun ler. Ho har dekt på med koppar og lagt fram eit bilete av seg sjølv med hovudtelefonar.

– Kva var det vanskelegaste?

– Å vere stille etterpå. Eg visste at mannen til ei venninne hadde mista arbeidet. Ho visste det ikkje. Vi stod i kø på butikken, og eg snakka om vêret.

– Kvifor sa du det ikkje?

– Eg hadde skrive under på eit papir. Og så var eg feig, trur eg. Det er ikkje lett å vite kva som er kva.

Biletet blir lagt tilbake i skuffa. Kaffien er blitt kald.`), { b: 600 }) },
      `### Hva gjør dette til et intervju?

Et **intervju** er en samtale som er skrevet om til en tekst. Noah har ikke tatt med alt. Han har valgt fire svar og lagt til små bilder: latteren, koppene, skuffa. De forteller noe som spørsmålene ikke kan få fram.

Legg også merke til hvordan han avslutter. Han forklarer ikke hva Gudrun følte. Han legger bildet i skuffa og lar kaffen bli kald.

### Sjekk språket

Intervjuet er skrevet på nynorsk. Slik så Noah etter feil før han leverte:`,
      { tab: [["Runde", "Dette så han etter", "Eksempel"], ["Småord", "pronomen og spørreord", nn("*eg, ho, kva, kvifor*")], ["Verb", "fortid og passiv", nn("*høyrde, visste, blir lagt*")], ["Substantiv", "eier og flertall", nn("*mannen til ei venninne, koppar*")], ["Til slutt", "Høres det ut som Gudrun?", nn("*Det er ikkje lett å vite kva som er kva.*")]] },
      `Den siste runden er den viktigste. Når du skriver ned det noen sier, skal det være riktig, men det skal også være *deres*.`,
      { eks: "Skriv på nynorsk: «Hun ble ofte spurt om det, men svaret hennes ble aldri skrevet ned.»", los: ["**Småordene:** *hun* blir " + nn("*ho*") + ", og *hennes* blir " + nn("*hennar*") + ".", "**Passiv i fortid:** *ble* blir " + nn("*vart* eller *blei*") + ". Velg én.", "**Samsvar:** " + nn("*Ho vart spurd*, men *svaret vart skrive*") + ". Partisippet retter seg etter subjektet.", "**Ferdig:** " + nn("«Ho vart ofte spurd om det, men svaret hennar vart aldri skrive ned.»"), "**Les høyt.** Er det noe du ikke ville ha sagt? Se på det en gang til."] },
      `
### Snakk om teksten som om du mener det

Får du en nynorsktekst på en prøve, blir du sjelden spurt om nynorsk. Du blir spurt om hva teksten sier, og hvordan den gjør det. Les den altså som en helt vanlig tekst først, uten å lete etter feil. Svarer du på bokmål, siterer du likevel på nynorsk, for et sitat skal være ordrett: Gudrun sier at det vanskeligste var ${nn("«å vere stille etterpå»")}.

Skal du svare på nynorsk, har du en fordel: Teksten er full av ord du kan låne. ${nn("*Kvifor, vanskelegaste, høyrde, visste, av og til*")} står der allerede, riktig stavet. Bruk dem.

### Et spørsmål som åpner

Noah stilte to slags spørsmål. ${nn("«Kva var det vanskelegaste?»")} er **åpent**: Det kan ikke besvares med ja eller nei, og Gudrun må lete. ${nn("«Kvifor sa du det ikkje?»")} er et **oppfølgingsspørsmål**. Det sto ikke på lista hans. Han kom på det der og da, fordi han hørte etter.

Sammenlign med forhøret i kapittel 3. Rieber spurte «Hvem har skrevet denne blanketten?» og fikk ett ord til svar. Han spurte aldri om hva som var vanskelig. Hadde han gjort det, kunne romanen ha vært mye kortere.

### Taushetsplikt, da og nå

Gudrun hadde skrevet under på et papir. Det betyr at hun hadde **taushetsplikt**: Hun hadde ikke lov til å fortelle videre det hun fikk vite på jobben. Mange har det i dag også, for eksempel leger, lærere og prester. Plikten verner dem det gjelder, og den kan være tung å bære for den som vet.

Den har også unntak. En lærer som har grunn til å tro at et barn har det alvorlig vondt hjemme, skal melde fra til barnevernet, uansett hva hen har skrevet under på. Alma hadde også lovet å tie om det hun fikk vite ved apparatet. Men gjaldt løftet når det var noe galt med selve telegrammet? Der ligger kanskje hele det andre tiltalepunktet.`
    ], oppg: [
      { grad: 1, sp: "Svar på nynorsk med hele setninger:\na) Kva arbeidde Gudrun som?\nb) Kva var det vanskelegaste?\nc) Kva hende med kaffien?", svar: nn("a) Gudrun arbeidde som telefonist. b) Det vanskelegaste var å vere stille etterpå. c) Kaffien vart kald.") },
      { grad: 2, sp: "Finn i intervjuet:\na) en passiv setning\nb) et eierforhold uten genitiv-s\nc) tre verb i fortid", svar: nn("a) «Biletet blir lagt tilbake i skuffa.» b) «mannen til ei venninne» c) for eksempel *trudde, lytta, visste, stod, snakka*") },
      { grad: 3, sp: "Rett teksten. Hvor mange feil fant du?\n«Min mormor jobbet på sentralen for seksti år siden. Hun har fortalt mange historier. Historiene er skrive ned av meg.»", svar: nn("«Mormor mi jobba på sentralen for seksti år sidan. Ho har fortalt mange historier. Historiene er skrivne ned av meg.»") + " Fem feil: *Min mormor, jobbet, siden, Hun* og *skrive*. Ord som *fortalt* og *historier* er like på bokmål og nynorsk." },
      { grad: 4, sp: "Sammenlign Gudrun og Alma. Hva er likt, og hva er ulikt? Skriv 120–150 ord på nynorsk, og bruk minst to bindeord som viser motsetning.", svar: "Et godt svar har med at begge visste noe om en venninne og tidde, og at begge var bundet av et løfte. Ulikt: Gudrun sier selv at hun kanskje var feig, mens Alma aldri forklarer seg. Alma var dessuten selv innblandet. Bindeord: " + nn("*derimot, sjølv om, likevel, medan*") + "." },
      { grad: 5, sp: "Intervju en person på minst 60 år om et arbeid som ikke finnes lenger, eller som har endret seg mye. Skriv intervjuet på nynorsk, 250–300 ord. Velg fire svar, og legg til tre små bilder som viser noe personen ikke sier.", svar: "Et godt svar har en ingress som svarer på hvem, hva og når, og sitater som høres ut som personen. De små bildene er observert og ikke pyntet på. Personen har fått lese teksten før den blir delt." }
    ] }
  ],
  sam: ["Passiv på nynorsk er *blir* eller *vert* + partisipp. Etter hjelpeverb: *-ast*.", "Eiendomsordet kommer etter: " + nn("*boka mi, huset vårt*") + ".", "Rett i tre runder: småord, verb, substantiv. Les så høyt.", "Tillatte former er ikke feil. Velg én og hold deg til den.", "Skriv på nynorsk fra starten. Slå opp til slutt.", "En monolog kan la noe være usagt. Et innlegg må våge å si det.", "Bevis L: Alma skriver at hun aldri har lagt til mer enn tre ord, og at hun ikke kan svare uten å svare for en til."], samf: passiv9() }]];
}
