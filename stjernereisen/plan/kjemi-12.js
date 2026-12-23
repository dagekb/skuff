/* Planen for kjemi 1 (VG2). Kompetansemålene fra Udir ligger i maal.js. */
plan("kjemi", 12, {
  sett: ["kjemi-1"],
  kort: "Atomer, bindinger, mol, løsninger, energi, likevekt, syrer og baser, analyse",
  laere: ["Forklare periodesystemet med elektroner, og hvorfor stoffer har de egenskapene de har", "Regne med mol, konsentrasjon, utbytte og entalpi, og vise utregningen med riktig antall siffer", "Skrive og balansere likninger, og navngi salter, syrer og enkle organiske stoffer", "Forklare fart, likevekt, syrer og baser med partikler", "Vurdere trygghet, usikkerhet, grønn kjemi og påstander i media"],
  ikke: [["Regne med likevektskonstanten K og løselighetsproduktet", 13], ["Bufferløsninger og pH i svake syrer med Kₐ", 13], ["Redoksreaksjoner, oksidasjonstall og elektrokjemi", 13], ["Organiske reaksjoner, polymerer og analyse med MS, IR og NMR", 13]],
  uten: {},
  kap: [
    { navn: "Atomet og periodesystemet", om: "Elektroner i skall og orbitaler, trender og linjespektre.", tegn: ["kjemi", "stoff"], ferd: { "kj1-elektronkonfigurasjon": "KM6232", "kj1-trender": "KM6232", "kj1-spektre": "KM6224 KM6234" } },
    { navn: "Kjemiske bindinger", om: "Fra elektronpar til form, polaritet og egenskaper.", tegn: ["kjemi", "stoff"], ferd: { "kj1-bindinger": "KM6231 KM6234", "kj1-geometri": "KM6231 KM6234", "kj1-polaritet": "KM6231", "kj1-egenskaper": "KM6231" } },
    { navn: "Kjemispråket", om: "Navn og formler etter reglene.", tegn: ["kjemi"], ferd: { "kj1-sprak": "KM6209", "kj1-organisknavn": "KM6209 KM6231" } },
    { navn: "Stoffmengde og reaksjoner", om: "Mol, balanserte likninger, støkiometri og utbytte.", tegn: ["kjemi", "stoff"], ferd: { "kj1-mol": "KM6235", "kj1-balansering": "KM6235", "kj1-reaksjonstyper": "KM6235", "kj1-stokiometri": "KM6235", "kj1-utbytte": "KM6235 KM6226" } },
    { navn: "Trygt og nøyaktig på laben", om: "Datablad, risiko, måleusikkerhet og feilkilder.", tegn: ["stoff"], ferd: { "kj1-sikkerhet": "KM6223", "kj1-usikkerhet": "KM6238" } },
    { navn: "Løsninger", om: "Konsentrasjon, grenseverdier, løselighet og felling.", tegn: ["kjemi", "stoff"], ferd: { "kj1-konsentrasjon": "KM6236", "kj1-ppm": "KM6236", "kj1-loselighet": "KM6227", "kj1-felling": "KM6227 KM6235" } },
    { navn: "Energi i reaksjoner", om: "Eksoterm, endoterm, kalorimetri og Hess' lov.", tegn: ["kjemi"], ferd: { "kj1-entalpi": "KM6229 KM6238", "kj1-hess": "KM6229" } },
    { navn: "Fart og likevekt", om: "Kollisjoner, katalysatorer og Le Chateliers prinsipp.", tegn: ["kjemi"], ferd: { "kj1-fart": "KM6230", "kj1-likevekt": "KM6230 KM6237" } },
    { navn: "Syrer og baser", om: "Protolyse, sterke og svake syrer, pH og indikatorer.", tegn: ["kjemi", "stoff"], ferd: { "kj1-syrebase": "KM6228", "kj1-ph": "KM6228" } },
    { navn: "Kjemisk analyse", om: "Titrering, gravimetri og fotometri.", tegn: ["kjemi", "stoff"], ferd: { "kj1-titrering": "KM6233 KM6238", "kj1-gravimetri": "KM6233", "kj1-fotometri": "KM6224" } },
    { navn: "Kjemi for framtiden", om: "Grønn kjemi og kritisk blikk på kilder.", tegn: ["kjemi"], ferd: { "kj1-gronn": "KM6226 KM6223 KM6225", "kj1-kilder": "KM6225 KM6237" } }
  ]
});
