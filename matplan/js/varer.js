/* ============================================================
   Kunnskap om matvarene, til matlageret

   For hver matvare i data.js: hvor den vanligvis ligger, omtrent hvor
   lenge den holder seg, hvor mye det er i en vanlig pakke, og omtrent
   hva én enhet veier. Alt er ANSLAG fra vanlig husholdning: datoen på
   pakken går alltid foran, og siden sier det til brukeren.

   VARER.for(id)      { sted, dager, frys, pakke, gram, aapnet }
   VARER.finn(tekst)  ingrediens-id for et varenavn, eller null
   VARER.tolk(linje)  «2 l melk» -> { ing, navn, mengde, enhet }
   ============================================================ */
const VARER = (() => {
  // id: sted, dager i kjøleskap/skap (0 = uten dato), dager i fryser (0 = bør ikke fryses),
  //     vanlig pakke (i matvarens enhet), gram per enhet (0 = ukjent), dager etter åpning (0 = uendret)
  const T = `
banan skap 5 90 5 120 0
eple kjol 28 0 6 150 0
appelsin kjol 21 0 4 180 0
sitron kjol 28 90 2 100 0
lime kjol 21 90 2 70 0
mango skap 5 180 1 300 2
ananas kjol 4 180 4 80 3
blabaer frys 5 240 4 65 0
jordbaer frys 3 240 4 60 0
bringebaer frys 3 240 4 60 0
avokado kjol 4 0 2 150 1
spinat kjol 5 180 100 1 2
gronnkal kjol 7 180 150 1 4
salat kjol 6 0 1 150 3
ruccola kjol 4 0 65 1 2
tomat kjol 8 0 6 90 0
cherrytomat kjol 8 0 3 80 0
agurk kjol 7 0 1 300 4
paprika kjol 8 180 3 150 4
gulrot kjol 21 180 8 90 0
brokkoli kjol 6 240 400 1 0
blomkal kjol 8 240 700 1 0
lok skap 40 180 5 110 0
rodlok skap 40 180 3 110 0
hvitlok skap 45 0 10 5 0
varlok kjol 6 90 6 15 0
squash kjol 8 0 1 250 4
sopp kjol 5 0 200 1 3
potet skap 30 0 10 100 0
sotpotet skap 21 0 2 250 0
rodbete kjol 14 0 4 80 5
erter frys 3 300 6 75 0
mais skap 0 0 2 80 3
ingefaer kjol 21 180 10 3 0
persille kjol 6 180 6 4 0
basilikum skap 7 0 8 3 0
koriander kjol 5 180 8 3 0
oliven skap 0 0 15 10 14
egg kjol 28 0 12 60 0
melk kjol 7 60 10 103 4
havremelk kjol 21 0 10 103 5
yoghurt kjol 14 0 8 103 5
greskyoghurt kjol 18 0 5 103 5
kesam kjol 18 0 4 103 5
romme kjol 18 0 3 100 6
flote kjol 14 60 3 100 4
smor kjol 60 180 33 15 0
gulost kjol 40 90 40 12 21
fetaost kjol 40 0 200 1 7
mozzarella kjol 20 90 1 125 2
parmesan kjol 60 180 15 7 30
kyllingfilet kjol 3 270 4 160 1
kyllinglar kjol 3 270 4 250 1
kjottdeig kjol 3 90 400 1 1
karbonadedeig kjol 3 90 400 1 1
svinekotelett kjol 4 120 4 180 1
bacon kjol 14 60 10 14 5
skinke kjol 14 60 10 12 5
spekeskinke kjol 30 60 8 12 7
polser kjol 14 60 8 60 4
laksefilet kjol 2 90 2 125 1
roykelaks kjol 10 60 150 1 4
torskefilet kjol 2 120 2 150 1
tunfisk skap 0 0 1 185 2
makrell skap 0 0 1 170 3
reker kjol 2 90 200 1 1
fiskekaker kjol 10 60 6 75 3
kaviar kjol 60 0 12 15 0
leverpostei kjol 14 0 12 15 5
grovbrod skap 4 60 16 45 0
knekkebrod skap 0 0 20 13 0
tortilla skap 30 90 8 40 4
pita skap 5 60 6 60 0
burgerbrod skap 5 60 4 60 0
pizzabunn kjol 10 60 1 200 0
polsebrod skap 5 60 10 30 0
ketsjup skap 0 0 30 17 60
havregryn skap 0 0 20 38 0
granola skap 0 0 10 50 0
ris skap 0 0 12 85 0
fullkornsris skap 0 0 12 85 0
pasta skap 0 0 500 1 0
fullkornspasta skap 0 0 500 1 0
nudler skap 0 0 1 80 0
couscous skap 0 0 6 80 0
bulgur skap 0 0 6 80 0
quinoa skap 0 0 5 80 0
linser skap 0 0 6 85 0
kikerter skap 0 0 1 400 3
bonner skap 0 0 1 400 3
hermtomat skap 0 0 1 400 3
tomatpure skap 0 0 13 15 30
kokosmelk skap 0 0 4 100 3
peanottsmor skap 0 0 22 16 0
mandler skap 0 0 20 10 0
valnotter skap 0 0 15 8 0
cashew skap 0 0 15 10 0
chiafro skap 0 0 20 10 0
linfro skap 0 0 25 10 0
solsikkefro skap 0 0 25 9 0
gresskarkjerner skap 0 0 20 10 0
honning skap 0 0 17 21 0
kakao skap 0 0 30 7 0
proteinpulver skap 0 0 25 30 0
appelsinjuice kjol 14 0 10 104 5
eplejuice kjol 14 0 10 104 5
buljong skap 0 0 8 10 0
soyasaus skap 0 0 15 17 0
olivenolje skap 0 0 33 14 0
majones kjol 60 0 11 14 0
pesto skap 0 0 12 15 7
karripasta skap 0 0 8 15 30
tacokrydder skap 0 0 3 9 0
lammekjott kjol 3 180 600 1 1
svinekjott kjol 3 120 400 1 1
storfekjott kjol 3 240 400 1 1
kalkunfilet kjol 3 240 2 160 1
seifilet kjol 2 90 2 150 1
orretfilet kjol 2 90 2 125 1
sild kjol 60 0 1 250 14
fiskeboller skap 0 0 1 500 2
kal kjol 30 0 1000 1 0
kalrot kjol 30 0 1 700 0
purre kjol 12 120 1 200 0
tyttebar kjol 90 0 25 20 60
brunost kjol 60 0 40 12 30
syltetoy kjol 90 0 25 20 40
kremflote kjol 14 60 3 100 4
iskrem frys 0 120 10 50 0
vaniljesaus kjol 14 0 5 103 3
sjokolade skap 0 0 200 1 0
kjeks skap 0 0 20 10 0
indrefilet kjol 4 270 400 1 1
ytrefilet kjol 4 270 400 1 1
entrecote kjol 4 270 400 1 1
ribbe kjol 4 180 2000 1 1
scampi frys 2 180 250 1 0
kveite kjol 2 90 2 150 1
salt skap 0 0 100 6 0
pepper skap 0 0 20 2 0
kanel skap 0 0 15 3 0
spisskummen skap 0 0 15 2 0
paprikapulver skap 0 0 15 2 0
karri skap 0 0 15 2 0
oregano skap 0 0 15 1 0
chiliflak skap 0 0 15 2 0
sukker skap 0 0 250 4 0
hvetemel skap 0 0 33 60 0
bakepulver skap 0 0 30 4 0
vaniljesukker skap 0 0 25 4 0`;

  const TABELL = {};
  T.trim().split("\n").forEach(l => {
    const [id, sted, dager, frys, pakke, gram, aapnet] = l.split(" ");
    TABELL[id] = { sted, dager: +dager, frys: +frys, pakke: +pakke, gram: +gram, aapnet: +aapnet };
  });
  const UKJENT = { sted: "kjol", dager: 7, frys: 90, pakke: 1, gram: 0, aapnet: 0 };
  function hent(id) { return TABELL[id] || UKJENT; }

  /* ---------- Fra tekst til matvare ---------- */

  // Det folk faktisk skriver, men som verken står i data.js eller fanges av tilbudsordene.
  const SYNONYM = {
    "brød": "grovbrod", "grovt brød": "grovbrod", "kneipp": "grovbrod", "loff": "grovbrod", "skiver": "grovbrod",
    "ost": "gulost", "hvitost": "gulost", "revet ost": "gulost", "norvegia": "gulost", "jarlsberg": "gulost",
    "lettmelk": "melk", "helmelk": "melk", "skummet melk": "melk", "h-melk": "melk",
    "fløte": "flote", "lettrømme": "romme", "seterrømme": "romme", "cottage cheese": "kesam", "cottage": "kesam",
    "margarin": "smor", "meierismør": "smor", "feta": "fetaost", "parmesanost": "parmesan",
    "laks": "laksefilet", "laksefileter": "laksefilet", "torsk": "torskefilet", "sei": "seifilet", "ørret": "orretfilet", "kveite": "kveite",
    "kylling": "kyllingfilet", "kyllingbryst": "kyllingfilet", "kyllingfileter": "kyllingfilet", "kalkun": "kalkunfilet",
    "biff": "storfekjott", "oksekjøtt": "storfekjott", "wokkjøtt": "storfekjott", "strimlet biff": "storfekjott", "lam": "lammekjott",
    "koteletter": "svinekotelett", "kotelett": "svinekotelett", "deig": "kjottdeig", "pølse": "polser", "wienerpølser": "polser",
    "poteter": "potet", "gulrøtter": "gulrot", "løker": "lok", "rødløker": "rodlok", "hvitløk": "hvitlok", "tomater": "tomat",
    "småtomater": "cherrytomat", "paprikaer": "paprika", "sjampinjonger": "sopp", "sopp": "sopp", "salat": "salat", "isbergsalat": "salat",
    "kål": "kal", "søtpoteter": "sotpotet", "bær": "blabaer", "frosne bær": "blabaer", "epler": "eple", "bananer": "banan", "sitroner": "sitron",
    "appelsiner": "appelsin", "avokadoer": "avokado", "erter": "erter", "mais": "mais", "yoghurt": "yoghurt",
    "spagetti": "pasta", "spaghetti": "pasta", "makaroni": "pasta", "penne": "pasta", "jasminris": "ris", "basmatiris": "ris",
    "hakkede tomater": "hermtomat", "hermetiske tomater": "hermtomat", "tomater på boks": "hermtomat", "boks tomater": "hermtomat",
    "bønner": "bonner", "kidneybønner": "bonner", "svarte bønner": "bonner", "linser": "linser",
    "olje": "olivenolje", "ketchup": "ketsjup", "majo": "majones", "soya": "soyasaus", "mel": "hvetemel", "buljong": "buljong",
    "juice": "appelsinjuice", "eplejuice": "eplejuice", "is": "iskrem", "vaniljeis": "iskrem", "sjokolade": "sjokolade", "syltetøy": "syltetoy",
    "peanøttsmør": "peanottsmor", "müsli": "granola", "knekkebrød": "knekkebrod", "lefser": "tortilla", "tortillalefser": "tortilla", "lomper": "tortilla",
    "makrell i tomat": "makrell", "kaviar": "kaviar", "leverpostei": "leverpostei", "skinke": "skinke", "bacon": "bacon"
  };

  function rens(s) { return String(s || "").toLowerCase().replace(/\s*\(.*?\)\s*/g, " ").replace(/[.,;:]+$/, "").replace(/\s+/g, " ").trim(); }

  let navneliste = null;
  function navn() {
    if (!navneliste) {
      navneliste = Object.keys(INGREDIENSER).map(id => ({ id, navn: rens(INGREDIENSER[id].navn) }));
      // Flere navn i ett («Kesam/cottage cheese») skal virke hver for seg.
      navneliste.slice().forEach(x => { if (x.navn.includes("/")) x.navn.split("/").forEach(d => navneliste.push({ id: x.id, navn: d.trim() })); });
    }
    return navneliste;
  }

  function finn(tekst) {
    const s = rens(tekst);
    if (!s) return null;
    if (SYNONYM[s]) return SYNONYM[s];
    const likt = navn().find(x => x.navn === s);
    if (likt) return likt.id;
    const treff = window.TILBUDSORD ? window.TILBUDSORD.finn(tekst).filter(id => INGREDIENSER[id]) : [];
    if (treff.length) return treff[0];
    // Flertall og bestemt form: «laksefileter», «gulosten».
    const stamme = s.replace(/(ene|ens|ene|er|en|et|a)$/, "");
    if (stamme.length >= 4) {
      const n = navn().find(x => x.navn === stamme || (x.navn.length >= 4 && s.startsWith(x.navn) && s.length - x.navn.length <= 3));
      if (n) return n.id;
    }
    return null;
  }

  // Forslag mens man skriver: treff i starten av navnet først.
  function sok(tekst, maks) {
    const s = rens(tekst);
    if (!s) return [];
    const poeng = {};
    const sett = (id, p) => { if (!(poeng[id] <= p)) poeng[id] = p; };
    navn().forEach(x => {
      const i = x.navn.indexOf(s);
      if (i === 0) sett(x.id, x.navn === s ? 0 : 1);
      else if (i > 0) sett(x.id, /[\s/-]/.test(x.navn[i - 1]) ? 2 : 3);
    });
    for (const k in SYNONYM) if (k.startsWith(s) && INGREDIENSER[SYNONYM[k]]) sett(SYNONYM[k], k === s ? 0 : 2);
    const f = finn(tekst);
    if (f) sett(f, 1);
    return Object.keys(poeng).sort((a, b) => poeng[a] - poeng[b] || INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb")).slice(0, maks || 7);
  }

  /* ---------- Mengder ---------- */

  const TALLORD = { "½": 0.5, "¼": 0.25, "en": 1, "ett": 1, "et": 1, "to": 2, "tre": 3, "fire": 4, "fem": 5, "seks": 6, "halv": 0.5, "halvt": 0.5 };
  const ENH = "kg|kilo|hg|gram|g|liter|l|dl|cl|ml|ss|ts|stk|stykker|stykk|x|pakker|pakke|pk|poser|pose|bokser|boks|beger|kartonger|kartong|flasker|flaske|glass|nett|skiver|skive|fedd|porsjoner|porsjon";
  // Tallord må stå for seg selv, ellers blir «toalettpapir» to alettpapir.
  const TALL = "\\d+(?:[.,]\\d+)?|½|¼|(?:halvt?|en|ett?|to|tre|fire|fem|seks)(?=\\s|$)";
  const FORAN = new RegExp("^(" + TALL + ")\\s*(?:(" + ENH + ")(?![a-zæøå]))?\\s*(?:x\\s+)?(.+)$", "i");
  const BAK = new RegExp("^(.+?)[\\s,:x-]+(" + TALL + ")\\s*(" + ENH + ")?$", "i");
  const PAKKER = /^(pakker?|pk|poser?|bokser|boks|beger|kartong(er)?|flasker?|glass|nett)$/;

  const ENTALL = { x: "stk", stykk: "stk", stykker: "stk", l: "liter", gram: "g", kilo: "kg", pakker: "pakke", pk: "pakke", poser: "pose", bokser: "boks",
    kartonger: "kartong", flasker: "flaske", skiver: "skive", porsjoner: "porsjon" };

  function tall(s) { const k = String(s).toLowerCase(); return k in TALLORD ? TALLORD[k] : parseFloat(k.replace(",", ".")); }
  function rund(q) { return Math.round(q * 100) / 100; }

  // Gjør en mengde om til enheten matvaren har i data.js. null = lar seg ikke regne om.
  function tilEnhet(id, q, fra) {
    const ing = INGREDIENSER[id], v = hent(id), til = ing.enhet;
    fra = (fra || "").toLowerCase();
    if (fra === "kilo") fra = "kg"; if (fra === "gram") fra = "g"; if (fra === "liter") fra = "l";
    if (!fra || fra === "x" || PAKKER.test(fra)) {
      // Bare et tall: «2 melk» er to kartonger, «6 egg» er seks egg, «400 kjøttdeig» er gram.
      if (PAKKER.test(fra) && til !== "boks" && til !== "pakke") return q * v.pakke;
      if (til === "stk" || til === "boks" || til === "pakke") return q;
      if (til === "g" && q >= 20) return q;
      return q * v.pakke;
    }
    if (fra === til || (fra.startsWith("st") && til === "stk") || (fra === "skiver" && til === "skive")) return q;
    if (fra === "stk" || fra === "stykk" || fra === "stykker") return til === "g" ? q * v.pakke : q * (til === "boks" || til === "pakke" ? 1 : v.pakke);
    const gram = { g: 1, hg: 100, kg: 1000 }[fra], dl = { l: 10, dl: 1, cl: 0.1, ml: 0.01, ss: 0.15, ts: 0.05 }[fra];
    if (gram) {
      if (til === "g") return q * gram;
      return v.gram ? q * gram / v.gram : null;
    }
    if (dl) {
      const volum = { dl: 1, ss: 0.15, ts: 0.05 }[til];
      if (volum) return q * dl / volum;
      return v.gram && til === "g" ? q * dl * 100 : null;
    }
    return null;
  }

  function tolk(linje) {
    let s = String(linje || "").replace(/^[\s•*–-]+/, "").replace(/\s+/g, " ").trim();
    if (!s) return null;
    let q = null, enhet = "", rest = s;
    // Et navn som er kjent slik det står, skal ikke deles («en-to-tre-deig»).
    if (!SYNONYM[rens(s)]) {
      let m = FORAN.exec(s);
      if (m && m[3].trim().length > 1) { q = tall(m[1]); enhet = m[2] || ""; rest = m[3].trim(); }
      else if ((m = BAK.exec(s))) { q = tall(m[2]); enhet = m[3] || ""; rest = m[1].trim(); }
    }
    if (!(q > 0) || q > 100000) { q = null; enhet = ""; }
    const id = finn(rest);
    if (id) {
      const ing = INGREDIENSER[id];
      let mengde = q == null ? hent(id).pakke : tilEnhet(id, q, enhet);
      if (!(mengde > 0)) mengde = hent(id).pakke;
      return { ing: id, navn: rent(id), mengde: ing.enhet === "stk" ? Math.round(mengde * 10) / 10 : rund(mengde), enhet: ing.enhet };
    }
    const e = enhet.toLowerCase();
    return { ing: null, navn: rest.replace(/^./, c => c.toUpperCase()), mengde: q == null ? 1 : q, enhet: ENTALL[e] || e || "stk" };
  }

  // Navnet uten parentesen: «Gulost (skiver)» -> «Gulost»
  const KORTNAVN = { hvitlok: "Hvitløk", polser: "Pølser" };
  function rent(id) { return KORTNAVN[id] || (INGREDIENSER[id] ? INGREDIENSER[id].navn.replace(/\s*\(.*?\)/, "") : id); }

  /* ---------- Visning av mengder ---------- */

  const FLERTALL = { skive: "skiver", pakke: "pakker", boks: "bokser", skje: "skjeer", porsjon: "porsjoner", pose: "poser", flaske: "flasker", glass: "glass", kartong: "kartonger" };
  function tallTekst(n) { return String(n).replace(".", ","); }
  function mengde(q, enhet) {
    if (enhet === "g") return q >= 1000 ? tallTekst(Math.round(q / 10) / 100) + " kg" : Math.max(1, Math.round(q)) + " g";
    if (enhet === "dl" && q >= 10) return tallTekst(Math.round(q) / 10) + " l";
    const n = q >= 20 ? Math.round(q) : q >= 1 ? Math.round(q * 10) / 10 : Math.round(q * 100) / 100;
    return tallTekst(n) + " " + (n > 1 && FLERTALL[enhet] ? FLERTALL[enhet] : enhet);
  }
  // Hvor mye det er vanlig å legge til eller trekke fra med + og −.
  function trinn(v) {
    if (v.enhet === "g") return v.mengde > 200 || v.mengde === 0 ? 100 : 50;
    if (v.enhet === "porsjon" || v.enhet === "stk" || v.enhet === "boks" || v.enhet === "pakke" || v.enhet === "skive" || v.enhet === "fedd") return 1;
    return v.mengde >= 10 ? 2 : 1;
  }

  return { for: hent, finn, sok, tolk, rent, mengde, trinn, tilEnhet, tall: tallTekst, TABELL };
})();
