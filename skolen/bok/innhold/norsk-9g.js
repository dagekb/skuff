/* Norsk 9, kapittel 7: Naboer (l9-nabosprak, l9-samisk, KM14200). De danske og svenske brevene er skrevet for boka og kontrollert ord for ord i Retskrivningsordbogen (dsn.dk) og SAOL/SO (svenska.se).
   Eldre tekster: H.C. Andersen «Det er ganske vist!» (1852, ordlyden fra Det Kgl. Bibliotek) og Karin Boye «Ja visst gör det ont» (1935).
   Kvensk «Minun nimi oon …»: samme setningstype som «Tomin kissan nimi oon Matti» i Eira Söderholm, Kvensk grammatikk (Cappelen Damm Akademisk 2017). */
{
const { sv, da, nn, r9, c9, p9, t9, ark9, aapner9, merk9, boks9, avsn9, brev9, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9, SV9, ARK9 } = BOKER["norsk-9"].v;
const DA1 = da(`Kære 9B!

Tak for jeres brev. Vi har læst sagen højt i klassen, og vi er uenige. Malthe synes, at Alma er skyldig. Hun var den eneste voksne, der vidste, at noget var forkert, og hun sagde ingenting. ”Man må ikke tie stille, når en anden betaler for det”, siger han.

Jeg synes, at han er for hurtig. Hvorfor skulle hun ødelægge det for Hanna? De drak jo kaffe sammen hver uge. Jeg tror, hun var bange. Hvis hun sagde det til inspektøren, kunne hun miste sit arbejde.

I frokostpausen spurgte vi vores lærer, hvad han ville gøre. Han sagde, at han heldigvis er lærer og ikke dommer. Så grinede vi alle sammen.

Vi har et spørgsmål til jer: Hvem har egentlig spurgt Peder?`);
const SV1 = sv(`Hej 9B!

Vi har läst alla bevisen och pratat om dem på flera lektioner. De flesta i vår klass vill fria Alma på den första punkten. Ingen har sett henne ändra telegrammet, och en tystnad är inget bevis.

Den andra punkten är svårare. Hugo tycker att hon var feg. Jag tycker att det är en konstig fråga, för ingen frågade henne varför hon teg. Inspektören ville bara ha ett svar som passade i protokollet.

Det som gör mig mest ledsen är kaffekoppen. Hanna och Alma hade druckit kaffe ihop i två år, och så lät hon den stå. De hade säkert haft väldigt roligt på onsdagarna.

Nu undrar vi en sak: Hur gick det för Alma sedan? Vi har letat i alla utdrag som ni har skickat.`);
const FJER = da(`I vores skolegård gik der et rygte om, at en pige i 8.a var blevet smidt ud af skolen. En time senere var det to piger, og efter frokost var det hele klassen. Jeg gik hen og spurgte pigen selv. Hun sad på en bænk og spiste et æble. ”Jeg skal bare til tandlægen”, sagde hun.

Sådan er det også med Alma, tror jeg nu. Nogen så et komma og råbte op. Så stod det i avisen, og så var det sandt.

Jeg har altså skiftet mening. Men kun om det første punkt.`);
const FEG = sv(`Jag skrev att Alma var feg. Nu har jag tänkt lite till.

Förra veckan hittade min bror en hundralapp i hallen och köpte glass för pengarna. De var mammas. Jag visste det, och jag sa ingenting. Mamma trodde att hon hade tappat sedeln på bussen och var arg på sig själv hela kvällen.

Var jag feg? Kanske. Men jag teg inte för att jag var rädd för mamma. Jag teg för att han är min bror, och för att han är sex år.

På kvällen la jag mina egna hundra kronor i hallen. Det löste ingenting. Men jag förstår Alma lite bättre nu.`);
const boksk = (x, y, b, h, f, a, u) => r9(x, y, b, h, `color-mix(in srgb,${f} 16%,var(--kort))`, 7, `stroke="${f}" stroke-width="2.4"`) + t9(x + b / 2, y + (u ? 25 : h / 2 + 7), a, { s: 20, v: 700 }) + (u ? u.split("|").map((l, i) => t9(x + b / 2, y + 47 + i * 21, l, { s: 17, v: 500 })).join("") : "");
const familier = () => ark9(640, 372, boksk(120, 8, 190, 40, OKR9, "urnordisk") + p9("M170 48V84M262 48V84", "none", GRA9, 2.5) + boksk(6, 86, 214, 84, BLA9, "skandinavisk", "norsk, svensk|dansk") + boksk(230, 86, 176, 84, GRO9, "øynordisk", "islandsk|færøysk") + boksk(440, 8, 194, 40, OKR9, "uralsk", "")
  + p9("M480 48V84M594 48V84", "none", GRA9, 2.5) + boksk(420, 86, 104, 84, LIL9, "samiske", "ti språk") + boksk(532, 86, 102, 84, ROD9, "finsk", "kvensk")
  + r9(6, 198, 400, 166, "none", 8, `stroke="${GRA9}" stroke-width="2" stroke-dasharray="6 6"`) + t9(206, 226, "Felles ord fra gammelt av", { s: 18, v: 700 }) + [["bok", "bog", "bok", "bók"], ["å skrive", "at skrive", "att skriva", "að skrifa"], ["hus", "hus", "hus", "hús"]].map((r, i) => r.map((o, k) => t9(60 + k * 97, 288 + i * 30, o, { s: 18, v: 500 })).join("")).join("") + ["norsk", "dansk", "svensk", "islandsk"].map((o, k) => t9(60 + k * 97, 256, o, { s: 17, f: GRA9 })).join("")
  + r9(420, 198, 214, 166, "none", 8, `stroke="${GRA9}" stroke-width="2" stroke-dasharray="6 6"`) + t9(527, 226, "Andre røtter", { s: 18, v: 700 }) + [["bok", "girji"], ["språk", "giella"], ["takk", "giitu"]].map((r, i) => r.map((o, k) => t9(474 + k * 106, 288 + i * 30, o, { s: 18, v: 500 })).join("")).join("") + ["norsk", "nordsamisk"].map((o, k) => t9(470 + k * 108, 256, o, { s: 17, f: GRA9 })).join(""), "To språkfamilier. Urnordisk ble til skandinavisk (norsk, svensk, dansk) og øynordisk (islandsk, færøysk). Den uralske familien har blant annet ti samiske språk, finsk og kvensk. Bok heter bog på dansk, bok på svensk, bók på islandsk og girji på nordsamisk.", 620);
const spalter = (l, fot) => `<div style="display:flex;flex-wrap:wrap;gap:10px;max-width:700px;margin:0 auto;text-align:left">${l.map(([h, t, f]) => `<div style="flex:1 1 200px;background:${ARK9};color:${SV9};border-top:4px solid ${f};padding:9px 12px 4px;line-height:1.5;font-size:.96em"><b style="display:block;margin-bottom:.3em">${h}</b>${avsn9(t)}</div>`).join("")}</div>`;
const morgen = () => spalter([["Norsk", "Morgenen etter sto hun i vinduet og så skipet gå. Jeg spurte om hun var lei seg. Hun lo litt og sa at hun ikke visste det ennå. Så ville hun vite om jeg hadde spist frokost. Ute var det så stille at vi hørte måkene gå på taket.", ROD9],
  ["Dansk", da("Morgenen efter stod hun ved vinduet og så skibet sejle. Jeg spurgte, om hun var ked af det. Hun lo lidt og sagde, at det vidste hun ikke endnu. Så ville hun vide, om jeg havde spist morgenmad. Udenfor var der så stille, at vi kunne høre mågerne gå på taget."), GRO9],
  ["Svensk", sv("Morgonen därpå stod hon vid fönstret och såg skeppet gå. Jag frågade om hon var ledsen. Hon skrattade lite och sa att hon inte visste det ännu. Sedan ville hon veta om jag hade ätit frukost. Ute var det så tyst att vi hörde måsarna gå på taket."), BLA9]]);

BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Naboer", f: aapner9(7), laer: ["å lese og lytte til svensk og dansk og gjøre rede for innholdet", "å beskrive trekk ved språkene: ord, skrivemåte, bøyning og lyd", "å kjenne igjen falske venner", "å lese samiske tekster i oversettelse, og å vite hva som blir borte"],
  inn: [`To andre klasser hadde fulgt saken hele vinteren. Den ene går på skole i Odense, den andre i Växjö. Ingunn hadde sendt dem utdrag av romanen på norsk, og nå kom det juryuttalelser tilbake: én på dansk og én på svensk.

«Skal vi oversette dem?» spurte Birk.

«Nei», sa Ingunn. «Vi skal lese dem.»`],
  del: [
    { navn: "Tre språk, ett papir", km: "KM14200 KM14196", inn: [
      `En danske, en svenske og en nordmann kan sitte ved samme bord og snakke hvert sitt språk. Det er uvanlig. Mellom de fleste land i verden må en av dem bytte. Grunnen er at de tre språkene er grener på det samme treet.

Her er et lite stykke fra *Seks ord*, fra morgenen etter telegrammet. Les den norske versjonen først, og så de to andre, setning for setning:`,
      { f: morgen(), t: "Fra side 40 i romanen, på tre språk. Dansk og svensk er oversatt for vennskapsklassene." },
      `De fleste ordene er like eller nesten like. Noen er helt ulike. Hva heter *lei seg*, *lo*, *frokost* og *vinduet* på de tre språkene? Du fant dem trolig uten ordbok, fordi du visste hva setningen handlet om. Den metoden virker også når du ikke har den norske teksten ved siden av.

### To familier

Språkene i Norden kommer fra to ulike familier. **Urnordisk**, som folk snakket før vikingtida, ble til norsk, svensk, dansk, islandsk og færøysk. Norrønt er navnet på den grenen som ble brukt i Norge og på Island. Samiske språk, finsk og kvensk hører til den **uralske** språkfamilien og har helt andre røtter.`,
      { f: familier(), t: "Naboer på kartet er ikke alltid i slekt. Finsk ligner mer på samisk enn på svensk." },
      `### Øyene og nord

**Islandsk** har beholdt mye av det norrøne, også kasus. **Færøysk** ligger nær islandsk i skrift, og det er hovedspråket på Færøyene. Der lærer alle dansk på skolen, så mange færinger forstår alle tre skandinaviske språk.

Islendinger lager ofte nye ord i stedet for å låne. En datamaskin heter ${"*tölva*"}. Det er satt sammen av ordene for *tall* og *volve*, en kvinne som kunne spå. Telefonen heter *sími*, et gammelt ord for tråd.

**Kvensk** er et eget språk og et nasjonalt minoritetsspråk i Norge. Kvenene kom fra det som nå er Nord-Finland og Nord-Sverige, og språket har levd i Troms og Finnmark i flere hundre år. Kvensk fikk status som eget språk i 2005. Se hvordan slektskapet viser seg i en helt enkel setning:`,
      { tab: [["Språk", "«Jeg heter Elin.»", "Hva ser du?"], ["nynorsk", "Eg heiter Elin.", "utgangspunktet"], ["svensk", "Jag heter Elin.", "nesten som bokmål"], ["dansk", "Jeg hedder Elin.", "*d* der vi har *t*"], ["færøysk", "Eg eiti Elin.", "*h* er borte"], ["islandsk", "Ég heiti Elin.", "nær nynorsk"], ["kvensk", "Minun nimi oon Elin.", "«mitt navn er»"], ["nordsamisk", "Mu namma lea Elin.", "«mitt navn er»"]] },
      `### Slik leser du

1. **Les hele avsnittet** før du stopper. Halvparten av de rare ordene blir forklart av resten.
2. **Les høyt.** Mange ord ser fremmede ut, men høres kjente ut.
3. **Finn verbet.** Da vet du hva som skjer.
4. **Gjett, og sjekk etterpå.** Slå opp bare de ordene som hindrer deg i å forstå avsnittet.`,
      { eks: "Hva betyr den svenske setningen «Jag frågade om hon var ledsen»? Vis hvordan du kan finne det ut uten ordbok.", los: ["**Finn verbene:** *frågade* og *var*. *Fråga* ligner *frage*, et litt gammelt ord for å spørre på norsk også.", "**Hvem?** *Jag* er jeg. *Hon* er hun.", "**Hva mangler?** *Ledsen* beskriver henne. Hva spør man noen om når skipet går uten dem?", "**Gjett:** «Jeg spurte om hun var lei seg.»", "**Sjekk:** Neste setning sier at hun lo litt og ikke visste det ennå. Det passer."] },
      { regel: "- Skandinavisk: norsk, svensk og dansk. Vi kan forstå hverandre.\n- Øynordisk: islandsk og færøysk. I slekt, men må læres.\n- Uralsk: samiske språk, finsk og kvensk. En annen familie.", navn: "Oversikt" },
      { snakk: "Har dere hørt noen nordmenn bytte til engelsk når de snakker med en danske eller en svenske? Hvorfor gjør vi det, og hva mister vi på det?" }
    ], oppg: [
      { grad: 1, sp: "Sett språkene i to grupper etter språkfamilie: *færøysk, kvensk, dansk, nordsamisk, svensk, finsk, islandsk, norsk*.", svar: "Nordisk (fra urnordisk): færøysk, dansk, svensk, islandsk, norsk. Uralsk: kvensk, nordsamisk, finsk." },
      { grad: 2, sp: "Bruk stykket på tre språk. Skriv det danske og det svenske ordet for:\na) vinduet\nb) spurte\nc) frokost\nd) taket", svar: "a) vinduet, fönstret b) spurgte, frågade c) morgenmad, frukost d) taget, taket" },
      { grad: 3, sp: "*Hun lo litt* heter nesten det samme på dansk, men noe helt annet på svensk. Finn to andre steder i stykket der ett av språkene skiller seg ut.", svar: "For eksempel: *vinduet* er likt på norsk og dansk, men *fönstret* på svensk. *Frokost* og *frukost* er like, men dansk har *morgenmad*. *Lei seg* er *ked af det* på dansk og *ledsen* på svensk." },
      { grad: 4, sp: "Forklar med fire til seks setninger hvorfor en nordmann lett kan lese svensk, men ikke islandsk, selv om alle tre språkene kommer fra urnordisk.", svar: "Et godt svar sier at norsk, svensk og dansk har endret seg på samme måte og hatt mye kontakt: Bøyningen er blitt enklere, og alle har lånt mange av de samme ordene, blant annet fra tysk. Island lå for seg selv, beholdt kasus og laget nye ord av gamle. Derfor er avstanden blitt stor." },
      { grad: 5, sp: "Velg et språk i Norden som du ikke kan. Finn ut hvor mange som snakker det, hvor det brukes, og hvilken status det har. Skriv en fagtekst på 200–250 ord med minst to kilder. Ta med ett ord du likte, og forklar det.", svar: "Et godt svar har tall med årstall og kilde, skiller mellom hva loven sier, og hvordan språket brukes, og har en egen formulering av ordet. Kontroller tall i to kilder: De er ofte ulike, og da bør du si det." }
    ] },
    { navn: "Dansk", km: "KM14200", inn: [
      `Brevet fra Odense er skrevet av Frida. Les hele før du ser på nøklene etterpå. Skriv ned hva hun og Malthe mener om saken.`,
      { f: brev9(DA1, { hils: "Mange hilsner\nFrida, 9.b", b: 600 }), t: "Juryuttalelse fra Odense." },
      `Fikk du med deg begge meningene? Da har du lest dansk. Resten er finpuss.

### Tre nøkler

Dansk skrift ligner så mye på bokmål at det er lett å tro at man bare leser norsk med skrivefeil. Forskjellene har mønstre, og de fleste kjenner du fra Edvards brev i kapittel 4:`,
      { tab: [["Nøkkel", "Dansk", "Norsk"], ["*b, d, g* der vi har *p, t, k*", "skib, mad, bog, tag, uge", "skip, mat, bok, tak, uke"], ["*-ede* i fortid", "grinede, mistede, ventede", "lo, mistet, ventet"], ["*nd, ld, d* i ord der vi ofte har dobbel konsonant", "mand, anden, hedder", "mann, annen, heter"], ["*æ* der vi har *e*", "læst, spørge, æble, være", "lest, spørre, eple, være"]] },
      `Legg også merke til *der* i «den eneste voksne, **der** vidste». Det betyr *som*. Og dansk setter ofte komma foran *at*, *hvem* og andre ord som innleder leddsetninger: «Malthe synes, at Alma er skyldig.» Kommaet følger altså en annen regel enn hos oss.

### Falske venner

En **falsk venn** er et ord som ser ut som et du kan, men betyr noe annet. De ukjente ordene stopper du ved. De falske vennene går du rett forbi, og derfor er de farligere.`,
      { tab: [["Dansk", "Betyr", "Ikke"], [da("Vi spiser frokost klokken tolv."), "Vi spiser lunsj …", "morgenmat"], [da("Så grinede vi."), "Så lo vi.", "gråt"], [da("Det må du ikke."), "Det har du ikke lov til.", "slipper"], [da("Hun er meget rar."), "Hun er veldig snill.", "merkelig"], [da("Er du rask igen?"), "Er du frisk igjen?", "fort"], [da("Hvor er mit tøj?"), "Hvor er klærne mine?", "stoff"]] },
      `Les brevet en gang til med tabellen ved siden av. *Frokostpausen* er lunsjpausen. Malthe sier ikke at man slipper å være stille, men at man *ikke har lov til* å tie når en annen betaler for det. Det er en ganske sterk påstand, og den som leser fort, får den til å bety nesten det motsatte.

### Et rykte fra 1852

H.C. Andersen skrev eventyret *Det er ganske vist!* om en høne som mister en fjær. Språket er over 170 år gammelt og har stor forbokstav i substantivene. Slik begynner det for høna:`,
      { les: "Fra «Det er ganske vist!»", av: "H.C. Andersen, 1852", tekst: "… idet hun kom til Hjals, pillede hun sig med Næbet, og saa faldt der en lille Fjeder af hende. ”Der gik den!” sagde hun, ”jo mere jeg piller mig, desdeiligere bliver jeg nok!”" },
      `En annen høne hører det og forteller det videre. En ugle hører henne. Så hører duene ugla. For hver gang blir det litt verre, og til slutt har fem høner plukket av seg alle fjærene og hakket hverandre i hjel. Da når historien fram til høna den begynte med, og hun kjenner den ikke igjen. Eventyret slutter slik:`,
      { les: "Slutten", av: "H.C. Andersen, 1852", tekst: "Og det kom i Avisen og det blev trykt og det er ganske vist: en lille Fjeder kan nok blive til fem Høns!" },
      `*Til Hjals* betyr opp på pinnen for å sove, og *ganske vist* betyr helt sikkert. Tittelen er altså ironisk: Det er det stikk motsatte av sikkert. Ryktet i kommentarfeltet er det samme ryktet, bare med flere høner.`,
      { eks: "Gjør rede for innholdet i det første avsnittet i Fridas brev, med egne ord på norsk.", los: ["**Hvem sier hva?** Frida skriver, men hun gjengir Malthe.", "**Hovedpåstanden:** Alma er skyldig.", "**Begrunnelsen:** Hun var den eneste voksne som visste at noe var galt, og hun sa ingenting.", "**Pass på sitatet:** *Man må ikke tie stille* = man har ikke lov til å tie.", "**Skriv:** «Klassen er uenig. Malthe mener at Alma er skyldig, fordi hun som eneste voksen visste om feilen uten å si fra. Etter hans syn har man ikke lov til å tie når det går ut over andre.»"] },
      { feil: "Malthe synes at man ikke må være stille, så han forsvarer Alma.", rett: "Malthe synes at man ikke har lov til å tie, så han mener at Alma er skyldig.\n\n*Må ikke* på dansk er et forbud. På norsk betyr det som regel at du slipper." },
      { visste: "Danske tall fra 50 til 90 er regnet i tjuere. *Tres* (60) er forkortet av *tresindstyve*, tre ganger tjue. *Firs* (80) er fire ganger tjue. *Halvtreds* (50) er to og en halv: halvveis til den tredje tjueren. *Halvfjerds* er 70, og *halvfems* er 90." },
      { regel: "1. Bytt *b, d, g* med *p, t, k*.\n2. *Der* kan bety *som*.\n3. Komma foran *at* er vanlig.\n4. Stopp ved ord som virker *for* kjente: *frokost, rar, rask, må, grine, tøj*.", navn: "Når du leser dansk" }
    ], oppg: [
      { grad: 1, sp: "Skriv ordene på bokmål:\na) bog\nb) kage\nc) uge\nd) æble\ne) skib", svar: "a) bok b) kake c) uke d) eple e) skip" },
      { grad: 2, sp: "Hva betyr setningene?\na) «Min mormor er meget rar.»\nb) «Du må ikke spise frokost her.»\nc) «Hun grinede, da hun så mit tøj.»", svar: "a) Mormoren min er veldig snill. b) Du har ikke lov til å spise lunsj her. c) Hun lo da hun så klærne mine." },
      { grad: 3, sp: "Hva er Frida uenig med Malthe i, og hvilken begrunnelse har hun? Svar med to til fire setninger på norsk.", svar: "Frida synes at Malthe er for rask til å dømme. Hun tror at Alma var redd: Hvis hun sa det til inspektøren, kunne hun miste arbeidet. Dessuten skjønner hun ikke hvorfor Alma skulle ødelegge for en hun drakk kaffe med hver uke." },
      { grad: 4, sp: "Hvordan passer *Det er ganske vist!* til avisnotisen om Alma (kapittel 6)? Skriv 120–150 ord. Bruk ett sitat fra eventyret og marker det riktig.", svar: "Et godt svar viser at begge handler om noe lite som blir stort når det gjenfortelles: Notisen sier at en kvinne «skal ha» mistet en stilling, og alle leser det som at Alma gjorde det. Sitatet er ordrett, for eksempel «en lille Fjeder kan nok blive til fem Høns». Svaret kan også si hva som er ulikt: Her var det virkelig satt et komma." },
      { grad: 5, sp: "Skriv et svar til Frida på norsk, 150–200 ord. Skriv slik at en dansk niendeklassing forstår: Unngå ord som er falske venner, og velg det ordet som ligner mest på dansk når du har to å velge mellom. Forklar etterpå tre av valgene dine.", svar: "Et godt svar unngår for eksempel *frokost* (skriv *morgenmat* eller *om morgenen*), *rar* og *må ikke*. Det velger ord som er nesten like på dansk, for eksempel *spørre* (*spørge*) foran *lure på*, og det har korte setninger. Svaret går inn på spørsmålet om Peder uten å gjette vilt." }
    ] },
    { navn: "Svensk", km: "KM14200 KM14193", inn: [
      `Fra Växjö kom det to ark. Det ene var skrevet av Elin. Det andre kommer vi til på slutten av kapitlet.`,
      { f: brev9(SV1, { hils: "Hälsningar\nElin, 9B", b: 600 }), t: "Juryuttalelse fra Växjö." },
      `På papiret er svensk ofte vanskeligere enn dansk. I øret er det omvendt. Les brevet høyt med din egen uttale, så faller mange av ordene på plass: *säkert* er sikkert, *svårare* er vanskeligere, og *varför* sier seg selv.

### Tre nøkler`,
      { tab: [["Nøkkel", "Svensk", "Norsk"], ["*ä* og *ö*", "läst, hälsning, för, ögon", "lest, hilsen, for, øyne"], ["små ord", "och, att, jag, inte, från", "og, at/å, jeg, ikke, fra"], ["*-or, -ar, -er* i flertall", "flickor, bilar, lektioner", "jenter, biler, timer"], ["*-ade* i fortid", "frågade, passade, undrade", "spurte, passet, lurte"]] },
      `Noen svenske ord må man rett og slett vite om, for de ligner ikke på noe. Disse går igjen i nesten alle tekster:`,
      { tab: [["Svensk", "Norsk", "Svensk", "Norsk"], ["fönster", "vindu", "eftersom", "fordi"], ["fråga", "spørre, spørsmål", "endast", "bare"], ["tidning", "avis", "skillnad", "forskjell"], ["flicka, pojke", "jente, gutt", "sluta", "slutte"], ["rädd", "redd", "leta", "lete"], ["ledsen", "lei seg", "kanske", "kanskje"]] },
      `### Falske venner

Elin skriver at Hanna og Alma hadde hatt «väldigt **roligt**». Har du lest det som at de satt stille? Da har du truffet den mest kjente falske vennen i Norden.`,
      { tab: [["Svensk", "Betyr", "Ikke"], [sv("Vilken rolig film!"), "For en morsom film!", "stille"], [sv("Vill du ha glass?"), "Vil du ha iskrem?", "glass å drikke av"], [sv("Vi har semester i juli."), "Vi har ferie i juli.", "halvår på skolen"], [sv("Det var en konstig fråga."), "Det var et rart spørsmål.", "kunstig"], [sv("Din hund är så rar."), "Hunden din er så søt.", "merkelig"], [sv("Hon växte upp i en by."), "Hun vokste opp i en landsby.", "stor by"], [sv("Var artig mot henne!"), "Vær høflig mot henne!", "morsom"]] },
      `### Et dikt om å tørre

Karin Boye (1900–1941) er en av Sveriges mest kjente diktere. Dette er første strofe av et dikt mange svensker kan utenat. Les det høyt to ganger før du leter etter ord du ikke kan:`,
      { les: "Fra «Ja visst gör det ont»", av: "Karin Boye, 1935", tekst: "Ja visst gör det ont när knoppar brister.\nVarför skulle annars våren tveka?\nVarför skulle all vår heta längtan\nbindas i det frusna bitterbleka?\nHöljet var ju knoppen hela vintern.\nVad är det för nytt, som tär och spränger?\nJa visst gör det ont när knoppar brister,\nont för det som växer\noch det som stänger.", dikt: true },
      `*Knoppar brister* er knopper som springer ut. *Tveka* er å nøle. *Höljet* er skallet rundt knoppen, det som har holdt den trygg gjennom vinteren. Diktet handler om planter og ikke om planter: Det gjør vondt å vokse, både for det nye som vil ut, og for det gamle som holder igjen. Tenk på Hanna ved vinduet, som skulle ha reist og var litt lettet.

Første linje blir nesten lik på norsk: *Ja, visst gjør det vondt når knopper brister*. Den fjerde er verre. *Bitterbleka* står ikke i den svenske ordlista. Boye har satt sammen *bitter* og *blek*, og en oversetter må enten lage et nytt ord eller bruke flere. Da blir linja lengre, og takten endrer seg. Å oversette et dikt er å velge hva man skal miste.`,
      { eks: "Hva mener Elin om det andre punktet, og hva kritiserer hun?", los: ["**Finn stedet:** Avsnittet begynner med *Den andra punkten är svårare*.", "**Skill stemmene:** *Hugo tycker* … *Jag tycker* … To ulike meninger.", "**Sjekk de vanskelige ordene:** *feg* er feig. *Konstig* er rar. *Teg* er fortid av *tiga*, å tie.", "**Hva er kritikken?** Ingen spurte Alma hvorfor hun tidde. Inspektøren ville bare ha et svar som passet i protokollen.", "**Skriv:** «Elin mener at det blir feil å spørre om Alma var feig, så lenge ingen har spurt henne om grunnen. Kritikken er rettet mot inspektøren og måten forhøret ble gjort på.»"] },
      { feil: "Elin synes det er en kunstig fråga om Alma var feig.", rett: "Elin synes det er et rart spørsmål om Alma var feig.\n\n*Konstig* har ingenting med *kunstig* å gjøre. Kunstig heter *konstgjord* på svensk." },
      { regel: "1. Les høyt: *ä* er æ eller e, *ö* er ø.\n2. Lær småordene: *och, att, jag, inte, från*.\n3. Stopp ved *rolig, glass, semester, konstig, rar, by, artig*.\n4. Dikt leses to ganger: først for lyden, så for ordene.", navn: "Når du leser svensk" }
    ], oppg: [
      { grad: 1, sp: "Finn de norske ordene:\na) inte\nb) tidning\nc) flicka\nd) fönster\ne) fråga", svar: "a) ikke b) avis c) jente d) vindu e) spørre eller spørsmål" },
      { grad: 2, sp: "Hva betyr setningene?\na) «Vi hade väldigt roligt på semestern.»\nb) «Han köpte glass i en liten by.»\nc) «Vilken konstig tidning!»", svar: "a) Vi hadde det veldig morsomt i ferien. b) Han kjøpte iskrem i en liten landsby. c) For en rar avis!" },
      { grad: 3, sp: "Hva gjør Elin mest lei seg, og hvorfor akkurat det? Forklar med egne ord, og bruk opplysninger fra Hannas brev i kapittel 5.", svar: "Kaffekoppen gjør henne mest lei seg: Hanna og Alma hadde drukket kaffe sammen hver onsdag i to år, og den onsdagen lot Alma koppen stå. Det viser at noe er ødelagt mellom dem, uten at noen sier det. Et lite, konkret bilde kan bety mer enn en forklaring." },
      { grad: 4, sp: "Skriv strofen av Karin Boye om til norsk. Velg selv om du vil følge ordene, lyden eller meningen tettest. Forklar valget og nevn ett sted der du måtte gi opp noe.", svar: "For eksempel: «Ja, visst gjør det vondt når knopper brister. / Hvorfor skulle ellers våren nøle?» Forklaringen sier hva som gikk tapt: for eksempel at *bitterbleka* ikke finnes på norsk og må bli til «det frosne, bitre, bleke», som er lengre og mykere." },
      { grad: 5, sp: "Tolk strofen. Hva kan *knoppen* være et bilde på, og hvem er det som gjør vondt? Skriv 200–250 ord med minst to sitater på svensk. Du kan trekke inn Hanna eller noe annet du har lest.", svar: "Et godt svar viser at det er to som har det vondt, «det som växer / och det som stänger», og at diktet dermed ikke gir noen skylden. Det kan knyttes til Hanna, som både vil reise og er lettet over å bli. Sitatene er ordrette, og tolkningen er knyttet til bestemte ord." }
    ] },
    { navn: "Lytte og sammenligne", ferd: ["l9-nabosprak"], km: "KM14200", inn: [
      `Neste dag ringte 9B til Odense med bilde og lyd. Frida sa noe. Alle smilte og nikket. Så ble det stille, for det hadde vært et spørsmål.

Å lytte er vanskeligere enn å lese. Du kan ikke gå tilbake, og ordene kommer ikke med mellomrom. Særlig er det dansk som volder nordmenn problemer, og de er ikke alene:`,
      { f: ark9(640, 214, [["Norsk", 62, ROD9], ["Svensk", 62, BLA9], ["Dansk", 26, GRO9]].map(([n, v, f], i) => t9(116, 45 + i * 52, n, { s: 20, a: "end" }) + r9(130, 22 + i * 52, v * 5.4, 34, f, 3) + t9(142 + v * 5.4, 45 + i * 52, v + " %", { s: 20, a: "start", v: 700 })).join("") + p9("M130 12V176", "none", GRA9, 2) + t9(320, 203, "Andel unge i Norden som syntes språket var lett å forstå", { s: 17, v: 500 }), "Liggende søyler: 62 prosent syntes norsk var lett å forstå, 62 prosent svensk og 26 prosent dansk.", 560), t: "Over 2000 unge mellom 16 og 25 år svarte. Kilde: Nordisk ministerråd, 2021." },
      `### Hvorfor er dansk vanskelig å høre?

Skriften har stått stille mens uttalen har flyttet seg. Når du ser *bog*, forstår du ordet. Når du hører det, er g-en nesten borte.`,
      { tab: [["Dansk", "Det du hører"], ["*hvad, det, jeg, mig*", "omtrent «va», «de», «jaj», «maj»"], ["*bog, uge, dag*", "g-en er svak eller borte"], ["*mad, gade, ved*", "**bløt d:** tungespissen nede, litt som en l"], ["*spiser, lærer*", "*-er* til slutt blir nesten en å-lyd"], ["*mand, hus*", "**stød:** et lite rykk i stemmen"]] },
      `Svensk ligger nærmere norsk i øret. Noen lyder må du likevel kjenne:`,
      { tab: [["Svensk", "Det du hører"], ["*och, det, är*", "ofte bare «å», «de», «e»"], ["*de, dem*", "som regel «dom» for begge"], ["*mig, dig, sig*", "«mej», «dej», «sej»"], ["*sju, skön, stjärna*", "en sj-lyd lenger bak i munnen enn vår"], ["*köpa, göra*", "k som i *kjøpe*, g som i *gjøre*"]] },
      `Reglene er forenklet, for svensk og dansk har dialekter som norsk. En skåning og en stockholmer låter ikke likt.

### Å lytte i tre runder

1. **Første gang: tema.** Hvem snakker, og om hva? Ikke skriv noe.
2. **Andre gang: nøkkelord.** Skriv fem til ti ord slik du hører dem. Stavemåten er ikke viktig.
3. **Tredje gang: sammenheng.** Bruk ordene til å si hva de mener om saken. Sett spørsmålstegn der du er usikker.

Bruker du tekst på skjermen, velg tekst på *samme* språk som talen. Norsk tekst får øret til å ta fri. Og er det en person du snakker med, gjør som dere burde ha gjort med Frida: Be hen gjenta, litt langsommere. Det er høflig. Å nikke er ikke det.

### Å gjøre rede for språklige trekk

I en oppgave om svensk eller dansk skal du som regel gjøre to ting: gjengi **innholdet** og beskrive **språket**. Når du beskriver språket, trenger du fire skuffer:`,
      { tab: [["Skuff", "Spør", "Eksempel fra svensk"], ["Ord", "Hvilke ord er helt annerledes?", "*fönster, ledsen, tyst*"], ["Skrivemåte", "Hvilke bokstaver går igjen?", "*ä* og *ö*: *läst, därpå*"], ["Bøyning", "Hva er endelsene?", "*-ade* i fortid, *-ar* i flertall"], ["Lyd", "Hva hører du?", "*och* blir «å»"]] },
      { eks: "Beskriv tre språklige trekk ved den danske versjonen av stykket i 7A. Bruk eksempler.", los: ["**Let etter mønstre, ikke enkeltord.** Hva skjer flere ganger?", "**Skrivemåte:** *b* og *g* der vi har *p* og *k*: *skibet* (skipet), *taget* (taket). *Æ* finnes ikke i stykket, så den lar vi ligge.", "**Bøyning:** Verbene i fortid ligner våre: *stod, spurgte, lo, sagde*. Endelsen i *spurgte* er *-te*, akkurat som i *spurte*.", "**Ord:** *ked af det* (lei seg) og *morgenmad* (frokost) er helt andre uttrykk.", "**Skriv:** «Dansk har ofte *b* og *g* der bokmål har *p* og *k*, som i *skibet* og *taget*. Bøyningen av verbene ligner på norsk (*spurgte, sagde*). Noen ord er helt ulike: *Morgenmad* er frokost, mens *frokost* på dansk er lunsj.»"] },
      { feil: "Dansk er nesten som norsk, bare med rare bokstaver.", rett: "Dansk har ofte *d* der bokmål har *t* (*mad – mat*), men uttalen er mer ulik enn skriften: D-en i *mad* er bløt.\n\nEt språklig trekk skal ha navn og eksempel. «Rar» er bare et mål på hvor du selv kommer fra." },
      { regel: "- Lytt tre ganger: tema, nøkkelord, sammenheng.\n- Tekst på samme språk som talen.\n- Spør når du ikke forstår.\n- Beskriv språket med fire skuffer: ord, skrivemåte, bøyning, lyd. Alltid med eksempel.", navn: "Husk" },
      { gjor: "Finn et nyhetsinnslag på to til tre minutter fra svensk eller dansk TV eller radio. Lytt i tre runder. Skriv en linje etter den første, ordene etter den andre og fire setninger etter den tredje. Sammenlign med en som har hørt det samme: Hva hadde dere begge oppfattet, og hva hadde en av dere funnet på?", navn: "Lytteøving" }
    ], oppg: [
      { grad: 1, sp: "Hvilket språk er setningen skrevet på, og hvordan ser du det?\na) «Jag vet inte varför.»\nb) «Jeg ved ikke hvorfor.»\nc) «Hun skrev en lang bog.»\nd) «Hon skrev en lång bok.»", svar: "a) Svensk: *jag, inte, varför* med *ö*. b) Dansk: *ved* der norsk har *vet*. c) Dansk: *bog*. d) Svensk: *hon*, *lång*." },
      { grad: 2, sp: "Les disse ordene slik en danske omtrent ville sagt dem, og skriv dem på bokmål: *jeg, mig, hvad, bog, mad*. Hva er forskjellen på det du ser, og det du hører?", svar: "jeg, meg, hva, bok, mat. *Jeg* og *mig* rimer på dansk («jaj», «maj»). I *hvad* og *bog* blir den siste bokstaven borte eller svak, og i *mad* er d-en bløt. Skriften viser altså flere lyder enn man hører." },
      { grad: 3, sp: "Beskriv tre språklige trekk ved den *svenske* versjonen av stykket i 7A. Bruk minst tre av de fire skuffene, og ta med eksempler.", svar: "For eksempel: Ord: *ledsen* (lei seg), *tyst* (stille), *fönstret* (vinduet). Skrivemåte: *ä* og *ö* i *därpå, ätit, fönstret, hörde*. Bøyning: fortid på *-ade* i *frågade, skrattade*; flertall *måsarna*. Lyd: *och* blir «å», *det* blir «de»." },
      { grad: 4, sp: "Lytt til et innslag på svensk eller dansk (to til tre minutter) og skriv 150–200 ord: først hva det handler om, så tre språklige trekk du la merke til, med eksempler.", svar: "Et godt svar skiller innhold og språk i hvert sitt avsnitt, oppgir hvor innslaget er fra, og er ærlig om hva som var uklart («Jeg er usikker på om hun sa …»). Trekkene har navn og eksempel." },
      { grad: 5, sp: "Bør norske, svenske og danske elever snakke engelsk med hverandre når det er lettest? Drøft på 250–300 ord. Bruk tallene fra 2021 og minst ett eksempel fra kapitlet.", svar: "Et godt svar viser begge sider: Engelsk er raskt og likt for alle, men da mister vi muligheten til å bruke vårt eget språk og til å lese hverandres tekster. Tallene viser at dansk er vanskeligst for de fleste, og det kan brukes begge veier. Det bør skilles mellom å lese og å snakke." }
    ], antall: [1, 0, 0, 1, 0] },
    { navn: "«Vi» på samisk", ferd: ["l9-samisk"], km: "KM14193 KM14196", inn: [
      `Ravdna hadde vært stille gjennom hele den skandinaviske timen. «Jeg har også et naboland», sa hun til slutt. «Det ligger bare inni dette.»

**Samene** er et urfolk, og de har levd i nordområdene siden lenge før grensene mellom Norge, Sverige, Finland og Russland ble trukket. Samisk er ikke ett språk. Det er vanlig å regne med ti samiske språk, men i noen av dem er det ingen eller nesten ingen talere igjen. I Norge er **nordsamisk**, **lulesamisk** og **sørsamisk** mest brukt. Den som bare kan nordsamisk, forstår ikke uten videre sørsamisk. De er i slekt, men avstanden er stor.

### Joiken har ikke «om»

**Joik** er en gammel samisk sangform som lever i beste velgående, også på store scener. Den heter forskjellig på de tre språkene:`,
      { tab: [["Språk", "Joik heter"], ["nordsamisk", "*luohti*"], ["lulesamisk", "*vuolle*"], ["sørsamisk", "*vuelie*"]] },
      `På norsk synger vi en sang *om* noen. På samisk sier man gjerne at man joiker *noen*. Joiken forteller ikke om personen, den gjør personen til stede. Hvem som helst kan altså ikke joikes på hvilken som helst måte, for man holder på med et menneske.

### Noen ord finnes ikke

Når du leser samisk litteratur på norsk, leser du en **oversettelse**. En oversetter har valgt hvert eneste ord. Ofte går det bra. Av og til står oversetteren igjen med noe i hånda som ikke får plass. Ravdna skrev om et slikt ord:`,
      { les: "Moai", av: "Ravdna, 9B", tekst: `Áhkku sier aldri «vi» på samisk uten å velge først. Mener hun oss to, sier hun *moai*. Er vi tre eller flere, sier hun *mii*.

På norsk heter begge deler vi. Da jeg begynte på skolen, spurte jeg læreren hva «vi» heter på norsk når det bare er to. «Vi», sa hun. Jeg spurte en gang til, litt høyere.

En gang skulle jeg oversette en setning fra telefonen for en i klassen. *Moai letne dáppe.* Det er lett. Vi er her. Men det står noe mer der, og det fikk jeg ikke med: at det er to av dem, og at de vet hvem den andre er.

Man kan si «vi to» på norsk. Det er riktig. Men da høres det ut som om man skal reise fra de andre. *Moai* skal ingen steder. Det bare er slik.

Når jeg leser romanen vår, ser jeg etter hvor Alma og Hanna er *moai*. Onsdagene, tenker jeg. En kopp hver. Så kommer forhøret, og da sitter det fem i rommet, og alle er noen andre.

Randi Skogvoll kunne ikke samisk. Hun måtte bruke kaffekopper.` },
      `*Áhkku* er bestemor. Grammatikken Ravdna skriver om, heter **totall**: Nordsamisk har egne former for akkurat to. *Moai* er vi to, *doai* er dere to, og *soai* er de to.

Legg merke til hva Ravdna gjør med ordet. Hun forklarer det først, viser det i en setning, sier hva som går tapt, og bruker det til slutt til å lese noe helt annet: en norsk roman. Et språk til er et blikk til.

### Hvem forteller?

I lang tid var det helst prester, forskere og reisende som skrev om samer. De så utenfra. Tidlig på 1900-tallet begynte samer å gi ut tekster selv. **Elsa Laula Renberg** skrev i 1904 et kampskrift på svensk med tittelen *Inför lif eller död?* (Foran liv eller død?). **Johan Turi** ga i 1910 ut en bok på samisk om samenes liv, den første av sitt slag. Å fortelle selv er å bestemme hva som er viktig, og hva som ikke trenger å bli forklart.

I dag skriver samiske forfattere romaner, dikt, barnebøker og teater om alt det andre forfattere skriver om. Noen skriver på samisk, noen på norsk, og noen på begge deler.`,
      { eks: "Hva mener Ravdna med siste linje: «Hun måtte bruke kaffekopper»?", los: ["**Hva står det?** Forfatteren av romanen kunne ikke samisk. Hun brukte kaffekopper.", "**Hva handler teksten om før dette?** Et ord for akkurat to som norsk mangler.", "**Hva viser kaffekoppene i romanen?** At Alma og Hanna hadde noe som bare var deres.", "**Sett sammen:** Når språket ikke har et ord for det, må forfatteren vise det med ting og handlinger.", "**Tolkning:** «Ravdna mener at romanen forsøker å si *moai* på norsk. Kaffekoppene gjør jobben som ett samisk ord kunne ha gjort.»"] },
      { feil: "Teksten til Ravdna handler om reinsdyr og gamle samiske tradisjoner.", rett: "Teksten til Ravdna handler om et pronomen, en bestemor og en roman.\n\nLes det som faktisk står. Samiske tekster handler om like mye forskjellig som andre tekster." },
      { regel: "- Er dette skrevet på samisk eller norsk? Er det en oversettelse, og av hvem?\n- Hvem forteller, og hvem er det skrevet for?\n- Er noen samiske ord beholdt? Hvorfor, tror du?\n- Hvilken tid er teksten fra, og hva visste leserne da?", navn: "Når du leser" },
      { snakk: "Kan du et ord på et annet språk eller i en dialekt som du ikke får til å oversette helt? Forklar det til de andre. Fikk de tak i det?" }
    ], oppg: [
      { grad: 1, sp: "*Moai, doai, soai* er former for to. Hvilken passer?\na) Birk og Tiril går på kino. De kommer sent.\nb) «Skal du og Linh være med?»\nc) «Jeg og søsteren min er hjemme.»", svar: "a) soai (de to) b) doai (dere to) c) moai (vi to)" },
      { grad: 2, sp: "Hvorfor spurte Ravdna læreren en gang til, «litt høyere»? Hva viser det?", svar: "Hun trodde læreren ikke hadde hørt spørsmålet, for hun regnet med at det måtte finnes et eget ord. Det viser at vi tror vårt eget språk er selvsagt til vi møter et annet, og det er litt morsomt fordi det var læreren som manglet ordet." },
      { grad: 3, sp: "Tenk deg at du skal oversette «Moai letne dáppe» i en novelle. Foreslå tre norske løsninger, og si hva hver av dem får med, og hva den mister.", svar: "For eksempel: «Vi er her» er enkelt og naturlig, men mister at de er to. «Vi to er her» får med tallet, men høres mer høytidelig ut. «Vi er her, begge to» får med tallet og er muntlig, men legger trykk på det. En fjerde vei er å la det samiske ordet stå og la sammenhengen forklare det." },
      { grad: 4, sp: "Les en samisk tekst i oversettelse: et dikt, en novelle eller noen sider av en roman. Skriv 200 ord om hva den handler om, hvem som har oversatt den, og ett sted der du merket at det var en oversettelse.", svar: "Et godt svar oppgir forfatter, tittel, oversetter og år. Det gjengir innholdet kort, viser til et bestemt sted (et samisk ord som er beholdt, en forklaring, en uvanlig rytme) og sier hva det gjorde med lesingen." },
      { grad: 5, sp: "«Man kan bare skrive godt om et folk man selv tilhører.» Drøft påstanden på 250–300 ord. Bruk Johan Turi eller Elsa Laula Renberg som eksempel, og ta med et argument mot ditt eget syn.", svar: "Et godt svar skiller mellom *å kunne* og *å ha hatt sjansen til*: Problemet på begynnelsen av 1900-tallet var at samer selv sjelden kom til orde. Det kan innrømme at utenforstående kan se noe nytt, og at en forfatter må kunne finne på folk som ikke ligner på hen, men at det krever arbeid og respekt." }
    ], antall: [1, 1, 0, 0, 1] },
    { navn: "Test deg selv", km: "KM14200", inn: [
      `En uke senere kom det to nye brev. Begge hadde tenkt seg om. Les Malthes først. Han skriver dansk:`,
      { f: brev9(FJER, { hils: "Malthe, 9.b", b: 600 }), t: "«En fjer», fra Odense." },
      `Hugo skriver svensk:`,
      { f: brev9(FEG, { hils: "Hugo, 9B", b: 600 }), t: "«Feg?», fra Växjö." },
      `Begge tekstene er korte historier fra hverdagen som brukes til å si noe om en større sak. Det er et gammelt grep, og det virker fordi vi forstår hallen og skolegården bedre enn telegrafen på Gråvær.

### Slik går du fram

Får du en tekst på svensk eller dansk til prøve eller eksamen, er det sjelden ordene som er problemet. Det er tiden. Bruk den slik:`,
      { tab: [["Tid", "Hva du gjør"], ["2 minutter", "Les alt en gang uten å stoppe. Skriv ett ord: Hva handler det om?"], ["5 minutter", "Les en gang til. Sett strek under det som viser meningen til forfatteren."], ["2 minutter", "Se på ordene du ikke forsto. Trenger du dem? Som regel er det to eller tre."], ["resten", "Skriv svaret på *norsk*. Bland ikke inn svenske ord uten hermetegn eller kursiv."]] },
      `### Innhold først, så språk

Et svar om en nabospråktekst har to deler, og mange glemmer den siste. **Innholdet** gjengir du med dine egne ord: Hva skjer, og hva mener skribenten? **Språket** beskriver du med de fire skuffene, og alltid med eksempler.

Her er begynnelsen på et svar om Malthes tekst. Det er riktig, men tynt:`,
      { f: merk9(`Malthe skriver om et rykte. [1] Språket er dansk og ligner på norsk. [2]`, ["Sant, men hva *sier* han om det?", "Alle vet det. Hvor er eksemplet?"], { tittel: "Utkast" }) },
      { f: merk9(`Malthe sammenligner saken mot Alma med et rykte i skolegården, der én elev ble til en hel klasse på noen timer. [1] Han har skiftet mening om det første punktet, [2] men sier ikke noe om det andre.

Teksten har typiske danske trekk: *b* og *d* der vi har *p* og *t* («råbte», «smidt ud»), og ord som ligner, men betyr noe annet. *Frokost* er lunsj. [3]`, ["Poenget er med, med egne ord.", "Presist: *Kun om det første punkt* er lett å hoppe over.", "Navn på trekket, eksempel og en falsk venn."], { tittel: "Etter ny gjennomlesing" }) },
      `### Når du er usikker på et ord

Du kommer til å møte ord du ikke forstår, også på en prøve. Da har du tre veier. Den første er sammenhengen: Hva *må* ordet bety for at setningen skal henge sammen? Hugo skriver at broren fant «en hundralapp i hallen». Du har kanskje aldri sett ordet, men det kan kjøpes iskrem for den, og moren trodde hun hadde mistet den på bussen. Da er det en pengeseddel.

Den andre veien er slektskap. *Tandlæge* er tann og lege. *Heldigvis* og *spørgsmål* gir seg selv når du leser dem høyt. Del ordet, og se om bitene er kjente.

Den tredje er å si det som det er: «Jeg er usikker på hva *tappat* betyr, men det ser ut til at moren har mistet noe.» Det er et bedre svar enn å gjette som om du var sikker. (*Tappat* betyr nettopp mistet.)

Husk også hva slags tekst du leser. En kommentar har en mening, og den står ofte til slutt. En nyhet har det viktigste først. Et dikt må leses flere ganger. Sjangrene er de samme på begge sider av grensa, og derfor vet du mer om en svensk avistekst enn du tror før du har lest et eneste ord.

### Hva skilte utkastene?

Forskjellen på de to svarene over er ikke at den andre kan mer dansk. Den har lest siste linje en gang til, og den gir seg ikke før det finnes et eksempel.

Tenk til slutt på hvem disse to skriver til. De har brukt en kveld på en telegrafist i en norsk roman, og de skriver på sitt eget språk fordi de regner med at du forstår det. Det er en slags tillit. Et svar bør være like omhyggelig.`
    ], oppg: [
      { grad: 1, sp: "Svar på norsk:\na) Hva skulle jenta i Malthes historie egentlig?\nb) Hva kjøpte broren til Hugo?\nc) Hvem trodde moren hadde mistet pengene?", svar: "a) Til tannlegen b) Iskrem (*glass*) c) Hun selv. Hun trodde hun hadde mistet seddelen på bussen." },
      { grad: 2, sp: "Finn i tekstene:\na) en dansk falsk venn og en svensk falsk venn\nb) to danske verb i fortid\nc) to svenske ord med *ä*", svar: "For eksempel: a) *frokost* (lunsj) og *glass* (iskrem). *Rygte* ser rart ut, men betyr rykte. b) *gik, spurgte, sad, spiste, råbte, sagde, stod* c) *tänkt, är, rädd, själv, kvällen, bättre*." },
      { grad: 3, sp: "Hva har Malthe skiftet mening om, og hva har han *ikke* skiftet mening om? Hvordan ser du det?", svar: "Han mener ikke lenger at det er bevist at Alma endret telegrammet (første punkt). Han sier ingenting om det andre: at hun tidde. *Kun om det første punkt* betyr *bare om det første punktet*." },
      { grad: 4, sp: "Hvorfor forteller Hugo om hundrelappen? Forklar sammenligningen, og vurder hvor langt den holder. 100–150 ord.", svar: "Et godt svar forklarer at Hugo selv har tidd, og at han gjorde det for en annen. Han var altså ikke feig på den måten han først trodde om Alma. Sammenligningen viser at stillhet kan ha flere grunner. Den holder ikke helt: Vi vet hvorfor Hugo tidde, men ikke hvorfor Alma gjorde det, og hundre kroner er noe annet enn en stilling." },
      { grad: 5, sp: "Gjør rede for innholdet i én av tekstene, og beskriv fire språklige trekk med eksempler. Skriv 200–250 ord. Avslutt med å si hva brevet gjør med ditt eget syn på saken.", svar: "Et godt svar har innhold og språk i hvert sitt avsnitt, bruker egne ord, og har med minst tre av skuffene ord, skrivemåte, bøyning og lyd. Avslutningen viser til noe bestemt i brevet, ikke bare «det var interessant»." }
    ] }
  ],
  sam: ["Norsk, svensk og dansk er så nær hverandre at vi kan lese og snakke hvert vårt språk.", "Dansk: *b, d, g* der vi har *p, t, k*. Lett å lese, vanskeligere å høre.", "Svensk: *ä, ö*, småordene *och, att, jag, inte*. Les høyt.", "Falske venner er ord som ser kjente ut, men betyr noe annet: *frokost, rar, må ikke, rolig, glass, konstig*.", "Beskriv språk med fire skuffer: ord, skrivemåte, bøyning og lyd.", "Samiske språk, finsk og kvensk er i en annen familie. Nordsamisk har egne former for akkurat to.", "En oversettelse er alltid et valg. Spør hva som ble borte."] }]];
}
