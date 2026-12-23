/* Historie VG3, del 1: historiefaglig arbeid, revolusjonene, 1814, industri, imperialisme og kampen om rettigheter. Fakta er sjekket mot blant annet SNL, Stortinget, Norgeshistorie og SSB. */
{
/* ---------- Hjelpere (de samme står i samfunn-13.js og samfunn-13b.js) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur (navn i FIG)     et feil svar kan ha egen kommentar: «feil ~ kommentar»
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   H  årstall # kort navn # hva som skjedde
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring                    A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring                          M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }        L  { g, tittel, tekst, q: linjer som i Q }: tekster med flere spørsmål
   X  [[grader, vekt, (r, n) => oppgave], …]                                     fri  { g, l: [oppgaver] }
   Kildene er laget for oppgavene når det står «Tenkt kilde». Da er innholdet typisk for tiden, men ikke et sitat. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const FIG = {}, HINT = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", rekke: "Finn det som må ha kommet først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først.", sorter: "Hva kjennetegner hver gruppe? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av alternativene.", merk: "Les alt før du trykker.", tekst: "Begrepet er forklart i innledningen til temaet.", tall: "Tenk på hva som skjedde rett før og rett etter." };
const enQ = (r, x) => { const [, sp, svar, feil, los, hint, fig] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || HINT[fl ? "flervalg" : "valg"], losning: los, ...(fig ? { fig: FIG[fig]() } : {}) }; };
const hist = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), H = rader(o.H).map(h => [+h[0], h[1], h[2]]), R = rader(o.R), A = rader(o.A), Y = rader(o.Y), M = rader(o.M), S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), RA = rader(o.rask);
  const paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => [...x[0]].some(g => Math.abs(g - n) < 2));
  const lag = {
    q: (r, n) => enQ(r, r.av(paa(Q, n))),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall();
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv fagbegrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), losning: los };
    },
    h: (r, n) => {
      const k = r.tall(), vis = l => l.slice().sort((a, b) => a[0] - b[0]).map(x => `${x[0]}: ${pkt(stor(x[2]))}`).join("\n"), x = r.av(H), ulikt = l => { const ut = []; r.bland(l).forEach(y => { if (!ut.some(z => z[0] === y[0])) ut.push(y); }); return ut; };
      if (k < .35 || n === 5 && k < .6) { const l = ulikt(H).slice(0, n < 3 ? 4 : 5).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene i kronologisk rekkefølge. Den eldste skal først.", svar: l.map(y => y[1]), losning: vis(l) }; }
      const l = [x, ...ulikt(H.filter(y => y[0] !== x[0])).slice(0, 3)];
      if (k < .68 || n === 5) return { type: "valg", sp: "Hvilken hendelse hører til spørsmålstegnet på tidslinjen?", fig: F.tidslinje(l.map((y, i) => [y[0], i ? y[1] : "?", i ? "bla" : "rod"])), svar: x[1], feil: ulikt(H.filter(y => !l.includes(y) && y[0] !== x[0])).slice(0, 3).map(y => y[1]), hint: "Se på årstallet, og på hva som skjedde rett før og rett etter.", losning: vis(l) };
      if (n > 2) return { type: "tall", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: x[0], aar: true, tol: n === 3 ? 2 : 1, losning: `${pkt(stor(x[2]))} Det var i ${x[0]}. ${n === 3 ? "To år" : "Ett år"} feil godtas her.` };
      return r.sjanse(.5) ? { type: "valg", sp: `Hva skjedde i ${x[0]}?`, svar: stor(x[2]), feil: l.slice(1).map(y => stor(y[2])), losning: vis(l) } : { type: "valg", sp: `Hvilket år var det? ${pkt(stor(x[2]))}`, svar: String(x[0]), feil: l.slice(1).map(y => String(y[0])), losning: vis(l) };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(A, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0]}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(x[2]) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${t[0]}. ${pkt(t[2])}`.replace(/([.!?»])\. /, "$1 ") })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    },
    l: (r, n) => { const x = r.av(o.L.filter(t => t.g.includes(n))); return { passasje: { tittel: x.tittel, tekst: x.tekst, fig: x.fig && x.fig() }, deler: rader("0 # " + x.q.trim().split("\n").join("\n0 # ")).map(q => enQ(r, q)) }; },
    f: (r, n) => ({ type: "fri", ...r.av(o.fri.l) })
  };
  const lager = n => [[6, "q", paa(Q, n)], [1.3, "p", nar(P, n)], [n < 3 ? 1.8 : .9, "b", B], [n > 3 ? .8 : 1.4, "h", H], [1, "r", paa(R, n)], [1, "a", paa(A, n)], [1, "y", paa(Y, n)], [1.2, "m", paa(M, n)], [1.5, "s", S.filter(s => s.g.includes(n))], [1.2, "l", (o.L || []).filter(t => t.g.includes(n))], [.7, "f", o.fri && o.fri.g.includes(n) ? [1] : []]].filter(x => x[2].length).map(x => [x[0], lag[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const { Q: _q, P: _p, B: _b, H: _h, R: _r, A: _a, Y: _y, M: _m, S: _s, L: _l, X: _x, fri: _f, rask: _k, ...f } = o;
  ferdighet({ fag: "samfunn", trinn: 13, kap: "Historie VG3", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return d.passasje || d.type === "fri" ? d : { ...d, hint: d.hint || HINT[d.type] }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const kilde = (t, slag, hvem, naar = "", mer = {}) => F.kilde(t, { slag, hvem, naar, ...mer }), TENKT = "Tenkt kilde: ";
// To framstillinger under hverandre, til å sammenligne
const toKilder = (a, b) => `<div style="display:grid;gap:10px">${a}${b}</div>`;
// Trykk på ett av stedene på kartet: liste = [[sted, spørsmål, forklaring], …], pk = stedene (navn i STEDENE eller [navn, bredde, lengde])
const stedK = (kart, pk, liste, mer = {}) => r => { const [s, sp, los] = r.av(liste); return { type: "kart", kart, punkt: pk.map(p => Array.isArray(p) ? p.slice(0, 3) : STED(p).slice(0, 3)), svar: s, sp, losning: los, hint: "Tenk på hvor i landet eller verden stedet ligger, og hva som er rundt.", ...mer }; };
// Trykk på landet: liste = [[landkode, spørsmål, forklaring], …]
const landK = (kart, liste, mer = {}) => r => { const [svar, sp, los] = r.av(liste); return { type: "kart", kart, svar, sp: sp + " Trykk på landet slik det ligger i dag.", losning: los, hint: "Kartet viser dagens grenser. Tenk på hvilke land som er naboer.", ...mer }; };

/* ============================== KILDEARBEID ============================== */
FIG.k_brev = () => kilde("Arbeidet på fabrikken går godt, og vi klager ikke. Lønnen kommer hver lørdag. Neste gang sender jeg mer penger hjem.", "brev", TENKT + "ung kvinne til foreldrene", "Kristiania, 1895");
FIG.k_insp = () => kilde("Støvet i spinnesalen var så tett at arbeiderne hostet uavbrutt. Fire av jentene så ut til å være under tolv år. Bestyreren opplyste at de var fjorten.", "Fra en rapport", TENKT + "fabrikkinspektør", "1895");
FIG.k_menstad = () => toKilder(kilde("Pøbel overfalt politiet med stein og jernstenger. Statsmakten må nå vise styrke.", "avis", TENKT + "borgerlig avis", "juni 1931"), kilde("Arbeidere forsvarte lønnen sin mot streikebrytere. Politiet kom for å beskytte bedriften.", "avis", TENKT + "arbeideravis", "juni 1931"));
FIG.k_tabell = () => F.tabell([["Kilde", "Laget", "Laget av"], ["Dagbok", "9. april 1940", "Lærer i Oslo"], ["Intervju", "2005", "Samme lærer, 91 år"], ["Lærebok", "2010", "Historiker"], ["Spillefilm", "2016", "Filmselskap"]]);
hist({
  id: "sf13-kildearbeid", navn: "Kildearbeid", ikon: "🔎", om: "Levning og beretning, tendens, og ulike framstillinger av samme hendelse.",
  forklar: () => [
    { t: "Fortiden er borte. Det vi har, er **spor**: brev, gjenstander, lover, bilder, bygninger og fortellinger. Historikeren stiller et spørsmål, finner spor som kan svare, og vurderer hva de er verdt som bevis.", f: F.flyt(["Problemstilling", "Finne materiale", "Vurdere materialet", "Sammenligne", "Trekke en slutning"], { farger: ["lilla", "bla", "oransje", "turkis", "gronn"] }) },
    { t: "Den samme kilden kan brukes på to måter. Som **beretning** spør du hva den forteller om noe. Som **levning** spør du hva den røper om dem som laget den, og om situasjonen den ble til i.", f: spalter([["Som beretning", "bla", ["En avis fra 1905 forteller hva som skjedde på Stortinget."]], ["Som levning", "gronn", ["Den samme avisen viser hvordan redaksjonen ønsket at leserne skulle tenke."]]]) },
    { t: "Derfor finnes det ingen kilde som er «god» eller «dårlig» i seg selv. Et propagandablad er en svak beretning om fienden, men en sterk levning fra dem som trykte det. Kildeverdien avhenger av **spørsmålet du stiller**. Dette kalles et funksjonelt kildebegrep." },
    { t: "Når du bruker en kilde som beretning, vurderer du fire ting. **Hvem** laget den, og hva visste vedkommende? **Når** ble den laget? **Hvorfor**, og for hvem? **Hva** kan den svare på, og hva tier den om?", f: F.tabell([["Spørsmål", "Begrep"], ["Hvem og når?", "Opphav og nærhet"], ["Hvorfor?", "Formål og tendens"], ["Stemmer det?", "Troverdighet"], ["Svarer den på mitt spørsmål?", "Relevans"]]) },
    { t: "To historikere kan bruke de samme kildene og likevel komme fram til ulike **framstillinger**. De velger ulike spørsmål, legger vekt på ulike årsaker og skriver i ulike tider. Det betyr ikke at alt er like riktig: En framstilling må tåle å bli prøvd mot kildene.", f: FIG.k_menstad() },
    { t: "**Pass på:** Å si at en kilde er «partisk», er ikke en konklusjon. Alle kilder har et ståsted. Forklar heller hva ståstedet gjør med innholdet, og hva du likevel kan bruke kilden til." }
  ],
  B: `1 # levning # kilden brukt som et spor etter dem som laget den og situasjonen den ble til i # =
1 # beretning # kilden brukt for det den forteller om noe eller noen # =
1 # opphav # den eller de som har laget kilden # opphavsperson|opphavspersonen|opphavet
2 # tendens # at en kilde trekker i en bestemt retning på grunn av opphavets syn eller formål # =
2 # relevans # hvor godt kilden passer til å svare på problemstillingen # relevant|relevansen
2 # troverdighet # om vi har grunn til å stole på det kilden forteller # troverdigheten|pålitelighet
3 # primærkilde # kilden som ligger nærmest det vi undersøker, og som andre bygger på # førstehåndskilde|primærkilden|primærkilder
3 # sekundærkilde # en kilde som bygger på andre kilder # andrehåndskilde|annenhåndskilde|sekundærkilden|sekundærkilder
3 # framstilling # en sammenhengende tolkning av fortiden, laget i ettertid # fremstilling|framstillingen|historieframstilling
4 # funksjonelt kildebegrep # tanken om at noe blir en kilde først når vi bruker det til å svare på et spørsmål # =
4 # etterpåklokskap # å dømme fortidens mennesker ut fra ting de ikke kunne vite # =
4 # representativitet # om materialet er typisk for den gruppen vi vil si noe om # representativ|representativt`,
  Q: `1 # Hva bør historikeren begynne med? # En problemstilling # En ferdig konklusjon som skal bevises|En liste over alle årstall i perioden|En lærebok som skrives om med egne ord # Problemstillingen avgjør hvilke kilder som er relevante. Uten et spørsmål vet du ikke hva du leter etter.
1 # Du bruker et valgkort fra 1930 til å undersøke hvordan partier prøvde å skremme velgere. Hvordan bruker du kilden? # Som levning # Som beretning ~ Da ville du spurt om det valgkortet forteller om motstanderen, stemmer.|Som sekundærkilde|Som faglitteratur # Du bryr deg ikke om kortet snakker sant. Du bruker det som et spor etter partiet som laget det.
1 # Hvilken av disse er en sekundærkilde til livet på en fabrikk i 1890? # En fagbok om fabrikkarbeid skrevet i 1998 # Lønningslisten fra fabrikken i 1890|Et brev fra en arbeider ved fabrikken i 1890|Et fotografi tatt i fabrikksalen i 1890 # Fagboka bygger på andre kilder. De tre andre ble til i situasjonen vi undersøker.
1 # Hva betyr det at en kilde har tendens? # Den trekker i en bestemt retning # Den er forfalsket og kan ikke brukes ~ En kilde med tendens kan være helt ekte.|Den er skrevet mange år etter hendelsen|Den mangler navn på opphavspersonen # Tendens betyr at innholdet er farget av opphavets syn eller formål. Kilden kan likevel være ekte og svært nyttig.
1 # Hvilket materiale kan være en historisk kilde? # Alt som kan svare på et spørsmål om fortiden # Bare tekster som er skrevet av øyenvitner|Bare dokumenter som ligger i et statlig arkiv|Bare det som er eldre enn hundre år # Bygninger, redskaper, bilder, stedsnavn, muntlige fortellinger og nettsider kan alle være kilder når vi stiller spørsmål til dem.
12 # Hvorfor sammenligner historikere flere kilder om det samme? # For å se hvor de støtter eller motsier hverandre # For å finne den ene som har rett, og kaste resten|For å få nok sider å fylle oppgaven med|For å vise at sannheten alltid ligger midt imellom ~ Det er en vanlig feil. Noen ganger tar den ene kilden rett og slett feil. # Når uavhengige kilder forteller det samme, står påstanden sterkere. Når de spriker, må du forklare hvorfor.
2 # Se på tabellen. Hvilken kilde ligger nærmest i tid til 9. april 1940? # Dagboken # Intervjuet|Læreboken|Spillefilmen # Dagboken ble skrevet samme dag. Intervjuet har samme opphav, men 65 år med minner og andres fortellinger ligger imellom. # Se på kolonnen «Laget». # k_tabell
2 # Se på tabellen. Læreren skrev dagbok i 1940 og ble intervjuet i 2005. Hva er den største forskjellen på de to kildene? # Avstanden i tid til hendelsen # At bare intervjuet handler om 9. april|At bare dagboken har et kjent opphav|At intervjuet er en levning og dagboken ikke er det # Opphavet er det samme. Men minner endrer seg, og i 2005 visste læreren hvordan krigen gikk. # Sammenlign kolonne for kolonne. # k_tabell
2 # Et brev mangler dato, men du tror det er fra 1864. Hvilken opplysning hjelper mest med å tidfeste det? # Det nevner et slag som sto det året # Det er skrevet med pen håndskrift|Det er funnet på et loft i Danmark|Det handler om savn etter familien # Innhold som kan knyttes til en kjent hendelse, gir en tidligste mulig dato. Håndskrift og funnsted sier mindre.
2 # Hvilket spørsmål prøver relevansen til en kilde? # Kan den svare på det jeg lurer på? # Er den skrevet av en kjent person?|Er den eldre enn de andre kildene?|Er den lett å lese og forstå? # En ekte og troverdig kilde kan være helt irrelevant for akkurat din problemstilling.
2 # Hva kan et familiefoto fra 1910 svare best på? # Hvordan familien ville framstå # Hvor lykkelig familien egentlig var|Hvor mye familien tjente i året|Hva familien mente om politikk # Folk kledde seg opp og stilte opp hos fotografen. Bildet viser først og fremst hvordan de ønsket å bli sett.
23 # Hva er det beste argumentet for å bruke propaganda som kilde? # Den viser hva avsenderen ville at folk skulle tro # Den gir nøytrale opplysninger om fienden i krigen|Den er alltid skrevet av øyenvitner til det som hendte|Den er lettere å lese enn offentlige dokumenter # Som beretning om fienden er propaganda svak. Som levning fra avsenderen er den svært god.
3 # Les brevet. Hva er den viktigste grunnen til å være forsiktig med det som beretning om arbeidsforholdene? # Hun kan ville skåne foreldrene # Hun er for ung til å ha arbeidet|Brevet er skrevet på et privat ark|Brevet nevner både lønn og arbeid # Mottakeren former innholdet. Den som skriver hjem, kan skjule det som er vondt. # Tenk på hvem brevet er skrevet til. # k_brev
3 # Les brevet som levning. Hva røper det? # At datteren støttet familien med lønnen sin # At fabrikken hadde gode arbeidsforhold ~ Det er brevet som beretning, og nettopp det er usikkert.|At alle arbeidere i byen var fornøyde|At foreldrene hadde råd til å sende penger # Hun nevner i forbifarten at hun sender penger hjem. Slike opplysninger som ikke skal overbevise noen, er ofte troverdige. # Hva skriver hun uten at det er poenget med brevet? # k_brev
3 # Les rapporten. Hva er det tydeligste tegnet på at inspektøren ikke stoler på bestyreren? # Han skriver både det han så og det bestyreren sa # Han skriver at støvet i salen var svært tett|Han teller hvor mange jenter som var der|Han oppgir årstallet for besøket # «Så ut til å være under tolv» ved siden av «opplyste at de var fjorten» lar leseren se motsetningen. # Se på de to siste setningene. # k_insp
3 # Hva er forskjellen på en opplysning og en vurdering i en kilde? # En vurdering bygger på avsenderens verdier # En vurdering er alltid usann og bør strykes|En opplysning står alltid først i teksten|En opplysning kan ikke være feil # «Tretti arbeidere streiket» kan sjekkes. «Streiken var skammelig» viser hva avsenderen mener. Begge deler er nyttig, men til ulike spørsmål.
3 # En historiker leser hundre brev fra utvandrere og finner at nesten alle gikk det godt. Hva er den største svakheten? # De som mislyktes, skrev kanskje sjeldnere hjem # Brev er alltid falske og kan ikke brukes|Hundre brev er for mye å lese for én person|Utvandrerne skrev på et gammeldags norsk # Materialet er skjevt: Vi hører mest fra dem som hadde noe godt å fortelle. Det handler om representativitet. # Hvem mangler i materialet?
34 # Les de to avisene om Menstad. Hva kan de sammen brukes til å vise? # Hvordan konflikten ble forstått ulikt på hver side # Nøyaktig hvem som kastet den første steinen|Hvor mange politimenn som ble skadet den dagen|At avisene i 1931 ikke brydde seg om konflikten # Som beretninger spriker de. Som levninger viser de hvordan to miljøer så på arbeidskonflikter. # Hvilke ord velger hver av avisene? # k_menstad
34 # Hvilket grep gjør du når du leser ordene «pøbel» og «streikebrytere» kritisk? # Spør hvem som bruker ordene, og hvorfor # Bytter dem ut med dagens ord før du siterer|Hopper over setningene de står i|Regner med at ordene var nøytrale den gangen # Ladede ord er spor etter ståsted. Å bytte dem ut i et sitat ville gjemt bort nettopp det du skal undersøke.
4 # Et arkiv har tusen sider fra embetsmenn som skrev om samiske familier, men nesten ingen tekster fra familiene selv. Hva er den beste framgangsmåten? # Lese kildene «mot hårene» og lete etter andre spor # Konkludere med at familiene ikke hadde meninger|La være å skrive om emnet i det hele tatt|Gjengi embetsmennenes syn som det mest sannsynlige # Vi spør hva kildene røper uten å ville det, og supplerer med muntlige fortellinger, gjenstander og stedsnavn. Stillhet i arkivet betyr ikke stillhet i fortiden.
4 # To lærebøker fra 1950 og 2020 forklarer fornorskingen helt ulikt, selv om lovene de bygger på, er de samme. Hva er den mest sannsynlige årsaken? # Synet på minoriteter har endret seg # Lovene har fått et nytt innhold etterpå|Den eldste boken er alltid den mest nøyaktige|Forfatterne har brukt ulike rettskrivninger # Framstillinger preges av tiden de skrives i: hvilke spørsmål som stilles, og hvem som regnes som en del av historien.
4 # Hvilken problemstilling kan de to kildene, brevet fra en arbeider og rapporten fra en inspektør, best svare på sammen? # Hvordan ble arbeidet beskrevet utad og innad? # Hvor mange arbeidet i norske fabrikker i 1895?|Hvorfor kom industrien til Norge på 1840-tallet?|Hvilke maskiner var de mest effektive i 1895? # Kildene er få og subjektive, så de egner seg til å undersøke beskrivelser og ulike perspektiver, ikke til å telle.
45 # En historiker skriver at en general i 1914 «burde ha forstått» at krigen ville vare i fire år. Hva er innvendingen? # Det er etterpåklokskap # Det er et funksjonelt kildebegrep|Det mangler et eksakt tall|Det er for mye kildekritikk # Vi vet hvordan det gikk. Generalen gjorde ikke det. Spør heller hva han kunne vite, og hvilke alternativer han så.
5 # Tre aviser forteller at en minister lovte noe i 1920, men alle siterer samme telegram. Hvor mange uavhengige kilder har du? # Én # Tre ~ De bygger alle på det samme telegrammet.|Fire|Ingen # Aviser som bygger på samme telegram, er ikke uavhengige av hverandre. Antall kilder teller mindre enn hvor de har opplysningen fra. # Hvor har avisene opplysningen fra?
5 # Du finner bare én kilde til en påstand, og den er skrevet av en som tjente på at folk trodde den. Hva skriver du i oppgaven? # At påstanden er usikker, og hvorfor # At påstanden er usann fordi kilden er partisk|Ingenting, for leseren kan finne det ut selv|At påstanden stemmer siden ingen motsier den # En partisk kilde kan ha rett. God historieskriving viser fram hvor sikkert vi vet noe.
5 # Hva er det beste svaret til en som sier: «Når historikere er uenige, er alt bare meninger»? # Tolkninger må tåle å bli prøvd mot kildene # Den nyeste tolkningen er alltid den riktige|Historikere er egentlig enige om det meste|Man bør velge den tolkningen man liker best # Flere tolkninger kan være rimelige, men ikke alle. En framstilling som overser eller fordreier kildene, er dårligere enn en som gjør rede for dem.
5 # En muntlig fortelling fra en kvensk familie avviker fra det presten skrev i 1880. Hva er den beste vurderingen? # Begge har et ståsted og må undersøkes # Presten har rett, for han skrev det ned med en gang|Familien har rett, for det var de som opplevde det|Ingen av dem kan brukes når de er uenige # Skriftlig er ikke automatisk sikrere enn muntlig. Spør hva hver av dem visste, hva de ville, og hvordan fortellingen er overført. # Unngå å gi den ene rett på forhånd.`,
  P: `1 # En kilde kan være både levning og beretning. # En kilde er enten levning eller beretning, aldri begge deler.
1 # Problemstillingen avgjør hvilke kilder som er nyttige. # Alle gamle kilder er like nyttige, uansett hva du spør om.
2 # En kilde med tydelig tendens kan likevel være svært nyttig. # En kilde med tydelig tendens må alltid forkastes.
2 # Primærkilder kan inneholde feil og løgner. # Primærkilder er alltid sannere enn sekundærkilder.
3 # Mottakeren av en tekst kan påvirke hva som står der. # Det spiller ingen rolle hvem en tekst er skrevet til.
3 # Tre kilder som bygger på den samme meldingen, er ikke uavhengige. # Tre kilder som sier det samme, er alltid et sterkt bevis.
4 # Det kildene tier om, kan være like interessant som det de forteller. # Når kildene ikke nevner en gruppe, fantes ikke gruppen.
4 # Historiske framstillinger preges av tiden de ble skrevet i. # En framstilling skrevet av en historiker er uten ståsted.
5 # Uenighet mellom historikere kan skyldes at de stiller ulike spørsmål. # Uenighet mellom historikere viser at én av dem lyver.`,
  A: `23 # Koble hvert spørsmål til det begrepet det prøver. # Hvem har laget kilden? = Opphav|Hva ville avsenderen oppnå? = Formål|Kan kilden svare på problemstillingen min? = Relevans|Er det grunn til å stole på innholdet? = Troverdighet|Er materialet typisk for gruppen? = Representativitet
345 # Koble kilden til spørsmålet den egner seg best til. # Skattelister fra 1865 = Hvordan var formuen fordelt?|Skolens strafferegler fra 1900 = Hvilken oppførsel ville skolen ha bort?|Dagbok fra en sjømann = Hvordan opplevdes livet om bord?|Valgplakat fra 1930 = Hvilke følelser spilte partiet på?|Obduksjonsprotokoll fra 1918 = Hva døde folk av?`,
  R: `2 # Sett arbeidet med en historisk undersøkelse i en fornuftig rekkefølge. # Lag en problemstilling|Finn kilder som kan svare på den|Vurder opphav og formål i kildene du fant|Sammenlign det de vurderte kildene sier|Skriv en slutning som bygger på sammenligningen # I praksis går man ofte fram og tilbake, men slutningen må bygge på vurderte kilder, og kildene må velges ut fra et spørsmål.
4 # Hvordan går en opplysning fra hendelse til lærebok? Sett leddene i rekkefølge. # En demonstrasjon finner sted|En journalist på stedet noterer det han ser|Avisen trykker en forkortet utgave av notatene|En historiker bruker avisen i en avhandling|En lærebok gjengir avhandlingen i to setninger # For hvert ledd blir noe valgt bort. Derfor går vi så nær den første kilden som mulig.`,
  Y: `3 # Et brev til kongen kan brukes som [beretning|levning|sekundærkilde] når vi vil vite hva brevskriveren sier om nøden, og som [levning|beretning|fagbok] når vi vil vite hvordan fattige ordla seg overfor makten. # Beretning: hva kilden forteller. Levning: hva den røper om dem som laget den.
45 # At en kilde er [ekte|troverdig|relevant], betyr at den er det den gir seg ut for å være. Den kan likevel være lite [troverdig|gammel|lang], for også ekte brev kan inneholde løgner. Om den er [relevant|ekte|skriftlig], avhenger av problemstillingen. # De tre spørsmålene må holdes fra hverandre: Er den ekte? Er den til å stole på? Kan den svare på det jeg lurer på?`,
  M: `3 # Tenkt kilde fra en reisende i 1840: Trykk på setningene som er vurderinger, ikke opplysninger. # Bygda har tolv gårder.|*Folket her er late og overtroiske.|Kirken ble reist i 1720.|*Maten er en skam for enhver kristen.|Vi betalte to skilling for losji.|Presten kommer hver tredje søndag. # «Late», «overtroiske» og «en skam» sier mest om den reisendes egne verdier. De andre setningene kan i prinsippet kontrolleres.
45 # Trykk på setningene der historikeren viser hvor usikker konklusjonen er. # Streiken begynte 3. mars.|*Kildene tyder på at lønnen var den viktigste årsaken.|*Vi vet ikke hvor mange kvinner som deltok, for avisene nevner dem bare i forbifarten.|Bedriften lå ved elva.|*Regnskapet mangler for 1898, så tallene er et anslag.|Avtalen ble undertegnet i juni. # Gode framstillinger skiller mellom det vi vet, det som er sannsynlig, og det vi ikke vet.`,
  S: [
    { g: "12", sp: "Bruker spørsmålet kilden som levning eller som beretning?", sp1: "Brukes kilden som levning eller beretning?", k: ["Levning", "Beretning"], hint: "Handler spørsmålet om dem som laget kilden, eller om det den forteller?", t: `0 # Et skoleatlas fra 1910: Hva syntes skolen at elevene burde lære? # Vi undersøker skolen som brukte atlaset.
1 # En reiseskildring: Hvordan så byen ut i 1850? # Vi bruker det teksten forteller om byen.
0 # En nazistisk plakat: Hva ønsket NS at folk skulle føle? # Vi undersøker avsenderen.
1 # Et referat: Hva ble vedtatt på møtet? # Vi bruker det referatet forteller.
0 # En minnetale: Hvordan ville familien at han skulle huskes? # Vi undersøker dem som holdt talen.
1 # Et vitneutsagn: Når kom båten til kai? # Vi bruker det vitnet forteller.
0 # En kokebok fra 1845: Hvem skrev forfatteren for? # Vi undersøker hvordan boka ble til og for hvem.
1 # En dagbok: Hvordan var været den dagen? # Vi bruker det dagboken forteller.` },
    { g: "345", sp: "Hva er den viktigste innvendingen mot konklusjonen?", sp1: "Hva er den viktigste innvendingen mot denne konklusjonen?", k: ["For få eller skjeve kilder", "Etterpåklokskap", "Tar tendensen for fakta"], t: `0 # «Ett brev viser at alle husmenn var misfornøyde.» # Én person kan ikke representere alle.
0 # «Ingen klaget i bedriftens egen avis, altså var alle fornøyde.» # Bedriftens avis er ikke stedet for klager.
0 # «Jeg spurte to oldebarn av utvandrere. Utvandringen var lykkelig.» # To etterkommere er et lite og tilfeldig utvalg.
1 # «De burde skjønt i 1919 at det ville bli krig igjen i 1939.» # Vi kjenner fortsettelsen. Det gjorde ikke de.
1 # «Folk i 1950 var dumme som brukte asbest i husene.» # Kunnskapen om faren var ikke allment kjent.
1 # «Kongen i 1814 tenkte ikke på oljen.» # Oljen ble funnet 155 år senere.
2 # «Fiendens soldater var feige, for det sto på krigsplakatene.» # Plakaten skulle egge, ikke opplyse.
2 # «Kolonien var takknemlig, ifølge guvernørens årsrapport.» # Guvernøren hadde grunn til å skryte.
2 # «Partiet reddet landet, skriver partiet i jubileumsboka.» # Partiet skriver om seg selv.` }
  ],
  L: [
    { g: "345", tittel: "To framstillinger av den samme streiken", tekst: "**Framstilling 1 (bedriftens jubileumsbok, 1949).** Tenkt kilde.\nI 1907 ble arbeidet stanset i seks uker av urostiftere utenfra. Bestyreren viste stor tålmodighet. Da roen senket seg, fikk arbeiderne ti øre mer om dagen, en gave fra ledelsen.\n\n**Framstilling 2 (fagforeningens historie, 1982).** Tenkt kilde.\nI 1907 la 140 arbeidere ned arbeidet. De hadde bedt om samtaler i to år. Etter seks uker ga ledelsen etter: Lønnen økte med ti øre dagen, og foreningen ble anerkjent.", q: `Hvilke opplysninger er de to framstillingene enige om? # At streiken varte i seks uker|At lønnen økte med ti øre # At foreningen ble anerkjent|At urostiftere kom utenfra|At arbeiderne hadde bedt om samtaler # Begge nevner varigheten og lønnsøkningen. Når kilder med motsatte interesser er enige, står opplysningen sterkt. # Sammenlign setning for setning.
Hvordan forklarer de lønnsøkningen? # Som en gave i den ene og en seier i den andre # Som en seier i begge framstillingene|Som en gave i begge framstillingene|Som et krav fra staten i den andre # Faktum er det samme, men ordene «gave» og «ga etter» plasserer æren på ulike steder.
Hva utelater jubileumsboka som gjør en stor forskjell? # At arbeiderne hadde bedt om samtaler i to år # At lønnen økte etter streiken|At arbeidet sto stille i seks uker|At bestyreren var tålmodig # Uten den opplysningen ser streiken ut til å komme fra intet.
Du skal skrive om streiken. Hva gjør du videre? # Leter etter kilder fra 1907, som referater og lønnslister # Bruker fagforeningens versjon, siden den er nyest|Tar et gjennomsnitt av de to framstillingene|Dropper begge, siden de er partiske # Begge er skrevet i ettertid av parter i saken. Kilder fra selve året kan prøve det de påstår.` },
    { g: "45", tittel: "Statuen på torget", tekst: "Tenkt eksempel. I 1910 reiste en by en statue av en skipsreder. Avisen skrev at han hadde «gitt byen brød og ære». I 1975 skrev en student en oppgave som viste at rederen hadde lånt ut penger til slavehandel på 1790-tallet. I 2021 satte kommunen opp et skilt ved statuen som forteller begge deler.\n\nEn innbygger mener at skiltet ødelegger minnet. En annen mener at statuen burde vært fjernet. En tredje mener at skiltet gjør torget til et bedre sted å lære historie.", q: `Hva er statuen en levning fra? # Verdiene til dem som reiste den i 1910 # Skipsrederens eget syn på seg selv|Slavehandelen på 1790-tallet|Debatten i kommunen i 2021 # Statuen ble laget over hundre år etter rederens tid, og viser hva byen ønsket å hedre i 1910. # Når ble den laget, og av hvem?
Hvorfor kom opplysningen om slavehandelen fram først i 1975? # Noen stilte et nytt spørsmål til kildene # Kildene ble forfalsket før 1975|Statuen gjorde det forbudt å undersøke|Avisen i 1910 oppfant hele historien # Kildene kan ha ligget i arkivet hele tiden. Hva vi leter etter, avhenger av hva vi synes er viktig.
Hva er de tre innbyggerne egentlig uenige om? # Hvordan fortiden skal brukes i dag # Om rederen lånte ut penger|Om statuen ble reist i 1910|Om studentens kilder er ekte # Ingen av dem bestrider fakta. De er uenige om hva byrommet skal formidle. Det er et spørsmål om historiebruk.` }
  ],
  rask: `Kilden som spor # levning # beretning|tolkning|referat|tendens
Det kilden forteller # beretning # levning|opphav|relevans|tendens
Hvem laget kilden? # opphav # tendens|relevans|formål|levning
Kilden er farget # tendens # relevans|levning|opphav|ekthet
Passer til spørsmålet # relevans # tendens|opphav|ekthet|levning
Er den til å stole på? # troverdighet # relevans|tendens|opphav|formål
Bygger på andre # sekundærkilde # primærkilde|levning|dagbok|arkiv
Hvorfor ble den laget? # formål # relevans|ekthet|alder|omfang`
});

/* ============================== PROBLEMSTILLING OG DRØFTING ============================== */
hist({
  id: "sf13-problemstilling", navn: "Problemstilling og drøfting", ikon: "❔", om: "Lag et spørsmål som kan undersøkes, og bygg et svar som holder.", lang: true, uprovd: true,
  forklar: () => [
    { t: "En **problemstilling** er spørsmålet hele oppgaven skal svare på. Den må være **åpen** nok til at svaret ikke er gitt, **avgrenset** nok til at du rekker det, og **mulig å undersøke** med kildene du har.", f: spalter([["For stor", "rod", ["Hvorfor finnes det krig?"]], ["For lukket", "oransje", ["Når begynte første verdenskrig?"]], ["Passe", "gronn", ["Hvorfor ble en lokal konflikt på Balkan til en europeisk krig sommeren 1914?"]]]) },
    { t: "Avgrens i **tid, sted og tema**. «Kvinners historie» kan bli: «Hvordan endret yrkeslivet for gifte kvinner seg i en norsk industriby mellom 1950 og 1980?» Nå vet du hvilke kilder du skal lete etter.", f: F.flyt(["Emne: kvinner og arbeid", "Tid: 1950 til 1980", "Sted: en norsk industriby", "Spørsmål: Hvordan endret det seg, og hvorfor?"], { farger: ["graa", "bla", "turkis", "gronn"] }) },
    { t: "Spørreordet styrer oppgaven. **Gjør rede for** ber deg forklare. **Sammenlign** krever likheter og forskjeller. **Drøft** krever at du veier flere forklaringer eller synspunkter mot hverandre før du konkluderer. **I hvilken grad** ber om et svar mellom helt og ikke i det hele tatt.", f: F.tabell([["Ord i oppgaven", "Hva du må gjøre"], ["Gjør rede for", "Forklare i sammenheng"], ["Sammenlign", "Likheter og forskjeller"], ["Drøft", "Veie og begrunne"], ["Vurder", "Konkludere ut fra kriterier"]]) },
    { t: "Et godt avsnitt har én **påstand**, et **belegg** fra kildene og en **forklaring** på hvorfor belegget støtter påstanden. Uten forklaringen blir det bare en liste over fakta.", f: F.flyt(["Påstand: Frykten for Russland gjorde krig mer sannsynlig", "Belegg: Tyske planer krevde rask seier i vest", "Forklaring: Derfor ble hvert døgn med venting sett på som farlig"], { farger: ["lilla", "bla", "gronn"] }) },
    { t: "**Pass på:** En drøfting er ikke å skrive «noen mener ja, andre mener nei». Du må si hvilke argumenter som veier tyngst, og hvorfor. Konklusjonen skal svare på akkurat det du spurte om." }
  ],
  B: `1 # problemstilling # spørsmålet en historisk undersøkelse skal svare på # problemstillingen|problemformulering
1 # avgrensning # å bestemme hvilken tid, hvilket sted og hvilket tema oppgaven skal holde seg til # avgrensing|avgrense
2 # drøfte # å veie ulike argumenter eller forklaringer mot hverandre før du konkluderer # drøfting|drøft
2 # redegjøre # å forklare noe grundig og i sammenheng, uten å ta stilling # gjøre rede|gjøre rede for|redegjørelse
2 # belegg # opplysninger fra kildene som støtter en påstand # =
3 # hypotese # en foreløpig antakelse som du prøver mot kildene # hypotesen|hypoteser
3 # aktørforklaring # en forklaring som legger vekt på valgene til personer og grupper # aktørforklaringer
3 # strukturforklaring # en forklaring som legger vekt på økonomi, teknologi og andre forhold som ingen enkelt styrer # strukturforklaringer
4 # motargument # et argument som taler mot det synet du selv lander på # motargumentet|motargumenter
4 # slutning # det du kan si ut fra materialet du har undersøkt # konklusjon|slutningen|konklusjonen`,
  Q: `1 # Hvilken problemstilling egner seg best til en historieoppgave? # Hvorfor ble unionen med Sverige oppløst i 1905? # Når ble unionen med Sverige oppløst?|Hva er historien om Norge og Sverige?|Er Sverige et bra naboland? # Den er avgrenset og åpen. De andre kan besvares med et årstall, er altfor store eller spør om smak.
1 # Hva er galt med problemstillingen «Når kom Hitler til makten?» # Den kan besvares med ett årstall # Den handler om et for vanskelig tema|Den mangler et spørsmålstegn på slutten|Den er ikke avgrenset til ett land # Et lukket spørsmål gir ingenting å undersøke. «Hvorfor» eller «hvordan» åpner det.
1 # Hvilket ord i en oppgave ber deg veie synspunkter mot hverandre? # Drøft # List opp|Gjør rede for|Definer # Å drøfte er å prøve ulike forklaringer eller argumenter mot hverandre og begrunne hva som veier tyngst.
1 # Hva må en konklusjon gjøre? # Svare på problemstillingen # Innføre et helt nytt tema|Gjenta innledningen ord for ord|Si at saken er komplisert, og stoppe der # Alt i oppgaven skal lede fram mot svaret på spørsmålet du stilte.
12 # «Industrialiseringen» er et stort emne. Hvilken avgrensning er best? # Barnearbeid i norske fyrstikkfabrikker 1860–1892 # Industri i hele verden fra 1750 til i dag|Alt som har med maskiner å gjøre|Fabrikker, jernbane, handel og krig i Europa # Tid, sted og tema er bestemt, og det finnes kilder å lete etter.
2 # Hva er forskjellen på å redegjøre og å drøfte? # Når du drøfter, tar du stilling til det du legger fram # Når du redegjør, trenger du ikke bruke kilder|Når du drøfter, skal du ikke nevne fakta|Når du redegjør, skriver du mest om egne meninger # Redegjørelsen forklarer. Drøftingen veier og vurderer. Begge deler må bygge på kunnskap.
2 # Hvilken av disse er et belegg, ikke en påstand? # Tollregnskapet viser at importen falt med en tredel # Blokaden rammet de fattigste hardest|Blokaden var den viktigste årsaken til uroen|Folk mistet troen på kongen under blokaden # Regnskapet er materiale vi kan vise til. De andre setningene må begrunnes.
2 # Hva kaller vi en foreløpig antakelse som du prøver mot kildene? # En hypotese # En redegjørelse|En konklusjon|Et belegg # Du må være villig til å forkaste hypotesen hvis kildene peker en annen vei.
2 # Du vil undersøke hvordan folk i bygda di opplevde 1940. Hvilke kilder er mest relevante? # Dagbøker, lokalaviser og intervjuer # En verdenshistorie i ti bind|Våpenlister fra det tyske forsvaret|Folketellingen fra 1801 # Spørsmålet gjelder opplevelser på et bestemt sted. Da trenger du stemmer fra stedet.
3 # Hvilken setning er en strukturforklaring på den russiske revolusjonen? # Jordmangel og krig hadde brutt ned økonomien # Lenin var en uvanlig dyktig taler og leder|Tsaren tok flere dårlige beslutninger i 1916|Rasputin skadet tsarfamiliens rykte # Den viser til forhold som ingen enkeltperson styrte. De tre andre peker på personer og valgene deres.
3 # Hvorfor bør du ta med motargumenter i en drøfting? # De viser at du har prøvd konklusjonen din # De gjør at du slipper å konkludere selv|De fyller opp plassen når du mangler kilder|De viser at alle standpunkter er like gode # En konklusjon som har møtt de beste innvendingene, står sterkere.
3 # Hva mangler i dette avsnittet? «Utvandringen økte på 1880-tallet. I 1882 reiste nesten 29 000 nordmenn.» # En forklaring på hvorfor det økte # Et tall som viser hvor mange som reiste|En påstand om hva som skjedde|Et årstall leseren kan plassere # Avsnittet har påstand og belegg, men forklarer ingenting. # Tenk på de tre delene: påstand, belegg og forklaring.
3 # Hvilken problemstilling krever at du sammenligner? # Hvorfor lyktes revolusjonen i Russland, men ikke i Tyskland? # Hvilke følger fikk krigen for tysk økonomi?|Hvordan levde tyske arbeidere i 1918?|Hvorfor gikk den tyske keiseren av? # «Men ikke i» krever at du undersøker begge landene med de samme spørsmålene.
34 # «I hvilken grad skapte 1814 et demokrati?» Hvilken konklusjon svarer best på spørsmålet? # I noen grad: Folk fikk makt, men de fleste sto utenfor # Ja, for Grunnloven ble vedtatt 17. mai 1814|Grunnloven var inspirert av Frankrike og USA|Det var vanskelig å reise til Eidsvoll i 1814 # «I hvilken grad» ber om å plassere svaret på en skala og begrunne det.
4 # Hvilket belegg passer best til påstanden «Fornorskingen ble hardere rundt 1900»? # Skoleinstruksen fra 1898 begrenset samisk i skolen # Sametinget ble åpnet av kong Olav i 1989|De første misjonærene kom til Finnmark på 1700-tallet|Elsa Laula Renberg ble født i 1877 # Belegget må vise en innstramming og komme fra riktig tid.
4 # En elev skriver: «Versailles-freden førte til andre verdenskrig.» Hva er den beste kommentaren? # Du hopper over tjue år med andre årsaker # Du bør skrive hvilket år freden ble undertegnet|Freden ble ikke undertegnet i Versailles|Du må skrive at Hitler alene hadde skylden # Freden kan ha bidratt, men økonomisk krise, politiske valg og svak motstand mot nazismen lå imellom. En lang tidsavstand krever en kjede av forklaringer.
4 # Hvilket spørsmål er både historisk og mulig å svare på med kilder? # Hvordan begrunnet Stortinget innvandringsstoppen i 1975? # Var innvandringsstoppen riktig?|Hva ville skjedd om vi aldri hadde fått en stopp?|Hvordan blir innvandringen om hundre år? # Stortingsdebatter kan leses. «Riktig» er et verdispørsmål, og de to andre handler om det vi ikke har kilder til.
45 # Du oppdager midt i arbeidet at kildene ikke kan svare på problemstillingen. Hva er best å gjøre? # Justere problemstillingen og si fra om det # Skrive det du trodde du skulle finne|Skjule problemet og håpe at ingen merker det|Bruke kildene likevel, selv om de er irrelevante # Undersøkelser går fram og tilbake. Å tilpasse spørsmålet til materialet er godt håndverk, så lenge du er åpen om det.
5 # Hvilken setning svekker en ellers god drøfting mest? # «Alle historikere er enige om at dette var hovedårsaken.» # «Kildene er få, så konklusjonen er forsiktig.»|«Et motargument er at eksporten økte samme år.»|«Dette taler for at økonomien veide tyngst.» # Påstanden er nesten umulig å belegge, og historikere er sjelden helt enige. De andre setningene viser vurdering. # Hvilken setning kan leseren ikke kontrollere?
5 # To elever svarer på om atombombene i 1945 var nødvendige. Hvem drøfter best? # Den som veier alternativene lederne kjente til # Den som bare forteller hvor mange som døde|Den som sier at krig alltid er galt|Den som bare viser til hva presidenten sa selv # En historisk drøfting undersøker hvilke valg som fantes, hva aktørene visste, og hva ulike kilder tyder på.
5 # Hva er det beste kriteriet for å kalle en årsak «viktigst»? # At utfallet neppe hadde blitt likt uten den # At den skjedde rett før hendelsen|At den nevnes først i læreboka|At den er lettest å huske # Den utløsende årsaken kommer sist, men er ikke nødvendigvis viktigst. Skuddene i Sarajevo er et godt eksempel.`,
  P: `1 # En god problemstilling kan ikke besvares med bare ja, nei eller et årstall. # En god problemstilling bør ha et svar du vet fra før.
1 # Å avgrense er å velge tid, sted og tema. # Å avgrense er å skrive så kort som mulig.
2 # Et belegg må forklares før det støtter en påstand. # Et belegg forklarer seg alltid selv.
3 # Aktør- og strukturforklaringer kan utfylle hverandre. # Man må velge enten aktører eller strukturer som forklaring.
3 # Du kan endre problemstillingen underveis hvis du er åpen om det. # Problemstillingen er låst når du har begynt å skrive.
4 # At noe skjedde først, betyr ikke at det var årsaken til det neste. # Det som skjedde først, er alltid årsaken til det neste.
5 # En forsiktig konklusjon kan være sterkere enn en skråsikker. # En konklusjon bør alltid være helt sikker.`,
  A: `23 # Koble oppgaveordet til det du må gjøre. # Gjør rede for = forklare noe grundig i sammenheng|Sammenlign = vise likheter og forskjeller|Drøft = veie argumenter mot hverandre|Vurder = komme fram til et begrunnet syn|Avgrens = velge tid, sted og tema`,
  R: `3 # Sett delene av avsnittet i en logisk rekkefølge. # Husmennene hadde særlig svak stilling på 1800-tallet.|Kontraktene deres kunne ofte sies opp, slik bevarte husmannskontrakter viser.|En slik utrygghet gjorde det farlig å klage på arbeidet.|Derfor kan vi ikke lese taushet i kildene som tilfredshet. # Påstand, belegg, forklaring, slutning.
45 # Sett delene i drøftingen i en logisk rekkefølge. # Mange peker på Versailles-freden som årsak til at nazismen vokste.|Et argument for dette er at partiet brukte freden flittig i propagandaen.|Et motargument er at partiet fikk under tre prosent av stemmene så sent som i 1928.|Oppslutningen økte først da krisen kom etter 1929.|Freden ga altså propagandaen et tema, men krisen ga den tilhørere. # Synspunkt, argument for, argument mot, det som avgjør, slutning.`,
  Y: `23 # En problemstilling bør være [åpen|lukket|lang], slik at svaret ikke er gitt på forhånd, og [avgrenset|ubegrenset|hemmelig], slik at du rekker å undersøke den. # Åpen betyr at den krever undersøkelse. Avgrenset betyr at tid, sted og tema er bestemt.
45 # Å legge vekt på valgene til enkeltpersoner er en [aktørforklaring|strukturforklaring|redegjørelse]. Å legge vekt på økonomi og teknologi er en [strukturforklaring|aktørforklaring|hypotese]. En god drøfting [kombinerer|forbyr|skjuler] dem gjerne. # Personer handler, men alltid innenfor rammer de ikke har valgt selv.`,
  S: [
    { g: "12", sp: "Hvordan er problemstillingen?", sp1: "Hvordan er denne problemstillingen?", k: ["Egner seg godt", "For lukket", "For stor eller uklar"], t: `0 # Hvorfor økte utvandringen fra Norge på 1880-tallet? # Den er avgrenset og krever forklaring.
0 # Hvordan ble 17. mai feiret under unionen med Sverige? # Tid og tema er klart, og det finnes kilder.
0 # Hvordan argumenterte motstanderne av kvinnestemmerett i Stortinget? # Debattene kan leses og analyseres.
1 # Når falt Berlinmuren? # Ett årstall er nok.
1 # Hvem var statsminister i 1905? # Ett navn er nok.
1 # Hvor ble Grunnloven skrevet? # Ett stedsnavn er nok.
2 # Hva har skjedd i verden siden 1750? # Ingen rekker å svare på det.
2 # Hvordan har mennesker det egentlig? # Verken tid, sted eller tema er bestemt.
2 # Er historie viktig? # Det er uklart hva som skal undersøkes.` },
    { g: "345", sp: "Hva slags forklaring er dette?", sp1: "Hva slags forklaring er dette?", k: ["Aktør", "Struktur"], hint: "Handler det om valgene til personer og grupper, eller om forhold ingen enkelt styrte?", t: `0 # Gorbatsjov valgte å ikke sende soldater i 1989. # Det er et valg en leder tok.
1 # Den sovjetiske økonomien sto stille på 1980-tallet. # Det er et økonomisk forhold.
0 # Bismarck redigerte et telegram for å provosere Frankrike. # Det er en bevisst handling.
1 # Folketallet i Norge vokste raskere enn jorda strakk til. # Det er en langsiktig utvikling.
0 # Christian Frederik kalte inn til møte på Eidsvoll. # Det er et valg en person tok.
1 # Dampskipet gjorde billettene til Amerika billigere. # Det er teknologi og økonomi.
0 # Fredrikke Marie Qvam organiserte en underskriftsaksjon. # Det er en aktørs initiativ.
1 # Verdensøkonomien var bundet sammen av lån fra USA. # Det er et økonomisk system.` }
  ],
  fri: { g: "45", l: [
    { sp: "Velg et emne fra tiden 1750 til i dag. Skriv en problemstilling, og forklar hvordan du har avgrenset den, og hvilke to typer kilder du ville brukt.", sjekk: ["Problemstillingen er åpen og kan ikke besvares med ja, nei eller et årstall", "Tid, sted og tema er bestemt", "Du nevner to typer kilder og hva de kan svare på", "Du nevner en svakhet ved minst én av dem"], eksempel: "Problemstillingen min er: Hvordan ble streikende arbeidere framstilt i to norske aviser i 1931? Jeg har avgrenset til Norge, til Menstad-konflikten og til juni 1931. Jeg ville brukt en borgerlig avis og en arbeideravis, for da kan jeg sammenligne ordvalget. En svakhet er at avisene viser redaksjonenes syn, ikke nødvendigvis hva leserne mente. Derfor ville jeg også sett etter leserbrev.", min: 50 },
    { sp: "«Teknologi forandrer mennesker mer enn politikk gjør.» Drøft påstanden med minst ett historisk eksempel på hver side, og konkluder.", sjekk: ["Du har et eksempel som støtter påstanden", "Du har et eksempel som taler mot den", "Du forklarer hvorfor eksemplene er relevante", "Konklusjonen svarer på påstanden og er begrunnet"], eksempel: "Mye taler for påstanden. Dampmaskinen og fabrikkene endret hvor folk bodde, når de arbeidet og hvordan familiene levde, uten at noen hadde stemt over det. Men politikk bestemte hva teknologien fikk gjøre. Lover mot barnearbeid og kortere arbeidsdag gjorde fabrikken til et annet sted i 1920 enn i 1850, selv om maskinene var sterkere. Jeg mener derfor at teknologi åpner muligheter og skaper problemer, mens politikk avgjør hvem som får nytte og hvem som betaler prisen.", min: 60 },
    { sp: "Velg en hendelse i norsk historie. Forklar den først med en aktørforklaring og så med en strukturforklaring. Hvilken synes du forklarer mest?", sjekk: ["Hendelsen er tydelig avgrenset", "Aktørforklaringen viser til valg personer tok", "Strukturforklaringen viser til økonomi, teknologi eller andre ytre forhold", "Du begrunner hvilken som veier tyngst"], eksempel: "Jeg velger unionsoppløsningen i 1905. En aktørforklaring er at Christian Michelsen og Stortinget brukte konsulatsaken bevisst for å tvinge fram et brudd. En strukturforklaring er at Norge hadde fått en stor handelsflåte og en sterkere økonomi, slik at en felles utenrikspolitikk passet stadig dårligere. Jeg mener at strukturen gjorde et brudd sannsynlig, men at aktørene avgjorde at det skjedde akkurat i 1905, og at det skjedde fredelig.", min: 55 }
  ] }
});

/* ============================== BRUDD OG KONTINUITET ============================== */
FIG.b_mark = () => F.tidslinje([[1750, "Bygdesamfunn"], [1850, "Første fabrikker"], [1920, "Åttetimersdag"], [1970, "Oljealder"]], { perioder: [[1814, 1905, "Union med Sverige", "gul"]] });
FIG.b_jord = () => F.utvikling([[1875, 52], [1900, 41], [1930, 36], [1950, 26], [1970, 12], [1990, 6], [2020, 2]], { enhet: "prosent", navn: "Primærnæringer", farge: "gronn" });
hist({
  id: "sf13-brudd", navn: "Brudd og kontinuitet", ikon: "⇄", om: "Hva endret seg, hva fortsatte, og hva gjør en hendelse viktig?",
  forklar: () => [
    { t: "Historikere spør om to ting samtidig: Hva **endret** seg, og hva **fortsatte**? Et **brudd** er en endring som er rask og dyp. **Kontinuitet** er det som varer gjennom endringene. Sjelden er alt det ene eller det andre.", f: spalter([["Brudd i 1814", "rod", ["Ny grunnlov", "Eget storting"]], ["Kontinuitet i 1814", "bla", ["Embetsmennene styrte videre", "Folk flest levde som før av jord og fisk"]]]) },
    { t: "Svaret avhenger av **hvem** og **hva** du ser på. I 1814 fikk Norge ny styreform på noen måneder. For en husmannsfamilie var hverdagen nesten lik i 1813 og 1815. Politikk kan skifte på en dag, mens familieliv og tro endrer seg over generasjoner." },
    { t: "Derfor er **perioder** noe historikere lager. «Mellomkrigstiden» gir mening i Europa, men ingen i 1925 visste at de levde i den. Grensene settes ut fra det vi synes er viktig, og kan alltid diskuteres.", f: FIG.b_mark() },
    { t: "Når er en hendelse **betydningsfull**? Du kan bruke fire kriterier: Hvor mange ble berørt (**omfang**)? Hvor mye ble endret (**dybde**)? Hvor lenge varte virkningen (**varighet**)? Hva betyr den for oss i dag (**aktualitet**)?", f: F.tabell([["Kriterium", "Spørsmål"], ["Omfang", "Hvor mange ble berørt?"], ["Dybde", "Hvor mye ble endret?"], ["Varighet", "Hvor lenge varte det?"], ["Aktualitet", "Hva betyr det i dag?"]]) },
    { t: "**Pass på:** Dramatisk er ikke det samme som betydningsfullt. Et slag kan være blodig og likevel endre lite, mens en stille oppfinnelse, som kunstgjødsel, kan endre livet for milliarder av mennesker." }
  ],
  B: `1 # brudd # en rask og dyp endring som skiller tiden før fra tiden etter # bruddet|historisk brudd
1 # kontinuitet # at noe fortsetter i samme spor gjennom tid # kontinuiteten
2 # periodisering # å dele fortiden inn i avsnitt med navn og grenser # periodeinndeling|periodiseringen
2 # langsiktig årsak # et forhold som virker over mange år før en hendelse # langsiktige årsaker|bakenforliggende årsak
2 # utløsende årsak # det som får en hendelse til å skje akkurat da # utløsende årsaker
3 # omfang # kriteriet som spør hvor mange mennesker eller steder som ble berørt # =
3 # revolusjon # en omveltning av styreform eller samfunn, ofte på kort tid # revolusjonen
3 # reform # en gradvis endring innenfor det systemet som finnes # reformen|reformer
4 # modernisering # overgangen til et samfunn med industri, byer, skole og sterk stat # moderniseringen`,
  Q: `1 # Hva er et historisk brudd? # En dyp endring på kort tid # En periode uten noen kjente hendelser|En endring som tar flere hundre år|En krig som ender uten en vinner # Brudd skiller tiden før tydelig fra tiden etter. Motstykket er kontinuitet.
1 # Hvilket eksempel viser kontinuitet? # Jordbruket sysselsatte flest nordmenn både i 1800 og i 1850 # Norge fikk grunnlov i løpet av våren 1814|Kongen i Frankrike mistet makten i 1792|Muren i Berlin ble åpnet på én natt # Det som er likt over tid, er kontinuitet. De tre andre er raske skifter.
1 # Hvem bestemmer hvor en historisk periode begynner og slutter? # Historikere, ut fra det de vil framheve # Menneskene som levde da perioden begynte|Kongen eller regjeringen i hvert land|Kalenderen, for alle perioder er hundre år # Perioder er redskaper vi lager i ettertid. Derfor kan de diskuteres.
12 # Hva er forskjellen på en reform og en revolusjon? # Reformen endrer systemet innenfra og gradvis # Reformen er alltid voldelig, revolusjonen aldri|Revolusjonen angår bare økonomi og teknologi|Reformen skjer bare i Europa etter 1945 # Åttetimersdagen i Norge var en reform. Omveltningen i Russland i 1917 var en revolusjon.
2 # Hvilket kriterium bruker du når du sier: «Virkningene merkes fortsatt etter hundre år»? # Varighet # Omfang ~ Omfang handler om hvor mange som ble berørt.|Dybde|Troverdighet # Varighet handler om hvor lenge konsekvensene varer.
2 # Hva var den utløsende årsaken til første verdenskrig? # Skuddene i Sarajevo # Konkurransen om kolonier|Alliansene mellom stormaktene|Nasjonalismen på Balkan # Skuddene fikk krisen til å begynne akkurat da. De tre andre er langsiktige årsaker.
2 # Hvorfor er «mellomkrigstiden» et navn som er laget i ettertid? # Ingen visste at det kom en ny krig # Ingen skrev historie på den tiden|Navnet ble bestemt i Versailles i 1919|Det var ikke fred mellom de to krigene # Navnet krever at man kjenner slutten på perioden. Det minner oss om at perioder er sett bakfra.
3 # Se på grafen over hvor mange som arbeidet i jordbruk, skogbruk og fiske i Norge. Hva passer best som beskrivelse? # En lang omforming over flere generasjoner # Et brudd på ett bestemt år|Kontinuitet uten endring|En vekst som snudde i 1950 # Andelen faller hele veien, fra over halvparten til noen få prosent. Endringen er enorm, men den skjer over nesten 150 år. Tallene er avrundet. # Er kurven bratt ett sted, eller faller den hele veien? # b_jord
3 # Var 1814 et brudd for kvinner i Norge? # I liten grad: De fikk verken stemmerett eller nye rettigheter # Ja, for de kunne velges inn på Stortinget fra da av|Ja, for Grunnloven gjorde menn og kvinner like for loven|Nei, for kvinnene mistet stemmeretten de hadde hatt før # Et brudd for noen kan være kontinuitet for andre. Kvinner fikk allmenn stemmerett først i 1913.
3 # Hvilket argument taler for at 1945 var et brudd i Norge? # Landet gikk fra nøytralitet til å søke allierte # Folk fortsatte å drive jordbruk og fiske|Kongehuset var det samme før og etter|Stortinget møttes på det samme stedet # Etter krigen valgte Norge å være med i NATO i 1949. De andre punktene viser kontinuitet.
3 # Hvilken forklaring er langsiktig? # Folketallet hadde vokst raskere enn jorda i femti år # Kongen oppløste nasjonalforsamlingen natt til søndag|En soldat skjøt mot folkemengden på torget|Avisen avslørte dokumentene samme morgen # Langsiktige årsaker bygger seg opp. De andre er enkelthendelser som kan utløse noe.
34 # En historiker skriver: «Oljefunnet i 1969 var ikke et brudd.» Hvilket argument støtter det best? # Konsesjonslovene ga alt i 1909 staten makt over vannkraften # Oljen ga staten svært store inntekter etter hvert|Mange fikk arbeid i helt nye yrker i Stavanger|Norge ble en av verdens store eksportører av gass # Ideen om at naturressurser skal komme fellesskapet til gode, var gammel. De tre andre taler for et brudd.
4 # Er den industrielle revolusjonen et godt navn? Hvilket argument taler imot? # Omstillingen tok flere generasjoner # Arbeidet ble flyttet fra hjem til fabrikk|Byene vokste raskere enn noen gang før|Dampkraft erstattet muskelkraft og vannhjul # «Revolusjon» får oss til å tenke på noe raskt. Tempoet var tregt mange steder, selv om følgene var dype.
4 # Hvorfor velger noen å la 1900-tallet begynne i 1914 og slutte i 1991? # De ser krigene og kommunismen som en helhet # De følger kalenderen så nøyaktig som mulig|De mener at ingenting skjedde før 1914|De regner fra den første til den siste oljekrisen # Tanken om «det korte 1900-tallet» legger vekt på krig og ideologi. Med miljø eller kvinners rettigheter som tema ville grensene blitt andre.
4 # Hva er den beste innvendingen mot å kalle svartedauden viktigere enn kunstgjødselen «fordi den var så dramatisk»? # Drama sier ikke noe om hvor varige følgene var # Svartedauden hadde ingen betydning for Norge|Kunstgjødsel ble laget før svartedauden kom|Bare politiske hendelser kan være betydningsfulle # Betydning må begrunnes med kriterier som omfang, dybde, varighet og aktualitet.
45 # Etter 1945 beholdt vesttyske domstoler mange av de samme dommerne som før. Hva viser det? # Kontinuitet kan leve videre under et politisk brudd # Nazismen fortsatte som styreform i Vest-Tyskland|Året 1945 hadde ingen betydning for tysk politikk|Dommere er alltid uten politisk ansvar # Styreformen ble helt ny, men personer, vaner og holdninger ble delvis med videre. Derfor spør vi alltid: brudd for hvem, og på hvilket område?
5 # Du skal vurdere om koronapandemien i 2020 var et historisk brudd. Hva er den største vanskeligheten? # Vi vet ennå lite om de langsiktige følgene # Det finnes ingen kilder fra pandemien|Pandemier regnes ikke som en del av historien|Pandemien rammet bare noen få land # Varighet er et sentralt kriterium, og den kan vi ikke måle ennå. Hendelser får ofte ny betydning med tiden. # Hvilket kriterium krever at det har gått lang tid?
5 # I 1893 fikk kvinner stemmerett i New Zealand. Hvorfor kan hendelsen virke viktigere i dag enn den gjorde da? # Senere stemmerett har gitt det ny mening # Avisene i 1893 forfalsket nyheten|Alle land innførte det samme året etter|Hendelser blir viktigere jo eldre de er # Betydning er ikke en egenskap ved hendelsen alene. Den vokser fram i forhold til det som kom etterpå, og det vi bryr oss om nå.
5 # Hvilken konklusjon på «Brudd eller kontinuitet i 1905?» er best begrunnet? # Utenrikspolitisk brudd, men styret innenlands var i hovedsak det samme # Alt ble nytt i 1905, for Norge hadde ikke styrt seg selv på noen områder|Ingenting ble endret i 1905, for Norge hadde konge både før og etter|Det kan ikke avgjøres, for historikere er ikke enige om 1905 # Norge fikk egen konge og eget utenriksdepartement, men Stortinget, Grunnloven og parlamentarismen var på plass fra før.`,
  P: `1 # En hendelse kan være et brudd for noen og kontinuitet for andre. # Et brudd rammer alltid alle mennesker i samfunnet like mye.
1 # Kontinuitet betyr at noe fortsetter over tid. # Kontinuitet betyr at noe endrer seg brått.
2 # Den utløsende årsaken er ikke alltid den viktigste. # Den utløsende årsaken er alltid den viktigste.
3 # Politiske brudd kan skje mens hverdagslivet går videre som før. # Når styreformen skifter, endrer hverdagen seg alltid like raskt.
3 # Periodenavn er laget i ettertid og kan diskuteres. # Periodenavn var kjent for dem som levde i perioden.
4 # Hva vi mener er betydningsfullt, preges av vår egen tid. # Hva som er betydningsfullt, er bestemt én gang for alle.
5 # Langsomme endringer kan til sammen være mer omfattende enn en revolusjon. # Bare plutselige endringer kan forandre et samfunn.`,
  R: `3 # Sett endringene i synet på hvem som skal få stemme i Norge, i rekkefølge. # Embetsmenn, borgere og bønder med jord|Alle menn over 25 år|Kvinner med en viss inntekt|Alle kvinner på lik linje med menn|Aldersgrensen settes til 18 år # 1814, 1898, 1907, 1913 og 1978. Folkestyret kom i mange små brudd, ikke i ett stort.
45 # Fra langsiktig til utløsende: Sett årsakene til oppløsningen av unionen i rekkefølge etter når de oppsto. # Ulik grunnlov i Norge og Sverige fra 1814 av|Handelsflåten vokser sterkt fra 1850-årene av|Parlamentarismen slår gjennom i 1884|Kongen nekter å godkjenne konsulatloven i mai 1905|Stortinget erklærer unionen oppløst 7. juni # De første tre er langsiktige. Kongens nei var den utløsende årsaken.`,
  Y: `2 # Når en endring er rask og dyp, snakker vi om et [brudd|spor|belegg]. Når noe varer gjennom endringene, er det [kontinuitet|omfang|tendens]. # De fleste perioder har begge deler samtidig.
45 # Å spørre hvor mange som ble berørt, er å vurdere [omfang|varighet|aktualitet]. Å spørre hvor mye livet deres ble endret, er å vurdere [dybde|omfang|opphav]. Å spørre hva det betyr for oss, er å vurdere [aktualitet|varighet|tendens]. # Kriteriene kan peke i ulike retninger. Da må du begrunne hvilket du legger mest vekt på.`,
  S: [
    { g: "123", sp: "Er dette et tegn på brudd eller kontinuitet?", sp1: "Brudd eller kontinuitet?", k: ["Brudd", "Kontinuitet"], hint: "Er det noe som ble nytt, eller noe som fortsatte?", t: `0 # 1945: Norge oppgir nøytraliteten og søker allierte
1 # 1905: Grunnloven fra 1814 gjelder fortsatt
0 # 1917: Tsaren i Russland må gå av
1 # 1814: De samme embetsmennene styrer landet videre
0 # 1814: Norge får et valgt storting
1 # 1920: De fleste i Norge er fortsatt medlemmer av statskirken
0 # 1789: Adelen i Frankrike mister privilegiene sine
1 # 1865: Hesten er fortsatt det viktigste trekkdyret på gården
0 # 1991: Sovjetunionen slutter å finnes
1 # 1991: Russland overtar Sovjetunionens plass i FN` },
    { g: "45", sp: "Hvilket kriterium for betydning brukes i argumentet?", sp1: "Hvilket kriterium brukes i argumentet?", k: ["Omfang", "Varighet", "Aktualitet"], t: `0 # «Krigen trakk inn land på alle kontinenter.» # Det handler om hvor mange som ble berørt.
0 # «Influensaen i 1918 nådde nesten hver eneste bygd.» # Det handler om utbredelse.
0 # «Millioner av familier fikk elektrisk lys.» # Det handler om hvor mange.
1 # «Grensene fra konferansen gjelder den dag i dag.» # Det handler om hvor lenge virkningen har vart.
1 # «Loven ble stående i 137 år.» # Det handler om varighet.
1 # «Virkningen var borte etter to år.» # Også korte virkninger måles med varighet.
2 # «Vi trenger å forstå propagandaen for å gjennomskue dagens.» # Det handler om hva det betyr for oss nå.
2 # «Saken er viktig fordi vi diskuterer det samme i dag.» # Det handler om vår egen tid.
2 # «Uten denne historien forstår vi ikke Sametinget.» # Den forklarer noe i samtiden.` }
  ]
});

/* ============================== OPPLYSNINGSTIDEN ============================== */
FIG.o_kant = () => kilde("Ha mot til å bruke din egen forstand! Det er opplysningens valgspråk.", "Fra et essay, oversatt", "Immanuel Kant", "1784");
FIG.o_embets = () => kilde("Bonden bør lære å lese, så han kan følge legens råd og dyrke jorda bedre. Men å la ham avgjøre rikets saker ville være som å la barnet styre skipet.", "brev", TENKT + "embetsmann på Østlandet", "1788");
hist({
  id: "sf13-opplysning", navn: "Opplysningstiden", ikon: "💡", om: "Fornuft, rettigheter og maktfordeling: ideene bak det moderne demokratiet.",
  forklar: () => [
    { t: "På 1700-tallet spurte stadig flere: Hvorfor skal noen styre bare fordi de er født til det? Opplysningsfilosofene ville prøve alt, også religion og kongemakt, med **fornuften**. De bygde på framgangen i naturvitenskapen.", f: FIG.o_kant() },
    { t: "**John Locke** mente at mennesker har **naturlige rettigheter** til liv, frihet og eiendom. Staten er til for å verne dem. Gjør den ikke det, kan folket kreve en ny. Det snudde makten på hodet: Den kommer nedenfra, ikke fra Gud.", f: F.flyt(["Mennesker har rettigheter", "De lager en stat for å verne dem", "Svikter staten, kan den byttes ut"], { farger: ["gronn", "bla", "rod"] }) },
    { t: "**Montesquieu** fryktet at all makt på ett sted blir misbrukt. Svaret var **maktfordeling**: én gir lover, én styrer, én dømmer. **Rousseau** gikk lenger: Makten hører til folket selv, som en felles vilje. Det kaller vi **folkesuverenitet**.", f: spalter([["Lovgivende", "bla", ["Vedtar lover"]], ["Utøvende", "gronn", ["Styrer landet"]], ["Dømmende", "oransje", ["Avgjør saker i retten"]]]) },
    { t: "Ideene spredte seg i bøker, aviser og diskusjoner i kafeer og selskaper. Noen konger tok dem i bruk uten å dele makten. Det kalles **opplyst enevelde**. I Danmark-Norge innførte Struensee trykkefrihet i 1770, men den ble strammet inn igjen etter få år.", f: F.tidslinje([[1689, "Locke om styret"], [1748, "Montesquieu"], [1762, "Rousseau"], [1776, "USA"], [1789, "Frankrike"]]) },
    { t: "**Hvem gjaldt det for?** Mange som skrev om frihet, regnet ikke med kvinner, fattige eller slaver. **Olympe de Gouges** og **Mary Wollstonecraft** brukte de samme ideene til å kreve rettigheter for kvinner. Slik ble prinsippet større enn dem som først skrev det ned." },
    { t: "**Pass på:** Opplysningstiden var ikke én samlet bevegelse. Voltaire forsvarte ytringsfrihet, men hadde liten tro på at folk flest burde styre. Skill mellom hva hver tenker mente." }
  ],
  B: `1 # maktfordeling # at makten til å gi lover, styre og dømme er delt på ulike organer # maktfordelingsprinsippet|maktfordelingen
1 # folkesuverenitet # at makten i staten kommer fra folket # folkesuvereniteten|folkesuverenitetsprinsippet
1 # enevelde # styreform der én hersker har all makten # eneveldet
2 # naturrett # tanken om at mennesker har rettigheter som ingen stat har gitt dem # naturretten|naturlige rettigheter
2 # opplyst enevelde # at en enehersker gjør reformer etter fornuften uten å dele makten # opplyst despoti
2 # samfunnskontrakt # tenkt avtale der folk gir makt til en stat mot at den verner dem # samfunnskontrakten|samfunnspakt
3 # toleranse # at staten godtar ulike trosretninger og meninger # =
3 # sensur # at myndighetene kontrollerer hva som får trykkes eller sies # =
4 # merkantilisme # økonomisk politikk der staten styrer handelen for å eksportere mer enn den importerer # merkantilismen
4 # økonomisk liberalisme # tanken om at fri handel og konkurranse gir mest velstand # liberalisme|liberalismen`,
  Q: `1 # Hva satte opplysningsfilosofene høyest som vei til kunnskap? # Fornuft og erfaring # Tradisjon og lydighet|Kongens bestemmelser|Drømmer og varsler # De ville undersøke og argumentere i stedet for å godta noe fordi det alltid hadde vært slik.
1 # Hvem er mest kjent for tanken om å dele makten i tre? # Montesquieu # Rousseau ~ Han er mest kjent for folkesuvereniteten.|Kant|Ludvig 14. # I boka «Om lovenes ånd» fra 1748 skrev han at makt må begrense makt.
1 # Hva betyr folkesuverenitet? # At makten kommer fra folket # At folket er bedre enn andre folk|At kongen eier folket i landet|At alle folk skal ha samme språk # Suverenitet er den øverste makten. Tanken ble bærende i Grunnloven av 1814.
1 # Hvilke to rettigheter la Locke stor vekt på ved siden av liv? # Frihet og eiendom # Arbeid og bolig|Skole og helsehjelp|Ferie og pensjon # Liv, frihet og eiendom regnet Locke som naturlige rettigheter. De andre ble krav langt senere.
12 # Hva kaller vi det når en konge moderniserer landet etter fornuften, men beholder all makt? # Opplyst enevelde # Folkesuverenitet|Parlamentarisme|Samfunnskontrakt # Fredrik 2. av Preussen og Katarina 2. av Russland er vanlige eksempler.
2 # Hva var nytt med Rousseaus syn på makt? # At loven skal uttrykke folkets felles vilje # At kongen har makten sin fra Gud|At bare de rikeste skal styre landet|At kirken må stå over staten # I «Om samfunnspakten» fra 1762 skrev han at folket er den egentlige makthaveren.
2 # Hvordan spredte opplysningsideene seg mest? # Gjennom bøker, blad og samtaler i foreninger # Gjennom radio og plakater i byene|Gjennom kongelige påbud i kirkene|Gjennom valgkamper mellom partier # Lesekyndigheten økte, og trykte skrifter ble billigere. Partier og radio kom langt senere.
2 # Hva var Adam Smith mest opptatt av i 1776? # At fri konkurranse skaper velstand # At staten skal eie alle fabrikkene ~ Det er en sosialistisk tanke fra 1800-tallet.|At kvinner må få stemmerett|At kolonier er en gave fra Gud # Smith kritiserte at staten styrte handelen med toll og enerett. Han regnes som en grunnlegger av økonomisk liberalisme.
23 # Struensee innførte trykkefrihet i Danmark-Norge i 1770. Hva skjedde etterpå? # Friheten ble brukt til å kritisere ham # Alle aviser sluttet å komme ut|Folket valgte ham til konge|Norge fikk sin egen grunnlov året etter # Flere skrifter gikk løs på Struensee selv. Han falt i 1772, og trykkefriheten ble strammet inn.
3 # Hvorfor mente Montesquieu at makten måtte deles? # Den som har makt, vil lett misbruke den # Folket er for uopplyst til å velge ledere|Kongen har for mye arbeid alene|Dommere er alltid klokere enn konger # Han hadde ikke tro på at gode herskere var nok. Institusjonene måtte hindre misbruk.
3 # Les sitatet av Kant. Hva hindrer mennesker i å bli opplyst, ifølge ham? # At de lar andre tenke for seg # At de mangler medfødt intelligens|At de leser for mange bøker|At de har for mye politisk makt # Han mente at de fleste har forstand nok, men mangler mot til å bruke den på egen hånd. # Hva må man ha mot til? # o_kant
3 # Hvordan brukte Mary Wollstonecraft opplysningstankene? # Hun krevde at fornuft også gjelder for kvinner # Hun mente at kvinner ikke burde ha skolegang|Hun forsvarte kongens enevelde i England|Hun ville avskaffe fornuften som ideal # I 1792 skrev hun at kvinner virker mindre fornuftige bare fordi de nektes utdanning.
34 # Les brevet fra embetsmannen. Hvilken holdning kommer fram? # Opplysning ja, folkestyre nei # Folkestyre ja, opplysning nei|Verken skole eller folkestyre|Både skole og folkestyre straks # Mange i eliten ville gjøre folk nyttige og friske, men ikke gi dem makt. Holdningen passer med opplyst enevelde. # Hva vil han gi bonden, og hva vil han nekte ham? # o_embets
4 # Voltaire kritiserte kirken, men stolte ikke på at folk flest kunne styre. Hva viser det? # Opplysningstenkerne var ikke enige om alt # Voltaire var motstander av opplysningen|Alle opplysningstenkerne støttet eneveldet|Religionskritikk fører alltid til demokrati # Mange ønsket frihet fra sensur og overtro, men hadde lite tillit til de uutdannede.
4 # Hva er det viktigste skillet mellom Locke og Rousseau i synet på staten? # Locke vil begrense den, Rousseau vil gjøre den til folkets vilje # Locke vil ha enevelde, mens Rousseau vil ha kongemakt fra Gud|Locke vil fjerne eiendom, mens Rousseau vil verne om den|Locke ser bort fra rettigheter, Rousseau bare fra fornuft # Locke er viktig for liberal tenkning om rettigheter. Rousseau er viktig for tanken om direkte folkestyre.
4 # Hvordan kan det forklares at menn som eide slaver, skrev at alle mennesker er født like? # De regnet ikke alle med når de skrev «alle» # De visste ikke at slaveri fantes i landet|De mente at slaveriet var avskaffet|Setningen ble lagt til lenge etterpå # Motsigelsen var kjent også i samtiden, og ble brukt av dem som kjempet mot slaveriet.
45 # Noen historikere sier at opplysningstiden også banet vei for rasetenkning. Hvordan? # Forskere begynte å dele inn og rangere mennesker # Filosofene skrev lover om raser i 1789|Alle opplysningstenkere støttet kolonier|Folk sluttet å tro på vitenskapen # Iveren etter å ordne naturen i klasser ble brukt på mennesker. Den samme tiden ga altså både ideen om likeverd og verktøy for å nekte det.
5 # I et tenkt land vil statsministeren avsette dommere som dømmer mot regjeringen. Hvilket prinsipp brytes tydeligst? # Maktfordeling # Merkantilisme|Religiøs toleranse|Folkeopplysning # Når den utøvende makten styrer den dømmende, faller kontrollen bort. Det var nettopp dette Montesquieu advarte mot. # Hvilke av de tre maktene blandes sammen?
5 # Et flertall vil forby en liten religiøs gruppe å møtes. Hvem gir det beste argumentet mot? # Locke: Rettigheter gjelder også mot flertallet # Rousseau: Flertallets vilje er alltid rett|Smith: Markedet må få bestemme prisen|Montesquieu: Kongen skal avgjøre slike saker # Spenningen mellom flertallsstyre og vern om mindretallet ligger i arven fra opplysningstiden, og finnes i alle demokratier. # Hvem var mest opptatt av rettigheter staten ikke kan ta?
5 # Hva er det beste argumentet for at opplysningstiden fortsatt preger norsk politikk? # Grunnloven bygger på maktfordeling og folkesuverenitet # Norge har fortsatt en konge med full makt i statsråd|Alle partier har navn etter filosofer fra 1700-tallet|Stortinget åpnes hvert år med et sitat fra Voltaire # Ideene ble til regler i 1814, og reglene brukes hver dag i Stortinget, regjeringen og domstolene.`,
  P: `1 # Opplysningsfilosofene mente at makt må begrunnes. # Opplysningsfilosofene mente at kongen hadde makten sin fra Gud.
1 # Montesquieu ville dele makten mellom ulike organer. # Montesquieu ville samle all makt hos kongen.
2 # Locke mente at folket kan bytte ut et styre som bryter rettighetene deres. # Locke mente at folket alltid må adlyde kongen.
2 # Opplyst enevelde betyr reformer uten å dele makten. # Opplyst enevelde betyr at folket velger kongen.
3 # Kvinner brukte opplysningsideene til å kreve egne rettigheter. # Ingen kvinner deltok i debattene på 1700-tallet.
3 # Opplysningstenkerne var uenige om hvor mye makt folk flest burde ha. # Alle opplysningstenkerne ønsket allmenn stemmerett.
4 # Ideene om frihet levde side om side med slavehandel. # Slavehandelen var slutt før opplysningstiden begynte.
5 # Å verne mindretallet kan bety å begrense flertallet. # Demokrati betyr at flertallet kan vedta hva som helst.`,
  A: `23 # Koble tenkeren til hovedtanken. # Locke = Naturlige rettigheter til liv, frihet og eiendom|Montesquieu = Makten må deles på tre|Rousseau = Loven skal være folkets felles vilje|Adam Smith = Fri konkurranse skaper velstand|Wollstonecraft = Kvinner har samme fornuft som menn
45 # Koble ideen til et eksempel fra vår tid. # Maktfordeling = Høyesterett stanser en lov som bryter Grunnloven|Folkesuverenitet = Velgerne bytter ut flertallet på Stortinget|Religiøs toleranse = Loven verner retten til å skifte tro|Trykkefrihet = En avis avslører en statsråd|Økonomisk liberalisme = Et land fjerner toll på varer`,
  R: `3 # Hvordan ble en idé til en lov? Sett leddene i rekkefølge. # Montesquieu skriver om maktfordeling i 1748|Grunnlovsfedrene i USA bruker ideen i 1787|Franske politikere bygger på det samme i 1791|Eidsvollsmennene deler makten i tre i 1814 # Ideene vandret fra bok til grunnlov, og fra land til land.`,
  Y: `23 # Ifølge Montesquieu skal den [lovgivende|dømmende|utøvende] makten vedta lover, den [utøvende|lovgivende|dømmende] styre landet, og den [dømmende|utøvende|lovgivende] avgjøre saker i retten. # I Norge svarer det til Stortinget, regjeringen og domstolene.
4 # Tanken om at rettigheter finnes før staten, kalles [naturrett|merkantilisme|enevelde]. Den ble særlig utviklet av [Locke|Struensee|Ludvig 14.] og fikk stor betydning for [menneskerettighetene|føydalismen|klassesamfunnet]. # Verdenserklæringen fra 1948 bygger på samme grunntanke: Rettighetene er medfødte.`,
  M: `34 # Tenkt tale i en leseforening i 1787. Trykk på setningene som bygger på naturrett. # Vi takker verten for ølet.|*Ingen konge har gitt oss friheten, den er vår fra fødselen av.|Boktrykkeren har fått tre nye skrifter fra Paris.|*Et styre som tar et menneskes frihet, har selv mistet sin rett.|Neste møte er den første torsdagen i mai. # Naturrett er tanken om at rettighetene er medfødte, og at staten er til for å verne dem.`,
  S: [
    { g: "234", sp: "Hvilken tenker passer utsagnet best til? Utsagnene er omskrevet.", sp1: "Hvem passer utsagnet best til?", k: ["Locke", "Montesquieu", "Rousseau"], hint: "Rettigheter, deling av makt eller folkets felles vilje?", t: `0 # Staten er til for å verne liv, frihet og eiendom.
0 # Bryter styret avtalen, har folket rett til å velge et nytt.
0 # Det et menneske skaper med sitt eget arbeid, er dets eiendom.
1 # Bare makt kan stanse makt.
1 # Den som gir loven, skal ikke også dømme etter den.
1 # Friheten går tapt når én person har alle tre maktene.
2 # Loven skal være uttrykk for den felles viljen.
2 # Mennesket er født fritt, men overalt er det i lenker.
2 # Et folk som bare er fritt på valgdagen, er ikke fritt.` },
    { g: "15", sp: "Hører tanken til enevelde eller opplysning?", sp1: "Enevelde eller opplysning?", k: ["Enevelde", "Opplysning"], t: `0 # Kongen har fått makten av Gud.
1 # En lov er bare rettferdig når den kan begrunnes.
0 # Undersåtter skal adlyde uten å spørre.
1 # Alle bør få lære å lese og tenke selv.
0 # Kongen er lovgiver, øverste dommer og styrer på én gang.
1 # Staten må tåle at folk har ulik tro.
0 # Å kritisere kongen er forbrytelse mot riket.
1 # Tortur er ufornuftig, for smerte beviser ingenting.` }
  ],
  rask: `Delte makten i tre # Montesquieu # Rousseau|Voltaire|Locke|Kant
Folkets felles vilje # Rousseau # Montesquieu|Smith|Locke|Kant
Liv, frihet, eiendom # Locke # Rousseau|Kant|Voltaire|Smith
Fri konkurranse # Adam Smith # Montesquieu|Kant|Locke|Rousseau
Makten fra folket # suverenitet # enevelde|sensur|toleranse
All makt hos kongen # enevelde # republikk|demokrati|føderasjon
Staten stanser trykking # sensur # toleranse|reform|naturrett
Vedtar lover # lovgivende # dømmende|utøvende|rådgivende
Avgjør i retten # dømmende # utøvende|lovgivende|rådgivende`
});

/* ============================== REVOLUSJONENE ============================== */
FIG.r_stand = () => F.tabell([["Stand", "Andel av folket", "Viktigste skatter"], ["1. stand: geistlige", "under 1 %", "fritatt for det meste"], ["2. stand: adelen", "rundt 1 %", "fritatt for det meste"], ["3. stand: alle andre", "rundt 98 %", "bar nesten hele byrden"]]);
FIG.r_erkl = () => kilde("Menneskene er født og forblir frie og like i rettigheter. Sosiale forskjeller kan bare begrunnes med det som er til felles nytte.", "lov", "Menneskerettighetserklæringen i Frankrike, artikkel 1, oversatt", "1789");
FIG.r_haiti = () => F.kart("mellomamerika", { farg: { HT: "rod" }, navn: ["HT"], utsnitt: [15, -86, 25, -64], alt: "Haiti på kartet over Karibia" });
hist({
  id: "sf13-revolusjon", navn: "Revolusjonenes tid", ikon: "1789", om: "USA, Frankrike og Haiti: Når ideer om frihet blir politikk.",
  forklar: () => [
    { t: "Mellom 1775 og 1825 ble styret veltet på begge sider av Atlanterhavet. Kolonistene i **Nord-Amerika** krevde først rettigheter som briter: ingen skatt uten representasjon. I 1776 erklærte de seg uavhengige og skrev at makten kommer fra dem som blir styrt.", f: F.tidslinje([[1776, "USA erklærer seg fritt"], [1789, "Fransk revolusjon"], [1804, "Haiti blir fritt"], [1815, "Wienerkongressen"]]) },
    { t: "I **Frankrike** var staten nesten konkurs, brødprisene steg, og adel og kirke slapp det meste av skatten. Da kongen kalte inn stenderforsamlingen i 1789, erklærte tredjestanden seg som **nasjonalforsamling**.", f: FIG.r_stand() },
    { t: "Først kom konstitusjonelt monarki, så republikk og **terroren** i 1793–94, da tusener ble dømt som fiender av revolusjonen. I 1799 tok general **Napoleon** makten. Han avskaffet friheten til å velge styre, men beholdt likhet for loven i lovboken sin.", f: F.flyt(["1789: Nasjonalforsamling og rettigheter", "1791: Kongemakt bundet av grunnlov", "1792: Republikk", "1793–94: Terroren", "1799: Napoleon tar makten"], { farger: ["gronn", "bla", "oransje", "rod", "lilla"] }) },
    { t: "I den franske kolonien **Saint-Domingue** var rundt ni av ti slaver. I 1791 gjorde de opprør. De tok ordet «alle» på alvor, slo tre europeiske stormakter og grunnla **Haiti** i 1804. Det er det eneste slaveopprøret i nyere tid som endte med en egen stat.", f: FIG.r_haiti() },
    { t: "Etter Napoleon ville **Wienerkongressen** i 1815 gjenreise kongemakten og holde maktbalansen. Men ideene lot seg ikke fjerne: grunnlover, borgerrettigheter og nasjonen som kilde til makt kom tilbake i 1830 og 1848." },
    { t: "**Pass på:** «Den franske revolusjonen» er ikke én hendelse, men minst ti år med ulike styreformer. Vær presis med hvilken fase du skriver om." }
  ],
  H: `1773 # Teselskapet i Boston # kolonister kastet te i havnen i protest mot britisk toll
1776 # Uavhengighet i USA # tretten kolonier erklærte seg uavhengige av Storbritannia
1789 # Stormen på Bastillen # folk i Paris inntok et fengsel, og nasjonalforsamlingen vedtok en rettighetserklæring
1793 # Kongen henrettes # den franske republikken henrettet Ludvig 16.
1799 # Napoleons kupp # Napoleon Bonaparte tok makten i Frankrike
1804 # Haiti blir fritt # de tidligere slavene i Saint-Domingue grunnla en egen stat
1815 # Wienerkongressen # stormaktene tegnet Europa på nytt etter Napoleonskrigene`,
  B: `1 # tredjestanden # alle franskmenn som verken var adelige eller geistlige # tredjestand|tredje stand
1 # republikk # styreform uten konge, der makten kommer fra folket # republikken
2 # privilegium # en særrett som bare noen har, for eksempel å slippe skatt # privilegier|privilegiet|privilegiene
2 # nasjonalforsamling # en forsamling valgt for å lage lover for hele nasjonen # nasjonalforsamlingen
2 # konstitusjonelt monarki # styreform der kongens makt er bundet av en grunnlov # =
3 # terroren # fasen i 1793–94 da tusener ble dømt som fiender av den franske revolusjonen # terrorveldet|skrekkveldet
3 # maktbalanse # at ingen stat skal bli så sterk at den kan dominere de andre # maktbalansen
4 # restaurasjon # gjeninnføring av kongemakt og gammel orden etter 1815 # restaurasjonen
4 # code civil # Napoleons lovbok med likhet for loven, men lite selvstendighet for gifte kvinner # napoleons lovbok`,
  Q: `1 # Hva var kravet «ingen skatt uten representasjon» rettet mot? # At britene tok skatt av kolonister uten stemme i parlamentet # At kolonistene i Amerika betalte altfor lite skatt til britene|At slaver i kolonien ikke fikk betale skatt til parlamentet|At den franske kongen hadde for mange ministre rundt seg # Kolonistene hadde ingen representanter i det britiske parlamentet, og mente derfor at det ikke kunne skattlegge dem.
1 # Hvem utgjorde den tredje standen i Frankrike? # Bønder, arbeidere og borgere # Bare de aller fattigste i Paris|Biskoper og prester|Adelsmenn med store gods # Tredjestanden var alle andre enn geistlige og adelige, altså nesten hele folket.
1 # Hva er Haiti kjent for i revolusjonenes tid? # At slaver frigjorde seg og grunnla en stat # At Napoleon ble født og kronet der|At USA ble grunnlagt på øya|At Wienerkongressen ble holdt der # Opprøret begynte i 1791, og Haiti ble selvstendig i 1804.
1 # Hvem tok makten i Frankrike i 1799? # Napoleon Bonaparte # Ludvig 16.|George Washington|Maximilien Robespierre ~ Han falt i 1794. # Napoleon gjorde statskupp, og kronet seg til keiser i 1804.
2 # Se på tabellen. Hvorfor var tredjestanden misfornøyd? # De var flest og betalte mest # De var færrest og betalte minst|De hadde ingen plikter mot staten|De eide nesten all jorda i landet # Adel og geistlige slapp det meste av skatten, mens nesten hele folket bar byrden. # Sammenlign andelen av folket med skattene. # r_stand
2 # Hva ville stormaktene oppnå på Wienerkongressen? # Ro, kongemakt og maktbalanse # Allmenn stemmerett i hele Europa|En felles europeisk hær under Frankrike|Selvstendighet for alle folkegrupper # Etter over tjue år med krig ønsket de stabilitet. Nasjonale og liberale krav ble holdt nede.
2 # Hvilken følge fikk Napoleonskrigene for Norge? # Landet ble skilt fra Danmark i 1814 # Landet ble en fransk provins|Landet fikk kolonier i Karibia|Landet ble medlem av Det tyske forbund # Danmark-Norge sto på Napoleons side. Ved freden i Kiel måtte den danske kongen gi fra seg Norge.
3 # Hvorfor ble det stenderforsamling i 1789? # Kongen trengte penger og nye skatter # Folket hadde vedtatt en ny grunnlov|Adelen ønsket å avskaffe kongen|Napoleon krevde å få bli keiser # Kriger, også støtten til USA, hadde tømt statskassen. Kongen trengte hjelp til å få gjennom nye skatter.
3 # Hva var nytt i grunnlaget for USA i 1776? # Styret må ha samtykke fra dem som blir styrt # Styret må ha godkjenning fra paven i Roma|Bare slaver kunne velge president|Landet skulle ha en arvelig konge # Uavhengighetserklæringen bygger på Locke: Folket kan avskaffe et styre som krenker rettighetene deres.
3 # Les artikkelen fra 1789. Hvilket system bryter den tydeligst med? # Standssamfunnet med medfødte privilegier # Handelen mellom Frankrike og England|Republikken som styreform|Skolegang for barn i Paris # I standssamfunnet avgjorde fødselen hvilke rettigheter og plikter du hadde. # Hva kan ikke lenger begrunne forskjeller? # r_erkl
3 # Hvorfor grep andre europeiske konger inn mot Frankrike? # De fryktet at revolusjonen ville spre seg # De ønsket å hjelpe republikken|De ville innføre demokrati i Paris|De var lei av franske skatter # Særlig etter at Ludvig 16. ble fengslet og henrettet, så de revolusjonen som en trussel mot sin egen makt.
34 # Hvordan reagerte slaveeiende land på Haitis selvstendighet? # De isolerte landet og nektet å anerkjenne det # De feiret det som en seier for friheten|De ga landet store lån uten renter|De avskaffet slaveriet året etter # Frykten for nye opprør var stor. I 1825 krevde Frankrike en enorm erstatning for tapt eiendom, og gjelden tynget Haiti i over hundre år.
4 # Les artikkelen fra 1789 én gang til. Hvordan kunne Olympe de Gouges bruke den? # Til å vise at den ikke ble fulgt for kvinner # Til å bevise at kvinner alt hadde stemmerett|Til å forsvare standssamfunnet|Til å kreve at kongen fikk makten tilbake # I 1791 skrev hun sin egen erklæring om kvinnens rettigheter, med samme form og kvinner satt inn. # Hvem ble i praksis ikke regnet med? # r_erkl
4 # Var Napoleon revolusjonens arving eller banemann? Hva støtter «arving» best? # Lovboken slo fast likhet for loven # Han kronet seg selv til keiser|Han innførte sensur av avisene|Han gjeninnførte slaveriet i koloniene # De tre andre er brudd med revolusjonens idealer. Spørsmålet har gode argumenter på begge sider.
4 # Hvorfor regner mange historikere terroren som et resultat av situasjonen, ikke bare av ideene? # Republikken var truet av krig og opprør # Robespierre var egentlig tilhenger av kongen|Ingen visste hvem som ble dømt|Den fant sted før revolusjonen begynte # Krig utenfra og opprør innenfra gjorde lederne redde for forrædere. Andre legger mer vekt på troen på at dyd kunne tvinges fram.
45 # Hva skilte den haitiske revolusjonen fra den amerikanske? # Den gjorde slutt på slaveriet # Den ble ledet av store plantasjeeiere|Den var inspirert av tanker om frihet ~ Det var begge.|Den førte til uavhengighet fra en kolonimakt ~ Det gjorde begge. # I USA varte slaveriet til 1865. Begge revolusjonene brukte ord om frihet, men de gjaldt ikke de samme menneskene.
5 # En stat vedtar en flott rettighetserklæring, men lar bare menn med eiendom stemme. Hva lærer historien om slike dokumenter? # Utestengte grupper bruker ordene til å kreve sin plass # Ordene er uten betydning når de ikke følges straks|Rettigheter blir aldri utvidet etter at de er skrevet|Bare de som skrev teksten, kan bruke den senere # Slaver, arbeidere og kvinner tok i bruk språket fra 1776 og 1789 for å vise motsigelsen mellom ord og handling. # Tenk på Haiti og på Olympe de Gouges.
5 # «Revolusjoner sluker sine egne barn.» Hvilket forløp passer best til påstanden? # Ledere for revolusjonen blir selv henrettet i terroren # Kongen flykter fra Paris og blir gjenkjent|Kolonister i Boston kaster te i havnen|Diplomater i Wien tegner nye grenser # Danton og Robespierre var ledere for revolusjonen, og begge ble henrettet i 1794.`,
  P: `1 # Den franske revolusjonen startet i 1789. # Den franske revolusjonen startet i 1814.
1 # USA erklærte seg uavhengig av Storbritannia. # USA erklærte seg uavhengig av Frankrike.
2 # Haiti ble selvstendig etter et opprør blant slaver. # Haiti ble selvstendig fordi Frankrike ga det bort i 1789.
2 # Wienerkongressen ville gjenreise maktbalansen i Europa. # Wienerkongressen ville spre den franske revolusjonen.
3 # Slaveriet i USA fortsatte lenge etter 1776. # Slaveriet i USA ble avskaffet i 1776.
3 # Napoleon beholdt likhet for loven, men avskaffet politisk frihet. # Napoleon innførte frie valg og full trykkefrihet.
4 # Frankrike krevde erstatning av Haiti for tapt eiendom. # Haiti fikk erstatning av Frankrike for slaveriet i 1825.
5 # Ideene fra 1789 dukket opp igjen i opprørene i 1830 og 1848. # Etter 1815 forsvant ideene fra 1789 fra Europa.`,
  A: `234 # Koble dokumentet til innholdet. # Uavhengighetserklæringen 1776 = Styret må ha samtykke fra folket|Rettighetserklæringen 1789 = Menneskene er født like i rettigheter|Olympe de Gouges 1791 = Kvinner har de samme rettighetene som menn|Napoleons lovbok 1804 = Alle menn er like for loven|Slutterklæringen i Wien 1815 = Stormaktene gjenreiser maktbalansen`,
  R: `23 # Sett fasene i Frankrike i rekkefølge. # Kongen kaller inn stendene for å få nye skatter|Tredjestanden erklærer seg som nasjonalforsamling|Kongen må styre etter en grunnlov|Republikken henretter den avsatte kongen|Napoleon avslutter republikken og blir keiser # 1789, 1789, 1791, 1793 og 1804.
45 # Sett leddene i årsakskjeden på Saint-Domingue i rekkefølge. # Slaver dyrker sukker under brutale forhold|Nyheter om frihet og likhet kommer fra Paris|Slavene gjør opprør i 1791|Frankrike opphever slaveriet i 1794|Napoleon sender en hær for å gjeninnføre det|Den slås, og Haiti blir en egen stat # Opprøret tvang fram opphevelsen, og forsøket på å gjeninnføre slaveriet førte til full selvstendighet.`,
  Y: `34 # I 1789 krevde [tredjestanden|adelen|presteskapet] å representere hele nasjonen. Dermed ble makten ikke lenger begrunnet med [Guds nåde|folkets vilje|fornuften], men med [folkesuverenitet|arverett|tradisjon]. # Dette var et brudd i synet på hvor makten kommer fra, og grunnlaget for senere grunnlover.`,
  M: `34 # Tenkt brev fra Paris i 1793. Trykk på setningene som viser at skribenten er redd. # Brødet koster nå det dobbelte.|*Jeg brenner dette når du har lest det, og ber deg gjøre det samme.|I går ble det innkalt flere soldater.|*Naboen er tatt, og ingen spør hvorfor.|Klubben møtes i den gamle kirken.|*Skriv ikke navnet mitt på konvolutten. # Bønnen om å brenne brevet, tausheten om naboen og frykten for eget navn viser stemningen under terroren.`,
  S: [
    { g: "123", sp: "Hvilken revolusjon hører dette til?", sp1: "Hvilken revolusjon hører dette til?", k: ["USA", "Frankrike", "Haiti"], t: `0 # Tretten kolonier løsriver seg
0 # Protest mot tollen på te
0 # George Washington leder hæren
1 # Tredjestanden sverger å lage en grunnlov
1 # Folket stormer Bastillen
1 # Robespierre og velferdskomiteen
2 # Toussaint Louverture leder opprøret
2 # Slaver tar makten på sukkerplantasjene
2 # Saint-Domingue får nytt navn` },
    { g: "45", sp: "Taler dette for eller mot at den franske revolusjonen førte til demokrati?", sp1: "For eller mot at revolusjonen førte til demokrati?", k: ["For", "Mot"], hint: "Demokrati krever valg, rettigheter og at makten kan byttes ut.", t: `0 # Nasjonalforsamlingen bygde på folkesuverenitet. # Makten ble begrunnet nedenfra.
1 # Terroren satte rettssikkerheten til side. # Demokrati krever vern mot vilkårlig dom.
0 # Rettighetserklæringen ble et forbilde for andre land. # Ideen spredte seg.
1 # Napoleon styrte som keiser fra 1804. # Folkets makt ble borte.
0 # Privilegiene til adelen ble avskaffet. # Likhet for loven er en forutsetning.
1 # Kvinner fikk ikke stemme og mistet retten til å ha politiske klubber. # Halve folket sto utenfor.
0 # Grunnlover ble vanlige i Europa på 1800-tallet. # Makten ble bundet av regler.
1 # Etter 1815 kom kongen tilbake på tronen. # Styreformen ble reversert.` }
  ],
  X: [["2345", .3, landK("mellomamerika", [["HT", "Hvilket land ble grunnlagt av tidligere slaver i 1804?", "Haiti dekker den vestlige delen av øya Hispaniola. Fram til 1804 var det den franske kolonien Saint-Domingue."]], { utsnitt: [15, -86, 25, -64] })],
    ["1234", .8, landK("europa", [["FR", "Hvor ble nasjonalforsamlingen erklært i 1789?", "Den franske revolusjonen begynte i Versailles og Paris."], ["AT", "Hvor møttes stormaktene i 1815 for å tegne Europa på nytt?", "Kongressen ble holdt i Wien, hovedstaden i Østerrike."], ["GB", "Hvilken stat løsrev de tretten koloniene i Amerika seg fra?", "Koloniene hørte til Storbritannia."], ["BE", "Hvor ligger Waterloo, der Napoleon tapte for siste gang i 1815?", "Waterloo ligger rett sør for Brussel i dagens Belgia."]])]],
  rask: `USA uavhengig # 1776 # 1789|1804|1815|1760
Fransk revolusjon starter # 1789 # 1776|1804|1814|1799
Haiti blir fritt # 1804 # 1776|1789|1815|1848
Napoleon taper # 1815 # 1799|1804|1789|1830
Styre uten konge # republikk # monarki|enevelde|union
Verken geistlig eller adelig # tredjestand # førstestand|andrestand|embetsstand
Møtet i 1815 # Wien # Paris|Berlin|London|Kiel
Kupp i 1799 # Napoleon # Danton|Robespierre|Ludvig 16.`
});

/* ============================== 1814 ============================== */
FIG.a_eids = () => F.tabell([["På Eidsvoll", "Antall"], ["Embetsmenn", "57"], ["Bønder", "37"], ["Næringsdrivende", "18"], ["I alt", "112"]]);
FIG.a_par = () => kilde("Norge er et fritt, uavhengig og udelelig rike. Regjeringsformen er begrenset og arvelig monarkisk.", "lov", "Grunnloven, § 1, i moderne språk", "17. mai 1814");
FIG.a_jod = () => kilde("Den evangelisk-lutherske religionen forblir statens offentlige religion. Jøder er fortsatt utelukket fra adgang til riket.", "lov", "Fra Grunnloven, § 2, i moderne språk", "17. mai 1814");
FIG.a_bonde = () => kilde("De lærde herrer talte lenge om Frankrike og England. Vi bønder satt mest stille. Men vi stemte da det gjaldt, og vi var like mange stemmer verd.", "brev", TENKT + "bonde blant representantene", "mai 1814");
hist({
  id: "sf13-1814", navn: "1814: Grunnloven", ikon: "1814", om: "Fra Kiel til Eidsvoll og Moss: Hvor stort var bruddet?",
  forklar: () => [
    { t: "Danmark-Norge sto på Napoleons side og tapte. I **Kielfreden** 14. januar 1814 måtte den danske kongen gi Norge til kongen av Sverige. Nordmennene ble ikke spurt.", f: F.tabell([["1814", "Hva skjedde"], ["14. januar", "Freden i Kiel"], ["17. mai", "Grunnlov og kongevalg"], ["26. juli", "Sverige går til krig"], ["14. august", "Avtalen i Moss"], ["4.\u00a0november", "Unionen vedtas"]]) },
    { t: "Den danske stattholderen **Christian Frederik** nektet å godta avtalen. Først ville han ta tronen som arving. På et møte på Eidsvoll i februar ble han overtalt til å bygge på en annen tanke: Når den gamle kongen har gitt fra seg landet, går makten tilbake til folket." },
    { t: "I april møttes **112 valgte menn** på Eidsvoll. På fem uker laget de en grunnlov bygd på folkesuverenitet, maktfordeling og borgerrettigheter. Den ble datert 17. mai, samme dag som Christian Frederik ble valgt til konge.", f: FIG.a_eids() },
    { t: "Sverige gikk til krig i juli. Etter to uker var hæren presset, og i **Mossekonvensjonen** 14. august ga Christian Frederik opp tronen. Til gjengjeld godtok svenskene at Norge beholdt Grunnloven. 4. november ble unionen vedtatt.", f: F.flyt(["Kielfreden: Norge avstås", "Eidsvoll: egen grunnlov og konge", "Kort krig med Sverige", "Moss: union, men Grunnloven står"], { farger: ["rod", "gronn", "oransje", "bla"] }) },
    { t: "**Hvor demokratisk var det?** Rundt 40 prosent av mennene over 25 år fikk stemmerett. Det var mye i Europa den gangen. Men kvinner, husmenn og tjenere sto utenfor, og Nordland og Finnmark rakk ikke å sende representanter. Paragraf 2 stengte jøder ute av riket fram til 1851.", f: FIG.a_jod() },
    { t: "**Pass på:** 17. mai 1814 gjorde ikke Norge varig selvstendig. Det nye var grunnloven og Stortinget, som ble stående også i unionen." }
  ],
  B: `1 # Kielfreden # avtalen fra januar 1814 der Danmark måtte gi fra seg Norge # kieltraktaten|freden i kiel
1 # riksforsamlingen # de 112 mennene som laget Grunnloven på Eidsvoll # eidsvollsforsamlingen|riksforsamling
2 # Mossekonvensjonen # våpenstillstanden i august 1814 der Sverige godtok Grunnloven # mossekonvensjon|konvensjonen i moss
2 # selvstendighetspartiet # de på Eidsvoll som ville ha full selvstendighet med Christian Frederik som konge # =
2 # unionspartiet # de på Eidsvoll som mente at en avtale med Sverige var klokest # =
3 # embetsmann # person utnevnt av kongen til høy stilling i staten, for eksempel sorenskriver # embetsmenn|embetsmannen
3 # suspensivt veto # rett til å utsette en lov, men ikke stanse den for alltid # utsettende veto
4 # formannskapslovene # lovene fra 1837 som ga folkevalgt styre i kommunene # formannskapsloven`,
  H: `1807 # Krig og blokade # Danmark-Norge ble trukket inn i Napoleonskrigene på Frankrikes side
1814 # Grunnloven # Norge fikk grunnlov og gikk inn i union med Sverige
1837 # Formannskapslovene # kommunene fikk folkevalgt styre
1851 # Jøder får adgang # forbudet mot jøder i Grunnloven ble opphevet
1884 # Parlamentarisme # regjeringen måtte bygge på flertallet i Stortinget
1905 # Unionen oppløses # Norge gikk ut av unionen med Sverige`,
  Q: `1 # Hvorfor kunne ikke Danmark beholde Norge i 1814? # Danmark hadde tapt krigen på Napoleons side # Norge hadde stemt for å bli svensk|Danmark hadde solgt Norge til Storbritannia|Den danske kongen døde uten å ha noen arvinger # Seierherrene hadde lovet Norge til Sverige. Den danske kongen måtte gi etter i Kiel.
1 # Hvor mange menn møttes for å lage Grunnloven? # 112 # 17|169 ~ Så mange sitter det på Stortinget i dag.|1814 # Det var 112 valgte menn på Eidsvoll. De satt sammen i rundt fem uker.
1 # Hvem ble valgt til konge i Norge 17. mai 1814? # Christian Frederik # Karl 13. ~ Han ble valgt i november, da unionen var et faktum.|Haakon 7.|Fredrik 6. # Christian Frederik var stattholder i Norge og arveprins av Danmark.
1 # Hvilken gruppe kunne stemme etter Grunnloven av 1814? # Bønder som eide eller leide jord # Kvinner med egen bedrift|Husmenn og tjenestefolk|Alle voksne over 25 år # Embetsmenn, bønder med matrikulert jord og borgere i byene fikk stemmerett, bare menn over 25 år.
2 # Hva var hovedpoenget i Mossekonvensjonen? # Norge gikk inn i union, men beholdt Grunnloven # Norge ble en svensk provins uten egne lover|Sverige ga opp alle krav på Norge|Norge skulle betale for krigen med skog # Christian Frederik gikk av, og svenskene lovet å godta Grunnloven med de endringene unionen krevde.
2 # Se på tabellen. Hva er mest påfallende sammenlignet med folket i 1814? # Embetsmenn var sterkt overrepresentert # Bønder var i klart flertall i salen|Næringsdrivende var den største gruppen|Kvinner utgjorde halvparten # Embetsmenn var en ørliten del av folket, men over halvparten av forsamlingen. Rundt ni av ti nordmenn bodde på landet. # Hvor stor del av folket var embetsmenn? # a_eids
2 # Hva var uenigheten mellom de to «partiene» på Eidsvoll? # Hvor mye de turte å utfordre Sverige # Om Norge skulle ha grunnlov eller enevelde|Om jøder skulle slippe inn i riket|Om møtet skulle holdes på tysk # Alle ville ha en grunnlov. Unionspartiet mente at full selvstendighet var urealistisk, siden stormaktene støttet Sverige.
2 # Hvilken landsdel manglet representanter på Eidsvoll? # Nord-Norge # Sørlandet|Vestlandet|Trøndelag # Avstandene var så store at Nordland og Finnmark ikke rakk å velge og sende noen i tide.
3 # Hvorfor er § 1 i Grunnloven rettet mot Kielfreden? # Den slår fast at riket er fritt og udelelig # Den gjør den svenske kongen til enehersker|Den gir kongen rett til å selge landet|Den sier at Norge hører til Danmark # Et uavhengig og udelelig rike kan ikke gis bort i en fredsavtale. # Hva skjedde med Norge i Kiel? # a_par
3 # Hvorfor ble Christian Frederik overtalt til å la seg velge i stedet for å arve tronen? # Folkesuverenitet ga et sterkere grunnlag # Han hadde mistet retten til å arve Danmark|Den svenske kongen krevde et valg|Arvelige konger var forbudt i Europa # Kong Fredrik 6. hadde gitt fra seg Norge. Skulle Norge likevel ha en konge, måtte makten komme fra folket.
3 # Hvilket forbilde fikk særlig betydning for maktfordelingen i Grunnloven? # Montesquieu og de nye grunnlovene i USA og Frankrike # Kongeloven fra 1665 og det danske eneveldet|De gamle lagtingene i middelalderen alene|Marx og Engels og Det kommunistiske manifest # Eidsvollsmennene hadde med seg oversatte grunnlover fra flere land. Manifestet kom først i 1848.
3 # Les kilden fra § 2. Hva er riktig om forbudet? # Det sto i en grunnlov som ellers bygde på frihet # Det ble krevd av den svenske kongen i Moss|Det ble aldri skrevet inn i selve loven|Det gjaldt fram til Norge ble fritt i 1905 # Opplysningstanker og utestenging sto side om side. Henrik Wergeland kjempet for å fjerne forbudet, som ble opphevet i 1851, seks år etter at han døde. # Sammenlign med resten av Grunnloven. # a_jod
34 # Les brevet fra bonden. Hva kan kilden brukes til å belyse? # Forholdet mellom embetsmenn og bønder på Eidsvoll # Hvor mange bønder som var til stede på Eidsvoll|Hva svenskene mente om Grunnloven i 1814|Hvorfor Norge tapte krigen i august # Kilden viser hvem som førte ordet, og at stemmene likevel telte likt. Den er tenkt, men forholdet er kjent fra bevarte dagbøker. # Hvem snakker, og hvem tier? # a_bonde
4 # Hvorfor ga Sverige Norge så gode vilkår i Moss? # En lang krig var farlig for svenskene # De hadde tapt krigen mot nordmennene|Danmark truet med å angripe Sverige|Tsaren krevde at Norge skulle bli russisk # Karl Johan ville ha unionen på plass før stormaktene møttes i Wien, og unngå en langvarig krig.
4 # Hvilket argument støtter best at 1814 var et brudd? # Lovene ble nå gitt av en valgt forsamling # Embetsmennene beholdt stillingene sine|Folk flest levde av jordbruk og fiske|Kirken var fortsatt en statskirke # Fra enevelde til valgt storting på noen måneder er en dyp politisk endring. De andre punktene viser kontinuitet.
4 # Hvordan fikk unionen betydning for 17. mai-feiringen på 1820-tallet? # Karl Johan så den som en protest mot unionen # Den ble innført av den svenske kongen|Den var forbudt i loven fram til 1905|Den ble bare feiret i Stockholm # Torvslaget i 1829, da soldater jaget bort feirende i Christiania, gjorde dagen til et symbol på selvstendighet.
45 # Hva er det beste svaret til påstanden «Norge fikk demokrati i 1814»? # Det var et folkestyre for et mindretall # Ja, for alle voksne fikk stemme fra da av|Nei, for det fantes ikke valg før 1905|Ja, for kongen mistet all makt i 1814 # Prinsippet var demokratisk, men de fleste sto utenfor. Folkestyret ble utvidet i 1884, 1898, 1913 og senere.
5 # I 2014 ble Grunnloven skrevet om til moderne språk, og flere menneskerettigheter kom inn. Hva viser det om dokumentet fra 1814? # Det lever videre fordi det kan endres # Det har mistet all betydning i dag|Det har stått uten endringer siden 1814|Det kan bare endres av kongen # Loven er endret flere hundre ganger. Kontinuiteten ligger i prinsippene, ikke i hvert ord.
5 # En historiker kaller 1814 et «lykketreff», en annen et resultat av «lang modning». Hva er de uenige om? # Hvor mye som skyldes ytre hendelser # Hvilket år Grunnloven ble skrevet|Om møtet på Eidsvoll fant sted|Hvor mange menn som var valgt # Den ene legger vekt på krigen og stormaktenes avtaler, den andre på voksende norsk selvbevissthet i årene før. Begge deler kan ha virket sammen. # Den ene peker på Europa, den andre på Norge.`,
  P: `1 # Grunnloven ble laget på Eidsvoll. # Grunnloven ble laget i Stockholm.
1 # Norge kom i union med Sverige høsten 1814. # Norge ble helt selvstendig fra høsten 1814.
2 # Nordmennene ble ikke spurt i Kiel. # Nordmennene stemte over Kielfreden.
2 # Rundt fire av ti menn over 25 år fikk stemmerett. # Alle menn over 25 år fikk stemmerett i 1814.
3 # Grunnloven stengte jøder ute av riket fram til 1851. # Grunnloven ga full religionsfrihet fra 1814.
3 # Sverige godtok Grunnloven da våpenstillstanden ble inngått. # Sverige opphevet Grunnloven etter krigen.
4 # Bønder fikk en politisk plass få andre europeiske bønder hadde. # Bønder var utestengt fra Eidsvoll og Stortinget.
5 # Et politisk brudd kan falle sammen med sosial kontinuitet. # Alle deler av samfunnet ble nye i 1814.`,
  R: `12 # Sett hendelsene i 1814 i rekkefølge. # Kielfreden undertegnes|Riksforsamlingen møtes på Eidsvoll|Christian Frederik velges til konge|Sverige angriper Norge|Partene møtes i Moss|Stortinget godtar unionen # 14. januar, 10. april, 17. mai, 26. juli, 14. august og 4. november.
45 # Sett utvidelsene av folkestyret i rekkefølge. # Et valgt storting gir landets lover|Bygder og byer får folkevalgt styre|Regjeringen må ha støtte i Stortinget|Alle menn får stemmerett|Alle kvinner får stemmerett # 1814, 1837, 1884, 1898 og 1913.`,
  Y: `23 # Grunnloven delte makten mellom Stortinget, som gir [lover|dommer|embeter], kongen og regjeringen, som [styrer|dømmer|vedtar lover], og domstolene, som [dømmer|styrer|velger konge]. # Dette er maktfordeling etter Montesquieus prinsipp.
45 # Eidsvollsmennene begrunnet retten til egen grunnlov med [folkesuverenitet|arverett|Guds nåde]. Det brøt med [eneveldet|parlamentarismen|unionen], der makten kom ovenfra. Stemmeretten ble likevel [begrenset|allmenn|arvelig]. # Prinsippet var nytt, men få fikk bruke det i praksis.`,
  S: [
    { g: "234", sp: "Hva passer med 1814: brudd eller kontinuitet?", sp1: "Brudd eller kontinuitet i 1814?", k: ["Brudd", "Kontinuitet"], t: `0 # Norge får et eget storting. # Lovene ble ikke lenger gitt av en enevoldskonge.
0 # Eneveldet avskaffes. # Makten ble delt.
0 # Forbindelsen med Danmark opphører etter over 400 år. # Danmark-Norge var slutt.
1 # Husmenn må fortsatt gjøre pliktarbeid. # Livet på gårdene endret seg lite.
1 # Skriftspråket er fortsatt dansk. # Rettskrivningen ble først fornorsket litt etter litt, særlig fra 1907.
1 # De samme embetsmennene styrer distriktene. # Eliten ble sittende.
1 # Den lutherske kirken er statens kirke. # § 2 førte videre det gamle.
0 # Bønder velges inn i en lovgivende forsamling. # Det var nytt.` },
    { g: "345", sp: "Hvem kunne ha sagt dette på Eidsvoll?", sp1: "Hvilket syn på Eidsvoll passer dette til?", k: ["Selvstendighetspartiet", "Unionspartiet"], hint: "Alle ville ha grunnlov. Hvem ville ta minst risiko overfor Sverige?", t: `0 # «Vi velger vår egen konge, og stoler på folket.»
1 # «Stormaktene står bak Sverige. Vi må få en avtale mens vi kan.»
0 # «Den som gir etter nå, godtar det som skjedde i Kiel.»
1 # «Uten korn fra utlandet kan vi ikke føre krig lenge.»
0 # «Prins Christian Frederik må bli konge straks.»
1 # «En union mellom to likestilte riker kan tjene landet.»
0 # «Europa vil respektere et folk som reiser seg.»
1 # «Vi bør ikke stenge døra for samtaler med Karl Johan.»` }
  ],
  X: [["1234", 1, stedK("norge", ["Eidsvoll", ["Moss", 59.43, 10.66], "Trondheim", "Bergen", "Kristiansand"], [["Eidsvoll", "Trykk på stedet der Grunnloven ble laget i 1814.", "Eidsvoll ligger nord for Oslo, sør for Mjøsa."], ["Moss", "Trykk på stedet der Norge og Sverige avtalte våpenstillstand i august 1814.", "Moss ligger på østsiden av Oslofjorden."]], { utsnitt: [57.8, 4, 64.5, 14] })]],
  rask: `Danmark avstår Norge # Kiel # Moss|Eidsvoll|Karlstad|Wien
Avtalen i august # Moss # Kiel|Eidsvoll|Karlstad|Wien
Grunnloven ble laget på # Eidsvoll # Moss|Kiel|Akershus|Bygdøy
Antall eidsvollsmenn # 112 # 169|17|76|250
Kommunalt styre # 1837 # 1814|1884|1905|1898
Forbudet mot jøder borte # 1851 # 1814|1905|1884|1945
Konge i mai 1814 # Chr. Frederik # Karl Johan|Haakon 7.|Oscar 1.`
});

/* ============================== NASJONSBYGGING ============================== */
FIG.n_sang = () => kilde("Dette landet Harald berget med sin kjemperad, dette landet Håkon verget, medens Øyvind kvad.", "Fra en sang", "Bjørnstjerne Bjørnson: «Ja, vi elsker»", "1859");
FIG.n_skole = () => kilde("Vårt folk er gammelt. I fjerne tider ryddet våre fedre landet, og ett språk og ett blod binder oss sammen fra Lindesnes til Nordkapp.", "Fra en lesebok", TENKT + "lesebok for folkeskolen", "1895");
FIG.n_same = () => kilde("I leseboka sto det om vikingene og om kongene. Om oss sto det at vi en gang hadde vært mange, som om vi alt var borte. Jeg var ni år og satt på bakerste rad.", "intervju", TENKT + "samisk kvinne, intervjuet 1990", "om skolegang i 1930-årene");
hist({
  id: "sf13-nasjon", navn: "Nasjonsbygging", ikon: "🏔️", om: "Hvordan fortiden ble brukt til å skape «det norske», og hvem som falt utenfor.",
  forklar: () => [
    { t: "I 1814 fantes staten Norge, men hva var «det norske»? Eliten skrev dansk, og folk flest kjente seg mest knyttet til bygda. På 1800-tallet arbeidet diktere, historikere, kunstnere og lærere med å skape et felles **vi**. Det kalles **nasjonsbygging**." },
    { t: "Materialet hentet de to steder: i **sagatiden**, som viste at Norge hadde vært et selvstendig rike, og hos **bonden**, som ble sett på som bærer av noe ekte og gammelt. De fire hundre årene med Danmark ble kalt en «natt».", f: F.flyt(["Storhetstid: middelalderens konger", "«Natten»: årene under Danmark", "Gjenreisning: 1814 og 1905"], { farger: ["gul", "graa", "gronn"] }) },
    { t: "**Asbjørnsen og Moe** samlet eventyr. **Ivar Aasen** bygde et skriftspråk på bygdemålene. **Tidemand og Gude** malte brudeferd i fjorden. **P.A. Munch** skrev det norske folks historie. **Bjørnson** ga landet en sang.", f: F.tidslinje([[1841, "Eventyrene"], [1848, "Brudeferd i Hardanger"], [1853, "Aasens landsmål"], [1864, "Ja, vi elsker 17. mai"], [1885, "To likestilte mål"]]) },
    { t: "Fortellingen samlet mange, og den ga bønder og bygdemål ny status. Men den bygde på tanken **ett folk, ett språk, én kultur**. Da ble samer, kvener, skogfinner, romanifolket/taterne og jøder gjort til fremmede i sitt eget land. Fornorskingen ble begrunnet med nasjonens beste.", f: FIG.n_same() },
    { t: "En nasjon er et **forestilt fellesskap**: Du møter aldri de fleste, men tenker likevel på dem som dine. Det betyr ikke at nasjonen er falsk. Det betyr at den er **laget**, og at grensene for hvem som hører til, kan endres." },
    { t: "**Pass på:** Skill mellom å forklare nasjonsbyggingen og å dømme den. Spør: Hva ville de oppnå? Hvilken fortid valgte de? Hvem fikk plass, og hva ble følgene?" }
  ],
  H: `1814 # Grunnloven # Norge fikk egen grunnlov
1841 # Norske folkeeventyr # Asbjørnsen og Moe begynte å gi ut eventyrene de hadde samlet
1853 # Prøver av landsmålet # Ivar Aasen viste hvordan et skriftspråk bygd på dialektene kunne se ut
1872 # Haraldsstøtten # et monument over Harald Hårfagre ble avduket ved Haugesund
1885 # Jamstillingsvedtaket # Stortinget likestilte landsmål og dansk-norsk
1905 # Selvstendighet # unionen med Sverige ble oppløst
1930 # Olsokjubileet # 900 år siden slaget på Stiklestad ble feiret med stor nasjonal markering`,
  B: `1 # nasjonsbygging # arbeidet med å skape en følelse av å høre sammen som folk # nasjonsbyggingen|nasjonsbygging
1 # nasjonalromantikk # retning i kunst og litteratur som dyrket natur, bønder og en stolt fortid # nasjonalromantikken
2 # landsmål # skriftspråket Ivar Aasen laget av dialektene, senere kalt nynorsk # landsmålet
2 # assimilering # at en minoritet presses til å gi opp språk og kultur for å bli lik flertallet # assimilasjon|assimileringen
3 # forestilt fellesskap # tanken om at en nasjon er mennesker som aldri møtes, men likevel regner seg som ett folk # forestilte fellesskap
3 # firehundreårsnatten # uttrykk fra 1800-tallet for tiden med dansk styre # 400-årsnatten|firehundreårsnatta
4 # etnisk nasjonalisme # syn der nasjonen er dem som deler avstamning, språk og kultur # =
4 # borgerlig nasjonalisme # syn der nasjonen er alle som er borgere og slutter opp om de samme lovene # statsborgerlig nasjonalisme|politisk nasjonalisme`,
  Q: `1 # Hva var målet med nasjonsbyggingen på 1800-tallet? # Å skape en felles norsk identitet # Å bygge flere fabrikker i byene|Å gjenopprette unionen med Danmark|Å fordele jorda likt mellom bøndene # Stater kan lages på noen måneder. Følelsen av å være ett folk måtte bygges over tid.
1 # Hvem samlet folkeeventyr på 1800-tallet? # Asbjørnsen og Moe # Tidemand og Gude ~ De var malere.|Keyser og Munch ~ De var historikere.|Bjørnson og Nordraak ~ De laget nasjonalsangen. # De reiste rundt og skrev ned fortellinger, og ga dem et norskpreget språk.
1 # Hva bygde Ivar Aasen landsmålet på? # Dialektene, særlig på bygdene # Dansk skriftspråk fra København|Svensk, på grunn av unionen|Talemålet til embetsmennene i byen # Han mente at dialektene hadde røtter i norrønt og viste at nordmenn hadde sitt eget språk.
1 # Hvilken tid ble særlig hyllet av de nasjonale historikerne? # Kongene i vikingtid og høymiddelalder # Årene med dansk enevelde|Steinalderen langs kysten|Napoleonskrigene # Den gangen hadde Norge egne konger. Det ble brukt som bevis på at landet kunne stå alene.
2 # Hvorfor ble bonden et nasjonalt symbol? # Han ble sett på som bærer av ekte norsk kultur # Han hadde den høyeste utdanningen i landet|Han var den som styrte unionen med Sverige|Han snakket det samme språket som eliten # Byfolk og embetsmenn var preget av dansk kultur. Bondens klær, språk og fortellinger ble regnet som urnorske.
2 # Les linjene fra «Ja, vi elsker». Hvordan brukes fortiden? # Kongene viser at landet er verdt å forsvare # Kongene viser at Danmark bør styre igjen|Kongene skildres som tyranner man må glemme|Fortiden holdes utenfor sangen # Harald Hårfagre og Håkon den gode blir forbilder. Sangen lager en linje fra dem til leserne i 1859. # Hva gjorde Harald og Håkon, ifølge sangen? # n_sang
2 # Hva ble vedtatt i Stortinget i 1885? # At landsmål og dansk-norsk skulle være likestilt # At samisk skulle være skolespråk i nord|At dansk skulle forbys på skolene|At alle måtte skrive riksmål # Jamstillingsvedtaket er grunnen til at Norge har to norske skriftspråk.
2 # Hva ligger i uttrykket «firehundreårsnatten»? # At tiden med Danmark var en nedgangstid # At det var svært lite sollys i den tiden|At Norge var verdens rikeste land da|At krigen med Sverige varte i 400 år # Bildet passer dårlig med at folketall og handel vokste i perioden. Det sier mest om 1800-tallets behov.
3 # Les leseboken fra 1895. Hvilken gruppe blir usynlig i teksten? # Samer og kvener i nord # Bøndene på Østlandet|Fiskerne på Vestlandet|Lærerne i folkeskolen # «Ett språk og ett blod» stemte ikke. I nord hadde samisk og kvensk lang historie. # Hvem hadde et annet språk mellom Lindesnes og Nordkapp? # n_skole
3 # Les intervjuet. Hva er den viktigste virkningen kvinnen beskriver? # Å bli gjort til fortid mens hun levde # At lærebøkene var for vanskelige å lese|At hun måtte sitte for langt fra ovnen|At klassen hadde altfor mange elever # Leseboka plasserte samene i en fjern fortid. Det kan gjøre at barn skammer seg over eller skjuler hvem de er. # Hva sto det om dem i boka? # n_same
3 # Hvordan kunne samme nasjonale tanke både frigjøre og undertrykke? # Den løftet bygdekultur, men krevde likhet # Den gjaldt bare i Danmark og Sverige|Den ble avsluttet før noen merket det|Den hjalp minoriteter til egne skoler # Bygdemål fikk status, mens samisk og kvensk ble møtt med krav om fornorsking.
3 # Hvilken forståelse av nasjonen passer best med at alle norske statsborgere er norske? # Borgerlig # Etnisk ~ Da ville avstamning og kultur avgjort.|Nasjonalromantisk|Keiserlig # Her er fellesskapet knyttet til lover og medborgerskap, ikke til avstamning.
34 # Hvorfor la man i 1872 vekt på Harald Hårfagre? # Tusenårsminnet for et samlet rike styrket selvfølelsen i unionen # Danskene krevde at han skulle hedres på en slik måte|Han hadde grunnlagt Stortinget i Christiania|Man hadde nettopp funnet kronen hans # Minnesmerket kom midt i unionstiden og fortalte at Norge hadde vært samlet lenge før Sverige kom inn i bildet.
4 # Nasjonal Samling brukte vikinger og Olav den hellige i propagandaen. Hva viser det? # De samme symbolene kan brukes til ulike mål # Vikingene var tidlige medlemmer av partiet|Symboler har en fast mening som aldri endres|Bruken gjør alle som liker vikinger, til nazister # Både motstandsbevegelsen og NS viste til norsk historie. Symboler får mening av den som bruker dem, og av sammenhengen.
4 # P.A. Munch mente at nordmenn hadde vandret inn nordfra og var et eget folk. Hvilken funksjon hadde teorien? # Å skille nordmenn fra dansker og svensker # Å vise at samene kom først til landet|Å bevise at språket var likt tysk|Å fremme unionen med Sverige # Teorien ble siden forlatt, men den passet godt i en tid som lette etter noe særegent.
45 # En museumsutstilling viser «norsk folkekultur» med bunader, stavkirker og eventyr. Hvilken endring bryter best med ettfolkstanken? # Vise samisk, kvensk og romani kultur som del av landet # Bytte ut stavkirkene med flere bunader fra Setesdal|Legge til en monter om danske konger|Skrive skiltene på både nynorsk og bokmål # Minoritetene har levd i landet i hundrevis av år. Å ta dem med endrer hvem «vi» er, ikke bare hvor mange gjenstander som vises.
5 # Den franske historikeren Ernest Renan mente i 1882 at en nasjon bygger på det folk har glemt sammen, ikke bare på det de husker. Hvilket eksempel fra Norge passer best? # Lærebøker som lenge tidde om fornorskingen # Årlige barnetog på nasjonaldagen|At Eidsvollsbygningen ble restaurert|At eventyr leses høyt for barn # Taushet er også historiebruk. Når noe utelates, blir fellesskapets selvbilde enklere og mindre sant. # Hva har vært fraværende i den store fortellingen?
5 # Mange barn med foreldre fra andre land går i 17. mai-toget med flagg og korps. Hvordan kan en historiker tolke det? # Symbolene fylles med et videre «vi» # Symbolene har mistet all sin betydning|Nasjonsbyggingen ble avsluttet i 1905|Bare etterkommere av bønder forstår dagen # Nasjonalt fellesskap bygges hele tiden. Barnetoget har tatt inn nye grupper før også: I begynnelsen gikk bare gutter, og jentene kom med senere.`,
  P: `1 # Nasjonal identitet blir skapt og endret over tid. # Nasjonal identitet er medfødt og uforanderlig.
1 # Eventyrsamlere, malere og historikere deltok i nasjonsbyggingen. # Bare politikere deltok i nasjonsbyggingen.
2 # Årene med Danmark var ikke bare nedgang: Folketallet vokste. # Ingenting av betydning skjedde i Norge under dansk styre.
3 # Nasjonsbyggingen ga bygdemål og bondekultur høyere status. # Nasjonsbyggingen gjorde dansk til eneste lovlige språk.
3 # Samer og kvener ble presset til å gi opp språkene sine. # Samisk og kvensk ble fremmet som nasjonale språk på 1800-tallet.
4 # Nasjonale symboler kan brukes av grupper med motsatte syn. # Nasjonale symboler betyr det samme for alle til alle tider.
5 # At en nasjon er «forestilt», betyr ikke at den er uvirkelig. # At en nasjon er «forestilt», betyr at den er en løgn.`,
  A: `123 # Koble personen til bidraget. # Ivar Aasen = Landsmålet|P.A. Munch = Det norske folks historie|Bjørnstjerne Bjørnson = Teksten til nasjonalsangen|Adolph Tidemand = Maleriet «Brudeferd i Hardanger»|Jørgen Moe = Innsamling av eventyr
45 # Koble virkemiddelet til gruppen det særlig rammet. # Krav om norsk som skolespråk i Finnmark = Samer og kvener|Paragraf 2 i Grunnloven = Jøder|Barn plassert i barnehjem og fosterhjem av en misjon = Romanifolket/taterne|Skrivemåte bygd på dansk som eneste norm = Dialektbrukere på bygda`,
  R: `345 # Hvordan ble en idé til politikk i Finnmark? Sett leddene i rekkefølge. # Nasjonen tenkes som ett folk med ett språk|Andre språk i nord blir sett på som et problem|Lærere får beskjed om å undervise på norsk|Barn mister morsmålet på skolen|Mange foreldre slutter å gi språket videre # Kjeden viser hvordan en tanke om fellesskap kunne føre til tap av språk over flere generasjoner.`,
  Y: `23 # Nasjonsbyggerne hentet forbilder i [middelalderens kongerike|den danske eneveldetiden|industribyene i England] og hos [bøndene|embetsmennene|soldatene]. Slik ville de vise at Norge var [et gammelt og eget folk|en del av Danmark|en ny koloni]. # Fortiden ble valgt ut etter hva samtiden trengte.`,
  M: `345 # Tenkt festtale 17. mai 1890. Trykk på setningene som trekker en grense mellom «oss» og «de andre». # Vi er samlet på denne vakre dagen.|*Blott den som har fedrenes blod i årene, kan fullt forstå dens mening.|Barna har øvd på sangene i ukevis.|*I nord bor det folk som ennå må lære å bli norske.|Musikken spiller på torget klokken fire. # Den ene setningen bruker avstamning, den andre språk og kultur. Begge gjør noen til mindre norske enn andre.`,
  S: [
    { g: "1234", sp: "Hvilken forståelse av nasjonen ligger bak?", sp1: "Etnisk eller borgerlig forståelse av nasjonen?", k: ["Etnisk", "Borgerlig"], hint: "Handler det om avstamning og kultur, eller om medborgerskap og lover?", t: `0 # «Vi er ett blod og ett folk.»
1 # «Alle som følger Grunnloven, hører til.»
0 # «Språket i blodet gjør oss norske.»
1 # «Statsborgere har samme rettigheter, uansett bakgrunn.»
0 # «Bare den som har slekt her fra gammelt, er ekte norsk.»
1 # «Nasjonen er dem som velger å leve sammen under samme lov.»
0 # «Folket har en felles sjel fra vikingtiden.»
1 # «Den som sverger troskap til landet, er en av oss.»` },
    { g: "345", sp: "Hvilken virkning av nasjonsbyggingen er dette?", sp1: "Hvilken virkning er dette?", k: ["Inkluderte", "Ekskluderte"], t: `0 # Bygdemål kunne brukes i skolebøker. # Dialektbrukere fikk status.
1 # Elever ble straffet for å snakke samisk. # Språket deres ble gjort uønsket.
0 # Bønder så sin egen kultur på museum. # Kulturen deres ble verdsatt.
1 # Kjøpere av statsjord i Finnmark måtte bruke norsk. # Jordsalgsloven av 1902 favoriserte norskspråklige.
0 # Folk fra hele landet fikk felles sanger og helligdager. # Det skapte samhold.
1 # Lærebøker omtalte kvensk som fremmed. # Gruppen ble skrevet ut av fellesskapet.
0 # Barnetoget samlet barn fra alle samfunnslag. # Ulike klasser gikk i samme tog.
1 # Romanifolkets levesett ble kalt unorsk. # Det ble brukt til å begrunne tvang.` }
  ],
  rask: `Skapte landsmålet # Ivar Aasen # P.A. Munch|Bjørnson|J.S. Welhaven
Eventyrsamlere # Asbj. og Moe # Tidemand|Aasen|Nordraak
Tekst til nasjonalsangen # Bjørnson # Wergeland|Ibsen|Nordraak
Melodien til sangen # Nordraak # Grieg|Bjørnson|Ole Bull
Skrev folkets historie # P.A. Munch # Aasen|Gude|Bjørnson
Presses til å bli like # assimilering # integrering|isolasjon|migrasjon
To likestilte mål # 1885 # 1814|1905|1850|1929`
});

/* ============================== INDUSTRIALISERINGEN ============================== */
FIG.i_by = () => F.utvikling([[1801, 34], [1821, 40], [1841, 48], [1851, 54], [1881, 70], [1901, 78]], { enhet: "prosent", navn: "Andel i byer", farge: "oransje" });
FIG.i_barn = () => kilde("Jeg har arbeidet her siden jeg var åtte. Vi begynner klokken seks om morgenen og går hjem klokken sju. Far sier vi ikke kan klare husleien uten lønnen min.", "intervju", TENKT + "gutt, elleve år, i et engelsk spinneri", "avhør i en undersøkelse, 1832");
FIG.i_eier = () => kilde("Blir arbeidstiden kortere, går bestillingene til utlandet. Da mister både jeg og arbeiderne inntekten. Ingen er tvunget til å arbeide hos meg.", "brev", TENKT + "fabrikkeier til en avis", "1832");
hist({
  id: "sf13-industri", navn: "Industrialiseringen", ikon: "🏭", om: "Dampkraft, fabrikker og byer, og hva det gjorde med menneskers liv.",
  forklar: () => [
    { t: "Fram til 1700-tallet kom nesten all kraft fra muskler, vind, vann og ved. I **Storbritannia** begynte man å bruke **kull og damp** til å drive maskiner. Da kunne produksjonen vokse uten å være avhengig av årstid, elv eller antall hender.", f: F.tidslinje([[1712, "Første dampmaskin i gruvene"], [1769, "Watts forbedrede maskin"], [1830, "Jernbane for folk"], [1854, "Første norske jernbane"]]) },
    { t: "**Hvorfor der først?** Mange forhold virket sammen: kull og jern lå nær hverandre, jordbruket ga mer mat med færre folk, handel og kolonier ga kapital, råvarer og markeder, og lønningene var så høye at det lønte seg å bytte arbeidere med maskiner.", f: F.flyt(["Mer mat med færre hender", "Arbeidskraft flytter til byene", "Kapital fra handel settes inn i maskiner", "Billigere varer til større markeder"], { farger: ["gronn", "bla", "gul", "oransje"], ring: true }) },
    { t: "Hverdagen ble en annen. Klokka, ikke sola, bestemte dagen. Familien sluttet å være et arbeidslag på gården. **Barn og kvinner** fikk lavest lønn. Byene vokste så raskt at boliger, vann og kloakk ikke fulgte med.", f: FIG.i_by() },
    { t: "I **Norge** kom gjennombruddet rundt 1845, med tekstilfabrikker langs Akerselva og maskiner og fagfolk fra England. En ny bølge kom rundt 1905. Da ga **vannkraft** elektrisitet til stor industri på steder som Rjukan og Odda." },
    { t: "**Var det et gode?** På kort sikt fikk mange lange dager og trange boliger. På lang sikt steg lønn, levealder og tilgang på varer kraftig. Historikere diskuterer når framgangen nådde arbeiderne, og hva den kostet i form av kolonier og utslipp.", f: spalter([["Gevinster", "gronn", ["Billigere klær og varer", "Etter hvert høyere lønn", "Raskere reiser og nyheter"]], ["Kostnader", "rod", ["Lange, farlige arbeidsdager", "Forurensning", "Råvarer fra slavearbeid og kolonier"]]]) },
    { t: "**Pass på:** «Industrien skapte barnearbeid» er for enkelt. Barn hadde alltid arbeidet. Det nye var tempoet, fabrikkdisiplinen og at noen begynte å se det som et problem staten måtte løse." }
  ],
  H: `1769 # Watts dampmaskin # James Watt fikk patent på en mye mer effektiv dampmaskin
1830 # Liverpool til Manchester # den første moderne jernbanen mellom to byer åpnet
1845 # Tekstil ved Akerselva # de første mekaniske tekstilfabrikkene kom i gang i Christiania
1854 # Hovedbanen # den første norske jernbanen åpnet, mellom Christiania og Eidsvoll
1892 # Lov om fabrikktilsyn # Norge forbød fabrikkarbeid for barn under tolv år
1905 # Norsk Hydro # et selskap ble stiftet for å lage kunstgjødsel med vannkraft`,
  B: `1 # industrialisering # overgangen fra håndarbeid til maskiner og fabrikker # industrialiseringen
1 # urbanisering # at en større del av befolkningen bor i byer # urbaniseringen
2 # kapital # penger, maskiner og bygninger som brukes til å produsere og tjene mer # kapitalen
2 # arbeidsdeling # at hver arbeider gjør én liten del av produksjonen # arbeidsdelingen
2 # proletariat # arbeidere som bare har arbeidskraften sin å leve av # proletariatet
3 # agrar revolusjon # nye metoder i jordbruket som ga mer mat med færre arbeidere # den agrare revolusjonen|jordbruksrevolusjonen
3 # paternalisme # at en eier sørger for arbeiderne som en streng far og krever lydighet # paternalismen
4 # den andre industrielle revolusjonen # bølgen fra slutten av 1800-tallet med elektrisitet, kjemi, stål og olje # den annen industrielle revolusjon
4 # protoindustri # hjemmeproduksjon av varer for salg, organisert av kjøpmenn, før fabrikkene # forlagssystemet|proto-industri`,
  Q: `1 # I hvilket land begynte den industrielle revolusjonen? # Storbritannia # Frankrike|USA|Tyskland # Der falt kull, kapital, markeder og nye oppfinnelser sammen på 1700-tallet.
1 # Hvilken energikilde drev dampmaskinene? # Kull # Olje ~ Olje ble viktig mot slutten av 1800-tallet.|Vannkraft|Vindkraft # Kull ga konsentrert energi som kunne fraktes dit den trengtes.
1 # Hvor kom de første mekaniske tekstilfabrikkene i Christiania? # Langs Akerselva # På Rjukan|Ved Mjøsa|På Bygdøy # Fossene i Akerselva ga kraft, og byen hadde arbeidskraft.
1 # Hva var nytt med fabrikkarbeidet sammenlignet med arbeidet på gården? # Klokka og maskinen styrte tempoet # Barn deltok i arbeidet for første gang ~ Barn hadde alltid arbeidet på gårdene.|Arbeidet fulgte sola og årstidene|Alle i familien arbeidet på samme sted # Fabrikken krevde at alle møtte til fast tid og holdt maskinens fart.
2 # Se på grafen for England og Wales. Når bodde for første gang over halvparten i byer? # Rundt 1850 # Rundt 1800|Rundt 1820|Rundt 1900 # Andelen passerte 50 prosent mellom 1841 og 1851. Ingen store land hadde opplevd det før. # Finn der kurven krysser 50. # i_by
2 # Hvorfor lå mange tidlige fabrikker ved elver? # Rennende vann drev maskinene # Arbeiderne trengte bading etter arbeidet|Kull kunne bare finnes i elver|Lover krevde at fabrikker lå ved vann # Vannhjul kom før dampen, og i Norge fortsatte vannkraften å være viktigst.
2 # Hva bestemte loven fra 1892 om norske fabrikker? # At barn under tolv år ikke kunne arbeide der # At alle skulle ha seks timers arbeidsdag|At kvinner ikke fikk arbeide i fabrikk|At fabrikkene skulle eies av staten # Loven innførte også tilsyn. Slik begynte staten å regulere arbeidslivet.
2 # Hva var den nye energikilden i Norge rundt 1905? # Elektrisitet fra vannkraft # Kull fra Svalbard|Olje fra Nordsjøen|Kjernekraft fra Kjeller # Fossene kunne nå gi strøm til kjemisk og elektrisk industri, som på Rjukan, i Odda og i Sauda.
3 # Hvorfor førte bedre jordbruk til flere fabrikkarbeidere? # Færre trengtes for å dyrke maten # Bøndene ble så rike at de kjøpte fabrikker|Maskiner på gården krevde flere hender|Maten ble dårligere, så folk flyttet # Når færre kunne fø flere, ble arbeidskraft fri. Mange mistet også tilgangen til felles jord.
3 # Les gutten i spinneriet. Hvorfor er det for enkelt å si at familien ikke brydde seg? # De trengte lønnen for å klare seg # De visste ikke at han arbeidet der|Han var den eneste i byen som arbeidet|Loven påla alle barn å arbeide # Lave lønninger gjorde barnas inntekt nødvendig. Da hjalp det lite å forby arbeid uten å bedre foreldrenes kår. # Hva sier faren? # i_barn
3 # Les fabrikkeieren. Hvilket argument bruker han mot kortere arbeidstid? # At konkurransen vil koste arbeidsplasser # At arbeiderne selv ønsker lengre dager|At staten ikke har råd til tilsyn|At maskinene ikke tåler å stå stille # Argumentet om utenlandsk konkurranse har gått igjen i mange debatter om arbeidsvilkår siden. # Hva tror han skjer med bestillingene? # i_eier
3 # Hva mener vi med at industrialiseringen skapte nye klasser? # Eiere av fabrikker og lønnsarbeidere fikk ulike interesser # Skolene ble delt inn etter alder og kjønn|Adel og geistlige fikk tilbake privilegiene|Alle fikk omtrent den samme inntekten # Eierne tjente på lave lønninger og lange dager, arbeiderne på det motsatte. Dette ble grunnlag for nye bevegelser.
34 # Hva er den viktigste forskjellen på industrialiseringen i Norge rundt 1845 og rundt 1905? # Fra tekstil til kraftkrevende industri # Fra vannkraft til dampkraft|Fra utenlandsk til bare norsk kapital|Fra storby til bare Oslofjorden # I 1905 var det elektrisitet, kjemi og store utenlandske investeringer som dro. Nye byer vokste fram ved fossene.
4 # Mellom 1811 og 1816 ødela engelske tekstilarbeidere maskiner. Hva er den beste forklaringen? # De kjempet for lønn og fag de mistet # De forsto ikke hvordan maskinene virket|De var betalt av franske spioner|De var imot alle former for arbeid # Luddittene angrep særlig maskiner som ble brukt til å presse lønnen ned. Ordet «ludditt» brukes i dag om folk som er mot ny teknologi, men det treffer dårlig.
4 # Hvordan hang bomullsfabrikkene i England sammen med slaveriet i USA? # Slaver dyrket mye av råvaren # Slaver arbeidet i de engelske fabrikkene|Fabrikkene solgte bare varer til slaver|Det var ingen sammenheng etter 1776 # Fram til den amerikanske borgerkrigen kom det meste av bomullen fra plantasjer med slavearbeid. Framgang ett sted bygde på tvang et annet.
4 # Reallønnen i England sto nesten stille i flere tiår rundt 1800, men steg klart etter 1850. Hva betyr det for vurderingen? # Svaret avhenger av hvilken periode du måler # Industrialiseringen gjorde aldri noen rikere|Arbeiderne hadde det best før fabrikkene kom|Lønn sier ingenting om hvordan folk hadde det # Den første generasjonen betalte en høy pris, mens senere generasjoner fikk mer av gevinsten.
45 # Hvorfor er energibruken før og etter 1800 viktig for klimahistorien? # Bruken av fossil energi skjøt fart da # Vannkraften ble oppfunnet det året|Skogene hadde aldri vært brukt før|Klimaet hadde ikke endret seg før 1800 # Klimaet har alltid variert naturlig, men utslippene fra kull og senere olje har gjort mennesket til en drivkraft i klimaendringene.
5 # En bedriftsleder i dag sier: «Alle tidligere teknologiskifter ga flere jobber til slutt, så kunstig intelligens er ufarlig.» Hva er den beste historiske innvendingen? # «Til slutt» kunne ta flere generasjoner # Teknologi har alltid gitt færre arbeidsplasser|Historien gjentar seg alltid nøyaktig|Dampmaskinen skapte ingen nye yrker # Historien viser gevinst på lang sikt, men også store kostnader for dem som sto midt i overgangen. En analogi er ikke et bevis. # Hvem betalte prisen mens omstillingen pågikk?
5 # Hvilken problemstilling får best fram at industrialiseringen var en global prosess? # Hvordan påvirket britisk tekstil vevere i India? # Når kom den første fabrikken til Manchester?|Hvor mange tog gikk til London i 1850?|Hvem oppfant den første dampmaskinen? # Billig maskinvevd tøy og britisk tollpolitikk utkonkurrerte mange indiske vevere. Industrialisering ett sted kunne bety avindustrialisering et annet.`,
  P: `1 # Barn arbeidet også før fabrikkene kom. # Barnearbeid fantes ikke før fabrikkene kom.
1 # Byene vokste raskt under industrialiseringen. # Folk flyttet fra byene til landet under industrialiseringen.
2 # Norsk industri brukte mye vannkraft. # Norsk industri ble bygd opp på kull fra norske gruver.
2 # Den første norske jernbanen åpnet i 1854. # Den første norske jernbanen åpnet i 1905.
3 # Lønnsveksten for britiske arbeidere kom for alvor etter midten av 1800-tallet. # Britiske arbeidere ble velstående med en gang fabrikkene kom.
3 # Luddittene protesterte mot tap av lønn og faglig stilling. # Luddittene ødela maskiner fordi de ikke forsto dem.
4 # Industrialiseringen i Europa brukte råvarer fra kolonier og slavearbeid. # Industrialiseringen i Europa var uavhengig av resten av verden.
5 # Det tok lang tid før industrialiseringen preget hele Europa. # Hele Europa ble industrialisert samtidig rundt 1770.`,
  R: `23 # Sett drivkreftene i norsk industri i rekkefølge etter når de slo gjennom. # Sager og møller drevet direkte av fossen|Mekaniske spinnerier med engelske maskiner|Store kjemiske fabrikker med elektrisitet fra vannkraft|Olje- og gassvirksomhet i Nordsjøen # Før 1800, fra 1840-årene, fra rundt 1905 og fra rundt 1970.
45 # Hvordan førte industrialiseringen til arbeidervernlover? Sett leddene i rekkefølge. # Fabrikkene samler mange arbeidere på ett sted|Arbeiderne oppdager at de har felles problemer|De stifter foreninger og streiker|Politikere setter i gang undersøkelser av forholdene|Loven setter grenser for arbeidstid og barnearbeid # Fabrikken skapte både problemet og muligheten til å organisere seg mot det.`,
  Y: `234 # Industrialiseringen krevde [kapital|adelskap|statsborgerskap] til maskiner, [råvarer|grunnlover|flagg] som bomull og kull, og [markeder|klostre|laugsbrev] der varene kunne selges. # Storbritannia hadde alle tre, blant annet gjennom handel og kolonier.`,
  A: `345 # Koble endringen til følgen. # Gassbelysning i fabrikken = Arbeid også om natten|Jernbane = Ferske varer kan sendes langt|Maskinvevd tøy = Håndvevere mister inntekten|Kunstgjødsel = Større avlinger på samme jord|Trangbodde arbeiderstrøk = Sykdom sprer seg raskt`,
  M: `345 # Tenkt rapport fra en byplanlegger i 1850. Trykk på setningene som peker på årsaker, ikke bare beskriver. # Gaten er fire meter bred.|*Koleraen sprer seg fordi brønnen ligger ved siden av latrinen.|I gården bor 63 mennesker.|*Husleien er så høy at to familier må dele ett rom.|Regnvannet blir stående i bakgården. # De to setningene forklarer hvorfor noe skjer. De andre gir opplysninger som årsaksforklaringen kan bygge på.`,
  S: [
    { g: "123", sp: "Hvilken bølge av industrialiseringen hører dette til?", sp1: "Hvilken bølge hører dette til?", k: ["Den første", "Den andre"], hint: "Den første bygde på kull, damp og tekstil. Den andre på elektrisitet, stål, kjemi og olje.", t: `0 # Spinnemaskiner for bomull
0 # Dampmaskiner i kullgruver
1 # Elektrisk lys og motorer
1 # Kunstgjødsel laget av luft
0 # Hesten byttes ut med damplokomotiv
1 # Samlebånd for biler
0 # Vannhjul driver en vevsal
1 # Bensinmotoren
0 # Kanaler for frakt av kull` },
    { g: "2345", sp: "Hvem kunne ha brukt argumentet i debatten om fabrikklover på 1800-tallet?", sp1: "For eller mot en lov om kortere arbeidsdag?", k: ["For loven", "Mot loven"], t: `0 # Slitne arbeidere gjør flere feil og blir skadet. # Vern gir tryggere arbeid.
1 # Staten skal ikke blande seg i avtaler mellom frie menn. # Et vanlig liberalt argument på 1800-tallet.
0 # Barn som arbeider hele dagen, lærer aldri å lese. # Skolegang var et viktig argument.
1 # Kortere dager gjør varene dyrere enn i utlandet. # Konkurranse ble ofte brukt mot loven.
0 # Den som må velge mellom sult og tretten timer, er ikke fri. # Friheten til å avtale er ikke lik for begge parter.
1 # Familiene mister inntekten barna tjener. # Mange fattige familier var avhengige av den.
0 # Syke arbeidere koster samfunnet mer enn lange dager gir. # Et argument om samfunnets nytte.
1 # Ledige timer fører bare til drikking. # Moralske argumenter ble brukt mot arbeiderne.` }
  ],
  rask: `Drev dampmaskinen # kull # olje|vind|uran|gass
Flere bor i byer # urbanisering # migrasjon|isolering|nasjonalisme
Startet i # Storbritannia # Tyskland|Frankrike|Norge|Russland
Første norske jernbane # 1854 # 1814|1905|1830|1892
Norske spinnerier fra ca. # 1845 # 1769|1905|1814|1880
Forbedret dampmaskinen # James Watt # Adam Smith|Karl Marx|Sam Eyde
Hver gjør en liten del # arbeidsdeling # kapital|streik|eksport
Norsk Hydro stiftet # 1905 # 1854|1892|1845|1969`
});

/* ============================== UTVANDRINGEN ============================== */
FIG.u_brev1 = () => kilde("Her er ingen som må ta av seg hatten for noen. Jorda er god og flat, og vi har alt fire kyr. Kom når dere kan, så hjelper vi dere i gang.", "brev", TENKT + "nybygger i Minnesota", "1871");
FIG.u_brev2 = () => kilde("Jeg skriver sjeldnere, for det er lite godt å melde. Gresshoppene tok hveten to år på rad, og vi har begravd den yngste. Si til Lars at han bør vente.", "brev", TENKT + "kvinne i Dakota", "1876");
FIG.u_folk = () => F.utvikling([[1801, 0.88], [1825, 1.05], [1845, 1.33], [1865, 1.7], [1890, 2], [1900, 2.24]], { enhet: "millioner", navn: "Folketall i Norge" });
hist({
  id: "sf13-utvandring", navn: "Utvandringen fra Norge", ikon: "🚢", om: "Hvorfor rundt 800 000 dro, og hva som møtte dem.",
  forklar: () => [
    { t: "Sommeren 1825 seilte **Restauration** fra Stavanger med et lite følge, mange av dem kvekere som ønsket religiøs frihet. Fram til 1930-årene reiste rundt **800 000** nordmenn til Amerika. Målt mot folketallet var det bare Irland som mistet flere.", f: F.tidslinje([[1825, "Restauration"], [1862, "Gratis jord i USA"], [1882, "Toppåret"], [1924, "Strengere regler i USA"]], { perioder: [[1866, 1873, "Første bølge", "bla"], [1879, 1893, "Andre", "gronn"], [1900, 1914, "Tredje", "oransje"]] }) },
    { t: "Forklaringene deles i **skyvefaktorer** (det som dyttet folk ut) og **trekkfaktorer** (det som lokket). Folketallet vokste raskt på 1800-tallet, men jorda gjorde ikke det. Samtidig tilbød USA jord nesten gratis fra 1862.", f: spalter([["Skyv i Norge", "rod", ["For lite jord til alle", "Dårlige år og gjeld", "Husmenn uten framtid"]], ["Trekk i USA", "gronn", ["Jord etter fem års dyrking", "Høyere lønn", "Mindre standsforskjell"]]]) },
    { t: "Men sult og jord forklarer ikke alt. De fattigste hadde ikke råd til billetten. **Dampskip** gjorde reisen raskere og tryggere, og **amerikabrev** og ferdigbetalte billetter fra slektninger skapte **kjedemigrasjon**. Én reiste, og flere kom etter.", f: F.flyt(["En fra bygda reiser", "Brev og billetter kommer hjem", "Flere tør å reise", "En ny koloni av sambygdinger vokser fram"], { ring: true }) },
    { t: "**Kulturmøtene** gikk i flere retninger. Nybyggerne laget norske kirker, aviser og foreninger, og barna deres ble gradvis amerikanske. Men den «ledige» jorda var ikke tom. Den var tatt fra **urfolk**, blant andre dakotaene, gjennom brutte avtaler, krig og tvangsflytting." },
    { t: "**Hjemme** fikk utvandringen også følger: mindre press på jorda, høyere lønn for dem som ble, penger og nye ideer fra dem som skrev eller kom tilbake. Kanskje hver fjerde av de senere utvandrerne vendte hjem." },
    { t: "**Pass på:** «De reiste fordi de var fattige» er bare en del av svaret. Spør hvorfor noen dro og andre ble, hvorfor det skjedde i bølger, og hvem fortellingen om de driftige nybyggerne utelater." }
  ],
  H: `1825 # Restauration # den første gruppen norske utvandrere seilte fra Stavanger
1862 # Homestead Act # USA lovet jord til den som bosatte seg og dyrket den i fem år
1882 # Toppåret # nesten 29 000 nordmenn utvandret på ett år
1893 # Krise i USA # økonomisk nedgang i USA bremset utvandringen
1924 # Kvoter i USA # USA begrenset innvandringen med strenge kvoter`,
  B: `1 # emigrasjon # å flytte ut av et land for å bosette seg i et annet # utvandring|emigrasjonen
1 # skyvefaktor # forhold hjemme som får folk til å dra # skyvefaktorer|push-faktor
1 # trekkfaktor # forhold et annet sted som frister folk til å komme # trekkfaktorer|pull-faktor
2 # kjedemigrasjon # at de som har reist, drar med seg slekt og sambygdinger etter seg # kjedemigrasjonen|kjedeinnvandring
2 # husmann # person som leide en liten plass og betalte med arbeid på gården # husmannen|husmenn
3 # Homestead Act # den amerikanske loven fra 1862 som ga jord til nybyggere # homesteadloven|homestead-loven
3 # remigrasjon # at utvandrere flytter tilbake til hjemlandet # tilbakevandring|remigrasjonen
4 # integrering # at innvandrere blir del av samfunnet og beholder noe av sin egen kultur # integreringen|integrasjon`,
  Q: `1 # Hvor reiste de fleste norske utvandrerne på 1800-tallet? # Til USA # Til Australia|Til Sør-Afrika|Til Tyskland # De fleste slo seg ned i Midtvesten, i stater som Minnesota, Wisconsin og Nord-Dakota.
1 # Hva kalles forhold hjemme som får folk til å dra? # Skyvefaktorer # Trekkfaktorer ~ Det er det som lokker i det nye landet.|Kvotefaktorer|Kulturfaktorer # Jordmangel, gjeld og få muligheter er typiske eksempler.
1 # Hva het skuta som førte den første gruppen fra Stavanger i 1825? # Restauration # Titanic|Fram|Gjøa # Seilasen tok 14 uker og regnes som starten på den organiserte utvandringen.
1 # Hva lovet Homestead Act i USA fra 1862? # Jord til den som dyrket den i fem år # Gratis båtbillett til alle fra Europa|Statsborgerskap fra første dag|Fast arbeid i en fabrikk # Loven ble en sterk trekkfaktor for bønder og husmenn uten egen jord.
2 # Se på grafen over folketallet i Norge. Hvordan kan den forklare utvandring? # Flere skulle dele den samme jorda # Færre ble født, så landet ble tomt|Folketallet falt når mange reiste|Folketallet sto stille i hele perioden # Folketallet mer enn doblet seg på hundre år, selv om så mange reiste. Presset på jord og arbeid økte. # Sammenlign 1801 med 1900. # u_folk
2 # Hvilken gruppe reiste sjelden, selv om de hadde mest å vinne? # De aller fattigste # Yngre sønner på gårdene|Husmenn med litt sparepenger|Tjenestejenter med slekt i USA # Billett og startkapital kostet. Mange av de fattigste kunne bare reise hvis noen i Amerika betalte.
2 # Hvordan påvirket dampskipene utvandringen? # Reisen ble raskere, tryggere og mer regelmessig # Billettene ble så dyre at færre reiste|Reisen tok lengre tid enn med seilskip|De gikk bare til Sør-Amerika # En ferd som hadde tatt to til tre måneder, tok nå rundt to uker eller mindre.
2 # Hva kalles det når én families reise fører til at naboer og slekt følger etter? # Kjedemigrasjon # Remigrasjon|Folkevandring|Tvangsflytting # Brev, billetter og hjelp det første året gjorde risikoen mindre for de neste.
3 # Les brevet fra Minnesota. Hvilken trekkfaktor er ikke økonomisk? # Mindre standsforskjell # God og flat jord|Fire kyr på båsen|Hjelp til å komme i gang # «Ingen må ta av seg hatten» handler om verdighet og likhet. Slike grunner er lette å overse. # Hva sier setningen om hatten? # u_brev1
3 # Les brevet fra Dakota. Hva gjør kilden særlig verdifull? # Den viser det mange lot være å skrive # Den beviser at de fleste mislyktes|Den er skrevet av en kvinne som ble rik|Den oppfordrer slektninger til å komme # Avsenderen sier selv at hun skriver sjeldnere når det går dårlig. Det tyder på at bevarte brev kan gi et for lyst bilde. # Hva sier hun om hvor ofte hun skriver? # u_brev2
3 # Hvorfor gikk utvandringen i bølger? # Den fulgte gode og dårlige tider på begge sider av havet # Den ble bestemt av kongen i Sverige hvert tiende år|Den fulgte bare avlingene i Norge fra år til år|Den stanset hver gang det var stortingsvalg # Når USA hadde krise, som etter 1893, reiste færre, selv om tidene hjemme ikke var bedre.
3 # Hva er den viktigste kritikken av uttrykket «ledig jord» i Midtvesten? # Det bodde urfolk der som ble presset bort # Jorda var for dårlig til å dyrkes av noen|Jorda var eid av norske rederier|Jorda var forbudt område for nybyggere # Avtaler med blant andre dakotaene ble brutt, og folk ble tvangsflyttet før nybyggere fikk skjøte på jorda.
34 # Hvordan kunne utvandringen bedre kårene for dem som ble igjen i Norge? # Mangel på arbeidskraft ga høyere lønn # Alle som ble, arvet en gård fra dem som dro|Staten betalte en sum for hver som reiste|Maten kom gratis fra Amerika # Husmenn og tjenere fikk et bedre utgangspunkt når arbeidskraften ble knapp. Penger fra utlandet hjalp også.
4 # Avisene i bygda advarte mot «amerikafeberen». Hvem hadde størst interesse av å holde folk hjemme? # Storbønder som trengte billig arbeidskraft # Rederier som solgte billetter til USA|Agenter som fikk betalt per utvandrer|Slektninger som bodde i Minnesota # Kildens tendens henger sammen med hvem som tapte eller tjente på utvandringen. Rederier og agenter ønsket det motsatte.
4 # Under første verdenskrig ble mange norskamerikanske aviser og gudstjenester lagt om til engelsk. Hva er den beste forklaringen? # Press om å vise lojalitet til USA # Alle hadde glemt norsk før 1914|Norge var i krig mot USA|Kirkene fikk forbud mot å synge # Mistanken mot det «fremmede» økte i krigen. Press utenfra virket sammen med at barna alt snakket engelsk.
45 # Norske innvandrere i USA ble kritisert for å klumpe seg sammen og holde på sitt eget språk. Hva kan sammenligningen med vår tid brukes til? # Å se at slike mønstre er vanlige når folk flytter # Å bevise at alle innvandringer er helt like|Å vise at norske innvandrere aldri ble en del av USA|Å avgjøre hva slags innvandringspolitikk som er rett # En historisk sammenligning kan gi perspektiv, men må også vise forskjellene, som lover, arbeidsmarked og størrelse. Politiske valg må begrunnes på egen hånd.
5 # Hvilken forklaring dekker best hvorfor én nabofamilie reiste og den andre ble? # Slekt i USA som kunne betale og ta imot # Folketallet i Norge økte på 1800-tallet|Jorda i Minnesota var fruktbar|Dampskip hadde overtatt for seilskip # De tre andre forholdene var like for begge familiene. Skal vi forklare en forskjell, må vi finne noe som var ulikt. # Hva kan ha vært ulikt for to naboer?
5 # En utstilling om utvandrerne heter «De erobret villmarken». Hvilken tittel gir et riktigere bilde? # «Nybyggere på annet folks land» # «Heltene som temmet det tomme landet»|«Et folk uten historie møter framtiden»|«Hvordan Norge ga USA sin første jord» # Ordet «villmark» skjuler at det bodde mennesker der. En tittel er også historiebruk.`,
  P: `1 # Utvandringen til Amerika begynte i det små i 1825. # Utvandringen til Amerika begynte etter 1905.
1 # Jordmangel i Norge var en skyvefaktor. # Jordmangel i Norge var en trekkfaktor.
2 # Mange reiste på billetter betalt av slektninger. # Den norske staten betalte billetten for de fleste.
2 # De aller fattigste hadde ofte ikke råd til å reise. # Det var bare de aller fattigste som reiste.
3 # En del av utvandrerne kom tilbake til Norge. # Ingen utvandrere kom noen gang tilbake.
3 # Nybyggernes jord var ofte tatt fra urfolk. # Nybyggernes jord hadde aldri vært i bruk.
4 # Økonomisk krise i USA gjorde at færre utvandret. # Utvandringen fortsatte like sterkt under kriser i USA.
5 # Bevarte brev kan gi et for positivt bilde av livet i USA. # Bevarte brev gir et helt dekkende bilde av livet i USA.`,
  R: `234 # Sett leddene i kjedemigrasjonen i en logisk rekkefølge. # En eldste datter får plass som hushjelp i Chicago|Hun sender hjem en ferdig betalt billett|Broren reiser og får arbeid gjennom henne|De to sparer sammen til reise for foreldrene|Naboene hører om det og begynner å planlegge # Hver reise gjør den neste lettere: penger, informasjon og noen som tar imot.`,
  A: `345 # Koble gruppen til den mest typiske grunnen til å reise i 1880. # Yngre sønn på gård = Broren arver jorda|Tjenestejente = Bedre lønn som hushjelp i byen|Religiøs utbryter = Ønsker å møtes fritt|Seilskipssjømann = Får langt høyere hyre på amerikanske skip|Husmannsfamilie = Drømmen om å eie egen jord`,
  Y: `23 # USA vedtok i 1862 en lov som ga jord til nybyggere. Den var en [trekkfaktor|skyvefaktor|remigrasjon]. At folketallet i Norge vokste raskere enn jorda, var en [skyvefaktor|trekkfaktor|kvote]. # Skyv finnes der man er, trekk finnes der man vil.
45 # Barn av innvandrerne gikk på engelskspråklig skole og ble gradvis mer [amerikanske|danske|fremmede]. At foreldrene beholdt norsk kirke og avis, viser at [integrering|remigrasjon|deportasjon] kan ta flere generasjoner. # Ofte snakket den første generasjonen norsk, den andre begge språk og den tredje mest engelsk.`,
  S: [
    { g: "123", sp: "Er dette en skyvefaktor eller en trekkfaktor?", sp1: "Skyvefaktor eller trekkfaktor?", k: ["Skyvefaktor", "Trekkfaktor"], hint: "Skyv ligger i hjemlandet. Trekk ligger i landet man reiser til.", t: `0 # Gården kan ikke deles på seks søsken
1 # Billig jord på prærien
0 # Sildefisket slår feil flere år på rad
1 # Høyere dagslønn for tømmermenn
0 # Gjeld etter to dårlige avlinger
1 # Onkelen skriver at det er arbeid å få
0 # Husmannskontrakten kan sies opp
1 # Ingen statskirke som bestemmer hvordan man skal tro
0 # Seilskipsfarten går dårlig langs Sørlandet` },
    { g: "45", sp: "Hvem sitt perspektiv får vi?", sp1: "Hvem sitt perspektiv er dette?", k: ["Utvandreren", "De som ble igjen", "Urfolk i Midtvesten"], t: `0 # «Vi fikk skjøte på jorda i går. Nå er den vår.»
0 # «Barna svarer på engelsk når jeg snakker norsk.»
0 # «Havet var urolig i atten dager.»
1 # «Halve klassen er borte siden i fjor.»
1 # «Billetten kom i posten, men mor vil ikke dra.»
1 # «Nå må gårdbrukeren gi bedre lønn for å få folk.»
2 # «Avtalen lovet oss mat og vern. Ingen av delene kom.»
2 # «Der de pløyer nå, ligger forfedrene våre.»
2 # «Vi ble flyttet vestover med soldater på begge sider.»` }
  ],
  X: [["123", .9, stedK("norge", ["Stavanger", "Bergen", "Trondheim", "Oslo", "Kristiansand"], [["Stavanger", "Trykk på byen som skuta Restauration seilte fra i 1825.", "Restauration seilte fra Stavanger sommeren 1825. Byen regnes som startstedet for den organiserte utvandringen."], ["Oslo", "Trykk på byen som het Christiania, der mange utvandrere gikk om bord i dampskip.", "Christiania, i dag Oslo, var en av de største utvandringshavnene."]], { utsnitt: [57.8, 4, 64.5, 14] })]],
  rask: `Første utvandrerskute # 1825 # 1814|1862|1882|1905
Toppåret # 1882 # 1825|1905|1862|1924
Jordlov i USA # 1862 # 1776|1882|1924|1825
Lokker i nytt land # trekkfaktor # skyvefaktor|kvote|remigrasjon
Dytter folk ut # skyvefaktor # trekkfaktor|kvote|jordlov
Flytter hjem igjen # remigrasjon # emigrasjon|integrering|kolonisering
Slekt følger etter # kjedemigrasjon # flukt|kolonisering|pendling`
});

/* ============================== IMPERIALISMEN ============================== */
FIG.m_afr = () => F.kart("afrika", { farg: { ET: "gronn", LR: "gronn" }, navn: ["ET", "LR"], alt: "Kart over Afrika der Etiopia og Liberia er farget" });
FIG.m_tale = () => kilde("Vi har plikt til å bringe lys til folk som lever i mørke. Når de får lære å arbeide ordentlig, vil både de og våre fabrikker ha nytte av det.", "Fra en tale", TENKT + "medlem av et kolonialt selskap", "1885");
FIG.m_konge = () => kilde("Dere kom med en avtale på et språk jeg ikke leser, og dere fortalte ikke at jeg ga bort landet. En konge kan ikke gi bort det folket hans lever av.", "brev", TENKT + "vestafrikansk hersker til en guvernør", "1889");
FIG.m_kongo = () => F.flyt(["Kongen krever gummi", "Landsbyer får faste kvoter", "Menn tvinges bort fra jordbruket", "Sult, flukt og fall i folketallet"], { farger: ["gul", "oransje", "rod", "graa"] });
hist({
  id: "sf13-imperialisme", navn: "Imperialismen", ikon: "🗺️", om: "Hvorfor Europa la under seg verden, og hva det gjorde med dem som bodde der.",
  forklar: () => [
    { t: "Europeere hadde hatt kolonier siden 1500-tallet. Men mellom rundt 1870 og 1914 gikk det mye raskere. I 1914 kontrollerte europeiske stater nesten hele **Afrika**. Bare Etiopia og Liberia var selvstendige.", f: FIG.m_afr() },
    { t: "**Årsakene** virket sammen. *Økonomi*: råvarer, markeder og steder å investere. *Politikk*: prestisje og frykt for at rivalene skulle komme først. *Ideologi*: rasetenkning og tanken om en «siviliserende» oppgave. *Teknologi*: dampskip, telegraf, kinin mot malaria og maskingevær gjorde det mulig.", f: spalter([["Hvorfor ville de?", "rod", ["Råvarer og markeder", "Prestisje og rivalisering", "Tro på egen overlegenhet"]], ["Hvorfor kunne de?", "bla", ["Dampskip og jernbane", "Medisin", "Våpen"]]]) },
    { t: "På **Berlinkonferansen** i 1884–85 ble stormaktene enige om regler for å ta land i Afrika. Fjorten stater deltok, også Sverige-Norge. Ingen afrikanske ledere var invitert. Mange av grensene ble trukket uten hensyn til folk, språk og handelsveier." },
    { t: "**Følgene** var ulike, men fellestrekk går igjen: Folk mistet jord og selvstyre, økonomien ble lagt om til eksport, og et rasehierarki avgjorde rettigheter. I **Kongo**, som var den belgiske kongens personlige koloni, førte tvangsarbeid for gummi til at svært mange mistet livet. Anslagene er svært ulike, for ingen telte folket den gangen.", f: FIG.m_kongo() },
    { t: "Koloniserte folk var ikke bare ofre. De forhandlet, tilpasset seg, protesterte og gjorde motstand. **Etiopia** slo en italiensk hær ved Adwa i 1896. I India reiste soldater og fyrster seg i 1857. Utdannede eliter brukte europeiske ideer om frihet mot kolonimakten.", f: F.tidslinje([[1857, "Opprør i India"], [1885, "Afrika deles"], [1896, "Etiopia seirer ved Adwa"], [1908, "Kongo tas fra kongen"]]) },
    { t: "**Pass på:** «De fikk jo jernbaner og skoler» er et svakt argument uten kildearbeid. Spør hvem som bygde dem, hvem som betalte, hvor de gikk, og hvem de var laget for." }
  ],
  H: `1839 # Første opiumskrig # Storbritannia gikk til krig mot Kina for å få selge opium og andre varer
1857 # Opprøret i India # indiske soldater og fyrster gjorde opprør mot britisk styre
1869 # Suezkanalen # kanalen mellom Middelhavet og Rødehavet åpnet
1885 # Berlinkonferansen slutter # europeiske stater ble enige om regler for å dele Afrika
1896 # Slaget ved Adwa # Etiopia slo den italienske hæren
1904 # Folkemord i Namibia # tyske styrker begynte et folkemord på hereroer og namaer i dagens Namibia
1908 # Kongo overtas # den belgiske staten overtok Kongo fra kong Leopold 2.`,
  B: `1 # imperialisme # at en stat utvider makten sin over andre land og folk # imperialismen
1 # koloni # område som styres av et annet land # kolonien|kolonier
2 # siviliseringsoppdraget # tanken om at europeere hadde plikt til å «utvikle» andre folk # siviliseringsoppdrag
2 # protektorat # område som beholder sin egen hersker, men der en stormakt bestemmer det viktigste # protektoratet|protektorater
2 # sosialdarwinisme # misbruk av ideen om naturlig utvalg til å rettferdiggjøre at «sterke» folk hersker # sosialdarwinismen
3 # indirekte styre # å styre en koloni gjennom lokale ledere # =
3 # råvareøkonomi # økonomi som er avhengig av å eksportere noen få råvarer # råvareøkonomien
4 # uformelt imperium # å kontrollere et land gjennom handel, lån og trusler uten å gjøre det til koloni # =`,
  Q: `1 # Hvilke to afrikanske land var selvstendige i 1914? # Etiopia og Liberia # Egypt og Sør-Afrika|Nigeria og Ghana|Kongo og Kenya # Etiopia slo Italia i 1896. Liberia ble grunnlagt på 1800-tallet som et hjem for frigitte slaver fra USA.
1 # Hva ble bestemt på Berlinkonferansen i 1884–85? # Regler for å ta kolonier i Afrika # At slaveriet i USA skulle avskaffes|At Tyskland skulle samles til ett rike|At alle kolonier skulle bli fri # Stormaktene ville unngå krig med hverandre mens de delte kontinentet.
1 # Hvem ble ikke invitert til Berlinkonferansen? # Afrikanske ledere # Kong Leopolds utsendinger|Britiske diplomater|Representanter for Sverige-Norge # Fjorten stater deltok. Ingen av dem som bodde i områdene, fikk være med.
1 # Hva var en viktig økonomisk grunn til å skaffe kolonier? # Råvarer til industrien # Mangel på folk i Europa|Ønsket om høyere lønn i Afrika|Behov for flere skoler hjemme # Gummi, bomull, palmeolje og mineraler var ettertraktet, og koloniene var også markeder.
2 # Hva gjorde det mulig å erobre det indre av Afrika sent på 1800-tallet? # Kinin, dampbåter og nye våpen # Fly og radio|Seilskip og musketter|Satellitter og kart # Malaria hadde lenge holdt europeere ved kysten. Medisin og teknologi endret styrkeforholdet.
2 # Hvem styrte Kongo som sin personlige eiendom fram til 1908? # Kong Leopold 2. av Belgia # Dronning Victoria|Keiser Wilhelm 2.|Keiser Menelik 2. ~ Han ledet Etiopia. # Etter internasjonal kritikk av overgrepene måtte han gi fra seg Kongo til den belgiske staten.
2 # Hva skjedde ved Adwa i 1896? # Etiopia slo en italiensk hær # Italia erobret hele Etiopia|Frankrike og Storbritannia inngikk fred|Tyskland mistet koloniene sine # Seieren sikret Etiopias selvstendighet og ble et symbol for antikoloniale bevegelser.
2 # Hva betyr indirekte styre? # Kolonimakten styrer gjennom lokale ledere # Kolonien velger sitt eget parlament|To stormakter deler på den samme kolonien|Kolonien styres av et privat selskap # Storbritannia brukte ofte denne formen fordi den var billig. Den kunne gjøre lokale ledere mer avhengige av kolonimakten enn av folket.
3 # Les talen. Hvilke to begrunnelser gir taleren? # Moralsk plikt og økonomisk nytte # Rettferdighet og full likestilling|Hevn og militær forsvarsplikt|Forskning og vern av naturen # «Bringe lys» er siviliseringsoppdraget. «Våre fabrikker» viser den økonomiske interessen. # Hvem har nytte av det, ifølge taleren? # m_tale
3 # Les brevet fra herskeren. Hva er innvendingen hans? # Avtalen bygger på bedrag # Avtalen ga ham for lite betaling|Avtalen burde vært underskrevet i Berlin|Avtalen gjelder bare for hans egen familie # Mange avtaler ble inngått uten at begge parter forsto det samme. De ble likevel brukt som bevis på eiendom. # Hva ble han ikke fortalt? # m_konge
3 # Hva er hovedpoenget med årsakskjeden om Kongo? # Tvang ødela også matproduksjonen # Gummi ga landsbyene stor rikdom|Folk flyttet frivillig til plantasjene|Sulten kom før kongen krevde gummi # Overgrepene rammet på flere måter: vold, sult, sykdom og flukt. Derfor er det vanskelig å tallfeste hvor mange som mistet livet, men det var svært mange. # Hva skjedde da mennene ble tatt fra jordbruket? # m_kongo
3 # Hvorfor er rette grenser på kartet over Afrika et spor etter kolonitiden? # De ble trukket av stormakter på et kart # De følger elver og fjellkjeder nøyaktig|De ble bestemt ved folkeavstemninger|De ble tegnet av FN etter 1945 # Grensene fulgte ofte lengde- og breddegrader. Folkegrupper ble delt, og grupper med lite felles ble satt sammen.
34 # Hva gjorde rasetenkningen med måten kolonimakter styrte på? # Den ga ulike rettigheter etter gruppe # Den gjorde alle innbyggere til likestilte borgere|Den førte til at kolonier ble oppgitt raskt|Den hindret kolonimaktene i å bruke tvang # Idealer om frihet og likhet ble holdt utenfor koloniene ved å hevde at folk der ikke var «modne».
4 # Kina ble aldri en koloni, men måtte åpne havner og avstå Hongkong etter opiumskrigene. Hva kaller historikere en slik påvirkning? # Uformelt imperium # Indirekte styre ~ Da er området en koloni, men styrt gjennom lokale ledere.|Folkesuverenitet|Avkolonisering # Stormaktene styrte handel og toll med trusler og ujevne avtaler, uten å overta styret av hele landet.
4 # Tyskland erkjente i 2021 at drapene på hereroer og namaer fra 1904 til 1908 var folkemord. Hvorfor var flere etterkommere likevel kritiske? # De mente at de ikke var godt nok involvert # De mente at hendelsen aldri hadde funnet sted|De ønsket å bli en tysk koloni igjen|De mente at erkjennelsen kom altfor tidlig # Avtalen ble gjort mellom statene. Forsoning handler også om hvem som får sitte ved bordet.
4 # Hvordan var nordmenn en del av kolonihistorien, selv om Norge ikke hadde kolonier i Afrika? # Som sjøfolk, misjonærer og ansatte i kolonier # De styrte Kongo sammen med Belgia i tjue år|De nektet å handle med alle kolonimakter|De var ikke berørt av kolonialismen på noen måte # Skandinaver arbeidet blant annet på båtene i Kongo, og norske skip fraktet varer. Dansk-norske skip hadde tidligere også fraktet slaver.
45 # Hvorfor er jernbaner et dårlig bevis alene for at kolonistyret var til nytte for befolkningen? # De gikk ofte rett fra gruve til havn # Det ble aldri bygd jernbaner i koloniene|Jernbaner er uten verdi for økonomien|De ble alltid betalt av kolonimakten # Linjene ble lagt for å få råvarer ut, ofte bygd med tvangsarbeid. Et argument om nytte må undersøke hvem som fikk den.
5 # En økonom forklarer imperialismen med jakt på profitt. En annen historiker viser at mange kolonier gikk med tap for staten. Hvordan kan begge ha rett? # Private kunne tjene mens staten betalte # Ingen av dem har brukt pålitelige kilder|Profitt er det samme som prestisje|Koloniene fantes bare på kartet # Selskaper og enkeltpersoner kunne tjene store penger, mens skattebetalerne dekket hær og administrasjon. Spørsmålet «lønte det seg?» trenger et «for hvem?». # Hvem tjente, og hvem dekket utgiftene?
5 # Hva er den viktigste grunnen til å være varsom med å forklare alle problemer i afrikanske land i dag med kolonitiden? # Også valg og forhold etter selvstendigheten spiller inn # Kolonitiden hadde ingen langvarige følger|Kolonitiden varte bare i noen få måneder|Alle afrikanske land har den samme historien # Kolonitiden har satt dype spor, men 54 land har hatt ulike ledere, ressurser og konflikter siden. God historie veier flere årsaker.`,
  P: `1 # Ingen afrikanske ledere var med på Berlinkonferansen. # Afrikanske konger ledet Berlinkonferansen.
1 # Etiopia forble selvstendig på slutten av 1800-tallet. # Hele Afrika var kolonier i 1914.
2 # Medisin og våpen gjorde det lettere å erobre Afrika. # Europeere hadde kontroll over det indre av Afrika siden 1500-tallet.
2 # Kong Leopold 2. styrte Kongo som sin egen eiendom. # Kongo ble styrt av et folkevalgt parlament.
3 # Koloniserte folk gjorde motstand på mange måter. # Koloniserte folk godtok styret uten protester.
3 # Rasetenkning ble brukt til å rettferdiggjøre ulikhet. # Koloniene ga alle innbyggere de samme rettighetene.
4 # Et land kan bli styrt utenfra uten formelt å være en koloni. # Bare formelle kolonier ble påvirket av imperialismen.
5 # Hvem som tjente på koloniene, varierte mellom stat, selskaper og enkeltpersoner. # Alle innbyggere i kolonimaktene ble rike av koloniene.`,
  A: `234 # Koble kolonien til makten som styrte den rundt 1914. # India = Storbritannia|Algerie = Frankrike|Kongo = Belgia|Angola = Portugal|Libya = Italia|Indonesia = Nederland
345 # Koble begrunnelsen til typen motiv. # «Fabrikkene trenger gummi.» = Økonomisk|«Vi må komme før franskmennene.» = Politisk|«De trenger vår tro for å bli frelst.» = Religiøst|«Vår rase er født til å lede.» = Rasistisk|«Havnen kan forsyne krigsskipene.» = Strategisk`,
  R: `345 # Hvordan ble et område i Vest-Afrika en koloni? Sett leddene i en typisk rekkefølge. # Handelsmenn etablerer en stasjon ved kysten|Et selskap får lokale ledere til å sette merket sitt på avtaler|Staten viser avtalene til de andre stormaktene|Soldater slår ned motstand i innlandet|En guvernør innfører skatt som må betales i penger # Skatten tvang folk til å ta lønnsarbeid eller dyrke varer for eksport.`,
  Y: `34 # Ideen om en «siviliserende» oppgave var en [ideologisk|teknologisk|geografisk] begrunnelse. Behovet for råvarer var en [økonomisk|religiøs|vitenskapelig] årsak. Kinin og maskingevær var [forutsetninger|motargumenter|følger] som gjorde erobringen mulig. # Skill mellom hvorfor de ville og hvorfor de kunne.`,
  M: `345 # Tenkt årsrapport fra en guvernør i 1902. Trykk på setningene som uten å ville det viser motstand fra befolkningen. # Kaffeavlingen var god.|*Tre landsbyer var tomme da skatteoppkreveren kom.|Ny kai er under bygging.|*Vi har økt vaktholdet langs jernbanen etter gjentatte skader.|Guvernøren har vært syk i mars.|*Arbeiderne forsvinner om natten, trolig av latskap. # Flukt, skader på jernbanen og folk som forlater arbeidet, er tegn på motstand, selv om guvernøren forklarer det annerledes. Dette er å lese kilden mot hårene.`,
  S: [
    { g: "123", sp: "Hva slags årsak til imperialismen er dette?", sp1: "Hva slags årsak er dette?", k: ["Økonomisk", "Politisk", "Ideologisk"], t: `0 # Behov for bomull og gummi
0 # Nye markeder for ferdigvarer
0 # Banker som vil investere
1 # Frykt for at rivalen kommer først
1 # Ønske om å bli regnet som stormakt
1 # Baser langs viktige sjøveier
2 # Troen på et siviliseringsoppdrag
2 # Sosialdarwinisme
2 # Tanker om «høyere» og «lavere» raser` },
    { g: "345", sp: "Hvilken type følge av koloniseringen er dette?", sp1: "Hvilken type følge er dette?", k: ["Økonomisk", "Politisk", "Kulturell"], t: `0 # Jord legges om til én eksportvare # Landet blir sårbart når prisen faller.
0 # Skatt må betales i penger # Folk tvinges ut i lønnsarbeid.
0 # Lokale vevere utkonkurreres # Importen tar over markedet.
1 # Grenser trekkes gjennom folkegrupper # Det påvirker stater den dag i dag.
1 # Lokale ledere byttes ut med lydige # Makten får et nytt grunnlag.
1 # Politiske møter forbys # Folk nektes medbestemmelse.
2 # Skolen underviser bare på kolonimaktens språk # Lokale språk mister status.
2 # Hellige gjenstander sendes til museer i Europa # Kulturarv flyttes ut av landet.
2 # Nye trosretninger spres av misjonærer # Religionen endrer seg.` }
  ],
  X: [["2345", 1.4, landK("afrika", [["ET", "Hvilket land slo Italia ved Adwa i 1896?", "Etiopia ligger på Afrikas horn og forble selvstendig."], ["CD", "Hvilket land var kong Leopold 2. sin personlige koloni?", "Det heter i dag Den demokratiske republikken Kongo."], ["NA", "Hvor gjennomførte tyske styrker folkemordet på hereroer og namaer fra 1904?", "Området het Tysk Sørvest-Afrika og heter i dag Namibia."], ["LR", "Hvilket selvstendig land ble grunnlagt for frigitte slaver fra USA?", "Liberia ligger i Vest-Afrika og ble selvstendig i 1847."], ["DZ", "Hvilken fransk koloni fikk hundretusener av europeiske nybyggere?", "Algerie ble erobret fra 1830 og regnet som en del av Frankrike."], ["EG", "I hvilket land ligger Suezkanalen, som åpnet i 1869?", "Kanalen gjorde sjøveien fra Europa til India mye kortere. Britene tok kontroll over Egypt i 1882."]])]],
  rask: `Afrika deles med regler # Berlin # Paris|London|Wien|Roma
Etiopia vant ved # Adwa # Suez|Waterloo|Fashoda|Dakar
Styrte Kongo selv # Leopold 2. # Victoria|Wilhelm 2.|Menelik 2.
India tilhørte # Storbritannia # Frankrike|Portugal|Tyskland
Algerie tilhørte # Frankrike # Italia|Belgia|Portugal|Spania
Angola tilhørte # Portugal # Spania|Belgia|Frankrike|Italia
Åpnet i 1869 # Suezkanalen # Panamakanalen|Hovedbanen|Eiffeltårnet
Medisin mot malaria # kinin # penicillin|morfin|aspirin`
});

/* ============================== ARBEIDERBEVEGELSE OG KVINNESAK ============================== */
FIG.w_thrane = () => kilde("Vi ber om at brød skal bli billigere, at skolene skal bli bedre, at loven skal være lik for alle, og at enhver voksen mann skal ha stemmerett.", "brev", TENKT + "underskrift fra en arbeiderforening", "1850");
FIG.w_mot = () => kilde("Kvinnens rike er hjemmet. Trekkes hun inn i politikkens strid, taper familien sitt midtpunkt, og hun selv sin verdighet.", "avis", TENKT + "innlegg mot kvinnestemmerett", "1890");
FIG.w_for = () => kilde("Vi betaler skatt, vi følger lovene, og vi oppdrar landets borgere. Bare når lovene skal lages, er vi plutselig for svake til å tenke.", "avis", TENKT + "innlegg for kvinnestemmerett", "1890");
FIG.w_trapp = () => F.tabell([["År", "Hvem fikk stemme?"], ["1898", "Alle menn over 25 år"], ["1901", "Noen kvinner, kommunevalg"], ["1907", "Noen kvinner, stortingsvalg"], ["1910", "Alle kvinner, kommunevalg"], ["1913", "Alle kvinner, stortingsvalg"]]);
hist({
  id: "sf13-arbeider", navn: "Arbeiderbevegelse og kvinnesak", ikon: "✊", om: "Hvordan folk uten makt organiserte seg og utvidet demokratiet.",
  forklar: () => [
    { t: "På 1800-tallet hadde de fleste nordmenn verken stemmerett eller vern i arbeidslivet. To bevegelser endret det: **arbeiderbevegelsen** og **kvinnebevegelsen**. Begge brukte opplysningstidens tanker om likhet, og begge vant fram ved å **organisere** seg." },
    { t: "**Marcus Thrane** startet arbeiderforeninger fra 1848. På det meste hadde de over 20 000 medlemmer, mange av dem husmenn. De krevde blant annet stemmerett for menn og bedre skoler. I 1851 ble lederne arrestert, og bevegelsen ble slått ned.", f: FIG.w_thrane() },
    { t: "Da industrien vokste, kom bevegelsen tilbake. **Arbeiderpartiet** ble stiftet i 1887 og **LO** i 1899. I 1889 streiket kvinnene i fyrstikkfabrikkene i Kristiania. Noen ville ha **revolusjon**, andre **reformer** gjennom valg og avtaler. I Norge vant reformlinjen.", f: F.tidslinje([[1848, "Thranes foreninger"], [1889, "Fyrstikkstreiken"], [1899, "LO stiftes"], [1919, "Åtte timers dag"], [1935, "Hovedavtalen"]]) },
    { t: "**Kvinnebevegelsen** begynte med retten til utdanning og egen økonomi. Norsk Kvinnesaksforening kom i 1884, med **Gina Krog** som drivkraft. Stemmeretten ble vunnet i trinn. Da Stortinget sa ja i 1913, var det enstemmig.", f: FIG.w_trapp() },
    { t: "Bevegelsene møttes, men kolliderte også. Skulle man kjempe for alle kvinner, eller først for dem med inntekt? Var klasse eller kjønn viktigst? **Katti Anker Møller** arbeidet for rettighetene til ugifte mødre og barna deres. I 1915 fikk barn født utenfor ekteskap rett til farens navn og arv." },
    { t: "**Pass på:** Rettighetene ble ikke «gitt». De ble krevd, forhandlet og kjempet fram i flere tiår. Samtidig var det Stortinget, der menn satt alene, som måtte vedta dem. En god forklaring trenger begge deler." }
  ],
  H: `1848 # Thranebevegelsen # Marcus Thrane startet den første arbeiderforeningen i Drammen
1884 # Kvinnesaksforeningen # Norsk Kvinnesaksforening ble stiftet
1887 # Arbeiderpartiet # Det norske Arbeiderparti ble stiftet i Arendal
1889 # Fyrstikkstreiken # kvinner i fyrstikkfabrikkene i Kristiania streiket
1899 # LO # fagforeningene gikk sammen i en landsorganisasjon
1913 # Stemmerett for kvinner # alle kvinner fikk stemmerett ved stortingsvalg
1919 # Åttetimersdagen # åtte timers arbeidsdag ble lovfestet
1935 # Hovedavtalen # arbeidere og arbeidsgivere ble enige om spilleregler for arbeidslivet`,
  B: `1 # fagforening # organisasjon der arbeidere går sammen om lønn og arbeidsvilkår # fagforeningen|fagforeninger
1 # streik # at arbeidere legger ned arbeidet for å presse fram et krav # streiken
2 # lockout # at arbeidsgiveren stenger arbeiderne ute under en konflikt # lockouten
2 # tariffavtale # avtale om lønn og arbeidsvilkår mellom fagforening og arbeidsgiver # tariffavtalen
2 # petisjon # et krav med underskrifter som sendes til myndighetene # petisjonen|bønneskrift
3 # reformisme # tanken om å endre samfunnet gradvis gjennom valg og lover # reformismen|reformist
3 # revolusjonær sosialisme # tanken om at arbeiderne må ta makten ved omveltning # kommunisme
3 # Castbergske barnelover # lovene fra 1915 som ga barn født utenfor ekteskap rett til farens navn og arv # de castbergske barnelover|castbergs barnelover
4 # streikebryter # person som tar arbeidet til dem som streiker # streikebrytere|streikebryteren`,
  Q: `1 # Hvem ledet den første store arbeiderbevegelsen i Norge? # Marcus Thrane # Christian Michelsen|Johan Sverdrup|Henrik Wergeland # Han startet arbeiderforeninger fra 1848 og ga ut et eget blad.
1 # Hvem var en drivkraft da Norsk Kvinnesaksforening ble stiftet i 1884? # Gina Krog # Karen Platou ~ Hun ble den første kvinnen valgt fast til Stortinget, i 1921.|Dronning Maud|Elsa Laula Renberg # Gina Krog arbeidet for full stemmerett for kvinner på lik linje med menn.
1 # Hva er en lockout? # Arbeidsgiveren stenger arbeiderne ute # Arbeiderne nekter å gå på jobb ~ Det er en streik.|Staten stenger landets grenser|Fagforeningen kaster ut medlemmer # Både streik og lockout er måter å presse motparten på i en konflikt.
1 # Når ble åtte timers arbeidsdag lovfestet i Norge? # 1919 # 1814|1945|1978 # Kravet hadde vært med i 1. mai-togene i flere tiår.
2 # Se på tabellen over stemmeretten. Hva er mønsteret? # Kommunevalg kom før stortingsvalg # Alle kvinner fikk stemme på én gang|Kvinner fikk stemme før menn i Norge|Stemmeretten ble innskrenket underveis # Motstanderne godtok først de små skrittene. Hvert trinn ble siden brukt som argument for det neste. # Sammenlign 1901 med 1907, og 1910 med 1913. # w_trapp
2 # Les kravene fra 1850. Hvilket krav truet makthaverne mest? # Stemmerett for alle voksne menn # Billigere brød|Bedre skoler|Like lover for alle # Med stemmerett kunne husmenn og arbeidere forandre hvem som styrte. De andre kravene kunne innfris uten å gi fra seg makt. # Hvilket krav flytter makt? # w_thrane
2 # Hvorfor streiket kvinnene i fyrstikkfabrikkene i 1889? # For bedre lønn og tryggere arbeid # For å få stemmerett samme år|For å få fabrikkene stengt for godt|For å slippe å arbeide med menn # Lønnen var svært lav, og fosforet gjorde mange syke. Streiken tapte på kort sikt, men ga saken stor oppmerksomhet.
2 # Hva ble bestemt i Hovedavtalen fra 1935? # Regler for hvordan partene skal forhandle # At streik og lockout ble forbudt for alltid|At staten skulle eie alle bedrifter|At alle skulle ha lik lønn # Avtalen mellom LO og arbeidsgiverne kalles ofte arbeidslivets grunnlov. Den er fornyet mange ganger.
3 # Les innlegget mot stemmerett. Hva bygger argumentet på? # En tanke om at kjønnene har ulike oppgaver # En påstand om at kvinner ikke kan lese|En beregning av hva valg koster|Et ønske om at menn skal stelle hjemme # Synet kalles gjerne komplementært: Mann og kvinne utfyller hverandre, og politikken hørte mannen til. # Hvor er «kvinnens rike», ifølge teksten? # w_mot
3 # Les innlegget for stemmerett. Hvilket prinsipp bygger det på? # Den som må følge lovene, skal være med å lage dem # Den som er sterkest, skal bestemme over de andre|Den som har barn, skal ha to stemmer hver|Den som ikke betaler skatt, skal styre # Det er det samme prinsippet kolonistene i Amerika brukte: ingen plikter uten representasjon. # Hva gjør kvinnene alt for landet? # w_for
3 # Hvorfor ble Thranebevegelsen slått ned i 1851? # Styret fryktet et opprør # Medlemmene hadde sluttet å betale|Alle kravene var blitt innfridd|Bevegelsen var styrt fra Danmark # Revolusjonene i Europa i 1848 hadde skremt myndighetene. Lederne ble arrestert, og Thrane satt mange år i fengsel.
3 # Hvorfor ble en begrenset stemmerett for kvinner i 1907 godtatt av flere enn allmenn stemmerett? # Den gjaldt mest kvinner med god økonomi # Den ga bare stemmerett til husmenn|Den ga kvinner flere stemmer enn menn|Den gjaldt bare for ett valg # Inntektskravet gjorde at mange arbeiderkvinner falt utenfor. Borgerlige politikere fryktet ikke disse velgerne.
34 # Hva var uenigheten mellom reformister og revolusjonære i arbeiderbevegelsen? # Om samfunnet kunne endres gjennom valg # Om arbeidere burde ha kortere dager|Om arbeidere hadde felles interesser|Om fagforeninger burde finnes # Arbeiderpartiet meldte seg inn i den kommunistiske Komintern i 1919 og ut i 1923. Etter hvert ble reformlinjen helt dominerende.
4 # Hvordan bidro arbeider- og kvinnebevegelsen til demokratiet også uten å ha flertall på Stortinget? # De lærte folk å organisere seg og stille krav # De nektet medlemmene å stemme ved valg|De overtok domstolene i store byer|De skrev en ny grunnlov hvert tiår # Møter, valg av styrer, blad og underskrifter ga erfaring med demokrati og gjorde det umulig å overse kravene.
4 # Kvinner fikk stemmerett i 1913, men i 1945 var fortsatt svært få stortingsrepresentanter kvinner. Hva viser det? # Formelle rettigheter er ikke det samme som reell makt # Kvinner var forbudt å stille til valg|Stemmeretten ble opphevet i mellomkrigstiden|Kvinner stemte bare på kommunevalg # Partiene nominerte menn, og hjemmearbeidet bandt kvinner. Andelen økte først kraftig fra 1970-årene.
4 # Hva gjør kriseforliket i 1935 viktig? # Arbeidere og bønder ble enige om krisepolitikk # Arbeiderpartiet ble forbudt av Bondepartiet|LO og arbeidsgiverne ble slått sammen|Norge innførte ettpartistat # Arbeiderpartiet fikk regjeringsmakt med støtte fra Bondepartiet. Forliket regnes som en grunn til at demokratiet sto sterkt i Norge i en krisetid.
45 # Tenk deg at en arbeiderkvinne i 1905 sier at «fruene» i kvinnesaken ikke forstår henne. Hvilken problemstilling åpner det for? # Hvilke kvinner snakket bevegelsen for? # Når fikk kvinner stemmerett i Norge?|Hvem var leder for LO i 1905?|Var kvinner enige om alt i 1905? # Klasse og kjønn virket sammen. En åpen problemstilling lar oss undersøke spenninger inni bevegelsen. # Hvilket spørsmål lar deg undersøke forholdet mellom klasse og kjønn?
5 # Hva er det sterkeste argumentet for at stemmeretten ikke bare var en gave fra Stortinget? # Kravet hadde vært reist og nedstemt mange ganger før # Vedtaket i 1913 var enstemmig|Representantene var alle menn i 1913|Kongen hadde ønsket det siden 1814 # Forslaget ble behandlet første gang i 1890. Lang og organisert innsats hadde endret hva som var mulig å stemme nei til.
5 # Hvilken utvikling i dag ligner mest på fabrikkarbeidernes problem rundt 1880? # Sjåfører for en app står alene mot en stor bedrift # Statsansatte har rett til fem uker ferie|Elever kan velge hvilken linje de vil gå på|En fagforening får lavere kontingent # Når arbeidere er spredt og regnes som selvstendige, er det vanskelig å forhandle. Spørsmålet om organisering blir aktuelt igjen. # Hvor mangler det noen å forhandle sammen med?`,
  P: `1 # LO ble stiftet i 1899. # LO ble stiftet i 1814.
1 # Alle kvinner fikk stemmerett ved stortingsvalg i 1913. # Alle kvinner fikk stemmerett ved stortingsvalg i 1814.
2 # Mange husmenn var med i Thranebevegelsen. # Thranebevegelsen var bare for rike borgere.
2 # Stemmerett for kvinner kom gradvis, først for noen. # Alle kvinner fikk stemmerett ved alle valg samme dag.
3 # Barn født utenfor ekteskap fikk rett til arv etter faren i 1915. # Barn født utenfor ekteskap har aldri hatt arverett etter faren.
3 # Hovedavtalen satte regler for konflikter i arbeidslivet. # Hovedavtalen forbød alle fagforeninger.
4 # Kvinnebevegelsen var delt i synet på hvem den skulle kjempe for. # Alle kvinner var enige om strategien for stemmeretten.
5 # Å få en rettighet i loven betyr ikke at alle får brukt den med en gang. # Når en rettighet er vedtatt, er kampen alltid over.`,
  R: `234 # Sett hendelsene i kampen for kvinners rettigheter i rekkefølge. # Ugifte kvinner blir myndige i voksen alder|Kvinner får ta examen artium|Norsk Kvinnesaksforening stiftes|Kvinner med inntekt får stemme ved stortingsvalg|Alle kvinner får stemmerett|En kvinne velges fast inn på Stortinget # 1863, 1882, 1884, 1907, 1913 og 1921. Utdanning og myndighet kom før politisk makt.`,
  A: `23 # Koble personen til saken. # Marcus Thrane = Arbeiderforeninger fra 1848|Gina Krog = Stemmerett for kvinner|Katti Anker Møller = Rettigheter for mødre og barn|Johan Castberg = Barnelovene i 1915|Fredrikke Marie Qvam = Underskriftene i 1905`,
  Y: `23 # Når arbeiderne legger ned arbeidet, er det [streik|lockout|petisjon]. Når arbeidsgiveren stenger dem ute, er det [lockout|streik|valg]. Blir de enige, skriver de en [tariffavtale|grunnlov|petisjon]. # Partene, ikke staten, forhandler vanligvis om lønn i Norge.
45 # Etter at stemmeretten ble utvidet i 1898, kunne arbeiderne velge egne representanter. Det styrket [reformlinjen|den revolusjonære linjen|eneveldet], for nå kunne lover endres [innenfra|med våpen|av kongen]. # Tilgang til stemmeseddelen gjorde det lettere å tro på gradvise endringer.`,
  M: `34 # Tenkt innlegg i en avis i 1905. Trykk på setningene som er argumenter FOR stemmerett for kvinner. # Møtet begynte klokken sju.|*Kvinner betaler skatt på lik linje med menn.|Det var over hundre til stede.|*Lover om barn og hjem blir dårligere når mødrene ikke blir hørt.|Taleren var fra Bergen.|En mann ropte at saken var tåpelig. # De to setningene gir grunner. Resten forteller om møtet, og ropet er en påstand mot saken.`,
  S: [
    { g: "1234", sp: "Hvilken sak hører dette mest til?", sp1: "Hvilken sak hører dette mest til?", k: ["Arbeidernes sak", "Kvinnesaken"], t: `0 # Krav om åtte timers dag
1 # Krav om rett til å ta examen artium
0 # Hovedavtalen fra 1935
1 # Landskvinnestemmerettsforeningen
0 # Marcus Thranes foreninger
1 # Gina Krogs tidsskrift «Nylænde»
0 # Tariffavtaler og streikekasser
1 # Krav om at gifte kvinner skal rå over egen inntekt
0 # Tog 1. mai` },
    { g: "345", sp: "Er framgangsmåten reformistisk eller revolusjonær?", sp1: "Reformistisk eller revolusjonær?", k: ["Reformistisk", "Revolusjonær"], hint: "Endres systemet innenfra, eller skal det veltes?", t: `0 # Stille lister til kommunevalget
1 # Danne arbeider- og soldatråd som overtar makten
0 # Samle underskrifter til Stortinget
1 # Væpne arbeidere for å ta over fabrikkene
0 # Forhandle fram en tariffavtale
1 # Avskaffe parlamentet og innføre arbeiderklassens diktatur
0 # Vedta en lov om syketrygd
1 # Generalstreik for å styrte regjeringen` }
  ],
  rask: `Startet foreninger 1848 # Thrane # Krog|Castberg|Michelsen
Arbeiderpartiet stiftet # 1887 # 1848|1899|1913|1935
LO stiftet # 1899 # 1887|1919|1935|1848
Åttetimersdagen # 1919 # 1899|1913|1935|1945
Hovedavtalen # 1935 # 1919|1945|1899|1967
Stemmerett alle kvinner # 1913 # 1898|1907|1921|1945
Eieren stenger ute # lockout # streik|boikott|permisjon
Krav med underskrifter # petisjon # tariff|lockout|mandat`
});

/* ============================== SAMISK KAMP FOR RETTIGHETER ============================== */
FIG.s_1917 = () => kilde("Vi har reist langt for å være her, noen på ski, andre med tog. Før har andre snakket om oss. I dag snakker vi selv, og vi snakker sammen, fra nord og sør.", "Fra en tale", TENKT + "deltaker på landsmøtet i Trondheim", "februar 1917");
FIG.s_skole = () => kilde("Undervisningen skal skje på norsk. Samisk og kvensk skal bare brukes som hjelp når det er helt nødvendig. Læreren må også se til at barna ikke bruker disse språkene med hverandre i friminuttene.", "Gjengitt med våre ord", "Hovedinnholdet i skoleinstruksen (Wexelsen-plakaten)", "1898");
FIG.s_tab = () => F.tabell([["År", "Hva skjedde"], ["1902", "Den som skal kjøpe statsjord i Finnmark, må kunne bruke norsk"], ["1959", "Samisk godtas igjen som språk i skolen"], ["1988", "Grunnloven pålegger staten å sikre samisk språk og kultur"], ["1989", "Sametinget åpner"]]);
hist({
  id: "sf13-samekamp", navn: "Samisk kamp for rettigheter", ikon: "1917", om: "Fra fornorsking til Sameting: organisering, Alta-saken og forsoning.",
  forklar: () => [
    { t: "Samene har bodd i Sápmi siden lenge før dagens grenser ble trukket. Da Norge og Sverige avtalte grensen i 1751, fikk samene i **Lappekodisillen** rett til å flytte over den med reinen. Rettighetene var kjent, men på 1800-tallet kom et annet syn: Ett land skulle ha ett folk og ett språk.", f: `<div style="display:flex;justify-content:center">${F.flagg("SAPMI", { b: 150, alt: "Det samiske flagget" })}</div>` },
    { t: "Fra rundt 1850 førte staten en **fornorskingspolitikk** mot samer og kvener. Også skogfinnene ble rammet. Politikken ble begrunnet med nasjonal enhet, frykt for Finland og Russland, og tanker om at norsk kultur sto høyere. Skolen var det viktigste redskapet, og mange barn bodde på internat langt hjemmefra.", f: FIG.s_skole() },
    { t: "Samer organiserte seg tidlig. **Elsa Laula Renberg** skrev kampskriftet «Inför lif eller död» i 1904. **Isak Saba** ble valgt til Stortinget i 1906. 6. februar 1917 møttes rundt 150 samer fra Norge og Sverige i Trondheim. Dagen er nå **samenes nasjonaldag**.", f: F.tidslinje([[1906, "Isak Saba på Stortinget"], [1917, "Landsmøte i Trondheim"], [1968, "NSR stiftes"], [1981, "Alta-aksjonen"], [1989, "Sametinget"]]) },
    { t: "**Alta-saken** ble et vendepunkt. Fra 1979 til 1981 protesterte samer og miljøvernere mot å demme opp Alta-Kautokeino-elva, med lenkegjenger og sultestreik foran Stortinget. Kraftverket ble bygd, men saken tvang fram spørsmålet: Hvilke rettigheter har et urfolk?", f: F.flyt(["Planer om kraftverk", "Sivil ulydighet og sultestreik", "Utvalg om samiske rettigheter i 1980", "Sameloven 1987", "Sametinget 1989"], { farger: ["graa", "rod", "bla", "gronn", "gul"] }) },
    { t: "I 1990 bekreftet Norge, som første land, **ILO-konvensjon 169** om urfolks rettigheter. I 2023 la **Sannhets- og forsoningskommisjonen** fram rapporten sin om fornorskingen av samer, kvener/norskfinner og skogfinner. 12. november 2024 beklaget Stortinget overgrepene, ba de tre gruppene om unnskyldning og erkjente ansvar. Følgene, som tapte språk, merkes fortsatt." },
    { t: "**Pass på:** Samene er ikke én stemme. Reindriftssamer, sjøsamer og bysamer har hatt ulike erfaringer og interesser. Og samisk kultur er ikke fortid: Det finnes samiske aviser, filmer, domstolssaker og politikere i dag." }
  ],
  H: `1751 # Lappekodisillen # samene fikk rett til å flytte med reinen over den nye grensen mot Sverige
1898 # Skoleinstruksen # bruken av samisk og kvensk i skolen ble sterkt begrenset
1906 # Isak Saba velges # den første samiske stortingsrepresentanten ble valgt
1917 # Landsmøtet i Trondheim # samer fra nord og sør møttes for å samarbeide om rettigheter
1981 # Aksjonen i Stilla # et stort politioppbud fjernet demonstrantene ved Alta-Kautokeino-elva
1989 # Sametinget åpner # samene i Norge fikk et eget folkevalgt parlament
2023 # Sannhetskommisjonen # en kommisjon la fram rapport om fornorskingen`,
  B: `1 # fornorsking # politikken som skulle få minoriteter til å bytte ut språk og kultur med norsk # fornorskingspolitikk|fornorskning|fornorskingen
1 # Sametinget # det folkevalgte parlamentet for samene i Norge # =
2 # urfolk # folk som bodde i et område før dagens stat og grenser ble til # urfolket
2 # Sápmi # området der samene har levd i lang tid, i Norge, Sverige, Finland og Russland # sapmi
2 # sivil ulydighet # å bryte en lov åpent og uten vold for å protestere # =
3 # Lappekodisillen # tillegget til grenseavtalen fra 1751 som sikret samene rett til å krysse grensen # =
3 # ILO-konvensjon 169 # internasjonal avtale om urfolks rettigheter, som Norge bekreftet i 1990 # ilo 169|ilo-169
4 # konsultasjonsplikt # statens plikt til å rådføre seg med urfolk i saker som gjelder dem # konsultasjon|konsultasjonsplikten`,
  Q: `1 # Hva var målet med fornorskingspolitikken? # At minoriteter skulle ta norsk språk og kultur # At norske barn skulle lære samisk på skolen|At Finnmark skulle få sitt eget parlament|At samer skulle få tilbake jorda si # Politikken varte i over hundre år og rammet samer, kvener/norskfinner og skogfinner.
1 # Hvorfor er 6. februar samenes nasjonaldag? # Det første samiske landsmøtet i 1917 # Åpningen av Sametinget i 1989 ~ Det var 9. oktober.|Vedtaket av sameloven i 1987|Starten på Alta-aksjonen i 1979 # Møtet begynte 6. februar 1917 i Trondheim og samlet samer på tvers av grenser. Dagen ble feiret første gang i 1993.
1 # Hvem tok initiativ til landsmøtet i 1917? # Elsa Laula Renberg # Gina Krog|Camilla Collett|Gro Harlem Brundtland # Hun var sørsame og reineier, og arbeidet for retten til jord og for at samer skulle organisere seg.
1 # Hvor ligger Sápmi? # I Norge, Sverige, Finland og Russland # Bare i Finnmark fylke i Norge|Bare i Norge og i Sverige|I Norge, Danmark og på Island # Sápmi går på tvers av statsgrensene, som kom lenge etter at samene bodde der.
2 # Hva var et viktig redskap i fornorskingen? # Skole og internat # Egne samiske aviser|Fredsavtaler med Finland|Stemmerett ved lokalvalg # På internatene ble barn skilt fra foreldre og språk i lange perioder.
2 # Se på tabellen. Hvilken endring i politikken viser den? # Fra å presse vekk språket til å verne det # Fra å verne språket til å forby det|Fra et eget parlament til fornorsking|Ingen endring i løpet av hundre år # I 1902 var norsk et krav for å få jord. I 1988 fikk staten plikt til å legge til rette for samisk språk og kultur. # Sammenlign første og siste rad. # s_tab
2 # Hva handlet Alta-saken om? # Utbygging av en elv til kraftverk # Bygging av en ny flyplass i Tromsø|Gruvedrift på Svalbard|Grensen mot Finland i Tana # Motstanderne ville verne naturen og reindriften, og den samiske bygda Máze, som var truet i de første planene.
2 # Hvilken virkning fikk Alta-saken på lengre sikt? # Arbeidet med samiske rettigheter skjøt fart # Kraftverket ble aldri bygd|Samene mistet stemmeretten|Finnmark ble en egen stat # Demningen kom, men staten satte ned et utvalg i 1980. Det førte til sameloven, en egen paragraf i Grunnloven og Sametinget.
3 # Les gjengivelsen av instruksen fra 1898. Hvorfor nevnes friminuttene? # Språket skulle bort også utenfor timen # Barna trengte mer tid til å leke ute|Lærerne kunne ikke samisk godt nok|Friminuttene var for lange på internatet # Når også samtalen mellom barna ble kontrollert, var målet å endre identiteten, ikke bare å lære bort norsk. # Hvor stopper lærerens makt, ifølge teksten? # s_skole
3 # Les talen fra 1917. Hva var nytt, ifølge taleren? # At samene selv førte ordet # At samene fikk møte kongen|At bare menn fikk delta på møtet|At møtet ble holdt på svensk # Myndiggjøring handler om å gå fra å bli omtalt til å være den som snakker og krever. # Hvem har snakket før? # s_1917
3 # Hvilken begrunnelse for fornorskingen handlet om sikkerhet? # Frykten for finsk og russisk innflytelse # Ønsket om bedre lesekunnskaper hos barna|Troen på at norsk kultur sto høyere|Mangel på lærere som kunne samisk # Myndighetene mistenkte særlig kvener for å være lojale mot Finland. Grensestrøkene ble derfor prioritert.
3 # Hvorfor var sultestreiken foran Stortinget i 1979 så virkningsfull? # Den gjorde saken synlig nasjonalt og internasjonalt # Den stoppet kraftverket for alltid|Den tvang fram et nyvalg samme høst|Den førte til at samene fikk egen valuta # Unge samer satte opp en lavvo på Eidsvolls plass. Mange nordmenn hørte for første gang om samiske krav.
34 # Hvorfor hadde Samemøtet i 1917 deltakere fra både Norge og Sverige? # Reindrift og slektskap gikk på tvers av grensen # Norge og Sverige var fortsatt i union|Det var forbudt å møtes i Sverige|Trondheim lå i Sverige på den tiden # Etter 1905 ble grensen strengere, og reinbeite ble et vanskelig tema mellom statene. Samene trengte samarbeid.
4 # Hva mener vi med at fornorskingen fikk følger lenge etter at den ble avsluttet? # Mange hadde alt sluttet å gi språket videre # Lovene ble brukt helt fram til 2023|Samene fikk ikke norsk statsborgerskap før 1990|Alle samiske språk var døde i 1950 # Skam og tap av språk kan føres videre gjennom generasjoner. Derfor handler forsoning også om skole, språk og forskning, ikke bare om en unnskyldning.
4 # Isak Saba ble valgt inn med stemmer fra både samiske og norske arbeidere og fiskere. Hva viser det? # Klasse og folkegruppe kunne gi felles sak # Samer hadde sitt eget parti på Stortinget|Arbeiderpartiet var imot samiske rettigheter|Bare samer kunne stemme i Finnmark # Saba stilte for Arbeiderpartiet med støtte fra samisk hold. Han arbeidet blant annet mot språkkravet for å kjøpe jord.
4 # Hvordan utvidet samisk organisering det norske demokratiet? # Den tok et mindretalls rett til medbestemmelse inn i styret # Den gjorde Stortinget overflødig i nord|Den ga alle fylker et eget parlament|Den innførte stemmerett for kvinner # Demokrati er mer enn flertallsvalg. Et mindretall kan alltid bli nedstemt, og trenger ordninger som sikrer innflytelse.
45 # Høyesterett kom i 2021 til at vindkraftutbyggingen på Fosen brøt med reindriftssamenes rett til kulturutøvelse. Hva har saken felles med Alta-saken? # Kraftutbygging mot urfolks rettigheter # Begge sakene gjaldt en og samme elv|Samene tapte i Høyesterett begge ganger|Begge ble avgjort av Sametinget # I 1982 vant staten i Høyesterett. I 2021 vant reindriftssamene. Rettighetene hadde fått et sterkere vern i mellomtiden.
5 # Hva er det beste argumentet for å bruke muntlige kilder i arbeidet med fornorskingen? # De som ble rammet, finnes sjelden i arkivene # Muntlige kilder tar aldri feil|Skriftlige kilder om skolen er forbudt å lese|Ingen skrev om skolen før 1950 # Arkivene ble laget av myndighetene. Sannhetskommisjonen samlet derfor personlige historier fra mange hundre mennesker. # Hvem laget arkivene?
5 # En kommunepolitiker sier: «Stortinget ba om unnskyldning i 2024, så nå er saken ferdig.» Hvilken innvending bygger best på historien? # Følgene, som språktap, varer fortsatt # Unnskyldningen er for kort til å gjelde|Stortinget har ikke lov til å be om unnskyldning|Fornorskingen har aldri funnet sted # Forsoning er en prosess. Sannhetskommisjoner legger vekt på kunnskap, erkjennelse og tiltak over lang tid.`,
  P: `1 # Sametinget er et folkevalgt parlament. # Sametinget er en avdeling av kirken.
1 # Sápmi strekker seg over fire land. # Sápmi er et annet navn på Finnmark fylke.
2 # Fornorskingen rammet også kvener og skogfinner. # Fornorskingen rammet bare samer.
2 # Kraftverket i Alta ble bygd til tross for protestene. # Alta-aksjonen hindret at kraftverket ble bygd.
3 # Samer organiserte seg politisk allerede tidlig på 1900-tallet. # Samer begynte først å organisere seg etter Alta-saken.
3 # Samiske rettigheter står i Grunnloven. # Samiske rettigheter er ikke nevnt i noen norsk lov.
4 # Samer har hatt ulike syn og interesser, også i Alta-saken. # Alle samer har alltid ment det samme.
5 # Norge var det første landet som bekreftet ILO-konvensjon 169. # Norge har nektet å bekrefte ILO-konvensjon 169.`,
  R: `234 # Sett leddene fra Alta-saken til Sametinget i rekkefølge. # Stortinget vedtar utbygging av elva|Unge samer sultestreiker foran Stortinget|Et utvalg skal utrede samenes rettigheter|Sameloven blir vedtatt|Kong Olav åpner Sametinget # 1978, 1979, 1980, 1987 og 1989.`,
  A: `23 # Koble navnet til det personen eller gruppen er kjent for. # Elsa Laula Renberg = Tok initiativ til landsmøtet i 1917|Isak Saba = Første same på Stortinget|NSR = Riksforbund for samer, stiftet i 1968|Sannhetskommisjonen = Undersøkte fornorskingen|Folkeaksjonen i Alta = Protesterte mot kraftutbygging`,
  Y: `34 # Kommunen skal bygge vei gjennom et reinbeiteområde. Myndighetene har plikt til å [konsultere|fornorske|overse] de samiske partene. Det bygger på [ILO-konvensjon 169|Kielfreden|Homestead Act], som Norge bekreftet i [1990|1905|1814]. # Konsultasjon betyr å søke enighet før vedtaket fattes, ikke bare å informere etterpå.`,
  M: `345 # Tenkt brev fra en skoledirektør i 1920. Trykk på setningene som viser at han mener at norsk kultur står høyere. # Skolen har 34 elever.|*Barna må løftes opp til et sivilisert språk.|Internatet trenger ny ovn før vinteren.|*Først når de glemmer sitt eget, kan de bli nyttige borgere.|To av lærerne har sagt opp. # «Løftes opp» og «sivilisert» forutsetter en rangering av kulturer. Slike ord er kilder til tenkningen bak politikken.`,
  S: [
    { g: "234", sp: "Var dette et ledd i fornorskingen eller i kampen for samiske rettigheter?", sp1: "Fornorsking eller kamp for rettigheter?", k: ["Fornorsking", "Rettigheter"], t: `0 # Skoleinstruksen fra 1898
1 # «Inför lif eller död» fra 1904
0 # Språkkravet i jordsalgsloven fra 1902
1 # Landsmøtet i Trondheim i 1917
0 # Internater der barna bare fikk snakke norsk
1 # Sultestreiken foran Stortinget
0 # Lærere som fikk ekstra lønn for å fremme norsk
1 # Sameloven fra 1987
1 # Samisk som førstespråk i skolen` },
    { g: "345", sp: "Hva slags tiltak for forsoning er dette?", sp1: "Hva slags tiltak er dette?", k: ["Kunnskap", "Erkjennelse", "Endring"], hint: "Å finne ut hva som skjedde, å innrømme det, eller å gjøre noe med følgene.", t: `0 # En kommisjon samler inn personlige historier.
0 # Arkivene fra internatene åpnes for forskere.
0 # Fornorskingen blir tema i læreplanen.
1 # Kong Harald beklager uretten i 1997.
1 # Stortinget ber om unnskyldning i 2024.
1 # Kirken innrømmer rollen den hadde.
2 # Flere barn får undervisning i samisk.
2 # Nye skilt med samiske stedsnavn settes opp.
2 # Det gis stipend til dem som vil ta tilbake språket.` }
  ],
  X: [["1234", 1.2, stedK("norge", ["Alta", ["Kautokeino", 69.01, 23.04], "Karasjok", "Trondheim", "Oslo", "Tromsø"], [["Trondheim", "Trykk på byen der det første samiske landsmøtet ble holdt i 1917.", "Møtet var i Metodistkirken i Trondheim, Tråante på sørsamisk."], ["Karasjok", "Trykk på stedet der Sametinget i Norge ligger.", "Sametinget ligger i Karasjok, Kárášjohka på nordsamisk."], ["Alta", "Trykk på stedet som har gitt navn til striden om kraftutbygging fra 1979 til 1981.", "Alta-Kautokeino-elva renner ut i Altafjorden."], ["Oslo", "Trykk på byen der unge samer sultestreiket i 1979.", "Lavvoen sto på Eidsvolls plass, rett foran Stortinget."]])]]
});

/* ============================== 1905 ============================== */
FIG.f_sven = () => kilde("Vi har mistet en bror som aldri ville være bror. La dem gå, men la dem gjøre det på lovlig vis, og la festningene langs grensen falle.", "avis", TENKT + "svensk avis", "juni 1905");
FIG.f_norsk = () => kilde("Vi har ikke gjort opprør. Kongen kunne ikke skaffe landet en regjering. Da har båndet oppløst seg selv.", "avis", TENKT + "norsk avis", "juni 1905");
FIG.f_tab = () => F.tabell([["Folkeavstemning", "Ja", "Nei"], ["August: Enig i at unionen er oppløst?", "368 208", "184"], ["November: Skal prins Carl bli konge?", "259 563", "69 264"]]);
hist({
  id: "sf13-1905", navn: "Unionsoppløsningen", ikon: "1905", om: "Konsulatsak, forhandlinger og to fortellinger om det samme bruddet.",
  forklar: () => [
    { t: "Unionen fra 1814 var løs: felles konge og utenrikspolitikk, men egne grunnlover, regjeringer og hærer. Utover 1800-tallet ble Norge sterkere, med en av verdens største handelsflåter og et **parlamentarisk** system fra 1884. Da passet det dårligere at utenrikspolitikken ble styrt fra Stockholm.", f: F.flyt(["Egen grunnlov fra 1814", "Stor handelsflåte", "Regjeringen må ha støtte i Stortinget", "Krav om eget konsulatvesen"], { farger: ["bla", "turkis", "gronn", "oransje"] }) },
    { t: "Våren 1905 vedtok Stortinget en lov om norske **konsulater**. Kong Oscar 2. nektet å godkjenne den. Regjeringen til **Christian Michelsen** gikk av, og kongen fant ingen ny. 7. juni erklærte Stortinget at kongemakten ikke fungerte, og at unionen dermed var **oppløst**." },
    { t: "Var det et kupp eller en nødvendig følge? I Sverige mente mange at Norge ensidig brøt en avtale mellom to land. I Norge framstilte man det som at kongen ikke hadde oppfylt plikten sin. Samme hendelse, to framstillinger.", f: toKilder(FIG.f_norsk(), FIG.f_sven()) },
    { t: "Sverige krevde folkeavstemning. Svaret ble nesten enstemmig ja. **Kvinner** hadde ikke stemmerett, men samlet nesten 280 000 underskrifter. I september forhandlet landene i **Karlstad**, mens begge hadde soldater klare. Norge rev grensefestninger, og Sverige godtok bruddet.", f: FIG.f_tab() },
    { t: "Hvorfor ble det fred? Ingen av partene hadde mye å vinne på krig, stormaktene ønsket ro, og det var sterke krefter for forhandling, blant annet i den svenske arbeiderbevegelsen. 1905 brukes ofte som eksempel på at konflikter mellom stater kan løses ved avtaler." },
    { t: "**Pass på:** 1905 fortelles gjerne som en samlet folkereisning. Men det var strid om framgangsmåten, om republikk eller monarki, og grensen fikk alvorlige følger for reindriftssamer som brukte land på begge sider." }
  ],
  H: `1814 # Unionen inngås # Norge og Sverige fikk felles konge
1884 # Parlamentarismen # en riksrett dømte statsministeren fra embetet
1898 # Rent norsk flagg # handelsflagget ble brukt uten unionsmerke
1905 # Unionen oppløses # Stortinget erklærte 7. juni at unionen var slutt
1907 # Norge og stormaktene # fire stormakter lovet å respektere Norges grenser
1914 # Nøytral sammen # Norge og Sverige erklærte seg nøytrale da verdenskrigen brøt ut`,
  B: `1 # personalunion # union der to land har felles konge, men styrer seg selv i det meste # personalunionen
1 # konsulat # kontor i utlandet som hjelper et lands borgere og bedrifter # konsulatet|konsulater
2 # parlamentarisme # at regjeringen må ha støtte i eller tåles av nasjonalforsamlingen # parlamentarismen
2 # sanksjon # kongens godkjenning av en lov # =
3 # suverenitet # en stats rett til å bestemme over sitt eget område uten innblanding # suvereniteten
3 # voldgift # at en uavhengig part avgjør en konflikt, og at partene godtar svaret # =
4 # ensidig # når den ene parten handler uten at den andre er enig # unilateral`,
  Q: `1 # Hvilken sak utløste bruddet i 1905? # Konsulatsaken # Flaggsaken ~ Den var i hovedsak løst i 1890-årene.|Språksaken|Stemmerettssaken # Norge ville ha egne konsulater for å hjelpe skipsfart og handel. Kongen sa nei til loven.
1 # Hvilken statsminister ledet Norge ut av unionen? # Christian Michelsen # Johan Sverdrup ~ Han var statsminister fra 1884.|Einar Gerhardsen|Marcus Thrane # Michelsen var skipsreder fra Bergen og ledet en samlingsregjering.
1 # Hva var felles for Norge og Sverige i unionen? # Konge og utenrikspolitikk # Grunnlov og storting|Hær og politi|Skriftspråk og valuta alene # Ellers styrte Norge seg selv, med egen grunnlov, regjering og eget storting.
1 # Hvor ble oppløsningen av unionen forhandlet fram? # Karlstad # Kiel ~ Der ble Norge avstått i 1814.|Moss ~ Der ble våpenstillstanden avtalt i 1814.|Versailles # Forhandlingene varte fra slutten av august til 23. september 1905.
2 # Se på tabellen. Hva kan forklare forskjellen på nei-stemmene? # Republikanere stemte nei i november # Svensker fikk stemme i november|Unionen ble mer populær i løpet av høsten|Kvinner fikk stemme i november # Nesten alle ville ut av unionen, men en betydelig gruppe ønsket republikk framfor konge. # Hva ble det spurt om i de to rundene? # f_tab
2 # Hvorfor hadde Norge større behov for egne konsulater enn Sverige mente? # Norge hadde en stor handelsflåte # Norge hadde flere kolonier enn Sverige|Norge hadde et større folketall|Norge hadde en sterkere hær # Norske skip seilte over hele verden, og næringsinteressene var andre enn de svenske.
2 # Hva krevde Sverige for å godta bruddet? # En folkeavstemning og riving av grensefestninger # At Norge valgte en svensk prins|At Norge betalte halve statsgjelden til Sverige|At Stortinget ble flyttet til Karlstad # Folkeavstemningen kom i august, og festningene var et hovedtema i Karlstad.
2 # Hvordan deltok kvinner i folkeavstemningen i august 1905? # Med egne underskriftslister # De stemte som mennene|De ble telt som nei-stemmer|De fikk stemme i november i stedet # Landskvinnestemmerettsforeningen leverte nesten 280 000 navn til Stortinget.
3 # Les den norske og den svenske avisen. Hva er den viktigste forskjellen? # Om bruddet var lovlig # Om unionen burde gjenopprettes ved krig|Om kongen skulle bo i Norge|Om bruddet hadde skjedd # Den norske sier at båndet «oppløste seg selv». Den svenske antyder at det ikke skjedde «på lovlig vis». # Hvem legger ansvaret hvor? # f_begge
3 # Hvorfor formulerte Stortinget det slik at unionen var oppløst «som følge av» at kongen ikke fungerte? # Det gjorde bruddet til en følge, ikke et opprør # Det gjorde det mulig å kreve erstatning|Det var den formuleringen Sverige hadde foreslått|Det gjorde at man slapp å velge en ny konge # Juridisk språk var viktig for å få støtte i utlandet. Et land som gjør opprør, får lettere motstand enn et land som står uten styre.
3 # Hvorfor valgte mange ledere monarki selv om de egentlig ville ha republikk? # De trengte støtte fra stormaktene # Republikk var forbudt i Grunnloven av 1884|Folket hadde alt valgt kong Oscar på nytt|Sverige krevde at Norge skulle ha konge # Europa var full av monarkier. En dansk prins gift med en britisk prinsesse ga den nye staten trygghet.
3 # Hvilken forklaring på at det ikke ble krig, handler om opinionen? # Svenske arbeidere protesterte mot krig # Terrenget langs grensen var vanskelig|Hærene var omtrent like store|Vinteren nærmet seg raskt # De tre andre er militære eller praktiske forhold. Fredsviljen i befolkningen gjorde krig politisk risikabelt.
34 # Hva ville vært det beste materialet for å undersøke om det norske folket virkelig var samlet i 1905? # Brev, lokalaviser og debatter fra ulike miljøer # Teksten i 7. juni-vedtaket|Et maleri av Stortinget fra 1955|Jubileumstalene fra 2005 # Ja-tallet var høyt, men forteller lite om uenighet om tidspunkt, framgangsmåte og styreform.
4 # Hvordan fikk den nye grensen betydning for reindriftssamer? # Sommerbeite på norsk side ble innskrenket # De fikk eget parlament i Karlstad|De ble fritatt for all skatt i Norge|De mistet svensk statsborgerskap # Statene avtalte strengere regler, særlig i 1919. Mange familier i Sverige ble deretter tvangsflyttet sørover. I nasjonal feiring er dette perspektivet sjelden med.
4 # Hvordan ble 1905 brukt i feiringen hundre år etter? # Som bilde på fredelig konfliktløsning # Som argument for ny union med Danmark|Som bevis på svensk svakhet|Som sorgdag i begge land # I 2005 la både Norge og Sverige vekt på vennskap og forhandlinger. Jubileer forteller om samtidens behov.
45 # Var 1905 et brudd eller kontinuitet? Hvilket argument taler for kontinuitet? # Norge styrte seg selv i nesten alt fra før # Norge fikk eget utenriksdepartement|Den svenske kongen mistet Norge|Norge fikk en egen kongefamilie # De andre punktene er nye. Svaret blir gjerne at 1905 fullførte en lang utvikling.
5 # Hvilken parallell til 1905 er mest treffende? # Tsjekkia og Slovakia skiltes ved avtale # Jugoslavia ble oppløst gjennom krig|India fikk grenser trukket av kolonimakten|Berlinmuren skilte en by i to # Tsjekkoslovakia ble delt fredelig i 1993. Begge tilfellene viser at politiske ledere kan velge forhandlinger. Forskjellene er også store og må nevnes. # Hvor ble et statsfellesskap oppløst uten krig?
5 # En lærebok skriver: «Folket reiste seg som én mann i 1905.» Hvilken omskrivning er mest presis? # «Et stort flertall av mennene stemte for bruddet» # «Alle nordmenn var enige om alt i 1905»|«Stortinget handlet mot folkets vilje i 1905»|«Det norske folket gjorde væpnet opprør i 1905» # Den nye setningen viser hvem som fikk stemme, og sier bare det kildene kan bære.`,
  P: `1 # Unionen med Sverige tok slutt uten krig. # Unionen med Sverige tok slutt etter en lang krig.
1 # Norge hadde egen grunnlov under unionen. # Norge styrtes etter den svenske grunnloven i unionen.
2 # Sverige krevde at grensefestninger ble revet. # Norge krevde at Stockholm ble avvæpnet.
2 # Det ble holdt to folkeavstemninger i 1905. # Det ble aldri holdt noen folkeavstemning i 1905.
3 # Mange republikanere godtok kongedømme for å sikre landet støtte ute. # Ingen i Norge ønsket republikk i 1905.
4 # Svenske og norske framstillinger la ulik vekt på om bruddet var lovlig. # Svenske og norske aviser beskrev bruddet helt likt.
5 # Reindriftssamer opplevde den nye grensen som en trussel. # Grensen i 1905 hadde ingen betydning for samene.`,
  R: `12 # Sett hendelsene i 1905 i rekkefølge. # Stortinget vedtar loven om norske konsulater|Kongen nekter å godkjenne den|Stortinget erklærer unionen oppløst|Folket stemmer ja til bruddet|Landene forhandler i Karlstad|Prins Carl velges til konge # Mai, 27. mai, 7. juni, 13. august, september og november.`,
  A: `345 # Koble aktøren til det den ønsket i 1905. # Christian Michelsen = Et raskt og samlet brudd|Kong Oscar 2. = Å bevare unionen|Svenske sosialdemokrater = Fred med Norge|Norske republikanere = Et styre uten konge|Landskvinnestemmerettsforeningen = At kvinners stemme skulle telle`,
  Y: `23 # Da kongen sa nei til loven, gikk [regjeringen|Stortinget|Høyesterett] av. Fordi [parlamentarismen|eneveldet|Kielfreden] var slått igjennom, ville ingen danne regjering mot flertallet i [Stortinget|den svenske Riksdagen|kirken]. # Hendelsene i 1884 var altså en forutsetning for det som skjedde i 1905.`,
  M: `45 # Tenkt utdrag fra en jubileumsbok, 1955. Trykk på setningene der forfatteren forenkler for å skape samhold. # Forhandlingene varte i flere uker.|*Hvert eneste norsk hjerte banket i takt.|Festningen på Kongsvinger ble et stridstema.|*Ingen tvilte et øyeblikk på at saken ville lykkes.|Michelsen hadde vært skipsreder. # «Hvert eneste» og «ingen tvilte» kan ikke stemme. Kildene viser både uro, uenighet og frykt for krig.`,
  S: [
    { g: "345", sp: "Er dette en langsiktig eller en utløsende årsak til bruddet i 1905?", sp1: "Langsiktig eller utløsende årsak?", k: ["Langsiktig", "Utløsende"], t: `0 # Ulike næringsinteresser i Norge og Sverige
0 # Parlamentarismens gjennombrudd
0 # Voksende norsk nasjonalfølelse
1 # Kongens nei til konsulatloven
1 # Regjeringen Michelsen går av
0 # Norge har egen grunnlov
1 # Kongen finner ingen ny regjering
0 # Handelsflåten vokser gjennom hele 1800-tallet` },
    { g: "123", sp: "Hører dette til 1814 eller 1905?", sp1: "1814 eller 1905?", k: ["1814", "1905"], t: `0 # Riksforsamlingen på Eidsvoll
1 # Forhandlingene i Karlstad
0 # Mossekonvensjonen
1 # Haakon 7. kommer til Norge
0 # Christian Frederik velges til konge
1 # Folkeavstemning om unionen
0 # Freden i Kiel
1 # Norge får eget utenriksdepartement
0 # Unionen med Danmark tar slutt` }
  ],
  rask: `Utløste bruddet # konsulatsaken # flaggstriden|målstriden|Alta-saken
Statsminister i 1905 # Michelsen # Sverdrup|Gerhardsen|Thrane
Forhandlet i # Karlstad # Kiel|Moss|Göteborg|Halden
Unionen oppløst dato # 7. juni # 17. mai|14. januar|4. november
Ny konge # Haakon 7. # Olav 5.|Oscar 2.|Karl Johan
Ga fra seg Norge i 1905 # Oscar 2. # Haakon 7.|Karl Johan|Fredrik 6.
Må ha støtte i tinget # parlamentarisme # enevelde|voldgift|veto`
});
FIG.f_begge = () => toKilder(FIG.f_norsk(), FIG.f_sven());
}
