/* Stjernereisen: lesing, 4. trinn, del 2: ferdighetene som kom til da planen ble laget. Hjelperne er de samme som i lesing-4.js. */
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
const VANLIG = new Set(Object.values(HINT));
// En tekst på riktig nivå. Lett: mest det som står i teksten. Vanskelig: mest det man må tenke seg til.
const lesG = (l, n, r, { maks = n > 4 ? 5 : 4, b = .45, fig } = {}) => { const t = r.av(vindu(l, n, b)), tenk = q => q.hint && !VANLIG.has(q.hint), a = r.bland(t.sp.filter(tenk)), c = r.bland(t.sp.filter(q => !tenk(q))), valgt = new Set([...a.slice(0, [1, 1, 2, 3, 4][n - 1]), ...c, ...a].slice(0, 99)), ut = [...valgt].slice(0, maks); return { passasje: { tittel: t.t, tekst: t.x, fig: fig ? fig(t) : t.f ? t.f() : t.e ? em(t.e) : undefined }, deler: t.sp.filter(q => ut.includes(q)) }; };
const linjer = t => t.split("\n").map(s => s.split("|"));
const stor1 = s => s[0].toUpperCase() + s.slice(1);
// Korte råd under hverandre, ett om gangen
const punkt = (l, p = .8) => `<div style="display:grid;gap:8px;max-width:400px;margin:0 auto;text-align:left">${l.map((t, i) => `<div class="a-vis" style="--d:${rd(.2 + i * p)}s;--v:.5s;background:var(--felt);border:2.5px solid ${FARGE.ink};border-radius:12px;padding:8px 12px;font-weight:700"><span style="color:${FARGE.rod}">${i + 1}.</span> ${T(t)}</div>`).join("")}</div>`;

/* ---------- Fortellinger fra hele verden ---------- */
const VERDEN4 = tekster(`
## Den store nepa (Russland) | 🥬 | 1
Bestefar sådde en nepe. Den vokste og vokste til den var større enn huset.

Bestefar dro i nepa. Den satt fast. Han ropte på bestemor. Bestemor dro i bestefar, og bestefar dro i nepa. Den satt fortsatt fast.

Så kom barnebarnet. Så kom hunden. Så kom katten. Alle dro, men nepa rørte seg ikke.

Til slutt kom ei lita mus. «Du?» sa katten. «Du er jo så liten!»

Musa tok tak i halen til katten. De dro alle sammen. Og *plopp!* Der kom nepa!
R: Hvem kom når? | bestefar | bestemor | hunden | katten | musa // Hver gang er det en som er mindre.
V: Hvorfor løsnet nepa til slutt? | Alle dro samtidig, og musa ga det lille ekstra | Musa var sterkere enn alle de andre til sammen | Bestefar brukte spade // Uten den siste, lille hjelpen gikk det ikke. // Klarte musa det alene?
V: Hva vil fortellingen si? | Også den minste kan være viktig | Neper er farlige | Mus bør holde seg unna store grønnsaker // Katten trodde ikke at musa kunne hjelpe. // Hvem trodde ingen på?
J: Kommer fortellingen fra Russland? | Ja // Det står i overskriften.
## Nordavinden og sola (Hellas) | 🌬️ | 1.5
Nordavinden og sola kranglet om hvem som var sterkest. Da kom det en mann gående med en tykk kappe.

«Den som får av ham kappa, har vunnet», sa sola.

Nordavinden blåste alt den kunne. Men jo mer den blåste, jo hardere holdt mannen kappa rundt seg.

Så var det solas tur. Hun skinte, først litt, så litt til. Mannen knappet opp. Han tørket panna. Til slutt tok han av seg kappa og hang den over armen.
V: Hva kranglet de om? | hvem som var sterkest | hvem som eide kappa | været i morgen // Det står i den første setningen.
V: Hva gjorde mannen da nordavinden blåste? | Holdt hardere på kappa | Tok av seg kappa med en gang | Løp hjem // Jo mer vind, jo hardere holdt han.
V: Hvordan vant sola? | Hun gjorde ham varm, så han selv tok av kappa | Hun rev kappa av ham | Hun blåste enda hardere enn nordavinden gjorde // Han ville det selv! // Hvem var det som bestemte at kappa skulle av?
V: Hva kan vi lære? | Vennlighet virker ofte bedre enn makt | Man må alltid ha på seg kappe når det blåser | Vind er bedre enn sol // Den gamle greske fabelen blir fortalt i mange land. // Hvem fikk det til, den harde eller den milde?
## Nøkkelen under lykta (Tyrkia) | 🔑 | 2
*I Tyrkia og mange andre land forteller folk vitser om en mann som heter Nasreddin Hodsja. Ingen vet om han er klok eller dum. Kanskje begge deler.*

En kveld krøp Nasreddin rundt under gatelykta.

«Hva leter du etter?» spurte naboen.

«Nøkkelen min», sa Nasreddin. Naboen krøp ned for å hjelpe.

De lette lenge. «Er du sikker på at du mistet den her?» spurte naboen.

«Nei da», sa Nasreddin. «Jeg mistet den hjemme i kjelleren.»

«Hvorfor leter du **her**, da?»

«Fordi det er mye lysere her!»
V: Hvor mistet Nasreddin nøkkelen? | i kjelleren | under lykta | hos naboen // Han sier det selv til slutt.
V: Hvorfor lette han under lykta? | Det var lyst der | Han så nøkkelen der | Naboen ba ham om det // «Fordi det er mye lysere her!»
V: Hva er dumt med det? | Nøkkelen er jo et annet sted | Lykta er altfor varm å stå under | Det er natt // Det hjelper ikke med lys hvis man leter på feil sted. // Kommer han til å finne den der?
V: Hva kan fortellingen egentlig handle om? | At vi ofte velger det som er lett, i stedet for det som er riktig | At man må ha ekstranøkkel | At naboer er dumme // Det er lettere å lete der det er lyst. // Har du noen gang gjort det enkleste i stedet for det riktige?
## Gryta som fikk barn (Tyrkia) | 🍲 | 2.5
Nasreddin lånte ei stor gryte av naboen. Dagen etter leverte han den tilbake. Oppi lå det ei bitte lita gryte.

«Hva er det?» spurte naboen.

«Gratulerer», sa Nasreddin. «Gryta di har fått barn.»

Naboen visste godt at gryter ikke får barn. Men han smilte og tok begge.

En uke senere lånte Nasreddin den store gryta igjen. Denne gangen kom han ikke tilbake.

«Hvor er gryta mi?» spurte naboen.

«Å, det er så trist», sa Nasreddin. «Den døde.»

«Døde? Gryter kan da ikke **dø**!»

«Så rart», sa Nasreddin. «Du trodde jo på at den fikk barn.»
V: Hva lå oppi gryta da naboen fikk den tilbake? | ei lita gryte | mat | en nøkkel // Nasreddin sa at det var barnet til gryta.
V: Hvorfor sa ikke naboen imot første gang? | Han tjente ei gryte på det | Han trodde på det, for han var ikke så smart | Han hørte det ikke // «Naboen visste godt at gryter ikke får barn.» // Hva fikk han hvis han holdt munn?
V: Hvorfor kan ikke naboen klage til slutt? | Han har alt gått med på noe som ikke kan være sant | Han fikk jo mange gryter og var fornøyd med byttet | Han likte ikke gryta // Har man sagt ja til en løgn som lønner seg, er det vanskelig å si nei til neste. // Hva gikk han med på uka før?
R: Sett det i rekkefølge. | Nasreddin låner gryta. | Naboen får to gryter. | Nasreddin låner gryta igjen. | Gryta «dør». // Fellen blir satt i den første halvdelen.
V: Hvem er lurest? | Nasreddin | naboen | gryta // Han planla det fra starten.
## Suppe på en stein (mange land i Europa) | 🥣 | 3
En sulten reisende banket på dører i en landsby. «Vi har ingenting», sa alle.

«Det gjør ikke noe», sa hun. «Jeg skal koke suppe på en stein.» Hun satte ei gryte midt på torget og la steinen oppi.

Folk stimlet sammen. «Blir det god suppe av det?»

«Nydelig», sa hun og smakte. «Den mangler bare litt salt.» En kone løp hjem etter salt.

«Med ei gulrot blir den perfekt.» En mann hentet gulrøtter. En annen fant en løk. Noen hadde visst litt kjøtt likevel.

Om kvelden satt hele landsbyen rundt gryta. «Tenk», sa de, «så god suppe på bare en stein!»

Den reisende tørket av steinen, la den i lomma og gikk videre.
V: Hva sa folk i landsbyen først? | at de ikke hadde noe | at hun var velkommen | at de likte suppe // «Vi har ingenting», sa alle.
V: Hva ga suppa smak? | alt folk hentet hjemme | steinen | lufta // Salt, gulrøtter, løk og kjøtt! // Hva hadde vært igjen hvis folk ikke hadde hentet noe?
V: Hvorfor tok hun vare på steinen? | Hun ville gjøre det samme i neste landsby | Den var laget av rent gull | Hun samlet på steiner // Trikset virker igjen og igjen. // Hvor går hun nå?
V: Hva hadde folk **mer** av enn de sa? | mat | steiner | gryter // «Noen hadde visst litt kjøtt likevel.»
V: Hva kan vi lære? | Når alle bidrar litt, blir det nok til alle | Man skal aldri dele maten sin med fremmede | Stein er sunt // Hver av dem ga bare litt. // Hvor mye ga hver enkelt?
## De som kjente på elefanten (India) | 🐘 | 3.5
En elefant kom til byen en natt uten måne. Seks venner ville så gjerne vite hva en elefant var. De gikk inn i det mørke skuret og kjente seg fram.

Den første fant snabelen. «En elefant er som en slange.»
Den andre fant et øre. «Nei, som en vifte.»
Den tredje fant et bein. «Tull! Den er som en trestamme.»
Den fjerde fant siden. «Den er en vegg.»
Den femte fant halen. «Et tau!»
Den sjette fant støttannen. «Et spyd!»

De kranglet hele natta. Alle hadde kjent det med sine egne hender, og alle var helt sikre.

Da sola kom, ble det stille.
P: Hva trodde de? | snabelen = en slange | øret = en vifte | beinet = en trestamme | halen = et tau // Hver av dem kjente på én del.
V: Hvorfor var de uenige? | De hadde kjent på hver sin del | De var uvenner fra før av | Noen av dem løy // Alle hadde litt rett, men ingen hadde hele svaret. // Kjente de på det samme stedet?
V: Hvorfor ble det stille da sola kom? | De så hele elefanten | De sovnet | Elefanten gikk sin vei // Nå så de at alle hadde rett, og at alle tok feil. // Hva kan man gjøre i lys som man ikke kan i mørket?
V: Hva burde de ha gjort? | lagt sammen det de hadde funnet | ropt høyere, så alle hørte hvem som hadde rett | kjent på bare snabelen // Slange foran, vifter på siden, trestammer under … Til sammen blir det en elefant! // Hvordan kunne seks små svar blitt til ett stort?
V: Når kan **du** få bruk for denne fortellingen? | Når to krangler om noe de har sett ulike deler av | Når du skal kjøpe et tau som er langt og sterkt nok | Når det er sol // Ofte har begge litt rett. // Tenk på en krangel i friminuttet.
## Anansi og alle historiene (Ghana) | 🕷️ | 4
*Edderkoppen Anansi er kjent i hele Vest-Afrika. Han er liten, lat og fryktelig lur.*

En gang fantes det ingen historier på jorda. Himmelguden Nyame hadde låst dem inne i en kiste.

«Hva koster de?» spurte Anansi.

Guden lo. «Bring meg vepsene som stikker som ild.»

Anansi tok en krukke og helte vann over hodet sitt. Så gikk han til vepsebolet. «Stakkars dere!» ropte han. «Det regner! Se så våt jeg er! Kom inn i krukka mi, her er det tørt.»

Vepsene takket og fløy inn. Anansi satte på lokket.

Himmelguden så på krukka. Den summet. «Konger har prøvd og ikke klart det», sa han. «Fra i dag skal alle historier hete edderkopphistorier.»

Anansi åpnet kista, og historiene fløy ut over hele verden. Denne var en av dem.
V: Hvem eide historiene først? | himmelguden | Anansi | vepsene // Nyame hadde låst dem i en kiste.
V: Hvorfor helte Anansi vann over seg selv? | For å lure vepsene til å tro at det regnet | Han var varm | Han var redd for at vepsene skulle stikke ham // Han laget sitt eget regn! // Hva skulle vepsene tro?
V: Hvordan vant Anansi? | med list | med styrke | med penger // Å bruke **list** er å være lur. // Var han sterkere enn vepsene?
V: Hva mener fortellingen med «Denne var en av dem»? | At du nettopp har lest en historie fra kista | At vepsene fortsatt ligger nede i kista | At det er slutt på historier // Slutten vender seg rett til deg. // Hva er det du holder på med akkurat nå?
V: Hvem får til noe kongene ikke klarte? | en liten edderkopp | en stor og sterk løve | en ung prins // I mange eventyr er det den lille som er lurest. // Hvem ville du ha satset på før du leste slutten?
## Stallo og jenta på isen (samisk) | ⛸️ | 4
*Stallo er en skikkelse i mange samiske fortellinger. Han er stor, sterk og farlig, men ikke særlig smart. Denne fortellingen er ny, men Stallo er gammel.*

Elle var på vei hjem over isen da Stallo stilte seg foran henne.

«Jeg er sulten», sa han. «Og jeg er sterkest i verden.»

«Er du sterkere enn isen?» spurte Elle.

«Selvfølgelig!»

«Sett deg ned, da», sa hun. «Klarer du å sitte helt stille til stjernene er tent, har du vunnet over isen. Det har ingen klart.»

Stallo satte seg med et brak. Han var svett etter å ha løpt, og isen var kald. Sola gikk ned. Stjernene kom.

«Jeg vant!» ropte Stallo og ville reise seg. Men buksebaken hadde frosset fast.

«Ja», sa Elle, som alt var nesten hjemme. «Nå er du og isen like sterke.»
V: Hva slags skikkelse er Stallo? | stor og sterk, men ikke smart | liten og lur, og nesten usynlig | snill og klok // Det står i innledningen.
V: Hva lurte Elle ham til? | å sitte stille på isen | å svømme over innsjøen | å løpe om kapp // Hun gjorde det om til en konkurranse.
V: Hvorfor frøs buksebaken fast? | Han var svett, og isen var kald | Han hadde fått lim på buksa si | Isen sprakk // Vann fryser til is. Svetten var vann. // Hva skjer med noe vått når det er kaldt nok?
V: Hvorfor visste Elle at Stallo ville si ja? | Han måtte alltid vise at han var sterkest | Han var trøtt og ville ha en plass å sove | Han likte stjerner // Hun brukte skrytet hans mot ham. // Hva er det første Stallo sier om seg selv?
V: Hvem ligner Elle på fra andre fortellinger du har lest her? | Anansi, som også vinner med list | nordavinden, som blåser hardt | naboen til Nasreddin // Den lille og lure vinner over den store i eventyr fra hele verden. // Hvem vinner uten å være sterk?
## Mannen som mistet hesten (Kina) | 🐎 | 4.5
En gammel bonde bodde ved grensa. En dag løp hesten hans bort.

«For en ulykke!» sa naboene.

«Hvem vet?» sa bonden.

Etter noen måneder kom hesten tilbake. Den hadde med seg en vill, vakker hest.

«For en lykke!» sa naboene.

«Hvem vet?» sa bonden.

Sønnen hans red på den ville hesten, falt av og brakk beinet.

«For en ulykke!»

«Hvem vet?»

Så ble det krig. Alle de unge mennene måtte dra. Bare sønnen med det brukne beinet fikk bli hjemme.

Naboene kom bort til gjerdet. De så på bonden. Denne gangen sa de ingenting.
R: Sett det i rekkefølge. | Hesten løper bort. | Hesten kommer tilbake med en til. | Sønnen brekker beinet. | Sønnen slipper å dra i krigen. // Hver ting fører til den neste.
V: Hva mener bonden med «Hvem vet?» | Man kan ikke vite om noe er bra eller dårlig før senere | Han har ikke hørt etter | Han bryr seg ikke om sønnen // Det som så ut som en ulykke, ble til lykke, og omvendt. // Hvordan gikk det hver gang naboene var sikre?
V: Hvorfor sa naboene ingenting til slutt? | De hadde lært å vente med å dømme | De var sinte fordi bonden hadde hatt rett | De hadde reist // Tre ganger hadde de tatt feil. // Hva pleide de å rope?
S: Hva så det ut som **først**? | lykke: hesten kommer med en venn | ulykke: hesten løper bort; sønnen brekker beinet // Hver av dem ble til det motsatte. // Hva sa naboene hver gang?
V: Hva er det som går igjen (gjentas)? | «Hvem vet?» | «Så ble det krig.» | «Alle måtte dra.» // Gjentakelsen gjør at vi venter på den neste gangen også. // Hva sier bonden hver gang?
## Nordlyset i gamle fortellinger | 🌌 | 5
I dag vet vi hva nordlyset er: små deler fra sola som treffer lufta høyt oppe. Men før noen visste det, måtte folk finne sine egne forklaringer.

I **Finland** fortalte noen at det var en rev som løp over fjellet. Halen feide i snøen, og gnistene fløy opp på himmelen. Det finske ordet for nordlys, *revontulet*, betyr «reveild».

Noen **inuitter** på Grønland og i Canada fortalte at det var åndene til de døde som spilte ball der oppe. Ballen var hodeskallen til en hvalross.

I **samisk** tradisjon var nordlyset noe man skulle ha respekt for. Barna fikk høre at de ikke måtte vinke til det, plystre eller erte det. Da kunne det komme og ta dem.

Var folk dumme som trodde slikt? Nei. De så noe stort og ukjent og brukte det de kjente: rev, ballspill og gode råd til barn. Kanskje gjør vi det samme i dag med det vi ikke forstår.
P: Hvem fortalte hva? | Finland = en rev lager gnister | inuitter = ånder spiller ball | samisk tradisjon = ikke plystre eller erte // Hvert folk har sin egen forklaring.
S: Hva er dette? | det forskerne vet: små deler fra sola treffer lufta | det folk har fortalt: reven feier med halen; åndene spiller ball // Forklaringen fra forskerne er målt og prøvd. // Hva kan sjekkes med instrumenter?
V: Hva betyr det finske ordet *revontulet*? | reveild | nordavind | hvalross // Det står i den andre delen.
V: Hvorfor er det en **rev** i den finske og en **hvalross** hos inuittene? | De brukte dyr de kjente der de bodde | De hadde sett det på film | De likte ikke bjørner // Fortellinger blir laget av det folk har rundt seg. // Hvor finnes det hvalross?
V: Hva mener forfatteren om dem som fortalte dette? | At de var kloke og brukte det de kjente | At de var dumme som trodde på slikt | At de løy // «Var folk dumme som trodde slikt? Nei.» // Forfatteren stiller et spørsmål. Hva er svaret?
V: Hvorfor passet det å si til barna at de ikke skulle erte nordlyset? | Da ble de forsiktige ute i mørket | Da ble nordlyset enda større og finere | Da lærte de å plystre // Skumle fortellinger kan være gode råd i forkledning. // Hva kan være farlig ute en mørk vinterkveld?
`);
const LAND4 = [["Anansi", "en lur edderkopp fra Ghana"], ["Nasreddin Hodsja", "en klok og rar mann fra Tyrkia"], ["Stallo", "en stor og dum skikkelse i samiske fortellinger"], ["Askeladden", "den yngste broren i norske eventyr"], ["huldra", "ei vakker kvinne med kuhale i norske sagn"], ["nøkken", "et vesen i vannet i norske sagn"]];
ferdighet({
  id: "l4-verden", fag: "lesing", trinn: 4, kap: "Fortellinger", navn: "Fortellinger fra hele verden", ikon: "🌍", om: "Møt edderkoppen Anansi, kjempen Stallo og mannen som lette under lykta.",
  forklar: () => [
    { t: "Over hele jorda har folk fortalt historier rundt bålet. Mange av dem er mye eldre enn bøkene.", f: kort([["🔥", "bålet"], "→", ["👂", "øret"], "→", ["📖", [["boka", "rod"]]]], { s: 22 }) },
    { t: "Hvert land har sine egne helter. Men se hva som går igjen: Den **lille** lurer den **store**!", f: kort([["🕷️", "Ghana"], ["⛸️", "samisk"], ["🧒", "Norge"]], { s: 22 }) },
    { t: "Når du leser et eventyr fra et annet sted, kan du se etter tre ting: **hvem** er helten, **hvordan** vinner helten, og hva vil fortellingen **lære** oss?", f: punkt(["Hvem er helten?", "Hvordan vinner helten?", "Hva kan vi lære?"], .8) },
    { t: "Dyrene og tingene kommer fra stedet der fortellingen ble til. Derfor er det hvalross i den ene og elefant i den andre.", f: kort([["🐘", "India"], ["🦊", "Finland"], ["🐎", "Kina"]], { s: 22 }) },
    { t: "Vanlig feil: å tenke at det bare er en morsom historie. Spør deg selv: **Når kan jeg få bruk for denne?**", f: kort([["🔑", "nøkkel"], "→", ["💡", [["idé", "rod"]]]], { s: 23 }) }
  ],
  oppgave(n, r) {
    if (n > 1 && r.sjanse(.08)) { const l = r.trekk(LAND4, n < 4 ? 3 : 4); return { type: "par", sp: "Hvem er hvem i gamle fortellinger?", par: l, hint: "Ta de norske først.", losning: l.map(x => `**${stor1(x[0])}** er ${x[1]}.`).join("\n") }; }
    return lesG(VERDEN4, n, r);
  }
});

