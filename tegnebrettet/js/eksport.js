// Filer ut av Tegnebrettet: PNG, PDF, GIF, video og zip. Alt lages på enheten, uten biblioteker.
const EKSPORT = (() => {
  const enc = new TextEncoder();
  const samle = deler => { let n = 0; for (const d of deler) n += d.length; const u = new Uint8Array(n); n = 0; for (const d of deler) { u.set(d, n); n += d.length; } return u; };
  const blobAv = (c, slag = "image/png", k) => new Promise((ja, nei) => c.toBlob(b => b ? ja(b) : nei(new Error("Bildet ble tomt")), slag, k));
  const filnavn = (s, reserve = "tegning") => (String(s || "").trim().replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim() || reserve).slice(0, 60);

  // ---------- Zip uten komprimering (PNG og JPEG er alt komprimert) ----------
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  // Bygger zip-filen én fil om gangen. Hver fil gjøres om til en Blob med en gang, så ikke alt ligger i minnet samtidig.
  function zipper() {
    const deler = [], liste = [], brukt = new Set(); let pos = 0;
    return {
      legg({ navn: onsket, data, tid: naar }) {
        let navn = onsket; for (let n = 2; brukt.has(navn.toLowerCase()); n++) navn = onsket.replace(/(\.\w+)$/, ` ${n}$1`);
        brukt.add(navn.toLowerCase());
        const nb = enc.encode(navn), d = new Date(naar || Date.now()), k = crc(data);
        const tid = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, dag = Math.max(0, d.getFullYear() - 1980) << 9 | d.getMonth() + 1 << 5 | d.getDate();
        const felles = v => { v.u16(20); v.u16(0x0800); v.u16(0); v.u16(tid); v.u16(dag); v.u32(k); v.u32(data.length); v.u32(data.length); v.u16(nb.length); v.u16(0); };
        const h = skriver(30); h.u32(0x04034b50); felles(h);
        const s = skriver(46); s.u32(0x02014b50); s.u16(20); felles(s); s.u16(0); s.u16(0); s.u16(0); s.u32(0); s.u32(pos);
        deler.push(new Blob([h.u, nb, data])); liste.push(s.u, nb); pos += 30 + nb.length + data.length;
      },
      ferdig() {
        const midt = samle(liste), e = skriver(22);
        e.u32(0x06054b50); e.u16(0); e.u16(0); e.u16(liste.length / 2); e.u16(liste.length / 2); e.u32(midt.length); e.u32(pos); e.u16(0);
        return new Blob([...deler, midt, e.u], { type: "application/zip" });
      }
    };
  }
  const zip = filer => { const z = zipper(); filer.forEach(z.legg); return z.ferdig(); };
  // Leser en zip-fil: gir [{ navn, hent() }]. Klarer både våre egne og filer som er pakket på nytt på en PC.
  async function lesZip(blob) {
    const hale = new DataView(await blob.slice(Math.max(0, blob.size - 66000)).arrayBuffer()); let e = hale.byteLength - 22;
    while (e >= 0 && hale.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error("Dette er ikke en zip-fil");
    const n = hale.getUint16(e + 10, true), str = hale.getUint32(e + 12, true), fra = hale.getUint32(e + 16, true), buf = await blob.slice(fra, fra + str).arrayBuffer(), v = new DataView(buf), ut = [];
    for (let i = 0, p = 0; i < n && v.getUint32(p, true) === 0x02014b50; i++) {
      const maate = v.getUint16(p + 10, true), lengde = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), start = v.getUint32(p + 42, true);
      ut.push({
        navn: new TextDecoder().decode(new Uint8Array(buf, p + 46, nl)),
        async hent() {
          const h = new DataView(await blob.slice(start, start + 30).arrayBuffer()), a = start + 30 + h.getUint16(26, true) + h.getUint16(28, true), d = blob.slice(a, a + lengde);
          if (!maate) return new Uint8Array(await d.arrayBuffer());
          return new Uint8Array(await new Response(d.stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
        }
      });
      p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    return ut;
  }
  function skriver(n) { const u = new Uint8Array(n), v = new DataView(u.buffer); let i = 0; return { u, u16(x) { v.setUint16(i, x, true); i += 2; }, u32(x) { v.setUint32(i, x >>> 0, true); i += 4; } }; }

  // ---------- PDF: én JPEG per side ----------
  // sider: [{ jpg: Uint8Array, b, h }] i piksler. Papiret blir A4, stående eller liggende etter bildet.
  function pdf(sider, tittel = "Bildebok") {
    const deler = [], xref = []; let pos = 0;
    const ut = d => { const u = typeof d === "string" ? enc.encode(d) : d; deler.push(u); pos += u.length; };
    const obj = (n, t, data) => { xref[n] = pos; ut(`${n} 0 obj\n${t}`); if (data) { ut("\nstream\n"); ut(data); ut("\nendstream"); } ut("\nendobj\n"); };
    const u16 = [..."\ufeff" + tittel].flatMap(c => { const k = c.codePointAt(0); return k > 0xffff ? [] : [k]; }).map(k => k.toString(16).padStart(4, "0")).join("");
    ut("%PDF-1.4\n"); ut(new Uint8Array([37, 226, 227, 207, 211, 10]));
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, `<< /Type /Pages /Count ${sider.length} /Kids [${sider.map((_, i) => `${4 + i * 3} 0 R`).join(" ")}] >>`);
    obj(3, `<< /Title <${u16}> /Producer (Tegnebrettet) >>`);
    sider.forEach((s, i) => {
      const n = 4 + i * 3, [B, H] = s.b >= s.h ? [841.89, 595.28] : [595.28, 841.89], k = Math.min(B / s.b, H / s.h), b = s.b * k, h = s.h * k;
      const inn = `q ${b.toFixed(2)} 0 0 ${h.toFixed(2)} ${((B - b) / 2).toFixed(2)} ${((H - h) / 2).toFixed(2)} cm /B Do Q`;
      obj(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${B} ${H}] /Resources << /XObject << /B ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R >>`);
      obj(n + 1, `<< /Length ${inn.length} >>`, inn);
      obj(n + 2, `<< /Type /XObject /Subtype /Image /Width ${s.b} /Height ${s.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${s.jpg.length} >>`, s.jpg);
    });
    const start = pos, antall = 4 + sider.length * 3;
    ut(`xref\n0 ${antall}\n0000000000 65535 f \n` + Array.from({ length: antall - 1 }, (_, i) => String(xref[i + 1]).padStart(10, "0") + " 00000 n \n").join(""));
    ut(`trailer\n<< /Size ${antall} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${start}\n%%EOF\n`);
    return new Blob(deler, { type: "application/pdf" });
  }

  // ---------- GIF ----------
  // Felles fargekart for alle bildene (median-kutt), og LZW skrevet selv
  function fargekart(bilder, maks = 256) {
    const tell = new Map();
    for (const d of bilder) for (let i = 0; i < d.length; i += 4 * 3) { const k = (d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | d[i + 2] >> 3; tell.set(k, (tell.get(k) || 0) + 1); }
    let bokser = [[...tell].map(([k, n]) => [k >> 10, k >> 5 & 31, k & 31, n])];
    const bredde = b => { let best = [0, 0]; for (let c = 0; c < 3; c++) { let lo = 32, hi = -1; for (const p of b) { if (p[c] < lo) lo = p[c]; if (p[c] > hi) hi = p[c]; } if (hi - lo > best[0]) best = [hi - lo, c]; } return best; };
    while (bokser.length < maks) {
      let v = -1, best = 0, akse = 0;
      bokser.forEach((b, i) => { if (b.length < 2) return; const [w, c] = bredde(b), n = b.reduce((s, p) => s + p[3], 0), p = w * Math.pow(n, .35); if (p > best) { best = p; v = i; akse = c; } });
      if (v < 0) break;
      const b = bokser[v].sort((p, q) => p[akse] - q[akse]), sum = b.reduce((s, p) => s + p[3], 0); let a = 0, i = 0;
      while (i < b.length - 1 && (a += b[i][3]) < sum / 2) i++;
      const del = Math.max(1, Math.min(b.length - 1, i + (i === 0 ? 1 : 0)));
      bokser.splice(v, 1, b.slice(0, del), b.slice(del));
    }
    const pal = bokser.map(b => { let r = 0, g = 0, l = 0, n = 0; for (const p of b) { r += p[0] * p[3]; g += p[1] * p[3]; l += p[2] * p[3]; n += p[3]; } return [r, g, l].map(x => { const v = Math.round(x / n); return v << 3 | v >> 2; }); });
    const hurtig = new Int16Array(32768).fill(-1);
    const naer = (r, g, b) => {
      const k = (r >> 3) << 10 | (g >> 3) << 5 | b >> 3; if (hurtig[k] >= 0) return hurtig[k];
      let best = 1e9, v = 0; for (let i = 0; i < pal.length; i++) { const p = pal[i], d = (p[0] - r) ** 2 * 2 + (p[1] - g) ** 2 * 4 + (p[2] - b) ** 2; if (d < best) { best = d; v = i; } }
      return hurtig[k] = v;
    };
    return { pal, naer };
  }
  function lzw(px, bits) {
    const ut = []; let blokk = [], ak = 0, n = 0, kb = bits + 1, neste = (1 << bits) + 2;
    const CLEAR = 1 << bits, SLUTT = CLEAR + 1;
    let tab = new Map();
    const byte = b => { blokk.push(b); if (blokk.length === 255) { ut.push(255, ...blokk); blokk = []; } };
    const kode = k => { ak |= k << n; n += kb; while (n >= 8) { byte(ak & 255); ak >>>= 8; n -= 8; } };
    kode(CLEAR);
    let for_ = px[0];
    for (let i = 1; i < px.length; i++) {
      const c = px[i], k = for_ << 8 | c, f = tab.get(k);
      if (f !== undefined) { for_ = f; continue; }
      kode(for_);
      if (neste < 4096) { tab.set(k, neste++); if (neste - 1 === 1 << kb && kb < 12) kb++; }
      else { kode(CLEAR); tab = new Map(); neste = CLEAR + 2; kb = bits + 1; }
      for_ = c;
    }
    kode(for_); kode(SLUTT); if (n > 0) byte(ak & 255);
    if (blokk.length) ut.push(blokk.length, ...blokk);
    ut.push(0);
    return new Uint8Array(ut);
  }
  // bilder: lerreter i samme størrelse. ms: tid per bilde.
  async function gif(bilder, ms, fremdrift) {
    const b = bilder[0].width, h = bilder[0].height, data = bilder.map(c => c.getContext("2d").getImageData(0, 0, b, h).data);
    const { pal, naer } = fargekart(data), deler = [], bits = Math.max(2, Math.ceil(Math.log2(Math.max(2, pal.length)))), ant = 1 << bits;
    const hode = new Uint8Array(13 + ant * 3); hode.set(enc.encode("GIF89a")); hode[6] = b & 255; hode[7] = b >> 8; hode[8] = h & 255; hode[9] = h >> 8; hode[10] = 0xF0 | bits - 1;
    pal.forEach((p, i) => hode.set(p, 13 + i * 3)); deler.push(hode);
    deler.push(new Uint8Array([0x21, 0xFF, 11, ...enc.encode("NETSCAPE2.0"), 3, 1, 0, 0, 0]));
    const cs = Math.max(2, Math.round(ms / 10));
    for (let i = 0; i < data.length; i++) {
      const d = data[i], px = new Uint8Array(b * h);
      for (let q = 0, j = 0; q < px.length; q++, j += 4) px[q] = naer(d[j], d[j + 1], d[j + 2]);
      deler.push(new Uint8Array([0x21, 0xF9, 4, 4, cs & 255, cs >> 8, 0, 0, 0x2C, 0, 0, 0, 0, b & 255, b >> 8, h & 255, h >> 8, 0, bits]), lzw(px, bits));
      fremdrift && fremdrift((i + 1) / data.length); await new Promise(r => setTimeout(r));
    }
    deler.push(new Uint8Array([0x3B]));
    return new Blob(deler, { type: "image/gif" });
  }

  // ---------- Video ----------
  // Tar opp et lerret mens tegn(t) maler det. Safari lager mp4, de andre webm.
  const videoSlag = () => { if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return null; return ["video/mp4;codecs=avc1.42E01E", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"].find(s => { try { return MediaRecorder.isTypeSupported(s); } catch (e) { return false; } }) || null; };
  async function video(c, spill) {
    const slag = videoSlag(); if (!slag) return null;
    const strom = c.captureStream(30), biter = [], r = new MediaRecorder(strom, { mimeType: slag, videoBitsPerSecond: 6e6 });
    r.ondataavailable = e => { if (e.data && e.data.size) biter.push(e.data); };
    const ferdig = new Promise(j => { r.onstop = j; });
    r.start(500); await spill(); await vent(250); r.stop(); await ferdig;
    strom.getTracks().forEach(t => t.stop());
    return new Blob(biter, { type: slag.split(";")[0] });
  }
  const endelse = blob => ({ "image/png": "png", "image/jpeg": "jpg", "image/gif": "gif", "application/pdf": "pdf", "application/zip": "zip", "video/mp4": "mp4", "video/webm": "webm" }[blob.type] || "bin");

  // ---------- Dele og lagre ----------
  function lastNed(blob, navn) {
    const a = document.createElement("a"), u = URL.createObjectURL(blob); a.href = u; a.download = navn; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  }
  const kanDele = fil => { try { return !!(navigator.canShare && navigator.canShare({ files: [fil] })); } catch (e) { return false; } };
  // Må kalles rett fra et trykk: Safari tillater bare deling da. Derfor er filen laget ferdig på forhånd.
  async function del(blob, navn) {
    const fil = new File([blob], navn, { type: blob.type });
    if (navigator.maxTouchPoints > 0 && kanDele(fil)) {
      try { await navigator.share({ files: [fil] }); return "delt"; } catch (e) { if (e.name === "AbortError") return "avbrutt"; }
    }
    lastNed(blob, navn); return "lastet";
  }
  // Dialog med forhåndsvisning. lag() gir filen. Knappen virker først når filen er ferdig laget.
  function delDialog(tittel, navn, lag, { bilde, tekst, kl = "" } = {}) {
    const ipad = erIOS();
    const d = dialog(tittel, `${bilde ? `<div class="del-bilde"></div>` : ""}<p>${esc(tekst || (ipad ? "Trykk på knappen, og velg «Arkiver bilde». Da kommer det i Bilder." : "Filen lagres på enheten din."))}</p>
      <div class="framdrift"><i></i></div><button type="button" class="knapp gronn" data-del disabled>${IKONER.svg("last")}<span>Lager filen …</span></button>`, { kl: "liten " + kl });
    if (bilde) d.querySelector(".del-bilde").append(bilde);
    const kn = d.querySelector("[data-del]"), fr = d.querySelector(".framdrift i"); let blob = null;
    Promise.resolve().then(() => lag(p => { fr.style.width = Math.round(p * 100) + "%"; })).then(b => {
      if (!b) throw new Error("tom"); blob = b; fr.style.width = "100%";
      kn.disabled = false; kn.querySelector("span").textContent = navigator.maxTouchPoints > 0 && kanDele(new File([b], "a." + endelse(b), { type: b.type })) ? "Lagre eller del" : "Last ned"; d.dataset.klar = "1";
    }).catch(() => { kn.querySelector("span").textContent = "Det gikk ikke"; });
    kn.addEventListener("click", async () => { if (!blob) return; const r = await del(blob, filnavn(navn) + "." + endelse(blob)); if (r !== "avbrutt") { LYD.klikk(); brod(r === "delt" ? "Ferdig!" : "Lagret på enheten", "last"); d.lukk(); } });
    d.fil = () => blob;
    return d;
  }
  return { zip, zipper, lesZip, pdf, gif, video, videoSlag, blobAv, filnavn, lastNed, del, delDialog, endelse, crc };
})();
