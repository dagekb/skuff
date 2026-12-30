/* Kunst og håndverk, 6. trinn, del 3: metall, tekstilfarge, bruer, duodji og kulturarv. Hjelperne er de samme som i kunst-6.js. */
{
/* ---------- Hjelpere (de samme står i alle kunst-6-filene) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 123.
   Spørsmål:  grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur (navn i FIG)
   Påstander: grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   Sortering: kurvnummer # ting # hvorfor # grad (tomt = alle)
   Begreper:  ord # forklaring # grad (tomt = alle)
   Deler:     nøkkel på tegningen # navn # hva den gjør # grad (tomt = alle) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const EGENNAVN = /^(Norge|Norden|Sápmi|Sverige|Finland|Japan|Skottland|Ghana|Korea|India|Kina|Selbu|Setesdal|Hardanger|Nordland|Telemark|Trøndelag|Finnmark|Munch|Hulda|Oslo|Harriet|Berthe|Judith|Kitty|Edvard|Kandinskij|Mondrian|Klee|Popova|Hilma|Malevitsj|Hellesen|Keyser|Rembrandt|Leonardo|Vincent|Käthe|Duodji|Gákti|Guksi|Sankofa|Iver|Outi|Hardangerbrua|Laura|Paris|London|Stockholm|Kristiania|Marie|Bolette|Mari|Adélaïde|Gustav|Julia|Francisco|Anubis|Osiris|Cindy|Linda|Artemisia|Preus|Britta|Bernt|Borgund|Setesdals|Nidaros|Bryggen|Baldishol|Sámi|Máret)(?![a-zæøå])/;
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^[A-ZÆØÅÉ][a-zæøåé ]/.test(s) && !EGENNAVN.test(s) ? s[0].toLowerCase() + s.slice(1) : s, pkt = s => /[.!?»]$/.test(s) ? s : s + ".", sit = s => s[0] === "«" ? s : `«${s}»`;
const FIG = {}, figur = f => { if (!f) return undefined; const [k, ...a] = f.split(":"); if (!FIG[k]) throw new Error("Ukjent figur: " + f); return FIG[k](...a); };
const sjette = o => ferdighet({ fag: "kunst", trinn: 6, ...o });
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
    s: (n, r) => { const l = av(n), br = r.trekk([...new Set(l.map(x => x.k))], 4), ut = br.flatMap(k => r.trekk(l.filter(x => x.k === k), 1)); for (const x of r.bland(l)) if (ut.length < 3 + fler + Math.min(n, 4) - (br.length < 3 ? 1 : 0) && br.includes(x.k) && !ut.includes(x)) ut.push(x); return { type: "sorter", sp, kurver: br.map(k => kurver[k]), ting: r.bland(ut).map(x => [bit(x.t), br.indexOf(x.k)]), hint, losning: [...br].sort().map(k => `**${kurver[k]}:** ${ut.filter(x => x.k === k).map(x => liten1(navn(x)).replace(/\.$/, "")).join("; ").replace(/([.!?]»)?$/, (m, e) => e || ".")}`).join("\n") + "\n" + r.trekk(ut.filter(x => x.h), 2).map(x => `${sit(navn(x))}: ${x.h}`).join("\n") }; },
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
  n: (n, r) => { const id = r.av(ider), T = F.TEKNIKK[id], m = T.steg.length, i = r.hel(0, m - 2), andre = r.trekk([...T.steg.keys()].filter(j => j !== i + 1 && j !== i), 2); return { type: "valg", sp: `Teknikk: **${T.navn}**. Dette er ferdig:\n\n«${T.steg[i]}»\n\nHvilket bilde viser neste steg?`, svar: { f: TILT(id, i + 2, 210) }, feil: andre.map(j => ({ f: TILT(id, j + 1, 210) })), hint: "Tenk deg at du står med materialet i hendene. Hva må skje nå?", losning: `Neste steg: ${T.steg[i + 1]}` }; }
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
const RUTE = (sp, svar, start, losning, hint, mer = {}) => ({ type: "monsterrute", sp, svar, start, losning: { t: losning, f: F.monsterrute(svar, { akse: mer.akse, maks: 260 }) }, hint, ...mer });
FIG.trygg = (id, ja) => F.trygg(id, ja === "ja", { merke: false, maks: 260 });
FIG.tek = (id, i) => F.teknikk(id, +i, { b: 260, nr: false, alt: "Et steg i arbeidet" });
// Trygt eller ikke: bildene viser rett og galt uten hake og kryss
const tryggOppg = ider => (n, r) => { const id = r.av(ider), T = F.TRYGG[id]; return { type: "valg", sp: `Hvem arbeider **trygt**?\n\nTema: ${T.navn}.`, svar: { f: F.trygg(id, true, { merke: false }) }, feil: [{ f: F.trygg(id, false, { merke: false }) }], hint: "Se etter hendene. Hva skjer hvis verktøyet glipper?", losning: `${T.rett} ${T.feil}` }; };

/* ---------- Metall ---------- */
const meVerk = kurvene(["Klippe og sage", "Bøye og holde", "Glatte og feste", "Beskytte oss"], `
0 # @avbitertang=avbitertang # Den klipper metalltråd. # 12345
0 # @blikksaks=blikksaks # Den klipper tynn metallplate. # 12345
0 # @metallsag=metallsag # Den har små tenner som tåler metall. # 2345
1 # @nebbtang=nebbtang # Med den lager du små løkker. # 12345
1 # @kombinasjonstang=kombinasjonstang # Den holder og vrir. Mange har også en skarp del som klipper. # 345
1 # @skrustikke=skrustikke # Den holder arbeidet i ro. # 12345
2 # @fil=fil # Den tar bort skarpe kanter. # 12345
2 # @loddebolt=loddebolt # Den varmer delene, så loddetinnet smelter og binder dem sammen. # 12345
3 # @vernebriller=vernebriller # En trådbit kan sprette rett i øyet. # 12345
3 # @hansker=arbeidshansker # De beskytter mot skarpe kanter på tynne plater. # 12345
3 # @forkle=forkle # Det beskytter klærne. # 1234
`.replace(/.*kombinasjonstang.*\n/, ""), { sp: "Hva bruker vi verktøyet til når vi arbeider med **metall**?", en: t => `**${stor1(t)}**\n\nHva er det til?`, alle: k => `Hva bruker vi til å **${k.toLowerCase()}** når vi arbeider med metall?`, hint: "Se på den delen som treffer metallet. Er den skarp, spiss, ru eller varm?" });
const meMat = kurvene(["Kobber", "Aluminium", "Tinn", "Stål"], `
0 # Rødbrunt og mykt # Kobber har en egen rødbrun farge. # 12345
0 # Blir grønt når det står ute lenge # Belegget heter irr. # 12345
0 # Finnes inni de fleste elektriske ledninger # Kobber leder strøm svært godt. # 2345
1 # Lett og sølvgrått, brukt i brusbokser # Aluminium veier lite. # 12345
1 # Å smelte det om igjen tar bare omtrent 5 % av energien det tar å lage nytt # Derfor er det lurt å samle det inn. # 345
1 # Finnes som tynn folie på kjøkkenet # Aluminiumsfolie er god å prege i. # 1234
2 # Smelter allerede ved 232 °C # Derfor brukes det til å lodde med. # 2345
2 # Er hovedstoffet i blyfritt loddemetall # Loddetinnet binder delene sammen. # 345
3 # Sterkt, men ruster hvis det ikke er behandlet # Stål er jern med litt karbon. # 12345
3 # En magnet fester seg som regel til det # Vanlig stål er magnetisk. # 2345
3 # Det sterke materialet i bøyde binderser # Bindersen er av ståltråd. # 123
`.replace("Det sterke materialet i bøyde binderser", "Brukes i binderser og spiker"), { sp: "Hvilket metall er det?", en: t => `**${pkt(t)}**\n\nHvilket metall er dette?`, alle: k => `Hva stemmer om **${k.toLowerCase()}**?`, hint: "Tenk på farge, vekt og hvor du har sett metallet før." });
const meBegr = begreper(`
messing # kobber blandet med sink # 2345
bronse # kobber blandet med tinn # 2345
irr # det grønne belegget på gammelt kobber # 2345
å lodde # å binde sammen metall med et annet metall som smelter lettere # 12345
å prege # å trykke mønster inn i en tynn plate # 12345
emalje # glass som er smeltet fast på metall # 345
å file # å slipe bort skarpe kanter # 1234
legering # fellesnavnet på alle blandinger av metaller # 345
ståltråd # tynn, sterk tråd du kan bøye til figurer # 12345
nikkel # et metall som mange er allergiske mot # 345
å surre # å tvinne en tynn tråd rundt der to deler møtes # 1234
`);
const meSteg = stegene(["staaltraad", "folie", "lodde"]);
const meRegn = lista([
  { g: "123", f: (n, r) => { const k = r.av([3, 4, 6, 8]), s = r.hel(3, 9), form = { 3: "trekant", 4: "firkant", 6: "sekskant", 8: "åttekant" }[k]; return regnut(`Du bøyer en **${form}** av ståltråd. Alle sidene er ${s} cm. Du trenger 2 cm ekstra til å vri endene sammen.\n\nHvor lang tråd klipper du?`, k * s + 2, "cm", "Hvor langt er det rundt hele figuren?", `${k} · ${s} = ${k * s} cm, og ${k * s} + 2 = **${k * s + 2} cm**.`, [[k * s, "Du har glemt de 2 centimeterne til å vri sammen."]]); } },
  { g: "234", f: (n, r) => { const l = r.av([15, 20, 25, 30, 40]), m = r.av([2, 3, 4, 5]), a = Math.floor(m * 100 / l); return regnut(`En rull har **${m} meter** ståltråd. Hver figur trenger **${l} cm**.\n\nHvor mange hele figurer blir det?`, a, "figurer", "Gjør om meter til centimeter først.", `${m} m = ${m * 100} cm. ${m * 100} : ${l} gir **${a} hele figurer**${m * 100 % l ? `, og ${m * 100 % l} cm til overs` : ""}.`); } },
  { g: "345", f: (n, r) => { const d = r.av([6, 7, 8, 9, 11, 12, 14]), a = r.hel(3, 8), en = Math.round(d * 3.14 * 10) / 10; return regnut(`Du surrer tråd rundt et rør og klipper løs **${a} ringer**. Røret er ${d} mm tykt, og rundt et rør er det omtrent **3,14 ganger** tykkelsen.\n\nOmtrent hvor mange **mm** tråd går med? Rund av til hele millimeter.`, Math.round(d * 3.14 * a), "mm", "Finn ut hvor langt det er én gang rundt.", `${d} · 3,14 = ${tall(Math.round(d * 314) / 100)} mm for én ring. Ganget med ${a} blir det omtrent **${Math.round(d * 3.14 * a)} mm**.`, [[Math.round(d * 3.14), "Det er bare én ring."]], { tol: 1 }); } },
  { g: "45", f: (n, r) => { const k = 10 * r.hel(6, 9), t = r.av([200, 300, 400, 500, 600]); return regnut(`En messingblanding har **${k} % kobber**. Resten er sink.\n\nHvor mye **sink** er det i ${t} g messing?`, t * (100 - k) / 100, "g", "Hvor mange prosent er sink?", `100 − ${k} = ${100 - k} % sink. ${100 - k} % av ${t} g er **${t * (100 - k) / 100} g**.`, [[t * k / 100, "Det er vekten av kobberet."]]); } }
]);
const meQ = lesQ(`
123 # Du skal klippe et stykke ståltråd. Hva gjør du? # Holder i begge endene og bruker briller # Holder bare i rullen og ser en annen vei|Klipper fort, så tråden ikke rekker å fly|Holder tråden tett opp til ansiktet # Den løse biten kan sprette. Hold i den også. # Hvor blir det av den lille biten?
123 # Hvorfor bøyer vi inn **enden** på ståltråden? # Så den ikke stikker noen # Så tråden blir lengre|Så metallet ikke ruster|Så den får en annen farge # Klem en liten løkke med nebbtanga. # Kjenn på en tråd som er klippet rett av.
123 # Hvilket verktøy er best til å lage en **liten løkke** på tråden? # Nebbtang # Avbitertang|Blikksaks|Hammer # Nebbet er smalt, og tråden kan bøyes rundt det. # Hvilken tang har en tynn, avlang spiss?
1234 # Figuren av ståltråd velter hele tiden. Hva hjelper mest? # Å lage føttene bredere eller feste den på en plate # Å bygge den høyere og sette mer på toppen|Å male den i en lys farge|Å klippe bort den ene foten # Bred fot og lavt tyngdepunkt gjør den stødig. # Når står du selv støest?
234 # Du bøyer den samme tråden fram og tilbake mange ganger på samme sted. Hva skjer? # Den blir hard og knekker # Den blir mykere og lengre|Den smelter i bøyen|Den blir magnetisk # Metall blir hardere og sprøere av å bli bøyd. Planlegg bøyen, og bøy én gang. # Har du prøvd med en binders?
234 # Hvorfor er det lurt å surre en tynn tråd rundt der to tråder møtes? # Da blir skjøten stiv uten lim # Da kan skjøten leke som et hjul|Da slipper vi å bruke tang|Da ser figuren lettere ut # Tynn tråd legger seg tett og låser delene. # Hva hindrer delene i å gli?
234 # Du preger et mønster i metallfolie. Hvorfor ligger folien på noe **mykt**? # Så metallet kan gi etter der du trykker # Så folien ikke blir kald|Så streken går tvers gjennom|Så mønsteret ikke synes på baksiden # Filt eller et tykt lag avispapir passer. På et hardt bord blir det bare en ripe. # Hva må skje med folien under pinnen?
234 # Kantene på en tynn metallplate er klippet. Hva gjør du før du bruker den? # Filer kantene, så de ikke skjærer # Vasker den i oppvaskmaskin på full varme|Bretter platen på midten to ganger|Kjenner langs kanten med fingeren # Tynn plate kan være like skarp som en kniv. Bruk hansker når du bærer den. # Hva kan skje med hendene til den som får den?
345 # Hva er det viktigste med **loddetinn**? # Det smelter ved mye lavere temperatur enn metallet det fester # Det er tyngre enn metallet det fester, og presser delene sammen|Det blir aldri så varmt at noen kan brenne seg på det|Det må ha nøyaktig den samme fargen som metallet det fester # Tinn smelter ved 232 °C og kobber ved over 1000 °C. Derfor blir delene hele. # Hva må smelte, og hva må ikke smelte?
345 # Hvor skal du holde loddetinnet? # Mot delene som er varmet opp # Mot kabelen til loddebolten|Langt unna, så det drypper ned|Mot en kald del ved siden av # Når delene er varme nok, flyter tinnet inn i skjøten av seg selv. # Hva er det tinnet skal feste seg til?
345 # Hvorfor bruker vi **blyfritt** loddetinn? # Bly er giftig # Bly smelter ikke|Bly er for lett|Bly er magnetisk # Vask hendene etterpå likevel, bruk avsug, og sett bolten i holderen. # Hva slags stoff er bly?
345 # Hva er et godt sted å legge fra seg den varme loddebolten? # I holderen den hører til # På et stykke tørt papir|På fanget mens du ser etter|Oppå ledningen sin # Spissen er flere hundre grader. Holderen skjermer den. # Hvor kan den verken brenne deg eller bordet?
345 # Du lager et armbånd av metalltråd. Hvorfor bør du vite om det er **nikkel** i den? # Mange får utslett av nikkel mot huden # Nikkel er for dyrt til å brukes i smykker|Nikkel mister fargen når det blir vått|Nikkel er så mykt at det ikke holder formen # «Nysølv» inneholder nikkel. Kobber- eller messingtråd uten nikkel er tryggere. # Hva skjer der smykket ligger mot armen?
45 # Et bilde på en kopp av metall er laget av **emalje**. Hva er det? # Glass som er smeltet på metallet # Maling som er strøket på og tørket|Papir som er limt på metallet|En tynn plate av kobber og sink # Ovnen er 700–900 °C, så brenningen er en voksenjobb. # Det er blankt, hardt og kan sprekke. Hva minner det om?
45 # Hvorfor er det en god idé å samle inn aluminium? # Å smelte om tar omtrent 5 % av energien det tar å lage nytt # Å smelte om tar akkurat like mye energi som å lage nytt|Gammel aluminium blir sterkere for hver gang den blir brukt|Ny aluminium kan ikke bøyes før den er brukt én gang # Metall kan smeltes om mange ganger. # Hva krever mest: å hente malm og lage metall, eller å smelte det du har?
45 # Skulpturen av ståltråd ser rotete ut. Hva kan du prøve? # Bruke færre tråder og la dem følge formen # Surre på flere tråder til hullene er borte|Male hver tråd i sin egen farge|Bøye alle trådene helt rette igjen # En trådskulptur er en tegning i luften. Tomrommet er også en del av den. # Hva ville du ha gjort med en rotete tegning?
5 # Du vil at skyggen av trådfiguren skal bli **skarp** på veggen. Hva gjør du? # Setter figuren nær veggen og bruker én lampe # Setter figuren langt unna og bruker mange lamper|Henger et tykt teppe foran lampen|Slår av lyset og venter til det blir mørkt # Mange lamper gir mange skygger. Nær veggen blir kanten skarp. # Hvor mange skygger gir én lampe?
`);
const meP = lesP(`
12 # Bruk vernebriller når du klipper metalltråd. # Vernebriller er bare for den som sager i tre.
12 # Nebbtanga er god til å lage små løkker. # Nebbtanga er best til å slå inn spiker.
123 # Kanten på en klippet metallplate kan være skarp. # En klippet metallplate er alltid myk i kanten.
234 # Messing er en blanding av kobber og sink. # Messing er et annet ord for gull.
234 # Bronse er en blanding av kobber og tinn. # Bronse graves ferdig opp av jorda.
345 # Loddetinnet smelter før metallet det fester. # Alt metallet må smelte når du lodder.
345 # Delene må holdes i ro til loddetinnet er hardt. # Delene bør ristes mens loddetinnet stivner.
45 # Metall blir hardere når det bøyes mange ganger. # Metall blir mykere for hver gang det bøyes.
`);
const meRek = rekkene(`
123 # Du skal lage en figur av ståltråd. Hva er rekkefølgen? # Tegn figuren med én strek|Mål hvor lang tråden må være|Klipp tråden med briller på|Bøy den etter tegningen|Bøy inn endene # Hva må du vite før du klipper? # Skisse → mål → klipp → bøy → trygge ender.
345 # Læreren skal lodde to tråder sammen med deg. Hva er rekkefølgen? # Rens delene|Fest dem tett sammen|Varm opp begge delene med bolten|La tinnet flyte inn i skjøten|Ta bort bolten, og hold stille|Vask hendene # Hva må være klart før noe blir varmt? # Rent → fast → varmt → tinn → ro → rene hender. Briller og avsug er på hele tiden.
`);
const meTegn = tegnsel([
  { g: "1234", sp: "Tegn et dyr med **én eneste strek** uten å løfte pennen. Det er arbeidstegningen til en trådfigur.", o: { format: "liggende", farger: ["svart"] }, sjekk: ["Streken går i ett hele veien", "Dyret kan kjennes igjen", "Du vet hvor tråden begynner og slutter"], hint: "Begynn ved halen, og gå rundt hele kroppen. Der streken krysser seg selv, kan tråden surres.", los: "Legg en hyssing oppå streken og mål hvor lang den er. Da vet du hvor mye ståltråd du trenger." },
  { g: "345", sp: "Tegn **mønsteret** til et merke som du skal prege i metallfolie. Husk at du trykker fra baksiden.", o: { format: "kvadrat", farger: ["svart", "blå"], bunn: `<circle cx="120" cy="120" r="92" fill="none" stroke="#b9b2a4" stroke-width="1.6" stroke-dasharray="5 4"/>` }, sjekk: ["Det er god avstand mellom strekene", "Mønsteret holder seg inni sirkelen", "Eventuelle bokstaver er tegnet speilvendt"], hint: "Tette streker kan rive hull i folien.", los: "Når du trykker fra baksiden, kommer streken opp på forsiden, og alt blir speilvendt." }
]);
sjette({
  id: "kh6-metall", kap: "Metall, farge og bruer", navn: "Forme metall", ikon: "🔩", om: "Bøy, prege, surre og lodde trygt.",
  forklar: () => [
    { t: "Metall kan **bøyes** og blir stående slik. En trådskulptur er en tegning i luften.", f: F.teknikk("staaltraad", 4, { b: 300 }) },
    { t: "Hold i **begge** delene når du klipper tråd, og bruk vernebriller. Biten kan sprette. Bøy inn enden etterpå, så den ikke stikker.", f: kol(F.verktoy("avbitertang", { b: 100 }), F.verktoy("vernebriller", { b: 100 })) },
    { t: "Metallfolie kan **preges**. Legg den på noe mykt, og trykk med en butt pinne. Da kommer streken opp på den andre siden.", f: F.teknikk("folie", 2, { b: 300 }) },
    { t: "Å **lodde** er å binde metall sammen med et metall som smelter lettere. Tinn smelter ved 232 °C. Bruk blyfritt loddetinn, og ha en voksen med.", f: F.teknikk("lodde", 3, { b: 300 }) },
    { t: "Metaller kan blandes. **Messing** er kobber og sink. **Bronse** er kobber og tinn.", f: F.tabell([["Metall", "Kjennetegn"], ["Kobber", "rødbrunt og mykt"], ["Messing", "gult"], ["Aluminium", "lett og sølvgrått"], ["Stål", "sterkt, kan ruste"]]) },
    { t: "**Lag selv:** Lag et dyr av ståltråd på 60 minutter: 1 m myk ståltråd, avbitertang, nebbtang og vernebriller. Tegn det med én strek først. Du har lyktes når dyret **står av seg selv**, og ingen ender stikker.", f: F.teknikk("staaltraad", 2, { b: 280 }) }
  ],
  oppgave: blanding(["VVvTbbSReqqpt", "VvVTmbSNReqqprt", "VUmsoSNReqqqprt", "UmsMoSNReqqqprt", "UmsMoNReqqqqprt"], { V: meVerk.s, v: meVerk.v, U: meVerk.f, m: meMat.v, s: meMat.s, M: meMat.f, T: tryggOppg(["hammer", "har", "erme", "sag"]), b: meBegr.p, o: meBegr.o, S: meSteg.b, N: meSteg.n, R: meRegn, e: meRek, q: spm(meQ), p: sanne(meP, "Tenk på hva som skjer med metallet og med hendene."), r: meRek, t: meTegn }),
  rask: raskAv(`
Kobber og sink # messing
Kobber og tinn # bronse
Klipper metalltråd # avbitertang
Lager små løkker # nebbtang
Tar bort skarpe kanter # fil
Klipper tynn plate # blikksaks
Grønt på kobber # irr
Glass på metall # emalje
Vern for øynene # vernebriller
Kan gi utslett # nikkel
Holder arbeidet fast # skrustikke
`)
});

/* ---------- Farge på tekstil ---------- */
const tfKurv = kurvene(["Voksbatikk", "Knytebatikk", "Plantefarging"], `
0 # Smeltet voks stenger fargen ute # Der voksen ligger, blir stoffet lyst. # 12345
0 # Tynne streker kommer der noe har sprukket # Fargen trenger inn i sprekkene i voksen. # 2345
0 # Til slutt strykes stoffet mellom papir # Da trekker voksen inn i papiret. # 2345
0 # Er særlig kjent fra Java i Indonesia # Batikk fra Indonesia kom på UNESCOs liste i 2009. # 345
1 # Strikker og hyssing stenger fargen ute # Der strikken strammer, kommer det ikke farge. # 12345
1 # Midten av stoffet klypes og vris rundt til en snurr # Når du åpner det, er det blitt en spiral. # 12345
1 # Mønsteret er en overraskelse når du åpner stoffet # Brettene lager mønsteret. # 1234
1 # Kan lages med steiner bundet inn i stoffet # Hver stein gir en ring. # 345
2 # Garnet trekker i et bad av løv # Bjørkeløv gir gult. # 12345
2 # Garnet beises først, så fargen fester seg # Alun er en vanlig beis. # 2345
2 # Fargen kommer fra røtter, blader eller blomster # Krapp gir rødt, og vaid gir blått. # 12345
2 # Badet kan bli ulikt fra år til år # Vær, jord og årstid påvirker plantene. # 345
`, { sp: "Hvilken måte å farge på er det?", en: t => `**${pkt(t)}**\n\nHvilken måte er dette?`, alle: k => `Hva passer til **${k.toLowerCase()}**?`, hint: "Hva er det som lager mønsteret eller fargen: voks, knuter eller planter?" });
const tfPl = kurvene(["Gult", "Rødt", "Blått"], `
0 # bjørkeløv # Det gir gult på garn beiset med alun. # 12345
0 # røsslyng # Den gir gult. # 2345
0 # reinfann # Den gir gult. # 2345
1 # krapp # Fargen sitter i roten. # 12345
1 # hvitmaure # Fargen sitter i de tynne røttene. # 345
2 # vaid # Vaid ble dyrket i Europa for den blå fargen. # 12345
2 # indigo # Den blir blå først når den møter luft. # 12345
`, { sp: "Hvilken farge kan planten gi på garn?", en: t => `Hvilken farge kan **${t}** gi på garn?`, alle: k => `Hvilke planter kan gi **${k.toLowerCase()}** garn?`, hint: "Navnet på planten forteller ikke alltid fargen. Hva har du lest i stegene?", fler: 0 });
const tfBegr = begreper(`
beis # gjør at plantefargen fester seg i fibrene # 12345
alun # et vanlig salt å beise garn med # 345
batikk # å stenge fargen ute fra deler av stoffet # 12345
reservasje # det som hindrer fargen i å nå stoffet # 345
fargebad # vann med farge som garnet ligger i # 12345
krapp # plante med rød farge i roten # 345
indigo # blå plantefarge som får fargen sin i luft # 2345
krakelering # tynne streker der voksen har sprukket # 345
vrenge # å snu innsiden av et plagg ut # 1234
fargeekte # farge som ikke smitter av i vask # 2345
sjablong # utskåret form til å duppe farge gjennom # 1234
`);
const tfSteg = stegene(["batikk", "knytebatikk", "plantefarging"]);
const tfBland = lista([
  { g: "1234", f: (n, r) => { const [l, ut] = r.av([[["gul", "blå"], "grønn"], [["gul", "rød"], "oransje"], [["rød", "blå"], "lilla"]]), [a, b] = l; return { type: "fargebland", enkel: true, sp: `Du farger stoffet først i ett bad og så i ett til. Det skal bli **${ut}** til slutt.\n\nVelg fargene på de to badene.`, svar: l, tuber: ["gul", "rød", "blå", "hvit"], hint: "Den andre fargen legger seg oppå den første. Tenk på fargesirkelen.", losning: `**${stor1(a)}** og så **${b}** gir **${ut}**. I batikk begynner vi alltid med den lyseste fargen.` }; } },
  { g: "345", f: (n, r) => { const [navn, svar, los] = r.av([["mosegrønn", { gul: 3, cyan: 1, magenta: 1 }, "Mest gult, litt blått, og litt rødt som demper."], ["rustrød", { gul: 2, magenta: 2, svart: 1 }, "Oransje som er gjort mørkere."], ["dyp lilla", { magenta: 3, cyan: 1 }, "Mest magenta og litt cyan. Med like mye av hver blir det blått."], ["turkis", { cyan: 3, gul: 1 }, "Mest cyan og litt gult."], ["varm gul", { gul: 4, magenta: 1 }, "Gult med litt rødt i."]]); return { type: "fargebland", sp: `Du skal trykke på stoff og vil ha **${navn}**. Bland trykkfargen.`, svar, tuber: ["gul", "magenta", "cyan", "hvit", "svart"], tol: 9, hint: `Du trenger ${og(Object.keys(svar))}. Begynn med det lyseste.`, losning: `${los} Oppskriften: ${og(Object.entries(svar).map(([k, v]) => `${v} ${v === 1 ? "del" : "deler"} ${k}`))}. Prøv alltid på en liten bit stoff først. Fargen er lysere når den er tørr.` }; } }
]);
const tfRute = lista([
  { g: "12345", f: (n, r) => { const f = r.trekk(["b", "r", "g", "n"], n < 4 ? 1 : 2), H = n < 3 ? 4 : 6, W = n < 3 ? 6 : 8, m = W / 2, begge = n > 2 && r.av([true, false]), v = () => r.av([...f, "h"]), kv = Array.from({ length: begge ? H / 2 : H }, () => Array.from({ length: m }, v)); const rad = q => [...q, ...[...q].reverse()].join(""), over = kv.map(rad), _ = new Set(over.join("")).size > 1 || (over[0] = (c => c + over[0].slice(1, -1) + c)(over[0][0] === "h" ? f[0] : "h")), svar = begge ? [...over, ...[...over].reverse()] : over; const start = svar.map((q, y) => [...q].map((c, x) => x < m && (!begge || y < H / 2) ? c : begge && y < H / 2 ? c : ".").join("")); return begge ? RUTE("Stoffet var brettet **to ganger** før det ble farget: på langs og på tvers. Fyll inn nederste halvdel.", svar.slice(0, H / 2).concat(over.slice().reverse()), svar.map((q, y) => y < H / 2 ? q : ".".repeat(W)), "Fargen går gjennom alle lagene. Derfor blir hver brett en speilakse.", "Se på raden rett over bretten. Den møter seg selv.", { akse: "vannrett" }) : RUTE("Stoffet var **brettet på midten** da det ble farget. Slik ser den ene halvdelen ut. Fyll inn den andre.", svar, start, "Fargen går gjennom begge lagene. Bretten blir en speilakse.", "Begynn helt inntil bretten, og gå utover.", { akse: "loddrett" }); } }
]);
const tfRegn = lista([
  { g: "123", f: (n, r) => { const g = 50 * r.hel(1, 6), k = r.av([2, 3]); return regnut(`Oppskriften sier: Bruk **${k} ganger så mye** løv som garn. Garnet veier ${g} g.\n\nHvor mye løv trenger du?`, k * g, "g", "Gang vekten av garnet.", `${k} · ${g} g = **${k * g} g**.`); } },
  { g: "234", f: (n, r) => { const [a, m] = r.av([[30, 15], [30, 20], [40, 10], [40, 25], [50, 20], [50, 25], [60, 15], [60, 20]]), h = r.hel(9, 13), s = h * 60 + m + a; return regnut(`Garnet legges i fargebadet klokka ${h}.${String(m).padStart(2, "0")}. Det skal ligge i ${a} minutter.\n\nHvor mange minutter over klokka **${Math.floor(s / 60)}** tar dere det opp?`, s % 60, "minutter", "Legg minuttene sammen. Går det over 60?", `${m} + ${a} = ${m + a} minutter. ${m + a >= 60 ? `Det er én time og ${s % 60} minutter` : "Det er under en time"}. Klokka er **${Math.floor(s / 60)}.${String(s % 60).padStart(2, "0")}**.`, m + a >= 60 ? [[m + a, "Det er mer enn en time. Trekk fra 60."]] : []); } },
  { g: "345", f: (n, r) => { const g = 100 * r.hel(2, 8), p = r.av([10, 15, 20]); return regnut(`Garnet skal beises med alun. Oppskriften sier **${p} %** av vekten til garnet. Garnet veier ${g} g.\n\nHvor mye alun veier læreren opp?`, g * p / 100, "g", `Finn 10 % av ${g} g først.`, `${p} % av ${g} g er **${g * p / 100} g**. En voksen har ansvaret for alun og varmt vann.`); } },
  { g: "345", f: (n, r) => { const s = r.av([4, 5, 7, 9]), b = (s + 1) * r.hel(...{ 4: [8, 12], 5: [7, 10], 7: [5, 8], 9: [4, 6] }[s]); return regnut(`Du vil lage ringer på et stoff som er ${b} cm bredt. Du binder inn **${s} steiner** på rad, med like langt mellom dem og ut til kantene.\n\nHvor langt er det mellom midten av to steiner?`, b / (s + 1), "cm", `${s} steiner deler stoffet i ${s + 1} like stykker.`, `${b} : ${s + 1} = **${b / (s + 1)} cm**.`, [[Math.round(b / s * 10) / 10, "Husk stykket ut til kanten: Det er ett mellomrom mer enn det er steiner."]]); } }
]);
const tfQ = lesQ(`
12 # Hva gjør **voksen** i batikk? # Den hindrer fargen i å nå stoffet # Den gjør at fargen lukter godt|Den gjør at stoffet blir varmere|Den gir stoffet en sterk gulfarge # Der voksen har vært, er stoffet lyst når du er ferdig. # Hva skjer når vann treffer et stearinlys?
12 # Hvilken farge bruker du **først** i batikk? # Den lyseste # Den mørkeste|Den dyreste|Den svarte # Mørk farge kan legges oppå lys, men ikke omvendt. # Kan du gjøre en mørkeblå genser gul?
123 # Hvem smelter voksen? # En voksen, for varm voks kan ta fyr og gi brannsår # Den som blir først ferdig med å tegne mønsteret sitt|Alle elevene hver for seg, for det går fortest|Ingen, for voksen smelter av seg selv i lufta # Voksen varmes sakte, og ingen går fra den. # Hva er farligst med voksen?
123 # Hvorfor bruker vi gamle klær og forkle når vi farger tekstil? # Fargen er laget for å feste seg i stoff # Fargen trenger gamle klær for å virke|Nye klær gjør fargebadet kaldere|Da går fargingen dobbelt så fort # Fargen kjenner ikke forskjell på T-skjorta du farger, og den du har på. # Hva er tekstilfarge laget for?
123 # Du vil ha hvite ringer på en blå bakgrunn med knytebatikk. Hva gjør du? # Surrer strikk stramt og farger blått # Maler ringer med hvit maling etterpå|Farger blått og setter på strikk etterpå|Legger strikkene løst oppå stoffet # Stramme strikker stenger fargen ute. Løse slipper den inn. # Når må strikken sitte på: før eller etter fargen?
234 # Hvorfor vasker vi et nytt stoff **før** vi farger det? # Nytt stoff kan ha et belegg som stenger fargen ute # Nytt stoff er for lett til å synke i fargebadet|Da blir mønsteret større enn det vi har tegnet|Vann gjør at stoffet får sin egen farge igjen # Da tar stoffet også fargen jevnere, og det krymper før du syr. # Hva kan ligge utenpå fibrene?
234 # Hvilken T-skjorte passer best til **pakkefarge for bomull**? # En hvit i ren bomull # En hvit i ren polyester|En svart i ren bomull|En regnjakke av plast # Farge til plantefibre fester seg dårlig i polyester. Les alltid på pakka. # Se på både materialet og fargen.
234 # Garnet ditt ble blekt etter plantefarging, selv om badet var sterkt. Hva har du kanskje glemt? # Å beise garnet først # Å strikke garnet først|Å synge mens det kokte|Å bruke stor nok ball # Beisen er bindeleddet mellom fiber og farge. # Hva får fargen til å feste seg?
234 # Hvorfor har vi **egne gryter** til farging? # Rester av beis og farge skal ikke i mat # Vanlige gryter tåler ikke varmt vann|Maten blir for kald i de samme grytene|Fargen virker bare i gryter som er nye # Merk grytene, så ingen tar feil. # Hva kan bli igjen i gryta?
345 # Et garn kommer opp av badet og er **gulgrønt**. Etter litt tid i lufta blir det blått. Hvilken plantefarge er det? # Indigo # Bjørkeløv|Krapp|Røsslyng # Indigo blir blå når den møter oksygenet i lufta. # Hvilken av dem gir blått?
345 # To klasser farger med bjørkeløv og får **ulik** gulfarge. Hva er en god forklaring? # Løvet, vannet og tiden var ikke helt likt # Den ene klassen må ha brukt feil navn på planten|Bjørkeløv gir en ny farge hver eneste gang man teller|Gult er en farge som ikke kan lages to ganger # Skriv opp hva du gjorde: vekt, tid, beis og sted. Da kan du komme nær den samme fargen igjen. # Hva kan ha vært forskjellig?
345 # Hvilke planter er det greit å plukke til farging? # Planter det er mange av, og som du kjenner # De sjeldneste plantene, for de har sterkest farge|Alle planter, bare du plukker dem i regnvær|Planter fra hagen til naboen når det er mørkt # Noen planter er giftige, og noen er fredet. Spør en voksen, og ta bare litt fra hvert sted. # Hva hvis planten er giftig eller sjelden?
345 # Tynne, ville streker går på kryss og tvers i en voksbatikk. Hvordan ble de til? # Voksen sprakk da stoffet ble krøllet # Noen tegnet dem med en syl til slutt|Stoffet ble klippet opp og sydd sammen|Fargen var blandet med for mye vann # Det heter krakelering, og er en del av uttrykket. # Hva skjer når du bretter noe med hard voks på?
45 # Batikkmønsteret **kawung** fra Java har fire ovale former i kors. Hvordan kan du lære av det uten å kopiere? # Lage din egen gjentatte form og si hva du er inspirert av # Tegne det helt likt av og skrive at du fant på det selv|Bruke det likt og kalle det et norsk mønster|La være å fortelle at mønsteret kommer fra Java # Kunnskapen har gått i arv gjennom mange generasjoner. Nevn hvor ideen kommer fra. # Hva vil du at andre skal gjøre når de bruker din idé? # orn:kawung
45 # Du skal ha **tre** farger i en voksbatikk: hvitt, gult og oransje. Når legger du på voks? # Først på det hvite, så på det gule etter gult bad # Bare én gang, helt til slutt, over hele stoffet|Først på det oransje, så på det hvite|Før hvert bad på akkurat det samme stedet # Hvitt vernes først. Gult bad. Så vernes det gule. Rødt bad til slutt: Rødt oppå gult blir oransje. # Hvilken farge er ferdig først?
5 # Hvilken plan gir **minst** sløsing med vann og farge? # Farge det lyseste først og bruke badet om igjen # Tømme ut badet etter hvert eneste plagg|La vannet renne mens stoffet ligger til tørk|Lage et nytt bad for hver liten prøve # Et fargebad gir ofte lysere farge andre gang. Det kalles et etterbad, og kan være like fint. # Er badet tomt for farge etter første runde?
`);
FIG.orn = id => F.ornament(id, { maks: 240 });
const tfP = lesP(`
12 # Stramme strikker holder fargen ute. # Løse strikker gir den skarpeste ringen.
12 # Bjørkeløv kan gi gult garn. # Bjørkeløv gir alltid knallrødt garn.
123 # En voksen har ansvaret for varm voks. # Varm voks er helt ufarlig å ta på.
234 # I batikk begynner vi med den lyseste fargen. # I batikk begynner vi med den mørkeste fargen.
234 # Beis hjelper fargen å feste seg. # Beis tar bort all farge fra garnet.
345 # Indigo blir blå når den møter luft. # Indigo mister fargen når den møter luft.
345 # Samme plante kan gi ulik farge fra år til år. # Samme plante gir nøyaktig lik farge hver gang.
45 # Batikk fra Indonesia står på UNESCOs liste. # Batikk ble funnet opp i Norge i 2009.
`);
const tfRek = rekkene(`
123 # Du skal farge en T-skjorte med knytebatikk. Hva er rekkefølgen? # Vask og fukt T-skjorta|Vri den og sett på strikker|Drypp på fargen|La den virke så lenge det står på pakka|Skyll til vannet er klart|Ta av strikkene # Hva må gjøres mens stoffet er hvitt? # Vask → knyt → farg → vent → skyll → åpne.
345 # Garnet skal bli gult av bjørkeløv. Hva er rekkefølgen? # Plukk løv det er mye av|Trekk løvet i varmt vann|Sil av løvet|Legg det beisede garnet i badet|Skyll garnet|Heng det til tørk # Hva må skje før vannet blir et fargebad? # Plukk → trekk → sil → farg → skyll → tørk. Garnet er beiset på forhånd.
45 # En batikk skal ha hvite prikker, gule blader og **grønn** bakgrunn. Hva er rekkefølgen? # Voks på prikkene|Gult bad|Voks på bladene|Blått bad|Stryk ut voksen # Hvilken farge skal være lysest? Og hva blir blått oppå gult? # Det lyseste vernes først. Der det blå kommer oppå det gule, blir det grønt.
`);
const tfTegn = tegnsel([
  { g: "1234", sp: "Tegn hvordan du tror en **knytebatikk** blir når midten av stoffet er vridd til en spiral og surret med strikker.", o: { format: "kvadrat", farger: ["blå", "lilla", "gul"], bunn: `<circle cx="120" cy="120" r="4" fill="#b9b2a4"/>` }, sjekk: ["Armene går ut fra midten", "Noen steder er hvite, der strikkene var", "Du har brukt to eller tre farger"], hint: "Tenk på en virvel i vann.", los: "Sammenlign med et ferdig stoff. Spiralen kommer av at alle foldene møtes i midten." },
  { g: "345", sp: "Tegn et **eget batikkmønster** av én form som gjentas i rutene. Lag det hvite først, i tankene.", o: { format: "kvadrat", farger: ["blå", "brun", "svart"], bunn: `<path d="M80 0V240M160 0V240M0 80H240M0 160H240" stroke="#c9c2b4" stroke-width="1.4" stroke-dasharray="5 4"/>` }, sjekk: ["Formen er din egen", "Den er lik i alle rutene", "Du vet hva som skal være hvitt, og hvor voksen må ligge"], hint: "Velg noe enkelt, som et blad, en dråpe eller en nøkkel.", los: "Der voksen ligger, blir det hvitt. Tegn gjerne den omvendte utgaven også, så ser du forskjellen." }
]);
sjette({
  id: "kh6-tekstilfarge", kap: "Metall, farge og bruer", navn: "Farge på tekstil", ikon: "🎨", om: "Knytebatikk, voksbatikk og farge fra planter.",
  forklar: () => [
    { t: "Alle batikkteknikker har samme hemmelighet: **Noe stenger fargen ute.** Her er det strikker som strammer.", f: F.teknikk("knytebatikk", 2, { b: 300 }) },
    { t: "Når du åpner stoffet, er det hvitt der strikkene var. Midten blir en **spiral**.", f: F.teknikk("knytebatikk", 4, { b: 300 }) },
    { t: "I **voksbatikk** tegner man med smeltet voks. Kunsten er mest kjent fra Java i Indonesia, og står på UNESCOs liste. Varm voks er en voksenjobb.", f: F.teknikk("batikk", 2, { b: 300 }) },
    { t: "Begynn med den **lyseste** fargen. Så verner du den med voks, og farger mørkere. Mønsteret kawung er fra Java.", f: F.ornament("kawung", { navn: true, maks: 280 }) },
    { t: "Planter kan også gi farge. Garnet må **beises** først, så fargen fester seg.", f: F.tabell([["Farge", "Planter"], ["Gult", "bjørkeløv, røsslyng, reinfann"], ["Rødt", "krapp, hvitmaure"], ["Blått", "vaid, indigo"]]) },
    { t: "Bruk egne gryter, hansker og forkle. Plukk bare planter det er **mange av**, og som du kjenner. Noen er giftige." },
    { t: "**Lag selv:** Farg et tøystykke i ren bomull med knytebatikk på 60 minutter, pluss ventetid. Du trenger strikker, tekstilfarge, hansker og forkle, og en voksen. Du har lyktes når du kan **forklare hvorfor** det er hvitt akkurat der det er hvitt.", f: F.teknikk("knytebatikk", 3, { b: 280 }) }
  ],
  oppgave: blanding(["kvSSBUUbRqqpt", "kvSNBUUbRqqprt", "kfSNBUoPRqqqprt", "kfNBUoPRqqqprrt", "kfNBUoPRqqqprrt"], { k: tfKurv.s, v: tfKurv.v, f: tfKurv.f, P: tfPl.s, S: tfSteg.b, N: tfSteg.n, B: tfBland, U: tfRute, b: tfBegr.p, o: tfBegr.o, R: tfRegn, q: spm(tfQ), p: sanne(tfP, "Tenk på hva som skjer der fargen ikke kommer til."), r: tfRek, t: tfTegn }),
  rask: raskAv(`
Gir gult garn # bjørkeløv
Gir rødt garn # krapp
Blir blå i luft # indigo
Stenger fargen ute # voks
Får fargen til å feste # beis
Vanlig beis # alun
Surres rundt stoffet # strikk
Øya med kjent batikk # Java
Vann med farge i # fargebad
Fargen du bruker først # den lyseste
`)
});

/* ---------- Bruer ---------- */
// Små bruer: bjelke, bue, fagverk, henge, skraastag
const BRU = (t, o = {}) => { const S = (d, w = 4, f = "#5d6573") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, xs = [...Array(9).keys()].map(i => 60 + i * 25); const over = { bjelke: "", bue: S("M34 176Q160 44 286 176", 9, "#a9835a") + xs.map(x => S(`M${x} 100V${Math.round(176 - 66 * (1 - ((x - 160) / 126) ** 2)) - 3}`, 3, "#a9835a")).join(""), fagverk: S("M40 100L80 54H240L280 100M80 54L120 100L160 54L200 100L240 54", 5, "#b04a34"), henge: S("M8 100L70 28Q160 142 250 28L312 100", 4, "#33485e") + xs.slice(1, 8).map(x => S(`M${x} 100V${Math.round(85 - 57 * ((x - 160) / 90) ** 2 * -1 - 57) + 28 > 0 ? Math.round(85 - 57 * (1 - 1) + 0) - Math.round(57 * ((x - 160) / 90) ** 2) : 85}`, 2, "#33485e")).join("") + S("M70 24V176M250 24V176", 9, "#8a5a3c"), skraastag: [18, 44, 70, 120, 146, 172].map(d => "").join("") + [-126, -90, -54, 54, 90, 126].map(d => S(`M160 20L${160 + d} 100`, 2.5, "#33485e")).join("") + S("M160 16V176", 10, "#8a5a3c") }[t]; return F.svg(320, 190, `<rect width="320" height="190" rx="8" fill="#e4f1f7"/><path d="M0 176Q80 166 160 176T320 176V182Q320 190 312 190H8Q0 190 0 182Z" fill="#7fb9d6"/><path d="M0 100H40L30 190H8Q0 190 0 182ZM320 100H280L290 190H312Q320 190 320 182Z" fill="#9a8c74"/>` + over + `<path d="M0 100H320" stroke="#4a4a55" stroke-width="${t === "bjelke" ? 13 : 7}"/>`, { alt: "En bru", maks: 320, ...o }); };
const BRUNAVN = { bjelke: "bjelkebru", bue: "buebru", fagverk: "fagverksbru", henge: "hengebru", skraastag: "skråstagbru" };
const BRUOM = { bjelke: "En bjelke som hviler på støtter. Den blir trykket sammen øverst og strukket nederst.", bue: "Buen fører vekten ut til sidene og ned i fjellet.", fagverk: "Mange trekanter gjør den sterk og lett.", henge: "Veien henger i kabler som er strukket mellom høye tårn.", skraastag: "Rette kabler går på skrå fra tårnet til veien." };
FIG.bru = k => BRU(k);
const brType = (n, r) => { const l = r.trekk(Object.keys(BRUNAVN).filter(k => n > 2 || k !== "skraastag"), 4), k = l[0], m = r.hel(0, 2); return m === 0 ? { type: "valg", sp: "Hva slags bru er dette?", fig: BRU(k), svar: BRUNAVN[k], feil: l.slice(1).map(x => BRUNAVN[x]), hint: "Hva er det som holder veien oppe?", losning: BRUOM[k] } : m === 1 ? { type: "valg", sp: `Hvilken er en **${BRUNAVN[k]}**?`, svar: { f: BRU(k) }, feil: l.slice(1).map(x => ({ f: BRU(x) })), liten: true, hint: "Navnet forteller hva som bærer.", losning: BRUOM[k] } : { type: "valg", sp: `Hvilken bru passer til dette?\n\n«${BRUOM[k]}»`, svar: { f: BRU(k) }, feil: l.slice(1).map(x => ({ f: BRU(x) })), liten: true, hint: "Let etter det som bærer.", losning: `Det er en **${BRUNAVN[k]}**.` }; };
const brKraft = kurvene(["Trykk: skyves sammen", "Strekk: dras fra hverandre"], `
0 # Tårnene i en hengebru # Kablene drar tårnene nedover, så de trykkes sammen. # 12345
0 # Steinene i en buebru # Hver stein presses mot den neste. # 12345
0 # Oversiden av en bjelke som bøyer seg ned # Der blir materialet litt kortere. # 2345
0 # En søyle under et tungt tak # Taket presser den mot gulvet. # 1234
0 # Beina på en krakk du sitter på # Du presser dem mot gulvet. # 123
1 # Kablene i en hengebru # Veien henger i dem. # 12345
1 # Undersiden av en bjelke som bøyer seg ned # Der blir materialet litt lengre. # 2345
1 # Tauet i en tautrekking # Begge lag drar. # 123
1 # Kjettingen på en huske # Den drar oppover mens du henger i den. # 1234
1 # Kablene på en skråstagbru # De holder veien oppe. # 345
`, { sp: "Hva slags kraft virker? Sorter.", en: t => `**${pkt(t)}**\n\nEr det trykk eller strekk?`, alle: k => `Hvor er det **${k.split(":")[0].toLowerCase()}**?`, hint: "Kunne du byttet den ut med et tau? Da er det strekk. Et tau kan ikke trykkes." });
const brSim = lista([
  { g: "123", f: (n, r) => { const f = r.av(["kant", "bue", "brettet", "ror"]), P = { kant: [4, "Papiret med brettede kanter"], bue: [6, "Buen"], brettet: [18, "Trekkspillet"], ror: [26, "Rørene"] }[f], g = 10 * r.hel(2, P[0]); return { type: "sim", sim: "papirprofil", sp: `Velg formen selv. Legg på så mange klosser at det ligger **${g} g** på brua, uten at papiret gir etter.`, start: { form: "flat", last: 1 }, vis: ["form", "last"], avlesning: true, maal: { vekt: [g, g] }, riktige: { form: f, last: g / 10 }, hint: "Hver kloss er 10 g. Flatt papir bærer nesten ingenting.", losning: `${g} g er ${g / 10} klosser. ${P[1]} bærer det. I denne modellen bærer rør og trekkspill mest, fordi papiret står på høykant.` }; } }
]);
const PROF = [["ror", "Rullet til rør", 26], ["brettet", "Brettet som trekkspill", 18], ["bue", "Bøyd til en bue", 6], ["kant", "Med brettede kanter", 4], ["flat", "Helt flatt", 0]];
const brProf = (n, r) => { const l = r.trekk(PROF, 3).sort((a, b) => b[2] - a[2]), mest = r.av([true, false]), s = mest ? l[0] : l[2]; return r.av([0, 1]) ? { type: "valg", sp: `Du bygger papirbruer av ett A4-ark hver, som i modellen «Hva bærer papiret?» på siden. Hvilken bærer **${mest ? "mest" : "minst"}**?`, svar: s[1], feil: l.filter(x => x !== s).map(x => x[1]), hint: "I hvilken av bruene står mest av papiret på høykant?", losning: `I modellen er rekkefølgen, fra mest til minst: ${l.map(x => liten1(x[1])).join(", så ")}. Jo mer av papiret som står på høykant, jo stivere blir det.` } : { type: "rekke", sp: "Alle bruene er laget av ett A4-ark, som i modellen «Hva bærer papiret?» på siden. Sett dem i rekkefølge fra den som bærer **mest**.", svar: l.map(x => x[1]), hint: "Papir som står på høykant, bøyer seg minst.", losning: l.map((x, i) => `${i + 1}. ${x[1]}`).join("\n") + "\nSlik er det i modellen. Bygg dem selv, og prøv: Brettene og teipen avgjør mye." }; };
// Rammer av stenger: hjørner og skråstenger
const PKT6 = (k, R0 = 76, cx = 110, cy = 100) => [...Array(k).keys()].map(i => { const v = -Math.PI / 2 + (k === 4 ? Math.PI / 4 : 0) + i * 2 * Math.PI / k; return [Math.round(cx + R0 * Math.cos(v)), Math.round(cy + R0 * Math.sin(v))]; });
const RAMME = (k, d, o = {}) => { const p = PKT6(k), st = (a, b, f) => `<path d="M${a}L${b}" stroke="#7a5a36" stroke-width="11" stroke-linecap="round"/><path d="M${a}L${b}" stroke="${f}" stroke-width="8" stroke-linecap="round"/>`; return F.svg(220, 200, p.map((a, i) => st(a, p[(i + 1) % k], "#e2be82")).join("") + d.map(j => st(p[0], p[j], "#8fc4dc")).join("") + p.map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="6" fill="#4b4b57"/>`).join(""), { alt: `En ramme av pinner med ${k} hjørner`, maks: 220, ...o }); };
const KN = { 3: "trekant", 4: "firkant", 5: "femkant", 6: "sekskant" };
const brRamme = lista([
  { g: "1234", f: (n, r) => { const k = r.av([4, 5, 6]), full = r.trekk([...Array(k - 3).keys()].map(i => i + 2), k - 3); return { type: "valg", sp: "Rammene er laget av pinner med splitter i hjørnene. Hvilken kan **ikke** skyves skjev?", svar: { f: r.av([true, false]) && n < 3 ? RAMME(3, []) : RAMME(k, full) }, feil: [{ f: RAMME(k, full.slice(1)) }, { f: RAMME(k === 6 ? 4 : k + 1, []) }], liten: true, hint: "Er rammen delt helt opp i trekanter?", losning: "En trekant kan ikke endre form uten at en pinne knekker. Er det én firkant igjen, kan rammen skyves skjev." }; } },
  { g: "345", f: (n, r) => { const k = r.av([4, 5, 6]), har = r.hel(0, k - 4), d = r.trekk([...Array(k - 3).keys()].map(i => i + 2), har); return regnut(`Rammen er laget av pinner med splitter i hjørnene. Hvor mange skråpinner må du **minst legge til** for at den skal bli stiv?`, k - 3 - har, "pinner", "Del rammen opp i trekanter med streker som ikke krysser hverandre.", `En ${KN[k]} blir delt i ${k - 2} trekanter av ${k - 3} ${k === 4 ? "skråpinne" : "skråpinner"}. ${har ? `${har} er der alt, så du trenger **${k - 3 - har}** til.` : `Svaret er **${k - 3}**.`}`, [[k - 2, "Det er antallet trekanter. Tell pinnene som deler."]], { fig: RAMME(k, d) }); } }
]);
const brRegn = lista([
  { g: "345", f: (n, r) => { const [navn, m] = r.av([["Hardangerbrua", 1310], ["1915 Çanakkale-brua", 2023]]), [s, d] = r.av([[1000, 1000], [2000, 2000], [500, 500]]); return regnut(`${navn} har ${m} meter mellom tårnene. Klassen lager en modell i målestokk **1:${s}**.\n\nHvor mange **cm** blir det mellom tårnene på modellen?`, m * 100 / d, "cm", `Gjør om til centimeter. Del så på ${s}.`, `${tall(m * 100)} cm : ${s} = **${tall(m * 100 / d)} cm**.`, [[m / d, "Det er i meter. Gang med 100."]]); } },
  { g: "234", f: (n, r) => { const l = r.av([40, 50, 60]), b = r.hel(4, 9), v = r.hel(2, 9) * 100; return regnut(`Brua av ispinner veier **${b * 10} g** og tåler **${v * b / 10 >= 100 ? v * 2 : v} g**.\n\nHvor mange ganger sin egen vekt tåler den?`.replace(/tåler \*\*\d+ g/, `tåler **${b * 10 * (v / 100)} g`), v / 100, "ganger", "Del det den tåler, på det den veier.", `${b * 10 * (v / 100)} : ${b * 10} = **${v / 100} ganger** sin egen vekt. Slik sammenligner vi bruer som ikke er like store.`); } },
  { g: "123", f: (n, r) => { const s = r.hel(2, 5), p = r.av([8, 10, 12]), m = r.av([3, 4]); return regnut(`Klassen er delt i ${m * s} grupper. Hver gruppe får **${p} sugerør** til brua si.\n\nHvor mange sugerør trenger dere?`, m * s * p, "sugerør", "Gang antall grupper med antall sugerør.", `${m * s} · ${p} = **${m * s * p}**.`); } },
  { g: "2345", f: (n, r) => { const t = r.hel(3, 9); return regnut(`Et fagverk er en rekke med **${t} trekanter** av pinner. Trekantene deler sider med hverandre.\n\nHvor mange pinner trengs?`, 2 * t + 1, "pinner", "Den første trekanten har tre pinner. Hvor mange nye trengs til den neste?", `3 pinner til den første, og 2 til hver ny: 3 + ${t - 1} · 2 = **${2 * t + 1}**.`, [[3 * t, "Nabotrekanter deler en pinne, så du trenger færre."]], { fig: F.svg(40 * t + 60, 90, [...Array(t).keys()].map(i => `<path d="M${10 + i * 40} ${i % 2 ? 20 : 74}L${50 + i * 40} ${i % 2 ? 74 : 20}L${90 + i * 40} ${i % 2 ? 20 : 74}Z" fill="#f3e2c0" stroke="#a9835a" stroke-width="5" stroke-linejoin="round"/>`).join(""), { alt: "En rekke med trekanter som deler sider", maks: 300 }) }); } }
]);
const brQ = lesQ(`
12 # Hvorfor er en **trekant** så nyttig når du bygger? # Den kan ikke skyves skjev # Den er lettest å tegne|Den bruker flest pinner|Den ser ut som et hus # Skal en trekant endre form, må en side bli lengre eller kortere. # Hva skjer når du dytter på en firkant av pinner?
12 # Du legger en linjal over to bøker. Når bøyer den seg **minst** med en vekt på? # Når den står på høykant # Når den ligger flatt|Når bøkene står lenger unna|Når den er varm # Høyden på bjelken betyr mest. # Prøv selv med en linjal!
123 # Du skal bygge en bru av ett ark papir. Hva er lurest? # Brette det som et trekkspill # Klippe det i små biter|La det ligge helt flatt|Gjøre det litt vått først # Brettene står på høykant og gjør papiret stivt. # Når bøyer papiret seg minst?
123 # Hva gjør en ingeniør når modellen av brua knekker? # Ser hvor den knakk, og forsterker der # Bygger nøyaktig den samme en gang til|Skylder på vektene og slutter|Maler over sprekken, så den ikke synes # Bruddet viser hvor den er svakest. Det er god kunnskap. # Hva har du lært av at den knakk?
234 # En bjelke bøyer seg ned på midten. Hva skjer på **undersiden**? # Den strekkes og blir litt lengre # Den trykkes sammen og blir litt kortere|Den blir varm og utvider seg oppover|Ingenting, bare oversiden merker det # Øverst er det trykk, og nederst er det strekk. Derfor sprekker bjelken nederst. # Tegn en strek øverst og en nederst på et viskelær, og bøy det. # bru:bjelke
234 # Hvorfor må en **buebru** ha solid grunn på begge sider? # Buen skyver utover mot sidene # Buen drar sidene inn mot hverandre|Buen er lettere enn vannet under|Buen må kunne rulle fram og tilbake # Uten noe å skyve mot blir buen flat og raser. # Press en papirbue ned mot bordet. Hva gjør endene? # bru:bue
234 # Hvilken bru brukes når det er **aller lengst** mellom støttene? # Hengebru # Bjelkebru|Steinbru med én bue|En planke over bekken # Kablene er sterke i strekk og veier lite. Verdens lengste spenn i 2026 er på 2023 meter. # Hvilken har kabler?
234 # En bjelkebru blir for lang og bøyer seg. Hva hjelper? # Å sette en støtte på midten # Å male den i en lys farge|Å legge mer vekt på midten|Å gjøre den dobbelt så tynn # Kortere avstand mellom støttene gjør brua mye stivere. # Hvordan kan avstanden bli kortere?
345 # Hvorfor er et **fagverk** ofte bedre enn en tett bjelke? # Det er sterkt og stivt, men veier lite # Det er tyngre og blir liggende i ro|Det trenger ingen støtter i endene|Det kan bygges uten å måle noe # Materialet er bare der kreftene går. # Hva ville skjedd om alle hullene var fylt igjen? # bru:fagverk
345 # Et **tau** kan brukes i en hengebru, men ikke som søyle. Hvorfor? # Det tåler strekk, men ikke trykk # Det tåler trykk, men ikke strekk|Det er for tungt til å stå rett|Det har ikke riktig farge til en søyle # Prøv å skyve på et tau. Det bare legger seg. # Hva skjer når du dytter på enden av et tau?
345 # Mur og stein tåler mye trykk, men lite strekk. Hvilken form passer da best? # Bue # Lang, flat plate|Hengende kabel|Tynn pinne på skrå # I en bue er alt trykk. Derfor står steinbuer fra romertiden ennå. # I hvilken form blir alle steinene presset sammen?
345 # Hvorfor tester dere bruene med vekter som økes **litt om gangen**? # Da ser dere når og hvor den begynner å gi etter # Da slipper dere å skrive ned hvor mye den tålte|Da tåler brua mer enn den ellers ville gjort|Da kan flere stå under brua samtidig # Alt annet må være likt: samme avstand mellom bordene og vekten på samme sted. # Hva får dere vite av å slippe alt på en gang?
345 # To grupper skal sammenligne bruene sine. Hva må være **likt**? # Avstanden mellom støttene # Navnet på gruppene|Fargen på limet|Hvem som er høyest # Ellers vet dere ikke om det var brua eller avstanden som avgjorde. # Hva gjør en bru svakere uten at den er dårlig bygd?
45 # På midten av brua er kablene på en **skråstagbru** og en hengebru festet ulikt. Hva er forskjellen? # Skråstag går rett fra tårnet til veien # Skråstag går under vannet og opp igjen|Hengebruer har ingen kabler i det hele tatt|Skråstag er laget av stein og ikke av stål # I hengebrua henger veien i loddrette stenger fra én stor bue av kabel. # Følg én kabel med fingeren. Hvor ender den?
45 # Det står ofte skråkryss mellom stolpene på et stillas. Hva er de til? # De hindrer at det skyves skjevt av vind # De gjør det lettere å klatre opp på utsiden|De holder regnet borte fra dem som arbeider|De viser hvor mange etasjer huset skal ha # Krysset lager trekanter i alle firkantene. # Hva mangler et stillas av bare firkanter?
5 # Bruforslaget bruker dobbelt så mye materiale og tåler bare litt mer. Hva er et godt råd? # Flytt materialet dit kreftene er størst # Bruk enda litt mer overalt, så det blir jevnt|Slutt å måle, og velg den som er finest|Kutt ut endene, for de gjør ingen nytte # En god konstruksjon er sterk nok med lite materiale. # Hvor er bjelken mest belastet: midt på eller i endene?
5 # En bru skal stå ved havet i hundre år. Hva må bestemmes sammen med formen? # Materiale, vedlikehold og hvem som skal bruke den # Bare hvor mange biler som passer i bredden|Hvilken farge naboene har på huset sitt|Hvor fort den kan rives igjen etterpå # Salt vann ruster stål. Folk går, sykler og kjører. Alt er en del av oppdraget. # Hva kan skje med en bru på hundre år?
`);
const brP = lesP(`
12 # En trekant av pinner holder formen. # En firkant av pinner kan aldri bli skjev.
12 # Brettet papir bærer mer enn flatt papir. # Flatt papir bærer mest.
123 # En bjelke bøyer seg mindre på høykant. # En bjelke bøyer seg mindre når den ligger flatt.
234 # Kablene i en hengebru er i strekk. # Kablene i en hengebru blir trykket sammen.
234 # Buen skyver ut mot sidene. # Buen drar sidene inn mot midten.
345 # Når en bjelke bøyer seg ned, er det strekk på undersiden. # Når en bjelke bøyer seg ned, er det bare trykk i hele bjelken.
345 # Et fagverk er bygd av trekanter. # Et fagverk er bygd av runde ringer.
45 # Hardangerbrua har 1310 meter mellom tårnene. # Hardangerbrua er den lengste hengebrua i verden.
`);
const brRek = rekkene(`
123 # Gruppen skal bygge en bru av papir og teip. Hva er rekkefølgen? # Mål avstanden mellom bordene|Tegn to ulike forslag|Bygg det beste|Legg på litt og litt vekt|Forsterk der den gir etter # Hva må dere vite før dere tegner? # Mål → skisse → bygg → test → forbedre.
345 # Sett bruene i rekkefølge etter **hvor langt de går uten støtte**, fra kortest. # En planke over en bekk|En bjelkebru over en liten elv|Hardangerbrua|1915 Çanakkale-brua i Tyrkia # Hardangerbrua har 1310 meter mellom tårnene. # Hardangerbrua: 1310 m. 1915 Çanakkale: 2023 m, det lengste i verden i 2026.
`);
const brTegn = tegnsel([
  { g: "1234", sp: "Tegn en bru av **trekanter** mellom de to bordene. Den skal bygges av sugerør eller ispinner.", o: { format: "liggende", farger: ["svart", "rød", "blå"], bunn: `<path d="M0 118H44V180M240 118H196V180" fill="none" stroke="#a9835a" stroke-width="5"/>` }, sjekk: ["Brua ligger på begge bordene", "Du finner ingen firkanter uten skråpinne", "Du kan telle hvor mange pinner du trenger"], hint: "Begynn med veien. Lag så en rekke med trekanter oppå.", los: "Tell pinnene og hjørnene. Er alt delt i trekanter, holder den formen." },
  { g: "345", sp: "Tegn en **hengebru**. Fargelegg det som trykkes sammen rødt, og det som strekkes blått.", o: { format: "liggende", farger: ["rød", "blå", "svart"], bunn: `<path d="M0 130H34V180M240 130H206V180" fill="none" stroke="#9a8c74" stroke-width="5"/>` }, sjekk: ["Kablene går over tårnene og festes på land", "Tårnene er røde", "Kablene er blå"], hint: "Hva kunne vært et tau? Det er i strekk.", los: "Tårnene er i trykk. Kablene er i strekk, også de som er festet i fjellet bak tårnene." }
]);
sjette({
  id: "kh6-bruer", kap: "Metall, farge og bruer", navn: "Bruer og krefter", ikon: "🌉", om: "Finn ut hvorfor bruer ikke faller ned, og bygg en selv.",
  forklar: () => [
    { t: "Prøv de fire bruene, og legg på biler. Hvilken **bøyer seg** mest?", f: F.sim("bru") },
    { t: "Når brua bøyer seg, virker to krefter: **Trykk** skyver sammen, og **strekk** drar fra hverandre. I en bjelke er det trykk øverst og strekk nederst.", f: BRU("bjelke") },
    { t: "**Buen** gjør alt om til trykk og skyver utover. Derfor må den ha noe solid å stå mot på begge sider.", f: BRU("bue") },
    { t: "Et **fagverk** er mange trekanter. En trekant holder formen, og derfor blir brua sterk uten å bli tung.", f: BRU("fagverk") },
    { t: "**Hengebrua** kan gå lengst. Kablene er i strekk, og tårnene i trykk. Hardangerbrua har 1310 meter mellom tårnene.", f: BRU("henge") },
    { t: "Papir er svakt når det ligger flatt. Prøv å brette, bøye og rulle det.", f: F.sim("papirprofil") },
    { t: "**Lag selv:** Bygg en bru av **ti A4-ark og en halv meter teip** på 45 minutter. Den skal gå 40 cm mellom to bord. Legg på en og en bok, og hold føttene unna. Du har lyktes når brua tåler to bøker, og dere kan si **hvor** den ville ha gitt etter først." }
  ],
  oppgave: blanding(["TTkvSPGRqqpt", "TTkvSPGRqqprt", "TTkSPGRqqqprrt", "TTfPGGRqqqprrt", "TTfPGGRqqqqprrt"], { T: brType, k: brKraft.s, v: brKraft.v, f: brKraft.f, S: brSim, P: brProf, G: brRamme, R: brRegn, q: spm(brQ, "Bygg det av papir i tankene."), p: sanne(brP, "Hva skyves sammen, og hva dras fra hverandre?"), r: brRek, t: brTegn }),
  rask: raskAv(`
Kraft som skyver sammen # trykk
Kraft som drar # strekk
Form som ikke blir skjev # trekant
Mange trekanter # fagverk
Veien henger i kabler # hengebru
Skyver ut til sidene # bue
Bjelke som står opp # høykant
Kablene i hengebrua # strekk
Tårnene i hengebrua # trykk
Rette kabler fra tårnet # skråstagbru
`)
});

/* ---------- Duodji ---------- */
const VERK = (id, o = {}) => F.kunstverk(id, { maks: 330, tittel: true, ...o }), LITE = (id, alt) => ({ f: F.kunstverk(id, { liten: true, maks: 170, alt: alt || F.KUNST[id].alt }) });
FIG.verk = id => VERK(id);
FIG.ting = id => F.gjenstand(id, { b: 230, alt: "En gjenstand" });
// Ord på tre samiske språk: norsk, nordsamisk, lulesamisk, sørsamisk
const SAMISK = R(`
kopp av tre # guksi # gukse # guksie
kniv # niibi # nijbbe # nejpie
belte # boagán # avve # svætnoe
kofte # gákti # gáppte # gaeptie
horn # čoarvi # tjoarvve # tjåervie
tre # muorra # muorra # moere
ull # ullu # hullo # ålloe
samisk håndverk # duodji # duodje # duedtie
`), SPRAAK = ["nordsamisk", "lulesamisk", "sørsamisk"];
const duOrd = lista([
  { g: "12345", f: (n, r) => { const [x, ...f] = r.trekk(SAMISK, 4), i = n < 3 ? 0 : r.hel(0, 2); return { type: "valg", sp: `Hva betyr **${x[i + 1]}** på ${SPRAAK[i]}?`, svar: x[0], feil: f.map(y => y[0]), hint: "Noen av ordene ligner på det norske ordet. Hvilke har du møtt i stegene?", losning: `${stor1(x[0])} heter ${x[1]} på nordsamisk, ${x[2]} på lulesamisk og ${x[3]} på sørsamisk.` }; } },
  { g: "123", f: (n, r) => { const l = r.trekk(SAMISK, n < 3 ? 3 : 4); return { type: "par", sp: "Koble det norske ordet til det **nordsamiske**.", par: l.map(x => [x[0], x[1]]), hint: "Ta de ordene du kjenner igjen først.", losning: l.map(x => `**${stor1(x[0])}:** ${x[1]}`).join("\n") }; } },
  { g: "345", f: (n, r) => { const x = r.av(SAMISK.filter(y => new Set(y.slice(1)).size === 3)); return { type: "par", sp: `Slik skrives «${x[0]}» på tre samiske språk. Koble ordet til språket.`, par: SPRAAK.map((s, i) => [x[i + 1], s]), hint: "Sørsamisk har ofte æ og e på slutten, og lulesamisk har ofte dobbel konsonant.", losning: `Nordsamisk: ${x[1]}. Lulesamisk: ${x[2]}. Sørsamisk: ${x[3]}. Samisk er flere språk, og derfor skriver vi hvilket språk ordet er fra.` }; } }
]);
const duHard = kurvene(["Hard duodji", "Myk duodji"], `
0 # %guksi=kopp # Den skjæres i tre. # 12345
0 # %niibi=kniv # Skaft og slire lages av tre og horn. # 12345
0 # %nahppi=melkebolle # Den hules ut av tre. # 12345
0 # en spenne av reinhorn # Horn er et hardt materiale. # 12345
0 # nålehus av bein # Bein er et hardt materiale. # 2345
0 # skrin av bjørk # Tre er et hardt materiale. # 1234
1 # %komager=komager med bånd # Skoene er av skinn, og båndene er av ull. # 12345
1 # %band=vevd belte # Belter veves av ullgarn. # 12345
1 # veske av reinskinn # Skinn er et mykt materiale. # 12345
1 # votter av ull # Ull er et mykt materiale. # 1234
1 # skaller, vintersko av reinpels # De sys av skinn med hårene på. # 2345
1 # brodert bringeklede med tinntråd # Tinntråden sys fast på tekstil eller skinn. # 345
`, { sp: "**Hard duodji** er av tre, horn og bein. **Myk duodji** er av skinn, pels og ull. Sorter.", en: t => `**${stor1(t)}**\n\nEr det hard eller myk duodji?`, alle: k => `Hva er **${k.toLowerCase()}**?`, hint: "Tenk på hva det er laget av, og ikke på hvordan det ser ut." });
const duGodt = kurvene(["Et godt valg", "Tenk en gang til"], `
0 # Du vever et bånd med farger og mønster du har valgt selv # Teknikken kan alle lære, og mønsteret er ditt. # 12345
0 # Du skriver at du lærte flettingen av en som driver med duodji # Da får den som kan det, æren. # 12345
0 # Du kjøper en guksi med merket Sámi Duodji # Da er den samisk håndverk laget av en same. # 2345
0 # Du skriver «nordsamisk» etter ordet duodji # Samisk er flere språk. # 2345
0 # Du spør før du bruker et mønster du er usikker på # Noen mønstre hører til en familie eller et sted. # 12345
1 # Du kler deg ut i en hjemmelaget kofte på karneval # Gákti er klær med tilhørighet, og ikke et kostyme. # 12345
1 # Du kopierer et bånd som viser hvilken familie noen hører til # Det forteller noe som ikke stemmer om deg. # 2345
1 # Du pynter en kopp med tegn fra en gammel samisk tromme # Tegnene hørte til i samisk religion, og trommene ble tatt fra folk med tvang. # 2345
1 # Du skriver at duodji var noe samer drev med i gamle dager # Duodji er levende i dag. # 12345
1 # En butikk selger masselagde kopper fra fabrikk som «ekte samisk» # Det lurer kunden og tar inntekten fra dem som lager duodji. # 345
`, { sp: "Hva er et godt valg når du lærer av **samisk håndverk**?", en: t => `**${pkt(t)}**\n\nEr det et godt valg?`, alle: k => k === "Et godt valg" ? "Hva er **gode valg**?" : "Når bør du **tenke en gang til**?", hint: "Hvem har laget det, og hva betyr det for dem?" });
const duKunst = begreper(`
Iver Jåks # skulpturer i tre, horn og bein som får forandre seg i vær og vind # 12345
Britta Marakatt-Labba # broderte fortellinger på lin, blant annet en som er nesten 24 meter lang # 12345
Outi Pieski # store kunstverk av tråder, knyttet som frynsene på sjal # 2345
Máret Ánne Sara # kunst med reinskaller, om retten til å ha rein # 2345
Joar Nango # et samisk bibliotek om bygging som reiser fra sted til sted # 345
John Savio # tresnitt med rein, ulv og mennesker på vidda # 12345
`);
const duBegr = begreper(`
duojár # nordsamisk ord for den som lager duodji # 2345
rirkule # rund utvekst på et bjørketre, som er seig og sterk # 12345
kommagbånd # vevd bånd som surres rundt skoen og leggen # 12345
skaller # vintersko av reinskinn med pels # 1234
tinntråd # tråd av metall som sys på skinn og klede # 345
komse # bærbar vugge av tre og skinn # 1234
båndgrind # redskap til å veve smale bånd # 12345
gákti # nordsamisk ord for kofte # 12345
dáidda # nordsamisk ord for kunst # 345
Sápmi # området der samene har levd lenge, i fire land # 12345
`);
const duSteg = stegene(["grindvev", "flette4", "grindvev"]);
const duRute = (n, r) => { const f = r.trekk(["r", "b", "g", "n", "h", "s"], n < 3 ? 2 : 3), H = n < 3 ? 5 : 7, W = n < 3 ? 6 : 8, m = Math.ceil(H / 2); const s = r.hel(0, 5), c = (x, y) => f[(Math.abs(((x + s) % (n < 3 ? 4 : 6)) - (n < 3 ? 2 : 3)) + y) % f.length], over = Array.from({ length: m }, (_, y) => Array.from({ length: W }, (_, x) => c(x, y)).join("")), svar = [...over, ...over.slice(0, H - m).reverse()], start = svar.map((q, y) => y < m ? q : ".".repeat(W)); return RUTE(`Du planlegger et **eget** vevd bånd. Mønsteret skal være speilvendt om midtraden. Fyll inn de nederste radene.`, svar, start, "I grindvev blir mønsteret ofte likt over og under midten. Her er mønsteret ditt eget, og det viser ikke hvor noen kommer fra.", "Raden rett under midten er lik raden rett over."); };
const duRegn = lista([
  { g: "123", f: (n, r) => { const b = 10 * r.hel(6, 11), k = r.av([20, 30, 40]); return regnut(`Du skal veve et belte som går rundt livet (**${b} cm**), og ha **${k} cm** i hver ende til å knyte.\n\nHvor langt må båndet bli?`, b + 2 * k, "cm", "Hvor mange ender har et bånd?", `${b} + ${k} + ${k} = **${b + 2 * k} cm**.`, [[b + k, "Båndet har to ender."]]); } },
  { g: "345", f: (n, r) => { const l = 10 * r.hel(12, 20), t = r.av([20, 25, 30, 40]); return regnut(`Båndet skal bli ${l} cm. Du legger til **50 cm** på hver tråd, fordi litt går bort i veving og knyting. Du trenger **${t} tråder** på langs.\n\nHvor mange **meter** garn går med til trådene på langs?`, (l + 50) * t / 100, "m", "Finn først hvor lang én tråd må være.", `Én tråd: ${l} + 50 = ${l + 50} cm. ${t} · ${l + 50} cm = ${tall((l + 50) * t)} cm = **${tall((l + 50) * t / 100)} m**.`, [[l * t / 100, "Du har glemt de 50 centimeterne."]]); } },
  { g: "234", f: (n, r) => { const c = r.hel(2, 5), p = r.av([6, 8, 10, 12]); return regnut(`På ${c} cm av båndet er det **${c * p} tråder** ved siden av hverandre. Du vil ha et bånd som er **${c + 2} cm** bredt med det samme garnet.\n\nHvor mange tråder trenger du?`, (c + 2) * p, "tråder", "Hvor mange tråder er det på én centimeter?", `${c * p} : ${c} = ${p} tråder per cm. ${p} · ${c + 2} = **${(c + 2) * p}**.`); } }
]);
const duQ = lesQ(`
12 # Hva er **duodji**? # Samisk håndverk og kunsthåndverk # En samisk sang til dans|En by i det samiske området|En slags norsk bunad # Duodji er nordsamisk. På lulesamisk heter det duodje, og på sørsamisk duedtie. # Hva kan man holde i hånden?
12 # Når ble duodji laget? # Før i tiden, og det lages fortsatt i dag # Bare i vikingtiden, da folk brukte tromme|Bare på skolen, i kunst og håndverk|Det sluttet da folk fikk butikker # Duodji er bruksting, kunst og yrke nå også. # Finnes det folk som lager det nå?
123 # Hva er koppen laget av? # En rund utvekst på et bjørketre # Leire som er brent i bål|Et stort reinhorn som er bøyd|Smeltet tinn i en form # Utveksten heter rirkule. Fibrene går i alle retninger, så koppen sprekker ikke så lett. # Se på årene i materialet. # ting:guksi
123 # Hva er de vevde **båndene** på komagene til? # Å snøre skoen fast og holde snøen ute # Å måle hvor langt man har gått den dagen|Å henge skoene til tørk over bålet|Å binde sammen to og to sko i butikken # Båndene surres rundt skoen og leggen. Farger og mønster kan vise hvor man kommer fra. # Hvor ville snøen kommet inn? # ting:komager
234 # Hvorfor er **gákti** (nordsamisk) ikke et kostyme? # Den viser hvor og hvem man hører til # Den er for varm til å brukes inne|Den er for dyr til å brukes på fest|Den kan bare vaskes én gang i året # Snitt, farger og bånd forteller noe sant om den som har den på. # Hva kan du lese av en kofte?
234 # Hvorfor bruker en duojár så mye av reinen som mulig? # Skinn, horn, bein og sener kan alle bli til noe # Fordi det er forbudt å ha horn liggende ute|Fordi reinen er for tung til å bære hjem hel|Fordi alle delene veier akkurat like mye # Skinn blir til sko og vesker, horn til knivskaft og sener til tråd. # Hva kan de ulike delene brukes til?
234 # Hva betyr merket **Sámi Duodji** på en ting? # At den er samisk håndverk laget av en same # At den er funnet i en gammel grav|At den er laget på fabrikk og billig|At den bare kan brukes av voksne # Merket hjelper kjøperen å skille det ekte fra etterligninger. # Hvem har nytte av et slikt merke?
234 # Hvorfor tørkes en uthulet trekopp **sakte**? # Så treet ikke sprekker # Så fargen blir rød|Så koppen blir større|Så treet blir til horn # Når utsiden tørker mye fortere enn innsiden, drar treet i seg selv og sprekker. # Hva skjer med tre når vannet forsvinner?
345 # På 1600- og 1700-tallet ble mange samiske **trommer** tatt eller brent. Hvorfor? # Misjonærer ville ha slutt på samisk religion # Trommene var så slitte at de måtte kastes|Folk trengte ved, og det fantes ikke trær|Trommene ble byttet mot nyere trommer fra byen # Trommene var viktige i religionen. Derfor er tegnene på dem ikke pynt som alle kan bruke. # Hvem hadde makt til å bestemme?
345 # Hvorfor er det noen steder arbeidet hardt for å ta **kofta** i bruk igjen? # Den ble borte da samer ble presset til å bli som andre # Den ble borte fordi ingen lenger hadde lyst på farger|Den ble borte fordi ull var forbudt i kystbygdene|Den ble borte fordi alle flyttet til et varmere land # Fornorskingen varte lenge. I dag syr folk kofter på nytt etter gamle bilder og plagg. # Hva heter tiden da samisk språk og kultur ble holdt nede?
345 # Britta Marakatt-Labba broderer samisk historie på lin. Hva slags kunst er det? # Samtidskunst som bruker en gammel teknikk # Gammel kunst fra før det fantes museer|En oppskrift på hvordan du syr en duk|Pynt til koftene i en bestemt bygd # Verket «Historjá» er nesten 24 meter langt. Hun lever og arbeider i dag. # Når ble det laget, og hva handler det om?
345 # Kunstneren Iver Jåks lot noen av verkene sine **råtne** ute i naturen. Hva kan det si oss? # At alt i naturen kommer og går # At han glemte hvor han hadde satt dem|At tre er et dårlig materiale å bygge med|At kunst bare skal lages av stein # Han brukte tre, horn, bein og skinn. Forandringen var en del av kunsten. # Hva skjer med et tre som faller i skogen?
345 # En fabrikk selger luer med et mønster som ligner på et samisk plagg. Hva er et godt spørsmål å stille? # Er de som eier mønsteret, spurt, og får de noe igjen? # Er lua litt billigere enn den som ligger ved siden av?|Hvor mange farger har fabrikken råd til å bruke?|Kan lua vaskes sammen med de andre klærne mine? # Når noen med mye makt bruker andres kultur uten å spørre, kan det være urettferdig. Det kalles kulturell appropriering. # Hvem tjener på lua?
45 # Hva er forskjellen på å lære **teknikken** og å kopiere **mønsteret**? # Teknikken er en måte å arbeide på, mens mønsteret kan høre til noen # Teknikken er hemmelig, mens mønsteret alltid kan brukes av alle|Teknikken er bare for voksne, mens mønsteret er for barn|Det er ingen forskjell, for begge deler må kjøpes i en butikk # Å veve på båndgrind gjør folk i mange land. Et bånd kan likevel vise en bestemt slekt eller bygd. # Hva kan du gjøre med dine egne farger?
45 # En rirkule er et godt emne til en kopp, men det tar lang tid å finne en. Hvordan får du tak i den? # Fra et felt tre, eller med ja fra den som eier skogen # Fra hvilket som helst tre, bare ingen ser det|Fra et tre i parken, siden parken er for alle|Fra et levende tre, for det tåler alltid et kutt # Å skjære i levende trær skader dem, og det krever lov fra grunneieren. # Hvem eier treet, og hva skjer med det?
45 # Hvilken setning om samisk kunst er **best**? # «Outi Pieski bruker frynser fra sjal i store kunstverk i dag.» # «Samene lagde fine ting før i tiden, og nå er det slutt på det.»|«Samisk kunst er alltid lik, uansett hvem som har laget den.»|«Alle samer lager kunst av rein, og ingen maler eller tegner.» # Setningen har navn, teknikk og nåtid. Den slår ikke alle i hartkorn. # Hvilken er presis og handler om nå?
5 # Klassen vil lage noe inspirert av duodji til en utstilling. Hva er den **beste** planen? # Veve egne bånd, fortelle hvor teknikken er kjent fra, og be en duojár om råd # Tegne av en kofte fra nettet, klippe den ut i papir og henge den på veggen|Lage trommer av kartong med tegnene fra en gammel tromme i et museum|Male et knivskaft så det ligner på horn, og skrive at det er ekte duodji # Den lærer av håndverket, sier hvor kunnskapen kommer fra, og lager noe eget. # Hvilken plan har med noen som kan duodji?
`);
const duP = lesP(`
12 # Duodji lages i dag også. # Duodji finnes bare på museum.
12 # En guksi skjæres av tre. # En guksi er støpt i plast.
123 # Samisk er flere språk. # Alle samer snakker nøyaktig samme språk.
234 # Bånd og farger på en kofte kan vise hvor noen hører til. # Alle kofter er like.
234 # Merket Sámi Duodji viser at en ting er samisk håndverk. # Merket Sámi Duodji viser at en ting er brukt før.
345 # Trommene ble brukt i samisk religion. # Trommene ble bare brukt som leker for barn.
345 # Båndveving er kjent i mange land. # Båndveving ble funnet opp av en norsk fabrikk.
45 # Samisk samtidskunst vises på store museer. # Samisk kunst er aldri vist utenfor Norge.
`);
const duRek = rekkene(`
123 # En duojár lager en kopp av en rirkule. Hva er rekkefølgen? # Finn en rirkule på et felt tre|Hogg til formen grovt|Hul ut innsiden|La koppen tørke sakte|Puss og pynt den # Hva må gjøres mens treet er rått og lett å skjære i? # Rått tre er lettest å hule ut. Derfor tørkes koppen etterpå, og sakte, så den ikke sprekker.
345 # Du skal veve et bånd på båndgrind. Hva er rekkefølgen? # Tegn et eget mønster på ruteark|Klipp trådene like lange|Tre dem gjennom hull og spalter|Fest den ene enden i noe fast|Hev grinda og før innslaget gjennom|Senk grinda og før innslaget tilbake # Hva må være klart før du kan løfte trådene? # Mønster → tråder → træ → spenne opp → veve.
`);
const duTegn = tegnsel([
  { g: "1234", sp: "Tegn mønsteret til et **bånd som forteller om deg**: farger og tegn som du har funnet på selv.", o: { format: "liggende", farger: ["rød", "blå", "gul", "grønn", "svart"], bunn: `<path d="M0 62H240M0 118H240" stroke="#b9b2a4" stroke-width="1.8"/><path d="M60 62V118M120 62V118M180 62V118" stroke="#d3cbbb" stroke-width="1.2" stroke-dasharray="4 4"/>` }, sjekk: ["Tegnene er mine egne og ikke kopiert", "Mønsteret er likt i alle de fire feltene", "Jeg kan forklare hva det betyr"], hint: "Hva liker du, og hvor bor du? Gjør det om til enkle former.", los: "Et ekte bånd kan fortelle hvor noen hører til. Ditt forteller om deg, og det er derfor det ikke skal ligne på andres." },
  { g: "345", sp: "Tegn en **drikkekopp til tur** som passer i hånden din. Vis hvor fingrene skal være.", o: { format: "kvadrat", farger: ["svart", "brun", "blå"] }, sjekk: ["Håndtaket har plass til fingrene", "Den kan henges i beltet eller sekken", "Formen er din egen"], hint: "Tegn hånden først, og koppen etterpå.", los: "Koppen skal kunne holdes med votter på, og den skal ikke være for tung. Lag en prøve i leire eller papp og kjenn etter." }
]);
sjette({
  id: "kh6-duodji", kap: "Tradisjon og levetid", navn: "Duodji", ikon: "🦌", om: "Samisk håndverk er levende i dag.",
  forklar: () => [
    { t: "**Duodji** er samisk håndverk og kunsthåndverk. Slik heter det på nordsamisk. På lulesamisk er det *duodje*, og på sørsamisk *duedtie*.", f: F.gjenstand("guksi", { navn: true, b: 220 }) },
    { t: "**Hard duodji** er av tre, horn og bein. **Myk duodji** er av skinn, pels og ull. Reinen har gitt mat, klær, redskap og tråd.", f: kol(F.gjenstand("niibi", { navn: true, b: 150 }), F.gjenstand("komager", { navn: true, b: 150 })) },
    { t: "Kofta heter *gákti* på nordsamisk. Snitt, farger og bånd viser hvor man hører til. Den er **ikke et kostyme**, og den sys på nytt i dag.", f: kol(F.drakt("kautokeino", { b: 130, navn: true }), F.drakt("sorsamisk", { b: 130, navn: true })) },
    { t: "John Savio (1902–1938) laget tresnitt fra Finnmark. I dag vises samisk kunst på store museer i mange land.", f: VERK("savio_sarvvis") },
    { t: "Det er forskjell på å lære en **teknikk** og å ta et **mønster**. Mange folk har vevd bånd på grind. Men noen bånd viser hvilken familie eller bygd man er fra. Lag ditt eget.", f: F.teknikk("grindvev", 2, { b: 300 }) },
    { t: "Er du i tvil, så **spør en som kan duodji**. Skriv alltid hvilket språk ordet er fra, og hvem du har lært av." },
    { t: "**Lag selv:** Flett eller vev et bånd på 90 minutter med ullgarn i tre farger og båndgrind. Tegn ditt eget mønster på ruteark først. Du har lyktes når båndet er **like bredt** hele veien, og du kan fortelle hva mønsteret betyr for deg." }
  ],
  oppgave: blanding(["wwHhbGSUqqqpt", "wwHbKGSURqqprt", "wHfKGgNURoqqqprrt", "wfKkgGNURoqqqprrt", "wfKkgGNURoqqqprrt"], { w: duOrd, H: duHard.s, h: duHard.v, f: duHard.f, G: duGodt.s, g: duGodt.f, K: duKunst.p, k: duKunst.h, b: duBegr.p, o: duBegr.o, S: duSteg.b, N: duSteg.n, U: duRute, R: duRegn, q: spm(duQ), p: sanne(duP, "Duodji er levende. Hva er for bastant?"), r: duRek, t: duTegn }),
  rask: raskAv(`
Samisk håndverk (nordsamisk) # duodji
Kopp av tre (nordsamisk) # guksi
Kniv (nordsamisk) # niibi
Kofte (nordsamisk) # gákti
Belte (nordsamisk) # boagán
Tre (nordsamisk) # muorra
Ull (nordsamisk) # ullu
Horn (nordsamisk) # čoarvi
Utvekst på bjørk # rirkule
Bærbar vugge # komse
Vintersko av pels # skaller
`)
});

/* ---------- Kulturarv og ny form ---------- */
FIG.orn = id => F.ornament(id, { maks: 260, alt: "Et mønster" });
const KA_FRA = R(`
seigaiha # Japan # buer inni buer, som bølger
asanoha # Japan # stjerner av trekanter i en sekskant
kawung # Java i Indonesia # fire ovale former i kors
sankofa # akanfolket i Ghana # et tegn formet som et hjerte med krøller
gresk # Hellas i oldtiden # én strek med bare rette vinkler
lotus # Egypt i oldtiden # åpne blomster og knopper annenhver gang
trapp # Andesfjellene i Sør-Amerika # trapper som passer inn i hverandre
rosemaling # Norge på 1700-tallet # frie S- og C-streker med pensel
boteh # Iran og India # en dråpe med bøyd spiss
keltisk # Irland og Skottland # tre buer flettet i én strek uten ende
islamsk # Nord-Afrika, Midtøsten og Spania # åttetaggede stjerner av kvadrater
`);
const kaFra = (n, r) => { const [x, ...f] = r.trekk(KA_FRA, 4), fr = f.filter(y => y[1] !== x[1]), m = r.hel(0, 1); return m && fr.length >= 2 ? { type: "valg", sp: `Hvilket mønster er bygd slik?\n\n«${stor1(x[2])}»`, svar: { f: F.ornament(x[0], { alt: "Et mønster" }) }, feil: f.map(y => ({ f: F.ornament(y[0], { alt: "Et mønster" }) })), liten: true, hint: "Se etter grunnformen som gjentas.", losning: `Det er kjent fra ${x[1]}.` } : { type: "valg", sp: `Hvor er mønsteret **kjent fra**?\n\nLedetråd: ${x[2]}.`, fig: FIG.orn(x[0]), svar: stor1(x[1]), feil: (fr.length >= 3 ? fr : fr.concat(KA_FRA.filter(y => ![x, ...fr].includes(y) && y[1] !== x[1] && !fr.some(z => z[1] === y[1])))).filter((y, i, a) => a.findIndex(z => z[1] === y[1]) === i).slice(0, 3).map(y => stor1(y[1])), hint: "Materialet og formen kan gi hjelp. Hva har du sett før?", losning: `${F.ORNAMENT[x[0]].navn}: kjent fra ${x[1]}. ${F.ORNAMENT[x[0]].om}` }; };
const kaVei = kurvene(["Kopi", "Inspirasjon"], `
0 # Du legger tynt papir over et rosemalt lokk og tegner det nøyaktig av # Det er en god øvelse, men det er en kopi. # 12345
0 # Du skriver ut et bilde av et teppe og limer det på en eske # Alt er laget av en annen. # 1234
0 # Du strikker en genser etter en ferdig oppskrift # Oppskriften bestemmer mønsteret. # 2345
0 # Du støper en form av en gammel brosje og lager ti helt like # Formen er tatt rett av. # 345
1 # Du bruker buene fra en stavkirke som form på en bokhylle # Du har flyttet en idé til en ny ting. # 12345
1 # Du velger tre farger fra et gammelt teppe til et eget mønster # Fargene er lånt, og resten er ditt. # 12345
1 # Du lager en lampe som er bygd av bord som overlapper, som i en klinkbåt # Du bruker prinsippet på en ny måte. # 2345
1 # Du tegner ditt eget dyr med lang kropp som slynger seg, etter å ha sett på dragestil # Stilen er en idé, og dyret er ditt. # 2345
1 # Du gjør et bladmønster om til tre enkle streker til en logo # Du har forenklet og laget noe nytt. # 345
`, { sp: "Er det en **kopi**, eller er det **inspirasjon**?", en: t => `**${pkt(t)}**\n\nEr det kopi eller inspirasjon?`, alle: k => `Hva er **${k.toLowerCase()}**?`, hint: "Har du bestemt noe viktig selv: form, bruk, farger eller motiv?" });
const kaBegr = begreper(`
kulturarv # det vi har fått fra dem som levde før oss # 12345
tradisjon # noe som blir gjort og lært videre gjennom mange år # 12345
ornament # mønster som pynter en ting # 1234
ranke # bølget stengel med blader til begge sider # 1234
karveskurd # mønster av små groper skåret i tre # 12345
rutevev # vev der mønsteret er bygd av firkanter # 2345
dragestil # pynt med slyngede dyr, inspirert av stavkirker # 345
klinkbåt # båt der bordene overlapper hverandre # 12345
UNESCO # FN-organisasjon som har lister over viktig kulturarv # 2345
stilisere # å forenkle noe fra naturen til en ren form # 345
rekonstruere # å lage noe på nytt etter gamle spor # 345
`);
const kaRute = (n, r) => { const f = r.trekk(["r", "b", "n", "w", "s"], n < 4 ? 1 : 2), p = n < 3 ? 3 : 4, H = n < 3 ? 4 : 5, W = 2 * p, v = () => r.av([...f, "h", "h"]); let e = Array.from({ length: H }, () => Array.from({ length: p }, v).join("")); if (new Set(e.join("")).size < 2) e = e.map((q, i) => i % 2 ? "h" + f[0].repeat(p - 1) : f[0] + "h".repeat(p - 1)); const svar = e.map(q => q + q), start = svar.map(q => q.slice(0, p) + ".".repeat(p)); return RUTE(`Du tegner en egen strikkebord på ruteark. Mønsteret går over **${p} masker** og gjentas. Fyll inn neste gjentakelse.`, svar, start, `Rute for rute er det likt som ${p} masker før. Slik slipper du å tegne hele genseren.`, `Kolonne ${p + 1} er lik kolonne 1.`); };
const kaRegn = lista([
  { g: "2345", f: (n, r) => { const m = r.av([6, 8, 10, 12]), g = r.hel(4, 12); return regnut(`Et mønster går over **${m} masker**. Du skal strikke en lue på ${m * g} masker.\n\nHvor mange ganger får du plass til mønsteret?`, g, "ganger", `Hvor mange grupper på ${m} er det i ${m * g}?`, `${m * g} : ${m} = **${g}**. Går det ikke opp, må du endre maskene eller mønsteret.`); } },
  { g: "123", f: (n, r) => { const d = r.av([6, 8, 10, 12, 14]); return regnut(`Du tegner en seksbladrose med passer inni en sirkel som er **${d} cm** bred. Passeren skal stå på samme åpning hele tiden.\n\nHvor mange centimeter åpner du passeren?`, d / 2, "cm", "Åpningen er lik radien, altså halve bredden.", `${d} : 2 = **${d / 2} cm**. Den samme åpningen passer nøyaktig seks ganger rundt.`, [[d, "Det er hele bredden. Passeren står i midten."]]); } },
  { g: "345", f: (n, r) => { const [hva, aar] = r.av([["Urnes stavkirke er bygd omkring", 1130], ["Hulda Garborg gav ut en bok om norske klær i", 1903], ["Nordlandsbunaden ble tegnet i", 1928], ["Eilert Sundt skrev bok om husfliden i", 1867]]), na = r.av([2026, 2030, 2050]); return regnut(`${hva} **${aar}**.\n\nOmtrent hvor mange år er det fra da til ${na}?`, na - aar, "år", "Trekk årstallet fra.", `${na} − ${aar} = **${na - aar} år**.`); } },
  { g: "45", f: (n, r) => { const a = r.av([3, 4, 5, 6]), k = r.av([1, 1.5, 2]), b = a * r.av([4, 5, 6]) + 2 * k; return regnut(`Et lokk er ${tall(b)} cm bredt. Du vil skjære **${a} like ruter** på rad, og ha **${tall(k)} cm** kant på hver side.\n\nHvor bred blir hver rute?`, (b - 2 * k) / a, "cm", "Trekk fra begge kantene først.", `${tall(b)} − ${tall(2 * k)} = ${tall(b - 2 * k)} cm. ${tall(b - 2 * k)} : ${a} = **${tall((b - 2 * k) / a)} cm**.`); } }
]);
const kaQ = lesQ(`
12 # Hva er **kulturarv**? # Det vi har fått fra dem som levde før oss # Penger som blir delt når noen dør|Alt som er laget på en fabrikk i år|Et rom på museet der ingen får gå # Det kan være hus, ting, sanger, mat og måter å gjøre noe på. # Hva har andre laget eller kunnet før deg?
12 # Hva er forskjellen på en **bunad** og en **folkedrakt**? # Folkedrakten er det folk faktisk gikk i før # Folkedrakten er alltid svart og hvit|Bunaden kan bare brukes av barn|Bunaden er alltid laget av skinn # Bunaden er en festdrakt som bygger på gamle folkedrakter. # Hvilken av dem ble brukt på jordet?
123 # I et gammelt mønster er en plante gjort om til to buer og en prikk. Hva har noen gjort? # Forenklet den til en ren form # Glemt hvordan planter ser ut|Tegnet den av så nøyaktig som mulig|Brukt en stein som er dekket av mose # Det kalles å stilisere. Enkle former er lettere å veve og skjære. # Er planten blitt enklere eller mer nøyaktig?
123 # Hva er **lurt** å skrive ved siden av noe du har laget med ideer fra et annet land? # Hvor ideen kommer fra # Hva du fikk i karakter|At du fant på alt selv|Hva det koster å reise dit # Da får de som skapte ideen, æren for det. # Hva ville du selv ha satt pris på?
234 # Oselvaren er en liten trebåt. Hva er det UNESCO har løftet fram? # Verkstedet der kunnskapen om å bygge den føres videre # Den raskeste båten som er seilt over fjorden|En film om en båt som gikk ned i en storm|Fargen på seilet, som bare lages i Norge # Båten kan råtne, men kunnskapen lever så lenge noen lærer den bort. # Hva går tapt hvis ingen lærer å bygge den?
234 # Norge har hatt minst 750 stavkirker, og 28 er bevart. Hva kan **håndverkere** lære av dem i dag? # Hvordan tre kan settes sammen og vare i hundrevis av år # Hvordan de kan bygge like hus uten noen verktøy|Hvordan man lager maling som aldri må fornyes|Hvordan man flytter tunge steiner uten å bli sliten # Stolpene står på en steinmur og ikke i jorda. Da råtner de ikke. # Hvorfor er noen av dem ennå hele? # verk:borgund
234 # En designer vil lage et fat inspirert av **rutevev**. Hva er mest nyskapende? # Lage rutene som små høydeforskjeller i leira # Trykke et foto av teppet på fatet|Pakke inn fatet i et gammelt teppe|Kopiere teppet rute for rute i samme farge # Mønsteret er flyttet til et nytt materiale og har fått en ny virkning. # Hva kan leire gjøre som ull ikke kan? # verk:rutevev
234 # Baldisholteppet er vevd for mange hundre år siden. Hva kan du **se** på bildet? # Hver figur er forenklet til klare flater # Figurene kaster lange skygger på bakken|Det er malt med tynne lag oljemaling|Figurene blir mindre jo lenger bort de er # I billedvev bygges bildet av flater med farget garn. # Er formene flate eller runde? # verk:baldishol
345 # Du vil bruke et **adinkra-tegn** fra Ghana på en plakat. Hva bør du gjøre først? # Finne ut hva tegnet betyr # Finne en farge som passer|Tegne det opp ned|Kjøpe tynnere papir # Hvert tegn har en mening. Sankofa betyr «gå tilbake og hent det»: lær av det som har vært. # Kan du bruke et ord uten å vite hva det betyr? # orn:sankofa
345 # En klesbutikk henter mønsteret til en liten bygd og selger det uten å spørre. Bygda får ingenting. Hvorfor kan det være galt? # Butikken tjener på noe andre har skapt og ikke er spurt om # Butikken bruker for mye tråd på hvert eneste plagg|Bygda har for få innbyggere til å ha et eget mønster|Mønstre fra bygder passer ikke på klær fra butikk # Særlig når den som tar, har mer makt, kalles det kulturell appropriering. # Hvem får pengene, og hvem har gjort arbeidet?
345 # Hvorfor kan det være helt greit å la seg inspirere av tradisjoner fra **mange steder**? # Kunst og håndverk har alltid lært av andre # Ingen har egentlig laget noe som er nytt|Tradisjoner fra andre land er alltid uten eier|Det er bare greit når ingen oppdager det # Rosemalingen bygger på stiler fra Europa. Spør, nevn hvor det er fra, og lag noe eget. # Hvor kom rosemalingens ranker fra?
345 # Nordlandsbunaden ble tegnet i 1928. Hva viser det? # At også en tradisjon har vært ny en gang # At alle bunader er eldre enn tusen år|At bunaden ikke kan brukes til fest|At ingen bodde i Nordland før 1928 # Noen bunader har vært i bruk hele veien, og andre er tegnet på nytt. Begge deler er bunad. # Hvordan begynner en tradisjon? # drakt:nordland
345 # Hvorfor ble **klinkbåten** en så god form at mange land i Norden har brukt den? # Bordene overlapper, så skroget blir lett og sterkt # Bordene ligger kant i kant, så båten blir helt glatt|Skroget er hugget ut av én stor stein|Båten er så tung at den aldri kan velte # Den nordiske klinkbåttradisjonen kom på UNESCOs liste i 2021. # Hva skjer der to bord ligger oppå hverandre?
45 # Kintsugi er en **japansk** måte å reparere keramikk på, med lakk og gullpulver. Hva er ideen? # At sprekken er en del av tingens historie # At sprekken skal skjules så godt som mulig|At gull gjør at koppen kan brukes i ovnen|At en ny kopp alltid er bedre enn en gammel # Ideen kan brukes på en genser også: Reparasjonen kan være synlig og fin. # Synes sprekken mer eller mindre etterpå?
45 # Du er inspirert av formen på en **kimono** og skal sy en jakke. Hva er en god måte å lære på? # Undersøke hvordan rette stoffstykker settes sammen # Skrive «ekte kimono» på merkelappen i nakken|Bruke den på karneval sammen med en maske|Kopiere mønsteret fra en kjent design og selge den # Kimonoen er sydd av rette baner med lite avfall. Den kunnskapen kan brukes i nye klær. # Hva er det smarte med måten den er laget på? # drakt:kimono
5 # Hva er den beste **forklaringen** til en skål i en utstilling? # «Formen er inspirert av klinkbåter. Leirplatene overlapper slik bordene gjør.» # «Denne skålen er norsk, for jeg bor i Norge og liker båter veldig godt.»|«Jeg så noe et sted og lagde noe som ligner litt, men husker ikke hva.»|«Skålen er helt ny, og ingen i verden har tenkt på dette før meg.» # Den sier hva du har lånt, og hva du har gjort med det. # Hvilken kan leseren kontrollere?
`);
FIG.drakt = id => F.drakt(id, { b: 170, alt: "En drakt" });
const kaP = lesP(`
12 # Kulturarv kan være en måte å gjøre noe på. # Kulturarv er bare ting av gull og sølv.
12 # En klinkbåt har bord som overlapper. # En klinkbåt er støpt i ett stykke.
123 # Det er bra å fortelle hvor ideen kommer fra. # Du bør holde det hemmelig når du er inspirert av noe.
234 # Nye ting kan bli tradisjon med tiden. # En tradisjon kan aldri forandre seg.
234 # Å forenkle en plante til et mønster heter å stilisere. # Å forenkle en plante til et mønster heter å kopiere.
345 # Rosemaling bygger på stiler fra andre land i Europa. # Rosemaling oppsto helt uten kontakt med andre land.
345 # Bunad kom på en UNESCO-liste i 2024. # Bunad er forbudt å endre etter en regel fra UNESCO.
45 # Et symbol kan ha en mening du må finne ut av. # Alle symboler er bare pynt.
`);
const kaRek = rekkene(`
123 # Du skal lage noe nytt med ideer fra en gammel ting. Hva er rekkefølgen? # Velg en ting og undersøk den|Tegn av det du liker best|Forenkle og endre det|Prøv det på en ny ting|Skriv hvor ideen kommer fra # Hva må du vite før du kan endre noe? # Undersøk → tegn av → forenkle → bruk på nytt → oppgi kilden.
345 # Sett hendelsene i rekkefølge, fra eldst. # Urnes stavkirke blir bygd|Rosemalingen blir vanlig i bygdene|Hulda Garborg gir ut bok om norske klær|Nordlandsbunaden blir tegnet|Bunad kommer på en UNESCO-liste # Stavkirkene er fra middelalderen. # Omkring 1130, 1700-tallet, 1903, 1928 og 2024.
`);
const kaTegn = tegnsel([
  { g: "1234", sp: "Velg en plante. Tegn den av i det første feltet, og **forenkle** den litt mer i hvert felt.", o: { format: "liggende", farger: ["svart", "grønn"], bunn: `<path d="M80 0V180M160 0V180" stroke="#b9b2a4" stroke-width="1.8"/>` }, sjekk: ["Den siste har svært få streker", "Du kan fortsatt se hva det er", "Den siste kan brukes som mønster"], hint: "Hvilke to eller tre streker må være med?", los: "Slik har ranker og roser i gamle mønstre blitt til. Enkle former tåler å bli gjentatt." },
  { g: "345", sp: "Tegn en **ny ting** (lampe, sekk, benk …) som har lånt en idé fra en gammel ting.", o: { format: "kvadrat", farger: ["svart", "brun", "rød", "blå"] }, sjekk: ["Jeg kan si hvilken gammel ting ideen kommer fra", "Formen eller bruken er ny", "Tingen kan lages av et materiale jeg har valgt"], hint: "Lån én ting: måten den er satt sammen på, formen eller fargene.", los: "Skriv to linjer under: «Jeg har lånt … fra …» og «Jeg har endret …»." }
]);
sjette({
  id: "kh6-kulturarv", kap: "Tradisjon og levetid", navn: "Gamle mønstre, nye ting", ikon: "🧶", om: "La deg inspirere uten å kopiere.",
  forklar: () => [
    { t: "**Kulturarv** er det vi har fått fra dem som levde før oss: ting, hus, mønstre og kunnskap. Dette åklet er bygd av ruter.", f: VERK("rutevev") },
    { t: "Mange mønstre er **stilisert** natur. En stengel med blader blir til en ranke som kan gå så langt du vil.", f: F.ornament("ranke", { regel: true, maks: 300 }) },
    { t: "Mønstre reiser. Rosemalingen i norske bygder bygger på blader og svinger fra andre land i Europa.", f: F.ornament("rosemaling", { maks: 300, navn: true }) },
    { t: "Noen tegn har en **mening**. *Sankofa* fra akanfolket i Ghana betyr «gå tilbake og hent det»: Lær av det som har vært.", f: F.ornament("sankofa", { maks: 280, navn: true }) },
    { t: "Slik blir du inspirert på en god måte: **Undersøk. Spør når du er usikker. Endre. Fortell hvor ideen kommer fra.**" },
    { t: "Du kan låne mer enn et mønster. I en klinkbåt **overlapper** bordene. Kan den ideen brukes i en lampe eller en skål?", f: F.svg(300, 130, [0, 1, 2, 3].map(i => `<path d="M${20 + i * 14} ${26 + i * 22}Q150 ${64 + i * 26} ${280 - i * 14} ${26 + i * 22}L${274 - i * 14} ${50 + i * 22}Q150 ${88 + i * 24} ${26 + i * 14} ${50 + i * 22}Z" fill="${["#d9a566", "#c98f52", "#b97a42", "#a56a36"][i]}" stroke="#6b431f" stroke-width="2.5" stroke-linejoin="round"/>`).join(""), { alt: "Bordene i siden på en klinkbygd båt overlapper hverandre", maks: 300 }) },
    { t: "**Lag selv:** Velg en gammel ting, og lag en ny ting som har lånt én idé fra den. Bruk leire, papp eller stoff, og 90 minutter. Du har lyktes når du kan si hva du har **lånt**, og hva du har **endret**." }
  ],
  oppgave: blanding(["FFKkbUURqqqpt", "FFKkbUURqqqprt", "FFKfbUURoqqqprt", "FKffUURoqqqqprrt", "FKffUURoqqqqprrt"], { F: kaFra, K: kaVei.s, k: kaVei.v, f: kaVei.f, b: kaBegr.p, o: kaBegr.o, U: kaRute, R: kaRegn, q: spm(kaQ), p: sanne(kaP, "Tradisjoner lever og forandrer seg. Hva er for bastant?"), r: kaRek, t: kaTegn }),
  rask: raskAv(`
Det vi har arvet # kulturarv
Mønster som pynter # ornament
Bølget stengel med blader # ranke
Groper skåret i tre # karveskurd
Båt med overlappende bord # klinkbåt
Forenkle naturen # stilisere
Bølger fra Japan # seigaiha
«Gå tilbake og hent det» # sankofa
Festdrakt # bunad
Malte svinger på tre # rosemaling
`)
});
}
