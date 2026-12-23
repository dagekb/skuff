/* Stjernereisen: skriving, 10. trinn: nynorsk. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-10.js. */
{
/* ---------- Hjelpere ---------- */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);            // én ting per linje
const R = t => L(t).map(x => x.split(/\|(?![^[\]]*\])/).map(y => y.trim()));       // én rad per linje, felt skilt med | (ikke inni [a|b])
const stor = s => s[0].toUpperCase() + s.slice(1);
const ulikt = (l, ...ikke) => [...new Set(l)].filter(x => !ikke.includes(x));
const V = (sp, svar, feil, losning, mer) => ({ type: "valg", sp, svar, feil, losning, ...mer });           // n andre fra samme liste som feilsvar
// Trekker n rader, likt fordelt på gruppene i kolonne k. Gir [rad, …]
const jevnt = (r, l, k, grupper, per) => grupper.flatMap(g => r.trekk(l.filter(x => x[k] === g), per));

// Andre former som også er lov (sideformer), godtas når eleven skriver selv. Ordet som *vises* som svar, er det første.
const former = t => Object.fromEntries(R(t).map(([a, b]) => [a, b.split("/")]));
const GODTA = {
  bm: former(`hjem|heim\nhjemme|heime\nglem|gløm\nglemte|glømte\nglemt|glømt\noverrasket|overraska\nbodd|budd\nbodde|budde\ntrodd|trudd\ntrodde|trudde\nhåndskrevne|handskrevne\nhvit|kvit\nhvitt|kvitt\nhvite|kvite\ngammel|gammal\ngammelt|gammalt\nhøy|høg\nlille|vesle\ntrøtt|trett\ntror|trur\nsynes|syns\novenfor|ovafor\nverken|hverken\nstekes|steikes\nmøblene|møbla\ntordnet|tordna\njobbet|jobba\nintervjuet|intervjua\nskolegård|skolegard\ndataspill|dataspell\nvennskapsbånd|vennskapsband\nregnbue|regnboge\nhvis|viss`),
  nn: former(`vere|vera\ngjere|gjera\nseie|seia\nauge|augo\nauga|augo\nvindauge|vindaugo\nvindauga|vindaugo\ntenkjer|tenker\nkvifor|korfor\nfrå|ifrå\nde|dokker\ndykkar|dokkar\nmoglegheiter|mogelegheiter\nvart|blei\ngonger|gongar\nkome|komme\nsteikjer|steiker\nsøstera|systera\nspela|spelt\ngammal|gamal\nsommar|sumar\nhenne|ho\nno|nå\nenno|ennå\nvi|me\nmedan|mens\nbyrje|byrja/begynne/begynna\ntreng|trenger\nblei|vart\nhjelpe|hjelpa\nnokre|nokon\nmogeleg|mogleg\nmogleg|mogeleg\ndykk|dokker\ndersom|om/viss\nviss|dersom/om\nogså|òg\nbilete|bilde\nbileta|bilda`)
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
// Fri skriving: bank med [oppgave, eksempel, minst antall ord, sjekkliste (nummer i lista eller egne punkter)]
const fri = (r, n, bank) => { const l = bank.filter(x => x.n === undefined || x.n <= n + 1), x = r.av(l); return { type: "fri", sp: x.sp, sjekk: x.sjekk, eksempel: x.eks, min: x.min || 40, start: x.start }; };

const EGET = /^(Maryam|Jonas|Ida)\b/, liten = s => EGET.test(s) ? s : s[0].toLowerCase() + s.slice(1);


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
// Trekker setninger, men aldri den samme setningen to ganger
const trekkU = (r, l, k) => { const ut = []; for (const x of r.bland(l)) if (ut.length < k && !ut.some(y => hel(y.s) === hel(x.s))) ut.push(x); return ut; };
const SM = {
  velg: (r, n, l, o) => { const x = r.av(l); return { type: "fyll", sp: o.velg, tekst: x.s, hint: x.hint || o.hint, losning: sLos(x) }; },
  hvilken: (r, n, l, o) => { const x = r.av(l), f = galeOrd(x.s).map(y => medOrd(x.s, y)), mer = f.length > 1 ? [] : r.trekk(l.filter(y => y !== x && y.s !== x.s), 2).map(y => galt(r, y)); return V(o.hvilken, hel(x.s), ulikt([...f, ...mer], hel(x.s)).slice(0, 3), sLos(x), { hint: o.hint || x.hint }); },
  flere: (r, n, l, o) => { const a = n > 3 ? r.hel(1, 3) : 2, m = trekkU(r, l, n > 3 ? 5 : 4); return { type: "flervalg", sp: o.flere, riktige: m.slice(0, a).map(x => hel(x.s)), feil: m.slice(a).map(x => galt(r, x)), hint: o.hint || "Ta én setning om gangen, og finn regelen som gjelder.", losning: m.slice(a).map(x => sLos(x, true)) }; },
  finnFeil: (r, n, l, o) => { const m = trekkU(r, l, 4), x = m[0]; return V(o.finnFeil, galt(r, x), m.slice(1).map(y => hel(y.s)), sLos(x), { hint: o.hint || "Tre av setningene er riktige. Les dem én for én." }); },
  hvorfor: (r, n, l, o) => { const k = ulikt(l.map(x => x.kort)); if (k.length < 3) return SM.finnFeil(r, n, l, o); const x = r.av(l); return V(`Hvorfor skal det stå **${rettOrd(x.s)}** her?\n*${hel(x.s)}*`, x.kort, r.trekk(ulikt(k, x.kort), 3), sLos(x), { hint: o.hint || "Prøv å si regelen med dine egne ord først." }); },
  sorter: (r, n, l0, o) => { const l = l0.filter(x => !x.flereR), k = r.trekk(ulikt(l.map(x => x.k)).filter(q => l.filter(x => x.k === q).length > 1), n > 3 ? 3 : 2); if (k.length < 2) return SM.hvilken(r, n, l0, o); const m = k.flatMap(q => trekkU(r, l.filter(x => x.k === q), 2)); return { type: "sorter", sp: o.sorter, kurver: k.map(q => l.find(x => x.k === q).kort), ting: m.map(x => [hel(x.s), k.indexOf(x.k)]), hint: o.hint || "Finn ordet regelen handler om i hver setning.", losning: m.map(x => sLos(x, true)) }; },
  skriv: (r, n, l, o) => { const x = r.av(l.filter(y => y.ord)); return { type: "tekst", sp: `${o.skriv}\n*${medOrd(x.s, "___")}*\n(${x.ord})`, svar: rettOrd(x.s), haand: false, hint: x.hint || o.hint, losning: sLos(x) }; },
  rett: (r, n, l, o) => { const x = r.av(l); return { type: "tekst", sp: o.rett, start: galt(r, x), svar: hel(x.s), noye: true, hint: x.hint || o.hint, losning: sLos(x) }; },
  rett2: (r, n, l, o) => { const m = trekkU(r, l.filter(x => x.s.length < 75), 2); return { type: "tekst", sp: o.rett2, start: m.map(x => galt(r, x)).join(" "), svar: m.map(x => hel(x.s)).join(" "), noye: true, hint: o.hint || "Rett én setning om gangen.", losning: m.map(x => sLos(x, true)) }; },
  merk: (r, n, l, o) => { const q = l.filter(x => /^[A-Za-zÆØÅæøåé0-9-]+$/.test(galeOrd(x.s)[0]) && !/^-|-$/.test(galeOrd(x.s)[0])); if (q.length < 6) return SM.finnFeil(r, n, l, o); const a = n > 4 ? 2 : 1, m = r.trekk(q, n > 4 ? 4 : 3); return { type: "merk", sp: a > 1 ? o.merk2 : o.merk, tekst: r.bland(m.map((x, i) => i < a ? medOrd(x.s, `[${galeOrd(x.s)[0]}]`) : hel(x.s))).join(" "), hint: o.hint || "Les sakte, ett ord om gangen.", losning: m.slice(0, a).map(x => sLos(x, true)) }; },
  tekst3: (r, n, l, o) => { const m = trekkU(r, l, 3); return { type: "fyll", sp: o.velgAlle, tekst: m.map(x => x.s).join("\n"), hint: o.hint || "Ta én setning om gangen.", losning: m.map(x => sLos(x, true)) }; },
  antall: (r, n, l, o) => { const m = trekkU(r, l, 5), a = r.hel(1, 4), s = r.bland(m.map((x, i) => ({ x, ok: i < a, t: i < a ? hel(x.s) : galt(r, x) }))); return { type: "tall", sp: o.antall, fig: F.tabell(s.map((y, i) => [`${i + 1}`, y.t]), { topp: false }), svar: a, hint: "Gå gjennom setningene én for én.", losning: [{ t: `${a === 1 ? "Én setning er" : tallord(a)[0].toUpperCase() + tallord(a).slice(1) + " setninger er"} helt riktig${a === 1 ? "" : "e"}. Her er de som må rettes:` }, ...s.filter(y => !y.ok).map(y => sLos(y.x, true))] }; },
  par: (r, n, l, o) => { const m = []; r.bland(l.filter(y => y.ord && !/^å /.test(y.ord) && !(o.ikkePar || []).includes(rettOrd(y.s)) && y.ord !== rettOrd(y.s))).forEach(y => { if (m.length < 4 && !m.some(z => z.ord === y.ord || rettOrd(z.s) === rettOrd(y.s))) m.push(y); }); return m.length < 3 ? SM.velg(r, n, l, o) : { type: "par", sp: o.par, par: m.map(x => [x.ord, lav(x)]), hint: "Begynn med dem du er sikker på.", losning: { t: "Slik hører de sammen:", f: F.tabell(m.map(x => [x.ord, `{gronn:${lav(x)}}`]), { topp: false }) } }; }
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
/* ---------- Mønstrene i de sterke verbene ---------- */
const STN = ["i – ei – i", "y – au – o", "i – a – u", "e – a – o", "e/i – a/å – e", "ny vokal i presens"], STV = {
  // klasse | bokmål | infinitiv | presens | preteritum | perfektum | gal presens | gal preteritum | gal perfektum
  bank: medGrad(`
0|skrive|skrive|skriv|skreiv|skrive|skriver|skrev|skrevet|ho|eit brev
0|bite|bite|bit|beit|bite|biter|bet|bitt|hunden|i beinet
0|gripe|gripe|grip|greip|gripe|griper|grep|grepet|ho|sjansen
0|drive|drive|driv|dreiv|drive|driver|drev|drevet|han|ein butikk
1|bryte|bryte|bryt|braut|brote|bryter|brøt|brutt|ho|avtalen
1|fly|flyge|flyg/flyr|flaug|floge|flyger|fløy|fløyet|fuglen|sørover
1|skyte|skyte|skyt|skaut|skote|skyter|skjøt|skutt|ho|på mål
1|krype|krype|kryp|kraup|krope|kryper|krøp|krøpet|katten|under bordet
2|drikke|drikke|drikk|drakk|drukke|drikker|drikte|drukket|ho|vatn
2|finne|finne|finn|fann|funne|finner|fant|funnet|ho|nøkkelen
2|springe|springe|spring|sprang|sprunge|springer|springte|sprunget|ho|til bussen
2|vinne|vinne|vinn|vann|vunne|vinner|vant|vunnet|laget|kampen
3|bære|bere|ber|bar|bore|bærer|bærte|båret|ho|sekken
3|stjele|stele|stel|stal|stole|stjeler|stjal|stjålet|tjuven|sykkelen
3|skjære|skjere|skjer|skar|skore|skjærer|skjerte|skåret|han|brødet
4|lese|lese|les|las|lese|leser|leste|lest|ho|avisa
4|spise|ete|et|åt|ete|eter|spiste|spist|ho|frukost
4|sitte|sitje|sit|sat|sete|sitter|satt|sittet|ho|ved vindauget
4|ligge|liggje|ligg|låg|lege|ligger|lå|ligget|han|i senga
# 2
0|rive|rive|riv|reiv|rive|river|rev|revet|dei|huset
0|stige|stige|stig|steig|stige|stiger|steg|steget|vatnet|sakte
0|slite|slite|slit|sleit|slite|sliter|slet|slitt|han|med leksene
1|lyve|lyge|lyg|laug|loge|lyver|løy|løyet|han|om alderen
1|stryke|stryke|stryk|strauk|stroke|stryker|strøk|strøket|ho|skjorta
2|stikke|stikke|stikk|stakk|stukke|stikker|stikte|stukket|vepsen|hunden
2|binde|binde|bind|batt|bunde|binder|bandt|bundet|ho|ein krans
4|drepe|drepe|drep|drap|drepe|dreper|drepte|drept|katten|ei mus
5|holde|halde|held|heldt|halde|holder|holdt|holdt|ho|ein tale
5|sove|sove|søv|sov|sove|sover|sovte|sovet|ho|lenge
5|komme|kome|kjem|kom|kome/komme|kommer|kommet|kommet|ho|for seint
# 3
0|skinne|skine|skin|skein|skine|skinner|skinte|skint|sola|heile dagen
0|svikte|svike|svik|sveik|svike|sviker|svek|sveket|han|venen sin
1|ryke|ryke|ryk|rauk|roke|ryker|røk|røket|tauet|på midten
5|gråte|gråte|græt|gret|gråte|gråter|gråt|grått|barnet|høgt
5|fare (reise)|fare|fer|for/fór|fare|farer|farte|fart|ho|til Bergen
5|grave|grave|grev|grov|grave|graver|gravde|gravd|hunden|i hagen`, ([k, bm, inf, a, b, c, g1, g2, g3, hv, hva]) => ({ k: +k, hv, hva, bm: "å " + bm, ord: "å " + inf, f: [a, b, c].map(y => y.split("/")), g: [g1, g2, g3] })),
  kol: ["presens", "preteritum", "presens perfektum"], N: STN, spor: () => [0, 1, 2], hint: "Hvilket mønster følger verbet? Prøv med *no*, *i går* og *har*.",
  sp: [x => `No ___ ${x.hv} ${x.hva}.`, x => `I går ___ ${x.hv} ${x.hva}.`, x => `${stor(x.hv)} har ___ ${x.hva}.`],
  regel: x => x.k > 4 ? `*${stor(x.ord.slice(2))}* får **ny vokal i presens**: *${x.f.map(y => y[0]).join(" – ")}*. Slike verb må du lære.` : `*${stor(x.ord.slice(2))}* følger mønsteret **${STN[x.k]}**: *${x.ord.slice(2)} – ${x.f.map(y => y[0]).join(" – ")}*. Presens har **ingen endelse**.`,
  falsk: (x, i) => [x.g[i], x.f[(i + 1) % 3][0], i ? "" : x.f[2][0], i === 1 ? x.f[2][0] : "", i === 2 ? x.f[0][0] : ""],
  sort: "Hvilket mønster følger verbet på nynorsk?", sorthint: "Si verbet i nåtid, i fortid og med *har*."
};
const STR = { p: ["Presens uten endelse", "Sterke verb har **ingen endelse** i presens: *ho skriv, han les*. Noen får ny vokal: *ho held, han søv*.", "Er det nåtid? Da er formen kort."], t: ["Preteritum uten endelse", "Sterke verb skifter vokal i **preteritum** og får ingen endelse: *skreiv, braut, drakk*.", "Hvilket mønster følger verbet?"], h: ["Perfektum på -e", "Etter **har** ender sterke verb på **-e** på nynorsk: *har skrive, har brote, har drukke*.", "Hva slags form står etter *har* og *hadde*?"], s: ["Partisipp retter seg etter subjektet", "Etter *er* og *blir* bøyes partisippet av sterke verb: *døra er broten opp, vindauget er brote, breva er skrivne*.", "Er subjektet *ein/ei*, *eit* eller flere?"] };
const STS = sbank(`
Kvar kveld [les|leser|lesar] ho ei halv bok.|p|leser
Han [skriv|skriver|skrivar] med venstre hand.|p|skriver
Kaffien er varm, så eg [drikk|drikker|drikkar] sakte.|p|drikker
Dei [fann|fant|finte] nøkkelen under matta.|t|fant
I fjor [skreiv|skrev|skrivde] vi avis saman.|t|skrev
Hunden [beit|bet|bitte] i ballen.|t|bet
Eg har [skrive|skrevet|skrivi] tre dikt.|h|skrevet
Kven har [drukke|drukket|drikki] opp mjølka?|h|drukket
Dei har [funne|funnet|finni] ein ny veg.|h|funnet
Ho [sit|sitter|sitjar] ved vindauget.|p|sitter
Nokon har [stole|stjålet|stjele] skiltet.|h|stjålet
Fuglen [flaug|fløy|flygde] over taket.|t|fløy
# 2
Isen [braut|brøt|brytte] saman i mars.|t|brøt
Katten [kraup|krøp|krypte] under senga.|t|krøp
Ho har [bore|båret|berd] sekken heile dagen.|h|båret
Babyen [søv|sover|sovar] no.|p|sover
Vi [åt|spiste|etet] middag i hagen.|t|spiste
Boka har [lege|ligget|liggja] her sidan i går.|h|ligget
Eg [held|holder|haldar] deg i handa.|p|holder
Dei har [sete|sittet|sitta] der i ein time.|h|sittet
Spelaren [skaut|skjøt|skytte] ballen over mål.|t|skjøt
Han [laug|løy|lygde] om karakteren.|t|løy
# 3
Brevet er [skrive|skriven|skrevet] for hand.|s||*Brev* er intetkjønn: *brevet er skrive*.
Sykkelen vart [stolen|stole|stjålet] i natt.|s||*Sykkel* er hankjønn: *sykkelen vart stolen*.
Vindauga er [brotne|brote|brutt] på to stader.|s||*Vindauga* er flertall: *vindauga er brotne*.
Barnet [græt|gråter|gråtar] når lyset blir sløkt.|p|gråter
Sola [skein|skinte|skjein] heile helga.|t|skinte
Tauet [rauk|røk|rykte] då stormen kom.|t|røk
Vi har [grave|gravd|gravi] ut kjellaren sjølve.|h|gravd
Skoa er [slitne|slite|slitt], men gode.|s||*Skoa* er flertall: *skoa er slitne*.
Songen vart [sungen|sunge|sunget] av eit kor.|s||*Song* er hankjønn: *songen vart sungen*.
Ho har [stroke|strøket|styrka] alle skjortene.|h|strøket`, STR);
ferdighet({
  id: "s10-nynorsk-sterke", fag: "skriving", trinn: 10, kap: "Nynorsk", navn: "Mønstrene i sterke verb", ikon: "i ei i", om: "Bit, beit, bite og fem mønstre til.",
  forklar: () => [
    { t: "Sterke verb ser kaotiske ut, men de følger **mønstre**. Kan du ett verb i gruppa, kan du som regel resten.", f: F.tabell([["Mønster", "Eksempel"], ["i – ei – i", "bite – {gronn:beit} – bite"], ["y – au – o", "bryte – {gronn:braut} – brote"], ["i – a – u", "drikke – {gronn:drakk} – drukke"], ["e – a – o", "bere – {gronn:bar} – bore"], ["e/i – a/å – e", "lese – {gronn:las} – lese"]]) },
    { t: "**Presens** har ingen endelse. Den vanligste feilen er å skrive *-er*. (Korte verb som *gå, sjå* og *få* får likevel *-r*: *går, ser, får*.)", f: linjer([["Ho", X("skriver", "skriv")], ["Han", X("drikker", "drikk")], ["Dei", X("leser", "les")]], { s: 20 }) },
    { t: "Noen verb får **ny vokal i presens**. De er få, men du bruker dem hele tida.", f: F.tabell([["Infinitiv", "Presens"], ["halde", "{rod:held}"], ["sove", "{rod:søv}"], ["kome", "{rod:kjem}"], ["gråte", "{rod:græt}"]]) },
    { t: "Etter **har** ender verbet på **-e**: *har skrive, har brote*. Bokmålsendelsen *-et* finnes ikke her.", f: linjer([["Eg har", X("skrevet", "skrive")], ["Eg har", X("funnet", "funne")]], { s: 20 }) },
    { t: "Etter **er** og **blir/vart** retter partisippet seg etter subjektet.", f: linjer([["Sykkelen vart", ["stolen", "bla", "hankjønn"]], ["Brevet er", ["skrive", "gronn", "intetkjønn"]], ["Vindauga er", ["brotne", "lilla", "flertall"]]], { p: 1, s: 18 }) }
  ],
  oppgave: (n, r) => graderV([[tabmaskin(STV, G5(["valg", "valg", "sorter"])), a => smaskin(a, 1, STS, { nn: true })], [tabmaskin(STV, G5(["valg", "sorter", "rekke", "par"])), a => smaskin(a, 2, STS, { nn: true })], [tabmaskin(STV, G5(["sorter", "feilrute", "skriv", "flere"])), a => smaskin(a, 3, STS, { nn: true })], [tabmaskin(STV, G5(["skriv", "flere", "feilrute"])), a => smaskin(a, 4, STS, { nn: true })], [tabmaskin(STV, G5(["skriv", "skriv", "flere"])), a => smaskin(a, 5, STS, { nn: true }), a => smaskin(a, 5, STS, { nn: true })]])(n, r),
  rask: r => { const x = r.av(STV.bank), i = r.hel(0, 2); return { q: `${["No", "I går", "Ho har"][i]} (${x.ord.slice(2)})`, svar: x.f[i][0], feil: r.trekk(gale(STV, x, i), 2) }; }
});

/* ---------- Ord som retter seg etter substantivet ---------- */
const DETV = {
  bank: medGrad(`
0|min|min|mi|mitt|mine|
0|sin|sin|si|sitt|sine|
0|vår|vår|vår|vårt|våre|
1|noen|nokon|noka/nokon|noko|nokre/nokon|
1|annen|annan|anna|anna|andre|
2|denne|denne|denne|dette|desse|
2|liten|liten|lita|lite|små|
# 2
1|egen|eigen|eiga|eige|eigne|
0|din|din|di|ditt|dine|
2|all|all|all|alt|alle|`, ([k, bm, a, b, c, d]) => ({ k: +k, bm, ord: a, f: [a, b, c, d].map(y => y.split("/")) })),
  kol: ["hankjønn", "hunkjønn", "intetkjønn", "flertall"], N: ["Eier", "Mengde eller valg", "Peker eller beskriver"], spor: x => x.ord === "all" ? [2, 3] : x.ord === "annan" ? [1, 2, 3] : [0, 1, 2, 3], hint: "Er substantivet *ein*, *ei*, *eit* eller flertall?",
  sp: [0, 1, 2, 3].map(i => x => ({ min: "Dette er @ ___.", din: "Er dette @ ___?", sin: "Ho leitar etter @ ___.", "vår": "Dette er @ ___.", nokon: ["Er det ___ bil her?", "Er det ___ bok her?", "Har vi ___ mjøl?", "Eg ser ___ bilar."][i], annan: "Eg ser # ___ %.", eigen: "Han vil ha # ___ %.", liten: "Eg ser # ___ %.", denne: "Eg likar ___ @.", all: i === 2 ? "Vi har gjort ___ arbeidet." : "Eg såg ___ @." }[x.ord]).replace("@", ["bilen", "boka", "huset", "bilane"][i]).replace("#", ["ein", "ei", "eit", "to"][i]).replace("%", ["bil", "bok", "hus", "bilar"][i])),
  regel: x => `*${stor(x.ord)}* retter seg etter substantivet: *${x.f.map(y => y[0]).join(" – ")}*.`,
  falsk: (x, i) => x.ord === "nokon" ? [["noen", "nokre"], ["noen", "nokre"], ["noe", "nokre", "nokon"], ["noen", "noka"]][i] : [{ annan: ["annen", "annen", "annet", ""], eigen: ["egen", "egen", "eget", "egne"], denne: ["", "", "", "disse"] }[x.ord]?.[i], ...[0, 1, 2, 3].map(k => x.f[k][0])].filter(Boolean),
  sort: "Hva slags småord er dette?", sorthint: "Sier det hvem som *eier*, *hvor mye*, eller *hvilken*?"
};
const DETR = { e: ["Eier: min, mi, mitt, mine", "Eiendomsordet retter seg etter det som blir **eid**: *bilen min, boka mi, huset mitt, bøkene mine*.", "Hvilket kjønn har det som blir eid?"], n: ["nokon, noko, nokre", "**Nokon** er en person eller hankjønn, **noko** er en ting eller intetkjønn, og **nokre** er flere (*nokon* er også lov i flertall).", "Handler det om *én*, *noe* eller *flere*?"], k: ["kvar og kvart", "**Kvar** brukes med hankjønn og hunkjønn, **kvart** med intetkjønn: *kvar dag, kvart år*.", "Heter det *ein*, *ei* eller *eit*?"], a: ["annan, anna, andre", "*Ein annan dag, ei anna bok, eit anna hus, to andre bilar*.", "Er substantivet *ein*, *ei*, *eit* eller flertall?"], l: ["liten, lita, lite, små", "*Ein liten hund, ei lita bok, eit lite hus, to små hundar*. I bestemt form: *den vesle* eller *den litle*.", "Er substantivet *ein*, *ei*, *eit* eller flertall?"], d: ["denne, dette, desse", "*Denne* med hankjønn og hunkjønn, *dette* med intetkjønn og **desse** i flertall.", "Er det flere? Da slutter ordet på *-e*."], g: ["eigen, eiga, eige, eigne", "*Ein eigen nøkkel, ei eiga hylle, eit eige rom, eigne reglar*.", "Er substantivet *ein*, *ei*, *eit* eller flertall?"] };
const DETS = sbank(`
Eg har mista jakka [mi|min|mitt].|e
Kvar er rommet [ditt|din|di]?|e
Dei måla huset [sitt|sin|si] raudt.|e
Er det [nokon|noen] heime?|n|noen
Eg har [noko|noe|nokre] å fortelje.|n|noe
Vi trenar [kvar|hver|kvart] tysdag.|k|hver
Dei møtest [kvart|hvert|kvar] år.|k|hvert
Eg vil ha ei [anna|annen|annan] bok.|a|annen
[Desse|Disse|Dette] skoa er mine.|d|disse
Ho har ein [liten|lite|lita] hund.|l|liten
Vi kjøpte ei [lita|liten|lite] hytte.|l|lita
Han har [eige|eget|eigen] rom.|g|eget
# 2
Læraren roste gruppa [vår|vårt|våre].|e|vår
Dei har ikkje [nokre|noen|noka] planar for helga.|n|noen
[Kvart|Hvert|Kvar] barn får ei bok.|k|hvert
Det må finnast ein [annan|annen|anna] utveg.|a|annen
Det er eit [anna|annet|annan] spørsmål.|a|annet
Ho las [dette|denne|desse] diktet høgt.|d|dette
Alle treng ei [eiga|egen|eigen] meining.|g|egen
Klassen har [eigne|egne|eige] reglar.|g|egne
Han tok med hunden [sin|si|sitt] på skulen.|e|sin
To [små|litne|lite] jenter song.|l|små
# 3
Ho gløymde nøklane [sine|sin|deires].|e|sine
Eg har ikkje sett [nokon|noen] av dei før.|n|noen
Kvar elev får sin [eigen|egen|eige] plass.|g|egen
Vi har [ingen|inga|inkje] pengar att.|n|ingen|*Ingen* brukes med hankjønn og flertall: *ingen pengar*.
Det er [inga|intet|inkje] skam å snu.|n||*Skam* er hunkjønn: *inga skam*. (*Ingen skam* er også lov.)
Barna fekk [kvar|hver|kvart] sin bolle.|k||*Bolle* er hankjønn: *kvar sin bolle*, men *kvart sitt eple*.
[Dette|Denne|Desse] biletet er teke her.|d|dette
Eg likte den [andre|annan|anna] filmen betre.|a|andre`, DETR);
ferdighet({
  id: "s10-nynorsk-smaaord", fag: "skriving", trinn: 10, kap: "Nynorsk", navn: "Småord som bøyes", ikon: "noko", om: "Mi, nokon, kvart, anna, desse og eige.",
  forklar: () => [
    { t: "Mange småord **retter seg etter substantivet**. Derfor må du først vite om ordet er *ein*, *ei* eller *eit*.", f: linjer([["bilen", ["min", "bla", "ein bil"]], ["boka", ["mi", "rod", "ei bok"]], ["huset", ["mitt", "gronn", "eit hus"]], ["bøkene", ["mine", "lilla", "fleire"]]], { p: .7, s: 19 }) },
    { t: "**Nokon** er én, **noko** er en ting eller noe du ikke kan telle, og **nokre** er flere.", f: F.tabell([["Bokmål", "Nynorsk"], ["Er noen hjemme?", "Er {bla:nokon} heime?"], ["Jeg så noe.", "Eg såg {gronn:noko}."], ["Noen biler sto der.", "{lilla:Nokre} bilar stod der."]]) },
    { t: "**Kvar** og **kvart** følger kjønnet: *kvar dag* (ein dag), men *kvart år* (eit år).", f: linjer([[["kvar", "bla"], "dag, veke, gong"], [["kvart", "gronn"], "år, barn, sekund"]], { p: .8, s: 19 }) },
    { t: "Slik bøyer du noen av de vanligste.", f: F.tabell([["ein", "ei", "eit", "fleire"], ["annan", "anna", "anna", "andre"], ["eigen", "eiga", "eige", "eigne"], ["liten", "lita", "lite", "små"], ["denne", "denne", "dette", "desse"]]) },
    { t: "**Vanlig feil:** å bruke hankjønnsformen til alt. *Boka min* høres kanskje riktig ut på bokmål, men på nynorsk må det være *boka mi*.", f: linjer([["boka", X("min", "mi")], ["ei", X("annan", "anna"), "bok"]], { s: 20 }) }
  ],
  oppgave: (n, r) => graderV([[tabmaskin(DETV, G5(["valg"])), a => smaskin(a, 1, DETS, { nn: true, ikkePar: ["anna"], uten: ["hvorfor"] })], [tabmaskin(DETV, G5(["valg", "par", "rekke"])), a => smaskin(a, 2, DETS, { nn: true, ikkePar: ["anna"], uten: ["hvorfor"] })], [tabmaskin(DETV, G5(["skriv", "feilrute", "rekke"])), a => smaskin(a, 3, DETS, { nn: true, ikkePar: ["anna"], uten: ["hvorfor"] })], [tabmaskin(DETV, G5(["skriv", "flere"])), a => smaskin(a, 4, DETS, { nn: true, ikkePar: ["anna"], uten: ["hvorfor"] }), a => smaskin(a, 4, DETS, { nn: true, ikkePar: ["anna"], uten: ["hvorfor"] })], [a => smaskin(a, 5, DETS, { nn: true, ikkePar: ["anna"], uten: ["hvorfor"] })]])(n, r),
  rask: r => { const x = r.av(DETS.filter(y => y.s.length < 45)); return { q: medOrd(x.s, "…"), svar: rettOrd(x.s), feil: galeOrd(x.s) }; }
});

/* ---------- Valgfrie former ---------- */
const VFN = ["Begge er nynorsk", "Bare den første er nynorsk"], VFB = gbank(`
skule / skole|0|Du kan velge *skule* eller *skole*.
ikkje / ikke|1|*Ikke* er bokmål.
vere / vera|0|Infinitiv kan ha **-e** eller **-a**.
eg / jeg|1|*Jeg* er bokmål.
sommar / sumar|0|Begge formene står i ordboka.
noko / noe|1|*Noe* er bokmål.
først / fyrst|0|Begge formene står i ordboka.
frå / fra|1|*Fra* er bokmål.
venn / ven|0|Begge formene står i ordboka.
korleis / hvordan|1|*Hvordan* er bokmål.
blir / vert|0|*Bli* og *verte* betyr det samme. (*Vart* og *blei* er begge preteritum.)
heim / hjem|1|*Hjem* er bokmål.
# 2
gutar / gutter|1|Hankjønnsord får som regel **-ar** på nynorsk.
komme / kome|0|Begge formene står i ordboka.
kasta / kastet|1|A-verb har **-a** på nynorsk.
stove / stue|0|Begge formene står i ordboka.
hennar / hennes|1|*Hennes* er bokmål.
no / nå|0|Begge er riktige på nynorsk. (På bokmål heter det bare *nå*.)
skjønne / skjøne|0|Begge formene står i ordboka.
kva / hva|1|*Hva* er bokmål.
kor / kvar (om sted)|0|*Kor er du?* og *Kvar er du?* er begge riktige.
sjølv / selv|1|*Selv* er bokmål.
elvar / elver|0|Noen hunkjønnsord kan ha både **-ar** og **-er**.
jentene / jentane|1|Hunkjønnsord som slutter på *-e*, får **-ene**.
# 3
følgje / følge|0|Verb med *gj* og *kj* kan ofte skrives uten *j*.
moglegheit / mulighet|1|*Mulighet* er bokmål.
tenkje / tenke|0|Verb med *gj* og *kj* kan ofte skrives uten *j*.
framleis / fremdeles|1|*Fremdeles* er bokmål.
me / vi|0|Begge betyr *vi*. Velg én.
søknader / søknadar|0|Ord på *-nad* kan ha både *-er* og *-ar*.
`);
const vfb = b => (r, n) => { const o = gmaskin(r, n, VFB, VFN, { sp: t => `Er begge ordene riktig **nynorsk**?\n**${t}**`, en: ["begge er nynorsk", "bare den første er nynorsk"], sort: "Kan du velge fritt på nynorsk?", hint: "Er det ene ordet bokmål, eller står begge i nynorskordboka?", bare: G5(b) }); o.sp = o.sp.replace("Velg alle som er **", "Velg alle parene der **").replace(/^Hva er \*\*(.*)\*\*\?$/, "I hvilket par stemmer det at **$1**?"); if (o.hvis) for (const k in o.hvis) o.hvis[k] = o.hvis[k].replace("Dette er **", "Her stemmer det at **"); return o; };
// Infinitiver i setninger. {ord} = verb der både -e og -a er lov. Korte verb som gå og sjå er like i begge.
const INFB = medGrad(`
Vi vil både {lese} og {skrive} meir.
Ho liker å {danse} og {synge}.
Dei skal {spele} kort og {drikke} te.
Eg prøver å {vente} og {høyre} etter.
Han kan {teikne} og {måle}.
Du må {spørje} før du kan {bruke} sykkelen.
Vi skal {ete} først og {snakke} etterpå.
Dei vil {leike} ute og {byggje} hytte.
# 3
Eg skal gå på butikken, {kjøpe} brød og {kome} rett heim.
Ho vil sjå filmen og {skrive} om han etterpå.
Det er lov å {feile}, men du må {prøve} på nytt.
Vi skal få {velje} bok sjølve og {lese} ho i fred.
Han lovde å {hjelpe} oss og ta med verktøy.
Dei ville {springe} heim, men måtte stå og {vente}.
Eg skal {sitje} her og {tenkje} til du er ferdig.
Å {finne} vegen er lett, men å {hugse} han er verre.`, ([s]) => ({ s, v: [...s.matchAll(/\{([^}]+)\}/g)].map(m => m[1]) }));
const ia = w => w.replace(/e$/, "a"), infS = (x, f) => { let k = -1; return x.s.replace(/\{([^}]+)\}/g, (_, w) => f(++k) ? ia(w) : w); };
const infLos = { t: "Velger du **e-infinitiv**, ender alle de lange infinitivene på *-e*. Velger du **a-infinitiv**, ender de på *-a*. Korte verb som *gå, sjå, få* og *ta* er like uansett.", f: F.tabell([["e-infinitiv", "a-infinitiv"], ["å lese", "å lesa"], ["å skrive", "å skriva"], ["å sjå", "å sjå"]]) };
const LANGV = L("lese\nskrive\nvere\ngjere\nspringe\nkjøpe\nhøyre\nkjenne\nhjelpe\nfinne\nvente\nsnakke\nleike\nteikne\ndanse\ndrikke\nspørje\nvelje"), KORTV = L("gå\nsjå\nfå\nbu\nta\nstå\ntru\nslå");
const inf = {
  valg: (r, n) => { const x = r.av(paaGrad(INFB, n, 8)), a = r.sjanse(.5), i = r.hel(0, x.v.length - 1); return V(`Alle infinitivene skal ha **samme endelse**. Hvilken setning følger regelen?`, infS(x, () => a), [infS(x, k => k === i), infS(x, k => k !== i)].filter((y, j, l) => l.indexOf(y) === j && x.v.length > 1), infLos, { hint: "Har alle de lange infinitivene samme endelse?" }); },
  merk: (r, n) => { const x = r.av(INFB.filter(y => y.v.length > 1)), y = r.av(INFB.filter(z => z !== x && z.v.length > 1)), a = r.sjanse(.5), i = r.hel(0, 1); let k = -1; const t = (z, bryt) => { k = -1; return z.s.replace(/\{([^}]+)\}/g, (_, w) => { k++; const s = (bryt && k === i) !== a ? ia(w) : w; return bryt && k === i ? `[${s}]` : s; }); }; return { type: "merk", sp: `Teksten skal ha **${a ? "a" : "e"}-infinitiv**, men ett verb bryter mønsteret. Trykk på det.`, tekst: r.bland([t(x, true), t(y, false)]).join(" "), hint: `Hvilket verb etter *å*, *skal*, *vil* eller *kan* ender på *-${a ? "e" : "a"}*?`, losning: infLos }; },
  gjer: (r, n) => { const x = r.av(paaGrad(INFB, n, 8)), a = r.sjanse(.6); return { type: "tekst", sp: `Skriv setningen med **${a ? "a" : "e"}-infinitiv** hele veien.`, start: infS(x, () => !a), svar: infS(x, () => a), noye: true, fast: true, hint: "Bytt endelse på de lange infinitivene. Korte verb som *gå* og *sjå* blir stående.", losning: infLos }; },
  flere: (r, n) => { const a = r.sjanse(.6), l = r.trekk(LANGV, 5), k = r.av(KORTV), f = w => a ? ia(w) : w, g = w => a ? w : ia(w), m = r.hel(1, 2); return { type: "flervalg", sp: `Du har valgt **${a ? "a" : "e"}-infinitiv**. Hvilke former passer i teksten din?`, riktige: [...l.slice(0, m + 1).map(f), k].map(w => "å " + w), feil: l.slice(m + 1, m + 3).map(g).map(w => "å " + w), hint: "Husk at korte verb ikke får noen endelse.", losning: infLos }; }
};
const infm = b => (r, n) => inf[r.av(b)](r, n);
// Konsekvent ordvalg: teksten har valgt én form, men [ordet] bryter med den
const KVB = medGrad(`
Skulen vår ligg ved elva. Bak [skolen] er det skog, og framfor skulen er det ein plass.|skulen|skule/skole
Kvar sommar er vi på hytta. I fjor var [sumaren] kald, men sommaren før var varm.|sommaren|sommar/sumar
Først åt vi, og så song vi. Vi song den eldste songen først. Den som kom [fyrst], fekk velje.|først|først/fyrst
Søster mi er høg. Ho er den einaste [systera] eg har, og eg er glad i søster mi.|søstera|søster/syster
Vi blir fort trøytte. Når det [vert] mørkt, blir det stilt i huset.|blir|blir/vert
No er det vår, og no ligg det snø berre på fjellet. [Nå] er bakken grøn i hagen.|No|no/nå
Eg har ein ven som bur i Bergen. Ein slik ven er god å ha. Han er den beste [vennen] i verda.|venen|ven/venn
Vi sit i stova. I stova er det varmt, og derfor er [stua] det beste rommet i huset.|stova|stove/stue
# 3
Eg ønskjer meg ein hund. Mor [ynskjer] seg fred. Kanskje ønskjer vi det same?|ønskjer|ønske/ynske
Kjøkenet er lite. Alle vil likevel vere på kjøkenet, for det beste med [kjøkkenet] er vindauget.|kjøkenet|kjøken/kjøkken
Eg fekk løn på fredag. [Lønna] var ikkje stor, men eg har aldri fått løn før.|løna|løn/lønn
Eg skjøner kva du seier, og eg skjøner at du er sint, men eg [skjønner] ikkje kvifor.|skjøner|skjøne/skjønne
Vi arbeider saman kvar dag. Når vi er ferdige, går [me] heim.|vi|vi/me
Dersom det er mogleg, kjem eg. Er det ikkje [mogeleg], ringjer eg så snart som mogleg.|mogleg|mogleg/mogeleg
Det vart sein kveld før vi kom fram. Då vart vi redde, for bussen var gått. Det [blei] ein lang tur til fots.|vart|vart/blei`, ([s, rett, par]) => ({ s, rett, par }));
const kvLos = x => ({ t: `Teksten bruker ellers **${x.rett}**. *${stor(x.par.split("/")[0])}* og *${x.par.split("/")[1]}* er begge riktig nynorsk, men velg én og hold på den.` }), kvUt = s => s.replace(/\[|\]/g, "");
const kv = (r, n) => { const x = r.av(paaGrad(KVB, n, 8)), g = /\[([^\]]+)\]/.exec(x.s)[1]; if (n > 3 && r.sjanse(.5)) return { type: "tekst", sp: `Teksten er ikke konsekvent. Hvilket ord skal stå i stedet for **${g}**?\n*${kvUt(x.s)}*`, svar: x.rett, haand: false, fast: true, hint: "Finn det samme ordet et annet sted i teksten.", losning: kvLos(x) }; return { type: "merk", sp: "Alle ordene er riktig nynorsk, men ett ord gjør at teksten **ikke er konsekvent**. Trykk på det.", tekst: x.s, hint: "Se etter to ord som betyr det samme, men er skrevet ulikt.", losning: kvLos(x) }; };
ferdighet({
  id: "s10-nynorsk-valfri", fag: "skriving", trinn: 10, kap: "Nynorsk", navn: "Velg form, og hold på den", ikon: "-e / -a", om: "Skule eller skole, lese eller lesa: Du bestemmer.",
  forklar: () => [
    { t: "Nynorsk har mange **valgfrie former**. Det kommer av at språket skal passe til dialekter fra hele landet. Alle formene er like riktige.", f: F.tabell([["Du kan skrive", "eller"], ["skule", "skole"], ["blir", "vert"], ["vi", "me"], ["først", "fyrst"]]) },
    { t: "Det gjelder også **infinitiv**. Du kan velge *-e* eller *-a*. Korte verb er like uansett. (Noen dialekter blander *-e* og *-a* etter en fast regel. Det heter *kløyvd infinitiv* og er også lov.)", f: F.tabell([["e-infinitiv", "a-infinitiv"], ["å lese", "å lesa"], ["å vere", "å vera"], ["å sjå", "å sjå"]]) },
    { t: "Men i **samme tekst** skal du være **konsekvent**: Velger du *skule* på første linje, skal det stå *skule* på siste. Da slipper leseren å lure.", f: linjer([["Skulen ligg her. Bak", X("skolen", "skulen"), "er det skog."]], { s: 18 }) },
    { t: "Lag en liten **normliste** før du skriver. Fem valg er nok til å begynne med.", f: bokser([["Mi normliste", "infinitiv: -e · skule · sommar · vi · blir – vart", "gul"]]) },
    { t: "**Vanlig feil:** å tro at «valgfritt» betyr at alt er lov. *Ikke, jeg* og *noe* er fortsatt bokmål. Er du usikker, så slå opp i nynorskordboka.", f: linjer([[["skule / skole", "gronn", "velg selv"]], [["ikkje", "gronn"], ["{rod:ikke}", "rod", "bokmål"]]], { p: .9 }) }
  ],
  oppgave: (n, r) => graderV([[vfb(["valg", "sorter"]), infm(["valg"])], [vfb(["valg", "sorter", "finn"]), infm(["valg", "flere"]), kv], [vfb(["finn", "sorter"]), infm(["merk", "flere"]), kv], [vfb(["alle"]), infm(["merk", "gjer", "flere"]), kv], [infm(["gjer", "merk"]), kv, vfb(["ute", "alle"])]])(n, r)
});