/* ---------- Dikt og sanger ---------- */
const DIKT4 = tekster(`
## Oktober | 🍂 | 1
Bladene danser,
bladene ler,
bladene roper:
«Kom, bli med ned!»

Ett blir igjen
på den øverste kvist.
Det venter på vinden.
Det danser sist.
V: Hva gjør bladene i diktet? | danser og ler | sover | synger om våren // Det står i de to første linjene.
V: Hvilket ord rimer på **kvist**? | sist | vinden | ned // Kvist og sist har samme lyd på slutten.
V: Kan blader le på ordentlig? | Nei, dikteren lar dem gjøre som mennesker | Ja, men bare om høsten når de er tørre | Ja, når det blåser // Når ting oppfører seg som mennesker, kaller vi det **besjeling**. // Hvem pleier å le og rope?
V: Hvordan er det siste bladet, tror du? | tålmodig | sint | sulten // «Det venter på vinden.» // Hva gjør det mens de andre danser?
## Vaffel-refrenget | 🧇 | 1.5
*Vers 1*
Klokka er tre, og regnet det høljer,
støvlene står i en dam.

*Refreng*
Men det lukter vafler, vafler, vafler,
hele veien fram!

*Vers 2*
Sekken er tung, og bussen er borte,
votten er våt og klam.

*Refreng*
Men det lukter vafler, vafler, vafler,
hele veien fram!
V: Hva er et **refreng**? | den delen av en sang som kommer igjen | den første linja i alle sanger | navnet på den som synger // Refrenget kommer etter hvert vers.
V: Hvilket ord rimer på **dam**? | fram | borte | vafler // Dam, klam og fram rimer på hverandre.
V: Hva er forskjellen på versene og refrenget? | versene er triste, refrenget er glad | versene er om mat, refrenget er om vær | det er ingen forskjell // I versene er alt vått. I refrenget lukter det vafler. // Hva skjer i vers 1 og 2? Hva skjer i refrenget?
V: Hvorfor står **vafler** tre ganger etter hverandre? | Det gir rytme og gjør at vi husker det | Det er en skrivefeil som ingen har rettet | De skal spise tre // Gjentakelse er et vanlig triks i sanger. // Hva fester seg i hodet når du synger?
M: Trykk på linja som hører til **refrenget**. | Klokka er tre, og regnet det høljer | *hele veien fram! | votten er våt og klam // Bare refrenget kommer to ganger.
## Bestemors hender | 🖐️ | 2
Bestemors hender er kart.
Blå elver renner på dem.
Her er et arr fra en kniv i mai,
der er veien hjem.

De har vasket golv og båret ved,
de har strøket meg over kinn.
Når jeg er redd, tar kartet tak
og leder meg hele veien inn.
V: Hva blir hendene sammenlignet med? | et kart | en kniv | et golv // «Bestemors hender er kart.»
V: Hva er de blå **elvene**? | blodårene på hendene | vann hun har sølt på bordet | maling // Årene er blå og slynger seg som elver på et kart. // Se på hånda til en gammel person, eller din egen.
V: Hvilke ord rimer? | kinn og inn | ved og mai | kart og tak // Kinn – inn. Og dem – hjem!
V: Hva føler barnet for bestemor? | trygghet | sinne | frykt // «Når jeg er redd, tar kartet tak …» // Hva gjør hendene når barnet er redd?
V: Hvorfor passer det med et kart? | Rynkene ligner veier, og hun viser vei | Bestemor tegner kart når hun er på jobben | Bestemor er av papir // Bildet passer på to måter: Det **ser** likt ut, og det **gjør** det samme. // Hva bruker vi et kart til?
## Flua i vinduet | 🪰 | 2.5
Bzzz, sier flua. *Dunk.*
Bzzz, sier flua. *Dunk.*
Den ser hele himmelen.
Den forstår ikke glass.

Jeg åpner vinduet.
Bzzz …

Så stille det ble.
V: Hva slags ord er *bzzz* og *dunk*? | lydord | spørreord | farger // De høres ut som det de betyr.
V: Hvorfor sier flua *dunk*? | Den flyr i ruta | Den banker på | Den hopper // «Den forstår ikke glass.»
V: Rimer diktet? | Nei, dikt trenger ikke å rime | Ja, hver linje rimer på den neste | Ja, men bare på slutten // Dikt kan ha rytme, lyder og bilder i stedet. // Les ordene sist på linjene.
V: Hva skjer etter *bzzz …* med tre prikker? | Flua flyr ut og blir borte | Flua sovner på bordet ved siden av koppen | Vinduet blir lukket // Lyden blir svakere og svakere. Så er det stille. // Hvorfor ble det stille?
V: Hvordan føler den som snakker det til slutt, tror du? | Kanskje savner hun flua litt | Hun er fortsatt sint på flua | Hun er redd // «Så stille det ble» kan være både deilig og litt tomt. // Hvordan er det når noe som bråker, blir borte?
## Fotballsko i størrelse 34 | 👟 | 3
De var for små i mai.
Jeg sa det ikke til noen.
Tærne lå krøllet som pølser i boks.
Men skoene **husket**:

målet mot Vik,
den dagen det hagla,
Aminas rop,
gresset.

I dag fikk broren min dem.
Han løp ut uten å knytte.
«De er raske!» ropte han.

Ja.
Jeg vet det.
V: Hvorfor sa ikke jeg-personen at skoene var for små? | Hun ville ikke miste dem | Hun merket det ikke før mamma sa det | Hun ville ha pølser // Skoene var fulle av minner. // Hva skjer når noen får vite at skoene dine er for små?
V: Hva sammenligner dikteren tærne med? | pølser i boks | gress | hagl // «Tærne lå krøllet **som** pølser i boks.» Ordet **som** viser en sammenligning.
V: Hva mener dikteren med at «skoene husket»? | At de minner henne om det hun har opplevd | At det er små datamaskiner inni sålene på skoene | At de lukter // Sko kan ikke huske. Men hun husker når hun ser på dem. // Hvem er det egentlig som husker?
F: Hva husker «skoene»? | et mål | en dag med hagl | et rop || en bursdag | ei hytte // Se på de fire korte linjene.
V: Hvilken følelse er det i de to siste linjene? | stolt og litt trist på én gang | bare sint på dem som kjøpte skoene | kjedelig // Hun er glad for at broren liker dem, men det var hennes. // Hvorfor er linjene så korte, tror du?
## Vinteren pakker | 🧳 | 3.5
Vinteren pakker kofferten.
Først legger den ned mørket,
pent brettet.
Så istappene, én for én,
i ullsokker så de ikke knekker.

Den ser under senga.
Der ligger en snøfonn
den hadde glemt.

På trappa snur den seg.
«Har jeg alt?»
«Ja», sier våren og holder døra.
«Takk for lånet», sier vinteren.
«Vi sees i november.»
V: Hva handler diktet om? | at det blir vår | en ferie i Syden | et tyveri // Når vinteren drar, kommer våren.
V: Hva slags virkemiddel er det at vinteren pakker koffert? | besjeling | rim | fakta // Vinteren oppfører seg som et menneske. Det kaller vi **besjeling**.
V: Hva kan «snøfonna under senga» være i virkeligheten? | en flekk med snø som ligger igjen i skyggen | en kald madrass som noen har lagt fra seg ute | en isbjørn // Om våren ligger det ofte igjen snø der sola ikke når. // Hvor ligger snøen lengst om våren?
V: Hvordan er stemningen mellom vinteren og våren? | vennlig og høflig | sint og bråkete | redd // Våren holder døra, og vinteren takker for lånet. // Hva gjør våren for vinteren?
V: Hva er det vinteren har **lånt**? | landet, helt til neste vinter | kofferten | døra // Årstidene bytter på å ha det. I november kommer vinteren igjen. // Hva er det årstidene bytter på å ha?
## Ord er små båter | ⛵ | 4
Ord er små båter
jeg setter på vann.
Noen kommer fram med en gang.
Noen driver rundt i årevis
og legger til kai
en tirsdag
når du trenger dem.

Andre går på et skjær.
Dem skulle jeg gjerne hatt igjen.

Pass på hva du laster.
Du er havnesjef
i din egen munn.
V: Hva blir ord sammenlignet med? | båter | havner | tirsdager // «Ord er små båter …»
V: Hva kan være et ord som «går på et skjær»? | noe du sa, som såret noen | et ord på engelsk som er vanskelig å si | et navn // «Dem skulle jeg gjerne hatt igjen» betyr at jeg angrer. // Hvilke ord skulle du ønske at du ikke hadde sagt?
V: Hva betyr «Du er havnesjef i din egen munn»? | Du bestemmer hva du sier | Du må pusse tennene hver kveld | Du skal jobbe på båt // En havnesjef bestemmer hvilke båter som får dra. // Hva gjør en havnesjef?
V: Hva slags ord «driver rundt i årevis»? | noe noen sa for lenge siden, som plutselig hjelper | ord ingen har hørt, fordi de er så gamle | ord som er skrevet feil // Et godt råd kan komme til nytte mange år senere. // Har noen sagt noe til deg som du husker ennå?
P: Hva står bildene for? | båten = ordet | skjæret = noe som går galt | havnesjefen = den som snakker // Et bilde i et dikt som er med hele veien, holder fast ved det samme. // Bytt ut hvert bilde med noe fra virkeligheten.
## Heisen (et dikt om å vente) | 🛗 | 4.5
4

3

Jeg har øvd på dette i heisen
hver dag siden mandag:
«Hei.»

2

Bare det. «Hei.»
Kanskje: «Hei, fin genser.»

1

Døra går opp.
Der står hun.

«Hei», sier hun.
«Fin genser.»
V: Hva betyr tallene i diktet? | hvilken etasje heisen er i | hvor gammel hun er | hvor mange gensere hun har // Heisen går ned fra 4 til 1.
V: Hva har jeg-personen øvd på? | å si hei | å kjøre heis | å strikke // «Jeg har øvd på dette i heisen …»
V: Hva er overraskelsen på slutten? | Den andre sier akkurat det jeg-personen hadde tenkt å si | Heisen stopper | Det er feil etasje // Kanskje har hun øvd, hun også! // Hvem sier «Fin genser»?
V: Hvorfor er det så mye luft mellom linjene? | Det føles som å vente | Papiret var stort | Dikteren glemte ordene // Formen på diktet hjelper oss å **kjenne** ventingen. // Hvor lang tid går det mellom etasjene?
V: Hva sier diktet om å være sjenert? | Den andre er kanskje like nervøs som deg | Man bør ta trappa i stedet for heisen | Man skal aldri snakke først // Begge ville si det samme. // Hva kan den andre ha gjort i **sin** heis?
## Spørsmål til et tre | 🌳 | 5
Teller du ringene dine,
eller gjør du som meg
og glemmer hvor gammel du er
når du leker?

Var det vondt da greina brakk?
Hvem trøstet?

Hvor lenge må jeg stå stille
før en fugl
tror at jeg er hjemme?

Vinden går gjennom krona.
Det er ikke et svar.
Det er ikke *ikke* et svar.
V: Hvem er det som spør? | et barn, eller en som husker å leke | en fugl | vinden // «… eller gjør du som meg og glemmer hvor gammel du er når du leker?»
V: Hva er «ringene»? | årringene inni stammen | ringer av gull som henger på greinene | fugler som flyr // Et tre får én ring for hvert år. // Hva forteller ringene i et tre?
V: Hva er diktet bygd opp av? | spørsmål | en oppskrift | rim // Spørsmål er en fin måte å få leseren til å tenke på.
V: Hva betyr «Det er ikke **ikke** et svar»? | Kanskje svarer treet likevel, på sin måte | Treet sa nei | Dikteren skrev ordet to ganger ved en feil // Når noe ikke er **ikke** et svar, kan det være et svar likevel. // Hva kan suset i bladene bety?
V: Hva må man være for at en fugl skal tro at man er «hjemme» for den? | stille og tålmodig som et tre | høy og sterk som en fjellvegg | flink til å synge // Da ligner man på treet. // Hvor bor fuglen?
`);
const LIGN4 = linjer(`Han er sterk som ___.|en bjørn|en blomst|en fjær
Hun er rask som ___.|et lyn|en snegl|en stein
Det var stille som ___.|i graven|på en kamp|i en bjørnehule med trommer
Jeg er sulten som ___.|en ulv|en stol|et teppe
Huden var myk som ___.|silke|grus|bark
Han er lur som ___.|en rev|en sau|en sko
Det var mørkt som ___.|i en sekk|i en lampe|i en snøhaug i sola
Hun var glad som ___.|en lerke|en murstein|et regnskap
Rommet var kaldt som ___.|is|suppe|ull
Hendene var harde som ___.|stein|smør|dun`);
const BESJ4 = [["besjeling", ["Månen myste gjennom gardinen.", "Trappa klaget da vi gikk på den.", "Vekkerklokka skrek på meg.", "Vinden hvisket i gresset.", "Skoene ventet tålmodig i gangen.", "Sola gjemte seg bak en sky."]], ["sammenligning", ["Snøen lå som et teppe.", "Han sov som en stein.", "Øynene lyste som stjerner.", "Håret var som en eksplosjon.", "Hun svømte som en fisk.", "Stemmen var myk som smør."]], ["gjentakelse", ["Aldri, aldri, aldri mer!", "Jeg ventet. Og ventet. Og ventet.", "Regn på taket, regn på veien, regn på meg."]], ["lydord", ["Plask! Der lå jeg i dammen.", "Klirr! Der gikk vinduet.", "Det smalt og knitret i peisen."]]];
ferdighet({
  id: "l4-dikt", fag: "lesing", trinn: 4, kap: "Dikt, teater og bøker", navn: "Dikt og sanger", ikon: "🎶", om: "Et dikt sier mye med få ord. Finn bildene og rytmen.",
  forklar: () => [
    { t: "Et dikt har få ord og mye luft. Hver linje heter en **verselinje**, og en gruppe linjer heter en **strofe**.", f: side([["Bladene danser,"], "bladene ler,", " ", ["ett blir igjen"], "på den øverste kvist."], { p: .8 }) },
    { t: "**Sammenligning:** Dikteren sier at noe er **som** noe annet. Da ser du det for deg.", f: kort([["👣", "tær"], ["🌭", [["som pølser", "rod"]]]], { s: 22 }) },
    { t: "**Besjeling:** Ting og dyr gjør som mennesker. Månen smiler, og trappa klager.", f: snakk([["🌙", "God natt! Jeg passer på."]]) },
    { t: "Sanger har ofte **vers** og **refreng**. Refrenget er det samme hver gang. Derfor husker du det!", f: kort([["🎵", "vers"], ["🎶", [["refreng", "rod"]]], ["🎵", "vers"], ["🎶", [["refreng", "rod"]]]], { s: 19, p: .7 }) },
    { t: "Vanlig feil: å tro at dikt **må** rime. Mange dikt gjør ikke det. Les det høyt to ganger, og spør: Hva **ser** jeg? Hva **føler** jeg?", f: kort([["👀", "ser"], ["💛", [["føler", "rod"]]]], { s: 23 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.35, .3, .25, .2, .2][n - 1])) {
      const k = r.hel(0, 2);
      if (k === 0) { const x = r.av(LIGN4); return { type: "valg", sp: "Hvilken sammenligning passer?", fig: storT(x[0].replace("___.", "_____"), 24), svar: x[1], feil: [x[2], x[3]], hint: "Hva er kjent for å være akkurat slik?", losning: `${x[0].replace("___", `**${x[1]}**`)} Sammenligninger lager bilder i hodet.` }; }
      if (k === 1) { const a = r.av(BESJ4.slice(0, n < 3 ? 2 : 4)), s = r.av(a[1]); return { type: "valg", sp: "Hvilket triks bruker dikteren her?", fig: storT(s, 24), svar: a[0], feil: BESJ4.filter(x => x !== a).map(x => x[0]).slice(0, n < 3 ? 2 : 3), hint: "Står det «som»? Gjør en ting noe bare mennesker gjør? Kommer noe igjen? Høres ordet ut som en lyd?", losning: `**${stor1(a[0])}:** ${{ besjeling: "En ting oppfører seg som et menneske.", sammenligning: "Noe er **som** noe annet.", gjentakelse: "De samme ordene kommer flere ganger.", lydord: "Ordet høres ut som lyden det betyr." }[a[0]]}` }; }
      const a = r.trekk(BESJ4[0][1], n < 3 ? 2 : 3), b = r.trekk(BESJ4[1][1], n < 3 ? 2 : 3); return { type: "sorter", sp: "Besjeling eller sammenligning?", kurver: ["besjeling", "sammenligning"], ting: [...a.map(x => [x, 0]), ...b.map(x => [x, 1])], hint: "Ved sammenligning står det nesten alltid **som**.", losning: `**Besjeling:** ${a.join(" ")}\n**Sammenligning:** ${b.join(" ")}` };
    }
    return lesG(DIKT4, n, r, { b: .5 });
  }
});

