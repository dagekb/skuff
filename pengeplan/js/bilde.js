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
      arbeider = medTid(arbeider, 90, "Leseren ble ikke ferdig lastet. Sjekk at du er på nett, og prøv igjen.")
        .catch(e => { arbeider = null; throw e; });
    }
    return arbeider;
  }

  function erBilde(f) { return /^image\//.test(f.type) || /\.(png|jpe?g|heic|heif|webp|gif)$/i.test(f.name || ""); }
  function erPdf(f) { return f.type === "application/pdf" || /\.pdf$/i.test(f.name || ""); }

  // Tegner bildet i gråtoner, med mørk tekst på lys bunn (snur mørk modus),
  // og gjør små bilder større. Det gir mye bedre gjenkjenning.
  function forbered(kilde, b, h) {
    const skala = b < 1000 ? Math.min(3, 1400 / b) : b > 2600 ? 2600 / b : 1;
    const c = document.createElement("canvas");
    c.width = Math.round(b * skala); c.height = Math.round(h * skala);
    const g = c.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(kilde, 0, 0, c.width, c.height);
    const bilde = g.getImageData(0, 0, c.width, c.height), p = bilde.data;
    let sum = 0;
    for (let i = 0; i < p.length; i += 4) {
      const l = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
      p[i] = p[i + 1] = p[i + 2] = l; sum += l;
    }
    if (sum / (p.length / 4) < 128) for (let i = 0; i < p.length; i += 4) p[i] = p[i + 1] = p[i + 2] = 255 - p[i];
    g.putImageData(bilde, 0, 0);
    return c;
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
    const r = await medTid(w.recognize(canvas), 120, "Det tok for lang tid å lese bildet. Prøv igjen.");
    return r.data.text || "";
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
