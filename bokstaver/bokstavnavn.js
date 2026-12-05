// Tegner et navn med de puffete bokstavene, i valgfrie farger.
// Bruk:  Bokstavnavn.tegn(element, 'EMIL', ['#a9d3ea', ...], data, 'bilder/')
// «data» er innholdet i bokstaver.json. Bildene kan også ligge i data.bilder (data-URI-er).
var Bokstavnavn = (function () {
  var NS = 'http://www.w3.org/2000/svg';

  // Gjør om det kunden skriver til tegn vi har filer for.
  function rens(tekst, data) {
    return Array.from(String(tekst).toUpperCase().replace(/<3|❤️|❤/g, '♥'))
      .filter(function (t) { return t === ' ' || data.tegn[t]; }).join('').replace(/ +/g, ' ').trim();
  }

  function tegn(el, tekst, farger, data, bildemappe) {
    el.textContent = '';
    var i = 0;
    Array.from(tekst).forEach(function (t, plass) {
      if (t === ' ') {
        var luft = document.createElement('span'); luft.className = 'bn-luft'; el.appendChild(luft); return;
      }
      var d = data.tegn[t], w = d.bilde.w, h = d.bilde.h;
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.setAttribute('class', 'bn-tegn'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', t);
      svg.style.aspectRatio = w + ' / ' + h;
      svg.dataset.plass = plass;
      var flate = document.createElementNS(NS, 'path');
      flate.setAttribute('d', d.sti); flate.setAttribute('fill', farger[i % farger.length]);
      var lys = document.createElementNS(NS, 'image');
      lys.setAttribute('href', (data.bilder && data.bilder[d.fil]) || (bildemappe || '') + d.fil + '.png');
      lys.setAttribute('width', w); lys.setAttribute('height', h);
      svg.appendChild(flate); svg.appendChild(lys); el.appendChild(svg);
      i++;
    });
  }

  // Samlet bredde i millimeter når bokstavene henger tett i tett, og anslått vekt.
  function maal(tekst, data, hoydeMm) {
    var f = (hoydeMm || data.hoyde_mm) / data.hoyde_mm, bredde = 0, gram = 0, antall = 0;
    Array.from(tekst).forEach(function (t) {
      if (t === ' ') { bredde += 20 * f; return; }
      var d = data.tegn[t]; bredde += d.bredde_mm * f + 3 * f; gram += d.gram * f * f * f; antall++;
    });
    return { antall: antall, bredde_mm: Math.max(0, Math.round(bredde - 3 * f)), gram: Math.round(gram) };
  }

  return { rens: rens, tegn: tegn, maal: maal };
})();
if (typeof module !== 'undefined') module.exports = Bokstavnavn;
