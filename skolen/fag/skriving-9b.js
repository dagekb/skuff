/* Stjernereisen: skriving, 9. trinn: nynorsk. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-9.js. */
{
/* ---------- Hjelpere ---------- */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);            // én ting per linje
const R = t => L(t).map(x => x.split(/\|(?![^[\]]*\])/).map(y => y.trim()));       // én rad per linje, felt skilt med | (ikke inni [a|b])
const stor = s => s[0].toUpperCase() + s.slice(1);
const ulikt = (l, ...ikke) => [...new Set(l)].filter(x => !ikke.includes(x));
const V = (sp, svar, feil, losning, mer) => ({ type: "valg", sp, svar, feil, losning, ...mer });
const andre = (r, liste, svar, n = 3) => r.trekk(ulikt(liste, svar), n);           // n andre fra samme liste som feilsvar
// Trekker n rader, likt fordelt på gruppene i kolonne k. Gir [rad, …]
const jevnt = (r, l, k, grupper, per) => grupper.flatMap(g => r.trekk(l.filter(x => x[k] === g), per));

// Andre former som også er lov (sideformer), godtas når eleven skriver selv. Ordet som *vises* som svar, er det første.
const former = t => Object.fromEntries(R(t).map(([a, b]) => [a, b.split("/")]));
const GODTA = {
  bm: former(`hjem|heim\nhjemme|heime\nglem|gløm\nglemte|glømte\nglemt|glømt\noverrasket|overraska\nbodd|budd\nbodde|budde\ntrodd|trudd\ntrodde|trudde\nhåndskrevne|handskrevne\nhvit|kvit\nhvitt|kvitt\nhvite|kvite\ngammel|gammal\ngammelt|gammalt\nhøy|høg\nlille|vesle\ntrøtt|trett\ntror|trur\nsynes|syns\novenfor|ovafor\nverken|hverken\nstekes|steikes\nmøblene|møbla\ntordnet|tordna\njobbet|jobba\nintervjuet|intervjua\nskolegård|skolegard\ndataspill|dataspell\nvennskapsbånd|vennskapsband\nregnbue|regnboge\nhvis|viss`),
  nn: former(`vere|vera\ngjere|gjera\nseie|seia\nauge|augo\nauga|augo\nvindauge|vindaugo\nvindauga|vindaugo\ntenkjer|tenker\nkvifor|korfor\nfrå|ifrå\nde|dokker\ndykkar|dokkar\nmoglegheiter|mogelegheiter\nvart|blei\ngonger|gongar\nkome|komme\nsteikjer|steiker\nsøstera|systera\nspela|spelt\ngammal|gamal\nsommar|sumar\nhenne|ho\nno|nå\nenno|ennå\nvi|me\nmedan|mens\nbyrje|byrja/begynne/begynna\ntreng|trenger\nblei|vart\nhjelpe|hjelpa\nnokre|nokon\nmogeleg|mogleg\nmogleg|mogeleg\ndykk|dokker\ndersom|om/viss\nviss|dersom/om\nogså|òg\nbilete|bilde\nbileta|bilda\ntryggleiken|sikkerheita\nsemje|einigheit\ndumskap|dumheit\ndugleiken|dyktigheita\nløyndomar|løyndommar/hemmelegheiter\nfart|hastigheit\nskildring|beskriving\nskildra|beskreiv\npåverknad|påverking\nbyrjinga|begynninga/starten\ngrunngjevinga|grunngivinga\navgjerd|avgjersle\nfølgjeleg|følgeleg\nframleis|enno/ennå\nblir|vert\nbygd|bygt`)
};
const orda = s => s.split(/([A-Za-zÆØÅæøåé-]+)/), godta = (o, m) => {
  if (o.deler) return { ...o, deler: o.deler.map(d => godta(d, m)) };
  if (o.fast) { const { fast, ...q } = o; return q; }                              // fast: bare de svarene som står der
  if (o.type !== "tekst") return o;
  const l = [].concat(o.svar), kjent = new Set(orda(o.start || "")), alle = s => orda(s).reduce((a, w) => { const b = [w, ...(kjent.has(w) ? [] : m[w.toLowerCase()] || []).map(y => w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? stor(y) : y)]; return a.length * b.length > 300 ? a.map(x => x + w) : a.flatMap(x => b.map(y => x + y)); }, [""]);
  return { ...o, svar: [...new Set([...l, ...l.flatMap(alle)])].filter(s => s !== o.start).slice(0, 300) };
};
const ferdighet = f => globalThis.ferdighet({ ...f, oppgave: (n, r) => godta(f.oppgave(n, r), GODTA[/nynorsk|oversette/.test(f.id) ? "nn" : "bm"]) });

/* ---------- Figurer av tekst (HTML, så linjene brytes på mobil) ---------- */
const hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`;
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:4px 10px;border-radius:11px;border:2.5px solid ${hx(f)};background:${hx(f)}2b;line-height:1.3;vertical-align:top">${T(t)}${under ? `<small style="display:block;font-size:12.5px;font-weight:700;opacity:.85">${T(under)}</small>` : ""}</span>`;
// Setning av biter: "tekst", ["ord", farge, merkelapp], K (komma som faller ned) eller X("feil", "rett")
const K = { k: "," }, X = (feil, rett) => ({ feil, rett });
const fall = (t, d) => `<b ${an("flytt", d, .8)}--fx:0px;--fy:-34px;--tx:0px;--ty:0px;display:inline-block;color:var(--rod);font-size:1.5em;line-height:.7">${escT(t)}</b>`;
const setn = (l, { d = .2, p = .5, s = 20 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:700;line-height:2.1;text-align:center;padding:4px 2px">` + [].concat(l).map(x => typeof x === "string" ? T(x) : Array.isArray(x) ? brik(x[0], x[1], x[2], n += p) : x.k ? fall(x.k, n += p + .3) : `<s style="color:var(--rod);text-decoration-thickness:3px">${T(x.feil)}</s> <span ${an("inn", n += p)}display:inline-block;color:var(--gronn)">${T(x.rett)}</span>`).join(" ").replace(/ (<b class="a-flytt)/g, "$1") + "</div>"; };
// Flere setninger under hverandre, som kommer etter tur
const linjer = (l, { d = .2, p = .7, s = 18 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${setn(x, { d: d + i * p + .2, s })}</div>`).join("");
// Bokser under hverandre: [[tittel, tekst, farge], …], til oppbygging av tekster
const bokser = (l, { d = .2, p = .7 } = {}) => `<div style="flex:1 1 100%;max-width:520px;margin:0 auto">${l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:12px;border-left:8px solid ${hx(f)};background:${hx(f)}22;font-size:16px;line-height:1.4"><b>${T(a)}</b>${b ? "<br>" + T(b) : ""}</div>`).join("")}</div>`;
const boble = (_, t, d = .2) => `<div ${an("inn", d)}margin:6px auto;max-width:520px;text-align:center"><span style="display:inline-block;border:2px solid var(--ink);border-radius:12px;padding:7px 14px;font-weight:700;font-size:18px;text-align:left">${T(t)}</span></div>`;
// Tidslinje: [[plass 0–100, tekst, farge, "over"/"under"], …]
const tidslinje = (l, { naa = 70, d = .3 } = {}) => F.svg(440, 132, F.linje(10, 66, 430, 66, { pil: true }) + F.linje(20 + naa * 4, 52, 20 + naa * 4, 80, { b: 4 }) + F.tx(20 + naa * 4, 100, "nå", { s: 16 }) + l.map(([x, t, f, o], i) => A.inn(`<circle cx="${20 + x * 4}" cy="66" r="9" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/>` + F.tx(20 + x * 4, o === "under" ? 124 : 40, t, { s: 17, f, a: x > 85 ? "end" : x < 15 ? "start" : "middle" }), d + i * .7)).join(""), { alt: "Tidslinje", maks: 520 });

/* ---------- Felles oppgavemaskiner ---------- */
// Bank med rader [tekst, gruppenummer, hvorfor]. Gir valg, sortering og «finn den som er …» med samme innhold.
// navn: gruppene. sp(x): spørsmålet for én rad. alle: tekst foran «finn»-oppgaven. kort: false når tekstene er for lange til å sorteres.
function klass(r, n, bank, navn, { sp, hint, finn = k => `Hvilken er **${navn[k].toLowerCase()}**?`, sort = "Sorter i riktig kurv.", kort = true, grupper, antall = 2 }) {
  const g = grupper || navn.map((_, i) => i), t = r.tall();
  if (kort && n >= 2 && t < .34) { const k = g.length > 4 ? r.trekk(g, 4).sort((a, b) => a - b) : g, l = jevnt(r, bank, 1, k, k.length > 3 ? antall : k.length === 2 ? 3 : 2); return { type: "sorter", sp: sort, kurver: k.map(i => navn[i]), ting: l.map(x => [x[0], k.indexOf(x[1])]), hint, losning: l.slice(0, 5).map(x => ({ t: `*${x[0]}*\n**${navn[x[1]]}:** ${x[2]}` })) }; }
  if (n >= 3 && t < .62) { const k = r.av(g), rett = r.av(bank.filter(x => x[1] === k)), gal = r.trekk(bank.filter(x => x[1] !== k && g.includes(x[1])), 3); return { type: "valg", sp: finn(k), svar: rett[0], feil: ulikt(gal.map(x => x[0]), rett[0]), hint, hvis: Object.fromEntries(gal.map(x => [x[0], `Den hører til *${navn[x[1]]}*. ${x[2]}`])), losning: `${rett[2]}` }; }
  const x = r.av(bank.filter(y => g.includes(y[1]))); return { type: "valg", sp: sp(x[0]), svar: navn[x[1]], feil: r.trekk(g.filter(i => i !== x[1]), 3).map(i => navn[i]), hint, losning: x[2] };
}
// Bank med rader [setning med [riktig|feil], hvorfor]. n >= 4: rett en setning med feil i stedet for å velge.
const hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), gal = s => s.replace(/\[[^|\]]+\|([^|\]]+)[^\]]*\]/g, "$1");
function fyll1(r, n, x, { sp = "Velg riktig ord.", hint, rett = "Rett feilen i setningen.", fra = 4, f } = {}) {
  const losning = { t: x[1], f: setn([hel(x[0])], { s: 18 }) };
  return n >= fra && r.sjanse(.6) ? { type: "tekst", sp: rett, start: gal(x[0]), svar: hel(x[0]), noye: true, hint, losning } : { type: "fyll", sp, tekst: x[0], hint, losning };
}
// Flere setninger på en gang: hvilke er riktige?
const flere = (r, bank, sp, hint, a = 2, b = 2) => { const l = r.trekk(bank, a + b); return { type: "flervalg", sp, riktige: l.slice(0, a).map(x => hel(x[0])), feil: l.slice(a).map(x => gal(x[0])), hint, losning: l.slice(a).map(x => ({ t: `${hel(x[0])}\n${x[1]}` })) }; };
// Fri skriving: bank med [oppgave, eksempel, minst antall ord, sjekkliste (nummer i lista eller egne punkter)]
const fri = (r, n, bank) => { const l = bank.filter(x => x.n === undefined || x.n <= n + 1), x = r.av(l); return { type: "fri", sp: x.sp, sjekk: x.sjekk, eksempel: x.eks, min: x.min || 40, start: x.start }; };
const KLISTE = (r) => { const [e, f] = r.av([["Solheim", "Anna"], ["Haugen", "Per"], ["Ahmed", "Yasmin"], ["Lie", "Torunn"], ["Nguyen", "Minh"], ["Utsi", "Elle"], ["Berg", "Jonas"], ["Kowalska", "Ewa"]]), t = r.av(["Livet i fjæra", "Vikinger og veier", "Hvorfor vi drømmer", "Fjellets planter", "Byen under jorda", "Slik flyr fuglene", "Isbreer i endring", "Kunsten å lytte"]), a = r.hel(2008, 2025), g = r.av(["Fjordlys forlag", "Nordvind forlag", "Granbar forlag", "Kompass forlag"]); return { e, f, t, a, g, s: `${e}, ${f} (${a}). *${t}*. ${g}.` }; };


/* ============================================================
   Oppgavemaskiner med fem grader
   Hver grad har sin egen liste over måter å spørre på. Grad 1–2: velg og par. Grad 3: finn feilen og regelen. Grad 4–5: rett og skriv selv.
   ============================================================ */
