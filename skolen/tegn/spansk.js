/* ============================================================
   Spansk: verb, tall, klokka, gloser og uttaleøving
   Alt ligger i F.es. Planen må ha tegn: ["spansk"] på kapitlene som bruker det.

   F.es.verb("hablar", "yo", "presente")       -> "hablo". Personene: yo tu el nosotros vosotros ellos (også 0–5). Refleksive: verb("llamarse", "yo") -> "me llamo"
     tider: presente indefinido imperfecto perfecto pluscuamperfecto futuro condicional subjuntivo subjimperfecto, og imperativo (bare tu, el (= usted), nosotros, vosotros, ellos (= ustedes))
     Et verb som ikke står i VERB, gir feil: legg det til der, så er bøyningen kontrollert (node skolen/tegn/spansk-test.js).
   F.es.gerundio("leer") -> "leyendo"          F.es.participio("ver") -> "visto"          F.es.betyr("hablar") -> "snakke"
   F.es.PRON[i] / F.es.HVEM[i]                 "él, ella, usted" / "han, hun"
   F.es.skjema("tener", "presente", { skjul: [2] })   bøyningen som tabell. { nb: false } uten norsk
   F.es.tall(21) -> "veintiuno"   F.es.tall(21, "m") -> "veintiún" (foran et ord i hankjønn)   F.es.tall(21, "f") -> "veintiuna"
   F.es.klokka(7, 45) -> "Son las ocho menos cuarto"
   F.es.flertall("la canción") -> "las canciones"      F.es.artikkel("el agua") -> "f" / "m"

   GLOSER. En liste med ord: [spansk, norsk, "Setning med [ordet] i klammer.", "Setningen på norsk.", emoji]. De to siste kan mangle.
     Flere riktige skilles med |, den vanligste først: ["el ordenador|la computadora", "datamaskin|pc", "Mi [ordenador] es nuevo.", "Datamaskinen min er ny."]
     const G = [ … minst 20 ord … ];
     oppgave: (n, r) => F.es.gloser(G, n, r)   lager oppgaver på de fem gradene (velge, pare, lytte, skrive, fylle inn, bygge setninger)
     rask: (r, n) => F.es.raskGlose(G, r, n)   til hurtigtreningen
     F.es.glosebord(G, 0, 8)                   ordene 0 til 8 som tabell, til forklaringen og boka
   Ordene man bommer på, kommer oftere igjen (GLOSEVEKT i js/app.js).

   BØYNING. F.es.boying(["hablar", "comer"], "presente", n, r)  -> en oppgave: velge, pare, finne personen, skrive

   Oppgavetypen snakk: høre, si høyt, ta opp seg selv og sammenlikne. Den teller når man har krysset av for det man skal høre etter.
     { type: "snakk", sp: "Hør, og si det høyt.", svar: "Me llamo Ana.", betyr: "Jeg heter Ana.", sjekk: ["Dobbel l høres ut som j"], losning: "…" }
     skjul: true    viser ikke teksten før man trykker «Vis et eksempel» (når man skal si noe eget)
   Ferdigheter som bare har snakk, må ha uprovd: true.
   ============================================================ */
