/* Mat og helse, 5. trinn, del 1: trygt og godt på kjøkkenet, og oppskriften. Formatet står i OPPSKRIFT.md, og planen i plan/mathelse-5.js.
   Del 2 (mathelse-5b.js) er smak og næring, og del 3 (mathelse-5c.js) er valg, rester, konservering og måltider i verden. */
{
/* ---------- Hjelpere (de samme står i alle mathelse-5-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅ][a-zæøå ]/.test(s) && !/^(Norge|Norsk Folkemuseum|Kristiansund|Lofoten|Etiopia|Eritrea|India|Japan|Mexico|Tyrkia|Italia|Marokko|Nigeria|Korea|Peru|Ikeda|Nøkkelhullet)(?![a-zæøå])/.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const femte = o => ferdighet({ fag: "mathelse", trinn: 5, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1, vis = t => t }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => String(x.t).replace(/^[@!]?\w+=/, ""), bit = x => vis(x.t);
  return {
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(navn(x)), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(bit), feil: nei.map(bit), hint, losning: `Riktig: ${ja.map(x => sit(navn(x))).join(", ")}.\n` + nei.map(x => `${sit(navn(x))} er **ikke** med. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**. ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva betyr «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}** betyr: ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, j hva gjør den, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?", hva = "Hva heter delen med spørsmålstegnet?", stem = "Hva stemmer om delen med spørsmålstegnet?", trykk = x => `Trykk på **${x}**.` } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: trykk(x.navn), bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(liten1(x.f))}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(x.f)}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: hva, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}` }; },
    j: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: stem, fig: F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" }), svar: pkt(stor1(x.f)), feil: f.map(y => pkt(stor1(y.f))), hint: "Finn først ut hva delen heter.", losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, hvis: Object.fromEntries(f.map(y => [pkt(stor1(y.f)), `Det gjelder ${y.navn}.`])) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(liten1(x.f))}`).join("\n") }; }
  };
};
// Trykk på tegningen, skrevet for hånd: grad # spørsmål # nøkkel (eller nøkkel|nøkkel) # hint # forklaring
const trykkene = (bilde, tekst, o = {}, blant) => { const L = R(tekst); return (n, r) => { const [, sp, k, hint, los] = r.av(L.filter(x => x[0].includes(n))), l = D(k); return { type: "trykk", sp, bilde, svar: l.length > 1 ? l : l[0], ...(blant && { blant }), o, hint, losning: { t: los, f: F.bilde(bilde, { ...o, navn: l, lys: l }) } }; }; };
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge: ${D(l).map(liten1).join(" → ")}.` }; }; };
// Utvalg fra en liste med ferdige funksjoner: hver har g (gradene) og f(n, r)
const lista = l => (n, r) => r.av(l.filter(x => x.g.includes(n))).f(n, r);
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
// Bilder i svar og kurver: «gulrot=gulrot» viser matvaren, «@visp=visp» redskapet og «!dal=dal» retten
const bit = t => { const m = /^([@!]?)(\w+)=(.+)$/.exec(t); return m ? { f: (m[1] === "@" ? F.redskap : m[1] === "!" ? F.rett : F.mat)(m[2], { b: 84, alt: m[3] }), t: m[3] } : t; };
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];

/* ---------- Kryssmitte ---------- */
FIG.k_termo = g => F.steketermometer({ grader: +g, ting: "kylling", alt: "Et steketermometer i et kyllingstykke" });
FIG.k_skap = () => F.bilde("kjoleskapet", { alt: "Et kjøleskap med hyller, skuff og dør" });
FIG.k_fjol = () => F.bilde("korshygiene", { alt: "Rått kjøtt på én fjøl, grønnsaker på en annen og en vask i midten" });
FIG.k_salat = () => F.bilde("korshygiene", { utsnitt: [0, 0, 390, 156], alt: "Rått kjøtt på en fjøl, og salat på en annen fjøl ved siden av" });
// Glitter fra kylling til fjøl, mobil og salat: det samme som bakteriene gjør
const GLITTER = () => { const fg = ["#ffc83d", "#e2487a", "#2f8fd8", "#7a4fd0", "#2fa866"], stj = (x, y, s, i) => `<path d="M${x} ${y - s}l${s * .3} ${s * .7}l${s * .7} ${s * .3}l${-s * .7} ${s * .3}l${-s * .3} ${s * .7}l${-s * .3} ${-s * .7}l${-s * .7} ${-s * .3}l${s * .7} ${-s * .3}z" fill="${fg[i % 5]}" stroke="#1d1a2f" stroke-width=".8"/>`; return F.svg(330, 190, F.mat("kyllingfilet", { x: 4, y: 58, b: 96 }) + `<rect x="138" y="14" width="42" height="74" rx="7" fill="#2b3147" stroke="#1d1a2f" stroke-width="2"/><rect x="143" y="21" width="32" height="56" rx="3" fill="#bfe3f7"/>` + F.redskap("klut", { x: 122, y: 104, b: 84 }) + F.mat("salat", { x: 226, y: 52, b: 98 }) + `<g fill="none" stroke="#1d1a2f" stroke-width="2.4" stroke-dasharray="5 5" opacity=".7"><path d="M92 78Q112 52 132 52"/><path d="M92 122Q106 142 122 144"/><path d="M186 50Q210 54 226 76"/><path d="M206 146Q226 140 236 128"/></g>` + [[28, 82, 7], [52, 100, 6], [74, 84, 7], [150, 40, 6], [166, 60, 7], [146, 134, 7], [178, 150, 6], [250, 92, 7], [280, 76, 6], [292, 108, 7], [108, 56, 5], [210, 60, 5], [108, 140, 5], [222, 140, 5]].map((q, i) => stj(...q, i)).join(""), { alt: "Glitter reiser fra rå kylling til en mobil, en klut og til slutt til en salat" }); };
const kryK = kurvene(["Trygt", "Kan gi kryssmitte"], `
0 # Salaten kuttes før kyllingen. # Fjøla er ren når du kutter det som skal spises rått. # 123
0 # Den rå kyllingen får sin egen fjøl. # Da når ikke saften grønnsakene. # 123
0 # Hendene vaskes etter at noen har tatt i rå kjøttdeig. # Såpe og vann fjerner bakteriene før de flytter videre. # 123
0 # Den stekte kyllingen legges på et rent fat. # Fatet den lå rå på, kan ha bakterier. # 1234
0 # Det rå kjøttet ligger på nederste hylle. # Drypper det, treffer dryppet ingen annen mat. # 1234
0 # Rå fisk ligger i en tett boks i kjøleskapet. # Saften kommer ikke ut av boksen. # 1234
0 # Fjøla vaskes med såpe og varmt vann mellom kjøtt og agurk. # Har du bare én fjøl, er dette måten å gjøre det på. # 1234
0 # Kokken smaker med en ny skje hver gang. # Da kommer ingenting fra munnen ned i gryta. # 123
0 # Én klut brukes til benken og en annen til gulvet. # Skitt fra gulvet kommer aldri opp på benken. # 1234
0 # Kyllingen går rett fra pakken til fjøla uten å bli skylt. # Da spruter det ikke, og varmen i panna dreper bakteriene. # 2345
0 # Grilltanga byttes når kjøttet er ferdig stekt. # Tanga har tatt i rått kjøtt og må ikke ta i det ferdige. # 2345
0 # Marinaden fra den rå kyllingen koker godt før den blir saus. # Kokingen dreper bakteriene. # 345
0 # Fjøla tørker helt før den brukes igjen. # Bakterier trenger vann for å vokse. # 2345
0 # Jordbærene pakkes i en egen pose, vekk fra kyllingen. # Lekker kyllingpakka, går det ikke ut over bærene. # 2345
1 # Agurken kuttes på fjøla rett etter rå kylling. # Kjøttsaften på fjøla havner på agurken, som ikke blir varmet. # 123
1 # Ferdige burgere legges tilbake på fatet de lå rå på. # Bakteriene fra det rå kjøttet ligger igjen på fatet. # 1234
1 # Rå kylling skylles under springen. # Vannet spruter bakterier ut på benk, kopper og klær. # 1234
1 # Rått kjøtt ligger åpent på hylla over salaten. # Saften kan dryppe ned på salaten. # 123
1 # Kniven tørkes av på forkleet mellom kjøtt og tomat. # Bakteriene blir smurt utover, ikke fjernet. # 1234
1 # Samme klut tørker opp kjøttsaft og tørker av spisebordet. # Kluten bærer bakteriene med seg til bordet. # 1234
1 # Kokken tar på saltbøssa med kyllingsaft på fingrene. # Neste person som salter, får bakteriene på hendene. # 1234
1 # Samme gaffel snur den rå kyllingen og blander salaten. # Gaffelen flytter bakterier til mat som ikke varmes. # 1234
1 # Smaksskjeen går fra munnen og rett ned i gryta igjen. # Bakterier fra munnen havner i maten til alle. # 123
1 # Marinaden fra den rå kyllingen helles over salaten. # Marinaden er full av saft fra rå kylling. # 2345
1 # Noen svarer på mobilen mens de former rå kjøttkaker. # Skjermen får bakterier, og de kommer tilbake på rene hender senere. # 2345
1 # Fjøla får bare en skvett kaldt vann etter rå kylling. # Uten såpe og varmt vann blir mye sittende i sporene. # 2345
1 # De ferdige grønnsaksstavene legges i bollen kyllingen lå i. # Bollen må vaskes først. # 1234
1 # Pakka med rå kylling ligger oppå jordbærene i handleposen. # Lekker pakka, renner saften ned på bærene. # 2345
1 # Den samme fuktige kluten brukes en hel uke. # Bakterier trives i en fuktig klut som ligger lunt. # 345
`, { sp: "Hva er trygt, og hva kan gi kryssmitte? Sorter.", en: t => `Dette skjer på et kjøkken:\n\n«${t}»\n\nHva er det?`, alle: (k, i) => i ? "Velg alt som kan flytte bakterier over på mat som skal spises rå eller ferdig." : "Velg alt som er trygt.", hint: "Tenk på bakteriene som glitter. Hvor havner glitteret nå?" });
const kryQ = lesQ(`
12 # Hva er kryssmitte? # Bakterier flytter seg fra én matvare til en annen # Maten får altfor mye krydder av forskjellige slag|To retter blir blandet sammen på samme tallerken|Maten brenner seg fast i bunnen # Bakteriene kan reise med hender, kniv, fjøl, klut og kjøttsaft. # Tenk på hva som flytter seg.
12 # Hva bruker du for å fjerne bakterier fra hendene? # Såpe og lunkent vann # Bare kaldt vann ~ Fett og bakterier slipper dårlig uten såpe.|Et tørt håndkle ~ Da havner bakteriene på håndkleet.|Forkleet # Såpa løsner fett og skitt, og vannet skyller det bort. # Hva gjør du før du begynner å lage mat?
12 # Hvor lenge bør håndvasken vare? # 40–60 sekunder # 5 sekunder ~ Da rekker du ikke mellom fingrene og tomlene.|10 minutter|1 time # Hele vasken med skylling og tørking tar 40–60 sekunder. # Du skal rekke fingertupper, tomler og mellom fingrene.
12 # Hvor i kjøleskapet bør rå kylling ligge? # Nederst # Øverst ~ Drypper det, renner saften ned på alt under.|I døra|Oppå salaten # Nederst kan den ikke dryppe på annen mat. # Hvilken vei renner saft? # k_skap
123 # Du har bare én skjærefjøl. Hva skal du kutte først? # Agurken til salaten # Den rå kyllingen ~ Da må fjøla vaskes før agurken.|Samme hva|Den rå fisken # Det som spises rått, kuttes først, mens fjøla er ren. # Hva blir ikke varmet opp?
123 # Hvorfor er det tryggest å kutte grønnsaker før kjøtt? # Fjøla er ren når grønnsakene kuttes # Grønnsaker er tyngre å kutte|Kjøttet blir fortere varmt|Kniven blir da skarpere # Kjøttsaft på fjøla ville havnet på mat som ikke skal varmes. # Hva ligger igjen på fjøla etter kjøttet?
123 # Hva dreper bakteriene i rå kylling? # Varmen når den stekes godt # Kaldt vann rett fra springen ~ Kaldt vann flytter bare på bakteriene.|Mye salt og pepper|Å ligge i kjøleskapet ~ Kulda gjør at de vokser sakte, men de dør ikke. # Når kyllingen er 75 °C tvers gjennom, er den trygg. # Tenk på hva som skjer i panna.
23 # Hvor varm må kyllingen være inni for å være trygg? # 75 °C # 37 °C ~ Det er kroppstemperatur. Der trives bakteriene.|50 °C ~ Under 60 °C kan mange bakterier fortsatt leve.|100 °C ~ Så varm trenger den ikke å bli. Da blir den tørr. # 75 °C tvers gjennom er regelen for kylling og kjøttdeig. # Tallet er høyere enn 60 og lavere enn 80.
23 # Hvorfor skal du ikke skylle rå kylling? # Vannet spruter bakterier utover # Kyllingen blir for våt|Kyllingen mister all smaken|Vannet gjør kyllingen seig # Sprutene er så små at du ikke ser dem, og de når langt utover benken. Varmen i panna gjør jobben. # Hva skjer når en vannstråle treffer noe?
23 # Hvorfor må fjøla tørkes helt etter vask? # Bakterier trenger vann for å vokse # Vann på fjøla gjør at kniven blir sløv|Vannet gir en rar smak til grønnsakene|Treet mister fargen # På en tørr fjøl får bakteriene dårlige vilkår. # Hva trenger alt som lever?
23 # Kluten på benken lukter surt. Hva betyr det? # Den er full av bakterier og må byttes # Den trenger mer såpe ~ Såpe på kluten hjelper ikke nok når den er full av bakterier.|Den er ny og må luftes|Den er for tørr # Lukta kommer fra bakterier som har formert seg. Klutene bør byttes ofte og vaskes på minst 60 °C. # Hva lager lukt i en fuktig klut?
234 # Kjøttsaft drypper på salaten i kjøleskapet. Hva er lurt? # Kaste det saften har truffet # Skylle salaten raskt og servere den ~ Du får ikke bort alle bakteriene, og salaten skal ikke varmes.|Legge salaten i fryseren en time ~ Kulde dreper ikke bakteriene.|Ha på mye dressing # Salaten blir ikke varmet, så bakteriene lever når den spises. # Blir salaten varmet opp før den spises? # k_salat
234 # Hvilken mat er kryssmitte farligst for? # Mat som ikke skal varmes etterpå # Mat som skal koke lenge ~ Kokingen dreper bakteriene.|Mat som er både tørr og salt|Mat som ligger i fryseren # Varmen er den siste sperra. Salat, brød og frukt har ikke den sperra. # Hva skjer med bakterier i en gryte som koker?
234 # Når må hendene vaskes på nytt mens du lager mat? # Etter at du har tatt i rått kjøtt # Etter at du har rørt i en ren kjele|Etter at du har lest oppskriften ferdig|Bare når de ser skitne ut ~ Bakterier er for små til å ses. # Vask også når du har vært på do, hostet, pusset nesa eller brukt mobilen. # Hva kan ha satt bakterier på fingrene?
234 # Du har marinert kylling i en bolle. Hva gjør du med marinaden som er igjen? # Kaster den eller koker den godt # Heller den over salaten ~ Den er full av saft fra rå kylling.|Smaker på den ~ Da får du i deg bakterier fra rå kylling.|Sparer den til neste uke # Marinaden har bakterier fra kyllingen. Koker den godt, er den trygg som saus. # Hva har ligget i bollen?
234 # Hvorfor er kjøttdeig mer utsatt enn en hel biff? # Bakteriene er malt inn i kjøttet # Kjøttdeig er alltid eldre|Biffen inneholder mer salt|Kjøttdeig er kaldere enn biff # På en hel biff sitter bakteriene utenpå, der panna er varm. I kjøttdeig er de blandet inn, så den må stekes helt gjennom. # Hva gjør kverna med overflaten av kjøttet?
345 # En kokk bruker rød fjøl til kjøtt og grønn til grønnsaker. Hva er poenget? # Fjølene blir ikke byttet om # Rød farge dreper bakterier|Grønnsakene blir penere på grønt|Kniven sklir mindre på rødt # Fargene er en huskeregel. De gjør det lett for alle på kjøkkenet å velge riktig. # Tenk på et kjøkken der mange jobber samtidig. # k_fjol
345 # Kyllingen i panna viser 62 °C inni. Hva gjør du? # Steker den til den når 75 °C # Serverer den med en gang ~ 62 °C er ikke nok til å stole på.|Skyller den i varmt vann|Lar den bli kald på benken # Regelen er 75 °C tvers gjennom i den tykkeste delen. # Sammenlign med tallet for trygg kylling. # k_termo:62
345 # Hvor stikker du steketermometeret for å være sikker? # Midt i det tykkeste stykket # Rett under skinnet, ytterst ~ Ytterst blir maten varm først.|Helt ute i den tynneste enden ~ Den tynne enden er ferdig lenge før midten.|I fettet i panna # Midten blir varm sist. Er den varm nok, er resten det også. # Hvor kommer varmen til slutt?
345 # Rasmus sier: «Kyllingen ser ren ut, så den har ingen bakterier.» Hva er feil? # Bakterier er for små til å ses # Kylling er aldri ren å se på|Bakterier sitter bare på grønnsaker|Bakterier er synlige som hvite prikker # Du trenger mikroskop for å se dem. Derfor vasker vi oss etter regler, ikke etter hva vi ser. # Hvor store er bakterier?
345 # Hvorfor hjelper det ikke å legge salat med kjøttsaft i fryseren? # Kulde stopper bakteriene, men dreper dem ikke # Kulde får bakteriene til å vokse enda fortere enn før|Salaten blir varmere av å ligge i fryseren|Kjøttsaft kan ikke fryse # Når salaten tiner, våkner bakteriene igjen. Bare varme dreper dem. # Hva skjer med bakterier når det blir kaldt?
45 # Gjestene kommer om ti minutter, og fjøla har spor av rå kylling. Agurken er ikke kuttet. Hva er best? # Kutte agurken på en ren tallerken # Snu fjøla og kutte på baksiden ~ Saft kan ha rent rundt kanten, og benken under blir forurenset.|Tørke fjøla med kluten ~ Da får du bakterier på kluten også.|Kutte agurken og salte den godt # En ren tallerken har ikke vært i nærheten av kyllingen. Fjøla venter til oppvasken. # Hva er helt rent akkurat nå?
45 # Tre av fire i en familie ble syke etter grillfesten. Alle spiste kylling som var godt stekt. De tre syke spiste også salat. Hva er mest sannsynlig? # Salaten fikk bakterier fra rå kylling # Kyllingen var stekt altfor lenge på grillen|Alle blir syke av å spise salat|Den friske spiste for lite # Det som skiller de syke fra den friske, er salaten. Den kan ha ligget på samme fjøl som den rå kyllingen. # Hva spiste de syke som den friske ikke spiste?
45 # Hvilken plan gir minst oppvask og er likevel trygg? # Brød, så grønt, så kylling på samme fjøl # Kylling, så grønt, så brød på samme fjøl ~ Kjøttsaften følger med til maten som ikke varmes.|Alt på én gang på samme fjøl|Kylling på brødbrettet, så brødet # Går du fra det reneste til det som må stekes, holder det med én fjøl. # Hva må aldri komme etter kyllingen?
45 # Hvorfor er kryssmitte lett å overse? # Maten ser, lukter og smaker som før # Maten blir alltid grønn av det|Den skjer bare på store restauranter|Den skjer bare om vinteren # Ingenting røper at bakteriene har flyttet seg. Derfor må rekkefølgen og vasken sitte som en vane. # Kunne du ha sett det på salaten?
45 # Du skal lage wok med kylling til deg selv og uten kjøtt til en venn som er vegetarianer. Hva er lurest? # Steke grønnsakene ferdig først og ta av til vennen # Steke alt sammen og plukke ut kyllingbitene fra vennens porsjon ~ Da har grønnsakene stekt sammen med kjøttet, og det vil mange vegetarianere ikke ha.|Steke kyllingen først i samme panne som grønnsakene|Bruke samme skje i begge til slutt # Da får vennen mat som aldri har vært borti kjøttet. # Hva må skje før kyllingen kommer i panna?
`);
const kryP = lesP(`
12 # Du vasker hendene etter at du har tatt i rått kjøtt # Du kan vente med å vaske hendene til maten er ferdig
12 # Rått kjøtt og salat skal ikke dele fjøl uten vask imellom # Rått kjøtt og salat kan dele fjøl hvis du kutter fort
12 # Ferdigstekt mat legges på et rent fat # Ferdigstekt mat kan ligge på fatet fra det rå kjøttet
123 # Bakterier er så små at du ikke ser dem # Bakterier vises som små prikker på maten
123 # Du bruker ny skje når du smaker på nytt # Du kan bruke samme skje så lenge du slikker den ren
123 # Rå kylling skal ikke skylles # Rå kylling skal skylles godt før den stekes
234 # Kylling skal være 75 °C tvers gjennom # Kylling er trygg når den er brun utenpå
234 # Kluten skal byttes ofte og vaskes på minst 60 °C # Kluten er ren så lenge den brukes hver dag
234 # Hendene kan flytte bakterier til saltbøssa # Bakterier kan bare flytte seg mellom matvarer
234 # Kulde gjør at bakterier vokser sakte # Kulde dreper alle bakterier
345 # Brød og frukt kan få bakterier fra en skitten fjøl # Tørr mat kan ikke få kryssmitte
345 # En tørr fjøl gir bakteriene dårlige vilkår # En fuktig fjøl er renere enn en tørr fjøl
345 # Godt kokt marinade er trygg som saus # Rå marinade er trygg hvis det er sitron i den
345 # Kryssmitte er farligst for mat som ikke skal varmes # Kryssmitte er farligst for mat som skal koke lenge
45 # Rekkefølgen på arbeidet kan stoppe kryssmitte # Kryssmitte kan bare stoppes med spesielle såper
45 # Smitten kan gå gjennom flere hender og ting # Smitten stopper alltid ved den første tingen
`);
// Smittesporet: hvem tok på hva før og etter håndvasken?
const KRTING = [["kjøleskapdøra", "på kjøleskapdøra"], ["saltbøssa", "på saltbøssa"], ["mobilen", "på mobilen"], ["skuffen", "på skuffen"], ["oljeflaska", "på oljeflaska"], ["håndkleet", "på håndkleet"], ["brødboksen", "på brødboksen"], ["vannglasset", "på vannglasset"], ["bryteren til vifta", "på bryteren til vifta"], ["krydderglasset", "på krydderglasset"], ["fruktskåla", "på fruktskåla"], ["stolen", "på stolen"], ["kjøkkenvekta", "på kjøkkenvekta"]];
const krySpor = (n, r) => {
  const na = r.av(NAVN), raa = r.av(["skjærer rå kylling", "former kjøttkaker av rå kjøttdeig", "legger rå kylling i marinade", "deler opp rå kylling til wok"]), l = r.trekk(KRTING, n < 3 ? 4 : 5), k = r.hel(2, l.length - 2), f = l.slice(0, k), e = l.slice(k);
  return { type: "flervalg", sp: `${na} ${raa}. Så tar ${na} ${og(f.map(x => x[1]))}.\n\nEtterpå vasker ${na} hendene godt med såpe. Så tar ${na} ${og(e.map(x => x[1]))}.\n\nHvilke ting kan ha fått bakterier fra det rå kjøttet?`, riktige: f.map(x => x[0]), feil: e.map(x => x[0]), hint: "Finn stedet i teksten der hendene blir vasket. Hva skjedde før det?", losning: `Før håndvasken tok ${na} ${og(f.map(x => x[1]))}. Der kan det sitte bakterier nå, så det må vaskes av. Etter håndvasken var hendene rene.` };
};
const kryKjede = (n, r) => {
  const [a, b] = r.trekk(NAVN, 2), raa = r.av(["rå kylling", "rå kjøttdeig"]), t = r.av([["kjøleskapdøra", "åpner kjøleskapet"], ["kranen", "skrur på kranen"], ["saltbøssa", "salter eggene"], ["skuffen", "henter en kniv i skuffen"], ["mobilen", "låner mobilen"]]), m = r.av([["eplet", "spiser et eple"], ["brødskiva", "smører seg ei brødskive"], ["gulrota", "spiser en gulrot"], ["pæra", "spiser ei pære"], ["agurkskiva", "tar ei agurkskive"]]);
  return { type: "rekke", sp: `${a} lager mat med ${raa} og tar på **${t[0]}** uten å vaske hendene. Litt senere kommer ${b}, ${t[1]} og ${m[1]}.\n\nHvilken vei kan bakteriene ha gått?`, svar: [stor1(raa), `Hendene til ${a}`, stor1(t[0]), `Hendene til ${b}`, stor1(m[0])], hint: "Begynn der bakteriene var først.", losning: `${stor1(raa)} → hendene til ${a} → ${t[0]} → hendene til ${b} → ${m[0]}. Én håndvask hadde brutt kjeden, både hos ${a} og hos ${b}.` };
};
// Ett steg i oppskriften er byttet ut med noe som kan gi kryssmitte
const KRFEIL = [
  ["Kyllingwok", ["Kutt alle grønnsakene i strimler på en ren fjøl", "Kutt kyllingen på en egen fjøl", "Vask hendene med såpe", "Stek kyllingen til den er 75 °C inni", "Legg kyllingen på et rent fat"], [[1, "Kutt kyllingen, og så resten av grønnsakene", "Grønnsakene får kjøttsaft på seg. Kutt alt det grønne først."], [2, "Tørk hendene på håndkleet", "Bakteriene blir sittende på hendene og kommer på håndkleet også."], [4, "Legg kyllingen tilbake på fatet den lå rå på", "Fatet har fortsatt saft fra den rå kyllingen."]]],
  ["Hjemmelagde burgere", ["Vask hendene før du begynner", "Bland kjøttdeig, salt og pepper med rene hender", "Vask hendene etter formingen", "Stek burgerne tvers gjennom", "Skyll og kutt tomaten på en ren fjøl"], [[2, "Hent brødet mens du har kjøttdeig på hendene", "Brødet varmes ikke nok til at bakteriene dør."], [3, "Smak på den rå kjøttdeigen", "Rå kjøttdeig kan ha bakterier som gjør deg alvorlig syk."], [4, "Kutt tomaten på fjøla kjøttdeigen lå på", "Tomaten spises rå, så bakteriene følger med i burgeren."]]],
  ["Kyllingsalat", ["Skyll salaten og la den renne av seg i en ren sil", "Stek kyllingen til den er 75 °C inni", "Skjær den stekte kyllingen på en ren fjøl", "Bland dressingen i en ren kopp", "Ha kyllingen over salaten"], [[2, "Skjær den stekte kyllingen på fjøla den lå rå på", "Den ferdige kyllingen får bakterier på seg igjen."], [3, "Lag dressing av marinaden kyllingen lå i", "Marinaden har saft fra rå kylling og blir ikke kokt."], [0, "Legg salaten i vasken der kyllingen ble skylt", "Vasken har bakterier etter skyllingen, og salaten skal ikke varmes."]]],
  ["Taco med kjøttdeig", ["Riv osten og kutt grønnsakene", "Ha kjøttdeigen rett fra pakka og i den varme panna", "Vask hendene etter kjøttdeigen", "Stek til kjøttet er gjennomstekt", "Sett alt på bordet med egne skjeer"], [[4, "La alle ta med skjeen fra den rå kjøttdeigen", "Skjeen har vært i rått kjøtt."], [2, "Riv resten av osten med kjøttdeig på fingrene", "Osten skal ikke varmes, så bakteriene følger med."], [3, "Stek til omtrent halvparten er brunt", "Rå kjøttdeig er ikke trygg. Alt må stekes helt gjennom."]]],
  ["Grillspyd med kylling", ["Kutt paprika og løk først, på en ren fjøl", "Træ på kyllingen med rene hender", "Vask hendene etterpå", "Grill til kyllingen er 75 °C inni", "Ta spydene av med ei ren tang"], [[4, "Ta spydene av med tanga fra de rå spydene", "Tanga har rørt rå kylling. Bytt eller vask den."], [2, "Dekk bordet mens du har kyllingsaft på hendene", "Tallerkener og bestikk får bakterier på seg."], [3, "Grill til kyllingen er svart utenpå", "Fargen utenpå sier ingenting om hvor varm den er inni."]]],
  ["Fiskesuppe", ["Skrell og kutt poteter, gulrot og løk", "Kok grønnsakene møre i kraften", "Skjær fisken på en ren fjøl", "La fisken trekke i suppa til den flaker seg", "Kutt gressløk til pynt på en ren fjøl"], [[4, "Kutt gressløk til pynt på fjøla fra fisken", "Gressløken strøs på til slutt og blir ikke varmet nok."], [2, "Tørk opp fiskesaften med kluten til bordet", "Kluten tar med seg bakterier til bordet."]]]
];
const kryFeil = (n, r) => { const [navn, steg, feil] = r.av(KRFEIL), [i, t, h] = r.av(feil), l = steg.map((s, j) => j === i ? t : s); return { type: "valg", sp: `Oppskriften på **${liten1(navn)}** har ett steg som kan gjøre folk syke. Hvilket?`, valg: l, svar: t, hint: "Følg det rå kjøttet eller fisken fra steg til steg. Hva kommer det borti?", losning: `${pkt(t)} ${h}\nBedre: ${pkt(steg[i])}` }; };
const kryGrad = (n, r) => { const g = r.hel(52, 73), ting = r.av([["kylling", "kyllingen"], ["kjottdeig", "kjøttkaka"]]); return { type: "tall", sp: `Termometeret står midt i ${ting[1]}. Hvor mange grader mangler før den er trygg?`, fig: F.steketermometer({ grader: g, ting: ting[0], alt: "Et steketermometer i maten. Les av tallet" }), svar: 75 - g, enhet: "°C", hint: "Den skal bli 75 °C tvers gjennom.", losning: `75 − ${g} = **${75 - g}**. Den må steke litt til.` }; };
const kryRekke = rekkene(`
12 # Hva gjør du først når du skal lage mat? Sett i rekkefølge. # Sett opp håret og brett opp ermene|Vask hendene med såpe|Kutt grønnsakene|Kutt kjøttet # Rene hender kommer før maten.
123 # Du har én fjøl. Sett arbeidet i trygg rekkefølge. # Skjær brødet|Kutt agurken|Kutt den rå kyllingen|Vask fjøla # Begynn med det som er tørt og rent. # Brødet er tørt og rent, agurken spises rå, og kyllingen kommer sist. Da trenger fjøla bare én vask.
234 # Slik vasker du ei fjøl etter rå kylling. Sett i rekkefølge. # Skrap av matrestene|Vask med såpe og varmt vann|Skyll|Tørk helt tørr # Hva må bort før såpa kan virke?
234 # Slik handler og lagrer du kylling trygt. Sett i rekkefølge. # Ta kyllingen til slutt i butikken|Pakk den i egen pose|Legg den nederst i kjøleskapet|Stek den før datoen går ut # Kyllingen skal være varm så kort tid som mulig. # Rå kylling bør være ute av kulda så kort tid som mulig.
345 # Du har rå kylling på hendene. Hvordan kommer du deg til vasken uten å spre bakterier? # Åpne kranen med albuen|Såp inn hendene|Skyll av såpa|Tørk med rent papir|Skru av kranen med papiret # Hva må du åpne før du kan vaske deg? # Albuen og papiret gjør at kranen ikke får bakterier, og at de rene hendene ikke får dem tilbake.
345 # Lag kyllingspyd og salat uten kryssmitte. Sett i rekkefølge. # Kutt salaten og sett den kaldt|Træ kyllingen på spyd|Vask hendene, fjøla og kniven|Grill spydene til 75 °C|Legg spydene på et rent fat # Hva skal ikke varmes?
`);
const HVSTEG = ["Skyll hendene i lunkent vann", "Ta såpe", "Gni mellom fingrene", "Gni tomlene", "Gni fingertuppene", "Skyll og tørk"];
const kryVask = (n, r) => { const l = r.trekk([0, 1, 2, 3, 4, 5], 1), p = [1, 2, 3, 4, 5, 6]; if (n < 2 || r.sjanse(.5)) return { type: "rekke", sp: "Sett bildene av håndvasken i rekkefølge.", svar: r.av([[1, 2, 3, 6], [1, 2, 4, 6], [1, 2, 5, 6]]).map(i => ({ f: F.bildesteg("handvask", i, { b: 110, alt: HVSTEG[i - 1] }), t: HVSTEG[i - 1] })), hint: "Såpa trenger våte hender. Hva gjør du helt til slutt?", losning: "Først vann, så såpe. Gni godt, og avslutt med å skylle og tørke." }; const i = l[0]; return { type: "valg", sp: "Hva skjer på dette bildet av håndvasken?", fig: F.bildesteg("handvask", i + 1, { b: 200, alt: "Ett av stegene i håndvasken" }), svar: HVSTEG[i], feil: r.trekk(HVSTEG.filter((x, j) => j !== i), 3), hint: "Se på hvilken del av hånda som blir vasket.", losning: `Bildet viser: ${pkt(liten1(HVSTEG[i]))} Hele vasken tar 40–60 sekunder.` }; };
const kryT = trykkene("korshygiene", `
123 # Trykk på maten som har fått kjøttsaft på seg uten at noen mente det. # salat # Hva på bildet skal spises rått? # Salaten har fått saft fra det rå kjøttet. Den blir ikke varmet, så bakteriene lever når den spises.
123 # Trykk på det som må skje mellom kjøttet og grønnsakene. # vask # Hva fjerner bakterier? # Vask med såpe og varmt vann stopper bakteriene mellom de to fjølene.
123 # Trykk på fjøla til det rå kjøttet. # rodfjol # Den har en egen farge. # Den røde fjøla er bare til rått kjøtt.
234 # Trykk på fjøla der du kan kutte agurk til salaten. # gronnfjol # Hvilken fjøl har aldri rørt kjøtt? # Den grønne fjøla er bare til grønt og har aldri vært borti rått kjøtt.
234 # Trykk på det du egentlig ikke kan se på et kjøkken. # bakterier # Tegningen viser noe som er forstørret veldig mye. # Bakterier er så små at du trenger mikroskop. Tegningen viser dem i kjempestørrelse.
`, {}, ["kjott", "salat", "rodfjol", "vask", "gronnfjol", "bakterier"]);
femte({
  id: "mh5-kryssmitte", kap: "Trygt og godt på kjøkkenet", navn: "Kryssmitte", ikon: "🧼", om: "Stopp bakteriene som reiser fra kylling til salat.",
  forklar: () => [
    { t: "Har du noen gang laget kort med glitter? Snart sitter det glitter på døra, på mobilen og i håret. Bakterier fra maten flytter seg på samme måte. Forskjellen er at du **ikke ser** dem.", f: GLITTER() },
    { t: "Rått kjøtt, og særlig rå kylling, kan ha bakterier som gjør folk syke. Steker du kyllingen, dør de. Men salaten blir ikke stekt! Når bakterier flytter seg fra én matvare til en annen, heter det **kryssmitte**. Trykk på delene, og finn veien fra kjøttet til salaten.", f: F.bilde("korshygiene", { utforsk: true }) },
    { t: "Rekkefølgen er det smarteste trikset. Kutt først det som skal spises **rått**, mens fjøl og kniv er rene. Ta kjøttet **til slutt**. Da trenger du ikke å vaske opp midt i matlagingen.", f: F.flyt(["Brød og frukt", "Grønnsaker", "Rått kjøtt", "Oppvask"]) },
    { t: "Hendene reiser mest av alt. Vask dem før du begynner, etter rått kjøtt, og når du har vært på do, hostet eller brukt mobilen. Bruk såpe og lunkent vann i **40–60 sekunder**, og husk tomlene og fingertuppene.", f: F.bilde("handvask", { navn: true }) },
    { t: "Mange tror at rå kylling må skylles. Det gjør vondt verre: Vannet **spruter** bakterier ut på benken og klærne dine. Det er varmen som gjør jobben. Kylling er trygg når den er **75 °C** tvers gjennom, også midt i det tykkeste stykket.", f: F.steketermometer({ grader: 75, ting: "kylling", alt: "Termometeret i kyllingen viser 75 grader" }) },
    { t: "Kluten er en snikende smittespreder. Bakterier vokser best når det er **fuktig og lunt**. Bytt klut ofte, vask den på minst 60 °C, og bruk aldri samme klut på benk og gulv. Fjøla skal vaskes med såpe og varmt vann og tørke **helt**.", f: kol(F.redskap("klut", { b: 120, alt: "En kjøkkenklut" }), F.redskap("sape", { b: 110, alt: "Såpe" }), F.redskap("skjaerefjol", { b: 140, alt: "En skjærefjøl" })) },
    { t: "Nå kan du prøve i praksis! I denne woken er rekkefølgen trygg: grønnsakene først, kyllingen etterpå, og så et **rent** fat til den stekte kyllingen. Lag den sammen med en voksen.", f: F.oppskrift({ tittel: "Kyllingwok", porsjoner: 4, tid: "35 min", voksen: "ved komfyren og med kniven", bilde: F.rett("wok", { b: 150, alt: "En wok med grønnsaker" }), ting: [[3, "dl", "ris"], [6, "dl", "vann til risen"], [2, "", "gulrøtter"], [1, "", "paprika"], [1, "", "liten brokkoli"], [2, "fedd", "hvitløk"], [400, "g", "kyllingfilet"], [2, "ss", "rapsolje"], [3, "ss", "soyasaus"]], utstyr: ["to skjærefjøler", "kniv", "wok eller stor stekepanne", "kjele med lokk"], steg: ["Vask hendene. Kok opp ris og vann, legg på lokk, og la det stå på svak varme i ca. 20 minutter.", "Kutt gulrot og paprika i tynne strimler og brokkolien i små buketter. Finhakk hvitløken.", "Kutt kyllingen i strimler på en **egen** fjøl. Sett fjøl og kniv til oppvask, og vask hendene.", "Stek kyllingen i olje på ganske sterk varme i 5–6 minutter, til den er 75 °C og hvit tvers gjennom. Legg den på et **rent** fat.", "Stek gulrot og brokkoli i 3 minutter. Ha i paprika og hvitløk, og stek i 1 minutt til.", "Ha i kyllingen og soyasausen, rør i 1 minutt, og server med risen."], tips: "Bytt kyllingen med tofu eller kikerter hvis noen ikke spiser kjøtt. Vanlig soyasaus har hvete i seg, så bruk glutenfri ved cøliaki." }) },
    { t: "Husk: **Grønt før kjøtt. Vask hendene etter rått kjøtt. Rent fat til ferdig mat.** Neste gang du er på et kjøkken, kan du være detektiv: Hvor ville glitteret ha havnet?" }
  ],
  oppgave: blanding(["svqqpbbtv", "sfqqpbtrlk", "sfqqkttrmle", "qqqpkeerlmf", "qqqeelprkf"], { s: kryK.s, v: kryK.v, f: kryK.f, q: spm(kryQ, "Tenk på bakteriene som glitter. Hvor havner glitteret nå?"), p: sanne(kryP, "Hvor kan bakteriene flytte seg?"), b: kryVask, t: kryT, r: kryRekke, k: krySpor, l: kryKjede, e: kryFeil, m: kryGrad })
});

/* ---------- Kniv og kutteteknikker ---------- */
FIG.n_kutt = k => F.bilde("kutt", { spor: k, alt: "Seks bilder av grønnsaker som er kuttet på ulike måter. Ett er merket med spørsmålstegn" });
FIG.n_tek = k => F.bilde("skjaereteknikk", { ...(k && { spor: k }), alt: "To hender som skjærer en gulrot på ei skjærefjøl" });
FIG.n_vippe = () => F.bilde("vippegrep", { alt: "To hender og en kniv som hakker urter" });
FIG.n_tunnel = () => F.bilde("tunnelgrep", { alt: "En hånd holder ei rund grønnsak mens kniven går under" });
FIG.n_ulik = () => { const g = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="5" fill="#f2892e" stroke="#8a4310" stroke-width="2"/><path d="M${x + b * .25} ${y + 5}v${h - 10}M${x + b * .6} ${y + 5}v${h - 10}" stroke="#ffb35c" stroke-width="2"/>`; return F.svg(300, 130, `<rect x="8" y="8" width="136" height="112" rx="12" fill="#e9c48f" stroke="#8a5a2b" stroke-width="2"/><rect x="156" y="8" width="136" height="112" rx="12" fill="#e9c48f" stroke="#8a5a2b" stroke-width="2"/>` + g(20, 24, 20, 20) + g(60, 20, 62, 44) + g(26, 76, 40, 32) + g(92, 86, 18, 18) + [[172, 24], [212, 24], [252, 24], [172, 58], [212, 58], [252, 58], [172, 92], [212, 92], [252, 92]].map(([x, y]) => g(x, y, 20, 18)).join(""), { alt: "To skjærefjøler med gulrotbiter. Til venstre er bitene ulike, til høyre er de like" }); };
const knvK = kurvene(["Trygg bruk", "Kan ende med kutt"], `
0 # Fingertuppene er trukket inn i en bjørneklo. # Da er det knokene som møter bladet, ikke fingertuppene. # 123
0 # Kniven bæres med spissen ned langs siden. # Støter du borti noen, peker ikke spissen mot dem. # 123
0 # En fuktig klut ligger under skjærefjøla. # Fjøla sklir ikke, og da sklir ikke kniven heller. # 1234
0 # Gulrota deles på langs, så den får ei flat side ned. # En flat bit ruller ikke. # 1234
0 # Kniven vaskes for hånd og legges til tørk med en gang. # Ingen stikker hånda ned på et blad de ikke ser. # 1234
0 # Kokken legger kniven fra seg mens han prater. # Han ser på maten når han skjærer, og på folk når han prater. # 123
0 # Kniven rekkes til en annen ved å legge den på benken. # Den andre kan ta skaftet selv. # 1234
0 # Kniven er skarp og skjærer uten at du må presse. # Du trenger mindre kraft, og da har du bedre kontroll. # 2345
0 # Kokken tar et skritt tilbake når kniven faller. # En kniv på gulvet kan plukkes opp etterpå. Prøver du å gripe den i lufta, kutter du deg. # 2345
0 # Løken holdes med tunnelgrep når den deles i to. # Fingrene er på hver side, og kniven går under. # 1234
0 # Kokken stopper og tørker hendene når de er blitt våte. # Våte hender glir på skaftet. # 2345
0 # Den ene hånda skjærer, og den andre har klogrep hele tiden. # Begge hendene har en jobb. # 2345
1 # Fingrene ligger rett ut foran bladet. # Fingertuppene er det første kniven treffer. # 123
1 # Kniven ligger i oppvaskvannet under skummet. # Den neste som stikker hånda ned, ser den ikke. # 123
1 # Noen løper med en kniv i hånda. # Faller du, vet du ikke hvor kniven havner. # 123
1 # Kokken prøver å gripe en kniv som faller. # Et fallende blad er farlig. Flytt føttene og la den falle. # 1234
1 # Kniven brukes til å åpne en boks. # Spissen glir lett. Bruk boksåpner. # 1234
1 # Fjøla ligger på en blank, våt benk. # Den kan skli mens du skjærer. # 1234
1 # En hel, rund løk skjæres mens den ruller. # Runde ting må ligge stødig før du skjærer. # 1234
1 # Kniven er så sløv at kokken må presse hardt. # Når du presser, sklir kniven lettere og går lenger enn du ville. # 2345
1 # Kniven peker ut over kanten av benken. # Noen kan gå på den eller dytte den ned. # 1234
1 # Kokken holder eplet i hånda og skjærer mot håndflaten. # Kniven går rett mot hånda når den kommer gjennom. # 1234
1 # Kokken ser på en video mens kniven går. # Øynene må følge kniven og fingrene, også når du har øvd mye. # 345
1 # Kokken skynder seg fordi gjestene venter. # Fart kommer av øvelse. Den som stresser, mister kontrollen. # 2345
`, { sp: "Er dette trygg bruk av kniv? Sorter.", en: t => `Slik er det på et kjøkken:\n\n«${t}»\n\nHva er det?`, alle: (k, i) => i ? "Velg alt som kan ende med at noen kutter seg." : "Velg alt som er trygg bruk av kniv.", hint: "Hvor er fingrene, og hva skjer hvis noe sklir?" });
const knvB = begreper(`
bjørneklo # grepet der fingertuppene er trukket inn og knokene styrer kniven # 12345
tunnelgrep # hånda holder på begge sider mens kniven går under # 12345
vippegrep # spissen blir på fjøla mens skaftet går opp og ned # 12345
skiver # flate, tynne biter på tvers # 123
staver # lange biter som er lette å dyppe # 123
terninger # små kuber med like lange sider # 1234
strimler # lange og svært tynne biter # 12345
finhakk # så små biter at du nesten ikke kan telle dem # 12345
båter # biter som ligner halvmåner når noe rundt deles fra midten # 12345
eggen # den skarpe kanten på knivbladet # 345
skaftet # delen av kniven du holder i # 234
kokkekniv # stor kniv med bredt blad til det meste # 12345
brødkniv # lang kniv med tagger som sager gjennom skorpa # 12345
skreller # redskap som tar av skallet i tynne strimler # 1234
rivjern # redskap med hull som lager strimler av ost og gulrot # 1234
skjærefjøl # plata du skjærer på, så benken og kniven blir spart # 123
julienne # kokkeord for strimler så tynne som fyrstikker # 45
`);
const KUTT = [["skiver", "skiver"], ["staver", "staver"], ["terninger", "terninger"], ["strimler", "strimler"], ["finhakk", "finhakk"], ["baater", "båter"]];
const knvD = delene("skjaereteknikk", `
klo # bjørneklo # Hånda som holder maten, med fingrene bøyd inn. # 123
knoker # knokene # De styrer bladet og er det nærmeste kniven kommer. # 1234
tupper # fingertuppene # De er trukket inn, så kniven ikke når dem. # 1234
spiss # spissen av kniven # Den har kontakt med fjøla mens du skjærer. # 234
grep # grepet om skaftet # Hånda holder fast og styrer kraften. # 123
skiver # skivene # De er like tykke og blir ferdige samtidig. # 123
`, { om: "tegningen av skjæreteknikk", jobb: "Hva på tegningen er dette?", hva: "Hva er merket med spørsmålstegn?", stem: "Hva stemmer om det som er merket med spørsmålstegn?" });
const knvF = (n, r) => { const i = r.hel(0, 5), k = KUTT[i]; if (r.sjanse(.4)) return { type: "trykk", sp: `Trykk på bildet som viser **${k[1]}**.`, bilde: "kutt", svar: k[0], blant: KUTT.map(x => x[0]), o: {}, hint: "Tenk på hvilken form bitene får.", losning: { t: `Dette er ${k[1]}.`, f: F.bilde("kutt", { navn: [k[0]], lys: [k[0]] }) } }; return { type: "valg", sp: "Hva heter denne måten å kutte på?", fig: F.bildesteg("kutt", i + 1, { b: 190, alt: "En grønnsak kuttet på en bestemt måte" }), svar: k[1], feil: r.trekk(KUTT.filter(x => x !== k), 3).map(x => x[1]), hint: "Se på formen: Er bitene flate, lange, runde eller små?", losning: `Bitene er kuttet i **${k[1]}**.` }; };
const LOKSTEG = ["Del løken i to", "Skjær snitt inn mot roten", "Skjær på tvers", "Nå har du små terninger"];
const knvR = (n, r) => { const bi = l => l.map(i => ({ f: F.bildesteg("lokkutt", i + 1, { b: 120, alt: LOKSTEG[i], nr: false }), t: LOKSTEG[i] })); if (r.sjanse(.4)) return { type: "rekke", sp: "Slik hakker du en løk. Sett bildene i rekkefølge.", svar: bi([0, 1, 2, 3]), hint: "Løken må først få ei flat side.", losning: "Del løken, skjær snitt inn mot roten, og skjær så på tvers. Roten holder lagene sammen helt til slutt." }; return knvRT(n, r); };
const knvRT = rekkene(`
123 # Slik gjør du klar skjæreplassen. Sett i rekkefølge. # Tørk av benken|Legg en fuktig klut på benken|Legg fjøla oppå kluten|Finn riktig kniv|Skjær # Hva ligger under fjøla? # Kluten hindrer at fjøla sklir.
123 # Du skal lage gulrotstaver. Sett i rekkefølge. # Skyll og skrell gulrota|Kutt den i to eller tre korte stykker|Del hvert stykke på langs|Legg den flate siden ned|Skjær staver # Når får gulrota ei flat side? # Med den flate siden ned ligger biten stødig.
234 # Du skal lage terninger av en potet. Sett i rekkefølge. # Skjær av ei side, så poteten står stødig|Skjær poteten i skiver|Skjær skivene i staver|Snu stavene og skjær på tvers # Skiver blir til staver, og staver blir til … # Skiver → staver → terninger. Hver form er halvveis til den neste.
234 # Slik rydder du etter kniven. Sett i rekkefølge. # Vask bladet med såpe, med eggen vekk fra deg|Skyll|Tørk den med en gang|Legg den i knivblokk eller skuff med beskyttelse # Kniven skal ikke ligge i vannet. # En kniv som vaskes og tørkes med en gang, blir aldri liggende skjult.
345 # Du kutter deg i fingeren. Hva gjør du? # Legg fra deg kniven|Skyll kuttet, og press med rent papir|Sett på plaster når det ikke blør mer|Vask fjøla og kniven # Hva er farligst akkurat nå? # Kniven vekk først. Hold gjerne hånda høyt mens du presser. Er kuttet dypt eller slutter ikke å blø, trenger du hjelp av en voksen og kanskje lege.
345 # Du skal lage suppe med gulrot, løk og persille. Sett kuttingen i lur rekkefølge. # Skjær løken|Ha løken i kjelen, og la den frese|Skjær gulrøttene mens løken freser|Hell i kraft, og kok suppa|Finhakk persillen til slutt # Hva skal først i kjelen, og hva skal strøs på til slutt? # Løken freses først. Persille mister smak og farge når den ligger hakket lenge.
`);
const knvQ = lesQ(`
12 # Hva styrer kniven i bjørnekloa? # Knokene # Fingertuppene ~ De er trukket inn, vekk fra bladet.|Tommelneglen|Håndleddet # Bladet glir langs knokene, og fingertuppene er i skjul. # Se hva som er nærmest bladet. # n_tek
12 # Hvilken kniv passer til et brød med sprø skorpe? # Brødkniv # Kokkekniv ~ Det glatte bladet klemmer brødet flatt.|Grønnsakskniv ~ Den er for kort.|Smørekniv # Taggene sager gjennom skorpa uten å klemme brødet. # Hvilken kniv har tagger?
12 # Hva kan du legge under skjærefjøla så den ikke sklir? # En fuktig klut # Tørt papir|Litt olje ~ Olje gjør det enda glattere.|En tallerken # En fuktig klut suger seg fast i benken. # Hva er glatt, og hva sitter fast?
12 # Hvordan bærer du en kniv over gulvet? # Spissen ned, inntil siden # Med spissen fram ~ Da peker den mot alle du møter.|Oppe over hodet|I lommen på forkleet # Da peker spissen vekk fra deg og andre. # Hvor skal spissen peke hvis du støter borti noen?
12 # Hva bruker du for å ta av tynt skall på en gulrot? # Skreller # Ostehøvel|Brødkniv|Rivjern ~ Det lager strimler av hele gulrota. # Skrelleren tar bare det ytterste, så mindre mat blir kastet. # Hvilket redskap tar tynnest skall?
123 # Hvorfor deler vi en rund potet i to først? # Den flate siden ligger stødig # Den smaker bedre med en gang|Den blir lettere å vaske etterpå|Kniven blir skarpere # Runde ting ruller. Med den flate siden ned ligger de i ro. # Hva skjer med noe rundt på ei fjøl?
123 # Hvorfor skal bitene være like store? # De blir ferdige samtidig # Da blir det mer mat i gryta|Da trenger du ikke salt|De blir lettere å telle på tallerkenen # Små biter blir møre fort, store trenger lang tid. Er de ulike, blir noen grøt mens andre er harde. # Tenk på gulrøtter i en suppe. # n_ulik
123 # Hvor skal kniven aldri ligge? # I oppvaskvannet # På skjærefjøla|I knivblokka|På en tørr klut # Under skummet ser ingen den. Vask den for seg og tørk den med en gang. # Hvor kan den gjemme seg?
123 # Kniven glir ut av hånda di og faller. Hva gjør du? # Trekker føttene unna # Prøver å ta den i lufta ~ Da kan du få bladet i hånda.|Sparker den vekk|Setter foten på den # Gulvet tåler en kniv. Det gjør ikke hånda. # Hva er det aller viktigste å ikke gjøre?
23 # Hvorfor er en skarp kniv tryggere enn en sløv? # Du trenger ikke å presse så hardt # Den kan ikke lage kutt i fingrene ~ Jo, den kan lage dype kutt. Men den gjør det du vil.|Den er lettere å bære rundt på|Den er alltid mindre # En sløv kniv sklir av og går en annen vei enn du ville. En skarp kniv går rett ned. # Når mister du kontrollen lettest?
23 # Hvilket grep bruker du når du skal dele noe rundt i to? # Tunnelgrep # Vippegrep ~ Det bruker du når noe skal hakkes.|Blyantgrep|Knyttneve rundt bladet # Hånda lager en tunnel over maten, og kniven går under den. # Hånda må holde på begge sider av kniven. # n_tunnel
23 # Hvilket grep passer når persille skal hakkes fint? # Vippegrep # Tunnelgrep ~ Det bruker du når noe rundt skal deles.|Bjørneklo rundt skaftet|To hender på skaftet # Spissen hviler på fjøla, og bladet vipper opp og ned fram og tilbake over urtene. # Hvilket grep går raskt fram og tilbake? # n_vippe
23 # Hvorfor gråter mange når de skjærer løk? # Løken slipper ut en gass som svir # Løken er alltid for gammel|Løken er kald og sur inni|Saften spruter rett i øynene ~ Det er en gass, ikke dråper, som gjør det meste. # Når cellene i løken blir ødelagt, dannes en gass. En skarp kniv ødelegger færre celler. # Det skjer selv om du ikke får sprut på deg.
234 # Hvilken form gir raskest koketid? # Små terninger # Hele grønnsaker ~ Varmen må helt inn til midten.|Store båter|Tykke staver # Varmen har kort vei til midten i små biter. # Hvor langt må varmen gå?
234 # Du skal steke wok på sterk varme i få minutter. Hvordan kutter du gulrota? # I tynne strimler # I store båter ~ De brenner utenpå før de er møre inni.|I to halve deler|Ikke i det hele tatt # Tynne strimler rekker å bli møre på kort tid. # Hva må bitene være når tiden er kort?
234 # Hvilken del av løken skjærer du ikke helt gjennom når du lager snitt? # Roten # Toppen|Det ytterste skallet|Midten # Roten holder lagene sammen, så løken ikke faller fra hverandre mens du skjærer. # Hva holder lagene sammen?
234 # En venn holder gulrota med strake fingre. Hva sier du? # «Bøy fingrene inn som en klo» # «Skjær litt fortere, så går det bra» ~ Fart gjør det farligere.|«Bruk den andre kniven i stedet»|«Hold hardere rundt gulrota» # Bjørnekloa er det som beskytter fingertuppene. # Hvor er fingertuppene når fingrene er strake?
345 # Potetbitene i suppa er dels møre og dels rå. Hva har skjedd? # Bitene var ulike i størrelse # Suppa kokte i for mye vann|Potetene ble skrelt for tidlig|Det var for lite salt i kraften # Store biter trenger lengre tid. Kutt dem like store neste gang. # Hva er forskjellen på bitene som er møre, og de som er rå? # n_ulik
345 # Oppskriften sier «i terninger på 1 cm», men du lager dem på 3 cm. Hva må du endre? # Koke dem lenger # Ha i mindre vann|Koke dem kortere ~ Store biter trenger mer tid, ikke mindre.|Ha i mer salt # Varmen må tre ganger så langt inn. Da holder ikke tiden i oppskriften. # Hvor lang vei har varmen til midten?
345 # Hvorfor flytter du de ferdige bitene over i en bolle mens du skjærer? # Kniven og hendene får god plass # Bitene tørker hvis de blir liggende|Fjøla blir lettere å bære|Kniven holder seg skarp mye lenger # På en full fjøl ligger bitene i veien, og kniven kan skli på dem. # Hva skjer når fjøla er helt full?
345 # Hvorfor er rivjern et bedre valg enn kniv til råkost? # Det gir tynne strimler fort # Det lager like store terninger|Det trenger aldri å vaskes|Det er helt ufarlig ~ Rivjernet er skarpt. Pass knokene og stopp før biten er brukt opp. # Rivjernet lager mange tynne strimler på kort tid. Pass på knokene når biten blir liten. # Hvilken form har gulrota i råkost?
45 # Du har ti minutter på å få gulrøttene møre. Hvilken plan er best? # Tynne skiver og lokk på kjelen # Hele gulrøtter uten lokk ~ Vannet blir ikke varmere enn 100 °C, og varmen når ikke midten i tide.|Tykke staver uten lokk|Store biter i kaldt vann # Små biter og lokk er det som sparer mest tid. # Hva kan du endre på: bitene, varmen eller begge?
45 # En oppskrift på salsa sier «grovhakk tomatene, finhakk chilien». Hvorfor ulik størrelse? # Sterk smak bør fordeles jevnt # Tomat kan ikke skjæres fint|Chili er dyrere enn tomat|Små chilibiter blir ferdige senere # En stor bit chili gir én sterk munnfull. Finhakket blir den fordelt i hele salsaen. # Hva skjer hvis du får en hel bit chili i munnen?
45 # Løken faller fra hverandre før den er ferdig hakket. Hva gikk galt? # Roten ble skåret av # Kniven var for skarp|Løken var for kald|Snittene ble for tynne # Roten holder alle lagene sammen. La den sitte på til siste snitt. # Hva holder lagene sammen?
45 # Hvilken påstand om kniver er feil? # En sløv kniv er trygg for barn # En fuktig klut holder fjøla i ro|Små biter blir fortere møre|Kniven vaskes for seg selv # En sløv kniv krever kraft og sklir lett. En skarp kniv som passer hånda, og en voksen ved siden av, er tryggest. # Tre av dem har du lært at stemmer.
`);
const knvP = lesP(`
12 # Fingertuppene skal være trukket inn # Fingertuppene skal peke mot bladet
12 # En brødkniv har tagger # En brødkniv har helt glatt blad
12 # Kniven skal vaskes for seg selv # Kniven kan ligge i oppvaskvannet til slutt
123 # Du bærer kniven med spissen ned # Du bærer kniven med spissen fram
123 # En fuktig klut holder fjøla i ro # En fuktig klut gjør at fjøla sklir mer
123 # Runde grønnsaker får ei flat side før du skjærer videre # Runde grønnsaker skal rulle mens du skjærer
234 # Like store biter blir ferdige samtidig # Store og små biter blir ferdige samtidig
234 # Små biter blir fortere møre # Store biter blir fortere møre
234 # En skarp kniv trenger mindre kraft # En sløv kniv trenger mindre kraft
234 # I vippegrepet hviler spissen på fjøla # I vippegrepet løftes hele kniven høyt opp
345 # Roten holder løken sammen mens du skjærer # Roten bør skjæres av før du hakker løken
345 # Terninger lages av staver, og staver lages av skiver # Terninger må lages før du kan lage skiver
345 # Et rivjern kan også gi sår på fingrene # Et rivjern er ufarlig fordi det ikke er en kniv
45 # Tynne strimler passer til rask steking på sterk varme # Tykke båter passer best til rask steking på sterk varme
45 # Finhakket smak fordeler seg i hele retten # Smaken fordeler seg best når krydderet ligger i én bit
`);
const knvM = (n, r) => { const g = r.av([["gulrot", "gulrota"], ["agurk", "agurken"], ["kålrot", "kålrotstykket"], ["squash", "squashen"]]);
  if (n < 4 || r.sjanse(.5)) { const cm = r.av([1, 2]), ant = r.hel(6, 12), L = cm * ant; return { type: "tall", sp: `${stor1(g[1])} er ${L} cm lang. Du skjærer skiver som er ${cm} cm tykke. Hvor mange skiver blir det?`, svar: ant, enhet: "skiver", hint: "Hvor mange ganger går tykkelsen opp i lengden?", losning: `${L} : ${cm} = **${ant}** skiver.` }; }
  const bit = r.hel(2, 4), st = r.av([4, 6, 8]), v = r.hel(2, 4); return { type: "tall", sp: `Du har ${v} gulrøtter. Hver gulrot deles i ${bit} korte stykker, og hvert stykke blir ${st} staver. Hvor mange staver har du til dippen?`, svar: v * bit * st, enhet: "staver", hint: "Finn først hvor mange korte stykker du får av alle gulrøttene.", losning: `${v} · ${bit} = ${v * bit} stykker. ${v * bit} · ${st} = **${v * bit * st}** staver.` }; };
const KNRED = [["kokkekniv", "hakke persille og kutte løk"], ["brodkniv", "skjære et nystekt brød"], ["skreller", "ta av tynt skall på en potet"], ["rivjern", "lage tynne gulrotstrimler til råkost"], ["ostehovel", "lage tynne osteskiver"], ["pizzahjul", "dele en pizza i åtte"], ["hvitlokspresse", "gjøre et fedd hvitløk til mos"], ["boksapner", "åpne en boks med tomater"], ["morter", "knuse hele pepperkorn"], ["skjaerefjol", "verne benken når du skjærer"]];
const knvV = (n, r) => { const [x, ...f] = r.trekk(KNRED, 4), b = k => bit(`@${k}=${F.REDSKAP[k].navn}`); return { type: "valg", sp: `Hva passer best når du skal **${x[1]}**?`, svar: b(x[0]), feil: f.map(y => b(y[0])), hint: "Tenk på hva redskapet gjør: sager det, river det, presser det eller skreller det?", losning: { t: `${stor1(F.REDSKAP[x[0]].navn)} er laget for å ${x[1]}.`, f: F.redskap(x[0], { b: 120, alt: F.REDSKAP[x[0]].navn }) } }; };
femte({
  id: "mh5-kniv", kap: "Trygt og godt på kjøkkenet", navn: "Kniv og kutteteknikker", ikon: "🔪", om: "Bjørneklo, vippegrep og biter som blir ferdige samtidig.",
  forklar: () => [
    { t: "En kokk hakker en løk på noen sekunder. Det ser ut som et trylletriks, men det er bare to ting: hvordan du holder **maten**, og hvordan du holder **kniven**. Begge kan du lære. Øv sakte, så kommer farten av seg selv.", f: kol(F.redskap("kokkekniv", { b: 150, alt: "En kokkekniv" }), F.redskap("skjaerefjol", { b: 150, alt: "En skjærefjøl" })) },
    { t: "Hånda som holder maten, skal være en **bjørneklo**. Bøy fingrene, så fingertuppene gjemmer seg bak knokene. Bladet glir langs knokene og når aldri tuppene. Trykk på delene og se hva hver av dem gjør.", f: F.bilde("skjaereteknikk", { utforsk: true }) },
    { t: "En rund potet eller løk triller. Bruk **tunnelgrep** når du deler den: tommelen på den ene siden, fingrene på den andre, og kniven inn i tunnelen. Legg så den **flate siden ned**. Nå ligger den stødig.", f: F.bilde("tunnelgrep", { navn: true }) },
    { t: "Urter og løk hakker du med **vippegrep**. Spissen blir på fjøla hele tiden, mens skaftet går opp og ned. Den andre hånda ligger flat oppå bladet, langt fra eggen. Eggen er den skarpe kanten.", f: F.bilde("vippegrep", { navn: true }) },
    { t: "Formen på bitene har egne navn. Legg merke til at de henger sammen: Skjærer du **skiver** på langs, blir de **staver**. Skjærer du stavene på tvers, blir de **terninger**.", f: F.bilde("kutt", { navn: true, nr: false }) },
    { t: "Hvorfor maser kokker om at bitene skal være **like store**? Varmen begynner utenpå og må helt inn til midten. Små biter blir møre fort, store trenger lang tid. Er bitene ulike, blir noen til grøt mens andre er harde.", f: FIG.n_ulik() },
    { t: "Slik hakker du løk. Del den, og skjær snitt inn **mot roten**, men ikke gjennom den. Roten holder lagene sammen. Så skjærer du på tvers, og løken faller i små terninger. En skarp kniv gir færre tårer!", f: F.bilde("lokkutt", { navn: true }) },
    { t: "Trygge vaner: Legg en **fuktig klut** under fjøla. Bær kniven med **spissen ned**. Legg den **aldri i oppvaskvannet**. Og faller den, lar du den falle! Kutter du deg: Skyll, press med rent papir til det slutter å blø, og sett på plaster. Er kuttet dypt, roper du på en voksen.", f: F.bilde("forstehjelp", { navn: ["kutt", "press", "plaster"] }) },
    { t: "Klar til å øve? Grønnsaker til dipp er perfekt, for du får prøve både staver og finhakk. Ha en voksen ved siden av når kniven er ny for deg.", f: F.oppskrift({ tittel: "Grønnsaksstaver med urtedipp", porsjoner: 4, tid: "20 min", voksen: "når du bruker kniven", bilde: F.mat("gulrot", { b: 120, alt: "Gulrot" }), ting: [[2, "", "gulrøtter"], [0.5, "", "agurk"], [1, "", "paprika"], "Urtedipp", [2, "dl", "yoghurt naturell"], [2, "ss", "finhakket gressløk eller persille"], [1, "ts", "sitronsaft"], [0.25, "ts", "salt"], ["", "", "litt pepper"]], utstyr: ["skjærefjøl med fuktig klut under", "kokkekniv", "skreller", "liten bolle"], steg: ["Vask hendene. Skyll grønnsakene, og skrell gulrøttene.", "Del gulrøttene i korte stykker, så på langs. Legg den **flate siden ned**, og skjær staver.", "Skjær agurken og paprikaen i staver som er omtrent like store.", "Finhakk urtene med vippegrep.", "Rør sammen yoghurt, urter, sitronsaft, salt og pepper. Smak til, og server."], tips: "Tåler noen ikke melk, kan du bruke havrebasert yoghurt eller hummus som dipp." }) }
  ],
  oppgave: blanding(["fftsvqqpbV", "ffgqqtpsrbV", "qqqrfmoPsVg", "qqqrhmPkoo", "qqqmhPkrh"], { f: knvF, t: knvD.t, g: knvD.g, s: knvK.s, v: knvK.v, k: knvK.f, q: spm(knvQ, "Hvor er fingrene, og hva skjer hvis noe sklir?"), p: knvB.p, b: knvB.o, o: knvB.o, h: knvB.h, P: sanne(knvP, "Se for deg hendene og kniven."), r: knvR, m: knvM, V: knvV }),
  rask: raskAv(`
Fingrene bøyd inn # bjørneklo
Kniven går under # tunnelgrep
Spissen i fjøla # vippegrep
Lange til dipp # staver
Små kuber # terninger
Flate biter # skiver
Halvmåner # båter
Bitte små biter # finhakk
Tynne og lange # strimler
Har tagger # brødkniv
Tar av skallet # skreller
Lager råkost # rivjern
Skarp kant # eggen
Holder du i # skaftet
Under fjøla # fuktig klut
`)
});

/* ---------- Koking: posjere, trekke, småkoke, fosskoke ---------- */
const KOK = [["posjere", "posjere", 75, "vannet er helt stille, uten bobler"], ["trekke", "trekke", 85, "små bobler nederst, men stille på toppen"], ["smaakoke", "småkoke", 95, "små bobler stiger rolig opp"], ["fosskoke", "fosskoke", 100, "store bobler, vannet bruser"]];
FIG.b_kok = k => F.bilde("koking", { spor: k, utsnitt: undefined, alt: "Fire kjeler med vann som varmes ulikt. Én er merket med spørsmålstegn" });
FIG.b_egg = m => F.bildesteg("eggkoking", { 4: 1, 6: 2, 8: 3, 10: 4 }[m], { b: 180, alt: "Et kokt egg som er delt i to" });
FIG.b_plater = p => F.platetopp({ plater: p.split(",").map(Number), alt: "En platetopp sett ovenfra, med tall for varmen" });
FIG.b_lokk = () => kol(F.redskap("kasserolle", { b: 130, alt: "En kjele" }), F.redskap("lokk", { b: 110, alt: "Et lokk" }));
const kokK = kurvene(["Posjere eller trekke", "Småkoke", "Fosskoke"], `
0 # Laksebiter i fiskesuppa # Fisken blir saftig når vannet er varmt, men ikke bobler. # 123
0 # Egg uten skall i vann # Boblene i kokende vann ville revet hviten i stykker. # 123
0 # Torsk til middag # Fisk er skjør og faller fra hverandre hvis vannet bruser. # 123
0 # Pølser i vann # Koker de hardt, sprekker skinnet. # 1234
0 # Kjøttkaker som skal bli ferdige i saus # De skal bli varme tvers gjennom uten å bli tørre. # 2345
0 # Pærer i sukkerlake # De skal bli møre og beholde formen. # 345
0 # Tynne kyllingfileter i kraft, til 75 °C # Rolig varme gir saftig kylling. Mål med termometer. # 345
1 # Poteter # Bruser vannet, sprekker de utenpå før de er møre inni. # 123
1 # Grønnsakssuppe # Rolig koking gir smak til kraften uten at alt blir grøt. # 123
1 # Tomatsaus # Den tykner sakte og får mer smak. Koker den hardt, spruter den. # 1234
1 # Ris under lokk # Først kokes den opp, så står den på svak varme til vannet er sugd opp. # 1234
1 # Havregrøt # Gryn og vann skal tykne sakte. Rør, så det ikke brenner seg. # 1234
1 # Linsegryte # Linsene trenger tid på rolig varme for å bli møre. # 2345
1 # Fårikål # Kjøttet trenger lang tid på rolig varme. # 2345
1 # Risgrøt med melk # Melk brenner seg og koker over hvis varmen er for sterk. # 2345
2 # Spagetti # Bruset holder pastaen i bevegelse, så den ikke klistrer seg sammen. # 123
2 # Makaroni # Pasta skal ned i vann som bruser. # 123
2 # Tagliatelle # All tørr pasta skal ha mye vann som bruser. # 1234
2 # Vann du vil koke bort så sausen blir tykkere # Sterk koking gir mye damp, så vannet forsvinner fort. # 345
2 # Fullkornspasta # Også den må ha plass til å danse, ellers klistrer den. # 345
`, { sp: "Hvor rolig skal det koke? Sorter maten.", en: t => `**${t}**: Hvordan bør det koke?`, alle: (k, i) => ["Velg alt som bør posjeres eller trekke, uten at vannet bobler.", "Velg alt som bør småkoke.", "Velg alt som bør fosskoke."][i], hint: "Hva tåler maten? Går den lett i stykker, må vannet være rolig." });
const kokD = delene("koking", `
posjere # posjere # Vannet er varmt, men helt stille og uten bobler.
trekke # trekke # Små bobler dannes på bunnen, men toppen er rolig.
smaakoke # småkoke # Små bobler stiger rolig opp til toppen hele tiden.
fosskoke # fosskoke # Store bobler bruser over hele kjelen.
`, { om: "bildet av fire kjeler", jobb: "Hvilken kjele er dette?", hva: "Hva kaller vi kokingen i kjelen med spørsmålstegn?", stem: "Hva stemmer om kjelen med spørsmålstegn?", trykk: x => `Trykk på kjelen der vannet er i ferd med å **${x}**.`, hint: "Se på boblene: ingen, noen på bunnen, noen som stiger, eller mange store?" });
const kokQ = lesQ(`
12 # Hva betyr det å fosskoke? # Vannet bruser med store bobler # Vannet er helt stille|Vannet er blitt til is|Vannet renner over kanten # Da er vannet 100 °C. # Hvordan ser vannet ut under en foss?
12 # Hva betyr det å småkoke? # Små bobler stiger rolig opp # Det er veldig lite vann i kjelen ~ Ordet handler om boblene, ikke om hvor mye vann det er.|Det koker i kort tid|Maten er kuttet i små biter # Småkoking er rolig koking, omtrent 95 °C. # Hva er smått i småkoking?
12 # Hvor varmt er vann når det koker? # 100 °C # 75 °C ~ Da er det varmt, men det bobler ikke.|50 °C|200 °C ~ Vann blir til damp lenge før det. # Vann koker ved 100 °C. # Det er et rundt tall.
12 # Hva skjer med vannet når det koker? # Det blir til damp # Det blir til is|Det blir salt|Det forsvinner helt og finnes ikke mer # Boblene er damp som stiger opp. # Hva ser du over kjelen?
12 # Hva gjør et lokk på kjelen? # Holder på varmen # Gjør vannet kaldere|Gjør maten saltere|Hindrer at vannet kan koke # Med lokk koker vannet raskere, og du bruker mindre strøm. # Hva stopper dampen? # b_lokk
123 # Hvorfor skal fisk trekke og ikke fosskoke? # Den blir tørr og faller i biter # Den tar opp for mye salt|Den blir rå igjen|Den synker til bunnen # Fisk er skjør. Bruset river den i stykker, og sterk varme presser ut saften. # Hva gjør store bobler med noe skjørt?
123 # Potetene koker, og du skrur plata på fullt. Hva skjer? # Mer bobling, men samme varme # Vannet blir 200 °C ~ Kokende vann blir ikke varmere enn 100 °C.|Potetene blir kaldere ~ Vannet er like varmt, så det går nesten ikke fortere.|Vannet slutter å koke # Kokende vann er 100 °C uansett. Den ekstra varmen lager bare mer damp. # Hvor varmt kan vann bli?
123 # Når skal pastaen i kjelen? # Når vannet fosskoker # Før vannet er satt på|Når vannet er lunkent ~ Da blir pastaen klissete.|Når vannet er kokt bort # Pastaen skal ned i vann som bruser, så den ikke klistrer seg sammen. # Tenk på vannet i italienske kjøkken: Det bruser.
123 # Når skal potetene i kjelen? # I kaldt vann, før det varmes # I fosskokende vann ~ Da blir de møre utenpå lenge før midten.|Når vannet er halvveis kokt bort|Etter at plata er skrudd av # Da blir potetene varme sakte og jevnt, helt inn til midten. # Hva er best for noe som er tykt?
234 # Hvorfor starter vi poteter i kaldt vann og ikke i kokende? # De blir jevnt møre helt inn # De får sterkere farge|De blir fortere ferdige ~ Det går ikke fortere, men jevnere.|De slipper å bli skrelt # Er vannet kokende fra start, blir det ytterste grøt før midten er myk. # Hvor lang vei må varmen gå?
234 # Risen har suget opp alt vannet. Hva gjør du? # Lar den hvile under lokk # Heller på mye mer vann|Fosskoker den uten lokk ~ Da brenner den seg.|Rører hardt i den ~ Da blir den klissete. # Dampen gjør risen ferdig og løs mens den hviler. # Dampen under lokket kan jobbe videre.
234 # Suppa koker over. Hva gjør du først? # Skrur ned og løfter av lokket # Heller i mer salt|Setter på et tyngre lokk ~ Dampen må ut.|Skrur opp varmen # Mindre varme og en vei ut for dampen får skummet til å synke. Bruk gryteklut. # Hva lager alle boblene?
234 # Hvor lenge koker du et egg med myk, tykk plomme og stiv hvite? # 6–7 minutter # 1–2 minutter ~ Da er hviten fortsatt flytende.|12–14 minutter ~ Da er plommen helt fast.|30 minutter # Et smilende egg har stiv hvite og myk plomme. # Kortere enn et hardkokt, lengre enn et bløtkokt.
234 # Hvorfor er plommen i dette egget slik? # Egget har kokt lenge # Egget er gammelt|Egget ble kokt uten salt|Egget er fra en annen høne # Jo lenger egget koker, jo mer stivner plommen fra kanten og innover. # Er plommen flytende, myk eller fast? # b_egg:10
234 # Hvilken plate står på høyest varme? # Den det står 9 på # Den det står 1 på|Den det står 0 på|Alle er like varme # Tallene går fra 0 til 9, og 9 er sterkest. # Høyt tall, sterk varme. # b_plater:0,9,3,1
234 # Oppskriften sier: «Kok opp, og la det småkoke i 20 minutter.» Når starter de 20 minuttene? # Når det har begynt å koke # Når du setter kjelen på plata ~ Da er vannet kaldt ennå.|Når du begynner å skrelle|Når maten står på bordet # Tiden regnes fra det koker og du har skrudd ned varmen. # Hva må ha skjedd før det kan småkoke?
345 # Hvilke plater passer til å gi pastaen fosskok og la sausen stå på svak varme? # Pasta på 9, saus på 2 # Pasta på 1, saus på 9 ~ Da brenner sausen seg, og pastaen blir klissete.|Begge på 9|Begge på 1 # Bruset krever mye varme. Sausen skal bare småkoke. # Hva trenger sterk varme? # b_plater:9,0,2,0
345 # Hvorfor er det lurt å skru ned plata når maten har kokt opp? # Den koker videre med mindre strøm # Maten blir kaldere og tryggere å spise|Vannet blir varmere enn 100 °C|Maten slutter å koke med en gang # Det skal lite til for å holde vannet på 100 °C, særlig med lokk. # Hva trengs for å holde noe varmt?
345 # Fiskebitene i suppa ble til smuler. Hva gjør du annerledes neste gang? # Lar dem trekke til slutt # Koker dem lenger ~ Da faller de enda mer fra hverandre.|Har dem i sammen med potetene ~ Potetene trenger mye lengre tid.|Skjærer dem mye mindre # Ta kjelen av varmen eller skru ned, og la fisken trekke i 3–4 minutter. # Hvor lenge trenger fisken, og hvor rolig skal det være?
345 # Du skal koke egg til åtte, og alle vil ha hardkokt. Hva må du passe på? # At eggene koker i omtrent 10 minutter # At eggene koker i 80 minutter ~ Tiden er den samme for åtte egg som for ett når de ligger i kokende vann.|At bare ett egg koker om gangen|At vannet er lunkent hele tiden # Når vannet koker, trenger hvert egg like lang tid. Ha nok vann til at alle er dekket. # Blir hvert egg større når du koker flere?
345 # Hvorfor blir kokt kylling aldri brun og sprø? # Vannet er høyst 100 °C # Kylling inneholder ikke sukker|Vannet vasker av all fargen|Kylling blir bare brun i sola # Bruning begynner ved omtrent 140 °C. Så varmt blir aldri vann i en vanlig kjele. # Hvor varmt må det være før mat blir brun?
45 # Du lager middag på en hytte høyt til fjells, der vannet koker ved litt under 100 °C. Hva skjer med potetene? # De trenger lengre tid # De blir ferdige mye raskere|De kan ikke kokes i det hele tatt|De blir salte # Vannet er ikke fullt så varmt når det koker, så varmen går saktere inn. # Er vannet varmere eller kaldere enn hjemme?
45 # To kjeler koker like mange poteter. Den ene har lokk og står på 3, den andre er uten lokk og står på 8. Begge småkoker. Hva stemmer? # Den med lokk bruker minst strøm # Den uten lokk blir ferdig først ~ Vannet er like varmt i begge, så tiden er omtrent den samme.|Den med lokk er kaldest inni|Den uten lokk er tryggest # Lokket holder på varmen, så plata trenger mindre strøm til samme koking. # Hvor går varmen når det ikke er lokk?
45 # En oppskrift sier: «Ha fisken i kaldt vann, og fosskok i 25 minutter.» Hva bør rettes? # Fisken bør trekke i få minutter # Fisken bør kokes i 50 minutter|Vannet bør byttes ut med iskaldt vann|Fisken bør stekes først og så kokes # Så lenge i brusende vann gir tørr fisk i småbiter. # Hva har du lært om fisk og bobler?
45 # Tomatsausen er for tynn, og du vil ikke ha i mer. Hva gjør du? # Lar den koke uten lokk # Legger på lokk og venter ~ Da renner dampen tilbake som vann.|Heller i litt mer vann|Setter den i kjøleskapet # Uten lokk går vannet ut som damp, og sausen blir tykkere og smaker mer. # Hva må bort for at sausen skal bli tykkere?
`);
const kokP = lesP(`
12 # Kokende vann er 100 °C # Kokende vann er 50 °C
12 # Når vann fosskoker, bruser det med store bobler # Når vann fosskoker, er det helt stille
12 # Et lokk får vannet til å koke raskere # Et lokk får vannet til å koke saktere
123 # Fisk skal trekke i varmt vann uten store bobler # Fisk skal fosskoke til den faller fra hverandre
123 # Poteter starter i kaldt vann # Poteter starter i fosskokende vann
123 # Pasta skal ned i vann som bruser # Pasta skal ned i kaldt vann
234 # Kokende vann blir ikke varmere av at du skrur opp plata # Kokende vann blir dobbelt så varmt på høyeste varme
234 # Et egg som koker i 10 minutter, får fast plomme # Et egg som koker i 10 minutter, får rennende plomme
234 # Småkoking har mindre bobler enn fosskoking # Småkoking er varmere enn fosskoking
234 # Koketiden regnes fra vannet koker # Koketiden regnes fra kjelen settes på plata
345 # Mat blir ikke brun i vann, for vannet er for kaldt # Mat blir ikke brun i vann, for vannet er for varmt
345 # Uten lokk blir en saus tykkere etter hvert # Uten lokk blir en saus tynnere etter hvert
345 # Små bobler på bunnen betyr at vannet nærmer seg koking # Små bobler på bunnen betyr at vannet er kaldt
45 # Fem egg trenger like lang koketid som ett egg # Fem egg trenger fem ganger så lang koketid som ett egg
45 # Tykke poteter trenger lengre tid enn tynne # Alle poteter blir ferdige på likt uansett størrelse
`);
const kokS = (n, r) => {
  if (r.sjanse(.4)) { const v = r.av([[4.5, "**bløtkokt**, med rennende plomme", [3.5, 5]], [6.5, "**smilende**, med stiv hvite og myk plomme", [5.5, 7]], [10, "**hardkokt**, med fast plomme og uten grå kant", [9.5, 11]]]); return { type: "sim", sp: `Kok egget til det er ${v[1]}.`, sim: "koktegg", start: { min: v[0] === 6.5 ? r.av([1, 12]) : v[0] > 8 ? r.av([2, 5]) : r.av([1, 12]) }, maal: { min: v[2] }, riktige: { min: v[0] }, avlesning: n < 4 ? undefined : false, hint: "Dra i tiden, og se på plommen. Jo lenger egget koker, jo mer stivner den.", losning: `Omtrent ${tall(v[0])} minutter i kokende vann gir et egg som er ${v[1]}.` }; }
  const v = r.av([["omtrent 75 °C, så du kan **posjere** et egg", { temp: [72, 78] }, 2, 20], ["omtrent 85 °C, så laksen kan **trekke**", { temp: [82, 88] }, 4, 10], ["omtrent 95 °C, så potetene kan **småkoke**", { temp: [92, 98] }, 8, 5], ["så varmt at det **fosskoker**", { temp: [100, 100], koker: [1, 1] }, 9, 10]].slice(0, n < 3 ? 4 : 4));
  return { type: "sim", sp: `Varm opp vannet til det er ${v[0]}.`, sim: "kokepunkt", start: { plate: v[1].koker ? 2 : r.av([1, 9]), min: v[1].koker ? 5 : 1 }, maal: v[1], riktige: { plate: v[2], min: v[3] }, hint: "Høyt tall på plata varmer fort. Dra i tiden, og se på temperaturen og boblene.", losning: `Du kan for eksempel ha plata på ${v[2]} i ${v[3]} minutter. Det finnes flere riktige måter: sterk varme kort tid eller svak varme lenge.` };
};
const kokT = (n, r) => { const k = r.av(KOK), a = r.hel(-2, k[2] === 100 ? 0 : 2), g = k[2] + (k[2] === 100 ? 0 : a), navn = KOK.map(x => x[1]); return { type: "valg", sp: "Termometeret står i kjelen. Hva slags koking er dette?", fig: F.steketermometer({ grader: g, ting: "", alt: "Et termometer. Les av temperaturen" }), valg: navn, svar: k[1], hint: "Posjere er rundt 75, trekke rundt 85, småkoke rundt 95 og fosskoke 100 °C.", losning: { t: `${g} °C: Vannet er klart til å **${k[1]}**. Da er ${k[3].startsWith("vannet") ? "" : "det "}${k[3]}.`, f: F.bilde("koking", { navn: [k[0]], lys: [k[0]] }) } }; };
// Når skal det settes på? Alt skal være ferdig samtidig
const KOKTID = [["potetene", 20], ["risen", 20], ["pastaen", 10], ["gulrøttene", 8], ["brokkolien", 5], ["eggene", 10], ["linsene", 15], ["fisken", 4]];
const kokM = (n, r) => { const [a, b] = r.trekk(KOKTID, 2).sort((x, y) => y[1] - x[1]);
  if (a[1] === b[1]) return kokM(n, r);
  if (n < 4) return { type: "tall", sp: `${stor1(a[0])} trenger ${a[1]} minutter, og ${b[0]} trenger ${b[1]} minutter. Begge skal være ferdige samtidig, og ${a[0]} koker allerede. Hvor mange minutter skal du vente før du setter i gang ${b[0]}?`, svar: a[1] - b[1], enhet: "minutter", hint: "Finn forskjellen mellom de to tidene.", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]}** minutter. Da blir begge ferdige på likt.` };
  const h = r.hel(16, 18), m = r.av([0, 15, 30, 45]), kl = t => `${Math.floor(t / 60)}.${String(t % 60).padStart(2, "0")}`, F0 = h * 60 + m, opp = r.av([5, 10]); return { type: "valg", sp: `Middagen skal stå på bordet klokka **${kl(F0)}**. ${stor1(a[0])} må koke i ${a[1]} minutter, og vannet bruker ${opp} minutter på å koke opp. Når må du senest sette kjelen på plata?`, svar: kl(F0 - a[1] - opp), feil: [kl(F0 - a[1]), kl(F0 - a[1] - opp - 30), kl(F0 - opp), kl(F0 - a[1] + opp)].filter((x, i, l) => x !== kl(F0 - a[1] - opp) && l.indexOf(x) === i).slice(0, 3), hint: "Legg sammen tiden vannet trenger og koketiden. Tell bakover fra middagen.", losning: `${opp} + ${a[1]} = ${opp + a[1]} minutter. ${opp + a[1]} minutter før ${kl(F0)} er **${kl(F0 - a[1] - opp)}**.` }; };