/* ---------- God stil på nynorsk ---------- */
const STILN = ["Verb i stedet for substantiv", "Si hvem som gjør noe", "Eier uten -s", "Enklere ord"], STILH = ["Tunge uttrykk som *å føreta ei undersøking* blir lettere med ett **verb**: *å undersøkje*.", "**Aktiv** setning sier hvem som gjør noe, og er kortere enn passiv.", "Nynorsk bruker sjelden **-s** når noe eies av noen. Bruk *til, i, på* eller *av*: *taket på huset*.", "Velg det korte, vanlige ordet når det sier det samme."];
// gruppe | tung | like tung | god nynorsk
const STILB = medGrad(`
0|Vi føretok ei undersøking av vatnet.|Vi gjennomførte ei undersøking av vatnet.|Vi undersøkte vatnet.
0|Klassen hadde ein diskusjon om saka.|Klassen gjennomførte ein diskusjon om saka.|Klassen diskuterte saka.
0|Vi har behov for hjelp frå deg.|Det er behov for hjelp frå deg.|Vi treng hjelp frå deg.
1|Middagen vart laga av far.|Det var far middagen vart laga av.|Far laga middagen.
1|Vatnet vart undersøkt av elevane.|Det var elevane vatnet vart undersøkt av.|Elevane undersøkte vatnet.
1|Døra vart opna av vaktmeisteren.|Det var vaktmeisteren døra vart opna av.|Vaktmeisteren opna døra.
2|Byens gater er våte.|Byens sine gater er våte.|Gatene i byen er våte.
2|Skulens bibliotek er ope.|Skulens sitt bibliotek er ope.|Biblioteket på skulen er ope.
2|Naboens hund er sint.|Naboens sin hund er sint.|Hunden til naboen er sint.
3|Ta med mat samt drikke.|Ta med mat så vel som drikke.|Ta med mat og drikke.
3|Eg skriv til dykk vedrørande jobben.|Eg skriv til dykk i samband med jobben.|Eg skriv til dykk om jobben.
3|På det noverande tidspunktet er eg trøytt.|På dette tidspunktet er eg trøytt.|No er eg trøytt.
# 2
0|Læraren gav ei forklaring av oppgåva.|Læraren kom med ei forklaring av oppgåva.|Læraren forklarte oppgåva.
0|Innsamlinga av flasker hadde start i mai.|Vi starta innsamlinga av flasker i mai.|Vi begynte å samle flasker i mai.
0|Han har planar om flytting til Bergen.|Han har ein plan om flytting til Bergen.|Han planlegg å flytte til Bergen.
1|Det vart ropt av mange då målet kom.|Av mange vart det ropt då målet kom.|Mange ropte då målet kom.
1|Boka blir lesen av heile klassen.|Det er heile klassen boka blir lesen av.|Heile klassen les boka.
2|Bokas slutt er trist.|Bokas sin slutt er trist.|Slutten på boka er trist.
2|Husets tak er lekk.|Husets sitt tak er lekk.|Taket på huset er lekk.
3|Eit stort tal elevar sykla til skulen.|Eit betydeleg tal elevar sykla til skulen.|Mange elevar sykla til skulen.
3|På grunn av det faktum at det regna, vart vi inne.|Grunna det faktum at det regna, vart vi inne.|Vi vart inne fordi det regna.
# 3
0|Det har skjedd ein auke i talet på syklistar.|Ein auke i talet på syklistar har funne stad.|Talet på syklistar har auka.
0|Regnet var årsak til avlysinga av kampen.|Årsaka til avlysinga av kampen var regnet.|Vi avlyste kampen fordi det regna.
0|Laget har ei forventning om siger.|Forventninga i laget er siger.|Laget ventar å vinne.
1|Det blir meint av mange at prøva var for lang.|Av mange blir det meint at prøva var for lang.|Mange meiner at prøva var for lang.
1|Forslaget vart stemt ned av elevrådet.|Det var elevrådet forslaget vart stemt ned av.|Elevrådet stemte ned forslaget.
2|Forfattarens meining er uklar.|Forfattarens si meining er uklar.|Meininga til forfattaren er uklar.
2|Diktets tema er sakn.|Diktets sitt tema er sakn.|Temaet i diktet er sakn.
3|Ho er i stand til å løyse oppgåva.|Ho har evna til å løyse oppgåva.|Ho kan løyse oppgåva.
3|Vi har som målsetjing å vinne kampen.|Vi har ei målsetjing om å vinne kampen.|Vi vil vinne kampen.
3|I tilfelle av at du blir sjuk, må du ringje.|I det tilfellet at du blir sjuk, må du ringje.|Blir du sjuk, må du ringje.`, ([k, tung, mel, god]) => ({ k: +k, tung, mel, god }));
const stLos = x => ({ t: `**${STILN[x.k]}:** ${STILH[x.k]}`, f: linjer([[X(x.tung, x.god)]], { s: 17 }) });
// Ett ord gjør setningen tung
const TUNGB = medGrad(`
Eg skriv til dykk [vedrørande] sommarjobben.|om|1
Ta med regnjakke [samt] gode sko.|og|1
Vi såg at [byens] gater var tomme.|gatene i byen|0
I går gøydde [naboens] hund heile natta.|hunden til naboen|0
Etter stormen er [skulens] tak lekk.|taket på skulen|0
Kampen vart avlyst [grunna] regn.|på grunn av|1
# 3
Ho likte ikkje [filmens] slutt, men musikken var fin.|slutten på filmen|0
Vi vil [anskaffe] nye stolar til klasserommet.|kjøpe|1
Vi har [betydeleg] fleire bøker enn før.|langt|1
Eg hugsar [forfattarens] første bok.|den første boka til forfattaren|0
Dårleg vêr kan [medføre] at turen blir avlyst.|gjere|1
Alle likte [forslagets] siste punkt.|det siste punktet i forslaget|0`, ([s, i, k]) => ({ s, i, k: +k }));
const GENB = medGrad(`
husets tak|taket på huset/huset sitt tak/taket til huset
naboens hund|hunden til naboen/naboen sin hund
bokas slutt|slutten på boka/boka sin slutt/slutten i boka/slutten av boka
lagets trenar|trenaren til laget/laget sin trenar/trenaren på laget/trenaren for laget
byens gater|gatene i byen/byen sine gater/gatene til byen
jentas sykkel|sykkelen til jenta/jenta sin sykkel
gutens jakke|jakka til guten/guten si jakke
barnets namn|namnet til barnet/barnet sitt namn/namnet på barnet
elevens svar|svaret til eleven/eleven sitt svar/svaret frå eleven
diktets tema|temaet i diktet/diktet sitt tema/temaet til diktet/temaet for diktet
bilens motor|motoren i bilen/bilen sin motor/motoren til bilen/motoren på bilen
forfattarens meining|meininga til forfattaren/forfattaren si meining`, ([q, a]) => ({ q, a: a.split("/") }));
const AKTB = medGrad(`
Middagen vart laga av far.|Far laga middagen.|far
Døra vart opna av vaktmeisteren.|Vaktmeisteren opna døra.|vaktmeisteren
Vatnet vart undersøkt av elevane.|Elevane undersøkte vatnet.|elevane
Boka vart lesen av heile klassen.|Heile klassen las boka.|heile klassen
Brevet vart skrive av ei ung jente.|Ei ung jente skreiv brevet.|ei ung jente
Vindauget vart knust av ein fotball.|Ein fotball knuste vindauget.|ein fotball
Kampen vart vunnen av heimelaget.|Heimelaget vann kampen.|heimelaget
Nøkkelen vart funnen av Amina.|Amina fann nøkkelen.|Amina
Båten vart broten opp av bølgjene.|Bølgjene braut opp båten./Bølgjene braut båten opp.|bølgjene
Songen vart sungen av eit barnekor.|Eit barnekor song songen.|eit barnekor`, ([p, a, h]) => ({ p, a: a.split("/"), h }));
// tung setning | god, samme mening | lett, men annen mening | lett, men annen mening
const MEINB = L(`
Det vart gjort framlegg frå elevrådet om lengre friminutt.|Elevrådet foreslo lengre friminutt.|Elevrådet fekk lengre friminutt.|Elevrådet ville korte ned friminutta.
Det er grunn til å tru at det finst fleire løysingar.|Truleg finst det fleire løysingar.|Det finst sikkert berre éi løysing.|Ingen trur at det finst fleire løysingar.
Det vart ikkje oppnådd semje mellom partane.|Partane vart ikkje einige.|Partane møttest ikkje.|Partane vart einige til slutt.
Bruk av mobil i timen er ikkje tillate utan løyve frå læraren.|Du må spørje læraren før du brukar mobilen i timen.|Du kan ikkje bruke mobilen på skulen.|Læraren kan ikkje bruke mobilen i timen.
Avgjerda om stenging av bassenget vart teken av kommunen.|Kommunen bestemte seg for å stengje bassenget.|Kommunen vil ha eit nytt basseng.|Kommunen kan komme til å stengje bassenget.
Det er ei utbreidd oppfatning at boka er for lang.|Mange meiner at boka er for lang.|Boka er lengre enn dei fleste andre.|Nokre få meiner at boka er for lang.
Ein reduksjon i talet på bilar vil medføre betring av lufta.|Lufta blir betre dersom det blir færre bilar.|Det er blitt færre bilar, og lufta er betre.|Lufta blir betre av nye bilar.
Det føreligg ingen opplysningar om årsaka til brannen.|Vi veit ikkje kvifor det brann.|Vi veit ikkje kven som tende på.|Brannen hadde inga årsak.`).map(l => l.split("|"));
const stil = {
  velg: (r, n) => { const x = r.av(paaGrad(STILB, n, 12)); return V("Setningene sier det samme. Hvilken er **best nynorsk**?", x.god, [x.tung, x.mel], stLos(x), { hint: "Hvilken kunne du sagt høyt til en venn?", hvis: { [x.tung]: STILH[x.k], [x.mel]: STILH[x.k] } }); },
  grep: (r, n) => { const x = r.av(paaGrad(STILB, n, 12)); return V("Setningen er skrevet om. Hvilket **grep** er brukt?", STILN[x.k], STILN.filter((_, k) => k !== x.k), stLos(x), { fig: linjer([[X(x.tung, x.god)]], { s: 17 }), valg: STILN, hint: "Se på hva som er borte i den nye setningen." }); },
  sorter: (r, n) => { const l = r.trekk(paaGrad(STILB, n, 12), 6); return { type: "sorter", sp: "Er setningen **tung** eller **lett** nynorsk?", kurver: ["Tung", "Lett"], ting: l.map((x, i) => i < 3 ? [r.sjanse(.5) ? x.tung : x.mel, 0] : [x.god, 1]), hint: "Kunne du sagt setningen høyt til en venn?", losning: l.slice(0, 3).map(stLos) }; },
  par: (r, n) => { const l = r.trekk(paaGrad(STILB, n, 12), 4); return { type: "par", sp: "Finn den lette utgaven av hver tunge setning.", par: l.map(x => [x.tung, x.god]), hint: "Hva handler setningen om?", losning: l.slice(0, 3).map(stLos) }; },
  merk: (r, n) => { const x = r.av(paaGrad(TUNGB, n, 6)), ord = /\[(.+?)\]/.exec(x.s)[1]; return { type: "merk", sp: "Ett ord gjør setningen **tung eller stiv** på nynorsk. Trykk på det.", tekst: x.s, hint: x.k ? "Hvilket ord ville du aldri brukt når du snakker?" : "Se etter et substantiv med *-s* som viser hvem som eier.", losning: { t: x.k ? `*${stor(ord)}* er tungt. Skriv heller *${x.i}*.` : `Nynorsk bruker sjelden **-s** når noe eies. Skriv heller *${x.i}*.` } }; },
  flere: (r, n) => { const l = r.trekk(paaGrad(STILB, n, 12), 5), k = r.hel(2, 3); return { type: "flervalg", sp: "Hvilke setninger er **lett og god** nynorsk?", riktige: l.slice(0, k).map(x => x.god), feil: l.slice(k).map(x => r.sjanse(.5) ? x.tung : x.mel), hint: "Se etter *-s*, passiv og lange substantiv.", losning: l.slice(k).map(stLos) }; },
  bygg: (r, n) => { const x = r.av(paaGrad(STILB, n, 12).filter(y => y.god.split(" ").length < 9 && !/,/.test(y.god))), b = x.god.split(" "), u = x.tung.replace(/[.,]/g, "").split(" ").filter(w => !b.some(v => v.replace(/[.,]/g, "").toLowerCase() === w.toLowerCase())); return { type: "bygg", sp: `Gjør setningen **lettere**. Du skal ikke bruke alle bitene.\n*${x.tung}*`, svar: b, ekstra: r.trekk(ulikt(u), Math.min(3, 13 - b.length)), skille: " ", hint: `Grepet er: ${STILN[x.k].toLowerCase()}.`, losning: stLos(x) }; },
  gen: (r) => { const x = r.av(GENB); return { type: "tekst", sp: `Skriv om uten **-s** på nynorsk.\n**${x.q}** → ?`, svar: x.a, haand: false, hint: "Begynn med det som blir eid, i bestemt form. Bruk *til, i* eller *på*.", losning: { t: `*${x.a[0]}*. Du kan også skrive *${x.a[1]}*.` } }; },
  aktiv: (r) => { const x = r.av(AKTB); return { type: "tekst", sp: `Skriv setningen om til **aktiv** på nynorsk. Begynn med *${x.h}*.\n*${x.p}*`, svar: x.a, haand: false, hint: "Hva gjorde den eller de som står etter *av*? Verbet skal stå i preteritum.", losning: { t: "Den som gjør noe, blir **subjekt**, og verbet står alene uten *vart*.", f: linjer([[X(x.p, x.a[0])]], { s: 17 }) } }; },
  mening: (r) => { const x = r.av(MEINB); return V(`Hvilken omskriving er lettere **og** sier det samme?\n*${x[0]}*`, x[1], x.slice(2), { t: `*${x[1]}* sier det samme med færre og enklere ord. De andre er lette, men **endrer meningen**.` }, { hint: "Les den tunge setningen sakte. Hvem gjør hva?" }); }
};
ferdighet({
  id: "s10-nynorsk-stil", fag: "skriving", trinn: 10, kap: "Nynorsk", navn: "Lett og ledig nynorsk", ikon: "stil", om: "Verb, aktive setninger og korte ord.",
  forklar: () => [
    { t: "En nynorsktekst kan ha riktige former og likevel være **stiv**. God nynorsk ligger tett på talemålet: korte ord og mange verb.", f: linjer([[X("Vi føretok ei undersøking av vatnet.", "Vi undersøkte vatnet.")]], { s: 18 }) },
    { t: "**Bruk verb.** Når handlingen er gjemt i et substantiv, trenger du ekstra ord rundt. Da blir setningen lang.", f: F.tabell([["Tungt", "Lett"], ["gi ei forklaring", "{gronn:forklare}"], ["ha behov for", "{gronn:trenge}"], ["ta ei avgjerd", "{gronn:avgjere}"]]) },
    { t: "**Si hvem som gjør noe.** Aktive setninger er kortere enn passive.", f: linjer([[X("Middagen vart laga av far.", "Far laga middagen.")]], { s: 18 }) },
    { t: "**Eier uten -s.** Nynorsk bruker helst *til, i, på* eller *av*. Etter navn kan du bruke *sin, si, sitt*: *Amina si bok*.", f: linjer([[X("husets tak", "taket på huset")], [X("naboens hund", "hunden til naboen")]], { s: 19 }) },
    { t: "**Vanlig feil:** å oversette ord for ord fra bokmål. Spør heller: Hvordan ville jeg **sagt** dette?", f: bokser([["Test deg selv", "Les setningen høyt.\nSnubler du? Skriv den om.", "gul"]]) }
  ],
  oppgave: (n, r) => stil[r.av([, ["velg", "velg", "sorter"], ["velg", "grep", "grep", "par"], ["grep", "merk", "sorter", "bygg"], ["bygg", "gen", "flere", "merk"], ["mening", "aktiv", "gen", "flere"]][n])](r, n)
});
/* ---------- Rett hele tekster på nynorsk ---------- */
// «Tittel|tekst med [riktig|feil|kode]» der koden er v (verb), s (substantiv), p (pronomen), m (småord), a (adjektiv), o (ordvalg)
const TFEIL = { v: "Verb", s: "Substantiv", p: "Pronomen", m: "Småord", a: "Adjektiv", o: "Ordvalg" };
const tekb = t => medGrad(t, ([tit, tx], l) => { const st = [...tx.matchAll(/\[([^|\]]+)\|([^|\]]+)\|([a-z])\]/g)].map(m => [m[1], m[2], m[3]]); if (st.length < 6 || st.some(s => !TFEIL[s[2]])) throw new Error("Feil i teksten: " + l); return { tit, tx, st }; });
// Med lange ord blir tabellen for bred på små telefoner. Da sløyfes kolonnen med slaget.
const tfLos = (x, i) => { const s = i.map(j => x.st[j]), m = f => Math.max(...s.map(y => f(y).length)), smal = m(y => y[0]) + m(y => y[1]) + m(y => TFEIL[y[2]]) > 27; return { t: "Slik skal det være:", f: F.tabell([["Ikke", "Men", "Slag"], ...s.map(y => [`{graa:${y[1]}}`, `{gronn:${y[0]}}`, TFEIL[y[2]]])].map(rad => rad.slice(0, smal ? 2 : 3))) }; };
const enord = x => x.st.map((s, i) => / /.test(s[1]) ? -1 : i).filter(i => i >= 0), tfig = (x, v) => bokser([[x.tit, medFeil(x.tx, v), "graa"]]);
const TEKM = {
  fyll: (r, n, l) => { const x = r.av(l), v = r.trekk(x.st.map((_, i) => i), [, 4, 5, 5, 6, 7][n]); let k = -1; return { type: "fyll", sp: `Velg de **nynorske** ordene.\n**${x.tit}**`, tekst: x.tx.replace(/\[([^|\]]+)\|([^|\]]+)\|[a-z]\]/g, (_, a, b) => v.includes(++k) ? `[${a}|${b}]` : a), hint: "Hvilket av ordene kunne stått i en bokmålstekst?", losning: tfLos(x, v.sort((a, b) => a - b)) }; },
  merk: (r, n, l) => { const x = r.av(l), v = r.trekk(enord(x), [, 1, 2, 3, 4, 5][n]).sort((a, b) => a - b); let k = -1; return { type: "merk", sp: `Teksten skal være på nynorsk, men ${v.length > 1 ? tallord(v.length) + " ord" : "ett ord"} er ikke det. Trykk på ${v.length > 1 ? "dem" : "det"}.\n**${x.tit}**`, tekst: x.tx.replace(/\[([^|\]]+)\|([^|\]]+)\|[a-z]\]/g, (_, a, b) => v.includes(++k) ? `[${b}]` : a), hint: n > 3 ? "Les tre ganger: Se først på verbene, så på substantivene og til slutt på småordene." : `Se særlig etter ${ulikt(v.map(i => TFEIL[x.st[i][2]].toLowerCase())).join(" og ")}.`, losning: tfLos(x, v) }; },
  bytt: (r, n, l) => { const x = r.av(l), i = r.av(enord(x)), s = x.st[i], e = x.st.filter(y => y[2] === s[2] && y[0].toLowerCase() !== s[0].toLowerCase()), f = r.trekk(ulikt((e.length > 1 ? e : x.st).map(y => y[0].toLowerCase()), s[0].toLowerCase(), s[1].toLowerCase()), 2); return V(`I teksten står det **${s[1]}**. Hva skal det stå på nynorsk?`, s[0], f.map(y => y.toLowerCase()), tfLos(x, [i]), { fig: tfig(x, [i]), hint: "Finn ordet i teksten. Hva betyr det?" }); },
  tell: (r, n, l) => { const x = r.av(l), a = r.hel(1, 4), v = r.trekk(x.st.map((_, i) => i), a).sort((p, q) => p - q); return { type: "tall", sp: "Hvor mange **steder** i teksten er det skrevet bokmål i stedet for nynorsk?", fig: tfig(x, v), svar: a, hint: "Det er mellom ett og fire steder. Les setning for setning.", losning: tfLos(x, v) }; },
  slag: (r, n, l) => { const g = r.trekk(Object.keys(TFEIL), 3), a = l.flatMap(x => x.st), ting = g.flatMap((k, i) => r.trekk([...new Map(a.filter(s => s[2] === k).map(s => [s[1].toLowerCase(), s])).values()], 2).map(s => [s, i])); return { type: "sorter", sp: "Dette er bokmål i en nynorsktekst. Hva slags **feil** er det?", kurver: g.map(k => TFEIL[k]), ting: ting.map(([s, i]) => [s[1].toLowerCase(), i]), hint: g.includes("o") ? "*Ordvalg* er ord som heter noe helt annet på nynorsk, som *muligheten* og *moglegheita*." : "Hva slags ord er det? Substantiv kan du sette *en, ei* eller *et* foran.", losning: g.map((k, i) => ({ t: `**${TFEIL[k]}:**`, f: F.tabell([["Bokmål", "Nynorsk"], ...ting.filter(([, j]) => j === i).map(([s]) => [s[1].toLowerCase(), `{gronn:${s[0].toLowerCase()}}`])]) })) }; },
  rett: (r, n, l) => { const x = r.av(l), del = x.tx.split(/(?<=[.!?]) (?=[A-ZÆØÅ\[«–])/).filter(s => { const k = (s.match(/\[/g) || []).length; return k > 1 && k < 5 && hel(s).length < 110; }); if (!del.length) return TEKM.merk(r, n, l); const s = r.av(del), st = [...s.matchAll(/\[([^|\]]+)\|([^|\]]+)\|([a-z])\]/g)].map(m => [m[1], m[2], m[3]]), v = r.trekk(st.map((_, i) => i), Math.min(n > 4 ? 4 : 2, st.length)).sort((a, b) => a - b); return { type: "tekst", sp: `Rett setningen så alt blir nynorsk. ${stor(tallord(v.length))} steder er feil.`, start: medFeil(s, v), svar: hel(s), noye: true, hint: "Se etter bokmålsord og bokmålsendelser.", losning: tfLos({ st }, v) }; }
};
const TEKPLAN = [, ["bytt", "fyll", "merk"], ["fyll", "merk", "slag"], ["merk", "tell", "fyll", "slag"], ["merk", "tell", "rett"], ["merk", "rett", "tell"]];
const tekmaskin = (bank, bare) => (r, n) => TEKM[r.av((bare || TEKPLAN)[n])](r, n, paaGrad(bank, n, 8));