/* ---------- Teater ---------- */
const TEATER4 = tekster(`
## Togkupeen | 🚂 | 1
**Roller:** ANNA, KIM, KONDUKTØREN

*(Anna og Kim sitter på toget. Det står en stor eske mellom dem. Esken rører på seg.)*

**ANNA** *(hvisker):* Sitt stille!
**KIM:** Det er ikke meg. Det er esken.
**KONDUKTØREN** *(kommer inn):* Billetter, takk! Hva er det i esken?
**ANNA** *(fort):* Bøker.
**ESKEN:** Mjau!
**KIM:** Det er … veldig morsomme bøker.
V: Hvor mange roller står det øverst? | tre | to | fire // Anna, Kim og konduktøren.
V: Hva er det i esken? | en katt | bøker | billetter // Esken sier «Mjau!».
V: Hvordan skal Anna si «Sitt stille!»? | lavt | høyt | syngende // Det står *(hvisker)* foran replikken.
V: Hvorfor er slutten morsom? | Vi vet at det er en katt, men Kim later som noe annet | Konduktøren har glemt å telle hvor mange dyr som er om bord | Bøkene er tunge // Bøker sier ikke mjau! // Hva vet du som konduktøren ikke vet?
M: Trykk på det som **ikke** skal sies høyt på scenen. | Billetter, takk! | *(Esken rører på seg.) | Det er ikke meg. | Bøker. // Det i parentes forteller hva vi skal **se**. Det kalles en **sceneanvisning**.
## Kongen har hikke | 🤴 | 2
**Roller:** KONGEN, TJENEREN, LEGEN, KOKKEN

*(Kongen sitter på tronen med krona på skakke.)*

**KONGEN:** Jeg skal holde – hikk! – tale om – hikk! – ti minutter!
**TJENEREN** *(løper rundt):* Lege! Vi trenger en lege!
**LEGEN:** Hold pusten og tell til tretti.
**KONGEN:** En, to – hikk! – en, to – hikk!
**KOKKEN** *(stikker hodet inn):* Unnskyld. Jeg mistet kaka i gulvet. Hele kaka. Den store.
**KONGEN** *(reiser seg):* KAKA?!

*(Stille. Alle ser på kongen.)*

**TJENEREN:** Hikken er borte!
**KOKKEN:** Bra. Kaka står på bordet. Jeg løy.
V: Hva er problemet til kongen? | Han har hikke og skal holde tale | Han er sulten før en stor fest | Han har mistet krona // Det kommer fram i den første replikken.
V: Hvordan ble hikken borte? | Han ble skremt | Han holdt pusten | Han spiste kake // Han ble så forskrekket at hikken forsvant.
V: Mistet kokken kaka? | Nei, det var et triks | Ja, hele kaka | Ja, men bare litt // «Bra. Kaka står på bordet. Jeg løy.» // Les den siste replikken.
V: Hvem løste problemet? | kokken | legen | tjeneren // Legens råd virket ikke.
V: Hvorfor er **KAKA** skrevet med store bokstaver? | Kongen roper | Det er et navn | Det er en sceneanvisning // Store bokstaver, spørsmålstegn og utropstegn viser at han skriker. // Hvordan ville **du** sagt den replikken?
P: Hvem sier hva? | kongen = «En, to – hikk!» | legen = «Hold pusten og tell til tretti.» | tjeneren = «Hikken er borte!» // Navnet står foran hver replikk.
## Den siste busslappen | 🎟️ | 3
**Roller:** SAMIRA, TOBIAS

*(To barn på en benk. Det blåser. En busslapp ligger på bakken mellom dem. Begge ser på den. Ingen sier noe.)*

**SAMIRA:** Er den din?
**TOBIAS:** Nei. Er den din?
**SAMIRA:** Nei.

*(Pause. Tobias kjenner etter i lommene.)*

**TOBIAS:** Jeg har mistet min.
**SAMIRA** *(ser på ham):* Så da **er** den din?
**TOBIAS:** Jeg vet ikke. Kanskje. Hva om den er din?
**SAMIRA:** Jeg går. Jeg bor rett der borte.
**TOBIAS** *(tar opp lappen):* Men hvorfor sitter du her, da?

*(Samira ser ned på skoene sine.)*

**SAMIRA:** Det er litt stille hjemme.

*(Bussen kommer. Tobias blir sittende.)*
V: Hvem mistet nok busslappen? | Tobias | Samira | bussjåføren // Han kjente etter i lommene og fant den ikke.
V: Hvorfor sitter Samira på benken? | Det er litt stille hjemme | Hun venter på bussen | Hun har mistet nøkkelen // Hun bor rett ved siden av og skal ikke ta bussen.
V: Hva gjør Tobias når bussen kommer? | Han blir sittende | Han går på | Han løper hjem // Det står i den siste sceneanvisningen.
V: Hvorfor gjør han det? | Han skjønner at Samira trenger selskap | Han har mistet lappen og kommer ikke inn | Han liker vind // Han har lappen i hånda, men lar bussen gå. // Hva hadde Samira nettopp sagt?
V: Hva betyr *(Pause.)*? | Skuespillerne skal være stille en stund | Publikum skal gå ut | Stykket er slutt // Stillhet kan fortelle like mye som ord. // Hva skjer på scenen når ingen snakker?
V: Hvorfor ser Samira ned på skoene sine? | Det er vanskelig å si det hun skal si | Hun har fått nye sko som hun vil vise fram | Skolissene er løse // Kroppen røper følelsene. // Hva gjør du når du skal si noe litt trist?
## Rettssaken mot ulven | 🐺 | 4
**Roller:** DOMMEREN (en ugle), ULVEN, DEN TREDJE GRISEN, VITNET (ei skjære)

*(Uglen banker med klubba.)*

**DOMMEREN:** Ulven er tiltalt for å ha blåst ned to hus. Hva sier du til det?
**ULVEN:** Jeg øvde på tuba. *(Løfter opp en bulkete tuba.)*
**DEN TREDJE GRISEN:** Tuba! Han banket på og sa at han ville komme inn og ta oss!
**ULVEN:** Jeg sa at jeg ville komme inn og ta **en låt**. De slo igjen døra før jeg fikk snakke ferdig.
**DOMMEREN:** Er det noen vitner?
**VITNET:** Jeg så alt. Først kom han med en tuba. Så kom det en lang, dyp tone. Så falt huset. Det var bygd av strå, da. Hvem bygger hus av **strå**?

*(Uro i salen.)*

**DEN TREDJE GRISEN:** Og den store gryta på peisen min? Den han falt oppi?
**ULVEN** *(lavt):* Jeg lette etter et sted med god klang.
**DOMMEREN** *(tenker lenge):* Retten må ta en pause.
V: Hva er ulven tiltalt for? | å ha blåst ned to hus | å ha stjålet en tuba | å ha spist skjæra // Dommeren sier det i den første replikken.
V: Hvorfor falt huset, hvis vi skal tro ulven? | Han spilte tuba | Han dyttet det | Det var storm // Han sier at han øvde på tuba.
V: Hvilket eventyr bygger stykket på? | De tre små grisene | Rødhette | Gullhår // Strå, blåse ned hus og griser! // Hvilket eventyr har hus av strå?
V: Hvem er mest nøytral i saken? | dommeren | grisen | ulven // Dommeren skal høre på begge sider. // Hvem har ikke noe å vinne på å lyve?
V: Vet vi til slutt hvem som har rett? | Nei, vi må gjøre oss opp en mening selv | Ja, ulven, for han fikk snakke lengst til slutt | Ja, grisen // «Retten må ta en pause.» Forfatteren lar det være åpent. // Hva sier dommeren til slutt?
F: Hva støtter ulvens forklaring? | Vitnet så en tuba | Huset var av strå || Han falt i gryta på peisen | Han ville inn // Et **bevis** er noe som gjør forklaringen mer sannsynlig. // Hva sa skjæra?
## Generalprøven | 🎭 | 4.5
**Roller:** LÆREREN, OLIVIA, MAGNUS, JIN

*(En scene inni scenen. Barna øver på et stykke om månelandingen. Magnus har en salatbolle på hodet.)*

**MAGNUS** *(høytidelig):* Dette er et lite skritt for …
**LÆREREN:** Stopp. Du skal ikke gå **ned** fra månen. Du skal gå ned fra **stigen**.
**OLIVIA:** Kan ikke jeg være astronaut? Jeg har vært stein i tre uker.
**LÆREREN:** Du er en veldig god stein.
**JIN:** Jeg synes at steinen er viktig. Uten stein, ingen måne.

*(Olivia reiser seg. Hun er malt grå.)*

**OLIVIA:** Vet dere hva? Jeg vil ha en replikk.
**MAGNUS:** Steiner kan ikke snakke.
**OLIVIA:** Folk går rundt med salatbolle på hodet, men **det** er umulig?

*(Lang pause. Læreren blar i papirene sine. Så skriver hun noe.)*

**LÆREREN:** Fra begynnelsen. Steinen har den første replikken.
V: Hva er Olivias rolle fra starten av? | en stein | en astronaut | månen // «Jeg har vært stein i tre uker.»
V: Hva mener Olivia når hun snakker om salatbollen? | Hvis vi kan late som at det er en hjelm, kan en stein snakke | Magnus burde ta den av, for bollen trengs til salat etter forestillingen | Hun er sulten // På teater kan alt være noe annet. // Hva er salatbollen egentlig på scenen?
V: Hvem sørger for at Olivia får det som hun vil? | læreren | Magnus | Jin // Hun skriver om stykket. // Hva skriver læreren, tror du?
V: Hva betyr «en scene inni scenen»? | Skuespillerne spiller folk som øver på et skuespill | Det er to teatre i samme by som spiller samtidig | De er på månen // Rollene har egne roller!
V: Hva er en **generalprøve**? | den siste øvingen før forestillingen | en vanskelig prøve i matte | premien for beste skuespiller // Da øver man på alt, med kostymer og lys. // Hva har Magnus og Olivia på seg?
V: Hvordan støtter Jin Olivia? | Jin sier at steinen er viktig | Jin ler høyt så ingen hører feilen | Jin vil være stein selv // «Uten stein, ingen måne.»
## To hus, to middager | 🏠 | 5
**Roller:** FAR, NOOR (9), MOR (stemme på telefonen)

*(Noor pakker sekken på gulvet. Far rører i ei gryte.)*

**FAR:** Har du husket tannbørsten?
**NOOR:** Jeg har én der og én her, pappa. Det har jeg hatt i to år.
**FAR** *(til gryta):* Ja. Det er klart.

*(Telefonen ringer. Noor setter den på høyttaler.)*

**MOR:** Hei, vennen! Jeg lager lasagne. Den du liker!
**NOOR** *(ser på gryta til far)*: Å. Så godt.
**FAR** *(legger på lokket. Lavt):* Lasagne er godt.

*(Noor ser fra telefonen til gryta og tilbake.)*

**NOOR:** Mamma, kan du sette den i kjøleskapet til i morgen? Jeg spiser her først. Pappa har laget noe som lukter … *(snuser)* … rart.
**MOR** *(ler):* Klart det.
**FAR:** Det er bestefars oppskrift.
**NOOR** *(finner to skjeer):* Jeg vet det. Det er derfor det lukter rart.

*(De spiser rett fra gryta.)*
V: Hvor skal Noor den dagen? | til mor | til bestefar | på ferie // Noor pakker sekken, og mor lager middag.
V: Hvorfor har Noor to tannbørster? | Noor bor to steder | Den ene er ødelagt | Den ene er til bestefar // «Jeg har én der og én her.»
V: Hvorfor legger far på lokket? | Han tror at maten hans ikke lenger trengs | Maten er ferdig og må holde seg varm lenge | Han er sint på mor // Han sier «Lasagne er godt», men han sier det lavt. // Hva hadde han håpet på?
V: Hvordan løser Noor det? | Begge får lage mat, bare på hver sin dag | Noor spiser ingenting før de blir enige igjen | Noor sier at lasagne er best // Ingen blir lei seg. // Hva spør Noor mor om?
V: Mener Noor at maten er vond? | Nei, det er en kjærlig spøk | Ja, den må kastes med en gang | Ja, derfor går Noor // Noor finner to skjeer og spiser rett fra gryta. // Hva gjør Noor etterpå?
V: Hvor finner vi det viktigste i dette stykket? | i det de **gjør** mens de snakker | i oppskriften som henger på kjøleskapet | i det mor sier // Lokket, blikket og de to skjeene forteller hva de føler. // Se på det som står i parentes.
## Reklamepause i romskipet | 🚀 | 2.5
**Roller:** KAPTEINEN, ROBOTEN PLING, STEMMEN

*(Alarmen går. Røde lys blinker.)*

**KAPTEINEN:** Pling! Hvor lenge er det til vi kolliderer?
**PLING:** Tretti sekunder. Men først: litt reklame.
**STEMMEN** *(glad musikk):* Er du lei av skitne romdrakter? Prøv Stjernevask!
**KAPTEINEN:** Skru av! Nå!
**PLING:** Du har valgt gratisversjonen, kaptein.
**KAPTEINEN** *(river seg i håret):* Hvor lenge igjen?
**PLING:** Fem sekunder … til neste reklame.

*(Smell. Lyset går. Stille.)*

**STEMMEN** *(i mørket):* Stjernevask. Fjerner alle flekker.
V: Hva er faren i stykket? | Romskipet skal kollidere | Romdraktene er skitne | Roboten er sulten og sint // Kapteinen spør hvor lenge det er til de kolliderer.
V: Hvorfor kan ikke kapteinen skru av reklamen? | Han har gratisversjonen | Han liker den | Knappen er blitt borte // «Du har valgt gratisversjonen, kaptein.»
V: Hva gjør stykket narr av? | at reklame kommer når det passer dårligst | at romfart er både farlig, dyrt og vanskelig | at roboter er dumme // Har du opplevd det når du ser på noe spennende? // Når kommer reklamen?
V: Hvordan vet vi hva som skjer til slutt? | Vi hører et smell, og lyset går | Kapteinen forteller det | Det står på en plakat // På teater kan lyd og lys fortelle.
S: Hva er det? | noen sier det: «Skru av! Nå!»; «Tretti sekunder.» | sceneanvisning: Røde lys blinker; Alarmen går // Sceneanvisninger står i parentes og blir ikke sagt høyt.
`);
const REPL4 = linjer(`Jeg fikk det til!|jublende|gråtende|gjespende
Er det … noen der?|redd og lavt|glad og høyt|sint
Gå vekk fra kanten!|høyt og fort|rolig og søvnig|lattermildt
Ja, ja. Som du vil.|oppgitt|jublende|redd
Hysj! Babyen sover.|hviskende|ropende|syngende
Jeg er så glad i deg.|varmt og mykt|surt|fort og høyt
Nei! Ikke rør den!|bestemt|søvnig|drømmende
Må vi gå alt nå?|skuffet|sjokkert og sint|hviskende av redsel`);
ferdighet({
  id: "l4-teater", fag: "lesing", trinn: 4, kap: "Dikt, teater og bøker", navn: "Les et skuespill", ikon: "🎭", om: "Roller, replikker og hemmelige beskjeder i parentes.",
  forklar: () => [
    { t: "Et skuespill er en fortelling der alt blir **sagt** eller **vist**. Det er ingen forteller som forklarer.", f: kort([["🎭", "teater"]], { s: 24 }) },
    { t: "Først står det hvem som er med. Det er **rollene**. Så står navnet foran det personen sier. Det er **replikken**.", f: side([["ANNA:"], "Hva er det i esken?", ["KIM:"], "Ingenting!"], { p: .7 }) },
    { t: "Det som står i parentes, skal ikke sies høyt. Det er en **sceneanvisning**. Den sier hva du skal gjøre, eller hvordan du skal si det.", f: side(["KIM ", ["(gjemmer esken bak ryggen):"], "Ingenting!"]) },
    { t: "Se forskjellen! De samme ordene kan bety noe helt nytt når **måten** er ny.", f: snakk([["😄", "Så fint!"], ["😒", "Så fint …"]]) },
    { t: "Vanlig feil: å hoppe over parentesene. Da går du glipp av halve historien! Les stykket sammen med noen, og ta hver deres rolle.", f: kort([["👧", "Anna"], ["🧒", "Kim"], ["🙌", [["spill!", "rod"]]]], { s: 23 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.3, .3, .2, .15, .12][n - 1])) { const x = r.av(REPL4); return { type: "valg", sp: "Hvordan ville du sagt denne replikken?", fig: storT(`«${x[0]}»`, 26), svar: x[1], feil: [x[2], x[3]], hint: "Se for deg det som skjer. Hvordan har personen det?", losning: `Denne passer best å si slik: **${x[1]}**. Prøv selv!` }; }
    return lesG(TEATER4, n, r, { b: .5 });
  }
});

