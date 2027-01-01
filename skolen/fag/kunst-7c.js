/* Kunst og håndverk, 7. trinn, del 3: sammenføyning, søm etter mønster, konstruksjon som bærer, reparasjon og klær. Se toppen av kunst-7.js. */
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

/* ---------- Sett sammen riktig ---------- */
FIG.verktoy = id => F.verktoy(id, { b: 150, alt: "Et verktøy" }); FIG.trygg = (id, ok) => F.trygg(id, ok === "ja", { merke: false }); FIG.skjot = (id, v = "sammen") => F.treskjot(id, { b: 330, vis: v });
const sfMetode = kurvene(["Trelim og tvinge", "Skruer", "Attersting", "Slikker"], `
0 # to lister av furu som skal bli én tykk list # Stor flate mot flate er perfekt for trelim. # 12345
0 # en tapp i et bordbein # Limet binder hele flaten på tappen. Tvingen holder til det er tørt. # 12345
0 # en sprukket trebolle som skal bli hel igjen # Sprekken er to rene treflater som passer sammen. # 2345
0 # rammen til et bilde, gjæret i hjørnene # Lim og bandtvinge. En liten kile på tvers gjør hjørnet sterkere. # 345
1 # en hylle som skal kunne tas fra hverandre når dere flytter # Skruer kan skrus ut igjen. # 12345
1 # et beslag av metall på en trekiste # Metall og tre limes dårlig med trelim. Beslag har hull til skruer. # 12345
1 # setet på en krakk som må byttes når det blir slitt # Det som skal byttes, bør ikke limes fast. # 2345
1 # en bordplate som må kunne krympe og utvide seg # Skruer i avlange hull lar treet bevege seg. Lim ville låst det. # 45
2 # siden på en bærepose av lerret # Attersting er det sterkeste av de enkle håndstingene. # 12345
2 # hanken på et ryggnett av bomull # Der det bærer, må tråden ligge dobbelt. # 12345
2 # en lapp av skinn på en lommebok # Tråden går gjennom hull laget med syl, og låser hvert sting. # 345
3 # øret på en kopp av fuktig leire # Riss begge flatene, stryk på slikker og trykk sammen. # 12345
3 # to lærharde plater som skal bli et hjørne # Slikker er leire og vann, og blir en del av leira. # 12345
3 # foten på en skål før den tørker # Begge delene må være like fuktige. # 2345
`, { sp: "Hva fester du med?", en: t => `Du skal feste **${t}**.\n\nHva velger du?`, alle: k => `Hva bør festes med **${k.toLowerCase()}**?`, hint: "Hvilket materiale er det, og må det kunne løsnes igjen?" });
const sfFeil = kurvene(["For tykt eller hardt", "Flatene var ikke klare", "Kreftene ble feil"], `
0 # spikeren sprakk treet nær enden # Bor først, eller flytt spikeren lenger inn. # 1234
0 # nåla knakk i de tykke lagene med denim # Tykt stoff trenger tykkere nål og rolig fart. # 1234
0 # skruen gikk ikke lenger inn, og hodet ble ødelagt # Forboret var for tynt eller manglet. # 2345
1 # limet slapp fordi treet var fullt av støv # Limet festet seg til støvet og ikke til treet. # 12345
1 # øret falt av koppen da leira tørket # Koppen var tørrere enn øret, og flatene var ikke risset. # 12345
1 # loddetinnet ble en kule og rant av # Metallet var skittent eller for kaldt. Delene skal varmes, ikke tinnet. # 345
1 # lappen løsnet fra den fettete regnjakka # Overflaten må vaskes og tørkes først. # 2345
2 # limskjøten åpnet seg fordi tvingen ble tatt av etter fem minutter # Limet trenger press og ro så lenge det står på flaska. # 1234
2 # sømmen sprakk i svingen fordi stingene var strammet hardt # Tråden må ligge jevnt, ellers ryker den når stoffet strekkes. # 2345
2 # hyllen falt ned fordi skruene satt i en tynn plate og ikke i stolpen bak # Vekten må føres inn i noe som kan bære den. # 345
`, { sp: "Hvorfor gikk det galt?", en: t => `**${stor1(t)}.**\n\nHva slags feil er det?`, alle: (k, i) => ["I hvilke tilfeller var materialet for **hardt eller tykt** for måten det ble gjort på?", "I hvilke tilfeller var **flatene ikke klare**?", "I hvilke tilfeller var det **kreftene** som ble feil?"][i], hint: "Se etter ord om støv, fett, fukt, press eller tykkelse." });
const sfQ = lesQ(`
12 # Hva er **forskjellen** på lim og en skrue? # Skruen kan tas ut igjen uten å ødelegge tingen # Limet er alltid sterkere|Skruen passer bare i papp|Limet virker bare på metall # Tenk på om tingen skal repareres, byttes eller flyttes en gang. # Hva kan du løsne uten å ødelegge?
12 # Hva heter **dette** i arbeidet med tre? Det holder delene sammen mens limet tørker. # Tvinge # Syl|Hammer|Fil # Uten press blir limlaget tykt og svakt. # Den har en skrue du strammer. # verktoy:tvinge
12 # Hva må du ha **på** deg når du klipper ståltråd? # Vernebriller # Hørselsvern|Regnjakke|Solbriller # Biten kan sprette. Hold også i begge endene når du kniper. # Hva kan treffe deg?
123 # Se på bildet. Kan eleven begynne å sage nå? # Nei, treet må spennes godt fast før noen begynner å sage # Ja, det er slik en skal holde treet|Nei, saga skal holdes med to hender i lufta|Ja, hvis sagingen går veldig fort # Når treet er spent fast, glipper ikke saga, og fingrene er langt unna. # Hva holder treet? # trygg:sag:nei
123 # Hvilken skjøt er dette? # Tappskjøt # Butt i butt|Gjæring|Bladskjøt # Tappen passer i et hull og låser delene til sidene. Den er brukt i stoler og dører. # Se etter en «tunge» som går inn i et hull. # skjot:tapp:fra
234 # Du vil lime plast mot tre. Hva gjør du **før** du velger lim? # Leser på limet hvilke materialer det er laget for # Velger det limet som tørker aller fortest i pakken|Varmer opp plasten til den blir myk og klissete|Tar trelim, for tre er med på den ene siden # Trelim trekker inn i tre, men ikke i plast. Spør læreren om limet kan brukes på skolen. # Hvor står det hva limet passer til?
234 # Du skal skru en 40 mm lang skrue gjennom et 12 mm tykt bord og inn i en stolpe. Hvorfor **ikke** velge en på 15 mm? # Bare 3 mm ville sittet i stolpen, og det holder ikke # Den ville stukket ut på den andre siden|Korte skruer er dyrere å kjøpe|Den ville laget et for stort hull i bordet # Omtrent to tredeler bør sitte i den nederste delen. Med 40 mm går 28 mm inn i stolpen. # Hvor mye blir igjen når den har gått gjennom bordet?
234 # Du syr på et reimfeste som skal bære en tung sekk. Hvordan syr du? # En firkant med kryss i midten, som sprer kraften # Én rett linje midt på reima|Ett sting i hvert hjørne|Rundt kanten med tråkling # Firkanten fordeler kraften på mange sting, og krysset holder midten. Se på en ryggsekk du har. # Se på hvordan reimene er sydd fast på en ryggsekk.
234 # Hvorfor er det lurt å **ripe i metallet** med sandpapir før du limer eller lodder? # Da blir flaten ren, og limet eller tinnet får bedre feste # Da blir metallet mykere|Da blir metallet varmt nok|Da synes ikke limet etterpå # Smuss og fett er den vanligste grunnen til at det ikke fester. # Hva sitter på en blank flate som mange har tatt på?
234 # Hva er dette stinget et godt valg til? # En søm som må tåle mye # En søm som skal sprettes opp i morgen|En rynke som skal trekkes sammen|En pynt som skal skinne # Hvert sting går ett steg tilbake, så det er tråd over hele sømmen på oversiden. # Se hvor tett tråden ligger. # sting:attersting
345 # En stol på skolen har **løse tapper**. Noen foreslår å slå inn en spiker i hver. Hva er det beste rådet? # Rens tappene, lim dem på nytt og hold dem i press til limet er tørt # Slå inn to spikre, så holder det enda bedre|Mal stolen, så ser ingen at den er løs|Sett stolen bort og kjøp en helt ny # Spikeren kan sprenge tappen, og neste gang er den umulig å ta fra hverandre. # Hva var det som holdt stolen sammen fra starten?
345 # Du lager en lampeskjerm av papir på en ramme av tråd. Limpistolen lager klumper som synes i lyset. Hva passer bedre? # Tynt papirlim på en kant som er brettet rundt tråden # Flere klumper, så de ser ut som et mønster|Spiker gjennom papiret og inn i metalltråden|Loddetinn på papiret, siden rammen er av metall # Brettet skjuler limet og gir større flate. Bruk en pære av LED-typen, for den blir mindre varm. # Hvordan kan limflaten bli stor, men skjult?
345 # En møbelfabrikk bruker **skruer** i stedet for lim på en sofa, selv om det tar lengre tid. Hva er den beste grunnen? # Deler kan byttes når de blir slitt # Skruer er pyntelige og skal alltid synes|Lim er forbudt i alle møbler i Norge|Sofaen blir lettere å bære opp trappa # Det heter å designe for reparasjon. Da kan tingen leve lenger. # Hva skjer når en fjær eller et trekk er ødelagt?
345 # Tre ulike skjøter ble testet med lodd. Butt i butt tålte **4 kg**, plugg **18 kg** og tapp **27 kg**. Hva kan dere si sikkert? # Tappen tålte mest i vår test, der vi prøvde én av hver # Tapp er alltid sju ganger så sterk som butt|Plugg er for svakt til alle slags møbler|Butt i butt holder aldri mer enn 4 kg # Dere har testet én av hver. Lag flere av hver slag før dere sier noe om alle. Tallene er laget for oppgaven. # Hvor mange prøver er testet?
45 # Du skal lage et bånd av **gummi** mellom to trebiter, og gummien skal kunne strekkes. Hvorfor er en klemme bedre enn lim? # Limet slipper når gummien blir tynnere # Gummi blir borte når den møter lim|Klemmer er alltid billigere enn lim|Lim fester bare på harde ting # Når gummi strekkes, blir den tynnere, og limet følger ikke med. En klemme presser hele tiden. # Hva skjer med gummien når du drar?
45 # Et bord har en bred plate av heltre som er **limt fast** på tvers til en ramme. Etter en tørr vinter er det en sprekk. Hvorfor? # Treet krympet på tvers og ble holdt fast # Limet var for sterkt og spiste opp treet|Rammen ble lengre fordi det var så kaldt|Platen var for tynn til å stå på et gulv # Tre krymper mest på tvers av fibrene. Snekkere skrur platen fast i avlange hull, så den kan bevege seg. # Hva skjer med tre når lufta er tørr?
`);
FIG.sting = id => F.mask({ sting: id, sydd: 9 });
const sfP = lesP(`
12345 # Materialet bestemmer hvordan du fester # Den samme limtypen passer til alt
123 # Skruer kan tas ut igjen # Lim kan alltid tas av igjen uten spor
123 # Limflater må være rene og tørre # Lim fester best på støvete flater
2345 # Du bør prøve delene sammen uten lim først # Det sparer tid å lime før du prøver om det passer
2345 # Leire festes med slikker mens den er fuktig # Tørr leire limes best med slikker
2345 # Bruk blyfritt loddetinn og avsug # Loddetinn med bly er best for elever
345 # Å prøve på en restbit først avslører mye # Restbiter er for små til å lære noe av
345 # Ting som er skrudd, er ofte lettere å reparere # Ting som er limt, er lettest å reparere
345 # Press og tid gjør limskjøten sterk # Mye lim gjør skjøten sterk uten press
`);
const sfRek = rekkene(`
12 # Du skal lime to trebiter. Hva er rekkefølgen? # Prøv uten lim|Tørk av støvet|Stryk på tynt lim|Spenn fast med tvinge|La det tørke i ro # Hva må du vite før limet er på? # Prøv, rens, lim, press og vent.
234 # Du skal henge opp en skrudd hylle av tre deler. Hva er rekkefølgen? # Merk hvor skruene skal være|Bor hull som er litt tynnere enn skruen|Sett inn alle skruene løst|Sjekk at hyllen er rett|Stram alle skruene # Når kan du fortsatt rette på det? # Skruene strammes til slutt. Da kan du justere til alt er i vinkel.
345 # Du skal lage en eske av tre med lokk av skinn. Hva er en god rekkefølge? # Tegn og skriv kuttliste|Sag delene|Lim esken og la den tørke|Puss og olje treet|Fest skinnet # Hva kan ta skade av støv, lim og olje? # Skinnet kommer til slutt, så det ikke får støv, lim eller olje på seg.
345 # Du skal lodde to ledninger. Hva er rekkefølgen? # Sett på avsug og ta på briller|Rens endene og fest dem|Varm begge delene med bolten|Hold tinnet mot delene|Ta bort tinnet, så bolten # Hva er først: tinn eller varme? # Delene skal smelte tinnet. Sett bolten i holderen, og vask hendene etterpå. Det gjøres der du har fått opplæring og læreren sier ja.
`);
const sfRegn = lista([
  { g: "123", f: (n, r) => { const b = r.av([9, 12, 15, 18]), s = b * 3; return regnut(`Bordet er **${b} mm** tykt og skal skrus fast i en stolpe. To tredeler av skruen skal sitte i stolpen.\n\nHvor lang skrue trenger du?`, s, "mm", "Bordet er den ene tredelen.", `Én tredel er ${b} mm. Hele skruen blir 3 · ${b} = **${s} mm**.`, [[b * 2, "Det er delen som sitter i stolpen. Legg til bordet."]]); } },
  { g: "234", f: (n, r) => { const l = r.av([30, 40, 45, 60]), a = r.av([2, 3, 4]), m = r.av([8, 10]); return regnut(`Du syr attersting. På 10 cm søm går det med omtrent **${m === 8 ? 25 : 30} cm** tråd. Du skal sy **${a}** sømmer på **${l} cm**.\n\nHvor mange centimeter tråd går med?`, a * l / 10 * (m === 8 ? 25 : 30), "cm", "Finn først hvor mange centimeter søm det er.", `${a} · ${l} cm = ${tall(a * l)} cm søm. Det er ${tall(a * l / 10)} ganger 10 cm. ${tall(a * l / 10)} · ${m === 8 ? 25 : 30} = **${tall(a * l / 10 * (m === 8 ? 25 : 30))} cm**. Sy med korte tråder, omtrent en arm lange, så floker de seg mindre.`); } },
  { g: "345", f: (n, r) => { const t = r.av([20, 30, 45]), ant = r.av([4, 6]), tv = 2, om = ant / tv; return regnut(`Klassen skal lime **${ant}** skrin. De har tvinger nok til **${tv}** om gangen, og hvert skrin må stå i press i **${t} minutter**.\n\nHvor mange minutter tar limingen?`, om * t, "min", "Hvor mange omganger blir det?", `${ant} : ${tv} = ${om} omganger. ${om} · ${t} = **${om * t} minutter**. Planlegg noe annet mens limet tørker.`, [[ant * t, "To skrin kan stå i press samtidig."]]); } },
  { g: "45", f: (n, r) => { const a = r.av([[12, 5], [15, 6], [18, 8], [20, 5]]), s = a[0] * a[1]; return regnut(`En limt skjøt tåler omtrent **${a[0]} kg** per kvadratcentimeter i deres test. Flaten er **${a[1]} cm²**, men limet dekket bare halvparten.\n\nHvor mange kilo tåler skjøten?`, s / 2, "kg", "Hvor stor flate har egentlig lim?", `Halve flaten er ${tall(a[1] / 2)} cm². ${a[0]} · ${tall(a[1] / 2)} = **${tall(s / 2)} kg**. Derfor stryker vi limet helt ut til kanten. Tallene er laget for oppgaven.`, [[s, "Det er med lim på hele flaten."]]); } }
]);
const sfMask = (n, r) => { const v = r.av(n < 3 ? ["forsting", "attersting"] : ["attersting", "stilkesting", "korssting"]), s = r.hel(3, { forsting: 6, attersting: 9, stilkesting: 8, korssting: 11 }[v]); return { type: "mask", sp: `Du fester med **${v}**. Hvor går nåla nå?`, sting: v, sydd: s, hint: v === "attersting" ? "På oversiden går tråden ett steg tilbake, til det forrige hullet." : v === "forsting" ? "Opp og ned, like langt hver gang." : "Følg tråden fra det siste hullet, og se hva som gjentar seg.", losning: { attersting: "**Attersting** går tilbake på oversiden og langt fram på undersiden. Derfor holder den så godt.", forsting: "**Forsting** går bare opp og ned. Den er rask, men den er lett å dra ut.", stilkesting: "**Stilkesting** legger seg som et tau, der hvert sting går litt forbi det forrige.", korssting: "**Korssting** lager to skrå streker som krysser hverandre på tellbart stoff." }[v] }; };
const SFS = ["butt", "plugg", "tapp", "blad", "kryss", "gjaering", "finger", "sink"];
const sfSkjot = (n, r) => { const [x, ...f] = r.trekk(n < 3 ? ["butt", "tapp", "gjaering", "finger", "plugg"] : SFS, 4), T = F.TRESKJOT; return { type: "valg", sp: `«${pkt(T[x].om)}»\n\nHvilken skjøt er det?`, svar: { f: F.treskjot(x, { b: 230, vis: "fra", alt: "En skjøt" }) }, feil: f.map(y => ({ f: F.treskjot(y, { b: 230, vis: "fra", alt: "En skjøt" }) })), hint: "Se på formen på endene. Er de rette, skrå, eller griper de i hverandre?", losning: { t: `Det er **${T[x].navn}**.`, f: F.treskjot(x, { b: 330, vis: "sammen" }) } }; };
const sfSteg = stegene(["lodde", "skjote_leire", "spikre", "lime", "skru_tre", "glidelaas"]), sfLag = tegnsel([
  { g: "12345", sp: "Tegn en ting av **to ulike materialer**, for eksempel tre og stoff. Tegn et forstørret bilde av stedet der de møtes, og vis hvordan de festes.", o: { format: "liggende", farger: ["svart", "brun", "blå"] }, sjekk: ["Det er lett å se hvilke to materialer det er", "Festet er tegnet stort nok til å forstås", "Du har skrevet hvorfor du valgte akkurat det festet"], hint: "Tenk på skinn mot tre, tråd mot papp eller stoff mot metall.", los: "Festet er ofte det svakeste stedet. Spør: Kan den tas fra hverandre? Hva skjer når noen drar i den?" }
]);
sjuende({
  id: "kh7-sammenfoye", kap: "Sett sammen og bygg", navn: "Sett sammen riktig", ikon: "🔧", om: "Velg lim, skruer, søm eller lodding etter materialet.",
  forklar: () => [
    { t: "Når ting går i stykker, er det ofte der **to deler møtes**. Derfor velger du festet like nøye som materialet.", f: F.treskjot("finger", { b: 340 }) },
    { t: "Still tre spørsmål: Hvilke materialer er det? Hvor drar kreftene? Skal det kunne tas fra hverandre igjen?" },
    { t: "Trelim trenger rene flater, tynt lag, **press** og tid.", f: F.teknikk("lime", 3) },
    { t: "Skruer kan løsnes. Bor først, så sprekker ikke treet. Omtrent to tredeler av skruen skal sitte i den nederste delen.", f: F.teknikk("skru_tre", 2) },
    { t: "Attersting låser hvert sting. Der noe skal bære, syr du flere rader eller en firkant med kryss.", f: F.mask({ sting: "attersting", sydd: 9 }) },
    { t: "Leire limes med leire: Riss begge flatene, stryk på slikker, og trykk sammen. Delene må være like fuktige.", f: F.teknikk("skjote_leire", 1) },
    { t: "**Lag selv:** Lag en liten eske eller holder av **to ulike materialer**, for eksempel tre og skinn. Prøv to måter å feste på på restbiter først. Bruk tre skoletimer. Maskiner bruker du der du har fått opplæring og læreren sier ja. Du har lyktes når festet tåler at du løfter esken etter den ene delen, og når du kan forklare **hvorfor** du valgte det." }
  ],
  oppgave: blanding(["GGgqqqpdkmbL", "GgFqqqpdkmrbL", "GFfqqqperdkmL", "GFfqqqqperkbmL", "FfGqqqqperkmL"], { G: sfMetode.s, g: flett([sfMetode], "v"), F: sfFeil.s, f: sfFeil.v, q: spm(sfQ), p: sanne(sfP, "Tenk på ting du har festet selv."), d: sfSteg.b, b: sfSteg.n, k: sfSkjot, m: sfMask, e: sfRegn, r: sfRek, L: sfLag }),
  rask: raskAv(`
Holder mens limet tørker # tvinge
Leire og vann # slikker
Kan skrus ut igjen # skrue
Sterkt håndsting # attersting
Lager hull i skinn # syl
Loddetinn uten bly # blyfritt
Tunge i et hull # tapp
Skrå kutt på 45 grader # gjæring
Limflaten skal være # ren
Vern når tråd klippes # briller
Lim til tre # trelim
Prøv først på en # restbit
`)
});