(() => {
const PERS = ["yo", "tu", "el", "nosotros", "vosotros", "ellos"], ALIAS = { "tú": 1, "él": 2, ella: 2, usted: 2, nosotras: 3, vosotras: 4, ellas: 5, ustedes: 5 };
const PRON = ["yo", "tú", "él, ella, usted", "nosotros, nosotras", "vosotros, vosotras", "ellos, ellas, ustedes"], HVEM = ["jeg", "du", "han, hun", "vi", "dere", "de"], REFL = ["me", "te", "se", "nos", "os", "se"];
const pnr = p => typeof p === "number" ? p : PERS.includes(p) ? PERS.indexOf(p) : ALIAS[p] !== undefined ? ALIAS[p] : (() => { throw new Error("Ukjent person: " + p); })();
const TIDNAVN = { presente: "presente (nåtid)", indefinido: "indefinido (fortid, ferdig handling)", imperfecto: "imperfecto (fortid, slik det var)", perfecto: "perfecto (har gjort)", pluscuamperfecto: "pluscuamperfecto (hadde gjort)", futuro: "futuro (framtid)", condicional: "condicional (ville gjort)", subjuntivo: "subjuntivo (ønske, tvil og følelser)", subjimperfecto: "imperfecto de subjuntivo (det man tenker seg)", imperativo: "imperativo (oppfordring)" };

/* ---------- Verbene ----------  infinitiv: "betydning/merker". Merkene: ie ue i u>ue (vokalen som skifter), zco, go, y (construir), acc (enviar -> envío). Resten står i UREG */
const VERB = {
  // til VG1 og VG2
  acabar: "bli ferdig, slutte", tratar: "handle om, behandle", intentar: "forsøke", lograr: "klare, oppnå", faltar: "mangle", importar: "bety noe, være viktig", molestar: "plage, forstyrre", aconsejar: "råde", dudar: "tvile", temer: "frykte", negar: "nekte/ie", exigir: "kreve", obligar: "tvinge", animar: "oppmuntre", rechazar: "avvise", defender: "forsvare/ie", criticar: "kritisere", protestar: "protestere", manifestar: "gi uttrykk for/ie", ocupar: "okkupere, oppta", desarrollar: "utvikle", investigar: "undersøke, forske på", analizar: "analysere", comprobar: "sjekke/ue", demostrar: "bevise, vise/ue", adaptar: "tilpasse", superar: "overvinne", aprovechar: "utnytte", gastar: "bruke (penger)", apagar: "slå av, slukke", perdonar: "tilgi", lamentar: "beklage",
  soler: "pleie/ue", establecer: "opprette/zco", pertenecer: "tilhøre/zco", reconocer: "kjenne igjen, innrømme/zco", aparecer: "dukke opp/zco", valer: "være verdt", suponer: "anta", proponer: "foreslå", obtener: "få, oppnå", convertir: "gjøre om/ie", invertir: "investere/ie", advertir: "advare/ie", surgir: "oppstå", huir: "flykte/y", intervenir: "gripe inn", aprobar: "bestå, vedta/ue", suspender: "stryke, utsette", quejar: "klage", mudar: "flytte", aceptar: "godta", admitir: "innrømme, slippe inn",
  // -ar
  hablar: "snakke", estudiar: "studere, lære", trabajar: "arbeide", escuchar: "høre på", cantar: "synge", bailar: "danse", comprar: "kjøpe", llevar: "ha på seg, ta med", tomar: "ta, drikke", desayunar: "spise frokost", cenar: "spise middag", cocinar: "lage mat", limpiar: "vaske, gjøre rent", ayudar: "hjelpe", viajar: "reise", nadar: "svømme", jugar: "spille, leke/u>ue", tocar: "spille (instrument), ta på", practicar: "øve, drive med", buscar: "lete etter", sacar: "ta ut, få (karakter)", explicar: "forklare", llegar: "komme fram", pagar: "betale", navegar: "surfe, seile", visitar: "besøke", mirar: "se på", preguntar: "spørre", contestar: "svare", necesitar: "trenge", usar: "bruke", pasar: "tilbringe, skje", esperar: "vente, håpe", terminar: "avslutte", dibujar: "tegne", pintar: "male", caminar: "gå", entrar: "gå inn", dejar: "la, låne bort", ganar: "vinne, tjene", olvidar: "glemme", celebrar: "feire", invitar: "invitere", regalar: "gi i gave", llorar: "gråte", gritar: "rope", saltar: "hoppe", montar: "ri, sykle", descansar: "hvile", quedar: "avtale å møtes", enseñar: "vise, undervise", cambiar: "bytte, endre", chatear: "chatte", reciclar: "resirkulere", ahorrar: "spare", cortar: "skjære, klippe", gustar: "like", encantar: "elske, like veldig godt", lavar: "vaske", levantar: "løfte", duchar: "dusje", peinar: "gre", bañar: "bade", quitar: "ta av", llamar: "ringe, kalle", preparar: "forberede, lage", alquilar: "leie", aparcar: "parkere", mandar: "sende", charlar: "prate", subir: "gå opp, laste opp", bajar: "gå ned, laste ned", girar: "svinge", cruzar: "krysse", reservar: "reservere", besar: "kysse", abrazar: "klemme", organizar: "organisere", utilizar: "bruke", empezar: "begynne/ie", comenzar: "begynne/ie", pensar: "tenke/ie", cerrar: "lukke/ie", despertar: "vekke/ie", sentar: "sette/ie", recomendar: "anbefale/ie", calentar: "varme opp/ie", nevar: "snø/ie", merendar: "spise mellommåltid/ie", fregar: "vaske opp/ie", encontrar: "finne/ue", contar: "fortelle, telle/ue", costar: "koste/ue", recordar: "huske/ue", almorzar: "spise lunsj/ue", acostar: "legge/ue", probar: "prøve, smake/ue", soñar: "drømme/ue", mostrar: "vise/ue", volar: "fly/ue", colgar: "henge/ue", enviar: "sende/acc", esquiar: "gå på ski/acc", continuar: "fortsette/acc", estar: "være (sted, tilstand)", dar: "gi", andar: "gå", participar: "delta", luchar: "kjempe", votar: "stemme", respetar: "respektere", mejorar: "forbedre", aumentar: "øke", causar: "forårsake", opinar: "mene", emigrar: "utvandre", apoyar: "støtte", evitar: "unngå", contaminar: "forurense", desear: "ønske", durar: "vare", nombrar: "nevne", comparar: "sammenlikne", publicar: "publisere", grabar: "ta opp", actuar: "opptre/acc", disfrutar: "nyte", relajar: "slappe av", casar: "gifte", enamorar: "forelske", maquillar: "sminke", afeitar: "barbere", secar: "tørke", preocupar: "bekymre", cansar: "gjøre sliten", enfadar: "gjøre sint", alegrar: "glede",
  // -er
  comer: "spise", beber: "drikke", leer: "lese", aprender: "lære seg", correr: "løpe", vender: "selge", comprender: "forstå", responder: "svare", deber: "burde, skylde", creer: "tro", romper: "ødelegge", querer: "ville, være glad i/ie", entender: "forstå/ie", perder: "miste, tape/ie", encender: "tenne, slå på/ie", poder: "kunne/ue", volver: "komme tilbake/ue", mover: "flytte/ue", doler: "gjøre vondt/ue", devolver: "levere tilbake/ue", llover: "regne/ue", resolver: "løse/ue", tener: "ha", hacer: "gjøre, lage", poner: "sette, legge", traer: "ta med hit", saber: "vite, kunne", ver: "se", ser: "være (hvem, hva)", haber: "ha (hjelpeverb)", caer: "falle", conocer: "kjenne/zco", parecer: "virke, synes/zco", nacer: "bli født/zco", ofrecer: "tilby/zco", crecer: "vokse/zco", agradecer: "takke/zco", coger: "ta", recoger: "rydde, hente", proteger: "beskytte", esconder: "gjemme", depender: "være avhengig", desaparecer: "forsvinne/zco", meter: "putte", mantener: "opprettholde",
  // -ir
  vivir: "bo, leve", escribir: "skrive", abrir: "åpne", recibir: "få, motta", compartir: "dele", decidir: "bestemme", describir: "beskrive", descubrir: "oppdage", cumplir: "fylle (år), oppfylle", asistir: "være til stede", discutir: "krangle, diskutere", existir: "finnes", permitir: "tillate", ocurrir: "skje", imprimir: "skrive ut", preferir: "foretrekke/ie", sentir: "føle/ie", divertir: "more/ie", mentir: "lyve/ie", sugerir: "foreslå/ie", dormir: "sove/ue", morir: "dø/ue", pedir: "be om, bestille/i", servir: "servere/i", repetir: "gjenta/i", vestir: "kle på/i", seguir: "følge, fortsette/i", conseguir: "få til, skaffe/i", despedir: "ta farvel/i", elegir: "velge/i", corregir: "rette/i", salir: "gå ut, dra", venir: "komme", decir: "si", ir: "dra, gå", oír: "høre", reír: "le", sonreír: "smile", construir: "bygge/y", destruir: "ødelegge/y", incluir: "inkludere/y", traducir: "oversette/zco", conducir: "kjøre/zco", producir: "produsere/zco", reducir: "redusere/zco", reunir: "samle/acc", sufrir: "lide, bli utsatt for", unir: "forene", prohibir: "forby/acc", influir: "påvirke/y", contribuir: "bidra/y"
};
const REFLBET = { quejarse: "klage", mudarse: "flytte (til nytt sted)", llamarse: "hete", levantarse: "stå opp", ducharse: "dusje", lavarse: "vaske seg", peinarse: "gre seg", bañarse: "bade", acostarse: "legge seg", despertarse: "våkne", vestirse: "kle på seg", sentarse: "sette seg", dormirse: "sovne", ponerse: "ta på seg", quitarse: "ta av seg", quedarse: "bli (igjen)", irse: "dra (av gårde)", divertirse: "ha det gøy", sentirse: "føle seg", despedirse: "ta farvel", relajarse: "slappe av", casarse: "gifte seg", enamorarse: "forelske seg", reunirse: "møtes", caerse: "falle", maquillarse: "sminke seg", afeitarse: "barbere seg", secarse: "tørke seg", preocuparse: "bekymre seg", cansarse: "bli sliten", enfadarse: "bli sint", alegrarse: "bli glad", encontrarse: "møtes, føle seg", reírse: "le" };
// Det som ikke følger reglene. presente: hele rekka eller bare yo-formen. pret: stammen i indefinido (tuv-) eller hele rekka. fut: stammen i futuro og condicional
const UREG = {
  valer: { yo: "valgo", fut: "valdr" }, suponer: { yo: "supongo", pret: "supus", fut: "supondr", imp: "supón", part: "supuesto" }, proponer: { yo: "propongo", pret: "propus", fut: "propondr", imp: "propón", part: "propuesto" },
  obtener: { presente: "obtengo obtienes obtiene obtenemos obtenéis obtienen", pret: "obtuv", fut: "obtendr", imp: "obtén" }, intervenir: { presente: "intervengo intervienes interviene intervenimos intervenís intervienen", pret: "intervin", fut: "intervendr", imp: "intervén", ger: "interviniendo" },
  huir: { presente: "huyo huyes huye huimos huis huyen", indefinido: "hui huiste huyó huimos huisteis huyeron" },
  ser: { presente: "soy eres es somos sois son", indefinido: "fui fuiste fue fuimos fuisteis fueron", imperfecto: "era eras era éramos erais eran", subj: "se", imp: "sé" },
  estar: { presente: "estoy estás está estamos estáis están", pret: "estuv", subjuntivo: "esté estés esté estemos estéis estén", imp: "está" },
  ir: { presente: "voy vas va vamos vais van", indefinido: "fui fuiste fue fuimos fuisteis fueron", imperfecto: "iba ibas iba íbamos ibais iban", subj: "vay", imp: "ve", ger: "yendo", part: "ido", impNos: "vamos" },
  haber: { presente: "he has ha hemos habéis han", pret: "hub", fut: "habr", subj: "hay" },
  dar: { presente: "doy das da damos dais dan", indefinido: "di diste dio dimos disteis dieron", subjuntivo: "dé des dé demos deis den" },
  ver: { presente: "veo ves ve vemos veis ven", indefinido: "vi viste vio vimos visteis vieron", imperfecto: "veía veías veía veíamos veíais veían", subj: "ve", part: "visto" },
  tener: { presente: "tengo tienes tiene tenemos tenéis tienen", pret: "tuv", fut: "tendr", imp: "ten" },
  mantener: { presente: "mantengo mantienes mantiene mantenemos mantenéis mantienen", pret: "mantuv", fut: "mantendr", imp: "mantén" },
  venir: { presente: "vengo vienes viene venimos venís vienen", pret: "vin", fut: "vendr", imp: "ven", ger: "viniendo" },
  hacer: { yo: "hago", indefinido: "hice hiciste hizo hicimos hicisteis hicieron", fut: "har", imp: "haz", part: "hecho" },
  poner: { yo: "pongo", pret: "pus", fut: "pondr", imp: "pon", part: "puesto" },
  salir: { yo: "salgo", fut: "saldr", imp: "sal" },
  decir: { presente: "digo dices dice decimos decís dicen", indefinido: "dije dijiste dijo dijimos dijisteis dijeron", fut: "dir", imp: "di", part: "dicho", ger: "diciendo" },
  traer: { yo: "traigo", indefinido: "traje trajiste trajo trajimos trajisteis trajeron", part: "traído", ger: "trayendo" },
  caer: { yo: "caigo", indefinido: "caí caíste cayó caímos caísteis cayeron", part: "caído", ger: "cayendo" },
  oír: { presente: "oigo oyes oye oímos oís oyen", indefinido: "oí oíste oyó oímos oísteis oyeron", imperfecto: "oía oías oía oíamos oíais oían", fut: "oir", part: "oído", ger: "oyendo", impVos: "oíd" },
  reír: { presente: "río ríes ríe reímos reís ríen", indefinido: "reí reíste rio reímos reísteis rieron", imperfecto: "reía reías reía reíamos reíais reían", fut: "reir", part: "reído", ger: "riendo", subjuntivo: "ría rías ría riamos riais rían", impVos: "reíd" },
  sonreír: { presente: "sonrío sonríes sonríe sonreímos sonreís sonríen", indefinido: "sonreí sonreíste sonrió sonreímos sonreísteis sonrieron", imperfecto: "sonreía sonreías sonreía sonreíamos sonreíais sonreían", fut: "sonreir", part: "sonreído", ger: "sonriendo", subjuntivo: "sonría sonrías sonría sonriamos sonriais sonrían", impVos: "sonreíd" },
  saber: { yo: "sé", pret: "sup", fut: "sabr", subj: "sep" },
  poder: { pret: "pud", fut: "podr", ger: "pudiendo" },
  querer: { pret: "quis", fut: "querr" },
  andar: { pret: "anduv" },
  leer: { indefinido: "leí leíste leyó leímos leísteis leyeron", part: "leído", ger: "leyendo" },
  creer: { indefinido: "creí creíste creyó creímos creísteis creyeron", part: "creído", ger: "creyendo" },
  escribir: { part: "escrito" }, describir: { part: "descrito" }, abrir: { part: "abierto" }, descubrir: { part: "descubierto" }, romper: { part: "roto" }, imprimir: { part: "impreso" }, volver: { part: "vuelto" }, devolver: { part: "devuelto" }, resolver: { part: "resuelto" }, morir: { part: "muerto" },
  traducir: { indefinido: "traduje tradujiste tradujo tradujimos tradujisteis tradujeron" }, conducir: { indefinido: "conduje condujiste condujo condujimos condujisteis condujeron" }, producir: { indefinido: "produje produjiste produjo produjimos produjisteis produjeron" }, reducir: { indefinido: "reduje redujiste redujo redujimos redujisteis redujeron" },
  esquiar: { indefinido: "esquié esquiaste esquió esquiamos esquiasteis esquiaron" }
};
const merker = v => { if (VERB[v] === undefined) throw new Error(`F.es: verbet ${v} står ikke i VERB (tegn/spansk.js)`); return VERB[v].split("/")[1] || ""; };
const skift = (st, m) => { const [fra, til] = m === "ie" ? ["e", "ie"] : m === "ue" ? ["o", "ue"] : m === "u>ue" ? ["u", "ue"] : m === "i" ? ["e", "i"] : ["", ""]; if (!fra) return st; const i = st.lastIndexOf(fra); return i < 0 ? st : st.slice(0, i) + til + st.slice(i + 1); };
// Skrivemåten holder på lyden: g/j, c/qu, z/c, gu/g
const lyd = (st, e, kl) => { const lys = /^[eéií]/.test(e); if (kl === "ar") return lys ? st.replace(/c$/, "qu").replace(/g$/, "gu").replace(/z$/, "c") : st; return lys ? st : st.replace(/gu$/, "g").replace(/g$/, x => /[^u]g$/.test(st) && !/gu$/.test(st) ? "j" : x); };
const EN = {
  presente: { ar: "o as a amos áis an", er: "o es e emos éis en", ir: "o es e imos ís en" }, indefinido: { ar: "é aste ó amos asteis aron", er: "í iste ió imos isteis ieron", ir: "í iste ió imos isteis ieron" },
  imperfecto: { ar: "aba abas aba ábamos abais aban", er: "ía ías ía íamos íais ían", ir: "ía ías ía íamos íais ían" }, subjuntivo: { ar: "e es e emos éis en", er: "a as a amos áis an", ir: "a as a amos áis an" }
};
const endelse = (tid, kl, p) => EN[tid][kl].split(" ")[p], FUT = "é ás á emos éis án".split(" "), KON = "ía ías ía íamos íais ían".split(" "), PRET = "e iste o imos isteis ieron".split(" ");
const uten = v => v.normalize("NFD").replace(/([aeiou])\u0301/g, "$1").normalize("NFC");
// envío, continúo, reúno, prohíbo: den svake vokalen får trykket når trykket ligger på stammen
const medAks = st => st.replace(/([iu])([^aeiouáéíóú]*)$/, (m, v, k) => (v === "i" ? "í" : "ú") + k);
function presens(v, p) {
  const m = merker(v), u = UREG[v] || {}, kl = uten(v).slice(-2), st = v.slice(0, -2), trykk = ![3, 4].includes(p); if (u.presente) return u.presente.split(" ")[p]; if (p === 0 && u.yo) return u.yo;
  if (p === 0 && m === "zco") return st.replace(/c$/, "zco"); const e = endelse("presente", kl, p); let s = trykk ? m === "acc" ? medAks(st) : skift(st, m) : st; if (m === "y" && trykk) s += "y"; return (kl !== "ar" && p === 0 ? s.replace(/gu$/, "g").replace(/g$/, x => /gu$/.test(st) ? "g" : "j") : s) + e;
}
function preteritum(v, p) {
  const m = merker(v), u = UREG[v] || {}, kl = uten(v).slice(-2), st = v.slice(0, -2); if (u.indefinido) return u.indefinido.split(" ")[p]; if (u.pret) return u.pret + PRET[p];
  if (m === "y") return st + ["í", "iste", "yó", "imos", "isteis", "yeron"][p];
  const s = kl === "ir" && [2, 5].includes(p) ? m === "ie" || m === "i" ? skift(st, "i") : m === "ue" ? st.replace(/o([^o]*)$/, "u$1") : st : st; return (kl === "ar" ? lyd(s, endelse("indefinido", kl, p), "ar") : s) + endelse("indefinido", kl, p);
}
function konjunktiv(v, p) {
  const m = merker(v), u = UREG[v] || {}, kl = uten(v).slice(-2), st = v.slice(0, -2), e = endelse("subjuntivo", kl, p), nosvos = [3, 4].includes(p); if (u.subjuntivo) return u.subjuntivo.split(" ")[p]; if (u.subj) return u.subj + e;
  if (kl === "ar") return lyd(nosvos ? st : m === "acc" ? medAks(st) : skift(st, m), e, "ar") + e;
  let s = presens(v, 0).replace(/o$/, ""); if (nosvos) { if (m === "acc") s = st; else if (kl === "er" && (m === "ie" || m === "ue")) s = st; else if (kl === "ir" && m === "ie") s = skift(st, "i"); else if (kl === "ir" && m === "ue") s = st.replace(/o([^o]*)$/, "u$1"); } return s + e;
}
// hablaron -> hablara, habláramos. Formene på -se (hablase) betyr det samme og godtas når eleven skriver
const konjimp = (v, p, se) => { const st = preteritum(v, 5).replace(/ron$/, ""), b = se ? "se" : "ra"; return (p === 3 ? st.slice(0, -1) + { a: "á", e: "é" }[st.slice(-1)] : st) + (p === 3 ? b + "mos" : b + ["", "s", "", "", "is", "n"][p]); };
const participio = v0 => { const v = v0.replace(/se$/, ""), u = UREG[v] || {}; merker(v); return u.part || v.slice(0, -2) + (uten(v).slice(-2) === "ar" ? "ado" : "ido"); };
const gerundio = v0 => { const re = /se$/.test(v0), v = v0.replace(/se$/, ""), u = UREG[v] || {}, m = merker(v), kl = uten(v).slice(-2), st = v.slice(0, -2), g = u.ger || (kl === "ar" ? st + "ando" : m === "y" ? st + "yendo" : (kl === "ir" ? m === "ie" || m === "i" ? skift(st, "i") : m === "ue" ? st.replace(/o([^o]*)$/, "u$1") : st : st) + "iendo"); return re ? g.replace(/([ae])ndo$/, (x, a) => (a === "a" ? "á" : "é") + "ndose") : g; };
function verb(v0, pers, tid = "presente") {
  const re = /se$/.test(v0), v = v0.replace(/se$/, ""), p = pnr(pers), u = UREG[v] || {}, kl = uten(v).slice(-2), foran = re ? REFL[p] + " " : ""; merker(v);
  if (tid === "presente") return foran + presens(v, p); if (tid === "indefinido") return foran + preteritum(v, p); if (tid === "subjuntivo") return foran + konjunktiv(v, p); if (tid === "subjimperfecto") return foran + konjimp(v, p);
  if (tid === "imperfecto") return foran + (u.imperfecto ? u.imperfecto.split(" ")[p] : v.slice(0, -2) + endelse("imperfecto", kl, p));
  if (tid === "futuro") return foran + (u.fut || v) + FUT[p]; if (tid === "condicional") return foran + (u.fut || v) + KON[p];
  if (tid === "perfecto") return foran + UREG.haber.presente.split(" ")[p] + " " + participio(v); if (tid === "pluscuamperfecto") return foran + ["había", "habías", "había", "habíamos", "habíais", "habían"][p] + " " + participio(v);
  if (tid === "imperativo") {
    if (p === 0) throw new Error("imperativo har ingen yo-form"); let f = p === 1 ? u.imp || presens(v, 2) : p === 4 ? u.impVos || v.slice(0, -1) + "d" : p === 3 && u.impNos || konjunktiv(v, p); if (!re) return f;
    if (p === 4) return v === "ir" ? "idos" : (kl === "ir" ? f.slice(0, -2) + "íos" : f.slice(0, -1) + "os"); if (p === 3) f = f.replace(/s$/, ""); return aksent(f, REFL[p]);
  }
  throw new Error("Ukjent tid: " + tid);
}
// levanta + te -> levántate: trykket blir der det var, og må merkes når ordet får en stavelse til
function aksent(f, etter) {
  if (/[áéíóú]/.test(f)) return f + etter; const gr = [...f.matchAll(/(?:(?:qu|gu)(?=[ei]))?([iu](?=[aeo])[aeo][iu]?|[aeo][iu](?![aeo])|[aeiou])/g)].map(m => { const i = m.index + m[0].length - m[1].length, d = m[1], k = d.search(/[aeo]/); return i + (k < 0 ? d.length - 1 : k); });
  if (gr.length < 2) return f + etter; const i = /[aeiouns]$/.test(f) ? gr[gr.length - 2] : gr[gr.length - 1]; return f.slice(0, i) + { a: "á", e: "é", i: "í", o: "ó", u: "ú" }[f[i]] + f.slice(i + 1) + etter;
}
const betyr = v => REFLBET[v] || (merker(v.replace(/se$/, "")), VERB[v.replace(/se$/, "")].split("/")[0]);

/* ---------- Tall, klokka og flertall ---------- */
const SMAA = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split(" "), TIER = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"], HUNDRE = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
function talles(n, kj) {
  if (!Number.isInteger(n) || n < 0 || n >= 1e9) throw new Error("F.es.tall: " + n); if (n >= 1e6) { const m = Math.floor(n / 1e6), k = n % 1e6; return (m === 1 ? "un millón" : talles(m, "m") + " millones") + (k ? " " + talles(k, kj) : ""); }
  if (n >= 1000) { const t = Math.floor(n / 1000), k = n % 1000; return (t === 1 ? "mil" : talles(t, kj === "f" ? "f" : "m") + " mil") + (k ? " " + talles(k, kj) : ""); }
  if (n === 100) return "cien"; if (n > 100) { const h = HUNDRE[Math.floor(n / 100)], k = n % 100; return (kj === "f" ? h.replace(/os$/, "as") : h) + (k ? " " + talles(k, kj) : ""); }
  const s = n < 30 ? SMAA[n] : TIER[Math.floor(n / 10)] + (n % 10 ? " y " + SMAA[n % 10] : ""); return kj === "f" ? s.replace(/uno$/, "una") : kj === "m" ? s.replace(/veintiuno$/, "veintiún").replace(/uno$/, "un") : s;
}
function klokka(h, m = 0) {
  const neste = m > 30, t = ((neste ? h + 1 : h) + 11) % 12 + 1, q = neste ? 60 - m : m, d = q === 15 ? "cuarto" : q === 30 ? "media" : talles(q); return (t === 1 ? "Es la una" : "Son las " + talles(t)) + (m === 0 ? "" : (neste ? " menos " : " y ") + d);
}
// Ord som får en annen skrivemåte i flertall enn regelen gir, eller som er like
const FLERT = { joven: "jóvenes", examen: "exámenes", imagen: "imágenes", origen: "orígenes", orden: "órdenes", crimen: "crímenes", volumen: "volúmenes", régimen: "regímenes", carácter: "caracteres", champú: "champús", menú: "menús", sofá: "sofás", café: "cafés", té: "tés", papá: "papás", mamá: "mamás", bebé: "bebés", jersey: "jerséis", club: "clubes", internet: "internet", esquí: "esquís", sándwich: "sándwiches", paraguas: "paraguas", cumpleaños: "cumpleaños", web: "webs", chat: "chats", blog: "blogs", póster: "pósteres", líder: "líderes", mes: "meses", país: "países", raíz: "raíces", maíz: "maíces", autobús: "autobuses", interés: "intereses" };
const flertOrd = w => FLERT[w] ? FLERT[w] : /[aeiouáéó]$/.test(w) ? w + "s" : /z$/.test(w) ? w.slice(0, -1) + "ces" : /[áéíóú][ns]$/.test(w) ? uten(w) + "es" : /[sx]$/.test(w) ? (w.match(/[aeiouáéíóú]+/g) || []).length < 2 ? w + "es" : w : /í$/.test(w) ? w + "es" : w + "es";
const ART = { el: "los", la: "las", un: "unos", una: "unas" };
const flertall = s => { const o = s.split(" "); if (ART[o[0]]) return [HUNKJ_EL.test(s) ? "las" : ART[o[0]], flertOrd(o[1]), ...o.slice(2).map((x, i) => i === 0 && !/^(de|del|con|a|al|para|sin)$/.test(x) ? flertOrd(x) : x)].join(" "); return [flertOrd(o[0]), ...o.slice(1)].join(" "); };
const HUNKJ_EL = /^el (agua|aula|águila|arma|alma|hambre|área|ala|ave|hada|habla)\b/;   // hunkjønn, men el foran trykksterk a
const artikkel = s => HUNKJ_EL.test(s) ? "f" : /^(el|un|los|unos) /.test(s) ? "m" : /^(la|una|las|unas) /.test(s) ? "f" : "";

/* ---------- Bøyningstabell ---------- */
const es = t => `{es:${t}}`;
const skjema = (v, tid = "presente", { skjul = [], nb = true, d = 0 } = {}) => F.tabell([[nb ? "Hvem" : "", v.replace(/^./, x => x.toUpperCase())].filter((x, i) => i || nb), ...PERS.map((p, i) => i).filter(i => tid !== "imperativo" || i).map(i => [...(nb ? [`${HVEM[i]}`] : []), `${es(tid === "imperativo" ? ["", "tú", "usted", "nosotros", "vosotros", "ustedes"][i] : PRON[i])}: ${skjul.includes(i) ? "____" : `**${es(verb(v, i, tid))}**`}`])], { d });

/* ---------- Gloser ---------- */
const forste = s => String(s).split("|")[0], alle = s => String(s).split("|"), bar = s => s.replace(/^(el|la|los|las|un|una|unos|unas) /, "");
const klem1 = s => s.replace(/\[([^\]]+)\]/g, "$1"), hullOrd = s => (/\[([^\]]+)\]/.exec(s) || ["", ""])[1];
const trekkGlose = (G, r, ok = () => true) => { const l = G.filter(ok); if (!l.length) return null; const vekt = typeof GLOSEVEKT === "function" ? GLOSEVEKT : () => 1, w = l.map(g => vekt(forste(g[0]))), sum = w.reduce((a, b) => a + b, 0); let x = r.tall() * sum; for (let i = 0; i < l.length; i++) { x -= w[i]; if (x < 0) return l[i]; } return l[l.length - 1]; };
// Gale svar fra den samme lista: aldri et ord som betyr det samme, og helst av samme slag (substantiv sammen med substantiv, verb sammen med verb)
const slag = s => /^(el|la|los|las|un|una) /.test(s) ? "s" : /^(no )?[a-záéíóúüñ]*[aeií]r(se)?( |$)/.test(s) && !/^(ayer|mujer|por|mar)\b/.test(s) ? "v" : "o";
const andre = (G, g, r, n, felt) => { const like = (a, b) => alle(a).some(x => alle(b).includes(x)), k = G.filter(x => x !== g && !like(x[0], g[0]) && !like(x[1], g[1])), s = slag(forste(g[0])), a = r.bland(k.filter(x => slag(forste(x[0])) === s)), b = r.bland(k.filter(x => slag(forste(x[0])) !== s)), ut = []; for (const x of [...a, ...b]) { const t = forste(x[felt]); if (ut.length < n && !ut.some(y => forste(y[felt]) === t)) ut.push(x); } return ut; };
const vis = g => `${es(forste(g[0]))} betyr **${forste(g[1])}**.` + (g[2] ? ` For eksempel: ${es(klem1(g[2]))} ${g[3] ? `(${g[3]})` : ""}` : "");
const skriv = g => { const l = alle(g[0]), ut = [...l]; l.forEach(x => { if (bar(x) !== x) ut.push(bar(x), x.replace(/^el /, "un ").replace(/^la /, "una ")); }); return [...new Set(ut)]; };
const glosebord = (G, a = 0, b = G.length, { d = 0 } = {}) => F.tabell([["Spansk", "Norsk"], ...G.slice(a, b).map(g => [es(forste(g[0])) + (g[4] ? " " + g[4] : ""), forste(g[1])])], { d });
// Ordet i hullet, med liten forbokstav når det bare var stort fordi det sto først i setningen
const hullForst = s => /^[¿¡\s]*\[/.test(s), hullLite = s => { const x = hullOrd(s); return hullForst(s) ? x[0].toLowerCase() + x.slice(1) : x; };
function gloser(G, n, r) {
  const S = g => g[2] && g[3], fast = o => ({ glose: forste(o.g[0]), losning: vis(o.g), ...o, g: undefined });
  const valgNb = g => fast({ g, type: "valg", sp: `Hva betyr ${es(forste(g[0]))}?`, svar: forste(g[1]), feil: andre(G, g, r, 3, 1).map(x => forste(x[1])) });
  const valgEs = g => fast({ g, type: "valg", sprak: "es", sp: `Hva heter «${forste(g[1])}» på spansk?`, svar: forste(g[0]), feil: andre(G, g, r, 3, 0).map(x => forste(x[0])) });
  const par = k => { const g = trekkGlose(G, r), l = r.bland([g, ...andre(G, g, r, k - 1, 1)]), u = []; for (const x of l) if (!u.some(y => forste(y[0]) === forste(x[0]) || forste(y[1]) === forste(x[1]))) u.push(x); return { type: "par", sp: "Koble det spanske til det norske.", par: u.map(x => [es(forste(x[0])), forste(x[1])]), losning: u.slice(0, 3).map(x => `${es(forste(x[0]))}: ${forste(x[1])}`).join(". ") + "." }; };
  const lytt = g => { const f = andre(G, g, r, 3, 1); return fast({ g, type: "valg", sp: "Hør ordet. Hva betyr det?", lyd: es(forste(g[0])), lydtekst: es(forste(g[0])), svar: forste(g[1]), feil: f.map(x => forste(x[1])) }); };
  const setn = g => fast({ g, type: "fyll", sprak: "es", sp: `Hvilket ord passer? «${g[3]}»`, tekst: g[2].replace(/\[([^\]]+)\]/, (m, x) => `[${[x, ...andre(G.filter(S), g, r, 3, 0).map(y => hullLite(y[2])).map(y => hullForst(g[2]) ? y[0].toUpperCase() + y.slice(1) : y).filter((y, i, a) => y.toLowerCase() !== x.toLowerCase() && a.indexOf(y) === i)].join("|")}]`) });
  const skrivNb = g => fast({ g, type: "tekst", sprak: "es", sp: `Skriv på spansk: **${forste(g[1])}**`, svar: skriv(g), hint: `Ordet begynner på «${bar(forste(g[0]))[0]}» og har ${bar(forste(g[0])).replace(/ /g, "").length} bokstaver${artikkel(forste(g[0])) ? ". Husk artikkelen" : ""}.` });
  const skrivEs = g => fast({ g, type: "tekst", sp: `Skriv på norsk: ${es(forste(g[0]))}`, svar: [...new Set(alle(g[1]).flatMap(x => [x, x.replace(/ ?\([^)]*\)/g, "").trim()]).flatMap(x => [x, x.replace(/^(en|ei|et|å) /, "")]).filter(Boolean))], haand: false });
  const diktat = g => fast({ g, type: "tekst", sprak: "es", sp: "Hør ordet, og skriv det.", lyd: es(forste(g[0])), lydtekst: `Det betyr «${forste(g[1])}», og begynner på «${bar(forste(g[0]))[0]}».`, svar: skriv(g) });
  const hull = g => fast({ g, type: "fyll", sprak: "es", sp: `Skriv ordet som mangler. «${g[3]}»`, tekst: g[2], hint: `Ordet begynner på «${hullOrd(g[2])[0]}».` });
  const bygg = g => { const s = klem1(g[2]).trim(), ord = s.split(/\s+/); return fast({ g, type: "bygg", sprak: "es", skille: " ", sp: `Sett sammen setningen på spansk: «${g[3]}»`, svar: ord, ekstra: n > 4 ? andre(G.filter(S), g, r, 2, 0).map(y => hullLite(y[2])).filter(x => !ord.map(o => o.toLowerCase().replace(/[^\p{L}]/gu, "")).includes(x.toLowerCase())) : [] }); };
  const setnDiktat = g => fast({ g, type: "tekst", sprak: "es", sp: "Hør setningen, og skriv den.", lyd: es(klem1(g[2])), lydtekst: `Skriv denne setningen på spansk: «${g[3]}» Ordene er, i alfabetisk rekkefølge: ${es(klem1(g[2]).replace(/[¿?¡!.,]/g, "").toLowerCase().split(/\s+/).sort((a, b) => a.localeCompare(b, "es")).join(", "))}`, svar: klem1(g[2]) });
  const hvem = ok => trekkGlose(G, r, ok), harS = G.filter(S).length >= 6, kortS = g => S(g) && klem1(g[2]).split(/\s+/).length <= 8 && klem1(g[2]).split(/\s+/).length > 2, harK = G.filter(kortS).length >= 4;
  const F_ = { 1: [() => valgNb(hvem()), () => valgNb(hvem()), () => par(4), () => lytt(hvem())], 2: [() => valgEs(hvem()), () => par(5), () => lytt(hvem()), ...(harS ? [() => setn(hvem(S))] : [])], 3: [() => skrivEs(hvem()), () => skrivNb(hvem()), ...(harS ? [() => setn(hvem(S))] : [() => valgEs(hvem())])], 4: [() => skrivNb(hvem()), () => diktat(hvem()), ...(harS ? [() => hull(hvem(S))] : [])], 5: [() => skrivNb(hvem()), ...(harS ? [() => hull(hvem(S))] : [() => diktat(hvem())]), ...(harK ? [() => bygg(hvem(kortS)), () => setnDiktat(hvem(kortS))] : [])] };
  const o = r.av(F_[n])(); delete o.g; return o;
}
const raskGlose = (G, r, n = 1) => { const g = trekkGlose(G, r), tilEs = n > 2 && r.sjanse(.6), f = andre(G, g, r, 3, tilEs ? 0 : 1); return tilEs ? { q: forste(g[1]), svar: forste(g[0]), feil: f.map(x => forste(x[0])) } : { q: es(forste(g[0])), svar: forste(g[1]), feil: f.map(x => forste(x[1])) }; };

