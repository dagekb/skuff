/* Samfunnsfag 9. trinn, del 1: 1905, verdenskrigene, mellomkrigstiden, okkupasjonen og holocaust. */
{
/* ---------- Hjelpere (de samme står i samfunn-9.js og samfunn-9b.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   H  årstall # kort navn # hva som skjedde
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }
   M  grad # spørsmål # setning|*riktig setning|… # forklaring          X  [[grader, vekt, (r, n) => oppgave], …]
   Bildene av kilder er laget for oppgavene når det ikke står noe annet, og det står i kilden. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1], stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", rekke: "Finn det som må ha skjedd først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først.", sorter: "Hva kjennetegner hver kurv? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av begrepene fra forklaringen.", tall: "Tenk på hva som skjedde rett før og rett etter." };
const samf = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), H = rader(o.H).map(h => [+h[0], h[1], h[2]]), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask), paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2));
  const L = {
    q: (r, n) => { const [, sp, svar, feil, los, hint, fig] = r.av(paa(Q, n)), hvis = {}, f = del(feil).map(x => { const [a, b] = x.split("~").map(y => y.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint, losning: los, fig: fig ? FIG[fig]() : undefined }; },
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv begrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    h: (r, n) => {
      const k = r.tall(), vis = l => l.slice().sort((a, b) => a[0] - b[0]).map(x => `${aar(x[0])}: ${pkt(stor(x[2]))}`).join("\n"), x = r.av(H), ulikt = l => { const ut = []; r.bland(l).forEach(y => { if (!ut.some(z => z[0] === y[0])) ut.push(y); }); return ut; };
      if (k < .3 || n > 3 && k < .5) { const l = ulikt(H).slice(0, n < 3 ? 4 : 5).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene i rekkefølge. Den eldste skal først.", svar: l.map(y => y[1]), losning: vis(l) }; }
      if (k < .65) { const l = [x, ...ulikt(H.filter(y => y[0] !== x[0])).slice(0, 3)]; return { type: "valg", sp: "Hvilken hendelse hører til spørsmålstegnet på tidslinjen?", fig: F.tidslinje(l.map((y, i) => [y[0], i ? y[1] : "?", i ? "bla" : "rod"])), svar: x[1], feil: ulikt(H.filter(y => !l.includes(y) && y[0] !== x[0])).slice(0, 3).map(y => y[1]), hint: "Se på årstallet, og på hva som skjedde rett før og rett etter.", losning: vis(l) }; }
      if (n > 3) return { type: "tall", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: x[0], aar: true, tol: n === 4 ? 1 : 0, losning: `${pkt(stor(x[2]))} Det var i ${x[0]}.${n === 4 ? " Ett år feil godtas på denne graden." : ""}` };
      const l = [x, ...ulikt(H.filter(y => y[0] !== x[0])).slice(0, 3)]; return r.sjanse(.5) ? { type: "valg", sp: `Hva skjedde i ${x[0]}?`, svar: stor(x[2]), feil: l.slice(1).map(y => stor(y[2])), losning: vis(l) } : { type: "valg", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: String(x[0]), feil: l.slice(1).map(y => String(y[0])), losning: vis(l) };
    },
    r: (r, n) => { const x = r.av(paa(R, n)), l = del(x[2]); return { type: "rekke", sp: x[1], svar: l, losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `${p[0]}: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0]}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(x[2]) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(t[2])}`.replace(/([.!?])\. /, "$1 ") })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    }
  };
  const lager = n => [[5, "q", paa(Q, n)], [1.5, "p", nar(P, n)], [n < 3 ? 2 : 1, "b", B], [n > 4 ? .7 : 1.4, "h", H], [1, "r", paa(R, n)], [1, "a", paa(A, n)], [1, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.4, "s", S.filter(s => s.g.includes(n))]].filter(x => x[2].length).map(x => [x[0], L[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, H: _h, R: _r, A: _a, Y: _y, M: _m, S: _s, X: _x, rask: _k, ...f } = o;
  ferdighet({ fag: "samfunn", trinn: 9, kap: "Samfunnsfag", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), LAGET = "laget for oppgaven";
const KART = "Kartet viser dagens grenser.";
// Trykk på ett av stedene på kartet: liste = [[sted, spørsmål, forklaring], …], P = plassen til stedene som ikke står i STEDENE
const stedK = (kart, P, liste, mer = {}) => r => { const [s, sp, los] = r.av(liste); return { type: "kart", kart, punkt: P.map(p => Array.isArray(p) ? p.slice(0, 3) : STED(p).slice(0, 3)), svar: s, sp, losning: los, hint: "Tenk på hvor i landet eller verden stedet ligger, og hva som er rundt.", ...mer }; };

/* ============================== 1905: PARLAMENTARISME, STEMMERETT OG UNION ============================== */
FIG.lov05 = () => kilde("Regjeringen har lagt fram loven om egne norske konsulater. Kongen sier nei til å godkjenne den. Alle statsrådene leverer da inn avskjedssøknad. Kongen svarer at han ikke klarer å finne en ny regjering.", "avis", "Referat " + LAGET, "mai 1905");
FIG.sv05 = () => kilde("Stortinget har ensidig brutt en avtale mellom to land. Først når det norske folket har fått si sin mening, og når festningene langs grensen er borte, kan vi snakke om å godta bruddet.", "avis", "Svensk synspunkt, " + LAGET, "juli 1905");
FIG.kv05 = () => kilde("Vi får ikke stemme. Derfor går vi fra dør til dør med lister, så ingen kan si at halve folket var tause i denne saken.", "brev", "Kvinne i 1905, " + LAGET);
FIG.tab05 = () => F.tabell([["Folkeavstemning", "Ja", "Nei"], ["August 1905: Er du enig i oppløsningen av unionen?", "368 208", "184"], ["November 1905: Skal prins Carl bli konge?", "259 563", "69 264"]]);
samf({
  id: "sf9-1905", navn: "1905 og veien til folkestyre", ikon: "🗳️", om: "Parlamentarisme, stemmerett og bruddet med Sverige.",
  forklar: () => [
    { t: "I 1814 fikk Norge sin egen grunnlov, men samme år ble landet tvunget inn i en **union med Sverige**. Landene hadde felles konge og felles utenrikspolitikk. Stortinget, regjeringen og lovene i Norge var egne.", f: F.tidslinje([[1814, "Grunnlov og union"], [1884, "Parlamentarisme", "gronn"], [1905, "Fri fra Sverige", "rod"]], { perioder: [[1814, 1905, "Union med Sverige", "gul"]] }) },
    { t: "**1884:** Flertallet på Stortinget mente at regjeringen motarbeidet dem. Statsministeren ble dømt i en **riksrett** og måtte gå av. Etterpå ble det vanlig at regjeringen måtte ha støtte i Stortinget. Det heter **parlamentarisme**.", f: F.flyt(["Folket velger Stortinget", "Stortinget godtar en regjering", "Mister regjeringen støtten, må den gå"], { farger: ["bla", "gronn", "rod"] }) },
    { t: "**Hvorfor henger 1884 og 1905 sammen?** Norge ville ha egne konsulater som hjalp sjøfolk og handel i utlandet. Kong Oscar 2. sa nei til loven, og regjeringen gikk av. Ingen ville danne ny regjering mot Stortinget, så kongen sto fast.", f: F.flyt(["Stortinget vedtar egne konsulater", "Kongen sier nei", "Regjeringen går av", "Kongen finner ingen ny regjering", "7. juni: Stortinget sier at unionen er oppløst"], { farger: ["bla", "rod", "oransje", "rod", "gronn"] }) },
    { t: "Så ble folket spurt to ganger. Bare menn fikk stemme, så kvinner samlet nesten 280 000 underskrifter i stedet. I november valgte flertallet kongedømme, og en dansk prins ble kong Haakon 7.", f: FIG.tab05() },
    { t: "**Stemmeretten kom i steg.** Menn fikk allmenn stemmerett i 1898. Kvinner med en viss inntekt fikk stemme ved stortingsvalg i 1907, og alle kvinner i 1913. Folk som fikk fattigstøtte, var holdt utenfor helt til 1919.", f: spalter([["1898", "bla", ["Menn over 25 år"]], ["1907", "rosa", ["Kvinner med egen eller mannens inntekt"]], ["1913", "lilla", ["Kvinner og menn på lik linje"]], ["1919", "gronn", ["Også de som fikk fattigstøtte"]]]) },
    { t: "**Pass på:** 1814 og 1905 blandes ofte. I 1814 fikk Norge grunnlov, men ikke full selvstendighet. I 1905 ble landet helt selvstendig, uten krig. Begge sidene ga litt: Norge rev festninger ved grensen, og Sverige godtok bruddet." }
  ],
  H: `1814 # Grunnloven # Norge fikk sin egen grunnlov og kom i union med Sverige
1884 # Parlamentarismen # regjeringen måtte gå av etter en riksrettssak
1898 # Stemmerett for menn # menn fikk allmenn stemmerett ved stortingsvalg
1905 # Unionen oppløst # Norge brøt ut av unionen med Sverige
1907 # Noen kvinner får stemme # kvinner med en viss inntekt fikk stemme ved stortingsvalg
1913 # Allmenn stemmerett for kvinner # alle voksne kvinner fikk stemmerett på lik linje med menn
1919 # Fattige får stemmeretten tilbake # det ble slutt på at folk mistet stemmeretten når de fikk fattigstøtte`,
  B: `1 # union # to eller flere land som er knyttet sammen, for eksempel med felles konge # unionen
1 # allmenn stemmerett # at alle voksne borgere har lov til å stemme # almen stemmerett
12 # folkeavstemning # et valg der velgerne svarer direkte på ett bestemt spørsmål # folkeavstemming|folkeavstemningen
2 # parlamentarisme # at regjeringen må ha støtte, eller i hvert fall bli godtatt, i Stortinget # parlamentarismen
2 # riksrett # domstolen som kan dømme statsråder for brudd på Grunnloven eller plikten de har # riksretten
2 # konsulat # et kontor i utlandet som hjelper landets egne borgere, sjøfolk og bedrifter # konsulatet|konsulater
3 # veto # retten til å stanse et vedtak som andre har gjort # vetorett|vetoretten
3 # sanksjon # kongens godkjenning av en lov # sanksjonen|sanksjonere
3 # mistillitsvotum # et vedtak i Stortinget om at regjeringen eller en statsråd må gå # mistillitsforslag|mistillit
4 # konstitusjonelt monarki # et land med konge der makten er bundet av en grunnlov # =
4 # mindretallsregjering # en regjering av partier som til sammen har under halvparten av plassene i Stortinget # mindretalsregjering|mindretallsregjeringen`,
  Q: `1 # Hvilke to land var i union med hverandre fra 1814 til 1905? # Norge og Sverige # Norge og Danmark ~ Den unionen sluttet i 1814.|Sverige og Finland|Norge og Island # Unionen med Danmark tok slutt i 1814. Da kom Norge i union med Sverige, og den varte til 1905. # Tenk på hvem Norge brøt med i 1905.
1 # Hva skjedde 7. juni 1905? # Stortinget sa at unionen var oppløst # Norge fikk sin aller første grunnlov ~ Den kom 17. mai 1814.|Alle kvinner fikk stemmerett ved valg|Sverige og Norge gikk til krig # 7. juni 1905 vedtok Stortinget at unionen med Sverige var oppløst, fordi kongen ikke lenger fungerte som norsk konge.
1 # Hvem ble konge i Norge i 1905? # Haakon 7. # Oscar 2. ~ Han var konge i unionen og ga opp den norske tronen i 1905.|Olav 5.|Karl 14. Johan # Prins Carl av Danmark ble valgt og tok navnet Haakon 7.
1 # Hvilket år fikk alle voksne kvinner stemmerett på lik linje med menn ved stortingsvalg? # 1913 # 1814|1898 ~ Da fikk menn allmenn stemmerett.|1945 # Kvinner fikk allmenn stemmerett i 1913, femten år etter menn.
1 # Hva er kjernen i parlamentarismen? # Regjeringen må bli godtatt av Stortinget # Kongen velger regjering helt på egen hånd|Folket stemmer over alle lovene|Domstolene bestemmer hvem som styrer # Parlamentarisme betyr at en regjering må gå av hvis flertallet på Stortinget ikke vil ha den lenger.
1 # Hva hadde Norge og Sverige felles i unionen? # Konge og utenrikspolitikk # Storting og grunnlov|Språk og skriftspråk|Skatter og politi # De to landene hadde samme konge og samme utenrikspolitikk. Lover, storting og skatter var egne.
1 # Hvem hadde lov til å stemme ved folkeavstemningene i 1905? # Bare menn # Bare kvinner|Alle voksne|Bare embetsmenn # Kvinner fikk ikke allmenn stemmerett før i 1913. Derfor samlet de inn underskrifter i stedet.
1 # Hvordan ble unionen med Sverige avsluttet? # Fredelig, etter forhandlinger # Med en krig som varte i ett år|Ved at Danmark overtok Norge|Ved at Sverige kastet Norge ut # Stemningen var spent, og begge land hadde soldater ved grensen. Men de forhandlet i Karlstad og ble enige.
2 # Hva var konsulatsaken? # En strid om egne norske konsulater i utlandet # En strid om hvor grensen til Sverige skulle gå|En sak om hvem som skulle bli konge i Norge|En rettssak mot en svensk minister # Norge hadde stor handelsflåte og ville ha egne kontorer i utlandet som hjalp norske sjøfolk og bedrifter.
2 # Hvem var statsminister da unionen ble oppløst i 1905? # Christian Michelsen # Johan Sverdrup ~ Han ble statsminister i 1884.|Christian Selmer|Fridtjof Nansen # Christian Michelsen ledet regjeringen som sto fram for Stortinget 7. juni 1905.
2 # Hva ble resultatet av riksrettssaken i 1884? # Statsministeren ble dømt til å miste stillingen # Kongen mistet tronen og reiste til Sverige|Stortinget ble oppløst i to år|Alle menn i Norge fikk stemmerett # Statsminister Selmer ble dømt. Senere samme år ble Johan Sverdrup statsminister, med støtte fra flertallet på Stortinget.
2 # Hvilke to partier ble stiftet i 1884? # Venstre og Høyre # Arbeiderpartiet og Høyre ~ Arbeiderpartiet kom i 1887.|Venstre og Bondepartiet|Kristelig Folkeparti og Venstre # Striden om parlamentarismen førte til de to første partiene. Venstre var for, og Høyre støttet kongens regjering.
2 # Hva ble bestemt ved folkeavstemningen i november 1905? # At Norge skulle ha konge # At unionen skulle fortsette|At Norge skulle bli republikk|At kvinner skulle få stemme # Rundt fire av fem stemte ja til at prins Carl av Danmark skulle bli konge.
2 # Hvor møttes Norge og Sverige for å forhandle høsten 1905? # I Karlstad # I Kristiania|I Stockholm|I København # Forhandlingene foregikk i den svenske byen Karlstad. Der ble de enige om blant annet festningene ved grensen.
2 # Hvem mistet stemmeretten helt fram til 1919? # De som fikk fattigstøtte # De som bodde på landet|De som ikke hadde gård|De som var medlem av et parti # Var man så fattig at man fikk hjelp fra kommunen, kunne man miste stemmeretten. Det ble det slutt på i 1919.
2 # Hvordan viste norske kvinner hva de mente om unionen i 1905? # De samlet inn underskrifter # De stemte ved egne valglokaler|De streiket i alle fabrikker|De skrev et brev til kong Haakon # Kvinner hadde ikke stemmerett, men samlet nesten 280 000 underskrifter til støtte for oppløsningen.
2 # Hvor gammel måtte man være for å stemme ved stortingsvalg rundt 1905? # 25 år # 18 år ~ Stemmerettsalderen ble 18 år først i 1978.|21 år|30 år # Stemmerettsalderen var 25 år fram til 1920. Senere ble den senket flere ganger, og i 1978 ble den 18 år.
3 # Hvorfor var konsulatene ekstra viktige for Norge? # Landet hadde mange skip og sjøfolk ute i verden # Landet manglet et eget språk å bruke i utlandet|Sverige hadde ingen konsulater før år 1905|Kongen ønsket å bo i et norsk konsulat # Norge hadde en av verdens største handelsflåter. Mange mente at felles konsulater ikke tok nok hensyn til norske interesser.
3 # Hvilken begrunnelse brukte Stortinget 7. juni 1905 for at unionen var over? # Kongen kunne ikke skaffe Norge en regjering # Kongen hadde flyttet slottet til Stockholm|Folket hadde stemt nei til unionen i mai|Sverige hadde sendt soldater til Kristiania # Grunnloven krevde at landet hadde en regjering. Når kongen ikke klarte å danne en, mente Stortinget at han ikke lenger fungerte som norsk konge.
3 # Hvorfor holdt Norge folkeavstemning i august 1905? # For å vise at folket sto bak Stortinget # For å velge hvem som skulle bli konge ~ Det var i november.|For å bestemme om det skulle bli krig|For å gi kvinnene stemmerett # Sverige krevde å vite hva folket mente. Resultatet, 368 208 ja og 184 nei, gjorde det vanskelig å tvile.
3 # Hva gjorde prins Carl av Danmark til et godt valg som konge? # Han var gift med en britisk prinsesse og hadde en sønn # Han hadde vært statsminister i Norge fra 1884 av|Han snakket for unionen med Sverige i 1905|Han var sønn av den svenske kong Oscar 2. # Dronning Maud var datter av den britiske kongen, og Storbritannia var en viktig venn å ha. Sønnen Olav kunne føre kongerekken videre.
3 # Hvorfor er 1884 viktig for folkestyret? # Etterpå kunne ikke en regjering styre mot Stortinget # Etterpå fikk alle voksne i Norge lov til å stemme|Da ble Grunnloven skrevet av Stortinget|Da mistet kongen retten til å bo i Norge # Folket velger Stortinget. Når Stortinget også får avgjøre hvem som kan regjere, får velgerne mer makt.
3 # Hva var forskjellen på stemmeretten i 1898 og i 1913? # I 1913 gjaldt den også kvinner # I 1913 gjaldt den bare kvinner|I 1898 gjaldt den bare de rike|I 1898 gjaldt den også barn # I 1898 fikk menn allmenn stemmerett. I 1913 fikk kvinner stemme på lik linje.
3 # Hvorfor gikk regjeringen av i mai 1905? # Kongen ville ikke godkjenne loven om konsulater # Stortinget ville beholde unionen med Sverige|Folket hadde stemt fram en ny regjering i juni|Statsministeren var dømt i en riksrett # Statsrådene mente at de ikke kunne ta ansvar for kongens nei, og søkte avskjed.
3 # Hvorfor var kvinners kamp i 1905 viktig for stemmeretten? # Den viste at kvinner hadde sterke meninger om politikk # Den gjorde at kvinner fikk stemme allerede i november|Den førte til at kongen ga dem stemmerett ved lov|Den viste at kvinner ønsket å beholde unionen # Underskriftene ble brukt som argument senere: Kvinner deltok i en stor politisk sak, og burde få stemme.
4 # Hva gjorde at parlamentarismen fikk så stor betydning i 1905? # Ingen ville danne regjering mot flertallet på Stortinget # Kongen kunne velge en ny regjering uten å spørre noen|Den svenske Riksdagen fikk bestemme i norske saker|Folket kunne stemme fram en ny konge hvert år # Fordi alle visste at regjeringen måtte ha støtte i Stortinget, sto kongen uten regjering. Det ga Stortinget begrunnelsen for 7. juni.
4 # Les kilden. Hva ble Stortingets neste skritt? # Å si at unionen var oppløst # Å gi kongen en ny frist til jul|Å stemme over en ny grunnlov|Å sende soldater til Stockholm # Når kongen ikke kunne skaffe en regjering, vedtok Stortinget 7. juni at han ikke lenger fungerte som konge, og at unionen dermed var oppløst. # Hva kommer etter at landet står uten regjering? # lov05
4 # Hvilke to krav kan du lese ut av kilden? # Folkeavstemning og riving av grensefestninger # Ny konge og nytt svensk flagg i Norge|Mer handel og færre norske konsulater|Stemmerett for kvinner og ny norsk grunnlov # Kilden sier at folket må få si sin mening, og at festningene må bort. Begge deler ble en del av løsningen. # Let etter to ting som må skje «først». # sv05
4 # Hva forteller kilden om hvorfor kvinnene samlet underskrifter? # De ville bli hørt selv om de ikke kunne stemme # De ville protestere mot at unionen ble oppløst|De ville velge sin egen konge i november|De ville hjelpe mennene med å telle stemmer # Kvinnen skriver at ingen skal kunne si at halve folket var tause. # Hva er hun redd for at noen skal si? # kv05
4 # Hvordan kunne stemmeretten i 1898 endre politikken? # Arbeidere og husmenn kunne velge egne representanter # Embetsmennene fikk flere plasser enn de hadde før|Kongen fikk velge halvparten av Stortinget|Kvinner kom i flertall på Stortinget med en gang # Da menn uten eiendom fikk stemme, måtte partiene bry seg om sakene deres, som arbeidstid og lønn.
4 # Hva var et argument FOR stemmerett for kvinner rundt 1900? # Kvinner må følge lovene og bør få påvirke dem # Kvinner har nok å gjøre hjemme med barna|Mannen stemmer allerede for hele familien|Politikk vil gjøre kvinner mindre kvinnelige # De tre andre var vanlige argumenter mot. Kvinnesaksforkjempere mente at den som må følge lovene og betale skatt, også må få bestemme.
4 # Hva forteller tabellen om de to folkeavstemningene? # Det var større uenighet om kongen enn om unionen # Det var større uenighet om unionen enn om kongen|Flere stemte nei til unionen enn nei til kongen|Like mange stemte ja ved begge avstemningene # Bare 184 stemte nei i august, men nesten 70 000 stemte nei i november. Mange av dem ønsket republikk. # Sammenlign tallene i kolonnen «Nei». # tab05
4 # Norge har ofte mindretallsregjeringer. Hvordan er det mulig med parlamentarisme? # Regjeringen kan sitte til et flertall går mot den # Regjeringen trenger ikke bry seg om Stortinget|Kongen gir den ekstra stemmer i Stortinget|Den får sitte i ett år uten å bli kastet # Vi kaller det negativ parlamentarisme: Regjeringen må ikke ha flertall bak seg, men den kan ikke ha et flertall mot seg.
5 # En regjering sier at den går av hvis den taper en avstemning om en ny lov. Den taper. Hva skjer nå? # Regjeringen søker avskjed, og en ny dannes # Regjeringen fortsetter, men uten statsministeren|Loven blir vedtatt likevel, og alt er som før|Kongen bestemmer om avstemningen skal telle # Dette heter å stille kabinettsspørsmål. Når flertallet likevel sier nei, må regjeringen gå. Det følger av parlamentarismen.
5 # Hva kan vi IKKE vite ut fra resultatet 368 208 ja og 184 nei? # Hva kvinnene mente om unionen # Hva mennene som stemte, mente|At nesten alle velgerne sa ja|At svært få stemte nei # Bare menn fikk stemme. For å vite noe om kvinnene må vi bruke andre kilder, som underskriftslistene. # Hvem er ikke med i tallene?
5 # Hvilket resonnement forklarer best at det ikke ble krig i 1905? # Begge land hadde noe å tape, og begge ga litt i forhandlingene # Sverige hadde ingen soldater og kunne derfor ikke gå til krig|Norge var medlem av FN, og organisasjonen stanset konflikten|Folk i de to landene visste ikke at det var en konflikt # Begge land hadde gjort klar soldater. Men krig ville kostet mye, og i Karlstad kunne begge vise til noe de fikk. FN kom først i 1945.
5 # Tenk deg at parlamentarismen ikke var innført før 1905. Hva er den best begrunnede følgen? # Kongen kunne lettere ha satt inn en regjering som ville beholde unionen # Kvinner ville ha fått stemmerett tidligere, siden kongen bestemte mer|Norge ville aldri ha hatt skip eller handel med andre land|Unionen ville ha blitt oppløst av den svenske Riksdagen i 1884 # Bruddet bygde på at kongen ikke fant noen regjering. Uten kravet om støtte i Stortinget ville det vært lettere å finne en. # Hva var det som gjorde at kongen sto fast?
5 # I et land er det konge, grunnlov og valgt parlament. Statsministeren må gå når parlamentet krever det. Hva er den beste beskrivelsen? # Konstitusjonelt monarki med parlamentarisme # Enevelde med en rådgivende forsamling|Republikk med en folkevalgt president|Diktatur med en svak statsminister # Kongen er bundet av grunnloven (konstitusjonelt monarki), og regjeringen må godtas av parlamentet (parlamentarisme).
5 # En svensk og en norsk avis fra 1905 skriver helt ulikt om 7. juni. Hva er den beste måten å bruke dem på? # Sammenligne dem og spørre hva hver av dem vil oppnå # Bruke den norske, siden saken gjaldt Norge mest|Kaste begge, siden aviser aldri kan være kilder|Regne med at sannheten ligger midt mellom dem # Begge er nyttige kilder til hva folk mente. Forskjellene forteller om interessene deres. Sannheten ligger ikke alltid midt imellom.
5 # Noen sier: «I 1905 ble Norge et demokrati for alle.» Hva er den beste innvendingen? # Kvinner og fattige manglet fortsatt full stemmerett # Norge hadde ikke noe storting før året 1913|Norge var fremdeles i union med Danmark i 1905|Folket fikk aldri si hva de mente om unionen # Selvstendighet og demokrati er ikke det samme. Allmenn stemmerett kom i flere steg, i 1898, 1913 og 1919.
5 # Hvilket eksempel fra i dag ligner mest på det kvinnene gjorde i 1905? # Ungdom under 18 samler underskrifter i en sak # Et parti stiller liste ved kommunevalget|En velger leverer blank stemme ved et valg|En statsråd svarer på spørsmål i Stortinget # Ungdom uten stemmerett kan også påvirke uten å stemme, akkurat som kvinnene i 1905. # Hva kunne kvinnene ikke gjøre i 1905?`,
  P: `1 # Unionen med Sverige varte fra 1814 til 1905. # Unionen med Sverige varte fra 1380 til 1814.
1 # Norge ble helt selvstendig uten krig i 1905. # Norge vant en lang krig mot Sverige i 1905.
1 # Haakon 7. var dansk prins før han ble konge i Norge. # Haakon 7. var svensk prins før han ble konge i Norge.
2 # Kvinner samlet inn underskrifter i 1905 fordi de ikke fikk stemme. # Kvinner stemte ved begge folkeavstemningene i 1905.
2 # Ved avstemningen i august 1905 sa bare 184 menn nei. # Ved avstemningen i august 1905 stemte nesten halvparten nei.
2 # Menn fikk allmenn stemmerett før kvinner. # Kvinner og menn fikk allmenn stemmerett samme år.
3 # Med parlamentarisme må regjeringen gå hvis Stortinget vedtar mistillit. # Med parlamentarisme kan bare kongen bestemme at regjeringen må gå.
3 # I unionen hadde Norge eget storting og egne lover. # I unionen hadde Norge ikke noe eget storting.
3 # Norge måtte rive festninger ved grensen etter forhandlingene i 1905. # Sverige måtte gi Norge et stort landområde i 1905.
4 # En mindretallsregjering kan styre så lenge den ikke får flertallet mot seg. # En regjering må alltid ha over halvparten av plassene i Stortinget.
4 # Fattige som fikk støtte, kunne miste stemmeretten også etter 1913. # Fra 1913 hadde absolutt alle voksne i Norge stemmerett.
5 # Parlamentarismen ble til gjennom praksis og ble skrevet inn i Grunnloven først i 2007. # Parlamentarismen sto i Grunnloven allerede da den ble vedtatt i 1814.
5 # Kongen kan i dag bare utnevne regjeringer som Stortinget godtar. # Kongen kan i dag velge en regjering selv om hele Stortinget er imot.`,
  R: `2 # Hva skjedde i 1905? Sett det i rekkefølge. # Stortinget vedtar egne konsulater|Kongen sier nei til loven|Regjeringen søker avskjed|Stortinget oppløser unionen|Folket velger kongedømme # Loven og kongens nei kom i mai, vedtaket om unionen 7. juni, og avstemningen om kongedømme i november.
3 # Sett gruppene i den rekkefølgen de fikk stemme ved stortingsvalg. # Embetsmenn og selveiende bønder|Alle menn som ikke fikk fattigstøtte|Kvinner med en viss inntekt|Alle kvinner som ikke fikk fattigstøtte|Også de som fikk fattigstøtte # Det skjedde i 1814, 1898, 1907, 1913 og 1919.
4 # Sett leddene i årsaksrekken i rekkefølge. # Regjeringen må ha støtte i Stortinget|Kongen nekter å godkjenne en lov som Stortinget vil ha|Regjeringen vil ikke ta ansvar for kongens nei og går av|Ingen vil danne en ny regjering mot Stortinget|Stortinget sier at kongen ikke lenger fungerer som konge # Parlamentarismen fra 1884 er grunnen til at kongens nei fikk så store følger.
5 # Slik går det til når en regjering mister støtten i dag. Sett det i rekkefølge. # Et parti foreslår mistillit|Flertallet på Stortinget stemmer for forslaget|Statsministeren leverer avskjedssøknad til kongen|Kongen gir oppdraget til en som Stortinget kan godta|En ny regjering blir utnevnt i statsråd # Det er Stortinget som avgjør. Kongen gjør det formelle.`,
  Y: `1 # Fra 1814 til 1905 var Norge i union med [Sverige|Danmark|Finland]. Landene hadde felles [konge|storting|grunnlov]. # Unionen med Danmark var over i 1814. Storting og grunnlov hadde Norge selv.
2 # I [1898|1814|1945] fikk menn allmenn stemmerett, og i [1913|1884|1905] fikk kvinner det samme. # Det gikk femten år mellom de to vedtakene.
3 # Da kongen sa nei til loven om [konsulater|skoler|jernbaner], gikk [regjeringen|Stortinget|dronningen] av, og kongen klarte ikke å danne en ny. # Dermed kunne Stortinget si at kongen ikke lenger fungerte som norsk konge.
4 # Etter [1884|1814|1919] måtte regjeringen ha støtte i [Stortinget|Høyesterett|kommunene]. Derfor kunne ikke [kongen|folket|avisene] i 1905 bare sette inn en ny regjering. # Dette er sammenhengen mellom parlamentarismen og unionsoppløsningen.`,
  A: `23 # Koble årstallet til det som skjedde. # 1814 = Norge får grunnlov og union med Sverige|1884 = regjeringen må gå etter riksrett|1898 = menn får allmenn stemmerett|1905 = unionen med Sverige blir oppløst|1913 = kvinner får allmenn stemmerett|1919 = også fattige med støtte får stemme
34 # Koble personen eller gruppen til det de er kjent for. # Johan Sverdrup = ble statsminister i 1884 med støtte i Stortinget|Christian Michelsen = ledet regjeringen i 1905|Oscar 2. = sa nei til loven om konsulater|Gina Krog = kjempet for stemmerett for kvinner|Haakon 7. = ble valgt til konge etter en folkeavstemning`,
  S: [
    { g: "123", sp: "Når skjedde dette: i 1814, i 1905 eller etter 1905?", sp1: "Når skjedde dette: i 1814, i 1905 eller etter 1905?", k: ["1814", "1905", "Etter 1905"], t: `0 # Grunnloven blir skrevet på Eidsvoll # Eidsvollsmennene ble ferdige i mai 1814
0 # Norge kommer i union med Sverige # Det skjedde høsten 1814
0 # Unionen med Danmark tar slutt # Danmark måtte gi fra seg Norge i januar 1814
1 # Unionen med Sverige blir oppløst # Stortinget vedtok det 7. juni 1905
1 # Norge og Sverige forhandler i Karlstad # Det var høsten 1905
1 # Kongen sier nei til egne konsulater # Det var i mai 1905
1 # Kvinner samler underskrifter om unionen # Det var i august 1905, for bare menn fikk stemme
2 # Kvinner med en viss inntekt får stemme ved stortingsvalg # Det var i 1907
2 # Alle kvinner får stemme på lik linje med menn # Det var i 1913
2 # Også de som har fått fattigstøtte, får stemme # Det var i 1919` },
    { g: "45", sp: "Er dette argumentet for eller mot stemmerett for kvinner? Slik kunne folk argumentere rundt år 1900.", k: ["For", "Mot"], hint: "Hva ville den som sier dette, at Stortinget skulle gjøre?", t: `0 # Den som betaler skatt, bør få være med og bestemme # Det var et argument for: Kvinner betalte også skatt
0 # Lovene gjelder kvinner like mye som menn # Et argument for, bygd på likhet
0 # Kvinner har kunnskap om skole og barn som politikken trenger # Et argument for, bygd på nytte for samfunnet
0 # I 1905 viste kvinner at de bryr seg om landets styre # Underskriftene i 1905 ble brukt som argument for
0 # Et folkestyre der halve folket er utestengt, er ikke et ekte folkestyre # Et argument for, bygd på demokrati
1 # Mannen stemmer på vegne av hele familien # Et argument mot, som regnet familien som én stemme
1 # Politikk vil ta tiden kvinner trenger til hjem og barn # Et argument mot, bygd på datidens kjønnsroller
1 # Kvinner er for følsomme til å ta vanskelige valg # Et argument mot, bygd på en fordom
1 # Slik har det alltid vært, og det har gått godt # Et argument mot, bygd på vane
1 # Det kan skape krangel hjemme om de to er uenige # Et argument mot, bygd på frykt for uenighet` }
  ],
  X: [
    [[1, 2], .5, r => ({ type: "kart", kart: "norden", svar: ["NO", "SE"], sp: "Trykk på de to landene som var i union fra 1814 til 1905.", losning: "Norge og Sverige var i union fra 1814 til 1905.", hint: "Danmark hadde styrt Norge fram til 1814." })],
    [[2, 3, 4], .7, stedK("norden", ["Oslo", "Stockholm", ["Karlstad", 59.38, 13.5], "Trondheim", "København"], [["Karlstad", "Trykk på byen der Norge og Sverige forhandlet om å avslutte unionen høsten 1905.", "Forhandlingene var i Karlstad i Sverige, omtrent midt mellom Kristiania og Stockholm."], ["Oslo", "Trykk på byen der Stortinget vedtok å oppløse unionen 7. juni 1905.", "Stortinget lå, og ligger, i hovedstaden. Den het Kristiania til 1925."], ["Stockholm", "Trykk på hovedstaden i landet som Norge brøt unionen med.", "Stockholm er hovedstaden i Sverige. Der bodde unionskongen."], ["København", "Trykk på hovedstaden i landet som den nye norske kongen kom fra i 1905.", "Prins Carl kom fra Danmark, der København er hovedstad."], ["Trondheim", "Trykk på byen der Haakon 7. og Maud ble kronet i 1906.", "Kroningen var i Nidarosdomen i Trondheim i 1906."]], { utsnitt: [55, 4, 65, 20] })]
  ],
  rask: `Unionen oppløst # 1905 # 1814|1884|1913
Allmenn stemmerett, menn # 1898 # 1913|1814|1945
Allmenn stemmerett, kvinner # 1913 # 1898|1905|1978
Grunnloven # 1814 # 1884|1905|1536
Parlamentarismen # 1884 # 1814|1913|1920
Valgt til konge i 1905 # Haakon 7. # Oscar 2.|Olav 5.|Karl Johan
Statsminister i 1905 # Michelsen # Sverdrup|Nansen|Selmer
Unionskonge i 1905 # Oscar 2. # Haakon 7.|Karl Johan|Olav 5.
Union 1814–1905 med … # Sverige # Danmark|Finland|Tyskland
Byen de forhandlet i, 1905 # Karlstad # Stockholm|Bergen|Uppsala
Kongens rett til å si nei # veto # valg|dom|union
Dømte statsråder i 1884 # riksrett # tingrett|politiet|kongen
Stemte nei i august 1905 # 184 # 18 400|69 264|1 905
Stemmerettsalder i dag # 18 år # 16 år|20 år|25 år`
});

/* ============================== FØRSTE VERDENSKRIG ============================== */
FIG.all1 = () => F.kart("europa", { farg: { DE: "oransje", AT: "oransje", HU: "oransje", CZ: "oransje", SK: "oransje", SI: "oransje", HR: "oransje", BA: "oransje", FR: "bla", GB: "bla", RU: "bla", RS: "gul" }, tekst: [["Tyskland", 52, 10.5, "ink"], ["Østerrike-Ungarn", 47.6, 18, "ink", 11], ["Russland", 56, 38, "ink"], ["Frankrike", 45.6, 1.6, "ink"], ["Storbritannia", 53.5, -2, "ink", 10]], punkt: [STED("Sarajevo", "rod", "h")], utsnitt: [35, -10, 70, 45] });
FIG.brev14 = () => kilde("Toget var pyntet med blomster, og vi sang hele veien. Alle sier at vi er hjemme igjen til jul.", "brev", "Soldat, " + LAGET, "august 1914");
FIG.brev16 = () => kilde("Vi har ligget i den samme gjørma i fem måneder. Linjen har flyttet seg noen hundre meter. Jeg vet ikke lenger hva vi venter på.", "dagbok", "Soldat, " + LAGET, "1916");
FIG.vers = () => F.tabell([["Versaillestraktaten 1919", "Krav til Tyskland"], ["Skyld", "Må ta på seg ansvaret for krigen"], ["Penger", "Må betale store erstatninger"], ["Hær", "Høyst 100 000 soldater"], ["Land", "Mister områder og alle koloniene"]]);
FIG.sjo17 = () => kilde("Skipet vårt fraktet kull fra England. Vi var nøytrale og hadde malt det norske flagget på siden av skroget. Det hjalp ikke.", "intervju", "Norsk sjømann, " + LAGET, "1917");
samf({
  id: "sf9-forste", navn: "Første verdenskrig", ikon: "🕊️", om: "Årsaker, fronter og freden som ikke varte.",
  forklar: () => [
    { t: "**Første verdenskrig** varte fra 1914 til 1918. Rundt 40 millioner mennesker ble drept eller såret. For å forstå den må vi skille mellom **utløsende årsak** (gnisten) og **bakenforliggende årsaker** (det som lå klart til å ta fyr).", f: F.tidslinje([[1914, "Skuddene i Sarajevo", "rod"], [1917, "USA går med"], [1918, "Våpenhvile", "gronn"], [1919, "Versailles", "lilla"]], { perioder: [[1914, 1918.9, "Krig", "rod"]] }) },
    { t: "**Det som lå klart:** Stormaktene konkurrerte om kolonier og makt, de bygde store hærer, mange folk ville ha sin egen stat, og landene hadde lovet å hjelpe hverandre i **allianser**.", f: spalter([["Imperialisme", "oransje", ["Kappløp om kolonier og markeder"]], ["Militarisme", "rod", ["Våpenkappløp og ferdige krigsplaner"]], ["Nasjonalisme", "lilla", ["Eget folk først, og egen stat til alle folk"]], ["Allianser", "bla", ["Løfter om hjelp trekker flere med"]]]) },
    { t: "Europa var delt i to blokker. " + KART + " I 1914 dekket Østerrike-Ungarn mange av dagens land. {bla:Blått}: Frankrike, Russland og Storbritannia. {oransje:Oransje}: Tyskland og Østerrike-Ungarn. Serbia er gult.", f: FIG.all1() },
    { t: "**Gnisten:** 28. juni 1914 ble den østerriksk-ungarske tronfølgeren skutt i Sarajevo av en ung bosnisk serber. Alliansene gjorde at én konflikt ble til en storkrig på noen få uker.", f: F.flyt(["Østerrike-Ungarn går til krig mot Serbia", "Russland gjør seg klar til å hjelpe Serbia", "Tyskland går til krig mot Russland og Frankrike", "Tyskerne går inn i nøytrale Belgia", "Storbritannia går med"], { farger: ["oransje", "bla", "oransje", "oransje", "bla"] }) },
    { t: "I vest kjørte krigen seg fast i **skyttergraver**. Nye våpen som mitraljøser og gass gjorde angrep svært dødelige. **Norge var nøytralt**, men solgte og fraktet varer. Rundt 2000 norske sjøfolk mistet livet.", f: F.flyt(["Nye våpen gjør angrep dødelige", "Soldatene graver seg ned", "Fronten står stille i årevis", "Vinneren blir den som har mest å sette inn"]) },
    { t: "Krigen sluttet 11. november 1918. I **Versaillestraktaten** måtte Tyskland ta skylden og betale. Fire keiserriker falt, og nye land som Polen og Tsjekkoslovakia kom på kartet. **Pass på:** Freden skapte også misnøye, som andre kunne bruke senere.", f: FIG.vers() }
  ],
  H: `1914 # Krigen bryter ut # et attentat i Sarajevo ble starten på første verdenskrig
1915 # Italia bytter side # Italia gikk med i krigen mot sine tidligere allierte
1916 # Slaget ved Somme # over en million soldater ble drept, såret eller savnet i ett eneste slag
1917 # USA går med # USA gikk med i krigen på britenes og franskmennenes side
1918 # Våpenhvilen # kampene på vestfronten tok slutt 11. november
1919 # Versaillestraktaten # fredsavtalen med Tyskland ble undertegnet
1920 # Folkeforbundet # en organisasjon som skulle hindre nye kriger, begynte arbeidet sitt`,
  B: `1 # allianse # en avtale der land lover å hjelpe hverandre # alliansen|allianser
1 # nøytral # at et land ikke tar side i en krig # nøytralt|nøytralitet
12 # skyttergrav # en grøft der soldater søker dekning # skyttergraven|skyttergraver
2 # våpenhvile # en avtale om å stanse kampene # våpenhvilen|våpenstillstand
2 # attentat # et planlagt angrep for å drepe en bestemt, ofte mektig person # attentatet
2 # imperialisme # at sterke stater skaffer seg makt over andre land og kolonier # imperialismen
2 # nasjonalisme # tanken om at eget folk hører sammen og bør ha sin egen stat # nasjonalismen
3 # militarisme # at militær styrke og militære verdier får stor plass i samfunnet # militarismen
3 # utløsende årsak # hendelsen som setter i gang noe som lenge har vært i ferd med å skje # utløsende årsaker
3 # krigserstatning # penger den som tapte krigen, må betale til vinnerne # krigserstatninger|krigserstatningen
4 # total krig # en krig der hele samfunnet, også sivile og fabrikker, blir satt inn # =
4 # mobilisering # å kalle inn soldater og gjøre hæren klar til krig # mobilisere|mobiliseringen`,
  Q: `1 # Når var første verdenskrig? # 1914–1918 # 1905–1910|1939–1945 ~ Det var andre verdenskrig.|1950–1953 # Krigen startet sommeren 1914 og sluttet 11. november 1918.
1 # I hvilken by ble den østerriksk-ungarske tronfølgeren skutt i 1914? # Sarajevo # Berlin|Paris|Moskva # Sarajevo ligger i dagens Bosnia-Hercegovina. Skuddene der ble den utløsende årsaken til krigen.
1 # Hvilken rolle hadde Norge i første verdenskrig? # Norge var nøytralt # Norge kjempet på tysk side|Norge ble okkupert ~ Det skjedde i andre verdenskrig.|Norge angrep Sverige # Norge, Sverige og Danmark holdt seg utenfor. Men norske skip ble senket, og mange sjøfolk døde.
1 # Hva er en allianse? # Land som lover å hjelpe hverandre # Et land som ikke tar side i krig|En grøft soldater gjemmer seg i|En avtale om å stanse kampene # Før 1914 hadde stormaktene delt seg i to allianser.
1 # Hva het fredsavtalen som Tyskland måtte skrive under på i 1919? # Versaillestraktaten # Karlstadavtalen|FN-pakten|Kielfreden # Avtalen ble undertegnet i slottet Versailles utenfor Paris.
1 # Hva kjennetegnet krigen på vestfronten? # Skyttergraver og en front som sto stille # Raske hærer som stormet over grensene|Sjøslag mellom store seilskip|Kamper bare om natten # Etter noen få måneder gravde soldatene seg ned. Fronten flyttet seg lite på nesten fire år.
1 # Hvilket land gikk med i krigen i 1917? # USA # Sverige|Sveits|Norge # USA gikk med i april 1917 på samme side som Storbritannia og Frankrike.
1 # Hvilke to land sto på samme side da krigen startet i 1914? # Tyskland og Østerrike-Ungarn # Tyskland og Frankrike|Russland og Østerrike-Ungarn|Storbritannia og Tyskland # Tyskland og Østerrike-Ungarn var allierte. Frankrike, Russland og Storbritannia sto på den andre siden.
2 # Hvilke tre stormakter samarbeidet mot Tyskland i 1914? # Frankrike, Russland og Storbritannia # Italia, Spania og Portugal|Norge, Sverige og Danmark|Østerrike-Ungarn, Bulgaria og USA # De kalles ofte trippelententen, eller bare ententen.
2 # Hvorfor gikk Storbritannia med i krigen i august 1914? # Tyskland gikk inn i nøytrale Belgia # Tyskland senket et norsk skip|Russland angrep London|USA ba om det # Storbritannia hadde lovet å beskytte Belgias nøytralitet, og fryktet et mektig Tyskland rett over kanalen.
2 # Hvor mange norske sjøfolk døde omtrent på grunn av første verdenskrig? # Rundt 2000 # Rundt 20|Rundt 200 000|Ingen # Selv om Norge var nøytralt, ble flere hundre norske skip senket av miner og ubåter. Kildene oppgir litt ulike tall.
2 # Hva var en viktig grunn til at USA gikk med i 1917? # Tyske ubåter senket skip fra nøytrale land # Tyskland gikk til angrep på New York|Storbritannia var i ferd med å vinne alene|Russland ba om å få amerikanske kolonier # I 1917 begynte Tyskland å senke skip uten varsel, også fra nøytrale land som USA.
2 # Hva ble Tyskland tvunget til i Versaillestraktaten? # Å ta på seg skylden og betale erstatning # Å bli en del av Frankrike|Å gi keiseren mer makt|Å holde på alle koloniene sine # Tyskland måtte også redusere hæren og gi fra seg landområder og kolonier.
2 # Hvilke riker gikk i oppløsning på grunn av krigen? # Østerrike-Ungarn og Det osmanske riket # Storbritannia og Frankrike|USA og Japan|Norge og Sverige # Også keiserdømmene i Tyskland og Russland falt. Kartet over Europa og Midtøsten ble tegnet på nytt.
2 # Hvilket land ble gjenopprettet som egen stat etter krigen? # Polen # Sveits|Portugal|Danmark # Polen hadde vært delt mellom Russland, Tyskland og Østerrike siden slutten av 1700-tallet.
2 # Hva var Folkeforbundet? # En organisasjon som skulle hindre nye kriger # En hær som var ledet av Tyskland|Et parti som ville ha krig|En allianse mellom to keisere # Folkeforbundet begynte arbeidet i 1920. Det regnes som en forløper for FN.
2 # Hvilken ny type våpen fra første verdenskrig ble senere forbudt i internasjonale avtaler? # Giftgass # Sverd|Kanoner|Piler # Giftgass ga store lidelser. I 1925 ble landene enige om å forby bruk av den i krig.
3 # Hva er forskjellen på skuddene i Sarajevo og alliansene som årsaker? # Skuddene utløste krigen, alliansene gjorde den stor # Skuddene var viktigst, og alliansene betydde ingenting|Alliansene utløste krigen, skuddene gjorde den stor|Begge skjedde etter at krigen hadde startet # Utløsende årsak er gnisten. Bakenforliggende årsaker har bygd seg opp over lang tid. # Hva var gnisten, og hva var bensinen?
3 # Hvorfor ble frontene i vest stående stille? # Forsvarsvåpnene var sterkere enn det angriperne hadde # Soldatene hadde fått ordre om å ikke skyte|Det var alltid våpenhvile om vinteren|Hærene var for små til å dekke hele fronten # Mitraljøser, piggtråd og artilleri gjorde det svært farlig å løpe mot fienden. Derfor gravde begge sider seg ned.
3 # Hva mener vi med at krigen var en «total krig»? # Hele samfunnet ble brukt til å føre krigen # Alle land i verden var med|Ingen soldater overlevde|Krigen var helt slutt i 1918 # Fabrikker laget våpen, kvinner tok over mange jobber, mat ble rasjonert, og sivile ble rammet.
3 # Hvordan påvirket krigen mange kvinners stilling? # De tok over jobber som menn hadde hatt # De fikk forbud mot å arbeide i fabrikker|De ble generaler i de fleste hærene|De mistet stemmeretten i Storbritannia # Kvinner arbeidet blant annet i våpenfabrikker. I flere land, som Storbritannia, fikk mange kvinner stemmerett kort tid etter.
3 # Hvorfor ble det dyrtid og matmangel i Norge, enda landet var nøytralt? # Varer fra utlandet ble dyre og vanskelige å få # Bøndene i Norge ble sendt til fronten|Tyskland tok all maten med makt|Norge ga bort maten sin gratis # Norge kjøpte mye korn fra andre land. Blokade og ubåter gjorde handelen farlig. Noen ble rike på krigen, mens mange fikk det trangt.
3 # Hvorfor var mange tyskere misfornøyde med Versaillestraktaten? # De mente at kravene var urettferdige og ydmykende # De fikk for mange nye landområder å styre|De ønsket at hæren skulle bli enda mindre|De syntes erstatningene var for lave # Skyldparagrafen og erstatningene ble opplevd som en ydmykelse. Det kunne politikere som Hitler bruke senere.
3 # Hvordan kunne nasjonalisme føre til krig? # Folk uten egen stat ville løsrive seg fra store riker # Folk sluttet å bry seg om hvilket land de bodde i|Alle folk ble enige om å dele de samme grensene|Folk nektet å tjene i sitt eget lands hær # I Østerrike-Ungarn levde mange folkegrupper. Noen serbere og bosniere ville ut, og det førte til attentatet i Sarajevo.
3 # Hvorfor trodde mange i 1914 at krigen ville bli kort? # Tidligere kriger i Europa hadde ofte vært korte # De visste at USA ville komme etter en uke|De hadde avtalt en sluttdato på forhånd|De hadde ingen våpen til en lang krig # Både soldater og ledere så for seg raske angrep. De undervurderte hva de nye våpnene kunne gjøre.
4 # Les kilden. Hvilken stemning viser den? # Forventning og tro på en kort krig # Sorg over venner som er borte|Sinne mot egne offiserer|Likegyldighet til hele krigen # Blomster, sang og «hjemme igjen til jul» viser at soldaten trodde det skulle gå fort. # Se på ordene om toget og julen. # brev14
4 # Hva forteller kilden om krigen i 1916? # Den hadde kjørt seg fast, og motet var lavt # Hæren rykket raskt framover|Soldatene fikk nye oppgaver hver uke|Fienden hadde gitt opp # «Den samme gjørma i fem måneder» viser en stillestående skyttergravskrig, og soldaten tviler på meningen. # Hvor mye har linjen flyttet seg? # brev16
4 # Hvilken sammenheng viser kilden? # At også nøytrale land ble rammet av krigen # At norske skip deltok i kampene|At nøytrale land var trygge på havet|At flagget beskyttet alle skip # Norge var nøytralt, men skip som fraktet varer til England, ble senket av ubåter og miner. # Hva mener sjømannen med «det hjalp ikke»? # sjo17
4 # Hvilket av kravene i tabellen gjorde at Tyskland fikk økonomiske problemer? # Erstatningene # Kravet om å ta skylden|Taket på 100 000 soldater|At traktaten kom i 1919 # Erstatningene ga staten en stor utgift i en tid da landet alt hadde gjeld etter krigen. # Hvilken rad handler om penger? # vers
4 # Hvordan gjorde alliansene konflikten større? # Når ett land gikk til krig, fulgte vennene etter # Landene ble så mange at ingen ville starte|De gjorde at alle land måtte være nøytrale|De tvang landene til å forhandle i Sarajevo # Østerrike-Ungarn hadde Tyskland i ryggen, og Serbia hadde støtte fra Russland, som igjen var alliert med Frankrike.
4 # Hvordan henger krigen sammen med revolusjonen i Russland i 1917? # Nederlag, sult og store tap gjorde folk rasende på tsaren # Seieren gjorde tsaren så populær at han fikk mer makt|Russland var nøytralt og hadde derfor råd til en revolusjon|Tyskland okkuperte hele Russland og satte inn Lenin som konge # Krigen gjorde nøden verre og fjernet tilliten til tsaren. Det var en viktig årsak til revolusjonen.
4 # Hvilken følge fikk krigen utenfor Europa? # Folk i koloniene ble sendt ut i en krig de ikke hadde valgt # Alle koloniene ble frie stater i 1918|Ingen andre verdensdeler merket noe til krigen|Kampene foregikk bare i Afrika og Asia # Soldater og arbeidere fra blant annet India og store deler av Afrika deltok. Mange ventet mer frihet etterpå, og ble skuffet.
4 # Hvorfor var Folkeforbundet svakt fra starten? # USA var ikke med, og det hadde ingen egen hær # Bare Tyskland og Russland fikk være medlemmer|Det hadde makt til å bestemme over alle land|Det ble lagt ned etter bare noen få måneder # Den amerikanske presidenten hadde foreslått forbundet, men USA ble aldri medlem. Forbundet kunne vanskelig stanse en stat som ville krig.
5 # Hvilken endring er det best grunn til å tro at kunne ha dempet krisen i 1914? # At Tyskland hadde bedt Østerrike-Ungarn om å forhandle # At Norge hadde fått flere konsulater i utlandet|At tronfølgeren hadde reist til Sarajevo med et annet tog|At FN hadde sendt soldater til Bosnia # Tyskland lovte full støtte. Uten den ville Østerrike-Ungarn hatt mer grunn til å forhandle. FN fantes ikke. Vi kan aldri vite sikkert, men vi kan begrunne det.
5 # «Krigen kom fordi noen skjøt tronfølgeren.» Hva er den beste vurderingen? # Det forklarer hvorfor den kom da, men ikke hvorfor den ble så stor # Det er hele forklaringen, for ingenting annet var viktig|Det er feil, for ingen ble skutt i 1914|Det forklarer hvorfor USA gikk med tre år senere # Attentater har skjedd uten at det ble verdenskrig. Allianser, rustning og rivalisering må med i forklaringen.
5 # To historikere er uenige om hvor mye av skylden Tyskland hadde. Hva sier det om historiefaget? # Kilder kan tolkes ulikt, og tolkninger må begrunnes # Historie er bare meninger, så alt er like riktig|En av dem må ha løyet om årstallene|Gamle hendelser kan man ikke vite noe om # Historikere er enige om mye, men vekter årsaker ulikt. En god tolkning bygger på kilder og argumenter.
5 # Tenk deg at freden i 1919 hadde vært mildere. Hvilken følge er best begrunnet? # Hitler ville hatt mindre misnøye å spille på # Økonomisk krise ville vært umulig på 1930-tallet|Tyskland ville ha vunnet krigen likevel|Norge ville ha mistet sin nøytralitet # Traktaten var én av flere årsaker til at nazismen fikk støtte. En mildere fred kunne tatt bort ett argument, men ikke alle problemene.
5 # En plakat fra 1915 viser en smilende soldat og teksten «Han venter på deg». Hva er den mest nyttig som kilde til? # Hvordan staten ville få folk til å melde seg # Hvordan soldatene egentlig hadde det ved fronten|Hvor mange soldater som deltok i krigen|Hvem som startet krigen i 1914 # Plakaten er propaganda. Den forteller om hva avsenderen ville oppnå, ikke om livet i skyttergravene.
5 # Hva er den beste grunnen til å lese både brev fra soldater og taler fra generaler? # De så krigen fra ulike steder og hadde ulike hensikter # Brev er alltid sanne, mens taler alltid er løgn|Da får man dobbelt så mange årstall å pugge|Generalene visste alt om livet i skyttergravene # Soldaten kan fortelle om hverdagen, generalen om planene. Begge kan også utelate noe. Sammen gir de et bedre bilde.
5 # Hvilken situasjon i dag ligner mest på det alliansene gjorde i 1914? # En konflikt mellom to land trekker inn landene som har lovet dem hjelp # To naboland krangler om fisk og løser det i en domstol|Et land velger ny regjering etter et valg|Et land ber om nødhjelp etter et jordskjelv # Løfter om hjelp kan hindre krig, fordi angriperen blir forsiktig. Men de kan også gjøre en krig større.`,
  P: `1 # Krigen startet i 1914 og sluttet i 1918. # Krigen startet i 1939 og sluttet i 1945.
1 # Norge var nøytralt i første verdenskrig. # Norge kjempet på britisk side i første verdenskrig.
2 # Tyskland gikk inn i det nøytrale Belgia i 1914. # Belgia gikk til angrep på Tyskland i 1914.
2 # Norske sjøfolk døde selv om Norge var nøytralt. # Ingen nordmenn døde på grunn av første verdenskrig.
2 # Soldater fra koloniene deltok i krigen. # Bare europeere deltok i krigen.
2 # Versaillestraktaten krevde at Tyskland skulle betale erstatning. # Versaillestraktaten krevde at Frankrike skulle betale erstatning.
3 # Attentatet i Sarajevo var den utløsende årsaken til krigen. # Attentatet i Sarajevo var den eneste årsaken til krigen.
3 # Kvinner tok over mange jobber mens mennene var i krigen. # Kvinner ble holdt helt utenfor arbeidslivet under krigen.
3 # Alliansene gjorde at mange land ble trukket inn. # Alliansene gjorde at krigen bare angikk to land.
4 # Russland gikk ut av krigen etter revolusjonen i 1917. # Russland gikk inn i krigen etter revolusjonen i 1917.
4 # Folkeforbundet ble laget for å løse konflikter uten krig. # Folkeforbundet ble laget for å hjelpe Tyskland å vinne.
5 # Misnøye med freden var én av flere grunner til at nazistene fikk støtte. # Freden i 1919 er den eneste grunnen til at nazistene fikk støtte.`,
  R: `23 # Slik ble en konflikt til en storkrig. Sett det i rekkefølge. # Tronfølgeren blir skutt i Sarajevo|Østerrike-Ungarn går til krig mot Serbia|Tyskland går til krig mot Russland|Tyske soldater går inn i Belgia|Storbritannia går til krig mot Tyskland # Alt dette skjedde fra 28. juni til 4. august 1914.
3 # Sett hendelsene i krigen i rekkefølge. # Mange tror på en kort krig|Hærene graver seg ned|USA går med på vestmaktenes side|Tyskland ber om våpenhvile|Fredsavtalen blir undertegnet i Versailles # 1914, høsten 1914, 1917, 1918 og 1919.
45 # Sett årsaksrekken i rekkefølge, fra krigen til 1930-tallet. # Tyskland taper første verdenskrig|Versaillestraktaten gir landet skylden og store krav|Mange tyskere føler seg ydmyket av avtalen|Politikere lover å rive avtalen i stykker|Et parti som bruker denne misnøyen, får mange stemmer # Dette er én av linjene fra 1918 til 1933. Den økonomiske krisen er en annen.`,
  Y: `1 # Første verdenskrig startet i [1914|1905|1939] etter at tronfølgeren i [Østerrike-Ungarn|Norge|Frankrike] ble skutt. # Attentatet skjedde i Sarajevo 28. juni 1914.
2 # På [vestfronten|Nordpolen|Middelhavet] lå soldatene i [skyttergraver|slott|seilskip] og kom nesten ikke framover. # Fronten i Frankrike og Belgia sto nesten stille i flere år.
3 # Attentatet var den [utløsende|eneste|siste] årsaken. Alliansene og våpenkappløpet var [bakenforliggende|tilfeldige|uviktige] årsaker. # Gnisten kom i Sarajevo, men mye var alt klart til å ta fyr.
4 # Versaillestraktaten ga [Tyskland|Belgia|Norge] skylden for krigen. Det skapte [misnøye|ro|likegyldighet] som ble brukt i [politikken|musikken|idretten] på 1920- og 1930-tallet. # Mange tyske politikere lovte å oppheve avtalen.`,
  A: `3 # Koble hver bakenforliggende årsak til et eksempel. # imperialisme = stormaktene konkurrerer om kolonier i Afrika|militarisme = Tyskland og Storbritannia bygger stadig flere krigsskip|nasjonalisme = serbere vil samle alle serbere i én stat|allianser = Russland og Frankrike lover å hjelpe hverandre # Hver av årsakene gjorde faren for storkrig større.
4 # Koble årsak og virkning. # tyske ubåter senker nøytrale skip = USA går med i krigen|mitraljøser og piggtråd = soldatene graver seg ned|menn sendes til fronten = kvinner tar over jobber i fabrikker|blokade og ubåter til havs = matvarer blir dyre i Norge|Østerrike-Ungarn går i oppløsning = nye stater som Tsjekkoslovakia oppstår`,
  S: [
    { g: "345", sp: "Er dette en bakenforliggende årsak, en utløsende hendelse eller en følge av krigen?", sp1: "Bakenforliggende årsak, utløsende hendelse eller følge av krigen?", k: ["Bakenforliggende årsak", "Utløsende hendelse", "Følge"], hint: "Skjedde det lenge før, i ukene sommeren 1914, eller etterpå?", t: `0 # Stormaktene ruster opp i mange år # Våpenkappløpet hadde pågått lenge
0 # Landene deler seg i to allianser # Alliansene ble laget i tiårene før krigen
0 # Kamp om kolonier og råvarer # Rivaliseringen bygde seg opp på slutten av 1800-tallet
0 # Folkegrupper i Østerrike-Ungarn vil ha egne stater # Nasjonalismen hadde vokst gjennom hele 1800-tallet
1 # Tronfølgeren blir skutt i Sarajevo # Attentatet var gnisten 28. juni 1914
1 # Østerrike-Ungarn går til krig mot Serbia i juli 1914 # Dette satte alliansene i gang
2 # Polen blir egen stat igjen # Det skjedde i 1918
2 # Tyskland må betale erstatning # Det ble bestemt i 1919
2 # Folkeforbundet blir opprettet # Det kom etter krigen for å hindre nye kriger
2 # Den tyske keiseren må gå av # Keiseren abdiserte i november 1918` },
    { g: "12", sp: "Hvilken side sto landet på i 1914, eller var det nøytralt?", sp1: "Hvor hører landet hjemme i 1914?", k: ["Mot Tyskland", "Med Tyskland", "Nøytralt"], t: `0 # Frankrike # Frankrike var alliert med Russland
0 # Russland # Russland støttet Serbia
0 # Storbritannia # Storbritannia gikk med da Belgia ble angrepet
0 # Serbia # Serbia ble angrepet av Østerrike-Ungarn
1 # Østerrike-Ungarn # Østerrike-Ungarn var Tysklands nærmeste allierte
1 # Det osmanske riket # Riket gikk med på tysk side høsten 1914
2 # Norge # De nordiske landene holdt seg utenfor
2 # Sverige # De nordiske landene holdt seg utenfor
2 # Sveits # Sveits var nøytralt gjennom hele krigen
2 # Spania # Spania var nøytralt gjennom hele krigen` }
  ],
  X: [
    [[1, 2], .6, r => { const [k, sp, los] = r.av([["BA", "Trykk på landet der skuddene i Sarajevo falt i 1914. " + KART, "Sarajevo er i dag hovedstaden i Bosnia-Hercegovina."], ["BE", "Trykk på det nøytrale landet som Tyskland gikk inn i for å komme raskt til Frankrike.", "Tyskland gikk gjennom Belgia. Da gikk Storbritannia med i krigen."], ["FR", "Trykk på landet der det meste av vestfronten lå.", "Vestfronten gikk gjennom det nordlige Frankrike og Belgia."], ["RS", "Trykk på landet som Østerrike-Ungarn gikk til krig mot i juli 1914. " + KART, "Østerrike-Ungarn ga Serbia skylden for attentatet."]]); return { type: "kart", kart: "europa", utsnitt: [38, -8, 58, 30], svar: k, sp, losning: los, hint: "Tenk på hvilke land som grenser til hverandre." }; }],
    [[2, 3], .5, r => { const [k, sp, los] = r.av([["PL", "Trykk på landet som ble egen stat igjen i 1918, etter å ha vært delt mellom tre stormakter.", "Polen ble gjenopprettet i 1918."], ["FI", "Trykk på det nordiske landet som ble selvstendig fra Russland i 1917.", "Finland erklærte seg selvstendig i desember 1917."], [["EE", "LV", "LT"], "Trykk på de tre baltiske landene, som ble selvstendige da det russiske riket falt sammen.", "Estland, Latvia og Litauen ble egne stater i 1918."]]); return { type: "kart", kart: "europa", utsnitt: [47, 5, 70, 40], svar: k, sp, losning: los, hint: "Landet ligger mellom dagens Tyskland og Russland, eller ved Østersjøen." }; }]
  ],
  rask: `Krigen startet # 1914 # 1905|1918|1939
Våpenhvile # 1918 # 1914|1917|1945
Fredsavtalen # 1919 # 1914|1905|1933
USA gikk med # 1917 # 1914|1919|1941
Attentatet i 1914 # Sarajevo # Beograd|Wien|Berlin
Norge i krigen # nøytralt # alliert|okkupert|angriper
Angrepet, var nøytralt # Belgia # Sverige|Spania|Sveits
Avtale om hjelp # allianse # koloni|blokade|union
Slutt på kampene # våpenhvile # blokade|allianse|attentat
Sto stille i årevis # vestfronten # Sverige|Karlstad|Nordpolen
Fredsavtalens navn # Versailles # Karlstad|Potsdam|Genève
Skulle hindre krig, 1920 # Folkeforbundet # FN|NATO|EU
Tysk alliert, 1914 # Østerrike-Ungarn # Frankrike|Russland|Belgia
Eget folk, egen stat # nasjonalisme # imperialisme|militarisme|blokade`
});

/* ============================== DEN RUSSISKE REVOLUSJONEN ============================== */
FIG.brod17 = () => kilde("I dag sto vi seks timer i kø, og så var brødet utsolgt. Broren min er ved fronten uten skikkelige støvler. Kvinnene begynte å rope, og snart gikk hele gaten.", "dagbok", "Arbeider i hovedstaden, " + LAGET, "vinteren 1917");
FIG.plak17 = () => kilde("Fred til soldatene! Jord til bøndene! Brød til arbeiderne! All makt til rådene!", "plakat", "Etter slagord bolsjevikene brukte, " + LAGET, "1917");
FIG.bon30 = () => kilde("De tok kua, hesten og kornet. Nå heter det at alt er felles. De som sa nei, er reist bort med tog. Vi vet ikke hvor.", "brev", "Bonde, " + LAGET, "tidlig på 1930-tallet");
FIG.foto = () => kilde("På det første bildet står fire menn ved siden av lederen. På det samme bildet, trykt noen år senere, står det bare tre.", "Beskrivelse av to bilder", "Slik retusjering forekom i Sovjetunionen under Stalin");
samf({
  id: "sf9-russland", navn: "Den russiske revolusjonen", ikon: "⭐", om: "Fra tsar til Sovjetunionen, og fra håp til diktatur.",
  forklar: () => [
    { t: "Rundt 1900 ble Russland styrt av en **tsar** med nesten all makt. De fleste var fattige bønder, og arbeiderne i de nye fabrikkene hadde lange dager og lav lønn. Mange ville ha forandring.", f: F.tidslinje([[1905, "Første opprør"], [1917, "To revolusjoner", "rod"], [1922, "Sovjetunionen", "oransje"], [1928, "Stalin har makten", "graa"]]) },
    { t: "**Første verdenskrig gjorde alt verre.** Millioner av soldater ble drept eller såret, og i byene manglet folk brød. I 1917 tok tålmodigheten slutt.", f: F.flyt(["Fattigdom og lite frihet", "Krig med store tap", "Mangel på mat i byene", "Streik og opprør"], { farger: ["graa", "rod", "oransje", "lilla"] }) },
    { t: "Det var **to revolusjoner i 1917**. I den første gikk tsaren av, og en foreløpig regjering tok over. Den fortsatte krigen. I den andre tok **bolsjevikene** makten, ledet av **Lenin**. De lovte fred, jord og brød.", f: spalter([["Februar­revolusjonen", "bla", ["Tsaren går av", "Midlertidig regjering", "Krigen fortsetter"]], ["Oktober­revolusjonen", "rod", ["Bolsjevikene tar makten", "Lenin leder", "Fred med Tyskland i 1918"]]]) },
    { t: "**Hvorfor passer ikke månedene?** Russland brukte en gammel kalender som lå 13 dager etter vår. Februarrevolusjonen kom i mars etter vår kalender, og oktoberrevolusjonen 7. november." },
    { t: "Etter en blodig borgerkrig ble **Sovjetunionen** opprettet i 1922. Ideen var **kommunisme**: Fabrikker og jord skulle eies i fellesskap, og klasseforskjellene skulle bort. Men bare ett parti var lovlig, og folk som protesterte, ble straffet.", f: F.flyt(["Idé: likhet og felles eie", "Praksis: ett parti bestemmer alt", "Kritikk blir farlig"], { farger: ["gronn", "oransje", "rod"] }) },
    { t: "Etter Lenins død i 1924 tok **Stalin** over. Landet ble raskt en industristat, men prisen var enorm. Bøndene mistet jorda, millioner sultet i hjel, og millioner ble sendt til fangeleirer. **Huskeregel:** Skill mellom det en ideologi lover, og det et regime gjør." }
  ],
  H: `1905 # Den blodige søndagen # soldater skjøt mot fredelige demonstranter i St. Petersburg
1914 # Russland i krig # Russland gikk inn i første verdenskrig
1917 # Tsaren går av # tsar Nikolaj 2. måtte gi fra seg makten
1918 # Fred med Tyskland # den nye regjeringen trakk landet ut av første verdenskrig
1922 # Sovjetunionen # Sovjetunionen ble opprettet
1924 # Lenin dør # lederen for bolsjevikene døde, og en maktkamp startet
1928 # Første femårsplan # staten satte i gang den første planen for rask industribygging
1991 # Oppløsningen # Sovjetunionen ble delt i femten selvstendige stater`,
  B: `1 # revolusjon # en rask og gjennomgripende forandring av hvem som har makten i et samfunn # revolusjonen
1 # tsar # tittelen til den russiske keiseren # tsaren
2 # bolsjevikene # gruppen som ledet oktoberrevolusjonen i 1917 # bolsjevik|bolsjeviker
2 # kommunisme # en ideologi der fabrikker, jord og verdier skal eies i fellesskap # kommunismen
2 # sovjet # et råd av arbeidere, soldater eller bønder # sovjeter|sovjetet
2 # borgerkrig # en krig mellom grupper i samme land # borgerkrigen
3 # ettpartistat # et land der bare ett parti er lovlig # =
3 # planøkonomi # at staten bestemmer hva som skal produseres, og hvor mye # planøkonomien
3 # femårsplan # statens mål for hva landet skulle produsere i en bestemt periode # femårsplanen|femårsplaner
3 # kollektivisering # at bøndenes jord og dyr ble slått sammen til fellesbruk som staten styrte # tvangskollektivisering|kollektiviseringen
4 # sensur # at staten bestemmer hva som får trykkes og sies # sensuren
4 # Gulag # systemet av fangeleirer i Sovjetunionen # gulag`,
  Q: `1 # Hvem styrte Russland rundt år 1900? # En tsar # Et valgt storting|En president|En statsminister # Tsaren hadde nesten all makt. Han var keiser og trengte ikke å høre på folket.
1 # Hvilket år var de to store revolusjonene i Russland? # 1917 # 1814|1939|1968 # Begge skjedde i 1917: Tsaren gikk av i mars, og bolsjevikene tok makten i november etter vår kalender.
1 # Hvem ledet bolsjevikene i 1917? # Lenin # Stalin ~ Han tok makten først etter at Lenin døde i 1924.|Tsar Nikolaj|Napoleon # Vladimir Lenin ledet oktoberrevolusjonen og den nye staten.
1 # Hva het staten som ble opprettet i 1922? # Sovjetunionen # Tsarriket|Det osmanske riket|Weimarrepublikken # Sovjetunionen besto av Russland og flere andre republikker og varte til 1991.
1 # Hva er kommunisme? # En tanke om at fabrikker og jord skal eies i fellesskap # En tanke om at kongen skal eie alt sammen|En tro på flere guder|En regel for hvordan valg skal foregå # Målet i kommunismen er et samfunn uten klasseforskjeller. Hvordan det har gått i praksis, er en annen sak.
1 # Hva lovte bolsjevikene folk i 1917? # Fred, jord og brød # Krig, gull og ære|Konge, kirke og hær|Skole, sport og ferie # Løftene traff soldatene, bøndene og de sultne i byene.
1 # Hva er en borgerkrig? # Krig mellom grupper i samme land # Krig mellom to naboland|Krig som foregår til sjøs|Krig uten soldater # Russland hadde borgerkrig i årene etter revolusjonen.
1 # Hvem tok over makten etter at Lenin døde i 1924? # Stalin # Tsaren|Hitler|Oscar 2. # Etter en maktkamp i partiet ble Josef Stalin enerådende leder.
2 # Hva skjedde i Russland i februarrevolusjonen 1917? # Tsaren måtte gå av # Lenin ble valgt til tsar|Sovjetunionen ble oppløst|Russland gikk inn i krigen # En foreløpig regjering tok over. Den fortsatte krigen, og det ble den upopulær av.
2 # Hvorfor sier vi oktoberrevolusjonen når den skjedde i november? # Russland brukte en annen kalender # Den varte helt fra oktober til november|Noen skrev feil i en lærebok|Den startet i en by som het Oktober # Den gamle kalenderen lå 13 dager etter vår. 25. oktober i Russland var 7. november hos oss.
2 # Hva gjorde den nye regjeringen med krigen mot Tyskland? # Den sluttet fred i 1918 # Den sendte dobbelt så mange soldater|Den vant krigen på egen hånd|Den spurte tsaren om råd # Lenin hadde lovt fred. Prisen var at Russland måtte gi fra seg store landområder.
2 # Hvor lenge fantes Sovjetunionen? # Fra 1922 til 1991 # Fra 1905 til 1917|Fra 1945 til 1968|Fra 1814 til 1905 # Unionen ble opprettet etter borgerkrigen og ble oppløst i 1991.
2 # Hva var en sovjet? # Et råd av arbeidere og soldater # En russisk mynt|En hær under tsaren|En type fabrikk # Ordet betyr råd. Bolsjevikenes slagord var «All makt til sovjetene», og ordet ble også en del av navnet på Sovjetunionen.
2 # Hva var en femårsplan? # Statens mål for hva landet skulle produsere # En plan for når tsaren skulle gå av|En avtale om fred med Tyskland|Et valg som ble holdt hvert femte år # Den første startet i 1928. Målet var å bygge ut industrien svært raskt.
2 # Hva var Gulag? # Et system av fangeleirer # Et russisk parti|En stor jernbane|En fredsavtale # Millioner av mennesker ble sendt til leirer der de måtte arbeide under svært harde forhold.
2 # Hvor arbeidet de fleste i Russland rundt 1900? # I jordbruket # I store fabrikker|På kontor|I handelsflåten # Fire av fem bodde på landsbygda. Industrien vokste, men mest i noen få byer.
3 # Hvorfor ble den foreløpige regjeringen i 1917 raskt upopulær? # Den fortsatte krigen og løste ikke matmangelen # Den ga for mye jord til de fattige bøndene|Den ville hente tsaren tilbake til tronen|Den sluttet fred med Tyskland for tidlig # Folk hadde gjort opprør mot krig og sult. Når det ikke ble bedre, vant bolsjevikenes løfter fram.
3 # Hvorfor traff løftet om jord så mange? # De fleste var bønder med lite eller ingen egen jord # Alle i byene ønsket seg en hage|Tsaren hadde alt gitt bort jorda si|Jord var nødvendig for å bygge fabrikker # Mye av jorda var eid av adelen, kirken og rike godseiere.
3 # Hvordan bidro første verdenskrig til revolusjonen? # Den ga store tap, sult og sinne mot tsaren # Den ga Russland mange nye rike kolonier|Den gjorde at alle fikk jobb og bedre lønn|Den gjorde hæren mer lojal mot tsaren # Tsaren hadde selv tatt ledelsen for hæren, og fikk derfor skylden for nederlagene.
3 # Hva er forskjellen på kommunisme som idé og Sovjetunionen i praksis? # Ideen lovte likhet, men i praksis fikk partiet all makt # Ideen var å ha en tsar, men i praksis ble det ingen|Ideen kom etter at Sovjetunionen var oppløst|Det var ingen forskjell, for alle ble helt like # En liten ledelse styrte landet og straffet motstandere. Likheten i lovnadene ble ikke til like stor frihet eller makt.
3 # Hvorfor lagde staten femårsplaner? # For å gjøre landet til en industrimakt raskt # For at folk skulle få lengre ferie|For å gi bøndene jorda tilbake|For å forberede frie valg # Lederne ville ta igjen de rike landene, og fryktet et nytt angrep utenfra.
3 # Hva førte tvangskollektiviseringen til? # Matmangel og sultkatastrofe # Billigere mat for alle|At bøndene ble rike|At fabrikkene ble stengt # Bøndene mistet jord, dyr og korn. I 1932 og 1933 sultet millioner i hjel, særlig i Ukraina.
3 # Hvorfor var det farlig å kritisere Stalin? # Kritikere kunne bli arrestert, sendt i leir eller drept # Kritikere måtte betale litt mer i skatt|Kritikere ble sendt til andre land som diplomater|Kritikere mistet retten til å stemme på andre partier # Under Stalin fantes ingen fri presse og ingen uavhengige domstoler. Uttalelser i privat lag kunne også bli meldt.
3 # Hva skiller en revolusjon fra et vanlig regjeringsskifte? # Selve måten landet styres på, blir forandret # Det blir valgt en ny statsminister fra et annet parti|Det skjer alltid uten at noen blir skadet|Det må være godkjent av kongen på forhånd # Ved et vanlig skifte gjelder de samme reglene. I en revolusjon blir reglene for hvem som har makt, byttet ut.
4 # Hvilke årsaker til opprøret finner du i kilden? # Matmangel og misnøye med krigen # Ønske om flere kolonier|Krav om stemmerett for kvinner|Uenighet om hvilken kalender de skulle bruke # Kilden nevner brødkøer og en bror som er dårlig utstyrt ved fronten. # Hva klager personen over? # brod17
4 # Hvem ville hvert av løftene på plakaten vinne støtte fra? # Soldater, bønder og arbeidere # Generaler, adel og prester|Tsaren og familien hans|Fabrikkeiere og bankfolk # Fred til soldatene, jord til bøndene og brød til arbeiderne. Hvert løfte var rettet mot en stor gruppe. # Se hvem som er nevnt etter hvert løfte. # plak17
4 # Hva beskriver kilden? # Tvangskollektivisering # Februarrevolusjonen|Freden med Tyskland|Løftet om jord til bøndene # Bonden mister dyr og korn til fellesbruket, og de som protesterte, ble sendt bort. # Hva har skjedd med kua og hesten? # bon30
4 # Hva kan de to bildene fortelle oss? # At staten endret kilder for å endre historien # At bilder er helt umulige å bruke som kilder|At den fjerde mannen aldri hadde eksistert|At fotografen hadde dårlig utstyr # Folk som falt i unåde, kunne bli fjernet fra bilder. Endringen er selv en kilde til hvordan regimet brukte historien. # Hvorfor ville noen ta bort en person? # foto
4 # Hva hadde februarrevolusjonen og unionsoppløsningen i 1905 til felles? # En monark mistet makten han hadde hatt # Begge førte til flere år med borgerkrig|Begge ble ledet av et kommunistparti|Begge skjedde midt i en verdenskrig # Oscar 2. mistet den norske tronen, og tsaren måtte gå av. Men i Norge skjedde det fredelig, og med valgte folk i ledelsen.
4 # Hvordan påvirket revolusjonen resten av Europa? # Den ga håp hos noen og frykt hos andre # Alle land i Europa ble kommunistiske|Den ble nesten ikke lagt merke til utenfor landet|Den gjorde at alle konger i Europa gikk av # Mange arbeidere ble inspirert. Andre fryktet at det samme ville skje hos dem, og den frykten ble brukt av fascister og nazister.
4 # Hva er den viktigste grunnen til at Stalin kunne ta så mye makt? # Staten hadde bare ett parti og ingen fri kontroll # Folket valgte ham i et valg med mange partier|Tsaren hadde pekt ham ut som sin etterfølger|De andre landene i Europa krevde det # Når ingen domstoler, aviser eller andre partier kan si imot, kan én leder få nesten ubegrenset makt.
4 # Industrien vokste raskt på 1930-tallet. Hvorfor kan vi ikke bare kalle det en suksess? # Millioner betalte med livet, helsen eller friheten # Industrien laget bare varer til utlandet|Bøndene fikk for mye jord å passe på|Landet hadde vært rikere under tsaren # En vurdering må se på hele bildet: både veksten og hva den kostet menneskene.
5 # Hvilken endring er det best grunn til å tro at kunne hindret oktoberrevolusjonen? # At regjeringen hadde sluttet fred og delt ut jord tidligere # At februarrevolusjonen hadde skjedd i mars i stedet|At tsaren hadde tatt over ledelsen av hæren tidligere|At Norge hadde brutt unionen med Sverige senere # Da ville bolsjevikenes viktigste løfter hatt mindre å tilby. Vi kan ikke vite det sikkert, men dette bygger på kjente årsaker.
5 # En elev skriver: «Revolusjonen var bra, for den lovte likhet.» Hva mangler i vurderingen? # Hva som faktisk skjedde etterpå # Hvilken dato den skjedde på|Hva tsaren het til fornavn|Hvor mange som bodde i Norge # En vurdering må skille mellom løfter og resultater, og si noe om hvem det gikk ut over.
5 # Et regime stenger alle aviser unntatt sin egen. Hvilken følge er mest sannsynlig? # Folk får vite lite om feil som ledelsen gjør # Avisene skriver mer kritisk om ledelsen|Ledelsen gjør færre feil enn før|Folk stoler mer på hverandre # Uten fri presse mister samfunnet en kontroll. Under sultkatastrofen i 1932 og 1933 nektet myndighetene for det som skjedde.
5 # Hva er den beste kilden til hvordan bønder opplevde kollektiviseringen? # Private brev og dagbøker fra bønder på den tiden # En plakat fra staten med glade bønder|En tale fra Stalin om femårsplanen|En nyere film laget for underholdning # Brevene kommer fra dem som opplevde det. Plakaten og talen forteller mer om hva staten ville vise fram.
5 # Hvilken sammenligning mellom tsarens og Stalins styre er best begrunnet? # Begge samlet makten hos én mann og slo ned på motstand # Begge ble valgt av folket i frie og hemmelige valg|Tsaren var kommunist, og Stalin var keiser|Begge ga aviser og partier full frihet # Ideologiene var svært ulike, men i begge systemene manglet folk frie valg og ytringsfrihet.
5 # Hvilken påstand om årsaker er mest presis? # Revolusjonen kom av fattigdom, krig, svakt styre og sterke ledere sammen # Revolusjonen kom bare fordi Lenin ønsket det|Revolusjonen måtte komme akkurat i 1917, uansett|Revolusjonen kom av tilfeldigheter ingen kan forklare # Store hendelser har nesten alltid flere årsaker som virker sammen. Enkeltpersoner betyr noe, men ikke alt.`,
  P: `1 # Tsaren måtte gå av i 1917. # Tsaren styrte Russland helt til 1991.
1 # Lenin ledet bolsjevikene. # Lenin var den siste tsaren.
2 # Det var to revolusjoner i Russland i 1917. # Det var bare én revolusjon i Russland i 1917.
2 # Sovjetunionen var en ettpartistat. # Sovjetunionen hadde mange lovlige partier.
2 # Russland gikk ut av første verdenskrig i 1918. # Russland var med til seieren i november 1918.
3 # Stalin fikk makten etter at Lenin var død. # Stalin var leder før Lenin tok over.
3 # Bøndene ble tvunget til å gi fra seg jord til fellesbruk. # Bøndene fikk beholde all jord de hadde fått.
3 # Industrien vokste raskt på 1930-tallet, men mange mistet livet. # Industrien ble lagt ned på 1930-tallet for at bøndene skulle få det bedre.
4 # Frykten for kommunisme ble brukt av nazistene i Tyskland. # Nazistene i Tyskland samarbeidet med kommunistene om å verne demokratiet.
4 # Mange arbeidere i andre land så på revolusjonen med håp. # Ingen utenfor Russland brydde seg om revolusjonen.
5 # Sult, krig og misnøye virket sammen som årsaker til revolusjonen. # Revolusjonen hadde bare én årsak, og den var Lenin.
5 # Et regime kan bruke vakre ord og likevel bryte menneskerettighetene. # Et regime som snakker om likhet, kan ikke bryte menneskerettighetene.`,
  R: `12 # Sett hendelsene i rekkefølge. # Tsaren styrer med nesten all makt|Tsaren går av|Bolsjevikene tar makten|Sovjetunionen blir opprettet|Stalin blir enerådende # Fra tidlig på 1900-tallet til slutten av 1920-tallet.
3 # Sett det som skjedde i 1917 og 1918 i rekkefølge. # Folk demonstrerer mot brødmangel|Tsaren gir fra seg makten|En foreløpig regjering fortsetter krigen|Bolsjevikene tar over ledelsen i landet|Den nye ledelsen slutter fred med Tyskland # Den foreløpige regjeringen satt bare noen måneder.
45 # Sett årsaksrekken i rekkefølge. # Staten vil bygge ut industrien raskt|Derfor trenger den mye korn til byene og til å selge|Bøndene blir tvunget inn i fellesbruk som må levere kornet|Avlingene synker, men kravene til levering er like store|Millioner av bønder mangler mat og dør av sult # Slik førte målet om rask vekst, gjennomført med tvang, til en katastrofe i 1932 og 1933.`,
  Y: `1 # I 1917 måtte [tsaren|Stalin|Hitler] gå av. Senere samme år tok [bolsjevikene|svenskene|bøndene] makten, ledet av [Lenin|Napoleon|Sverdrup]. # Dette var februar- og oktoberrevolusjonen.
2 # Bolsjevikene lovte [fred|krig|kolonier] til soldatene, [jord|gull|skip] til bøndene og [brød|bøker|våpen] til arbeiderne. # Løftene svarte på det folk manglet mest.
3 # I en [ettpartistat|union|republikk] er bare ett parti lovlig. Staten styrte produksjonen med [femårsplaner|folkeavstemninger|konsulater]. # Slik var det i Sovjetunionen.
4 # Den foreløpige regjeringen fortsatte [krigen|kollektiviseringen|femårsplanen]. Derfor [mistet|fikk|beholdt] den støtte, og [bolsjevikene|tsaren|Stalin] kunne ta makten. # Krigen var den viktigste grunnen til misnøyen i 1917.`,
  A: `23 # Koble personen eller gruppen til riktig beskrivelse. # Nikolaj 2. = tsaren som gikk av i 1917|Lenin = leder for bolsjevikene i 1917|Stalin = enerådende leder fra slutten av 1920-tallet|sovjetene = råd av arbeidere og soldater|den foreløpige regjeringen = styrte noen måneder i 1917
4 # Koble årsak og virkning. # brødmangel i byene = demonstrasjoner i februar 1917|regjeringen fortsetter krigen = den mister støtte hos soldatene|bøndene tvinges inn i fellesbruk = avlingene synker, og folk sulter|bare ett parti er lovlig = ingen kan stemme lederne bort|frykt for revolusjon i andre land = fascister får flere tilhengere`,
  S: [
    { g: "34", sp: "Var dette noe bolsjevikene lovte i 1917, eller noe som skjedde under Stalin?", sp1: "Løfte i 1917 eller noe som skjedde under Stalin?", k: ["Løfte i 1917", "Skjedde under Stalin"], t: `0 # Fred til soldatene # Løftet ble holdt i 1918, men borgerkrigen fulgte
0 # Jord til bøndene # Mange fikk jord først, men mistet den igjen rundt 1930
0 # Brød til arbeiderne # Løftet var rettet mot byene, der folk sultet
0 # All makt til rådene # I praksis tok partiet over makten
1 # Bøndene mister jorda til fellesbruk # Tvangskollektiviseringen startet for alvor i 1929
1 # Femårsplaner styrer produksjonen # Den første planen kom i 1928
1 # Folk sendes til fangeleirer # Leirsystemet Gulag vokste kraftig på 1930-tallet
1 # Bilder blir endret for å fjerne motstandere # Slik ville regimet styre historien
1 # Sultkatastrofe i Ukraina og andre områder # Det skjedde i 1932 og 1933` },
    { g: "125", sp: "Hører dette til tiden før 1917 eller Sovjetunionen?", sp1: "Før 1917 eller i Sovjetunionen?", k: ["Før 1917", "Sovjetunionen"], t: `0 # Tsaren er landets hersker # Tsaren gikk av i 1917
0 # Adelen eier store jordområder # Jorda ble tatt fra adelen etter revolusjonen
0 # Den blodige søndagen # Det var i januar 1905
0 # Russland går inn i første verdenskrig # Det var i 1914
1 # Femårsplaner # Den første kom i 1928
1 # Kommunistpartiet er det eneste lovlige partiet # Andre partier ble forbudt etter revolusjonen
1 # Staten eier fabrikkene # Industrien ble overtatt av staten etter revolusjonen
1 # Stalin er leder # Stalin styrte til han døde i 1953
1 # Bøndene arbeider på fellesbruk # Kollektiviseringen kom rundt 1930` }
  ],
  X: [
    [[1, 2, 3], .6, stedK("europa", ["Moskva", "St. Petersburg", "Kyiv", "Berlin", "Oslo", ["Warszawa", 52.23, 21.01]], [["St. Petersburg", "Trykk på byen ved Østersjøen som var Russlands hovedstad da revolusjonen kom i 1917.", "St. Petersburg var hovedstad til 1918. Byen het Petrograd under krigen og senere Leningrad."], ["Moskva", "Trykk på byen som ble hovedstad etter revolusjonen, i 1918.", "Bolsjevikene flyttet hovedstaden til Moskva i 1918."], ["Kyiv", "Trykk på hovedstaden i Ukraina, et av områdene som ble hardest rammet av sulten i 1932 og 1933.", "Ukraina var en del av Sovjetunionen. Kyiv er hovedstaden."], ["Berlin", "Trykk på hovedstaden i landet som Russland sluttet fred med i 1918.", "Russland sluttet fred med Tyskland i mars 1918."]], { utsnitt: [44, -5, 68, 50] })]
  ],
  rask: `Revolusjonsåret # 1917 # 1905|1922|1945
Sovjetunionen opprettet # 1922 # 1905|1914|1991
Sovjetunionen oppløst # 1991 # 1922|1945|1968
Ledet bolsjevikene # Lenin # Stalin|Nikolaj 2.|Hitler
Leder etter Lenin # Stalin # Nikolaj 2.|Nansen|Mussolini
Russisk keiser # tsar # sovjet|prest|statsråd
Råd av arbeidere # sovjet # tsar|union|koloni
Krig i eget land # borgerkrig # verdenskrig|våpenhvile|blokade
Den siste tsaren # Nikolaj 2. # Lenin|Stalin|Napoleon
Staten styrer økonomien # planøkonomi # frihandel|bytte|marked
Bare ett parti lovlig # ettpartistat # demokrati|union|kongerike
Staten stopper aviser # sensur # veto|streik|valg
Fred, jord og … # brød # gull|krig|skip`
});

/* ============================== MELLOMKRIGSTIDEN ============================== */
FIG.krise = () => F.tabell([["Tyskland", "Arbeidsledige (millioner)", "Stemmer til nazistene"], ["1928", "ca. 1,5", "3 %"], ["1930", "ca. 3", "18 %"], ["Sommeren 1932", "ca. 5,5", "37 %"]]);
FIG.lonn = () => kilde("Jeg får lønnen to ganger om dagen nå. Løper jeg ikke rett til butikken, har brødet blitt dyrere før jeg er framme.", "dagbok", "Tysk arbeider, " + LAGET, "1923");
FIG.radio = () => kilde("Et billig radioapparat i hvert hjem! Da kan hele folket høre lederens tale samtidig.", "reklame", "Etter en ekte kampanje, " + LAGET, "Tyskland på 1930-tallet");
FIG.feil = () => kilde("Det er enkelt: Alt som er galt i landet, er deres skyld. Bare én mann kan ordne opp. Den som stiller spørsmål, er en forræder.", "plakat", "Oppdiktet propaganda, " + LAGET);
FIG.norge33 = () => F.soyler([["1920", 2], ["1921", 18], ["1932", 31], ["1933", 33], ["1934", 31]], { enhet: "%", steg: 10 });
samf({
  id: "sf9-mellomkrig", navn: "Mellomkrigstiden", ikon: "📉", om: "Krise, nazisme og propaganda: hvordan et demokrati kan falle.",
  forklar: () => [
    { t: "**Mellomkrigstiden** er årene mellom de to verdenskrigene, 1918 til 1939. Den startet med håp om varig fred og nye demokratier. Den sluttet med diktaturer i store deler av Europa.", f: F.tidslinje([[1922, "Mussolini får makten"], [1929, "Børskrakket", "oransje"], [1933, "Hitler får makten", "rod"], [1938, "Novemberpogromen", "graa"]], { perioder: [[1918, 1939, "Mellomkrigstiden", "bla"]] }) },
    { t: "**1929:** Aksjekursene i New York falt som en stein. Banker gikk konkurs, fabrikker stengte, og krisen spredte seg. Dette var en **kjedereaksjon**, for landene handlet med og lånte penger av hverandre.", f: F.flyt(["Aksjer mister verdien", "Banker går konkurs", "Bedrifter får ikke lån og stenger", "Folk mister jobben og kjøper mindre", "Enda flere bedrifter stenger"], { farger: ["oransje", "rod", "rod", "lilla", "graa"] }) },
    { t: "**Sammenhengen i Tyskland:** Da ledigheten økte, økte også støtten til nazistene. Men krisen alene forklarer det ikke. Mange land hadde krise uten å bli diktatur. Se på tallene (avrundet):", f: FIG.krise() },
    { t: "**Hva var nazismen?** Den bygde på rasisme og jødehat, dyrkelse av én leder, forakt for demokratiet og et ønske om mer land. **Fascismen** i Italia lignet, med sterk leder og sterk stat.", f: spalter([["Demokrati", "gronn", ["Frie valg", "Fri presse", "Alle har samme rettigheter"]], ["Nazisme", "rod", ["Én leder", "Sensur og propaganda", "Mennesker blir rangert"]]]) },
    { t: "**Hvordan falt demokratiet?** Hitler ble rikskansler i januar 1933, helt lovlig. Så ble friheten fjernet steg for steg, på noen få måneder. Derfor sier vi at demokratiet må vernes også når det virker trygt.", f: F.flyt(["Hitler blir utnevnt til rikskansler", "Ytringsfriheten blir opphevet", "Riksdagen gir fra seg makten", "Andre partier blir forbudt"], { farger: ["oransje", "rod", "rod", "graa"] }) },
    { t: "**Propaganda** er å påvirke folk uten å gi dem hele bildet. Kjennetegn du kan se etter: en syndebukk, enkle svar, sterke følelser, gjentakelse og «vi mot dem». **Spør alltid:** Hvem tjener på at jeg tror dette?", f: FIG.feil() }
  ],
  H: `1922 # Mussolini tar makten # fascistene fikk makten i Italia
1923 # Pengene mister verdien # tyske penger ble nesten verdiløse på noen måneder
1929 # Børskrakket # aksjekursene falt kraftig på børsen i New York
1933 # Hitler blir rikskansler # Hitler ble utnevnt til leder for den tyske regjeringen
1935 # Nürnberglovene # jøder i Tyskland mistet rettighetene som borgere
1936 # Borgerkrig i Spania # en borgerkrig brøt ut i Spania
1938 # Novemberpogromen # jødiske hjem, butikker og synagoger ble angrepet over hele Tyskland
1939 # Krigen begynner # Tyskland angrep Polen`,
  B: `1 # propaganda # å påvirke hva folk mener ved å gi et ensidig bilde # propagandaen
1 # diktatur # et styre der én person eller gruppe har all makt # diktaturet
12 # syndebukk # en person eller gruppe som får skylden for noe den ikke har skyld i # syndebukken|syndebukker
2 # nazisme # en ideologi bygd på rasisme, jødehat, førerdyrkelse og forakt for demokrati # nazismen|nasjonalsosialisme
2 # fascisme # en ideologi der én sterk leder og staten går foran friheten til den enkelte # fascismen
2 # inflasjon # at prisene stiger, så pengene blir mindre verdt # inflasjonen
2 # børskrakk # et brått og stort fall i verdien av aksjer # børskrakket
3 # antisemittisme # hat mot jøder og diskriminering av jøder # antisemittismen|jødehat
3 # arbeidsledighet # at folk som vil arbeide, ikke får jobb # arbeidsløshet|arbeidsledigheten
3 # Weimarrepublikken # det demokratiske Tyskland fra 1919 til 1933 # =
4 # maktfordeling # at makten er delt mellom flere, så de kan kontrollere hverandre # maktfordelingsprinsippet
4 # totalitær stat # en stat som vil kontrollere alt i samfunnet, også det folk tenker og gjør privat # =`,
  Q: `1 # Hvilke år kaller vi mellomkrigstiden? # 1918–1939 # 1905–1914|1945–1991|1814–1905 # Det er årene mellom slutten på første og starten på andre verdenskrig.
1 # Hva skjedde i New York i 1929? # Et stort børskrakk # Et attentat på en konge|Et fredsmøte om Tyskland|Stiftelsen av FN # Aksjekursene falt kraftig i oktober 1929. Det ble starten på en økonomisk krise i mange land.
1 # Når ble Hitler rikskansler i Tyskland? # 1933 # 1914|1923|1945 # 30. januar 1933 ble han utnevnt til leder av regjeringen.
1 # Hvem ledet fascistene i Italia? # Mussolini # Lenin|Franco ~ Han ledet opprøret i Spania.|Quisling # Benito Mussolini fikk makten i Italia i 1922.
1 # Hva er propaganda? # Ensidig påvirkning av hva folk mener # Nøytral informasjon om et tema|Fri debatt mellom flere partier|En skriftlig lov om ytringsfrihet # Propaganda gir bare den ene siden, og spiller ofte på følelser.
1 # Hva er en syndebukk? # En som får skylden uten å ha den # En som bestemmer over alle andre|En som skriver taler for lederen|En som har mistet penger på aksjer # Nazistene ga jødene skylden for problemer de ikke hadde skapt. Det var løgn og gjorde stor skade.
1 # Hva kjennetegner et diktatur? # Én person eller gruppe har all makt # Folket velger mellom flere partier|Domstolene er uavhengige|Avisene kan skrive det de vil # I et diktatur er det ikke frie valg, og kritikk kan være farlig.
1 # Hva skjer ved høy inflasjon? # Prisene stiger, og penger blir mindre verdt # Prisene synker, og penger blir mer verdt|Alle får høyere lønn og blir rikere|Staten slutter å trykke penger # I Tyskland i 1923 steg prisene så raskt at et brød til slutt kostet hundrevis av milliarder mark.
2 # Hvorfor spredte krisen i 1929 seg fra USA til Europa? # Landene var knyttet sammen med lån og handel # Europa hadde de samme aksjeeierne som bodde i USA|Amerikanerne stengte europeiske fabrikker med lov|Alle land bestemte seg for å spare samtidig # Amerikanske banker hadde lånt ut mye penger, særlig til Tyskland. Da de ville ha pengene tilbake, gikk det ut over tyske bedrifter.
2 # Hva het det tyske demokratiet før 1933? # Weimarrepublikken # Sovjetunionen|Det tyske keiserriket|Det tredje riket # Grunnloven ble vedtatt i byen Weimar i 1919. Den ga både menn og kvinner stemmerett.
2 # Omtrent hvor stor del av de fagorganiserte i Norge var uten arbeid i 1933? # En tredel # En tidel|Halvparten|Nesten alle # Rundt 33 prosent av fagorganiserte arbeidere var ledige da det var som verst.
2 # Hva var kriseforliket i Norge i 1935? # En avtale mellom Arbeiderpartiet og Bondepartiet # En fredsavtale mellom Norge og Sverige om grensen|En lov som forbød alle partier unntatt ett|En avtale om å låne penger av Tyskland # Arbeiderpartiet fikk støtte til tiltak mot ledighet, og bøndene fikk støtte til jordbruket. To motstandere samarbeidet i Stortinget.
2 # Hva gikk Nürnberglovene fra 1935 ut på? # De tok fra jøder rettighetene som borgere # De ga alle tyskere rett til gratis skole|De bestemte hvor stor hæren kunne være|De ga Italia og Tyskland samme leder # Lovene forbød blant annet ekteskap mellom jøder og ikke-jøder. Urett ble gjort til lov.
2 # Hvilket parti stiftet Vidkun Quisling i 1933? # Nasjonal Samling # Høyre|Bondepartiet|Arbeiderpartiet # Nasjonal Samling (NS) var inspirert av fascisme og nazisme. Partiet fikk aldri noen plass på Stortinget.
2 # Hva var viktig i den tyske propagandaen på 1930-tallet? # Radio, film og store massemøter # Frie aviser og åpne debatter|Lærebøker skrevet av flere partier|Leserbrev fra motstandere av styret # Nye medier gjorde at det samme budskapet nådde millioner samtidig.
2 # I hvilket land var det borgerkrig fra 1936 til 1939? # Spania # Sverige|Storbritannia|Belgia # General Franco gjorde opprør mot den valgte regjeringen og vant. Spania ble diktatur i flere tiår.
2 # Hva hendte i Tyskland natten mellom 9. og 10. november 1938? # Jødiske hjem, butikker og synagoger ble angrepet # Hitler ble valgt til rikskansler av folket|Krigen mot Polen startet|Freden etter første verdenskrig ble signert # Dette kalles novemberpogromen, og er også kjent som krystallnatten. Staten sto bak, og mange ble arrestert.
3 # Hvorfor fikk nazistene flere stemmer etter 1929? # Krisen gjorde folk redde og sinte, og de lovte enkle løsninger # De hadde ingen motstandere å konkurrere med i valgene|De lovte å følge Versaillestraktaten punkt for punkt|De var det eneste partiet som var tillatt i Tyskland før 1933 # Før krisen fikk de under tre prosent. Mange mistet troen på partiene som styrte.
3 # Hvorfor er det viktig at Hitler kom til makten på lovlig vis? # Det viser at et demokrati kan brytes ned innenfra # Det viser at alt han gjorde etterpå, var lovlig|Det viser at diktatur er en vanlig del av demokratiet|Det viser at alle i Tyskland stemte på ham # Han ble utnevnt etter reglene, men brukte så makten til å fjerne reglene. Nazistene fikk aldri flertall i et fritt valg.
3 # Hvorfor er en syndebukk nyttig for den som driver propaganda? # Folk får et enkelt svar og slipper å stille spørsmål til lederen # Syndebukken får hjelp til å forklare sin side av saken|Folk blir mer nysgjerrige på hva som er sant|Det fører til en åpen og ærlig debatt om årsakene # Når sinnet rettes mot en gruppe, slipper lederen selv å svare for problemene.
3 # Hva mener vi med at nazismen rangerte mennesker? # Den påsto at noen grupper var mer verdt enn andre # Den ga alle lik lønn for likt arbeid|Den delte folk i lag etter hvor de bodde|Den lot folket stemme over hvem som var best # Dette er rasisme, og det er feil. Alle mennesker har samme verdi. Ideen ble brukt til å forsvare overgrep.
3 # Hvorfor ble ytringsfriheten noe av det første nazistene fjernet? # Da kunne ingen advare åpent mot det de gjorde # Da ble det billigere å trykke avisene i landet|Folket hadde bedt om det i en folkeavstemning|Grunnloven i Weimar krevde at den ble fjernet # Uten frie aviser og partier blir det vanskelig å få vite om, og stanse, overgrep fra staten.
3 # Hvorfor valgte Storbritannia og Frankrike å gi etter for Hitler i 1938? # De håpet å unngå en ny storkrig # De ønsket at Tyskland skulle vinne|De var allierte med Italia og Tyskland|De ville straffe Tsjekkoslovakia for krigen # I München lot de Tyskland ta en del av Tsjekkoslovakia. Minnene fra 1914–1918 var ferske, og de var lite forberedt på krig.
3 # Hva var likt i kriseløsningene i USA og Norge på 1930-tallet? # Staten satte i gang arbeid for å få folk i jobb # Staten forbød partiene som ikke støttet planen|Staten sluttet å bry seg om økonomien|Staten tok over alle gårder og fabrikker # Veier, dammer og andre arbeider ga lønn til ledige. Demokratiet ble beholdt i begge land.
3 # Hvorfor vokste støtten til fascister også blant folk med god råd? # Mange fryktet en revolusjon som i Russland # De ønsket høyere skatt på formuer|De ville gi fabrikkene til arbeiderne|De hadde mistet stemmeretten etter krigen # Frykten for kommunisme gjorde at en del bedriftseiere og bønder så på fascister og nazister som et vern.
4 # Hvilken sammenheng viser tabellen? # Støtten til nazistene økte samtidig med ledigheten # Ledigheten økte fordi nazistene fikk makten|Støtten til nazistene var størst da færrest var ledige|Det er ingen sammenheng mellom kolonnene # Begge tallene stiger fra 1928 til 1932. Tabellen viser at det skjedde samtidig, men ikke alene hvorfor. # Les kolonnene nedover, én om gangen. # krise
4 # Hva beskriver kilden? # Svært høy inflasjon # Høy arbeidsledighet|Mangel på korn|Rasjonering i krig # Når prisene stiger fra time til time, mister pengene verdi så fort at lønnen må brukes med en gang. # Hva skjer med prisen på brødet? # lonn
4 # Hvorfor ville staten at alle skulle ha radio? # For at det samme budskapet skulle nå alle # For at folk skulle høre mange ulike meninger|For at folk skulle lære fremmede språk|For at avisene skulle få flere lesere # Når staten styrer hva som sendes, blir radio et sterkt redskap for propaganda. # Hvem bestemte hva som ble sendt? # radio
4 # Hvilke propagandagrep finner du i kilden? # Syndebukk og «vi mot dem»|Forenkling av et vanskelig problem|Dyrking av én leder # Flere syn på samme sak|Tall som er lette å kontrollere # Teksten gir noen andre skylden, lover at én mann ordner alt, og kaller kritikere forrædere. Den gir ingen kilder. # Se på hver setning for seg. # feil
4 # Hva viser diagrammet om fagorganiserte uten arbeid i Norge? # Ledigheten steg kraftig alt i 1921 og var høyest i 1933 # Ledigheten var høyest rett etter krigen, i 1920|Ledigheten var den samme gjennom hele perioden|Ledigheten forsvant helt etter børskrakket i 1929 # Søylene går fra 2 prosent i 1920 til 18 prosent året etter, og 33 prosent i 1933. Legg merke til at diagrammet hopper over årene 1922 til 1931. # Finn den høyeste søylen. Se så på de to første. # norge33
4 # Hvorfor endte krisen i Norge med samarbeid, ikke diktatur? # Partiene inngikk avtaler, og få støttet de ytterste partiene # Norge ble ikke rammet av den økonomiske krisen|Kongen overtok makten og forbød partiene|Norge hadde nettopp vunnet første verdenskrig # Kriseforliket ga både arbeidere og bønder noe. Det dempet uroen og styrket tilliten til Stortinget.
4 # Hvordan henger Versaillestraktaten sammen med nazistenes framgang? # De brukte misnøyen med avtalen til å vinne velgere # De hadde selv skrevet under på avtalen i 1919|Avtalen gjorde det forbudt å stemme på andre partier|Avtalen ga Tyskland penger til valgkampen deres # Løftet om å rive avtalen i stykker traff mange som mente at Tyskland var blitt ydmyket.
4 # En påstand gjentas hver dag i radio, film og aviser. Ingen får si imot. Hva er den mest sannsynlige virkningen? # Mange begynner å tro på den, selv om den er feil # Alle gjennomskuer den etter kort tid|Påstanden blir sann hvis den gjentas mange ganger|Folk slutter å lytte, og propagandaen mister all makt # Gjentakelse gjør at noe føles kjent, og det kjente virker lettere sant. Derfor er frie medier viktige.
5 # Hvilken av disse endringene er det best grunn til å tro at kunne ha stanset nazistene før 1933? # At motstanderne deres hadde samarbeidet # At børskrakket hadde skjedd i Berlin og ikke i New York|At radioen hadde blitt oppfunnet ti år tidligere|At Norge hadde inngått kriseforliket noen år før # Partiene som var imot nazistene, var bittert uenige med hverandre. Vi kan ikke vite sikkert, men splittelsen gjorde veien til makten lettere.
5 # «Den økonomiske krisen førte til diktatur.» Hva er det beste motargumentet? # USA og Norge hadde også krise, men beholdt demokratiet # Det var ingen økonomisk krise i 1930-årene|Tyskland var alt et diktatur i 1920|Krisen kom først etter andre verdenskrig # Krisen var en viktig årsak, men ikke nok alene. Svake tradisjoner for demokrati, frykt og politiske valg spilte også inn.
5 # Et parti vinner et fritt valg og foreslår at det ikke skal holdes flere valg. Hva er den beste vurderingen? # Det er udemokratisk, for et flertall kan ikke fjerne folkestyret # Det er demokratisk, for flertallet bestemmer alltid alt|Det er greit hvis partiet lover å styre godt|Det er uviktig, for valg endrer sjelden noe # Demokrati er mer enn flertallets vilje. Framtidige velgere og mindretall har også rettigheter.
5 # Hvilket innlegg på nettet ligner mest på propagandaen fra 1930-tallet? # «De ødelegger alt for oss. Del før dette blir slettet!» # «Her er tallene fra rapporten. Jeg tolker dem slik.»|«Jeg er uenig med deg, men jeg skjønner poenget.»|«Vet noen hvor jeg kan finne kilden til dette?» # Innlegget lager et «vi mot dem», spiller på frykt og ber deg dele uten å tenke. De andre åpner for samtale og kontroll.
5 # Hvorfor er det nyttig å studere propaganda fra 1930-tallet i dag? # Grepene brukes fortsatt, i nye kanaler # Den gir et nøytralt bilde av hvordan livet var|Den viser at folk var lettere å lure før, men ikke nå|Den kan gjenbrukes hvis målet er godt nok # Kanalene er nye, men frykt, gjentakelse og syndebukker virker fortsatt. Kjenner man grepene, er man bedre rustet.
5 # Hva er mest sannsynlig hvis domstoler, presse og Storting er svekket samtidig? # Det blir vanskelig å stanse en leder som misbruker makten # Lederen får mindre makt fordi færre hjelper til|Folket får mer direkte innflytelse på alt|Det fører ikke til noe, for lover gjelder uansett # Maktfordeling virker bare når institusjonene er sterke nok til å si nei. I Tyskland falt de én etter én.
5 # En elev sier: «Tyskerne på den tiden må ha vært onde.» Hva er det mest presise svaret? # Vanlige folk kan bli med på urett når frykt og propaganda får virke # Det stemmer, og derfor kan det aldri skje i andre land|Det stemmer ikke, for ingen vanlige folk støttet nazistene|Det kan vi ikke mene noe om, for det er lenge siden # Ansvaret for overgrepene blir ikke mindre. Men forklarer vi alt med ondskap, lærer vi ikke å kjenne igjen faresignalene.`,
  P: `1 # Hitler fikk makten i Tyskland i 1933. # Hitler fikk makten i Tyskland i 1918.
1 # Børskrakket startet i New York. # Børskrakket startet i Oslo.
2 # Kriseforliket i 1935 var et samarbeid mellom to norske partier. # Kriseforliket i 1935 var en krig mellom to norske partier.
2 # Nasjonal Samling fikk aldri plass på Stortinget ved et fritt valg. # Nasjonal Samling var Norges største parti på 1930-tallet.
2 # Tyskland var et demokrati på 1920-tallet. # Tyskland ble demokrati for første gang i 1933.
3 # Nazistene fikk flest stemmer etter at krisen hadde startet. # Nazistene fikk flest stemmer i de gode årene før 1929.
3 # Hitler ble utnevnt til rikskansler på lovlig vis. # Hitler tok makten i 1933 ved å vinne en borgerkrig.
3 # Nazismen bygde på rasisme og forakt for demokratiet. # Nazismen bygde på at alle mennesker er like mye verdt.
4 # Nazistene fikk aldri over halvparten av stemmene i et fritt valg. # Nazistene fikk over halvparten av stemmene i 1932.
4 # Propaganda kan inneholde sanne opplysninger, men gir et ensidig bilde. # Propaganda er alltid ren løgn, uten noen sanne opplysninger.
5 # Flere land hadde dyp økonomisk krise uten å bli diktatur. # Alle land med økonomisk krise på 1930-tallet ble diktatur.
5 # Et demokrati kan svekkes steg for steg uten at noen gjør statskupp. # Et demokrati kan bare falle hvis noen bruker våpen.`,
  R: `23 # Sett kjedereaksjonen i krisen i rekkefølge. # Aksjene i New York mister verdien|Banker som har lånt ut penger til aksjer, går konkurs|Bedrifter får ikke lån lenger og må stenge|Arbeiderne i bedriftene mister jobben|Folk uten lønn kjøper mindre, så enda flere må stenge # Krisen forsterket seg selv. Det kalles gjerne en ond sirkel.
34 # Slik forsvant demokratiet i Tyskland. Sett det i rekkefølge. # Krisen gjør mange velgere fortvilet|Nazistene blir det største partiet|Hitler blir utnevnt til rikskansler|Riksdagen vedtar å gi fra seg makten til regjeringen|Alle andre partier blir forbudt # Fra 1929 til sommeren 1933. De siste tre stegene tok under et halvt år.
5 # Slik kan propaganda føre til diskriminering. Sett det i rekkefølge. # En gruppe får skylden for problemene i landet|Påstanden om gruppen gjentas til den virker vanlig|Lover tar fra gruppen rettigheter, og få protesterer|Når rettighetene er borte, blir det lettere å bruke vold # Hvert steg gjør det neste lettere. Derfor er det viktig å si fra tidlig.`,
  Y: `1 # I 1929 falt [aksjekursene|temperaturen|folketallet] i New York. Mange mistet [jobben|passet|stemmeretten]. # Krisen spredte seg til store deler av verden.
2 # I 1933 ble [Hitler|Lenin|Mussolini] rikskansler i Tyskland. Snart ble alle andre [partier|skoler|aksjer] forbudt. # Landet ble et diktatur på noen få måneder.
3 # Propaganda gir et [ensidig|nøytralt|fullstendig] bilde og spiller ofte på [følelser|regning|grammatikk]. En vanlig metode er å peke ut en [syndebukk|dommer|kilde]. # Se etter hva som ikke blir fortalt.
4 # Tabeller kan vise at to ting skjer [samtidig|tilfeldig|aldri], men for å vise at det ene [fører til|ligner på|navngir] det andre, trenger vi flere [kilder|bilder|valg]. # Samvariasjon er ikke det samme som årsak.`,
  A: `3 # Koble propagandagrepet til eksempelet. # syndebukk = «Alt er deres skyld»|gjentakelse = samme slagord i radio, film og plakater hver dag|frykt = «Snart er det for sent å redde landet»|lederdyrking = store bilder av én mann på alle vegger|sensur = avisene får ikke trykke kritikk
4 # Koble årsak og virkning. # banker går konkurs = bedrifter får ikke lån|bedrifter stenger = folk mister jobben|minner om skyttergravene = britene gir etter for å unngå krig|ytringsfriheten oppheves = ingen kan advare åpent|partier samarbeider i Stortinget = uroen i Norge blir mindre`,
  S: [
    { g: "123", sp: "Kjennetegner dette et demokrati eller et diktatur?", sp1: "Demokrati eller diktatur?", k: ["Demokrati", "Diktatur"], t: `0 # Flere partier stiller til valg # Folk må ha noe å velge mellom
0 # Avisene kan kritisere regjeringen # Fri presse er en del av kontrollen med makten
0 # Domstolene er uavhengige # Ingen skal kunne bestemme over dommerne
0 # Mindretall har rettigheter som ikke kan stemmes bort # Demokrati er mer enn flertall
0 # Regjeringen kan bli byttet ut ved valg # Makten er til låns
1 # Bare ett parti er lovlig # Uten alternativer er ikke valget fritt
1 # Lederen kan sette folk i fengsel uten dom # Da er ingen trygge for makten
1 # Staten bestemmer hva avisene får skrive # Dette er sensur
1 # Det holdes valg, men bare med ett navn på seddelen # Et valg uten alternativer er ikke fritt
1 # Kritikk av lederen er forbudt # Uten kritikk blir feil ikke oppdaget` },
    { g: "45", sp: "Er dette propaganda, eller et saklig innlegg?", sp1: "Propaganda eller saklig innlegg?", k: ["Propaganda", "Saklig innlegg"], hint: "Får du en grunn du kan sjekke, eller bare en følelse og en fiende?", t: `0 # «Bare forrædere er uenige med oss.» # Den stempler alle som er uenige
0 # «De er skyld i alt som er galt.» # Den gir en hel gruppe skylden uten grunn
0 # «Tenk ikke, bare følg lederen!» # Den ber folk la være å tenke selv
0 # «Alle ekte borgere vet at vi har rett.» # Den gir ingen begrunnelse, bare press
0 # «Fienden er overalt. Snart er det for sent!» # Den spiller på frykt uten å gi fakta
1 # «Rapporten viser at ledigheten sank med to prosentpoeng.» # Påstanden kan kontrolleres
1 # «Jeg er imot forslaget fordi det rammer de fattigste.» # Meningen har en begrunnelse
1 # «De andre har et poeng, men jeg vekter det annerledes.» # Innlegget tar motparten på alvor
1 # «Vi vet ikke sikkert hva som er årsaken.» # Det er ærlig om usikkerhet
1 # «Her er kilden, så kan dere lese selv.» # Leseren får sjekke selv` }
  ],
  X: [
    [[1, 2, 3], .5, r => { const [k, sp, los] = r.av([["IT", "Trykk på landet der Mussolini og fascistene fikk makten i 1922.", "Italia ble det første fascistiske diktaturet."], ["DE", "Trykk på landet der demokratiet falt i 1933. " + KART, "Tyskland gikk fra demokrati til diktatur i 1933."], ["ES", "Trykk på landet som hadde borgerkrig fra 1936 til 1939.", "I Spania vant general Franco borgerkrigen og styrte som diktator."]]); return { type: "kart", kart: "europa", utsnitt: [35, -10, 61, 28], svar: k, sp, losning: los, hint: "To av landene ligger ved Middelhavet." }; }]
  ],
  rask: `Børskrakket # 1929 # 1918|1933|1945
Hitler rikskansler # 1933 # 1923|1929|1939
Mussolini får makten # 1922 # 1917|1929|1936
Avtalen i München # 1938 # 1923|1933|1945
Får skylden for alt # syndebukk # diktator|velger|dommer
Prisene stiger # inflasjon # sensur|ledighet|krakk
Ensidig påvirkning # propaganda # debatt|kilde|forlik
Italiensk ideologi # fascisme # liberalisme|sosialisme|pasifisme
Italias diktator # Mussolini # Franco|Lenin|Quisling
Spanias diktator # Franco # Mussolini|Stalin|Hitler
Norsk avtale i 1935 # kriseforliket # Versailles|unionen|konsulatene
Quislings parti # NS # Venstre|Høyre|Ap
Tysk demokrati # Weimar # Versailles|Sovjet|München
Fall i aksjekurser # børskrakk # inflasjon|blokade|union`
});

/* ============================== ANDRE VERDENSKRIG ============================== */
FIG.okk2 = () => F.kart("europa", { farg: { DE: "rod", AT: "rod", IT: "rod", NO: "oransje", DK: "oransje", NL: "oransje", BE: "oransje", LU: "oransje", FR: "oransje", PL: "oransje", CZ: "oransje", GR: "oransje", GB: "bla", RU: "bla" }, utsnitt: [35, -10, 70, 45] });
FIG.by40 = () => kilde("Sirenen gikk igjen i natt. Vi satt på undergrunnsstasjonen med tepper til klokka fem. Mamma gikk rett på jobb etterpå.", "dagbok", "Skoleelev i London, " + LAGET, "høsten 1940");
FIG.pakt = () => kilde("Tyskland og Sovjetunionen lover å ikke angripe hverandre de neste ti årene.", "avis", "Kort sammendrag, " + LAGET, "august 1939");
FIG.hir = () => kilde("Jeg så et lys, sterkere enn sola. Etterpå var kvarteret mitt borte. Jeg har fortalt om det på skoler hvert år, så ingen skal gjøre det igjen.", "intervju", "Vitne fra Hiroshima, " + LAGET);
FIG.dod2 = () => F.soyler([["Sovjetunionen", 27], ["Kina", 15], ["Tyskland", 7], ["Polen", 6], ["Storbrit.", 0.45]], { enhet: "millioner", steg: 5, b: 460 });
samf({
  id: "sf9-andre", navn: "Andre verdenskrig", ikon: "🌐", om: "Fra angrepet på Polen til atombombene og FN.",
  forklar: () => [
    { t: "**Andre verdenskrig** er den største krigen i historien. Rundt 70 millioner mennesker mistet livet, og de fleste var sivile. Den varte fra 1939 til 1945.", f: F.tidslinje([[1939, "Polen angripes", "rod"], [1941, "Sovjet og USA med"], [1943, "Stalingrad", "oransje"], [1944, "Landgang i Normandie"], [1945, "Freden", "gronn"]]) },
    { t: "**Hvorfor kom den?** Hitler ville ha mer land og rive Versaillestraktaten i stykker. De andre landene ga lenge etter. I august 1939 lovte Tyskland og Sovjetunionen å ikke angripe hverandre. Da var veien åpen til Polen.", f: F.flyt(["Tyskland ruster opp", "Østerrike og Tsjekkoslovakia blir tatt", "Avtale med Sovjetunionen", "1. september 1939: angrep på Polen", "Storbritannia og Frankrike går til krig"], { farger: ["graa", "oransje", "lilla", "rod", "bla"] }) },
    { t: "I 1940 tok Tyskland Danmark, Norge, Nederland, Belgia og Frankrike på noen få måneder. Kartet viser {rod:Tyskland og Italia}, noen av {oransje:landene de okkuperte}, og {bla:to av de allierte}. " + KART, f: FIG.okk2() },
    { t: "**1941 forandret alt.** Tyskland brøt avtalen og angrep Sovjetunionen. Japan angrep den amerikanske basen Pearl Harbor. Nå hadde aksemaktene to nye stormakter mot seg.", f: spalter([["De allierte", "bla", ["Storbritannia", "Sovjetunionen", "USA", "Kina og mange flere"]], ["Aksemaktene", "rod", ["Tyskland", "Italia", "Japan"]]]) },
    { t: "**Vendepunktet:** Tyskerne tapte ved Stalingrad vinteren 1942–1943. I juni 1944 gikk allierte soldater i land i Normandie. Tyskland ble presset fra to kanter og ga opp i mai 1945.", f: F.flyt(["Nederlag ved Stalingrad", "Landgang i Normandie", "Berlin faller", "8. mai 1945: fred i Europa"], { farger: ["oransje", "bla", "rod", "gronn"] }) },
    { t: "I august 1945 slapp USA atombomber over **Hiroshima** og **Nagasaki**, og Japan ga opp. **Følgene varer ennå:** FN ble stiftet for å hindre nye kriger, menneskerettighetene ble skrevet ned, og USA og Sovjetunionen ble rivaler." }
  ],
  H: `1938 # Østerrike innlemmes # Tyskland gjorde Østerrike til en del av riket
1939 # Angrepet på Polen # Tyskland angrep Polen, og krigen i Europa startet
1940 # Frankrike faller # Tyskland okkuperte Frankrike og flere andre land i vest
1941 # Angrepet på Pearl Harbor # Japan angrep USA, som gikk med i krigen
1943 # Tysk nederlag ved Stalingrad # den tyske hæren ga opp ved Stalingrad
1944 # Landgangen i Normandie # de allierte gikk i land i Frankrike
1945 # Krigen slutter # Tyskland og Japan kapitulerte, og FN ble stiftet
1948 # Menneskerettighetene # FN vedtok verdenserklæringen om menneskerettighetene`,
  B: `1 # de allierte # landene som kjempet sammen mot Tyskland og Japan # allierte
1 # aksemaktene # Tyskland, Italia og Japan # aksemakter
1 # okkupasjon # at et land tar kontroll over et annet land med militær makt # okkupasjonen
12 # sivile # mennesker som ikke er soldater # sivil
2 # kapitulere # å gi opp og slutte å kjempe # kapitulasjon|kapitulerte
2 # blitzkrig # raskt angrep med fly, stridsvogner og soldater samtidig # blitzkrigen|lynkrig
3 # ikke-angrepspakt # en avtale der to land lover å ikke gå til krig mot hverandre # ikkeangrepspakt
3 # ettergivenhetspolitikk # å la en motstander få det han krever, for å unngå krig # ettergivenhet
3 # vendepunkt # hendelsen der utviklingen begynner å gå en annen vei # vendepunktet
4 # krigsforbrytelse # brudd på reglene som gjelder i krig, som å drepe fanger # krigsforbrytelser|krigsforbrytelsen
4 # tofrontskrig # en krig der ett land må kjempe på to kanter samtidig # tofrontskrigen`,
  Q: `1 # Hvordan startet andre verdenskrig i Europa? # Tyskland angrep Polen # Italia angrep Sverige|Storbritannia angrep Tyskland|Tronfølgeren ble skutt i Sarajevo ~ Det var starten på første verdenskrig. # Tyskland angrep 1. september 1939. To dager senere erklærte Storbritannia og Frankrike krig.
1 # Når sluttet krigen i Europa? # 8. mai 1945 # 17. mai 1814|11. november 1918 ~ Det var slutten på første verdenskrig.|1. september 1939 # Den tyske kapitulasjonen gjaldt fra 8. mai 1945. Dagen er Norges frigjøringsdag.
1 # Hvilke land var aksemaktene? # Tyskland, Italia og Japan # USA, Kina og Frankrike|Norge, Sverige og Danmark|Polen, Belgia og Hellas # De tre hadde avtaler om samarbeid. Motstanderne kalles de allierte.
1 # Hvilke to byer ble rammet av atombomber? # Hiroshima og Nagasaki # Tokyo og Beijing|London og Berlin|Paris og Roma # USA slapp bombene 6. og 9. august 1945. Det er de eneste gangene atomvåpen er brukt i krig.
1 # Hvilken organisasjon ble stiftet i 1945 for å hindre nye kriger? # FN # EU|Folkeforbundet ~ Det kom i 1920.|Røde Kors # FN ble stiftet 24. oktober 1945 og tok over etter Folkeforbundet.
1 # Hva betyr det at et land er okkupert? # Et annet land har tatt kontrollen # Det har valgt ny regjering|Det er nøytralt i en krig|Det har vunnet en krig # Norge var okkupert av Tyskland fra 1940 til 1945.
1 # Hvem var de fleste som døde i andre verdenskrig? # Sivile # Soldater|Generaler|Sjøfolk # Bombing, sult, massedrap og tvangsarbeid rammet folk som ikke var soldater.
1 # Hvem var statsminister i Storbritannia det meste av krigen? # Winston Churchill # Franklin D. Roosevelt ~ Han var president i USA.|Josef Stalin|Vidkun Quisling # Churchill ble statsminister i mai 1940.
2 # Hva lovte Tyskland og Sovjetunionen hverandre i august 1939? # Å ikke gå til krig mot hverandre # Å forsvare Polen mot angrep|Å stifte FN sammen|Å gi Norge og Danmark friheten # Avtalen hadde også en hemmelig del om å dele Polen og andre områder mellom seg.
2 # Hvorfor gikk USA med i krigen i 1941? # Japan angrep Pearl Harbor # Tyskland tok Paris|Norge ba om hjelp|Italia bombet New York # Pearl Harbor er en marinebase på Hawaii. Angrepet kom 7. desember 1941.
2 # Hva skjedde 22. juni 1941? # Tyskland angrep Sovjetunionen # Tyskland angrep Norge|De allierte gikk i land i Normandie|Japan ga opp krigen # Hitler brøt avtalen fra 1939. Østfronten ble den største og blodigste fronten i krigen.
2 # Hva var D-dagen, 6. juni 1944? # Den allierte landgangen i Normandie # Dagen atombomben ble sluppet|Dagen da Tyskland angrep Polen|Fredsdagen i Asia # Over 150 000 allierte soldater deltok den første dagen.
2 # Hva skjedde ved Stalingrad vinteren 1942–1943? # En stor tysk hær ble slått # Tyskerne vant og tok Moskva|Fredsavtalen ble signert|Japan angrep fra øst # Den tyske hæren ble omringet og ga opp i februar 1943. Slaget regnes som et vendepunkt.
2 # Hva var slaget om Storbritannia i 1940? # En luftkrig over England # En invasjon av Skottland|Et valg med mange partier|En kamp om kolonier i Afrika # Tyskland prøvde å knekke landet med fly, men mislyktes. Invasjonen ble aldri noe av.
2 # Hvilke to land ble angrepet av Tyskland 9. april 1940? # Danmark og Norge # Norge og Sverige|Finland og Island|Danmark og Storbritannia # Danmark ga opp samme dag. I Norge varte kampene i to måneder.
2 # Hva var Nürnbergprosessen? # Rettssaker mot nazistiske ledere etter krigen # Forhandlingene før krigen startet|Byggingen av Berlinmuren|Et møte der Tyskland ble delt i to # Ledere ble stilt for retten for blant annet krigsforbrytelser og forbrytelser mot menneskeheten.
2 # Hvor mange land hadde faste plasser i FNs sikkerhetsråd fra 1945? # Fem # Ett|Femten|Femti # USA, Sovjetunionen, Storbritannia, Frankrike og Kina. Alle fem hørte til de allierte.
3 # Hvorfor var avtalen med Sovjetunionen viktig for Hitler i 1939? # Han slapp å kjempe på to fronter med en gang # Han fikk Sovjetunionen med på å verne Polen|Han trengte lov fra Stalin til å bli rikskansler|Han fikk alle de norske havnene i bytte # I første verdenskrig måtte Tyskland kjempe både i øst og vest. Avtalen fjernet faren for en stund.
3 # Hvorfor regnes Stalingrad som et vendepunkt? # Etterpå var Tyskland stort sett på retrett i øst # Etterpå gikk Sovjetunionen ut av krigen|Etterpå ble Tyskland med i de allierte|Etterpå angrep Tyskland Norge og Danmark # Et vendepunkt er der utviklingen snur. Tyskland mistet mange soldater og mye utstyr som var vanskelig å erstatte.
3 # Hvorfor døde så mange sivile i denne krigen? # Byer ble bombet, og hele folkegrupper ble forfulgt # Sivile måtte kjempe i første rekke ved frontene|Soldatene hadde ikke våpen å forsvare dem med|Krigen foregikk bare i de største hovedstedene # Skillet mellom front og hjem ble visket ut. Folkemord, sult og bombing rammet millioner.
3 # Hvorfor er det fortsatt uenighet om atombombene? # Noen mener de forkortet krigen, andre at de var urett mot sivile # Ingen vet hvilket land som slapp dem|Mange mener at de aldri ble brukt|Alle er enige om at de var nødvendige # Tilhengere peker på at krigen sluttet få dager etter. Motstandere peker på de mange sivile og på at Japan kanskje var nær ved å gi opp.
3 # Hvordan påvirket teknologi krigen? # Radar, fly og kodeknusing kunne avgjøre kamper # Teknologien var den samme som i 1814|Ny teknologi gjorde krigen kortere enn den første|Teknologi ble bare brukt av aksemaktene # Radar hjalp britene i 1940, og knuste koder avslørte ubåter. Atombomben viste at teknologi også kan true alt liv.
3 # Hvorfor gikk Storbritannia og Frankrike til krig i 1939, men ikke i 1938? # De hadde lovt å hjelpe Polen og stolte ikke lenger på Hitler # De hadde fått beskjed fra FN om å gå til krig|De ønsket å ta over Polen og resten av Øst-Europa selv|De visste ikke at Tyskland hadde tatt andre land # Etter at Tyskland brøt løftet fra München og tok resten av de tsjekkiske områdene, var tålmodigheten slutt.
3 # Hvorfor er 1941 et avgjørende år? # Sovjetunionen og USA kom med mot Tyskland # Frankrike og Norge ble befridd av USA|Tyskland og Japan ga opp samme dag|De allierte delte seg og gikk mot hverandre # Tyskland fikk to stormakter mot seg. De hadde langt flere folk, fabrikker og råvarer.
3 # Hvorfor ble FN stiftet etter krigen? # Landene ville løse konflikter uten krig # De ville lage en ny hær mot Japan|De ville gi Tyskland flere kolonier|De ville erstatte alle nasjonale regjeringer # To verdenskriger på tretti år viste at det trengtes et sted å samarbeide, og denne gangen var alle stormaktene på seierssiden med fra starten.
4 # Hva forteller kilden om hvordan krigen påvirket hverdagen? # Folk prøvde å leve som før, tross bombene # Folk flest merket ikke noe til krigen|Alle skoler og arbeidsplasser var stengt|Bombene kom bare om dagen # Familien sover på en stasjon, men moren går på jobb. Kilden viser både frykt og vilje til å holde ut. # Hva gjør moren om morgenen? # by40
4 # Hvorfor ble mange overrasket over nyheten i kilden? # De to landene hadde helt motsatte ideologier # Landene hadde aldri hørt om hverandre|Avtalen sa at de skulle angripe hverandre|Landene hadde alt vært i krig i mange år # Nazistene så på kommunismen som en hovedfiende. Avtalen var et taktisk valg, og den ble brutt i 1941. # Hva mente nazistene om kommunisme? # pakt
4 # Hvorfor er et slikt vitne viktig, selv om personen kan huske feil? # Det viser hva hendelsen betydde for mennesker # Vitner husker alltid alle tall riktig|Da trenger vi ikke lese andre kilder|Det viser hvordan bomben ble bygget # Vitner er svake på tall og rekkefølge, men sterke på opplevelse. Derfor bruker vi dem sammen med andre kilder. # Hva kan en tabell over døde ikke fortelle? # hir
4 # Hva kan vi lese ut av diagrammet? Tallene er anslag. # Tapene var svært ulikt fordelt mellom landene # Storbritannia mistet flest mennesker|Alle landene mistet omtrent like mange|Bare land i Europa mistet mennesker # Sovjetunionen og Kina hadde de største tapene. Anslagene varierer mellom kilder. # Sammenlign den høyeste og den laveste søylen. # dod2
4 # Hvordan la krigen grunnlaget for den kalde krigen? # USA og Sovjetunionen mistet en felles fiende og ble rivaler # Tyskland og Japan fortsatte å kjempe mot hverandre|FN delte verden mellom Storbritannia og Frankrike|De nordiske landene gikk sammen i en egen stormakt # De var allierte så lenge Tyskland var fienden. Etterpå ble de uenige om hvordan Europa skulle styres.
4 # Hvordan påvirket krigen koloniene? # Europas stormakter var svekket, og kravet om frihet vokste # Alle kolonier ble straks gitt til Tyskland|Kolonier fikk ikke delta og ble derfor ikke påvirket|Kolonimaktene ble rikere og fikk flere kolonier # Mange fra koloniene hadde kjempet for frihet i Europa. Etterpå krevde de den samme friheten hjemme.
4 # Hva er en viktig likhet mellom årsakene til de to verdenskrigene? # Stormakter ville ha mer makt og land # Begge startet med et attentat i Sarajevo|Begge startet fordi Norge brøt nøytraliteten|I begge var USA landet som angrep først # En viktig forskjell er at Tyskland i 1939 hadde en plan om erobring som var tydeligere enn i 1914.
4 # Hvilken følge fikk krigen for menneskerettighetene? # FN vedtok en felles erklæring i 1948 # Alle land fikk samme grunnlov i 1945|Landene ble enige om at rettigheter var uviktige|Bare vinnerne av krigen fikk rettigheter # Overgrepene under krigen gjorde at mange land ville slå fast at rettighetene gjelder alle, uansett hva staten mener.
5 # Hvilket resonnement om ettergivenheten i 1938 er best begrunnet? # Den ga tid til å ruste opp, men gjorde også Hitler sikrere # Den var klok, for den hindret andre verdenskrig|Den var dum, for alle visste nøyaktig hva som ville skje|Den betydde ingenting, for München ligger i Tyskland # Et godt resonnement ser flere sider, og dømmer ikke bare ut fra det vi vet i ettertid.
5 # Hvilken endring er det best grunn til å tro at kunne gjort krigen mindre sannsynlig? # At flere land hadde stått sammen mot Tyskland tidligere # At Polen hadde hatt en annen hovedstad|At atombomben hadde vært brukt i 1914|At Norge hadde erklært seg nøytralt i 1939 # Hitler tok sjanser fordi motstanden var splittet. Norge var faktisk nøytralt, og det hindret ikke krigen.
5 # En leder sier i dag: «Vi tar bare tilbake land som egentlig er vårt.» Hvorfor vekker det bekymring? # Samme begrunnelse er brukt før for å angripe naboland # Det er forbudt å snakke om grenser i historien|Land har aldri endret grenser uten krig|Ledere har alltid rett når de snakker om historie # Hitler brukte lignende ord om Østerrike og Tsjekkoslovakia. Etter 1945 er det en hovedregel at grenser ikke skal endres med makt.
5 # Er det riktig å dømme ledere for handlinger som var lovlige i deres eget land? Hvilket argument brukte Nürnbergprosessen? # Noen handlinger er så grove at de er forbrytelser uansett # Den som taper en krig, er alltid skyldig i alt|Lover i ett land gjelder automatisk i alle land|En leder har aldri ansvar for det andre gjør # Begrepet «forbrytelser mot menneskeheten» ble brukt for å si at staten ikke kan gjøre massedrap lovlig.
5 # Du skal undersøke hvorfor folk i London ikke ga opp i 1940. Hvilken samling kilder er best? # Dagbøker, radiotaler og tall for produksjonen # Bare taler fra statsministeren|En krigsfilm fra vår egen tid|En liste over alle bombeflyene # Dagbøker viser stemningen, taler viser hva ledelsen ønsket, og tall viser om arbeidet faktisk fortsatte.
5 # Hva er den beste innvendingen mot å si at «USA vant krigen»? # Flere land bidro, og Sovjetunionen hadde de største tapene # USA var egentlig med på aksemaktenes side|Krigen sluttet uten at noen vant|USA kom først med i krigen etter 1945 # USA bidro med mye, men østfronten og innsatsen fra mange andre land var også avgjørende. Framstillinger av historien kan gi for enkel ære.
5 # Hvorfor fikk stormaktene faste plasser og vetorett i FN? # For at de skulle bli med og ikke bryte ut # For at små land skulle få bestemme over de store|For at taperne i krigen skulle få mest makt|For at FN aldri skulle kunne gjøre vedtak # Folkeforbundet var svakt blant annet fordi stormakter sto utenfor. Vetoretten holdt dem inne, men kan også stanse FN.`,
  P: `1 # Andre verdenskrig startet i 1939. # Andre verdenskrig startet i 1914.
1 # Norge ble okkupert av Tyskland. # Norge ble okkupert av Sovjetunionen.
2 # USA gikk med i krigen etter angrepet på Pearl Harbor. # USA var med i krigen fra den første dagen.
2 # Tyskland angrep Sovjetunionen i 1941. # Tyskland og Sovjetunionen var allierte gjennom hele krigen.
2 # Danmark og Norge ble angrepet samme dag. # Danmark og Norge ble angrepet med flere års mellomrom.
3 # Flere sivile enn soldater døde i krigen. # Nesten bare soldater døde i krigen.
3 # Østfronten hadde de største kampene i Europa. # De største kampene i Europa foregikk i Norge.
3 # Storbritannia ble bombet, men ikke okkupert. # Storbritannia var okkupert av Tyskland fra 1940 til 1944.
4 # FN ble stiftet samme år som krigen sluttet. # FN ble stiftet for å avslutte første verdenskrig.
4 # Tyskland ble delt i soner etter krigen. # Tyskland beholdt alle områdene det hadde tatt.
5 # Soldater og arbeidere fra mange kolonier deltok i krigen. # Folk i koloniene merket ikke noe til krigen.
5 # Atomvåpen er bare brukt i krig i august 1945. # Atomvåpen ble brukt flere ganger under krigen i Europa.`,
  R: `12 # Sett hendelsene i rekkefølge. # Tyskland angriper Polen|Tyskland angriper Norge og Danmark|Japan angriper Pearl Harbor|De allierte går i land i Normandie|Atombomben faller over Hiroshima # 1939, april 1940, desember 1941, juni 1944 og august 1945.
3 # Sett Tysklands krig i rekkefølge. # Avtale med Sovjetunionen om ikke-angrep|Raske seire i vest|Angrep på Sovjetunionen|Nederlag ved Stalingrad|Kapitulasjon # Fra august 1939 til mai 1945.
45 # Sett årsaksrekken i rekkefølge. # Hitler krever land fra Tsjekkoslovakia|Stormaktene lar ham få viljen sin i München|Han bryter løftet og tar mer land likevel|Da lover Storbritannia og Frankrike å hjelpe Polen|Angrepet på Polen utløser derfor en storkrig # Fra 1938 til september 1939.`,
  Y: `1 # Krigen startet da [Tyskland|Italia|Japan] angrep [Polen|Norge|Belgia] i 1939. # Det var 1. september 1939.
2 # I 1941 angrep Tyskland [Sovjetunionen|Storbritannia|Danmark], og Japan angrep [USA|Italia|Norge]. # Da fikk aksemaktene to nye stormakter mot seg.
3 # Slaget ved [Stalingrad|Paris|Narvik] regnes som et [vendepunkt|attentat|valg] i krigen, for etterpå var Tyskland mest på [retrett|ferie|frammarsj] i øst. # Den tyske hæren ga opp der i februar 1943.
4 # Etter krigen ble [FN|Folkeforbundet|unionen] stiftet, og i 1948 kom en erklæring om [menneskerettigheter|krigserstatning|kolonier]. # Begge deler var et svar på det som hadde skjedd.`,
  A: `23 # Koble stedet til det som skjedde der. # Pearl Harbor = Japan angriper USA|Normandie = de allierte går i land i 1944|Stalingrad = en stor tysk hær blir slått|Hiroshima = den første atombomben i krig|Nürnberg = nazistiske ledere for retten|München = stormaktene gir etter for Hitler i 1938
4 # Koble årsak og virkning. # avtalen med Sovjetunionen = Tyskland kan angripe Polen uten fare i øst|angrepet på Pearl Harbor = USA går med i krigen|overgrepene under krigen = erklæringen om menneskerettigheter|Europas stormakter er svekket = koloniene krever frihet|Tyskland og Italia taper = diktaturene der faller`,
  S: [
    { g: "12", sp: "Hvilken side sto landet på i 1942?", sp1: "Hvor hører landet hjemme i 1942?", k: ["Alliert", "Aksemakt", "Nøytralt"], t: `0 # USA # USA gikk med i desember 1941
0 # Storbritannia # Storbritannia var med fra 1939
0 # Sovjetunionen # Sovjetunionen ble angrepet i 1941
0 # Kina # Kina kjempet mot Japan
0 # Norge # Norge var okkupert, men regjeringen i London var med på alliert side
1 # Tyskland # Tyskland startet krigen i Europa
1 # Italia # Italia var alliert med Tyskland til 1943
1 # Japan # Japan angrep USA i 1941
2 # Sverige # Sverige var nøytralt og tok imot flyktninger
2 # Sveits # Sveits var nøytralt gjennom hele krigen
2 # Portugal # Portugal var nøytralt gjennom hele krigen` },
    { g: "345", sp: "Årsak til krigen eller følge av krigen?", sp1: "Årsak til krigen eller følge av krigen?", k: ["Årsak", "Følge"], hint: "Skjedde det før 1. september 1939, eller kom det på grunn av krigen?", t: `0 # Misnøye med Versaillestraktaten # Misnøyen ble brukt av nazistene i mellomkrigstiden
0 # Hitlers ønske om mer land i øst # Dette var en del av nazistenes ideologi
0 # Stormaktene ga etter i München # Hitler ble sikrere på at ingen ville stanse ham
0 # Avtalen mellom Tyskland og Sovjetunionen # Den gjorde det lettere å angripe Polen
0 # Folkeforbundet var for svakt til å stanse angrep # Japan og Italia hadde angrepet andre land uten å bli stanset
1 # FN ble stiftet # Det skjedde i oktober 1945
1 # Tyskland ble delt # Seierherrene delte landet i fire soner i 1945
1 # Verdenserklæringen om menneskerettigheter # Den ble vedtatt i 1948
1 # Millioner av mennesker på flukt i Europa # Grenser ble flyttet, og byer lå i ruiner
1 # USA og Sovjetunionen ble rivaler # Den kalde krigen vokste fram etter 1945` }
  ],
  X: [
    [[1, 2], .7, r => { const [k, sp, los] = r.av([["PL", "Trykk på landet som ble angrepet 1. september 1939. " + KART, "Tyskland angrep Polen. Sovjetunionen gikk inn fra øst to uker senere."], [["NO", "DK"], "Trykk på de to landene som ble angrepet 9. april 1940.", "Tyskland angrep Danmark og Norge samme natt."], ["FR", "Trykk på landet der de allierte gikk i land i juni 1944.", "Normandie ligger nord i Frankrike."], ["GB", "Trykk på landet som ble kraftig bombet i 1940, men aldri okkupert.", "Storbritannia holdt ut alene i vest etter at Frankrike falt."], ["SE", "Trykk på det nøytrale nabolandet som mange nordmenn flyktet til.", "Rundt 50 000 nordmenn flyktet til Sverige under krigen."]]); return { type: "kart", kart: "europa", utsnitt: [42, -9, 69, 32], svar: k, sp, losning: los, hint: "Se for deg hvordan Tyskland ligger i forhold til nabolandene." }; }],
    [[3, 4, 5], .7, stedK("verden", ["Hiroshima", ["Pearl Harbor", 21.36, -157.95], ["Stalingrad", 48.71, 44.51], ["Normandie", 49.35, -.6], ["El Alamein", 30.83, 28.95], "Washington D.C."], [["Hiroshima", "Trykk på byen i Japan som ble rammet av den første atombomben.", "Hiroshima ligger på den japanske øya Honshu."], ["Pearl Harbor", "Trykk på den amerikanske marinebasen som Japan angrep i 1941.", "Pearl Harbor ligger på Hawaii, midt i Stillehavet."], ["Stalingrad", "Trykk på byen i Sovjetunionen der en tysk hær ga opp i 1943.", "Stalingrad ligger ved elven Volga og heter Volgograd i dag."], ["Normandie", "Trykk på området der de allierte gikk i land i juni 1944.", "Normandie ligger på nordkysten av Frankrike, rett over kanalen fra England."], ["El Alamein", "Trykk på stedet i Nord-Afrika der tyske og italienske styrker ble slått i 1942.", "El Alamein ligger ved kysten i Egypt."]])]
  ],
  rask: `Krigen starter # 1939 # 1914|1933|1945
Freden i Europa # 1945 # 1918|1943|1948
Angrepet på Norge # 1940 # 1939|1941|1944
USA går med # 1941 # 1939|1917|1944
Landgang i Normandie # 1944 # 1940|1942|1945
Første land angrepet, 1939 # Polen # Norge|Frankrike|Belgia
Tyskland angrep i 1941 # Sovjetunionen # Sveits|Sverige|Spania
Tysk alliert i Asia # Japan # Kina|India|Korea
Stiftet i 1945 # FN # NATO|EU|WHO
Britisk statsminister # Churchill # Stalin|Roosevelt|Quisling
Vendepunkt i øst # Stalingrad # Paris|Narvik|München
Angrepet i desember 1941 # Pearl Harbor # Normandie|London|Oslo
Å gi opp i krig # kapitulere # mobilisere|okkupere|sanksjonere
Nøytralt naboland # Sverige # Danmark|Finland|Polen
Ikke soldater # sivile # allierte|generaler|aksemakter`
});

/* ============================== NORGE UNDER OKKUPASJONEN ============================== */
FIG.nei40 = () => kilde("Kongen sier til regjeringen at han ikke kan utnevne den lederen tyskerne krever. Velger regjeringen å godta kravet, må han selv gå av.", "Referat", "Gjenfortalt etter møtet 10. april 1940, " + LAGET);
FIG.laerer = () => kilde("Jeg kan ikke være med på å oppdra barn etter et syn jeg mener er galt. Derfor kan jeg ikke være medlem av den nye lærerorganisasjonen.", "brev", "Lærer, " + LAGET, "februar 1942");
FIG.ill = () => kilde("Les, lær utenat og brenn. Del nyhetene muntlig. I natt meldte London at de allierte går framover i Nord-Afrika.", "Illegal avis", "Ukjent avsender, " + LAGET, "høsten 1942");
FIG.ns = () => kilde("Norsk ungdom står samlet bak den nye tiden! Bare noen få bråkmakere forstår det ikke.", "avis", "Sensurert avis, " + LAGET, "1942");
FIG.finn = () => kilde("Vi fikk beskjed om å pakke og gå til kaien. Da båten la ut, så vi røyk over bygda. Besteforeldrene mine gjemte seg i en gamme og ble igjen.", "intervju", "Vitne fra Finnmark, " + LAGET, "om høsten 1944");
FIG.barn45 = () => kilde("Faren min var tysk. Jeg var to år da krigen sluttet. Likevel var det jeg som fikk høre det i skolegården.", "intervju", "Voksent krigsbarn, " + LAGET);
samf({
  id: "sf9-okkupasjon", navn: "Norge under okkupasjonen", ikon: "🏔️", om: "9. april, hverdag, motstand og oppgjør.",
  forklar: () => [
    { t: "**9. april 1940** angrep Tyskland Norge, selv om landet var nøytralt. Tyskland ville ha havner til ubåter, sikre jernmalmen som ble skipet ut fra Narvik, og komme britene i forkjøpet.", f: F.tidslinje([[1940, "9. april: angrep", "rod"], [1942, "Lærerstriden", "oransje"], [1944, "Finnmark brennes", "graa"], [1945, "8. mai: frigjøring", "gronn"]], { perioder: [[1940.3, 1945.35, "Okkupasjon", "rod"]] }) },
    { t: "**De første dagene:** Skipet Blücher ble senket i Oslofjorden. Det ga kongen, regjeringen og Stortinget tid til å komme seg unna. Kong Haakon nektet å utnevne Quisling til statsminister. I juni reiste kongen og regjeringen til London.", f: F.flyt(["Blücher blir senket", "Konge og storting rekker å flykte", "Kongen sier nei til kravet", "To måneder med kamper", "Kampen fortsetter fra London"], { farger: ["bla", "bla", "gronn", "rod", "bla"] }) },
    { t: "**Hvem styrte?** Den øverste lederen i Norge var tyskeren Josef Terboven. Partiet Nasjonal Samling (NS) var det eneste lovlige, og Quisling ble leder for en regjering i 1942. Den bygde på tysk makt, ikke på valg." , f: F.flyt(["Hitler i Berlin", "Terboven i Oslo", "NS og Quisling", "Folket: ingen valg"], { farger: ["rod", "rod", "oransje", "graa"] }) },
    { t: "**Motstanden** hadde mange former. Noen drev med våpen og sabotasje, andre sa nei uten vold. I 1942 nektet flertallet av lærerne å melde seg inn i NS sin organisasjon. Rundt 1100 ble arrestert, men NS måtte gi opp planen.", f: spalter([["Uten våpen", "gronn", ["Illegale aviser", "Lærere og prester sier nei", "Hjelp til flyktninger"]], ["Våpen og krigsinnsats", "oransje", ["Milorg", "Sabotasje mot tungtvannet", "Krigsseilere holder forsyningene i gang"]]]) },
    { t: "**Finnmark og Nord-Troms** ble hardest rammet på slutten. Tyske styrker tvang rundt 50 000 mennesker bort og brente hus, skoler og båter. Mange tusen gjemte seg i huler og gammer gjennom vinteren.", f: F.kart("norge", { farg: { 56: "oransje" }, utsnitt: [66.5, 11, 71.8, 32], punkt: [STED("Tromsø", "rod", "v"), STED("Kirkenes", "rod", "v")], tekst: [["Finnmark", 69.15, 24.6, "ink"]] }) },
    { t: "Etter krigen kom **landssvikoppgjøret**. De som hadde hjulpet okkupanten, ble stilt for retten. Noen ble også behandlet urettferdig uten å ha gjort noe kriminelt, som krigsbarna. I 2000 ba statsministeren dem om unnskyldning på vegne av staten." }
  ],
  H: `1939 # Norge erklærer seg nøytralt # krigen brøt ut i Europa, og Norge ville holde seg utenfor
1940 # Angrepet på Norge # Tyskland angrep Norge 9. april
1942 # Lærerstriden # lærerne nektet å melde seg inn i NS sin organisasjon
1943 # Tungtvannsaksjonen # sabotører sprengte tungtvannsanlegget på Vemork
1944 # Finnmark brennes # folk i Finnmark og Nord-Troms ble tvunget bort, og husene ble brent
1945 # Frigjøringen # den tyske okkupasjonen av Norge tok slutt 8. mai
2000 # Unnskyldning til krigsbarna # statsministeren ba krigsbarna om unnskyldning på vegne av staten`,
  B: `1 # okkupasjon # at et land blir styrt med makt av et annet land # okkupasjonen
1 # sabotasje # å ødelegge noe med vilje for å skade motstanderen # sabotasjen
12 # rasjonering # at hver person bare får kjøpe en bestemt mengde av en vare # rasjoneringen
2 # illegal avis # en hemmelig og forbudt avis # illegale aviser|illegal presse
2 # Milorg # den hemmelige, militære motstandsbevegelsen i Norge # milorg
2 # krigsseilere # sjøfolk på norske handelsskip som fraktet forsyninger under krigen # krigsseiler|krigsseilerne
2 # sivil ulydighet # å bryte en lov eller ordre åpent og uten vold, fordi den oppleves som gal # =
3 # landssvikoppgjøret # rettssakene mot dem som hadde hjulpet okkupanten # landssvikoppgjør|rettsoppgjøret
3 # eksilregjering # en regjering som arbeider fra et annet land, fordi hjemlandet er okkupert # eksilregjeringen
3 # tvangsevakuering # at folk blir tvunget til å forlate hjemmet sitt og området de bor i # tvangsevakueringen
4 # kollaborasjon # samarbeid med en okkupasjonsmakt # kollaborere
4 # represalier # straff som rammer mange for noe andre har gjort # represalie`,
  Q: `1 # Hvilken dato angrep Tyskland Norge? # 9. april 1940 # 8. mai 1945 ~ Det var dagen Norge ble fritt.|17. mai 1814|1. september 1939 ~ Da ble Polen angrepet. # Angrepet kom om natten mot flere norske byer samtidig.
1 # Hvilken dag feirer vi frigjøringen? # 8. mai # 9. april|7. juni|17. mai # 8. mai 1945 kapitulerte de tyske styrkene. Dagen er også veterandag.
1 # Hvor holdt konge og regjering til det meste av krigen? # I London # I Stockholm|I Berlin|I Bergen # De reiste fra Tromsø 7. juni 1940 og ledet arbeidet for et fritt Norge derfra.
1 # Hva het lederen for Nasjonal Samling? # Vidkun Quisling # Christian Michelsen ~ Han var statsminister i 1905.|Kong Haakon|Winston Churchill # I flere språk brukes ordet «quisling» fortsatt om en som forråder landet sitt.
1 # Hva kjempet sabotørene på Vemork for å stanse? # Produksjonen av tungtvann # Byggingen av veier|Fangsten av hval|Trykkingen av aviser # De allierte fryktet at Tyskland kunne bruke tungtvannet til å lage en atombombe.
1 # Hva betyr det at mat ble rasjonert? # Hver person fikk kjøpe en bestemt mengde # Maten var gratis for alle familier|Bare tyske soldater fikk spise|Maten ble sendt til London # Folk fikk rasjoneringskort. Mange dyrket poteter i parker og hager og holdt gris eller kaniner.
1 # Hvilket landsområde ble brent høsten 1944? # Finnmark og Nord-Troms # Agder og Rogaland|Vestfold og Telemark|Trøndelag # Tyske styrker trakk seg tilbake og ødela det de forlot, så sovjetiske soldater ikke skulle få bruke det.
1 # Hva var en illegal avis? # En hemmelig avis med forbudte nyheter # En avis bare for tyske soldater|En avis som var trykt i utlandet|En reklameavis for butikker # Vanlige aviser var sensurert. Mange risikerte streng straff for å lage og dele illegale aviser.
2 # Hvorfor ville Tyskland ha kontroll over Narvik? # Jernmalm til våpenindustrien ble skipet derfra # Der lå det største sykehuset i Norden|Der holdt Stortinget til etter 9. april|Derfra gikk alle norske fly # Malmen kom med tog fra Sverige. Havnen i Narvik er isfri hele året.
2 # Hva betydde det at Blücher ble senket? # Kongen og Stortinget rakk å komme seg ut av Oslo # Tyskland ga opp å angripe Norge samme dag|Britene fikk kontroll over Oslo|Krigen i Europa sluttet et år tidligere # Skipet hadde soldater om bord som skulle ta kongen og regjeringen. Forsinkelsen på noen timer var avgjørende.
2 # Hvem hadde mest makt i Norge under okkupasjonen? # Terboven, som var utnevnt av Hitler # Quisling, som var valgt av folket|Kong Haakon, fra London|Stortinget, som møttes hver uke # Josef Terboven var Tysklands øverste leder i Norge. Quisling måtte rette seg etter ham.
2 # Hva var Milorg? # Den hemmelige militære motstanden # Politistyrken til NS|En organisasjon for lærere|En radiokanal fra London # Milorg trente i skjul og samarbeidet med regjeringen i London. Mot slutten av krigen var rundt 40 000 med.
2 # Hvorfor ble radioene samlet inn i 1941? # Folk skulle ikke få høre sendingene fra London # Radioene skulle repareres|Strømmen skulle spares til industrien|Metallet skulle brukes i fly # Fra London fikk folk andre nyheter enn de sensurerte. Mange gjemte unna radioen og lyttet i smug.
2 # Hva gjorde krigsseilerne? # De fraktet olje, mat og våpen for de allierte # De fisket for den tyske hæren langs kysten|De smuglet jernmalm inn til Narvik|De kjørte turister mellom England og Amerika # Norge hadde en av verdens største handelsflåter. Rundt 3700 krigsseilere mistet livet, og mange fikk plager resten av livet.
2 # Hva skjedde med mange av lærerne som sa nei til NS i 1942? # De ble arrestert, og flere hundre ble sendt til Kirkenes # De fikk høyere lønn|De ble satt til å skrive nye lærebøker|De ble sendt til London for å undervise # Rundt 1100 ble arrestert, og omkring 650 ble sendt til tvangsarbeid i Kirkenes. NS måtte likevel gi opp planen sin.
2 # Hvem ble satt til å bygge jernbane og vei i Nord-Norge under tvang? # Krigsfanger, særlig fra Sovjetunionen # Tyske skoleelever|Svenske arbeidere|Norske prester # Rundt 100 000 sovjetiske krigsfanger ble sendt til Norge. Omkring 13 000 av dem døde av sult, sykdom og mishandling.
3 # Hvorfor var kongens nei 10. april 1940 så viktig? # Okkupantene kunne ikke si at de styrte lovlig # Tyskland trakk alle soldatene ut av landet|NS ble forbudt av tyskerne|Norge ble nøytralt igjen # Kongens nei ga folk et samlende eksempel, og regjeringen kunne fortsette kampen som landets lovlige ledelse.
3 # Hvorfor var lærernes nei en form for makt? # Så mange sto sammen at NS ikke kunne erstatte dem # Lærerne hadde flere våpen enn soldatene|Lærerne eide alle skolebyggene i landet|NS var avhengig av lønnen fra lærerne # Et stort flertall av lærerne protesterte. Da ble det umulig å drive skolen etter planen.
3 # Hvorfor var motstandsfolk uenige om sabotasje? # Tyskerne kunne straffe uskyldige etterpå # Sabotasje var tillatt og derfor uten virkning|De ønsket ikke at krigen skulle ta slutt|Regjeringen i London visste ikke at det var krig # Etter at to tyske politifolk ble drept i Telavåg i 1942, ble bygda brent og innbyggerne sendt bort. Valgene var vanskelige.
3 # Hvorfor brente tyskerne husene i Finnmark? # Sovjetiske soldater skulle ikke få mat, husly eller havner # Folk i området hadde bedt om nye hus|De ville bygge en by for tyske soldater|De skulle gjøre plass til en jernbane til Oslo # Taktikken kalles «den brente jords taktikk». Den rammet folk som bodde der, både samer, kvener og nordmenn.
3 # Hva var urettferdig med behandlingen av krigsbarna? # De ble straffet for hvem faren var # De måtte betale skatt fra de var ti år|De ble sendt til fronten som soldater|De fikk ikke lov til å lære norsk # Barna hadde ikke gjort noe galt. Noen ble mobbet, plassert på institusjon eller fortalt at de var mindre verdt.
3 # Hvorfor var det viktig med et rettsoppgjør etter krigen? # Straff skulle avgjøres av domstoler, ikke av hevn # Alle tyske soldater skulle bli norske borgere|Kongen ville selv dømme i hver sak|NS skulle få komme tilbake på Stortinget # En rettsstat krever bevis og dom. Oppgjøret er likevel blitt kritisert, blant annet for at like saker fikk ulik straff.
3 # Hva er forskjellen på Quislings regjering og regjeringen i London? # Regjeringen i London bygde på Stortinget # Quislings regjering var valgt av folket|Regjeringen i London var utpekt av Hitler|Begge var valgt ved det samme valget # Stortinget ga regjeringen utvidet fullmakt på Elverum 9. april. Quisling hadde aldri noe flertall i folket bak seg.
3 # Hvordan kunne små symboler, som en binders på jakken, ha betydning? # De viste samhold uten at noen sa et ord # De ga soldatene radiokontakt med London|De ble brukt som penger da kronen var verdiløs|De var et tegn på at man var medlem av NS # Bindersen sto for å holde sammen. Rød nisselue var et annet symbol, og den ble forbudt.
4 # Hva var kongens viktigste argument, slik kilden viser det? # Han kunne ikke gjøre noe som gikk imot folkestyret # Han var redd for å miste slottet i Oslo|Han var enig med lederen tyskerne krevde|Han ville la Tyskland avgjøre saken # Kongen satte sin egen stilling på spill. Han lot regjeringen velge, men sa hva han selv måtte gjøre. # Hva skjer med kongen hvis regjeringen godtar kravet? # nei40
4 # Hvilken begrunnelse gir læreren? # Samvittighet og ansvar for barna # Frykt for å miste lønnen|Lojalitet til den nye ledelsen|Ønske om en lengre ferie # Læreren skriver «et syn jeg mener er galt». Det er en moralsk begrunnelse. # Hvilket ord i kilden sier noe om rett og galt? # laerer
4 # Hvorfor ber avisen leserne om å brenne den? # Det var farlig å bli tatt med den # Papiret kunne ikke brukes flere ganger|Avisen var full av feil|Det var kaldt og mangel på ved # De som laget og delte illegale aviser, kunne bli arrestert, sendt i leir eller henrettet. # Hva kunne skje med den som eide den? # ill
4 # Hva kan denne kilden brukes til? # Å vise hva NS ønsket at folk skulle tro # Å vise hva de fleste unge egentlig mente|Å bevise at det ikke fantes motstand|Å finne ut hvor mange som var med i Milorg # Avisen var sensurert. At den nevner «bråkmakere», tyder faktisk på at det fantes motstand. # Hvem bestemte hva som sto i avisen i 1942? # ns
4 # Hvilke to valg viser kilden at folk i Finnmark måtte ta? # Følge ordren eller gjemme seg # Kjempe eller overta tyskernes hus|Reise til Sverige eller til London|Bli med i NS eller i Milorg # Begge valgene var farlige. Rundt 23 000 mennesker unndro seg evakueringen. # Hva gjorde fortelleren, og hva gjorde besteforeldrene? # finn
4 # Hva forteller kilden om tiden etter frigjøringen? # Hatet mot okkupanten gikk ut over barn # Alle var lykkelige etter krigen|Barn av tyskere fikk ekstra hjelp på skolen|Krigsbarna hadde selv støttet okkupanten # Fortelleren var to år i 1945. At noen er «på vinnersiden», betyr ikke at alt de gjør, er rett. # Hvor gammel var personen da krigen sluttet? # barn45
4 # Hvordan henger okkupasjonen sammen med valget Norge tok i 1949? # Nøytralitet hadde ikke hjulpet, så Norge ble med i NATO # Norge ville bli med i en ny union med Danmark|Tyskland krevde at Norge skulle bli med i NATO|Norge meldte seg ut av FN for å være nøytralt # Mange mente at Norge måtte ha allierte før en ny krig eventuelt kom. NATO ble stiftet i 1949.
4 # Hvorfor er det nyttig å studere både helter og medløpere? # Da ser vi hvordan vanlige folk tar ulike valg # Da kan vi bevise at alle nordmenn var helter|Da slipper vi å snakke om de som gjorde urett|Da finner vi ut hvem som skal straffes i dag # De fleste var verken helter eller forrædere. Mange prøvde bare å klare hverdagen. Et ærlig bilde har plass til alle.
5 # Hvilken endring er det best grunn til å tro at kunne ha gitt et annet utfall 9. april? # At forsvaret var varslet og satt i beredskap i tide # At Norge hadde holdt folkeavstemning om krigen|At Finnmark hadde hatt flere veier|At Folkeforbundet hadde hatt hovedkontor i Oslo # Norge var dårlig forberedt, og varslene ble ikke fulgt opp raskt. Om det hadde stanset angrepet, kan vi ikke vite.
5 # En film viser krigen som en kamp mellom modige sabotører og onde fiender. Hva er den beste kritikken? # Den gjør hverdagen, tvilen og medløperne usynlige # Den er feil, for det fantes ingen sabotører|Filmer kan aldri fortelle noe om fortiden|Den burde ha vist enda flere eksplosjoner # Filmen kan bygge på sanne hendelser og likevel gi et smalt bilde. Utvalget er en del av framstillingen.
5 # En ordre er lovlig, men strider mot menneskerettighetene. Hva viser lærerne i 1942 om slike situasjoner? # At fredelig motstand kan være riktig når retten er satt til side # At man alltid må gjøre det myndighetene sier|At bare væpnet motstand hjelper mot urett|At ordre ikke gjelder hvis man er mange nok # Et demokrati gir andre måter å protestere på. Under okkupasjonen var de borte, og mange valgte sivil ulydighet.
5 # Hvilken situasjon viser best forskjellen på rettsoppgjør og hevn? # En domstol vurderer bevis og gir en dom som kan ankes # En folkemengde klipper håret av en kvinne på torget|Naboer bestemmer seg for å fryse ut en familie|En gruppe tar eiendommen til en de mistenker # De tre siste er hevn uten bevis eller forsvarer. Slikt skjedde også i 1945, og regjeringen har senere beklaget behandlingen av kvinnene.
5 # Du skal finne ut hvordan krigen var for folk på et lite sted. Hvilken framgangsmåte er best? # Kombinere lokale arkiver, brev og intervjuer # Lese ett leksikon om hele andre verdenskrig|Bruke en krigsfilm fra en annen by|Spørre en språkmodell og skrive av svaret # Nære kilder gir detaljer, og flere kilder kan kontrolleres mot hverandre.
5 # Hva er den beste grunnen til at mange mener krigsseilerne burde fått takk tidligere? # Innsatsen var farlig og viktig, men ble lite synlig etterpå # De var de eneste som kjempet mot Tyskland|De hadde bedt om å slippe å bli husket|De var soldater med høy lønn og god pensjon # I mange år handlet fortellingene mest om motstanden på land. Det sier noe om hvordan historien blir valgt ut.
5 # Hvorfor kan det være feil å si at «Norge gjorde motstand»? # Noen gjorde motstand, noen samarbeidet, og mange gjorde verken eller # Det fantes ingen motstand før i mai 1945|Norge var på samme side som Tyskland|Bare folk i London kunne gjøre motstand # Et land er ikke én person. Presise historiske påstander sier hvem som gjorde hva.`,
  P: `1 # Norge var okkupert i fem år. # Norge var okkupert i ett år.
1 # Kong Haakon sa nei til kravet fra tyskerne. # Kong Haakon utnevnte Quisling til statsminister.
2 # Norge var nøytralt da landet ble angrepet. # Norge var i krig med Tyskland da landet ble angrepet.
2 # Nasjonal Samling var det eneste lovlige partiet under okkupasjonen. # Det ble holdt frie valg under okkupasjonen.
2 # Mange nordmenn flyktet til Sverige. # Mange nordmenn flyktet til Tyskland for å være trygge.
3 # Norske skip fraktet viktige forsyninger for de allierte. # Norske skip lå trygt i havn gjennom hele krigen.
3 # Også politi og embetsfolk i Norge utførte ordre fra okkupanten. # Ingen nordmenn samarbeidet med okkupanten.
3 # Lærerne brukte motstand uten vold. # Lærerne gjorde væpnet opprør mot NS.
4 # Flere tusen nordmenn kjempet frivillig på tysk side. # Ingen nordmenn kjempet på tysk side.
4 # Øst-Finnmark ble frigjort av sovjetiske soldater i 1944. # Øst-Finnmark ble frigjort av svenske soldater i 1940.
5 # Krigsbarna fikk en offisiell unnskyldning mange tiår etter krigen. # Krigsbarna fikk en offisiell unnskyldning i 1945.
5 # Rettsoppgjøret etter krigen er blitt både forsvart og kritisert. # Alle historikere er enige om at rettsoppgjøret var feilfritt.`,
  R: `12 # Sett hendelsene våren 1940 i rekkefølge. # Blücher blir senket i Oslofjorden|Kongen sier nei til kravet om Quisling|Britiske, franske og norske styrker kjemper i Nord-Norge|Kongen og regjeringen reiser fra Tromsø|De norske styrkene på fastlandet legger ned våpnene # Fra 9. april til 10. juni 1940.
3 # Sett det som skjedde i lærerstriden i rekkefølge. # NS lager en ny organisasjon som alle lærere må være med i|Tusenvis av lærere skriver at de sier nei|Rundt 1100 lærere blir arrestert|Flere hundre blir sendt til Kirkenes|NS gir opp planen, og lærerne slipper fri # Alt dette skjedde i løpet av 1942.
45 # Sett hendelsene i Finnmark i rekkefølge. # Sovjetiske styrker går over grensen|Tyske styrker trekker seg vestover|Folk får ordre om å reise|Husene blir brent og havnene ødelagt|Noen overvintrer i skjul i huler og gammer|Folk vender hjem og bygger opp igjen # Fra oktober 1944. Gjenreisingen tok mange år.`,
  Y: `1 # Tyskland angrep Norge [9. april|17. mai|7. juni] 1940. Kongen og regjeringen reiste til [London|Berlin|Stockholm]. # De kom tilbake i 1945.
2 # Avisene var [sensurert|frie|gratis]. Derfor lyttet mange i smug til [radio|musikk|telefoner] fra London og leste [illegale|tyske|gamle] aviser. # Slik fikk folk vite mer enn okkupanten ville.
3 # Lærerne brøt en ordre uten å bruke [vold|ord|penn]. Det kalles sivil [ulydighet|krig|rett]. # Det virket fordi så mange sto sammen.
4 # Kongens nei gjorde at okkupasjonsstyret aldri ble [lovlig|kjent|synlig], og at [regjeringen i London|Quisling|Terboven] fortsatt var Norges lovlige ledelse. # Det betydde mye for samarbeidet med de allierte.`,
  A: `23 # Koble personen eller gruppen til riktig beskrivelse. # Haakon 7. = nektet å utnevne Quisling|Terboven = øverste tyske leder i Norge|Quisling = leder for NS|Milorg = hemmelig militær motstand|krigsseilere = fraktet varer for de allierte
4 # Koble årsak og virkning. # Blücher blir senket = kongen rekker å forlate Oslo|radioene samles inn = flere leser illegale aviser|lærerne står sammen = NS må gi opp planen|Tyskland trekker seg tilbake i nord = Finnmark blir brent|nøytraliteten hjalp ikke i 1940 = Norge blir med i NATO`,
  M: `34 # Trykk på setningene som er propaganda og ikke opplysninger. Teksten er laget for oppgaven. # *Den nye tiden er en gave til det norske folk.|Møtet starter klokka 18 i rådhuset.|*Bare feiginger og løgnere er imot oss.|Butikkene får levert poteter på fredag.|*All ekte ungdom vet hva som er rett. # Tid, sted og levering kan sjekkes. De andre setningene roser den ene siden og stempler den andre.
5 # Trykk på setningene som er vurderinger, ikke fakta. # Rundt 1100 lærere ble arrestert.|*Lærerne var de modigste i hele landet.|Flere hundre lærere ble sendt til Kirkenes.|*NS burde ha forstått at planen var håpløs.|Striden foregikk i 1942. # En vurdering kan være godt begrunnet, men den kan ikke måles eller sjekkes slik som et tall.`,
  S: [
    { g: "123", sp: "Er dette motstand med våpen eller uten våpen?", sp1: "Motstand med våpen eller uten våpen?", k: ["Uten våpen", "Med våpen eller sprengstoff"], t: `0 # Å trykke en illegal avis # Avisene spredte nyheter som okkupanten ville skjule
0 # Å nekte å melde seg inn i NS sin organisasjon # Det gjorde lærerne i 1942
0 # Å gå med binders på jakken # Bindersen viste samhold
0 # Å hjelpe flyktninger over til Sverige # Hjelperne risikerte livet, men brukte ikke våpen
0 # Prester som legger ned embetet sitt # Nesten alle prester protesterte i 1942
0 # Å høre på forbudt radio fra London # Mange gjemte radioen
1 # Å sprenge anlegget på Vemork # Sabotørene ødela tungtvannet i 1943
1 # Å trene i skogen med Milorg # Milorg var en hemmelig hær
1 # Å senke en ferge med tungtvann # Det skjedde på Tinnsjøen i 1944
1 # Å sprenge jernbaneskinner # Det skulle forsinke tyske soldater` },
    { g: "45", sp: "Hva handler hendelsen mest om?", sp1: "Hva handler dette mest om?", k: ["Motstand", "Overgrep", "Oppgjør etter krigen"], t: `0 # Lærere sier nei til NS # Flertallet av lærerne sto sammen i 1942
0 # Sabotører går på ski til Vemork # Aksjonen var i februar 1943
0 # Illegale aviser blir delt i smug # Avisene var forbudt
1 # Bygda Telavåg blir brent som straff # Straffen rammet folk som ikke hadde gjort noe
1 # Folk i Finnmark blir tvunget hjemmefra # Rundt 50 000 ble evakuert
1 # Krigsfanger må arbeide uten nok mat # Særlig sovjetiske fanger ble rammet
2 # Medlemmer av NS blir stilt for retten # Det var en del av landssvikoppgjøret
2 # Quisling blir dømt # Han ble dømt for blant annet landsforræderi i 1945
2 # Staten ber krigsbarna om unnskyldning # Det kom først i 2000` }
  ],
  X: [
    [[1, 2, 3, 4, 5], .9, stedK("norge", [["Elverum", 60.88, 11.56], ["Oscarsborg", 59.67, 10.6], ["Telavåg", 60.26, 4.99], "Rjukan", "Narvik", "Tromsø", "Kirkenes"], [["Oscarsborg", "Trykk på festningen som senket skipet Blücher.", "Oscarsborg ligger på en øy i Oslofjorden, ved Drøbak."], ["Elverum", "Trykk på stedet der Stortinget ga regjeringen fullmakt til å styre videre 9. april 1940.", "Elverumsfullmakten gjorde at regjeringen kunne arbeide fra utlandet."], ["Narvik", "Trykk på havnebyen der jernmalmen fra Sverige ble skipet ut.", "Narvik i Nordland var et viktig mål for både Tyskland og de allierte."], ["Rjukan", "Trykk på stedet som ligger nær tungtvannsanlegget på Vemork.", "Vemork ligger like ved Rjukan i Telemark."], ["Tromsø", "Trykk på byen som kongen og regjeringen reiste fra 7. juni 1940.", "Fra Tromsø gikk de om bord i et britisk skip til Storbritannia."], ["Kirkenes", "Trykk på stedet i øst dit flere hundre lærere ble sendt i 1942.", "Kirkenes ligger ved grensen til Russland."], ["Telavåg", "Trykk på bygda på Vestlandet som ble brent i 1942 som straff.", "Telavåg ligger vest for Bergen. Bygda ble bygd opp igjen etter krigen."]])]
  ]
});

/* ============================== HOLOCAUST ============================== */
FIG.steg = () => F.flyt(["Fordommer og hets blir vanlig", "En gruppe mister rettigheter", "Gruppen blir skilt ut og stengt inne", "Folkemord"], { farger: ["gul", "oransje", "rod", "graa"] });
FIG.lov35 = () => kilde("Jeg våknet som tysk borger og la meg som en uten rettigheter. Det sto i avisen, som om det gjaldt været.", "dagbok", "Jødisk lærer i Berlin, " + LAGET, "høsten 1935");
FIG.nabo = () => kilde("Vi så at de ble hentet. Ingen sa noe. Jeg har tenkt på det siden, at jeg kunne ha banket på hos dem dagen før og sagt det jeg visste.", "intervju", "Nabo i Oslo, " + LAGET, "om november 1942");
FIG.liste = () => kilde("Alle personer som har J i legitimasjonskortet, skal fylle ut et eget spørreskjema om eiendom og yrke.", "lov", "Forenklet fra ordre til jøder i Norge, " + LAGET, "1942");
FIG.reddet = () => kilde("Vi gikk hele natten. Han som viste oss veien, ville ikke si hva han het. Det var tryggest slik, sa han.", "brev", "Flyktning framme i Sverige, " + LAGET, "desember 1942");
FIG.kom = () => kilde("Kommentar 1: «Uenig med forslaget, og her er grunnene mine.»\nKommentar 2: «Sånne som dem er som et skadedyr.»\nKommentar 3: «Kan noen forklare hva saken gjelder?»", "post", "Kommentarfelt, " + LAGET, "2026");
samf({
  id: "sf9-holocaust", navn: "Holocaust", ikon: "🕯️", om: "Hvordan det kunne skje, hva som skjedde i Norge, og hva vi kan lære.",
  forklar: () => [
    { t: "**Holocaust** er folkemordet på Europas jøder. Nazistene og medhjelperne deres drepte rundt seks millioner jøder, og halvannen million av dem var barn. Også rom, mennesker med funksjonsnedsettelser, krigsfanger og mange andre ble forfulgt og drept." },
    { t: "**Hvem var de?** Jødene i Europa var lærere, bønder, leger, skoleelever og naboer. De hadde ikke gjort noe galt. **Antisemittisme**, hat mot jøder, var mange hundre år gammelt i Europa, og nazistene gjorde det til statens politikk.", f: F.tidslinje([[1935, "Jøder mister rettigheter", "oransje"], [1938, "Synagoger angripes", "rod"], [1942, "Skipet Donau fra Oslo", "graa"], [1945, "Leirene befris", "gronn"]]) },
    { t: "**Hvordan kunne det skje?** Det startet ikke med drap. Det startet med ord, og så kom lover, utestengelse og vold. Hvert steg ble mulig fordi det forrige var blitt vanlig.", f: FIG.steg() },
    { t: "**I Norge** bodde det rundt 2100 jøder. Høsten 1942 ble de arrestert, og det var norsk politi som utførte det meste. 26. november gikk skipet Donau fra Oslo med 529 mennesker. Til sammen ble rundt 770 sendt bort. Færre enn 40 overlevde.", f: F.flyt(["Jøder må registrere seg", "Jødiske menn blir arrestert i oktober", "Kvinner og barn blir hentet i november", "Transport til Auschwitz"], { farger: ["oransje", "rod", "rod", "graa"] }) },
    { t: "**Noen hjalp.** Over tusen jøder kom seg til Sverige, mange med hjelp fra folk som selv risikerte livet. Noen fikk varsel i siste liten. I Danmark ble de fleste jødene reddet over sundet til Sverige i 1943." },
    { t: "**Hva har vi lært?** I 1948 vedtok FN at folkemord er forbudt, uansett hva et lands ledere mener. 27. januar er internasjonal minnedag. Å forebygge handler om å si fra tidlig. **Blir du selv utsatt for hets,** eller er dette tungt å lese om, snakk med en trygg voksen. Alarmtelefonen for barn og unge er 116 111." }
  ],
  H: `1933 # Nazistene får makten # nazistene fikk makten i Tyskland
1935 # Nürnberglovene # jøder i Tyskland mistet rettighetene som borgere
1938 # Novemberpogromen # synagoger, hjem og butikker i Tyskland ble angrepet
1942 # Skipet Donau # skipet Donau gikk fra Oslo med 529 jøder om bord
1943 # Redningen i Danmark # de fleste jødene i Danmark ble fraktet i sikkerhet til Sverige
1945 # Auschwitz befris # sovjetiske soldater kom til leiren Auschwitz
1948 # Folkemord blir forbudt # FN vedtok konvensjonen mot folkemord
2012 # Politiets beklagelse # norsk politi beklaget at politifolk deltok i arrestasjonene`,
  B: `1 # antisemittisme # hat mot jøder og diskriminering av jøder # antisemittismen
1 # folkemord # handlinger som har som mål å utrydde en folkegruppe helt eller delvis # folkemordet
12 # fordom # en negativ mening om en gruppe, uten at man kjenner menneskene # fordommer|fordommen
2 # deportere # å sende mennesker bort fra landet sitt med tvang # deportasjon|deportering
2 # getto # en del av en by der en gruppe blir tvunget til å bo atskilt fra andre # gettoen|ghetto
2 # konsentrasjonsleir # en leir der mennesker blir holdt fanget uten rettssak # konsentrasjonsleirer|konsentrasjonsleiren
3 # avhumanisering # å omtale mennesker som om de ikke er mennesker # dehumanisering|umenneskeliggjøring
3 # tilskuer # en som ser at noe galt skjer, uten å gripe inn eller si fra # tilskuere|tilskueren
3 # synagoge # et jødisk gudshus # synagogen|synagoger
4 # forbrytelser mot menneskeheten # omfattende eller planmessige overgrep mot sivile, uansett hvilken gruppe de hører til # forbrytelse mot menneskeheten
4 # snublestein # en liten minnestein i fortauet utenfor der et offer bodde # snublesteiner|snublesteinen`,
  Q: `1 # Hva var holocaust? # Folkemordet på Europas jøder # En krig mellom Tyskland og USA|En avtale mellom Hitler og Stalin|Et parti i Tyskland # Rundt seks millioner jøder ble drept av nazistene og medhjelperne deres.
1 # Hva betyr antisemittisme? # Hat mot jøder # Hat mot alle nordmenn|Motstand mot krig|Frykt for sykdom # Antisemittisme er mye eldre enn nazismen, og den finnes dessverre også i dag.
1 # Hva het skipet som tok 529 jøder fra Oslo i november 1942? # Donau # Blücher ~ Det var det tyske skipet som ble senket 9. april 1940.|Bismarck|Tirpitz # Skipet gikk til Stettin. Derfra ble menneskene sendt med tog til Auschwitz, en leir i det okkuperte Polen der de fleste ble drept.
1 # Hvilken dag er den internasjonale minnedagen for ofrene for holocaust? # 27. januar # 8. mai ~ Det er den norske frigjøringsdagen.|17. mai|24. oktober ~ Det er FN-dagen. # 27. januar 1945 kom sovjetiske soldater til leiren Auschwitz.
1 # Hvilket naboland flyktet mange norske jøder til? # Sverige # Tyskland|Polen|Belgia # Sverige var nøytralt. Over tusen jøder fra Norge kom seg dit, ofte til fots og med hjelp fra andre.
1 # Hva er et folkemord? # Et forsøk på å utrydde en folkegruppe # Et vanlig slag mellom to hærer|En ulykke med mange døde|En straff etter en rettssak # Ordet ble laget i 1944. Fire år senere vedtok FN at folkemord er en forbrytelse.
1 # Hva er en fordom? # En mening om en gruppe man ikke kjenner # En lov som gjelder alle|En kunnskap man kan bevise|Et brev til myndighetene # Fordommer kan virke små, men de gjør det lettere å behandle noen urettferdig.
2 # Hvem utførte de fleste arrestasjonene av jøder i Norge? # Norsk politi # Den svenske hæren|Britiske soldater|Norske lærere # Norsk politi, statspolitiet og andre nordmenn arresterte på ordre fra okkupanten. I 2012 beklaget politiet det som skjedde.
2 # Omtrent hvor mange jøder ble deportert fra Norge? # Rundt 770 # Rundt 40|Rundt 7000|Rundt 100 000 # Det var omtrent en tredel av jødene i Norge. Færre enn 40 av de deporterte overlevde.
2 # Hvilken annen folkegruppe ble også utsatt for folkemord av nazistene? # Rom # Svensker|Italienere|Islendinger # Flere hundre tusen rom ble drept. Deres historie ble lite omtalt i mange år.
2 # Hva var en getto under andre verdenskrig? # Et avstengt område der jøder ble tvunget til å bo # Et område der tyske offiserer bodde|En skole for jødiske barn|Et sted der flyktninger fikk trygghet # I gettoene manglet det mat, plass og medisiner. Den største lå i Warszawa.
2 # Hva skjedde med de danske jødene i 1943? # De fleste ble fraktet i båt til Sverige # De fleste ble tvunget til å flytte til Norge|De ble soldater i den danske hæren|Ingen av dem ble advart # Rundt 7000 mennesker ble reddet. Mange dansker varslet, skjulte og fraktet dem.
2 # Hva gikk FN-konvensjonen fra 1948 ut på? # Folkemord er forbudt og skal straffes # Alle land skal ha samme religion|Tyskland skal betale erstatning til Norge|Krig er tillatt hvis FN får beskjed # Konvensjonen sier også at statene skal forebygge folkemord. Den ble vedtatt dagen før menneskerettighetserklæringen.
2 # Hva er en snublestein? # En minnestein utenfor der et offer bodde # En stein som markerer en grense|En gravstein for soldater|En stein fra et ødelagt gudshus # Steinene har navn og årstall. De finnes i mange byer i Europa, også i Norge.
2 # Hvem andre ble drept fordi nazistene mente at livet deres var mindre verdt? # Mennesker med funksjonsnedsettelser # Leger og sykepleiere|Eldre tyske generaler|Eiere av store fabrikker # Nazistene delte mennesker inn etter hvor mye de var «verdt». Det er et syn som bryter helt med menneskeverdet.
3 # Hvorfor er det viktig at forfølgelsen startet med lover? # Uretten så lovlig ut, og færre protesterte # Lovene ga jødene bedre vern enn før|Lovene var vedtatt av FN|Lovene gjaldt bare i Norge # At noe står i en lov, gjør det ikke riktig. Derfor finnes menneskerettigheter, som også staten må følge.
3 # Hva gjør avhumanisering farlig? # Det blir lettere å godta at andre blir skadet # Det gjør at folk får mer medfølelse|Det fører til at lover blir rettferdige|Det gjør at grupper blir bedre kjent # Når mennesker omtales som dyr, sykdom eller søppel, svekkes sperrene mot vold.
3 # Hvorfor er registrering av mennesker etter gruppe et følsomt tema? # Lister kan misbrukes hvis makten skifter hender # Lister er alltid forbudt i alle land|Lister gjør det umulig å telle innbyggere|Lister er bare farlige når de er på papir # I Norge måtte jøder fylle ut skjemaer og få en J stemplet i legitimasjonen. Det gjorde arrestasjonene lettere.
3 # Hvorfor ble færre jøder reddet i Norge enn i Danmark? # Tid, avstand, varsling og myndighetenes rolle var ulik # Danmark hadde flere politifolk enn Norge|Sverige nektet å ta imot noen fra Norge|Danmark var ikke okkupert av Tyskland # I Danmark kom aksjonen senere, varselet kom tidligere, og veien til Sverige var kort. Skylden ligger aldri hos dem som ble forfulgt.
3 # Hvorfor er vitner og dagbøker fra ofrene så viktige? # De gir mennesker navn, stemme og historie # De er de eneste kildene som finnes|De forteller hva nazistene ønsket å vise fram|De gjør at vi ikke trenger å lese dokumenter # Tallene er så store at de er vanskelige å fatte. Én persons fortelling viser hva tallene betyr.
3 # Hva mener vi med at noen var «tilskuere»? # De så at noe galt skjedde, men sa ikke fra # De jobbet i en leir|De ble selv forfulgt|De bodde i et land uten krig # Mange var redde, og noen brydde seg ikke. Når mange er stille, kan det se ut som om uretten er godtatt.
3 # Hva var nytt med rettssakene i Nürnberg etter krigen? # Ledere kunne dømmes for overgrep mot sivile # Alle tyskere ble dømt samtidig|Vitner fikk ikke lov til å forklare seg|Tapte kriger ble forbudt # Forbrytelser mot menneskeheten ble et eget punkt i tiltalen. Det har fått betydning for senere domstoler.
4 # Hva viser kilden om hvordan uretten ble innført? # Den kom gjennom lover og ble omtalt som noe vanlig # Den kom overraskende gjennom en krig|Den ble holdt hemmelig for alle|Den ble stanset av avisene # Læreren sammenligner meldingen med været. Det viser hvor hverdagslig uretten ble presentert. # Hva sammenligner læreren meldingen med? # lov35
4 # Hva er den viktigste refleksjonen i kilden? # At det kan bety noe å handle før det er for sent # At naboene ikke hadde noe med saken å gjøre|At det ikke fantes noen måte å hjelpe på|At de som ble hentet, burde ha gjort noe annet # Naboen ser tilbake på sitt eget ansvar. Ansvaret for overgrepet ligger likevel hos dem som ga og utførte ordrene. # Hvem sitt ansvar snakker personen om? # nabo
4 # Hvordan gjorde ordrer som denne senere overgrep mulige? # Myndighetene fikk navn, adresser og eiendom samlet # Jødene fikk bedre oversikt over rettighetene sine|Politiet fikk mindre å gjøre|Avisene fikk vite hva som foregikk # Registreringen ble brukt både til å arrestere mennesker og til å ta eiendommen deres. # Hva kan en slik liste brukes til? # liste
4 # Hvorfor ville ikke hjelperen si navnet sitt? # Flyktningene kunne da ikke røpe ham hvis de ble tatt # Han ville ikke at de skulle takke ham|Han var redd de skulle kreve penger|Han hadde glemt å presentere seg # Å hjelpe jøder på flukt kunne straffes svært hardt. Hemmelighold beskyttet begge parter. # Hva skjer hvis noen blir tatt og avhørt? # reddet
4 # Hvordan henger holocaust og menneskerettighetserklæringen sammen? # Overgrepene viste at staten selv kan være den som truer # Erklæringen ble skrevet for å starte holocaust|Erklæringen gjelder bare for folk i Tyskland|Det er ingen forbindelse, for de kom i ulike århundrer # Etter krigen ville landene slå fast at alle har rettigheter som ingen regjering kan ta bort.
4 # I 1942 var antisemittisme ikke nytt i Europa. Hva var nytt med nazistenes politikk? # En moderne stat brukte lover, tog og kontorer til folkemord # For første gang fantes det fordommer mot jøder|Jøder fikk stemmerett i alle land|Det var første gang noen protesterte mot jødehat # Tusenvis av vanlige yrkesfolk utførte hver sin lille del. Derfor er ansvar et viktig tema når vi studerer holocaust.
4 # Hva er den beste grunnen til å lære også om dem som hjalp? # Det viser at andre valg var mulige # Det viser at uretten egentlig ikke var så stor|Det gjør at vi slipper å snakke om ofrene|Det viser at hjelp alltid var lett å gi # Hjelperne var ofte vanlige folk. Fortellingene om dem må likevel ikke skygge for det som skjedde med ofrene.
5 # Hvilken kommentar er et faresignal, og hvorfor? # Kommentar 2, for den omtaler mennesker som dyr # Kommentar 1, for den er uenig i et forslag|Kommentar 3, for den stiller et spørsmål|Ingen av dem, for alle er bare ord # Uenighet og spørsmål hører til en god debatt. Avhumanisering er et kjent steg på veien mot forfølgelse. # Hvilken av dem handler om mennesker og ikke om en sak? # kom
5 # Hvilket tiltak virker TIDLIGST for å forebygge folkemord? # Å si fra når hets og stempling blir vanlig # Å stille de ansvarlige for retten etterpå|Å bygge minnesmerker over ofrene|Å sende soldater når drapene har startet # Alle tiltakene er viktige, men de kommer på ulike steg. Folkemord starter med ord og utestengelse. # Hvilket steg kommer først?
5 # I et land må én folkegruppe bære eget merke på klærne. Myndighetene sier at det er for «trygghet». Hva er den beste vurderingen? # Det er et alvorlig faresignal som bør møte protester # Det er greit så lenge ingen er blitt skadet|Det er rimelig hvis flertallet har stemt for det|Det er en intern sak som andre ikke bør mene noe om # Å skille ut en gruppe er et kjent steg mot forfølgelse. Menneskerettighetene gjelder også når et flertall er imot dem.
5 # Noen på nettet deler innhold som benekter at holocaust skjedde. Hva er den beste måten å møte det på? # Vise til dokumenter og vitner, og rapportere innlegget # Dele innlegget videre med mange utropstegn|Svare at begge sider kan ha rett|Lete til du finner en nettside som sier det samme # Holocaust er en av de best dokumenterte hendelsene i historien. Benektelse er ikke et syn på linje med andre, og slikt innhold bør ikke spres.
5 # En elev får høre nedsettende ord om religionen sin hver dag. Flere i klassen ser det. Hva er mest til hjelp? # At noen sier fra, og at en voksen får vite det # At eleven skjuler religionen sin for de andre|At alle later som ingenting til det går over|At de andre finner på noe nedsettende tilbake # Ansvaret ligger aldri hos den som blir utsatt. Tilskuere kan gjøre en stor forskjell ved å støtte og si fra. Trenger du noen å snakke med, kan du ringe Alarmtelefonen 116 111.
5 # Hvorfor er forklaringen «Hitler var gal» for enkel? # Den hopper over alle som støttet, utførte eller tidde # Den er for lang til å stå i en lærebok|Den gjør at Hitler får for mye av æren|Den passer bare på det som skjedde i Norge # Folkemordet krevde tusenvis av medhjelpere og mange som lot være å protestere. Det er der vi kan lære noe om forebygging.
5 # Hvilken bruk av historien om holocaust er mest respektfull? # Å la ofrenes egne fortellinger få plass # Å bruke bilder av ofre i en morsom video|Å sammenligne en streng lærer med nazister|Å lage en konkurranse om hvem som led mest # Lettvinte sammenligninger gjør det som skjedde, mindre. Ofrene var mennesker med navn, familie og framtidsplaner.`,
  P: `1 # Rundt seks millioner jøder ble drept i holocaust. # Holocaust er et annet ord for hele andre verdenskrig.
1 # Holocaust startet med hets, lover og utestengelse. # Holocaust kom helt uten forvarsel i 1945.
2 # Norsk politi deltok i arrestasjonene av jøder i Norge. # Bare tyske soldater deltok i arrestasjonene av jøder i Norge.
2 # Også rom ble utsatt for folkemord. # Ingen andre enn jøder ble forfulgt av nazistene.
2 # Mange norske jøder kom seg til Sverige med hjelp fra andre. # Sverige var okkupert og kunne ikke ta imot noen fra Norge.
3 # Antisemittisme fantes lenge før nazismen. # Antisemittisme var noe nazistene fant på i 1933.
3 # Vanlige yrkesgrupper utførte deler av forfølgelsen. # Bare noen få ledere visste om forfølgelsen.
3 # Menneskerettighetene skal verne folk også mot sin egen stat. # Menneskerettighetene gjelder bare når staten har godkjent dem for hver gruppe.
4 # Folkemord ble definert som en forbrytelse i en FN-avtale i 1948. # Folkemord var forbudt i en FN-avtale allerede i 1914.
4 # Politiet i Norge har beklaget at politifolk deltok i arrestasjonene. # Politiet i Norge har aldri sagt noe om arrestasjonene i 1942.
5 # Det har skjedd folkemord også etter 1945, blant annet i Rwanda i 1994. # Etter 1948 har det ikke skjedd flere folkemord.
5 # Folkemord kan forebygges ved å reagere på tidlige faresignaler. # Folkemord kan bare stanses når det alt er over.`,
  R: `23 # Sett stegene i rekkefølge, slik de ofte har kommet før et folkemord. # En gruppe blir omtalt som et problem|Gruppen mister rettigheter i lovene|Gruppen må flytte eller blir stengt inne|Gruppen blir utsatt for drap # Slik var det i holocaust. Men utviklingen kan stanses på hvert eneste steg.
3 # Sett hendelsene i Norge i rekkefølge. # Norge blir okkupert|Jøder får stemplet J i legitimasjonen|Jødiske menn blir arrestert|Skipet Donau går fra Oslo|Krigen slutter, og bare noen få vender hjem # April 1940, tidlig i 1942, oktober 1942, november 1942 og mai 1945.
45 # Sett det som skjedde etterpå, i rekkefølge. # Leirene blir befridd|Ledere blir stilt for retten i Nürnberg|FN forbyr folkemord|27. januar blir internasjonal minnedag|Norsk politi beklager sin rolle # 1945, 1945–1946, 1948, 2005 og 2012.`,
  Y: `1 # Holocaust var folkemordet på Europas [jøder|konger|soldater]. Hat mot jøder kalles [antisemittisme|imperialisme|nasjonalisme]. # Rundt seks millioner jøder ble drept.
2 # Høsten 1942 ble jøder i Norge arrestert av [norsk|svensk|britisk] politi. Mange andre flyktet til [Sverige|Polen|Tyskland]. # Over tusen kom seg i sikkerhet.
3 # Når mennesker blir omtalt som skadedyr eller sykdom, kaller vi det [avhumanisering|integrering|demokrati]. Det gjør det [lettere|vanskeligere|umulig] å godta vold. # Derfor er det viktig å reagere på slikt språk.
4 # Etter krigen slo FN fast at rettighetene gjelder [alle|flertallet|soldater], og at en stat ikke kan forsvare seg med at overgrepene var [lovlige|dyre|gamle] i eget land. # Dette er en viktig arv etter Nürnberg og 1948.`,
  M: `34 # Trykk på setningene som er faresignaler. Teksten er laget for oppgaven. # Kommunen skal bygge en ny skole.|*Den gruppen er som en sykdom i landet vårt.|Mange er uenige om hvor skolen skal ligge.|*De bør ikke ha de samme rettighetene som oss.|Saken skal opp i kommunestyret på torsdag. # Uenighet om en sak er vanlig i et demokrati. Å gjøre mennesker til en sykdom, eller ville ta fra dem rettigheter, er noe helt annet.`,
  S: [
    { g: "345", sp: "Kan dette gjøre veien til forfølgelse kortere, eller hjelper det å stanse den?", sp1: "Kan dette gjøre veien til forfølgelse kortere, eller stanse den?", k: ["Faresignal", "Verner mennesker"], hint: "Hvem får mer makt, og hvem får mindre?", t: `0 # En gruppe blir kalt «skadedyr» # Dette er avhumanisering
0 # Avisene får ikke lenger skrive fritt # Da blir det vanskelig å avsløre urett
0 # En gruppe må registrere seg særskilt # Slike lister har vært brukt til forfølgelse
0 # En hel gruppe får skylden for en krise # Gruppen blir en syndebukk
0 # Lover gir noen grupper færre rettigheter # Forskjell i loven gjør uretten offisiell
0 # Folk tier fordi de tror de er alene om å reagere # Taushet kan bli tolket som støtte
1 # Domstolene kan si nei til regjeringen # Uavhengige domstoler verner den enkelte
1 # Skoleelever lærer om holocaust # Kunnskap gjør det lettere å kjenne igjen faresignaler
1 # Folk sier fra når noen blir hetset # Tidlig motstand gjør hets mindre vanlig
1 # Internasjonale domstoler kan dømme ledere # Det gjør at ledere kan stilles til ansvar
1 # Naboer med ulik bakgrunn kjenner hverandre # Det er vanskeligere å tro på fordommer om folk man kjenner
1 # Menneskerettighetene står i loven # Da kan den enkelte kreve dem i retten` },
    { g: "12", sp: "Hører dette til tiden før krigen, under krigen eller etter krigen?", sp1: "Når skjedde dette?", k: ["Før krigen", "Under krigen", "Etter krigen"], t: `0 # Nürnberglovene tar rettigheter fra jøder # Lovene kom i 1935
0 # Synagoger blir angrepet i november 1938 # Det var under ett år før krigen
0 # Nazistene får makten i Tyskland # Det skjedde i 1933
1 # Jødene i Norge blir arrestert # Det skjedde høsten 1942
1 # Skipet Donau går fra Oslo # Det var 26. november 1942
1 # Danske jøder blir reddet til Sverige # Det var i oktober 1943
2 # FN forbyr folkemord # Det skjedde i 1948
2 # De første snublesteinene blir lagt ned # Prosjektet startet på 1990-tallet
2 # Norsk politi beklager # Det skjedde i 2012` }
  ]
});
}
