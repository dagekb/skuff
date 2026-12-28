// Prøver lyttingen i Pianoboka: node pianoboka/lytt-test.js [antall serier] [riktig|gjenta|gal|annet|akkord|stemme|synger|barn|laer]. Trenger ingenting annet enn Node.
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
function serie(k,o){fro=k*7919+13;const S=T[k%2],ok=o.oktav&&rnd()<.5?12:0,n=15,spor=[];let t=1.2,m=60;for(let i=0;i<n;i++){if(!(i&&o.gjenta&&rnd()<o.gjenta))m=S[Math.floor(rnd()*S.length)]+ok;const dt=o.fart*(.7+rnd()*.7);spor.push({m,t,hold:dt*o.legato,s:(o.smin||.25)+rnd()*(o.sspenn||.5)});t+=dt;}
 const x=new Float32Array(Math.ceil((t+1.5)*SR));const oo={...o,stemt:(k%5-2)*o.ustemt};for(const q of spor)tone(x,q.m,q.t,q.hold,q.s,oo);return{y:mik(x,o),spor};}
const G={stemt:0,ustemt:6,svakGrunn:false,pedal:false,rom:1,bass:120,niva:.1,stoy:.0004,fart:.9,legato:.8,oktav:true};
const FORHOLD={'god lyd':{},'svak mikrofon':{niva:.012,stoy:.0003},'binder tonene':{legato:1.25},'klinger over (pedal)':{pedal:true},'svak + klinger':{niva:.015,stoy:.0003,pedal:true},'rask':{fart:.45,legato:1},'støy i rommet':{stoy:.004,niva:.06},'liten høyttaler/mik':{svakGrunn:true,bass:350,niva:.02},'ustemt':{ustemt:14},'mye klang i rommet':{rom:2.2},'svak + mye klang':{rom:2,niva:.02,smin:.1,sspenn:.8,stoy:.0005,bass:250,gjenta:.3}};