/* ---------- Rett en hel nynorsktekst ---------- */
const TEKB10 = tekb(`
Klage til busselskapet|Eg [skriv|skriver|v] til dykk fordi bussen ikkje [kom|kommet|v] i går. Fire [elevar|elever|s] stod i regnet i førti minutt. Det stod ikkje [noko|noe|p] på skjermen, og vi [visste|viste|v] ikkje [kva|hva|p] vi skulle gjere. Til slutt [gjekk|gikk|v] vi [heim|hjem|m]. [Korleis|Hvordan|m] kan det skje to [gonger|ganger|s] på éi veke? Dette er ei dårleg [oppleving|opplevelse|o] for alle. Vi ber om svar før fredag.
Bestefar og båten|Bestefar har [skrive|skrevet|v] namnet på båten for hand. [Bokstavane|Bokstavene|s] er skeive, men han vil [ikkje|ikke|m] måle over [dei|dem|p]. [Kvar|Hver|p] vår vaskar vi båten, og om hausten dreg vi han på land. «Båten er eldre enn meg», [seier|sier|v] han. Eg trur han [sjølv|selv|p] er den som [held|holder|v] båten i live. Det må vere [kjærleik|kjærlighet|o].
Kutt møta, ikkje turane|Kommunen vil kutte i [skuleturane|skoleturene|s]. Det er eit dårleg val. På tur lærer vi ting som [ikkje|ikke|m] står i ei lærebok. Ei [undersøking|undersøkelse|o] frå elevrådet viser at åtte av ti vil ha fleire turar. [Nokre|Noen|p] seier at det kostar for mykje. Men [kva|hva|p] [kostar|koster|v] det at elevar gruar seg til skulen? [Dersom|Hvis|m] kommunen må spare, kan [dei|de|p] kutte i [møta|møtene|s] først.
Ho byggjer fiolinar|– [Kvifor|Hvorfor|m] byrja du å byggje [fiolinar|fioliner|s]? – Eg fekk ein gammal fiolin av onkelen min. Han var [sprokken|sprukket|v], så eg tok han frå kvarandre. – [Kva|Hva|p] er [vanskelegast|vanskeligst|a]? – Å vente. Limet må tørke, og du kan [ikkje|ikke|m] skunde deg. – Kor lang tid tek det? – Om lag tre [månader|måneder|s]. Eg drøymer om at [nokon|noen|p] skal spele på ein av [dei|dem|p] om hundre år.
# 2
Telefonen som blinka|Telefonen låg på bordet og blinka. «Skal du [ikkje|ikke|m] ta han?» [spurde|spurte|v] mor. Leila rista på hovudet. Ho [visste|viste|v] [kven|hvem|p] det var. Ho hadde [lese|lest|v] meldinga tre [gonger|ganger|s] og [skrive|skrevet|v] eit svar ho aldri sende. Utanfor snødde det. Då skjermen endeleg vart svart, vart ho [korkje|hverken|m] letta eller lei seg. [Ho|Hun|p] var berre trøytt.
Kvifor isen flyt|Dei fleste stoff trekkjer seg saman når [dei|de|p] blir kalde. Vatn [gjer|gjør|v] det motsette når det blir til is. Då treng [molekyla|molekylene|s] meir plass. Derfor er isen lettare enn vatnet under. Hadde isen [sokke|sunket|v], ville innsjøen ha [frose|frosset|v] frå botnen og opp. Då hadde [fiskane|fiskene|s] [ikkje|ikke|m] overlevd vinteren. Denne [eigenskapen|egenskapen|o] [held|holder|v] altså liv i heile innsjøar.
Orsaking med innhald|Ei god orsaking har tre [delar|deler|s]. Først [seier|sier|v] du [kva|hva|p] du gjorde. Ikkje gøym deg bak ord som «om [nokon|noen|p] vart såra». Så viser du at du forstår [korleis|hvordan|m] den andre hadde det. Til slutt seier du kva du vil [gjere|gjøre|v] annleis. Ikkje be om å bli tilgitt med ein gong. Det er [gåva|gaven|s] den andre kan gi, når tida er inne.
Røysterett for sekstenåringar|På den eine sida betaler mange sekstenåringar skatt. [Kvifor|Hvorfor|m] skal dei då [ikkje|ikke|m] få røyste? På den andre sida [meiner|mener|v] mange at unge lett blir [påverka|påvirket|v] av andre. Men gjeld ikkje det [vaksne|voksne|s] også? Det [finst|finnes|v] [argument|argumenter|s] på begge sider. [Nokre|Noen|p] vil vente til det er forska meir. Eg trur spørsmålet til slutt [handlar|handler|v] om tillit.
# 3
Brevet i veggen|Då vi [reiv|rev|v] veggen i den gamle stova, fann vi eit brev. Det var [skrive|skrevet|v] med blyant, og kantane var [rivne|revet|v]. Skrifta var så [lita|liten|a] at vi måtte bruke lupe. «Kjære Anna», stod det. Resten var [vaska|vasket|v] bort av vatn. Mor snudde arket. Baksida var tom. [Kven|Hvem|p] var Anna, og [kvifor|hvorfor|m] hadde [nokon|noen|p] gøymt brevet? Vi limte det fast att. [Nokre|Noen|p] spørsmål skal få vere i fred.
To skriftspråk|Då eg [flytta|flyttet|v] til ei ny bygd, vart alt snudd. Eg las [kvart|hvert|p] einaste skilt på nynorsk. Først såg det rart ut. Så oppdaga eg at orda låg [nærare|nærmere|a] det eg [sjølv|selv|p] sa. I dag byter eg mellom [språka|språkene|s] utan å tenkje. Det [kjennest|kjennes|v] som å ha to [nøklar|nøkler|s] til same hus. [Moglegheitene|Mulighetene|o] er dobbelt så mange.
Den siste butikken|I morgon stengjer den siste butikken i bygda. Han har [vore|vært|v] der i seksti år. Her har folk kjøpt mjølk, frimerke og fiskekrokar, men mest av alt har dei [snakka|snakket|v] saman. [Kvar|Hvor|m] skal dei møtast no? [Eigaren|Eieren|s] seier at han har gjort det han kunne. [Kundane|Kundene|s] har vorte færre for kvart år. Alle er [einige|enige|a] om at det er trist. Likevel er det ingen som har [handla|handlet|v] der på lenge.`);
ferdighet({
  id: "s10-nynorsk-rett", fag: "skriving", trinn: 10, kap: "Nynorsk", navn: "Korrektur på nynorsk", ikon: "¶ nn", om: "Finn bokmålet som har sneket seg inn i hele tekster.",
  forklar: () => [
    { t: "I en lang tekst er det lett å skli over i bokmål. Les derfor **tre ganger**, og se etter én ting om gangen.", f: bokser([["1. Verb", "kommer → kjem, sier → seier", "bla"], ["2. Substantiv", "elever → elevar, møtene → møta", "gronn"], ["3. Småord", "ikke → ikkje, noen → nokon", "lilla"]]) },
    { t: "**Verbene** avslører mest. Sterke verb har ingen *-er* i presens og slutter på *-e* etter *har*.", f: linjer([["Han", X("holder", "held"), "fast"], ["Ho har", X("skrevet", "skrive")]], { s: 20 }) },
    { t: "Sjekk **flertall**: *ein*-ord får som regel *-ar, -ane*. *Eit*-ord får *-a* i bestemt form.", f: linjer([[X("bokstavene", "bokstavane")], [X("språkene", "språka")]], { s: 20 }) },
    { t: "Se til slutt etter **partisipp** etter *er* og *var*. De sterke verbene retter seg etter subjektet.", f: linjer([["brevet var", ["skrive", "gronn"]], ["kantane var", ["rivne", "lilla"]]], { p: .8, s: 19 }) },
    { t: "**Vanlig feil:** å stole helt på stavekontrollen. *Viste* er et riktig ord på nynorsk også, men ikke når du mener *visste*.", f: linjer([["Eg", X("viste", "visste"), "ikkje kva eg skulle gjere."]], { s: 18 }) }
  ],
  oppgave: (n, r) => tekmaskin(TEKB10)(r, n)
});