/* ---------- Bokomtaler ---------- */
const BOKOM4 = tekster(`
## «Hunden som kunne lese» | 🐶 | 1
**Av Sofie, 9 år**

Boka handler om hunden Pelle. Han lærer å lese av ei gammel dame som heter Ida. Det er hemmelig, og bare hun vet det.

Jeg lo høyt da Pelle leste matseddelen på restauranten! Tegningene er fine. Boka er lett å lese, og kapitlene er korte.

Passer for deg som liker dyr og vil le.

**Terningkast 5** 🎲
V: Hva handler boka om? | en hund som lærer å lese | ei dame som selger hunder | en restaurant // Det står i den første delen.
V: Hva synes Sofie om boka? | Hun liker den godt | Hun synes den er kjedelig | Hun leste den ikke // Hun gir den en femmer og lo høyt.
V: Hvem passer boka for? | en som liker dyr og vil le | en som vil lære om planeter | en som vil ha noe skummelt // Sofie skriver det selv.
S: Hva er fakta om boka, og hva er meningen til Sofie? | fakta: hunden heter Pelle; Ida vet hemmeligheten | mening: tegningene er fine; boka er morsom // Fakta er likt for alle som leser boka.
## «Alt om hai» | 🦈 | 1.5
**Av Elias, 10 år**

Dette er en faktabok. Den har 60 sider og mange bilder. Jeg lærte at hvalhaien er den største fisken i verden, og at den spiser bitte små dyr!

Noen av ordene var vanskelige, men bak i boka er det en ordliste. Jeg savnet mer om haier i Norge.

Les den hvis du lurer på noe. Du kan hoppe rundt og lese det du vil først.

**Terningkast 4** 🎲
V: Hva slags bok er det? | en faktabok | et eventyr | en krim // «Dette er en faktabok.»
V: Hva finner du bak i boka? | en ordliste | et spill | en tegneserie // Den forklarer de vanskelige ordene.
V: Hva savnet Elias? | mer om haier i Norge | flere bilder | en hund // Det er grunnen til at den ikke fikk en sekser, kanskje.
V: Hvorfor kan man «hoppe rundt» i denne boka? | Faktabøker trenger ikke å leses fra start til slutt | Sidene er løse, så de kan ligge i feil rekkefølge | Boka er kort // I en fortelling må du lese i rekkefølge. I en faktabok kan du velge. // Hva skjer hvis du hopper rundt i en krim?
## «Tretten trinn ned» | 🕯️ | 2.5
**Av Ingeborg, 4B**

Jeg leste den under dyna med lommelykt, og det angrer jeg på!

Tvillingene Mo og Ada flytter inn i et gammelt hus. Trappa til kjelleren har tolv trinn. Men noen netter har den tretten.

Forfatteren er flink til å stoppe akkurat når det er mest spennende. Da **må** du lese ett kapittel til. Slutten røper jeg ikke, men den er lurere enn jeg trodde.

Er du lettskremt, bør du kanskje lese den om dagen.

**Terningkast 6** 🎲
V: Hva er mystisk i boka? | Trappa får et trinn til noen netter | Huset er helt nytt, men ser gammelt ut | Tvillingene er usynlige // Tolv trinn, men noen netter tretten.
V: Angrer Ingeborg egentlig på at hun leste boka? | Nei, hun mener at den var skikkelig skummel | Ja, hun ga den en ener | Ja, hun ble ikke ferdig // Hun ga den en sekser! // Hvilket terningkast fikk den?
V: Hvorfor røper hun ikke slutten? | Da blir det ikke spennende for andre | Hun husker den ikke | Hun ble ikke ferdig med å lese boka // En god bokomtale gir lyst til å lese, men tar ikke fra deg overraskelsen. // Hvordan ville det vært å vite det før du begynte?
V: Hvem bør **ikke** lese boka på kvelden? | den som er lettskremt | den som liker krim | den som har tvillingsøsken // Det står nesten til slutt.
## «Dikt for deg som ikke liker dikt» | 🎶 | 3
**Av Yonas, 4A**

Jeg liker ikke dikt. Derfor lånte jeg denne.

Det første diktet er bare ett ord: «Hallo?» Det andre handler om en ostehøvel som er forelsket. Ett må leses opp ned.

Jeg skjønte ikke alle. Men det gjorde ikke noe, for noen av dem likte jeg uten å vite hvorfor. Det har aldri hendt meg før.

Boka er tynn. Du kan lese ett dikt mens du venter på bussen.

**Terningkast:** Jeg vet ikke. Jeg har lest den tre ganger.
V: Hvorfor lånte Yonas boka? | Tittelen passet på ham | Læreren sa at han måtte | Den var tykk // Han liker ikke dikt, og boka er for dem som ikke liker dikt.
V: Hva mener Yonas **egentlig** om boka? | Han liker den bedre enn han hadde trodd | Den er dårlig | Den er for lang // Han har lest den tre ganger! // Hvor mange ganger leser man noe man ikke liker?
V: Må man forstå alt for å like det, ifølge Yonas? | Nei | Ja | Bare hvis det rimer // «… noen av dem likte jeg uten å vite hvorfor.»
V: Når passer det å lese ett dikt, ifølge omtalen? | når du venter på bussen | når du skal lære noe utenat | før du sover // Boka er tynn, og diktene er korte.
## «Kaptein Lunsj redder verden» | 🦸 | 3.5
**To omtaler av samme bok**

**Mille:** Endelig en superhelt som er redd for alt! Kaptein Lunsj har en kappe laget av matpapir og kan snakke med brødskiver. Tegneserien er tullete på en smart måte. Jeg har lest den to ganger. **6**

**Ulrik:** Tegningene er bra, men historien henger ikke sammen. På side 12 mister han kappa, og på side 14 har han den på seg igjen. Vitsene om leverpostei ble litt mange. **3**
S: Hvem mener hva? | Mille: den er smart og tullete | Ulrik: historien henger ikke sammen; det er for mange vitser om leverpostei // De har lest samme bok og sett ulike ting.
V: Hva gjør Ulrik for å vise at han har rett? | Han viser til sidetall | Han roper | Han spør Mille // «På side 12 … og på side 14 …» Da kan andre sjekke det. // Hvordan kan du sjekke det han påstår?
V: Hva slags bok er det? | en tegneserie | en faktabok | en diktsamling // Mille skriver det.
V: Du er opptatt av at alt må være logisk. Hvem bør du høre på? | Ulrik | Mille | ingen av dem // Han legger merke til feil i historien. // Hvem av dem bryr seg om at ting henger sammen?
V: Kan begge ha rett? | Ja, det kommer an på hva man synes er viktig | Nei, terningkastet må være likt for alle som leser | Nei, bare én kan ha rett // En omtale er en **mening** med grunner. // Er en bokomtale fakta eller mening?
## «Brevene i låven» | ✉️ | 4.5
**Av Hedvig, 10 år**

Dette er en stille bok. Det er ingen drager og ingen eksplosjoner. Jeg holdt på å legge den fra meg på side 20. Er du sånn som meg, så hold ut til side 30!

Da finner Arn et brev fra 1944 i veggen på låven. Så finner han et til. Den som skrev dem, var like gammel som ham. Og hun gjemte seg.

Forfatteren forklarer aldri hva Arn føler. Hun skriver at han lar være å spise, eller at han går den lange veien hjem. Da må du finne det ut selv.

Jeg gråt på side 112. Det er lov.

**Terningkast 6, men spør en voksen om å lese den samtidig. Du får lyst til å snakke om den.**
V: Hvorfor bør man holde ut til side 30? | Da begynner det spennende | Da er boka slutt | Da kommer det en drage inn i boka // Da finner Arn det første brevet.
V: Hvordan viser forfatteren følelser i boka? | gjennom det Arn gjør | gjennom tegninger | ved å skrive «han var trist» // «… at han lar være å spise, eller at han går den lange veien hjem.» // Hva kan det bety at noen går den lange veien hjem?
V: Hvorfor gjemte jenta i brevene seg, tror du? | Det var krig i 1944 | Hun lekte gjemsel | Hun hadde ødelagt noe // I 1944 var det krig i Norge og store deler av verden. // Hva skjedde i Norge i 1944?
V: Hvorfor skriver Hedvig «Det er lov»? | Så ingen skal skamme seg over å gråte av en bok | Fordi det står inni boka at man må gråte | Fordi hun er streng // Hun er vennlig mot leseren. // Hvem snakker hun til?
V: Hvorfor bør en voksen lese den samtidig? | Man får lyst til å snakke om den | Skriften er for liten | Den er på et annet språk // Noen bøker trenger man å dele.
## «Hvor mange kilo er en sky?» | ☁️ | 4
**Av Johannes, 4B**

Hver side stiller et spørsmål, og når du blar om, får du svaret. En vanlig, hvit godværssky kan veie flere hundre tusen kilo. Likevel flyter den, for vannet er delt i bitte små dråper!

**Bra:** korte svar, gode bilder, et register bak der alt står fra A til Å.
**Ikke bra:** Boka er fra 2009. Der står det at vi har funnet omtrent 340 planeter rundt andre stjerner. Jeg sjekket: Nå er det flere **tusen**!

Så: Bruk den til å bli nysgjerrig, men sjekk tallene et annet sted også.

**Terningkast 4**
V: Hvordan er boka bygd opp? | spørsmål på én side og svar på den neste | som en lang fortelling med en helt og en skurk | bare bilder // Det står i den første setningen.
V: Hva er problemet med tallet på planeter? | Boka er gammel, og vi vet mer nå | Forfatteren løy om hvor mange det var | Planetene er borte // Forskerne finner nye hele tida. // Når er boka fra?
V: Hva gjorde Johannes som var lurt? | Han sjekket et annet sted | Han kastet boka og skrev noe annet | Han regnet det ut selv // To kilder er bedre enn én. // Hvordan fant han ut at tallet var gammelt?
V: Hva er et **register**? | en liste bak i boka som viser hvor alt står | en rekke med vanskelige spørsmål på første side | forsida // Der står ordene fra A til Å med sidetall.
F: Hva liker Johannes ved boka? | korte svar | gode bilder | registeret || at den er fra 2009 | at den er tykk // Se under **Bra**.
`);
const BAK4 = linjer(`«Klokka tolv ringer telefonen. Det er ingen der. Klokka tolv neste natt ringer den igjen …»|grøsser
«Hvem tok diamanten? Fire hadde nøkkel. Alle lyver om noe.»|krim
«Her lærer du alt om vulkaner, jordskjelv og tsunamier. Med 80 bilder og kart.»|faktabok
«Året er 1349. Sunniva må forlate gården, og hun tar bare med seg geita.»|historisk fortelling
«I 2412 er alle skoler på Mars. Milo har glemt matpakka på jorda.»|science fiction
«Dragen vil ikke lenger spy ild. Den vil bake.»|fantasy
«100 vitser du kan fortelle til besteforeldre.»|vitsebok
«Små tekster med mye luft. Noen rimer. Noen gjør ikke det.»|diktsamling
«Slik ble gutten fra fiskeværet en verdenskjent musiker. En sann historie om et liv.»|biografi
«Steg for steg: 40 middager barn kan lage selv.»|kokebok`);
const LESERE4 = [["Emma lurer på hvorfor noen fjell kan sprute ild.", "faktabok"], ["Ali liker å løse mysterier.", "krim"], ["Sara vil le sammen med bestefar.", "vitsebok"], ["Lars vil grøsse litt.", "grøsser"], ["Mina drømmer om å bo i verdensrommet.", "science fiction"], ["Tor vil vite hvordan livet til en kjent person har vært.", "biografi"], ["Hana vil lage middag selv.", "kokebok"], ["Emil elsker drager og trolldom.", "fantasy"], ["Nora vil lese om hvordan barn hadde det for lenge siden.", "historisk fortelling"], ["Kim liker rim, rytme og få ord på hver side.", "diktsamling"]];
ferdighet({
  id: "l4-bok", fag: "lesing", trinn: 4, kap: "Dikt, teater og bøker", navn: "Velg bok og les omtaler", ikon: "📚", om: "Hvilken bok er noe for deg? Bruk baksida, sjangeren og andres omtaler.",
  forklar: () => [
    { t: "Det finnes flere barnebøker enn du rekker å lese. Trikset er å finne **din** neste bok.", f: kort([["📚", "tusenvis"], "→", ["📕", [["din", "rod"]]]], { s: 23 }) },
    { t: "Tenk først på **sjangeren**: Vil du ha krim, fantasy, fakta, dikt eller en sann historie om et liv?", f: kort([["🕵️", "krim"], ["🐉", "fantasy"], ["🔬", "fakta"], ["🎶", "dikt"]], { s: 21 }) },
    { t: "Les **baksida**. Den er laget for å lokke, men den røper også hva slags bok det er.", f: side([["«Hvem tok diamanten?"], ["Alle lyver om noe.»"], "Det høres ut som krim!"], { p: .8 }) },
    { t: "En **bokomtale** er skrevet av en som har lest boka. Den forteller hva boka handler om, hva leseren mener, og **hvorfor**.", f: punkt(["Hva handler den om?", "Hva er bra, og hva er ikke bra?", "Hvem passer den for?"], .7) },
    { t: "Vanlig feil: å tro at terningkastet er en fasit. Det er en **mening**. Den som ga boka en treer, kan like helt andre ting enn deg!", f: kort([["🎲", "3"], ["🎲", [["6", "rod"]]], ["📕", "samme bok"]], { s: 21 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.45, .4, .35, .3, .3][n - 1])) {
      const k = r.hel(0, 2);
      if (k === 0) { const x = r.av(BAK4), f = r.trekk(BAK4.filter(y => y !== x && !(/grøsser|krim/.test(y[1]) && /grøsser|krim/.test(x[1]))), n < 3 ? 2 : 3).map(y => y[1]); return { type: "valg", sp: "Dette står på baksida. Hva slags bok er det nok?", fig: storT(x[0], 21), svar: x[1], feil: f, hint: "Hvilke ord er spor? Tenk på tid, sted og stemning.", losning: `Sjangeren er nok **${x[1]}**.${x[1] === "historisk fortelling" ? " Den foregår for lenge siden." : ""}` }; }
      if (k === 1) { const [q, s] = r.av(LESERE4), x = BAK4.find(y => y[1] === s), f = r.trekk(BAK4.filter(y => y !== x && !(/grøsser|krim/.test(y[1]) && /grøsser|krim/.test(x[1]))), n < 3 ? 1 : 2); return { type: "valg", sp: `${q} Hvilken bok passer best?`, svar: x[0], feil: f.map(y => y[0]), hint: "Se på det personen er ute etter, og les baksidene.", losning: `Sjangeren er **${s}**, og det passer til det personen vil ha.` }; }
      const l = r.trekk(BAK4.filter(y => y[0].length < 85 || n > 3), n < 3 ? 3 : 4); return { type: "par", sp: "Hvilken sjanger hører baksidene til?", par: l.map(x => x.slice()), hint: "Ta den du er sikrest på først.", losning: l.map(x => `${x[0]} → **${x[1]}**`).join("\n") };
    }
    return lesG(BOKOM4, n, r, { b: .5 });
  }
});

