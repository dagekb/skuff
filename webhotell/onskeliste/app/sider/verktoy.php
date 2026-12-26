<?php
defined('OL') or exit;
$navn = cfg('navn') . cfg('tld');
$side['tittel'] = 'Legg til fra nettbutikker';
// Bokmerket leser navn, pris og bilde på siden man står på, i ens egen nettleser. Da virker det også der butikken stenger tjenesten ute.
// Koden må være uten %-tegn og linjekommentarer, for den blir en adresse på én linje.
$js = <<<'JS'
(function(){
var n='',p='',b='',d=document;
function les(x){
if(!x||typeof x!='object')return;
if(Array.isArray(x))return x.forEach(les);
if(!n&&[].concat(x['@type']).indexOf('Product')>=0){
n=x.name||'';
var o=[].concat(x.offers||[])[0]||{},s=[].concat(o.priceSpecification||[])[0]||{},i=[].concat(x.image||[])[0]||'';
p=o.price||o.lowPrice||s.price||'';
b=i.url||i.contentUrl||i;
}
les(x['@graph']);
}
function meta(k){var m=d.querySelector('meta[property="'+k+'"],meta[name="'+k+'"]');return m?m.content:'';}
d.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){try{les(JSON.parse(s.textContent));}catch(e){}});
p=p||meta('product:price:amount')||meta('og:price:amount');
b=b||meta('og:image');
try{b=b?new URL(b,location.href).href:'';}catch(e){b='';}
var u='ADRESSE?popup=1';
[['url',location.href],['tittel',n||d.title],['pris',p],['bilde',b]].forEach(function(x){if(x[1])u+='&'+x[0]+'='+encodeURIComponent(x[1]);});
window.open(u,'onskeliste','width=520,height=780');
})();
JS;
$bm = 'javascript:' . str_replace(["\n", 'ADRESSE'], ['', abs_url('legg-til/')], $js);
?>
<h1>Legg til fra hvilken som helst nettbutikk</h1>
<p>Finn noe du ønsker deg i en nettbutikk, og legg det rett i ønskelisten – med bilde, pris og lenke.</p>

<h2 class="mt">På datamaskinen: dra knappen til bokmerkelinjen</h2>
<p><a class="btn btn-big bookmarklet" href="<?= e($bm) ?>" data-bookmarklet>+ Ønskeliste</a></p>
<ol>
<li>Vis bokmerkelinjen i nettleseren (Ctrl+Shift+B / ⌘+Shift+B).</li>
<li>Dra knappen over opp i bokmerkelinjen.</li>
<li>Når du er på en produktside i en nettbutikk, trykker du på bokmerket «+ Ønskeliste».</li>
</ol>
<p class="small muted">Bokmerket virker også hos butikker som ikke lar oss hente navn, pris og bilde fra lenken, for eksempel Clas Ohlson. La du inn bokmerket før 26. desember 2026, bør du slette det og dra inn det nye.</p>

<h2 class="mt">På mobilen: bruk «Del»</h2>
<ul>
<li><strong>Android:</strong> Åpne <?= e($navn) ?> i Chrome, trykk på menyen (⋮) og velg «Legg til på startsiden». Da dukker Ønskeliste opp i «Del»-menyen når du deler en lenke fra en nettbutikk.</li>
<li><strong>iPhone:</strong> Kopier lenken til produktet, åpne <?= e($navn) ?> og lim den inn i «Legg til et ønske» – vi henter bilde og pris der butikken tillater det. Du kan også legge siden på hjemskjermen via Del-knappen → «Legg til på Hjem-skjerm».</li>
</ul>

<h2 class="mt">Driver du en nettbutikk?</h2>
<p>Legg en «Legg i ønskeliste»-knapp på produktsidene dine. <a href="<?= e(url('for-butikker/')) ?>">Se hvordan</a>.</p>
