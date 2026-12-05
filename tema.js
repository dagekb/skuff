// Lyst og mørkt tema for sidene på skuff.no.
// Uten et lagret valg følger siden innstillingen på telefonen eller maskinen.
// Last filen i <head>, og legg en <button data-temabryter hidden> der bryteren skal stå.
(function () {
  var rot = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var lagret = null;
  try { lagret = localStorage.getItem('tema'); } catch (e) {}
  if (lagret === 'mork' || lagret === 'lys') rot.dataset.tema = lagret;

  function erMork() {
    return rot.dataset.tema ? rot.dataset.tema === 'mork' : system.matches;
  }
  function oppdater() {
    var mork = erMork();
    document.querySelectorAll('[data-temabryter]').forEach(function (knapp) {
      knapp.hidden = false;
      knapp.setAttribute('aria-pressed', mork ? 'true' : 'false');
      knapp.setAttribute('aria-label', mork ? 'Bytt til lyst tema' : 'Bytt til mørkt tema');
      knapp.title = knapp.getAttribute('aria-label');
    });
    var farge = document.querySelector('meta[name="theme-color"]');
    if (farge) farge.content = getComputedStyle(rot).getPropertyValue('--bg').trim() || farge.content;
  }
  function bytt() {
    var ny = erMork() ? 'lys' : 'mork';
    rot.dataset.tema = ny;
    try { localStorage.setItem('tema', ny); } catch (e) {}
    oppdater();
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-temabryter]')) bytt();
  });
  system.addEventListener('change', oppdater);
  window.addEventListener('storage', function (e) {
    if (e.key !== 'tema') return;
    if (e.newValue === 'mork' || e.newValue === 'lys') rot.dataset.tema = e.newValue;
    else delete rot.dataset.tema;
    oppdater();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', oppdater);
  else oppdater();
})();