/* ---------- Nynorsk ---------- */
const NYN4 = tekster(`
## Fisketuren | 🎣 | 1
Eg og mor var på fisketur. Vi rodde ut på vatnet i ein liten båt.

«No må du vere heilt stille», sa mor.

Eg var stille. Mor var stille. Fiskane var òg stille.

Etter to timar fekk eg napp! Eg drog og drog. Det var ein støvel.

«Kva skal vi ha til middag?» spurde eg.

«Pannekaker», sa mor.
V: Hvor var de? | på fisketur | på skolen | på fjellet // «Eg og mor var på fisketur.»
V: Hva fikk jeg-personen på kroken? | en støvel | en fisk | en båt // «Det var ein støvel.»
V: Hva betyr **òg**? | også | men | og så // «Fiskane var òg stille» betyr at fiskene også var stille.
P: Hva er det samme på bokmål? | eg = jeg | kva = hva | vere = være | no = nå // Mange ord ligner. Si dem høyt!
V: Hvorfor ble det pannekaker? | De fikk ingen fisk | Mor er allergisk | De fant egg // De fikk bare en støvel. // Hva hadde de håpet å spise?
## Katten som ville bestemme | 🐈 | 2
Katten vår heiter Dronninga. Ho trur at ho eig huset.

Når far set seg i stolen, stirer ho på han heilt til han flyttar seg. Når eg gjer lekser, legg ho seg oppå boka. Når syster mi ringjer, svarar katten: «Mjau!»

I går prøvde vi noko nytt. Vi kjøpte ei seng til henne, med namn på og alt. Ho såg på senga. Ho såg på oss. Så la ho seg i eska som senga kom i.
V: Hva tror katten? | at hun eier huset | at hun er en hund | at far er en katt // «Ho trur at ho eig huset.»
V: Hvor la katten seg til slutt? | i eska | i senga | i stolen // «Så la ho seg i eska som senga kom i.»
V: Hva betyr **ho**? | hun | han | hva // **Ho** er hun på nynorsk.
P: Finn ordene som betyr det samme. | syster = søster | namn = navn | noko = noe | eska = esken // Til venstre står det nynorsk.
V: Hvorfor heter katten Dronninga? | Hun oppfører seg som om hun bestemmer | Hun har fått ei lita krone av gull | Hun bor i et slott // Navnet passer til oppførselen. // Hva gjør hun når far setter seg?
## Kvifor får vi gåsehud? | 🥶 | 2.5
Når du frys, kjem det små prikkar på armane dine. Det kallar vi **gåsehud**, fordi huda di liknar på huda til ei gås utan fjør.

Kvart hår på kroppen har ein bitte liten muskel. Når det blir kaldt, dreg muskelen seg saman, og håret reiser seg.

For dyr med mykje pels er dette lurt. Når håra står rett opp, blir det meir luft i pelsen, og lufta held på varmen.

Vi menneske har så lite hår at det ikkje hjelper oss stort. Men kroppen gjer det likevel, akkurat som han gjorde for lenge, lenge sidan.
V: Når får vi gåsehud? | når vi fryser | når vi spiser | når vi er sultne // «Når du frys …»
V: Hva gjør den lille muskelen? | Den reiser håret | Den varmer blodet | Den lager prikker med farge // «… dreg muskelen seg saman, og håret reiser seg.»
V: Hvorfor er dette lurt for dyr med pels? | Lufta i pelsen holder på varmen | Da ser de større og penere ut for venner | Da kan de løpe fortere // Mer luft i pelsen er som en ekstra genser.
V: Hva betyr **kvifor**? | hvorfor | hvordan | hvem // Spørreord på **hv** begynner ofte med **k** på nynorsk.
P: Hva er det samme på bokmål? | ikkje = ikke | mykje = mye | menneske = mennesker | sidan = siden // Les setningen høyt der ordet står. // Se hvordan ordet blir brukt i teksten.
## Bygda utan nett | 📵 | 3
Ein tysdag i mars fall mobilmasta i Vassdalen ned. Det tok ni dagar å setje opp ei ny.

Første dagen var alle sure. Folk gjekk rundt med telefonen i handa og leita etter signal.

Andre dagen banka naboen på og spurde kva klokka var.

Femte dagen var det kø på biblioteket. Nokon hadde funne eit sjakkspel. Bestefar til Ingrid viste korleis ein spelar.

Niande dagen kom nettet tilbake. Det plinga i alle lommer på ein gong. Folk las meldingane sine og lo litt.

«Skal vi ta eit parti til?» spurde Ingrid.
V: Hvorfor var det ikke nett? | Mobilmasta falt ned | Telefonene var ødelagt | Det var ferie // Det står i den første setningen.
R: Hva skjedde når? | Alle var sure. | Naboen spurte om klokka. | Det var kø på biblioteket. | Nettet kom tilbake. // Første, andre, femte og niande dagen.
V: Hva lærte folk på disse dagene? | At de kunne ha det fint sammen uten nett | At nett er farlig | At det tar tid å male ei mast som er høy // De banket på hos hverandre og spilte sjakk. // Hva gjorde de på den femte dagen?
V: Hva mener Ingrid med «eit parti til»? | en runde til med sjakk | en ny fest med alle naboene | en ny telefon // Et parti er et spill i sjakk.
P: Hva er det samme på bokmål? | tysdag = tirsdag | korleis = hvordan | nokon = noen | niande = niende // Ordene ligner, men ikke helt.
## Brev til framtida | 📮 | 3.5
Kjære du som les dette!

Eg heiter Trygve, og eg er ni år. Dette brevet ligg i ei kiste under den nye skulen. Kista skal ikkje opnast før om hundre år.

Eg lurer på så mykje. Finst det framleis snø der du bur? Har de lekser? Har de funne dyr på andre planetar? Og smakar brunost det same?

Eg har lagt ved ei teikning, ein kjeks og ein sokk. Kjeksen var det broren min som fann på.

Eg skulle ønskje du kunne svare. Men viss du les dette, har du på ein måte alt gjort det.

Helsing Trygve
V: Når skal kista åpnes? | om hundre år | om ni år | i morgen // «Kista skal ikkje opnast før om hundre år.»
V: Hva har Trygve lagt ved? | en tegning, en kjeks og en sokk | brunost og snø | et bilde av skolen // «Eg har lagt ved ei teikning, ein kjeks og ein sokk.»
V: Hva mener han med at leseren «på ein måte alt har gjort det»? | At noen leser brevet, er et svar i seg selv | At leseren alt har skrevet et langt brev tilbake | At kjeksen er spist // Leser noen det, vet vi at det kom fram! // Hva må ha skjedd for at noen kan lese brevet?
V: Hva betyr **framleis**? | fortsatt | framover | fremmed // «Finst det framleis snø?» = Finnes det fortsatt snø?
P: Hva er det samme på bokmål? | skulen = skolen | teikning = tegning | viss = hvis | helsing = hilsen // Prøv å si begge høyt.
## Tre små dikt | 🌱 | 4
**Snø**
Verda har funne fram
eit nytt ark.
Kven set
dei første spora?

**Bror**
Du er så irriterande
at eg nesten ikkje merkar
at eg ventar på deg.

**Kvelden**
Mørket kjem ikkje.
Det er ljoset
som går heim.
V: Hva er «eit nytt ark» i det første diktet? | bakken dekket av snø | en bok | et blad fra et tre // Alt er hvitt og tomt som et ark ingen har skrevet på. // Hva er hvitt og tomt etter at det har snødd?
V: Hva føler jeg-personen for broren? | Er glad i ham, selv om han er irriterende | Vil ikke se ham mer før han blir større | Er redd for ham // «… at eg ventar på deg.» // Hva gjør jeg-personen uten å merke det?
V: Hva betyr **ljoset**? | lyset | lydene | lua // Det er lyset som går hjem når det blir mørkt.
V: Hva er overraskende i det siste diktet? | Det er ikke mørket som kommer, men lyset som drar | Lyset er redd for mørket og gjemmer seg bak fjellet | Det blir aldri kveld // Dikteren snur på det vi pleier å si. // Hva pleier vi å si om mørket?
P: Hva er det samme på bokmål? | verda = verden | kven = hvem | dei = de | heim = hjem // Alle ordene står i diktene.
## Er det lov å lyge litt? | 🤥 | 4.5
**To elevar svarar på same spørsmål**

**Marte:** Nei. Viss ein lyg om små ting, blir det lettare å lyge om store. Og viss nokon oppdagar det, trur dei ikkje på deg neste gong. Du kan alltid finne noko sant å seie. Eg sa til tante at genseren var **varm**. Det var han.

**Jon:** Av og til. Eg fekk ei gåve eg ikkje likte, og eg sa at ho var fin. Kven blir gladare av at eg seier det motsette? Men ein skal aldri lyge for å sleppe unna noko ein har gjort.
S: Hvem mener hva? | Marte: små løgner gjør store lettere; man kan finne noe sant å si | Jon: det kan være snilt å lyge litt // Begge har grunner for det de mener.
V: Løy Marte til tanta si? | Nei, genseren var varm, selv om hun kanskje ikke syntes den var fin | Ja, genseren var kald | Ja, hun hadde ingen genser // Hun valgte noe som var sant. // Hva sa hun **ikke** om genseren?
V: Hva er de enige om? | At man ikke skal lyge for å slippe unna noe | At gaver er dumme | At tanter ikke tåler å høre sannheten // Marte sier nei til løgner, og Jon sier nei til akkurat den slags. // Hva sier Jon i den siste setningen?
V: Hva betyr **motsette**? | motsatte | fortsette | omtrentlige // Bokmål: «det motsatte».
P: Hva er det samme på bokmål? | gåve = gave | seie = si | gong = gang | sleppe = slippe // Les setningen med bokmålsordet i stedet.
## Ordet som manglar | 🔎 | 5
På norsk har vi eit ord for han som er gift med dottera di: *svigerson*. Vi har eit ord for den dagen som kjem etter i morgon: *overmorgon*.

Men kva heiter det når du går inn i eit rom og ikkje hugsar kva du skulle der? Kva heiter lukta i lufta rett før det snør? Kva kallar du ein ven du berre har møtt éin gong?

Språket er ikkje ferdig. Det har det aldri vore. For to hundre år sidan fanst ikkje *kjøleskap*, og for femti år sidan sa ingen *selfie* om eit foto. Nokon måtte seie orda først. Dei høyrdest sikkert rare ut.

Så: Finn på eit ord. Bruk det i ei veke. Kanskje står det i ordboka når du blir gammal.
V: Hva er **overmorgon**? | dagen etter i morgen | svært tidlig om morgenen | i går // Er det mandag i dag, er overmorgen onsdag.
V: Hva mener forfatteren med «Språket er ikkje ferdig»? | Det kommer hele tida nye ord | Ordboka har mange skrivefeil | Vi snakker for lite // Nye ting og tanker trenger nye ord. // Hvilke eksempler gir forfatteren?
V: Hvorfor fantes ikke ordet *kjøleskap* for lenge siden? | Folk hadde ikke kjøleskap | Det var forbudt | Ingen kunne skrive // Ordet kom sammen med tingen. // Hva kom først, tingen eller ordet?
V: Hva vil forfatteren at du skal gjøre? | finne på et ord og bruke det | lære hele ordboka utenat | slutte å bruke gamle ord // Det står i den siste delen.
P: Hva er det samme på bokmål? | hugsar = husker | berre = bare | veke = uke | gammal = gammel // Alle står i teksten.
`);
const NN4 = linjer(`jeg|eg
ikke|ikkje
hva|kva
hvem|kven
hvor|kvar
hvordan|korleis
hvorfor|kvifor
hun|ho
noe|noko
noen|nokon
fra|frå
mye|mykje
være|vere
gjøre|gjere
si|seie
uke|veke
melk|mjølk
hjem|heim
gang|gong
skole|skule
nå|no
bare|berre
begynne|byrje
navn|namn
venn|ven
søster|syster
kjærlighet|kjærleik
forskjell|skilnad
hvis|viss
fortelle|fortelje`);
// En setning på bokmål, riktig nynorsk, og to som blander
const NNOVER4 = linjer(`Hva heter du?|Kva heiter du?|Hva heiter du?|Kva heter du?
Jeg vet ikke.|Eg veit ikkje.|Eg vet ikke.|Jeg veit ikkje.
Hun er hjemme.|Ho er heime.|Hun er heime.|Ho er hjemme.
Hvor kommer du fra?|Kvar kjem du frå?|Kvar kommer du fra?|Hvor kjem du frå?
Hvem er det?|Kven er det?|Kvem er det?|Hven er det?
De har mye å gjøre.|Dei har mykje å gjere.|De har mykje å gjøre.|Dei har mye å gjere.
Jeg ser en katt.|Eg ser ein katt.|Eg ser en katt.|Jeg ser ein katt.
Vi leser ei bok.|Vi les ei bok.|Vi leser ei bok.|Vi lest ei bok.
Jenta kastet ballen.|Jenta kasta ballen.|Jenta kastet ballen.|Jenta kaster ballen.
Hvorfor ler du?|Kvifor ler du?|Kvorfor ler du?|Hvifor ler du?`);
const REGL4 = [["**hv** blir ofte til **k**", ["hva → kva", "hvem → kven", "hvorfor → kvifor"]], ["**en** blir til **ein**", ["en gutt → ein gutt", "en bil → ein bil", "en dag → ein dag"]], ["**-er** faller bort i noen verb", ["kommer → kjem", "leser → les", "sover → søv"]]];
ferdighet({
  id: "l4-nynorsk", fag: "lesing", trinn: 4, kap: "Språk og språkbruk", navn: "Les på nynorsk", ikon: "kva", om: "Fortellinger, dikt og fakta på nynorsk. Du kan mer enn du tror!",
  forklar: () => [
    { t: "Bokmål og nynorsk er de to måtene å skrive norsk på. Alle skal kunne **lese** begge.", f: kort([["📘", "ikke"], "=", ["📗", [["ikkje", "rod"]]]], { s: 23 }) },
    { t: "Det finnes **mønstre**. Ord på **hv** begynner ofte med **k** på nynorsk.", f: F.tabell([["Bokmål", "Nynorsk"], ["hva", "kva"], ["hvem", "kven"], ["hvorfor", "kvifor"], ["hvordan", "korleis"]]) },
    { t: "**En** heter **ein**, og mange verb blir kortere: *kommer* → *kjem*, *leser* → *les*.", f: F.tabell([["Bokmål", "Nynorsk"], ["en katt kommer", "ein katt kjem"], ["jeg leser", "eg les"]]) },
    { t: "Møter du et ord du ikke kjenner? Les **hele** setningen høyt. Tenk: Hvem snakker slik? Kanskje har du hørt det på Vestlandet eller på tv.", f: snakk([["👧", "Korleis har du det?"], ["🧒", "Hvordan jeg har det? Bra!"]]) },
    { t: "Vanlig feil: å stoppe ved hvert eneste ord. Les videre! Når du har forstått resten, forstår du ofte det vanskelige ordet også.", f: setn(["Finst det ", ["framleis", "rod"], " snø"], 26) + setn(["der du bur?"], 26) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.3, .35, .4, .4, .45][n - 1])) return lesG(NYN4, n, r, { b: .5 });
    const k = r.av([[0, 0, 1], [0, 1, 2], [1, 2, 3], [1, 2, 3, 4], [2, 3, 4]][n - 1]), l = vindu(NN4, n, .6);
    if (k === 0) { const v = r.trekk(l, n < 2 ? 3 : 4); return { type: "par", sp: "Hvilke ord betyr det samme? Bokmål til venstre, nynorsk til høyre.", par: v.map(x => x.slice()), hint: "Si ordene høyt. Hvilke høres like ut?", losning: v.map(x => `${x[0]} = **${x[1]}**`).join(" · ") }; }
    if (k === 1) { const [b, nn] = r.av(l); return { type: "valg", sp: `Hva heter **${nn}** på bokmål?`, svar: b, feil: r.trekk(NN4.filter(x => x[0] !== b), 3).map(x => x[0]), hint: "Si ordet høyt, og prøv det i en setning.", losning: `**${stor1(nn)}** på nynorsk er **${b}** på bokmål.` }; }
    if (k === 2) { const x = r.av(NNOVER4); return { type: "valg", sp: "Hvordan skriver vi dette på **nynorsk**?", fig: storT(x[0], 26), svar: x[1], feil: n < 3 ? [x[3]] : [x[2], x[3]], hint: "Se på hvert ord for seg. Er **alle** ordene på nynorsk?", losning: `På nynorsk: **${x[1]}** De andre er feil eller blander inn bokmål.` }; }
    if (k === 3) { const [b, nn] = r.av(l), og4 = { kvar: ["hver"], heim: ["heim"], byrje: ["starte", "byrje"], skilnad: ["skilnad", "ulikhet"], mjølk: ["mjølk"] }[nn] || []; return { type: "tekst", sp: `Hva heter **${nn}** på bokmål?`, svar: [b, ...og4], haand: false, hint: "Prøv ordet i en setning.", losning: `**${stor1(nn)}** på nynorsk er **${b}** på bokmål.` }; }
    const g = r.trekk(REGL4, 2), t = g.flatMap((x, i) => r.trekk(x[1], 2).map(y => [y, i])); return { type: "sorter", sp: "Hvilken regel viser eksemplene?", kurver: g.map(x => x[0]), ting: r.bland(t), hint: "Se hva som er forandret fra det første ordet til det andre.", losning: g.map((x, i) => `${x[0]}: ${t.filter(y => y[1] === i).map(y => y[0]).join(", ")}`).join("\n") };
  }
});

