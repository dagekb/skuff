/* Norsk VG1, kapittel 11: Siste utgave (s11-bearbeide, s11-fri, muntlig KM14225). Juni.
   LØSNINGEN PÅ DEN RØDE TRÅDEN STÅR I «Når løvet er sprunget».
   Opplysningene om gråor (navn, bark til garving, blomstring, Olderfjord) er fra Store norske leksikon. Olderfjord/Leaibevuotna/Leipovuono er virkelige navn i Porsanger. Oterstraum og Brødvika er funnet på.
   Vurdering: Læreplanen i norsk (NOR01-08): standpunktkarakter og eksamen etter VG3.
   Alle tekstene er skrevet til boka. Brevet til Inger Mikalsen er bare gjengitt i «hennes egen oversettelse», fordi samisk tekst må skrives av noen som kan språket. */
{
const { under11, kjede11, nn, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, KANT11, r11, c11, p11, t11, ark11, boks11, avsn11, brev11, merk11, manus11, skilt11, logg11 } = BOKER["norsk-11"].v;

const UTKAST = `[1]Det har vært et veldig lærerikt år på side 14, og jeg har lært utrolig mye. [2]Det har kommet mange innlegg om mange forskjellige ting. Noen var bra, og noen var ikke så bra.

[3]Skiltet i Brødvika har skapt stort engasjement. Folk har skrevet om loven, ambulansen, melskuta, historien, nynorsk og mye annet. Det viser at folk bryr seg.

[4]En ting jeg har lært, er at man må lytte. Når noen sender inn et brev, så er det viktig å lese det. Det gjorde vi ikke alltid.

[5]Derfor synes jeg at alle burde bli flinkere til å lytte til hverandre, for da blir samfunnet bedre for alle.`;
const BREVET = `God dag.

Jeg heter Inger Mikalsen og bor i det gule huset. Jeg har bodd her i åttifire år, når jeg ikke regner med de årene jeg var på skolen.

Nå har kommunen satt opp et skilt, og det er plass til to navn til. Da vil jeg fortelle hva det ene betyr, for det er det ingen som har spurt om.

Kommer du inn bukta fra sjøen, ser du or. Det har alltid vært or her. Or står med føttene i vann og klager ikke. Mor la barken av or i vannet når hun skulle gjøre skinn rødt og mykt. Far sa at or er dårlig ved, og fyrte med den likevel. Om våren blomstrer or mens det ennå er snø, og da vet vi at vinteren er ferdig, selv om den ikke vet det selv.

Derfor heter det Leaibeluokta. Bukta med or. Det er ikke noe mer med det.

Jeg har hørt at folk tror det betyr brød. Det er et pent navn, det også. Men den som tror det, har ikke sett seg rundt.`;
const SISTE = `[1]Den første uka mi på side 14 fikk vi et brev på samisk. Ingen av oss kunne lese det. Jeg sendte et svar der det sto at vi dessverre bare kunne trykke innlegg på norsk. Det sto ikke at vi ikke hadde forstått det.

[2]Så skrev vi om skiltet i ti måneder. Vi trykte 231 innlegg. Vi spurte hva folk mente om tre navn som betydde det samme. Vi spurte arkivet om en skute. Vi spurte loven, ambulansen og bygdelaget. [3]Svaret lå i skuffen på venstre side, under en bunke julehilsener.

[4]Man kan si at ingen visste det, og at det derfor ikke var noens feil. Men vi visste at vi ikke visste. På brevet hadde jeg satt et spørsmålstegn i margen. Et spørsmålstegn er ikke et spørsmål før noen får det.

[5]Oterstraum Avis rettet mange feil dette året. Den største rettelsen står øverst på siden i dag. Den minste er denne: I skuffen der det står *Svarast*, hadde vi trengt en til ved siden av.`;

/* ---------- Tegninger ---------- */
// Veien navnet gikk
const navn11 = () => ark11(640, 372, [["Leaibeluokta", "nordsamisk: «bukta med or»", GRO11, "folk ga stedet navn etter det de så"], ["Leipälahti", "kvensk: «brødbukta»", OKER11, "naboene hørte leipä, som betyr brød"], ["Brødvika", "norsk", BLA11, "en embetsmann oversatte det kvenske navnet"]].map(([n, b, f, t], i) => { const y = 34 + i * 118; return t11(320, y - 8, t, { s: 18, kurs: 1 }) + r11(90, y, 460, 66, f, 10) + t11(320, y + 29, n, { s: 25, f: "#fff", v: 700 }) + t11(320, y + 54, b, { s: 18, f: "#fff" }) + (i < 2 ? p11(`M320 ${y + 70}v14m-7 -7l7 8l7 -8`, "none", GRA11, 3) : ""); }).join(""), "Tre navn i rekkefølge. Først Leaibeluokta, nordsamisk for bukta med or. Så Leipälahti, kvensk, fordi naboene hørte ordet for brød. Til slutt Brødvika, oversatt fra kvensk.", 600);
// Det nye skiltet
const nytt11 = () => ark11(640, 300, r11(0, 0, 640, 300, "#d8e8e6") + p11("M0 190L120 120L230 176L360 96L500 176L640 130V300H0Z", "#8fa3ad") + r11(0, 196, 640, 40, "#7f9fb0") + p11("M0 228Q320 206 640 232V300H0Z", "#9fae6e") + r11(210, 170, 12, 104, "#7d8288") + r11(418, 170, 12, 104, "#7d8288") + r11(170, 22, 300, 164, "#f4f5f5", 8, `stroke="#22282d" stroke-width="4"`) + [["Leaibeluokta", 68], ["Leipälahti", 116], ["Brødvika", 164]].map(([n, y]) => t11(320, y, n, { s: 34, v: 700, f: "#1d2226" })).join(""), "Et skilt med tre navn i samme størrelse: Leaibeluokta, Leipälahti og Brødvika.", 560);
const kort11 = L => boks11(`<b style="display:block;margin-bottom:.35em">${L[0]}</b>` + L.slice(1).map(l => `<div style="padding:.12em 0">– ${l}</div>`).join(""), { b: 300, ekstra: "font-size:.94em" });

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Siste utgave", f: skilt11(11), laer: ["å gjøre tilbakemeldinger om til handling", "å skrive en kort fagtekst fra oppgave til ferdig svar", "å legge fram et tema muntlig og drøfte det", "å vurdere din egen tekst etter kriterier, og hva du tar med deg til VG2"],
  inn: [`I juni var det nesten ikke noe skilt å se lenger. Busken ved siden av hadde fått løv, og bare en hvit kant stakk fram. Turister kjørte forbi og måtte snu ved enden av veien.

Selam hadde to uker igjen av vikariatet. Kommunestyret skulle bestemme rekkefølgen på navnene onsdag 10. juni. Siste avis før ferien kom fredag 19.

«Du skal skrive på side 14 sjølv den dagen», sa Magnhild. «Eitt år. Tre hundre ord. Kva har vi lært?»

Selam skrev et utkast samme kveld. Hun ble ferdig på tjue minutter og var fornøyd. Det skulle ha gjort henne mistenksom.`],
  del: [
    { navn: "Fra kommentar til handling", ferd: ["s11-bearbeide"], km: "KM14228", inn: [
      `Her er utkastet. Magnhild leste det med blyanten i hånda:`,
      { f: merk11(UTKAST, [nn("Kva lærte du? Vis det."), nn("Kven? Kva? Dette kunne ha stått i kva avis som helst."), nn("Opprekning. Vel éi sak."), nn("**Her er du!** Kva brev? Kven var det som ikkje las?"), nn("Dette er ikkje di meining. Det er ein kalender.")], { tittel: "Et år på side 14" }), t: "Første utkast, med kommentarene fra Magnhild." },
      `Selam likte den fjerde kommentaren. De andre likte hun ikke. Hun la arket med skriftsiden ned og gikk en tur, og det er det riktige å gjøre. En tilbakemelding er vanskelig å bruke de første ti minuttene, for da handler den om *deg*. Etterpå handler den om teksten.

### Trinn 1: Sorter

Tilbakemeldinger kommer sjelden i riktig rekkefølge. De kommer i den rekkefølgen leseren oppdaget noe. Sorter dem selv, fra det største til det minste: **innhold**, **oppbygning**, **språk**, **kilder og overflate**. Begynn med det første. Mye av det andre forsvinner av seg selv når avsnittet blir skrevet på nytt.

### Trinn 2: Gjør dem om til verb

«Kva lærte du?» er et spørsmål. «For vagt» er en dom. Ingen av dem er noe du kan *gjøre*. En tilbakemelding blir nyttig når du har gjort den om til en handling: **legge til, stryke, flytte, bytte, slå sammen, dele** eller **undersøke**.`,
      { tab: [["Kommentar", "Gjelder", "Handling"], ["Hva lærte du? Vis det.", "innhold", "*Bytt* påstanden med én hendelse."], ["Kunne stått i hvilken avis som helst.", "innhold", "*Stryk* avsnittet."], ["Opprekning. Velg én sak.", "opp\u00adbygning", "*Stryk* alt unntatt brevet."], ["Her er du! Hvilket brev?", "innhold", "*Flytt* det øverst, og *legg til* hvem, hva og når."], ["Det er en kalender.", "innhold, språk", "*Stryk* rådet til leserne. *Bytt* det med noe jeg har gjort."]], t: "Lista til Selam. Fire av fem handlinger er å stryke eller flytte. Det er helt vanlig." },
      `Det er lov å være uenig. En tilbakemelding er en opplysning om hvordan teksten virket på *én* leser. Er du uenig, så spør deg først hvorfor leseren stusset. Noen ganger er forslaget galt, og stedet riktig: Der var det noe, men løsningen er en annen.

Tenk også på hvem du spør. En som er glad i deg, sier at det er bra. En som har dårlig tid, sier at det er bra. Spør heller en som ikke kjenner saken, og gi henne en bestemt oppgave: *Sett en strek der du ikke lenger er sikker på hva jeg mener.* Da får du et sted å begynne, og ikke en karakter.

### Trinn 3: Skriv på nytt, ikke oppå

Den vanligste feilen er å svare på kommentaren med et ord. Noen skriver «Hva mener du?» i margen, og skribenten legger til *virkelig*. Se på forskjellen:`,
      { feil: "En ting jeg virkelig har lært, er at man må lytte. Når noen sender inn et viktig brev, så er det veldig viktig å lese det ordentlig.", rett: "Den første uka mi fikk vi et brev på en hel side, skrevet for hånd med blå penn. Jeg sendte et svar samme dag. Jeg hadde ikke lest det, for jeg kunne ikke språket, og det skrev jeg ikke." },
      `Den øverste har fått fire nye ord. Den nederste har fått et brev, en penn og en feil. Den trenger ikke lenger å si at det er viktig å lytte.

### Trinn 4: Sjekk at det hjalp

Legg kommentarene ved siden av den nye teksten og spør for hver av dem: *Ville leseren skrevet det samme nå?* Les så teksten høyt fra begynnelse til slutt, for nye setninger lager nye skjøter. Til slutt kommer kommaene, skrivefeilene og kildelista.

Selam kom til trinn 3. Så stanset hun. *Hva sto det egentlig i brevet?* Hun kunne ikke skrive ferdig før hun visste det. Den siste handlingen på lista ble derfor et verb som ikke sto der fra før: *undersøk*.`,
      { regel: "**Vent** til det handler om teksten.\n\n**Sorter** fra stort til lite.\n\n**Oversett** hver kommentar til et verb.\n\n**Skriv på nytt**, og les høyt.\n\n**Sjekk** mot kommentarene, én for én.", navn: "Fem trinn fra kommentar til bedre tekst" },
      { gjor: "Nå velger du teksten din. Legg ut alt du har samlet i mappa siden august, og velg én. Ta ikke nødvendigvis den beste. Ta den du har mest lyst til å gjøre bedre. Få tre kommentarer fra en leser, lag en liste med verb, og skriv den om. Ta vare på begge utgavene.", navn: "Til mappa" }
    ], oppg: [
      { grad: 1, sp: "Gjør kommentarene om til handlinger. Begynn med et verb: a) «Dette har du alt sagt.» b) «Hvor har du dette fra?» c) «Jeg faller av her.»", svar: "For eksempel: a) Stryk den ene av de to setningene. b) Legg til kilden. c) Del avsnittet i to, eller legg til en overgang." },
      { grad: 2, sp: "Sorter kommentarene fra det du bør ta først, til det du bør ta sist: *Kommafeil i linje 4. – Du svarer ikke på problemstillingen. – Avsnitt 2 og 5 sier det samme. – «Dritbra» passer ikke her.*", svar: "1. Du svarer ikke på problemstillingen. 2. Avsnitt 2 og 5 sier det samme. 3. «Dritbra» passer ikke her. 4. Kommafeil i linje 4." },
      { grad: 3, sp: "Skriv om det andre avsnittet i utkastet til Selam («Skiltet i Brødvika har skapt stort engasjement …») slik at det handler om én sak. Du kan bruke det du vet fra boka.", svar: "For eksempel: «I januar sendte lederen i bygdelaget oss en historie om en skute med mel. Alle likte den. Den sto i et hefte fra 1974, men lenger tilbake enn det kom vi ikke. Vi trykte den likevel, med et avsnitt om hva vi hadde funnet ut. Etterpå ringte tre personer og var sinte, og to ringte og fortalte om andre hefter.» Avsnittet *viser* engasjementet og trenger ikke bruke ordet. (Detaljene må selvsagt være sanne i en virkelig avis.)" },
      { grad: 4, sp: "«Dette er litt kjedelig.» Skriv to grunner til at dette er en dårlig tilbakemelding, og skriv en bedre til et avsnitt du velger fra denne boka.", svar: "Den sier ikke *hvor* eller *hvorfor*, og den gir ingen handling. Den er en dom over opplevelsen til leseren. Bedre: «Avsnitt tre har fem setninger som alle begynner med *Det*. Begynn den andre og den fjerde med tid eller sted, så får det mer fart.» En god tilbakemelding peker på et sted, sier hva som skjer der, og gjør det mulig å gjøre noe." },
      { grad: 5, sp: "Finn en egen tekst som er minst tre måneder gammel. Skriv fem kommentarer til den som om en annen hadde skrevet den, sorter dem og gjennomfør de to viktigste. Skriv til slutt 100 ord om hva du gjorde, og hvorfor.", svar: "Vurder kommentaren din etter tre punkter: Nevner du konkrete steder i teksten? Er endringene større enn enkeltord? Kan du si hva som ble bedre for *leseren*? For eksempel: «Jeg flyttet eksempelet med bussen fra slutten til begynnelsen, fordi leseren da ser problemet før jeg forklarer det. Etterpå kunne jeg stryke hele den gamle innledningen, for den sa det samme med vagere ord.» Et svar som bare sier «jeg rettet skrivefeil og gjorde språket bedre», er ikke ferdig." }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "To svar på samme oppgave", ferd: ["s11-fri"], km: "KM14234 KM14228 KM14235", inn: [
      `Ikke alle fagtekster er lange. På skolen skriver du ofte korte svar på 100 til 250 ord, uten hjelpemidler og med klokka på veggen. Da er det ikke tid til å finne formen underveis. Du må ha den med deg.

### Les verbet

Hver oppgave har et **oppgaveord** som sier hva du skal gjøre. Svarer du på et annet verb, hjelper det ikke hvor godt du skriver:`,
      { tab: [["Ordet", "Betyr", "Svaret begynner gjerne med"], ["**Gjør rede for**", "Forklar, ordnet og nøytralt.", "en definisjon"], ["**Analyser**", "Del opp og vis hvordan det virker.", "hva teksten vil"], ["**Tolk**", "Si hva det kan bety, med belegg.", "en påstand om temaet"], ["**Sammen\u00adlign**", "Vis likt og ulikt på de samme punktene.", "det viktigste som er likt"], ["**Drøft**", "La argumenter møtes, og konkluder.", "hva det er uenighet om"], ["**Vurder**", "Si hva du mener om kvaliteten, etter kriterier.", "kriteriet"]], t: "*Gjør rede for* har ikke plass til meningen din. *Drøft* er ikke ferdig uten den." },
      `Ofte har oppgaven to verb. «Gjør rede for X, *og* drøft Y» betyr to deler, og den andre er som regel den viktigste. Bruk to minutter før du skriver: Strek under verbene, skriv hovedpoenget i én setning, og skriv ett stikkord for hvert avsnitt. Det føles som bortkastet tid, og det er de to beste minuttene du bruker.`,
      { eks: "To minutters plan til oppgaven «Gjør rede for hva kodeveksling er, og drøft om elever bør få kodeveksle i timene»", los: ["**Verbene:** *Gjør rede for* og *drøft*. Den første delen blir omkring en tredjedel, den andre resten.", "**Hovedpoenget i én setning:** Kodeveksling hjelper når målet er å forstå, men ikke når målet er å øve på norsk.", "**Avsnitt 1:** definisjon, og et eksempel på en setning med to språk.", "**Avsnitt 2:** for: Eleven får brukt alt hun kan, og gruppearbeidet går raskere. Imot: Noen i gruppa kan bli stående utenfor.", "**Avsnitt 3:** skillet mellom å forstå og å øve. Konklusjon: Ja, når alle i gruppa er med."] },
      `Planen er på fem linjer og kan skrives i margen. Legg merke til at hovedpoenget er bestemt *før* avsnittene. Blir det feil underveis, er det lett å forandre én linje og tungt å forandre en hel tekst. Får du en oppgave der du kan velge form selv, for eksempel å kombinere to sjangre, bruker du de to minuttene på samme måte. Da er spørsmålet hva den andre formen kan si som den første ikke kan.

### Oppgaven

> *Gjør rede for hva et stråmannsargument er. Drøft kort om et stråmannsargument alltid er uærlig. 120–170 ord.*

Her er to svar. Det første er middels:`,
      { f: merk11(`[1]Et stråmannsargument er et argument som mange bruker i debatter. Det er når man bruker en stråmann. Det er en dårlig måte å argumentere på.

[2]For eksempel hvis noen sier at vi bør ha tre navn på et skilt, og så sier en annen at «skal vi ha på kinesisk også?» Da er det en stråmann.

[3]Jeg synes at stråmenn er uærlige fordi man ikke hører på hva den andre sier. Det er viktig å høre på hverandre. På den andre siden er det kanskje ikke alltid med vilje. [4]Så det kommer an på.`, ["Forklarer ordet med ordet selv. Hva *er* det?", "**Godt eksempel**, men det blir ikke forklart. *Hvorfor* er det en stråmann?", "Her begynner drøftingen, men tanken om «med vilje» blir ikke fulgt opp.", "Kommer an på *hva*? Der er hele svaret."], { tittel: "Svar A" }), t: "Middels. Eleven har skjønt det, men lar leseren gjøre resten. Svaret er dessuten for kort, 94 av minst 120 ord." },
      { f: merk11(`[1]Et stråmannsargument er å gjengi motparten som om hun har sagt noe dummere eller mer ytterliggående enn hun har, og så angripe det. [2]Foreslår noen tre navn på et skilt, og svaret er «Skal vi ha på kinesisk også?», er det ingen som har foreslått kinesisk. Forslaget er gjort latterlig uten å være besvart.

[3]Ofte er dette uærlig: Den som gjør det, vet hva motparten mente, og håper at publikum ikke merker forskjellen. Men stråmenn kan også oppstå ved en misforståelse. I en opphetet debatt hører vi lett det vi venter å høre, og da angriper vi i god tro noe ingen har sagt. [4]Virkningen er den samme, men skylda er mindre. Forskjellen viser seg først når noen sier fra: Den som har misforstått, retter seg. Den uærlige gjentar det. [5]Et stråmannsargument er altså alltid en feil, men det er først uærlig når man vet bedre.`, ["**Definisjonen** står i første setning og har to ledd.", "**Eksempelet blir forklart.**", "**To muligheter** får hver sin begrunnelse, bundet sammen med *ofte* og *men*.", "**Nyansering** som finner et skille man kan bruke i praksis.", "**Konklusjon** som svarer på nøyaktig det oppgaven spurte om: *alltid?*"], { tittel: "Svar B" }), t: "Godt. Svar B er lengre, men har ikke flere tanker enn det trenger." },
      `### Vurder etter kriterier

«Den andre er bedre» er lett å si. En vurdering forteller *på hvilke punkter*. Dette er vanlige kriterier for en kort fagtekst. Læreren din kan ha andre ord for dem:`,
      { tab: [["Kriterium", "Middels", "Godt"], ["**Svarer på opp\u00adgaven**", "Begge verbene er med, men det ene tar slutt.", "Begge verbene er besvart, og konklusjonen gjelder spørsmålet."], ["**Faglig innhold**", "Fagordet er nevnt.", "Fagordet er forklart og brukt på et eksempel."], ["**Opp\u00adbygning**", "Avsnitt, men løse setninger.", "Hver setning bygger på den forrige."], ["**Språk**", "*Det er når*, *viktig*, *kommer an på*.", "Presise verb og riktig styrke."]], t: "Å gå fra middels til godt handler sjelden om å kunne mer. Det handler om å si ferdig det du har begynt på." },
      `### Hva teller?

Etter VG1 på studieforberedende er det ingen standpunktkarakter i norsk og ingen eksamen. De kommer etter VG3. Målene på VG1 er likevel grunnlaget for alt som kommer, og de blir ikke gjentatt. I år har du derfor noe som er sjelden: tid til å prøve ting som kan gå galt.

Bruk tekstverktøy og KI slik læreren din sier at du kan. En god regel for deg selv er at du alltid skal kunne forklare hvorfor en setning står der. Kan du ikke det, er den ikke din ennå.`
    ], oppg: [
      { grad: 1, sp: "Strek under oppgaveordene, og si hvor mange deler svaret bør ha: «Analyser bruken av patos i talen til Henry Mikkola i kapittel 2, og vurder om den passer til situasjonen.»", svar: "*Analyser* og *vurder*. To deler: først hvordan han vekker følelser, så om det passer (aptum), med begrunnelse." },
      { grad: 2, sp: "Rett definisjonen: «Et importord er når man har tatt et ord.»", svar: "For eksempel: «Et importord er et ord som er tatt inn i norsk fra et annet språk, for eksempel *pizza*.» En definisjon sier først hva slags ting det er (*et ord*), og så hva som skiller det fra andre." },
      { grad: 3, sp: "Skriv ferdig drøftingen i svar A. Begynn med: «Det kommer an på om …» Bruk 50–70 ord.", svar: "For eksempel: «Det kommer an på om den som bruker stråmannen, vet hva motparten egentlig mente. Er det en misforståelse, er det en feil som kan rettes med ett spørsmål: *Mente du …?* Gjør man det med vilje, prøver man å vinne debatten ved å lure dem som hører på. Da er det uærlig, selv om alle ordene hver for seg er sanne.»" },
      { grad: 4, sp: "Svar på denne oppgaven på 150–200 ord: «Gjør rede for hva dramatisk ironi er. Vis med et eksempel fra en tekst eller film du kjenner, hvilken virkning det kan ha.» Vurder etterpå svaret ditt med de fire kriteriene.", svar: "Et godt svar har definisjonen først: *Dramatisk ironi er når leseren eller publikum vet mer enn en av personene.* Så kommer ett eksempel som er forklart, for eksempel «Hun hadde begge vottene på» i «Stigen»: Vi vet at letingen er oppdiktet, sjåføren vet det ikke. Virkningen kan være spenning, humor eller at vi føler oss innviet. I vurderingen bør du kunne peke på hvor hvert kriterium er oppfylt, og hva du ville endret." },
      { grad: 5, sp: "Lag en oppgave med to oppgaveord til en medelev, med stoff fra to ulike kapitler i denne boka. Skriv så et løsningsforslag på 200 ord og tre punkter som viser hva som skiller et middels svar fra et godt.", svar: "For eksempel: «Gjør rede for V2-regelen, og drøft om en avis bør rette ordstillingen i innlegg fra folk som lærer norsk.» eller «Analyser synsvinkelen i ‘Stigen’, og sammenlign med ‘Utviklingssamtale’.» Sjekk at oppgaven kan løses på 200 ord, at begge verbene krever noe forskjellig, og at punktene dine beskriver det som *står* i svaret, og ikke hvor flink eleven er." }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Fem minutter og tre spørsmål", km: "KM14225 KM14224", inn: [
      `Emre skulle legge fram torsdag 4. juni. Oppgaven var å greie ut om og drøfte et tema i fem minutter, og så svare på spørsmål. I mars hadde han skrevet en artikkel som ikke ble trykt. Denne gangen begynte han med spørsmålet og ikke med stoffet: *Hvem bestemmer hva et sted heter?*

### Å greie ut og å drøfte

Målet for VG1 har to verb. Å **greie ut** er å gjøre et tema klart for noen som ikke kan det: Hva er det, hvordan henger det sammen, hva er viktig? Å **drøfte** kan du fra før. I en muntlig framlegging må lytteren høre når du går fra det ene til det andre, for hun kan ikke bla tilbake. Derfor sier du det: *Så langt om hvordan det er. Nå til hvordan det bør være.*

Muntlig er ikke en tekst lest høyt. Setningene må være kortere, det viktigste må gjentas, og ett godt eksempel er verdt mer enn tre. Regn med omkring 120 ord i minuttet når du snakker rolig. Fem minutter er altså ikke mer enn 600 ord, og da må du ha pauser med i regnestykket.

### Stikkord, ikke manus

Den som leser opp et manus, ser ned. Den som har lært det utenat, er redd for å glemme en linje. Skriv heller hele framleggingen én gang for å se at den henger sammen, og kok den så ned til noen få kort. Skriv ut bare den første setningen, den siste setningen og sitatene:`,
      { rad: [{ f: kort11(["1 Åpning", "«Stedet jeg bor på, har to navn.»", "kartet og vi", "hvem har rett?", "SPØRSMÅLET"]) }, { f: kort11(["2 Slik er det", "bruk → skilt", "stadnamnlova 1990", "kommunen bestemmer navn på grender", "samisk og kvensk: «til vanleg»"]) }, { f: kort11(["3 Bør det være slik?", "for: kjenner stedet", "mot: folk flytter (jeg også)", "skillet: KALT / HETT", "«Et navn tilhører også dem som ga det.»"]) }], t: "Kortene til Emre. Tre kort for fem minutter. Han skrev dem om fire ganger, og da kunne han dem nesten uten å se." },
      `### Når du er nervøs

Nesten alle er det, og de som hører på, merker det mindre enn du tror. Det som hjelper, er kjedelig: Øv høyt, stående, minst tre ganger, og ta tida. Lær de to første setningene godt, for det er der stemmen er tørrest. Se på én person om gangen, og hold blikket en hel setning. Mister du tråden, så stopp, se på kortet og begynn på neste punkt. En pause på tre sekunder føles som et minutt for deg. For lytteren er det bare et sted å puste.

Emre mistet tråden én gang, mellom det andre og det tredje kortet. Han sa «vent litt», leste og fortsatte. Etterpå var det ingen andre enn han som husket det.

### Slik hørtes det ut

Teksten er skrevet ned etter det han sa, og er litt kortet:`,
      { f: merk11(`[1]Stedet jeg bor på, har to navn. Det ene står på kartet, og det andre bruker vi. Så hvem har rett, vi eller kartet? [2]Jeg skal først fortelle hvordan navn på steder blir bestemt i Norge. Så skal jeg drøfte om det bør være de som bor der, som bestemmer.

[3]Navn blir til ved at folk bruker dem. Ingen holdt møte om Straumneset. Men når et navn skal på skilt og kart, må noen bestemme. Da gjelder stadnamnlova fra 1990. Kommunen bestemmer navn på tettsteder og grender. Samiske og kvenske navn som folk bruker, skal «til vanleg» stå sammen med det norske.

Så langt om hvordan det er. [4]Bør de som bor der, bestemme alt? Det er mye som taler for det. De kjenner stedet, og de skal leve med navnet. Men folk flytter. I bygda mi har de fleste kommet de siste tjue årene, jeg også. Skal bare vi stemme, kan et navn forsvinne fordi ingen av oss vet at det finnes.

[5]Derfor har jeg kommet til et skille. De som bor der, bør bestemme hva stedet blir *kalt*. Men de kan ikke bestemme hva det har *hett*. Et navn tilhører også dem som ga det, og de er ikke alltid der til å stemme.`, ["**Åpner med seg selv**, kort, og går rett til spørsmålet.", "**Sier hva som kommer.** Lytteren trenger et kart.", "**Greier ut:** bruk, lov, hvem som bestemmer. Kilden blir nevnt i setningen.", "**Drøfter:** argument i beste form, så *men*. Han regner seg selv med.", "**Et skille** i stedet for et ja eller nei. Siste setning er skrevet for å bli husket."], { tittel: "Hvem bestemmer hva et sted heter?" }), t: "Framleggingen til Emre. I sin helhet tok den fire minutter og førti sekunder." },
      `### Spørsmålene etterpå

Mange gruer seg mest til dette, og det er her det blir en **fagsamtale**. Spørsmålene er ikke en felle. De gir deg sjansen til å vise at du kan *tenke* med stoffet:`,
      { f: manus11([["HILDE", "Du sa at navnet tilhører dem som ga det. Men de er døde. Hvordan kan de eie noe?"], ["EMRE", "Eie er kanskje feil ord. Jeg mener at vi ikke kan late som om de ikke fantes."], ["HILDE", "Hva gjør du hvis ingen vet hvem som ga navnet?"], ["EMRE", "Det vet jeg ikke. (Pause.) Jeg ville begynt med det eldste stedet det står skrevet. Og så ville jeg spurt noen som kan språket."], ["AILIN", "Er det ikke udemokratisk at flertallet ikke får bestemme?"], ["EMRE", "Det er et godt argument. Demokrati er at flertallet bestemmer. Men det er også at noen ting ikke kan stemmes bort. Akkurat hvor grensen går med navn, er jeg usikker på."], ["HILDE", "Hva ville fått deg til å skifte mening?"], ["EMRE", "Hvis de som bruker navnet, sa at de ikke brydde seg."]]), t: "Fagsamtalen etter framleggingen." },
      `Se på de tre svarene som begynner med at han *ikke* vet. Ingen av dem slutter der. «Det vet jeg ikke» blir fulgt av *hvordan han ville funnet det ut*. «Eie er kanskje feil ord» viser at han hører hva spørsmålet treffer. Og når Ailin har et godt argument, sier han det høyt før han svarer. Det tar to sekunder og gir tid til å tenke.

Noen grep som virker i en fagsamtale:

- Gjenta spørsmålet med egne ord hvis du er usikker på det. *Mener du om …?*
- Svar kort først, og begrunn etterpå.
- Gå tilbake til stoffet ditt: *Det ligner på det jeg sa om …*
- Bygg på det andre sier. *Jeg er enig i det første, men …*

Hilde skrev én linje i boka si etterpå. *Det eldste stedet det står skrevet, og noen som kan språket.* Hun sendte den til Selam, som hadde spurt om å få høre hvordan det gikk.`,
      { gjor: "Lag en framlegging på fem minutter med utgangspunkt i teksten du har valgt fra mappa. Skriv tre kort. Legg fram for to andre, som skal stille tre spørsmål hver. Minst ett av dem skal være *Hva ville fått deg til å skifte mening?*", navn: "Høyt" }
    ], oppg: [
      { grad: 1, sp: "Hva er forskjellen på å greie ut og å drøfte? Finn setningen der Emre går fra det ene til det andre.", svar: "Å greie ut er å forklare hvordan noe er og henger sammen. Å drøfte er å la argumenter møtes og komme fram til noe. Overgangen er «Så langt om hvordan det er.»" },
      { grad: 2, sp: "Gjør denne setningen muntlig: «Hensynet til trafikksikkerhet blir av flere debattanter framholdt som avgjørende.»", svar: "For eksempel: «Mange sier at det viktigste er at det er trygt. Skiltet må kunne leses i fart.»" },
      { grad: 3, sp: "Skriv tre stikkordskort til et tema du kan godt. Høyst fem linjer på hvert, og bare to hele setninger til sammen.", svar: "Sjekk: Er den første og den siste setningen skrevet ut? Kan du snakke i omkring halvannet minutt om hvert kort uten å lese? Er spørsmålet ditt på det første kortet? Er det tydelig hvor du begynner å drøfte?" },
      { grad: 4, sp: "Skriv et godt svar på 40–60 ord på dette spørsmålet, som du ikke var forberedt på: «Hvorfor er dette viktig, egentlig?» Velg temaet selv.", svar: "For eksempel: «For meg ble det viktig da jeg skjønte at det ikke bare gjelder skilt. Hver gang vi gir noe et navn, bestemmer vi hva som er det vanlige. Du kan godt mene at det er en liten sak, men den er liten på samme måte som et fødselsår i passet: Den merkes først når det står feil.» Et godt svar går ikke i forsvar, og det har ett konkret bilde." },
      { grad: 5, sp: "Hør en framlegging i klassen, en podkast eller et debattprogram. Skriv 200 ord der du vurderer hvordan én av deltakerne lytter og bygger på det de andre sier. Gi to eksempler med omtrentlig ordlyd.", svar: "Et godt svar skiller mellom det personen *mener* og det personen *gjør* i samtalen. Se etter: Gjentar hun motpartens poeng riktig? Svarer hun på spørsmålet eller på et annet? Sier hun noen gang at den andre har rett i noe? Avbryter hun, og når? Avslutt med en vurdering etter ett tydelig kriterium, for eksempel om samtalen kom videre på grunn av henne." }
    ] },
    { navn: "Når løvet er sprunget", km: "KM14227 KM14231 KM14236", inn: [
      `Lørdag 6. juni tok Selam bussen til Brødvika. Hun var den eneste som skulle så langt. Sjåføren så på henne i speilet. «Du er hun fra avisa», sa han. «Jeg har mange votter liggende.» Mer sa han ikke.

Inger Mikalsen sto i hagen foran det gule huset. Hun hadde fylt 85 på onsdag. Hun var mye mindre enn stemmen sin. Hun spurte ikke om Selam ville ha kaffe. Hun tok på seg støvler.

De gikk til skiltet. Av *Brødvika* var det ingenting å se, bare en hvit kant, og plata med *Leaibeluokta* måtte man bøye greinene til side for å se. Inger brøt av en kvist og ga den til Selam. Bladene var matte og sagtakkete i kanten. Blant dem hang det noe som lignet små, mørke kongler.

«Hva heter den?» sa Inger.

Selam kjente at hun ble varm. «En busk», sa hun.

«På norsk heter den *or*. Noen sier *older*.»

«Og på samisk?»

«*Leaibi*», sa Inger.

Det ble stille. En bil kjørte forbi og måtte snu ved enden av veien. Selam hadde fortsatt lappen fra mai i lomma. *Hvorfor e?*

«Med e», sa hun.

«Med e, ja. Brød har á og i. *Láibi*. Det er to forskjellige ord. Det hører alle som kan språket.»

«Hvorfor sa du det ikke?» sa Selam. «I februar, i telefonen?»

«Jeg sa det i august», sa Inger. «Jeg skrev det sju ganger.»

### Veien et navn kan gå

På bussen hjem skrev Selam det ned, og mandag morgen begynte hun å sjekke. Det var ikke fordi hun ikke trodde på Inger. Det var fordi hun hadde lært hva et brev i en skuff kan koste.

Først ringte hun Elle Marit Nilsen. Det ble stille i den andre enden. «Or», sa Elle Marit. «Det ordet har jeg ikke brukt på tjue år. Du spurte meg hva *brød* heter.» Det var sant. Selam hadde fått riktig svar på feil spørsmål.

Så ringte hun Henry Mikkola og spurte hva or heter på kvensk. «*Leppä*», sa han. «Hvordan det?» Og hva brød heter. «*Leipä*, det vet du.» Og hvilket av dem som ligner mest på *Leaibe-* når man sier det fort. Da svarte han ikke med en gang.

Til slutt ringte hun Jostein på arkivet. Han brukte to timer. I en kladd til matrikkelen fra 1886 hadde noen skrevet med liten skrift: *Leibelugt, qvænsk Leipälahti, d. e. Brødvik.*`,
      { f: navn11(), t: "Slik gikk det trolig til. Navnet ble forstått på nytt to ganger, av folk som gjorde så godt de kunne." },
      `Når folk forklarer eller former et ord de ikke kjenner, ved hjelp av et ord de kjenner, heter det **folkeetymologi**. De kvenske familiene som kom i 1866, spurte hva stedet het. De hørte et ord som lignet på *leipä*, og det var et godt ord for et nytt hjem. Tjue år senere spurte en embetsmann noen som kunne kvensk, og han fikk vite at navnet betydde brød. Han skrev det på norsk. Ingen løy. Ingen gjorde noe galt med vilje. Det var bare ingen som spurte dem som hadde gitt navnet.

Det finnes virkelige steder å sammenligne med. **Olderfjord** i Porsanger heter *Leaibevuotna* på nordsamisk og *Leipovuono* på kvensk. Der har det norske navnet beholdt treet. Leksikonet nevner til og med at gråora vokser helt opp dit.

### Hvor sikkert er det?

Selam laget den siste tabellen sin:`,
      { tab: [["Påstand", "Hva den bygger på", "Hvor sikkert?"], ["*Leaibi* betyr or, ikke brød.", "Inger, Elle Marit, ordboka", "sikkert"], ["Det samiske navnet er eldst.", "Folketellingen 1865: *Leibelugt*. Kvenene kom i 1866. *Luokta* (bukt) er blitt til *-lugt*.", "ganske sikkert"], ["Kvenene hørte *leipä*.", "Lydene passer, men ingen skrev det ned.", "trolig"], ["*Brødvik* er oversatt fra kvensk.", "Kladden til matrikkelen: *d. e.*, «det er»", "svært trolig"], ["Melskuta ga navn til bukta.", "Heftet fra 1974", "nei"]], t: "Fire påstander kan trykkes, hvis de to som ikke er sikre, får ordet *trolig* foran seg." },
      `Alt det hun hadde funnet ut om brød i mai, var riktig. *Leiv*, *leipä*, *láibi* og *chleb* er samme gamle ord. Det var bare ikke svar på det hun lurte på.

### Brevet

Inger hadde lest brevet høyt for henne ute ved skiltet, først på samisk, hele. Selam forsto ikke ordene, men hun hørte *leaibi* komme igjen, og nå så hun på busken hver gang. Etterpå satte Inger seg ved kjøkkenbordet med en blå penn og oversatte det selv.`,
      { f: brev11(BREVET, { topp: "Til Oterstraum Avis, august 2025", hils: "Inger Mikalsen", b: 520 }), t: "Oversatt fra nordsamisk av Inger Mikalsen. I avisa sto brevet på samisk øverst. Oterstraum er funnet på, men samisk er det ikke, og derfor gjengir denne boka bare oversettelsen." },
      `Tell ordet *or* i brevet. Det er der sju ganger på norsk også, for det passet hun på.`
    ], oppg: [
      { grad: 1, sp: "Hva betyr første del av hvert av de tre navnene?", svar: "*Leaibeluokta*: or (older). *Leipälahti*: brød. *Brødvika*: brød." },
      { grad: 2, sp: "Hva er en folkeetymologi? Forklar med eksempelet fra Brødvika.", svar: "Det er når folk forklarer eller former et ukjent ord ved hjelp av et ord de kjenner. De kvenske naboene hørte *Leaibe-* og knyttet det til *leipä*, som betyr brød." },
      { grad: 3, sp: "Selam hadde spurt Elle Marit om hva brød heter på nordsamisk. Hvorfor førte det riktige svaret henne på villspor? Hvilket spørsmål burde hun ha stilt?", svar: "Spørsmålet hadde en innebygd forutsetning: at navnet handler om brød. Svaret (*láibi*) så ut til å bekrefte det, og avviket i vokalen ble forklart med at gamle navn er «fulle av feil». Et åpent spørsmål ville vært: «Hva betyr *leaibi*?» eller «Hva tror du dette navnet betyr?» Du kjenner det igjen fra kapittel 1: Et spørsmål kan ta noe for gitt." },
      { grad: 4, sp: "Bla tilbake og finn minst fire spor i de tidligere kapitlene som pekte mot løsningen. Hvorfor ble de ikke forstått?", svar: "For eksempel: *leaibi* sju ganger i brevet (kapittel 1), at folketellingen fra 1865 har *Leibelugt* og ikke noe brød på norsk (kapittel 6), at brød heter *láibi* og ikke *leaibi* (kapittel 7), at Inger ville vente til løvet var sprunget (kapittel 7), at *Børselv* trolig kommer av et samisk ord (kapittel 10), lappen «Hvorfor e?» (kapittel 10), og busken på bildet foran hvert kapittel. De ble ikke forstått fordi alle allerede hadde en forklaring som virket rimelig, og da ble avvikene til skrivefeil. Det er en vanlig felle i kildearbeid." },
      { grad: 5, sp: "«Navnet Brødvika bygger på en misforståelse og bør derfor bort.» Drøft påstanden på 200–250 ord. Bruk skillet til Emre mellom det et sted blir *kalt*, og det det har *hett*.", svar: "For: Et navn som er kommet til ved en feil, og som fortrengte et eldre, forteller en gal historie, og det gjorde det lettere å tro at det norske var det opprinnelige. Mot: Folk har brukt det i 140 år. Det står på konvolutter, i gamle klassebøker og på gravsteiner. Et navn er ikke en påstand som må være sann, det er et ord som viser hvor. Fjerner vi det nå, gjør vi det samme som ble gjort før, bare motsatt vei. Nyansering: Rekkefølgen kan fortelle historien uten at noen mister noe. Med skillet til Emre: Stedet blir *kalt* Brødvika av mange og kan fortsette med det, men det har *hett* Leaibeluokta lengst. Andre konklusjoner er mulige." }
    ] },
    { navn: "Test deg selv: side 14", km: "KM14228 KM14234 KM14225", inn: [
      `Tirsdag 9. juni hadde redaksjonen en opplysning som angikk et vedtak kommunestyret skulle gjøre neste kveld. Avisa kom ikke før fredag. «Vi må legge det på nett i dag», sa Selam.

«Er vi sikre?» sa Nymo.

«På ora, ja. På resten er vi *trolig*.»

De la ut brevet på begge språk og tabellen over hvor sikre de var. Det sto ingenting om hva kommunestyret burde gjøre.

Onsdag kveld var det flere på tilhørerbenken enn ved bordet. Ordfører Siv Pettersen leste opp Ingers oversettelse før saken. Et av medlemmene spurte om det betydde at Brødvika var en skrivefeil. «Da er det en som er hundre og førti år gammel», sa ordføreren. «Da er det et navn.» Så stemte de. Det tok fire minutter. Rekkefølgen ble *Leaibeluokta – Leipälahti – Brødvika*, slik navnene kom.

### Ved skiltet

Torsdag 18. juni kom kommunen med lastebil, nytt skilt og motorsag.`,
      { f: nytt11(), t: "Det nye skiltet: tre navn med like store bokstaver." },
      `Mannen med motorsaga så på busken. «Den må bort», sa han. «Folk ser jo ikke skiltet.»

Inger Mikalsen satt på en kjøkkenstol som noen hadde båret ut til henne. «La den stå», sa hun. «Det er den det handler om.»

De flyttet skiltet to meter.

De to treplatene lå igjen i gresset. Henry Mikkola snudde på den ene. «Her har noen streket opp med linjal», sa han. «Og glemt å viske ut.» Odd Brødvik bøyde seg over den andre, der bokstavene var svidd inn i treet, jevne og pene. «Loddebolt», sa han. «En som har hatt mye med loddebolt å gjøre.»

De to mennene så på hverandre ganske lenge.

«Fjorten kuldegrader», sa Henry.

«Elleve», sa Odd.

Nymo hadde løftet kameraet. Selam ristet på hodet, og han tok det ned igjen.

### Slik kan du tenke

Dette er de siste oppgavene i boka, og de blander alt. Den viktigste er din egen: teksten fra mappa. Før du leverer den, kan du gå gjennom de samme spørsmålene som Selam brukte på sin:

1. **Hva vil jeg med teksten, og hvem leser den?** (Kapittel 1 og 2)
2. **Har jeg gitt motstanderen det beste argumentet?** (Kapittel 3)
3. **Hvordan er setningene bygd?** Er rytmen min egen? (Kapittel 4 og 5)
4. **Hvor har jeg det fra, og hvor sikkert er det?** (Kapittel 6 og 7)
5. **Trenger hvert avsnitt det forrige, og svarer slutten på begynnelsen?** (Kapittel 8)
6. **Hva lar jeg være å si?** (Kapittel 9)
7. **Hvem er ikke med?** (Kapittel 10)

Du trenger ikke svare *ja* på alt. Et dikt har ingen kildeliste. Men hvert *nei* bør være et valg.

### Den ferdige teksten

Slik sto teksten på side 14 fredag 19. juni. Bla tilbake og se hva som er igjen av utkastet:`,
      { f: merk11(SISTE, ["**Én hendelse** i stedet for «veldig lærerikt». Den siste setningen sier det ikke rett ut, men *viser* det.", "**Tall og oppramsing**, men nå har oppramsingen en retning. Se på gjentakelsen av *vi spurte*.", "**Vendepunktet**, på én linje. Årsaken til alt står til slutt.", "**Innvendingen** i sin beste form, og et svar. Hun tar med sin egen del.", "**Sirkelkomposisjon og undertekst:** Hun er tilbake ved skuffene. Hva som mangler, må leseren finne ut."], { tittel: "En skuff til" }), t: "Fra 107 ord om *man* til 166 ord om ett brev. Magnhild hadde bedt om tre hundre." },
      `### Avgjørelsen

Det siste redaksjonen måtte bestemme, var hva som skulle stå øverst på siden. Der sto brevet til Inger Mikalsen, på nordsamisk, med hennes egen oversettelse. Under sto dette:`,
      { les: "Retting", av: "Oterstraum Avis, 19. juni 2026", tekst: nn(`I ti månader har vi skrive at dei tre namna på skiltet betyr det same. Det gjer dei ikkje.

*Leaibeluokta* betyr bukta med or. *Leipälahti* kjem truleg av at kvenske naboar høyrde ordet for brød, og *Brødvika* er truleg omsett frå kvensk. Namna fortel éi historie, ikkje tre.

Inger Mikalsen skreiv dette til oss i august. Vi svara at vi ikkje kunne trykkje det. Vi bed henne og lesarane om orsaking.`) },
      `Om platene sto det ingenting. Nymo hadde tatt ett bilde likevel, det skal sies. Det henger på kontoret, og hvis noen spør, sier han at det forestiller en busk.

Da Selam kom for å rydde pulten sin, sto det fire skuffer der. *Trykkast. Rettast. Svarast.* Den fjerde var ny, litt for blank, og lappen var skrevet for hånd: ***Spørjast.***

«Der legg vi det vi ikkje forstår», sa Magnhild. «Og så spør vi nokon.»

Det lå alt noe i den. Det var et ark på et språk ingen andre på kontoret kunne lese, med en skrift som ikke lignet på noen av de andre. «Det kom i går», sa Magnhild. «Veit du om nokon vi kan spørje?»

Selam så på håndskriften.

«Ja», sa hun. «Det er fra moren min.»

### Hva tar du med til VG2?

Du går videre med alt dette, men tekstene blir eldre. På VG2 møter du norrøne sagaer og dikt, litteratur fra 1500 til 1850, og historien om hvordan norsk ble til to skriftspråk. Du skal skrive om tekster fra andre tider og finne ut hvilken situasjon de ble til i. Da får du bruk for det du kan om retorikk, kilder og tolkning.

Ta vare på mappa. Teksten du skrev i august, er den beste målestokken du har. Les den én gang til før du legger den bort. Hvis du blir litt flau, er det et godt tegn.`
    ], oppg: [
      { grad: 1, sp: "Sammenlign utkastet og den ferdige teksten til Selam. Skriv opp to ting som er strøket, og to som er kommet til.", svar: "Strøket: for eksempel «veldig lærerikt år», oppramsingen av temaer slik den sto, og rådet om at alle bør lytte. Kommet til: brevet på samisk, tallet 231, skuffen med julehilsener, spørsmålstegnet i margen." },
      { grad: 2, sp: "Rettelsen på nynorsk bruker ordet *truleg* to ganger. Hvorfor står det ikke foran «bukta med or»?", svar: "Fordi det er sikkert. *Leaibi* betyr or, og det kan slås opp og bekreftes. De to andre påstandene bygger på spor som passer sammen, men ingen skrev ned hva kvenene tenkte, eller hvem som oversatte." },
      { grad: 3, sp: "Redaksjonen trykte ikke hvem som hadde laget platene. Var det riktig? Svar med to argumenter og en konklusjon (80–120 ord). Bruk gjerne det du vet om novellen til Vilja.", svar: "For å la være: Å henge opp platene var kanskje ikke lov, men det skadet ingen, og de to hadde ikke fortalt det til avisa. Saken ville blitt til en historie om to menn i stedet for om navnene. For å trykke: Mange lurte, og en avis bør ikke holde tilbake noe fordi den liker folk. Hadde en av dem vært ordfører, ville det vært annerledes. En mulig konklusjon er at det ikke var viktig nok for andre til å veie opp for det det kunne kostet dem. Selam gjør det samme som jenta på bussen, men hun er journalist, og derfor må hun kunne begrunne det." },
      { grad: 4, sp: "Hvorfor heter teksten til Selam «En skuff til»? Tolk den siste setningen, og forklar hvordan den henger sammen med spørsmålstegnet i margen.", svar: "I den siste setningen sier hun at de trengte en skuff ved siden av *Svarast*, uten å si hva det skulle stå på den. Spørsmålstegnet i margen viser at hun visste at hun ikke forsto, men hun gjorde det ikke til et spørsmål til noen. Skuffen som manglet, er altså en for det man ikke forstår. Det blir bekreftet når Magnhild setter fram den fjerde. At teksten ikke sier det selv, gir leseren den siste biten av arbeidet." },
      { grad: 5, sp: "Lever teksten du har valgt fra mappa, sammen med en egenvurdering på 200–250 ord. Den skal si hva du ville med teksten, hvilke to endringer som betydde mest, hvilket kriterium den oppfyller best, og hva du vil bli bedre til på VG2.", svar: "En god egenvurdering viser til steder i teksten og ikke til hvor mye du har arbeidet. For eksempel: «Jeg ville få kommunen til å flytte busstoppet. Den viktigste endringen var å stryke det første avsnittet og begynne med dama som falt på isen. Den andre var å ta med argumentet til trafikksjefen i beste form. Teksten er best på oppbygning, for hvert avsnitt svarer på det forrige. Kildene er svakest: Jeg har bare én, og den er min egen telling. På VG2 vil jeg bli bedre til å bruke andres tekster uten å gjemme meg bak dem.» En slik vurdering er i seg selv en fagtekst." }
    ] }
  ],
  sam: ["Gjør hver kommentar om til et verb: legg til, stryk, flytt, bytt, undersøk.", "Skriv på nytt, ikke oppå. Rett det største først.", "Les oppgaveordet, og svar på begge delene.", "Muntlig: Si hvor du er, og bruk stikkord. «Det vet jeg ikke, men …» er et godt svar.", "Et spørsmål kan ta noe for gitt. Spør dem det gjelder.", "Skriv så sikkert som du er, og ikke sikrere."],
  samf: under11(logg11(11), kjede11("Veien til en ferdig tekst", [["Utkast", "for deg selv", GRA11], ["Leser", "tre|kommentarer", OKER11], ["Verb", "stryk, flytt,|legg til", ROD11], ["Ny utgave", "skriv på nytt,|les høyt", BLA11], ["Ferdig", "hvert «nei»|er et valg", GRO11]])) }]];
}