/* ---------- Skriv en hel tekst på nynorsk ---------- */
const NNSJ10 = L("Verba har rett form: skriv, les, kjem\nEg har brukt ikkje, noko og frå\nSubstantiva har rett ending i fleirtal\nEg har halde på dei same valfrie formene\nEg har slått opp minst to ord\nEg har lese teksten høgt\nEg har sett etter bokmålsord til slutt");
const NNFRI10 = R(`
Skriv ein tekst på **nynorsk**: *Ein stad eg er glad i.*|Det finst ein benk ved elva som ingen andre brukar.\\n\\nEg fann han då eg var åtte år og sint på heile verda. No går eg dit når eg må tenkje. Om våren er vatnet brunt og høgt, og om hausten flyt det gule blad forbi.\\n\\nBenken er ikkje fin. Målinga er borte, og han har ein sprekk der maurane bur. Men når eg sit der, blir tankane mine rolegare.\\n\\nEin dag kjem kanskje nokon og byter han ut. Då håpar eg at dei spør maurane først.
Skriv eit **lesarinnlegg** på **nynorsk** om noko du vil endre på skulen eller i kommunen.|Vi treng ein kveldsbuss!\\n\\nKvar fredag står det ungdommar langs vegen og ventar på foreldra sine. Den siste bussen går klokka seks, og treninga sluttar klokka åtte.\\n\\nEin kveldsbuss gjer at fleire kan vere med på fritidsaktivitetar, også dei som ikkje har bil heime. I tillegg blir det færre bilar på vegen.\\n\\nEg veit at det kostar pengar. Men kommunen kan begynne med éin kveld i veka og sjå kor mange som brukar tilbodet.\\n\\nHald ungdommen i bygda, og lat oss kome oss heim!
Skriv ein **søknad** på **nynorsk** på ein sommarjobb du har lyst på.|Hei!\\n\\nEg heiter Noor og er femten år. Eg såg lappen på døra dykkar og vil gjerne søkje på jobben i isbaren.\\n\\nEg har ikkje hatt sommarjobb før, men i fjor hadde eg ansvaret for kafeen på skuleteateret. Der lærte eg å ta imot pengar, halde orden og smile til folk som ventar lenge. Eg møter alltid i tide, og eg er roleg når det er mykje å gjere.\\n\\nEg kan arbeide frå 25. juni til 1. august. De kan spørje læraren min om korleis eg er.\\n\\nVenleg helsing\\nNoor
Skriv eit kort **kåseri** på **nynorsk** om noko kvardagsleg.|Det finst to slags menneske: dei som finn igjen lokket til matboksen, og resten av oss.\\n\\nHeime har vi ei skuffe med tjuetre boksar og tolv lokk. Ingen av lokka passar. Det er statistisk umogleg, men slik er det. Eg har ein teori om at lokka flyttar ut når dei blir vaksne.\\n\\nFar tek saka alvorleg. Kvar januar held han lokkmønstring på kjøkenbenken. Han sorterer etter storleik, sukkar djupt og kastar to boksar. Neste dag dukkar lokka deira opp.\\n\\nI dag åt eg skiva mi frå ein brødpose. Eg har aldri kjent meg så fri.
Skriv ei kort **novelle** på **nynorsk** der noko blir sagt for seint, eller ikkje i det heile.|Dei stod på perrongen med kvar sin kopp kakao.\\n\\n– Det er kaldt til å vere mai, sa Jonas.\\n\\n– Ja, sa Emil.\\n\\nToget skulle gå om fire minutt. Jonas såg på klokka, på skoa, på alt anna enn sekken til Emil. Han hadde øvd på setninga heile natta. Ho var ikkje lang.\\n\\n– Hugsa du hovudtelefonane? spurde han.\\n\\nEmil nikka. Dørene opna seg. Folk trengde seg forbi.\\n\\n– Du må komme på besøk, sa Emil.\\n\\n– Klart det.\\n\\nToget byrja å rulle. Då rann kakaoen kald nedover handa hans, og Jonas sa det, heilt lågt, til eit tomt spor.
Skriv ein **fagtekst** på **nynorsk** om noko du kan mykje om.|**Kvifor gjespar vi?**\\n\\nDei fleste trur at vi gjespar fordi vi er trøytte. Det er berre ein del av svaret.\\n\\nForskarar er ikkje heilt einige om kva gjespen er god for. Ein teori går ut på at han kjøler ned hjernen. Når vi opnar munnen og trekkjer inn kald luft, søkk temperaturen litt.\\n\\nVi veit derimot at gjesp smittar. Ser du nokon gjespe, er det stor sjanse for at du gjer det same. Også hundar og apar kan smittast.\\n\\nHar du gjespa medan du las dette? Då er du heilt normal.
Skriv ein kort **tale** på **nynorsk** til klassen på den siste skuledagen.|Kjære klasse!\\n\\nFor tre år sidan sat vi i dette rommet og kjende nesten ingen. Eg hugsar at eg gjekk feil og hamna i ein mattetime for niande klasse. Ingen sa noko. Dei berre flytta seg, så eg fekk plass.\\n\\nSlik har det vore sidan. De har flytta dykk litt, så det vart plass til fleire. Vi har krangla, vi har ledd, og vi har overlevd fire vikarar på éi veke.\\n\\nNo går vi kvar vår veg. Eg ber dykk om éin ting: Hald fram med å flytte dykk litt.\\n\\nTakk for alt!
Skriv ein **reflekterande tekst** på **nynorsk**: *Når er ein modig?*|Då eg var liten, trudde eg at modige folk ikkje var redde. Dei hoppa frå tiaren og lo.\\n\\nNo er eg ikkje så sikker. I fjor las ei jente i klassen eit dikt ho hadde skrive sjølv. Hendene hennar skalv så mykje at arket rasla. Alle høyrde det. Ho las likevel, heilt til siste linje.\\n\\nVar ho redd? Ja, tydeleg. Var ho modig? Eg har aldri sett nokon modigare.\\n\\nKanskje er mot ikkje det motsette av frykt. Kanskje er det å la frykta sitje på, men ikkje la ho køyre bilen.
Skriv eit **portrettintervju** på **nynorsk** med ein du har dikta opp eller kjenner (byt gjerne namn).|Astrid Li (81) har nettopp kome opp av sjøen. Det er januar.\\n\\n– Fire grader i dag. Nesten lunkent, seier ho og vrir opp badedrakta.\\n\\nHo har bada kvar morgon i tretti år. Det begynte då mannen hennar døydde.\\n\\n– Eg orka ikkje å stå opp. Så fann eg ut at dersom eg kom meg ut i vatnet, kunne ikkje resten av dagen bli verre, seier ho og ler.\\n\\nNo er dei elleve som møtest på brygga. Den yngste er seksten. Han kom for å teste grensene sine, og vart verande for kaffien.
Skriv ei **bokmelding** eller **filmmelding** på **nynorsk**. Du kan dikte opp verket.|**Stille, spennande og litt for lang**\\n\\n«Fyret» handlar om tre søsken som må klare seg åleine på ei øy ein heil vinter. Forfattaren skriv enkelt, men kvar setning har noko under seg.\\n\\nDet beste er skildringane. Eg fraus på fingrane då eg las om stormen i kapittel fire. Personane er òg truverdige. Dei kranglar om bagatellar, slik søsken gjer.\\n\\nMidtdelen er likevel for lang. Der skjer det lite, og eg byrja å telje sider.\\n\\nEg tilrår boka til alle som likar det stille meir enn det brutale.`).map(x => ({ sp: x[0], eks: x[1].replace(/\\n/g, "\n") }));
const NNKRAV10 = [,
  [["Bruk minst fire av orda **ikkje, noko, frå, korleis, kvifor, berre**.", "Eg har brukt minst fire av orda"], ["Bruk minst tre **sterke verb** i presens, til dømes *skriv, les, finn, søv*.", "Eg har tre sterke verb i presens"]],
  [["Vel **e- eller a-infinitiv**, og hald på valet.", "Infinitivane har same ending"], ["Bruk både **nokon** og **nokre**, og både **kvar** og **kvart**.", "Eg har brukt nokon, nokre, kvar og kvart rett"]],
  [["Skriv heile teksten utan **s-genitiv**: *taket på huset*, ikkje *husets tak*.", "Eg har ingen s-genitiv"], ["Bruk minst fire sterke verb i **preteritum**, til dømes *skreiv, braut, drakk, bar*.", "Eg har fire sterke verb i preteritum"]],
  [["Bruk minst to **partisipp som er bøygde**, til dømes *døra var broten, breva er skrivne*.", "Eg har bøygd to partisipp rett"], ["Skriv berre **aktive setningar** med tydelege verb.", "Eg har ingen passive setningar"]],
  [["Vis at du har **godt ordforråd**: Bruk minst fire ord som ikkje finst på bokmål, til dømes *einsemd, gløyme, orsaking, tenleg*.", "Eg har fire særnynorske ord"], ["Bruk eit **bilete** (ein metafor), og lat det kome igjen til slutt.", "Eit bilete kjem igjen til slutt"], ["La setningane variere: minst éi på under **fire ord** og éi på over **femten**.", "Eg har variert lengda på setningane"]]];