/* ---------- Sy etter mønster ---------- */
// Mønsterdeler til et par enkle plagg, tegnet på stoff. M(o): rotasjon og speiling av en del oppå stoffet
const MDEL = {
  hette: { navn: "en hette", d: "M0 90L0 20Q4 0 30 0Q62 2 66 34L66 90Z", b: 66, h: 90 }, forstykke: { navn: "et forstykke", d: "M0 0H20Q24 14 34 16L50 8V30Q42 36 46 50V100H0Z", b: 50, h: 100 }, erme: { navn: "et erme", d: "M0 26Q14 24 22 8Q34 -4 46 8Q54 24 68 26L58 92H10Z", b: 68, h: 92 }, lomme: { navn: "ei lomme", d: "M0 0H40V34Q20 46 0 34Z", b: 40, h: 42 }, bukse: { navn: "et buksebein", d: "M10 0H46L48 34Q58 40 60 48L46 110H12L4 44Z", b: 60, h: 110 }
};
const sdPil = (x, y, l, v = 0) => `<g transform="translate(${x} ${y})rotate(${v})" stroke="#1d1a2f" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M0 ${-l / 2}V${l / 2}M-5 ${-l / 2 + 7}L0 ${-l / 2}L5 ${-l / 2 + 7}M-5 ${l / 2 - 7}L0 ${l / 2}L5 ${l / 2 - 7}"/></g>`;
const sdStoff = (inn, { b = 300, h = 170, alt, brett } = {}) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${b + 40}px" role="img" aria-label="${alt}"><rect x="8" y="8" width="${b - 16}" height="${h - 16}" fill="#dfeaf4" stroke="#7d95ad" stroke-width="1.5"/>${Array.from({ length: Math.floor((b - 28) / 10) }, (_, i) => `<path d="M${18 + i * 10} 9V${h - 9}" stroke="#b9cbdc" stroke-width=".8"/>`).join("")}<path d="M12 8V${h - 8}M${brett ? b - 8 : b - 12} 8V${h - 8}" stroke="#2f5f93" stroke-width="4"${brett ? "" : ""}/>${inn}</svg>`;
const sdDel = (k, x, y, v = 0, { pil = true, f = "#fbe3b5" } = {}) => { const M = MDEL[k]; return `<g transform="translate(${x} ${y})rotate(${v} ${M.b / 2} ${M.h / 2})"><path d="${M.d}" fill="${f}" stroke="#1d1a2f" stroke-width="2" stroke-linejoin="round"/>${pil ? sdPil(M.b / 2, M.h / 2 + 2, M.h * .5) : ""}</g>`; };
// Merkene på et mønster
const SDM = {
  pil: ["trådretning", "Pilen legges parallelt med jarekanten.", s => sdPil(60, 45, 60)], brett: ["stoffbrett", "Kanten legges på bretten og skal ikke klippes.", s => `<path d="M22 12H104V78H22Z" fill="#fbe3b5" stroke="#1d1a2f" stroke-width="2.200"/><path d="M26 26H48V64H26M34 20L26 26L34 32M34 58L26 64L34 70" stroke="#1d1a2f" stroke-width="2.600" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`],
  hakk: ["passmerke", "Hakkene på to deler skal møtes når du nåler.", s => `<path d="M14 20H50L56 30L62 20H106V72H14Z" fill="#fbe3b5" stroke="#1d1a2f" stroke-width="2.200"/>`], somrom: ["sømrom", "Avstanden mellom sømlinjen og klippekanten.", s => `<path d="M14 16H106V74H14Z" fill="#fbe3b5" stroke="#1d1a2f" stroke-width="2.200"/><path d="M26 28H94V62H26Z" fill="none" stroke="#b3261e" stroke-width="2.200" stroke-dasharray="6 5"/>`],
  innsnitt: ["innsnitt", "En sydd fold som gir plagget form etter kroppen.", s => `<path d="M14 14H106V76H14Z" fill="#fbe3b5" stroke="#1d1a2f" stroke-width="2.200"/><path d="M46 14L60 56L74 14" fill="none" stroke="#1d1a2f" stroke-width="2.200" stroke-dasharray="6 5"/>`], knapp: ["knapphull", "Her skal det lages et hull til en knapp.", s => `<path d="M14 14H106V76H14Z" fill="#fbe3b5" stroke="#1d1a2f" stroke-width="2.200"/><path d="M42 45H78M42 38V52M78 38V52" stroke="#1d1a2f" stroke-width="2.600"/>`]
};
const sdTegn = (k, b = 150) => `<svg viewBox="0 0 120 90" class="fig" style="max-width:${b}px" role="img" aria-label="Et tegn på et mønster"><rect width="120" height="90" rx="8" fill="#fffdf6"/>${SDM[k][2]()}</svg>`;
const sdMerke = (n, r) => { const [k, ...f] = r.trekk(Object.keys(SDM), 4), v = n < 3 ? r.hel(0, 1) : r.hel(1, 2);
  if (v === 0) return { type: "valg", sp: `Hvilket tegn på mønsteret betyr **${SDM[k][0]}**?`, svar: { f: sdTegn(k, 130) }, feil: f.map(x => ({ f: sdTegn(x, 130) })), hint: SDM[k][1], losning: { t: `**${stor1(SDM[k][0])}:** ${SDM[k][1]}`, f: sdTegn(k, 170) } };
  if (v === 1) return { type: "valg", sp: "Hva betyr dette tegnet på et mønster?", fig: sdTegn(k, 190), svar: stor1(SDM[k][0]), feil: f.map(x => stor1(SDM[x][0])), hint: SDM[k][1], losning: `**${stor1(SDM[k][0])}:** ${SDM[k][1]}` };
  return { type: "valg", sp: "Hva gjør du når du ser dette på mønsteret?", fig: sdTegn(k, 190), svar: SDGJ[k], feil: f.map(x => SDGJ[x]), hint: `Tegnet betyr ${SDM[k][0]}.`, losning: `Tegnet er **${SDM[k][0]}**. ${SDM[k][1]}` }; };
