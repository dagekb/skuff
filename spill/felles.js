// Felles hjelpere for spillene på skuff.no/spill/. Lastes før spillets eget skript.
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const les=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}};
const skriv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const bland=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const trekk=a=>a[Math.floor(Math.random()*a.length)];
const rolig=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;

// Skjermer: <section class="screen" id="s-...">
function vis(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id));scrollTo(0,0)}

// Lyd (lages først ved et trykk, så nettleseren tillater den)
let _ac=null;
function lyd(){try{_ac=_ac||new(window.AudioContext||window.webkitAudioContext)();if(_ac.state==="suspended")_ac.resume();return _ac}catch(e){return null}}
function tone(f,t=0,d=.2,v=.2,type="sine"){const a=lyd();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(v,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+d);o.start(a.currentTime+t);o.stop(a.currentTime+t+d+.02)}
const PIP={
  riktig:()=>{tone(660,0,.12,.2,"triangle");tone(990,.1,.2,.2,"triangle")},
  pass:()=>{tone(300,0,.18,.18,"square")},
  tikk:()=>tone(1200,0,.05,.12),
  start:()=>{[0,.5,1].forEach(t=>tone(660,t,.15,.2));tone(990,1.5,.35,.25)},
  slutt:()=>{try{navigator.vibrate&&navigator.vibrate([300,120,300])}catch(e){}[0,.3,.6].forEach(t=>tone(880,t,.25,.22))},
  seier:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.13,i===3?.6:.25,.2,"triangle"))
};
const vibrer=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

// Konfetti
function konfetti(farger=["#ff4f3b","#1fb5a8","#ffd23f","#ffffff","#7bd88f"]){
  if(rolig())return;
  let cv=$("konfetti");if(!cv){cv=document.createElement("canvas");cv.id="konfetti";document.body.appendChild(cv)}
  const c=cv.getContext("2d"),dpr=devicePixelRatio||1;cv.hidden=false;
  cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;c.setTransform(dpr,0,0,dpr,0,0);
  const P=Array.from({length:150},()=>({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.6,vx:(Math.random()-.5)*3,vy:2+Math.random()*3,r:Math.random()*6,s:6+Math.random()*6,f:trekk(farger),rot:(Math.random()-.5)*.3}));
  const t0=performance.now();
  (function steg(t){c.clearRect(0,0,innerWidth,innerHeight);
    for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.r+=p.rot;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle=p.f;c.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);c.restore()}
    if(t-t0<3000)requestAnimationFrame(steg);else{c.clearRect(0,0,innerWidth,innerHeight);cv.hidden=true}})(t0);
}

// Hold skjermen våken mens et spill pågår
let _laas=null,_vaaken=false;
async function vaaken(paa=true){_vaaken=paa;
  if(!paa){try{_laas&&_laas.release()}catch(e){}_laas=null;return}
  try{if("wakeLock" in navigator&&!_laas&&document.visibilityState==="visible"){_laas=await navigator.wakeLock.request("screen");_laas.addEventListener("release",()=>{_laas=null})}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(_vaaken&&document.visibilityState==="visible")vaaken(true)});

// Dialoger
const aapne=d=>{try{d.showModal()}catch(e){d.setAttribute("open","")}};
const lukk=d=>{try{d.close()}catch(e){d.removeAttribute("open")}};
document.addEventListener("click",e=>{if(e.target.tagName==="DIALOG")lukk(e.target)});

// Spillerliste: redigerbar liste med navn (min..maks), lagres under nøkkel
function spillerliste(el,nokkel,{min=2,maks=12,start=["",""]}={}){
  let navn=les(nokkel,start);
  const tegn=()=>{el.innerHTML=navn.map((n,i)=>`<div><input class="felt" data-i="${i}" value="${esc(n)}" placeholder="Spiller ${i+1}" maxlength="16" aria-label="Navn på spiller ${i+1}"><button type="button" data-x="${i}" aria-label="Fjern spiller ${i+1}" ${navn.length<=min?"hidden":""}>✕</button></div>`).join("")+(navn.length<maks?`<button type="button" class="chip" data-ny style="align-self:flex-start;width:auto;height:auto;color:var(--ink)">+ Legg til spiller</button>`:"")};
  el.addEventListener("input",e=>{if(e.target.dataset.i!=null){navn[+e.target.dataset.i]=e.target.value;skriv(nokkel,navn)}});
  el.addEventListener("click",e=>{const x=e.target.closest("[data-x]"),ny=e.target.closest("[data-ny]");
    if(x){navn.splice(+x.dataset.x,1);skriv(nokkel,navn);tegn()}
    if(ny){navn.push("");skriv(nokkel,navn);tegn();el.querySelector(`input[data-i="${navn.length-1}"]`).focus()}});
  tegn();
  return{alle:()=>navn.map((n,i)=>n.trim()||"Spiller "+(i+1)),tegn};
}
