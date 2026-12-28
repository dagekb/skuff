// Prøver lyttingen i Pianoboka: node pianoboka/lytt-test.js [antall serier] [riktig|gal|annet|akkord]. Trenger ingenting annet enn Node.
// Pianolyden regnes ut her, med svak mikrofon, støy, etterklang og ustemt piano. Det er ikke det samme som et ekte piano på en ekte iPad, men det finner de store feilene.
const fs = require('fs'), vm = require('vm'), path = require('path');
// Pianolyd regnet ut: uharmoniske overtoner, to strenger som svever, anslagsdunk, demper, rom, støy, svak mikrofon uten bass
const SR=48000;let fro=1;const rnd=()=>(fro=(fro*1103515245+12345)&0x7fffffff)/0x7fffffff,nr=()=>(rnd()+rnd()+rnd()+rnd()-2);
function tone(ut,m,t0,hold,styrke,o){const f0=440*2**((m-69+o.stemt/100)/12),B=.00035*2**((m-60)/12*1.2),n0=Math.round(t0*SR),lys=.55+styrke*.35+rnd()*.1,fund=o.svakGrunn?.35:1,slipp=o.pedal?9:hold;
 const N=Math.min(ut.length-n0,Math.round((slipp+.5)*SR));for(let h=1;h<=14;h++){const f=f0*h*Math.sqrt(1+B*h*h);if(f>9000)break;const a=styrke*(h===1?fund:1)*lys**(h-1)*(.6+rnd()*.8)*(Math.abs(Math.sin(Math.PI*h/8.2))+.15),d1=(2.2+rnd())*2**((m-60)/18)*(1+h*.35),d2=d1*.22,sv=1+(rnd()-.5)*.0012,p=rnd()*6.28,q=p+(rnd()-.5)*1.2;
 let x1=Math.sin(p),y1=Math.cos(p),x2=Math.sin(q),y2=Math.cos(q),u=.7,w=.3,dm=1;const c1=Math.cos(6.2832*f/SR),s1=Math.sin(6.2832*f/SR),c2=Math.cos(6.2832*f*sv/SR),s2=Math.sin(6.2832*f*sv/SR),k1=Math.exp(-d1/SR),k2=Math.exp(-d2/SR),k3=Math.exp(-14/SR),ns=slipp*SR;
 for(let i=0;i<N;i++){ut[n0+i]+=a*.5*(u+w)*dm*Math.min(1,i/(SR*.004))*(x1+x2);let z=x1*c1+y1*s1;y1=y1*c1-x1*s1;x1=z;z=x2*c2+y2*s2;y2=y2*c2-x2*s2;x2=z;u*=k1;w*=k2;if(i>ns)dm*=k3;}}
 for(let i=0;i<SR*.03;i++)if(n0+i<ut.length)ut[n0+i]+=styrke*.35*nr()*Math.exp(-i/(SR*.006));}
function mik(x,o){const L=x.length,y=new Float32Array(L);const ek=[[.013,.35],[.029,.3],[.047,.22],[.071,.17],[.11,.12]].map(([t,a])=>[Math.round(t*SR),a*o.rom]);for(let i=0;i<L;i++){let v=x[i];for(const[d,a]of ek)if(i>=d)v+=a*x[i-d];y[i]=v;}
 let p=0,q=0;const a=Math.exp(-6.2832*o.bass/SR);let br=0;for(let i=0;i<L;i++){const v=y[i];q=a*(q+v-p);p=v;br=.98*br+.02*nr();y[i]=q*o.niva+nr()*o.stoy+br*o.stoy*4;}return y;}