/* ---------- Språk og dialekter i Norge ---------- */
const SPRAAK4 = tekster(`
## Hvor mange språk er det i klassen? | 💬 | 1
I klassen til Aram snakker de mange språk.

Aram snakker kurdisk hjemme. Zofia snakker polsk med mamma og norsk med pappa. Elias og faren bruker **tegnspråk**, for faren er døv. Biret snakker nordsamisk.

Læreren teller på tavla. Det blir sju språk!

«Da kan vi si god morgen på en ny måte hver dag i uka», sier Zofia. «Og på lørdag og søndag også!»
V: Hvor mange språk er det i klassen? | sju | fire | to // Læreren teller på tavla.
P: Hvem bruker hvilket språk? | Aram = kurdisk | Zofia = polsk | Elias = tegnspråk | Biret = nordsamisk // Alle kan norsk også.
V: Hvorfor passer det så godt med **sju** språk? | Det er sju dager i uka | Det er sju elever | De har sju lærere // Ett for hver dag! // Hva har Zofia tenkt å gjøre?
V: Hvem snakker Zofia norsk med hjemme? | pappa | mamma | læreren // «Zofia snakker polsk med mamma og norsk med pappa.»
## Samisk er ikke ett språk | 🏔️ | 2
Samene er **urfolk** i Norge. Det betyr at de bodde her før landet fikk grenser. De bor også i Sverige, Finland og Russland.

Mange tror at samisk er ett språk. Men det er flere! I Norge er **nordsamisk**, **lulesamisk** og **sørsamisk** de tre som er mest brukt. En som snakker sørsamisk, forstår ikke uten videre en som snakker nordsamisk.

På nordsamisk kan du si *bures* når du møter noen. *Giitu* betyr takk.

I gamle dager fikk ikke samiske barn lov til å bruke språket sitt på skolen. Mange mistet det. I dag har samiske barn rett til å lære samisk, og nye barnebøker, sanger og tv-programmer kommer hvert år.
V: Hva betyr **urfolk** i teksten? | folk som bodde her før landet fikk grenser | folk som er veldig gamle og bor for seg selv i skogen | folk som liker klokker // Det står rett etter ordet.
V: Hvor mange samiske språk nevner teksten i Norge? | tre | ett | ti // Nordsamisk, lulesamisk og sørsamisk.
P: Hva betyr ordene? | bures = hei | giitu = takk // Begge er nordsamisk.
V: Hvorfor mistet mange samer språket sitt? | De fikk ikke bruke det på skolen | De glemte det med vilje, for det var tungvint | De flyttet til byen // «I gamle dager fikk ikke samiske barn lov …»
V: Hvorfor er det viktig med nye barnebøker på samisk? | Språket lever når barn bruker det | Da slipper barna å lære seg norsk | Bøker er billige // Et språk trenger folk som leser, synger og snakker det. // Hva skjer med et språk ingen barn lærer?
## Å snakke med hendene | 🤟 | 2.5
Norsk tegnspråk er et eget språk. Det er ikke norsk med hendene! Det har sin egen grammatikk, og ordene kommer i en annen rekkefølge.

I tegnspråk bruker du mer enn hender. Ansiktet er like viktig. Løfter du øyebrynene, kan en setning bli til et spørsmål. Uten ansiktet er det som å snakke med helt flat stemme.

Mange tror at tegnspråk er likt over hele verden. Det stemmer ikke. Norsk og amerikansk tegnspråk er like forskjellige som mange andre språk.

Du kan fortelle vitser, skrive dikt og krangle på tegnspråk. Og du kan snakke med munnen full av mat!
V: Hva stemmer? | Tegnspråk er et eget språk | Tegnspråk er norsk med hendene | Tegnspråk er bare gjetting // Det har sin egen grammatikk.
V: Hva kan løftede øyebryn bety? | at det er et spørsmål | at man er sulten | at samtalen er slutt // Ansiktet er en del av språket.
J: Er tegnspråk likt over hele verden? | Nei // Norsk og amerikansk tegnspråk er forskjellige.
V: Hva kan du gjøre på tegnspråk som er vanskelig når du snakker? | snakke med mat i munnen | fortelle vitser til venner | krangle // Det er slutten på teksten, og den er litt morsom. // Hva bruker du munnen til når du spiser?
M: Trykk på setningen som retter på noe **mange tror**. | Ansiktet er like viktig. | *Det stemmer ikke. Norsk og amerikansk tegnspråk er forskjellige. | Du kan fortelle vitser, skrive dikt og krangle på tegnspråk. // Rett før står det «Mange tror at …». // Se etter en setning som sier imot.
## Ordene som reiste | 🧳 | 3
Ord reiser. De følger med folk, varer og sanger over havet.

**Kiosk** kommer fra tyrkisk, der det betydde et lite hus i en hage. **Kajakk** og **anorakk** kommer fra Grønland. **Sauna** er finsk. **Robot** er laget av en tsjekkisk forfatter for litt over hundre år siden. Det kommer av et ord som betyr hardt arbeid.

Men norske ord har også reist ut. Engelskmenn sier **ski**, **fjord** og **slalom**. Alle tre kommer fra norsk!

Når et ord kommer til Norge, blir det ofte skrevet på norsk. *Chauffeur* ble **sjåfør**, og *juice* kan du skrive **jus**. Da er det nesten umulig å se at det er født et annet sted.
P: Hvor kommer ordene fra? | kiosk = tyrkisk | kajakk = grønlandsk | sauna = finsk | robot = tsjekkisk // Det står i den andre delen.
V: Hvilke ord har reist **fra** Norge? | ski og fjord | sauna og kiosk | robot og anorakk // Engelsk har lånt dem fra norsk.
V: Hvordan har **sjåfør** forandret seg? | Det er skrevet på norsk måte | Det betyr noe helt annet i dag | Det er blitt lengre // På fransk skrives det *chauffeur*.
V: Hvorfor låner vi ord? | Vi får nye ting som trenger navn | Norske ord er utslitt og må kastes | Det er en regel // Kom kajakken fra Grønland, kom ordet med på lasset. // Hva kom til Norge samtidig med ordet kajakk?
V: Hva mener forfatteren med at et ord er «født et annet sted»? | at det kommer fra et annet språk | at det er feil | at bare babyer bruker det når de prater // Forfatteren snakker om ord som om de var mennesker. // Hvilket virkemiddel er det når ting får liv?
## Bestemors ord | 👵 | 3.5
Bestemor sier *fjernsyn*. Mamma sier *tv*. Jeg sier at jeg skal *se på noe*.

Bestemor sier *grammofon* når hun mener platespiller, og *å spasere* når hun mener å gå tur. Når noe er bra, sier hun *gildt*. Mamma sier *kult*. Jeg sier *nice*.

«Ordene deres blir borte!» sier bestemor.

«De blir ikke borte», sier mamma. «De bytter klær.»

Jeg har begynt å samle på bestemors ord. I går sa jeg *spasere* i friminuttet. Nå sier hele klassen det. Vi spaserer til gymsalen. Vi spaserer til do.

Bestemor sa at det var **nice**.
P: Hvem sier hva? | bestemor = fjernsyn | mamma = kult | jeg = nice // Tre generasjoner, tre måter å snakke på.
V: Hva betyr *å spasere*? | å gå tur | å se på tv | å kjøre bil // Det står i teksten.
V: Hva mener mamma med at ordene «bytter klær»? | Vi sier det samme med nye ord | Vi må vaske klærne før vi snakker | Ord blir skrevet på stoff // *Gildt*, *kult* og *nice* betyr det samme. // Hva har de tre ordene til felles?
V: Hvorfor er slutten morsom? | Bestemor bruker barnas ord | Bestemor sier noe på fransk | Klassen slutter å gå // Nå har de byttet ord! // Hvem pleide å si **nice**?
V: Hva viser fortellingen om språk? | Det forandrer seg hele tida, og gamle ord kan få nytt liv | Det er likt for alle | Gamle ord er feil // Både nye og gamle ord kan være i bruk. // Hva skjedde med ordet *spasere*?
## Hvorfor snakker vi forskjellig? | 🗺️ | 4
Norge er et langt land med høye fjell. Før i tida var det vanskelig å reise. Folk i en dal kunne leve et helt liv uten å snakke med folk i den neste. Da fikk hver dal sin egen måte å snakke på. Vi kaller det **dialekter**.

Det finnes mange ord for «jeg»: *jeg, eg, e, æ, æg, i, je, jæ*. Det er ganske mye for ett lite land!

I mange land er det vanlig at alle snakker likt på tv og i skolen. Slik er det ikke i Norge. Her leser folk nyhetene på dialekten sin, og statsråder snakker som de gjør hjemme.

I dag flytter vi mer og hører hverandre på nettet. Da blir noen dialekter likere. Men ingen er mer riktig enn andre. Dialekten din forteller litt om hvor du kommer fra, eller hvem du er glad i.
V: Hvorfor ble det så mange dialekter i Norge? | Fjell og lange avstander skilte folk | Kongen bestemte hvordan hver bygd skulle snakke | Folk var uvenner // Folk møttes sjelden, og da utviklet hver plass sin egen måte.
V: Hva er spesielt med Norge? | Folk bruker dialekten sin også på tv og i jobben | Alle snakker likt når de er på jobb eller på tv | Ingen forstår hverandre // Det står i den tredje delen.
V: Hvorfor blir noen dialekter likere i dag? | Vi flytter mer og hører hverandre oftere | Skolen forbyr dialekter i friminuttet og i timen | Fjellene er borte // Når folk møtes, låner de ord av hverandre.
V: Hvordan kan dialekten fortelle «hvem du er glad i»? | Vi snakker ofte som dem vi er mye sammen med | Man velger dialekt av en lang liste når man begynner på skolen | Dialekten er skrevet ned av foreldre // Du lærer å snakke av familie og venner. // Hvem lærte du å snakke av?
F: Hvilke ord betyr **jeg**? | æ | eg | je || dæ | kor // Se i den andre delen.
## Kan et språk dø? | 🕯️ | 5
Det finnes rundt sju tusen språk i verden. Omtrent halvparten av dem kan bli borte før dette hundreåret er slutt.

Et språk dør når ingen snakker det lenger. Det skjer sjelden brått. Først slutter barna å bruke det. Så er det bare de gamle igjen. En dag er det én person som kan alle ordene, og ingen å si dem til.

Hvorfor er det så ille? Vi kan jo bare lære et annet? Men med språket forsvinner også sanger, vitser, navn på planter og måter å tenke på.

Heldigvis kan det snu. På New Zealand begynte noen besteforeldre på 1980-tallet å passe barn i barnehager der alle snakket **maori**. I Norge har **kvensk**, et språk som ligner på finsk, fått egne barnebøker og kurs.

Språk er som bål. De dør ikke av å bli brukt. De dør av at ingen legger på mer ved.
V: Hvor mange språk finnes det omtrent? | sju tusen | sytti | sju hundre // Det står i den første setningen.
R: Hvordan dør et språk? | Barna slutter å bruke det. | Bare de gamle kan det. | Én person er igjen. | Ingen snakker det. // Det skjer sakte, steg for steg.
V: Hva blir borte **sammen med** språket? | sanger, vitser og navn på planter | alle menneskene som snakket det | alle bøkene i verden // Forfatteren gir flere eksempler.
V: Hva gjorde besteforeldrene på New Zealand som var så lurt? | De begynte med de minste barna | De skrev en lang ordbok | De forbød barna å snakke engelsk // Når barna kan språket, lever det videre. // Hvem må lære et språk for at det skal leve lenge?
V: Hva betyr det å «legge på mer ved»? | å bruke språket og lære det bort | å skrive et brev | å tenne bål når man møtes ute // Forfatteren sammenligner språk med bål. // Hva er «veden» når bålet er et språk?
V: Hvilket spørsmål stiller forfatteren for å svare på det selv? | Hvorfor er det så ille? | Hvor bor du? | Hvem er eldst? // Et slikt spørsmål får leseren til å tenke før svaret kommer.
`);
const LAANORD4 = [["kajakk", "grønlandsk"], ["sauna", "finsk"], ["pizza", "italiensk"], ["taco", "spansk"], ["sushi", "japansk"], ["tsunami", "japansk"], ["robot", "tsjekkisk"], ["yoghurt", "tyrkisk"], ["karate", "japansk"], ["spagetti", "italiensk"], ["anorakk", "grønlandsk"], ["kiosk", "tyrkisk"]];
const FNORSK4 = linjer(`milk|melk|måne|mel
house|hus|hest|hav
night|natt|ny|nitti
green|grønn|grå|gren
winter|vinter|vind|vinner
apple|eple|and|ape
brother|bror|brød|bro
seven|sju|seil|sove
knee|kne|kniv|kinn
cold|kald|kule|kylling`);
ferdighet({
  id: "l4-spraak", fag: "lesing", trinn: 4, kap: "Språk og språkbruk", navn: "Språkene rundt oss", ikon: "💬", om: "Samisk, tegnspråk, dialekter og ord som har reist verden rundt.",
  forklar: () => [
    { t: "I Norge snakker vi mange språk: norsk, samisk, kvensk, norsk tegnspråk, polsk, arabisk og mange flere.", f: snakk([["👧", "Bures! Det er nordsamisk."], ["🧒", "Hei! Cześć!"]]) },
    { t: "Norsk har mange **dialekter**. Det er samme språk, sagt på ulike måter.", f: kort([["🏔️", "eg"], ["🌊", "æ"], ["🏙️", "jeg"], ["🌲", "je"]], { s: 23 }) },
    { t: "Språk er **i slekt**, som søskenbarn. Se på ordet for natt!", f: F.tabell([["Språk", "Ordet"], ["norsk", "natt"], ["dansk", "nat"], ["engelsk", "night"], ["tysk", "Nacht"]]) },
    { t: "Ord **reiser**. Kajakk kommer fra Grønland, sauna fra Finland. Og *ski* har reist fra Norge ut i verden!", f: kort([["🛶", "Grønland"], "→", ["🏠", [["Norge", "rod"]]], "→", ["🎿", "England"]], { s: 21 }) },
    { t: "Vanlig feil: å tro at én måte å snakke på er mer riktig enn en annen. Alle dialekter og språk er like fullverdige.", f: kort([["🗣️", "du"], "=", ["🗣️", [["jeg", "rod"]]]], { s: 23 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.4, .35, .3, .25, .25][n - 1])) {
      const k = r.hel(0, 2);
      if (k === 0) { const l = [], set = new Set(); r.bland(LAANORD4).forEach(x => { if (!set.has(x[1]) && l.length < (n < 3 ? 3 : 4)) { set.add(x[1]); l.push(x.slice()); } }); return { type: "par", sp: "Hvilket språk har vi lånt ordet fra?", par: l, hint: "Hvor kommer maten eller tingen fra?", losning: l.map(x => `**${x[0]}** kommer fra ${x[1]}`).join(" · ") + "." }; }
      if (k === 1) { const x = r.av(FNORSK4); return { type: "valg", sp: `Engelsk og norsk er i slekt. Hva betyr det engelske ordet **${x[0]}**?`, svar: x[1], feil: [x[2], x[3]], hint: "Si ordet høyt. Hvilket norsk ord ligner mest?", losning: `**${stor1(x[0])}** betyr **${x[1]}**. Ordene ligner fordi språkene er i slekt.` }; }
      const g = r.trekk([["jeg", ["eg", "æ", "je"]], ["ikke", ["ikkje", "itj", "inte"]], ["hva", ["ka", "kva"]]], 2), ti = g.flatMap((x, i) => r.trekk(x[1], 2).map(y => [y, i])); return { type: "sorter", sp: "Folk snakker ulikt. Hvilke ord betyr det samme?", kurver: g.map(x => x[0]), ting: r.bland(ti), hint: "Si dem i en setning: «___ er her», «det er ___ sant».", losning: g.map((x, i) => `**${x[0]}**: ${ti.filter(y => y[1] === i).map(y => y[0]).join(", ")}`).join("\n") };
    }
    return lesG(SPRAAK4, n, r, { b: .5 });
  }
});

/* ---------- Lesestrategier ---------- */
const STRAT4 = { "før jeg leser": ["se på overskriften", "se på bildene", "tenke: Hva vet jeg om dette?", "gjette hva teksten handler om", "bestemme meg for hva jeg vil finne ut"], "mens jeg leser": ["stoppe når jeg ikke skjønner", "lage bilder i hodet", "lese et vanskelig avsnitt om igjen", "sette strek under nøkkelord", "spørre meg selv: Hva skjedde nå?"], "etter at jeg har lest": ["fortelle teksten til noen", "lage en tegning av det jeg lærte", "sjekke om jeg gjettet riktig", "skrive tre ting jeg husker", "tenke: Hva var det viktigste?"] };
const MAATE4 = linjer(`Du skal finne ut når bussen går.|lete etter ett svar|1
Du skal lære om vikingene til en prøve.|lese nøye og ta notater|2
Du skal se om ei bok er noe for deg.|lese baksida og bla litt|0
Du skal bake ei kake du aldri har laget før.|lese nøye, steg for steg|2
Du skal finne telefonnummeret til tannlegen.|lete etter ett svar|1
Du skal finne ut hva et blad handler om.|lese baksida og bla litt|0
Du skal montere en hylle.|lese nøye, steg for steg|2
Du skal finne hvem som vant kampen i går.|lete etter ett svar|1
Du skal lære en replikk utenat.|lese nøye og ta notater|2
Du skal velge ei bok til sommerferien.|lese baksida og bla litt|0`);
const PROBL4 = linjer(`Du møter et ord du ikke kjenner: «Fjellet var **snaut**. Ikke et tre så langt vi så.»|Se om resten av setningen forklarer det|Slutt å lese|Hopp over hele sida
Du har lest en hel side, men husker ingenting.|Les den om igjen, og stopp etter hvert avsnitt|Les fortere|Bla om og håp på det beste
Teksten har en tabell.|Les overskriftene i tabellen først|Hopp over tabellen|Les bare det nederste tallet
Du leser at noen «gikk på en smell», og det gir ingen mening.|Tenk om det kan være et uttrykk|Les ordene baklengs|Tro at noe eksploderte
Du skal forklare teksten for en venn.|Fortell det viktigste med egne ord|Les alt høyt fra start til slutt|Si bare den siste setningen
Teksten er veldig lang.|Del den opp, og ta pause mellom delene|Les bare første ord på hver linje|Les alt uten å puste
Du er usikker på hvem «hun» er i setningen.|Gå tilbake og se hvem som ble nevnt sist|Finn på et navn|Hopp over alle setninger med «hun»
Du har gjettet at boka handler om en katt, men så kommer det en rakett.|Lag en ny gjetning|Fortsett å tenke på katten|Legg bort boka
Du mister tråden fordi noen bråker.|Gå tilbake til det siste du husker|Les videre som om ingenting har skjedd|Begynn på ei ny bok
Du skal svare på et spørsmål om teksten.|Finn ord fra spørsmålet igjen i teksten|Skriv det første du tenker på|Svar det samme som sist`);
// Avsnitt der noen få ord (i klammer) er nøkkelordene
const NOKK4 = linjer(`[Pinnsvinet] ligger i [hi]. Der er det veldig, veldig stille.
En [vulkan] er et fjell som kan spy ut varm [lava].
I [1814] fikk Norge sin egen [grunnlov].
[Bier] lager [honning] av nektar fra blomster.
[Hjertet] pumper [blod] rundt i hele kroppen.
[Kaktusen] kan lagre mye [vann] i stammen.
[Månen] bruker omtrent en [måned] på å gå rundt jorda.
[Elgoksen] mister [geviret] hver vinter og får et nytt.`).map(x => x[0]);
const GODSP4 = [["Du skal lese «Maurens hemmelige liv».", ["Hvorfor går maurene på rekke?", "Hva spiser maur?", "Hvem bestemmer i tua?"], ["Hvor mye koster boka?", "Hva heter naboen?", "Er det fredag?"]], ["Du skal lese «Da Titanic sank».", ["Hvorfor sank skipet?", "Hvor mange ble reddet?", "Når skjedde det?"], ["Kan katter svømme?", "Har jeg tatt oppvasken?", "Hvor tung er boka?"]], ["Du skal lese «Slik blir ost til».", ["Hva er ost laget av?", "Hvorfor er det hull i noen oster?", "Hvor lang tid tar det?"], ["Hva heter hovedstaden i Peru?", "Har kua et navn?", "Hvem vant i går?"]], ["Du skal lese «Livet på Mars?».", ["Er det vann på Mars?", "Kan noe leve der?", "Hvor kaldt er det?"], ["Hvor er lua mi?", "Hvem har skrevet ordboka?", "Liker mamma rødt?"]]];
ferdighet({
  id: "l4-strategi", fag: "lesing", trinn: 4, kap: "Tenk over teksten", navn: "Lesetriks før, under og etter", ikon: "🧠", om: "Gode lesere gjør noe før, under og etter. Lær triksene deres.",
  forklar: () => [
    { t: "Å lese er å tenke. Gode lesere jobber i **tre** runder.", f: kort([["🔭", "før"], "→", ["📖", "under"], "→", ["💬", [["etter", "rod"]]]], { s: 23 }) },
    { t: "**Før:** Se på overskrift og bilder. Hva vet du alt? Hva vil du finne ut? Da er hjernen klar til å ta imot.", f: punkt(["Overskriften: «Blekkspruten»", "Jeg vet: åtte armer.", "Jeg lurer på: Hvorfor spruter den?"], .8) },
    { t: "**Under:** Stopp av og til. Spør: Hva skjedde nå? Skjønte du det ikke, så gå **tilbake**.", f: side(["Den er helt blå inni, for", ["blodet er blått. Hæ?!"], "Les den setningen en gang til."], { p: .9 }) },
    { t: "**Etter:** Fortell det viktigste til noen med egne ord. Klarer du det, har du forstått teksten.", f: snakk([["🧒", "Visste du at den har tre hjerter?"], ["👵", "Nei! Fortell mer!"]]) },
    { t: "Vanlig feil: å lese alt på samme måte. Skal du finne et klokkeslett, trenger du ikke å lese hvert ord. Skal du lære noe, må du lese **sakte**.", f: kort([["🔍", "finne"], ["🐢", [["lære", "rod"]]], ["🦋", "bla"]], { s: 23 }) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 2, 2, 3, 4]][n - 1]), K = Object.keys(STRAT4);
    if (k === 0) { const v = n < 2 ? [0, 2] : [0, 1, 2], g = v.map(i => [K[i], r.trekk(STRAT4[K[i]], n < 4 ? 2 : 3)]); return { type: "sorter", sp: "Når passer det best å gjøre dette?", kurver: g.map(x => x[0]), ting: r.bland(g.flatMap((x, i) => x[1].map(y => [y, i]))), hint: "Må du ha åpnet teksten for å gjøre det? Må du være ferdig?", losning: g.map(x => `**${stor1(x[0])}**: ${x[1].join(", ")}`).join("\n") }; }
    if (k === 1) { const x = r.av(MAATE4), alle = ["lese baksida og bla litt", "lete etter ett svar", x[2] === "2" ? x[1] : r.av(["lese nøye og ta notater", "lese nøye, steg for steg"])]; return { type: "valg", sp: `${x[0]} Hvordan bør du lese?`, svar: x[1], feil: alle.filter(y => y !== x[1]), hint: "Trenger du alt, litt eller bare ett ord?", losning: `Her passer det å **${x[1]}**.` }; }
    if (k === 2) { const x = r.av(vindu(PROBL4, n, .8)); return { type: "valg", sp: `${x[0]} Hva er lurt?`, svar: x[1], feil: [x[2], x[3]], hint: "Hva ville du sagt til en venn som satt fast?", losning: `${x[1]}. Da hjelper du deg selv videre.` }; }
    if (k === 3) { const l = r.trekk(NOKK4, 1)[0]; return { type: "merk", sp: "Trykk på de **to** viktigste ordene, dem du ville skrevet i et notat.", tekst: l, hint: "Hvilke to ord kan du bruke for å huske hele setningen?", losning: `**${[...l.matchAll(/\[(.+?)\]/g)].map(m => m[1]).join(" – ")}**. Med to nøkkelord husker du resten.` }; }
    const [q, ja, nei] = r.av(GODSP4); return { type: "flervalg", sp: `${q} Hvilke spørsmål er gode å stille **før** du leser?`, riktige: r.trekk(ja, n < 5 ? 2 : 3), feil: r.trekk(nei, 2), hint: "Hvilke spørsmål kan boka svare på?", losning: "Gode spørsmål handler om emnet, og du kan finne svaret i teksten." };
  }
});

