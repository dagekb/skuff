<?php
defined('OL') or exit;
require_once __DIR__ . '/../listeskjema.php';
$b = krev_innlogging();
$side['tittel'] = 'Lag ny liste';
$side['noindex'] = true;
$side['aktiv'] = 'yours';
$l = ['navn' => '', 'anledning' => 1, 'dato' => null, 'beskrivelse' => '', 'sokbar' => 0, 'tema' => '', 'vipps' => '', 'pengetekst' => ''];

if (er_post()) {
    $l = liste_fra_skjema();
    if ($l['navn'] === '') {
        flash('Gi listen et navn.', 'error');
    } elseif ((int)verdi('SELECT COUNT(*) FROM ol_lister WHERE bruker_id = ?', [$b['id']]) >= 100) {
        flash('Du har nådd grensen på 100 lister. Slett en gammel liste først.', 'error');
    } else {
        do { $kode = kode(8); } while (verdi('SELECT 1 FROM ol_lister WHERE kode = ?', [$kode]));
        q('INSERT INTO ol_lister (bruker_id, kode, navn, anledning, dato, beskrivelse, sokbar, tema) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [$b['id'], $kode, $l['navn'], $l['anledning'], $l['dato'], $l['beskrivelse'], $l['sokbar'], ['2' => 'jul', '9' => 'bryllup', '11' => 'baby', '1' => 'bursdag', '7' => 'konfirmasjon'][(string)$l['anledning']] ?? '']);
        flash('Listen er laget. Legg til det første ønsket!');
        $videre = $_SESSION['legg_til'] ?? null;
        redirect($videre ? 'legg-til/?' . http_build_query($videre + ['liste' => $kode]) : 'rediger/' . $kode . '/');
    }
}
?>
<p class="crumbs"><a href="<?= e(url('yours/')) ?>">← Mine lister</a></p>
<h1>Lag ny liste</h1>
<form method="post" action="<?= e(url('ny/')) ?>" class="form">
<?= csrf_felt() ?>
<?= liste_felter($l, false) ?>
<div class="row-actions">
<button type="submit" class="btn btn-big">Lag listen</button>
<span class="muted small">Du kan endre alt senere.</span>
</div>
</form>