const delt = l => l.split(/\|(?![^[\]]*\])/).map(x => x.trim()), FARG = ["bla", "gronn", "rod", "oransje", "lilla", "rosa", "graa"];
// Radene i en bank går fra lett til vanskelig. «# 3» på egen linje: radene under brukes fra grad 3.
const medGrad = (t, lag) => { let fra = 1; return L(t).flatMap(l => { const m = /^#\s*(\d)$/.exec(l); if (m) { fra = +m[1]; return []; } return [{ fra, ...lag(delt(l), l) }]; }); };
const paaGrad = (l, n, min = 14) => { const a = l.filter(x => x.fra <= n); for (let k = n - 1; k > 1; k--) { const b = a.filter(x => x.fra >= k); if (b.length >= min) return b; } return a; };

// SETNINGSBANK: «Ho [kjem|kommer] i morgon.|kode|stikkord». Første i klammen er riktig, resten er feil. regler[kode] = [kort navn, forklaring, hint].
// Stikkordet (ordet på bokmål, infinitiv o.l.) vises når eleven skal skrive ordet selv. Et fjerde felt er en egen forklaring for akkurat den setningen.
const sbank = (t, regler) => medGrad(t, ([s, k, ord, egen], l) => { if (!regler[k] || !/\[[^\]|]*\|/.test(s)) throw new Error("Feil i setningsbanken: " + l); return { s, k, ord, kort: regler[k][0], hvorfor: egen || regler[k][1], hint: regler[k][2] }; });
const rettOrd = s => /\[([^|\]]+)/.exec(s)[1], galeOrd = s => /\[([^\]]+)\]/.exec(s)[1].split("|").slice(1), medOrd = (s, o) => s.replace(/\[[^\]]+\]/, o).replace(/ {2,}/g, " "), galt = (r, x) => medOrd(x.s, r.av(galeOrd(x.s)));
const visRett = x => setn([medOrd(x.s, `{gronn:${rettOrd(x.s).replace(/[{}]/g, "")}}`)], { s: 18 }), sLos = (x, mer) => ({ t: mer ? `*${hel(x.s)}*\n${x.hvorfor}` : x.hvorfor, f: mer ? undefined : visRett(x) });
const lav = x => { const o = rettOrd(x.s); return /^[a-zæøå]/.test(x.ord) ? o[0].toLowerCase() + o.slice(1) : o; };
// Faste uttrykk som har flere lovlige former på nynorsk. De godtas når eleven skriver selv.
const ALTF = { "mellom anna": ["blant anna"], "i alle fall": ["iallfall"], "kvar som helst": ["kor som helst"] };
const alleO = x => [rettOrd(x.s), ...(ALTF[rettOrd(x.s)] || [])], alleS = x => alleO(x).map(o => medOrd(x.s, o));
// Trekker setninger, men aldri den samme setningen to ganger
const trekkU = (r, l, k) => { const ut = []; for (const x of r.bland(l)) if (ut.length < k && !ut.some(y => hel(y.s) === hel(x.s))) ut.push(x); return ut; };
const SM = {
  velg: (r, n, l, o) => { const x = r.av(l); return { type: "fyll", sp: o.velg, tekst: x.s, hint: x.hint || o.hint, losning: sLos(x) }; },
  hvilken: (r, n, l, o) => { const x = r.av(l), f = galeOrd(x.s).map(y => medOrd(x.s, y)), mer = f.length > 1 ? [] : r.trekk(l.filter(y => y !== x && y.s !== x.s), 2).map(y => galt(r, y)); return V(o.hvilken, hel(x.s), ulikt([...f, ...mer], hel(x.s)).slice(0, 3), sLos(x), { hint: o.hint || x.hint }); },
  flere: (r, n, l, o) => { const a = n > 3 ? r.hel(1, 3) : 2, m = trekkU(r, l, n > 3 ? 5 : 4); return { type: "flervalg", sp: o.flere, riktige: m.slice(0, a).map(x => hel(x.s)), feil: m.slice(a).map(x => galt(r, x)), hint: o.hint || "Ta én setning om gangen, og finn regelen som gjelder.", losning: m.slice(a).map(x => sLos(x, true)) }; },
  finnFeil: (r, n, l, o) => { const m = trekkU(r, l, 4), x = m[0]; return V(o.finnFeil, galt(r, x), m.slice(1).map(y => hel(y.s)), sLos(x), { hint: o.hint || "Tre av setningene er riktige. Les dem én for én." }); },
  hvorfor: (r, n, l, o) => { const k = ulikt(l.map(x => x.kort)); if (k.length < 3) return SM.finnFeil(r, n, l, o); const x = r.av(l); return V(`Hvorfor skal det stå **${rettOrd(x.s)}** her?\n*${hel(x.s)}*`, x.kort, r.trekk(ulikt(k, x.kort), 3), sLos(x), { hint: o.hint || "Prøv å si regelen med dine egne ord først." }); },
  sorter: (r, n, l0, o) => { const l = l0.filter(x => !x.flereR), k = r.trekk(ulikt(l.map(x => x.k)).filter(q => l.filter(x => x.k === q).length > 1), n > 3 ? 3 : 2); if (k.length < 2) return SM.hvilken(r, n, l0, o); const m = k.flatMap(q => trekkU(r, l.filter(x => x.k === q), 2)); return { type: "sorter", sp: o.sorter, kurver: k.map(q => l.find(x => x.k === q).kort), ting: m.map(x => [hel(x.s), k.indexOf(x.k)]), hint: o.hint || "Finn ordet regelen handler om i hver setning.", losning: m.map(x => sLos(x, true)) }; },
  skriv: (r, n, l, o) => { const x = r.av(l.filter(y => y.ord)); return { type: "tekst", sp: `${o.skriv}\n*${medOrd(x.s, "___")}*\n(${x.ord})`, svar: alleO(x), haand: false, hint: x.hint || o.hint, losning: sLos(x) }; },
  rett: (r, n, l, o) => { const x = r.av(l); return { type: "tekst", sp: o.rett, start: galt(r, x), svar: alleS(x), noye: true, hint: x.hint || o.hint, losning: sLos(x) }; },
  rett2: (r, n, l, o) => { const m = trekkU(r, l.filter(x => x.s.length < 75), 2); return { type: "tekst", sp: o.rett2, start: m.map(x => galt(r, x)).join(" "), svar: m.map(alleS).reduce((a, b) => a.flatMap(y => b.map(z => `${y} ${z}`))), noye: true, hint: o.hint || "Rett én setning om gangen.", losning: m.map(x => sLos(x, true)) }; },
  merk: (r, n, l, o) => { const q = l.filter(x => /^[A-Za-zÆØÅæøåé0-9-]+$/.test(galeOrd(x.s)[0]) && !/^-|-$/.test(galeOrd(x.s)[0])); if (q.length < 6) return SM.finnFeil(r, n, l, o); const a = n > 4 ? 2 : 1, m = r.trekk(q, n > 4 ? 4 : 3); return { type: "merk", sp: a > 1 ? o.merk2 : o.merk, tekst: r.bland(m.map((x, i) => i < a ? medOrd(x.s, `[${galeOrd(x.s)[0]}]`) : hel(x.s))).join(" "), hint: o.hint || "Les sakte, ett ord om gangen.", losning: m.slice(0, a).map(x => sLos(x, true)) }; },
  tekst3: (r, n, l, o) => { const m = trekkU(r, l, 3); return { type: "fyll", sp: o.velgAlle, tekst: m.map(x => x.s).join("\n"), hint: o.hint || "Ta én setning om gangen.", losning: m.map(x => sLos(x, true)) }; },
  antall: (r, n, l, o) => { const m = trekkU(r, l, 5), a = r.hel(1, 4), s = r.bland(m.map((x, i) => ({ x, ok: i < a, t: i < a ? hel(x.s) : galt(r, x) }))); return { type: "tall", sp: o.antall, fig: F.tabell(s.map((y, i) => [`${i + 1}`, y.t]), { topp: false }), svar: a, hint: "Gå gjennom setningene én for én.", losning: [{ t: `${a === 1 ? "Én setning er" : tallord(a)[0].toUpperCase() + tallord(a).slice(1) + " setninger er"} helt riktig${a === 1 ? "" : "e"}. Her er de som må rettes:` }, ...s.filter(y => !y.ok).map(y => sLos(y.x, true))] }; },
  par: (r, n, l, o) => { const m = []; r.bland(l.filter(y => y.ord && !/^å /.test(y.ord) && !(o.ikkePar || []).includes(rettOrd(y.s)))).forEach(y => { if (m.length < 4 && !m.some(z => z.ord === y.ord || rettOrd(z.s) === rettOrd(y.s))) m.push(y); }); return m.length < 3 ? SM.velg(r, n, l, o) : { type: "par", sp: o.par, par: m.map(x => [x.ord, lav(x)]), hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell(m.map(x => [x.ord, `{gronn:${lav(x)}}`]), { topp: false }) } }; }
};
const SPLAN = [, ["velg", "velg", "hvilken", "par"], ["velg", "hvilken", "sorter", "par", "finnFeil"], ["velg", "flere", "finnFeil", "hvorfor", "skriv", "tekst3"], ["rett", "merk", "flere", "skriv", "sorter"], ["merk", "rett2", "tekst3", "antall", "skriv", "rett"]];
const STD = { velg: "Velg riktig ord.", velgAlle: "Velg riktig ord i hver setning.", hvilken: "Hvilken setning er riktig?", flere: "Hvilke setninger er riktige?", finnFeil: "Én av setningene har en feil. Hvilken?", rett: "Det er én feil i setningen. Rett den.", rett2: "Det er én feil i hver setning. Rett begge.", merk: "Ett ord er feil. Trykk på det.", merk2: "To ord er feil. Trykk på begge.", antall: "Hvor mange av setningene er helt riktige?", sorter: "Hvilken regel viser setningen?", skriv: "Skriv ordet som mangler.", par: "Finn parene." };
const NNSTD = { ...STD, velg: "Velg riktig nynorsk form.", velgAlle: "Velg riktig nynorsk form i hver setning.", hvilken: "Hvilken setning er riktig nynorsk?", flere: "Hvilke setninger er riktig nynorsk?", finnFeil: "Én av setningene er ikke riktig nynorsk. Hvilken?", rett: "Ett ord er ikke riktig nynorsk. Rett setningen.", rett2: "I hver setning er det ett ord som ikke er riktig nynorsk. Rett begge setningene.", merk: "Ett ord er ikke riktig nynorsk. Trykk på det.", merk2: "To ord er ikke riktig nynorsk. Trykk på begge.", antall: "Hvor mange av setningene er helt riktig nynorsk?", skriv: "Skriv ordet som mangler på **nynorsk**.", par: "Finn parene: bokmål og nynorsk." };
// uten: måter å spørre på som ikke passer til banken. bare: egen liste
function smaskin(r, n, bank, { nn, uten = [], bare, ...o } = {}) {
  const l = paaGrad(bank, n), t = { ...(nn ? NNSTD : STD), ...o }, k = (bare ? bare[n] : SPLAN[n]).filter(x => !uten.includes(x) && (!/^(skriv|par)$/.test(x) || l.filter(y => y.ord).length > 5)); return SM[r.av(k)](r, n, l, t);
}

// GRUPPEBANK: «tekst|gruppenummer|hvorfor». sp(x): spørsmålet for én rad. en[k]: gruppa brukt i en setning («en påstand»).
const gbank = t => medGrad(t, ([tekst, k, hvorfor], l) => { if (!/^\d$/.test(k || "") || !hvorfor) throw new Error("Feil i gruppebanken: " + l); return { t: tekst, k: +k, hvorfor }; });
const gLos = (x, navn) => ({ t: `*${x.t.replace(/\*/g, "")}*\n**${navn[x.k]}:** ${x.hvorfor}` });
const GM = {
  valg: (r, n, l, N, o) => { const g = ulikt(l.map(x => x.k)), x = r.av(l), f = r.trekk(g.filter(k => k !== x.k), n < 2 ? 2 : 3).map(k => N[k]); return V(o.sp(x.t), N[x.k], f, x.hvorfor, { hint: o.hint, ...(g.length < 4 ? { valg: N.filter((_, k) => g.includes(k)) } : {}) }); },
  sorter: (r, n, l, N, o) => { const g = r.trekk(ulikt(l.map(x => x.k)), n > 3 ? 4 : n > 2 ? 3 : 2).sort((a, b) => a - b), m = g.flatMap(k => r.trekk(l.filter(x => x.k === k), g.length > 2 ? 2 : 3)); return { type: "sorter", sp: o.sort, kurver: g.map(k => N[k]), ting: m.map(x => [x.t, g.indexOf(x.k)]), hint: o.hint, losning: m.slice(0, 6).map(x => gLos(x, N)) }; },
  finn: (r, n, l, N, o) => { const x = r.av(l), f = r.trekk(l.filter(y => y.k !== x.k), 3); return V(`Hva er **${o.en[x.k]}**?`, x.t, f.map(y => y.t), x.hvorfor, { hint: o.hint, hvis: Object.fromEntries(f.map(y => [y.t, `Dette er **${o.en[y.k]}**. ${y.hvorfor}`])) }); },
  alle: (r, n, l, N, o) => { const x = r.av(l), a = r.trekk(l.filter(y => y.k === x.k), r.hel(2, 3)), f = r.trekk(l.filter(y => y.k !== x.k), 5 - a.length); return { type: "flervalg", sp: `Velg alle som er **${o.en[x.k]}**.`, riktige: a.map(y => y.t), feil: f.map(y => y.t), hint: o.hint, losning: [...a, ...f].map(y => gLos(y, N)) }; },
  ute: (r, n, l, N, o) => { const store = l.filter(y => l.filter(z => z.k === y.k).length > 2); if (!store.length) return GM.finn(r, n, l, N, o); const a = r.av(store), x = r.av(l.filter(y => y.k !== a.k)), m = r.trekk(l.filter(y => y.k === a.k), 3); return V(`Tre av disse er av samme slag: **${o.en[a.k]}**. Hvilken skiller seg ut?`, x.t, m.map(y => y.t), [gLos(x, N), ...m.map(y => gLos(y, N))], { hint: o.hint }); },
  par: (r, n, l, N, o) => { const g = r.trekk(ulikt(l.map(x => x.k)), 5), m = g.map(k => r.av(l.filter(x => x.k === k))); return g.length < 3 ? GM.valg(r, n, l, N, o) : { type: "par", sp: o.par, par: m.map(x => [x.t, N[x.k]]), hint: o.hint, losning: m.map(x => gLos(x, N)) }; }
};
const GPLAN = [, ["valg", "valg", "sorter"], ["valg", "sorter", "finn"], ["finn", "sorter", "valg", "par"], ["alle", "finn", "sorter"], ["alle", "ute", "sorter", "ute"]];
function gmaskin(r, n, bank, N, { uten = [], bare, sort = "Hvor hører de hjemme?", par = "Hva hører sammen?", en = N.map(x => x.toLowerCase()), ...o }) { const l = paaGrad(bank, n, Math.max(12, 4 * N.length)), k = (bare ? bare[n] : GPLAN[n]).filter(x => !uten.includes(x)); return GM[r.av(k)](r, n, l, N, { sort, par, en, ...o }); }

