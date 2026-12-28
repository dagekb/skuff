/* Det leseren husker i lærebøkene: hvor du var, bokmerker, fargemerker og notater. Alt ligger på brukeren (SPILL og flett() i /konto.js).

   skuff-boker-v1     { fag, tekst, sted: { "<bok>": { k, a, p, t } }, lest: { "<bok>": { n, k: ["fff0…", …] } } }
                      sted er der man sluttet i hver bok, og { t, x: 1 } når boka er startet på nytt.
                      lest er sidene man har sett: hvert kapittel er delt i 48 like deler, ett bit for hver (12 tegn). To enheter legges sammen, og høyeste n (nullstilt) vinner over alt.
   skuff-bok-<bok>    [ { id, t, type: "farge" | "notat" | "bok", k, a, e, s, f, n } | { id, t, x: 1 } ]

   { type: "tegn" } er en tegning for hånd: l = [ [farge 0–3, tykkelse 0–2, "x y dx dy …"], … ], målt fra tegnet a, i 1/60 av skriftstørrelsen.

   k er delen av boka: «3» innledningen til kapittel 3, «3B» delkapittel, «3.s» sammendraget, eller innhold, fasit, ord og maal.
   a og e er tegn nummer fra og til i teksten i den delen, og s er selve teksten. Derfor havner merket på riktig ord på alle skjermer, og teksten
   finnes igjen selv om boka blir rettet. t er når det ble endret: det nyeste vinner når to enheter slås sammen. x: 1 er slettet. */