const T=[[60,62,64,65,67],[60,62,64,65,67,69,71,72]];
function serie(k,o){fro=k*7919+13;const S=T[k%2],ok=o.oktav&&rnd()<.5?12:0,n=15,spor=[];let t=1.2,m=60;for(let i=0;i<n;i++){m=S[Math.floor(rnd()*S.length)]+ok;const dt=o.fart*(.7+rnd()*.7);spor.push({m,t,hold:dt*o.legato,s:.25+rnd()*.5});t+=dt;}
 const x=new Float32Array(Math.ceil((t+1.5)*SR));const oo={...o,stemt:(k%5-2)*o.ustemt};for(const q of spor)tone(x,q.m,q.t,q.hold,q.s,oo);return{y:mik(x,o),spor};}
const G={stemt:0,ustemt:6,svakGrunn:false,pedal:false,rom:1,bass:120,niva:.1,stoy:.0004,fart:.9,legato:.8,oktav:true};
const FORHOLD={'god lyd':{},'svak mikrofon':{niva:.012,stoy:.0003},'binder tonene':{legato:1.25},'klinger over (pedal)':{pedal:true},'svak + klinger':{niva:.015,stoy:.0003,pedal:true},'rask':{fart:.45,legato:1},'støy i rommet':{stoy:.004,niva:.06},'liten høyttaler/mik':{svakGrunn:true,bass:350,niva:.02},'ustemt':{ustemt:14}};

