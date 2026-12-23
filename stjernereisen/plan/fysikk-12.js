/* Læreplanen for fysikk 1 (VG2). Kompetansemålene står i plan/maal.js (sett "fysikk-1") */
plan("fysikk", 12, {
  sett: ["fysikk-1"],
  kort: "Bevegelse, krefter, energi, strøm, varme og stråling, atomer og stjerner, med modeller, forsøk og små program",
  laere: [
    "Lese og regne med strekning, fart og akselerasjon, også ut fra grafer",
    "Bruke Newtons lover på dytt, drag, friksjon og skråplan",
    "Bruke at energi og bevegelsesmengde er bevart",
    "Regne på bevegelse med små tidssteg i Python, også med luftmotstand",
    "Regne på strøm, spenning og effekt i serie- og parallellkoplinger",
    "Regne på varme, stråling og strålingsbalansen til jorda",
    "Forklare atommodeller, spektre, fusjon og hvor grunnstoffene kommer fra",
    "Planlegge forsøk, vurdere usikkerhet og sjekke påstander om energi og klima"
  ],
  ikke: [
    ["Kast på skrå og bevegelse i to retninger", 13],
    ["Sirkelbevegelse og gravitasjon mellom kloder", 13],
    ["Elektriske og magnetiske felt, og induksjon", 13],
    ["Fotoelektrisk effekt og relativitetsteori", 13]
  ],
  uten: {},
  kap: [
    { navn: "Fysikerens verktøy", om: "Måle, regne med usikkerhet, planlegge forsøk og lage modeller", tegn: ["fysikk"], ferd: {
      "fy1-maaling": "KM5137",
      "fy1-forsok": "KM5137",
      "fy1-modeller": "KM5136"
    } },
    { navn: "Rettlinjet bevegelse", om: "Strekning, fart og akselerasjon, i grafer og med formler", tegn: ["fysikk"], ferd: {
      "fy1-posisjon": "KM5114",
      "fy1-fart": "KM5114",
      "fy1-akselerasjon": "KM5114",
      "fy1-likninger": "KM5114",
      "fy1-fall": "KM5114"
    } },
    { navn: "Krefter", om: "Newtons lover, friksjon og skråplan", tegn: ["fysikk"], ferd: {
      "fy1-newton": "KM5134",
      "fy1-krefter": "KM5134",
      "fy1-friksjon": "KM5134",
      "fy1-skraplan": "KM5134"
    } },
    { navn: "Energi og bevegelsesmengde", om: "Arbeid, energi, støt og det som er bevart", tegn: ["fysikk"], ferd: {
      "fy1-arbeid": "KM5134",
      "fy1-energi": "KM5132 KM5134",
      "fy1-bevegelsesmengde": "KM5132",
      "fy1-stot": "KM5132"
    } },
    { navn: "Numeriske metoder", om: "La programmet regne steg for steg når kreftene endrer seg", tegn: ["fysikk"], ferd: {
      "fy1-numerisk": "KM5133",
      "fy1-luftmotstand": "KM5133 KM5134 KM5136"
    } },
    { navn: "Energioverganger", om: "Virkningsgrad, energikvalitet og hva som skjer med energien", tegn: ["fysikk"], ferd: {
      "fy1-virkningsgrad": "KM5131",
      "fy1-energikvalitet": "KM5131 KM5135"
    } },
    { navn: "Elektriske kretser", om: "Ladning, spenning, strøm, resistans og effekt", tegn: ["bolger"], ferd: {
      "fy1-ladning": "KM5126",
      "fy1-kretser": "KM5126",
      "fy1-effekt": "KM5126"
    } },
    { navn: "Temperatur og varme", om: "Hva temperatur er, og hva varme gjør med stoffer", tegn: ["fysikk", "stoff"], ferd: {
      "fy1-temperatur": "KM5125",
      "fy1-varme": "KM5125"
    } },
    { navn: "Stråling og jorda", om: "Stråling fra varme ting, og balansen som bestemmer klimaet", tegn: ["fysikk", "bolger", "jord"], ferd: {
      "fy1-straling": "KM5130",
      "fy1-overflate": "KM5130 KM5137",
      "fy1-jordbalanse": "KM5129 KM5136",
      "fy1-drivhus": "KM5129",
      "fy1-argument": "KM5135"
    } },
    { navn: "Atomer og stjerner", om: "Atommodeller, spektre, fusjon og hvor grunnstoffene kommer fra", tegn: ["bolger", "kjemi", "rom", "stoff"], ferd: {
      "fy1-atommodeller": "KM5128 KM5136",
      "fy1-spektre": "KM5128",
      "fy1-fusjon": "KM5127",
      "fy1-stjerner": "KM5127 KM5130"
    } }
  ]
});
