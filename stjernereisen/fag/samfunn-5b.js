/* Stjernereisen: samfunnsfag, 5. trinn, del 2: sammen med andre, og valgene dine. Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-5.js. */
{
/* ---------- Hjelpere (de samme står i samfunn-5.js og samfunn-5b.js) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG eller et bilde)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
// liten1 lar navn beholde den store bokstaven. pkt setter punktum hvis det mangler. sit setter ikke anførselstegn utenpå tekst som begynner med dem
const EGENNAVN = /^(Aisha|Ali|Amir|Ida|Jonas|Kim|Mia|Oskar|Ravn|Sara|Sivert|Tuva|Elle)(?![a-zæøå])/;
const stor1 = s => /^[ef]\.Kr/.test(s) ? s : s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅ][a-zæøå ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => s.endsWith(".") ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const em = (e, s = 62) => { const k = [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length; return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
const FIG = {}, figur = f => !f ? undefined : FIG[f] ? FIG[f]() : em(f);
const femte = o => ferdighet({ fag: "samfunn", trinn: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}.`).join("\n") }; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?» (bare ved tre eller flere kurver), f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1 }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    s: (n, r) => { const l = av(n), br = r.bland([...new Set(l.map(x => x.k))]), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [x.t, br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(x.t).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(x.t)}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(x.t), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(x => x.t), feil: nei.map(x => x.t), hint, losning: [...ja, ...nei].map(x => `${sit(x.t)} er ${ja.includes(x) ? "med" : "**ikke** med"}. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**${x.o.endsWith(".") ? "" : "."} ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva betyr «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}** betyr: ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: { t: los || "Slik henger det sammen:", f: F.flyt(D(l)) } }; }; };

/* ---------- Lover, regler og normer ---------- */
const LRN = kurvene(["Lov", "Regel", "Norm"], `
0 # Man må stoppe bilen på rødt lys # Trafikkreglene er vedtatt i lov og forskrift, og politiet kan gi bot.
0 # Det er forbudt å stjele # Tyveri er forbudt i straffeloven.
0 # Alle barn har rett og plikt til å gå på skole eller få opplæring # Det står i opplæringsloven.
0 # Det er forbudt å slå andre # Vold er forbudt i straffeloven.
0 # Den som tjener mer enn en viss sum i året, må betale skatt # Skatteloven gjelder i hele landet.
0 # Det er forbudt å selge alkohol til barn # Det står i alkoholloven, og gjelder i hele landet.
0 # Det er forbudt å slå barn, også hjemme # Loven gjelder alle steder, også i familien.
0 # Man må ha førerkort for å kjøre bil # Det står i vegtrafikkloven.
0 # Man må spørre før man deler bilde av en annen på nettet # Retten til eget bilde står i åndsverkloven. # 345
0 # Ingen kan nektes en jobb på grunn av hudfargen sin # Det er forbudt i likestillings- og diskrimineringsloven. # 345
1 # Mobilen skal ligge i skapet i skoletiden på denne skolen # Skolen har bestemt det. Det er skrevet ned og gjelder bare der.
1 # I klubben må alle ha med leggskinn på trening # Klubben har laget regelen for dem som er med.
1 # Alle i biblioteket må levere bøkene innen fire uker # Biblioteket bestemmer lånetiden sin.
1 # I badehallen må alle dusje før de bader # Badehallen har laget regelen og hengt den opp.
1 # Hjemme hos Ola er det leggetid klokka ni # De voksne i familien har bestemt det.
1 # I sjakk får løperen bare gå på skrå # Det er en spilleregel. Den gjelder bare i spillet.
1 # Klassen har avtalt at alle rekker opp hånda # Klassen har laget en avtale som gjelder i timene.
1 # På hytta skal den som kommer sist, hente ved # Familien har bestemt det selv.
1 # I borettslaget er det stille etter klokka 23 # Husordensreglene gjelder for dem som bor der. # 345
1 # Lånekortet kan ikke lånes bort til andre # Biblioteket bestemmer det for sine egne kort. # 345
2 # Man sier takk når man får en gave # Ingen har vedtatt det, men de fleste forventer det.
2 # Man stiller seg bakerst i køen # Det står ikke i noen lov, men folk blir irriterte om du sniker.
2 # Man rekker ikke tunge til naboen # Det er vanlig folkeskikk.
2 # Man hvisker på kino # Vi venter at folk viser hensyn.
2 # Man tar av seg skoene når man kommer på besøk # Det er vanlig i Norge, men ikke i alle land.
2 # Man holder døra for den som kommer rett bak # Det er høflig, men ingen kan straffe deg.
2 # Man setter seg ikke rett ved en fremmed på en tom buss # Mange i Norge reagerer på det, enda ingen har skrevet det ned.
2 # Man svarer når noen hilser # Det forventes, men er ikke vedtatt.
2 # Man snakker ikke høyt i telefonen på venterommet # Folk forventer at du tar hensyn. # 345
2 # Man kler seg i mørke eller rolige klær i begravelse # Det er en skikk. Den er ikke lik i alle land. # 345`, { sp: "Er det en lov, en regel eller en norm?", en: t => `Lov, regel eller norm?\n\n«${t}»`, alle: k => `Velg alle som er **${{ Lov: "lover", Regel: "regler", Norm: "normer" }[k]}**.`, hint: "Hvem har bestemt det? Stortinget, noen for sitt eget sted, eller ingen bestemt?" });
const FOLGE = kurvene(["Straff eller bot", "Beskjed fra den som har ansvar", "Sure blikk eller kritikk"], `
0 # En mann stjeler en sykkel # Tyveri er brudd på loven.
0 # En sjåfør kjører altfor fort # Farten er bestemt i loven, og politiet kan gi bot.
0 # Noen knuser vinduene på en buss med vilje # Hærverk er brudd på loven.
0 # En voksen kjører bil uten førerkort # Det er forbudt i hele landet.
0 # Et firma lar være å betale skatt # Skatteloven gjelder også for firmaer. # 345
0 # Noen lurer til seg penger på nettet # Svindel er brudd på loven, også på nett. # 345
1 # Du spiller fotball der skolen har bestemt at det skal være stille # Skolen har laget regelen, så læreren sier fra.
1 # Du løper på kanten i svømmehallen # Badevakten passer på reglene der.
1 # Du leverer en bok to uker for sent # Biblioteket sender en påminnelse.
1 # Du har glemt leggskinn på trening # Treneren sier fra, og kanskje må du se på.
1 # Du bruker mobilen i timen når det ikke er lov på skolen # Skolen har regler om hva som skjer da.
1 # Du tar en ekstra tur når spillet sier at det er din venns tur # Den andre spilleren eller dommeren sier fra.
2 # Du sniker i køen på butikken # Køen er en norm. Folk blir irriterte.
2 # Du sier ikke takk for gaven # Ingen straffer deg, men giveren kan bli lei seg.
2 # Du snakker høyt midt i filmen på kino # De som sitter rundt, blir forstyrret og hysjer.
2 # Du svarer ikke når naboen hilser # Naboen kan synes at det er uhøflig.
2 # Du rekker hånda over tallerkenen til andre for å ta mat # Det regnes som dårlig bordskikk.
2 # Du tar det siste kakestykket uten å spørre # Det er ikke forbudt, men de andre kan bli skuffet.`, { sp: "Hva er den mest vanlige følgen?", en: x => x, alle: k => `Velg alt der den vanligste følgen er **${liten1(k)}**.`, hint: "Er det brudd på en lov, en regel eller en norm?" });
const LOVORD = begreper(`
lov # noe Stortinget har vedtatt, og som gjelder hele landet
regel # noe som er bestemt for et sted, et spill eller en gruppe
norm # en forventning om hvordan folk skal oppføre seg
Stortinget # vedtar lovene i Norge
politiet # passer på at lovene blir fulgt
domstolen # avgjør om noen er skyldig, og hvilken straff de får
bot # pengestraff
plikt # noe du må gjøre
rettighet # noe du har krav på
sanksjon # det som skjer når noen bryter eller følger en norm # 345
Grunnloven # den viktigste loven i Norge, fra 1814 # 2345
kriminell lavalder # alderen da man kan straffes, 15 år i Norge # 2345`);
const LOVSPM = lesQ(`
12 # Hvem vedtar lovene i Norge? # Stortinget # Kongen alene|Politiet ~ Politiet passer på at lovene blir fulgt.|Rektorene på skolene # Vi velger dem som sitter på Stortinget. Slik er folket med på å bestemme lovene.
12 # Hvem passer på at folk følger lovene til daglig? # Politiet # Stortinget ~ Stortinget lager lovene.|Museene|Bibliotekene # Politiet stopper den som bryter loven, og undersøker hva som har skjedd. #  # 👮
12 # Hvorfor har spill regler? # For at alle skal vite hva som gjelder # For at spillet skal bli dyrere|For at den yngste alltid skal vinne|For at ingen skal ha det gøy # Uten regler blir det krangel om hvem som vant. # Tenk deg fotball der alle har sine egne regler.
23 # Hva er den viktigste forskjellen på en lov og en norm? # Loven er vedtatt, normen er ikke det # Loven er eldre enn normen|Normen er vedtatt, loven er ikke det|Normen gjelder bare for barn # En lov er skrevet ned, og brudd kan straffes. En norm er noe folk forventer uten at det er vedtatt.
23 # Hvem avgjør om en person er skyldig i noe ulovlig? # Domstolen # Politiet ~ Politiet undersøker saken, men dømmer ikke.|Avisene|Naboene # Politiet etterforsker, og domstolen dømmer. At de er skilt fra hverandre, gjør det tryggere for alle. # Den som leter etter spor, er ikke den som dømmer.
234 # I noen land tar man av seg skoene på besøk, i andre er det rart. Hva viser det? # Normer er ulike fra sted til sted # Noen land har glemt å lage normer|Sko er forbudt i noen land|Normer er alltid like # Normer læres av dem vi vokser opp sammen med. Derfor kan folk misforstå hverandre uten å mene noe galt. # Er normen den samme overalt?
234 # Før var det vanlig å røyke inne på kafé i Norge. Nå er det forbudt. Hva har skjedd? # Loven er endret fordi vi vet mer # Kafeene har glemt å kjøpe askebeger|Normer og lover endrer seg aldri|Folk sluttet å gå på kafé # Forskning viste at røyk skader også dem som sitter ved siden av. I 2004 ble røyking på serveringssteder forbudt. # Hva har forskerne funnet ut om røyk?
345 # Hva kan skje i et samfunn der loven gjelder for noen, men ikke for de mektige? # Folk mister tilliten til dem som styrer # Alle blir snillere mot hverandre|Folk slutter å bry seg om hvem som styrer|Lovene blir lettere å huske # At loven er lik for alle, er en grunnpilar i et demokrati. Ellers kan de mektige gjøre som de vil. # Ville du synes at det var rettferdig?
345 # En regel på skolen er at ingen kan gå ut av skolegården. Hvilken grunn er best? # De voksne kan passe på at alle er trygge # Rektor liker å bestemme|Læreren slipper å telle elevene etterpå|Utenfor er det forbudt å gå # En god regel har en grunn som kan forklares. Da er det også lettere å følge den. # Hva har skolen ansvar for?
345 # Hvordan kan elever få endret en regel som virker dårlig? # Ta den opp i elevrådet med gode grunner # Bryte den sammen med mange andre elever|Rive ned plakaten den står på|Si at regelen ikke finnes # Elevrådet kan foreslå endringer. Det er demokrati i praksis: Man argumenterer og finner en løsning sammen. # Hvem snakker for elevene på skolen?
45 # Rosa Parks nektet i 1955 å gi fra seg setet på bussen til en hvit mann, enda loven i byen krevde det. Hva kan vi lære av det? # En lov kan være urettferdig # Alle lover er rettferdige|Man bør aldri følge noen lover|Lover om buss er ikke viktige # Etter store protester og en rettssak ble loven opphevet i 1956. Hun gjorde det åpent og fredelig, og hun tok følgene av det. # Var loven den samme for alle?
45 # Hva er forskjellen på 14 og 15 år når det gjelder straff i Norge? # Fra 15 år kan man bli straffet etter loven # Fra 15 år kan man vedta lover|Fra 14 år kan man selv bestemme straffen sin|Det er ingen forskjell # Den kriminelle lavalderen er 15 år. Yngre barn kan ikke straffes, men barnevernet og politiet kan snakke med dem og familien. # Det finnes en aldersgrense for straff.
5 # Mange krysser veien på rødt lys når det ikke kommer biler. Hva har skjedd med loven og normen? # Loven er den samme, men normen er en annen # Loven er opphevet når folk bryter den|Normen er strengere enn loven|Det finnes ikke lenger noen lov # Mange synes det er greit, men loven gjelder fortsatt. Særlig små barn kan bli lurt til å følge etter. # Hva står i loven, og hva gjør folk?
5 # Tenk deg en øy uten lover. Hva ville folk trolig gjøre etter en stund? # Lage noen felles regler # Glemme å snakke sammen|Slutte å bli uenige|Trives best uten avtaler # Når mange lever sammen, må de dele mat, plass og arbeid. Uten avtaler ville den sterkeste bestemme. # Hva gjør folk når de krangler om mat og plass?
5 # Klassen skal lage en ny regel for ballbanen. Hvilket forslag er mest rettferdig? # Trinnene bytter på dager etter en liste # Den sterkeste bestemmer hver dag|De eldste har alltid banen|Den som kommer først, kan jage de andre # Når alle får like mye tid, og det er bestemt på forhånd, blir det mindre krangel. # Hvilket forslag gir alle det samme?`);
const LOVREK = rekkene(`
234 # Hvordan blir en ny lov til i Norge? Sett i rekkefølge. # Regjeringen lager et forslag|En gruppe på Stortinget går gjennom forslaget|Stortinget stemmer over det|Kongen i statsråd godkjenner loven|Loven begynner å gjelde # Noen må foreslå før noen kan stemme.
345 # En sykkel blir stjålet. Hva skjer videre? Sett i rekkefølge. # Eieren anmelder tyveriet|Politiet undersøker saken|En mistenkt må møte i retten|Domstolen bestemmer straffen # Hva må eieren gjøre først?
123 # Klassen vil ha en ny regel om fotballbanen. Sett i rekkefølge. # Noen foreslår en regel|Klassen diskuterer forslaget|Alle stemmer|Regelen blir hengt opp # Først må noen komme med en idé.`);
const RE = { s: LRN.s, v: LRN.v, f: LRN.f, t: FOLGE.s, u: FOLGE.f, q: spm(LOVSPM, "Hvem har bestemt det, og hvorfor?"), r: LOVREK, b: LOVORD.p, o: LOVORD.o };
femte({
  id: "sf5-regler", kap: "Sammen med andre", navn: "Lover, regler og normer", ikon: "⚖️", om: "Hvem bestemmer hva som er lov, og hva skjer hvis vi bryter det?",
  forklar: () => [
    { t: "Når mange lever sammen, må vi vite hva vi kan vente av hverandre. Til det har vi **lover, regler og normer**.", f: F.tabell([["", "Hvem har bestemt?", "Hvor gjelder det?"], ["Lov", "Stortinget", "i hele landet"], ["Regel", "de som styrer stedet", "bare der"], ["Norm", "ingen bestemt", "der folk forventer det"]]) },
    { t: "En **lov** blir vedtatt av Stortinget, som vi har valgt. Du kan ikke velge om du vil følge den. En **regel** kan skolen, klubben eller familien lage.", f: F.flyt(["Regjeringen foreslår en lov", "Stortinget diskuterer og stemmer", "Loven gjelder for alle"]) },
    { t: "En **norm** står ikke skrevet noe sted, men alle merker når den blir brutt. Snik i køen, så får du sure blikk!", f: em("🧍🧍🧍🚶") },
    { t: "Hva skjer hvis vi bryter dem? Bryter du en lov, kan du få bot eller straff. Bryter du en regel, sier den som har ansvaret, fra. Bryter du en norm, blir folk skuffet.", f: F.tabell([["Du bryter en …", "Da kan du få …"], ["lov", "bot eller straff"], ["regel", "beskjed eller utvisning"], ["norm", "sure blikk"]]) },
    { t: "Lover beskytter også **deg**. Ingen har lov til å slå deg, og du har rett til å gå på skole. Og lover kan endres når vi finner ut at de er dårlige.", f: em("🛡️") },
    { t: "**Vanlig feil:** Å kalle alt for «regler». Spør: Kan politiet gjøre noe med det? Da er det en lov. Står det på en plakat i svømmehallen? Da er det en regel. Er det bare sånn «man gjør»? Da er det en norm." }
  ],
  oppgave: blanding(["ssvftbqqr", "sfvttbqqr", "sfvtuqqro", "sftuqqqrb", "sfuqqqqro"], RE),
  rask: raskAv(`Vedtar lovene # Stortinget
Passer på lovene # Politiet
Avgjør skyld og straff # Domstolen
Pengestraff # Bot
Noe du må gjøre # Plikt
Noe du har krav på # Rettighet
Å si takk # Norm
Å ikke stjele # Lov
Dusje før du bader # Regel
Å stå i kø # Norm
Stoppe på rødt lys # Lov
Lånetid på biblioteket # Regel`)
});

/* ---------- Konflikter ---------- */
const BUDSKAP = kurvene(["Jeg-budskap", "Du-budskap"], `
0 # Jeg blir lei meg når jeg ikke får være med # Den sier hva jeg føler, uten å angripe.
0 # Jeg blir stresset når det er så mye bråk # Den forteller hvordan det er for meg.
0 # Jeg ble sint fordi boka mi ble våt # Den handler om følelsen og det som skjedde.
0 # Jeg vil gjerne at vi bytter på å bestemme # Den sier hva jeg ønsker.
0 # Jeg synes det var vondt at dere lo # Den forteller hvordan det kjentes.
0 # Jeg trenger litt tid før jeg kan snakke om det # Den sier hva jeg trenger.
0 # Jeg blir usikker når jeg ikke får svar # Den sier hva jeg føler, og når.
0 # Jeg blir skuffet når avtalen ikke holdes # Den sier hva jeg føler, og hva det gjelder.
1 # Du ødelegger alltid alt # «Alltid» stemmer nesten aldri, og den andre må forsvare seg.
1 # Du er så barnslig # Den angriper personen, ikke det som skjedde.
1 # Du bryr deg bare om deg selv # Den påstår noe om hva den andre tenker.
1 # Du hører aldri etter # «Aldri» gjør at den andre begynner å krangle om det.
1 # Det er din skyld at vi tapte # Den legger all skyld på én.
1 # Du er den verste på laget # Den sårer og løser ingenting.
1 # Du får alltid viljen din # Den anklager uten å si hva du ønsker.
1 # Du er alltid så sur # Den setter merkelapp på den andre.`, { sp: "Er det et jeg-budskap eller et du-budskap?", en: x => x, alle: (k, i) => i ? "Velg alle som er **du-budskap**, altså anklager." : "Velg alle som er **jeg-budskap**.", hint: "Forteller setningen om egne følelser, eller angriper den den andre?" });
const DEMP = kurvene(["Demper konflikten", "Gjør konflikten større"], `
0 # Spørre: «Hva skjedde, sett fra din side?» # Da føler den andre at noen lytter.
0 # Ta en pause og puste før du svarer # Når vi er rolige, tenker vi bedre.
0 # Si unnskyld for det du selv gjorde galt # Det viser at du tar ansvar for din del.
0 # Foreslå at dere bytter på # Da får begge noe av det de vil ha.
0 # Hente en voksen som kan hjelpe dere å snakke sammen # En som står utenfor, kan være rettferdig.
0 # Snakke om det som skjedde, ikke om hvordan den andre er # Da slipper ingen å føle seg angrepet.
0 # Gjenta det den andre sa, for å sjekke at du forsto # Mange konflikter er misforståelser. # 345
0 # Finne ut hva dere er enige om # Det gir et sted å begynne. # 345
1 # Samle venner som skal være på din side # Da blir to som er uenige, til to lag.
1 # Sende sinte meldinger om kvelden # Tekst uten stemme blir lett misforstått.
1 # Ta opp alt som har skjedd før # Da blir én sak til ti.
1 # Rope så alle hører det # Den andre mister ansikt og roper tilbake.
1 # Le når den andre blir lei seg # Det sårer og gjør sinnet større.
1 # Ødelegge noe som den andre eier # Hevn fører ofte til ny hevn.
1 # Legge ut om krangelen på nettet # Da blander mange seg inn, og det er vanskelig å stoppe. # 345
1 # Late som ingenting, men være sur i flere uker # Da vet ikke den andre hva som er galt. # 345`, { sp: "Hva gjør handlingen med konflikten?", en: x => x, alle: k => `Velg alt som **${liten1(k)}**.`, hint: "Hvordan ville den andre reagert?" });
const ARSAK = kurvene(["Knapphet: for lite av noe", "Misforståelse", "Ulike verdier eller meninger"], `
0 # To klasser vil bruke den samme banen i friminuttet # Det er bare én bane.
0 # Søsken krangler om hvem som skal få sitte foran i bilen # Det er bare én plass foran.
0 # Tre venner og to kinobilletter # Det er for få billetter.
0 # To land vil bruke vannet i den samme elva # Det er ikke nok vann til alle. # 2345
0 # Alle på gruppa vil ha den eneste pc-en # Det er bare én maskin.
0 # To bønder vil ha beite på den samme sletta # Det er for lite beite. # 2345
0 # Alle vil snakke først når læreren har fem minutter # Det er for lite tid.
1 # Mia tror at Emil lo av henne, men han lo av en video # Hun tolket latteren feil.
1 # En melding uten smilefjes ble lest som sint # Skrift mangler stemme og ansikt.
1 # Ali møtte klokka fem, men de andre mente klokka fire # De hadde hørt ulikt om klokkeslettet.
1 # Sara hilste ikke, for hun hadde ikke sett deg # Det så ut som noe annet enn det var.
1 # Læreren sa «ta med mat», og bare noen forsto at det gjaldt alle # Beskjeden ble oppfattet ulikt.
1 # Jonas leverte ballen til feil person og ble kalt tyv # Ingen visste hva han hadde ment. # 345
2 # Noen vil bygge vei gjennom skogen, andre vil verne den # De synes ulike ting er viktigst.
2 # Én i familien vil spise vegetarisk, en annen vil ikke det # De har ulike meninger om mat.
2 # Foreldre er uenige om hva som er rett leggetid # De har ulikt syn på oppdragelse.
2 # Klassen er uenig om det er greit å fiske og slippe ut igjen # De har ulike tanker om dyr.
2 # To partier er uenige om hvor høy skatten bør være # De har ulike ideer om et godt samfunn. # 345
2 # Noen synes at butikker bør være stengt på søndag, andre ikke # De er uenige om hva som er viktigst. # 345`, { sp: "Hva er den viktigste årsaken til konflikten?", en: t => `Hva er årsaken til denne konflikten?\n\n«${t}»`, alle: k => `Velg alle konfliktene som mest kommer av **${{ K: "for lite av noe", M: "misforståelse", U: "ulike verdier eller meninger" }[k[0]]}**.`, hint: "Ville konflikten blitt borte om det var nok til alle? Eller om alle visste hva som egentlig ble sagt?" });
const TRAPP = [["To venner er uenige om reglene i et spill", "Den ene sier at den andre jukser", "De slutter å snakke om spillet og kaller hverandre stygge ting", "Hver av dem samler venner på sin side", "To hele gjenger er uvenner"], ["Naboen spiller høy musikk en kveld", "Familien over blir irritert, men sier ingenting", "De banker hardt i gulvet", "De henger opp en sint lapp i trappa", "Ingen i oppgangen hilser på hverandre"], ["Et land bygger en demning i en elv", "Landet lenger ned får mindre vann", "De to landene anklager hverandre", "Begge sender soldater til grensen"], ["Emma glemmer å svare på en melding", "Vennen tror at Emma er sur", "Vennen sender en sint melding tilbake", "Emma viser meldingen til hele klassen"]];
FIG.chat1 = () => F.chat([["Mia", "Kommer du snart eller"], ["Emil", "ja"], ["Mia", "Ok da. Hvis du ikke GIDDER så"], ["Emil", "hæ? jeg sa jo ja"]]);
FIG.chat2 = () => F.chat([["Ali", "Du har fortsatt boka mi"], ["Sara", "Slapp av, da"], ["Ali", "Du er en TYV"], ["Sara", "Og du er verdens gjerrigste"]]);
FIG.benk = () => F.kilde("Fjerde trinn: «Vi har ingen steder å være.»\nSjuende trinn: «Vi har alltid hatt benken ved vinduet.»", { slag: "Fra et elevrådsmøte", hvem: "Referat (oppdiktet)" });
FIG.elv = () => F.kilde("Landet øverst ved elva vil bygge demning og lage strøm. Landet nederst er redd for at åkrene tørker ut.", { slag: "avis", tittel: "To land og én elv (oppdiktet)" });
const KONFSPM = lesQ(`
12 # Hva er en konflikt? # En uenighet som er blitt vanskelig # Det samme som en krig ~ Krig er en voldelig konflikt, men de fleste konflikter er uten vold.|Når noen er enige om alt de gjør|En lek der bare én kan vinne # Folk kan være uenige uten at det blir en konflikt. Det blir en konflikt når uenigheten begynner å plage noen. # Det er mer enn å være uenig, men det trenger ikke å være krig.
12 # Er alle konflikter farlige? # Nei, mange fører til noe bedre # Ja, alle ender med slåsskamp|Ja, for ingen løser dem|Nei, for det finnes ikke konflikter # Når en konflikt blir løst på en god måte, lærer vi noe om hverandre, og urettferdige ting kan bli endret. # Kan du huske en krangel som endte godt?
123 # Du er veldig sint. Hva er lurt å gjøre **før** du svarer? # Puste og telle til ti # Finne det verste du kan si|Skrive alt på nettet|Spørre hvem som er på ditt lag # Når vi er svært sinte, er det vanskelig å tenke klart. En liten pause hjelper. # Hva gjør at kroppen roer seg?
23 # Hva gikk galt mellom Mia og Emil? # Mia leste «ja» som om Emil var sur # Emil hadde skrevet at han ikke ville komme|Emil skrev noe stygt|Mia hadde ikke fått svar # Et kort «ja» kan høres surt ut på skjermen. Hadde de snakket sammen, ville Mia hørt at Emil var blid. # Hva svarte Emil egentlig? # chat1
234 # Hva burde Ali ha skrevet i den tredje meldingen? # Jeg trenger boka til i morgen, kan du ta den med? # Du er alltid sånn med tingene mine, hver eneste gang!|Alle i klassen skal få vite at du stjeler bøker|Nå tar jeg sekken din, så er vi skuls # Da sier han hva han trenger, uten å angripe Sara. Det er lett å svare ja på. # Hva er det Ali egentlig vil? # chat2
234 # Hva er en megler? # En som hjelper partene å finne en løsning selv # En som bestemmer hvem som vinner ~ Det er en dommer.|En som forsvarer den som har minst skyld|En som straffer begge to # Megleren er nøytral, lytter til begge og hjelper dem med å snakke sammen. # Megleren er ikke på noens side.
234 # Hva vil de to trinnene egentlig, begge to? # Et sted å være i friminuttet # At den andre gruppen skal bytte skole|At benken skal males i ny farge|At ingen skal få sitte ned # Når vi finner det begge trenger, blir det lettere å finne en løsning, for eksempel en benk til. # Hva ligger bak det de sier? # benk
345 # Hvilken løsning på konflikten om benken er et **kompromiss**? # De bruker den annenhver uke # Sjuende trinn får beholde den|Fjerde trinn får den for alltid|Benken blir kastet # I et kompromiss gir begge litt etter, og begge får noe. # Hvem får noe, og hvem må gi noe? # benk
345 # Hva er forskjellen på en konflikt og mobbing? # Ved mobbing er det en som ikke kan forsvare seg # Konflikter er alltid verre enn mobbing|Mobbing er bare en stor misforståelse|Det er ingen forskjell # I en konflikt er partene omtrent jevnbyrdige. Mobbing er at noen blir plaget gang på gang. Da er det aldri offerets ansvar å løse det. Voksne på skolen må stoppe det. # Er de to partene like sterke?
345 # Hvordan ble Norge og Sverige enige da unionen tok slutt i 1905? # De forhandlet i stedet for å gå til krig # De trakk lodd om hvem som skulle vinne|Danmark bestemte hva som skulle skje|De sluttet å snakke sammen for alltid # Begge landene hadde soldater ved grensen, men de møttes i Karlstad og forhandlet. Begge måtte gi seg på noe. # Det ble ikke krig.
345 # Hva gjør De forente nasjoner (FN) når to land er i konflikt? # Prøver å få landene til å snakke sammen # Bestemmer hvem som skal vinne|Tar over styret i landene til de er enige|Later som ingenting # FN er et sted der landene kan forhandle. FN kan også sende folk som passer på at en fredsavtale blir holdt. # FN ble laget for å hindre nye kriger.
45 # Hvilken løsning på konflikten om elva er mest varig? # En avtale om hvor mye vann hvert land får # At landet øverst bygger enda en demning|At landet nederst river demningen om natta|At de venter til elva er tørr # Når begge har skrevet under på en avtale, vet alle hva som gjelder. Over hele verden finnes det slike avtaler om elver. #  # elv
45 # Hvorfor er det ofte lurt å spørre «hvorfor vil du ha det?» i en konflikt? # Grunnene kan være ulike, og da får kanskje begge viljen sin # Da må den andre innrømme at hen tar feil|Da går tiden fortere til noen gir opp|Da får du vite hvem som har rett, og hvem som bør gi seg # To krangler om en appelsin. Den ene vil ha saften, den andre skallet til en kake. Da kan begge få alt de trenger! # Tenk på to som vil ha den samme appelsinen.
5 # Du er god venn med begge som krangler. Hva er mest nyttig å si? # Vil dere at jeg skal bli med når dere snakker sammen? # Jeg vet hvem av dere som har rett, vil dere høre?|Bli venner nå, ellers går jeg fra dere begge|Den andre sa noe stygt om deg i går # Du tar ikke parti, og du tvinger ingen. Er det for vanskelig, kan du hente en voksen. # Hvordan kan du hjelpe uten å velge side?
5 # Kvinner i Norge måtte kjempe i mange år for å få stemmerett. Hva viser det om konflikter? # At en konflikt kan føre til mer rettferdighet # At uenighet alltid gjør et samfunn dårligere|At alle var enige fra starten|At den som er stillest, får det til # De holdt møter, skrev i aviser og samlet underskrifter. Uten uenigheten hadde ingenting forandret seg. # Hva ble bedre til slutt?`);
const KONFREK = rekkene(`
123 # Hvordan foregår en megling? Sett i rekkefølge. # Megleren forklarer reglene for samtalen|Hver av dem forteller hva som skjedde|De foreslår løsninger|De blir enige om en avtale # Først må alle vite hvordan samtalen skal være.
234 # Hvordan kan du løse en krangel med en venn? Sett i rekkefølge. # Ta en pause til du er rolig|Si hva du føler og hva du ønsker|Lytt til hva vennen din sier|Finn en løsning dere begge kan leve med # Er det lurt å snakke mens du er rasende?
345 # Hvordan kan to land løse en konflikt? Sett i rekkefølge. # Landene slutter å true hverandre|De møtes sammen med en megler|De skriver en avtale|Andre land passer på at avtalen blir holdt # Hva må stoppe før de kan møtes?`);
const KN = {
  t: (n, r) => { const l = r.av(TRAPP), s = n < 3 ? l.slice(0, 4) : l; return { type: "rekke", sp: "Hvordan vokste konflikten? Sett i rekkefølge fra den minste til den største.", svar: s, hint: "Den begynner med noe lite, som én uenighet.", losning: { t: `Konflikten kunne vært stoppet tidlig. Jo lenger det går, jo flere blir dratt inn, og jo vanskeligere blir det å bli venner igjen.`, f: F.flyt(s) } }; },
  b: BUDSKAP.s, c: BUDSKAP.f, d: DEMP.s, e: DEMP.f, a: ARSAK.s, v: ARSAK.v, w: ARSAK.f, q: spm(KONFSPM, "Hva trenger hver av dem egentlig?"), r: KONFREK
};
femte({
  id: "sf5-konflikt", kap: "Sammen med andre", navn: "Når vi er uenige", ikon: "🤝", om: "Hvorfor konflikter oppstår, og hvordan de kan løses.",
  forklar: () => [
    { t: "Alle mennesker blir uenige. Det er helt vanlig! Det blir en **konflikt** når uenigheten begynner å plage noen. Målet er ikke å slippe konflikter, men å løse dem godt.", f: em("🙂⚡🙃") },
    { t: "Ofte finnes det en av disse årsakene bak. Finner du årsaken, er du nesten halvveis til løsningen.", f: F.tabell([["Årsak", "Eksempel"], ["for lite av noe", "to lag og én bane"], ["misforståelse", "en melding blir lest feil"], ["ulike meninger", "bygge vei eller verne skogen"]]) },
    { t: "En konflikt kan vokse som en trapp. Jo høyere opp, jo flere blir med, og jo vanskeligere er det å komme ned igjen. Derfor er det lurt å ta tak i den tidlig.", f: F.flyt(TRAPP[0]) },
    { t: "Prøv et **jeg-budskap**: Si hva *du* føler, og hva du ønsker. Et **du-budskap** er en anklage. Da begynner den andre å forsvare seg i stedet for å lytte.", f: F.tabell([["Du-budskap", "Jeg-budskap"], ["Du ødelegger alltid alt!", "Jeg ble lei meg da tårnet falt"], ["Du hører aldri etter!", "Jeg vil gjerne få snakke ferdig"]]) },
    { t: "Klarer dere det ikke selv, kan en **megler** hjelpe. Megleren bestemmer ikke hvem som har rett. Land gjør det samme: De forhandler og skriver avtaler.", f: F.flyt(["Hver av dem forteller", "Hva trenger hver av dem?", "De foreslår løsninger", "De skriver en avtale"]) },
    { t: "**Viktig:** Mobbing er ikke en konflikt. Blir noen plaget gang på gang, er det ikke noe de skal løse selv. Da må en voksen på skolen stoppe det. Du kan også ringe Alarmtelefonen for barn og unge på **116 111**, hele døgnet." }
  ],
  oppgave: blanding(["bbdvaqrtq", "bcdeavqqrt", "cdeawqqqrt", "cewaqqqqrt", "cewaqqqqrt"], KN)
});

/* ---------- Mangfold ---------- */
const MINORD = begreper(`
urfolk # folk som levde i et område før dagens stat ble til
nasjonal minoritet # gruppe med egen kultur og lang historie i landet
minoritet # en gruppe som er færre enn de andre # 2345
majoritet # den største gruppen i et samfunn # 2345
fordom # å ha bestemt seg for hvordan noen er, før man kjenner dem
diskriminering # å bli behandlet dårligere på grunn av hvem man er
identitet # det som gjør deg til deg
inkludering # å sørge for at alle får være med
universell utforming # laget slik at flest mulig kan bruke det # 345
likeverd # at alle mennesker er like mye verdt
tospråklig # bruker to språk til daglig`);
const GRUPPER = [["Samene", "er urfolk i Norge, og 6. februar er nasjonaldagen deres"], ["Kvenene, eller de norskfinske", "kom fra områder i dagens Finland og Nord-Sverige, og bosatte seg mest i Nord-Norge"], ["Jødene", "er både et folk og en religiøs gruppe, med synagoger og hebraiske bønner"], ["Skogfinnene", "kom på 1600-tallet og dyrket rug i jord der skogen var brent"], ["Romanifolket, eller taterne", "har reist rundt i Norge i flere hundre år, blant annet med båt og hest"], ["Rom", "snakker romanes, og de første familiene kom til Norge på 1800-tallet"]];
FIG.lag = () => F.soyler([["Fotball", 9], ["Musikk", 6], ["Koding", 5], ["Dans", 4]], { enhet: "barn" });
FIG.stil = () => F.kilde("Hjemme snakker vi tamil. På skolen snakker jeg norsk. Når jeg teller i hodet, bytter jeg språk midt i. Mamma sier at jeg har to nøkler til verden.", { slag: "Fra en skolestil", hvem: "Priya, 10 år (oppdiktet)" });
FIG.rampe = () => F.kilde("Trappa ved inngangen er byttet ut med en rampe. «Jeg trengte den til rullestolen,» sier Jonas. «Men nå bruker alle den: de med barnevogn, de med koffert og han som brakk beinet.»", { slag: "avis", tittel: "Ny inngang på skolen", hvem: "Lokalavisen (oppdiktet)" });
const MANGPAR = begreper(`
6. februar # samenes nasjonaldag
17. mai # Norges grunnlovsdag
id # fest når fastemåneden i islam er slutt
påske # kristen fest om Jesu død og oppstandelse
divali # lysfest for blant annet hinduer
hanukka # jødisk lysfest i åtte dager
vesak # buddhistisk fest om Buddhas liv
8. mars # den internasjonale kvinnedagen
kvenfolkets dag # 16. mars
3. desember # FNs dag for mennesker med funksjonsnedsettelse`);
const MANGSPM = lesQ(`
12 # Hva betyr mangfold? # At mennesker er ulike på mange måter # At det er mange mennesker på ett sted|At alle må være like|At noen er bedre enn andre # Vi kan være ulike i språk, tro, familie, kropp, interesser og hva vi synes er gøy. # Ordet har «mange» i seg.
12 # Hvilket folk er urfolk i Norge? # Samene # Skogfinnene ~ Skogfinnene er en nasjonal minoritet.|Nordmennene|Vikingene # Samene bodde i Sápmi før Norge fikk de grensene landet har i dag. Derfor har samene status som urfolk. # De har egne språk og eget flagg.
12 # Hva kan være en familie? # Mennesker som hører sammen og tar vare på hverandre # Bare mor, far og to barn|Bare mennesker som er i slekt og har samme etternavn|Bare folk som bor i samme hus hele tiden # Noen bor med én forelder, noen med to mammaer eller to pappaer, noen med fosterforeldre eller besteforeldre. #  # 🏡
123 # En ny gutt i klassen snakker lite norsk. Hva hjelper mest? # Å spørre om han vil være med i leken # Å snakke veldig høyt til ham|Å vente til han kan norsk godt nok til å leke|Å le når han sier feil # Man lærer språk best sammen med andre. Og en lek trenger ofte få ord.
234 # Hvor mange nasjonale minoriteter er det i Norge? # Fem # Én|Tre|Femti # Det er jøder, kvener (norskfinner), skogfinner, romanifolket (taterne) og rom. Samene har status som urfolk. # Tell dem du husker: jøder, kvener, skogfinner …
234 # Hva forteller Priya om språk? # At det er en styrke å kunne to språk # At hun ikke kan norsk|At hun må velge ett av språkene|At tamil er vanskeligere enn norsk # «To nøkler til verden» betyr at hun kan snakke med flere og forstå mer. # Hva mener moren med nøkler? # stil
234 # Hva er riktig om rampen på skolen? # Den ble nyttig for mange flere enn Jonas # Den gjorde det verre for alle andre|Den kan bare brukes av rullestoler|Den gjorde at skolen ble stengt # Når noe lages slik at flest mulig kan bruke det, heter det universell utforming. # Hvem bruker rampen nå? # rampe
345 # Hvem er det som har «problemet» når en i rullestol møter en trapp? # Bygningen, som ikke passer for alle # Personen, som burde ha tatt en annen vei|Ingen, for slik er det bare|Arkitekten, som var for snill # Med en rampe er det ikke noe problem lenger. Samfunnet kan lage hindringer, og samfunnet kan fjerne dem. #  # rampe
345 # Hva er en fordom? # Å tro at man vet hvordan noen er, uten å kjenne dem # Å like noen bedre enn andre når man kjenner dem|Å være uenig med en venn om noe viktig|Å ha lest mye om et land man vil besøke # Fordommer gjør at vi ser en gruppe i stedet for et menneske. De blir ofte mindre når vi blir kjent. # Ordet betyr å dømme på forhånd.
345 # Staten i Norge har bedt samene, kvenene og romanifolket om unnskyldning. Hvorfor? # De ble presset til å gi opp språk og kultur # De fikk for mange fridager|De måtte betale for å snakke sitt eget språk|De ville ikke dele maten sin # Lenge var politikken at alle skulle bli like norske. Mange barn fikk ikke bruke språket sitt på skolen. Det kalles fornorsking. # Hva skjedde med språkene deres på skolen?
345 # Alle elever får den samme stolen, men Emil når ikke ned til gulvet. Hva er mest rettferdig? # Emil får en stol som passer # Alle får bytte stol med Emil|Emil må sitte som de andre|Alle må stå # Rettferdig er ikke alltid at alle får det samme. Det kan være at alle får det de trenger for å være med.
45 # Hva er vanskelig med å si «alle er velkommen» uten å gjøre noe mer? # Noen trenger mer enn et ord for å kunne være med # Det er forbudt å si slikt i Norge|Da vil bare de som er født i Norge, føle seg velkommen|Ordet velkommen har flere betydninger # Kanskje trengs en rampe, en tolk, billigere utstyr eller bare at noen kommer bort og sier hei.
45 # Vi har behov for å være oss selv **og** for å høre til. Når kan det bli vanskelig? # Når man må skjule noe for å bli godtatt # Når man har en venn som er lik en selv|Når man får være med på leken|Når man liker sitt eget navn # Et godt fellesskap har plass til at folk er ulike. Da slipper man å velge mellom å være seg selv og å være med.
45 # I flere kommuner står det to eller tre språk på skiltene, for eksempel norsk, samisk og kvensk. Hva er det viktigste skiltene viser? # At språkene hører til på stedet # At bilister ikke kan lese kart|At det var billig med store skilt|At stedet ligger i utlandet # Stedsnavnene er en del av historien. Når språket er synlig, blir det også lettere å ta vare på det. # Hvem har bodd der lenge?
5 # En klubb ser at bare barn med dyrt utstyr er med. Hvilket tiltak virker best? # Å ha utstyr som alle kan låne # Å be de andre om å spare|Å ha færre treninger|Å skrive «for alle» på plakaten # Tiltaket fjerner det som stenger folk ute. En fin plakat hjelper ikke hvis man ikke har ski.
5 # Noen sier: «Vi er alle like, så vi trenger ikke snakke om forskjeller.» Hva kan vi svare? # Vi er like mye verdt, men vi er ikke like # Vi er ikke like mye verdt|Vi bør late som om vi ikke ser forskjeller|Bare voksne er forskjellige # Likeverd betyr at alle har samme verdi. For at alle skal få være med, må vi likevel se at folk trenger ulike ting.`);
const BEHOV = kurvene(["Høre til i et fellesskap", "Få være seg selv"], `
0 # Amir blir spurt om å være med på laget # Han blir en del av gruppen.
0 # Hele klassen lærer noen ord på tegnspråk, så Nora kan være med i praten # Nå er språket felles.
0 # Bestefar får besøk hver søndag # Han er en del av familien, også når han er gammel.
0 # De andre flytter seg så Leo får plass ved bordet # Han blir tatt med.
0 # Naboene har dugnad og spiser vafler sammen # De blir kjent og hører sammen.
0 # Læreren deler i grupper, så ingen må sitte igjen til slutt # Alle er med fra starten.
0 # Koret synger en sang på språket til hver av dem # Alle er en del av koret. # 345
1 # Ida går med bunad når andre har kjole # Hun velger klær som betyr noe for henne.
1 # Sivert tør å si at han liker ballett # Han skjuler ikke hva han er glad i.
1 # Aisha velger selv om hun vil bruke hijab # Det er hennes tro og hennes valg.
1 # Elle bruker det samiske navnet sitt på skolen # Navnet er en del av hvem hun er.
1 # Kim vil helst lese alene i friminuttet i dag # Man kan ha ulike behov fra dag til dag.
1 # Tuva sier at hun ikke har lyst til å være med på moten # Hun velger selv.
1 # Oskar forteller åpent at han har to mammaer # Han slipper å skjule familien sin.
1 # Ravn sier nei til svinekjøtt på grunn av troen sin, og ingen maser # De andre respekterer valget. # 345`, { sp: "Hvilket behov handler det mest om?", en: x => x, alle: k => `Velg alt som mest handler om å **${liten1(k)}**.`, hint: "Handler det om å bli tatt med av andre, eller om å få velge selv?" });
const MANGP = lesP(`
123 # Alle mennesker er like mye verdt # Noen mennesker er mer verdt enn andre
123 # Man kan høre til i flere kulturer samtidig # Man kan bare høre til i én kultur
12 # Familier kan se ulike ut # En familie må ha to voksne og to barn
123 # Samene har status som urfolk i Norge # Samene kom til Norge for femti år siden
234 # Norsk tegnspråk er et eget språk # Tegnspråk er bare norsk med fakter
234 # Det finnes flere samiske språk # Alle samer snakker samme språk
2345 # Jøder er en av de nasjonale minoritetene i Norge # Det har aldri bodd jøder i Norge
234 # I Norge kan man fritt velge tro, eller ikke tro på noen gud # Alle i Norge må ha den samme troen
345 # Skogfinnene er en nasjonal minoritet # Skogfinner er et annet ord for finske turister
345 # Diskriminering er forbudt i Norge # Diskriminering er lov så lenge man er høflig
345 # Mange samer bor i byer og har vanlige yrker # Alle samer driver med rein
45 # Fordommer kan bli mindre når vi blir kjent # Fordommer kan aldri forandre seg
45 # Mange funksjonsnedsettelser synes ikke utenpå # Man kan alltid se om noen har en funksjonsnedsettelse`);
const MA = {
  g: (n, r) => { const l = r.trekk(GRUPPER, n < 4 ? 3 : 4); return r.sjanse(.5) ? { type: "par", sp: "Hvem er hvem? Sett sammen.", par: l.map(x => [x[0], x[1]]), hint: "Én av gruppene har nasjonaldag 6. februar. En annen har synagoger.", losning: l.map(x => `**${x[0]}** ${x[1]}.`).join("\n") } : { type: "valg", sp: `Hvem handler dette om?\n\n«De ${l[0][1]}.»`, svar: l[0][0], feil: [...l.slice(1), ...GRUPPER.filter(x => !l.includes(x))].slice(0, 3).map(x => x[0]), hint: "Se etter stedet, språket eller tiden som er nevnt.", losning: `**${l[0][0]}** ${l[0][1]}.` }; },
  s: BEHOV.s, f: BEHOV.f, k: MANGPAR.p, l: MANGPAR.o, p: sanne(MANGP, "Tenk på konkrete mennesker du vet om."), q: spm(MANGSPM, "Hva trengs for at alle skal kunne være med og samtidig være seg selv?"), b: MINORD.p, o: MINORD.o
};
femte({
  id: "sf5-mangfold", kap: "Sammen med andre", navn: "Mangfoldige Norge", ikon: "🧩", om: "Språk, tro, familier og folk. Alle trenger å høre til, og å være seg selv.",
  forklar: () => [
    { t: "**Mangfold** betyr at mennesker er ulike på mange måter. Alle er likevel **like mye verdt**. Det heter likeverd.", f: F.tabell([["Vi kan være ulike i …", "For eksempel"], ["språk", "norsk, samisk, polsk, tegnspråk"], ["tro og livssyn", "kristen, muslim, humanist"], ["familie", "én forelder, to pappaer, storfamilie"], ["kropp", "briller, rullestol, rødt hår"]]) },
    { t: "Norge har alltid hatt flere folk. **Samene** har status som urfolk. I tillegg er det fem **nasjonale minoriteter**, som har levd her lenge.", f: F.tabell([["Nasjonale minoriteter"], ["jøder"], ["kvener (norskfinner)"], ["skogfinner"], ["romanifolket (taterne)"], ["rom"]]) },
    { t: "Lenge ville staten at alle skulle bli like norske. Mange barn fikk ikke bruke språket sitt på skolen. Det kalles **fornorsking**. Staten har bedt om unnskyldning, og i dag har mange av språkene vern i loven.", f: F.flyt(["Barn får ikke bruke språket sitt", "Færre lærer språket", "Språket kan bli borte", "Nå: skoler, bøker og skilt på flere språk"]) },
    { t: "Alle har to behov på en gang: å **høre til** og å **være seg selv**. I et godt fellesskap slipper du å velge.", f: F.tabell([["Høre til", "Være seg selv"], ["bli spurt om å være med", "bruke navnet sitt"], ["ha en plass ved bordet", "ha sin egen tro og stil"]]) },
    { t: "Hvordan får vi alle med? Spør: Hva er det som **stenger noen ute**? En trapp, en pris, et språk? Så kan vi gjøre noe med akkurat det.", f: FIG.rampe() },
    { t: "**Vanlig feil:** Å tro at vi kjenner et menneske fordi vi vet hvilken gruppe det hører til. Folk i samme gruppe er også ulike. Spør heller, og bli kjent." }
  ],
  oppgave: blanding(["sskbqqpp", "sfkbgqqpl", "sfkgbqqpo", "sfggqqqpo", "sfgkqqqqpo"], MA),
  rask: raskAv(`6. februar # Samenes dag
17. mai # Grunnlovsdag
Urfolk i Norge # Samer
Kalles også norskfinner # Kvener
Kalles også tatere # Romanifolket
Har synagoger # Jøder
Den største gruppen # Majoritet
En mindre gruppe # Minoritet
Det som gjør deg til deg # Identitet
Å ta med alle # Inkludering
Å dømme uten å kjenne # Fordom
Brente skog og sådde rug # Skogfinner`)
});

/* ---------- Nettvett ---------- */
const DELE = kurvene(["Greit å dele", "Spør først", "Ikke del"], `
0 # Et bilde du har tatt av en regnbue # Det er ingen personer på bildet, og det er ditt eget.
0 # En tegning du selv har laget # Du bestemmer over det du har laget selv.
0 # Lenken til en god oppskrift # Lenken er åpen for alle.
0 # Et tips om en bok du likte # Det er din egen mening, og den skader ingen.
0 # Tiden da den åpne skolekonserten begynner # Det er informasjon for alle.
0 # Et bilde av pepperkakehuset ditt # Ingen personer og ingen adresse.
1 # Et bilde der venninnen din spiser is # Hun kan kjennes igjen, så hun bestemmer.
1 # En video av laget som jubler # Alle på videoen kan kjennes igjen.
1 # Et klassebilde # Alle på bildet skal få si ja eller nei.
1 # En morsom ting broren din sa # Kanskje synes ikke han at det er like morsomt.
1 # Et dikt som en venn har skrevet # Den som har laget noe, bestemmer over det.
1 # Et bilde fra bursdagen din med mange gjester # Spør gjestene, og de voksne til små barn. # 2345
2 # Passordet ditt til skolekontoen # Med passordet kan andre utgi seg for å være deg.
2 # Et bilde av en som gråter i garderoben # Det kan såre, og i garderoben skal alle være trygge for kamera.
2 # Adressen din til en du bare kjenner fra et spill # Du vet ikke hvem som egentlig er der.
2 # Et rykte om en i klassen # Ryktet kan være usant og gjøre stor skade.
2 # Kortnummeret til mamma # Da kan andre bruke pengene hennes.
2 # En hemmelighet du har fått fra en venn # Vennen stoler på deg. (Er hemmeligheten farlig for noen, skal du si det til en trygg voksen.)
2 # Et falskt bilde av en lærer laget med KI # Det kan såre og være ulovlig, også når det er ment som en spøk. # 345`, { sp: "Hva gjør du før du deler?", en: t => `Hva bør du gjøre?\n\n«${t}»`, alle: k => ({ G: "Velg alt som er **greit å dele** med en gang.", S: "Velg alt der du må **spørre noen først**.", I: "Velg alt du **ikke** bør dele." }[k[0]]), hint: "Er det andre mennesker med? Kan det skade eller såre noen?" });
const SVINDEL = kurvene(["Trolig ekte", "Trolig lureri"], `
0 # «Hei! Trening i morgen er flyttet til klokka 18. Hilsen Eva, trener.» I lagets egen gruppe # Meldingen kommer der du venter den, og den ber ikke om noe.
0 # Skolens app: «Husk gymtøy på torsdag» # Du kjenner avsenderen, og ingen ber om passord.
0 # Biblioteket: «Boka du bestilte, er klar til henting» # Du har bestilt en bok, og du skal ikke betale noe.
0 # Mormor sender et bilde av katten og spør når du kommer # Hun ber ikke om noe rart.
0 # Tannlegen: «Du har time 4. mai kl. 10. Kan du ikke komme, ring oss» # Du kan ringe og sjekke, og de ber ikke om penger.
1 # «GRATULERER! Du har vunnet en telefon. Skriv kortnummeret her» # Den som gir en premie, trenger ikke kortnummeret ditt.
1 # «Kontoen din blir slettet om 10 minutter! Logg inn her» # Lurere skaper hastverk, så du ikke rekker å tenke.
1 # «Hei, det er meg. Jeg har fått nytt nummer. Kan du sende meg en kode?» # Ring det gamle nummeret og sjekk. Koder skal aldri deles.
1 # «Gi meg passordet ditt, så får du 5000 gratis mynter i spillet» # Ingen ekte spillselskaper ber om passordet ditt.
1 # «Pakken din venter. Betal 12 kroner på denne lenken» når du ikke har bestilt noe # Lenken er laget for å få tak i kortet.
1 # «Ikke si dette til foreldrene dine, men …» fra en ukjent # Den som ber deg holde noe hemmelig for trygge voksne, vil deg ikke vel. Si det til en voksen.
1 # «Send dette til 10 venner, ellers skjer det noe fælt» # Kjedebrev vil bare spre seg. Ingenting skjer. # 1234`, { sp: "Kan du stole på meldingen?", en: x => x, alle: (k, i) => i ? "Velg alle meldingene som trolig er **lureri**." : "Velg alle meldingene som trolig er **ekte**.", hint: "Haster det? Ber noen om passord, kode eller penger? Venter du på meldingen?" });
FIG.grchat = () => F.chat([["Emil", "Se på dette bildet av Jonas 😂"], ["Sara", "haha"], ["Mia", "…"]]);
FIG.grchat2 = () => F.chat([["Ali", "Skal vi lage en ny gruppe uten Nora?"], ["Ida", "ja, hun er så treg"], ["Leo", "…"]]);
FIG.passord = () => F.tabell([["Passord", "Tegn"], ["hund", "4"], ["Emil2015", "8"], ["passord123", "10"], ["blå sykkel danser i regn", "24"]]);
FIG.spor = () => F.kilde("Emma la ut 14 bilder i sommer. På ett ser vi skiltet med gatenavnet. På et annet ser vi skolens navn på genseren. På et tredje står det: «Alene hjemme til fredag!»", { slag: "Fra en øvelse om digitale spor (oppdiktet)" });
const NETTSPM = lesQ(`
12 # Hva må du gjøre før du legger ut et bilde av en venn? # Spørre om det er greit # Legge på et filter|Vente til dagen etter|Gjøre bildet mindre # Den som er på bildet, bestemmer over det. Det gjelder også i lukkede grupper. #  # 📸
12 # Hva betyr samtykke? # At noen sier ja av fri vilje # At man blir med fordi man må|At man glemmer å svare|At alle andre gjør det # Et ekte ja kommer uten press, og man kan ombestemme seg. Stillhet er ikke et ja. # Er det et ekte ja hvis noen presser deg?
12 # Hva bør du gjøre hvis noen skriver noe ekkelt til deg? # Vise meldingen til en voksen # Slette alt, så ingen får vite det|Svare med noe enda verre|Sende den videre til hele klassen # Det er aldri din feil at noen skriver slikt. Et skjermbilde kan hjelpe de voksne å stoppe det. # Hvem kan hjelpe deg?
123 # Venninnen din sa ja til et bilde i går, men i dag har hun ombestemt seg. Hva gjør du? # Fjerner bildet # Sier at det er for sent|Lar det ligge til hun glemmer det|Spør de andre hva de synes # Man kan alltid trekke tilbake et ja. Det er vennlig, og det er hun som bestemmer over bilder av seg selv.
23 # Hvilket passord er tryggest? # blå sykkel danser i regn # hund|Emil2015 ~ Navn og fødselsår er lett å gjette.|passord123 ~ Dette er et av de første passordene lurere prøver. # Lange passord er vanskeligst å knekke. Noen rare ord etter hverandre er både langt og lett å huske. # Se på hvor mange tegn det er, og om det kan gjettes. # passord
234 # Hva er det beste Mia kan skrive? # Slett bildet, Emil. Jonas har ikke sagt ja til dette. # haha, har du flere?|Legg det heller i den store gruppen, så flere ser det|Ikke si til Jonas at vi har sett det # Hun sier fra på en rolig måte, og hun gjør det for Jonas. Er det vanskelig å si noe i gruppa, kan hun gå til en voksen. # Hvem trenger hjelp nå? # grchat
234 # Sara skrev bare «haha». Hvordan kan det virke på Jonas? # Som om hun er med på å le av ham # Som om hun ikke har sett bildet|Som en unnskyldning|Som et forsvar for ham # Den som ler med, gir den som deler, lyst til å fortsette. Også små svar betyr noe. #  # grchat
234 # Hva kan Leo skrive for å hjelpe Nora? # Jeg er ikke med på en gruppe uten Nora # Ja, men ikke si det til henne|La oss spørre henne om hun er treg|Kan jeg få bestemme navnet på gruppa? # Det er lov å si nei. Ofte er det flere som tenker det samme, men venter på at noen skal si det først. #  # grchat2
345 # Hvilke opplysninger har Emma delt uten å tenke over det? # Hvor hun bor, skolen hennes og når hun er alene # Hva hun heter til etternavn og hvor gammel hun er|Passordet til mobilen og hva foreldrene tjener|Hva hun spiste i ferien og hvem som er best i klassen # Hvert bilde var uskyldig alene. Til sammen kan en fremmed finne ut svært mye. Dette kalles digitale spor. # Legg sammen det de tre bildene viser. # spor
345 # Hvorfor er det vanskelig å fjerne noe helt fra nettet? # Andre kan ha lagret det og delt det videre # Nettet går tom for plass til å slette|Det er forbudt å slette bilder|Nettet er laget slik at alt blir liggende i ett år # Du kan slette der du la det ut, men ikke hos alle som har lagret det. Få hjelp på slettmeg.no hvis noe er kommet på avveie. # Hva kan andre ha gjort før du sletter det?
345 # Du ser en video av en kjent person som sier noe helt sprøtt. Hva bør du tenke på? # Den kan være laget med kunstig intelligens # Kjente personer lyver bare på video|Video kan aldri være falsk|Jo flere som deler den, jo sannere er den # KI kan lage bilder, stemmer og video som ser ekte ut. Sjekk om pålitelige kilder skriver om det samme. # Er alt du ser på video, filmet på ordentlig?
345 # Hvorfor er det ofte lettere å være slem på nettet enn ansikt til ansikt? # Man ser ikke at den andre blir lei seg # Man blir et annet menneske av skjermer|Lovene gjelder ikke på nett ~ Lovene gjelder like mye på nett.|Ingen leser det man skriver # Når vi ser et ansikt, stopper vi oss selv. Et godt råd: Skriv bare det du kunne sagt rett til personen. # Hva er det du ikke ser når du skriver?
45 # Gjelder lover på nettet? # Ja, trusler og bilder uten lov er forbudt også der # Nei, for nettet ligger ikke i noe land|Bare hvis den som skriver, bruker sitt ekte navn|Bare på nettsider som er norske # Det som er ulovlig utenfor nettet, er ulovlig på nettet. Politiet kan ofte finne ut hvem som har skrevet noe. # Er det lov å true noen på skolen?
45 # En app er gratis, men vil vite hvor du er, hvem du kjenner og hva du ser på. Hvordan tjener appen trolig penger? # Den bruker opplysningene til å vise reklame # Den får penger av staten for hver bruker|Den tjener ingenting på det|Den selger telefoner # Mange gratis apper lever av reklame. Jo mer de vet om deg, jo bedre treffer reklamen. # Hva kan opplysninger om deg brukes til?
5 # Klassen skal lage en regel for gruppechatten. Hvilken regel er tydeligst og enklest å følge? # Spør før du deler bilde av noen # Vær snill|Ikke gjør noe dumt|Oppfør dere som dere pleier # «Vær snill» er en fin tanke, men folk er uenige om hva det betyr. En god regel sier nøyaktig hva man skal gjøre.
5 # Noen har lastet opp ti bilder av en i klassen til en KI for å lage en morsom video. Hva er hovedproblemet? # Personen har ikke fått si ja eller nei # Ti bilder er for få til en god video|KI kan bare lage lange filmer|Videoen tar for stor plass # Bildene er av en annen, og da er det den personen som bestemmer. En falsk video kan dessuten få andre til å tro på noe som aldri har skjedd.`);
const NETTREK = rekkene(`
123 # Du vil dele et bilde av en venn på en god måte. Sett i rekkefølge. # Du tar et bilde av vennen din|Du viser bildet og spør om du kan dele det|Vennen din sier ja|Du deler det slik dere avtalte # Hva må du ha fått før du deler?
234 # Hvordan sprer et bilde seg? Sett i rekkefølge. # Et bilde blir delt i en liten gruppe|To i gruppa sender det videre|Folk du ikke kjenner, lagrer det|Bildet er umulig å hente tilbake # Det begynner med få som ser det.
345 # Du får en melding som ser mistenkelig ut. Hva gjør du? Sett i rekkefølge. # Stopp og ikke trykk på lenken|Se etter hvem som har sendt den|Sjekk med avsenderen på en annen måte|Slett meldingen hvis den er falsk # Det viktigste er det du **ikke** gjør først.`);
const NETTORD = begreper(`
samtykke # et ja som noen gir av fri vilje
personvern # retten til å bestemme over opplysninger om deg selv
digitale spor # det du legger igjen når du bruker nettet
svindel # å lure noen for å få penger eller opplysninger
nettvett # å bruke hodet og hjertet når du er på nett
skjermbilde # bilde av det som vises på skjermen
algoritme # regler som velger hva appen viser deg # 345
KI-bilde # bilde laget av kunstig intelligens
kildekritikk # å sjekke om noe er til å stole på # 2345
slettmeg.no # gir hjelp når noe om deg er kommet på nettet`);
const NE = { s: DELE.s, v: DELE.v, f: DELE.f, t: SVINDEL.s, u: SVINDEL.f, q: spm(NETTSPM, "Hvordan er dette for den det gjelder?"), r: NETTREK, b: NETTORD.p, o: NETTORD.o };
femte({
  id: "sf5-nett", kap: "Sammen med andre", navn: "Klok på nett", ikon: "📱", om: "Dele, spørre først, gjennomskue lureri og være en god venn på skjerm.",
  forklar: () => [
    { t: "Når du skriver til noen på nettet, er det som regel **ekte mennesker** på den andre siden, selv om du ikke ser ansiktet. Skriv bare det du kunne sagt rett til personen.", f: em("🧒💬🧑") },
    { t: "**Spør før du deler** bilde av andre. Det er ikke bare høflig: Retten til å bestemme over bilder av seg selv står i loven. Et ja gjelder bare det dere avtalte, og man kan ombestemme seg.", f: F.flyt(["Er det andre på bildet?", "Spør: «Er det greit at jeg deler det?»", "Ja: del det slik dere avtalte", "Nei, eller ikke svar: ikke del det"]) },
    { t: "Lurere vil at du skal **skynde deg**. Vær på vakt hvis noen ber om passord, kode, penger eller hemmeligheter.", f: F.chat([["Ukjent", "Du har VUNNET! Skriv passordet ditt innen 5 minutter"], ["Du", "…"]]) },
    { t: "Alt du gjør, setter **digitale spor**. Ett bilde sier lite, men mange til sammen kan fortelle hvor du bor og når du er alene.", f: FIG.spor() },
    { t: "Ser du at noen blir holdt utenfor eller ledd av i en gruppe? Én som sier fra, betyr mye. Du kan også skrive til den det gjelder: «Det der var ikke greit.»", f: F.chat([["Emil", "Se på dette bildet 😂"], ["Mia", "Slett det, er du snill. Jonas har ikke sagt ja."]]) },
    { t: "**Husk:** Skjer det noe ekkelt på nettet, er det **aldri din feil**, også om du har gjort noe du angrer på. Ta et skjermbilde, og fortell det til en trygg voksen. Du kan også ringe **116 111**, og slettmeg.no kan hjelpe med å fjerne ting." }
  ],
  oppgave: blanding(["ssvtbqqr", "sfvtubqqr", "sfvtuqqqro", "sftuqqqqr", "sfuqqqqqro"], NE)
});

/* ---------- Reklame og penger ---------- */
const REKLAME = kurvene(["Reklame", "Vanlig innhold"], `
0 # «Halv pris på alle sko, bare i helgen!» # Den vil at du skal kjøpe sko.
0 # En influenser viser en sjampo hun har fått betalt for å vise # Hun får betalt, og da er det reklame.
0 # En logo på drakten til fotballaget # Firmaet har betalt for å synes.
0 # Et spill lar deg få flere liv hvis du ser en kort film om et annet spill # Filmen er laget for at du skal laste ned spillet.
0 # En plakat på bussen med bilde av en burger # Noen har betalt for plassen på bussen.
0 # En video merket «Annonse» # Merket betyr at noen har betalt for den.
0 # Et innlegg med «Betalt samarbeid» øverst # Det er en annen måte å si at det er reklame.
0 # En skuespiller drikker en bestemt brus i en film fordi firmaet har betalt # Det kalles produktplassering. # 2345
0 # En youtuber fikk en gratis mobil mot å skryte av den # Å få varer gratis mot omtale er også betaling. # 345
0 # En konkurranse der du må dele bildet av en genser for å være med # Du sprer reklamen for butikken, helt gratis. # 345
1 # Værmeldingen # Den gir deg informasjon og selger ingenting.
1 # En artikkel om hvaler i en barneavis # Den er laget for at du skal lære noe.
1 # Læreren anbefaler en bok hun har lest # Hun får ikke betalt for å si det.
1 # En venn forteller at han liker den nye sykkelen sin # Han tjener ikke penger på det.
1 # Resultatene fra håndballkampen # Det er nyheter.
1 # Skolens ukeplan # Den er bare informasjon.
1 # En test der et forbrukerblad sammenligner ti hjelmer # Bladet får ikke betalt av dem som lager hjelmene. # 2345
1 # Et barneprogram om verdensrommet # Reklame rettet mot barn er ikke lov på norsk TV. # 2345
1 # Et opprop om å samle søppel på stranda # Det vil påvirke deg, men ikke for å selge noe. # 345`, { sp: "Er det reklame eller ikke?", en: x => x, alle: (k, i) => i ? "Velg alt som **ikke** er reklame." : "Velg alt som er **reklame**.", hint: "Har noen betalt for at du skal se dette, eller vil de selge noe?" });
const TRIKS = [["Hastverk", ["Bare i dag!", "Skynd deg, det er kun 3 igjen!", "Tilbudet går ut om 10 minutter!"], "gjør at du ikke rekker å tenke deg om"], ["Kjente fjes", ["Fotballstjernen bruker disse skoene", "Artisten elsker denne parfymen", "Se hva favorittyoutuberen din har på seg"], "gjør at vi vil ligne på dem vi ser opp til"], ["Alle har det", ["Alle i klassen har den allerede!", "Over en million solgt!", "Bli med, du også!"], "gjør at vi er redde for å være utenfor"], ["Bli finere", ["Bli kvitt alt som er galt med håret ditt", "Endelig kan du like deg selv", "Få den perfekte huden"], "gjør at vi tror det er noe galt med oss"], ["Gratis og ekstra", ["Få en gratis leke i pakken", "Kjøp to, få den tredje gratis", "Du får 100 bonuspoeng"], "gjør at vi kjøper mer enn vi hadde tenkt"]];
const BEHOVO = kurvene(["Noe man trenger", "Noe man ønsker seg"], `
0 # Vinterjakke når det er kaldt # Uten den fryser man.
0 # Mat til middag # Kroppen trenger mat.
0 # Tannkrem # Den holder tennene friske.
0 # Medisin mot astma # Den som har astma, må ha den.
0 # Et sted å bo # Alle trenger tak over hodet.
0 # Briller når man ser dårlig # Uten briller blir skolen vanskelig.
0 # Regntøy i norsk høstvær # Man må holde seg tørr og varm.
0 # Drikkevann # Uten vann klarer vi oss bare noen få dager.
1 # En ny mobil når den gamle virker # Den gamle gjør fortsatt jobben.
1 # Sjokolade på en tirsdag # Godt, men ikke nødvendig.
1 # Den femte lua i en ny farge # Man har allerede fire.
1 # Pynt til figuren i et spill # Spillet virker like godt uten.
1 # Billett til en fornøyelsespark # Gøy, men man klarer seg uten.
1 # Sokker med dyrt merke # Billige sokker er like varme.
1 # Den nyeste spillkonsollen # Den er et ønske.
1 # Lysende skolisser # Vanlige lisser holder skoene fast.`, { sp: "Trenger man det, eller er det et ønske?", en: x => x, alle: (k, i) => i ? "Velg alt som er **ønsker**." : "Velg alt som man virkelig **trenger**.", hint: "Hva skjer hvis man ikke får det?" });
FIG.sminke = () => F.kilde("«Denne kremen forandret livet mitt! ❤️ Bruk koden min og få 20 % avslag.»\n\nREKLAME", { slag: "post", hvem: "En influenser (oppdiktet)" });
FIG.skjult = () => F.kilde("«Jeg bare ELSKER denne nye sjokoladen, dere må prøve! Takk for pakken 😘»", { slag: "post", hvem: "En influenser (oppdiktet)" });
FIG.anmeld = () => F.tabell([["Hvem sier det?", "Hva sier de om hodetelefonene?"], ["Firmaet", "«Verdens beste lyd!»"], ["Betalt youtuber", "«Helt sykt bra, kjøp nå!»"], ["Forbrukertest", "«Grei lyd, men går lett i stykker»"]]);
FIG.lommep = () => F.tabell([["Uke", "Brukt på småting"], ["1", "35 kr"], ["2", "40 kr"], ["3", "25 kr"], ["4", "50 kr"]]);
const REKLSPM = lesQ(`
12 # Hva er målet med reklame? # Å få deg til å kjøpe noe eller like et merke # Å fortelle både det som er bra og dårlig med en vare|Å gi deg gode råd om helsa|Å gjøre nettsider penere # Den som betaler for reklamen, vil tjene penger på det. #  # 📢
12 # Hvordan kan du se at en influenser får betalt? # Det skal stå for eksempel «reklame» # Hun snakker om noe du kan kjøpe i en butikk|Videoen er kortere|Det skal stå «sant» under # Loven sier at reklame skal merkes tydelig, slik at vi vet når noen prøver å selge oss noe.
123 # En jakke er på tilbud, men du har allerede to som passer. Hva sparer du mest på? # Å la være å kjøpe den # Å kjøpe den mens den er billig|Å kjøpe to stykker|Å kjøpe den på mandag # Et avslag er bare en besparelse hvis du trengte jakka. Ellers har du brukt penger. # Hvor mye bruker du hvis du ikke kjøper?
23 # Hva er budsjett? # En plan for hvor mye penger du får og bruker # En liste over ting du ønsker deg|En regning du må betale før en bestemt dag|Et annet ord for bank # Med et budsjett ser du om pengene rekker, før de er brukt.
23 # Hvorfor får influenseren lov til å skrive dette? # Hun har merket det som reklame # Hun har veldig mange følgere|Hun bruker et hjerte|Kremen virker på alle # Det er lov å lage reklame, men det skal være tydelig at det er det. Koden betyr dessuten ofte at hun tjener på hvert salg. # Se nederst i innlegget. # sminke
234 # Hva er problemet med dette innlegget? # Hun fikk pakken, men sier ikke at det er reklame # Sjokolade er forbudt å vise på nett|Hun skriver at hun elsker noe hun aldri har smakt|Hun sier ikke hva sjokoladen koster # «Takk for pakken» tyder på at hun har fått varen av firmaet. Da skal det merkes. Ellers er det skjult reklame. # Hva betyr «takk for pakken»? # skjult
234 # Hvilken kilde er best når du skal velge hodetelefoner? # Forbrukertesten, som ikke tjener på salget # Firmaet, som har laget hodetelefonene selv|Youtuberen, som er mest begeistret|Alle er like gode # Firmaet og youtuberen tjener på at du kjøper. Testen sier både det som er bra og det som er dårlig. # Hvem tjener penger på at du kjøper? # anmeld
234 # Bilder av kropper i reklame må merkes hvis de er endret. Hvorfor? # For at vi ikke skal sammenligne oss med noe uekte # For at bildene skal bli vakrere og mer spennende å se på|For at fotografen skal få prisen sin|For at man skal se hvor bildet er tatt # Siden 2022 må retusjert reklame merkes i Norge når kroppen er endret i form, størrelse eller hud. Ingen ser slik ut på ekte. # Hva skjer når vi sammenligner oss med bildene?
345 # Du ser mange bilder av perfekte folk på nettet hver dag. Hvordan kan det virke på deg? # Du kan bli mindre fornøyd med deg selv # Du blir flinkere til å se hvem som er pen|Du ser dårligere uten briller|Det virker aldri på noen # Når vi sammenligner oss med bilder som er valgt ut og endret, føles det lett som om vi ikke er bra nok. Det er bildene det er noe galt med, ikke deg. # Hva skjer når vi sammenligner oss med bildene?
345 # Du søkte på sykkelhjelm, og nå ser du hjelmreklame overalt. Hvorfor? # Nettsidene husker hva du har sett på # Hjelmfirmaet kjenner foreldrene dine|Det er helt tilfeldig hver gang|Alle ser den samme reklamen på nett # Mange nettsider samler opplysninger om hva du gjør, og selger plass til reklame som passer til deg.
345 # Et spill er gratis, men du kan kjøpe «edelstener». Hvorfor bruker spillet edelstener i stedet for kroner? # Da er det vanskeligere å se hva du bruker # Edelstener er lettere å telle|Det er forbudt å bruke kroner i alle dataspill|Da blir spillet billigere for alle # Når ekte penger blir til noe annet, føles det ikke som penger. Regn alltid om til kroner først.
45 # Hvorfor er det regler som beskytter barn mot reklame? # Barn gjennomskuer den ikke så lett # Barn er de eneste som ser reklame på nett|Barn ser bedre enn voksne|Barn bryr seg ikke om reklame # Barn har mindre erfaring med triksene i reklamen. Derfor er det strengere regler, for eksempel for reklame om usunn mat.
45 # Et firma gir gratis drikkeflasker med navnet sitt til alle barna i klubben. Er det bare snilt? # De får også reklame hver gang flaska er i bruk # Ja, for gaver kan aldri være reklame|Nei, for det er forbudt å gi bort flasker|Ja, for flasker koster ingenting å lage # Det kan være en fin gave og reklame på samme tid. Begge deler kan være sant. # Hvem ser navnet på flaska?
5 # Tre reklamer for det samme bakverket sier «laget med ekte egg». Hva sier de **ikke** noe om? # Om det er mer sukker enn før # Om det er brukt egg i bakverket|Om eggene er ekte|Om det er et bakverk # Reklame trenger ikke å lyve for å lure. Ofte er det viktigste det den lar være å si.
5 # Vennen din vil ha dyre sko for ikke å bli ertet. Hva er det egentlige problemet? # At noen erter på grunn av klær # At skoene er for billige|At vennen din har feil størrelse|At butikken ikke har tilbud # Nye sko løser det bare til neste mote kommer. Det som må endres, er at noen blir holdt utenfor.`);
const kr = v => `${tall(v)} kr`;
const RK = {
  k: (n, r) => { const [navn] = r.trekk(["Noor", "Jakob", "Ella", "Adam", "Sofie", "Omar", "Live"], 1), slag = n < 3 ? r.hel(0, 1) : n < 4 ? r.hel(0, 3) : r.hel(1, 4);
    if (slag === 0) { const u = 10 * r.hel(3, 8), v = r.hel(3, 9), p = u * v; return { type: "tall", sp: `${navn} sparer ${kr(u)} i uka. Hvor mange uker tar det å spare til en ting som koster **${kr(p)}**?`, svar: v, enhet: "uker", hint: `Hvor mange ganger går ${u} opp i ${p}?`, losning: `${tall(p)} : ${u} = ${v} uker.` }; }
    if (slag === 1) { const p = 5 * r.hel(3, 9), g = r.hel(2, 5), m = 4; return { type: "tall", sp: `${navn} kjøper noe til ${kr(p)} i et spill, ${g} ganger i uka. Hvor mye blir det på ${m} uker?`, svar: p * g * m, enhet: "kr", hint: "Finn først ut hvor mye det blir på én uke.", losning: `På én uke: ${p} · ${g} = ${kr(p * g)}. På ${m} uker: ${p * g} · ${m} = **${kr(p * g * m)}**. Små summer blir store når de kommer ofte.` }; }
    if (slag === 2) { const f = 50 * r.hel(5, 12), a = 10 * r.hel(5, 15), c = 10 * r.hel(6, 14); return { type: "tall", sp: `En genser kostet ${kr(f)}, men er satt ned med ${kr(a)}. ${navn} kjøper den, og tar også med en lue til ${kr(c)} fordi det er salg. Hvor mye bruker ${navn}?`, svar: f - a + c, enhet: "kr", hint: "Finn først ut hva genseren koster nå.", losning: `Genseren: ${f} − ${a} = ${f - a}. Sammen med lua: ${f - a} + ${c} = **${kr(f - a + c)}**. ${c > a ? `Det er mer enn genseren kostet før salget!` : `Lua spiste opp ${kr(c)} av avslaget.`}` }; }
    if (slag === 3) { const a = 10 * r.hel(10, 18), b = 10 * r.hel(2, 5), c = 10 * r.hel(1, 3), d = a - b - c; return { type: "tall", sp: `${navn} får ${kr(a)} i måneden og har laget et budsjett. Hvor mye blir igjen til å spare?`, fig: F.tabell([["Hva", "Kroner"], ["Kino", String(b)], ["Gave til en venn", String(c)], ["Sparing", "?"]]), svar: d, enhet: "kr", hint: "Trekk utgiftene fra pengene som kommer inn.", losning: `${a} − ${b} − ${c} = **${kr(d)}** til sparing.` }; }
    const p = 10 * r.hel(8, 14), t = r.hel(3, 5), paa = p * t - p; return { type: "valg", sp: `En sjampo koster ${kr(p)}. På skiltet står det: «Kjøp ${t}, betal for ${t - 1}!» ${navn} trenger bare én. Hvordan bruker ${navn} minst penger?`, svar: "Ved å kjøpe én", feil: [`Ved å kjøpe ${t}`, `Ved å kjøpe ${2 * t}`, `Ved å kjøpe ${t - 1}`], hint: "Hvor mye penger er borte fra lommeboka i hvert tilfelle?", losning: `Én koster ${kr(p)}. Med tilbudet betaler ${navn} ${t - 1} · ${p} = ${kr(paa)}. Stykkprisen blir lavere, men når man bare trenger én, bruker man ${kr(paa - p)} for mye.` }; },
  t: (n, r) => { const [nv, l, h] = r.av(TRIKS); return r.sjanse(.6) ? { type: "valg", sp: `Hvilket triks bruker reklamen?\n\n«${r.av(l)}»`, svar: nv, feil: r.trekk(TRIKS.filter(x => x[0] !== nv), 3).map(x => x[0]), hint: "Hva slags følelse prøver den å gi deg?", losning: `Trikset er **${nv.toLowerCase()}**. Det ${h}.` } : (() => { const v = r.trekk(TRIKS, 3); return { type: "par", sp: "Hvilket triks er brukt i hver reklame?", par: v.map(x => [r.av(x[1]), x[0]]), hint: "Finn først den som vil at du skal skynde deg eller få noe ekstra.", losning: v.map(x => `**${x[0]}** ${x[2]}.`).join("\n") }; })(); },
  s: REKLAME.s, f: REKLAME.f, o: BEHOVO.s, u: BEHOVO.f, q: spm(REKLSPM, "Hvem har laget det, og hva vil de?"),
  l: (n, r) => { const l = Array.from({ length: 4 }, () => 5 * r.hel(4, 16)), s = l.reduce((a, b) => a + b, 0), m = r.sjanse(.5), a = r.hel(2, 5) * 100; return m ? { type: "tall", sp: "Tabellen viser hva Ella brukte på småting. Hvor mye ble det til sammen på fire uker?", fig: F.tabell([["Uke", "Brukt"], ...l.map((x, i) => [String(i + 1), kr(x)])]), svar: s, enhet: "kr", hint: "Legg sammen to og to uker.", losning: `${l.join(" + ")} = **${kr(s)}**.` } : { type: "valg", sp: `Ella har ${kr(a)} og har brukt dette på småting. Hvor mye har hun igjen?`, fig: F.tabell([["Uke", "Brukt"], ...l.map((x, i) => [String(i + 1), kr(x)])]), svar: s <= a ? kr(a - s) : "Hun har brukt for mye", feil: [...new Set([kr(Math.abs(a - s) + 10), kr(s), kr(a), s <= a ? "Hun har brukt for mye" : kr(Math.abs(a - s))])].filter(x => x !== (s <= a ? kr(a - s) : "Hun har brukt for mye")).slice(0, 3), hint: "Legg sammen ukene, og sammenlign med pengene hun har.", losning: `Hun har brukt ${l.join(" + ")} = ${kr(s)}. ${s <= a ? `${a} − ${s} = **${kr(a - s)}** igjen.` : `Det er mer enn ${kr(a)}, så hun må ha lånt ${kr(s - a)}.`}` }; }
};
RK.k = (g => (n, r) => { const o = g(n, r); return o.type === "tall" && (o.svar < 0) ? g(n, r) : o; })(RK.k);
femte({
  id: "sf5-reklame", kap: "Deg selv og valgene dine", navn: "Reklame og penger", ikon: "🛒", om: "Gjennomskue reklame, og velge selv hva du bruker penger på.",
  forklar: () => [
    { t: "Du møter reklame hver dag: på bussen, i spill og hos dem du følger på nettet. Målet er alltid det samme: Du skal **kjøpe noe** eller **like et merke**.", f: em("📱🚌🎮📺") },
    { t: "Reklame skal være **merket**. Se etter ord som *annonse*, *reklame* og *betalt samarbeid*. Får en influenser varer gratis mot omtale, er det også reklame.", f: FIG.sminke() },
    { t: "Reklame bruker triks som treffer følelsene. Kjenner du trikset, er det lettere å velge selv.", f: F.tabell([["Triks", "Eksempel"], ["Hastverk", "«Bare i dag!»"], ["Kjente fjes", "stjernen bruker skoene"], ["Alle har det", "«Over en million solgt!»"], ["Gratis og ekstra", "«Få en leke i pakken!»"]]) },
    { t: "Bilder kan være endret så huden er glatt og kroppen annerledes. Ingen ser slik ut på ekte. I Norge må slik reklame **merkes**. Føler du at du ikke er bra nok, er det bildet det er noe galt med.", f: em("📸✂️🖼️") },
    { t: "Spør deg selv før du kjøper: **Trenger** jeg det, eller **ønsker** jeg det? Begge deler er lov! Men pengene kan bare brukes én gang. Et **budsjett** hjelper deg å velge.", f: F.tabell([["Penger inn", "120 kr"], ["Kino", "50 kr"], ["Gave", "30 kr"], ["Sparing", "40 kr"]], { topp: false }) },
    { t: "**Vanlig feil:** Å tro at man sparer penger på et tilbud. Du sparer bare hvis du skulle hatt tingen uansett. Den billigste jakka er den du ikke kjøper." }
  ],
  oppgave: blanding(["sfotkquo", "sftktqukq", "sfktqqkl", "sftkqqqkl", "stkqqqkql"], RK),
  rask: raskAv(`«Bare i dag!» # Hastverk
«Kun 3 igjen!» # Hastverk
«Alle har den!» # Alle har det
«Kjøp to, få tre!» # Gratis og ekstra
«Gratis leke i pakken!» # Gratis og ekstra
Stjernen bruker dem # Kjente fjes
Plan for pengene # Budsjett
Merket «annonse» # Reklame
Mat og husly # Behov
Ny konsoll # Ønske
Penger du legger unna # Sparing
Avslag i en butikk # Tilbud`)
});

/* ---------- Pubertet, kropp og grenser ---------- */
const PUB = kurvene(["Kroppen", "Følelsene", "Alle er ulike"], `
0 # Man vokser fort i høyden # Mange vokser flere centimeter på et år.
0 # Det kommer hår under armene # Hormoner får håret til å vokse.
0 # Man svetter mer # Svettekjertlene blir mer aktive, så man må vaske seg oftere.
0 # Stemmen blir mørkere # Strupehodet vokser, mest hos gutter.
0 # Brystene begynner å vokse # Det skjer hos jenter, og noen gutter kan også få litt hovne bryst en stund.
0 # Mensen kommer # Det skjer hos dem som har livmor. Den kvitter seg med litt blod og slimhinne omtrent hver måned. Det er helt normalt.
0 # Man får kviser # Huden lager mer fett. De fleste får noen.
0 # Penis og pung vokser # Det skjer sakte hos gutter, over flere år. # 2345
0 # Man trenger mer søvn # Kroppen vokser mens du sover. # 345
1 # Man kan bli sint for små ting # Humøret kan svinge når hjernen og hormonene er i endring.
1 # Man kan bli forelsket # Noen blir forelsket i gutter, noen i jenter, noen i begge, og noen blir det ikke.
1 # Man vil være mer alene på rommet # Mange trenger mer tid for seg selv.
1 # Vennene betyr mer enn før # Mange er mer opptatt av venner enn før.
1 # Man kan føle seg flau for kroppen # Mange kjenner på det, men de fleste vokser det av seg.
1 # Man tenker mer på hvem man er # Man kan prøve ut klær, musikk og stil. # 345
2 # Noen begynner i puberteten når de er ni, andre når de er tretten # Kroppen har sin egen klokke. Begge deler er normalt.
2 # Én i klassen har vokst mye, en annen nesten ikke, og begge er normale # Det sier ingenting om hvor høye de blir til slutt.
2 # Noen er forelsket, andre er det ikke, og begge deler er greit # Noen blir forelsket tidlig, andre sent eller aldri.
2 # Noen snakker lett om kroppen, andre synes at det er rart # Begge deler er vanlig. Det blir ofte lettere når man øver.
2 # To på samme alder kan ha helt ulike kropper # Kropper er forskjellige. Det finnes ingen fasit. # 345`, { sp: "Forandring i kroppen, i følelsene, eller noe som viser at alle er ulike?", en: t => `Hva handler dette om?\n\n«${t}»`, alle: k => k[0] === "A" ? "Velg alt som viser at **alle er ulike, og at det er normalt**." : `Velg alt som mest handler om **${k.toLowerCase()}**.`, hint: "Skjer det med kroppen, kjenner du det inni deg, eller sammenligner setningen to eller flere personer?" });
const GRENSE = kurvene(["Greit", "Ikke greit"], `
0 # Du sier at du ikke vil klemme tante, og hun svarer: «Det er helt i orden» # Hun respekterer grensen din.
0 # Legen spør før hun undersøker deg, og mamma er med # Hun forklarer hva hun gjør, og en trygg voksen er der.
0 # En venn spør om han kan låne genseren, og du sier ja # Det er spurt, og det er et ekte ja.
0 # Du sier stopp i kilingen, og broren din stopper # Det er slik det skal være.
0 # Dere er enige om å holde hender # Begge har lyst.
0 # Du ombestemmer deg, og vennen sier: «Så klart» # Et ja gjelder ikke for alltid.
0 # Helsesykepleieren sier at dere kan snakke om alt # Hun skal hjelpe barn.
1 # En voksen sier: «Dette er vår hemmelighet. Du får ikke si det hjemme» # Voksne skal aldri be barn om å skjule noe for dem som passer på dem. Det er ikke din feil. Fortell det til en trygg voksen.
1 # Noen tar bilde av deg i garderoben # Garderoben er et sted der du skal være trygg.
1 # Du sier stopp, men den andre fortsetter # Stopp betyr stopp, uansett.
1 # Noen tar på deg på et sted du ikke vil # Du bestemmer over kroppen din. Det er aldri din feil, og en trygg voksen kan hjelpe.
1 # En du bare kjenner fra nett, vil ha bilder av kroppen din # Det er ikke lov å be barn om det, og det er aldri din feil. Fortell det til en trygg voksen.
1 # Noen lager vitser om kroppen din foran andre # Det er å tråkke over en grense, også når det kalles tull.
1 # En klassekamerat klemmer deg selv om du trekker deg unna # Kroppen din sa nei.
1 # Noen sier «ellers er vi ikke venner» for å få deg til å gjøre noe # Det er press, og da er det ikke et ekte ja.`, { sp: "Er det greit, eller ikke greit?", en: x => x, alle: (k, i) => i ? "Velg alt som **ikke** er greit." : "Velg alt som er **greit**.", hint: "Er alle med på det, og stopper det når noen sier nei?" });
const PUBORD = begreper(`
pubertet # tiden da kroppen forandrer seg fra barn til voksen
hormon # et stoff som gir kroppen beskjeder
identitet # hvem du er og føler at du er
legning # hvem man blir forelsket i eller tiltrukket av
homofil # en som blir forelsket i folk av samme kjønn
heterofil # en som blir forelsket i folk av et annet kjønn
bifil # en som kan bli forelsket i både gutter og jenter # 2345
transperson # en som kjenner seg som et annet kjønn enn det som ble registrert ved fødselen # 2345
kjønnsuttrykk # hvordan man viser kjønn med klær og stil # 2345
samtykke # et ja som man gir av fri vilje
grense # hvor det slutter å være greit for deg
helsesykepleier # jobber på skolen og hjelper barn med kropp og følelser`);
const PUBPAA = lesP(`
12 # Alle kommer i puberteten til ulik tid # Alle kommer i puberteten samme år
12 # Du bestemmer over din egen kropp # Voksne bestemmer hvem som får ta på kroppen din
12 # Det er lov å si nei til en klem # Man må klemme slektninger når de vil det
123 # Kropper ser forskjellige ut # Det finnes én kropp som er den riktige
123 # Det er normalt å svette og få kviser # Den som får kviser, vasker seg for dårlig
234 # Noen gutter blir forelsket i gutter # Det går ikke an å være gutt og forelsket i en gutt
234 # Det går an å være forelsket uten å være kjæreste # Den som er forelsket, må si det til den andre
234 # Man kan ombestemme seg etter å ha sagt ja # Et ja gjelder for alltid
345 # Klær sier ikke sikkert noe om hvem man er forelsket i # Man kan se på klærne hvem noen er forelsket i
345 # Ansvaret ligger alltid hos den som bryter grensen # Den som blir plaget, har et ansvar for det som skjedde
345 # Den som tier, har ikke sagt ja # Den som ikke sier noe, har sagt ja
45 # Man trenger ikke å vite hvem man er forelsket i når man er elleve # Alle bør bestemme seg for hva de er før de fyller tolv
45 # Vold og overgrep er forbudt, også i familien # Det som skjer hjemme, er ikke politiets sak`);
FIG.hjelp = () => F.tabell([["Hvem kan hjelpe?", "Hvordan?"], ["en voksen du stoler på", "si det, skriv det eller vis det"], ["helsesykepleier", "på skolen, helt gratis"], ["Alarmtelefonen 116 111", "ring gratis, hele døgnet"], ["politiet 112", "når det er fare nå"]]);
FIG.dag2 = () => F.kilde("Alle de andre i klassen har begynt å vokse. Jeg er minst fortsatt. Hva er galt med meg?", { slag: "Spørsmål til en spørrespalte", hvem: "Gutt, 11 år (oppdiktet)" });
FIG.dag3 = () => F.kilde("Jeg har fått mensen, og vennene mine ikke. Jeg vil ikke at noen skal vite det. Er det rart?", { slag: "Spørsmål til en spørrespalte", hvem: "Jente, 10 år (oppdiktet)" });
FIG.dag4 = () => F.kilde("En venn av meg sa at en voksen har gjort noe som ikke er greit. Jeg lovte å ikke si det til noen. Hva gjør jeg?", { slag: "Spørsmål til en spørrespalte", hvem: "11 år (oppdiktet)" });
const PUBSPM = lesQ(`
12 # Hva er puberteten? # Tiden da barn blir voksne # En sykdom som går over|En sykdom som gjør at man vokser for fort|Dagen da man fyller atten år # Den varer i flere år og er helt normal. Alle går gjennom den, men til ulik tid. #  # 🌱
12 # Når begynner puberteten? # Det varierer mye fra person til person # Omtrent samtidig for alle i en klasse|Når man begynner på femte trinn|Når man er høyere enn moren sin # Noen begynner når de er åtte eller ni, andre når de er tretten eller fjorten. Begge deler er vanlig. # Er alle i klassen like høye?
12 # Hvem på skolen kan du snakke med om kroppen og puberteten? # Helsesykepleieren # Bare de som har vært gjennom den|Ingen, for det er hemmelig|Vaktmesteren # Helsesykepleieren er vant til alle spørsmål. Ingen spørsmål er dumme.
123 # Hva er et godt svar til denne gutten? # Kroppen din har sin egen klokke, og den er i rute # Du må spise mer, ellers kommer du aldri til å vokse|Du bør ikke snakke med noen om det|Noe er galt når man er minst # Det er stor forskjell på når folk vokser. De fleste som vokser sent, tar det igjen. Er man bekymret, kan man spørre helsesykepleieren. #  # dag2
234 # Hva er et godt svar til denne jenta? # Nei, det er vanlig, og du bestemmer hvem du vil si det til # Ja, du burde ha ventet til du var eldre|Ja, det er for tidlig, så du bør fortelle det til alle|Nei, men du må slutte med gym og svømming # Mensen kan komme fra omtrent niårsalderen. Hun kan drive med alt hun pleier, og snakke med en voksen om bind og annet. #  # dag3
234 # Hva gjør denne eleven lurest i? # Å fortelle det til en trygg voksen likevel # Å holde løftet, for et løfte er et løfte|Å snakke med den voksne selv|Å skrive om det i klassechatten # Farlige hemmeligheter skal ingen bære på alene. Det er ikke å sladre, det er å hjelpe. Vennen har ikke gjort noe galt, og voksne har plikt til å hjelpe. Man kan også ringe Alarmtelefonen på 116 111. # Hvem trenger hjelp, og hvem kan gi den? # dag4
234 # Hvorfor svinger humøret ofte mer i puberteten? # Hormoner og hjernen forandrer seg # Man har fått dårlig karakter|Man har spist for lite frukt|Man har blitt en verre person # Det er slitsomt, men normalt. Søvn, mat og noen å snakke med hjelper. Føles det tungt lenge, er det lurt å snakke med en voksen.
345 # Hva har klærne til en person å si for hvem personen blir forelsket i? # Det ene sier ikke noe om det andre # Klærne bestemmer hvem man blir forelsket i|Alle som liker rosa, er like|Alle som er forelsket, kler seg likt # En gutt kan like neglelakk og være forelsket i jenter, i gutter eller i ingen. Vi kan ikke se på folk hvem de er. # Kan du se på noen hvem de er forelsket i?
345 # En i klassen bruker «homo» som skjellsord. Hvorfor er det ikke greit, selv om det ikke er ment sånn? # Det gjør at noen må skjule hvem de er # Ordet er vanskelig å stave riktig|Ordet betyr det samme som sint|Det er bare lov for voksne å si det # Den som er homofil, eller lurer på det, hører at det er noe man blir ledd av. Det kan være noen i klassen, uten at du vet det. # Hvordan føles det for den som er homofil?
345 # Noen har tråkket over grensen til en venn av deg. Hva er det viktigste å si? # Det er ikke din feil, og jeg blir med til en voksen # Vi venter litt og ser om det skjer igjen|Du får ikke si det til noen|Det var sikkert bare tull, så prøv å glemme det # Ansvaret ligger alltid hos den som gjorde det. Den som har opplevd noe vondt, trenger å bli trodd og å få hjelp av en voksen. Dere kan også ringe 116 111 sammen.
45 # Hvorfor er noen hemmeligheter gode og andre dårlige? # Dårlige hemmeligheter gir vond magefølelse # Gode hemmeligheter koster penger|Dårlige hemmeligheter er alltid lange|Bare voksne kan ha hemmeligheter # En overraskelsesfest er en god hemmelighet. En hemmelighet som gjør deg redd eller trist, skal du alltid fortelle til en trygg voksen. # Hva kjenner du i magen?
45 # Hva er bra med at vi lærer om grenser på skolen? # Da vet alle at de har rett til å si fra # Da slipper vi å spørre hverandre|Da vet vi hvem som har for strenge grenser|Da trenger vi ikke voksne lenger # Barn som vet hva som ikke er greit, og hvem de kan si det til, kan få hjelp tidligere. # Hva kan du gjøre når du vet hva som er lov og ikke lov?
45 # Hva betyr det at samtykke må være **fritt**? # At ingen presser, maser eller truer # At det må være skriftlig|At det ikke koster noe|At det gjelder resten av livet # «Hvis du var en ekte venn …» er press. Da er ikke et ja lenger et ekte ja.
5 # En reklame viser bare én type kropp. Hva kan skje med dem som ser den hver dag? # De kan tro at andre kropper er feil # De får den samme kroppen|De får lyst til å lage en egen reklame|De vokser fortere # Reklame viser ofte bilder som er valgt ut og endret. I virkeligheten er det tusen måter å se ut på.
5 # Klassen lager en plakat om grenser. Hvilken setning er best øverst? # Spør først, og stopp når noen sier stopp # Den som sier nei, må forklare hvorfor|Ikke vær så nærtagende|Den som tåler steken, tåler leken # Setningen sier hva man skal gjøre, og den legger ansvaret på den som vil noe, ikke på den som sier nei.`);
const HJELPV = (n, r) => { const S = r.av([["Du har spørsmål om kroppen og vil snakke med en på skolen.", "Helsesykepleieren", "Helsesykepleieren er på skolen for akkurat dette, og har taushetsplikt. Er noen i fare, må hen si fra videre."], ["Det er kveld, noe er vondt hjemme, og du vil snakke med noen nå.", "Alarmtelefonen 116 111", "Alarmtelefonen er åpen hele døgnet, og det er gratis å ringe."], ["Noen er i fare akkurat nå.", "Politiet 112", "Ved fare skal du ringe 112 med en gang."], ["Noen har lagt ut et bilde av deg, og du får ikke fjernet det selv.", "slettmeg.no", "Slettmeg.no hjelper folk med å få fjernet ting på nett. Snakk gjerne med en voksen også."]]); return { type: "valg", sp: `Hvem passer best å kontakte **først**?\n\n${S[0]}`, valg: ["Helsesykepleieren", "Alarmtelefonen 116 111", "Politiet 112", "slettmeg.no"], svar: S[1], fig: n < 3 ? FIG.hjelp() : undefined, hint: "Haster det? Er det fare? Er det noe på skolen, hjemme eller på nettet?", losning: S[2] + " Du kan alltid også si det til en voksen du stoler på." }; };
const PB = { s: PUB.s, v: PUB.v, f: PUB.f, g: GRENSE.s, h: GRENSE.f, p: sanne(PUBPAA, "Husk: Kropper er ulike, og du bestemmer over din."), q: spm(PUBSPM, "Hva ville vært godt å høre hvis det gjaldt deg?"), b: PUBORD.p, o: PUBORD.o, k: HJELPV };
femte({
  id: "sf5-pubertet", kap: "Deg selv og valgene dine", navn: "Kropp, følelser og grenser", ikon: "🌱", om: "Puberteten, hvem du er, og retten til å si nei.",
  forklar: () => [
    { t: "I **puberteten** forandrer kroppen seg fra barn til voksen. Det skjer til ulik tid: Noen begynner når de er åtte eller ni, andre når de er tretten eller fjorten. Begge deler er normalt.", f: em("🌱🌿🌳") },
    { t: "Det er **hormoner** som setter det i gang. De er beskjeder i blodet. Både kroppen og følelsene kan forandre seg.", f: F.tabell([["Kroppen", "Følelsene"], ["man vokser", "humøret svinger"], ["mer svette og kviser", "vennene betyr mer"], ["hår og stemme forandrer seg", "man kan bli forelsket"]]) },
    { t: "Mennesker blir forelsket i ulike folk, og noen blir det ikke i det hele tatt. Man kan heller ikke se på klærne hvem noen er. Du trenger ikke å bestemme deg for noe nå.", f: em("🌈") },
    { t: "**Du bestemmer over din egen kropp.** Du har lov til å si nei, og du har lov til å ombestemme deg. Et ekte ja er frivillig. Den som tier, har ikke sagt ja.", f: F.flyt(["Spør: «Er det greit?»", "Ja: da er det greit, akkurat nå", "Nei, vet ikke eller stille: da stopper man"]) },
    { t: "Noen ganger bryter noen grensene til andre. Da er det **alltid** den som gjorde det, som har ansvaret. Det er **aldri din feil**, og det er aldri for sent å si det til noen.", f: FIG.hjelp() },
    { t: "**Husk:** Gode hemmeligheter gir en god følelse. En hemmelighet som gjør deg redd, trist eller kvalm, skal du **ikke** ha alene. Fortell den til en trygg voksen, eller ring **116 111**. Det er gratis, og de er der hele døgnet." }
  ],
  oppgave: blanding(["sghkpqqb", "sfghkpqqo", "sfghpqqkb", "fvghqqqpk", "vgqqqqphk"], PB)
});

/* ---------- Drøfte ---------- */
const DROFT = R(`
Bør mobilen ligge i skapet hele skoledagen? # det blir roligere i timene|flere leker sammen ute|ingen blir filmet mot sin vilje # det blir vanskelig å ringe hjem|noen bruker mobilen til å lese|elevene mister sjansen til å øve på å styre det selv # mobilen ligger i skapet, men hver klasse kan få bruke den når læreren sier ja
Bør klassen ha faste plasser? # ingen blir sittende alene|læreren finner alle raskt|man blir kjent med nye folk # man vil sitte med en venn|noen ser dårlig fra plassen sin|det blir kjedelig etter en stund # vi har faste plasser i fire uker om gangen, og på fredager velger alle selv
Bør skolen ha lekser? # man øver mer på det som er nytt|foreldrene ser hva barna lærer|man lærer å planlegge selv # noen mangler hjelp hjemme|barn trenger fri og lek|man kan øve på skolen i stedet # vi har lekser to dager i uka, og den som vil, kan gjøre dem på skolen med hjelp
Bør skolen ha skoleuniform? # ingen blir ertet for klærne|det er lett å velge om morgenen|alle ser at de hører sammen # klær er en måte å vise hvem man er på|uniformen koster penger|folk liker ulike klær # alle får en lik genser gratis til turer, og ellers bruker vi våre egne klær
Bør det bygges en ny vei gjennom skogen? # folk kommer raskere til jobben|ambulansen kommer fortere fram|det blir færre biler i sentrum # dyr og planter mister hjemmet sitt|folk mister turområdet|flere vil kjøre bil # veien går i en tunnel under den delen av skogen der folk går tur
Bør sekstenåringer få stemme ved valg? # valgene gjelder framtiden deres|flere unge blir interessert|de har lært om demokrati på skolen # noen har lite erfaring|de er under myndighetsalderen|andre kan påvirke dem lett # sekstenåringer får stemme ved valg i kommunen, men ikke til Stortinget
Bør klassen trekke lodd om hvem som skal sitte i elevrådet, slik de gjorde i Aten? # alle får samme sjanse|ingen trenger å være populær for å bli med|flere får prøve seg # loddet kan falle på en som ikke har lyst|klassen mister retten til å velge|noen kan gjøre en dårlig jobb # vi velger én og trekker lodd om den andre, blant dem som har lyst
Bør det være forbudt med reklame i spill for barn? # reklame lurer barn lettere enn voksne|barna slipper kjøpepress|spillet går uten avbrudd # spillene kan bli dyrere|små firmaer tjener mindre|noen reklamer er nyttige # reklamen er lov før spillet starter, men den skal merkes tydelig og ikke avbryte
Bør butikker bare ha selvbetjente kasser? # køen går raskere|man kan ta det i sitt eget tempo|butikken kan være åpen lenger # noen synes at maskinene er vanskelige|folk mister jobben sin|man møter færre mennesker # butikken har mange selvbetjente kasser, men alltid én kasse med et menneske
Bør klassen legge alle bildene fra turen i en felles mappe? # alle får minnene sine|det er lett å finne bildene igjen|foreldrene får se hva klassen gjorde # noen har sagt nei til å bli delt|bildene kan bli sendt videre|noen kan bli ertet for hvordan de ser ut # vi legger bare ut bilder der alle har sagt ja, og mappa slettes etter en måned`).map(([t, f, m, k]) => ({ t, for: D(f), mot: D(m), k }));
const DVIS = ["Et argument for er at", "Et argument mot er at", "På den ene siden", "Jeg mener at", "Jeg har tenkt på dette, og"];
const DR = (n, r) => {
  const s = r.av(DROFT), antall = 2 + (n > 1), f = r.trekk(s.for, antall), m = r.trekk(s.mot, antall), alle = r.bland([...f.map(x => [stor1(x), 0]), ...m.map(x => [stor1(x), 1])]), hvem = r.trekk("Amina Noah Selma Filip Yusuf Maja Theo Iben".split(" "), 6);
  const ja = r.sjanse(.5), mine = r.bland(ja ? s.for : s.mot), andre = r.av(ja ? s.mot : s.for), side = ja ? "for" : "mot", god = ja ? "ja" : "nei";
  const E = [, [10, `Skriv én eller to setninger. Si hva **du** mener, og gi **én grunn**.`, `Jeg svarer ${god} på spørsmålet. Grunnen er at ${mine[0]}.`, ["Jeg har sagt hva jeg mener.", "Jeg har gitt en grunn."]],
    [20, `Skriv hva **du** mener, og gi **to grunner**.`, `Jeg svarer ${god} på spørsmålet. Den første grunnen er at ${mine[0]}. Den andre grunnen er at ${mine[1]}.`, ["Jeg har sagt hva jeg mener.", "Jeg har gitt to grunner.", "Grunnene er forskjellige."]],
    [30, `Skriv **ett argument for** og **ett argument mot**. Si til slutt hva du selv mener.`, `Et argument ${side} er at ${mine[0]}. Et argument ${ja ? "mot" : "for"} er at ${andre}. Begge deler kan være sant. Jeg synes likevel at det første er viktigst, og derfor er jeg ${side}.`, ["Jeg har et argument for.", "Jeg har et argument mot.", "Jeg har sagt hva jeg mener til slutt."]],
    [40, `Drøft spørsmålet. Ta med begge sider, og vis at du **forstår dem som er uenige med deg**.`, `Jeg er ${side}, fordi ${mine[0]}. En annen grunn er at ${mine[1]}. De som er uenige med meg, tenker på at ${andre}. Det forstår jeg godt, og det bør vi snakke om. Likevel synes jeg at mine grunner veier tyngst akkurat her.`, ["Begge sider er med.", "Jeg har vist at jeg forstår de andre.", "Jeg har skrevet rolig og vennlig."]],
    [40, `Finn et **kompromiss**: en løsning som begge sider kan leve med. Forklar hvorfor den er rettferdig.`, `Noen er for, fordi ${s.for[0]}. Andre er mot, fordi ${s.mot[0]}. Jeg foreslår et kompromiss: ${stor1(s.k)}. Det er rettferdig, for begge sider får noe av det de ønsker seg, og begge må gi seg litt.`, ["Jeg har nevnt hva begge sider er opptatt av.", "Løsningen gir begge sider noe.", "Jeg har forklart hvorfor den er rettferdig."]]][n];
  return { passasje: { tittel: s.t, tekst: alle.map(([x], i) => `**${hvem[i]}:** «${x}.»`).join("\n") }, deler: [
    { type: "sorter", sp: "Hvem er for, og hvem er mot? Sorter argumentene.", kurver: ["For", "Mot"], ting: r.bland(alle), hint: "For betyr at man svarer ja på spørsmålet. Mot betyr at man svarer nei.", losning: `**For:** ${f.join("; ")}.\n**Mot:** ${m.join("; ")}.` },
    { type: "fri", sp: `**${s.t}**\n\n${E[1]}`, min: E[0], eksempel: E[2], hint: `Du kan bruke noe av det elevene sier, eller finne på noe eget. Du kan begynne slik: «${r.av(DVIS)} …»`, sjekk: E[3] }] };
};
femte({
  id: "sf5-drofte", kap: "Sammen med andre", navn: "Si hva du mener", ikon: "🗣️", om: "Finne argumenter for og mot, og skrive hva du mener.", lang: true, uprovd: true, per: 4,
  forklar: () => [
    { t: "Å **drøfte** betyr å se på en sak fra flere sider før du bestemmer deg. Det er slik man gjør det på Stortinget også, og i elevrådet.", f: em("⚖️") },
    { t: "Et **argument** er en grunn. «Jeg vil ikke» er ikke et argument. «Jeg vil ikke, fordi noen mister turområdet sitt» er et argument.", f: F.tabell([["Bare mening", "Mening med argument"], ["Det er dumt!", "Det er dumt, fordi noen ikke får hjelp"], ["Jeg vil det", "Jeg vil det, for da kan alle være med"]]) },
    { t: "Disse ordene hjelper deg å binde sammen setningene:", f: F.tabell([["Når du vil …", "Ord"], ["gi en grunn", "fordi, derfor"], ["vise den andre siden", "derimot, på den andre siden"], ["si hva du mener", "jeg mener at, etter min mening"]]) },
    { t: "Et godt svar viser at du har **forstått de andre**. Skriv hva de er redde for, uten å gjøre narr. Da er det lettere å bli enig om noe.", f: F.flyt(["Et argument for er at …", "Et argument mot er at …", "Jeg mener at …, fordi …"]) }
  ],
  oppgave: DR
});
}
