bok("matte-1t", { navn: "Matte 1T", under: "Teoretisk matematikk for VG1", fag: ["matte"], trinn: 11, kurs: "1T", sett: ["matte-1T"],
  om: "Matte 1T bygger verktøykassa du trenger til R- og S-matematikken: algebra, funksjoner, derivasjon og trigonometri.",
  ord: { eksponent: "Tallet oppe til høyre i en potens. Det sier hvor mange ganger grunntallet er faktor.", grunntall: "Tallet som ganges med seg selv i en potens." } }, () => [
  { navn: "Tall, potenser og røtter", laer: ["Regne med potenser, også når eksponenten er negativ eller en brøk", "Skrive store og små tall på standardform", "Forenkle rotuttrykk uten kalkulator"], inn: ["Et virus er omtrent $0,0000001$ meter bredt. Avstanden til sola er omtrent $150\\,000\\,000\\,000$ meter. Slike tall er vonde å lese og lette å skrive feil. Potenser løser begge problemene, og de samme reglene bærer hele algebraen i resten av boka."],
    del: [
      { navn: "Potenser", ferd: ["m11-potenser"], inn: [
        "En **potens** er en kort måte å skrive gjentatt multiplikasjon på. I $2^5$ er 2 **grunntallet** og 5 **eksponenten**:\n\n$$2^5=2\\cdot 2\\cdot 2\\cdot 2\\cdot 2=32$$",
        "### Hvorfor vi legger sammen eksponentene\nSe på $2^3\\cdot 2^4$. Skriver vi det helt ut, står det først tre toere og så fire toere. Det er sju toere til sammen, altså $2^7$. Ingenting av dette avhenger av at grunntallet er 2, så det samme gjelder for alle tall:",
        { regel: "$$a^m\\cdot a^n=a^{m+n}\\qquad\\frac{a^m}{a^n}=a^{m-n}\\qquad(a^m)^n=a^{m\\cdot n}$$\n\nReglene gjelder bare når grunntallet er **det samme**.", navn: "Potensreglene" },
        { eks: "Skriv $\\frac{x^5\\cdot x^2}{x^4}$ så enkelt som mulig.", los: ["Telleren først: vi legger sammen eksponentene, $x^5\\cdot x^2=x^{5+2}=x^7$.", "Så trekker vi fra eksponenten i nevneren: $\\frac{x^7}{x^4}=x^{7-4}=x^3$."] },
        { feil: "$2^3\\cdot 5^2=10^5$", rett: "Her er grunntallene ulike, så ingen av reglene gjelder. Regn hver potens for seg: $2^3\\cdot 5^2=8\\cdot 25=200$." },
        { tenk: "Hva må $a^0$ være for at regelen $\\frac{a^m}{a^n}=a^{m-n}$ skal gjelde også når $m=n$?", svar: "$a^0=1$, fordi $\\frac{a^m}{a^m}=1$ og regelen gir $a^{m-m}=a^0$." },
        { f: F.graf({ x: [-3, 4], y: [-1, 9], f: [{ f: x => 2 ** x, navn: "f(x) = 2ˣ" }] }), t: "Grafen til $f(x)=2^x$. Verdien dobles hver gang $x$ øker med 1, også der $x$ er negativ." },
        { visste: "Legger du ett riskorn på den første ruta på et sjakkbrett, to på den neste og dobler hele veien, trenger du $2^{64}-1$ korn. Det er mer ris enn verden dyrker på flere hundre år." }
      ] },
      { navn: "Tall på standardform", ferd: ["m11-standardform"], inn: ["Et tall på **standardform** er skrevet som $a\\cdot 10^n$, der $a$ er minst 1 og mindre enn 10, og $n$ er et helt tall.", { tab: [["Hva", "Vanlig skrivemåte", "Standardform"], ["Lysfarten i m/s", "300 000 000", "$3\\cdot 10^8$"], ["Bredden på et virus i m", "0,0000001", "$1\\cdot 10^{-7}$"]], t: "Store og små tall på standardform" }] },
      { navn: "Røtter", ferd: ["m11-rotter"], inn: ["Kvadratroten av $a$ er det ikke-negative tallet som gir $a$ når det ganges med seg selv."] }
    ], sam: ["Når grunntallet er det samme, legger vi sammen eksponentene ved multiplikasjon og trekker fra ved divisjon.", "$a^0=1$ og $a^{-n}=\\frac{1}{a^n}$ for alle $a\\neq 0$."] }
]);