const SDGJ = { pil: "Måler likt til jarekanten i begge ender av pilen", brett: "Legger kanten på bretten og klipper ikke der", hakk: "Passer på at merkene møtes når jeg nåler", somrom: "Syr på den stiplede linjen, ikke i kanten", innsnitt: "Bretter linjene mot hverandre og syr til spissen", knapp: "Syr tett rundt og klipper opp i midten til slutt" };
// Ligger delen riktig på stoffet?
const sdRetning = (n, r) => { const k = r.av(["erme", "forstykke", "bukse", "hette", "lomme"]), M = MDEL[k], S = v => sdStoff(sdDel(k, 100 - M.b / 2, 68 - M.h / 2, v), { b: 200, h: 136, alt: "En mønsterdel på stoff" }), gale = r.trekk([90, 45, 30, -30, 60, -45], n < 3 ? 2 : 3); return { type: "valg", sp: `Dette er mønsterdelen til **${M.navn}**. De mørkeblå kantene er jarekantene.\n\nHvor ligger delen riktig på stoffet?`, svar: { f: S(n > 3 && r.hel(0, 1) ? 180 : 0) }, feil: gale.map(v => ({ f: S(v) })), hint: "Se på pilen. Den skal gå samme vei som jarekanten.", losning: `Pilen må være **parallell med jarekanten**. Ligger den på skrå, strekker stoffet seg og plagget vrir seg. ${n > 3 ? "I ensfarget stoff kan delen godt snus på hodet. Har stoffet et motiv, må alle delene stå samme vei." : ""}` }; };
const sdQ = lesQ(`
12 # Hva er en **jarekant**? # Den faste kanten langs siden på stoffet # Den blanke siden av stoffet|Tråden i nåla|Et merke du tegner med kritt # Jarekanten rakner ikke, og trådretningen går langs den. # Hvor på stoffet er det tett og fast?
12 # Hva heter dette verktøyet, og hva er det til? # Stoffsaks: bare til stoff # Sprettekniv: til å åpne sømmer|Målebånd: til å måle kroppen|Syl: til å lage hull # Klipper du papir med den, blir den sløv og river i stoffet. # Se på de lange bladene. # verktoy:stoffsaks
12 # Hvorfor legger du mønsteret på papir **før** du klipper i stoffet? # Så du kan rette feil uten å ødelegge stoff # Så stoffet blir varmere|Så saksa blir skarpere|Så fargen ikke går av i vask # Papir er billig og kan tegnes på nytt. # Hva er dyrest å klippe feil i?
123 # Du klipper to ermer. Hvorfor må det ene mønsteret **speilvendes**? # Høyre og venstre erme er hverandres speilbilde # Stoffet er alltid mørkere på den ene siden|Da går det raskere å sy på maskinen|Ellers blir det ene ermet kortere enn det andre # Legger du stoffet dobbelt med rett mot rett, får du begge på én gang. # Legg hendene ved siden av hverandre. Hva ser du?
123 # Hva er riktig å gjøre på en **stoffbrett**? # Legge mønsterkanten på bretten og la den være hel # Klippe langs bretten, så delen kan åpnes|Sy bretten sammen før du klipper ut|Legge mønsteret 5 cm fra bretten # Når du bretter ut, får du en hel, symmetrisk del uten søm i midten. # Hva skjer når du åpner et brettet papirhjerte?
234 # Du syr en pose der bunnen skal være rund. Hvorfor klipper du **små hakk** i sømrommet etterpå? # Så kanten kan ligge flatt rundt svingen # Så tråden får luft og tørker raskt|Så posen blir litt lettere å bære|Så sømmen kan rives opp igjen i vask # Klipp nesten inn til sømmen, men aldri gjennom den. # Hva skjer med en rett kant som skal ligge i en bue?
234 # Plagget skal ha **strekk**. Hvilken nål og hvilket sting velger du? # Stretchnål og sikksakk, som kan gi etter # Vanlig nål og korte, rette sting|Tykk nål og tråkling|Ingen nål, bare stofflim # Stretchnåla skyver trådene til side, og sikksakken kan strekke seg med stoffet. # Hva må sømmen kunne gjøre når du drar på deg plagget?
234 # Hva er en **prøvemodell** i billig stoff? # En utgave du syr for å sjekke at det passer # En dukke som viser fram klær i butikken|Et bilde av hvordan plagget skal bli|En liten lapp du klipper av når du er ferdig # Du kan bruke et gammelt laken. Feilene retter du på mønsteret, før du klipper i det fine stoffet. # Når er det billigst å finne feil?
234 # Stoffet har **trær som alle vokser én vei**. Hva må du passe på? # At alle delene ligger med toppen samme vei # At du klipper bort alle trærne først|At delene ligger så tett at de går over hverandre|At halvparten av delene snus for å spare stoff # Snur du én del, står trærne på hodet der. Slikt stoff krever litt ekstra. # Hva skjer med motivet når du snur en del?
234 # Du tegner mønsteret med et **digitalt tegneprogram**. Hva er en stor fordel? # Du kan endre målene og skrive ut på nytt på et øyeblikk # Programmet syr plagget for deg etterpå|Da trenger du ikke å måle kroppen lenger|Stoffet blir billigere når det er digitalt # Kontroller utskriften: Tegn en rute på 5 cm · 5 cm i hjørnet, og mål den på papiret. # Hva er tungvint med papir når noe skal endres?
345 # Utskriften av mønsteret har en kontrollrute som skal være 5 cm. Du måler **4,5 cm**. Hva har skjedd? # Skriveren har krympet arket til 90 % # Linjalen er for lang|Stoffet har krympet i vask|Mønsteret er blitt større enn det skulle # 4,5 : 5 = 0,9. Velg «100 %» eller «faktisk størrelse», og skriv ut på nytt. # Er ruta blitt større eller mindre?
345 # Kroppsmålet er 80 cm rundt hoften. Mønsteret til et skjørt er **86 cm**. Hvorfor er det større? # Du må ha plass til å bevege deg og sette deg # Mønsteret er feil og må gjøres 6 cm mindre|Stoffet krymper alltid 6 cm i vasken|De 6 cm er sømrommet på alle delene # Det heter bevegelsesvidde. Elastiske stoffer trenger mindre av den. # Hva skjer når du setter deg i et trangt skjørt?
345 # To elever vasker bomullsstoffet **før** de klipper. Hvorfor er det lurt? # Stoffet kan krympe, og da skjer det før plagget er sydd # Da blir stoffet dobbelt så bredt og rekker lenger|Da forsvinner jarekanten, og den trenger vi ikke|Da blir trådene stive, så de er lettere å klippe # Sømmene blir fine, og plagget passer også etter første vask. # Hva kan skje med bomull i varmt vann?
345 # Du har **1,4 m bredt** stoff og skal ha to deler på 60 cm bredde ved siden av hverandre. Hvorfor er det bedre enn å legge dem over hverandre? # Det går med omtrent halvparten så mye lengde # Det gir dobbelt så mye rest|Da kan du hoppe over sømrommet|Da trenger du ikke tenke på trådretning # 60 + 60 = 120 cm, og det får plass på 140 cm. Tegn alltid et kart over delene før du klipper. # Hvor mye stoff brukes nedover?
45 # Et plagg vrir seg rundt kroppen etter at det er sydd. Sømmene er rette, og målene stemmer. Hva er det sannsynligste? # Delene lå skjevt på trådretningen da de ble klippet # Knappene er for tunge|Tråden hadde en annen farge|Plagget er presset for mye # Stoffet prøver å henge i trådretningen, og drar plagget med seg. # Hva kan være galt før du begynte å sy?
45 # Du vil lage mindre avfall av stoff når klassen syr **20 like poser**. Hva hjelper mest? # Å lage mønsterdeler som passer kant i kant # Å klippe hver pose helt for seg selv|Å velge et stoff med store blomster på|Å gi alle posene runde hjørner og buer # Noen designere lager plagg uten rester i det hele tatt. Det heter på engelsk «zero waste». # Hva slags former dekker en flate uten hull?
`);
const sdP = lesP(`
12345 # Trådretningen går langs jarekanten # Trådretningen er det samme som sømmen
123 # Du klipper stoff med stoffsaks # Du klipper papir med stoffsaksa når den er skarp
123 # Mål to ganger, og klipp én gang # Klipp først, og mål etterpå
2345 # Sømrommet må legges til hvis det ikke er med i mønsteret # Sømrommet er alltid ferdig tegnet på alle mønstre
2345 # Passmerker viser hvor delene skal møtes # Passmerker er pynt på mønsteret
2345 # Vevd stoff strekker seg mest på skrå # Vevd stoff strekker seg mest langs jarekanten
2345 # Du bør presse sømmen før du syr neste # Pressing er bare nødvendig når alt er ferdig
345 # En kontrollrute viser om utskriften har riktig størrelse # Alle skrivere skriver ut i riktig størrelse
345 # Bevegelsesvidde gjør plagget godt å ha på # Et plagg skal være nøyaktig like stort som kroppen
`);
const sdBegr = begreper(`
jarekant # den faste langsiden på stoffet # 12345
trådretning # retningen til trådene på langs # 12345
sømrom # stoffet mellom sømmen og kanten # 12345
stoffbrett # der stoffet er brettet dobbelt # 1234
passmerke # hakk som skal møte et annet hakk # 2345
innsnitt # sydd fold som gir plagget form # 345
fald # kant som er brettet opp og sydd # 1234
bevegelsesvidde # ekstra plass så du kan røre deg # 45
prøvemodell # utgave i billig stoff for å teste # 345
tråkling # lange, løse sting som skal bort igjen # 12345
renning # trådene på langs i veven # 2345
innslag # trådene på tvers i veven # 2345
`);
const sdDeler = delene("tradretning", `
renning # renning # trådene som går på langs av stoffet # 12345
innslag # innslag # trådene som går på tvers, over og under # 12345
jare # jarekant # den tette kanten som ikke rakner # 12345
retning # trådretning # den veien pilen på mønsteret skal peke # 12345
skraa # på skrå # den veien stoffet strekker seg mest # 12345
`, { om: "stoffet" });
const sdRegn = lista([
  { g: "12", f: (n, r) => { const f = r.av([20, 24, 30, 35, 40]), s = r.av([1, 1.5]); return regnut(`Puta skal bli **${f} cm** bred. Sømrommet er **${tall(s)} cm** på hver side.\n\nHvor bred skal delen klippes?`, f + 2 * s, "cm", "Det er sømrom på begge sider.", `${f} + ${tall(s)} + ${tall(s)} = **${tall(f + 2 * s)} cm**.`, [[f + s, "Husk begge sidene."], [f, "Da blir puta for liten når den er sydd."]]); } },
  { g: "234", f: (n, r) => { const h = r.av([30, 35, 38, 42]), oppe = r.av([4, 5]), ned = 1; return regnut(`En pose skal bli **${h} cm** høy og klippes av ett langt stykke som er brettet i bunnen. Øverst skal hver side ha **${oppe} cm** til kanal for snor.\n\nHvor langt må stykket være?`, 2 * (h + oppe), "cm", "Stykket går ned på den ene siden og opp på den andre.", `Hver side trenger ${h} + ${oppe} = ${h + oppe} cm. To sider: 2 · ${h + oppe} = **${2 * (h + oppe)} cm**. Bunnen er en brett og trenger ingen søm.`, [[h + oppe, "Det er bare den ene siden."], [2 * h, "Husk kanalen øverst på begge sider."]]); } },
  { g: "234", f: (n, r) => { const t = r.av([60, 64, 68, 72, 80]), v = r.av([1.5, 2]); return regnut(`Linningen skal være **${t} cm**. Du vil ha rynker og bruker **${tall(v)}** ganger så mye stoff.\n\nHvor bredt må skjørtestoffet være?`, t * v, "cm", "Gang målet med tallet for rynker.", `${t} · ${tall(v)} = **${tall(t * v)} cm**, pluss sømrom. Tynt stoff tåler mer rynking enn tykt.`); } },
  { g: "345", f: (n, r) => { const p = r.av([5, 6]), m = r.av([[4.5, 90], [4, 80], [4.75, 95], [4.8, 96]]); return regnut(`Kontrollruta skal være **5 cm**, men måler **${tall(m[0])} cm** på utskriften.\n\nHvor mange prosent av riktig størrelse er utskriften?`, m[1], "%", "Del det du målte, på det det skulle vært, og gang med 100.", `${tall(m[0])} : 5 = ${tall(m[0] / 5)}, altså **${m[1]} %**. Skriv ut på nytt i 100 %.`); } },
  { g: "45", f: (n, r) => { const d = r.av([[46, 3], [45, 3], [65, 2], [35, 4]]), h = r.av([40, 45, 60]), rad = r.av([4, 5, 6]), ant = d[1] * rad - r.hel(0, 1); return regnut(`Stoffet er **140 cm** bredt. Dere skal klippe **${ant}** deler som er **${d[0]} cm** brede og **${h} cm** høye. Alle skal ligge i trådretningen.\n\nHvor mange centimeter stoff må dere kjøpe?`, rad * h, "cm", `Hvor mange deler får plass ved siden av hverandre på 140 cm?`, `På bredden er det plass til **${d[1]}** (${d[1]} · ${d[0]} = ${d[1] * d[0]} cm). ${ant} deler trenger **${rad}** rader. ${rad} · ${h} = **${rad * h} cm**.`, [[ant * h, "Da ligger alle delene under hverandre."]]); } }
]);
const sdSteg = stegene(["fald", "glidelaas", "somrom"]), sdRek = rekkene(`
12 # Du skal sy en pute etter mønster. Hva er rekkefølgen? # Tegn mønsteret på papir|Nål det på stoffet|Klipp ut delene|Sy rett mot rett|Vreng og press # Hva kommer før saksen? # Mønster, nåler, saks, søm og press.
234 # Du skal lage ditt eget mønster til shorts. Hva er rekkefølgen? # Mål kroppen, eller en shorts som passer|Tegn delene på papir med sømrom|Sy en prøve av et gammelt laken|Rett mønsteret|Klipp i det fine stoffet # Når skal feilene oppdages? # Prøvemodellen kommer før det fine stoffet.
345 # Du skal lage mønsteret i et digitalt tegneprogram. Hva er rekkefølgen? # Tegn delen med riktige mål|Legg til en kontrollrute på 5 cm|Skriv ut i 100 %|Mål kontrollruta med linjal|Teip arkene sammen og klipp ut # Når må du oppdage feil størrelse? # Mål ruta før du teiper og klipper.
345 # Du skal klippe ut delene til et plagg. Hva er rekkefølgen? # Vask og stryk stoffet|Legg det dobbelt med rett mot rett|Mål fra pilen til jarekanten i begge ender|Nål delene fast|Klipp med lange, rolige klipp # Hva kan forandre størrelsen på stoffet? # Vask først, for stoffet kan krympe.
`);
const sdLag = tegnsel([
  { g: "12345", sp: "Tegn **mønsterdelene** til en gymbag. Sett på mål i cm, pil for trådretning, og stiplet linje for sømmen.", o: { format: "liggende", farger: ["svart", "rød", "blå"] }, sjekk: ["Alle delene du trenger, er tegnet én gang, med antall", "Hver del har pil for trådretning", "Sømrommet er tegnet og har et mål"], hint: "Tenk deg bagen åpnet og brettet flat. Hvilke former er den laget av?", los: { t: "En pose av ett stykke trenger bare én del, brettet i bunnen. En snor øverst går i en kanal. Slik legger du delen:", f: sdStoff(sdDel("bukse", 30, 28) + sdDel("lomme", 130, 40) + sdDel("lomme", 200, 40), { alt: "Mønsterdeler på stoff, alle med pilen langs jarekanten" }) } }
]);
sjuende({
  id: "kh7-monsterdeler", kap: "Sett sammen og bygg", navn: "Sy etter mønster", ikon: "✂️", om: "Les tegnene, legg delene riktig og regn ut stoffet.",
  forklar: () => [
    { t: "Et mønster er en **bruksanvisning på papir**. Delene er flate, men blir til noe rundt når de sys sammen.", f: sdStoff(sdDel("forstykke", 26, 34) + sdDel("erme", 104, 34) + sdDel("hette", 200, 36), { alt: "Tre mønsterdeler ligger på et stoff med pilene langs jarekanten" }) },
    { t: "Vevd stoff har tråder på langs og på tvers. **Pilen** på mønsteret skal ligge parallelt med jarekanten. Mål fra pilen til kanten i begge ender.", f: F.bilde("tradretning", { navn: true }) },
    { t: "Tegnene sier hva du skal gjøre. Dette betyr at kanten legges på en **stoffbrett** og ikke klippes.", f: sdTegn("brett", 190) },
    { t: "Hakkene kalles **passmerker**. Legg rett mot rett, og la hakkene møtes før du nåler.", f: sdTegn("hakk", 190) },
    { t: "Er ikke **sømrommet** tegnet inn, må du legge det til. Vanlig er 1 til 1,5 cm. Skal puta bli 30 cm bred, klipper du 32 cm med 1 cm på hver side.", f: F.teknikk("somrom", 2) },
    { t: "Tegner du mønsteret digitalt, legger du inn en **kontrollrute** på 5 cm · 5 cm. Mål den på utskriften før du klipper." },
    { t: "**Lag selv:** Lag mønster til en gymbag eller et penal, på papir eller i et tegneprogram. Sy det i restestoff. Bruk fire skoletimer. Symaskinen bruker du når du har fått opplæring. Du har lyktes når **en annen** kan legge delene riktig på stoffet uten å spørre deg." }
  ],
  oppgave: blanding(["MMTTtgqqqpbeL", "MMTtgqqqpberL", "MTsqqqqpeerdnL", "MTjqqqqpoeerdL", "MTjqqqqpoeerdL"], { M: sdMerke, T: sdRetning, t: sdDeler.t, g: sdDeler.g, s: sdDeler.s, j: sdDeler.j, q: spm(sdQ), p: sanne(sdP, "Tenk deg at du står med stoffet foran deg."), b: sdBegr.p, o: sdBegr.o, e: sdRegn, r: sdRek, d: sdSteg.b, n: sdSteg.n, L: sdLag }),
  rask: raskAv(`
Kant som ikke rakner # jarekant
Tråder på langs # renning
Tråder på tvers # innslag
Stoff utenfor sømmen # sømrom
Hakk som skal møtes # passmerke
Brettet og sydd kant # fald
Åpner feil søm # sprettekniv
Løse, lange sting # tråkling
Strekker seg mest # på skrå
Nål til strikket stoff # stretchnål
Kjole i gammelt laken # prøvemodell
Ekstra plass i plagget # bevegelsesvidde
`)
});