const kokR = rekkene(`
12 # Sett ordene fra roligst til villest koking. # posjere|trekke|småkoke|fosskoke # I den roligste er vannet helt stille.
123 # Slik koker du pasta. Sett i rekkefølge. # Fyll en stor kjele med vann|Kok opp til det bruser|Ha i salt og pasta|Rør, og kok så lenge det står på pakka|Hell av vannet i et dørslag # Når skal pastaen i? # Pastaen skal først i når vannet fosskoker.
123 # Slik koker du poteter. Sett i rekkefølge. # Vask eller skrell potetene|Legg dem i kjelen og dekk med kaldt vann|Kok opp|Skru ned og la dem småkoke i ca. 20 minutter|Stikk i dem for å kjenne om de er møre # Skal vannet være kaldt eller varmt når potetene legges i? # Kaldt vann, kok opp, skru ned og småkok. Er de møre, glir gaffelen lett inn.
234 # Egget er knekt i en kopp. Slik posjerer du det. Sett i rekkefølge. # Varm vannet til det nesten koker|La egget gli forsiktig ned i vannet|La det ligge i 3–4 minutter|Løft det opp med hullsleiv|La det renne av seg på papir # Hva må være klart før egget slippes i? # Fra koppen glir egget rolig ned, og hviten holder seg samlet.
234 # Slik lager du fiskesuppe. Sett i rekkefølge. # Skrell og kutt poteter og gulrøtter|Ha dem i kraften, og kok opp|Skru ned, og la dem småkoke til de er møre|Ha i fisken, og la den trekke|Smak til og server # Hva trenger kortest tid? # Grønnsakene trenger lengst tid. Fisken trenger bare 3–4 minutter og kommer til slutt.
345 # Du skal koke poteter (20 min), gulrøtter (8 min) og brokkoli (5 min) i samme kjele, og alt skal bli ferdig likt. Sett i rekkefølge. # Potetene i kaldt vann|Kok opp|Vent 12 minutter|Gulrøttene i|Vent 3 minutter|Brokkolien i # Regn bakover fra når potetene er ferdige. # 20 − 8 = 12 minutter før gulrøttene, og 8 − 5 = 3 minutter til før brokkolien.
345 # Det koker over på komfyren. Hva gjør du? # Skru av plata|Vent til skummet synker|Sett på lavere varme og kok videre|Tørk av plata når den er blitt kald # Hva får boblene til å stoppe? # Når varmen blir borte, synker skummet. Vent med å tørke, for plata er varm lenge.
`);
femte({
  id: "mh5-koke", kap: "Trygt og godt på kjøkkenet", navn: "Fra stille vann til fosskok", ikon: "🫧", om: "Posjere, trekke, småkoke og fosskoke: hva tåler maten?",
  forklar: () => [
    { t: "Du setter en kjele med vann på plata. Først skjer det ingenting. Så kommer små perler på bunnen, så stiger det bobler, og til slutt bruser det. Prøv selv! Dra i plata og tiden, og finn ut når vannet når **100 °C**.", f: F.sim("kokepunkt", { plate: 5, min: 2 }) },
    { t: "La du merke til at det stoppet på 100? Kokende vann blir **aldri** varmere enn 100 °C i en vanlig kjele. Skrur du plata på fullt, får du bare mer damp. Maten blir ikke ferdig fortere. Skru heller ned og legg på lokk.", f: F.platetopp({ plater: [0, 0, 9, 3], alt: "En platetopp med én plate på 9 og én på 3" }) },
    { t: "Kokker har fire ord for varmt vann. Trykk på kjelene og les hva som skiller dem. Se nøye på **boblene**: De er termometeret ditt når du ikke har et ordentlig.", f: F.bilde("koking", { utforsk: true }) },
    { t: "Fisk og egg uten skall er skjøre. Store bobler ville revet dem i stykker, og sterk varme gjør dem tørre. Derfor skal de **posjeres** eller **trekke**: Vannet er varmt nok til å gjøre dem ferdige, men rolig nok til å la dem være hele.", f: kol(F.bildesteg("koking", 1, { b: 160, alt: "Et egg posjeres i stille vann" }), F.bildesteg("koking", 2, { b: 160, alt: "Laks trekker i vann med små bobler" })) },
    { t: "Poteter er tykke. Legg dem i **kaldt vann**, så blir de varme sakte og jevnt helt inn. La dem så **småkoke** i omtrent 20 minutter. Pasta er omvendt: Den skal rett i vann som **fosskoker**. Bruset holder den i bevegelse, så den ikke klistrer seg sammen.", f: kol(F.bildesteg("koking", 3, { b: 160, alt: "Småkoking med små bobler" }), F.bildesteg("koking", 4, { b: 160, alt: "Fosskoking med store bobler" })) },
    { t: "Hva med egg i skall? Her er det **tiden** som bestemmer. Dra i minuttene og se på plommen. Hvordan liker du egget: bløtkokt, smilende eller hardkokt?", f: F.sim("koktegg", { min: 5 }) },
    { t: "I fiskesuppe bruker du to slags koking i samme kjele: Grønnsakene **småkoker** til de er møre, og så skrur du ned og lar fisken **trekke** til slutt. Lag den sammen med en voksen!", f: F.oppskrift({ tittel: "Fiskesuppe", porsjoner: 4, tid: "40 min", voksen: "ved komfyren og med kniven", bilde: F.rett("fiskesuppe", { b: 150, alt: "En skål fiskesuppe" }), ting: [[2, "", "poteter"], [2, "", "gulrøtter"], [1, "", "løk"], [1, "ss", "smør eller rapsolje"], [8, "dl", "fiskekraft (vann og buljong)"], [400, "g", "torsk, sei eller laks uten bein"], [1.5, "dl", "matfløte"], ["", "", "litt salt, pepper og gressløk"]], utstyr: ["stor kjele (også kalt kasserolle)", "kniv og skjærefjøl", "øse"], steg: ["Skrell poteter og gulrøtter, og kutt dem i like store terninger. Finhakk løken.", "Fres løken blank i smør på middels varme i 2–3 minutter.", "Hell i kraften, kok opp, og ha i poteter og gulrot. Skru ned, og la det **småkoke** i 10–12 minutter, til bitene er møre.", "Skjær fisken i store biter på en ren fjøl. Vask hendene.", "Hell i fløten. Når suppa er varm igjen, tar du kjelen av plata og legger i fisken. La den **trekke** i 3–4 minutter, til den flaker seg.", "Smak til med salt og pepper, og strø på gressløk."], tips: "Ikke fisk? Bruk hvite bønner og grønnsakskraft. Tåler noen ikke melk, passer havrefløte." }) },
    { t: "Husk trappa: **posjere – trekke – småkoke – fosskoke.** Jo skjørere mat, jo roligere vann. Neste gang en kjele står på komfyren hjemme, kan du se på boblene og gjette hvor varmt vannet er." }
  ],
  oppgave: blanding(["dgesSvqqrT", "dgkSsvfqqrST", "sfjSSqqpMMrT", "qqqpMMSrTf", "qqqMMprS"], { d: kokD.t, g: kokD.g, e: kokD.s, j: kokD.j, k: kokD.m, s: kokK.s, v: kokK.v, f: kokK.f, S: kokS, T: kokT, q: spm(kokQ, "Tenk på boblene, og på hva maten tåler."), p: sanne(kokP, "Se for deg kjelen og boblene."), M: kokM, r: kokR }),
  rask: raskAv(`
Store bobler, bruser # fosskoke
Stille vann, 75 °C # posjere
Rolig bobling, 95 °C # småkoke
Bobler på bunnen # trekke
Vann koker ved # 100 °C
Fisk i suppe skal # trekke
Spagettivann skal # fosskoke
Holder på varmen # lokk
Starter i kaldt vann # poteter
Stiger opp fra kjelen # damp
Heller av pastavann # dørslag
Myk plomme # 6–7 minutter
Fast plomme # 10 minutter
`)
});