/* ---------- Reklame ---------- */
const REKL4 = tekster(`
## Skoene Lyn | 👟 | 1
**NYE SKO: LYN!**

Bli raskest i klassen! Alle vil ha dem!

Kjøp i dag, og få **gratis** lisser!

Bare 499 kr
V: Hva vil den som har laget teksten? | selge sko | lære deg å løpe | gi bort sko // Det er en **reklame**.
V: Hva får du gratis? | lisser | sko | løpetrening // «… få **gratis** lisser!»
V: Blir man raskest i klassen av nye sko? | Nei, det er noe de sier for å selge | Ja, men bare hvis skoene er røde og nye | Ja, alltid // Hva om alle i klassen kjøper dem? Alle kan ikke være raskest! // Hva hvis **alle** kjøper dem?
V: Hvorfor står det «Kjøp i dag»? | De vil at du skal bestemme deg fort | Butikken er bare åpen i dag | Skoene blir dårlige i morgen // Når det haster, tenker vi ikke så godt. // Hva rekker du ikke når du må skynde deg?
## Pålegget Søtsmør | 🍞 | 2
**SØTSMØR: starten på en super dag!**

Fire av fem barn elsker det! ★

Med **ekte** nøtter og **naturlig** god smak.

Gi barna det beste. Gi dem Søtsmør.

★ *Vi spurte fem barn. 60 % sukker.*
V: Hva er Søtsmør? | et pålegg | en drikk | et såpemerke // Det står i overskriften.
V: Hvor mange barn ble spurt? | fem | tusen | alle // Det står med liten skrift nederst. // Følg stjerna nedover.
V: Hvorfor er noe av teksten liten og nederst? | De vil helst at du ikke skal legge merke til det | Det var ikke plass, for bildet av varen ble så stort | Det er det morsomste // Der står det at det er mye sukker, og at de bare spurte fem. // Er det noe der som ikke høres så bra ut?
V: Hvem er det «Gi barna det beste» er skrevet til? | foreldre | barn | nøtter // Reklamen vil at foreldre skal tenke at gode foreldre kjøper dette. // Hvem er det som gir barna mat?
V: Hva får du hvis du spiser Søtsmør, ifølge reklamen? | en super dag | rene tenner | fem venner // De selger en **følelse**, ikke bare et pålegg. // Hva lover overskriften?
S: Hva lokker, og hva er opplysninger? | lokker: super dag; det beste | opplysninger: 60 % sukker; vi spurte fem barn // Opplysninger kan sjekkes. // Hva kan du måle eller telle?
## Glittersåpa Prinsesse eller Pirat? | 🧴 | 2.5
**Til JENTER: Prinsessesåpe.** Rosa. Lukter jordbær. 49 kr.

**Til GUTTER: Piratsåpe.** Svart. Lukter hav. 39 kr.

*Innhold i begge: vann, såpe, farge og lukt.*
V: Hva er forskjellen på de to såpene? | farge, lukt og pris | den ene vasker bedre | den ene er til hår // Innholdet er ellers likt. // Sammenlign det som står nederst.
V: Hvem har bestemt at jordbær er for jenter? | de som lager reklamen | alle jenter | legene // Alle kan like jordbær, og alle kan like hav! // Finnes det en regel for hvem som får lukte jordbær?
V: Hvilken såpe er dyrest? | prinsessesåpa | piratsåpa | de koster det samme // 49 kr er mer enn 39 kr.
V: Hva tjener firmaet på å lage to utgaver? | Familier kan ende med å kjøpe begge | De sparer farge når de lager to slag | De slipper å lage reklame // Én såpe hadde holdt til alle. // Hva gjør en familie med en gutt og ei jente?
V: Hva er lurt å se på når du skal velge? | innholdet og prisen | fargen på flaska | hvem det står på forsida // Da ser du at de er nesten helt like.
## Meld deg inn i Superklubben! | 🎁 | 3
**GRATIS gave til alle nye medlemmer!**

Bare skriv inn navn, adresse, bursdag, telefonnummer og e-posten til mamma eller pappa.

Alle vennene dine er med alt!

*Medlemskap koster 0 kr den første måneden og 199 kr hver måned etter det.*
V: Hvor mye koster det etter den første måneden? | 199 kr i måneden | ingenting | 0 kr i året // Det står med liten skrift.
V: Hva er det du egentlig betaler med for gaven? | opplysninger om deg selv, og senere penger | ingenting | en gave tilbake // Navn, adresse og bursdag er verdt mye for dem som vil selge deg noe. // Hva må du skrive inn?
V: Kan de vite at «alle vennene dine er med alt»? | Nei, de vet ikke hvem vennene dine er | Ja, de har spurt hver eneste venn | Ja, det står jo der // Det er et triks: Ingen vil være utenfor. // Hvordan skulle de ha funnet ut det?
V: Hva bør du gjøre? | snakke med en voksen før du skriver inn noe | skrive inn alt fort, før tida går ut | bruke adressen til naboen // Du skal aldri gi fra deg opplysninger på nettet uten å spørre. // Hvem bør vite om det?
M: Trykk på setningen som gjør at gaven **ikke** er gratis likevel. | Bare skriv inn navn og adresse. | Alle vennene dine er med alt! | *Medlemskap koster 0 kr den første måneden og 199 kr hver måned etter det. // Etter en måned blir det dyrt.
## En video fra Leo | 📱 | 3.5
*«Heisann, folkens! I dag skal jeg vise dere rommet mitt. Se på denne lampa, da! Den har 16 farger, og jeg sover SÅ mye bedre. Jeg elsker den. Lenke under videoen! Husk koden LEO10, så får dere 10 %. Og så skal vi se på hamsteren min …»*

*Reklame for Lampeland*
V: Hva handler videoen om, tror du først? | rommet til Leo | lamper i verden | søvn // Han sier at han skal vise rommet sitt.
V: Hva er det **egentlig**? | reklame | en nyhet | et eventyr // Det står nederst, med små bokstaver. // Hvem har betalt for videoen?
V: Hvorfor får Leo en egen kode? | Lampeland kan se hvor mange han får til å kjøpe | Han er glad i tall | Koden skrur på lampa // Ofte får han penger for hver lampe som blir solgt. // Hva kan firmaet telle når noen bruker koden?
V: Hvorfor virker slik reklame så godt? | Det føles som et råd fra en venn | Lampa er den beste i hele verden | Hamsteren er søt // Vi stoler mer på folk vi synes vi kjenner. // Hvordan snakker Leo til dem som ser på?
V: Hva **må** stå på en slik video? | at det er reklame | hva hamsteren heter | hvor Leo bor // Reglene i Norge sier at reklame skal være tydelig merket.
## Plakaten på bussen | 🚌 | 4
**Hva skal du gjøre med de to timene?**

Hver dag bruker nordmenn i snitt mange timer på en skjerm.

Se ut av vinduet. Snakk med den ved siden av deg. Tell røde hus.

*Hilsen Folkehelsegruppa. Vi selger ingenting.*
V: Hva vil denne plakaten? | få deg til å legge bort skjermen litt | selge deg et vindu | få deg til å gå av bussen // Den foreslår ting å gjøre i stedet.
V: Hvordan er den **ulik** vanlig reklame? | De tjener ikke penger på det | Den har både tekst og bilde på seg | Den henger på en buss // «Vi selger ingenting.» Dette kalles ofte **opplysning** eller en kampanje. // Les den siste linja.
V: Hvordan er den **lik** vanlig reklame? | Den prøver å få deg til å gjøre noe | Den gir deg en rabattkode til butikken | Den har en pris // Den bruker spørsmål og korte setninger for å fange deg. // Hva har all reklame til felles?
V: Hvorfor begynner den med et spørsmål? | Da begynner du å tenke | De vet ikke svaret | Alle plakater må ha spørsmål // Hodet ditt prøver å svare med en gang. // Hva skjedde i hodet ditt da du leste det?
F: Hvilke råd gir plakaten? | Tell røde hus | Snakk med noen || Kjøp en ny skjerm | Sov på bussen // Se i den tredje delen.
## Vannflaska Fjell | 🏔️ | 4.5
**FJELL. Rent vann. Rent hjerte.**

Et glass Fjell er som å stå på toppen og puste inn morgenen.

🏔️ Fra Norges dypeste daler
🌿 0 kalorier!
💧 100 % vann

*29 kr. Tappet på fabrikken i Lillevik fra kommunens vannledning.*
V: Hvor kommer vannet egentlig fra? | den samme ledningen som vannet i springen | en kilde på toppen av et høyt fjell | en dyp dal // «… fra kommunens vannledning.» // Les det med liten skrift.
V: Hva er rart med å skryte av «0 kalorier»? | Alt vann har 0 kalorier | Vann har mange kalorier | Kalorier er farlig // De får det vanlige til å høres spesielt ut. // Hvor mange kalorier er det i vann fra springen?
V: Hva er det reklamen **egentlig** selger? | en følelse av natur | et fjell | noe du ikke har hjemme // Fjell, morgen og hjerte. Men i flaska er det vanlig vann. // Hvilke ord får deg til å føle noe?
V: Hva kan du drikke i stedet, nesten gratis? | vann fra springen | saft | melk // Vannet i springen i Norge er godt og trygt de aller fleste steder.
S: Hva er dette? | lokkeord: rent hjerte; som å stå på toppen | fakta: 100 % vann; 29 kr // Fakta kan sjekkes. Et «rent hjerte» i ei flaske kan ikke det. // Kan du måle det?
## To annonser for samme sykkel | 🚲 | 5
**Annonse 1**
Nydelig sykkel med sjel! Har vært med på mange eventyr. Passer for deg som liker å skru. En skikkelig klassiker. 900 kr.

**Annonse 2**
Blå barnesykkel, 24 tommer. 8 år gammel. Rust på styret. Bakbremsen virker ikke. Nytt dekk foran. 300 kr.
P: Hva betyr det egentlig? | «har vært med på mange eventyr» = den er brukt mye | «for deg som liker å skru» = noe er ødelagt | «en klassiker» = den er gammel // Annonse 2 sier det rett ut. // Finn det samme i annonse 2.
V: Hvilken annonse gir deg mest **informasjon**? | annonse 2 | annonse 1 | de er like // Den forteller størrelse, alder og hva som er galt.
V: Lyver annonse 1? | Nei, men den skjuler noe viktig | Ja, sykkelen er ny | Nei, den forteller alt // Bremsen som ikke virker, burde ha stått der! // Hva er farligst å ikke vite?
V: Hva bør du spørre om hvis du ringer på annonse 1? | Virker bremsene? | Hva heter sykkelen? | Hvilke eventyr var det? // Det er viktigst for sikkerheten. // Hva må virke for at du skal være trygg?
V: Hvorfor kan annonse 2 være lur, selv om den ikke lokker? | Kjøperen stoler på den som er ærlig | Den er lengst | Den har flere tall enn bokstaver // Da slipper du også en sint kjøper på døra etterpå. // Hvem ville du helst kjøpt av?
`);
const LOKK4 = linjer(`Kjøp nå, før det er for sent!|Det haster
Alle de kule har den!|Ingen vil være utenfor
Ni av ti tannleger anbefaler den!|Det høres ut som eksperter er enige
Bare 99 kr, før 199 kr!|Det ser billig ut
Den nye, forbedrede utgaven!|Nytt høres bedre ut
Fotballstjernen bruker den hver dag!|Vi vil ligne på dem vi ser opp til
Få en gave når du kjøper to!|Vi blir glade for noe ekstra
Smaken av bestemors kjøkken.|Gode minner`);
const RORD4 = linjer(`Prøv den [deilige] isen med jordbær.|deilige
Kjøp den [fantastiske] sekken med tre rom.|fantastiske
Verdens [beste] pølse koster 30 kroner.|beste
Den [magiske] kosten er 120 centimeter lang.|magiske
En [uslåelig] kniv av stål.|uslåelig
Få den [superkule] lua i blått eller rødt.|superkule
Spis den [himmelske] sjokoladen på 100 gram.|himmelske
Sov i den [drømmemyke] senga på 90 centimeter.|drømmemyke`).map(x => x[0]);
ferdighet({
  id: "l4-reklame", fag: "lesing", trinn: 4, kap: "Fakta og nyheter", navn: "Gjennomskue reklame", ikon: "🎁", om: "Lokkeord, liten skrift og triks. Hva vil de egentlig?",
  forklar: () => [
    { t: "Reklame er laget for at du skal **kjøpe** noe eller **gjøre** noe. Den er overalt: på plakater, i spill og i videoer.", f: kort([["📺", "video"], ["🎮", "spill"], ["🚌", "buss"]], { s: 23 }) },
    { t: "Se etter **lokkeord**: gratis, nå, alle, best. De får deg til å føle noe før du rekker å tenke.", f: F.brikker(["GRATIS!", "NÅ!", "BEST!"], { s: 26, farger: ["rod", "oransje", "lilla"] }) },
    { t: "Les alltid den **lille skriften**. Ofte står det viktigste der.", f: side([["KUN 0 KR!!!"], "(den første måneden)", ["(så 199 kr i måneden)"]], { p: 1 }) },
    { t: "Still tre spørsmål: **Hvem** har laget dette? **Hva** vil de? Hva sier de **ikke**?", f: punkt(["Hvem har laget dette?", "Hva vil de at jeg skal gjøre?", "Hva sier de ikke?"], .8) },
    { t: "Vanlig feil: å tro at reklame alltid lyver. Ofte er alt sant, men noe viktig mangler. Det er like lurt å lete etter det som **ikke** står der.", f: kort([["🚲", "«sjel»"], "→", ["🔧", [["ingen brems", "rod"]]]], { s: 21 }) }
  ],
  oppgave(n, r) {
    if (r.sjanse([.4, .35, .3, .25, .2][n - 1])) {
      const k = r.hel(0, 2);
      if (k === 0) { const s = r.av(RORD4); return { type: "merk", sp: "Trykk på **lokkeordet**.", tekst: s, hint: "Hvilket ord sier ikke noe du kan måle?", losning: `**${stor1(/\[(.+?)\]/.exec(s)[1])}** er et lokkeord. Uten det får du bare fakta igjen.` }; }
      if (k === 1) { const l = r.trekk(LOKK4, n < 3 ? 3 : 4); return { type: "par", sp: "Hvorfor virker disse setningene på oss?", par: l.map(x => [`«${x[0]}»`, x[1]]), hint: "Hva føler du når du leser setningen?", losning: l.map(x => `«${x[0]}» → **${x[1]}**`).join("\n") }; }
      const x = r.av(LOKK4), f = r.trekk(LOKK4.filter(y => y !== x), n < 3 ? 2 : 3); return { type: "valg", sp: "Hvilket triks bruker reklamen?", fig: storT(`«${x[0]}»`, 24), svar: x[1], feil: f.map(y => y[1]), hint: "Hva føler du når du leser det?", losning: `**${x[1]}.** Nå kan du trikset, og da virker det dårligere på deg!` };
    }
    return lesG(REKL4, n, r, { b: .5 });
  }
});

