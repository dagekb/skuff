/* Kunst og håndverk, 7. trinn, del 4: produkt med røtter, prosessbok, kode og å kuratere en utstilling. Se toppen av kunst-7.js. */
{
/* ---------- Hjelpere (de samme står i alle kunst-7-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const EGENNAVN = /^(Norge|Krohg|Hine|Duchamp|Kollwitz|Meret|Picasso|Hannah|Banksy|Guerrilla|Bonheur|Synnøve|Louise|Backer|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Kitty|Edvard|Kandinskij|Mondrian|Klee|Popova|Hilma|Malevitsj|Hellesen|Keyser|Rembrandt|Leonardo|Vincent|Käthe|Duodji|Gákti|Guksi|Sankofa|Iver|Outi|Hardangerbrua|Laura|Paris|London|Stockholm|Kristiania|Marie|Bolette|Mari|Adélaïde|Gustav|Julia|Francisco|Anubis|Osiris|Cindy|Linda|Artemisia|Preus|Britta|Bernt|Borgund|Setesdals|Nidaros|Bryggen|Baldishol|Sámi|Máret|Judith|Katsushika|Johannes|Rembrandts|Caillebotte|Bruegel|Hammershøi|Backer|Kielland|Leyster|Gentileschi|Bonheur|Morisot|Cassatt|Hokusai|Nochlin|Firenze|München|Europa|Afrika|Asia|Amerika|Egypt|Hellas|Italia|Nederland|Frankrike|Tyskland|Monet|Seurat|Sundt|Harald|Eilif|Kragerø|Bergen|Trondheim|Selje|Sogn|Voss|Østerdalen|Statens|Forbrukertilsynet|UNESCO|Paul|Claude|Berlin|Horten|Edmonia|Clara|Frida|Rosa|KI|QR|SCAMPER)(?![a-zæøå])/;
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅÉ][a-zæøåé ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?»]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const sjuende = o => ferdighet({ fag: "kunst", trinn: 7, ...o });
// Hvilke slags oppgaver hver grad gir: plan[n - 1] er bokstaver, og oftere bokstav betyr oftere trukket
const blanding = (plan, G) => (n, r) => G[r.av(plan[n - 1].split(""))](n, r);
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesP = s => R(s).map(([g, ja, nei]) => ({ g, ja, nei }));
const spm = (Q, hint = "") => (n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint || hint, hvis }; };
const sanne = (P, hint, sp = "Hvilke setninger stemmer?") => (n, r) => { const l = r.trekk(P.filter(x => x.g.includes(n)), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `${sit(x.nei)} stemmer ikke. Slik er det: ${pkt(x.ja)}`).join("\n") }; };
// Ting med bilde: «@drill=drill» er verktøyet, «!bjork=bjørk» materialprøven, «%guksi=kopp» gjenstanden og «&kilt=kilt» drakten
const TEGNET = { "@": k => F.verktoy(k, { b: 84, alt: F.VERKTOY[k].navn }), "!": k => F.stoffprove(k, { b: 92, alt: F.STOFF[k].navn }), "%": k => F.gjenstand(k, { b: 96, alt: F.GJENSTAND[k].navn }), "&": k => F.drakt(k, { b: 92, alt: F.DRAKT[k].navn }) };
const bit = t => { const m = /^([@!%&])(\w+)=(.+)$/.exec(t); return m ? { f: TEGNET[m[1]](m[2]), t: m[3] } : t; };
// Ting som skal i kurver. Gir tre slags oppgaver: s sorter, v «hvilken kurv?», f «velg alle»
const kurvene = (kurver, tekst, { sp, en, alle, hint, fler = 1 }) => {
  const L = R(tekst).map(([k, t, h, g]) => ({ k: +k, t, h, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), navn = x => x.t.replace(/^[@!%&]\w+=/, "");
  return {
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x.t), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ")}.`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
    v: (n, r) => { const x = r.av(av(n)); return { type: "valg", sp: en(navn(x)), valg: kurver, svar: kurver[x.k], hint, losning: x.h }; },
    f: (n, r) => { const l = av(n), k = r.av([...new Set(l.map(x => x.k))]), ja = r.trekk(l.filter(x => x.k === k), r.hel(2, 3)), nei = r.trekk(l.filter(x => x.k !== k), 2 + (n > 2)); return { type: "flervalg", sp: alle(kurver[k], k), riktige: ja.map(x => bit(x.t)), feil: nei.map(x => bit(x.t)), hint, losning: `Riktig: ${ja.map(x => sit(navn(x))).join(", ")}.\n` + nei.map(x => `${sit(navn(x))} er **ikke** med. ${x.h}`).join("\n") }; }
  };
};
// Ord og forklaringer: p par, o finn ordet, h hva betyr det
const begreper = (tekst, hint = "Ta først dem du er sikker på.") => {
  const L = R(tekst).map(([o, f, g]) => ({ o, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n));
  return {
    p: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : n < 5 ? 4 : 5); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.o, x.f]), hint, losning: l.map(x => `**${stor1(x.o)}:** ${pkt(x.f)}`).join("\n") }; },
    o: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hvilket ord passer?\n\n«${stor1(x.f)}»`, svar: x.o, feil: f.map(y => y.o), hint: "Les forklaringen en gang til, og prøv ordene ett for ett.", losning: `Det heter **${x.o}**. ${f.map(y => `«${stor1(y.o)}» er noe annet: ${pkt(y.f)}`).slice(0, 2).join(" ")}` }; },
    h: (n, r) => { const [x, ...f] = r.trekk(av(n), 4); return { type: "valg", sp: `Hva passer til «${x.o}»?`, svar: stor1(x.f), feil: f.map(y => stor1(y.f)), hint: "Kjenner du igjen en del av ordet?", losning: `**${stor1(x.o)}:** ${pkt(x.f)}`, hvis: Object.fromEntries(f.map(y => [stor1(y.f), `Det er «${y.o}».`])) }; }
  };
};
// Deler på en tegning: t trykk på navnet, g trykk på den som gjør dette, s hva heter delen med spørsmålstegn, j hva gjør den, m koble navn og jobb
const delene = (bilde, tekst, { o = {}, om = "tegningen", hint = "Se nøye på tegningen. Begynn med de delene du kjenner.", jobb = "Hvilken del er dette?" } = {}) => {
  const L = R(tekst).map(([k, navn, f, g]) => ({ k, navn, f, g: g || "12345" })), av = n => L.filter(x => x.g.includes(n)), blant = L.map(x => x.k), svar = x => ({ t: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, f: F.bilde(bilde, { ...o, navn: [x.k], lys: [x.k] }) });
  const merket = x => F.bilde(bilde, { ...o, spor: x.k, alt: "En del av " + om + " er merket med et spørsmålstegn" });
  return {
    t: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `Trykk på **${x.navn}**.`, bilde, svar: x.k, blant, o, hint: `Her er en ledetråd: ${pkt(liten1(x.f))}`, losning: svar(x) }; },
    g: (n, r) => { const x = r.av(av(n)); return { type: "trykk", sp: `${jobb}\n\n«${pkt(x.f)}»\n\nTrykk på den.`, bilde, svar: x.k, blant, o, hint: "Finn ut hva delen heter først. Så leter du etter den på tegningen.", losning: svar(x) }; },
    s: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva heter delen med spørsmålstegnet?", fig: merket(x), svar: x.navn, feil: f.map(y => y.navn), hint, losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}` }; },
    j: (n, r) => { const l = av(n), x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva stemmer om delen med spørsmålstegnet?", fig: merket(x), svar: pkt(stor1(x.f)), feil: f.map(y => pkt(stor1(y.f))), hint: "Finn først ut hva delen heter.", losning: `${stor1(x.navn)}: ${pkt(liten1(x.f))}`, hvis: Object.fromEntries(f.map(y => [pkt(stor1(y.f)), `Det gjelder ${y.navn}.`])) }; },
    m: (n, r) => { const l = r.trekk(av(n), n < 3 ? 3 : 4); return { type: "par", sp: "Hva hører sammen?", par: l.map(x => [x.navn, x.f]), hint: "Ta først dem du er sikker på.", losning: l.map(x => `**${stor1(x.navn)}:** ${pkt(liten1(x.f))}`).join("\n") }; }
  };
};
// Meteorregn: linjer med kort ledetråd # svar. De gale svarene er andre svar fra listen
const raskAv = tekst => { const L = R(tekst); return r => { const x = r.av(L), f = [...new Set(L.map(y => y[1]))].filter(y => y !== x[1]); return { q: x[0], svar: x[1], feil: r.trekk(f, 3) }; }; };
// Rekkefølger: linjer med grad # spørsmål # ledd|ledd|ledd # hint # forklaring
const rekkene = tekst => { const L = R(tekst); return (n, r) => { const [, sp, l, hint, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "rekke", sp, svar: D(l), hint: hint || "Hva må ha skjedd først? Begynn der.", losning: los || `Riktig rekkefølge: ${D(l).map(liten1).join(" → ")}.` }; }; };
// Stegene i en teknikk: b legg bildene i rekkefølge, n hva er neste steg på bildet
const TILT = (id, i, b = 150) => F.teknikk(id, i, { b, nr: false, alt: "Et steg i arbeidet" });
const stegene = ider => ({
  b: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, l = [...Array(m).keys()], v = m > 4 ? r.trekk(l, 4).sort((a, b) => a - b) : l; return { type: "rekke", sp: `Slik gjør du det: **${T.navn}**. Legg bildene i riktig rekkefølge.`, svar: v.map(i => ({ f: TILT(id, i + 1) })), hint: "Se på hva som er ferdig på hvert bilde. Det minst ferdige kommer først.", losning: v.map((i, j) => `${j + 1}. ${T.steg[i]}`).join("\n") }; },
  n: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, i = r.hel(0, m - 2), andre = r.trekk([...T.steg.keys()].filter(j => j !== i + 1 && j !== i), 2); return { type: "valg", sp: `Teknikken er **${T.navn}**. Dette er ferdig:\n\n«${T.steg[i]}»\n\nHvilket bilde viser neste steg?`, svar: { f: TILT(id, i + 2, 210) }, feil: andre.map(j => ({ f: TILT(id, j + 1, 210) })), hint: "Tenk deg at du står med materialet i hendene. Hva må skje nå?", losning: `Neste steg: ${T.steg[i + 1]}` }; }
});
// Utvalg fra en liste med ferdige funksjoner: hver har g (gradene) og f(n, r)
const lista = l => (n, r) => r.av(l.filter(x => x.g.includes(n))).f(n, r);
// En regneoppgave. hvis: [[galt svar, kommentar], …]
const regnut = (sp, svar, enhet, hint, losning, hvis = [], mer = {}) => ({ type: "tall", sp, svar, enhet, hint, losning, hvis: Object.fromEntries(hvis.filter(x => Math.abs(x[0] - svar) > 1e-9).map(([v, t]) => [tall(v), t])), ...mer });
// Tegne og lage selv, uten at siden kan rette: eleven krysser av
const tegnsel = l => (n, r) => { const x = r.av(l.filter(y => y.g.includes(n))); return { type: "tegnfelt", ...x.o, sp: x.sp, sjekk: x.sjekk, hint: x.hint, losning: x.los }; };
const kol = (...f) => `<div style="display:flex;gap:8px;justify-content:center;align-items:center">${f.map(x => `<div style="flex:1;min-width:0">${x}</div>`).join("")}</div>`;
const NAVN = ["Nora", "Jonas", "Amina", "Emil", "Thea", "Yusuf", "Ingrid", "Elias", "Aisha", "Mikkel", "Linh", "Noah", "Máret", "Filip", "Zara", "Oskar"];
// Mållinje med strek i begge ender
const STREK = (x1, y1, x2, y2) => { const v = x1 === x2; return F.linje(x1, y1, x2, y2, { b: 2 }) + [[x1, y1], [x2, y2]].map(([x, y]) => v ? F.linje(x - 5, y, x + 5, y, { b: 2 }) : F.linje(x, y - 5, x, y + 5, { b: 2 })).join(""); };
/* ---------- Kunstverk, og bokstaver oppå et bilde ---------- */
const VERK = (id, o = {}) => F.kunstverk(id, { maks: 330, tittel: true, ...o }), LITE = (id, alt) => ({ f: F.kunstverk(id, { liten: true, maks: 170, alt: alt || F.KUNST[id].alt }) });
const TITTEL = id => `«${F.KUNST[id].t}»${F.KUNST[id].k ? " av " + F.KUNST[id].k : ""}`;
FIG.verk = id => VERK(id);
const flett = (G, k) => (n, r) => r.av(G)[k](n, r);
const MERK = (svg, l) => svg.replace(/<\/svg>\s*$/, l.map(([x, y, b]) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#1d1a2f">${b}</text>`).join("") + "</svg>");

/* ---------- Gammel idé, ny ting ---------- */
FIG.gj = id => F.gjenstand(id, { b: 210, alt: "En gammel bruksting" }); FIG.orn = id => F.ornament(id, { b: 250, alt: "Et mønster" });
const prLov = kurvene(["Bruk det fritt", "Spør først", "La være"], `
0 # å lære deg å lafte og bygge et lite hus # En teknikk tilhører ingen alene. Fortell gjerne hvor du lærte den. # 12345
0 # å tegne din egen åttebladsrose på ruteark # Stjernen er brukt i mange land i hundrevis av år. # 12345
0 # å veve et bånd på grind med ditt eget mønster # Teknikken er felles, og mønsteret er ditt. # 2345
0 # å bruke fargene fra en gammel kiste på et skateboard # Farger er frie for alle. # 1234
0 # å lage en matboks som lukkes på samme måte som ei tine # En lur måte å løse et problem på kan brukes på nytt. # 345
1 # å trykke klassekameratens tegning på en veske # Den som har tegnet, bestemmer over tegningen sin. # 12345
1 # å kopiere et strikkemønster en designer selger på nett # Det kan være vernet. Kjøp mønsteret, og følg reglene som står der. # 2345
1 # å bruke et bilde du fant på nett, på plakaten din # Finn ut hvem som har tatt det, og hva du har lov til. # 12345
1 # å vise fram et familiearvestykke på skolens nettside # Eieren bør få si ja eller nei. # 2345
2 # å tegne av en bestemt gákti og bruke den som kostyme # Gákti (nordsamisk) viser hvem man er og hvor man hører til. Den er ikke et kostyme. # 12345
2 # å sette tegn fra en runebomme på et krus som pynt # Trommene hadde en religiøs bruk, og mange ble tatt fra samene. Lag egne tegn. # 2345
2 # å selge noe som «samisk håndverk» når det ikke er det # Det lurer kjøperen, og det tar plassen til dem som driver med duodji (nordsamisk). # 345
2 # å sette navnet til en annen håndverker på ditt eget arbeid # Det er å lyve om hvem som har laget det. # 1234
`, { sp: "Du skal lage noe nytt med ideer fra kulturarven. Hva er greit?", en: t => `Du vurderer ${t.replace(/^å/, "**å")}**.\n\nHva gjør du?`, alle: k => k === "Bruk det fritt" ? "Hva kan du **bruke fritt**?" : k === "Spør først" ? "Når må du **spørre** eller sjekke først?" : "Hva bør du **la være**?", hint: "Er det en teknikk alle kan lære, et verk en person har laget, eller noe som hører til et folk?" });
const prLaan = kurvene(["Teknikken", "Formen", "Mønsteret", "Den lure løsningen"], `
0 # et solur skåret med karveskurd, med tegn du har funnet på selv # Måten å skjære på er gammel, resten er nytt. # 2345
0 # en nøkkelsnor vevd på grind i fargene til håndballaget # Grindveving er gammelt, fargene er dine. # 12345
0 # øreringer av tynn plate, sydd sammen med tynne røtter # Å sy med rot ble brukt på tiner. # 345
1 # en lampe som er bøyd som skroget på en båt # Omrisset er lånt. Den kan ikke seile. # 12345
1 # en fuglekasse som ser ut som et stabbur # Kassa er skrudd sammen på vanlig vis, men omrisset kjenner vi. # 1234
1 # en dørstopper formet som en ølbolle # Ingen skal drikke av den. # 2345
2 # en sykkelhjelm malt med bølger fra Japan # Bildet er lånt, hjelmen er vanlig. # 2345
2 # et mobildeksel med trekanter som på et mangletre # Rekken av trekanter er lånt. Dekselet er trykt på maskin. # 12345
2 # sokker med prikker som på en lusekofte # Prikkene kjenner vi igjen fra jakka. # 1234
3 # en tursekk som er lett og stiv, som en neverkont # Den ser helt annerledes ut, men løser det samme problemet på samme vis. # 345
3 # en boks der lokket klemmes fast mellom to høye kanter, som på ei tine # Man trenger verken hengsel eller lås. # 2345
3 # et klistremerke med ett tegn for hver dag, som på en primstav # Tegn i stedet for ord virker fortsatt. # 345
`, { sp: "Hva er lånt fra tradisjonen? Velg det som passer best.", en: t => `Noen har laget **${t}**.\n\nHva er mest lånt fra tradisjonen?`, alle: k => ({ "Teknikken": "Hvor er **teknikken** lånt?", "Formen": "Hvor er det **formen** som er lånt?", "Mønsteret": "Hvor er **mønsteret** lånt?", "Den lure løsningen": "Hvor er det **løsningen** som er lånt?" })[k], hint: "Er det måten den er laget på, omrisset, pynten eller måten den virker på?" });
const PRG = { tine: ["Holde maten samlet uten spiker eller lås", "En matboks der lokket klemmes fast"], neverkont: ["Bære mye på ryggen uten at sekken blir tung", "En stiv og lett ryggsekk til skolebøker"], primstav: ["Holde orden på dagene uten å kunne lese", "En ukeplan med tegn i stedet for ord"], tvare: ["Røre i gryta med noe man fant i skogen", "En visp av én kvist, uten plast"], mangletre: ["Få tøyet glatt uten strøm", "En presse til blomster og papir"], kiste: ["Ta vare på og flytte tingene sine", "En benk med plass til votter og luer"], kurv: ["Samle og bære uten at det blir fuktig inni", "En luftig kurv til poteter og løk"], komager: ["Holde grus og vann ute av skoen", "En gamasje som surres rundt leggen"], band: ["Holde noe fast uten at det glipper", "En sterk reim til ukulelen"], guksi: ["Drikke på tur uten å bære noe tungt", "En lett turkopp som henger i beltet"] };
const PRN = { tine: "ei **tine**", neverkont: "en **neverkont**", primstav: "en **primstav**", tvare: "ei **tvare**", mangletre: "et **mangletre**", kiste: "ei **kiste**", kurv: "en **kurv** av røtter", komager: "**komager** med vevde bånd", band: "et **bånd** vevd på grind", guksi: "en **guksi** (nordsamisk), en kopp" };
const prGjen = (n, r) => { const k = r.av(Object.keys(PRG)), G = F.GJENSTAND[k], f = r.trekk(Object.keys(PRG).filter(x => x !== k && !(["neverkont", "kurv", "kiste", "tine"].includes(x) && ["neverkont", "kurv", "kiste", "tine"].includes(k))), 3), i = n < 3 ? 0 : r.hel(0, 1); return { type: "valg", sp: i ? `Dette er ${PRN[k]}.\n\nHvilken ny ting bygger på den **samme løsningen**?` : `Dette er ${PRN[k]}.\n\nHvilket problem løste folk med denne tingen?`, fig: F.gjenstand(k, { b: 210, alt: G.navn }), svar: PRG[k][i], feil: f.map(x => PRG[x][i]), hint: i ? "Hva er det lure med den gamle tingen?" : `Se på formen. Materialet er ${G.materialer.split(/[,;]/)[0]}.`, losning: `${G.bruk} Problemet var å ${liten1(PRG[k][0])}. En ny ting med samme løsning kan være **${liten1(PRG[k][1])}**.` }; };
const prPar = (n, r) => { const k = r.trekk(["tine", "tvare", "primstav", "mangletre", "neverkont", "rokk", "guksi", "kurv", "solje"], n < 3 ? 3 : 4), B = { tine: "Eske til mat", tvare: "Røre grøt", primstav: "Kalender", mangletre: "Glatte tøy", neverkont: "Bære på ryggen", rokk: "Lage garn", guksi: "Drikke av på tur", kurv: "Samle bær og egg", solje: "Pynte festklær" }; return { type: "par", sp: "Hva ble tingene brukt til?", par: k.map(x => [{ f: F.gjenstand(x, { b: 96, alt: "En bruksting" }) }, B[x]]), hint: "Se etter hank, reimer, tegn og hjul.", losning: og(k.map(x => `**${F.GJENSTAND[x].navn.toLowerCase()}**: ${liten1(B[x])}`)) + "." }; };
// Egne rutemønstre med speiling begge veier: kvart mønster trekkes, resten speiles
const prRute = (n, r) => { const [h, a, b] = r.trekk(["r", "b", "g", "n", "o", "h"], 3), N = 4, H = n < 3 ? 3 : 4, akse = n < 2 ? "loddrett" : "begge"; let kv; do { kv = Array.from({ length: H }, (_, y) => Array.from({ length: N }, (_, x) => { const q = r.hel(0, 9); return x + y === 3 || q < 2 ? a : q < 4 && n > 2 ? b : h; }).join("")); } while (new Set(kv).size < H || !kv.join("").includes(b) && n > 2); const topp = kv.map(q => q + [...q].reverse().join("")), svar = akse === "begge" ? topp.concat([...topp].reverse()) : topp, start = svar.map((q, y) => [...q].map((c, x) => x < N && y < H ? c : (akse === "begge" && (y < H || x < N)) && n < 5 ? c : ".").join("")); return { type: "monsterrute", sp: akse === "begge" ? (n < 5 ? "Dette mønsteret er tegnet for vev og strikk. Det speiles **begge veier**, som en åttebladsrose.\n\nFyll ut resten." : "Du har tegnet **en firedel** av et mønster til en vott. Det skal speiles **begge veier**.\n\nFyll ut resten.") : "Mønsteret til et bokmerke skal være likt på begge sider av midten.\n\nFyll ut resten.", svar, start, akse, hint: "Tell ruter ut fra speilaksen. Like langt fra aksen skal fargen være den samme.", losning: { t: "Når én del er tegnet, gir speilingen resten. Slik kan et stort mønster lages av få valg.", f: F.monsterrute(svar, { akse, maks: 260 }) } }; };
const prQ = lesQ(`
12 # Hva betyr det å la seg **inspirere**? # Å få en idé og lage noe eget # Å tegne av noe så likt du bare kan|Å kjøpe noe som er gammelt|Å si at du har laget det først # Du tar med deg noe du liker, og gjør det til ditt. # Hva blir annerledes?
12 # Hvor kan du finne ideer i **kulturarven**? # På museum, hjemme og hos eldre folk # Bare i tykke bøker på et bibliotek|Bare i andre land|Ingen steder, den er borte # Bygder, byer og familier har ulike skatter. Et gammelt redskap i en skuff kan være nok. # Hvem har brukt ting før deg?
12 # Hva skriver du på lappen når du har brukt en idé fra noen andre? # Hvor ideen kommer fra # Hva tingen kunne ha kostet|At ingen får se på den|Ingenting, så ingen merker det # «Inspirert av ei tine fra 1800-tallet» gjør arbeidet ditt mer spennende. # Hva ville du likt at andre skrev om din idé?
123 # Du liker mønsteret på kista. Hva er et godt **første** steg mot noe eget? # Å velge ut én detalj og forenkle den # Å tegne av hele kista med alle detaljene|Å skrape litt av malingen|Å vente til du kan male like bra # Én blomst eller én strek holder. Det enkle kan gjentas og settes sammen på nytt. # Må du ha med alt? # gj:kiste
234 # Mønsteret heter **asanoha** og kommer fra Japan. Hamp vokser fort og rett. Hvorfor passet det på babyklær? # Det er et ønske om at barnet skal vokse godt # Hamp er den eneste planten babyer tåler|Mønsteret gjør at klærne ikke blir våte|Babyer ser bare trekanter # Et mønster kan bære et ønske. Hva ville du ønsket noen, og hvilken form har det? # Hva har plante og barn til felles? # orn:asanoha
234 # Dette er **sankofa** fra akanfolket i Ghana. Det betyr «gå tilbake og hent det». Hvordan passer det til denne oppgaven? # Vi lærer av det gamle når vi lager nytt # Vi skal kopiere det gamle helt nøyaktig|Vi skal levere tilbake alle gamle ting|Vi må slutte å lage nye ting # Skriv alltid hvor tegnet er fra når du viser det. # Hva kan man hente fra fortiden? # orn:sankofa
234 # Noen selger strømper med åttebladsrose og skriver: «Mønsteret ble funnet opp i Selbu.» Hva er mer riktig? # Selbu gjorde det kjent her, men stjernen finnes i mange land # Ingen har brukt mønsteret før i år, så det er helt nytt|Bare folk fra Selbu har lov til å strikke det|Mønsteret ble laget av en maskin i Selbu # Mønstre reiser med folk og varer. # Kan samme form dukke opp flere steder? # orn:selburose
234 # Du vil lage et brett inspirert av en **stavkirkeportal**. Hvilken plan er mest din egen? # Dyret er hunden min, og slyngen er hundebåndet # Jeg tegner av hele portalen med kopipapir|Jeg kjøper et brett og legger det ved siden av|Jeg skriver «stavkirke» med store bokstaver # Ideen om et slynget dyr er lånt, men dyret og fortellingen er din. # Hvor er noe byttet ut?
345 # Et firma trykker et gammelt mønster fra et folk på tepper og tjener mye. Folket får verken vite det eller betalt. Hva er **problemet**? # De som eier tradisjonen, får ingen del i den # Tepper kan ikke ha mønster på seg|Gamle mønstre er alltid stygge på tepper|Det er feil å tjene penger på håndverk # Det kan være lov, men likevel urettferdig. Ofte har den som tar, mer makt enn den det blir tatt fra. # Hvem får noe, og hvem får ingenting?
345 # Når blir et lån til **noe nytt**? # Når du har tatt egne valg som synes # Når du har endret navnet på det|Når ingen vet hvor det kom fra|Når det har gått en uke # Spør deg selv: Hva har jeg byttet ut, lagt til eller tatt bort, og hvorfor? # Hva skal andre kunne se?
345 # En elev lager en **turkopp på 3D-skriver** med formen til en guksi (nordsamisk). Hva er klokt å skrive på lappen? # Formen er lånt fra guksi, som er duodji # Ekte samisk guksi, laget i dag|Kopp jeg fant på helt alene|Gammel kopp av bjørk og horn # Da får guksien æren, og ingen blir lurt om hva koppen er. En kopp fra 3D-skriveren er heller ikke laget for å drikke av. # Hva er både ærlig og rettferdig?
345 # Hvorfor er mange gamle bruksting laget av **det som vokste i nærheten**? # Frakt var dyrt og tok lang tid # Tre var forbudt å selge i byene|Metall fantes ikke før i vår tid|Folk visste ikke om andre land # Never, rot og ull var lett å få tak i. Se deg rundt: hvilke rester finnes nær deg? # Hvordan fikk folk tak i ting uten biler?
45 # To grupper bruker samme kilde, ei tine. **A** lager en kopi. **B** lager en eske av melkekartong med samme lås. Hva kan man lære av A som man ikke lærer av B? # Hvordan de gamle håndverkerne arbeidet # Hvordan man finner på noe helt nytt|Hvordan man får melk til å holde seg|Hvordan man slipper å måle # Å kopiere for å **øve** er en god måte å lære på. Da sier man at det er en kopi. # Hva må du gjøre for å få kopien til å bli riktig?
45 # Du har brukt never, rot og karveskurd i samme skål. En venn sier at det blir for mye. Hvilket spørsmål hjelper deg **mest** videre? # Hva er det viktigste jeg vil at folk skal se? # Hvor mye mer kan jeg få plass til på skålen?|Hvem sin feil er det at det ble sånn?|Kan jeg få en ny venn i stedet? # Å ta bort er også å designe. Behold det som støtter ideen. # Hva gjør skålen til din?
45 # En bygd vil lage en **suvenir** som ikke bare er pynt. Hvilken idé tar mest vare på kulturarven? # Et sett med verktøy og oppskrift, så folk lærer teknikken # En magnet med bilde av en båt, laget langt borte|Et krus med navnet på bygda i gull på begge sider|En plastfigur med hatt som sier navnet på bygda # Tradisjoner lever når noen kan dem. Da er kunnskapen den fineste gaven. # Hva må føres videre for at håndverket skal overleve?
`);
const prP = lesP(`
123 # En gammel ting kan gi ideer til en ny # Bare helt nye ting kan gi gode ideer
123 # Gamle bruksting løste vanlige problemer # Gamle bruksting var bare til pynt
12345 # Du kan låne en teknikk og lage ditt eget # Du må lage alt akkurat som før
12345 # Skriv hvor ideen kommer fra # Skjul hvor ideen kommer fra
2345 # Kulturarv finnes i alle land og familier # Kulturarv er bare det som ligger på museum
2345 # En tradisjon kan forandre seg og fortsatt leve # En tradisjon må aldri forandres
2345 # Duodji (nordsamisk) blir laget og brukt i dag # Duodji (nordsamisk) er noe man lagde før
345 # Å kopiere for å øve er greit når du sier det # En kopi er ditt eget verk når den er helt lik
345 # Det kan være lov og likevel urettferdig # Alt som er lov, er også rettferdig
345 # Kunnskapen om å lage er også kulturarv # Bare selve tingene er kulturarv
`);
const prBegr = begreper(`
kulturarv # det vi får videre fra dem før oss # 12345
inspirasjon # noe som gir deg en idé # 12345
stilisere # forenkle en form til det viktigste # 12345
motiv # figuren eller bildet i et mønster # 1234
bruksting # ting som er laget for å brukes # 1234
særpreg # det som gjør noe lett å kjenne igjen # 2345
kreditere # skrive hvem ideen kommer fra # 2345
border # mønster som går i et bånd # 2345
nytolkning # gammel idé vist på en ny måte # 345
plagiat # kopi som later som den er egen # 345
`);
const prRegn = lista([
  { g: "123", f: (n, r) => { const m = r.av([4, 5, 6, 8]), k = r.av([6, 7, 8, 9]); return regnut(`Du har tegnet et motiv som er **${m} cm** bredt. Det skal gjentas i en bord på **${m * k} cm**, helt tett.\n\nHvor mange motiver får du plass til?`, k, "motiver", "Del lengden på bredden av ett motiv.", `${m * k} : ${m} = **${k}** motiver.`); } },
  { g: "234", f: (n, r) => { const m = r.av([3, 4, 5]), l = r.av([1, 2]), k = r.av([5, 6, 7]), T = k * m + (k - 1) * l; return regnut(`Hvert motiv er **${m} cm** bredt, og det skal være **${l} cm** luft mellom dem. Borden har **${k}** motiver.\n\nHvor lang blir den fra første til siste motiv?`, T, "cm", "Hvor mange mellomrom er det mellom motivene?", `${k} · ${m} = ${k * m}. Det er ${k - 1} mellomrom: ${k - 1} · ${l} = ${(k - 1) * l}. Til sammen **${T} cm**.`, [[k * (m + l), "Det er ett mellomrom mindre enn det er motiver."]]); } },
  { g: "345", f: (n, r) => { const b = r.av([6, 8, 9, 12]), h = r.av([4, 5, 6]), f = r.av([1.5, 2, 2.5, 3]); return regnut(`Skissen din er **${b} cm** bred og **${h} cm** høy. Den skal forstørres, så den blir **${tall(b * f)} cm** bred.\n\nHvor høy blir den når formen skal være den samme?`, h * f, "cm", "Finn hvor mange ganger så bred den blir.", `${tall(b * f)} : ${b} = ${tall(f)}. ${h} · ${tall(f)} = **${tall(h * f)} cm**.`, [[h + b * f - b, "Gang med samme tall begge veier. Ikke legg til."]]); } },
  { g: "45", f: (n, r) => { const a = r.av([4, 5, 6, 8, 9, 10, 12]), g = 360 / a; return regnut(`Du skjærer en rosett i en sirkel. Den har **${a}** like blader rundt midten.\n\nHvor mange grader skal du snu emnet mellom hvert blad?`, g, "°", "En hel runde er 360 grader.", `360° : ${a} = **${g}°**.`); } },
  { g: "45", f: (n, r) => { const t = r.av([3, 4, 5]), k = r.av([150, 180, 200]), m = r.av([60, 90, 120]); return regnut(`Å lage én neverkurv tar **${t} timer**. Materialene koster **${m} kr**. Håndverkeren vil ha **${k} kr** i timen.\n\nHva må kurven koste, før skatt og andre utgifter?`, t * k + m, "kr", "Regn ut arbeidet først.", `${t} · ${k} = ${t * k} kr. ${t * k} + ${m} = **${t * k + m} kr**. Derfor koster håndlagde ting mer enn det som er laget på maskin.`, [[k + m, "Husk alle timene."]]); } }
]);
const prRek = rekkene(`
123 # Hvordan kommer du fra en gammel ting til noe nytt? # Velg en ting du liker|Finn ut hva den ble brukt til|Tegn det du synes er fint eller lurt|Finn på en ny ting med samme idé|Lag den # Må du vite noe om tingen først? # Kjenn den gamle tingen før du bestemmer hva du tar med videre.
2345 # Du skal forenkle en blomst fra ei gammel kiste til et stempel. Hva er rekkefølgen? # Tegn blomsten slik den er|Ta bort skygger og små streker|Gjør formene store og tydelige|Skjær ut stempelet|Trykk en prøve på papir # Hva kommer før du skjærer? # Fra mange detaljer til få. Speilvend tegningen hvis det er bokstaver.
345 # Du vil bruke et mønster du har sett på nett. Hva er rekkefølgen? # Finn ut hvem som har laget det|Sjekk om det er lov, eller spør|Lag din egen versjon|Skriv hvor ideen kom fra|Vis det fram # Når må du spørre? # Finner du ikke ut hvem som eier det, velger du en annen kilde.
`);
const prLag = tegnsel([
  { g: "12345", sp: "Se på tina, og tegn en **ny ting** som bruker noe av det samme: formen, mønsteret eller måten lokket klemmes fast på.", o: { format: "liggende", farger: ["svart", "brun", "rød", "blå"], forlegg: F.gjenstand("tine", { b: 200, alt: "Ei tine: en oval eske av tynt tre med lokk mellom to høye stolper" }) }, sjekk: ["Man kan se hva som er lånt", "Tingen har et nytt formål", "Du har skrevet: «Inspirert av …»"], hint: "Hva trenger du selv et sted til? Nøkler, ladere, matpakke?", los: "Et godt lån er tydelig uten å være en kopi. Vis tegningen til noen, og spør hva de kjenner igjen." },
  { g: "2345", sp: "Finn en ting hjemme eller på skolen som er eldre enn deg. **Forenkle** én detalj i tre steg, fra venstre mot høyre.", o: { format: "liggende", farger: ["svart", "rød"], bunn: `<path d="M80 10V190M160 10V190" stroke="#9aa3b0" stroke-width="1.500" stroke-dasharray="6 6"/>` }, sjekk: ["Det første bildet har mange detaljer", "Det siste har bare noen få former", "Man kan fortsatt kjenne den igjen"], hint: "Mys med øynene. Hva er igjen da?", los: "Det siste steget kan bli et stempel, en sjablong eller et broderi." }
]);
sjuende({
  id: "kh7-produkt", kap: "Ting som varer", navn: "Gammel idé, ny ting", ikon: "🧺", om: "Lån fra kulturarven med respekt, og lag noe som er ditt.",
  forklar: () => [
    { t: "Ei **tine** løste et problem: å holde maten samlet uten spiker eller lås. Lokket klemmes fast mellom to stolper. Den løsningen virker like godt i dag.", f: F.gjenstand("tine", { b: 230 }) },
    { t: "Du kan låne fire ting: **teknikken**, **formen**, **mønsteret** eller **løsningen**. Velg én eller to, og gjør resten til ditt eget." },
    { t: "**Forenkle** det du liker. Ta bort skygger og småstreker til bare det viktigste er igjen. Da kan det bli et stempel, et broderi eller et tegn.", f: F.ornament("rosemaling", { b: 250 }) },
    { t: "Et tegn kan bety noe. **Sankofa** fra akanfolket i Ghana sier: «Gå tilbake og hent det.» Skriv alltid hvor et slikt tegn kommer fra.", f: F.ornament("sankofa", { b: 230 }) },
    { t: "Teknikker er frie. Men tegninger, oppskrifter og bilder har en **eier**, så spør først. Noe hører til et folk. En gákti (nordsamisk) er ikke et kostyme, og tegn fra runebommer er ikke pynt." },
    { t: "Lag gjerne et mønster ut fra en firedel. Speil den til siden og nedover, så er resten gitt.", f: F.monsterrute(["hhhrrhhh", "hhrggrhh", "hrgbbgrh", "rgbhhbgr", "rgbhhbgr", "hrgbbgrh", "hhrggrhh", "hhhrrhhh"], { akse: "begge", maks: 250 }) },
    { t: "**Lag selv:** Velg en gammel ting. Finn ut hvem som brukte den, og til hva. Lag en ny bruksting av tre, stoff, leire eller papp som låner én idé. Bruk fire skoletimer. Du har lyktes når andre ser hva som er lånt, tingen **blir brukt**, og lappen sier hvor ideen kom fra." }
  ],
  oppgave: blanding(["GGPLqqpbtmL", "GPLMqqqpbrtmL", "GLMqqqpberotmd", "GLMqqqpbeerotd", "GLMqqqpobeerdt"], { G: prGjen, P: prPar, L: prLov.s, M: prLaan.s, m: prLaan.v, d: flett([prLov, prLaan], "f"), t: prLag, q: spm(prQ), p: sanne(prP, "Tenk på hva du selv ville likt at andre gjorde med ideen din."), b: prBegr.p, o: prBegr.o, e: prRegn, r: (n, r) => r.hel(0, 1) ? prRute(n, r) : prRek(n, r) }),
  rask: raskAv(`
Gi noen æren for ideen # kreditere
Forenkle en form # stilisere
Mønster i bånd # border
Eske med klemt lokk # tine
Sekk av bark # neverkont
Kalender av tre # primstav
Røre grøt med # tvare
Åttebladsrose kjent fra # Selbu
Sankofa kommer fra # Ghana
Seigaiha, bølger fra # Japan
Tegne av uten å si det # plagiat
Tømmer felt i hjørnene # laft
`)
});

/* ---------- Prosessboka ---------- */
// Poengtabell: ideer bortover, krav nedover, eventuelt med vekt. Regnes ut av eleven
const psTab = (ideer, krav, p, vekt) => { const b = 330, x0 = vekt ? 150 : 122, w = (b - x0 - 8) / ideer.length, t = (x, y, s, o = "") => `<text x="${x}" y="${y}" font-size="14" fill="#1d1a2f" ${o}>${s}</text>`; return `<svg viewBox="0 0 ${b} ${46 + krav.length * 32}" class="fig" style="max-width:${b}px" role="img" aria-label="Poengtabell med ${ideer.length} ideer og ${krav.length} krav"><rect width="${b}" height="${46 + krav.length * 32}" rx="8" fill="#fffdf6"/>${ideer.map((q, i) => t(x0 + w * (i + .5), 26, q, 'text-anchor="middle" font-weight="700"')).join("")}${vekt ? t(118, 26, "Vekt", 'text-anchor="middle" font-weight="700"') : ""}${krav.map((k, j) => `<path d="M8 ${38 + j * 32}H${b - 8}" stroke="#c9c2b0" stroke-width="1.500"/>` + t(12, 60 + j * 32, k) + (vekt ? t(118, 60 + j * 32, `× ${vekt[j]}`, 'text-anchor="middle"') : "") + ideer.map((q, i) => t(x0 + w * (i + .5), 60 + j * 32, p[i][j], 'text-anchor="middle"')).join("")).join("")}</svg>`; };
const psPoeng = (n, r) => { const med = n > 3, ideer = r.trekk(["Lampe", "Kasse", "Hylle", "Spill", "Krakk"], n < 3 ? 2 : 3), krav = r.trekk(["Tid", "Materialer", "Nytte", "Moro"], 3), vekt = med ? r.trekk([1, 2, 3], 3) : null; let p, s, i = 0; do { p = ideer.map(() => krav.map(() => r.hel(1, 5))); s = p.map(q => q.reduce((a, v, j) => a + v * (vekt ? vekt[j] : 1), 0)); } while ((new Set(s).size < s.length || med && i < 60 && Math.max(...p.map(q => q[0] + q[1] + q[2])) === (q => q[0] + q[1] + q[2])(p[s.indexOf(Math.max(...s))])) && i++ < 200); const m = s.indexOf(Math.max(...s)); return { type: "valg", sp: med ? "Gruppa har gitt poeng fra 1 til 5. Noen krav er **viktigere** enn andre og ganges med vekten.\n\nHvilken idé får flest poeng?" : "Gruppa har gitt ideene poeng fra 1 til 5 på tre krav.\n\nHvilken idé får flest poeng?", fig: psTab(ideer, krav, p, vekt), svar: ideer[m], feil: [...ideer.filter((x, k) => k !== m), "De får like mange"], hint: med ? "Gang hvert tall med vekten på samme rad før du legger sammen." : "Legg sammen tallene nedover.", losning: ideer.map((x, k) => `${x}: ${p[k].map((v, j) => vekt ? `${vekt[j]} · ${v}` : v).join(" + ")} = ${k === m ? `**${s[k]}**` : s[k]}`).join("\n") + "\nTabellen bestemmer ikke for dere, men den viser hva dere legger vekt på." }; };
// Tidsplan: rader med [navn, start, lengde, farge]
const psPlan = (rad, T) => { const x0 = 112, w = 208 / T; return `<svg viewBox="0 0 330 ${44 + rad.length * 28}" class="fig" style="max-width:330px" role="img" aria-label="En tidsplan med ${rad.length} oppgaver"><rect width="330" height="${44 + rad.length * 28}" rx="8" fill="#fffdf6"/>${Array.from({ length: T }, (_, i) => `<path d="M${x0 + i * w} 28V${36 + rad.length * 28}" stroke="#d9d2c0" stroke-width="1.200"/><text x="${x0 + (i + .5) * w}" y="21" font-size="13" text-anchor="middle" fill="#1d1a2f">${i + 1}</text>`).join("")}<path d="M320 28V${36 + rad.length * 28}" stroke="#d9d2c0" stroke-width="1.200"/><text x="10" y="21" font-size="13" font-weight="700" fill="#1d1a2f">Time</text>${rad.map(([q, s, l], i) => `<text x="10" y="${51 + i * 28}" font-size="13.500" fill="#1d1a2f">${q}</text><rect x="${x0 + s * w + 2}" y="${35 + i * 28}" width="${l * w - 4}" height="21" rx="5" fill="${["#3f6fb5", "#c8553d", "#3a8a5f", "#b57a1c", "#7a56a8"][i % 5]}"/>`).join("")}</svg>`; };
const psTid = (n, r) => { const a = r.hel(1, 2), b = r.hel(1, 2), t = r.hel(2, 3), c = r.hel(1, 2), rad = [["Sage", 0, a], ["Lime", a, b], ["Limet tørker", a + b, t], ["Male skiltet", a + b, Math.min(t, 1 + r.hel(0, 1))], ["Montere", a + b + t, c]], T = a + b + t + c, v = r.hel(0, n < 3 ? 1 : 2), fig = psPlan(rad, T);
  if (v === 0) return { type: "valg", sp: "Her er tidsplanen for ei kasse med skilt.\n\nHva kan gjøres **mens limet tørker**?", fig, svar: "Male skiltet", feil: ["Montere", "Sage", "Lime"], hint: "Hvilke to striper ligger over de samme timene?", losning: "Skiltet er en egen del, så det trenger ikke limet. Slike ting kan gå **samtidig**." };
  if (v === 1) return regnutF(`Hvor mange timer går det før kassa er ferdig?`, fig, T, "timer", "Hvor slutter den siste stripa?", `Den siste stripa slutter etter time **${T}**. Maling og tørking går samtidig, så du skal ikke legge sammen alle stripene.`, [[rad.reduce((q, x) => q + x[2], 0), "To av stripene går samtidig."]]);
  const f = r.hel(1, 2); return regnutF(`Limet trenger **${f} ${f === 1 ? "time" : "timer"} mer** enn planlagt. Ingenting annet endres.\n\nHvor mange timer tar det da før kassa er ferdig?`, fig, T + f, "timer", "Hva må vente på at limet er tørt?", `${T} + ${f} = **${T + f}** timer. Monteringen må vente. Det som andre deler venter på, bør dere starte først.`, [[T, "Kan dere montere før limet er tørt?"]]); };
const regnutF = (sp, fig, ...x) => ({ ...regnut(sp, ...x), fig });
// Noe gikk galt: årsak og hva man endrer
const PSF = R(`
Koppen av leire **sprakk** mens den tørket # Bunnen var mye tykkere enn veggene # Lage jevn tykkelse og tørke sakte under plast # Navnet var ikke skrevet under bunnen
Fargen på plakaten **rant utover** papiret # Papiret var tynt, og malingen var for våt # Prøve tykkere papir og mindre vann # Penselen hadde for langt skaft
Hylla ble **skjev**, selv om alle delene var saget # Målene var tatt med to ulike linjaler # Måle alle delene mot den samme malen # Treet var for lyst i fargen
Bokstavene på trykket ble **speilvendt** # Motivet var ikke snudd før det ble skåret # Tegne bokstavene speilvendt på platen # Papiret hadde feil farge
Treet **sprakk** ute ved kanten da skruen gikk inn # Det var ikke boret hull først # Bore et hull som er litt tynnere enn skruen # Skrujernet var for nytt
Veska **røk** der hanken var festet # Hanken var sydd med bare én søm # Sy en firkant med kryss og bruke dobbelt stoff # Veska var båret for lite
Filmen av arbeidet ble **mørk og uskarp** # Lyset kom bakfra, og ingen holdt kameraet i ro # Snu så lyset kommer forfra, og bruke stativ # Filmen hadde for få titler
Figuren fra 3D-skriveren fikk **tråder og heng** under armen # Armen sto rett ut i lufta uten støtte # Legge til støtte eller snu figuren # Ansiktet på figuren var for lite
`);
const psFeil = (n, r) => { const x = r.av(PSF), f = r.trekk(PSF.filter(y => y !== x), 2), i = n < 3 ? 1 : r.hel(1, 2); return { type: "valg", sp: `${x[0]}.\n\n${i === 1 ? "Hva er den mest sannsynlige **årsaken**?" : "Hva bør endres til **neste forsøk**?"}`, svar: x[i], feil: i === 1 ? [x[3], f[0][1], "Det er umulig å finne ut"] : [f[0][2], f[1][2], "Gjøre akkurat det samme en gang til"], hint: i === 1 ? "Hva har virkelig med akkurat denne skaden å gjøre?" : "Finn årsaken først. Hva fjerner den?", losning: `**Årsak:** ${liten1(x[1])}. **Neste forsøk:** ${liten1(x[2])}. Skriv begge deler i prosessboka.` }; };
const psLogg = kurvene(["Hjelper dere videre", "Sier for lite"], `
0 # «Limet slapp etter 10 minutter. Neste gang venter vi en hel time.» # Hva som skjedde, og hva dere endrer. # 12345
0 # «Vi valgte bjørk fordi furua sprakk to ganger.» # Et valg med en grunn. # 12345
0 # «Tre av fem testere fant ikke knappen.» # Et tall fra en test. # 2345
0 # «Bilde 4: skjøten før pussing. Glipen er 2 mm.» # Bildet er forklart, og feilen er målt. # 345
0 # «Vi gikk bort fra idé A. Den ble for tung å bære.» # Også det dere ikke gjorde, er en del av prosessen. # 345
0 # «Spør læreren: Tåler denne malingen regn?» # Et spørsmål kan være like nyttig som et svar. # 1234
1 # «Det gikk bra i dag.» # Hva gikk bra, og hvorfor? # 12345
1 # «Vi jobbet videre.» # Med hva? # 12345
1 # «Det ble ikke noe av.» # Hva hindret dere? # 1234
1 # «Fint bilde av oss» # Hva viser bildet om arbeidet? # 2345
1 # «Den er kul.» # Hva er det som virker? # 1234
1 # «Endret litt på alt.» # Da vet ingen hva som hjalp. # 345
`, { sp: "Setningene står i en prosessbok. Sorter dem.", en: t => `Dette står i en prosessbok:\n\n**${t}**\n\nHva er det?`, alle: k => k === "Hjelper dere videre" ? "Hvilke setninger **hjelper dere videre** om en uke?" : "Hvilke setninger **sier for lite**?", hint: "Kunne en som ikke var der, ha brukt setningen til noe?" });
const PSS = { forsta: ["Gruppa finner ut at de har bygd en benk til folk som heller ville hatt et sted å parkere sykkelen.", "De må finne ut hva folk egentlig trenger."], ide: ["Alle tre skissene viser omtrent den samme kassa, og ingen er fornøyd.", "De trenger flere og mer ulike ideer."], skisse: ["Ideen er valgt, men alle på gruppa ser for seg ulike mål og former.", "En tegning med mål gjør at de mener det samme."], prove: ["Lampa er ferdig bygd, men ingen vet om den lyser godt nok til å lese ved.", "Da må den prøves av noen som leser."], forbedre: ["Testen viste at lokket er for tungt for små barn. Alt annet virket.", "Nå endrer de bare lokket, og prøver igjen."] };
const psSteg = (n, r) => { const k = r.av(Object.keys(PSS)), N = F.DESIGNSTEG; return { type: "valg", sp: `**${PSS[k][0]}**\n\nHvilket steg bør gruppa gå til nå?`, fig: F.designsteg({ alt: "Designprosessen som en sirkel med seks steg" }), svar: N[k].navn, feil: r.trekk(Object.keys(N).filter(x => x !== k && !(k === "forbedre" && x === "lage")), 3).map(x => N[x].navn), hint: "Hva mangler gruppa: kunnskap, ideer, en tegning, en test eller en endring?", losning: { t: `**${N[k].navn}.** ${PSS[k][1]}${/prove|forbedre/.test(k) ? "" : " Å gå tilbake er vanlig og ikke et nederlag."}`, f: F.designsteg({ her: k }) } }; };
const psQ = lesQ(`
12 # Hva er en **prosessbok**? # Skisser, prøver og tanker fra arbeidet # En bok der bare det ferdige får plass|En liste med karakterer|En bok om prosent # Den kan være på papir eller digital. Feil hører med. # Hva betyr ordet prosess?
12 # Når er det best å ta bilder av arbeidet? # Underveis, hver gang noe endres # Bare når alt er helt ferdig og malt|Bare når det er pent|Bare før dere begynner # Det som er dekket av maling i morgen, kan du bare ta bilde av i dag. # Hva forsvinner når tingen blir ferdig?
12 # Et forsøk mislyktes. Hva gjør du med det i prosessboka? # Tar det med og skriver hva du lærte # River ut siden så ingen får se den|Skriver at det gikk bra|Skylder på de andre i gruppa # Et mislykket forsøk forteller hva som ikke virker. Det sparer tid neste gang. # Hva kan andre lære av det?
123 # Dere har fem filer som heter «ferdig», «ferdig2» og «ny ferdig». Hva er et bedre **filnavn**? # hylle-skisse-03 # siste-siste-ny|filen-min|asdfgh # Hva det er, og nummer i rekken. Da finner alle den nyeste. Bruk ikke fulle navn på folk i filer som deles. # Hva må navnet fortelle?
123 # Hvorfor lagrer dere bilder av arbeidet på **to steder**? # Hvis én maskin svikter, er ikke alt borte # Da blir bildene dobbelt så store|Da tar de mindre plass|Da kan ingen andre åpne dem # Det heter sikkerhetskopi. # Hva skjer hvis nettbrettet blir borte?
234 # Dere endret **både** lim, tre og form, og nå holder hylla. Hva er problemet? # Dere vet ikke hvilken endring som hjalp # Hylla holder ikke likevel|Det er ikke lov å endre så mye|Dere må begynne på nytt med alt # Endre én ting om gangen når du kan. Da lærer du noe du kan bruke igjen. # Hva ville du skrevet i loggen?
234 # Du spør en medelev: «Hva synes du?» Svaret er «Fin.» Hva kan du spørre om i stedet? # «Hva la du merke til først, og hva var vanskelig å forstå?» # «Er den ikke veldig, veldig fin, og liker du ikke fargene mine?»|«Er du enig i at min er finest?»|«Hvor lenge har du sett på den?» # Et åpent og bestemt spørsmål gir et svar du kan bruke. # Hva kan du endre etter å ha hørt «fin»?
234 # Hva er en god måte å **gi** tilbakemelding på? # Si hva som virker, og foreslå én endring # Ramse opp alle feilene du ser|Si at alt er bra, så ingen blir lei seg|Gjøre om på arbeidet uten å spørre # Én ting er lettere å gjøre noe med enn ti. # Hvor mye klarer du selv å ta imot på en gang?
234 # Gruppa skal vise fram prosessen på skjerm i to minutter. Hva er **best**? # Fem bilder med én setning til hvert # Alle bildene fra hele uka i rask fart|Ett bilde av en vegg med mye tekst|Teksten fra boka lest opp uten bilder # Velg øyeblikkene der noe forandret seg. # Hva rekker folk å få med seg?
345 # Hva viser prosessen best i en **digital fortelling**? # Problem, forsøk, feil, endring og resultat # Resultatet vist fra fem ulike sider|Bilder av alle som var til stede|En liste over alt verktøyet i rommet # Vendepunktet er ofte det mest spennende: Hva skjedde da det ikke virket? # Hvordan er en god historie bygd opp?
345 # En gruppe krangler om to ideer. Hva kan hjelpe dem uten at noen må **vinne**? # Lage en rask prøve av begge og teste dem # Gjøre som den som snakker høyest|Vente til noen gir opp|Slå mynt og aldri nevne den andre ideen # En enkel modell i papp svarer ofte på det man ellers bare diskuterer. # Hva kan dere finne ut i stedet for å mene?
345 # Du står fast. Hva kan være lurt å gjøre **først**? # Skrive problemet som et spørsmål # Kaste alt og bytte oppgave|Spørre noen om å lage den for deg|Late som at det var slik det skulle bli # «Hvordan kan lokket holde seg lukket uten lås?» er lettere å løse enn «det virker ikke». # Hva er det egentlig som er vanskelig?
345 # Hva er fordelen med å tegne planen i et **digitalt program** når noe skal endres? # Du kan flytte og endre uten å tegne alt på nytt # Maskinen vet alltid hva som er den beste løsningen|Da trenger du ikke mål på noe som helst|Tegningen blir automatisk til en ting av tre # På papir er det raskt å begynne. Digitalt er det raskt å endre. Mange bruker begge deler. # Hva tar lengst tid når et mål er feil?
45 # Dere har brukt et KI-verktøy til å få forslag til former. Hva skal stå i prosessboka? # Hva dere spurte om, og hva dere valgte selv # At dere fant på alt selv, uten hjelp fra noen|Bare navnet på den som skrev raskest|Ingenting, for det angår ikke dem som leser # Å si hvilke verktøy man har brukt, er ærlig, og andre kan lære av det. # Hva trenger den som leser, å vite?
45 # «Vi gjorde ingen feil.» Hva kan det **egentlig** bety? # At de ikke prøvde noe de var usikre på # At prosessen må ha vært perfekt fra dag én|At oppgaven var altfor vanskelig for alle|At de har den beste prosessboka på skolen # Det kan også bety at de glemte å skrive dem ned. Nye ideer krever at man tør å prøve. # Når oppstår feil?
45 # Hva er forskjellen på en **logg** og en **refleksjon**? # Loggen sier hva som skjedde, refleksjonen hva det betyr # Loggen er digital, og refleksjonen er alltid på papir|Loggen er for lærere, og refleksjonen er for foreldre|Det er to ord for nøyaktig det samme # «Vi byttet lim» er logg. «Vi lærte at vi må lese på tuben først» er refleksjon. # Hvilket ord ligner på å se noe i et speil?
`);
const psP = lesP(`
12345 # Feil og blindveier hører med i prosessboka # Prosessboka skal bare vise det som ble bra
123 # En skisse kan være rask og enkel # En skisse må være perfekt før du går videre
123 # Skriv hvorfor du valgte som du gjorde # Hvorfor du valgte noe, er ikke viktig
2345 # Endre én ting om gangen når du tester # Endre alt på en gang når du tester
2345 # En rask modell kan vise feil tidlig # Det er best å finne feilene når alt er ferdig
2345 # Du kan gå tilbake til et tidligere steg # Stegene må gå rett fram én gang
345 # Et problem er lettere å løse når du kan si hva det er # Det beste er å begynne før du vet hva problemet er
345 # Oppgi verktøy og kilder du har brukt # Hjelp fra andre bør holdes skjult
`);
const psBegr = begreper(`
prosess # alt som skjer fra idé til ferdig # 12345
produkt # det ferdige resultatet # 1234
skisse # rask tegning av en idé # 1234
prototype # enkel utgave du kan prøve # 12345
logg # korte notater om hva som skjedde # 2345
tilbakemelding # det andre sier om arbeidet # 1234
sikkerhetskopi # en ekstra lagret utgave # 2345
versjon # én utgave av noe som endres # 345
refleksjon # tanker om hva du har lært # 345
kriterium # noe løsningen blir vurdert etter # 45
`);
const psRegn = lista([
  { g: "123", f: (n, r) => { const m = r.av([3, 4, 5]), b = r.av([4, 5, 6]); return regnut(`Dere tar **${b} bilder** av arbeidet hver time i **${m} timer**.\n\nHvor mange bilder har dere å velge i?`, m * b, "bilder", "Gang.", `${m} · ${b} = **${m * b}** bilder. Velg ut de som viser at noe endrer seg.`); } },
  { g: "234", f: (n, r) => { const s = r.av([5, 10, 15, 20, 30]), m = r.av([10, 20, 30]); return regnut(`Et kamera på stativ tar ett bilde hvert **${s}. sekund** mens dere bygger i **${m} minutter**.\n\nHvor mange bilder blir det?`, m * 60 / s, "bilder", "Hvor mange bilder blir det på ett minutt?", `60 : ${s} = ${60 / s} bilder i minuttet. ${m} · ${60 / s} = **${m * 60 / s}** bilder.`, [[m * 60, "Det er antall sekunder."], [60 / s, "Det er for bare ett minutt."]]); } },
  { g: "345", f: (n, r) => { const f = r.av([10, 12]), s = r.av([10, 15, 20, 30]); return regnut(`Dere har **${f * s}** bilder av arbeidet og setter dem sammen til en film med **${f} bilder i sekundet**.\n\nHvor mange sekunder varer filmen?`, s, "sekunder", "Del antall bilder på bilder per sekund.", `${f * s} : ${f} = **${s}** sekunder. Slik kan en hel dag bli til en kort film.`); } },
  { g: "45", f: (n, r) => { const [ja, t] = r.av([[3, 5], [4, 8], [6, 10], [7, 10], [12, 20], [15, 20], [18, 25]]), p = ja / t * 100; return regnut(`**${ja} av ${t}** testere klarte å åpne esken uten hjelp. Kravet er at minst **80 %** skal klare det.\n\nHvor mange prosent klarte det?`, p, "%", `Regn ut ${ja} : ${t}, og gang med 100.`, `${ja} : ${t} = ${tall(ja / t)}, altså **${tall(p)} %**. Det er under 80 %, så esken må forbedres og testes på nytt.`, [[ja, "Det er antallet, ikke prosenten."]]); } }
]);
const psRek = rekkene(`
123 # Hva er en god rekkefølge når noe går galt? # Stopp|Se nøye på feilen|Finn en mulig årsak|Endre én ting|Prøv igjen # Hva må du vite før du endrer noe? # Stopp → se → årsak → endre → prøv.
2345 # Sett sidene i prosessboka i rekkefølge. # Oppdraget og kravene|Mange ideer|Valgt idé med mål|Første forsøk og hva som gikk galt|Endringen og det ferdige resultatet # Hva kom før dere valgte? # Den som leser, skal kunne følge tankene deres fra start til slutt.
345 # Dere skal lage en kort film om prosessen. Hva er rekkefølgen? # Skriv hva filmen skal fortelle|Velg ut bildene|Legg dem i rekkefølge|Legg til korte tekster|Vis den til noen og rett opp # Hva må være klart før dere velger bilder? # Budskapet først. Da er det lettere å velge bort.
`);
const psLag = tegnsel([
  { g: "12345", sp: "Lag en side i prosessboka. Vis ett arbeid i **fire ruter**: ideen, et forsøk, det som gikk galt, og endringen.", o: { format: "liggende", farger: ["svart", "rød", "blå"], bunn: `<path d="M120 8V192M8 100H232" stroke="#9aa3b0" stroke-width="1.500"/>` }, sjekk: ["Hver rute viser noe nytt", "Det røde viser hva som ble endret", "En som ikke var med, kan forstå hva som skjedde"], hint: "Velg noe du virkelig har laget, eller et problem du har løst.", los: "Raske tegninger er nok. Piler og korte ord gjør det lett å følge med." }
]);
sjuende({
  id: "kh7-prosess", kap: "Fra idé til utstilling", navn: "Prosessboka", ikon: "📓", om: "Løs problemer underveis, og vis hvordan du tenkte.",
  forklar: () => [
    { t: "Prosessen er en runde du går flere ganger. Finner du en feil i testen, går du tilbake til det steget som kan løse den.", f: F.designsteg({ her: "prove" }) },
    { t: "Skriv logg som kan **brukes**. «Det gikk bra» hjelper ingen. «Limet slapp etter 10 minutter, så nå venter vi en time» hjelper alle." },
    { t: "Skissene viser hvordan tankene vokser. Den første kan være rask og rotete. Senere kommer mål og materialer.", f: kol(F.skisse("krakk", 1, { b: 150 }), F.skisse("krakk", 3, { b: 150 })) },
    { t: "Finn årsaken, og endre **én ting om gangen**. Endrer du alt, vet du ikke hva som hjalp." },
    { t: "Er dere uenige? Gi ideene poeng etter kravene. Et viktig krav kan telle dobbelt.", f: psTab(["Lampe", "Hylle"], ["Tid", "Nytte"], [[4, 2], [2, 5]], [1, 2]) },
    { t: "En tidsplan viser hva som kan gjøres samtidig, og hva som må vente. Mens limet tørker, kan noen male skiltet.", f: psPlan([["Sage", 0, 1], ["Lime", 1, 1], ["Limet tørker", 2, 2], ["Male skiltet", 2, 1], ["Montere", 4, 1]], 5) },
    { t: "**Lag selv:** Dokumenter det neste du lager. Ta ett bilde hver gang noe endres, og skriv én setning til hvert. Velg så ut **fem bilder**, og sett dem sammen til en digital fortelling på høyst to minutter. Bruk to skoletimer. Du har lyktes når en som ikke var der, kan fortelle hva som gikk galt, og hvordan du løste det." }
  ],
  oppgave: blanding(["FLLSPTqqpbetD", "FLSPTqqqpbertD", "FFlSPTqqqpoerD", "FFlSPTqqqpberD", "FFkSPTqqqpoerD"], { F: psFeil, L: psLogg.s, l: psLogg.s, k: psLogg.f, t: psLogg.v, S: psSteg, P: psPoeng, T: psTid, q: spm(psQ), p: sanne(psP, "Hva ville hjulpet deg neste gang?"), b: psBegr.p, o: psBegr.o, e: psRegn, r: psRek, D: psLag }),
  rask: raskAv(`
Enkel utgave til test # prototype
Ferdig resultat # produkt
Fra idé til ferdig # prosess
Kort notat om dagen # logg
Hva du har lært # refleksjon
Ekstra lagret fil # sikkerhetskopi
Endre så mange om gangen # én ting
Rask tegning # skisse
Venter på limet, gjør # noe annet
Hva andre sier # tilbakemelding
Hvorfor det gikk galt # årsak
Holder kamera i ro # stativ
`)
});

/* ---------- Bilder som svarer ---------- */
// Programmer i klartekst: linjer med innrykk (> per nivå)
const kpBlokk = (linjer, alt = "Et program med blokker") => { const l = linjer.split("|").map(x => { const d = /^>*/.exec(x)[0].length; return [d, x.slice(d)]; }); return `<svg viewBox="0 0 330 ${l.length * 34 + 10}" class="fig" style="max-width:330px" role="img" aria-label="${alt}">${l.map(([d, t], i) => { const styr = /^(hvis|ellers|gjenta|alltid|når)/i.test(t); let n = i; if (styr) while (n + 1 < l.length && l[n + 1][0] > d) n++; return (styr && n > i ? `<rect x="${4 + d * 24}" y="${6 + i * 34}" width="14" height="${(n - i + 1) * 34 - 4}" rx="6" fill="#a85300"/>` : "") + `<rect x="${4 + d * 24}" y="${6 + i * 34}" width="${322 - d * 24}" height="30" rx="7" fill="${styr ? "#a85300" : /^sett|^øk/i.test(t) ? "#8a3f8f" : "#2f5fa8"}"/><text x="${16 + d * 24}" y="${26 + i * 34}" font-size="15" font-weight="600" fill="#fff">${t.replace(/</g, "&lt;")}</text>`; }).join("")}</svg>`; };
FIG.blokk = s => kpBlokk(s.replace(/\//g, "|").replace(/=/g, ":"));
// Lysmåling over tid med en grense
const kpGraf = (v, g) => { const x = i => 40 + i * 270 / (v.length - 1), y = q => 160 - q * 1.35; return `<svg viewBox="0 0 330 196" class="fig" style="max-width:340px" role="img" aria-label="En kurve som viser målt lys time for time, og en strek for grensen"><rect width="330" height="196" rx="8" fill="#fffdf6"/>${[0, 50, 100].map(q => `<path d="M40 ${y(q)}H310" stroke="#d9d2c0" stroke-width="1.300"/><text x="33" y="${y(q) + 5}" font-size="13" text-anchor="end" fill="#1d1a2f">${q}</text>`).join("")}<path d="M${v.map((q, i) => `${x(i).toFixed(1)} ${y(q)}`).join("L")}" fill="none" stroke="#c77d12" stroke-width="3.400" stroke-linejoin="round"/>${v.map((q, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(q)}" r="4.500" fill="#c77d12"/>`).join("")}<path d="M40 ${y(g)}H310" stroke="#b3261e" stroke-width="2.600" stroke-dasharray="8 5"/><path d="M206 12H232" stroke="#b3261e" stroke-width="2.600" stroke-dasharray="8 5"/><text x="310" y="17" font-size="13" font-weight="700" text-anchor="end" fill="#b3261e">grense ${g}</text><text x="175" y="186" font-size="13" text-anchor="middle" fill="#1d1a2f">Tid</text><text x="44" y="17" font-size="13" fill="#1d1a2f">Lys</text></svg>`; };
const kpTerskel = (n, r) => { const g = r.av([30, 40, 60]), v = [], N = 9; let inne = false, ant = 0; do { v.length = 0; ant = 0; inne = false; for (let i = 0; i < N; i++) { let q; do { q = r.hel(1, 19) * 5; } while (Math.abs(q - g) < 10 || i && Math.abs(q - v[i - 1]) < 5); v.push(q); if (q < g && !inne) ant++; inne = q < g; } } while (v[0] < g || ant < 1 || ant > 4); const under = v.filter(q => q < g).length, m = r.hel(0, n < 3 ? 0 : 1); return m ? { ...regnut(`Programmet sier: **Når lyset synker under ${g}, skal stjernene tennes.** De slukkes når lyset er over igjen.\n\nHvor mange ganger blir stjernene **tent**?`, ant, "ganger", "Følg kurven. Hver gang den krysser den røde streken på vei ned, tennes de.", `Kurven krysser streken nedover **${ant}** ${ant === 1 ? "gang" : "ganger"}.`, [[under, "Det er antall målinger under grensen. Står flere etter hverandre, er stjernene alt tent."]]), fig: kpGraf(v, g) } : { ...regnut(`Hver prikk er én måling. Stjernene i bildet lyser når målingen er **under ${g}**.\n\nVed hvor mange av de ${N} målingene lyser de?`, under, "målinger", "Tell prikkene som ligger under den røde streken.", `**${under}** prikker ligger under grensen på ${g}.`, [[N - under, "Det er prikkene over streken."]]), fig: kpGraf(v, g) }; };
// Bestemme grensen selv
const kpGrense = (n, r) => { const a = r.av([10, 15, 20]), b = a + r.av([10, 15]), c = r.av([70, 75, 80]), d = c + 10, ja = Math.round((b + c) / 2 / 5) * 5; return { type: "valg", sp: `Et bilde skal våkne når noen dekker sensoren med hånden. Dere har målt:\n\n**Med hånd:** mellom ${a} og ${b}\n**Uten hånd:** mellom ${c} og ${d}\n\nHva er en god grense?`, svar: `Under ${ja}`, feil: [`Under ${a - 5}`, `Under ${d + 5}`, `Under ${a + 5}`], hint: "Grensen skal ligge trygt mellom de to gruppene av tall.", losning: `**${ja}** ligger omtrent midt mellom ${b} og ${c}. Under ${a - 5} skjer aldri noe, under ${a + 5} virker det bare av og til, og under ${d + 5} er bildet alltid våkent. Mål der verket skal stå, for lyset er ulikt fra rom til rom.` }; };
const KPF = ["rød", "blå", "grønn", "oransje", "fiolett", "turkis"];
// Løkke inni løkke: en form som gjentas rundt et punkt
const kpRos = (n, r) => { const f = r.av(KPF), P = { 3: 70, 4: 60, 5: 44, 6: 36 }, s = r.av(n < 3 ? [3, 4] : [3, 4, 5]), a = r.av([4, 6, 8]), k = (s, a) => `farge ${f}; gjenta ${a} { gjenta ${s} { gå ${P[s]}; snu ${360 / s} }; snu ${360 / a} }`, omv = r.av([true, false]), an = { 4: 8, 6: 4, 8: 4 }[a]; return { type: "kodebilde", slag: "velg", omvendt: omv, sp: omv ? "Her er en løkke **inni** en annen løkke. Hvilket bilde tegner programmet?" : "Hvilket program har tegnet bildet?", svar: k(s, a), feil: [k(s, an), k(s === 3 ? 4 : 3, a), ...(n > 3 && omv ? [k(s === 5 ? 4 : 5, an)] : [])], hint: "Den innerste løkka tegner én form. Den ytterste bestemmer hvor mange det blir.", losning: `Innerst: **${s}** sider, altså en ${{ 3: "trekant", 4: "firkant", 5: "femkant" }[s]}. Ytterst: **${a}** ganger, og ${360 / a}° mellom hver.` }; };
const kpFeil = (n, r) => { const f = r.av(KPF), g = r.av(KPF.filter(x => x !== f)), V = [
  [`farge ${f}; gjenta 6 { gjenta 4 { gå 60; snu 90 }; snu 60 }`, `farge ${f}; gjenta 6 { gjenta 4 { gå 60; snu 60 }; snu 60 }`, "Firkanten må ha **90 grader** i hjørnene. Vinkelen i den innerste løkka var feil."],
  [`farge ${f}; gjenta 8 { gjenta 3 { gå 70; snu 120 }; snu 45 }`, `farge ${f}; gjenta 4 { gjenta 3 { gå 70; snu 120 }; snu 45 }`, "Den ytterste løkka må gå **8** ganger for å komme helt rundt: 8 · 45 = 360."],
  [`farge ${f}; gjenta 6 { sirkel 30; hopp 80; farge ${g}; stjerne 40; til midten; snu 60; farge ${f} }`, `farge ${f}; gjenta 6 { sirkel 30; hopp 80; farge ${g}; stjerne 40; til midten; snu 30; farge ${f} }`, "Seks stjerner jevnt rundt krever **60 grader**: 360 : 6."],
  [`farge ${f}; gjenta 5 { gjenta 5 { gå 44; snu 72 }; snu 72 }`, `farge ${f}; gjenta 5 { gjenta 3 { gå 44; snu 72 }; snu 72 }`, "Femkanten trenger **5** sider. Den innerste løkka stoppet for tidlig."],
  [`tykk 5; farge ${f}; gjenta 12 { gå 90; til midten; snu 30 }`, `tykk 5; farge ${f}; gjenta 12 { gå 40; til midten; snu 30 }`, "Strålene skal være **90** steg lange."]
]; const [svar, kode, los] = r.av(V); return { type: "kodebilde", slag: "feil", sp: "Bildet skulle ha sett ut som målet. **Én blokk** er feil. Finn den.", kode, svar, hint: "Er hver form riktig? Da ligger feilen i den ytterste løkka. Er formen feil, ligger den innerst.", losning: los }; };
const kpLag = (n, r) => { const f = r.av(KPF), [start, svar, los] = r.av([
  [`farge ${f}; gjenta 3 { gjenta 4 { gå 60; snu 90 }; snu 45 }`, `farge ${f}; gjenta 8 { gjenta 4 { gå 60; snu 90 }; snu 45 }`, "360 : 45 = **8**. Da går den ytterste løkka helt rundt."],
  [`farge ${f}; gjenta 6 { gjenta 3 { gå 30; snu 120 }; snu 60 }`, `farge ${f}; gjenta 6 { gjenta 3 { gå 90; snu 120 }; snu 60 }`, "Sidene i trekanten er **90** steg."],
  [`farge ${f}; gjenta 12 { gå 90; til midten; snu 10 }`, `farge ${f}; gjenta 12 { gå 90; til midten; snu 30 }`, "Tolv stråler jevnt rundt: 360 : 12 = **30** grader."],
  [`farge ${f}; gjenta 10 { hopp 80; sirkel 10; til midten; snu 36 }`, `farge ${f}; gjenta 10 { hopp 80; sirkel 40; til midten; snu 36 }`, "Sirklene i kransen er **40** store."]
]); return { type: "kodebilde", slag: "lag", sp: "Endre **ett tall**, så bildet ditt blir likt målet.", start, svar, hint: "Tell formene, og se på avstanden mellom dem.", losning: los }; };
// Følg et program med variabel
const kpSpor = (n, r) => { const m = r.hel(0, n < 3 ? 0 : 2), a = r.hel(2, 5), b = r.hel(3, 7);
  if (m === 0) return { ...regnut(`Noen trykker **${b} ganger**.\n\nHvor stor er sirkelen da?`, 10 + a * b * (n < 3 ? 1 : 2), "", "Start med tallet i den øverste blokka. Hva skjer for hvert trykk?", `Start: 10. ${b} · ${a * (n < 3 ? 1 : 2)} = ${a * b * (n < 3 ? 1 : 2)}. 10 + ${a * b * (n < 3 ? 1 : 2)} = **${10 + a * b * (n < 3 ? 1 : 2)}**.`, [[a * b * (n < 3 ? 1 : 2), "Husk at størrelsen er 10 fra starten."]]), fig: kpBlokk(`sett størrelse til 10|når noen trykker:|>øk størrelse med ${a * (n < 3 ? 1 : 2)}|>tegn en sirkel`) };
  if (m === 1) { const g = r.av([3, 4, 5]), t = g + r.hel(-2, 2), ja = t > g; return { type: "valg", sp: `**${t}** personer har gått forbi.\n\nHva viser bildet?`, fig: kpBlokk(`når noen går forbi:|>øk antall med 1|hvis antall > ${g}:|>vis fuglene i flukt|ellers:|>vis fuglene på en grein`), svar: ja ? "Fuglene flyr" : "Fuglene sitter på en grein", feil: [ja ? "Fuglene sitter på en grein" : "Fuglene flyr", "Fuglene gjør begge deler", "Bildet er tomt"], hint: `Tegnet > betyr «større enn». Er ${t} større enn ${g}?`, losning: `${t} er ${ja ? "større enn" : t === g ? "lik, og altså ikke større enn," : "ikke større enn"} ${g}. ${ja ? "Da kjøres det som står under «hvis»." : "Da kjøres det som står under «ellers»."}` }; }
  const mork = r.av([true, false]), noen = r.av([true, false]); return { type: "valg", sp: `Det er **${mork ? "mørkt" : "lyst"}** i rommet, og **${noen ? "noen står foran bildet" : "ingen er der"}**.\n\nHva skjer?`, fig: kpBlokk("hvis det er mørkt:|>hvis noen er nær:|>>tenn lyktene i bildet|>ellers:|>>vis en svak måne|ellers:|>vis et lyst landskap"), svar: mork ? noen ? "Lyktene tennes" : "En svak måne vises" : "Et lyst landskap vises", feil: ["Lyktene tennes", "En svak måne vises", "Et lyst landskap vises"].filter(x => x !== (mork ? noen ? "Lyktene tennes" : "En svak måne vises" : "Et lyst landskap vises")), hint: "Begynn øverst. Er det mørkt? Først da ser programmet etter folk.", losning: mork ? `Det er mørkt, så programmet går inn i den første delen. Der spør det om noen er nær. Svaret er **${noen ? "ja" : "nei"}**.` : "Det er ikke mørkt. Da hopper programmet rett til det siste «ellers», og det spiller ingen rolle om noen er der." }; };
const kpSans = kurvene(["Tydelig svar", "Forvirrende"], `
0 # Lyset blir sterkere jo nærmere du kommer # Du merker med en gang at det er du som styrer. # 12345
0 # En lyd og et lys kommer samtidig når du trykker # Også den som ikke ser eller ikke hører, får svar. # 12345
0 # Bildet puster rolig når ingen er der, og våkner når noen kommer # Det viser at verket er på, og at noe endrer seg. # 345
0 # Fotspor på gulvet viser hvor du skal stå # Man trenger ikke lese for å forstå. # 12345
0 # Knappen gir et lite klikk når den er trykt inn # Hånden får beskjed. # 2345
1 # Det går ett minutt fra du trykker, til noe skjer # Da har de fleste gått, eller trykket ti ganger til. # 12345
1 # Bildet endrer seg like mye enten noen er der eller ikke # Da vet ingen om de gjorde noe. # 2345
1 # Alle svarene vises bare med rødt og grønt lys # Mange skiller dårlig mellom de to fargene. Bruk form eller lyd i tillegg. # 345
1 # Knappen sitter to meter over gulvet # Barn og folk i rullestol når den ikke. # 12345
1 # Programmet starter med et kraftig blinkende lys # Rask blinking kan være farlig for noen. Bruk rolige overganger. # 345
`, { sp: "Hvordan oppleves verket for den som prøver det?", en: t => `**${t}.**\n\nHvordan oppleves det?`, alle: k => k === "Tydelig svar" ? "Hva gir publikum et **tydelig svar**?" : "Hva gjør verket **forvirrende eller utrygt**?", hint: "Forstår alle at det var de som fikk noe til å skje, og kan alle være med?" });
const kpSamme = (n, r) => { const V = [["Jo høyere du synger, jo større blir sola", "Mikrofon"], ["Når du vipper kortet, renner fargen den veien", "Vippesensor"], ["Bildet blir blått når rommet er kaldt", "Temperaturmåler"], ["Øynene åpner seg når noen kommer nær", "Avstandsmåler"], ["Stjernene kommer når du slukker lampa", "Lyssensor"], ["Et nytt dyr kommer for hvert trykk", "Knapp"], ["Fisken svømmer dit du peker på skjermen", "Berøringsskjerm"]], x = r.trekk(V, n < 3 ? 3 : 4); return { type: "par", sp: "Hvilken **inngang** trenger verket?", par: x, hint: "Hva er det kortet må måle?", losning: x.map(y => `${y[0]}: **${y[1].toLowerCase()}**.`).join("\n") }; };
const kpQ = lesQ(`
12 # Hva gjør en **løkke**? # Gjentar noe flere ganger # Stopper programmet|Velger farge|Lagrer bildet # Med en løkke slipper du å skrive det samme om igjen. # Hva gjør du når du løper runder på en bane?
12 # Hva gjør «**ellers**» i et program? # Sier hva som skjer når vilkåret ikke stemmer # Gjentar alt som er skrevet over|Sletter hele programmet|Betyr det samme som «hvis» # Hvis det regner, bruk paraply. Ellers, la den ligge. # Hva skjer når svaret er nei?
123 # Hva lager programmet? # Seks firkanter rundt et punkt # Fire sekskanter på rad|Ti firkanter oppå hverandre|En firkant med seks sider # Den innerste løkka tegner firkanten, og den ytterste gjør det seks ganger. # Hvor mange ganger går den ytterste løkka? # blokk:gjenta 6 ganger=/>gjenta 4 ganger=/>>gå 60/>>snu 90 grader/>snu 60 grader
234 # Hva er en **variabel**? # Et navn på et tall programmet husker # En knapp som skifter farge|En feil som kommer og går|Et bilde som aldri endres # «antall» kan være 0 nå og 7 etter at sju har gått forbi. # Hva trenger programmet for å telle?
234 # Hvorfor blir sirkelen bare **én** størrelse, uansett hvor mange som trykker? # Størrelsen settes til 10 på nytt hver gang # Sirkler kan ikke bli større enn 10|Det mangler en farge|Programmet må startes av en voksen # «sett størrelse til 10» må stå utenfor, før det første trykket. # Hva skjer rett før størrelsen øker? # blokk:når noen trykker=/>sett størrelse til 10/>øk størrelse med 5/>tegn en sirkel
234 # Lyset i bildet **flimrer** av og på når det er halvmørkt. Hvorfor? # Målingen hopper litt over og under grensen # Pæra er laget for et annet land|Bildet er malt med feil farge|Programmet er skrevet for fort # Løsningen kan være to grenser: tenn under 30, men slukk først over 40. # Hva skjer når tallet nesten er likt grensen?
345 # Et bilde skal tennes når det er mørkt **og** noen er der. Hva skjer hvis dere skriver **eller**? # Det tennes også om dagen når noen kommer # Det tennes aldri, for begge må stemme|Det blir to bilder i stedet for ett|Det skjer akkurat det samme # Med «og» må begge stemme. Med «eller» er det nok med én. # Hvor mange av de to må være sanne?
345 # Hvorfor er det lurt å la en **venn** prøve uten forklaring? # Du ser hva som er uklart for andre # Du slipper å prøve det selv|Vennen kan skrive programmet ferdig|Da kan ingen si at det er feil i det # Si ingenting, og noter hva vennen gjør først. # Hva vet du om verket som vennen ikke vet?
345 # Kortet teller **40 trykk**, men bare ti personer har vært der. Hva kan ha skjedd? # Noen har trykket flere ganger # Kortet har funnet på tallet selv|Tallet er alltid fire ganger for stort|Batteriet er helt fullt # Maskinen teller trykk, ikke mennesker. Et tall sier bare det som faktisk er målt. # Hva er det sensoren måler?
345 # Du vil at bildet skal vise **været ute**. Hva må være med? # En måling, en regel og noe som endrer seg # Bare et maleri av en sol på en vegg|En høyttaler uten strøm og ledning|Et bilde som er likt hele året # Inngang, regel og utgang er alltid med når noe er interaktivt. # Hvordan får bildet vite noe om været?
345 # Et mønster av **tilfeldige** sirkler ser rotete ut. Hva kan gi mer sammenheng uten å gjøre det likt hver gang? # Trekke fargene fra en liste på tre # Trekke enda flere ting tilfeldig|Tegne den samme sirkelen hundre ganger|Slutte å bruke farger # Kunstneren bestemmer rammene, og maskinen velger innenfor dem. # Hva kan du holde fast?
45 # Et kunstverk styres av **hvor mye bråk** det er i kantina. Hva kan det få folk til å tenke på? # Hvordan de selv påvirker rommet # Hvor mye ledningene i veggen koster|Hvilken dag i uka det er akkurat nå|Hvor gammel mikrofonen må være # Et verk kan gjøre noe usynlig synlig. Hva ville du ha vist fram på din skole? # Hvem lager lyden?
45 # «Det er maskinen som har laget kunsten.» Hva er en god **innvending**? # Et menneske har valgt reglene, fargene og hva som teller # En maskin er alltid mer kreativ enn et helt klasserom|Kunst kan bare lages med pensel, lerret og oljemaling|Det finnes ingen maskiner som kan tegne en rett strek # Samme program med andre valg gir et helt annet bilde. Folk er likevel uenige om hvor grensen går. # Hvem bestemte hva som kunne skje?
45 # Et bilde **uten** lyd skal også være for en som er blind. Hva kan dere legge til? # Lyd eller vibrasjon som følger det som skjer # Sterkere farger og tynnere streker på bildet|Et skilt med mindre skrift ved siden av døra|En egen dag der verket er slått av # Når svaret kommer gjennom flere sanser, kan flere være med. # Hvilke sanser er igjen?
45 # De fleste barna er **120 cm** høye, men avstandsmåleren sitter 150 cm over gulvet. Hva med grensen? # Måleren må flyttes ned før dere velger grense # Grensen må være 150, for der sitter måleren|Barna må stå på tå for å bli sett av den|Grensen har ingenting med høyde å gjøre # Kode kan ikke rette opp en sensor som peker over hodet på folk. # Hva ser måleren når et barn går under?
`);
const kpP = lesP(`
12345 # Inngang, regel og utgang hører sammen # Et interaktivt verk trenger ingen regler
123 # Et program kjøres i den rekkefølgen det er skrevet # Et program velger rekkefølgen selv
123 # En løkke kan ligge inni en annen løkke # Det er bare plass til én løkke i et program
2345 # «Ellers» kjøres når vilkåret ikke stemmer # «Ellers» kjøres alltid, uansett
2345 # Mål først, og velg så en grense # En grense på 50 passer i alle rom
345 # Med «og» må begge vilkårene stemme # Med «og» er det nok at ett vilkår stemmer
345 # En variabel kan endres mens programmet går # En variabel har samme verdi hele tiden
345 # Gi svar til flere enn én sans # Farge alene er nok for alle
`);
const kpRegn = lista([
  { g: "123", f: (n, r) => { const a = r.av([3, 4, 5, 6]), b = r.av([4, 6, 8, 10]); return { ...regnut(`Hvor mange **streker** tegner programmet i alt?`, a * b, "streker", "Hvor mange streker tegner den innerste løkka hver gang?", `Innerst: ${a} streker. Det gjøres ${b} ganger: ${b} · ${a} = **${a * b}**.`, [[a + b, "Hele den innerste løkka kjøres på nytt hver gang. Du må gange."]]), fig: kpBlokk(`gjenta ${b} ganger:|>gjenta ${a} ganger:|>>gå 40|>>snu ${360 / a} grader|>snu ${360 / b} grader`) }; } },
  { g: "234", f: (n, r) => { const k = r.av([5, 6, 8, 9, 10, 12]); return regnut(`Du vil tegne **${k}** like kronblader jevnt rundt et punkt.\n\nHvor mange grader må programmet snu mellom hvert blad?`, 360 / k, "°", "En hel runde er 360 grader.", `360 : ${k} = **${360 / k}°**.`); } },
  { g: "345", f: (n, r) => { const f = r.av([20, 25, 30]), s = r.av([3, 4, 5]); return regnut(`Et lys tennes i ${s} sekunder når noen går forbi, og er så av til den neste kommer. **${f}** personer går forbi, med god avstand.\n\nHvor mange sekunder er lyset på til sammen?`, f * s, "sekunder", "Gang tiden for én person med antall personer.", `${f} · ${s} = **${f * s}** sekunder.`); } },
  { g: "45", f: (n, r) => { const m = r.av([200, 400, 500]), t = r.av([20, 25, 40, 50]); return regnut(`Batteriet har **${tall(m * 5)} mAh**. Lysene bruker **${t} mA**.\n\nHvor mange timer kan de lyse? (Del mAh på mA.)`, m * 5 / t, "timer", "Del det batteriet har, på det som brukes hver time.", `${tall(m * 5)} : ${t} = **${tall(m * 5 / t)}** timer. I virkeligheten blir det ofte litt mindre.`); } }
]);
const kpRek = rekkene(`
123 # Hva skjer når du vinker til bildet? # Du vinker|Sensoren måler en bevegelse|Programmet sjekker regelen|Bildet svarer|Du ser at det var du som gjorde det # Hva må skje før bildet kan svare? # Inngang → regel → utgang → og så merker du det.
2345 # Dere skal finne en god grense for lyssensoren. Hva er rekkefølgen? # Sett sensoren der den skal være|Mål når det er lyst|Mål når det er mørkt|Velg et tall midt imellom|Prøv med noen som går forbi # Hvor må dere måle? # Mål på det ekte stedet. Rommet hjemme har et annet lys.
345 # Dere skal bygge et verk som svarer. Hva er rekkefølgen? # Bestem hva folk skal kjenne eller tenke på|Velg hva de skal gjøre|Skriv reglene med vanlige ord|Lag programmet og prøv det|Bygg det inn i verket|La noen utenfra prøve det # Hva er viktigst å vite før dere åpner programmet? # Ideen først, så handlingen, så koden.
`);
const kpTegn = tegnsel([
  { g: "12345", sp: "Tegn en **plansje** for et verk som svarer på noe i klasserommet. Tegn tre ruter: det som måles, regelen og det som skjer.", o: { format: "liggende", farger: ["svart", "oransje", "blå", "rød"], bunn: `<path d="M80 10V190M160 10V190" stroke="#9aa3b0" stroke-width="1.500"/><path d="M72 100h16m-6 -6l6 6l-6 6M152 100h16m-6 -6l6 6l-6 6" stroke="#5a6273" stroke-width="2.400" fill="none"/>` }, sjekk: ["Den første ruta viser noe som kan måles", "Regelen har ordene hvis og så", "Det som skjer, kan merkes av flere sanser"], hint: "Lyd, lys, varme, trykk, bevegelse: Hva endrer seg i rommet ditt?", los: "Et eksempel: Mikrofonen måler bråk. Hvis det er over 70, så lukker blomsten seg. Når det blir stille, åpner den seg igjen." }
]);
sjuende({
  id: "kh7-program", kap: "Fra idé til utstilling", navn: "Bilder som svarer", ikon: "🎛️", om: "Løkker i løkker, grenser og regler som gir liv til et bilde.",
  forklar: () => [
    { t: "Her er en løkke **inni** en annen. Den innerste tegner en firkant. Den ytterste gjør det åtte ganger rundt. Kjør programmet, og endre tallene.", f: F.kodebilde({ start: "farge blå; gjenta 8 { gjenta 4 { gå 60; snu 90 }; snu 45 }" }) },
    { t: "Skal formene gå jevnt rundt, må vinkelen passe: **360 delt på antallet**. Åtte firkanter gir 45 grader." },
    { t: "Med **hvis** og **ellers** kan bildet velge. Programmet leser ovenfra og ned og kjører bare den delen som stemmer.", f: kpBlokk("hvis det er mørkt:|>tenn lyktene i bildet|ellers:|>vis et lyst landskap") },
    { t: "En sensor gir et tall. Du bestemmer **grensen**. Mål først på stedet, og velg et tall midt mellom «ja» og «nei».", f: kpGraf([80, 75, 85, 20, 15, 70, 80, 25, 75], 50) },
    { t: "En **variabel** er noe programmet husker, for eksempel hvor mange som har gått forbi. Da kan bildet vokse litt for hver person.", f: kpBlokk("sett størrelse til 10|når noen trykker:|>øk størrelse med 5|>tegn en sirkel") },
    { t: "Den som prøver verket, må **merke** at det svarer, og det bør skje med en gang. Bruk gjerne både lys og lyd, så flere kan være med. Unngå rask blinking." },
    { t: "**Lag selv:** Lag et bilde på skjermen eller med et lite kretskort som svarer på lyd, lys eller berøring. Skriv reglene med vanlige ord først. Bruk tre skoletimer. Du har lyktes når en som ikke har fått forklaring, skjønner hva som styrer bildet, **innen ett halvt minutt**." }
  ],
  oppgave: blanding(["RRTVAqqpeemD", "RRTVFLqqpeemrD", "RFLTGOVqqpemrD", "RFLTGOOvqqpermD", "RFLTGOOvqqqperD"], { R: kpRos, F: kpFeil, L: kpLag, T: kpTerskel, G: kpGrense, O: kpSpor, A: kpSpor, V: kpSans.s, v: flett([kpSans], "f"), m: kpSamme, q: spm(kpQ), p: sanne(kpP, "Følg programmet linje for linje."), e: kpRegn, r: kpRek, D: kpTegn }),
  rask: raskAv(`
Gjentar noe # løkke
Tall programmet husker # variabel
360 : 8 # 45 grader
360 : 5 # 72 grader
Når vilkåret ikke stemmer # ellers
Måler lys # lyssensor
Måler lyd # mikrofon
Begge må stemme # og
Det holder med én # eller
Reagerer på folk # interaktiv
Tallet som skiller # grense
Viser 4 > 3 # større enn
`)
});

/* ---------- Kurator for en dag ---------- */
const KUT = { "Natt": ["natt", ["peterssen_sommernatt", "vinternatt", "maanen", "japansk_lykt", "nokken", "kornstaur"]], "Barn": ["barn", ["haaret_flettes", "manuel", "morisot", "mada", "jernbanen", "macke"]], "Musikk": ["musikk", ["leyster", "musikkinterior", "hellesen", "dans_storstuen"]], "Arbeid": ["arbeid", ["melkepiken", "innhostning", "kalven", "hine", "rabarbra"]], "Hav og vann": ["hav", ["bolgen", "baatturen", "leiv_eiriksson", "vannliljer", "borgoya"]], "Dyr": ["dyr", ["neshorn", "bjorn", "savio_reinokser", "rousseau_aper", "marc_tiger"]], "Vinter": ["vinter", ["thaulow_vinter", "roros", "savio_sarvvis", "dahl_vinter"]], "Mat": ["mat", ["eplekurv", "fire_aarstider", "melkepiken"]] };
// Verk som også passer til et tema selv om de ikke står i listen, og som derfor aldri er galt svar der
const KUEKS = { "Natt": ["skrik", "jonsok", "dans_storstuen", "savio_sarvvis", "roros", "thaulow_vinter"], "Barn": ["hine", "savio_sarvvis", "kalven", "musikkinterior", "baatturen", "rabarbra", "innhostning", "vannliljer"], "Musikk": ["jonsok", "macke"], "Arbeid": ["kornstaur", "haaret_flettes", "leyster", "leiv_eiriksson", "savio_sarvvis", "baatturen", "dans_storstuen", "bolgen"], "Hav og vann": ["kornstaur", "japansk_lykt", "nokken", "peterssen_sommernatt", "thaulow_vinter", "dahl_vinter", "maanen", "roros", "innhostning", "rabarbra"], "Dyr": ["nokken", "kalven", "manuel", "morisot", "savio_sarvvis", "jernbanen", "innhostning", "roros", "dahl_vinter", "leiv_eiriksson", "maanen", "mada"], "Vinter": ["vinternatt", "bolgen", "savio_reinokser", "bjorn", "kornstaur"], "Mat": ["kornstaur", "innhostning", "rabarbra", "kalven", "bolgen", "manuel", "jernbanen", "rousseau_aper", "dans_storstuen"] };
const kuPass = (t, id) => KUT[t][1].includes(id) || KUEKS[t].includes(id) || F.KUNST[id].motiv.includes(KUT[t][0]) || t === "Hav og vann" && F.KUNST[id].motiv.some(m => /vann|båt|hav/.test(m)) || t === "Musikk" && F.KUNST[id].motiv.includes("dans");
const KUALLE = [...new Set(Object.values(KUT).flatMap(x => x[1]))];
const kuTema = (n, r) => { const t = r.av(Object.keys(KUT)), m = r.hel(0, 2);
  if (m === 0) { const v = r.trekk(KUT[t][1], 3), f = r.trekk(Object.keys(KUT).filter(x => x !== t && v.filter(id => kuPass(x, id)).length < (n < 3 ? 1 : 2)), 3); if (f.length > 1) return { type: "valg", sp: "Disse tre verkene skal henge sammen. Hvilket **tema** har de felles?", fig: kol(...v.map(id => LITE(id).f)), svar: t, feil: f, hint: "Hva finner du i alle tre, ikke bare i ett av dem?", losning: `**${t}.** ${v.map(x => TITTEL(x)).join(", ")}. Et tema er en rød tråd som gjør at verkene snakker sammen.` }; }
  const ute = r.trekk(KUALLE.filter(id => !kuPass(t, id)), 3);
  if (m === 2 && n > 1) { const v = r.trekk(KUT[t][1], 3), u = ute[0]; return { type: "valg", sp: `Utstillingen heter «**${t}**». Hvilket verk passer **dårligst** til temaet?`, svar: LITE(u), feil: v.map(id => LITE(id)), hint: `Let etter ${{ "Natt": "mørke, måne eller lykter", "Barn": "barn", "Musikk": "instrumenter", "Arbeid": "noen som arbeider", "Hav og vann": "vann", "Dyr": "dyr", "Vinter": "snø og is", "Mat": "noe man kan spise eller drikke" }[t]} i tre av bildene.`, losning: { t: `${TITTEL(u)} har ikke noe tydelig med temaet å gjøre. Å velge **bort** er en viktig del av jobben.`, f: LITE(u).f } }; }
  const ja = r.av(KUT[t][1]); return { type: "valg", sp: `Utstillingen heter «**${t}**». Hvilket verk passer **best**?`, svar: LITE(ja), feil: ute.slice(0, n < 3 ? 2 : 3).map(id => LITE(id)), hint: "Se på motivet først, og så på stemningen.", losning: { t: `${TITTEL(ja)} (${F.KUNST[ja].ar}).`, f: LITE(ja).f } }; };
// Merkelapp der én opplysning mangler
const kuLapp = (n, r) => { const id = r.av(["bolgen", "neshorn", "melkepiken", "leyster", "eplekurv", "soria_moria", "vinternatt", "blaatt_interior", "marc_tiger", "hestemarked", "savio_reinokser", "olaf_liljekrans", "trett", "sypresser", "fire_aarstider", "skrik", "thaulow_vinter"]), K = F.KUNST[id], D = [["Navnet på kunstneren", K.k], ["Tittelen", `«${K.t}»`], ["Når det ble laget", K.ar], ["Teknikk og materiale", K.teknikk]], i = r.hel(0, 3); return { type: "valg", sp: `Merkelappen skal ha fire opplysninger. Dette står der nå:\n\n${D.filter((x, j) => j !== i).map(x => `**${stor1(x[1])}**`).join("\n")}\n\nHva **mangler**?`, fig: F.kunstverk(id, { maks: 270 }), svar: D[i][0], feil: D.filter((x, j) => j !== i).map(x => x[0]), hint: "Hvem, hva, når og hvordan. Sett strek over dem du finner.", losning: `${D[i][0]} mangler: **${D[i][1]}**. Hele lappen: ${K.k}, «${K.t}», ${K.ar}, ${K.teknikk}.` }; };
// Regne ut hvor kroken skal sitte, og lufta mellom bildene
const kuKrokFig = (h, d) => { const u = .68, g = 170, m = g - 150 * u, b = m - h * u / 2; return `<svg viewBox="0 0 330 184" class="fig" style="max-width:330px" role="img" aria-label="Et bilde på en vegg med mål"><rect width="330" height="184" rx="8" fill="#eef1ea"/><path d="M0 ${g}H330V176Q330 184 322 184H8Q0 184 0 176Z" fill="#b98a52"/><rect x="120" y="${b}" width="86" height="${h * u}" fill="#3f6fb5" stroke="#5f3d1c" stroke-width="5"/><path d="M135 ${b + 2}L163 ${b + d * u}L191 ${b + 2}" fill="none" stroke="#1d1a2f" stroke-width="1.800" stroke-dasharray="4 3"/><circle cx="163" cy="${b + d * u}" r="4.500" fill="#b3261e" stroke="#fff" stroke-width="1.200"/><path d="M92 ${m}V${g}M86 ${m}H98M86 ${g}H98M206 ${m}H112" stroke="#1d1a2f" stroke-width="1.800"/><text x="82" y="${(m + g) / 2 + 5}" font-size="14" font-weight="700" text-anchor="end" fill="#1d1a2f">150 cm</text><path d="M224 ${b}V${b + h * u}M218 ${b}H230M218 ${b + h * u}H230" stroke="#1d1a2f" stroke-width="1.800"/><text x="234" y="${m + 5}" font-size="14" font-weight="700" fill="#1d1a2f">${h} cm</text><text x="163" y="${b - 9}" font-size="13" font-weight="700" text-anchor="middle" fill="#b3261e">krok ${d} cm under kanten</text></svg>`; };
const kuVegg = (B, b, k) => { const u = 306 / B, l = (B - k * b) / (k + 1); return `<svg viewBox="0 0 330 116" class="fig" style="max-width:330px" role="img" aria-label="En vegg med ${k} like brede bilder"><rect width="330" height="116" rx="8" fill="#eef1ea"/>${Array.from({ length: k }, (_, i) => `<rect x="${(12 + (l + i * (l + b)) * u).toFixed(1)}" y="26" width="${(b * u).toFixed(1)}" height="42" fill="${["#c8553d", "#3f6fb5", "#3a8a5f", "#b57a1c", "#7a56a8"][i]}" stroke="#5f3d1c" stroke-width="2.500"/>`).join("")}${Array.from({ length: k + 1 }, (_, i) => `<text x="${(12 + (i * (l + b) + l / 2) * u).toFixed(1)}" y="53" font-size="16" font-weight="700" text-anchor="middle" fill="#b3261e">?</text>`).join("")}<path d="M12 92H318M12 85V99M318 85V99" stroke="#1d1a2f" stroke-width="1.800"/><text x="165" y="110" font-size="14" font-weight="700" text-anchor="middle" fill="#1d1a2f">${B} cm</text></svg>`; };
const kuRegn = lista([
  { g: "2345", f: (n, r) => { const [B, b, k] = r.av([[300, 60, 3], [400, 50, 4], [320, 40, 4], [360, 40, 5], [250, 50, 3], [420, 60, 4]].filter(([B, b, k]) => (B - k * b) % (k + 1) === 0)), l = (B - k * b) / (k + 1); return { ...regnut(`Veggen er **${B} cm** bred. **${k}** bilder på **${b} cm** skal ha like mye luft overalt, også ytterst.\n\nHvor stor er hver luke?`, l, "cm", "Trekk fra alle bildene. Hvor mange luker skal dele resten?", `${k} · ${b} = ${k * b}. ${B} − ${k * b} = ${B - k * b}. Det er ${k + 1} luker: ${B - k * b} : ${k + 1} = **${l} cm**.`, [[(B - k * b) / k, "Tell lukene. Det er én mer enn det er bilder."]]), fig: kuVegg(B, b, k) }; } },
  { g: "345", f: (n, r) => { const h = r.av([40, 50, 60, 70, 80]), d = r.av([5, 8, 10]); return { ...regnut(`Midten av bildet skal være **150 cm** over gulvet. Når snora er stram, treffer kroken **${d} cm** under overkanten.\n\nHvor høyt over gulvet skal kroken sitte?`, 150 + h / 2 - d, "cm", "Finn overkanten av bildet først: midten pluss halve høyden.", `Halve høyden er ${h / 2} cm. Overkanten: 150 + ${h / 2} = ${150 + h / 2} cm. Kroken: ${150 + h / 2} − ${d} = **${150 + h / 2 - d} cm**.`, [[150 + h / 2, "Det er overkanten. Kroken sitter litt lenger ned."], [150 + h - d, "Bare halve bildet er over midten."]]), fig: kuKrokFig(h, d) }; } },
  { g: "123", f: (n, r) => { const v = r.av([12, 15, 18, 20, 24]), m = r.av([2, 3]); return regnut(`Utstillingen har **${v}** verk. En gjest ser på hvert verk i omtrent **${m} minutter**.\n\nHvor lang tid tar det å se alt?`, v * m, "minutter", "Gang.", `${v} · ${m} = **${v * m}** minutter. Er det for lenge for en femåring? Da kan dere lage en kort rute med de fem viktigste.`); } },
  { g: "1234", f: (n, r) => { const e = r.av([20, 22, 24, 25]), p = r.av([2, 3]), t = r.av([60, 80, 90]); return regnut(`**${e}** elever har laget ett verk hver. Hvert verk skal ha **${p}** bilder fra prosessen ved siden av seg.\n\nHvor mange ting skal henges opp til sammen, uten lapper?`, e * (p + 1), "ting", "Husk både verket og prosessbildene.", `${e} verk + ${e} · ${p} = ${e} + ${e * p} = **${e * (p + 1)}** ting. Lag en plan på papir før dere henger.`, [[e * p, "Verkene skal også opp."]]); } }
]);
// Gulvplan: kan en i rullestol snu og komme fram?
const kuGulvFig = m => { const N = ["A", "B", "C"]; let x = 14; const T = 302 / (m.reduce((a, b) => a + b, 0) + 4 * 40); let s = ""; m.forEach((q, i) => { s += `<rect x="${x}" y="40" width="${40 * T}" height="76" rx="3" fill="#8a94a6" stroke="#4d5670" stroke-width="2"/>`; x += 40 * T; s += `<path d="M${x + 3} 78H${x + q * T - 3}" stroke="#1d1a2f" stroke-width="1.800"/><text x="${x + q * T / 2}" y="70" font-size="13.500" text-anchor="middle" font-weight="700" fill="#1d1a2f">${q}</text><text x="${x + q * T / 2}" y="106" font-size="19" text-anchor="middle" font-weight="700" fill="#b3261e">${N[i]}</text>`; x += q * T; }); return `<svg viewBox="0 0 330 156" class="fig" style="max-width:340px" role="img" aria-label="En utstilling sett ovenfra, med fire sokler og tre åpninger. Målene er i centimeter"><rect width="330" height="156" rx="8" fill="#fffdf6"/><text x="14" y="24" font-size="13" fill="#1d1a2f">Sett ovenfra, mål i cm</text>${s}<rect x="${x}" y="40" width="${40 * T}" height="76" rx="3" fill="#8a94a6" stroke="#4d5670" stroke-width="2"/></svg>`; };
const kuGulv = (n, r) => { const snu = n > 2 && r.av([true, false]), stor = snu ? r.av([150, 160, 170]) : r.av([95, 100, 110]), smaa = snu ? r.trekk([90, 100, 110, 120], 2) : r.trekk([55, 60, 65, 70], 2), m = r.bland([stor, ...smaa]), N = ["A", "B", "C"], i = m.indexOf(stor); return { type: "valg", sp: snu ? "En rullestol trenger en sirkel på omtrent **150 cm** for å snu.\n\nHvor er det plass til å snu?" : "Soklene står litt tett. Dere vil ha minst **90 cm** mellom dem, så en rullestol kommer greit gjennom.\n\nHvilken åpning er bred nok?", fig: kuGulvFig(m), svar: N[i], feil: [...N.filter((x, j) => j !== i), "Ingen av dem"], hint: "Sammenlign tallene i åpningene med målet i oppgaven.", losning: `Åpning **${N[i]}** er ${stor} cm. De andre er ${og(smaa.map(x => x + " cm"))}. Flytt soklene før dere fester noe.` }; };
const kuTekst = kurvene(["Vekker nysgjerrighet", "Stenger døra"], `
0 # «Se på hendene. Hva tror du de nettopp har gjort?» # Den får folk til å se nøyere. # 12345
0 # «Dette røret var et stoppeskilt i mange år.» # En kort og overraskende opplysning. # 12345
0 # «Finn den ene tråden som ikke passer inn.» # Leken får også små gjester med. # 1234
0 # «Vi rev den ned to ganger før den sto.» # Prosessen er ofte det mest spennende. # 2345
0 # «Kunstneren svarte aldri på hvem hun var. Hva tror du?» # Det er plass til gjestens egne tanker. # 345
1 # «Verket representerer en polyvalent rommessig diskurs.» # Nesten ingen skjønner ordene. # 345
1 # «Bilde nr. 7» # Det sier ikke noe om hva man ser. # 1234
1 # «Alle som kan kunst, forstår dette.» # Den som ikke forstår, føler seg dum. # 12345
1 # «Bildet er vakkert.» # Den tar valget fra gjesten. Hva er det som virker? # 2345
1 # «Se side 14 i heftet på kontoret.» # Ingen går ut for å lese. # 1234
`, { sp: "Dere skriver tekster til veggen. Sorter dem.", en: t => `Dette står på veggen ved et verk:\n\n**${t}**\n\nHvordan virker teksten?`, alle: k => k === "Vekker nysgjerrighet" ? "Hvilke tekster får folk til å **se nøyere**?" : "Hvilke tekster **stenger folk ute** eller sier for lite?", hint: "Vil du se på verket en gang til når du har lest teksten?" });
const kuQ = lesQ(`
12 # Hva gjør en **kurator**? # Velger ut verk og bestemmer hvordan de vises # Maler alle bildene i utstillingen|Selger billetter i døra|Vasker gulvet etter stengetid # Kuratoren finner temaet, velger verk og skriver ofte tekstene. # Hvem har bestemt hva du får se?
12 # Hvorfor viser dere **prosessen** ved siden av det ferdige? # Da ser folk hvordan ideen ble til # Da blir veggen full|Da slipper dere å skrive navn|Da ser det ferdige verre ut # Skisser, prøver og feil forteller en historie resultatet ikke kan fortelle alene. # Hva kan du ikke se på det ferdige verket?
12 # Du har laget verket, men vil ikke ha **navnet** ditt på lappen. Hva gjør dere? # Spør deg hva du vil ha på lappen i stedet # Skriver navnet likevel|Tar bort verket|Finner på et annet navn uten å si det # Den som har laget noe, har rett til å bli navngitt, men kan også velge å la være. # Hvem bestemmer over navnet?
123 # Hvor bør dere henge det verket som skal **lokke folk inn**? # Der gjestene ser det allerede fra døra # Bak døra, så det er en overraskelse|Øverst under taket|I et hjørne uten lys # Et tydelig blikkfang i enden av rommet drar folk innover. # Hva ser gjestene først?
123 # Gjestene går i en **kø** og ser alt i samme rekkefølge. Hva kan dere bruke det til? # Å fortelle en historie med en start og en slutt # Å få folk til å gå fortere|Å gjemme det siste verket|Å slippe å tenke på temaet # Rekkefølgen er et virkemiddel, akkurat som i en film. # Hva skjer når noe kommer før noe annet?
234 # To bilder henger ved siden av hverandre: ett **lyst og rolig**, ett **mørkt og vilt**. Hva skjer? # Begge virker sterkere på grunn av den som henger ved siden av # Det lyse bildet blir langsomt mørkere|Folk ser bare på det ene|Ingenting, for bilder påvirker ikke hverandre # Kontrast mellom verk er et av kuratorens beste grep. # Hva gjør mørkt med lyst?
234 # Du vil vise en **gammel tegning** i et rom med store vinduer mot sør. Hva gjør du? # Finner en vegg der sola aldri treffer rett på # Henger den i vinduet, så den synes|Maler over den med lakk|Tenner enda flere lamper # Lys bleker papir og farger, og skaden kan ikke rettes. # Hva skjer med en plakat som henger i sola?
234 # Dere lager en **digital utstilling**. Hva kan den gjøre som en vegg ikke kan? # Vise film, lyd og nærbilder av det samme verket # Vise hvor stort verket er i virkeligheten|La gjestene kjenne på leira|Få folk til å møtes i samme rom # På skjerm mister man størrelsen og overflaten. Skriv derfor målene, og vis gjerne en hånd ved siden av. # Hva kan en lenke åpne?
345 # Skoleutstillingen skal ligge på **nettet**. Hva må dere sjekke for hvert bilde? # At den som har laget det, og de som er på det, har sagt ja # At bildet er tatt med den dyreste mobilen på skolen|At det er flest mulig fulle navn på bildet|At bildet ikke har noen farger som er like # Noen vil ikke være på nett, og det skal respekteres. Spør læreren hva som gjelder på skolen. # Hvem kan bli berørt?
345 # Dette er en av **Benin-platene** fra kongedømmet Benin, i dagens Nigeria. Mange ble plyndret av britiske soldater i 1897. Hva bør stå på lappen på et museum? # Hvordan museet fikk den, også det som er vondt # Bare at den er gammel og av messing|At soldatene samlet inn kunst|At eieren er ukjent, uansett hva museet vet # Flere museer har gitt eierskapet tilbake de siste årene. Per 2026 er det fortsatt mange plater i museer utenfor Nigeria. # Hva har gjesten rett til å få vite? # verk:benin_plate
345 # Et museum vil **låne ut** plyndrede ting til dem de ble tatt fra, i stedet for å gi dem tilbake. Hvorfor er mange uenige i det? # Et lån gjør dem ikke til eiere av sine egne ting # Det er vanskelig å pakke ting inn i papir|Ting som er lånt bort, mister fargene sine|Å låne og å eie er akkurat det samme # Diskusjonen om Benin-bronsene handler blant annet om dette. Noen museer svarer at loven hindrer dem i å gi ting bort. # Hva er forskjellen på å låne og å eie?
345 # Hva er en god måte å gjøre utstillingen **universelt utformet** på? # Stor tekst, god kontrast og noe man kan ta på # Liten tekst, så det blir plass til mer|Et eget rom for dem som trenger hjelp|Trapper mellom avdelingene # Universell utforming er at den samme løsningen virker for flest mulig. # Hvem kan ikke være med hvis alt bare skal ses og leses?
45 # I utstillingen «Helter» er **alle** ni bildene av menn på hest. Hva bør kuratoren spørre seg? # Hvem mangler, og hva sier valget mitt? # Hvilken hest er raskest av de ni?|Får vi plass til en tiende mann på hest?|Bør alle rammene ha samme farge? # Et utvalg er aldri helt nøytralt. Det viser hva kuratoren har sett etter, og hva noen har glemt. # Finnes det helter som ikke sitter på hest?
45 # Du får se et verk **før** du leser tittelen. Etterpå leser du «Siste dag i huset». Hva har skjedd? # Teksten har endret hvordan du ser bildet # Bildet har fått nye farger|Du så feil den første gangen|Tittelen er det samme som et bilde # Derfor er tekstene en del av utstillingen. Noen kuratorer legger lappen litt unna, så man ser først. # Hva la du merke til etterpå?
45 # Tre grupper har laget verk med **samme** oppgave. Dere vil at gjestene skal oppdage forskjellene. Hvordan henger dere dem? # Side om side, i samme høyde # Ett i hver etasje, uten forklaring|Det dere liker best i midten, de andre bak|Oppå hverandre i en tett haug # Når alt annet er likt, blir det som er ulikt, lett å se. # Når er det enklest å sammenligne?
`);
const kuP = lesP(`
123 # Et tema gjør at verkene henger sammen # Et tema betyr at alle verkene er helt like
123 # En merkelapp skal være kort # En merkelapp skal fylle hele veggen
12345 # Vis både prosess og ferdig produkt # Skjul skissene, for de er ikke ferdige
2345 # Å velge bort er en del av jobben # Alt må være med, ellers er det urettferdig
2345 # Plass til å snu er viktig for den som sitter i rullestol # Sokler bør stå så tett som mulig
2345 # Rekkefølgen kan fortelle en historie # Rekkefølgen betyr ingenting i en utstilling
345 # Et utvalg viser hva noen har ment er viktig # Et utvalg er alltid helt nøytralt
345 # Et museum bør si hvordan det fikk tingene # Hvordan museet fikk tingene, er hemmelig for alle
`);
const kuBegr = begreper(`
kurator # velger verk og lager utstillingen # 12345
tema # det verkene har felles # 1234
merkelapp # navn, tittel, år og teknikk # 1234
sokkel # klossen en skulptur står på # 1234
montere # henge opp eller sette på plass # 2345
blikkfang # det man ser først # 2345
publikum # de som kommer for å se # 123
katalog # hefte om verkene i utstillingen # 2345
konservator # tar vare på gamle verk # 345
vernissage # fest når utstillingen åpner # 345
`);
const kuRek = rekkene(`
123 # Hva er rekkefølgen når klassen lager en utstilling? # Velg tema|Velg ut verk|Tegn en plan|Heng opp|Ta imot gjester # Hva må dere vite før dere velger verk? # Temaet hjelper dere å velge, og planen sparer dere for hull i veggen.
2345 # Et bilde skal opp på veggen. Hva er rekkefølgen? # Mål høyden på bildet|Regn ut hvor kroken skal være|Merk stedet svakt med blyant|Fest kroken og heng opp|Sjekk med vater # Hva må du vite før du kan regne? # Mål → regn → merk → fest → sjekk.
345 # Dere viser fram et mislykket forsøk i utstillingen. Hva er en god rekkefølge på veggen? # Problemet vi ville løse|Den første skissen|Forsøket som knakk|Det vi endret|Den ferdige tingen # Hvordan blir det en fortelling? # Når forsøket kommer før endringen, skjønner gjesten hvorfor tingen ble som den ble.
`);
const kuTegn = tegnsel([
  { g: "12345", sp: "Tegn **veggen din**: tre verk, prosessbilder og merkelapper. Tegn et menneske ved siden av, så størrelsen synes.", o: { format: "liggende", farger: ["svart", "blå", "rød"], bunn: `<path d="M0 172H240" stroke="#8a6a3d" stroke-width="3"/>` }, sjekk: ["Midten av verkene er omtrent i øyehøyde", "Det er luft mellom verkene", "Prosessen er synlig, ikke gjemt bort"], hint: "Hvor vil du at blikket skal begynne?", los: "Det største eller mest fargerike verket kan henge først. Skissene kan ligge på et bord foran." }
]);
sjuende({
  id: "kh7-kuratere", kap: "Fra idé til utstilling", navn: "Kurator for en dag", ikon: "🖼️", om: "Velg tema, heng opp, skriv tekster, og vis veien dit.",
  forklar: () => [
    { t: "En **kurator** velger ut verk og bestemmer hvordan de vises. Et tema er den røde tråden. Her er tre verk om **natt**.", f: kol(LITE("vinternatt").f, LITE("japansk_lykt").f, LITE("maanen").f) },
    { t: "Vis **prosessen** også. Skisser, prøver og et forsøk som knakk, forteller hvordan tankene ble til." },
    { t: "Like luker mellom bildene gir ro. Trekk bildene fra bredden på veggen, og del resten på antall luker. Tre bilder gir **fire** luker.", f: kuVegg(300, 60, 3) },
    { t: "Kroken sitter høyere enn midten av bildet. Finn overkanten først, og trekk så fra avstanden ned til kroken.", f: kuKrokFig(60, 10) },
    { t: "Alle skal komme fram. Gå gjennom rommet med målebånd. En rullestol trenger omtrent **150 cm** for å snu.", f: kuGulvFig([160, 100, 90]) },
    { t: "Merkelappen sier hvem, hva, når og hvordan. En god veggtekst får folk til å se **én gang til**. Et museum bør også fortelle hvordan det fikk tingene sine.", f: LITE("benin_plate").f },
    { t: "**Lag selv:** Lag en utstilling med fem verk, i gangen eller på skjerm. Velg tema, skriv lapper, og vis prosessen til minst to av verkene. Bruk fire skoletimer. Du har lyktes når en gjest kan si **hva temaet er** uten å spørre, og kan fortelle hvordan ett av verkene ble til." }
  ],
  oppgave: blanding(["TTKSqqepbGL", "TTTKSGqqqebpL", "TTKSGqqqebporL", "TTKsGqqqeeborL", "TTsGqqqeebopfrL"], { T: kuTema, K: kuLapp, S: kuTekst.s, s: kuTekst.s, f: kuTekst.f, G: kuGulv, q: spm(kuQ), p: sanne(kuP, "Tenk på en utstilling du selv ville ha likt."), b: kuBegr.p, o: kuBegr.o, e: kuRegn, r: kuRek, L: kuTegn }),
  rask: raskAv(`
Velger verk til utstilling # kurator
Skulptur står på # sokkel
Den røde tråden # tema
Fest når det åpner # vernissage
Tar vare på gamle verk # konservator
De som kommer og ser # publikum
Det man ser først # blikkfang
4 bilder gir så mange luker # 5
Sjekker at det er rett # vater
Bleker papir # sollys
Hefte om verkene # katalog
Skisser og prøver viser # prosessen
`)
});
}