/* ---------- Stekeovnen ---------- */
const PROG = [["over- og undervarme", "Varmen kommer rolig ovenfra og nedenfra."], ["varmluft", "En vifte blåser varm luft rundt hele ovnen."], ["grill", "Et glødende element øverst gir sterk varme ned."]];
FIG.o_bruning = k => F.bilde("bruning", { ...(k && { spor: k }), alt: "Fire brødskiver eller boller fra lys til svart" });
FIG.o_ovn = (g, p, h) => F.ovn({ grader: +g, program: p, hylle: h, alt: "En stekeovn. Se på temperaturen, programmet og hylla" });
FIG.o_brent = () => F.bilde("forstehjelp", { utsnitt: [0, 28, 198, 124], maks: 260, alt: "En hånd under rennende vann, og en klokke" });
FIG.o_klut = () => F.redskap("grytekluter", { b: 150, alt: "To grytekluter" });
const ovnK = kurvene(["Trygt ved ovnen", "Kan gi brannskade eller brann"], `
0 # Grytekluten er tørr og tykk. # Tørt stoff slipper varmen sakte gjennom. # 123
0 # Kokken åpner døra på gløtt og venter på at dampen går ut. # Den første dampen er svært varm. # 1234
0 # Den varme forma settes på ei rist, ikke rett på benken. # Benken tåler ikke varmen, og forma skal stå stødig. # 1234
0 # Kokken roper «varmt!» når forma bæres over gulvet. # Da går de andre unna. # 123
0 # Håret er samlet, og ermene er brettet opp. # Løse ting tar lett borti varmen. # 123
0 # Ovnen skrus av når maten er tatt ut. # Da glemmer ingen en varm ovn. # 1234
0 # Rista trekkes litt ut når maten skal snus. # Da slipper du å stikke hele armen inn. # 2345
0 # Kokken rydder plass på benken før forma tas ut. # Du vil ikke lete etter plass med noe varmt i hendene. # 2345
0 # Bakepapiret er klippet til, så det ikke stikker ut mot elementet. # Løst papir kan ta fyr, særlig under grillen. # 345
0 # En gryteklut henger over håndtaket på forma som nettopp ble tatt ut. # Da ser alle at den er varm. # 2345
1 # Grytekluten er våt. # Vannet blir til damp og leder varmen rett til fingrene. # 1234
1 # Kjøkkenhåndkleet brukes som gryteklut og henger ned mot elementet. # Tynt stoff slipper varmen gjennom og kan ta fyr. # 1234
1 # Kokken bøyer ansiktet over døra når den åpnes. # Dampen slår rett opp. # 123
1 # Den varme plata settes ytterst på benken uten at noen får vite det. # Den ser helt lik ut varm og kald. # 1234
1 # Noen lar oppvaskhanskene ligge oppå ovnsplata. # De kan smelte eller ta fyr. # 123
1 # Småsøsken leker foran ovnsdøra mens den er varm. # Glasset kan bli varmt nok til å gi brannsår. # 1234
1 # Kokken heller vann på fett som har tatt fyr. # Vannet blir til damp med en gang og kaster brennende fett utover. # 2345
1 # Ovnen står på grill mens alle er i stua. # Grillen svir maten på minutter. Bli stående. # 2345
1 # En hel, tett boks med mat varmes i ovnen. # Trykket stiger, og boksen kan sprekke. # 345
1 # Den glemte plastskåla ligger i ovnen når den skrus på. # Se alltid i ovnen før du skrur den på. # 1234
`, { sp: "Hva er trygt ved stekeovnen? Sorter.", en: t => `Dette skjer ved stekeovnen:\n\n«${t}»\n\nHva er det?`, alle: (k, i) => i ? "Velg alt som kan gi brannskade eller brann." : "Velg alt som er trygt ved stekeovnen.", hint: "Tenk på hva som er varmt, og hva som skiller hånda fra varmen." });
const ovnQ = lesQ(`
12 # Hva bruker du når du tar ut en varm form? # Tørre grytekluter # En våt klut ~ Vann leder varmen rett til hånda.|Bare hendene|Et ark papir # Tørt, tykt stoff holder varmen unna. # Hva slipper varmen gjennom saktest? # o_klut
12 # Hva betyr det å forvarme ovnen? # Den blir varm før maten settes inn # Maten varmes først i mikroen|Ovnen vaskes med varmt vann|Maten står lenge i en kald ovn # Da starter steketiden med riktig varme. # Ordet sier det selv: varme på forhånd.
12 # Hvilken hylle brukes mest? # Midten # Helt øverst ~ Der blir toppen fort for mørk.|Helt nederst ~ Der blir bunnen fort for mørk.|Bunnen av ovnen # Midt i ovnen er varmen jevn. # Hvor får maten like mye varme fra alle kanter?
12 # Hva skjer med maten i dette bildet når den blir svart? # Den blir svidd og smaker bittert # Den blir ekstra saftig|Den blir rå igjen|Den blir søtere # Svidd mat har fått for mye varme eller for lang tid. Ikke spis det svarte. # Hvordan smaker brent brødskive? # o_bruning:svidd
123 # Hvorfor får brød brun skorpe i ovnen, men ikke i kjelen? # Ovnen er mye varmere enn 100 °C # Ovnen har lys inni ~ Lyset er bare for at du skal se maten.|Vannet vasker bort fargen|Ovnen har brun luft # Bruningen begynner ved omtrent 140 °C. Vann stopper på 100 °C. # Hvor varmt kan vann bli?
123 # Når begynner steketiden? # Når maten settes i varm ovn # Når ovnen skrus på ~ Da er ovnen kald, og maten får for lite varme.|Når oppskriften er lest|Når maten har blitt brun # Tidene i oppskrifter regner med at ovnen alt er varm. # Hva må ovnen være først?
123 # Du åpner en varm ovn. Hva er lurt å gjøre? # Vente litt mens dampen går ut # Se rett inn med en gang ~ Den varme dampen treffer ansiktet.|Blåse inn i ovnen|Lukke øynene og ta forma # Dampen fra maten er veldig varm og stiger rett opp. # Hva kommer først ut av ovnen?
123 # Hvor lenge skyller du en brannskade på hånda? # I 20 minutter # I 20 sekunder ~ Huden er fortsatt varm langt inni. Det tar tid.|Til det slutter å renne|I 1 minutt # Skyll med lunkent, rennende vann i 20 minutter, og si fra til en voksen. # Lenger enn de fleste tror. # o_brent
123 # Hva slags vann bruker du på en brannskade? # Lunkent, rennende vann # Isbiter rett på huden ~ Is kan gi frostskade oppå brannskaden.|Kokende vann|Smør i stedet for vann ~ Smør holder på varmen og hjelper ikke. # Lunkent vann kjøler rolig og er mulig å holde ut i 20 minutter. # Ikke for varmt og ikke iskaldt.
234 # Hva er spesielt med varmluft? # En vifte blåser varmen rundt # Ovnen bruker kald luft ~ Lufta er varm, det er derfor det heter varmluft.|Varmen kommer bare nedenfra|Ovnen lager mer damp # Fordi lufta er i bevegelse, blir maten fortere varm. Derfor stiller vi ofte temperaturen omtrent 20 grader lavere. # Hva gjør vifta?
234 # Du skal steke tre brett med kjeks samtidig. Hvilket program er best? # Varmluft # Grill ~ Da får bare det øverste brettet varme, og det svir seg.|Undervarme ~ Da får bare det nederste nok varme.|Bare lyset # Vifta fører varmen til alle brettene. # Hvilket program når alle hyllene?
234 # Osten på gratengen er blek, og resten er ferdig. Hva kan du gjøre? # Bruke grill i noen få minutter # Steke den en time til ~ Da tørker resten ut.|Skru av ovnen og vente|Sette den nederst i ovnen # Grillen varmer toppen. Bli stående, for det går fort. # Hvor kommer varmen fra i grillprogrammet?
234 # Hvorfor bør du ikke åpne ovnsdøra mange ganger mens kaka stekes? # Varmen slipper ut hver gang # Kaka tåler ikke lyset utenfra|Kaka blir for varm|Lukta gjør kaka tung # Temperaturen faller, og ei kake som ikke har stivnet, kan synke sammen. Se gjennom glasset. # Hva er det i ovnen som ikke er på kjøkkenet?
234 # Hvordan sjekker du om ei kake er ferdig? # Stikker en pinne midt i kaka # Løfter kaka opp av forma|Smaker på røra i midten|Måler hvor høy kaka er # Er pinnen tørr når du drar den ut, er kaka stekt i midten også. # Hvilken del av kaka blir ferdig sist?
234 # Hvilken brødskive har best smak av bruning? # Den gyllenbrune # Den bleke ~ Der har bruningen ikke begynt.|Den svarte ~ Den smaker bittert og svidd.|De smaker helt likt # Gyllenbrun er målet: Mye smak uten at noe er brent. # Midt mellom blek og svart. # o_bruning
234 # Hvorfor bør grønnsakene ligge spredt på brettet? # Da blir de brune og ikke dampet # Da blir de lettere å telle|Da trenger de ikke olje|Da holder brettet seg rent lenger # Ligger de tett oppå hverandre, damper de i sitt eget vann. Da kommer de ikke over 100 °C utenpå. # Hva skjer med vannet fra grønnsakene når de ligger i haug?
345 # Oppskriften sier 200 °C over- og undervarme. Du bruker varmluft. Hva stiller du på? # Omtrent 180 °C # Omtrent 220 °C ~ Varmluft trenger lavere, ikke høyere.|Omtrent 100 °C ~ Da blir maten knapt brun.|Akkurat 200 °C ~ Da blir maten ofte for mørk utenpå. # Varmluft gir varmen raskere til maten. Trekk fra omtrent 20 grader, og følg med. Ovner er ulike, så sjekk også bruksanvisningen. # Skal den være litt høyere eller litt lavere?
345 # Brødet er mørkt utenpå, men deigete inni. Hva var galt? # Ovnen var for varm # Ovnen var for kald ~ Da hadde brødet blitt blekt.|Brødet hevet for godt|Ovnen var forvarmet # For sterk varme bruner skorpa før midten rekker å bli stekt. Lavere varme og lengre tid hjelper. # Hvilken del fikk nok varme, og hvilken gjorde ikke?
345 # Bollene er bleke og tørre etter lang tid i ovnen. Hva var mest sannsynlig galt? # Ovnen var ikke varm nok # Ovnen var for varm ~ Da hadde de blitt mørke fort.|Bollene sto midt i|Deigen var for søt # I en lunken ovn tar stekingen lang tid. Vannet går ut, men bruningen kommer aldri skikkelig i gang. # Når blir mat brun?
345 # Olja i forma har tatt fyr inne i ovnen. Hva gjør du? # Holder døra lukket og skrur av # Åpner døra og heller på vann ~ Vann på brennende fett gir en eksplosjon av flammer.|Drar forma ut på benken ~ Da kan du få fettet over deg.|Åpner døra så røyken går ut ~ Da får brannen mer luft. # Uten ny luft kveles flammene. Rop på en voksen med en gang, og ring 110 hvis det ikke slokner. # Hva trenger en flamme for å brenne?
345 # Hvorfor pensler mange grønnsaker med litt olje før de stekes i ovnen? # Olja får varmen jevnt utover # Olja gjør dem kaldere|Olja erstatter all steketid|Olja hindrer at de blir brune # Olja legger seg inntil overflaten og leder varmen dit, så de blir gyldne og ikke tørre. # Hva ligger mellom grønnsaken og den varme lufta?
345 # Hvorfor lar vi kyllingen hvile noen minutter etter steking? # Saften fordeler seg i kjøttet # Den blir rå igjen inni|Den skal bli iskald|Bakteriene skal få sovne ~ De er alt døde når den er 75 °C. # Skjærer du med en gang, renner mye saft ut på fjøla. # Hva renner ut når du skjærer i den?
45 # Du skal steke laks (15 min) og poteter (45 min) i samme ovn. Hva er best? # Potetene inn 30 minutter før laksen # Alt inn på likt i 45 minutter ~ Da blir laksen tørr.|Alt inn på likt i 15 minutter ~ Da er potetene rå.|Laksen inn 30 minutter før potetene # 45 − 15 = 30 minutter. Da blir alt ferdig samtidig. # Regn ut forskjellen på tidene.
45 # Du halverer oppskriften på ei kake og bruker ei mindre form. Hva må du tenke på? # Den blir ferdig fortere # Den trenger dobbelt så lang tid|Ovnen må være halvparten så varm ~ Temperaturen er den samme. Halvparten av 180 °C er bare 90 °C.|Den trenger ingen forvarming # Mindre røre blir fortere varm i midten. Sjekk tidligere enn oppskriften sier. # Hvor langt må varmen inn til midten?
45 # Et kakestykke er brent på undersiden og rått på toppen. Hva bør endres? # Kaka bør stå høyere i ovnen # Kaka bør stå lavere i ovnen ~ Da blir undersiden enda mørkere.|Kaka bør stekes i kald ovn|Kaka bør ha mer sukker # Nederst er det sterkest varme på bunnen. På midten blir den jevnere. # Hvor kom det mest varme fra?
45 # Hvilken påstand om stekeovnen er feil? # Dobbel temperatur gir halv steketid # Midten av maten blir varm til slutt|Bruning gir mer smak|En våt gryteklut kan gi brannskade # Med dobbel varme svir maten utenpå mens midten er rå. Tid og temperatur kan ikke byttes slik. # Tenk på brødet som var mørkt utenpå og deigete inni.
`);
const ovnP = lesP(`
12 # Tørre grytekluter er tryggere enn våte # Våte grytekluter er tryggere enn tørre
12 # Ovnen skal vanligvis være varm før maten settes inn # Maten bør alltid stå i ovnen mens den varmes opp
12 # Midten av ovnen gir jevn varme # Bunnen av ovnen gir jevnest varme
123 # Brannskader skylles med lunkent vann i 20 minutter # Brannskader dekkes med smør i 20 minutter
123 # Mat blir brun ved mye høyere varme enn 100 °C # Mat blir brun når den ligger i kokende vann
123 # Dampen fra ovnen kan brenne deg # Dampen fra ovnen er helt ufarlig
234 # Varmluft har en vifte som flytter den varme lufta # Varmluft lager varme uten strøm
234 # Med varmluft bruker du ofte litt lavere temperatur # Med varmluft bruker du ofte mye høyere temperatur
234 # Grillen varmer maten ovenfra # Grillen varmer maten nedenfra
234 # Grønnsaker blir brunere når de ligger spredt # Grønnsaker blir brunere når de ligger i en haug
345 # For varm ovn kan gi brent skorpe og rå midte # For varm ovn gjør at midten blir ferdig først
345 # En fettbrann må aldri slokkes med vann # En fettbrann slokkes best med mye vann
345 # Ei lita kake blir fortere ferdig enn ei stor # Ei lita kake trenger lengre tid enn ei stor
45 # En lukket ovnsdør kan kvele flammene # En åpen ovnsdør kveler flammene fortest
45 # Ovner er litt ulike, så du må se og kjenne på maten # Alle ovner steker helt likt, så klokka er nok
`);
const TEMP = [150, 160, 175, 180, 190, 200, 210, 220, 225, 230, 250], HYLLE = ["øverst", "midten", "nederst"];
const ovnA = (n, r) => { const g = r.av(TEMP), p = r.av(PROG)[0], h = r.av(HYLLE), fig = F.ovn({ grader: g, program: p, hylle: h, alt: "En stekeovn. Les av temperaturen, programmet og hylla" }), k = r.hel(0, 2);
  if (n < 4) return k === 0 ? { type: "tall", sp: "Hvor mange grader er ovnen stilt på?", fig, svar: g, enhet: "°C", hint: "Se på knappen eller displayet med tall.", losning: `Ovnen står på **${g} °C**.` } : k === 1 ? { type: "valg", sp: "Hvilket program står ovnen på?", fig, svar: p, feil: PROG.map(x => x[0]).filter(x => x !== p).concat("bare lys"), hint: "Se på tegnet: vifte, streker eller bølger?", losning: `Ovnen står på **${p}**. ${PROG.find(x => x[0] === p)[1]}` } : { type: "valg", sp: "Hvor i ovnen står brettet?", fig, valg: ["øverst", "midten", "nederst"], svar: h, hint: "Tell hyllene.", losning: `Brettet står **${h === "midten" ? "på midten" : h}**. ${h === "midten" ? "Der er varmen jevnest." : h === "øverst" ? "Der blir toppen fort brun." : "Der blir bunnen fort brun."}` };
  const feilType = r.hel(0, 3), og0 = feilType === 0 ? r.av(TEMP.filter(x => Math.abs(x - g) >= 15)) : g, op = feilType === 1 ? r.av(PROG.map(x => x[0]).filter(x => x !== p)) : p, oh = feilType === 2 ? r.av(HYLLE.filter(x => x !== h)) : h; const v = ["Temperaturen", "Programmet", "Hylla", "Ingenting, alt er riktig"]; return { type: "valg", sp: `Oppskriften sier: **${og0} °C, ${op}, ${oh === "midten" ? "midterste hylle" : oh === "øverst" ? "øverste hylle" : "nederste hylle"}**. Hva er feil på denne ovnen?`, fig, valg: v, svar: v[feilType], hint: "Sjekk én ting om gangen: grader, program og hylle.", losning: feilType === 3 ? "Her stemmer både temperaturen, programmet og hylla." : feilType === 0 ? `Ovnen står på ${g} °C, men oppskriften sier ${og0} °C.` : feilType === 1 ? `Ovnen står på ${p}, men oppskriften sier ${op}.` : `Brettet står ${h === "midten" ? "på midten" : h}, men oppskriften sier ${oh === "midten" ? "midten" : oh}.` }; };
