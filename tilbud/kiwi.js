// Leser KIWIs kundeavis, som er en PDF. Teksten ligger spredt på siden, så varene settes sammen etter plassering:
// hver vare har et navn med store bokstaver, en linje eller to med detaljer under, og en rund prislapp over.
//
// Bare tekst leses (vare, pris, førpris, enhet). Bilder og oppsett tas ikke vare på.
'use strict';

const MÅNEDER = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
const PRIS_STR = 45;    // kronebeløpet i prislappen er minst så stort

function tall(s) {
  return Number(String(s).replace(/\s/g, '').replace(',', '.'));
}
function vanligst(liste) {
  const antall = {};
  let best = null;
  for (const v of liste) { antall[v] = (antall[v] || 0) + 1; if (best === null || antall[v] > antall[best]) best = v; }
  return best;
}

// Tar PDF-en som Buffer og gir { uke, varer: [{ side, navn, tekst, pris, merke, før, pant, til }], prislapper }.
async function lesAvis(data) {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const dok = await getDocument({ data: new Uint8Array(data), verbosity: 0, disableFontFace: true, useSystemFonts: false }).promise;
  const sider = [];
  for (let n = 1; n <= dok.numPages; n++) {
    const side = await dok.getPage(n);
    const høyde = side.getViewport({ scale: 1 }).height;
    const innhold = await side.getTextContent();
    sider.push(innhold.items.filter(i => i.str && i.str.trim()).map(i => {
      const [a, b, , , x, y] = i.transform;
      return {
        t: i.str.replace(/\s+/g, ' ').trim(), x, y: høyde - y, b: i.width, høyde,
        st: Math.hypot(a, b), skrå: Math.abs(Math.atan2(b, a)) > 0.03, skrift: i.fontName,
      };
    }));
  }
  await dok.destroy();

  const varer = [];
  const uker = [];
  let prislapper = 0;
  sider.forEach((biter, sidenr) => {
    // Ukenummeret står i et lite merke nederst til venstre på hver side.
    const uke = biter.find(b => !b.skrå && /^\d{1,2}$/.test(b.t) && b.st > 30 && b.st < PRIS_STR && b.x < 100 && b.y > b.høyde - 80);
    if (uke) uker.push(Number(uke.t));

    // Prislappene, varenavnene og detaljene har hver sin skrift. Hvilken som er hvilken, finnes for hver side.
    // Lange navn er trykt litt mindre, så størrelsen alene sier ikke nok.
    const prisskrift = vanligst(biter.filter(b => !b.skrå && b.st >= PRIS_STR && /^\d{1,4}$/.test(b.t)).map(b => b.skrift));
    if (prisskrift === null) return;
    const kanVæreNavn = b => !b.skrå && b.skrift !== prisskrift && b.st > 17 && b.st < 25.5 && /[A-ZÆØÅ]{2}/.test(b.t) && !/[a-zæøå]/.test(b.t);
    const navneskrift = vanligst(biter.filter(kanVæreNavn).map(b => b.skrift));
    const erNavn = b => kanVæreNavn(b) && b.skrift === navneskrift;
    const erTekst = b => !b.skrå && b.skrift !== prisskrift && b.skrift !== navneskrift && b.st > 11 && b.st < 16.5;

    // Prislapper: store kroner med mindre øre oppe til høyre.
    const lapper = [];
    const brukt = new Set();
    for (const kr of biter) {
      if (kr.skrå || kr.st < PRIS_STR || !/^\d{1,4}$/.test(kr.t)) continue;
      const øre = biter.find(b => !b.skrå && /^\d\d$/.test(b.t) && b.st > kr.st * 0.5 && b.st < kr.st * 0.68 &&
        Math.abs(b.x - (kr.x + kr.b)) < 10 && b.y < kr.y && kr.y - b.y < kr.st * 0.5);
      if (!øre) continue;
      brukt.add(kr); brukt.add(øre);
      lapper.push({ kr, pris: Number(kr.t) + Number(øre.t) / 100, cx: kr.x + (kr.b + øre.b) / 2, cy: kr.y - kr.st * 0.3, st: kr.st, merke: '', før: null, pant: false, til: null });
    }
    prislapper += lapper.length;

    // Småtekst i og rundt prislappen: enhet («Pr. kg», «580 g»), «Før 49,90», «+ pant», «helt fram til 31. desember».
    for (const b of biter) {
      if (brukt.has(b) || erNavn(b) || erTekst(b)) continue;
      let nærmest = null, avstand = Infinity;
      for (const l of lapper) {
        const d = Math.hypot(b.x + b.b / 2 - l.cx, b.y - b.st * 0.3 - l.cy);
        if (d < avstand) { avstand = d; nærmest = l; }
      }
      if (!nærmest || avstand > nærmest.st * 1.7) continue;
      let m;
      if ((m = b.t.match(/^Før\s*(\d+(?:,\d\d)?)(?:\s*-\s*(\d+(?:,\d\d)?))?$/i))) nærmest.før = [tall(m[1]), tall(m[2] || m[1])];
      else if (/^\+\s*pant$/i.test(b.t)) nærmest.pant = true;
      else if ((m = b.t.match(/til (\d{1,2})\. ?([a-zæøå]+)/i)) && MÅNEDER.includes(m[2].toLowerCase())) nærmest.til = { dag: Number(m[1]), mnd: MÅNEDER.indexOf(m[2].toLowerCase()) + 1 };
      else if (!b.skrå && b.y > nærmest.kr.y - 2 && b.st > nærmest.st * 0.18 && b.st < nærmest.st * 0.42 && /^(Pr\.|\d)/i.test(b.t)) nærmest.merke = b.t;
    }

    // Varenavn (kan gå over to linjer) med detaljene som følger rett etter.
    const blokker = [];
    for (let i = 0; i < biter.length; i++) {
      if (!erNavn(biter[i])) continue;
      const linjer = [biter[i]];
      while (i + 1 < biter.length && erNavn(biter[i + 1]) && biter[i + 1].y - biter[i].y > 15 && biter[i + 1].y - biter[i].y < 40) linjer.push(biter[++i]);
      const tekst = [];
      let forrigeY = biter[i].y;
      while (i + 1 < biter.length && erTekst(biter[i + 1]) && biter[i + 1].y - forrigeY > 8 && biter[i + 1].y - forrigeY < 28) { forrigeY = biter[++i].y; tekst.push(biter[i].t); }
      blokker.push({
        navn: linjer.map(l => l.t).reduce((a, b) => a + (/[\/-]$/.test(a) ? '' : ' ') + b),
        tekst: tekst.join(' '),
        x0: Math.min(...linjer.map(l => l.x)), x1: Math.max(...linjer.map(l => l.x + l.b)), y: linjer[0].y,
      });
    }

    // Hver vare får prislappen som står rett over. Lappen står gjerne litt til venstre for midten av varen.
    const par = [];
    for (const v of blokker) for (const l of lapper) {
      const dy = v.y - l.kr.y;
      if (dy < 10 || dy > 420) continue;
      const dx = Math.max(0, v.x0 - 60 - l.cx, l.cx - (v.x1 + 30));
      par.push({ v, l, kost: dy + 3 * dx });
    }
    par.sort((a, b) => a.kost - b.kost);
    const tatt = new Set();
    for (const { v, l } of par) {
      if (tatt.has(v) || tatt.has(l)) continue;
      tatt.add(v); tatt.add(l);
      varer.push({ side: sidenr + 1, navn: v.navn, tekst: v.tekst, pris: l.pris, merke: l.merke, før: l.før, pant: l.pant, til: l.til });
    }
  });

  return { uke: vanligst(uker), varer, prislapper };
}

module.exports = { lesAvis };