const MERKER = (() => {
  const LAGER = "skuff-boker-v1", nokkel = id => "skuff-bok-" + id, HALVT_AAR = 183 * 864e5;
  const les = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const skriv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const nyId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ---------- innstillinger og sted ---------- */
  const felles = () => { const o = les(LAGER, {}); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; };
  const settFelles = o => skriv(LAGER, { ...felles(), ...o });
  // Før bladde man ikke, og bare kapitlet ble husket (sist)
  const steder = () => { const o = felles(), m = /^(.+)-(\d+[A-Z]?|fasit|ord|maal)$/.exec(o.sist || ""), s = Object.fromEntries(Object.entries(o.sted || {}).filter(([, x]) => x && !x.x)); if (m && !(o.sted || {})[m[1]]) s[m[1]] = { k: m[2], a: 0, p: 0, t: 1 }; return s; };
  const settSted = (id, s) => { const o = felles(); return settFelles({ sist: undefined, sted: { ...o.sted, ...steder(), [id]: { ...s, t: Date.now() } }, lest: { ...o.lest, [id]: (o.lest || {})[id] || { n: 0, k: [] } } }); };

  /* ---------- hvor mye av boka som er lest ---------- */
  const DELER = 48, SIFFER = DELER / 4, hex = (s, i) => parseInt((s || "")[i], 16) || 0, bits = s => { let n = 0; for (let i = 0; i < SIFFER; i++) for (let h = hex(s, i); h; h >>= 1) n += h & 1; return n; };
  const lagt = (s, fra, til) => { let u = ""; for (let i = 0; i < SIFFER; i++) { let h = hex(s, i); for (let j = 0; j < 4; j++) { const v = (i * 4 + j) / DELER + 1e-9; if (v >= fra && v < til) h |= 8 >> j; } u += h.toString(16); } return u; };
  const lestI = id => (felles().lest || {})[id] || { n: 0, k: [] };
  // Andelen av hvert kapittel (0 til 1). En side man bladde fort forbi, skal ikke hindre at kapitlet blir ferdig
  const lestKap = (id, antall) => { const k = lestI(id).k || []; return Array.from({ length: antall }, (_, i) => { const p = bits(k[i]) / DELER; return p >= .95 ? 1 : p; }); };
  const lestAndel = (id, antall) => antall ? lestKap(id, antall).reduce((a, b) => a + b, 0) / antall : 0;
  const prosent = p => p >= 1 ? 100 : p > 0 ? Math.max(1, Math.min(99, Math.floor(p * 100))) : 0;
  // Kapittel nummer i (fra 0) er lest fra og til (0 til 1)
  function settLest(id, i, fra, til) { const o = felles(), l = lestI(id), k = [...(l.k || [])]; while (k.length <= i) k.push(""); const ny = lagt(k[i], fra, til); if (ny === k[i]) return false; k[i] = ny; return settFelles({ lest: { ...o.lest, [id]: { n: l.n || 0, k } } }); }
  // Bøker man leste i før dette ble talt: alt fram til stedet man var, regnes som lest
  function foerTelling(bokliste) {
    const o = felles(), s = steder(), lest = { ...o.lest }; let nytt = false;
    for (const B of bokliste) { const x = s[B.id], m = x && /^(\d+)/.exec(x.k); if (!x || lest[B.id]) continue; const i = m ? m[1] - 1 : 0, ledd = B.kap.length + 2 + (B.harOrd ? 1 : 0) + (B.sett && B.sett.length ? 1 : 0); lest[B.id] = { n: 0, k: m ? B.kap.slice(0, i + 1).map((_, j) => lagt("", 0, j < i ? 1 : Math.max(0, Math.min(1, (x.p || 0) * ledd - i - 1)))) : [] }; nytt = true; }
    if (nytt) settFelles({ lest });
  }
  // Start på nytt. Merkene i boka blir liggende, hvis de ikke også skal bort. Gir en funksjon som angrer
  function nullstill(ider, ogMerker) {
    const naa = Date.now(), o = felles(), s = steder(), da = ider.map(id => [id, lestI(id), s[id], ogMerker ? alle(id) : []]), sted = { ...o.sted, ...s }, lest = { ...o.lest };
    for (const [id, l] of da) { sted[id] = { t: naa, x: 1 }; lest[id] = { n: Math.max(naa, (l.n || 0) + 1), k: [] }; } settFelles({ sist: undefined, sted, lest }); if (ogMerker) for (const [id, , , m] of da) if (m.length) endre(id, [], m.map(x => x.id));
    return () => { const o = felles(), t = Date.now(), sted = { ...o.sted }, lest = { ...o.lest }; for (const [id, l, x, m] of da) { lest[id] = { n: Math.max(t, ((lest[id] || {}).n || 0) + 1), k: l.k || [] }; if (x) sted[id] = { ...x, t }; if (m.length) endre(id, m); } settFelles({ sted, lest }); };
  }

  /* ---------- merkene i én bok ---------- */
  const raa = id => { const l = les(nokkel(id), []); return Array.isArray(l) ? l.filter(m => m && m.id) : []; };
  const alle = id => raa(id).filter(m => !m.x);
  function endre(id, legg = [], fjern = []) {
    const naa = Date.now(), m = new Map(raa(id).filter(x => !x.x || naa - x.t < HALVT_AAR).map(x => [x.id, x]));
    fjern.forEach(x => m.set(x, { id: x, t: naa, x: 1 })); legg.forEach(x => m.set(x.id, { ...x, t: naa }));
    return skriv(nokkel(id), [...m.values()].sort((a, b) => a.id < b.id ? -1 : 1));
  }
  // Tilbake til slik det var: for er lista fra alle() før endringen
  const angre = (id, forr) => { const da = new Set(forr.map(m => m.id)); return endre(id, forr, alle(id).filter(m => !da.has(m.id)).map(m => m.id)); };
  // Hvor i boka et merke står, så lista følger boka
  const plass = k => { const m = /^(\d+)([A-Z]?)(\.s)?$/.exec(k); return m ? +m[1] * 100 + (m[3] ? 99 : m[2] ? m[2].charCodeAt(0) - 64 : 0) : { innhold: 0, fasit: 1e5, ord: 1e5 + 1, maal: 1e5 + 2 }[k] ?? 1e6; };
  const sortert = id => alle(id).sort((a, b) => plass(a.k) - plass(b.k) || a.a - b.a);

  /* ---------- teksten i en del av boka, som én lang rekke tegn ----------
     Knapper og svar er ikke med. En figur teller som ett tegn (￼), så den kan være et sted, og mellom to avsnitt står det et linjeskift. Endres reglene her, flytter merkene seg: finn() leter
     da opp teksten på nytt, men bare når sitatet er det samme. */
  const UTE = "button,annotation,i[data-side],.omer,.slutt,script,style", FIGUR = "svg,.simb,.utf,img", BLOKK = /^(P|LI|H\d|TD|TH|TR|DIV|FIGURE|FIGCAPTION|SECTION|HEADER|ASIDE|ARTICLE|OL|UL|DT|DD|BLOCKQUOTE|TABLE|NAV|A)$/;
  const MELLOM = { mfrac: "/", msup: "^" };   // så en brøk ikke blir «34» i et sitat
  function strom(noder) {
    const ledd = [], av = new Map(); let txt = "";
    const ta = (n, s, figur) => { const l = { n, a: txt.length, l: s.length, figur }; ledd.push(l); av.set(n, l); txt += s; };
    const gaa = n => {
      if (n.nodeType === 3) { if (n.data) ta(n, n.data); return; }
      if (n.nodeType !== 1 || n.matches(UTE)) return; if (n.matches(FIGUR)) return ta(n, "￼", true);
      const tegn = MELLOM[n.tagName.toLowerCase()]; [...n.childNodes].forEach((c, i) => { if (i === 1 && tegn) txt += tegn; gaa(c); }); if ((BLOKK.test(n.tagName) || n.matches(".b-nr,.b-abc>b")) && txt && !/\s$/.test(txt)) txt += n.tagName === "B" ? " " : "\n";
    };
    noder.forEach(gaa); return { ledd, txt, av };
  }
  // Leddet som har tegn nummer a, eller det neste (linjeskiftene hører ikke til noe ledd)
  function leddVed(S, a) { let v = 0, h = S.ledd.length - 1; while (v < h) { const m = (v + h) >> 1; if (S.ledd[m].a + S.ledd[m].l > a) h = m; else v = m + 1; } return v; }
  // Finner merket igjen i teksten: [fra, til], eller null når teksten er borte
  function finn(S, m) {
    const s = m.s || ""; if (!s || S.txt.startsWith(s, m.a)) return [m.a, Math.max(m.a, m.e || m.a)];
    let best = -1; for (let i = S.txt.indexOf(s); i >= 0; i = S.txt.indexOf(s, i + 1)) if (best < 0 || Math.abs(i - m.a) < Math.abs(best - m.a)) best = i;
    return best < 0 ? null : [best, best + Math.max(0, (m.e || m.a) - m.a)];
  }
  // Teksten i et merke, slik den vises
  const pen = s => String(s || "").replace(/￼/g, " ").replace(/\u00ad/g, "").replace(/\s+/g, " ").trim();
  // Trekker et område fra et annet: det som er igjen
  const minus = ([a, e], [x, y]) => [[a, Math.min(e, x)], [Math.max(a, y), e]].filter(([p, q]) => q > p);
  // Strekene i en tegning som tekst: første punkt og så hvor langt det er til det neste
  const pakkStrek = p => p.map(([x, y], i) => [Math.round(x) - (i && Math.round(p[i - 1][0])), Math.round(y) - (i && Math.round(p[i - 1][1]))].join(" ")).join(" ");
  const lesStrek = s => { const t = String(s).split(" ").map(Number), ut = []; let x = 0, y = 0; for (let i = 0; i + 1 < t.length; i += 2) { x += t[i] || 0; y += t[i + 1] || 0; ut.push([x, y]); } return ut; };
  // Tar bort punkter som ikke synes på formen
  function forenkle(p, tol) {
    const behold = new Uint8Array(p.length), ko = [[0, p.length - 1]]; behold[0] = behold[p.length - 1] = 1;
    while (ko.length) { const [a, e] = ko.pop(), [x, y] = p[a], dx = p[e][0] - x, dy = p[e][1] - y, l = Math.hypot(dx, dy); let m = tol, v = 0; for (let i = a + 1; i < e; i++) { const px = p[i][0] - x, py = p[i][1] - y, d = l ? Math.abs(px * dy - py * dx) / l : Math.hypot(px, py); if (d > m) { m = d; v = i; } } if (v) { behold[v] = 1; ko.push([a, v], [v, e]); } }
    return p.filter((_, i) => behold[i]);
  }
  const plassBrukt = () => { let n = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith("skuff-bok-")) n += localStorage.getItem(k).length; } return n; };
  return { lestKap, lestAndel, prosent, settLest, foerTelling, nullstill, pakkStrek, lesStrek, forenkle, plassBrukt, felles, settFelles, steder, settSted, alle, sortert, endre, angre, plass, strom, leddVed, finn, pen, minus, nyId, nokkel, LAGER };
})();
// Linja under navnet på et kapittel, i innholdet
const lestKapH = p => p > 0 ? `<i class="lestk${p >= 1 ? " ferdig" : ""}" style="--p:${p}" role="img" aria-label="${p >= 1 ? "Lest" : MERKER.prosent(p) + " prosent lest"}"></i>` : "";
if (typeof module !== "undefined") module.exports = MERKER;
