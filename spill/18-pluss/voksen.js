// Felles for Spill 18+: aldersbekreftelse, «krydret»-valg og ansvarlig-drikking-linje.
// Lastes i <head> på alle sidene under /spill/18-pluss/.
(function(){
  let ok=false;try{ok=localStorage.getItem("v-18")==="ja"}catch(e){}
  if(ok)return;
  document.documentElement.classList.add("alder");
  const st=document.createElement("style");
  st.textContent=`html.alder main{display:none}
.aldersport{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:20px;background:#1f1630;color:#fff4d6;font-family:"Baloo 2",system-ui,sans-serif;text-align:center}
.aldersport div{max-width:380px}
.aldersport b{display:block;font-size:72px;line-height:1}
.aldersport h1{font-size:34px;margin:10px 0}
.aldersport p{margin:0 0 18px;color:#cfc3e6}
.aldersport button{display:block;width:100%;min-height:58px;margin-top:12px;border:3px solid #fff4d6;border-radius:18px;font:800 22px "Baloo 2",system-ui,sans-serif;cursor:pointer}
.aldersport .ja{background:#ff2e7e;color:#fff}.aldersport .nei{background:transparent;color:#fff4d6}`;
  document.head.appendChild(st);
  document.addEventListener("DOMContentLoaded",()=>{
    const d=document.createElement("div");d.className="aldersport";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");
    d.innerHTML=`<div><b>🔞</b><h1>Bare for voksne</h1><p>Disse spillene er drikkeleker for voksne over 18 år. Drikk ansvarlig – alkoholfritt teller like mye.</p><button class="ja" type="button">Jeg er over 18</button><button class="nei" type="button">Jeg er under 18</button></div>`;
    document.body.appendChild(d);
    d.querySelector(".ja").onclick=()=>{try{localStorage.setItem("v-18","ja")}catch(e){}document.documentElement.classList.remove("alder");d.remove()};
    d.querySelector(".nei").onclick=()=>{location.href="/spill/"};
    d.querySelector(".ja").focus();
  });
})();

// Krydret innhold (flørt og dating) kan slås av og på; gjelder alle 18+-spillene.
const V={
  krydret(){try{return localStorage.getItem("v-krydret")!=="nei"}catch(e){return true}},
  settKrydret(p){try{localStorage.setItem("v-krydret",p?"ja":"nei")}catch(e){}},
  // Linjer som starter med «!» er krydret
  filtrer(l){const k=V.krydret();return l.filter(x=>k||!x.startsWith("!")).map(x=>x.replace(/^!/,""))},
  // Kortstokk som ikke gjentar seg før alt er brukt
  stokk(l){let b=[];return()=>{if(!b.length)b=bland(l);return b.pop()}}
};