const kl = t => `${Math.floor(t / 60)}.${String(t % 60).padStart(2, "0")}`;
const ovnM = (n, r) => { const m = r.av([["Grovbrødet", 40], ["Brødet", 45], ["Lasagnen", 35], ["Formkaka", 50], ["Pizzaen", 12], ["Rotgrønnsakene", 35], ["Muffinsene", 15], ["Laksen", 15], ["Fiskegratengen", 40], ["Potetbåtene", 45]]), s = r.hel(15, 18) * 60 + r.av([5, 10, 15, 20, 25, 35, 40, 50]);
  if (n < 4) { const u = kl(s + m[1]), f = [kl(s + m[1] + 10), kl(s + m[1] - 10), kl(s + 60 + m[1])].filter(x => x !== u); return { type: "valg", sp: `${m[0]} settes i ovnen klokka **${kl(s)}** og skal steke i **${m[1]} minutter**. Når skal du ta ${/ene$/.test(m[0]) ? "dem" : /et$/.test(m[0]) ? "det" : "den"} ut?`, svar: u, feil: f, hint: "Legg til minuttene. Hvor mange er det igjen til neste hele time?", losning: `${kl(s)} pluss ${m[1]} minutter er **${u}**.` }; }
  if (r.sjanse(.5)) { const t = r.av([180, 190, 200, 210, 220, 225, 230]); return { type: "valg", sp: `Oppskriften gir **${t} °C** med over- og undervarme. Hva er et godt sted å starte hvis du bruker **varmluft**?`, svar: `${t - 20} °C`, feil: [`${t + 20} °C`, `${t} °C`, `${t - 100} °C`], hint: "Varmluft gir varmen fortere til maten. Trekk fra omtrent 20 grader.", losning: `${t} − 20 = **${t - 20} °C**. Følg med gjennom glasset, for ovner er ulike.` }; }
  const opp = r.av([10, 15]), hv = r.av([5, 10]), F0 = s + 60, st = F0 - hv - m[1] - opp; return { type: "valg", sp: `Middagen skal på bordet klokka **${kl(F0)}**. ${m[0]} trenger ${m[1]} minutter i ovnen og må hvile i ${hv} minutter etterpå. Ovnen bruker ${opp} minutter på å bli varm. Når må ovnen skrus på?`, svar: kl(st), feil: [...new Set([st + opp, st + hv, st + opp + hv, st - 30])].slice(0, 3).map(kl), hint: "Legg sammen alle tidene, og tell bakover fra middagen.", losning: `${opp} + ${m[1]} + ${hv} = ${opp + m[1] + hv} minutter. Teller du bakover fra ${kl(F0)}, kommer du til **${kl(st)}**.` }; };
