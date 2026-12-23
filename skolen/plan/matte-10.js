// Matte, 10. trinn: hva som skal læres, og hvilke kompetansemål hver ferdighet øver på
plan("matte", 10, {
  sett: ["matte-10"],
  kort: "Algebra med bevis, likningssett, funksjoner av fire slag, vekstfaktor, lån og sparing, modeller og Python. Samtidig øver du til eksamen med oppgaver fra hele ungdomstrinnet.",
  laere: [
    "Gange ut, faktorisere og forenkle brøkuttrykk, og vise at noe **alltid** stemmer",
    "Kvadratsetningene, både som areal og med bokstaver, og hvordan de gjør $19\\cdot 21$ lett i hodet",
    "Løse likningssett med graf, innsetting og addisjon, og lage dem fra en virkelig situasjon",
    "Kjenne igjen lineære funksjoner, andregradsfunksjoner, brøkfunksjoner og eksponentialfunksjoner fra graf, tabell og uttrykk",
    "Finne stigningstallet fra en graf, en tabell, to punkter eller en tekst, og forklare hva det betyr",
    "Bruke vekstfaktor når noe øker eller minker med like mange prosent hver gang",
    "Regne ut hva lån, avbetaling og kredittkort virkelig koster, og hva sparing gir",
    "Lage budsjett i regneark, regne på lønn og skatt, og undersøke et økonomisk spørsmål selv",
    "Lage en modell av noe fra virkeligheten, og vurdere hvor lenge den gjelder",
    "Lese Python-kode, forklare hva den gjør, finne feil og bruke den til å utforske tall",
    "Løse sammensatte oppgaver med og uten hjelpemidler, slik du må til eksamen"
  ],
  ikke: [
    ["Logaritmer og eksponentiallikninger som løses ved regning", 11],
    ["Rasjonale uttrykk og polynomdivisjon i full bredde", 11],
    ["Trigonometri: sinus, cosinus og tangens", 11],
    ["Momentan vekstfart og derivasjon", 11],
    ["Grenseverdier", 12],
    ["Vektorer", 12],
    ["Integrasjon", 13]
  ],
  kap: [
    { navn: "Regneregler og bevis", om: "Regn med bokstaver, og vis at noe gjelder for alle tall.", ferd: {
      "m10-regneregler": "KM13328",
      "m10-kvadratsetninger": "KM13318 KM13328",
      "m10-hoderegning": "KM13318",
      "m10-bevis": "KM13328",
      "m10-rasjonale": "KM13328 KM13318"
    } },
    { navn: "Likningssett", om: "To ukjente og to likninger, fra graf til virkelige situasjoner.", ferd: {
      "m10-sett-graf": "KM13324",
      "m10-sett-regn": "KM13324",
      "m10-sett-tekst": "KM13324 KM13323"
    } },
    { navn: "Funksjoner", om: "Fire typer funksjoner: kjenn dem igjen, sammenlikn dem og bruk dem.", ferd: {
      "m10-stigning": "KM13320",
      "m10-lineare": "KM13320 KM13319",
      "m10-andregradsfunksjoner": "KM13319",
      "m10-nullpunkter": "KM13319 KM13328",
      "m10-andregradsformelen": "",
      "m10-brokfunksjoner": "KM13319",
      "m10-funksjonstyper": "KM13319",
      "m10-egenskaper": "KM13319"
    } },
    { navn: "Prosent og vekst", om: "Når noe endrer seg med like mange prosent hver gang.", ferd: {
      "m10-prosentvekst": "KM13322",
      "m10-eksponentiell": "KM13322 KM13319"
    } },
    { navn: "Personlig økonomi", om: "Handle, spare, låne og planlegge, og se hva valgene koster.", ferd: {
      "m10-handel": "KM13321",
      "m10-okonomi": "KM13321 KM13325",
      "m10-sparing": "KM13321 KM13322",
      "m10-kreditt": "KM13321",
      "m10-budsjett": "KM13325 KM13321"
    } },
    { navn: "Modeller", om: "Beskriv virkeligheten med matematikk, og vurder om svaret holder.", ferd: {
      "m10-overslag": "KM13323",
      "m10-modeller": "KM13323"
    } },
    { navn: "Programmering i Python", om: "Les kode, finn feil, og la datamaskinen lete etter mønstre.", ferd: {
      "m10-kode": "KM13327 KM13326",
      "m10-python": "KM13327",
      "m10-utforsk": "KM13326 KM13328"
    } },
    { navn: "Geometri og sjanse", om: "Dette bygger på 8. og 9. trinn, og er godt å kunne til eksamen.", ferd: {
      "m10-pytagoras-rom": "",
      "m10-forhold": "",
      "m10-koordinat": "",
      "m10-steder": "",
      "m10-sannsynlighet": ""
    } },
    { navn: "Klar for eksamen", om: "Blandede oppgaver fra hele ungdomstrinnet, korte og lange.", ferd: {
      "m10-eks-uten": "KM13328 KM13318",
      "m10-problem": "KM13323 KM13324",
      "m10-eksamen": "KM13323"
    } }
  ]
});