/* ---------- Bygg så det bærer ---------- */
const kbArk = (inn, alt, { b = 300, h = 190, maks = 330, gulv = true } = {}) => `<svg viewBox="0 0 ${b} ${h}" class="fig" style="max-width:${maks}px" role="img" aria-label="${alt}"><rect width="${b}" height="${h}" rx="8" fill="#fffdf6"/>${gulv ? `<path d="M0 ${h - 18}H${b}V${h - 8}Q${b} ${h} ${b - 8} ${h}H8Q0 ${h} 0 ${h - 8}Z" fill="#d9e4c8"/><path d="M0 ${h - 18}H${b}" stroke="#7a8b5c" stroke-width="2"/>` : ""}${inn}</svg>`;
const kbB = (x1, y1, x2, y2, lys, w = 10) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#5f3d1c" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${lys ? "#f0b32f" : "#d9a765"}" stroke-width="${w}" stroke-linecap="round"/>`;
const kbT = (x1, y1, x2, y2, lys) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${lys ? "#8a5a00" : "#4d5670"}" stroke-width="${lys ? 7 : 3.2}" stroke-linecap="round"/>${lys ? `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#f0b32f" stroke-width="4" stroke-linecap="round"/>` : ""}`;
const kbVekt = (x, y, l = 26) => `<path d="M${x} ${y - l}V${y - 4}M${x - 6} ${y - 11}L${x} ${y - 3}L${x + 6} ${y - 11}" stroke="#1d1a2f" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// Delen som lyser gult: er det trykk eller strekk i den?
const KRAFT = {
  sperre: ["Taket veier ned. Hva er det i den **skrå** bjelken?", "Trykk", "Taket skyver bjelken nedover og ut mot veggen.", () => kbArk(kbB(70, 118, 70, 172) + kbB(230, 118, 230, 172) + kbB(62, 112, 238, 112) + kbB(150, 42, 238, 112) + kbB(62, 112, 150, 42, 1) + kbVekt(106, 70), "Et hustak med to skrå bjelker og en vannrett bjelke mellom dem. Den ene skrå bjelken er gul"), "12345"],
  hanebjelke: ["Taket vil skyve veggene ut. Hva er det i den **vannrette** bjelken?", "Strekk", "De skrå bjelkene vil gli fra hverandre nederst. Den vannrette holder dem igjen.", () => kbArk(kbB(70, 118, 70, 172) + kbB(230, 118, 230, 172) + kbB(62, 112, 150, 42) + kbB(150, 42, 238, 112) + kbB(62, 112, 238, 112, 1) + kbVekt(106, 70) + kbVekt(194, 70), "Et hustak med to skrå bjelker og en vannrett bjelke mellom dem. Den vannrette er gul"), "2345"],
  soyle: ["Hva er det i **stolpen** under taket?", "Trykk", "Taket hviler på stolpen, og bakken skyver imot.", () => kbArk(kbB(60, 70, 240, 70) + kbB(80, 78, 80, 172, 1) + kbB(220, 78, 220, 172) + kbVekt(120, 62) + kbVekt(180, 62), "Et enkelt skur med to stolper. Den ene er gul"), "1234"],
  konsoll: ["Hylla har en skråstøtte **under**. Hva er det i den?", "Trykk", "Hylla vil ned, og støtten skyver imot fra veggen.", () => kbArk(`<rect x="40" y="10" width="22" height="162" fill="#cfd6df" stroke="#7d8794" stroke-width="2"/>` + kbB(66, 70, 220, 70) + kbB(68, 140, 170, 76, 1) + kbVekt(200, 62), "En hylle festet til en vegg med en skrå støtte under. Støtten er gul"), "12345"],
  skilt: ["Skiltet henger i en bom med en **stang over**. Hva er det i stanga?", "Strekk", "Bommen vil falle ned, og stanga drar den opp mot veggen.", () => kbArk(`<rect x="40" y="10" width="22" height="162" fill="#cfd6df" stroke="#7d8794" stroke-width="2"/>` + kbB(66, 96, 210, 96) + kbT(64, 34, 196, 92, 1) + `<path d="M150 104V116M196 104V116" stroke="#4d5670" stroke-width="3"/><rect x="136" y="116" width="76" height="34" rx="5" fill="#3f6fb5" stroke="#24426f" stroke-width="2"/>`, "Et skilt som henger i en bom ut fra en vegg. En stang går fra veggen og ned til enden av bommen. Stanga er gul"), "2345"],
  bardun: ["Hva er det i **bardunen** til teltet?", "Strekk", "Bardunen drar i toppen av stanga, så den ikke velter.", () => kbArk(`<path d="M150 40L80 172H220Z" fill="#c8553d" stroke="#7d2f1e" stroke-width="2"/><path d="M150 40V172L128 172Z" fill="#a63f2a"/>` + kbB(150, 34, 150, 172, 0, 5) + kbT(150, 36, 40, 170) + kbT(150, 36, 262, 170, 1), "Et telt med stang i midten og en snor til hver side. Den ene snora er gul"), "1234"],
  huske: ["Hva er det i **kjettingen** på husken?", "Strekk", "Den som husker, drar nedover. En kjetting kan bare ta imot strekk.", () => kbArk(kbB(60, 36, 240, 36) + kbB(66, 40, 44, 172) + kbB(234, 40, 256, 172) + kbT(130, 42, 130, 132, 1) + kbT(172, 42, 172, 132) + `<rect x="120" y="130" width="62" height="9" rx="3" fill="#4d5670"/>` + kbVekt(151, 126), "En huske med to kjettinger. Den ene er gul"), "123"],
  krakk: ["Beina på krakken vil skli ut. Hva er det i lista **mellom** dem?", "Strekk", "Beina skyver utover når noen setter seg. Lista holder dem sammen.", () => kbArk(kbB(80, 62, 220, 62, 0, 12) + kbB(100, 70, 62, 172) + kbB(200, 70, 238, 172) + kbB(78, 130, 222, 130, 1, 8) + kbVekt(150, 52), "En krakk med to skrå bein og en list mellom dem. Lista er gul"), "345"]
};
const kbKraft = (n, r) => { const k = r.av(Object.keys(KRAFT).filter(x => KRAFT[x][4].includes(n))), [sp, svar, h, f] = KRAFT[k]; return { type: "valg", sp: `Se på den gule delen.\n\n${sp}`, fig: f(), valg: ["Trykk", "Strekk"], svar, hint: "Tenk deg at delen er byttet ut med et tau. Holder det fortsatt? Da er det strekk.", losning: `**${svar}.** ${h}` }; };
// Klossestabler: står de, eller velter de? s: hvor langt toppen er forskjøvet, w: bredde, h: høyde
const kbTarn = (w, h, s, { merk, b = 150 } = {}) => { const x = 75 - w / 2 - s / 2, y = 132, cx = x + w / 2 + s / 2, cy = y - h / 2, R = 5; let u = ""; for (let i = 0; i < R; i++) { const t = i / R, a = x + s * i / (R - 1); u += `<rect x="${a.toFixed(1)}" y="${(y - h * (i + 1) / R).toFixed(1)}" width="${w}" height="${(h / R).toFixed(1)}" fill="${i % 2 ? "#d9a765" : "#efc88c"}" stroke="#5f3d1c" stroke-width="1.800"/>`; } return `<svg viewBox="0 0 150 150" class="fig" style="max-width:${b}px" role="img" aria-label="En stabel av fem klosser"><rect width="150" height="150" rx="8" fill="#fffdf6"/><path d="M0 132H150V142Q150 150 142 150H8Q0 150 0 142Z" fill="#d9e4c8"/><path d="M0 132H150" stroke="#7a8b5c" stroke-width="2"/>${u}${merk ? `<path d="M${cx} ${cy}V140" stroke="#b3261e" stroke-width="2.600" stroke-dasharray="5 4"/><circle cx="${cx}" cy="${cy}" r="5" fill="#b3261e" stroke="#fff" stroke-width="1.500"/>` : ""}</svg>`; };
const kbStabel = (n, r) => { const w = () => r.av([32, 38, 44]), h = () => r.av([70, 85, 100, 115]), sta = () => { const a = w(); return [a, h(), Math.round(a * r.av(n < 3 ? [0, .2, .35] : [.3, .5, .65])) * r.av([-1, 1]) || 0]; }, fall = () => { const a = w(); return [a, h(), Math.round(a * r.av(n < 3 ? [1.7, 1.9] : [1.35, 1.5])) * r.av([-1, 1])]; }, velt = r.av([0, 1]), ja = velt ? fall() : sta(), nei = Array.from({ length: 2 + (n > 2) }, velt ? sta : fall), sm = x => x.join() + "", ny = [ja]; for (const x of nei) { let y = x, i = 0; while (ny.some(z => sm(z) === sm(y)) && i++ < 30) y = velt ? sta() : fall(); if (!ny.some(z => sm(z) === sm(y))) ny.push(y); } return { type: "valg", sp: velt ? "Klossene ligger løst oppå hverandre, og alle er like tunge.\n\nHvilken stabel **velter**?" : "Klossene ligger løst oppå hverandre, og alle er like tunge.\n\nHvilken stabel blir **stående**?", svar: { f: kbTarn(...ja) }, feil: ny.slice(1).map(x => ({ f: kbTarn(...x) })), hint: "Finn midten av hele stabelen, og tenk deg en strek rett ned. Treffer den den nederste klossen?", losning: { t: velt ? "Streken fra tyngdepunktet faller **utenfor** den nederste klossen. Da velter stabelen." : "Streken fra tyngdepunktet faller **innenfor** den nederste klossen. Da står den, selv om den er skjev.", f: kbTarn(...ja, { merk: 1, b: 210 }) } }; };
const kbSort = kurvene(["Trykk", "Strekk"], `
0 # beina på et bord # Bordplaten skyver nedover, og gulvet skyver opp. # 1234
0 # steinene i en bue over en port # Steinene klemmer mot hverandre. # 12345
0 # tårnene på en hengebru # Kablene drar tårnene nedover. # 2345
0 # veggen i første etasje på en blokk # Den bærer alt som er over. # 12345
0 # oversiden av et hyllebord med bøker på # Når bordet bøyer seg, klemmes oversiden sammen. # 345
0 # snøen i en iglo # Kuppelen fører vekten ned mot bakken. # 2345
1 # vaieren som holder en heis # Heisen drar nedover hele tiden. # 12345
1 # duken på en trampoline # Den blir dratt ut mot fjærene når du lander. # 1234
1 # undersiden av et hyllebord med bøker på # Når bordet bøyer seg, dras undersiden fra hverandre. # 345
1 # reimene på en tung ryggsekk # Sekken drar i dem. # 12345
1 # snorene i en persienne # Lamellene henger i dem. # 2345
1 # eikene i et sykkelhjul # Tynne eiker tåler mye strekk, men nesten ikke trykk. Derfor er de strammet på forhånd. # 45
`, { sp: "Er det mest trykk eller strekk?", en: t => `**${stor1(t)}.**\n\nEr det mest trykk eller strekk her?`, alle: k => `Hvor er det mest **${k.toLowerCase()}**?`, hint: "Trykk klemmer sammen. Strekk drar fra hverandre. Et tau tåler bare strekk." });
const kbStiv = kurvene(["Hjelper mye", "Hjelper lite"], `
0 # en skrå list fra hjørne til hjørne på baksiden # To trekanter holder formen. # 1234
0 # en tynn plate skrudd fast over hele ryggen # Platen virker som mange trekanter på en gang. # 12345
0 # å feste den øverst i veggen # Veggen holder den igjen, og den kan ikke vippe over noen. # 12345
0 # små trekanter av tre i hvert hjørne # Jo større de er, jo stivere blir hjørnet. # 2345
0 # to stramme vaiere i kryss # Den ene strammes uansett hvilken vei du dytter. # 345
1 # et ekstra lag maling # Malingen er tynn og myk. # 1234
1 # en skrue til i midten av hver hylle # Hjørnene kan fortsatt dreie. # 2345
1 # tykkere hyller uten noe på skrå # Den blir tyngre, men er fortsatt en firkant. # 345
1 # å sette de tyngste bøkene øverst # Da blir den mer ustø. # 12345
1 # å gjøre den smalere nederst # Smalere fot gjør at den velter lettere. # 1234
`, { sp: "En bokhylle vingler sideveis. Hva hjelper?", en: t => `En bokhylle vingler.\n\n**${stor1(t)}.**\n\nHvor mye hjelper det?`, alle: k => k === "Hjelper mye" ? "En bokhylle vingler. Hva **hjelper mye**?" : "En bokhylle vingler. Hva hjelper **lite eller gjør det verre**?", hint: "Let etter trekanter, plater og bred fot." });
FIG.kbtarn = (w, h, s) => kbTarn(+w, +h, +s, { merk: 1, b: 220 });
const kbQ = lesQ(`
12 # Hva må en konstruksjon tåle, i tillegg til det du setter på den? # Sin egen vekt # Bare fargen du maler den med|Ingenting mer|Hvor pen den er # Store ting er tunge i seg selv. En lang bjelke bruker mye av styrken på å bære seg selv. # Hva veier selve hylla?
12 # Hvorfor står en krakk med **tre bein** alltid støtt på et ujevnt gulv? # Tre punkter kan alltid treffe gulvet samtidig # Tre er et oddetall, og de er sterkest|Den har mindre vekt å bære på|Gulvet blir flatere under den # Med fire bein kan det ene henge i lufta. # Hvor mange bein kan sveve når det er tre?
123 # Den røde streken går rett ned fra tyngdepunktet. Hva skjer med stabelen? # Den velter, for streken treffer utenfor # Den står, for streken er loddrett|Den velter, for klossene er gule|Den står, for alle klossene er like store # Tyngdepunktet må ligge over flaten den står på. # Treffer streken den nederste klossen? # kbtarn:36:100:58
123 # Hva gjør streken fra tyngdepunktet her? # Den treffer innenfor, så stabelen står # Den treffer utenfor, så stabelen står|Den treffer innenfor, så stabelen velter|Den betyr ingenting # Et skjevt tårn kan stå så lenge streken treffer flaten under. # Se på den nederste klossen. # kbtarn:44:100:22
234 # Du skal bygge et tak av papir over en **eske**. Hvorfor er møne bedre enn flatt? # De skrå flatene fører vekten ut til veggene # De skrå flatene gjør papiret dobbelt så tykt|Et flatt tak er forbudt i Norge|Et møne trenger ikke å festes noe sted # Et flatt ark bøyer seg midt på. På et møne blir det trykk i flatene. Men veggene må ikke gli ut. # Hvor blir vekten av på et skrått tak?
234 # En lang hylle henger ned på midten. Hvilken endring hjelper **mest** uten å bruke mer materiale? # Å flytte begge støttene litt inn fra endene # Å flytte støttene helt ut i endene|Å male hylla mørk så det ikke synes|Å sette alle bøkene på midten # Da blir det kortere mellom støttene, og endene som stikker ut, løfter litt på midten. # Hvor er avstanden størst?
234 # To papirsøyler er like høye og laget av like store ark. Den ene er **rund**, den andre **trekantet**. Hvorfor bærer den runde ofte mest? # Kraften fordeles likt rundt hele kanten av røret # Den runde har mer papir enn den andre|Trekanter er alltid svake|Den runde står på et større ark # I en trekantet søyle får hjørnene mest, og sidene buler ut. Trekanter er sterke i **rammer**, ikke i alt. # Hvor bretter papiret seg først?
234 # I en stavkirke står stolpene på liggende stokker over en steinmur. Hva var det **smarteste** med det? # Treet sto tørt og råtnet ikke # Kirken kunne trilles bort om vinteren|Det gjorde at kirken kunne bygges uten verktøy|Steinen varmet opp hele rommet # De eldste kirkene hadde stolper rett i jorda, og de råtnet. 28 stavkirker står fortsatt. # Hva gjør fuktig jord med tre?
345 # En modell i **1 : 10** tåler godt sin egen vekt. Kan dere være sikre på at den ekte benken gjør det? # Nei, vekten vokser raskere enn styrken # Ja, når formen er lik, er alt likt|Nei, for store ting er alltid laget av dårligere tre|Ja, hvis modellen er malt i samme farge # Blir alt 10 ganger så langt, blir vekten 1000 ganger så stor, men tverrsnittet bare 100 ganger så stort. # Hva er 10 · 10, og hva er 10 · 10 · 10?
345 # Klassen vil at en krakk skal tåle **100 kg**, men bygger den for **300 kg**. Hvorfor? # Folk hopper, vipper og setter seg hardt ned # De har regnet feil med to nuller|Da blir krakken lettere å bære|Da trenger de ikke å teste den # Det kalles sikkerhetsfaktor. Her er den 3. # Sitter alle alltid helt stille?
345 # Et fagverk har mange tynne staver. Dere må spare materiale. Hva kan være **vaier** i stedet for tre? # Staver som bare blir strukket # Staver som bare blir klemt|Alle stavene på toppen|Ingen, for vaier er alltid for svakt # En vaier tåler mye strekk, men bøyer seg med en gang den klemmes. # Hva kan et tau ta imot?
345 # Fire grupper testet bruer av like mye materiale. Én bru ga et **knirk ved 6 kg** og knakk ved 9 kg. Hva er lurest å skrive opp? # Begge tallene, og hvor det begynte å gi etter # Bare 9 kg, for det er det beste resultatet|Bare 6 kg, for knirk er det samme som brudd|Ingenting, for brua ble ødelagt # Varselet forteller hvor svakheten er. Da vet dere hva som skal forsterkes. # Hva trenger du for å lage en bedre utgave?
45 # En kuppel av stein kan stå uten lim i fugene. Hva må den ha **nederst** for ikke å gli ut? # Noe som holder igjen utover, som en ring # Et hull i midten, som slipper ut regnet|En tyngre stein helt på toppen|Hjul, så den kan bevege seg med vinden # Kuppelen skyver ut til sidene, som en bue hele veien rundt. En ring av stein, jern eller tykke murer tar imot. # Hvilken vei vil de nederste steinene?
45 # Dere skal henge en tung uro ute i et tynt tre. Vinden er sterk. Hva er det viktigste å tenke på? # Kraften når det svinger, og hvor det faller # At alle delene har samme farge som bladene|At verket er så stort at alle kan se det|At det henger så lavt at folk kan ta på det # Bevegelse gir større krefter enn når noe henger stille. Spør en voksen, og prøv med en sekk sand først. # Er vekten den samme når noe svinger?
`);
const kbP = lesP(`
123 # En trekant holder formen selv om hjørnene kan dreie # En firkant holder formen selv om hjørnene kan dreie
123 # En bred fot gjør noe vanskeligere å velte # Smale ting står støttest
12345 # Vekt må føres hele veien ned til bakken # Vekten forsvinner når noe er sterkt nok
2345 # En bjelke bøyer seg mindre på høykant # En bjelke bøyer seg mindre når den ligger flatt
2345 # Et tau tåler strekk, men ikke trykk # Et tau kan brukes som søyle
2345 # Dobbelt så lang hylle bøyer seg mye mer enn dobbelt så mye # Lengden på hylla betyr ingenting
345 # Et tårn kan være skjevt og likevel stå # Alt som er skjevt, velter
345 # Sikkerhetsfaktor betyr at noe er bygd for mer enn det skal bære # Sikkerhetsfaktor betyr at noe aldri kan ryke
345 # En vaier kan gjøre en ramme stiv når den er strammet i kryss # Én vaier hindrer rammen i å dreie begge veier
`);
const kbBegr = begreper(`
trykk # kraft som klemmer sammen # 12345
strekk # kraft som drar fra hverandre # 12345
fagverk # bærer av mange trekanter # 12345
tyngdepunkt # punktet der vekten er i balanse # 12345
søyle # stolpe som bærer vekt # 1234
spenn # avstanden mellom to støtter # 12345
skråstiver # del på skrå som stiver av # 2345
kuppel # bue som går hele veien rundt # 2345
utkraging # del som stikker ut uten støtte ytterst # 345
egenvekt # vekten av selve konstruksjonen # 345
sikkerhetsfaktor # hvor mange ganger mer den tåler # 45
bardun # tau som holder noe oppreist # 2345
`);
const kbRegn = lista([
  { g: "123", f: (n, r) => { const b = r.av([4, 5, 6, 8]), v = r.av([6, 8, 9, 12]); return regnut(`Hylla har plass til **${b * 5}** bøker, og hver bok veier omtrent **${tall(v / 10)} kg**.\n\nHvor mange kilo må hylla tåle når den er full?`, b * 5 * v / 10, "kg", "Gang antallet med vekten.", `${b * 5} · ${tall(v / 10)} = **${tall(b * 5 * v / 10)} kg**, pluss vekten av hylla selv.`); } },
  { g: "234", f: (n, r) => { const [a, b] = r.av([[25, 2000], [40, 3200], [20, 1800], [30, 2700], [50, 4500]]); return regnut(`En papirbru veier **${a} g** og bærer **${tall(b)} g** før den gir etter.\n\nHvor mange ganger sin egen vekt bærer den?`, b / a, "ganger", "Del det den bærer, på det den veier.", `${tall(b)} : ${a} = **${b / a} ganger**. Med dette tallet kan dere sammenligne en liten og en stor bru.`); } },
  { g: "345", f: (n, r) => { const m = r.av([30, 40, 50, 60]), p = r.av([2, 3]), s = r.av([3, 4]); return regnut(`En benk er til **${p}** personer på opptil **${m} kg** hver. Dere bygger med sikkerhetsfaktor **${s}**.\n\nHvor mange kilo skal benken tåle i testen?`, m * p * s, "kg", "Finn først den vanlige vekten.", `${p} · ${m} = ${p * m} kg. Med faktor ${s}: ${s} · ${p * m} = **${m * p * s} kg**. Test med sandsekker, aldri med en person.`, [[m * p, "Det er vekten uten sikkerhet."]]); } },
  { g: "345", f: (n, r) => { const A = r.av([[30, 2100, 20, 1800], [40, 2400, 25, 2000], [60, 4200, 35, 2800]]), a = A[1] / A[0], b = A[3] / A[2]; return { type: "valg", sp: `To bruer er testet.\n\n**Bru A** veier ${A[0]} g og bar ${tall(A[1])} g.\n**Bru B** veier ${A[2]} g og bar ${tall(A[3])} g.\n\nHva stemmer?`, svar: "B bar mest for hvert gram materiale", feil: ["A bar mest for hvert gram materiale", "B bar flest gram i alt", "De er like gode på alle måter"], hint: "Del det brua bar, på det den veide.", losning: `A: ${tall(A[1])} : ${A[0]} = ${a}. B: ${tall(A[3])} : ${A[2]} = ${b}. **B** bruker materialet best, selv om A bar mest i alt.` }; } },
  { g: "45", f: (n, r) => { const k = r.av([2, 3, 4, 5]); return regnut(`Dere har en modell av en skulptur på 200 g. Den ekte skal være **${k} ganger** så høy, bred og dyp, av samme materiale.\n\nHvor mange gram veier den?`, 200 * k ** 3, "g", `Vekten følger alle tre retningene: ${k} · ${k} · ${k}.`, `${k} · ${k} · ${k} = ${k ** 3}. 200 · ${k ** 3} = **${tall(200 * k ** 3)} g**, altså ${tall(200 * k ** 3 / 1000)} kg. Derfor må store ting ha kraftigere bein enn små.`, [[200 * k, "Den blir større i tre retninger, ikke bare én."], [200 * k * k, "Husk alle tre retningene."]]); } }
]);
const kbSim = (n, r) => { const v = r.hel(0, n < 3 ? 1 : 2);
  if (v === 0) { const k = r.av([7, 8, 9, 10]), hard = n > 2; return { type: "sim", sim: "fagverk", sp: hard ? `Noen dytter i rammen med kraft **${k}**. Velg den rammen som blir **minst** skjev.` : `Noen dytter i rammen med kraft **${k}**. Velg en ramme som ikke blir skjev mer enn 1 cm.`, start: { form: "uten", kraft: k }, vis: ["form"], avlesning: true, maal: { skjevhet: hard ? [0, k * .06 + .05] : [0, 1] }, riktige: { form: "kryss" }, hint: "Let etter trekanter.", losning: "Firkanten dreier i hjørnene. En skråstang deler den i to trekanter, og krysset tar imot dytt fra begge sider." }; }
  if (v === 1) { const F0 = [["flat", "Flatt ark", 0], ["kant", "Kanter opp", 40], ["bue", "Bue", 60], ["brettet", "Trekkspill", 180], ["ror", "Rør", 260]], g = r.av([50, 90, 120, 150, 200, 230]), ok = F0.filter(x => x[2] >= g), ja = r.av(ok), nei = F0.filter(x => x[2] < g).slice(-3), min = ok[0]; return { type: "valg", sp: n > 2 ? `Prøv formene i modellen, og endre antall klosser.\n\nHva er den **svakeste** formen som likevel bærer **${g} g**?` : `Det skal ligge **${g} g** på papiret. Prøv formene i modellen.\n\nHvilken av disse holder?`, fig: F.sim("papirprofil", { form: "flat", last: g / 10 }), svar: n > 2 ? min[1] : ja[1], feil: n > 2 ? r.trekk(F0.filter(x => x !== min), 3).map(x => x[1]) : nei.map(x => x[1]), hint: "Når tallene er for store for formen, står det at papiret gir etter.", losning: `I modellen bærer ${og(F0.slice(1).map(x => `${x[1].toLowerCase()} ${x[2]} g`))}. Papiret er like tykt hele tiden. Det er **formen** som gir styrke.` }; }
  const vk = r.av(["nede", "midt", "oppe"]), vind = r.av([9, 11, 13]), fall = f => SIM.taarn.verdi({ fot: f, vekt: vk, vind }).faller; let f = 12; while (f > 2 && !fall(f - 1)) f--; if (fall(f) || f > 10) return kbSim(n, { ...r, hel: () => 0 }); return { type: "sim", sim: "taarn", sp: `Dere skal spare plass. Tårnet er tyngst **${{ nede: "nederst", midt: "midt på", oppe: "øverst" }[vk]}**, og vinden er **${vind} m/s**.\n\nGjør foten så **smal** som mulig, uten at tårnet velter.`, start: { fot: 12, vekt: vk, vind }, vis: ["fot"], maal: { faller: [0, 0], vinkel: [0, SIM.taarn.verdi({ fot: Math.min(12, f + 1), vekt: vk, vind }).vinkel] }, riktige: { fot: f }, hint: "Gjør foten smalere litt om gangen til tårnet velter. Gå så tilbake.", losning: `Det holder med omtrent **${f} cm** i denne modellen. Ligger vekten lavt, kan foten være smalere.` }; };