const ovnS = (n, r) => { const [o, m] = r.av([[175, 95], [200, 80], [225, 65]]); return { type: "sim", sp: `Kyllingen skal være trygg, men ikke tørr. Ovnen står på **${o} °C**. Still inn tiden så det tykkeste stykket blir mellom **75 og 85 °C**.`, sim: "kjernetemperatur", start: { ovn: o, min: r.av([20, 35]), ting: "kylling" }, vis: ["min"], maal: { kjerne: [75, 85] }, riktige: { min: m }, hint: "Varmen bruker lang tid inn til midten. Se på tallet for kjernetemperaturen.", losning: `Omtrent ${m} minutter i denne modellen. Høyere ovnstemperatur gir kortere tid, men skorpa blir mørkere. Mål alltid med termometer på ordentlig.` }; };
const ovnB = trykkene("bruning", `
123 # Trykk på den som har fått akkurat passe farge. # brun # Den skal være gyllen, ikke svart. # Gyllenbrun mat har mye god smak fra bruningen.
123 # Trykk på den som er svidd. # svidd # Hvilken er svart? # Svidd mat smaker bittert. Ikke spis det svarte.
123 # Trykk på den der bruningen ikke har begynt. # blek # Hvilken har lysest farge? # Så lenge overflaten er våt, blir den ikke varmere enn 100 °C, og da blir den ikke brun.
234 # Trykk på den som så vidt har begynt å få farge. # lys # Lysere enn gyllenbrun, mørkere enn blek. # Overflaten er tørr og har kommet over omtrent 140 °C.
`, {}, ["blek", "lys", "brun", "svidd"]);
const ovnR = rekkene(`
12 # Sett bakverket fra kortest til lengst tid i ovnen. # blekt|så vidt gyllent|gyllenbrunt|svidd # Hva skjer med fargen etter hvert?
123 # Slik steker du noe i ovnen. Sett i rekkefølge. # Les temperaturen i oppskriften|Skru på ovnen og vent til den er varm|Sett inn maten|Still klokka|Ta ut maten med tørre grytekluter # Når må ovnen være varm?
234 # Slik tar du ut en varm form. Sett i rekkefølge. # Rydd plass på benken, og legg fram ei rist|Ta på tørre grytekluter, og åpne døra på gløtt|Vent til dampen har gått ut|Trekk ut rista, og løft forma|Sett forma på rista på benken # Hva må være klart før du har noe varmt i hendene?
234 # Du brant deg på ovnsdøra. Hva gjør du? # Flytt hånda fra varmen|Skyll med lunkent, rennende vann i 20 minutter|Dekk brannskaden med noe rent og tørt # Hva stopper varmen i huden? # Rop på en voksen med en gang. Skyllingen er viktigst, for den stopper varmen som fortsatt går innover i huden.
345 # Du skal steke poteter (45 min), kylling (30 min) og brokkoli (15 min). Alt skal være ferdig samtidig. Sett i rekkefølge. # Varm ovnen|Potetene inn|Vent 15 minutter|Kyllingen inn|Vent 15 minutter til|Brokkolien inn # Hva trenger lengst tid? # 45 − 30 = 15 og 30 − 15 = 15. Det som trenger lengst tid, skal først inn.
`);
const ovnProg = (n, r) => { const x = r.av(PROG), tegn = F.ovn({ grader: r.av([180, 200, 220]), program: x[0], hylle: "midten", alt: "En stekeovn med et program valgt" }); return r.sjanse(.5) ? { type: "valg", sp: "Hvordan kommer varmen til maten med programmet på denne ovnen?", fig: tegn, svar: x[1], feil: [...PROG.filter(y => y !== x).map(y => y[1]), "Kald luft kjøler maten ned nedenfra."], hint: "Se på tegnet på knappen: vifte, streker eller bølger øverst?", losning: `Programmet er **${x[0]}**. ${x[1]}` } : { type: "valg", sp: `Hvilket program er dette?\n\n«${x[1]}»`, svar: x[0], feil: [...PROG.filter(y => y !== x).map(y => y[0]), "bare lys"], hint: "Hvor kommer varmen fra?", losning: { t: `Det er **${x[0]}**.`, f: tegn } }; };
femte({
  id: "mh5-ovn", kap: "Trygt og godt på kjøkkenet", navn: "Steke i ovnen", ikon: "♨️", om: "Temperatur, program og hylle, og hvorfor mat blir brun.",
  forklar: () => [
    { t: "Kjenner du lukta av nybakt brød? Den kommer fra **bruningen**. Når overflaten på maten er tørr og blir over omtrent **140 °C**, lager varmen ny farge, ny lukt og ny smak. Kokt mat blir aldri brun, for vann stopper på 100 °C.", f: F.bilde("bruning", { navn: ["blek", "lys", "brun", "svidd"] }) },
    { t: "Oppskriften forteller tre ting om ovnen: hvor **varmt**, hvilket **program** og hvilken **hylle**. Denne ovnen står på 200 °C, over- og undervarme, på midterste hylle. Finner du alt på tegningen?", f: F.ovn({ grader: 200, program: "over- og undervarme", hylle: "midten", alt: "En ovn på 200 grader, over- og undervarme, midterste hylle" }) },
    { t: "**Over- og undervarme** gir rolig varme fra to sider og passer til det meste. **Varmluft** har en vifte som blåser varmen rundt. Den er fin når du har flere brett. Varmen når maten fortere, så vi stiller ofte omtrent **20 grader lavere**. **Grillen** gir sterk varme ovenfra, og den svir maten fort.", f: kol(F.ovn({ grader: 180, program: "varmluft", hylle: "midten", alt: "En ovn på varmluft, 180 grader" }), F.ovn({ grader: 225, program: "grill", hylle: "øverst", alt: "En ovn på grill, 225 grader, øverste hylle" })) },
    { t: "Skru på ovnen **før** du setter inn maten. Det heter å **forvarme**. Tiden i oppskriften gjelder en ovn som alt er varm. Setter du inn et brød mens ovnen er kald, stemmer ikke tiden, og brødet kan bli tørt.", f: F.flyt(["Skru på ovnen", "Vent til den er varm", "Sett inn maten", "Still klokka"]) },
    { t: "Varmen begynner utenpå og går sakte innover. Derfor kan en kylling være brun utenpå og rå i midten. Still på ovnen og tiden. Når er det tykkeste stykket **75 °C**? Hva skjer når ovnen er varmere?", f: F.sim("kjernetemperatur", { ovn: 200, min: 40, ting: "kylling" }) },
    { t: "Ovnen er det varmeste stedet på kjøkkenet. Bruk **tørre** grytekluter, åpne døra på **gløtt** så dampen går ut, og sett forma på ei rist. Brenner du deg, skyller du med **lunkent, rennende vann i 20 minutter**. Ikke bruk is eller smør.", f: F.bilde("forstehjelp", { navn: ["brent", "vann"], }) },
    { t: "Test ovnen med rotgrønnsaker! Kutt dem like store, og spred dem utover brettet. Ligger de i haug, damper de i stedet for å bli brune. Lag dem sammen med en voksen.", f: F.oppskrift({ tittel: "Ovnsbakte rotgrønnsaker med kikerter", porsjoner: 4, tid: "1 time", ovn: "210 grader", voksen: "ved ovnen og med kniven", bilde: F.rett("ovnsgronnsaker", { b: 150, alt: "Ovnsbakte grønnsaker" }), ting: [[600, "g", "poteter"], [4, "", "gulrøtter"], [0.5, "", "kålrot"], [1, "", "rødløk"], [1, "boks", "kikerter (ca. 400 g)"], [3, "ss", "rapsolje"], [1, "ts", "tørket timian"], [0.75, "ts", "salt"], "Kald saus", [2, "dl", "yoghurt naturell"], [1, "ts", "sitronsaft"]], utstyr: ["stekebrett med bakepapir", "kniv og skjærefjøl", "tørre grytekluter"], steg: ["Forvarm ovnen til 210 °C, over- og undervarme.", "Vask potetene. Skrell gulrøtter og kålrot. Kutt alt i biter på ca. 2 cm, og løken i båter.", "Bland grønnsakene med olje, timian og salt. **Spred** dem utover brettet.", "Stek på midterste hylle i 25 minutter.", "Hell vannet av kikertene. Rør om på brettet, ha på kikertene, og stek i 10–15 minutter til. Alt skal være mørt og gyllent.", "Rør sammen yoghurt og sitronsaft, og server ved siden av."], tips: "Bruk det du har: selleri, pastinakk eller søtpotet passer også. Havrebasert yoghurt passer for dem som ikke tåler melk." }) },
    { t: "Husk: **Varm ovn først. Midten av ovnen til det meste. Tørre kluter. Se på maten, ikke bare på klokka.** Neste gang noe står i ovnen, kan du kikke gjennom glasset og prøve å se når bruningen begynner." }
  ],
  oppgave: blanding(["aabsvqqrg", "aabgsvkqqprm", "aagSsqqkprm", "aamSqqqprk", "aamSqqqqpr"], { a: ovnA, b: ovnB, g: ovnProg, s: ovnK.s, v: ovnK.v, k: ovnK.f, q: spm(ovnQ, "Tenk på varmen: Hvor kommer den fra, og hvor langt inn skal den?"), p: sanne(ovnP, "Tenk på hvordan varmen går fra ovnen til maten."), r: ovnR, m: ovnM, S: ovnS })
});

