/* Kunst og håndverk, 7. trinn, del 1: topunktsperspektiv, lys, flate og rom, bildeanalyse, redigerte og KI-lagde bilder, og kampanje. Formatet står i OPPSKRIFT.md, og planen i plan/kunst-7.js.
   Del 2 (kunst-7b.js) er følelse og mening, kunst gjennom tidene, kvinnene som ble glemt og bilder som utfordrer, del 3 (kunst-7c.js) sammenføying, bygging, sying etter mønster, reparasjon og klær,
   og del 4 (kunst-7d.js) kulturarv, prosess, program og utstilling. */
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
const EGENNAVN = /^(Norge|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Kitty|Edvard|Kandinskij|Mondrian|Klee|Popova|Hilma|Malevitsj|Hellesen|Keyser|Rembrandt|Leonardo|Vincent|Käthe|Duodji|Gákti|Guksi|Sankofa|Iver|Outi|Hardangerbrua|Laura|Paris|London|Stockholm|Kristiania|Marie|Bolette|Mari|Adélaïde|Gustav|Julia|Francisco|Anubis|Osiris|Cindy|Linda|Artemisia|Preus|Britta|Bernt|Borgund|Setesdals|Nidaros|Bryggen|Baldishol|Sámi|Máret|Judith|Katsushika|Johannes|Rembrandts|Caillebotte|Bruegel|Hammershøi|Backer|Kielland|Leyster|Gentileschi|Bonheur|Morisot|Cassatt|Hokusai|Nochlin|Firenze|München|Europa|Afrika|Asia|Amerika|Egypt|Hellas|Italia|Nederland|Frankrike|Tyskland|Monet|Seurat|Sundt|Harald|Eilif|Kragerø|Bergen|Trondheim|Selje|Sogn|Voss|Østerdalen|Statens|Forbrukertilsynet|UNESCO|Paul|Claude|Berlin|Horten|Edmonia|Clara|Frida|Rosa|KI|QR|SCAMPER)(?![a-zæøå])/;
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

/* ---------- Topunktsperspektiv ---------- */
// En kasse med to forsvinningspunkter, begge på arket. slag: ok, parallell (sidene møtes aldri), skra (hjørnene står skeivt), feilvei (blir større innover)
const KASSE2 = ({ vy = 90, x = 180, t = 60, b = 170, slag = "ok", linjer = false, bredde = [70, 84], alt = "En kasse tegnet i perspektiv", merk = [], maks = 360, punkt = true } = {}) => {
  const VL = [26, vy], VR = [354, vy], til = (y, xx, V) => slag === "parallell" ? y + Math.abs(xx - x) * -.2 : slag === "feilvei" ? y + (y - vy) * Math.abs(xx - x) * .0042 : vy + (y - vy) * (xx - V[0]) / (x - V[0]);
  const xl = x - bredde[0], xr = x + bredde[1], lt = til(t, xl, VL), lb = til(b, xl, VL), rt = til(t, xr, VR), rb = til(b, xr, VR), sk = slag === "skra" ? 20 : 0, z = v => v.map(p => p.map(q => q.toFixed(1)).join(" ")).join("L");
  const kryss = (p, P, q, Q) => { const a = (P[1] - p[1]) / (P[0] - p[0]), c = (Q[1] - q[1]) / (Q[0] - q[0]), xx = (q[1] - p[1] + a * p[0] - c * q[0]) / (a - c); return [xx, p[1] + a * (xx - p[0])]; };
  const flate = (p, f) => `<path d="M${z(p)}Z" fill="${f}" stroke="#2a2733" stroke-width="2.4" stroke-linejoin="round"/>`, L = [xl - sk, lt], LB = [xl + sk, lb], Rr = [xr + sk, rt], RB = [xr - sk, rb];
  const bak = y => slag === "ok" ? kryss([xl, til(y, xl, VL)], VR, [xr, til(y, xr, VR)], VL) : [xl + xr - x, slag === "parallell" ? y - .2 * (xr - xl) : til(y, xl, VL) + til(y, xr, VR) - y];
  let s = `<rect width="380" height="230" rx="10" fill="#fffdf6"/><path d="M0 ${vy}H380" stroke="#d6336c" stroke-width="1.8" stroke-dasharray="7 5"/>`;
  if (linjer) s += [t, b].map(y => [VL, VR].map(V => `<path d="M${x} ${y}L${V.join(" ")}" stroke="#d6336c" stroke-width="1.2"/>`).join("")).join("");
  if (t > vy + 3) s += flate([L, [x, t], Rr, bak(t)], "#f3d9ae"); if (b < vy - 3) s += flate([LB, [x, b], RB, bak(b)], "#8d5d2b");
  s += flate([L, [x, t], [x, b], LB], "#e3ae66") + flate([[x, t], Rr, RB, [x, b]], "#b97b3c") + (punkt ? [VL, VR].map(V => `<circle cx="${V[0]}" cy="${V[1]}" r="6" fill="#d6336c" stroke="#fff" stroke-width="2"/>`).join("") : "");
  const M = { venstretopp: [(x + xl) / 2, (t + lt) / 2], venstrebunn: [(x + xl) / 2, (b + lb) / 2], hoyretopp: [(x + xr) / 2, (t + rt) / 2], hoyrebunn: [(x + xr) / 2, (b + rb) / 2], hjorne: [x, (t + b) / 2], venstreside: [xl, (lt + lb) / 2], hoyreside: [xr, (rt + rb) / 2] };
  return MERK(F.svg(380, 230, s, { alt, maks }), merk.map(([k, c]) => [...M[k], c]));
};
FIG.kasse = (vy, t, b, l = "", x = 180) => KASSE2({ vy: +vy, t: +t, b: +b, linjer: l === "l", x: +x });
FIG.hus2 = (d, h, l = "") => F.topunkt({ avstand: +d, horisont: +h, linjer: l === "l" });
const tpKant = (n, r) => { const under = r.sjanse ? r.sjanse(.5) : r.hel(0, 1), V = { venstretopp: 0, venstrebunn: 0, hoyretopp: 1, hoyrebunn: 1, hjorne: 2, venstreside: 2, hoyreside: 2 }, k = r.av(Object.keys(V)), o = under ? { vy: r.av([40, 50, 60]), t: r.av([84, 92, 100]), b: r.av([170, 180, 190]) } : { vy: r.av([100, 110, 120]), t: r.av([36, 44, 52]), b: r.av([166, 176, 186]) }, x = r.av([160, 175, 190, 205]); return { type: "valg", sp: "Hvor skal kanten merket **A** peke?", fig: KASSE2({ ...o, x, merk: [[k, "A"]] }), valg: ["Mot det venstre punktet", "Mot det høyre punktet", "Rett opp og ned"], svar: ["Mot det venstre punktet", "Mot det høyre punktet", "Rett opp og ned"][V[k]], hint: "Legg en tenkt linjal langs kanten. Går den opp og ned, eller bort til en av sidene?", losning: { t: V[k] === 2 ? "Alle hjørnene på kassa står loddrett. Bare kantene som går bakover, peker mot et punkt." : `Kanten hører til den ${V[k] ? "høyre" : "venstre"} siden av kassa, så den peker mot det ${V[k] ? "høyre" : "venstre"} punktet.`, f: KASSE2({ ...o, x, linjer: true }) } }; };
const tpFeil = (n, r) => { const o = r.av([{ vy: 50, t: 88, b: 184 }, { vy: 105, t: 44, b: 180 }, { vy: 44, t: 80, b: 172 }, { vy: 115, t: 40, b: 184 }]), x = r.av([165, 180, 195]), T = { parallell: "Kantene er tegnet parallelle, så de møtes aldri i punktene.", skra: "Hjørnene på sidene står skeivt. De skal være loddrette.", feilvei: "Kassa blir større bakover. Da peker kantene bort fra punktene." }; if (n < 4) return { type: "valg", sp: "Hvilken kasse er **riktig** tegnet med to forsvinningspunkter?", svar: { f: KASSE2({ ...o, x, maks: 230 }) }, feil: r.trekk(Object.keys(T), n < 2 ? 2 : 3).map(s => ({ f: KASSE2({ ...o, x, slag: s, maks: 230 }) })), liten: true, hint: "Se på hjørnene først. Følg så kantene ut til de røde punktene.", losning: { t: "I den riktige kassa møtes kantene i de to punktene, og hjørnene står rett opp og ned.", f: KASSE2({ ...o, x, linjer: true }) } }; const s = r.av(Object.keys(T)); return { type: "valg", sp: "Hva er **galt** med denne tegningen?", fig: KASSE2({ ...o, x, slag: s }), svar: T[s], feil: r.trekk([...Object.keys(T).filter(k => k !== s).map(k => T[k]), "Horisonten skulle ha gått gjennom det nederste hjørnet på kassa.", "De to punktene skulle ha ligget rett over hverandre på arket."], 3), hint: "Legg en tenkt linjal på hver kant.", losning: { t: `${T[s]} Slik blir den riktig:`, f: KASSE2({ ...o, x, linjer: true }) } }; };
const tpHoyde = (n, r) => { const S = [["Den som tegner, ser kassa **ovenfra**", { vy: r.av([34, 42, 50]), t: r.av([88, 96]), b: r.av([180, 190]) }, "Oversiden synes bare når kassa ligger under horisonten."], ["Den som tegner, ser kassa **nedenfra**", { vy: r.av([184, 192, 200]), t: r.av([40, 50]), b: r.av([130, 140]) }, "Undersiden synes bare når kassa er over horisonten."], ["Den som tegner, har øynene **midt på kassa**", { vy: r.av([100, 110, 120]), t: r.av([40, 50]), b: r.av([170, 180]) }, "Når horisonten går gjennom kassa, ser vi verken oversiden eller undersiden."]], i = r.hel(0, 2), x = r.av([165, 185, 205]); return { type: "valg", sp: `${S[i][0]}. Hvilken tegning er det?`, svar: { f: KASSE2({ ...S[i][1], x, maks: 230 }) }, feil: S.filter((_, j) => j !== i).map(q => ({ f: KASSE2({ ...q[1], x, maks: 230 }) })), liten: true, hint: "Den stiplede linjen er horisonten. Den ligger i høyde med øynene.", losning: S[i][2] }; };
const tpSim = (n, r) => { const hoy = r.av([80, 100, 120]), K = r.av(n < 3 ? ["lavt", "hoyt", "rolig"] : ["rolig", "tett", "begge", "begge2"]); const M = {
  lavt: ["Still **horisonten** så vi ser huset **nedenfra**, som en som ligger på bakken.", ["vy"], { horisont: [180, 200] }, { vy: 190 }, { d: 500, vy: 120 }, "Når øynene er nær bakken, ligger horisonten nesten nede ved grunnmuren."],
  hoyt: ["Still **horisonten** så vi ser mye av bakken foran huset, som fra en balkong.", ["vy"], { horisont: [90, 115] }, { vy: 100 }, { d: 500, vy: 170 }, "Når øynene er høyt oppe, ligger horisonten høyt i bildet."],
  rolig: ["Huset virker som om det kommer rett mot oss. Flytt punktene så det ser **roligere** ut og lenger unna.", ["d"], { avstand: [760, 1000] }, { d: 880 }, { d: 380, vy: 150 }, "Langt mellom punktene gir slake linjer. Da ser huset ut som om vi står langt unna."],
  tett: ["Tegneserien trenger et hus som **ruver tett på leseren**. Flytt punktene.", ["d"], { avstand: [360, 460] }, { d: 400 }, { d: 900, vy: 150 }, "Kort avstand mellom punktene gir bratte linjer, og huset virker nært og dramatisk."],
  begge: ["Du står **langt unna** og **høyt oppe**. Still inn begge deler.", ["d", "vy"], { avstand: [760, 1000], horisont: [90, 115] }, { d: 860, vy: 100 }, { d: 400, vy: 160 }, "Punktene langt fra hverandre, og horisonten høyt i bildet."],
  begge2: ["Du ligger på bakken **tett ved** huset. Still inn begge deler.", ["d", "vy"], { avstand: [360, 460], horisont: [180, 200] }, { d: 400, vy: 190 }, { d: 860, vy: 120 }, "Punktene nær hverandre, og horisonten langt nede."] }[K]; return { type: "sim", sim: "perspektiv2", sp: M[0], start: { hoy, linjer: "ja", ...M[4] }, vis: M[1], avlesning: false, maal: M[2], riktige: M[3], hint: M[1].length > 1 ? "Ta én ting om gangen. Horisonten følger øynene dine." : M[1][0] === "vy" ? "Horisonten følger øynene dine. Hvor er de?" : "Dra punktene fra hverandre og mot hverandre. Se på takkanten.", losning: M[5] }; };