const kbRek = rekkene(`
12 # Følg vekten av snøen på taket ned til bakken. # Snøen|Taket|Veggene|Grunnmuren|Bakken # Hva ligger øverst? # Vekten går fra det ene til det neste, helt ned til bakken.
234 # Dere skal bygge en krakk av papp som tåler en voksen. Hva er rekkefølgen? # Undersøk hvordan papp bærer best|Lag en liten modell|Bygg i full størrelse|Test med sandsekker|Forsterk der den ga etter # Når skal den tåle et menneske? # Test med sandsekker før noen setter seg.
345 # Dere skal finne ut om skråstivere hjelper. Hva er rekkefølgen? # Lag to like rammer|Sett skråstiver i bare den ene|Dytt like hardt på begge|Mål hvor skjeve de blir|Gjenta tre ganger og sammenlign # Hva må være likt? # Bare én ting er forskjellig, og dere måler flere ganger.
`);
const kbLag = tegnsel([
  { g: "123", sp: "Tegn en **bokhylle** som ikke kan vingle. Farg delene som stiver den av, røde.", o: { format: "staaende", farger: ["svart", "brun", "rød"] }, sjekk: ["Det er minst én trekant eller en hel bakplate", "Foten er bred nok", "Det tyngste står nederst"], hint: "Tegn firkanten først. Hva må til for at den ikke kan dreie?", los: "Skråstiver, kryss eller bakplate gjør den stiv. Fest den øverst i veggen, så den ikke kan vippe." },
  { g: "345", sp: "Tegn en **paviljong** til skolegården som er åpen på alle sider. Bruk rødt der det er trykk, og blått der det er strekk.", o: { format: "liggende", farger: ["svart", "rød", "blå", "brun"] }, sjekk: ["Vi kan følge vekten fra taket til bakken", "Minst to steder er stivet av med trekanter", "Trykk og strekk har fått riktig farge"], hint: "Vinden kommer fra siden. Hva hindrer taket i å skyves bort?", los: "Skrå hjørner mellom stolpe og bjelke er vanlige. Stolper og skråstivere har trykk, og en stram vaier har strekk." }
]);
sjuende({
  id: "kh7-baere", kap: "Sett sammen og bygg", navn: "Bygg så det bærer", ikon: "🏗️", om: "Finn trykk og strekk, og bygg noe som ikke velter eller vingler.",
  forklar: () => [
    { t: "Alt som bygges, må føre **vekten helt ned til bakken**. Er det et svakt ledd på veien, er det der det ryker.", f: KRAFT.soyle[3]() },
    { t: "**Trykk** klemmer sammen. Taket skyver ned i den gule bjelken, så den blir klemt.", f: KRAFT.sperre[3]() },
    { t: "**Strekk** drar fra hverandre. Den gule bjelken holder igjen, så taket ikke skyver veggene ut. Kunne et tau gjort jobben? Da er det strekk.", f: KRAFT.hanebjelke[3]() },
    { t: "Den røde prikken er **tyngdepunktet**. Treffer streken innenfor foten, står tårnet, også når det er skjevt.", f: kol(kbTarn(44, 100, 22, { merk: 1 }), kbTarn(36, 100, 58, { merk: 1 })) },
    { t: "En firkant kan skyves skjev. En skråstiver eller et kryss lager **trekanter**, og da holder rammen formen.", f: F.sim("fagverk", { vis: ["form"] }) },
    { t: "Folk hopper og vipper. Derfor bygger vi for mer enn det vanlige. Skal krakken tåle 100 kg og er bygd for 300 kg, er **sikkerhetsfaktoren** 3." },
    { t: "**Lag selv:** Bygg en krakk eller en bru av bare bølgepapp og papirlim, høyst 1 kg. Tegn først hvor det er trykk og strekk. Bruk tre skoletimer. Test med bøker eller sandsekker, og stå ikke under. Du har lyktes når den bærer **ti ganger sin egen vekt**, og du kan vise hvor den ga etter." }
  ],
  oppgave: blanding(["KKTTSqqpbemL", "KKTTSqqqpbemrL", "KTTsVqqqpoemrL", "KTTsVqqqpoeemrL", "KTTsVqqqpoeemL"], { K: kbKraft, T: kbStabel, S: kbSort.s, s: flett([kbSort, kbStiv], "f"), V: kbStiv.s, q: spm(kbQ), p: sanne(kbP, "Prøv det i tankene med papir, bøker og tau."), b: kbBegr.p, o: kbBegr.o, e: kbRegn, m: kbSim, r: kbRek, L: kbLag }),
  rask: raskAv(`
Klemmer sammen # trykk
Drar fra hverandre # strekk
Form som ikke dreier # trekant
Mange trekanter # fagverk
Tåler bare strekk # tau
Avstand mellom støtter # spenn
Bue hele veien rundt # kuppel
Vekten av brua selv # egenvekt
Der vekten er i balanse # tyngdepunkt
Skrå del som stiver av # skråstiver
Stolpe som bærer # søyle
Holder teltet oppe # bardun
`)
});