// TEKSTBANK: tekster som alle har de samme delene i samme rekkefølge. deler = [navn, …]. x = [emne, del 1, del 2, …, ett innslag som ikke passer (hvis fremmed)]
const visDeler = (x, N) => bokser(N.map((a, i) => [a, x[i + 1], FARG[i % 6]]), { p: .4 });
const TM = {
  rolle: (r, n, x, N, l, o) => { const k = r.hel(0, N.length - 1); return V(`Hvilken del av ${o.tekst} er dette?\n*${x[k + 1]}*`, N[k], r.trekk(ulikt(N, N[k]), n < 2 ? 2 : 3), { t: `Slik er ${o.tekst} bygd opp (${x[0]}):`, f: visDeler(x, N) }, { hint: o.hint }); },
  sorter: (r, n, x, N, l, o) => { const g = r.trekk(N.map((_, i) => i), 3).sort((a, b) => a - b), y = r.av(l.filter(z => z !== x)); return { type: "sorter", sp: "Hvilken del av teksten er dette?", kurver: g.map(k => N[k]), ting: g.flatMap(k => [[x[k + 1], g.indexOf(k)], [y[k + 1], g.indexOf(k)]]), hint: o.hint, losning: [x, y].map(z => ({ t: `Teksten om ${z[0]}:`, f: visDeler(z, N) })) }; },
  mangler: (r, n, x, N, l, o) => { const k = r.hel(0, N.length - 1), y = r.trekk(l.filter(z => z !== x), 2); return V(`Hva passer på den tomme plassen?`, x[k + 1], ulikt([y[0][k + 1], n > 2 ? y[1][k + 1] : undefined, o.fremmed ? x[N.length + 1] : y[1][(k + 1) % N.length + 1]].filter(z => z), x[k + 1]), { t: `Plassen er til ${N[k].toLowerCase()}. Hele teksten:`, f: visDeler(x, N) }, { fig: bokser(N.map((a, i) => [n > 3 ? `Del ${i + 1}` : a, i === k ? "…" : x[i + 1], i === k ? "graa" : FARG[i % 6]]), { p: .1 }), hint: n > 3 ? "Hva gjør delen før, og hva gjør delen etter?" : "Se på navnet på delen, og på hva teksten handler om." }); },
  rekke: (r, n, x, N, l, o) => ({ type: "rekke", sp: `Sett delene i ${o.tekst} i en god rekkefølge.`, svar: x.slice(1, N.length + 1), hint: o.hint, losning: { t: "Slik henger teksten sammen:", f: visDeler(x, N) } }),
  fremmed: (r, n, x, N, l, o) => { const b = x.slice(1, N.length + 1), i = r.hel(1, b.length - 1), s = o.fremmed && r.sjanse(.6) ? x[N.length + 1] : r.av(l.filter(z => z !== x))[r.hel(2, N.length)]; b.splice(i, 0, s); return { type: "merk", sp: `Én setning hører ikke hjemme i ${o.tekst}. Trykk på den.`, biter: b, svar: [i], hint: "Les hele teksten først. Hva bryter med emnet eller tonen?", losning: { t: `**${s}** passer ikke her. Uten den blir teksten slik:`, f: visDeler(x, N) } }; },
  par: (r, n, x, N, l, o) => { const g = r.trekk(N.map((_, i) => i), 4).sort((a, b) => a - b); return { type: "par", sp: "Hvilken setning hører til hvilken del?", par: g.map(k => [N[k], x[k + 1]]), hint: o.hint, losning: { t: "Slik er teksten bygd opp:", f: visDeler(x, N) } }; }
};
const TPLAN = [, ["rolle", "rolle", "mangler"], ["rolle", "mangler", "par"], ["mangler", "rekke", "sorter", "fremmed"], ["rekke", "fremmed", "mangler", "sorter"], ["mangler", "fremmed", "rekke"]];
const tmaskin = (r, n, l, N, o) => TM[r.av((o.bare ? o.bare[n] : TPLAN[n]))](r, n, r.av(l), N, l, o);
const graderV = g => (n, r) => r.av(g[n - 1])(r, n);                                    // [[oppgave, oppgave], …]: én liste per grad
const parTo = (sp, bank, topp, hint = "Begynn med dem du er sikker på.") => (r, n) => { const l = r.trekk(bank, n < 2 ? 4 : 5); return { type: "par", sp, par: l.map(x => [x[0], x[1]]), hint, losning: { t: "Slik hører de sammen:", f: F.tabell([topp, ...l.map(x => [x[0], x[1]])]) } }; };

/* ============================================================
   Nynorsk: bøyningstabeller og hele setninger
   ============================================================ */
// BØYNINGSTABELL. B = { bank: [{ ord, bm, f: [[former i første kolonne], …], k: klasse }], kol: [navn], sp: [(x) => setning med ___], N: [klassenavn], hvilken: «Hva slags verb», regel(x), falsk(x, i) => gale former, ukjent: i => sann når kolonnen ikke skal spørres om }
const tabF = (B, x) => F.tabell(B.kol.map((k, i) => [k, `{gronn:${x.f[i].join(" / ")}}`]), { topp: false }), tabL = (B, x) => ({ t: B.regel(x), f: tabF(B, x) });
const gale = (B, x, i) => ulikt(B.falsk(x, i).filter(y => y && !x.f[i].includes(y)));
const obm = x => `**${x.ord}**` + (x.bm === x.ord ? "" : ` (${x.bm})`);
const TABM = {
  valg: (r, n, l, B) => { const x = r.av(l), i = r.av(B.spor(x)); return V(`${obm(x)} på nynorsk:\n*${B.sp[i](x)}*`, x.f[i][0], r.trekk(gale(B, x, i), n < 2 ? 2 : 3), tabL(B, x), { hint: B.hint }); },
  skriv: (r, n, l, B) => { const x = r.av(l), i = r.av(B.spor(x)); return { type: "tekst", sp: `Skriv riktig nynorsk form av ${obm(x)}.\n*${B.sp[i](x)}*`, svar: x.f[i], haand: false, hint: B.hint, losning: tabL(B, x) }; },
  sorter: (r, n, l, B) => { const g = r.trekk(ulikt(l.map(x => x.k)).filter(k => l.filter(x => x.k === k).length > 2), n > 2 ? 4 : 3).sort((a, b) => a - b), m = g.flatMap(k => r.trekk(l.filter(x => x.k === k), g.length > 3 ? 2 : 3)); return { type: "sorter", sp: B.sort, kurver: g.map(k => B.N[k]), ting: m.map(x => [x.ord, g.indexOf(x.k)]), hint: B.sorthint, losning: g.map(k => tabL(B, m.find(x => x.k === k))) }; },
  par: (r, n, l, B) => { const x = r.av(l.filter(y => new Set(y.f.map(z => z[0])).size === y.f.length)) || l[0]; return new Set(x.f.map(z => z[0])).size < x.f.length ? TABM.valg(r, n, l, B) : { type: "par", sp: `Finn riktig form av ${obm(x)} på nynorsk.`, par: B.kol.map((k, i) => [k, x.f[i][0]]), hint: B.hint, losning: tabL(B, x) }; },
  rekke: (r, n, l, B) => { const x = r.av(l), s = f => f.join(" – "), ok = x.f.map(y => y[0]), g = []; for (let q = 0; q < 12 && g.length < 3; q++) { const i = r.av(B.spor(x)), y = r.av(gale(B, x, i)); if (y) { const z = s(ok.map((a, j) => j === i ? y : a)); if (!g.includes(z)) g.push(z); } } return V(`Hvilken rekke er riktig nynorsk?\n(${B.kol.join(" – ")})`, s(ok), g, tabL(B, x), { hint: B.hint }); },
  feilrute: (r, n, l, B) => { const x = r.av(l), i = r.av(B.spor(x)), y = r.av(gale(B, x, i)); return { type: "merk", sp: `Én av formene av ${obm(x)} er ikke riktig nynorsk. Trykk på den.`, biter: B.kol.map((k, j) => `${k}: ${j === i ? y : x.f[j][0]}`), svar: [i], hint: B.hint, losning: tabL(B, x) }; },
  flere: (r, n, l, B) => { const m = r.trekk(l, 5), a = r.hel(2, 3), f = m.map((x, j) => { const i = r.av(B.spor(x)); return [x, j < a ? B.sp[i](x).replace("___", x.f[i][0]) : B.sp[i](x).replace("___", r.av(gale(B, x, i)))]; }); return { type: "flervalg", sp: "Hvilke setninger er riktig nynorsk?", riktige: ulikt(f.slice(0, a).map(y => y[1])), feil: ulikt(f.slice(a).map(y => y[1])), hint: B.hint, losning: f.slice(a).map(y => tabL(B, y[0])) }; },
  form: (r, n, l, B) => { const x = r.av(l), i = r.hel(0, B.kol.length - 1); return x.f.some((y, j) => j !== i && y.includes(x.f[i][0])) ? TABM.valg(r, n, l, B) : V(`Hvilken form av **${x.ord}** er *${x.f[i][0]}*?`, stor(B.kol[i]), ulikt(B.kol, B.kol[i]).map(stor), tabL(B, x), { hint: "Sett ordet inn i en setning." }); }
};
const TABPLAN = [, ["valg", "valg", "par", "sorter"], ["valg", "sorter", "rekke", "form"], ["rekke", "feilrute", "skriv", "flere"], ["skriv", "flere", "feilrute"], ["skriv", "skriv", "flere"]];
const tabmaskin = (B, bare) => (r, n) => TABM[r.av((bare || TABPLAN)[n])](r, n, paaGrad(B.bank, n, 10), B);

// HELE SETNINGER: «bokmål|nynorsk med [riktig|feil] på de vanskelige stedene|andre gode ord: ord=ord2/ord3, …»
const setb = t => medGrad(t, ([bm, nn, alt = ""], l) => { if ((nn.match(/\[/g) || []).length < 2) throw new Error("Trenger minst to steder: " + l); return { bm, nn, alt: Object.fromEntries(alt.split(",").filter(x => x.trim()).map(x => { const [a, b] = x.trim().split("="); return [a.trim().toLowerCase(), b.split("/").map(y => y.trim())]; })) }; });
const steder = s => [...s.matchAll(/\[([^|\]]+)\|([^|\]]+)[^\]]*\]/g)].map(m => [m[1], m[2]]), medFeil = (s, i) => { let k = -1; return s.replace(/\[([^|\]]+)\|([^|\]]+)[^\]]*\]/g, (_, a, b) => i.includes(++k) ? b : a); };
const setLos = x => ({ t: `På nynorsk: **${hel(x.nn)}**\nDette må du passe på:`, f: F.tabell([["Ikke", "Men"], ...steder(x.nn).slice(0, 6).map(([a, b]) => [`{graa:${b}}`, `{gronn:${a}}`])]) });
// Alle setningene som er riktige når vanlige ord kan byttes ut (høyst 300)
const alleSetn = x => orda(hel(x.nn)).reduce((l, w) => { const a = [w, ...[...(x.alt[w.toLowerCase()] || []), ...(GODTA.nn[w.toLowerCase()] || [])].map(y => w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? stor(y) : y)]; return l.length * a.length > 300 ? l.map(s => s + w) : l.flatMap(s => a.map(y => s + y)); }, [""]);
const SETM = {
  valg: (r, n, l) => { const x = r.av(l), s = steder(x.nn).map((_, i) => i), f = []; for (let q = 0; q < 20 && f.length < 3; q++) { const y = medFeil(x.nn, r.trekk(s, n < 3 ? r.hel(1, 2) : 1)); if (!f.includes(y)) f.push(y); } return V(`Hvordan blir setningen på nynorsk?\n*${x.bm}*`, hel(x.nn), f, setLos(x), { hint: "Sammenlign svarene ord for ord. Hvor er de ulike?" }); },
  fyll: (r, n, l) => { const x = r.av(l); return { type: "fyll", sp: `Gjør setningen om til nynorsk.\n*${x.bm}*`, tekst: x.nn, hint: "Ta ett ord om gangen. Likner det mest på bokmål?", losning: setLos(x) }; },
  bygg: (r, n, l) => { const x = r.av(l.filter(y => hel(y.nn).split(" ").length < 10)), b = hel(x.nn).split(" "); return { type: "bygg", sp: `Bygg setningen på nynorsk.\n*${x.bm}*`, svar: b, ekstra: r.trekk(ulikt(steder(x.nn).map(y => y[1]).filter(y => !/ /.test(y)), ...b), Math.min(3, 13 - b.length)), skille: " ", hint: "Noen av bitene er bokmål. De skal ikke være med.", losning: setLos(x) }; },
  merk: (r, n, l) => { const x = r.av(l.filter(y => steder(y.nn).filter(z => !/ /.test(z[1])).length > 1)), g = steder(x.nn).map((y, i) => / /.test(y[1]) ? -1 : i).filter(i => i >= 0), a = r.hel(1, Math.min(n > 3 ? 3 : 2, g.length)), v = r.trekk(g, a); let k = -1; return { type: "merk", sp: a > 1 ? `Setningen skal være på nynorsk, men ${tallord(a)} ord er ikke det. Trykk på dem.` : "Setningen skal være på nynorsk, men ett ord er ikke det. Trykk på det.", tekst: x.nn.replace(/\[([^|\]]+)\|([^|\]]+)[^\]]*\]/g, (_, p, q) => v.includes(++k) ? `[${q}]` : p), hint: "Les ordene høyt, ett for ett.", losning: setLos(x) }; },
  rett: (r, n, l) => { const x = r.av(l), s = steder(x.nn).map((_, i) => i), v = r.trekk(s, n > 4 ? Math.min(3, s.length) : Math.min(2, s.length)); return { type: "tekst", sp: `Rett setningen så alt blir nynorsk. ${stor(tallord(v.length))} steder er feil.`, start: medFeil(x.nn, v), svar: hel(x.nn), noye: true, hint: "Se etter bokmålsord og bokmålsendelser.", losning: setLos(x) }; },
  skriv: (r, n, l) => { const x = r.av(l.filter(y => hel(y.nn).length < (n > 4 ? 60 : 45))); return { type: "tekst", sp: `Skriv setningen på **nynorsk**.\n*${x.bm}*`, svar: alleSetn(x), haand: false, hint: `Setningen begynner slik: *${hel(x.nn).split(" ").slice(0, 2).join(" ")} …*`, losning: setLos(x) }; }
};
const SETPLAN = [, ["valg", "fyll", "bygg"], ["valg", "fyll", "bygg", "merk"], ["merk", "fyll", "bygg", "valg"], ["merk", "rett", "skriv"], ["skriv", "rett", "skriv"]];
const setmaskin = (bank, bare) => (r, n) => SETM[r.av((bare || SETPLAN)[n])](r, n, paaGrad(bank, n, 14));