/* ---------- Fagordene i oppskrifter ---------- */
const fagB = begreper(`
elte # jobbe med deigen til den blir glatt og seig # 123
heve # la deigen stå lunt så den blir større # 123
etterheve # la ferdig formede boller vokse en gang til før steking # 2345
kjevle # rulle deigen tynn og flat # 123
piske # slå inn luft med visp # 123
sikte # riste mel gjennom en sil så klumpene blir borte # 1234
koke opp # varme til væsken bobler # 123
frese # steke mykt i litt fett uten at det blir brunt # 2345
brune # steke på sterk varme til overflaten får mørk farge # 234
spe # helle i litt væske om gangen mens du rører # 2345
jevne # gjøre en saus tykkere, for eksempel med mel # 2345
vende inn # blande rolig fra bunnen og opp så lufta blir værende # 2345
smake til # kjenne på smaken til slutt og justere # 123
svelle # stå i ro mens melet trekker til seg væske # 2345
pensle # stryke på et tynt lag egg, olje eller smør # 123
gratinere # gi retten gyllen skorpe under sterk varme ovenfra # 345
marinere # la maten ligge i en smaksrik blanding før steking # 2345
tine # la frossen mat bli myk igjen # 123
rive # lage strimler med et redskap som har skarpe hull # 123
grovhakke # kutte raskt i store, ujevne biter # 234
mose # trykke kokt mat til en jevn, myk masse # 123
sile # helle gjennom et redskap som tar vare på bitene og slipper væsken # 234
forvarme # gjøre ovnen varm før maten settes inn # 1234
glasere # dekke med et blankt, søtt lag # 345
smuldre # gni smør og mel til det ligner sand # 345
bløtlegge # la tørre bønner ligge i vann over natta # 2345
blansjere # koke grønnsaker svært kort og kjøle dem raskt # 345
dryss # litt pynt eller smak strødd over på slutten # 234
klype # det du får mellom tommel og pekefinger # 1234
emne # et stykke deig som er klart til å formes # 345
porsjon # så mye mat som er beregnet til én person # 123
romtemperert # verken kald eller varm, omtrent 20 °C # 2345
etter smak # så mye du selv synes passer # 2345
kraft # væske med mye smak etter lang koking # 345
al dente # kokt, men med litt motstand når du biter # 345
`, "Tenk på hva hendene gjør når de følger oppskriften.");
// Bilde av et steg: hvilket ord hører til?
const FBILD = [["pannekakesteg", 3, "svelle", "Røra står i ro, og klokka viser 30 minutter."], ["suppesteg", 2, "frese", "Løken steker mykt i litt fett."], ["suppesteg", 5, "kjøre glatt", "Stavmikseren gjør suppa jevn og uten biter."], ["sausesteg", 3, "spe", "Melka helles i litt om gangen mens vispen går."], ["sausesteg", 5, "smake til", "Krydderet er i. Nå kjenner kokken på smaken."], ["kakesteg", 1, "piske", "Mikseren slår luft inn i egg og sukker."], ["kakesteg", 2, "sikte", "Melet ristes gjennom en sil."], ["kakesteg", 3, "vende inn", "Slikkepotten går rolig fra bunnen og opp."], ["deigsteg", 2, "elte", "Hendene skyver og bretter deigen."], ["deigsteg", 3, "heve", "Deigen står lunt under et klede i en time."], ["grotsteg", 3, "koke opp", "Væsken har begynt å boble."]];
const fagV = (n, r) => { const x = r.av(FBILD), f = r.trekk(FBILD.filter(y => y[2] !== x[2] && !(x[2] === "heve" && y[2] === "svelle") && !(x[2] === "svelle" && y[2] === "heve") && !(x[2] === "piske" && y[2] === "kjøre glatt") && !(x[2] === "kjøre glatt" && y[2] === "piske") && !(x[2] === "smake til" && /spe|koke/.test(y[2])) && !(x[2] === "spe" && y[2] === "piske")), 3); return { type: "valg", sp: "Hvilket ord fra oppskriften passer til bildet?", fig: F.bildesteg(x[0], x[1], { b: 210, alt: "Et steg i en oppskrift" }), svar: x[2], feil: f.map(y => y[2]), hint: "Hva gjør hendene eller redskapet på bildet?", losning: `${x[3]} Det heter å **${x[2]}**.` }; };
const fagPar = (n, r) => { const l = r.trekk(FBILD.filter(x => !["koke opp"].includes(x[2])), n < 4 ? 3 : 4); return { type: "par", sp: "Koble bildet til riktig ord.", par: l.map(x => [{ f: F.bildesteg(x[0], x[1], { b: 120, alt: x[3] }) }, x[2]]), hint: "Begynn med redskapene: visp, sil, slikkepott eller bare hender?", losning: l.map(x => `**${stor1(x[2])}:** ${x[3]}`).join("\n") }; };
const FYLL = R(`
12 # Skru på ovnen først. Den må [forvarmes|avkjøles|siktes] til 200 grader. # Ovnen skal være varm før maten settes inn.
12 # [Pisk|Skrell|Kjevl] egg og sukker til det er lyst og fullt av luft. # Å piske er å slå inn luft.
12 # La deigen [heve|koke|smelte] lunt til den er dobbelt så stor. # Gjæren lager gass, og deigen vokser.
12 # [Kjevl|Sil|Kok] pizzadeigen tynn med en rund stokk. # Kjevlen ruller deigen flat.
123 # [Skrell|Hev|Pisk] potetene, og [kok|kjevl|sikt] dem til de er møre. # Først bort med skallet, så i kjelen.
123 # [Smak til|Elt|Kjevl] suppa med litt salt og pepper rett før du serverer. # Da kjenner du på smaken og justerer.
123 # [Pensle|Riv|Kok] bollene med egg, så blir de blanke. # Å pensle er å stryke på et tynt lag.
234 # [Fres|Fosskok|Pisk] løken i litt smør til den er blank, men ikke [brun|myk|varm]. # Fresing er myk steking uten bruning.
234 # [Spe|Elt|Riv] med melk, litt om gangen, mens du [rører|kjevler|skreller]. # Litt væske om gangen gir færre klumper.
234 # La pannekakerøra [svelle|gratinere|koke] i 30 minutter før du steker. # Melet trekker til seg væske.
234 # [Mariner|Sikt|Kjevl] kyllingen i olje, sitron og krydder før du [steker|rører|måler] den. # Marinaden setter smak på maten før steking.
345 # [Vend|Pisk|Kok] melet forsiktig inn i eggedosisen med en [slikkepott|kniv|gaffel], så lufta blir værende. # Hard røring slår ut lufta.
345 # [Bløtlegg|Stek|Gratiner] de tørre bønnene over natta, og [hell av|drikk|frys] vannet før koking. # Tørre bønner må trekke vann og så kokes godt.
345 # [Gratiner|Blansjer|Elt] pastaretten øverst i ovnen til osten er [gyllen|rå|frossen]. # Gratinering gir gyllen skorpe.
345 # [Blansjer|Glaser|Brun] brokkolien i ett minutt, og ha den rett i [iskaldt|kokende|lunkent] vann. # Det kalde vannet stopper kokingen, så brokkolien holder seg grønn.
345 # [Jevn|Sikt|Skrell] sausen med mel rørt ut i [kaldt|kokende|salt] vann, så slipper du klumper. # Kaldt vann skiller melkornene før de tykner.
345 # [Smuldre|Kok|Sil] smør og mel mellom fingrene til det ligner [sand|suppe|sirup]. # Slik lager du smuldretopping.
45 # Pastaen skal være [al dente|gratinert|glasert], altså med litt [motstand|sukker|skorpe] når du biter. # Al dente er italiensk og betyr «til tannen».
45 # Kok opp, og la sausen [koke inn|heve|tine] uten lokk til den er passe tykk. # Vannet går ut som damp, og sausen tykner.
`);
const fagF = (n, r) => { const [, t, h] = r.av(FYLL.filter(x => x[0].includes(n))); return { type: "fyll", sp: "Velg ordene som passer i oppskriften.", tekst: t, hint: "Les hele setningen. Hva skal bli resultatet?", losning: h }; };
const fagQ = lesQ(`
12 # «Kok opp vannet.» Hva gjør du? # Varmer til det bobler # Heller vannet ut|Har isbiter i vannet|Rører vannet kaldt # Når vannet bobler, er det kokt opp. # Hva ser du i kjelen når noe koker?
12 # «Pynt med et dryss hakkede nøtter.» Hva gjør du? # Strør litt over til slutt # Koker nøttene i sausen|Har alt i en egen skål i skapet|Elter nøttene inn i deigen # Et dryss er litt av noe, strødd oppå. # Hvor mye er et dryss?
12 # «Ha i en klype salt.» Hvor mye er det? # Det som får plass mellom to fingre # En stor, full neve ~ Da blir maten altfor salt.|Et helt desilitermål|Ingenting, det er en spøk # En klype er det du får mellom tommel og pekefinger. # Hva kan du klype med?
12 # «Avkjøl kaka før du pynter.» Hvorfor? # Kremen smelter på varm kake # Kaka blir rå igjen|Pynten blir for tung|Da kan ingen se kaka # Varme får krem og glasur til å renne. # Hva skjer med smør i varme?
123 # Hva er forskjellen på å heve og å svelle? # Hevet deig blir større, svellet røre blir tykkere # Det er to ord for det samme|Heving skjer i fryseren, svelling i den varme ovnen|Svelling krever alltid gjær ~ Svelling trenger bare mel eller gryn og væske. # Heving gir luft i deigen. Svelling er at mel og gryn trekker til seg væske. # Hva skjer med en bolledeig, og hva skjer med pannekakerøre?
123 # «Smak til med salt.» Hva er lurt? # Ha i litt, smake og kjenne etter # Ha i alt saltet med en gang ~ Salt kan ikke tas ut igjen.|Smake før du har laget maten|Bytte saltet med sukker # Du kan alltid ha i mer, men aldri ta ut. Bruk ren skje hver gang. # Hva kan du ikke angre på?
123 # «La fisken tine i kjøleskapet.» Hvorfor ikke på benken? # Bakterier vokser i romvarme # Benken blir for våt til å brukes|Fisken fryser mer på benken|Fisken får farge av benken # Utenpå blir fisken varm lenge før midten er tint. I kjøleskapet holder alt seg kaldt. # Hvor kan bakterier vokse fort?
234 # «Fres løken.» Hva er det du ikke vil ha? # Brune, sprø løkbiter # Blank og myk løk ~ Det er nettopp det du vil ha.|Litt fett i panna|Lukt av løk # Fresing er rolig steking. Løken blir myk, blank og søt. # Er frese rolig eller voldsomt?
234 # «Spe sausen med melk.» Hvorfor litt om gangen? # Da slipper du klumper # Da blir melka billigere|Da koker melka bort|Da trenger du ikke røre ~ Du må røre hele tiden. # Melet rekker å blande seg inn før neste skvett. # Hva skjer hvis all melka helles i på en gang?
234 # «Vend inn melet forsiktig.» Hva skjer hvis du rører hardt? # Lufta går ut, og kaka blir flat # Kaka blir ekstra høy|Melet blir til sukker|Kaka blir salt # Eggedosisen er full av små luftbobler. Hard røring sprekker dem. # Hva er det i eggedosis som gjør kaka luftig?
234 # Oppskriften sier «smør, romtemperert». Hva må du gjøre? # Ta det ut av kjøleskapet i god tid # Koke det i en kjele|Legge det i fryseren|Bruke olje i stedet # Romtemperert smør er mykt og lett å røre inn. # Hvor lang tid tar det før smør blir mykt?
234 # Hva betyr det når oppskriften sier «pepper etter smak»? # Du bestemmer mengden selv # Du skal ha på pepper etter at du har spist|Du skal ikke ha på pepper|Du må ha nøyaktig 1 ts # Folk liker ulikt. Begynn med litt. # Hvem sin smak er det snakk om?
345 # «1 dl hakket persille» eller «1 dl persille, hakket»? Hva er forskjellen? # Om du måler før eller etter hakking # Det ene er fersk persille, det andre er tørket|Det ene er for barn, det andre for voksne|Det er ingen forskjell ~ Hakket persille pakker seg tettere, så du får mer. # Står «hakket» først, hakker du og måler etterpå. Står det til slutt, måler du først. Det samme gjelder nøtter og ost. # Hva gjør du først i hvert tilfelle?
345 # Hvorfor blansjerer kokker brokkoli og har den rett i iskaldt vann? # Det kalde vannet stopper kokingen # Brokkolien skal bli myk|Vannet smaker bedre|Brokkolien skal fryse til is # Brokkolien blir sprø og klart grønn fordi varmen stopper med en gang. # Hva ville skje hvis den ble liggende varm?
345 # Oppskriften sier «hell av kraften, men ta vare på den». Hva er kraften? # Væsken med smak i kjelen # Musklene du bruker|Dampen over kjelen|Avfallet etter skrellingen # Vannet har fått smak av grønnsaker eller kjøtt og kan bli saus eller suppe. # Hva er igjen i kjelen når maten er tatt opp?
345 # «Gratiner til osten er gyllen.» Hvor i ovnen er varmen du trenger? # Øverst # Nederst ~ Da blir bunnen mørk, ikke osten.|Utenfor døra|Alle steder er like gode # Gratinering gir skorpe ovenfra, gjerne med grillen på. Bli stående, for det går fort. # Hvor er osten på retten?
45 # En oppskrift sier: «Tilsett egget i den kokende sausen.» Resultatet ble en saus med eggeklumper. Hva skulle stått? # Spe egget med litt varm saus først # Kok egget hardt før du har det i|Bruk dobbelt så mange egg|Tilsett egget med skallet på # Da blir egget sakte varmt og stivner ikke i klumper. Etterpå kan det has i sausen. # Hva skjer med egg som plutselig blir veldig varmt?
45 # Hvilken oppskrift er tydeligst for en som aldri har laget mat? # «Kok potetene i 20 minutter, til de er møre» # «Kok potetene på vanlig måte» ~ Hva er vanlig måte?|«Kok potetene lenge nok»|«Gjør potetene ferdige på den måten som passer» # Den sier både hvor lenge og hva du skal se etter. # Hvilken svarer på hvor lenge og hvordan du ser at det er ferdig?
45 # Oppskriften sier «brun kjøttdeigen i to omganger». Hvorfor ikke alt på en gang? # Full panne gir koking, ikke bruning # Kjøttet blir ferdig altfor fort|Da blir det dobbelt så mye mat|Saltet virker bare to ganger # Mye kaldt kjøtt kjøler panna, og saften koker i stedet for å dampe bort. # Hvor varmt blir det i ei panne full av saft?
`);
const fagP = lesP(`
12 # Å kjevle er å rulle deigen flat # Å kjevle er å koke deigen
12 # Å piske er å slå inn luft # Å piske er å slå ut luft
12 # En klype er litt mellom to fingre # En klype er en hel neve
123 # Å heve er å la deigen vokse # Å heve er å løfte deigen høyt
123 # Å smake til er å justere smaken til slutt # Å smake til er å spise opp maten
234 # Å frese er å steke mykt uten å brune # Å frese er å steke til alt er svart
234 # Å spe er å ha i litt væske om gangen # Å spe er å helle av all væsken
234 # Mel sveller når det trekker til seg væske # Mel sveller når det blir helt tørt
234 # Romtemperert er omtrent 20 °C # Romtemperert er omtrent 100 °C
345 # Å gratinere gir gyllen skorpe # Å gratinere er å koke i mye vann
345 # Å blansjere er å koke svært kort # Å blansjere er å koke i flere timer
345 # Bløtlagte bønner må kokes etterpå # Bløtlagte bønner kan spises rett fra vannet
345 # Å vende inn holder på lufta # Å vende inn presser ut lufta
45 # «Hakket» først i linja betyr at du hakker før du måler # «Hakket» først i linja betyr at du måler før du hakker
45 # Kraft kan gi smak til suppe og saus # Kraft er det samme som sterk varme på plata
`);
const fagBild = (n, r) => { const [id, tit] = r.av([["pannekakesteg", "pannekaker"], ["suppesteg", "grønnsakssuppe"], ["sausesteg", "hvit saus"], ["deigsteg", "boller"], ["kakesteg", "sukkerbrød"]]), t = F.bildestegtekst(id), ant = n < 3 ? 4 : 5, l = r.trekk([0, 1, 2, 3, 4, 5], ant).sort((a, b) => a - b); return { type: "rekke", sp: `Slik lager du **${tit}**. Sett bildene i rekkefølge.`, svar: l.map(i => ({ f: F.bildesteg(id, i + 1, { b: 110, nr: false, alt: t[i][0] }), t: stor1(t[i][0]) })), hint: "Hva må være klart før neste steg kan begynne?", losning: `Riktig rekkefølge: ${l.map(i => t[i][0]).join(" → ")}.` }; };
const fagR = rekkene(`
123 # Slik bruker du en ny oppskrift. Sett i rekkefølge. # Les hele oppskriften|Finn fram råvarer og utstyr|Mål opp|Lag maten steg for steg|Rydd og vask opp # Hva må du vite før du begynner?
234 # Hvit saus: Sett fagordene i rekkefølge. # Smelt smøret|Rør inn melet|Spe med melk|La det småkoke|Smak til # Når kommer væsken?
234 # Gjærbakst: Sett fagordene i rekkefølge. # Bland|Elt|Hev|Form|Etterhev|Stek # Når formes bollene?
345 # Tørre bønner til gryterett. Sett i rekkefølge. # Bløtlegg over natta|Hell av vannet|Kok til de er helt møre|Ha dem i gryteretten # Hva trenger bønnene først? # Bløtlegging og god koking gjør bønnene både møre og trygge.
345 # Brokkoli som skal være sprø og grønn. Sett i rekkefølge. # Kok opp vannet|Ha i brokkolien|Vent ett minutt|Løft den over i iskaldt vann|La den renne av seg # Hva stopper kokingen?
`);
const fagS = kurvene(["Forberede", "Varme", "Avslutte"], `
0 # skrelle # Skallet tas av før maten varmes. # 123
0 # sikte mel # Det gjøres før melet blandes inn. # 1234
0 # bløtlegge bønner # Det gjøres dagen før. # 2345
0 # marinere # Maten ligger og får smak før den stekes. # 2345
0 # veie og måle # Det gjøres før du begynner. # 123
0 # finhakke løk # Løken må hakkes før den kan freses. # 123
0 # tine # Frossen mat må tines først. # 1234
1 # frese # Å frese er å steke mykt i fett. # 2345
1 # småkoke # Maten ligger i varm væske. # 123
1 # brune # Sterk varme gir farge. # 1234
1 # gratinere # Ovnen gir skorpe. # 345
1 # blansjere # Kort koking. # 345
1 # steke # Panna eller ovnen er varm. # 123
1 # koke opp # Væsken varmes til den bobler. # 123
2 # smake til # Det siste du gjør før du serverer. # 123
2 # strø over persille # Urter mister smak og farge når de koker lenge. # 1234
2 # legge opp på fat # Maten er ferdig og skal på bordet. # 123
2 # pynte # Det gjøres rett før maten bæres inn. # 1234
2 # drysse over ristede frø # Det sprø legges på helt til slutt, ellers blir det mykt. # 1234
2 # servere # Maten settes fram. # 2345
`, { sp: "Når i matlagingen gjør du dette? Sorter.", en: t => `Når gjør du dette vanligvis: **${t}**?`, alle: (k, i) => ["Velg alt du gjør for å forberede, før maten varmes.", "Velg alt som betyr å varme maten på en eller annen måte.", "Velg alt du gjør når maten er ferdig varmet."][i], hint: "Tenk deg en middag fra start til slutt." });
femte({
  id: "mh5-fagord", kap: "Oppskriften", navn: "Fagordene i oppskrifter", ikon: "📖", om: "Frese, spe, svelle og vende inn: Knekk kokkespråket.",
  forklar: () => [
    { t: "«Fres løken, spe med kraft og jevn sausen.» Høres det ut som et hemmelig språk? Det er det nesten! Oppskrifter bruker **fagord** fordi ett ord kan bety en hel setning. Kan du ordene, kan du lage nesten hva som helst.", f: F.flyt(["Fres = stek mykt i fett", "Spe = hell i litt om gangen", "Jevn = gjør tykkere"]) },
    { t: "Noen ord handler om **varme**. Når du **freser** løk (noen sier surrer), skal den bli blank og myk, ikke brun. Når du **bruner** kjøtt, vil du ha sterk varme og mørk farge. Samme panne, men helt ulikt resultat.", f: kol(F.bildesteg("suppesteg", 2, { b: 170, alt: "Løk freses i en gryte" }), F.rett("kjottkaker", { b: 170, alt: "Brune kjøttkaker" })) },
    { t: "Andre ord handler om **luft**. **Piske** er å slå luft inn. **Vende inn** er å blande rolig, fra bunnen og opp, så lufta blir værende. Rører du hardt i en eggedosis, sprekker boblene, og kaka blir flat.", f: kol(F.bildesteg("kakesteg", 1, { b: 170, alt: "Egg og sukker piskes" }), F.bildesteg("kakesteg", 3, { b: 170, alt: "Mel vendes forsiktig inn" })) },
    { t: "**Spe** og **svelle** forveksles ofte. Å spe er at **du** heller i væske, litt om gangen, så det ikke blir klumper. Å svelle er at **melet** drikker opp væsken mens røra står i ro. Etter en halv time er pannekakerøra tykkere, og pannekakene holder bedre sammen.", f: kol(F.bildesteg("sausesteg", 3, { b: 170, alt: "Saus spes med melk" }), F.bildesteg("pannekakesteg", 3, { b: 170, alt: "Pannekakerøre sveller i 30 minutter" })) },
    { t: "Trykk på bildene i denne oppskriften. Hvor mange fagord finner du? Se etter ordene **visp**, **svelle** og **øse**.", f: F.bilde("pannekakesteg", { utforsk: true }) },
    { t: "Se også på de små ordene. «1 dl **hakkede** nøtter» betyr: Hakk først, mål etterpå. «1 dl nøtter, **hakket**» betyr: Mål først, hakk etterpå. Og «etter smak» betyr at **du** bestemmer. Begynn alltid med litt.", f: F.tabell([["Det står", "Gjør først"], ["1 dl hakkede nøtter", "hakk"], ["1 dl nøtter, hakket", "mål"], ["smør, romtemperert", "ta ut smøret"]]) },
    { t: "Les **hele** oppskriften før du begynner. Her er det gjemt en halvtimes venting. Den er dum å oppdage når alle er sultne! Lag pannekakene sammen med en voksen, og bruk fagordene mens dere jobber.", f: F.oppskrift({ tittel: "Pannekaker", porsjoner: 4, tid: "75 min", voksen: "ved stekepanna", bilde: F.rett("pannekaker", { b: 150, alt: "En stabel pannekaker" }), ting: [[3, "dl", "hvetemel"], [0.5, "ts", "salt"], [6, "dl", "melk"], [3, "", "egg"], [2, "ss", "smør til steking"], "På toppen", ["", "", "bær eller syltetøy"]], utstyr: ["bolle", "visp", "øse", "stekepanne", "stekespade"], steg: ["**Bland** mel og salt. Ha i halvparten av melka, og **pisk** til røra er glatt.", "**Spe** med resten av melka, og pisk inn eggene.", "La røra **svelle** i 30 minutter.", "Smelt litt smør i ei panne på middels varme. Hell i en øse røre, og vipp panna så den renner utover.", "Snu når kanten er tørr og undersiden er gyllen. Stek ca. 1 minutt til."], bildesteg: F.bildesteg("pannekakesteg"), tips: "Røra gir omtrent 8 pannekaker. Bytt halvparten av hvetemelet med sammalt mel for mer fiber. Tåler noen ikke melk, bruker du havredrikk og steker i rapsolje i stedet for smør." }) }
  ],
  oppgave: blanding(["vvfpboqPrs", "vvfpbohqPrsk", "vkfpohqPrRsw", "kfpohqqPRwr", "fpohqqqPRkw"], { v: fagV, k: fagPar, f: fagF, p: fagB.p, b: fagB.o, o: fagB.o, h: fagB.h, q: spm(fagQ, "Se for deg hva kokken gjør med hendene."), P: sanne(fagP, "Se for deg hva kokken gjør."), r: fagBild, R: fagR, s: fagS.s, w: fagS.f }),
  rask: raskAv(`
Rulle deigen flat # kjevle
Slå inn luft # piske
Deigen vokser # heve
Steke mykt i fett # frese
Litt væske av gangen # spe
Melet drikker væske # svelle
Gjøre sausen tykkere # jevne
Mel gjennom sil # sikte
Stryke på egg # pensle
Gyllen ost på topp # gratinere
Justere smaken # smake til
Jobbe med deigen # elte
Trykke til mos # mose
Kort koking # blansjere
Smak før steking # marinere
Mellom to fingre # klype
Frossent blir mykt # tine
`)
});

