/* Valg for lag/utgaver.js.
   AKKORDER  akkorder til sanger som ikke har dem fra før: én rute per hele takt, som i sanger.js (opptakten har ingen)
   STIL      venstre hånd i utgaven «To hender», når den ikke skal følge taktarten: vals, marsj, brutt, bolge …
   DELT      sanger der hendene svarer hverandre: hvor mange oktaver venstre hånds toner flyttes opp når alt skal spilles med høyre
   FRA       hvilken utgave melodien hentes fra, når det ikke skal være den enkleste med høyre hånd
   UTEN      sanger som ikke skal ha flere utgaver */
const gjenta = (t, n = 2) => Array(n).fill(t).join(" | "), DE = "D:1.5 Em:1.5", DA = "D:1.5 A7:1.5";
module.exports = {
  AKKORDER: {
    "regnet-drypper": "C:2 G7:2 | C | C:2 G7:2 | C | C | C | C:2 G7:2 | C",
    "varme-boller": "C:1 G7:1 C:2 | C:1 G7:1 C:2 | C:2 G7:2 | C:1 G7:1 C:2",
    dovre: "Am | B:2 Bb:2 | Am | C | Am | B:2 Bb:2 | Am | C:2 Am:2",
    maaneskinn: gjenta("C | C:2 G7:2 | C:2 G7:2 | C"),
    "katten-paa-taa": "C | C | C | C:1 G7:1 C:2 | C:2 G7:2 | C:2 F:2 | C:2 G7:2 | C",
    "klokka-tikker": "C | C | C | C | C | C | G7 | C",
    "hopp-i-dammen": "C | C | C | G7 | C | C | F:1 C:1 G7:2 | C",
    "bjornen-gaar": "C | G7:2 C:2 | F:1 C:1 G7:1 C:1 | C | C | F:2 C:2 | G7 | C",
    "natta-bjorn": gjenta("C | G7:2 C:1 | G7 | C"),
    "summ-summ": "C:1 G7:1 | C | G7 | C | C | G7 | C | G7 | C:1 G7:1 | C | G7 | C",
    hermegaasa: "C | C | C:1 G7:1 C:2 | C:1 G7:1 C:2 | C | C | G7:2 C:1 G7:1 | C",
    "geita-paa-fjellet": "G | G | D7 | G | G | G | D7 | G",
    "bjornen-danser": "C | C | G7 | C | C | C | G7 | C",
    stavspillfesten: "C | C | G | C | C | C | C:2 G:2 | C",
    trollhagen: "F# | F# | F# | F# | F# | F#:2 C#sus4:2 | F#:3 C#sus4:1 | F#",
    largo: "C | C | Dm:2 C:2 | G7 | C | C | G7 | C",
    "old-macdonald": "G | C:2 G:2 | G:2 D7:2 | G | G | C:2 G:2 | G:2 D7:2 | G | G | G | G | G | G | C:2 G:2 | G:2 D7:2 | G",
    "ro-baaten": "C | C | C | C | C | C | G7 | C",
    kjerringa: "C | C | C | C | C | G7:2 C:1 | C | G7:2 C:1 | C:2 G7:1 | C",
    bakeren: "C | Dm:1.5 G7:1.5 | G7 | C | C | F | G7 | C",
    "bae-lam": "F | F | C7 | F | F | F | C7 | F | Bb | F | C7 | F | Bb | F | C7 | F",
    sakura: "Am | Am | Am | Am:2 F:2 | Am | Am:2 Esus4:2 | Am | Am:2 F:2 | Am | Am:2 Esus4:2 | Am | Am | Am:2 F:2 | Am",
    paal: "G | C:2 G:2 | D7:2 G:2 | D7:2 G:2 | G | D7 | G | D7 | G | C:2 G:2 | D7:2 G:2 | D7:2 G:2",
    hurra: "F | C7 | F | C7:1 F:2 | F | C7 | F | C7:1 F:2 | Bb | F | C7 | F | Bb | F | C7 | C7:1 F:2",
    yankee: "G | G:1 D7:1 | G | G:1 D7:1 | G | C | D7 | G | C | C:1 G:1 | G | G | C | C | D7 | G",
    arirang: "F | F | F:3 Dm:1.5 | C | F | Dm | F | F | F | F:3 C:1.5 | F:3 Dm:1.5 | C | F | Dm | F | F",
    "ormurin-langi": "G | G | G | G | G | D | G | G:1 D:1 | D | G | G:1 D:1 | D | D | Em | D7 | G",
    "mo-li-hua": "D | G | D | D | D | G | D | D | D | D | G | D | D | D | D | D | D | A | D | D | A | Bm | A | G | A | G | A | G | A | G | D",
    "sumer-is-icumen": `${DE} | ${DA} | ${DE} | D | ${DE} | ${DE} | ${DE} | D | ${DE} | D | ${DE} | ${DE} | ${DA} | D | ${DE} | ${DA} | ${DA} | D | ${DE} | ${DE} | ${DE} | ${DE} | ${DA} | D`,
    "danny-boy": "C | F | C | G7 | C | F | C:2 G7:2 | C | C | C:2 Am:2 | F:2 C:2 | G7 | C:2 F:2 | C:2 Am:2 | C:2 G7:2 | C",
    garryowen: "C:1.5 G:1.5 | G | C:1.5 G:1.5 | D7 | C:1.5 G:1.5 | G | D7:1.5 G:1.5 | D7 | G | G | C | C | G | C:1.5 G:1.5 | D7:1.5 G:1.5 | D7:1.5 G:1.5",
    "st-patrick": "G | G | D:1.5 G:1.5 | C | G | G | D:1.5 G:1.5 | D7:1.5 G:1.5 | D7:1.5 G:1.5 | D:1.5 Em:1.5 | D:1.5 G:1.5 | D:1.5 Em:1.5 | D7:1.5 G:1.5 | D:1.5 Em:1.5 | D:1.5 G:1.5 | D:1.5 C:1.5 | G | G | D:1.5 G:1.5 | D7:1.5 G:1.5",
    svalestjert: "Em | Em | D | D | Em | Em | D | Em | Bm:1.5 Em:1.5 | Em | Bm:1.5 Em:1.5 | Em:1.5 D:1.5 | Bm:1.5 Em:1.5 | Em | A7:1.5 D:1.5 | Em",
    arkansas: "D:1 G:1 | D | A7:1 D:1 | D:1 G:1 | D:1 G:1 | D | D:1 G:1 | A7:1 D:1 | D:1 A7:1 | D:1 A7:1 | D:1 A7:1 | D:1 A7:1 | D:1 A7:1 | D:1 A7:1 | D:1 G:1 | A7:1 D:1",
    "haste-bryllup": "D | A7:1.5 D:1.5 | D | A7 | D | A7:1.5 D:1.5 | D | D | D | G | D | A7 | D | A7:1.5 D:1.5 | D | D",
    sjomannshornpipe: "G | G | D7 | D7 | G | C:1 D7:1 | D7 | G | G | C | A7 | D7 | C | C:1 D7:1 | D7 | G",
    "djevelens-drom": "A | A | Bm | Bm:1 E7:1 | A | A | Bm:1 A:1 | A | A | A | Bm | Bm:1 E7:1 | A | A | Bm:1 A:1 | A",
    "fiskerens-hornpipe": "F:1 Bb:1 | F:1 Bb:1 | F:1 C7:1 | F:1 C7:1 | F:1 Bb:1 | F:1 Bb:1 | F:1 C7:1 | F | C7 | F | C7 | C7 | Bb | F | Bb:1 C7:1 | F",
    "fart-paa-plogen": "A | A | D:1 A:1 | E7 | A | A | D:1 A:1 | E7:1 A:1 | A | A:1 D:1 | D:1 A:1 | E7 | A | A | D:1 A:1 | E7:1 A:1"
  },
  STIL: {},
  DELT: { hermegaasa: 1, trollhagen: 1 },
  FRA: { dovre: "dovre" },
  UTEN: []
};