// FRI SKRIVING med fem grader: minst antall ord øker, og hver grad har egne krav. krav[n] = [[krav, punkt i sjekklisten], …]
const FRIMIN = [, 40, 50, 60, 70, 75], nord = s => (s.match(/[A-Za-zÆØÅæøåÀ-ÿ0-9]+/g) || []).length;
const frig = (r, n, bank, krav, sjekk) => { const l = bank.filter(x => nord(x.eks) >= FRIMIN[n]), x = r.av(l.length > 7 ? l : bank), k = r.av(krav[n][x.ty] || krav[n]); return { type: "fri", sp: `${x.sp}\n**Ekstra krav til teksten din:** ${k[0]}`, sjekk: [...r.trekk(x.sjekk || sjekk, 3), k[1]], eksempel: x.eks, min: Math.min(FRIMIN[n], nord(x.eks)), start: x.start }; };
const G5 = x => [, x, x, x, x, x];
/* ==================== Nynorsk ==================== */
/* ---------- Norske ord i stedet for an-, be-, -het og -else ---------- */
const ORDREG = {
  b: ["Ord med be-", "Mange ord med **be-** har et eget ord på nynorsk: *begynnelse* → **byrjing**, *begrunnelse* → **grunngjeving**.", "Hvilket norsk ord betyr det samme?"],
  h: ["-het finnes ikke på nynorsk", "Endelsen **-het** finnes ikke på nynorsk. Den blir *-leik, -dom, -semd* eller *-heit*, og noen ord er helt nye: *sannhet* → **sanning**.", "Kan ordet ende på *-leik, -dom* eller *-semd*?"],
  e: ["-else blir oftest -ing", "Endelsen **-else** blir som regel **-ing** på nynorsk: *opplevelse* → **oppleving**. Noen få har helt egne former: *avgjørelse* → **avgjerd**.", "Kan ordet ende på *-ing*?"],
  k: ["Ingen fast regel: Ordet må læres", "Ordet har sin egen form på nynorsk. Slike ord må du lære.", "Har du sett ordet i en nynorsk tekst før?"]
};
const ORDB9 = sbank(`
Vi hadde ei fin [oppleving|opplevelse] på fjellet.|e|opplevelse
Dette er ei viktig [hending|hendelse] i historia.|e|hendelse
Eg er sikker på at han seier [sanninga|sannheten].|h|sannhet
Dei gifta seg av [kjærleik|kjærlighet].|h|kjærlighet
Fuglen gir oss ei kjensle av [fridom|frihet].|h|frihet
Ho har ein alvorleg [sjukdom|sykdom].|k|sykdom
Det skjedde ei [ulykke|ulykkelse] i svingen.|k||Ordet er likt på bokmål og nynorsk. Ikke alle ord er ulike! (*Ulukke* er også riktig.)
Ho har ein god [eigenskap|egenskap].|k|egenskap
Dette er [byrjinga|begynnelsen] på noko nytt.|e|begynnelse
Ho [skildra|beskrev] utsikta for oss.|b|beskrive|Verbet *beskrive* kan brukes på nynorsk, men da heter fortida *beskreiv*. **Skildre** er et godt nynorsk ord.
Det var ei stor [overrasking|overraskelse].|e|overraskelse
Snøen låg, og [stilla|stillheten] var total.|h|stillhet
# 2
Forskarane gjorde ei [oppdaging|oppdagelse].|e|oppdagelse
Styret la fram [grunngjevinga|begrunnelsen] i går.|b|begrunnelse
Dei opna ei ny [utstilling|utstillelse] om steinalderen.|k||Her har både bokmål og nynorsk **-ing**.
Det er ein [føresetnad|forutsetning] at alle får vere med.|k|forutsetning
[Einsemda|Ensomheten] var det verste.|h|ensomhet
Politiet set i gang ei [undersøking|undersøkelse].|e|undersøkelse
[Tryggleiken|Sikkerheten] til barna kjem først.|h|sikkerhet
Leiaren har stor [påverknad|påvirkning] på laget.|k|påvirkning
Dette er ei god [skildring|beskrivelse] av byen.|b|beskrivelse
Det er ein stor [likskap|likhet] mellom søskena.|h|likhet
Dei kom fram til [semje|enighet] etter to timar.|h|enighet
Eg har høyrt den [forteljinga|fortellingen] før.|k|fortelling
# 3
[Merksemda|Oppmerksomheten] gjorde henne flau.|h|oppmerksomhet
Han tok ei [avgjerd|avgjørelse] med ein gong.|k|avgjørelse|*Avgjørelse* heter **avgjerd** på nynorsk. Det er i slekt med verbet *avgjere*.
Det finst ingen [løyndomar|hemmeligheter] her.|h|hemmelighet
[Utfordringa|Utfordringen] er å få alle med.|k|utfordring|Ord på *-ing* er hunkjønn på nynorsk: *ei utfordring – utfordringa*.
Eg har stor [vørdnad|ærbødighet] for arbeidet deira.|h|ærbødighet|*Vørdnad* betyr *stor respekt*. Mange nynorske substantiv ender på **-nad**.
Det var rein [dumskap|dumhet] å gå på isen.|h|dumhet
Toget har ein [fart|hastighet] på 200 kilometer i timen.|h|hastighet|*Hastighet* blir ganske enkelt **fart**. Endelsen *-het* finnes ikke på nynorsk.
Alle har [rett|rettighet] til å bli høyrde.|h|rettighet|Her er det nok med det korte ordet **rett**. Endelsen *-het* finnes ikke på nynorsk.
Krigen førte til stor [liding|lidelse].|e|lidelse
Vi trong [kunnskapane|kunnskapene] hennar.|k|kunnskap|*Kunnskap* er hankjønn, og da heter det **-ane** i bestemt flertall.
[Dugleiken|Dyktigheten] hennar imponerte alle.|h|dyktighet
Det er ei [plage|plagelse] med all støyen.|k|plage|Enkle ord er ofte best: **plage** er likt på bokmål og nynorsk.`, ORDREG);
const AVLE = medGrad(`
0|sannhet|sanning
1|kjærlighet|kjærleik
1|sikkerhet|tryggleik
1|størrelse|storleik
2|frihet|fridom
2|sykdom|sjukdom
2|ungdom|ungdom
3|ensomhet|einsemd
3|oppmerksomhet|merksemd
0|opplevelse|oppleving
0|undersøkelse|undersøking
0|hendelse|hending
2|visdom|visdom
1|godhet|godleik
# 2
0|overraskelse|overrasking
0|utvikling|utvikling
4|forskjell|skilnad
4|forutsetning|føresetnad
4|søknad|søknad
2|barndom|barndom
2|rikdom|rikdom
3|sparsomhet|sparsemd`, ([k, bm, nn]) => ({ k: +k, bm, nn }));
const AVN = ["-ing", "-leik", "-dom", "-semd", "-nad"], ORDP = R(`forskjell|skilnad|1\nmulighet|moglegheit\nsannhet|sanning\nkjærlighet|kjærleik\nfrihet|fridom\nensomhet|einsemd\nsikkerhet|tryggleik\noppmerksomhet|merksemd\nopplevelse|oppleving\nundersøkelse|undersøking\nhendelse|hending\nbegynnelse|byrjing\nanledning|høve|1\nanbefale|tilrå|1\nbekrefte|stadfeste|1\nbevegelse|rørsle|1\nbegrunnelse|grunngjeving\nstørrelse|storleik|1\navgjørelse|avgjerd\nforutsetning|føresetnad\npåvirkning|påverknad\nsykdom|sjukdom\nhemmelighet|løyndom\nformål|føremål|1`);
const ORDK = ORDP.filter(x => !x[2]);
const avsort = (r, n) => { const g = r.trekk([0, 1, 2, 3, 4], n > 3 ? 4 : 3).sort((a, b) => a - b), l = paaGrad(AVLE, n, 40), m = g.flatMap(k => r.trekk(l.filter(x => x.k === k), 2)); return { type: "sorter", sp: "Ordene står på bokmål. Hvilken **endelse** får de på nynorsk?", kurver: g.map(k => AVN[k]), ting: m.map(x => [x.bm, g.indexOf(x.k)]), hint: "Prøv å si ordet på nynorsk med hver endelse.", losning: { t: "Slik blir ordene:", f: F.tabell([["Bokmål", "Nynorsk"], ...m.map(x => [x.bm, `{gronn:${x.nn}}`])]) } }; };
const avskriv = (r, n) => { const x = r.av(ORDK); return { type: "tekst", sp: `Skriv et godt **nynorsk** ord for **${x[0]}**.`, svar: [x[1], ...({ moglegheit: ["mogelegheit", "høve"], byrjing: ["byrjinga", "begynning", "starten", "start", "opphav"], grunngjeving: ["grunngiving"], "påverknad": ["påverking"], "føresetnad": ["vilkår"], sjukdom: ["sjuke"], avgjerd: ["avgjersle"], fridom: ["fridomen"], "skilnad": ["ulikskap"], tryggleik: ["sikkerheit"], oppleving: [], stadfeste: ["bekrefte"], "høve": ["sjanse"], undersøking: ["gransking"], "tilrå": ["rå til"], "løyndom": ["hemmelegheit"], hending: ["hendinga"], "føremål": ["formål"], storleik: ["storleiken"], merksemd: ["merksemda"] }[x[1]] || [])], haand: false, hint: `Ordet begynner på *${x[1].slice(0, 2)}-*.`, losning: { t: `**${stor(x[0])}** er **${x[1]}** på nynorsk.`, f: setn([X(x[0], x[1])]) } }; };
ferdighet({
  id: "s9-nynorsk-ord", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Gode nynorske ord", ikon: "-leik", om: "Skilnad, kjærleik og høve i stedet for bokmålsord.",
  forklar: () => [
    { t: "Nynorsk bygger på dialektene. Derfor har språket ofte **egne ord** der bokmål har ord fra tysk og dansk.", f: F.tabell([["Bokmål", "Nynorsk"], ["forskjell", "skilnad"], ["anledning", "høve"], ["bevegelse", "rørsle"]]) },
    { t: "Endelsen **-het** finnes ikke. Den blir **-leik, -dom, -semd** eller **-heit**.", f: linjer([[X("kjærlighet", "kjærleik")], [X("frihet", "fridom")], [X("ensomhet", "einsemd")], [X("mulighet", "moglegheit")]], { s: 19 }) },
    { t: "Endelsen **-else** blir som regel **-ing**. Slike ord er hunkjønn: *ei oppleving – opplevinga*.", f: linjer([[X("opplevelse", "oppleving")], [X("undersøkelse", "undersøking")], [X("hendelse", "hending")]], { s: 19 }) },
    { t: "Kan du bruke et **verb**? Det er ofte den enkleste løsningen, og den mest nynorske.", f: setn([X("Vi foretok en undersøkelse.", "Vi undersøkte saka.")]) },
    { t: "Noen bokmålslignende ord er **også** lov: *forskjell, anledning, anbefale, størrelse* står i nynorskordboka. Men *skilnad, høve, tilrå* og *storleik* gir bedre flyt.", f: linjer([[["forskjell", "graa", "lov"], ["skilnad", "gronn", "godt valg"]], [["anledning", "graa", "lov"], ["høve", "gronn", "godt valg"]]], { p: .8 }) },
    { t: "**Vanlig feil:** å tro at alle ord må være ulike. *Ulykke, ungdom, søknad, lys* og *språk* er like på bokmål og nynorsk.", f: F.brikker(["ungdom", "søknad", "språk"], { s: 22 }) }
  ],
  oppgave: (n, r) => graderV([[a => smaskin(a, 1, ORDB9, { nn: true, uten: ["par"] }), parTo("Finn parene: bokmål og nynorsk.", ORDP.slice(0, 14).map(x => x.slice(0, 2)), ["Bokmål", "Nynorsk"])], [a => smaskin(a, 2, ORDB9, { nn: true, uten: ["par"] }), avsort, parTo("Finn parene: bokmål og nynorsk.", ORDP.map(x => x.slice(0, 2)), ["Bokmål", "Nynorsk"])], [a => smaskin(a, 3, ORDB9, { nn: true, uten: ["hvorfor", "par"] }), a => smaskin(a, 3, ORDB9, { nn: true, uten: ["par"] }), avsort], [a => smaskin(a, 4, ORDB9, { nn: true, uten: ["par"] }), avskriv, avsort], [a => smaskin(a, 5, ORDB9, { nn: true, uten: ["par"] }), avskriv]])(n, r),
  rask: r => { const x = r.av(ORDP), f = r.trekk(ulikt(ORDP.map(y => y[1]), x[1]), 2); return { q: x[0], svar: x[1], feil: [...(x[2] ? [] : [x[0]]), ...f].slice(0, 3) }; }
});