/* ---------- Fiks den! ---------- */
FIG.rep = (id, v) => F.reparasjon(id, v, { alt: v === "for" ? "En ting som er slitt eller ødelagt" : "Den samme tingen etter reparasjonen" }); FIG.vask = id => F.vaskemerke(id, { b: 120, alt: "Et vaskemerke" });
const raMat = kurvene(["Sy", "Lim", "Skru eller stram", "Overlat til fagfolk"], `
0 # en rift i et sterkt laken av bomull # Legg en lapp under, og sy tett rundt. # 2345
0 # sømmen i en jakkelomme som har gått opp # Attersting følger den gamle linjen. # 12345
0 # reima på gymbagen har løsnet i det ene hjørnet # Sy en firkant med kryss. # 12345
0 # et bamseøre som henger i en tråd # Kastesting rundt kanten holder. # 123
1 # en trebilramme med en ren sprekk # Trelim, tvinge og tid. # 12345
1 # permen på ei bok har løsnet # Tynt lag med boklim, og press under andre bøker. # 1234
1 # en vase til tørkede blomster i tre biter # Rene bruddflater passer sammen. Den skal ikke brukes til mat eller vann. # 2345
2 # håndtaket på skuffen vrir seg # Skruen har løsnet litt. Det tar ett minutt. # 12345
2 # en krakk der beina er festet med bolter, vingler # Stram boltene litt om gangen, i kryss. # 12345
2 # ringeklokka på sykkelen glir rundt på styret # Klemmen må strammes. # 123
3 # ledningen til lampa har en sprekk # Trekk ut støpselet og si fra. Strøm kan være livsfarlig. # 12345
3 # batteriet i telefonen buler ut # Slå den av, ikke stikk i den, og lever den til noen som kan det. # 2345
3 # det lukter svidd av brødristeren # Trekk ut støpselet. Elektriske ting som er varme eller ødelagte, er ikke hobbyprosjekt. # 12345
3 # bremsen på sykkelen virker ikke, og du vet ikke hvorfor # Bremser må virke hver gang. Få hjelp av en som kan det. # 345
`, { sp: "Hva er den beste løsningen?", en: t => `Dette er i veien: **${t}**.\n\nHva er den beste løsningen?`, alle: k => ({ "Sy": "Hva bør **sys**?", "Lim": "Hva bør **limes**?", "Skru eller stram": "Hva kan du **skru eller stramme** selv?", "Overlat til fagfolk": "Hva må du **overlate til fagfolk** eller en voksen som kan det?" })[k], hint: "Er det stoff, en ren sprekk, en løs skrue, eller noe som kan være farlig?" });
const raVurder = kurvene(["Reparer nå", "Gi videre", "Lag noe nytt av det", "Lever til gjenvinning"], `
0 # favorittgenseren har et hull på størrelse med en ert # Jo før du stopper, jo mindre jobb. # 12345
0 # sekken er hel, men glidelåsen henger seg opp # Voks eller såpe på tennene hjelper ofte. # 1234
0 # stolen vingler fordi en skrue mangler # Én skrue, og den er som ny. # 12345
1 # skiene er hele, men du har vokst fra dem # En annen kan bruke dem i vinter. # 12345
1 # du har to like luer og bruker bare den ene # En hel lue er verdt mest som lue. # 1234
1 # spillet er komplett, men ingen hjemme spiller det # Noen andre får glede av det. # 1234
2 # dongeribuksa er utslitt på knærne, men resten av stoffet er sterkt # Beina kan bli til veske eller lapper. # 12345
2 # skjorta har en flekk som ikke går bort, men stoffet er helt # Den kan bli til puter, tøylapper eller stoff å trykke på. # 2345
2 # ullgenseren har krympet i vask og er blitt tykk og tett # Tovet ull rakner ikke og er fin til grytekluter og votter. # 345
3 # sokkene er så tynne at de er hullete overalt, men tørre og rene # De går til tekstilavfallet. Da kan fibrene kanskje brukes igjen. # 12345
3 # panna av aluminium har fått hull # Metall kan smeltes om. For aluminium tar det bare ca. 5 % av energien det tar å lage nytt. # 2345
3 # vekkerklokka er død, og ingen klarer å fikse den # Elektriske ting leveres som eget avfall. # 12345
`, { sp: "Hva er det beste neste steget?", en: t => `**${stor1(t)}.**\n\nHva er det beste neste steget?`, alle: k => `Når er det best å **${{ "Reparer nå": "reparere", "Gi videre": "gi tingen videre", "Lag noe nytt av det": "lage noe nytt av den", "Lever til gjenvinning": "levere til gjenvinning" }[k]}**?`, hint: "Kan den brukes slik den er? Kan den fikses? Er materialet fortsatt godt?" });
const raSpor = (n, r) => { const V = { jakke: ["Slitasje der armen bøyes", "Regnet har løst opp stoffet", "Sola har tæret på ermet", "Jakka er vasket for kaldt"], sokk: ["Gnissing mot skoen", "For kaldt vann i vasken", "Garnet var farget", "Den lå brettet i skuffen"], knapp: ["Tråden er slitt av mye bruk", "Skjorta er strøket for sjelden", "Stoffet er farget på nytt", "Knappen var laget av plast"], krus: ["Det har falt eller fått et støt", "Glasuren var for blank", "Det har stått tomt for lenge", "Det er vasket for hånd"], fjol: ["Kniver og vann over lang tid", "For lite lys på kjøkkenet", "Den har stått tørt i skapet", "Den er brukt til brødskiver"] }, k = r.av(Object.keys(V)), T = F.REPARASJON[k], m = r.hel(0, n < 3 ? 2 : 1);
  if (m === 0) return { type: "valg", sp: "Hva er den mest sannsynlige **årsaken** til skaden?", fig: FIG.rep(k, "for"), svar: V[k][0], feil: V[k].slice(1), hint: "Hvor er skaden, og hva skjer akkurat der når tingen brukes?", losning: { t: `**${V[k][0]}.** Når du vet hvorfor, kan du forsterke det samme stedet. Her er den ${T.hvordan}.`, f: FIG.rep(k, "etter") } };
  const andre = r.trekk(Object.keys(V).filter(x => x !== k), 3);
  if (m === 1) return { type: "valg", sp: "Hva er gjort med denne tingen?", fig: FIG.rep(k, "begge"), svar: stor1(T.hvordan), feil: andre.map(x => stor1(F.REPARASJON[x].hvordan)), hint: "Sammenlign de to bildene. Hva er nytt?", losning: `${T.navn}: **${T.hvordan}**.` };
  return { type: "valg", sp: "Hvilken ting er dette **etter** reparasjonen?", fig: FIG.rep(k, "for"), svar: { f: F.reparasjon(k, "etter", { alt: "En reparert ting" }) }, feil: andre.slice(0, 2 + (n > 3)).map(x => ({ f: F.reparasjon(x, "etter", { alt: "En reparert ting" }) })), hint: "Formen er den samme. Se etter det som er lagt til.", losning: `Den er ${T.hvordan}.` }; };
const raQ = lesQ(`
12 # Hva gjør du **aller først** når noe er i stykker? # Undersøker hva som er galt, og hvorfor # Kaster det med en gang|Tar fram limet|Kjøper et nytt # Finn feilen før du velger verktøy. Ofte er det bare en skrue. # Hva må du vite før du kan fikse det?
12 # Hva betyr **vaskemerket**? # Kan vaskes på 30 grader # Vaskes 30 ganger|Tørkes i 30 minutter|Koster 30 kroner # Riktig vask får klær til å vare lenger. # Hva ligner tegnet på? # vask:vask30
12 # Hvorfor er en **reparasjonskafé** nyttig? # Der hjelper folk hverandre med å fikse ting # Der får du alltid en ny ting gratis|Der lager de mat av gamle ting|Der er det bare voksne som har lov til å være # Du tar med tingen, og en som kan det, viser deg hvordan. Mange steder drives de av frivillige. # Hva sier ordet?
123 # Skjærefjøla er grå og ru. Hva gjør du? # Sliper den langs fibrene og oljer den # Maler den med blank bilmaling|Legger den i bløt i noen dager|Klipper den i to med blikksaks # Bruk en olje som er laget for ting i kontakt med mat. Oljekluten legges i vann eller i en metallboks med lokk. # Er treet ødelagt, eller bare overflaten?
234 # Du lapper kneet på en bukse. Lappen løsner i kantene etter to dager. Hva gjør du annerledes? # Bretter kantene inn og syr tett rundt # Bruker en mindre lapp, så det synes dårligere|Limer lappen på med papirlim|Syr bare de to øverste hjørnene # Lappen skal være minst 2 cm større enn hullet på alle sider. Da sitter sømmen i helt stoff. # Hva skjer med en rå kant når den gnisser?
234 # Glidelåsen på jakka går tregt. Hva prøver du **før** du bytter den? # Å gni et stearinlys på tennene # Å klippe av de nederste tennene|Å dra så hardt du klarer|Å sy den igjen for godt # Voksen gjør at tennene glir. Sjekk også om en tråd har satt seg fast. # Hva får ting til å gli lettere?
234 # En leke har **tynne klips** av plast som holder den sammen, og ingen skruer. Hva skjer ofte når du åpner den? # Klipsene brekker, og den kan ikke lukkes # Den blir sterkere enn før|Batteriene lader seg selv|Skruene faller ut på gulvet # Den er ikke laget for å repareres. Neste gang kan du velge en ting med skruer. # Hvor mye tåler tynn plast?
234 # Hvorfor er det lurt å ta et **bilde** før du skrur en ting fra hverandre? # Da husker du hvor delene skal # Da blir skruene lettere å løsne|Da får du alltid pengene tilbake|Da slipper du å rydde etterpå # Legg også skruene i en skål, i den rekkefølgen du tok dem ut. # Hva er vanskeligst når du skal sette den sammen igjen?
345 # En vaskemaskin blir solgt med **reservedeler i ti år**. Hvorfor betyr det noe? # Da kan én ødelagt del byttes, og maskinen lever videre # Maskinen vil aldri gå i stykker|Maskinen blir billigere å kjøpe ny|Da kan den vaske ti år gamle klær # Uten deler må hele maskinen byttes når noe lite ryker. EU har regler om slikt for flere typer produkter. # Hva skjer når en liten pakning ryker?
345 # En T-skjorte koster **100 kr**, og en skredder tar **150 kr** for å sy den. Hva kan likevel være en god grunn til å reparere? # Du er glad i den og vil bruke den lenge # Skredderen blir lei seg hvis du ikke gjør det|T-skjorta blir dyrere hvis du selger den|Det er forbudt å kjøpe en ny # Pris er én grunn. Bruk, minner og materialer er også grunner. Kan du sy selv, koster det bare tråd. # Er penger det eneste som teller?
345 # Hvorfor velger noen å la lappen **synes** i en kontrastfarge? # Den forteller at tingen er tatt vare på # Den skjuler at det har vært et hull|Rød tråd er den eneste som er sterk|Det er en regel for alle reparasjoner # Synlig reparasjon kan gjøre en vanlig ting til din egen. # Hva sier det om eieren?
345 # Du limer sammen en kopp som er knust. Hvorfor skal du **ikke** drikke av den etterpå? # Limet er vanligvis ikke laget for mat og varme # Drikken blir for søt|Koppen er blitt for lett|Koppen kan bare brukes av den som limte den # Bruk den til blyanter eller en plante i potte i stedet. # Hva skjer med lim i varm drikke?
345 # Ei jakke har fått hull på albuen for **tredje** gang. Hva er smartest? # En stor lapp av et sterkere stoff # Den samme lille lappen en gang til|En tynnere tråd enn sist|Å bruke bare den andre armen # Gjentatt slitasje på samme sted viser at stoffet er for svakt akkurat der. Forsterk før det blir hull neste gang. # Hva sier det at skaden kommer på samme sted?
45 # En skole vil lage en **reparasjonshylle**. Hvilket tall sier mest om den virker? # Hvor mange ting som er i bruk igjen # Hvor mange ting som ligger på hylla|Hvor mange som har gått forbi den|Hvor stor hylla er i kvadratmeter # Målet er at ting blir brukt. En full hylle kan bety at ingen får gjort noe. # Hva er egentlig målet?
45 # «Alt bør repareres, uansett.» Hva er en god innvending? # Noe er farlig, og noe krever mer enn det gir # Ingenting kan egentlig repareres|Reparasjon ødelegger alltid tingen|Nye ting har aldri feil # Elektrisk utstyr med feil kan starte brann. Da er det bedre å levere det enn å ta sjansen. # Finnes det ting du ikke bør prøve deg på?
45 # Du skal lage en stol som skal kunne repareres i **femti år**. Hva tar du med i designet? # Vanlige skruer og deler som kan byttes # Spesialskruer ingen andre har|Alt i ett stykke, så ingenting kan løsne|Så mye lim at den aldri kan åpnes # Vanlige mål gjør at noen kan finne deler, også når du ikke er der. # Hva finnes i butikken om femti år?
`);
const raP = lesP(`
123 # Små skader er lettest å reparere # Det er best å vente til skaden er stor
123 # Finn årsaken før du begynner # Begynn med å lime, så ser du hva som var galt
12345 # En oljeklut skal i en metallboks med lokk eller i vann # En oljeklut kan ligge krøllet i søpla
2345 # Trekk ut støpselet når noe elektrisk er skadet # Teip er nok på en ødelagt ledning
2345 # Vask, stell og riktig oppbevaring gjør at ting varer # Ting varer like lenge uansett hvordan de blir brukt
2345 # Å bruke noe lenger er bedre enn å gjenvinne det tidlig # Å gjenvinne er alltid bedre enn å reparere
345 # Skruer gjør en ting lettere å reparere # Jo mer lim, jo lettere å reparere
345 # Det du lager om, bør bli brukt # Alt som er laget av gamle ting, er bra for miljøet
345 # Noen reparasjoner må gjøres av fagfolk # Med litt øving kan du reparere alt selv
`);
const raDeler = (n, r) => { const V = { blikkboks: "Skarpe kanter må files eller brettes først", jeans: "Stoffet er sterkt og tåler mye vekt", pall: "Treet må pusses, så det ikke blir fliser", glass: "Lys med flamme trenger en voksen", melkekartong: "Kartongen tåler litt regn, men ikke for alltid", tskjorte: "Stoffet er elastisk og strekker seg når nettet er fullt", stige: "Trinnene var laget for å bære vekt", sykkelslange: "Gummien er seig og vanntett", skuff: "Bor hull i bunnen, så vannet kan renne ut", sokk: "Foten blir en munn når hånden er inni", dekk: "Fest og tau må sjekkes av en voksen" }, k = r.av(Object.keys(V)), T = F.OPPSIRKULERT[k], NAER = { blikkboks: ["glass", "skuff"], glass: ["blikkboks", "skuff"], pall: ["stige", "skuff"], stige: ["pall", "skuff"], skuff: ["stige", "pall", "melkekartong"], jeans: ["tskjorte"], tskjorte: ["jeans"], melkekartong: ["skuff", "blikkboks", "glass"], sykkelslange: ["jeans", "dekk"], dekk: ["skuff", "sykkelslange", "stige"] }, f = r.trekk(Object.keys(V).filter(x => x !== k && !(NAER[k] || []).includes(x)), 3);
  if (r.hel(0, 1) || n < 3) return { type: "valg", sp: `Her er noe som skal bli til noe nytt.\n\nHva kan det bli, når du tenker på **materialet og formen**?`, fig: F.oppsirkulert(k, { vis: "fra", alt: "En gammel ting" }), svar: stor1(T.til), feil: f.map(x => stor1(F.OPPSIRKULERT[x].til)), hint: "Hva er tingen laget av, og hvilken form har den alt?", losning: { t: `${T.fra} → **${T.til}**. ${V[k]}.`, f: F.oppsirkulert(k, { vis: "begge", alt: "Den gamle tingen og det den er blitt til" }) } };
  return { type: "valg", sp: "Hva må du tenke på når du lager dette?", fig: F.oppsirkulert(k, { vis: "begge", alt: "En gammel ting og det den er blitt til" }), svar: V[k], feil: f.map(x => V[x]), hint: "Se på materialet, og på hva den nye tingen skal brukes til.", losning: `${T.fra} → **${T.til}**. ${V[k]}.` }; };
