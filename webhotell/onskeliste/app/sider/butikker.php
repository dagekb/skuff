<?php
defined('OL') or exit;
$side['tittel'] = 'For nettbutikker';
$mal = abs_url('legg-til/');
$stil = 'display:inline-block;padding:8px 14px;border-radius:6px;background:#434343;color:#fff;font:14px sans-serif;text-decoration:none';
$k1 = '<a class="onskeliste-knapp" href="' . $mal . '" target="_blank" rel="noopener" onclick="this.href=\'' . $mal . '?url=\'+encodeURIComponent(location.href)+\'&tittel=\'+encodeURIComponent(document.title)" style="' . $stil . '">Legg i ønskeliste</a>';
$k2 = '<a href="' . $mal . '?url=PRODUKTLENKE" target="_blank" rel="noopener" style="' . $stil . '">Legg i ønskeliste</a>';
?>
<h1>For nettbutikker</h1>
<p>Kundene dine ønsker seg ting fra deg – la dem legge produktene rett i ønskelisten sin. Når familie og venner skal kjøpe gaven, kommer de tilbake til <strong>din</strong> butikk.</p>
<ul>
<li>Gratis, og ingen avtale trengs.</li>
<li>Vi henter navn, pris og bilde automatisk fra produktsiden (Open Graph eller schema.org/Product).</li>
<li>Giverne sendes rett til produktsiden din når de skal kjøpe.</li>
</ul>

<h2 class="mt">Knapp som finner produktet selv (enklest)</h2>
<p>Lim inn denne koden der du vil ha knappen på produktsiden:</p>
<textarea class="code" rows="4" readonly data-select-on-focus><?= e($k1) ?></textarea>

<h2 class="mt">Knapp med fast lenke</h2>
<p>Bytt ut <code>PRODUKTLENKE</code> med produktets adresse (URL-kodet):</p>
<textarea class="code" rows="4" readonly data-select-on-focus><?= e($k2) ?></textarea>

<h2 class="mt">Spørsmål?</h2>
<p><a href="<?= e(url('feedback/')) ?>">Ta kontakt</a>.</p>