/* ---------- Samsvar: adjektiv og partisipp ---------- */
const SAMN = ["Vanlig: – / -t / -e", "På -leg: ingen -t", "På -en: -en / -e / -ne", "Uregelrett"], SAMB = {
  bank: medGrad(`
0|fin|fin|fint|fine
0|stor|stor|stort|store
0|rød|raud|raudt|raude
0|lang|lang|langt|lange
0|varm|varm|varmt|varme
1|vanskelig|vanskeleg|vanskeleg|vanskelege
1|vanlig|vanleg|vanleg|vanlege
1|farlig|farleg|farleg|farlege
1|hyggelig|hyggeleg|hyggeleg|hyggelege
2|åpen|open|ope/opent|opne
2|voksen|vaksen|vakse|vaksne
3|liten|liten|lite|små
3|gammel|gammal|gammalt|gamle
3|blå|blå|blått|blå/blåe
# 2
0|hvit|kvit|kvitt|kvite
0|høy|høg|høgt|høge
0|dyp|djup|djupt|djupe
0|sjuk|sjuk|sjukt|sjuke
1|tydelig|tydeleg|tydeleg|tydelege
1|ærlig|ærleg|ærleg|ærlege
2|skriven (skrevet)|skriven|skrive|skrivne
2|komen (kommet)|komen|kome|komne
2|stolen (stjålet)|stolen|stole|stolne
2|funnen (funnet)|funnen|funne|funne
3|ny|ny|nytt|nye
3|egen|eigen|eige|eigne
3|dum|dum|dumt|dumme
# 3
0|frisk|frisk|friskt|friske
0|god|god|godt|gode
1|herlig|herleg|herleg|herlege
1|skikkelig|skikkeleg|skikkeleg|skikkelege
2|broten (brutt)|broten|brote|brotne
2|frosen (frossen)|frosen|frose|frosne
2|bunden (bundet)|bunden|bunde|bundne/bunde
2|boren (båret)|boren|bore|borne
3|annen|annan|anna|andre
3|sann|sann|sant|sanne`, ([k, bm, a, b, c]) => ({ k: +k, bm: bm.replace(/^\S+ \((\S+)\)$/, "$1"), ord: a, f: [a, b, c].map(y => y.split("/")) })),
  kol: ["hankjønn", "intetkjønn", "flertall"], N: SAMN, spor: x => [1, 2], hint: "Se på substantivet: Er det *ein, ei, eit* eller flere?",
  sp: [x => `Dette er ein ___ ting.`, x => ({ kome: "Brevet er endeleg ___.", stole: "Biletet er ___.", funne: "Sporet er ___.", bore: "Barnet vart ___ inn.", bunde: "Tauet er ___ fast.", frose: "Vatnet er ___.", brote: "Glaset er ___.", skrive: "Brevet er ___ for hand." }[x.f[1][0]] || `Dette er eit ___ døme.`), x => ({ komne: "Gjestene er endeleg ___.", stolne: "Bileta er ___.", funne: "Spora er ___.", borne: "Barna vart ___ inn.", bundne: "Taua er ___ fast.", frosne: "Vatna er ___.", brotne: "Glasa er ___.", skrivne: "Breva er ___ for hand." }[x.f[2][0]] || `Dette er to ___ døme.`)],
  regel: x => ["De fleste adjektiv får **-t** i intetkjønn og **-e** i flertall.", "Adjektiv på **-leg** får **ikke** *-t* i intetkjønn: *eit vanskeleg ord*. I flertall får de **-e**.", "Ord på **-en** mister *n* i intetkjønn (*ope, skrive*) og får **-ne** i flertall (*opne, skrivne*). Det gjelder også partisipp av sterke verb etter *er* og *blir*.", "Dette ordet har sitt eget mønster og må læres."][x.k],
  falsk: (x, i) => { const [a, b, c] = x.f.map(y => y[0]); return i === 1 ? [x.k === 1 ? a + "t" : x.k === 2 ? a + "t" : a, c, x.k === 1 ? a.replace(/eg$/, "ig") : x.k === 2 ? b + "t" : "", x.k === 3 ? a + "et" : ""] : i === 2 ? [a, b, x.k === 1 ? a.replace(/leg$/, "lige") : "", x.k === 2 ? a + "e" : a + "er"] : [b, c]; },
  sort: "Hvilket mønster følger ordet på nynorsk?", sorthint: "Ender ordet på *-leg* eller *-en*?"
};
const SAMREG = { l: ["-leg uten -t", "Adjektiv på **-leg** får ikke *-t* i intetkjønn: *eit farleg dyr*.", "Hvordan ender adjektivet?"], t: ["Intetkjønn: -t", "I **intetkjønn** får de fleste adjektiv **-t**: *huset er stort*.", "Er substantivet *eit*-ord?"], f: ["Flertall: -e", "I **flertall** får adjektivet **-e**.", "Er det én eller flere?"], p: ["Sterke partisipp bøyes", "Partisipp av **sterke verb** retter seg etter substantivet når det står etter *er, var* eller *blir*: *boka er skriven, brevet er skrive, bøkene er skrivne*.", "Er substantivet *ein, ei, eit* eller flere?"], h: ["Etter har: ingen bøyning", "Etter **har** og **hadde** bøyes partisippet aldri. Det har samme form som i intetkjønn: *Eg har skrive.*", "Står det *har* eller *er* foran?"] };
const SAMS = sbank(`
Dette er eit [farleg|farlig|farlegt] dyr.|l
Huset er [stort|stor|store].|t
Bøkene er [gamle|gammal|gammalt].|f
Eg har eit [vanskeleg|vanskelig|vanskelegt] spørsmål.|l
Skoa mine er [nye|ny|nytt].|f
Eplet er [raudt|raud|raude].|t
Eg har [skrive|skriven|skrivne] eit brev.|h
Dørene er [opne|open|ope].|f
Vatnet er [kaldt|kald|kalde].|t
Det var eit [hyggeleg|hyggelig|hyggelegt] møte.|l
Dei har [kome|komen|komne] heim.|h
Vindauget er [ope|open|opne].|t||*Open* heter **ope** (eller *opent*) i intetkjønn.
# 2
Boka er [skriven|skrive|skrivne] av ei ung jente.|p
Brevet er [skrive|skriven|skrevet] for hand.|p
Breva er [skrivne|skriven|skrive] på nynorsk.|p
Sykkelen min er [stolen|stole|stjålet].|p
Gjestene er [komne|komen|kome].|p
Han er endeleg [komen|kome|komne] heim.|p
Nøkkelen er [funnen|funne|funnet].|p
Ho har [funne|funnen|funnet] nøkkelen.|h
Dette er eit [vanleg|vanlig|vanlegt] problem.|l
Tjuven har [stole|stolen|stjålet] sykkelen.|h
# 3
Songen vart [sungen|sunge|sunget] av heile koret.|p
Alle songane vart [sungne|sungen|sunge].|p
Isen er [broten|brote|brutt] opp.|p
Dei har [brote|broten|brotne] reglane.|h
Avtalen er [broten|brote|brutt].|p
Løfta er [brotne|broten|brote].|p
Kjøtet er [frose|frosen|frosne].|p
Hendene mine er heilt [frosne|frosen|frose].|p
Det er eit [tydeleg|tydelig|tydelegt] teikn.|l
Hunden er [bunden|bunde|bundet] til treet.|p
Hundane er [bundne|bunden|bundet] til treet.|p`, SAMREG);
ferdighet({
  id: "s9-nynorsk-samsvar", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Samsvar på nynorsk", ikon: "-e -ne", om: "Boka er skriven, brevet er skrive, bøkene er skrivne.",
  forklar: () => [
    { t: "**Adjektivet** retter seg etter substantivet, som på bokmål: ingen endelse, **-t** eller **-e**.", f: linjer([["ein", ["fin", "bla"], "dag"], ["eit", ["fin{rod:t}", "gronn"], "hus"], ["to", ["fin{rod:e}", "lilla"], "hus"]], { s: 19 }) },
    { t: "Adjektiv på **-leg** får **ikke** *-t* i intetkjønn.", f: linjer([["eit", X("farlegt", "farleg"), "dyr"], ["to", ["farleg{rod:e}", "lilla"], "dyr"]], { s: 19 }) },
    { t: "Ord på **-en** mister *n* i intetkjønn og får **-ne** i flertall.", f: F.tabell([["", "open", "skriven"], ["ein / ei", "open", "skriven"], ["eit", "ope", "skrive"], ["fleire", "opne", "skrivne"]]) },
    { t: "Her er nynorsk ulik bokmål: **Partisipp av sterke verb** bøyes også etter *er* og *blir*. Det må med!", f: linjer([["Boka er", ["skriven", "bla", "ei bok"], "."], ["Brevet er", ["skrive", "gronn", "eit brev"], "."], ["Bøkene er", ["skrivne", "lilla", "fleire"], "."]], { p: 1, s: 18 }) },
    { t: "**Vanlig feil:** å bøye etter *har*. Etter **har** er formen alltid den samme: *Eg har skrive boka. Eg har skrive bøkene.*", f: setn(["Eg har", X("skrivne", "skrive"), "bøkene."]) },
    { t: "Partisipp av **svake** verb, som *kjøpt* og *gløymt*, kan du velge om du vil bøye etter *er*: *Dei er kjøpt* eller *Dei er kjøpte*. Begge er riktige.", f: linjer([["Billettane er", ["kjøpt", "gronn"], "/", ["kjøpte", "gronn"], "."]]) }
  ],
  oppgave: (n, r) => graderV([[tabmaskin(SAMB, G5(["valg", "sorter"])), a => smaskin(a, 1, SAMS, { nn: true })], [tabmaskin(SAMB), a => smaskin(a, 2, SAMS, { nn: true })], [tabmaskin(SAMB, G5(["feilrute", "skriv", "flere"])), a => smaskin(a, 3, SAMS, { nn: true })], [tabmaskin(SAMB, G5(["skriv", "flere"])), a => smaskin(a, 4, SAMS, { nn: true }), a => smaskin(a, 4, SAMS, { nn: true })], [a => smaskin(a, 5, SAMS, { nn: true }), a => smaskin(a, 5, SAMS, { nn: true }), tabmaskin(SAMB, G5(["skriv"]))]])(n, r)
});

