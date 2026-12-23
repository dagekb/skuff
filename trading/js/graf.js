// Grafer for trading-dashbordet: linjer (verdiutvikling) og lys (kurs), tegnet på canvas uten bibliotek.
// Trådkors som finner nærmeste tidspunkt, verktøytips med alle serier, piltaster, og en tabell med tallene.
// Fargene leses fra CSS-variabler, så grafen følger lyst og mørkt tema.
(function () {
  'use strict';

  const DPR = () => Math.min(window.devicePixelRatio || 1, 3);
  const MND = ['jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'des'];

  function lagEl(tag, klasse, tekst) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (tekst != null) e.textContent = tekst;
    return e;
  }

  function pene(min, max, antall) {
    if (!isFinite(min) || !isFinite(max)) return [];
    if (min === max) { min -= Math.abs(min) * 0.01 || 1; max += Math.abs(max) * 0.01 || 1; }
    const rå = (max - min) / Math.max(1, antall);
    const mag = Math.pow(10, Math.floor(Math.log10(rå)));
    const steg = [1, 2, 2.5, 5, 10].map(s => s * mag).find(s => s >= rå) || 10 * mag;
    const ut = [];
    for (let v = Math.ceil(min / steg) * steg; v <= max + steg * 1e-9; v += steg) ut.push(+v.toFixed(10));
    return ut;
  }

  function tidTekst(t, spenn) {
    const d = new Date(t);
    const hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0');
    if (spenn < 2 * 864e5) return `${hh}:${mm}`;
    return `${d.getDate()}. ${MND[d.getMonth()]}`;
  }
  // Tidsmerker på hele timer eller hele døgn (lokal tid), med minst ca. 80 punkter mellom.
  function tidsmerker(tMin, tMax, bredde) {
    const T = 36e5, D = 864e5;
    const steg = [T, 2 * T, 3 * T, 6 * T, 12 * T, D, 2 * D, 7 * D, 14 * D, 30 * D, 91 * D, 182 * D, 365 * D, 730 * D];
    const spenn = tMax - tMin;
    const s = steg.find(x => (bredde / (spenn / x)) >= 80) || steg[steg.length - 1];
    const ut = [];
    const d = new Date(tMin);
    if (s < D) { d.setMinutes(0, 0, 0); d.setHours(Math.ceil(d.getHours() / (s / T)) * (s / T)); }
    else if (s >= 30 * D) {
      // Hele måneder, og over et halvt år på faste måneder (januar, juli …), så merkene havner likt hvert år.
      const k = Math.round(s / (30 * D));
      d.setHours(0, 0, 0, 0);
      d.setMonth(Math.ceil((d.getMonth() + (d.getDate() > 1 ? 1 : 0)) / k) * k, 1);
    } else { d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 1); }
    const langt = spenn > 300 * D;
    let forrigeDag = null;
    for (let i = 0; i < 200 && d.getTime() <= tMax; i++) {
      const t = d.getTime();
      if (t >= tMin) {
        const dag = d.toDateString();
        const tekst = s < D && dag === forrigeDag ? `${String(d.getHours()).padStart(2, '0')}:00`
          : langt ? (d.getMonth() === 0 ? String(d.getFullYear()) : `${MND[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`)
          : `${d.getDate()}. ${MND[d.getMonth()]}`;
        ut.push({ t, tekst });
        forrigeDag = dag;
      }
      if (s < D) d.setHours(d.getHours() + s / T);
      else if (s >= 30 * D) d.setMonth(d.getMonth() + Math.round(s / (30 * D)), 1);
      else d.setDate(d.getDate() + s / D);
    }
    return ut;
  }

  // Med årstall når det ikke er i år. Hele døgn (midnatt) vises uten klokkeslett.
  function fullTid(t) {
    const d = new Date(t);
    const aar = d.getFullYear() !== new Date().getFullYear() ? ` ${d.getFullYear()}` : '';
    const kl = d.getHours() || d.getMinutes() ? ` ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : '';
    return `${d.getDate()}. ${MND[d.getMonth()]}${aar}${kl}`;
  }

  function Graf(beholder, valg) {
    this.b = beholder;
    this.valg = Object.assign({ hoyde: 260, yFormat: v => v.toLocaleString('nb-NO'), tabell: true, navn: 'Graf' }, valg);
    this.data = null;
    this.peker = null;
    beholder.classList.add('graf');
    this.forklaring = lagEl('div', 'graf-forklaring');
    this.flate = lagEl('div', 'graf-flate');
    this.lerret = lagEl('canvas');
    this.lerret.tabIndex = 0;
    this.lerret.setAttribute('role', 'img');
    this.lerret.setAttribute('aria-label', this.valg.navn);
    this.tips = lagEl('div', 'graf-tips');
    this.tips.hidden = true;
    this.flate.append(this.lerret, this.tips);
    this.flate.style.height = this.valg.hoyde + 'px';
    beholder.append(this.forklaring, this.flate);
    if (this.valg.tabell) {
      this.detaljer = lagEl('details', 'graf-tabell');
      this.detaljer.append(lagEl('summary', null, 'Vis tallene som tabell'));
      this.detaljer.addEventListener('toggle', () => this.detaljer.open && this.tegnTabell());
      beholder.append(this.detaljer);
    }
    const tegn = () => this.tegn();
    new ResizeObserver(tegn).observe(this.flate);
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', tegn);
    new MutationObserver(tegn).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
    this.lerret.addEventListener('pointermove', e => {
      if (this.dra && this.valg.vedDra) {
        const s = this.dra.skala;
        this.valg.vedDra({ type: 'flytt', t: s.tFra(e.offsetX), dt: s.tFra(e.offsetX) - s.tFra(this.dra.x) });
      }
      this.settPeker(this.nærmeste(e.offsetX));
    });
    // Dra i grafen (valg.vedDra): t er tiden under pekeren, dt hvor langt man har dratt (i tid, med skalaen fra starten).
    if (this.valg.vedDra) {
      this.lerret.style.touchAction = 'pan-y';
      this.lerret.style.cursor = 'grab';
      this.lerret.addEventListener('pointerdown', e => {
        if (!this.skala) return;
        this.dra = { x: e.offsetX, skala: Object.assign({}, this.skala) };
        this.lerret.setPointerCapture(e.pointerId);
        this.lerret.style.cursor = 'grabbing';
        this.valg.vedDra({ type: 'ned', t: this.skala.tFra(e.offsetX), dt: 0 });
      });
      const slipp = () => { this.dra = null; this.lerret.style.cursor = 'grab'; };
      this.lerret.addEventListener('pointerup', slipp);
      this.lerret.addEventListener('pointercancel', slipp);
    }
    this.lerret.addEventListener('pointerleave', () => { this.settPeker(null); });
    this.lerret.addEventListener('blur', () => this.settPeker(null));
    this.lerret.addEventListener('keydown', e => {
      const n = this.tider().length;
      if (!n) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const i = this.peker == null ? n - 1 : this.peker + (e.key === 'ArrowLeft' ? -1 : 1);
        this.settPeker(Math.max(0, Math.min(n - 1, i)));
      }
      if (e.key === 'Escape') this.settPeker(null);
    });
  }

  Graf.prototype.farge = function (navn) {
    return getComputedStyle(this.b).getPropertyValue(navn).trim() || '#888';
  };

  // data = { serier: [{ navn, type: 'linje'|'lys', farge: '--var', data: [[t, v]] eller [{t,o,h,l,c}], flate, endeTekst }],
  //          referanser: [{ verdi, navn }], markorer: [{ t, verdi, type: 'kjop'|'selg', tekst }],
  //          tMin, tMax (fast tidsakse), lysMs (lengden på ett lys), naa (loddrett linje ved et tidspunkt),
  //          soner: [{ fra, til }] (skravert bakgrunn, f.eks. mens boten eier mynten),
  //          hendelser: [{ t, tekst, kort, minst }] (loddrett stiplet linje med kort tekst øverst, f.eks. nyttår med uttak;
  //          minst brukes når kort ikke får plass, tekst står i verktøytipset), hendelsenavn (i forklaringen) }
  Graf.prototype.sett = function (data) {
    const før = this.tider().length;
    this.data = data;
    if (this.peker != null && this.tider().length !== før) this.peker = null;
    this.forklaring.textContent = '';
    for (const s of data.serier) {
      const rad = lagEl('span', 'graf-nokkel');
      const n = lagEl('i', s.type === 'lys' ? 'nokkel-lys' : 'nokkel-linje' + (s.stiplet ? ' stiplet' : ''));
      n.style.setProperty('--f', `var(${s.farge})`);
      rad.append(n, document.createTextNode(s.navn));
      this.forklaring.append(rad);
    }
    if ((data.soner || []).length) {
      const rad = lagEl('span', 'graf-nokkel');
      rad.append(lagEl('i', 'nokkel-sone'), document.createTextNode(data.sonenavn || 'Sone'));
      this.forklaring.append(rad);
    }
    if ((data.hendelser || []).length) {
      const rad = lagEl('span', 'graf-nokkel');
      rad.append(lagEl('i', 'nokkel-hendelse'), document.createTextNode(data.hendelsenavn || 'Hendelse'));
      this.forklaring.append(rad);
    }
    if ((data.markorer || []).length) {
      for (const [k, tekst] of [['kjop', 'Kjøp'], ['selg', 'Salg']]) {
        const rad = lagEl('span', 'graf-nokkel');
        rad.append(lagEl('i', 'nokkel-' + k), document.createTextNode(tekst));
        this.forklaring.append(rad);
      }
    }
    this.tegn();
    if (this.detaljer && this.detaljer.open) this.tegnTabell();
  };

  Graf.prototype.tider = function () {
    const s = this.data && this.data.serier[0];
    if (!s) return [];
    return s.data.map(p => (Array.isArray(p) ? p[0] : p.t));
  };

  Graf.prototype.nærmeste = function (x) {
    const t = this.tider();
    if (!t.length || !this.skala) return null;
    const mål = this.skala.tFra(x);
    let lo = 0, hi = t.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (t[m] < mål) lo = m; else hi = m; }
    return Math.abs(t[lo] - mål) <= Math.abs(t[hi] - mål) ? lo : hi;
  };

  Graf.prototype.settPeker = function (i) {
    if (i === this.peker) return;
    this.peker = i;
    this.tegn();
  };

  Graf.prototype.tegn = function () {
    const c = this.lerret, f = this.flate;
    const B = f.clientWidth, H = f.clientHeight;
    if (!B || !H) return;
    const dpr = DPR();
    if (c.width !== Math.round(B * dpr) || c.height !== Math.round(H * dpr)) {
      c.width = Math.round(B * dpr); c.height = Math.round(H * dpr);
      c.style.width = B + 'px'; c.style.height = H + 'px';
    }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, B, H);
    const d = this.data;
    const F = {
      tekst: this.farge('--fg'), svak: this.farge('--muted'), rutenett: this.farge('--graf-rutenett'),
      akse: this.farge('--graf-akse'), flate: this.farge('--card')
    };
    g.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
    if (!d || !d.serier.length || !d.serier[0].data.length) {
      g.fillStyle = F.svak; g.textAlign = 'center';
      g.fillText(this.valg.tom || 'Ingen data ennå', B / 2, H / 2);
      this.skala = null; this.tips.hidden = true;
      return;
    }

    // Skala
    const tider = this.tider();
    const t0 = tider[0], t1 = tider[tider.length - 1];
    let ymin = Infinity, ymax = -Infinity;
    for (const s of d.serier) for (const p of s.data) {
      if (Array.isArray(p)) { if (p[1] != null) { ymin = Math.min(ymin, p[1]); ymax = Math.max(ymax, p[1]); } }
      else { ymin = Math.min(ymin, p.l); ymax = Math.max(ymax, p.h); }
    }
    for (const r of d.referanser || []) { ymin = Math.min(ymin, r.verdi); ymax = Math.max(ymax, r.verdi); }
    const luft = (ymax - ymin) * 0.08 || Math.abs(ymax) * 0.01 || 1;
    ymin -= luft; ymax += luft;
    const ticks = pene(ymin, ymax, Math.max(3, Math.floor(H / 55)));
    const steg = ticks.length > 1 ? ticks[1] - ticks[0] : null;
    g.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
    const yBredde = Math.max(...ticks.map(v => g.measureText(this.valg.yFormat(v, steg)).width)) + 10;
    const høyreLuft = d.serier.some(s => s.endeTekst) ? 64 : 12;
    const P = { v: 8, h: høyreLuft, o: (d.hendelser || []).length ? 32 : 10, n: 26 };
    const X0 = P.v + yBredde, X1 = B - P.h, Y0 = P.o, Y1 = H - P.n;
    const spennT = Math.max(1, t1 - t0);
    const bandT = tider.length > 1 ? spennT / (tider.length - 1) : 1;
    const harLys = d.serier.some(s => s.type === 'lys');
    const lysT = d.lysMs || bandT;
    const tMin = d.tMin != null ? d.tMin : t0 - (harLys ? lysT / 2 : 0), tMax = d.tMax != null ? d.tMax : t1 + (harLys ? lysT / 2 : 0);
    const xAv = t => X0 + ((t - tMin) / (tMax - tMin)) * (X1 - X0);
    const yAv = v => Y1 - ((v - ymin) / (ymax - ymin)) * (Y1 - Y0);
    this.skala = { tFra: x => tMin + ((x - X0) / (X1 - X0)) * (tMax - tMin) };

    // Rutenett og akser
    g.lineWidth = 1;
    g.textAlign = 'right'; g.textBaseline = 'middle';
    for (const v of ticks) {
      const y = Math.round(yAv(v)) + 0.5;
      if (y < Y0 - 1 || y > Y1 + 1) continue;
      g.strokeStyle = F.rutenett; g.beginPath(); g.moveTo(X0, y); g.lineTo(X1, y); g.stroke();
      g.fillStyle = F.svak; g.fillText(this.valg.yFormat(v, steg), X0 - 6, y);
    }
    g.strokeStyle = F.akse; g.beginPath(); g.moveTo(X0, Y1 + 0.5); g.lineTo(X1, Y1 + 0.5); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'top';
    for (const t of tidsmerker(tMin, tMax, X1 - X0)) {
      const x = xAv(t.t);
      if (x < X0 + 18 || x > X1 - 18) continue;
      g.fillStyle = F.svak; g.fillText(t.tekst, x, Y1 + 7);
    }

    // Referanselinjer (stopp, kursmål, startkapital): stiplet, svak farge. Navn og tall tegnes etter dataene.
    g.save();
    g.setLineDash([6, 4]); g.lineWidth = 1.5; g.strokeStyle = F.svak;
    for (const r of d.referanser || []) {
      const y = yAv(r.verdi);
      g.beginPath(); g.moveTo(X0, y); g.lineTo(X1, y); g.stroke();
    }
    g.restore();

    g.save();
    g.beginPath(); g.rect(X0, Y0 - 4, X1 - X0, Y1 - Y0 + 8); g.clip();

    // Soner: svak skravering bak dataene (skrå streker, så de ikke bare skilles på farge)
    if ((d.soner || []).length) {
      const farge = this.farge('--graf-linje');
      for (const z of d.soner) {
        const xa = Math.max(X0, xAv(z.fra)), xb = Math.min(X1, xAv(z.til));
        if (xb <= xa) continue;
        g.save();
        g.beginPath(); g.rect(xa, Y0, xb - xa, Y1 - Y0); g.clip();
        g.globalAlpha = 0.07; g.fillStyle = farge; g.fillRect(xa, Y0, xb - xa, Y1 - Y0);
        g.globalAlpha = 0.18; g.strokeStyle = farge; g.lineWidth = 1;
        g.beginPath();
        for (let x = xa - (Y1 - Y0); x < xb; x += 10) { g.moveTo(x, Y1); g.lineTo(x + (Y1 - Y0), Y0); }
        g.stroke();
        g.restore();
      }
    }

    // Hendelser (f.eks. nyttår): loddrette stiplede linjer bak dataene. Teksten tegnes etter dataene.
    if ((d.hendelser || []).length) {
      g.save();
      g.setLineDash([3, 4]); g.lineWidth = 1; g.strokeStyle = F.svak;
      for (const h of d.hendelser) {
        if (h.t < tMin || h.t > tMax) continue;
        const x = Math.round(xAv(h.t)) + 0.5;
        g.beginPath(); g.moveTo(x, Y0 - 3); g.lineTo(x, Y1); g.stroke();
      }
      g.restore();
    }

    // Lys: hule når kursen steg, fylte når den falt (ikke bare farge som skiller)
    for (const s of d.serier.filter(s => s.type === 'lys')) {
      const bredde = Math.max(1, Math.min(9, (lysT / (tMax - tMin)) * (X1 - X0) * 0.62));
      const opp = this.farge('--graf-opp'), ned = this.farge('--graf-ned');
      for (const p of s.data) {
        const x = Math.round(xAv(p.t)) + 0.5;
        const steg = p.c >= p.o, farge = steg ? opp : ned;
        g.strokeStyle = farge; g.lineWidth = 1;
        g.beginPath(); g.moveTo(x, yAv(p.h)); g.lineTo(x, yAv(Math.max(p.o, p.c))); g.moveTo(x, yAv(Math.min(p.o, p.c))); g.lineTo(x, yAv(p.l)); g.stroke();
        const yt = yAv(Math.max(p.o, p.c)), yb = yAv(Math.min(p.o, p.c));
        const h = Math.max(1, yb - yt);
        if (steg) {
          g.fillStyle = F.flate; g.fillRect(x - bredde / 2, yt, bredde, h);
          g.lineWidth = 1.25; g.strokeRect(x - bredde / 2 + 0.5, yt + 0.5, Math.max(0, bredde - 1), Math.max(0, h - 1));
        } else {
          g.fillStyle = farge; g.fillRect(x - bredde / 2, yt, bredde, h);
        }
      }
    }

    // Linjer
    for (const s of d.serier.filter(s => s.type !== 'lys')) {
      const farge = this.farge(s.farge);
      const pkt = s.data.filter(p => p[1] != null);
      if (!pkt.length) continue;
      if (s.flate) {
        g.globalAlpha = 0.1; g.fillStyle = farge; g.beginPath();
        g.moveTo(xAv(pkt[0][0]), Y1);
        for (const p of pkt) g.lineTo(xAv(p[0]), yAv(p[1]));
        g.lineTo(xAv(pkt[pkt.length - 1][0]), Y1); g.closePath(); g.fill(); g.globalAlpha = 1;
      }
      g.strokeStyle = farge; g.lineWidth = 2; g.lineJoin = 'round'; g.lineCap = s.stiplet ? 'butt' : 'round';
      g.setLineDash(s.stiplet ? [6, 4] : []);
      g.beginPath();
      pkt.forEach((p, i) => (i ? g.lineTo(xAv(p[0]), yAv(p[1])) : g.moveTo(xAv(p[0]), yAv(p[1]))));
      g.stroke();
      g.setLineDash([]);
    }

    // Kjøp (trekant opp) og salg (trekant ned) med ring i flatefargen
    for (const m of d.markorer || []) {
      if (m.t < tMin || m.t > tMax) continue;
      const x = xAv(m.t), y = yAv(m.verdi), r = 6;
      g.beginPath();
      if (m.type === 'kjop') { g.moveTo(x, y - r); g.lineTo(x + r, y + r * 0.8); g.lineTo(x - r, y + r * 0.8); }
      else { g.moveTo(x, y + r); g.lineTo(x + r, y - r * 0.8); g.lineTo(x - r, y - r * 0.8); }
      g.closePath();
      g.lineWidth = 2; g.strokeStyle = F.flate; g.stroke();
      g.fillStyle = F.tekst; g.fill();
    }
    g.restore();

    // Teksten til hendelsene øverst i grafen, sentrert på linjen. Får den ikke plass, brukes den korteste, ellers hoppes den over.
    if ((d.hendelser || []).length) {
      g.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      // Samme form for alle: den lange på én linje hvis alle får plass, ellers den korte, og ellers den korte vekselvis
      // på to linjer. Det som fortsatt ikke får plass, hoppes over.
      const synlige = d.hendelser.filter(h => h.t >= tMin && h.t <= tMax && (h.kort || h.minst));
      const plasser = (felt, rader) => {
        const hoyre = [-Infinity, -Infinity], ut = [];
        let alle = true;
        synlige.forEach((h, i) => {
          const rad = rader === 2 ? i % 2 : 0;
          const tekst = h[felt] || h.kort || h.minst, bt = g.measureText(tekst).width + 6;
          const xa = Math.max(X0 - 4, Math.min(X1 + 4 - bt, xAv(h.t) - bt / 2));
          if (xa < hoyre[rad] + 3) { alle = false; return; }
          ut.push([tekst, xa + bt / 2, rader === 2 ? (rad ? Y0 - 10 : Y0 - 23) : Y0 - 14]);
          hoyre[rad] = xa + bt;
        });
        return { ut, alle };
      };
      let valgt = plasser('kort', 1);
      if (!valgt.alle) valgt = plasser('minst', 1);
      if (!valgt.alle) valgt = plasser('minst', 2);
      g.fillStyle = F.tekst;
      for (const [tekst, x, y] of valgt.ut) g.fillText(tekst, x, y);
    }

    // Navn og tall på referanselinjene. Ligger to for tett, flyttes den ene ned under linjen.
    g.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
    g.textAlign = 'left'; g.textBaseline = 'middle';
    const etiketter = [];
    for (const r of (d.referanser || []).slice().sort((a, b) => b.verdi - a.verdi)) {
      const y = yAv(r.verdi);
      let ly = y - 10;
      if (etiketter.some(e => Math.abs(e - ly) < 15)) ly = y + 10;
      if (etiketter.some(e => Math.abs(e - ly) < 15)) continue;
      etiketter.push(ly);
      const tekst = `${r.navn} ${this.valg.yFormat(r.verdi)}`;
      const bt = g.measureText(tekst).width + 8;
      g.fillStyle = F.flate; g.globalAlpha = 0.9; g.fillRect(X0 + 4, ly - 7, bt, 14); g.globalAlpha = 1;
      g.fillStyle = F.svak; g.fillText(tekst, X0 + 8, ly);
    }

    // Verdien i enden av linjene
    g.font = '600 11px system-ui, -apple-system, "Segoe UI", sans-serif';
    g.textAlign = 'left'; g.textBaseline = 'middle';
    const brukt = [];
    for (const s of d.serier.filter(s => s.endeTekst && s.type !== 'lys')) {
      const p = s.data.filter(q => q[1] != null).pop();
      if (!p) continue;
      const x = xAv(p[0]), y = yAv(p[1]);
      g.fillStyle = this.farge(s.farge);
      g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill();
      g.lineWidth = 2; g.strokeStyle = F.flate; g.stroke();
      if (brukt.some(b => Math.abs(b - y) < 14)) continue;
      brukt.push(y);
      g.fillStyle = F.tekst;
      g.fillText(s.endeTekst(p[1]), x + 8, y);
    }

    // «Nå»: tidspunktet man har spolt til, som en heltrukken linje med punkt på linjene
    if (d.naa != null && d.naa >= tMin && d.naa <= tMax) {
      const x = Math.round(xAv(d.naa)) + 0.5;
      g.strokeStyle = F.tekst; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, Y0); g.lineTo(x, Y1); g.stroke();
      for (const s of d.serier.filter(s => s.type !== 'lys')) {
        const pkt = s.data.filter(p => p[1] != null);
        let i = 0;
        while (i < pkt.length - 1 && pkt[i + 1][0] <= d.naa) i++;
        const a = pkt[i], b = pkt[i + 1];
        if (!a || a[0] > d.naa) continue;
        const v = b ? a[1] + ((b[1] - a[1]) * (d.naa - a[0])) / Math.max(1, b[0] - a[0]) : a[1];
        g.fillStyle = this.farge(s.farge); g.beginPath(); g.arc(x, yAv(v), 5, 0, 7); g.fill();
        g.lineWidth = 2; g.strokeStyle = F.flate; g.stroke();
      }
    }

    // Trådkors og verktøytips
    if (this.peker != null && tider[this.peker] != null) {
      const t = tider[this.peker], x = Math.round(xAv(t)) + 0.5;
      g.strokeStyle = F.akse; g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, Y0); g.lineTo(x, Y1); g.stroke();
      for (const s of d.serier.filter(s => s.type !== 'lys')) {
        const p = s.data[this.peker];
        if (!p || p[1] == null) continue;
        g.fillStyle = this.farge(s.farge); g.beginPath(); g.arc(x, yAv(p[1]), 4, 0, 7); g.fill();
        g.lineWidth = 2; g.strokeStyle = F.flate; g.stroke();
      }
      this.visTips(this.peker, x, B);
    } else this.tips.hidden = true;
  };

  Graf.prototype.visTips = function (i, x, B) {
    const d = this.data, tips = this.tips;
    tips.textContent = '';
    const t = this.tider()[i];
    tips.append(lagEl('div', 'tips-tid', fullTid(t)));
    for (const s of d.serier) {
      const p = s.data[i];
      if (!p) continue;
      if (s.type === 'lys') {
        for (const [n, v] of [['Åpning', p.o], ['Høy', p.h], ['Lav', p.l], ['Slutt', p.c]]) {
          const rad = lagEl('div', 'tips-rad');
          rad.append(lagEl('b', null, this.valg.yFormat(v)), lagEl('span', null, n));
          tips.append(rad);
        }
      } else if (p[1] != null) {
        const rad = lagEl('div', 'tips-rad');
        const n = lagEl('i', 'nokkel-linje'); n.style.setProperty('--f', `var(${s.farge})`);
        rad.append(n, lagEl('b', null, this.valg.yFormat(p[1])), lagEl('span', null, s.navn));
        tips.append(rad);
      }
    }
    const tider = this.tider();
    const fra = tider[i] - (i > 0 ? (tider[i] - tider[i - 1]) / 2 : 0), til = tider[i] + (i < tider.length - 1 ? (tider[i + 1] - tider[i]) / 2 : 0);
    for (const m of d.markorer || []) {
      if (m.t >= fra && m.t < til) tips.append(lagEl('div', 'tips-handel', m.tekst));
    }
    for (const h of d.hendelser || []) {
      if (h.t >= fra && h.t < til && h.tekst) tips.append(lagEl('div', 'tips-handel', h.tekst));
    }
    tips.hidden = false;
    const w = tips.offsetWidth;
    tips.style.left = (x + 14 + w > B ? x - 14 - w : x + 14) + 'px';
    tips.style.top = '8px';
  };

  Graf.prototype.tegnTabell = function () {
    const d = this.data;
    const gammel = this.detaljer.querySelector('.tabell-ramme');
    if (gammel) gammel.remove();
    if (!d || !d.serier.length) return;
    const ramme = lagEl('div', 'tabell-ramme');
    const tab = lagEl('table', 'tabell');
    const hode = lagEl('tr');
    hode.append(lagEl('th', null, 'Tid'));
    for (const s of d.serier) {
      if (s.type === 'lys') ['Åpning', 'Høy', 'Lav', 'Slutt'].forEach(n => hode.append(lagEl('th', 'tall', n)));
      else hode.append(lagEl('th', 'tall', s.navn));
    }
    tab.append(hode);
    const tider = this.tider();
    const steg = Math.max(1, Math.ceil(tider.length / 60));
    for (let i = tider.length - 1; i >= 0; i -= steg) {
      const tr = lagEl('tr');
      tr.append(lagEl('td', null, fullTid(tider[i])));
      for (const s of d.serier) {
        const p = s.data[i];
        if (s.type === 'lys') [p.o, p.h, p.l, p.c].forEach(v => tr.append(lagEl('td', 'tall', this.valg.yFormat(v))));
        else tr.append(lagEl('td', 'tall', p && p[1] != null ? this.valg.yFormat(p[1]) : '–'));
      }
      tab.append(tr);
    }
    ramme.append(tab);
    this.detaljer.append(ramme);
  };

  window.GRAF = { lag: (beholder, valg) => new Graf(beholder, valg), fullTid, tidTekst };
})();