/* ---------- Bøyning ---------- */
const NBV = v => /\(/.test(betyr(v)) ? betyr(v).replace(/ \((.*)\)/, ", $1") : betyr(v).split(",")[0];
function boying(verb0, tid, n, r, { personer = [0, 1, 2, 3, 4, 5] } = {}) {
  const v = r.av([].concat(verb0)), P = personer.filter(i => tid !== "imperativo" || i), p = r.av(P), form = i => verb(v, i, tid), svar = form(p), enP = i => tid === "imperativo" ? ["", "tú", "usted", "nosotros", "vosotros", "ustedes"][i] : r.av(PRON[i].split(", ")), pr = enP(p), tidN = TIDNAVN[tid].split(" (")[0], seF = tid === "subjimperfecto" ? (/se$/.test(v) ? REFL[p] + " " : "") + konjimp(v.replace(/se$/, ""), p, true) : "";
  const andreF = [...new Set([0, 1, 2, 3, 4, 5].filter(i => tid !== "imperativo" || i).map(form))].filter(x => x !== svar), hvis = {}; [5, 4, 3, 2, 1, 0].filter(i => tid !== "imperativo" || i).forEach(i => { if (form(i) !== svar) hvis[form(i)] = `Den formen hører til ${es(PRON[i])}.`; });
  const losning = [`${es(v)} betyr **${betyr(v)}**. Med ${es(pr)} heter det ${es(svar)}.`, { t: "Hele bøyningen:", f: skjema(v, tid) }];
  const velg = () => ({ type: "valg", sprak: "es", sp: `Hvilken form av ${es(v)} (${NBV(v)}) passer til ${es(pr)}? Tid: ${tidN}.`, svar, feil: r.trekk(andreF, 3), hvis, losning });
  const pron = () => { const like = [0, 1, 2, 3, 4, 5].filter(i => tid !== "imperativo" || i).filter(i => form(i) === svar), ute = [0, 1, 2, 3, 4, 5].filter(i => tid !== "imperativo" || i).filter(i => !like.includes(i)); return { type: "valg", sprak: "es", sp: `Hvem passer til ${es(svar)}?`, svar: pr, feil: r.trekk(ute, 3).map(enP), losning }; };
  const par = () => { const l = []; for (const i of r.bland(P)) if (l.length < 4 && !l.some(q => form(q) === form(i))) l.push(i); return { type: "par", sprak: "es", sp: `Hvilken person hører til hver form av ${es(v)} (${NBV(v)})?`, par: l.map(i => [enP(i), form(i)]), losning: [{ t: `${es(v)} betyr **${betyr(v)}**. Slik bøyes det:`, f: skjema(v, tid) }] }; };
  const skrivF = () => ({ type: "tekst", sprak: "es", sp: `Skriv riktig form av ${es(v)} (${NBV(v)}): ${es(pr)} ____. Tid: ${tidN}.`, svar: tid === "subjimperfecto" ? [svar, pr + " " + svar, seF, pr + " " + seF] : [svar, pr + " " + svar], hvis, hint: tid === "subjimperfecto" ? `Begynn med ${es(preteritum(v.replace(/se$/, ""), 5))}, ta bort ${es("-ron")}, og legg til ${es("-ra")} med endelsen for ${es(pr)}.` : `Ta bort ${es("-" + uten(v.replace(/se$/, "")).slice(-2))} fra ${es(v.replace(/se$/, ""))}, og finn endelsen for ${es(pr)}.`, losning });
  const tabell = () => { const q = r.trekk(P.filter(i => i !== p), 2), h = [p, ...q].sort(); return { type: "fyll", sprak: "es", sp: `Fyll inn formene som mangler av ${es(v)} (${NBV(v)}). Tid: ${tidN}.`, tekst: P.map(i => `${tid === "imperativo" ? enP(i) : PRON[i].split(", ")[0]}: ${h.includes(i) ? `[${form(i)}]` : form(i)}`).join("\n"), losning: [{ t: `Slik bøyes ${es(v)}:`, f: skjema(v, tid) }] }; };
  return r.av({ 1: [velg, velg, pron], 2: [velg, pron, par], 3: [skrivF, par, velg], 4: [skrivF, skrivF, tabell], 5: [skrivF, tabell] }[n])();
}

F.es = { PERS, PRON, HVEM, REFL, VERB, REFLBET, TIDNAVN, verb, gerundio, participio, betyr, tall: talles, klokka, flertall, artikkel, skjema, gloser, raskGlose, glosebord, boying, uten };

/* ---------- Snakk: hør, si det høyt, ta opp og sammenlikn ---------- */
if (typeof TYPER !== "undefined") TYPER.snakk = {
  gyldig: o => { const f = []; if (typeof o.svar !== "string" || !o.svar.trim()) f.push("svar (det som skal sies) mangler"); if (!Array.isArray(o.sjekk) || !o.sjekk.length || o.sjekk.length > 4) f.push("sjekk skal ha 1–4 ting å høre etter"); return f; },
  fasit: o => `<span lang="es">${T(o.svar)}</span>${o.betyr ? ` <small>(${T(o.betyr)})</small>` : ""}`,
  bygg(el, o, api) {
    const kanLese = window.LYD && LYD.kanLese && harStemme("es"), kanTa = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder), d = E("div", "snakk"); el.append(d); let strom = null, op = null, url = "", spiller = null;
    const kn = (t, kl, f) => { const b = E("button", kl, t); b.onclick = f; return b; }, tekst = E("p", "snakkt", `<span lang="es" class="en">${T(o.svar)}</span>${o.betyr ? `<small>${T(o.betyr)}</small>` : ""}`), rad = E("div", "snakkr"), sj = E("div", "sjekkliste"), beskjed = E("p", "liten");
    const visModell = () => { tekst.hidden = false; rad.hidden = !kanLese; }; if (o.skjul) { tekst.hidden = rad.hidden = true; const b = kn("Vis et eksempel", "bytt", () => { visModell(); b.remove(); }); d.append(b); }
    rad.append(kn(`${KNT("lyd")} <span>Hør</span>`, "lydkn", () => SI(o.svar, null, "es")), kn("Hør sakte", "lydkn sakte", () => SI(o.svar, null, "es", .65))); d.append(tekst); if (kanLese) d.append(rad); else if (window.LYD && LYD.kanLese) d.append(E("p", "liten", "Denne enheten har ingen spansk stemme, så her må du lese teksten selv."));
    const slipp = () => { if (strom) strom.getTracks().forEach(t => t.stop()); strom = null; }, stopp = () => { if (op && op.state !== "inactive") op.stop(); };
    if (kanTa) {
      const r2 = E("div", "snakkr"), ta = kn("Ta opp deg selv", "bytt", async () => {
        if (op && op.state === "recording") return stopp(); TI(); if (spiller) spiller.pause();
        try { strom = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { beskjed.textContent = "Får ikke brukt mikrofonen. Si det høyt likevel, og sammenlikn i hodet."; return; } if (!d.isConnected) return slipp();
        const biter = []; op = new MediaRecorder(strom); op.ondataavailable = e => biter.push(e.data); op.onstop = () => { slipp(); if (!d.isConnected) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(biter, { type: op.mimeType })); ta.textContent = "Ta opp på nytt"; ta.classList.remove("tar"); hor.hidden = false; beskjed.textContent = "Hør på deg selv, og så på stemmen. Hva er likt, og hva er ulikt?"; };
        op.start(); ta.textContent = "Stopp opptaket"; ta.classList.add("tar"); beskjed.textContent = "Snakk nå. Opptaket blir bare her på siden, og forsvinner når du går videre."; const min = op; setTimeout(() => { if (min.state === "recording") min.stop(); }, 60000); const vakt = setInterval(() => { if (!d.isConnected) { clearInterval(vakt); stopp(); slipp(); } else if (min.state === "inactive") clearInterval(vakt); }, 500);
      }), hor = kn("Hør deg selv", "bytt", () => { TI(); if (spiller) spiller.pause(); spiller = new Audio(url); spiller.play().catch(() => {}); }); hor.hidden = true; r2.append(ta, hor); d.append(r2, beskjed);
    }
    sj.innerHTML = `<b>Si det høyt, og kryss av når det stemmer:</b>` + o.sjekk.map(x => `<label><input type="checkbox"><span>${T(x)}</span></label>`).join(""); sj.onchange = api.endret; d.append(sj);
    return { klar: () => [...sj.querySelectorAll("input")].every(i => i.checked), sjekk: () => ({ ok: true }), laas() { stopp(); slipp(); if (o.skjul) visModell(); sj.querySelectorAll("input").forEach(i => { i.disabled = true; }); } };
  }
};
})();