const tpLinje = kurvene(["Mot et forsvinningspunkt", "Rett opp og ned"], `
0 # kanten av taket på den ene siden av huset # Taket følger veggen bakover. # 12345
0 # grunnmuren langs veggen # Den går bakover langs bakken. # 12345
0 # overkanten på vinduene # Vinduene sitter i veggen og følger den bakover. # 12345
0 # underkanten på vinduene # Vinduskarmen går bakover med veggen. # 2345
0 # overkanten på døra # Døra sitter i en vegg som går bakover. # 2345
0 # plankene i en vegg med liggende bord # Bordene ligger langs veggen. # 2345
0 # fortauskanten langs huset # Den går samme vei som veggen. # 12345
0 # gjerdet som går langs hageveien # Toppen av gjerdet går bakover. # 345
0 # skiltet som er skrudd flatt på veggen: overkanten # Skiltet ligger i samme plan som veggen. # 345
1 # hjørnet på huset som er nærmest deg # Det er den lengste loddrette linjen i bildet. # 12345
1 # sidene på døra # Dørkarmen står loddrett. # 12345
1 # sidene på vinduene # Vinduene blir smalere bakover, men sidene står rett. # 12345
1 # flaggstanga ved siden av huset # Den står rett opp. # 1234
1 # nedløpsrøret på hjørnet # Det henger rett ned. # 2345
1 # plankene i en vegg med stående bord # De står loddrett. # 345
1 # hjørnet på huset som er lengst unna # Det er kortere, men like loddrett. # 12345
`, { sp: "Du tegner et hus med **to** forsvinningspunkter. Hvor går linjene?", en: t => `Du tegner et hus med to forsvinningspunkter. Hvor går **${t}**?`, alle: (k, i) => i ? "Velg alt som skal stå **rett opp og ned** i tegningen." : "Velg alt som skal peke **mot et forsvinningspunkt**.", hint: "Går linjen bakover langs veggen, eller går den opp og ned?", fler: 2 });
const tpBegr = begreper(`
topunktsperspektiv # to sider av en ting går mot hvert sitt punkt # 12345
ettpunktsperspektiv # vi ser rett på én flate, og alt som går innover, møtes i ett punkt # 12345
horisontlinje # ligger i høyde med øynene til den som ser # 12345
øyehøyde # hvor høyt øynene dine er over bakken # 12345
det nærmeste hjørnet # den første loddrette streken du setter # 12345
hjelpelinje # tynn strek fra hjørnet ut til punktet # 1234
froskeperspektiv # sett lavt nedenfra # 1234
fugleperspektiv # sett høyt ovenfra # 1234
forkorting # en flate ser smalere ut når den går bort fra oss # 345
fluktlinje # et annet ord for linjen som peker mot forsvinningspunktet # 345
isometrisk tegning # kantene holder seg parallelle og møtes aldri # 45
`);
const tpRegn = lista([
  { g: "123", f: (n, r) => { const h = 2 * r.hel(3, 8); return regnut(`Det nærmeste hjørnet på huset er **${h} cm** på arket. Du trekker linjer fra toppen og bunnen av hjørnet til det venstre punktet.\n\nHvor høyt blir et husjørne som står **halvveis** til punktet?`.replace("husjørne", "hushjørne"), h / 2, "cm", "Linjene møtes i punktet. Hvor stor er åpningen mellom dem på midten?", `Halvveis er åpningen halvert: ${h} : 2 = **${h / 2} cm**.`, [[h, "Da hadde linjene vært parallelle."]]); } },
  { g: "2345", f: (n, r) => { const u = r.hel(2, 3), o = u * r.hel(1, 3), oye = 1.5; return regnut(`Du står ute og tegner et hus. Øynene dine er **1,5 m** over bakken. På arket ligger horisonten **${u} cm** over bunnen av hushjørnet, og hjørnet fortsetter **${o} cm** opp fra horisonten.\n\nHvor høyt er hushjørnet i virkeligheten?`, (u + o) / u * oye, "m", `Fra bakken til horisonten er det 1,5 m. Hvor mange ganger får du plass til ${u} cm i hele hjørnet?`, `Hele hjørnet er ${u} + ${o} = ${u + o} cm på arket. Det er ${(u + o) / u} ganger ${u} cm, så huset er ${(u + o) / u} · 1,5 m = **${tall((u + o) / u * oye)} m**.`, [[o / u * oye, "Det er bare delen over horisonten. Ta med delen under også."]]); } },
  { g: "345", f: (n, r) => { const b = 5 * r.hel(5, 8), k = r.hel(2, 5); return regnut(`Du vil ha **${b + 2 * k * 5} cm** mellom punktene, men arket er bare **${b} cm** bredt. Du teiper på like brede papirstrimler på begge sider.\n\nHvor bred må hver strimmel minst være?`, k * 5, "cm", "Finn først hvor mye som mangler til sammen.", `Det mangler ${b + 10 * k} − ${b} = ${10 * k} cm. Delt på to sider blir det **${5 * k} cm** på hver.`, [[10 * k, "Det er det som mangler til sammen. Du har to sider."]]); } },
  { g: "45", f: (n, r) => { const h = 3 * r.hel(3, 6); return regnut(`Det nærmeste hjørnet er **${h} cm** høyt på arket. Du skal tegne inn den bakre enden av veggen **to tredeler** av veien mot punktet.\n\nHvor høy blir kanten der?`, h / 3, "cm", "Når du har gått to tredeler av veien, hvor mye er igjen til linjene møtes?", `En tredel av veien er igjen, så høyden er en tredel: ${h} : 3 = **${h / 3} cm**.`, [[h * 2 / 3, "Det er delen som er borte."], [h / 2, "Halve høyden er det bare halvveis."]]); } }
]);
const tpQ = lesQ(`
12 # Hva ser du **nærmest** deg når du tegner et hus med to forsvinningspunkter? # Et hjørne # En hel vegg rett forfra|Midten av taket|En åpen gate # Hjørnet er nærmest, og de to veggene går bort til hver sin side. # Se på figuren. Hva peker mot deg? # hus2:420:150
12 # Hvor ligger de to forsvinningspunktene? # Begge på horisontlinjen # Ett øverst og ett nederst på arket|Begge midt inne i huset|Ett på taket og ett på bakken # Horisontlinjen er i øyehøyde, og begge punktene ligger på den. # Finn den stiplede linjen. # kasse:100:44:170:l
12 # Hva tegner du **først** etter horisonten og punktene? # Det nærmeste hjørnet # Vinduene på den ene veggen|Skyggen bak huset|Pipa på toppen av taket # Fra toppen og bunnen av hjørnet trekker du linjene ut til punktene. # Alle de andre linjene starter fra denne streken.
12 # Hvordan ser vinduene ut lenger bak på veggen? # Smalere og lavere jo lenger bak de er # Bredere og høyere|Like store som de første|Runde i stedet for firkantede # Alt som går bakover, krymper mot punktet. # Se på figuren. # hus2:400:160
123 # Når passer det med **to** punkter i stedet for ett? # Når du ser tingen på skrå, med hjørnet først # Når du ser rett på forsiden|Når tingen er helt flat|Når du tegner et ansikt # Ser du rett på en vegg, holder det med ett punkt. Ser du hjørnet, går to sider hver sin vei. # Hvor mange sider går bort fra deg?
123 # Hvor mange linjer trekker du fra det nærmeste hjørnet ut til punktene for å få de to veggene? # Fire # To|Tre|Åtte # Én fra toppen og én fra bunnen til hvert av de to punktene. # Hjørnet har en topp og en bunn.
234 # Kassa ligger **under** horisonten. Hva ser du? # Oversiden og to sider # Undersiden og to sider|Bare to sider|Alle seks sidene # Øynene er høyere enn kassa, så du ser ned på lokket. # Legg en skoeske på gulvet i tankene. # kasse:46:90:186
234 # Kassa henger **over** horisonten. Hva ser du? # Undersiden og to sider # Oversiden og to sider|Bare én side rett forfra|Alle seks sidene # Du ser opp på kassa, akkurat som på en lampe i taket. # Hvor er øynene dine i forhold til kassa? # kasse:200:40:130
234 # Hvorfor er hjørnet på huset i midten **lengst** av de loddrette linjene? # Det er nærmest oss # Huset er høyest akkurat der|Tegneren har brukt mer blekk der|De andre linjene er på et annet hus # Alle hjørnene er like høye i virkeligheten. Det nærmeste ser størst ut. # Hva skjer med størrelsen når noe er langt unna? # hus2:440:150
234 # Punktene ligger svært **nær hverandre**. Hvordan virker huset? # Tett på og dramatisk # Rolig og langt unna|Helt flatt som på et skilt|Rundt i hjørnene # Linjene blir bratte. Tegneserier og filmplakater bruker det når noe skal ruve. # Hva skjer med takkanten når den raskt må ned til punktet? # hus2:360:150
234 # Hvorfor legger tegnere ofte punktene **utenfor** arket? # Da blir linjene slakere og ser mer naturlige ut # Da slipper de å bruke linjal i det hele tatt|Da blir alle hjørnene på huset runde|Da trenger tegningen ingen horisontlinje # På vanlig avstand er perspektivet ganske slakt. Mange teiper på ekstra papir eller spenner en tråd ut til punktet. # Sammenlign et hus på nært hold og et på lang avstand. # hus2:760:140
345 # Et hus er tegnet riktig, men takkanten over horisonten går **nedover** mot punktet, og grunnmuren går **oppover**. Hvorfor? # Begge går mot punktet, som er i øyehøyde # Taket og muren er bygd skeivt|Taket er tyngre enn grunnmuren|Tegneren har snudd arket # Punktet ligger i øyehøyde. Det som er over øynene, går ned mot punktet. Det som er under, går opp. # Hvor er punktet i forhold til taket og til muren? # kasse:110:36:184:l
345 # To hus står på samme flate slette, men er vridd ulikt. Hva har de **felles** i tegningen? # Horisontlinjen # Begge forsvinningspunktene|Lengden på hjørnet|Vinkelen på takene # Øyehøyden er den samme. Hus som er vridd ulikt, får egne punkter, men alle ligger på den samme horisonten. # Hva avhenger bare av deg som ser?
345 # Du går nærmere huset. Hva skjer i tegningen? # Kantene ut fra hjørnet blir brattere # Horisonten flytter seg til toppen av taket|De loddrette linjene begynner å helle|De to punktene smelter sammen til ett # Nær huset er forskjellen på nær og langt unna stor, og derfor krymper veggene fort. # Tenk på et bilde tatt med mobilen helt inntil et hushjørne.
345 # Et program for husmodeller viser kassa med kanter som **aldri** møtes. Hva er fordelen? # Du kan måle lengdene rett på tegningen # Tegningen ser mer ut som et foto|Tegningen viser avstanden til huset|Du slipper å tegne tre av sidene # Det heter isometrisk tegning. Den ser litt unaturlig ut, men målene blir de samme foran og bak. # Hva må være likt foran og bak hvis du skal måle?
345 # Du ser rett **opp** langs et høyhus. Da ser det ut som om også hjørnene møtes langt oppe. Hva trenger tegningen da? # Et tredje forsvinningspunkt, høyt over huset # En horisont som er tegnet loddrett|Færre vinduer i de øverste etasjene|Et punkt midt i den nederste døra # Det heter trepunktsperspektiv og brukes mye i tegneserier. # To punkter tar seg av venstre og høyre. Hvilken retning mangler?
45 # Et skap skal tegnes i et rom med ett forsvinningspunkt. Skapet står **på skrå** midt på gulvet. Hva stemmer? # Skapet trenger to egne punkter på den samme horisonten # Skapet må bruke det samme punktet som veggene|Skapet kan ikke stå i det samme bildet som rommet|Skapet trenger en egen horisont høyere oppe # Punktene følger retningen på kantene. Rommet og skapet har ulike retninger, men samme øyehøyde. # Peker kantene på skapet samme vei som gulvlistene?
45 # Tegningen din er riktig med linjal, men huset ser bredt og rart ut i kanten. Hva er den vanligste grunnen? # Punktene ligger for tett # Hjørnet er tegnet for tynt|Horisonten er stiplet|Vinduene er like høye # Det som nærmer seg punktene, blir strukket. Flytt punktene fra hverandre, eller gjør huset mindre. # Prøv i modellen: Når ser huset rolig ut?
`);
const tpVerk = (n, r) => { const G = [["Hva viser at huset bak står med **hjørnet** mot oss?", "Veggene går bakover på hver sin side", ["Brosteinene er våte etter regnet", "Lyktestolpen står midt i bildet", "Alle folkene har paraply"], "Caillebotte maler et hus som er spisst som en baug. Gatene går bort på begge sider av det, og hver vegg har sin egen retning.", "Se på det store huset til venstre for lyktestolpen."], ["Hvor ligger **horisonten** omtrent?", "I høyde med hodene til folkene", ["Øverst på husene bak i bildet", "Nederst, ved føttene til paret", "Helt øverst på lyktestolpen"], "Maleren har øynene i samme høyde som folkene. Derfor er hodene omtrent på linje, både nær og langt unna.", "Sammenlign hodene til dem som er nær, og dem som er langt unna."], ["Hva gjør at gata ser **dyp** ut?", "Folkene og steinene blir mindre bakover", ["Paraplyene har den samme grå fargen", "Paret ser bort fra oss til siden", "Bildet er nesten tre meter bredt"], "Størrelse er et av de sterkeste tegnene på avstand. Husene hjelper til med linjer som går innover.", "Sammenlign det som er nær, med det som er langt unna."]]; const [sp, svar, feil, los, hint] = r.av(G); return { type: "valg", sp, fig: VERK("paris_regn"), svar, feil, hint, losning: los }; };
const tpP = lesP(`
123 # Begge forsvinningspunktene ligger på horisontlinjen # Det ene punktet ligger øverst og det andre nederst på arket
123 # Hjørnene på huset står rett opp og ned # Hjørnene på huset peker mot forsvinningspunktene
123 # Det nærmeste hjørnet er den lengste loddrette linjen # Det bakerste hjørnet er den lengste loddrette linjen
123 # Hver vegg har sitt eget forsvinningspunkt # Begge veggene går mot det samme punktet
12345 # Vinduer og dører på en vegg bruker det samme punktet som veggen # Vinduer og dører trenger egne punkter, ett for hver
2345 # Ligger tingen under horisonten, ser du oversiden # Ligger tingen under horisonten, ser du undersiden
2345 # Takkanten over øyehøyde går nedover mot punktet # Takkanten over øyehøyde går oppover mot punktet
2345 # Kort avstand mellom punktene gir bratte linjer # Kort avstand mellom punktene gir slake linjer
2345 # Punktene kan ligge utenfor arket # Punktene må alltid få plass på arket
345 # Setter du deg ned, flytter horisonten seg nedover # Setter du deg ned, blir horisonten liggende der den var
345 # Hus som er vridd ulikt, kan ha ulike punkter på samme horisont # Alle hus i en tegning må ha nøyaktig de samme to punktene
45 # I en isometrisk tegning møtes kantene aldri # I en isometrisk tegning møtes kantene i tre punkter
45 # Kunstnere bryter ofte reglene med vilje # Et bilde uten riktig perspektiv er mislykket
`);
const tpRek = rekkene(`
123 # Du skal tegne en kasse med to forsvinningspunkter. Hva gjør du først? # Tegn horisontlinjen|Sett to punkter langt fra hverandre på linjen|Tegn det nærmeste hjørnet loddrett|Trekk linjer fra hjørnet til begge punktene # Hva må finnes før du kan trekke linjer til punktene? # Horisont, punkter, hjørne, linjer. Så setter du av hvor lange sidene skal være.
2345 # Kassa har fått hjørne og fluktlinjer. Hva gjør du videre? # Sett en loddrett strek der hver side slutter|Trekk linjer fra de nye hjørnene til det motsatte punktet|Tegn over kantene som synes, med mørk strek|Visk bort hjelpelinjene # Lokket kan ikke tegnes før sidene er ferdige. # De nye linjene krysser hverandre, og der er det bakerste hjørnet på lokket.
345 # Huset er tegnet som en kasse, og nå skal det få **vinduer** på den ene veggen. Hva er en god rekkefølge? # Sett av høyden på vinduet på det nærmeste hjørnet|Trekk linjer fra merkene til veggens punkt|Del av hvert vindu med loddrette streker|Visk bort linjene mellom vinduene # Høyden må komme fra et sted der du kan måle den. # Alle vinduene får riktig høyde av seg selv, fordi de ligger mellom de samme to linjene.
`);
const BUNN2 = y => `<path d="M0 ${y}H240" stroke="#d6336c" stroke-width="1.6" stroke-dasharray="6 5"/><circle cx="8" cy="${y}" r="4" fill="#d6336c"/><circle cx="232" cy="${y}" r="4" fill="#d6336c"/>`;
const tpLag = tegnsel([
  { g: "12", sp: "Tegn en **kasse** som ligger under horisonten. De to punktene er satt av for deg.", o: { format: "liggende", farger: ["svart", "rød", "brun"], bunn: BUNN2(46) }, sjekk: ["Det nærmeste hjørnet står rett opp og ned", "Kantene peker mot hvert sitt punkt", "Du ser lokket på kassa"], hint: "Begynn med en loddrett strek litt under horisonten.", los: { t: "Sammenlign med denne. Hos deg kan kassa være større, mindre eller flyttet til siden.", f: KASSE2({ vy: 50, t: 96, b: 180, linjer: true }) } },
  { g: "2345", sp: "Tegn et **hus** på et gatehjørne, med dør og minst tre vinduer. De to punktene er satt av for deg.", o: { format: "liggende", farger: ["svart", "blå", "rød", "brun"], bunn: BUNN2(100) }, sjekk: ["Hjørnet nærmest oss er den lengste loddrette streken", "Over- og underkanten på vinduene peker mot samme punkt som veggen", "Alle hjørner står rett opp og ned"], hint: "Tegn huset som en kasse først. Vinduene kommer til slutt.", los: { t: "Her er et hus bygd opp på samme måte.", f: F.topunkt({ avstand: 360, horisont: 160, linjer: true }) } },
  { g: "45", sp: "Tegn **to kasser**: én over horisonten og én under. Begge skal bruke de samme punktene.", o: { format: "liggende", farger: ["svart", "oransje", "blå"], bunn: BUNN2(84) }, sjekk: ["Den øverste viser undersiden", "Den nederste viser oversiden", "Kantene på begge kassene peker mot de samme to punktene"], hint: "Tegn to loddrette streker først, én over og én under horisonten.", los: { t: "Den ene kunne sett slik ut:", f: KASSE2({ vy: 200, t: 44, b: 130, linjer: true }) } }
]);
sjuende({
  id: "kh7-topunkt", kap: "Rom, lys og dybde", navn: "Topunktsperspektiv", ikon: "🏢", om: "Tegn et hus sett fra hjørnet.",
  forklar: () => [
    { t: "Ser du rett på en vegg, holder det med ett forsvinningspunkt. Ser du huset fra **hjørnet**, går de to veggene hver sin vei. Da trenger du **to**.", f: F.topunkt({ avstand: 420, horisont: 150 }) },
    { t: "Begge punktene ligger på **horisontlinjen**, i høyde med øynene dine. Hver vegg har sitt punkt.", f: KASSE2({ vy: 100, t: 40, b: 176, linjer: true, maks: 380 }) },
    { t: "Slik begynner du:\n\n1. Horisont og to punkter\n2. Det **nærmeste hjørnet**, rett opp og ned\n3. Fire tynne linjer ut til punktene\n4. Loddrette streker der veggene slutter", f: KASSE2({ vy: 90, t: 44, b: 170, linjer: true, x: 200, maks: 380 }) },
    { t: "Ligger tingen **under** horisonten, ser du oversiden. Er den **over**, ser du undersiden.", f: kol(KASSE2({ vy: 44, t: 92, b: 184 }), KASSE2({ vy: 196, t: 44, b: 136 })) },
    { t: "Prøv selv. Dra punktene fra hverandre. Tett sammen: huset ruver. Langt fra hverandre: det blir rolig.", f: F.sim("perspektiv2", { d: 400 }) },
    { t: "Gustave Caillebotte malte en regnværsdag i Paris i 1877. Se huset som står med hjørnet mot oss, og gatene som går bort på hver side.", f: VERK("paris_regn") },
    { t: "**Lag selv:** Tegn skolen eller et hus i nærheten sett fra hjørnet, på A3 med blyant og lang linjal. Sett av 90 minutter. Teip på ekstra papir hvis punktene havner utenfor. Du har lyktes når **linjalen treffer riktig punkt** på alle tak- og vinduskanter, og alle hjørner står rett opp.", f: F.topunkt({ avstand: 700, horisont: 160, linjer: true }) }
  ],
  oppgave: blanding(["KKFHSsbqqqprL", "KFHSsfbqqqpreL", "KFHSsvbqqqpreVL", "FHSvfbeeqqqprVL", "FSfvbeeqqqprVL"], { K: tpKant, F: tpFeil, H: tpHoyde, S: tpSim, s: tpLinje.s, f: tpLinje.f, v: tpLinje.v, b: flett([tpBegr], "p"), e: tpRegn, q: spm(tpQ), p: sanne(tpP, "Se for deg et hus fra hjørnet."), r: tpRek, V: tpVerk, L: tpLag }),
  rask: raskAv(`
Linjen i øyehøyde # horisonten
Punkter i alt # to
Nærmest deg # et hjørne
Går rett opp og ned # hjørnene
Peker mot punktet # takkanten
Under horisonten ser du # oversiden
Over horisonten ser du # undersiden
Sett nedenfra # froskeperspektiv
Sett ovenfra # fugleperspektiv
Rett på en vegg # ett punkt
Punktene tett sammen # dramatisk
Punktene langt unna # rolig
Kantene møtes aldri # isometrisk
Tynn strek til hjelp # hjelpelinje
`)
});

