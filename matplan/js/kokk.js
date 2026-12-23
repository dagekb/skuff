/* ============================================================
   Kokkemodus: oppskriften steg for steg i fullskjerm

   KOKK.start(oppskrift-id, { mon, i, slot, pers })
     mon/i/slot: måltidet i ukeplanen, så antallet og «✓ Laget» blir riktig.

   Alt siden sier om tider, varme, kniv og hva et barn kan hjelpe med,
   leses ut av teksten i stegene. Vannmengdene i stegene er skrevet for
   én person (som ingrediensene), og ganges opp her.

   KOKK.oppgaver(r, pers) gir de samme stegene som oppgaver med anslått
   tid. Storkok bruker den til tidslinjen.
   ============================================================ */
const KOKK = (() => {
  const LAGRET = "matplan_kokk", TIDER = "matplan_tider";
  const FORTSETT = 4 * 36e5;    // så lenge huskes en påbegynt oppskrift

  let k = null;                 // økten: { id, mon, i, slot, pers, side, barn, les, kryss }
  let tider = [];               // { id, navn, slutt, varighet, opptil, snu, ringt }
  let tikk = null, lyd = null, laas = null, retning = 0, hvilken = 0;

  /* ---------- Lese stegene ---------- */

  function setninger(steg) {
    return String(steg).replace(/(?:^|\s)(ca|evt|f\.eks|bl\.a|maks)\.\s/gi, m => m.replace(". ", ".\u0001")).split(/(?<=[.!])\s+(?=[A-ZÆØÅ])/).map(s => s.replace(/\u0001/g, " ").trim()).filter(Boolean);
  }
  const TALLORD = { "et par": 2, "ett": 1, "et": 1, "en": 1, "to": 2, "tre": 3, "fire": 4, "fem": 5, "seks": 6, "ti": 10, "en halv": 0.5, "halvannen": 1.5, "en og en halv": 1.5 };
  const TALL = "\\d+(?:,\\d+)?|et par|en og en halv|en halv|halvannen|ett|et|en|to|tre|fire|fem|seks|ti";
  const TID = new RegExp("(?:^|[\\s(])((" + TALL + ")(?:\\s*(?:-|–|til)\\s*(\\d+(?:,\\d+)?))?\\s*(sekunder|sekund|minutter|minutt|min|timer|time)(?![a-zæøå])\\.?(\\s+(?:på hver side|per side))?)", "gi");
  function tall(s) { const t = s.toLowerCase(); return t in TALLORD ? TALLORD[t] : parseFloat(t.replace(",", ".")); }

  // Tidene i en setning. «De siste 5 minuttene» og «over natten» er ikke noe å ta tiden på.
  function tiderI(s) {
    const ut = [];
    for (const m of s.matchAll(TID)) {
      const foran = s.slice(0, m.index + 1);
      if (/(de|det) siste\s*$/i.test(foran)) continue;
      const enhet = m[4].toLowerCase(), f = enhet.startsWith("sek") ? 1 : enhet.startsWith("tim") ? 3600 : 60;
      const fra = tall(m[2]) * f, til = m[3] ? tall(m[3]) * f : 0;
      if (!(fra > 0) || fra > 12 * 3600) continue;
      ut.push({ fra, til: til > fra ? til : 0, snu: !!m[5], tekst: m[1].trim(), start: m.index + m[0].indexOf(m[1]) });
    }
    return ut;
  }
  // «Stek laksen i litt av oljen, ca. 3 minutter» blir «Stek laksen»
  // Med flere retter samtidig (storkok) sier navnet hvilken rett det er. Ellers holder det med varen.
  function tidNavn(s, t, r, flere) {
    const ledd = s.slice(0, t.start).split(/,\s*(?=[a-zæøå]+)|\s+og\s+(?=(?:kok|stek|la|småkok|bak|trekk|damp|fres|hev|svell|kjør|varm|surr)\b)|;\s*/).map(x => x.trim()).filter(x => /[a-zæøå]{2}/i.test(x) && !/^(ca\.?|cirka|i ca\.?|i|til|omtrent|minst)$/i.test(x));
    const ord = (ledd[ledd.length - 1] || s).replace(/^(la|så|og)\s+(det|den|alt|retten|gryten|gryta|sausen|suppen|suppa)?\s*/i, "").split(/\s+/), ut = [];
    for (const o of ord) {
      if (ut.length && /^(i|på|med|til|under|ved|ca\.?|cirka|uten|over|minst|omtrent|per|så|og|noen|en|et|\d.*|\(.*)$/i.test(o)) break;
      ut.push(o.replace(/[.,:;)]+$/, ""));
      if (ut.length === 4) break;
    }
    const n = ut.join(" ").replace(/^./, c => c.toUpperCase());
    if (ut.length > 1 && VERB.some(v => v[2] && v[2].test(ut[0]))) return n.slice(0, 44);
    // Finner verbet som står nærmest tiden, og sier hvilken rett det gjelder.
    const foran = s.slice(0, t.start), etter = s.slice(t.start);
    let best = null, pos = -1;
    VERB.forEach(v => { for (const m of foran.matchAll(new RegExp(v[1].source, "gi"))) if (m.index > pos) { pos = m.index; best = v[0]; } });
    if (!best) { const v = VERB.find(v => v[1].test(etter)); best = v ? v[0] : "Vente"; }
    if (flere) return `${best}: ${r.navn}`.slice(0, 44);
    const vare = r.ing.map(x => x[0]).find(id => INGREDIENSER[id] && !/^(salt|pepper|olivenolje|smor|sukker|buljong|hvitlok)$/.test(id) && nevnt(id, foran));
    return vare ? `${best}: ${VARER.rent(vare).toLowerCase()}` : best;
  }
  // navn på tidtakeren, mønster i teksten, og verb som kan stå først i navnet
  const VERB = [
    ["Småkoke", /små-?kok\w*|putre/, /^små-?kok/i], ["Koke", /(?<!små-?)\bkok(?:es|t|e)?\b|syde|forvell/, /^(kok|forkok|posjer)$/i], ["Steke", /\b(?:etter)?stek(?:es|t|e)?\b|fres|surr|\bwok\b/, /^(stek|fres|surr|wok|brun|grill|rist)$/i],
    ["I ovnen", /\bbak(?:es|t|e)?\b|ovn|grader|gratiner/, /^(bak|gratiner)$/i], ["Trekke", /trekk/, null], ["Svelle", /svelle/, null], ["Dampe", /damp/, /^damp$/i], ["Hvile", /hvil/, null], ["Kjøle", /kjøl|frys|kaldt/, /^avkjøl$/i],
    ["Marinere", /mariner/, /^mariner$/i], ["Heve", /\bhev/, null], ["Kjøre", /\bkjør|blend/, /^(kjør|blend)$/i], ["Vispe", /visp|pisk/, /^(visp|pisk)$/i], ["Riste", /\brist/, null]
  ];

  // Væske og smør i teksten er for én person, som resten av oppskriften.
  function skaler(s, pers) {
    if (pers === 1) return s;
    return s.replace(/(\d+(?:,\d+)?)(?:\s*[-–]\s*(\d+(?:,\d+)?))?\s*(dl|liter|l|ss|ts)(?![a-zæøå])/g, (m, a, b, e) => {
      const g = x => { const n = parseFloat(x.replace(",", ".")) * pers; return n; };
      if ((e === "liter" || e === "l")) return VARER.mengde(g(a) * 10, "dl") + (b ? "–" + VARER.mengde(g(b) * 10, "dl") : "");
      return b ? `${VARER.tall(Math.round(g(a) * 10) / 10)}–${VARER.mengde(g(b), e)}` : VARER.mengde(g(a), e);
    });
  }

  // Hvilke ingredienser setningene nevner. Ord som ikke ligner på navnet, står her.
  const NEVNT = {
    laksefilet: "laks", torskefilet: "torsk|fisk", seifilet: "sei|fisk", orretfilet: "ørret|fisk", kveite: "kveit|fisk", kyllingfilet: "kylling", kyllinglar: "kylling|lår", kalkunfilet: "kalkun",
    svinekjott: "svin|kjøtt", storfekjott: "storfe|kjøtt|biff", lammekjott: "lam|kjøtt", svinekotelett: "kotelett", kjottdeig: "kjøttdeig|deigen", karbonadedeig: "karbonade|deigen", indrefilet: "indrefilet|biff|kjøttet",
    ytrefilet: "ytrefilet|biff|kjøttet", entrecote: "entrecôt|biff|kjøttet", ribbe: "ribbe", scampi: "scampi", reker: "reke", lok: "løk", rodlok: "rødløk|løk", varlok: "vårløk", hvitlok: "hvitløk", hermtomat: "tomat", tomatpure: "tomatpuré",
    cherrytomat: "cherry|tomat", tomat: "tomat", sopp: "sopp|sjampinjong", bonner: "bønne", kikerter: "kikert", erter: "ert(?:er|ene)", mais: "mais", kal: "kål", kalrot: "kålrot", rodbete: "rødbet", grovbrod: "(?:grov)?brød|skive", knekkebrod: "knekkebrød",
    pizzabunn: "bunn|pizza", burgerbrod: "(?:hamburger|burger)?brød|bunn", polsebrod: "brød|pølsebrød", polser: "pølse", tortilla: "tortilla|lefse", pita: "pita|brød", buljong: "buljong", olivenolje: "(?:oliven|steke)?olje", kokosmelk: "kokosmelk", kesam: "kesam|cottage",
    greskyoghurt: "yoghurt|gresk", pesto: "(?:grønn )?pesto", gulost: "ost", fetaost: "feta", brunost: "brunost", mozzarella: "mozzarella", parmesan: "parmesan", smor: "smør(?:et)?(?![a-zæøå]*brød)", egg: "egg", ris: "ris", fullkornsris: "ris", pasta: "pasta|spagetti|spaghetti|penne|makaroni",
    fullkornspasta: "pasta|spagetti|spaghetti", sitron: "sitron", persille: "persille|urter", basilikum: "basilikum|urter", koriander: "koriander|urter", karripasta: "karripasta", karri: "karri(?!pasta)", linser: "linse", spinat: "spinat", salat: "salat", melk: "(?<!kokos|havre|kjerne)melk",
    havremelk: "havremelk|melk", flote: "fløte", kremflote: "krem|fløte", romme: "rømme", iskrem: "is(?:en|krem)?(?![a-zæøå])|vaniljeis", skinke: "skinke", spekeskinke: "spekeskinke|skinke", roykelaks: "(?:røyke|røke)?laks", makrell: "makrell", tunfisk: "tunfisk", honning: "honning",
    peanottsmor: "peanøtt", valnotter: "(?:val)?nøtt", cashew: "cashew|nøtt", mandler: "mandl", gresskarkjerner: "gresskar|kjerner", solsikkefro: "solsikke|frø", chiafro: "chia", linfro: "linfrø", appelsinjuice: "appelsinjuice|juice", eplejuice: "eplejuice|juice", kakao: "kakao", tyttebar: "tyttebær",
    syltetoy: "syltetøy", blabaer: "blåbær|bær", jordbaer: "jordbær|bær", bringebaer: "bringebær|bær", fiskekaker: "fiskekake|kakene", fiskeboller: "(?:fiske)?bolle(?:r|ne)", sjokolade: "sjokolade", hvetemel: "(?:hvete)?mel(?:et)?(?![a-zæøå])", paprika: "paprika(?!pulver)", pepper: "pepper", salt: "salt(?!e)"
  };
  function nevnt(id, tekst) { return hvor(id, tekst) >= 0; }
  function hvor(id, tekst) {
    if (/\balle ingrediens|\bha alt\b|\balt i (en )?blender|\bbland alt\b/i.test(tekst)) return 0;
    const s = NEVNT[id] || VARER.rent(id).toLowerCase().split(/[\s/]/)[0].replace(/(er|en|et|e)$/, "");
    // «løk» skal ikke treffe «hvitløk», men «tomat» skal treffe «tomatterninger».
    const m = new RegExp("(^|[^a-zæøåé])(?:" + s + ")", "i").exec(tekst);
    return m ? m.index : -1;
  }

  /* ---------- Hva slags arbeid er det? ---------- */

  // type, mønster, anslått arbeid i minutter når teksten ikke sier noe
  const ARBEID = [
    ["ovn", /\b(\d+\s*(°|grader)|(?<!gass)ovn(en)?\b|gratiner|bak(es?|t)?\b|stekebrett)/i, 3],
    ["blend", /\b(blender|blend|kjør|stavmikser|foodprosessor)/i, 3],
    ["stek", /\b(stek(es|t)?|brun(es)?|fres(es)?|surr|wok|rist(es)?|grill|etterstek|stekepanne|varm (opp )?(olje|smør|pannen))\b/i, 7],
    ["kok", /\b(kok(es|t)?|små-?kok\w*|damp(es)?|posjer|forvell|smelt|putre|kjele|gryte[n]?|varm)\b/i, 8],
    ["kutt", /\b(skjær|kutt|hakk|finhakk|grovhakk|finsnitt|strimle|skrell|del|snitt|riv|terninger|skiver|bank|kvern)\b/i, 4],
    ["ror", /\b(rør|bland|visp|pisk|vend|mos|kna|elt|form|trill|knus|knekk|mariner|gni|krydre|smak)\b/i, 3],
    ["vent", /\b(la|sett|avkjøl|hvile|svelle|hev)\b/i, 2],
    ["legg", /./, 2]
  ];
  function type(s) { return ARBEID.find(a => a[1].test(s))[0]; }
  const PASSIV = /kok|trekk|svelle|hvile|heve|stå|putre|ovn|grader|bak|damp|avkjøl|mariner|gratiner|kjøleskap|under lokk|fryse/i;

  // Stegene som oppgaver: { tekst, type, aktiv, passiv, ovn, r } i minutter. Tid uten tall i teksten er anslag.
  function oppgaver(r, pers) {
    const ut = [];
    [].concat(r.steg || []).forEach((steg, n) => setninger(steg).forEach(s => {
      const a = ARBEID.find(x => x[1].test(s)), t = tiderI(s), sum = t.reduce((x, y) => x + (y.til ? (y.fra + y.til) / 2 : y.fra) * (y.snu ? 2 : 1), 0) / 60;
      const mer = 1 + Math.min(1.5, Math.max(0, pers - 1) * 0.25);     // flere porsjoner gir mer å kutte
      const passiv = sum && PASSIV.test(s) ? Math.max(1, Math.round(sum)) : 0;
      const aktiv = Math.max(1, Math.round(passiv ? 2 : sum || a[2] * (a[0] === "kutt" || a[0] === "ror" ? mer : 1)));
      ut.push({ tekst: skaler(s, pers), type: a[0], aktiv, passiv, ovn: a[0] === "ovn" && passiv > 0, steg: n, r });
    }));
    return ut;
  }
  function ovnGrader(r) { for (const s of [].concat(r.steg || [])) { const m = /(\d{2,3})\s*(°|grader)/.exec(s); if (m && +m[1] >= 100) return +m[1]; } return 0; }

  /* ---------- Barnekokk ---------- */

  const FARLIG = [
    [/\b(hell av|kokende|damp(es)?|posjer|forvell)\b/i, "kokende vann og damp"],
    [/\b(\d+\s*(°|grader)|ovn(en)?|gratiner)\b/i, "varm ovn"],
    [/\b(stek(es)?|brun(es)?|fres(es)?|surr|wok|grill|etterstek|stekepanne|rist)\b/i, "varm stekepanne og sprut"],
    [/\b(kok(es)?|små-?kok\w*|smelt|putre|kjele|varm)\b/i, "varm plate"],
    [/\b(skjær|kutt|hakk|finhakk|grovhakk|finsnitt|strimle|skrell|snitt|skiver|terninger|del)\b/i, "skarp kniv"],
    [/\b(kvern|stavmikser)\b/i, "skarp kniv i maskinen"]
  ];
  const BARN = [
    [/\b(rør|bland|vend)\b/i, "røre"], [/\b(visp|pisk)\b/i, "vispe"], [/\b(blender|blend|kjør)\b/i, "legge i og trykke på knappen, når lokket sitter på"], [/\bskyll\b/i, "skylle"], [/\briv\b/i, "rive det siste sammen med deg"],
    [/\b(dryss|strø|topp|pynt)\b/i, "strø på toppen"], [/\b(legg|fordel|fyll|anrett)\b/i, "hjelpe til med å legge på"], [/\b(smør|pensle)\b/i, "smøre på"], [/\b(mos|knus)\b/i, "mose"], [/\bknekk\b/i, "knekke eggene i en kopp"],
    [/\b(form|trill|rull|kna|brett)\b/i, "forme med hendene"], [/\b(press|skvis)\b/i, "presse"], [/\b(smak)\b/i, "smake og si hva som mangler"], [/\b(server)\b/i, "dekke på og servere"], [/\b(ha|tilsett|hell)\b/i, "måle opp og helle i"]
  ];
  // hvem: "barn", "sammen" eller "voksen". varmt: noe står alt på plata.
  function hvem(s, varmt) {
    const f = FARLIG.find(x => x[0].test(s)), b = BARN.find(x => x[0].test(s));
    if (f && f[1] === "skarp kniv" && /\b(banan|jordbær|smørekniv)/i.test(s)) return { hvem: "sammen", tekst: "Bløte ting kan barnet dele med en smørekniv." };
    if (f) return { hvem: "voksen", tekst: f[1].replace(/^./, c => c.toUpperCase()) + "." + (b ? ` Barnet kan ${b[1]} når det er trygt.` : "") };
    if (b && varmt && !/\b(server|dryss|topp|pynt|anrett|bolle|tallerken|smak)\b/i.test(s)) return { hvem: "sammen", tekst: `Barnet kan ${b[1]}, men gryta er varm. Hold i håndtaket sammen.` };
    if (b) return { hvem: "barn", tekst: `Barnet kan ${b[1]}.` };
    return { hvem: "sammen", tekst: "Gjør dette sammen." };
  }

  /* ---------- Forklaringer ---------- */

  const TEKNIKK = [
    [/\bfres\b/i, "Hva er å frese?", "Middels varme og litt fett. Løken skal bli blank og myk, ikke brun. Rør av og til, det tar tre til fem minutter."],
    [/\bsurr\b/i, "Hva er å surre?", "Det samme som å frese: steke rolig i litt fett til det blir mykt, uten å bli brunt."],
    [/\bbrun\b/i, "Slik får du god stekeskorpe", "Pannen må være skikkelig varm før maten legges i. Ikke legg i for mye om gangen, da koker kjøttet i stedet for å brunes. La det ligge i ro et minutt før du snur."],
    [/\bsmåkok|\bputre/i, "Koke eller småkoke?", "Småkoke betyr at det så vidt bobler. Kok opp først, og skru så plata ned til to eller tre av ni."],
    [/\btrekke\b/i, "Hva betyr trekke?", "Maten ligger i varm væske uten at den koker. Ta gjerne pannen av plata og legg på lokk."],
    [/\bmariner/i, "Hvorfor marinere?", "Smaken trekker inn i overflaten, og syre gjør kjøttet mørere. Et kvarter hjelper. Marinade som har ligget på rått kjøtt, må kokes eller kastes."],
    [/\bvend(e)? (inn|forsiktig)/i, "Hva er å vende inn?", "Bruk en slikkepott, og løft blandingen fra bunnen og over i store tak. Da slår du ikke luften ut."],
    [/\b(posjer)/i, "Hva er å posjere?", "Maten trekker i vann som nesten koker. Rør litt i vannet først, og slipp egget forsiktig midt i virvelen."],
    [/\bforvell/i, "Hva er å forvelle?", "Gi grønnsakene et kort oppkok på et minutt eller to, og kjøl dem i kaldt vann. Da holder de seg grønne og sprø."],
    [/\b(wok|woker)\b/i, "Slik woker du", "Høyeste varme, lite fett og alt kuttet ferdig på forhånd. Rør hele tiden, og ta de hardeste grønnsakene først."],
    [/\bgratiner/i, "Hva er å gratinere?", "Høy varme ovenfra til osten er gyllen. Følg med, de siste minuttene går fort."],
    [/\b(kylling|kalkun)\w*.*\b(stek|kok|bak|gjennomstekt|ovn|grader)|\b(stek|bak|kok|brun)\b.*\b(kylling|kalkun)/i, "Når er kyllingen ferdig?", "Kjernetemperaturen skal være 72 grader. Uten termometer: del den tykkeste biten. Kjøttet skal være hvitt og saften klar."],
    [/\b(laks|ørret|torsk|sei|kveite|fisk)\w*.*\b(stek|bak|trekk|ovn|grader|minutt)|\b(stek|bak)\b.*\b(laks|ørret|torsk|sei|kveite)/i, "Når er fisken ferdig?", "Når den deler seg i flak når du trykker lett på den med en gaffel. Fisk blir fort tørr, så sjekk litt før tiden er ute."],
    [/\bbiff\w*|entrecôt|indrefilet|ytrefilet/i, "Når er biffen ferdig?", "Trykk på den: myk er rå, fjærende er rosa, fast er gjennomstekt. La den hvile fem minutter før du skjærer, så blir saften i kjøttet."],
    [/\bpasta\w*.*\bkok|\bkok\b.*\b(pasta|spagetti)/i, "Slik koker du pasta", "Mye vann og godt med salt. Smak et minutt før tiden på pakken er ute. Ta vare på litt av kokevannet, det gjør sausen glatt."],
    [/\b(ris|quinoa|bulgur)\w*.*\bkok|\bkok\b.*\b(risen?|quinoa|bulgur)\b/i, "Slik koker du ris og korn", "Skyll risen først. Kok opp, legg på lokk og skru helt ned. Ikke løft på lokket før den er ferdig, og la den hvile i fem minutter."],
    [/\bskjær|\bhakk|\bfinhakk|\bkutt|\bstrimle|\bfinsnitt/i, "Slik holder du trygt", "Lag en klo: bøy fingertuppene inn og la knokene styre knivbladet. Legg en fuktig klut under fjøla så den ligger stille."],
    [/\bvisp|\bpisk/i, "Slik visper du", "Hold bollen litt på skrå og visp i åttetall. Det går fortere enn i ring."],
    [/\bsmak til/i, "Hva er å smake til?", "Smak, og kjenn etter hva som mangler. Er det flatt: litt salt. Er det tungt: litt sitron. Er det surt: litt sukker."],
    [/\bsvelle/i, "Hva er å svelle?", "Kornet suger til seg væsken og blir mykt. La det stå i ro uten varme."],
    [/\bjevn/i, "Hva er å jevne?", "Å gjøre sausen tykkere. Rør mel og kaldt vann glatt i en kopp først, og hell det i en tynn stråle mens du rører."]
  ];
  const UTSTYR = [
    [/stekepanne|\b(stek|fres|brun|surr|etterstek)\b(?!.*ovn)/i, "🍳 Stekepanne"], [/\bwok/i, "🥘 Wok eller stor panne"], [/gryte/i, "🍲 Gryte"], [/kjele|\bkok\b|\bdamp/i, "🥣 Kjele"], [/blender|\bkjør\b/i, "🥤 Blender"], [/stavmikser/i, "🪄 Stavmikser"],
    [/stekebrett|bakepapir/i, "📄 Stekebrett og bakepapir"], [/ildfast|\bform(en)?\b(?! )|gratiner/i, "🟫 Ildfast form"], [/\bvisp|\bpisk/i, "🥄 Visp"], [/\briv\b|revet/i, "🧀 Rivjern"], [/skjær|kutt|hakk|snitt|terninger|skiver|strimle|\bdel\b/i, "🔪 Kniv og fjøl"],
    [/\bskrell/i, "🥔 Skreller"], [/hell av|\bsil\b|skyll/i, "🕳️ Dørslag"], [/bolle\b|\bbland|\brør\b.*\b(kesam|yoghurt|rømme)/i, "🥗 Bolle"], [/mos\b/i, "🍴 Gaffel eller potetstapper"], [/ovn|grader/i, "🧤 Grytekluter"]
  ];

  /* ---------- Tegninger som viser hva man gjør ---------- */

  function tegning(t) {
    const damp = x => `<path class="ka-damp" d="M${x} 34c-5-6 5-10 0-16"/>`;
    const IN = {
      kutt: `<rect class="ka-tre" x="12" y="66" width="96" height="10" rx="5"/><ellipse class="ka-gr" cx="44" cy="58" rx="22" ry="10"/><g class="ka-kniv"><path class="ka-staal" d="M52 52 L58 18 h10 v34z"/><rect class="ka-mork" x="58" y="4" width="10" height="16" rx="4"/></g><g class="ka-biter"><circle class="ka-gr" cx="78" cy="60" r="5"/><circle class="ka-gr" cx="90" cy="61" r="5"/></g>`,
      stek: `${damp(42)}${damp(58)}<path class="ka-mork" d="M16 52h64l-6 18H22z"/><rect class="ka-mork" x="78" y="52" width="34" height="7" rx="3.5"/><g class="ka-hopp"><ellipse class="ka-varm" cx="38" cy="50" rx="9" ry="5"/><ellipse class="ka-varm" cx="58" cy="50" rx="9" ry="5"/></g><path class="ka-flamme" d="M36 84c-4-5 2-7 0-12 6 4 6 8 4 12zM54 84c-4-5 2-7 0-12 6 4 6 8 4 12z"/>`,
      kok: `${damp(46)}${damp(62)}${damp(76)}<path class="ka-mork" d="M26 42h68v28a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z"/><path class="ka-vann" d="M31 48h58v10H31z"/><g class="ka-bobler"><circle cx="42" cy="56" r="3"/><circle cx="60" cy="56" r="4"/><circle cx="76" cy="56" r="3"/></g><rect class="ka-mork" x="14" y="46" width="12" height="6" rx="3"/><rect class="ka-mork" x="94" y="46" width="12" height="6" rx="3"/>`,
      ovn: `<rect class="ka-mork" x="18" y="8" width="84" height="74" rx="8"/><rect class="ka-gloed" x="27" y="26" width="66" height="46" rx="5"/><path class="ka-strek" d="M31 58h58"/><path class="ka-varm" d="M42 57c0-12 36-12 36 0z"/><circle class="ka-lys" cx="32" cy="17" r="3"/><circle class="ka-lys" cx="44" cy="17" r="3"/>`,
      ror: `<path class="ka-bolle" d="M18 44h84c0 24-16 36-42 36S18 68 18 44z"/><ellipse class="ka-vann" cx="60" cy="46" rx="36" ry="7"/><g class="ka-sleiv"><rect class="ka-tre" x="57" y="2" width="6" height="44" rx="3"/><ellipse class="ka-tre" cx="60" cy="47" rx="9" ry="5"/></g>`,
      blend: `<path class="ka-glass" d="M38 8h44l-6 50H44z"/><path class="ka-vann" d="M42 30h36l-3 28H45z"/><g class="ka-virvel"><path d="M48 44c8-6 16 6 24 0"/><path d="M50 52c7-5 13 5 20 0"/></g><rect class="ka-mork" x="40" y="58" width="40" height="22" rx="5"/><circle class="ka-lys" cx="60" cy="69" r="4"/>`,
      vent: `<circle class="ka-klokke" cx="60" cy="44" r="34"/><path class="ka-viser" d="M60 44V20"/><path class="ka-strek" d="M60 44h14"/><circle class="ka-lys" cx="60" cy="44" r="3"/>`,
      legg: `<ellipse class="ka-bolle" cx="60" cy="70" rx="46" ry="10"/><g class="ka-fall"><circle class="ka-varm" cx="46" cy="60" r="8"/><circle class="ka-gr" cx="62" cy="58" r="9"/><circle class="ka-varm" cx="76" cy="61" r="7"/></g>`
    };
    return `<svg class="ka ka-${t}" viewBox="0 0 120 90" aria-hidden="true">${IN[t] || IN.legg}</svg>`;
  }

  /* ---------- Starte ---------- */

  // Står retten i planen fremover, er det den dagen som gjelder.
  function finnMaaltid(id) {
    for (let n = 0; n < 8; n++) {
      const d = LAGER.pluss(LAGER.iDag(), n), mon = mandag(d), i = (d.getDay() + 6) % 7, uke = state.weeks[ukeKey(mon)], dag = uke && uke.days && uke.days[i];
      if (!dag || !dagTellesMed(uke, i, mon)) continue;
      const slot = SLOTS.find(s => dag[s] === id && !LAGER.erLaget(dag, s) && !LAGER.fraLager(dag, s));
      if (slot) return { mon, i, slot };
    }
    return {};
  }

  function start(id, o) {
    const r = oppskrift(id);
    if (!r) return;
    o = o || {};
    const iUke = o.i !== undefined, mon = iUke ? o.mon || visMandag : null, iDag = (LAGER.iDag().getDay() + 6) % 7;
    const g = lesOkt();
    if (g && g.id === id && g.side > 0 && Date.now() - g.tid < FORTSETT) {
      k = g;
      visToast(k.side <= [].concat(r.steg).length ? `Fortsetter på steg ${k.side}.` : "Du var nesten ferdig.");
    } else {
      k = { id, mon: mon ? LAGER.iso(mon) : null, i: iUke ? o.i : null, slot: o.slot || null, pers: o.pers || (iUke ? PERS(o.i, mon) : PERS(iDag, mandag(LAGER.iDag()))), side: 0,
        barn: iUke ? !!barnILivsplan(o.i, mon) : !!barnILivsplan(iDag, mandag(LAGER.iDag())), kryss: [] };
    }
    apne();
  }
  function lesOkt() { try { const g = JSON.parse(localStorage.getItem(LAGRET)); return g && oppskrift(g.id) && Array.isArray(g.kryss) ? g : null; } catch (e) { return null; } }
  function husk() { try { if (k) localStorage.setItem(LAGRET, JSON.stringify(Object.assign({ tid: Date.now() }, k))); else localStorage.removeItem(LAGRET); } catch (e) {} }

  function apne() {
    let b = document.getElementById("kokk");
    if (!b) {
      b = document.createElement("div");
      b.id = "kokk"; b.className = "fullskjerm kokk"; b.setAttribute("role", "dialog"); b.setAttribute("aria-modal", "true"); b.setAttribute("aria-label", "Kokkemodus"); b.tabIndex = -1;
      document.body.appendChild(b);
      let x0 = null, y0 = 0;
      b.addEventListener("pointerdown", e => { x0 = e.pointerType === "mouse" || e.target.closest("button,input,summary,.kk-tider") ? null : e.clientX; y0 = e.clientY; });
      b.addEventListener("pointerup", e => {
        if (x0 === null) return;
        const dx = e.clientX - x0, dy = e.clientY - y0;
        x0 = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) flytt(dx < 0 ? 1 : -1);
      });
    }
    sperr(true);
    tegn();
    b.focus({ preventScroll: true });
    vaaken();
    pille();
  }
  // Resten av siden er utilgjengelig så lenge fullskjermen er oppe.
  function sperr(paa) {
    document.documentElement.classList.toggle("kokk-paa", paa);
    document.querySelectorAll("body > .topp, body > #sky, body > #app, body > .bunn, body > .lpl-meny").forEach(e => { e.inert = paa; });
  }
  function lukk() {
    stille();
    husk();
    const b = document.getElementById("kokk");
    if (b) b.remove();
    sperr(false);
    if (laas) { laas.release().catch(() => {}); laas = null; }
    k = null;
    pille();
  }
  function aapen() { return !!document.getElementById("kokk"); }

  async function vaaken() {
    if (!aapen() || laas || !("wakeLock" in navigator)) return;
    try { laas = await navigator.wakeLock.request("screen"); laas.addEventListener("release", () => { laas = null; }); if (!aapen()) { laas.release(); laas = null; } } catch (e) { laas = null; }
  }

  /* ---------- Tegne ---------- */

  function flytt(d) {
    if (!k) return;
    const antall = [].concat(oppskrift(k.id).steg).length, ny = Math.max(0, Math.min(antall + 1, k.side + d));
    if (ny === k.side) return;
    retning = d; k.side = ny;
    stille(); husk(); tegn();
    if (STEMME.paa()) les();
  }
  function tegn() {
    const b = document.getElementById("kokk"), r = k && oppskrift(k.id);
    if (!b || !r) return;
    const steg = [].concat(r.steg || []), n = steg.length, s = k.side;
    const tittel = s === 0 ? "Finn fram" : s > n ? "Ferdig" : `Steg ${s} av ${n}`;
    b.innerHTML = `
      <header class="kk-topp">
        <button class="kk-ikon" onclick="KOKK.lukk()" aria-label="Lukk kokkemodus">✕</button>
        <div class="kk-tittel"><strong>${esc(r.navn)}</strong><span>${tittel}</span></div>
        ${"speechSynthesis" in window ? `<button class="kk-ikon ${STEMME.paa() ? "paa" : ""}" onclick="KOKK.lesBryter()" aria-pressed="${STEMME.paa()}" aria-label="Les stegene høyt" title="Les stegene høyt">🔊</button>` : ""}
        <button class="kk-ikon ${k.barn ? "paa" : ""}" onclick="KOKK.barnBryter()" aria-pressed="${k.barn}" aria-label="Barnekokk" title="Barnekokk: hva barnet kan hjelpe med">👧</button>
      </header>
      <div class="kk-frem" aria-hidden="true">${Array.from({ length: n + 2 }, (_, i) => `<i class="${i < s ? "gjort" : i === s ? "naa" : ""}"></i>`).join("")}</div>
      <div class="kk-scene"><div class="kk-kort ${retning > 0 ? "inn-h" : retning < 0 ? "inn-v" : ""}">${s === 0 ? finnFram(r) : s > n ? ferdig(r) : stegside(r, steg, s - 1)}</div></div>
      <div class="kk-tider" id="kk-tider"></div>
      <footer class="kk-bunn">
        <button onclick="KOKK.flytt(-1)" ${s === 0 ? "disabled" : ""}>← Forrige</button>
        ${s > n ? `<button class="kk-neste" onclick="KOKK.merkLaget()">✓ Merk som laget</button>` : `<button class="kk-neste" onclick="KOKK.flytt(1)">${s === 0 ? "Start" : s === n ? "Ferdig!" : "Neste"} →</button>`}
      </footer>`;
    retning = 0;
    b.querySelector(".kk-scene").scrollTop = 0;
    tegnTider();
  }

  function utstyr(r) {
    const s = [].concat(r.steg || []).map(setninger).flat(), alt = s.join(" ");
    return UTSTYR.filter(([m, n]) => {
      if (n.includes("Stekepanne")) return s.some(x => m.test(x) && !/gryte|wok|ovn|grader/i.test(x));     // fres i gryta trenger ingen panne
      if (n.includes("Kjele")) return s.some(x => m.test(x)) && !/gryte/i.test(alt);
      return m.test(alt);
    }).map(x => x[1]);
  }
  function finnFram(r) {
    const ovn = ovnGrader(r), u = utstyr(r);
    const o = oppgaver(r, k.pers), min = o.reduce((s, x) => s + x.aktiv + x.passiv, 0);
    const laasPaa = window.LAAS && LAAS.aktiv && LAAS.aktiv() && localStorage.getItem("lpl_laas_aldri") !== "1";
    return `<h2>Finn fram alt først</h2>
      <p class="kk-liten">Da går resten av seg selv. Trykk på det du har funnet. Regn med omtrent ${rundTid(min)} (anslag).</p>
      <div class="teller kk-pers"><button onclick="KOKK.pers(-0.5)" aria-label="Færre personer" ${k.pers <= 0.5 ? "disabled" : ""}>−</button><output>${fmtPersoner(k.pers)} ${k.pers === 1 ? "person" : "personer"}</output><button onclick="KOKK.pers(0.5)" aria-label="Flere personer">+</button></div>
      ${ovn ? `<p class="kk-ovn">🔥 Sett ovnen på <strong>${ovn} grader</strong> nå, så er den varm når du trenger den.</p>` : ""}
      <ul class="kk-ing">${ingFor(r).filter(([id]) => INGREDIENSER[id]).map(([id, q]) => `<li><label class="${k.kryss.includes(id) ? "gjort" : ""}"><input type="checkbox" ${k.kryss.includes(id) ? "checked" : ""} onchange="KOKK.kryss('${id}', this)"><span>${esc(VARER.rent(id))}</span>${LAGER_UI.ingMerke(id, q * k.pers)}<strong>${VARER.mengde(q * k.pers, INGREDIENSER[id].enhet)}</strong></label></li>`).join("")}</ul>
      ${u.length ? `<p class="kk-under">Utstyr</p><p class="kk-utstyr">${u.map(x => `<span>${x}</span>`).join("")}</p>` : ""}
      ${[].concat(r.steg).some(x => setninger(x).some(y => tiderI(y).length)) ? `<p class="kk-liten">⏱️ Tidtakerne ligger klare på stegene. De ringer så lenge siden er åpen, så skru opp lyden.</p>` : ""}
      ${k.barn ? `<div class="kk-barn barn"><strong>👧 Barnekokken kan begynne nå</strong><ul><li>Vaske hendene godt med såpe</li><li>Finne fram det som står på listen, og krysse av</li>${/salat|gulrot|tomat|agurk|paprika|brokkoli|spinat|potet|eple|bær/i.test(ingFor(r).map(x => VARER.rent(x[0])).join(" ")) ? "<li>Skylle frukt og grønnsaker i kaldt vann</li>" : ""}<li>Måle opp det som skal i</li><li>Dekke på til ${Math.ceil(k.pers)}</li></ul></div>` : ""}
      ${laasPaa ? `<label class="kk-valg"><input type="checkbox" ${k.ikkeLaas ? "checked" : ""} onchange="KOKK.ikkeLaas(this.checked)"> <span>Ikke lås skjermen med mønsteret mens jeg lager mat</span></label>` : ""}`;
  }
  function rundTid(min) { const m = Math.max(5, Math.round(min / 5) * 5); return m < 60 ? m + " minutter" : `${Math.floor(m / 60)} t${m % 60 ? " " + m % 60 + " min" : ""}`; }

  function stegside(r, steg, n) {
    const s = setninger(steg[n]), tekst = steg[n], ing = ingFor(r).filter(([id]) => INGREDIENSER[id] && nevnt(id, tekst));
    const hjelp = TEKNIKK.filter(t => t[0].test(tekst)).slice(0, 2);
    // Står det noe på plata fra før? Da må barnet passe seg.
    let varmt = steg.slice(0, n).some(x => /\b(stek|brun|fres|kok|surr|gryte|kjele|panne|varm)/i.test(x));
    const raa = ingFor(r).some(([id]) => /^(kyllingfilet|kyllinglar|kalkunfilet|kjottdeig|karbonadedeig|svinekjott)$/.test(id) && nevnt(id, tekst)) && !steg.slice(0, n).some(x => ingFor(r).some(([id]) => /^(kyllingfilet|kyllinglar|kalkunfilet|kjottdeig|karbonadedeig|svinekjott)$/.test(id) && nevnt(id, x)));
    const t = s.map(x => tiderI(x).map(y => ({ y, navn: tidNavn(x, y, r) }))).flat();
    forslag = t;
    return `<div class="kk-steg">${tegning(type(tekst))}
      <div class="kk-tekst">${s.map(x => {
        const h = k.barn ? hvem(x, varmt) : null;
        if (/\b(stek|brun|fres|kok|surr|varm)\b/i.test(x)) varmt = true;
        return `<p>${merk(x)}</p>${h ? `<p class="kk-hvem ${h.hvem}">${{ barn: "👧", sammen: "🤝", voksen: "⚠️ Voksen:" }[h.hvem]} ${esc(h.tekst)}</p>` : ""}`;
      }).join("")}</div></div>
      ${t.length ? `<div class="kk-tidknapper">${t.map(({ y, navn }, nr) => `<button onclick="KOKK.startNr(${nr})">⏱️ <span>${esc(navn)}<small>${y.til ? tid(y.fra) + " til " + tid(y.til) : tid(y.fra)}${y.snu ? " per side" : ""}</small></span></button>`).join("")}</div>` : ""}
      ${raa ? `<p class="kk-vask">🧼 Vask hender, kniv og fjøl etter det rå kjøttet, før du tar i noe annet.</p>` : ""}
      ${ing.length ? `<ul class="kk-brikker" aria-label="Til dette steget">${ing.map(([id, q]) => `<li>${esc(VARER.rent(id))} <strong>${VARER.mengde(q * k.pers, INGREDIENSER[id].enhet)}</strong></li>`).join("")}</ul>` : ""}
      ${hjelp.map(h => `<details class="kk-hjelp"><summary>💡 ${h[1]}</summary><p>${h[2]}</p></details>`).join("")}`;
  }
  // Mengder og tider i teksten vises tydeligere, og væsken er ganget opp til antallet.
  function merk(s) {
    return esc(skaler(s, k.pers)).replace(/(\d+(?:,\d+)?(?:\s*[-–]\s*\d+(?:,\d+)?)?\s*(?:dl|liter|l|ss|ts|grader|minutter|minutt|min|timer|time|sekunder)(?![a-zæøå]))/g, "<strong>$1</strong>");
  }
  function tid(sek) { return sek < 60 ? sek + " sek" : sek < 3600 ? VARER.tall(Math.round(sek / 6) / 10) + " min" : VARER.tall(Math.round(sek / 360) / 10) + (sek === 3600 ? " time" : " timer"); }

  function ferdig(r) {
    const alt = [].concat(r.steg).join(" "), varme = [/ovn|grader|gratiner/i.test(alt) && "ovnen", /stek|kok|fres|brun|surr|varm|smelt|wok/i.test(alt) && "platene"].filter(Boolean);
    return `<div class="kk-ferdig"><svg class="kk-hake" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="35"/><path d="M24 41l11 11 22-24"/></svg>
      <h2>Vel bekomme!</h2>
      ${varme.length ? `<p>Har du slått av ${varme.join(" og ")}?</p>` : ""}
      ${k.barn ? `<p>👧 Barnekokken kan ringe med middagsklokka og rope at maten er ferdig.</p>` : ""}
      <p class="kk-liten">«Merk som laget» trekker ingrediensene fra matlageret og spør om det ble rester.</p>
      <button class="kk-lenke" onclick="KOKK.avslutt()">Avslutt uten å merke</button></div>`;
  }
  function merkLaget() {
    const g = k;
    avslutt();
    LAGER_UI.visLagetRett(g.id, { mon: g.mon ? LAGER.fraIso(g.mon) : undefined, i: g.i === null ? undefined : g.i, slot: g.slot || undefined, pers: g.pers });
  }
  // Ferdig med retten: glem den. Tidtakere som går, får gå videre.
  function avslutt() { lukk(); try { localStorage.removeItem(LAGRET); } catch (e) {} pille(); }
  function pers(d) { k.pers = Math.max(0.5, Math.min(40, k.pers + d)); husk(); tegn(); }
  function kryss(id, felt) { k.kryss = felt.checked ? k.kryss.concat(id) : k.kryss.filter(x => x !== id); felt.closest("label").classList.toggle("gjort", felt.checked); husk(); }
  function barnBryter() { k.barn = !k.barn; husk(); tegn(); }

  // Skjermlåsen slår inn etter fem minutter uten bruk. Bare når man selv krysser av her, holdes den åpen.
  function ikkeLaas(paa) { k.ikkeLaas = paa; husk(); }

  /* ---------- Les høyt ---------- */

  function stille() { if ("speechSynthesis" in window) speechSynthesis.cancel(); }
  // Samme bryter som på resten av skuff.no (/stemme.js)
  function lesBryter() { STEMME.sett(!STEMME.paa(), true); tegn(); if (STEMME.paa()) les(); else stille(); }
  function taletekst(s) {
    return s.replace(/(\d)\s*[-–]\s*(\d)/g, "$1 til $2").replace(/\bca\.?\s/gi, "cirka ").replace(/\bdl\b/g, "desiliter").replace(/\bss\b/g, "spiseskjeer").replace(/\bts\b/g, "teskjeer").replace(/(\d) l\b/g, "$1 liter").replace(/(\d) g\b/g, "$1 gram")
      .replace(/\bmin\b\.?/g, "minutter").replace(/\bevt\./g, "eventuelt").replace(/\bstk\b/g, "").replace(/°/g, " grader");
  }
  function les() {
    if (!k || !("speechSynthesis" in window)) return;
    const r = oppskrift(k.id), steg = [].concat(r.steg), n = k.side;
    const t = n === 0 ? `${r.navn}. Finn fram: ` + ingFor(r).filter(([id]) => INGREDIENSER[id]).map(([id, q]) => `${VARER.rent(id)}, ${VARER.mengde(q * k.pers, INGREDIENSER[id].enhet)}`).join(". ")
      : n > steg.length ? "Ferdig. Vel bekomme!" : `Steg ${n}. ` + skaler(steg[n - 1], k.pers);
    stille();
    const u = new SpeechSynthesisUtterance(taletekst(t));
    u.lang = "nb-NO"; u.rate = 0.95;
    const st = speechSynthesis.getVoices().find(v => /^(nb|no)/i.test(v.lang));
    if (st) u.voice = st;
    speechSynthesis.speak(u);
  }

  /* ---------- Tidtakere ---------- */

  function lagreTider() { try { localStorage.setItem(TIDER, JSON.stringify(tider)); } catch (e) {} }
  let forslag = [];   // tidene på steget som vises
  function startNr(n) { const f = forslag[n]; if (f) startTid(f.navn, f.y.fra, f.y.til, f.y.snu); }
  function startTid(navn, fra, til, snu) {
    vekkLyd();
    const like = tider.filter(t => t.navn === navn && !t.ringt).length;
    tider.push({ id: "t" + Date.now().toString(36) + hvilken++, navn: like ? `${navn} (${like + 1})` : navn, slutt: Date.now() + fra * 1000, varighet: fra, opptil: til > fra ? til - fra : 0, snu: !!snu, ringt: false });
    lagreTider(); gang(); tegnTider();
    if (!document.getElementById("kk-tider")) visToast(`⏱️ ${navn}: ${tid(fra)}`);
  }
  function mer(id, sek) {
    const t = tider.find(x => x.id === id);
    if (!t) return;
    t.slutt = Math.max(Date.now(), t.slutt) + sek * 1000; t.varighet += sek; t.ringt = false; t.opptil = Math.max(0, t.opptil - sek);
    lagreTider(); gang(); tegnTider();
  }
  function snu(id) { const t = tider.find(x => x.id === id); if (!t) return; t.snu = false; t.ringt = false; t.navn += ", side 2"; t.slutt = Date.now() + t.varighet * 1000; lagreTider(); gang(); tegnTider(); }
  function stopp(id) { tider = tider.filter(t => t.id !== id); lagreTider(); tegnTider(); pille(); }
  function gang() { if (!tikk) tikk = setInterval(tikker, 250); pille(); }
  function tikker() {
    const naa = Date.now();
    let ringer = false;
    tider.forEach(t => {
      if (naa < t.slutt) return;
      if (!t.ringt) { t.ringt = true; t.sist = 0; lagreTider(); tegnTider(); if (k && STEMME.paa() && "speechSynthesis" in window) { const u = new SpeechSynthesisUtterance(`${t.navn}. Tiden er ute.`); u.lang = "nb-NO"; speechSynthesis.speak(u); } }
      // Ringer hvert tredje sekund, men gir seg etter to minutter.
      if (naa - t.slutt < 12e4) ringer = true;
    });
    if (ringer && (!tikker.sist || naa - tikker.sist > 3000)) { tikker.sist = naa; ring(); }
    if (!tider.length) { clearInterval(tikk); tikk = null; }
    oppdaterTider();
  }
  function vekkLyd() {
    try { lyd = lyd || new (window.AudioContext || window.webkitAudioContext)(); if (lyd.state === "suspended") lyd.resume(); } catch (e) { lyd = null; }
  }
  function ring() {
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    if (!lyd || lyd.state !== "running") { if (lyd) lyd.resume().catch(() => {}); return; }
    [0, 0.18, 0.36].forEach((d, n) => {
      const o = lyd.createOscillator(), g = lyd.createGain(), t = lyd.currentTime + d;
      o.type = "triangle"; o.frequency.value = [784, 988, 1175][n];
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g).connect(lyd.destination); o.start(t); o.stop(t + 0.32);
    });
  }
  function klokke(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000)), t = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return (t ? t + ":" + String(m).padStart(2, "0") : m) + ":" + String(s % 60).padStart(2, "0");
  }
  function tegnTider() {
    const b = document.getElementById("kk-tider");
    if (b) {
      const o = 2 * Math.PI * 20;
      b.innerHTML = tider.map(t => `<div class="kk-tid ${t.ringt ? "ringer" : ""}" data-tid="${t.id}" ${t.ringt ? `role="alert"` : ""}>
        <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle class="fyll" cx="24" cy="24" r="20" stroke-dasharray="${o.toFixed(1)}" transform="rotate(-90 24 24)"/></svg>
        <div><strong>${esc(t.navn)}</strong><span class="kk-klokke">${t.ringt ? (t.snu ? "Snu!" : t.opptil ? `Sjekk nå. Kan trenge ${tid(t.opptil)} til` : "Ferdig!") : klokke(t.slutt - Date.now())}</span></div>
        ${t.ringt && t.snu ? `<button onclick="KOKK.snu('${t.id}')">Start side 2</button>` : `<button onclick="KOKK.mer('${t.id}', 60)" aria-label="Ett minutt til">+1 min</button>`}
        <button onclick="KOKK.stopp('${t.id}')" aria-label="Stopp ${esc(t.navn)}">${t.ringt ? "OK" : "✕"}</button></div>`).join("");
      oppdaterTider();
    }
    pille();
  }
  function oppdaterTider() {
    const naa = Date.now(), o = 2 * Math.PI * 20;
    tider.forEach(t => {
      const e = document.querySelector(`[data-tid="${t.id}"]`);
      if (!e || t.ringt) return;
      e.querySelector(".kk-klokke").textContent = klokke(t.slutt - naa);
      e.querySelector(".fyll").style.strokeDashoffset = (o * (1 - Math.max(0, t.slutt - naa) / 1000 / t.varighet)).toFixed(1);
    });
    pilleTid();
  }

  // Når kokkemodus er lukket: en liten pille nederst med tiden som går, og veien tilbake.
  function pille() {
    let p = document.getElementById("kokk-pille");
    const g = aapen() ? null : lesOkt(), paagaar = g && g.side > 0 && Date.now() - g.tid < FORTSETT;
    if (document.querySelector(".fullskjerm") || (!tider.length && !paagaar)) { if (p) p.remove(); return; }
    if (!p) { p = document.createElement("div"); p.id = "kokk-pille"; document.body.appendChild(p); }
    p.innerHTML = `${paagaar ? `<button onclick="KOKK.fortsett()" aria-label="Fortsett oppskriften">👩‍🍳 <span class="kp-lang">Fortsett:</span> Steg ${Math.min(g.side, [].concat(oppskrift(g.id).steg).length)}</button>` : ""}${tider.length ? `<button class="kp-tid" onclick="KOKK.pilleTrykk()"></button>` : ""}
      <button onclick="KOKK.fjernPille()" aria-label="${tider.length ? "Stopp tidtakerne" : "Avslutt oppskriften"}">✕</button>`;
    pilleTid();
  }
  function pilleTid() {
    const e = document.querySelector("#kokk-pille .kp-tid");
    if (!e || !tider.length) return;
    const t = tider.slice().sort((a, b) => a.slutt - b.slutt)[0];
    const s = [`${t.ringt ? "⏰" : "⏱️"} ${t.navn}`, t.ringt ? (t.snu ? "Snu!" : "Ferdig!") : klokke(t.slutt - Date.now())];
    if (e.textContent !== s.join("")) { e.innerHTML = "<span></span><b></b>"; e.firstChild.textContent = s[0]; e.lastChild.textContent = s[1]; }
    e.parentElement.classList.toggle("ringer", t.ringt);
  }
  function fortsett() { const g = lesOkt(); if (g) { k = g; delete k.tid; apne(); } }
  function pilleTrykk() { const t = tider.slice().sort((a, b) => a.slutt - b.slutt)[0]; if (t && t.ringt) stopp(t.id); else if (lesOkt()) fortsett(); }
  function fjernPille() { tider = []; lagreTider(); try { localStorage.removeItem(LAGRET); } catch (e) {} pille(); }

  /* ---------- Oppstart ---------- */

  function init() {
    try { tider = (JSON.parse(localStorage.getItem(TIDER)) || []).filter(t => t && t.navn && t.slutt > Date.now() - 6e5 && t.varighet > 0).map(t => Object.assign(t, { id: String(t.id).replace(/\W/g, "") })); } catch (e) { tider = []; }
    if (tider.length) gang();
    pille();
    document.addEventListener("keydown", e => {
      if (!aapen() || !k || document.querySelector(".laas-skjerm, .lpl-laas")) return;
      if (e.target.closest && e.target.closest("input[type=text], select, textarea")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); flytt(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); flytt(-1); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); lukk(); }
    }, true);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { vaaken(); if (tider.length) { gang(); if (lyd) lyd.resume().catch(() => {}); } } });
    setInterval(() => { if (aapen() && k && k.ikkeLaas && document.visibilityState === "visible") { try { localStorage.setItem("lpl_sist", String(Date.now())); } catch (e) {} } }, 6e4);
  }

  return { start, finnMaaltid, lukk, flytt, pers, kryss, barnBryter, lesBryter, ikkeLaas, merkLaget, avslutt, startTid, startNr, visTider: tegnTider, mer, snu, stopp, fortsett, pilleTrykk, fjernPille, init, sperr,
    oppgaver, setninger, tiderI, tidNavn, skaler, hvem, nevnt, hvor, type, ovnGrader, tid, rundTid, tegning };
})();