ferdighet({
  id: "s10-nynorsk-skriv", fag: "skriving", trinn: 10, kap: "Nynorsk", navn: "Hele tekster på nynorsk", ikon: "nn", om: "Søknad, kåseri, tale, novelle og fagtekst på sidemålet.", uprovd: true, lang: true, antall: 1, faa: 10,
  forklar: () => [
    { t: "På slutten av ungdomsskolen skal du kunne skrive **hele tekster** på sidemålet: riktig språk, tydelig oppbygning og en stil som passer sjangeren.", f: F.brikker(["søknad", "kåseri", "tale", "novelle", "fagtekst"], { s: 17 }) },
    { t: "Bruk **tida** riktig. Planlegg først, skriv ferdig, og sett av tid til å lete etter bokmål til slutt.", f: F.tabell([["Del", "Av 90 minutter"], ["Planlegge", "15"], ["Skrive", "55"], ["Rette", "20"]]) },
    { t: "Skriv ned **normvalgene** dine før du begynner. Da slipper du å tvile underveis.", f: bokser([["Mi normliste", "infinitiv: -e\nskule, sommar, vi, blir", "gul"]]) },
    { t: "Er du usikker på et ord, så **skriv om**. Et enkelt ord du kan, er bedre enn et vanskelig ord du gjetter på. Marker det, og slå det opp til slutt.", f: linjer([[X("påvirkningen", "det som påverkar oss")]], { s: 19 }) },
    { t: "**Vanlig feil:** å rette alt på én gang. Se først på verbene, så på substantivene og til slutt på småordene.", f: setn([["verb", "bla"], ["substantiv", "gronn"], ["småord", "lilla"]]) }
  ],
  oppgave: (n, r) => frig(r, n, NNFRI10, NNKRAV10, NNSJ10)
});
}