/* ---------- Lys, flate og dybde sammen ---------- */
// Tre ting med lys fra én lampe. feil: nummeret på den som er tegnet galt, slag: "slag" (skyggen på bakken) eller "side" (skyggen på tingen)
const LYSROM = ({ lys = "venstre", feil = -1, slag = "slag", maks = 360, bokst = true, orden = [0, 1, 2] } = {}) => {
  const v = lys === "venstre", X = [92, 196, 300], sk = (x, b, l, ut) => { const d = ut ? 1 : -1; return `<path d="M${x - b} 172L${x + b} 172L${x + b + d * l} 200L${x - b + d * l} 200Z" fill="#3b3350" opacity=".42"/>`; };
  const ting = [(x, m) => `<rect x="${x - 11}" y="70" width="22" height="104" fill="#e8d3a6"/><rect x="${m ? x + 1 : x - 11}" y="70" width="10" height="104" fill="#8f7440"/>`, (x, m) => `<rect x="${x - 34}" y="112" width="34" height="62" fill="${m ? "#e8d3a6" : "#8f7440"}"/><rect x="${x}" y="112" width="34" height="62" fill="${m ? "#8f7440" : "#e8d3a6"}"/>`, (x, m) => `<circle cx="${x}" cy="138" r="36" fill="#e8d3a6"/><path d="M${x} 102a36 36 0 0 ${m ? 1 : 0} 0 72a${m ? "22 36 0 0 0" : "22 36 0 0 1"} 0 -72z" fill="#8f7440"/>`];
  let s = `<rect width="392" height="230" rx="10" fill="#cfd9e6"/><rect y="150" width="392" height="80" fill="#e4dccb"/>`; const lx = v ? 24 : 368;
  s += `<circle cx="${lx}" cy="30" r="17" fill="#ffd84a" stroke="#c78a00" stroke-width="2"/>` + [0, 1, 2, 3, 4].map(i => { const a = (v ? 5 : 95) + i * 20, c = Math.cos(a * Math.PI / 180), d = Math.sin(a * Math.PI / 180); return `<path d="M${lx + c * 23} ${30 + d * 23}L${lx + c * 32} ${30 + d * 32}" stroke="#c78a00" stroke-width="3" stroke-linecap="round"/>`; }).join("");
  X.forEach((x, i) => { const f = feil === i, m = f && slag === "side" ? !v : v, ut = f && slag === "slag" ? !v : v; s += sk(x, [11, 34, 30][orden[i]], [52, 34, 34][orden[i]], ut) + ting[orden[i]](x, m); });
  return MERK(F.svg(392, 230, s, { alt: "Tre ting på bakken med lys fra sola", maks }), bokst ? X.map((x, i) => [x, 216, "ABC"[i]]) : []);
};
const roLys = (n, r) => { const lys = r.av(["venstre", "høyre"]), feil = r.hel(0, 2), slag = n < 3 ? "slag" : r.av(["slag", "side"]), orden = r.bland([0, 1, 2]); return { type: "valg", sp: "Sola gir alt lyset i bildet. **Ett** av tingene er tegnet feil. Hvilken?".replace("Ett", "Én"), fig: LYSROM({ lys, feil, slag, orden }), valg: ["A", "B", "C"], svar: "ABC"[feil], hint: "Se på både skyggesiden på tingen og skyggen på bakken. Begge skal vende bort fra sola.", losning: { t: slag === "slag" ? `Skyggen på bakken ved ${"ABC"[feil]} falt mot sola. Slik skal det være:` : `${"ABC"[feil]} var mørk på siden mot sola. Slik skal det være:`, f: LYSROM({ lys, orden }) } }; };
const roHvor = (n, r) => { const lys = r.av(["venstre", "høyre"]), orden = r.bland([0, 1, 2]), form = r.av(["kule", "sylinder", "terning", "kjegle"]), R4 = { venstre: "Fra venstre", høyre: "Fra høyre", bak: "Bakfra, så skyggen faller mot oss", foran: "Forfra, så skyggen faller bakover" }, k = r.av(n < 3 ? ["venstre", "høyre"] : Object.keys(R4)); return { type: "valg", sp: "Hvor kommer lyset fra?", fig: F.kroppsform(form, { lys: k, stil: r.av(["tone", "blyant"]) }), valg: n < 3 ? ["Fra venstre", "Fra høyre"] : Object.values(R4), svar: R4[k], hint: "Hvilken side er lysest? Hvilken vei faller skyggen?", losning: "Den lyse siden vender mot lyset, og slagskyggen faller den andre veien." }; };
const roSim = (n, r) => { const form = r.av(["kule", "sylinder", "terning", "kjegle", "alle"]), S = [["Det er **kveld**. Sola står lavt til **venstre**.", { retning: [165, 195], hoyde: [20, 35] }, { ret: 180, hoy: 25 }], ["Det er **kveld**. Sola står lavt til **høyre**.", { retning: [0, 15], hoyde: [20, 35] }, { ret: 0, hoy: 25 }], ["Tingen skal være **mørk mot oss**, og skyggen skal falle **langt fram** mot oss.", { retning: [75, 105], hoyde: [20, 35] }, { ret: 90, hoy: 25 }]]; return S; };
// En søyle med ringer i ulik høyde. Ringen er flat i øyehøyde og rundere jo lenger unna horisonten den er
const SOYLE = ({ hy = 90, ringer = [50, 130, 190], vis = false, maks = 300 } = {}) => { const x = 150, w = 46; let s = `<rect width="300" height="230" rx="10" fill="#fffdf6"/><path d="M0 ${hy}H300" stroke="#d6336c" stroke-width="1.8" stroke-dasharray="7 5"/><rect x="${x - w}" y="16" width="${2 * w}" height="200" fill="#e6e0d4"/><path d="M${x - w} 16V216M${x + w} 16V216" stroke="#2a2733" stroke-width="2.4"/>`; ringer.forEach(y => { const e = Math.abs(y - hy) * .16; s += vis ? `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${Math.max(.6, e).toFixed(1)}" fill="#1d61bd22" stroke="#1d61bd" stroke-width="2.6"/>` : `<circle cx="${x + w}" cy="${y}" r="4" fill="#1d61bd"/>`; }); return MERK(F.svg(300, 230, s, { alt: "En søyle med merker i ulik høyde, og en stiplet horisontlinje", maks }), ringer.map((y, i) => [x + w + 24, y, "ABCD"[i]])); };
const roEll = (n, r) => { let hy, l; do { hy = r.hel(6, 18) * 10; l = r.trekk([40, 70, 100, 130, 160, 190], 3).sort((a, b) => a - b).map(y => y + r.hel(-6, 6)); l.d = l.map(y => Math.abs(y - hy)); l.s = [...l.d].sort((a, b) => a - b); } while (l.s[2] - l.s[1] < 18 || l.s[1] - l.s[0] < 18); const rund = r.av([true, false]), m = rund ? l.s[2] : l.s[0], i = l.d.indexOf(m); return { type: "valg", sp: `Du skal tegne tre ringer rundt en søyle. Den stiplede linjen er øyehøyden din.\n\nHvilken ring skal være **${rund ? "rundest" : "flatest"}**?`, fig: SOYLE({ hy, ringer: l }), valg: ["A", "B", "C"], svar: "ABC"[i], hint: "Hold et glass i øyehøyde, og senk det sakte. Hva skjer med kanten?", losning: { t: "I øyehøyde er ringen bare en strek. Jo lenger opp eller ned den er, desto rundere blir den.", f: SOYLE({ hy, ringer: l, vis: true }) } }; };
const roSimQ = (n, r) => { const [sp, maal, riktige] = r.av(roSim(n, r)), form = r.av(["kule", "sylinder", "terning", "kjegle", "alle"]); return { type: "sim", sim: "lyskilde", sp: `${sp}\n\nStill inn lyset.`, start: { form, ret: r.av([225, 300, 135]), hoy: 65, stil: r.av(["tone", "blyant"]) }, vis: ["ret", "hoy"], avlesning: n < 3, maal, riktige, hint: "Still retningen først og høyden etterpå. Skyggen faller bort fra lyset.", losning: `Skyggen faller alltid bort fra lyset. Lavt lys gir lang skygge.` }; };
const roDyb = delene("dybdebilde", `
for # forgrunnen # Det som er nærmest oss. Her er tingene store og har mest detaljer.
mellom # mellomgrunnen # Det som er midt imellom.
bak # bakgrunnen # Det som er lengst borte. Her er fargene ofte lysere og blåere.
hor # horisonten # Linjen der himmel og jord møtes, i høyde med øynene våre.
`, { om: "et landskap", jobb: "Hva passer beskrivelsen til?", hint: "Hva ville du ha nådd først om du gikk inn i bildet?" });
const roKule = delene("lysogskygge", `
hoylys # høylyset # Det lyseste stedet, der lyset treffer rett på. # 12345
halvtone # halvtonen # Overgangen mellom den lyse og den mørke siden. # 2345
kjerneskygge # kjerneskyggen # Det mørkeste på selve kula. # 12345
refleks # reflekslyset # Et svakt lys som kastes tilbake fra bordet. # 345
slagskygge # slagskyggen # Skyggen kula kaster på bordet. # 12345
`, { om: "en kule", jobb: "Hvor er dette på tegningen?" });
const roDybTall = (n, r) => { const T = { storrelse: ["De som er langt borte, er like **store** som de nærmeste.", "størrelse"], overlapp: ["Ingenting **dekker** noe annet, så alt ser ut til å stå ved siden av hverandre.", "overlapping"], luft: ["Det som er langt borte, er like **sterkt i fargen** som det som er nært.", "luftperspektiv"] }, k = r.av(Object.keys(T)), sc = r.av(["fjell", "strand"]); return { type: "valg", sp: `Bilde A har dybde. I bilde B er **ett** virkemiddel tatt bort. Hvilket?`, fig: kol(MERK(F.scene(sc), [[26, 26, "A"]]), MERK(F.scene(sc, { [k]: false }), [[26, 26, "B"]])), valg: ["Størrelse", "Overlapping", "Luftperspektiv"], svar: stor1(T[k][1]), hint: "Sammenlign tingene bakerst i de to bildene, én for én.", losning: `Det er **${T[k][1]}** som er borte. ${T[k][0]}` }; };
const roKurv = kurvene(["Gjør det nærmere", "Gjør det fjernere"], `
0 # sterke, rene farger # Det nærmeste har mest farge. # 12345
0 # mørke skygger og høye lys side om side # Kontrasten er størst nær oss. # 12345
0 # mange små detaljer # På nært hold ser vi strå og riper. # 12345
0 # det dekker noe annet # Det som dekker, må være foran. # 12345
0 # stor form langt nede på arket # Stort og lavt plassert leses som nært. # 1234
0 # skarpe kanter # Øyet ser skarpest der det er nært og klart. # 2345
0 # tydelig struktur i overflaten # Bark og mur synes godt på nært hold. # 345
1 # blekere og litt blåere farge # Lufta legger seg som et slør. # 12345
1 # bare et omriss uten detaljer # Vi ser formen, men ikke resten. # 12345
1 # liten form nær horisonten # Lite og høyt på bakken leses som langt unna. # 12345
1 # myke, uklare kanter # Dis gjør kantene utydelige. # 12345
1 # lite forskjell på lys og skygge # Skyggene blir lysere på avstand. # 2345
1 # det er delvis skjult bak et tre # Det som er dekket, må være bak. # 1234
1 # ringene i brua blir tett i tett # Like store ting ser tettere ut langt borte. # 45
`, { sp: "Du maler et landskap. Hva gjør at noe virker nært, og hva gjør at det virker fjernt?", en: t => `Et landskap skal få dybde. Hva gjør **${t}** med tingen?`, alle: (k, i) => i ? "Velg alt som får noe til å virke **langt borte**." : "Velg alt som får noe til å virke **nært**.", hint: "Tenk på utsikten fra en topp på en klar dag.", fler: 2 });
const roBegr = begreper(`
slagskygge # skyggen en ting kaster på underlaget # 1234
egenskygge # den mørke siden på selve tingen # 12345
høylys # det lyseste punktet på en blank flate # 12345
reflekslys # svakt lys som kastes tilbake fra det som er ved siden av # 2345
luftperspektiv # fjerne ting blir lysere og blåere fordi lufta ligger imellom # 12345
overlapping # noe foran dekker noe bak # 1234
valør # hvor lys eller mørk en farge er # 345
ellipse # en sirkel sett på skrå # 12345
flatevirkning # bildet ser flatt ut med vilje, uten dybde # 345
motlys # lyset kommer bakfra, så tingen blir mørk mot oss # 2345
repoussoir # noe mørkt i forgrunnen som skyver resten bakover # 5
`);
const roMal = (n, r) => { const [navn, svar, los] = r.av([["fjellene aller lengst bak på en klar dag", { cyan: 1, magenta: 1, hvit: 6 }, "Mye hvitt gjør fargen lys, og blått gjør den kald. Slik ser fjerne fjell ut."], ["åsen midt i bildet, der lufta har dempet det grønne", { cyan: 3, gul: 3, magenta: 2, hvit: 8 }, "Dempet grønt med mye hvitt. Det har mindre farge enn forgrunnen. Da trekker åsen seg bakover."], ["gresset helt framme", { gul: 5, cyan: 2, magenta: 1 }, "Ren og varm grønnfarge uten hvitt. Det som er nært, har mest farge."], ["skyggesiden på en gul husvegg", { gul: 4, magenta: 1, cyan: 1 }, "En skygge er sjelden bare svart. Bland inn motsatt farge, så blir den mørkere og fortsatt levende."], ["snøen i skyggen på en solskinnsdag", { hvit: 7, cyan: 1 }, "Skyggen får lys fra den blå himmelen. Derfor ser snøskygger ofte blå ut."]].filter((_, i) => n > 2 || i < 3)); return { type: "fargebland", sp: `Du skal male **${navn}**. Bland malingen til den blir lik prøven.`, svar, tuber: ["gul", "magenta", "cyan", "hvit", "svart"], tol: 8, hint: `Du trenger ${og(Object.keys(svar))}.`, losning: `${los} Oppskriften her: ${og(Object.entries(svar).map(([k, v]) => `${v} ${v === 1 ? "del" : "deler"} ${k}`))}. Ekte maling kan oppføre seg litt annerledes.` }; };
const roRegn = lista([
  { g: "123", f: (n, r) => { const s = r.av([2, 3, 4]), h = r.hel(2, 6); return regnut(`En stolpe på **1 m** kaster en skygge på **${s} m** utpå ettermiddagen. Du skal tegne et tre som er **${h} m** høyt i samme lys.\n\nHvor lang er skyggen av treet?`, h * s, "m", "Hvor mange ganger så høyt som stolpen er treet?", `Treet er ${h} ganger så høyt, så skyggen er ${h} ganger så lang: ${h} · ${s} = **${h * s} m**.`, [[h + s, "Skyggen vokser like mange ganger som høyden. Gang i stedet for å legge til."]]); } },
  { g: "234", f: (n, r) => { const d = r.av([3, 4, 6]), a = r.av([20, 24, 30, 36, 40, 42].filter(x => x % d === 0)); return regnut(`Arket er **${a} cm** høyt. Du vil la bakken fylle **en ${{ 3: "tredel", 4: "firedel", 6: "sjettedel" }[d]}** av høyden, så himmelen blir stor.\n\nHvor høyt over den nederste kanten setter du horisonten?`, a / d, "cm", "Del høyden på arket i like store deler.", `${a} : ${d} = **${tall(a / d)} cm**. Lav horisont gir stor himmel.`, [[a - a / d, "Det er høyden på himmelen."]]); } },
  { g: "345", f: (n, r) => { const oye = r.hel(5, 8), k = r.av([[1.5, 1.8, 1.2], [1.6, 2, 1.25], [1.5, 2.1, 1.4]]); return regnut(`Horisonten ligger i øyehøyden din, som er **${tall(k[0])} m**. På arket er det **${oye} cm** fra føttene til en person og opp til horisonten.\n\nEn dør på samme sted er **${tall(k[1])} m** høy. Hvor høy blir den på arket?`, Math.round(oye * k[2] * 100) / 100, "cm", `Hvor mange ganger så høy som øyehøyden din er døra?`, `${tall(k[1])} : ${tall(k[0])} = ${tall(k[2])}. Døra blir ${tall(k[2])} · ${oye} = **${tall(Math.round(oye * k[2] * 100) / 100)} cm**.`, [[oye, "Så høyt kommer du til øyehøyden. Døra er høyere."]]); } }
]);
const roVerk = (n, r) => { const V = [["innhostning", "Hva gjør mest for at landskapet ser **langt borte** ut?", "Alt blir lysere og blåere bakover", ["Alle folkene er malt like store", "Kornet er malt som en høy vegg", "Mannen under treet ligger og sover"], "Det heter luftperspektiv. Bruegel lar det gule kornet være varmt og sterkt foran, og havet og åsene bak blir bleke.", "Sammenlign fargene nederst og øverst."], ["melkepiken", "Hvor kommer lyset fra?", "Fra vinduet til venstre", ["Fra en lampe rett over bordet", "Fra døra bak kvinnen", "Fra et stearinlys på bordet"], "Den venstre siden av ansiktet og veggen ved siden av er lysest. Alle skyggene faller mot høyre.", "Hvilken side av kvinnen er lysest?"], ["dahl_stalheim", "Hvordan viser Dahl at fjellene er **veldig** store?", "Husene i dalen er ørsmå", ["Himmelen er lik over hele bildet", "Fjellene har sterke, røde farger", "Alt i bildet er like skarpt"], "Vi vet omtrent hvor stort et hus er. Når husene blir så små, forstår vi hvor høye fjellene må være.", "Let etter noe du vet størrelsen på."], ["hammershoi", "Hvordan får kunstneren rommet til å se ekte ut **uten** sterke farger?", "Med mange ulike gråtoner", ["Med tykke, svarte omriss", "Med et mønster på alle veggene", "Med mange mennesker"], "Overgangene fra lys til mørk grå viser hvor lyset treffer, og hvor veggen svinger bort. Farge trengs ikke for å lage rom.", "Hva er forskjellen på veggen til venstre og gulvet?"], ["hoystakker", "Hva forteller at sola står **lavt**?", "Skyggene er lange", ["Stakkene er runde", "Det er to stakker", "Himmelen er stor"], "Skyggen strekker seg langt utover bakken. Det gjør den tidlig og sent på dagen.", "Se på bakken ved siden av stakkene."]]; const [id, sp, svar, feil, los, hint] = r.av(V.slice(0, 4)); return { type: "valg", sp, fig: VERK(id), svar, feil, hint, losning: `${TITTEL(id)}: ${los}` }; };
const roQ = lesQ(`
12 # Hvilken vei faller skyggen når lampa står til **høyre**? # Mot venstre # Mot høyre|Rett opp|Den faller ikke # Skyggen faller alltid bort fra lyset. # Hold hånda under en lampe og flytt den.
12 # Et bilde har **én** sol. Hva må stemme for alle skyggene? # De faller samme vei, bort fra sola # De er like lange, uansett hvor høye tingene er|De har den samme fargen som tingene|De peker inn mot midten av bildet # Peker skyggene hver sin vei, ser bildet rart ut, selv om hver ting er pent tegnet. # Hvor mange lyskilder er det?
12 # Hvilken form får åpningen på et **glass** når du ser det litt ovenfra? # Ellipse # Trekant|Kvadrat|Rett strek # En sirkel sett på skrå blir en ellipse. Bare når du ser rett ned, er den en sirkel. # Tegn det du ser, og ikke det du vet.
123 # Hvordan får du en malt vegg til å se ut som den går **bakover**? # Tegn kantene så de nærmer seg hverandre # Tegn alle vinduene på den like store|Mal hele veggen i én sterk farge|Sett en mørk ramme rundt hele veggen # Linjer som nærmer seg hverandre, gir dybde. Skygge på veggen hjelper også. # Hva skjer med kantene på en lang korridor?
123 # Hva er forskjellen på **egenskygge** og **slagskygge**? # Den ene er på tingen, den andre på underlaget # Den ene er blå, den andre er grå|Den ene finnes bare ute, den andre bare inne|Den ene tegnes med blyant, den andre med tusj # Egenskyggen er siden som vender bort fra lyset. Slagskyggen er formen tingen kaster. # Hvor ligger de to skyggene?
234 # Du har tegnet et rom med riktig perspektiv, men det ser **flatt** ut. Hva hjelper mest? # Gi veggene ulik lyshet # Tegne alle strekene tykkere|Legge på en ramme rundt arket|Farge alle veggene like sterkt # Lyset treffer veggene forskjellig. Når taket, veggene og gulvet får hver sin lyshet, ser vi at de vender hver sin vei. # Vender alle flatene mot lampen?
234 # Hvorfor er slagskyggen mørkest **helt inntil** tingen? # Der slipper det til minst lys # Der er tingen tyngst|Der er underlaget alltid svart|Der treffer lyset rett på # Lengre unna får skyggen litt lys fra omgivelsene, og kanten blir mykere. # Hvor er det trangest for lyset å komme til?
234 # En kopp ser ut til å **sveve** på tegningen. Hva mangler sannsynligvis? # Slagskyggen inntil bunnen # Et mønster på siden|En mørkere farge på hanken|En tynnere strek rundt kanten # Skyggen fester tingen til bordet. # Hva viser at koppen berører bordet?
234 # Du ser et glass som står midt på bordet, litt ovenfra. Hvilken ellipse er **rundest**? # Den i bunnen # Den øverst ved kanten|Den midt på glasset|De er nøyaktig like # Bunnen er lengst fra øyehøyden din. Jo lenger under øynene, desto rundere ellipse. # Hvilken kant ser du mest rett ned på?
345 # Skyggen faller over et **trappetrinn**. Hva skjer med den? # Den bøyer seg etter formen på trinnet # Den fortsetter rett fram, som om trinnet ikke var der|Den stopper ved kanten|Den blir til to skygger # Slagskyggen følger alltid flaten den faller på. Derfor forteller skyggen også hvordan underlaget ser ut. # Hvordan ligger et håndkle over en trapp?
345 # Du vil at blikket skal gå til en person **langt inne** i et mørkt rom. Hva er et godt grep? # La lyset fra en dør treffe akkurat den personen # Gjøre personen like mørk som veggen bak|Sette inn like sterkt lys i hele rommet|Tegne de tomme veggene med flest detaljer # Den største forskjellen på lyst og mørkt trekker blikket. Rembrandt brukte det ofte. # Hvor havner øyet når nesten alt er mørkt?
345 # Middelalderens ikoner har ofte gull i bakgrunnen og nesten ingen skygger. Hva er den beste forklaringen? # Målet var å vise noe hellig, ikke et vanlig rom # Malerne hadde aldri sett en skygge|Gull var den billigste fargen å få tak i|Bildene ble malt uten lys i rommet # Flate og dybde er valg. Kunst uten dybde er ikke dårligere, den vil noe annet. # Hva skulle bildet brukes til?
345 # Du tegner et rom om kvelden med **to lamper**. Hva blir annerledes enn med én? # Tingene kan få to skygger, en fra hver lampe # Skyggene forsvinner helt fra tingene i rommet|Alle skyggene faller mot den sterkeste lampen|Horisontlinjen må tegnes to ganger # Der de to skyggene overlapper, blir det mørkest. # Stå under to gatelykter i tankene. Hva ser du på bakken?
345 # Hvilken tegning er vanskeligst å få til å se **ekte** ut, og hvorfor? # Et bilde satt sammen av to foto med lys fra hver sin side, fordi skyggene er uenige # Et bilde i svart-hvitt, fordi det mangler farger|Et bilde med lav horisont, fordi himmelen er stor|Et bilde med tåke, fordi detaljene mangler # Vi merker fort at noe er galt når lyset ikke stemmer. Slik kan du også avsløre redigerte bilder. # Hva må være likt i hele bildet?
45 # Du skal vise at et tårn er **enormt**. Hvilke valg passer best sammen? # Lav horisont, en liten person ved foten og blekere topp # Høy horisont, en stor person foran og skarp topp|Horisont midt på og ingenting ved siden av tårnet|Lav horisont og alt i samme størrelse og farge # Vi ser opp på tårnet, personen gir målestokk, og luftperspektivet gjør at toppen virker langt unna. # Hva sier noe om størrelse, og hva sier noe om avstand?
45 # I japanske tresnitt fra 1800-tallet er flatene ofte jevnt farget, uten skygge. Hvordan viser de likevel dybde? # Med overlapping, størrelse og plassering # Med reflekslys og kjerneskygge på alle tingene|Med to forsvinningspunkter i hvert eneste bilde|De viser aldri dybde # I «Den store bølgen» er fjellet Fuji lite fordi det er langt borte. Mange kunstnere i Europa lærte av slike bilder. # Tenk på bølgen og fjellet. Hva er størst? # verk:bolgen
`);
const roP = lesP(`
123 # Skyggen faller bort fra lyset # Skyggen faller mot lyset
123 # Det som er langt borte, tegnes mindre # Det som er langt borte, tegnes større
12345 # Når sola står lavt, blir skyggene lange # Når sola står høyt, blir skyggene lange
12345 # Fjerne fjell ser blåere og blekere ut # Fjerne fjell ser mørkere og skarpere ut
2345 # En sirkel sett på skrå blir en ellipse # En sirkel sett på skrå blir en firkant
2345 # En skygge kan ha farge, for eksempel blå på snø # En skygge er alltid helt svart
2345 # Skyggen følger formen på det den faller på # Skyggen er alltid flat og rett
345 # Veggene i et rom har ofte ulik lyshet # Alle veggene i et rom har alltid samme lyshet
345 # Lys og skygge kan vise form uten en eneste omrissstrek # En form må ha omriss rundt for å synes
345 # Et bilde kan være flatt med vilje # Et bilde uten dybde er en feil
45 # Reflekslyset er svakere enn høylyset # Reflekslyset er det sterkeste lyset på kula
`);
const BUNNL = `<path d="M0 96H240" stroke="#8a8377" stroke-width="1.4"/><circle cx="22" cy="20" r="10" fill="#ffd84a" stroke="#c78a00" stroke-width="1.6"/>`;
const roLag = tegnsel([
  { g: "123", sp: "Lampa er tegnet. Tegn en **boks**, en **kule** og en **stolpe** på bordet, med lys og skygge som passer til lampa.", o: { format: "liggende", farger: ["svart", "grå", "brun"], bunn: BUNNL }, sjekk: ["Alle skyggene på bordet faller bort fra lampa", "Hver ting har en lys og en mørk side", "Kula har en myk overgang"], hint: "Bestem først hvilken side av hver ting som vender mot lampa.", los: { t: "Skyggene i denne tegningen er enige om hvor lyset står:", f: LYSROM({ lys: "venstre", bokst: false }) } },
  { g: "2345", sp: "Tegn **tre glass** i ulik høyde: ett over øyehøyde, ett midt på og ett under. Linjen er øyehøyden din.", o: { format: "liggende", farger: ["svart", "blå"], bunn: `<path d="M0 74H240" stroke="#d6336c" stroke-width="1.6" stroke-dasharray="6 5"/>` }, sjekk: ["Kanten som ligger ved linjen, er nesten flat", "Ellipsene blir rundere jo lenger de er fra linjen", "Sidene på glassene er like på høyre og venstre side"], hint: "Tegn ellipsene først, tynt, og bind dem sammen med loddrette streker.", los: { t: "Se hvordan ringene åpner seg:", f: SOYLE({ hy: 90, ringer: [40, 92, 180], vis: true }) } },
  { g: "345", sp: "Lag et **landskap i fire lag** med bare blyant eller én farge. Det bakerste laget skal være lysest.", o: { format: "liggende", farger: ["svart", "grå", "blå"] }, sjekk: ["Det er tydelig fire lag bak hverandre", "Lagene blir lysere bakover", "Bare det fremste laget har detaljer"], hint: "Begynn med det bakerste laget, og trykk nesten ikke på blyanten.", los: { t: "Peder Balke brukte nesten bare gråtoner, og likevel virker det langt inn til fjellet.", f: VERK("stetind") } }
]);
sjuende({
  id: "kh7-rom", kap: "Rom, lys og dybde", navn: "Lys, flate og dybde sammen", ikon: "💡", om: "Få et flatt ark til å se ut som et rom.",
  forklar: () => [
    { t: "Et ark er flatt. Likevel kan bildet se kilometer dypt ut. Bruegel malte dette i 1565. Følg stien i kornet innover, og se hva som skjer med fargene.", f: VERK("innhostning") },
    { t: "Fem grep som gir dybde:\n\n**størrelse**, **overlapping**, **plassering**, **linjer** som møtes, og **luftperspektiv**: lysere og blåere bakover.", f: F.bilde("dybdebilde", { utforsk: true }) },
    { t: "Én sol betyr at **alle** skyggene er enige. Den lyse siden vender mot sola, og slagskyggen faller bort.", f: LYSROM({ lys: "venstre", bokst: false }) },
    { t: "Prøv selv. Hvor må lyset stå for at skyggen skal bli lang og peke mot deg?", f: F.sim("lyskilde", { form: "alle" }) },
    { t: "Runde ting har **ellipser**. I øyehøyde er ringen flat som en strek. Jo lenger opp eller ned, desto rundere.", f: SOYLE({ hy: 100, ringer: [40, 104, 190], vis: true }) },
    { t: "Hammershøi trengte nesten ingen farger. Gråtonene forteller hvor vinduslyset treffer, og hvilke vegger som vender bort.", f: VERK("hammershoi") },
    { t: "**Lag selv:** Sett tre ting på et bord ved et vindu, slå av taklampa, og tegn dem med blyant på A3 i 90 minutter. Ta med veggen bak. Du har lyktes når **alle skyggene faller samme vei**, og en annen kan peke på hvor vinduet er uten å se rommet.", f: F.kroppsform("sylinder", { lys: "venstre", stil: "blyant" }) }
  ],
  oppgave: blanding(["LLTtHsKqqqprB", "LTtGESsKqqqpBeo", "LTGESsfKVqqqpBeo", "LEGSfvKVqqqpBeoL", "LESfvkVqqqqpBeo"], { L: roLys, T: roDyb.t, t: roKule.t, G: roDybTall, H: roHvor, E: roEll, S: roSimQ, s: roKurv.s, f: roKurv.f, v: roKurv.v, K: roKule.s, k: roKule.j, V: roVerk, B: roMal, e: roRegn, q: spm(roQ), p: sanne(roP, "Se for deg en lampe og noen ting på et bord."), r: roBegr.p, o: roLag }),
  rask: raskAv(`
Skygge på underlaget # slagskygge
Mørk side på tingen # egenskygge
Lyseste flekk # høylys
Sirkel på skrå # ellipse
Lys bakfra # motlys
Blåere langt borte # luftperspektiv
Noe dekker noe # overlapping
Nærmest i bildet # forgrunn
Lengst borte # bakgrunn
Lavt lys gir # lang skygge
Høyt lys gir # kort skygge
Hvor lys en farge er # valør
Horisonten er i # øyehøyde
`)
});