/* ---------- Uregelrette substantiv og verb ---------- */
const URS = {
  bank: medGrad(`
0|en mann|mann|mannen|menn|mennene|mannar/mannane
1|ei bok|bok|boka|bøker|bøkene|bokar/bøkane
1|en hånd|hand|handa|hender|hendene|handar/hendane
1|ei natt|natt|natta|netter|nettene|nattar/nettane
0|en fot|fot|foten|føter|føtene|fotar/føtane
0|en far|far|faren|fedrar|fedrane|fedrer/fedrene
1|ei mor|mor|mora|mødrer|mødrene|mødrar/mødrane
0|en bror|bror|broren|brør|brørne|brorar/brørane
1|ei søster|søster|søstera|søstrer|søstrene|søstrar/søstrane
1|ei datter|dotter|dottera|døtrer|døtrene|dottrar/døtrane
2|et øye|auge|auget|auge|auga|augar/augane
0|en sommer|sommar|sommaren|somrar|somrane|sommarar/sommarane
# 2
0|en vinter|vinter|vinteren|vintrar|vintrane|vinterar/vinterane
0|en finger|finger|fingeren|fingrar|fingrane|fingerar/fingerane
1|ei tann|tann|tanna|tenner|tennene|tannar/tennane
1|ei tå|tå|tåa|tær|tærne|tærar/tærane
1|ei ku|ku|kua|kyr|kyrne|kuar/kyrane
0|en ting|ting|tingen|ting|tinga|tingar/tingane
0|en feil|feil|feilen|feil|feila|feilar/feilane
0|en bonde|bonde|bonden|bønder|bøndene|bondar/bøndane
1|ei rot|rot|rota|røter|røtene|røtar/røtane
0|en sønn|son|sonen|søner|sønene|sonar/sønane
1|ei gås|gås|gåsa|gjæser|gjæsene|gåsar/gjæsane
2|et tre|tre|treet|tre|trea|treer/treene/treane`, ([k, bm, a, b, c, d, g]) => ({ k: +k, bm, ord: ["ein ", "ei ", "eit "][+k] + a, f: [[a], [b], [c], [d]], g: g.split("/") })).filter(x => x),
  kol: ["ubestemt entall", "bestemt entall", "ubestemt flertall", "bestemt flertall"], N: ["Hankjønn", "Hunkjønn", "Intetkjønn"], spor: () => [2, 3], hint: "Skifter ordet vokal i flertall?",
  sp: [x => `Eg ser ${x.ord.split(" ")[0]} ___.`, x => `Sjå på ${x.k === 2 ? "det" : "den"} ___!`, x => "Eg ser fleire ___.", x => "Sjå på dei ___!"],
  regel: x => { const [a, , c] = x.f.map(y => y[0]); return c === a ? `*${stor(x.ord)}* er likt i entall og flertall, og bestemt flertall ender på **-a**.` : /[æøåeyo]/.test(c[1] || "") && c.slice(0, 2) !== a.slice(0, 2) || c.replace(/[^aeiouyæøå]/g, "")[0] !== a.replace(/[^aeiouyæøå]/g, "")[0] ? `*${stor(x.ord)}* **skifter vokal** i flertall: *${a} – ${c}*.` : `*${stor(x.ord)}* mister en vokal i flertall: *${a} – ${c}*.`; },
  falsk: (x, i) => i === 2 ? [x.g[0], x.f[3][0], x.f[0][0] === x.f[2][0] || /^(son|tå|bok)$/.test(x.f[0][0]) ? "" : x.f[0][0] + "er"] : [x.g[1], x.f[2][0] === x.f[0][0] ? x.g[2] : x.f[2][0], /^(son|tå|bok)$/.test(x.f[0][0]) ? "" : x.f[0][0] + "ene"],
  sort: "Hvilket kjønn har ordet på nynorsk?", sorthint: "Heter det *ein, ei* eller *eit*?"
};
const URV = {
  bank: medGrad(`
0|være|vere|er|var|vore
0|gjøre|gjere|gjer|gjorde|gjort
0|si|seie|seier|sa|sagt
0|vite|vite|veit|visste|visst
0|gå|gå|går|gjekk|gått
0|få|få|får|fekk|fått
0|se|sjå|ser|såg|sett
0|komme|kome|kjem|kom|kome/komme
0|spørre|spørje|spør|spurde|spurt
0|legge|leggje|legg|la|lagt
0|stå|stå|står|stod|stått
0|dra|dra|drar/dreg|drog|dradd/dratt/drege
# 2
0|ligge|liggje|ligg|låg|lege
0|sitte|sitje|sit|sat|sete
0|le|le|ler|lo|ledd/lett
0|gi|gje|gjev/gir|gav|gjeve/gitt
0|slå|slå|slår|slo|slege/slått
0|velge|velje|vel|valde|valt
0|telle|telje|tel|talde|talt
0|selge|selje|sel|selde|selt
0|sette|setje|set|sette|sett
0|ta|ta|tar/tek|tok|tatt/teke
0|skjære|skjere|skjer|skar|skore
0|bære|bere|ber|bar|bore`, ([k, bm, inf, a, b, c]) => ({ k: 0, bm: "å " + bm, ord: "å " + inf, bmi: bm, f: [a, b, c].map(y => y.split("/")) })),
  kol: ["presens", "preteritum", "presens perfektum"], N: ["Uregelrett"], spor: () => [0, 1, 2], hint: "Prøv setningen i nåtid (*no*), fortid (*i går*) og med *har*.",
  sp: [() => "No ___ eg.", () => "I går ___ eg.", () => "Eg har ___."],
  regel: x => `*${stor(x.ord)}* har egne former som må læres: **${x.f.map(y => y[0]).join(" – ")}**.`,
  falsk: (x, i) => ({ vere: [["ær", "verer"], ["værte", "vore"], ["vært", "vart"]], gjere: [["gjør", "gjerar"], ["gjore", "gjør"], ["gjorde", "gjør"]], seie: [["sier", "seiar"], ["sagde", "seiet"], ["seiet", "sa"]], vite: [["vet", "vitar"], ["vissa", "vitte"], ["visste", "vitt"]], "gå": [["gåar", "gjenger"], ["gikk", "gjikk"], ["gjekk", "gåtte"]], "få": [["fåar", "fåer"], ["fikk", "fåtte"], ["fekk", "fåtte"]], "sjå": [["sjåar", "sjår"], ["så", "sjådde"], ["såg", "sjådd"]], kome: [["kommer", "komar"], ["kjem", "komde"], ["kommet", "kjem"]], "spørje": [["spørrer", "spørjer"], ["spurte", "spørja"], ["spurde", "spørt"]], leggje: [["legger", "leggjer"], ["legte", "lagde"], ["leggja", "ligge"]], "stå": [["ståar", "stårer"], ["stådde", "sto"], ["stod", "stådd"]], dra: [["draer", "dragar"], ["dradde", "drar"], ["drog", "draga"]], liggje: [["ligger", "liggjer"], ["lå", "ligga"], ["ligget", "låg"]], sitje: [["sitter", "sitjer"], ["satt", "sitta"], ["sittet", "sat"]], le: [["lear", "leer"], ["ledde", "lea"], ["lo", "leet"]], gje: [["giver", "gjevar"], ["ga", "gjevde"], ["gav", "gjevet"]], "slå": [["slåar", "slåer"], ["slådde", "slår"], ["slo", "slådd"]], velje: [["velger", "veljer"], ["valgte", "velja"], ["valgt", "valde"]], telje: [["teller", "teljer"], ["telte", "telja"], ["talde", "telja"]], selje: [["selger", "seljer"], ["solgte", "selja"], ["solgt", "selde"]], setje: [["setter", "setjer"], ["satte", "setja"], ["satt", "setja"]], ta: [["tager", "taar"], ["tadde", "tar"], ["tok", "tatte"]], skjere: [["skjærer", "skjerar"], ["skjerte", "skjera"], ["skåret", "skar"]], bere: [["berer", "berar"], ["berte", "bera"], ["båret", "bar"]] }[x.ord.slice(2)] || [[], [], []])[i]
};
ferdighet({
  id: "s9-nynorsk-uregel", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Uregelrette ord på nynorsk", ikon: "bøker", om: "Menn, hender, bøker, visste og gjekk.",
  forklar: () => [
    { t: "De vanligste ordene i språket er ofte **uregelrette**. Vi bruker dem så mye at de gamle formene har overlevd.", f: F.tabell([["Entall", "Flertall"], ["ein mann", "fleire menn"], ["ei hand", "fleire hender"], ["ei bok", "fleire bøker"], ["ein fot", "fleire føter"]]) },
    { t: "I mange ord **skifter vokalen** i flertall. Bestemt form får da som regel **-ene**: *bøkene, hendene*.", f: linjer([[["bok", "bla"], "→", ["b{rod:ø}ker", "gronn"], "→", ["bøkene", "gronn"]], [["natt", "bla"], "→", ["n{rod:e}tter", "gronn"], "→", ["nettene", "gronn"]]], { p: 1 }) },
    { t: "Ord på **-er** og **-ar** mister en vokal: *sommar – somrar*, *finger – fingrar*, *vinter – vintrar*.", f: linjer([[X("sommarar", "somrar")], [X("fingerar", "fingrar")]], { s: 19 }) },
    { t: "Disse **verbene** trenger du hver eneste dag. Lær rekkene som en regle.", f: F.tabell([["No", "I går", "Eg har"], ["er", "var", "vore"], ["gjer", "gjorde", "gjort"], ["veit", "visste", "visst"], ["går", "gjekk", "gått"], ["seier", "sa", "sagt"]]) },
    { t: "**Vanlig feil:** å legge til *-er* i presens der nynorsk ikke har endelse: *kommer, ligger, spørrer*.", f: linjer([["Eg", X("kommer", "kjem"), "i morgon."], ["Boka", X("ligger", "ligg"), "der."], ["Ho", X("spørrer", "spør"), "alltid."]]) }
  ],
  oppgave: (n, r) => (r.sjanse(.5) ? tabmaskin(URS, [, ["valg", "valg", "par"], ["valg", "rekke", "form"], ["rekke", "feilrute", "skriv", "flere"], ["skriv", "flere", "feilrute"], ["skriv", "skriv", "flere"]]) : tabmaskin(URV, [, ["valg", "valg", "par"], ["valg", "rekke"], ["rekke", "feilrute", "skriv", "flere"], ["skriv", "flere", "feilrute"], ["skriv", "skriv", "flere"]]))(r, n),
  rask: r => { const B = r.sjanse(.5) ? URS : URV, x = r.av(B.bank), i = r.av(B.spor(x)); return { q: B === URS ? `${x.ord} → fleire${i === 3 ? " (bestemt)" : ""}` : `${x.ord}: ${["no …", "i går …", "eg har …"][i]}`, svar: x.f[i][0], feil: gale(B, x, i).slice(0, 2).concat(gale(B, x, i).length < 2 ? [x.f[0][0] + "ane"] : []) }; }
});

/* ---------- Bindeord på nynorsk ---------- */
const BIREG = {
  v: ["Vilkår", "*Hvis* heter **dersom**, **viss** eller **om** på nynorsk.", "Er noe et krav for at noe annet skal skje?"],
  m: ["Motsetning", "*Selv om* heter **sjølv om**, og *til tross for* heter **trass i**. *Likevel* er likt.", "Står de to delene mot hverandre?"],
  t: ["Tid", "*Siden* heter **sidan**, *fremdeles* heter **framleis**, *etter hvert* heter **etter kvart** og *hver gang* heter **kvar gong**. *Mens* kan hete **medan**.", "Handler det om når noe skjer?"],
  a: ["Årsak og følge", "*Derfor* kan hete **derfor** eller **difor**, og *fordi* er likt. *På grunn av* er også likt.", "Hva er årsaken, og hva er følgen?"],
  d: ["Eksempel og tillegg", "*Blant annet* heter **mellom anna**, *for eksempel* kan hete **til dømes**, og *dessuten* heter **dessutan**.", "Kommer det et eksempel eller noe i tillegg?"],
  s: ["Andre småord", "De vanligste småordene må du kunne: *bare* → **berre**, *fra* → **frå**, *sammen* → **saman**, *uten* → **utan**, *hvor* → **kvar**.", "Hvilket ord ville du sett i en nynorsk avis?"]
};
const BIND9 = sbank(`
Du kan bli med [dersom|hvis] du vil.|v|hvis
Vi gjekk ut [sjølv om|selv om] det regna.|m|selv om
Eg er heime [frå|fra] klokka tre.|s|fra
Ho likar [berre|bare] raude eple.|s|bare
Hunden låg [mellom|mellan] sofaen og bordet.|s||**Mellom** er likt på bokmål og nynorsk.
Eg har budd her [sidan|siden] eg var liten.|t|siden
Dei selde mykje, [mellom anna|blant annet] brød og ost.|d|blant annet
Turen var lang. [Dessutan|Dessuten] regna det.|d|dessuten
[Viss|Hvis] du spør, får du svar.|v|hvis
Ho kom [likevel|likavel], heldigvis.|m||**Likevel** er likt på bokmål og nynorsk.
Vi må snakke [saman|sammen] om dette.|s|sammen
Vi gjekk [gjennom|gjennem] skogen.|s||**Gjennom** er likt på bokmål og nynorsk.
# 2
Eg tek bussen [i staden for|i stedet for] bilen.|s|i stedet for|*I stedet for* heter **i staden for** på nynorsk.
Ho er den einaste [utanom|utenom] meg som veit det.|s|utenom
Vi har ikkje sett han [sidan|siden] i fjor.|t|siden
Ho er [nemleg|nemlig] veldig flink til å teikne.|a|nemlig|*Nemlig* heter **nemleg**, fordi *-lig* blir **-leg**.
Dei er flinke, [begge|beggje] to.|s||**Begge** er likt på bokmål og nynorsk.
[Medan|Imedens] dei andre sov, skreiv ho ferdig.|t|mens
Eg har [verken|hverken] sett eller høyrt han.|s|hverken|*Hverken* skrives **verken** på nynorsk.
# 3
Han sa det høgt, [slik at|således at] alle høyrde det.|a|slik at
[Heller ikkje|Heller ikke] i dag fekk vi svar.|s|heller ikke
Prisen aukar. [Følgjeleg|Følgelig] kjøper færre varene.|a|følgelig
Det er [framleis|fremdeles] kaldt ute.|t|fremdeles
[Etter kvart|Etter hvert] vart det stille.|t|etter hvert
Vi kan møtast [kvar som helst|hvor som helst].|s|hvor som helst
[Kvar gong|Hver gang] det snør, blir han glad.|t|hver gang
[Uansett kva|Uansett hva] som skjer, held vi saman.|s|uansett hva|*Hva* heter **kva** på nynorsk. *Uansett* er likt.
[På den eine sida|På den ene siden] er det billig.|m|på den ene siden|*Den ene siden* heter **den eine sida** på nynorsk. Uttrykket varsler at det kommer en motsetning.
Laget vann, [sjølv utan|selv uten] kapteinen.|m|selv uten|*Selv* heter **sjølv**, og *uten* heter **utan** på nynorsk.
Ho gjekk [utan å|uten å] seie noko.|s|uten å
Eg fann alt [bortsett frå|bortsett fra] nøkkelen.|s|bortsett fra
Ho er [i alle fall|i hvert fall] trygg no.|s|i hvert fall|*I hvert fall* heter **i alle fall** på nynorsk.`, BIREG);
// Hvilket bindeord gir mening? relasjon | setning med [riktig|galt|galt], alt på nynorsk
const BIMEN = sbank(`
Det regna heile dagen. [Likevel|Difor|Til dømes] gjekk vi på tur.|m
Bussen var full. [Difor|Likevel|Til dømes] måtte vi gå.|a
Mange dyr søv om vinteren, [til dømes|sjølv om|difor] bjørnen.|d
[Sjølv om|Fordi|Dersom] eg øvde mykje, fekk eg det ikkje til.|m
[Dersom|Sjølv om|Medan] du skundar deg, rekk du bussen.|v
Eg blei heime i går [fordi|sjølv om|dersom] eg var sjuk.|a
[Medan|Dersom|Slik at] far laga mat, dekte eg bordet i går.|t
Eg skreiv namnet mitt i boka, [slik at|sjølv om|til dømes] ho ikkje skulle bli borte.|a
# 2
Hytta er lita. [Dessutan|Likevel|Til dømes] manglar ho straum.|d
Han var trøytt, men [likevel|difor|til dømes] sprang han heile vegen.|m
[Etter at|Dersom|Slik at] vi hadde ete, gjekk vi ut i sola.|t
Broren min elskar fisk. Eg, [derimot|difor|til dømes], held meg til pasta.|m
[Trass i|På grunn av|Til dømes] stormen kom båten fram i tide.|m
[På grunn av|Trass i|Til dømes] stormen låg båten i hamn i tre dagar.|a
Du får låne boka [dersom|sjølv om|slik at] du lovar å ta vare på henne.|v
Vi kan spare straum på mange måtar. Vi kan [mellom anna|likevel|derimot] dusje kortare.|d`, Object.fromEntries(Object.entries(BIREG).map(([k, v]) => [k, [v[0], { v: "Den ene setningen er et **vilkår** for den andre.", m: "Setningene står i **motsetning** til hverandre.", t: "Setningene henger sammen i **tid**.", a: "Den ene setningen er **årsaken** til den andre.", d: "Den andre setningen gir et **eksempel** eller et **tillegg**.", s: "" }[k], "Les begge setningene. Hvordan henger de sammen?"]])));
const bimen = b => (r, n) => smaskin(r, n, BIMEN, { nn: true, velg: "Teksten er på nynorsk. Hvilket bindeord gir mening?", velgAlle: "Teksten er på nynorsk. Hvilket bindeord gir mening i hver setning?", hvilken: "I hvilken tekst passer bindeordet?", flere: "I hvilke tekster passer bindeordet?", finnFeil: "I én av tekstene passer ikke bindeordet. Hvilken?", sorter: "Hvilken sammenheng viser bindeordet?", bare: G5(b) });
const BIP = R(`hvis|dersom\nselv om|sjølv om\nsiden|sidan\nblant annet|mellom anna\nfor eksempel|til dømes\ndessuten|dessutan\ntil tross for|trass i\ni stedet for|i staden for\nfra|frå\nbare|berre\nsammen|saman\nuten|utan\nnemlig|nemleg\nfremdeles|framleis\nhver gang|kvar gong\netter hvert|etter kvart\nunntatt|unnateke`);
ferdighet({
  id: "s9-nynorsk-binding", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Bindeord på nynorsk", ikon: "og så", om: "Dersom, sjølv om, sidan og mellom anna.",
  forklar: () => [
    { t: "Bindeord og småord står i nesten hver setning. Et eneste *hvis* eller *selv om* avslører at teksten egentlig er tenkt på bokmål.", f: F.tabell([["Bokmål", "Nynorsk"], ["hvis", "dersom, viss, om"], ["selv om", "sjølv om"], ["siden", "sidan"], ["fremdeles", "framleis"]]) },
    { t: "Noen faste uttrykk er helt ulike.", f: linjer([[X("blant annet", "mellom anna")], [X("til tross for", "trass i")], [X("i stedet for", "i staden for")]], { s: 19 }) },
    { t: "Andre er **helt like**: *fordi, likevel, derimot, derfor, etter at, først, både … og*. Ikke lag nye former av dem!", f: F.brikker(["fordi", "likevel", "derimot"], { s: 22 }) },
    { t: "Som på bokmål må bindeordet passe til **meningen**. *Difor* viser en følge. *Likevel* viser en motsetning.", f: linjer([["Det regna.", ["Difor", "bla", "følge"], "vart vi heime."], ["Det regna.", ["Likevel", "oransje", "motsetning"], "gjekk vi ut."]], { p: 1 }) },
    { t: "**Vanlig feil:** å starte med *Hvis*. Skriv *Dersom* eller *Viss*, og husk komma etter leddsetningen.", f: setn([X("Hvis", "Dersom"), "du vil", K, "kan du bli med."]) }
  ],
  oppgave: (n, r) => graderV([[a => smaskin(a, 1, BIND9, { nn: true }), parTo("Finn parene: bokmål og nynorsk.", BIP, ["Bokmål", "Nynorsk"]), bimen(["velg"])], [a => smaskin(a, 2, BIND9, { nn: true, uten: ["sorter"] }), bimen(["velg", "sorter"])], [a => smaskin(a, 3, BIND9, { nn: true, uten: ["hvorfor"] }), bimen(["flere", "finnFeil", "tekst3"])], [a => smaskin(a, 4, BIND9, { nn: true, uten: ["sorter"] }), bimen(["flere", "sorter"])], [a => smaskin(a, 5, BIND9, { nn: true }), a => smaskin(a, 5, BIND9, { nn: true }), bimen(["tekst3", "finnFeil"])]])(n, r),
  rask: r => { const x = r.av(BIP); return { q: x[0], svar: x[1], feil: r.trekk(ulikt(BIP.map(y => y[1]), x[1]), 2) }; }
});

