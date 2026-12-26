/* Det leseren husker i lærebøkene: hvor du var, bokmerker, fargemerker og notater. Alt ligger på brukeren (SPILL og flett() i /konto.js).

   skuff-boker-v1     { fag, tekst, sted: { "<bok>": { k, a, p, t } } }         stedet der man sluttet i hver bok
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
  const steder = () => { const o = felles(), m = /^(.+)-(\d+[A-Z]?|fasit|ord|maal)$/.exec(o.sist || ""), s = { ...o.sted }; if (m && !s[m[1]]) s[m[1]] = { k: m[2], a: 0, p: 0, t: 1 }; return s; };
  const settSted = (id, s) => settFelles({ sist: undefined, sted: { ...steder(), [id]: { ...s, t: Date.now() } } });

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
  return { pakkStrek, lesStrek, forenkle, plassBrukt, felles, settFelles, steder, settSted, alle, sortert, endre, angre, plass, strom, leddVed, finn, pen, minus, nyId, nokkel, LAGER };
})();
if (typeof module !== "undefined") module.exports = MERKER;