/* ---------- Bildeanalyse i fire steg ---------- */
const STEG4 = ["Beskriv", "Virkemidler", "Tolk", "Sammenheng"];
// b: det alle kan se, v: virkemiddel og hva det gjør, t: tolkning med grunn, s: noe man må vite eller slå opp
const AN = {
  kampen: { b: ["En hånd rekker ut brød gjennom en døråpning.", "Mange kvinner og barn står tett sammen i en snødekt gate.", "Den høyre delen av gata er nesten tom."], v: ["Trengselen på den ene siden og tomrommet på den andre gir sterk kontrast.", "Alle armene peker mot brødet og leder blikket dit.", "De kalde, grå fargene gjør gata rå og vinterlig."], t: ["Jeg tror maleren vil at vi skal reagere, fordi barna står bakerst og ser små og alene ut.", "Bildet kan handle om at noen har mye og andre lite, siden brødet kommer fra en person vi nesten ikke får se."], s: ["Christian Krohg malte bildet i 1888–89, da mange i Kristiania var fattige.", "Bildet er tre meter høyt og ble laget for at folk som hadde det godt, skulle se nøden."] },
  bolgen: { b: ["En stor, blå bølge krummer seg over tre smale båter.", "Langt bak ligger et lite fjell med snø på toppen.", "Folkene i båtene ligger bøyd framover."], v: ["Skummet er tegnet som klør, og det gjør bølgen truende.", "Fjellet er lite og bølgen stor, så avstanden blir tydelig.", "Bølgen danner en bue som leder blikket ned mot fjellet."], t: ["Bildet kan vise hvor små vi er mot naturen, fordi båtene nesten forsvinner i bølgen.", "Jeg får følelsen av at noe skjer i neste sekund, siden bølgen er frosset akkurat før den bryter."], s: ["Hokusai laget bildet omkring 1831 i en serie med Fuji som motiv.", "Bildet er et tresnitt med én plate for hver farge, så det kunne trykkes i mange eksemplarer."] },
  vinternatt: { b: ["Runde, snødekte fjell ligger bak en åpen slette.", "En stjerne lyser midt mellom toppene.", "Mørke trær står på begge sider."], v: ["Nesten hele bildet er blått, og det gir ro og kulde.", "Trærne på sidene virker som en ramme og fører blikket innover.", "Bildet er nesten symmetrisk om stjernen, og derfor virker det høytidelig."], t: ["Jeg synes bildet virker som et hellig sted, fordi en ensom stjerne lyser midt mellom toppene.", "Mennesket kan være borte med vilje, siden vi ikke ser en eneste person."], s: ["Harald Sohlberg så fjellene på en skitur i 1899, og maleriet ble ferdig i 1914.", "Motivet er fra Rondane, som senere ble Norges første nasjonalpark."] },
  hine: { b: ["Ei jente står alene ved en lang rekke maskiner.", "En voksen kvinne står lenger bak i det samme rommet.", "Maskinen har mange spoler på rad."], v: ["Linjene i maskinen løper innover og får rommet til å virke uten ende.", "Jenta er liten i forhold til maskinen, og det viser hvor stor arbeidsplassen er.", "Kameraet er i høyde med jenta, så vi møter henne som en likeverdig."], t: ["Fotografen vil nok at vi skal bry oss om barnet, fordi hun er skarpest og nærmest oss.", "Jeg tolker maskinen som sterkere enn barnet, siden den fyller mesteparten av bildet."], s: ["Lewis Hine tok bildet i 1908 for å vise at barn arbeidet i fabrikker.", "Bildene ble brukt i arbeidet for lover mot barnearbeid i USA."] },
  syk_pike: { b: ["Ei blek jente sitter i en stol med en hvit pute bak seg.", "Hun holder en rose som har mistet noen blader.", "Jenta ser rett på oss."], v: ["De mange hvite tonene gjør at ansiktet og rosen skiller seg ut.", "Hun sitter midt i bildet, rett forfra, og da er det vanskelig å se bort.", "Blikket er rettet mot oss, og det skaper kontakt."], t: ["Rosen kan være et symbol på at livet er skjørt, fordi bladene faller av mens vi ser på.", "Jeg tror hun er redd og modig på samme tid, siden blikket er alvorlig og helt stille."], s: ["Christian Krohg malte bildet i 1880–81, da mange barn døde av tuberkulose.", "Krohg hadde selv mistet en søster, så motivet lå nær ham."] },
  soverommet: { b: ["Et lite rom har en gul seng og to stoler.", "Veggene er blå, og det henger bilder på dem.", "Vinduet i enden av rommet er lukket."], v: ["Gult mot blått får sengen til å lyse.", "Mørke konturer rundt tingene gjør dem enkle og tydelige.", "Gulvet heller mot oss, så rommet virker litt skjevt."], t: ["Rommet kan virke ensomt, fordi alt er klart til bruk og ingen er der.", "Jeg synes det ser trygt ut, siden fargene er varme og tingene er runde og enkle."], s: ["Vincent van Gogh malte rommet han leide i Arles i Frankrike.", "Maleren skrev at fargene skulle gi en følelse av hvile."] },
  melkepiken: { b: ["En kvinne heller melk fra ei mugge.", "Det ligger brød på bordet.", "Det er et vindu til venstre i rommet."], v: ["Sidelyset fra vinduet former ansiktet og armene.", "Gult og blått ved siden av hverandre gjør figuren tydelig.", "Den tomme veggen gir ro og lar blikket hvile på henne."], t: ["Maleren kan ha villet vise at vanlig arbeid er viktig, fordi alt lyset er samlet om henne.", "Jeg får en rolig følelse, siden melkestrålen er det eneste som rører seg."], s: ["Johannes Vermeer malte bildet omkring 1660 i Nederland.", "På den tiden ville mange i nederlandske byer ha bilder av hverdagen hjemme på veggen."] },
  savio_sarvvis: { b: ["En mann holder igjen en rein med et tau.", "En annen mann kommer til med et tau i hendene.", "Det er lave fjell i bakgrunnen."], v: ["Det stramme tauet er en linje som binder mannen og dyret sammen.", "Mannen lener seg bakover, og den skrå kroppen viser kraft.", "Store, hvite flater får de svarte figurene til å tre tydelig fram."], t: ["De to virker like sterke, fordi begge lener seg like hardt hver sin vei.", "Kunstneren viser nok respekt for arbeidet, siden både mannen og dyret er tegnet så nøyaktig."], s: ["John Savio var samisk kunstner og laget bildet på 1920-tallet.", "Bildet er et tresnitt, og tittelen er på samisk."] }
};
const anAlle = Object.entries(AN).flatMap(([id, a]) => ["b", "v", "t", "s"].flatMap((k, i) => a[k].map(t => ({ id, i, t }))));
const HVORFOR4 = ["Dette kan alle se, uten å mene eller vite noe.", "Setningen sier **hvordan** bildet er laget, og hva det gjør med oss.", "Dette er en mening, og den har en grunn i bildet.", "Dette må du vite eller slå opp. Det står ikke i selve bildet."];
const anSteg = (n, r) => { const x = r.av(anAlle.filter(y => n > 1 || y.i !== 1)); return { type: "valg", sp: `Hvilket steg i analysen hører denne setningen til?\n\n«${x.t}»`, fig: VERK(x.id), valg: STEG4, svar: STEG4[x.i], hint: "Kan alle se det? Handler det om hvordan bildet er laget? Er det en mening? Eller må du slå det opp?", losning: `**${STEG4[x.i]}**. ${HVORFOR4[x.i]}` }; };
const anVelg = (n, r) => { const id = r.av(Object.keys(AN)), K = ["b", "v", "t", "s"], i = n < 3 ? r.av([0, 2, 0, 3]) : r.hel(0, 3), SP = ["er en **beskrivelse** som alle kan være enige i", "forklarer et **virkemiddel**", "er en **tolkning** med grunn", "gir **sammenheng**: noe du må vite om tiden eller kunstneren"]; const f = [0, 1, 2, 3].filter(j => j !== i).map(j => [r.av(AN[id][K[j]]), `Den setningen hører til «${STEG4[j]}».`]); return { type: "valg", sp: `Hvilken setning ${SP[i]}?`, fig: VERK(id), svar: r.av(AN[id][K[i]]), feil: f.map(x => x[0]), hvis: Object.fromEntries(f), hint: ["Let etter setningen uten «jeg tror», årstall og forklaringer.", "Let etter ord som linje, farge, lys, størrelse eller blikk, og hva de gjør.", "Let etter en mening og ordet «fordi» eller «siden».", "Let etter årstall, sted eller noe om livet på den tiden."][i], losning: HVORFOR4[i] }; };
const anRek = (n, r) => { const id = r.av(Object.keys(AN)); return { type: "rekke", sp: "Sett setningene i rekkefølge, så de blir en god analyse: **beskriv, virkemidler, tolk, sammenheng**.", fig: VERK(id, { maks: 260 }), svar: ["b", "v", "t", "s"].map(k => r.av(AN[id][k])), hint: "Begynn med det alle kan se.", losning: "Beskriv først, så virkemidlene, så hva du mener, og til slutt tiden bildet er fra. Da kan den som leser, følge hvordan du kom fram til meningen din." }; };
const anSort = (n, r) => { const id = r.av(Object.keys(AN)), br = n < 3 ? [0, 2] : r.trekk([0, 1, 2, 3], 3).sort(), K = ["b", "v", "t", "s"]; const t = br.flatMap(i => r.trekk(AN[id][K[i]], 2).map(x => [x, br.indexOf(i)])); return { type: "sorter", sp: `Setninger om ${TITTEL(id)}. Hvilket steg hører de til?`, fig: VERK(id, { maks: 260 }), kurver: br.map(i => STEG4[i]), ting: r.bland(t), hint: "«Beskriv» er det alle kan se. «Tolk» er en mening med en grunn.", losning: br.map((i, j) => `**${STEG4[i]}:** ${t.filter(x => x[1] === j).map(x => x[0]).join(" ")}`).join("\n") }; };
const anTrykk = (n, r) => { const [b, k, sp, hint, los] = r.av([
  ["verk_kampen", "brod", "Trykk på det alle armene strekker seg mot.", "Følg armene med øynene.", "Armene er linjer som leder blikket mot brødet."], ["verk_kampen", "barn", "Trykk på dem som er **minst** og må vente lengst.", "Let nederst i bildet.", "Barna står nederst i køen. Krohg har plassert dem nær oss, så vi ikke kan overse dem."], ["verk_kampen", "gate", "Trykk på **tomrommet** som gir kontrast til trengselen.", "Hvor er det nesten ingen mennesker?", "Den tomme gata gjør at trengselen virker enda tettere."],
  ["verk_nattevakten", "jente", "Trykk på den lille, **lyse figuren** som ikke er kledd som soldat.", "Let etter en gul drakt til venstre for midten.", "Jenta i gult er liten, men lyset gjør at vi oppdager henne."], ["verk_nattevakten", "kaptein", "Trykk på den mørkkledde mannen som **inviterer oss inn** med hånden.", "Han står foran, midt i bildet.", "Hånden til kapteinen peker framover, og skjerfet er sterkt rødt."],
  ["verk_bolgen", "fuji", "Trykk på det som får bølgen til å virke **enorm**.", "Hva er egentlig stort, men tegnet lite?", "Vi vet at Fuji er et høyt fjell. Når det er mindre enn bølgen, blir bølgen enorm."], ["verk_bolgen", "skum", "Trykk på det som er tegnet som **klør**.", "Se på kanten av bølgen.", "Skummet ligner klør, og det gjør naturen levende og truende."],
  ["verk_paris_regn", "stolpe", "Trykk på det som **deler bildet i to**.", "Let etter en loddrett linje.", "Lyktestolpen deler bildet, og folkene får hver sin halvdel."], ["verk_paris_regn", "brostein", "Trykk på mønsteret som viser **dybde** på bakken.", "Hva blir mindre og mindre innover?", "Brosteinene er store foran og små bak."],
  ["verk_melkepiken", "melk", "Trykk på det **eneste som beveger seg**.", "Alt annet står stille.", "Den tynne melkestrålen gjør at vi nesten hører stillheten i rommet."], ["verk_melkepiken", "vindu", "Trykk på det som gir **alt lyset** i bildet.", "Hvilken side av kvinnen er lysest?", "Sidelyset fra vinduet former hele figuren."],
  ["verk_danseklassen", "gulv", "Trykk på det store **tomrommet** i bildet.", "Hvor er det plass til å danse?", "Det tomme gulvet gir luft og leder blikket bakover."], ["verk_brudeferd", "kirke", "Trykk på det som viser at bildet er lagt til **Norge i gamle dager**.", "Let etter en bygning med spisse tak.", "En stavkirke hører til norsk middelalder. Bildet ble malt i 1848, da mange ville vise fram det norske."]
]); return { type: "trykk", sp, bilde: b, svar: k, blant: Object.keys(BILDER[b].deler), hint, losning: { t: los, f: F.bilde(b, { navn: [k], lys: [k] }) } }; };
const anMedie = (n, r) => { const kt = r.av(Object.keys({ tredel: 1, symmetri: 1, tomrom: 1 })), V = [
  () => ["På en filmplakat er helten tatt fra denne vinkelen. Hva gjør det?", F.kameravinkel("frosk"), "Personen virker større og mektigere", ["Personen virker liten og redd", "Personen virker lenger unna", "Personen ser ut til å sove"], "Når kameraet ser opp, ruver personen over oss. Det heter froskeperspektiv."],
  () => ["En reklame mot mobbing bruker denne vinkelen. Hva gjør det med personen?", F.kameravinkel("fugl"), "Personen virker mindre og mer sårbar", ["Personen virker sterkere enn alle andre", "Personen får bedre tid", "Personen blir morsommere"], "Når kameraet ser ned, blir personen liten i bildet. Det heter fugleperspektiv."],
  () => ["En avis velger dette utsnittet av en hund på et dyrehjem. Hva trekker det fram?", F.utsnitt("hund"), "Hva utsnittet tar med, bestemmer hva vi legger merke til", ["At bildet er tatt om natten", "At hunden er større enn et hus", "At fotografen har klippet hunden"], "Utsnittet er et valg. Det som er utenfor, får vi ikke vite noe om."],
  () => ["Hva leser du **først** på denne plakaten?", F.plakat("konsert", "god"), "Ordet «Konsert»", ["Klokkeslettet", "Hvem som slipper gratis inn", "Datoen"], "Størst, sterkest farge og øverst: da kommer det først. Det heter hierarki."],
  () => ["Hva er tydeligst i oppbygningen av dette bildet?", F.komposisjon(kt, "fyr"), { tredel: "Motivet står en tredel inn fra kanten", symmetri: "Motivet er midt i, og sidene er like", tomrom: "Motivet er lite og har mye luft rundt seg" }[kt], [...["Motivet står en tredel inn fra kanten", "Motivet er midt i, og sidene er like", "Motivet er lite og har mye luft rundt seg"].filter((_, i) => i !== { tredel: 0, symmetri: 1, tomrom: 2 }[kt] && !(kt === "tomrom" && i === 0) && !(kt === "tredel" && i === 2)), "Motivet er dekket av noe i forgrunnen", "Motivet er sett rett ovenfra"], "Plasseringen er et valg fotografen gjør. Den styrer om bildet virker rolig, spennende eller ensomt."]
]; const [sp, fig, svar, feil, los] = r.av(V.filter((_, i) => i !== 2))(); return { type: "valg", sp, fig, svar, feil: r.trekk(feil, 3), hint: "Tenk på hva **valget** gjør med den som ser.", losning: los }; };
const anBegr = begreper(`
beskrive # si hva alle kan se, uten å mene noe # 12345
virkemiddel # noe kunstneren bruker for å få til en virkning # 12345
tolke # si hva du tror bildet betyr, og hvorfor # 12345
sammenheng # tiden, stedet og grunnen til at bildet ble laget # 12345
komposisjon # hvordan delene er plassert i bildet # 12345
blikkfang # det du ser først # 1234
symbol # noe som står for noe annet # 12345
motiv # det bildet viser # 1234
målgruppe # de som bildet er laget for # 2345
avsender # den som står bak bildet # 2345
denotasjon # det bildet rent faktisk viser # 345
konnotasjon # det vi kommer til å tenke på # 345
negativ form # tomrommet rundt motivet # 345
begrunnelse # det i bildet som støtter meningen din # 12345
`);
const anQ = lesQ(`
12 # Hva gjør du **aller først** når du analyserer et bilde? # Ser lenge og sier hva du ser # Sier om bildet er pent eller ikke|Leser om livet til kunstneren|Bestemmer hva bildet betyr # Ser du godt etter først, finner du mer å bygge meningen din på. # Hva kan du gjøre uten å vite noe?
12 # Hvilken setning kan **alle** være enige i? # Himmelen er rød # Himmelen er skummel|Himmelen er for sterk|Himmelen er best # Farge kan alle se. Om noe er skummelt, er en mening. # Hvilken setning kan du sjekke med øynene? # verk:skrik
12 # Hvilken setning er en **tolkning**? # Personen er redd # Personen har hendene ved ansiktet|Det går to personer lenger bak|Rekkverket går på skrå # Vi ser munnen og hendene, men at personen er redd, er noe vi tolker. # Hva kan du ikke se direkte? # verk:skrik
123 # Hva gjør en tolkning **god**? # Den peker på noe i bildet # Den er den samme som læreren har|Den er så lang som mulig|Den bruker vanskelige ord # To personer kan tolke ulikt, og begge kan ha gode grunner. # Hva spør du om når noen sier «jeg synes det er trist»?
123 # To elever tolker det samme bildet ulikt. Begge peker på noe i bildet. Hva er riktig å si? # Begge tolkningene kan være gode # Bare den ene kan ha rett|Da må bildet være dårlig laget|Tolkningene teller ikke før de er like # Kunst kan romme flere meninger. Det er begrunnelsen som avgjør om tolkningen holder. # Finnes det én fasit på hva et bilde får deg til å føle?
234 # Hvilken tolkning er **best begrunnet**? # Gutten savner noen, for han ser ut av vinduet og holder et brev # Gutten savner noen, for det føler jeg bare|Gutten savner noen, for det er ganske vanlig i bilder|Gutten savner noen, for slik er det alltid # Bare den første viser til noe du kan finne i bildet. # Hvilken setning kan du sjekke ved å se på bildet?
234 # «Bildet er blått.» Hva mangler for at dette skal bli en setning om **virkemidler**? # Hva det blå gjør med stemningen # Hvilket år det ble malt|Hvor mye bildet kostet|Hva kunstneren het # Et virkemiddel er noe som virker. Si både hva du ser, og hva det gjør. # Et virkemiddel skal ha en virkning.
234 # Hvilket spørsmål hører til steget **sammenheng**? # Hvem var bildet laget for? # Hvilke farger er brukt?|Hvor er blikkfanget?|Hvor mange personer er det? # Sammenheng handler om tid, sted, avsender og mottaker. Det må du ofte slå opp. # Hva kan du ikke finne ut bare ved å se?
234 # Du analyserer en **reklame**. Hvilket spørsmål er ekstra viktig? # Hva vil avsenderen at jeg skal gjøre? # Er bildet trykt på tykt papir?|Hvor lenge har fotografen jobbet med dette?|Hvor mange ord er det i den minste teksten? # Reklame har et mål. Når du vet hva målet er, ser du virkemidlene tydeligere. # Hvorfor betaler noen for at du skal se bildet?
345 # Hva er forskjellen på **denotasjon** og **konnotasjon**? # Det bildet viser, og det vi tenker på # Det kunstneren kan, og det vi kan|Det som er foran i bildet, og det som er bak|Det som er malt, og det som er fotografert # Et foto av en hvit due viser en fugl. Mange tenker på fred. # Tenk på bildet av en rød rose.
345 # En hvit due i et bilde får mange i Norge til å tenke på fred. Hva må du huske? # Symboler kan bety ulike ting ulike steder # Duer betyr alltid fred, i alle land og til alle tider|Bare kunstneren får lov til å tolke en due|En due er alltid bare en fugl # Meningen i et symbol er noe folk har lært. Derfor er sammenhengen viktig. # Er alle vokst opp med de samme fortellingene?
345 # Du leser at en maler var trist det året bildet ble malt. Hva kan du **ikke** slutte? # At bildet må handle om sorgen # At det kan ha påvirket maleren|At maleren levde det året|At bildet er malt i en vanskelig tid # Livet til en kunstner kan gi en ledetråd, men det er ikke bevis for hva bildet betyr. # Hva er mulig, og hva er sikkert?
345 # Det samme fotoet står i to aviser, beskåret på to måter. Hvorfor kan de **si ulike ting**? # Utsnittet bestemmer hva vi får vite # Foto kan ikke lyve, så de sier det samme|Avisene må ha brukt to forskjellige kameraer|Bare bildeteksten har betydning for leseren # En person som ser ensom ut, kan stå midt i en gjeng rett utenfor kanten. # Hva kan ha vært utenfor bildet?
345 # Hvilken setning er en god **avslutning** på en analyse? # Blikket og den tomme gata gjør at jeg får dårlig samvittighet, og det tror jeg var meningen # Det var alt jeg så på bildet, og nå er jeg ferdig med oppgaven min|Bildet er veldig kjent og henger på et stort museum i Oslo sentrum|Bildet er bra, for det er malt av en dyktig person # Avslutningen samler det du har sett, og sier hva du mener. # Hvilken setning knytter sammen det du så, og det du mener?
45 # Et maleri ble hånet da det kom, og er i dag elsket. Hva er den beste forklaringen? # Synet på kunst endrer seg med tiden # Fargene i maleriet har blitt penere med årene|Folk så dårligere før i tiden enn vi gjør nå|Museene bestemmer hva alle skal like # Vi ser alltid med øynene til vår egen tid. Det gjelder også deg. # Er det bildet eller de som ser, som har forandret seg?
45 # Du skal analysere et bilde fra en kultur du kjenner lite til. Hva er klokt? # Finne ut hva de som laget det, sier om det # Tolke det akkurat som et bilde fra Norge|La være å beskrive hva du ser|Spørre en venn som heller ikke vet # Da slipper du å gjette på symboler og bruk. Museer og kunstnere fra stedet er gode kilder. # Hvem vet mest om hva tegnene betyr?
45 # Hvilken påstand om «Kampen for tilværelsen» trenger en **kilde**? # Krohg ville at folk med penger skulle se nøden # Det står flest folk på den ene siden|Fargene er kalde og grå|Jeg synes hånden med brødet ser fjern ut # Hva en kunstner ville, kan vi ikke se. Da må vi ha det fra brev, bøker eller museet. # Hva kan verken sees eller føles? # verk:kampen
`);
const anP = lesP(`
123 # Beskriv først, og tolk etterpå # Tolk først, og se etterpå
123 # En tolkning trenger en grunn i bildet # En tolkning trenger aldri en grunn
123 # Farger, lys og linjer er virkemidler # Årstallet og museet er virkemidler
12345 # To gode tolkninger kan være ulike # Det finnes alltid bare én riktig tolkning
2345 # Reklame kan analyseres på samme måte som malerier # Bildeanalyse gjelder bare gamle malerier
2345 # Tomrom i et bilde kan være et virkemiddel # Tomrom betyr at kunstneren ikke ble ferdig
2345 # Du kan like et bilde og likevel se kritisk på det # Liker du et bilde, kan du ikke analysere det
345 # Et symbol kan ha ulik betydning på ulike steder # Et symbol betyr det samme over hele verden
345 # Hva kunstneren ville, må du ha en kilde på # Hva kunstneren ville, kan alle se i bildet
345 # Utsnittet kan forandre hva et foto forteller # Et foto viser alltid hele sannheten
45 # Konnotasjoner er det vi kommer til å tenke på # Konnotasjoner er fargene i bildet målt nøyaktig
`);
const anLag = tegnsel([
  { g: "123", sp: "Lag en rask **skisse av oppbygningen** i bildet: bare de store formene, og én pil som viser hvor blikket går.", o: { format: "staaende", farger: ["svart", "rød"], forlegg: VERK("kampen", { maks: 260 }) }, sjekk: ["Du har tegnet høyst sju store former", "Det tomme området er med", "Pilen ender ved det du mener er viktigst"], hint: "Knip øynene nesten igjen, så ser du bare de store flatene.", los: { t: "Mange lar pilen følge armene mot brødet. Det viktigste er at du kan forklare din pil.", f: F.bilde("verk_kampen", { navn: ["brod", "gate"], lys: ["brod"] }) } },
  { g: "345", sp: "Tegn det samme motivet **to ganger**, en person på en benk: først så personen virker **mektig**, så **ensom**.", o: { format: "liggende", farger: ["svart", "blå", "rød"], bunn: `<path d="M120 0V200" stroke="#8a8377" stroke-width="1.4"/>` }, sjekk: ["Størrelsen på personen er ulik i de to rutene", "Du har brukt vinkel eller tomrom med vilje", "Du kan si hva du endret, og hva det gjør"], hint: "Hvor stor er personen, og hvor mye luft er det rundt?", los: { t: "Tomrom er et sterkt virkemiddel. Se hva plasseringen gjør her:", f: kol(F.komposisjon("symmetri", "person"), F.komposisjon("tomrom", "person")) } }
]);
sjuende({
  id: "kh7-bildeanalyse", kap: "Bilder som påvirker", navn: "Bildeanalyse i fire steg", ikon: "🔎", om: "Beskriv, finn virkemidlene, tolk og se sammenhengen.",
  forklar: () => [
    { t: "Se på bildet i ett minutt før du leser videre. Hva skjer her?", f: VERK("kampen") },
    { t: "**1. Beskriv.** Si bare det alle kan se: Mange kvinner og barn trenger seg sammen. En hånd rekker ut brød. Gata bak er nesten tom.", f: F.bilde("verk_kampen", { utforsk: true }) },
    { t: "**2. Virkemidler.** Hvordan er det laget, og hva gjør det?\n\nArmene er linjer mot brødet. Trengsel mot tom gate gir kontrast. Kalde farger gjør det rått.", f: F.bilde("verk_kampen", { navn: ["brod", "gate"], lys: ["brod", "gate"] }) },
    { t: "**3. Tolk.** Hva tror du det handler om, og **hvorfor**?\n\n«Jeg tror maleren vil at vi skal reagere, fordi barna står bakerst og må vente.»", f: F.bilde("verk_kampen", { navn: ["barn"], lys: ["barn"] }) },
    { t: "**4. Sammenheng.** Hvem laget det, når og for hvem?\n\nChristian Krohg malte det i 1888–89. Mange i Kristiania var fattige, og han ville at de som hadde det godt, skulle se det.", f: VERK("kampen", { maks: 220 }) },
    { t: "Stegene virker også på reklame, foto og filmplakater. Da er spørsmålet: Hva vil avsenderen at jeg skal **gjøre**?", f: F.plakat("konsert", "god") },
    { t: "**Lag selv:** Velg et bilde du møter i dag: en reklame, et omslag eller et foto. Skriv to setninger til hvert av de fire stegene på 45 minutter, og les dem for en annen. Du har lyktes når hver mening har et **fordi** som peker på noe i bildet.", f: F.komposisjon("tomrom", "person") }
  ],
  oppgave: blanding(["AATTQVqqqpbL", "AAVTTMRqqqpbL", "AVVTSMRKqqqpbL", "AVSSMRKKqqqpbL", "VVSRMKKqqqpqbL"], { A: anSteg, V: anVelg, R: anRek, S: anSort, T: anTrykk, M: anMedie, Q: anSort, K: flett([anBegr], "o"), b: anBegr.p, q: spm(anQ), p: sanne(anP, "Tenk på de fire stegene."), L: anLag }),
  rask: raskAv(`
Det alle kan se # beskrive
Si hva det betyr # tolke
Tid og sted # sammenheng
Linje, lys og farge # virkemidler
Det du ser først # blikkfang
Plasseringen i bildet # komposisjon
Noe som står for noe # symbol
Den som står bak # avsender
De det er laget for # målgruppe
Tomrommet # negativ form
Det bildet viser # motiv
Hver mening trenger # en grunn
`)
});