/* ---------- Rett hele tekster på nynorsk ---------- */
// «Tittel|tekst med [riktig|feil|kode]» der koden er v (verb), s (substantiv), p (pronomen), m (småord), a (adjektiv), o (ordvalg)
const TFEIL = { v: "Verb", s: "Substantiv", p: "Pronomen", m: "Småord", a: "Adjektiv", o: "Ordvalg" };
const tekb = t => medGrad(t, ([tit, tx], l) => { const st = [...tx.matchAll(/\[([^|\]]+)\|([^|\]]+)\|([a-z])\]/g)].map(m => [m[1], m[2], m[3]]); if (st.length < 6 || st.some(s => !TFEIL[s[2]])) throw new Error("Feil i teksten: " + l); return { tit, tx, st }; });
const tfLos = (x, i) => ({ t: "Slik skal det være:", f: F.tabell([["Ikke", "Men", "Hva slags feil"], ...i.map(j => [`{graa:${x.st[j][1]}}`, `{gronn:${x.st[j][0]}}`, TFEIL[x.st[j][2]]])]) });
const enord = x => x.st.map((s, i) => / /.test(s[1]) ? -1 : i).filter(i => i >= 0), tfig = (x, v) => bokser([[x.tit, medFeil(x.tx, v), "graa"]]);
const TEKM = {
  fyll: (r, n, l) => { const x = r.av(l), v = r.trekk(x.st.map((_, i) => i), [, 4, 5, 5, 6, 7][n]); let k = -1; return { type: "fyll", sp: `Velg de **nynorske** ordene.\n**${x.tit}**`, tekst: x.tx.replace(/\[([^|\]]+)\|([^|\]]+)\|[a-z]\]/g, (_, a, b) => v.includes(++k) ? `[${a}|${b}]` : a), hint: "Hvilket av ordene kunne stått i en bokmålstekst?", losning: tfLos(x, v.sort((a, b) => a - b)) }; },
  merk: (r, n, l) => { const x = r.av(l), v = r.trekk(enord(x), [, 1, 2, 3, 4, 5][n]).sort((a, b) => a - b); let k = -1; return { type: "merk", sp: `Teksten skal være på nynorsk, men ${v.length > 1 ? tallord(v.length) + " ord" : "ett ord"} er ikke det. Trykk på ${v.length > 1 ? "dem" : "det"}.\n**${x.tit}**`, tekst: x.tx.replace(/\[([^|\]]+)\|([^|\]]+)\|[a-z]\]/g, (_, a, b) => v.includes(++k) ? `[${b}]` : a), hint: n > 3 ? "Les tre ganger: Se først på verbene, så på substantivene og til slutt på småordene." : `Se særlig etter ${ulikt(v.map(i => TFEIL[x.st[i][2]].toLowerCase())).join(" og ")}.`, losning: tfLos(x, v) }; },
  bytt: (r, n, l) => { const x = r.av(l), i = r.av(enord(x)), s = x.st[i], e = x.st.filter(y => y[2] === s[2] && y[0].toLowerCase() !== s[0].toLowerCase()), f = r.trekk(ulikt((e.length > 1 ? e : x.st).map(y => y[0].toLowerCase()), s[0].toLowerCase(), s[1].toLowerCase()), 2); return V(`I teksten står det **${s[1]}**. Hva skal det stå på nynorsk?`, s[0], f.map(y => y.toLowerCase()), tfLos(x, [i]), { fig: tfig(x, [i]), hint: "Finn ordet i teksten. Hva betyr det?" }); },
  tell: (r, n, l) => { const x = r.av(l), a = r.hel(1, 4), v = r.trekk(x.st.map((_, i) => i), a).sort((p, q) => p - q); return { type: "tall", sp: "Hvor mange **steder** i teksten er det skrevet bokmål i stedet for nynorsk?", fig: tfig(x, v), svar: a, hint: "Det er mellom ett og fire steder. Les setning for setning.", losning: tfLos(x, v) }; },
  slag: (r, n, l) => { const g = r.trekk(Object.keys(TFEIL), 3), a = l.flatMap(x => x.st), ting = g.flatMap((k, i) => r.trekk([...new Map(a.filter(s => s[2] === k).map(s => [s[1].toLowerCase(), s])).values()], 2).map(s => [s, i])); return { type: "sorter", sp: "Dette er bokmål i en nynorsktekst. Hva slags **feil** er det?", kurver: g.map(k => TFEIL[k]), ting: ting.map(([s, i]) => [s[1].toLowerCase(), i]), hint: g.includes("o") ? "*Ordvalg* er ord som heter noe helt annet på nynorsk, som *muligheten* og *moglegheita*." : "Hva slags ord er det? Substantiv kan du sette *en, ei* eller *et* foran.", losning: { t: "Slik heter det på nynorsk:", f: F.tabell([["Bokmål", "Nynorsk", "Slag"], ...ting.map(([s]) => [s[1].toLowerCase(), `{gronn:${s[0].toLowerCase()}}`, TFEIL[s[2]]])]) } }; },
  rett: (r, n, l) => { const x = r.av(l), del = x.tx.split(/(?<=[.!?]) (?=[A-ZÆØÅ\[«–])/).filter(s => { const k = (s.match(/\[/g) || []).length; return k > 1 && k < 5 && hel(s).length < 110; }); if (!del.length) return TEKM.merk(r, n, l); const s = r.av(del), st = [...s.matchAll(/\[([^|\]]+)\|([^|\]]+)\|([a-z])\]/g)].map(m => [m[1], m[2], m[3]]), v = r.trekk(st.map((_, i) => i), Math.min(n > 4 ? 4 : 2, st.length)).sort((a, b) => a - b); return { type: "tekst", sp: `Rett setningen så alt blir nynorsk. ${stor(tallord(v.length))} steder er feil.`, start: medFeil(s, v), svar: hel(s), noye: true, hint: "Se etter bokmålsord og bokmålsendelser.", losning: tfLos({ st }, v) }; }
};
const TEKPLAN = [, ["bytt", "fyll", "merk"], ["fyll", "merk", "slag"], ["merk", "tell", "fyll", "slag"], ["merk", "tell", "rett"], ["merk", "rett", "tell"]];
const tekmaskin = (bank, bare) => (r, n) => TEKM[r.av((bare || TEKPLAN)[n])](r, n, paaGrad(bank, n, 8));
const TEKB9 = tekb(`
Den nye naboen|[Eg|Jeg|p] møtte den nye naboen i går. [Ho|Hun|p] [heiter|heter|v] Signe og er [frå|fra|m] Bodø. Familien [kjem|kommer|v] til å bu her i to år. Ho spurde om eg [visste|viste|v] kvar butikken var. No [veit|vet|v] eg at ho har to [brør|brødre|s]. Det er [berre|bare|m] éin ting eg [ikkje|ikke|m] fekk spurt om.
Middag for heile klassen|Vi skulle lage mat til heile klassen. Først kjøpte vi [grønsaker|grønnsaker|s] og ris. [Korleis|Hvordan|m] deler ein ein lauk utan å grine? Ingen [visste|viste|v] det. [Kvar|Hvor|m] var saltet? Til slutt fann Karim det i [lomma|lommen|s] si. Maten [vart|ble|v] god, og [lærarane|lærerne|s] ville ha meir. Eg trur [dei|de|p] var svoltne.
Ein tur på fjellet|Laurdag [gjekk|gikk|v] vi på tur. Vi [såg|så|v] to [elgar|elger|s] og ei ørn. Stien var bratt, og [steinane|steinene|s] var våte. [Ho|Hun|p] som gjekk fremst, sa at vi [ikkje|ikke|m] måtte skunde oss. På toppen åt vi [appelsinar|appelsiner|s]. Det er den [finaste|fineste|a] turen eg har vore på.
Kvifor eg spelar trommer|Folk spør ofte [kvifor|hvorfor|m] eg [spelar|spiller|v] trommer. Eg [veit|vet|v] det [ikkje|ikke|m] heilt sjølv. Kanskje er det lyden. Kanskje er det at hendene får [gjere|gjøre|v] [noko|noe|p] medan hovudet kviler. Naboen [seier|sier|v] at han har vent seg til bråket. Det trur [eg|jeg|p] så gjerne.
Biblioteket|Biblioteket er den beste staden i byen. Der er det stille og varmt. Ingen spør [kva|hva|p] du [gjer|gjør|v]. Dei [tilsette|ansatte|o] kjenner namnet mitt. [Dei|De|p] finn alltid [noko|noe|p] eg [ikkje|ikke|m] visste at eg ville lese. I går lånte eg tre [romanar|romaner|s] og to [teikneseriar|tegneserier|s].
Hunden som forsvann|Hunden vår [heiter|heter|v] Balder. Ein kveld kom han [ikkje|ikke|m] [heim|hjem|m]. Vi leita i fleire [timar|timer|s]. [Kvar|Hvor|m] kunne han vere? Til slutt høyrde vi ein lyd [frå|fra|m] garasjen. Der sat han og [fraus|frøs|v]. [Auga|Øynene|s] hans lyste i mørket. Eg har aldri [vore|vært|v] så glad.
# 2
Dagen utan straum|Straumen [forsvann|forsvant|v] klokka fem. Heile gata [vart|ble|v] mørk. Vi fann fram [lykter|løkter|s] og eit gammalt sjakkbrett. Mor las høgt [frå|fra|m] ei bok, og vi [sat|satt|v] tett [saman|sammen|m] i sofaen. [Etter kvart|Etter hvert|m] vart det kaldt. Likevel var det ein av dei beste [kveldane|kveldene|s] på lenge.
Sommarjobben|I sommar [arbeidde|arbeidet|v] eg i ein gardsbutikk. Det [vanskelegaste|vanskeligste|a] var å hugse alle [prisane|prisene|s]. [Kundane|Kundene|s] var [hyggelege|hyggelige|a], og [nokre|noen|p] kom kvar einaste dag. Eg har lært at jordbær [toler|tåler|v] lite. Til slutt fekk [eg|jeg|p] løn og ein pose gulrøter på kjøpet.
Ei uventa pakke|På trappa låg det ein pakke [utan|uten|m] namn. Eg visste [ikkje|ikke|m] [kven|hvem|p] som hadde sendt han. Inni låg det ei bok og eit kort. «Denne bør du lese før du [seier|sier|v] nei», stod det. Eg har spurt alle kusinene mine, men [dei|de|p] [berre|bare|m] ler. No har eg [lese|lest|v] halve boka.
Sykkelen som vart stolen|Sykkelen min vart [stolen|stjålet|v] på fredag. Han var [raud|rød|a] og heilt ny. Eg hadde låst han, men låsen var [broten|brutt|v]. Politiet [skreiv|skrev|v] ned alt eg sa. Dei meinte at [moglegheita|muligheten|o] for å finne han var lita. To [dagar|dager|s] etterpå ringde [nokon|noen|p] på døra. Der stod sykkelen!
# 3
Skulen i framtida|Korleis blir skulen om femti år? [Nokre|Noen|p] trur at [elevane|elevene|s] kjem til å vere [heime|hjemme|m]. Eg trur vi treng [kvarandre|hverandre|p] for å lære. Ei [undersøking|undersøkelse|o] frå skulen vår viser det same: [Dei|De|p] fleste ville sakne friminutta mest. [Moglegheitene|Mulighetene|o] blir fleire, men eg håpar [klasserommet|klasseværelset|s] består.
Det vanskelege valet|Eg måtte [velje|velge|v] mellom musikk og idrett. Det var eit [vanskeleg|vanskelig|a] val, for eg liker begge delar. [Rådgjevaren|Rådgiveren|s] sa at eg skulle høyre på meg [sjølv|selv|p]. Men [kva|hva|p] [gjer|gjør|v] du når du vil to ting samtidig? Eg valde musikk, og det har eg aldri [angra|angret|v] på. Fotballen har eg [framleis|fremdeles|m] på fritida.
Då snøen kom|I natt kom den første snøen. Han låg [kvit|hvit|a] og urørt over [hustaka|hustakene|s]. Barna sprang ut utan [vottar|votter|s], og hundane [vart|ble|v] heilt ville. Klokka åtte var vegen framleis sperra. Bussen [stod|sto|v] fast i bakken. [Nokre|Noen|p] kom ikkje på jobb i tide, men dei [smilte|smilet|v] likevel.
Eit brev til meg sjølv|Hei, du som er tjue år! Eg håpar at du [framleis|fremdeles|m] syng [kvar|hver|p] dag. Har du [slutta|sluttet|v] å bite negler? No er eg femten og lurer på alt. [Kjærleiken|Kjærligheten|o] verkar komplisert. Vennskap er det viktigaste eg har. [Sei|Si|v] til meg at det går bra. [Eg|Jeg|p] gler meg til å møte deg.
Bandøving|Vi øver kvar onsdag i kjellaren til bestefar. Trommene står ved sida av fryseboksen, og [gitarane|gitarene|s] heng på veggen. [Songaren|Sangeren|s] vår er alltid for sein. Då [spelar|spiller|v] vi [berre|bare|m] litt for oss sjølve. [Songane|Sangene|s] er [vanskelege|vanskelige|a], men vi har [laga|laget|v] dei sjølve. [Kven|Hvem|p] [veit|vet|v] kva det blir til?`);
ferdighet({
  id: "s9-nynorsk-rett", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Rett en nynorsktekst", ikon: "nn ✓", om: "Finn bokmålsordene som har sneket seg inn.",
  forklar: () => [
    { t: "Alle blander litt når de skriver sidemål. Det viktige er å **oppdage** det når du leser gjennom.", f: bokser([["Utkast", "{rod:Jeg} møtte naboen i går. Ho {rod:heter} Signe.", "rod"], ["Rettet", "{gronn:Eg} møtte naboen i går. Ho {gronn:heiter} Signe.", "gronn"]]) },
    { t: "Les teksten **tre ganger**, og se etter én ting om gangen. Da finner du mye mer enn når du ser etter alt på en gang.", f: bokser([["1. Verb", "kjem, gjer, veit, vart, spelar", "bla"], ["2. Substantiv", "timar, dagane, jentene, husa", "oransje"], ["3. Pronomen og småord", "eg, dei, noko, ikkje, berre, frå", "gronn"]]) },
    { t: "Sjekk til slutt **ordvalget**. Ord på *-het* og *-else* er som regel bokmål.", f: linjer([[X("muligheten", "moglegheita")], [X("undersøkelse", "undersøking")], [X("kjærligheten", "kjærleiken")]], { s: 19 }) },
    { t: "**Vanlig feil:** å stole på at det «ser rett ut». *Viste* og *visste* finnes begge på nynorsk, men betyr ulike ting. Les hele setningen.", f: setn(["Ingen", X("viste", "visste"), "kvar saltet var."]) }
  ],
  oppgave: (n, r) => tekmaskin(TEKB9)(r, n)
});

