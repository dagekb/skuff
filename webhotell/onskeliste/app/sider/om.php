<?php
defined('OL') or exit;
$navn = cfg('navn') . cfg('tld');
$side['tittel'] = 'Om ' . $navn;
?>
<h1>Om <?= e($navn) ?></h1>
<p><?= e($navn) ?> er laget for å gjøre gaver litt enklere for alle: du lager en ønskeliste, deler den, og de som skal gi deg noe, krysser av for det de kjøper – uten at du ser det.</p>
<ul>
<li>Gratis å bruke, både for deg og for giverne.</li>
<li>Giverne trenger ikke bruker eller app.</li>
<li>Ingen reklame, ingen provisjonslenker, og vi selger aldri opplysninger om deg.</li>
</ul>

<h2 class="mt">Dette kan du gjøre</h2>
<ul>
<li>Lime inn en lenke fra en nettbutikk og få navn, pris og bilde hentet automatisk.</li>
<li>Dele listen med lenke, QR-kode eller telefonens delingsmeny.</li>
<li>La giverne kjøpe, reservere eller spleise – uten at du ser det.</li>
<li>Ønske deg penger med Vipps-nummer, gavekort eller en overraskelse.</li>
<li>Åpne takkelisten etterpå og se hvem som ga hva.</li>
<li>Trekke <a href="<?= e(url('nissevenn/')) ?>">nissevenn</a> for familien, klassen eller jobben.</li>
</ul>

<h2 class="mt">Kontakt</h2>
<p>Siden drives av <?= e(cfg('drift')) ?>.</p>
<p><a href="<?= e(url('feedback/')) ?>">Send oss en melding</a> · <a href="<?= e(url('for-butikker/')) ?>">For nettbutikker</a></p>
