/* ============================================================
   Leser transaksjoner fra skjermbilder og PDF

   - PDF: teksten hentes ut med pdf.js. Er PDF-en et skannet bilde
     uten tekst, leses sidene som bilder.
   - Bilder (skjermbilder fra en app): tekstgjenkjenning med Tesseract.
   Bibliotekene lastes først når de trengs. Selve bildet og PDF-en
   forlater aldri telefonen: alt leses i nettleseren.
   ============================================================ */
const BILDE = (() => {
  const TESSERACT = "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js";
  const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/";

  const lastet = {};
  function skript(url) {
    if (!lastet[url]) lastet[url] = new Promise((ok, feil) => {
      const s = document.createElement("script");
      s.src = url; s.async = true;
      s.onload = ok;
      s.onerror = () => { delete lastet[url]; feil(new Error("Fikk ikke lastet leseren. Sjekk at du er på nett.")); };
      document.head.appendChild(s);
    });
    return lastet[url];
  }

  let pdfjs = null;
  async function hentPdfjs() {
    if (!pdfjs) {
      try { pdfjs = await import(PDFJS + "pdf.min.mjs"); }
      catch (e) { throw new Error("Fikk ikke lastet PDF-leseren. Sjekk at du er på nett."); }
      pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.mjs";
    }
    return pdfjs;
  }

  // Henger noe (dårlig nett), gis det opp etter en stund i stedet for å vente for alltid.
  function medTid(lovnad, sek, tekst) {
    let t;
    return Promise.race([lovnad, new Promise((_, feil) => { t = setTimeout(() => feil(new Error(tekst)), sek * 1000); })]).finally(() => clearTimeout(t));
  }

  let arbeider = null;
  let meld = () => {};
  async function hentArbeider() {
    if (!arbeider) {
      await skript(TESSERACT);
      arbeider = window.Tesseract.createWorker("nor", 1, {
        logger: m => {
          if (m.status === "recognizing text") meld("Leser teksten … " + Math.round(m.progress * 100) + " %");
          else if (/load|initializ/i.test(m.status)) meld("Gjør klar leseren …");
        }
      });
      // Spredt tekst (modus 11) finner beløp som står alene til høyre i appene.
      arbeider = arbeider.then(w => w.setParameters({ tessedit_pageseg_mode: "11" }).then(() => w));
      arbeider = medTid(arbeider, 90, "Leseren ble ikke ferdig lastet. Sjekk at du er på nett, og prøv igjen.")
        .catch(e => { arbeider = null; throw e; });
    }
    return arbeider;
  }

  function erBilde(f) { return /^image\//.test(f.type) || /\.(png|jpe?g|heic|heif|webp|gif)$/i.test(f.name || ""); }
  function erPdf(f) { return f.type === "application/pdf" || /\.pdf$/i.test(f.name || ""); }

  // Gjør bildet om til svart tekst på hvit bunn før lesing. Appene har mørke kort,
  // fargede felt og bakgrunner med fargeoverganger, så terskelen regnes ut for
  // hvert lille område for seg: er området mørkt, er teksten det som er lysere enn
  // omgivelsene, ellers det som er mørkere. Bildet skaleres til ca. 1750 punkter bredt.
  function forbered(kilde, b, h) {
    const skala = Math.max(0.6, Math.min(3, 1750 / b));
    const c = document.createElement("canvas");
    const W = c.width = Math.round(b * skala), H = c.height = Math.round(h * Math.min(skala, 16000 / h));
    const g = c.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    g.drawImage(kilde, 0, 0, W, H);
    const bilde = g.getImageData(0, 0, W, H), p = bilde.data;
    const L = new Uint8Array(W * H);
    for (let i = 0, j = 0; i < L.length; i++, j += 4) L[i] = (77 * p[j] + 150 * p[j + 1] + 29 * p[j + 2]) >> 8;
    const B = W + 1, I = new Uint32Array(B * (H + 1));
    for (let y = 0; y < H; y++) {
      let rad = 0;
      for (let x = 0; x < W; x++) { rad += L[y * W + x]; I[(y + 1) * B + x + 1] = I[y * B + x + 1] + rad; }
    }
    const R = Math.max(8, Math.round(Math.max(W, H) / 40));
    for (let y = 0; y < H; y++) {
      const y0 = Math.max(0, y - R), y1 = Math.min(H, y + R + 1);
      for (let x = 0; x < W; x++) {
        const x0 = Math.max(0, x - R), x1 = Math.min(W, x + R + 1);
        const m = (I[y1 * B + x1] - I[y0 * B + x1] - I[y1 * B + x0] + I[y0 * B + x0]) / ((x1 - x0) * (y1 - y0));
        const v = L[y * W + x], j = (y * W + x) * 4;
        const blekk = m < 128 ? v > m + 30 : v < m - 30;
        p[j] = p[j + 1] = p[j + 2] = blekk ? 0 : 255; p[j + 3] = 255;
      }
    }
    g.putImageData(bilde, 0, 0);
    return c;
  }

  // Setter ordene sammen til linjer etter hvor høyt de står. Store mellomrom
  // (f.eks. mellom et ikon og teksten, eller teksten og beløpet) blir tre mellomrom.
  function linjerFraOrd(data) {
    const ord = [];
    (data.blocks || []).forEach(bl => (bl.paragraphs || []).forEach(pa => (pa.lines || []).forEach(l => (l.words || []).forEach(o => {
      if (o.text && o.text.trim()) ord.push(o);
    }))));
    if (!ord.length) return data.text || "";
    ord.sort((a, b) => (a.bbox.y0 + a.bbox.y1) - (b.bbox.y0 + b.bbox.y1));
    const linjer = [];
    for (const o of ord) {
      const cy = (o.bbox.y0 + o.bbox.y1) / 2, h = o.bbox.y1 - o.bbox.y0;
      const l = linjer.find(l => Math.abs(l.cy - cy) < Math.min(l.h, h) * 0.55);
      if (l) l.ord.push(o); else linjer.push({ cy, h, ord: [o] });
    }
    linjer.sort((a, b) => a.cy - b.cy);
    return linjer.map(l => {
      l.ord.sort((a, b) => a.bbox.x0 - b.bbox.x0);
      let s = "", slutt = null;
      for (const o of l.ord) {
        if (slutt !== null) s += o.bbox.x0 - slutt > l.h * 1.2 ? "   " : " ";
        s += o.text; slutt = o.bbox.x1;
      }
      return s;
    }).join("\n");
  }

  async function tilBilde(f) {
    if (window.createImageBitmap) {
      try { return await createImageBitmap(f); } catch (e) { /* prøv <img> (HEIC i Safari) */ }
    }
    const url = URL.createObjectURL(f);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } catch (e) {
      throw new Error("Bildet kunne ikke åpnes. Prøv et vanlig skjermbilde (PNG eller JPG).");
    } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
  }

  async function ocr(canvas) {
    const w = await hentArbeider();
    const r = await medTid(w.recognize(canvas, {}, { text: true, blocks: true }), 120, "Det tok for lang tid å lese bildet. Prøv igjen.");
    return linjerFraOrd(r.data);
  }

  async function lesBilde(f) {
    meld("Åpner bildet …");
    const img = await tilBilde(f);
    const c = forbered(img, img.width, img.height);
    if (img.close) img.close();
    return await ocr(c);
  }

  // Setter sammen tekstbitene i PDF-en til linjer, sortert ovenfra og ned og fra venstre.
  function linjerFraSide(innhold) {
    const biter = innhold.items.filter(x => x.str && x.str.trim()).map(x => ({ s: x.str, x: x.transform[4], y: x.transform[5], b: x.width || 0, h: Math.abs(x.transform[3]) || 8 }));
    biter.sort((a, b) => b.y - a.y || a.x - b.x);
    const linjer = [];
    for (const bit of biter) {
      const l = linjer.find(l => Math.abs(l.y - bit.y) < Math.max(2, bit.h * 0.45));
      if (l) l.biter.push(bit); else linjer.push({ y: bit.y, biter: [bit] });
    }
    linjer.sort((a, b) => b.y - a.y);
    return linjer.map(l => {
      l.biter.sort((a, b) => a.x - b.x);
      let s = "", slutt = null;
      for (const b of l.biter) {
        if (slutt !== null) s += b.x - slutt > b.h * 1.5 ? "   " : b.x - slutt > b.h * 0.15 ? " " : "";
        s += b.s; slutt = b.x + b.b;
      }
      return s.replace(/\s+$/, "");
    }).join("\n");
  }

  async function lesPdf(f) {
    meld("Åpner PDF-en …");
    const lib = await hentPdfjs();
    const dok = await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()), isEvalSupported: false }).promise;
    const sider = Math.min(dok.numPages, 20);
    let tekst = "";
    for (let n = 1; n <= sider; n++) {
      const side = await dok.getPage(n);
      tekst += linjerFraSide(await side.getTextContent()) + "\n";
    }
    if (tekst.replace(/\s/g, "").length > 40) return tekst;
    // Skannet PDF: les sidene som bilder.
    tekst = "";
    for (let n = 1; n <= Math.min(sider, 6); n++) {
      meld(`Leser side ${n} av ${Math.min(sider, 6)} …`);
      const side = await dok.getPage(n);
      const vp = side.getViewport({ scale: 2 });
      const c = document.createElement("canvas");
      c.width = vp.width; c.height = vp.height;
      await side.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
      tekst += await ocr(forbered(c, c.width, c.height)) + "\n";
    }
    return tekst;
  }

  // Gir teksten i bildet eller PDF-en. fremdrift(tekst) får beskjed underveis.
  async function les(f, fremdrift) {
    meld = fremdrift || (() => {});
    try { return erPdf(f) ? await lesPdf(f) : await lesBilde(f); }
    finally { meld = () => {}; }
  }

  return { les, erBilde, erPdf };
})();
