/* Samfunnsfag 10. trinn, del 2: makt, debatt, klima, bærekraft, levekår, arbeid, teknologi, grenser, statistikk, kilder og drøfting. Planen står i plan/samfunn-10.js. */
{
/* ---------- Hjelpere (de samme står i samfunn-10.js og samfunn-10b.js) ----------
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
  ferdighet({ fag: "samfunn", trinn: 10, kap: "Samfunnsfag", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), LAGET = "laget for oppgaven";
const KART = "Kartet viser dagens grenser.";
// Trykk på ett av stedene på kartet: liste = [[sted, spørsmål, forklaring], …], P = plassen til stedene som ikke står i STEDENE
const stedK = (kart, P, liste, mer = {}) => r => { const [s, sp, los] = r.av(liste); return { type: "kart", kart, punkt: P.map(p => Array.isArray(p) ? p.slice(0, 3) : STED(p).slice(0, 3)), svar: s, sp, losning: los, hint: "Tenk på hvor i landet eller verden stedet ligger, og hva som er rundt.", ...mer }; };
// Tegnforklaring under et kart eller diagram: tegnfork([["rod", "1960"], …])
const tegnfork = l => `<div style="display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-size:15px;margin-top:6px">${l.map(([f, t]) => `<span style="white-space:nowrap">${f ? `<i style="display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:6px;vertical-align:-2px;background:${FARGE[f]};border:1px solid var(--kant)"></i>` : ""}${escT(t)}</span>`).join("")}</div>`;
// Trykk på landet: liste = [[kart, svar, spørsmål, forklaring, mer], …]
const landK = (liste, etter = "") => r => { const [kart, svar, sp, los, mer] = r.av(liste); return { type: "kart", kart, svar, sp, losning: los + (etter && " " + etter), hint: "Tenk på hvilken del av kartet det er, og hva som ligger rundt.", ...mer }; };

/* ============================== HVEM HAR MAKT? ============================== */
FIG.makt = () => spalter([["Politisk makt", "bla", ["Lover og budsjetter", "Stortinget, regjeringen, kommunen"]], ["Økonomisk makt", "gronn", ["Penger og arbeidsplasser", "Firmaer, banker, rike eiere"]], ["Makt over ord og ideer", "lilla", ["Hva vi snakker om og tror", "Medier, plattformer, kjendiser"]], ["Makt i fellesskap", "oransje", ["Mange som står sammen", "Fagforeninger, bevegelser, velgere"]]]);
FIG.sak = () => F.flyt(["Beboere vil ha et rolig sentrum", "De danner en gruppe og skriver til avisen", "Butikkene er redde for å miste kunder", "Politikerne hører begge sider", "Kommunestyret bestemmer"], { farger: ["oransje", "oransje", "gronn", "bla", "bla"] });
FIG.m1 = () => kilde("Hvis avgiften øker, må vi legge ned fabrikken. Da mister 200 familier inntekten sin.", "avis", "Direktør i industrifirma, " + LAGET);
FIG.m2 = () => kilde("Elva er drikkevannet vårt. Firmaet har råd til å rense utslippene, men velger å la være.", "avis", "Leder i miljøorganisasjon, " + LAGET);
FIG.m3 = () => kilde("Vi godtar ikke at jobbene brukes som trussel. Medlemmene våre vil ha både arbeid og rent vann.", "avis", "Tillitsvalgt i fagforening, " + LAGET);
FIG.m4 = () => F.kilde("Jeg elsker denne nye drikken! Gir energi hele dagen. #reklame", { slag: "post", hvem: "Influenser med 400 000 følgere, " + LAGET });
FIG.m5 = () => F.kilde("Møte i går: statsråden og direktøren i et kraftselskap. Tema: ny avgift. Varighet: 45 minutter.", { slag: "nett", tittel: "Åpen møtekalender", hvem: "Departementet, " + LAGET });
samf({
  id: "sf10-makt", navn: "Hvem har makt?", ikon: "⚙️", om: "Politikere, penger, medier, organisasjoner og vanlige folk. Hvem påvirker, og hvordan begrunner de det?",
  forklar: () => [
    { t: "**Makt** er å kunne få gjennom det man vil, også når andre er imot. Stortinget kan vedta lover, men andre har også makt. Et stort firma kan flytte arbeidsplasser. En avis kan sette en sak på dagsordenen.", f: FIG.makt() },
    { t: "**Synlig og usynlig makt:** Noen ganger ser vi hvem som bestemmer. Andre ganger ligger makten i hva vi *ikke* snakker om, eller i hva som regnes som normalt. Den som bestemmer hva møtet skal handle om, har mye makt før noen har sagt et ord." },
    { t: "**Aktører** er de som er med og påvirker en sak. Se alltid etter *interessen*: Hva har de å vinne eller tape? En aktør sier sjelden bare hva den selv tjener på. Den viser gjerne til fellesskapet: arbeidsplasser, miljø, frihet eller trygghet.", f: FIG.sak() },
    { t: "**Eksempel:** «Avgiften truer 200 arbeidsplasser», sier direktøren. Det kan være sant, og samtidig sparer firmaet penger på å slippe. Et argument blir ikke galt fordi noen har en interesse, men du bør sjekke det ekstra nøye.", f: FIG.m1() },
    { t: "**Makt må kontrolleres.** I Norge er den delt mellom Stortinget, regjeringen og domstolene. Pressen graver, Sivilombudet hjelper folk som er behandlet feil av det offentlige, og alle kan be om *innsyn* i offentlige dokumenter.", f: spalter([["Stortinget", "bla", ["Lager lover"]], ["Regjeringen", "gronn", ["Styrer etter lovene"]], ["Domstolene", "lilla", ["Dømmer etter lovene"]], ["Pressen", "oransje", ["Kontrollerer og avslører"]]]) },
    { t: "**Pass på:** Det er lett å tro at «noen få bestemmer alt i skjul». Som regel er makten spredt, og mange aktører drar i hver sin retning. Spør heller: Hvem påvirket akkurat denne saken, og hvordan vet vi det?" }
  ],
  H: `1814 # Maktfordeling # Grunnloven delte makten mellom tre statsmakter
1884 # Stortinget styrkes # regjeringen ble avhengig av tillit på Stortinget
1899 # Arbeiderne samler seg # Landsorganisasjonen (LO) ble stiftet
1935 # Hovedavtalen # arbeidere og arbeidsgivere ble enige om spilleregler i arbeidslivet
1962 # Sivilombudet # Norge fikk et ombud som hjelper folk mot urett fra det offentlige
2006 # Offentlighetsloven # Norge fikk en ny lov om innsyn i offentlige dokumenter`,
  B: `1 # makt # å kunne få gjennom det man vil, også når andre er imot # makten|makta
1 # aktør # en person, gruppe eller organisasjon som påvirker en sak # aktører|aktøren
1 # interesse # det noen har å vinne eller tape i en sak # interesser|interessen
2 # lobbyvirksomhet # å prøve å påvirke politikere direkte for å få gjennom en sak # lobbyisme|lobbying|lobby
2 # dagsorden # de sakene folk og politikere snakker om nå # dagsordenen
2 # interesseorganisasjon # en organisasjon som arbeider for det medlemmene har felles # interesseorganisasjoner
3 # innsyn # retten til å se dokumenter hos det offentlige # innsynsrett
3 # varsler # en som sier fra om noe ulovlig eller farlig på arbeidsplassen # varslere|varsleren
3 # inhabil # å ikke kunne behandle en sak fordi man selv eller noen nære har en interesse i den # inhabilitet
4 # maktfordeling # at makten er delt mellom flere, slik at de kan kontrollere hverandre # maktfordelingen|maktdeling
4 # legitimitet # at folk godtar at noen har rett til å bestemme # legitim|legitimiteten`,
  Q: `1 # Hvem vedtar lover i Norge? # Stortinget # Pressen|Domstolene|Fagforeningene # Regjeringen foreslår de fleste lovene, men det er Stortinget som vedtar dem.
1 # Hva gjør domstolene? # Dømmer etter lovene # Lager nye lover|Styrer departementene|Deler ut stipend # Dommerne skal være uavhengige. Ingen politiker kan bestemme hva dommen skal bli.
1 # Hvorfor blir pressen kalt «den fjerde statsmakt»? # Den kontrollerer dem som har makt # Den eies av staten|Den kan vedta fire lover i året|Den har fjerdeparten av plassene på Stortinget # Pressen er ikke en ekte statsmakt, men den kan avsløre feil og misbruk.
1 # Hvem er en aktør i en sak om ny vei gjennom en skog? # Naboene ved skogen|Turlaget|Firmaet som skal bygge # En tilfeldig turist i et annet land|En forfatter som døde i 1900 # Aktører er de som påvirker saken eller blir påvirket av den.
1 # Hva kan gi en influenser makt? # At mange følger med på det hun sier # At hun er valgt av folket|At hun kan skrive ut bøter|At hun er medlem av regjeringen # Makt handler ikke bare om stillinger. Den som får andres oppmerksomhet, kan påvirke vaner og meninger.
1 # Hva er en interesseorganisasjon? # En gruppe som arbeider for medlemmenes felles sak # Et firma som tjener penger på reklame|En avdeling i politiet|Et parti som er representert på Stortinget # Eksempler er fagforeninger, elevorganisasjoner, bondeorganisasjoner og miljøorganisasjoner.
2 # Hva er lobbyvirksomhet? # Å påvirke politikere direkte # Å stemme ved valg|Å sitte i en domstol|Å arbeide i resepsjonen på et hotell # Både firmaer, organisasjoner og kommuner gjør dette. Det er lov, men mange vil vite hvem som møter hvem.
2 # Hva betyr det at en politiker er inhabil? # Hun er for nær saken til å avgjøre den # Hun har glemt å lese dokumentene i saken|Hun er uenig med flertallet|Hun er ny i jobben # Hvis kommunen skal kjøpe tomten til broren hennes, må andre ta avgjørelsen.
2 # Hvilken makt har en fagforening? # Den kan forhandle og streike # Den kan vedta lover|Den kan dømme folk til fengsel|Den kan velge statsminister # Mange medlemmer gir tyngde. En ansatt alene har mye mindre å stille opp med.
2 # Hva kan du be om hvis du vil se et brev kommunen har mottatt om skolen din? # Innsyn # Veto|Mistillit|Streik # Hovedregelen er at offentlige dokumenter er åpne for alle. Opplysninger om enkeltpersoner kan likevel være unntatt.
2 # Hva gjør Sivilombudet? # Undersøker klager på det offentlige # Leder forhandlingene om lønn|Bestemmer hvem som får opptre på TV|Lager reklame for staten # Ombudet er valgt av Stortinget og kan si at en etat har gjort feil.
2 # Hva vil det si å «sette dagsordenen»? # Å få andre til å snakke om en bestemt sak # Å bestemme når møtene på Stortinget skal starte|Å avlyse et møte|Å skrive kalender for regjeringen # Medier, aksjoner og hendelser kan gjøre at en sak plutselig blir viktig for politikerne.
2 # Hva kaller vi en ansatt som sier fra om farlige forhold på arbeidsplassen? # En varsler # En lobbyist|En aksjonær|En statsråd # Loven gir varslere vern, slik at de ikke skal straffes for å si fra.
3 # Hvorfor er makten delt mellom flere i et demokrati? # Slik at ingen kan misbruke den uten å bli stanset # Slik at vedtakene kan bli tatt så raskt som mulig|Slik at flest mulig får høy lønn|Slik at domstolene slipper å arbeide # Ideen er gammel. Når flere kontrollerer hverandre, er det vanskeligere å ta all makt.
3 # Hvorfor sier aktører ofte at saken deres er bra for alle? # Da får de lettere støtte fra andre # De må si det, ellers bryter de loven|Fordi det alltid er sant|Fordi de ikke har egne interesser # Det kan være sant at mange tjener på saken. Men spør også hvem som taper på den.
3 # Hvorfor har store plattformselskaper makt over samfunnsdebatten? # De bestemmer hva som blir vist til hvem # De eier alle avisene i Norge|De har egne plasser på Stortinget|De skriver innleggene for brukerne # Reglene og algoritmene deres påvirker hva millioner av mennesker ser. Selskapene er ikke valgt av noen.
3 # Hvorfor er åpenhet viktig når firmaer møter politikere? # Folk kan se hvem som har fått påvirke # Møtene blir kortere og billigere|Politikerne slipper å ta avgjørelser selv|Firmaene får alltid nei # Lobbyvirksomhet kan gi politikerne nyttig kunnskap. Problemet oppstår når den skjer i skjul, eller når bare de rike slipper til.
3 # Hvordan kan vanlige folk ha makt uten å sitte på Stortinget? # Ved å gå sammen og gjøre saken synlig # Ved å nekte andre å stemme|Ved å vente til politikerne spør dem|Ved å bryte seg inn på møter # Velgere, medlemmer og forbrukere har makt når de er mange. Historien har flere eksempler.
3 # Hva er forskjellen på makt og legitim makt? # Legitim makt blir godtatt fordi den følger regler folk er enige i # Legitim makt er makt som er tatt med våpen og holdt i lang tid|Legitim makt finnes bare i diktaturer|Legitim makt tilhører dem som eier mest # En regjering etter frie valg har legitimitet. En gruppe som har tatt makten med våpen, har det ikke.
4 # Hva er interessen til denne aktøren? # Å slippe høyere utgifter # Å få renere vann i elva|Å bli valgt til ordfører|Å få færre ansatte # Direktøren viser til familiene, og det kan være ekte omtanke. Men firmaet sparer også penger på å slippe avgiften. # Hva koster avgiften, og hvem må betale? # m1
4 # Hvordan begrunner denne aktøren standpunktet sitt? # Med helse og at firmaet har råd # Med at fabrikken gir mange jobber|Med at avgiften er for høy|Med at naboene ikke bryr seg # Lederen viser til drikkevannet og mener at utslippene kan renses. Om firmaet har råd, bør du sjekke i regnskapet. # Hvilke to grunner nevnes? # m2
4 # Hvorfor er denne uttalelsen interessant i konflikten? # Fagforeningen støtter verken direktøren eller nedleggelse # Den sier at fabrikken må stenges straks|Den er skrevet av firmaet selv|Den viser at de ansatte er likegyldige til miljøet # Man skulle kanskje tro at de ansatte sto på firmaets side. Aktører kan ha flere interesser samtidig. # Hva vil medlemmene ha? # m3
4 # Hvilken aktør har tatt beslutningen til slutt i figuren? # Kommunestyret # Butikkene|Avisen|Beboerne # De andre påvirket, men bare de folkevalgte kan vedta det. Det er forskjell på innflytelse og myndighet. # Se på siste ledd. # sak
4 # Hvem har trolig betalt for at denne teksten ble skrevet? # Firmaet som selger drikken # Følgerne til influenseren|Helsemyndighetene|En avis # Merket «reklame» viser det. Reklame skal merkes, men mange leser fort forbi merket. # Se på det siste ordet. # m4
4 # Hva kan en journalist bruke denne kilden til? # Finne ut hvem som har fått snakke med statsråden # Bevise at statsråden har fått penger|Finne ut hva de ble enige om|Vise at avgiften er riktig # Kilden sier at møtet fant sted, men ikke hva som ble sagt. Den gir et godt utgangspunkt for flere spørsmål. # Hva står det, og hva står det ikke? # m5
4 # En gruppe elever klager på at kantinen er dyr, men saken kommer aldri opp i møtene. Hva slags makt er dette et eksempel på? # Makten til å bestemme hva som blir tatt opp # Makten til å dømme folk etter loven|Makten til å streike sammen med andre|Makten til å skrive ut skatt # Å holde en sak utenfor møtet kan være like virkningsfullt som å stemme nei.
5 # En kommune skal bestemme om et kjøpesenter kan bygges på dyrket jord. Hvem vil trolig bruke argumentet «Vi må kunne dyrke egen mat»? # Bondeorganisasjonen # Utbyggeren|Butikkjeden som vil leie lokaler|Reklamebyrået # Interessen er å ta vare på jorda. Argumentet viser også til beredskap for hele landet.
5 # Et firma betaler en forsker for å undersøke firmaets egen medisin. Hva er det viktigste å gjøre? # Opplyse om pengene og la andre kontrollere funnene # Kaste undersøkelsen uten å lese den|Stole på den, siden en forsker har skrevet den|Holde pengene hemmelig for å unngå bråk # At noen har betalt, gjør ikke resultatet galt. Men leseren må få vite det for å kunne vurdere det.
5 # En rik person kjøper den eneste avisen i byen. Hva er den største faren for demokratiet? # Færre kritiske saker om eieren og vennene hans # Avisen skriver mindre om sport og vær enn før|Avisen blir dyrere å abonnere på|Byen får flere journalister # Derfor har Norge regler om at redaktøren skal være fri til å bestemme innholdet, også mot eierens vilje.
5 # Kommunedirektøren, avisen, idrettslaget og et byggefirma er uenige om en ny hall. Hva er det beste spørsmålet for å finne ut hvem som hadde mest makt? # Hvem fikk endret vedtaket, og hvordan? # Hvem hadde den fineste presentasjonen?|Hvem snakket høyest på møtet?|Hvem har bodd lengst i kommunen? # Makt måles best i hva som faktisk ble endret. Se på forslaget før og etter.
5 # «Politikerne bestemmer ingenting, det er de rike som styrer alt.» Hva er en rimelig vurdering? # Penger gir makt, men valg og lover setter grenser # Utsagnet er bevist og trenger ingen kilder|Penger har aldri betydning i politikken|Rike har ikke lov til å mene noe om politikk # Sterke påstander med «alt» og «ingenting» passer sjelden med virkeligheten. Undersøk enkeltsaker.`,
  P: `1 # En avis kan ha makt selv om den ikke kan vedta lover. # Bare politikere kan ha makt.
1 # Domstolene i Norge er uavhengige. # Statsministeren bestemmer dommene i Norge.
2 # Lobbyvirksomhet er lov i Norge. # All kontakt mellom firmaer og politikere er forbudt.
2 # Alle kan be om innsyn i offentlige dokumenter. # Bare journalister kan be om innsyn i offentlige dokumenter.
3 # Et argument kan være godt selv om den som sier det, har en interesse. # Et argument er alltid galt når den som sier det, tjener på det.
3 # Mange som samarbeider, kan få makt uten å ha penger. # Uten penger er det umulig å ha innflytelse.
4 # Å bestemme hva som skal diskuteres, er en form for makt. # Bare den som stemmer til slutt, har makt.
4 # Åpenhet gjør det lettere å oppdage misbruk av makt. # Hemmelighold er den beste kontrollen med makt.
5 # Ulike aktører kan ha mest makt i ulike saker. # Den som har makt i én sak, har det i alle saker.`,
  R: `23 # Sett stegene i rekkefølge når en ny lov blir til. # Noen tar opp et problem|Regjeringen lager et utkast|Folk og organisasjoner får si hva de mener|Stortinget vedtar loven|Domstolene bruker loven i saker # Når organisasjoner og folk får uttale seg, heter det høring.
34 # Sett stegene i rekkefølge når pressen avslører misbruk av makt. # En varsler tar kontakt|Journalisten sjekker opplysningene|Den som blir kritisert, får svare|Saken blir publisert|Politikerne krever endringer # Å la den som får kritikk, svare samtidig, er en del av presseetikken.
45 # Sett stegene i rekkefølge når du skal kartlegge makt i en sak. # Finne ut hvem som er aktører|Finne interessen til hver aktør|Se hvilke midler de bruker|Vurdere hvem som fikk gjennomslag # Slik unngår du å gjette på forhånd hvem som bestemmer.`,
  A: `123 # Koble aktøren til den viktigste kilden til makt. # Stortinget = Kan vedta lover|Fagforeningen = Kan streike med mange medlemmer|Avisen = Kan avsløre og nå mange lesere|Storbedriften = Har penger og arbeidsplasser|Velgerne = Kan bytte ut de folkevalgte
345 # Koble argumentet til den som trolig bruker det. Saken er en ny vindpark. # «Vi trenger mer ren strøm» = Energiselskapet|«Fuglene mister hekkeplassene» = Fugleforeningen|«Støyen ødelegger nattesøvnen» = Naboene|«Kommunen får inntekter til skolen» = Ordføreren|«Beitet blir ødelagt» = Reindriftsutøveren`,
  Y: `12 # Stortinget har den [lovgivende|dømmende|utøvende] makten. Domstolene har den [dømmende|lovgivende|utøvende] makten. # Regjeringen har den utøvende makten.
2 # En politiker som skal avgjøre en sak om sitt eget firma, er [inhabil|legitim|lovgivende] og må [gå fra saken|stemme to ganger|holde det skjult]. # Slik kan folk stole på at vedtakene er rettferdige.
3 # Å møte politikere for å påvirke dem kalles [lobbyvirksomhet|varsling|mistillit]. Det er lov, men bør skje i [åpenhet|skjul|utlandet]. # Da kan velgerne se hvem som har fått komme til orde.
45 # Makt som folk godtar fordi den følger felles regler, er [legitim|inhabil|usynlig]. I et demokrati kommer den fra [frie valg|arv|rikdom]. # Derfor er det så alvorlig når noen jukser med valg.`,
  M: `34 # Trykk på setningene der noen viser til FELLESSKAPETS beste, ikke bare sitt eget. # Vi krever høyere fortjeneste til eierne.|*Hallen gir ungdommen et sted å være.|Jeg vil ha utsikten min i fred.|*Rent vann er viktig for hele bygda.|Firmaet mitt trenger denne kontrakten. # Begge typer grunner kan være ærlige. Men argumenter om fellesskapet overbeviser gjerne flere.`,
  S: [
    { g: "123", sp: "Hvilken statsmakt gjør dette?", sp1: "Hvilken statsmakt gjør dette?", k: ["Lovgivende", "Utøvende", "Dømmende"], hint: "Stortinget lager lover, regjeringen styrer, og domstolene dømmer.", t: `0 # Vedtar en ny skolelov # Stortinget vedtar lover
0 # Bestemmer statsbudsjettet # Stortinget har siste ord om pengene
0 # Endrer straffeloven # Bare Stortinget kan endre lover
0 # Stiller spørsmål til statsråden i spørretimen # Stortinget kontrollerer regjeringen
1 # Leder arbeidet i departementene # Statsrådene hører til regjeringen
1 # Foreslår et nytt budsjett om høsten # Regjeringen lager forslaget
1 # Har ansvaret for politiet og Forsvaret # Begge ligger under departementene
1 # Forhandler med andre land # Regjeringen styrer utenrikspolitikken
2 # Avgjør om en tiltalt er skyldig # Det gjør dommerne i retten
2 # Bestemmer i en krangel om en arv # Domstolene behandler også slike saker
2 # Vurderer om en lov er i strid med Grunnloven # Det siste ordet har Høyesterett` },
    { g: "345", sp: "Hva slags makt er dette først og fremst?", sp1: "Hva slags makt er dette?", k: ["Politisk", "Økonomisk", "Over ord og ideer"], hint: "Handler det om vedtak, om penger eller om hva folk tenker?", t: `0 # Kommunestyret vedtar å stenge en gate # Vedtak av folkevalgte er politisk makt
0 # Stortinget øker straffen for hets # Det krever en lovendring
0 # Regjeringen sier nei til en utbygging # Avgjørelsen er politisk
1 # Et firma truer med å flytte 500 jobber # Arbeidsplasser gir økonomisk makt
1 # En bank nekter lån til en gruveutbygging # Penger avgjør om planen blir noe av
1 # Kunder slutter å kjøpe en vare # Forbrukere har makt når de er mange
1 # En rik eier truer med å trekke pengene ut av klubben # Den som betaler, kan stille krav
2 # En dokumentar gjør at alle snakker om søvn # Filmen setter en sak på dagsordenen
2 # En algoritme løfter fram sinte innlegg # Den påvirker hva folk ser og tenker på
2 # En artist gjør det kult å kjøpe brukt # Forbilder kan endre vaner
2 # En avis velger hva som skal stå på forsiden # Valget påvirker hva folk synes er viktig` }
  ],
  rask: `Lager lover # Stortinget # Regjeringen|Domstolene|Pressen
Dømmer i retten # Domstolene # Stortinget|Regjeringen|Pressen
Utøvende makt # Regjeringen # Stortinget|Domstolene|Pressen
Den fjerde statsmakt # Pressen # Kongen|Kirken|Hæren
Påvirke politikere direkte # Lobbyvirksomhet # Boikott|Veto|Varsling
For nær saken # Inhabil # Legitim|Radikal|Nøytral
Se offentlige brev # Innsyn # Veto|Mandat|Høring
Sier fra på jobben # Varsler # Lobbyist|Velger|Statsråd
Kan streike # Fagforening # Domstol|Storting|Avis
Det noen vil vinne # Interesse # Innsyn|Dom|Straff`
});

/* ============================== SAMFUNNSDEBATTEN PÅ NETT ============================== */
FIG.d1 = () => F.kilde("Forslaget om senere skolestart er feil. Forskning tyder riktignok på at unge sover for lite, men bussene og foreldrenes jobb må også gå opp. Kan vi prøve det på én skole først?", { slag: "post", hvem: "Innlegg i en debattgruppe, " + LAGET });
FIG.d2 = () => F.kilde("Sier du nei til senere skolestart? Da hater du vel ungdom.", { slag: "post", hvem: "Svar i samme gruppe, " + LAGET });
FIG.d3 = () => F.kilde("For en typisk kommentar fra en som ikke engang kan stave.", { slag: "post", hvem: "Svar i samme gruppe, " + LAGET });
FIG.d4 = () => F.kilde("DELES NÅ FØR DET BLIR FJERNET!!! De vil ta fra oss friminuttene! Alle sier det!", { slag: "post", hvem: "Anonym konto, " + LAGET });
FIG.d5 = () => F.kilde("93 % vil ha lengre sommerferie! 214 har stemt på nettsiden vår.", { slag: "nett", tittel: "Dagens spørsmål", hvem: "Avstemning på et nettsted, " + LAGET });
FIG.spiral = () => F.flyt(["Et innlegg vekker sinne", "Mange kommenterer", "Algoritmen viser det til flere", "De rolige stemmene blir ikke sett", "Debatten ser hardere ut enn den er"], { farger: ["rod", "oransje", "lilla", "graa", "rod"] });
samf({
  id: "sf10-debatt", navn: "Samfunnsdebatten på nett", ikon: "💬", om: "Hvordan plattformene former debatten, knepene du bør kjenne igjen, og hvordan du selv kan bidra.",
  forklar: () => [
    { t: "Før skrev folk leserbrev, og en redaktør bestemte hva som kom på trykk. Nå kan alle publisere med en gang. Det gir flere en stemme, men også mer støy.", f: spalter([["Muligheter", "gronn", ["Flere slipper til", "Raskt og gratis", "Lett å organisere seg"]], ["Utfordringer", "rod", ["Hets og trusler", "Falske påstander", "Få ser hele bildet"]]]) },
    { t: "**Formen påvirker innholdet.** En video på 20 sekunder har ikke plass til forbehold. Et kommentarfelt der de mest likte svarene står øverst, belønner det som er morsomt eller spisst. Det sorterer ikke etter hva som er sant." },
    { t: "**Algoritmer** viser gjerne det som får reaksjoner. Sinne og overraskelse får folk til å klikke. Derfor kan debatten se hardere ut enn den er: Et lite mindretall skriver de fleste kommentarene.", f: FIG.spiral() },
    { t: "**Kjenn igjen knepene.** Et *personangrep* går på personen i stedet for saken. En *stråmann* forvrenger det den andre mener, så det blir lett å angripe. Et *falskt dilemma* later som om det bare finnes to valg. *Avsporing* er å begynne å snakke om noe annet.", f: FIG.d2() },
    { t: "**Ytringsfriheten** står i Grunnloven § 100. Du har rett til å si meningen din, også når den er upopulær. Men trusler, hatefulle ytringer og deling av private bilder kan være straffbart. Du kan også bli erstatningspliktig for alvorlige, usanne påstander om en person." },
    { t: "**Slik bidrar du:** Les hele innlegget. Gjengi det den andre mener, på en ærlig måte. Vis til kilde. Spør. Innrøm det når du tar feil. **Pass på:** Du trenger ikke svare på alt. Hets kan du ta bilde av, blokkere og si fra om.", f: F.flyt(["Les ferdig", "Gjengi ærlig", "Si hva du mener, og hvorfor", "Vis kilden, og vær åpen for svar"], { farger: ["bla", "lilla", "oransje", "gronn"] }) }
  ],
  B: `1 # ytringsfrihet # retten til å si og skrive det man mener # ytringsfriheten
1 # kommentarfelt # stedet der lesere kan svare på et innlegg eller en artikkel # kommentarfeltet
1 # moderator # en person som passer på at reglene i en nettgruppe blir fulgt # moderatorer
2 # personangrep # å angripe personen i stedet for det personen mener # personangrepet
2 # stråmann # å forvrenge det motstanderen mener, for å gjøre det lett å angripe # stråmannsargument
2 # algoritme # regler et dataprogram følger, for eksempel for å velge hva du får se # algoritmer|algoritmen
3 # falskt dilemma # å late som om det bare finnes to valg når det finnes flere # =
3 # avsporing # å flytte samtalen over på noe annet for å slippe å svare # avsporingen
3 # ekkokammer # et miljø der man bare møter meninger som ligner ens egne # ekkokammeret|ekkokammer på nett
4 # polarisering # at grupper kommer lenger og lenger fra hverandre i meninger # polariseringen
4 # nedkjøling # at folk lar være å ytre seg fordi de er redde for reaksjonene # nedkjølingseffekt|selvsensur`,
  H: `1814 # Trykkefrihet # Grunnloven slo fast at det skulle være trykkefrihet
1925 # Radioen # de første faste radiosendingene begynte i Norge
1960 # Fjernsynet # NRK åpnet de faste TV-sendingene
1993 # Nettet åpnes for alle # verdensveven ble gratis for alle å bruke
2004 # Ny § 100 # Grunnlovens paragraf om ytringsfrihet ble fornyet
2007 # Smarttelefonen # smarttelefoner med berøringsskjerm ble allment kjent`,
  Q: `1 # Hvor i norsk lov står retten til å ytre seg fritt? # Grunnloven § 100 # Veitrafikkloven § 3|Opplæringsloven § 1|Straffeloven § 185 ~ Den setter grenser for hatefulle ytringer. # Grunnloven verner både retten til å ytre seg og retten til å få informasjon.
1 # Hva er et personangrep i en debatt? # Å gå etter personen i stedet for saken # Å stille et kritisk spørsmål|Å være uenig i konklusjonen|Å be om en kilde # «Du er dum» sier ingenting om argumentet er godt eller dårlig.
1 # Hva gjør en moderator? # Passer på reglene i en gruppe # Skriver alle innleggene selv|Bestemmer hvem som får stemme ved valg|Selger reklameplass # Moderatorer kan fjerne hets, men må også passe på at uenighet får plass.
1 # Hva er forskjellen på en avis og et åpent kommentarfelt? # Avisen har en redaktør med ansvar # Avisen har alltid rett|I kommentarfeltet er alt sant|Avisen kan bare skrive om sport # En redaktør skal sørge for at opplysningene er sjekket, og kan stilles til ansvar.
1 # Hva bør du gjøre først når et innlegg gjør deg sint? # Vente litt og lese det en gang til # Svare mens du er sint|Dele det med alle du kjenner|Slette kontoen din # Sinte innlegg er ofte laget for å vekke akkurat den reaksjonen.
1 # Hva kan du gjøre hvis noen hetser deg på nett? # Ta skjermbilde|Blokkere|Fortelle det til en voksen # Hetse tilbake|Holde det hemmelig og klandre deg selv # Skylden ligger hos den som hetser. Alarmtelefonen 116 111 svarer hele døgnet hvis du vil snakke med noen.
2 # Hva er en stråmann? # Et forvrengt bilde av det motparten mener # Et argument uten følelser|En person som skriver for andre|En debatt der ingen er til stede # Man bygger en motstander av strå, som er lett å velte. Den virkelige meningen blir stående ubesvart.
2 # Hvilken feil gjør den som sier: «Enten stenger vi alle veier, eller så gir vi opp klimaet»? # Setter opp et falskt dilemma # Viser til en god kilde|Bruker et personangrep|Oppsummerer debatten nøytralt # Det finnes mange muligheter mellom de to. Se etter «enten … eller».
2 # Hva er avsporing? # Å skifte tema for å slippe å svare # Å avslutte en samtale høflig|Å svare grundig på et spørsmål|Å finne en ny kilde # «Hva med alt det andre som er galt?» kan være et viktig spørsmål, men det svarer ikke på det første.
2 # Hva får innlegg ofte vist til flere på sosiale medier? # Mange reaksjoner # At innholdet er sjekket|At avsenderen er valgt av folket|At det er skrevet med riktig rettskriving # Algoritmene måler klikk, tid, delinger og kommentarer. De måler ikke sannhet.
2 # Hva betyr det at en debatt er polarisert? # Gruppene står langt fra hverandre # Alle er enige om det meste|Bare eksperter deltar|Debatten foregår på Nordpolen # Når avstanden blir stor, slutter folk gjerne å høre på hverandre.
2 # Hva er IKKE vernet av ytringsfriheten? # Å true noen # Å kritisere en statsminister|Å være uenig med læreren|Å lage satire om makthavere # Trusler er straffbart. De gjør dessuten at andre ikke tør å delta.
2 # Hvilket svar er et godt, saklig motargument? # «Jeg er uenig, fordi tallene fra kommunen viser noe annet.» # «Det er bare tull, og det vet du.»|«Sånne som deg har aldri rett.»|«Ingen gidder å høre på dette.» # Svaret går på saken og viser hvor opplysningen kommer fra.
3 # Hvorfor kan et kommentarfelt gi et feil bilde av hva folk mener? # De som skriver mest, er få og ofte svært engasjerte # Det er bare voksne som får skrive|Kommentarene blir telt som stemmer|Alle innbyggere er pålagt å svare # De fleste leser uten å skrive. Et felt med 300 kommentarer kan være skrevet av 40 personer.
3 # Hvordan kan hets skade ytringsfriheten? # Folk slutter å si hva de mener # Hets gjør at lovene blir strengere hver dag|Hets gjør alle mer opptatt av kilder|Hets gir flere mot til å delta # Når noen trekker seg, mister debatten kunnskap og erfaring. Undersøkelser viser at minoriteter ofte er særlig utsatt.
3 # Hvorfor kan korte videoer gjøre vanskelige saker enklere enn de er? # Det er ikke plass til forbehold og flere syn # Videoer er alltid laget av barn|Videoer kan ikke inneholde fakta|Det er forbudt å snakke om politikk i videoer # En video kan være en god inngang. Vil du forstå saken, må du lese mer.
3 # Hvorfor er det en fordel å gjengi motstanderens syn ærlig? # Da svarer du på det som faktisk ble ment # Da vinner du alltid diskusjonen|Da slipper du å ha egne grunner|Da kan motstanderen ikke svare # Det kalles å gi motparten sin beste utgave av argumentet. Det gjør også deg selv mer troverdig.
3 # Hvorfor kan anonyme kontoer både være nyttige og skadelige? # De verner utsatte, men gjør det lettere å hetse # De er forbudt, men brukes likevel|De er alltid falske, men morsomme|De gir flere stemmer ved valg # I land uten ytringsfrihet kan anonymitet redde liv. I andre sammenhenger brukes den til å slippe ansvar.
3 # Hvorfor er et ekkokammer et problem for demokratiet? # Man mister forståelsen for hvorfor andre mener noe annet # Man får for mange venner|Lyden blir dårlig i videoer|Man leser for mange ulike aviser # Demokrati bygger på at vi kan være uenige og likevel finne løsninger sammen.
4 # Hva er styrken ved dette innlegget? # Det tar med motargumenter og foreslår en løsning # Det viser at alle andre tar feil|Det bruker mange utropstegn|Det nevner bare det som støtter eget syn # Skribenten er uenig, men innrømmer at den andre siden har et poeng. # Hva gjør skribenten etter ordet «riktignok»? # d1
4 # Hvilket knep brukes i svaret? # Stråmann # Kildehenvisning|Kompromiss|Ironi over seg selv # Den andre var bekymret for bussene. Å gjøre det til «du hater ungdom» er å forvrenge meningen. # Er det dette den første egentlig sa? # d2
4 # Hva er galt med dette svaret? # Det går på personen, ikke på saken # Det er for langt|Det viser til feil kilde|Det setter opp to valg # Rettskriving sier ingenting om meningen er god. Dessuten kan det skremme folk fra å skrive. # Hva sier svaret om skolestart? # d3
4 # Hva er det tydeligste varseltegnet i innlegget? # Det haster, og det mangler kilde # Det handler om skolen|Det er skrevet på norsk|Det er kort # Hastverk skal få deg til å dele før du tenker. «Alle sier det» er ikke en kilde. # Hvem er «de», og hvem er «alle»? # d4
4 # Hvorfor sier ikke denne avstemningen hva folk flest mener? # De som stemte, valgte selv å delta # Tallet er under 100 prosent|Sommerferie er ikke politikk|Prosent kan ikke brukes om meninger # Bare de som besøkte siden og hadde lyst, svarte. Kanskje stemte noen flere ganger også. # Hvem fant fram til nettsiden? # d5
4 # Hva er den viktigste følgen av utviklingen i figuren? # Rolige stemmer blir mindre synlige # Alle blir enige til slutt|Algoritmen slutter å virke|Færre innlegg blir skrevet # De fleste er mer moderate enn det ser ut som. Husk det når du leser et hett kommentarfelt. # Se på det fjerde leddet. # spiral
5 # Du leder en debattgruppe med 500 medlemmer. Hvilken regel verner både ytringsfriheten og deltakerne best? # Vær så uenig du vil, men gå på sak, ikke person # Bare innlegg lederen er enig i, blir stående|Alt er lov, også trusler|Ingen får skrive om politikk # Regelen gir rom for sterk uenighet, men stanser det som får andre til å trekke seg.
5 # En politiker fjerner kritiske, men høflige kommentarer fra siden sin. Hva er problemet? # Velgerne får ikke se at det finnes kritikk # Politikeren har ikke lov til å ha en side|Høflige kommentarer er kjedelige|Siden får for få følgere # Trusler kan godt fjernes. Men å skjule saklig kritikk gjør debatten mindre åpen.
5 # En plattform tilbyr å vise innlegg i tidsrekkefølge i stedet for etter algoritmen. Hva blir trolig annerledes? # Du ser mer som ikke har fått mange reaksjoner # Alle innlegg blir sanne|Du slipper all reklame|Du får se færre innlegg fra dem du følger # Ingen sortering er helt nøytral. Den som skriver ofte, blir mer synlig når tiden bestemmer.
5 # Noen skriver: «Skolen bør ha flere valgfag.» Hvilket svar er en STRÅMANN? # «Så du vil fjerne matematikk og norsk?» # «Hvem skal undervise i dem?»|«Hvilke fag tenker du på?»|«Jeg tror heller vi trenger flere timer i gym.» # Personen foreslo ingenting om å fjerne fag. De andre svarene går på det som faktisk ble sagt.
5 # Debatten om en ny park er blitt hatsk. Hva er mest konstruktivt å skrive? # «Hva er det viktigste for dere som er imot?» # «Dere som er imot, burde flytte.»|«Jeg gir opp, folk er idioter.»|«Se hva han skrev for åtte år siden!» # Et åpent spørsmål kan få fram interessene bak meningene. Da er det lettere å finne en løsning.`,
  P: `1 # Man kan være uenig i sak og likevel være høflig. # Den som er høflig, har egentlig gitt opp.
1 # Trusler er ikke vernet av ytringsfriheten. # Ytringsfriheten gir rett til å true andre.
2 # Algoritmer kan løfte fram innlegg som vekker sinne. # Algoritmer viser bare innlegg som er kontrollert og sanne.
2 # Å be om en kilde er en god vane i en debatt. # Å be om en kilde er et personangrep.
3 # Et synspunkt med mange «liker» kan være galt. # Et synspunkt med mange «liker» må være riktig.
3 # Sosiale medier har gitt flere mulighet til å delta. # Sosiale medier har gjort det umulig å organisere seg.
4 # De som skriver mest, trenger ikke å mene det samme som folk flest. # Kommentarfeltene viser nøyaktig hva befolkningen mener.
4 # Et privat selskap kan ha egne regler for hva som er lov på plattformen. # Ytringsfriheten betyr at alle nettsteder må publisere alt.
5 # Å endre mening etter gode argumenter er en styrke. # Å endre mening viser alltid at man er svak.`,
  R: `23 # Sett stegene i rekkefølge for et godt debattinnlegg. # Si hva du mener|Begrunn meningen med fakta og kilder|Svar på en innvending mot begrunnelsen din|Oppsummer og foreslå noe # Da vet leseren både hva du mener og hvorfor.
34 # Sett stegene i rekkefølge, slik et rykte kan spre seg. # Noen skriver en påstand uten kilde|Folk blir sinte og deler den|Algoritmen viser den til flere|En avis undersøker og finner at den er feil|Rettelsen når færre enn ryktet # Derfor er det best å sjekke før man deler.
45 # Sett svarene i rekkefølge, fra minst til mest saklig. # «Du er teit.»|«Det er feil.»|«Det er feil, fordi det blir for dyrt.»|«Det er feil, for budsjettet viser at det koster 3 millioner mer enn du skriver.» # Jo tydeligere grunn og kilde, jo bedre kan andre vurdere det du sier.`,
  A: `123 # Koble knepet til eksempelet. # Personangrep = «Du er for ung til å skjønne noe.»|Falskt dilemma = «Enten er du med oss, eller så er du mot oss.»|Avsporing = «Hva med alle hullene i veien, da?»|Stråmann = «Så du vil altså at ingen skal ha det gøy?»
345 # Koble plattformen til hvordan den former debatten. # Kort video = Raskt og fengende, men lite plass til forbehold|Kommentarfelt = Mange kan svare, og tonen kan bli hard|Avisinnlegg = Redaktøren velger ut, og teksten er gjennomarbeidet|Podkast = God tid til å utdype, men færre motstemmer underveis|Lukket gruppe = Trygt for noen, men få utenfra kan si imot`,
  Y: `12 # Retten til å si det du mener, heter [ytringsfrihet|pressestøtte|personvern]. Den står i [Grunnloven|skolens ordensregler|grunnskoleboka]. # Paragrafen har nummer 100.
2 # Å angripe personen i stedet for saken er et [personangrep|kompromiss|kildekrav]. Å forvrenge meningen til motstanderen er å lage en [stråmann|redaktør|algoritme]. # Begge deler gjør debatten dårligere.
3 # Når man bare møter meninger som ligner ens egne, er man i et [ekkokammer|kommentarfelt|valgdistrikt]. Det kan føre til mer [polarisering|enighet|kunnskap]. # Å lese noe du er uenig i, er god trening.
45 # Når folk tier fordi de er redde for reaksjonene, kalles det [nedkjøling|moderering|avsporing]. Da blir debatten [fattigere|rikere|raskere]. # Alle taper når erfaringer og kunnskap blir borte.`,
  M: `34 # Trykk på kommentarene som er usaklige. # *Bare en idiot kan mene det der.|Hva bygger du tallet på?|*Kom deg hjem og lek med dukkene dine.|Jeg er uenig, fordi det rammer dem med dårlig råd.|Har noen prøvd dette i en annen kommune? # De usaklige kommentarene går på personen. De andre spør eller begrunner.
45 # Trykk på setningene som inneholder en BEGRUNNELSE. # Biblioteket må holde åpent lenger.|*Mange elever har ikke et rolig sted å lese hjemme.|Det er på tide at noen våkner.|*Forsøket i nabokommunen ga dobbelt så mange besøk.|Dette er en skandale. # En begrunnelse svarer på «hvorfor». De andre setningene er påstander eller utrop.`,
  S: [
    { g: "2345", sp: "Hvilket knep brukes i kommentaren?", sp1: "Hvilket knep er dette?", k: ["Personangrep", "Stråmann", "Falskt dilemma"], hint: "Går det på personen, blir meningen forvrengt, eller finnes det plutselig bare to valg?", t: `0 # «Hva kan en som deg vite om økonomi?» # Kommentaren går på personen
0 # «Du sier det bare fordi du er bortskjemt.» # Grunnene blir ikke vurdert
0 # «Se på profilbildet, så skjønner du nivået.» # Utseende har ingenting med saken å gjøre
0 # «Typisk en byunge å mene noe om ulv.» # Bosted avgjør ikke om argumentet er godt
1 # «Du vil ha mindre lekser? Så du mener at ingen skal lære noe.» # Mindre er ikke det samme som ingenting
1 # «Du vil spare strøm? Så vi skal sitte i mørket, altså.» # Meningen er dratt ut i det ekstreme
1 # «Du vil ha flere sykkelveier? Så du vil forby biler.» # Forslaget handlet ikke om å forby noe
1 # «Du er kritisk til avgiften? Så du vil at alle skal få forurense fritt.» # Kritikk av ett tiltak er ikke kritikk av målet
2 # «Enten bygger vi hallen nå, eller så får bygda aldri ungdommer.» # Det finnes flere muligheter
2 # «Enten er du for forslaget, eller så er du for kriminalitet.» # Man kan være uenig om virkemidlene
2 # «Vi må velge mellom skole og sykehjem.» # Et budsjett kan settes sammen på mange måter
2 # «Enten er du med på aksjonen, eller så støtter du firmaet.» # Man kan også mene noe annet eller ikke ha bestemt seg` },
    { g: "123", sp: "Gjør dette debatten bedre eller dårligere?", sp1: "Blir debatten bedre eller dårligere av dette?", k: ["Bedre", "Dårligere"], t: `0 # Å vise til en kilde andre kan sjekke # Da kan alle vurdere opplysningen
0 # Å spørre hva den andre mener # Da unngår man misforståelser
0 # Å innrømme at man tok feil # Det gjør en mer troverdig
0 # Å nevne et godt motargument # Leseren får se flere sider
0 # Å skrive kort og tydelig hva man vil # Da er det lett å svare på saken
1 # Å skrive kallenavn på motstanderen # Det går på personen
1 # Å dele uten å ha lest artikkelen # Overskriften kan være misvisende
1 # Å lage flere kontoer for å se ut som mange # Det gir et falskt bilde av støtten
1 # Å true med å dele private bilder # Det er ulovlig
1 # Å klippe et sitat så meningen blir endret # Det villeder leseren` }
  ],
  rask: `Går på personen # Personangrep # Stråmann|Kilde|Avsporing
Forvrenger meningen # Stråmann # Ekkokammer|Kompromiss|Referat
«Enten … eller» # Falskt dilemma # Personangrep|Fakta|Sitat
Skifter tema # Avsporing # Stråmann|Kildekritikk|Moderering
Bare like meninger # Ekkokammer # Redaksjon|Folkemøte|Høring
Velger hva du ser # Algoritmen # Grunnloven|Ombudet|Skribenten
Ytringsfrihet # Grl. § 100 # Grl. § 1|Grl. § 112|Grl. § 17
Passer på reglene # Moderator # Algoritme|Velger|Skribent
Lengre fra hverandre # Polarisering # Forsoning|Samarbeid|Høring
Å tie av frykt # Nedkjøling # Streik|Boikott|Veto`
});

/* ============================== KLIMA: ÅRSAKER, FØLGER OG LØSNINGER ============================== */
FIG.co2 = () => F.utvikling([[1800, 283], [1900, 296], [1960, 317], [2000, 370], [2024, 424]], { enhet: "deler CO₂ per million deler luft, avrundet", farge: "rod", fraNull: false });
FIG.norgeutslipp = () => F.soyler([["Olje og gass", 25, "graa"], ["Industri", 24, "oransje"], ["Veitrafikk", 16, "rod"], ["Fly, skip og maskiner", 16, "bla"], ["Jordbruk", 10, "gronn"], ["Annet", 9, "lilla"]], { enhet: "prosent av klimagassutslippene i Norge i 2025, avrundet (SSB)" });
FIG.perhode = () => F.soyler([["USA", 14, "rod"], ["Kina", 9, "oransje"], ["Norge", 7, "bla"], ["India", 2, "gronn"], ["Nigeria", .6, "lilla"]], { enhet: "tonn CO₂ per innbygger i 2024, avrundet (Global Carbon Budget)" });
FIG.drivhus = () => F.flyt(["Vi brenner kull, olje og gass", "Mer CO₂ i lufta", "Mindre varme slipper ut i verdensrommet", "Jorda blir varmere", "Is smelter, havet stiger, været blir mer ekstremt"], { farger: ["graa", "oransje", "rod", "rod", "bla"] });
FIG.k1 = () => kilde("I to år har regnet kommet for sent. Vi høster halvparten av det foreldrene mine gjorde. Vi har nesten ikke hatt bil eller strøm i landsbyen.", "intervju", "Bonde i Øst-Afrika, " + LAGET);
FIG.k2 = () => kilde("Målet er å holde oppvarmingen godt under 2 grader, og helst ikke over 1,5 grader. Hvert land lager sine egne mål og melder dem inn hvert femte år.", "nett", "Kort forklaring av Parisavtalen, " + LAGET);
samf({
  id: "sf10-klima", navn: "Klima, teknologi og politikk", ikon: "🌡️", om: "Hvorfor jorda blir varmere, hvem som rammes, og hva som kan gjøres.",
  forklar: () => [
    { t: "Siden dampmaskinen har vi brent kull, olje og gass. Teknologien ga oss fabrikker, biler, lys og bedre liv. Men forbrenningen slipper ut **CO₂**, en gass som holder på varmen.", f: FIG.drivhus() },
    { t: "Mengden CO₂ i lufta er rundt 50 prosent høyere enn før industrien. Den øker raskere enn før. Forskerne i FNs klimapanel slår fast at mennesker er årsaken til oppvarmingen.", f: FIG.co2() },
    { t: "**Rettferdighet:** Rike land har sluppet ut mest per innbygger. Mange av dem som rammes hardest, har sluppet ut lite. Derfor er noe av det vanskeligste i klimapolitikken å bli enige om hvem som skal gjøre mest og betale.", f: FIG.perhode() },
    { t: "**Avtaler:** I *Parisavtalen* fra 2015 ble nesten alle land enige om å holde oppvarmingen godt under 2 grader. Hvert land setter sine egne mål. Avtalen har ingen straff for land som ikke når dem.", f: F.tidslinje([[1988, "FNs klimapanel", "bla"], [1997, "Kyoto-avtalen", "oransje"], [2015, "Parisavtalen", "gronn"]]) },
    { t: "**Løsninger:** Vi kan kutte utslipp (*utslippskutt*) og gjøre samfunnet klart for endringene (*klimatilpasning*). Virkemidlene er avgifter, forbud, støtte, ny teknologi og endrede vaner. Folk er uenige om hvilke som er best.", f: spalter([["Utslippskutt", "gronn", ["Sol- og vindkraft", "Elbiler og tog", "Mindre kasting av mat"]], ["Tilpasning", "bla", ["Bredere avløp", "Murer mot flom", "Planter som tåler tørke"]]]) },
    { t: "**Pass på:** *Vær* er det som skjer i dag. *Klima* er gjennomsnittet over mange år. En kald uke i april motbeviser ikke at klimaet blir varmere. Mange kjenner uro for klimaet. Det hjelper å gjøre noe sammen med andre, og hver tidels grad vi unngår, betyr noe." }
  ],
  H: `1769 # Dampmaskinen # James Watt fikk patent på en bedre dampmaskin
1969 # Olje i Nordsjøen # det ble funnet mye olje på norsk sokkel
1988 # FNs klimapanel # FN opprettet klimapanelet
1991 # CO₂-avgiften # Norge innførte avgift på utslipp av CO₂
1997 # Kyoto-avtalen # industriland ble enige om å begrense utslippene
2015 # Parisavtalen # nesten alle land ble enige om et felles klimamål`,
  B: `1 # klima # gjennomsnittet av været over mange år # klimaet
1 # utslipp # gasser og stoffer som slippes ut i luft eller vann # utslippet
1 # fornybar energi # energi fra kilder som ikke tar slutt, som sol, vind og vann # =
2 # fossil energi # energi fra kull, olje og gass # fossilt brensel|fossile brensler
2 # klimagass # en gass som holder på varmen i atmosfæren # klimagasser|drivhusgass|drivhusgasser
2 # klimatilpasning # å gjøre samfunnet klart for følgene av klimaendringer # tilpasning
3 # klimakvote # en tillatelse til å slippe ut en viss mengde klimagass # klimakvoter|kvote
3 # grønn omstilling # å endre samfunnet slik at det bruker mindre ressurser og slipper ut mindre # det grønne skiftet
4 # klimarettferdighet # at byrdene ved klimaendringer og tiltak fordeles rettferdig # =
4 # tilbakekobling # en følge av oppvarming som selv gir mer eller mindre oppvarming # tilbakekoblinger|tilbakekoblingen`,
  Q: `1 # Hvilken gass er viktigst for klimaendringene mennesker skaper? # CO₂ # Oksygen|Nitrogen|Helium # CO₂ kommer blant annet når vi brenner kull, olje og gass. Metan er også en viktig klimagass.
1 # Hva er forskjellen på vær og klima? # Vær er nå, klima er snittet over mange år # Vær er varmt, klima er kaldt|Vær er i Norge, klima er i utlandet|Det er ingen forskjell # Én kald dag sier derfor ingenting om klimaet.
1 # Hvilken energikilde er fornybar? # Vindkraft # Kull|Olje|Naturgass # Vinden tar ikke slutt når vi bruker den. Kull, olje og gass er fossile kilder.
1 # Hva heter klimaavtalen fra 2015? # Parisavtalen # Genèvekonvensjonen|Oslo-avtalen|Schengen-avtalen # Nesten alle land i verden sluttet seg til avtalen.
1 # Hvorfor stiger havet når klimaet blir varmere? # Is på land smelter, og vann utvider seg # Det regner mer på havet enn på land|Fiskene blir flere|Elvene snur # Havet har i snitt steget rundt 20 centimeter siden år 1900.
2 # Når begynte mennesker å bruke store mengder kull? # Under den industrielle revolusjon # I steinalderen, da de lærte å lage ild|Etter andre verdenskrig|I vikingtiden # Dampmaskinen drev fabrikker, tog og skip. Den nye teknologien trengte mye energi.
2 # Hva er målet i Parisavtalen? # Å holde oppvarmingen godt under 2 grader # Å stanse all flytrafikk innen 2020|Å senke temperaturen med 5 grader|Å gi alle land like mye olje # Landene skal også prøve å begrense oppvarmingen til 1,5 grader sammenlignet med tiden før industrien.
2 # Hva er klimatilpasning? # Å forberede samfunnet på følgene av endringene # Å kutte utslippene så raskt at endringene stanser|Å flytte alle til kaldere land|Å venne seg til å bruke mer strøm # Eksempler er bedre avløp i byer, flomvern og nye plantesorter.
2 # Hva er en CO₂-avgift? # En ekstra kostnad for den som slipper ut # En premie til den som kjører mest|En straff for å puste|Et tilskudd til oljeleting # Når det blir dyrere å slippe ut, lønner det seg å finne renere løsninger. Norge innførte en slik avgift i 1991.
2 # Hva gjør FNs klimapanel? # Samler og vurderer forskning om klimaet # Bestemmer hvor mye hvert land får slippe ut|Selger klimakvoter til firmaer|Lager værmeldingen for hele verden # Tusenvis av forskere bidrar. Politikerne bruker rapportene når de forhandler.
2 # Hva er eksempler på følger av klimaendringer? # Mer ekstrem nedbør|Isbreer som krymper|Lengre tørkeperioder noen steder # Flere jordskjelv i Norge|At månen kommer nærmere # Følgene er ulike fra sted til sted. Noen områder får mer regn, andre mindre.
3 # Hvorfor er klimaendringer et felles problem for alle land? # Klimagassene sprer seg i hele atmosfæren # Alle land slipper ut like mye|Alle land har samme vær|Bare FN har lov til å løse problemet # Et kutt i Norge har samme virkning på klimaet som et like stort kutt i India.
3 # Hvorfor er det vanskelig å få alle land til å kutte nok? # Kutt koster, og mange håper at andre tar regningen # Ingen land har skrevet under på noen avtale om klima|Forskerne er uenige om CO₂ varmer|Det finnes ikke andre energikilder enn olje # Når fordelen er felles, men kostnaden er min egen, er det fristende å vente på de andre.
3 # Hvorfor kan smelting av hvit is føre til enda mer oppvarming? # Mørkt hav tar opp mer solvarme enn is # Isen slipper ut oksygen|Isen holder jorda varm om vinteren|Kaldt vann lager mer sollys # Is speiler sollyset tilbake. Dette er en tilbakekobling som forsterker seg selv.
3 # Hvorfor er norsk oljeutvinning omstridt? # Den gir inntekter og jobber, men oljen gir utslipp når den brennes # Den er ulovlig etter Grunnloven, men fortsetter likevel|Den gir ingen inntekter, bare jobber til utlendinger|Den foregår i all hemmelighet # Noen vil trappe ned raskt, andre mener at verden trenger norsk olje og gass en tid til. Begge syn finnes i flere partier.
3 # Hvordan kan ny teknologi både skape og løse klimaproblemer? # Motorer ga utslipp, mens solceller kan kutte dem # Ny teknologi bruker aldri energi|All teknologi er like skadelig|Teknologi har ingenting med klima å gjøre # Også løsninger har en pris: Solceller, batterier og vindturbiner krever metaller, areal og energi.
3 # Hva mener noen med at rike land har et historisk ansvar? # De har sluppet ut mye over lang tid # De har flest innbyggere|De har alltid hatt varmest klima|De har skrevet historiebøkene # Mye av CO₂-en blir i atmosfæren i hundrevis av år. Derfor teller også gamle utslipp.
4 # Hva viser grafen? # CO₂-nivået stiger raskere nå enn før # Nivået var høyest i år 1800|Nivået har vært likt siden 1960|Nivået synker etter 2000 # Fra 1800 til 1900 økte det med 13. Fra 2000 til 2024 økte det med 54, på bare 24 år. # Sammenlign hvor bratt linjen er i starten og slutten. # co2
4 # Hva må du legge merke til ved den loddrette aksen i grafen? # Den starter ikke på null # Den mangler tall|Den viser temperatur|Den går nedover # Slik blir endringen lettere å se, men økningen kan også se større ut enn den er. Tallene er likevel riktige. # Se på det nederste tallet. # co2
4 # Hvilket tiltak retter seg mot den største kilden i diagrammet? # Å drive oljeplattformer med strøm fra land # Å spise mindre kjøtt og mer grønnsaker|Å bygge flere sykkelveier i de største byene|Å bytte ferger til batteri # Olje- og gassutvinning sto for rundt en firedel. Tiltaket kutter utslipp på sokkelen, men er omstridt fordi det krever mye strøm. # Finn den høyeste stolpen. # norgeutslipp
4 # Hva er mest riktig ut fra diagrammet? # En i USA slipper i snitt ut rundt sju ganger så mye som en i India # India slipper til sammen ut mindre enn Norge, siden tallet er lavere|En i Norge slipper ut mer enn en i USA|Kina har færre innbyggere enn Nigeria # 14 delt på 2 er 7. Diagrammet gjelder per person. Det sier ingenting om hele landets utslipp. # Tallene gjelder per innbygger. # perhode
4 # Hvilken urettferdighet peker denne kilden på? # De som har sluppet ut lite, kan rammes hardt # Bonden har brukt for mye strøm|Foreldrene høstet for mye|Regnet kommer bare til rike land # Landsbyen har nesten ikke hatt bil eller strøm, men avlingen er halvert. # Hva sies om bil og strøm? # k1
4 # Hva er en svakhet ved avtalen, slik kilden beskriver den? # Landene bestemmer målene sine selv # Målet er en bestemt temperatur|Landene må melde fra hvert femte år|Nesten alle land er med # Det gjorde det lettere å få alle med, men betyr også at målene kan bli for svake. # Hvem lager målene? # k2
5 # En kystby venter høyere hav og mer regn. Hva er et tiltak for TILPASNING? # Å bygge nye hus høyere over havet # Å bytte til elektriske busser|Å legge solceller på rådhuset|Å innføre kjøttfri mandag # De tre andre kutter utslipp. De er også nyttige, men verner ikke byen mot vannet som kommer.
5 # Bensinavgiften skal opp. Hvilket tiltak kan gjøre den mer rettferdig for folk i distriktene? # Å gi noe av pengene tilbake til dem uten buss eller tog # Å fjerne bussrutene, så alle må betale like mye i avgift|Å la avgiften gjelde bare for syklister|Å holde avgiften hemmelig # Tiltak kan ramme ulikt. Derfor diskuterer politikere både hvor store kuttene blir, og hvem som betaler.
5 # «Norge er så lite at det ikke spiller noen rolle hva vi gjør.» Hva er det beste motargumentet? # Mange små utslipp blir til sammen store # Norge har de største utslippene i verden|Små land har ikke klimagasser|Norge er ikke med i Parisavtalen # Land med små utslipp hver for seg står samlet for en stor del. Den som mener det motsatte, kan svare at kutt gir mest der utslippene er størst.
5 # En by vil kutte utslipp fra trafikken. Hvilken plan er best begrunnet? # Måle hvordan folk reiser i dag, og styrke de rutene flest trenger # Forby alle kjøretøy fra i morgen|Kopiere planen til en by med helt annet klima og andre avstander|Male bussene grønne # Gode tiltak bygger på kunnskap om stedet. Da blir de også lettere å godta.
5 # Et firma skriver at bilen deres er «klimavennlig», men sier ikke hvorfor. Hva kalles det når noe framstilles som grønnere enn det er? # Grønnvasking # Grønn omstilling|Klimatilpasning|Kvotehandel # Be om tall og kilder. I Norge kan Forbrukertilsynet stanse villedende miljøpåstander.`,
  P: `1 # Kull, olje og gass er fossile energikilder. # Vind og sol er fossile energikilder.
1 # Klima er gjennomsnittet av vær over mange år. # Klima er været akkurat i dag.
2 # Mennesker er hovedårsaken til oppvarmingen de siste hundre årene. # Oppvarmingen de siste hundre årene skyldes bare vulkaner.
2 # Parisavtalen har mål som landene lager selv. # Parisavtalen gir FN rett til å stenge fabrikker.
3 # Klimaendringer rammer noen områder hardere enn andre. # Klimaendringer rammer alle steder helt likt.
3 # CO₂ kan bli værende i atmosfæren i svært lang tid. # CO₂ forsvinner fra atmosfæren i løpet av en uke.
4 # Et land kan ha høye samlede utslipp og lave utslipp per innbygger. # Høye samlede utslipp betyr alltid høye utslipp per innbygger.
4 # Klimatiltak kan komme i konflikt med vern av natur. # Klimatiltak er alltid bra for all natur.
5 # Hvordan vi kutter, er et politisk spørsmål. At mennesker varmer opp jorda, er forskning. # At mennesker varmer opp jorda, er bare en politisk mening.`,
  R: `23 # Sett leddene i riktig årsaksrekkefølge. # Vi brenner fossile kilder|Mer CO₂ i atmosfæren|Høyere temperatur|Isbreer smelter|Havet stiger # Hvert ledd fører til det neste.
34 # Sett hendelsene i rekkefølge. # Dampmaskinen blir forbedret|Olje blir funnet i Nordsjøen|FN oppretter klimapanelet|Kyoto-avtalen|Parisavtalen # 1769, 1969, 1988, 1997 og 2015.
45 # Sett leddene i rekkefølge, fra tørke til flytting. # Regnet uteblir flere år på rad|Avlingene svikter|Prisen på mat stiger|Familier mister inntekten|Noen må flytte for å finne arbeid # Klima er sjelden den eneste årsaken til flytting, men kan være en del av den.`,
  A: `123 # Koble energikilden til en ulempe. # Kull = Store utslipp av CO₂|Vindkraft = Krever mye plass i naturen|Vannkraft = Kan ødelegge elver og fossefall|Solkraft = Gir lite strøm om vinteren i nord|Kjernekraft = Avfallet må lagres trygt svært lenge
345 # Koble virkemiddelet til eksempelet. # Avgift = Det blir dyrere å slippe ut CO₂|Forbud = Oljefyring i boliger blir ulovlig|Støtte = Staten betaler deler av en varmepumpe|Informasjon = Mat merkes med klimaavtrykk|Ny teknologi = Fergen går på batteri`,
  Y: `12 # Kull, olje og gass er [fossile|fornybare|rene] energikilder. Når vi brenner dem, slipper de ut [CO₂|oksygen|helium]. # Gassen holder på varmen i atmosfæren.
2 # Klimaavtalen fra 2015 ble laget i [Paris|Oslo|Kyoto]. Målet er å holde oppvarmingen godt under [2|10|0] grader. # Landene skal prøve å nå 1,5 grader.
3 # Å bygge flomvern er [klimatilpasning|utslippskutt|kvotehandel]. Å bytte fra kull til sol er [utslippskutt|klimatilpasning|grønnvasking]. # Vi trenger begge deler.
45 # Når smeltet is gir mørkere hav som tar opp mer varme, er det en [tilbakekobling|avgift|kvote]. Den gjør oppvarmingen [sterkere|svakere|midlertidig]. # Derfor varmes Arktis raskere enn resten av jorda.`,
  M: `34 # Trykk på setningene som handler om KLIMA, ikke om vær. # Det snør i Bodø i dag.|*Vintrene er blitt kortere de siste femti årene.|I går var det varmere enn vanlig i Oslo.|*Gjennomsnittet for 1991–2020 er høyere enn for 1961–1990.|Det er meldt storm til helgen. # Klima handler om mønstre over mange år.`,
  S: [
    { g: "1234", sp: "Er dette utslippskutt eller klimatilpasning?", sp1: "Kutt i utslipp eller tilpasning?", k: ["Utslippskutt", "Klimatilpasning"], hint: "Hindrer det oppvarming, eller verner det oss mot følgene?", t: `0 # Bytte dieselferger med elektriske ferger # Motoren slipper ikke ut CO₂
0 # Etterisolere hus # Da trengs det mindre energi
0 # Kaste mindre mat # Produksjon av mat gir utslipp
0 # Bygge solceller på et skoletak # Solceller gir strøm uten utslipp i bruk
0 # Fange CO₂ fra en sementfabrikk # Gassen slipper ikke ut i lufta
0 # Ta tog i stedet for fly # Toget har lavere utslipp per person
1 # Utvide avløpsrørene i sentrum # Rørene må tåle kraftigere regn
1 # Bygge mur mot stormflo # Muren verner mot høyere hav
1 # Dyrke korn som tåler tørke # Da svikter ikke avlingen like lett
1 # Lage plan for hetebølger på sykehjem # Planen verner eldre når det blir svært varmt
1 # Sikre husene i skredutsatte bakker # Mer nedbør kan gi flere skred
1 # Flytte en vei bort fra elva # Veien blir ikke tatt av flom` }
  ],
  rask: `Viktigste klimagass # CO₂ # Oksygen|Helium|Nitrogen
Klimaavtalen i 2015 # Parisavtalen # Kyoto|Schengen|EØS
Fossil energikilde # Kull # Sol|Vind|Vann
Fornybar energikilde # Sol # Olje|Gass|Kull
Snittet av været # Klima # Sesong|Trykk|Vind
Gjøre klar for flom # Tilpasning # Kutt|Kvote|Avgift
Late som man er grønn # Grønnvasking # Tilpasning|Resirkulering|Kildesortering
Kyoto-avtalen # 1997 # 2015|1969|1945
Olje i Nordsjøen # 1969 # 1905|1997|1945
Parisavtalen # 2015 # 1997|1988|2005`
});

/* ============================== BÆREKRAFTIG UTVIKLING ============================== */
FIG.b_tab = () => F.tabell([["Forslag", "Miljø", "Sosialt", "Økonomi"], ["A", "+", "−", "+"], ["B", "+", "+", "−"], ["C", "+", "+", "+"], ["D", "−", "+", "+"]], { hode: true });
FIG.krets = () => F.flyt(["Hent råvarer", "Lag varen", "Bruk den lenge", "Reparer eller selg videre", "Gjenvinn materialene"], { farger: ["graa", "bla", "gronn", "oransje", "lilla"] });
FIG.s1 = () => kilde("Vi får 700 nye jobber, og ungdommen slipper å flytte. Fjorden tåler litt utslipp.", "avis", "Ordfører om en ny gruve, " + LAGET);
FIG.s2 = () => kilde("Torsken gyter i denne fjorden. Er bunnen først dekket av slam, kan ingen penger rense den igjen.", "avis", "Fisker om den samme gruven, " + LAGET);
FIG.s3 = () => F.kilde("Kjøp to, få tre! Nye farger hver uke. Fri retur.", { slag: "nett", hvem: "Nettbutikk for klær, " + LAGET });
samf({
  id: "sf10-baerekraft", navn: "Bærekraftig utvikling", ikon: "♻️", om: "Miljø, mennesker og økonomi: tre hensyn som henger sammen, og som noen ganger trekker i hver sin retning.",
  forklar: () => [
    { t: "**Bærekraftig utvikling** betyr å dekke behovene til dem som lever i dag, uten å ødelegge mulighetene for dem som kommer etter oss. Uttrykket ble kjent med Brundtland-rapporten fra FN i 1987." },
    { t: "Vi snakker om tre **dimensjoner**: miljøet, de sosiale forholdene og økonomien. De påvirker hverandre. En fabrikk kan gi arbeid (økonomi) og velferd (sosialt), men forurense elva (miljø). Blir elva ødelagt, taper fiskerne inntekten sin.", f: spalter([["Miljø", "gronn", ["Klima", "Natur og arter", "Rent vann"]], ["Sosialt", "bla", ["Helse og skole", "Likestilling", "Trygghet"]], ["Økonomi", "oransje", ["Arbeid", "Inntekt", "Handel"]]]) },
    { t: "I 2015 vedtok FN **17 bærekraftsmål** som skal nås innen 2030. De handler blant annet om å utrydde fattigdom, gi alle skolegang, stanse klimaendringene og ta vare på livet i havet og på land." },
    { t: "**Målkonflikt:** Noen ganger går et godt mål ut over et annet. Vindturbiner gir ren strøm, men tar plass i naturen. Da må vi veie hensynene mot hverandre, og folk vil komme fram til ulike svar.", f: FIG.b_tab() },
    { t: "**Sirkulær økonomi:** I stedet for å kjøpe, bruke og kaste, holder vi varene i bruk så lenge som mulig. Den mest miljøvennlige mobilen er ofte den du allerede har.", f: FIG.krets() },
    { t: "**Pass på:** Et tiltak er ikke bærekraftig bare fordi det er grønt. Spør alltid tre ganger: Hva betyr det for naturen? For menneskene? For økonomien? Og husk både her og andre steder, nå og senere." }
  ],
  H: `1962 # Kampen mot giftstoffer # en bok om sprøytemidler fikk mange til å bry seg om miljøet
1972 # Norge får miljødepartement # Norge fikk et eget miljøverndepartement, et av de første i verden
1987 # Brundtland-rapporten # FN-rapporten om bærekraftig utvikling kom
1992 # Rio-møtet # verdens ledere møttes i Rio for å snakke om miljø og utvikling
2015 # Bærekraftsmålene # FN vedtok de 17 bærekraftsmålene`,
  B: `1 # bærekraftig utvikling # å dekke behov i dag uten å ødelegge for dem som kommer etter # bærekraft
1 # forbruk # det vi kjøper og bruker # forbruket
1 # gjenvinning # å lage nye ting av materialer som er brukt før # gjenvinne|resirkulering
2 # dimensjon # én av sidene ved en sak, for eksempel miljø, sosiale forhold eller økonomi # dimensjoner
2 # naturmangfold # alle arter og typer natur som finnes # biologisk mangfold|artsmangfold
2 # målkonflikt # at to gode mål er vanskelige å nå samtidig # målkonflikter
3 # sirkulær økonomi # et system der varer og materialer brukes om igjen så lenge som mulig # sirkulærøkonomi
3 # levestandard # hvor gode materielle forhold folk har, som mat, bolig og inntekt # levestandarden
4 # økologisk fotavtrykk # hvor mye natur et levesett legger beslag på # økologiske fotavtrykk|fotavtrykk
4 # føre var # å være forsiktig når noe kan gi alvorlig skade, selv om man ikke er helt sikker # føre-var-prinsippet|føre-var`,
  Q: `1 # Hva er de tre dimensjonene i bærekraftig utvikling? # Miljø, sosiale forhold og økonomi # Fortid, nåtid og framtid|Land, hav og luft|Skole, jobb og fritid # De henger sammen. Derfor må vi se på alle tre samtidig.
1 # Hvor mange bærekraftsmål har FN? # 17 # 3|50|193 # De ble vedtatt i 2015, og alle medlemslandene sluttet seg til dem.
1 # Når skal bærekraftsmålene etter planen være nådd? # 2030 # 2015|2100|2000 # FNs egne rapporter viser at mange av målene ligger langt etter planen.
1 # Hva hører til den sosiale dimensjonen? # At alle får gå på skole # At bedrifter tjener penger|At torsken får gyte i fred|At det blir mindre plast i havet # Den sosiale dimensjonen handler om menneskene: helse, utdanning, trygghet og likestilling.
1 # Hva hører til miljødimensjonen? # Å ta vare på regnskogen # Å øke lønningene|Å bygge flere sykehus|Å gi flere stemmerett # Miljødimensjonen handler om klima, natur og ressurser.
1 # Hva er mest bærekraftig når skjermen på mobilen er sprukket, men alt annet virker? # Bytte skjermen # Kjøpe en ny mobil|Kaste mobilen i restavfallet|Legge mobilen i en skuff # Mesteparten av utslippene kommer når mobilen lages. Derfor hjelper det å bruke den lenge.
2 # Hva sier den vanligste definisjonen av bærekraftig utvikling? # Dekke behov i dag uten å ødelegge for framtida # Slutte å bruke naturen til noe som helst|Gi mest mulig til dem som lever nå|La økonomien vokse så fort som mulig # Definisjonen kommer fra FN-rapporten i 1987. Arbeidet ble ledet av Gro Harlem Brundtland.
2 # Hva er en målkonflikt? # Når to gode mål er vanskelige å nå samtidig # Når ingen har satt seg noe mål|Når to land er i krig om et mål|Når et mål er for lett # Et eksempel er å bygge boliger til flere og samtidig ta vare på dyrket jord.
2 # Hva er sirkulær økonomi? # Varer og materialer brukes om igjen # Penger lånes ut i en runde mellom venner|Alle butikker ligger i en sirkel|Varer kastes raskt så nye kan lages # Målet er mindre avfall og mindre bruk av nye råvarer.
2 # Hvorfor er mange klær billige? # De som syr dem, får ofte lav lønn # Stoffet koster aldri noe|Butikkene taper penger på alt de selger|Klær lages bare av gamle klær # Prisen i butikken viser ikke alltid hva varen koster naturen og menneskene som har laget den.
2 # Hva er bærekraftsmålene om likestilling og skole eksempler på? # Den sosiale dimensjonen # Miljødimensjonen|Den militære dimensjonen|Den økonomiske krisen # Skolegang for jenter påvirker også økonomien og helsen i landet.
2 # Hva betyr «føre var»? # Å være forsiktig når alvorlig skade er mulig # Å kjøre fort før det blir forbudt|Å gjøre det samme som året før|Å vente til skaden har skjedd # Prinsippet står i naturmangfoldloven og brukes når kunnskapen er usikker.
3 # Hvordan kan skolegang for jenter påvirke økonomien i et land? # Flere får kunnskap og kan ta arbeid # Skolene blir billigere å bygge|Landet slipper å handle med andre|Gutter slutter på skolen # Mødre med utdanning har også oftere friske barn. Slik henger den sosiale og den økonomiske dimensjonen sammen.
3 # Hvorfor er fattigdom også et miljøproblem? # Folk uten valg kan måtte bruke opp naturen rundt seg # Fattige land har de høyeste utslippene per person|Fattige bryr seg aldri om naturen|Natur finnes bare i rike land # Den som mangler strøm, må kanskje hogge ved. Rike land bruker likevel langt flere ressurser per innbygger.
3 # Hvorfor er det ikke nok at en vare er laget av resirkulert plast? # Vi må også se på energi, arbeidsforhold og hvor lenge den varer # Plast kan ikke gjenvinnes i det hele tatt|Resirkulerte varer er ulovlige å selge|Farger ødelegger miljøet mer enn alt annet # Å spørre om hele livsløpet til varen gir et sannere bilde.
3 # Hva skjer om økonomien vokser, men naturen den bygger på, blir ødelagt? # Veksten kan ikke vare # Naturen blir gjenskapt av pengene|Ingenting, for de har ikke noe med hverandre å gjøre|Folk får bedre helse av det # Tomme hav gir ingen fiskere arbeid. Derfor sier mange at økonomien hviler på naturen.
3 # Hvorfor skal alle land arbeide med bærekraftsmålene, også rike land? # Rike land har høyt forbruk og egne utfordringer # Rike land har nådd alle målene|Målene gjelder egentlig bare Europa|FN tvinger rike land til å betale alt # Norge ligger godt an på helse og skole, men sliter mer med forbruk, klima og natur.
4 # Hvilket forslag er mest bærekraftig etter tabellen? # C # A|B|D # C er det eneste med pluss i alle tre kolonnene. A er bra for miljø og økonomi, men går ut over folk. # Se etter en rad uten minus. # b_tab
4 # Hva er problemet med forslag D i tabellen? # Det skader miljøet # Det skader folks helse og skolegang|Det er dårlig for økonomien|Det er dårlig på alle områder # D er bra for folk og økonomi på kort sikt, men skader naturen. Det kan gi problemer senere. # Finn minustegnet i raden. # b_tab
4 # Hvilke dimensjoner legger ordføreren mest vekt på? # Økonomi og sosiale forhold # Miljø og økonomi|Bare miljø|Miljø og sosiale forhold # Jobber er økonomi, og at unge kan bli boende, er sosialt. Miljøet nevnes, men tones ned. # Hva handler jobber og ungdom om? # s1
4 # Hva er det sterkeste poenget i dette innlegget? # At skaden kan vare for alltid # At gruven er for dyr|At fisken smaker godt|At fiskeren har bodd der lenge # Når noe ikke kan rettes opp igjen, må vi være ekstra forsiktige. Det er tanken bak «føre var». # Hva sier fiskeren om å rense bunnen? # s2
4 # Hvordan påvirker denne reklamen forbruket? # Den får folk til å kjøpe mer enn de trenger # Den får folk til å reparere klærne sine|Den gir råd om miljø|Den gjør varene dyrere # «Kjøp to, få tre», nye farger og fri retur senker terskelen. Fri retur gir også mye transport. # Trenger du tre av den samme genseren? # s3
4 # På hvilket trinn i figuren kan DU gjøre mest? # Bruk, reparasjon og videresalg # Uthenting av råvarer|Produksjon i fabrikken|Bare det siste trinnet # Firmaer og politikere har mest makt over de første trinnene, for eksempel gjennom krav om at varer skal kunne repareres. # Hva bestemmer du over i hverdagen? # krets
5 # En øy lever av turister, men får for lite vann om sommeren. Hvilken løsning tar hensyn til alle tre dimensjonene? # Et tak på antall gjester og en avgift som går til vannrensing # Å slippe inn så mange som mulig så lenge det varer|Å forby alle turister fra i morgen|Å la innbyggerne klare seg uten vann i juli # Løsningen gir fortsatt inntekter, sikrer vann til folk og sparer naturen. Andre kombinasjoner kan også fungere.
5 # Klassen vil bytte ut engangskrus med vaskbare kopper. Hva bør dere finne ut for å vite om det er bedre for miljøet? # Hvor mange ganger hver kopp må brukes, og hvordan den vaskes # Hvilken farge koppene bør ha|Hvem i klassen som liker te|Hva naboskolen synes om engangskrus # En kopp krever mer å lage enn et krus. Først etter mange gangers bruk er den best.
5 # Et rikt land flytter de mest forurensende fabrikkene sine til et fattig land og kaller seg grønt. Hva er galt med det? # Skaden er flyttet, ikke fjernet # Fabrikker kan ikke flyttes|Fattige land har ikke lov til å ha fabrikker|Det er ingenting galt, for lufta blir renere der # Bærekraft gjelder hele verden. Derfor bør utslipp fra varene vi importerer, også regnes med.
5 # Hvilket spørsmål viser best forståelse for bærekraft når kommunen skal bygge nytt bad? # Hvem får bruke det, hva koster driften, og hvor kommer energien fra? # Blir det verdens største bad?|Hvilken farge skal flisene ha?|Kan vi bli ferdig før nabokommunen? # Spørsmålet dekker det sosiale, økonomien og miljøet.
5 # Mange mener at vi må forbruke mindre. Andre mener at teknologien vil løse problemene. Hva er mest rimelig å si? # Begge deler kan bidra, og folk er uenige om hva som bør veie tyngst # Den ene siden lyver|Spørsmålet kan avgjøres med en rask utregning|Teknologi har aldri løst noe miljøproblem # Ozonlaget er på bedringens vei takket være både avtaler og nye stoffer. Klima og natur er større oppgaver.`,
  P: `1 # Bærekraftsmålene gjelder alle land. # Bærekraftsmålene gjelder bare fattige land.
1 # Å reparere en jakke sparer ressurser. # Å kjøpe ny jakke hvert år sparer ressurser.
2 # Rent vann er viktig både for miljøet og for helsen. # Rent vann har bare med økonomi å gjøre.
2 # Brundtland-rapporten handlet om bærekraftig utvikling. # Brundtland-rapporten handlet om vikingtiden.
3 # Et tiltak kan være bra for klimaet og dårlig for naturen der det bygges. # Alt som er bra for klimaet, er bra for all natur.
3 # Lave priser kan skjule dårlige arbeidsforhold. # Lave priser viser alltid at en vare er laget på en god måte.
4 # Dimensjonene i bærekraft kan både støtte og motarbeide hverandre. # Miljø, folk og økonomi har ingen virkning på hverandre.
4 # Utslipp fra importerte varer skjer ofte i et annet land. # Alt vi bruker i Norge, slippes ut i Norge.
5 # Uenighet om bærekraft handler ofte om hvilke hensyn som skal veie tyngst. # Uenighet om bærekraft skyldes alltid at noen ikke har lest nok.`,
  R: `23 # Sett stegene i rekkefølge for en T-skjorte. # Bomull blir dyrket|Stoffet blir vevd og farget|T-skjorten blir sydd|Den blir fraktet til butikken|Du bruker den # I hvert ledd brukes det vann, energi eller arbeid.
34 # Sett handlingene i rekkefølge, fra den som sparer mest ressurser, til den som sparer minst. # La være å kjøpe|Kjøpe brukt|Kjøpe nytt og gjenvinne materialet etterpå|Kjøpe nytt og kaste alt i restavfallet etterpå # Tankegangen kalles ofte avfallspyramiden. Å unngå avfall er best, og å kaste er dårligst.
45 # Sett stegene i rekkefølge når dere lager et forslag til et mer bærekraftig nærmiljø. # Kartlegge problemet|Finne ut hvem som blir berørt|Sammenligne flere tiltak|Legge fram forslaget for kommunen|Måle om tiltaket virket # Mange glemmer det siste steget. Da vet man ikke om det hjalp.`,
  A: `123 # Koble tiltaket til bærekraftsmålet. # Matsentral for dem som trenger det = Utrydde sult|Vaksiner til barn = God helse|Gratis grunnskole = God utdanning|Rense plast fra stranda = Livet i havet|Like lønn for likt arbeid = Likestilling mellom kjønnene
345 # Koble tiltaket til en mulig målkonflikt. # Vindturbiner på fjellet = Ren strøm mot urørt natur|Billig mat = Lave priser mot god lønn til bonden|Flere hytter = Inntekter mot dyrenes leveområder|Batterigruver = Elbiler mot rent drikkevann|Høyere flyavgift = Klima mot billige reiser`,
  Y: `12 # Bærekraftig utvikling handler om miljø, sosiale forhold og [økonomi|idrett|religion]. FN har vedtatt [17|7|70] mål. # Målene ble vedtatt i 2015.
2 # Å bruke varer og materialer om igjen kalles [sirkulær|lineær|flytende] økonomi. Da blir det mindre [avfall|arbeid|lys]. # Det motsatte er å kjøpe, bruke og kaste.
3 # Når to gode mål er vanskelige å nå samtidig, har vi en [målkonflikt|mistillit|avgift]. Da må vi [veie|glemme|kaste] hensynene mot hverandre. # Folk kan komme til ulike svar med gode grunner.
45 # Å la være når følgene er usikre og kan bli alvorlige, kalles [føre var|fri flyt|sirkulær økonomi]. Prinsippet verner særlig dem som [kommer etter oss|tjener mest|bor i byer]. # Det brukes blant annet når nye stoffer skal godkjennes.`,
  M: `34 # Trykk på setningene som handler om den SOSIALE dimensjonen. # *Barna i landsbyen har fått skole.|Firmaet tjente 20 millioner i fjor.|*Kvinnene har nå samme rett til å eie jord.|Elgbestanden har økt.|Prisen på korn har falt. # Skole og like rettigheter er sosiale forhold. Fortjeneste og priser er økonomi, og elgen hører til miljøet.`,
  S: [
    { g: "1234", sp: "Hvilken dimensjon handler dette mest om?", sp1: "Hvilken dimensjon er dette?", k: ["Miljø", "Sosiale forhold", "Økonomi"], hint: "Handler det om natur, om mennesker eller om penger og arbeid?", t: `0 # Bier og andre insekter blir færre # Det handler om naturmangfold
0 # Plast i havet # Det skader livet i havet
0 # Utslipp fra biler # Det påvirker klima og luft
0 # Regnskog blir hogd # Skogen er hjem for mange arter
1 # Alle barn får vaksiner # Det handler om helse
1 # Jenter og gutter får gå på skole # Det handler om like muligheter
1 # Folk føler seg trygge der de bor # Trygghet er et sosialt forhold
1 # Eldre får god omsorg # Det handler om velferd
2 # Kommunen får høyere inntekter # Det handler om penger
2 # Arbeidsledigheten går ned # Det handler om arbeid og inntekt
2 # Landet selger mer fisk til utlandet # Det handler om handel
2 # Bedriften går med overskudd # Det handler om lønnsomhet` },
    { g: "345", sp: "Passer dette best i «kjøp og kast» eller i en sirkulær økonomi?", sp1: "«Kjøp og kast» eller sirkulær økonomi?", k: ["Kjøp og kast", "Sirkulær økonomi"], t: `0 # En skriver som ikke kan åpnes og repareres # Da må hele skriveren byttes ut
0 # Klær laget for å vare én sesong # Kort levetid gir mer avfall
0 # Engangsgrill # Den brukes én gang
0 # Rabatt på å kjøpe flere enn du trenger # Rabatten øker forbruket
1 # Et verktøybibliotek der naboer låner # Færre trenger å kjøpe sin egen drill
1 # Pant på flasker # Materialet blir til nye flasker
1 # Lov om at mobiler skal kunne repareres # Da varer de lenger
1 # Rester fra et bakeri blir til dyrefôr # Avfall blir en ressurs
1 # Møbler som kan bygges om # Delene får nytt liv` }
  ],
  rask: `Antall bærekraftsmål # 17 # 3|10|193
Målene vedtatt # 2015 # 1987|2030|1945
Målene skal nås # 2030 # 2015|2050|2100
Brundtland-rapporten # 1987 # 1972|2015|2000
Natur og klima # Miljø # Økonomi|Sosialt|Politikk
Skole og helse # Sosialt # Miljø|Økonomi|Teknologi
Arbeid og inntekt # Økonomi # Miljø|Sosialt|Kultur
Gode mål i konflikt # Målkonflikt # Avtale|Kvote|Balanse
Bruke om igjen # Sirkulært # Lineært|Fossilt|Globalt
Ny vare av gammel # Gjenvinning # Import|Eksport|Utslipp`
});

/* ============================== LEVEKÅR, BOSETTING OG BEFOLKNING ============================== */
const UNG = [["0–14", 24, 24], ["15–29", 14, 14], ["30–44", 7, 7], ["45–59", 3.5, 3.5], ["60+", 1, 1]], GAM = [["0–14", 6, 6], ["15–29", 7, 7], ["30–44", 9, 9], ["45–59", 12, 12], ["60+", 14, 18]];
FIG.ung = () => F.pyramide(UNG);
FIG.gammel = () => F.pyramide(GAM);
FIG.levealder = () => F.soyler([["Japan", 85, "bla"], ["Norge", 83, "gronn"], ["Brasil", 76, "oransje"], ["India", 72, "lilla"], ["Nigeria", 54, "rod"]], { enhet: "år forventet levealder i 2023, avrundet (tall fra FN)" });
FIG.folketall = () => F.utvikling([[1800, 1], [1900, 1.6], [1950, 2.5], [1987, 5], [2010, 7], [2022, 8]], { enhet: "milliarder mennesker, avrundet", farge: "bla" });
FIG.by = () => kilde("Hjemme på gården var det ikke jord nok til oss alle fem. Her i byen er det dyrt og trangt, men lillesøster går på skole.", "intervju", "Kvinne, 24 år, " + LAGET);
FIG.toland = () => F.tabell([["", "Land A", "Land B"], ["Barn per kvinne", "5,8", "1,4"], ["Leger per 10 000", "1", "50"], ["Kan lese og skrive", "45 %", "99 %"], ["Bor i by", "20 %", "84 %"]], { hode: true });
samf({
  id: "sf10-levekar", navn: "Levekår i verden", ikon: "🏘️", om: "Hvorfor folk lever ulikt, hvor de bor, og hva befolkningspyramider kan fortelle.",
  forklar: () => [
    { t: "**Levekår** er hvordan folk har det: helse, utdanning, inntekt, bolig og trygghet. De varierer mye mellom land, og også innenfor hvert land. **HDI** er en indeks fra FN som slår sammen levealder, utdanning og inntekt.", f: FIG.levealder() },
    { t: "**Hvorfor er det forskjeller?** Se etter tre slags årsaker som virker sammen: *politiske* (krig, korrupsjon, stabilt styre), *geografiske* (klima, kyst, ressurser) og *historiske* (kolonitid, slaveri, gamle konflikter).", f: spalter([["Politiske", "bla", ["Styresett", "Krig eller fred", "Hvordan penger fordeles"]], ["Geografiske", "gronn", ["Klima og jord", "Tilgang til hav", "Naturressurser"]], ["Historiske", "oransje", ["Kolonitid", "Når industrien kom", "Gamle grenser"]]]) },
    { t: "**Bosetting:** Mennesker bor tettest der det er vann, god jord, havner og arbeid. Derfor bor nesten alle i Egypt langs Nilen. Etter den vanligste måten å regne på bor mer enn halvparten av verdens befolkning i byer, og andelen vokser." },
    { t: "En **befolkningspyramide** viser hvor mange det er i hver aldersgruppe. Er den bred nederst, blir det født mange barn. Da trengs det skoler og, om noen år, arbeid.", f: FIG.ung() },
    { t: "Er pyramiden smal nederst og bred øverst, fødes det få barn, og folk lever lenge. Da blir det flere eldre for hver person i arbeid. Det er en utfordring for velferdsstaten i mange land, også Norge.", f: FIG.gammel() },
    { t: "**Det går framover også.** Barnedødeligheten er mer enn halvert siden 1990, og langt flere går på skole. **Pass på:** Afrika er 54 land med store forskjeller. Et gjennomsnitt skjuler både rike byer og fattige bygder. Fattigdom skyldes ikke at folk er late." }
  ],
  B: `1 # levekår # hvordan folk har det med helse, utdanning, inntekt og trygghet # levekårene
1 # befolkningstetthet # hvor mange mennesker som bor på hver kvadratkilometer # folketetthet
1 # urbanisering # at en større del av befolkningen bor i byer # urbaniseringen
2 # demografi # læren om hvordan befolkningen er satt sammen og endrer seg # demografien
2 # forventet levealder # hvor mange år en nyfødt i gjennomsnitt kan vente å leve # levealder
2 # fødselstall # hvor mange barn som blir født i en befolkning # fødselstallet|fødselsrate
3 # HDI # FNs indeks for levealder, utdanning og inntekt # levekårsindeksen|human development index
3 # eldrebølge # at andelen eldre i befolkningen øker mye # eldrebølgen
3 # skyvefaktor # noe som får folk til å flytte fra et sted # skyvefaktorer|pushfaktor|push-faktor
4 # trekkfaktor # noe som får folk til å flytte til et sted # trekkfaktorer|pullfaktor|pull-faktor
4 # ressursforbannelse # at rike naturressurser gir konflikt og korrupsjon i stedet for velstand # ressursforbannelsen`,
  Q: `1 # Hva menes med levekår? # Hvordan folk har det i livet # Hvor varmt det er i et land|Hvor mange dyr som lever i et område|Hvor gammelt et land er # Helse, skole, bolig, inntekt og trygghet er viktige deler av levekårene.
1 # Hva viser en befolkningspyramide? # Hvor mange det er i hver aldersgruppe # Hvor høye fjellene i landet er|Hvor mye folk tjener|Hvor mange som bor i byer # Den yngste gruppen står nederst og den eldste øverst.
1 # Hvor bor folk tettest? # Der det er vann, god jord og arbeid # Der det er høyest og kaldest|Midt i ørkenene|Der det aldri regner # Elver, kyster og byer har trukket til seg mennesker i tusenvis av år.
1 # Hva er urbanisering? # At flere bor i byer # At flere flytter til gårder|At byene blir mindre|At alle bygger hytte # Rundt 1950 bodde under en tredel av verdens befolkning i byer. Nå er det over halvparten.
1 # Hvor mange mennesker bodde det i verden i 2022? # Rundt 8 milliarder # Rundt 800 millioner|Rundt 2 milliarder|Rundt 80 milliarder # Veksten fortsetter, men går saktere enn før.
1 # Hvor mange land er det i Afrika? # 54 # 1|12|193 # Levekårene varierer mye fra land til land. Derfor bør vi sjelden snakke om «Afrika» som ett sted.
2 # Hva måler HDI? # Levealder, utdanning og inntekt # Vær, vind og nedbør|Antall soldater, skip og fly|Hvor glade folk er i landet sitt # Indeksen går fra 0 til 1. Norge har lenge ligget blant de øverste.
2 # Hva kan være en geografisk årsak til at et land har lite handel? # Landet mangler kyst og havner # Landet har mange museer|Landet var en koloni|Landet har korrupte ledere # Varer må da fraktes gjennom naboland, og det gjør dem dyrere. Kolonitid er en historisk årsak, og korrupte ledere er en politisk.
2 # Hva er en politisk årsak til dårlige levekår? # Korrupsjon hos dem som styrer # Lite regn|Bratte fjell|Lang avstand til havet # Når penger til skoler og sykehus forsvinner, rammer det dem som har minst fra før.
2 # Hva er en historisk årsak til fattigdom i flere land? # Kolonimakter tok råvarer og bygde få skoler # Jorda er for tørr|Det er langt til nærmeste havn|Regjeringen ble valgt i fjor # Virkningene kan vare lenge etter at landet er blitt selvstendig.
2 # Hva kan få fødselstallene til å synke? # Mer utdanning|Bedre helse for barn|Tilgang til prevensjon # Kaldere vintre|Kortere skoledager # Når flere barn vokser opp, og flere kvinner har utdanning og arbeid, velger mange å få færre barn.
2 # Hvorfor bor nesten alle i Egypt langs Nilen? # Resten av landet er for det meste ørken # Loven sier at de må|Der er det kaldest|Nilen er det eneste stedet med olje # Elva gir vann og fruktbar jord. Slik former geografien hvor folk bor.
2 # Hva er en skyvefaktor? # Noe som får folk til å flytte bort # Noe som lokker folk til et sted|En maskin i jordbruket|En ny aldersgruppe # Krig, arbeidsledighet og tørke er eksempler. Trekkfaktorer er for eksempel jobb, familie og trygghet.
3 # Hvorfor får mange familier i fattige land flere barn? # Barn kan hjelpe til og sikre foreldrene når de blir gamle # Det er billig med klær|Loven krever minst fem barn|Barna får lønn av staten fra de er små # Der det ikke finnes pensjon, er barna tryggheten. Når helsetilbudet og skolene blir bedre, synker fødselstallene som regel.
3 # Hvorfor kan et land med mye olje likevel ha mange fattige? # Inntektene kan havne hos noen få # Olje er lite verdt|Oljen gjør jorda kald|Olje kan ikke selges til andre land # Det avgjørende er hvordan pengene blir styrt. Åpenhet, lover og fordeling betyr mye.
3 # Hvorfor er en stor andel eldre en utfordring for velferdsstaten? # Færre i arbeid skal betale for flere som trenger omsorg # Eldre har ikke stemmerett|Eldre betaler ikke skatt av pensjonen|Sykehusene er bare for unge # Mulige svar er at flere jobber lenger, bruk av ny teknologi, innvandring eller høyere skatter. Folk er uenige om hva som er best.
3 # Hvorfor kan gjennomsnittsinntekt gi et feil bilde? # Noen få svært rike trekker tallet opp # Gjennomsnitt kan ikke regnes ut for land|Tallet gjelder bare barn|Inntekt har ingenting med levekår å gjøre # Se også på fordelingen eller medianen, altså den som er i midten.
3 # Hva kan et ungt folketall gi et land hvis det lykkes med skole og arbeid? # Mange i arbeid og økt velstand # Færre som betaler skatt|Mindre behov for boliger|Flere pensjonister med en gang # Flere land i Øst-Asia opplevde dette. Uten skole og jobber kan det samme folketallet gi arbeidsledighet og uro.
3 # Hvordan kan krig påvirke befolkningen i lang tid? # Unge mister skolegang, og mange flytter ut # Alle får høyere lønn etterpå|Levealderen øker|Fødselstallene påvirkes aldri # Pyramiden kan få hakk der det mangler folk i en aldersgruppe.
4 # Hva forteller denne pyramiden om landet? # Det blir født mange barn # Det er flest eldre|Folketallet kommer trolig til å synke|Det er få unge # Den er svært bred nederst. Landet trenger mange lærere nå og mange arbeidsplasser om noen år. # Se på det nederste laget. # ung
4 # Hva bør et land med denne pyramiden planlegge for? # Flere plasser i eldreomsorgen # Mange nye barneskoler|Færre sykehus|Lavere pensjonsalder for alle # Den øverste gruppen er størst. Mange vil trenge pleie, mens færre kommer inn i arbeidslivet. # Hvilken gruppe er størst? # gammel
4 # Hvor stor er forskjellen i forventet levealder mellom Japan og Nigeria i diagrammet? # Rundt 31 år # Rundt 5 år|Rundt 12 år|Rundt 54 år # 85 − 54 = 31. En av grunnene er at flere små barn dør i Nigeria. Det trekker gjennomsnittet mye ned. # Trekk det laveste tallet fra det høyeste. # levealder
4 # Hva viser utviklingen i folketallet? # Veksten var raskest etter 1950 # Folketallet var høyest i 1900|Veksten var jevn hele tiden|Folketallet har sunket siden 1987 # Fra 1800 til 1900 kom det 0,6 milliarder til. Fra 1950 til 2022 kom det 5,5 milliarder. Medisin, rent vann og mer mat er viktige årsaker. # Når er linjen brattest? # folketall
4 # Hva er skyvefaktoren i fortellingen? # For lite jord til alle # Skole for søsteren|Høye priser i byen|Trange boliger # Skolen er en trekkfaktor. Prisene og trangboddheten er ulemper ved det nye stedet. # Hvorfor måtte hun dra hjemmefra? # by
4 # Hva er den mest sannsynlige forklaringen på forskjellen i barn per kvinne i tabellen? # Færre i Land A har fått skolegang # Land A har flere leger|Folk i Land B er eldre enn 100 år|Land A har flere byer # Tabellen viser at under halvparten kan lese og skrive i Land A. Utdanning henger tett sammen med fødselstall, men flere ting virker inn. # Sammenlign de andre radene i tabellen. # toland
5 # To naboland har samme klima og jord. Det ene er rikt, det andre fattig. Hvor bør du lete etter forklaringen? # I politikk og historie # I temperaturen|I antall regndager|I hva slags jord de har # Når de geografiske forholdene er like, må noe annet gjøre forskjellen. Nord- og Sør-Korea er et kjent eksempel.
5 # Et land bygger en stor havn og en jernbane fra innlandet. Hva vil trolig skje med bosettingen? # Flere vil flytte til området rundt havnen # Alle flytter til fjellene|Ingenting, for folk flytter aldri på grunn av arbeid|Byene i innlandet blir de største i verden # Transport gir handel og arbeidsplasser. Det er en sterk trekkfaktor.
5 # En hjelpeorganisasjon har råd til ett tiltak i en landsby med høy barnedødelighet. Hvilket tiltak påvirker flest levekår samtidig? # En brønn med rent vann nær skolen # En statue av en kjent person|En større parkeringsplass|En festival om sommeren # Rent vann gir mindre sykdom, og barn som ellers måtte hente vann, får tid til skole. Folk på stedet bør være med og bestemme.
5 # «Folk i fattige land er fattige fordi de arbeider for lite.» Hva er den beste innvendingen? # Mange jobber svært lange dager for lite betaling # Alle land er like rike|Arbeid finnes bare i Europa|Fattigdom er et valg landet tar # Lønn, utdanning, helse, handel og styresett avgjør hva arbeidet gir igjen.
5 # Et land har fått høyere snittinntekt, men levealderen har ikke økt. Hva er et godt spørsmål for å forklare det? # Hvem har fått de økte inntektene? # Hvor mange flagg har landet hatt?|Hvilken farge har pengesedlene?|Hvor langt er det til månen? # Hvis veksten bare når noen få, får ikke folk flest bedre helse.`,
  P: `1 # Levekårene kan variere mye innenfor ett land. # Alle i et rikt land har det like godt.
1 # Over halvparten av verdens befolkning bor i byer. # Nesten ingen i verden bor i byer.
2 # En pyramide som er bred nederst, viser mange barn. # En pyramide som er bred nederst, viser mange eldre.
2 # HDI ser på mer enn bare penger. # HDI viser bare hvor mye penger et land har.
3 # Barnedødeligheten i verden har gått ned siden 1990. # Barnedødeligheten i verden har økt kraftig siden 1990.
3 # Kolonitiden kan fortsatt påvirke levekår i dag. # Kolonitiden er så lenge siden at den ikke betyr noe for levekårene.
4 # Geografi påvirker levekår, men bestemmer dem ikke alene. # Geografien avgjør alltid om et land blir rikt eller fattig.
4 # Et ungt folketall kan være både en mulighet og en utfordring. # Et ungt folketall er alltid en ulempe for et land.
5 # Lik inntekt i to land kan gi ulike levekår. # To land med lik inntekt har alltid like gode levekår.`,
  R: `23 # Sett stegene i rekkefølge, slik befolkningen har endret seg i mange land. # Det fødes mange barn, og mange dør tidlig|Bedre helse gjør at flere barn vokser opp|Folketallet vokser raskt|Familiene får færre barn|Andelen eldre øker # Norge har vært gjennom alle disse stegene.
45 # Sett leddene i rekkefølge, fra skole til velstand. # Flere jenter får gå på skole|Flere kvinner får betalt arbeid|Familiene får bedre råd|Barna får bedre mat og helse|Neste generasjon lærer mer # Slik kan ett tiltak virke i flere ledd.`,
  A: `123 # Koble eksempelet til riktig type årsak. # Landet mangler kyst = Geografisk årsak|Kolonimakten tok råvarene = Historisk årsak|Lederne stjeler av skattepengene = Politisk årsak|Verdensprisen på kaffe faller = Økonomisk årsak
345 # Koble tallet til det det kan fortelle. # Høyt fødselstall = Landet trenger mange skoler|Høy andel over 65 år = Behovet for omsorg vokser|Lav andel som kan lese = Mange har manglet skolegang|Høy befolkningstetthet = Folk bor tett|Stor barnedødelighet = Helsetilbudet er for dårlig`,
  Y: `12 # FNs indeks for levekår heter [HDI|EØS|ILO]. Den måler levealder, utdanning og [inntekt|vær|avstand]. # Den går fra 0 til 1, der 1 er høyest.
2 # Krig er en [skyvefaktor|trekkfaktor|høydefaktor], mens jobb og familie et annet sted er en [trekkfaktor|skyvefaktor|høydefaktor]. # Som regel virker flere faktorer sammen når folk flytter.
3 # En pyramide som er bred nederst, viser et [ungt|gammelt|lite] folketall. Er den bredest øverst, har landet mange [eldre|barn|byer]. # Niger har et svært ungt folketall, Japan et gammelt.
45 # Når oljepenger gir korrupsjon i stedet for velstand, kalles det [ressursforbannelse|urbanisering|eldrebølge]. Det viser at [styringen|temperaturen|avstanden] av inntektene betyr mye. # Norge har satt av oljepenger i et fond som er åpent for innsyn.`,
  M: `34 # Trykk på TREKKFAKTORENE. # Avlingen sviktet to år på rad.|*Det er ledige jobber på fabrikken.|Det var ikke lenger trygt i dalen.|*Tanten min bor der alt.|*Skolen i byen er gratis. # Avling og utrygghet skyver folk bort fra stedet de bor.`,
  S: [
    { g: "1234", sp: "Hva slags årsak til gode eller dårlige levekår er dette?", sp1: "Hva slags årsak er dette?", k: ["Politisk", "Geografisk", "Historisk"], hint: "Handler det om styring, om naturen eller om noe som skjedde for lenge siden?", t: `0 # Regjeringen bruker lite penger på skoler # Det er et valg politikerne tar
0 # Borgerkrig i landet nå # Krig er en politisk årsak
0 # Frie valg og aviser som kan kritisere # Godt styresett gir ofte bedre levekår
0 # Korrupsjon i departementene # Penger til folket forsvinner
1 # Landet har mye fruktbar jord # Jorda er en naturressurs
1 # Lange tørkeperioder # Klimaet gjør det vanskelig å dyrke mat
1 # Landet har ingen kyst # Det gjør handel dyrere
1 # Store mengder kobber i fjellet # Naturressurser er en del av geografien
2 # Grensene ble trukket av kolonimakter # Grensene ble bestemt for over hundre år siden
2 # Industrien kom tidlig, på 1800-tallet # Landet har hatt lang tid til å bygge seg opp
2 # Millioner av mennesker ble solgt til slaveri # Handelen skadet samfunnene i lang tid
2 # Kolonimakten bygde nesten ingen skoler # Virkningen varte etter frigjøringen` },
    { g: "345", sp: "Passer dette best til et land med mange unge eller et land med mange eldre?", sp1: "Mange unge eller mange eldre?", k: ["Mange unge", "Mange eldre"], t: `0 # Skolene har 60 elever i klassen # Det er flere barn enn plasser
0 # Folketallet vokser raskt # Mange får barn de neste årene
0 # Landet må skape millioner av nye jobber # Store årskull skal ut i arbeid
0 # Pyramiden er bredest nederst # Den yngste gruppen er størst
0 # Hver kvinne får i snitt nesten seks barn # Høye fødselstall gir et ungt folketall
1 # Barneskoler blir gjort om til omsorgsboliger # Det er færre barn og flere eldre
1 # Politikerne vil at folk skal pensjonere seg senere # Da får landet flere i arbeid
1 # Hver kvinne får i snitt 1,3 barn # Lave fødselstall gjør befolkningen eldre
1 # Sykehjemmene mangler ansatte # Behovet for omsorg vokser
1 # Folketallet begynner å synke # Det dør flere enn det blir født` }
  ],
  X: [["345", 1.3, (r, n) => {
    const ung = r.sjanse(.5), l = (ung ? UNG : GAM).map(([a, b, c]) => [a, Math.max(1, Math.round(b * (.88 + r.tall() * .24) * 2) / 2), Math.max(1, Math.round(c * (.88 + r.tall() * .24) * 2) / 2)]);
    const sp = r.av([
      ["Hva trenger dette landet trolig mest av de neste ti årene?", ung ? "Lærere og klasserom" : "Helsearbeidere og omsorgsplasser", ung ? ["Sykehjem for eldre", "Færre arbeidsplasser", "Flere som går av med pensjon"] : ["Nye barneskoler overalt", "Flere lekeplasser", "Lærebøker for store årskull"]],
      ["Hva er mest sannsynlig om dette landet?", ung ? "Kvinnene får mange barn hver" : "Folk lever lenge og får få barn", ung ? ["Kvinnene får ett eller to barn hver", "Halvparten er over 60 år", "Folketallet synker raskt"] : ["Halvparten er under 15 år", "Folketallet vokser svært raskt", "Forventet levealder er rundt 50 år"]],
      ["Hvilket av landene kan pyramiden passe til?", ung ? "Niger" : "Japan", ung ? ["Japan", "Italia", "Norge"] : ["Niger", "Uganda", "Mali"]]
    ]);
    return { type: "valg", sp: sp[0], fig: F.pyramide(l, { d: 0 }), svar: sp[1], feil: sp[2], hint: "Hvor er pyramiden bredest?", losning: ung ? "Pyramiden er bredest nederst. Det betyr mange barn og et ungt folketall." : "Pyramiden er bredest øverst. Det betyr få barn og mange eldre." };
  }], ["234", .8, landK([
    ["afrika", "EG", "Trykk på landet der nesten alle bor langs Nilen, nær Middelhavet.", "Resten av Egypt er for det meste ørken."],
    ["afrika", "NE", "Trykk på Niger, som har et av verdens yngste folketall. Landet ligger nord for Nigeria.", "Rundt halvparten av innbyggerne i Niger er under 15 år."],
    ["afrika", "NG", "Trykk på landet med flest innbyggere i Afrika. Det ligger innerst i Guineabukta.", "Nigeria har over 200 millioner innbyggere."],
    ["asia", "JP", "Trykk på øyriket øst i Asia der folk lever svært lenge og mange er eldre.", "I Japan er nesten tre av ti over 65 år."],
    ["asia", "IN", "Trykk på landet som gikk forbi Kina i folketall i 2023.", "India har over 1,4 milliarder innbyggere."],
    ["asia", "BD", "Trykk på det tett befolkede landet ved deltaet til Ganges, nesten helt omgitt av India.", "Bangladesh har svært fruktbar jord, men er utsatt for flom."],
    ["asia", "MN", "Trykk på det store landet som bare grenser til Russland og Kina. Det bor svært få per kvadratkilometer der.", "Mongolia har tørt og kaldt innlandsklima og ingen kyst."]
  ])]],
  rask: `Bor i by # Urbanisering # Demografi|Migrasjon|Integrering
Land i Afrika # 54 # 12|27|193
Folk i verden, 2022 # 8 milliarder # 2 milliarder|800 millioner|15 milliarder
FNs levekårsindeks # HDI # BNP|ILO|EØS
Bred nederst # Mange barn # Mange eldre|Mange byer|Få barn
Bred øverst # Mange eldre # Mange barn|Få eldre|Mange byer
Får folk til å dra # Skyvefaktor # Trekkfaktor|Eldrebølge|Indeks
Lokker folk til seg # Trekkfaktor # Skyvefaktor|Årskull|Tetthet
Lære om befolkning # Demografi # Geologi|Økologi|Biologi
Flest innbyggere # India # Japan|Norge|Brasil`
});

/* ============================== ARBEID, INNTEKT OG FORBRUK ============================== */
FIG.lonn = () => F.tabell([["Lønnsslipp", "Beløp"], ["Timelønn", "160 kr"], ["Timer", "20"], ["Bruttolønn", "3200 kr"], ["Skattetrekk", "0 kr"], ["Utbetalt", "3200 kr"]], { hode: true });
FIG.budsjett = () => F.tabell([["Budsjettet til Marius", "Inn", "Ut"], ["Deltidsjobb", "2400", ""], ["Mat og kino", "", "900"], ["Mobil", "", "350"], ["Klær", "", "700"], ["Sparing", "", "600"]], { hode: true });
FIG.lan = () => F.kilde("Lån 10 000 kr på minutter! Ingen sikkerhet. Effektiv rente 36,8 %. Ved 10 000 kr over 1 år betaler du til sammen 11 800 kr.", { slag: "reklame", hvem: "Bank, " + LAGET });
FIG.kjop = () => F.kilde("Bare 5 plasser igjen til denne prisen! Tilbudet går ut om 04:59.", { slag: "nett", hvem: "Nettbutikk, " + LAGET });
FIG.kontrakt = () => kilde("Arbeidstid: tirsdager 16–19. Lønn: 150 kr per time, betalt den 15. i måneden. Prøvetid: 3 måneder.", "Fra en arbeidskontrakt", "Utdrag, " + LAGET);
FIG.gjeld = () => F.flyt(["Kjøper nå, betaler senere", "Glemmer regningen", "Får purring og gebyr", "Saken går til inkasso", "Betalingsanmerkning: vanskelig å få lån og abonnement"], { farger: ["bla", "oransje", "oransje", "rod", "rod"] });
samf({
  id: "sf10-arbeid", navn: "Arbeid og privatøkonomi", ikon: "💼", om: "Første jobb, lønn og skatt, lån og sparing, og hva penger har å si for livet.",
  forklar: () => [
    { t: "**Arbeid** gir inntekt, men også fellesskap, mestring og faste rammer. Du kan ha lett arbeid fra du er 13 år. Er du under 15 eller går i grunnskolen, må foresatte si ja. Arbeidet må ikke gå ut over skolen." },
    { t: "Du har krav på skriftlig **arbeidskontrakt**. Der står lønn, arbeidstid og oppgaver. **Bruttolønn** er lønnen før skatt, og **nettolønn** er det du får utbetalt. Med *frikort* kan du i 2026 tjene inntil 100 000 kroner i året uten å betale skatt.", f: FIG.lonn() },
    { t: "**Budsjett** er en plan for penger inn og penger ut. Skriv først det du *må* betale, så det du *vil* spare, og til slutt det du kan bruke fritt. Får du et minus, må noe endres.", f: FIG.budsjett() },
    { t: "**Lån koster.** Renten er prisen på å låne penger. *Effektiv rente* tar med alle gebyrene, så den er best å sammenligne. Forbrukslån og «kjøp nå, betal senere» kan bli svært dyrt. Under 18 år kan du ikke ta opp lån på egen hånd.", f: FIG.gjeld() },
    { t: "**Rettigheter når du handler:** På nettet har du vanligvis 14 dagers *angrerett*. Er det feil på varen, kan du *reklamere* i minst to år, og i fem år for ting som er ment å vare lenge, som en mobil." },
    { t: "**Levestandard og livskvalitet er ikke det samme.** Levestandard er det vi har. Livskvalitet er hvordan vi har det. Trygg økonomi betyr mye for begge. **Pass på:** Økonomien i en familie sier ingenting om hvor mye folk er verdt, og barn har aldri ansvar for den." }
  ],
  B: `1 # budsjett # en plan for hvor mye penger som kommer inn og går ut # budsjettet
1 # bruttolønn # lønnen før skatten er trukket fra # brutto|bruttolønnen
1 # nettolønn # det du får utbetalt etter skatt # netto|nettolønnen
2 # frikort # et skattekort som lar deg tjene inntil en viss sum uten å betale skatt # frikortet
2 # rente # prisen du betaler for å låne penger # renter|renten
2 # angrerett # retten til å levere tilbake noe du har kjøpt på nettet # angreretten
2 # reklamasjon # å klage på en vare fordi det er noe galt med den # reklamere
3 # effektiv rente # renten når alle gebyrer og kostnader er regnet med # =
3 # tariffavtale # en avtale om lønn og arbeidsforhold mellom fagforening og arbeidsgiver # tariffavtaler
3 # inkasso # at et firma krever inn penger som ikke er betalt i tide # inkassosak
4 # prisvekst # at varer og tjenester blir dyrere, slik at pengene blir mindre verdt # inflasjon
4 # livskvalitet # hvor godt en person opplever at livet er # livskvaliteten`,
  H: `1899 # LO stiftes # Landsorganisasjonen i Norge ble stiftet
1919 # Åtte timers dag # åtte timers arbeidsdag ble lov i Norge
1967 # Folketrygden # folketrygden begynte å gjelde
1977 # Arbeidsmiljøloven # arbeidsmiljøloven ble vedtatt
1978 # Sykelønn # norske arbeidstakere fikk full lønn fra første sykedag`,
  Q: `1 # Hva er nettolønn? # Lønnen etter skatt # Lønnen før skatt ~ Det er bruttolønn.|Lønn for arbeid på internett|Lønnen til sjefen # Det er nettolønnen du kan bruke. Derfor er det den du setter inn i budsjettet.
1 # Hva er et budsjett? # En plan for penger inn og ut # En kvittering fra butikken|Et lån i banken|En liste over ting du ønsker deg # Et regnskap viser hva som faktisk skjedde. Et budsjett viser hva du planlegger.
1 # Hva har du krav på når du begynner i en jobb? # En skriftlig arbeidskontrakt # En firmabil|Fri hver fredag|Høyere lønn enn alle andre # Kontrakten verner både deg og arbeidsgiveren. Ta vare på den.
1 # Hvor gammel må du være for å ha en vanlig, lett deltidsjobb? # 13 år # 7 år|10 år|21 år # Før du fyller 15, og mens du går på grunnskolen, må foresatte også si ja.
1 # Hva er rente på et lån? # Prisen for å låne penger # En gave fra banken|Et nytt navn på lønn|Pengene du får tilbake når varen er feil # Når du sparer, er det omvendt: Da betaler banken deg rente.
1 # Hvor lenge har du vanligvis angrerett når du kjøper noe på nettet? # 14 dager # 2 dager|5 år|Til du har brukt varen i ett år # Noen varer er unntatt, for eksempel ferskvarer og spillkoder du har tatt i bruk.
2 # Hva bruker staten skatt til? # Skoler|Sykehus|Pensjoner # Private ferieturer|Gevinster i pengespill # Skatt betaler fellesskapets goder. Folk er uenige om hvor høy den bør være.
2 # Hvor mye kan du i 2026 tjene i året uten å betale skatt når du har frikort? # Inntil 100 000 kroner # Inntil 10 000 kroner|Inntil 500 000 kroner|Så mye du vil # Tjener du mer, må du bytte til skattekort. Beløpet blir endret innimellom, så sjekk alltid hos Skatteetaten.
2 # Hva er forskjellen på angrerett og reklamasjon? # Angrerett krever ingen grunn, reklamasjon krever en feil # Angrerett gjelder i butikk, reklamasjon på nettet|Angrerett varer lengst|De betyr det samme # Er varen ødelagt etter ett år, er det reklamasjon du skal bruke.
2 # Hvorfor bør du se på den EFFEKTIVE renten når du sammenligner lån? # Den tar med gebyrene # Den er alltid lavest|Den gjelder bare det første året|Den viser hva naboen betaler # Et lån med lav rente og høye gebyrer kan bli dyrere enn det ser ut til.
2 # Hva gjør en fagforening? # Forhandler om lønn og arbeidsforhold for medlemmene # Ansetter sjefene i firmaet|Vedtar lover om skatt|Selger varer til medlemspris # Rundt halvparten av arbeidstakerne i Norge er medlem i en fagforening.
2 # Hva skjer med pengene når prisene stiger, men lønnen er den samme? # Du kan kjøpe mindre for lønnen # Du kan kjøpe mer for lønnen|Ingenting blir annerledes|Skatten forsvinner # Det kalles prisvekst eller inflasjon. Det avgjørende er hva lønnen kan kjøpe, ikke bare hvor mange kroner det er.
2 # Hva kan skje hvis du lar være å betale en regning over lang tid? # Gebyr|Inkasso|Betalingsanmerkning # Regningen blir slettet|Du får høyere lønn # Kontakt dem du skylder penger, så tidlig som mulig. Ofte kan man få en betalingsplan.
3 # Hvorfor er «kjøp nå, betal senere» risikabelt? # Det er lett å miste oversikten over hva man skylder # Varen blir alltid ødelagt|Det er forbudt i Norge|Man får ikke varen før etter ett år # Mange små kjøp kan til sammen bli en stor regning, og gebyrene kommer raskt når en frist blir glemt.
3 # Hvorfor er arbeid viktig for mange, utover pengene? # Det gir fellesskap og en følelse av å bidra # Det er forbudt å ikke arbeide|Alle liker jobben sin like godt|Arbeid gjør at man slipper skatt # Mange som mister jobben, forteller at de savner kollegene og de faste rammene.
3 # Hvorfor kan to personer med samme inntekt ha helt ulik økonomi? # De har ulike utgifter og ulik gjeld # De har ulike navn|Den ene må ha regnet feil|Lik inntekt gir alltid lik økonomi # Bosted, barn, lån, sykdom og arv betyr mye.
3 # Hvorfor finnes det egne regler for arbeid når man er under 18 år? # Unge skal vernes mot arbeid som er farlig eller går ut over skolen # Unge jobber saktere enn andre|Unge har ikke lov til å tjene penger|Bedriftene ønsket reglene for å spare # Er du under 18, skal du blant annet ha minst en halv times pause når du jobber mer enn fire og en halv time.
3 # Hvorfor er det lurt å spare en fast sum rett etter lønning? # Da er pengene satt av før de blir brukt # Da slipper man å føre budsjett|Da vokser lønnen|Da får man alltid høyere rente # Venter man til slutten av måneden, er det ofte ingenting igjen.
3 # Hva er forskjellen på levestandard og livskvalitet? # Levestandard er hva vi har, livskvalitet hvordan vi har det # Levestandard gjelder dyr, livskvalitet gjelder mennesker|Levestandard er gratis, livskvalitet koster penger|Ingen forskjell # Forskning viser at mer penger betyr mest for dem som har lite fra før.
4 # Går budsjettet til Marius i pluss eller minus? # Minus 150 kroner # Pluss 150 kroner|Det går akkurat opp|Minus 600 kroner # 900 + 350 + 700 + 600 = 2550. Han får inn 2400, så han mangler 150 kroner. # Legg sammen alt som går ut. # budsjett
4 # Hva er viktigst å legge merke til i lånereklamen? # At lånet koster 1800 kroner på ett år # At det går på minutter|At det ikke trengs sikkerhet|At banken er norsk # 11 800 − 10 000 = 1800. Raskt og enkelt er det reklamen vil at du skal huske. Prisen er det du bør huske. # Hvor mye betaler du til sammen, sammenlignet med det du låner? # lan
4 # Hvilket salgsknep brukes på nettsiden? # Å skape hastverk # Å vise til en ekspert|Å fortelle om ulemper|Å sammenligne med andre butikker # Nedtelling og «bare 5 igjen» får folk til å kjøpe før de har tenkt. Slike opplysninger er noen ganger usanne, og da er det ulovlig. # Hvordan føles det å se klokken telle ned? # kjop
4 # Du har jobbet tre tirsdager. Hvor mye skal du ha i bruttolønn etter kontrakten? # 1350 kroner # 450 kroner|900 kroner|2850 kroner # Tre timer hver gang i tre uker er 9 timer. 9 · 150 = 1350. # Hvor mange timer er det fra 16 til 19? # kontrakt
4 # Når i figuren er det enklest og billigst å rydde opp? # Før det første gebyret kommer # Når saken er hos inkasso|Når man har fått betalingsanmerkning|Det koster like mye hele veien # Hvert steg legger til flere kostnader. Å ta kontakt tidlig hjelper nesten alltid. # Hva skjer med prisen for hvert steg? # gjeld
5 # Sjefen din på kafeen sier at du skal jobbe gratis i tre uker «for opplæring». Hva er riktig? # Opplæring er arbeid og skal betales # Det er vanlig, så det må være lov|Du må godta det hvis du er under 18|Du kan bare få halv lønn # Snakk med foresatte, Arbeidstilsynet eller en fagforening. LO har også en sommerpatrulje som hjelper unge.
5 # Aisha vil kjøpe mobil til 6000 kroner. Hun kan betale nå, eller 330 kroner i måneden i to år. Hvor mye mer koster det å dele opp? # 1920 kroner # 330 kroner|660 kroner|7920 kroner # 330 · 24 = 7920. 7920 − 6000 = 1920.
5 # Et land innfører kortere arbeidsuke med samme lønn. Hva bør undersøkes for å vurdere om det er en god idé? # Hva som skjer med helse, kostnader og hvor mye som blir gjort # Hvilken ukedag folk liker best|Om nabolandet har finere kontorer|Hva sjefene heter # Noen legger vekt på livskvalitet, andre på hva det koster. Forsøk gir bedre grunnlag enn antakelser.
5 # «Den som er fattig, kan takke seg selv.» Hva er det beste svaret? # Sykdom, arbeidsledighet og oppvekst påvirker økonomien mye # Alle fattige har brukt for mye på klær|Fattigdom finnes ikke i Norge|Penger betyr ingenting for noen # Folk tar valg, men vi starter ikke med de samme mulighetene. Derfor har vi blant annet folketrygd og gratis skole.
5 # Du får 200 kroner mer i lønn, men prisene på alt du kjøper, har steget med 300 kroner i måneden. Hva har skjedd? # Du har fått dårligere råd # Du har fått bedre råd|Økonomien din er uendret|Du betaler mindre skatt # Kjøpekraften din har gått ned med 100 kroner i måneden.`,
  P: `1 # Bruttolønn er lønnen før skatt. # Bruttolønn er det du får utbetalt etter skatt.
1 # Du kan bruke angreretten uten å oppgi en grunn. # Du må ha en god grunn for å bruke angreretten.
2 # Opplæring på jobben skal betales. # Arbeidsgiveren kan la være å betale for opplæring.
2 # Et lån med mange gebyrer får høyere effektiv rente. # Gebyrer har ingenting med den effektive renten å gjøre.
2 # Man må være 18 år for å ta opp lån på egen hånd. # Man kan ta opp forbrukslån når man er 15 år.
3 # Reklame er laget for å få oss til å ønske oss noe. # Reklame er laget for å gi oss nøytral informasjon.
3 # Uventede utgifter er en god grunn til å ha en buffer. # Den som har et budsjett, får aldri uventede utgifter.
4 # Økt inntekt gir ofte mest ekstra livskvalitet til dem som har minst. # Livskvaliteten øker like mye for alle når inntekten øker.
5 # Økonomien vår påvirkes både av egne valg og av samfunnet rundt. # Økonomien vår avhenger bare av egne valg.`,
  R: `23 # Sett stegene i rekkefølge når du skal lage et budsjett. # Skriv ned inntektene|Trekk fra det du må betale|Sett av til sparing|Bruk resten på det du har lyst på # Når sparingen kommer før lystkjøpene, blir den faktisk gjennomført.
34 # Sett stegene i rekkefølge for en ubetalt regning. # Forfallsdatoen går ut|Du får en purring|Saken blir sendt til inkasso|Du får en betalingsanmerkning # For hvert steg blir summen høyere.
45 # Sett stegene i rekkefølge når mobilen slutter å virke etter tre år. # Finne kvitteringen|Beskrive feilen skriftlig til butikken|Gi butikken mulighet til å reparere|Be om hjelp fra forbrukermyndighetene hvis dere ikke blir enige # For en mobil er fristen for å reklamere fem år.`,
  A: `123 # Koble ordet til situasjonen. # Bruttolønn = 160 kroner i timen før skatt|Angrerett = Skoene fra nettbutikken er fine, men du ville ikke ha dem|Reklamasjon = Skjermen sluttet å virke etter et halvt år|Rente = Du betaler tilbake mer enn du lånte|Budsjett = Planen din for neste måned
345 # Koble utgiften til riktig type. # Husleie = Fast og nødvendig|Strøm = Nødvendig, men varierer|Strømmetjeneste = Fast, men kan sies opp|Kinobillett = Frivillig og av og til|Tannlege etter et uhell = Uventet`,
  Y: `12 # Lønnen før skatt heter [bruttolønn|nettolønn|sykelønn]. Det du får utbetalt, heter [nettolønn|bruttolønn|timelønn]. # Husk: netto er nede på kontoen.
2 # Er det feil på varen, kan du [reklamere|angre|streike]. For en mobil er fristen [fem år|fem dager|én måned]. # For varer som ikke er ment å vare så lenge, er fristen to år.
3 # Den [effektive|laveste|nominelle] renten tar med gebyrene. Derfor er den best når du skal [sammenligne lån|søke jobb|skrive budsjett]. # Banker har plikt til å oppgi den i reklame.
45 # Når prisene stiger mer enn lønnen, går [kjøpekraften|skatteplikten|angreretten] ned. Det rammer mest dem som har [lav|høy|fast] inntekt. # De bruker en større del av pengene på mat, strøm og bolig.`,
  M: `34 # Trykk på utgiftene som er NØDVENDIGE. # *Husleie|Nye joggesko i en farge til|*Mat|Billetter til konsert|*Strøm # Hva som er nødvendig, kan diskuteres. Men bolig, mat og strøm må nesten alle betale.`,
  S: [
    { g: "1234", sp: "Er dette lov når den som jobber, er 15 år og går i 10. klasse?", sp1: "Er dette lov for en 15-åring i 10. klasse?", k: ["Lov", "Ikke lov"], hint: "Tenk på om arbeidet er lett og trygt, og om det går ut over skolen.", t: `0 # Selge is på kiosken lørdag ettermiddag # Det er lett arbeid utenom skoletiden
0 # Dele ut aviser to timer etter skolen # To timer på en skoledag er innenfor grensen
0 # Passe barn hos naboen en kveld til klokken 20 # Arbeidet er lett og er over før klokken 20
0 # Få betalt for opplæringen # Opplæring er arbeid
0 # Be om skriftlig kontrakt # Det har alle arbeidstakere rett til
1 # Jobbe i butikken klokken 23 på en tirsdag # Ungdom i skolepliktig alder skal ikke jobbe mellom klokken 20 og 06
1 # Jobbe i skoletiden fordi butikken mangler folk # Arbeidet skal ikke gå ut over skolen
1 # Betjene en farlig sag på et sagbruk # Unge skal ikke gjøre farlig arbeid
1 # Jobbe seks timer hver dag i en vanlig skoleuke # Grensen er to timer på dager med skole
1 # Jobbe uten lønn de første ti vaktene # Alt arbeid skal betales` },
    { g: "345", sp: "Påvirker dette mest levestandard eller livskvalitet?", sp1: "Mest levestandard eller livskvalitet?", k: ["Mest levestandard", "Mest livskvalitet"], hint: "Handler det om hva man har, eller hvordan man har det?", t: `0 # Å ha råd til en større leilighet # Bolig er en del av levestandarden
0 # Å eie to biler # Det handler om materielle ting
0 # Å få høyere lønn # Mer penger gir høyere levestandard
0 # Å kjøpe ny TV # Det er forbruk
0 # Å dra på en dyr ferie hvert år # Det krever høy inntekt
1 # Å ha noen å snakke med når det er tungt # Gode relasjoner betyr mye for hvordan vi har det
1 # Å føle at arbeidet er meningsfullt # Mening er en del av livskvaliteten
1 # Å sove godt og føle seg frisk # Helse påvirker hvordan vi opplever livet
1 # Å ha tid til venner # Fellesskap gir livskvalitet
1 # Å føle seg trygg der man bor # Trygghet er en del av livskvaliteten` }
  ],
  X: [["12345", 2.4, (r, n) => {
    const v = r.av(n < 3 ? ["lonn", "igjen"] : n < 5 ? ["skatt", "avbetaling", "spar"] : ["avbetaling", "kjopekraft", "skatt"]), navn = r.av(["Amina", "Jonas", "Leila", "Mathias", "Thuy", "Emre", "Sofie", "Isak", "Zofia", "Noor"]);
    if (v === "lonn") { const t = r.hel(13, 18) * 10, h = r.hel(3, 12); return { type: "tall", sp: `${navn} tjener ${t} kroner i timen og jobber ${h} timer. Hvor mye blir bruttolønnen?`, svar: t * h, enhet: "kr", losning: `${h} · ${t} = ${t * h} kroner.` }; }
    if (v === "igjen") { const inn = r.hel(15, 30) * 100, a = r.hel(3, 6) * 100, b = r.hel(2, 5) * 100; return { type: "tall", sp: `${navn} får inn ${inn} kroner i måneden, bruker ${a} kroner på mat og ${b} kroner på mobil og sparer resten. Hvor mye sparer ${navn}?`, svar: inn - a - b, enhet: "kr", losning: `${a} + ${b} = ${a + b}. ${inn} − ${a + b} = ${inn - a - b} kroner.` }; }
    if (v === "skatt") { const br = r.hel(12, 40) * 1000, p = r.av([10, 15, 20, 25, 30]), sk = br * p / 100; return { type: "tall", sp: `${navn} har ${br} kroner i bruttolønn. Arbeidsgiveren trekker ${p} prosent i skatt. Hvor mye er nettolønnen?`, svar: br - sk, enhet: "kr", hint: "Finn først hvor mye skatten er i kroner.", losning: `Skatten er ${p} % av ${br}, altså ${sk} kroner. ${br} − ${sk} = ${br - sk} kroner.` }; }
    if (v === "avbetaling") { const m = r.av([12, 24]), pris = r.hel(6, 24) * 500, mnd = Math.ceil(pris / m / 10) * 10 + r.hel(3, 9) * 10, tot = mnd * m; return { type: "tall", sp: `${navn} kan kjøpe en PC for ${pris} kroner nå, eller betale ${mnd} kroner i måneden i ${m} måneder. Hvor mye dyrere er det å dele opp?`, svar: tot - pris, enhet: "kr", hint: "Regn først ut hva månedene koster til sammen.", losning: `${m} · ${mnd} = ${tot}. ${tot} − ${pris} = ${tot - pris} kroner.` }; }
    if (v === "spar") { const mal = r.hel(3, 12) * 1000, mnd = r.av([250, 300, 400, 500, 600, 750]), k = Math.ceil(mal / mnd); return { type: "tall", sp: `${navn} vil spare til noe som koster ${mal} kroner, og setter av ${mnd} kroner hver måned. Hvor mange måneder tar det før ${navn} har nok?`, svar: k, enhet: "måneder", hint: "Hele måneder. Er det litt igjen, trengs det én måned til.", losning: `${mal} : ${mnd} = ${String(Math.round(mal / mnd * 100) / 100).replace(".", ",")}, så det tar ${k} måneder.` }; }
    const l = r.hel(20, 45) * 10, d = r.hel(20, 45) * 10, dd = l === d ? d + 50 : d; return { type: "valg", sp: `${navn} får ${l} kroner mer i lønn hver måned etter skatt. Samtidig koster det ${navn} vanligvis kjøper, ${dd} kroner mer enn før. Hva har skjedd med kjøpekraften?`, valg: ["Den har økt", "Den har gått ned", "Den er uendret"], svar: l > dd ? "Den har økt" : "Den har gått ned", losning: `${l} − ${dd} = ${l - dd < 0 ? "−" + (dd - l) : l - dd}. ${l > dd ? "Lønnen økte mest, så kjøpekraften har økt." : "Prisene økte mest, så kjøpekraften har gått ned."}` };
  }]],
  rask: `Lønn før skatt # Bruttolønn # Nettolønn|Sykelønn|Frikort
Lønn etter skatt # Nettolønn # Bruttolønn|Timelønn|Rente
Plan for penger # Budsjett # Kvittering|Faktura|Lån
Prisen på et lån # Rente # Lønn|Skatt|Rabatt
Angrefrist på nett # 14 dager # 2 dager|1 år|5 år
Feil på varen # Reklamasjon # Angrerett|Inkasso|Budsjett
Renten med gebyrer # Effektiv # Nominell|Fast|Lav
Regning ikke betalt # Inkasso # Sparing|Rente|Tariff
Prisene stiger # Inflasjon # Bonus|Rabatt|Reklame
Tjene uten skatt # Frikort # Bankkort|Lånekort|Gavekort`
});

/* ============================== TEKNOLOGI, DIGITALE SPOR OG PERSONVERN ============================== */
FIG.spor = () => F.flyt(["Du søker etter joggesko", "Nettstedet lagrer søket i en informasjonskapsel", "Selskaper kobler søket til andre spor", "En algoritme lager en profil av deg", "Du får reklame og innhold som passer profilen"], { farger: ["bla", "oransje", "lilla", "rod", "graa"] });
FIG.vilkar = () => F.kilde("Vi deler posisjonen din med 214 samarbeidspartnere for å gi deg bedre annonser. [Godta alt] [Innstillinger]", { slag: "nett", tittel: "Vi bryr oss om personvernet ditt", hvem: "Værapp, " + LAGET });
FIG.kisvar = () => F.kilde("Slaget sto 14. mars 1623, og 4 200 soldater deltok. Kilde: Historisk årbok, side 88.", { slag: "nett", tittel: "Svar fra en KI-tjeneste", hvem: LAGET, adresse: "Boka finnes ikke" });
FIG.foto = () => F.kilde("La ut bildet av Milan som sover på bussen. Han kommer til å le!", { slag: "post", hvem: "Elev i 10. klasse, " + LAGET });
samf({
  id: "sf10-teknologi", navn: "Teknologi og digitale spor", ikon: "🛰️", om: "Hvordan teknologi endrer samfunnet, hva du legger igjen på nettet, og rettighetene du har.",
  forklar: () => [
    { t: "Ny teknologi har endret samfunnet mange ganger. Boktrykkerkunsten spredte kunnskap. Dampmaskinen flyttet folk til byene. Internett og kunstig intelligens (KI) endrer hvordan vi arbeider, lærer og snakker sammen.", f: F.tidslinje([[1450, "Boktrykking", "bla"], [1769, "Dampmaskin", "oransje"], [1993, "Nettet for alle", "gronn"], [2022, "KI-samtaler", "lilla"]]) },
    { t: "Teknologi er sjelden bare bra eller dårlig. Spør: Hvem får det bedre? Hvem taper? Hva skjer med naturen? En robot kan gjøre farlig arbeid, men også ta jobben til noen. Et datasenter gir oss tjenester, men bruker mye strøm.", f: spalter([["For enkeltmennesket", "bla", ["Nye muligheter", "Nye vaner", "Mindre privatliv"]], ["For samfunnet", "lilla", ["Nye yrker", "Yrker forsvinner", "Ny makt"]], ["For naturen", "gronn", ["Renere energi", "Mer strømbruk", "Elektronisk avfall"]]]) },
    { t: "**Digitale spor** er alt du legger igjen: søk, bilder, likerklikk, kjøp og hvor telefonen har vært. *Aktive* spor legger du igjen med vilje. *Passive* spor blir samlet inn uten at du merker det.", f: FIG.spor() },
    { t: "**Personvern** er retten til å bestemme over opplysninger om deg selv. EUs personvernforordning (GDPR) gjelder også i Norge. Du kan be om *innsyn* i hva et selskap har lagret, få feil *rettet*, og i mange tilfeller få opplysninger *slettet*. Datatilsynet passer på." },
    { t: "**Bilder og verk:** Du må ha samtykke for å dele et bilde der en person er motivet. **Opphavsrett** gjør at den som har laget en tekst, et bilde eller en sang, bestemmer over bruken. Den varer i 70 år etter at opphavspersonen døde. Du kan sitere litt, men må oppgi kilden." },
    { t: "**KI** kan hjelpe deg å forstå, øve og få ideer. Men den kan finne på fakta, og den kan gjenta fordommer fra tekstene den er trent på. **Pass på:** Skriv aldri private opplysninger om deg selv eller andre i en KI-tjeneste, og sjekk alltid viktige svar i en annen kilde." }
  ],
  H: `1450 # Boktrykkerkunsten # trykking med løse typer ble tatt i bruk i Europa
1769 # Dampmaskinen # James Watt fikk patent på en bedre dampmaskin
1879 # Lyspæra # Edison viste fram en lyspære som varte lenge
1969 # Månelandingen # de første menneskene gikk på månen
1993 # Verdensveven # verdensveven ble gratis for alle å bruke
2018 # GDPR # de nye reglene om personvern begynte å gjelde i Norge
2022 # Samtaler med KI # KI-tjenester man kan samtale med, ble kjent for folk flest`,
  B: `1 # digitale spor # opplysninger du legger igjen når du bruker nett og apper # digitalt spor
1 # personvern # retten til å bestemme over opplysninger om deg selv # personvernet
1 # samtykke # å si tydelig ja til noe # samtykket
2 # opphavsrett # retten den som har laget et verk, har til å bestemme over det # opphavsretten
2 # informasjonskapsel # en liten fil som lar et nettsted kjenne deg igjen # informasjonskapsler|cookie|cookies
2 # GDPR # reglene om personvern i EU, som også gjelder i Norge # personvernforordningen
3 # innsynsrett # retten til å få vite hva et selskap har lagret om deg # innsyn
3 # kunstig intelligens # datasystemer som kan løse oppgaver vi vanligvis forbinder med menneskelig tenkning # KI|AI
3 # automatisering # at maskiner overtar arbeid mennesker har gjort # automatiseringen
4 # profilering # å samle spor for å forutsi hva en person liker eller vil gjøre # profileringen
4 # overvåking # å følge med på hva folk gjør over tid # overvåkingen|overvåkning`,
  Q: `1 # Hva er et digitalt spor? # Noe du legger igjen når du bruker nettet # Et program som beskytter maskinen mot virus|En kabel mellom to datamaskiner|Et spill om detektiver # Søk, bilder, kommentarer og posisjonen til telefonen er eksempler.
1 # Hva må du gjøre før du deler et bilde der en venn er motivet? # Spørre om lov # Legge på et filter|Vente til dagen etter|Fjerne ditt eget navn # Retten til eget bilde står i loven. Er personen under 15 år, bør også foresatte bli spurt.
1 # Hva betyr opphavsrett? # Den som har laget noe, bestemmer over bruken # Den som finner noe først, eier det|Alt som ligger åpent på nettet, kan brukes fritt av alle|Den som deler mest, får rettighetene # Det gjelder tekst, bilder, musikk, film, dataprogrammer og kunst.
1 # Hvem passer på at reglene om personvern blir fulgt i Norge? # Datatilsynet # Mattilsynet|Sametinget|Statens vegvesen # Datatilsynet kan gi bøter til firmaer som bryter reglene, og gir råd til folk.
1 # Hva er lurt å gjøre med et viktig svar fra en KI-tjeneste? # Sjekke det i en annen kilde # Stole på det uansett|Dele det med en gang|Spørre den samme tjenesten om den er sikker # KI kan skrive overbevisende også når svaret er feil.
2 # Hva kan du kreve av et selskap etter GDPR? # Å få vite hva det har lagret om deg|Å få feil rettet|I mange tilfeller å få opplysninger slettet # Å få penger hver gang du besøker siden|Å få vite hva naboen har søkt på # Kommer du ikke videre med selskapet, kan du klage til Datatilsynet.
2 # Hva er et passivt digitalt spor? # Posisjonen telefonen lagrer uten at du merker det # Et bilde du legger ut|En kommentar du skriver under en video|En melding du sender til en gruppe med venner # De tre andre er aktive spor, for du legger dem igjen med vilje.
2 # Hvor lenge varer opphavsretten til en bok? # I 70 år etter at forfatteren døde # I 5 år etter at den ble trykt|Så lenge den er til salgs|I 100 år etter at den ble skrevet # Etter det er verket falt i det fri, og alle kan bruke det.
2 # Hva var en følge av den industrielle revolusjon? # Mange flyttet til byer for å arbeide i fabrikker # Folk sluttet å bruke kull|Alle fikk kortere arbeidsdager med en gang|Jordbruket forsvant # Teknologien endret både arbeid, bosetting og natur.
2 # Hva kan slettmeg.no hjelpe deg med? # Å få fjernet bilder eller opplysninger om deg på nettet # Å slette søkehistorikken på mobilen din|Å fjerne virus og ødelagte filer fra datamaskinen din|Å stenge kontoen til en du er uenig med # Tjenesten er gratis. Den gir råd om hvem du skal kontakte, og hvordan.
2 # Hva menes med at en KI-tjeneste «hallusinerer»? # Den finner på noe som ikke stemmer # Den svarer på et annet språk|Den nekter å svare på spørsmålet|Den blander reklame inn i svaret # Tjenesten regner ut hva som er et sannsynlig svar. Den vet ikke selv om det er sant.
2 # Hvilket av dette er lov uten å spørre noen? # Å sitere et par setninger fra en bok og oppgi kilden # Å laste opp en hel film når du oppgir hvem som har laget den|Å bruke en annens tegning som din egen|Å selge et bilde du fant på nettet # Sitatretten lar deg gjengi litt av et verk når du viser hvor det kommer fra.
3 # Hvorfor er mange apper gratis? # De tjener penger på opplysninger og reklame # Det er forbudt å ta betalt for apper som barn bruker|De koster ingenting å lage|Staten betaler for dem # Det sies ofte at når du ikke betaler for varen, er det du som er varen.
3 # Hvorfor er det vanskelig å slette noe helt fra nettet? # Andre kan ha lagret eller delt det videre # Nettet er for stort til å måles|Det er ulovlig å slette noe|Bare den som laget internett, kan slette # Skjermbilder og kopier kan leve videre. Det er likevel ofte mulig å få fjernet mye, så ikke gi opp.
3 # Hvorfor kan en KI gi urettferdige resultater? # Den har lært av data med fordommer i # Den liker noen mennesker bedre enn andre|Den er laget for å lyve|Den bruker for lite strøm # Er en KI trent på gamle ansettelser der menn fikk jobben, kan den gjenta mønsteret.
3 # Hvorfor mener noen at overvåkingskameraer er bra, mens andre er skeptiske? # De veier trygghet og privatliv ulikt # Noen vet ikke hva et kamera er|Kameraer er alltid forbudt|Alle med kamera har noe å skjule # Begge hensyn er viktige. Derfor har vi regler om hvor kameraer kan stå, og hvor lenge opptak kan lagres.
3 # Hvordan endret boktrykkerkunsten samfunnet? # Tanker og kunnskap spredte seg raskere og billigere # Folk sluttet å fortelle historier til hverandre|Kongene fikk bestemme innholdet i alle bøker som ble trykt|Alle bøker ble skrevet for hånd # Den fikk stor betydning blant annet for reformasjonen og for vitenskapen.
3 # Hvem kan tape når et lager tar i bruk roboter? # De som får arbeidet sitt overtatt # Kundene som får pakken raskere|Firmaet som selger roboter|De som reparerer roboter # Samtidig kan nye jobber oppstå. Spørsmålet er om de som mister jobben, får hjelp til å lære noe nytt.
4 # Hva er problemet med måten appen spør på? # Det er lett å godta alt uten å vite hva det betyr # Den spør i det hele tatt|Den forteller hvor mange som får opplysningene|Den har to knapper # En værapp trenger kanskje posisjonen din, men ikke å dele den med 214 andre. Overskriften høres mye snillere ut enn innholdet. # Hvor mange får vite hvor du er? # vilkar
4 # Hva viser dette svaret fra KI-tjenesten? # At en presis kilde kan være oppdiktet # At KI alltid finner riktige bøker|At slaget var viktig|At tall gjør et svar sant # Nøyaktige datoer og sidetall virker overbevisende. Men boka finnes ikke, så ingenting av dette er dokumentert. # Se på adressefeltet. # kisvar
4 # Hvilken rettighet brytes hvis bildet blir lagt ut? # Retten til eget bilde # Opphavsretten til bussen|Ytringsfriheten til Milan|Retten til utdanning # Milan har ikke sagt ja, og han sover. At det var ment som en spøk, endrer ikke reglene. # Hvem er på bildet, og har han sagt ja? # foto
4 # Hvor i figuren har du størst mulighet til å stanse sporene? # Når nettstedet ber om å få lagre dem # Når profilen av deg er ferdig laget|Når reklamen vises på skjermen din|Når selskapene kobler sporene # Du kan si nei til informasjonskapsler som ikke er nødvendige. Senere i rekken har du mindre kontroll. # Hvor blir du spurt? # spor
4 # Hvordan kan samme teknologi virke ulikt i et demokrati og et diktatur? # Kameraer kan løse kriminalitet, men også brukes til å jage motstandere # Kameraer er forbudt i demokratier, men vanlige i diktaturer|Demokratier har ikke lov til å bruke teknologi mot kriminalitet|Diktaturer sletter alltid alle opptak # Teknologien er lik, men lover, domstoler og fri presse avgjør hvordan den kan brukes.
5 # Klassen skal lage en film med en kjent poplåt og legge den ut offentlig. Hva bør dere gjøre? # Finne musikk som er lov å bruke, eller be om tillatelse # Bruke låten fritt, siden det er et skoleprosjekt uten betaling|Bruke bare refrenget, for det er alltid lov|Skrive navnet på låten i tittelen # Det finnes musikk med åpen lisens. Å oppgi navnet på artisten er høflig, men gir ikke rett til å bruke låten.
5 # Kommunen vil spore elevkort for å se hvem som bruker biblioteket. Hvilket spørsmål er viktigst for personvernet? # Trenger kommunen å vite hvem, eller bare hvor mange? # Hvor mye koster det å lage nye elevkort til alle?|Hvor mange bøker finnes det på biblioteket?|Liker elevene biblioteket slik det er i dag? # Et viktig prinsipp er å samle inn så lite som mulig. Ofte holder det å telle uten navn.
5 # En nabo filmer fortauet utenfor huset ditt døgnet rundt. Hva er mest riktig? # Naboen må som hovedregel holde seg til egen eiendom # Naboen kan filme alt som kan sees fra egen tomt|Bare politiet har lov til å eie overvåkingskamera|Du må selv flytte deg fra fortauet # Datatilsynet har regler og råd om dette. Start gjerne med å snakke rolig med naboen.
5 # Et sykehus vil bruke KI til å tolke røntgenbilder. Hvilken løsning er mest forsvarlig? # La KI foreslå, og la en lege vurdere og ha ansvaret # La KI bestemme alene, for den gjør aldri menneskelige feil|Forby all bruk av datamaskiner på sykehus|La pasientene tolke bildene selv # KI kan være rask og nøyaktig, men noen må kunne forklare avgjørelsen og stå til ansvar.
5 # Hvilken påstand om teknologi og samfunn er best begrunnet? # Hva vi gjør med teknologien, avhenger av regler og valg # Teknologi gjør alltid samfunnet bedre|Teknologi gjør alltid samfunnet dårligere|Teknologi har ingen betydning for historien # Ord som «alltid» og «ingen» bør få deg til å stoppe opp. Virkningen er som regel blandet.`,
  P: `1 # Du etterlater digitale spor selv om du ikke skriver noe. # Du etterlater bare spor når du legger ut bilder.
1 # Bilder på nettet kan ha opphavsrett. # Alt som ligger på nettet, er fritt å bruke.
2 # Du har rett til å få vite hva et selskap har lagret om deg. # Selskaper kan nekte å svare på hva de har lagret om deg.
2 # Samtykke til å dele et bilde kan trekkes tilbake. # Har du først sagt ja til deling, kan du aldri angre.
3 # KI kan gi feil svar med stor selvsikkerhet. # KI sier alltid fra når den er usikker.
3 # Ny teknologi kan fjerne noen yrker og skape andre. # Ny teknologi har aldri ført til at yrker forsvinner.
4 # Tjenester på nettet bruker strøm i store datasentre. # Tjenester på nettet påvirker ikke naturen, for de er digitale.
4 # Lover og teknologi utvikler seg i ulik fart. # Lovene er alltid klare før teknologien kommer.
5 # Samme opplysning kan være harmløs alene og avslørende sammen med andre. # Små opplysninger kan aldri kobles sammen til noe større.`,
  R: `23 # Sett oppfinnelsene i rekkefølge. # Boktrykking med løse typer|Den forbedrede dampmaskinen|Lyspæra|Fjernsynet blir vanlig i hjemmene|Smarttelefonen # Fra midten av 1400-tallet til 2000-tallet.
34 # Et vanlig feriebilde av en venn er delt uten lov. Begynn med det enkleste. Sett stegene i rekkefølge. # Ta vare på bevis|Be den som delte det, om å fjerne det|Rapportere bildet til plattformen|Be om hjelp fra en rådgivningstjeneste eller Datatilsynet # Snakk gjerne med en voksen underveis. Er bildet krenkende, kan det også være en sak for politiet.`,
  A: `123 # Koble oppfinnelsen til en virkning på samfunnet. # Boktrykkerkunsten = Kunnskap spredte seg raskere|Dampmaskinen = Fabrikker og byer vokste|Bilen = Folk kunne bo lenger fra jobben|Kunstgjødsel = Jorda ga større avlinger|Internett = Informasjon ble delt på sekunder
345 # Koble situasjonen til riktig regel eller rettighet. # Du vil vite hva appen har lagret = Innsynsrett|Noen bruker tegningen din i reklame = Opphavsrett|Et portrett av deg blir delt uten lov = Retten til eget bilde|Adressen din er feil i et register = Retten til å få rettet|En gammel konto er ikke lenger i bruk = Retten til å få slettet`,
  Y: `12 # Retten til å bestemme over opplysninger om deg selv heter [personvern|opphavsrett|ytringsfrihet]. [Datatilsynet|Mattilsynet|Riksrevisjonen] passer på reglene. # Reglene kalles gjerne GDPR.
2 # Et bilde du legger ut, er et [aktivt|passivt|slettet] spor. Posisjonen som lagres i bakgrunnen, er et [passivt|aktivt|slettet] spor. # Begge deler kan brukes til å lage en profil av deg.
45 # Når spor kobles sammen for å forutsi hva du vil gjøre, kalles det [profilering|sitering|automatisering]. Det gir selskapene [makt|opphavsrett|stemmerett]. # Derfor krever loven at de forteller hva opplysningene brukes til.`,
  M: `34 # Trykk på setningene som forteller om en virkning på NATUREN. # Folk leser nyheter på telefonen.|*Gruver for metaller forurenser elver.|Butikken har fått selvbetjente kasser.|*Datasenteret bruker like mye strøm som en by.|Eldre får hjelp til å bruke nettbanken. # De andre setningene handler om mennesker, arbeid og samfunn.`,
  S: [
    { g: "1234", sp: "Er dette et aktivt eller et passivt digitalt spor?", sp1: "Aktivt eller passivt spor?", k: ["Aktivt spor", "Passivt spor"], hint: "Gjorde du det med vilje, eller ble det samlet inn i bakgrunnen?", t: `0 # Du skriver en kommentar # Du velger selv å skrive
0 # Du legger ut et feriebilde # Du deler det med vilje
0 # Du fyller ut navn og adresse når du handler # Du oppgir det selv
0 # Du sender en e-post # Meldingen er noe du lager
0 # Du trykker på «liker» # Klikket er en handling du velger
1 # Telefonen lagrer hvor du har vært # Det skjer uten at du gjør noe
1 # Nettstedet måler hvor lenge du ser på en side # Tiden blir målt i bakgrunnen
1 # En informasjonskapsel husker hva du har sett på # Den lagres automatisk
1 # Strømmetjenesten merker at du hoppet over introen # Tjenesten registrerer hvordan du ser på
1 # IP-adressen din blir registrert # Det skjer hver gang du åpner en side` },
    { g: "345", sp: "Er dette lov uten å spørre, eller må du ha tillatelse?", sp1: "Lov uten å spørre, eller trengs det tillatelse?", k: ["Lov uten å spørre", "Trenger tillatelse"], t: `0 # Sitere to linjer fra en bok og oppgi kilden # Sitatretten gir lov til det
0 # Bruke et maleri av en kunstner som døde i 1820 # Verket er falt i det fri
0 # Dele et bilde av et fjell du selv har tatt # Du har opphavsretten selv
0 # Dele et bilde av et stort folketog 17. mai # Mange mennesker ute på et offentlig sted er som regel greit
0 # Lenke til en avisartikkel # En lenke viser bare hvor teksten ligger
1 # Dele et nærbilde av en klassekamerat # Personen på bildet må si ja
1 # Legge ut en hel sang av et kjent band # Bandet har opphavsrett
1 # Kopiere en annens tegning til et skilt i butikken # Den som har tegnet, bestemmer
1 # Legge ut et skjermbilde av en privat samtale # Den andre har rett til privatliv
1 # Bruke en fotografs bilde i skoleavisen på nettet # Bildet er noens verk` }
  ],
  rask: `Retten til et verk # Opphavsrett # Innsyn|Angrerett|Personvern
Passer på personvern # Datatilsynet # Mattilsynet|Sametinget|Politiet
Regler fra EU # GDPR # NATO|HDI|ILO
Si tydelig ja # Samtykke # Profilering|Sitat|Innsyn
Husker deg på nettet # Cookie # Moderator|Sitat|Forfatter
KI finner på noe # Hallusinasjon # Innsyn|Samtykke|Sitering
År etter død # 70 # 5|18|200
Se hva som er lagret # Innsyn # Sitat|Veto|Patent
Dampmaskinen # 1769 # 1450|1879|1969
Hjelper deg å slette # slettmeg.no # ssb.no|snl.no|valg.no`
});

/* ============================== IDENTITET, GRENSER OG LOVER (rolig og saklig: skylden ligger aldri hos den utsatte, ikke rask) ============================== */
FIG.hjelp = () => spalter([["Snakk med noen", "bla", ["Trygg voksen", "Helsesykepleier", "Alarmtelefonen 116 111"]], ["Få hjelp med nett", "lilla", ["slettmeg.no", "ung.no", "Rapporter til plattformen"]], ["Ved fare eller lovbrudd", "rod", ["Politiet 02800", "Nød: 112"]]]);
FIG.press = () => F.kilde("Alle andre har sendt. Er du feig? Jeg sletter det med en gang, lover.", { slag: "post", tittel: "Melding", hvem: "Avsender, " + LAGET });
FIG.stotte = () => F.kilde("Jeg hørte hva som skjedde. Det er ikke din feil. Vil du at jeg skal bli med deg til helsesykepleier?", { slag: "post", tittel: "Melding", hvem: "Venn, " + LAGET });
FIG.speil = () => kilde("På trening er jeg den rolige. Hjemme er jeg den som tuller mest. Med bestemor snakker jeg et annet språk. Alt er meg.", "dagbok", "Elev, 15 år, " + LAGET);
FIG.lovtrapp = () => spalter([["Norm", "gronn", ["Uskreven", "Folk reagerer"]], ["Regel", "bla", ["Skolens eller lagets", "Anmerkning eller samtale"]], ["Lov", "rod", ["Vedtatt av Stortinget", "Bot, erstatning eller fengsel"]]]);
samf({
  id: "sf10-grenser", navn: "Identitet, grenser og lover", ikon: "🧩", om: "Hvem vi er sammen med andre, hva samtykke er, hvilke lover som verner deg, og hvem som hjelper.",
  forklar: () => [
    { t: "**Identitet** er svaret på hvem du er. Den formes av familie, venner, språk, tro, interesser og det du opplever. Du kan være litt ulik i ulike fellesskap og likevel være deg selv.", f: FIG.speil() },
    { t: "**Selvbildet** er hvordan du ser på deg selv. Andres blikk, sosiale medier og reklame påvirker det. Mange bilder på nettet er redigert, og ingen legger ut alt. **Gruppepress** er når du kjenner at du må gjøre noe for å høre til." },
    { t: "**Grenser** er dine å sette, og de kan endre seg. **Samtykke** er et ja som er gitt fritt og tydelig, i ord eller handling. Å være stille er ikke et ja. Et ja kan trekkes tilbake når som helst. Siden 1. juli 2025 står det klart i straffeloven at seksuell omgang uten samtykke er voldtekt. Den seksuelle lavalderen i Norge er 16 år." },
    { t: "**Bilder:** Å dele nakne eller krenkende bilder av andre uten lov er straffbart. For bilder av personer under 18 år gjelder egne, strenge regler. Den som er på bildet og ikke ville at det skulle spres, har *aldri* skylden. Det går an å få hjelp til å fjerne det." },
    { t: "**Normer, regler og lover** styrer hva vi gjør. Å bryte en norm kan gi stygge blikk. Å bryte loven kan gi straff. Du er *strafferettslig ansvarlig* fra du er 15 år. For unge under 18 brukes ofte ungdomsoppfølging eller konfliktråd i stedet for fengsel.", f: FIG.lovtrapp() },
    { t: "**Har du opplevd noe vondt?** Da er det ikke din skyld, uansett hva du hadde på deg, hvor du var, eller hva du sa. Du bestemmer selv farten når du forteller. Alarmtelefonen for barn og unge, **116 111**, er åpen hele døgnet og gratis. De tåler å høre alt.", f: FIG.hjelp() }
  ],
  B: `1 # identitet # hvem du er, slik du selv og andre ser det # identiteten
1 # samtykke # et fritt og tydelig ja # samtykket
1 # norm # en uskreven regel for hvordan vi oppfører oss # normer|normen
2 # selvbilde # hvordan du ser på deg selv # selvbildet
2 # gruppepress # å føle at man må gjøre noe for å høre til i en gruppe # gruppepresset
2 # straffbart # noe loven forbyr, og som kan gi straff # =
3 # lavalder # alderen man må ha nådd før andre har lov til å ha seksuell omgang med en # seksuell lavalder|lavalderen|den seksuelle lavalderen
3 # erstatning # penger man må betale for en skade man har gjort # erstatningen
3 # konfliktråd # et sted der parter i en sak møtes for å gjøre opp og finne en løsning # konfliktrådet
4 # kriminell lavalder # alderen da man kan straffes, som i Norge er 15 år # strafferettslig lavalder|den kriminelle lavalderen
4 # taushetsplikt # plikten til ikke å fortelle videre det man får vite i jobben # taushetsplikten`,
  Q: `1 # Hva betyr samtykke? # Et fritt og tydelig ja # At ingen sier nei|At man har vært kjærester lenge|At man ikke tør å protestere # Er du i tvil om den andre vil, har du ikke fått et ja. Da spør du eller lar være.
1 # Hvem bestemmer over kroppen din? # Du selv # Kjæresten din|Den som er eldst|Venneflokken # Det gjelder uansett alder, kjønn, tro og hvor lenge man har kjent hverandre.
1 # Hva er telefonnummeret til Alarmtelefonen for barn og unge? # 116 111 # 113 ~ 113 er nødnummeret til ambulansen.|110 ~ 110 er nødnummeret til brannvesenet.|180 # Telefonen er gratis og åpen hele døgnet. Du trenger ikke å si hva du heter.
1 # Hva kan forme identiteten din? # Familie, venner og interesser # Bare det du er født med|Bare det du har på deg|Bare karakterene dine # Identiteten blir til hele livet, i møte med andre og gjennom valgene du tar.
1 # Hva er en norm? # En uskreven regel # En lov fra Stortinget|En straff|En type kontrakt # Å stille seg bakerst i køen er en norm. Ingen lov krever det, men de fleste gjør det.
1 # Når er et «ja» til noe intimt gyldig? # Når det er gitt fritt og uten press # Når det er gitt én gang tidligere|Når den andre til slutt slutter å si nei|Når andre har sagt at det er greit # Press, trusler og mas er ikke samtykke. Et ja kan også trekkes tilbake.
2 # Hvilken alder er den seksuelle lavalderen i Norge? # 16 år # 13 år|15 år ~ 15 år er alderen da man kan straffes.|21 år # Loven skal verne barn og unge. Ansvaret for å følge den ligger hos den som er eldst eller har mest makt.
2 # Hva sier loven etter endringen 1. juli 2025? # Seksuell omgang uten samtykke er voldtekt # Man må skrive kontrakt på forhånd|Lavalderen er hevet til 18 år|Loven gjelder bare for fremmede # Samtykket kan gis i ord eller handling. Ja betyr ja, og stillhet er ikke nok.
2 # Hvor gammel er man i Norge når man kan straffes for et lovbrudd? # 15 år # 12 år|16 år|18 år # Er man yngre, har barnevernet og foreldrene ansvar for å følge opp. For unge under 18 finnes egne straffereaksjoner.
2 # Et nakenbilde av en jevnaldrende blir sendt rundt. Hvem har gjort noe galt? # De som sprer bildet # Den som er på bildet|Ingen, siden bildet finnes|Bare den som eier telefonen # Hver person som sender bildet videre, kan bryte loven. Den avbildede har ikke skylden for at noen misbrukte tilliten.
2 # Hvem kan du snakke med hvis du har opplevd noe vondt? # Helsesykepleier|En voksen du stoler på|Alarmtelefonen 116 111 # Bare politiet|Ingen, for det går alltid over av seg selv # Du velger selv hvem du begynner med. Får du ikke hjelp av den første, prøv en til.
2 # Hva er helsesykepleierens taushetsplikt? # Plikten til å holde det du forteller, for seg selv # Plikten til å være stille på jobben|Plikten til å fortelle alt til klassen|Plikten til å la være å svare # Er du i alvorlig fare, må de voksne likevel skaffe hjelp. Da skal de fortelle deg hva de gjør.
2 # Hva kan et konfliktråd bidra med? # Få partene til å snakke sammen og gjøre opp # Dømme den skyldige til fengsel eller bot|Vedta nye regler for kommunen|Bestemme karakterer i orden # Møtet er frivillig. Den som har gjort noe galt, kan for eksempel reparere skaden.
3 # Hvorfor er ikke stillhet et ja? # Noen fryser til eller tør ikke si fra # Stille mennesker mener alltid nei|Loven forbyr folk å være stille|Bare skriftlige ja teller # Å fryse til er en vanlig reaksjon når man blir redd. Derfor er det den som tar initiativ, som må forsikre seg om at den andre vil.
3 # Hvorfor kan man oppføre seg forskjellig i ulike grupper? # Ulike grupper har ulike forventninger # Man lyver alltid til minst én av dem|Det er et tegn på sykdom|Man mister identiteten sin # Å tilpasse seg er vanlig. Det blir vanskelig hvis du må skjule noe viktig, eller gå over grensene dine.
3 # Hvorfor kan sosiale medier påvirke selvbildet? # Vi sammenligner hverdagen vår med andres beste øyeblikk # Alle bilder på nettet viser livet akkurat slik det er|Man får bare se folk man ikke kjenner|Skjermen gir dårligere hukommelse # Det hjelper å vite at bilder velges ut og redigeres. Du kan også slutte å følge kontoer som gjør deg trist.
3 # Hvorfor er lovbrudd et problem også for samfunnet, og ikke bare for dem som er rammet? # Folk mister tillit og blir utrygge # Samfunnet tjener penger på lovbrudd|Lovene blir slettet når de brytes|Politiet får for lite å gjøre # Tillit gjør at vi tør å gå ut, handle med hverandre og be om hjelp. Lovbrudd koster også penger til politi, rettssaker og helsehjelp.
3 # Hvorfor har unge under 18 år ofte andre straffereaksjoner enn voksne? # De er i utvikling og skal få mulighet til å endre seg # De vet ikke forskjell på rett og galt før de er 18 år|De har ikke rett til en advokat|Det er billigere for familien # Ungdomsoppfølging kan bety faste møter, skole, og å gjøre opp for seg. Målet er å hindre nye lovbrudd.
3 # Hva er det viktigste når en venn forteller om noe vondt? # Lytte, tro på vennen og hjelpe med å finne en voksen # Spørre hvorfor vennen ikke sa fra før|Finne ut hvem som har skylden på egen hånd|Love aldri å si det til noen # Lov heller at du skal hjelpe. Du kan trenge en voksen, og du skal ikke bære det alene.
4 # Hvilken form for press brukes i meldingen? # At «alle andre» har gjort det, og et løfte om å slette # Et tilbud om hjelp fra en god venn|En ærlig forklaring på hvorfor det er lov|En trussel om å ringe politiet # Slike meldinger er laget for å få deg til å tvile på din egen grense. Du kan la være å svare, ta skjermbilde og vise det til en voksen. # Hva sies om de andre? # press
4 # Hva gjør denne meldingen til god støtte? # Den legger ikke skyld og tilbyr følge # Den krever å få vite alle detaljer|Den gir råd om hva som burde vært gjort|Den lover hevn # Å bli trodd og slippe å gå alene betyr mye. Vennen lar også den andre bestemme. # Hva sier vennen om skyld? # stotte
4 # Hva forteller denne teksten om identitet? # Den har flere sider som alle er ekte # Den bestemmes av én gruppe|Den blir falsk når vi snakker flere språk|Den er ferdig når man fyller 15 # Personen beskriver ulike roller, men avslutter med at alt er en del av den samme personen. # Les den siste setningen. # speil
4 # Hva skiller en lov fra en norm, ifølge figuren? # Brudd på loven kan gi straff # Brudd på normen gir fengsel|Lover er uskrevne|Normer blir vedtatt av Stortinget # Normbrudd møtes gjerne med blikk, kommentarer eller at noen sier fra. # Se på siste linje i hver boks. # lovtrapp
4 # Samfunnets normer endrer seg. Hva er et godt eksempel fra Norge? # Det var vanlig å røyke inne, nå er det forbudt på offentlige steder # Det har alltid vært like vanlig med samboere|Alle har alltid brukt bilbelte|Barn har alltid hatt vern mot å bli slått av foreldrene sine i Norge # Noen ganger kommer loven først og endrer holdningene, andre ganger er det omvendt. Fysisk straff av barn ble forbudt i 1987.
5 # Gjengen vil at en ny gutt skal stjele i butikken «for å bli med». Hvilket tiltak kan gjøre det lettere for ham å si nei? # At minst én annen sier at det ikke er greit # At alle ler for å lette på stemningen|At noen filmer det|At butikken fjerner prislappene # Det er mye vanskeligere å stå imot alene. Én som støtter, kan endre hele situasjonen.
5 # Skolen skal lage en plan mot spredning av private bilder. Hva bør stå FØRST i planen? # Hvem den som er utsatt, kan snakke med samme dag # Hvordan skolen kan slippe omtale i avisen|En liste over elever som har vært utsatt|At slikt ikke skjer på vår skole # Trygghet og hjelp til den det gjelder, kommer først. Så må skolen stanse spredningen og følge opp dem som delte.
5 # Et lovbrudd fører til bot, men også til at ungdommen mister sommerjobben og tilliten i nabolaget. Hva viser dette? # Konsekvenser kan være både kortsiktige og langsiktige # Boten var for lav til å ha noen virkning|Naboene har brutt loven|Ungdommen kan aldri få tilliten tilbake igjen # Boten er over fort. Tillit tar lengre tid å bygge opp igjen, men det er mulig.
5 # Noen foreslår at skoler skal forby private bilder på mobil. Hva bør en god drøfting ta med? # Både vern mot krenkelser og elevenes frihet # Bare det som støtter forslaget til skolen|Navn på elever som har delt bilder av andre|Hvilken mobil som er best # En drøfting veier hensyn mot hverandre og vurderer om tiltaket virker.`,
  P: `1 # Du kan ombestemme deg selv om du har sagt ja. # Har du sagt ja én gang, gjelder det for alltid.
1 # Den som blir utsatt for noe vondt, har ikke skylden. # Den som blir utsatt, må ta noe av skylden selv.
2 # Alarmtelefonen 116 111 er gratis og åpen hele døgnet. # Alarmtelefonen 116 111 er bare for foreldre.
2 # Å dele et krenkende bilde videre kan være straffbart. # Bare den som tok bildet, kan ha gjort noe ulovlig.
3 # Grensene våre kan være ulike fra person til person. # Alle har de samme grensene, så det er unødvendig å spørre.
3 # Normer varierer mellom familier, steder og tider. # Normer er like i hele verden og endrer seg aldri.
4 # Lovbrudd kan ramme både den enkelte og tilliten i samfunnet. # Lovbrudd rammer aldri andre enn den som gjør dem.
4 # Også gutter kan bli utsatt for overgrep og trenge hjelp. # Overgrep rammer bare jenter.
5 # Den som har gjort noe galt, kan ta ansvar og endre seg. # Den som har gjort noe galt som ung, kan aldri endre seg.`,
  R: `234 # En venn forteller at noen presser ham til å sende bilder. Sett det du gjør, i en klok rekkefølge. # Lytte og si at det ikke er hans feil|Hjelpe ham å ta skjermbilde av meldingene|Gå sammen til en voksen dere stoler på|Melde fra til plattformen og eventuelt politiet # Du kan hjelpe mye, men de voksne skal ta ansvaret.
45 # Sett reaksjonene i rekkefølge, fra mildest til mest alvorlig. # En venn ser rart på deg|Læreren skriver en anmerkning|Du får en bot|Du blir dømt til fengsel # Normbrudd, regelbrudd og lovbrudd har ulike følger.`,
  A: `123 # Koble hjelpen til det den kan gjøre. # Alarmtelefonen 116 111 = Snakke med deg hele døgnet|Helsesykepleier = Hjelpe med kropp, følelser og bekymringer på skolen|slettmeg.no = Gi råd om å få fjernet bilder og kontoer|Politiet = Ta imot anmeldelse og stanse lovbrudd|ung.no = Svare på spørsmål og gi informasjon
345 # Koble bruddet til en vanlig konsekvens. # Snike i kassekøen = Folk sier fra eller ser stygt på deg|Komme for sent til timen = Anmerkning på skolen|Kjøre for fort = Bot og prikker på førerkortet|Knuse en rute med vilje = Erstatning og mulig straff|Bryte en avtale med en venn = Vennen mister tillit`,
  Y: `12 # Et fritt og tydelig ja heter [samtykke|norm|press]. Det kan trekkes tilbake [når som helst|bare neste dag|aldri]. # Dette gjelder også mellom kjærester.
2 # Den seksuelle lavalderen er [16|13|21] år. Du kan straffes for lovbrudd fra du er [15|10|18] år. # De to aldrene blir ofte blandet sammen.
3 # Hvordan du ser på deg selv, heter [selvbilde|omdømme|gruppepress]. Det påvirkes av hvordan [andre|lovene|årstidene] møter deg. # Derfor betyr det mye hvordan vi snakker til hverandre.
45 # En uskreven regel er en [norm|lov|kontrakt]. Når den brytes, er det [andre mennesker|domstolene|Stortinget] som reagerer. # Når en lov brytes, er det politi og domstoler.`,
  M: `34 # Trykk på setningene som viser RESPEKT for andres grenser. # *Vil du ha en klem?|Slapp av, det var bare tull.|*Det er helt greit, vi finner på noe annet.|Du sa jo ja i forrige uke.|*Si fra hvis du vil at jeg skal slutte. # De andre setningene gjør grensen til den andre mindre viktig.`,
  S: [
    { g: "123", sp: "Er dette en norm, en skoleregel eller en lov?", sp1: "Norm, skoleregel eller lov?", k: ["Norm", "Skoleregel", "Lov"], hint: "Er regelen uskreven, laget av skolen eller vedtatt av Stortinget?", t: `0 # Holde døra oppe for den som kommer etter # Det er vanlig høflighet
0 # Ikke snakke høyt på kino # Folk venter at du viser hensyn
0 # Takke for maten # Det er en skikk i mange hjem
0 # Stille seg bakerst i køen # Ingen lov krever det
1 # Mobilen skal ligge i skapet i timen # Skolen har bestemt det
1 # Elevene skal komme presis til timen # Det står i ordensreglene
1 # Ingen skal forlate skolens område i friminuttet # Skolen lager slike regler for sikkerhet
2 # Det er forbudt å stjele # Tyveri er straffbart
2 # Alle barn har rett og plikt til grunnskoleopplæring # Det står i loven
2 # Det er forbudt å spre krenkende bilder av andre # Det står i straffeloven
2 # Man må ha førerkort for å kjøre bil # Det står i vegtrafikkloven` },
    { g: "2345", sp: "Er dette samtykke eller ikke samtykke?", sp1: "Samtykke eller ikke?", k: ["Samtykke", "Ikke samtykke"], hint: "Er ja-et gitt fritt, tydelig og akkurat nå?", t: `0 # «Ja, du kan gjerne holde meg i hånda.» # Personen sier tydelig ja
0 # Personen smiler, nikker og tar selv hånda di # Ja kan også vises i handling
0 # «Du kan dele bildet av meg fra turen.» # Personen har sagt ja til akkurat dette bildet
0 # «Ja, det vil jeg», sagt uten mas eller press # Et ja må være gitt fritt
1 # Personen svarer ikke # Stillhet er ikke et ja
1 # «Eh … jeg vet ikke helt.» # Tvil er ikke et ja
1 # Personen sier ja etter å ha blitt maset på mange ganger # Et ja under press er ikke fritt
1 # Personen sover # Den som sover, kan ikke si ja
1 # «Du sa ja i går.» # Et ja gjelder ikke for alltid
1 # Personen trekker seg unna # Kroppen viser at personen ikke vil` }
  ]
});

/* ============================== EGNE UNDERSØKELSER OG STATISTIKK ============================== */
FIG.kuttet = () => F.soyler([["Skole A", 71, "bla"], ["Skole B", 74, "gronn"], ["Skole C", 72, "oransje"]], { enhet: "prosent som trives på skolen" });
FIG.isbad = () => F.utvikling([], { enhet: "tenkte tall, uke 1 til 9", serier: [["Paraplyer solgt", [[1, 12], [3, 40], [5, 18], [7, 34], [9, 48]], "bla"], ["Avlyste kamper", [[1, 3], [3, 16], [5, 5], [7, 11], [9, 24]], "rod"]] });
FIG.sporre = () => kilde("Er du ikke enig i at skolen bør slutte med de unødvendige leksene?", "Spørreskjema", "Skoleavis, " + LAGET);
FIG.skolevalg = () => F.tabell([["Trinn", "Spurte", "Svarte"], ["8.", "60", "54"], ["9.", "62", "50"], ["10.", "58", "17"]], { hode: true });
FIG.metode = () => F.flyt(["Problemstilling", "Velg metode og hvem du skal spørre", "Samle inn", "Se etter mønstre", "Vurder: Kan vi stole på funnene?", "Presenter"], { farger: ["lilla", "bla", "bla", "oransje", "rod", "gronn"] });
samf({
  id: "sf10-statistikk", navn: "Undersøkelser og statistikk", ikon: "📊", om: "Lag gode undersøkelser, les tall med kritiske øyne og vurder hvor gyldige funnene er.",
  forklar: () => [
    { t: "En god undersøkelse starter med en **problemstilling**: et åpent, tydelig spørsmål som lar seg undersøke. «Er mobil dårlig?» er for vagt. «Hvor mye sover elever på 10. trinn, og henger det sammen med mobilbruk om kvelden?» kan undersøkes.", f: FIG.metode() },
    { t: "**Kvantitative** metoder gir tall, for eksempel et spørreskjema til mange. **Kvalitative** metoder gir dybde, for eksempel et intervju med få. Ofte er det best å bruke begge.", f: spalter([["Kvantitativ", "bla", ["Mange svar", "Tall og prosent", "Hvor mange?"]], ["Kvalitativ", "oransje", ["Få, men grundig", "Ord og forklaringer", "Hvorfor og hvordan?"]]]) },
    { t: "**Utvalget** er dem du spør. Det bør ligne på hele gruppen du vil si noe om. Spør du bare fotballaget, vet du lite om hele skolen. Se også på *svarprosenten*: Hvem svarte ikke, og hvorfor?", f: FIG.skolevalg() },
    { t: "**Gyldighet:** Måler vi det vi tror vi måler? **Pålitelighet:** Ville vi fått samme resultat om vi gjorde det igjen? En vekt som alltid viser to kilo for mye, er pålitelig, men ikke gyldig." },
    { t: "**Sammenheng er ikke det samme som årsak.** I uker med høyt salg av paraplyer blir flere fotballkamper avlyst. Paraplyene er ikke skyld i det. Mye regn forklarer begge deler.", f: FIG.isbad() },
    { t: "**Prosent og prosentpoeng:** Går oppslutningen fra 20 til 25 prosent, øker den med 5 *prosentpoeng*, men med 25 *prosent*. **Pass på:** Se alltid på aksene i et diagram. Starter den ikke på null, kan små forskjeller se store ut." }
  ],
  B: `1 # problemstilling # spørsmålet en undersøkelse skal gi svar på # problemstillingen
1 # utvalg # de personene som blir med i en undersøkelse # utvalget
1 # intervju # en samtale der man stiller spørsmål for å samle informasjon # intervjuet
2 # kvantitativ metode # en metode som gir tall man kan telle og sammenligne # kvantitativ
2 # kvalitativ metode # en metode som går i dybden hos noen få # kvalitativ
2 # svarprosent # hvor stor del av dem som ble spurt, som svarte # svarprosenten
3 # gyldighet # at undersøkelsen måler det den skal måle # validitet|gyldigheten
3 # pålitelighet # at vi får samme resultat om undersøkelsen gjøres på nytt # reliabilitet|påliteligheten
3 # anonym # at ingen kan finne ut hvem som har svart # anonymt|anonymitet
4 # prosentpoeng # forskjellen mellom to prosenttall # =
4 # feilmargin # hvor mye et resultat kan bomme fordi man bare har spurt et utvalg # feilmarginen`,
  Q: `1 # Hva er en problemstilling? # Spørsmålet undersøkelsen skal svare på # Et problem med datamaskinen|Listen over kilder til slutt|En påstand alle er enige i # Den styrer hva du leter etter, og hvem du spør.
1 # Hvilken metode passer best for å få vite HVOR MANGE på skolen som sykler? # Spørreskjema til alle # Et langt intervju med én elev|Å lese en roman om sykling|Å gjette ut fra egen klasse # Når du vil telle, trenger du mange svar.
1 # Hva er et utvalg? # De som blir spurt # Resultatet i prosent|De beste spørsmålene|Diagrammet til slutt # Utvalget bør ligne på gruppen du vil si noe om.
1 # Hva betyr det at en undersøkelse er anonym? # Ingen kan se hvem som svarte hva # Ingen får vite resultatet|Alle må skrive navnet sitt|Bare læreren kan se navnene # Folk svarer ofte ærligere når de er anonyme, særlig på personlige spørsmål.
1 # Hvilken problemstilling er mest presis? # Hvor ofte spiser elever på 10. trinn frokost? # Er mat bra?|Hva med frokost?|Hvorfor er alt så dyrt? # Den sier hvem og hva du skal undersøke, og den kan besvares.
2 # Hva er forskjellen på kvantitativ og kvalitativ metode? # Kvantitativ gir tall, kvalitativ gir dybde # Kvantitativ er riktig, kvalitativ er feil|Kvantitativ er muntlig, kvalitativ er skriftlig|De er to ord for det samme # Husk: kvantitet betyr mengde, og kvalitet handler om hvordan noe er.
2 # Hva er svarprosenten når 80 av 100 spurte svarer? # 80 prosent # 20 prosent|100 prosent|8 prosent # 80 delt på 100 er 0,80. De 20 som ikke svarte, kan ha andre meninger.
2 # Oppslutningen om et parti går fra 20 til 25 prosent. Hvor mye øker den i prosentpoeng? # 5 # 25|20|45 # Prosentpoeng er forskjellen mellom prosenttallene: 25 − 20 = 5.
2 # Hvorfor bør et spørreskjema prøves på noen få først? # For å oppdage spørsmål som kan misforstås # For å få svarene man ønsker|Fordi loven krever det|For å slippe å spørre flere # Det kalles gjerne en pilot eller en test. Det sparer mye arbeid.
2 # Hva må du si til folk før de er med i undersøkelsen din? # Hva svarene skal brukes til|At det er frivillig # Hva de bør svare|Hvem som svarte før dem # Folk har rett til å vite hva de sier ja til. Spør du om noe personlig, må du være ekstra forsiktig.
2 # Hva er medianen av tallene 1, 2, 2, 3 og 42? # 2 # 10|3|42 # Medianen er tallet i midten når tallene står i rekkefølge. Gjennomsnittet er 10, fordi 42 trekker opp.
3 # En vekt viser alltid to kilo for mye. Hva er riktig? # Den er pålitelig, men ikke gyldig # Den er gyldig, men ikke pålitelig|Den er både gyldig og pålitelig|Den er verken gyldig eller pålitelig # Den gir samme svar hver gang, så den er pålitelig. Men svaret er feil.
3 # Hvorfor er det et problem å spørre bare vennene sine? # De ligner ofte på deg # De svarer for sakte|De er alltid uenige med deg|Det er forbudt etter GDPR # Da får du ikke fram bredden i meninger. Trekk heller elever tilfeldig fra klasselistene.
3 # Forskning viser at barn med store føtter leser bedre enn barn med små føtter. Hva er den beste forklaringen? # Eldre barn har både større føtter og mer øving # Store føtter gir bedre konsentrasjon|Lesing får føttene til å vokse|Skostørrelse måler intelligens # Alder er en tredje faktor som forklarer begge deler.
3 # Hvorfor er spørsmålet «Hvor mye trener du?» vanskelig å tolke? # Folk legger ulike ting i ordet «mye» # Trening kan ikke måles|Spørsmålet er for langt|Alle trener like ofte # Bedre: «Hvor mange dager forrige uke trente du minst 30 minutter?»
3 # Hvorfor oppgis det ofte en feilmargin på meningsmålinger? # Man har bare spurt et utvalg # Dataprogrammene regner feil|Folk ombestemmer seg aldri|Loven krever at tallene er usikre # Med 1000 spurte kan et resultat på rundt 30 prosent bomme med omtrent tre prosentpoeng hver vei.
4 # Hva forteller denne tabellen om funnene? # Svarene fra 10. trinn er minst til å stole på # Svarene fra 8. trinn må kastes|Alle trinn har like god svarprosent|Det ble spurt for mange på 9. trinn # Bare 17 av 58 svarte på 10. trinn, altså under tre av ti. De som svarte, kan skille seg ut fra resten. # Sammenlign «spurte» og «svarte» i hver rad. # skolevalg
4 # Hva er problemet med spørsmålet i skjemaet? # Det er ledende # Det er anonymt|Det er for vanskelig|Det handler om skolen # «Er du ikke enig» og «unødvendige» dytter deg mot ett svar. Bedre: «Hva mener du om mengden lekser?» # Hvilke ord røper hva avsenderen mener? # sporre
4 # Hva er den beste tolkningen av diagrammet? # Regn forklarer trolig begge kurvene # Paraplyer fører til avlysninger|Avlysninger får folk til å kjøpe paraply|Færre paraplyer ville gitt flere kamper # Begge følger været. Dette er sammenheng uten at det ene er årsak til det andre. # Hva kan være spesielt med uke 3 og 9? # isbad
4 # Skole B skriver: «Vi er klart best på trivsel!» Hva er en rimelig vurdering ut fra diagrammet? # Forskjellen er liten og kan skyldes tilfeldigheter # Skole B har dobbelt så høy trivsel|Skole A bør legges ned|Tallene er oppdiktet # Det skiller bare tre prosentpoeng. Med få elever kan noen få svar flytte resultatet. # Hvor stor er forskjellen mellom høyest og lavest? # kuttet
4 # Et diagram viser at en avis har økt fra 50 000 til 52 000 lesere, men stolpen er fem ganger så høy. Hva har trolig skjedd? # Aksen starter ikke på null # Tallene er byttet om|Avisen har fem ganger så mange lesere|Diagrammet viser prosent # Økningen er på 4 prosent. En avkuttet akse kan få den til å se enorm ut.
5 # Du vil vite om elever er ensomme. Hva bør du tenke mest på? # Anonymitet og hvor de kan få hjelp # At skjemaet har fine farger|Å lese svarene høyt i klassen|Å få svarene samme dag # Sårbare temaer krever ekstra omtanke. Snakk med læreren før du begynner, og ikke spør om mer enn du trenger.
5 # En undersøkelse fra et iskremfirma viser at is gjør folk glade. Hvilket spørsmål er viktigst? # Hvem ble spurt, og hvordan? # Hvilken is smaker best?|Hvor ligger fabrikken?|Er det sommer nå? # At firmaet har betalt, gjør det ikke galt. Men metoden må være åpen slik at andre kan vurdere den.
5 # Kommunen spurte innbyggerne på nett om et nytt bibliotek. 70 prosent av svarene kom fra folk over 50. Hva bør kommunen gjøre? # Hente inn flere svar fra unge før den konkluderer # Kaste alle svarene|Si at 70 prosent vil ha bibliotek|Bare høre på dem som svarte først # Utvalget er skjevt. De 70 prosentene handler om alder, ikke om hva folk mener.
5 # «Etter at skolen innførte mobilforbud, økte karakterene. Forbudet virket!» Hva mangler for å kunne slå det fast? # En sammenligning med skoler uten forbud # En penere figur|Et intervju med rektor|Flere mobiler # Noe annet kan ha endret seg samtidig, som nye lærere eller en lettere prøve.`,
  P: `1 # En undersøkelse bør ha et tydelig spørsmål. # En undersøkelse bør starte med at man bestemmer svaret.
1 # Intervju er en kvalitativ metode. # Intervju med to personer viser hva hele landet mener.
2 # Den som svarer, skal vite hva svarene brukes til. # Det er lurt å la være å si hva svarene brukes til.
2 # Median og gjennomsnitt kan være ganske ulike. # Median og gjennomsnitt er alltid det samme.
3 # Et stort utvalg kan likevel være skjevt. # Et stort utvalg er alltid riktig.
3 # To ting kan følge hverandre uten at den ene er årsaken. # Når to ting øker samtidig, er den ene alltid årsaken.
4 # Fra 10 til 15 prosent er en økning på fem prosentpoeng. # Fra 10 til 15 prosent er en økning på fem prosent.
5 # Å skrive om svakheter ved egen undersøkelse gjør den mer troverdig. # Man bør skjule svakheter ved egen undersøkelse.`,
  R: `23 # Sett stegene i en undersøkelse i rekkefølge. # Lage problemstilling|Velge metode og utvalg|Samle inn svar|Finne mønstre i svarene|Presentere funnene # Problemstillingen kommer først, for den bestemmer resten.
45 # Sett utvalgene i rekkefølge, fra dårligst til best, når du vil vite hva elevene på en skole med 400 elever mener. # Bestevennen din|Fotballaget ditt på 15|Hele klassen din på 28|100 elever trukket tilfeldig fra alle trinn # Både størrelse og måten elevene er valgt på, betyr noe.`,
  A: `123 # Koble spørsmålet til metoden som passer best. # Hvor mange tar buss til skolen? = Spørreskjema|Hvordan opplevde besteforeldre skolen? = Intervju|Hvor mange biler kjører forbi på en time? = Observasjon og telling|Hvordan har folketallet endret seg siden 1950? = Statistikk fra SSB
345 # Koble feilen til navnet. # «Du er vel enig i at …» = Ledende spørsmål|Bare elever på sykkelverkstedet ble spurt = Skjevt utvalg|Paraplyene fikk skylden for avlyste kamper = Forveksler sammenheng og årsak|Stolpene starter på 90 = Avkuttet akse|Bare to av ti svarte = Lav svarprosent`,
  Y: `12 # Et spørreskjema til 200 elever er en [kvantitativ|kvalitativ|historisk] metode. Et langt intervju er en [kvalitativ|kvantitativ|tilfeldig] metode. # Tall gir oversikt, og samtaler gir forklaringer.
3 # Måler undersøkelsen det den skal, er den [gyldig|anonym|ledende]. Får vi samme svar neste gang, er den [pålitelig|kvalitativ|skjev]. # En god undersøkelse er begge deler.
45 # Fra 40 til 50 prosent er en økning på 10 [prosentpoeng|prosent|personer]. Regnet i prosent er økningen [25|10|50] prosent. # 10 delt på 40 er 0,25.`,
  M: `34 # Trykk på spørsmålene som er LEDENDE. # Hvor mange timer sov du i natt?|*Synes du ikke også at kantinen er altfor dyr?|Hvilket fag liker du best?|*Hvor irritert blir du av den dårlige bussruten?|Hvor lang tid bruker du til skolen? # Ledende spørsmål røper hva den som spør, mener.`,
  S: [
    { g: "1234", sp: "Gir dette tall (kvantitativt) eller dybde (kvalitativt)?", sp1: "Kvantitativt eller kvalitativt?", k: ["Kvantitativt", "Kvalitativt"], t: `0 # Telle hvor mange som går på rødt lys # Du får et tall
0 # Avkrysning på en skala fra 1 til 5 # Svarene kan regnes om til tall
0 # Statistikk over folketall # Statistikk består av tall
0 # Måle hvor lang tid elever bruker til skolen # Tid er et tall
0 # Meningsmåling blant 1000 personer # Resultatet blir prosent
1 # Intervju med en flyktning om det første året i Norge # Personen forteller med egne ord
1 # Å være med en familie en dag og skrive ned det du ser # Du får vite mye om få
1 # Gruppesamtale om hvordan det er å være ny på skolen # Målet er å forstå opplevelser
1 # Lese gamle dagbøker for å forstå hverdagen # Dagbøker gir detaljer og tanker
1 # Et åpent spørsmål: «Fortell hvorfor du sluttet på idrett» # Svaret kommer i ord` },
    { g: "345", sp: "Gjør dette undersøkelsen bedre eller dårligere?", sp1: "Bedre eller dårligere undersøkelse?", k: ["Bedre", "Dårligere"], t: `0 # Trekke hvem som skal spørres, tilfeldig # Alle får samme sjanse til å bli med
0 # Prøve skjemaet på noen få først # Da oppdager man uklare spørsmål
0 # Skrive hvor mange som ikke svarte # Leseren kan vurdere funnene
0 # La svarene være anonyme # Folk tør å svare ærlig
0 # Bruke både skjema og intervju # Tall og forklaringer utfyller hverandre
1 # Stille to spørsmål i ett: «Er skolen trygg og gøy?» # Hva skal man svare hvis bare det ene stemmer?
1 # Bare spørre dem som kommer på foreldremøtet # Utvalget blir skjevt
1 # Fjerne svar som ikke passer med det du trodde # Det er å pynte på resultatet
1 # La vennen din se hva hver enkelt har svart # Det bryter løftet om anonymitet
1 # Bruke ordet «ofte» uten å forklare det # Folk tolker ordet ulikt` }
  ],
  X: [["2345", 2.2, (r, n) => {
    const v = r.av(n === 2 ? ["snitt", "andel"] : n === 3 ? ["median", "andel", "poeng"] : ["poeng", "vekst", "median"]), komma = x => String(Math.round(x * 10) / 10).replace(".", ",");
    if (v === "snitt") { let l; do l = Array.from({ length: 5 }, () => r.hel(1, 12)); while (l.reduce((a, b) => a + b, 0) % 5); const s = l.reduce((a, b) => a + b, 0); return { type: "tall", sp: `Fem elever leste så mange bøker i fjor: ${og(l.map(String))}. Hva er gjennomsnittet?`, svar: s / 5, enhet: "bøker", losning: `${l.join(" + ")} = ${s}. ${s} : 5 = ${s / 5}.` }; }
    if (v === "median") { const l = Array.from({ length: 6 }, () => r.hel(2, 15)); l.push(r.hel(35, 60)); const t = l.slice().sort((a, b) => a - b); return { type: "tall", sp: `Sju elever oppga hvor mange timer de spilte forrige uke: ${og(r.bland(l).map(String))}. Hva er medianen?`, svar: t[3], enhet: "timer", hint: "Sett tallene i rekkefølge, og finn det i midten.", losning: `I rekkefølge: ${t.join(", ")}. Tallet i midten er ${t[3]}. Medianen blir lite påvirket av at én svarte ${t[6]}.` }; }
    if (v === "andel") { const p = r.hel(3, 19) * 5, tot = r.av([20, 40, 60, 80, 100, 120, 200]), a = tot * p / 100; return { type: "tall", sp: `${a} av ${tot} elever sa at de vil ha flere valgfag. Hvor mange prosent er det?`, svar: p, enhet: "%", losning: `${a} : ${tot} = ${String(p / 100).replace(".", ",")}, altså ${p} prosent.` }; }
    const a = r.av([10, 20, 25, 40, 50]), o = r.av([10, 20, 40, 60].filter(x => a * x % 100 === 0)), b = a + a * o / 100;
    if (v === "poeng") return { type: "tall", sp: `Oppslutningen om et forslag gikk fra ${a} prosent til ${b} prosent. Hvor mange prosentPOENG økte den?`, svar: b - a, enhet: "prosentpoeng", losning: `${b} − ${a} = ${b - a}. Prosentpoeng er forskjellen mellom de to prosenttallene.` };
    return { type: "tall", sp: `Oppslutningen om et forslag gikk fra ${a} prosent til ${b} prosent. Hvor mange PROSENT økte den?`, svar: o, enhet: "%", hint: "Del økningen på det den var før.", losning: `Økningen er ${b - a} prosentpoeng. ${b - a} : ${a} = ${komma(o / 100)}, altså ${o} prosent.` };
  }]],
  rask: `Spørsmålet du undersøker # Problemstilling # Konklusjon|Utvalg|Kilde
De som blir spurt # Utvalg # Median|Metode|Funn
Gir tall # Kvantitativ # Kvalitativ|Anonym|Ledende
Går i dybden # Kvalitativ # Kvantitativ|Tilfeldig|Skjev
Tallet i midten # Median # Gjennomsnitt|Prosent|Total
Fra 30 til 35 prosent # 5 prosentpoeng # 5 prosent|35 prosentpoeng|15 prosent
Dytter mot ett svar # Ledende # Åpent|Anonymt|Tilfeldig
Ingen vet hvem du er # Anonym # Ledende|Gyldig|Skjev
Lager norsk statistikk # SSB # NATO|LO|NRK
Måler det den skal # Gyldig # Skjev|Ledende|Anonym`
});

/* ============================== KILDER, FRAMSTILLINGER OG ALGORITMER ============================== */
FIG.to1 = () => kilde("Kolonistene tok det tomme landet i bruk og bygde veier, kirker og byer.", "Fra en skolebok", "Utgitt i en kolonimakt, " + LAGET, "slik det kunne stå i 1930");
FIG.to2 = () => kilde("Bestefar sa at de kom med soldater. Åkrene våre ble tatt, og vi måtte bygge veiene uten lønn.", "intervju", "Barnebarn av en bonde, " + LAGET, "om 1930");
FIG.minne = () => kilde("Til minne om byens store sønn, som gjorde handelen rik.", "Skilt", "Under en statue, " + LAGET, "1890");
FIG.minne2 = () => kilde("Mannen på statuen tjente penger på slavehandel. Her kan du lese om menneskene som betalte prisen.", "Skilt", "Nytt skilt ved den samme statuen, " + LAGET, "2023");
FIG.kibilde = () => F.kilde("[Bilde av en flom i en storby. Seks fingre på den ene hånda, og butikkskiltet har bokstaver som ikke finnes.]", { slag: "post", hvem: "Ukjent konto, " + LAGET, adresse: "Delt 80 000 ganger" });
FIG.boble = () => F.flyt(["Du ser ferdig én video om en konspirasjon", "Algoritmen foreslår tre til", "Du ser sjeldnere noe som sier imot", "Det virker som om «alle» mener det samme"], { farger: ["bla", "oransje", "rod", "lilla"] });
samf({
  id: "sf10-kilder", navn: "Kilder og framstillinger", ikon: "🔎", om: "Hvem forteller, hvem mangler, og hvordan former kildene det vi tror og gjør?",
  forklar: () => [
    { t: "Alle kilder er laget av noen, på et tidspunkt og med et formål. Husk **TONE**: *Troverdig? Objektiv? Nøyaktig? Egnet?* En kilde kan være dårlig til ett spørsmål og svært god til et annet." },
    { t: "**Gå ut av siden.** Faktasjekkere leser ikke bare det som står på nettsiden. De åpner nye faner og ser hva *andre* skriver om avsenderen. Det kalles *sidelengs lesing* og tar ofte under ett minutt.", f: F.flyt(["Du finner en påstand", "Åpne en ny fane", "Søk på avsenderen og på påstanden", "Sammenlign det flere uavhengige kilder sier"], { farger: ["oransje", "bla", "bla", "gronn"] }) },
    { t: "**Ensidige kilder:** Samme hendelse kan fortelles helt ulikt. Se på ordvalg, hva som er utelatt, og hvem som får snakke.", f: FIG.to1() + FIG.to2() },
    { t: "**Kilder som mangler:** Historien er ofte skrevet av dem som kunne skrive og hadde makt. Folk i slaveri, fattige, kvinner og urfolk har satt færre skriftlige spor. Da må vi lete andre steder: i muntlige fortellinger, gjenstander og rettsprotokoller." },
    { t: "**Algoritmer** velger hva du får se, ut fra det du har likt før. To personer kan søke på det samme og få ulike svar. Vil du ha et bredere bilde, må du lete aktivt etter andre syn.", f: FIG.boble() },
    { t: "**Framstillinger virker.** Filmer, lærebøker, statuer og bilder påvirker hva vi tror om grupper, og hvordan vi behandler dem. **Pass på:** Vær like kritisk til det du er enig i, som til det du er uenig i. Å tvile på *alt* er heller ikke kildekritikk. Målet er å finne ut hva som er best dokumentert." }
  ],
  B: `1 # kilde # noe vi kan hente informasjon fra # kilder|kilden
1 # kildekritikk # å vurdere om informasjon er til å stole på # kildekritisk
1 # avsender # den som står bak en kilde # avsenderen
2 # førstehåndskilde # en kilde som er laget av noen som selv var til stede # førstehåndskilder|primærkilde
2 # andrehåndskilde # en kilde som bygger på andre kilder # andrehåndskilder|sekundærkilde
2 # tendens # at en kilde trekker i én bestemt retning # tendensen|tendensiøs
3 # faktasjekk # å undersøke om en påstand stemmer # faktasjekke|faktasjekking
3 # stereotypi # en forenklet og fast forestilling om en gruppe # stereotypier|stereotyp
3 # desinformasjon # falsk informasjon som spres med vilje for å villede # =
4 # bekreftelsesfelle # at vi lettere tror på det som passer med det vi mener fra før # bekreftelsesfellen|bekreftelsestendens
4 # kildehull # at viktige stemmer eller opplysninger mangler i kildene # manglende kilder`,
  Q: `1 # Hva spør vi om når vi undersøker avsenderen av en kilde? # Hvem har laget den, og hvorfor? # Hvor lang er teksten?|Hvor mange har lest den til nå?|Hvor mange bilder er det? # Avsenderens mål påvirker både hva som er med, og hva som er utelatt.
1 # Hva er en førstehåndskilde om livet på en internatskole i 1955? # Et brev skrevet av en elev som bodde der # En lærebok i historie for ungdomsskolen|En spillefilm fra 2010 om en internatskole|Et leksikon på nettet # Eleven opplevde det selv. Kilden viser ikke alt, men gir et nært blikk.
1 # Hva bør du gjøre med en overraskende påstand du ikke har hørt før? # Se hva flere uavhengige kilder sier # Dele den før andre gjør det|Stole på den hvis den har mange «liker»|Glemme den uansett # Er den sann, har som regel flere skrevet om den.
1 # Hva kan røpe at et bilde er laget av KI? # Hender eller skrift som ser rare ut # At bildet er skarpt og i farger|At det er tatt utendørs om kvelden|At det er delt av en du kjenner # KI-bilder blir stadig bedre. Derfor er det tryggere å finne ut hvor bildet kommer fra, enn å lete etter feil.
1 # Hvorfor er det lurt å se når en kilde er laget? # Opplysningene kan være utdatert # Gamle kilder er alltid feil|Nye kilder er alltid riktige|Datoen viser hvem som har skrevet den # For historiske spørsmål kan en gammel kilde være akkurat det du trenger.
2 # Hva står bokstavene i TONE for? # Troverdighet, objektivitet, nøyaktighet og egnethet # Tekst, ord, navn og eksempel|Tid, oppgave, notat og emne|Tall, oversikt, nyhet og eksperiment # Du kan bruke spørsmålene på både nettsider, bilder og bøker.
2 # Hva er sidelengs lesing? # Å sjekke hva andre skriver om avsenderen # Å lese teksten fra høyre til venstre|Å lese bare overskriftene|Å snu mobilen på siden # Det er raskere enn å lese hele siden nøye, og det er slik profesjonelle faktasjekkere arbeider.
2 # Hva er desinformasjon? # Falsk informasjon spredt med vilje # Informasjon som er vanskelig å forstå|En ærlig skrivefeil|Informasjon på et fremmed språk # Deler noen noe feil uten å vite det, kalles det gjerne feilinformasjon.
2 # Hvorfor kan to personer få ulike treff når de søker på det samme? # Søket tilpasses tidligere bruk og sted # Den ene har skrevet feil|Internett er delt i to|Søketjenester trekker svarene tilfeldig # Prøv å søke med nøytrale ord, og bruk gjerne flere søketjenester.
2 # Hvilken kilde er best for å finne folketallet i Norge? # Statistisk sentralbyrå # En anonym blogg|En reklame fra et reisebyrå|Et bilde av en folkemengde # SSB har ansvaret for den offisielle statistikken i Norge.
2 # Hva kan være en grunn til at vi vet lite om hvordan mennesker i slaveri i USA opplevde livet sitt? # Mange fikk ikke lære å skrive # Ingen har vært interessert i det|De ville ikke at noen skulle vite det|Alle kildene er hemmelige # Noen fortellinger er likevel bevart, blant annet intervjuer fra 1930-årene med mennesker som hadde levd i slaveri.
3 # Hvorfor kan en propagandaplakat være en god kilde for en historiker? # Den viser hva makthaverne ville at folk skulle tro # Den forteller hvordan fienden egentlig oppførte seg|Den er laget av uavhengige forskere|Den er alltid basert på statistikk # Kildens verdi avhenger av spørsmålet. Som bevis for hvordan fienden var, er den dårlig.
3 # Hvordan kan stereotypier i film påvirke virkeligheten? # Folk kan møte en gruppe med fordommer de har fra filmen # Folk forstår alltid at alt i en film er oppdiktet|Filmer blir brukt som bevis i rettssaker mot gruppen|Filmer påvirker bare små barn # Vises en gruppe bare som kriminelle eller komiske, blir det vanskeligere å se enkeltmennesket.
3 # Hvorfor er vi ofte mindre kritiske til kilder vi er enige i? # De bekrefter det vi allerede tror # De er som regel best skrevet|Vi leser dem mer nøye enn andre|De har flere kilder # Det kalles bekreftelsesfellen. Et godt råd er å stoppe opp når du tenker «det var det jeg visste».
3 # Hvorfor er det ikke god kildekritikk å si «jeg tror ikke på noe som helst»? # Noe er bedre dokumentert enn annet # Alt som står i avisen, er sant|Kildekritikk er bare for historikere|Det er uhøflig mot forfatteren # Kildekritikk er å skille mellom sterke og svake bevis, ikke å avvise alt.
3 # Hvordan kan en framstilling av fortida brukes politisk? # Den kan gi en gruppe skylden eller rettferdiggjøre en krig # Fortida er over og kan ikke påvirke politikk i dag|Historikere bestemmer hva politikerne får lov til å si|Alle land har de samme lærebøkene i historie # Ledere har ofte vist til gamle «uretter» eller «storhetstider» for å få støtte.
4 # Hvilket ord i denne kilden skjuler mest? # «tomme» # «veier»|«bygde»|«kirker» # Landet var ikke tomt. Når ordet brukes, forsvinner menneskene som bodde der, fra fortellingen. # Var det noen der fra før? # to1
4 # Hva tilfører denne kilden som en kolonimakts skolebok neppe har med? # Erfaringen til dem som mistet jorda # Nøyaktige tall på veier|En oversikt over alle kolonier|Kolonimaktens planer # Kilden er en familiefortelling, så detaljer kan være endret. Men perspektivet er viktig. # Hvem får snakke her? # to2
4 # Hva er utelatt på skiltet fra 1890? # Hvordan mannen ble rik # Hvor mannen bodde|At mannen drev med handel|At noen satte pris på ham # Handelen kan ha vært lovlig den gangen. Men «rik handel» uten forklaring gjemmer hvem som betalte for rikdommen. # «Gjorde handelen rik»: med hva? # minne
4 # Hva har det nye skiltet endret? # Vi får se saken fra flere sider # Statuen er revet av kommunen|Historien om mannen er slettet|Mannen er blitt frikjent # Noen steder fjernes statuer, andre steder får de ny tekst. Folk er uenige om hva som er best. # Hvem er med i fortellingen nå? # minne2
4 # Hva er den beste grunnen til å ikke dele dette bildet? # Det har tegn på å være laget av KI # Det viser en by du ikke kjenner|Det er delt av svært mange kontoer|Det viser noe trist # Seks fingre og bokstaver som ikke finnes, er typiske feil. At mange har delt det, sier ingenting om det er sant. # Se på hånda og skiltet. # kibilde
4 # Hvordan kan personen i figuren best komme ut av bobla? # Lete aktivt etter gode kilder med andre syn # Se flere videoer fra den samme kanalen til slutt|Dele videoene med vennene|Trykke «liker» på alt algoritmen foreslår # Algoritmen gir mer av det samme. Du må selv ta det første skrittet ut. # Hva er det du sjelden får se? # boble
5 # Du skal skrive om en streik i 1931. Du har rapporten fra fabrikkeieren og dagboka til en politimann. Hvilken kilde mangler du mest? # En fra arbeiderne som streiket # En fra en annen fabrikkeier|En reklame for fabrikken|En værmelding fra 1931 # Uten arbeidernes stemme får du bare vite hvordan de med makt så på saken.
5 # Et nettsted uten navn på redaktøren skriver at «forskere er enige». Hva gjør du først? # Søker etter hvem som står bak, og hvilke forskere det gjelder # Stoler på det, siden forskere vet mer enn journalister flest|Leser alle de andre sakene på det samme nettstedet|Spør i kommentarfeltet der # Sidelengs lesing gir raskt svar. Seriøse nettsteder skriver hvem de er, og lenker til forskningen.
5 # En film om vikingene viser dem med horn på hjelmen. Hva viser det om framstillinger? # En feil kan bli «sann» når den gjentas ofte nok # Vikingene hadde egentlig horn|Filmer er de beste kildene til historie|Arkeologer liker ikke film # Ingen vikinghjelmer med horn er funnet. Bildet kommer blant annet fra kostymer i operaer på 1800-tallet.
5 # Læreboka fra 1950 sier nesten ingenting om samene. Hva kan det fortelle oss? # Hva de som laget boka, syntes var viktig # At det ikke bodde samer i Norge i 1950|At boka er verdiløs som kilde|At samene ba om å slippe # Det som er utelatt, er også en opplysning. Tausheten kan ha påvirket hvordan elever så på samer.
5 # To aviser skriver: «Demonstranter samlet seg» og «Bråkmakere stengte sentrum». Begge har rett i at gata var full. Hva er forskjellen? # Ordvalget styrer hvem vi får sympati med # Den ene avisen lyver om hvor det skjedde|Den ene er skrevet av KI|Det er ingen forskjell i innhold # Samme fakta kan rammes inn på ulike måter. Se etter ord som vurderer mens de later som de beskriver.`,
  P: `1 # En kilde kan være nyttig selv om den er ensidig. # En ensidig kilde kan aldri brukes til noe.
1 # Mange delinger beviser ikke at noe er sant. # Noe som er delt av mange, må være sant.
2 # En dagbok er en førstehåndskilde til livet til den som skrev den. # En dagbok er en andrehåndskilde for den som skrev den.
2 # Leksikon er ofte et godt sted å begynne. # Leksikon kan ikke brukes i skolearbeid.
3 # Det som mangler i kildene, kan være like viktig som det som står der. # Det som ikke står i kildene, har ikke skjedd.
3 # Vi kan forstå fortida bedre når nye kilder blir funnet. # Historien er ferdig skrevet og kan ikke endres.
4 # Statuer sier noe om dem som reiste dem. # Statuer viser alltid hvem som fortjente ære.
5 # Å nyansere et bilde er ikke det samme som å slette historien. # Å fortelle mer om en historisk person er å slette historien.`,
  R: `23 # Sett stegene i rekkefølge når du faktasjekker en påstand. # Stoppe opp før du deler|Finne ut hvem som står bak|Se hva andre kilder sier|Bestemme hvor sikker påstanden er # Det viktigste steget er det første.
45 # Sett kildene i rekkefølge, fra den som ble laget nærmest hendelsen, til den som ble laget lengst unna. # Notat skrevet mens det skjedde|Avis dagen etter|Selvbiografi tjue år senere|Lærebok hundre år senere # Nærhet gir detaljer. Avstand kan gi bedre oversikt.`,
  A: `123 # Koble spørsmålet til en egnet kilde. # Hvor mange bor i fylket? = Tabell fra SSB|Hva sier loven om stemmerett? = Lovdata|Hvordan opplevde folk krigen? = Dagbøker og intervjuer|Hva mener partiet om skole? = Partiprogrammet
345 # Koble kilden til en svakhet. # Partiprogram = Forteller bare det partiet vil framheve|Personlig dagbok = Viser bare én persons opplevelse|Selvbiografi = Kan være preget av å ville framstå godt|Reklame = Nevner ikke ulempene|KI-svar = Kan være oppdiktet uten at det synes`,
  Y: `12 # En kilde laget av en som var til stede, er en [førstehåndskilde|andrehåndskilde|fagbok]. Den som står bak, er [avsenderen|leseren|algoritmen]. # Begge deler er med på å avgjøre hva kilden kan brukes til.
3 # En forenklet forestilling om en gruppe er en [stereotypi|statistikk|faktasjekk]. Den kan gi [fordommer|kunnskap|likestilling]. # Det hjelper å møte og lese om mange ulike mennesker.
45 # Vi tror lettest på det som passer med det vi [mener fra før|er uenige i|ikke har hørt]. Det kalles [bekreftelsesfellen|sidelengs lesing|kildehull]. # Alle går i fellen av og til.`,
  M: `34 # Trykk på setningene der skribenten VURDERER. Teksten er laget for oppgaven. # Møtet startet klokken 18.|*Den håpløse planen ble lagt fram.|Åtte personer tok ordet.|*Heldigvis tok noen til fornuft.|Forslaget fikk 12 mot 9 stemmer. # «Håpløse», «heldigvis» og «til fornuft» viser hva skribenten mener.`,
  S: [
    { g: "1234", sp: "Er dette en førstehåndskilde eller en andrehåndskilde til hendelsen?", sp1: "Førstehånds- eller andrehåndskilde?", k: ["Førstehåndskilde", "Andrehåndskilde"], hint: "Var den som laget kilden, til stede?", t: `0 # Brev fra en soldat ved fronten # Soldaten skrev om det han selv opplevde
0 # Foto tatt under demonstrasjonen # Fotografen var til stede
0 # Dagbok fra en elev under okkupasjonen # Eleven levde i det
0 # Referat fra bystyremøtet, skrevet på møtet # Referenten satt i rommet
0 # Intervju med en som overlevde # Personen forteller om egne opplevelser
1 # Lærebok om første verdenskrig fra 2020 # Forfatteren bygger på andre kilder
1 # Leksikonartikkel om svartedauden # Den er skrevet lenge etterpå
1 # Spillefilm om unionsoppløsningen # Filmen er laget av folk som ikke var der
1 # Elevoppgave om Alta-saken fra 2025 # Eleven har brukt andres opplysninger
1 # Podkast der to historikere diskuterer vikingtiden # De tolker funn og tekster` },
    { g: "345", sp: "Gir dette et bredere eller et smalere bilde av en sak?", sp1: "Bredere eller smalere bilde?", k: ["Bredere", "Smalere"], t: `0 # Lese aviser med ulikt syn # Du ser hva de er uenige om
0 # Intervjue både sjefer og ansatte # Begge sider får snakke
0 # Lete i arkiver etter kvinners brev # Det fyller et hull i kildene
0 # Søke med nøytrale ord # Søket styrer ikke svaret i én retning
0 # Bruke kilder fra flere land # Land forteller ofte ulikt om samme krig
1 # Bare følge kontoer du er enig i # Da møter du sjelden motargumenter
1 # Bruke bare det første treffet # Rekkefølgen er bestemt av en algoritme
1 # La være å nevne funn som ikke passer # Leseren får ikke vite alt
1 # Bruke bare kilder fra seierherren # Den andre siden mangler
1 # Søke på «bevis for at jeg har rett» # Søket gir deg det du leter etter` }
  ],
  rask: `Laget av øyenvitne # Førstehånds # Andrehånds|Oppdiktet|Anonym
Den som står bak # Avsender # Mottaker|Leser|Tittel
Falskt med vilje # Desinformasjon # Statistikk|Satire|Sitat
Sjekke en påstand # Faktasjekk # Stereotypi|Reklame|Tendens
Fast bilde av en gruppe # Stereotypi # Statistikk|Tidslinje|Referat
T-en i TONE # Troverdig # Tydelig|Trygg|Teknisk
E-en i TONE # Egnet # Enkel|Ekte|Elektronisk
Norsk statistikk # SSB # ung.no|Lovdata|NVE
Velger hva du ser # Algoritme # Arkiv|Leksikon|Referat
Trekker én vei # Tendens # Median|Dato|Utvalg`
});

/* ============================== DRØFTE OG LEGGE FRAM (fri skriving: ikke med i prøvene) ============================== */
FIG.oppbygging = () => F.flyt(["Innledning: Hva er spørsmålet, og hvorfor er det viktig?", "Argumenter for, med begrunnelse og eksempel", "Argumenter mot, med begrunnelse og eksempel", "Vurdering: Hva veier tyngst, og for hvem?", "Konklusjon: svaret ditt, og hva som er usikkert"], { farger: ["lilla", "gronn", "rod", "oransje", "bla"] });
FIG.avsnitt = () => kilde("Stemmerettsalderen bør vurderes på nytt. Unge skal leve lengst med følgene av det som blir vedtatt. På den andre siden er man ikke myndig før man er 18. Likevel kan man betale skatt og straffes før det.", "Elevtekst", "Elev på 10. trinn, " + LAGET);
FIG.stikkord = () => kilde("Årsaker: kull og olje. Følger: tørke, flom, flytting. Tiltak: avgift, teknologi. Uenighet: hvem betaler?", "Stikkordlapp", "Til en presentasjon, " + LAGET);
FIG.kort = () => kilde("Den kalde krigen var en konflikt mellom USA og Sovjetunionen. Den varte fra 1947 til 1991.", "Elevsvar", "Svar på oppgaven «Drøft hvem som hadde mest skyld i den kalde krigen», " + LAGET);
const DFRI = {
  1: [["Bør skolen ha mobilfrie dager? Skriv ett argument for og ett argument mot. Begrunn begge.", "Et argument for er at vi snakker mer sammen i friminuttene, fordi ingen sitter med hver sin skjerm. Et argument mot er at noen trenger mobilen for å føle seg trygge, for eksempel hvis de må nå foreldrene sine."],
    ["Bør kinobilletter være gratis for alle under 18 år? Skriv ett argument for og ett argument mot. Begrunn begge.", "Et argument for er at alle får være med, uansett hvor god råd familien har. Et argument mot er at noen må betale for billettene, og da får kommunen mindre penger til bibliotek og idrett."],
    ["Bør byen stenge sentrum for biler? Skriv ett argument for og ett argument mot. Begrunn begge.", "Et argument for er at lufta blir renere og gatene tryggere for barn. Et argument mot er at de som har vondt for å gå, kan få det vanskeligere, og at butikker kan miste kunder som kommer langveisfra."]],
  2: [["Forklar forskjellen på vær og klima med egne ord, og gi ett eksempel på hvert.", "Vær er det som skjer akkurat nå eller de neste dagene. Et eksempel er at det regner i Bergen i dag. Klima er gjennomsnittet av været over mange år, ofte tretti. Et eksempel er at kysten av Norge har milde vintre. En enkelt kald dag forandrer derfor ikke klimaet."],
    ["Forklar hvorfor vi har menneskerettigheter, og gi et eksempel på hva de kan bety for en ungdom i Norge.", "Etter andre verdenskrig ville landene i FN hindre at stater igjen kunne ta livet og friheten fra folk. Derfor ble de enige om rettigheter som gjelder alle mennesker. For en ungdom i Norge betyr det for eksempel retten til skole, og retten til å bli hørt i en sak som gjelder en selv."],
    ["Forklar hva opposisjonen på Stortinget gjør, og hvorfor den er viktig.", "Opposisjonen er partiene som ikke støtter regjeringen. De stiller spørsmål til statsrådene, foreslår andre løsninger og kan være med på å felle regjeringen. Det er viktig fordi noen må kontrollere dem som har makt. Uten opposisjon får velgerne heller ikke vite hvilke andre valg som finnes."]],
  3: [["Forklar minst to årsaker til at den kalde krigen startet. Skill mellom årsaker som hadde bygd seg opp, og det som skjedde rett etter krigen.", "En årsak som hadde bygd seg opp lenge, var at USA og Sovjetunionen hadde helt ulike syn på samfunnet. USA ville ha marked og frie valg, mens Sovjetunionen ville at staten skulle eie det meste. Rett etter krigen innførte Sovjetunionen kommunistiske regimer i Øst-Europa. USA ble redd for at flere land skulle følge etter og ga støtte til landene i vest. Begge følte seg truet."],
    ["Forklar minst to konsekvenser av fornorskingen, én for enkeltmennesker og én for samfunnet.", "For enkeltmennesker førte fornorskingen til at mange mistet språket sitt. Barn som ikke fikk snakke samisk eller kvensk på skolen, kunne lære å skamme seg, og noen kunne senere ikke snakke med besteforeldrene. For samfunnet førte den til at kunnskap og tradisjoner gikk tapt, og til at tilliten til staten ble svekket. Derfor beklaget Stortinget uretten i 2024, og det trengs fortsatt tiltak for språkene."],
    ["Forklar hvordan ett tiltak for miljøet kan påvirke både folk og økonomi. Velg tiltaket selv.", "Et tiltak er å bygge jernbane i stedet for ny motorvei. For miljøet betyr det mindre utslipp, fordi mange kan reise sammen. For folk kan det gi en tryggere og roligere reise, men de som bor langt fra stasjonen, får lite nytte av det. For økonomien er det dyrt å bygge, men det kan spare penger på lang sikt fordi veiene slites mindre."]],
  4: [["Drøft om sosiale medier er bra for demokratiet. Ta med argumenter på begge sider.", "Sosiale medier kan være bra for demokratiet fordi flere får si hva de mener. Før bestemte redaktørene hvem som slapp til. Nå kan en elev nå tusenvis med en god sak. På den andre siden belønner algoritmene ofte det som vekker sinne, og da kan debatten bli hard. Noen slutter å delta fordi de blir hetset. Jeg mener at fordelene er store, men bare hvis plattformene tar ansvar og vi lærer å vurdere kilder. Virkningen avhenger altså av hvordan de brukes."],
    ["Drøft om det er riktig å bruke sivil ulydighet for å stanse en utbygging i naturen. Ta med argumenter på begge sider.", "Sivil ulydighet er å bryte loven åpent og uten vold. Et argument for er at naturen kan bli ødelagt for alltid, og at vanlige protester noen ganger ikke blir hørt. Alta-saken ga samene flere rettigheter etterpå. Et argument mot er at vi har valg, høringer og domstoler, og at alle må følge vedtak også når de er uenige. Hvis hver gruppe velger hvilke lover den vil følge, svekkes demokratiet. Jeg mener det bare kan forsvares når andre veier er prøvd først."],
    ["Drøft om rike land bør betale mest for klimatiltak. Ta med argumenter på begge sider.", "Et argument for er at rike land har sluppet ut mye i lang tid og har råd til å betale. Mange som rammes av tørke og flom, har nesten ikke bidratt til problemet. Et argument mot er at noen land med voksende økonomi slipper ut svært mye i dag, og at alle derfor må bidra. Noen er også bekymret for om pengene blir brukt riktig. Jeg mener at rike land bør betale mest, men at alle må ha egne mål."]],
  5: [["Var det noe som kunne ha hindret eller dempet én konflikt du kjenner til? Velg konflikten selv, og vurder hvor sikker du er.", "Jeg har valgt folkemordet i Rwanda. En forutsetning som kunne vært annerledes, er reaksjonen fra omverdenen. FN hadde soldater i landet, men styrken ble gjort mindre da volden startet. Hvis flere land hadde sendt hjelp raskt, kunne trolig mange liv vært reddet. En annen forutsetning er hatpropagandaen på radio, som kunne vært stanset tidligere. Likevel hadde motsetningene bygd seg opp gjennom lang tid, også under kolonistyret. Derfor er jeg ikke sikker på at folkemordet kunne vært hindret helt, men jeg mener det kunne vært mye mindre omfattende."],
    ["En kommune vil bygge vindkraft i et område der det drives reindrift. Drøft saken ut fra minst tre aktører, og kom med din egen vurdering.", "Kraftselskapet vil bygge fordi samfunnet trenger ren strøm, og fordi det gir inntekter. Kommunen kan være enig, siden pengene kan gå til skole og helse. Reindriftsutøverne er imot, for reinen kan sky området, og da trues både levebrødet og kulturen. De har også vern i internasjonale avtaler, og Fosen-saken viste at slike rettigheter kan veie tyngst i retten. Jeg mener at klimaet er viktig, men at kommunen først må undersøke om det finnes et annet sted å bygge. Hvis ikke, må reindriften bli hørt på ordentlig før noe blir vedtatt."],
    ["«Teknologien løser flere problemer enn den skaper.» Drøft påstanden med minst to eksempler, og ta med hva som er usikkert.", "Påstanden kan støttes av historien. Vaksiner har reddet millioner av liv, og vaskemaskinen ga mange kvinner tid til å ta utdanning og arbeid. På den andre siden ga fabrikker og biler store utslipp, og sosiale medier har gjort det lettere å hetse og overvåke. Ofte løser ny teknologi et problem som en eldre teknologi har skapt, slik solceller kan erstatte kull. Jeg mener at påstanden stemmer for helse, men at den er mer usikker for miljøet. Det avgjørende er hvilke regler vi lager, og hvem som har råd til teknologien."]]
};
samf({
  id: "sf10-drofte", navn: "Drøfte og legge fram", ikon: "🎤", om: "Bygg opp en drøfting, bruk kilder, og gjør deg klar til å snakke om fag foran andre.", lang: true, uprovd: true,
  forklar: () => [
    { t: "Se nøye på **verbet i oppgaven**. *Gjør greie for* betyr å fortelle klart hva som skjedde eller hvordan noe er. *Forklar* betyr å vise hvorfor. *Drøft* betyr å se saken fra flere sider og veie argumentene mot hverandre.", f: spalter([["Gjør greie for", "bla", ["Hva? Hvem? Når?"]], ["Forklar", "gronn", ["Hvorfor? Hvordan?"]], ["Drøft", "oransje", ["For og mot", "Hva veier tyngst?"]]]) },
    { t: "En drøfting har en tydelig oppbygging. Den viktigste delen er *vurderingen*. Der viser du at du kan tenke selv.", f: FIG.oppbygging() },
    { t: "Et godt argument har tre deler: **påstand**, **begrunnelse** og **eksempel**. «Mobilfri skole er bra» er bare en påstand. Legg til *fordi* og *for eksempel*, så blir den til å stole på.", f: F.flyt(["Påstand: Flere bør få sommerjobb", "Begrunnelse: fordi de lærer om økonomi og ansvar", "Eksempel: Kommunen vår ga 40 unge jobb i parken"], { farger: ["lilla", "bla", "gronn"] }) },
    { t: "**Bindeord** viser hvordan tankene henger sammen. Årsak: *fordi, derfor*. Motsetning: *likevel, på den andre siden*. Vurdering: *det veier tyngst at, dette avhenger av*." },
    { t: "**Muntlig:** Bruk stikkord, ikke hele setninger. Si først hva du skal snakke om. Se på dem som hører på. Øv høyt og ta tiden. Får du et spørsmål du ikke kan svare på, si: «Det er jeg ikke sikker på, men jeg tror …, fordi …»", f: FIG.stikkord() },
    { t: "**Pass på:** Å skrive det du mener uten å nevne den andre siden er ikke å drøfte. Å skrive for og mot uten å vurdere er heller ikke nok. Husk å fortelle hvor opplysningene kommer fra." }
  ],
  B: `1 # argument # en grunn som støtter det du mener # argumenter|argumentet
1 # konklusjon # det du kommer fram til på slutten # konklusjonen
1 # drøfte # å se en sak fra flere sider og veie argumentene # drøfting|drøft
2 # motargument # en grunn som taler imot det du mener # motargumenter|motargumentet
2 # påstand # noe man sier er sant eller riktig # påstanden|påstander
2 # begrunnelse # forklaringen på hvorfor man mener noe # begrunnelsen
3 # disposisjon # en plan for rekkefølgen i en tekst eller et foredrag # disposisjonen
3 # nyansere # å vise at noe er mer sammensatt enn det først ser ut som # nyansering
4 # perspektiv # synsvinkelen man ser en sak fra # perspektivet`,
  Q: `1 # Hva betyr det å drøfte? # Å se saken fra flere sider og vurdere # Å skrive så mye som mulig om det man mener|Å fortelle hva som skjedde først|Å finne den ene som har rett # Vurderingen skiller en drøfting fra en ren oppramsing.
1 # Hvilket ord viser at det kommer en motsetning? # Likevel # Derfor|Fordi|Dessuten # «Dessuten» legger til noe, mens «fordi» og «derfor» viser årsak.
1 # Hvilket ord viser at det kommer en begrunnelse? # Fordi # Likevel|Først|Kanskje # Et argument uten «fordi» er ofte bare en påstand.
1 # Hva hører hjemme i en konklusjon? # Svaret på spørsmålet # Et helt nytt argument|En liste over kilder|En presentasjon av temaet # Konklusjonen bør bygge på det du alt har skrevet. Nye argumenter hører hjemme tidligere.
1 # Hva bør stå på en stikkordlapp? # Korte ord som minner deg på hva du skal si # Hele foredraget skrevet ut, ord for ord|Bare overskriften på foredraget|Svarene du tror læreren vil ha # Leser du opp hele setninger, mister du lett kontakten med dem som hører på.
2 # Oppgaven sier «Gjør greie for årsakene til Alta-saken». Hva skal du gjøre? # Forklare klart hvorfor saken oppsto # Skrive hva du synes om vannkraft|Bare skrive når den skjedde|Skrive for og mot fornorsking # Her trenger du ikke ta stilling, men du må vise at du har oversikt.
2 # Hvilken setning har både påstand og begrunnelse? # «Vi bør kaste mindre mat, fordi produksjonen gir store utslipp.» # «Vi bør kaste mindre mat, og det bør vi begynne med i dag!»|«Mange snakker om matsvinn nå for tiden.»|«Mat produseres på gårder og i fabrikker over hele verden.» # Se etter et ord som binder påstanden til en grunn.
2 # Hvor passer et motargument best i en drøfting? # Midt i, der du kan svare på det # I overskriften|Etter kildelisten|Ingen steder, det svekker teksten # Å ta med det beste motargumentet gjør deg mer troverdig.
2 # Hvordan bør du bruke en kilde i en muntlig presentasjon? # Si hvor opplysningen kommer fra # Lese opp hele nettadressen|La være å nevne den|Vise den etter at alle har gått # Si for eksempel: «Ifølge Statistisk sentralbyrå …»
2 # Hva er en disposisjon? # En plan for rekkefølgen # En liste over ord du ikke kan|Karakteren på oppgaven|Den siste setningen # Med en plan blir det lettere å holde tråden.
3 # Hva er svakest i dette argumentet: «Alle vet at bilfrie byer er best»? # Det mangler begrunnelse og bruker «alle vet» # Det handler om byer|Det er for kort til å være et argument|Det er skrevet uten tall # «Alle vet» later som om saken er avgjort. Spør heller: Best for hvem, og hvorfor?
3 # Hva er forskjellen på å være uenig og å drøfte? # Den som drøfter, prøver også å forstå det andre synet # Den som drøfter, skal aldri vise sin egen mening|Uenighet er forbudt i fagtekster|Drøfting gjøres bare skriftlig # Du kan godt ha en tydelig mening til slutt.
3 # Du får et spørsmål på muntlig eksamen som du ikke er sikker på. Hva er best? # Tenke høyt og si hva du bygger svaret på # Svare på et annet spørsmål som du kan bedre|Finne på et årstall så det høres sikkert ut|Si at det ikke var pensum # Sensor vil se hvordan du resonnerer. Det er lov å være usikker på en saklig måte.
3 # Hvilken setning nyanserer? # «Tiltaket virker i byer, men ikke like godt der avstandene er store.» # «Tiltaket virker alltid, og det burde vært innført for lenge siden.»|«Tiltaket er dumt, uansett hvor man bor.»|«Tiltaket ble vedtatt i fjor.» # Å nyansere er å vise når noe gjelder, og når det ikke gjør det.
3 # Hva gjør et eksempel i et argument? # Viser at grunnen gjelder i virkeligheten # Erstatter grunnen, så du slipper å forklare|Gjør teksten helt nøytral|Avslutter drøftingen # Ett eksempel er ikke et bevis, men det gjør argumentet lettere å forstå.
4 # Hva mangler mest i elevteksten? # En konklusjon # En innledning|Et argument mot|Et argument for # Teksten veksler fint mellom sidene, men sier ikke hva eleven kommer fram til. # Les den siste setningen. Får vi et svar? # avsnitt
4 # Hva er galt med dette svaret på drøftingsoppgaven? # Det gjør greie for, men drøfter ikke # Årstallene for konflikten er helt feil|Det er for mange argumenter for USA|Det mangler navn på land # Eleven skulle vurdert ansvaret til begge parter. Svaret forteller bare hva konflikten var. # Se på verbet i oppgaven. # kort
4 # Hvilket stikkord på lappen egner seg best til å vise drøfting? # «Uenighet: hvem betaler?» # «Årsaker: kull og olje»|«Følger: tørke»|«Tiltak: avgift» # Der kan eleven vise ulike syn og veie dem. De andre punktene er mest forklaring. # Hvor kan man være uenig? # stikkord
4 # På hvilket trinn i oppbyggingen viser du best at du kan tenke selvstendig? # Vurderingen # Innledningen|Argumentene for|Argumentene mot # Der forklarer du hvorfor noe veier tyngre enn noe annet. # Hvor tar du egne valg? # oppbygging
4 # Hvilken setning egner seg best til å VEIE argumenter mot hverandre? # «Selv om prisen er høy, veier hensynet til sikkerheten tyngst, fordi …» # «Et annet viktig argument er prisen, som er svært høy.»|«Prisen er 40 millioner kroner, og det er mye penger for kommunen.»|«Noen liker det, andre ikke.» # Setningen setter to hensyn opp mot hverandre og sier hvorfor det ene er viktigst.
5 # Du drøfter om Norge bør ta imot flere kvoteflyktninger. Hvilken konklusjon er best begrunnet? # «Jeg mener ja, fordi behovet er stort, men kommunene må få nok ressurser.» # «Ja, for alle andre tar feil.»|«Det finnes argumenter på begge sider, så det er umulig å mene noe.»|«Nei, det er bare sånn det er.» # En konklusjon med motsatt syn kan være like god, hvis den er like godt begrunnet.
5 # To elever drøfter samme sak og kommer til ulike svar. Hva betyr det? # Begge kan ha gjort en god jobb # Den ene må ha regnet feil|Læreren har stilt et umulig spørsmål|Den som skrev mest, har rett # I spørsmål om verdier vurderes begrunnelsen, ikke hvilken side du lander på.
5 # Du har fem minutter til å presentere «Makt i lokalsamfunnet». Hva er den beste avgrensningen? # Én sak der du følger hvem som påvirket vedtaket # Alt om hvem som har hatt makt i Norge siden 1814|En liste over alle i kommunestyret|Bare definisjonen av makt # Ett konkret eksempel gir plass til både forklaring og drøfting.
5 # Sensor spør: «Hvor sikker er du på dette?» Hva er det beste svaret? # Fortelle hva du bygger på, og hva kildene ikke sier # Si at du er helt sikker, for ellers trekker det ned|Si at det sto på en nettside du fant|Gå raskt videre til neste tema # Å vise hva som er usikkert, er et tegn på god metode.`,
  P: `1 # Et argument trenger en begrunnelse. # Et argument er bedre jo flere utropstegn det har.
1 # En presentasjon bør øves på høyt. # En presentasjon blir best når den aldri er øvd på.
2 # Å drøfte er å vurdere flere sider. # Å drøfte er å skrive bare det man selv mener.
3 # Man kan ha en klar mening og likevel vise respekt for andre syn. # Den som viser til motargumenter, har ingen egen mening.
4 # To godt begrunnede svar kan ha ulik konklusjon. # Bare én konklusjon kan være godt begrunnet.
5 # Å si hva som er usikkert, kan styrke et svar. # Å innrømme usikkerhet gjør alltid et svar dårligere.`,
  R: `234 # Sett delene av en drøfting i rekkefølge. # Presentere spørsmålet|Legge fram argumenter på begge sider|Veie argumentene mot hverandre|Konkludere # Konklusjonen kommer til slutt, for den skal bygge på vurderingen.
12 # Sett delene i argumentet i rekkefølge. # Vi bør ha gratis skolemat|fordi mange elever hopper over måltider|for eksempel svarte flere i klassen vår at de ikke spiser frokost # Påstand, begrunnelse og eksempel.
45 # Sett forberedelsene til muntlig eksamen i rekkefølge. # Lese oppgaven og finne verbet|Avgrense til en problemstilling|Finne og vurdere kilder|Lage disposisjon med stikkord|Øve høyt og ta tiden # Forstår du ikke oppgaven, hjelper det ikke å øve.`,
  A: `123 # Koble bindeordet til det det viser. # Fordi = Årsak|Likevel = Motsetning|Dessuten = Noe legges til|For eksempel = Eksempel|Til slutt = Avslutning
345 # Koble verbet i oppgaven til det du skal gjøre. # Gjør greie for = Fortelle klart og presist hvordan noe er|Forklar = Vise hvorfor eller hvordan noe skjer|Sammenlign = Finne likheter og forskjeller|Drøft = Veie ulike syn mot hverandre|Vurder = Si hvor godt eller viktig noe er, og begrunne det`,
  Y: `123 # Skolen bør kjøpe brukte møbler, [fordi|likevel|først] det sparer penger. [På den andre siden|Derfor|Fordi] kan brukte stoler være slitt. # Det første ordet viser årsak, det andre viser motsetning.
45 # Tiltaket er dyrt. [Likevel|Fordi|Dessuten] mener jeg at det er riktig, [fordi|men|eller] det kan redde liv. # Her settes prisen opp mot en begrunnelse som veier tyngre.`,
  M: `345 # Trykk på setningene som VURDERER, altså veier hensyn mot hverandre. # Avgiften ble innført i 1991.|*Selv om avgiften rammer noen hardt, er klimahensynet viktigere på lang sikt.|Mange kjører elbil.|*Fordelen for byene er større enn ulempen for hyttefolket.|Forslaget kom fra regjeringen. # De to setningene sammenligner hensyn og sier hva som er viktigst.`,
  S: [
    { g: "12345", sp: "Hvilken del av en drøfting passer setningen best i?", sp1: "Hvilken del av drøftingen er dette?", k: ["Innledning", "Argument", "Konklusjon"], t: `0 # «I denne teksten ser jeg på om skoledagen bør starte senere.» # Setningen presenterer spørsmålet
0 # «Kunstig intelligens er i ferd med å endre skolen. Er det bra?» # Setningen vekker interesse og stiller spørsmålet
0 # «Først forklarer jeg hva sivil ulydighet er.» # Setningen sier hva som kommer
0 # «Hvem bør betale for klimatiltakene? Spørsmålet er omstridt.» # Setningen viser hvorfor saken er viktig
1 # «Elever som sover mer, konsentrerer seg bedre.» # Setningen gir en grunn
1 # «På den andre siden kan bussene bli fulle.» # Setningen er et motargument
1 # «For eksempel sparte nabokommunen to millioner på dette.» # Eksempelet støtter en grunn
1 # «En ulempe er at tiltaket rammer dem med lav inntekt.» # Setningen er et motargument
2 # «Alt i alt mener jeg at fordelene veier tyngst.» # Setningen gir svaret
2 # «Derfor bør kommunen prøve ordningen i ett år først.» # Setningen avslutter med et forslag
2 # «Svaret avhenger altså av hva vi vil prioritere.» # Setningen oppsummerer vurderingen
2 # «Samlet sett er argumentene mot sterkest.» # Setningen veier og konkluderer` }
  ],
  X: [["12345", 3.2, (r, n) => { const [sp, eksempel] = r.av(DFRI[n]); return { type: "fri", sp, eksempel, min: [25, 35, 50, 60, 75][n - 1], sjekk: n < 2 ? ["Jeg har ett argument for og ett mot", "Begge har en begrunnelse"] : n < 4 ? ["Jeg svarer på det oppgaven spør om", "Jeg forklarer hvorfor, og ikke bare hva", "Jeg har med minst ett eksempel"] : ["Jeg har med flere sider av saken", "Argumentene har begrunnelse og eksempel", "Jeg veier dem mot hverandre", "Jeg har en konklusjon, eller sier hva som er usikkert"] }; }]]
});
}