/* ---------- Redigerte bilder og bilder laget med KI ---------- */
// Et innlegg slik det kan se ut på mobilen. merke: "Retusjert person" i hjørnet
const INNLEGG = ({ bilde, navn, tekst, merke = "" }) => `<div style="max-width:300px;margin:0 auto;background:#fff;color:#1d1a2f;border:2px solid #1d1a2f;border-radius:16px;overflow:hidden;text-align:left;font-size:15px;line-height:1.35"><div style="padding:8px 12px;font-weight:700">${navn}</div><div style="position:relative">${bilde}${merke ? `<span style="position:absolute;left:6px;top:6px;width:30%;aspect-ratio:1;border-radius:50%;background:#fff;border:2px solid #1d1a2f;display:flex;align-items:center;justify-content:center;text-align:center;font-size:11px;font-weight:700;line-height:1.1">${merke}</span>` : ""}</div><div style="padding:8px 12px 10px">${tekst}</div></div>`;
FIG.merke = () => INNLEGG({ navn: "Annonse", bilde: F.ansiktsuttrykk("glad", { person: 4 }), tekst: "Ny krem. Kjøp i dag!", merke: "Retusjert person" });
FIG.innlegg = (k, navn, tekst) => INNLEGG({ navn, tekst, bilde: k === "strand" || k === "fjell" ? F.scene(k) : F.utsnitt(k) });
const blKlipp = (n, r) => { const lys = r.av(["venstre", "høyre"]), feil = r.hel(0, 2), orden = r.bland([0, 1, 2]), slag = n < 3 ? "slag" : r.av(["slag", "side"]); return { type: "valg", sp: "En av tingene er **klippet inn** fra et annet bilde. Hvilken?", fig: LYSROM({ lys, feil, slag, orden }), valg: ["A", "B", "C"], svar: "ABC"[feil], hint: "Finn sola. Er alle enige om hvor lyset kommer fra?", losning: { t: "Lyset stemmer ikke på den som er klippet inn. Et ekte bilde med én sol har skygger som er enige. Husk at en god redigering kan ha riktige skygger også.", f: LYSROM({ lys, orden }) } }; };
const blMerke = kurvene(["Skal ha merket", "Trenger ikke merket"], `
0 # midjen til modellen er gjort smalere # Kroppens fasong er endret. # 12345
0 # lårene er gjort tynnere med en app # Kroppens størrelse er endret. # 12345
0 # musklene er gjort større på skjermen # Kroppens fasong er endret. # 12345
0 # en kvise er visket bort i en annonse # Huden er endret. Også små endringer teller. # 2345
0 # et filter glatter huden til influenseren i en betalt video # Betalt innhold er reklame, og filteret endrer huden. # 2345
0 # leppene er gjort større etter at bildet ble tatt # Kroppens fasong er endret. # 2345
0 # KI har gjort armene til en ekte modell lengre # En ekte kropp er endret. Da spiller det ingen rolle hvilket verktøy som er brukt. # 345
0 # rynkene er dempet i en reklame for krem # Huden er endret. # 2345
1 # håret er farget rødt på skjermen # Hårfarge er unntatt fra regelen. # 2345
1 # bakgrunnen er byttet ut med en strand # Regelen gjelder kroppen, ikke bakgrunnen. # 12345
1 # modellen har sminke på når bildet blir tatt # Det er ikke gjort etterpå på skjermen. # 12345
1 # hele bildet er gjort litt lysere # Vanlig justering av lys trenger ikke merkes. # 12345
1 # fotografen brukte en stor lampe # Lys før bildet tas, er ikke retusj. # 12345
1 # tennene er gjort hvitere på skjermen # Farge på tenner, hår og øyne er unntatt. # 345
1 # buksa er byttet til en annen farge på skjermen # Klærne er ikke kroppen. # 1234
`, { sp: "Dette er **reklame** i Norge. Må den ha merket «Retusjert person»?", en: t => `I en norsk reklame er dette gjort:\n\n**${t}**.\n\nMå reklamen ha merket «Retusjert person»?`, alle: (k, i) => i ? "Velg det som **ikke** trenger merket «Retusjert person» i en reklame." : "Velg det som **må** ha merket «Retusjert person» i en reklame.", hint: "Regelen handler om kroppens fasong, størrelse og hud." });
const blSjekk = kurvene(["Hjelper deg å sjekke", "Er ikke noe bevis"], `
0 # se hvem som la ut bildet først # Den som la det ut først, vet mest om hvor det kommer fra. # 12345
0 # lete etter saken hos flere aviser du stoler på # Skjer det noe stort, skriver flere om det. # 12345
0 # gjøre et omvendt bildesøk # Da kan du finne et eldre bilde eller den hele utgaven. # 12345
0 # se om bildet er brukt før med en annen tekst # Gamle bilder blir ofte brukt på nytt om noe annet. # 2345
0 # lete etter dato og sted # Uten tid og sted vet du lite. # 12345
0 # spørre en faktasjekker eller en voksen du stoler på # Det er lov å si «jeg vet ikke ennå». # 1234
0 # sjekke om sted og vær stemmer med det som blir fortalt # Skilt, hus og årstid kan avsløre et galt sted. # 345
1 # at bildet er veldig skarpt # KI og redigering kan gi helt skarpe bilder. # 12345
1 # at mange har delt det # Mange kan dele noe som er feil. # 12345
1 # at hendene på bildet ser riktige ut # Mangel på feil beviser ingenting. # 2345
1 # at en venn sendte det # Vennen kan ha blitt lurt. # 12345
1 # at du blir sint når du ser det # Sterke følelser gjør at vi deler før vi tenker. # 2345
1 # at det står «ekte bilde» under # Det kan hvem som helst skrive. # 12345
1 # at det passer med det du trodde fra før # Da er det ekstra lett å bli lurt. # 345
`, { sp: "Du ser et utrolig bilde på mobilen. Hva hjelper deg å finne ut om det er sant?", en: t => `Et utrolig bilde dukker opp på mobilen.\n\nEr dette en hjelp, eller er det ikke noe bevis: **${t}**?`, alle: (k, i) => i ? "Velg det som **ikke** er noe bevis for at et bilde er ekte." : "Velg det som **hjelper deg å sjekke** et bilde.", hint: "Handler det om kilden, eller bare om hvordan bildet ser ut og føles?" });
const blDele = kurvene(["Spør først", "Ikke del det", "Greit å dele"], `
0 # et bilde der en venn er tydelig med # Den som er med, bestemmer. For barn må foresatte også si ja. # 12345
0 # en film der læreren synes godt # Voksne skal også spørres. # 12345
0 # klassebildet i en lukket gruppe # Regelen gjelder i lukkede grupper også. # 2345
0 # et bilde en annen har tatt av deg og en kompis # Både den som tok bildet, og kompisen har noe å si. # 2345
0 # et KI-bilde du har lyst til å lage av storesøsteren din # Bilder av folk du kjenner, krever et ja, også når de er laget med KI. # 2345
0 # en tegning klassekameraten har laget # Den som har laget noe, har rett til å bli spurt. # 1234
1 # et bilde av noen som gråter eller sover # Det kan såre, og det er vanskelig å få bort. # 12345
1 # et bilde du har fått beskjed om å slette # Et nei er et nei, også hvis de først sa ja. # 12345
1 # et KI-bilde som skal få en i klassen til å se dum ut # Det kan være mobbing, og det kan også være ulovlig. # 12345
1 # et privat bilde noen har sendt videre til deg # Sier du nei til å sende det videre, hjelper du. # 12345
2 # et bilde av din egen skulptur # Du har laget den selv. # 12345
2 # et bilde av solnedgangen uten folk # Ingen personer er med. # 12345
2 # et foto av et maleri fra 1600-tallet, med kilde # Verket er falt i det fri, og kilden er med. # 345
2 # et KI-bilde av en drage, med teksten «laget med KI» # Ingen ekte personer, og du sier hvordan det er laget. # 2345
`, { sp: "Hva gjør du før du deler?", en: t => `Du har **${t}**. Hva er riktig?`, alle: k => ({ "Spør først": "Når må du **spørre først**?", "Ikke del det": "Hva skal du **ikke dele**?", "Greit å dele": "Hva er **greit å dele** uten å spørre noen?" })[k], hint: "Er det en person på bildet? Hvem har laget det? Kan det såre noen?" });
const blBegr = begreper(`
retusjere # endre detaljer i et bilde etter at det er tatt # 12345
beskjære # klippe bort en del av bildet # 12345
filter # ferdig endring som legges over hele bildet # 1234
generativ KI # program som lager nye bilder ut fra mønstre i svært mange eksempler # 12345
ledetekst # det du skriver for å få KI til å lage et bilde # 12345
deepfake # bilde, lyd eller film som viser en ekte person si eller gjøre noe som aldri har skjedd # 12345
samtykke # at noen sier ja, og kan ombestemme seg # 12345
kilde # der bildet kommer fra # 1234
omvendt bildesøk # å søke med et bilde i stedet for med ord # 2345
fotomontasje # flere foto satt sammen til ett bilde # 345
manipulere # endre noe for å lure eller påvirke # 2345
bildetekst # setningen under bildet som styrer hvordan vi leser det # 345
`);
const blInnl = (n, r) => { const V = [
  ["strand", "sommerfakta", "Hai rett ved badestranda i dag! Del med alle!!!", "Hva gjør du **først**?", "Sjekker om aviser eller kommunen har meldt om det", ["Deler det fort, for det kan være farlig", "Ser om bildet har fine farger", "Teller hvor mange som har likt det"], "Er det sant, finner du det hos flere. Utropstegn og «del med alle» skal få deg til å skynde deg."],
  ["fjell", "turogtoppen", "Slik så det ut på fjellet i morges.", "Det er november og snø i hele området. Hva på bildet gjør deg **mistenksom**?", "Gresset er grønt og trærne har sommerfarge", ["Det går en person på stien", "Himmelen er blå", "Det er et hus i bakgrunnen"], "Årstiden på bildet passer ikke med teksten. Bildet kan være ekte, men tatt en annen gang."],
  ["hund", "dyrehjelpen_gi_naa", "Denne hunden fryser. Send penger i kveld!", "Hva er **lurest** å gjøre?", "Finne ut hvem som står bak, sammen med en voksen", ["Sende litt penger med en gang for sikkerhets skyld", "Dele det videre og la andre sjekke", "Skrive en lei kommentar under"], "Bilder av dyr og barn vekker sterke følelser. Lurere bruker det. Sjekk avsenderen før du gjør noe."],
  ["fjell", "Ditt feriested", "Bestill nå! Utsikten fra alle hyttene våre.", "Dette er en **annonse**. Hva bør du lure på?", "Om det finnes et bilde tatt fra hyttevinduet", ["Om fjellet har et navn", "Om personen på bildet er ferdig med turen", "Om skyene er lette å tegne"], "Bildet kan være ekte og likevel gi et galt inntrykk. Spør hva som ikke er vist."],
  ["strand", "kunst_av_alex", "Laget med KI. Jeg ba om: en travel strand i tegneseriestil.", "Hva er **bra** med dette innlegget?", "Det sier at bildet er laget med KI, og hvordan", ["Det skjuler hvem som har lagt det ut", "Det lover at alt på bildet har skjedd", "Det ber folk om å dele fort"], "Da slipper andre å gjette, og ingen blir lurt."]
]; const [b, navn, tekst, sp, svar, feil, los] = r.av(V.filter((_, i) => n > 2 || i !== 3)); return { type: "valg", sp, fig: FIG.innlegg(b, navn, tekst), svar, feil, hint: "Les hvem som har lagt det ut, og hva teksten vil at du skal gjøre.", losning: los }; };
const blRegn = lista([
  { g: "234", f: (n, r) => { const [b, h] = r.av([[20, 30], [10, 20], [30, 40], [20, 25], [50, 70], [40, 50]]); return regnut(`Merket «Retusjert person» skal dekke omtrent **7 %** av bildet. En annonse er **${b} cm · ${h} cm**.\n\nHvor stort areal skal merket ha?`, b * h * 7 / 100, "cm²", "Finn arealet av annonsen først. Så finner du 1 % og ganger med 7.", `Annonsen er ${b} · ${h} = ${tall(b * h)} cm². 7 % av det er ${tall(b * h)} : 100 · 7 = **${tall(b * h * 7 / 100)} cm²**.`, [[7, "7 er prosenten, ikke arealet."], [b * h / 7, "Du har delt på 7. Finn 1 % først."]]); } },
  { g: "123", f: (n, r) => { const a = r.hel(3, 8), v = r.av([2, 3, 4]); return regnut(`Et falskt bilde blir sendt til **${a}** personer. Hver av dem sender det til **${v}** nye, og alle de sender det til **${v}** nye igjen.\n\nHvor mange fikk bildet i den **siste** runden?`, a * v * v, "personer", "Regn ut én runde om gangen.", `${a} · ${v} = ${a * v}, og ${a * v} · ${v} = **${a * v * v}**. Slik sprer et bilde seg fort. Den som stopper det, betyr mye.`, [[a * v, "Det er etter én runde."]]); } },
  { g: "345", f: (n, r) => { const u = r.av([20, 25, 40, 50]), p = r.av([10, 20, 30, 40, 60]); return regnut(`En klasse undersøker **${u}** annonser. **${u * p / 100}** av dem har merket «Retusjert person».\n\nHvor mange prosent er det?`, p, "%", `Hvor stor del av ${u} er ${u * p / 100}?`, `${u * p / 100} : ${u} = ${tall(p / 100)} = **${p} %**.`, [[u * p / 100, "Det er antallet, ikke prosenten."]]); } },
  { g: "45", f: (n, r) => { const b = r.av([3000, 4000, 6000]), k = r.av([50, 60, 75, 80]); return regnut(`Et foto er **${tall(b)}** punkter bredt. Du beskjærer det så **${k} %** av bredden er igjen.\n\nHvor mange punkter bredt er bildet nå?`, b * k / 100, "punkter", "Finn 10 % først, og bygg videre.", `${k} % av ${tall(b)} er **${tall(b * k / 100)}** punkter.`, [[b - b * k / 100, "Det er delen du klippet bort."]]); } }
]);
const blQ = lesQ(`
12 # Hva betyr det at et bilde er **redigert**? # At det er endret etter at det ble tatt # At det er tatt med mobil i stedet for kamera|At det er tegnet for hånd|At det er veldig gammelt # Redigering kan være harmløst, som å gjøre bildet lysere, eller det kan lure folk. # Skjer det før eller etter at bildet er tatt?
12 # Hva gjør et KI-program når det lager et bilde? # Setter sammen noe nytt ut fra mønstre i mange eksempler # Finner det ekte bildet på nettet og kopierer det|Tar et foto med et kamera et annet sted i verden|Spør en kunstner om å male det du ber om # KI vet ikke hva som er sant. Den regner ut noe som ligner på eksemplene. # Har KI vært på stedet?
12 # Du har laget et bilde med KI til en skoleoppgave. Hva skriver du under? # At det er laget med KI, og hva du ba om # Bare navnet ditt|Ingenting, for alle ser det med en gang|At det er et foto # Da vet leseren hvordan bildet ble til. Det er regelen her på Skolen. # Hva trenger leseren å vite?
12 # Bilder av folk ble også endret **før** datamaskinen. Hvordan? # Med saks, lim og pensel på fotografiet # Det var umulig før KI kom|Med et filter som lå inne i kameraet|Ved å skrive en ledetekst til en maskin # Allerede på 1800-tallet kunne fotografer klippe, lime og male på bilder. # Hvilket verktøy fantes for over hundre år siden?
123 # Hva er det **sikreste** du kan sjekke når du lurer på om et bilde er ekte? # Hvem det kommer fra # Om hendene har fem fingre|Om fargene er sterke|Om det er skarpt # Feil i bildet kan være et tegn, men gode KI-bilder har ingen synlige feil. Kilden er sikrest. # Hva virker også når bildet er feilfritt?
123 # En person i klassen vil ha seg bort fra et bilde du har delt. Hva gjør du? # Sletter det og sier fra til dem du sendte det til # Lar det ligge, for personen sa ja først|Skjuler det bare for den som klager|Venter til flere har klaget på det # Den som har sagt ja, har lov til å ombestemme seg. Slettmeg.no kan hjelpe når det er vanskelig. # Kan man ombestemme seg?
123 # Hva betyr dette merket i en reklame? # Kroppen på bildet er endret # Personen er tegnet for hånd|Personen har sminke på seg|Produktet er på salg # Merket skal stå øverst til venstre og dekke omtrent 7 % av bildet. # Hva betyr det å retusjere? # merke
234 # Hvorfor må reklame med endrede kropper merkes i Norge? # For at folk skal vite at kroppen ikke er slik # For at bildet skal få sterkere og klarere farger|For at fotografen skal få bedre betalt|For at reklamen skal selge mer # Regelen kom 1. juli 2022 og skal motvirke kroppspress. # Hva kan skje når alle modeller ser feilfrie ut?
234 # Et bilde er **ekte**, men viser noe annet enn teksten sier. Hva kaller vi det best? # Riktig bilde brukt på feil måte # Et bilde laget med KI|Et retusjert bilde med glatt hud|En fotomontasje av flere bilder # Mange falske nyheter bruker gamle, ekte bilder med ny tekst. # Er bildet endret, eller er det bare teksten?
234 # Du har lagt bildet av to venner sammen til ett. Du vil henge det på skolen. Hva er riktig? # Spør dem og foreldrene deres, og skriv at bildet er satt sammen # Heng det opp, siden begge er vennene dine|Heng det opp uten navn, da trenger du ikke spørre|Spør bare den av dem du kjenner best # Begge er med på bildet, og de som ser det, bør vite at det er satt sammen. # Hvem er med på bildet, og hvem skal se det?
345 # Forbrukertilsynet sier at en person som er laget **helt** med KI, ikke omfattes av dagens merkeregel. Hvorfor kan det likevel være et problem? # Kroppen kan gi det samme presset # KI-bilder er alltid for mørke|KI-bilder kan ikke skrives ut|Annonsen blir mye dyrere å lage for butikken # Regelen gjelder endrede bilder av ekte personer. En oppdiktet kropp kan likevel få folk til å sammenligne seg. # Hvorfor finnes regelen?
345 # Hvem **eier** et bilde som KI har laget nesten alene? # Det er ikke helt avklart # Det gjør alltid den som skrev ledeteksten|Det gjør alltid staten|Det gjør den som laster det ned først # Loven gir vern til den som skaper et verk. Et bilde som maskinen har laget nesten alene, har trolig ikke det samme vernet, men norske domstoler har ikke bestemt det. # Har alle spørsmål et sikkert svar ennå?
345 # KI viser nesten bare menn når du ber om «en ingeniør». Hva er den beste forklaringen? # Eksemplene den har lært av, er skjeve # Programmet er innstilt på det av en venn|Det finnes ingen kvinner som er ingeniører|KI velger alltid det som er mest rettferdig # KI gjentar mønstre fra bildene den har sett. Derfor kan den gjøre fordommer sterkere. # Hvor kommer mønstrene fra?
345 # En deepfake av en kjent person sprer seg. Du ser **ingen** feil i den. Hva kan du si? # At du ikke vet om den er ekte før du har sjekket kilden # At den må være ekte siden den ikke har noen feil|At den må være falsk siden personen er kjent|At det ikke spiller noen rolle om den er sann # Fravær av feil er ikke bevis. Da er det kilden som teller. # Hva kan øynene avgjøre, og hva kan de ikke?
345 # Et nyhetsfoto er gjort litt lysere og beskåret. Når går det over streken? # Når beskjæringen endrer hva som skjedde # Når bildet blir litt mindre|Når bildet er tatt med et veldig dyrt kamera|Når flere aviser bruker det # Lysstyrke og ro i bildet er vanlig arbeid. Å fjerne noe viktig, er å fortelle en annen historie. # Forstår leseren det samme som den som var der?
45 # Du bruker KI for å få **ideer** til et bilde du skal male selv. Hva er ryddig? # Skrive at KI ga ideen, og at du malte bildet # Holde det for deg selv, siden det var du som malte|Si at KI har malt det for deg|Skrive at ideen er fra et museum # Da er du ærlig om begge deler. Mye av læringen ligger i det du gjør med hendene. # Hva gjorde maskinen, og hva gjorde du?
45 # Hvorfor er det blitt viktigere at **ekte** fotografer forteller hvordan bildene er tatt? # Fordi folk ellers kan tvile på alt # Fordi kameraer har blitt dårligere|Fordi alle foto må ha en merkelapp ved lov|Fordi KI ikke kan lage bilder av natur # Når falske bilder er vanlige, kan ekte bilder også bli avvist som falske. Åpenhet bygger tillit. # Hva skjer med tilliten når alt kan være laget?
45 # En reklame for treningsklær viser et endret bilde og har merket. Hva viser forskning om slike merker? # Unge støtter dem, men tviler på om de hjelper # De fjerner alt kroppspress med en gang|Ingen unge har lagt merke til at de finnes|De gjør at folk slutter å se på reklame # Forskere på OsloMet har spurt unge. Merket er en hjelp, men det løser ikke alt. # Er ett merke nok til å endre hvordan vi har det?
`);
const blP = lesP(`
123 # Et skarpt bilde kan være laget med KI # Et skarpt bilde må være ekte
123 # Mange delinger beviser ikke at noe er sant # Når mange har delt det, er det sant
123 # Du må spørre før du deler et bilde av en venn # Bilder av venner kan du dele uten å spørre
123 # Du kan ombestemme deg etter å ha sagt ja til et bilde # Har du sagt ja én gang, gjelder det for alltid
12345 # Bilder ble endret lenge før KI # Ingen endret bilder før KI kom
2345 # Merket «Retusjert person» gjelder reklame # Merket «Retusjert person» må stå på alle bilder i album
2345 # Et ekte bilde kan lure hvis teksten er feil # Et ekte bilde kan aldri lure noen
2345 # Regler om bilder gjelder også i lukkede grupper # I lukkede grupper kan du dele alt
345 # KI kan gjenta fordommer fra eksemplene den har lært av # KI er alltid rettferdig, for den er en maskin
345 # Hvem som eier et KI-bilde, er ikke helt avklart # Den som skriver ledeteksten, eier alltid KI-bildet
345 # Mangel på feil beviser ikke at et bilde er ekte # Ser du ingen feil, er bildet ekte
`);
const blRek = rekkene(`
123 # Du får et utrolig bilde på mobilen. Hva er en god rekkefølge? # Stopp og pust, og la være å dele|Se hvem som har lagt det ut|Let etter det samme hos andre kilder|Bestem om du stoler på det # Det første er noe du **ikke** gjør. # Stopp, se på kilden, sjekk hos andre, og bestem deg til slutt.
2345 # Du skal lage et KI-bilde til en framføring. Hva er en god rekkefølge? # Tenk ut hva bildet skal hjelpe med|Skriv en ledetekst uten navn på ekte personer|Se kritisk på det du får, og prøv igjen|Skriv under at det er laget med KI, og hva du ba om # Hva må du vite før du skriver ledeteksten? # Målet kommer først, og merkingen er med når andre skal se det.
2345 # Et bilde av deg er delt uten lov. Hva er en god rekkefølge? # Ta vare på et skjermbilde som viser hva som er delt|Be den som delte det, om å slette det|Få hjelp av en voksen eller slettmeg.no hvis det ikke blir borte|Følg med på at det faktisk er slettet # Hva kan være borte hvis du venter? # Du har rett til å si nei. Du skal ikke ordne det alene, og du kan alltid snakke med en voksen med en gang. Alarmtelefonen for barn og unge er 116 111.
`);
const blLag = tegnsel([
  { g: "123", sp: "Tegn en **scene med flere ting**. Tegn så en **ramme** rundt en liten del, så bildet forteller noe annet.", o: { format: "liggende", farger: ["svart", "rød", "blå"] }, sjekk: ["Hele scenen har minst tre ting", "Rammen tar med bare noe av det", "Den som bare ser rammen, vil tro noe annet"], hint: "En som gråter i rammen, kan stå midt i en morsom film.", los: { t: "Utsnittet bestemmer hva vi får vite. Se hva som blir igjen her:", f: F.utsnitt("hund") } },
  { g: "345", sp: "Tegn ditt eget **merke** som kan stå på bilder laget med KI. Det skal forstås uten ord og synes i lite format.", o: { format: "kvadrat", farger: ["svart", "blå", "rød"] }, sjekk: ["Formen er enkel nok til å tegnes på fem sekunder", "Det synes også når det er like lite som en negl", "En annen forstår det, eller nesten"], hint: "Tenk på skilt og piktogrammer: få streker og sterk kontrast.", los: { t: "Piktogrammer er enkle og har sterk kontrast. Sammenlign med disse.", f: kol(F.piktogram("foto", { maks: 110 }), F.piktogram("stille", { maks: 110 })) } }
]);
sjuende({
  id: "kh7-bildeliv", kap: "Bilder som påvirker", navn: "Redigerte bilder og KI", ikon: "🖼️", om: "Gjennomskue bilder, og del dem på en god måte.",
  forklar: () => [
    { t: "Alle bilder er laget av valg. Bare utsnittet kan endre historien.", f: F.utsnitt("hund") },
    { t: "Bilder har blitt endret så lenge det har vært foto, først med saks og pensel. Å **retusjere** er å endre detaljer etterpå. Her er én ting klippet inn. Skyggen røper den.", f: LYSROM({ lys: "venstre", feil: 1, bokst: false }) },
    { t: "I Norge må **reklame** merkes når kroppens fasong, størrelse eller hud er endret. Merket skal stå øverst til venstre og dekke omtrent 7 % av bildet.", f: FIG.merke() },
    { t: "**Generativ KI** lager nye bilder av mønstre fra svært mange eksempler. Den vet ikke hva som er sant. En **deepfake** får en ekte person til å si eller gjøre noe som aldri har skjedd." },
    { t: "Slik sjekker du:\n\n1. **Hvem** la det ut først?\n2. Finnes det hos **flere** du stoler på?\n3. Gjør et **omvendt bildesøk**.\n\nAt du ikke ser noen feil, beviser ingenting.", f: FIG.innlegg("strand", "sommerfakta", "Hai rett ved badestranda! Del med alle!!!") },
    { t: "Skal du dele? **Spør** alle som er med på bildet, og foreldrene når det er barn. Et ja kan bli til et nei. Lager du noe med KI, skriver du det, og hva du ba om. Aldri av folk du kjenner uten et ja." },
    { t: "**Lag selv:** Ta to foto av den samme tingen eller plassen: ett ærlig og ett som lurer, bare med utsnitt og vinkel. Bruk 45 minutter, og la være å ta med ansikter. Vis først det som lurer. Du har lyktes når andre **tror noe annet** enn det som er sant, og du kan forklare hvordan.", f: F.kameravinkel("frosk") }
  ],
  oppgave: blanding(["KKmSdIqqqpbL", "KmSsdIrqqqpbeL", "KmMsDIrqqqpbeL", "KMssDIreqqqpbL", "MsDIreoqqqqpL"], { K: blKlipp, m: blMerke.s, M: flett([blMerke], "f"), S: blSjekk.s, s: flett([blSjekk], "f"), d: blDele.v, D: blDele.s, I: blInnl, r: blRek, b: blBegr.p, o: blBegr.o, e: blRegn, q: spm(blQ), p: sanne(blP, "Tenk på hva som er bevis, og hva som bare er en følelse."), L: blLag }),
  rask: raskAv(`
Endre et foto # retusjere
Klippe bort en del # beskjære
At noen sier ja # samtykke
Falsk film av ekte folk # deepfake
Det du skriver til KI # ledetekst
Søke med et bilde # bildesøk
Der bildet kom fra # kilden
Flere foto satt sammen # fotomontasje
Hjelp til å få slettet # slettmeg.no
Merket gjelder # reklame
Merket kom i # 2022
Setningen under # bildetekst
Alarmtelefonen # 116 111
`)
});

