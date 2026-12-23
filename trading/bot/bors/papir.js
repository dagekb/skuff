// Papirbørs: ekte kurser fra Binance, fiktive penger. Kjøp fylles til beste salgskurs (ask) og salg til beste
// kjøpskurs (bid), pluss litt slure, med Binance sine gebyrer og avrundingsregler. Stopp og kursmål ligger «på børsen»
// og sjekkes mot minuttlys, så de fylles selv om boten bare kjøres hvert kvarter.
'use strict';

const M = require('../../js/motor.js');
const standardMarked = require('../marked.js');

class Papirbors {
  constructor(cfg, marked) {
    this.cfg = cfg;
    this.marked = marked || standardMarked;
    this.navn = 'papir';
    this.minutt = {};
  }

  async forbered(syms) {
    this.filtre = await this.marked.hentFiltre(syms);
    this.bok = await this.marked.hentBok(syms);
    this.naa = Date.now();
  }

  pris(sym) { const b = this.bok[sym]; return b ? (b.bud + b.tilbud) / 2 : null; }

  async kjop(sym, usdt) {
    const pris = this.bok[sym].tilbud * (1 + this.cfg.slure);
    return M.simulerKjop(pris, usdt, this.cfg, this.filtre[sym], false);
  }

  async selg(sym, antall) {
    const pris = this.bok[sym].bud * (1 - this.cfg.slure);
    return M.simulerSalg(pris, antall, this.cfg, this.filtre[sym], false);
  }

  // Short (lån og salg av mynter, som Binance Margin): selges til bud, kjøpes tilbake til tilbud.
  async shortSalg(sym, usdt) {
    const pris = this.bok[sym].bud * (1 - this.cfg.slure);
    return M.simulerShort(pris, usdt, this.cfg, this.filtre[sym]);
  }

  async dekk(sym, antall) {
    const pris = this.bok[sym].tilbud * (1 + this.cfg.slure);
    return M.simulerDekk(pris, antall, this.cfg, this.filtre[sym], false);
  }

  // Ordrene «ligger» i tilstanden. Ingenting å sende.
  async beskytt() { return { type: 'papir' }; }
  async flyttStopp(sym, pos) { return pos.beskyttelse || { type: 'papir' }; }
  async avbryt() {}

  // Minuttlys fra og med fra (lukkede), hentet én gang per runde og symbol.
  async minuttLys(sym, fra) {
    const c = this.minutt[sym];
    if (!c || c.fra > fra) {
      const lys = await this.marked.hentLys(sym, '1m', { fra, til: this.naa });
      this.minutt[sym] = { fra, lys: lys.filter(x => x.t + 60000 <= this.naa) };
    }
    return this.minutt[sym].lys;
  }

  // Ble stoppen eller kursmålet truffet i tidsrommet [fra, til)? Minuttet kjøpet skjedde i, telles ikke.
  async sjekkBeskyttelse(sym, pos, fra, til) {
    const start = Math.max(fra, pos.tid);
    if (start >= til) return null;
    const lys = await this.minuttLys(sym, Math.floor(start / 60000) * 60000);
    for (const x of lys) {
      if (x.t < pos.tid || x.t < fra || x.t >= til) continue;
      const tr = M.sjekkStoppMal(pos, x);
      if (!tr) continue;
      const fyll = M.lukkFyll(pos, tr.pris, this.cfg, this.filtre[sym], tr.maker);
      if (fyll) return { fyll, grunn: tr.grunn, tid: x.t + 60000 };
    }
    return null;
  }
}

module.exports = Papirbors;
