<?php
defined('OL') or exit;
$navn = cfg('navn') . cfg('tld');
$side['tittel'] = 'Vilkår for bruk';
?>
<h1>Vilkår for bruk</h1>
<p class="muted small">Sist oppdatert 5. desember 2026.</p>
<h2>Tjenesten</h2>
<p><?= e($navn) ?> (driftet av <?= e(cfg('drift')) ?>) lar deg lage ønskelister, dele dem og la andre registrere kjøp. Tjenesten er gratis og leveres som den er. Vi gjør vårt beste for at den alltid virker, men kan ikke garantere det.</p>
<h2 class="mt">Ditt ansvar</h2>
<ul>
<li>Du er ansvarlig for det du skriver i listene dine, og for at du har rett til å dele bilder du laster opp.</li>
<li>Det er ikke lov å bruke siden til ulovlig, støtende eller villedende innhold, spam eller markedsføring.</li>
<li>Lister kan skjules eller slettes hvis de bryter vilkårene. Alle kan rapportere en liste.</li>
</ul>
<h2 class="mt">Kjøp og betaling</h2>
<p><?= e($navn) ?> selger ikke varene på listene, og håndterer ingen betaling. Kjøp skjer direkte i butikkene, og pengeønsker (Vipps) går rett til den som eier listen. Vi er ikke part i noe kjøp og har ikke ansvar for butikkenes varer, priser eller levering. Priser og bilder hentes automatisk og kan være utdaterte.</p>
<h2 class="mt">Avslutning</h2>
<p>Du kan slette brukeren din og alle listene dine når som helst under Kontoinnstillinger. Les også om <a href="<?= e(url('personvern/')) ?>">personvern</a>.</p>