const raRegn = lista([
  { g: "12", f: (n, r) => { const [p, a] = r.av([[400, 2], [600, 3], [900, 3], [500, 5], [1000, 4], [750, 5]]), s = p / a; return regnut(`En jakke koster **${p} kr** og varer i **${a} år**.\n\nHvor mye koster den per år?`, s, "kr", "Del prisen på antall år.", `${p} : ${a} = **${s} kr** per år.`); } },
  { g: "234", f: (n, r) => { const [p, rp, m] = r.av([[800, 100, 1], [1200, 300, 1], [600, 150, 1], [800, 200, 2], [600, 200, 2], [1200, 200, 2]]), a = 2; return regnut(`Sko til **${p} kr** er utslitt etter **${a} år**. Med ny såle til **${rp} kr** varer de **${m} år** til.\n\nHvor mye koster skoene per år da?`, (p + rp) / (a + m), "kr", "Legg sammen alle pengene, og del på alle årene.", `${p} + ${rp} = ${p + rp} kr. ${a} + ${m} = ${a + m} år. ${p + rp} : ${a + m} = **${(p + rp) / (a + m)} kr** per år. Uten reparasjon: ${p} : ${a} = ${p / a} kr per år.`, [[p / a, "Det er uten ny såle."]]); } },
  { g: "234", f: (n, r) => { const b = r.av([3, 4, 5, 6]), h = r.av([4, 5, 7]), k = 2, f = 1; return regnut(`Hullet er **${b} cm** bredt. Lappen skal gå **2 cm** utenfor hullet på hver side, og du skal brette inn **1 cm** på hver kant.\n\nHvor bred skal lappen klippes?`, b + 2 * k + 2 * f, "cm", "Tenk på begge sidene, både det som går utenfor og det som brettes.", `${b} + 2 · 2 + 2 · 1 = **${b + 6} cm**.`, [[b + 4, "Husk det som skal brettes inn."], [b + 3, "Det er to sider."]]); } },
  { g: "345", f: (n, r) => { const [t, k, u] = r.av([[40, 26, 6], [50, 31, 9], [60, 42, 9], [80, 52, 12]]), rest = t - k - u; return regnut(`På en reparasjonskveld kom det **${t}** ting. **${k}** ble fikset med en gang, og **${u}** trengte deler. Resten kunne ikke repareres.\n\nHvor mange prosent ble fikset med en gang?`, Math.round(k / t * 100), "%", `Regn ut ${k} : ${t}, og gang med 100.`, `${k} : ${t} = ${tall(k / t)}, altså **${Math.round(k / t * 100)} %**. ${rest} ting kunne ikke repareres. Tallene er laget for oppgaven.`, [[k, "Det er antallet, ikke prosenten."]]); } },
  { g: "45", f: (n, r) => { const [ny, ar, rp, eks] = r.av([[900, 3, 150, 2], [1500, 5, 300, 3], [600, 2, 100, 1]]), a = Math.round(ny / ar), b = rp / eks; return regnut(`En ny sykkeldel koster **${ny} kr** og varer i **${ar} år**. Å reparere den gamle koster **${rp} kr**, og da varer den **${eks} år** til.\n\nHvor mange kroner sparer du per år ved å reparere?`, a - b, "kr", "Finn prisen per år for begge.", `Ny: ${ny} : ${ar} = ${a} kr per år. Reparert: ${rp} : ${eks} = ${b} kr per år. ${a} − ${b} = **${a - b} kr**.`); } }
]);
const raMask = (n, r) => { const vev = r.av(n < 4 ? ["toskaft"] : ["toskaft", "kypert"]); return r.hel(0, 2) || n < 2 ? { type: "mask", sp: vev === "toskaft" ? "Du **stopper** et hull i en sokk. Det er som å veve med nåla.\n\nHvilke tråder skal nåla **under** på neste rad?" : "Du reparerer en dongeribukse som er vevd i **kypert**, med skrå striper.\n\nHvilke tråder skal nåla **under** på neste rad?", vev, rad: r.hel(0, 3), hint: vev === "toskaft" ? "Der du gikk over på forrige rad, går du nå under." : "Mønsteret flytter seg én tråd til siden for hver rad.", losning: vev === "toskaft" ? "Annenhver over og under, motsatt av raden før. Da låser trådene hverandre, og hullet blir tettet." : "I kypert flytter mønsteret seg én tråd på hver rad. Derfor får dongeri skrå striper." } : { type: "mask", sp: "Du syr sammen en søm som har gått opp, med **attersting**. Hvor går nåla nå?", sting: "attersting", sydd: r.hel(4, 10), hint: "Et steg tilbake på oversiden, og langt fram på undersiden.", losning: "Attersting fyller hele linjen på oversiden og holder godt. Begynn 2 cm inn på den hele sømmen." }; };
const raRek = rekkene(`
12 # Du skal fikse en skuff med løst håndtak. Hva er rekkefølgen? # Finn ut hva som er løst|Finn riktig skrujern|Stram skruen|Prøv skuffen # Hva må du vite før du henter verktøy? # Undersøk, finn verktøy, gjør jobben og prøv.
234 # Du skal åpne en leke som ikke virker. Hva er rekkefølgen? # Ta ut batteriene|Ta et bilde|Skru ut skruene og legg dem i en skål|Finn feilen og rett den|Skru sammen og prøv # Hva gjør det trygt? # Batteriene først. Er det en ting med støpsel, er det en jobb for fagfolk.
234 # Du skal slipe og olje en skjærefjøl. Hva er rekkefølgen? # Vask den og la den tørke|Slip med grovt papir|Slip med fint papir|Tørk av støvet|Gni inn olje # Hva kommer sist? # Fra grovt til fint, langs fibrene. Kluten med olje legges i vann eller i en metallboks med lokk.
345 # Klassen skal holde en reparasjonskveld. Hva er rekkefølgen? # Spør hva folk har som er ødelagt|Finn voksne som kan hjelpe|Skaff verktøy og deler|Ta imot og undersøk tingene|Tell hvor mange som ble fikset # Hva må dere vite før dere kjøper deler? # Behovet først. Til slutt teller dere, så dere vet om det virket.
`);
const raLag = tegnsel([
  { g: "12345", sp: "Finn noe slitt hjemme eller på skolen. Tegn det **før** til venstre og **etter** til høyre, med reparasjonen du vil gjøre.", o: { format: "liggende", farger: ["svart", "blå", "rød"], bunn: `<path d="M120 10V190" stroke="#9aa3b0" stroke-width="1.500" stroke-dasharray="6 6"/>` }, sjekk: ["Skaden er tegnet nøyaktig der den er", "Du har skrevet hvorfor den kom", "Du har skrevet hvilke materialer og verktøy du trenger"], hint: "Se nøye på skaden før du tegner. Er det et hull, en sprekk eller noe som er løst?", los: { t: "En synlig reparasjon kan være den fineste delen. Her er jakka lappet på albuen.", f: F.reparasjon("jakke", "begge", { alt: "Ei jakke med hull på albuen og den samme jakka med lapp" }) } }
]);
sjuende({
  id: "kh7-reparasjon", kap: "Ting som varer", navn: "Fiks den!", ikon: "🛠️", om: "Finn feilen, velg riktig reparasjon og vit når du trenger hjelp.",
  forklar: () => [
    { t: "Skaden forteller en historie. Albuen slites der armen bøyes. Finner du **årsaken**, kan du forsterke det samme stedet.", f: F.reparasjon("jakke", "begge") },
    { t: "Følg fire steg: **undersøk**, **velg metode**, **reparer** og **prøv**. Ta bilde før du skrur noe fra hverandre, og legg skruene i en skål." },
    { t: "Å stoppe er å veve med nåla. Over én tråd, under den neste, og motsatt på raden etter.", f: F.teknikk("stoppe", 3) },
    { t: "Lappen skal gå minst **2 cm** utenfor hullet på alle sider. Brett inn kanten 1 cm, og sy tett rundt.", f: F.teknikk("lapp", 4) },
    { t: "Et materiale kan få et nytt liv. Se hva det er godt til: sterkt stoff, form som passer eller tre som tåler vekt.", f: F.oppsirkulert("jeans", { vis: "begge" }) },
    { t: "Noe skal du **ikke** fikse selv: ødelagte ledninger, batterier som buler, og ting som lukter svidd. Trekk ut støpselet hvis det er trygt, og si fra til en voksen." },
    { t: "**Lag selv:** Reparer en ekte ting med søm, lapp, lim eller skruer. Ta bilde før, under og etter. Bruk to skoletimer. Du har lyktes når tingen er **i bruk en uke senere**, og reparasjonen fortsatt holder." }
  ],
  oppgave: blanding(["MMVSSUqqpemL", "MMVSUqqqpermL", "MvVSUqqqperemL", "mVVSUqqqqperwL", "mVMSUqqqqperwL"], { M: raMat.s, m: raMask, v: flett([raMat, raVurder], "v"), V: raVurder.s, w: flett([raMat, raVurder], "f"), S: raSpor, U: raDeler, q: spm(raQ), p: sanne(raP, "Hva ville du gjort med en ting du er glad i?"), e: raRegn, r: raRek, L: raLag }),
  rask: raskAv(`
Veve med nåla # stoppe
Stoff over hullet # lapp
Glidelåsen går tregt # stearin
Sterkeste håndsømmen # attersting
Første steg # undersøk
Ledning med sprekk # si fra
Løs skrue # stram
Løs hank på bagen # sy
Ren sprekk i tre # lim
Lage nytt av gammelt # ombruk
Oljeklut skal i # metallboks
Slip langs # fibrene
`)
});

/* ---------- Klær som varer ---------- */
FIG.drakt7 = id => F.drakt(id, { b: 190, alt: "En person i festklær" }); FIG.vask7 = id => F.vaskemerke(id, { b: 120, alt: "Et vaskemerke" }); FIG.stoff = id => F.stoffprove(id, { b: 150, alt: "En stoffprøve" });
FIG.eksport = () => F.infografikk({ slag: "soyler", data: [["2000", 1.85], ["2025", 5.87]], tittel: "Brukte klær sendt ut av Norge (kg per person)" });
FIG.skap = () => F.infografikk({ slag: "andeler", data: [["I bruk", 80], ["Lite brukt", 20]], tittel: "Plagg i et gjennomsnittlig skap (ca. 2016)" });
const klTiltak = kurvene(["Før du kjøper", "Mens du bruker", "Når du er ferdig"], `
0 # sjekke hva du alt har i skapet # Da ser du hva du mangler, og hva du har glemt. # 12345
0 # kjenne på sømmene og dra lett i dem # Tette sømmer og godt sømrom holder lenger. # 2345
0 # spørre om du kommer til å bruke plagget minst 30 ganger # Det er en huskeregel mange bruker. Tallet er ikke hellig. # 345
0 # låne eller leie noe du trenger bare én kveld # Et selskapsplagg som brukes én gang, kan brukes av flere. # 12345
1 # lufte ullgenseren i stedet for å vaske den hver gang # Ull blir frisk av luft, og sliter mindre. # 12345
1 # vaske på lav temperatur, med full maskin # Det sparer både stoffet og strømmen. # 2345
1 # legge strikkede plagg flatt til tørk # Vann er tungt og drar plagget langt. # 345
1 # vrenge buksa før vask # Da slites utsiden mindre. # 1234
1 # sy i en knapp samme uke som den løsner # Da er knappen ennå ikke borte. # 12345
2 # gi en hel jakke til en som er mindre # Et helt plagg er mest verdt som plagg. # 12345
2 # levere tørre, hullete sokker som tekstilavfall # Siden 2025 skal alle kommuner sortere ut tekstiler. # 12345
2 # klippe en utslitt T-skjorte til pussekluter # Da blir den brukt litt til. # 1234
2 # kaste en våt og muggen genser i restavfallet # Fukt og mugg ødelegger de andre tekstilene i innsamlingen. # 2345
`, { sp: "Når gjør du dette?", en: t => `**${stor1(t)}.**\n\nNår gjør du det?`, alle: (k, i) => ["Hva gjør du **før du kjøper** klær?", "Hva gjør du **mens du bruker** klærne?", "Hva gjør du **når du er ferdig** med klærne?"][i], hint: "Tenk på livet til et plagg: kjøp, bruk og slutt." });
const klPast = kurvene(["Kan sjekkes", "For vagt"], `
0 # «Laget av 100 % ull. Vaskes på 30 grader» # Det står på merkelappen, og det kan prøves. # 12345
0 # «40 % av stoffet er gjenvunnet polyester» # Et tall og et materiale kan kontrolleres. # 2345
0 # «Vi reparerer glidelåsen gratis i fem år» # Et løfte du kan holde dem til. # 12345
0 # «Sydd i 2024 på en fabrikk vi oppgir navnet på» # Da kan noen undersøke hvordan det er der. # 345
0 # «Reserveknapp følger med på innsiden» # Du ser det med en gang. # 1234
1 # «Et grønt valg for deg» # Grønt på hvilken måte? # 12345
1 # «Laget med kjærlighet til naturen» # Det sier ingenting om stoffet eller fabrikken. # 12345
1 # «Vi tenker på miljøet» # Hva gjør de, og hvor mye? # 1234
1 # «Bærekraftig kolleksjon» # Uten tall og grunner vet vi ikke hva det betyr. # 2345
1 # «Mer miljøvennlig enn før» # Hvor mye mer, og sammenlignet med hva? # 345
1 # «Naturlige fibrer, derfor best» # Naturfibrer trenger også jord, vann og energi. # 345
`, { sp: "Hva kan du sjekke, og hva er for vagt?", en: t => `En butikk skriver:\n\n**${t}**\n\nHva er det?`, alle: k => k === "Kan sjekkes" ? "Hvilke setninger kan du **sjekke** om stemmer?" : "Hvilke setninger er **for vage** til å si noe sikkert?", hint: "Se etter tall, materialer og løfter." });
const klDrakt = lesQ(`
12 # Hva er plagget laget for? # Fester og høytider # Fotballkamp|Svømming|Regnvær # Mange familier lar festklær gå i arv. Derfor blir de brukt i mange tiår. # Se på forkle og sølv. # drakt7:hardanger
123 # Dette er en **sari**. Den er ett langt stykke stoff uten sømmer. Hvorfor kan den passe mange ulike kropper? # Den foldes og festes på nytt hver gang # Den krymper til riktig størrelse i vask|Den lages av strikk i alle størrelser|Den limes fast til kroppen # Stoffet er ofte rundt seks meter langt, og det finnes mange måter å drapere det på. # Hva skjer når stoffet ikke er klippet til? # drakt7:sari
234 # Dette er en **kimono**. Den er sydd av rette stykker. Hva er en fordel med det? # Lite stoff blir til overs når den klippes # Den kan ikke brukes av mer enn én person|Den må klippes av runde stykker|Den kan bare lages av gjenvunnet plast # Rette deler ligger kant i kant på stoffet. # Hva skjer med restene når deler har buer? # drakt7:kimono
234 # **Kente** fra Ghana er vevd i smale bånd som sys sammen. Hva kan du gjøre når ett bånd blir slitt? # Bytte ut bare det båndet # Farge hele stoffet på nytt|Kaste alt og veve nytt|Klippe av halve stoffet # Når noe er satt sammen av deler, kan delene byttes. # Hvordan er stoffet satt sammen? # drakt7:kente
345 # En **bunad** har ofte bred søm på innsiden. Hvorfor er det smart? # Den kan legges ut når kroppen vokser # Da blir den varmere om sommeren|Da veier den nok til å henge rett|Da kan den vaskes i maskin hver uke # Mye sømrom er en gammel måte å planlegge for lang tid på. Du kan gjøre det samme i klær du syr selv. # Hva kan stoffet på innsiden brukes til? # drakt7:gudbrandsdal
345 # **Gákti** (nordsamisk) sys fortsatt, også i nye stoffer. Hva viser det om tradisjoner? # De lever fordi folk bruker og fornyer dem # De er ferdige og kan ikke forandres|De finnes bare på museum i Norge|De blir borte når noen velger nytt stoff # Snitt, farger og bånd kan vise hvor man hører til. Derfor er det de som bruker den, som avgjør hvordan den lages. # Er tradisjon og forandring motsetninger? # drakt7:kautokeino
`);
const klQ = lesQ(`
12 # Hva er som regel **best** for miljøet når du trenger en genser? # En du alt har # En ny på salg|To billige i stedet for én|En som er sendt med fly # Å lage et plagg krever mye. Jo lenger det brukes, jo mindre blir det på hver gang. # Hvilken genser trenger ingen å lage?
12 # Hva gjør du med en **ren, hel** T-skjorte som er for liten? # Gir den videre til noen som kan bruke den # Legger den i restavfallet|Brenner den i peisen|Klipper den i småbiter med en gang # Hele klær bør brukes som klær så lenge det går. # Er den ødelagt?
12 # Hva betyr **kryss** over et vaskemerke? # Ikke gjør det # Gjør det to ganger|Gjør det forsiktig|Gjør det i dag # Dette betyr «ikke i trommel». Trommelen sliter på noen stoffer og får andre til å krympe. # Hva betyr et kryss på et skilt? # vask7:ikketrommel
123 # Hva er **tekstilavfall** fra 1. januar 2025? # Tørre, ødelagte tekstiler som sorteres for seg # Alle hele klær som du er lei av og ikke vil ha|Bare hvite klær|Klær som er våte og fulle av maling # Alle kommuner skal sortere det ut, men de gjør det på ulike måter. Sjekk hva som gjelder der du bor. # Hva må klærne være for at de kan brukes til noe?
123 # Bildet viser et gjennomsnitt for klesskap i Norge. Hva kan du lese? # Hvert femte plagg blir nesten ikke brukt # Halvparten av plaggene er kjøpt helt nye|Ingen bruker klærne sine i Norge|Åtti plagg er i bruk hos alle # 20 av 100 er det samme som ett av fem. Undersøkelsen er fra ca. 2016 og fant 359 plagg per person i snitt. # Hvor stor del er 20 %? # skap
234 # Hva viser figuren om klær som sendes ut av Norge? # Over tre ganger så mye per person som i år 2000 # Akkurat dobbelt så mye per person som i år 2000|Mindre per person enn i år 2000|At klærne er tre ganger så tunge nå # 5,87 : 1,85 er omtrent 3,2. Mange av klærne blir solgt igjen i andre land, men vi vet ikke alltid hva som skjer med resten. # Hvor mange ganger går 1,85 opp i 5,87? # eksport
234 # Et plagg er **50 % bomull og 50 % polyester**. Hvorfor kan det være vanskelig å gjenvinne? # Fibrene er blandet og må skilles # Polyester kan ikke farges|Bomull er for tungt til å fraktes|Blandingsstoff blir alltid vått # Et plagg av ett materiale er ofte lettere å gjenvinne. Blanding kan likevel være bra hvis plagget varer lenger. # Hva må skje før fibrene kan brukes på nytt?
234 # Du skal lage klær til en liten en som vokser fort. Hvilket grep gir **lengst** bruk? # Bukser med oppbrett og justerbar linning # Trange klær som passer akkurat i dag|Hvite klær uten lommer|Klær med dato for når de skal kastes # Å planlegge for forandring er god design. # Hva forandrer seg fra måned til måned?
234 # Ullgenseren lukter litt bål etter turen, men er ren. Hva gjør du først? # Henger den ute i frisk luft # Vasker den på 60 grader|Legger den i trommelen|Leverer den som avfall # Ull tar opp fukt og lukter lite. Heng den ute på en tørr dag. # Hva tåler ull dårlig?
345 # En påstand går igjen: «Papirpose er alltid bedre enn tøypose.» Hva mangler? # Hvor mange ganger hver av dem blir brukt # Hvilken farge posene har på utsiden|Hvor stor butikken er som selger dem|Hvem som fant opp papiret # En tøypose krever mer å lage, og må brukes mange ganger for å lønne seg. # Når blir en pose til mange?
345 # En butikk sier: «Kjøp to, og støtt miljøet.» Hva er det **merkeligste** med det? # Å kjøpe mer enn du trenger, gir ikke mindre klær # To er ikke et partall, så regnestykket er feil|Butikker har ikke lov til å bruke ordet miljø|Miljøet vil heller ha tre av hver # Reklame kan bruke gode ord om noe som egentlig handler om salg. # Hva blir det mer av når alle kjøper to?
345 # Hvorfor er det vanskelig å sette **ett tall** på hvor miljøvennlig en bukse er? # Det kommer an på stoff, frakt og hvor lenge den brukes # Alle bukser er helt like, så tallet blir alltid null|Tall kan bare brukes om ting som er laget av metall|Det er hemmelig og står i en lov ingen får lese # Man kan regne ut hele livsløpet, men da må man vite mye. Bruken teller mest av det du bestemmer selv. # Hva er forskjellig på to like bukser hos to ulike personer?
45 # Du tegner en skolegenser for hele klassen. Hvilket valg kan **både** spare stoff og gi lang bruk? # Rette deler, sterkt stoff og nøytral farge # Mange små lapper, tynt stoff og årstall foran|Store buer, silke og navnet på skolen bak|Én størrelse, billig garn og siste motefarge # Rette deler gir lite rester. Uten årstall kan den arves av neste kull. # Hva får folk til å slutte å bruke en genser?
45 # Noen sier: «Mitt valg betyr ingenting, for det er så mange andre.» Hva er et godt svar som også er **rettferdig**? # Valg teller, men de som lager og selger, har også ansvar # Riktig, så da er det bare å kjøpe det du vil|Feil, for ett barn kan redde hele verden alene|Du bør skamme deg for alle klærne du har # Det er ikke et barns jobb å løse alt. Butikker, fabrikker og de som lager lover, kan gjøre mer. # Hvem bestemmer hvordan klær blir laget?
45 # Et klesmerke lager jakker med **én slags fiber, skruknapper og reservedeler på nett**. Hva har de tenkt på? # At jakka skal kunne repareres og gjenvinnes # At jakka skal bli billigst mulig å lage|At jakka skal se eldst mulig ut|At jakka skal passe til bare én årstid # Dette heter design for et langt liv. Se om du finner noe av det samme i din egen jakke. # Hva skjer når en knapp ryker, og når jakka er utslitt?
`);
const klP = lesP(`
12345 # Det viktigste er at klær blir brukt lenge # Det viktigste er at klær er nye
123 # Å arve og kjøpe brukt er vanlig og fint # Brukte klær er alltid ødelagt
123 # Vaskemerket sier hva plagget tåler # Vaskemerket sier hvor gammelt plagget er
2345 # Hele klær bør gis videre før de blir gjenvunnet # Hele klær bør klippes opp så fort som mulig
2345 # Alle kommuner skal sortere ut tekstilavfall # Tekstilavfall henter kommunen alltid hjemme hos folk
2345 # Et miljøord uten forklaring sier lite # «Grønn» på lappen betyr at plagget er kontrollert
345 # Naturfibrer krever også vann, jord og energi # Naturfibrer kommer til oss uten noe utslipp
345 # Bruken betyr mye i regnskapet for et plagg # Bare fabrikken betyr noe i regnskapet for et plagg
345 # Tradisjonsklær er ofte laget for å kunne sys om # Tradisjonsklær kan aldri sys om
`);
const klVask = (n, r) => { const V = { vask30: "Vaskes på høyst 30 grader", vask60: "Vaskes på høyst 60 grader", handvask: "Vaskes for hånd", ikkevask: "Skal ikke vaskes i vann", ikkeblek: "Skal ikke blekes", ikketrommel: "Skal ikke i trommelen", strykkald: "Strykes med lav varme", ikkestryk: "Skal ikke strykes", ligg: "Tørkes liggende", heng: "Tørkes hengende", skansom30: "Vaskes skånsomt på 30 grader", trommellav: "Kan tørkes i trommel på lav varme" }, k = r.trekk(n < 3 ? ["vask30", "handvask", "ikkestryk", "ikketrommel", "strykkald", "vask60"] : Object.keys(V), 4), P = { ligg: "En våt ullgenser blir lang når den henger.", handvask: "Plagget tåler ikke maskinen.", ikketrommel: "Plagget kan krympe i trommelen.", ikkestryk: "Stoffet smelter eller blir blankt av strykejernet.", skansom30: "Stoffet er tynt og må ha rolig vask på 30 grader." };
  if (n > 2 && r.hel(0, 1)) { const x = r.av(Object.keys(P)), f = r.trekk(Object.keys(V).filter(y => y !== x && !(x === "ligg" && y === "ikketrommel") && !(x === "skansom30" && ["vask30", "handvask"].includes(y)) && !(x === "handvask" && ["skansom30", "vask30", "ikkevask"].includes(y)) && !(x === "ikketrommel" && ["ligg", "heng"].includes(y))), 3); return { type: "valg", sp: `**${P[x]}**\n\nHvilket merke bør stå på lappen?`, svar: { f: F.vaskemerke(x, { b: 100, alt: "Et vaskemerke" }) }, feil: f.map(y => ({ f: F.vaskemerke(y, { b: 100, alt: "Et vaskemerke" }) })), hint: "Balje er vask, firkant er tørk, og trekant er bleking.", losning: `Merket betyr: **${V[x]}**.` }; }
  return { type: "par", sp: "Hva betyr merkene?", par: k.map(x => [{ f: F.vaskemerke(x, { b: 74, alt: "Et vaskemerke" }) }, V[x]]), hint: "Balje er vask, firkant er tørk, strykejern er stryking. Kryss betyr nei.", losning: "Merkene er de samme i mange land. Tallet er den høyeste temperaturen plagget tåler." }; };
