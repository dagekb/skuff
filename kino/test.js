// Prøver reglene for hva som er med, uten nett: node kino/test.js
"use strict";
const lik = require("assert").strictEqual, H = require("./hent.js");
lik(H.filmalder("A"), 0); lik(H.filmalder("6 år"), 6); lik(H.filmalder("12"), 12); lik(H.filmalder(null), null);
lik(H.barnefilm("Animasjon, Barnefilm", null), true); lik(H.barnefilm("", "Barn / Familie"), true);
lik(H.barnefilm("Biografi, Drama", null), false); lik(H.barnefilm("Dokumentar, Norsk", "Ungdom / Voksen"), false);
lik(H.lengde("76"), "1t 16min"); lik(H.lengde("1t 17min"), "1t 17min"); lik(H.lengde(null), null);
lik(H.scenealder("Framsyningslengde: 1 time 15 minutt (ingen pause). Passar for barn frå 5 år. Urpremiere"), 5);
lik(H.scenealder("Familieframsyninga passar for alle frå 3 år og oppover."), 3);
lik(H.scenealder("Speletid: Om lag 75 minutt Alder: Tilrådd for barn og vaksne frå 8 til 100 år"), 8);
lik(H.scenealder("Musikk frå 50-talet og heilt fram til i dag. Passar for alle!"), null);
lik(H.scenealder("Anbefalt alder: 4 år"), 4);
lik(H.forFamilien("En stemningsfull ballettopplevelse for hele familien."), true); lik(H.forFamilien("Eit humorshow om naboen din"), false);
lik(H.navn("Riksteateret: Kakejazz").arrangor, "Riksteatret"); lik(H.navn("Teater Vestland: Bukkane Bruse på Badeland").tittel, "Bukkane Bruse på Badeland");
lik(H.nokkel("Bukkane Bruse på Badeland"), H.nokkel("Bukkane Bruse på badeland"));
lik(H.scenealder("Aldersgrense: 18 år"), 18); lik(H.scenealder("Aldersgrense 15 år."), 15);
lik(H.paaScenen("teaterframsyning", "Riksteatret: 1984 dub"), true); lik(H.paaScenen("SUP", "Bare VisVas"), true); lik(H.paaScenen("rev", "Florarevyen 2027"), true); lik(H.paaScenen("Da", "Grand Kyiv Ballett"), true);
lik(H.paaScenen("Dan", "Matinédans med Nye Album"), false); lik(H.paaScenen("konsert", "Royal Jam"), false); lik(H.paaScenen("foredrag", "Kosmiske mysterier"), false);
lik(H.forBarn(8, "For heile familien"), true); lik(H.forBarn(null, "Humorgalla"), false); lik(H.forBarn(15, "Et drama"), false);
const v = (sted, tid, billett = null) => ({ sted, tid, sal: null, billett });
const s = H.samle({
  teater: { ting: [{ slag: "scene", tittel: "Bukkane på tur", alder: 3, lenker: { teater: "t" }, visninger: [v("forde", "2027-03-19 18:00"), v("floro", "2027-04-23 18:00")] }] },
  floro: { ting: [{ slag: "scene", tittel: "Bukkane På Tur", alder: null, lenker: { floro: "f" }, visninger: [v("floro", "2027-04-23 18:00", "https://b")] }] },
});
lik(s.length, 1); lik(s[0].visninger.length, 2); lik(s[0].visninger[1].billett, "https://b"); lik(s[0].lenker.floro, "f"); lik(s[0].alder, 3);
const sc = tittel => ({ slag: "scene", tittel, lenker: {}, visninger: [] });
lik(H.samle({ forde: { ting: [sc("Rusalka – ein eventyropera")] }, floro: { ting: [sc("Rusalka")] } }).length, 1);
const f = (tittel, trailer) => H.samle({ forde: { ting: [{ slag: "film", tittel, trailer, lenker: {}, visninger: [] }] } })[0];
lik(f("The Angry Birds Movie 3", null).trailerEngelsk, true); lik(f("The Angry Birds Movie 3", "norsk123").trailer, "norsk123"); lik(f("The Angry Birds Movie 3", "norsk123").trailerEngelsk, undefined); lik(f("Ukjent", null).trailer, null);
console.log("Alt i orden.");