/* ---------- Mål og vekt ---------- */
// Gram i 1 dl (samme tall i alle bøkene), og hva kjøkkenvekta kan vise i bollen
const DLVEKT = [["hvetemel", 60, "mel"], ["havregryn", 40, "havregryn"], ["sukker", 90, "sukker"], ["ris", 80, "ris"], ["linser", 80, "linser"], ["rosiner", 60, "rosiner"], ["kakao", 40, "kakao"], ["melk", 100, ""]];
const dlTab = l => F.tabell([["1 dl", "veier"], ...l.map(x => [x[0], x[1] + " g"])]);
const beger = (v, o = {}) => F.maalebeger({ dl: v, stor: v > 5, alt: "Et målebeger med væske. Les av streken", ...o });
const vekta = (g, t = "mel") => F.kjokkenvekt({ g, ting: t, alt: "En kjøkkenvekt. Les av tallet" });
const VAESKE = [["vann", "#8fcbe9"], ["melk", "#f6f3ea"], ["bringebærsaft", "#d9476a"], ["appelsinjuice", "#f3a63b"]];
const maalA = (n, r) => { const [ting, farge] = r.av(VAESKE), v = n < 2 ? r.hel(2, 9) / 2 : r.hel(3, 19) / 2;
  if (n < 3) return { type: "tall", sp: `Hvor mange desiliter ${ting} er det i målet?`, fig: beger(v, { farge }), svar: v, enhet: "dl", hint: "Finn den nærmeste streken med tall. Streken midt imellom er en halv dl.", losning: `Det er **${tall(v)} dl** ${ting}.` };
  if (n === 3 && r.sjanse(.5)) return { type: "tall", sp: `Hvor mange **milliliter** ${ting} er det i målet?`, fig: beger(v, { farge }), svar: v * 100, enhet: "ml", hint: "Les av i desiliter først. 1 dl er 100 ml.", losning: `Målet viser ${tall(v)} dl. ${tall(v)} · 100 = **${v * 100} ml**.` };
  const m = v + r.hel(1, 7) / 2; return { type: "tall", sp: `Oppskriften sier **${tall(m)} dl ${ting}**. Så mye har du helt i. Hvor mange desiliter mangler?`, fig: beger(v, { farge }), svar: m - v, enhet: "dl", hint: "Les av målet først. Hvor langt er det opp til tallet i oppskriften?", losning: `Målet viser ${tall(v)} dl. ${tall(m)} − ${tall(v)} = **${tall(m - v)} dl**.` }; };
const maalV = (n, r) => { const [navn, , t] = r.av(DLVEKT.filter(x => x[2])), g = r.hel(n < 3 ? 5 : 21, n < 3 ? 45 : 90) * 10;
  if (n < 2) return { type: "tall", sp: `Hvor mange gram ${navn} viser vekta?`, fig: vekta(g, t), svar: g, enhet: "g", hint: "Les tallet på skjermen.", losning: `Vekta viser **${g} gram**.` };
  if (n < 4) { const m = g + r.hel(2, 15) * 10; return { type: "tall", sp: `Du trenger **${m} g ${navn}**. Vekta er nullstilt med bollen på. Hvor mange gram mangler?`, fig: vekta(g, t), svar: m - g, enhet: "g", hint: `Tell opp fra ${g} til ${m}.`, losning: `${m} − ${g} = **${m - g} g**.` }; }
  const b = r.av([180, 220, 250, 310, 350]); return { type: "tall", sp: `Kokken glemte å nullstille. Den tomme bollen veier **${b} g**. Med ${navn} i viser vekta dette. Hvor mange gram ${navn} er det?`, fig: vekta(g + b, t), svar: g, enhet: "g", hint: "Vekta viser bollen og maten til sammen.", losning: `${g + b} − ${b} = **${g} g** ${navn}. Med tara-knappen slipper du å regne.` }; };
const SKJE = { ss: 15, ts: 5, krm: 1 };
const maalS = (n, r) => { const a = r.hel(1, n < 3 ? 2 : 3), [e, f] = r.trekk(["ss", "ts", "krm"], 2);
  if (n < 3) { const g = r.trekk(["krm", "ts", "ss", "dl"].filter(x => x !== e), 3), ml = { ...SKJE, dl: 100 }, nv = { krm: "kryddermål", ts: "teskje", ss: "spiseskje", dl: "desiliter" }; return { type: "valg", sp: `Hvilket mål rommer **${ml[e]} ml**?`, svar: nv[e], feil: g.map(x => nv[x]), hint: "Den minste skjeen rommer 1 ml. Den største rommer 15 ml.", losning: `En ${nv[e] === "kryddermål" ? "full skje med merket krm (kryddermål)" : nv[e]} rommer **${ml[e]} ml**.`, fig: undefined }; }
  const b = r.hel(1, 3), s = a * SKJE[e] + b * SKJE[f]; return { type: "tall", sp: "Hvor mange milliliter er det i skjeene til sammen?", fig: F.skjemaal([`${a} ${e}`, `${b} ${f}`]), svar: s, enhet: "ml", hint: "1 ss er 15 ml, 1 ts er 5 ml, og 1 krm er 1 ml.", losning: `${a} · ${SKJE[e]} + ${b} · ${SKJE[f]} = **${s} ml**.` }; };
