/* Planen for kjemi 2 (VG3). Kompetansemålene fra Udir ligger i maal.js. */
plan("kjemi", 13, {
  sett: ["kjemi-2"],
  kort: "Elektrokjemi, likevektsberegning, Gibbs-energi, buffere, organiske mekanismer, syntese, analyse, biokjemi og materialer",
  laere: ["Balansere redoksreaksjoner og regne med spenning, strøm, ladning og masse", "Bruke massevirkningsloven, *K*ₐ, *K*ₛₚ og Gibbs-energi til å forutsi hva som skjer", "Forklare og beregne pH i svake syrer, buffere og titreringer", "Tegne og forklare organiske mekanismer med ladninger og elektronpar", "Planlegge en syntese, vurdere utbytte og renhet, og finne en struktur med MS, IR og NMR", "Forklare oppbygningen til proteiner, karbohydrater, fett og DNA, og drøfte metaller, plast og grønn kjemi"],
  ikke: [],
  uten: {},
  kap: [
    { navn: "Fagspråk og metode", om: "Begreper, risiko, usikkerhet og hvordan modeller blir til.", tegn: ["kjemi", "stoff"], ferd: { "kj2-fagsprak": "KM6222", "kj2-usikkerhet": "KM6221 KM6210", "kj2-modeller": "KM6219" } },
    { navn: "Redoks og elektrokjemi", om: "Oksidasjonstall, celler, elektrolyse, batterier og korrosjon.", tegn: ["kjemi"], ferd: { "kj2-redoks": "KM6214", "kj2-halvreaksjoner": "KM6214", "kj2-galvanisk": "KM6214", "kj2-elektrolyse": "KM6214", "kj2-batterier": "KM6214 KM6211" } },
    { navn: "Likevekt", om: "Massevirkningsloven, *Q* og *K*, og hva som er igjen til slutt.", tegn: ["kjemi"], ferd: { "kj2-massevirkning": "KM6239 KM6219", "kj2-k": "KM6239" } },
    { navn: "Entropi og Gibbs-energi", om: "Hvorfor noe skjer av seg selv.", tegn: ["kjemi"], ferd: { "kj2-entropi": "KM6215", "kj2-gibbs": "KM6215" } },
    { navn: "Syrer, baser og buffere", om: "Svake syrer, buffere i blodet og titrerkurver.", tegn: ["kjemi"], ferd: { "kj2-svaksyre": "KM6213", "kj2-buffer": "KM6213", "kj2-titrerkurver": "KM6213 KM6221" } },
    { navn: "Løselighet", om: "Løselighetsprodukt, felling, fellesion og hav som blir surere.", tegn: ["jord"], ferd: { "kj2-ksp": "KM6212", "kj2-felles": "KM6212 KM6239" } },
    { navn: "Katalyse", om: "Raskere veier i industrien og i kroppen.", tegn: ["kjemi", "celle"], ferd: { "kj2-katalyse": "KM6216", "kj2-enzymer": "KM6216" } },
    { navn: "Organiske reaksjoner og syntese", om: "Isomeri, reaksjonstyper, mekanismer, utbytte og renhet.", tegn: ["kjemi"], ferd: { "kj2-isomeri": "KM6240 KM6217", "kj2-reaksjonstyper": "KM6240", "kj2-mekanismer": "KM6240", "kj2-syntese": "KM6220", "kj2-renhet": "KM6220 KM6221" } },
    { navn: "Analyse", om: "Kromatografi, massespektrometri, IR og NMR.", tegn: ["kjemi"], ferd: { "kj2-kromatografi": "KM6218", "kj2-spektroskopi": "KM6218" } },
    { navn: "Livets molekyler", om: "Proteiner, karbohydrater, fett og DNA, og hva varme og pH gjør med dem.", tegn: ["kjemi", "celle"], ferd: { "kj2-proteiner": "KM6217", "kj2-karbohydrat": "KM6217", "kj2-dna": "KM6217 KM6219" } },
    { navn: "Metaller, plast og grønn kjemi", om: "Fra råvare til gjenbruk, og hva vi gjør med avfallet.", tegn: ["kjemi", "stoff"], ferd: { "kj2-metaller": "KM6211 KM6214", "kj2-plast": "KM6211" } },
    { navn: "Egen undersøkelse", om: "Fra spørsmål til funn du kan legge fram.", tegn: [], ferd: { "kj2-undersokelse": "KM6210 KM6221 KM6222" } }
  ]
});