/* ---------- Skriv på nynorsk ---------- */
const NNSJ9 = ["Pronomena er nynorske: eg, ho, dei, dykk", "Verba har rett form: kjem, gjer, vart, skreiv", "Substantiva har rett ending: gutane, jentene, husa", "Bindeorda er nynorske: dersom, sjølv om, sidan", "Eg har unngått ord på -het og -else", "Eg har slått opp orda eg var usikker på"];
const NNFRI9 = R(`
Skriv ein **nyheitsartikkel** på **nynorsk** om noko som har skjedd på skulen (du kan dikte).|**Geit tok bussen til skulen**\\n\\nEi geit gjekk om bord i skulebussen på Haugen onsdag morgon. Ho vart med heilt til skuleporten.\\n\\n– Ho stod heilt roleg i midtgangen, seier Leila Nordli i 9A.\\n\\nSjåføren oppdaga den nye passasjeren først då ho byrja å ete på ein ryggsekk. Han stoppa bussen, men geita ville ikkje ut.\\n\\nRektor ringde til bonden, som kom og henta ho ein time seinare. Ingen vart skadde, men to matpakkar og ei mattebok er borte.\\n\\nBonden lovar å reparere gjerdet før helga.
**Drøft** på **nynorsk**: Bør mobilen vere forboden heile skuledagen?|Mange skular samlar inn mobilane om morgonen. Er det ein god idé?\\n\\nPå den eine sida blir det rolegare i timane. Vi snakkar meir saman i friminutta, og ingen treng vere redd for å bli filma. Det er eit sterkt argument.\\n\\nPå den andre sida er mobilen òg eit verktøy. Vi brukar han til å ta bilete, slå opp ord og gi beskjed heim. Dessutan må vi lære å styre oss sjølve.\\n\\nEg meiner at mobilen bør liggje i sekken, men at læraren kan seie frå når vi treng han.
Skriv ein **monolog** på **nynorsk**. Ein person prøver å overtyde seg sjølv om noko.|Eg er ikkje nervøs. Det er berre ein prøve. Eg har øvd i tre veker, og eg kan alt utanåt. Nesten alt.\\n\\nKva om eg gløymer namnet mitt? Nei, no tullar du. Ingen gløymer namnet sitt.\\n\\nPust inn. Pust ut. Dei andre ser rolege ut. Kanskje dei òg sit og ser på alle andre og tenkjer det same?\\n\\nDet er ein fin tanke. Tjue menneske som er redde på kvar sin stol, og som alle trur at dei er åleine.\\n\\nGreitt. No snur eg arket.
Skriv **same hendinga to gonger** på **nynorsk**, frå to ulike synsvinklar.|Guten på benken såg på meg heile tida. Eg gøymde meg bak boka og las den same linja fem gonger. Kva ville han? Hadde eg noko i andletet?\\n\\n*\\n\\nHo har den boka eg har leitt etter i to månader. Skal eg spørje? Ho ser sint ut. Eg kan ikkje berre gå bort og seie hei.\\n\\nEg prøver å lese tittelen ein gong til, berre for å vere sikker. Då lyfter ho boka endå høgare. Eg ser ned i asfalten og håpar at bussen kjem snart.
Skriv ein **reportasje** eller eit **intervju** på **nynorsk** med ein du kjenner (byt gjerne namn).|Klokka er halv seks. Byen søv, men på bakeriet er det fullt lys.\\n\\n– Eg har alltid vore morgonfugl, seier Josef og stryk mjøl av hendene.\\n\\nHan har baka brød i tjueto år. Han lærte faget av onkelen sin, som sa at deigen må få tid. Josef gløymde det berre éin gong. Då fekk han 200 brød som var harde som stein.\\n\\nKva er det beste med jobben?\\n\\n– Lukta når eg opnar omnen. Og den første kunden. Ho kjem klokka sju kvar einaste dag, i all slags vêr.
Skriv ei **forteljing** på **nynorsk** med eit **frampeik**. Noko lite i starten skal bli viktig til slutt.|– Ta med snora, sa bestemor.\\n\\nMina lo. Kva skulle dei med ei snor på bærtur? Ho la det i lomma for å vere snill.\\n\\nMyra låg stille og raud i sola. Molte etter molte. Dei gjekk lenger og lenger ut, og ingen såg på klokka.\\n\\nSå sokk den eine støvelen til bestemor. Ho drog, men myra heldt fast.\\n\\nMina kjende noko mjukt mot fingrane nede i lomma. Ho knytte snora rundt det næraste treet og gav den andre enden til bestemor.\\n\\n– Kva var det eg sa? smilte ho.
Skriv eit **lesarinnlegg** på **nynorsk** om noko du vil endre der du bur.|**Gi oss ein plass å vere**\\n\\nKvar fredag ser eg det same: ungdom som står under taket på bensinstasjonen fordi dei ikkje har nokon annan stad å gå.\\n\\nKommunen seier at det finst mange tilbod. Det er sant dersom du spelar fotball. Kva med alle oss andre?\\n\\nVi treng ikkje eit nytt bygg. Biblioteket står tomt kvar kveld. Lat dørene vere opne til klokka ti på fredagar, og lat oss ungdommar hjelpe til med vaktene. Det kostar lite, og det kan bety mykje.\\n\\nPolitikarar: Kom og sjå sjølve!
Skriv på **nynorsk** om **eit val** du eller ein annan har teke. Få med både kva som skjedde, og kva du tenkjer no.|I sjuande klasse slutta eg på handball. Alle vart overraska, for eg var ikkje dårleg.\\n\\nSanninga var at eg hadde vondt i magen før kvar kamp. Eg sa at kneet var problemet. Det var lettare å skulde på det.\\n\\nNo veit eg at eg kunne ha snakka med trenaren. Kanskje hadde vi funne ei løysing. Men eg angrar ikkje. Då eg fekk tid, byrja eg å teikne, og det gjer eg framleis kvar dag.\\n\\nAv og til må ein gi slepp på noko for å finne noko anna.
Skriv ein **fagtekst** på **nynorsk** der du forklarer korleis noko verkar.|**Kvifor flyt isen?**\\n\\nDei fleste stoff trekkjer seg saman når dei frys, men vatn er annleis. Når vatn blir til is, tek det større plass. Difor er isen lettare enn vatnet rundt og flyt på toppen.\\n\\nDette er viktig for livet i innsjøane. Dersom isen hadde sokke, ville sjøen ha frose frå botnen og opp. Då hadde ikkje fisken overlevd vinteren.\\n\\nDu kan prøve det sjølv: Fyll ei plastflaske heilt med vatn og legg ho i frysaren. Neste dag har flaska bula ut, fordi isen treng meir plass.`).map(x => ({ sp: x[0], eks: x[1].replace(/\\n/g, "\n") }));
const NNKRAV9 = [,
  [["Bruk orda **dersom** og **ikkje**.", "Eg har brukt dersom og ikkje"], ["Bruk minst tre av verba **kjem, gjer, seier, veit, er**.", "Eg har minst tre av verba"], ["Bruk orda **frå, noko** og **berre**.", "Eg har brukt frå, noko og berre"]],
  [["Bruk **sjølv om** og **sidan** minst éin gong kvar.", "Eg har brukt sjølv om og sidan"], ["Bruk minst to uregelrette substantiv i fleirtal, til dømes *menn, hender, bøker*.", "Eg har minst to uregelrette substantiv i fleirtal"], ["Bruk minst tre adjektiv, og eitt av dei på **-leg**.", "Eg har minst tre adjektiv og eitt på -leg"]],
  [["Bruk minst tre **sterke verb** i fortid, til dømes *vart, fann, skreiv*.", "Eg har minst tre sterke verb i fortid"], ["Bruk minst to av uttrykka **mellom anna, til dømes, trass i, i staden for**.", "Eg har brukt minst to av uttrykka"], ["Bruk minst eitt **partisipp som er bøygd**, til dømes *boka er skriven*.", "Eg har bøygd eit partisipp"]],
  [["Bruk minst to særnynorske ord som *skilnad, høve, løyndom* eller *framleis*.", "Eg har minst to særnynorske ord"], ["La minst to setningar byrje med ei **leddsetning**, og hugs komma.", "To setningar byrjar med ei leddsetning"], ["Skriv minst to **replikkar eller sitat**.", "Eg har minst to replikkar eller sitat"]],
  [["Unngå alle ord på **-het, -else** og **be-**. Finn nynorske ord i staden.", "Eg har ingen ord på -het, -else eller be-"], ["Bruk **verb** i staden for tunge substantiv: *undersøkje*, ikkje *føreta ei undersøking*.", "Eg har brukt verb i staden for tunge substantiv"], ["Bruk minst éin **metafor eller ei samanlikning** som passar på nynorsk.", "Eg har ein metafor eller ei samanlikning"]]];
ferdighet({
  id: "s9-nynorsk-skriv", fag: "skriving", trinn: 9, kap: "Nynorsk", navn: "Skriv på nynorsk", ikon: "nn", om: "Nyhet, drøfting, monolog og fortelling på sidemålet.", uprovd: true, lang: true, antall: 1, faa: 8,
  forklar: () => [
    { t: "På ungdomsskolen skal du kunne skrive **ulike sjangrer** på sidemålet. Sjangeren er den samme. Det er bare språket som skifter.", f: F.brikker(["nyhet", "drøfting", "monolog", "fortelling"], { s: 19 }) },
    { t: "**Tenk på nynorsk fra starten.** Skriver du først på bokmål og oversetter, blir teksten stiv. Skriv heller enklere setninger.", f: linjer([[X("Det ble foretatt en undersøkelse.", "Vi undersøkte det.")]], { s: 19 }) },
    { t: "Lag din egen **feilliste**. Hvilke tre ord blir oftest feil hos deg? Se etter dem først.", f: bokser([["Mi liste", "1. kommer → kjem\n2. hvis → dersom\n3. noen → nokon, nokre", "gul"]]) },
    { t: "**Vanlig feil:** å bruke bare korte, trygge ord. Våg å slå opp! Ett nytt ord i hver tekst gir deg et stort ordforråd på et år.", f: setn([["skilnad", "gronn"], ["løyndom", "bla"], ["framleis", "lilla"]]) }
  ],
  oppgave: (n, r) => frig(r, n, NNFRI9, NNKRAV9, NNSJ9)
});
}
