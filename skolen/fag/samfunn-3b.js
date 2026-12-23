/* Stjernereisen: samfunnsfag, 3. trinn, del 2: kilder, passord, fellesskap, konflikter, kropp, rettigheter, kommunen og penger. Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-3.js. */
{
/* ---------- Hjelpere (de samme står i samfunn-3.js) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Spørsmål:  nivå # spørsmål # svar # feil|feil|feil # forklaring # hint # figur (navn i FIG eller et bilde)
   Påstander: nivå # sann # usann (den usanne brukes som feil svar, og den sanne retter den) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const tegnene = e => [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length;
const em = (e, s = 62) => { const k = tegnene(e); return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
// Kort med bilde og ord på rad: [["🏠", "hus"], "→", …]
const kort = (l, { d = .1, p = .55 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => { if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 62, k, { s: 32, f: "graa" }), d + i * p); x += 36; return; } const [e, o] = k, w = Math.max(88, tegnene(e) * 50 + 24, o.length * 12.4 + 18); ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="112" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><text x="${rd(x + w / 2)}" y="62" font-size="44" text-anchor="middle">${e}</text>` + F.tx(x + w / 2, 103, o, { s: 20 }), d + i * p); x += w + 10; });
  return F.svg(x, 122, ut, { maks: Math.min(560, x * 1.15) });
};
const FIG = {};
const figur = f => !f ? undefined : FIG[f] ? FIG[f]() : em(f);
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => ({ n: +n, sp, svar, feil: D(feil), los, hint, fig }));
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const spm = (Q, n, r, hint) => { const q = r.av(Q.filter(x => x.n === n)); return { type: "valg", sp: q.sp, svar: q.svar, feil: r.trekk(q.feil, 3), fig: figur(q.fig), losning: q.los, hint: q.hint || hint }; };
const sant = (S, n, r, hint, sp = "Hvilke setninger er sanne?") => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
// Ting som skal i kurver: linjer med «kurvnummer # ting # hvorfor»
const lesT = s => R(s).map(([k, t, h]) => [t, +k, h]);
const ogS = l => l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l) + ".";
const sort = (sp, kurver, T0, r, antall, hint) => { const br = r.bland(kurver.map((_, i) => i)), l = r.bland([...kurver.flatMap((_, i) => r.trekk(T0.filter(t => t[1] === i), 1))]), ut = [...l]; for (const t of r.bland(T0)) if (ut.length < antall && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [t[0], br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => `**${k}:** ${ogS(ut.filter(t => t[1] === i).map(t => t[0]))}`).join("\n") + (ut.some(t => t[2]) ? "\n" + ut.filter(t => t[2]).slice(0, 2).map(t => t[2]).join(" ") : "") }; };
const parO = (sp, L0, r, antall, hint) => { const l = []; for (const x of r.bland(L0)) if (l.length < antall && !l.some(y => y[0] === x[0] || y[1] === x[1])) l.push(x); return { type: "par", sp, par: l.map(x => [x[0], x[1]]), hint, losning: l.map(x => `${stor1(x[0])}: ${x[1]}.`).join("\n") }; };
const rekkeO = (sp, L0, r, hint) => { const x = r.av(L0), l = x[1]; return { type: "rekke", sp: x[0] || sp, svar: l, hint: x[2] || hint, losning: "Slik blir det: " + l.map((t, i) => `${i + 1}. ${pkt(t)}`).join(" ") }; };
const fyllO = (L0, n, r, hint) => { const x = r.av(L0.filter(q => +q[0] === n)); return { type: "fyll", sp: "Velg ordet som passer.", tekst: x[1], hint: x[3] || hint, losning: `${x[1].replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${x[2] ? " " + x[2] : ""}` }; };

/* ============================== 9. KILDER ============================== */
const FOLK = "Nora Amir Elias Sofie Leila Jonas Aisha Emil Maja Yusuf Tiril Noah Ella Omar Ingrid Lukas Mina Birk".split(" ");
const KIL = R(`Hvordan var skolen da farmor var liten? # Et intervju med farmor
Hva betyr ordet «kongedømme»? # En ordbok
Hvor ligger Hammerfest? # Et kart
Når går bussen til byen i dag? # Rutetabellen til bussen
Hvordan ser helleristningene i Alta ut? # Bilder av helleristningene
Hvor mange i klassen har husdyr? # En spørreundersøkelse i klassen
Når åpner biblioteket? # Nettsiden til biblioteket
Hvordan lager jeg vafler? # En kokebok
Hvor mye regnet det i går hos oss? # En regnmåler i hagen
Hvordan så gata vår ut for hundre år siden? # Et gammelt foto av gata
Hva skjedde i Norge i går? # Nyhetene i dag
Hva spiser et ekorn? # Et leksikon om dyr
Hvordan har de det på jobb i brannvesenet? # En brannkonstabel som svarer på spørsmål
Hvilke regler gjelder på skolen vår? # Skolens regler`);
const SOK = R(`hvor høy en giraff kan bli # høyde giraff # dyr|jeg lurer på noe|giraff tegning
hva folk spiste i steinalderen # mat steinalderen # mat|gamle dager|hva skal jeg spise
når biblioteket åpner # bibliotek åpningstider # bok|når er det åpent|bibliotek bilder
hvordan bier lager honning # bier lage honning # insekter|gule dyr|honning pris
hvem som fant opp sykkelen # sykkel oppfinner # sykkel|kjøpe sykkel|fine ting med hjul
hvorfor det blir natt # natt og dag forklaring # mørkt|god natt|natt bilder
hva hovedstaden i Finland heter # hovedstad Finland # Finland|land|by langt borte
hvor lang Glomma er # lengde Glomma # elv|fiske i Glomma|lange ting
hvilke dyr som bor i fjæra # dyr i fjæra # dyr|strand|ferie ved sjøen
hvordan folk bodde i vikingtida # hus vikingtida # hus|viking kostyme|bo
hvor gammel en skilpadde kan bli # skilpadde levealder # skilpadde|gamle dyr|kjøpe skilpadde
hvor det er flest isbreer i Norge # isbreer i Norge kart # is|kaldt|iskrem Norge`);
const NYTTE = R(`Hvor tung er en blåhval? # Leksikon for barn: Blåhvalen kan veie over 100 tonn. # Spill: Hjelp hvalen å hoppe! # Butikk: Kjøp kosehval i dag. # Dikt: Den store, blå vennen min.
Hvor bodde folk i steinalderen? # Museet: Folk bodde i telt og små hytter av skinn og tre. # Film: Steinaldermannen Bob rir på dinosaur. # Butikk: Hus til salgs. # Blogg: Min favorittstein.
Når er skolens sommerfest? # Skolens nettside: Festen er 12. juni klokka 17. # Tips til godt sommervær. # Butikk: Alt til festen! # Et bilde fra festen for fem år siden.
Hvorfor må vi pusse tenner? # Tannhelsetjenesten: Bakterier lager syre som gir hull. # Reklame: Vår tannkrem er best i verden! # Vits om en tannlege. # Tegning av en tann med krone.
Hva spiser reinen om vinteren? # Leksikon: Reinen graver fram lav under snøen. # Julefilm: Reinen som ville ha pepperkaker. # Butikk: Bukser i reinskinn. # Spill: Kjør reinslede!
Hvordan blir det vær i morgen? # Værmelding, oppdatert i dag. # Værmelding fra i fjor. # Sang om sol og regn. # Butikk: Støvler på tilbud.
Hvor gammelt er Nidarosdomen? # Kirkens nettside: Byggingen startet omtrent i 1070. # Reisebrev: Vi spiste is ved kirken. # Butikk: Kjøp postkort. # Spill: Bygg din egen kirke.
Hvor mange bein har en edderkopp? # Leksikon om dyr: Edderkopper har åtte bein. # Fortelling: Edderkoppen med hundre sko. # Butikk: Skumle kostymer. # Innlegg: Jeg liker ikke edderkopper.`);
const HVEM = R(`Et leksikon # Fagfolk # skrive om det de kan
En reklame # Et firma # selge noe
Et eventyr # En forteller # underholde
En værmelding # Folk som måler været # fortelle hva som ventes
Et kart # Kartmakere # vise hvor ting ligger
En dagbok # En som opplevde det # huske dagen sin`);
const KIQ = lesQ(`1 # Hva er en kilde? # Noe du kan få vite noe av # Noe du kan spise|Et spill på mobilen|En lekse # Bøker, bilder, kart, nettsider og mennesker kan alle være kilder. # Tenk på bøker, bilder og folk du kan spørre.
1 # Hvem kan hjelpe deg å finne en god bok om romfart? # Bibliotekaren # Bussjåføren|Tannlegen|Naboens hund # Bibliotekaren kjenner bøkene og er flink til å finne fram. # Hvem arbeider blant bøker hver dag?
1 # Hvor finner du svar på hva et vanskelig ord betyr? # I ei ordbok # I en kalender|På et frimerke|I ei kokebok # En ordbok forklarer hva ord betyr. # Let etter boka som er full av ord.
1 # Hva ser du etter i ei fagbok for å finne riktig side? # Innholdslista # Fargen på permen|Tykkelsen på boka|Navnet på butikken # Innholdslista viser hva som står på hver side. Bakerst er det ofte et register også. # Den står foran i boka og har sidetall.
2 # Hva bør du skrive når du søker på nettet? # Noen få viktige ord # Navnet ditt og adressen|En lang fortelling|Bare ett hei # Velg ordene som sier mest om det du lurer på. Småord hjelper lite. # Må maskinen ha hele fortellingen din, eller holder det med det viktigste?
2 # Du søker, og får tusenvis av treff. Hva er lurt å gjøre? # Legge til ett ord til # Gi opp med en gang|Lese alle treffene|Slå av maskinen # Flere viktige ord gir færre og bedre treff. # Treffene passer med det du skrev. Kan du skrive noe mer nøyaktig?
2 # Hvor finner du det sikreste svaret på når svømmehallen åpner? # På svømmehallens nettside # I et eventyr|Hos en fremmed|På et gammelt foto # Den som driver svømmehallen, vet når den åpner. # Hvem vet mest om når de selv åpner?
2 # Hva skal du gjøre når du bruker noe fra en bok i en presentasjon? # Fortelle hvilken bok det var # Si at du fant på det selv|Rive ut siden|Holde det hemmelig # Når vi sier hvor vi har det fra, kan andre sjekke det. Det er også rettferdig mot den som skrev boka. # Hva vil klassen vite hvis de vil lese mer?
3 # Hvorfor er det lurt å se på to kilder? # Da kan du se om de er enige # Da blir leksa dobbelt så lang|To er finere enn én|For at boka ikke skal bli lei seg # Sier to gode kilder det samme, kan du stole mer på svaret. # Hva merker du hvis den ene kilden tar feil?
3 # Hvem har laget nettsiden? Hvorfor er det lurt å sjekke? # Noen vil lære bort, andre vil selge # Alle nettsider er like|Det er bare kjekt å vite|For å gi dem karakter # En butikk vil selge. Et leksikon vil forklare. Det gjør at de skriver ulikt. # Folk lager nettsider av ulike grunner. Hvilke kan det være?
3 # Hvorfor er det viktig å se når noe er skrevet? # Det kan ha forandret seg # Gamle tekster er alltid feil|Nye tekster er alltid riktige|Datoen sier hvem som skrev det # En gammel rutetabell hjelper deg ikke i dag. Men en gammel dagbok er fin hvis du vil vite om gamle dager. # Tenk på en rutetabell fra i fjor.
3 # En reklame sier: «Verdens beste sjokolade!» Er det fakta? # Nei, det er en mening # Ja, for det står skrevet|Ja, for det er utropstegn|Ja, alle er enige # «Best» er noe folk er uenige om. Reklamen vil at du skal kjøpe. # Kan du måle hva som er best?
4 # Farmor sier at skolen begynte klokka ni da hun var liten. Farfar sier halv ni. Hvordan kan begge ha rett? # De gikk på ulike skoler # En av dem lyver|Klokka var feil før|Ingen husker noe # To mennesker kan ha opplevd ulike ting. Spør gjerne om mer: Hvor og når var det? # Må det være slik at én av dem husker feil?
4 # Hva er bra med å intervjue en som var der? # Hun kan fortelle hvordan det føltes # Hun husker alltid alle tall riktig|Da slipper du å tenke|Hun kan ikke ta feil # Den som var der, vet mye som ikke står i bøkene. Men folk kan huske feil også. # Hva vet den som var der, som ei bok kanskje ikke vet?
4 # Du ser et utrolig bilde på nettet av en katt som er stor som en buss. Hva er lurest å tenke? # Bildet kan være laget på data # Katter er store i utlandet|Bilder lyver aldri|Noen må ha matet den mye # Bilder kan endres eller lages av datamaskiner. Spør en voksen, og sjekk om andre skriver om det. # Kan alt på et bilde være ekte bare fordi det ser ekte ut?
4 # En datamaskin som svarer på spørsmål, gir deg et svar. Hva bør du gjøre? # Sjekke det i en kilde til # Stole på alt den sier|Skrive av uten å lese|Spørre den om hemmeligheter # Slike maskiner kan ta feil, selv om de høres sikre ut. Sjekk svaret et annet sted. # Kan en datamaskin ta feil?
5 # Klassen vil vite om barn leser mindre nå enn før. Hva må de sammenligne? # Tall fra nå og fra før # To bøker fra i dag|Hva læreren leser|Bilder av to bokhyller # For å se om noe har forandret seg, trenger vi opplysninger fra begge tidene. # Ordet «enn før» er viktig i spørsmålet.
5 # Aisha har spurt tre venner om de liker fisk. Alle sa ja. Kan hun si at alle barn i Norge liker fisk? # Nei, hun har spurt for få # Ja, tre er mange|Ja, for vennene er snille|Nei, for fisk er ikke mat # Tre barn kan ikke svare for alle. Hun må spørre mange flere, og ikke bare venner. # Hvor mange barn er tre av alle i Norge?
5 # Et fotballag skriver: «Vi er det snilleste laget.» Hvorfor bør du ikke bare stole på det? # De skriver om seg selv # Fotballag kan ikke skrive|Snill er et vanskelig ord|Alt på nettet er løgn # Folk skriver gjerne pent om seg selv. Spør gjerne noen som har møtt laget. # Hvem har skrevet setningen?
5 # To nettsider sier ulike ting om hvor høyt et tre er. Hva er en god plan? # Finne en tredje kilde # Velge det tallet du liker|Slå de to tallene sammen|Ta den med finest bilder # En kilde til kan vise hvem som har rett. Se også etter hvem som har målt, og når. # Hva gjorde du sist to venner sa ulike ting?`);
const KIS = lesS(`1 # Et kart kan være en kilde. # Bare bøker kan være kilder.
1 # Du kan spørre en person og bruke svaret som kilde. # Mennesker kan ikke være kilder.
1 # På biblioteket kan du få hjelp til å finne bøker. # På biblioteket må du alltid finne alt helt alene.
2 # Noen få viktige ord gir gode treff når du søker. # Du må skrive en hel fortelling når du søker.
2 # Du bør si hvor du har fått opplysningene fra. # Du bør holde hemmelig hvor du fant svaret.
3 # To kilder er tryggere enn én. # Det første du finner, er alltid riktig.
3 # Reklame er laget for å selge noe. # Reklame er laget for å gi deg karakterer.
3 # Noe kan ha vært riktig før, men være feil nå. # Det som er skrevet, blir aldri gammelt.
4 # Bilder på nettet kan være endret. # Bilder på nettet viser alltid sannheten.
4 # To som var på samme sted, kan huske ulikt. # Alle som var på samme sted, husker nøyaktig likt.
4 # Et svar fra en datamaskin kan være feil. # En datamaskin kan aldri svare feil.
5 # Spør du veldig få, vet du ikke hva alle mener. # Spør du to venner, vet du hva alle i Norge mener.
5 # Det er lurt å sjekke hvem som har skrevet noe. # Det er ikke viktig hvem som har skrevet noe.
5 # En gammel dagbok er en god kilde om gamle dager. # En gammel dagbok kan vi ikke lære noe av.`);
const FMEN = lesT(`0 # Oslo er hovedstaden i Norge.
0 # Edderkopper har åtte bein.
0 # Et år har tolv måneder.
0 # Steinalderen kom før bronsealderen.
0 # Island er ei øy.
0 # Isbreer er laget av snø som er blitt til is.
0 # En fotballkamp har to omganger.
0 # Skolen vår har bibliotek.
1 # Vinter er den beste årstida.
1 # Fisk smaker bedre enn pølse.
1 # Matte er det morsomste faget.
1 # Hunder er søtere enn katter.
1 # Blå er den fineste fargen.
1 # Alle burde lese mer.
1 # Det er for lite snø i år.
1 # Fotball er kjedelig å se på.`);
const KTX = [
  { slag: "dagbok", naar: "12. februar 1932", hvem: "Jente, 9 år", t: "I dag gikk jeg på ski til skolen. Det tok en time. Mor hadde lagt brød og sild i matskrinet. Vi fyrte i ovnen i klasserommet.", ja: ["Hun gikk på ski til skolen", "Skolen hadde en ovn", "Hun hadde med mat hjemmefra"], nei: ["Hva læreren het", "Hvor mange søsken hun hadde", "Hvor langt det var i kilometer"], feil: ["Hun tok bussen til skolen", "De spiste pizza på skolen", "Skoleveien tok fem minutter"], sporsmal: "hvordan barn kom seg til skolen for nesten hundre år siden" },
  { slag: "avis", naar: "3. mai 1968", hvem: "Lokalavisa", t: "Nå er den nye brua ferdig! Før måtte folk ro eller ta ferge over fjorden. I går kjørte de første bilene over. Mange hadde møtt fram med flagg.", ja: ["Folk brukte ferge før brua kom", "Brua ble åpnet i mai 1968", "Mange kom for å se på"], nei: ["Hvor mye brua kostet", "Hvor lang brua er", "Hvem som tegnet brua"], feil: ["Brua ble revet", "Ingen brydde seg om brua", "Det har alltid vært bru der"], sporsmal: "hvordan folk kom seg over fjorden før" },
  { slag: "intervju", naar: "2025", hvem: "Bestefar, 74 år", t: "Vi hadde én telefon, og den hang på veggen i gangen. Alle kunne høre hva jeg sa! På fredager så hele familien på det samme programmet på TV.", ja: ["Telefonen hang på veggen", "Familien så på TV sammen", "Andre kunne høre på samtalen"], nei: ["Hva TV-programmet het", "Hvor mange søsken han hadde", "Hvilken farge telefonen hadde"], feil: ["Alle hadde hver sin mobil", "De hadde ikke TV", "Telefonen lå i lomma"], sporsmal: "hvordan familier brukte telefon før" },
  { slag: "brev", naar: "1911", hvem: "Fra en bror i Amerika", t: "Kjære søster! Reisen med båt tok tolv dager. Her er det flatt så langt jeg kan se. Jeg har fått arbeid på en gård. Jeg savner fjellene hjemme.", ja: ["Han reiste med båt", "Han arbeider på en gård", "Han savner fjellene"], nei: ["Hvor gammel søsteren er", "Hvor mye han tjener", "Hva båten het"], feil: ["Han reiste med fly", "Han bor mellom høye fjell", "Han er på ferie"], sporsmal: "hvordan det var å flytte til Amerika" },
  { slag: "plakat", naar: "i år", hvem: "Idrettslaget", t: "Skidag på lørdag klokka 11! Alle barn kan være med. Vi har noen ski til utlån. Gratis kakao. Møt opp ved klubbhuset.", ja: ["Skidagen er på lørdag", "Du kan låne ski", "Kakaoen er gratis"], nei: ["Hvordan været blir", "Hvor mange som kommer", "Hvor lang løypa er"], feil: ["Bare voksne kan være med", "Du må betale for kakaoen", "Skidagen er på søndag"], sporsmal: "når skidagen er" },
  { slag: "nett", naar: "oppdatert i år", hvem: "Museet", t: "På museet kan du se et langhus fra jernalderen, bygd på nytt. Barn kan prøve å male korn på en stein. Søndager viser vi hvordan de smidde jern.", ja: ["De har bygd et langhus på nytt", "Barn kan male korn", "Du kan se smiing på søndager"], nei: ["Hva billetten koster", "Hvor mange som jobber der", "Når museet ble bygd"], feil: ["Museet viser bare biler", "Barn får ikke komme inn", "Langhuset er fra steinalderen"], sporsmal: "hva du kan gjøre på museet" }
];
const kvis = k => F.kilde(k.t, { slag: k.slag, hvem: k.hvem, naar: k.naar });
const KIH = "Tenk på hvem som vet mest om akkurat dette.";
const KIO = {
  spm: (n, r) => spm(KIQ, n, r, KIH), sant: (n, r) => sant(KIS, n, r, "Les én setning om gangen, og tenk på et eksempel."),
  passer: (n, r) => { const k = r.av(KIL), l = r.trekk(KIL.filter(x => x !== k), 3); return { type: "valg", sp: `Du lurer på dette: **${k[0]}** Hvilken kilde passer best?`, svar: k[1], feil: l.map(x => x[1]), hint: KIH, losning: `**${k[1]}** passer best når du lurer på: «${k[0]}»` }; },
  par: (n, r) => { const o = parO("Hvilken kilde passer til hvert spørsmål?", KIL.filter(x => x[0].length < 48), r, n > 2 ? 4 : 3, "Ta det spørsmålet du er sikrest på først."); o.losning = o.par.map(([a, b]) => `«${a}» ${b}.`).join("\n"); return o; },
  sok: (n, r) => { const k = r.av(SOK); return { type: "valg", sp: `Du vil finne ut **${k[0]}**. Hvilke søkeord er best?`, svar: k[1], feil: D(k[2]), hint: "Velg de ordene som sier nøyaktig hva du lurer på.", losning: `**${k[1]}** er best. Ordene sier hva du vil vite, uten småord og uten noe som ikke hører til.` }; },
  treff: (n, r) => { const k = r.av(NYTTE), l = r.bland(k.slice(1)), i = l.indexOf(k[1]); return { type: "valg", sp: `Du søker etter svar på dette: **${k[0]}** Hvilket treff åpner du?`, fig: F.tabell([["Nr.", "Treff"], ...l.map((t, j) => [String(j + 1), t])]), valg: ["1", "2", "3", "4"], svar: String(i + 1), hint: "Hvem har laget siden? Vil de lære deg noe, selge noe eller underholde deg?", losning: `**Treff ${i + 1}** er best: ${pkt(l[i])} De andre handler om noe annet, eller vil selge eller underholde.` }; },
  fakta: (n, r) => sort("Er det fakta eller en mening?", ["Fakta", "Mening"], FMEN, r, n > 3 ? 7 : 5, "Fakta kan sjekkes. En mening er det folk synes."),
  les: (n, r) => { const k = r.av(KTX); return { type: "flervalg", sp: "Hva får du vite av kilden?", fig: kvis(k), riktige: r.trekk(k.ja, n > 3 ? 3 : 2), feil: [...r.trekk(k.feil, 1), ...r.trekk(k.nei.map(x => x), 1)].map(x => x), hint: "Finn hvert svar i teksten. Står det ikke der, skal du ikke velge det.", losning: `Dette står i kilden: ${k.ja.map(x => x[0].toLowerCase() + x.slice(1)).join(", ")}. Det andre står det ikke noe om, eller det er feil.` }; },
  mangler: (n, r) => { const k = r.av(KTX), s = r.av(k.nei); return { type: "valg", sp: "Hva sier kilden **ikke** noe om?", fig: kvis(k), svar: s, feil: r.trekk(k.ja, 3).map(x => ({ "Hun gikk på ski til skolen": "Hvordan hun kom seg til skolen", "Skolen hadde en ovn": "Hvordan de varmet skolen", "Hun hadde med mat hjemmefra": "Hva hun hadde med å spise", "Folk brukte ferge før brua kom": "Hvordan folk kom over før", "Brua ble åpnet i mai 1968": "Når brua ble åpnet", "Mange kom for å se på": "Om noen møtte opp", "Telefonen hang på veggen": "Hvor telefonen hang", "Familien så på TV sammen": "Hva familien gjorde på fredager", "Andre kunne høre på samtalen": "Hvem som kunne høre samtalen", "Han reiste med båt": "Hvordan han reiste", "Han arbeider på en gård": "Hva han arbeider med", "Han savner fjellene": "Hva han savner", "Skidagen er på lørdag": "Hvilken dag det er skidag", "Du kan låne ski": "Om du kan låne ski", "Kakaoen er gratis": "Hva kakaoen koster", "De har bygd et langhus på nytt": "Hva slags hus de har bygd", "Barn kan male korn": "Hva barn kan prøve", "Du kan se smiing på søndager": "Når de viser smiing" }[x])), hint: "Let etter svarene i teksten. Tre av dem finner du.", losning: `Kilden sier ingenting om dette: **${s[0].toLowerCase() + s.slice(1)}**. Da må du finne en kilde til.` }; },
  rekke: (n, r) => rekkeO("", [["Du skal lage en presentasjon om vulkaner. Sett arbeidet i riktig rekkefølge.", ["Lage et godt spørsmål", "Finne kilder", "Skrive stikkord", "Lage plakaten", "Fortelle klassen om det"], "Du må vite hva du lurer på før du kan lete."], ["Du søker på nettet. Sett det i riktig rekkefølge.", ["Tenke ut hva du lurer på", "Skrive noen gode søkeord", "Velge et treff som passer", "Lese og finne svaret", "Sjekke svaret i en kilde til"], "Sjekken kommer til slutt."], ["Du skal intervjue bestefar. Sett det i riktig rekkefølge.", ["Skrive ned spørsmål", "Avtale tid med bestefar", "Stille spørsmålene og lytte", "Skrive rent svarene", "Takke for hjelpen"].slice(0, 4), "Du må ha spørsmålene klare først."]], r),
  bestdato: (n, r) => { const k = r.av([["Du vil vite når bussen går i dag.", "Rutetabell fra i år", ["Rutetabell fra 2009", "Dikt om en buss", "Foto av en gammel buss"], "Rutetider forandrer seg. Da trenger du den nyeste."], ["Du vil vite hvordan barn lekte i 1930.", "Dagbok fra et barn i 1930", ["Reklame for nye leker", "Et eventyr om troll", "Klasselista fra i år"], "Da er en gammel kilde best, for den er skrevet av en som var der."], ["Du vil vite hvor mange elever skolen din har nå.", "Skolens tall fra i år", ["Et skolebilde fra 1950", "Ei bok om skolens historie", "Et spill om en skole"], "Tallet forandrer seg hvert år. Da trenger du det nyeste."], ["Du vil vite hvordan byen så ut for hundre år siden.", "Kart og foto fra 1920", ["Kart fra i år", "Filmen fra klasseturen", "Reklame for nye hus"], "Gamle kart og foto viser hvordan det var da."], ["Du vil vite hvem som vant kampen i går.", "Sportsnyhetene i dag", ["Avisa fra forrige uke", "Ei bok om fotballregler", "Et leksikon fra 1990"], "Kampen var i går, så kilden må være helt ny."]]); return { type: "valg", sp: `${k[0]} Hvilken kilde er best?`, svar: k[1], feil: k[2], hint: "Trenger du en ny kilde eller en gammel kilde her?", losning: `**${k[1]}** er best. ${k[3]}` }; }
};
ferdighet({
  id: "sf3-kilder", fag: "samfunn", trinn: 3, kap: "Finne ut og være på nett", navn: "Finne gode kilder", ikon: "📚", om: "Søk, velg og sjekk det du finner.",
  forklar: () => [
    { t: "En **kilde** er noe du får vite noe av. Det kan være en bok, et kart, et bilde, en nettside eller et menneske.", f: kort([["📖", "bok"], ["🗺️", "kart"], ["👵", "farmor"]]) },
    { t: "Velg en kilde som passer til spørsmålet. Farmor vet hvordan skolen var før. Rutetabellen vet når bussen går.", f: F.tabell([["Spørsmål", "God kilde"], ["Hva betyr ordet?", "ordbok"], ["Hvor ligger byen?", "kart"], ["Hvordan var skolen før?", "farmor"]]) },
    { t: "Når du søker på nettet, skriver du bare de **viktigste ordene**. «Høyde giraff» gir bedre treff enn «jeg lurer på noe om et dyr».", f: F.flyt(["Hva lurer jeg på?", "Velg to eller tre viktige ord", "Se hvem som har laget siden", "Les og finn svaret"]) },
    { t: "Spør alltid: **Hvem** har laget dette, og **hvorfor**? Et leksikon vil forklare. En reklame vil selge.", f: F.kilde("Verdens beste joggesko! Kjøp i dag!", { slag: "reklame", hvem: "Skobutikken" }) },
    { t: "**Fakta** kan sjekkes: «Island er ei øy.» En **mening** er det noen synes: «Island er finest.»", f: kort([["🔍", "fakta"], ["💭", "mening"]]) },
    { t: "Sjekk gjerne i **to kilder**. Er de enige, kan du stole mer på svaret. Og husk å si hvor du fant det." }
  ],
  oppgave: (n, r) => KIO[r.av({ 1: ["passer", "passer", "par", "spm", "sant"], 2: ["passer", "sok", "sok", "par", "spm", "sant", "fakta"], 3: ["treff", "treff", "fakta", "les", "spm", "sant", "sok"], 4: ["les", "mangler", "treff", "fakta", "spm", "rekke", "sant"], 5: ["mangler", "mangler", "bestdato", "les", "spm", "sant", "fakta"] }[n])](n, r)
});

/* ============================== 10. PASSORD OG PERSONVERN ============================== */
const POORD = "banan sykkel måne ert vott kaktus tiger lampe paraply gulrot fjell tromme sokk robot eple drage hylle bøtte kano lue pingvin nøtt pute tåke".split(" ");
const sterkt = r => r.trekk(POORD, 4).join("-") + (r.sjanse(.5) ? r.hel(3, 9) + "" : "");
const svakt = (r, i) => [() => [r.av(FOLK).toLowerCase() + r.hel(2015, 2018), "Navn og fødselsår er lett å gjette."], () => [r.av(["123456", "111111", "654321", "12345678", "00000000"]), "Tall på rekke eller like tall blir gjettet først."], () => [r.av(["passord", "passord1", "hemmelig", "qwerty"]), "Dette er noe av det første noen gjetter på."], () => [r.av(POORD).slice(0, 4) + r.hel(1, 9), "Det er altfor kort."], () => [r.av(["fotball", "hund", "katt", "sommer"]) + r.hel(1, 9), "Ett vanlig ord med et tall er lett å gjette."]][i]();
const DEL = lesT(`0 # favorittfargen din
0 # hvilken bok du liker
0 # at du liker å svømme
0 # en vits
0 # ei tegning du har laget
0 # hva du synes om et spill
0 # at du har en katt
0 # hvilken musikk du liker
1 # passordet ditt
1 # adressen din
1 # telefonnummeret ditt
1 # fødselsnummeret ditt
1 # hvilken skole du går på
1 # koden til bankkortet
1 # at dere er bortreist hele uka
1 # bilde av en venn som ikke vil`);
const PSIT = R(`En fremmed i et spill spør: «Hva heter du, og hvor bor du?» # Ikke svare, og si fra til en voksen # Svare, for det er høflig|Bare si adressen|Spørre hvor den andre bor # Fremmede på nettet trenger ikke vite hvem du er eller hvor du bor.
Bestevennen din vil ha passordet ditt. # Si nei, passord er mine # Gi det, for dere er venner|Skrive det på en lapp|Bytte passord med hverandre # Passord deler vi bare med foreldrene våre eller en voksen vi bor hos. En god venn forstår det.
Du får meldingen: «Du har vunnet! Trykk her og skriv passordet ditt!» # Ikke trykke, og vise en voksen # Trykke fort før noen andre vinner|Skrive passordet to ganger|Sende den til alle # Ekte premier krever ikke passordet ditt. Dette er et triks for å lure deg.
Du har tatt et morsomt bilde av en i klassen og vil dele det. # Spørre den som er på bildet # Dele det med en gang|Dele det, men uten navn|Spørre en annen i klassen # Den som er på bildet, bestemmer. Sier den nei, deler du ikke. For små barn må foreldrene også si ja.
Du bruker nettbrettet på skolen og er ferdig. # Logge ut # La alt stå åpent|Skrive passordet på skjermen|Ta med nettbrettet hjem # Når du logger ut, kan ikke den neste se tingene dine.
En venn sender et bilde og skriver: «Ikke vis det til noen!» Du blir urolig av bildet. # Vise det til en voksen du stoler på # Holde det hemmelig|Sende det videre til tre andre|Slette vennen med en gang # Du har alltid lov til å snakke med en voksen når noe gjør deg urolig. Det er ikke å sladre.
En app spør om å få vite hvor du er hele tida. # Spørre en voksen først # Trykke ja uten å lese|Trykke ja på alt|Skrive inn adressen i tillegg # Mange apper trenger ikke å vite hvor du er. En voksen kan hjelpe deg å si nei.
Noen har funnet ut passordet ditt. # Bytte passord og si fra til en voksen # Vente og se hva som skjer|Bruke det samme på flere steder|Slutte å bruke nettet # Et nytt passord stenger den andre ute.
Du får en stygg melding fra en du ikke kjenner. # Vise den til en voksen # Svare med noe enda styggere|Skrive navn og adresse|Late som du er voksen # Ta vare på meldingen, og vis den til en voksen. Det er ikke din feil at noen er stygge.
En i gruppa skriver noe hemmelig om Nora. # Ikke sende det videre # Sende det til flere|Le og skrive mer|Spørre hele klassen om det er sant # Hemmeligheter om andre er deres egne. Når ingen sender videre, stopper det.`);
const PAQ = lesQ(`1 # Hva er et passord? # En hemmelig nøkkel # Et navneskilt|En hilsen|En adresse # Passordet er nøkkelen til tingene dine på nettet. Bare du og en voksen hjemme bør ha den. # Hva gjør du med ei dør du vil ha i fred?
1 # Hvem bør vite passordet ditt? # Du og en voksen hjemme # Alle i klassen|Bestevennen din|Alle på nettet # En voksen hjemme kan hjelpe deg hvis noe går galt. Venner trenger det ikke. # Hvem hjelper deg hvis du glemmer det?
1 # Hva gjør du når du er ferdig på en maskin som flere bruker? # Logger ut # Går bare fra den|Skriver navnet ditt på den|Slår av lyset # Da kommer ingen andre inn på tingene dine. # Hva kan den neste på maskinen se hvis du bare går?
1 # Hvem bestemmer om et bilde av deg kan deles? # Du og foreldrene dine # Den som tok det|Den som er eldst|Alle som har sett det # Du bestemmer over bilder av deg selv, sammen med foreldrene dine så lenge du er liten. # Hvem er på bildet, og hvem har ansvar for deg?
1 # Hva betyr det å logge ut? # Å lukke døra til tingene dine # Å slette alt du har|Å skru av internett for alle|Å gi bort passordet # Når du logger ut, må man ha passordet for å komme inn igjen. # Tenk på det du gjør når du går hjemmefra.
2 # Hva gjør et passord sterkt? # At det er langt # At det er navnet ditt|At det er kort|At alle kan huske det # Lange passord er mye vanskeligere å gjette. Fire tilfeldige ord er et godt triks. # Hva er vanskeligst å gjette: noe kort eller noe annet?
2 # Hva kalles opplysninger som viser hvem du er, som navn og adresse? # Personopplysninger # Søkeord|Værmeldinger|Overskrifter # Personopplysninger handler om deg. Du bør vite hvem som får dem, og hvorfor. # Hør på ordet: opplysninger om en …
2 # Hva heter det å passe på opplysninger om mennesker? # Personvern # Miljøvern|Brannvern|Fuglevern # Personvern betyr at hver og en skal få bestemme over opplysninger om seg selv. # Ordet begynner på «person».
2 # Hvorfor bør du ikke bruke kjæledyrets navn som passord? # Mange vet hva det heter # Det er flaut|Dyret blir lei seg|Navnet er for langt # Et passord skal ikke være noe andre kan gjette eller finne ut. # Hvem kjenner hunden eller katten din?
3 # Hvorfor bør du ha ulike passord på ulike steder? # Da mister du ikke alt på én gang # Det er mer pynt|Da slipper du å huske noe|Det er en konkurranse # Finner noen ett passord, kommer de bare inn ett sted. Med samme passord overalt kommer de inn alle steder. # Tenk på én nøkkel som passer til alle dørene dine.
3 # Hvorfor er det vanskelig å ta tilbake et bilde du har delt? # Andre kan ha lagret det # Bildet blir større|Nettet er stengt om natta|Bildet får ny farge # Når noe er delt, kan andre kopiere det og sende det videre. Tenk derfor før du deler. # Tenk på hva andre kan gjøre med bildet når de har sett det.
3 # Hvorfor finnes det aldersgrenser på mange apper? # For å passe på barn # For at det skal bli kø|For å plage barn|Fordi barn skriver sakte # Noen apper samler mange opplysninger eller har innhold som ikke er laget for barn. # Er alt laget for barn?
3 # Hva er digitale spor? # Merker etter det du gjør på nettet # Spor etter sko i snøen|Streker på skjermen|Et spill med tog # Søk, bilder, meldinger og klikk kan bli lagret. Til sammen forteller de mye om deg. # Tenk på det du legger igjen etter deg uten å merke det.
4 # Klassen vil legge ut bilder fra turen. Hva må de gjøre først? # Spørre alle på bildene og foreldrene # Velge de morsomste bildene|Ta bort bilder av læreren|Skrive navn på alle # Alle har rett til å si nei til bilder av seg selv. For barn må foreldrene også få bestemme. # Hvem bestemmer over bildene av barna?
4 # En app er gratis, men vil vite navn, alder og hvor du bor. Hva kan firmaet tjene på? # Opplysningene om deg # Batteriet ditt|At du logger ut|Ingenting # Opplysninger er verdt penger. De kan brukes til å vise deg reklame. # Du betaler ikke med kroner. Hva gir du i stedet?
4 # Omar skriver at hele familien er på ferie i to uker. Hvorfor kan det være dumt? # Andre får vite at huset er tomt # Folk blir misunnelige på været|Ferien blir kortere|Bildene blir dårlige # Det er tryggere å fortelle om ferien når du er hjemme igjen. # Hva vet folk om huset når de har lest dette?
4 # Hvorfor kan en melding misforstås lettere enn noe du sier? # Den som leser, ser ikke ansiktet # Meldinger er alltid slemme|Bokstaver er vanskelige|Skjermen er for liten # Når vi snakker sammen, ser vi smilet og hører stemmen. En spøk i en melding kan høres sur ut. # Hva ser du når du snakker med noen, men ikke på en skjerm?
5 # Du finner en minnepinne med navnet til naboen. Hva er personvern her? # Gi den tilbake uten å se på den # Åpne alt for å sjekke|Vise innholdet til vennene dine|Legge den ut på nettet # Det som ligger der, er privat, akkurat som et brev. # Hvem eier det som ligger på minnepinnen?
5 # Læreren vil henge opp hvem som fikk flest feil på prøven. Hvorfor er det ikke greit? # Resultatet er privat # Lista blir for lang|Det er for lite plass på veggen|Alle har glemt prøven # Resultater handler om hver enkelt. Hver elev bestemmer selv hvem som skal få vite det. # Hvordan hadde det kjentes for den det gjelder?
5 # Du skal lage en regel for klassens chattegruppe. Hvilken regel tar vare på personvernet? # Spør før du deler noe om andre # Svar alltid innen ett minutt|Bruk mange smilefjes|Skriv bare på dagtid # Når alle spør først, får hver og en bestemme over det som handler om dem. # Hvilken regel handler om andre mennesker?
5 # Hva er mest likt med å lese andres meldinger uten lov? # Å åpne andres brev # Å låne en blyant|Å lese ei bok på biblioteket|Å se på et kart # Både brev og meldinger er private. Vi leser dem bare hvis vi får lov. # Hva annet er skrevet bare til én person?`);
const PAS = lesS(`1 # Passordet ditt er hemmelig. # Passordet ditt skal hele klassen vite.
1 # Du bør logge ut når du er ferdig. # Du bør la alt stå åpent når du er ferdig.
1 # Du kan alltid vise en voksen noe rart på nettet. # Du må holde det hemmelig hvis noe på nettet er rart.
2 # Et langt passord er vanskelig å gjette. # Et kort passord er vanskelig å gjette.
2 # Du må spørre før du deler et bilde av andre. # Du kan dele bilder av andre uten å spørre.
2 # Navn og adresse er personopplysninger. # Favorittfargen din er hemmelig informasjon.
3 # Det du deler, kan andre lagre. # Det du sletter, er alltid borte for alle.
3 # Det er lurt å ha ulike passord. # Det er lurt å bruke det samme passordet overalt.
3 # Mange apper har en aldersgrense. # Aldersgrenser er bare pynt.
4 # Noen later som de er en annen på nettet. # Alle på nettet er den de sier at de er.
4 # Apper kan samle opplysninger om deg. # Apper får aldri vite noe om deg.
4 # En spøk i en melding kan misforstås. # Meldinger kan aldri misforstås.
5 # Det er lurt å tenke seg om før du deler. # Det er best å dele først og tenke etterpå.
5 # Andre har rett til å si nei til bilder av seg selv. # Den som tar bildet, bestemmer alltid alt.
5 # Meldinger er private, akkurat som brev. # Alle kan lese andres meldinger hvis de er åpne.`);
const PACHAT = [
  { l: [["Stjerne99", "Hei! Du er god i dette spillet!"], ["Du", "Takk!"], ["Stjerne99", "Hvilken skole går du på?"]], i: 2, s: "Du bør ikke si hvilken skole du går på", f: ["Du bør si hva skolen heter", "Du bør spørre om adressen til den andre", "Du bør skrive navnet på læreren din"], h: "Den andre er en fremmed. Skolen din forteller hvor du er hver dag." },
  { l: [["Spillhjelp", "Kontoen din blir slettet i kveld!"], ["Spillhjelp", "Send passordet ditt nå, så hjelper vi deg."]], i: 1, s: "Dette er et forsøk på å lure deg", f: ["Dette er god hjelp", "Du må svare fort", "Du bør sende passordet to ganger"], h: "Ekte firmaer ber aldri om passordet ditt i en melding. De prøver å få deg til å skynde deg." },
  { l: [["Leila", "Se på dette bildet av Emil!"], ["Du", "Vet Emil om det?"], ["Leila", "Nei, men det er jo morsomt."]], i: 2, s: "Emil bør få bestemme selv", f: ["Bildet kan deles fordi det er morsomt", "Leila bestemmer over bildet av Emil", "Du bør sende det videre"], h: "Den som er på bildet, skal bli spurt først." },
  { l: [["Jonas", "Kan jeg få passordet ditt til spillet?"], ["Du", "Nei, det deler jeg ikke."], ["Jonas", "Ok, det skjønner jeg."]], i: 1, s: "Begge oppfører seg fint her", f: ["Du er slem mot Jonas", "Jonas bør bli sint", "Du bør gi passordet likevel"], h: "Det er helt greit å si nei. Og Jonas godtar svaret." },
  { l: [["Ukjent", "Hei! Jeg er også ni år."], ["Ukjent", "Skal vi møtes i parken? Ikke si det til noen."]], i: 1, s: "Dette må du vise til en voksen", f: ["Dette må du holde hemmelig", "Dette er en hyggelig avtale", "Du bør spørre hvilken park"], h: "Du vet ikke hvem som skriver. Når noen ber deg holde noe hemmelig for voksne, skal du si det til en voksen." }
];
const PAO = {
  spm: (n, r) => spm(PAQ, n, r, "Tenk: Hvem får vite dette, og hva kan de gjøre med det?"), sant: (n, r) => sant(PAS, n, r, "Tenk: Er dette trygt for deg og for andre?"),
  del: (n, r) => sort("Hva kan du dele med folk du ikke kjenner på nettet?", ["Kan deles", "Holdes privat"], DEL, r, n > 2 ? 7 : 5, "Kan noen finne deg, eller komme inn på tingene dine, hvis de vet det?"),
  sterkest: (n, r) => { const s = sterkt(r), i = r.trekk([0, 1, 2, 3, 4], 3); return { type: "valg", sp: "Hvilket passord er sterkest?", svar: s, feil: i.map(j => svakt(r, j)[0]), hint: "Se etter det som er langt, og som ingen kan gjette.", losning: `**${s}** er sterkest. Det er langt, og ordene passer ikke sammen. Bruk triksene, men finn på ditt eget!` }; },
  hvorfor: (n, r) => { const i = r.hel(0, 4), [p, h] = svakt(r, i), A0 = ["Navn og fødselsår er lett å gjette", "Tall på rad er lett å gjette", "Det er noe av det første folk prøver", "Det er altfor kort", "Det er ett vanlig ord med et tall"]; const nei = { 0: [1], 1: [0, 4], 2: [0, 1], 3: [0, 1], 4: [0, 1] }[i], f = [...nei.map(j => A0[j]), ...r.trekk(["Det er for langt å huske", "Det har for mange ulike ord", "Det kan ingen gjette"], 3 - nei.length)]; return { type: "valg", sp: `Hvorfor er **${p}** et dårlig passord?`, svar: A0[i], feil: f, hint: "Hva ville du ha prøvd først hvis du skulle gjette?", losning: `${h} Fire tilfeldige ord etter hverandre er mye bedre.` }; },
  rangere: (n, r) => { const o = r.trekk(POORD, 4), l = r.av([0, 1]) ? [o[0].slice(0, 3), o[0] + "7", `${o[0]}-${o[1]}-22`, o.join("-") + "-31"] : ["1234", o[1] + "12", `${o[0]}${o[1]}58`, o.join("-") + "-64"]; return { type: "rekke", sp: "Sett passordene fra svakest til sterkest.", svar: l, hint: "Jo lengre og rarere, jo sterkere. Start med det korteste.", losning: `Lengden betyr mest. Rekkefølgen er: ${l.join(", ")}.` }; },
  sit: (n, r) => { const k = r.av(PSIT), F0 = D(k[2]); return { type: "valg", sp: `${k[0]} Hva er lurest?`, svar: k[1], feil: F0, hint: "Hvem kan hjelpe deg, og hvem trenger å vite dette?", losning: `${pkt(k[1])} ${k[3]}` }; },
  chat: (n, r) => { const k = r.av(PACHAT); return { type: "valg", sp: "Les samtalen. Hva er riktig?", fig: F.chat(k.l), svar: k.s, feil: k.f, hint: "Hvem er det som skriver, og hva vil de ha?", losning: `${pkt(k.s)} ${k.h}` }; },
  par: (n, r) => parO("Hva hører sammen?", R(`passord # hemmelig nøkkel til tingene dine
logge ut # låse etter deg
personvern # å passe på opplysninger om folk
fremmed # en du ikke kjenner
digitale spor # merker etter det du gjør på nettet
aldersgrense # hvor gammel du må være
dele # la andre få se`), r, n > 2 ? 5 : 4, "Begynn med de ordene du kjenner best."),
  rekke: (n, r) => rekkeO("", [["Du vil dele et bilde av en venn. Sett det i riktig rekkefølge.", ["Ta bildet", "Vise vennen bildet", "Spørre: «Er det greit at jeg deler?»", "Vente på svar fra vennen og de voksne", "Dele bare hvis alle sier ja"], "Du må spørre før du deler."], ["Du får en rar melding. Sett det i riktig rekkefølge.", ["Lese meldingen", "Kjenne at noe er rart", "La være å svare", "Vise den til en voksen", "Blokkere avsenderen sammen"], "Hva gjør du før du blokkerer?"], ["Du lager et sterkt passord. Sett det i riktig rekkefølge.", ["Tenke på fire ord som ikke passer sammen", "Sette ordene etter hverandre", "Skrive inn det nye passordet", "Logge inn med det nye passordet"], "Du må ha ordene før du kan sette dem sammen."]], r)
};
ferdighet({
  id: "sf3-passord", fag: "samfunn", trinn: 3, kap: "Finne ut og være på nett", navn: "Passord og personvern", ikon: "🔐", om: "Pass på deg selv og andre på nettet.",
  forklar: () => [
    { t: "Et **passord** er en nøkkel. Du gir ikke husnøkkelen til fremmede. Passordet er bare for deg og en voksen hjemme.", f: kort([["🔑", "nøkkel"], "→", ["🔒", "låst"], "→", ["😊", "trygt"]]) },
    { t: "Et godt passord er **langt** og vanskelig å gjette. Et triks er å velge fire ord som ikke passer sammen.", f: F.flyt(["kaktus", "kaktus-tromme", "kaktus-tromme-sokk", "kaktus-tromme-sokk-måne"], { farger: ["rod", "oransje", "gul", "gronn"] }) },
    { t: "**Personopplysninger** er ting som viser hvem du er: navn, adresse, skole og telefonnummer. Fremmede på nettet trenger ikke å vite det.", f: F.tabell([["Kan deles", "Holdes privat"], ["favorittfarge", "adresse"], ["en vits", "passord"], ["bok du liker", "hvilken skole"]]) },
    { t: "Vil du dele et bilde av en annen? **Spør først!** Den som er på bildet, bestemmer. Foreldrene må også si ja når det er barn.", f: F.chat([["Du", "Kan jeg dele dette bildet av deg?"], ["Mina", "Nei, helst ikke."], ["Du", "Da lar jeg være."]]) },
    { t: "Det du deler, kan andre lagre og sende videre. Derfor tenker vi oss om **før** vi trykker.", f: F.flyt(["Du deler et bilde", "En venn lagrer det", "Vennen sender det videre", "Du kan ikke hente det tilbake"], { farger: ["bla", "oransje", "oransje", "rod"] }) },
    { t: "Skjer det noe rart eller ekkelt på nettet? **Vis det til en voksen.** Du får ikke kjeft for å si fra." }
  ],
  oppgave: (n, r) => PAO[r.av({ 1: ["spm", "del", "del", "sterkest", "sant"], 2: ["sterkest", "sterkest", "del", "spm", "sant", "sit"], 3: ["hvorfor", "hvorfor", "sit", "spm", "sant", "par", "del"], 4: ["rangere", "chat", "sit", "spm", "sant", "rekke", "hvorfor"], 5: ["chat", "sit", "spm", "spm", "sant", "rangere", "rekke"] }[n])](n, r)
});

/* ============================== 11. INNAFOR OG UTENFOR ============================== */
const MED = lesT(`0 # «Vil du være med?»
0 # flytte seg så det blir plass til en til
0 # forklare reglene til den som er ny
0 # spørre hva den andre har lyst til
0 # heie på alle på laget
0 # lære seg å si navnet riktig
0 # sette seg ved siden av den som er alene
0 # invitere alle i gruppa
0 # smile og si hei om morgenen
0 # vente på den som er sist
1 # hviske og se på en i klassen
1 # si «du kan ikke være med»
1 # le av klærne til noen
1 # snakke om en bursdag en ikke er bedt i
1 # himle med øynene når en snakker
1 # lage en hemmelig gruppe uten en i gjengen
1 # late som man ikke hører
1 # herme etter måten noen snakker på
1 # velge den samme sist hver gang
1 # snu ryggen til når en kommer`);
const INSIT = R(`{A} er ny i klassen og står alene i friminuttet. # Spørre om {A} vil være med # Vente til læreren gjør noe med det|Peke og snakke om det med de andre|Late som du ikke ser {A} # Ett spørsmål kan gjøre dagen mye bedre. Det er lettere å bli med når noen spør.
Leken trenger fire, og {A} blir den femte. # Finne en lek for fem # Si at {A} bare kan se på|Slutte å leke og gå inn|Be {A} komme tilbake i morgen # Regler kan endres, slik at alle får være med.
{A} sitter i rullestol, og klassen vil leke gjemsel i skogen. # Velge et sted der alle kommer fram # Be {A} vente i klasserommet til leken er ferdig|Leke i skogen uten å si fra|La {A} passe jakkene til de andre # Når vi velger et sted som passer for alle, er alle med på ordentlig.
Alle ler av noe som skjedde i går. {A} var ikke der. # Fortelle hva som var gøy # Le enda høyere enn de andre|Si at det er hemmelig for {A}|Begynne å hviske i stedet # Når vi forteller, blir den andre med på praten.
{A} snakker lite norsk ennå. # Vise med kroppen # Snakke veldig høyt og fort|La være å snakke med {A}|Le når ordene blir feil # Vi kan leke sammen uten å kunne alle ordene. Bruk enkle ord, pek og vis. Kanskje lærer du noen nye ord også.
{A} feirer ikke jul og blir spurt om hvorfor. # Spørre hva {A} pleier å feire # Si at det er veldig rart å ikke feire|Si at alle må feire jul i Norge|Slutte å snakke med {A} om fester # Familier feirer ulike ting. Når vi spør vennlig, lærer vi noe nytt.
To i gruppa bestemmer alt, og {A} får aldri sagt noe. # Spørre hva {A} mener # Si at det holder med to stemmer|Be {A} snakke mye høyere|Bli fort ferdig uten {A} # Når alle får si noe, blir arbeidet bedre, og alle hører til.
{A} tør ikke å lese høyt for klassen. # Gi {A} god tid # Sukke høyt så alle hører det|Lese for {A} hver eneste gang|Le litt for å gjøre det gøy # Vi tør mer når vi vet at ingen ler av oss.
Noen sier noe stygt om hudfargen til {A}. # Si fra og hente en voksen # Late som du ikke hørte noe|Le sammen med de andre|Be {A} gå et annet sted # Rasisme er aldri greit. Den som blir utsatt for det, har ikke gjort noe galt. En voksen må få vite det.
{A} har to pappaer, og en i klassen sier at det er rart. # Si at familier er ulike # Si at {A} må skaffe seg en mamma|Hviske om det i friminuttet|Spørre læreren om det er lov # Det finnes mange slags familier. Det viktige er at noen er glad i deg og passer på deg.
{A} kan ikke reglene i spillet dere spiller. # Vise {A} hvordan det går # Si at {A} må lære det hjemme først|La {A} tape hver gang|Spille videre uten å svare # Alle har vært nye i noe. Når noen forklarer, tør vi å prøve.
{A} har med mat som lukter annerledes, og noen rynker på nesa. # Spørre hva det er # Flytte seg til et annet bord|Si at {A} må ta med brødskive|Holde seg for nesa du også # Mat er ulik i ulike familier. Et vennlig spørsmål gjør at {A} kan fortelle.`);
const INQ = lesQ(`1 # Hva betyr det å være innafor? # At du får være med # At du er inne i et hus|At du er best|At du bestemmer alt # Å være innafor er å høre til. Det gjelder ute i skolegården også. # Tenk på en gjeng du liker å være med i.
1 # Hva heter det når noen aldri får være med? # Utestenging # Overraskelse|Trening|Gjemsel # Utestenging gjør vondt, selv om ingen slår. En voksen skal hjelpe til å få slutt på det. # Ordet har med «ute» å gjøre.
1 # Hva kan du si til en som står alene? # Vil du være med? # Hvorfor er du her?|Kan du flytte deg?|Ha det! # Det er fire enkle ord som kan bety mye. # Hva hadde du selv likt å høre?
1 # Hva kaller vi en gruppe der alle hører til? # Et fellesskap # En kø|En kamp|En hemmelighet # En klasse, et lag, en familie eller et kor kan være et fellesskap. # Ordet begynner på «felles».
2 # Hva er identitet? # Det som gjør deg til deg # Et slags pass for dyr|Hvor høy du er|Karakterene dine # Navn, språk, familie, det du liker og det du tror på, er med på å gjøre deg til deg. # Tenk på hva du ville ha fortalt om deg selv.
2 # Hva betyr mangfold? # At mange er ulike sammen # At alle er helt like|At vi er veldig mange|At én bestemmer # Mangfold er at mennesker har ulike språk, tro, familier, kropper og interesser, og hører sammen likevel. # Hør på den første delen av ordet: mange.
2 # Hvordan kan det kjennes å bli holdt utenfor? # Vondt i magen # Som å vinne|Som ferie|Som en god klem # Mange blir triste, sinte eller redde. Det er vanlige følelser, og det er bra å snakke om dem. # Tenk på en gang du ikke fikk være med.
2 # Hvem kan hjelpe hvis noen blir stengt ute dag etter dag? # En voksen på skolen # Bare den det gjelder|Ingen|Den som er størst # På skolen har de voksne plikt til å hjelpe. Du kan også fortelle det hjemme. # Hvem har ansvar for alle barna der?
3 # Kan én person være med i flere fellesskap? # Ja, så mange man vil # Nei, bare ett om gangen|Bare hvis du er blitt voksen|Bare i helger og ferier # De fleste hører til mange steder: familien, klassen, laget og vennegjengen. # Tell gruppene du er med i selv.
3 # Hvorfor kan det være utestenging selv om ingen sier noe stygt? # Å bli oversett gjør vondt # Det er bare gøy når ingen snakker|Stillhet er alltid snilt ment|Da er det helt tilfeldig # Hvis noen alltid snur ryggen til en, merkes det godt. # Hvordan er det når ingen svarer deg?
3 # Hva er en god grunn til å lære navnet til alle i klassen? # Folk føler seg sett # Du får bedre karakter|Du kan bestemme over dem|Navn er lette ord # Når noen husker navnet ditt og sier det riktig, vet du at du betyr noe. # Hva kjenner du når noen sier navnet ditt riktig?
3 # Klassen har én fast regel: Alle skal ha noen å være sammen med ute. Hva er tanken bak? # Ingen skal være alene # Alle må leke det samme|Læreren vil ha fri|Friminuttet blir kortere # En slik regel gjør det alles jobb å se hverandre. # Hvem ble regelen laget for?
4 # Leila er ofte alene, men sier at det går fint. Hva er lurt å huske på? # Det kan være vanskelig å si # Da er alt helt sikkert bra|Da er det best å slutte å hilse|Da vil hun aldri bli spurt igjen # Noen liker å være alene. Andre synes det er vanskelig å si at de er lei seg. Spør vennlig, og spør igjen en annen dag. # Er det alltid lett å si at noe er leit?
4 # Hvorfor er det lettere å stenge noen ute når flere gjør det sammen? # Ingen tar ansvar for det # Da er det plutselig blitt lov|Da merker ingen at det skjer|Da blir det morsomt for alle # Når alle tenker «det er ikke bare meg», gjør ingen noe. Derfor betyr det mye at én sier fra. # Hva tenker hver av dem når de er mange?
4 # Du sier ja til å leke med en som er alene. Hva kan skje videre? # Flere blir med # Alle må gå hjem|Leken blir forbudt|Ingen snakker mer # Når én går først, er det lettere for de andre å gjøre det samme. # Hva gjør de andre når de ser at to har det gøy?
4 # Lagtrøya til håndballaget finnes bare i to små størrelser. Hvem kan føle seg utenfor? # De som ikke får den på # De som løper raskest|De som sitter og heier|Den som er trener # Noen ganger stenger ting folk ute uten at noen har ment det. Da kan vi endre det. # Hvem ville ikke ha kunnet ta på seg trøya?
5 # Klassen skal ha fest med pølser og gele. To i klassen spiser ikke svin. Hva er en god løsning? # Ha mat alle kan spise # Be dem spise hjemme først|Avlyse hele festen|Si at de kan spise bare brødet # Mat uten svin finnes i alle butikker. Når alle kan spise, er alle med på festen. # Hva kan alle ved bordet spise?
5 # Hva er bra for et lag når folk på laget kan ulike ting? # De kan hjelpe hverandre # De krangler alltid|Alle gjør det samme|Bare én trengs # Noen er raske, noen er flinke til å tenke ut en plan, og noen får de andre i godt humør. # Tenk på et fotballag der alle er keepere.
5 # Noen sier: «Det var bare tull.» Men den andre ble lei seg. Hva teller mest? # At den andre ble lei seg # At det bare var ment som tull|Hvem som lo høyest etterpå|At ingen voksne så det # Er det gøy for bare én, er det ikke tull. Da kan man si unnskyld og slutte. # Hvem vet best hvordan det kjentes?
5 # Hvordan kan klassen finne ut om alle har det bra? # Spørre alle på en lapp # Spørre den som snakker mest|Se hvem som løper raskest ute|Vente til noen begynner å gråte # Noen tør ikke å si det høyt. En lapp gjør det lettere å være ærlig. # Hvordan får du vite noe som er vanskelig å si høyt?`);
const INS = lesS(`1 # Alle vil gjerne høre til. # Noen barn er det greit å stenge ute.
1 # Å bli spurt om å være med gjør folk glade. # Det er best å la den som er ny, stå alene.
1 # Klassen er et fellesskap. # Klassen er bare til for de beste vennene.
2 # Vi kan være ulike og likevel høre sammen. # Alle i en gruppe må være like.
2 # Det kan gjøre vondt å bli oversett. # Ord og blikk kan aldri gjøre vondt.
2 # Språket ditt kan være en del av identiteten din. # Bare navnet ditt er identiteten din.
3 # Du kan høre til i flere grupper samtidig. # Du kan bare høre til ett sted.
3 # Den som blir stengt ute, har ikke skylden for det. # Den som blir stengt ute, må ha gjort noe galt.
3 # Vi kan endre reglene i leken så alle får være med. # Reglene i en lek kan aldri endres.
4 # Én som sier fra, kan forandre mye. # Det hjelper aldri å si fra.
4 # Noen ganger stenger vi ute uten å mene det. # Ingen kan bli stengt ute uten at noen mener det.
4 # De voksne på skolen skal hjelpe når noen blir holdt utenfor. # Utestenging er noe barn må ordne helt alene.
5 # Når alle kan være med, blir fellesskapet sterkere. # Fellesskapet blir sterkere når noen stenges ute.
5 # Det kan være fint å være alene når man velger det selv. # Alle som er alene, har valgt det selv.
5 # Den som ble såret, vet best hvordan det kjentes. # Den som sa det, bestemmer om andre får bli lei seg.`);
const HVEMJEG = lesT(`0 # hvilket språk du snakker hjemme
0 # hva du liker å gjøre
0 # hva familien din tror på
0 # navnet ditt
0 # hvem du er glad i
0 # hvor du kommer fra
0 # hva du er god til
0 # høytidene familien din feirer
1 # hva slags vær det er i dag
1 # hvor mange sider ei bok har
1 # nummeret på bussen
1 # hva klokka er
1 # fargen på veggen på do
1 # hvor mange trapper skolen har`);
const settA = (t, r) => { const a = r.av(FOLK); return t.replace(/\{A\}/g, a); };
const INO = {
  spm: (n, r) => spm(INQ, n, r, "Tenk på hvordan det kjennes for den det gjelder."), sant: (n, r) => sant(INS, n, r, "Tenk på hvordan du selv vil ha det."),
  sort: (n, r) => sort("Hva får noen til å føle seg innafor, og hva får noen til å føle seg utenfor?", ["Innafor", "Utenfor"], MED, r, n > 2 ? 7 : 5, "Hvordan hadde det kjentes for deg?"),
  sit: (n, r) => { const A0 = r.av(FOLK), k = r.av(INSIT).map(x => x.replace(/\{A\}/g, A0)); return { type: "valg", sp: `${k[0]} Hva kan du gjøre?`, svar: k[1], feil: D(k[2]), hint: `Hva tror du ${A0} ønsker seg?`, losning: `${pkt(k[1])} ${k[3]}` }; },
  jeg: (n, r) => sort("Hva kan være en del av identiteten din?", ["Del av identiteten", "Noe helt annet"], HVEMJEG, r, n > 2 ? 7 : 5, "Sier det noe om hvem du er?"),
  hvemsitter: (n, r) => { const N = r.trekk(FOLK, 6), I = r.trekk(["fotball", "tegning", "sjakk", "dans", "korsang", "bygging"], 3), G = [[0, 1], [1, 2], [2, 3, 4]].map((g, i) => [I[i], g.map(j => N[j])]), alene = N[5], v = n > 3 ? r.hel(1, 3) : r.hel(0, 1), fig = F.tabell([["Gruppe", "Hvem er med"], ...G.map(([g, l]) => [stor1(g), og(l)]), ["Ikke med ennå", alene]]); if (v === 0) return { type: "valg", sp: "Tabellen viser hvem som er med i gruppene på skolen. Hvem er ikke med i noen gruppe ennå?", fig, svar: alene, feil: [N[0], N[2], N[4]], hint: "Les rad for rad. Hvilket navn står ikke sammen med en gruppe?", losning: `**${alene}** er ikke med ennå. Da kan noen spørre om ${alene} har lyst til å bli med.` }; if (v === 1) { const j = r.av([1, 2]); return { type: "valg", sp: "Hvem er med i to grupper?", fig, svar: j === 1 ? N[1] : N[2], feil: [N[0], N[3], alene], hint: "Let etter et navn som står to ganger.", losning: `**${j === 1 ? N[1] : N[2]}** er med i to grupper. Man kan høre til flere steder.` }; } if (v === 2) return { type: "valg", sp: `${alene} liker både ${I[0]} og ${I[1]}. Hvem kan best spørre om ${alene} vil være med på begge deler?`, fig, svar: N[1], feil: [N[0], N[2], N[3]], hint: `Hvem er med både på ${I[0]} og på ${I[1]}?`, losning: `**${N[1]}** er med på både ${I[0]} og ${I[1]}, og kan vise ${alene} til rette begge steder.` }; return { type: "tall", sp: `${alene} blir med på ${I[2]}. Hvor mange er de i gruppa da?`, fig, svar: 4, hint: `Tell hvem som er med på ${I[2]}, og legg til én.`, losning: `De var tre: ${og(G[2][1])}. Med ${alene} er de **4**.` }; },
  rekke: (n, r) => { const [A0, B] = r.trekk(FOLK, 2); return rekkeO("", [[`${A0} er ny og kjenner ingen. Sett det i riktig rekkefølge.`, [`${A0} står alene ved gjerdet`, `${B} går bort og sier hei`, `${B} spør om ${A0} vil være med`, "De finner en lek med plass til alle", `${A0} har noen å være sammen med`], "Hva må skje før de kan leke sammen?"], [`${A0} har sagt noe som såret ${B}. Sett det i riktig rekkefølge.`, [`${A0} sier noe dumt`, `${B} blir stille og lei seg`, `${A0} ser at ${B} er lei seg`, `${A0} sier unnskyld`, `${A0} gjør det ikke igjen`], "Hva ser man før man sier unnskyld?"], ["Klassen vil at alle skal ha det bra. Sett det i riktig rekkefølge.", ["Alle svarer hemmelig på en lapp", "Læreren leser lappene", "Klassen lager regler sammen", "Alle prøver reglene i to uker", "Klassen snakker om det har blitt bedre"], "Først må de finne ut hvordan det er."]], r); },
  folelse: (n, r) => { const k = r.av(R(`blir valgt først til laget # stolt
får høre at de andre var i bursdag i går # lei seg
blir spurt om å være med # glad
ser at noen hvisker og peker # utrygg
får hjelp av hele gruppa # trygg
hører at noen ler av matpakka # flau
får en lapp der det står «Fint at du er her!» # glad
kommer til et nytt sted uten å kjenne noen # spent`)), a = r.av(FOLK), P = { stolt: ["flau", "redd", "sulten"], "lei seg": ["stolt", "glad", "sulten"], glad: ["redd", "flau", "sint"], utrygg: ["stolt", "glad", "sulten"], trygg: ["redd", "sint", "flau"], flau: ["stolt", "glad", "sulten"], spent: ["søvnig", "sulten", "sint"] }; return { type: "valg", sp: `${a} ${k[0]}. Hvordan kan ${a} føle seg da?`, svar: stor1(k[1]), feil: P[k[1]].map(stor1), hint: "Tenk deg at det var du som opplevde det.", losning: `Mange ville ha blitt **${k[1]}** da. Folk kan føle ulikt, så det er lurt å spørre: «Hvordan har du det?»` }; }
};
ferdighet({
  id: "sf3-innafor", fag: "samfunn", trinn: 3, kap: "Sammen med andre", navn: "Innafor og utenfor", ikon: "🤝", om: "Høre til, være ulike og få være med.",
  forklar: () => [
    { t: "Et **fellesskap** er en gruppe der alle hører til: en familie, en klasse eller et lag. Alle trenger å høre til et sted.", f: kort([["👨‍👩‍👧", "familie"], ["🏫", "klasse"], ["⚽", "lag"]]) },
    { t: "Vi er ulike. Språket, familien, det du liker og det du tror på, er med på å gjøre deg til deg. Det kalles **identitet**.", f: kort([["🗣️", "språk"], ["🎨", "det du liker"], ["🕯️", "høytider"]]) },
    { t: "Når mange ulike mennesker er sammen, kaller vi det **mangfold**. Da kan vi lære av hverandre og hjelpe hverandre." },
    { t: "Å bli holdt utenfor gjør vondt. Blikk, hvisking og ryggen til kan være like leit som stygge ord. Den som blir stengt ute, har **aldri** skylden.", f: kort([["🙂", "innafor"], ["😔", "utenfor"]]) },
    { t: "Du kan gjøre mye med lite:", f: F.flyt(["Se hvem som er alene", "Gå bort og si hei", "Spør: Vil du være med?", "Gjør plass til en til"], { farger: ["bla", "oransje", "gronn", "gronn"] }) },
    { t: "Blir noen stengt ute dag etter dag? Fortell det til en voksen. De voksne på skolen skal hjelpe. Du kan også ringe Alarmtelefonen for barn og unge på **116 111**." }
  ],
  oppgave: (n, r) => INO[r.av({ 1: ["spm", "sort", "sort", "folelse", "folelse", "sant"], 2: ["sort", "spm", "jeg", "folelse", "hvemsitter", "sant"], 3: ["sit", "sit", "hvemsitter", "sort", "spm", "jeg", "sant"], 4: ["sit", "rekke", "spm", "hvemsitter", "sant", "sort"], 5: ["spm", "sit", "sit", "rekke", "sant", "sort"] }[n])](n, r)
});

/* ============================== 12. KONFLIKTER ============================== */
const KON = R(`{A} vil spille fotball, og {B} vil hoppe tau. De har bare tjue minutter. # Ti minutter av hver # Den største får bestemme alt|Begge går inn og er sure|De slutter å være venner
{A} og {B} vil ha den samme huska. # Bytte etter to minutter # Dytte den andre av huska|Be om at huska blir fjernet|Den som roper høyest, får den
{A} og {B} vil begge være sjefen i leken. # Bytte på å være sjef # Slutte å leke for alltid|Se hvem som er sterkest|Slutte å snakke sammen
{A} vil tegne en drage på plakaten, og {B} vil tegne et slott. # Tegne en drage foran et slott # Rive plakaten i to og gå hver sin vei|Bare {A} får lov til å tegne|Levere en helt tom plakat
{A} vil ha musikk, og {B} vil ha det stille. # {A} bruker hodetelefoner # Skru musikken så høyt som mulig|{B} må gå ut på gangen|Gjemme høyttaleren for alltid
{A} og {B} vil begge ha den siste bollen. # Dele bollen i to # Gjemme bollen i sekken|Spise den før den andre ser det|Kaste bollen i søpla
{A} vil gå ut, og {B} vil være inne. # Først ute, så inne # Være sure i hvert sitt rom|Aldri være sammen mer|{A} trekker {B} med seg ut
{A} synes {B} jukset i spillet. # Lese reglene sammen # Velte brettet og gå|Jukse tilbake i neste runde|Fortelle hele skolen om jukset
{A} og {B} vil sitte ved siden av den samme i bussen. # Bytte plass på veien hjem # Løpe forbi alle de andre i køen|Klemme seg ned på samme sete|Holde av plassen hele året
{A} trenger saksa nå, men {B} klipper. # Vente og få den etterpå # Dra saksa ut av hånda til {B}|Gjemme alt papiret til {B}|Rope at {B} alltid er treg
{A} og {B} vil lese den samme boka. # Lese den høyt sammen # Rive boka i to like deler|Gjemme boka bak hylla|Si at {B} leser for dårlig
{A} vil male huset rødt i spillet, og {B} vil male det blått. # Røde vegger og blå dør # Slette huset til den andre|Slå av spillet midt i alt|La den raskeste bestemme`);
const JEGB = R(`Jeg blir lei meg når du tar tingene mine uten å spørre. # Du er en tyv som aldri kan stoles på med noe som helst!
Jeg vil gjerne få snakke ferdig. # Du avbryter alle hele tida, din dust!
Jeg ble redd da du løp etter meg. # Du er alltid så slem mot alle sammen!
Jeg synes det er urettferdig når bare du får velge. # Du bestemmer alltid alt og er bare en sjefete kranglefant!
Jeg ble skuffet da du ikke kom. # Du er den dårligste vennen i hele verden!
Jeg liker ikke at du ler når jeg leser. # Du er så dum som sitter der og ler av andre!
Jeg trenger litt ro nå. # Du bråker verst av alle, så hold munn!
Jeg vil også være med å bestemme laget. # Du ødelegger alt hver eneste gang vi leker!
Jeg ble sint da tårnet mitt falt. # Du ødela det med vilje, det er alltid din feil!
Jeg skulle ønske at du ventet på meg. # Du bryr deg aldri om noen andre enn deg selv!`);
const KOQ = lesQ(`1 # Hva er en konflikt? # En uenighet som er vanskelig # En slags kake|En lek med ball|En skoletime # En konflikt er når noen er uenige, og det blir vanskelig mellom dem. Det skjer med alle. # Begge vil noe, men ikke det samme.
1 # Hva er lurt å gjøre når du er veldig sint? # Puste rolig og ta en pause # Rope så høyt du kan|Slå i veggen|Sende stygge meldinger # Når kroppen roer seg, er det lettere å tenke og snakke. # Hva hjelper kroppen å roe seg?
1 # Hva heter det når begge gir litt for å bli enige? # Et kompromiss # En kampanje|En komet|En kompis # I et kompromiss får ingen alt, men begge får noe. # Begge må gi litt. Hva heter løsningen?
1 # Hvordan viser du at du lytter? # Ser på den som snakker # Snakker samtidig som den andre|Ser i taket og synger|Snur deg og går din vei # Når du lytter, føler den andre seg hørt. Da blir det lettere å bli enige. # Hva gjør øynene og munnen din når du hører etter?
2 # Er det lov å være uenig med en venn? # Ja, det er helt vanlig # Nei, da er dere ikke venner lenger|Bare i helgene og i ferien|Bare hvis den ene er eldst # Å være uenig er vanlig. Det viktige er hvordan vi snakker sammen om det. # Må venner like det samme?
2 # Hva betyr det å megle? # Å hjelpe to andre å bli enige # Å velge hvem som er slem|Å straffe begge|Å blande maling # En megler lytter til begge og tar ikke parti. # Den som gjør dette, står i midten og holder ikke med noen.
2 # Når er det lurt å hente en voksen? # Når noen kan bli skadet # Når noen er uenige om farger|Når dere har blitt enige|Når det ringer inn # Hent alltid en voksen når det er slåssing, trusler, eller når dere ikke får det til selv. # Når er det for farlig eller vanskelig for barn alene?
2 # Hva er en god måte å begynne en vanskelig prat på? # Kan vi snakke om det? # Alt sammen er din feil!|Alle de andre er enige med meg!|Du må si unnskyld med en gang! # Et rolig spørsmål gjør at den andre tør å svare. # Hvilken setning ville du selv ha svart på?
3 # Hvorfor er det ofte bedre å si «jeg» enn «du» når du er lei deg? # Da er det lettere å lytte # «Jeg» er et kortere ord enn «du»|Da vinner du krangelen til slutt|Da slipper du å lytte til svaret # «Du er slem» får den andre til å ville svare igjen. «Jeg ble lei meg» forklarer hvordan du har det. # Hvordan svarer du når noen sier «du gjorde»?
3 # Hva er forskjellen på en konflikt og mobbing? # Mobbing skjer om og om igjen # Det er ingen forskjell på dem|Mobbing er alltid slåssing ute|Konflikter er alltid mye verre # I en konflikt er to uenige. Mobbing er når noen plages flere ganger og ikke klarer å stoppe det selv. Da må voksne hjelpe. # Tenk på hvor mange ganger det skjer.
3 # Hvorfor er det lurt å høre hva begge har å si? # De kan ha opplevd det ulikt # Da varer krangelen mye lenger|For å finne den som er dummest|For å gjøre læreren glad # To som var med på det samme, kan ha sett og kjent helt ulike ting. # Kan to se det samme og fortelle ulikt?
3 # Hva er en god unnskyldning? # Unnskyld for at jeg tok ballen # Unnskyld, men det var du som startet!|Ja ja, unnskyld da, er du fornøyd?|Unnskyld at du alltid blir så sur # En god unnskyldning sier hva du gjorde, uten «men». Så prøver du å gjøre det bra igjen. # Se etter setningen uten «men».
4 # Ofte krangler de samme to om ballen hvert friminutt. Hva kan løse det på lang sikt? # Bytte på etter ei liste # Ta bort alle ballene for alltid|La dem krangle seg ferdig|Gi ballen til den ene hele året # Når årsaken blir borte, blir også krangelen borte. # Hva kan de bli enige om én gang, så de slipper å krangle hver dag?
4 # Hva kan ha skjedd når en venn plutselig er sur på deg? # Noe annet kan være leit # Det er alltid din feil|Vennen vil aldri leke mer|Vennen er blitt slem # Folk kan være trøtte, sultne eller triste for noe du ikke vet om. Spør! # Har du vært sur for noe som ikke handlet om vennen din?
4 # To løser en krangel ved at den ene alltid gir seg. Hvorfor er det ikke så bra? # Den ene blir aldri hørt # Det går for fort|Det er mot loven|Da blir de for gode venner # En god løsning kjennes grei for begge. Ellers kommer krangelen ofte tilbake. # Hvordan er det å være den som alltid sier «ok»?
4 # Hvorfor bør en som megler ikke velge side? # Begge må kunne stole på megleren # Megleren vet ingenting|Det er kjedelig å velge|Den eldste har alltid rett # Hvis megleren holder med den ene, vil den andre ikke fortelle. # Hva tenker den andre hvis megleren tar parti?
5 # Naboer er uenige om et tre som skygger for sola. Hva har det til felles med en krangel om ei huske? # De vil ulike ting # Begge handler om å leke|Det er bare barn som krangler|Ingen kan løse noen av dem # Både store og små konflikter løses ved å lytte, finne ut hva hver trenger, og lete etter en løsning. # Hva vil den ene, og hva vil den andre?
5 # Klassen skal velge turmål. Halvparten vil til stranda, og halvparten til skogen. Hva er en løsning mange kan like? # Et vann i skogen # Ingen drar på tur i år|Den som roper høyest, velger|Bare halve klassen drar # En god løsning kan gi begge gruppene noe av det de ønsker seg. # Finnes det et sted som har litt av begge?
5 # To vil ha den samme appelsinen. Den ene vil ha saft, den andre vil ha skallet til kake. Hva lærer det oss? # Spør hvorfor før dere deler # Appelsiner lager alltid krangel|Del alltid i to med en gang|Den raskeste bør få den # Når de spør hvorfor, kan begge få alt de trenger: én får saften, og én får skallet. # Hvilken del av appelsinen trenger hver av dem?
5 # Hva gjør at en regel klassen har laget sammen, ofte virker best? # Alle har bestemt den # Den er skrevet med rødt|Den er veldig streng|Læreren har glemt den # Vi følger lettere en regel vi forstår og har vært med på å lage. # Hvordan er det å følge en regel du selv har vært med på?`);
const KOS = lesS(`1 # Alle er uenige av og til. # Gode venner er aldri uenige.
1 # Det er lurt å puste rolig når du er sint. # Det er lurt å slå når du er sint.
1 # Å lytte hjelper når dere er uenige. # Å rope høyest er den beste løsningen.
2 # Du kan hente en voksen når det blir for vanskelig. # Barn må alltid løse alle krangler alene.
2 # I et kompromiss får begge noe. # I et kompromiss får én alt.
2 # Det er greit å være sint, men ikke å slå. # Når du er sint, er det greit å slå.
3 # To kan oppleve det samme på ulike måter. # Det er alltid bare én som har opplevd noe.
3 # Mobbing er noe voksne må hjelpe med. # Mobbing er en vanlig krangel som går over av seg selv.
3 # En god unnskyldning sier hva du gjorde. # En god unnskyldning har alltid med et «men».
4 # En megler hører på begge. # En megler finner ut hvem som er slemmest.
4 # Det er lurt å finne ut hvorfor dere er uenige. # Det er lurt å la være å snakke om hvorfor.
4 # Du kan skifte mening når du får vite mer. # Det er svakt å skifte mening.
5 # Også land og voksne kan løse konflikter ved å snakke sammen. # Bare barn har konflikter.
5 # En konflikt kan føre til at vi finner en bedre løsning. # Alle konflikter ender med at vennskap tar slutt.
5 # En god løsning er grei for begge. # En god løsning er at den sterkeste får det slik han vil.`);
const KOT = lesT(`0 # spørre: «Hva skjedde?»
0 # ta en pause og puste
0 # lytte uten å avbryte
0 # si hvordan du har det
0 # foreslå en løsning
0 # si unnskyld for det du gjorde
0 # bytte på
0 # snakke med lav stemme
0 # be en voksen om å megle
1 # rope stygge ord
1 # ta med alle på sin side
1 # dytte
1 # ta opp gamle krangler
1 # sende sinte meldinger
1 # nekte å høre på
1 # le av den som er lei seg
1 # si «du gjør alltid sånn»
1 # true med å slutte å være venn`);
const KOO = {
  spm: (n, r) => spm(KOQ, n, r, "Hva gjør at begge kan få det bra?"), sant: (n, r) => sant(KOS, n, r, "Tenk på en gang du var uenig med noen."),
  sort: (n, r) => sort("Hva roer ned en krangel, og hva gjør den større?", ["Roer ned", "Gjør den større"], KOT, r, n > 2 ? 7 : 5, "Hvordan ville du ha svart hvis noen gjorde dette mot deg?"),
  losning: (n, r) => { const [a, b] = r.trekk(FOLK, 2), k = r.av(KON).map(x => x.replace(/\{A\}/g, a).replace(/\{B\}/g, b)); return { type: "valg", sp: `${k[0]} Hvilken løsning er god for begge?`, svar: k[1], feil: D(k[2]), hint: "Se etter en løsning der begge får noe.", losning: `**${pkt(k[1])}** Da blir både ${a} og ${b} hørt. I de andre forslagene taper minst én.` }; },
  vil: (n, r) => { const [a, b] = r.trekk(FOLK, 2), V = [["fotball", "hoppetau"], ["pannekaker", "suppe"], ["å dra til stranda", "å gå i skogen"], ["ei skummel bok", "ei morsom bok"], ["å bade", "å sykle"], ["blå maling", "grønn maling"], ["sjakk", "kortspill"], ["å bygge tårn", "å bygge bru"]], [x, y] = r.bland(r.av(V)); return { type: "valg", sp: "Les samtalen. Hva er de uenige om?", fig: F.chat([[a, `Jeg har så lyst på ${x}!`.replace("på å", "til å")], [b, `Vi valgte det i går. Jeg har lyst ${/^å /.test(y) ? "til" : "på"} ${y}.`], [a, "Hva om vi tar litt av begge?"]]), svar: `Om de velger ${x} eller ${y}`, feil: [`Om det egentlig er lov å velge ${x} i dag`, `Om ${a} og ${b} er gode venner eller ikke`, `Hvem som kom først i går og i dag`], hint: "Hva vil den ene, og hva vil den andre?", losning: `${a} vil ${/^å /.test(x) ? x.slice(2) : "ha " + x}, og ${b} vil ${/^å /.test(y) ? y.slice(2) : "ha " + y}. ${a} foreslår et **kompromiss**: litt av begge.` }; },
  jegord: (n, r) => { const k = r.av(JEGB), l = r.trekk(JEGB.filter(x => x !== k), 2); return { type: "valg", sp: "Hvilken setning gjør det lettest å bli venner igjen?", svar: `«${k[0]}»`, feil: [k, ...l].map(x => `«${x[1]}»`), hint: "Hvilken setning forteller hvordan du har det, uten å skylde på den andre?", losning: `«${k[0]}» sier hvordan du har det og hva det gjelder. Da er det lettere for den andre å lytte. Setninger som «${k[1]}» gjør at den andre vil svare igjen.` }; },
  jegsort: (n, r) => { const l = r.trekk(JEGB, 6); return { type: "sorter", sp: "Hvilke setninger hjelper, og hvilke skylder på den andre?", kurver: ["Forteller hvordan jeg har det", "Skylder på den andre"], ting: r.bland([...l.slice(0, 3).map(x => [x[0], 0]), ...l.slice(3).map(x => [x[1], 1])]), hint: "Se på det første ordet i setningen.", losning: `Disse forteller hvordan du har det: ${l.slice(0, 3).map(x => `«${x[0]}»`).join(" ")}` }; },
  rekke: (n, r) => { const [a, b] = r.trekk(FOLK, 2); return rekkeO("", [[`${a} og ${b} krangler. Sett det som løser krangelen, i riktig rekkefølge.`, ["Stoppe og puste", "Fortelle hva som skjedde, én om gangen", "Foreslå løsninger", "Velge en løsning begge liker", "Prøve løsningen"], "Man må roe seg før man kan snakke."], ["En elev skal megle mellom to andre. Sett det i riktig rekkefølge.", ["Si at begge skal få snakke", "Høre på den ene", "Høre på den andre", "Spørre hva de trenger", "Hjelpe dem å velge en løsning"], "Megleren begynner med reglene for praten."], [`Slik ble krangelen mellom ${a} og ${b} til. Sett det i riktig rekkefølge.`, [`${a} låner viskelæret til ${b} uten å spørre`, `${b} leter og blir sint`, `${b} roper til ${a}`, `${a} roper tilbake`, "Læreren ber dem ta en pause"], "Hva startet det hele?"], ["Du har gjort noe dumt mot en venn. Sett det i riktig rekkefølge.", ["Tenke på hva du gjorde", "Gå bort til vennen", "Si unnskyld for det du gjorde", "Spørre hvordan du kan gjøre det godt igjen"], "Tenk først."]], r); },
  hva: (n, r) => { const [a, b] = r.trekk(FOLK, 2), k = r.av([[`${a} og ${b} er uenige om reglene i kanonball.`, 0], [`${a} og ${b} vil ha den samme pennen.`, 0], [`Hver dag gjemmer noen skoene til ${a}.`, 1], [`Uke etter uke sier en gjeng stygge ting til ${b}.`, 1], [`${a} og ${b} krangler om hvem som var først i køen.`, 0], [`Hver gang ${b} kommer, går de andre sin vei og ler.`, 1], [`${a} ble sur fordi ${b} kom for sent i dag.`, 0], [`${a} får stygge meldinger fra de samme hver kveld.`, 1], [`${a} og ${b} er uenige om hvilken film klassen skal se.`, 0]]); return { type: "valg", sp: `${k[0]} Hva er dette?`, valg: ["En vanlig konflikt", "Mobbing", "Et kompromiss"], svar: k[1] ? "Mobbing" : "En vanlig konflikt", hint: "Skjer det én gang mellom to, eller om og om igjen mot den samme?", losning: k[1] ? "Dette skjer om og om igjen mot den samme. Det er **mobbing**. Den som blir utsatt, har ikke skylden, og voksne på skolen skal stoppe det." : "Dette er en **vanlig konflikt**. To er uenige om noe, og de kan ofte finne en løsning sammen." }; }
};
ferdighet({
  id: "sf3-konflikt", fag: "samfunn", trinn: 3, kap: "Sammen med andre", navn: "Løse en konflikt", ikon: "🕊️", om: "Lytte, forstå og finne en løsning.",
  forklar: () => [
    { t: "En **konflikt** er når noen er uenige, og det blir vanskelig mellom dem. Det skjer med alle, også med gode venner.", f: F.chat([["Amir", "Jeg vil ha huska!"], ["Ella", "Nei, jeg var først!"]]) },
    { t: "Slik kan dere løse den:", f: F.flyt(["Stopp og pust rolig", "Fortell én om gangen", "Lytt til den andre", "Finn en løsning begge liker"], { farger: ["rod", "bla", "bla", "gronn"] }) },
    { t: "Si **«jeg»** når du forteller. «Jeg ble lei meg da du gikk» er lettere å høre på enn «Du er dum».", f: F.chat([["Ella", "Jeg ble lei meg da du tok huska."], ["Amir", "Unnskyld. Jeg så ikke at du ventet."]]) },
    { t: "Et **kompromiss** er en løsning der begge gir litt og får litt. Dere kan bytte på, dele, eller finne på noe helt nytt.", f: kort([["🔁", "bytte på"], ["🍕", "dele"], ["💡", "noe nytt"]]) },
    { t: "En konflikt er ikke det samme som **mobbing**. Mobbing er når noen blir plaget om og om igjen. Da har den som blir plaget, aldri skylden, og de voksne skal stoppe det." },
    { t: "Får dere det ikke til selv? Hent en voksen. Det er lurt, ikke sladring.", f: kort([["🧑‍🏫", "voksen hjelper"], "→", ["🤝", "enige"]]) }
  ],
  oppgave: (n, r) => KOO[r.av({ 1: ["spm", "sort", "sort", "losning", "sant"], 2: ["losning", "losning", "sort", "spm", "vil", "sant"], 3: ["jegord", "jegord", "hva", "vil", "spm", "sant", "losning"], 4: ["rekke", "rekke", "jegsort", "spm", "hva", "sant"], 5: ["spm", "jegsort", "rekke", "losning", "sant", "hva"] }[n])](n, r)
});

/* ============================== 13. KROPPEN ER DIN ============================== */
// Rolig og uten detaljer. Oppgavene spør om hva som er sant, hvem som kan hjelpe og hvem som har ansvaret, aldri om hva et barn «burde» gjort.
const HJELP = ["en voksen du stoler på", "læreren din", "helsesykepleieren på skolen", "Alarmtelefonen for barn og unge, 116 111", "bestemor eller en tante du er trygg på", "trener eller SFO-leder du er trygg på"];
const KRO = {
  hem: lesT(`0 # hva mamma får i bursdagsgave
0 # at klassen planlegger en fest for læreren
0 # hvor du har gjemt en tegning til pappa
0 # at bestefar skal få en kake i morgen
0 # et trylletriks
0 # hva dere skal kle dere ut som
1 # noe som gir deg vondt i magen
1 # at noen har gjort deg vondt
1 # noe en voksen sier at du aldri må fortelle
1 # at noen har tatt på deg på en måte du ikke liker
1 # noe som gjør deg redd
1 # at noen truer en venn av deg`),
  ansvar: R(`Hvem har ansvaret for at barn er trygge? # De voksne
Hvem har skylden hvis noen gjør et barn vondt? # Den som gjorde det
Hvem har ansvaret hvis en voksen bryter reglene for kroppen din? # Den voksne
Hvem skal hjelpe når et barn forteller noe vanskelig? # Den voksne som får vite det`)
};
const KRQ = lesQ(`1 # Hvem bestemmer over kroppen din? # Jeg # Den som er størst|Den som spør først|Vennene mine # Kroppen din er din. Du bestemmer om du vil ha en klem. # Hvem er det som bor i kroppen din?
1 # En venn vil gi deg en klem, og du har ikke lyst. Hva har du lov til? # Å si nei # Bare å si ja|Bare å være stille|Ingenting # Du har alltid lov til å si nei til klemmer, også til folk du er glad i. Dere kan vinke i stedet. # Du bestemmer selv hvem du vil være nær.
1 # Hva heter de delene av kroppen som badetøyet dekker? # Private deler # Felles deler|Åpne deler|Vanlige deler # De er private. Det betyr at andre ikke skal se på dem eller ta på dem uten en god grunn. # Ordet betyr at det er ditt eget.
1 # Hvilket telefonnummer har Alarmtelefonen for barn og unge? # 116 111 # 110|113|180 # Alarmtelefonen 116 111 er gratis og åpen hele døgnet. Der svarer voksne som er vant til å hjelpe barn. # Nummeret er tre sifre, og så tre sifre til.
2 # Når kan det være greit at legen ser på de private delene dine? # Når det er for helsa di, og en trygg voksen er med # Når som helst|Når ingen vet det|Når du ikke har lyst # Legen skal forklare hvorfor, og du kan spørre og si fra om noe er rart. # Tenk på hvem du vil ha med deg til legen.
2 # Hva er en god overraskelse? # Noe som blir fortalt snart og gjør noen glad # Noe du aldri kan fortelle|Noe som gjør deg redd|Noe en voksen truer deg med # En bursdagsgave er hemmelig bare til bursdagen. Vonde hemmeligheter skal vi ikke bære alene. # Tenk på en bursdagsgave.
2 # Koster det penger å ringe Alarmtelefonen 116 111? # Nei, det er gratis # Ja, hundre kroner|Bare om natta|Bare for voksne # Det er gratis, og du trenger ikke å si hva du heter. # Alle barn skal kunne ringe, også uten penger.
2 # Hvem er helsesykepleieren? # En på skolen som kan hjelpe og lytte # En som retter prøver|En som kjører buss|En som selger medisin # Helsesykepleieren snakker med barn om kropp, følelser og ting som er vanskelige. # Ordet begynner på «helse».
3 # Hva er vold? # Å skade eller skremme noen med vilje # Å være uenig|Å snuble i noen|Å vinne et spill # Vold er alltid galt, også hjemme. Det er forbudt ved lov å slå barn i Norge. # Er det et uhell eller noe man gjør for å skade?
3 # Hva er et seksuelt overgrep mot et barn? # Når noen bryter grensene for de private delene # Når noen gir en klem du ønsket deg|Når legen undersøker deg og forklarer hvorfor|Når noen er uenig med deg # Det er når noen tar på eller vil se de private delene uten god grunn, eller vil at barnet skal gjøre det med dem. Det er alltid forbudt, og barnet har aldri skylden. # Det handler om grensene for kroppen.
3 # Hva sier loven i Norge om å slå barn? # Det er forbudt # Det er lov hjemme|Det er lov når barnet er sint|Det er lov for besteforeldre # Ingen har lov til å slå barn, heller ikke foreldre. # Er det lov eller ikke lov å skade andre?
3 # Hvorfor er det lov å fortelle en vond hemmelighet? # Barn skal ikke bære den alene # For da blir den borte med en gang|For da får noen andre skylden|Det er ikke lov å fortelle den # Når en trygg voksen får vite det, kan den voksne hjelpe. # Hvem kan hjelpe hvis ingen vet?
4 # Hvorfor kan det være vanskelig å fortelle om noe vondt? # Mange er redde, flaue eller har lovet å tie # Fordi det er barnets feil|Fordi det ikke angår noen|Fordi det er forbudt å fortelle # Det er vanlig å synes det er vanskelig. Det er aldri for sent å fortelle, og du kan også skrive eller tegne det. # Det er ikke barnets feil at det er vanskelig.
4 # En voksen sier: «Det var din feil.» Kan det være sant når en voksen har gjort noe galt mot et barn? # Nei, det er aldri barnets feil # Ja, hvis barnet var stille|Ja, hvis barnet er stort|Ja, av og til # Den voksne har alltid ansvaret. Det gjelder også hvis barnet ikke sa nei. # Hvem har ansvaret: den voksne eller barnet?
4 # Den første voksne et barn forteller det til, forstår ikke. Hva er sant da? # En annen voksen kan hjelpe # Da finnes det ingen hjelp|Da er det barnets feil|Da må det være hemmelig # Det finnes alltid flere voksne: læreren, helsesykepleieren, noen i familien, eller Alarmtelefonen 116 111. # Finnes det flere voksne enn én?
4 # Hvorfor har skolen en helsesykepleier som barn kan snakke med alene? # Alle barn kan trenge en trygg voksen # For å gi karakterer|For å passe på maten|For å skrive ut bøker # Noen ting er lettere å snakke om med en som er vant til å lytte. # Hvem er skolen til for?
5 # I en film sier en voksen til et barn: «Dette må du aldri fortelle.» Barnet får vondt i magen. Hva er dette? # En vond hemmelighet # En god overraskelse|En vanlig lek|En bursdagsplan # Magen kan si fra når noe er galt. Vonde hemmeligheter skal ikke barn bære alene. En trygg voksen kan hjelpe. # Hvordan kjennes det i magen til barnet?
5 # Hvorfor er det en regel at voksne på skolen må si fra videre når de er redde for et barn? # For at barnet skal få hjelp # For at alle skal snakke om det|For at barnet skal få straff|For at læreren skal slippe ansvaret # Loven sier at voksne som jobber med barn, skal sørge for at de får hjelp. # Hvem skal regelen passe på?
5 # Hva er forskjellen på en klem du vil ha og en du ikke vil ha? # Du har sagt ja til den ene # Den ene er lengre|Det er ingen forskjell|Den ene er om vinteren # Det er ditt ja som gjør at det er greit. Du kan også ombestemme deg. # Hvem har bestemt at det skal bli en klem?
5 # Hvordan kan vi vite at det er greit for en annen å bli kilt? # Spørre og stoppe når den andre sier stopp # Fortsette når den andre sier stopp|Regne med at alle liker det|Spørre en tredje person # Kroppen til en annen bestemmer den andre over. Latter betyr ikke alltid ja. # Kan du vite det uten å høre hva den andre sier?`);
const KRS = lesS(`1 # Kroppen min er min. # Andre bestemmer over kroppen min.
1 # Jeg har lov til å si nei til en klem. # Jeg må alltid ta imot klemmer.
1 # Jeg kan snakke med en trygg voksen om alt. # Noen ting må jeg aldri snakke med voksne om.
2 # Andre skal ikke se på de private delene mine uten god grunn. # Alle har lov til å se de private delene mine.
2 # Vonde hemmeligheter kan jeg fortelle til en trygg voksen. # Vonde hemmeligheter må jeg holde for meg selv.
2 # Barn kan ringe Alarmtelefonen 116 111 gratis. # Bare voksne har lov til å ringe 116 111.
3 # Det er forbudt å slå barn i Norge. # Foreldre har lov til å slå barna sine.
3 # Et barn har aldri skylden når en voksen gjør noe galt. # Det kan være barnets feil når en voksen gjør noe galt.
3 # Man kan ombestemme seg og si stopp. # Har man sagt ja én gang, må man alltid si ja.
4 # Det er aldri for sent å fortelle om noe vondt. # Etter en uke er det for sent å fortelle om noe vondt.
4 # Forstår ikke den første voksne, kan en annen hjelpe. # Finnes det én som ikke forstår, finnes det ingen hjelp.
4 # Også folk man kjenner og liker, kan gjøre noe galt. # Bare fremmede kan gjøre noe galt.
5 # Voksne som jobber med barn, skal sørge for at de får hjelp. # Lærere må holde det hemmelig når et barn har det vondt.
5 # Du må også respektere grensene til andre. # Grenser gjelder bare for deg selv.
5 # Stillhet er ikke det samme som ja. # Den som er stille, har alltid sagt ja.`);
const KRF = R(`1 # Kroppen min er [min|din|felles]. Jeg kan si [nei|hei|alltid ja] hvis jeg ikke vil ha en klem. # Du bestemmer over kroppen din.
1 # Delene som badetøyet dekker, er [private|felles|åpne]. # Andre skal ikke se på dem eller ta på dem uten god grunn.
2 # En vond hemmelighet kan jeg fortelle til en [trygg voksen|fremmed på nettet|app på mobilen]. # Da er du ikke alene om det.
2 # Alarmtelefonen for barn og unge har nummeret [116 111|113|110]. Det er [gratis|dyrt] å ringe. # Den er åpen hele døgnet.
3 # Å slå barn er [forbudt|lov] i Norge. Det er [aldri|alltid|noen ganger] barnets feil. # Den som gjør det, har skylden.
3 # Hvis noen sier stopp, skal vi [stoppe|fortsette|le]. # Det gjelder i lek også.
4 # Har noen gjort noe vondt mot et barn, er det [aldri|alltid] for sent å fortelle det. En trygg [voksen|maskin] kan hjelpe. # Det går an å skrive eller tegne det også.
5 # Vi viser respekt når vi [spør først|tar det vi vil|bestemmer for andre] og [godtar svaret|blir sure|spør ti ganger til]. # Et nei er et godt svar å få, for da vet du hva den andre vil.`);
const KRH = "Husk: Kroppen din er din, og voksne har ansvaret for å passe på.";
const KRO_ = {
  spm: (n, r) => spm(KRQ, n, r, KRH), sant: (n, r) => sant(KRS, n, r, KRH), fyll: (n, r) => fyllO(KRF, n, r, "Prøv ordene i setningen. Hvilket gir mening?"),
  hem: (n, r) => sort("Hvilke er gode overraskelser, og hvilke skal en trygg voksen få vite om?", ["God overraskelse", "Fortell det til en voksen"], KRO.hem, r, n > 2 ? 6 : 5, "Blir noen glade når det kommer fram, eller gir det vondt i magen?"),
  hvem: (n, r) => { const T0 = [...HJELP.map(x => [x, 0]), ...["en ukjent på nettet", "en fremmed i et spill", "en app som svarer på spørsmål", "en du ikke kjenner på bussen"].map(x => [x, 1])], a = r.trekk(T0.filter(x => !x[1]), 3), b = r.trekk(T0.filter(x => x[1]), 2); return { type: "flervalg", sp: "Hvem kan **hjelpe** når noe er vanskelig eller vondt?", riktige: a.map(x => stor1(x[0])), feil: b.map(x => stor1(x[0])), hint: "Tenk på voksne som har ansvar for barn.", losning: `Disse kan hjelpe: ${og(a.map(x => x[0]))}. Fremmede på nettet vet du ikke hvem er, og en app kan ikke passe på deg.` }; },
  grense: (n, r) => { const [a, b] = r.trekk(FOLK, 2), k = r.av([[`${a} vil kile ${b}. ${b} sier: «Stopp!»`, `Stoppe med en gang`, ["Kile litt til", "Le og fortsette", "Si at det bare er lek"], "Stopp betyr stopp, også i lek."], [`${a} vil holde ${b} i hånda. ${b} trekker hånda til seg.`, "La være å holde", ["Holde hardere", "Bli sur på " + b, "Prøve med begge hender"], "Kroppen kan si nei uten ord."], [`${a} vil låne bort en klem, men ${b} vil heller vinke.`.replace("låne bort", "gi"), "Vinke tilbake", ["Klemme likevel", "Si at vinking er teit", "Aldri hilse mer"], "Det finnes mange måter å hilse på."], [`${a} og ${b} leker bryting. ${b} sier at det gjør vondt.`, "Slutte og spørre hvordan det går", ["Holde fast til det er avgjort", "Si at det ikke er vondt", "Hente flere som holder"], "Når det gjør vondt, er det ikke lek lenger."], [`${a} vil gå inn på badet, men ${b} er der og skifter.`, "Vente utenfor", ["Åpne døra litt", "Gå rett inn", "Rope at alle kan se"], "Alle har rett til å være i fred når de skifter."], [`${a} vil ta bilde i garderoben, og ${b} skifter klær der.`, "Legge bort kameraet", ["Ta bildet fort", "Ta bildet og slette det etterpå", "Be " + b + " snu seg"], "I garderoben tar vi aldri bilder."]]); return { type: "valg", sp: `${k[0]} Hva er å vise respekt?`, svar: k[1], feil: k[2], hint: `Hva vil ${b}?`, losning: `${pkt(k[1])} ${k[3]} Vi bestemmer over vår egen kropp, og andre bestemmer over sin.` }; },
  ansvar: (n, r) => { const k = r.av(KRO.ansvar); return { type: "valg", sp: k[0], svar: k[1], feil: r.trekk(["Barnet", "Vennene til barnet", "Klassen", "Ingen"], 3), hint: "Er det barn eller voksne som skal passe på?", losning: `**${k[1]}**. Et barn har aldri skylden når noen gjør det vondt. En trygg voksen, helsesykepleieren eller Alarmtelefonen 116 111 kan hjelpe.` }; },
  par: (n, r) => parO("Hva hører sammen?", R(`Alarmtelefonen # 116 111
politiet når det haster # 112
helsesykepleier # hjelper barn på skolen
private deler # det badetøyet dekker
en grense # her sier jeg stopp
god overraskelse # gjør noen glade snart
vond hemmelighet # gir vondt i magen`), r, n > 2 ? 5 : 4, "Begynn med det du er sikrest på.")
};
ferdighet({
  id: "sf3-kropp", fag: "samfunn", trinn: 3, kap: "Sammen med andre", navn: "Kroppen er din", ikon: "🙋", om: "Grenser, hemmeligheter og hvem som kan hjelpe.",
  forklar: () => [
    { t: "Kroppen din er **din**. Du bestemmer om du vil ha en klem, holde i hånda eller bli kilt. Du har lov til å si nei, også til folk du er glad i.", f: kort([["👋", "vinke"], ["✋", "si stopp"], ["🤗", "klem hvis jeg vil"]]) },
    { t: "Delene som badetøyet dekker, er **private**. Andre skal ikke se på dem eller ta på dem. Noen ganger må legen hjelpe deg. Da skal du få vite hvorfor, og en trygg voksen kan være med." },
    { t: "En **god overraskelse** blir fortalt snart, og noen blir glade. En **vond hemmelighet** gir vondt i magen. Den skal du ikke bære alene.", f: kort([["🎁", "overraskelse"], ["😟", "vondt i magen"]]) },
    { t: "**Vold** er å skade eller skremme noen med vilje. Et **overgrep** er når noen bryter grensene for de private delene til et barn. Begge deler er forbudt, og det er **aldri** barnets feil." },
    { t: "Det finnes alltid noen som kan hjelpe: en trygg voksen, læreren, helsesykepleieren eller Alarmtelefonen for barn og unge på **116 111**. Den er gratis og åpen hele døgnet.", f: kort([["🧑", "trygg voksen"], ["🏫", "skolen"], ["☎️", "116 111"]]) },
    { t: "Det er lov å fortelle det litt og litt, eller å skrive det på en lapp. Det er aldri for sent, og det går an å få det bra igjen." }
  ],
  oppgave: (n, r) => KRO_[r.av({ 1: ["spm", "sant", "sant", "hvem", "grense", "fyll"], 2: ["hem", "hem", "hvem", "spm", "sant", "fyll", "grense"], 3: ["sant", "sant", "hem", "spm", "ansvar", "par", "fyll", "grense"], 4: ["spm", "sant", "sant", "hvem", "par", "hem", "fyll"], 5: ["spm", "spm", "sant", "sant", "grense", "hem", "fyll"] }[n])](n, r)
});

/* ============================== 14. RETTIGHETER ============================== */
const RET = R(`gå på skole # 📚 # Alle barn har rett til å lære. I Norge er skolen gratis. # Barna i et område må jobbe hele dagen og får ikke lære å lese.
leke og hvile # ⚽ # Barn har rett til fritid, lek og hvile. # Et barn har så mange oppgaver at det aldri er tid til å leke.
si sin mening og bli hørt # 🗣️ # Barn skal få si hva de mener når voksne bestemmer noe som gjelder dem. # Foreldrene skal flytte, og ingen har spurt barnet hva det synes.
få hjelp når man er syk # 🩺 # Barn har rett til å komme til lege og få hjelp. # Et barn har hatt feber lenge, men får ikke komme til lege.
være trygg mot vold # 🛡️ # Ingen har lov til å slå eller skade barn. # Et barn blir slått hjemme.
ha et navn og et land # 📛 # Alle barn har rett til et navn og til å høre til et land. # Et barn er født, men ingen har skrevet det inn noe sted.
ha et privatliv # 🔒 # Barn har rett til å ha dagbok og brev i fred. # Noen leser dagboka til et barn uten lov.
ha kontakt med foreldrene sine # 👪 # Barn har rett til å ha kontakt med begge foreldrene når det er trygt. # Et barn savner pappa, og ingen hjelper dem å møtes.
tro på det man vil # 🕯️ # Barn har rett til å ha sin egen tro, sammen med familien. # Et barn blir ledd av fordi familien feirer id.
bruke sitt eget språk # 💬 # Barn som hører til en minoritet eller et urfolk, har rett til språket og kulturen sin. # Et samisk barn får ikke lov til å snakke samisk med vennene sine.
få nok mat og et sted å bo # 🏠 # Barn har rett til å ha det de trenger for å vokse og ha det bra. # En familie mangler mat og et varmt sted å bo.
få ekstra hjelp ved funksjonshemning # ♿ # Barn med funksjonshemning har rett til hjelp så de kan være med. # En elev i rullestol kommer ikke inn på biblioteket, for det er bare trapp.`).map(([k, e, h, s]) => ({ k, e, h, s }));
const ONSK = "å få mobil|å slippe leksene|å få is hver dag|å vinne alle spill|å være oppe hele natta|å få godteri til frokost|å bestemme over søsken|å få en hest|å alltid være først i køen".split("|");
const REQ = lesQ(`1 # Hva heter reglene om hvilke rettigheter alle barn har? # Barnekonvensjonen # Barnebokklubben|Trafikkreglene|Grunnskolen # Barnekonvensjonen er en avtale mellom nesten alle land i verden. # En konvensjon er en avtale mellom land.
1 # Hvem gjelder barnekonvensjonen for? # Alle barn # Bare norske barn|Bare snille barn|Bare de som går på skole # Alle barn har de samme rettighetene, uansett hvor de bor eller hvem de er. # Er det noen barn som ikke er med?
1 # Hvor gammel er du når du ikke lenger er barn etter barnekonvensjonen? # 18 år # 10 år|13 år|25 år # Alle under 18 år regnes som barn. # Det er da du får stemme ved valg.
1 # Hva er en rettighet? # Noe du har krav på # Noe du kan vinne|Noe du må kjøpe|Noe bare voksne har # En rettighet skal du ha uten å gjøre deg fortjent til den. # Må du gjøre deg fortjent til det?
2 # Hvem laget barnekonvensjonen? # FN # Skolen din|Kongen|Et bokforlag # FN er en organisasjon der nesten alle land i verden samarbeider. Avtalen ble vedtatt i 1989. # Mange land er med der. Forkortelsen har to bokstaver.
2 # Hvem i Norge har som jobb å passe på at barns rettigheter blir fulgt? # Barneombudet # Brannvesenet|Værvarselet|Postbudet # Barneombudet snakker med barn og sier fra til dem som bestemmer. # Ordet begynner på «barne».
2 # Hva er forskjellen på en rettighet og et ønske? # En rettighet skal alle barn ha # Ønsker er viktigere|Rettigheter koster penger|Det er det samme # Det er fint å ønske seg en sykkel. Men mat, skole og trygghet er noe alle barn har rett til. # Hva må alle ha, og hva er bare fint å ha?
2 # Kan noen miste rettighetene sine fordi de har gjort noe dumt? # Nei, aldri # Ja, hvis de er slemme|Ja, i en uke|Bare om sommeren # Rettighetene er der alltid. Man kan få en konsekvens, men man mister ikke rettighetene. # Hører rettighetene til noen barn eller til alle, hele tida?
3 # Hvorfor finnes barnekonvensjonen? # Barn trenger ekstra vern # Voksne kjeder seg|Barn skal bestemme alt|Det var plass i boka # Barn er mindre enn voksne og bestemmer ikke så mye. Derfor trenger de regler som passer på dem. # Hvorfor trenger barn hjelp til ting voksne klarer selv?
3 # Barn har rett til å bli hørt. Betyr det at barn bestemmer alt? # Nei, men de voksne skal lytte # Ja, alltid|Ja, etter klokka åtte|Nei, de skal være stille # Voksne har ansvaret. Men før de bestemmer noe viktig om barn, skal de høre hva barna mener. # Er å bli hørt det samme som å bestemme?
3 # Hva betyr «barnets beste»? # At voksne tenker på hva som er bra for barnet # At barnet skal ha de dyreste tingene|At ett barn er best|At barnet alltid vinner # Når noe skal bestemmes om et barn, skal voksne spørre seg hva som er best for barnet. # Hvem skal de voksne tenke på når de velger?
3 # Hva har alle som har en rettighet, også ansvar for? # Å respektere rettighetene til andre # Å betale for dem|Å gjemme dem bort|Å lære dem utenat # Du har rett til å si din mening. Da må de andre få si sin også. # Hvis du har rett til noe, hva har de andre da?
4 # En klasse får aldri lov til å si hva den mener om skolegården. Hvilken rettighet handler det om? # Retten til å bli hørt # Retten til mat|Retten til navn|Retten til å bli frisk # Skolegården gjelder elevene. Da skal de få si hva de mener, for eksempel gjennom elevrådet. # Hva er det klassen ikke får gjøre?
4 # Hvorfor er retten til skole så viktig for de andre rettighetene? # Den som kan lese, kan lære mer om dem # Skolen har fine bygg|Skolen er den eneste rettigheten|Da slipper barn å leke # Når vi kan lese og skrive, er det lettere å si fra og ta vare på seg selv. # Hva kan du gjøre når du kan lese?
4 # Noen land har skrevet under, men barn der får likevel ikke gå på skole. Hva viser det? # Å love er ikke nok # Avtalen er borte|Barna vil ikke lære|Skole er ikke viktig # Landene må også gjøre det de har lovet. FN spør dem jevnlig om hvordan det går. # Hva mangler når noen har lovet noe, men ikke gjør det?
4 # Hvorfor gjelder de samme rettighetene for barn på flukt? # Barn er barn uansett hvor de er # Fordi de er flere|Fordi de reiser langt|De gjelder ikke dem # Barnekonvensjonen sier at ingen barn skal behandles dårligere på grunn av hvem de er eller hvor de kommer fra. # Slutter man å være barn når man reiser?
5 # Elevrådet vil ha ei rampe ved trappa, så alle kommer inn. Hvilken rettighet bruker de? # Retten til å være med for alle # Retten til å være sterk|Retten til å ha det morsomt alene|Retten til å bygge hus # Barn med funksjonshemning har rett til å delta som alle andre. Elevrådet bruker også retten til å si sin mening. # Hvem kan ikke bruke trappa?
5 # To rettigheter kan krasje. En vil spille høy musikk, og en trenger å hvile. Hva må de gjøre? # Finne en løsning der begge får litt # La den som roper, vinne|Slutte med rettigheter|Kjøpe en større stereo # Rettighetene til én stopper der de går ut over en annen. # Må én tape, eller kan begge få noe?
5 # Hva ville vært mest rettferdig: å gi alle elever den samme stolen, eller en stol som passer? # En stol som passer # Den samme stolen til alle|Ingen stoler|Den største til den eldste # Rettferdig er ikke alltid helt likt. Alle har rett til det de trenger for å lære. # Er alle elever like høye?
5 # Hvordan kan et barn i 3. klasse være med på å forsvare rettigheter? # Si fra når noe er urettferdig # Vente til det er voksent|Lage en egen lov alene|La være å bry seg # Også barn kan si fra, være med i elevrådet, skrive til Barneombudet eller hjelpe en medelev. # Hva kan du gjøre allerede nå?`);
const RES = lesS(`1 # Alle barn har rett til å gå på skole. # Bare gutter har rett til å gå på skole.
1 # Barn har rett til å leke. # Lek er bare for barn under fem år.
1 # Rettighetene gjelder for alle barn. # Rettighetene gjelder bare for barn i Norge.
2 # Barn har rett til å si hva de mener. # Barn har ikke lov til å mene noe.
2 # Barneombudet passer på rettighetene til barn. # Barneombudet bestemmer hva barn skal ha til middag.
2 # Barnekonvensjonen er laget av FN. # Barnekonvensjonen er laget av en lekebutikk.
3 # Du er barn etter barnekonvensjonen til du er 18 år. # Du er barn etter barnekonvensjonen til du er 12 år.
3 # Voksne skal tenke på hva som er best for barnet. # Voksne trenger ikke å tenke på hva barn trenger.
3 # Barn har rett til hjelp når de er syke. # Barn må vente til de er voksne for å få hjelp av lege.
4 # Du kan ikke miste rettighetene dine. # Du mister rettighetene dine hvis du gjør noe dumt.
4 # Barn på flukt har de samme rettighetene. # Barn på flukt har ingen rettigheter.
4 # Land må gjøre det de har lovet i avtalen. # Det holder at et land skriver under.
5 # Noen trenger mer hjelp enn andre for å få det rettferdig. # Rettferdig betyr alltid at alle får akkurat det samme.
5 # Min rett stopper der den går ut over din. # Min rett er alltid viktigere enn din.
5 # Barn kan være med på å si fra om urett. # Bare voksne kan si fra om urett.`);
const REH = "Hva trenger alle barn i verden for å ha det trygt og godt?";
const REO = {
  spm: (n, r) => spm(REQ, n, r, REH), sant: (n, r) => sant(RES, n, r, REH),
  bilde: (n, r) => { const k = r.av(RET), l = r.trekk(RET.filter(x => x !== k && !(/vold/.test(x.k) && /syk/.test(k.k))), 3); return { type: "valg", sp: "Hvilken rettighet passer til bildet?", fig: em(k.e, 70), svar: `Retten til å ${k.k}`, feil: l.map(x => `Retten til å ${x.k}`), hint: "Hva ser du på bildet, og hva brukes det til?", losning: `**Retten til å ${k.k}.** ${k.h}` }; },
  sorter: (n, r) => { const a = r.trekk(RET, 3), b = r.trekk(ONSK, n > 2 ? 4 : 3); return { type: "sorter", sp: "Er det en rettighet eller et ønske?", kurver: ["Rettighet", "Ønske"], ting: r.bland([...a.map(x => ["å " + x.k, 0]), ...b.map(x => [x, 1])]), hint: "Er det noe alle barn i verden må ha for å ha det bra?", losning: `**Rettigheter:** ${a.map(x => "å " + x.k).join("; ")}.\n**Ønsker:** ${og(b)}.` }; },
  brudd: (n, r) => { const k = r.av(RET), l = r.trekk(RET.filter(x => x !== k && !(k.k.startsWith("gå på") && x.k.startsWith("leke")) && !(k.k.startsWith("tro") && x.k.startsWith("bruke")) && !(k.k.startsWith("bruke") && /mening/.test(x.k))), 3); return { type: "valg", sp: `${k.s} Hvilken rettighet handler det om?`, svar: `Retten til å ${k.k}`, feil: l.map(x => `Retten til å ${x.k}`), hint: "Hva er det barnet mangler?", losning: `**Retten til å ${k.k}.** ${k.h}${/vold/.test(k.k) ? " En trygg voksen, helsesykepleieren eller Alarmtelefonen 116 111 kan hjelpe." : ""}` }; },
  par: (n, r) => { const l = r.trekk(RET.filter(x => x.k.length < 32), n > 2 ? 4 : 3); return { type: "par", sp: "Finn rettigheten som passer.", par: l.map(x => [{ f: em(x.e, 48) }, `å ${x.k}`]), hint: "Se hva bildet viser, og les rettighetene rolig.", losning: l.map(x => `Å ${x.k}: ${x.h}`).join("\n") }; },
  tiltak: (n, r) => { const T0 = R(`gå på skole # Landet bygger flere skoler
leke og hvile # Kommunen lager en lekeplass
si sin mening og bli hørt # Skolen starter et elevråd
få hjelp når man er syk # Det kommer en ny helsestasjon
ha et privatliv # Skolen låser skapene med elevmappene
bruke sitt eget språk # Skolen kjøper bøker på samisk
få ekstra hjelp ved funksjonshemning # Biblioteket får heis
få nok mat og et sted å bo # Familien får hjelp til mat og bolig`), k = r.av(T0), l = r.trekk(T0.filter(x => x !== k), 3), snu = r.sjanse(.5); return { type: "valg", sp: snu ? `${k[1]}. Hvilken rettighet hjelper det barna å få?` : `Hvilket tiltak hjelper barn å få retten til å **${k[0]}**?`, svar: snu ? `Retten til å ${k[0]}` : k[1], feil: l.map(x => snu ? `Retten til å ${x[0]}` : x[1]), hint: "Hva blir lettere for barna når dette skjer?", losning: `${k[1]}. Da får flere barn retten til å **${k[0]}**.` }; },
  rekke: (n, r) => rekkeO("", [["Slik ble barnekonvensjonen norsk lov. Sett det i riktig rekkefølge.", ["Mange barn i verden har det vondt", "Landene i FN lager en avtale", "Norge skriver under og godkjenner avtalen", "Avtalen blir en del av norsk lov"], "Et problem kommer før en avtale."], ["Elevrådet vil ha ei ny huske. Sett det i riktig rekkefølge.", ["Elevene snakker om det i klassen", "Elevrådet skriver et forslag", "Rektor leser forslaget", "Skolen bestemmer seg", "Huska blir satt opp"], "Hva må gjøres før rektor kan si ja?"], ["En i klassen kommer ikke inn på biblioteket med rullestol. Sett det i riktig rekkefølge.", ["Klassen ser at det er trapp uten rampe", "De skriver til kommunen", "Kommunen lager en plan", "Rampen blir bygd", "Alle kan låne bøker"], "Først må noen oppdage problemet."]], r)
};
ferdighet({
  id: "sf3-rettigheter", fag: "samfunn", trinn: 3, kap: "Sammen med andre", navn: "Barns rettigheter", ikon: "🧒", om: "Det alle barn i verden har krav på.",
  forklar: () => [
    { t: "En **rettighet** er noe du har krav på. Du trenger ikke å gjøre deg fortjent til den, og ingen kan ta den fra deg.", f: kort([["📚", "skole"], ["⚽", "lek"], ["🩺", "lege"]]) },
    { t: "I 1989 laget landene i FN en avtale om barns rettigheter. Den heter **barnekonvensjonen** og gjelder for alle under 18 år.", f: F.flyt(["Landene i FN blir enige", "Norge sier ja", "Avtalen blir norsk lov", "Rettighetene gjelder deg"], { farger: ["bla", "rod", "lilla", "gronn"] }) },
    { t: "Hvorfor trengs den? Barn er mindre enn voksne og bestemmer ikke så mye. Derfor trenger barn **ekstra vern**." },
    { t: "En rettighet er ikke det samme som et **ønske**. Alle barn har rett til mat, skole og trygghet. En ny mobil er et ønske.", f: F.tabell([["Rettighet", "Ønske"], ["gå på skole", "få mobil"], ["være trygg", "få en hest"], ["bli hørt", "slippe lekser"]]) },
    { t: "Barn har rett til å **bli hørt**. Det betyr ikke at barn bestemmer alt, men at voksne skal lytte før de bestemmer.", f: F.chat([["Lærer", "Hva synes dere om skolegården?"], ["Mina", "Vi trenger et sted å sitte i ro."], ["Lærer", "Det tar jeg med til rektor."]]) },
    { t: "Får ikke du eller en venn det dere har rett til? Si det til en voksen. **Barneombudet** passer på rettighetene til alle barn i Norge." }
  ],
  oppgave: (n, r) => REO[r.av({ 1: ["bilde", "bilde", "sorter", "spm", "par", "sant"], 2: ["sorter", "sorter", "par", "bilde", "spm", "sant"], 3: ["brudd", "brudd", "spm", "sorter", "sant", "par"], 4: ["brudd", "tiltak", "tiltak", "spm", "sant", "rekke"], 5: ["tiltak", "spm", "spm", "sant", "rekke", "brudd"] }[n])](n, r)
});

/* ============================== 15. KOMMUNEN ============================== */
const INST = R(`skolen # 🏫 # lærer barn å lese, skrive og regne # Et barn skal begynne i første klasse. # Mange barn ville ikke ha lært å lese.
biblioteket # 📚 # låner ut bøker gratis til alle # Du vil lese ei ny bok uten å kjøpe den. # Bare de som har råd til bøker, ville hatt noe å lese.
brannvesenet # 🚒 # slukker branner og redder folk # Det brenner i et hus. # Ingen ville ha kommet for å slukke når det brant.
helsestasjonen # 🩺 # passer på helsa til små barn # En baby skal måles, veies og få vaksine. # Små barn kunne ha blitt syke uten at noen oppdaget det.
sykehjemmet # 👵 # tar seg av eldre som trenger mye hjelp # Oldemor klarer ikke å bo alene lenger. # Gamle og syke ville ha vært alene uten hjelp.
barnehagen # 🧸 # passer på de minste mens foreldrene er på jobb # Lillebror er to år, og pappa skal på jobb. # Mange foreldre kunne ikke ha gått på jobb.
vannverket # 🚰 # sørger for rent vann i springen # Du skal drikke et glass vann fra springen. # Vi måtte ha hentet vann i elva og kokt det.
søppelbilen # 🚛 # henter avfall og sørger for at det blir sortert # Dunken utenfor huset er full. # Søppelet ville ha hopet seg opp og luktet vondt.
snøbrøyteren # ❄️ # rydder snø på veiene i kommunen # Det har snødd en halv meter i natt. # Vi ville ha sittet fast hjemme om vinteren.
parken # 🌳 # gir alle et sted å leke og hvile # Dere vil leke ute, men har ikke egen hage. # Barn uten hage ville hatt færre steder å leke.
kulturskolen # 🎻 # lærer barn å spille, danse og tegne # Du vil lære å spille fiolin. # Færre barn ville ha lært å spille et instrument.
legevakta # 🚑 # hjelper når du blir syk og fastlegen har stengt # Du får høy feber en søndag kveld. # Syke folk måtte ha ventet til mandag.`).map(([k, e, g, s, u]) => ({ k, e, g, s, u }));
const EIER = lesT(`0 # skolen din
0 # biblioteket
0 # brannvesenet
0 # vannet i springen
0 # søppelbilen
0 # sykehjemmet
0 # lekeplassen i parken
0 # helsestasjonen
0 # brøyting av skoleveien
1 # klesbutikken
1 # frisøren
1 # pizzarestauranten
1 # leketøysbutikken
1 # bilverkstedet
1 # filmen du ser på nettet
1 # iskiosken
1 # sportsbutikken
1 # bakeriet`);
const EIER3 = lesT(`0 # grunnskolen
0 # biblioteket
0 # brannvesenet
0 # rent vann i springen
0 # helsestasjonen
0 # sykehjemmet
1 # politiet
1 # de store sykehusene
1 # forsvaret
1 # domstolene
1 # grensa mot andre land
2 # frisøren
2 # klesbutikken
2 # bakeriet
2 # pizzarestauranten
2 # spillbutikken`);
const KMQ = lesQ(`1 # Hva er en kommune? # Et område som styres sammen # En slags buss|Et stort hus med mange trapper|En klubb for barn # Hele Norge er delt i kommuner. Du bor i en av dem. # Du bor i en. Den har skoler, veier og bibliotek.
1 # Hvilket nummer ringer du når det brenner? # 110 # 112|113|116 111 # 110 er brann, 112 er politi, og 113 er ambulanse. # Det er det laveste av de tre nødnumrene.
1 # Hvilket nummer ringer du når noen er alvorlig syke eller skadet? # 113 # 110|112|180 # 113 er medisinsk nødhjelp. Da kan det komme en ambulanse. # Det er det høyeste av de tre nødnumrene.
1 # Hvilket nummer ringer du til politiet når det haster? # 112 # 113|110|116 111 # 112 er politiet. # Det er det midterste av de tre nødnumrene.
1 # Hvem betaler for boka du låner på biblioteket? # Alle sammen, gjennom skatten # Du, når du leverer|Bibliotekaren|Den som har skrevet boka # Biblioteket er gratis å bruke fordi vi betaler for det sammen. # Biblioteket er for alle. Hvem betaler for det som er for alle?
2 # Hva heter lederen for kommunestyret? # Ordføreren # Rektoren|Kongen|Dirigenten # Ordføreren leder møtene i kommunestyret. # Ordet er gammelt og begynner på «ord».
2 # Hva heter gruppa som bestemmer i kommunen? # Kommunestyret # Elevrådet|Fotballaget|Stortinget # Kommunestyret blir valgt av dem som bor i kommunen. Stortinget bestemmer for hele landet. # Tenk på et styre, for kommunen.
2 # Hva er skatt? # Penger vi betaler inn til fellesskapet # Penger du finner på stranda|Ukelønn til barn|En slags bot # Voksne som har inntekt, betaler skatt. Pengene går til skole, sykehus, veier og mye mer. # Hvor kommer pengene til skoler og veier fra?
2 # Hvor ofte er det valg til kommunestyret? # Hvert fjerde år # Hver måned|Hvert år|Hvert tiende år # Hvert fjerde år stemmer folk på hvem som skal styre kommunen. # Det er like lenge som mellom hvert fotball-VM.
2 # Omtrent hvor mange kommuner er det i Norge? # Over 350 # Under 20|Over 5000|Akkurat 100 # Noen kommuner har veldig mange innbyggere, og andre har bare noen hundre. # Er det noen få, noen hundre eller mange tusen?
3 # Hvorfor er det bra at vi betaler for brannvesenet sammen? # Alle får hjelp når det brenner # Da får vi flere branner|Da slipper vi røykvarslere|Bare de rike får hjelp # Ingen vet hvem som får bruk for hjelpen. Når alle betaler litt, får alle hjelp. # Hva om bare noen hadde råd til å få hjelp?
3 # Hva skjer hvis kommunen bruker mer penger på veier? # Det blir mindre til noe annet # Det blir mer til alt|Pengene kommer tilbake|Ingenting skjer # Kommunen har en viss sum. Derfor må kommunestyret velge hva som er viktigst. # Summen er den samme. Hva må de gjøre med resten?
3 # Hvem kan være med å bestemme i kommunen ved å stemme? # De over 18 år som bor der # Bare ordføreren|Bare lærerne|Alle over ti år # Ved valg stemmer de som har fylt 18 år eller fyller 18 det året. Barn kan si meningen sin på andre måter. # Hvor gammel må du være for å stemme?
3 # Hva er forskjellen på kommunen og en butikk? # Kommunen er for alle, butikken vil tjene penger # Butikken er eldst|Kommunen selger klær|Det er ingen forskjell # Butikken eies av noen som vil tjene penger. Kommunen skal gi innbyggerne det de trenger. # Hvem er de til for, og hvem tjener penger?
4 # To kommuner bruker penger ulikt. Den ene har mange gamle, den andre har mange barn. Hvorfor blir det ulikt? # Folk trenger ulike ting # Den ene gjør feil|Barn er dyrere enn voksne|Ordføreren har kastet terning # Med mange barn trengs flere skoler. Med mange eldre trengs flere plasser på sykehjem. # Hva trenger barn, og hva trenger gamle?
4 # Barna i 3. klasse vil ha fotgjengerfelt ved skolen. Hvem bør de skrive til? # Kommunen # Butikken|Nabolandet|Fotballklubben # Kommunen har ansvar for mange av veiene. Klassen kan skrive brev og fortelle hvorfor det trengs. # Hvem har ansvar for veiene ved skolen?
4 # Hvorfor er rent vann noe kommunen passer nøye på? # Alle kan bli syke av skittent vann # Vann er dyrere enn melk|Vann skal ha riktig farge|Butikkene krever det # Vannet blir renset og prøvd ofte. Ett problem kan ramme mange på én gang. # Hvor mange drikker av det samme vannet?
4 # Skolen, biblioteket og svømmehallen koster mye. Hva får kommunen igjen? # Folk som lærer, leser og er friske # Bare regninger|Mer snø|Penger fra andre land # Mye av det kommunen gjør, kan ikke måles i kroner med en gang. # Tenk på hva folk gjør på de tre stedene.
5 # Kommunen har penger til enten en ny sklie eller lys på skiløypa. Hvordan kan de velge rettferdig? # Spørre dem som skal bruke det # La den rikeste velge|Kaste mynt og kron hver gang|Velge det som er minst # Når folk får si meningen sin, får kommunestyret vite hva som trengs mest. # Hvem vet best hva de har bruk for?
5 # Noen vil stenge det lille biblioteket for å spare penger. Hva er et argument for å beholde det? # Folk uten bil når ikke det andre # Det koster penger å ha det åpent|Få bruker det om sommeren|Bygget er gammelt # Dette er en grunn til å beholde det. De andre er grunner til å stenge. Kommunestyret må høre på begge sider. # Let etter grunnen som er bra for dem som bruker biblioteket.
5 # Noen vil stenge det lille biblioteket for å spare penger. Hva er et argument for å stenge? # Pengene kan gå til skolen # Barna møtes der|Mange går dit etter skolen|Det er det eneste stedet å lese gratis # Dette er en grunn til å stenge. De andre er grunner til å beholde det. Folk kan være uenige om hva som veier mest. # Let etter grunnen som handler om hva pengene kan gå til i stedet.
5 # Hva kan skje i en kommune der ingen bryr seg om å stemme? # Få bestemmer for alle # Alle blir enige|Kommunen blir større|Skolen får flere elever # Når mange stemmer, får flere være med på å velge hvem som skal styre. # Hvem velger når de fleste blir hjemme?`);
const KMS = lesS(`1 # 110 er nummeret til brannvesenet. # 110 er nummeret til biblioteket.
1 # Alle kan låne bøker på biblioteket. # Bare lærere kan låne bøker på biblioteket.
1 # Kommunen har ansvar for grunnskolene. # Butikken har ansvar for grunnskolene.
2 # Kommunestyret blir valgt av folk som bor der. # Kommunestyret blir valgt av kongen.
2 # Skatt er penger til fellesskapet. # Skatt er penger du vinner i lotto.
2 # Ordføreren leder kommunestyret. # Ordføreren leder politiet i hele landet.
3 # Kommunen må velge hva pengene skal brukes til. # Kommunen har så mye penger den vil ha.
3 # Politiet og de store sykehusene er statens ansvar. # Politiet og de store sykehusene eies av butikker.
3 # Folk over 18 år kan stemme ved valg. # Folk over 10 år kan stemme ved valg.
4 # Barn kan si meningen sin til kommunen. # Barn har ikke lov til å skrive til kommunen.
4 # Kommuner kan bruke pengene sine ulikt. # Alle kommuner bruker pengene helt likt.
4 # Alle kommuner skal ha et ungdomsråd eller noe som ligner. # Ingen kommuner hører på ungdom.
5 # Folk kan være uenige om hva pengene skal gå til. # Alle er alltid enige om hva pengene skal gå til.
5 # Rent vann er viktig for at folk skal være friske. # Det spiller ingen rolle om vannet er rent.
5 # Når alle betaler litt, kan alle få hjelp. # Det er bedre at hver familie har sin egen brannbil.`);
const BUD = ["Skole", "Barnehage", "Eldre", "Vei", "Kultur"], bnavn = { Skole: "skole", Barnehage: "barnehage", Eldre: "hjelp til eldre", Vei: "veier", Kultur: "kultur" };
const budsj = r => { const v = [r.hel(7, 10), r.hel(4, 6), r.hel(6, 10), r.hel(1, 3), 0].map(x => x * 10); v[4] = r.av([10, 20, 30].filter(x => x !== v[3])); if (v[2] === v[0]) v[2] -= 10; if (v[2] === v[1]) v[2] += 10; if (v[2] === v[0]) v[0] += 10; return v; };
const KMO = {
  spm: (n, r) => spm(KMQ, n, r, "Tenk på hva alle i en kommune trenger."), sant: (n, r) => sant(KMS, n, r, "Tenk på din egen kommune. Hva gjør den?"),
  bilde: (n, r) => { const k = r.av(INST), l = r.trekk(INST.filter(x => x !== k), 3); return r.sjanse(.5) ? { type: "valg", sp: `Hva i kommunen ${k.g}?`, svar: stor1(k.k), feil: l.map(x => stor1(x.k)), hint: "Tenk på hvem som har dette som jobb.", losning: { t: `**${stor1(k.k)}** ${k.g}.`, f: em(k.e) } } : { type: "valg", sp: "Hva gjør de her for oss?", fig: kort([[k.e, k.k]]), svar: stor1(k.g), feil: l.map(x => stor1(x.g)), hint: "Les ordet under bildet.", losning: `**${stor1(k.k)}** ${k.g}.` }; },
  sit: (n, r) => { const k = r.av(INST), l = r.trekk(INST.filter(x => x !== k && !(/legevakta|helsesta/.test(x.k) && /legevakta|helsesta/.test(k.k)) && !(/biblio|skolen/.test(x.k) && /biblio/.test(k.k)) && !(/skolen/.test(x.k) && /skolen/.test(k.k))), 3); return { type: "valg", sp: `${k.s} Hva i kommunen trenger du da?`, svar: stor1(k.k), feil: l.map(x => stor1(x.k)), hint: "Hvem har dette som jobb?", losning: `**${stor1(k.k)}** ${k.g}.` }; },
  par: (n, r) => parO("Hva gjør de for oss?", INST.map(x => [x.k, x.g]).filter(x => x[1].length < 48), r, n > 2 ? 4 : 3, "Les alle svarene før du begynner."),
  uten: (n, r) => { const k = r.av(INST), l = r.trekk(INST.filter(x => x !== k && !(/legevakta|helsesta|sykehj/.test(x.k) && /legevakta|helsesta|sykehj/.test(k.k))), 3); return { type: "valg", sp: `Tenk deg en kommune uten **${k.k}**. Hva ville ha skjedd?`, svar: k.u.replace(/\.$/, ""), feil: l.map(x => x.u.replace(/\.$/, "")), hint: `Hva er det ${k.k} gjør for oss?`, losning: `${stor1(k.k)} ${k.g}. ${k.u}` }; },
  sort: (n, r) => n < 3 ? sort("Hva har kommunen ansvar for, og hva er private firmaer?", ["Kommunen", "Private firmaer"], EIER, r, 6, "Er det noe alle trenger, eller noe som selges for å tjene penger?") : sort("Hvem har ansvaret?", ["Kommunen", "Staten", "Private firmaer"], EIER3, r, n > 3 ? 7 : 6, "Kommunen tar seg av det som er nær deg. Staten tar seg av det som gjelder hele landet."),
  diagram: (n, r) => { const v = budsj(r), fig = F.soyler(BUD.map((k, i) => [k, v[i]]), { enhet: "millioner kroner", steg: 20 }), m = v.indexOf(Math.max(...v)), [i, j] = r.trekk([0, 1, 2, 3, 4], 2), t = r.hel(0, n > 3 ? 3 : 1), S0 = "Diagrammet viser hva en liten, oppdiktet kommune bruker penger på."; if (t === 0) return { type: "valg", sp: `${S0} Hva bruker den mest på?`, fig, svar: stor1(bnavn[BUD[m]]), feil: BUD.filter((_, q) => q !== m).slice(0, 3).map(x => stor1(bnavn[x])), hint: "Finn den høyeste søylen.", losning: `Den høyeste søylen er **${bnavn[BUD[m]]}**, med ${v[m]} millioner kroner.` }; if (t === 1) return { type: "tall", sp: `${S0} Hvor mange millioner går til **${bnavn[BUD[i]]}**?`, fig, svar: v[i], enhet: "millioner kroner", hint: "Gå fra toppen av søylen og rett bort til tallene på siden. Er den midt mellom to streker, er tallet midt imellom.", losning: `Søylen for ${bnavn[BUD[i]]} når opp til **${v[i]}**.` }; if (t === 2) { const [a, c] = v[i] > v[j] ? [i, j] : [j, i]; if (v[a] === v[c]) return KMO.diagram(1, r); return { type: "tall", sp: `${S0} Hvor mange flere millioner går til **${bnavn[BUD[a]]}** enn til **${bnavn[BUD[c]]}**?`, fig, svar: v[a] - v[c], enhet: "millioner kroner", hint: "Les av begge søylene, og finn forskjellen.", losning: `${v[a]} − ${v[c]} = **${v[a] - v[c]}** millioner kroner.` }; } const k = r.av([["Det flytter mange småbarnsfamilier til kommunen.", "Barnehage"], ["Mange i kommunen blir over 80 år.", "Eldre"], ["Vinteren har laget store hull i asfalten.", "Vei"], ["Folk ønsker seg en ny kulturskole.", "Kultur"], ["Det kommer hundre nye elever til høsten.", "Skole"]]); return { type: "valg", sp: `${S0} ${k[0]} Hvilken søyle bør nok bli høyere neste år?`, fig, svar: stor1(bnavn[k[1]]), feil: r.trekk(BUD.filter(x => x !== k[1] && !(k[1] === "Barnehage" && x === "Skole") && !(k[1] === "Skole" && x === "Barnehage")), 3).map(x => stor1(bnavn[x])), hint: "Hvem trenger mer hjelp nå?", losning: `${k[0]} Da trengs det mer penger til **${bnavn[k[1]]}**.` }; },
  nod: (n, r) => { const N = r.av([["Det kommer røyk ut av vinduet hos naboen.", 110], ["En mann har falt og svarer ikke.", 113], ["Noen bryter seg inn i en butikk.", 112], ["Det brenner i skogen.", 110], ["Bestefar får plutselig veldig vondt i brystet.", 113], ["En sjåfør kjører farlig og truer folk.", 112], ["Det lukter brent, og alarmen piper på kjøkkenet.", 110], ["Ei jente får ikke puste.", 113], ["Noen slåss og truer hverandre i gata.", 112], ["En bil står i flammer.", 110]]); return { type: "valg", sp: `${N[0]} Hvilket nummer ringer man?`, valg: ["110", "112", "113"], svar: String(N[1]), hint: "110, 112 og 113: brann, politi og ambulanse, i den rekkefølgen.", losning: `**${N[1]}** er ${{ 110: "brannvesenet", 112: "politiet", 113: "ambulansen" }[N[1]]}. Barn kan også ringe. Fortell hvor du er, og hva som har skjedd.` }; },
  rekke: (n, r) => rekkeO("", [["Klassen vil ha en lekeplass. Sett det i riktig rekkefølge.", ["Klassen får en idé", "De skriver brev til kommunen", "Kommunestyret snakker om saken", "Flertallet stemmer ja", "Lekeplassen blir bygd"], "Hva må skje før noen kan stemme?"], ["Slik blir skatt til en skole. Sett det i riktig rekkefølge.", ["Voksne tjener penger på jobb", "De betaler skatt", "Kommunen får penger", "Kommunestyret bestemmer seg for en skole", "Barna begynner på skolen"], "Først må noen tjene penger."], ["Slik blir kommunestyret valgt. Sett det i riktig rekkefølge.", ["Partiene forteller hva de vil", "Folk over 18 år stemmer", "Stemmene blir talt", "Det nye kommunestyret møtes", "De velger en ordfører"], "Folk må vite hva partiene vil før de stemmer."], ["Slik kommer rent vann til deg. Sett det i riktig rekkefølge.", ["Regn havner i en innsjø", "Vannet blir renset i vannverket", "Vannet går i rør under gata", "Du åpner springen", "Du drikker et glass vann"], "Vannet må være rent før det kommer til deg."]], r)
};
ferdighet({
  id: "sf3-kommunen", fag: "samfunn", trinn: 3, kap: "Kommunen og pengene", navn: "Kommunen hjelper oss", ikon: "🏛️", om: "Hvem gjør hva for oss, og hvem betaler?",
  forklar: () => [
    { t: "Norge er delt i over 350 **kommuner**. Kommunen tar seg av mye du bruker hver dag.", f: kort([["🏫", "skole"], ["📚", "bibliotek"], ["🚒", "brann"]]) },
    { t: "Voksne som tjener penger, betaler **skatt**. Pengene går til ting vi trenger sammen.", f: F.flyt(["Folk går på jobb", "De betaler skatt", "Kommunen får penger", "Skole, veier og bibliotek til alle"], { farger: ["bla", "oransje", "lilla", "gronn"] }) },
    { t: "**Kommunestyret** bestemmer hva pengene skal brukes til. Folk som bor der, velger dem hvert fjerde år. **Ordføreren** leder møtene.", f: kort([["🗳️", "valg"], "→", ["🧑‍🤝‍🧑", "styret"], "→", ["🏗️", "ny skole"]]) },
    { t: "Pengene rekker ikke til alt. Kommunen må velge. Her ser du hva en liten, oppdiktet kommune bruker penger på:", f: F.soyler(BUD.map((k, i) => [k, [90, 50, 80, 20, 10][i]]), { enhet: "millioner kroner", steg: 20 }) },
    { t: "**Staten** tar seg av det som gjelder hele landet: politiet, de store sykehusene og forsvaret. En klesbutikk er noe annet. Den eies av noen som vil tjene penger." },
    { t: "Haster det veldig? Da ringer vi **110** ved brann, **112** til politiet og **113** når noen er alvorlig syke.", f: kort([["🚒", "110"], ["🚓", "112"], ["🚑", "113"]]) }
  ],
  oppgave: (n, r) => KMO[r.av({ 1: ["bilde", "bilde", "nod", "sort", "spm", "par"], 2: ["sit", "sit", "sort", "spm", "nod", "sant", "par"], 3: ["diagram", "diagram", "sort", "spm", "sant", "sit"], 4: ["uten", "uten", "diagram", "rekke", "spm", "sant", "sort"], 5: ["diagram", "diagram", "spm", "uten", "rekke", "sant"] }[n])](n, r),
  rask: r => { const [q, svar, ...feil] = r.av([["Det brenner", "110", "112", "113"], ["Politi", "112", "110", "113"], ["Ambulanse", "113", "110", "112"], ["Låner ut bøker", "biblioteket", "sykehjemmet", "vannverket"], ["Slukker brann", "brannvesenet", "biblioteket", "politiet"], ["Rent vann", "vannverket", "parken", "barnehagen"], ["Leder kommunestyret", "ordføreren", "kongen", "rektor"], ["Penger til fellesskapet", "skatt", "gave", "lotto"], ["Hjelp til gamle", "sykehjemmet", "barnehagen", "kulturskolen"], ["Vaksine til babyer", "helsestasjonen", "biblioteket", "butikken"], ["Danse og spille", "kulturskolen", "sykehjemmet", "vannverket"], ["Henter avfall", "søppelbilen", "brannbilen", "ambulansen"]]); return { q, svar, feil }; }
});

/* ============================== 16. PENGER ============================== */
const TRO = lesT(`0 # mat
0 # vann
0 # varme klær om vinteren
0 # et sted å bo
0 # tannbørste
0 # medisin når du er syk
0 # støvler som er tette
0 # ei seng å sove i
1 # det nyeste spillet
1 # godteri
1 # enda ei lue du ikke trenger
1 # brus
1 # klistremerker
1 # ny mobil når den gamle virker
1 # gullfarget sykkel
1 # en tur i fornøyelsesparken`);
const PEQ = lesQ(`1 # Hva er forskjellen på å trenge og å ønske? # Det vi trenger, klarer vi oss ikke uten # Det er ingen forskjell|Ønsker er alltid billigst|Vi trenger bare godteri # Mat og klær trenger vi. Et nytt spill er gøy, men vi klarer oss uten. # Hva hadde skjedd hvis du aldri fikk det?
1 # Hva er å spare? # Å legge penger til side # Å bruke alt med en gang|Å låne av en venn|Å miste penger # Når du sparer litt hver uke, får du råd til noe større senere. # Tenk på ei sparebøsse.
1 # Hva betyr det når noe er på tilbud? # Prisen er lavere en stund # Varen er gratis|Varen er ødelagt|Prisen er høyere enn før # Et tilbud varer ofte i noen dager. Men det er bare lurt hvis du trenger varen. # Se på skiltet: Er prisen gått opp eller ned?
1 # Hvordan får de fleste voksne penger? # De får lønn for jobben # De finner dem i skogen|De tegner dem selv|De ber banken om gaver # Lønn er penger vi får for arbeid. # Hva gjør voksne mange timer hver dag?
2 # Når du betaler med kort, hvor kommer pengene fra? # Fra kontoen i banken # Fra butikken|Fra kortet selv|Fra staten # Kortet er bare en nøkkel til kontoen. Hver gang du betaler, blir det mindre på kontoen. # Kortet er bare en nøkkel. Hvor ligger pengene?
2 # Hva er et budsjett? # En plan for pengene # En kvittering|En slags bank|Et tilbud # I et budsjett skriver du hva du får inn, og hva du vil bruke pengene på. # Man lager det før man bruker pengene.
2 # Hvorfor er det lurt å ta vare på kvitteringen? # Da kan du bytte eller klage # Da får du pengene to ganger|Da blir varen billigere|Den kan brukes som penger # Kvitteringen viser hva du kjøpte, hvor og når. # Hva må du vise i butikken hvis noe er ødelagt?
2 # Hva er lurest å gjøre før du kjøper noe dyrt? # Sammenligne priser # Kjøpe det første du ser|Låne penger av en venn|Gjøre det fort # Den samme varen kan koste ulikt i to butikker. # Kan samme ting koste ulikt?
3 # Hvorfor kan det være lurt å vente en dag før du kjøper? # Da merker du om du virkelig vil ha det # Da blir varen alltid gratis|Da glemmer butikken prisen|Da får du mer lomme # Mange ønsker går over. Da er du glad for at du har pengene ennå. # Har du ønsket deg noe som du glemte dagen etter?
3 # Leo låner 50 kroner av søsteren sin. Hva må han huske? # Å betale dem tilbake # Å låne enda mer|Å si at det var en gave|Å gjemme seg # Lån er ikke gave. Den som låner bort, stoler på at pengene kommer tilbake. # Hva betyr det å låne?
3 # Hva er bra med å kjøpe brukt? # Det er ofte billigere og sparer naturen # Det er alltid helt nytt|Da får du to av alt|Ingen har brukt det før # Ting som er brukt, kan være like fine. Da må det heller ikke lages en ny. # Tenk på både lommeboka og søpla.
3 # Hvorfor koster en liten flaske vann mer enn vann fra springen? # Noen må lage flaska og kjøre den # Vannet er mye renere|Vannet er eldre|Springen er ødelagt # Vi betaler for flaska, reisen og butikken. Vannet i springen i Norge er like godt å drikke. # Hva må gjøres med vannet før det står i butikken?
4 # En familie får høyere strømregning. Hva kan skje med resten av pengene? # Det blir mindre igjen til ønsker # Det blir mer til ferie|Ingenting endrer seg|Maten blir gratis # Når noe vi trenger, blir dyrere, må vi ofte bruke mindre på noe annet. # Familien har like mye penger som før, men én ting koster mer.
4 # To venner får like mye ukelønn. Den ene har alltid penger, den andre er alltid tom. Hva er en vanlig grunn? # De bruker pengene ulikt # Den ene er eldst|Den ene har finere lommebok|Banken har tatt dem # Hvor mye vi har, kommer an på både hva vi får inn, og hva vi bruker. # De får like mye. Hva gjør de med det?
4 # Hvorfor lager butikkene skilt med «Bare i dag!»? # De vil at vi skal kjøpe fort # De stenger for godt i morgen|De liker store skilt|Varen er borte i morgen # Når vi har dårlig tid, tenker vi mindre. Spør deg selv: Trenger jeg det? # Hva gjør du når du tror du har dårlig tid?
4 # Hvorfor kan det være vanskelig når vennene dine kjøper noe du ikke har råd til? # Mange vil gjerne ha det samme som andre # Da må du kjøpe det likevel|Da er du ikke venn lenger|Da er vennene dine slemme # Familier har ulikt med penger. Venner er mer enn ting, og det går an å finne på noe gratis. # Hvordan er det å være den eneste som ikke har noe?
5 # Klassen vil på tur til badeland, men noen familier har ikke råd. Hva er en løsning som tar med alle? # Samle inn penger sammen # La noen være hjemme|Be de andre betale dobbelt i skjul|Bare snakke om turen # Klassen kan selge kaker eller ha loppemarked. Da er pengene felles, og alle kan være med. # Hvordan kan alle bli med, uten at én familie må betale mye?
5 # Du har 200 kroner. Du trenger nye votter, og du ønsker deg et spill til 180. Hva er lurest først? # Kjøpe vottene # Kjøpe spillet og fryse|Låne til begge deler|La være å velge # Det du trenger, kommer først. Så kan du spare til spillet. # Hva trenger du, og hva ønsker du deg?
5 # En leke koster 50 kroner og går i stykker etter en uke. En annen koster 100 og varer i mange år. Hvilken er billigst på lang sikt? # Den til 100 # Den til 50|De koster like mye|Ingen av dem # Må du kjøpe den billige flere ganger, blir den fort dyrest. # Hvor mange ganger må du kjøpe den billige på noen år?
5 # Hva kan skje med naturen hvis alle kjøper mye de ikke trenger? # Det blir mer søppel # Trærne vokser fortere|Havet blir renere|Ingenting blir annerledes # Alt vi kjøper, må lages, fraktes og til slutt kastes. Når vi velger med omtanke, sparer vi både penger og natur. # Hvor havner tingene når ingen vil ha dem lenger?`);
const PES = lesS(`1 # Vi trenger mat og klær. # Vi trenger godteri hver dag.
1 # Å spare er å legge penger til side. # Å spare er å bruke alt med en gang.
1 # Når du har brukt pengene, er de borte. # Pengene kommer tilbake når du har brukt dem.
2 # Et budsjett er en plan for pengene. # Et budsjett er en gave fra banken.
2 # Et bankkort henter penger fra kontoen din. # Et bankkort lager nye penger.
2 # Den samme varen kan ha ulik pris i to butikker. # Alle butikker har helt lik pris på alt.
3 # Noe du har lånt, må betales tilbake. # Noe du har lånt, er ditt for alltid.
3 # Et tilbud er bare lurt hvis du trenger varen. # Alt som er på tilbud, er lurt å kjøpe.
3 # Brukte ting er ofte billigere enn nye. # Brukte ting er alltid dyrere enn nye.
4 # Det vi velger å kjøpe, bestemmer hva vi har igjen. # Det vi kjøper, har ikke noe å si for hva vi har igjen.
4 # Butikker lager skilt for at vi skal kjøpe mer. # Butikker lager skilt for at vi skal spare.
4 # Familier har ulikt med penger å bruke. # Alle familier har like mye penger å bruke.
5 # Når vi kjøper mindre, blir det mindre søppel. # Det blir mindre søppel når vi kjøper mer.
5 # Det billigste kan bli dyrest hvis det ofte går i stykker. # Det billigste er alltid best på lang sikt.
5 # Mye som er gøy, er gratis. # Alt som er gøy, koster penger.`);
const VAR = [["et brettspill", 240], ["en fotball", 180], ["ei bok", 160], ["et puslespill", 120], ["en ryggsekk", 300], ["et kinobesøk", 140], ["en drage", 200], ["fargeblyanter", 90], ["et byggesett", 280], ["en bamse", 150]];
const PEO = {
  spm: (n, r) => spm(PEQ, n, r, "Hva er lurt både nå og senere?"), sant: (n, r) => sant(PES, n, r, "Tenk på hva som skjer med pengene."),
  sort: (n, r) => sort("Trenger vi det, eller ønsker vi oss det?", ["Trenger", "Ønsker"], TRO, r, n > 1 ? 7 : 5, "Klarer du deg uten?"),
  uker: (n, r) => { let v, u, i = 0; do { v = r.av(VAR); u = r.av([10, 20, 30, 40]); } while (v[1] % u || v[1] / u > (n < 3 ? 8 : 10) || v[1] / u < 3); const a = r.av(FOLK); if (n > 2) { const har = u * r.hel(1, v[1] / u - 2); return { type: "tall", sp: `${a} sparer til ${v[0]} som koster ${v[1]} kroner. ${a} har ${har} kroner fra før og legger til side ${u} kroner hver uke. Hvor mange uker tar det?`, svar: (v[1] - har) / u, enhet: "uker", hint: `Finn først ut hvor mye som mangler.`, losning: `Det mangler ${v[1]} − ${har} = ${v[1] - har} kroner. Med ${u} kroner i uka tar det **${(v[1] - har) / u} uker**.` }; } return { type: "tall", sp: `${stor1(v[0])} koster ${v[1]} kroner. ${a} sparer ${u} kroner hver uke. Hvor mange uker tar det?`, svar: v[1] / u, enhet: "uker", hint: `Tell oppover med ${u} til du når ${v[1]}.`, losning: `${u} kroner i ${v[1] / u} uker blir ${v[1]} kroner. Det tar **${v[1] / u} uker**.` }; },
  har: (n, r) => { let s = [100, 50, 20, 20, 10, 10, 5, 5], l; do { l = r.trekk(s, r.hel(3, 4)).sort((a, b) => b - a); } while (l.reduce((a, b) => a + b) > 200); const sum = l.reduce((a, b) => a + b), v = r.trekk([["en is", 35], ["ei bok", 160], ["et klistremerke", 15], ["en ball", 95], ["en penn", 25], ["et spill", 240], ["ei lue", 70], ["en tegneserie", 60]], 8), kan = v.filter(x => x[1] <= sum), ikke = v.filter(x => x[1] > sum); if (kan.length < 2 || ikke.length < 2) return PEO.har(n, r); const a = kan.slice(0, 2), b = ikke.slice(0, 2); return { type: "flervalg", sp: "Hva har du råd til? Velg alle tingene du kan kjøpe hver for seg.", fig: F.penger(l), riktige: a.map(x => `${stor1(x[0])}, ${x[1]} kr`), feil: b.map(x => `${stor1(x[0])}, ${x[1]} kr`), hint: "Tell pengene først, og begynn med de største.", losning: `Du har ${l.join(" + ")} = **${sum} kroner**. Da har du råd til alt som koster ${sum} kroner eller mindre.` }; },
  budsjett: (n, r) => { const inn = r.av([200, 250, 300]), a = r.hel(3, 6) * 10, b = r.hel(3, 6) * 10, c = r.hel(1, 4) * 10, igjen = inn - a - b - c, fig = F.tabell([["Ukelønn og gaver", inn + " kr"], ["Gave til en venn", a + " kr"], ["Svømmehall", b + " kr"], ["Is", c + " kr"], ["Sparing", "?"]], { topp: false }), N = r.av(FOLK), t = r.hel(0, n > 3 ? 2 : 1); if (t === 0) return { type: "tall", sp: `Budsjettet til ${N} for en måned. Resten blir spart. Hvor mye sparer ${N}?`, fig, svar: igjen, enhet: "kr", hint: "Legg sammen det som blir brukt, og trekk det fra.", losning: `${a} + ${b} + ${c} = ${a + b + c}. ${inn} − ${a + b + c} = **${igjen} kr**.` }; if (t === 1) return { type: "tall", sp: `Budsjettet til ${N} for en måned. Hvor mye bruker ${N} til sammen på gave, svømmehall og is?`, fig, svar: a + b + c, enhet: "kr", hint: "Legg sammen de tre beløpene.", losning: `${a} + ${b} + ${c} = **${a + b + c} kr**.` }; return { type: "tall", sp: `Budsjettet til ${N} for en måned. ${N} kutter ut isen. Hvor mye blir det til sparing da?`, fig, svar: igjen + c, enhet: "kr", hint: "Da er det bare to ting igjen å trekke fra.", losning: `${inn} − ${a} − ${b} = **${igjen + c} kr**. Uten is blir det ${c} kroner mer i sparing.` }; },
  best: (n, r) => { const p = r.av([20, 30, 40, 25]), k = r.av([2, 3]), v = r.av(["Boller", "Juice", "Epler", "Yoghurt", "Penner", "Notatbøker"]), g = p * k - r.av([5, 10]), dyr = r.sjanse(.35), P = dyr ? p * k + 5 : g; return { type: "valg", sp: `${v}: 1 for ${p} kr, eller ${k} for ${P} kr. Du trenger ${k}. Hva er billigst?`, fig: F.kilde(`${v}! ${k} for ${P} kr`, { slag: "reklame", hvem: "Nærbutikken" }), valg: [`Kjøpe ${k} hver for seg`, `Kjøpe tilbudet`, "Det blir like dyrt"], svar: dyr ? `Kjøpe ${k} hver for seg` : "Kjøpe tilbudet", hint: `Hva koster ${k} når du kjøper én og én?`, losning: `${k} hver for seg koster ${k} · ${p} = ${p * k} kr. Tilbudet koster ${P} kr. ${dyr ? "Her lurer skiltet deg: Det er billigst å kjøpe én og én." : `Du sparer ${p * k - P} kr, men bare hvis du faktisk trenger ${k}.`}` }; },
  diagram: (n, r) => { const L0 = ["Mat", "Bolig", "Klær", "Reise", "Gøy"], v = [r.hel(6, 8), r.hel(9, 11), r.hel(1, 3), r.hel(4, 5), 0]; v[4] = r.av([1, 2, 3].filter(x => x !== v[2])); const fig = F.soyler(L0.map((x, i) => [x, v[i]]), { enhet: "tusen kroner", steg: 2 }), t = r.hel(0, 2), i = r.av([0, 2, 3, 4]); if (t === 0) return { type: "valg", sp: "Diagrammet viser hva en oppdiktet familie bruker i en måned. Hvor går det mest penger?", fig, svar: "Bolig", feil: ["Mat", "Klær", "Reise"], hint: "Finn den høyeste søylen.", losning: `**Bolig** er høyest, med ${v[1]} tusen kroner. Der er huslån eller leie, og strøm.` }; if (t === 1) return { type: "valg", sp: "En oppdiktet familie må spare. Hvilken søyle er lettest å gjøre mindre uten å mangle noe de trenger?", fig, svar: "Gøy", feil: ["Mat", "Bolig", "Reise"], hint: "Hva er ønsker, og hva er noe de trenger?", losning: "**Gøy** er mest ønsker. Mat, bolig og reise til jobben trenger de. Men litt gøy er også viktig." }; return { type: "tall", sp: `Diagrammet viser hva en oppdiktet familie bruker i en måned. Hvor mange tusen kroner bruker de på **${L0[i].toLowerCase()}**?`, fig, svar: v[i], enhet: "tusen kroner", hint: "Gå fra toppen av søylen og bort til tallene. Midt mellom to streker er det 1 mer enn streken under.", losning: `Søylen når opp til **${v[i]} tusen kroner**.` }; },
  rekke: (n, r) => { const a = r.av(FOLK); return rekkeO("", [[`${a} vil kjøpe en sykkel. Sett det i riktig rekkefølge.`, ["Finne ut hva sykkelen koster", "Lage en spareplan", "Legge til side litt hver uke", "Kjøpe sykkelen"], "Du må vite prisen før du kan lage en plan."], ["Slik går pengene rundt. Sett det i riktig rekkefølge.", ["Mamma jobber på bakeriet", "Hun får lønn", "Hun kjøper mat i butikken", "Butikken betaler lønn til dem som jobber der"], "Først må noen gjøre en jobb."], ["En genser skal lages og brukes. Sett det i riktig rekkefølge.", ["Sauen blir klippet", "Ulla blir til garn", "Garnet blir strikket", "Du kjøper genseren", "Genseren blir gitt videre til lillebror"], "Begynn med dyret."]], r); },
  par: (n, r) => parO("Hva hører sammen?", R(`lønn # penger for en jobb
budsjett # plan for pengene
sparing # legge penger til side
lån # må betales tilbake
kvittering # viser hva du har kjøpt
tilbud # lavere pris en stund
skatt # penger til fellesskapet
reklame # vil få deg til å kjøpe`), r, n > 2 ? 5 : 4, "Begynn med det ordet du kjenner best.")
};
ferdighet({
  id: "sf3-penger", fag: "samfunn", trinn: 3, kap: "Kommunen og pengene", navn: "Trenger eller ønsker", ikon: "💰", om: "Velge, spare og lage en plan for pengene.",
  forklar: () => [
    { t: "Noe **trenger** vi: mat, klær og et sted å bo. Noe **ønsker** vi oss: et spill eller en is. Begge deler er lov, men det vi trenger, kommer først.", f: F.tabell([["Trenger", "Ønsker"], ["mat", "godteri"], ["vintersko", "det nyeste spillet"], ["et sted å bo", "en tur i fornøyelsesparken"]]) },
    { t: "Penger kan bare brukes **én gang**. Kjøper du is for alt, har du ingenting igjen til boka du ønsket deg.", f: F.penger([100, 20, 10]) },
    { t: "Vil du ha noe som er dyrt? **Spar** litt hver uke. Med 20 kroner i uka har du 100 kroner etter fem uker.", f: F.soyler([[1, 20], [2, 40], [3, 60], [4, 80], [5, 100]].map(([u, k]) => ["uke " + u, k, "gronn"]), { enhet: "kroner", steg: 20 }) },
    { t: "Et **budsjett** er en plan. Skriv hva du får inn, og hva du vil bruke. Resten kan du spare.", f: F.tabell([["Får inn", "200 kr"], ["Gave", "50 kr"], ["Svømmehall", "60 kr"], ["Sparing", "90 kr"]], { topp: false }) },
    { t: "Butikker vil gjerne at du kjøper fort. Spør deg selv: **Trenger jeg det? Vil jeg fortsatt ha det i morgen?**", f: F.kilde("BARE I DAG! 3 for 2 på alt!", { slag: "reklame", hvem: "Lekebutikken" }) },
    { t: "Familier har ulikt med penger, og det er ikke noe å skamme seg over. Mye av det beste er gratis: en skitur, en lek eller ei bok fra biblioteket.", f: kort([["⛷️", "skitur"], ["📚", "bibliotek"], ["⚽", "lek ute"]]) }
  ],
  oppgave: (n, r) => PEO[r.av({ 1: ["sort", "sort", "har", "spm", "sant"], 2: ["uker", "har", "sort", "spm", "par", "sant"], 3: ["uker", "uker", "budsjett", "spm", "sant", "par"], 4: ["budsjett", "budsjett", "diagram", "spm", "sant", "rekke", "best"], 5: ["best", "best", "diagram", "budsjett", "spm", "sant"] }[n])](n, r),
  rask: (r, n) => { if (r.sjanse(.6)) { const u = r.av([10, 20, 30, 50]), k = r.hel(2, n > 2 ? 9 : 5); return { q: `${u} kr i uka i ${k} uker`, svar: `${u * k} kr`, feil: [`${u * (k + 1)} kr`, `${u * k + 5} kr`, `${u + k} kr`] }; } const [q, svar, ...feil] = r.av([["Plan for pengene", "budsjett", "tilbud", "kvittering"], ["Penger for en jobb", "lønn", "lån", "tilbud"], ["Må betales tilbake", "lån", "lønn", "gave"], ["Lavere pris en stund", "tilbud", "skatt", "lønn"], ["Viser hva du kjøpte", "kvittering", "budsjett", "reklame"], ["Vil få deg til å kjøpe", "reklame", "skatt", "budsjett"]]); return { q, svar, feil }; }
});
}
