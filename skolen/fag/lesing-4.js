/* Stjernereisen: lesing, 4. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/lesing-4.js. */
{
/* ---------- Hjelpere ---------- */
// Utsnitt av en liste som er ordnet fra lett til vanskelig
const vindu = (l, n, b = .4) => l.slice(Math.floor((n - 1) * (1 - b) / 4 * l.length), Math.max(4, Math.ceil(((n - 1) * (1 - b) / 4 + b) * l.length)));
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
// En hel setning med fargede ord på én linje: setn(["Er is ", ["varm", "rod"], "?"])
const setn = (d, s = 30) => { const l = d.map(x => Array.isArray(x) ? x : [x]), b = Math.max(180, l.map(x => x[0]).join("").length * s * .58 + 20); return F.svg(b, s * 1.5, `<text x="${rd(b / 2)}" y="${rd(s * 1.05)}" font-size="${s}" font-weight="800" text-anchor="middle" style="white-space:pre">${l.map(([t, f]) => `<tspan fill="${f ? FARGE[f] : "var(--ink)"}">${escT(t)}</tspan>`).join("")}</text>`, { maks: b }); };
const storT = (t, s = 30) => `<div style="font-size:${s}px;font-weight:800;line-height:1.35;text-align:center;max-width:480px">${T(t)}</div>`;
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
const SO = (sp, kurver, ting, losning, hint = "Ta ett kort om gangen, og let i teksten.") => ({ type: "sorter", sp, kurver: deler(kurver), ting: ting.split("||").flatMap((k, i) => deler(k).map(t => [t, i])), losning, hint });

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
// Kroppsspråk: hva vi ser, hva personen føler
const KROPP4 = linjer(`Hodet hang, og hun gikk med små skritt.|trist
Han hoppet opp og ned og klappet i hendene.|glad
Hun beit tennene sammen og knyttet nevene.|sint
Knærne skalv, og hendene var våte av svette.|redd
Han gjespet og la hodet ned på pulten.|trøtt
Haka falt ned, og øynene ble runde som tallerkener.|overrasket
Hun trippet rundt i gangen og så på klokka hvert minutt.|utålmodig
Han rettet ryggen, løftet haka og viste fram medaljen.|stolt
Hun ble rød i ansiktet og gjemte seg bak håret.|flau
Han senket skuldrene og pustet langsomt ut.|lettet`);
// Avsnitt der én setning (*) ikke hører hjemme, ordnet fra lett til vanskelig
const UTEN4 = linjer(`Hester spiser gress og høy.|*Pannekaker er godt.|De drikker mange liter vann hver dag.|Hesten må også ha salt.
Rommet mitt er blått.|Senga står under vinduet.|*Broren min spiller fiolin.|På veggen henger et kart.
I går var det storm.|Et tre falt over veien.|Strømmen var borte i to timer.|*Jeg har grønne støvler.
Marie Curie var forsker.|*Forskere bruker ofte hvit frakk.|Hun fikk Nobelprisen to ganger.|Hun oppdaget nye stoffer.
Ferga går hver time.|Billetten kjøper du om bord.|Turen tar tjue minutter.|*Fisk har gjeller.
Et tre får én ny ring hvert år.|Er ringen bred, hadde treet et godt år.|*Ringer kan være av gull.|Teller du ringene, vet du hvor gammelt treet er.
Vi sorterer søppelet hjemme.|Matrester skal i én pose.|*På tirsdag har jeg svømming.|Glass leverer vi i en egen dunk.
Pingviner kan ikke fly.|De bruker vingene til å svømme.|Under vann er de raske.|*Strutsen er verdens største fugl.
Oldemor vokste opp på en øy.|De rodde til skolen.|*I dag er det mange som har elbil.|Var det storm, fikk de fri.
Vannet i elva er kaldt.|Derfor trives laksen der.|Den trenger mye oksygen, og det er det i kaldt vann.|*Laks smaker godt med agurksalat.
Søvn er viktig for hjernen.|Mens du sover, rydder den i alt du har lært.|*Ei ny seng kan være dyr.|Derfor husker du mer hvis du legger deg i tide.
Den første snøen kom i natt.|Alt ble stille.|Naboen måtte grave fram bilen.|*Naboen er elektriker.
Kartet er tegnet rett ovenfra.|Blått er vann, og grønt er skog.|*Skogen er finest om høsten.|Med målestokken kan du regne ut hvor langt det er.
Biene danser for å fortelle hvor det er mat.|Dansen viser både retning og avstand.|De andre biene følger med i mørket.|*Honning ble brukt som medisin i gamle dager.`);
// Avsnitt der én setning (*) er temasetningen
const TEMA4 = linjer(`*Hunden vår er en ordentlig tyv.|I går tok den en pølse.|I dag er sokkene mine borte.
*Det er mange måter å komme seg til skolen på.|Noen går.|Noen sykler.|Andre tar buss.
*Katter er rene dyr.|De vasker pelsen flere timer hver dag.|De graver ned det de har gjort fra seg.
*Farmor kan reparere alt.|Hun har fikset sykkelen min to ganger.|I helga lagde hun ny motor til båten.
*Vikingene var dyktige båtbyggere.|Skipene var lette.|De kunne seile over havet og ro opp elver.
Bladene blir røde og gule.|Kveldene blir mørke.|Jeg finner lua mi igjen.|*Det er ingen tvil: Høsten er her.
Han låste døra to ganger.|Han sjekket under senga.|Han sov med lyset på.|*Onkel var redd etter den filmen.
*Vannmelon er nesten bare vann.|Over ni tideler av den er vann.|Derfor er den god når du er tørst.
Den kan stå på ett bein i timevis.|Den er rosa på grunn av maten den spiser.|Den spiser med hodet opp ned.|*Flamingoen er en merkelig fugl.
Noen lager musikk.|Noen maler.|Noen løser regnestykker for moro skyld.|*Vi er flinke til forskjellige ting.
*Det lønner seg å reparere ting.|Du sparer penger.|Det blir mindre søppel.|Dessuten lærer du hvordan tingen virker.
Trappa knirket.|Et vindu slo i vinden.|Ingen hadde bodd der på tjue år.|*Huset på toppen av bakken var ikke som de andre.`);
// Hvor finner du svaret best?
const HVOR4 = { "en ordbok": ["hva ordet «vemodig» betyr", "hvordan du skriver «sjiraff»", "om det heter en eller et «problem»"], "et kart": ["hvor elva renner ut", "hvilke land som ligger ved siden av Norge", "hvor langt det er til neste by"], "en værmelding": ["om du trenger regntøy i morgen", "hvor mye det kommer til å blåse", "hvor kaldt det blir i natt"], "en faktabok om dyr": ["hva grevlingen spiser", "hvor mange unger en rev får", "hvor lenge en skilpadde kan leve"], "en rutetabell": ["når bussen går", "om toget stopper på Hamar", "når siste ferge drar"] };
const HVEM4 = linjer(`«Nå 50 % på alle joggesko! Skynd deg!»|en butikk
«Kjære elever! Husk regntøy på fredag.»|en lærer
«Dagens fangst: seks torsk og en gammel støvel.»|en fisker
«Ta én tablett om morgenen med et glass vann.»|en lege
«Vind fra nord, regnbyger utover kvelden.»|en værmelder
«Hold deg unna bygget. Slokkingen er i gang.»|brannvesenet
«Bøkene må leveres innen 1. mars.»|biblioteket
«Det var en gang en konge som bare spiste suppe.»|en forfatter
«Vi har undersøkt 300 laks i tre år.»|en forsker
«Målet kom på overtid, og publikum jublet!»|en sportsjournalist`);
// Situasjoner der uttrykket passer
const SIT4 = linjer(`Å ha is i magen|Keeperen venter rolig til spilleren har skutt.
Å være på bærtur|Læreren spør om hovedstaden i Sverige. Ola svarer: «Paris!»
Å sove på det|Du vet ikke om du skal si ja. Du bestemmer deg i morgen.
Å slå to fluer i én smekk|Du går tur med hunden og leverer pakka på veien.
Å ha mange jern i ilden|Vera spiller fotball, synger i kor, bygger båt og lærer fransk.
Å kjøpe katta i sekken|Sykkelen så fin ut på bildet, men da den kom, manglet den hjul.
Borte bra, men hjemme best|Ferien var flott, men nå er det deilig å ligge i sin egen seng.
Øvelse gjør mester|Første gang falt du hele tida. Nå, etter hundre forsøk, kan du sykle.
Mange bekker små gjør en stor å|Du sparer fem kroner hver uke. Etter to år har du råd til skateboardet.
Jo flere kokker, desto mer søl|Åtte barn skal bestemme hvordan hytta skal bygges. Den faller ned.
Å feie noe under teppet|De har ødelagt vasen, men de later som ingenting og sier det ikke til noen.
Å skyte spurv med kanoner|Han ringte brannvesenet for å blåse ut et telys.`);
// Ordpar i ordtak, til «fullfør»
const FULL4 = linjer(`Borte bra, men hjemme ___.|best|varmt|kjedelig
Øvelse gjør ___.|mester|trøtt|lærer
Jo flere kokker, desto mer ___.|søl|mat|penger
Mange bekker små gjør en stor ___.|å|sjø|fisk
Det er ikke gull alt som ___.|glimrer|lukter|flyter
Den som venter på noe godt, venter ikke ___.|forgjeves|alene|lenge nok
Rom ble ikke bygd på én ___.|dag|natt|stein
Etter regn kommer ___.|sol|snø|mandag
Like barn leker ___.|best|ute|dårlig
Brent barn skyr ___.|ilden|vannet|skolen
Når katta er borte, danser musene på ___.|bordet|taket|loftet
Man skal ikke selge skinnet før bjørnen er ___.|skutt|våken|solgt
Ingen røyk uten ___.|ild|vind|vann
Tomme tønner ramler ___.|mest|minst|sjelden`);

/* ---------- Fortellinger ---------- */
const FORT4 = [
  { t: "Heisen som gikk sidelengs", e: "🛗", x: "I blokka der Leila bor, er det åtte etasjer og én heis. Leila kan knappene i søvne. Derfor stoppet hun brått den tirsdagen. Nederst satt det en ny knapp. Den var liten og grønn, og det sto ingenting på den.\n\nMan bør ikke trykke på ukjente knapper. Det visste Leila godt. Hun trykket.\n\nHeisen ristet. Så gikk den verken opp eller ned, men **sidelengs**. Det suste og knirket. Da døra gled opp, så hun rett inn på et kjøkken hun aldri hadde sett. Ved bordet satt en gammel mann med to kopper foran seg.\n\n«Endelig», sa han. «Jeg har dekket til to hver dag i tre år. Liker du kakao?»\n\nMannen het Arvid og bodde i naboblokka. Han fortalte om skipet han hadde jobbet på, og om apen som stjal kapteinens briller. Leila lo så hun fikk hikke.\n\nNeste dag var knappen borte. Leila sto lenge og så på det tomme stedet. Så tok hun trappa ned, gikk over gårdsplassen og ringte på hos Arvid. På døra. Helt vanlig.\n\nTo kopper sto klare på bordet.", sp: [V("Hva var spesielt med knappen?", "Det sto ingenting på den", "Den var ødelagt|Den var rød og større enn de andre", "Det står: «Den var liten og grønn, og det sto ingenting på den.»"), V("Hvorfor tror du Arvid dekket til to?", "Han håpet på besøk", "Han var veldig tørst|Han ventet på kapteinen", "Han hadde ventet i tre år. Han savnet noen å snakke med.", "Hvorfor sier han «endelig»?"), V("Hvordan kom Leila seg til Arvid den neste dagen?", "Hun gikk over gårdsplassen", "Hun tok heisen helt opp til toppen|Hun ringte på telefonen", "Hun tok trappa ned og gikk over gårdsplassen."), V("Hva betyr det å kunne noe **i søvne**?", "Å kunne det veldig godt", "Å drømme om det hver natt|Å ha glemt det", "Hun har tatt heisen så mange ganger at hun ikke trenger å tenke."), V("Hva lærte Leila?", "Man trenger ikke magi for å besøke noen", "Man skal aldri ta heisen alene om kvelden|Gamle folk liker ikke besøk", "Knappen var borte, men hun kunne bare ringe på døra. «Helt vanlig.»", "Hvorfor tror du det står «Helt vanlig» til slutt?")] },
  { t: "Keeperen", e: "🧤", x: "Yusuf ville helst spille angrep. Alle ville det. Derfor sto han nå i mål, for han hadde tapt i stein, saks, papir.\n\nDet hemmelige var at Yusuf var redd for ballen. Han lukket øynene hver gang den kom. Den første ballen gikk rett inn. Den andre også. «Bra forsøk!» ropte Ingrid, men hun så ned i gresset da hun sa det.\n\nI pausen satte treneren seg ved siden av ham. «Vet du hva jeg gjorde da jeg sto i mål?» spurte hun. «Jeg lukket øynene.»\n\nYusuf så opp.\n\n«Så fant jeg et triks», sa hun. «Jeg prøvde å lese hva det sto **på** ballen. Da måtte jeg jo se på den.»\n\nI andre omgang kom ballen susende. Yusuf stirret. Det sto «STØRRELSE 4» i blå bokstaver. Han rakk å tenke at fire er et fint tall. Så smalt det i hanskene.\n\nHelt stille. Så brølte hele laget.\n\nDe tapte 3–2. Men da de skulle velge keeper til neste kamp, var det en som rakte opp hånda før de fikk begynt med stein, saks, papir.", sp: [V("Hvorfor sto Yusuf i mål?", "Han hadde tapt i stein, saks, papir", "Han var den beste keeperen på hele laget|Treneren bestemte det", "Det står i det første avsnittet."), V("Hvorfor så Ingrid ned i gresset?", "Hun mente det egentlig ikke", "Hun hadde mistet noe|Hun var redd for å få ballen i hodet", "Hun sa «bra forsøk» for å være snill, men torde ikke se på ham.", "Var det egentlig et bra forsøk?"), V("Hvorfor virket trikset til treneren?", "Han måtte holde øynene åpne", "Ballen gikk saktere|Bokstavene på ballen var magiske", "For å lese på ballen må du se på den hele veien."), { type: "tall", sp: "Hvor mange mål slapp laget til Yusuf inn til sammen?", svar: 3, maks: 1, hint: "Hva ble resultatet? Hvem tapte?", losning: "De tapte 3–2. Da fikk motstanderne 3 mål." }, V("Hvem rakte opp hånda til slutt?", "Yusuf", "Ingrid|Treneren", "Det står ikke rett ut, men nå har Yusuf lyst til å stå i mål.", "Hvem har forandret mening i løpet av kampen?")] },
  { t: "Brevet i veggen", e: "✉️", x: "Da mamma rev ned den gamle tapeten på Linneas rom, datt det ut en konvolutt. Den var gul og sprø som et høstblad. Utenpå sto det: **Til den som bor her etter meg.**\n\nLinnea åpnet den forsiktig.\n\n«Hei! Jeg heter Birger og er ni år. I dag er det 3. mars 1958. Jeg har gjemt en ting under den femte gulvplanken fra vinduet. Du kan få låne den. Men du må legge den tilbake sammen med noe nytt, slik at den neste også får noe å finne. Hilsen Birger.»\n\nHjertet til Linnea hamret mens hun telte planker. Den femte var løs. Under den lå en blikkboks. I boksen lå det ei klinkekule av glass med en blå spiral inni, så fin at hun glemte å puste.\n\nHun hadde kula i lomma i én uke. Hun viste den til alle hun kjente.\n\nSå skrev hun et nytt brev. Hun la det i boksen sammen med kula, et bilde av klassen og en rosa sløyfe. Mamma skrudde planken fast, men bare med én skrue.\n\n«Tror du noen finner den?» spurte Linnea.\n\n«Birger lurte nok på akkurat det samme», sa mamma.", sp: [V("Hvor fant de brevet?", "Bak tapeten", "Under gulvet|I en blikkboks", "Brevet datt ut da mamma rev ned tapeten. Boksen lå under gulvet."), V("Hva ba Birger om?", "At boksen skulle legges tilbake med noe nytt", "At Linnea skulle sende kula til ham|At ingen fikk vite om den", "Det står i brevet hans."), V("Hvorfor brukte mamma bare én skrue?", "Så planken skal være lett å åpne", "Hun hadde ikke flere skruer i kassa|Hun var sint", "Den neste som bor der, skal kunne finne boksen.", "Hva håper de at noen skal gjøre en gang?"), FL("Hva la Linnea i boksen?", "Kula|Et brev|Et bilde|En sløyfe", "En skrue|Tapet", "Hun la i brevet sammen med kula, et bilde av klassen og en rosa sløyfe."), V("«Gul og sprø som et høstblad.» Hva forteller det om brevet?", "At det var gammelt", "At det var høst|At det luktet vondt", "Gammelt papir blir gult og sprøtt.")] },
  { t: "Roboten som ville ha fri", e: "🤖", x: "Familien Berg hadde en robot som het Bipp. Bipp vasket, lagde mat og bar søppel. En mandag satte roboten seg ned i sofaen.\n\n«Jeg tar fri», sa Bipp.\n\n«Roboter tar ikke fri», sa pappa.\n\n«Har dere spurt dem?» sa Bipp.\n\nDet hadde de ikke.\n\nTil middag ble det knekkebrød. På tirsdag var alle sokkene skitne. På onsdag prøvde storebror å bruke vaskemaskinen, og hele badet ble fullt av skum. Lillesøster lagde en skumkanin.\n\n«Hva gjør du egentlig når du har fri?» spurte hun Bipp.\n\n«Jeg ser på skyene», sa roboten. «Den der ligner en brødrister.»\n\nHun satte seg ved siden av. Etter en stund kom storebror også. Så kom pappa med kald kakao, for han fikk ikke til komfyren. De satt der alle sammen til det ble mørkt.\n\nPå torsdag reiste Bipp seg. «Nå har jeg lyst til å lage lapskaus», sa roboten.\n\n«Jeg kan skrelle potetene», sa storebror.\n\nSiden den gangen er det slik hos familien Berg: Alle jobber litt, og på mandager er det ingen som gjør noe som helst. Da ser de på skyer.", sp: [V("Hva mente Bipp med spørsmålet «Har dere spurt dem?»?", "At ingen hadde tenkt på hva roboter vil", "At pappa skulle ringe noen|At det finnes mange roboter", "Pappa bare trodde at roboter ikke tar fri. Han hadde aldri spurt."), RK("Hva skjedde først?", "De spiste knekkebrød|Badet ble fullt av skum|De så på skyer sammen|Bipp lagde lapskaus", "Knekkebrød på mandag, skum på onsdag, så skyer, og lapskaus på torsdag."), V("Hvorfor ble det knekkebrød til middag?", "Bipp lagde ikke mat", "De elsket knekkebrød|Komfyren var solgt", "Det var Bipp som pleide å lage maten."), V("Hva forandret seg i familien?", "Alle hjelper til", "Bipp jobber mer enn før|De kjøpte en ny robot", "Storebror skreller poteter, og «alle jobber litt».", "Les det siste avsnittet."), V("Hva forteller den kalde kakaoen om pappa?", "Han var ikke vant til å lage mat selv", "Han likte ikke kakao|Han var sint på Bipp og ville ikke smake", "Han fikk ikke til komfyren, for det var Bipp som pleide å bruke den.")] },
  { t: "Lyset på Skarvholmen", e: "🌊", x: "Far var fyrvokter på Skarvholmen. Hver kveld gikk han opp de 74 trinnene og tente lyset, slik at skipene ikke skulle gå på skjærene.\n\nDen kvelden stormen kom, var far på land for å hente mel og parafin. «Jeg er hjemme før det mørkner», hadde han sagt til Marta. Men bølgene ble høye som hus. Ingen båt kunne krysse sundet nå.\n\nDet ble mørkt. Marta var ti år. Hun så opp på tårnet. Lyset var svart.\n\nHun hadde aldri fått lov til å røre lampa. Men hun hadde sett far gjøre det tusen ganger. Trinn for trinn klatret hun, mens vinden ulte som en flokk ulver. Fyrstikkene var fuktige. Den første ble bare til røyk. Den andre knakk. Den tredje flammet opp.\n\nHele natta satt hun våken og passet lyset. Hun sang alle sangene hun kunne, og så sang hun dem en gang til.\n\nI grålysningen banket det på. Der sto far, og bak ham ti våte fiskere.\n\n«Vi så ingenting», sa den eldste av dem. «Og så så vi lyset.»\n\nFar sa ikke noe. Han hengte fyrvokterlua si på hodet til Marta. Den var altfor stor. Den passet helt perfekt.", sp: [V("Hvorfor var ikke far hjemme?", "Stormen stoppet båten", "Han sov på land hver natt|Han hadde glemt Marta", "Bølgene var så høye at ingen båt kunne krysse sundet."), V("Hva kunne ha skjedd hvis lyset ikke ble tent?", "Båter kunne gått på skjærene", "Far ville blitt sulten|Tårnet ville falt rett ned i sjøen", "Lyset er der for at skipene ikke skal gå på skjærene.", "Hvorfor tente far lyset hver kveld?"), { type: "tall", sp: "Hvor mange fyrstikker brukte hun?", svar: 3, maks: 1, hint: HT, losning: "Den første ble til røyk, den andre knakk, og den tredje flammet opp. Det er **3**." }, V("«Vinden ulte som en flokk ulver.» Hva er det forfatteren vil vise?", "At vinden var skummel og høy", "At det bodde en flokk ulver på øya|At vinden var myk", "Det er en sammenligning. Lyden minnet om ulver som uler."), V("Lua var altfor stor, men «passet helt perfekt». Hva betyr det?", "Marta hadde fortjent den", "Lua krympet|Marta hadde stort hode", "Hun hadde gjort jobben til en fyrvokter. Lua passet til **henne**, ikke til hodet.", "Hvorfor ga far henne lua?")] },
  { t: "Bestefar glemmer", e: "🧶", x: "Bestefar har begynt å glemme. Først var det brillene. Så var det hvilken dag det var. Nå glemmer han av og til hva jeg heter. Da sier han «du der, vennen», og smiler.\n\nMamma sier at bestefar har en sykdom som heter demens. Den gjør at minnene forsvinner, litt etter litt. Ingen kan gjøre ham frisk igjen. Jeg ble sint da hun sa det, men jeg visste ikke hvem jeg var sint på.\n\nMen hendene til bestefar husker! Gir du ham garn og pinner, begynner de å gå av seg selv. Klikk, klikk, klikk. Han trenger ikke se engang.\n\nI går strikket han en genser til meg. Den fikk tre ermer.\n\n«Oi», sa jeg.\n\nBestefar så på genseren. Så så han på meg. Så begynte han å le, og da måtte jeg le også, helt til vi hadde vondt i magen.\n\n«Den siste er til en venn», sa han.\n\nJeg har den på nå. Den tredje armen henger foran på magen. Når jeg savner bestefar slik han var før, stikker jeg hånda inn der. Det er varmt, og det er nesten som å holde ham i hånda.", sp: [V("Hva er **demens**?", "En sykdom der minnene forsvinner", "En slags strikking med tykke pinner|At man trenger briller", "Mamma forklarer det i det andre avsnittet."), V("Hva er det bestefar fortsatt kan?", "Strikke", "Alle navnene|Hvilken dag det er", "«Hendene til bestefar husker!»"), V("Hva var rart med genseren?", "Den hadde tre ermer", "Den var for liten|Den hadde ingen farge", "Det står: «Den fikk tre ermer.»"), V("Hva slags følelser er det i denne teksten?", "Både trist og varmt", "Bare morsomt|Mest skummelt", "Det er trist at bestefar glemmer, men de er glade i hverandre og ler sammen.", "Hva kjenner du når du leser slutten?"), V("Hva bruker barnet den tredje armen til?", "Å kjenne at bestefar er nær", "Å gjemme godteri|Å låne den bort til en venn", "«Det er nesten som å holde ham i hånda.»")] },
  { t: "Verdens korteste tale", e: "🎤", x: "Sindre skulle holde foredrag om edderkopper. Han hadde øvd foran speilet, foran katten og foran en litt lei storesøster. Han kunne alt om åtte bein og silketråd.\n\nMen da han sto foran klassen, var hodet tomt. Tretti øyne så på ham. Tunga var tørr som sagflis. Klokka på veggen tikket.\n\n«Edderkopper», sa Sindre. «De … har bein.»\n\nNoen fniste. Sindre kjente at det brant bak øynene.\n\nDa kom det noe ned fra taket. Sakte. I en tynn, blank tråd. En liten, brun edderkopp landet midt på papiret hans.\n\nFrida på første rad skrek. To gutter hoppet opp på stolene. Men Sindre bøyde seg fram. «Det er en husedderkopp», sa han. «Dere kan være helt rolige. Hun er mye reddere for oss. Se her! Tråden kommer ut bak på kroppen. Den er sterkere enn en ståltråd som veier like mye.»\n\nDa det ringte ut, hadde han snakket i tjue minutter.\n\n«Var du nervøs?» spurte læreren.\n\n«Ja», sa Sindre. «Men så fikk jeg hjelp av en ekspert.» Han bar papiret forsiktig bort til vinduet og slapp eksperten ut.", sp: [V("Hva var problemet da Sindre skulle begynne?", "Han var så nervøs at han glemte alt", "Han hadde ikke øvd|Han var redd for edderkopper", "Han hadde øvd mye, men «hodet var tomt»."), V("Hva betyr «det brant bak øynene»?", "Han holdt på å gråte", "Han hadde feber|Han hadde fått såpe i øynene", "Det er en vanlig måte å si at tårene er på vei."), V("Hvorfor klarte han å snakke til slutt?", "Han tenkte på edderkoppen, ikke på seg selv", "Klassen gikk ut så han ble alene|Læreren leste for ham", "Da han fikk vise fram noe han kunne, glemte han å være nervøs.", "Hva så Sindre på da han begynte å snakke?"), V("Hvem var **eksperten**?", "Edderkoppen", "Læreren|Storesøsteren", "Han slapp eksperten ut av vinduet. Det var edderkoppen!"), { type: "tall", sp: "Hvor mange var det som så på Sindre?", svar: 15, maks: 3, hint: "Det står hvor mange øyne det var. Hvor mange øyne har hver person?", losning: "Det var tretti øyne, og hver har to. 30 : 2 = **15**." }] },
  { t: "Vaffelkrigen", e: "🧇", x: "Hvert år på sommerfesten solgte familien Lund vafler. Hvert år solgte de alene. Men i år hadde familien Rahman satt opp et bord tvers overfor. På skiltet sto det **Samosa**.\n\n«Det er **vår** plass», hvisket Tiril Lund. Hun skrudde opp prisen på servietter.\n\n«De stirrer på oss», hvisket Bilal Rahman. Han flyttet bordet én meter nærmere.\n\nSå begynte det. Tiril ropte: «Ferske vafler!» Bilal ropte høyere: «Sprø samosa!» Tiril hang opp ballonger. Bilal satte på musikk. Ingen hadde tid til å selge noe, og køen gikk bort til pølsene.\n\nDa kom regnet. Det kom så plutselig at Tirils telt klappet sammen som en paraply. Røre og syltetøy fløt utover.\n\nBilal så på henne. Så løftet han på duken sin. «Kom inn, da!» ropte han.\n\nUnder bordet var det trangt og tørt. Tiril hadde reddet fire vafler. Bilal hadde fem samosaer. De byttet. Så la Bilal en samosa **inni** en vaffel, mest for å tulle. De tok en bit hver. De så på hverandre.\n\nNeste år var det bare ett bord. Køen gikk helt ned til brygga.", sp: [V("Hva var det de to kranglet om, uten å si det?", "Hvem som skulle selge mest", "Hvem som hadde finest navn|Hvem som eide brygga", "De prøvde å overgå hverandre med rop, ballonger og musikk."), V("Hvem tjente på krangelen?", "De som solgte pølser", "Tiril|Bilal", "Det står: «køen gikk bort til pølsene»."), V("Hvorfor sluttet de å krangle?", "Regnet gjorde at de måtte hjelpe hverandre", "Foreldrene kjeftet på begge to samtidig|Det ble mørkt", "Tirils telt falt sammen, og Bilal lot henne komme inn under bordet."), V("Hvorfor var det bare ett bord neste år?", "De solgte mat sammen", "Den ene familien flyttet|Regnet hadde tatt det andre", "Samosaen inni vaffelen var så god at de slo seg sammen.", "Hva skjedde da de smakte?"), RK("Sett det i rekkefølge.", "Bilal setter opp bord|De roper om kapp|Teltet klapper sammen|De bytter mat", "Først kom bordet, så ropingen, så regnet, og så byttet de.")] }
];
const FORTELLING4 = alleT(FORT4, `## Papegøyen som visste det | 🦜 | 1
Tante Berit hadde en papegøye som het Mozart. Den kunne bare tre ting: «god dag», «mer mat» og «det var ikke meg».

En kveld kom tante hjem og fant vinduet åpent og sjokoladekaka borte.

«Hvem har vært her?» spurte hun.

«God dag», sa Mozart.

Tante så på gulvet. Der lå det smuler fra benken til buret. De var helt fram til vannskåla.

«Mozart», sa tante strengt. «Hvem har spist kaka?»

Papegøyen snudde seg mot veggen. «Det var ikke meg», sa den. Den hadde sjokolade på nebbet.
V: Hvor mange ting kunne Mozart si? | tre | én | ti // «God dag», «mer mat» og «det var ikke meg».
V: Hvem spiste kaka? | Mozart | En tyv | Tante Berit // Den hadde sjokolade på nebbet. // Hvem var det spor av smuler bort til?
M: Trykk på det **beste** beviset. | En kveld kom tante hjem og fant vinduet åpent. | Papegøyen snudde seg mot veggen. | *Den hadde sjokolade på nebbet. | «God dag», sa Mozart. // Sjokoladen på nebbet kan ikke bortforklares. // Hva ville en politibetjent ha sett etter?
V: Hvorfor snudde Mozart seg mot veggen? | Den hadde dårlig samvittighet | Den så på et bilde som hang der | Den ville sove // Vi liker ikke å se på noen når vi har gjort noe galt. // Hva gjør du når du har gjort noe dumt?
R: Sett det i rekkefølge. | Tante kommer hjem. | Hun ser smulene. | Hun spør hvem som har spist kaka. | Mozart sier «det var ikke meg». // Følg teksten ovenfra.
## Trommene i tredje etasje | 🥁 | 1.5
I tredje etasje bodde Ada. Ada spilte trommer.

I andre etasje bodde herr Lunde. Han likte stillhet. Hver dag klokka fire banket han i taket med kosten. Dunk, dunk, dunk.

Ada syntes det passet fint til det hun spilte. Hun banket tilbake. Dunk, dunk, dunk.

Herr Lunde ble så sint at han banket enda fortere. Ada fulgte etter. Dunkedunk-dunk, dunkedunk-dunk.

Etter en stund stoppet herr Lunde. Han så på kosten. Foten hans gikk opp og ned.

Dagen etter klokka fire var det helt stille i tredje etasje. Ada satt på trappa og ventet på bussen.

«Hvor blir det av deg?» ropte herr Lunde ut av vinduet. Han hadde kjøpt en ny kost, en med rødt skaft.
V: Hvorfor banket herr Lunde i taket i starten? | Han ville ha stillhet | Han ville spille sammen med Ada | Han vasket // Han likte stillhet.
V: Hva trodde Ada at bankingen var? | noe som passet til musikken | en beskjed om å slutte | en mus // Hun syntes det passet fint, og banket tilbake.
V: Hva betyr det at foten hans «gikk opp og ned»? | Han begynte å like rytmen | Han hadde vondt i foten | Han skulle gå // Foten slo takten av seg selv! // Hva gjør foten din når du hører god musikk?
V: Hvorfor hadde han kjøpt ny kost? | Han ville spille mer | Den gamle var skitten | Han skulle vaske trappa // Nå er kosten blitt et instrument. // Hva bruker herr Lunde kosten til?
S: Hvordan var herr Lunde? | først: sint; ville ha det stille | til slutt: ropte etter Ada; ville spille // Noe forandret seg inni ham underveis. // Hva skjedde med foten hans?
## Ordlista til Amal | 📓 | 2
Da Amal begynte i klassen, kunne hun tolv ord på norsk. Hun hadde dem i en liten, grønn bok.

Hver dag skrev hun ned nye. *Viskelær. Matpakke. Votter.* I friminuttet pekte hun og spurte: «Hva heter den?»

«Det er en kongle», sa Markus. «Og det er en kvist. Og det er … jeg vet ikke hva det heter, jeg.»

De spurte læreren. «Det heter kvae», sa hun. «Det er saften til treet.»

Snart samlet hele klassen på ord. Hanna fant **hybelkanin**, som er støv under senga. Emil fant **døgnflue**. Markus fant på et som ikke finnes, men det kom ikke i boka.

Til jul kunne Amal åtte hundre ord. Men på første side, øverst, hadde hun skrevet ett med stor skrift. Det hadde hun ikke lært av læreren.

*Venn.*
V: Hvor mange ord kunne Amal da hun begynte? | tolv | åtte hundre | ett // Det står i den første setningen.
V: Hva er en **hybelkanin**? | støv under senga | en kanin som bor alene | en liten leilighet // Det står rett etter ordet.
V: Hvordan hjalp Amal klassen? | De lærte nye ord, de også | Hun gjorde leksene for dem | Hun lærte dem å tegne // Markus og de andre fant ord de ikke hadde tenkt på før. // Hva begynte hele klassen med?
V: Hvem hadde lært henne ordet **venn**, tror du? | Barna i klassen | Læreren | Ordboka // Hun hadde ikke lært det av læreren. Hun hadde lært det ved å få venner. // Hvordan lærer man egentlig hva en venn er?
V: Hvorfor sto **venn** øverst med stor skrift? | Det var det viktigste ordet | Det var det første hun lærte | Det var vanskeligst å skrive // Det viktigste skriver vi gjerne størst. // Hva skriver du med store bokstaver?
T: Hva heter saften til treet? | kvae | kvaen // Læreren sier at det heter **kvae**.
## Tidsmaskinen i garasjen | ⏱️ | 3
«Den virker», sa Even og klappet på pappesken. Den var kledd med aluminiumsfolie, og på siden satt en gammel fjernkontroll. «I går reiste jeg fram i tid.»

«Hvor langt?» spurte Mira.

«Ti minutter.»

Mira la armene i kors. «Og hvor lang tid tok det?»

Even telte på fingrene. «Omtrent ti minutter.»

Mira lo ikke. Hun gikk rundt esken to ganger. «Kan den gå bakover?» spurte hun.

«Hvorfor det?»

«Jeg sa noe dumt til Selma i dag», sa Mira. «Jeg vil gjøre det om igjen.»

De krøp inn begge to. Det var trangt og luktet papp. Even trykket på en knapp. De ventet.

Da de kom ut, var alt som før. Men Mira sto en stund og så på fjernkontrollen. «Jeg tror jeg vet hvordan man gjør det», sa hun og løp over gata, bort til huset der Selma bodde.
V: Hva er morsomt med Evens tidsreise? | Alle reiser ti minutter fram på ti minutter | Han kom til vikingtida uten å ha med seg sko | Maskinen eksploderte // Tida går av seg selv! Da trenger man ingen maskin. // Hvor lang tid bruker du på å komme ti minutter fram i tid?
V: Hva ville Mira gjøre om igjen? | Noe hun hadde sagt til Selma | En prøve på skolen som gikk dårlig | En fotballkamp // «Jeg sa noe dumt til Selma i dag.»
V: Hva hadde Mira funnet ut til slutt? | At hun kan si unnskyld i stedet for å reise i tid | At maskinen må ha nye batterier før den virker | At Selma ikke var sint // Man kan ikke gjøre det om, men man kan gjøre det godt igjen. // Hvor løper hun, og hvorfor?
V: Hva var tidsmaskinen laget av? | papp og folie | tre og stein | gull // En pappeske kledd med aluminiumsfolie.
M: Trykk på setningen som viser at Mira tviler. | Hun gikk rundt esken to ganger. | *Mira la armene i kors. | Det var trangt og luktet papp. | De ventet. // Å legge armene i kors er kroppsspråk. // Hva sier det når noen legger armene i kors?
U: Fullfør sammendraget. | Mira ville reise [bakover/framover] i tid for å rette opp noe hun hadde [sagt/knust]. Maskinen virket [ikke/fint], men den ga henne en [idé/gave]. // Da skjønte hun hva hun kunne gjøre.
## Mannen på buss 17 | 🚌 | 3.5
Hver morgen satt det en mann på buss 17 med en tom plass ved siden av seg. På plassen lå det en bukett med blomster. Hver morgen var det en ny bukett.

«Han må være veldig forelsket», hvisket Linnea til Oskar.

«Kanskje han selger dem», sa Oskar.

En torsdag var bussen helt full. Linnea måtte spørre: «Er det ledig her?»

Mannen løftet buketten og la den i fanget. «Vær så god», sa han.

De kjørte en stund. Så klarte hun ikke å la være. «Hvem er blomstene til?»

«I dag er de til fru Aas på rom 12», sa mannen. «I går var de til en som heter Bjarne. Jeg jobbet i blomsterbutikk i førti år. Nå har jeg hage. Og så har jeg funnet ut at det er noen på sykehjemmet som aldri får besøk.»

Linnea så ut av vinduet lenge. Neste stopp var skolen.

«Hva slags blomster liker Bjarne?» spurte hun da hun reiste seg.

Dagen etter var det to buketter på buss 17. Den ene var litt skjev og bundet sammen med et skolisser.
V: Hvem trodde Linnea at blomstene var til? | en kjæreste | en på sykehjemmet | en lærer // «Han må være veldig forelsket.»
V: Hvem var de egentlig til? | folk som aldri får besøk | en blomsterbutikk i nabogata | sjåføren // Han tok dem med til sykehjemmet.
V: Hvem hadde laget den skjeve buketten? | Linnea | Mannen | Fru Aas // Hun spurte hva Bjarne liker, og dagen etter var det to buketter. // Hvem hadde ikke jobbet i blomsterbutikk?
V: Hvorfor så Linnea «ut av vinduet lenge»? | Hun tenkte på det hun hadde hørt | Hun kjedet seg | Hun så etter om Oskar kom gående // Når noen blir stille, er det ofte fordi de tenker. // Hva hadde hun nettopp fått vite?
V: Hvilken tittel passer også? | Den tomme plassen | Bussen som brøt sammen | Bjarne reiser hjem // Fortellingen begynner med en tom plass, og til slutt er den fylt med en bukett til. // Hva var det ved siden av mannen i starten?
R: Sett det i rekkefølge. | Linnea og Oskar gjetter hvem blomstene er til. | Linnea setter seg ved siden av mannen. | Hun får vite om sykehjemmet. | Hun lager en bukett selv. // Først gjetter hun, så spør hun, og så gjør hun noe.
## Den siste sommerdagen | 🌅 | 4
Hytta skulle selges. Det sa ingen høyt, men det sto pappesker i alle rom.

Sigurd gikk ned til brygga. Bestefar satt der med beina i vannet, slik han hadde gjort hver kveld så lenge Sigurd kunne huske.

«Er du lei deg?» spurte Sigurd.

«Se på den tauenden», sa bestefar og pekte. «Den bandt jeg fast i 1974.»

Sigurd så på tauet. Det var grått og hardt som en grein. «Vil du ha den med?»

Bestefar ristet på hodet. «Den hører til her.»

De satt en stund. En ærfugl gled forbi med fem unger på rekke. Vannet ble oransje, så rosa, så grått.

«Hva skal vi gjøre neste sommer?» spurte Sigurd.

Bestefar svarte ikke med en gang. Så la han noe i hånda til Sigurd. Det var en kveil med helt nytt tau.

«Tja», sa han. «Det finnes jo andre brygger.»
V: Hvordan vet vi at de skal flytte ut? | Det står pappesker i alle rom | Bestefar roper det | Det henger et skilt på døra // «Det sa ingen høyt.» Eskene røper det. // Hva bruker vi pappesker til?
V: Svarer bestefar på om han er lei seg? | Nei, han snakker om tauet i stedet | Ja, han sier at han gråter hver kveld | Ja, han sier at han er glad // Han sier det uten å si det: Han har vært der siden 1974. // Hva peker han på når Sigurd spør?
V: Hva betyr det nye tauet? | At de kan finne et nytt sted sammen | At de skal reparere brygga | At Sigurd skal på fisketur i kveld // Med tauet kan de feste noe nytt. «Det finnes jo andre brygger.» // Hva kan man gjøre med tau på en ny brygge?
V: Når på døgnet er det? | om kvelden | om morgenen | midt på dagen // Vannet blir oransje, rosa og grått når sola går ned. // Hva skjer med fargen på vannet?
M: Trykk på setningen som viser at det er **lenge** siden bestefar kom dit første gang. | De satt en stund. | *«Den bandt jeg fast i 1974.» | «Det finnes jo andre brygger.» | Hytta skulle selges. // Årstallet forteller hvor lenge han har vært der.
V: Hva er stemningen i teksten? | vemodig, men med litt håp | morsom og vill | nifs // Vemodig er når noe er trist og fint på én gang. // Hvordan er det når noe fint tar slutt?
## Nabolyset | 💡 | 4.5
Fra rommet sitt kunne Jonas se rett inn på et kjøkkenvindu på den andre siden av bakgården. Der tente noen lyset klokka halv sju hver morgen, og igjen når det ble mørkt. Klokka halv elleve om kvelden ble det slukket.

Han visste ikke hvem det var. Men når Jonas ikke fikk sove, så han etter lyset, og hvis det var på, var det som om noen passet på.

En kveld i november ble det ikke tent.

Jonas ventet. Han pusset tennene og så etter. Han la seg og sto opp igjen. Klokka åtte. Klokka ni.

«Mamma», sa han. «Det er mørkt.»

«Det er november», sa mamma.

«Nei. *Der*.»

Mamma så på ham, og så så hun på vinduet. Så tok hun på seg skoene.

Den gamle damen i oppgang C hadde falt på badet. Det gikk bra med henne. «Men hvordan kunne dere vite det?» spurte hun da ambulansen kom.

To uker senere, klokka halv sju en morgen, ble lyset tent igjen. Jonas satt i vinduet. Og så skjedde det noe nytt. Lyset ble slukket. Tent. Slukket. Tent.

Jonas gikk bort til bryteren sin.
V: Hvorfor likte Jonas lyset? | Det føltes som om noen passet på | Det lyste opp rommet hans, så han kunne lese | Det hadde en fin farge // «… det var som om noen passet på.»
V: Hvordan skjønte Jonas at noe var galt? | Lyset ble ikke tent slik det pleide | Han hørte noen rope om hjelp | Damen ringte // Hver dag var det tent. Da ble mørket et tegn. // Hva pleide å skje hver dag?
V: Hva betyr «Nei. Der»? | At det ikke er mørket ute han mener, men vinduet | At mamma skal gå ut og se etter stjernene selv | At han ser en stjerne // Mamma tror han snakker om årstiden. // Hva tror mamma at han snakker om?
V: Hvorfor blinket damen med lyset? | For å takke Jonas | Lampa var ødelagt | For å spare strøm // Nå vet hun hvem som så etter henne. // Hva hadde Jonas gjort for henne?
V: Hva gjør Jonas etter den siste setningen, tror du? | Blinker tilbake | Legger seg | Ringer til ambulansen // Han går bort til lysbryteren sin! // Hva kan man gjøre med en lysbryter?
V: Hva er det egentlig fortellingen handler om? | At vi kan bety noe for hverandre uten å vite det | At det er farlig å slukke lyset når noen er ute | At november er mørk // Damen passet på Jonas uten å vite det, og så passet han på henne. // Hvem passet på hvem, først og sist?
## Regnskapet | 🧮 | 5
Isak skrev alt ned. I den blå boka sto det hva han hadde gjort for andre. *Lånte Mats en blyant. Bar posene til mor. Lot Sana få den siste vaffelen.* I den røde sto det hva andre hadde gjort for ham.

Den blå boka var tykk. Den røde var tynn.

«De skylder meg masse», sa han til farmor og la bøkene på bordet.

Farmor satte på seg brillene. Hun bladde lenge i den blå. Hun bladde kort i den røde.

«Hvem lærte deg å skrive?» spurte hun.

«Det var mor», sa Isak.

«Det står ikke her.» Farmor pekte. «Hvem heiet på deg da du lærte å sykle?»

«Mats», sa Isak, litt lavere.

«Og hvem sto over deg da du hadde feber, og la kalde kluter på panna di hele natta?»

Isak så ned i den røde boka. Det var ganske mange tomme sider i den.

«Kan jeg få låne en blyant?» spurte han.

«Selvfølgelig», sa farmor. «Men den må du ikke skrive opp.»
S: Hva står i hvilken bok? | den blå: det Isak gjør for andre; bar posene til mor | den røde: det andre gjør for Isak // Det står i den første delen.
V: Hvorfor er den røde boka så tynn? | Isak har ikke lagt merke til alt han får | Ingen gjør noen gang noe for ham | Han har mistet sidene // Farmor minner ham på mye som ikke står der. // Hva spør farmor om?
V: Hva mener farmor med «Det står ikke her»? | At han har glemt å skrive det opp | At hun ikke ser godt uten briller | At mor ikke kan skrive // Hun vil at han skal oppdage det selv. // Hvorfor sier hun det i stedet for å kjefte?
V: Hvorfor sa Isak «Mats» litt lavere? | Han begynte å skamme seg litt | Han var redd for å vekke noen | Han hadde glemt navnet // Stemmen røper hva han føler. // Hva begynner Isak å forstå?
V: Hva skal han nok bruke blyanten til? | Å skrive mer i den røde boka | Å tegne farmor | Å skrive en regning til Mats // Det var mange tomme sider i den røde boka. // Hva så han rett før han spurte?
V: Hvorfor skal han ikke skrive opp blyanten? | Det vi gjør for hverandre, trenger ikke telles | Blyanten er ikke farmors | Den er for liten // Det er det fortellingen vil si. // Hva synes farmor om å telle alt?
## Heisen som gikk sidelengs
U: Fullfør. | Heisen i fortellingen er uvanlig fordi den går [sidelengs/opp ned/baklengs i tid]. // Tittelen røper det.
`);
ferdighet({
  id: "l4-fortelling", fag: "lesing", trinn: 4, kap: "Fortellinger", navn: "Lengre fortellinger", ikon: "📖", om: "Les om en heis som gikk sidelengs, og jenta som tente fyret.", lang: true,
  forklar: () => [
    { t: "Lange tekster leser du best i **biter**. Stopp etter hvert avsnitt og spør: Hva skjedde nå?", f: F.svg(300, 130, [0, 1, 2].map(i => A.inn(`<rect x="20" y="${6 + i * 42}" width="170" height="32" rx="8" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><path d="M32 ${16 + i * 42}h140M32 ${27 + i * 42}h100" stroke="${FARGE[FREK[i]]}" stroke-width="4" stroke-linecap="round"/><text x="230" y="${32 + i * 42}" font-size="28" text-anchor="middle">🤔</text>`, .2 + i * .6)).join("")) },
    { t: "Noen svar står **i teksten**. Andre står **mellom linjene**. Da må du bruke spor.", f: kort([["👀", "står der"], ["🕵️", "spor"], ["🧠", "tenk selv"]], { s: 21 }) },
    { t: "Eksempel: «Bra forsøk!» ropte Ingrid, men hun **så ned i gresset**. Da skjønner du at hun ikke helt mente det.", f: side(["«Bra forsøk!» ropte Ingrid,", ["men hun så ned i gresset."]], { d: .9 }) },
    { t: "Legg merke til **sammenligninger**. «Vinden ulte som en flokk ulver.» Det er ingen ulver der, men du **hører** vinden.", f: kort([["🌬️", "vind"], "=", ["🐺", "uling"]]) },
    { t: "Slutten er ofte viktigst. Spør: Hvem har **forandret seg**, og hvorfor?", f: snakk([["😨", "Ikke sett meg i mål!"], ["😎", "Kan jeg stå i mål?"]]) }
  ],
  oppgave: (n, r) => lesG(FORTELLING4, n, r)
});

const FAB4 = [
  { t: "Skilpadda som sa ja", e: "🐢", x: "Skilpadda var så snill at hun aldri sa nei. «Kan du passe egget mitt?» spurte trosten. «Ja», sa skilpadda. «Kan du bære nøttene mine?» spurte ekornet. «Ja da.» Snart hadde hun et egg, elleve nøtter, en paraply og tre sovende mus på ryggen.\n\nSå begynte det å regne. Skilpadda ville trekke seg inn i skallet, men det var fullt av andres ting.\n\n«Nei», sa hun prøvende. Det var et rart ord. Hun sa det en gang til, litt høyere. «NEI. Nå må dere hente tingene deres.»\n\nDyrene kom. Ingen var sinte. «Du kunne jo bare ha sagt fra», sa ekornet.", m: "Det er lov å si nei", mf: "Man skal aldri hjelpe andre|Skilpadder er late", sp: [V("Hvorfor fikk ikke skilpadda plass i skallet?", "Det var fullt av andres ting", "Hun hadde vokst seg altfor stor|Musene hadde låst det", "Hun hadde sagt ja til å passe på alt mulig."), V("Hvordan reagerte de andre dyrene?", "De var ikke sinte", "De ble rasende|De begynte å gråte", "Det står: «Ingen var sinte.»")] },
  { t: "Påfuglen og gjerdesmetten", e: "🦚", x: "Påfuglen bredte ut halen. «Se på meg!» sa han. «Jeg har hundre øyne av gull og blått. Du, lille gjerdesmett, er brun som jord.»\n\n«Det stemmer», sa gjerdesmetten og fortsatte å plukke lus av et blad.\n\nDa kom reven. Gjerdesmetten satt helt stille. Hun så ut som en liten jordklump, og reven gikk rett forbi. Men påfuglen lyste som en lykt. Han måtte løpe for livet, og reven satt igjen med munnen full av halefjær.\n\nOm kvelden kom påfuglen haltende hjem. «Lille venn», sa han, «hvor kan man få kjøpt brunt?»", m: "Det som ser best ut, er ikke alltid best", mf: "Den som løper, taper|Alle bør ha lang hale", sp: [V("Hvorfor fant ikke reven gjerdesmetten?", "Hun lignet på jorda rundt seg", "Hun fløy bort|Hun gjemte seg bak påfuglen", "Hun satt stille og så ut som en jordklump."), V("Hva mente påfuglen med at han ville kjøpe brunt?", "Han ville heller være godt gjemt enn vakker", "Han skulle male huset sitt brunt til vinteren|Han ville gi en gave", "Nå forsto han at det kan være lurt å ikke synes.")] },
  { t: "Kråka og de to nøttene", e: "🐦‍⬛", x: "Kråka hadde en nøtt i nebbet. Da fikk hun øye på en til, som lå og blinket på en stein.\n\n«To er bedre enn én», tenkte kråka. Hun åpnet nebbet for å ta den også. Plopp! Den første nøtta falt i elva.\n\n«Pytt», sa kråka og hoppet bort til steinen. Men det som blinket, var ingen nøtt. Det var en knapp.\n\nNå satt hun der uten mat. På en grein satt en meis og spiste på et lite frø. «God middag?» spurte kråka.\n\n«Liten», sa meisen. «Men den er i magen.»", m: "Er du for grådig, kan du miste det du har", mf: "Knapper er bedre enn mat|Man bør alltid ha to av alt", sp: [V("Hvorfor mistet kråka nøtta?", "Hun åpnet nebbet for å ta en til", "Meisen stjal den mens hun sov|Det blåste", "Hun kunne ikke holde på den ene og ta den andre samtidig."), V("Hva var det som blinket?", "En knapp", "En nøtt|Et frø", "Det var ikke mat i det hele tatt.")] },
  { t: "Bjørnen som visste alt", e: "🐻", x: "Bjørnen var størst i skogen, og derfor trodde han at han visste mest. «Isen er trygg», sa han en dag i mars og pekte på vannet.\n\n«Vent», sa ei lita mus. «Jeg bor her ved kanten. Jeg hører at isen synger om natta. Det betyr at den er tynn.»\n\n«Hva vet vel ei mus om is?» lo bjørnen og gikk utpå.\n\nKnak.\n\nDyrene måtte bruke resten av dagen på å dra ham opp. Bjørnen satt i flere timer og skalv under et teppe. «Du», sa han til slutt til musa. «Hva mer er det isen synger?»", m: "Hør på dem som har greie på det, selv om de er små", mf: "Store dyr kan ikke gå på is|Man skal ikke stole på mus", sp: [V("Hvordan visste musa at isen var tynn?", "Hun hørte lydene i isen", "Hun hadde gått på den|Hun leste det på et skilt", "Hun bodde ved kanten og hørte isen «synge»."), V("Hva hadde bjørnen lært til slutt?", "Å spørre og lytte", "Å svømme|Å synge", "Nå vil han vite hva mer musa kan fortelle.")] },
  { t: "Mauren og den store steinen", e: "🐜", x: "En stein hadde rullet ned på stien til maurtua. Mauren Tilla dyttet. Steinen sto stille. Hun dyttet til hun ble svimmel. «Jeg klarer det selv», pustet hun, da de andre spurte om de skulle hjelpe.\n\nDa kvelden kom, satt Tilla og gråt. En gammel maur slo seg ned ved siden av. «Vet du hvor sterk du er?» spurte han. «Du kan løfte mye mer enn du veier selv.»\n\n«Men ikke steinen», snufset Tilla.\n\n«Nei. For du har glemt å bruke **alle** kreftene dine», sa han. «De andre er også dine krefter.»\n\nNeste morgen dyttet tusen maur. Steinen trillet av sted som en ert.", m: "Sammen klarer vi mer", mf: "Den som gråter, får viljen sin|Steiner er lette", sp: [V("Hva sa Tilla da de andre tilbød hjelp?", "At hun klarte det selv", "Ja takk|At de var for små", "Det står i det første avsnittet."), V("Hva mente den gamle mauren med «alle kreftene dine»?", "At hun kunne be om hjelp", "At hun måtte trene mer|At hun ikke var sterk nok", "Han sier: «De andre er også dine krefter.»")] },
  { t: "Reven som sa i morgen", e: "🦊", x: "Reven lånte ti blåbær av haren. «Du får dem igjen i morgen», lovte han. Neste dag sa han: «I morgen.» Slik gikk det hele uka.\n\nSå lånte han kongler av ekornet og fisk av oteren. «I morgen», sa han til dem også.\n\nSå kom vinteren. Reven var sulten og banket på hos haren. «Kan jeg få låne en gulrot?»\n\n«Ja visst», sa haren vennlig. «Den skal du få.»\n\nReven rakte fram poten.\n\n«I morgen», sa haren og lukket døra.", m: "Holder du ikke det du lover, slutter folk å stole på deg", mf: "Man skal aldri låne bort noe|Harer har ikke gulrøtter", sp: [V("Hva gjorde reven galt?", "Han ga aldri noe tilbake", "Han stjal mat fra dem om natta|Han spiste for lite", "Han sa alltid «i morgen», men den dagen kom aldri."), V("Hvorfor svarte haren «i morgen»?", "Han ga reven det samme svaret som han selv hadde fått", "Han måtte handle først|Han hadde glemt hvor gulroten lå", "Haren brukte revens egne ord mot ham.")] },
  { t: "Musa og løvetannen", e: "🌼", x: "Musa plantet et løvetannfrø. Etter fem minutter gravde hun det opp for å se om det vokste. Det gjorde det ikke. Hun plantet det igjen.\n\nEtter fem minutter gravde hun det opp på nytt. Slik holdt hun på til hun var svart på nesa.\n\n«Frøet er ødelagt!» klagde hun til meitemarken.\n\n«Frøet er helt fint», sa meitemarken. «Men det blir jo aldri ferdig med å våkne når du vekker det hele tida.»\n\nMusa satte seg på potene sine. Det var fryktelig vanskelig. Hun talte skyer. Hun talte sauer. Hun sovnet.\n\nEn morgen kilte det henne under haka. Der sto det en grønn spire.", m: "Gode ting trenger tid", mf: "Man bør vekke frø ofte|Meitemark er dårlige hjelpere", sp: [V("Hvorfor vokste ikke frøet i begynnelsen?", "Musa gravde det opp hele tida", "Det var ødelagt da hun fikk det|Det var for varmt", "Meitemarken forklarer det: Hun vekket det hele tida."), V("Hvorfor satte musa seg på potene sine?", "For å la være å grave", "For å bli varm|For å skjule at de var skitne", "Da kunne hun ikke bruke dem til å grave.")] },
  { t: "Løven som ikke turte", e: "🦁", x: "Hver natt var det en skummel lyd bak åsen. «Hu-hu-huuu!» Dyrene samlet seg hos løven. «Gå og se hva det er, du som er så modig!» sa de.\n\nLøven ble varm i ansiktet. «Jeg … er redd for mørket», sa han lavt.\n\nDet ble helt stille. Så sa sebraen: «Jeg også.» «Og jeg», sa nesehornet. «Jeg har aldri turt å si det», sa elefanten.\n\nDa tok de hverandre i halene og gikk sammen, alle fire. Bak åsen satt en liten ugleunge som hadde mistet mora si. «Hu-hu», gråt den.\n\nDe satt hos den til mora kom. Og ingen av dem husket å være redde.", m: "Det er modig å si at man er redd", mf: "Løver er ikke redde for noe|Man skal ikke gå ut om natta", sp: [V("Hva var den skumle lyden?", "En ugleunge som gråt", "En ulv|Vinden", "Ungen hadde mistet mora si."), V("Hva skjedde da løven sa at han var redd?", "De andre torde å si det samme", "De lo av ham og ville ha ny konge|De gikk hver til sitt", "Sebraen, nesehornet og elefanten sa at de også var redde.")] }
];
const FABEL4 = alleT(FAB4.map(f => ({ ...f, sp: [...f.sp, V("Hva er **moralen** i fabelen?", f.m, f.mf, `«${f.m}.» Det passer til det som skjedde, og det gjelder også for mennesker.`, "Hva gikk galt, og hva kan vi lære av det?")] })), `## Geita og speilet | 🐐 | 1
Geita fant et speil i skogen. Hun så rett på en annen geit.

«Flytt deg!» sa geita. Den andre geita bare glante.

Da stanget geita til. Speilet gikk i hundre biter, og nå sto det hundre sinte geiter og så på henne.

«Vær heller blid», sa skjæra fra greina.

Geita prøvde et lite smil. Og hundre geiter smilte tilbake.
V: Hvem var den andre geita? | henne selv i speilet | søsteren hennes | skjæra // Det var hennes eget speilbilde. // Hva ser du når du ser i et speil?
V: Hva skjedde da hun stanget? | Speilet knuste | Skjæra falt ned | Den andre geita løp // Speilet gikk i hundre biter.
V: Hva er **moralen**? | Slik du møter andre, møter de ofte deg | Man skal ikke stole på speil | Geiter kan ikke smile til hverandre // Var hun sint, så hun sinne. Smilte hun, fikk hun smil igjen. // Hva fikk hun igjen da hun smilte?
R: Sett det i rekkefølge. | Geita blir sint. | Hun stanger til. | Speilet går i biter. | Hun smiler. // Først ble det verre, og så ble det bedre.
## Haren som rettet på alle | 🐇 | 2
Haren kunne alt. Når pinnsvinet sa «god kveld», sa haren: «Klokka er bare fem. Det heter god ettermiddag.» Når revungen telte til tjue, ropte haren: «Du hoppet over fjorten!»

En dag falt haren i en grøft.

«Hjelp! Dra meg opp!» ropte han.

Pinnsvinet kikket over kanten. «Det heter vel: Vær så snill, kan du hjelpe meg opp?» sa det.

Revungen kikket også. «Vi kommer om tjue sekunder», sa han. «Én. To. Tre …»

Haren lå der nede og hørte på tellingen. Og da revungen hoppet over fjorten, sa ikke haren et ord.
V: Hva gjorde haren hele tiden? | rettet på de andre | hjalp de andre | sov // Han rettet på både hilsener og telling.
V: Hvorfor sa ikke haren noe da revungen hoppet over fjorten? | Han hadde lært at det ikke alltid er lurt å rette på andre | Han hørte det ikke, for han var for langt unna | Han hadde glemt tallene // Dessuten gikk det fortere når tallet manglet! // Hva hadde skjedd i grøfta?
V: Hva er **moralen**? | Det er ikke alltid viktigst å ha rett | Man må lære å telle før man kan hoppe | Grøfter er dype // Haren hadde rett, men han mistet venner på det. // Hva er viktigere enn å ha rett når du trenger hjelp?
P: Hvem sier hva? | haren = «Du hoppet over fjorten!» | pinnsvinet = «Det heter vel: Vær så snill» | revungen = «Vi kommer om tjue sekunder» // Se på hvem som snakker.
## Edderkoppen og vinden | 🕸️ | 2.5
Hver morgen spant edderkoppen et nett mellom to gjerdestolper. Hver kveld blåste vinden det i stykker.

«Hvorfor gidder du?» spurte flua, som selvfølgelig håpet at hun skulle slutte.

«I går holdt det til klokka fire», sa edderkoppen. «I dag holdt det til klokka seks.»

Hun flyttet en tråd litt til høyre. Hun lot det være et hull der vinden var sterkest.

Etter tretti dager kom vinden for å blåse. Den blåste gjennom nettet, rundt nettet og over nettet. Nettet sang litt. Men det hang.
V: Hva gjorde edderkoppen hver dag? | Lagde nettet litt bedre | Lagde nettet helt likt | Flyttet til et nytt sted // Hun flyttet en tråd og lot det være et hull der vinden var sterkest. // Hvordan ble nettet dag for dag?
V: Hvorfor ville flua at hun skulle slutte? | Fluer blir fanget i nettet | Flua likte vinden | Flua ville lage nettet selv // «… som selvfølgelig håpet at hun skulle slutte.» // Hva bruker edderkoppen nettet til?
V: Hva er **moralen**? | Prøv igjen, og gjør det litt bedre hver gang | Vinden vinner alltid | Man bør gjøre alt på samme måte hver eneste dag // Hun lærte av hvert nett som gikk i stykker. // Hvorfor holdt nettet til slutt?
V: Hvor lang tid tok det? | tretti dager | én dag | et år // «Etter tretti dager …»
## Ekornet som solgte vinter | 🐿️ | 3
Ekornet satte opp et skilt: *Billig vinter til salgs!*

«Hva får jeg?» spurte grevlingen.

«Stille», sa ekornet. «Hvite trær. Stjerner midt på ettermiddagen. Du betaler bare tjue nøtter.»

Det hørtes vakkert ut. Grevlingen betalte. Musa betalte. Selv elgen betalte, enda han måtte lete lenge etter nøtter.

I november begynte det å snø. «Leveransen er kommet», sa ekornet og krøp ned i et hi fullt av nøtter.

Grevlingen så seg rundt. Det var stille. Det var hvite trær. Alt var akkurat slik ekornet hadde sagt.

«Men dette», sa musa langsomt, «hadde vi vel fått uansett?»
V: Hva solgte ekornet? | noe som kom av seg selv | nøtter | varme klær // Vinteren kommer hvert år, helt gratis. // Hva koster det å få vinter?
V: Løy ekornet? | Nei, men det lurte dem likevel | Ja, det kom ingen vinter det året | Nei, og alle var fornøyd // Alt ekornet sa, var sant. Men det sa **ikke** at det var gratis. // Hva glemte ekornet å fortelle?
V: Hva er **moralen**? | Tenk deg om før du betaler for noe | Vinteren er vakker | Man bør spare på nøttene sine til sommeren // Dyrene hørte bare på de fine ordene. // Hva burde de ha spurt om?
M: Trykk på setningen der noen **skjønner** at de er lurt. | Grevlingen betalte. | Det hørtes vakkert ut. | *«Men dette hadde vi vel fått uansett?» | I november begynte det å snø. // Det er musa som skjønner det først.
V: Hva ligner skiltet til ekornet på? | en reklame | en værmelding | et dikt // Det får noe vanlig til å høres spesielt ut. // Hvor ser du ofte ord som «billig» og «til salgs»?
## Elgen som ville være lett | 🦌 | 4
Elgen så på sommerfuglen. «Alle liker deg», sa han. «Du er så lett. Når jeg kommer, blir det bare stille.»

Så begynte elgen å øve. Han gikk på tærne. Han sov stående, så ikke mosen skulle bli flat. Han holdt pusten når han gikk forbi blomster. Etter en måned var han så sliten at han måtte støtte seg til et tre.

Da kom snøen, tidlig og tung. Den la seg en meter dyp over hele skogen. Rådyrene ble stående fast. Haren sank ned til ørene.

«Hvor er elgen?» ropte de. «Hvem skal nå brøyte vei for oss?»

Elgen hørte det. Han spiste en hel bjørk, og så en til. Så satte han seg i bevegelse, tung som han var, rett gjennom snøen. Og bak ham, på en lang rekke, gikk hele skogen.
V: Hvorfor ble det «stille» når elgen kom? | De andre så opp til ham, men han forsto det ikke | De var sinte på ham fordi han var så stor | De sov // Senere roper de etter ham. Da skjønner vi at de trengte ham hele tiden. // Hvordan snakker dyrene om elgen når snøen kommer?
V: Hva skjedde da elgen prøvde å bli lett? | Han ble svak og sliten | Han lærte å fly | Han fikk flere venner // «… så sliten at han måtte støtte seg til et tre.»
V: Hva kunne elgen som ingen andre kunne? | brøyte vei i dyp snø | spise blomster og blader | gå på tærne // Han var tung og sterk nok til å lage vei.
V: Hva er **moralen**? | Det du er misfornøyd med, kan være det beste ved deg | Man må spise mye bjørk for å bli stor og sterk | Sommerfugler er bedre enn elger // Det var nettopp tyngden som reddet dem. // Hva var det de andre trengte?
R: Sett det i rekkefølge. | Elgen vil bli som sommerfuglen. | Elgen blir svak. | Snøen kommer. | Dyrene roper etter elgen. | Elgen brøyter vei. // Snøen er vendepunktet i fabelen.
## Ravnen og den låste sola | 🐦‍⬛ | 5
Ravnen fant sola en morgen før de andre var våkne. Den lå i vannkanten og var enda liten. Han tok den i nebbet, fløy hjem og låste den inn i en kiste.

«Hvor er sola?» spurte alle.

«Jeg tar vare på den», sa ravnen. «Så den ikke blir slitt.»

De kunne få se den gjennom nøkkelhullet, én og én, hvis de spurte pent. Ravnen hadde aldri hatt så mange venner. Det sto kø hele dagen.

Men blomstene visnet. Fuglene sluttet å synge, for de visste ikke når det var morgen. Og en dag kom det ingen i køen, for ingen fant fram i mørket.

Ravnen satt alene med kista. Det var varmt i den. Det var mørkt i ham selv.

Da han åpnet lokket, brant sola seg så svart i fjærene hans at de aldri ble hvite igjen. Men han så ansiktene til de andre, alle på én gang. Det hadde han ikke gjort før.
V: Hvorfor låste ravnen inn sola, egentlig? | Han ville at de andre skulle trenge ham | Han var redd for at den skulle bli slitt | Han likte ikke lys // Han sier noe annet, men køen gjorde ham glad. // Hva fikk ravnen som han ikke hadde hatt før?
V: Hva skjedde med de andre? | De mistet veien, sangen og blomstene | De fikk en ny sol | De ble venner med kista // Uten sola gikk det galt for alle.
V: Hva mener forfatteren med «Det var mørkt i ham selv»? | At ravnen var ensom og angret | At ravnen er svart både utenpå og inni | At han hadde lukkede øyne // Lyset lå i kista, men det hjalp ham ikke. // Hvem var sammen med ravnen da køen tok slutt?
V: Hva prøver fabelen også å forklare? | hvorfor ravnen er svart | hvorfor sola er rund | hvorfor kister har lokk // Gamle fortellinger forklarer ofte hvorfor ting er som de er. // Hva skjedde med fjærene?
V: Hva er **moralen**? | Det beste blir bedre når vi deler det | Man må låse inn det man er mest glad i | Lyset er farlig // Først da han slapp sola fri, så han alle på én gang. // Når var det ravnen så ansiktene til de andre?
`);
ferdighet({
  id: "l4-fabel", fag: "lesing", trinn: 4, kap: "Fortellinger", navn: "Fabler", ikon: "🦊", om: "Korte fortellinger om dyr som egentlig handler om oss mennesker.",
  forklar: () => [
    { t: "En **fabel** er en kort fortelling der **dyr snakker** og tenker som mennesker.", f: snakk([["🐢", "Jeg klarer aldri å si nei."], ["🐿️", "Du kunne jo bare sagt fra!"]]) },
    { t: "Dyrene har ofte **én** tydelig egenskap. Reven er lur, påfuglen skryter, og mauren jobber hardt.", f: kort([["🦊", "lur"], ["🦚", "skryter"], ["🐜", "flittig"]], { s: 22 }) },
    { t: "Fabelen vil lære oss noe. Det kaller vi **moralen**.", f: kort([["🐾", "fabel"], "→", ["💡", [["moral", "rod"]]]]) },
    { t: "Slik finner du moralen: Hva gjorde dyret galt? Hvordan gikk det? Hva bør **vi** gjøre i stedet?", f: F.brikker(["Hva var galt?"], { s: 22 }) + F.brikker(["Hvordan gikk det?"], { s: 22, farger: ["bla"] }) + F.brikker(["Hva lærer vi?"], { s: 22, farger: ["gronn"] }) },
    { t: "Pass på: Moralen handler ikke om dyret. «Kråker bør ikke spise nøtter» er feil. «Ikke vær for **grådig**» passer for alle.", f: side(["✗ Kråker bør ikke spise nøtter.", ["✓ Ikke vær for grådig."]]) }
  ],
  oppgave: (n, r) => lesG(FABEL4, n, r)
});

// egenskap | tekst som viser den | to egenskaper som ikke passer
const PERS4 = linjer(`modig|Alle lo av den nye gutten. Nora gikk rett bort, stilte seg ved siden av ham og sa: «Nå er det nok!»|feig|lat
raus|Det var bare én bolle igjen. Omar delte den i fem og tok den minste biten selv.|gjerrig|frekk
sjenert|Da læreren sa navnet hennes, ble Emilie rød i ansiktet og så ned i pulten.|skrytete|sint
nysgjerrig|Sigve kikket under steinen, bak steinen og til slutt inni hulla ved siden av steinen.|trøtt|gjerrig
tålmodig|Lillesøster knyttet skoene. Det tok elleve minutter. Selma smilte og ventet.|hissig|redd
hissig|Brikken falt. Jonas slo i bordet så hele spillet spratt, og smelte igjen døra.|rolig|sjenert
glemsom|Tante Rut lette etter brillene i en halv time. De satt på nesa hennes.|nøyaktig|streng
hjelpsom|Før bestemor fikk reist seg, hadde Amina båret inn alle posene.|egoistisk|glemsom
ærlig|Ingen hadde sett det. Likevel gikk Leo til naboen og sa: «Det var jeg som knuste ruta.»|falsk|lat
skrytete|«Jeg er best i alt», sa Kevin. «Egentlig burde jeg ha en statue.»|beskjeden|redd
lat|Katten måtte mates. Didrik ropte på mamma fra sofaen. Matskåla sto en halv meter unna.|flittig|modig
sta|«Nei», sa Ylva. Regnet hølja ned. «Jeg trenger **ikke** jakke», sa hun, mens vannet rant ned i skoene.|føyelig|raus
høflig|Matti holdt døra åpen for tre fremmede, sa «vær så god» og ventet på tur.|frekk|glemsom
omsorgsfull|Fuglungen skalv. Hanna varmet den mellom hendene og våket over den hele natta.|kald|skrytete
sjalu|Alle ville se på den nye babyen. Mathilde satte seg mellom dem og sa høyt: «Jeg kan også gråte!»|tålmodig|modig
kreativ|Iver fant en ødelagt paraply, to skruer og en sokk. Etter en time var det blitt en flaggermus.|kjedelig|sint
forsiktig|Johanne stakk først én tå i vannet. Så gikk hun ut igjen og leste skiltet en gang til.|vågal|frekk
vågal|Mens de andre så på hvor høyt det var, hadde Kasper alt hoppet.|forsiktig|sjenert
rettferdig|«Alle skal få like lang tid», sa Zofia og stilte klokka før de begynte.|urettferdig|lat
pålitelig|«Jeg kommer klokka sju», sa Ibrahim. Ett minutt på sju ringte det på døra. Slik var det alltid.|upålitelig|sjalu
flittig|Mens de andre badet, øvde Synne på gangetabellen. Da de kom tilbake, holdt hun fortsatt på.|lat|glemsom
optimistisk|Båten lakk, og det regnet. «Så fint!» sa onkel. «Da får vi både badet og dusjet!»|pessimistisk|sjalu
pessimistisk|«Det blir sikkert regn», sa Ulrik og så opp på den helt blå himmelen.|optimistisk|vågal
egoistisk|Det var én drikkeflaske igjen på turen. Vetle drakk den opp og sa ingenting til de andre.|raus|sjenert
hovmodig|«Jeg snakker ikke med vanlige folk», sa kongen til kokken som hadde laget maten hans.|ydmyk|hjelpsom
lur|Alle lette etter nøkkelen. Mina spurte heller: «Hvem brukte den sist?»|dum|hissig`);
const PGR4 = {}; Object.entries({ a: "raus|hjelpsom|høflig|omsorgsfull|rettferdig|tålmodig|pålitelig|flittig", m: "modig|vågal", c: "sjenert|forsiktig|pessimistisk", d: "hissig|skrytete|lat|sta|sjalu|egoistisk|hovmodig", e: "glemsom", f: "kreativ|lur|nysgjerrig", o: "optimistisk" }).forEach(([g, l]) => deler(l).forEach(x => { PGR4[x] = g; }));
ferdighet({
  id: "l4-person", fag: "lesing", trinn: 4, kap: "Fortellinger", navn: "Hvordan er personen?", ikon: "🎭", om: "Forfattere viser hvordan folk er, uten å si det rett ut.",
  forklar: () => [
    { t: "En forfatter kan skrive: «Omar var **snill**.» Men det er mye finere å **vise** det.", f: side(["Omar delte bollen i fem", ["og tok den minste biten selv."]], { d: .9 }) },
    { t: "Se på hva personen **gjør**, hva personen **sier**, og hvordan de andre **reagerer**.", f: kort([["🏃", "gjør"], ["💬", "sier"], ["👀", "de andre"]], { s: 23 }) },
    { t: "Så finner du et ord som passer. Han ga bort mest og tok minst selv. Da er han **raus**.", f: kort([["🥯", "deler"], "→", ["🎁", [["raus", "rod"]]]]) },
    { t: "Her er noen gode ord å kunne. Kjenner du en som er **sta**?", f: F.tabell([["raus", "gir gjerne til andre"], ["sta", "gir seg ikke"], ["sjenert", "litt redd for å bli sett"], ["hissig", "blir fort sint"], ["beskjeden", "skryter ikke"]]) },
    { t: "Pass på: Folk kan **si** én ting og **gjøre** noe annet. Stol mest på det de gjør!", f: snakk([["😬", "Jeg er ikke redd!"], ["🫣", "(gjemmer seg bak pappa)"]]) }
  ],
  oppgave(n, r) {
    const l = vindu(PERS4, n, .5), v = r.av(l), [o, t, a, b] = v, hint = "Hva gjør personen? Hvordan ville du beskrevet en som gjør slik?", k = r.av([[0, 0, 1, 2], [0, 0, 1, 2, 3], [0, 0, 1, 3], [0, 0, 2, 3], [0, 0, 3]][n - 1]);
    if (k === 1) { const p = r.trekk(KROPP4, n + 1); return { type: "par", sp: "Kroppen røper hva vi føler. Hvordan har de det?", par: p.map(x => x.slice()), hint: "Gjør bevegelsen selv. Hvordan kjennes det?", losning: p.map(x => `*${x[0]}* → **${x[1]}**`).join("\n") }; }
    if (k === 2) { const x = r.av(KROPP4), f = r.trekk(KROPP4.filter(y => y !== x), n < 3 ? 2 : 3); return { type: "valg", sp: "Hvordan har personen det?", fig: storT(x[0], 22), svar: x[1], feil: f.map(y => y[1]), hint: "Gjør bevegelsen selv. Hvordan kjennes det?", losning: `Kroppen røper det: *${x[0]}* Personen er **${x[1]}**.` }; }
    if (k === 3) { const g0 = PGR4[o], p = [v]; r.bland(l).forEach(x => { const h = PGR4[x[0]]; if (p.length < (n < 4 ? 2 : 3) && h && g0 && h !== g0 && !p.some(y => PGR4[y[0]] === h) && !p.some(y => /^(am|ma)$/.test(PGR4[y[0]] + h))) p.push(x); }); if (p.length > 1) return { type: "par", sp: "Hvilket ord passer på hvem?", par: p.map(x => [x[1], x[0]]), hint, losning: p.map(x => `**${x[0]}**: ${x[1]}`).join("\n") }; }
    const g = PGR4[o]; // feilsvarene er tekster fra grupper som ikke kan forveksles med denne
    if (n >= 3 && g && r.sjanse(.4)) { const f = []; r.bland(PERS4).forEach(x => { const h = PGR4[x[0]]; if (h && f.length < 2 && h !== g && !f.some(y => PGR4[y[0]] === h) && !/^(am|ma)$/.test(g + h)) f.push(x); }); return { type: "valg", sp: `Hvilken tekst viser en person som er **${o}**?`, svar: t, feil: f.map(x => x[1]), hint: "Les én tekst om gangen. Hva gjør personen der?", losning: `Den riktige teksten viser at personen er **${o}**. De andre viser noen som er ${f.map(x => x[0]).join(" og ")}.` }; }
    return { type: "valg", sp: "Hvilket ord passer på personen?", fig: storT(t, 21), svar: o, feil: [a, b], hint, losning: `Se på det personen gjør. Det passer til ordet **${o}**.` };
  }
});

/* ---------- Fakta og nyheter ---------- */
const FAG4 = [
  { t: "Vannets lange reise", e: "💧", x: "Vannet du drakk i dag, kan en gang ha vært i magen til en dinosaur. Vannet på jorda blir nemlig brukt om igjen og om igjen. Det kaller vi **vannets kretsløp**.\n\nReisen starter ofte i havet. Sola varmer opp vannet, og noe av det blir til usynlig **vanndamp** som stiger til værs. Vi sier at vannet **fordamper**. Det samme skjer med en våt genser på tørkesnora.\n\nHøyt oppe er det kaldt. Der blir dampen til bitte små dråper igjen, og dråpene samler seg i skyer. Når dråpene blir store og tunge nok, faller de ned som regn, snø eller hagl. Dette heter **nedbør**.\n\nNoe av vannet renner i bekker og elver tilbake til havet. Noe siver ned i jorda, der røttene til trær og planter suger det opp. Og noe havner i drikkevannet vårt.\n\nMesteparten av vannet på jorda er salt havvann, som vi ikke kan drikke. Bare en liten del er ferskvann, og mye av det er frosset til is. Derfor er det lurt å ta godt vare på det rene vannet vi har.", sp: [V("Hva får vannet til å fordampe?", "Varmen fra sola", "Saltet i havet|Kulda i lufta", "Det står: «Sola varmer opp vannet, og noe av det blir til usynlig vanndamp.»"), RK("Hva skjer i vannets kretsløp?", "Vannet fordamper|Dampen blir til skyer|Det regner|Vannet renner til havet", "Først varmer sola vannet, så blir det skyer, så regner det, og så renner vannet til havet igjen."), V("Hva er **nedbør**?", "Regn, snø og hagl", "Bekker og elver|Vanndamp", "Det står i det tredje avsnittet."), V("Hvorfor kan vannet ha vært hos en dinosaur?", "Det samme vannet brukes om igjen", "Dinosaurene laget vannet|Vann blir aldri gammelt i flaske", "Vannet går i ring: hav, luft, sky, regn og hav igjen."), V("Hvorfor må vi ta vare på ferskvannet?", "Det finnes bare litt av det", "Det er farlig|Det er for kaldt til å drikke", "Mesteparten av vannet er salt, og mye av resten er is.")] },
  { t: "Blåhvalen", e: "🐋", x: "Blåhvalen er det største dyret som noen gang har levd, så vidt vi vet. Den er tyngre enn alle dinosaurene vi kjenner. Den kan bli rundt tretti meter lang. Det er like mye som to lange busser etter hverandre!\n\nSelv om den lever i havet, er ikke hvalen en fisk. Den er et **pattedyr**, akkurat som deg. Den føder levende unger, gir dem melk og må opp til overflaten for å puste. Når den puster ut, står det en høy søyle av damp opp fra toppen av hodet.\n\nDet største dyret spiser noe av det minste. Maten heter **krill** og ligner bittesmå reker. Blåhvalen har ingen tenner. I stedet har den **barder**, som henger ned som en børste i munnen. Den fyller munnen med vann og presser det ut gjennom bardene. Krillen blir igjen. På én dag kan den spise flere tusen kilo.\n\nBlåhvalen lager svært dype lyder. Lydene kan høres mange mil unna under vann.\n\nFør i tida ble det fanget så mange blåhvaler at de nesten forsvant. I dag er de fredet. Det blir sakte flere av dem, men de er fortsatt sjeldne.", sp: [V("Hvorfor er ikke blåhvalen en fisk?", "Den puster luft og gir ungene melk", "Den er altfor stor til å være en fisk|Den spiser krill", "Den er et pattedyr. Det føder levende unger, gir dem melk og puster luft."), V("Hva bruker den bardene til?", "Å sile krill ut av vannet", "Å tygge maten i små biter|Å svømme fortere", "Vannet presses ut gjennom bardene, og krillen blir igjen."), V("Hva betyr det at blåhvalene er **fredet**?", "Det er forbudt å fange dem", "De bor i en dyrehage|De er rolige og snille mot folk", "Det ble fanget så mange at de nesten forsvant. Nå er det ikke lov lenger."), V("Hva er det som er rart med maten til blåhvalen?", "Det største dyret spiser noe av det minste", "Den spiser bare én gang i året, og da om natta|Den spiser fugler", "Krill ligner bittesmå reker."), JN("Finnes det mange blåhvaler i dag?", false, "Nei. De blir flere, men de er fortsatt sjeldne.")] },
  { t: "Månen, naboen vår", e: "🌕", x: "Månen er den nærmeste naboen vår i verdensrommet. Likevel er det omtrent 384 000 kilometer dit. Skulle du kjørt dit i hundre kilometer i timen, dag og natt uten stopp, ville turen tatt mer enn fem måneder.\n\nMånen lyser ikke selv. Lyset du ser, kommer fra sola og treffer månen, omtrent som en lommelykt som lyser på en ball. Mens månen går rundt jorda, ser vi ulike deler av den lyse siden. Derfor ser den noen ganger ut som en rund ost og andre ganger som en tynn negl.\n\nPå månen er det ingen luft, ingen vind og ikke noe vær. Fotspor i støvet kan bli liggende i millioner av år. Der er også **tyngdekraften** svakere. Kan du hoppe en halv meter her hjemme, kan du hoppe rundt tre meter på månen!\n\nI juli 1969 gikk mennesker på månen for aller første gang. Til sammen har tolv personer gått der oppe. De tok med seg flere hundre kilo stein hjem, slik at forskere kunne finne ut hvordan månen ble til.", sp: [V("Hvor kommer lyset fra månen egentlig fra?", "Sola", "Månen selv|Stjernene", "Det står: «Månen lyser ikke selv.» Lyset kommer fra sola."), V("Hvorfor blir fotspor liggende så lenge?", "Det er ingen vind eller regn", "Støvet er like klissete som lim|Noen passer på dem", "Det er ingen luft, ingen vind og ikke noe vær."), V("Hvorfor kan du hoppe høyere på månen?", "Tyngdekraften er svakere", "Bakken er myk|Romdrakten har motor", "Månen drar mindre på deg enn jorda gjør."), { type: "tall", sp: "Hvor mange mennesker har gått på månen?", svar: 12, maks: 2, hint: HT, losning: "Det står: «Til sammen har **tolv** personer gått der oppe.»" }, V("Hvorfor tok de med stein hjem?", "Forskere ville lære om månen", "Den var laget av gull|De skulle bygge et hus av den", "De ville finne ut hvordan månen ble til.")] },
  { t: "Vikingskipene", e: "🛶", x: "For over tusen år siden kunne ingen i Europa seile som vikingene. Hemmeligheten var skipene.\n\nSkipene ble bygd av lange planker som lå litt over hverandre, som taksteiner. Plankene ble naglet sammen med jern. Det gjorde skroget både lett og bøyelig, så det kunne gli over bølgene i stedet for å bli knust. For å gjøre båten tett stappet de inn ull med tjære på.\n\nSkipene var også **grunne**. De stakk ikke dypt ned i vannet. Derfor kunne de seile over havet den ene dagen og opp ei smal elv den neste. De kunne dras rett opp på ei strand. Var det vind, brukte de seil. Var det stille, rodde de.\n\nVikingene brukte skipene til å handle, til å plyndre og til å finne nytt land. De kom til Island, Grønland og helt til Nord-Amerika.\n\nMektige folk kunne bli begravet i skipene sine. I 1904 gravde man ut **Osebergskipet** ved Tønsberg. I graven lå to kvinner, sammen med senger, sleder, ei vogn og mye annet. Leira hadde passet så godt på skipet at det fortsatt finnes.", sp: [V("Hva gjorde at skipene tålte store bølger?", "De var lette og bøyelige", "De var tunge og stive|De var laget av jern", "Skroget kunne gli over bølgene i stedet for å bli knust."), V("Hvorfor var det en fordel at skipene var **grunne**?", "De kunne seile opp elver", "De kunne dykke under isen|De ble varmere", "De stakk ikke dypt, så de gikk ikke på grunn i smale elver."), FL("Hva brukte vikingene skipene til?", "Å handle|Å plyndre|Å finne nytt land", "Å fiske etter blåhval|Å kjøre om kapp", "Det står i det fjerde avsnittet."), V("Hvem lå i Osebergskipet?", "To kvinner", "En konge|Tretti roere", "Det står: «I graven lå to kvinner.»"), V("Hva gjorde de når det ikke blåste?", "De rodde", "De svømte|De ventet i flere uker", "Det står: «Var det stille, rodde de.»")] },
  { t: "Slik blir strømmen til", e: "💡", x: "Du trykker på bryteren, og lyset kommer på. Men hvor kommer strømmen fra?\n\nI Norge kommer det meste av strømmen fra **vann**. Høyt oppe i fjellet samler regn og smeltet snø seg i store innsjøer. Mange av dem er demmet opp med en høy mur, slik at vannet ikke renner ut med en gang. Et slikt vann kalles et **magasin**.\n\nFra magasinet går vannet i et rør ned gjennom fjellet. Jo lenger det faller, jo større fart får det. Nederst treffer vannet et stort hjul som heter **turbin**. Hjulet snurrer rundt, og det driver en maskin som lager strøm. Den heter **generator**. Den virker litt som en sykkeldynamo: Når noe snurrer, blir det lys.\n\nEtterpå renner vannet videre til havet. Ingenting er brukt opp. Vannet er like rent som før.\n\nStrømmen reiser i tykke ledninger gjennom landet, helt fram til stikkontakten din. Vi får også strøm fra vind og sol. Vannkraft har likevel en stor fordel: Vi kan spare vannet bak muren til en kald vinterdag, når alle vil ha det varmt samtidig.", sp: [V("Hva heter hjulet som vannet treffer?", "Turbin", "Generator|Magasin", "Det står: «… et stort hjul som heter **turbin**»."), RK("Hvilken vei går det?", "Regn samler seg i fjellet|Vannet faller i et rør|Turbinen snurrer|Strøm går i ledninger", "Vannet samles, faller, snurrer hjulet, og så kommer strømmen."), V("Hvorfor bygger man en mur foran innsjøen?", "For å spare vannet til senere", "For å holde fisken inne|For å gjøre vannet rent og klart", "Da renner ikke vannet ut med en gang."), V("Hva skjer med vannet når strømmen er laget?", "Det renner videre", "Det blir borte|Det blir til damp", "Det står: «Etterpå renner vannet videre til havet.»"), V("Hvorfor er det lurt å spare vann til vinteren?", "Da bruker folk mest strøm", "Da regner det mye mer enn ellers|Da er vannet varmt", "Når det er kaldt, vil alle ha det varmt samtidig.")] },
  { t: "Hjernen, kroppens sjef", e: "🧠", x: "Hjernen din veier litt over ett kilo og kjennes ut som myk gelé. Likevel er den sjefen over alt du gjør.\n\nInni hjernen er det milliarder av **nerveceller**. De sender beskjeder til hverandre med små støt av strøm. Kommer det en ball mot deg, går det beskjed fra øynene til hjernen og videre til musklene på under et sekund: Ta imot!\n\nHjernen er delt i to halvdeler. Den venstre halvdelen styrer stort sett høyre side av kroppen, og den høyre styrer venstre side.\n\nNår du øver på noe nytt, lager nervecellene nye stier mellom seg. Tenk på en sti i høyt gress. Første gang er den vanskelig å gå. Men jo oftere du går der, jo lettere blir den. Derfor hjelper det å øve litt hver dag.\n\nHjernen bruker mye energi, omtrent en femdel av det du spiser. Den trenger også søvn. Om natta rydder den opp og lagrer det viktigste du har lært. Så hvis noen sier at du må legge deg, kan du svare: «Ja, hjernen min skal på jobb!»", sp: [V("Hvordan sender nervecellene beskjeder?", "Med små støt av strøm", "Med lyd|Gjennom maten", "Det står i det andre avsnittet."), V("Du løfter **høyre** hånd. Hvilken del av hjernen styrer det?", "Venstre halvdel", "Høyre halvdel|Ingen av dem", "Den venstre halvdelen styrer stort sett høyre side av kroppen."), V("Hva skal stien i gresset forklare?", "At øving gjør ting lettere", "At hjernen er myk og grønn|At man må gå tur", "Når du går stien ofte, blir den lett. Slik er det med det du øver på også."), V("Hva gjør hjernen om natta?", "Rydder og lagrer det du har lært", "Slår seg helt av til neste morgen|Vokser til dobbelt størrelse", "Det står i det siste avsnittet."), V("Hvorfor er slutten av teksten morsom?", "Det høres ut som man går på jobb når man sover", "Hjernen er en ekte sjef med slips og eget kontor|Man skal ikke legge seg", "Hjernen jobber faktisk mens vi sover.")] },
  { t: "Kappløpet til Sydpolen", e: "🐧", x: "For litt over hundre år siden hadde ingen mennesker vært på Sydpolen. To menn bestemte seg for å bli den første. Den ene var nordmannen **Roald Amundsen**. Den andre var engelskmannen **Robert Scott**.\n\nDe valgte helt ulike måter å reise på. Amundsen hadde lært av inuittene i nord. Han brukte klær av skinn, ski og hundesleder. Folkene hans la ut mat langs ruta på forhånd, og de merket stedene godt med flagg.\n\nScott hadde med hester og motorsleder. Men motorene sluttet å virke i kulda, og hestene sank ned i snøen. Til slutt måtte mennene dra de tunge sledene selv.\n\nDen 14. desember 1911 satte Amundsen og fire andre det norske flagget på Sydpolen. Da Scott kom fram fem uker senere, sto det et norsk telt der. Inni lå det et brev.\n\nAmundsen kom trygt hjem. Scott og de fire han hadde med seg, døde av kulde og sult på vei tilbake.\n\nFolk snakker om turen ennå. Den viser hvor viktig det er å **planlegge**, og å lære av dem som kjenner naturen best.", sp: [V("Hvem kom først til Sydpolen?", "Amundsen", "Scott|Inuittene", "Han kom fram den 14. desember 1911."), SO("Hvem brukte hva?", "Amundsen|Scott", "Hunder|Ski og skinnklær||Hester|Motorsleder", "Amundsen brukte det han hadde lært av inuittene. Scott hadde hester og motorsleder."), V("Hva gikk galt med motorsledene?", "De tålte ikke kulda", "De gikk for fort|Hundene ødela dem", "Det står: «Motorene sluttet å virke i kulda.»"), V("Hva fant Scott på Sydpolen?", "Et norsk telt med brev", "Ingenting|Ei hytte med varm mat", "Amundsen hadde vært der fem uker før."), V("Hva mener forfatteren at vi kan lære?", "God planlegging er viktig", "Hester liker snø|Man må ha det dyreste utstyret", "Det står i det siste avsnittet.")] },
  { t: "Bilder i stein", e: "🦌", x: "I Alta, langt nord i Norge, er det tusenvis av bilder hogd inn i fjellet. Noen av dem er rundt sju tusen år gamle. De kalles **helleristninger**.\n\nFolkene som laget dem, hadde ikke jern. De brukte harde steiner og hogg, prikk for prikk. Vi ser rein, elg, bjørn, fisk, båter og mennesker på jakt. Noen av menneskene ser ut til å danse.\n\nDen gangen sto havet høyere enn i dag. Folk hogg bildene nede ved stranda. Siden har landet hevet seg, og nå ligger de eldste bildene høyest oppe. Slik kan forskerne finne ut omtrent hvor gamle bildene er.\n\nMen hvorfor laget de bildene? Det vet ingen helt sikkert. Kanskje fortalte de om jakt og reiser. Kanskje var de en del av religionen. Kanskje ville noen bare vise hvem de var.\n\nBildene lå lenge gjemt under mose og jord. På 1970-tallet ble de funnet igjen. I dag kommer det folk fra hele verden for å se dem. Det er ikke lov å tråkke på dem eller riste inn sitt eget navn. Så gamle hilsener må vi passe godt på.", sp: [V("Hva er **helleristninger**?", "Bilder hogd i stein", "Malerier på papir|Gamle båter", "Det står i det første avsnittet."), V("Hvor finner man de eldste bildene i Alta?", "Høyest oppe", "Under vann|Nede ved stranda", "Landet har hevet seg, så de eldste bildene ligger høyest."), V("Hva er forskerne **usikre** på?", "Hvorfor bildene ble laget", "Hvor bildene er|Hva slags dyr det er", "Det står: «Det vet ingen helt sikkert.»"), V("Hvilket ord viser at forfatteren gjetter?", "Kanskje", "Tusenvis|Derfor", "Tre setninger begynner med «Kanskje». Da vet vi at det ikke er sikkert."), V("Hvem er det som sender «gamle hilsener»?", "Folk som levde for tusener av år siden", "Turistene som kommer hver sommer|Forskerne", "Bildene er som en hilsen fra dem som laget dem.")] }
];
const FAGTEKST4 = alleT(FAG4, `## Gaupa | 🐈 | 1
Gaupa er det eneste ville kattedyret i Norge. Den er mye større enn en huskatt og kan veie over tjue kilo.

Du kjenner den igjen på de spisse ørene med **svarte dusker** på toppen. Halen er kort og ser ut som om noen har dyppet den i svart maling.

Gaupa har brede poter med mye pels. De virker som **truger**, så den ikke synker så dypt i snøen.

Gaupa jager ikke byttet sitt langt. Den lister seg helt inntil, og så hopper den. Den spiser blant annet rådyr og harer.

Selv om det finnes gauper i store deler av landet, er det få som får se en. De er mest ute når det er mørkt, og de hører deg lenge før du ser dem.
V: Hva har gaupa på toppen av ørene? | svarte dusker | hvite striper | horn // Det står i den andre delen.
V: Hvorfor synker ikke gaupa så dypt i snøen? | Den har brede poter med pels | Den er like lett som en ekorn | Den går bare på veier // Potene virker som truger.
J: Løper gaupa langt etter byttet sitt? | Nei // Den lister seg inntil og hopper.
V: Hvorfor er det få som får se en gaupe? | Den er ute når det er mørkt og hører oss komme | Den bor bare i dyrehager og ikke i skogen | Den er usynlig // Den siste delen forklarer det. // Hva gjør gaupa når den hører deg?
F: Hva stemmer om gaupa? | Den har kort hale | Den er et kattedyr | Den kan spise harer || Den har lang hale | Den lever av gress // Hale, slekt og mat står i hver sin del.
U: Fyll ut faktaboksen. | Dyr: gaupe ¶ Slekt: [kattedyr/hundedyr] ¶ Vekt: over [tjue/to hundre] kilo ¶ Kjennetegn: [dusker/horn] på ørene // Alt dette står i teksten.
## Soppen, verken plante eller dyr | 🍄 | 2
En sopp ser ut som en plante. Den står stille i jorda og vokser. Likevel er den ikke en plante. Planter lager mat av sollys, og det kan ikke soppen. Den er ikke et dyr heller. Sopp er sin helt egen gruppe!

Det vi plukker i skogen, er bare en liten del av soppen. Under bakken ligger det et nett av tynne, hvite **tråder**. Det du ser over jorda, kan vi sammenligne med eplet på et tre. Treet er under bakken.

Sopp er skogens søppelmenn. De spiser døde blader og gamle stubber og gjør dem om til jord som nye planter kan vokse i.

Noen sopper bruker vi hver dag. **Gjær**, som får brød til å heve seg, er også en slags sopp.

**Husk:** Noen sopper er svært giftige. Spis aldri en sopp du har funnet, uten at en voksen som kan sopp, har sagt ja.
V: Hvorfor er ikke soppen en plante? | Den lager ikke mat av sollys | Den vokser bare om høsten | Den er brun // «Planter lager mat av sollys, og det kan ikke soppen.»
V: Hva er det meste av soppen? | tråder under bakken | hatten | stilken // Hatten er bare en liten del.
V: Hva sammenligner teksten hatten på soppen med? | et eple på et tre | en paraply | en stubbe // Resten av «treet» er under bakken. // Hva står det at vi kan sammenligne med?
V: Hvorfor kalles sopp «skogens søppelmenn»? | De spiser døde planter og rydder opp | De lukter vondt når de blir gamle | De bor i søppelkasser // Uten sopp ville skogen vært full av gamle blader og stubber. // Hva gjør en søppelmann?
V: Hvorfor er den siste delen skrevet med **Husk**? | Den er viktig for at ingen skal bli syke | Den er morsommere enn resten av teksten | Den er om noe annet enn sopp // Giftig sopp kan være livsfarlig, så advarselen må synes. // Hva kan skje hvis du ikke leser den?
M: Trykk på setningen om sopp du kanskje har **på kjøkkenet**. | Sopp er sin helt egen gruppe! | De spiser døde blader og gamle stubber. | *Gjær, som får brød til å heve seg, er også en slags sopp. | Under bakken ligger det et nett av tynne, hvite tråder. // Gjær er sopp!
## Lyden som kommer tilbake | 🏔️ | 2.5
«Hallo!» roper du mot fjellet. «Hallo!» svarer fjellet. Hvem er det som svarer?

Det er deg selv. Lyd er **bølger** i lufta. Når du roper, brer bølgene seg utover. Treffer de noe hardt og stort, som en fjellvegg, spretter de tilbake, akkurat som en ball mot en murvegg. Det kaller vi **ekko**.

Lyden går omtrent 340 meter i sekundet. Står du 340 meter fra fjellet, bruker ropet ett sekund dit og ett sekund hjem. Ekkoet kommer altså etter to sekunder.

Hvorfor hører du ikke ekko på rommet ditt? Veggen er så nær at lyden kommer tilbake med en gang. Dessuten er dyner, gardiner og tepper myke, og de sluker lyden.

Flaggermus bruker ekko til å finne fram i mørket. De roper så høye toner at vi ikke kan høre dem, og lytter etter svaret. Slik «ser» de både trær og insekter med ørene.
V: Hva er et ekko? | lyd som spretter tilbake | en liten mann som bor i fjellet | vind // Lyden treffer noe hardt og kommer tilbake.
V: Hvor langt går lyden på ett sekund? | omtrent 340 meter | omtrent 34 meter | to meter // Det står i den tredje delen.
V: Du hører ekkoet etter **to** sekunder. Hvor langt unna er fjellet? | 340 meter | 680 meter | 170 meter // Ett sekund dit og ett sekund hjem. Lyden har gått 680 meter til sammen. // Husk at lyden må både dit og hjem.
S: Hva gjør materialet med lyden? | sender den tilbake: fjellvegg; murvegg | sluker den: dyne; gardin // Harde ting sender lyden tilbake. Myke ting sluker den. // Er det hardt eller mykt?
V: Hva sammenligner forfatteren lyden med? | en ball mot en vegg | en flaggermus | en dyne // Ballen spretter også tilbake. // Let etter ordene «akkurat som».
V: Hvordan finner flaggermusa et insekt i mørket? | Den roper og lytter til ekkoet | Den lukter seg fram langs trærne | Den har lys i øynene // De «ser» med ørene.
## Derfor blir du ren av såpe | 🧼 | 3
Har du prøvd å vaske smør av hendene med bare vann? Det går ikke så bra. Vann og fett vil nemlig ikke blande seg. Hell litt olje i et glass vann, så ser du det: Oljen flyter opp og legger seg øverst.

Det er her såpa kommer inn. Såpe består av bitte små deler med **to ulike ender**. Den ene enden er glad i vann. Den andre er glad i fett.

Når du gnir hendene med såpe, stikker fett-enden seg inn i skitten. Vann-enden stikker ut. Snart er hver lille klump med fett pakket inn i såpe. Når du skyller, tar vannet tak i vann-endene og drar hele pakken med seg i vasken.

Såpe hjelper også mot mange **bakterier og virus**. Noen virus har et tynt lag av fett rundt seg. Såpa river laget i stykker, og da er viruset ødelagt.

Men det tar litt tid. Derfor bør du gni i minst tjue sekunder. Det er omtrent så lenge som det tar å synge «Bæ, bæ, lille lam».
V: Hvorfor er det vanskelig å vaske bort smør med bare vann? | Vann og fett blander seg ikke | Smør er for hardt til å vaskes | Vann er for tynt // Det står i den første delen.
V: Hva er spesielt med de små delene i såpe? | De har to ulike ender | De er runde | De er laget av vann // Den ene enden liker vann, den andre liker fett.
R: Hva skjer når du vasker hendene? | Du gnir såpe på hendene. | Fett-enden stikker seg inn i skitten. | Skitten blir pakket inn. | Vannet drar pakken med seg. // Såpa er limet mellom skitten og vannet.
V: Hvorfor bør du gni i minst tjue sekunder? | Såpa trenger tid for å virke | Vannet må først bli varmt | Sangen er fin // «Men det tar litt tid.» // Hva må såpa rekke å gjøre?
V: Hvordan prøver teksten å få deg til å **se** at vann og fett ikke blander seg? | Den foreslår et forsøk med olje | Den viser en tabell | Den forteller en vits // «Hell litt olje i et glass vann, så ser du det.» // Hva kan du selv prøve?
P: Hva hører sammen? | fett-enden = stikker inn i skitten | vann-enden = blir dratt med av vannet | tjue sekunder = tiden du bør gni // Se i den tredje og den siste delen.
## Den lille lappen som forandret posten | ✉️ | 3.5
For to hundre år siden var det dyrt og vanskelig å sende brev. Ofte var det den som **fikk** brevet, som måtte betale. Jo lenger brevet hadde reist, jo dyrere ble det. Var man fattig, kunne man bli nødt til å si nei takk til et brev fra sin egen bror!

En brite som het Rowland Hill, mente at dette var dumt. Han foreslo at den som **sender** brevet, skal betale, og at prisen skal være lav og den samme i hele landet. Som bevis på at man hadde betalt, skulle man lime på en liten lapp.

I 1840 kom det første frimerket. Det var svart, det kostet én penny, og det hadde et bilde av dronning Victoria. Plutselig hadde vanlige folk råd til å skrive til hverandre. Tallet på brev ble mer enn doblet på ett år.

Ideen spredte seg fort. Norge fikk sitt første frimerke i 1855. I dag sender vi færre brev. Men når noen skriver til deg for hånd, er det ekstra stas å finne et i postkassa.
V: Hvem måtte ofte betale for brevet i gamle dager? | den som fikk det | den som sendte det | kongen // Det står i den første delen.
V: Når kom det første frimerket? | 1840 | 1855 | 1800 // Det kom i 1840. I 1855 kom det første norske.
S: Når var det slik? | før frimerket: mottakeren betalte ofte; lang vei var dyrere | med frimerket: avsenderen betalte; samme pris i hele landet // Rowland Hill snudde på det. // Hva var det han foreslo?
V: Hvorfor sendte folk mange flere brev etter 1840? | Det ble billigere | De lærte å skrive | De fikk flere postkasser // «Plutselig hadde vanlige folk råd til å skrive til hverandre.» // Hva hadde stoppet dem før?
V: Hva var frimerket et **bevis** på? | at noen hadde betalt | at brevet var hemmelig | at dronningen hadde lest det // «Som bevis på at man hadde betalt …»
V: Hvorfor forteller forfatteren om «et brev fra sin egen bror»? | For at vi skal skjønne hvor urettferdig det var | Fordi Hill hadde en bror som skrev mange brev hver dag | For å vise at brødre skriver mye // Et eksempel gjør at vi føler det. // Hvordan ville du hatt det om du måtte si nei til brevet?
## Hvor er havet blitt av? | 🌊 | 4
Klokka ti om morgenen kan du bade fra brygga. Klokka fire om ettermiddagen er det kanskje bare tang og steiner der. Hvor er vannet blitt av?

Svaret henger på himmelen. Månen trekker i jorda, og den trekker i havet også. På den siden av jorda som vender mot månen, blir vannet dratt litt ut, som en bul. På den motsatte siden blir det også en bul. Når jorda snurrer rundt, kommer vi inn i en bul og ut igjen. Når vannet står høyt, heter det **flo**. Når det står lavt, heter det **fjære**. Alt sammen kaller vi **tidevann**.

Fra flo til fjære tar det litt mer enn seks timer. Derfor er det som regel to ganger flo og to ganger fjære på et døgn.

Forskjellen er ikke like stor overalt. I Oslofjorden er den liten, ofte bare noen titalls centimeter. I Nord-Norge kan den være flere meter. Der må man huske på det når man binder båten. Ellers kan den bli hengende i tauet!

Dyrene i fjæra er vant til å bli stående tørre. Blåskjellet lukker seg og venter, med en liten slurk hav inni.
V: Hva er grunnen til at det blir flo og fjære? | Månen trekker i havet | Havet fordamper | Båter dytter vannet // Det står i den andre delen.
P: Hva betyr ordene? | flo = høyt vann | fjære = lavt vann | tidevann = at vannet stiger og synker // Ordene i fet skrift er forklart i teksten.
V: Det er flo klokka ett. Omtrent når er det fjære? | litt etter sju | klokka to | klokka ett neste dag // Det tar litt mer enn seks timer fra flo til fjære. // Hvor mange timer må du legge til?
V: Hvorfor må folk i Nord-Norge være ekstra nøye når de binder båten? | Vannet kan synke flere meter | Det blåser alltid storm der oppe | Tauene er dårlige // Står vannet mye lavere, blir båten hengende. // Hva skjer med båten når vannet synker?
V: Hva mener forfatteren med «Svaret henger på himmelen»? | At det er månen som er grunnen | At det skal regne | At man må lese svaret i skyene // Månen henger på himmelen! // Hva er det på himmelen som trekker i havet?
V: Hva gjør blåskjellet når vannet er borte? | Lukker seg med litt vann inni | Går etter vannet utover | Graver seg ned i sanden // «… med en liten slurk hav inni.»
## Hvorfor er himmelen blå? | 🌤️ | 4.5
Sola ser hvit eller gul ut. Rommet bak den er svart. Hvor kommer da det blå fra?

Lyset fra sola ser hvitt ut, men det er en blanding av alle regnbuens farger. Hver farge er en **bølge**. Rødt lys har lange bølger, blått lys har korte.

På vei ned til oss må lyset gjennom lufta. Der støter det på milliarder av bitte små luftdeler. De lange, røde bølgene går for det meste rett forbi. De korte, blå bølgene blir kastet hit og dit i alle retninger. Til slutt kommer det blått lys mot øynene dine fra **alle** kanter av himmelen. Derfor ser den blå ut.

Om kvelden står sola lavt. Da må lyset gå en mye lengre vei gjennom lufta. Det meste av det blå blir kastet bort underveis. Det som er igjen når lyset når fram til deg, er det røde og oransje. Vi får **solnedgang**.

På månen finnes det ikke luft. Der er himmelen svart midt på dagen, selv om sola skinner.
V: Hva består sollyset av? | alle fargene i regnbuen | bare gult | bare blått og hvitt lys // Vi ser det i regnbuen, der fargene er delt fra hverandre.
P: Hva hører sammen? | rødt lys = lange bølger | blått lys = korte bølger | solnedgang = lang vei gjennom lufta // Se i den andre og den fjerde delen.
V: Hva skjer med det blå lyset i lufta? | Det blir kastet i alle retninger | Det stopper | Det blir rødt // «… kastet hit og dit i alle retninger.»
V: Hvorfor er himmelen svart på månen? | Det er ingen luft som kan spre lyset | Sola skinner ikke på den siden av månen | Månen er for liten // Uten luft er det ingenting som kaster det blå lyset rundt. // Hva er det som gjør himmelen blå hos oss?
V: Hvorfor blir himmelen rød om kvelden? | Det blå lyset er kastet bort på den lange veien | Sola blir kaldere når den skal legge seg | Lufta blir rød // Bare det røde og oransje når helt fram. // Hva skjer når lyset må gå lengre gjennom lufta?
M: Trykk på setningen som gir **svaret** på overskriften. | Sola ser hvit eller gul ut. | *Til slutt kommer det blått lys mot øynene dine fra alle kanter av himmelen. | Om kvelden står sola lavt. | På månen finnes det ikke luft. // Etter den setningen står det: «Derfor ser den blå ut.» // Hva var det overskriften spurte om?
## Sebraens striper | 🦓 | 5
Hvorfor har sebraen striper? Det spørsmålet har forskere kranglet om i mer enn hundre år.

**Forslag 1:** Stripene er kamuflasje. Men sebraer står ofte på åpne sletter, og løver har god luktesans. Forskere har dessuten funnet ut at løver på lang avstand ikke kan se stripene i det hele tatt.

**Forslag 2:** Stripene forvirrer løvene når hele flokken løper. Det høres lurt ut, men løver fanger mange sebraer likevel.

**Forslag 3:** Stripene avkjøler dyret. Noen har målt temperaturen på tønner med og uten striper i sola. Det ble ingen tydelig forskjell.

**Forslag 4:** Stripene holder fluer unna. Der sebraene bor, finnes det fluer som stikker og sprer sykdommer. Forskere kledde vanlige hester i stripete dekkener og telte. Fluene fløy bort til dem, men klarte sjelden å lande. Det så ut som om de ble blendet.

I dag er det forslag 4 som har de beste bevisene. Men forskerne er ikke helt ferdige. Kanskje har stripene mer enn én oppgave. Slik er det i forskning: Man finner ikke alltid svaret. Man finner et svar som er **bedre** enn det forrige.
V: Hvilket forslag har de beste bevisene i dag? | Stripene holder fluer unna | Stripene gjør dyret usynlig | Stripene avkjøler dyret // «I dag er det forslag 4 som har de beste bevisene.»
P: Hva taler **mot** forslaget? | kamuflasje = løvene ser ikke stripene på avstand | forvirring = løver fanger mange sebraer likevel | avkjøling = målingene viste ingen tydelig forskjell // Hvert forslag blir først forklart og så prøvd. // Se på slutten av hvert forslag.
V: Hvordan prøvde forskerne forslag 4? | De kledde hester i stripete dekkener | De malte striper på løver i en dyrehage | De telte sebraer // Så telte de fluene som landet.
V: Hvorfor brukte de hester og ikke bare sebraer? | Da kunne de sammenligne samme dyr med og uten striper | Hester er penere og roligere enn sebraer | Sebraer finnes ikke lenger // Er alt annet likt, må det være stripene som gjør forskjellen. // Hva er det eneste som skal være ulikt i et godt forsøk?
V: Er forskerne helt sikre? | Nei, men de har et svar som er bedre enn før | Ja, nå er de helt sikre på hver detalj | Nei, de har gitt opp // «Kanskje har stripene mer enn én oppgave.» // Les de siste setningene en gang til.
S: Hva er dette i teksten? | noe forskerne har prøvd: dekkener på hester; tønner i sola | noe forskerne lurer på: om stripene har flere oppgaver // Forsøk er noe man gjør. Resten er spørsmål som ikke er besvart. // Har noen målt eller telt?
`);
ferdighet({
  id: "l4-fagtekst", fag: "lesing", trinn: 4, kap: "Fakta og nyheter", navn: "Fagtekster", ikon: "🔬", om: "Les om blåhvalen, hjernen og kappløpet til Sydpolen.", lang: true,
  forklar: () => [
    { t: "En **fagtekst** lærer deg noe. Før du leser: Se på tittelen og bildet. Hva **vet** du alt?", f: snakk([["🧒", "Hvaler er digre!"], ["🐋", "Ja! Og hva mer?"]]) },
    { t: "Ord med **tykk skrift** er viktige. Som regel blir de forklart rett etterpå.", f: side(["Maten heter krill", ["og ligner bittesmå reker."]], { d: .8 }) },
    { t: "Lag et **tankekart** mens du leser: tema i midten, og én gren for hvert avsnitt.", f: F.svg(320, 170, [[60, 34, "mat"], [260, 34, "kroppen"], [60, 142, "lyder"], [260, 142, "fredet"]].map(([x, y, t], i) => A.tegn(`<path d="M160 88L${x} ${y}" stroke="${FARGE[FREK[i]]}" stroke-width="5" stroke-linecap="round"/>`, .5 + i * .6, .5) + A.inn(`<rect x="${x - 50}" y="${y - 18}" width="100" height="36" rx="12" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(x, y + 7, t, { s: 19 }), .8 + i * .6)).join("") + `<ellipse cx="160" cy="88" rx="62" ry="26" fill="${FARGE.gul}" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(160, 95, "blåhval", { s: 21, f: "#1d1a2f" })) },
    { t: "Et fagord du ikke kan? Se etter **som heter**, **det betyr** eller **kalles** i nærheten.", f: F.brikker(["som heter", "kalles", "det betyr"], { s: 20 }) },
    { t: "Til slutt: Fortell høyt **tre ting** du lærte. Klarer du det, har du forstått teksten.", f: kort([["1️⃣"], ["2️⃣"], ["3️⃣"]]) }
  ],
  oppgave: (n, r) => lesG(FAGTEKST4, n, r)
});

const AVIS4 = [
  { t: "Ku stoppet toget", e: "🐄", x: "**Fjordposten, tirsdag 4. juni**\n\n**Ei ku på vandring gjorde at 120 passasjerer kom for sent på jobb i går.**\n\nKua Dagros sto midt på skinnene da morgentoget kom kjørende ved Nedre Li klokka halv åtte. Togføreren fikk heldigvis bremset i tide.\n\n– Hun bare sto der og tygde, forteller togfører Samira Haugen. – Jeg tutet, men hun så på meg som om det var **jeg** som var i veien.\n\nBonde Per Li hadde glemt å lukke ei grind kvelden før. Det tok nesten en time før Dagros var tilbake på beitet. Bonden lokket henne av skinnene med ei bøtte epler.\n\n– Jeg er lei for det, sier Li. – I morgen kommer jeg til stasjonen med gratis melk til alle.\n\nIngen kom til skade.", sp: [V("Hvorfor stoppet toget?", "Det sto ei ku på skinnene", "Det var tomt for strøm i hele byen|Togføreren var syk", "Det står i overskriften og i det første avsnittet."), V("Når på dagen skjedde det?", "Om morgenen", "Midt på dagen|Om natta", "Klokka var halv åtte, og det var morgentoget."), V("Hvorfor var kua ute?", "Grinda var ikke lukket", "Hun hoppet over gjerdet|Noen stjal henne", "Bonden hadde glemt å lukke ei grind."), V("Hva står først i en nyhet?", "Det aller viktigste", "Det som skjedde til slutt|Hva journalisten mener", "Ingressen, altså den tykke teksten øverst, sier det viktigste: hvem, hva og når."), V("Hvilken dag skjedde det?", "Mandag", "Tirsdag|Onsdag", "Avisa er fra tirsdag, og det skjedde «i går».", "Hvilken dag kom avisa? Hva betyr «i går» da?")] },
  { t: "Fant sverd på jordet", e: "⚔️", x: "**Dalbladet, 21. mai**\n\n**Emil (9) trodde han hadde funnet et gammelt rør. Det viste seg å være et sverd fra vikingtida.**\n\nEmil Nguyen hjalp bestefar med å plukke stein på jordet da han snublet i noe rustent.\n\n– Jeg skulle akkurat til å kaste det på steinhaugen, sier han. – Men så syntes jeg det lignet på et håndtak.\n\nBestefar ringte museet, og dagen etter kom arkeolog Ruth Olsen.\n\n– Sverdet er rundt tusen år gammelt, sier hun. – Emil gjorde helt riktig. Han lot det ligge og sa fra. Da kan vi se hva mer som finnes i jorda.\n\nNå skal sverdet renses. Det tar flere måneder. Etterpå blir det stilt ut på museet, med navnet til Emil på skiltet.\n\n– Jeg skal lete mer i morgen, sier finneren.", sp: [V("Hva trodde Emil først at det var?", "Et rør", "Et sverd|En stein", "Det står i den tykke teksten øverst."), V("Hva gjorde Emil riktig?", "Han lot det ligge og sa fra", "Han vasket det|Han tok det med på skolen", "Det sier arkeologen."), V("Hva gjør en **arkeolog**?", "Undersøker gamle ting i jorda", "Selger gamle sverd til museer|Dyrker poteter", "Ruth Olsen kom fra museet for å se på funnet.", "Hvorfor kom Ruth Olsen til jordet?"), V("Hvem er **finneren**?", "Emil", "Bestefar|Ruth Olsen", "Det var Emil som fant sverdet."), V("Når kan folk se sverdet?", "Om noen måneder", "I morgen|Aldri", "Først skal det renses, og det tar flere måneder.")] },
  { t: "Bygde hotell for bier", e: "🐝", x: "**Skoleavisa, mai**\n\n**Elevene i 4B har bygd et hotell med 300 rom. Men ingen mennesker får bo der.**\n\nHotellet står i skolehagen og er bygd av gamle planker, tomme bambusrør og kongler. Gjestene er **ville bier**, og de har alt begynt å flytte inn.\n\n– Mange tror at alle bier bor i en bikube, sier Jasmin i 4B. – Men de fleste biene i Norge bor alene. De trenger små hull å legge egg i.\n\nLærer Knut Moe forteller at det er blitt færre steder å bo for bier, fordi vi rydder bort døde trær og gammelt gress.\n\n– Uten bier får vi færre epler, bær og blomster, sier han.\n\nVil du hjelpe til? 4B har tre råd: La en liten del av plenen få gro. Plant blomster. Og **ikke** forstyrr gjestene mens de sover.", sp: [V("Hva slags hotell er det?", "Et sted der ville bier kan bo", "Et hotell for foreldre som er på besøk|Ei hytte for elevene", "Gjestene er ville bier."), V("Hva tror mange feil om bier?", "At alle bor i bikuber", "At de lager honning|At de liker blomster", "Jasmin sier at de fleste biene i Norge bor alene."), FL("Hva er hotellet bygd av?", "Planker|Bambusrør|Kongler", "Glass|Murstein", "Det står i det andre avsnittet."), V("Hvorfor er det blitt færre steder å bo?", "Vi rydder bort døde trær og gammelt gress", "Hotellene er fulle|Biene har flyttet inn til byen for godt", "Det forteller læreren."), V("Hvilket av disse er et råd fra 4B?", "La litt av plenen få gro", "Klipp plenen ofte|Vekk biene om morgenen", "Rådene står helt til slutt.")] },
  { t: "Ny pannekakerekord", e: "🥞", x: "**Grendeposten, søndag 12. mars**\n\n**412 pannekaker ble stekt på fire timer da idrettslaget slo sin egen rekord i går.**\n\nMålet var 350. Det var antallet de klarte i fjor.\n\n– Vi var redde for at vi skulle gå tom for egg, sier leder Aud Vik. – Så kom naboen med ei trillebår full. Han har veldig mange høner.\n\nTolv voksne og tjue barn stekte, rørte og vasket opp. Det eneste uhellet skjedde da en pannekake ble hengende fast i taket.\n\n– Den henger der ennå, sier Malik (8). – Vi har kalt den Månen.\n\nPengene skal gå til nye ski som alle kan låne gratis. Idrettslaget fikk inn 8 240 kroner.\n\nNeste år vil de prøve å steke 500.", sp: [{ type: "tall", sp: "Hvor mange pannekaker var rekorden før?", svar: 350, maks: 3, hint: "Hvor mange klarte de i fjor?", losning: "Målet var 350, for det var antallet de klarte i fjor." }, V("Hva skal pengene brukes til?", "Ski til utlån", "Flere høner|Et nytt tak", "Det står: «Pengene skal gå til nye ski som alle kan låne gratis.»"), V("De var redde for å gå tom for egg. Hvem hjalp dem?", "En nabo med mange høner", "Malik|Lederen", "Naboen kom med ei trillebår full av egg.", "Hvem har mange høner?"), V("Hva er **Månen**?", "En pannekake i taket", "Ei høne|Ei lampe", "Pannekaken henger rundt og gul i taket."), V("Hvilken dag ble rekorden slått?", "Lørdag", "Søndag|Mandag", "Avisa er fra søndag, og det skjedde «i går».", "Hvilken dag kom avisa? Hva er «i går» da?")] },
  { t: "Intervju: Hun vasker haier", e: "🦈", x: "**Vi har møtt Rosa Lindgren (34), som er dykker på et akvarium.**\n\n**Hva gjør du på jobben?**\nJeg vasker glasset i den store tanken, fra innsiden. Så mater jeg dyrene og ser etter om noen er syke.\n\n**Er det haier der inne?**\nJa, fire stykker. De er mer interessert i fisken enn i meg.\n\n**Har du aldri vært redd?**\nJo, én gang. Men det var ikke haien sin skyld. En skilpadde bet meg i svømmeføttene. Den trodde nok det var salat.\n\n**Hva er det beste med jobben?**\nStillheten. Under vann ringer aldri telefonen.\n\n**Hva må man kunne for å bli som deg?**\nDu må ha dykkerkurs, og så må du være tålmodig. Dyra bestemmer farten.\n\n**Hva slags farge har svømmeføttene dine?**\nNå er de svarte. De grønne ga jeg bort.", sp: [V("Hvor vasker Rosa glasset fra?", "Fra innsiden", "Fra utsiden|Fra taket", "Hun sier: «Jeg vasker glasset i den store tanken, fra innsiden.»"), V("Hvilket dyr bet henne?", "Ei skilpadde", "En hai|En krabbe", "Skilpadda bet i svømmeføttene."), V("Hvorfor byttet hun til svarte svømmeføtter?", "De grønne lignet på salat", "Svart er finere|De grønne var for små til henne", "Skilpadda trodde de grønne svømmeføttene var mat.", "Hva trodde skilpadda at svømmeføttene var?"), V("Hvordan ser du at dette er et **intervju**?", "Det er spørsmål og svar", "Det rimer|Det er en liste med ting du trenger", "Journalisten spør, og Rosa svarer."), V("Hva mener Rosa med at «dyra bestemmer farten»?", "At man ikke må stresse dyrene", "At haiene svømmer fortere enn henne|At dyrene kjører bil", "Derfor må man være tålmodig.")] },
  { t: "Intervju: Forfatteren", e: "✍️", x: "**Tuva og Hassan i 4A har snakket med barnebokforfatter Bjørn Aas.**\n\n**Hvor får du ideene dine fra?**\nFra bussen! Jeg hører på hva folk sier, og så lurer jeg på hva som skjedde før og etterpå.\n\n**Hvor lang tid tar det å skrive ei bok?**\nDen korteste tok tre uker. Den lengste tok seks år.\n\n**Hva gjør du når du ikke kommer på noe?**\nDa skriver jeg «Jeg kommer ikke på noe» helt til det blir så kjedelig at hodet finner på noe annet.\n\n**Var du flink til å skrive på skolen?**\nNei! Jeg har dysleksi, så bokstavene hoppet rundt. Læreren min skrev ned historiene mens jeg fortalte. Det glemmer jeg aldri.\n\n**Hva er ditt beste råd?**\nLes mye. Og vis teksten din til noen som tør å si at noe er kjedelig.\n\n**Er dette intervjuet kjedelig?**\nIkke nå lenger.", sp: [V("Hvor får Bjørn ideer?", "På bussen", "På skolen|I drømme", "Det står i det første svaret."), V("Hvem hjalp ham da han var liten?", "Læreren", "Bussjåføren|Broren", "Læreren skrev ned historiene mens han fortalte."), V("Hva gjør han når han står fast?", "Skriver likevel", "Går og legger seg|Slutter med boka", "Han skriver «Jeg kommer ikke på noe» til hodet finner på noe annet."), V("Hva viser det at han har dysleksi og er forfatter?", "Man kan bli god selv om det er vanskelig", "At alle forfattere har dysleksi|At skriving er lett for alle som prøver", "Han syntes bokstavene var vanskelige, men skriver bøker i dag."), V("Hvem stiller spørsmålene?", "Tuva og Hassan", "Bjørn Aas|Læreren", "Det står øverst.")] },
  { t: "Intervju: Hun som passer på snøen", e: "🏔️", x: "**Snøskred kan være livsfarlige. Elle Haugli (41) er med på å varsle når det er fare.**\n\n**Hvordan vet du om det kan gå et skred?**\nJeg graver et hull i snøen og ser på lagene. Det er som ei kake. Hvis det er et løst lag langt nede, kan hele toppen skli av.\n\n**Er det vanskelig å si om det blir skred?**\nJa. Vi kan ikke vite det helt sikkert. Men vi kan si om faren er stor eller liten.\n\n**Hva skal barn passe på?**\nIkke lek i eller under bratte bakker når det er mye ny snø. Hør på voksne som har sjekket varselet.\n\n**Hender det at folk ikke hører på deg?**\nDessverre. Noen sier: «Det har aldri gått skred her før.» Men snøen husker ikke hva den gjorde i fjor.\n\n**Liker du snø når du har fri?**\nJeg elsker det. Da bygger jeg snøhuler med tantebarna mine. På flat mark, langt fra bratte bakker!", sp: [V("Hva sammenligner hun snøen med?", "Ei kake", "Et teppe|Sukker", "Snøen har lag, akkurat som ei kake."), V("Hvilket lag gjør at det kan gå skred?", "Et løst lag langt nede", "Et hardt lag øverst|Et lag med is på toppen", "Er det løst nede, kan alt over skli av."), V("Hvorfor bygger hun snøhuler på **flat mark**?", "Der er det trygt for skred", "Der er det varmest om natta|Der er snøen hvitest", "Skred går i bratte bakker.", "Hva sa hun om bratte bakker?"), V("Hva mener hun med at «snøen ikke husker»?", "Det kan gå skred selv om det ikke har gjort det før", "Snøen smelter hver vår, så ingen kan vite hvor den lå|Snø er dum", "Hun vil at folk skal se på faren **nå**."), JN("Kan hun vite helt sikkert at det blir skred?", false, "Nei. Hun sier at de bare kan si om faren er stor eller liten.")] },
  { t: "Intervju: Verdens tøffeste bestemor?", e: "🛹", x: "**Gerd Solberg (78) begynte med rullebrett i fjor. Nå er hun i parken tre ganger i uka.**\n\n**Hvorfor begynte du?**\nBarnebarnet mitt sa at jeg var for gammel. Da måtte jeg jo.\n\n**Hva sa familien?**\nSønnen min sa «mamma, nei!». Barnebarnet sa «bestemor, ja!». Jeg hørte på den yngste.\n\n**Har du slått deg?**\nJeg brakk lillefingeren i høst. Men det skjedde da jeg skrelte en kålrot og mistet den på hånda. Rullebrettet var uskyldig.\n\n**Hvilket utstyr bruker du?**\nHjelm, knebeskyttere, håndleddsbeskyttere og et par gode briller.\n\n**Hva vil du si til andre på din alder?**\nBegynn i det små. Jeg brukte to måneder på bare å stå stille på brettet.\n\n**Hva er det neste du vil lære?**\nTromme. Men ikke si det til naboen.", sp: [V("Hvorfor begynte Gerd med rullebrett?", "Barnebarnet sa hun var for gammel", "Legen sa det var sunt|Hun vant et brett", "Hun sier: «Da måtte jeg jo.»"), V("Hvordan brakk hun lillefingeren?", "Hun mistet en kålrot på den", "Hun falt av brettet|Hun kolliderte med naboen", "Hun sier at «rullebrettet var uskyldig»."), V("Hvem er **den yngste** som hun hørte på?", "Barnebarnet", "Sønnen|Naboen", "Det var barnebarnet som sa «bestemor, ja!»."), V("Hvorfor skal vi ikke si det til naboen?", "Trommer bråker", "Naboen vil låne brettet|Naboen er redd for kålrot", "Naboen blir kanskje ikke så glad for støyen.", "Hvordan er det å bo ved siden av en som øver på tromme?"), V("Hvilket ord passer på Gerd?", "Vågal", "Sjenert|Lat", "Hun prøver noe nytt og litt skummelt i en alder av 78 år.")] }
];
const AVISEN4 = alleT(AVIS4, `## Varmen sendte elevene hjem | 🌞 | 1
**Lillevik:** Alle elevene på Lillevik skole fikk fri klokka elleve i går. Grunnen var at det var 31 grader i klasserommene.

– Blyantene smeltet nesten, sier Aisha i 4B.

Rektor Jan Moe forteller at viftene var ødelagt. I dag kommer det nye.

Elevene brukte fridagen til å bade. De som ikke kunne gå hjem, fikk være på skolen. Der spylte vaktmesteren dem med hageslangen.
V: Hvorfor fikk elevene fri? | Det var for varmt | Det var ferie | Det brant // Det var 31 grader i klasserommene.
V: Hva var ødelagt? | viftene | vinduene | bussen // Rektor forteller at viftene var ødelagt.
V: Hva mener Aisha med «Blyantene smeltet nesten»? | At det var veldig varmt | At blyantene ble til suppe | At hun ikke ville skrive // Hun overdriver for å vise hvor varmt det var. // Kan en blyant av tre smelte?
V: Hva skjedde med dem som ikke kunne gå hjem? | De fikk være på skolen | De måtte vente på gata | De ble kjørt hjem // Der spylte vaktmesteren dem med hageslangen.
U: Fyll ut svarene på de viktige spørsmålene. | Hvor? [Lillevik/Oslo] ¶ Når? [i går/i morgen] ¶ Hva? Elevene fikk [fri/lekser] ¶ Hvorfor? Det var for [varmt/kaldt] // Nyheter svarer på hvem, hva, hvor, når og hvorfor.
## Katten Truls er på jobb | 🐈‍⬛ | 1.5
**Storby:** Den eldste ansatte på jernbanestasjonen er 14 år, har fire bein og får betalt i makrell.

Katten Truls kom på besøk for ti år siden og gikk aldri hjem. Nå har han eget navneskilt og sover i billettluka.

– Han er flink med kundene, sier stasjonssjef Reza Karimi. – Folk som er stresset fordi toget er forsinket, blir rolige når de får klø ham bak øret.

I forrige uke stoppet Truls trafikken i fire minutter. Han hadde lagt seg på rulletrappa.

– Det var varmt der, forklarer Karimi. – Han fikk bare en liten advarsel.
V: Hva får Truls i lønn? | makrell | penger | klør // «… får betalt i makrell.»
V: Hvor lenge har Truls vært på stasjonen? | ti år | 14 år | fire minutter // Han kom for ti år siden. 14 år er alderen hans.
V: Hvordan hjelper Truls kundene? | De blir rolige av å kose med ham | Han finner tingene som de har mistet | Han selger billetter // Det forteller stasjonssjefen.
V: Hvorfor skriver journalisten «den eldste ansatte»? | For å gjøre det morsomt | Fordi Truls er et menneske | Fordi han er sjefen // Vi tror først at det er et menneske, og så har han fire bein! // Hva trodde du før du leste «fire bein»?
P: Hva betyr tallene? | 14 = alderen til Truls | 10 = år på stasjonen | 4 = minutter trafikken sto // Finn hvert tall i teksten.
## Broren var brannmann i ti minutter | 🚒 | 2
**Nordbygda:** Det luktet svidd da Hannah Lie (9) kom hjem fra skolen på tirsdag. Røyken kom fra kjøkkenet.

– Lillebroren min hadde lagt brødskiva på komfyren i stedet for i brødristeren, forteller Hannah.

Hun skrudde av plata, tok broren i hånda og gikk ut. Så ringte hun 110. Da brannbilen kom, var alt over.

– Hun gjorde alt riktig, sier brannsjef Ingrid Sæther. – Først ut, så ringe. Ingen skal gå inn igjen for å hente ting.

Broren, Isak (5), fikk prøve hjelmen. Han var brannmann i ti minutter.

– Neste gang spiser jeg yoghurt, sier han.
V: Hva var grunnen til røyken? | ei brødskive på komfyren | en brødrister som var ødelagt | et stearinlys // Lillebroren hadde lagt skiva på komfyren.
R: Hva gjorde Hannah? | Skrudde av plata | Tok broren i hånda | Gikk ut | Ringte 110 // Brannsjefen sier at det var riktig rekkefølge.
V: Hva bør man **ikke** gjøre når det brenner? | gå inn igjen for å hente ting | ringe 110 | gå ut og vente på et trygt sted // Brannsjefen sier det rett ut.
V: Hvorfor passer det å slutte med det Isak sier? | Det er morsomt og viser at han har lært noe | Det er den aller viktigste opplysningen i saken | Det forklarer brannen // Avisa slutter ofte med noe som får oss til å smile. // Hvordan føltes det å lese den siste setningen?
T: Hvilket nummer ringer du når det brenner? | 110 | 1 1 0 // Brann 110, politi 112, ambulanse 113.
## Fant 200 år gammelt smør | 🧈 | 3
**Myrdal:** En familie som gravde i myra bak huset, fikk en overraskelse. En meter nede lå det en tretønne. Den var full av smør.

– Først trodde jeg det var stein, sier Olav Brekke. – Så kjente jeg lukta.

Museet mener at smøret er omtrent 200 år gammelt. I myra er det lite luft, og da råtner mat svært langsomt. Før kjøleskapene kom, kunne folk grave ned smør for å ta vare på det.

– Noen glemte vel hvor de hadde lagt det, sier arkeolog Nadia Omar og ler.

Har noen smakt?

– Bare hunden, sier Brekke. – Den vil gjerne ha mer.

Nå blir tønna utstilt på museet. Den står bak glass, både for å ta vare på den og på grunn av lukta.
V: Hva fant familien? | ei tønne med smør | en stein | et gammelt kjøleskap // Den lå en meter nede i myra.
V: Hvorfor var ikke smøret råtnet helt bort? | Det er lite luft i myra | Det var frosset | Det var laget av plast // «… da råtner mat svært langsomt.»
V: Hvorfor gravde folk ned smør i gamle dager? | De hadde ikke kjøleskap | De ville gjemme det for hunden | Smøret var stygt // Myra var kald og hadde lite luft, nesten som et kjøleskap. // Hvor har du smøret ditt?
V: Hvem vet mest om hvor gammelt smøret er? | arkeologen på museet | hunden | naboen // En arkeolog har studert gamle ting. // Hvem har dette som jobb?
V: Hva er de **to** grunnene til at tønna står bak glass? | for å beskytte den, og fordi den lukter | for at den skal bli varm, og fordi den er stygg | fordi den er dyr, og fordi den er tung // «… både for å ta vare på den og på grunn av lukta.» // Let etter ordet «både».
## 5000 briller på vei | 👓 | 3.5
**Hamna:** Da Selma Nguyen (10) fikk nye briller, lurte hun på hva som skjer med de gamle.

– De lå bare i en skuff, sier hun. – Det var jo ikke noe galt med dem. Det var øynene mine som hadde forandret seg.

Hun satte en eske i butikken der bestefar jobber, med lappen «Har du briller i skuffen?». Etter en uke var den full. Etter et år hadde hun esker i 60 butikker.

Nå er 5000 par på vei til folk som trenger dem. Optikere måler styrken på hvert par, og så blir de sendt til steder der briller er dyre.

– Mange voksne kan ikke jobbe fordi de ikke ser godt nok, forteller optiker Per Aune. – Et par brukte briller kan forandre livet deres.

Selma har fått en premie av kommunen. Den står i en skuff.

– Jeg trenger ikke se på den, sier hun. – Men det er fint å vite at den er der.
V: Hvordan begynte det? | Selma lurte på hva som skjer med gamle briller | Selma ville vinne en premie til hele klassen | En optiker ringte // Hennes egne lå i en skuff.
V: Hvorfor passet ikke de gamle brillene lenger? | Øynene hennes hadde forandret seg | De var knust | De var stygge og gammeldagse // Hun sier det selv.
V: Hva gjør optikerne med brillene? | måler styrken | maler dem | selger dem dyrt // Da vet de hvem brillene kan passe til.
V: Hvordan kan briller gjøre at noen får jobb? | Man kan ikke gjøre mange jobber hvis man ikke ser godt | Man må alltid ha på seg briller når man er på jobbintervju | Briller koster mye // «Mange voksne kan ikke jobbe fordi de ikke ser godt nok.» // Hvilke jobber trenger man å se godt til?
V: Hva forteller slutten om Selma? | Hun gjorde det ikke for å få en premie | Hun er misfornøyd med premien hun fikk | Hun har mistet premien // Den ligger i en skuff, som brillene gjorde. // Hva synes hun er viktigst, premien eller brillene?
M: Trykk på et **sitat** (noe en person har sagt). | Etter en uke var den full. | *– De lå bare i en skuff. | Nå er 5000 par på vei. | Selma har fått en premie av kommunen. // Tankestreken viser at noen snakker.
## Skal hunder få gå på kafé? | ☕ | 4
**Storby:** Kafé Kopp & Krum har satt opp et nytt skilt: *Hunder velkommen*. Det har delt byen i to.

– Endelig, sier Vera Holm (71). – Hunden min er den jeg spiser frokost med hver dag. Nå slipper hun å sitte ute i regnet.

Ved nabobordet sitter Tobias Lunde (24). Han er allergisk.

– Jeg pleide å komme hit for å lese, sier han. – Nå klør det i øynene etter ti minutter. Det finnes mange parker for hunder. Det finnes ikke så mange kafeer for meg.

Eieren, Mei Chen, er lei seg for at noen må velge et annet sted. Hun har fått en idé.

– Fra mandag er det hunder på ettermiddagen og ingen hunder før klokka tolv. Vi vasker godt hver kveld.

– Det er i hvert fall noe, sier Tobias.

– Da får vi spise lunsj i stedet for frokost, sier Vera. Hunden sier ingenting. Den har funnet en kanelbolle.
P: Hva mener de? | Vera = Fint at hunden får være med | Tobias = Allergikere trenger også et sted | Mei = Vi kan dele på tida // Alle tre har en grunn.
V: Hvorfor er Tobias imot? | Han er allergisk | Han er redd for hunder | Han liker ikke Vera // Det klør i øynene etter ti minutter.
V: Når kan Tobias komme uten å treffe hunder fra mandag? | klokka ti | klokka to | klokka fire // Ingen hunder før klokka tolv. // Når på dagen er hundene velkommen?
V: Hva er ideen til Mei et eksempel på? | en løsning der begge gir og får litt | at eieren alltid bestemmer til egen fordel | at Tobias vant // Det kalles å gå på kompromiss. // Fikk noen **alt** de ville?
V: Tar journalisten parti for noen? | Nei, begge sidene får forklare seg | Ja, Vera får si mest og får rett til slutt | Ja, for hunden // En god nyhetssak lar flere sider komme til orde. // Hvem får snakke i saken?
M: Trykk på det **beste argumentet** til Tobias. | *«Det finnes mange parker for hunder. Det finnes ikke så mange kafeer for meg.» | «Jeg pleide å komme hit for å lese.» | «Det er i hvert fall noe.» // Han sammenligner hva de to har å velge mellom. // Hvilken setning gir en grunn som gjelder for flere enn ham?
## Reporteren spør: Hva er du redd for? | 🎤 | 4.5
**Vi spurte fire tilfeldige på torget. Svarene overrasket oss.**

**Hedda (8):** – At vannet i dusjen skal bli kaldt mens jeg har såpe i håret.

**Bilal (43), gravemaskinfører:** – Høyder. Folk ler, for jeg sitter jo i en maskin på tjue tonn. Men be meg klatre i en stige, og jeg begynner å skjelve.

**Astrid (86):** – Før var jeg redd for nesten alt. Så ble jeg gammel og fant ut at det meste jeg gruet meg til, aldri skjedde. Nå er jeg mest redd for å gå tom for kaffe.

**Noah (12):** – At noen skal lese det jeg sier i avisa. (Han lo da han sa det, men etterpå kom han tilbake og spurte om vi kunne skrive bare «gutt, 12».)

*Noah ombestemte seg til slutt. «Det er greit», sa han. «Kanskje det er noen andre som er redd for det samme.»*
V: Hva er Bilal redd for? | høyder | gravemaskiner | at folk ler // Han skjelver i en stige.
V: Hvorfor synes folk det er morsomt med Bilal? | Han kjører en svær maskin, men er redd for en stige | Han sier vitser hver gang han møter noen på jobben | Han er redd for kaffe // To ting som ikke ser ut til å passe sammen, kan bli morsomt. // Hvilke to ting er så ulike?
V: Hva har Astrid lært av å bli gammel? | Det meste vi gruer oss til, skjer aldri | Kaffe er farlig | Man blir mer og mer redd med årene // Hun sier det rett ut.
V: Hvorfor fikk navnet til Noah være med til slutt? | Han håpet at det kunne hjelpe andre | Avisa bestemte det uten å spørre ham | Han glemte å si fra // «Kanskje det er noen andre som er redd for det samme.» // Hva sa han i den siste setningen?
V: Hvem er modigst, og hvorfor? Hvilket svar passer best med teksten? | Noah, fordi han gjorde det han var redd for | Hedda, fordi hun dusjer hver eneste morgen | Bilal, fordi han kjører tung maskin // Å være modig er å gjøre noe selv om man er redd. // Hvem gjorde noe han egentlig ikke turte?
S: Hva slags svar er det? | mest på tull: kaldt vann i dusjen; tom for kaffe | mest på alvor: stiger; at noen leser det jeg sier // Noen svarer lett, og noen svarer ærlig. // Hva kan man skjelve av på ordentlig?
## Rettelse: Det var ikke en krokodille | 🐊 | 5
**I gårsdagens avis skrev vi at det var sett en krokodille i Lillevann. Det var feil. Her er historien om hvordan det kunne skje.**

Klokka 18.10 i forgårs ringte en mann til avisa. Han hadde sett «noe langt og grønt med tenner». Journalisten vår snakket med to til på stranda. Den ene hadde hørt om det av den første. Den andre hadde hørt det av henne.

Vi skrev: «Tre personer har sett krokodille.» Det var ikke sant. **Én** person hadde sett noe. To hadde hørt om det.

I går dro brannvesenet opp en oppblåsbar badekrokodille. Eieren er seks år og svært glad for å få den igjen.

Vi burde ha spurt: *Har du sett det selv?* Vi burde ha ventet med å skrive til vi visste mer. Men vi ville være først, og da ble vi først med noe som var galt.

Vi beklager, særlig til dem som avlyste bursdagen på stranda.

*Redaktøren*
V: Hvor mange hadde **selv** sett noe i vannet? | én | tre | to // To hadde bare hørt om det. // Hvem hadde den andre og den tredje hørt det av?
V: Hva var det egentlig? | et badeleketøy | en krokodille | en gjedde // Brannvesenet dro opp en oppblåsbar badekrokodille.
R: Hvordan spredte feilen seg? | En mann ser noe i vannet. | Han forteller det til en på stranda. | Hun forteller det til en til. | Avisa skriver at tre har sett det. // Én person ble til tre på veien.
V: Hvilket spørsmål burde journalisten ha stilt? | Har du sett det selv? | Hvor gammel er du? | Liker du å bade? // Da ville det ha kommet fram at bare én hadde sett noe.
V: Hvorfor gjorde avisa feilen? | De ville være raskere enn de andre | De ville lure leserne til å bade der | De likte ikke krokodiller // «Men vi ville være først …» // Hva hadde de dårlig tid til?
V: Hva sier det om avisa at den trykker en rettelse? | Den tar ansvar når den gjør feil | Den er alltid dårlig | Den synes at det var en morsom spøk // En kilde du kan stole på, sier fra når den tar feil. // Hva ville vært verre enn å si fra?
`);
ferdighet({
  id: "l4-avis", fag: "lesing", trinn: 4, kap: "Fakta og nyheter", navn: "Nyheter og intervjuer", ikon: "📰", om: "Les avisa: ei ku på skinnene, et sverd på jordet og ei bestemor på rullebrett.", lang: true,
  forklar: () => [
    { t: "Avisa forteller om noe som har **skjedd**. Øverst står **overskriften**. Den skal gjøre deg nysgjerrig.", f: side(["120 passasjerer kom for sent …"], { tittel: "Ku stoppet toget" }) },
    { t: "Under kommer **ingressen**, ofte med tykk skrift. Der står det aller viktigste.", f: side([["Ei ku på vandring gjorde at 120"], ["passasjerer kom for sent på jobb."]], { tittel: "Ku stoppet toget", d: .5 }) },
    { t: "En god nyhet svarer på fem spørsmål: **hvem, hva, hvor, når** og **hvorfor**.", f: F.brikker(["hvem", "hva", "hvor", "når", "hvorfor"], { s: 19 }) },
    { t: "En strek (–) foran setningen betyr at **noen snakker**. Etterpå står det hvem.", f: side([["– Hun bare sto der og tygde,"], "forteller togfører Samira Haugen."], { d: .7 }) },
    { t: "I et **intervju** stiller journalisten spørsmål, og en annen svarer.", f: snakk([["🎤", "Er du aldri redd?"], ["🤿", "Jo, for skilpadder!"]]) }
  ],
  oppgave: (n, r) => lesG(AVISEN4, n, r)
});

const BRUK4 = [
  { t: "Robotstøvsugeren Støvball 3", e: "🤖", x: "**Før første gang**\nLad roboten i fire timer. Lampa lyser rødt mens den lader, og grønt når den er klar.\n\n**Slik starter du**\n1. Rydd bort leker, ledninger og sokker fra gulvet.\n2. Sett roboten midt på gulvet.\n3. Trykk én gang på PÅ. Trykk to ganger hvis du vil ha stille gang.\n4. Roboten finner selv tilbake til laderen.\n\n**Hvis noe er galt**\n**Roboten går i ring:** Det sitter hår i det venstre hjulet. Ta det ut.\n**Roboten piper tre ganger:** Støvbeholderen er full. Tøm den.\n**Roboten står stille og blinker blått:** Den sitter fast. Løft den opp og sett den ned et annet sted.\n\n**Advarsel:** Roboten tåler ikke vann. Den skal aldri brukes på badet eller ute.", sp: [V("Lampa lyser **rødt**. Hva betyr det?", "Den lader", "Den er klar|Den er full", "Det står: «Lampa lyser rødt mens den lader.»"), V("Roboten piper tre ganger. Hva gjør du?", "Tømmer støvbeholderen", "Setter den til lading|Vasker den med vann", "Tre pip betyr at støvbeholderen er full."), V("Babyen sover. Hvordan starter du roboten?", "Trykker to ganger på PÅ", "Trykker én gang på PÅ|Bærer den til badet", "To trykk gir **stille gang**.", "Hva trenger du når babyen sover?"), V("Hvor kan du **ikke** bruke den?", "På badet", "I stua|På soverommet", "Den tåler ikke vann."), V("Hvorfor må du rydde bort sokker først?", "Roboten kan sette seg fast i dem", "Roboten vasker sokkene i stedet|Sokker er dyre", "Leker, ledninger og sokker kan sette seg fast.")] },
  { t: "Hodelykta Lynx", e: "🔦", x: "**Bryteren har fire trinn:**\n1 trykk: svakt lys (varer 40 timer)\n2 trykk: sterkt lys (varer 5 timer)\n3 trykk: rødt lys, så du ikke blender andre\n4 trykk: av\n\n**Blinkende nødlys:** Hold knappen inne i tre sekunder.\n\n**Batteri:** Åpne lokket bak med en mynt. Legg i tre batterier. Pluss (+) skal peke mot lampa. Batteriene varer kortere i kulda. Ha derfor lykta innenfor jakka når du ikke bruker den om vinteren.\n\n**Viktig**\nSe aldri rett inn i det sterke lyset.\nLykta tåler regn, men den kan ikke være med under vann.\nGamle batterier skal **ikke** i søpla. Lever dem i butikken.", sp: [{ type: "tall", sp: "Hvor mange ganger trykker du for å få rødt lys?", svar: 3, maks: 1, hint: "Se i lista øverst.", losning: "3 trykk gir rødt lys." }, V("Du skal på en lang tur og vil spare batteriet. Hva velger du?", "Svakt lys", "Sterkt lys|Nødlys", "Svakt lys varer i 40 timer. Sterkt lys varer bare i 5."), V("Hva betyr det å **blende** noen?", "Å lyse dem i øynene så de ikke ser", "Å blande dem sammen med noen andre|Å gi dem lykta", "Rødt lys er mildere for øynene."), V("Hvorfor skal lykta være innenfor jakka om vinteren?", "Batteriene varer lenger når de er varme", "Så lykta ikke blir stjålet mens du går|Så den ikke blir våt", "Det står: «Batteriene varer kortere i kulda.»"), V("Hvor skal de gamle batteriene?", "Til butikken", "I søpla|I vannet", "Det står helt til slutt.")] },
  { t: "Slik setter du opp teltet", e: "⛺", x: "**I posen:** innertelt, yttertelt, to lange stenger, tolv plugger og fire snorer\n\n1. Finn et flatt sted. Fjern steiner og kongler. Ikke velg en grop, for der samler regnvannet seg.\n2. Bre ut innerteltet, og fest en plugg i hvert hjørne.\n3. Sett sammen stengene. **Skyv** dem gjennom kanalene. Drar du, går de fra hverandre.\n4. Reis teltet. Dette går lettest når dere er to.\n5. Legg ytterteltet over. Døra skal vende bort fra vinden.\n6. Stram snorene.\n\n**Når du pakker sammen:** Ryst teltet, og la det tørke. Et vått telt som ligger i posen, begynner å mugne.\n\n**Mangler det noe?** Send oss et bilde av det du har. Vi sender deg delene gratis de to første årene.", sp: [V("Hvorfor er en grop et dårlig sted?", "Regnvannet samler seg der", "Det er for mye vind|Det er for mange steiner", "Det står i punkt 1."), V("Hva skjer hvis du **drar** i stengene?", "De går fra hverandre", "Teltet blir større|De knekker alltid", "Du skal skyve dem gjennom kanalene."), V("Hvilken vei skal døra være?", "Bort fra vinden", "Mot vinden|Mot veien", "Det står i punkt 5. Da blåser det ikke rett inn."), { type: "tall", sp: "Du bruker fire plugger i punkt 2. Hvor mange er igjen?", svar: 8, maks: 2, hint: "Hvor mange plugger ligger det i posen?", losning: "Det er tolv plugger i posen. 12 − 4 = **8**." }, V("Hvorfor skal teltet tørke før du pakker det bort?", "Ellers mugner det", "Ellers krymper det|Ellers blir det for tungt å selge", "Det står under «Når du pakker sammen».")] },
  { t: "Regler: Reven og hønene", e: "🐔", x: "**Et spill for to. Tid:** cirka ti minutter\n\n**Du trenger:** et rutebrett med 8 x 8 ruter, én svart brikke (reven) og tolv hvite brikker (hønene).\n\n**Start:** Hønene stilles opp på de tolv svarte rutene nærmest den ene spilleren. Reven velger selv en svart rute på motsatt side.\n\n**Slik flytter dere**\nReven begynner. Alle brikker går på skrå, én rute om gangen.\nReven kan gå både fram og tilbake.\nHønene kan bare gå framover.\nReven kan hoppe over ei høne hvis ruta bak er tom. Da er høna tatt ut av spillet.\n\n**Hvem vinner?**\nReven vinner når det er færre enn fire høner igjen.\nHønene vinner når reven ikke kan flytte.\n\n**Tips til hønene:** Hold dere tett sammen!", sp: [V("Hvem begynner?", "Reven", "Hønene|Den yngste", "Det står: «Reven begynner.»"), V("Hva kan reven gjøre som hønene ikke kan?", "Gå bakover", "Gå på skrå|Gå én rute", "Reven kan gå både fram og tilbake. Hønene kan bare gå framover."), V("Det er **tre** høner igjen. Hvem har vunnet?", "Reven", "Hønene|Ingen ennå", "Tre er færre enn fire. Da vinner reven.", "Hva betyr «færre enn fire»?"), V("Hvorfor bør hønene holde seg tett sammen?", "Da er det ingen tom rute å hoppe til", "Da holder de varmen gjennom hele natta|Da går de fortere", "Reven kan bare hoppe hvis ruta bak høna er tom."), V("Hvordan kan hønene vinne?", "Ved å stenge reven inne", "Ved å ta reven|Ved å nå fram til kanten", "Hønene vinner når reven ikke kan flytte.")] },
  { t: "Vekkerklokka Hanegal", e: "⏰", x: "**Stille klokka:** Hold KLOKKE inne til tallene blinker. Trykk på PLUSS eller MINUS. Trykk på KLOKKE en gang til når tida er riktig.\n\n**Stille vekking:** Hold VEKK inne til du ser ei lita bjelle. Velg tid med PLUSS og MINUS. Trykk på VEKK igjen.\n\n**Når klokka ringer**\nTrykk på hodet til hanen, så får du ti minutter til. Dette kan du gjøre tre ganger. Etter det må du trykke på **begge føttene samtidig** for å få den stille.\n\n**Bare på hverdager?** Trykk på VEKK to ganger. Da ringer den ikke lørdag og søndag.\n\n**Ofte stilte spørsmål**\n«Hanen galer om kvelden!» Du har trolig byttet om morgen og kveld. Sjekk at det står 07.00 og ikke 19.00.\n«Skjermen er svart.» Skift batteri. Klokka må stilles på nytt etterpå.", sp: [V("Hvilken knapp bruker du for å bestemme når du skal vekkes?", "VEKK", "KLOKKE|Hodet til hanen", "Det står under «Stille vekking»."), V("Du vil sove ti minutter til. Hva gjør du?", "Trykker på hodet til hanen", "Trykker på føttene|Tar ut batteriet", "Hodet gir ti minutter til."), V("Hva skjer hvis du trykker på VEKK to ganger?", "Den ringer ikke i helga", "Den ringer to ganger|Den slår seg av for alltid", "Da ringer den bare på hverdager."), V("Du har fått ti minutter ekstra tre ganger. Hva må du gjøre nå?", "Trykke på begge føttene", "Trykke på hodet igjen|Ringe butikken", "Hodet virker bare tre ganger."), V("Skjermen var svart, og du har skiftet batteri. Hva må du huske?", "Å stille klokka på nytt", "Å lade den|Å kjøpe en ny hane neste gang", "Det står helt til slutt.")] },
  { t: "Lånekort på biblioteket", e: "📚", x: "**Slik får du lånekort**\nDu må ha fylt seks år. Ta med en voksen første gang, så lager vi kortet mens dere venter. Det er gratis.\n\n**Slik låner du**\n1. Legg kortet på den grønne plata.\n2. Legg alle bøkene i en bunke ved siden av. Maskinen ser hele bunken.\n3. Se på skjermen at antallet stemmer.\n4. Trykk FERDIG, og ta kvitteringen.\n\n**Hvor lenge?**\nBøker: fire uker\nFilmer og spill: én uke\nDu kan låne én gang til hvis ingen andre venter på boka.\n\n**Kom du for sent?** Barn betaler ikke gebyr. Men blir boka borte, må den erstattes.\n\n**Mistet kortet?** Si fra med en gang, så ingen andre kan låne på det.", sp: [V("Hva trenger du første gang?", "En voksen", "Penger|Ei bok", "Det står: «Ta med en voksen første gang.»"), V("Du låner et spill. Når må du levere det?", "Etter én uke", "Etter fire uker|Neste dag", "Filmer og spill kan du ha i én uke."), V("Når kan du **ikke** låne boka én gang til?", "Når noen andre venter på den", "Når det er lørdag|Når du er yngre enn tolv år", "Du kan låne den igjen «hvis ingen andre venter på boka»."), V("Hva betyr det at boka må **erstattes**?", "At du må betale eller skaffe en ny", "At den må leses om igjen fra starten|At den må lappes", "Er boka borte, må biblioteket få en ny."), V("Hvorfor bør du si fra med en gang hvis kortet er borte?", "Andre kan låne på det", "Det koster mye å låne bøker|Bøkene blir borte", "Det står helt til slutt.")] }
];
const BRUKSTEKST4 = alleT(BRUK4, `## Lapp på kjøleskapet | 📝 | 1
Hei, Aksel!

Jeg er hjemme klokka fem. Du må:

1. Gi katten mat. **Én** boks, ikke to! Den lurer deg.
2. Henge opp klærne som ligger i vaskemaskinen.
3. Ta kjøttdeigen ut av fryseren.

Er du sulten, er det grøt i den blå bollen. **Ikke** spis kaka! Den er til mormor.

Nøkkelen til boden henger bak døra.

Klem fra mamma
V: Når kommer mamma hjem? | klokka fem | klokka to | klokka ett // Det står i den første setningen.
V: Hva kan Aksel spise? | grøt | kaka | kjøttdeig // Grøten er i den blå bollen. Kaka er til mormor.
V: Hvor er nøkkelen til boden? | bak døra | i den blå bollen | i fryseren // Det står nederst på lappen.
V: Hvorfor skriver mamma «Den lurer deg»? | Katten later som om den ikke har fått mat | Katten gjemmer boksen så ingen finner den | Katten kan snakke // Derfor er det viktig med **én** boks. // Hvordan får en katt mat to ganger?
S: Hva skal Aksel gjøre, og hva skal han ikke gjøre? | gjøre: mate katten; henge opp klær; ta ut kjøttdeig | ikke gjøre: spise kaka // De tre oppgavene har tall foran.
## Åpningstider på svømmehallen | 🏊 | 1.5
**Velkommen til Bølgen bad!**

Mandag: stengt (vi vasker)
Tirsdag–fredag: 15.00–20.00
Lørdag og søndag: 10.00–16.00

**Priser**
Voksen: 90 kr
Barn 3–15 år: 50 kr
Barn under 3 år: gratis

**Husk**
Barn under 10 år må ha med en voksen.
Alle må dusje uten badetøy før de bader.
Siste inngang er en time før vi stenger.
V: Når kan du ikke bade? | på mandag | på søndag | på tirsdag // På mandag vasker de.
V: Hva koster det for et barn på ni år? | 50 kr | 90 kr | ingenting // Ni år ligger mellom 3 og 15.
V: Hvor mye koster det for én voksen og ett barn på sju? | 140 kr | 90 kr | 100 kr // 90 + 50 = 140. // Du må legge sammen to tall.
V: Det er lørdag. Når må du senest komme for å slippe inn? | klokka 15 | klokka 16 | klokka 20 // De stenger klokka 16, og siste inngang er en time før. // Finn først når de stenger på lørdag.
J: Kan Leah på ni år bade der alene? | Nei // Barn under 10 år må ha med en voksen.
J: Kan du bade klokka 11 på en onsdag? | Nei // På onsdag åpner de ikke før klokka 15.
## Plante som ikke dør | 🪴 | 2
**Gratulerer med din nye kaktus!**

**Vann:** Én gang i måneden om sommeren. Nesten aldri om vinteren. De fleste kaktuser dør fordi de får for **mye** vann, ikke for lite.

**Lys:** Så mye som mulig. Sett den i vinduet.

**Jord:** Den må være sandete. Vannet skal renne rett gjennom.

**Ny potte:** Hvert tredje år. Bruk hansker. Eller brett ei avis rundt kaktusen og hold i den.

**Blomster:** Hvis du er snill og tålmodig, kan den blomstre en gang. Hvis den gjør det: Ring til noen og fortell det!
V: Hvorfor dør de fleste kaktuser? | De får for mye vann | De får for lite vann | De får for mye lys // Det står under **Vann**.
V: Hvor bør kaktusen stå? | i vinduet | i kjelleren | på badet // Den vil ha så mye lys som mulig.
V: Hva kan du bruke hvis du ikke har hansker? | ei avis | en ny potte | sand // Brett avisa rundt kaktusen og hold i den.
V: Hvor ofte skal den ha ny potte? | hvert tredje år | hver måned | tre ganger i året // Det står under **Ny potte**.
V: Hvorfor skal du ringe til noen hvis den blomstrer? | Fordi det er sjelden og fint | Fordi det er farlig | Fordi den må ha hjelp av en gartner // Forfatteren er litt morsom her. // Hvor ofte tror du at det skjer?
## Brettspillet Stormøya | 🎲 | 3
**2–4 spillere. Tid: omtrent 30 minutter.**

**Målet:** Å få hele laget trygt hjem før stormen når øya. Dere spiller sammen! Enten vinner alle, eller så taper alle.

**Slik gjør dere:**
1. Yngste spiller begynner.
2. Kast terningen, og flytt like mange felt.
3. Lander du på et **blått** felt, trekker du et stormkort og flytter skyen ett hakk fram.
4. Lander du på et **grønt** felt, kan du gi en medspiller to ekstra steg.
5. Får du en sekser, kan du velge: Kast en gang til, **eller** flytt skyen ett hakk tilbake.

**Slutt:** Spillet er over når alle er i havna, eller når skyen kommer til felt 12.
V: Hva er målet? | Å få alle hjem før stormen | Å komme først | Å samle flest kort før tida er ute // Alle vinner eller taper sammen.
V: Hva skjer på et blått felt? | Du trekker et stormkort | Du gir bort to steg | Du kaster en gang til // Det står i punkt 3.
V: Hvem har tapt hvis skyen kommer til felt 12? | alle | den yngste | den som kastet sist // «Enten vinner alle, eller så taper alle.» // Hvordan er dette spillet annerledes enn mange andre?
V: Du får en sekser. Skyen er på felt 11. Hva er nok lurest? | flytte skyen tilbake | kaste terningen en gang til | trekke et kort // Ett hakk til, og spillet er slutt! // Hva skjer på felt 12?
F: Hva kan du gjøre når du får en sekser? | kaste en gang til | flytte skyen ett hakk tilbake || gi bort kortene dine | hoppe over neste spiller // Du må velge én av dem.
## Vaskelapp på en ullgenser | 🧶 | 3.5
**100 % ull. Les dette, ellers får du en genser til en dukke!**

🌡️ Vask på **30 grader**, ullprogram.
🧴 Bruk **ullvaskemiddel**. Vanlig vaskemiddel sliter på ull.
🌀 **Ikke** tørketrommel.
🧺 Legg genseren **flatt** til tørk. Henger du den opp, blir den lang som en kjole.
🌬️ Lukter den litt? **Heng den ute i frisk luft over natta.** Ull trenger sjelden vask.

*Flekk? Ta den med kaldt vann med en gang.*
V: Hvilken temperatur skal genseren vaskes på? | 30 grader | 60 grader | 100 grader // 100 er prosenten med ull, ikke temperaturen.
V: Hva mener lappen med «en genser til en dukke»? | at genseren kan krympe | at den er strikket til et lite barn | at du får en gave // Ull krymper når den blir vasket for varmt. // Hvor stor er en dukkegenser?
V: Genseren lukter litt av bål. Hva bør du gjøre først? | henge den ute over natta | vaske den på 60 | legge den i tørketrommelen // Ull trenger sjelden vask.
V: Hva kan skje hvis du henger den opp våt? | Den blir for lang | Den krymper | Den mister fargen // «… blir den lang som en kjole.»
V: Hvorfor er noen av ordene i fet skrift? | De er viktigst å få med seg | De er vanskelige å skrive | De er morsomme // Mange leser bare det som er uthevet. // Hva skjer hvis du bare leser de fete ordene?
P: Hva fører til hva? | for varm vask = genseren krymper | henge den våt på snora = genseren blir lang | frisk luft = lukta forsvinner // Lappen sier det på en morsom måte. // Les hver linje, og spør: Hva skjer da?
## Beskjed om skoleturen | 🎒 | 4
**Til alle i 4. trinn og foresatte**

Torsdag 12. juni går turen til Fuglevannet.

**Oppmøte:** Skolegården kl. 08.15. Bussen går kl. 08.30 og venter **ikke**.
**Hjemkomst:** ca. kl. 14.45. Merk at det er 45 minutter senere enn vanlig.

**Ta med:** matpakke, vannflaske, skift, regntøy og noe å sitte på. Badetøy for dem som vil bade. Skolen har med redningsvester.

**La være hjemme:** mobil, godteri og leker. Unntak: Alle kan ha med **én** kortstokk.

**Allergi eller medisin?** Gi beskjed til Kari innen **mandag 9. juni**, også om dere har sagt det før.

**Ved tordenvær** flytter vi turen til torsdagen etter. Da får dere melding på onsdag kveld.
V: Når går bussen? | 08.30 | 08.15 | 14.45 // Oppmøtet er 08.15, men bussen går 08.30.
V: Når er skoledagen ferdig **vanligvis**? | kl. 14.00 | kl. 14.45 | kl. 15.30 // 14.45 er 45 minutter senere enn vanlig. // Du må regne litt. Hvor mye senere er det?
S: Hva skal du ha med? | ta med: regntøy; én kortstokk | la være hjemme: mobil; godteri | skolen har det: redningsvester // Se under hver overskrift. // Én av tingene står under «Unntak».
V: Pappa har sagt fra om allergien i høst. Må han si det igjen? | Ja, innen 9. juni | Nei, det holder å si det én gang | Ja, på turdagen // «… også om dere har sagt det før.»
V: Hvilken dag går turen hvis det blir torden den 12.? | 19. juni | 13. juni | 9. juni // Torsdagen etter er sju dager senere: 12 + 7 = 19. // Hvor mange dager er det mellom to torsdager?
V: Hvorfor står det «ca.» foran tida for hjemkomst? | De vet ikke helt sikkert når bussen er framme | Læreren har glemt å spørre sjåføren | Fordi det er en bestemt tid // **Ca.** er en forkortelse for cirka: omtrent. // Hva kan gjøre at bussen blir litt sein?
## Slik melder du fra om hull i veien | 🚧 | 4.5
**Har du sett et hull i veien, en lyktestolpe uten lys eller et knust busskur? Si fra til kommunen!**

**Steg 1.** Er det **farlig akkurat nå**, for eksempel en strømledning på bakken? Ikke fyll ut skjemaet. Ring vakttelefonen med en gang, og hold deg unna.

**Steg 2.** Ellers går du til nettsida og velger *Meld feil*.

**Steg 3.** Sett en nål i kartet. Kan du ikke det, skriver du gata og nærmeste husnummer.

**Steg 4.** Beskriv feilen kort. Skriv hva du **ser**, ikke hvem du tror har gjort det.

**Steg 5.** Legg gjerne ved et bilde. Pass på at det ikke er **mennesker** eller **bilskilt** på det.

**Hva skjer så?** Du får et saksnummer. Med det kan du følge saken. Vi svarer innen fem dager. Du kan melde fra uten å oppgi navn, men da kan vi ikke spørre deg om mer.
V: Du ser en strømledning som ligger på bakken. Hva gjør du? | ringer og holder deg unna | fyller ut skjemaet | tar et bilde på nært hold // Det er farlig. Da gjelder steg 1. // Hvilket steg handler om fare?
V: Hvilken melding følger reglene best? | «Lampa ved Storgata 4 lyser ikke.» | «Noen bråkmakere har knust lampa.» | «Det er noe feil et sted.» // Skriv hva du ser, og hvor. Ikke gjett på hvem. // Se på steg 3 og 4.
V: Hvorfor skal det ikke være mennesker på bildet? | De har ikke sagt ja til å være med | Bildet blir for stort til å sendes inn | De står i veien for hullet // Det handler om **personvern**. // Ville du ha likt å være på bildet uten å vite det?
V: Hva er ulempen med å melde fra uten navn? | Kommunen kan ikke spørre deg om mer | Du får ikke lov til å bruke kartet | Det koster penger // Det står i den siste setningen.
V: Hva kan du bruke saksnummeret til? | følge med på saken | ringe til kommunen | finne veien // «Med det kan du følge saken.»
## Kvittering fra Hjørnebutikken | 🧾 | 2.5
**HJØRNEBUTIKKEN**
Tirsdag 4. mars, kl. 16.12

Melk, 2 stk. … 44 kr
Brød … 38 kr
Epler, 1 kg … 30 kr
Lyspære … 45 kr
Pant … −12 kr

**Å betale: 145 kr**
Kontant 200 kr
Tilbake 55 kr

*Ta vare på kvitteringen. Du kan bytte varer innen 30 dager, men ikke mat.*
V: Hva kostet brødet? | 38 kr | 44 kr | 30 kr // Finn varen til venstre og prisen til høyre.
V: Hva koster **én** melk? | 22 kr | 44 kr | 2 kr // To melk koster 44 kr. Halvparten er 22. // Hvor mange melk er kjøpt?
V: Hvorfor står det minus foran 12 kr? | Kunden fikk penger for tomme flasker | Butikken regnet feil og må rette det | Eplene var billige // **Pant** er penger du får tilbake for flasker og bokser. // Hva får du når du leverer tomflasker?
V: Hva kan kunden bytte etter to uker? | lyspæra | brødet | eplene // Mat kan ikke byttes. // Hvilken av varene er ikke mat?
V: Når på dagen ble det handlet? | på ettermiddagen | på morgenen | om natta // Klokka 16.12 er litt over fire på ettermiddagen.
`);
ferdighet({
  id: "l4-bruk", fag: "lesing", trinn: 4, kap: "Fakta og nyheter", navn: "Bruksanvisninger", ikon: "🛠️", om: "Hva gjør du når robotstøvsugeren går i ring? Finn svaret fort.", faa: 6, lang: true,
  forklar: () => [
    { t: "En **bruksanvisning** leser du ikke fra start til slutt. Du **slår opp** det du trenger.", f: kort([["❓", "problem"], "→", ["🔎", "let"], "→", ["✅", "gjør det"]], { s: 21 }) },
    { t: "Se på **overskriftene** først. De er som skilt på en vei.", f: F.brikker(["Slik starter du"], { s: 22, farger: ["gronn"] }) + F.brikker(["Hvis noe er galt"], { s: 22, farger: ["bla"] }) + F.brikker(["Advarsel"], { s: 22 }) },
    { t: "Eksempel: Roboten **piper tre ganger**. Da går du rett til «Hvis noe er galt» og leter etter ordet **piper**.", f: side(["Går i ring: Ta ut håret.", ["Piper tre ganger: Tøm beholderen."], "Blinker blått: Løft den opp."], { tittel: "Hvis noe er galt" }) },
    { t: "Legg merke til **hvis**, **når** og **aldri**. De små ordene er de viktigste!", f: F.brikker(["hvis", "når", "aldri"], { s: 26 }) },
    { t: "Pass på: Les hele punktet. «Trykk **to** ganger» er ikke det samme som «trykk **én** gang».", f: snakk([["🧒", "Jeg trykket fem ganger!"], ["🤖", "PIP PIP PIP PIP PIP"]]) }
  ],
  oppgave: (n, r) => lesG(BRUKSTEKST4, n, r)
});

/* ---------- Tenk over teksten ---------- */
// avsnitt | hovedtanke | bare en detalj | ikke riktig
const HOVED4 = linjer(`Snø er gøy! Du kan lage snømann. Du kan ake ned bakken. Du kan lage engler i snøen.|Snø er gøy|Bakken er bratt|Engler er hvite
Hønene våre har navn. Den hvite heter Sky. Den brune heter Kakao. Den svarte heter Natt, for hun er alltid trøtt.|Alle hønene våre har navn|Den svarte høna er alltid trøtt|Hønene legger egg
Jeg sover aldri alene. Kosekaninen ligger på puta. Bamsen ligger ved føttene. Under dyna ligger det en dinosaur.|Jeg har mange kosedyr i senga|Det ligger en dinosaur under dyna|Puta er myk
Tannlegen er ikke skummel. Hun forteller hva hun skal gjøre. Hun er forsiktig. Og til slutt får du velge en liten ring.|Det er trygt hos tannlegen|Du får en liten ring til slutt|Tannlegen har ring
Epler kan bli til mye. Du kan lage saft, syltetøy og kake av dem. Eller du kan spise dem akkurat som de er.|Epler kan brukes på mange måter|Man kan lage syltetøy av epler|Epler vokser på trær
Vinden er en god hjelper. Den tørker klærne på snora. Den får dragen til å fly. Den skyver seilbåten over sjøen.|Vi kan ha nytte av vinden|Dragen flyr|Vinden er alltid kald og sterk
Maur er sterke. En maur kan bære noe som er mange ganger tyngre enn den selv. Var du like sterk, kunne du løftet en bil!|Maur er svært sterke|Biler er tunge|Maur er de største dyrene i skogen
Hunder snakker med hele kroppen. Logrer de, er de ofte glade. Legger de ørene bakover, kan de være redde. Viser de tenner, bør du holde avstand.|Hunder viser hva de føler med kroppen|Hunder har tenner|Alle hunder er farlige når de logrer
Det er lurt å spise frokost. Da får du krefter til å lære og leke. Uten mat blir mange trøtte og sure før klokka er elleve.|Frokost gir deg krefter til dagen|Noen er sure før klokka er elleve|Barn liker ikke frokost
Bestefar har samlet på rare ting hele livet. Han har 40 klokker som ikke går, en støvel fra 1920 og en tann han påstår er fra en ulv.|Bestefar har en samling av rare ting|Den gamle støvelen til bestefar er fra 1920|Bestefar reparerer klokker
Regnskogen er full av liv. Mer enn halvparten av alle slags dyr og planter på land bor der. Mange av dem har vi ikke funnet ennå.|Det finnes veldig mange arter i regnskogen|Det regner i skogen|Alle dyrene i regnskogen ble funnet for lenge siden
Før måtte folk vaske klær for hånd i kaldt vann. Det tok en hel dag og ga såre hender. Vaskemaskinen ga folk mye mer fritid.|Vaskemaskinen gjorde livet lettere|Vannet var kaldt|Folk vasket aldri klær før i tida
Refleks kan redde liv. Uten refleks ser bilføreren deg først når du er veldig nær. Med refleks synes du på lang avstand.|Refleks gjør deg synlig i mørket|Biler har lys|Det er farligst å gå ute om dagen
Mange tror at flaggermus er blinde. Det er de ikke. De ser ganske bra, men i mørket bruker de ørene for å finne fram.|Flaggermus er ikke blinde|Det er mørkt om natta|Flaggermus kan ikke høre
Tomta bak skolen var full av søppel. Så ryddet 5. trinn der hver fredag i ett år. Nå er det en park med benker, trær og en liten dam.|Elevene gjorde en søppeltomt om til en park|Det er en dam i parken|Skolen kaster søppel på tomta
Latter er smittsomt. Når noen ler, får vi lyst til å le selv. Det skjer til og med når vi ikke vet hva de ler av!|Vi ler lett når andre ler|Noen vet ikke hva de ler av|Man blir syk av å le
Kaktusen er bygd for ørkenen. Den tykke stammen lagrer vann. Piggene holder tørste dyr unna, og røttene suger opp selv det minste regnet.|Kaktusen er laget for å klare seg med lite vann|Kaktusen har pigger|Kaktusen trenger mye regn
Søsteren min sier at hun hater fotball. Men hun ser alle kampene, kan navnet på hver spiller og roper høyere enn pappa når det blir mål.|Søsteren min liker egentlig fotball|Pappa roper høyt når det blir mål|Søsteren min spiller på et lag
Plast forsvinner ikke. En pose som havner i sjøen, blir revet i små biter. Bitene blir spist av fisk og fugler, som kan bli syke.|Plast i havet skader dyr|Poser i sjøen kan rives i biter|Fisk liker plast
Å øve på noe er som å gå på tur. De første skrittene er tyngst. Men plutselig snur du deg og ser hvor langt du er kommet.|Å øve er tungt først, men du kommer framover|Man bør gå mange turer|Det er best å gi opp tidlig
Bier er viktigere enn mange tror. De tar med seg pollen fra blomst til blomst. Uten dem ville vi fått langt færre epler, bær og nøtter.|Vi trenger bier for å få mye av maten vår|Bier flyr fra blomst til blomst med pollen|Bier spiser opp eplene våre
Det er ikke så lett å være eldst. Du må hjelpe til mest og si unnskyld først. Men du får også være lengst oppe om kvelden.|Å være eldst har både gode og dårlige sider|Den som er eldst, må ofte si unnskyld først|De yngste må hjelpe til mest
Før i tida brukte sjøfolk stjernene som kart. Nordstjerna står alltid i nord. Fant de den, visste de hvilken vei de skulle seile.|Stjernene hjalp sjøfolk å finne veien|Nordstjerna står i nord|Sjøfolk tegnet kart over byene ved kysten
Naboen vår hilser aldri. Men da sykkelen min ble stjålet, lette hun etter den i tre timer. Man kan ikke alltid se hvem som er snill.|Noen er snillere enn de virker|Sykkelen ble stjålet|Naboen stjal sykkelen og gjemte den
Katter sover opptil 16 timer i døgnet. Det er ikke latskap. De sparer krefter, for i naturen må de være lynraske når de jakter.|Katter sover mye for å spare krefter|Katter er late dyr|Katter kan sove 16 timer i løpet av et døgn
Noen dyr hermer etter andre for å overleve. Blomsterflua har gule og svarte striper som en veps. Fuglene tør ikke spise den, enda den er helt ufarlig.|Noen dyr beskytter seg ved å ligne på farlige dyr|Vepsen er gul og svart|Blomsterflua stikker fugler
Alle på laget ville score. Ingen ville sentre. De tapte 0–9. Uken etter sentret de til hverandre hele kampen, og da vant de.|Laget ble bedre da de samarbeidet|De tapte 0–9|Man må score alle målene selv for å vinne
Skolen har byttet ut lekser med lesekvart. Elevene velger bok selv. Læreren sier at de aldri har lånt så mange bøker på biblioteket før.|Elevene leser mer når de får velge selv|Biblioteket har mange bøker|Læreren vil ha mer lekser
Tenk deg at jorda var så stor som en fotball. Da ville lufta vi kan puste i, bare vært et lag på et par ark papir. Tenk så lite!|Laget med luft rundt jorda er tynt|En fotball er rund|Vi kan puste i papir
Mormor sier at hun ikke trenger mobil. Hun kjenner alle i gata, vet hvem som er syk og får de siste nyhetene i køen på butikken.|Mormor får vite det hun trenger av folk hun møter|Mormor står i kø|Mormor vil ha ny mobil`);
ferdighet({
  id: "l4-hovedtanke", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Hva er det viktigste?", ikon: "🎯", om: "Finn hovedtanken i et avsnitt, og skill den fra detaljene.",
  forklar: () => [
    { t: "**Hovedtanken** er det viktigste forfatteren vil si. Alt det andre er **detaljer** som hjelper til.", f: F.svg(300, 150, `<path d="M20 60L150 14l130 46z" fill="${FARGE.rod}" stroke="${FARGE.ink}" stroke-width="3" stroke-linejoin="round"/>` + F.tx(150, 50, "hovedtanke", { s: 20, f: "#fff" }) + [50, 150, 250].map((x, i) => A.inn(`<rect x="${x - 34}" y="62" width="68" height="78" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(x, 106, "detalj", { s: 18 }), .4 + i * .5)).join("")) },
    { t: "Tenk på et bord. **Plata** er hovedtanken. **Beina** er detaljene som holder den oppe.", f: F.svg(240, 120, `<rect x="20" y="24" width="200" height="24" rx="6" fill="${FARGE.brun}" stroke="${FARGE.ink}" stroke-width="3"/>` + [44, 184].map((x, i) => A.voks(`<rect x="${x}" y="48" width="14" height="62" fill="${FARGE.gul}" stroke="${FARGE.ink}" stroke-width="3"/>`, "ned", .5 + i * .5, .5)).join("")) },
    { t: "Eksempel: «**Maur er sterke.** En maur kan bære noe som er mange ganger tyngre enn den selv.» Den andre setningen **beviser** den første.", f: side([["Maur er sterke."], "En maur kan bære noe som er", "mange ganger tyngre enn den selv."], { d: .8 }) },
    { t: "Triks: Tenk at du skal fortelle avsnittet til en venn med **én** setning. Hva sier du?", f: snakk([["🧒", "Hva handlet det om?"], ["👧", "At maur er kjempesterke!"]]) },
    { t: "Pass på: Et svar kan være **sant** uten å være hovedtanken. «Biler er tunge» er sant, men det er ikke det teksten vil fortelle.", f: side([["✓ Maur er svært sterke."], "✗ Biler er tunge."]) }
  ],
  oppgave(n, r) {
    const l = vindu(HOVED4, n, .6), [t, h, d, f] = r.av(l), hint = "Hva handler **alle** setningene om?", k = r.av([[0, 1, 1, 2], [0, 0, 1, 1, 2], [0, 0, 1, 2], [0, 0, 1, 2], [0, 0, 1, 2]][n - 1]);
    if (k) { const x = r.av(vindu(k === 1 ? UTEN4 : TEMA4, n, .6)), i = x.findIndex(y => y[0] === "*"), ren = x.map(y => y.replace(/^\*/, "")); return k === 1 ? { type: "merk", sp: "Én setning hører **ikke** hjemme i avsnittet. Trykk på den.", biter: ren, svar: [i], hint: "Hva handler de andre setningene om?", losning: `«${ren[i]}» handler om noe annet enn resten.` } : { type: "merk", sp: "Trykk på setningen som sier hva **hele** avsnittet handler om.", biter: ren, svar: [i], hint: "De andre setningene er eksempler på den ene.", losning: `**${ren[i]}** De andre setningene forklarer eller gir eksempler. Den kaller vi **temasetningen**.` }; }
    if (n >= 2 && r.sjanse(.3)) return { type: "valg", sp: "Hvilken **overskrift** passer best?", fig: storT(t, 19), svar: h, feil: [f, r.av(HOVED4.filter(x => x[0] !== t))[1]], hint: "Overskriften skal passe til hele avsnittet.", losning: `**${h}** passer til hele avsnittet.` };
    return { type: "valg", sp: "Hva er **hovedtanken**?", fig: storT(t, 19), svar: h, feil: [d, f], hint, hvis: { [d]: `«${d}» er ikke det teksten vil fortelle. Hva handler **alle** setningene om?` }, losning: `**${h}.** Det er dette alle setningene handler om. De to andre svarene passer ikke til **hele** avsnittet.` };
  }
});

// årsak | virkning | gal årsak | gal virkning
const ARS4 = linjer(`Det regnet hele uka.|Elva gikk over breddene.|Sola skinte hver dag.|Blomstene visnet av tørke.
Sykkelen fikk et spikerhull i dekket.|Vilde måtte trille hele veien hjem.|Sykkelen fikk ny, rød ringeklokke på styret.|Vilde kom hjem før alle andre.
Iver glemte brødet i ovnen.|Det luktet brent i hele huset.|Iver kjøpte et ferdig brød på butikken.|Brødet ble iskaldt og hardt som is.
Strømmen gikk.|Vi spiste middag med stearinlys.|Vi fikk ny lampe.|Alle lampene lyste i hele huset.
Hunden åt opp leksene.|Lærer Ås ville nesten ikke tro på Tom.|Hunden sov hele dagen.|Tom fikk ekstra gode lekser.
Isen på vannet var for tynn.|Ingen fikk lov til å gå på skøyter.|Isen var tykk, blank og helt trygg.|Alle gikk på skøyter hele dagen.
Amina øvde på trompet hver dag.|Hun fikk spille solo på konserten.|Amina mistet trompeten på bussen.|Hun hadde glemt alle tonene.
Noen hadde latt porten stå åpen.|Sauene gikk rundt i sentrum.|Porten var låst med en stor hengelås.|Sauene ble stående på beitet.
Det var ingen vind.|Seilbåten lå helt stille.|Det blåste kraftig.|Seilbåten suste av gårde.
Kakefatet sto på kanten av bordet.|Det knuste da katten hoppet opp.|Kakefatet sto trygt i skapet.|Kaka ble større.
Bror min hadde på seg to ulike sko.|Alle på bussen lo.|Bror min så ut som han pleier.|Bussen stoppet aldri.
Marius drakk ikke vann på hele turen.|Han fikk vondt i hodet.|Marius drakk fem flasker vann på turen.|Han var aldri tørst den dagen.
Det hadde snødd en meter i løpet av natta.|Døra gikk ikke opp.|Det var varmt om natta.|Gresset måtte klippes.
Plantene fikk ikke vann på to uker.|Bladene ble brune og tørre.|Plantene fikk vann hver dag.|Plantene fikk nye, grønne skudd.
Fiolinen var stilt helt feil.|Katten gjemte seg under senga.|Fiolinen lå i kassa si hele kvelden.|Katten danset til den pene musikken.
Leo sa unnskyld og mente det.|De to ble venner igjen.|Leo snakket stygt om vennen.|De kranglet enda mer.
Biene fant ingen blomster.|Det ble lite honning det året.|Enga var full av blomster.|Kuben rant over av honning.
Romdrakten hadde et lite hull.|Astronauten måtte skynde seg inn igjen.|Romdrakten var helt ny og tett.|Astronauten ble ute hele dagen.
Heisen var ute av drift.|Vi måtte bære sofaen opp ni etasjer.|Heisen gikk som den skulle.|Vi var oppe på tjue sekunder.
Yasmin hadde lest boka tre ganger.|Hun kunne svare på alle spørsmålene.|Yasmin hadde aldri åpnet boka.|Hun visste ikke hva den handlet om.
Fuglene fikk ikke ro ved reiret.|De fløy bort og fant et nytt sted.|Det var helt stille rundt reiret.|De ble der og la flere egg.
Kaptein Lund så for lenge på papegøyen.|Skipet gikk på grunn.|Kapteinen så på kartet hele tida.|Skipet kom trygt i havn.
Det var salt i sukkerskåla.|Ingen ville ha mer av kaka.|Kaka var søt og god.|Alle ba om et stykke til.
Folk sluttet å kaste søppel i elva.|Fisken kom tilbake.|Folk kastet mer søppel enn før.|Vannet ble skittent.`);
const TULL4 = deler("Månen er rund.|Mormor liker kaffe.|Naboen heter Per.|Det var tirsdag.|En fisk har finner.|Ti er mer enn ni."); // har aldri noe med saken å gjøre
// setning med ord som binder sammen: riktig ord først
const BIND4 = linjer(`Vi gikk inn … det begynte å regne.|fordi|selv om|derfor
Det var glatt på veien. … kjørte vi sakte.|Derfor|Likevel|Fordi
Jeg er mett, … jeg har alltid plass til is.|men|fordi|derfor
Hun gikk ut uten jakke … det snødde.|selv om|fordi|derfor
Per var syk. … gikk han ikke på skolen.|Derfor|Selv om|Fordi
Du får låne boka … du lover å levere den tilbake.|hvis|derfor|ellers
Vi må skynde oss, … går bussen fra oss.|ellers|fordi|selv om
Katten freste … hunden kom for nær.|fordi|derfor|ellers
Alle var slitne. … gikk de helt til toppen.|Likevel|Fordi|Ellers
Han satte på hjelmen … han syklet av gårde.|før|derfor|ellers
Vi hvisker … babyen sover.|fordi|ellers|derfor
Ta på deg votter, … fryser du på hendene.|ellers|fordi|selv om
Maten var for sterk. … drakk vi mye vann.|Derfor|Fordi|Selv om
Jeg liker å bade … vannet er iskaldt.|selv om|derfor|ellers
Lyset var på, … ingen var hjemme.|men|hvis|derfor
Vi kan bake … det er nok mel igjen.|hvis|ellers|derfor`);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
// Fire hendelser der den ene fører til den neste
const KJEDE4 = linjer(`Det regnet i tre dager.|Elva vokste.|Brua ble stengt.|Vi måtte kjøre en lang omvei.
Ahmed la seg altfor sent.|Han hørte ikke vekkerklokka.|Han rakk ikke bussen.|Han måtte gå hele veien.
Noen glemte å lukke fryseren.|Isen smeltet.|Gulvet ble vått.|Pappa skled og satte seg rett ned.
Bestemor fant ei gammel oppskrift.|Hun bakte femti boller.|Det luktet godt i hele oppgangen.|Alle naboene kom på besøk.
Et tre falt over ledningen.|Strømmen gikk.|Filmen på kinoen stoppet.|Alle fikk pengene igjen.
Valpen så en ball bak lampa.|Den dyttet til lampa.|Lampa veltet.|Pæra gikk i stykker.
Det snødde hele natta.|Veien ble dekket av snø.|Skolebussen sto fast.|Vi kom for sent til første time.
Klassen solgte vafler hele høsten.|De tjente nok penger.|De kjøpte billetter til museet.|Alle fikk se hvalskjelettet.
Det kom ikke regn på mange uker.|Jorda ble tørr.|Gresset ble gult.|Kommunen ba folk om å spare på vannet.
Linnea leste feil i oppskriften.|Hun brukte salt i stedet for sukker.|Kaka smakte forferdelig.|Ingen ville ha et stykke til.
Kua oppdaget ei åpen grind.|Hun gikk ut på veien.|Bilene måtte stoppe.|Det ble lang kø.
Tobias øvde på gitar hver kveld.|Han ble flinkere og flinkere.|Han torde å spille på skoleavslutningen.|Hele salen klappet for ham.`);
// Liten tekst med årsaken merket med stjerne | spørsmål
const HVORFOR4 = linjer(`Vi gledet oss til turen. / *Men bilen ville ikke starte. / I stedet lagde vi telt i stua.|Hvorfor ble de hjemme?
Omar lo så høyt at alle snudde seg. / *Søsteren hadde sendt ham et bilde av hunden med solbriller. / Læreren smilte også.|Hvorfor lo Omar?
Butikken var helt mørk. / På døra hang en lapp. / *«Vi er på ferie til mandag», sto det.|Hvorfor var butikken mørk?
Fuglene samlet seg i store flokker. / *Det var blitt kaldt, og det fantes nesten ingen insekter igjen. / Snart skulle de fly sørover.|Hvorfor skulle fuglene fly sørover?
Ella gikk sakte og støttet seg til veggen. / Hun bet tennene sammen. / *Hun hadde tråkket feil i trappa.|Hvorfor gikk Ella sakte?
Folk ropte og klappet. / *Keeperen hadde reddet et straffespark i siste minutt. / Nå var laget i finalen.|Hvorfor ropte og klappet folk?
Brødet var flatt som ei pannekake. / Mamma kikket i skapet. / *Der lå gjæren, helt urørt.|Hvorfor ble brødet flatt?
Det luktet røyk i gangen. / Vi gikk rolig ut i skolegården. / *Noen hadde glemt ei pizza i ovnen på skolekjøkkenet.|Hvorfor luktet det røyk?
*Brua ble reparert den uka. / Bussen kjørte en annen vei. / Vi kom fram tjue minutter for sent.|Hvorfor kjørte bussen en annen vei?
*Farfar hadde mistet høreapparatet sitt. / TV-en sto på fullt. / Naboen banket i veggen.|Hvorfor sto TV-en på fullt?
Planten i vinduet hang med bladene. / *Ingen hadde vannet den på to uker. / Etter et glass vann reiste den seg igjen.|Hvorfor hang planten med bladene?
Kattungen ville ikke inn på kjøkkenet. / *Der sto støvsugeren, som hadde skremt henne i går. / Hun satte seg i gangen og ventet.|Hvorfor ville ikke kattungen inn på kjøkkenet?`);
// To hendelser | spørsmål | j/n | forklaring
const ETTER4 = linjer(`Hanen gol. Så sto sola opp.|Sto sola opp **fordi** hanen gol?|n|Sola står opp uansett, også når hanen sover.
Jeg tok på de røde sokkene. Så vant laget mitt.|Vant laget **fordi** jeg hadde røde sokker?|n|Laget vant fordi de spilte godt. Sokkene mine sparker ikke ball.
Bussen kom. Så begynte det å regne.|Regnet det **fordi** bussen kom?|n|Regn kommer fra skyer, ikke fra busser.
Sara nøs. Så gikk strømmen i hele gata.|Gikk strømmen **fordi** Sara nøs?|n|Et nys kan ikke ta strømmen. Det skjedde bare samtidig.
Pappa vasket bilen. Dagen etter regnet det.|Regnet det **fordi** pappa vasket bilen?|n|Det kan føles slik, men været vet ikke om bilen er ren.
Vi spiste is. Så kom det en regnbue.|Kom regnbuen **fordi** vi spiste is?|n|En regnbue kommer når sola skinner på regndråper.
Klokka i tårnet slo tolv. Så landet ei due på taket.|Landet dua **fordi** klokka var tolv?|n|Dua kan ikke klokka. Det skjedde bare etterpå.
Amir fikk ny sykkel. Uka etter kom det første brevet fra tanta hans.|Kom brevet **fordi** Amir fikk sykkel?|n|Ingenting i teksten sier at det ene har med det andre å gjøre.
Tine helte vann på bålet. Så sluknet det.|Sluknet bålet **fordi** Tine helte på vann?|j|Vann slokker ild. Uten vannet ville bålet ha brent videre.
Noen trakk ut ledningen. Så ble skjermen svart.|Ble skjermen svart **fordi** ledningen ble trukket ut?|j|Uten strøm virker ikke skjermen.
Vi la isbitene i sola. Så ble de til vann.|Smeltet isbitene **fordi** de lå i sola?|j|Sola varmer, og is smelter når den blir varm.
Hana strødde brødsmuler på bakken. Så kom duene.|Kom duene **fordi** det lå smuler der?|j|Duene ville ha mat. Uten smuler hadde de nok ikke kommet.
Ali dyttet til bordet. Så veltet glasset.|Veltet glasset **fordi** Ali dyttet til bordet?|j|Bordet ristet, og da mistet glasset balansen.
Vinden tok tak i hatten. Så fløy den over gjerdet.|Fløy hatten **fordi** det blåste?|j|Hatter flyr ikke av seg selv. Vinden løftet den.
Leo glemte votter på skituren. Så ble han kald på fingrene.|Ble Leo kald på fingrene **fordi** han manglet votter?|j|Votter holder på varmen.
Mina vannet frøene hver dag. Så kom det små, grønne spirer.|Kom spirene **fordi** Mina vannet?|j|Frø trenger vann for å spire.`);
ferdighet({
  id: "l4-arsak", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Årsak og virkning", ikon: "🎳", om: "Noe skjer fordi noe annet skjedde først. Finn sammenhengen!",
  forklar: () => [
    { t: "**Årsaken** er det som gjør at noe skjer. **Virkningen** er det som skjer etterpå.", f: kort([["🌧️", "årsak"], "→", ["🌊", "virkning"]]) },
    { t: "Tenk på dominobrikker. Den første velter, og **derfor** velter den neste.", f: F.svg(300, 110, `<path d="M10 100h280" stroke="${FARGE.ink}" stroke-width="3"/>` + [40, 90, 140, 190, 240].map((x, i) => { const q = v => `<rect x="${x}" y="40" width="14" height="60" rx="3" fill="${FARGE[FREK[i % FREK.length]]}" stroke="${FARGE.ink}" stroke-width="2.5" transform="rotate(${v} ${x + 14} 100)"/>`; return A.ut(q(0), 1.2 + i * .35, .15) + A.inn(q(i === 4 ? 84 : 48), 1.2 + i * .35, .15); }).join("")) },
    { t: "**Fordi** peker på årsaken: «Elva flommet **fordi** det regnet.» **Derfor** peker på virkningen: «Det regnet. **Derfor** flommet elva.»", f: setn(["Elva flommet ", ["fordi", "rod"], " det regnet."], 24) + setn(["Det regnet. ", ["Derfor", "bla"], " flommet elva."], 24) },
    { t: "Triks: Spør **hvorfor?** Da finner du årsaken. Spør **hva skjedde da?** Da finner du virkningen.", f: F.brikker(["Hvorfor?", "Hva skjedde da?"], { s: 22 }) },
    { t: "Pass på: At noe skjer **etterpå**, betyr ikke at det skjer **på grunn av** det. Hanen galer før sola står opp, men det er ikke hanen som får sola til å stige!", f: snakk([["🐓", "Se! Jeg vekket sola!"], ["☀️", "Eh … nei."]]) }
  ],
  oppgave(n, r) {
    const l = vindu(ARS4, n, .5), [a, v, fa, fv] = r.av(l), t = r.av([[0, 1, 0, 1, 3], [0, 1, 2, 3], [0, 1, 2, 3, 4, 6], [2, 3, 4, 5, 6], [2, 4, 4, 5, 5, 6]][n - 1]), los = { t: `Først: ${a}\nDerfor: ${v}` };
    if (t === 0) return { type: "valg", sp: "Hva kan være **årsaken**?", fig: storT(v, 22), svar: a, feil: [fa, r.av(TULL4)], hint: "Spør: Hvorfor skjedde dette?", losning: los };
    if (t === 1) return { type: "valg", sp: "Hva blir **virkningen**?", fig: storT(a, 22), svar: v, feil: [fv, r.av(TULL4)], hint: "Spør: Hva skjer da?", losning: los };
    if (t === 2) { const [s, o, f1, f2] = r.av(vindu(BIND4, n, .7)); return { type: "valg", sp: "Hvilket ord binder setningene riktig sammen?", fig: storT(s.replace("…", "_____"), 22), svar: o, feil: [f1, f2], hint: "**Fordi** gir en grunn. **Derfor** forteller hva som ble følgen. **Selv om** og **likevel** betyr at noe er overraskende.", losning: `${s.replace("…", `**${o}**`)}` }; }
    if (t === 4) { const k = r.av(KJEDE4), j = n < 4 ? k.slice(0, 3) : k; return { type: "rekke", sp: "Dominobrikkene er blandet! Hva førte til hva? Begynn med den første årsaken.", svar: j, hint: "Finn det som kunne skje helt av seg selv. Spør så: Hva førte det til?", losning: { t: j.join("\nDerfor: ") } }; }
    if (t === 5) { const [tekst, q] = r.av(HVORFOR4), st = tekst.split(" / "), nr = st.findIndex(x => x[0] === "*"), ren = st.map(x => x.replace(/^\*/, "")); return { type: "merk", sp: `${q} Trykk på setningen som forteller **årsaken**.`, biter: ren, svar: [nr], hint: "Årsaken kan stå først, midt i eller sist. Prøv å si «fordi» foran setningen.", losning: `Årsaken er: *${ren[nr]}*` }; }
    if (t === 6) { const [to, q, ja, f] = r.av(ETTER4); return { type: "valg", sp: q, fig: storT(to, 22), valg: ["Ja", "Nei"], svar: ja === "j" ? "Ja" : "Nei", hint: "Ville det andre ha skjedd selv om det første ikke skjedde?", losning: `**${ja === "j" ? "Ja" : "Nei"}.** ${f}` }; }
    const p = r.trekk(ARS4, n < 2 ? 2 : 3); return { type: "par", sp: "Hvilken virkning hører til hvilken årsak?", par: p.map(x => [x[0], x[1]]), hint: "Les en årsak, og spør: Hva skjer da?", losning: { t: p.map(x => `${x[0]} Derfor: ${x[1]}`).join("\n") } };
  }
});

// To tekster om samme tema. A og B er navnene på det som sammenlignes.
const SML4 = [
  { t: "Ulv og hund", e: "🐺", x: "**Ulven** er vill og lever i flokk med familien sin. Den jakter på elg og andre dyr. Ulven uler for å snakke med flokken, men bjeffer sjelden. Den holder seg helst unna mennesker.\n\n**Hunden** stammer fra ulven. For mange tusen år siden begynte ulver og mennesker å leve sammen. I dag får hunden maten i skål. Den bjeffer ofte, særlig når postbudet kommer. Akkurat som ulven har den veldig god luktesans og liker å høre til i en gruppe.", k: ["Ulven", "Hunden", "Begge"], g: [["Jakter på elg", "Lever vilt", "Unngår folk"], ["Får mat i skål", "Bjeffer ofte"], ["Har god luktesans", "Vil høre til i en gruppe"]], sp: [V("Hva er det viktigste som er **likt**?", "De er i slekt og liker å høre til i en gruppe", "De bjeffer like mye, særlig når de er alene|De bor i hus", "Hunden stammer fra ulven, og begge vil høre til et sted.")] },
  { t: "Buss eller sykkel?", e: "🚌", x: "**Bussen** til skolen tar åtte minutter. Du sitter tørt og kan prate med venner. Men du må stå på holdeplassen til riktig tid, og bussen er ofte full.\n\n**Sykkelen** tar tolv minutter. Du kan dra når du vil, og du får frisk luft og sterke bein. Men når det høljer ned, blir du våt, og du må huske hjelm.\n\nBåde bussen og sykkelen er bedre for lufta i byen enn at alle blir kjørt i hver sin bil.", k: ["Bussen", "Sykkelen", "Begge"], g: [["Tar åtte minutter", "Er ofte full", "Går til faste tider"], ["Gir sterke bein", "Du kan dra når du vil"], ["Bedre for lufta enn bil"]], sp: [V("Du har glemt klokka og vet ikke hva den er. Hva passer best?", "Sykkelen", "Bussen", "Bussen går til bestemte tider. Sykkelen kan du ta når som helst.", "Hvilken av dem venter ikke på deg?"), { type: "tall", sp: "Hvor mange minutter lenger tar det å sykle?", svar: 4, maks: 1, hint: "Finn tida for begge.", losning: "12 − 8 = 4 minutter." }] },
  { t: "Skolen før og nå", e: "🏫", x: "**For hundre år siden** gikk mange barn på landet på skolen bare annenhver dag. De skrev på tavler av stein, og hele skolen kunne være ett rom. Mange gikk langt på ski om vinteren. Læreren var streng.\n\n**I dag** går barn på skolen fem dager i uka. Mange skriver på skjerm, og hver klasse har sitt eget rom. Noen blir kjørt med buss.\n\nMen noe er helt likt: Barna lærer å lese, skrive og regne, og friminuttet er fortsatt det beste.", k: ["Før", "Nå", "Både før og nå"], g: [["Tavler av stein", "Skole annenhver dag", "Hele skolen i ett rom"], ["Skriver på skjerm", "Fem dager i uka"], ["Lærer å lese", "Friminutt"]], sp: [V("Hva mener forfatteren er det beste med skolen?", "Friminuttet", "Skjermene|Steintavlene", "Det står: «friminuttet er fortsatt det beste».")] },
  { t: "To meninger om en film", e: "🎬", x: "**Oliver skriver:** «Den siste dragen» er den beste filmen jeg har sett! Dragen er nydelig tegnet, og jeg lo så jeg ramlet av stolen. Slutten var så spennende at jeg glemte popkornet. Seks stjerner av seks!\n\n**Fatima skriver:** «Den siste dragen» er pen å se på, for dragen er flott tegnet. Men historien er for lang, og jeg skjønte slutten etter ti minutter. Vitsene var for småbarn. To stjerner av seks.", k: ["Oliver", "Fatima", "Begge"], g: [["Lo masse", "Syntes slutten var spennende", "Ga seks stjerner"], ["Syntes filmen var for lang", "Gjettet slutten tidlig"], ["Likte tegningene"]], sp: [V("Hvem har rett?", "Begge kan ha rett, for det er meninger", "Bare Oliver, for han så filmen først|Bare Fatima", "Folk liker ulike ting. En mening om en film er ikke riktig eller gal."), V("Hva er de **enige** om?", "At dragen er fint tegnet", "At filmen er morsom for alle|At slutten er god", "Oliver skriver «nydelig tegnet», og Fatima skriver «flott tegnet».")] },
  { t: "Nordpolen og Sydpolen", e: "🧊", x: "**Nordpolen** ligger midt i et hav. Under isen er det vann, flere tusen meter dypt. Rundt havet i nord lever isbjørnen. Folk har bodd i Arktis i tusenvis av år.\n\n**Sydpolen** ligger på land. Under isen er det fjell og stein. Området heter Antarktis, og der lever det pingviner langs kysten. Ingen har bodd der fast, men forskere er der i perioder. Sydpolen er mye kaldere enn Nordpolen.\n\nBegge stedene er det mørkt hele vinteren og lyst hele sommeren.", k: ["Nordpolen", "Sydpolen", "Begge"], g: [["Ligger i et hav", "Isbjørn i området"], ["Ligger på land", "Pingviner i området", "Er kaldest"], ["Mørkt hele vinteren"]], sp: [JN("Kan en isbjørn møte en pingvin i naturen?", false, "Nei. Isbjørnen lever i nord, og disse pingvinene lever helt i sør."), V("Hva er det under isen på Sydpolen?", "Fjell og stein", "Vann|Sand og palmer", "Sydpolen ligger på land.")] },
  { t: "Brev og melding", e: "💌", x: "**Kjære tante Rigmor!**\nTusen takk for den fine genseren du strikket til meg. Den er varm og god, og jeg har brukt den hver dag. Jeg håper at du snart kommer på besøk.\nHilsen Håkon\n\n**Håkon til Jo, kl. 15.02**\nhei!! fikk genser av tanta mi 😅 den klør sykt mye. skal vi spille fotball??", k: ["Brevet", "Meldingen", "Begge"], g: [["Har hilsen til slutt", "Er høflig", "Sier takk"], ["Bruker smilefjes", "Skriver kort og fort"], ["Nevner genseren"]], sp: [V("Hva synes Håkon **egentlig** om genseren?", "Den klør", "Den er den beste han har|Han har ikke sett den", "Til vennen skriver han det han mener. Til tanta er han høflig."), V("Hvorfor skriver han så ulikt?", "Han tenker på hvem som skal lese", "Han har glemt hva han skrev i det første brevet|Tanta kan ikke lese", "Vi skriver ikke på samme måte til alle.", "Hvem skal lese brevet? Hvem skal lese meldingen?")] },
  { t: "Gulrot og potet", e: "🥕", x: "**Gulrota** er en rot. Den vokser rett ned i jorda og er søt fordi den lagrer sukker. Du kan spise den rå. Før i tida var mange gulrøtter lilla!\n\n**Poteten** er ikke en rot, men en tykk del av stilken som vokser under jorda. Den lagrer stivelse og må kokes eller stekes. Den kommer opprinnelig fra Sør-Amerika, og den kom til Norge for omtrent 250 år siden.\n\nBåde gulrot og potet er plantens matpakke. Der sparer den på næring til neste år.", k: ["Gulrota", "Poteten", "Begge"], g: [["Kan spises rå", "Er en rot", "Kunne være lilla før"], ["Må kokes eller stekes", "Kommer fra Sør-Amerika"], ["Vokser under jorda", "Lagrer næring"]], sp: [V("Hva menes med «plantens matpakke»?", "Et lager med næring", "En matboks laget av plast|Mat til bonden", "Planten sparer på næring til neste år.", "Hva sparer planten på der nede?")] },
  { t: "To dager på hytta", e: "🏕️", x: "**Dagboka til Ella:** Endelig hytte! Ingen strøm, ingen nett, bare fjell. Vi fisket hele dagen og fikk én bitte liten ørret. Pappa brente pannekakene, men vi spiste dem likevel. Jeg vil aldri hjem.\n\n**Dagboka til storebror Noah:** Hytte. Ingen strøm. Ingen nett. Bare fjell. Vi satt i en båt i seks timer for å få én bitte liten ørret. Pannekakene var svarte. To dager igjen.", k: ["Ella", "Noah", "Begge"], g: [["Koser seg", "Vil bli lenger"], ["Kjeder seg", "Teller dagene til de skal hjem"], ["Fikk én liten fisk", "Var uten strøm", "Spiste brente pannekaker"]], sp: [V("Hva er forskjellen på de to tekstene?", "Hva de føler om det samme", "Hvor de var|Hvor mange fisk de fikk", "Det samme skjedde med begge, men de opplevde det ulikt."), V("Hvilket ord viser at Ella har gledet seg?", "Endelig", "Bare|Likevel", "«Endelig hytte!» sier vi når vi har ventet på noe fint.")] }
];
const PAR4 = alleT(SML4, `## To lapper på tavla | 🐕 | 1
**Lapp 1**
Hjelp! Hunden min Balder er borte. Han er brun og har rødt halsbånd. Han er redd for høye lyder. Ring Eva.

**Lapp 2**
Hund funnet! Den er brun og har rødt halsbånd. Den spiste opp pølsa mi. Ring Kim.
V: Handler lappene om samme hund, tror du? | Ja, de er like på farge og halsbånd | Nei, den ene er hvit og mye større | Nei, den ene er en katt // Begge er brune og har rødt halsbånd.
S: Hvem har skrevet hva? | Eva: leter etter hunden; vet hva hunden heter | Kim: har funnet hunden; mistet en pølse // Eva eier hunden. Kim fant den.
V: Hvem av dem vet hva hunden heter? | Eva | Kim | Begge // Bare lapp 1 forteller navnet.
V: Hva bør Kim gjøre? | ringe til Eva | kjøpe et rødt halsbånd | spise mer pølse // Da får Balder komme hjem! // Hva står det nederst på lapp 1?
## Sommer og vinter i skogen | 🌲 | 1.5
**Sommer**
I juni er skogen full av lyd. Fuglene mater ungene sine. Bjørnen spiser gress og maur. Trærne er grønne, og det er lyst nesten hele natta.

**Vinter**
I januar er det stille. Mange fugler har reist sørover, men meisene er her fortsatt. Bjørnen sover i hiet. Granene er grønne, men bjørkene har mistet bladene. Sola står lavt.
S: Når passer det? | sommer: fuglene mater unger; bjørnen spiser maur | vinter: bjørnen sover; bjørkene er uten blader | begge: granene er grønne; det finnes fugler // Meisene blir her om vinteren, og grana er grønn hele året.
V: Hva er likt sommer og vinter? | Granene er grønne | Bjørnen sover | Det er like mye lyd // Gran mister ikke nålene om vinteren slik bjørka mister bladene.
V: Hvilket dyr gjør noe **helt forskjellig** i de to tekstene? | bjørnen | meisa | mauren // Om sommeren spiser den. Om vinteren sover den.
V: Hvorfor er det stille i januar? | Mange fugler har reist, og andre dyr sover | Snøen legger seg oppå fuglene så de ikke kan synge | Trærne er tette // Teksten forteller om begge deler. // Hvem laget lyd om sommeren?
## To kaker | 🍰 | 2
**Kake A**
Sjokoladekake. Tar 20 minutter å lage og 30 minutter i ovnen. Du trenger egg, mel, sukker, smør og kakao. Den smaker best varm.

**Kake B**
Iskake. Tar 20 minutter å lage, men må stå i fryseren i seks timer. Du trenger egg, sukker, fløte og sjokolade. Den tåler ikke å stå i sola.
S: Hvilken kake passer det til? | kake A: stekes i ovnen; har mel i | kake B: må stå i fryseren; har fløte i | begge: har egg i; tar 20 minutter å lage // Sammenlign listene ord for ord.
V: Gjestene kommer om **én** time. Hvilken kake rekker du? | kake A | kake B | begge // 20 + 30 = 50 minutter. Iskaka må stå i seks timer. // Legg sammen tida for hver kake.
V: Du skal på piknik en varm dag. Hva er problemet med kake B? | Den smelter | Den er for liten | Den må stekes // Den er av is og tåler ikke sola.
V: Lukas tåler ikke egg. Hvilken kake kan han spise? | ingen av dem | kake A | kake B // Det er egg i begge kakene. // Let etter egg i **begge** listene.
## Samme kamp, to reportere | ⚽ | 2.5
**Fra skoleavisa på Fjell**
For en kamp! Heltene våre kjempet som løver. Dommeren var dessverre halvsovende, og Dal fikk et mål de aldri skulle hatt. Men 2–2 er nesten som å vinne!

**Fra skoleavisa på Dal**
Dal spilte nydelig fotball og burde ha vunnet. Fjell hadde bare flaks. Dommeren var flink og rettferdig. Det endte 2–2.
V: Hva er begge avisene **enige** om? | at det ble 2–2 | at dommeren var flink | at Fjell hadde flaks // Resultatet er et faktum. Resten er det de mener.
S: Hvem mener hva? | Fjell: dommeren sov nesten; vi kjempet som løver | Dal: dommeren var flink; vi burde ha vunnet // Hver avis heier på sitt eget lag.
V: Hvorfor er tekstene så forskjellige? | Skribentene heier på hvert sitt lag | De så på to helt ulike kamper | Den ene er skrevet av dommeren på banen // De så samme kamp med ulike øyne. // Hvor går de som skriver, på skole?
V: Du vil vite hvordan det **egentlig** gikk. Hva bør du gjøre? | lese begge og spørre en som ikke heier på noen | tro på den som skrev mest og brukte flest utropstegn | tro på den morsomste // To kilder er bedre enn én, særlig når de er uenige. // Hvem ville fortalt det uten å ta parti?
## Dagbok og loggbok | 📔 | 3
**Fra dagboka til Klara, 10 år**
*12. juli.* I dag trodde jeg at vi skulle dø! Bølgene var høye som hus, og jeg holdt i pappa så hardt at han fikk blå merker. Etterpå ga kapteinen meg kakao. Den var den beste jeg har smakt.

**Fra loggboka til kapteinen**
*12. juli.* Kl. 14.00: Vind fra vest, liten kuling. Bølger 1,5 meter. Én passasjer sjøsyk. Kl. 16.30: I havn. Alt i orden.
S: Hvor hører det til? | dagboka: følelser; «høye som hus» | loggboka: klokkeslett; mål i meter | begge: datoen; at det var bølger // Dagboka forteller hvordan det føltes, loggboka hva som skjedde.
V: Hvor høye var bølgene? | 1,5 meter | høye som hus | 14 meter // Kapteinen har målt. Klara overdriver. // Hvilken tekst har tall?
V: Lyver Klara? | Nei, hun skriver hvordan det føltes | Ja, hun fant på alt for å skremme oss | Ja, hun var ikke på båten // For henne **var** de høye som hus. // Hvordan ser bølger ut når du er redd?
V: Hvem skriver kapteinen for? | andre som trenger å vite hva som skjedde om bord | seg selv, for å huske turen bedre | bestevennen sin // Loggboka er en arbeidstekst. // Hvem kan få bruk for klokkeslett og vind?
V: Hvilken tekst passer best hvis du skal lage en **film** om turen? | dagboka | loggboka | ingen av dem // Der er det følelser og spenning. // Hvilken tekst får deg til å se det for deg?
## Leksefri skole? | 📚 | 3.5
**Aurora, 4B**
Jeg vil ha lekser. Når jeg øver litt hjemme, husker jeg det bedre. Dessuten får bestefar vite hva jeg lærer, for han hjelper meg. Men 20 minutter må være nok!

**Benjamin, 4B**
Jeg vil ikke ha lekser. Skoledagen er lang nok, og alle trenger tid til å leke. Og det er urettferdig, for ikke alle har noen som kan hjelpe. Lesing i ei bok du velger selv, er greit.
S: Hvem mener det? | Aurora: man husker bedre når man øver | Benjamin: man trenger tid til lek; det er urettferdig | begge: det bør ikke bli for mye // Aurora vil ha høyst 20 minutter, og Benjamin vil bare lese litt.
V: Begge snakker om **hjelp** hjemme. Hva er forskjellen? | Aurora har noen som hjelper, Benjamin tenker på dem som ikke har | Begge får hjelp av bestefar hver dag etter skolen og middagen | Ingen av dem vil ha hjelp // Samme sak kan være et argument for begge sider. // Hvem har en bestefar i teksten?
V: Hva kunne de to **bli enige** om? | 20 minutter lesing i ei bok du velger selv | to timer matte hver dag, også i helgene | å slutte på skolen // Da er det kort, og det er lesing. // Finn noe begge sier er greit.
V: Hvilket ord viser at Aurora kommer med ett argument **til**? | dessuten | men | når // **Dessuten** betyr «i tillegg».
F: Hva er argumenter **mot** lekser? | Skoledagen er lang nok | Ikke alle får hjelp || Man husker bedre | Bestefar får vite hva jeg lærer // Et argument mot er en grunn til å la være.
## Steinen forteller, og forskeren forteller | 🪨 | 4
**Steinen**
*Jeg var ild en gang.*
*Jeg rant som en elv av rødt.*
*Så kom kulda og holdt meg fast.*
*Nå ligger jeg i lomma di*
*og er redd for å bli kastet.*

**Forskeren**
Basalt er en mørk bergart. Den blir til når lava fra en vulkan renner ut og størkner. Det går fort, og derfor er kornene i steinen så små at du ikke kan se dem uten lupe.
S: Hva passer til hva? | diktet: steinen har følelser; steinen sier «jeg» | fagteksten: forklarer hvorfor kornene er små; bruker fagord | begge: steinen var flytende; steinen ble kald og hard // De sier mye av det samme på helt ulike måter.
V: Hva er det samme som «holdt meg fast» i fagteksten? | størkner | renner ut | er mørk // Når lava blir kald, størkner den. // Hva skjer med lavaen når den blir kald?
V: Hvem snakker i diktet? | steinen | forskeren | vulkanen // «Jeg var ild en gang.» Når en ting snakker, er den **besjelet**.
V: Du skal svare på en prøve om bergarter. Hvilken tekst hjelper mest? | fagteksten | diktet | ingen av dem // Den forklarer med fagord og grunner. // Hvor finner du ordet basalt?
V: Hva kan diktet gjøre som fagteksten ikke gjør? | få oss til å føle noe for en stein | forklare hva en lupe er og hva den brukes til | fortelle hva steinen heter // Du får kanskje lyst til å legge den pent fra deg. // Hvordan har steinen det i den siste linja?
## Samme by, hundre år imellom | 🏙️ | 4.5
**Fra et brev, 1923**
Kjære søster! Byen er større enn jeg trodde. I dag telte jeg elleve biler! Gatene er fulle av hester, og man må se seg for hvor man trår. Om kvelden går en mann rundt og tenner gasslyktene. Jeg deler rom med to andre og har én krok til klærne. Brevet får du nok om fire dager. Jeg lengter hjem.

**Fra en melding, 2023**
Hei søs! Endelig framme 🎉 Byen er kjempestor. Så ikke én hest, men ble nesten kjørt ned av en sparkesykkel 😅 Lys overalt hele natta. Bor i kollektiv med to andre og har fått ett skap. Send bilde av katten! Savner dere ❤️
S: Hvor passer det? | 1923: hester i gatene; det tar fire dager | 2023: sparkesykler i gatene; bilder på mobilen | begge: deler bolig med to andre; savner familien // Tingene er ulike, men følelsene er like.
V: Hva er det viktigste som **ikke** har forandret seg? | at man savner dem hjemme | at det er hester i gata | at lyktene blir tent for hånd // «Jeg lengter hjem» og «Savner dere». // Les den siste setningen i begge tekstene.
P: Hva svarer til hva? | «Jeg lengter hjem» = «Savner dere» | én krok = ett skap | hester = sparkesykler // Det samme finnes i begge, i ny form. // Hva har samme plass i de to tekstene?
V: Hvorfor telte hun bilene i 1923? | Biler var sjeldne og spennende | Hun skulle kjøpe en | Hun jobbet som politi i gata // Hun synes elleve er mange! // Ville du ha telt til elleve og blitt imponert i dag?
V: Hva forteller **språket** om tida? | brevet er høytidelig, meldingen er kort og har smilefjes | begge er skrevet likt | meldingen har mye lengre og vanskeligere ord enn brevet // «Kjære søster!» og «Hei søs!» sier det samme på to måter. // Se på hvordan de hilser.
## Kartet og veibeskrivelsen | 🧭 | 5
**Mormor forklarer veien**
Gå forbi den røde løa. Du kan ikke ta feil. Så går du litt til, helt til det lukter furu. Der den store steinen ligner et sovende troll, tar du til høyre. Da hører du snart bekken. Hilser du på hesten, er du på rett vei.

**Appen forklarer veien**
Gå 400 m nordover. Ta til høyre etter 6 minutter. Gå 250 m. Framme om 10 minutter. *Siste oppdatering: for tre år siden.*
S: Hvem gir deg dette? | mormor: lukter og lyder; ting å se etter | appen: meter og minutter; himmelretning | begge: at du skal til høyre // Begge fører deg fram, men på hver sin måte.
V: Tåka er så tett at du ikke ser en meter foran deg. Hvem hjelper mest? | appen, for den teller meter | mormor, for hun sier hva du skal se | ingen, for begge bruker farger // Mye av det mormor forklarer, må du kunne se. // Hva trenger du for å følge mormors forklaring?
V: Hva er det svake punktet til mormor? | løa kan være malt eller revet, og «litt til» er ikke nøyaktig | hun snakker så fort at det er umulig å skrive ned det hun sier | hun har aldri gått der // Hun sier «du kan ikke ta feil», men det kan du! // Hva om du ikke vet hvor langt «litt til» er?
V: Hva er det svake punktet til appen? | Den kan være gammel | Den bruker tall i stedet for ord | Den lukter furu // «Siste oppdatering: for tre år siden.» // Les den siste setningen nøye.
V: Hvilken tur husker du nok best etterpå, og hvorfor? | den mormor forklarte, for der brukte du alle sansene | den fra appen, for den var kort og viste antall meter | ingen, for begge var korte // Troll, furu og hest fester seg lettere enn 400 meter. // Hva av dette kan du se for deg nå?
`);
ferdighet({
  id: "l4-sammenlign", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Sammenligne to tekster", ikon: "⚖️", om: "Hva er likt, og hva er ulikt? Sorter det du leser.", lang: true,
  forklar: () => [
    { t: "Å **sammenligne** er å finne ut hva som er **likt**, og hva som er **ulikt**.", f: kort([["🐺", "ulv"], "↔", ["🐶", "hund"]]) },
    { t: "Tegn to ringer som går litt inn i hverandre. Det som er likt, skriver du **i midten**.", f: F.svg(320, 170, A.inn(`<circle cx="115" cy="85" r="78" fill="${FARGE.bla}" opacity=".3" stroke="${FARGE.ink}" stroke-width="3"/>`, .1) + A.inn(`<circle cx="205" cy="85" r="78" fill="${FARGE.oransje}" opacity=".3" stroke="${FARGE.ink}" stroke-width="3"/>`, .5) + A.inn(F.tx(78, 78, "vill", { s: 20 }) + F.tx(78, 104, "uler", { s: 20 }), 1) + A.inn(F.tx(242, 78, "tam", { s: 20 }) + F.tx(242, 104, "bjeffer", { s: 20 }), 1.5) + A.inn(F.tx(160, 78, "god", { s: 18 }) + F.tx(160, 102, "nese", { s: 18 }), 2)) },
    { t: "Les **én** tekst om gangen, og spør om det samme i begge: Hva spiser den? Hvor bor den?", f: F.tabell([["", "Ulv", "Hund"], ["mat", "jakter", "skål"], ["bor", "i skogen", "hos folk"]]) },
    { t: "Legg merke til ord som **begge**, **akkurat som** og **både … og**. De viser det som er likt. **Men** viser ofte det som er ulikt.", f: F.brikker(["begge", "akkurat som", "men"], { s: 20 }) }
  ],
  oppgave(n, r) {
    const d = r.av(vindu(PAR4, n, .45)); if (!d.k) return lesG([d], n, r); // de nye tekstene har sortering blant spørsmålene
    const v = d.g.flatMap((g, i) => r.trekk(g, n < 3 ? 1 : 2).map(x => [x, i]));
    return { passasje: { tittel: d.t, tekst: d.x, fig: em(d.e) }, deler: [{ type: "sorter", sp: "Hvem eller hva passer det til?", kurver: d.k, ting: r.bland(v), hint: "Let i den første teksten, og så i den andre.", losning: { t: d.k.map((k, i) => `**${k}**: ${v.filter(x => x[1] === i).map(x => x[0][0].toLowerCase() + x[0].slice(1)).join(", ")}`).join("\n") } }, ...d.sp] };
  }
});

// Setning | f (fakta) eller m (mening)
const FM4 = linjer(`Oslo er hovedstaden i Norge.|f
Oslo er den fineste byen i Norge.|m
Hunder er bedre enn katter.|m
En hund har fire bein.|f
Vann fryser når det er null grader.|f
Vinteren er den beste årstida.|m
Februar er den korteste måneden i året.|f
Mandager er kjedelige.|m
Brokkoli smaker vondt.|m
Brokkoli er en grønnsak.|f
Fotball er den morsomste idretten.|m
Et fotballag har elleve spillere på banen.|f
Det bør være lov å tygge tyggis på skolen.|m
Galdhøpiggen er Norges høyeste fjell.|f
Alle burde lære å spille et instrument.|m
Et vanlig piano har 88 tangenter.|f
Edderkopper er ekle.|m
Edderkopper har åtte bein.|f
Barn burde få legge seg når de vil.|m
Lekser er bortkastet tid.|m
Sola er en stjerne.|f
Solnedgang er vakrere enn soloppgang.|m
Blåhvalen er det største dyret i verden.|f
Blåhvalen er det flotteste dyret i verden.|m
Rødt er en penere farge enn grønt.|m
Blander du blått og gult, får du grønt.|f
17. mai er Norges nasjonaldag.|f
17. mai er årets koseligste dag.|m
Det er for mange biler i byen.|m
En elbil går på strøm.|f
Bøker er bedre enn filmer.|m
Norge har grense mot Sverige.|f
Det er dumt å ha skolestart før klokka ni.|m
Et døgn har 24 timer.|f
Pannekaker skal spises med syltetøy, ikke sukker.|m
Pannekaker lages av blant annet mel, egg og melk.|f
Skoleuniform er en dårlig idé.|m
I mange land bruker elevene skoleuniform.|f
Den nye lekeplassen er for liten.|m
Månen går rundt jorda.|f
Folk burde sykle mer.|m
Elgen er større enn reven.|f
Det er frekt å snakke med mat i munnen.|m
Hjertet pumper blod rundt i kroppen.|f
Sjakk er for kjedelige folk.|m
Et sjakkbrett har 64 ruter.|f`);
const FMR4 = linjer(`Epler er frukt.|f
Epler er best!|m
Is er godt.|m
Is er frosset.|f
Regn er trist.|m
Regn er vann.|f
Katter er søte.|m
Katter har pels.|f
Matte er gøy.|m
2 + 2 er 4.|f
Uka har sju dager.|f
Fredag er best.|m
Bier kan fly.|f
Bier er skumle.|m
Ski er kjedelig.|m
Snø er kald.|f
Hai er en fisk.|f
Haier er kule.|m
Rosa er pent.|m
Gull er et metall.|f
Gull er stygt.|m
Jorda er rund.|f
Alle bør synge.|m
Ti er mer enn ni.|f
Er du sulten?|s
Hvor bor elgen?|s
Hva er klokka?|s
Liker du fisk?|s
Hvem vant?|s
Kan du svømme?|s
Når er det mat?|s
Hvorfor ler du?|s`);
// Fakta | hvordan du kan sjekke det
const SJEKK4 = linjer(`Boka har 214 sider.|bla til den siste siden
Det er 18 grader i vannet.|bruk et termometer
Det er 23 elever i klassen.|tell dem
Toget går klokka 14.10.|se i rutetabellen
Genseren er av ull.|les lappen inni genseren
Bordet er to meter langt.|bruk et målebånd
Ordet «tidlig» skrives med stum d.|slå opp i ordboka
Katten veier fem kilo.|bruk ei vekt
Butikken åpner klokka ni.|les skiltet på døra
Det er 14 kilometer til byen.|se på et kart
Melka går ut på fredag.|se på datoen på kartongen
Sangen varer i tre minutter.|ta tida
Bestemor har bursdag i mai.|spør henne`);
// Mening | fakta om det samme | to meninger til
const TILFAKTA4 = linjer(`Elgen er skummelt stor.|En elgokse kan veie flere hundre kilo.|Elgen er skogens kuleste dyr.|Elgen er altfor stor.
Mount Everest er et fantastisk fjell.|Mount Everest ligger i Asia.|Mount Everest er det vakreste fjellet.|Alle burde se Mount Everest.
Gulrøtter er ekle.|Gulrøtter vokser under jorda.|Gulrøtter er best i suppe.|Ingen burde spise gulrøtter.
Biblioteket er kjedelig.|På biblioteket kan du låne bøker gratis.|Biblioteket er koselig.|Biblioteket burde hatt ei sklie.
Fotball er gøy.|Et fotballag har elleve spillere på banen.|Fotball er bedre enn håndball.|Fotball tar for mye plass.
Vinteren er for lang.|Om vinteren er dagene kortere enn om sommeren.|Vinteren er den fineste årstida.|Vinteren burde vart hele året.
Bier er plagsomme.|Bier samler nektar fra blomster.|Bier er søte.|Bier burde holde seg unna folk.
Det er kjedelig å gå på ski.|Folk gikk på ski for flere tusen år siden.|Ski er bedre enn skøyter.|Alle bør lære å gå på ski.
Regn er trist.|Regn kommer fra skyene.|Regn er koselig.|Det burde regne mindre.
Fela har nydelig lyd.|Ei vanlig fele har fire strenger.|Fela er finere enn pianoet.|Flere burde spille fele.
Månen er mystisk.|Månen går rundt jorda.|Månen er vakrere enn sola.|Folk burde se oftere på månen.
Katter er late.|En katt sover ofte mer enn tolv timer i døgnet.|Katter er smartere enn hunder.|Katter burde hjelpe til mer hjemme.`);
// Setning i to deler. Stjerne foran delen som er en mening
const DELT4 = linjer(`Blåhvalen er det største dyret i verden,|*og det er kjempekult.
Boka har 300 sider,|*og det er altfor mange.
Filmen varer i to timer,|*men slutten er dårlig.
Suppa er laget av brokkoli,|*og derfor smaker den vondt.
Det snødde i hele natt,|*og hagen har aldri vært vakrere.
Laget vant 3–0,|*men de spilte stygt.
*Det flotteste huset i byen|er fra 1912.
*Den kjedeligste boka på hylla|har 412 sider.
Toget var tolv minutter forsinket,|*og det er for dårlig.
Rommet mitt er malt gult,|*og gult er den gladeste fargen.
Hunden vår er sju år,|*og ingen hund er snillere.
*Den søteste valpen i kullet|veier to kilo.
Skolen har fått klatrevegg,|*men den burde vært høyere.
Jorda bruker ett år rundt sola,|*og det er passe lenge.
*Den dummeste regelen vi har,|er fra 2019.
Broren min spiller trompet,|*men han burde heller spilt fløyte.`);
// Påstand | r (riktig), g (gal) eller m (mening) | forklaring
const PAST4 = linjer(`Et døgn har 20 timer.|g|Et døgn har 24 timer.
En edderkopp har seks bein.|g|Edderkopper har åtte bein.
Bergen er hovedstaden i Norge.|g|Oslo er hovedstaden.
Juli er den første måneden i året.|g|Året begynner med januar.
Vann koker ved 50 grader.|g|Vann koker ved omtrent 100 grader.
Sola går rundt jorda.|g|Det er jorda som går rundt sola.
En trekant har fire sider.|g|En trekant har tre sider.
Pingviner kan fly.|g|Pingviner svømmer godt, men de kan ikke fly.
Et år har tolv måneder.|r|Tell dem fra januar til desember.
Strutsen er en fugl.|r|Den kan ikke fly, men den har fjær og legger egg.
En sekskant har seks sider.|r|Navnet sier det!
Sverige har grense mot Norge.|r|Du kan se det på et kart.
En isbit flyter i vann.|r|Prøv selv med et glass vann.
En uke har sju dager.|r|Tell fra mandag til søndag.
Juli er den beste måneden.|m|Noen liker desember bedre.
Trekanter er finere enn sirkler.|m|Hva som er fint, kan vi ikke måle.
Barn burde bestemme leggetida selv.|m|Ordet **burde** røper at det er en mening.
Pingviner er morsomme å se på.|m|Ikke alle synes det samme.
Det er for få røde biler.|m|Du kan telle bilene, men ikke måle hva som er «for få».
Oslo er en koselig by.|m|Hva som er koselig, er vi ikke enige om.`);
ferdighet({
  id: "l4-fakta", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Fakta eller mening?", ikon: "🤔", om: "Kan det sjekkes, eller er det noe noen synes?",
  forklar: () => [
    { t: "**Fakta** er noe vi kan **sjekke**. Vi kan telle, måle eller slå det opp. «En edderkopp har åtte bein.»", f: kort([["🕷️", "åtte bein"], "→", ["🔎", [["fakta", "bla"]]]], { s: 23 }) },
    { t: "**Mening** er noe en person **synes**. En annen kan synes noe helt annet. «Edderkopper er ekle.»", f: snakk([["😖", "Edderkopper er ekle!"], ["🤓", "Jeg synes de er nydelige."]]) },
    { t: "Triks: Se etter ord som **best**, **finest**, **kjedelig**, **bør** og **burde**. Da er det nesten alltid en mening.", f: F.brikker(["best", "kjedelig", "bør", "burde"], { s: 21 }) },
    { t: "Pass på! En mening kan være kledd ut som fakta: «Hunder **er** bedre enn katter.» Det står **er**, men det går ikke an å måle.", f: snakk([["🐶", "Hunder er best. Fakta!"], ["🐱", "Mjau! Mening!"]]) },
    { t: "Spør deg selv: **Kan alle bli enige ved å sjekke?** Ja: fakta. Nei: mening.", f: kort([["🔎", "ja: fakta"], ["💭", "nei: mening"]], { s: 22 }) }
  ],
  oppgave(n, r) {
    const l = vindu(FM4, n, .6), t = r.av([[0, 0, 1, 2], [0, 1, 2, 5], [1, 2, 3, 4, 5], [3, 4, 5, 6, 7], [3, 4, 6, 6, 7, 7]][n - 1]), f = l.filter(x => x[1] === "f").map(x => x[0]), m = l.filter(x => x[1] === "m").map(x => x[0]), hint = "Kan du sjekke det ved å telle, måle eller slå det opp?";
    if (t === 1) { const a = r.trekk(f, n < 2 ? 2 : 3), b = r.trekk(m, n < 2 ? 2 : 3); return { type: "sorter", sp: "Er det fakta eller mening?", kurver: ["Fakta", "Mening"], ting: r.bland([...a.map(x => [x, 0]), ...b.map(x => [x, 1])]), hint, losning: { t: `**Fakta** kan sjekkes: ${a.join(" ")}\n**Mening** er det noen synes: ${b.join(" ")}` } }; }
    if (t === 2) { const ja = r.sjanse(.5), s = r.av(ja ? f : m), fe = r.trekk(ja ? m : f, n < 2 ? 1 : 2); return { type: "valg", sp: `Hvilken setning er en **${ja ? "fakta" : "mening"}**?`.replace("en **fakta**", "**fakta**"), svar: s, feil: fe, hint, losning: ja ? `«${s}» kan vi sjekke. ${n < 2 ? "Den andre" : "De andre"} er noe noen synes.` : `«${s}» er noe noen synes. ${n < 2 ? "Den andre" : "De andre"} kan vi sjekke.` }; }
    if (t === 3) { const y = n > 4 ? r.hel(1, 3) : 2, a = r.trekk(f, n > 4 ? 5 - y : 2), b = r.trekk(m, y), v = r.bland([...a, ...b]); return { type: "merk", sp: y > 1 ? "Trykk på alle setningene som er **meninger**." : "Trykk på den ene setningen som er en **mening**.", biter: v, svar: v.map((x, i) => b.includes(x) ? i : -1).filter(i => i >= 0), hint, losning: `${og(b.map(x => `«${x}»`))} er noe noen synes. Resten kan sjekkes.` }; }
    if (t === 4) { const [s, ok, ...fe] = r.av(TILFAKTA4); return { type: "valg", sp: `«${s}» Det er en mening. Hvilken setning er **fakta** om det samme?`, svar: ok, feil: fe, hint, losning: `*${ok}* Det kan vi sjekke. De andre er nye meninger.` }; }
    if (t === 5) { const p = r.trekk(SJEKK4, n < 3 ? 3 : 4); return { type: "par", sp: "Fakta kan sjekkes. Hvordan sjekker du dette?", par: p, hint: "Hva ville du gjort hvis noen ikke trodde på deg?", losning: { t: p.map(x => `${x[0]} → **${x[1]}**`).join("\n") } }; }
    if (t === 6) { const v = r.av(DELT4), i = v.findIndex(x => x[0] === "*"), ren = v.map(x => x.replace(/^\*/, "")); return { type: "merk", sp: "Her står fakta og mening i **samme** setning. Trykk på delen som er en **mening**.", biter: ren, svar: [i], hint: "Hvilken del kan du telle, måle eller slå opp? Den andre er meningen.", losning: `*${ren[i].replace(/[.,]$/, "")}* er noe noen synes. Resten kan sjekkes.` }; }
    if (t === 7) { const [s, k, f1] = r.av(PAST4), N = { r: "Fakta som stemmer", g: "Kan sjekkes, men er feil", m: "En mening" }; return { type: "valg", sp: "Hva slags setning er dette?", fig: storT(s, 23), valg: Object.values(N), svar: N[k], hint: "Spør først: Kan det sjekkes? Spør så: Stemmer det?", losning: `**${N[k]}.** ${f1}` }; }
    const [s, k] = r.av(l); return { type: "valg", sp: "Fakta eller mening?", fig: storT(s, 23), valg: ["Fakta", "Mening"], svar: k === "f" ? "Fakta" : "Mening", hint, losning: k === "f" ? "Dette er **fakta**. Det kan vi sjekke." : "Dette er en **mening**. Andre kan synes noe annet, og vi kan ikke måle hvem som har rett." };
  },
  rask(r) { const [q, k] = r.av(FMR4), N = { f: "fakta", m: "mening", s: "spørsmål" }; return { q, svar: N[k], feil: Object.values(N).filter(x => x !== N[k]) }; }
});

// spørsmål | riktig | feil | feil | hvorfor
const KILDE4 = linjer(`Du skal finne ut hva pinnsvin spiser. Hvor leter du?|I et leksikon|I et eventyr om et pinnsvin|I en reklame for hansker|Et leksikon er skrevet for å gi riktige opplysninger. Eventyr er funnet på.
Du lurer på når biblioteket åpner i morgen. Hvor ser du?|På nettsida til biblioteket|I ei bok fra 1995|I en quiz om bøker på nettet|Biblioteket vet selv når det åpner, og nettsida blir oppdatert.
«Denne sjokoladen gjør deg glad hver dag!» Hvem har nok skrevet dette?|De som selger sjokoladen|En lege på et stort sykehus|En værmelder|Dette er reklame. Den er laget for at du skal kjøpe noe.
Hvem vet mest om hvordan det var å gå på skole i 1960?|En som gikk på skole da|En som er ti år nå|En som har sett en tegnefilm|En som var der selv, kan fortelle hvordan det var. Det kaller vi en **førstehåndskilde**.
Hvorfor er det lurt å sjekke **to** steder?|Den ene kan ha tatt feil|Da blir teksten lengre|Da slipper du å lese|Sier to gode kilder det samme, er det større sjanse for at det stemmer.
En nettside sier at katter kan snakke fransk. Hva gjør du?|Sjekker om andre kilder sier det samme|Forteller det til alle med en gang|Kjøper en fransk ordbok til katten|Høres noe rart ut, må du sjekke det før du sier det videre.
Du har brukt ei bok da du skrev om vulkaner. Hva bør du skrive nederst?|Hvem som skrev boka, og hva den heter|Hvor mye boka kostet da du kjøpte den|Hvor boka lå i sekken|Da kan andre finne boka og sjekke det du har skrevet.
Teksten du leser om planetene, er fra 1950. Hva bør du tenke på?|Vi vet mye mer i dag|Gamle tekster er alltid feil|Planetene fantes ikke da|Forskerne har funnet ut mye nytt siden da. Se etter en nyere tekst også.
«Jeg så med egne øyne at treet falt», sier Ada. «Jeg hørte det av en venn», sier Bo. Hvem er den beste kilden?|Ada|Bo|De er like gode|Ada var der selv. Bo har hørt det av noen andre, og da kan noe ha blitt feil på veien.
Hva betyr det å skrive av noen uten å si fra?|At du later som teksten er din|At du er flink til å skrive|At du har gitt dem en gave|Skriv heller med egne ord, og fortell hvor du fant det.
En fabrikk skriver at saften deres er den sunneste i verden. Hvorfor bør du være litt skeptisk?|Fabrikken tjener penger på at du tror det|Saft finnes ikke|Fabrikker kan ikke skrive, så noen andre har gjort det|Spør alltid: Hvem har skrevet dette, og hva vil de?
Hva er best når du skal lære om brannvern?|Brannvesenets egne råd|En film om drager|En vits om brannbiler|Brannvesenet arbeider med dette hver dag og vet hva som er trygt.
Et bilde på nettet viser en hai i en svømmehall. Hva bør du tenke?|Bildet kan være laget på en datamaskin|Alle bilder på nettet er sanne, også dette|Haier liker klor|Det er lett å forandre bilder eller lage falske. Sjekk hvor bildet kommer fra.
Hvorfor står det ofte en **dato** på en nyhet?|Så vi ser om den er ny eller gammel|Så vi vet hvem som har bursdag den dagen|For at siden skal se penere ut|Noe som var riktig i fjor, kan være forandret i dag.
Hvem er **avsenderen** av en tekst?|Den som har skrevet eller sendt den|Den som leser den|Den som teksten handler om|Avsenderen er den teksten kommer fra.
Du skal finne ut hvor mange som bor i Norge **nå**. Hva passer best?|Ei side som ble oppdatert i år|Ei skolebok fra 1980 med mange tall|Det bestefar husker|Tallet forandrer seg hele tida, så du trenger en ny kilde.
Hva er best å gjøre når du finner et svar på nettet?|Se hvem som står bak siden|Tro på det som står øverst|Velge siden med finest farger|Det øverste treffet er ikke alltid det riktigste. Noen betaler for å stå øverst.
«Vi har målt temperaturen i vannet hver dag i ti år», skriver forskerne. Hvorfor er dette en god kilde?|De har undersøkt det selv, mange ganger|De skriver lange setninger|De liker å bade|De bygger på målinger, ikke på gjetting.
To aviser skriver ulikt om samme kamp. Den ene er lokalavisa til laget som tapte. Hva kan være grunnen?|De ser kampen fra hver sin side|Den ene så på en annen idrett|Aviser skriver alltid feil|Hvem som skriver, kan påvirke hva de legger vekt på.
Et dataprogram med kunstig intelligens gir deg et svar om dinosaurer. Hva bør du gjøre?|Sjekke svaret et annet sted også|Stole på det, for maskiner tar aldri feil|Slutte å lese om dinosaurer|Slike programmer kan ta feil, selv om svaret høres riktig ut.
Dagboka til en gutt fra 1890 ligger på museet. Hva kan den fortelle?|Hvordan én gutt opplevde dagene sine|Hva alle barn i hele verden mente i 1890|Hvordan skolen er i dag|En dagbok er en ekte kilde fra den tida, men den viser bare hva **én** person tenkte.
En venn sier: «Alle vet at man blir syk av å spise snø.» Hva er det beste spørsmålet?|«Hvor har du det fra?»|«Vil du smake på snøen?»|«Er snø hvitt?»|Spør om kilden. At «alle vet» noe, er ikke noe bevis.
Hva er forskjellen på ei fagbok og en roman?|Fagboka skal lære deg noe som er sant|Fagboka er alltid tynnere|Romanen har aldri bilder|En roman er diktet opp. Fagboka bygger på det vi vet.
Du leser: «Forskere sier at sjokolade er sunt.» Men det står ikke hvilke forskere. Hva er problemet?|Vi kan ikke sjekke om det er sant|Forskere spiser ikke sjokolade|Setningen er for kort|En god kilde forteller hvem som har funnet ut det, så du kan sjekke.`);
ferdighet({
  id: "l4-kilde", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Hvem har skrevet dette?", ikon: "🧐", om: "Kan du stole på det du leser? Lær å sjekke kilden.",
  forklar: () => [
    { t: "En **kilde** er stedet du har fått vite noe fra: ei bok, ei nettside eller et menneske.", f: kort([["📚", "bok"], ["💻", "nettside"], ["👵", "bestemor"]], { s: 22 }) },
    { t: "Ikke alt som står skrevet, er sant. Still tre spørsmål: **Hvem** har skrevet det? **Hvorfor**? **Når**?", f: F.brikker(["Hvem?", "Hvorfor?", "Når?"], { s: 24 }) },
    { t: "Eksempel: «Denne saften er best i verden!» **Hvem?** Fabrikken. **Hvorfor?** De vil selge saft. Da er det **reklame**.", f: snakk([["🧃", "Jeg er best i verden!"], ["🧐", "Hvem sier det?"], ["🧃", "Eh … jeg?"]]) },
    { t: "Sjekk gjerne **to** steder. Sier begge det samme, er det mer sannsynlig at det stemmer.", f: kort([["📘", "ja"], "+", ["📗", "ja"], "→", ["👍"]]) },
    { t: "Når du bruker en kilde, skal du **si fra** om det: hvem som skrev den, og hva den heter. Og du skriver med **egne ord**.", f: side(["Vulkaner er varme fjell …", ["Kilde: «Under jorda» av Kari Dal"]], { d: 1 }) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 1, 2], [0, 1, 2, 3], [0, 0, 1, 2, 3], [0, 0, 0, 2, 3], [0, 0, 0, 1, 3]][n - 1]), nokler = Object.keys(HVOR4);
    if (k === 1) { const p = r.trekk(HVEM4, n < 2 ? 3 : 4); return { type: "par", sp: "Hvem har nok skrevet hva?", par: p.map(x => x.slice()), hint: "Hvilke ord røper hvem det er?", losning: p.map(x => `${x[0]} → **${x[1]}**`).join("\n") }; }
    if (k === 2) { const s = r.av(nokler), q = r.av(HVOR4[s]), f = r.trekk(nokler.filter(x => x !== s), n < 3 ? 2 : 3); return { type: "valg", sp: `Du lurer på **${q}**. Hvor leter du først?`, svar: s, feil: f, hint: "Hvem har laget dette for å svare på akkurat slike spørsmål?", losning: `Leter du etter ${q}, er **${s}** det beste stedet å begynne.` }; }
    if (k === 3) { const ku = r.trekk(nokler, n < 4 ? 2 : 3), ting = ku.flatMap((x, i) => r.trekk(HVOR4[x], 2).map(q => [q, i])); return { type: "sorter", sp: "Hvor finner du svaret?", kurver: ku, ting: r.bland(ting), hint: "Tenk på hva hver kilde er laget for.", losning: ku.map((x, i) => `**${x}**: ${ting.filter(q => q[1] === i).map(q => q[0]).join(", ")}`).join("\n") }; }
    const [q, s, a, b, l] = r.av(vindu(KILDE4, n, .55)); return { type: "valg", sp: q, svar: s, feil: [a, b], hint: "Tenk: Hvem har laget dette, hvorfor, og når?", losning: l };
  }
});

/* ---------- Ord og uttrykk ---------- */
// uttrykk | betydning | feil (bokstavelig) | feil
const ORDT4 = linjer(`Å ha is i magen|Å holde seg rolig og vente|Å ha spist for mye is på én gang|Å fryse
Å være på bærtur|Å ta helt feil|Å plukke bær|Å ha ferie
Å gå på en smell|Å mislykkes med noe|Å høre et høyt brak|Å tråkke på noe
Å ha mange jern i ilden|Å holde på med mange ting|Å jobbe som smed i et verksted|Å brenne seg
Å få blod på tann|Å få lyst på mer|Å gå til tannlegen|Å slå seg
Å snakke rett fra levra|Å si akkurat det man mener|Å ha vondt i magen når man snakker|Å hviske
Å tråkke i salaten|Å dumme seg ut|Å gå i kjøkkenhagen|Å spise sunt
Å ha bein i nesa|Å være tøff og bestemt|Å ha stor nese|Å ha brukket nesa i en ulykke
Å slå to fluer i én smekk|Å få gjort to ting på én gang|Å jage insekter|Å bli sint for den minste ting
Å kjøpe katta i sekken|Å kjøpe noe uten å sjekke det først|Å få et kjæledyr man egentlig ikke ville ha|Å bære noe tungt
Å stå på pinne for noen|Å gjøre alt noen ber om|Å balansere lenge på ett bein|Å vente på bussen
Å ta seg vann over hodet|Å begynne på noe som er for vanskelig|Å dusje i varmt vann til man blir helt ren|Å dykke dypt
Å være midt i smørøyet|Å være på det beste stedet|Å søle med mat|Å spise grøt med masse smør i
Å gå som katten rundt den varme grøten|Å ikke si det man egentlig vil si|Å være sulten|Å gå så stille at ingen hører at man kommer
Å ha en høne å plukke med noen|Å ha noe å krangle om|Å lage middag sammen|Å bo på gård
Å miste munn og mæle|Å bli så overrasket at man ikke får sagt noe|Å miste en tann|Å være tørst
Å sove på det|Å vente til neste dag med å bestemme seg|Å ha en så god madrass at man forsover seg|Å glemme noe
Å feie noe under teppet|Å skjule et problem|Å gjøre rent på gulvet i stua|Å pynte stua
Borte bra, men hjemme best|Det er aller best å være hjemme|Man bør aldri reise bort|Det er kjedelig å være hjemme for lenge
Den som venter på noe godt, venter ikke forgjeves|Det lønner seg å være tålmodig|Man bør ikke vente på noen|Mat er best når den er kald
Mange bekker små gjør en stor å|Mye smått blir til noe stort|Det er farlig å bade i bekker om våren|Det regner mye
Øvelse gjør mester|Du blir god hvis du øver|Bare mestere bør øve|Man må ha en lærer som er mester
Man skal ikke skue hunden på hårene|Ikke døm noen etter utseendet|Man skal klippe hunden før sommeren|Hunder er farlige
Eplet faller ikke langt fra stammen|Barn ligner ofte på foreldrene sine|Man bør plukke epler tidlig|Trær er høye
Den som graver en grav for andre, faller selv i den|Den som vil andre vondt, får problemer selv|Det er farlig å grave|Man skal hjelpe til når noen graver i hagen
Brent barn skyr ilden|Man passer seg når man har opplevd noe vondt|Barn skal ikke lage mat|Ild er varmt
Når katten er borte, danser musene på bordet|Noen gjør som de vil når sjefen er borte|Mus er flinke til å danse|Man bør ha katt hvis man har mus i huset
Rom ble ikke bygd på én dag|Store ting tar tid|Folk i Roma var late|Hus er lette å bygge
Det er ikke gull alt som glimrer|Noe kan se bedre ut enn det er|Gull er verdiløst|Man skal lete etter gull der det skinner
Jo flere kokker, desto mer søl|Det blir rot når for mange skal bestemme|Kokker er skitne|Man trenger mange på kjøkkenet
Å skyte spurv med kanoner|Å bruke altfor mye på noe lite|Å gå på jakt|Å være veldig nøyaktig med alt man gjør`);
// Uttrykk som ligner i betydning, vises aldri sammen
const GRU4 = u => [/is i magen|sove på|venter på|Rom ble|bekker|Øvelse/, /bærtur|smell|salaten|sekken|over hodet/, /mange jern|to fluer/, /hunden på|gull/, /under teppet|grøten/].findIndex(x => x.test(u)), ulike4 = (r, l, v, n) => { const ut = [v]; r.bland(l).forEach(x => { if (ut.length <= n && x !== v && !ut.some(y => GRU4(y[0]) >= 0 && GRU4(y[0]) === GRU4(x[0]))) ut.push(x); }); return ut.slice(1); };
// Til Meteorregn: uttrykk | kort betydning | gruppe (samme gruppe kan forveksles og vises aldri sammen)
const ORDR4 = linjer(`Å ha is i magen|vente rolig|a
Å være på bærtur|ta feil|b
Å sove på det|vente litt|a
Å tråkke i salaten|dumme seg ut|b
Å ha bein i nesa|være tøff|c
Å få blod på tann|få lyst på mer|d
Å gå på en smell|mislykkes|b
Feie det under teppet|skjule noe|e
Mange jern i ilden|gjøre mye|f
To fluer i én smekk|to på én gang|f
Rett fra levra|si det ærlig|g
Midt i smørøyet|beste stedet|h
Vann over hodet|for vanskelig|b
Kjøpe katta i sekken|bli lurt|b
Miste munn og mæle|bli målløs|i
En høne å plukke|krangle|j
Stå på pinne for noen|adlyde|k`);
ferdighet({
  id: "l4-ordtak", fag: "lesing", trinn: 4, kap: "Ord og uttrykk", navn: "Ordtak og faste uttrykk", ikon: "🧊", om: "Har du is i magen? Finn ut hva folk egentlig mener.",
  forklar: () => [
    { t: "Noen uttrykk betyr **noe annet** enn det ordene sier. «Hun har is i magen» handler ikke om is!", f: snakk([["👩", "Ha is i magen!"], ["🧒", "Ja takk! Sjokolade?"]]) },
    { t: "Å ha **is i magen** betyr å holde seg **rolig og vente**. Is er kald, og den som er «kald», lar seg ikke stresse.", f: kort([["🧊", "is"], "→", ["😌", [["rolig", "rod"]]]]) },
    { t: "Et **ordtak** er en hel setning med et råd som folk har brukt lenge. «Øvelse gjør mester.»", f: F.brikker(["Øvelse", "gjør", "mester"], { s: 24 }) },
    { t: "Triks: Lag bildet i hodet. **Mange bekker små gjør en stor å.** Små bekker renner sammen til en elv. Mye smått blir til noe stort!", f: F.svg(300, 130, [[20, 14], [20, 60], [20, 110]].map(([x, y], i) => A.tegn(`<path d="M${x} ${y}Q90 ${y} 150 64" fill="none" stroke="${FARGE.bla}" stroke-width="7" stroke-linecap="round"/>`, .2 + i * .4, .7)).join("") + A.tegn(`<path d="M150 64Q220 66 285 64" fill="none" stroke="${FARGE.bla}" stroke-width="24" stroke-linecap="round"/>`, 1.6, .8)) },
    { t: "Pass på: Tar du uttrykket **bokstavelig**, blir det bare tull. Spør: Når ville noen sagt dette?", f: em("🤪") }
  ],
  oppgave(n, r) {
    const l = vindu(ORDT4, n, .5), v = r.av(l), [u, s, a, b] = v, hint = "Lag bildet i hodet. Når ville noen ha sagt dette?", t = r.av([[0, 0, 4, 5], [0, 0, 1, 4, 5], [0, 1, 2, 4, 5], [0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 6]][n - 1]);
    if (t === 4) { const x = r.av(vindu(SIT4, n, .8)), f = ulike4(r, SIT4, x, n < 3 ? 2 : 3); return { type: "valg", sp: "Hvilket uttrykk passer til det som skjer?", fig: storT(x[1], 21), svar: x[0], feil: f.map(y => y[0]), hint, losning: `Her passer **${x[0]}**.` }; }
    if (t === 5) { const x = r.av(FULL4); return { type: "valg", sp: "Hvordan slutter ordtaket?", fig: storT(x[0].replace("___.", "_____"), 23), svar: x[1], feil: [x[2], x[3]], hint: "Si det høyt. Kanskje har du hørt noen voksne si det?", losning: `${x[0].replace("___", `**${x[1]}**`)}` }; }
    if (t === 6) { const x0 = r.av(SIT4), p = [x0, ...ulike4(r, SIT4, x0, 2)]; return { type: "par", sp: "Hvilket uttrykk passer til hva som skjer?", par: p.map(x => [x[1], x[0]]), hint, losning: p.map(x => `${x[1]} → **${x[0]}**`).join("\n") }; }
    if (t === 1) return { type: "valg", sp: `Hvilket uttrykk betyr **${s[0].toLowerCase() + s.slice(1)}**?`, svar: u, feil: ulike4(r, l, v, 2).map(x => x[0]), hint: "Tenk på hva hvert uttrykk egentlig betyr.", losning: `«${u}» betyr: ${s}.` };
    if (t === 2) { const p = [v, ...ulike4(r, l, v, 2)]; return { type: "par", sp: "Hva betyr uttrykkene?", par: p.map(x => [x[0], x[1]]), hint: "Begynn med det du har hørt før.", losning: { t: p.map(x => `**${x[0]}**: ${x[1]}`).join("\n") } }; }
    if (t === 3) { const o = l.filter(x => !/^Å /.test(x[0]) && x[0].split(" ").length <= 9), x = r.av(o.length ? o : ORDT4.slice(20, 24)), w = x[0].replace(",", "").split(" "), d = []; const m = w.length > 5 ? 2 : 1; for (let i = 0; i < w.length; i += m) d.push(w.slice(i, i + m).join(" ")); if (new Set(d).size === d.length) return { type: "bygg", sp: "Sett sammen ordtaket.", svar: d, skille: " ", hint: `Det betyr: ${x[1][0].toLowerCase() + x[1].slice(1)}.`, losning: `**${x[0]}.** Det betyr: ${x[1][0].toLowerCase() + x[1].slice(1)}.` }; }
    return { type: "valg", sp: "Hva betyr dette?", fig: storT(u, 25), svar: s, feil: [a, b], hint, hvis: { [a]: /^Å /.test(u) ? "Nå tok du uttrykket bokstavelig. Hva mener folk egentlig?" : "Ikke helt. Når ville noen ha sagt dette til en venn?" }, losning: `«${u}» betyr: **${s}**.` };
  },
  rask(r, n) { const v = r.av(vindu(ORDR4, n, .7)); return { q: v[0], svar: v[1], feil: r.trekk(ORDR4.filter(x => x[2] !== v[2]).map(x => x[1]), 3) }; }
});
}
