// Ønskeliste – forbedringer i nettleseren. Alt viktig virker også uten JavaScript.
(function () {
  'use strict';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var base = document.body ? document.body.getAttribute('data-base') || '/' : '/';

  // Bekreftelse: <form data-confirm="…"> og <button data-confirm-click="…">
  document.addEventListener('submit', function (e) {
    var form = e.target.closest('form[data-confirm]');
    if (form && !window.confirm(form.getAttribute('data-confirm'))) e.preventDefault();
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-confirm-click]');
    if (b && !window.confirm(b.getAttribute('data-confirm-click'))) e.preventDefault();
  }, true);

  $$('form[data-autosubmit] select').forEach(function (sel) {
    sel.addEventListener('change', function () { sel.form.submit(); });
  });
  $$('[data-submit-on-change]').forEach(function (el) {
    el.addEventListener('change', function () {
      var form = el.closest('form');
      var body = new FormData(form);
      fetch(form.action || location.href, { method: 'POST', body: body, credentials: 'same-origin', headers: { Accept: 'application/json' } })
        .catch(function () { form.submit(); });
    });
  });
  $$('[data-select-on-focus]').forEach(function (el) {
    el.addEventListener('focus', function () { el.select(); });
  });
  $$('[data-print]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });
  $$('[data-close-window]').forEach(function (b) {
    b.addEventListener('click', function () { window.close(); setTimeout(function () { location.href = base + 'yours/'; }, 300); });
  });
  $$('[data-bookmarklet]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); alert('Dra denne knappen opp til bokmerkelinjen i nettleseren.'); });
  });

  // Kopier-knapper: <button data-copy="#felt">
  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = $(btn.getAttribute('data-copy'));
      if (!input) return;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = 'Kopiert!';
        setTimeout(function () { btn.textContent = old; }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(input.value).then(done, function () { input.select(); });
      } else {
        input.select();
        try { document.execCommand('copy'); done(); } catch (err) { /* brukeren kan kopiere selv */ }
      }
    });
  });

  // «Del …» via telefonens egen delingsmeny.
  $$('[data-share-url]').forEach(function (btn) {
    if (!navigator.share) return;
    btn.hidden = false;
    btn.addEventListener('click', function () {
      navigator.share({ title: btn.getAttribute('data-share-title'), url: btn.getAttribute('data-share-url') }).catch(function () {});
    });
  });

  // QR-koder (qr.js lastes bare når det trengs).
  var qrLoaded = null;
  function withQr(cb) {
    if (window.OLQR) return cb();
    if (!qrLoaded) {
      qrLoaded = new Promise(function (resolve) {
        var s = document.createElement('script');
        var me = $('script[src*="app.js"]');
        s.src = me ? me.src.replace('app.js', 'qr.js') : base + 'assets/qr.js';
        s.onload = resolve;
        document.head.appendChild(s);
      });
    }
    qrLoaded.then(cb);
  }
  function drawQrIn(root) {
    var canvases = $$('canvas[data-qr]', root);
    if (canvases.length) withQr(function () { canvases.forEach(function (c) { window.OLQR.draw(c, c.getAttribute('data-qr')); }); });
  }
  $$('[data-qr-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = $(b.getAttribute('data-qr-toggle'));
      box.hidden = !box.hidden;
      if (!box.hidden) drawQrIn(box);
    });
  });
  if (document.body.classList.contains('cards-page') || document.body.classList.contains('list-page')) drawQrIn(document);

  // Stolper i admin (høyden står i data-h, siden inline-stil er sperret).
  $$('[data-h]').forEach(function (el) { el.style.height = el.getAttribute('data-h') + '%'; });

  // Sortering og filtrering av ønsker (liste- og kjøpssiden).
  $$('[data-sort-target]').forEach(function (sel) {
    sel.addEventListener('change', function () {
      var root = $(sel.getAttribute('data-sort-target'));
      $$('[data-sortable-view]', root).forEach(function (ul) {
        var items = Array.prototype.slice.call(ul.children);
        var num = function (el, k) { return parseInt(el.getAttribute('data-' + k), 10) || 0; };
        items.sort(function (a, b) {
          switch (sel.value) {
            case 'star': return num(b, 'star') - num(a, 'star') || num(a, 'pos') - num(b, 'pos');
            case 'price-asc': return (num(a, 'price') || 1e9) - (num(b, 'price') || 1e9);
            case 'price-desc': return num(b, 'price') - num(a, 'price');
            default: return num(a, 'pos') - num(b, 'pos');
          }
        });
        items.forEach(function (li) { ul.appendChild(li); });
      });
    });
  });
  $$('[data-filter-open]').forEach(function (cb) {
    cb.addEventListener('change', function () {
      $$('[data-open]', $(cb.getAttribute('data-filter-open'))).forEach(function (li) {
        li.hidden = cb.checked && li.getAttribute('data-open') === '0';
      });
    });
  });

  // Etter «Kjøp hos …»: spør om giveren vil registrere kjøpet.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-buy-prompt]');
    if (!a) return;
    var target = a.getAttribute('data-buy-prompt'), name = a.getAttribute('data-name');
    setTimeout(function () {
      var old = $('.toast');
      if (old) old.remove();
      var t = document.createElement('div');
      t.className = 'toast';
      t.setAttribute('role', 'status');
      t.innerHTML = '<span></span> <a class="btn btn-small"></a> <button type="button" class="linklike small">Lukk</button>';
      t.querySelector('span').textContent = 'Kjøpte du «' + name + '»? Registrer det, så ingen andre kjøper det samme.';
      var link = t.querySelector('a');
      link.href = target;
      link.textContent = 'Registrer kjøpet';
      t.querySelector('button').addEventListener('click', function () { t.remove(); });
      document.body.appendChild(t);
    }, 800);
  });

  // ---- Redigere liste ----

  // Hent navn, pris og bilde når en produktlenke limes inn.
  $$('[data-fetch-link]').forEach(function (input) {
    var form = input.closest('form');
    var api = document.querySelector('[data-fetch-info]');
    if (!api) return;
    var last = input.value;
    var status = $('.fetch-status', form);
    var run = function () {
      var url = input.value.trim();
      if (!url || url === last || !/\w\.\w/.test(url)) return;
      last = url;
      if (status) status.classList.remove('fetch-varsel');
      if (status) status.textContent = 'Henter info fra butikken …';
      var body = new FormData();
      body.set('url', url);
      body.set('csrf', form.querySelector('input[name=csrf]').value);
      fetch(api.getAttribute('data-fetch-info'), { method: 'POST', body: body, credentials: 'same-origin', headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          var name = form.querySelector('[name=navn]'), price = form.querySelector('[name=pris]');
          // Det som ble hentet fra forrige lenke, skal ikke bli stående på en ny vare.
          if (!d.name && name.dataset.auto) { name.value = ''; delete name.dataset.auto; }
          if (!d.price && price.dataset.auto) { price.value = ''; delete price.dataset.auto; }
          if (!d.image && form.querySelector('[name=bilde]').value) {
            form.querySelector('[name=bilde]').value = '';
            if (!form.querySelector('[name=bildefil]').files.length) $('.img-preview', form).hidden = true;
          }
          if (!d.ok) { if (status) status.textContent = d.error || ''; return; }
          if (d.name && (!name.value || name.dataset.auto)) { name.value = d.name; name.dataset.auto = '1'; }
          if (d.price && (!price.value || price.dataset.auto)) { price.value = d.price; price.dataset.auto = '1'; }
          if (d.image) {
            form.querySelector('[name=bilde]').value = d.image;
            var img = $('.img-preview', form);
            img.src = d.image_url;
            img.hidden = false;
          }
          if (status && d.melding) {
            status.classList.add('fetch-varsel');
            status.textContent = d.melding + ' ';
            if (d.tips) {
              var tips = document.createElement('a');
              tips.href = d.tips.url;
              tips.target = '_blank';
              tips.textContent = d.tips.tekst;
              status.appendChild(tips);
            }
            return;
          }
          if (status) status.textContent = 'Fant ' + [d.name ? 'navn' : '', d.price ? 'pris' : '', d.image ? 'bilde' : ''].filter(Boolean).join(', ') + ' ✓';
        })
        .catch(function () { if (status) status.textContent = ''; });
    };
    input.addEventListener('change', run);
    input.addEventListener('paste', function () { setTimeout(run, 50); });
    input.addEventListener('blur', run);
  });

  // Forhåndsvisning av opplastet bilde.
  $$('input[type=file][name=bildefil]').forEach(function (inp) {
    inp.addEventListener('change', function () {
      var img = $('.img-preview', inp.closest('.img-row'));
      if (img && inp.files[0]) { img.src = URL.createObjectURL(inp.files[0]); img.hidden = false; }
    });
  });

  // Hurtigvalg: gavekort, penger, overraskelse.
  $$('[data-kind]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var form = chip.closest('form');
      form.querySelector('[name=type]').value = chip.getAttribute('data-kind');
      var name = form.querySelector('[name=navn]');
      name.value = chip.getAttribute('data-name');
      name.focus();
      name.setSelectionRange(name.value.length, name.value.length);
    });
  });

  // Legg til ønske uten at siden lastes på nytt.
  var addForm = document.querySelector('form[data-ajax-add]');
  var editList = document.querySelector('[data-sortable]');
  if (addForm && editList && window.fetch && window.FormData) {
    addForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = addForm.querySelector('button[type=submit]');
      var status = $('.fetch-status', addForm);
      btn.disabled = true;
      fetch(addForm.action, { method: 'POST', body: new FormData(addForm), credentials: 'same-origin', headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          btn.disabled = false;
          if (!d.ok) { if (status) status.textContent = d.error; return; }
          var tmp = document.createElement('ol');
          tmp.innerHTML = d.html;
          var li = tmp.firstElementChild;
          editList.appendChild(li);
          $$('.edit-item', editList).forEach(function (el, i, all) {
            var down = el.querySelector('button[value=down]'), up = el.querySelector('button[value=up]');
            if (up) up.disabled = i === 0;
            if (down) down.disabled = i === all.length - 1;
          });
          var count = $('[data-item-count]');
          if (count) count.textContent = '(' + d.count + ')';
          var hint = $('.empty-hint');
          if (hint) { hint.hidden = true; if (hint.nextElementSibling) hint.nextElementSibling.hidden = false; }
          addForm.reset();
          addForm.querySelector('[name=bilde]').value = '';
          var prev = $('.img-preview', addForm);
          if (prev) prev.hidden = true;
          $$('[data-auto]', addForm).forEach(function (el) { delete el.dataset.auto; });
          if (status) { status.classList.remove('fetch-varsel'); status.textContent = d.message + ' ✓'; }
          li.classList.add('flash-new');
          addForm.querySelector('[name=lenke]').focus();
        })
        .catch(function () { btn.disabled = false; addForm.submit(); });
    });
  }

  // Dra og slipp for å endre rekkefølgen (pilene virker alltid i tillegg).
  if (editList) {
    var dragged = null;
    var items = function () { return Array.prototype.slice.call(editList.children); };
    var refreshArrows = function () {
      var all = items();
      all.forEach(function (li, i) {
        var up = li.querySelector('button[value=up]'), down = li.querySelector('button[value=down]');
        if (up) up.disabled = i === 0;
        if (down) down.disabled = i === all.length - 1;
      });
    };
    var save = function () {
      var body = new URLSearchParams();
      body.set('do', 'reorder');
      body.set('order', items().map(function (li) { return li.getAttribute('data-id'); }).join(','));
      body.set('csrf', editList.getAttribute('data-csrf'));
      fetch(editList.getAttribute('data-action'), { method: 'POST', body: body, credentials: 'same-origin', headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(); refreshArrows(); })
        .catch(function () { alert('Fikk ikke lagret rekkefølgen. Last siden på nytt og prøv igjen.'); });
    };
    var targetFromPoint = function (y) {
      var all = items().filter(function (li) { return li !== dragged; });
      for (var i = 0; i < all.length; i++) {
        var r = all[i].getBoundingClientRect();
        if (y < r.top + r.height / 2) return all[i];
      }
      return null;
    };
    var clearMarks = function () { items().forEach(function (li) { li.classList.remove('drop-target'); }); };
    editList.addEventListener('pointerdown', function (e) {
      var handle = e.target.closest('.handle');
      if (!handle) return;
      dragged = handle.closest('li');
      dragged.classList.add('dragging');
      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    editList.addEventListener('pointermove', function (e) {
      if (!dragged) return;
      clearMarks();
      var t = targetFromPoint(e.clientY);
      if (t) t.classList.add('drop-target');
    });
    editList.addEventListener('pointerup', function (e) {
      if (!dragged) return;
      var before = items().indexOf(dragged);
      editList.insertBefore(dragged, targetFromPoint(e.clientY));
      var after = items().indexOf(dragged);
      dragged.classList.remove('dragging');
      clearMarks();
      dragged = null;
      if (before !== after) save();
    });
    editList.addEventListener('pointercancel', function () {
      if (!dragged) return;
      dragged.classList.remove('dragging');
      clearMarks();
      dragged = null;
    });
  }

  // Lys/mørk modus: bytt med en gang og husk valget (samme informasjonskapsel som serveren leser).
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-theme-toggle]');
    if (!t) return;
    e.preventDefault();
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    document.cookie = 'ol_tema=' + next + '; path=' + base + '; max-age=31536000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    var meta = $('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#161513' : '#faf8f3');
    $$('[data-theme-toggle]').forEach(function (el) {
      var label = next === 'dark' ? 'Bytt til lys modus' : 'Bytt til mørk modus';
      el.setAttribute('href', '?tema=' + (next === 'dark' ? 'lys' : 'mork'));
      if (el.hasAttribute('data-theme-label')) { el.textContent = next === 'dark' ? 'Lys modus' : 'Mørk modus'; }
      else { el.setAttribute('title', label); el.setAttribute('aria-label', label); }
    });
  });

  // Brukermenyen og mobilmenyen lukkes ved klikk utenfor og med Escape.
  var userMenu = $('.user-menu'), navToggle = $('#nav-t');
  document.addEventListener('click', function (e) {
    if (userMenu && userMenu.open && !userMenu.contains(e.target)) userMenu.open = false;
    if (navToggle && navToggle.checked && !e.target.closest('.top')) navToggle.checked = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (userMenu) userMenu.open = false;
    if (navToggle) navToggle.checked = false;
  });

  // Åpne riktig sammenleggbar del når adressen peker dit (#innstillinger osv.).
  var openFromHash = function () {
    var el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') el.open = true;
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  // Appen på hjemskjermen (gjør også at «Del til Ønskeliste» virker på Android).
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function () {});
  }
})();
