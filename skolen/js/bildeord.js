/* ============================================================
   Ordet til et bilde, så barnet kan trykke på bildet og høre hva det er.
   «a/b»: bildet brukes for flere ord. Da velges det som står i løsningen, ellers det første. Slutter lista på «?», sies ingenting når det er tvil.
   ============================================================ */
const BILDEORD = {};
`katt 🐱|hund 🐶|ku 🐄|ku 🐮|gris 🐷|hest 🐴|sau/lam? 🐑|mus 🐭|kanin 🐰|bjørn 🐻|rev 🦊|ulv 🐺|løve 🦁|tiger 🐯|elefant 🐘|ape 🐵|ape 🐒|fisk 🐟|fugl 🐦|ørn 🦅|frosk 🐸|slange/orm 🐍|sommerfugl 🦋|bie 🐝|edderkopp 🕷️|snegl 🐌|krokodille 🐊|skilpadde 🐢|and 🦆|hane 🐓|ugle 🦉|pingvin 🐧|delfin 🐬|hval 🐳|hai 🦈|krabbe 🦀|blekksprut 🐙|papegøye 🦜|svane 🦢|kamel 🐫|sjiraff 🦒|sebra 🦓|panda 🐼|koala 🐨|neshorn 🦏|flodhest 🦛|geit 🐐|ekorn 🐿️|dinosaur 🦕|drage 🐉|enhjørning 🦄|maur 🐜|flue 🪰|mygg 🦟|høne 🐔|kylling 🐣|pinnsvin 🦔|flaggermus 🦇|isbjørn 🐻‍❄️|larve/lus? 🐛|reke 🦐|marihøne 🐞
eple 🍎|banan 🍌|pære 🍐|appelsin 🍊|sitron 🍋|jordbær/bær 🍓|bær/blåbær 🫐|druer/drue 🍇|ananas 🍍|vannmelon/melon 🍉|tomat 🍅|gulrot/rot 🥕|potet 🥔|agurk 🥒|brokkoli 🥦|løk 🧅|mais 🌽|sopp 🍄|brød 🍞|ost 🧀|egg 🥚|pølse 🌭|pizza 🍕|hamburger 🍔|popkorn 🍿|is 🍦|is 🧊|kake 🍰|kake 🎂|sjokolade 🍫|vaffel 🧇|melk/glass? 🥛|te 🍵|honning 🍯|pannekaker 🥞|ris 🍚|suppe 🍲|skål 🥣
bil 🚗|buss 🚌|skolebuss/skole 🏫|tog 🚂|fly ✈️|båt ⛵|sykkel 🚲|traktor 🚜|rakett 🚀|helikopter 🚁|ambulanse 🚑|brannbil 🚒|heisekran/kran 🏗️|ballong 🎈|ball ⚽|hus 🏠|telt ⛺|seng/pute 🛏️|stol 🪑|dør 🚪|vindu 🪟|nøkkel 🔑|lås 🔒|klokke ⏰|bok 📕|bok 📖|brev ✉️|blyant ✏️|saks ✂️|paraply ☂️|hatt 🎩|sko 👟|sokk/sokker 🧦|bukse 👖|kjole 👗|vest 🦺|krone 👑|briller/brille 👓|ring 💍|sekk 🎒|koffert 🧳|pose 🛍️|gitar 🎸|trompet 🎺|tromme 🥁|fiolin 🎻|robot 🤖|bamse 🧸|gave 🎁|lys 🕯️|bål 🔥|hammer 🔨|sag 🪚|øks 🪓|kost 🧹|krok 🪝|tau 🪢|nål 🪡|stige 🪜|kniv 🔪|kopp ☕|kamera 📷|mobil 📱|skap 🗄️|do 🚽|dusj 🚿|såpe 🧼|tannbørste 🪥|plaster 🩹|mål 🥅|pil ➡️|ski 🎿|garn 🧶|post 📮
sol ☀️|måne 🌙|stjerne ⭐|sky ☁️|regn 🌧️|snø ❄️|regnbue 🌈|blomst 🌼|rose 🌹|tre 🌳|kaktus 🌵|frø 🌱|fjær 🪶|stein 🪨|mur 🧱|bro 🌉|topp/fjell 🏔️|topp/fjell ⛰️|snømann ⛄|vulkan 🌋|vann 💧
øye 👁️|øre 👂|nese 👃|munn 👄|hånd ✋|fot/tå? 🦶|tann 🦷|bein 🦴|skjegg 🧔|baby 👶|mann 👨|kokk 👨‍🍳|lærer 👩‍🏫|spøkelse 👻|heks 🧙‍♀️|nisse 🎅
to 2️⃣|tre 3️⃣|fire 4️⃣|fem 5️⃣|seks 6️⃣|sju 7️⃣|åtte 8️⃣|ni 9️⃣|ti 🔟`.split(/[|\n]/).forEach(s => {
  const i = s.lastIndexOf(" "), e = s.slice(i + 1).replace(/\uFE0F/g, ""), o = s.slice(0, i);
  if (/^\p{L}/u.test(o)) BILDEORD[e] = { l: o.replace("?", "").split("/"), tvil: o.endsWith("?") };
});

// I disse fagene skal barnet lese teksten under bildet selv. I de andre leses den når man trykker, for der er det faget som øves, ikke lesingen.
const LESFAG = /^(les|skriv|norsk|matte|engelsk|spansk)/;
// Tegninger som ikke er emojier, kan ha ordet med seg: { f, ord: "en brannbil" }. Med stille: true i oppgaven sies ingenting (når ordet er svaret).
const bildeord = (x, o = {}) => {
  if (!x || !x.f || o.stille) return ""; if (x.ord) return String(x.ord); if (x.t) return LESFAG.test(o.fag || "les") ? "" : String(x.t).replace(/[*_]/g, "");
  const b = BILDEORD[String(x.f).replace(/<[^>]*>/g, "").replace(/\uFE0F/g, "").trim()]; if (!b) return "";
  if (b.l.length === 1) return b.l[0];
  const s = JSON.stringify([o.losning, o.hint, o.sp]).toLowerCase(), t = b.l.filter(w => new RegExp(`(^|[^a-zæøå])${w}([^a-zæøå]|$)`).test(s));
  return t.length === 1 ? t[0] : b.tvil ? "" : b.l[0];
};
// Sier ordet når man trykker på bildet. Bare for de yngste (når stemmen er på), og bare når enheten kan lese.
const bildelyd = (o, l) => {
  const paa = window.LYD && LYD.kanLese && STEMME.paa() && (o.trinn || 0) <= 2, ord = l.map(x => paa ? bildeord(x, o) : "");
  return { noen: ord.some(Boolean), ord, si: i => { if (ord[i]) SI(ord[i]); return !!ord[i]; }, tekst: el => { if (ord.some(Boolean)) el.append(E("p", "liten bildehint", "🔊 Trykk på et bilde for å høre ordet.")); } };
};
