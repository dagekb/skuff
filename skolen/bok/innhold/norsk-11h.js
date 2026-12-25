/* Norsk VG1, kapittel 8: Fagartikkelen (s11-avsnitt, s11-innledning, s11-drofting, s11-fagsprak). Mars.
   To hele fagartikler om samme sak: Emre (middels) og Ailin (god), og bearbeiding fra utkast til ferdig tekst.
   Kildene til Ailin er ekte når de gjelder loven, forskriften, Bodø (Andersen og Aira 2022, s. 114, på stortinget.no) og fornorskingen (Store norske leksikon). Innleggene i Oterstraum Avis er funnet på.
   Ailin skriver at hun ikke har funnet noen kilde til hva navnene betyr. Mer enn det skal ikke sies her. */
{
const { under11, kjede11, nn, SV11, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, r11, c11, p11, t11, ark11, boks11, avsn11, merk11, ordtall11, skilt11, logg11 } = BOKER["norsk-11"].v;

/* De to artiklene, delt i stykker så merknadene kan stå ved siden av */
const EMRE = [`[1]Siden tidenes morgen har mennesker kranglet, og i dag skjer mye av det på nettet. I august satte kommunen opp et skilt i Brødvika, og det ble mye bråk i kommentarfeltet til Oterstraum Avis. [2]I denne artikkelen skal jeg skrive om det. Hvordan argumenterer deltakerne i kommentarfeltet til Oterstraum Avis om skiltet i Brødvika?

[3]Jeg har lest alle kommentarene de tre første ukene. Det var 87 kommentarer, og jeg har delt dem i tre grupper: for, imot og tull. Det var 24 for, 31 imot og 32 tull.

[4]De som er imot, sier at tre navn er unødvendig og blir forvirrende. En skriver for eksempel: «Skal vi ha på kinesisk også?» Dette er et stråmannsargument, fordi ingen har foreslått kinesisk. Mange av dem er ganske sure. De som er for, skriver mer om historie. En skriver at bestefaren hans sa Leipälahti. Folk skriver også ofte feil på nettet, og det kan være fordi de skriver fort.`,
`[1]Fem personer skrev over halvparten av kommentarene.

[2]Det er viktig å ha en god tone på nettet. Nettvett handler om å tenke seg om før man poster. Ifølge loven er hatefulle ytringer forbudt (lovdata).

[3]Til slutt vil jeg si at jeg synes det er dumt å krangle om et skilt når man heller kan snakke sammen. Et annet problem er at mange eldre ikke har nett. Alle må bli flinkere til å høre på hverandre.`];
const AILIN = [`[1]I august 2025 satte kommunen opp et nytt skilt ved innkjøringen til Brødvika. Øverst sto det norske navnet. Under sto to tomme linjer. [2]De rakk å bli stående slik i noen få uker før folk begynte å fylle dem selv, først med blyant, så med tape og til slutt med maling. [3]Navn på samisk og kvensk har vært omstridt flere steder i nord, også der ingen er uenige om at navnene finnes. [4]Denne artikkelen undersøker debatten i Oterstraum Avis og sammenligner den med en eldre strid i Bodø. [5]Hvorfor blir det strid når stedsnavn på samisk og kvensk kommer på skilt?`,
`[1]Noe av striden skyldes at mange tror spørsmålet er åpent. [2]Etter loven skal samiske og kvenske navn som er i bruk på stedet, «til vanleg brukast av det offentlege», blant annet på kart og skilt (stadnamnlova, 1990, § 11). Forskriften presiserer at «skal begge eller alle namna brukast» når det finnes navn på flere språk (forskrift om skrivemåten av stadnamn, 2017, § 7). Kommunen kan altså ikke velge bort et navn fordi flertallet er imot. Det den bestemmer, er rekkefølgen. [3]Likevel spurte Oterstraum Avis leserne om de ville si ja eller nei til tre navn, og rettet det først fem måneder senere (Habte & Nymo, 2026). Når folk blir spurt om noe som alt er avgjort, er det ikke rart at mange føler seg lurt.

[4]Flere innsendere skriver at de tre navnene betyr det samme. Jeg har ikke funnet noen kilde som bekrefter det, og bygger derfor ikke på det her.`,
`[1]Motstanderne viser sjelden til loven, men til orden. [2]Lederen i bygdelaget skriver at et skilt «har én jobb», og at ambulansen må finne fram (Brødvik, 2025). Slik blir skiltet et spørsmål om trygghet, og da ser det urimelig ut å ønske seg mer tekst. [3]Tilhengerne svarer ikke at tre navn er like lett å lese som ett. De svarer at navnene er i bruk. «Jeg sa det i dag, til kona mi, da vi kjørte hjemmefra», sa Henry Mikkola på folkemøtet (Mikkola, 2025). [4]Heller ikke alle samer ser skiltet som en seier. Lærer Elle Marit Nilsen frykter at det skal bli noe kommunen gir i stedet for undervisning i samisk (Nilsen, 2025). [5]De tre snakker altså ikke om det samme. Den første snakker om hva et skilt er til, den andre om hvem som bruker navnet, og den tredje om hva språket trenger.`,
`[1]At det handler om mer enn lesbarhet, kan vi se i Bodø. I 2011 fikk byen det samiske navnet Bådåddjo på skilt ved siden av det norske. Skiltet ble både tagget og skrudd ned, og Avisa Nordland fikk over 500 leserinnlegg om saken (Andersen & Aira, 2022, s. 114). [2]Bodø hadde ikke mistet navnet sitt. Et skilt til forandret ingenting for den som skulle finne fram. Reaksjonene må derfor ha handlet om noe annet: hvem byen tilhører.

[3]Bakgrunnen kan være fornorskingen. I rundt hundre år førte staten en politikk der samisk og kvensk skulle ut av skolen, og fra 1902 måtte nye eiendommer i Finnmark ha norske navn (Berg-Nordlie, u.å.). Et navn som nå kommer opp på et skilt, forteller at noe har vært borte, og at det ikke ble borte av seg selv. [4]For noen er det en oppreisning. For andre kan det kjennes som en anklage mot en bygd de er glad i.

[5]Det er likevel ikke gitt at all motstand handler om dette. Noen er oppriktig bekymret for lesbarheten, og det ville være urettferdig å lese hver praktiske innvending som skjult uvilje. Men praktiske innvendinger kan løses med praktiske midler, som større skrift. Når striden fortsetter etterpå, er det grunn til å tro at den gjelder noe mer.`,
`[1]Striden oppstår altså ikke fordi folk er uenige om hva stedet heter. Den oppstår fordi skiltet blir lest på to måter: som en opplysning til den som ikke er kjent, og som et svar på hvem som hører til. Så lenge den ene parten svarer på det første og den andre på det andre, hjelper det lite med flere argumenter. [2]I Oterstraum gjenstår det å bestemme rekkefølgen på navnene. Da blir spørsmålet hva en rekkefølge betyr, og om det finnes en grunn til å velge én framfor en annen.`];
const KILDER8 = `Andersen, Oddmund & Aira, Harrieth (2022). <i>Myndighetenes politikk og virksomhet overfor samer i området sør for Lyngen og nord for Saltfjellet fra rundt 1800 og frem til i dag</i>. UiT Norges arktiske universitet. Hentet fra stortinget.no

Berg-Nordlie, Mikkel (u.å.). Fornorsking. I <i>Store norske leksikon</i>. Hentet 20. februar 2026 fra snl.no/fornorsking

Brødvik, Odd (2025, 22. august). Ett sted, ett navn. <i>Oterstraum Avis</i>, s. 14.

Forskrift om skrivemåten av stadnamn (2017). (FOR-2017-05-23-638). Lovdata.

Habte, Selam & Nymo, Roald (2026, 16. januar). Vi stilte feil spørsmål. <i>Oterstraum Avis</i>, s. 1.

Mikkola, Henry (2025, 19. september). «Den mangler bare noe». <i>Oterstraum Avis</i>, s. 14.

Nilsen, Elle Marit (2025, 10. oktober). Gi oss heller en lærer. <i>Oterstraum Avis</i>, s. 14.

Stadnamnlova (1990). <i>Lov om stadnamn</i> (LOV-1990-05-18-11). Lovdata.`;
const rens8 = s => s.replace(/\[\d\]/g, "");
const ORD8 = { emre: ordtall11(rens8(EMRE.join(" "))), ailin: ordtall11(rens8(AILIN.join(" "))) };

/* ---------- Tegninger ---------- */
// Et avsnitt delt i fire ledd
const ledd8 = L => `<div style="max-width:640px;margin:0 auto;text-align:left;border:1px solid ${KANT11};border-radius:6px;overflow:hidden">${L.map(([n, t, f], i) => `<div style="display:flex;border-top:${i ? `1px solid ${KANT11}` : "0"}"><b style="flex:0 0 7.4em;background:${f};color:#fff;padding:9px 10px;font-size:.88em;line-height:1.35">${n}</b><span style="flex:1;padding:8px 14px;line-height:1.5">${T(t)}</span></div>`).join("")}</div>`;
// Vekta: to skåler, og vilkårene som skyver på armen
const vekt8 = () => ark11(640, 330, p11("M320 66V280M244 282H396", "none", GRA11, 7) + p11("M112 92L528 60", "none", GRA11, 6) + c11(320, 76, 9, OKER11) + p11("M112 92L40 176M112 92L250 176M528 60L390 146M528 60L606 146", "none", GRA11, 2) + p11("M22 176H268L244 262H46z", BLA11) + p11("M372 146H624L600 232H396z", ROD11) + t11(145, 204, "alle får være med", { s: 18, f: "#fff", v: 600 }) + t11(145, 228, "lettere å godta svaret", { s: 18, f: "#fff", v: 600 }) + t11(498, 174, "flertallet bestemmer", { s: 18, f: "#fff", v: 600 }) + t11(498, 198, "over et mindretall", { s: 18, f: "#fff", v: 600 }) + t11(145, 296, "for", { s: 20, v: 700, f: BLA11 }) + t11(498, 268, "imot", { s: 20, v: 700, f: ROD11 }) + t11(320, 30, "Bør innbyggerne stemme over rekkefølgen på skiltet?", { s: 19, v: 700 }) + t11(320, 316, "Er avstemningen bare rådgivende, veier innvendingen mindre.", { s: 18, v: 500 }), "En skålvekt. I skålen for ligger det at alle får være med, og at svaret blir lettere å godta. I skålen imot ligger det at flertallet bestemmer over et mindretall. Under står det at innvendingen veier mindre hvis avstemningen bare er rådgivende.", 600);
// Spørsmål og svar ved siden av hverandre
const svar8 = () => boks11(`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px 18px"><div style="border-left:5px solid ${BLA11};padding-left:12px"><b style="color:${BLA11}">Problemstilling</b><p style="margin:.3em 0 0">Hvorfor blir det strid når stedsnavn på samisk og kvensk kommer på skilt?</p></div><div style="border-left:5px solid ${GRO11};padding-left:12px"><b style="color:${GRO11}">Konklusjon</b><p style="margin:.3em 0 0">Den oppstår fordi skiltet blir lest på to måter: som en opplysning til den som ikke er kjent, og som et svar på hvem som hører til.</p></div></div>`, { b: 640 });

// 87 kommentarer som ruter: fem personer med hver sin farge, resten lyse
const felt8 = () => { const N = [14, 11, 9, 7, 5], F = [BLA11, ROD11, GRO11, OKER11, LIL11], L = [...N.flatMap((n, i) => Array(n).fill(F[i])), ...Array(41).fill("#d5dbe0")]; return ark11(640, 176, L.map((f, i) => r11(16 + (i % 22) * 28, 34 + Math.floor(i / 22) * 34, 24, 28, f, 4)).join("") + t11(16, 20, "fem personer: 46 kommentarer", { s: 18, a: "start", v: 700 }) + t11(626, 20, "36 personer: 41 kommentarer", { s: 18, a: "end", v: 700, f: GRA11 }), "Åttisju ruter. Førtiseks av dem har farge og tilhører fem personer. Førtién er lyse og tilhører trettiseks personer.", 600); };

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Fagartikkelen", f: skilt11(8), laer: ["å bygge avsnitt og en disposisjon som bærer", "å åpne konkret og avslutte med et svar", "å drøfte, ikke bare liste opp for og imot", "å skrive presist, og å se hva som skiller en middels artikkel fra en god"],
  inn: [`I mars hang det to plater under skiltet i Brødvika. Den nye hadde malte bokstaver, og så man nøye etter, var det blyantstreker under malingen, trukket med linjal. Det sto *Leipälahti*. Heller ikke denne gangen hadde noen sett noe.

På Oterstraum videregående nærmet fristen seg. Hilde Bakken hadde bedt om en fagartikkel på mellom 400 og 700 ord og spurt om hun kunne sende noen av dem til avisa. Selam sa ja. Hun fikk 24 stykker på en minnepinne, og hun leste alle sammen på én kveld. Da forsto hun hvorfor Hilde alltid så litt trøtt ut.

Dette kapitlet er bygd rundt to av dem. Den ene har Emre skrevet, den andre Ailin. De handler om samme skilt. Du får se dem hele, men først skal du se hvordan en slik tekst blir til, for ingen av dem så slik ut da de begynte.`],
  del: [
    { navn: "Én tanke om gangen", ferd: ["s11-avsnitt"], km: "KM14233 KM14234", inn: [
      `Ailin hadde fjorten sider med notater, tre underspørsmål og en disposisjon. Den besto av ordene *innledning*, *hoveddel* og *avslutning*. Den var ikke feil. Den passet bare til alle artikler som noen gang er skrevet.

En fagartikkel er bygd av avsnitt, og et avsnitt er ikke et stykke tekst med luft rundt. Det er **én tanke som er tenkt ferdig**. Som regel har det fire ledd:`,
      { f: ledd8([["Temasetning", "Motstanderne viser sjelden til loven, men til orden.", BLA11], ["Utdyping", "De mener at et skilt først og fremst skal være lett å lese.", OKER11], ["Eksempel eller belegg", "Lederen i bygdelaget skriver at et skilt «har én jobb», og at ambulansen må finne fram (Brødvik, 2025).", LIL11], ["Avrunding", "Slik blir skiltet et spørsmål om trygghet, og da ser det urimelig ut å ønske seg mer tekst.", GRO11]]), t: "Et avsnitt fra et tidlig utkast av Ailin. Les bare det første og det siste leddet: De henger sammen, og i mellom ligger grunnen." },
      `**Temasetningen** sier hva avsnittet skal brukes til. Den skal inneholde en påstand, ikke bare et emne. «Nå skal jeg skrive om motstanderne» er et emne. «Motstanderne viser sjelden til loven, men til orden» er en påstand, og leseren vet straks hva han skal se etter.

**Utdypingen** forklarer påstanden. **Eksemplet** eller **belegget** viser at den stemmer. **Avrundingen** sier hva vi nå vet, og hva det har å si for problemstillingen. Det er den som oftest mangler. Mange avsnitt slutter med et sitat, og da må leseren gjøre den siste jobben selv.

Leddene er en hjelp, ikke en lov. Noen avsnitt trenger tre belegg, og noen trenger ingen utdyping. Men mangler et avsnitt temasetning, er det som regel fordi skribenten ikke har bestemt seg for hva det skal si.

### Når skal du bytte?

Kommer det en ny tanke, trengs et nytt avsnitt. Test det slik: Dekker temasetningen fortsatt det du skriver? Her gjør den ikke det:

> *Tilhengerne viser til at navnene er i bruk. Henry Mikkola fortalte at han sa Leipälahti til kona si samme dag. Andre skrev om besteforeldre som brukte det samiske navnet. Skilt er dessuten dyre, og kommunen har betalt 38 400 kroner. Det er mye for en kommune med dårlig økonomi.*

De tre første setningene hører sammen. Ved *Skilt er dessuten dyre* begynner et annet avsnitt, om penger. Ordet *dessuten* prøver å skjule skjøten. Det er lurt å være mistenksom mot *dessuten*, *også* og *i tillegg* når de står midt i et avsnitt. Ofte er de et tegn på at to tanker er limt sammen.

Et avsnitt kan også bli for kort. Står det tre avsnitt på én setning etter hverandre, er det som regel én tanke som er blitt hogd opp.

### Fra spørsmål til disposisjon

Tilbake til Ailin og de tre ordene. Hilde ba henne skrive én setning for hvert avsnitt hun så for seg, før hun skrev noe annet. Setningen skulle være temasetningen. Det tok en time og sparte henne for fire.`,
      { tab: [["Underspørsmål", "Temasetning", "Kilde"], ["Hva sier loven?", "Noe av striden skyldes at mange tror spørsmålet er åpent.", "loven, forskriften, avisa"], ["Hvilke grunner blir gitt?", "Motstanderne viser sjelden til loven, men til orden. / Tilhengerne svarer at navnene er i bruk.", "innlegg, taler"], ["Hva handler det om?", "At det gjelder mer enn lesbarhet, kan vi se i Bodø. / Bakgrunnen kan være fornorskingen.", "rapport, leksikon"]], t: "Disposisjonen til Ailin. Leser du bare spalten i midten, har du nesten hele artikkelen." },
      `Rekkefølgen er et valg. Du kan gå **i tid**, fra det eldste til det nyeste. Du kan gå fra **det kjente til det ukjente**, eller fra det enkle til det vanskelige. Du kan ta **ett syn om gangen**. Ailin begynte med loven fordi den rydder bort en misforståelse, og alt det andre blir lettere å forstå når den er borte. Hun kunne ha begynt i Bodø. Da hadde det blitt en annen artikkel.

En **mellomtittel** er en god test. Får du ikke til å lage en kort mellomtittel til to avsnitt som står sammen, hører de kanskje ikke sammen.

### Disposisjonen bakfra

Når første utkast er ferdig, gjør du det motsatte. Du leser hvert avsnitt og skriver i margen hva det *faktisk* sier, i én setning. Det kalles en **omvendt disposisjon**. Den er avslørende:

- Trenger du ordet *og* for å få med alt, er det to avsnitt.
- Får to avsnitt samme setning, skal de slås sammen, eller så må ett av dem bort.
- Får du ikke til å skrive setningen, er avsnittet ikke tenkt ferdig.
- Sier setningen noe som ikke svarer på problemstillingen, må avsnittet ut, uansett hvor lenge du har arbeidet med det.

Ailin hadde et avsnitt om hvor mange skilt som var satt opp i nord i 2019. Det var riktig, det hadde kilde, og det hadde tatt henne en ettermiddag. I margen skrev hun: *Det finnes mange skilt.* Så strøk hun det.`,
      { eks: "Skriv et avsnitt av disse notatene: *Elle Marit, samisk, lærer. 7 elever vil ha samisk, 5 får. Redd skiltet blir «i stedet». Ikke alle samer er for.*", los: ["*Finn påstanden.* Hva er det viktigste for problemstillingen? At heller ikke samene er enige om skiltet.", "*Temasetning:* «Heller ikke alle samer ser skiltet som en seier.»", "*Belegg, med kilde:* «Lærer Elle Marit Nilsen frykter at det skal bli noe kommunen gir i stedet for undervisning i samisk. Av sju elever som har bedt om opplæring, er det bare fem som får det (Nilsen, 2025).»", "*Avrunding:* «For henne er ikke spørsmålet hva som står på skiltet, men hva det koster kommunen å mene det.»", "*Kontroll:* Dekker temasetningen alt? Ja. Kan avsnittet stå etter avsnittet om Henry? Ja, det bygger på forventningen leseren har fått der."] },
      { regel: "Ett avsnitt, én tanke. Begynn med påstanden, gi belegget, og slutt med hva det betyr for problemstillingen. Skriv temasetningene før du skriver teksten, og sjekk dem på nytt etterpå.", navn: "Avsnittet" }
    ], oppg: [
      { grad: 1, sp: "Hvilken setning er en temasetning med påstand, og hvilken er bare et emne? A: «Dette avsnittet handler om kommentarfeltet.» B: «Kommentarfeltet ser ut som en samtale mellom mange, men det er det ikke.»", svar: "B er en temasetning med påstand. A sier bare hva avsnittet handler om." },
      { grad: 2, sp: "Avsnittet under mangler avrunding. Skriv den. «Mange elever hører på musikk mens de gjør lekser. Musikken stenger ute andre lyder, og for noen gjør den arbeidet mindre kjedelig. I klassen min gjør 19 av 26 det.»", svar: "For eksempel: «Musikk er altså blitt en del av arbeidsplassen, og spørsmålet er ikke om elevene bruker den, men hva slags musikk som forstyrrer minst.» En god avrunding sier hva opplysningene betyr, og gjentar dem ikke bare." },
      { grad: 3, sp: "Lag en omvendt disposisjon for «Ett sted, ett navn» av Odd Brødvik i kapittel 1: én setning for hvert avsnitt. Er rekkefølgen tilfeldig?", svar: "For eksempel: 1 Jeg er glad for skiltet. 2 De to linjene ser uferdige ut. 3 Et skilt skal hjelpe fremmede å finne fram. 4 Jeg har ikke noe imot de andre navnene. 5 Bruk linjene til noe nyttig. Rekkefølgen er god: Han starter vennlig, sier hva som er galt, gir hovedgrunnen, tar innvendingen og slutter med et forslag." },
      { grad: 4, sp: "Finn feilen i dette avsnittet, og rett den med så få endringer som mulig: «Nynorsk er i mindretall i skolen. I 2025 hadde 11,1 prosent av elevene i grunnskolen nynorsk som hovedmål (SSB). Mange synes nynorsk er vakkert. Tallet har gått ned fra 17,7 prosent i 1992.»", svar: "Setningen «Mange synes nynorsk er vakkert» hører ikke til temasetningen, som handler om andel. Stryk den eller flytt den til et avsnitt om holdninger. Avsnittet mangler også avrunding, for eksempel: «Nedgangen har altså vært jevn over en hel generasjon, og den kan ikke forklares med én enkelt reform.» (Den siste delen må du ha dekning for.)" },
      { grad: 5, sp: "Velg en sak fra mappa di. Skriv problemstillingen og fem–seks temasetninger, i rekkefølge. Forklar til slutt på tre–fire linjer hvorfor rekkefølgen er slik, og hvilken annen rekkefølge du kunne ha valgt.", svar: "Vurder slik: Er hver temasetning en påstand? Svarer alle på problemstillingen? Kan en annen lese bare de fem setningene og forstå gangen? Begrunnelsen er god når du sier hva leseren må vite først, og hva som ville skjedd med en annen rekkefølge." }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Den første og den siste setningen", ferd: ["s11-innledning"], km: "KM14234 KM14233", inn: [
      `Slik begynte det første utkastet til Ailin:

> *Siden tidenes morgen har mennesker gitt navn til steder. Navn er viktig. I vår tid er det mange meninger om stedsnavn, og dette er et tema som engasjerer. I denne artikkelen skal jeg skrive om stedsnavn på skilt.*

Alt sammen er sant. Problemet er at det er sant om nesten alt. Bytt ut *navn* med *mat* eller *musikk*, og avsnittet kan brukes på nytt. Hilde skrev i margen: «Du har brukt 38 ord. Hva vet jeg nå som jeg ikke visste?»

### Fire jobber

En innledning skal få leseren til å ville lese videre, si hva teksten handler om, vise hvor grensene går, og stille spørsmålet som skal besvares. Den går fra det konkrete til problemstillingen. Her er den samme innledningen etter fire runder:`,
      { f: merk11(AILIN[0], ["**Åpning:** noe leseren kan se for seg. Korte setninger.", "Detaljen viser at noe er på ferde, uten å si «dette engasjerer mange».", "**Emne:** Fra ett skilt til flere steder.", "**Avgrensning:** Én avis og én eldre strid. Leseren vet hva hun *ikke* får.", "**Problemstilling**, som et ekte spørsmål."], { tittel: "Når navnet kommer på skilt" }), t: "Innledningen til Ailin, ferdig versjon." },
      `Åpningen er bygd av det hun hadde sett. Slike åpninger finnes som regel i materialet ditt allerede. Bla gjennom notatene og let etter én av disse:`,
      { tab: [["Åpning", "Eksempel"], ["Et øyeblikk eller en ting", "Under sto to tomme linjer."], ["Et tall som overrasker", "Fem personer skrev over halvparten av kommentarene."], ["Noe noen har sagt", "«Et skilt har én jobb», skriver lederen i bygdelaget."], ["En motsetning", "Alle er enige om hva stedet heter. Likevel har de kranglet siden august."]], t: "Fire åpninger til samme artikkel. Tallet i rad to skal du få se igjen." },
      `Disse kan du legge bort med det samme:

- **For vid start:** «Siden tidenes morgen», «I dagens samfunn», «Språk er viktig for oss alle».
- **Ordboka:** «Ifølge ordboka er et skilt en plate med tekst.» Leseren vet hva et skilt er.
- **Unnskyldningen:** «Jeg er ikke noen ekspert, men …» Da spør leseren hvorfor hun skal lese deg.
- **Røper alt:** «Jeg har funnet ut at striden handler om tilhørighet, og nå skal jeg vise det.» Det er lov i noen fag, og noen lærere liker det. Men pass på at resten av teksten har noe å tilby.

Skriver du *I denne artikkelen skal jeg skrive om*, så stryk det og se hva som står igjen. Ofte er det ingenting. Skriver du *Denne artikkelen undersøker*, må du fylle ut med noe bestemt, og da er du på vei.

### Skriv den til slutt

Mange blir sittende fast på første setning. Løsningen er å la den være. Skriv problemstillingen øverst, hopp over innledningen og begynn på hoveddelen. Når du vet hva du har funnet ut, vet du også hva du skal lede leseren inn mot. Ailin skrev den endelige innledningen sin siste kvelden. Det tok tjue minutter.

### Avslutningen svarer

Avslutningen har én jobb hun ikke kan slippe unna: Den skal svare på problemstillingen. Legg de to ved siden av hverandre, og les dem høyt etter hverandre.`,
      { f: svar8(), t: "Spørsmålet begynner med *hvorfor*. Svaret begynner med *fordi*. Da vet du at de hører sammen." },
      `Et svar kan være forsiktig. *Trolig*, *i stor grad* og *slik det ser ut i dette materialet* er ærlige ord når du har undersøkt én avis. Men det må være et svar. «Dette er et vanskelig spørsmål som det finnes mange meninger om» er noe du kunne ha skrevet før du begynte.

Etter svaret kan du **peke videre**: Hva følger av det du har funnet? Hva burde noen undersøke? Ailin gjør det i to setninger, og hun peker på noe som står igjen i saken, ikke på noe helt annet.

Tre ting hører ikke hjemme her. Den ene er **nytt stoff**: Kommer du på et argument til, må det inn i hoveddelen eller ut. Den andre er **tomme ord**, av typen «alle må bli flinkere til å høre på hverandre». Den tredje er en **oppsummering** som gjentar hvert avsnitt i samme rekkefølge. På sju hundre ord har ikke leseren rukket å glemme noe.

### Tittelen

En tittel skal si hva teksten handler om, og helst litt om hvordan den ser på det. «Stedsnavn» er en merkelapp. «Når navnet kommer på skilt» rommer både emnet og øyeblikket der striden begynner. Du kan også bruke en undertittel: *Når navnet kommer på skilt. Om striden i Oterstraum og Bodø.*`,
      { regel: "Åpne med noe leseren kan se for seg, og gå raskt til problemstillingen. Avslutt med et svar som bygger på det du har vist. Les spørsmålet og svaret etter hverandre. Hører de ikke sammen, må ett av dem skrives om.", navn: "Innledning og avslutning" }
    ], oppg: [
      { grad: 1, sp: "Hvilke fire jobber har en innledning?", svar: "Vekke interesse (åpning), si hva teksten handler om (emne), vise hvor grensene går (avgrensning) og stille spørsmålet som skal besvares (problemstilling)." },
      { grad: 2, sp: "Problemstillingen er: *Hvorfor velger så få elever på skolen vår fremmedspråk nivå 3?* Hvilken avslutning svarer? A: «Språk er viktig, og flere burde velge det.» B: «Elevene oppgir at de er redde for karakteren, og bare et fåtall sier at de ikke er interessert.» C: «Dessuten er lærebøkene dyre.»", svar: "B svarer, for den sier hvorfor. A er en oppfordring, og C er nytt stoff." },
      { grad: 3, sp: "Skriv om denne innledningen slik at den åpner konkret og ender i problemstillingen: «Sosiale medier er en stor del av hverdagen for mange. Det finnes både fordeler og ulemper. I denne artikkelen skal jeg skrive om hvordan butikker bruker influensere.»", svar: "For eksempel: «‘Koden min gir dere 20 prosent’, sier hun og ler. Videoen varer i fjorten sekunder, og den er en av ni på én uke for samme butikk. Reklamen har flyttet seg fra pausene og inn i vennelista. Denne artikkelen undersøker tjue videoer fra tre profiler. Hvordan får de en annonse til å ligne på et råd fra en venn?»" },
      { grad: 4, sp: "Ailin skriver «Denne artikkelen undersøker debatten i Oterstraum Avis og sammenligner den med en eldre strid i Bodø». Hva har hun lovet leseren å gjøre, og hva har hun sagt at hun ikke skal? Les avslutningen hennes og vurder om hun holder løftet.", svar: "Hun har lovet å undersøke én debatt og sammenligne med Bodø. Hun har ikke lovet å si noe om hele Norge, eller om hva som er *rett*. I avslutningen sier hun hvorfor striden oppstår, og det bygger på både Oterstraum og Bodø. Man kan innvende at Bodø ikke er nevnt i selve svaret, og at konklusjonen er formulert som om den gjelder overalt. Et «i disse to tilfellene» ville gjort den tryggere." },
      { grad: 5, sp: "Skriv tre ulike åpninger på 2–3 setninger til en fagartikkel om noe i mappa di: ett øyeblikk, ett tall og ett sitat. Velg den beste, og begrunn valget med hva resten av artikkelen skal handle om.", svar: "Det er begrunnelsen som teller mest. Et øyeblikk passer når artikkelen handler om mennesker i en situasjon, et tall når noe er større eller mindre enn vi tror, og et sitat når ordvalget selv er noe du skal undersøke. Åpningen må føre naturlig til problemstillingen. Gjør den ikke det, er den bare pynt, uansett hvor god den er." }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Fra to lister til en drøfting", ferd: ["s11-drofting"], km: "KM14225 KM14234", inn: [
      `Midt i artikkelen hadde Ailin opprinnelig dette:

> *Argumenter for tre navn: Det er loven. Navnene er i bruk. Det er en del av historien. Det er ikke dyrt.*
> *Argumenter mot tre navn: Det blir rotete. Ambulansen må finne fram. Det splitter bygda. Kommunen har andre ting å bruke penger på.*

«Dette er to lister», skrev Hilde. «Hvor er du?»

Å **drøfte** er å la argumentene møtes. Du spør hva hvert av dem er verdt når det andre er lagt på bordet, og du går et sted med det. En liste kan leses i hvilken som helst rekkefølge. Det kan ikke en drøfting.

### Fire trekk

Prøv spørsmålet *Bør innbyggerne stemme over rekkefølgen på skiltet?* Det kan drøftes, for begge svarene har noe for seg, og det er ikke avgjort hva folk mener om det.`,
      { f: vekt8(), t: "En drøfting legger noe i begge skålene. Den spør også hva som får vekten til å flytte seg." },
      `Et drøftende avsnitt gjør gjerne fire trekk:

1. **Argumentet** i sin beste form. *Å la innbyggerne stemme vil gi vedtaket støtte, for folk godtar lettere et nederlag når de selv har vært med på å avgjøre saken.*
2. **Innvendingen**, også i sin beste form. *Likevel passer flertallsvalg dårlig når saken gjelder et mindretall. Er det færre som bruker det kvenske navnet enn det norske, vil en avstemning vise nettopp det. Da forteller resultatet hvor mange de er, og ikke hvor viktig navnet er for dem.*
3. **Nyanseringen**: Når gjelder dette, for hvem og under hvilke vilkår? *Innvendingen veier mindre hvis avstemningen bare er rådgivende. Da får kommunen vite hva folk mener, uten å overlate til flertallet å bestemme over de andre.*
4. **Vurderingen**: Hvor står vi nå? *En avstemning kan altså være nyttig som opplysning, men ikke som avgjørelse.*

Les de fire trekkene som ett avsnitt. Det siste punktet er ikke et kompromiss fordi det er høflig å være midt imellom. Det er en ny tanke, som ikke var der da vi begynte, og som ingen av listene inneholdt.

### Beste form

I kapittel 3 lærte du å gi motstanderen det argumentet han *egentlig* har. I en fagartikkel er det helt nødvendig, for leseren kan være den motstanderen. Skriver du «noen er imot fordi de ikke liker forandring», har du laget en stråmann, og drøftingen er tapt før den har begynt. Spør: Ville den som mener dette, nikke når han leser setningen min?

### Ordene som viser vei

Bindeord er ikke pynt. De forteller leseren hva neste setning skal gjøre med den forrige.`,
      { tab: [["Du skal", "Ord som passer", "Pass på"], ["legge til", "dessuten, i tillegg, også", "Bruk få. For mange gir en liste."], ["snu", "men, likevel, derimot, på den andre siden", "*Derimot* krever at to ting står mot hverandre."], ["gi noe og ta noe", "riktignok … men, selv om, til tross for", "Sterkt: Du viser at du har hørt innvendingen."], ["sette vilkår", "hvis, så lenge, forutsatt at, i den grad", "Her ligger nyanseringen."], ["trekke en slutning", "derfor, altså, dermed, samlet sett", "Sjekk at det virkelig følger."]], t: "Uttrykket *på den ene siden* trenger alltid *på den andre siden*, og helst i samme avsnitt." },
      { feil: "På den ene siden er det bra med tre navn. På den andre siden er det dumt. Det finnes altså fordeler og ulemper.", rett: "Tre navn gjør skiltet riktigere, men også vanskeligere å lese i fart. Ulempen kan reduseres med større skrift. Feilen ved å utelate et navn kan ikke det." },
      `### Konklusjonen må følge

Du trenger ikke være skråsikker. Du kan konkludere **sterkt** («Argumentet om loven veier tyngst, for det kan ikke stemmes bort»), **forsiktig** («Mye tyder på at …») eller **delt** («For bygda er svaret ja, for ambulansen har det lite å si»). Det du ikke kan, er å si at alle meninger er like gode. Da har leseren gjort arbeidet, og du har sluttet.

Test konklusjonen slik: Stryk den, og gi drøftingen til en annen. Kan han gjette omtrent hva du kom fram til? Da følger den av det du har skrevet. Gjetter han det motsatte, har du enten veid galt eller skrevet galt.

### Fra utkast til ferdig

Her er det som ble av listene til Ailin. Hun hadde åtte argumenter. Hun beholdt tre, og da ble det plass til å tenke.`,
      { f: merk11(AILIN[2], ["**Temasetning.** Den sier hva *slags* grunner de gir, ikke bare at de er imot.", "**Argument i beste form**, med kilde. «Da ser det urimelig ut» viser hvorfor det virker.", "**Møtet.** Hun ser at svaret ikke treffer spørsmålet.", "**Nyansering.** Gruppa er ikke enig med seg selv.", "**Vurdering.** Dette er den nye tanken. Den bringer artikkelen videre."]), t: "Ett av drøftingsavsnittene i den ferdige artikkelen." },
      `Å drøfte muntlig følger samme mønster. Hilde lot klassen øve to og to. Den ene fikk et argument og måtte svare i tre setninger: *Det er riktig at … Men … Det kommer an på om …* Etter en halv time kunne de det utenat, og da begynte det å bli interessant, for da måtte de fylle det med noe.`,
      { gjor: "Finn et spørsmål i saken din som kan besvares på to rimelige måter. Drøft det muntlig med en medelev i fire minutter, der dere bytter side etter to. Skriv etterpå ett avsnitt med de fire trekkene. Strek under vurderingen. Er det en tanke du ikke hadde før dere begynte?", navn: "Til mappa" }
    ], oppg: [
      { grad: 1, sp: "Hvilket av disse spørsmålene kan drøftes, og hvilket kan slås opp? A: Når kom stadnamnlova? B: Bør en kommune kunne si nei til et navn hvis bare én familie bruker det?", svar: "B kan drøftes. A kan slås opp (1990)." },
      { grad: 2, sp: "Sett inn bindeord som passer: «Nettdebatt gir flere en stemme. ____ er det ofte de samme få som bruker den. ____ redaktøren begrenser hvor mye hver kan skrive, kan ordet bli jevnere fordelt.»", svar: "For eksempel *Likevel* og *Hvis*. Også *Samtidig* og *Dersom* passer." },
      { grad: 3, sp: "Her er et argument: «Mobilforbud i timene gir ro.» Skriv innvendingen i sin beste form, og en nyansering som sier når argumentet gjelder.", svar: "For eksempel: «Likevel lærer elevene ikke å styre bruken selv når noen andre legger bort telefonen for dem. Argumentet om ro er derfor sterkest på ungdomstrinnet og svakere på videregående, der mange snart skal klare seg uten en lærer som passer på.» Andre innvendinger er like gode, så lenge en som er imot forbud, ville kjent seg igjen." },
      { grad: 4, sp: "Hva slags konklusjon er dette, og hvorfor er den svak? «Det finnes gode argumenter på begge sider, og hver enkelt må gjøre seg opp sin egen mening.» Skriv en bedre til spørsmålet om å stemme over rekkefølgen.", svar: "Den unngår å svare, og den kunne ha stått etter hvilken som helst drøfting. For eksempel: «En avstemning kan gi kommunen nyttig kunnskap, men den bør ikke avgjøre saken. Når et mindretall blir berørt sterkest, må hensynet til dem veie mer enn antallet hender.» Du kan også konkludere motsatt, hvis det følger av grunnene." },
      { grad: 5, sp: "Drøft på 250–300 ord: *Bør en lokalavis slutte å ha kommentarfelt på nett?* Bruk de fire trekkene minst to ganger, og avslutt med en konklusjon som setter et vilkår.", svar: "Gode argumenter for: Få personer kan skrive nesten alt, tonen skremmer andre bort, og redaktøren har ansvaret for det som blir stående. Imot: Kommentarfeltet er lavterskel, og folk som aldri ville sendt et leserbrev, kan si noe der. Debatten flytter seg ellers til steder uten redaktør. Nyansering: En åpningstid på dagtid, fullt navn eller en grense for antall kommentarer kan ta bort noe av det dårlige. En konklusjon med vilkår kan være: «Kommentarfeltet bør beholdes, forutsatt at noen har tid til å lede det.» Vurder om hvert trekk svarer på det forrige, eller om du bare har laget to lister med bindeord." }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "To artikler om samme skilt", ferd: ["s11-fagsprak"], km: "KM14234 KM14228", inn: [
      `Nå skal du få lese begge artiklene hele. Først den til Emre. Den er på ${ORD8.emre} ord, og den er middels. Det betyr ikke at den er dårlig. Det betyr at den har noe, og at han ikke har sett det selv.`,
      { f: merk11(EMRE[0], ["**For vid start.** Bildet av skiltet er bedre, og det kommer straks etter.", "«Skal jeg skrive om det» gjør ingen jobb. Men **problemstillingen** er god, for den er avgrenset og åpen.", "**Eget materiale**, tydelig avgrenset. Dette er styrken i artikkelen. Men *tull* er ikke et fagord. Hva er det i kommentarene?", "**Tre tanker i ett avsnitt.** *Stråmann* er riktig brukt og forklart. «Ganske sure» er en følelse. Setningen om skrivefeil hører til et annet sted."], { tittel: "Nettkrangling om skiltet" }), t: "Emres artikkel, første del." },
      { f: merk11(EMRE[1], ["**Det beste funnet i hele artikkelen**, på én setning. Hvor mange? Hva betyr det?", "Handler om nettvett i alminnelighet. *lovdata* er et nettsted, ikke en lov. Hvilken paragraf?", "**Ny mening og nytt stoff** i stedet for svar. Hvordan argumenterer de, da?"]), t: "Emres artikkel, siste del. Den har ingen kildeliste ut over det du så i kapittel 6." },
      `Så den til Ailin. Den er på ${ORD8.ailin} ord. Innledningen og midtavsnittet har du sett før. Nå får du se hvor de hører hjemme.`,
      { les: "Når navnet kommer på skilt", av: "Ailin, VG1. Første del", tekst: rens8(AILIN[0]) },
      { f: merk11(AILIN[1], ["**Temasetning** med påstand. Den sier hvorfor avsnittet trengs.", "**Kilden er loven selv**, sitert der ordlyden teller, og så forklart med «altså».", "Hun kritiserer avisa hun håper å stå i, saklig og med kilde.", "**Kildekritikk i åpent lende:** Hun sier hva hun *ikke* vet, og lar være å bygge på det."], { tittel: "Hva loven avgjør" }), t: "Andre del." },
      { les: "Grunnene som blir gitt", av: "Tredje del. Merknadene til dette stykket står i forrige delkapittel", tekst: rens8(AILIN[2]) },
      { f: merk11(AILIN[3], ["Et **eksempel fra et annet sted** gjør at hun kan si noe mer enn at Oterstraum er spesielt.", "**Resonnementet** kommer trinn for trinn, og slutningen kommer med *må derfor ha*.", "**Forbehold:** *kan være*. Hun har ingen kilde som viser at det ene førte til det andre.", "To syn i to jevnlange setninger. Ingen av dem blir gjort dumme.", "**Innvendingen mot henne selv**, og et svar på den."], { tittel: "Et skilt er mer enn et skilt" }), t: "Fjerde del." },
      { f: merk11(AILIN[4], ["**Svar på problemstillingen.** Det bygger på det hun har vist, og inneholder ikke noe nytt.", "**Peker videre**, på noe som ennå ikke er avgjort."], { tittel: "To måter å lese på" }), t: "Avslutningen." },
      { f: boks11(`<b>Kilder</b>` + KILDER8.split("\n\n").map(x => `<p style="margin:.45em 0 0;padding-left:1.4em;text-indent:-1.4em">${x}</p>`).join(""), { b: 640, ekstra: "font-size:.9em" }), t: "Kildelista til Ailin. De fire oppføringene som ikke er fra Oterstraum Avis, finnes også utenfor denne boka, og du kan slå dem opp." },
      `### Hva er det som skiller dem?

Det er ikke lengden, og det er ikke at den ene er flink. Begge har en god problemstilling. Begge har egne undersøkelser. Se på hva de gjør med det de har:`,
      { tab: [["", "Emre", "Ailin"], ["**Struktur**", "Temaer etter hverandre. Avsnittene kunne byttet plass.", "Hvert avsnitt trenger det forrige."], ["**Kilder**", "Nevnt, men ikke til å finne igjen.", "Ført, brukt og vurdert."], ["**Drøfting**", "Deler i grupper og beskriver.", "Lar synene møtes og spør hva som ligger under."], ["**Språk**", "Vagt når det gjelder som mest: *tull, sure, mange*.", "Presist: *orden, bruk, tilhørighet*."], ["**Avslutning**", "En oppfordring.", "Et svar."]], t: "Fem ting å se etter i en fagartikkel. Bruk dem på din egen." },
      `### Fagspråk er presisjon

Det er språket som er lettest å gjøre noe med. Mange tror at fagspråk betyr lange ord. Det betyr at leseren vet nøyaktig hva du mener. Fire grep dekker det meste.

**1. Fyll beholderne.** *Bra, viktig, spesiell, ting, mange* er tomme esker. «Mange er sure» sier nesten ingenting. «31 av 87 kommentarer er imot, og 12 av dem viser til at skiltet blir vanskelig å lese» sier noe.

**2. Bruk fagordet når det sparer deg for en omskrivning.** «Han later som om de andre har sagt noe dummere enn de har» er tretten ord. *Stråmann* er ett. Forklar det første gang hvis leseren kan være i tvil.

**3. Skriv verb, ikke papir.** «Det ble foretatt en gjennomgang av kommentarene» er ikke finere enn «jeg gikk gjennom kommentarene». Substantiver som slutter på *-ing* og *-else*, stjeler ofte verbet i setningen, slik du så i kapittel 4.

**4. Mål kraften.** Forsterkere som *veldig*, *utrolig* og *ekstremt* svekker som regel. Forbehold som *trolig*, *kan* og *i dette materialet* styrker når de er sanne. Setter du forbehold overalt, vet leseren ikke lenger hva du står for.

Er det lov å skrive *jeg*? Ja, når du forteller hva du har gjort: *Jeg har lest 87 kommentarer.* Nei, når du skal begrunne: *Jeg synes det er dumt.* Reglene kan være litt ulike fra skole til skole, så spør læreren din.

### Emre skriver om

Hilde ga Emre én kommentar i stedet for tjue: «Du har funnet noe ingen andre vet. Det står på én linje. Ta det derfra.» Han gikk tilbake til tallene, og en uke senere hadde han dette:`,
      { rad: [{ f: boks11(`<b>Utkast</b>` + avsn11("Fem personer skrev over halvparten av kommentarene."), { b: 300 }) }, { f: boks11(`<b>Etter én kommentar</b>` + avsn11("Et kommentarfelt ser ut som en samtale mellom mange, men det er det ikke. De 87 kommentarene er skrevet av 41 personer, og fem av dem har skrevet 46. Mer enn halvparten kommer altså fra fem mennesker. Når vi sier at «folk på nettet» er sinte, snakker vi derfor kanskje mest om dem. Stemningen i et kommentarfelt er et dårlig mål på stemningen i en bygd."), { b: 340 }) }], t: "Samme funn. Til høyre har det temasetning, tall, utregning, slutning med forbehold og avrunding." },
      `Tallene har han fått ved å telle, og han har skrevet hvordan. Hvem som helst kan telle etter. Det er det fagspråk er til for.`,
      { regel: "Kan jeg telle det? Så skriv tallet.\n\nFinnes det et fagord? Så bruk det, og bruk det likt hver gang.\n\nHvem gjør hva? Så skriv verbet.\n\nHvor sikker er jeg? Så skriv akkurat så sikkert.", navn: "Fire spørsmål til hver setning" }
    ], oppg: [
      { grad: 1, sp: "Gjør setningene presise: a) «Mange på skolen er slitne.» b) «Filmen er veldig spesiell.» Du kan finne på opplysningene.", svar: "For eksempel: a) «I en undersøkelse på VG1 svarte 61 av 104 elever at de sover mindre enn sju timer på hverdager.» b) «Filmen er tatt opp i ett strekk, uten et eneste klipp.»" },
      { grad: 2, sp: "Skriv om til fagspråk, men uten å gjøre det tungt: «Han som har skrevet innlegget, smører skikkelig tjukt på.»", svar: "For eksempel: «Skribenten overdriver gjennomgående.» eller «Innlegget er preget av hyperboler.»" },
      { grad: 3, sp: "Skriv om det tredje avsnittet i Emres artikkel (den om 87 kommentarer) slik at gruppa *tull* får et presist navn. Du må bestemme hva som ligger i den.", svar: "For eksempel: «Jeg har lest de 87 kommentarene som kom de tre første ukene, og delt dem i tre grupper: 24 argumenterer for navnene, 31 argumenterer imot, og 32 inneholder ikke noe argument. Den siste gruppa består av vitser, utrop og svar til andre deltakere.» Nå kan en annen leser gjøre samme sortering og se om hun får det samme." },
      { grad: 4, sp: "Finn ett sted i Ailins artikkel som kunne vært bedre. Begrunn med et av de fem punktene i tabellen, og foreslå en endring.", svar: "Flere steder er mulige. *Kilder:* Hun sammenligner med Bodø ut fra én rapport og kunne hatt med en kilde til. *Drøfting:* «Reaksjonene må derfor ha handlet om noe annet» er sterkt. Noen kan ha reagert på prisen eller på måten det ble vedtatt på. «Har trolig også handlet om noe annet» er tryggere. *Struktur:* Avsnittet om hva navnene betyr, er kort og avbryter litt. Det kunne stått i en fotnote. Det viktigste er at du viser hvor det står, og hva endringen gjør." },
      { grad: 5, sp: "Skriv en tilbakemelding til Emre på 120–150 ord. Den skal begynne med det sterkeste i artikkelen, gi ham *ett* råd om struktur og ett om språk, og være til å bruke i kveld.", svar: "Et eksempel på begynnelse: «Du har lest 87 kommentarer, delt dem i grupper og funnet noe jeg ikke har sett andre skrive: at fem personer står for over halvparten. Bygg artikkelen rundt det. Flytt funnet opp, og la hvert avsnitt svare på *hva betyr det?* Da kan du stryke delen om nettvett, for den handler om noe annet enn problemstillingen.» Rådet om språk kan være å bytte ut *tull* og *sure* med det du faktisk ser. En god tilbakemelding er konkret, viser til steder i teksten og handler om teksten, ikke om Emre." }
    ], antall: [1, 1, 1, 1, 0] },
    { navn: "Test deg selv: plass til én", km: "KM14234 KM14228 KM14224", inn: [
      `Onsdag 11. mars skulle redaksjonen velge. Side 14 har plass til omtrent 700 ord hvis bildet blir lite. Selam hadde lagt de to artiklene ved siden av hverandre på pulten til Magnhild.

«Ho der», sa Magnhild og pekte på den til Ailin. Det tok fire sekunder.

Nymo leste den stående, og da han kom til andre del, satte han seg. «Hun skriver at vi stilte feil spørsmål.»

«Det gjorde vi», sa Selam.

«Ja, og det har vi *skrevet*. På førstesiden. Må vi trykke det én gang til?»

Det er et ordentlig spørsmål. En avis kan ikke trykke all kritikk av seg selv, for da ble det ikke plass til annet. Men denne kritikken er saklig, den har kilde, og artikkelen henger ikke sammen uten den. Tar de ut setningen, må de spørre Ailin først, og da må de si hvorfor. Nymo prøvde å formulere den begrunnelsen høyt og stanset midt i.

«Vi har alt rettet det», sa Selam. «Da må vi tåle å lese om det.»

Han leste avsnittet en gang til. «Hun har i hvert fall ført kilden riktig», sa han, og det var det nærmeste et ja man kom.

### Slik kan du tenke

Oppgavene under blander avsnitt, innledning, drøfting og fagspråk. Når du skal forbedre en tekst, er rekkefølgen viktig. Begynn med det største. Det hjelper ikke å pusse kommaer i et avsnitt som skal strykes:

1. **Innhold:** Svarer teksten på problemstillingen? Hva er det beste den har, og hvor står det?
2. **Oppbygning:** Er det én tanke i hvert avsnitt? Trenger hvert avsnitt det forrige?
3. **Setninger:** Er de presise? Er det for mange substantiver på *-ing*?
4. **Overflate:** Komma, skrivefeil, kildeliste.

De fleste gjør dette i motsatt rekkefølge, fordi overflaten er lettest å se. Da blir teksten pen og like svak. Vil du ha hjelp av en medelev, så be om én av de fire om gangen. «Se etter om hvert avsnitt har én tanke» gir bedre svar enn «Kan du lese gjennom?».

Bruker du et KI-verktøy til å få tilbakemeldinger, gjelder det samme: Be om spørsmål, ikke om ferdig tekst. «Hvilket avsnitt er vanskeligst å følge, og hvorfor?» er noe du kan lære av. En omskrevet tekst er noe du kan levere, og da er det ikke lenger din. Læreren din sier hva som er lov på din skole.

### Avgjørelsen

Artikkelen til Ailin ble trykt fredag 13. mars, hele, med kildeliste og med setningen om avisa. Nymo skrev ingressen selv. Den begynte: «Hun er 16 år og har lest loven.»

Artikkelen til Emre ble ikke trykt. Det er ikke hyggelig å få vite, og Selam brukte litt tid på hvordan hun skulle si det. Hun kunne ha sendt et standardsvar. Hun hadde fått nok av dem.

Hun hadde dessuten sett den ene linja. Hun ringte ham, sa at hun ikke kunne trykke artikkelen, og hvorfor, og spurte så om hun kunne få se hvordan han hadde telt. Han ble stille litt. Så sendte han et regneark med 87 rader. Alt stemte. Uka etter sto det en liten sak på side 3, med navnet hans under: «Fem personer skrev mer enn halvparten». Den ble den mest leste på nettsidene den måneden. I kommentarfeltet kom det tolv kommentarer om at dette ikke kunne stemme. Ni av dem var skrevet av den samme.`,
      { f: felt8(), t: "De 87 kommentarene, én rute for hver. Fargene viser de fem som skrev mest. De 41 lyse rutene er skrevet av 36 personer." },
      `Legg merke til hva som hendte med teksten til Emre. Den ble ikke bedre av at noen rettet kommaene. Den ble bedre av at noen fant det beste i den og sa det høyt. Det er en ting du kan gjøre for andre, og med litt øvelse for deg selv: Les ditt eget utkast som om en annen har skrevet det, og spør hva du ville ha ringt og spurt om.`
    ], oppg: [
      { grad: 1, sp: "Finn temasetningen og avrundingen i det nye avsnittet til Emre («Et kommentarfelt ser ut som …»).", svar: "Temasetning: «Et kommentarfelt ser ut som en samtale mellom mange, men det er det ikke.» Avrunding: «Stemningen i et kommentarfelt er et dårlig mål på stemningen i en bygd.»" },
      { grad: 2, sp: "Regn ut: Hvor stor andel av kommentarene skrev de fem som skrev mest? Hvor mange skrev de andre i gjennomsnitt? Skriv én setning til en fagartikkel med ett av tallene.", svar: "46 av 87 er omtrent 53 prosent. De andre 36 personene skrev 41 kommentarer til sammen, altså litt over én hver. For eksempel: «Mens de fem mest aktive skrev over ni kommentarer hver i gjennomsnitt, nøyde de fleste andre seg med én.»" },
      { grad: 3, sp: "Skriv en ny innledning til Emres artikkel på 60–80 ord. Den skal åpne med funnet eller med en kommentar, og ende i problemstillingen hans.", svar: "For eksempel: «‘Skal vi ha på kinesisk også?’ Kommentaren kom elleve minutter etter at Oterstraum Avis hadde lagt ut bildet av det nye skiltet i Brødvika. I løpet av tre uker kom det 86 til. Kommentarfelt blir ofte brukt som bevis på hva folk mener, men det er sjelden noen ser etter hvordan de er bygd opp. Denne artikkelen undersøker ett av dem. Hvordan argumenterer deltakerne i kommentarfeltet til Oterstraum Avis om skiltet i Brødvika?» (Klokkeslettet må selvfølgelig stemme.)" },
      { grad: 4, sp: "Saken på side 3 sier at fem personer skrev mer enn halvparten av kommentarene. Hva kan leserne *ikke* slutte av det? Nevn to ting, og forklar.", svar: "De kan ikke slutte at de fem mente det samme, for det står det ikke noe om. De kan heller ikke slutte at alle de andre i bygda, de som ikke skrev noe, er uenige med dem. Vi vet heller ikke om alle navnene er ekte, eller om det er slik i andre kommentarfelt. Funnet gjelder ett felt i tre uker." },
      { grad: 5, sp: "Burde redaksjonen ha spurt Ailin om å stryke setningen som kritiserer avisa? Drøft på 150–200 ord. Bruk de fire trekkene, og ta hensyn til at Ailin er 16 år og skriver i avisa for første gang.", svar: "Et argument for å spørre: Feilen er alt rettet, og en ung skribent bør kanskje skånes for å bli sittende i en strid med redaksjonen. Innvendingen: Nettopp fordi hun er ung og ny, er det vanskelig for henne å si nei, og da er ikke et spørsmål bare et spørsmål. Dessuten er setningen saklig og viktig for resonnementet. Nyanseringen kan gå på *hvordan* det blir gjort: Redaksjonen kan be om at rettelsen blir nevnt, og det har hun alt gjort. En mulig vurdering er at de bør la den stå, og heller spørre om hun vil at noen skal lese gjennom teksten sammen med henne før den går i trykken. Andre konklusjoner er mulige, men de må ta med at avisa har mer makt enn henne." }
    ] }
  ],
  sam: ["Ett avsnitt er én tanke: temasetning, utdyping, belegg, avrunding.", "Skriv temasetningene først, og lag en omvendt disposisjon etterpå.", "Åpne konkret, avgrens, still spørsmålet. Avslutt med et svar på det.", "Å drøfte er å la argumentene møtes: argument, innvending, nyansering, vurdering.", "Fagspråk er presisjon. Tall, fagord, verb og riktig styrke.", "Rett det største først: innhold, oppbygning, setninger, overflate."],
  samf: under11(logg11(8), kjede11("Fra notater til artikkel", [["Spørsmål", "problemstilling|og undersp.", BLA11], ["Avsnitt", "en temasetning|for hvert", OKER11], ["Utkast", "hoveddelen|først", LIL11], ["Bakfra", "hva sier hvert|avsnitt?", ROD11], ["Ferdig", "innledning, språk,|kilder", GRO11]])) }]];
}
