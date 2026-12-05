<?php
defined('OL') or exit;
$navn = cfg('navn') . cfg('tld');
$side['tittel'] = 'Legg til fra nettbutikker';
$bm = "javascript:(function(){window.open('" . abs_url('legg-til/') . "?popup=1&url='+encodeURIComponent(location.href)+'&tittel='+encodeURIComponent(document.title),'onskeliste','width=520,height=720');})();";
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

<h2 class="mt">På mobilen: bruk «Del»</h2>
<ul>
<li><strong>Android:</strong> Åpne <?= e($navn) ?> i Chrome, trykk på menyen (⋮) og velg «Legg til på startsiden». Da dukker Ønskeliste opp i «Del»-menyen når du deler en lenke fra en nettbutikk.</li>
<li><strong>iPhone:</strong> Kopier lenken til produktet, åpne <?= e($navn) ?> og lim den inn i «Legg til et ønske» – vi henter bilde og pris. Du kan også legge siden på hjemskjermen via Del-knappen → «Legg til på Hjem-skjerm».</li>
</ul>

<h2 class="mt">Driver du en nettbutikk?</h2>
<p>Legg en «Legg i ønskeliste»-knapp på produktsidene dine. <a href="<?= e(url('for-butikker/')) ?>">Se hvordan</a>.</p>
