/* Kunst og håndverk 2. trinn. Målene er etter 2. trinn og deles med 1. trinn. Å tegne og bygge hvordan noe kan bli (KM13523) ligger bare her. */
plan("kunst", 2, {
  sett: ["kunst-2"], mot: "kunst-2",
  kort: "Fargesirkel, mønster, foto, vev, søm, sag, hus og ideer til framtiden",
  laere: [
    "Bruke fargesirkelen, gjøre farger lysere og mørkere, og lage kontrast",
    "Lage rytme og mønster med to regler",
    "Tegne dyr og folk av enkle former, og male i lag",
    "Ta bilder fra ulike steder, og lage en liten film av bilder",
    "Forme en leirfigur som henger sammen, veve, sy forsting og sy i en knapp",
    "Måle, merke og sage trygt sammen med en voksen",
    "Teste materialer, bruke rester og sortere det som er igjen",
    "Fortelle hvorfor lavvo, gamme og stabbur er laget som de er, og bygge noe som står",
    "Tegne og bygge modeller av hvordan noe kan bli i framtiden",
    "Se fortellingen i norske bilder, bygge videre på andres ideer og lage utstilling"
  ],
  ikke: [
    ["Spikke med kniv", 3],
    ["Hekle, tove og sy attersting og kastesting", 3],
    ["Tegne ting mindre når de er langt borte", 3],
    ["Bore, og sage alle delene til en ting selv", 4],
    ["Tegne skygge, så tingene ser runde ut", 5]
  ],
  uten: {},
  kap: [
    { navn: "Farger og mønster", om: "Fargesirkelen, lyst og mørkt, og mønster med to regler.", tegn: ["kunst", "handverk"], ferd: { "kh2-fargesirkel": "KM13518", "kh2-lysmork": "KM13518", "kh2-rytme": "KM13518" } },
    { navn: "Tegne og male", om: "Dyr og folk av former, og malerier i lag.", tegn: ["kunst", "handverk"], ferd: { "kh2-tegneform": "KM13519", "kh2-male": "KM13519 KM13518" } },
    { navn: "Foto og film", om: "Nært, langt borte og nedenfra. Og bilder som blir til film.", tegn: ["kunst", "handverk", "design", "kunstverk"], ferd: { "kh2-foto": "KM13519", "kh2-fotofilm": "KM13522" } },
    { navn: "Leire, vev og tråd", om: "En figur av leire, en vev og en knapp.", tegn: ["kunst", "handverk"], ferd: { "kh2-leire": "KM13515", "kh2-veve": "KM13515", "kh2-sy": "KM13515" } },
    { navn: "Tre og materialer", om: "Sag, test og ta vare på restene.", tegn: ["kunst", "handverk", "design"], ferd: { "kh2-sage": "KM13515", "kh2-egenskaper": "KM13516", "kh2-miljo": "KM13515" } },
    { navn: "Hus og framtid", om: "Gamme, lavvo og stabbur. Og hus ingen har sett ennå.", tegn: ["kunst", "handverk", "design"], ferd: { "kh2-gamme": "KM13520", "kh2-bygge": "KM13520", "kh2-framtid": "KM13523", "kh2-modell": "KM13523 KM13520" } },
    { navn: "Kunst og utstilling", om: "Norske bilder, andres ideer og din egen utstilling.", tegn: ["kunst", "design", "kunstverk"], ferd: { "kh2-kunstverk": "KM13522 KM13517", "kh2-ideer": "KM13517", "kh2-utstilling": "KM13521" } }
  ]
});
