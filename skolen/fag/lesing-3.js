/* Stjernereisen: lesing, 3. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/lesing-3.js. */
{
/* ---------- Hjelpere ---------- */
// Utsnitt av en liste som er ordnet fra lett til vanskelig
const vindu = (l, n, b = .4) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(4, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
// En hel setning med fargede ord på én linje: setn(["Er is ", ["varm", "rod"], "?"])
const setn = (d, s = 30) => { const l = d.map(x => Array.isArray(x) ? x : [x]), b = Math.max(180, l.map(x => x[0]).join("").length * s * .58 + 20); return F.svg(b, s * 1.5, `<text x="${rd(b / 2)}" y="${rd(s * 1.05)}" font-size="${s}" font-weight="800" text-anchor="middle" style="white-space:pre">${l.map(([t, f]) => `<tspan fill="${f ? FARGE[f] : "var(--ink)"}">${escT(t)}</tspan>`).join("")}</text>`, { maks: b }); };
const storT = (t, s = 30) => `<div style="font-size:${s}px;font-weight:800;line-height:1.35;text-align:center;max-width:480px">${T(t)}</div>`;
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1), liten1 = s => /^(Emma|Marius|Per|Jonas) /.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const andre = (r, l, n, ikke = () => false) => r.bland(l).filter(x => !ikke(x)).slice(0, n);
const deler = t => t.split("|");
// Deler en tekst i linjer
const bryt = (t, m) => { const ut = [""]; String(t).split(" ").forEach(o => { const l = ut[ut.length - 1]; if (l && (l + " " + o).length > m) ut.push(o); else ut[ut.length - 1] = l ? l + " " + o : o; }); return ut; };
const erE = t => /\p{Extended_Pictographic}|\u20e3/u.test(t);
// Kort med bilde og ord på rad: [["🏠", ["h", ["us", "rod"]]], "→", …]. Ordet kan ha farge på deler.
const kort = (l, { d = .1, p = .55, s = 27 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 64, k, { s: 32, f: "graa" }), d + i * p); x += 36; return; }
    const [e, o] = k, dl = (Array.isArray(o) ? o : [o || ""]).map(q => Array.isArray(q) ? q : [q]), lengde = dl.reduce((a, q) => a + q[0].length, 0), w = Math.max(84, lengde * s * .6 + 18);
    ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${o ? 116 : 84}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + (erE(e) ? `<text x="${rd(x + w / 2)}" y="63" font-size="48" text-anchor="middle">${e}</text>` : F.tx(x + w / 2, 64, e, { s: 46, f: "lilla" })) + (o ? `<text x="${rd(x + w / 2)}" y="104" font-size="${s}" font-weight="800" text-anchor="middle">${dl.map(([t, f]) => `<tspan fill="${fv(f)}">${escT(t)}</tspan>`).join("")}</text>` : ""), d + i * p); x += w + 10;
  });
  return F.svg(x, l.some(k => typeof k !== "string" && k[1]) ? 126 : 94, ut, { maks: Math.min(560, x * 1.15) });
};
// Snakkebobler: [["🐻", "tekst"], …]. Annenhver står til høyre, som i en tegneserie.
const snakk = (l, { d = .1, p = 1.1, m = 27 } = {}) => {
  let y = 6, ut = "";
  l.forEach(([e, t], i) => {
    const li = bryt(t, m), h = li.length * 22 + 18, w = Math.max(60, Math.max(...li.map(q => [...q].reduce((s, c) => s + (/[mwæMW]/.test(c) ? 1.5 : /[ijlt.,!' ]/.test(c) ? .6 : 1), 0))) * 10.2 + 26), hoyre = i % 2, bx = hoyre ? 308 - w : 72, H = Math.max(h, 52);
    ut += A.inn(`<text x="${hoyre ? 344 : 34}" y="${y + H / 2 + 16}" font-size="46" text-anchor="middle">${e}</text><path d="M${hoyre ? 306 : 74} ${y + H / 2 - 7}l${hoyre ? 14 : -14} 9 ${hoyre ? -14 : 14} 7z" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${rd(bx)}" y="${rd(y + (H - h) / 2)}" width="${rd(w)}" height="${h}" rx="15" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + li.map((q, j) => F.tx(bx + w / 2, y + (H - h) / 2 + 24 + j * 22, q, { s: 18, v: 600 })).join(""), d + i * p); y += H + 12;
  });
  const B = l.length > 1 ? 380 : Math.min(380, 90 + Math.max(...bryt(l[0][1], m).map(q => q.length)) * 10.4); return F.svg(B, y, ut, { maks: B * 1.2 });
};
// En bokside der noen setninger får gul strek etter tur: ["vanlig", ["merket"], …]
// Omtrentlig bredde på fet tekst i størrelse 17,5, så merkingen dekker hele ordet
const bokb = t => [...t].reduce((s, c) => s + (/[mwMW]/.test(c) ? 16 : /[iljI.,:;!'|]/.test(c) ? 5.4 : /[frt ()«»-]/.test(c) ? 7 : /[A-ZÆØÅæ]/.test(c) ? 12.8 : 10.2), 14);
const side = (l, { d = .5, p = 1.1, tittel, m = 35 } = {}) => {
  let y = tittel ? 48 : 22, ut = tittel ? F.tx(20, 32, tittel, { s: 20, a: "start", v: 800 }) : "", k = 0;
  l.forEach(q => { const mk = Array.isArray(q), li = bryt(mk ? q[0] : q, m); li.forEach(t => { if (mk) ut += A.voks(`<rect x="14" y="${y - 3}" width="${Math.min(334, bokb(t))}" height="23" rx="6" fill="#ffd23f" opacity=".75"/>`, "hoyre", d + k * p, .6); ut += `<text x="20" y="${y + 14}" font-size="17.5" font-weight="${mk ? 800 : 600}" fill="${mk ? "#1d1a2f" : "var(--ink)"}">${escT(t)}</text>`; y += 25; }); if (mk) k++; y += 3; });
  return F.svg(360, y + 10, `<rect x="4" y="4" width="352" height="${y + 2}" rx="12" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + ut, { maks: 460 });
};
// Spørsmål til tekster. Flere svar skilles med |
const HT = "Les teksten en gang til. Let etter ord fra spørsmålet.";
const V = (sp, svar, feil, losning, hint = HT) => ({ type: "valg", sp, svar, feil: deler(feil), losning, hint });
const JN = (sp, ja, losning, hint = HT) => ({ type: "valg", sp, valg: ["Ja", "Nei"], svar: ja ? "Ja" : "Nei", losning, hint });
const RK = (sp, l, losning, hint = "Hva må ha skjedd før det andre kunne skje?") => ({ type: "rekke", sp, svar: deler(l), losning, hint });
const FL = (sp, rette, feil, losning, hint = "Det er flere enn ett riktig svar.") => ({ type: "flervalg", sp, riktige: deler(rette), feil: deler(feil), losning, hint });

// Tekstbank i kortform: «## Tittel | bilde | nivå 1–5», så teksten, så én linje per spørsmål: «V: spørsmål | svar | feil | feil // løsning // hint». Har spørsmålet eget hint, må man tenke selv.
// V valg · J ja/nei · R rekkefølge · F flere riktige (riktig | riktig || feil) · P par (a = b) · S sorter (kurv: ting; ting) · U fyll inn [riktig/feil], ny linje med ¶ · M trykk på setningen (* foran den riktige) · T skriv svaret
const dl = (s, t) => String(s).split(t).map(x => x.trim());
const LESQ = {
  V: ([sp, svar, ...feil]) => ({ type: "valg", sp, svar, feil }), J: ([sp, svar]) => ({ type: "valg", sp, valg: ["Ja", "Nei"], svar }), R: ([sp, ...svar]) => ({ type: "rekke", sp, svar }),
  F: ([sp, ...l]) => { const [a, b] = dl(l.join("|"), "||"); return { type: "flervalg", sp, riktige: dl(a, "|").filter(Boolean), feil: dl(b, "|").filter(Boolean) }; }, P: ([sp, ...l]) => ({ type: "par", sp, par: l.map(x => dl(x, " = ")) }),
  S: ([sp, ...l]) => ({ type: "sorter", sp, kurver: l.map(x => dl(x, ": ")[0]), ting: l.flatMap((x, i) => dl(x.slice(x.indexOf(": ") + 2), ";").map(t => [t, i])) }), U: ([sp, tekst]) => ({ type: "fyll", sp, tekst: tekst.replace(/ ¶ /g, "\n").replace(/\[[^\]]+\]/g, m => m.replace(/\//g, "|")) }),
  M: ([sp, ...l]) => ({ type: "merk", sp, biter: l.map(x => x.replace(/^\*(?!\*)/, "")), svar: l.flatMap((x, i) => /^\*(?!\*)/.test(x) ? [i] : []) }), T: ([sp, ...svar]) => ({ type: "tekst", sp, svar, haand: false })
};
const HINT = { V: "Les teksten en gang til. Let etter ord fra spørsmålet.", J: "Finn stedet i teksten der det står.", R: "Følg teksten ovenfra. Hva kommer aller først?", F: "Det er flere enn ett riktig svar.", P: "Begynn med det du er sikrest på.", S: "Ta ett kort om gangen, og se etter i teksten.", U: "Les hele setningen med ordet på plass.", M: "Les én setning om gangen, og tenk på spørsmålet.", T: "Svaret er et ord som står i teksten." };
const tekster = s => s.trim().split(/\n(?=## )/).map(b => { const l = b.split("\n"), [t, e, niv] = dl(l[0].slice(3), "|"), k = l.findIndex(x => /^[VJRFPSUMT]: /.test(x)); return { t, e, niv: +niv || 3, x: l.slice(1, k).join("\n").trim(), sp: l.slice(k).filter(Boolean).map(q => { const [a, losning, hint] = dl(q.slice(3), " // "); return { ...LESQ[q[0]](q[0] === "F" ? a.split(/ \| (.*)/s) : dl(a, " | ")), losning, hint: hint || HINT[q[0]] }; }) }; }).sort((a, b) => a.niv - b.niv);
// Gamle og nye tekster i rekkefølge fra lett til vanskelig. «## Tittel» uten tekst legger flere spørsmål til en gammel tekst.
const alleT = (gamle, s) => { const g = gamle.map((t, i) => ({ ...t, niv: t.niv || 1 + i * 4 / Math.max(1, gamle.length - 1), sp: t.sp.slice() })); tekster(s).forEach(t => { const f = !t.x && g.find(q => q.t === t.t); if (f) f.sp.push(...t.sp); else g.push(t); }); return g.sort((a, b) => a.niv - b.niv); };
const VANLIG = new Set(Object.values(HINT));
// En tekst på riktig nivå. Lett: mest det som står i teksten. Vanskelig: mest det man må tenke seg til.
const lesG = (l, n, r, { maks = n > 4 ? 5 : 4, b = .45, fig } = {}) => { const t = r.av(vindu(l, n, b)), tenk = q => q.hint && !VANLIG.has(q.hint), a = r.bland(t.sp.filter(tenk)), c = r.bland(t.sp.filter(q => !tenk(q))), valgt = new Set([...a.slice(0, [1, 1, 2, 3, 4][n - 1]), ...c, ...a].slice(0, 99)), ut = [...valgt].slice(0, maks); return { passasje: { tittel: t.t, tekst: t.x, fig: fig ? fig(t) : t.f ? t.f() : t.e ? em(t.e) : undefined }, deler: t.sp.filter(q => ut.includes(q)) }; };
const linjer = t => t.split("\n").map(s => s.split("|"));

/* ---------- Ordbanker ---------- */
// Små gåter i hverdagen. Setningene skilles med /, og * står foran sporene.
const SPOR3 = linjer(`*Sofia hoppet i en vanndam. / Hun hadde på seg gule støvler. / Nå skulle hun hjem.|Hvordan har været vært?|Det har regnet|Det har snødd|Det har vært tørt i flere uker
Pappa satte fra seg kurven. / *Han tørket jord av hendene. / *Kurven var full av gulrøtter.|Hvor har pappa vært?|I kjøkkenhagen|På kontoret|På fotballkamp
Linh lukket boka stille. / *Hun la en finger på munnen. / Så gikk hun ut på tå.|Hva mener Linh med fingeren?|Vær stille|Kom hit|Jeg er tørst
Omar åpnet døra. / *«Overraskelse!» ropte alle. / *Taket var fullt av ballonger.|Hva har de laget til Omar?|En fest|En prøve|En ny seng
*Bussen kjørte rett forbi. / Astrid så på klokka. / *Nå måtte hun vente i en halv time.|Hva hadde skjedd?|Hun rakk ikke bussen|Hun gikk av bussen|Hun kjørte bussen
Mamma tok på seg briller. / Hun trædde tråden gjennom nåløyet. / *Buksa til Isak hadde hull på kneet.|Hva skulle mamma gjøre?|Lappe buksa|Strikke en lue|Lese avisa
Det var stille i klasserommet. / Alle så på døra. / *Da den nye jenta kom inn, holdt hun hardt i sekken sin.|Hvordan hadde den nye jenta det?|Hun var spent og litt redd|Hun kjedet seg|Hun var sint på de andre i klassen
*Bestefar flyttet lampa nærmere. / Han satt i den gode stolen sin. / *«De trykker bokstavene så små nå for tiden», mumlet han.|Hva er det egentlig som er problemet?|Han ser dårlig|Avisa er gammel|Lampa er ødelagt
Isbilen stoppet på hjørnet. / *Alle barna løp ut og stilte seg i en lang rekke. / *Lenge etter kom Per tilbake uten is, men med alle pengene i lomma.|Hvorfor kjøpte ikke Per is?|Køen var kanskje for lang|Han hadde glemt pengene hjemme|Isbilen hadde ikke stoppet i gata
*Noor så på kartet for fjerde gang. / Stien delte seg i tre. / *«Var det ved den store steinen vi skulle til venstre?» spurte hun.|Hva har skjedd?|De har gått seg bort|De er kommet fram|De har mistet kartet
Marius bar kaka inn. / *På gulvet lå skoen til lillebror. / Ett sekund senere var det krem på veggen.|Hva skjedde?|Marius snublet|Marius kastet kaka|Kaka var for tung for bordet
Hver dag klokka tre satte Bamse seg ved porten. / *Så kom skolebussen rundt svingen. / Halen begynte å gå.|Hva venter Bamse på?|At barnet skal komme hjem fra skolen|At postbudet skal komme med en ny pakke|At det skal bli mat i skåla
«Nydelig», sa tante Eva og la fra seg gaffelen. / *Fisken lå nesten urørt på tallerkenen. / Hunden under bordet slikket seg om munnen.|Hva synes tante Eva egentlig?|Hun likte ikke fisken|Hun elsket fisken|Hun hadde spist opp alt
*Naboen hadde trukket for gardinene. / *Posten lå i en haug under postkassa. / Det var en helt vanlig tirsdag.|Hva er mest sannsynlig?|Naboen er bortreist|Naboen har fått ny hund|Naboen har bursdag
Adam leste brevet to ganger. / *Så brettet han det sammen og la det i lomma nærmest hjertet. / Han smilte hele veien hjem.|Hva slags brev var det nok?|Et som betydde mye for ham|En regning|Et brev han hadde fått ved en feil
Lærer Aas skrev et langt regnestykke på tavla. / *Alle bladde i bøkene og unngikk å se opp. / Til slutt nyste noen.|Hvorfor så ingen opp?|De var redde for å bli spurt|De hadde sovnet|De hadde regnet ferdig alle sammen
*Sola sto lavt. / Barna spilte ball på plenen. / *Mor ropte fra trappa at maten sto på bordet.|Når på dagen er det?|Om kvelden|Midt på dagen|Midt på natta
Ingen ville sitte på den stolen. / *Den så helt vanlig ut, men den som satte seg, reiste seg fort igjen. / *Det sto en bøtte maling ved siden av.|Hva er galt med stolen?|Den er nymalt og våt|Den er for høy for barn|Den er varm
*Emmas side av rommet var helt tom nå. / *Bare et lyst felt på veggen viste hvor plakaten hadde hengt. / Søsteren satt på senga og så på klokka.|Hva har skjedd?|Emma har flyttet ut|Emma har kjøpt ny plakat|Emma har mistet noe
*«Så synd at du ikke kunne komme», sa Leon. / Han så på den fjerde kakebiten. / Så satte han den i kjøleskapet.|Hvem er den fjerde kakebiten til?|Den som ikke kom|Leon selv|Kjøleskapet
Fiskeren sto på brygga med kaffekoppen. / *Måkene fløy inn over land. / *«Vi blir hjemme i dag», sa han og bandt båten med et ekstra tau.|Hva venter fiskeren?|Dårlig vær|Mye fisk|Besøk
*Hver gang telefonen ringte, spratt hun opp. / Hver gang gikk hun sakte tilbake til stolen. / «Bare en selger», sa hun.|Hvordan har hun det?|Hun venter på en viktig telefon|Hun er lei av å snakke i telefonen|Hun er redd for telefoner
Kokken smakte på suppa. / *Han rynket på nesa og så på den tomme saltbøssa. / Så satte han vann på en ny kjele.|Hva hadde skjedd?|Han hadde hatt i altfor mye salt|Han hadde glemt å ha salt i suppa|Han var ikke sulten
«Jeg er slett ikke trøtt», sa Ella. / *Hun la hodet på armlenet, bare et øyeblikk. / *Da pappa bar henne inn, protesterte hun ikke.|Hvorfor protesterte hun ikke?|Hun sov|Hun var sur|Hun ville bæres
Alle klappet for Mikkel. / *Han smilte, men så bort på Jonas, som hadde sprunget like fort og snublet på målstreken. / *«Du burde hatt den», hvisket han og ga ham medaljen.|Hva synes Mikkel?|At det ikke var helt rettferdig|At medaljen var stygg|At Jonas løp for sakte til å få premie
Kofferten sto fortsatt i gangen da bestemor kom inn. / «Jeg tenkte jeg skulle bli til lørdag», sa hun. / *Mamma og pappa så på hverandre. Det var søndag.|Hva tenker mamma og pappa nok?|At det var lenge|At det var for kort tid|At hun hadde glemt kofferten`);
const HVEMSI3 = `Kan jeg få se billetten?=en konduktør;Gap høyt! Nå kjenner vi etter hull.=en tannlege;Skru av motoren og vis meg førerkortet.=en politibetjent;Vil du ha skummet melk i kaffen?=en på kafé;Boka må leveres tilbake om tre uker.=en bibliotekar;Vi lander om ti minutter. Fest setebeltet!=en flyger;Skal jeg ta mer av i nakken?=en frisør;Finn fram matteboka, alle sammen.=en lærer;Hold deg helt i ro, så tar jeg bildet.=en fotograf;Vannlåsen er tett, så jeg må skru opp røret.=en rørlegger;Kom igjen, to runder til! Så tøyer vi.=en trener;Pust dypt inn, så lytter jeg på lungene.=en lege;Det blir 89 kroner. Vil du ha pose?=en i butikken;Mjau. Skåla er tom.=en katt;Slangen er klar, vi går inn!=en brannkonstabel;Sauene må ned fra fjellet før snøen kommer.=en bonde;Trekk et kort. Er det hjerter ti?=en tryllekunstner;I morgen blir det sol i øst og regn i vest.=en værmelder`.split(";").map(x => x.split("="));
// Ordet|betydning|riktig brukt|galt brukt|galt brukt
const ORDB3 = linjer(`leken|liker å leke|Den lekne kattungen løp etter ballen.|Den lekne steinen lå i ro i hundre år.|Vi spiste en leken suppe til middag.
smal|ikke bred|Vi gikk på rekke, for stien var smal.|Stien var så smal at to busser kunne møtes.|Suppa var smal og varm.
forlatt|noe ingen er i lenger|Det forlatte huset hadde ingen beboere.|Det forlatte huset var fullt av gjester.|Han var forlatt fordi han hadde alle vennene rundt seg.
overfylt|for fullt|Heisen var overfylt, så vi tok trappa.|Heisen var overfylt, for ingen var der.|Koppen var overfylt og helt tom.
nattaktiv|våken om natta|Ugla er nattaktiv og jakter i mørket.|Han er nattaktiv og sover hele natta.|Blomsten er nattaktiv fordi den er blå.
nøle|vente fordi man er usikker|Hun nølte litt før hun hoppet i vannet.|Hun nølte og svarte med en gang, helt sikker.|Steinen nølte i tre hundre år.
solid|sterk og varer lenge|Broen er solid og tåler store lastebiler.|Broen er så solid at den faller sammen.|Han hvisket så solid at ingen hørte det.
kresen|liker bare noen få ting|Lillebror er kresen og spiser bare pasta.|Lillebror er kresen og spiser alt han får.|Bilen er kresen fordi den er rød.
uavgjort|like mange poeng|Kampen endte uavgjort, 2–2.|Kampen endte uavgjort, 5–1.|Banen var uavgjort og helt grønn.
nøyaktig|helt riktig|Klokka er nøyaktig tre, ikke ett sekund mer.|Klokka er nøyaktig en eller annen gang på dagen.|Vi gikk en nøyaktig tur og visste ikke hvor lang den var.
beskjeden|skryter ikke|Hun er så beskjeden at hun ikke fortalte at hun vant.|Hun er så beskjeden at hun skrøt hele dagen.|Fjellet er beskjedent og over to tusen meter høyt.
gjerrig|vil ikke dele|Den gjerrige kongen ga ikke bort en eneste krone.|Den gjerrige kongen ga gull og gaver til alle han møtte.|Det var gjerrig vær, så vi tok på oss lue.
smidig|kan bøye og sno seg lett|Den smidige katten snodde seg gjennom gjerdet.|Den smidige døra var stiv og ville ikke bevege seg.|Middagen var smidig og litt for salt.
øde|uten mennesker|På den øde øya fantes det ingen hus.|I den øde byen var gatene fulle av folk.|Bollene var øde og nybakte.
stupbratt|nesten rett opp og ned|De måtte klatre opp det stupbratte fjellet.|De syklet lett over den stupbratte, helt flate sletta ved sjøen.|Tida gikk stupbratt i dag.
påstå|si at noe er sant|Per påsto at han hadde sett en ulv.|Per påsto en bolle i ovnen.|Per påsto helt stille uten å mene noe.
lydig|gjør det den får beskjed om|Den lydige hunden satte seg da jeg sa «sitt».|Den lydige hunden stakk av hver gang jeg ropte på den.|Den lydige vinteren var kald.
sjelden|skjer ikke ofte|Det er sjelden vi ser ørn her, bare én gang i året.|Det er sjelden vi pusser tennene, bare to ganger hver dag.|Det er sjelden mørkt om natta om vinteren.
gradvis|litt etter litt|Det ble gradvis lysere utover morgenen.|Det smalt gradvis på ett sekund.|Broren min er gradvis åtte år gammel.
tydelig|lett å se eller høre|Skriv tydelig, så alle kan lese det.|Han mumlet så tydelig at ingen forsto.|Vi spiste tydelig brød til frokost.
bekymret|redd for at noe er galt|Mor ble bekymret da vi ikke kom hjem.|Mor var bekymret og sov godt hele natta.|Pizzaen var bekymret og stekt.
undersøke|finne ut mer om|Forskerne undersøkte isen for å se hvor gammel den var.|Forskerne undersøkte steinen uten å se på den eller røre den.|Vi undersøkte fort til skolen i dag.
avslå|si nei til|Hun avslo invitasjonen fordi hun var syk.|Hun avslo gjerne invitasjonen og kom på festen.|Hun avslo lampa da hun la seg.
plutselig|uten at noen ventet det|Plutselig smalt det, og alle skvatt.|Plutselig gikk det sakte og rolig hele uka, slik vi hadde ventet.|Vi har en plutselig hund med brun pels.`);
// Ord med to betydninger: ordet|betydning 1|betydning 2|setninger til 1|setninger til 2
const TOB3 = linjer(`mus|dyret|datamaskinen|Katten fanget ei mus.;Ei mus bor bak veggen.|Klikk to ganger med musa.;Musa trenger nytt batteri.
krone|penger|på hodet|Boka kostet én krone.;Jeg fant ei krone på gata.|Dronningen satte på seg krona.;Krona var pyntet med røde steiner.
blad|på et tre|til å lese|Et gult blad falt til bakken.;Larven spiste hele bladet.|Vi kjøpte et blad om hester.;Bladet kommer ut hver uke.
ball|leken|festen|Han sparket ballen i mål.;Ballen er tom for luft.|Askepott danset på ballet.;Alle på ballet hadde fine klær.
tenner|i munnen|gjør opp ild|Hun pusser tennene.;Haien har mange tenner.|Han tenner et lys.;Mor tenner i peisen.
nett|til å fange|internett|Fiskeren dro opp nettet.;Edderkoppen satt i nettet.|Vi søkte på nettet.;Nettet er tregt i dag.
gift|farlig stoff|har mann eller kone|Noen sopper har gift i seg.;Ikke drikk, det er gift!|De ble gift i juni.;Tante Ida er gift med Leo.
maler|den som maler hus|knuser til mel|Maleren hadde hvit hatt.;Maleren satte opp stigen.|Mølla maler korn.;Kverna maler kaffebønner.
dekk|på sykkelen|på båten|Dekket mitt punkterte.;Pump opp dekket på sykkelen.|Vi sto på dekk og så på måkene.;Sjøfolkene vasket dekket på skipet.
rot|under planten|uorden|Rota suger vann fra jorda.;Gulrota er ei rot.|For et rot på rommet!;Rydd opp i rotet ditt.
bær|frukt vi plukker|løft og gå|Vi plukket røde bær.;Fuglen spiste et bær.|Bær posen inn, er du snill.;Bær meg, pappa!
løper|er rask til beins|lang matte|Hun er en rask løper.;Løperen kom først i mål.|Den røde løperen lå i trappa.;Vi rullet ut en løper i gangen.`).map(x => ({ o: x[0], b: [x[1], x[2]], s: [x[3].split(";"), x[4].split(";")] }));
const TRYKK3 = `Jeg ba om [melk], ikke [saft].;Det er [min] lue, ikke [din]!;Vi skal [gå], ikke [løpe].;Hun bor i [tredje] etasje, ikke i [fjerde].;Katten ligger [på] senga, ikke [under] den.;Møtet er på [tirsdag], ikke på [torsdag].;Jeg vil ha den [store] boka, ikke den [lille].;Jeg sa [hund], ikke [hånd].;Han er ikke [åtte] år, han er [ni].;Vi har [spist], men vi har ikke [ryddet].;Jeg er ikke [sint], bare [trøtt].;I går var det [sol], ikke [regn].;Det var [Ali] som vant, ikke [Emil].`.split(";");
const TEGN3 = `Hvor har du lagt nøklene[?/./!];Pass deg for bilen[!/?/,];I dag er det tirsdag[./?/!];Hjelp, det brenner[!/?/,];Når kommer bussen[?/!/,];Katten sover på stolen[./?/!];Kan du sende meg smøret[?/!/.];Hurra, vi vant[!/?/,];Jeg har to brødre[./?/!];Hvorfor er himmelen blå[?/./!];Stopp med en gang[!/?/,];Bestefar bor i Bodø[./?/!];Vil du være med hjem[?/./!];Au, det gjorde vondt[!/?/,]`.split(";").map(x => x.replace(/\[(.+)\/(.+)\/(.+)\]/, "[$1|$2|$3]"));
/* ---------- Les med flyt ---------- */
const FLYT3 = linjer(`Katten sover i sofaen.|Katten sover på sofaen.|Kattene sover i sofaen.
Vi skal på tur i morgen.|Vi skal på tur om morgenen.|Vi skulle på tur i morgen.
Bestemor har tre hunder.|Bestemor har tre hender.|Bestefar har tre hunder.
Bussen kommer om ti minutter.|Bussen kom om ti minutter.|Bussene kommer om to minutter.
Jeg glemte lua på skolen.|Jeg glemte luka på skolen.|Jeg gjemte lua på skolen.
Hun spiste is på stranda.|Han spiste is på stranda.|Hun spiser is på stranda.
Læreren leste en morsom bok.|Læreren leste en morsom sak.|Læreren leser en morsom bok.
Ugla satt stille i treet.|Uglene satt stille i treet.|Ugla satt stille ved treet.
Månen lyste over fjellet.|Månen lyser over fjellet.|Månen lyste under fjellet.
Noen hadde spist opp grøten min.|Ingen hadde spist opp grøten min.|Noen hadde spist opp grøten din.
Det bor en rev bak låven.|Det bor en rev ved låven.|Det bodde en rev bak låven.
Skoene mine er fulle av sand.|Skoene mine er fulle av vann.|Skoen min er full av sand.
Isen smeltet før jeg fikk smake.|Isen smelter før jeg får smake.|Isen smeltet før jeg fikk snakke.
Vi fant en gammel nøkkel på loftet.|Vi fant en gammel knokkel på loftet.|Vi fant en gammel nøkkel i loftet.
Tante Rosa synger høyt i dusjen.|Tante Rosa sang høyt i dusjen.|Tante Rosa synger høyt i bussen.
Hvem har lagt en frosk i senga mi?|Hvem har lagt en frosk i sekken min?|Hvem har laget en frosk i senga mi?
Hesten galopperte over den grønne enga.|Hesten galopperte over den grønne elva.|Hestene galopperte over den grønne enga.
Klokka ringte midt i den beste drømmen.|Klokka ringer midt i den beste drømmen.|Klokka ringte midt i den beste timen.`);
const TONE3 = linjer(`Hysj! Babyen har endelig sovnet.|Lavt, nesten hviskende|Høyt og sint|Gråtende
Heia, heia! Løp! Du klarer det!|Høyt og ivrig|Trøtt og sakte|Hviskende
Kan du … kan du høre det? Det er noe bak døra …|Lavt og litt redd|Høyt og lattermildt|Sint
Hvem har tegnet på bilen min?!|Sint|Søvnig|Glad
Gjesp. Jeg tror jeg legger meg nå.|Trøtt og sakte|Raskt og ivrig|Høyt og sint
Hurra! Det er snø ute! Skynd deg!|Raskt og glad|Trist og sakte|Hviskende
Hamsteren min døde i går.|Stille og trist|Glad og sprudlende|Som en kommentator på en fotballkamp
Ta-da! Her er kaka!|Stolt og høyt|Redd og lavt|Trist
Nå. Går. Du. Og. Rydder.|Strengt, med pause mellom ordene|Fort og utydelig|Syngende
Ha-ha, du har ketsjup på nesa!|Leende|Strengt|Gråtende
Mine damer og herrer! Velkommen til sirkus!|Høyt og flott|Hviskende|Sutrende
Må vi gå heeeele veien?|Sutrende|Stolt|Redd`);
const PAUSE3 = linjer(`Da vi kom fram, / var det helt mørkt.|Da vi / kom fram, var / det helt mørkt.|Da vi kom / fram, var det / helt mørkt.
Den lille hunden / løp etter ballen.|Den lille / hunden løp / etter ballen.|Den / lille hunden løp / etter ballen.
Mormor lo, / og hele båten gynget.|Mormor lo, og hele / båten gynget.|Mormor / lo, og hele båten / gynget.
Hvis det regner, / blir vi hjemme.|Hvis det / regner, blir / vi hjemme.|Hvis / det regner, blir vi / hjemme.
«Kom hit!» / ropte læreren.|«Kom / hit!» ropte læreren.|«Kom hit!» ropte / læreren.
Langt inne i skogen / bodde det en gammel ulv.|Langt inne / i skogen bodde / det en gammel ulv.|Langt inne i / skogen bodde det en / gammel ulv.
Jeg liker epler, / men pærer er best.|Jeg liker / epler, men / pærer er best.|Jeg liker epler, men pærer / er best.
Når klokka ringer, / løper alle ut.|Når klokka / ringer, løper / alle ut.|Når / klokka ringer, løper alle / ut.
Amina tok fram nøkkelen / og låste opp døra.|Amina tok / fram nøkkelen og / låste opp døra.|Amina tok fram / nøkkelen og låste / opp døra.
Under senga / lå det en tøffel og et eple.|Under / senga lå det / en tøffel og et eple.|Under senga lå / det en tøffel / og et eple.`);
ferdighet({
  id: "l3-flyt", fag: "lesing", trinn: 3, kap: "Les med flyt", navn: "Les så det høres fint ut", ikon: "🎙️", om: "Pauser, tonefall og ord som henger sammen. Slik blir lesingen levende.",
  forklar: () => [
    { t: "Å lese med **flyt** er å lese slik vi snakker. Ikke ett og ett ord, som en robot.", f: snakk([["🤖", "Jeg. Vil. Ha. Pizza."], ["🧒", "Jeg vil ha pizza!"]]) },
    { t: "Les ord som hører sammen, i ett drag. Ta en liten pause mellom gruppene.", f: F.svg(330, 84, A.inn(`<rect x="8" y="8" width="150" height="34" rx="9" fill="${FARGE.bla}" opacity=".25"/>` + F.tx(83, 32, "Da vi kom fram,", { s: 18 }), .2) + A.inn(`<rect x="172" y="42" width="150" height="34" rx="9" fill="${FARGE.gronn}" opacity=".25"/>` + F.tx(247, 66, "var det mørkt.", { s: 18 }), 1.3)) },
    { t: "Tegnene forteller hvor du skal puste. **Komma** er en liten pause. **Punktum** er en lengre pause.", f: F.brikker([",", ".", "?", "!"], { s: 34 }) },
    { t: "Hva **sier** teksten? La stemmen passe til. «Hysj, babyen sover!» kan du ikke rope!", f: snakk([["😠", "HYSJ!!! BABYEN SOVER!!!"], ["👶", "Uææææ!"]], { m: 12 }) },
    { t: "Triks: Les den samme teksten **tre ganger**. Første gang leser du riktig, andre gang fort, tredje gang flott.", f: F.brikker(["riktig", "fort", "flott"], { s: 22 }) }
  ],
  oppgave(n, r) {
    const t = r.av([[0, 0, 1, 3], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 2, 3, 4, 4]][n - 1]);
    if (t === 3) { const l = r.trekk(TEGN3, [1, 1, 2, 2, 3][n - 1]); return { type: "fyll", sp: l.length > 1 ? "Hvilke tegn passer **best**? Hør på stemmen inni deg." : "Hvilket tegn passer **best**? Hør på stemmen inni deg.", tekst: l.join("\n"), hint: "Spør setningen om noe? Roper den? Eller forteller den bare?", losning: "**?** når du spør, **!** når du roper, og **.** når du bare forteller." }; }
    if (t === 4) { const s = r.av(TRYKK3), m = [...s.matchAll(/\[(.+?)\]/g)].map(x => x[1]); return { type: "merk", sp: "Hvilke **to** ord må du si ekstra tydelig når du leser dette høyt?", tekst: s, hint: "Hvilke to ting er motsatt av hverandre i setningen?", losning: `**${stor1(m[0])}** og **${m[1]}** er satt opp mot hverandre. Sier du dem tydelig, skjønner alle hva du mener.` }; }
    if (t === 0) { const [s, a, b] = r.av(vindu(FLYT3, n, .5)); return { type: "valg", sp: "Mellomrommene er borte! Hva står det?", fig: storT(s.toLowerCase().replace(/[ .!?]/g, ""), 23), svar: s, feil: [a, b], hint: "Finn det første ordet. Hvor begynner det neste? Les hver bokstav nøye.", losning: `Det står: **${s}** De andre er nesten like, men noen bokstaver er byttet ut.` }; }
    if (t === 1) { const [s, a, b, c] = r.av(TONE3); return { type: "valg", sp: "Hvordan bør du lese dette høyt?", fig: storT(s, 23), svar: a, feil: [b, c], hint: "Se for deg hvem som snakker, og hvorfor.", losning: `**${a}** passer best til det som blir sagt.` }; }
    const [a, b, c] = r.av(PAUSE3); return { type: "valg", sp: "Hvor er det best å ta en liten **pause** når du leser høyt? Pausen er vist med /.", svar: a, feil: [b, c], hint: "Hvilke ord hører sammen? Se også etter komma.", losning: `**${a}** Her får ordene som hører sammen, være i fred.` };
  }
});

const DIAL3 = [
  { t: "Ved frokostbordet", b: [["🧒", "Pappa, hva er det motsatte av å glemme?"], ["👨", "Å huske. Hvorfor lurer du på det?"], ["🧒", "Fordi vi har tur i dag. Jeg skulle ha med nybakte boller til hele klassen."], ["👨", "Har du … Hva er klokka?!"], ["🧒", "Kvart på åtte."]], sp: [V("Hva har barnet glemt?", "Å si fra om bollene", "Å pusse tennene før frokost|At det er lørdag", "Barnet skulle ha med boller, men har ikke sagt det før nå."), V("Hvordan har pappa det til slutt?", "Han er stresset", "Han kjeder seg|Han er stolt", "Han avbryter seg selv og roper: «Hva er klokka?!»", "Se på tegnene i den nest siste boblen."), JN("Har de god tid?", false, "Nei. Klokka er kvart på åtte, og bollene er ikke bakt.")] },
  { t: "Hos dyrlegen", b: [["👩‍⚕️", "Hva feiler det papegøyen din?"], ["👴", "Den gjentar alt jeg sier."], ["🦜", "Alt jeg sier!"], ["👩‍⚕️", "Det er jo helt vanlig."], ["👴", "Ja, men nå har den begynt å snorke også."], ["🦜", "Snork!"]], sp: [V("Hvor er de?", "Hos dyrlegen", "På skolen|I en dyrehage", "Det står i tittelen, og legen spør hva som feiler papegøyen."), V("Hvorfor snorker papegøyen?", "Den hermer etter mannen", "Den er syk og trenger hvile|Den sover", "Papegøyen gjentar alt mannen gjør. Da er det nok mannen som snorker!", "Hvem snorker egentlig hjemme?"), V("Hva synes dyrlegen om at papegøyen gjentar ting?", "Det er vanlig", "Det er farlig|Det er umulig", "Hun sier: «Det er jo helt vanlig.»")] },
  { t: "Den nye i klassen", b: [["👧", "Hei! Er det ledig her?"], ["👦", "Ja da. Er du ny?"], ["👧", "Ja. Jeg heter Zahra. Vi flyttet hit på søndag."], ["👦", "Jeg heter Mikkel. Kan du spille bordtennis?"], ["👧", "Jeg vant alltid på den gamle skolen min."], ["👦", "Det skal vi se på!"]], sp: [V("Hva heter den nye i klassen?", "Zahra", "Mikkel|Det står ikke", "Hun sier: «Jeg heter Zahra.»"), V("Når flyttet hun?", "På søndag", "På fredag|I sommer", "Hun sier: «Vi flyttet hit på søndag.»"), V("Hva mener Mikkel med «Det skal vi se på»?", "Han vil spille mot henne", "Han vil se på TV|Han er sint på henne", "Han utfordrer henne. Han tror kanskje at han selv kan vinne!", "Hva snakket de om rett før?"), JN("Tror du at Zahra er god i bordtennis?", true, "Ja. Hun vant alltid på den gamle skolen.")] },
  { t: "Isen", b: [["🧒", "En kule sjokoladeis, takk!"], ["👩‍🍳", "Vi er dessverre tomme for sjokolade."], ["🧒", "Å. Da tar jeg en kule sjokolade i kjeks i stedet."], ["👩‍🍳", "Vi har ikke sjokolade i kjeks heller."], ["🧒", "I beger, da?"], ["👩‍🍳", "Hva med litt vanilje?"]], sp: [V("Hva er problemet?", "Det er tomt for sjokoladeis", "Det er tomt for kjeks og beger|Butikken er stengt", "Den voksne sier: «Vi er dessverre tomme for sjokolade.»"), V("Hva har ikke barnet forstått?", "At det ikke hjelper å bytte til kjeks eller beger", "At is er kald|At is koster penger", "Sjokoladeisen er like tom uansett hva den ligger i.", "Hva er likt i alt barnet spør om?"), V("Hva foreslår den voksne til slutt?", "Vaniljeis", "Jordbæris|Sjokolade i beger", "Hun sier: «Hva med litt vanilje?»")] },
  { t: "Telefonen til mormor", b: [["👵", "Hallo? Hvem er det?"], ["🧒", "Hei, mormor! Det er Oskar."], ["👵", "Jeg ser bare helt svart. Er det natt hos deg?"], ["🧒", "Nei. Du holder telefonen mot øret. Det er en videosamtale!"], ["👵", "Å! Hei! Der er du jo. Så lang du er blitt!"]], sp: [V("Hvorfor ser Oskar nok bare øret til mormor?", "Hun holder telefonen mot øret", "Det er natt|Telefonen er ødelagt", "Oskar sier: «Du holder telefonen mot øret.»"), V("Hva slags samtale er det?", "En videosamtale", "Et brev|En tale på skolen", "Oskar sier at det er en videosamtale."), JN("Får mormor til slutt se Oskar?", true, "Ja. Hun sier: «Der er du jo.»")] },
  { t: "To snegler", b: [["🐌", "Skal vi gå på kino på lørdag?"], ["🐌", "Hvor er kinoen?"], ["🐌", "På den andre siden av veien."], ["🐌", "Da må vi gå nå."], ["🐌", "Men det er jo bare mandag!"], ["🐌", "Som jeg sa: Vi må gå nå."]], sp: [V("Hvor er kinoen?", "Over veien", "I en annen by|Oppe i et tre", "Den er på den andre siden av veien."), V("Hvorfor må de gå med en gang?", "Snegler går veldig sakte", "Filmen har alt begynt|Det begynner snart å regne", "Det tar flere dager for sneglene å krysse veien!", "Hvor fort går en snegl?"), V("Hvilken dag er det når de snakker sammen?", "Mandag", "Lørdag|Fredag", "Den ene sneglen sier: «Men det er jo bare mandag!»")] },
  { t: "På tur", b: [["👩", "Er alle klare? Har dere mat, vann og regntøy?"], ["👦", "Ja!"], ["👧", "Ja! Og jeg har med en stein."], ["👩", "En stein? Hvorfor har du med en stein på fjelltur?"], ["👧", "Så den kan få hilse på familien sin."]], sp: [V("Hvor skal de?", "På fjelltur", "På stranda|På museum", "Den voksne sier «på fjelltur»."), V("Hvorfor har jenta med en stein?", "Den skal møte de andre steinene", "Hun skal kaste den i vannet etterpå|Hun er sterk", "Hun sier at den skal hilse på familien sin. Fjellet er jo fullt av stein!"), FL("Hva skulle alle ha med?", "Mat|Vann|Regntøy", "Stein|Telt", "Den voksne spør om de har mat, vann og regntøy.")] },
  { t: "Leksene", b: [["👨‍🏫", "Hvor er leksene dine, Jonathan?"], ["👦", "Hunden min spiste dem."], ["👨‍🏫", "Du har jo ikke hund."], ["👦", "Nei, det er sant. Det var naboens hund."], ["👨‍🏫", "Naboen din er min søster. Hun har en gullfisk."], ["👦", "Den var veldig sulten."]], sp: [V("Hva har egentlig skjedd med leksene?", "Jonathan har nok ikke gjort dem", "En hund spiste dem|Gullfisken spiste opp hele arket", "Han finner på nye unnskyldninger hele tida.", "Tror læreren på Jonathan?"), V("Hvordan vet læreren hva naboen har?", "Naboen er søsteren hans", "Han har sett hunden|Jonathan har fortalt det", "Han sier: «Naboen din er min søster.»"), V("Hva er det morsomme på slutten?", "En gullfisk kan ikke spise lekser", "Læreren ler|Hunden er stor", "Jonathan gir seg ikke, selv når det blir helt umulig.")] }
];
// Nye samtaler: én linje per boble, med den som snakker først
const SAMTALE3 = alleT(DIAL3, `## Genseren | | 1
👩 Hvorfor har du genseren bak fram?
🧒 Det har jeg ikke.
👩 Lappen er foran.
🧒 Å. Er det derfor det klør under haka?
V: Hva er feil? | Genseren er på feil vei | Genseren er skitten | Genseren er borte // Lappen skal være bak i nakken, ikke foran.
V: Hva mener hun med lappen? | Den lille lappen i nakken på genseren | En lapp med en beskjed til læreren | Et plaster // Mange gensere har en liten lapp bak. // Hvor sitter lappen på dine gensere?
V: Hvor mange ganger snakker barnet? | to | én | fire // Barnet sier noe i den andre og den fjerde boblen.
J: Visste barnet at genseren var på feil vei? | Nei // Barnet sier først: «Det har jeg ikke.»
## Regn | | 1.5
🐸 For et nydelig vær!
🐱 Nydelig? Det pøser ned!
🐸 Ja, akkurat!
🐱 Jeg går inn.
🐸 Ha det! Jeg blir her hele dagen.
V: Hvorfor er frosken så glad? | Den liker regn | Sola skinner | Katten går // Frosken trives når det er vått. // Hva slags vær liker en frosk?
V: Hva betyr «det pøser ned»? | Det regner mye | Det blåser litt | Det er tåke // Når det regner kraftig, sier vi at det pøser.
V: Er de enige om været? | Nei, bare frosken liker det | Ja, begge liker det | Ja, ingen liker det // Frosken sier «nydelig». Katten går inn.
R: Hvem snakker? Sett replikkene i rekkefølge. | For et nydelig vær! | Det pøser ned! | Jeg går inn. | Jeg blir her hele dagen. // Vi leser boblene ovenfra og ned.
## Gjemsel | | 2
🦊 Førtini, femti! Nå kommer jeg!
🐘 …
🦊 Jeg ser deg.
🐘 Nei, det gjør du ikke. Jeg har lukket øynene.
🦊 Du står bak en liten busk.
🐘 Hysj! Du røper gjemmestedet mitt!
V: Hva leker de? | Gjemsel | Sisten | Mor, far og barn // Reven teller til femti og sier «nå kommer jeg».
V: Hva tror elefanten? | At ingen ser den når den ikke ser noen | At busken er stor | At reven har gått hjem // Den tror den er usynlig fordi den har lukket øynene. // Hva har elefanten gjort med øynene?
V: Hvorfor er det lett å finne elefanten? | Busken er for liten | Den synger | Den har på seg rød lue // Den står bak en liten busk.
V: Hva betyr det at boblen bare har tre prikker? | Elefanten er stille | Elefanten roper på hjelp | Elefanten sover // Tre prikker viser at noen ikke sier noe, eller nøler. // Hva gjør du når du gjemmer deg?
V: Hva betyr å **røpe**? | Å avsløre noe hemmelig | Å rope noe veldig høyt | Å rive ned // Den er redd for at andre skal få vite hvor den er. // Hva er elefanten redd for?
## Bursdagsgaven | | 2.5
🧑 Gratulerer med dagen, bestemor! Her er en gave.
👵 Så fin og rund den er. Hva kan det være?
🧑 Du må gjette!
👵 Den spretter jo.
🧑 Å nei. Ikke slipp den én gang til!
👵 Tusen takk. Jeg har alltid ønsket meg en fotball.
V: Hvem har bursdag? | Bestemor | Barnebarnet | Begge // Barnebarnet sier «Gratulerer med dagen, bestemor!».
V: Hvordan fant hun ut hva det var? | Den spratt | Hun åpnet pakka | Hun kikket gjennom papiret // «Den spretter jo.»
V: Hvorfor ville ikke barnebarnet at hun skulle slippe den igjen? | Da ble det for lett å gjette | Den kunne knuse | Den var tung // Det skulle jo være en overraskelse. // Hva blir lettere hvis hun hører den sprette en gang til?
V: Hva passer best om bestemoren? | Hun er sprek og blid | Hun er sur | Hun er redd for baller // Hun er glad for en fotball! // Hva sier hun om gaven?
U: Fortell hva som skjer. | Bestemor får en [rund/firkantet] gave. Når hun slipper den, [spretter/knuser] den. Da skjønner hun at det er en [ball/bok]. // Lyden og formen røpte gaven.
## Robotens første dag | | 3
👩‍🏫 Kan du ta deg en stol?
🤖 Hvor skal jeg ta den?
👩‍🏫 Nei, jeg mener: Sett deg.
🤖 Hva skal jeg sette meg som?
👩‍🏫 Slapp av!
🤖 Jeg er allerede slått av. Nei vent. Da kunne jeg ikke svart.
V: Hva er vanskelig for roboten? | Den tar alt helt bokstavelig | Den hører dårlig når folk snakker | Den kan ikke norsk // Den tenker bare på hva hvert ord betyr, ikke på hva læreren mener. // Hva mener læreren, og hva tror roboten?
V: Hva mener læreren med «ta deg en stol»? | Sett deg på en stol | Ta med stolen hjem | Løft stolen // Det er et uttrykk vi bruker når noen skal sette seg.
V: Hvilket ord tror roboten at den hører når læreren sier «slapp av»? | slått av | slutt | hopp av // Den svarer: «Jeg er allerede slått av.» // Hva svarer roboten?
P: Hva betyr det egentlig? | ta deg en stol = sett deg | slapp av = ta det med ro // Begge er uttrykk. Ordene betyr noe annet når de står sammen.
J: Forstår roboten til slutt at den ikke er slått av? | Ja // «Nei vent. Da kunne jeg ikke svart.»
## På kjøkkenet | | 3.5
👧 Bestefar, jeg har laget middag helt alene!
👴 Så flink du er! Hva er det?
👧 Suppe. Den er litt svart.
👴 Svart suppe. Så … spennende.
👧 Vil du ha to porsjoner?
👴 Vet du hva, jeg spiste faktisk en ganske stor lunsj.
V: Hva har nok skjedd med suppa? | Den har brent seg | Den er laget av blåbær | Den er helt vanlig // Mat blir svart når den brenner seg. // Hva skjer med mat som koker for lenge?
V: Hva mener bestefar egentlig med «spennende»? | Han er ikke sikker på om han vil smake | Han gleder seg veldig til å smake på retten | Han vil ha oppskriften // Han nøler («Så …») og vil ikke såre henne. // Hvorfor er det tre prikker før «spennende»?
V: Hvorfor snakker bestefar om lunsjen? | Han vil slippe to porsjoner uten å såre henne | Han vil fortelle hva han spiste | Han vil at hun skal lage lunsj // Det er en høflig måte å si «nei takk» på. // Hva spurte hun om rett før?
V: Hvordan har jenta det? | Hun er stolt | Hun er sint | Hun er redd // «Jeg har laget middag helt alene!»
V: Hvilken replikk hadde vært **uhøflig**? | «Æsj, den er jo brent!» | «Så snilt av deg å lage mat.» | «Kan jeg få en liten smak?» // Det kan være sant, men det sårer. // Hva hadde gjort jenta lei seg?
## To på en benk | | 4
🧓 Er det ledig her?
🧒 Ja.
🧓 Fint vær i dag.
🧒 Det regner jo.
🧓 Ja, det gjør visst det. Venter du på noen?
🧒 Pappa. Han skulle kommet for en time siden.
🧓 Da venter jeg også litt, tenker jeg.
V: Hvordan har barnet det nok? | Litt trist eller urolig | Kjempeglad | Sulten // Pappa er en time for sen, og barnet svarer kort. // Hvor lenge har barnet ventet?
V: Hvorfor sier den voksne «fint vær» når det regner? | For å begynne en samtale | For å lure barnet til å gå hjem | Fordi regn er finest // Mange snakker om været når de vil være hyggelige mot noen de ikke kjenner. // Hvorfor snakker folk om været?
V: Hvorfor sier den voksne «da venter jeg også litt»? | Så barnet slipper å sitte alene | For å ta bussen | For å få fred // Det er en fin måte å passe på noen på uten å mase. // Hva hadde skjedd hvis den voksne gikk?
V: Hvem venter barnet på? | Pappa | En buss | En venn // Barnet sier: «Pappa. Han skulle kommet for en time siden.»
M: Hvilken replikk viser at barnet egentlig er litt lei seg? | Ja. | Det regner jo. | *Pappa. Han skulle kommet for en time siden. // Å vente på noen som ikke kommer, er ikke noe gøy. // Hvilken replikk sier mest om hvorfor barnet sitter der?
## Månen på vei hjem | | 5
🌞 Skal du gå allerede?
🌝 Jeg har vært oppe hele natta.
🌞 Men vi møtes jo aldri!
🌝 Vi møttes i fjor sommer. Husker du? Alle sto med rare briller og så på oss.
🌞 Å ja! Da du sto rett foran meg.
🌝 Du ville jo ha litt skygge.
V: Når på døgnet snakker de sammen? | Tidlig om morgenen | Midt på dagen | Midt på natta, når alle sover // Sola kommer, og månen har vært oppe hele natta. // Hvem er på vei opp, og hvem er på vei ned?
V: Hva skjedde i fjor sommer? | En solformørkelse | En måneferie | Et tordenvær // Månen sto foran sola, og folk brukte spesielle briller for å se på. // Når må vi bruke spesielle briller for å se på sola?
V: Hvem er det som har på seg «rare briller»? | Mennesker som ser på sola | Sola og månen | Stjernene langt borte i rommet // Sola kan skade øynene. Derfor må man ha solformørkelsesbriller.
V: Hva mener månen med «du ville jo ha litt skygge»? | Det er en spøk om at månen dekket sola | Sola var varm og klaget | Månen er sint // Månen sto foran sola. Det er morsomt å si at det ble skygge for sola selv. // Kan sola få skygge på seg selv?
U: Fortell hva samtalen handler om. | Sola og månen møtes nesten [aldri/alltid]. Men i fjor sto månen [foran/bak] sola, så det ble [mørkt/varmt] midt på dagen. // Det heter solformørkelse. // Tenk på hva som skjer når noen stiller seg foran lampa.
`).map(d => { const b = d.b || d.x.split("\n").map(l => [l.split(" ")[0], l.slice(l.indexOf(" ") + 1)]); return { ...d, b, x: `Les samtalen «${d.t}» i boblene. Begynn øverst.`, f: () => snakk(b, { p: .35, m: 30 }) }; });
ferdighet({
  id: "l3-dialog", fag: "lesing", trinn: 3, kap: "Les med flyt", navn: "Tegneserier", ikon: "💬", om: "Les snakkeboblene i riktig rekkefølge, og forstå hva de mener.", faa: 8, antall: 6,
  forklar: () => [
    { t: "I en **tegneserie** står det folk sier, i **snakkebobler**. Spissen peker på den som snakker.", f: snakk([["🐸", "Det er jeg som sier dette!"]]) },
    { t: "Les ovenfra og ned, og fra venstre mot høyre. Først den ene, så svaret.", f: snakk([["1️⃣", "Hei! Hvordan går det?"], ["2️⃣", "Bra! Og med deg?"]]) },
    { t: "Bruk ulike stemmer når du leser. En mus og en bjørn snakker ikke likt!", f: snakk([["🐭", "Piiip! Hjelp!"], ["🐻", "BRØØØL! Hva er det nå?"]]) },
    { t: "Pass på: Folk sier ikke alltid akkurat det de **mener**. Da må du se på hele samtalen.", f: snakk([["🧒", "Hunden spiste leksene."], ["👩‍🏫", "Jaså. Du har jo ikke hund."]]) }
  ],
  oppgave: (n, r) => lesG(SAMTALE3, n, r)
});

const DIKT3 = [
  { t: "Hatten til Peder Berg", e: "🌬️", x: "Det blåste kraftig, og Peder Berg\nmåtte slippe hatten.\nDen fløy av sted til et digert tre\nog hang der hele natten.\n\nNå bor det to små fugler der,\nog egg har de fått, åtte.\nSå Peder går med kjele på.\nHan syntes at han måtte.", sp: [V("Hvordan mistet Peder hatten?", "Vinden tok den", "En fugl stjal den|Han ga den bort", "Det blåste kraftig, og hatten fløy av sted."), V("Hva er hatten blitt til?", "Et rede for fugler", "En kjele|En båt", "To fugler bor der nå, og de har åtte egg."), V("Hva har Peder på hodet nå?", "En kjele", "Ingenting|En ny hatt", "Det står: «Så Peder går med kjele på.»"), V("Hvilket ord rimer på **åtte** i diktet?", "måtte", "natten|hatten", "Åtte og måtte slutter likt.")] },
  { t: "Sauen som ikke fikk sove", e: "🐑", x: "En sau lå våken klokka to\nog fikk så visst ikke ro.\nDa telte den barn som hoppet i kø\nover et gjerde. Bø! Bø! Bø!\n\nVed nittini sov sauen godt\nog drømte om et grønnkålslott.\nMen barna, de var trøtte, de,\nog sovnet under et tre.", sp: [V("Hva teller sauen?", "Barn", "Sauer|Stjerner", "Det står: «Da telte den barn som hoppet i kø.»"), V("Hvorfor teller den?", "For å få sove", "Fordi den er lærer|For å vinne en konkurranse", "Den lå våken midt på natta. Mange teller når de ikke får sove."), { type: "tall", sp: "Hvilket tall var sauen kommet til da den sovnet?", svar: 99, hint: "Les den første linja i det andre verset.", losning: "«Ved nittini sov sauen godt.» Nittini er 99." }, V("Hva er **snudd på hodet** i dette diktet?", "Det er barn som pleier å telle sauer", "Det er sauer som pleier å bo i slott|Barn pleier å spise grønnkål", "Når vi ikke får sove, sier vi at vi skal telle sauer. Her teller sauen oss!", "Hva sier folk at du skal telle når du ikke får sove?")] },
  { t: "I lomma mi", e: "👖", x: "I lomma mi har jeg en snor,\nen stein så rund som vår egen jord,\nen gammel knapp og en tyggisbit\nog Bille Bille. Han flyttet hit.\n\nMor skulle vaske buksa mi.\nHun åpnet lomma. Da hoppet han fri\nog ropte: «Hallo! Kan du lukke igjen?\nJeg fryser på alle beina, min venn!»", sp: [V("Hvem er Bille Bille?", "En bille", "En bror|En knapp", "Bille Bille er et dyr som bor i lomma og har mange bein."), V("Hva skulle mor gjøre?", "Vaske buksa", "Sy i en knapp|Lete etter tyggis", "Det står: «Mor skulle vaske buksa mi.»"), V("Hva sammenlignes steinen med?", "Jorda", "Et eple|En knapp", "Steinen er «så rund som vår egen jord»."), FL("Hva er det i lomma?", "Snor|Stein|Tyggis", "Nøkkel|Mynt", "Det er snor, stein, knapp, tyggis og en bille der."), V("Hvorfor ville billen at mor skulle lukke lomma?", "Den frøs", "Den var redd for vann|Den ville sove", "Billen ropte: «Jeg fryser på alle beina!»")] },
  { t: "Høst", e: "🍂", x: "Treet har kledd av seg kjolen sin.\nDen ligger på bakken som teppe.\nVinden banker og vil slippe inn,\nog eplet har rød liten leppe.\n\nMørket kommer og setter seg ned\nfør middagen er på bordet.\nMen suppa er varm, og vi har nok ved,\nog bestefar har alltid ordet.", sp: [V("Hva er **kjolen** til treet?", "Bladene", "Barken|Snøen", "Om høsten mister treet bladene. Det ser ut som om det kler av seg.", "Hva faller av treet om høsten?"), V("Når blir det mørkt?", "Før middag", "Midt på natta|Aldri", "Mørket kommer «før middagen er på bordet»."), V("Hvordan er det inne?", "Varmt og koselig", "Kaldt og tomt|Skummelt", "Suppa er varm, det er nok ved, og bestefar forteller."), V("Hva betyr det at bestefar «alltid har ordet»?", "Han prater mye", "Han kan et hemmelig ord|Han leser i ei ordbok", "Å ha ordet betyr at det er du som snakker.")] },
  { t: "Dråpen som ikke ville", e: "💧", x: "En dråpe på en sky sa: «Nei!\nI dag så hopper ikke jeg!\nJeg hoppet i går, og jeg ble så våt.\nNå vil jeg heller seile båt.»\n\nMen skyen nøs et kjempenys,\nog dråpen fikk et voldsomt gys.\nDen falt og falt og landet, plopp,\nmidt i min varme kakaokopp!", sp: [V("Hvorfor ville ikke dråpen hoppe?", "Den ble så våt sist", "Den var for ung|Den var redd for båter", "Den sa: «Jeg hoppet i går, og jeg ble så våt.»"), V("Hvorfor falt dråpen likevel?", "Skyen nøs", "Sola skinte|Den snublet i en fugl", "Det står: «Men skyen nøs et kjempenys.»"), V("Hvor landet den?", "I en kopp", "I sjøen|I en båt", "Den landet «midt i min varme kakaokopp»."), V("Hva er morsomt med at dråpen ikke vil bli våt?", "Den er jo laget av vann", "Den har en paraply med seg|Den liker kakao", "En vanndråpe er vått vann hele tida!", "Hva er en dråpe laget av?")] },
  { t: "Min bror er en drage", e: "🐲", x: "Min bror er en drage når klokka er sju.\nHan freser og brøler: «Gå bort! Ikke du!»\nHan spruter med røyk, og han spyr litt med ild\nhver gang noen sier: «Stå opp, er du snill!»\n\nMen gi ham litt frokost, med ost og med te,\nså krymper han sakte. Det er rart å se.\nOg plutselig sitter han der på en stol:\nen helt vanlig bror, like blid som ei sol.", sp: [V("Når er broren en drage?", "Tidlig om morgenen", "Etter middag på søndager|Midt på natta", "Klokka er sju, og han skal stå opp."), V("Er broren en ekte drage?", "Nei, han er bare sur når han må stå opp", "Ja, han har vinger og spyr ild om natta|Ja, men bare om vinteren", "Diktet overdriver for å vise hvor sur han er.", "Hvordan er mange når de blir vekket?"), V("Hva hjelper?", "Å gi ham frokost", "Å rope tilbake|Å sprute vann på ham", "Når han får ost og te, krymper dragen."), V("Hva betyr **blid som ei sol**?", "Veldig glad", "Veldig varm|Helt gul", "Vi sier det om noen som smiler og er i godt humør.")] },
  { t: "Stjerneskudd", e: "🌠", x: "Jeg så et lys på himmelen.\nDet falt så fort, så stille.\nJeg rakk å ønske meg en hund,\nen katt og en krokodille.\n\nDa la det seg en varm, god arm\nom skuldrene mine to.\n«Hva ønsket du?» sa farfar lavt.\nJeg hvisket det, og han lo.\n\nDet kom visst ingen krokodille\nden kvelden, ikke én.\nMen vi satt tett, og stjernene\nsto over hver en gren.", sp: [V("Hva var det som falt?", "Et stjerneskudd", "Et fly|En lampe", "Tittelen er «Stjerneskudd», og lyset falt på himmelen."), FL("Hva ønsket barnet seg?", "En hund|En katt|En krokodille", "En sykkel|En bror", "Alt står i det første verset."), V("Hvem la armen rundt barnet?", "Farfar", "Mamma|En venn", "Det var farfar som spurte: «Hva ønsket du?»"), V("Hvilken stemning er det i det siste verset?", "Rolig og god", "Skummel|Sint", "De sitter tett sammen under stjernene. Da gjør det ikke noe at krokodillen ikke kom.", "Hvordan tror du barnet har det der under stjernene?")] },
  { t: "Verdens minste elefant", e: "🐘", x: "I sukkerskåla bor det en\nså bitte liten elefant.\nHan svømmer i en dråpe te\nog hviler på en tekoppkant.\n\nHan drømmer om å være svær\nog trampe så det dundrer.\nMen når han tramper alt han kan,\ner det bare en maur som undrer:\n\n«Var det en lyd? Et lite pip?»\nDa roper elefanten: «JA!\nDET ER MEG!» Og mauren svarer: «Å!\nSå stor du er! Så bra!»", sp: [V("Hvor bor elefanten?", "I sukkerskåla", "I tekoppen|I maurtua", "Det står: «I sukkerskåla bor det en så bitte liten elefant.»"), V("Hva drømmer han om?", "Å være stor", "Å være maur|Å få mer sukker", "Det står: «Han drømmer om å være svær.»"), V("Hvem hører at han tramper?", "En maur", "Et menneske|Ingen", "Det er bare mauren som undrer på lyden."), V("Hvorfor synes mauren at elefanten er stor?", "Mauren er selv veldig liten", "Mauren trenger briller|Elefanten har vokst mye i det siste", "Hva som er stort, kommer an på hvem som ser!", "Hvor stor er mauren selv?")] }
];
const DIKTENE3 = alleT(DIKT3, `## Sokken | 🧦 | 1
Jeg fant en sokk bak døra.
Den var så trist og sur.
«Den andre har reist fra meg
i vaskemaskintur!»

Jeg la den i min skuffe,
der andre sokker lå.
Nå har den fått en venn der
som er litt rar og blå.
V: Hvem er trist i diktet? | Sokken | Døra | Skuffen // Sokken er alene fordi den andre er borte.
V: Hvilke ord rimer? | sur og tur | døra og meg | skuffe og rar // Lytt til slutten av linjene: s**ur** og t**ur**.
V: Hvor er den andre sokken? | Den ble borte i vasken | Den ligger bak døra på badet | Den er i skuffen // «Den andre har reist fra meg i vaskemaskintur!» // Hva skjer ofte med sokker når vi vasker klær?
V: Hvordan ender diktet? | Sokken får en ny venn | Sokken blir kastet | Sokken finner den gamle vennen // Den nye vennen er «litt rar og blå».
T: Hvilket ord rimer på **lå** i det siste verset? | blå // «Der andre sokker **lå**» og «litt rar og **blå**».
## Hvis jeg var vinden | 🌬️ | 2
Hvis jeg var vinden, skulle jeg
ta hatten av en general,
og blåse alle blad på vei
tvers inn i rektors sal.

Jeg skulle riste epletrær
så eplene falt ned,
men når du sovnet, skulle jeg
gå stille, og gi fred.
V: Hva handler diktet om? | Hva jeg ville gjort hvis jeg var vind | En dag med dårlig vær | En general som leter etter hatten sin // Diktet begynner med «Hvis jeg var vinden».
F: Hva skulle vinden gjøre? | ta en hatt | riste epletrær | blåse blader || lage snø | tenne lys // Alt står i de to versene.
V: Hvordan er vinden mot «du»? | Snill og stille | Sint og bråkete | Kald og lei // «Men når du sovnet, skulle jeg gå stille.» // Les de to siste linjene.
V: Hvilke ord rimer? | ned og fred | hatten og blad | epletrær og stille // Lytt til slutten av linje to og fire i det siste verset.
V: Hvorfor passer det at vinden tar hatten til en general? | Vinden bryr seg ikke om hvem som er viktig | Generaler har ingen hatter | Generalen ba om det // Det er litt morsomt når noen viktige mister hatten! // Er en general en viktig person?
## Lørdag morgen | 🥞 | 2.5
Lørdag lukter pannekaker.
Lørdag går i store tøfler
og har hull på tåa.

Lørdag eier ingen klokke.
Lørdag sitter rett ved vinduet
og hører regnet slå, og slå, og slå.
V: Hva slags dag er lørdag i diktet? | En rolig og god dag | En travel dag med mange gjøremål | En skummel dag // Pannekaker, tøfler og ingen klokke: her har ingen det travelt. // Hvordan er det å våkne uten vekkerklokke?
V: Hvordan kan lørdag «gå i store tøfler»? | Dikteren later som dagen er en person | Dagen har føtter | Noen har mistet tøflene sine på lørdag // I dikt kan ting og dager gjøre det mennesker gjør. // Hvem pleier å gå i tøfler?
V: Hvorfor gjentar dikteren «slå, og slå, og slå»? | Så vi hører regnet som aldri stopper | Fordi dikteren glemte hva som kom etterpå | For at diktet skal bli kortere // Gjentakelsen høres ut som regn mot ruta. // Les linja høyt. Hva ligner det på?
F: Hva kan du lukte, høre eller se i diktet? | pannekaker | tøfler | regn || bilhorn | snø // Dikteren bruker sansene.
V: Hvilket ord går igjen flest ganger? | lørdag | regnet | vinduet // Mange av linjene begynner med «lørdag».
## Krangel i pennalet | ✏️ | 3
«Jeg er skarp», sa blyanten,
«og jeg er alltid først.»
«Jeg er lang», sa linjalen,
«og derfor er jeg størst.»

«Dere skryter», sa viskelæret,
«men jeg er den som vet
hvor mange feil dere har gjort.
Det er min hemmelighet.»

Da ble det stilt i pennalet,
så stilt som i et hull.
Og blyanten sa ganske lavt:
«Du er vårt aller fineste gull.»
P: Hvem sier hva? | blyanten = «Jeg er skarp» | linjalen = «Jeg er lang» | viskelæret = «Dere skryter» // Se på hvem som snakker i hvert vers.
V: Hvorfor vet viskelæret så mye om feil? | Det visker bort feilene | Det kan ikke skrive | Det har spurt læreren // Hver gang blyanten skriver feil, må viskelæret hjelpe. // Hva bruker du viskelær til?
V: Hva krangler de om? | Hvem som er best | Hvem som er eldst | Hvor de skal ligge // Blyanten og linjalen skryter av seg selv.
V: Hva kan diktet lære oss? | Alle trengs, også de som retter feil | Man må alltid være først og størst | Pennaler er farlige // Blyanten skjønner det til slutt. // Hvordan forandrer blyanten seg fra første til siste vers?
V: Hvilke to ord rimer? | hull og gull | blyanten og lavt | skarp og lang // Lytt til h**ull** og g**ull** i det siste verset.
M: Trykk på linja som viser at de skammet seg litt. | «Jeg er skarp», sa blyanten | *Da ble det stilt i pennalet | «Jeg er lang», sa linjalen | «Dere skryter», sa viskelæret // Når det blir helt stille, har ofte noen tenkt seg om. // Hva gjør vi når vi forstår at vi har vært dumme?
## Skyggen min | 👤 | 4
Den går når jeg går,
den står når jeg står,
den sier aldri et ord.

Om morgenen er den
en kjempe så lang
at den når over hele vår jord.

Ved middag er den
en dverg ved min fot,
så liten og butt og så snill.

Når lampa blir slukket,
går den sin vei
og kommer igjen når den vil.
V: Hva er «den»? | Skyggen | En hund | En lillebror // Tittelen er «Skyggen min». Den gjør det samme som deg.
V: Når er skyggen lengst? | Om morgenen | Midt på dagen | Når lampa er slukket // «Om morgenen er den en kjempe så lang.» Da står sola lavt.
V: Hvorfor blir skyggen borte når lampa slukkes? | Skygger trenger lys | Den er redd for mørket | Den er trøtt // Uten lys blir det ingen skygge. // Hva må til for at vi skal få en skygge?
S: Hva kaller dikteren skyggen? | om morgenen: en kjempe; lang | midt på dagen: en dverg; liten og butt // Skyggen er lang når sola står lavt, og kort når den står høyt.
V: Hvorfor er de første to linjene nesten like? | Det viser at skyggen hermer | Det er en skrivefeil | Det betyr at noen har stoppet // «Den går når jeg går, den står når jeg står.» // Hva gjør skyggen når du løfter en arm?
## Et brev til søvnen | 😴 | 5
Kjære Søvn,
hvor blir du av?
Jeg har telt sauer
til de gikk av skaftet.

Jeg har ligget på magen
og ligget på ryggen,
og puta er varm
på begge sider.

Du trenger ikke ringe på,
døra står på gløtt.
Bare kom,
men ikke si det til meg.

For hver gang jeg merker
at du er på vei,
så våkner jeg
for å si hei.
V: Hva er problemet til den som skriver? | Får ikke sove | Har mistet sauene | Har ingen venner // Hen skriver til søvnen og spør hvor den blir av.
V: Hvorfor er puta varm på begge sider? | Den er snudd mange ganger | Den har ligget i sola hele dagen | Det er to puter // Vi snur puta for å få den kalde siden opp. Her er begge sidene brukt! // Hvorfor snur vi puta om natta?
V: Hvorfor skal ikke søvnen si fra når den kommer? | Da våkner man av å tenke på det | Da blir den sint | Da blir det bråk // «For hver gang jeg merker at du er på vei, så våkner jeg.» // Les det siste verset.
V: Hvem snakker dikteret til? | Søvnen, som om den var en person | Mamma | En sau // Diktet er skrevet som et brev: «Kjære Søvn».
V: Rimer hele diktet? | Nei, bare på slutten | Ja, hver eneste linje rimer | Nei, ingen steder // «På vei» og «si hei» rimer. Resten er uten rim. Det er lov i dikt! // Lytt til slutten av linjene i hvert vers.
V: Hva betyr det at døra «står på gløtt»? | Den er litt åpen | Den er låst | Den er borte // På gløtt betyr at det er en liten åpning.
`);
ferdighet({
  id: "l3-dikt", fag: "lesing", trinn: 3, kap: "Les med flyt", navn: "Dikt og rim", ikon: "🎵", om: "Les dikt høyt, hør på rimene, og finn ut hva de egentlig forteller.", faa: 8, antall: 8,
  forklar: () => [
    { t: "Et **dikt** er skrevet i korte linjer. Noen linjer sammen kalles et **vers**.", f: side(["En dråpe på en sky sa: «Nei!", "I dag så hopper ikke jeg!»"], { tittel: "Ett vers", m: 40 }) },
    { t: "Mange dikt har **rim**. Da slutter linjene likt: våt og båt, plopp og kopp.", f: setn(["v", ["åt", "rod"], "  –  b", ["åt", "rod"]], 40) + setn(["pl", ["opp", "bla"], "  –  k", ["opp", "bla"]], 40) },
    { t: "Et dikt sier ofte ting på en **ny måte**. «Treet har kledd av seg kjolen.» Hva er kjolen? Det er bladene!", f: kort([["👗", "kjole"], "=", ["🍂", "blader"]]) },
    { t: "Triks: Les diktet **høyt** to ganger. Første gang hører du på lyden. Andre gang tenker du på hva det betyr.", f: snakk([["🧒", "Plopp! Midt i koppen!"], ["💧", "Akkurat!"]]) }
  ],
  oppgave: (n, r) => lesG(DIKTENE3, n, r)
});

/* ---------- Finn og forstå ---------- */
const FAKTA3 = [
  { t: "Blekkspruten", e: "🐙", x: "Blekkspruten bor i havet. Noen blekkspruter har ti armer, men denne har **åtte armer** med mange sugekopper på. Med sugekoppene kan den både holde fast og smake på ting!\n\nInni kroppen har den tre hjerter, og blodet er blått. Den har ingen bein i kroppen, slik vi har. Derfor kan en stor blekksprut presse seg gjennom et hull på størrelse med en sitron.\n\nBlekkspruten er flink til å gjemme seg. Den kan skifte farge på et øyeblikk, så den ser ut som en stein. Hvis en fiende kommer for nær, spruter den ut en mørk sky av blekk. Så stikker den av mens fienden ikke ser noe. Mister den en arm, vokser det ut en ny.", sp: [{ type: "tall", sp: "Hvor mange hjerter har blekkspruten?", svar: 3, maks: 1, hint: HT, losning: "Det står: «Inni kroppen har den **tre** hjerter.»" }, V("Hvorfor kan den komme gjennom små hull?", "Den har ikke bein i kroppen", "Den har åtte armer med sugekopper|Den har blått blod", "Uten skjelett er kroppen myk hele veien.", "Let etter ordet «hull» i teksten."), V("Hva bruker den blekket til?", "Å gjemme seg for fiender", "Å skrive beskjeder på steiner|Å fange fisk", "Fienden ser ingenting i den mørke skyen, og blekkspruten stikker av."), FL("Hva kan sugekoppene brukes til?", "Holde fast|Smake", "Høre|Lage blekk", "Det står: «Med sugekoppene kan den både holde fast og smake på ting!»"), V("Hva skjer hvis den mister en arm?", "Det vokser ut en ny", "Den dør|Den skifter farge", "Det står i den siste setningen.")] },
  { t: "Nordlyset", e: "🌌", x: "Om vinteren kan himmelen begynne å danse. Grønne bånd bølger fram og tilbake. Det er **nordlyset**!\n\nNordlyset begynner på sola. Sola sender ut bittesmå biter, som suser gjennom verdensrommet. Når de treffer lufta høyt over jorda, begynner lufta å lyse. Det skjer omtrent hundre kilometer over bakken. Det er mye høyere enn fly kan komme.\n\nNordlyset er ofte grønt, men det kan også være rødt eller lilla. Du ser det best i Nord-Norge når det er mørkt og ingen skyer. Om sommeren er det for lyst til å se det.\n\nI gamle dager trodde noen at man ikke måtte vinke til nordlyset. Da kunne det komme og ta deg!", sp: [V("Hvor begynner nordlyset?", "På sola", "På månen|I Nord-Norge", "Det står: «Nordlyset begynner på sola.»"), V("Hvilken farge har nordlyset oftest?", "Grønt", "Rødt|Hvitt", "Det står: «Nordlyset er ofte grønt.»"), V("Hvorfor ser vi ikke nordlyset om sommeren?", "Det er for lyst", "Det er for varmt|Sola er borte", "Det står: «Om sommeren er det for lyst til å se det.»"), V("Hva trodde noen i gamle dager?", "At det var farlig å vinke til nordlyset", "At nordlyset var et fly|At nordlyset ga lykke", "De trodde at nordlyset kunne komme og ta deg."), FL("Når ser du nordlyset best?", "Når det er mørkt|Når det er skyfritt", "Når det regner|Når det er lyst", "Det må være mørkt og ingen skyer.")] },
  { t: "Pinnsvinet", e: "🦔", x: "Pinnsvinet er lite og rundt og har flere tusen pigger på ryggen. Når det blir redd, ruller det seg sammen til en ball. Da er det bare pigger å se, og de fleste dyr gir opp.\n\nPinnsvinet er våkent om natta. Da går det rundt i hagen og leter etter biller, snegler og meitemark. Det ser dårlig, men har veldig god nese.\n\nOm høsten spiser pinnsvinet seg tykt. Så finner det en haug med løv og går i **dvale**. Da sover det tungt i mange måneder, og hjertet slår mye saktere enn ellers.\n\nMange tror at pinnsvin skal ha melk. Det må du ikke gi dem! De får vondt i magen. Gi heller en skål med vann.", sp: [V("Hva gjør pinnsvinet når det blir redd?", "Ruller seg sammen", "Løper fort|Biter", "Det står: «Når det blir redd, ruller det seg sammen til en ball.»"), V("Hvordan finner pinnsvinet mat i mørket?", "Det lukter seg fram", "Det ser veldig godt|Det lytter etter ekko", "Det ser dårlig, men har veldig god nese."), V("Hva betyr **dvale**?", "En lang, dyp vintersøvn", "En stor haug med tørt løv|En tykk mage", "Det sover tungt i mange måneder, og hjertet slår sakte.", "Les setningen rett etter ordet dvale."), V("Hvorfor spiser det seg tykt om høsten?", "Det skal sove lenge uten å spise", "Det er redd for å fryse på piggene|Det liker løv", "Når det sover i mange måneder, kan det ikke spise. Da lever det av fettet.", "Hva skal pinnsvinet gjøre om vinteren?"), V("Hva kan du gi et pinnsvin?", "Vann", "Melk|Sjokolade", "Melk gir pinnsvinet vondt i magen. Vann er best.")] },
  { t: "Skjelettet ditt", e: "🦴", x: "Uten skjelettet ville du ligget på gulvet som en våt sokk! Knoklene holder kroppen oppe og passer på det som er mykt inni deg. Hodeskallen beskytter hjernen, og ribbeina beskytter hjertet og lungene.\n\nEn baby har omtrent 300 knokler. En voksen har bare 206. Hvor blir det av resten? De forsvinner ikke. Noen av de små knoklene vokser sammen til større knokler.\n\nDen lengste knokkelen er lårbeinet. Den minste sitter inne i øret og er mindre enn et riskorn.\n\nHvis du brekker armen, klarer kroppen å lage ny knokkel, så bruddet gror igjen. Gipsen holder bare armen i ro så lenge.", sp: [V("Hvilken del av skjelettet beskytter hjernen?", "Hodeskallen", "Ribbeina|Lårbeinet", "Det står: «Hodeskallen beskytter hjernen.»"), V("Hvem har flest knokler?", "En baby", "En voksen|De har like mange", "En baby har omtrent 300, og en voksen har 206."), V("Hvorfor har voksne færre knokler?", "Noen vokser sammen", "Noen faller ut sammen med tennene|Noen brekker", "Det står: «Noen av de små knoklene vokser sammen til større knokler.»"), V("Hvor sitter den minste knokkelen?", "I øret", "I lilletåa|I nesa", "Det står: «Den minste sitter inne i øret.»"), V("Hva er det som får bruddet til å gro?", "Kroppen selv", "Gipsen|Legen", "Kroppen lager ny knokkel. Gipsen holder bare armen i ro.", "Hva gjør gipsen, og hva gjør kroppen?")] },
  { t: "Vulkaner", e: "🌋", x: "Langt under føttene dine er det så varmt at stein smelter. Den smeltede steinen heter **magma**. Noen steder finner den en vei opp gjennom jorda. Da får vi en **vulkan**.\n\nNår magmaen kommer ut, kaller vi den **lava**. Lavaen kan være over tusen grader varm. Den lyser rødt og renner nedover fjellet. Når den blir kald, blir den til hard, svart stein.\n\nIsland har mange vulkaner. Norge har én som er aktiv. Den heter Beerenberg og ligger på øya Jan Mayen, langt ute i havet. Den hadde utbrudd sist i 1985.\n\nVulkaner er farlige, men de gjør også noe bra. Jorda rundt en gammel vulkan er ofte god å dyrke mat i.", sp: [V("Hva heter smeltet stein når den er **under** jorda?", "Magma", "Lava|Beerenberg", "Under jorda heter den magma. Når den kommer ut, heter den lava."), V("Hva blir lava til når den blir kald?", "Hard, svart stein", "Vann|Rød sand", "Det står: «Når den blir kald, blir den til hard, svart stein.»"), V("Hvor er den aktive vulkanen i Norge?", "På Jan Mayen", "På Island|I Oslo", "Den heter Beerenberg og ligger på øya Jan Mayen."), V("Hva er bra med vulkaner?", "Jorda blir god å dyrke mat i", "De varmer opp havet så vi kan bade|De lyser opp om natta", "Det står i den siste setningen."), JN("Har Norge flere aktive vulkaner enn Island?", false, "Nei. Island har mange, og Norge har én.")] },
  { t: "Honningbiene", e: "🐝", x: "I en bikube kan det bo femti tusen bier om sommeren. Alle har en jobb.\n\n**Dronninga** legger egg. Noen dager legger hun over tusen! **Arbeiderne** er hunner. De vasker, passer på de små, bygger voksrom og henter mat.\n\nNår en bie har funnet mange blomster, flyr hun hjem og danser. Dansen viser de andre hvilken vei de skal fly, og hvor langt det er. Det er som et levende kart!\n\nBiene suger en søt saft som heter nektar, og lager honning av den. En bie lager mindre enn én teskje honning i hele sitt liv. Tenk på det neste gang du har honning på brødskiva!\n\nMens biene flyr fra blomst til blomst, hjelper de også plantene med å lage frø og frukt.", sp: [V("Hva er jobben til dronninga?", "Å legge egg", "Å hente mat|Å bygge voksrom", "Det står: «**Dronninga** legger egg.»"), V("Hvorfor danser biene?", "For å vise hvor blomstene er", "For å feire at det er blitt sommer|For å holde varmen", "Dansen viser hvilken vei de skal fly, og hvor langt det er."), V("Hvor mye honning lager én bie i løpet av livet?", "Mindre enn en teskje", "Et helt syltetøyglass|En kopp hver dag", "Det står: «mindre enn én teskje honning i hele sitt liv»."), FL("Hva gjør arbeiderne?", "Vasker|Passer på de små|Henter mat", "Legger egg|Sover hele dagen", "Arbeiderne vasker, passer på de små, bygger og henter mat."), V("Hva lager biene honning av?", "Nektar fra blomster", "Voks|Frukt", "De suger nektar fra blomstene.")] },
  { t: "Isbjørnen", e: "🐻‍❄️", x: "Isbjørnen er det største rovdyret på land. En stor hann kan veie over fem hundre kilo, like mye som sju voksne mennesker.\n\nIsbjørnen ser hvit ut. Men under pelsen er huden **svart**! Pelsen er tett og varm, og under huden er det et tykt lag med fett. Derfor fryser den ikke, selv om det er iskaldt.\n\nIsbjørner spiser mest sel. Selen må opp til et hull i isen for å puste. Der kan isbjørnen sitte helt stille i timevis og vente.\n\nUngene blir født i et hi av snø midt på vinteren. Da veier de bare rundt en halv kilo. De blir hos mora i omtrent to år.\n\nPå Svalbard lever det isbjørner. Der må folk alltid passe godt på når de går ut av byen.", sp: [V("Hvilken farge har huden til isbjørnen?", "Svart", "Hvit|Rosa", "Pelsen ser hvit ut, men huden under er svart."), V("Hvorfor venter isbjørnen ved hullet i isen?", "Selen må opp dit for å puste", "Den vil bade når det blir varmt|Den er tørst", "Selen må puste. Da er isbjørnen klar."), FL("Hva gjør at isbjørnen ikke fryser?", "Tett pels|Tykt fettlag", "Svarte klør|Varmt vann", "Pelsen er tett og varm, og under huden er det et tykt lag med fett."), V("Hvor lenge er ungene hos mora?", "Omtrent to år", "Noen uker|Hele livet", "Det står: «De blir hos mora i omtrent to år.»"), V("Hvorfor må folk på Svalbard passe på?", "Isbjørner kan være farlige", "Isbjørnene er sjenerte|Isen er pen", "Isbjørnen er et stort rovdyr. Det kan være farlig å møte den.", "Hva slags dyr er isbjørnen?")] },
  { t: "Fra tre til sjokolade", e: "🍫", x: "Sjokolade vokser på trær! Nesten, i hvert fall. **Kakaotreet** har store frukter som henger rett ut fra stammen. Inni hver frukt ligger det omtrent førti bønner.\n\nFørst blir bønnene lagt i en haug i flere dager. Da får de mer smak. Så blir de tørket i sola. På fabrikken blir de ristet og malt til en tykk, brun masse. Den smaker veldig bittert, så man blander i sukker og ofte melk.\n\nFor mange hundre år siden drakk folk i Mellom-Amerika kakao uten sukker. De hadde i sterk chili i stedet!\n\nI dag vokser det meste av kakaoen i Vest-Afrika. Der er det varmt og regner mye. Trærne ville aldri klart seg ute i Norge.", sp: [V("Hvor på kakaotreet henger frukten?", "Rett ut fra stammen", "Ytterst på greinene|Nede i jorda", "Det står: «store frukter som henger rett ut fra stammen»."), RK("Hva skjer med bønnene? Sett det i rekkefølge.", "De ligger i en haug|De tørkes i sola|De ristes og males|Det blandes i sukker", "Først haugen, så sola, så fabrikken. Sukkeret kommer til slutt."), V("Hvorfor blander man i sukker?", "Kakaoen er bitter", "Kakaoen er for søt|Da blir den brun", "Massen «smaker veldig bittert»."), V("Hva hadde folk i kakaoen før?", "Chili", "Sukker|Melk", "De drakk den uten sukker, men med sterk chili."), V("Hvorfor vokser ikke kakaotrær ute i Norge?", "Det er for kaldt", "Vi liker ikke sjokolade|Det er for mye sol", "De trenger varme og mye regn, slik det er i Vest-Afrika.", "Hvordan er været der trærne vokser?")] }
];
const FAKTATEKST3 = alleT(FAKTA3, `## Sneglen | 🐌 | 1
Sneglen har bare én fot. Den er bred og flat og sitter under hele kroppen.

Når sneglen går, lager den slim. Slimet er glatt. Da kan sneglen gli over skarpe steiner uten å skade seg.

Øynene sitter ytterst på to lange horn. Tar du på dem, trekker sneglen dem inn.

Noen snegler har hus på ryggen. Huset vokser sammen med sneglen. Når det er tørt og varmt, kryper den inn og venter på regn.
V: Hvor mange føtter har sneglen? | én | to | ingen // Det står i den første setningen: «Sneglen har bare én fot.»
V: Hvor sitter øynene? | Ytterst på hornene | Under foten | På huset // Det står i den tredje delen av teksten.
V: Hvorfor skader ikke sneglen seg på skarpe steiner? | Den glir på slim | Den har sko | Den flyr over dem // Slimet er glatt og beskytter foten.
V: Når ser du nok flest snegler ute? | Etter regn | Midt på en varm dag | Når det er tørt // Når det er tørt og varmt, kryper sneglen inn i huset og venter på regn. // Hva venter sneglen på?
U: Gjør setningene riktige. | Sneglen lager [slim/honning/silke]. Øynene sitter på to [horn/føtter/vinger]. // Begge deler står i teksten.
## Brannbilen | 🚒 | 1.5
Når alarmen går på brannstasjonen, må det skje fort. Klærne til brannfolkene står klare: Buksene er trukket ned over støvlene, så det bare er å hoppe rett oppi.

Brannbilen har med seg mye. Den har slanger, øks, hjelmer og en stige på taket. Mange brannbiler har også en egen tank med vann.

Bilen har blått lys og sirene. Da skjønner alle at de må flytte seg.

Brannfolk slokker ikke bare branner. De hjelper til når det har vært en ulykke på veien, og noen ganger redder de en katt som sitter fast i et tre.
V: Hvorfor er buksene trukket ned over støvlene? | Så brannfolkene kan kle på seg fort | Så støvlene holder seg varme og tørre | Fordi det ser fint ut // Når alarmen går, må det skje fort. Da er det bare å hoppe rett oppi. // Hva må skje fort?
F: Hva har brannbilen med seg? | slanger | stige | øks || senger | sykler // Det står i den andre delen av teksten.
V: Hva gjør du når du hører sirenen? | Går til siden | Løper etter bilen | Stiller deg foran // Blått lys og sirene betyr at alle må flytte seg.
J: Slokker brannfolk bare branner? | Nei // De hjelper også til ved ulykker, og noen ganger redder de katter.
P: Hva er tingene til? | slangen = sprute vann | stigen = komme høyt opp | sirenen = si fra at bilen kommer // Tenk på hva du ville brukt dem til. // Hva ville du brukt for å nå et vindu i tredje etasje?
## Frosken | 🐸 | 2
Frosken lever to liv. Først bor den i vann, og så bor den på land.

Om våren legger froskene egg i dammen. Eggene ligger sammen i en geléaktig klump. Ut av eggene kommer det små, svarte dyr med hale. De heter **rumpetroll**.

Rumpetrollene puster med gjeller, slik fisker gjør. Etter noen uker skjer det noe rart. Det vokser ut bakbein, og så frambein. Halen blir mindre og mindre. Til slutt er den helt borte, og en bitte liten frosk hopper opp på land.

Den voksne frosken fanger fluer og andre små dyr med en lang, klebrig tunge.
R: Hvordan blir en frosk til? | egg | rumpetroll med hale | rumpetroll med bein | liten frosk på land // Følg teksten ovenfra.
V: Hva er et rumpetroll? | En froskeunge med hale | Et troll som bor i skogen | En voksen frosk // De små, svarte dyrene som kommer ut av eggene, heter rumpetroll.
V: Hvordan puster rumpetrollet? | Med gjeller | Med halen | Med tunga // Det puster med gjeller, slik fisker gjør.
V: Hvorfor står det at frosken «lever to liv»? | Den bor først i vann og så på land | Den våkner igjen hver gang den dør | Den har to hoder // Setningen etter forklarer det. // Hva står i setningen rett etter?
M: Trykk på setningen som forteller hvordan frosken får tak i mat. | Om våren legger froskene egg i dammen. | Halen blir mindre og mindre. | *Den voksne frosken fanger fluer med en lang, klebrig tunge. // Tunga er klebrig, så fluene setter seg fast.
T: Hva heter dammens små, svarte dyr med hale? | rumpetroll | rumpetrollene // Ordet står med tykke bokstaver.
## Tennene dine | 🦷 | 2.5
De første tennene dine heter **melketenner**. Du har tjue av dem. Når du er rundt seks år, begynner de å løsne. Under dem venter de nye tennene, som skal vare resten av livet.

Tennene foran er flate og skarpe. De biter av maten. Hjørnetennene er spisse og river. Jekslene bak er brede og tygger maten i små biter.

Det ytterste laget på tanna heter **emalje**. Det er det hardeste i hele kroppen din. Likevel kan det bli hull. I munnen bor det bakterier som elsker sukker. Når de spiser, lager de syre, og syren tærer på emaljen.

Derfor pusser vi tennene morgen og kveld.
V: Hvor mange melketenner har et barn? | tjue | seks | tolv // Det står i den første delen: «Du har tjue av dem.»
P: Hva gjør tennene? | tennene foran = biter av | hjørnetennene = river | jekslene = tygger // Se i den andre delen av teksten.
V: Hva er det som lager hull i tennene? | Syre fra bakterier | Tannbørsten | Nye tenner // Bakteriene spiser sukker og lager syre.
R: Hvordan blir det hull? Sett det i rekkefølge. | Du spiser noe søtt. | Bakteriene spiser sukkeret. | Bakteriene lager syre. | Emaljen får hull. // Ett skritt fører til det neste. // Hva må bakteriene ha før de kan lage syre?
V: Hvorfor må du passe ekstra godt på de nye tennene? | De skal vare resten av livet | De er mindre enn de gamle | De faller ut etter et år // Du får ikke nye tenner en gang til. // Hvor mange ganger får du nye tenner?
## Regnbuen | 🌈 | 3
Lyset fra sola ser hvitt ut. Men egentlig er det satt sammen av mange farger!

Når det regner og sola skinner **samtidig**, treffer lyset millioner av små dråper. Inni dråpen blir lyset bøyd og delt opp. Rødt går én vei og blått en litt annen. Da ser vi fargene hver for seg: rødt, oransje, gult, grønt, blått og fiolett.

Vil du finne en regnbue, må du ha sola i **ryggen** og regnet foran deg.

Du kan lage din egen regnbue. Still deg med ryggen mot sola en sommerdag, og sprut vann fra en hageslange i en fin dusj. Ser du den?

Du kan aldri komme fram til enden av regnbuen. Når du flytter deg, flytter den seg også.
F: Hva må til for at vi skal se en regnbue? | sol | regn eller små vanndråper || snø | helt mørk himmel // Det må være sol og vanndråper samtidig.
V: Hvor må sola være når du ser regnbuen? | Bak deg | Foran deg | Under deg // Du må ha sola i ryggen og regnet foran deg.
V: Hvorfor virker det med en hageslange? | Den lager små vanndråper, akkurat som regn | Vannet i slangen er farget | Slangen er buet // Lyset trenger små dråper å gå gjennom. Det er det samme om de kommer fra en sky eller en slange. // Hva lager både regnskyen og slangen?
V: Hvorfor finner ingen skatten ved enden av regnbuen? | Regnbuen flytter seg når du flytter deg | Noen har vært der og tatt den først | Den er for tung // Du kan aldri komme fram til enden. // Les den siste delen av teksten.
V: Hva betyr **samtidig**? | på samme tid | etter hverandre | veldig fort // Det må regne og være sol på én gang.
U: Fullfør forklaringen. | Lyset fra sola går inn i [dråpene/skyene]. Der blir det [delt opp/slokket], og vi ser mange [farger/skygger]. // Dette er kortversjonen av hele teksten.
## Sjiraffen | 🦒 | 3
Sjiraffen er verdens høyeste dyr. En hann kan bli over fem meter høy. Den kunne ha kikket inn i andre etasje i et hus!

Halsen er nesten to meter lang. Likevel har den bare sju knokler i nakken, akkurat like mange som du har. De er bare mye lengre.

Med den lange, mørke tunga plukker sjiraffen blader fra trær med skarpe torner. Der oppe får den maten i fred, for ingen andre dyr på bakken når så høyt.

Men det er ikke alltid lett å være høy. Når sjiraffen skal drikke, må den sprike med frambeina for å nå ned til vannet. Da er den ikke rask til å løpe hvis det kommer en løve.

Når en sjiraffunge blir født, faller den nesten to meter rett ned på bakken. Etter en time kan den stå på egne bein.
V: Hvor mange knokler har sjiraffen i nakken? | sju | sytti | to // Den har sju, akkurat som du.
V: Hvorfor får sjiraffen maten i fred? | Andre dyr når ikke så høyt | Den spiser bare om natta | Den er farlig for alle // Bladene sitter høyt oppe i trærne.
V: Når er det farligst å være sjiraff? | Når den drikker | Når den spiser | Når den står oppreist // Når den spriker med beina, kan den ikke løpe fort. // Når er sjiraffen treg til å løpe?
S: Er det bra eller vanskelig å være så høy? | bra: får mat høyt oppe; ser langt | vanskelig: å drikke vann; den nyfødte ungen faller langt // Å være høy har både gode og dårlige sider. // Tenk deg at du er fem meter høy.
V: Hva sammenligner forfatteren sjiraffen med for å vise hvor høy den er? | Et hus | Et tre | En løve // «Den kunne ha kikket inn i andre etasje i et hus!» Da er det lettere å se det for seg.
J: Har sjiraffen flere knokler i nakken enn du har? | Nei // Den har like mange, men de er mye lengre.
## Glass av sand | 🏖️ | 3.5
Tenk at vinduet du ser ut av, en gang var sand!

På glassverket blander de sand med noen andre stoffer. Så varmer de alt sammen i en ovn til over tusen grader. Da smelter sanden. Den blir til en seig, glødende masse, nesten som sirup.

Skal det bli et vindu, må massen flyte utover til den er helt flat. Skal det bli en flaske, blåser man luft inn i den, omtrent som når du blåser en såpeboble. Så må glasset bli kaldt **veldig sakte**. Blir det kaldt for fort, sprekker det.

Glass kan brukes om igjen og om igjen. Et knust syltetøyglass kan smeltes og bli en ny flaske. Det går med mindre energi enn å lage glass av ny sand. Derfor er det lurt å legge gamle glass i glassdunken, og ikke i restavfallet.
R: Hvordan blir sand til en flaske? | Sanden blandes med andre stoffer. | Blandingen smelter i ovnen. | Man blåser luft inn i massen. | Flaska blir sakte kald. // Først blande, så varme, så forme og til slutt kjøle.
V: Hva skjer hvis glasset blir kaldt for fort? | Det sprekker | Det blir farget | Det blir til sand igjen // Derfor må glasset kjøles veldig sakte.
V: Hvorfor er det lurt å levere gamle glass? | Det går med mindre energi enn å lage nytt av sand | Gammelt glass er penere | Vi har for mye energi // Det står i den siste delen.
M: Trykk på setningen som er forfatterens **råd** til deg. | Da smelter sanden. | Glass kan brukes om igjen og om igjen. | *Derfor er det lurt å legge gamle glass i glassdunken. | Tenk at vinduet du ser ut av, en gang var sand! // Et råd forteller hva du bør gjøre. // Hvilken setning ber deg gjøre noe?
V: Hvorfor skriver forfatteren «nesten som sirup»? | For å vise hvordan massen ser ut og flyter | Fordi massen smaker søtt | Fordi de har sirup i glasset // Du har aldri sett smeltet glass, men du har sett sirup. // Hvordan renner sirup?
P: Hvilken likhet bruker forfatteren? | smeltet glass = sirup | å blåse en flaske = å blåse en såpeboble // Slike sammenligninger hjelper oss å se det for oss.
## Edderkoppen | 🕷️ | 4
Er edderkoppen et insekt? Mange tror det. Men tell beina! Et insekt har seks bein, og edderkoppen har åtte. Den er i slekt med skorpionen.

Edderkoppen spinner tråd fra bakkroppen. Tråden er tynnere enn et hår. Likevel tåler den mer enn en ståltråd som veier like mye!

Ikke alle tråder er like. Først lager edderkoppen noen tørre tråder som går fra midten og ut, som eikene i et sykkelhjul. Så spinner den en lang, **klebrig** tråd rundt og rundt. Selv går den helst på de tørre trådene. Slik setter den seg ikke fast i sitt eget nett.

Når en flue flyr inn i nettet, begynner det å riste. Det er som om noen ringer på døra. Edderkoppen kjenner det i beina og løper ut.

Nesten alle edderkoppene i Norge er helt ufarlige for oss. De gjør nytte for seg ved å spise mygg og fluer.
V: Hvorfor er ikke edderkoppen et insekt? | Den har åtte bein | Den lager tråd | Den spiser fluer // Insekter har seks bein.
V: Hvorfor setter ikke edderkoppen seg fast? | Den går på de tørre trådene | Den kan fly | Nettet er bare klebrig når det regner // Bare noen av trådene er klebrige.
V: Hva mener forfatteren med «som om noen ringer på døra»? | Ristingen sier fra at noen er kommet | Edderkoppen har en dørklokke i nettet | Fluen lager en ringelyd // Når det rister, vet edderkoppen at det er noe i nettet. // Hva får du vite når noen ringer på hos deg?
R: Hvordan fanger edderkoppen fluen? | Den lager tørre tråder fra midten og ut. | Den spinner en klebrig tråd rundt. | En flue flyr inn i nettet. | Nettet rister. | Edderkoppen løper ut. // Først må nettet være ferdig.
P: Hva sammenlignes med hva? | de tørre trådene = eikene i et hjul | ristingen i nettet = noen ringer på | hvor sterk tråden er = en ståltråd // «… som eikene i et sykkelhjul», «… som om noen ringer på døra» og «… mer enn en ståltråd». // Let etter ordene «som» og «enn» i teksten.
V: Hvorfor kan det være bra å ha edderkopper rundt huset? | De spiser mygg og fluer | De vasker vinduene | De skremmer bort katter // Det står i den siste setningen.
## Bokstaver du kan kjenne | 👆 | 4.5
For to hundre år siden var det nesten umulig å lese hvis du var blind. Det fantes noen få bøker med vanlige bokstaver som stakk opp fra papiret, men de var svære, dyre og trege å lese.

En fransk gutt som het Louis Braille, ble blind da han var liten. Han elsket å lære, og han ville lese like fort som alle andre. Da han var femten år, hadde han funnet løsningen: et system med **seks prikker**.

Prikkene er små kuler i papiret. Hver bokstav har sitt eget mønster. A er bare én prikk. B er to prikker over hverandre. En som har øvd mye, lar fingrene gli bortover linja og leser nesten uten å tenke på det.

I dag heter det **punktskrift**, og den finnes over hele verden. Kjenn etter på knappene i en heis eller på en medisineske neste gang. Der står det noe til noen som ser med fingrene.
V: Hva var problemet med de gamle bøkene for blinde? | De var store, dyre og trege å lese | De hadde for mange bilder | De var skrevet på et fremmed språk // Det står i den første delen.
V: Hvor gammel var Louis da systemet var klart? | femten år | seks år | to hundre år // «Da han var femten år, hadde han funnet løsningen.»
V: Hva betyr det å «se med fingrene»? | Å lese ved å kjenne på prikkene | Å peke på bildene mens man leser | Å tegne med fingermaling // Blinde leser med fingertuppene. // Hva bruker blinde i stedet for øynene når de leser?
V: Hvorfor er det punktskrift på medisinesker? | Så blinde kan vite hva som er inni | Så eska ser finere ut | Så eska ikke glir ut av hånda di // Det er viktig å ta riktig medisin. Da må alle kunne lese hva det er. // Hva kunne skjedd hvis du ikke visste hva som var i eska?
S: Hvordan var det før, og hvordan er det nå? | før: få og dyre bøker; vanlige bokstaver som stakk opp | nå: seks prikker; punktskrift i heiser // Systemet til Louis Braille forandret alt.
M: Trykk på setningen som forteller **hvorfor** Louis ville finne på noe nytt. | A er bare én prikk. | Prikkene er små kuler i papiret. | *Han ville lese like fort som alle andre. | I dag heter det punktskrift. // Det var ønsket om å lese som drev ham. // Hva var det Louis ønsket seg?
T: Hva heter skriften som leses med fingrene? | punktskrift | punktskriften | braille // Ordet står med tykke bokstaver.
## Klokka rundt jorda | 🌍 | 5
Klokka åtte om morgenen spiser Sara frokost i Oslo. Akkurat da spiser faren hennes kveldsmat. Han er på jobb på New Zealand, på den andre siden av jorda.

Grunnen er at jorda snurrer. Den bruker ett døgn på å snu seg rundt én gang. Den siden som vender mot sola, har dag. Den andre siden har natt.

Hvis alle hadde hatt samme klokke, ville noen måttet spise lunsj midt på svarte natta. Derfor er jorda delt i **tidssoner**. Reiser du østover, må du stille klokka fram. Reiser du vestover, stiller du den tilbake.

Kina er et enormt land. Likevel har hele landet den samme klokka. Derfor kan sola stå opp flere timer senere på klokka helt vest i landet enn helt øst.

Når Sara vil ringe pappa, må hun altså tenke seg om først. Ringer hun rett etter skolen, vekker hun ham midt på natta.
V: Hvorfor er det dag og natt? | Jorda snurrer rundt | Sola slår seg av | Skyene dekker sola // Den siden som vender mot sola, har dag.
V: Når passer det best at Sara ringer? | Om morgenen før skolen | Om ettermiddagen etter skolen | Midt på dagen // Da er det kveld hos pappa, og han er fortsatt våken. // Hva gjør pappa når Sara spiser frokost?
V: Du reiser vestover. Hva gjør du med klokka? | Stiller den tilbake | Stiller den fram | Ingenting // Det står i den tredje delen av teksten.
V: Hva er spesielt med Kina? | Hele landet har samme klokke | Der er det alltid natt | Folk der bruker ikke klokker i det hele tatt // Landet er så stort at det kunne hatt flere tidssoner.
V: Hva ville skjedd hvis hele verden hadde samme klokke? | Noen ville hatt mørk natt klokka tolv på dagen | Jorda ville sluttet å snurre | Alle ville hatt dag samtidig // Sola kan ikke skinne på hele jorda på én gang. // Kan sola skinne på hele jorda samtidig?
U: Fullfør forklaringen. | Jorda [snurrer/står stille]. Derfor har noen [natt/vinter] mens andre har [dag/sommer]. Tidssonene gjør at klokka passer med [sola/månen]. // Dette er det viktigste i teksten.
J: Har New Zealand kveld når Norge har morgen? | Ja // Faren spiser kveldsmat når Sara spiser frokost.
## Blekkspruten
P: Hva er det lurt til? | sugekopper = holde fast | blekk = gjemme seg i en sky | skifte farge = se ut som en stein // Alt dette hjelper blekkspruten.
T: Hvor mange hjerter har blekkspruten? Skriv tallet med bokstaver. | tre // Inni kroppen har den **tre** hjerter.
## Nordlyset
J: Kan fly komme like høyt som nordlyset? | Nei // Nordlyset er omtrent hundre kilometer over bakken, mye høyere enn fly.
R: Hvordan blir nordlyset til? | Sola sender ut bittesmå biter. | Bitene suser gjennom verdensrommet. | De treffer lufta høyt over jorda. | Lufta lyser. // Det begynner på sola og slutter over hodet ditt.
## Pinnsvinet
S: Hva kan du gjøre for et pinnsvin? | bra: sette fram vann; la løvhaugen ligge | ikke bra: gi det melk; vekke det om vinteren // Melk gir vondt i magen. Løvhaugen kan være en god soveplass. // Hvor sover pinnsvinet om vinteren?
## Skjelettet ditt
P: Hva passer sammen? | lårbeinet = den lengste knokkelen | knokkel i øret = den minste knokkelen | hodeskallen = beskytter hjernen // Se i den første og den tredje delen.
T: Hvor mange knokler har en voksen? Skriv tallet. | 206 // En voksen har 206, og en baby har omtrent 300.
## Vulkaner
R: Følg den smeltede steinen. | Den er magma under jorda. | Den renner som lava. | Den blir kald. | Den er hard, svart stein. // Fra varmt og flytende til kaldt og hardt.
## Honningbiene
P: Hvem gjør hva? | dronninga = legger egg | arbeiderne = henter mat | dansen = viser veien // Alle i kuben har en jobb.
## Isbjørnen
M: Trykk på setningen som forteller hva den **spiser**. | Ungene blir født i et hi av snø. | Pelsen er tett og varm. | *Isbjørner spiser mest sel. | Isbjørnen ser hvit ut. // Selen er den viktigste maten.
## Fra tre til sjokolade
S: Hvor skjer det? | der kakaoen vokser: bønnene ligger i en haug; bønnene tørkes i sola | på fabrikken: bønnene ristes; bønnene males // Først arbeidet på gården, så arbeidet på fabrikken.
`);
ferdighet({
  id: "l3-finn", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Finn svaret i faktateksten", ikon: "🔎", om: "Les om dyr, vulkaner og nordlys, og finn fram til svarene.", faa: 8, antall: 8,
  forklar: () => [
    { t: "En **faktatekst** forteller om noe som er sant. Du leser den for å lære noe.", f: side(["Pinnsvinet er våkent om natta.", "Da leter det etter biller,", "snegler og meitemark."], { tittel: "Pinnsvinet" }) },
    { t: "Hvert **avsnitt** handler gjerne om sin ting. Spør deg selv etterpå: Hva handlet dette avsnittet om?", f: F.svg(300, 130, ["utseende", "mat", "vinteren"].map((t, i) => A.inn(`<rect x="10" y="${6 + i * 42}" width="150" height="34" rx="8" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M22 ${17 + i * 42}h120M22 ${28 + i * 42}h90" stroke="${FARGE[FREK[i]]}" stroke-width="4" stroke-linecap="round"/>` + F.tx(175, 30 + i * 42, t, { s: 20, a: "start", f: FREK[i] }), .2 + i * .5)).join("")) },
    { t: "Får du et spørsmål, finner du det viktigste ordet i det. **Hva spiser pinnsvinet?** Da leter du etter mat i teksten.", f: side(["Pinnsvinet er våkent om natta.", ["Da leter det etter biller,"], ["snegler og meitemark."]], { d: 1 }) },
    { t: "Skum over teksten med øynene, som en ugle på jakt. Du trenger ikke lese **alt** en gang til.", f: em("🦉") },
    { t: "Pass på! Svaret skal stå i **teksten**. Det holder ikke at du tror det.", f: snakk([["🧒", "Pinnsvin elsker melk!"], ["🦔", "Au, magen! Les en gang til."]]) }
  ],
  oppgave: (n, r) => lesG(FAKTATEKST3, n, r)
});

const FORT3 = [
  { t: "Trollet som mistet stemmen", e: "🧌", x: "Trollet Brumle hadde den kraftigste stemmen i hele Storfjellet. Når han ropte «god morgen», raste det steiner ned i dalen.\n\nEn dag var stemmen borte. Brumle åpnet munnen, men det kom bare et lite pip. Nå ble det stille i fjellet. Og da skjedde det noe rart. Et ekorn kom fram. Så en rev. Så to barn med hver sin ryggsekk.\n\n«Er det du som bor her?» spurte barna. «Vi har aldri turt å komme opp før. Det bråket så fælt.»\n\nBrumle ville svare, men kunne ikke. I stedet lagde han te til alle sammen.\n\nEtter en uke kom stemmen tilbake. Nå bruker Brumle den bare på lørdager. Resten av uken hvisker han. Han vil jo gjerne høre når noen banker på.", sp: [V("Hva skjedde når trollet ropte før?", "Det raste steiner", "Det ble helt stille i fjellet|Dyrene kom fram", "Det står: «… raste det steiner ned i dalen.»"), V("Hvorfor kom barna først nå?", "De hadde vært redde for bråket", "De hadde vært syke|De fant ikke veien til trollet", "De sier: «Vi har aldri turt å komme opp før. Det bråket så fælt.»"), RK("Hvem kom fram? Begynn med den første.", "Et ekorn|En rev|To barn", "Det står i det andre avsnittet."), V("Hvorfor hvisker Brumle nå?", "Han vil ha besøk", "Han har vondt i halsen|Han har mistet stemmen", "Han har lært at det er hyggelig med besøk, og han vil høre når noen banker på.", "Les de to siste setningene."), V("Hva har trollet lært?", "Er du litt stille, tør andre å komme nærmere", "Te er sunt|Man må rope høyere hvis man vil ha gjester", "Da det ble stille, fikk han venner.", "Hva forandret seg da stemmen ble borte?")] },
  { t: "Nattbussen", e: "🚌", x: "Klokka tolv om natta stoppet det en blå buss utenfor vinduet til Aisha. Den svevde i lufta. Sjåføren var en ugle med skyggelue.\n\n«Siste avgang til Månen», sa ugla. «Har du billett?»\n\nAisha lette i lommene på pysjen. Hun fant bare en halvspist kjeks.\n\n«Perfekt», sa ugla. «Kjeks er den vanligste billetten.»\n\nBussen fór av sted mellom stjernene. På Månen fikk Aisha hoppe så høyt hun ville. Hun hoppet over tre kratere på én gang. Men så begynte hun å gjespe.\n\nDa Aisha våknet, lå hun i sin egen seng. «For en drøm!» tenkte hun. Så satte hun føttene på gulvet. Det knaste. Tøflene var fulle av grå, fin sand.", sp: [V("Hvem kjørte bussen?", "En ugle", "Aisha|En astronaut", "Det står: «Sjåføren var en ugle med skyggelue.»"), V("Hva brukte Aisha som billett?", "En kjeks", "Penger|En tøffel", "Ugla sier: «Kjeks er den vanligste billetten.»"), V("Hva gjorde Aisha på Månen?", "Hun hoppet høyt", "Hun sov|Hun samlet stein", "Hun hoppet over tre kratere på én gang."), V("Hvor kom sanden i tøflene fra?", "Månen", "Stranda|Sandkassa", "Det er forfatterens lille hint om at turen kanskje var ekte likevel!", "Hvor hadde Aisha vært?"), V("Hva trodde Aisha da hun våknet?", "At det var en drøm", "At hun var syk|At hun var på Månen", "Hun tenkte: «For en drøm!»")] },
  { t: "Verdens dårligste pirat", e: "🏴‍☠️", x: "Kaptein Rødskjegg var redd for vann. Det er litt upraktisk når man er pirat. Han ble sjøsyk, han kunne ikke svømme, og han syntes papegøyer var skumle.\n\n«Kaptein, vi ser et skip!» ropte mannskapet. «Skal vi angripe?»\n\n«Kan vi ikke heller invitere dem på kaffe?» sa Rødskjegg.\n\nDe andre piratene stirret på ham. Men de var sultne, så de sa ja. Rødskjegg bakte kanelboller, for det var han virkelig god til. Snart satt femti sjøfolk fra to skip og spiste så smulene fløy.\n\n«Dette er bedre enn gull», sa den ene.\n\nNå har Rødskjegg solgt skipet. Han har åpnet bakeri ved havna. Over døra henger et svart flagg med en hodeskalle. Hodeskallen har kokkelue.", sp: [FL("Hva likte ikke Rødskjegg?", "Vann|Papegøyer", "Kanelboller|Kaffe", "Han var redd for vann, og han syntes papegøyer var skumle."), V("Hva var han god til?", "Å bake", "Å svømme|Å seile", "Det står: «Rødskjegg bakte kanelboller, for det var han virkelig god til.»"), V("Hva ville han gjøre i stedet for å angripe?", "Be de andre på kaffe", "Rømme|Gjemme seg", "Han sa: «Kan vi ikke heller invitere dem på kaffe?»"), V("Hva slags flagg har bakeriet?", "En hodeskalle med kokkelue", "En bolle med øyne|En papegøye med en bolle i nebbet", "Det står i de to siste setningene."), V("Hva passer best om Rødskjegg?", "Han fant ut hva han var god til", "Han ble den modigste av alle piratene|Han ble rik på gull", "Han var en dårlig pirat, men en god baker.", "Hvordan hadde han det før, og hvordan har han det nå?")] },
  { t: "Telt i hagen", e: "⛺", x: "«I natt sover vi ute», sa Mathias. «Helt alene!»\n\nLillebror Elias nikket. De satte opp teltet midt på plenen. De hadde lommelykt, saft og ni brødskiver.\n\nKlokka ni var det fortsatt lyst. Klokka ti spiste de den siste brødskiva. Klokka elleve hørte de noe. Snøft. Snøft, snøft.\n\n«En bjørn», hvisket Elias.\n\n«Det er ikke bjørner i hagen», sa Mathias. Men han dro soveposen opp til nesa.\n\nTeltduken bulte innover. Noe stort og mørkt sto rett utenfor. Glidelåsen gikk sakte opp …\n\n«Hei», sa pappa. «Jeg får ikke sove. Er det plass til én til?» Han hadde med pute og en pose boller.\n\n«Ja!» ropte begge to. Kanskje litt for fort.", sp: [V("Hvor satte de opp teltet?", "I hagen", "I skogen|På fjellet", "Tittelen sier det, og teltet står «midt på plenen»."), V("Hvem var det som snøftet?", "Pappa", "En bjørn|En hund", "Det var pappa som sto utenfor teltet."), V("Hvordan ser vi at også Mathias var redd?", "Han dro soveposen opp til nesa", "Han lo høyt|Han spiste ei brødskive", "Han later som han er tøff, men gjemmer seg i soveposen.", "Hva gjør Mathias etter at han har sagt at det ikke er bjørner der?"), V("Hvorfor svarte guttene så fort ja?", "De var glade for å få selskap", "De var sultne og ville ha middag|De ville hjem", "De hadde vært redde, og da er det godt at pappa kommer.", "Hvordan hadde de det rett før pappa kom?"), V("Hva er «litt for fort» et hint om?", "At de prøver å skjule at de var redde", "At de har dårlig tid|At pappa løp", "De ville være tøffe og sove «helt alene».", "Hva sa Mathias helt i starten?")] },
  { t: "Kongen som aldri sov", e: "👑", x: "Kong Karl var så travel at han hadde sluttet å sove. «Søvn er bortkastet tid», sa han. I stedet jobbet han hele natta.\n\nDen første uka gikk det fint. Den andre uka tok han på seg krona opp ned. Den tredje uka ga han hesten sin en medalje og hoppet opp på ministeren.\n\n«Majestet», sa den lille kokkejenta Liv, «kan jeg få lese noe for Dem? Det er en viktig rapport om sauer.»\n\nKongen satte seg. Liv leste med rolig stemme: «Den første sauen gikk over broen. Så gikk den andre sauen over broen. Så den tredje …»\n\nVed sau nummer tolv snorket kongen. Han sov i fire dager. Da han våknet, lagde han en ny lov: Ingen i hele landet får jobbe etter leggetid. Ikke engang konger.", sp: [V("Hvorfor sluttet kongen å sove?", "Han syntes det var bortkastet tid", "Han var redd for mørket under senga|Senga var hard", "Kongen sa: «Søvn er bortkastet tid.»"), V("Hva gikk galt den tredje uka?", "Han blandet hesten og ministeren", "Han mistet krona|Han ble så sint at kokken måtte gå", "Hesten fikk medaljen, og ministeren ble hoppet opp på. Han var altfor trøtt!", "Hvem skulle fått medaljen? Hvem pleier man å ri på?"), V("Var rapporten egentlig viktig?", "Nei, den skulle få kongen til å sovne", "Ja, sauene var borte|Ja, broen var ødelagt", "Liv lurte ham til å telle sauer!", "Hva gjør folk når de ikke får sove?"), V("Hva sier den nye loven?", "Ingen får jobbe etter leggetid", "Alle må telle sauer før frokost|Hester får medalje", "Det står i de siste setningene."), V("Hvilket ord passer best om Liv?", "Lur", "Lat|Sint", "Hun fant en klok måte å hjelpe kongen på.")] },
  { t: "Matpakketyven", e: "🥪", x: "Tre dager på rad manglet det en matpakke i klasse 3B. På mandag var det Emmas. På tirsdag var det Alis. På onsdag var det lærerens.\n\n«Vi må ha en plan», sa Emma. Hun smurte en brødskive med ekstra mye makrell i tomat og la den på hylla. Så strødde de mel på gulvet.\n\nEtter friminuttet var brødskiva borte. Men i melet var det spor. Små, runde poter gikk fra hylla, under vasken og bort til skapet med regntøy.\n\nAli åpnet skapet forsiktig. Der lå vaktmesterens katt på en haug med votter. Hun hadde tomat på nesa. Og inntil magen hennes lå det fire bittesmå kattunger.\n\n«Hun spiste jo for fem», hvisket Emma.", sp: [V("Hvem mistet matpakka si på tirsdag?", "Ali", "Emma|Læreren", "Det står: «På tirsdag var det Alis.»"), V("Hva brukte de melet til?", "Å se spor etter tyven", "Å bake brød til frokosten|Å lokke en mus", "I melet på gulvet ble det spor etter poter.", "Hva så de i melet etterpå?"), V("Hvem var tyven?", "En katt", "Vaktmesteren|En rev", "Vaktmesterens katt lå i skapet med tomat på nesa."), V("Hva mente Emma med at katten «spiste for fem»?", "Hun trengte mat for å gi melk til ungene", "Hun var fem år|Hun hadde stjålet fem matpakker", "Katten og fire kattunger er fem. Mora må spise godt for å lage melk.", "Hvor mange lå det i skapet?"), { type: "tall", sp: "Hvor mange kattunger var det?", svar: 4, maks: 1, hint: HT, losning: "Det står: «fire bittesmå kattunger»." }] },
  { t: "Farmors gamle sko", e: "👞", x: "På loftet fant Ingrid et par brune sko. De var slitte og altfor store. «Hvem sine er disse?» spurte hun.\n\nFarmor ble stille en stund. «Det er skoene jeg gikk til Norge i», sa hun. «Jeg var åtte år, akkurat som du er nå. Det var krig der vi bodde. Skoene tilhørte broren min. Jeg stappet avispapir i tærne så de skulle passe.»\n\nIngrid stakk hånda ned i den ene skoen. Papiret var der ennå, hardt og gult.\n\n«Var du redd?» spurte hun.\n\n«Ja», sa farmor. «Men broren min sang hele veien. Så hørte vi ikke hvor stille det var.»\n\nDen kvelden tok Ingrid på seg skoene og gikk rundt bordet. Farmor nynnet. Det var en sang Ingrid aldri hadde hørt før.", sp: [V("Hvor gammel var farmor da hun kom til Norge?", "Åtte år", "Fire år|Atten år", "Hun sier: «Jeg var åtte år, akkurat som du er nå.»"), V("Hvorfor måtte familien reise?", "Det var krig", "De ville på ferie|De trengte nye sko", "Farmor sier: «Det var krig der vi bodde.»"), V("Hvorfor var det papir i skoene?", "De var for store", "De var våte|Det var et hemmelig brev", "Skoene var brorens, så farmor stappet papir i tærne for at de skulle passe."), V("Hvorfor sang broren hele veien?", "For at de skulle være mindre redde", "Fordi han øvde til en stor konsert|For å vekke folk", "Sangen gjorde at de ikke hørte den skumle stillheten.", "Hva sier farmor om stillheten?"), V("Hvilken sang nynnet nok farmor på?", "Den broren hennes sang", "En sang hun hørte på radioen|En bursdagssang", "Det står ikke rett ut, men hun tenkte på turen og broren.", "Hva hadde de to snakket om den dagen?")] },
  { t: "Oppfinneren i 3A", e: "⚙️", x: "Jonas elsket å finne opp ting. På mandag lagde han en maskin som skulle smøre brødskiver. Den smurte syltetøy på taket. På tirsdag lagde han en paraply til hunden. Hunden spiste den.\n\n«Kanskje du skal gi deg?» sa storesøster.\n\n«Nei», sa Jonas. «Nå vet jeg to måter det **ikke** virker på.»\n\nPå onsdag regnet det inn i klasserommet. Vannet dryppet rett ned på pulten til læreren. Jonas hentet en tom flaske, en slange og litt teip. Ti minutter senere rant vannet fra taket, gjennom slangen og rett ut i blomsterpottene.\n\n«Jonas!» sa læreren. «Dette virker jo!»\n\nJonas ble rød i ansiktet. «Ja», sa han forundret. «Det gjorde visst det.»", sp: [V("Hva gikk galt med den første maskinen?", "Den smurte syltetøy på taket", "Den spiste opp brødet til frokosten|Den ble for varm", "Det står i det første avsnittet."), V("Hva mener Jonas med «nå vet jeg to måter det ikke virker på»?", "At man lærer av å mislykkes", "At han har tenkt å gi opp helt|At hunden er dum", "Han ser på feilene som noe nyttig, og fortsetter å prøve.", "Er Jonas lei seg over at det gikk galt?"), V("Hvor havnet regnvannet til slutt?", "I blomsterpottene", "På pulten|I en bøtte", "Vannet rant gjennom slangen og ut i blomsterpottene."), FL("Hva brukte han på onsdag?", "Flaske|Slange|Teip", "Paraply|Syltetøy", "Det står: «en tom flaske, en slange og litt teip»."), V("Hvordan følte Jonas seg til slutt?", "Overrasket og litt sjenert", "Sint|Skuffet", "Han ble rød i ansiktet og svarte forundret.")] }
];
const FORTELLING3 = alleT(FORT3, `## Vottene | 🧤 | 1
Sofie hadde mistet en vott. Den var rød med hvite prikker.

Hun lette under benken. Hun lette i sekken. Hun lette bak radiatoren. Ingen vott.

«Er det denne du ser etter?» spurte Henrik. Han pekte på snømannen midt i skolegården.

Snømannen hadde en rød vott på hodet. Den så ut som en hanekam!

Sofie lo. «Han kan låne den til i morgen», sa hun.
V: Hvordan så votten ut? | Rød med hvite prikker | Hvit med røde prikker | Rød med blå striper // Det står i den første delen: «Den var rød med hvite prikker.»
V: Hvem fant votten? | Henrik | Sofie | Læreren // Henrik pekte på snømannen.
M: Trykk på setningen som forteller hvor votten var. | Hun lette i sekken. | Ingen vott. | *Snømannen hadde en rød vott på hodet. | Sofie lo. // Votten satt på hodet til snømannen.
R: Hvor lette Sofie? Sett det i rekkefølge. | under benken | i sekken | bak radiatoren // Først benken, så sekken og til slutt radiatoren.
V: Er Sofie sint til slutt? | Nei, hun synes det er morsomt | Ja, hun vil ha votten med en gang | Ja, hun gråter // Hun ler og lar snømannen låne votten. // Hva gjør Sofie når hun ser snømannen?
## Høna på besøk | 🐔 | 1
Det banket på døra hos Karim. Bank, bank, bank.

Karim åpnet. Der var det ingen. Han så ned. På matta sto det ei brun høne.

«Klukk», sa høna og gikk rett inn. Hun spiste brødsmuler under bordet. Så hoppet hun opp i sofaen.

Litt etter kom naboen. Hun var andpusten. «Har du sett Pernille?» spurte hun.

«Hun ser på tv», sa Karim.
V: Hvem banket på døra? | Høna | Naboen | Karim // Det sto ei høne på matta. Hun hadde hakket på døra med nebbet. // Hvem sto utenfor da Karim åpnet?
V: Hva heter høna? | Pernille | Klukk | Karim // Naboen spør: «Har du sett Pernille?» // Hvem er det naboen leter etter?
V: Hva spiste høna? | Brødsmuler | Korn | Mark // Hun spiste brødsmuler under bordet.
R: Hva skjer? Sett det i rekkefølge. | Det banker på døra. | Høna går inn. | Høna hopper opp i sofaen. | Naboen kommer. // Naboen kommer aller sist.
V: Hvorfor var naboen andpusten? | Hun hadde løpt og lett | Hun hadde danset hele natta | Hun var syk // Hun lette etter høna si, og da løp hun nok fort. // Hva gjør du når du leter etter noe som er borte?
## Tann nummer sju | 🦷 | 1.5
Tanna til Mina var løs. Den vippet fram og tilbake.

«Skal vi dra den ut med en tråd?» spurte pappa.

«Nei!» sa Mina. «Den skal komme av seg selv.»

Hun spiste suppe til middag. Hun spiste yoghurt til kvelds. Tanna satt der ennå.

Neste morgen gjespet Mina så høyt hun kunne. Noe lite og hvitt fløy gjennom lufta og landet i kaffekoppen til pappa.

Plopp!
V: Hva ville pappa gjøre? | Dra ut tanna med en tråd | Ta med barnet til tannlegen | Lage suppe // Han spurte: «Skal vi dra den ut med en tråd?»
V: Hva var det som fløy gjennom lufta? | Tanna | En sukkerbit | En flue // Den var liten og hvit, og den kom da Mina gjespet. // Hva hadde vært løst i munnen til Mina?
F: Hva spiste Mina mens tanna var løs? | suppe | yoghurt || eple | knekkebrød // Hun spiste suppe til middag og yoghurt til kvelds.
V: Hvorfor spiste Mina suppe og yoghurt? | Det er myk mat | Det er det eneste hun liker | Pappa hadde ikke noe annet // Når en tann er løs, er det vondt å tygge hard mat. // Er suppe og yoghurt hardt eller mykt?
U: Fullfør setningen. | Tanna kom ut fordi Mina [gjespet/sov/ropte] høyt, og den landet i [kaffen/suppa/senga]. // Mina gjespet, og tanna landet i kaffekoppen.
## To hus og en kanin | 🐇 | 2
Leah har to hjem. Den ene uka bor hun i et gult hus med mamma. Den andre uka bor hun i en leilighet med pappa.

Kaninen Snus har også to hjem. Han flytter sammen med Leah hver fredag, i et bur med teppe over.

En fredag var buret tomt. Leah lette overalt. «Vi kan ikke dra uten ham!» sa hun.

Mamma ringte pappa. «Er kaninen hos deg?» spurte hun.

«Nei, men det ligger ei halv gulrot under senga», sa pappa.

Da hørte Leah en lyd fra sekken sin. Knask, knask. Inne blant bøker og klær satt Snus. Han hadde pakket seg selv.
V: Hvor ofte flytter Leah og Snus? | Hver fredag | Hver dag | Hver måned // Det står at han flytter sammen med Leah hver fredag.
S: Hva hører til hvilket hjem? | hos mamma: gult hus | hos pappa: leilighet; ei halv gulrot under senga // Mamma bor i det gule huset, og pappa bor i leiligheten.
V: Hvor var Snus? | I sekken | Hos pappa | Under senga // Leah hørte lyden fra sekken sin.
M: Trykk på setningen som gir Leah et spor, så hun skjønner hvor Snus er. | En fredag var buret tomt. | Mamma ringte pappa. | *Da hørte Leah en lyd fra sekken sin. | Han hadde pakket seg selv. // Lyden «knask, knask» røper hvor han er. // Hva får Leah til å se i sekken?
V: Hva betyr det at Snus hadde «pakket seg selv»? | Han hadde krøpet opp i sekken | Han hadde lagt klær i en koffert | Noen hadde pakket ham inn i papir // Vanligvis pakker vi ting. Denne gangen var det kaninen som havnet i sekken helt på egen hånd. // Hvem hadde lagt ham i sekken?
V: Hva slags lyd er «knask, knask»? | Lyden av noen som tygger | Lyden av noen som snorker | Lyden av noen som graver // Kaninen spiste i sekken. // Si lyden høyt. Hva gjør kaninen?
## Spøkelset i kjelleren | 👻 | 2.5
Hver kveld klokka åtte kom det en lyd fra kjelleren. Ooooo-iiiii. Ooooo-iiiii.

«Det er et spøkelse», hvisket Nils til lillesøster Aurora.

«Da må vi hilse på det», sa Aurora. Hun var fem år og redd for ingenting.

De listet seg ned trappa. Lyden ble høyere. Nils holdt lommelykta med begge hender. Aurora åpnet døra.

Der satt mamma på en krakk. Hun hadde en fele under haken og svetteperler i panna.

«Å nei», sa hun. «Det skulle være en overraskelse til bursdagen til bestefar.»

Nils senket lommelykta. «Du …», sa han. «Når har bestefar bursdag?»

«I morgen», sa mamma.

«Da må du kanskje øve litt til», sa Nils.
V: Hva var det som laget lyden? | Mamma som spilte fele | Et spøkelse | Vinden // Mamma satt i kjelleren og øvde på fele.
V: Hvem av barna var modigst? | Aurora | Nils | Begge var like redde // Aurora ville hilse på spøkelset. Nils holdt lommelykta med begge hender. // Hvem ville hilse på spøkelset?
V: Hvordan ser vi at Nils var redd? | Han holdt lommelykta med begge hender | Han åpnet døra | Han lo høyt // Når vi er redde, holder vi ofte hardt i noe. // Se på hendene til Nils.
V: Hva mener Nils til slutt? | At mamma ikke spiller så fint ennå | At bestefar er for gammel | At mamma bør slutte å spille på fele // Han sier det på en snill måte: «Da må du kanskje øve litt til.» // Hvordan hørtes felespillingen ut?
V: Hvorfor øvde mamma i kjelleren? | Det skulle være en hemmelighet | Det var varmere der enn i stua | Felen var for stor // Hun sier at det skulle være en overraskelse.
R: Sett det i rekkefølge. | Nils hvisker om et spøkelse. | De lister seg ned trappa. | Aurora åpner døra. | Mamma forteller om bursdagen. // Først hører de lyden, og helt til slutt får de forklaringen.
T: Hvilket instrument spilte mamma på? Skriv ordet. | fele | en fele | ei fele | felen | fela // Det står at hun hadde en **fele** under haken.
## Bussjåføren som sang | 🎶 | 3
På bussen til skolen var det alltid stille. Folk så ned i telefonene sine.

En mandag var det en ny sjåfør. Hun het Ragna, og hun sang. Hun sang «Neste stopp er bibliooo-teket!» som om hun sto på en scene.

Noen ristet på hodet. En mann satte på seg hodetelefoner. Men Omar smilte.

På tirsdag nynnet to eldre damer med. På onsdag klappet noen takten. På fredag sang hele bussen «Skooo-len!» da Omar skulle av.

Så kom mandagen etter. Den gamle sjåføren var tilbake. Bussen var helt stille.

Omar så seg rundt. Hjertet hamret. Så reiste han seg og sang, ganske lavt: «Neste stopp er biblio …»

«… TEKET!» svarte hele bussen.
V: Hva var annerledes med Ragna? | Hun sang mens hun kjørte | Hun kjørte veldig fort | Hun var streng // Hun sang navnet på stoppene.
R: Sett det i rekkefølge. | En mann satte på seg hodetelefoner. | To damer nynnet med. | Noen klappet takten. | Hele bussen sang «Skooo-len!». // Mandag, tirsdag, onsdag og fredag. For hver dag ble flere med.
V: Hvorfor hamret hjertet til Omar? | Han var nervøs for å synge alene | Han hadde løpt for å rekke bussen | Han var redd for sjåføren // Det er skummelt å gjøre noe alene når alle andre er stille. // Hva var han i ferd med å gjøre?
V: Hva hadde Ragna fått til i løpet av uka? | Folk på bussen gjorde noe sammen | Bussen kom fortere fram | Alle hadde sluttet å bruke telefon for alltid // Først var det stille. Til slutt svarte hele bussen. // Hvordan var det på bussen før, og hvordan var det etterpå?
M: Trykk på setningen som viser at ikke alle likte sangen. | På fredag sang hele bussen. | *Noen ristet på hodet. | To eldre damer nynnet med. | Men Omar smilte. // Å riste på hodet betyr ofte at vi ikke liker noe. // Hva gjør vi med hodet når vi sier nei?
U: Fullfør sammendraget. | Først var bussen [stille/bråkete]. Så kom en sjåfør som [sang/danset]. Til slutt [torde/glemte] Omar å synge selv. // Slik kan hele fortellingen sies i tre setninger.
## Fisken i skohylla | 🐟 | 3.5
Da Tuva kom hjem fra fisketur med tante, var hun stolt som en konge. Hun hadde fått en torsk på nesten to kilo!

«Den må vi vise til alle», sa hun. Men mamma var på jobb, og broren sov. Tuva la fisken et sted så lenge. Så gikk hun ut og lekte, og så ble det kveld, og så ble det mandag.

På tirsdag åpnet mamma vinduet i gangen. «Er det noen som ikke har dusjet?» spurte hun.

På onsdag åpnet hun ytterdøra også.

På torsdag kom naboens katt og satte seg foran skohylla. Den ville ikke gå. Den bare satt der og malte.

Da ble Tuva helt hvit i ansiktet. «Mamma», sa hun sakte. «Du vet støvlene mine?»
V: Hva lå i støvlene? | Torsken | Katten | En død mus // Tuva la fisken fra seg «et sted så lenge», og glemte den. // Hva hadde Tuva lagt fra seg og glemt?
V: Hvorfor åpnet mamma vinduet? | Det luktet vondt | Det var varmt | Hun ville rope på Tuva // Mamma spør om noen ikke har dusjet. Da lukter det nok ikke godt. // Hvorfor åpner vi et vindu når noen ikke har dusjet?
V: Hvorfor satte katten seg foran skohylla? | Den kjente lukta av fisk | Den ville ha på seg sko | Den var redd // Katter liker fisk og har god nese. // Hva liker katter å spise?
R: Når skjedde det? Begynn med det som kom først. | Tuva får en torsk. | Mamma åpner vinduet. | Mamma åpner ytterdøra. | Katten kommer. // Først fisketuren, så tirsdag, onsdag og torsdag.
V: Hva betyr «stolt som en konge»? | Veldig stolt | Litt trist | Kledd i krone // Vi sammenligner for å vise hvor stolt hun er. // Tror du en konge er litt stolt eller veldig stolt?
J: Fortalte Tuva med en gang hvor fisken var? | Nei // Hun glemte den, og sa fra først på torsdag.
V: Hvorfor ble Tuva hvit i ansiktet? | Hun kom på hva hun hadde glemt | Hun var redd for store katter | Hun frøs // Da katten satt ved skohylla, husket hun fisken i støvlene. // Hva skjønner Tuva akkurat da?
## Snømannen som skrev brev | ⛄ | 4
«Kjære Yusuf», sto det på lappen. «Takk for skjerfet. Nå fryser jeg ikke på halsen lenger. Hilsen snømannen.»

Yusuf leste lappen tre ganger. Den hadde stukket ut av lomma på jakka hans da han kom hjem.

Han skrev et svar: «Kan du egentlig fryse?» Han la det under hatten til snømannen.

Neste dag var svaret borte, og det lå en ny lapp der. «Nei, men jeg kan være ensom. Det hjelper at du kommer.»

Slik gikk hele januar. Yusuf fortalte snømannen om den nye skolen, om at han savnet den gamle, og om at ingen spurte om han ville være med i friminuttet.

Så ble det mildt. En morgen var snømannen bare en våt haug med et skjerf på toppen. Yusuf svelget og løftet skjerfet. Under lå den siste lappen.

«Jeg må dra nå», sto det. «Men snu deg.»

Yusuf snudde seg. På andre siden av gjerdet sto ei jente fra klassen med blekk på fingrene.

«Hei», sa hun. «Vil du være med ut?»
V: Hvem hadde skrevet lappene? | Jenta fra klassen | Snømannen | Yusuf selv // Hun hadde blekk på fingrene og sto rett ved. // Hva hadde jenta på fingrene?
M: Trykk på sporet som avslører hvem som skrev. | Yusuf leste lappen tre ganger. | Så ble det mildt. | *På andre siden av gjerdet sto ei jente fra klassen med blekk på fingrene. | Yusuf svelget og løftet skjerfet. // Blekk får du på fingrene når du skriver. // Hva trenger du for å skrive et brev?
V: Hvorfor var Yusuf ensom? | Han var ny på skolen | Han likte ikke snø | Han hadde ingen søsken // Han fortalte om den nye skolen, og at ingen spurte om han ville være med.
V: Hvorfor skrev jenta brev i stedet for å snakke med ham? | Hun turte kanskje ikke å spørre med en gang | Hun kunne ikke snakke norsk | Hun ville lure ham for å være slem // Teksten sier det ikke rett ut. Men brevene er vennlige, og til slutt tør hun å spørre. // Hvordan er det å spørre noen du ikke kjenner?
V: Hva betyr det at «det ble mildt»? | Det ble varmere, så snøen smeltet | Det ble kaldere, så det kom mer snø | Det begynte å blåse // Snømannen ble en våt haug. // Hva skjedde med snømannen?
R: Sett det i rekkefølge. | Yusuf gir snømannen et skjerf. | Yusuf får den første lappen. | Snømannen smelter. | Jenta spør om han vil være med ut. // I den første lappen takker snømannen for skjerfet. Altså kom skjerfet først! // Hva takker snømannen for i den første lappen?
S: Hvordan hadde Yusuf det? | før: savnet den gamle skolen; ingen spurte ham | etter: noen vil være sammen med ham // I januar var han mye alene. Til slutt har han kanskje fått en venn.
## Kartet i kakeboksen | 🗺️ | 4.5
Oldemor var nitti år og husket ikke så mye lenger. Noen ganger kalte hun Eirik for Arne, og Arne var broren hennes, som hadde reist til Amerika for lenge siden.

En dag dyttet hun kakeboksen bort til Eirik. Det var ingen kaker i den. Det var et kart, tegnet med blyant.

«Det er ditt, Arne», sa oldemor. «Du glemte det.»

Eirik kunne ha sagt at han ikke var Arne. I stedet tok han kartet, og så gikk han ut.

Fra trappa skulle det være tjue skritt til eika. Der sto det en eik nå også, mye tykkere enn på tegningen. Så ti skritt mot sjøen. Eirik gravde med hendene. Så hentet han en spade.

Dypt nede støtte han på et syltetøyglass. I glasset lå det to klinkekuler og en lapp: «Den blå er min. Den røde er din. Arne.»

Eirik gikk inn og la den røde kula i hånda til oldemor.

Hun lukket fingrene rundt den. Det var som om noen tente et lys bak øynene hennes. «Du kom tilbake», sa hun.

«Ja», sa Eirik.
V: Hvem hadde tegnet kartet? | Arne, broren til oldemor | Eirik | Mannen som oldemor var gift med // Oldemor sier: «Det er ditt, Arne. Du glemte det.»
V: Hvorfor sa ikke Eirik at han het Eirik? | Han ville ikke gjøre oldemor lei seg | Han hadde glemt navnet sitt | Han ville lure til seg hele skatten // Han skjønte at det betydde mye for henne. // Hva ville skjedd med oldemor hvis han rettet på henne?
V: Hvorfor var eika tykkere enn på tegningen? | Det var gått mange år | Noen hadde plantet en ny | Arne tegnet dårlig // Trær vokser. Oldemor og Arne var barn da kartet ble tegnet. // Hva skjer med et tre når tida går?
V: Hvem skulle ha den røde kula? | Oldemor | Eirik | Arne // Lappen er fra Arne: «Den røde er din.» Den som skulle lese lappen, var søsteren hans. // Hvem skrev Arne til?
V: Hva betyr det at «noen tente et lys bak øynene hennes»? | Hun ble glad og husket noe | Hun fikk en lampe i ansiktet | Hun ble sint // Det er et bilde på hvordan ansiktet ser ut når vi blir glade. // Hvordan ser et ansikt ut når noen blir glad?
R: Sett det i rekkefølge. Begynn med det som skjedde for lengst siden. | Arne graver ned glasset. | Arne reiser til Amerika. | Oldemor gir Eirik kartet. | Eirik finner klinkekulene. // Fortellingen begynner mange år før Eirik blir født. // Hva må ha skjedd da oldemor var barn?
T: Hva lå det i glasset sammen med lappen? Skriv ordet. | klinkekuler | to klinkekuler // I glasset lå det to **klinkekuler**.
## Den siste setningen | ✏️ | 5
Klasse 3C skulle skrive en fortelling sammen. Alle fikk legge til én setning hver.

Emil begynte: «Det var en gang en drage som var redd for mørket.» Det var en fin start, syntes alle.

Hana la til at dragen sov med lyset på. Det var praktisk, for den kunne tenne det selv. Klassen lo.

Så ble det Filip sin tur. «Så kom det en meteor, og alt ble borte. Slutt», skrev han.

Det ble helt stille. Hana ble rød i ansiktet. «Du ødela den!» sa hun.

Filip så ned i pulten. «Jeg visste ikke hva jeg skulle skrive», mumlet han. «Dere andre er så flinke.»

Læreren sa ingenting. Hun bare la arket foran Ella, som var den siste. Ella tenkte så lenge at det nesten ble friminutt. Så skrev hun:

«Men da dragen våknet, skjønte den at det bare var en drøm, og den gikk og vekket den snille meteoren i nabohuset for å fortelle om det.»

Filip leste setningen. Så leste han den en gang til.

«Kan jeg få tegne meteoren?» spurte han.
V: Hvorfor skrev Filip som han gjorde? | Han var redd for ikke å være god nok | Han ville være slem mot Hana | Han likte ikke drager // Han sier: «Dere andre er så flinke.» // Hva sier Filip når han ser ned i pulten?
V: Hva var lurt med setningen til Ella? | Den reddet fortellingen, og Filips idé fikk være med | Den gjorde fortellingen kortere | Den fjernet det Filip hadde skrevet // Meteoren er fortsatt med, men nå er den snill. // Hva skjedde med meteoren til Filip?
V: Hvorfor var det praktisk for dragen å sove med lyset på? | Den kunne tenne lyset med ild | Den hadde mange lamper å velge i | Den sov aldri // Drager spruter ild! Det står bare som et hint. // Hva kan drager som vi ikke kan?
P: Hvem skrev hva? | Emil = en drage som er redd for mørket | Hana = den sover med lyset på | Filip = alt blir borte | Ella = det var bare en drøm // Se på hvem som skriver etter tur.
V: Hvordan har Filip det til slutt? | Han vil være med igjen | Han er fortsatt sint på Ella | Han kjeder seg // Han spør om han kan få tegne meteoren. // Hva spør Filip om i den siste linja?
V: Hva kan vi lære av fortellingen? | Vi kan hjelpe hverandre når noe blir feil | Man må alltid skrive om drager | Det er best å skrive alene hvis man er flink // Ella kunne ha strøket setningen. I stedet gjorde hun plass til den. // Hva kunne Ella ha gjort i stedet?
M: Trykk på setningen som viser at Hana er sint. | Klassen lo. | *Hana ble rød i ansiktet. | Læreren sa ingenting. | Ella tenkte lenge. // Vi kan bli røde i ansiktet når vi er sinte. Og så sier hun: «Du ødela den!»
## Trollet som mistet stemmen
M: Trykk på setningen som sier **hvorfor** ingen hadde turt å komme. | Så to barn med hver sin ryggsekk. | *Det bråket så fælt. | Resten av uken hvisker han. | Så en rev. // Bråket var grunnen til at ingen turte å komme.
U: Fullfør sammendraget. | Trollet mistet [stemmen/hatten], og da ble det [stille/mørkt] i fjellet. Nå får trollet [besøk/bråk]. // Det var stillheten som gjorde at noen turte å komme.
## Nattbussen
T: Hva slags dyr kjørte bussen? | ugle | en ugle | ugla // Sjåføren var en **ugle** med skyggelue.
R: Sett det i rekkefølge. | Bussen stopper utenfor vinduet. | Aisha betaler med en kjeks. | Hun hopper over tre kratere. | Hun våkner i sin egen seng. // Først kommer bussen, og helt til slutt er hun hjemme igjen.
## Verdens dårligste pirat
S: Hva kunne Rødskjegg, og hva kunne han ikke? | kunne: bake boller; invitere gjester | kunne ikke: svømme; være på sjøen uten å bli kvalm // Han ble sjøsyk og kunne ikke svømme, men han bakte godt.
M: Trykk på setningen som er **morsomst fordi den er så lite piratete**. | «Kaptein, vi ser et skip!» | *«Kan vi ikke heller invitere dem på kaffe?» | De andre piratene stirret på ham. | «Skal vi angripe?» // Pirater pleier ikke å by på kaffe! // Hva pleier pirater å gjøre når de ser et skip?
## Telt i hagen
P: Hva skjedde når? | klokka ni = det var lyst ute | klokka ti = de spiste den siste brødskiva | klokka elleve = de hørte snøfting // Følg klokka gjennom teksten.
## Kongen som aldri sov
R: Hva skjedde uke for uke? | Alt går fint. | Kongen har krona opp ned. | Hesten får en medalje. | Kongen sover i fire dager. // Det blir verre og verre, helt til han får sove.
T: Hva var det Liv telte i rapporten? Skriv dyret. | sauer | sau | sauene // Hun leste om **sauer** som gikk over en bro.
## Matpakketyven
P: Hvem mistet matpakka når? | mandag = Emma | tirsdag = Ali | onsdag = læreren // Det står i starten av fortellingen.
M: Trykk på sporet som viste at tyven var et dyr. | De strødde mel på gulvet. | *Små, runde poter gikk fra hylla. | Ali åpnet skapet forsiktig. | På onsdag var det lærerens. // Bare dyr har poter. // Hvem har poter?
## Farmors gamle sko
S: Hva skjer nå, og hva skjedde da farmor var barn? | nå: Ingrid finner skoene på loftet; Ingrid går rundt bordet | den gangen: farmor gikk til Norge; broren sang hele veien // Farmor forteller om noe som skjedde for lenge siden.
## Oppfinneren i 3A
P: Hva skjedde med oppfinnelsene? | brødsmøreren = smurte syltetøy på taket | paraplyen = ble spist av hunden | slangen og flaska = ledet vannet til blomstene // To mislykkede forsøk, og ett som virket.
`);
ferdighet({
  id: "l3-fortelling", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Fortellinger", ikon: "📖", om: "Les om troll, pirater og en hemmelig matpakketyv.", faa: 8, antall: 8, lang: true,
  forklar: () => [
    { t: "En fortelling har en **start**, en **midte** og en **slutt**. I midten er det ofte noe som går galt!", f: F.svg(330, 100, A.tegn(`<path d="M10 80h70L165 16l85 64h70" fill="none" stroke="${FARGE.rod}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, .2, 1.8) + A.inn(F.tx(42, 70, "start", { s: 17 }), .4) + A.inn(F.tx(165, 74, "noe skjer!", { s: 17 }), 1.1) + A.inn(F.tx(290, 70, "slutt", { s: 17 }), 1.8)) },
    { t: "Lag **film i hodet** mens du leser. Hvordan ser det ut? Hvilke lyder hører du?", f: kort([["📖"], "→", ["🧠"], "→", ["🎬"]]) },
    { t: "Stopp av og til og spør: Hva tror jeg skjer **nå**? Det er lov å ta feil!", f: snakk([["🧒", "Er det en bjørn?"], ["👨", "Nei, det er bare meg!"]]) },
    { t: "Se på hva folk **gjør**, ikke bare hva de sier. «Det er ikke bjørner her», sier Mathias, og drar soveposen opp til nesa.", f: side(["«Det er ikke bjørner her», sa han.", ["Men han dro soveposen opp til nesa."]], { d: 1 }) },
    { t: "Husker du ikke et svar? Gå **tilbake** i teksten. Gode lesere gjør det hele tida.", f: em("↩️") }
  ],
  oppgave: (n, r) => lesG(FORTELLING3, n, r)
});

const MELLOM3 = linjer(`Lise ristet snøen av lua og blåste på fingrene sine.|Hvilken årstid er det?|Vinter|Sommer|Vår
Alle hadde små, spisse hatter på. Elise blåste ut åtte lys på én gang.|Hva feirer de?|Bursdag|Jul|17. mai
Magen til Ola rumlet så høyt at læreren så opp.|Hvordan har Ola det?|Han er sulten|Han er sint|Han fryser
Da Amir kom opp av vannet, hadde han tang i håret og sand mellom tærne.|Hvor er Amir?|På stranda|I badekaret|På kino
Kasper gikk rundt huset med båndet i hånda og ropte: «Tassen! Tassen!»|Hva leter Kasper etter?|Hunden sin|Skoene sine|Broren sin
«Gap opp», sa damen i den hvite frakken. «Oi, her var det fint og rent!»|Hvem er damen?|En tannlege|En lærer|En baker
Det var mørkt i salen. Det store lerretet lyste opp, og det luktet popkorn.|Hvor er de?|På kino|På skolen|På fjellet
Henrik gjespet så det knakk i kjeven, og klappet på puta.|Hva skal Henrik?|Sove|Spise|Bade
Bilen satte på blålys og sirene. Alle andre kjørte til side.|Hva slags bil er det?|En ambulanse|En isbil|En søppelbil
Bladene på treet var røde og gule. Mina trampet i en stor haug av dem.|Hvilken årstid er det?|Høst|Vinter|Sommer
Toget var borte da Erik kom løpende inn på stasjonen. Han så på klokka og sukket.|Hva har skjedd?|Erik kom for sent|Toget er ødelagt|Erik har mistet klokka
Far snudde fiskepinnene og så på klokka. «Nå kommer de snart», mumlet han.|Hva gjør far?|Lager middag|Fisker|Vasker opp
Katten satt under bordet og slikket seg om munnen. Fatet med fisk var tomt.|Hvem har nok spist fisken?|Katten|Bestemor|Ingen
Bilen hadde stått ute. Om morgenen måtte mamma skrape vinduene før hun kunne kjøre.|Hvordan hadde natta vært?|Kald|Varm|Kort
Vaskebøtta sto midt på stuegulvet. Dråpe etter dråpe falt ned i den fra taket.|Hva er galt?|Taket lekker|Bøtta er sprukket|Noen vasker gulvet
Selma så på røntgenbildet. «Da blir det gips på deg i fem uker», sa hun.|Hva jobber Selma som?|Lege|Frisør|Politi
Isbilen spilte sangen sin. Jon løp inn og ristet sparegrisen.|Hvorfor løp han inn?|Han trengte penger til is|Han ville spille musikk|Han var redd for isbilen
Pappa lette i alle lommene mens han sto på trappa. Til slutt ringte han på sin egen dør.|Hva hadde pappa mistet?|Nøkkelen|Telefonen|Skoene
Kofferten gikk ikke igjen. Lukas satte seg oppå den.|Hva er galt med kofferten?|Den er for full|Den er tom|Den er våt
Noor gjemte tegningen bak ryggen. «Ikke se, mamma! Det er først i morgen.»|Hvorfor gjemmer Noor tegningen?|Den er en gave|Den er stygg|Den er stjålet
Elin tok av seg skoene og listet seg opp trappa. Klokka var over elleve om kvelden.|Hvorfor lister hun seg?|Hun vil ikke vekke noen|Hun har vondt i føttene|Trappa er glatt
Erle pakket kofferten for tredje gang. «Bare to netter til!» sang hun.|Hva gleder Erle seg til?|En reise|En prøve|Middagen
Alle reiste seg og klappet. Mariam bukket så dypt at fiolinen nesten falt.|Hva har Mariam nettopp gjort?|Spilt konsert|Vunnet et løp|Laget mat
Stolen til Ahmed var tom i dag også. «Vi skriver ‘God bedring’ på kortet», sa læreren.|Hvorfor er Ahmed borte?|Han er syk|Han har flyttet|Han er på ferie
Sirin la øret mot døra og holdt pusten.|Hva gjør Sirin?|Hun tyvlytter|Hun sover|Hun banker på
«Nei da, jeg er ikke redd», sa Jakob. Men han holdt pappa hardt i hånda.|Hvordan har Jakob det egentlig?|Han er redd|Han er sint|Han kjeder seg
«Du kan godt få den siste kakebiten», sa Filip. Han så lenge etter den.|Hva hadde Filip egentlig lyst til?|Å spise den selv|Å kaste den|Å gå hjem
«Så … fargerik den er», sa Iben om genseren fra bestemor. Hun smilte litt stivt.|Hva synes Iben egentlig?|At genseren er litt stygg|At genseren er nydelig|At genseren er dyr
Oda smilte ikke da Vetle vant. «Jeg lot deg vinne», sa hun og gikk.|Hva føler Oda?|Hun er skuffet|Hun er stolt av Vetle|Hun er trøtt
Da læreren sa at prøven var flyttet, jublet Adam så høyt at blyanten falt på gulvet.|Hva har nok Adam glemt?|Å øve til prøven|Å spise frokost|Å spisse blyanten
Mor så på de små, våte sporene som gikk fra badet til kjøleskapet. «Theo!» ropte hun.|Hva har Theo nok gjort?|Gått rett fra badet for å finne mat|Vasket gulvet|Glemt å lukke vinduet
Etter besøket hos frisøren hadde Sander lue på hele uka, enda det var midt på sommeren.|Hva synes Sander om håret?|Han er ikke fornøyd|Han er veldig fornøyd|Han bryr seg ikke`);
ferdighet({
  id: "l3-mellom", fag: "lesing", trinn: 3, kap: "Finn og forstå", navn: "Les mellom linjene", ikon: "🕵️", om: "Det viktigste står ikke alltid rett ut. Bruk sporene i teksten!",
  forklar: () => [
    { t: "Forfattere forteller ikke alt. De legger ut **spor**, og så må du tenke selv.", f: side(["Lise ristet snøen av lua", "og blåste på fingrene sine."]) },
    { t: "Hvilken årstid er det? Det står ikke! Men se på sporene: **snøen**, **lua**, kalde **fingre**.", f: kort([["❄️", "snø"], "+", ["🧤", "kalde fingre"], "→", ["⛄", [["vinter!", "rod"]]]], { s: 20 }) },
    { t: "Slik gjør du: **Det som står** + **det du vet fra før** = svaret.", f: kort([["📖", "står der"], "+", ["🧠", "vet jeg"], "→", ["💡", [["aha!", "rod"]]]], { s: 21 }) },
    { t: "Pass på: Du må kunne peke på et spor. Ikke bare gjett vilt!", f: snakk([["🧒", "Lise er på Mars!"], ["🕵️", "Hvor er sporet?"], ["🧒", "Øh …"]]) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 1, 3, 4], [0, 1, 1, 4, 4]][n - 1]);
    if (k === 2) { const l = r.trekk(HVEMSI3, n < 2 ? 3 : 4); return { type: "par", sp: "Hvem sier det?", par: l.map(x => [`«${x[0]}»`, x[1]]), hint: "Hvor kan du høre noen si akkurat dette?", losning: l.map(x => `«${x[0]}» sier **${x[1]}**.`).join("\n") }; }
    if (k) {
      const [t, q, s, a, b] = r.av(vindu(SPOR3, n, .5)), st = t.split(" / "), ren = st.map(x => x.replace(/^\*/, "")), nr = st.flatMap((x, i) => x[0] === "*" ? [i] : []), los = `${nr.length > 1 ? "Sporene er" : "Sporet er"}: ${nr.map(i => `*${ren[i]}*`).join(" ")} Derfor er svaret **${liten1(s)}**.`;
      if (k === 1) return { type: "merk", sp: `${q} **${s}.** Trykk på ${nr.length > 1 ? "de to setningene som er spor" : "setningen som er det beste sporet"}.`, biter: ren, svar: nr, hint: "Hvilken setning ville du pekt på hvis noen spurte: Hvordan vet du det?", losning: los };
      if (k === 3) { const ja = r.sjanse(.5), f = r.av([a, b]); return { type: "valg", sp: `${q} ${r.av(["Lise", "Amir", "Nora", "Elias"])} svarer: «${ja ? s : f}.» Passer det med sporene?`, fig: storT(ren.join(" "), 21), valg: ["Ja", "Nei"], svar: ja ? "Ja" : "Nei", hint: "Let etter et spor i teksten.", losning: los }; }
      return { type: "valg", sp: q, fig: storT(ren.join(" "), 21), svar: s, feil: [a, b], hint: "Hvilke spor finner du? Hva vet du fra før?", losning: los };
    }
    const [t, q, s, a, b] = r.av(vindu(MELLOM3, n, .5)); return { type: "valg", sp: q, fig: storT(t, 21), svar: s, feil: [a, b], hint: "Hvilke spor finner du? Hva vet du fra før?", losning: `**${s}** passer til sporene i teksten. Det står ikke rett ut, men du kan tenke deg til det.` };
  }
});

/* ---------- Ordlageret ---------- */
const ORDF3 = linjer(`Suppa var **glovarm**. Eva måtte blåse på hver eneste skje.|veldig varm|veldig salt|litt kald
Etter den lange fjellturen var Omar **utmattet**. Han sovnet på dørmatta.|veldig sliten|veldig sulten|veldig glad
Huset var **forlatt**. Ingen hadde bodd der på mange år.|tomt for folk|nymalt|fullt av folk
Valpen var så **leken** at den jaget sin egen hale hele dagen.|glad i å leke|trøtt|sint
Far ble **rasende** da noen hadde tegnet på bilen hans.|veldig sint|veldig stolt|veldig trøtt
Stien var så **smal** at vi måtte gå én og én.|ikke bred|veldig lang|full av snø
Bussen var **overfylt**. Mange måtte stå hele veien.|altfor full|helt tom|veldig rask
Ugla er **nattaktiv**. Den jakter når vi sover.|våken om natta|redd for mørket|glad i sola
Det var **stummende mørkt** i grotta. Vi så ikke hendene våre en gang.|helt mørkt|litt mørkt|ganske lyst
Anna **nølte** litt før hun hoppet fra stupebrettet.|ventet fordi hun var usikker|løp så fort hun kunne|lo høyt
Kista var så **solid** at den tålte å falle ned hele trappa.|sterk|gammel|liten
Det var **umulig** å løfte steinen. Selv ti voksne klarte det ikke.|noe som ikke går an|noe som er lett|noe som er forbudt
Kjeksen hadde **smuldret**. Det var bare smått igjen i posen.|gått i mange små biter|blitt myk|blitt grønn
Trollmannen **forvandlet** frosken til en prins.|gjorde den om|kjøpte den|jaget den bort
Vi **nærmet oss** byen. Nå kunne vi se lysene.|kom tettere på|reiste bort fra|gikk oss bort i
Hunden **adlyder** Karim. Når han sier «sitt», setter den seg.|gjør som han sier|er redd for ham|leker med ham
Vi må **spare på** vannet, for det er bare én flaske igjen.|bruke lite av|drikke opp|helle ut
Fjellveggen er **stupbratt**, så klatrerne må bruke tau.|går nesten rett opp|er helt flat|er veldig lav
Etter regnet var elva **stri**. En stor stokk suste forbi.|full av sterk strøm|helt stille|full av fisk
Broren min er så **kresen** at han bare vil spise pasta uten noe på.|liker svært få ting|er alltid sulten|er flink til å lage mat
Kampen endte **uavgjort**, to–to.|med like mange mål|uten noen mål|med en vinner
Klokka mi er ikke **nøyaktig**. Den går ti minutter for fort.|helt riktig|dyr|ny
Høna **ruget** på eggene i tre uker, så kyllingene ikke skulle fryse.|lå på eggene og varmet dem|spiste eggene|gjemte eggene
«Jeg tok bare én kake», **påsto** Linus. Men han hadde smuler i hele ansiktet.|sa at det var sant|spurte|sang
Linda **lot som** hun sov, men hun kikket gjennom øyevippene.|prøvde å lure noen til å tro det|sov veldig tungt|hadde nettopp våknet
Sofie er **beskjeden**. Hun skryter aldri, selv om hun er best i klassen.|snakker ikke stort om seg selv|er sint på alle|er dårlig på skolen
Kong Ole var **gjerrig**. Han ga aldri bort så mye som en rosin.|ville ikke dele med andre|var veldig snill|var allergisk mot rosiner
Katten er **smidig**. Den kan smette gjennom et lite hull og lander alltid på beina.|myk og rask i bevegelsene|stor og tung|sint og farlig
Slottet lå **øde** til, langt fra folk og veier.|der ingen andre bor|midt i byen|rett ved skolen
Været **slo om**. Først var det sol, og så haglet det.|forandret seg|ble bedre|sto stille
Skatten var **verdiløs**. Kista var full av gamle knapper.|ikke verdt noe|veldig dyr|veldig tung
Dronningen var **barmhjertig** og lot den sultne tyven gå fri.|snill mot en som hadde det vondt|streng mot alle|veldig rik
Det er et **mysterium** hvem som spiste brunosten. Ingen aner noe!|noe ingen forstår|en lang bok|en slags ost
Fuglene **trekker** til varme land om høsten og kommer tilbake om våren.|reiser langt av gårde|drar noe tungt|gjemmer seg`);
ferdighet({
  id: "l3-ord", fag: "lesing", trinn: 3, kap: "Ordlageret", navn: "Hva betyr ordet?", ikon: "💎", om: "Finn ut hva et vanskelig ord betyr ved å se på det som står rundt.",
  forklar: () => [
    { t: "Møter du et ord du ikke kan? **Ikke få panikk.** Setningen hjelper deg.", f: snakk([["🧒", "Hva betyr «utmattet»?"], ["🦉", "Les hele setningen!"]]) },
    { t: "«Etter den **lange fjellturen** var Omar utmattet. Han **sovnet på dørmatta**.» Hvordan har han det, tror du?", f: side([["Etter den lange fjellturen"], "var Omar utmattet.", ["Han sovnet på dørmatta."]], { d: .8 }) },
    { t: "Lang tur + sovner med en gang = **veldig sliten**. Der har du det!", f: kort([["🥾", "lang tur"], "+", ["😴", "sovner"], "→", ["🥵", [["sliten!", "rod"]]]], { s: 20 }) },
    { t: "Triks: Bytt ut det vanskelige ordet med svaret ditt. Gir setningen fortsatt mening? Da har du nok rett.", f: setn(["… var Omar ", ["veldig sliten", "gronn"], "."], 25) },
    { t: "Noen ganger ligger svaret **inni** ordet: **overfylt** er **for fullt**, og **verdiløs** er **uten verdi**.", f: F.brikker(["over", "fylt"], { s: 26 }) + F.brikker(["verdi", "løs"], { s: 26 }) }
  ],
  oppgave(n, r) {
    const l = vindu(ORDF3, n, .5), [t, s, a, b] = r.av(l), ord = /\*\*(.+?)\*\*/.exec(t)[1], hint = "Hva skjer i setningen rundt ordet? Bytt ordet ut med svarene.";
    if (n >= 3 && r.sjanse(.25)) { const v = r.trekk(l, 3); return { type: "par", sp: "Hvilken forklaring hører til hvilket ord?", par: v.map(x => [/\*\*(.+?)\*\*/.exec(x[0])[1], x[1]]), hint: "Begynn med et ord du har hørt før.", losning: v.map(x => `**${/\*\*(.+?)\*\*/.exec(x[0])[1]}**: ${x[1]}`).join("\n") }; }
    if (r.sjanse(.45)) { const w = vindu(ORDB3, n, .6), [o, bet, ja, x, y] = r.av(w); if (n > 1 && r.sjanse(.35)) return { type: "valg", sp: `Hvilket ord betyr «${bet}»?`, svar: o, feil: andre(r, ORDB3, 2, q => q[0] === o || [o, q[0]].every(z => /^(øde|forlatt)$/.test(z))).map(q => q[0]), hint: "Lag en setning med ordet. Passer det?", losning: `**${stor1(o)}** betyr: ${bet}. *${ja}*` }; return { type: "valg", sp: `**${stor1(o)}** betyr: ${bet}. I hvilken setning er ordet brukt riktig?`, svar: ja, feil: n < 2 ? [y] : [x, y], hint: "Bytt ut ordet med forklaringen, og les setningen en gang til.", losning: `*${ja}* Her passer det med «${bet}».` }; }
    return { type: "valg", sp: `Hva betyr det uthevede ordet her?`, fig: storT(t.replace(/\*\*(.+?)\*\*/, "{rod:$1}"), 21), svar: s, feil: [a, b], hint, losning: `**${stor1(ord)}** betyr her: ${s}. Resten av setningen viser det.` };
  }
});

const OVER3 = Object.fromEntries(`frukt:eple,pære,banan,appelsin,plomme|møbler:stol,bord,sofa,seng,hylle|klær:genser,bukse,jakke,skjørt,sokker|grønnsaker:gulrot,brokkoli,kål,spinat,løk|fugler:ørn,ugle,spurv,måke,svane|farger:rød,blå,grønn,gul,lilla|ukedager:mandag,tirsdag,onsdag,fredag,søndag|verktøy:hammer,sag,skrutrekker,tang,drill|musikkinstrumenter:piano,gitar,fiolin,tromme,trompet|fisker:torsk,laks,sei,makrell,hyse|insekter:flue,maur,bie,mygg,bille|kjøretøy:bil,buss,traktor,lastebil,motorsykkel|måneder:mai,juni,oktober,april,august|blomster:rose,tulipan,løvetann,hvitveis,solsikke|trær:bjørk,gran,furu,eik,osp|kroppsdeler:arm,kne,nese,hake,fot|yrker:lege,lærer,snekker,pilot,frisør|idretter:fotball,håndball,svømming,judo,langrenn|drikker:melk,vann,saft,te,kakao|følelser:glad,sint,redd,trist,stolt|land:Norge,Sverige,Spania,India,Kenya|former:sirkel,trekant,kvadrat,rektangel,oval|familie:onkel,tante,søster,bestemor,fetter|planeter:Neptun,Venus,Jupiter,Saturn,Merkur|skrivesaker:blyant,penn,tusj,fargestift,kritt`.split("|").map(s => { const [a, b] = s.split(":"); return [a, b.split(",")]; })), OVK3 = Object.keys(OVER3);
ferdighet({
  id: "l3-overbegrep", fag: "lesing", trinn: 3, kap: "Ordlageret", navn: "Hva er de alle sammen?", ikon: "🧺", om: "Eple, pære og banan er alle frukt. Finn ordet som samler dem.",
  forklar: () => [
    { t: "Eple, pære og banan er ulike ting. Men vi har ett ord som passer på alle: **frukt**.", f: kort([["🍎", "eple"], ["🍐", "pære"], ["🍌", "banan"]]) + setn([["frukt", "rod"]], 34) },
    { t: "Det ordet kalles et **overbegrep**. Tenk på det som en kurv med et navn på.", f: em("🧺") },
    { t: "Hvorfor er det lurt? Når du leser «vi trenger **verktøy**», vet du at det kan være hammer, sag og mye annet.", f: kort([["🔨", " hammer "], ["🪚", "sag"], ["🔧", "nøkkel"]]) },
    { t: "Triks: Sett inn i setningen «En … er en slags …». **En spurv er en slags fugl.** Det stemmer!", f: snakk([["🐦", "Jeg er en slags fugl."], ["🍌", "Jeg er en slags fugl!"], ["🐦", "Nei, du er ikke det."]]) }
  ],
  oppgave(n, r) {
    const l = vindu(OVK3, n, .6), k = r.av(l), t = r.av([[0, 0, 1], [0, 1, 1], [0, 1, 2], [1, 2, 3], [1, 2, 3]][n - 1]), hint = "Si: «En … er en slags …»";
    if (t === 0) { const v = r.trekk(OVER3[k], 3); return { type: "valg", sp: `**${stor1(v.join(", "))}** er alle …`, svar: k, feil: r.trekk(OVK3.filter(x => x !== k), 3), hint, losning: `${stor1(og(v))} er alle **${k}**.` }; }
    if (t === 1) { const v = r.trekk(OVER3[k], 3), a = r.av(OVK3.filter(x => x !== k)), s = r.av(OVER3[a]); return { type: "valg", sp: "Hvilket ord hører **ikke** med?", svar: s, feil: v, hint: "Finn ett ord som passer på tre av dem.", losning: `${stor1(og(v))} er ${k}. **${stor1(s)}** hører til i kurven med ${a}.` }; }
    if (t === 2) { const K = r.trekk(l, n > 4 ? 3 : 2), v = K.flatMap((q, i) => r.trekk(OVER3[q], n > 4 ? 2 : 3).map(x => [x, i])); return { type: "sorter", sp: "Legg ordene i riktig kurv.", kurver: K.map(stor1), ting: r.bland(v), hint, losning: K.map((q, i) => `**${stor1(q)}**: ${v.filter(x => x[1] === i).map(x => x[0]).join(", ")}`).join("\n") }; }
    const v = r.trekk(OVER3[k], 3), fe = r.trekk(OVK3.filter(x => x !== k), 3).map(q => r.av(OVER3[q])); return { type: "flervalg", sp: `Trykk på alle som er **${k}**.`, riktige: v, feil: fe, hint, losning: `${stor1(og(v))} er ${k}.` };
  },
  rask(r, n) { const K = OVK3.filter(x => x.length < 13), k = r.av(vindu(K, n, .7)), v = r.trekk(OVER3[k], n > 3 ? 2 : 3); while (v.join(", ").length > 25) v.pop(); return { q: v.join(", "), svar: k, feil: r.trekk(K.filter(x => x !== k), 3) }; }
});

// ordet, setning 1, setning 2, feil, feil
const TVE3 = linjer(`tre|Fuglen sitter i et ….|To pluss én er ….|fire|hus
ball|Vi sparker en ….|Prinsessen danset på et stort ….|stein|fest
blad|Et gult … falt fra treet.|Tante leser et … om hunder.|eple|brev
mus|Katten jaktet på ei ….|Datamaskinen har tastatur og ….|flue|skjerm
får|Bonden har kuer og ….|Jeg … ofte brev fra farmor.|griser|sender
krone|Dronningen har en … av gull.|Den brukte ballen kostet bare én ….|hatt|kjole
kort|Vi spiller … på hytta.|Håret mitt er ….|gitar|langt
rev|En … stjal høna.|Hun … arket i to biter.|ulv|kastet
dyr|Elgen er et stort ….|Den nye sykkelen er veldig ….|hus|fin
bær|Vi plukker … i skogen.|«… sekken din selv!» sa pappa.|sopp|Finn
nett|Edderkoppen spinner et ….|Bestemor handler klær på ….|hull|butikken
plate|Kjelen står på ei varm ….|Farfar spiller ei gammel … med musikk.|bok|sang
gang|Vi henger fra oss jakkene i en lang ….|Det var en … en konge.|boks|dag
så|Jeg … en ørn i går.|Om våren skal bonden … korn.|fant|spise
mål|Ballen gikk i …!|Bruk målebåndet og ta … av bordet.|vann|bilde
tak|Det ligger snø på husets ….|Nå må alle ta et … og rydde!|vegg|bilde
lås|Døra har en ny ….|«… døra når du går!» sa mor.|farge|Åpne
rett|Svaret ditt er helt …!|Pizza er en … mange liker.|feil|kake
stige|Far klatret opp på taket med en ….|Vannet begynner å … når det regner.|bil|falle
maler|Sofie … et bilde av katten.|Onkel jobber som ….|finner|lege
løper|Hunden … etter ballen.|Nora trener hver dag. Hun er en god ….|går|spiller
rot|Det er mye … på rommet mitt.|Gulrota er en … som vokser i jorda.|støv|plante
gift|Søsteren min er … med Amir.|Den røde soppen er full av ….|venn|vann
skjære|Den svarte og hvite fuglen er ei ….|Kan du … opp brødet?|måke|spise
bar|Hylla var helt …, for alt var solgt.|Far … den tunge kassa inn.|full|løftet
drage|En … kan sprute ild i eventyrene.|Vi fløy med … på stranda.|heks|fly
vask|Vannet renner ned i en ….|«… hendene!» ropte bestemor.|bøtte|Tørk
dekk|Sykkelen trenger nytt ….|Kapteinen sto på skipets ….|sete|ror
tenner|Haien har skarpe ….|Far … lysene på kaka.|finner|slukker
stryker|Mor … skjorta med et strykejern.|Jenta … katten over ryggen.|vasker|klapper`);
ferdighet({
  id: "l3-tvetydig", fag: "lesing", trinn: 3, kap: "Ordlageret", navn: "Ett ord, to betydninger", ikon: "🎭", om: "Et blad kan falle fra et tre eller ligge på bordet. Finn ordet som passer begge steder.",
  forklar: () => [
    { t: "Noen ord har **to betydninger**. De ser helt like ut!", f: kort([["🌳", [["tre", "rod"]]], ["3️⃣", [["tre", "rod"]]]]) },
    { t: "Hvordan vet du hvilken det er? Se på **resten av setningen**.", f: side(["Fuglen sitter i et tre.", "Jeg spiste tre boller."]) },
    { t: "Fuglen kan ikke sitte i et tall. Og du kan ikke spise … jo, vel, ikke **den** slags tre!", f: snakk([["🧒", "Jeg spiste tre boller."], ["🌳", "Spiste du MEG?!"]]) },
    { t: "Mange **vitser** lever av slike ord. Hvorfor tok dama med seg stige i butikken? Prisene hadde begynt å **stige**!", f: em("🪜") },
    { t: "Triks: Prøv ordet i **begge** setningene. Passer det bare i den ene? Let videre.", f: F.brikker(["setning 1 ✓", "setning 2 ✓"], { s: 18, farger: ["gronn", "gronn"] }) }
  ],
  oppgave(n, r) {
    const l = vindu(TVE3, n, .5), [o, a, b, f1, f2] = r.av(l), fyll = (s, x) => s.replace(/…/, x), hint = "Prøv ordet i begge setningene.", los = { t: `**${stor1(o)}** passer begge steder:\n${fyll(a, `**${o}**`)}\n${fyll(b, `**${/^«…/.test(b) ? stor1(o) : o}**`)}` };
    const andreOrd = andre(r, TVE3, 2, x => x[0] === o).map(x => x[0]);
    if (r.sjanse(n < 3 ? .5 : .35)) { const w = r.av(TOB3); if (n < 4 && r.sjanse(.6)) { const i = r.hel(0, 1), x = r.av(w.s[i]); return { type: "valg", sp: `Hva handler **${w.o}** om i denne setningen?`, fig: storT(x, 23), svar: w.b[i], feil: [w.b[1 - i], ...andre(r, TOB3, n > 1 ? 1 : 0, q => q === w || [q, w].every(z => /^(blad|rot|bær)$/.test(z.o))).map(q => q.b[0])], hint: "Se på de andre ordene i setningen.", losning: `*${x}* Her handler ordet om: **${w.b[i]}**. Andre ganger handler det om: ${w.b[1 - i]}.` }; } return { type: "sorter", sp: `Ordet **${w.o}** kan bety to ting. Sorter setningene.`, kurver: w.b, ting: w.s.flatMap((q, i) => q.map(x => [x, i])), hint: "Se på de andre ordene i setningen.", losning: w.s.map((q, i) => `**${stor1(w.b[i])}:** ${q.join(" ")}`).join("\n") }; }
    if (n >= 3 && r.sjanse(.4)) return { type: "tekst", sp: "Hvilket ord passer i **begge** setningene?", fig: storT(`${fyll(a, "_____")}\n${fyll(b, "_____")}`, 21), svar: [o], hint: `Ordet har ${o.length} bokstaver og begynner på **${o[0]}**.`, losning: los };
    return { type: "valg", sp: "Hvilket ord passer i **begge** setningene?", fig: storT(`${fyll(a, "_____")}\n${fyll(b, "_____")}`, 21), svar: o, feil: [f1.toLowerCase(), f2.toLowerCase(), ...andreOrd].filter((x, i, q) => x !== o && q.indexOf(x) === i).slice(0, 3), hint, losning: los };
  }
});

/* ---------- Tekster i hverdagen ---------- */
const OPPS3 = [
  { t: "Fruktspyd til fire", e: "🍓", x: "**Du trenger:**\n8 jordbær\n2 bananer\n1 liten melon\n4 grillspyd\n\n**Slik gjør du:**\n1. Vask hendene og jordbærene.\n2. Del melonen og bananene i biter. Få hjelp av en voksen.\n3. Tre på ett jordbær, en melonbit og en bananbit.\n4. Gjør det samme en gang til på hvert spyd.\n5. La spydene ligge i kjøleskapet i en halv time.\n\n**Tips:** Lager du dem lenge før festen, blir bananen brun. Drypp litt sitron på, så holder den seg fin.", sp: [V("Hva gjør du aller først?", "Vasker hendene", "Deler melonen|Trer på jordbær", "Det er punkt 1."), { type: "tall", sp: "Hvor mange jordbær blir det på hvert spyd?", svar: 2, maks: 1, hint: "Det er 8 jordbær og 4 spyd. Eller tell i punkt 3 og 4.", losning: "Du trer på ett jordbær, og så gjør du det samme en gang til. Det blir **2**." }, V("Når trenger du en voksen?", "Når frukten skal deles", "Når du vasker hendene|Når du spiser", "Det står i punkt 2."), V("Hvorfor er det lurt med sitron?", "Bananen holder seg fin", "Melonen blir litt søtere|Spydene blir varme", "Det står under tips.")] },
  { t: "Karse i eggeskall", e: "🌱", x: "**Du trenger:**\ntomme eggeskall\nbomull\nkarsefrø\nvann og tusj\n\n**Slik gjør du:**\n1. Skyll eggeskallene, og la dem tørke.\n2. Tegn morsomme ansikter på dem med tusj.\n3. Legg våt bomull inni skallene.\n4. Strø karsefrø på bomullen.\n5. Sett eggene i vinduet. Vann litt hver dag.\n\nEtter omtrent en uke har eggehodene fått langt, grønt hår! Klipp håret med saks, og legg det på brødskiva.", sp: [V("Hva er «håret» til eggehodene?", "Karsen", "Bomullen|Eggeskallet", "Karsen vokser opp av skallet og ser ut som grønt hår."), RK("Sett det i rekkefølge.", "Skyll skallene|Tegn ansikter|Legg i våt bomull|Strø på frø", "Se på tallene foran hvert punkt."), V("Hva må du gjøre hver dag?", "Vanne", "Klippe|Tegne", "Det står i punkt 5: «Vann litt hver dag.»"), V("Hvor lenge må du vente?", "Omtrent en uke", "En time|Et halvt år", "Det står: «Etter omtrent en uke …»")] },
  { t: "Papirfly som flyr langt", e: "✈️", x: "**Du trenger:** ett A4-ark\n\n1. Brett arket i to på langs. Brett det ut igjen.\n2. Brett de to øverste hjørnene inn til midtstreken. Nå har du en spiss.\n3. Brett de skrå kantene inn til midten en gang til.\n4. Brett hele flyet sammen langs midtstreken.\n5. Brett ned en vinge på hver side.\n\n**Flyr det dårlig?**\nStuper det rett ned: Bøy bakkanten av vingene litt opp.\nSvinger det: Sjekk at vingene er like store.", sp: [V("Hva må du ha?", "Et ark", "Saks og lim|To pinner", "Det står: «Du trenger: ett A4-ark»."), V("Hva har du laget etter punkt 2?", "En spiss", "En vinge|En hale", "Det står: «Nå har du en spiss.»"), V("Flyet stuper rett ned. Hva gjør du?", "Bøyer bakkanten av vingene opp", "Klipper av litt på begge vingene|Kaster hardere", "Det står under «Flyr det dårlig?»."), V("Hvorfor må du brette ut arket igjen i punkt 1?", "Du trenger bare en strek i midten", "Du har brettet arket på feil måte|Flyet skal være flatt", "Bretten blir til en midtstrek som du bretter mot etterpå.", "Hva blir brukt i punkt 2 og 4?")] },
  { t: "Pinnebrød på bål", e: "🔥", x: "**Til seks brød:**\n5 dl mel\n2 ts bakepulver\nen klype salt\n2 dl vann\n\n1. Bland alt det tørre i en pose hjemme.\n2. Finn en lang pinne, og ta av barken ytterst.\n3. Hell vannet i posen, og elt til deigen er jevn.\n4. Lag en pølse av deigen, og surr den rundt pinnen.\n5. Stek over **glørne**, ikke midt i flammene. Snu ofte.\n6. Brødet er ferdig når det løsner lett fra pinnen.\n\nFyll hullet med syltetøy. En voksen må alltid passe på bålet.", sp: [V("Hva kan du gjøre ferdig hjemme?", "Blande det tørre", "Steke brødet over bålet|Helle i vannet", "Det står i punkt 1."), V("Hvor skal du steke brødet?", "Over glørne", "Midt i flammene|I sekken", "Det står i punkt 5. I flammene blir det svart utenpå og rått inni."), V("Hvordan vet du at brødet er ferdig?", "Det løsner fra pinnen", "Det er helt svart|Det faller av i bålet", "Det står i punkt 6."), V("Hvor mange brød får du?", "Seks", "To|Fem", "Det står øverst: «Til seks brød».")] },
  { t: "Hemmelig skrift", e: "🍋", x: "Vil du sende et brev som bare en venn kan lese? Bruk sitronsaft som blekk!\n\n**Du trenger:** en halv sitron, en skål, en bomullspinne, hvitt papir og ei lampe som blir varm.\n\n1. Press sitronen ned i skåla.\n2. Dypp bomullspinnen i saften, og skriv på arket.\n3. La arket tørke helt. Nå er skriften **usynlig**.\n4. Gi arket til vennen din.\n5. Vennen holder arket nær den varme lampa. Skriften blir brun!\n\nDet virker fordi saften blir brun av varme før papiret gjør det. Pass på fingrene, og ha en voksen i nærheten.", sp: [V("Hva brukes som blekk?", "Sitronsaft", "Melk|Brun maling", "Det står: «Bruk sitronsaft som blekk!»"), V("Hva betyr **usynlig**?", "At du ikke kan se det", "At det har en brun farge|At det er vått", "Når saften er tørr, kan ingen se skriften.", "Hva skjer med skriften når arket tørker?"), V("Hva får skriften til å vises?", "Varme", "Vann|Mer sitron", "Saften blir brun når den blir varm."), V("Hvem trenger lampa?", "Den som skal lese brevet", "Den som skriver brevet|Den som presser sitronen", "Vennen holder arket nær lampa i punkt 5.", "I hvilket punkt blir lampa brukt? Hvem har arket da?")] },
  { t: "Leken «Haien kommer»", e: "🦈", x: "**Antall:** minst fem\n**Sted:** et stort gulv eller en plen\n\nEn av dere er **haien**. Resten er fisker. Legg ut noen matter eller jakker. Det er øyene.\n\n1. Fiskene svømmer rundt på gulvet.\n2. Når haien roper «Middag!», må alle fiskene opp på en øy.\n3. Den som blir tatt før det, blir også hai.\n4. Ta bort én øy for hver runde.\n5. Den siste fisken vinner og får være hai neste gang.\n\n**Husk:** Det er ikke lov å dytte noen ned fra en øy.", sp: [V("Hvor er fiskene trygge?", "På øyene", "Hos haien|På gulvet", "Når haien roper, må fiskene opp på en øy."), V("Hva skjer hvis haien tar deg?", "Du blir også hai", "Du er ute av leken|Du vinner", "Det står i punkt 3."), V("Hvorfor blir leken vanskeligere etter hvert?", "Det blir færre øyer og flere haier", "Fiskene blir trøtte|Haien får lov til å løpe fortere", "Det tas bort en øy hver runde, og de som blir tatt, blir haier.", "Hva skjer med øyene? Og med dem som blir tatt?"), V("Hva er ikke lov?", "Å dytte noen ned", "Å rope|Å stå på en jakke", "Det står nederst, etter **Husk**.")] },
  { t: "Mat til småfuglene", e: "🐦", x: "Om vinteren er det vanskelig for fuglene å finne mat. Slik kan du hjelpe:\n\n**Du trenger:** en tom melkekartong, hyssing og solsikkefrø uten salt.\n\n1. Vask kartongen godt.\n2. Klipp et stort vindu på to av sidene.\n3. Stikk en pinne gjennom under vinduet. Der kan fuglene sitte.\n4. Lag hull på toppen, og fest hyssingen.\n5. Hell frø i bunnen, og heng kartongen høyt, så katten ikke når den.\n\nFyll på ofte. Begynner du å mate fuglene, bør du fortsette til våren.", sp: [V("Hva er pinnen til?", "Fuglene kan sitte på den", "Den holder taket oppe|Katten kan leke med den", "Det står i punkt 3."), V("Hvorfor skal kartongen henge høyt?", "Så katten ikke når den", "Så frøene blir varme|Så den ikke lukter", "Det står i punkt 5."), V("Når på året trenger fuglene mest hjelp?", "Om vinteren", "Om sommeren|Hele tida like mye", "Det står i den første setningen."), V("Hva slags frø skal du bruke?", "Solsikkefrø uten salt", "Saltede peanøtter|Karsefrø", "Det står under «Du trenger». Salt er ikke bra for fugler.")] },
  { t: "Lag en snortelefon", e: "📞", x: "Lenge før mobilen fantes, lekte barn med denne telefonen.\n\n**Du trenger:** to pappbegre, en spiss blyant og fem meter hyssing.\n\n1. Stikk et lite hull i bunnen av hvert beger.\n2. Tre hyssingen gjennom, og lag en knute på innsiden.\n3. Gå fra hverandre til snora er **helt stram**.\n4. Den ene snakker inn i begeret. Den andre holder begeret mot øret.\n\n**Hvorfor virker det?** Stemmen får bunnen i begeret til å riste. Ristingen går gjennom snora til det andre begeret. Henger snora slapp, stopper lyden.", sp: [V("Hva må du passe på når dere snakker?", "At snora er stram", "At begrene er fulle|At det er mørkt", "Det står i punkt 3. Er snora slapp, stopper lyden."), V("Hvor skal knuten være?", "Inni begeret", "Midt på snora|Utenpå begeret", "Det står: «lag en knute på innsiden»."), V("Hva er det som fører lyden fra det ene begeret til det andre?", "Risting i snora", "Strøm|Vind", "Ristingen går gjennom snora."), V("Hvor langt fra hverandre kan dere stå?", "Nesten fem meter", "Én meter|Hundre meter", "Snora er fem meter lang.", "Hvor lang er hyssingen?")] }
];
const OPPSKRIFT3 = alleT(OPPS3, `## Verdens enkleste is | 🍌 | 1
**Du trenger:**
2 modne bananer
en boks og en gaffel

**Slik gjør du:**
1. Skrell bananene.
2. Skjær dem i skiver, og legg dem i boksen.
3. Sett boksen i fryseren i fire timer.
4. La skivene tine i noen minutter. Mos dem med gaffelen til de blir kremete.

Spis med en gang!
V: Hva er isen laget av? | Bananer | Melk | Sukker // Det eneste du trenger, er to bananer.
V: Hvor lenge skal boksen stå i fryseren? | fire timer | to timer | en uke // Det står i punkt 3.
R: Sett det i rekkefølge. | Skrell | Skjær i skiver | Frys | Mos // Tallene viser rekkefølgen.
V: Hvorfor skal du spise isen med en gang? | Den smelter | Den blir sur | Den blir borte // Is smelter når den er ute av fryseren. // Hva skjer med is på et varmt kjøkken?
V: Hva slags bananer er best? | Modne | Grønne | Frosne // Det står «modne bananer» på lista. De er søtere.
## Huskespill du lager selv | 🃏 | 2
**Du trenger:** tykt papir, saks og fargeblyanter

1. Klipp ut tjue like store kort.
2. Tegn det **samme** bildet på to og to kort.
3. Bland kortene, og legg dem med bildet ned.
4. Snu to kort. Er de like? Da får du beholde dem og prøve en gang til.
5. Er de ulike? Snu dem tilbake. Nå er det neste sin tur.

Den som har flest par til slutt, vinner.
V: Hvor mange ulike bilder må du tegne? | ti | tjue | to // Tjue kort og to av hvert bilde blir ti ulike bilder. // Hvor mange par blir det av tjue kort?
V: Hvorfor må kortene være like store? | Så ingen kan kjenne dem igjen på størrelsen | Så de blir penere | Så de blir billigere // Hvis ett kort er større, vet alle hvilket det er. // Hva ville vært juks?
V: Du snudde to like kort. Hva skjer? | Du får dem og prøver igjen | Turen går videre | Du snur dem tilbake og venter // Det står i punkt 4.
V: Hvem vinner? | Den med flest par | Den som er først ferdig | Den yngste // Det står i den siste setningen.
S: Hva gjør du når? | kortene er like: behold dem; prøv en gang til | kortene er ulike: snu dem tilbake; neste får prøve // Se i punkt 4 og punkt 5.
## Vulkan i en flaske | 🌋 | 3
**Du trenger:**
en liten flaske
3 ts natron
1 dl eddik
litt rød konditorfarge
et brett

1. Sett flaska på brettet. Bygg gjerne et fjell av sand rundt.
2. Hell natronet i flaska.
3. Bland eddik og farge i et glass.
4. Hell eddiken i flaska, og **ta et steg tilbake**.

**Hva skjer?** Når eddik møter natron, blir det laget en gass. Gassen lager tusenvis av bobler, og boblene trenger plass. Den eneste veien er ut!

**Etterpå:** Skyll alt ned i vasken med mye vann.
V: Hvorfor trenger du et brett? | Så det ikke blir søl på bordet | For å bære flaska til skolen | For å varme opp flaska // Skummet renner over. Brettet samler det opp. // Hva tror du skjer med det som renner ut?
V: Hvilke to ting lager boblene sammen? | eddik og natron | sand og vann | farge og sand // «Når eddik møter natron, blir det laget en gass.»
V: Hvorfor skal du ta et steg tilbake? | Det spruter kanskje litt | Du skal hente mer sand | Det lukter godt // Skummet kommer fort opp og ut. // Hva skjer rett etter at eddiken er i flaska?
R: Sett det i rekkefølge. | Flaska settes på brettet. | Natronet helles i. | Eddiken helles i. | Det bruser over. // Bruset kommer når de to stoffene møtes.
V: Hvorfor er eddiken farget rød? | Så det ligner lava | Så den smaker bedre | Så den virker raskere // Fargen gjør ikke noe med boblene. Den er bare til pynt. // Hvilken farge har lava?
J: Kan du bruke vann i stedet for eddik? | Nei // Det er eddik og natron sammen som lager gassen. Vann og natron bruser ikke slik.
## Regler for kosedyrsykehuset | 🧸 | 4
Velkommen til kosedyrsykehuset! Vi holder til på biblioteket første lørdag i måneden, klokka 11–14.

**Før du kommer**
Skriv en lapp med navnet på kosedyret og hva som er vondt. Fest lappen rundt halsen med hyssing.

**Når du er her**
1. Ta en kølapp ved døra.
2. Vent til tallet ditt blir ropt opp.
3. Fortell legen hva som har skjedd.
4. Små sår syr vi mens du venter. Er det mer alvorlig, må kosedyret bli hos oss til neste gang.

**Dette kan vi ikke hjelpe med**
Vi vasker ikke kosedyr. Vi reparerer heller ikke leker med batterier.

Det er gratis, men vi blir glade for knapper og garn du ikke bruker.
V: Når kan du komme? | Første lørdag i måneden | Hver lørdag | Hver eneste dag klokka 11 // Det står i den første delen.
V: Bamsen har mistet et helt bein. Når får du den hjem? | Neste måned | Samme dag | Om en time // Det er alvorlig, så den må bli til neste gang. Og neste gang er om en måned. // Er det et lite sår eller noe alvorlig? Når er «neste gang»?
S: Kan sykehuset hjelpe? | ja: hull på magen; en løs arm | nei: skitten pels; robot som ikke virker // De vasker ikke, og de reparerer ikke leker med batterier. // Les delen «Dette kan vi ikke hjelpe med».
V: Hva skal stå på lappen? | Navnet og hva som er vondt | Adressen din og hva det koster | Prisen // Det står under «Før du kommer».
V: Hvordan kan du takke for hjelpen? | Gi bort knapper og garn | Betale hundre kroner | Vaske gulvet // De vil gjerne ha knapper og garn du ikke bruker.
R: Hva gjør du? Sett det i rekkefølge. | Skriver en lapp hjemme | Tar en kølapp | Venter på tallet | Snakker med legen // Følg overskriftene og tallene.
## Slik leser du et kart | 🧭 | 5
Et kart er en tegning av et sted sett rett ovenfra, som om du var en fugl.

**Farger:** Blått er vann. Grønt er oftest skog, og gult er åpne jorder.

**Tegn:** Små tegn betyr noe bestemt. Hva de betyr, står i en ramme ved siden av. Den heter **tegnforklaring**.

**Nord:** På de fleste kart er nord opp. Da er sør ned, øst til høyre og vest til venstre.

**Avstand:** Nederst er det ofte en liten linjal. Den viser hvor langt én centimeter på kartet er i virkeligheten.

**Slik øver du**
1. Finn stedet der du står.
2. Snu kartet så det stemmer med det du ser rundt deg.
3. Pek på det du vil gå til.
4. Se etter noe du kommer til å gå forbi: en bro, en kirke eller et vann.

Går du forbi noe annet enn du hadde tenkt, er det bare å stoppe og finne ut hvor du er. Det gjør de aller beste også.
V: Hvor ser du hva et tegn betyr? | I tegnforklaringen | Nederst på linjalen | I det blå // Det er rammen ved siden av kartet.
V: Nord er opp. Hvor er øst? | Til høyre | Til venstre | Ned // Øst er til høyre og vest til venstre.
V: Hvorfor skal du finne noe du kommer til å gå forbi? | Da vet du om du går riktig | Da blir turen kortere | Da slipper du å bruke kartet // Kommer du til broen, vet du at du er på rett vei. // Hva vet du når du kommer til broen?
V: Hvorfor står det at «de aller beste» også må stoppe? | For å vise at det er helt vanlig å bli usikker | For å skremme oss | Fordi de er trøtte // Forfatteren vil at du ikke skal gi opp. // Hva vil forfatteren at du skal føle?
P: Hva betyr fargene? | blått = vann | grønt = skog | gult = åpne jorder // Det står under «Farger».
V: Hva betyr «sett rett ovenfra»? | Slik en fugl ser det | Slik en mus ser det | Slik du ser det fra bilen // «… som om du var en fugl.»
`);
ferdighet({
  id: "l3-oppskrift", fag: "lesing", trinn: 3, kap: "Tekster i hverdagen", navn: "Oppskrifter og regler", ikon: "📋", om: "Les hva du skal gjøre, i riktig rekkefølge.", faa: 8, antall: 8, lang: true,
  forklar: () => [
    { t: "En **oppskrift** forteller hvordan du gjør noe. Først står det du **trenger**. Så kommer **stegene**.", f: kort([["🛒", "trenger"], "→", ["1️⃣", "gjør"], "→", ["2️⃣", "gjør"], "→", ["🎉", "ferdig"]], { s: 19 }) },
    { t: "Les **hele** oppskriften før du begynner. Ellers kan du få en overraskelse!", f: snakk([["🧒", "Sett kaka i ovnen. Ferdig!"], ["👵", "Leste du «ta av plasten først»?"]]) },
    { t: "Tallene er viktige. Steg 1 må gjøres før steg 2. Du kan ikke tre frukten på spydet før du har delt den.", f: F.brikker(["1", "2", "3"], { s: 34 }) },
    { t: "Legg merke til ordene som sier **hvor mye** og **hvor lenge**: 2 dl, en klype, en halv time.", f: kort([["🥛", "2 dl"], ["🤏", "en klype"], ["⏲️", "30 min"]], { s: 21 }) },
    { t: "Får du et spørsmål? Finn tallet på steget som svarer. Da kan du peke på svaret.", f: side(["4. Stek over glørne.", ["5. Ferdig når det løsner lett."]], { d: .8 }) }
  ],
  oppgave: (n, r) => lesG(OPPSKRIFT3, n, r)
});

// Oppslag: lager en tabell og en liste med spørsmål [spørsmål, svar, [feil], løsning]
const kl = t => `${Math.floor(t / 2)}.${t % 2 ? "30" : "00"}`;
const TINGD = { "rød sykkel": "den røde sykkelen", ishockeykølle: "ishockeykølla", bamse: "bamsen", puslespill: "puslespillet", rulleskøyter: "rulleskøytene", lampe: "lampa", skateboard: "skateboardet", fotball: "fotballen", tegneserie: "tegneserien", ryggsekk: "ryggsekken" };
const TAB3 = [
  (n, r) => { const D = deler("Mandag|Tirsdag|Onsdag|Torsdag|Fredag|Lørdag|Søndag"), st = r.av([0, 1, 2]), hv = r.av(["Svømmehallen", "Biblioteket", "Leketøysbutikken", "Klatreparken"]), fra = D.map((_, i) => 2 * (i > 4 ? r.av([10, 11, 12]) : r.av([8, 9, 10])) + r.hel(0, 1)), til = D.map((_, i) => 2 * (i > 4 ? r.av([14, 15, 16]) : r.av([18, 19, 20])) + r.hel(0, 1)), i = r.av([0, 1, 2, 3, 4, 5, 6].filter(x => x !== st)), sen = D.map((_, k) => k).filter(k => k !== st), mx = Math.max(...sen.map(k => til[k])), lengst = sen.filter(k => til[k] === mx);
    const q = [[`Når **åpner** ${hv.toLowerCase()} på ${D[i].toLowerCase()}?`, kl(fra[i]), [kl(til[i]), kl(fra[i] + 1), kl(fra[i] - 1)], `Finn raden for ${D[i].toLowerCase()}, og se i kolonnen «Åpner».`], [`Når **stenger** ${hv.toLowerCase()} på ${D[i].toLowerCase()}?`, kl(til[i]), [kl(fra[i]), kl(til[i] + 1), kl(til[i] - 1)], `Finn raden for ${D[i].toLowerCase()}, og se i kolonnen «Stenger».`], ["Hvilken dag er det **stengt hele dagen**?", D[st], r.trekk(D.filter((_, k) => k !== st), 3), `Det står «stengt» på raden for ${D[st].toLowerCase()}.`]];
    const q2 = [], q3 = [], time = h => `${h >> 1}${h % 2 ? " og en halv time" : " timer"}`, sent = sen.filter(k => til[k] > 38), hd = r.av(sen.filter(k => k < 5)), ap = til[hd] - fra[hd];
    if (lengst.length === 1) q2.push(["Hvilken dag er det åpent **lengst utover kvelden**?", D[lengst[0]], r.trekk(D.filter((_, k) => k !== lengst[0] && k !== st), 3), `Se nedover i kolonnen «Stenger». Klokka ${kl(mx)} er det seneste.`]);
    { const tid = kl(fra[i] - 2); q2.push([`Du kommer på ${D[i].toLowerCase()} klokka ${tid}. Hvor lenge må du **vente** til det åpner?`, "En time", ["En halv time", "To timer", "Det er åpent"], `Det åpner ${kl(fra[i])}. Fra ${tid} til ${kl(fra[i])} er det en time.`]); }
    q3.push([`Hvor lenge er det **åpent** på ${D[hd].toLowerCase()}?`, time(ap), r.trekk([ap - 2, ap - 1, ap + 1, ap + 2], 3).map(time), `Det åpner ${kl(fra[hd])} og stenger ${kl(til[hd])}. Tell timene: Det blir ${time(ap)}.`, "Begynn når det åpner, og tell time for time til det stenger."]);
    if (sent.length && sent.length < 6) q3.push({ type: "flervalg", sp: "Du er opptatt til klokka **19.00**. Hvilke dager er det fortsatt åpent da?", riktige: sent.map(k => D[k]), feil: D.filter((_, k) => !sent.includes(k)), hint: "Se nedover i kolonnen «Stenger». Hvilke tider er senere enn 19.00?", losning: `Det stenger etter 19.00 på ${og(sent.map(k => D[k].toLowerCase()))}.` });
    const u = r.trekk(sen.filter(k => k < 5), 3), h = r.trekk(sen.filter(k => k > 4), 2);
    q2.push({ type: "sorter", sp: "Stemmer det med tabellen?", kurver: ["stemmer", "stemmer ikke"], ting: r.bland([[`${D[u[0]]} åpner det ${kl(fra[u[0]])}.`, 0], [`${D[u[1]]} stenger det ${kl(til[u[1]])}.`, 0], [`${D[u[2]]} åpner det ${kl(til[u[2]])}.`, 1], [`${D[h[0]] === D[st] ? D[u[2]] : D[h[0]]} er det stengt.`, 1]]), hint: "Sjekk én setning om gangen. Se på riktig rad **og** riktig kolonne.", losning: `${D[u[2]]} åpner det ${kl(fra[u[2]])}, og det er bare stengt på ${D[st].toLowerCase()}.` });
    return { t: hv, rad: [["Dag", "Åpner", "Stenger"], ...D.map((d, k) => k === st ? [d, "stengt", "stengt"] : [d, kl(fra[k]), kl(til[k])])], q, q2, q3 }; },
  (n, r) => { const F1 = r.trekk(deler("Trollets hemmelighet|Ninjakatten|Tomatkrigen|Robotskolen|Den siste dragen|Pinnsvin på rømmen|Spøkelset Lars|Kaptein Kjeks"), 4), T1 = r.trekk([32, 33, 34, 35, 36, 37, 38, 39], 4).sort((a, b) => a - b), S = r.bland(["1", "2", "3", "4"]), A1 = r.bland(["alle", "6 år", "9 år", "12 år"].map(x => x.replace(" ", "\u00a0"))), i = r.hel(0, 3), a12 = A1.findIndex(x => /^12/.test(x));
    const q = [[`Når begynner **${F1[i]}**?`, kl(T1[i]), T1.filter((_, k) => k !== i).map(kl), `Finn filmen, og følg raden bort til klokkeslettet.`], [`I hvilken sal vises **${F1[i]}**?`, S[i], S.filter((_, k) => k !== i), "Finn filmen, og følg raden bort til «Sal»."], [`Hvilken film begynner klokka **${kl(T1[i])}**?`, F1[i], F1.filter((_, k) => k !== i), "Let i kolonnen «Tid», og følg raden tilbake til filmen."], ["Hvilken film begynner **først**?", F1[0], F1.slice(1), `${kl(T1[0])} er det tidligste klokkeslettet.`]];
    const gr = x => /^\d/.test(x) ? +x.match(/^\d+/)[0] : 0, q2 = [], q3 = [], ald = r.av([[6, "seks"], [7, "sju"], [9, "ni"], [10, "ti"]]), kan = [0, 1, 2, 3].filter(k => gr(A1[k]) <= ald[0]), sju = [0, 1, 2, 3].filter(k => gr(A1[k]) <= 7);
    q2.push({ type: "rekke", sp: "I hvilken rekkefølge begynner filmene?", svar: F1.slice(), hint: "Finn det tidligste klokkeslettet først.", losning: F1.map((f, k) => `${kl(T1[k])} ${f}`).join("\n") });
    q3.push({ type: "flervalg", sp: `Du er **${ald[1]} år**. Hvilke filmer passer for deg?`, riktige: kan.map(k => F1[k]), feil: F1.filter((_, k) => !kan.includes(k)), hint: "Se i kolonnen «Alder». Tallet må være like stort som alderen din eller mindre.", losning: `${og(kan.map(k => `${F1[k]} (${A1[k]})`))} passer for en på ${ald[1]} år.` });
    q3.push([`Du er **sju år** og kan ikke komme før klokka **${kl(T1[sju[1]])}**. Hvilken film kan du se?`, F1[sju[1]], F1.filter((_, k) => k !== sju[1]), `${F1[sju[0]]} passer for alderen din, men begynner alt ${kl(T1[sju[0]])}. De to andre er for eldre barn.`, "Her må du se i to kolonner: «Alder» og «Tid»."]);
    q3.push([`**${F1[i]}** varer i én og en halv time. Når er den ferdig?`, kl(T1[i] + 3), [kl(T1[i] + 2), kl(T1[i] + 4), kl(T1[i] + 1)], `Den begynner ${kl(T1[i])}. Én time til blir ${kl(T1[i] + 2)}, og en halvtime til blir ${kl(T1[i] + 3)}.`, "Finn når den begynner. Legg først til én time, og så en halv."]);
    q2.push(["Du er ti år. Hvilken film er **ikke** for deg?", F1[a12], F1.filter((_, k) => k !== a12), "Du må være 12 år for å se den. De andre har lavere grense."]);
    return { t: "Kino på lørdag", rad: r.bland([0, 1, 2, 3]).map(k => [F1[k], kl(T1[k]), S[k], A1[k]]), topp: ["Film", "Tid", "Sal", "Alder"], q, q2, q3 }; },
  (n, r) => { const V1 = r.trekk(deler("rød sykkel|ishockeykølle|bamse|puslespill|rulleskøyter|lampe|skateboard|fotball|tegneserie|ryggsekk"), 5), P1 = r.trekk([10, 20, 30, 40, 50, 60, 80, 90, 120, 150], 5), i = r.hel(0, 4), mx = P1.indexOf(Math.max(...P1)), mi = P1.indexOf(Math.min(...P1)), sel = r.trekk(["Ali", "Emma", "Jakob", "Maja", "Yusuf"], 5), k2 = r.av([0, 1, 2, 3, 4].filter(x => x !== i));
    const q = [[`Hva koster **${TINGD[V1[i]]}**?`, `${P1[i]} kr`, r.trekk(P1.filter((_, k) => k !== i), 3).map(x => x + " kr"), "Finn tingen, og følg raden bort til prisen."], [`Hvem selger **${TINGD[V1[i]]}**?`, sel[i], r.trekk(sel.filter((_, k) => k !== i), 3), "Finn tingen, og følg raden bort til «Selger»."]], q2 = [["Hva er **dyrest**?", stor1(V1[mx]), r.trekk(V1.filter((_, k) => k !== mx), 3).map(stor1), `${P1[mx]} kr er den høyeste prisen.`], ["Hva er **billigst**?", stor1(V1[mi]), r.trekk(V1.filter((_, k) => k !== mi), 3).map(stor1), `${P1[mi]} kr er den laveste prisen.`]];
    const o = [0, 1, 2, 3, 4].sort((a, b) => P1[a] - P1[b]), ant = r.hel(2, 3), raad = P1[o[ant - 1]], q3 = [];
    q.push([`Hva selger **${sel[i]}**?`, stor1(V1[i]), r.trekk(V1.filter((_, k) => k !== i), 3).map(stor1), `Let i kolonnen «Selger», og følg raden tilbake til tingen.`]);
    q2.push({ type: "rekke", sp: "Sett tingene i rekkefølge. Begynn med den **billigste**.", svar: o.map(k => stor1(V1[k])), hint: "Se bare på kolonnen «Pris». Finn det minste tallet først.", losning: o.map(k => `${stor1(V1[k])}: ${P1[k]} kr`).join("\n") });
    q3.push({ type: "flervalg", sp: `Du har **${raad} kroner** og vil kjøpe én ting. Hvilke ting har du råd til?`, riktige: o.slice(0, ant).map(k => stor1(V1[k])), feil: o.slice(ant).map(k => stor1(V1[k])), hint: "Hva koster like mye som du har, eller mindre?", losning: `Alt som koster ${raad} kr eller mindre: ${og(o.slice(0, ant).map(k => `${V1[k]} (${P1[k]} kr)`))}.` });
    q3.push([`Hvem får **mest** penger hvis alt blir solgt?`, sel[mx], r.trekk(sel.filter((_, k) => k !== mx), 3), `${stor1(V1[mx])} er dyrest (${P1[mx]} kr), og den som selger, er ${sel[mx]}.`, "Finn den høyeste prisen først. Følg så raden bort til navnet."]);
    q3.push([`Hva koster **${TINGD[V1[i]]}** og **${TINGD[V1[k2]]}** til sammen?`, `${P1[i] + P1[k2]} kr`, [P1[i] + P1[k2] + 10, P1[i] + P1[k2] - 10, P1[i] + P1[k2] + 20].map(x => x + " kr"), `${P1[i]} + ${P1[k2]} = ${P1[i] + P1[k2]}.`]);
    return { t: "Loppemarked", rad: [["Ting", "Pris", "Selger"], ...V1.map((v, k) => [stor1(v), P1[k] + "\u00a0kr", sel[k]])], q, q2, q3 }; }
];
const PLAK3 = [
  { l: ["Svart katt med hvit hale.", "Hun heter Sokk og er redd", "for støvsugere. Sist sett ved", "lekeplassen på mandag.", ["Finnerlønn: en stor kake!"], "Ring Ida på 555 01 23."], t: "HAR DU SETT KATTEN MIN?", q3: [FL("Hva vet vi om Sokk?", "Hun er svart|Hun har hvit hale|Hun er redd for støvsugere", "Hun er ute på lekeplassen nå|Hun er en gammel katt", "Hun ble sett ved lekeplassen på mandag, men vi vet ikke hvor hun er nå. Alderen står det ingenting om."), ["Du ser Sokk i hagen. Hva gjør du?", "Ringer Ida", ["Baker en kake til Ida", "Venter til mandag"], "Nederst står nummeret du skal ringe."]], q: [["Hva får du hvis du finner katten?", "En kake", ["Penger", "En støvsuger"], "Finnerlønn er det du får i belønning."], ["Hvor ble katten sett sist?", "Ved lekeplassen", ["Hos Ida", "På skolen"], "Det står: «Sist sett ved lekeplassen på mandag.»"], ["Hva er katten redd for?", "Støvsugere", ["Hunder", "Kaker"], "Det står: «redd for støvsugere»."]] },
  { l: ["Fredag klokka 18 i gymsalen.", "Ta med: tøfler og godt humør.", ["Gratis inngang!"], "Du kan kjøpe pølser og saft.", "Overskuddet går til klasseturen."], t: "DISKO FOR 3. OG 4. TRINN", q3: [{ type: "fyll", sp: "Du skal fortelle om diskoen hjemme. Fyll inn.", tekst: "Det er disko på [fredag|lørdag|tirsdag] klokka [18|3|4]. Den er i [gymsalen|klasserommet|kantina].", hint: "Let etter når og hvor.", losning: "Fredag klokka 18 i gymsalen." }, ["Trenger du penger på diskoen?", "Bare hvis du vil kjøpe pølser eller saft", ["Ja, inngangen koster 18 kroner", "Nei, alt er gratis"], "Inngangen er gratis, men pølser og saft må du kjøpe."]], q: [["Hvem kan komme?", "3. og 4. trinn", ["Hele skolen", "Bare voksne"], "Det står i overskriften."], ["Hva koster det å komme inn?", "Ingenting", ["18 kroner", "En pølse"], "Gratis inngang betyr at du ikke betaler for å komme inn."], ["Hva skal du ta med?", "Tøfler", ["Pølser", "En venn på 5. trinn"], "Det står: «Ta med: tøfler og godt humør.»"], ["Hva skal pengene brukes til?", "Klasseturen", ["Ny gymsal", "Mer saft"], "Det som blir til overs av pengene, går til klasseturen."]] },
  { l: ["Isen er tynn ved elva.", ["Hold deg på den merkede stien!"], "Hund skal være i bånd.", "Ta med søppelet hjem."], t: "VELKOMMEN TIL SKOGSTJERN", q3: [{ type: "sorter", sp: "Hva er greit å gjøre ved Skogstjern?", kurver: ["greit", "ikke greit"], ting: [["følge den merkede stien", 0], ["ha hunden i bånd", 0], ["gå ut på isen", 1], ["la hunden løpe fritt", 1], ["la søpla ligge", 1]], hint: "Finn regelen på skiltet for hver ting.", losning: "Isen er tynn, hund skal være i bånd, og søppelet skal du ta med hjem." }, ["Når på året er skiltet nok hengt opp?", "Om vinteren eller tidlig på våren", ["Midt på sommeren", "Det er umulig å gjette"], "Det står noe om **is**. Da må det være kaldt."]], q: [["Hvorfor bør du holde deg på stien?", "Isen er tynn ved elva", ["Stien er kortest", "Det er mye søppel"], "Går du ut på tynn is, kan du falle gjennom."], ["Hva gjelder for hunder?", "De må være i bånd", ["De har ikke lov til å komme", "De kan løpe fritt"], "Det står: «Hund skal være i bånd.»"], ["Hva gjør du med søppel?", "Tar det med hjem", ["Kaster det i elva", "Graver det ned"], "Det står nederst på skiltet."]] },
  { l: ["Lørdag kl. 11–15 på torget.", "Bilen må ha minst tre hjul", "og være bygd av barn.", ["Motor er ikke lov!"], "Hjelm er påbudt.", "Meld deg på før torsdag."], t: "DET STORE OLABILLØPET", q3: [{ type: "sorter", sp: "Får bilen være med i løpet?", kurver: ["ja", "nei"], ting: [["fire hjul, bygd av søsken på ni og ti", 0], ["tre hjul, ingen motor", 0], ["to hjul og ratt", 1], ["fire hjul og liten motor", 1], ["bygd av onkel", 1]], hint: "Sjekk tre ting: hjul, motor og hvem som har bygd den.", losning: "Bilen må ha minst tre hjul, være bygd av barn og ikke ha motor." }, ["Det er fredag, og Elias vil melde seg på. Går det?", "Nei, da er det for sent", ["Ja, for løpet er på lørdag", "Ja, hvis han har hjelm"], "Han måtte ha meldt seg på **før torsdag**."]], q: [["Hva er **ikke** lov?", "Å ha motor", ["Å ha tre hjul", "Å bruke hjelm"], "Det står: «Motor er ikke lov!»"], ["Hva betyr det at hjelm er **påbudt**?", "Alle må bruke hjelm", ["Hjelm er forbudt", "Du kan velge selv"], "Påbudt betyr at du må. Forbudt betyr at du ikke har lov."], ["Når må du ha meldt deg på?", "Før torsdag", ["På lørdag", "Klokka 11"], "Det står nederst på plakaten."], ["Hvem skal ha bygd bilen?", "Barn", ["Voksne", "Et verksted"], "Bilen må «være bygd av barn»."]] },
  { l: ["I dag:", "Tomatsuppe med egg", ["Allergi? Spør kokken."], "I morgen:", "Fiskekaker med gulrot", "Fredag: Overraskelse!"], t: "SKOLEKANTINA", q3: [{ type: "rekke", sp: "Hva er på menyen? Begynn med det som kommer først.", svar: ["Tomatsuppe", "Fiskekaker", "Overraskelse"], hint: "Se etter «i dag» og «i morgen».", losning: "I dag tomatsuppe, i morgen fiskekaker og på fredag en overraskelse." }, ["Hvilken dag kan det være **i dag**?", "Onsdag", ["Torsdag", "Fredag"], "Var det torsdag i dag, ville «i morgen» vært fredag. Men på fredag er det overraskelse, ikke fiskekaker.", "Hvilken dag er i morgen? Kan det være fredag?"]], q: [["Hva er det til lunsj i morgen?", "Fiskekaker", ["Tomatsuppe", "En overraskelse"], "Se under «I morgen»."], ["Hva gjør du hvis du er allergisk?", "Spør kokken", ["Går hjem", "Spiser suppa likevel"], "Det står: «Allergi? Spør kokken.»"], ["Hvilken dag vet vi ikke hva vi får?", "Fredag", ["I dag", "I morgen"], "Det står: «Fredag: Overraskelse!»"]] },
  { l: ["Tirsdager kl. 16 på musikkrommet.", "Du trenger ikke kunne noe fra før.", "Vi låner ut trommer.", ["Ta med ørepropper", "til foreldrene dine!"]], t: "LÆR Å SPILLE TROMMER", q3: [FL("Hva står det på plakaten?", "Kurset er på tirsdager|Du får låne trommer", "Kurset er gratis|Du må kunne noter", "Det står ingenting om hva det koster, og du trenger ikke kunne noe fra før."), ["Hva forteller plakaten **ikke**?", "Hva kurset koster", ["Hvilken dag kurset er", "Hvor kurset er"], "Dag og sted står øverst. Prisen må du spørre om."]], q: [["Må du ha tromme selv?", "Nei, du får låne", ["Ja, det må du", "Du må kjøpe en der"], "Det står: «Vi låner ut trommer.»"], ["Hvem passer kurset for?", "Alle, også de som aldri har spilt", ["Bare de flinkeste", "Bare foreldre"], "Det står: «Du trenger ikke kunne noe fra før.»"], ["Hva er spøken på plakaten?", "At foreldrene trenger ørepropper", ["At musikkrommet er lite", "At det er på en tirsdag"], "Trommer bråker mye når du øver hjemme!"]] }
];
ferdighet({
  id: "l3-tabell", fag: "lesing", trinn: 3, kap: "Tekster i hverdagen", navn: "Tabeller og plakater", ikon: "📊", om: "Finn klokkeslett, priser og beskjeder uten å lese alt.",
  forklar: () => [
    { t: "En **tabell** er tekst i ruter. **Rader** går bortover, og **kolonner** går nedover.", f: F.tabell([["Film", "Tid"], ["Ninjakatten", "17.00"], ["Tomatkrigen", "18.30"]]) },
    { t: "Les alltid den **øverste** raden først. Den sier hva som står i hver kolonne.", f: F.tabell([["👇 Film", "👇 Tid"], ["Ninjakatten", "17.00"]]) },
    { t: "Når begynner Tomatkrigen? Finn filmen. Følg raden **bortover** med fingeren. 18.30!", f: F.tabell([["Film", "Tid"], ["Ninjakatten", "17.00"], ["{bla:Tomatkrigen} 👉", "{rod:18.30}"]]) },
    { t: "På en **plakat** er det viktigste størst. Let etter **hva**, **hvor** og **når**.", f: side(["Fredag klokka 18", "i gymsalen.", ["Gratis inngang!"]], { tittel: "DISKO!" }) }
  ],
  oppgave(n, r) {
    // Grad 1: finn ett svar. Grad 2–3: finn, snu og sammenlign. Grad 4–5: se i flere kolonner og tenk videre.
    const niv = r.av([[1], [1, 1, 2], [1, 2, 2], [2, 3, 3], [3]][n - 1]), lag = (o, fig, hint) => Array.isArray(o) ? { type: "valg", sp: o[0], fig, svar: o[1], feil: o[2].slice(0, 3), hint: o[4] || hint, losning: o[3] } : { ...o, fig };
    if (r.sjanse(.3)) { const p = r.av(PLAK3); return lag(r.av(niv > 2 || (niv > 1 && r.sjanse(.4)) ? p.q3 : p.q), side(p.l, { tittel: p.t, d: 0, p: 0, m: 40 }), "Hva er det viktigste ordet i spørsmålet? Let etter det på plakaten."); }
    const d = r.av(TAB3)(n, r); return lag(r.av([d.q, d.q2, d.q3][niv - 1]), `<div>${storT(d.t, 21)}${F.tabell(d.topp ? [d.topp, ...d.rad] : d.rad)}</div>`, "Finn riktig rad først. Følg den bortover til riktig kolonne.");
  }
});
}