/* ---------- Kart, diagram og tidslinje ---------- */
const KTING4 = [["🏫", "skolen"], ["⛪", "kirka"], ["🏥", "sykehuset"], ["🌳", "parken"], ["🏪", "butikken"], ["🚉", "stasjonen"], ["🏟️", "stadion"], ["🏠", "huset til Ada"], ["⛲", "fontenen"], ["🚒", "brannstasjonen"]];
// En overskrift med figurer under hverandre
const under4 = (t, ...l) => `<div style="width:100%;display:grid;gap:10px;justify-items:center"><div style="font-weight:800;font-size:18px;text-align:center">${T(t)}</div>${l.map(x => `<div style="width:100%;display:grid;justify-items:center">${x}</div>`).join("")}</div>`;
const kart4 = (p, { vei } = {}) => { const S = 58, X = 34, Y = 30; let ut = ""; for (let i = 0; i < 4; i++) { ut += F.tx(X + i * S + S / 2, 20, "ABCD"[i], { s: 17 }) + F.tx(16, Y + i * S + S / 2 + 6, i + 1, { s: 17 }); for (let j = 0; j < 4; j++) ut += `<rect x="${X + j * S}" y="${Y + i * S}" width="${S}" height="${S}" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="1.5"/>`; } p.forEach(([e, k, l], i) => { ut += A.inn(`<text x="${X + k * S + S / 2}" y="${Y + l * S + 41}" font-size="34" text-anchor="middle">${e}</text>`, .1 + i * .08); }); const kx = X + 4 * S + 34; ut += F.linje(kx, 118, kx, 62, { b: 3, pil: true }) + F.tx(kx, 50, "N", { s: 18, f: "rod" }); return F.svg(kx + 24, Y + 4 * S + 6, ut, { maks: 360, alt: "Kart med ruter: " + p.map(([e, k, l]) => e + " i " + "ABCD"[k] + (l + 1)).join(", ") }); };
const DIA4 = [["Hvordan kommer 4B til skolen?", "elever", ["går", "sykler", "buss", "bil"], "elever"], ["Hva liker 4A best?", "stemmer", ["fotball", "dans", "svømming", "sjakk"], "stemmer"], ["Bøker lånt på biblioteket", "bøker", ["mandag", "tirsdag", "onsdag", "torsdag"], "bøker"], ["Dager med regn", "dager", ["mars", "april", "mai", "juni"], "dager"], ["Fugler ved foringsbrettet", "fugler", ["meis", "spurv", "trost", "skjære"], "fugler"], ["Vafler solgt på basaren", "vafler", ["1. trinn", "2. trinn", "3. trinn", "4. trinn"], "vafler"]];
const TID4 = [["Livet til oldemor Borghild", [["1932", "Hun blir født på ei øy."], ["1939", "Hun begynner på skolen."], ["1951", "Hun flytter til byen."], ["1956", "Hun får det første barnet."], ["1999", "Hun lærer å bruke datamaskin."]]], ["Historien til skolen vår", [["1905", "Skolen åpner med ett klasserom."], ["1923", "Det kommer strøm."], ["1958", "Gymsalen blir bygd."], ["1987", "Skolen brenner og blir bygd opp igjen."], ["2015", "Alle får nye pulter."]]], ["Fotballaget Fjellkameratene", [["1948", "Laget blir startet av to brødre."], ["1961", "De får gressbane."], ["1979", "Jentelaget starter."], ["1994", "De vinner sin første pokal."], ["2020", "De får ny tribune."]]], ["Butikken på hjørnet", [["1919", "Butikken åpner."], ["1947", "De får kjøleskap."], ["1970", "Kundene tar varene selv."], ["1996", "De begynner å selge pizza."], ["2018", "De tar bort kassa."]]]];
const tid4 = l => { const w = 74; return F.svg(l.length * w + 20, 76, A.voks(`<rect x="12" y="34" width="${l.length * w - 4}" height="6" rx="3" fill="${FARGE.ink}"/>`, "hoyre", .1, .8) + l.map((x, i) => A.inn(`<circle cx="${12 + i * w + w / 2}" cy="37" r="11" fill="${fv(["rod", "bla", "gronn", "oransje", "lilla"][i % 5])}" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(12 + i * w + w / 2, 68, x[0], { s: 17 }), .3 + i * .15)).join(""), { maks: 460 }); };
ferdighet({
  id: "l4-diagram", fag: "lesing", trinn: 4, kap: "Fakta og nyheter", navn: "Kart, diagram og tidslinje", ikon: "🗺️", om: "Noen tekster har nesten ingen ord. Lær å lese dem likevel.",
  forklar: () => [
    { t: "Kart, diagrammer og tidslinjer er også tekster. De sier mye på liten plass.", f: F.soyler([["går", 9], ["sykler", 5], ["buss", 7]], { b: 320, h: 170 }) },
    { t: "Les alltid **overskriften** først. Så ser du hva som står langs kantene. Da vet du hva tallene teller.", f: punkt(["Hva handler det om?", "Hva står langs kantene?", "Hva spør de om?"], .7) },
    { t: "På et kart med ruter tar du **bokstaven først**, så tallet. Treet står i B3.", f: kart4([["🏫", 0, 0], ["🌳", 1, 2], ["🏪", 3, 1]]) },
    { t: "En **tidslinje** går fra venstre mot høyre. Det eldste står lengst til venstre.", f: tid4([["1905", ""], ["1923", ""], ["1958", ""], ["2015", ""]]) },
    { t: "Vanlig feil: å svare med det som er **høyest** når spørsmålet er om det som er **lavest**. Les spørsmålet en gang til før du trykker!", f: F.soyler([["mars", 12, "graa"], ["april", 8, "graa"], ["mai", 4, "rod"]], { b: 300, h: 160 }) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 0, 1, 2], [0, 0, 1, 1, 2], [0, 1, 2], [0, 1, 2], [0, 1, 2]][n - 1]);
    if (k === 0) {
      const pl = r.trekk(Array.from({ length: 16 }, (_, i) => i), n < 3 ? 5 : 7), t = r.trekk(KTING4, pl.length), p = t.map((x, i) => [x[0], pl[i] % 4, Math.floor(pl[i] / 4), x[1]]), rute = q => "ABCD"[q[1]] + (q[2] + 1), a = r.av(p), fig = kart4(p), m = r.hel(0, n < 3 ? 1 : 3);
      if (m === 0) { const f = [`${"ABCD"[a[2]]}${a[1] + 1}`, "ABCD"[(a[1] + 1) % 4] + (a[2] + 1), "ABCD"[a[1]] + ((a[2] + 1) % 4 + 1)].filter((x, i, l) => x !== rute(a) && l.indexOf(x) === i); return { type: "valg", sp: `I hvilken rute ligger **${a[3]}** ${a[0]}?`, fig, svar: rute(a), feil: f, hint: "Bokstaven står øverst. Tallet står til venstre.", losning: `Gå rett opp fra ${a[0]}, og les bokstaven: **${"ABCD"[a[1]]}**. Gå til venstre, og les tallet: **${a[2] + 1}**. Det blir **${rute(a)}**.` }; }
      if (m === 1) return { type: "valg", sp: `Hva ligger i rute **${rute(a)}**?`, fig, svar: stor1(a[3]), feil: r.trekk(p.filter(x => x !== a), 3).map(x => stor1(x[3])), hint: "Finn bokstaven øverst først, og gå nedover.", losning: `I **${rute(a)}** ligger ${a[3]} ${a[0]}.` };
      const [dx, dy, ret] = r.av([[1, 0, "øst"], [-1, 0, "vest"], [0, -1, "nord"], [0, 1, "sør"]]), par = []; p.forEach(x => p.forEach(y => { if (x !== y && ((dx && x[2] === y[2] && (y[1] - x[1]) * dx > 0) || (dy && x[1] === y[1] && (y[2] - x[2]) * dy > 0)) && !p.some(z => z !== x && z !== y && ((dx && z[2] === x[2] && (z[1] - x[1]) * dx > 0 && (y[1] - z[1]) * dx > 0) || (dy && z[1] === x[1] && (z[2] - x[2]) * dy > 0 && (y[2] - z[2]) * dy > 0)))) par.push([x, y]); }));
      if (par.length) { const [x, y] = r.av(par), l = Math.abs(dx ? y[1] - x[1] : y[2] - x[2]); return { type: "valg", sp: `Du står ved **${x[3]}** ${x[0]} og går ${l} ${l > 1 ? "ruter" : "rute"} mot **${ret}**. Hvor kommer du?`, fig, svar: stor1(y[3]), feil: r.trekk(p.filter(z => z !== x && z !== y), 3).map(z => stor1(z[3])), hint: "Pila med N viser nord. Øst er til høyre når nord er opp.", losning: `Mot ${ret} er ${{ øst: "til høyre", vest: "til venstre", nord: "opp", sør: "ned" }[ret]} på kartet. Da kommer du til **${y[3]}**.` }; }
      const b = r.av(p); return { type: "valg", sp: `Hva ligger i rute **${rute(b)}**?`, fig, svar: stor1(b[3]), feil: r.trekk(p.filter(x => x !== b), 3).map(x => stor1(x[3])), hint: "Finn bokstaven øverst først, og gå nedover.", losning: `I **${rute(b)}** ligger ${b[3]} ${b[0]}.` };
    }
    if (k === 1) {
      const [t, , navn, enh] = r.av(DIA4), v = r.trekk(n < 3 ? [2, 4, 5, 6, 8, 9, 10] : [3, 4, 6, 7, 9, 11, 12, 14], 4), fig = under4(t, F.soyler(navn.map((x, i) => [x, v[i]]), { b: 380, h: 190, steg: 2 })), ord = navn.map((x, i) => [x, v[i]]).sort((a, b) => b[1] - a[1]), m = r.hel(0, n < 3 ? 2 : 4), i = r.hel(0, 3), j = r.av([0, 1, 2, 3].filter(x => x !== i));
      if (m === 0) return { type: "valg", sp: `Hvilken søyle er **${r.sjanse(.5) || n < 2 ? "høyest" : "nest høyest"}**?`, fig, svar: "", feil: [], hint: "Se på toppen av søylene.", ...(q => ({ svar: ord[q][0], feil: ord.filter((_, z) => z !== q).map(x => x[0]), sp: `Hvilken søyle er **${q ? "nest høyest" : "høyest"}**?`, losning: `Fra høyest til lavest: ${ord.map(x => `${x[0]} (${x[1]})`).join(", ")}. Svaret er **${ord[q][0]}**.` }))(n < 2 ? 0 : r.hel(0, 1)) };
      if (m === 1) return { type: "tall", sp: `Hvor mange ${enh} viser søylen **${navn[i]}**?`, fig, svar: v[i], hint: "Gå rett ut til venstre fra toppen av søylen. Er du mellom to tall?", losning: `Søylen **${navn[i]}** når opp til **${v[i]}**.` };
      if (m === 2) { const l = ord.map(x => x[0]); return { type: "rekke", sp: "Sett dem i rekkefølge, fra høyest til lavest søyle.", fig, svar: l, hint: "Finn den høyeste først.", losning: ord.map(x => `${x[0]}: ${x[1]}`).join("\n") }; }
      if (m === 3) { const [a, b] = v[i] > v[j] ? [i, j] : [j, i]; return { type: "tall", sp: `Hvor mange flere ${enh} viser **${navn[a]}** enn **${navn[b]}**?`, fig, svar: v[a] - v[b], hint: "Les av begge søylene, og finn forskjellen.", losning: `${v[a]} − ${v[b]} = **${v[a] - v[b]}**.` }; }
      const sanne = [`${stor1(ord[0][0])} har den høyeste søylen.`, `${stor1(ord[3][0])} har den laveste søylen.`, `${stor1(ord[1][0])} viser mer enn ${ord[2][0]}.`], usanne = [`${stor1(ord[3][0])} viser mer enn ${ord[0][0]}.`, `${stor1(ord[2][0])} har den høyeste søylen.`, `${stor1(ord[1][0])} viser akkurat ${ord[1][1] + 1} ${enh}.`]; return { type: "flervalg", sp: "Hvilke setninger stemmer med diagrammet?", fig, riktige: r.trekk(sanne, 2), feil: r.trekk(usanne, 2), hint: "Sjekk én setning om gangen.", losning: `Fra høyest til lavest: ${ord.map(x => `${x[0]} (${x[1]})`).join(", ")}.` };
    }
    const [t, alle] = r.av(TID4), l = (n < 3 ? r.trekk(alle, 4) : alle.slice()).sort((a, b) => a[0] - b[0]), fig = under4(t, tid4(l), F.tabell(l, { topp: false })), m = r.hel(n > 4 ? 1 : 0, n < 3 ? 1 : 3), i = r.hel(0, l.length - 1);
    if (m === 0) return { type: "valg", sp: `Når skjedde dette: «${l[i][1]}»`, fig, svar: l[i][0], feil: r.trekk(l.filter((_, q) => q !== i), 3).map(x => x[0]), hint: "Finn setningen, og se på årstallet ved siden av.", losning: `«${l[i][1]}» Det var i **${l[i][0]}**.` };
    if (m === 1) { const j = r.hel(0, l.length - 2), foer = r.sjanse(.5); return { type: "valg", sp: foer ? `Hva skjedde rett **før** dette: «${l[j + 1][1]}»` : `Hva skjedde rett **etter** dette: «${l[j][1]}»`, fig, svar: foer ? l[j][1] : l[j + 1][1], feil: l.filter((_, q) => q !== j && q !== j + 1).map(x => x[1]).slice(0, 3), hint: "Finn hendelsen på tidslinja. Før er til venstre, etter er til høyre.", losning: `${l[j][0]}: ${l[j][1]}\n${l[j + 1][0]}: ${l[j + 1][1]}` }; }
    if (m === 2) { const [a, b] = r.trekk(l, 2).sort((x, y) => x[0] - y[0]); return { type: "tall", sp: `Hvor mange år gikk det mellom ${a[0]} og ${b[0]}?`, fig, svar: b[0] - a[0], hint: "Trekk det minste årstallet fra det største. Eller tell deg oppover med tiere.", losning: `${b[0]} − ${a[0]} = **${b[0] - a[0]}** år.` }; }
    const v = r.trekk(l, 4), riktig = v.slice().sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Tabellen er stokket om. Sett hendelsene i rekkefølge, fra eldst til nyest.", fig: under4(t, F.tabell(v, { topp: false })), svar: riktig.map(x => x[1]), hint: "Finn det laveste årstallet først.", losning: riktig.map(x => `${x[0]}: ${x[1]}`).join("\n") };
  }
});

/* ---------- Ord med ulik styrke ---------- */
const SKALA4 = ["iskald|kald|kjølig|lunken|varm|glohet", "bitte liten|liten|middels|stor|enorm", "hvisket|snakket|ropte|brølte", "krøp|gikk|løp|raste", "misfornøyd|sur|sint|rasende", "aldri|sjelden|av og til|ofte|alltid", "grusom|dårlig|grei|god|fantastisk", "småsulten|sulten|skrubbsulten", "småregn|regn|styrtregn", "fnise|le|skrike av latter", "ingen|noen få|mange|alle", "lyserød|rød|mørkerød", "bris|kuling|storm|orkan", "bekymret|redd|livredd"].map(deler);
// Ord for å gå, si, se: hva slags bilde får du?
const BILDE4 = linjer(`Tyven ___ langs veggen.|snek seg|marsjerte|danset
Soldatene ___ i takt.|marsjerte|ruslet|snek seg
De forelskede ___ langs stranda.|ruslet|styrtet|snublet
Babyen ___ over golvet.|krabbet|spaserte|marsjerte
Han ___ ut døra da brannalarmen gikk.|styrtet|ruslet|spaserte
«Ikke si det til noen», ___ Eva.|hvisket|brølte|sang
«Jeg vil ikke!» ___ treåringen.|hylte|mumlet|hvisket
«Jeg vet ikke helt», ___ han og så ned.|mumlet|ropte|jublet
«Vi vant!» ___ hele laget.|jublet|sukket|mumlet
Hun ___ på stjernene i flere timer.|stirret|gløttet|blunket
Han ___ fort på klokka under middagen.|gløttet|stirret|glodde
Katten ___ i seg all maten på ti sekunder.|slukte|smakte|nippet
Dronninga ___ til teen.|nippet|slurpet|slukte
Bilen ___ forbi så håret mitt blåste bakover.|suste|snek seg|rullet
Snøen ___ stille ned.|dalte|raste|falt som en stein`);
// Omtrent samme ting, sagt pent (0) eller stygt (1)
const TONE4 = linjer(`sparsommelig|gnien
nysgjerrig|nesevis
bestemt|sta
modig|dumdristig
livlig|bråkete
rolig|treg
grundig|pirkete
spesiell|merkelig`);
const SOM4 = [["glad", ["blid", "fornøyd", "lykkelig"]], ["redd", ["engstelig", "skremt", "nervøs"]], ["fin", ["vakker", "nydelig", "pen"]], ["rask", ["kvikk", "hurtig", "snar"]], ["sliten", ["trøtt", "utmattet", "kjørt"]], ["rar", ["merkelig", "underlig", "snodig"]]];
ferdighet({
  id: "l4-nyanser", fag: "lesing", trinn: 4, kap: "Ord og uttrykk", navn: "Ord med ulik styrke", ikon: "🌡️", om: "Er du sur, sint eller rasende? Små forskjeller gir store bilder.",
  forklar: () => [
    { t: "Mange ord betyr **nesten** det samme. Men de har ulik styrke, som varmen på et termometer.", f: F.brikker(["sur", "sint", "rasende"], { s: 26, farger: ["gul", "oransje", "rod"] }) },
    { t: "Ordet forfatteren velger, lager et **bilde** i hodet ditt. *Gikk* er bare gikk. *Snek seg* er noe helt annet!", f: kort([["🚶", "gikk"], ["🥷", [["snek seg", "rod"]]], ["💂", "marsjerte"]], { s: 22 }) },
    { t: "Noen ord sier også hva forfatteren **synes**. *Sparsommelig* høres bra ut. *Gnien* høres stygt ut. Personen kan være den samme!", f: F.tabell([["Snilt sagt", "Stygt sagt"], ["sparsommelig", "gnien"], ["livlig", "bråkete"]]) },
    { t: "Er du usikker på hvilket ord som er sterkest? Tenk deg ansiktet til personen.", f: kort([["😕", "misfornøyd"], ["😠", "sint"], ["🤬", [["rasende", "rod"]]]], { s: 21 }) },
    { t: "Vanlig feil: å bytte ut et ord med et som ligner, uten å prøve det i setningen. «Hun **nippet** til suppa» er ikke det samme som «hun **slukte** suppa».", f: snakk([["👸", "Jeg nipper til teen."], ["🐺", "Jeg SLUKTE den!"]]) }
  ],
  oppgave(n, r) {
    const k = r.av([[0, 1, 1, 2], [0, 1, 1, 2], [0, 1, 1, 2, 3], [0, 1, 3, 4], [0, 1, 3, 3, 4]][n - 1]);
    if (k === 0) { const s = r.av(SKALA4.filter(x => n > 2 || x.length < 5)), l = s.length > 3 && n < 3 ? s.filter((_, i) => i !== 1) : s, ned = r.sjanse(.5), a = l[0], b = l[l.length - 1]; return { type: "rekke", sp: `Sett ordene i rekkefølge, fra **${ned ? b : a}** til **${ned ? a : b}**.`, svar: ned ? l.slice().reverse() : l.slice(), hint: "Tenk på et termometer. Hvilke ord er i midten?", losning: `Rekkefølgen er: ${(ned ? l.slice().reverse() : l).join(" → ")}.` }; }
    if (k === 1) { const x = r.av(vindu(BILDE4, n, .75)); return { type: "valg", sp: "Hvilket ord gir det beste bildet her?", fig: storT(x[0].replace("___", "_____"), 24), svar: x[1], feil: [x[2], x[3]], hint: "Lag en film i hodet. Hvordan beveger de seg, eller hvordan høres det ut?", losning: x[0].replace("___", `**${x[1]}**`) }; }
    if (k === 2) { const g = r.trekk(SOM4, 2), t = g.flatMap((x, i) => r.trekk(x[1], n < 2 ? 2 : 3).map(y => [y, i])); return { type: "sorter", sp: "Hvilket ord betyr de nesten det samme som?", kurver: g.map(x => x[0]), ting: r.bland(t), hint: "Prøv ordet i en setning: «Jeg er så ___.»", losning: g.map((x, i) => `**${x[0]}**: ${t.filter(y => y[1] === i).map(y => y[0]).join(", ")}`).join("\n") }; }
    if (k === 3) { const l = r.trekk(TONE4, 3); if (r.sjanse(.5)) return { type: "sorter", sp: "Er ordet mest ment som ros eller som kritikk?", kurver: ["ros", "kritikk"], ting: r.bland(l.flatMap(x => [[x[0], 0], [x[1], 1]])), hint: "Ville du blitt glad hvis noen sa det om deg?", losning: l.map(x => `**${x[0]}** er pent sagt. **${stor1(x[1])}** er nesten det samme, men sagt stygt.`).join("\n") }; return { type: "par", sp: "Finn ordene som betyr nesten det samme. Til venstre er det sagt snilt, til høyre strengt.", par: l.map(x => x.slice()), hint: "Hvordan ville en som ikke likte personen, sagt det?", losning: l.map(x => `${x[0]} – ${x[1]}`).join("\n") }; }
    const s = r.av(SKALA4.filter(x => x.length > 3)), i = r.hel(1, s.length - 2); return { type: "valg", sp: `Hvilket ord ligger **mellom** «${s[i - 1]}» og «${s[i + 1]}»?`, svar: s[i], feil: r.trekk(s.filter((_, q) => Math.abs(q - i) > 1), 2), hint: "Se for deg en stige med alle ordene på.", losning: `${s.join(" → ")}` };
  }
});
}