const c = { Math, Float32Array, Float64Array, Uint32Array, Map, performance, Set, atob, navigator: {}, document: { addEventListener() {} }, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/slagnett.js'), 'utf8') + fs.readFileSync(path.join(__dirname, 'js/lytt.js'), 'utf8') + ';this.L = LYTT;', c);
const BUF = 32768, takt = SR / 60; // siden spør 60 ganger i sekundet
function hor(y, venter, vedTone) { const H = c.L._horer(SR), alt = new Float32Array(y.length + BUF); alt.set(y, BUF); for (let e = 8192; e <= y.length; e += takt) { const s = Math.round(e), b = alt.subarray(s, s + BUF), t = s / SR; for (const h of H.se(b, s, m => venter(t).some(x => (x - m) % 12 === 0), venter(t))) vedTone(h.m, t, H, b, s); } }
const like = (a, b) => (a - b) % 12 === 0, pst = (a, b) => Math.round(100 * a / b);
let feil = 0; const krav = (navn, tekst, ok) => { console.log((ok ? '  ok   ' : '  FEIL ') + navn.padEnd(30) + tekst); if (!ok) feil++; };
const antall = +process.argv[2] || 6, del = process.argv[3]; // bare en del: riktig, gjenta, gal, annet, akkord, stemme, synger, barn eller laer
if (!del || del === 'riktig') { console.log('Riktig tone spilles');
for (const [navn, o] of Object.entries(FORHOLD)) {
  let r = 0, gale = 0, n = 0; const ms = [];
  for (let k = 0; k < antall; k++) { const { y, spor } = serie(k, { ...G, ...o }), nr = t => { let i = 0; while (i + 1 < spor.length && spor[i + 1].t <= t + .03) i++; return i; }, tatt = new Set(); n += spor.length; hor(y, t => [spor[nr(t - .06)].m], (m, t) => { const i = nr(t - .06); if (like(m, spor[i].m)) { if (!tatt.has(i)) { tatt.add(i); r++; ms.push(t - spor[i].t); } } else gale++; }); }
  ms.sort((a, b) => a - b); krav(navn, `${pst(r, n)} % hørt, ${pst(gale, n)} % gale, ${Math.round(1000 * ms[ms.length >> 1])} ms`, r / n >= (/^(ustemt|rask|svak \+ mye klang)$/.test(navn) ? .93 : .97) && gale / n <= .02);
}
}
if (!del || del === 'gal') { console.log('Gal tone spilles (arket venter på en annen)');
for (const [navn, o] of Object.entries(FORHOLD)) {
  let godtatt = 0, sagt = 0, n = 0; const hva = {};
  for (let k = 0; k < antall; k++) { const { y, spor } = serie(k + 50, { ...G, ...o }); n += spor.length; const v = spor.map(s => { let x; do x = T[1][Math.floor(rnd() * 8)]; while (like(x, s.m)); return x; }), nr = t => { let i = 0; while (i + 1 < spor.length && spor[i + 1].t <= t) i++; return i; }; hor(y, t => [v[nr(t - .06)]], (m, t) => { const i = nr(t - .06); if (like(m, v[i])) { godtatt++; const d = ((v[i] - spor[i].m) % 12 + 12) % 12; hva[d] = (hva[d] || 0) + 1; } else if (like(m, spor[i].m)) sagt++; }); }
  krav(navn, `${pst(godtatt, n)} % godtatt ved en feil, ${pst(sagt, n)} % sagt hvilken det var ${JSON.stringify(hva)}`, godtatt / n <= .04);
}
}
if (!del || del === 'gjenta') { console.log('Samme tone flere ganger på rad, annenhver svak');
for (const [navn, o, min] of [['god lyd', {}, .9], ['mye klang i rommet', { rom: 2 }, .78]]) { let r = 0, n = 0;
  for (const m of [60, 64, 65, 69, 57, 77]) { fro = m * 3 + 7; const x = new Float32Array(SR * 7), sp = [], oo = { ...G, ...o, stemt: 3 }; let t = 1; for (let i = 0; i < 8; i++) { tone(x, m, t, .45 * .97, i % 2 ? .18 + rnd() * .2 : .5 + rnd() * .4, oo); sp.push(t); t += .45 * (.9 + rnd() * .2); }
    const l = []; hor(mik(x, oo), () => [m], (h, t) => { if (like(h, m)) l.push(t); }); n += sp.length; r += sp.filter(q => l.some(t => t > q && t < q + .42)).length; }
  krav(navn, `${pst(r, n)} % hørt`, r / n >= min); }
}
if (!del || del === 'annet') { console.log('Ikke piano');
{ fro = 5; const y = new Float32Array(SR * 20); let n = 0;
  for (let t = 1; t < 19; t += .8) for (let i = 0; i < SR * .08; i++) y[Math.round(t * SR) + i] += .5 * nr() * Math.exp(-i / (SR * .012)) + .3 * Math.sin(6.28 * 85 * i / SR) * Math.exp(-i / (SR * .02)); hor(mik(y, G), () => [60], () => n++); krav('dunk i bordet', `${n} toner av 23 dunk`, n <= 1); }
}
if (!del || del === 'akkord') { console.log('To og tre toner samtidig');
for (const [navn, o] of [['god lyd', {}], ['svak + klinger', FORHOLD['svak + klinger']]]) {
  let alle = 0, falsk = 0, n = 0; const GR = [[60, 64], [60, 67], [64, 67], [62, 65], [60, 64, 67], [60, 65, 69], [59, 62, 67], [48, 64], [53, 69]];
  for (let k = 0; k < antall * 3; k++) { fro = k * 31 + 7; const g = GR[k % GR.length], enkel = k % 3 === 2, x = new Float32Array(SR * 2.4), oo = { ...G, ...o, stemt: 5 }; (enkel ? [g[0]] : g).forEach((m, i) => tone(x, m, 1 + i * .012, .8, .3 + rnd() * .3, oo)); const y = mik(x, oo), har = new Set(); let H = null; const alt = new Float32Array(y.length + BUF); alt.set(y, BUF); H = c.L._horer(SR); let t0 = 0;
    for (let e = 8192; e <= y.length; e += takt) { const s = Math.round(e), b = alt.subarray(s, s + BUF); for (const h of H.se(b, s, m => g.some(q => like(q, m)), g.filter(q => !har.has(q)))) { g.filter(q => like(q, h.m)).forEach(q => har.add(q)); t0 = t0 || s; } if (t0 && s - t0 < SR * .65) g.forEach(q => { if (!har.has(q) && H.med(b, s, q)) har.add(q); }); }
    if (enkel) { falsk += har.size === g.length; } else { n++; alle += har.size === g.length; } }
  krav(navn, `${pst(alle, n)} % av akkordene hørt, ${falsk} enkelttoner tatt for akkord`, alle / n >= .8 && falsk <= 1);
}
}
// Snakk og sang skal ikke telle, og pianoet skal høres selv om noen snakker. Stemmene er regnet ut her. Finnes programmet espeak-ng, prøves også norsk datastemme.
function prat(y, styrke) { let ord = 0; for (let t = .5; t < y.length / SR - 1; t += .3 + rnd() * .45) { ord++; const f0 = 130 + rnd() * 200, gl = (rnd() - .5) * .5, form = [400 + rnd() * 500, 1200 + rnd() * 1200], L = .14 + rnd() * .22, opp = .01 + rnd() * .04, n0 = Math.round(t * SR); let fase = 0; for (let i = 0; i < SR * L; i++) { const u = i / SR / L, f = f0 * (1 + gl * u + .015 * Math.sin(u * 30)); fase += 6.2832 * f / SR; let v = 0; for (let h = 1; h < 16; h++) v += Math.sin(h * fase) / h * (Math.exp(-(((h * f - form[0]) / 180) ** 2)) + .6 * Math.exp(-(((h * f - form[1]) / 260) ** 2)) + .1); y[n0 + i] += styrke * v * Math.min(1, i / SR / opp) * Math.sqrt(1 - u); } } return ord; }
function syng(y, m, t0, L) { const f0 = 440 * 2 ** ((m - 69) / 12), gl = 40 + rnd() * 140, vib = 5 + rnd() * 30, vf = 5 + rnd() * 1.5, opp = .02 + rnd() * .07, form = [[700, 1200], [400, 2100], [320, 900]][Math.floor(rnd() * 3)], n0 = Math.round(t0 * SR); let fase = 0; for (let i = 0; i < SR * L; i++) { const t = i / SR, f = f0 * 2 ** ((-gl * Math.exp(-t / .05) + vib * Math.min(1, t / .3) * Math.sin(6.28 * vf * t)) / 1200); fase += 6.2832 * f / SR; let v = 0; for (let h = 1; h < 14; h++) v += Math.sin(h * fase) / h * (Math.exp(-(((h * f - form[0]) / 200) ** 2)) + .6 * Math.exp(-(((h * f - form[1]) / 280) ** 2)) + .15); y[n0 + i] += .35 * v * Math.min(1, t / opp) * Math.min(1, (L - t) / .05); } }
if (!del || del === 'stemme') { console.log('Stemmer'); const S = [60, 62, 64, 65, 67, 69, 71], v = t => [S[Math.floor(t / 3) % 7]];
{ fro = 6; const y = new Float32Array(SR * 25), ord = prat(y, .35); let r = 0, n = 0; hor(mik(y, G), v, (m, t) => { n++; r += like(m, v(t)[0]); }); krav('bare snakk', `${n} toner av ${ord} stavelser, ${r} tatt for riktig`, n <= ord * .05 && r <= 1); }
{ fro = 9; const y = new Float32Array(SR * 25), sp = []; for (let t = 1; t < 24; t += .8) { sp.push([t, S[Math.floor(rnd() * 6)]]); syng(y, sp[sp.length - 1][1], t, .6); } const nu = t => sp.filter(s => s[0] <= t - .03).concat([sp[0]])[Math.max(0, sp.filter(s => s[0] <= t - .03).length - 1)][1]; const tatt = new Set(); hor(mik(y, G), t => [nu(t)], (m, t) => { if (like(m, nu(t))) tatt.add(Math.floor((t - 1) / .8)); }); krav('synger den riktige tonen', `${pst(tatt.size, sp.length)} % tatt for piano`, tatt.size / sp.length <= .4); }
for (const st of [.1, .25]) { let r = 0, gale = 0, n = 0; for (let k = 0; k < 2; k++) { const { y, spor } = serie(k, { ...G, niva: 1, stoy: 0, rom: 0, bass: 1 }); prat(y, st); const nr = t => { let i = 0; while (i + 1 < spor.length && spor[i + 1].t <= t + .03) i++; return i; }, tatt = new Set(); n += spor.length; hor(mik(y, G), t => [spor[nr(t - .09)].m], (m, t) => { const i = nr(t - .09); if (like(m, spor[i].m)) tatt.add(i); else gale++; }); r += tatt.size; } krav(`piano mens noen snakker (${st})`, `${pst(r, n)} % hørt, ${pst(gale, n)} % gale`, r / n >= .85 && gale / n <= .05); }
let fil = null; try { fil = path.join(require('os').tmpdir(), `lytt-${process.pid}.wav`); for (const [st, h] of [['nb+m3', 40], ['nb+f2', 55], ['nb+f5', 80]]) { require('child_process').execFileSync('espeak-ng', ['-v', st, '-p', h, '-w', fil, 'Nei, vent litt. Nå skal du spille C med tommelen. Bra! En gang til. Mamma, se på meg da! Jeg klarte det helt selv. Hvilken tone er det? Den ligger mellom to svarte tangenter. Nå tar vi den neste. Skal vi ha taco til middag?'], { stdio: 'ignore' }); const b = fs.readFileSync(fil), sr = b.readUInt32LE(24), N = (b.length - 44) >> 1, y = new Float32Array(Math.floor((N - 1) * SR / sr)); for (let i = 0; i < y.length; i++) { const q = i * sr / SR, j = Math.floor(q), a = b.readInt16LE(44 + 2 * j), z = b.readInt16LE(46 + 2 * j); y[i] = (a + (z - a) * (q - j)) / 40000; } let r = 0, n = 0; hor(mik(y, G), v, (m, t) => { n++; r += like(m, v(t)[0]); }); krav(`datastemme ${st}`, `${n} toner på ${Math.round(y.length / SR)} s, ${r} tatt for riktig`, n <= 3 && r <= 2); } } catch (e) { if (e.code !== 'ENOENT') throw e; console.log('  (espeak-ng finnes ikke, så datastemmene er hoppet over)'); } finally { try { fs.unlinkSync(fil); } catch (e) {} }
}
// Barnet synger med: stemme i samme tone (litt surt, sklir inn), med konsonant, pust og formanter. dB = stemmen mot pianoet
function stemme(y, m, t0, L, gain, fra) {
  const f0=440*2**((m-69)/12), skli=60+rnd()*80, start=fra===undefined?-(60+rnd()*200):(fra-m)*100, sur=(rnd()-.5)*70, vib=4+rnd()*22, vf=4.8+rnd()*1.6, opp=.02+rnd()*.07, ned=.05+rnd()*.05, form=[[750,1250,2900],[450,2200,3100],[350,950,2700],[420,1900,2900],[600,1700,3000]][Math.floor(rnd()*5)], n0=Math.round(t0*SR), N=Math.round(L*SR); let fase=0; const am=[];
  const kons=rnd()<.7; if(kons)for(let i=0;i<SR*.05;i++){const j=n0-Math.round(SR*.04)+i;if(j>=0&&j<y.length)y[j]+=gain*.35*nr()*Math.sin(Math.PI*i/(SR*.05))}
  for(let i=0;i<N&&n0+i<y.length;i++){const t=i/SR,cent=start*Math.exp(-t*1000/skli)+sur+vib*Math.min(1,t/.25)*Math.sin(6.2832*vf*t)+6*Math.sin(6.2832*1.3*t+1),f=f0*2**(cent/1200);fase+=6.2832*f/SR;
    if(i%64===0){for(let h=1;h<=16;h++){const q=f*h;am[h]=q>7000?0:(1/h**.8)*(.25+form.reduce((a,F,k)=>a+[1.4,1,.6][k]*Math.exp(-(((q-F)/(110+F*.09))**2)),0))}}
    let v=0;for(let h=1;h<=16;h++)if(am[h])v+=am[h]*Math.sin(fase*h);const e=Math.min(1,t/opp)*Math.min(1,(L-t)/ned)*(1+.08*Math.sin(6.2832*3.1*t));if(n0+i>=0)y[n0+i]+=gain*(e*v*.5+.02*nr()*e);}
}
const rms=(x,a,b)=>{let s=0;a=Math.max(0,Math.round(a*SR));b=Math.min(x.length,Math.round(b*SR));for(let i=a;i<b;i++)s+=x[i]*x[i];return Math.sqrt(s/(b-a))};
let NV=0;{fro=5;const z=new Float32Array(SR);stemme(z,64,0,1,1);NV=rms(z,.2,.8)}
const ABC=[60,60,67,67,69,69,67,65,65,64,64,62,62,62,62,60,67,67,65,64,64,62,60,60,67,67,69,69,67];
// hva: med (spiller og synger), bare (synger bare), gal (spiller feil tone, synger riktig), uten (bare piano), annen (spiller riktig, synger noe annet)
function sang(k,{db=0,hva='med',fart=.55,o={},n=14}={}){
  fro=k*104729+17;const oo={...G,rom:1.4,niva:.05,stoy:.0005,...o,stemt:(k%5-2)*6},st=k*7%ABC.length,spor=[];let t=1;const ok=k%4===3?12:0;for(let i=0;i<n;i++){const m=ABC[(st+i)%ABC.length]+(rnd()<.0?1:0);const dt=fart*(.8+rnd()*.5);spor.push({m:m+ok,t,s:.2+rnd()*.5,dt});t+=dt}
  const x=new Float32Array(Math.ceil((t+.8)*SR));
  if(hva!=='bare')for(const q of spor){let m=q.m;if(hva==='gal'){const d=[-5,-4,-3,-2,2,3,4,5,7];m+=d[Math.floor(rnd()*d.length)];q.spilt=m}tone(x,m,q.t,q.dt*(.75+rnd()*.3),q.s,oo)}
  const ref=hva==='bare'?.12:rms(x,1,t);if(hva!=='uten'){let fm;for(const q of spor){const g=ref/NV*10**(db/20)*(.7+rnd()*.6),av=(rnd()-.5)*.24;let m=q.m-(ok&&rnd()<.5?12:0);if(hva==='annen')m+=[-3,-2,-1,1,2,3][Math.floor(rnd()*6)];stemme(x,m,q.t+av,q.dt*(.75+rnd()*.25),g,rnd()<.4?fm:undefined);fm=m}}
  return{y:mik(x,oo),spor};}
if (!del || del === 'synger') { console.log('Barnet synger med mens det spilles (øvelsen venter på én tone om gangen)');
for (const [navn, hva, db, krav_] of [['bare piano', 'uten', 0, r => r >= .98], ['synger svakt', 'med', -8, r => r >= .96], ['synger nesten like høyt', 'med', -2, r => r >= .95], ['synger høyere enn pianoet', 'med', 3, r => r >= .9], ['synger en annen tone', 'annen', -2, r => r >= .93], ['synger uten å spille', 'bare', -2, r => r <= .15], ['synger riktig, spiller galt', 'gal', -2, r => r <= .1]]) { let r = 0, n = 0;
  for (let k = 0; k < Math.max(2, antall >> 1); k++) { const { y, spor } = sang(k, { db, hva }), tatt = new Set(), nr = t => { let i = 0; while (i + 1 < spor.length && spor[i + 1].t - .12 <= t) i++; return i; }; n += spor.length; let i = 0; y.fill(0, 0, 1); hor(y, t => { const q = nr(t - .13); if (q > i) i = q; return t < .6 || tatt.has(i) ? [] : [spor[i].m]; }, m => { if (like(m, spor[i].m) && !tatt.has(i)) { tatt.add(i); r++; } }); }
  krav(navn, `${pst(r, n)} % av ${n} toner godtatt`, krav_(r / n)); }
}
if (!del || del === 'barn') { console.log('Et barn spiller: hvert anslag har helt ulik styrke (1 til 24), og halvparten er samme tangent som sist. De som er mye svakere enn anslaget før, drukner av og til i klangen fra det');
for (const [navn, db, min, minst] of [['bare piano', null, .98, .7], ['synger like høyt', 0, .97, .65]]) { const R = { nytt: [0, 0], 'samme tangent': [0, 0], 'samme, mye svakere': [0, 0] };
  for (let k = 0; k < Math.max(3, antall); k++) { fro = k * 104729 + 5; const oo = { ...G, rom: 1.4, niva: .05, stoy: .0005, stemt: (k % 5 - 2) * 6 }, spor = []; let t = 1, m = 60;
    for (let i = 0; i < 30; i++) { if (!i || rnd() > .5) m = T[1][Math.floor(rnd() * 8)]; const dt = .4 + rnd() * .4; spor.push({ m, t, dt, s: .05 * 24 ** rnd() }); t += dt; }
    const x = new Float32Array(Math.ceil((t + .8) * SR)); for (const q of spor) tone(x, q.m, q.t, q.dt * (.7 + rnd() * .25), q.s, oo); if (db !== null) for (const q of spor) stemme(x, q.m, q.t + (rnd() - .5) * .2, q.dt * .85, .06 * 10 ** (db / 20));
    spor.forEach((q, i) => { const f = spor[i - 1]; q.k = !f || f.m !== q.m ? 'nytt' : q.s > f.s * .35 ? 'samme tangent' : 'samme, mye svakere'; R[q.k][1]++; });
    const tatt = new Set(); let i = 0; hor(mik(x, oo), t => { while (i + 1 < spor.length && spor[i + 1].t - .12 <= t - .13) i++; return t < .6 || tatt.has(i) ? [] : [spor[i].m]; }, m => { if (like(m, spor[i].m) && !tatt.has(i)) { tatt.add(i); R[spor[i].k][0]++; } }); }
  const alt = Object.values(R).reduce((a, r) => [a[0] + r[0], a[1] + r[1]], [0, 0]), sv = R['samme, mye svakere']; krav(navn, Object.entries(R).map(([k, r]) => `${k} ${pst(...r)} % av ${r[1]}`).join(', '), alt[0] / alt[1] >= min - .03 && sv[0] / sv[1] >= minst); }
}
if (!del || del === 'laer') { console.log('Lær siden pianoet ditt: hver tone fem ganger, fra svakt til hardt, på pianoer som er stemt feil');
for (const skjev of [-25, 0, 18, 30]) { const L = {}; let hort = 0, verst = 0; const TON = [48, 55, 60, 64, 69, 72];
  for (const m of TON) { fro = m * 31 + skjev + 40; const x = new Float32Array(SR * 6), oo = { ...G, rom: 1.4, niva: .05, stoy: .0005, stemt: skjev }; [.08, .12, .4, .5, 1.1].forEach((s, i) => tone(x, m, 1 + i * .9, .6, s, oo)); const y = mik(x, oo), H = c.L._horer(SR, L), alt = new Float32Array(y.length + BUF); alt.set(y, BUF); H.laer(m); for (let e = 8192; e <= y.length; e += takt) { const s = Math.round(e); hort += H.se(alt.subarray(s, s + BUF), s, () => true, []).length; } const q = L[m]; verst = Math.max(verst, q && q.c !== undefined ? Math.abs(q.c - skjev) : 99); }
  krav(`${skjev} hundredeler`, `${hort} av ${TON.length * 5} anslag hørt, stemmingen målt innenfor ${verst.toFixed(1)}`, hort === TON.length * 5 && verst <= 6); }
}
console.log(feil ? `${feil} feil` : 'Alt i orden'); process.exitCode = feil ? 1 : 0;