const c = { Math, Float32Array, Float64Array, Uint32Array, Map, performance, navigator: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/lytt.js'), 'utf8') + ';this.L = LYTT;', c);
const BUF = 32768, takt = SR / 60; // siden spør 60 ganger i sekundet
function hor(y, venter, vedTone) { const H = c.L._horer(SR), alt = new Float32Array(y.length + BUF); alt.set(y, BUF); for (let e = 8192; e <= y.length; e += takt) { const s = Math.round(e), b = alt.subarray(s, s + BUF), t = s / SR; for (const h of H.se(b, s, m => venter(t).some(x => (x - m) % 12 === 0))) vedTone(h.m, t, H, b, s); } }
const like = (a, b) => (a - b) % 12 === 0, pst = (a, b) => Math.round(100 * a / b);
let feil = 0; const krav = (navn, tekst, ok) => { console.log((ok ? '  ok   ' : '  FEIL ') + navn.padEnd(30) + tekst); if (!ok) feil++; };
const antall = +process.argv[2] || 6, del = process.argv[3]; // bare en del: riktig, gal, annet eller akkord
if (!del || del === 'riktig') { console.log('Riktig tone spilles');
for (const [navn, o] of Object.entries(FORHOLD)) {
  let r = 0, gale = 0, n = 0; const ms = [];
  for (let k = 0; k < antall; k++) { const { y, spor } = serie(k, { ...G, ...o }), nr = t => { let i = 0; while (i + 1 < spor.length && spor[i + 1].t <= t + .03) i++; return i; }, tatt = new Set(); n += spor.length; hor(y, t => [spor[nr(t - .06)].m], (m, t) => { const i = nr(t - .06); if (like(m, spor[i].m)) { if (!tatt.has(i)) { tatt.add(i); r++; ms.push(t - spor[i].t); } } else gale++; }); }
  ms.sort((a, b) => a - b); krav(navn, `${pst(r, n)} % hørt, ${pst(gale, n)} % gale, ${Math.round(1000 * ms[ms.length >> 1])} ms`, r / n >= (navn === 'ustemt' || navn === 'rask' ? .93 : .97) && gale / n <= .02);
}
}
if (!del || del === 'gal') { console.log('Gal tone spilles (arket venter på en annen)');
for (const [navn, o] of Object.entries(FORHOLD)) {
  let godtatt = 0, sagt = 0, n = 0; const hva = {};
  for (let k = 0; k < antall; k++) { const { y, spor } = serie(k + 50, { ...G, ...o }); n += spor.length; const v = spor.map(s => { let x; do x = T[1][Math.floor(rnd() * 8)]; while (like(x, s.m)); return x; }), nr = t => { let i = 0; while (i + 1 < spor.length && spor[i + 1].t <= t) i++; return i; }; hor(y, t => [v[nr(t - .06)]], (m, t) => { const i = nr(t - .06); if (like(m, v[i])) { godtatt++; const d = ((v[i] - spor[i].m) % 12 + 12) % 12; hva[d] = (hva[d] || 0) + 1; } else if (like(m, spor[i].m)) sagt++; }); }
  krav(navn, `${pst(godtatt, n)} % godtatt ved en feil, ${pst(sagt, n)} % sagt hvilken det var ${JSON.stringify(hva)}`, godtatt / n <= .04);
}
}
if (!del || del === 'annet') { console.log('Ikke piano');
{ fro = 5; const y = new Float32Array(SR * 20); let n = 0;
  for (let t = 1; t < 19; t += .8) for (let i = 0; i < SR * .08; i++) y[Math.round(t * SR) + i] += .5 * nr() * Math.exp(-i / (SR * .012)) + .3 * Math.sin(6.28 * 85 * i / SR) * Math.exp(-i / (SR * .02)); hor(mik(y, G), () => [60], () => n++); krav('dunk i bordet', `${n} toner av 23 dunk`, n <= 1); }
{ fro = 6; const y = new Float32Array(SR * 24); let n = 0, ord = 0;
  for (let t = 1; t < 22; t += .35 + rnd() * .5) { ord++; const f0 = 210 + rnd() * 120, gl = (rnd() - .5) * .5, form = [500 + rnd() * 500, 1300 + rnd() * 1200], L = .16 + rnd() * .2; let fase = 0; for (let i = 0; i < SR * L; i++) { const u = i / SR / L, f = f0 * (1 + gl * u + .02 * Math.sin(u * 30)); fase += 6.2832 * f / SR; let v = 0; for (let h = 1; h < 16; h++) v += Math.sin(h * fase) / h * (Math.exp(-(((h * f - form[0]) / 180) ** 2)) + .6 * Math.exp(-(((h * f - form[1]) / 260) ** 2)) + .1); y[Math.round(t * SR) + i] += .35 * v * Math.sin(Math.PI * u); } }
  hor(mik(y, G), () => [60], () => n++); krav('prat', `${n} toner av ${ord} stavelser`, n <= ord * .2); }
}
if (!del || del === 'akkord') { console.log('To og tre toner samtidig');
for (const [navn, o] of [['god lyd', {}], ['svak + klinger', FORHOLD['svak + klinger']]]) {
  let alle = 0, falsk = 0, n = 0; const GR = [[60, 64], [60, 67], [64, 67], [62, 65], [60, 64, 67], [60, 65, 69], [59, 62, 67], [48, 64], [53, 69]];
  for (let k = 0; k < antall * 3; k++) { fro = k * 31 + 7; const g = GR[k % GR.length], enkel = k % 3 === 2, x = new Float32Array(SR * 2.4), oo = { ...G, ...o, stemt: 5 }; (enkel ? [g[0]] : g).forEach((m, i) => tone(x, m, 1 + i * .012, .8, .3 + rnd() * .3, oo)); const y = mik(x, oo), har = new Set(); let H = null; const alt = new Float32Array(y.length + BUF); alt.set(y, BUF); H = c.L._horer(SR); let t0 = 0;
    for (let e = 8192; e <= y.length; e += takt) { const s = Math.round(e), b = alt.subarray(s, s + BUF); for (const h of H.se(b, s, m => g.some(q => like(q, m)))) { g.filter(q => like(q, h.m)).forEach(q => har.add(q)); t0 = t0 || s; } if (t0 && s - t0 < SR * .65) g.forEach(q => { if (!har.has(q) && H.med(b, s, q)) har.add(q); }); }
    if (enkel) { falsk += har.size === g.length; } else { n++; alle += har.size === g.length; } }
  krav(navn, `${pst(alle, n)} % av akkordene hørt, ${falsk} enkelttoner tatt for akkord`, alle / n >= .8 && falsk <= 1);
}
}
console.log(feil ? `${feil} feil` : 'Alt i orden'); process.exitCode = feil ? 1 : 0;