const klRegn = lista([
  { g: "12", f: (n, r) => { const [p, b] = r.av([[200, 50], [300, 60], [400, 100], [600, 120], [150, 30], [500, 50]]); return regnut(`En genser koster **${p} kr** og blir brukt **${b} ganger**.\n\nHvor mye koster den per gang?`, p / b, "kr", "Del prisen på antall ganger.", `${p} : ${b} = **${p / b} kr** per gang.`, [[p, "Det er hele prisen."]]); } },
  { g: "234", f: (n, r) => { const [p1, b1, p2, b2] = r.av([[100, 10, 600, 150], [150, 10, 900, 180], [200, 20, 800, 200], [120, 12, 500, 100]]); return { type: "valg", sp: `**Jakke A** koster ${p1} kr og holder til ${b1} dagers bruk.\n**Jakke B** koster ${p2} kr og holder til ${b2} dagers bruk.\n\nHva stemmer?`, svar: `B koster ${tall(p2 / b2)} kr per dag og er billigst i bruk`, feil: [`A koster ${tall(p1 / b1)} kr per dag og er billigst i bruk`, "De koster like mye per dag", `B koster ${tall(p2 / b2 * 10)} kr per dag og er dyrest i bruk`], hint: "Del prisen på antall dager for begge.", losning: `A: ${p1} : ${b1} = ${tall(p1 / b1)} kr. B: ${p2} : ${b2} = ${tall(p2 / b2)} kr. Dyrere å kjøpe kan bli billigere å bruke. Men brukt og arvet er ofte billigst av alt.` }; } },
  { g: "234", f: (n, r) => { const a = r.av([60, 80, 120, 150]), d = 5; return regnut(`I snitt blir hvert **femte** plagg i norske skap sjelden eller aldri brukt (tall fra ca. 2016).\n\nHvor mange plagg blir det i et skap med **${a}** plagg?`, a / d, "plagg", "Et femtedels skap: del på fem.", `${a} : 5 = **${a / d}** plagg.`, [[a - a / d, "Det er de som blir brukt."]]); } },
  { g: "345", f: (n, r) => { const h = r.av([20, 25, 28]); return regnut(`Omtrent **19 kg** tekstiler per innbygger ble solgt i Norge i 2022. Sko, laken og arbeidstøy er med.\n\nHvor mange kilo blir det for en klasse på **${h}** elever?`, 19 * h, "kg", "Gang kilo per person med antall elever.", `19 · ${h} = **${19 * h} kg**. Tallet er et gjennomsnitt, så noen har mye mindre.`); } },
  { g: "345", f: (n, r) => { const n1 = r.av([24, 23]); return regnut(`En undersøkelse fra ca. 2020 fant at folk i Norge skaffer omtrent **${n1}** plagg i året. **86 %** av dem er nye.\n\nHvor mange av de ${n1} plaggene er nye? Rund av til nærmeste hele.`, Math.round(n1 * .86), "plagg", `Regn ut 0,86 · ${n1}.`, `0,86 · ${n1} = ${tall(Math.round(n1 * 86) / 100)}, altså omtrent **${Math.round(n1 * .86)}** plagg. De andre er brukt, arvet eller fått.`); } },
  { g: "45", f: (n, r) => { const b = r.av([50, 60, 100]), k = r.av([2, 3, 4]); return regnut(`Å lage et plagg krever en viss mengde energi. Brukes det **${b}** ganger, blir det én del per gang. Nå blir plagget brukt **${k} ganger så lenge**.\n\nHvor mange prosent av den gamle mengden blir det per gang?`, Math.round(1000 / k) / 10, "%", "Den samme mengden deles på flere ganger.", `100 % : ${k} = **${tall(Math.round(1000 / k) / 10)} %**${k === 3 ? " (avrundet)" : ""}. Her er vask ikke regnet med.`, [], k === 3 ? { avvik: .4 } : {}); } }
]);
const klRek = rekkene(`
123 # Hva bør du gjøre først med et plagg du er lei av, og hva til slutt? # Prøve det sammen med noe annet|Gi eller bytte det bort|Sy det om til noe nytt|Levere det som tekstilavfall # Hva gir lengst bruk som plagg? # Jo lenger det brukes som plagg, jo bedre. Gjenvinning kommer etter det.
2345 # Hva er rekkefølgen fra **best** til dårligst for miljøet? # La være å kjøpe det du ikke trenger|Bruke det du har, lenge|Reparere|Materialgjenvinne|Kaste i restavfall # Hva krever minst nytt? # Det som ikke blir laget, krever ingenting. Restavfall er siste utvei.
345 # Klassen skal holde byttedag for klær. Hva er rekkefølgen? # Bli enige om regler for hva som kan leveres|Samle inn hele og rene klær|Sorter etter størrelse|Hold byttedagen|Lever det som er igjen, til en bruktbutikk # Hva må alle vite før de tar med noe? # Regler først. La alle få ta med seg noe, også den som ikke har noe å levere.
`);
const klLag = tegnsel([
  { g: "123", sp: "Tegn et plagg som kan **forandres** når du vokser. Vis med piler hva som kan flyttes, brettes eller byttes.", o: { format: "staaende", farger: ["svart", "blå", "rød"] }, sjekk: ["Minst to steder kan endres", "Pilene viser hvordan", "Du har skrevet hva stoffet tåler"], hint: "Tenk på oppbrett, knapper på rad, strikk og løse ermer.", los: "Flere knapper i linningen, brede sømmer og oppbrett er gamle knep som fortsatt virker." },
  { g: "345", sp: "Tegn **merkelappen** du skulle ønske sto på alle klær. Hva trenger den som kjøper, å vite?", o: { format: "kvadrat", farger: ["svart", "grønn", "blå"] }, sjekk: ["Lappen har minst tre opplysninger som kan sjekkes", "Den er lett å forstå på fem sekunder", "Ingen vage ord som «grønn»"], hint: "Materiale, stell, reparasjon, hvor det er laget, hvor lenge det er ment å vare.", los: "Tall og løfter er sterkere enn fine ord. Prøv lappen på noen, og spør hva de husker." }
]);
sjuende({
  id: "kh7-klar", kap: "Ting som varer", navn: "Klær og klima", ikon: "👕", om: "Hva får klær til å vare, og hva kan vi lære av tradisjonene?",
  forklar: () => [
    { t: "Det tar mye vann, energi og arbeid å lage et plagg. Derfor er det viktigste at det blir **brukt lenge**.", f: F.livslop({ ting: "tskjorte" }) },
    { t: "I en undersøkelse fra ca. 2016 hadde folk i Norge **359 plagg** i snitt. Hvert femte ble sjelden eller aldri brukt.", f: FIG.skap() },
    { t: "Tradisjonsklær er ofte laget for å vare. En bunad har brede sømmer og kan legges ut. Gákti (nordsamisk) sys i dag også, av folk som kan snittene fra sitt eget område.", f: F.drakt("gudbrandsdal", { b: 170, navn: true }) },
    { t: "Noen drakter gir nesten ingen rester. En **kimono** er sydd av rette stykker, og en **sari** er ett langt stoff uten sømmer.", f: F.drakt("kimono", { b: 170, navn: true }) },
    { t: "Vaskemerket sier hva plagget tåler. Lav varme, full maskin og lufting får det til å vare. Kryss betyr «ikke gjør det».", f: kol(F.vaskemerke("vask30", { b: 90 }), F.vaskemerke("ligg", { b: 90 }), F.vaskemerke("ikketrommel", { b: 90 })) },
    { t: "Siden 1. januar 2025 skal alle kommuner sortere ut **tekstilavfall**. Hele klær gir du videre. Tørre, ødelagte klær leveres som tekstil. Vått og muggent går i restavfallet." },
    { t: "**Lag selv:** Velg et plagg du ikke bruker. Endre det så du **vil** bruke det: klipp, sy om, brodér eller sett på noe. Bruk to skoletimer. Spør hjemme først. Du har lyktes når du har brukt det **tre ganger** etterpå." }
  ],
  oppgave: blanding(["TtVVDqqpewL", "TtVDDqqqpewrL", "TKVkDqqqpeerL", "KKTVDqqqpeerL", "KkTVDqqqpeerL"], { T: klTiltak.s, t: klTiltak.v, w: klTiltak.f, K: klPast.s, k: flett([klPast], "v"), V: klVask, D: spm(klDrakt), q: spm(klQ), p: sanne(klP, "Hva blir det mer av, og hva blir det mindre av?"), e: klRegn, r: klRek, L: klLag }),
  rask: raskAv(`
Tørr og ødelagt sokk # tekstilavfall
Våt og muggen genser # restavfall
Hel jakke, for liten # gi videre
Fiber fra sau # ull
Balje på lappen # vask
Trekant på lappen # bleking
Kryss på lappen # ikke gjør det
Seks meter stoff # sari
Rette deler, Japan # kimono
Vevd i bånd, Ghana # kente
Frisk ull uten vask # lufting
Kofte på nordsamisk # gákti
`)
});
}