/* ---------- Kampanje: et tema i foto eller infografikk ---------- */
FIG.plak = (t, s) => F.plakat(t, s);
FIG.info = k => INFO[k]();
const INFO = {
  akse: () => F.infografikk({ slag: "soyler", data: [["Uke 1", 34], ["Uke 2", 38]], tittel: "Lappede plagg på verkstedet", feil: "akse" }),
  aksegod: () => F.infografikk({ slag: "soyler", data: [["Uke 1", 34], ["Uke 2", 38]], tittel: "Lappede plagg på verkstedet" }),
  areal: () => F.infografikk({ slag: "stor", ting: "bok", data: [["2024", 100], ["2025", 200]], tittel: "Lånte bøker", feil: "areal" }),
  ulik: () => F.infografikk({ slag: "bilder", ting: "sykkel", per: 10, enhet: "elever", data: [["6A", 30], ["7A", 30]], tittel: "Sykler til skolen", feil: "ulik" }),
  utenakse: () => F.infografikk({ slag: "soyler", data: [["Matpapir", 12], ["Plastfolie", 5]], tittel: "Hva pakker vi maten i?", feil: "utenakse" }),
  nye: () => F.infografikk({ slag: "andeler", data: [["Nye plagg", 86], ["Brukte plagg", 14]], tittel: "Av 100 plagg vi skaffer oss" }),
  skap: () => F.infografikk({ slag: "andeler", data: [["I bruk", 80], ["Sjelden eller aldri", 20]], tittel: "Klærne i skapet" })
};
const kpFeil = (n, r) => { const V = { akse: ["Aksen begynner ikke på null", "Forskjellen er 4 plagg, men søylen ser mange ganger så høy ut. Med null nederst blir det ærlig.", "aksegod"], areal: ["Boka er dobbelt så høy **og** dobbelt så bred", "Tallet er doblet, men tegningen er fire ganger så stor. Bruk to like bøker i stedet."], ulik: ["Tegningene er ulike store, selv om tallene er like", "Hver sykkel står for like mange elever, så alle må tegnes like store."], utenakse: ["Det mangler tall på aksen", "Uten tall vet vi ikke hvor stor forskjellen er."] }, k = r.av(Object.keys(V)); const F0 = ["Den har for få farger", "Den mangler et foto ved siden av", "Overskriften er skrevet med fet skrift", "Den er laget på datamaskin"]; return { type: "valg", sp: "Denne grafikken kan **lure** den som ser. Hvorfor?", fig: INFO[k](), svar: V[k][0], feil: n < 4 ? r.trekk(F0, 3) : [...r.trekk(Object.keys(V).filter(x => x !== k), 2).map(x => V[x][0]), r.av(F0)], hint: "Les tallene. Passer størrelsen på tegningene med dem?", losning: V[k][2] ? { t: V[k][1], f: INFO[V[k][2]]() } : V[k][1] }; };
const kpForm = kurvene(["Foto", "Søylediagram", "Tidslinje", "Kart"], `
0 # vise hvordan det ser ut der skogen er hugget # Et foto lar oss se stedet. # 12345
0 # vise følelsene til en som har fått en ny venn # Et ansikt sier mer enn et tall. Husk å spørre om lov. # 12345
0 # vise før og etter at klassen ryddet stranda # To foto fra samme plass er sterkt bevis. # 12345
0 # få folk til å bry seg om én bestemt katt # Vi husker en vi har møtt i et bilde. # 1234
1 # sammenligne hvor mange som går, sykler og kjører til skolen # Søylene viser hvem som er flest. # 12345
1 # vise hvor mye mat hvert trinn kastet i uke 40 # Mengder ved siden av hverandre passer til søyler. # 12345
1 # sammenligne hvor mange kilo klær som er samlet inn på fire skoler # Fire tall som skal sammenlignes. # 2345
1 # vise hvor mange som svarte ja, nei og vet ikke # Tre tall å sammenligne. # 1234
2 # vise når de ulike rettighetene for barn kom # Årstall i rekkefølge hører hjemme på en tidslinje. # 12345
2 # vise når skolen ble bygd, utvidet og pusset opp # Hendelser i rekkefølge. # 12345
2 # vise når ulike oppfinnelser kom # Avstanden mellom årene synes godt. # 2345
3 # vise hvor i kommunen det mangler lys langs skoleveien # Stedet er det viktigste. # 12345
3 # vise hvor det er bekker med søppel # Da ser kommunen hvor det må ryddes. # 12345
3 # vise hvilke deler av byen som har lekeplass # Stedene er poenget. # 2345
`, { sp: "Hvilken form passer best til det kampanjen skal vise?", en: t => `Kampanjen skal **${t}**. Hvilken form passer best?`, alle: k => ({ Foto: "Når passer et **foto** best?", Søylediagram: "Når passer et **søylediagram** best?", Tidslinje: "Når passer en **tidslinje** best?", Kart: "Når passer et **kart** best?" })[k], hint: "Handler det om en følelse, om mengder, om tid eller om sted?" });
const kpBegr = begreper(`
budskap # den ene tingen du vil si # 12345
målgruppe # de du vil nå # 12345
avsender # den som står bak kampanjen # 12345
slagord # kort setning som er lett å huske # 12345
kampanje # flere bilder og tekster som sier det samme over en periode # 1234
blikkfang # det som får folk til å stoppe # 1234
kilde # der tallene kommer fra # 12345
infografikk # tall og fakta vist som bilde # 12345
hierarki # det viktigste er størst og leses først # 2345
kanal # stedet kampanjen vises: vegg, skjerm eller avis # 345
oppfordring # det du ber folk om å gjøre # 2345
grafisk profil # samme farger, skrift og form i hele kampanjen # 345
`);
const kpPlak = (n, r) => { const t = r.av(["loppemarked", "rydding"]), s = r.av(["kontrast", "hierarki", "trang", "rotete", "bunnrot"]), V = { kontrast: ["Skriften er nesten like lys som bakgrunnen", "Øk kontrasten, så kan plakaten leses på avstand."], hierarki: ["Alt er like stort, så vi vet ikke hva vi skal lese først", "Gjør det viktigste størst."], trang: ["Alt står helt ute i kantene, uten luft", "La det være en marg rundt teksten."], rotete: ["Det er for mange skrifter og farger på en gang", "Velg to farger og én eller to skrifter."], bunnrot: ["Bakgrunnen er så urolig at teksten forsvinner", "Legg teksten på en rolig flate."] }; return { type: "valg", sp: "Hva bør rettes **først** på denne plakaten?", fig: F.plakat(t, s), svar: V[s][0], feil: r.trekk(Object.keys(V).filter(k => k !== s), 3).map(k => V[k][0]), hint: "Knip øynene litt igjen. Hva blir vanskelig å lese, og hvorfor?", losning: { t: V[s][1], f: F.plakat(t, "god", { maks: 210 }) } }; };
const kpSpiss = (n, r) => { const V = [
  ["7.-klassinger, om å bruke hjelm på elsparkesykkel", "Hodet ditt er ikke en reservedel.", ["Undersøkelser viser at bruk av hodebeskyttelse kan ha en rekke fordeler.", "Hjelm er en ting man kan ha på hodet.", "Husk hjelm, refleks, lys, bremser, vinterdekk og matpakke!"], "Kort, lett å huske og om det leseren bryr seg om."],
  ["besteforeldre, om å lære bort å stoppe strømper", "Du kan noe vi vil lære. Kom på verksted onsdag.", ["Yo, bli med og stopp sokker a!", "Tekstilreparasjon er et ledd i omstillingen til sirkulær økonomi.", "Sokker."], "Setningen snakker til mottakeren, og sier hva de skal gjøre og når."],
  ["førsteklassinger, om å la epleskrotten gå i matavfallet", "Gi epleskrotten til matavfallet!", ["Sorter organisk avfall i henhold til kommunens retningslinjer.", "Matavfall kan bli til biogass og biorest gjennom en utråtningsprosess.", "Ikke gjør feil når du kaster ting."], "Små barn trenger få og kjente ord."],
  ["hele skolen, om at ingen skal spise alene", "Det er plass til én til.", ["Ensomhet er et sammensatt problem med mange årsaker.", "Noen spiser alene, og det er synd på dem.", "Alle må sitte sammen med alle hver dag."], "Budskapet er vennlig, kort og sier hva den enkelte kan gjøre, uten å peke ut noen."],
  ["foreldre, om å slå av motoren ved skoleporten", "Vi puster her. Slå av motoren.", ["Foreldre er dårlige til å tenke på miljøet.", "Biler har ofte motor.", "Tomgangskjøring er forbundet med utslipp av en rekke stoffer."], "Den forklarer hvorfor med tre ord og ber om én ting."]
]; const [m, svar, feil, los] = r.av(V); return { type: "valg", sp: `Målgruppen er **${m}**.\n\nHvilket slagord passer best?`, svar, feil, hint: "Er det kort? Snakker det til akkurat dem? Sier det hva de kan gjøre?", losning: los }; };
const kpRegn = lista([
  { g: "123", f: (n, r) => { const a = r.av([20, 24, 28, 25]), d = { 20: 5, 24: 6, 28: 7, 25: 5 }[a], p = d / a * 100; return regnut(`Dere spør **${a}** elever om de har reparert et plagg det siste året. **${d}** svarer ja.\n\nHvor mange prosent er det?`, p, "%", `Hvor stor del av ${a} er ${d}?`, `${d} av ${a} er ${d === 5 && a === 25 ? "en femdel" : "en firedel"}, altså **${p} %**.`, [[d, "Det er antallet elever."], [100 - p, "Det er de som svarte nei."]]); } },
  { g: "234", f: (n, r) => { const k = r.av([2, 3, 4]); return regnut(`Du vil vise at et tall er **${k} ganger** så stort, og tegner tingen ${k} ganger så høy **og** ${k} ganger så bred.\n\nHvor mange ganger så stor blir **flaten** du har tegnet?`, k * k, "ganger", "Tegn et kvadrat på ruteark. Gjør det så mange ganger så høyt og bredt.", `${k} · ${k} = **${k * k}**. Tallet ser altså mye større ut enn det er. Tegn heller ${k} like store ting.`, [[k, "Så mange ganger høyere er den, men flaten vokser i to retninger."], [2 * k, "Høyde og bredde ganges, de legges ikke sammen."]]); } },
  { g: "345", f: (n, r) => { const p = r.av([5, 10, 20]), k = r.av([12, 16, 20, 24]); return regnut(`Aksen skal vise opptil **${p * k / 4}** plagg, og søylene får være høyst **${k} cm** høye.\n\nHvor mange plagg viser **1 cm**, når alt skal få plass og aksen begynner på null?`, p / 4, "plagg", "Del det største tallet på antall centimeter.", `${tall(p * k / 4)} : ${k} = **${tall(p / 4)}** plagg per centimeter.`); } },
  { g: "2345", f: (n, r) => { const a = r.av([240, 300, 360, 450, 600]), d = r.av([5, 6, 10]); return regnut(`Skolen har **${a}** elever. I en undersøkelse sier **1 av ${d}** at de har kastet et plagg de aldri har brukt.\n\nHvor mange elever blir det hvis det gjelder hele skolen?`, a / d, "elever", `Del elevene i ${d} like store grupper.`, `${a} : ${d} = **${a / d}** elever. Skriv «om det gjelder alle», for dere har bare spurt noen.`); } },
  { g: "45", f: (n, r) => { const s = r.av([5, 6, 8]), d = r.av([8, 10, 12]); return regnut(`Kampanjefilmen skal ha **${s}** bilder, og hvert bilde skal vises i **${d} sekunder**. Mellom bildene er det en overgang på **2 sekunder**.\n\nHvor lang blir filmen?`, s * d + (s - 1) * 2, "sekunder", "Hvor mange overganger blir det mellom bildene?", `Bildene: ${s} · ${d} = ${s * d}. Overganger: ${s - 1} · 2 = ${2 * (s - 1)}. Til sammen **${s * d + 2 * (s - 1)} sekunder**.`, [[s * d + 2 * s, "Det er én overgang mindre enn antall bilder."], [s * d, "Husk overgangene."]]); } }
]);
const kpQ = lesQ(`
12 # Hva bør dere bestemme **aller først** i en kampanje? # Hva dere vil si, og til hvem # Hvilken skrift som er finest|Hvor plakaten skal henge|Hvilke farger dere har # Alt annet skal hjelpe budskapet å nå fram til målgruppen. # Hva må alle valgene passe til?
12 # Hvor mange budskap bør **én** plakat ha? # Ett # Så mange som mulig|Tre|Minst fem # Folk ser på en plakat i noen få sekunder. Da er det plass til én tanke. # Hvor lenge ser du på en plakat du går forbi?
12 # Dere vil vise at klassen ryddet stranda. Hvilke to foto er sterkest **sammen**? # Før og etter, tatt fra samme sted # To like bilder av en søppelsekk|Ett av stranda og ett av skolen|To bilder av himmelen over stranda # Når alt annet er likt, ser vi forskjellen med en gang. # Hva må være likt for at vi skal se det som er ulikt?
12 # Hva må stå under tallene i en infografikk? # Hvor tallene er fra, og hvilket år # Hvor lang tid du brukte|Hvilket program du brukte|Navnene på dem dere spurte # Da kan andre sjekke. Navn på folk skal ikke være med. # Hva trenger den som vil sjekke tallene?
123 # Dere spør folk som går på kunstkurs om de liker kunst, og skriver «90 % av alle liker kunst». Hva er galt? # De som ble spurt, er ikke som alle andre # 90 % kan ikke tegnes i et diagram|Kunst er et for vanskelig tema|Det skulle ha stått 91 % # Spør dere bare noen få eller en spesiell gruppe, må det stå. # Hvem ble spurt?
123 # Hvilken bildetekst er **ærlig**? # «Vi spurte 25 elever på 7. trinn» # «Alle barn i Norge mener dette»|«Forskning viser at vi har rett»|«Det vet jo alle fra før av» # Den sier nøyaktig hvem tallet gjelder. # Hvilken setning kan du stå for hvis noen spør?
234 # Hva viser denne figuren? # 86 av 100 plagg vi skaffer oss, er nye # Alle klær i Norge er blå eller oransje|Vi skaffer oss 100 plagg hver dag|14 av 100 plagg blir aldri brukt # Tallet er fra norske undersøkelser omkring 2020. Hver prikk er ett av hundre plagg. # Tell én av fargene, og les hva den står for. # info:nye
234 # Kampanjen har plakat, film og klistremerke. Hvorfor bruker dere **samme** farger og skrift på alt? # Da kjenner folk den igjen # Da blir det billigere å henge opp|Da trenger dere ikke et budskap|Da leser folk langsommere # Det heter en grafisk profil. Gjentakelse gjør at budskapet setter seg. # Hvordan vet du hvem som står bak uten å lese navnet?
234 # Dere vil ha med et bilde av en gutt som ser trist ut. Hva er en god løsning? # Spille scenen selv, med lov fra alle som er med # Ta et bilde i smug i friminuttet|Hente et bilde fra kontoen til en i klassen|Bruke bildet uten navn, så går det bra # Iscenesatte bilder er vanlig i kampanjer. Skriv at det er spilt, hvis noen kan tro det er ekte. # Hvem må si ja?
234 # Hvilken plakat når best en som **går fort forbi**? # Den med ett stort bilde og fire ord # Den med ti små bilder og mye tekst|Den med lang tekst i liten skrift|Den med fem ulike slagord # Få deler med mye luft virker på avstand. # Hva rekker du å lese på to sekunder?
345 # Dere har tre tall: 12, 13 og 14 kg kastet mat. Ett forslag er å starte aksen på 11 for å «gjøre det tydelig». Hva bør dere gjøre? # Starte på null og skrive at forskjellen er liten # Starte på 11, siden det ser mer spennende ut|Starte på 11 og ikke si noe om det|Kutte ut det laveste tallet # Ærlige bilder kan være mindre spennende, men folk skal kunne stole på dem. # Hva tror leseren når én søyle er tre ganger så høy som en annen?
345 # Hva er faren med å bare vise **skremmende** bilder i en kampanje? # Folk kan bli så redde at de ser bort # Bildene blir for dyre å trykke på papir|Folk begynner å like det skremmende|Ingen husker skremmende bilder etterpå # Mange kampanjer virker bedre når de også viser noe folk kan gjøre. # Hva gjør du selv når noe blir for ubehagelig å se på?
345 # Dere vil bruke et foto dere fant på nettet. Hva må dere vite? # Om den som tok det, har gitt lov til bruk # Om det er mer enn hundre ord på siden|Om det ligger øverst i søket|Om det er tatt med et godt kamera # Mange bilder er vernet. Noen har en lisens som sier hva du får gjøre, og hvordan du skal kreditere. # Hvem har laget bildet?
345 # Kampanjen handler om fattigdom. Hvordan viser dere det med **respekt**? # Viser hva folk får til, og lar dem fortelle selv # Tar bilder av hjemmet til noen uten at de vet det|Viser bare triste ansikter tett på|Skriver at det er synd på dem # Bilder kan gjøre folk mindre enn de er. Spør hva de selv vil vise. # Hvordan ville du ha likt å bli vist?
345 # Hvordan finner dere ut om kampanjen **virket**? # Måler det samme før og etter # Spør bare dem som har laget den|Teller hvor mange farger dere brukte|Ser om plakaten fortsatt henger # Vil dere ha mindre matsvinn, veier dere maten i uka før og i uka etter. # Hva skulle forandre seg?
45 # Matsvinnet gikk fra 20 til 15 kg etter kampanjen. Kan dere si at **kampanjen** var årsaken? # Ikke helt sikkert, for noe annet kan også ha forandret seg # Ja, for tallet gikk ned etter at plakatene kom opp|Nei, for det må alltid minst 100 kg til|Ja, men bare hvis alle elevene er enige # Kanskje var menyen en annen, eller flere var syke. Skriv hva dere vet, og hva dere tror. # Hva mer kan ha skjedd den samme uka?
45 # To kampanjer bruker det **samme** tallet. Den ene skriver «1 av 5 plagg brukes nesten aldri», den andre «4 av 5 plagg er i bruk». Hva er forskjellen? # De får oss til å føle ulikt om det samme # Den ene må være løgn|Den første gjelder flere klær|Den andre har regnet feil # Hvordan noe sies, kalles vinkling. Begge er sanne, men de har ulikt mål. # Regn ut hvor mange av ti det blir i de to setningene.
45 # Dere skal nå både de som ikke ser godt, og de som ikke leser norsk. Hva hjelper **begge**? # Tydelige bilder med god kontrast, og lyd til filmen # Mindre skrift, så det blir plass til mer tekst|Røde ord på grønn bakgrunn, så det vekker oppsikt|En lang forklaring på baksiden av plakaten # Det som hjelper noen, gjør det ofte lettere for alle. # Hva kan forstås uten å lese små ord?
`);
const kpP = lesP(`
123 # En plakat bør ha ett budskap # En plakat bør ha så mange budskap som mulig
123 # Oppgi hvor tallene er fra # Hvor tallene er fra, kan du holde for deg selv
123 # Kampanjen må passe til målgruppen # Den samme teksten passer like godt til alle
12345 # Søylediagram bør starte på null # Søylediagram bør starte like under det minste tallet
2345 # Du må ha lov til å bruke bilder andre har tatt # Alt som ligger på nettet, er fritt å bruke
2345 # Folk på bildene må ha sagt ja # Folk på bildene trenger ikke vite om det
2345 # Et foto kan være iscenesatt og likevel si noe sant # Et iscenesatt foto er alltid løgn
345 # Samme tall kan vinkles på ulike måter # Et tall kan bare sies på én måte
345 # Dobbel høyde og bredde gir fire ganger så stor flate # Dobbel høyde og bredde gir dobbelt så stor flate
345 # Dere bør måle både før og etter # Det holder å måle når kampanjen er ferdig
45 # At to ting skjer samtidig, beviser ikke at den ene er årsaken # Når to ting skjer samtidig, er den ene alltid årsaken
`);
const kpRek = rekkene(`
123 # Sett arbeidet med en kampanje i en god rekkefølge. # Velg tema og målgruppe|Finn fakta og skriv ned kildene|Skisse på papir og velg den beste|Lag den ferdige og heng den opp # Hva må dere vite før dere tegner? # Tema og mottaker først, så fakta, så skisser, og til slutt den ferdige.
2345 # Dere lager en infografikk om matsvinn på skolen. Hva er en god rekkefølge? # Vei maten i en uke og skriv ned|Regn ut hvor mye det blir per elev|Velg diagram som passer til tallene|Test på noen som ikke har vært med|Rett det de ikke forstod # Du kan ikke velge diagram før du har noe å vise. # Tall, regning, form, test og retting.
345 # Dere skal ta kampanjefoto. Hva er en god rekkefølge? # Bestem hva bildet skal si|Få lov av dem som skal være med|Ta mange bilder i ulike vinkler|Velg ett sammen, og begrunn valget|Skriv bildeteksten og sjekk at den er sann # Hvem må si ja før kameraet kommer fram? # Mange bilder gir mye å velge i. Teksten til slutt må passe til det bildet faktisk viser.
`);
const kpLag = tegnsel([
  { g: "123", sp: "Tegn en **plakat** med ett blikkfang og høyst fem ord. Velg noe du vil at andre på skolen skal gjøre.", o: { format: "staaende", farger: ["svart", "rød", "blå", "gul"] }, sjekk: ["Det er bare én ting som er størst", "Det er høyst fem ord", "Teksten kan leses når du holder den en armlengde unna"], hint: "Tegn blikkfanget først, og la det fylle minst halve arket.", los: { t: "Denne har ett blikkfang og mye luft. Temaet ditt er et annet.", f: F.plakat("rydding", "god") } },
  { g: "2345", sp: "Tegn en **infografikk** som viser at 1 av 5 plagg i skapet nesten aldri brukes. Ikke bruk søyler.", o: { format: "liggende", farger: ["svart", "blå", "oransje"] }, sjekk: ["Alle tingene du har tegnet, er like store", "Det er tydelig hva 1 av 5 er", "Overskriften sier hva det handler om"], hint: "Tegn fem like plagg på en knagg. Hva er annerledes med det ene?", los: { t: "Én måte er prikker. Tallet er fra en norsk undersøkelse fra omkring 2016.", f: INFO.skap() } }
]);
sjuende({
  id: "kh7-kampanje", kap: "Bilder som påvirker", navn: "Lag en kampanje", ikon: "📣", om: "Belys et tema med foto, plakat eller infografikk.",
  forklar: () => [
    { t: "I 1908 fotograferte Lewis Hine barn som arbeidet i fabrikker. Bildene ble brukt i kampen for lover mot barnearbeid. Et bilde kan få folk til å se noe de ikke visste.", f: VERK("hine") },
    { t: "Begynn med to spørsmål: **Hva** vil vi si? **Hvem** vil vi si det til?\n\nEn plakat til førsteklassinger og en til foreldre blir helt ulike." },
    { t: "Velg form etter innhold: **foto** for følelser og bevis, **søyler** for mengder, **tidslinje** for tid og **kart** for steder.", f: INFO.nye() },
    { t: "Vær ærlig. De to figurene viser de samme tallene, 34 og 38. Den første begynner ikke på null.", f: `<div style="display:grid;gap:10px">${INFO.akse()}${INFO.aksegod()}</div>` },
    { t: "Ett blikkfang, få ord og god luft. Øverst det viktigste, så detaljene.", f: F.plakat("rydding", "god") },
    { t: "Skriv **hvor tallene er fra** og hvor mange dere spurte. Bruk egne bilder, eller bilder du har lov til å bruke. Alle som er med på et foto, må ha sagt ja." },
    { t: "**Lag selv:** Velg et tema på skolen, som matsvinn, skolevei eller klær. Tell eller mål i en uke, og lag en plakat på A3 for hånd eller på skjermen. Regn med fire skoletimer. Du har lyktes når tre personer som går forbi, kan si **budskapet** etter fem sekunder, og kilden står nederst.", f: F.designsteg({ her: "prove" }) }
  ],
  oppgave: blanding(["ffPSSqqqprbL", "fFPSxqqqprebL", "FfPSxveqqqprbL", "FFPsxveqqqprL", "FPxsveoqqqqprL"], { F: kpFeil, P: kpPlak, S: kpSpiss, s: kpForm.s, f: flett([kpForm], "v"), v: flett([kpForm], "f"), x: kpForm.s, e: kpRegn, b: kpBegr.p, o: kpBegr.o, q: spm(kpQ), p: sanne(kpP, "Tenk på hva som er ærlig og lett å forstå."), r: kpRek, L: kpLag }),
  rask: raskAv(`
Det du vil si # budskap
De du vil nå # målgruppe
Den som står bak # avsender
Kort og lett å huske # slagord
Tall vist som bilde # infografikk
Viser mengder # søylediagram
Viser årstall # tidslinje
Viser steder # kart
Viser følelser # foto
Der tallene er fra # kilden
Aksen begynner på # null
Får folk til å stoppe # blikkfang
Det viktigste størst # hierarki
`)
});
}