const OMR = [["l", "dl", 10, "123"], ["dl", "ml", 100, "123"], ["ss", "ts", 3, "123"], ["kg", "g", 1000, "123"], ["ss", "ml", 15, "234"], ["ts", "ml", 5, "123"], ["dl", "l", .1, "345"], ["ml", "dl", .01, "345"], ["g", "kg", .001, "45"], ["ts", "ss", 1 / 3, "345"]];
const ENAVN = { l: "liter", dl: "desiliter", ml: "milliliter", ss: "spiseskjeer", ts: "teskjeer", kg: "kilo", g: "gram" };
const OMRV = { "l>dl": [1, 2, 3, .5, 1.5, 2.5], "dl>ml": [1, 2, 3, 4, .5, 1.5, 2.5, 7.5], "ss>ts": [1, 2, 3, 4, 5], "kg>g": [1, 2, 3, .5, 1.5, .4, .75], "ss>ml": [1, 2, 3, 4], "ts>ml": [1, 2, 3, 4, 6], "dl>l": [5, 10, 15, 25, 7.5, 12], "ml>dl": [50, 150, 200, 250, 750, 400], "g>kg": [500, 1500, 250, 400, 750, 1200], "ts>ss": [3, 6, 9, 12] };
const maalO = (n, r) => { const [a, b, f] = r.av(OMR.filter(x => x[3].includes(n))), v = r.av(OMRV[a + ">" + b].filter(x => n > 1 || Number.isInteger(x))), s = Math.round(v * f * 1000) / 1000; return { type: "tall", sp: `Hvor mange ${ENAVN[b]} er **${tall(v)} ${a}**?`, svar: s, enhet: b, hint: f >= 1 ? `1 ${a} er ${f} ${b}.` : `1 ${b} er ${Math.round(1 / f)} ${a}. Da må du dele.`, losning: f >= 1 ? `${tall(v)} · ${f} = **${tall(s)} ${b}**.` : `${tall(v)} : ${Math.round(1 / f)} = **${tall(s)} ${b}**.` }; };
const maalG = (n, r) => { const l = r.trekk(DLVEKT, 4), [navn, g] = l[0], d = n < 4 ? r.hel(2, 6) : r.hel(3, 13) / 2, fig = dlTab(l);
  if (r.sjanse(n < 4 ? .7 : .4)) return { type: "tall", sp: `Du mangler vekt. Bruk tabellen. Hvor mange gram er **${tall(d)} dl ${navn}**?`, fig, svar: d * g, enhet: "g", hint: `1 dl ${navn} veier ${g} g.`, losning: `${tall(d)} · ${g} = **${tall(d * g)} g**.` };
  if (r.sjanse(.6)) return { type: "tall", sp: `Oppskriften sier **${tall(d * g)} g ${navn}**, men du har bare et desilitermål. Hvor mange desiliter blir det?`, fig, svar: d, enhet: "dl", hint: `Hvor mange ganger går ${g} i ${tall(d * g)}?`, losning: `${tall(d * g)} : ${g} = **${tall(d)} dl**.` };
  const s = [...l].sort((a, b) => b[1] - a[1]), t = s.filter(x => x[1] === s[0][1]); if (t.length > 1) return maalG(n, r); return { type: "valg", sp: "Fire like desilitermål er fylt til kanten. Hvilket er tyngst?", fig, svar: s[0][0], feil: s.slice(1).map(x => x[0]), hint: "Se i tabellen. Alle har like stor plass, men ikke like mye luft.", losning: `**${stor1(s[0][0])}** er tyngst med ${s[0][1]} g i 1 dl. Det er minst luft mellom bitene.` }; };
// Trykkfeil i oppskriften: rett, linjer, hvilken linje som er feil, og hva det skal stå
const TRYKKF = R(`
123 # Havregrøt til 2 # 1 ½ dl havregryn|4 ½ dl vann|2 dl salt # 2 # 2 dl salt er over 200 gram! Det skal være omtrent ¼ ts.
123 # Pannekaker til 4 # 3 dl hvetemel|6 dl melk|30 egg # 2 # 30 egg er altfor mye. Det skal være 3.
123 # Smoothie til 4 # 2 bananer|4 dl bær|20 l yoghurt # 2 # 20 liter er to fulle bøtter. Det skal være 2 dl.
123 # Tomatsuppe til 4 # 2 bokser tomat|1 løk|2 dl svart pepper # 2 # 2 dl pepper er umulig å spise. Det skal være ½ ts.
234 # Boller, 24 stk. # 1 kg hvetemel|6 dl melk|150 kg smør # 2 # 150 kilo er 300 pakker smør på en halv kilo! Det skal være 150 g.
234 # Pizzadeig til 4 # 7 ss hvetemel|3 dl vann|2 ss olje # 0 # 7 ss mel er bare litt over 1 dl, og 3 dl vann gir suppe. Det skal være 7 dl mel.
234 # Vafler, 8 plater # 4 dl hvetemel|4 dl melk|3 dl bakepulver # 2 # Bakepulver måles i teskjeer. 3 dl ville smakt forferdelig. Det skal være 1 ts.
234 # Kokt ris til 4 # 3 dl ris|6 ml vann|½ ts salt # 1 # 6 ml er litt over 1 teskje. Risen trenger 6 dl vann.
345 # Hvit saus til 4 # 2 ss smør|3 ss mel|5 ss melk # 2 # 5 ss er 75 ml. Da blir det en deigklump. Det skal være 5 dl.
345 # Grovbrød, 2 stk. # 700 g mel|5,5 l vann|10 g salt # 1 # 5,5 liter vann til 700 g mel gir tynn velling. Det skal være 5,5 dl.
345 # Muffins, 10 stk. # 4 dl mel|2 dl melk|3 ss bakepulver # 2 # 3 ss er 9 ts og gir bitter smak. Det skal være 3 ts.
345 # Kjøttkaker til 4 # 400 g kjøttdeig|2 ss potetmel|1 ss salt # 2 # 1 ss salt er tre ganger så mye som 1 ts. Det skal være 1 ts.
345 # Fiskesuppe til 4 # 4 g fisk|2 poteter|8 dl kraft # 0 # 4 gram fisk er bare en liten smakebit. Det skal være 400 g.
45 # Scones, 12 stk. # 360 g hvetemel|4 dl kefir|3 krm bakepulver # 2 # 3 krm er bare 3 ml. Da hever sconesene for lite. Det skal være 3 ts, altså 15 ml.
45 # Hummus til 6 # 2 bokser kikerter|½ sitron|1 l olje # 2 # 1 liter olje til to bokser kikerter gir oljesuppe. Det skal være 1 dl.
45 # Linsegryte til 4 # 4 dl linser|6 dl vann|2 ss chilipulver # 2 # 2 ss chilipulver er 6 ts og blir ekstremt sterkt. Det skal være ½ ts.
`);
const maalF = (n, r) => { const [, rett, l, i, h] = r.av(TRYKKF.filter(x => x[0].includes(n))), d = D(l); return { type: "valg", sp: `Det er en trykkfeil i denne oppskriften:\n\n**${rett}**\n${d.map(x => "• " + x).join("\n")}\n\nHvilken linje kan ikke stemme?`, valg: d, svar: d[+i], hint: "Se for deg mengden i målet. Hva ville du aldri helt i?", losning: h }; };
const maalK = kurvene(["måleskjeer", "litermål", "kjøkkenvekt"], `
0 # 1 ts salt # Lite av noe tørt måles i skje. # 123
0 # 2 ts bakepulver # Bakepulver må være nøyaktig og måles med strøket skje. # 1234
0 # 1 ss olje # Så lite væske synes knapt i et litermål. # 1234
0 # 1 krm kanel # Kryddermålet er den minste skjeen. # 123
0 # 15 ml sitronsaft # 15 ml er akkurat 1 ss. # 345
0 # 5 ml vaniljesukker # 5 ml er 1 ts. # 345
0 # ½ ts pepper # Det er 2,5 ml. # 1234
1 # 5 dl melk # Væske måles i litermål med øyet i høyde med streken. # 123
1 # 1,5 l vann # Bruk litermålet to ganger. # 1234
1 # 750 ml kraft # 750 ml er 7,5 dl. # 2345
1 # 0,8 l buljong # 0,8 liter er 8 dl. # 345
1 # 6 dl kefir # Væske måles i litermål. # 123
2 # 400 g kjøttdeig # Gram måles med vekt. # 123
2 # 125 g smør # Gram måles med vekt. Noen smørpakker har streker for gram. # 1234
2 # 1 kg hvetemel # Kilo og gram er vekt. # 123
2 # 0,6 kg laks # 0,6 kg er 600 g. # 2345
2 # 85 g mørk sjokolade # Gram måles med vekt. # 1234
`, { sp: "Hva måler du dette med? Sorter.", en: t => `Hva er best til å måle opp **${t}**?`, alle: k => `Velg alt som er best å måle med **${k}**.`, hint: "Se på enheten. Er det gram, eller er det væske, eller er det bare litt?" });
const maalQ = lesQ(`
12 # Hvilken forkortelse betyr teskje? # ts # ss|tk|dl # ts er teskje, og ss er spiseskje. # Hvilken bokstav begynner ordet med?
12 # Hva betyr krm? # Kryddermål # Krem og melk|Krukke med mel|Krydder og mynte # Det er den minste måleskjeen og rommer 1 ml. # Den er minst av alle måleskjeene.
12 # Hva er en strøket skje? # En skje der toppen er skrapt flat # En skje med så stor topp som mulig|En skje du bare fyller halvfull|En skje som er pusset blank # Stryk en kniv over kanten, så blir mengden lik hver gang. # Hva gjør du med toppen?
123 # Hvor holder du øynene når du leser av et litermål? # I høyde med streken # Rett over målet ~ Da ser det ut som det er mer eller mindre enn det er.|Under bordet|Samme hvor # Sett målet på en flat benk og bøy deg ned. # Ser du likt på streken ovenfra og fra siden?
123 # Hva gjør tara-knappen på vekta? # Setter vekta på null # Skrur av strømmen|Gjør om til desiliter|Veier to ting samtidig og sier hvilken som er best # Da slipper du å regne med hva bollen veier. # Bollen står på. Hva vil du at vekta skal vise?
123 # Du har bare en vanlig kaffekopp. Hva er problemet hvis oppskriften sier 2 dl mel? # Kopper er ulike i størrelse # Kopper kan ikke holde mel|Mel blir vått i kopper av porselen|2 dl finnes ikke # En kopp kan romme både 1,5 og 3 dl. Et mål er likt hver gang. # Er alle kopper like store?
234 # Hvorfor veier 1 dl mel mindre enn 1 dl vann? # Det er luft mellom melkornene # Melet er hvitt ~ Fargen har ikke noe med vekt å gjøre.|Vannet er alltid varmere|Det er salt i vannet ~ Plassen er akkurat den samme. # Vannet fyller hele målet. Mellom melkornene er det mange små luftrom. # Hva er det i et mål med mel, i tillegg til mel?
234 # To venner måler 5 dl mel. Den ene presser melet hardt ned, den andre øser det løst. Hvem får mest mel? # Den som presser # Den som øser løst ~ Løst mel har mer luft og veier mindre.|Begge får alltid like mye mel, siden målet er det samme|Det er umulig å vite # Når melet presses, går lufta ut, og det blir plass til mer. Derfor er vekt sikrest i baking. # Hva skjer med lufta når du presser?
234 # Når er vekt mye bedre enn desilitermål? # Når du skal bake med mel # Når du skal koke egg|Når du skal ha litt salt på toppen|Når du skal skylle salat i kaldt vann # Litt for mye mel gir tørr og hard bakst. # Når er det viktigst å treffe nøyaktig?
234 # Oppskriften sier 1 ½ ss olje, men du har bare en teskje. Hva gjør du? # Måler 4 ½ ts # Måler 1 ½ ts ~ En teskje er tre ganger mindre.|Måler 15 ts|Måler 3 ts ~ Det er bare 1 ss. # 1 ss er 3 ts, så 1 ½ ss er 3 + 1 ½ = 4 ½ ts. # Hvor mange teskjeer er det i 1 ss?
345 # Du leser 1,5 som 15 i en oppskrift. Hva skjer? # Du får ti ganger for mye # Du får dobbelt så mye|Ingenting, det er det samme ~ Kommaet betyr mye!|Du får ti ganger for lite # Uten kommaet blir 1,5 til 15. Tenk alltid: Er dette rimelig? # Hvor mange ganger går 1,5 i 15?
345 # Hvilken måte er sikrest hvis kaka skal bli lik hver gang? # Veie alt i gram # Måle alt med en kaffekopp ~ Kopper er ulike, og mel kan presses.|Måle på øyemål|Bruke dobbelt av alt for sikkerhets skyld # Vekt måler hvor mye det er, uansett hvor mye luft det er mellom kornene. # Hva påvirkes ikke av luft?
345 # En oppskrift fra USA sier «2 cups flour». En cup er omtrent 2,4 dl. Hvor mye mel er det? # Knapt 5 dl # Omtrent 2 dl ~ Da har du byttet cup med dl.|Omtrent 12 dl|Akkurat 1 liter # 2 · 2,4 = 4,8 dl. # Gang mengden i én cup med to.
45 # Du skal ha 3 dl vann, og du leser av målet ovenfra. Da ser det ut som vannet er ved streken, men det er litt under. Hva skjer med grøten? # Den blir litt for tykk # Den blir litt for tynn ~ Du har for lite vann, ikke for mye.|Den blir søtere|Den blir akkurat lik # For lite vann gir tykkere grøt. Les av i øyehøyde. # Har du for mye eller for lite vann?
45 # Deigen er altfor tørr. Oppskriften var 420 g mel og 3 dl vann, og kokken målte 7 dl mel hardt presset. Hva er mest sannsynlig? # Det ble mye mer enn 420 g mel # Vannet var for kaldt til å bli vått|Det ble mindre enn 420 g mel ~ Da ville deigen blitt klissete.|3 dl vann er for mye # 7 dl løst mel er omtrent 420 g. Presset mel veier mer. # Hvor mye luft er det igjen i presset mel?
45 # Hvilket mål er minst nøyaktig når du skal ha 2 dl vann? # Et litermål lest ovenfra # Et desilitermål fylt to ganger|Et litermål lest i øyehøyde|En vekt som viser 200 g # Vann veier 100 g per dl, så vekta er også riktig. Når du ser ovenfra, treffer du ikke streken. # Når kan øyet lure deg?
`);
const maalP = lesP(`
12 # 1 spiseskje er like mye som 3 teskjeer # 1 spiseskje er like mye som 2 teskjeer
12 # 1 liter er 10 desiliter # 1 liter er 100 desiliter
12 # 1 kilo er 1000 gram # 1 kilo er 100 gram
12 # 1 krm er mindre enn 1 ts # 1 krm er mer enn 1 ts
123 # 1 ts er 5 ml # 1 ts er 15 ml
123 # Et litermål leses i øyehøyde # Et litermål leses rett ovenfra
123 # 1 dl er 100 ml # 1 dl er 10 ml
234 # 1 dl sukker veier mer enn 1 dl mel # 1 dl mel veier mer enn 1 dl sukker
234 # 1 dl vann veier 100 g # 1 dl vann veier 10 g
234 # 0,5 kg er 500 g # 0,5 kg er 50 g
234 # 2,5 dl er 250 ml # 2,5 dl er 25 ml
345 # Presset mel veier mer enn løst mel i samme mål # Løst mel veier mer enn presset mel i samme mål
345 # 750 ml er tre firedels liter # 750 ml er sju og en halv liter
345 # Det går omtrent 6–7 ss i 1 dl # Det går 100 ss i 1 dl
45 # 0,25 l er 2,5 dl # 0,25 l er 25 dl
45 # Vekt er sikrere enn dl når du måler mel # Dl er sikrere enn vekt når du måler mel
`);
const maalR = (n, r) => { const v = { krm: ["1 krm", 1], ts: ["1 ts", 5], ss: ["1 ss", 15], hdl: ["½ dl", 50], dl: ["1 dl", 100], hl: ["½ l", 500], l: ["1 l", 1000], t3: ["3 ts og 1 krm", 16], s2: ["2 ss", 30], d2: ["2,5 dl", 250], m75: ["75 ml", 75], m4: ["400 ml", 400], l7: ["0,7 l", 700], ts2: ["2 ts", 10] }, l = r.trekk(Object.values(v).filter((x, i) => n > 2 || i < 7), n < 3 ? 4 : 5).sort((a, b) => a[1] - b[1]); return { type: "rekke", sp: "Sett målene fra minst til størst.", svar: l.map(x => x[0]), hint: "Gjør alt om til milliliter i hodet.", losning: l.map(x => `${x[0]} = ${x[1]} ml`).join("\n") }; };
femte({
  id: "mh5-maal", kap: "Oppskriften", navn: "Mål og vekt på kjøkkenet", ikon: "⚖️", om: "Les av riktig, gjør om mellom desiliter og gram, og finn feilen i oppskriften.",
  forklar: () => [
    { t: "Fyll et desilitermål med mel og et likt med sukker. Målene er like fulle. Men sett dem på vekta: Melet veier omtrent **60 gram**, sukkeret omtrent **90 gram**! Mellom melkornene er det mye **luft**.", f: kol(vekta(60, "mel"), vekta(90, "sukker")) },
    { t: "Oppskrifter bruker to slags mål. **Volum** er hvor stor plass maten tar: krm, ts, ss, dl og l. **Vekt** er hvor tung den er: g og kg. Her er de tre måleskjeene: 1 krm er 1 ml, 1 ts er 5 ml, og 1 ss er 15 ml.", f: F.skjemaal(["1 ss", "1 ts", "1 krm"], { alt: "Spiseskje, teskje og kryddermål" }) },
    { t: "Når du måler væske, setter du målet på en flat benk og ser på streken i **øyehøyde**. Ser du ovenfra, bommer du lett. Streken midt mellom to tall er en halv. Her er det **3,5 dl**, altså 350 ml.", f: F.maalebeger({ dl: 3.5, alt: "Et målebeger med 3,5 desiliter" }) },
    { t: "Når du skal gjøre om, hjelper denne tabellen. Går du til en **mindre** enhet, blir tallet **større**. 2,5 dl blir 250 ml, for du trenger mange flere av de små.", f: F.tabell([["1 l", "10 dl"], ["1 dl", "100 ml"], ["1 ss", "3 ts"], ["1 kg", "1000 g"]]) },
    { t: "Slik veier du smart: Sett bollen på vekta, og trykk **tara**. Da viser den 0. Hell i melet, trykk tara igjen, og hell i sukkeret. Du slipper både å regne og å vaske mange mål.", f: F.flyt(["Sett på bollen", "Trykk tara: 0 g", "Hell i melet", "Trykk tara igjen", "Hell i neste"]) },
    { t: "Still på antall personer. Hvor mye melk trengs til 2? Og til 8? Prøv å gjøre om melka til liter når det er mange som skal spise.", f: F.sim("porsjoner", { n: 4, rett: "pannekaker" }) },
    { t: "Alle kan lese feil. **½ ts** kan bli til 2 ts, og **1,5 dl** kan bli til 15 dl. Se for deg mengden før du heller, og spør: *Er dette rimelig?* 2 dl salt i en grøt til to er aldri rimelig.", f: kol(F.skjemaal(["0,5 ts"], { alt: "En halv teskje" }), F.maalebeger({ dl: 2, alt: "To desiliter" })) },
    { t: "Her er mengdene i gram, så nå får du bruk for vekta. Mål bakepulveret med **strøken** skje: Stryk en kniv over toppen. Lag sconesene sammen med en voksen, for ovnen er svært varm.", f: F.oppskrift({ tittel: "Raske scones med havre", porsjoner: 12, enhet: "stykker", tid: "30 min", ovn: "230 grader", voksen: "ved ovnen", bilde: F.mat("rundstykke", { b: 150, alt: "Et nybakt, rundt brød" }), ting: [[360, "g", "hvetemel (6 dl)"], [40, "g", "havregryn (1 dl)"], [3, "ts", "bakepulver"], [2, "ts", "sukker"], [0.75, "ts", "salt"], [4, "dl", "kefir"]], utstyr: ["kjøkkenvekt", "bolle", "måleskjeer", "litermål", "to spiseskjeer", "stekebrett med bakepapir"], steg: ["Forvarm ovnen til 230 °C, over- og undervarme.", "Sett bollen på vekta, og trykk tara. Vei opp mel og havregryn.", "Rør inn bakepulver, sukker og salt med strøkne mål.", "Hell i kefiren, og rør raskt sammen. Deigen skal være løs og klissete.", "Legg 12 klatter på bakepapir med to spiseskjeer.", "Stek på midterste hylle i 12–15 minutter, til de er gylne. Avkjøl på rist."], tips: "Ikke rør lenge. Bakepulveret begynner å lage bobler med en gang det blir vått, så sett dem rett i ovnen." }) }
  ],
  oppgave: blanding(["aavvsoqqpkkrf", "aavsooqpkKrf", "avsogqpkKrff", "avsoggqqpKrff", "avsoggqqpKrff"], { a: maalA, v: maalV, s: maalS, o: maalO, g: maalG, f: maalF, k: maalK.v, K: maalK.s, q: spm(maalQ, "Se for deg målene på kjøkkenbenken."), p: sanne(maalP, "Gjør om til samme enhet først."), r: maalR }),
  rask: r => { const [a, b, f] = r.av(OMR.slice(0, 6)), v = r.av(OMRV[a + ">" + b].filter(Number.isInteger)), s = v * f; const fe = [...new Set([v * 10, v * 100, v * 5, v * 3, v * 1000, v * 15, v * 2].filter(x => x !== s))]; return { q: `${v} ${a} = ? ${b}`, svar: String(s), feil: r.trekk(fe, 3).map(String) }; }
});
}
