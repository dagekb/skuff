<?php
defined('OL') or exit;
$side['tittel'] = 'Søk etter ønskeliste';
$sok = mb_substr(trim((string)($_GET['q'] ?? '')), 0, 100);
$treff = [];
if ($sok !== '') {
    $side['noindex'] = true;
    // En liste-id eller en limt inn lenke går rett til listen.
    $kode = preg_match('~/l/([a-z0-9]{6,16})~', $sok, $m) ? $m[1] : (preg_match('/^[a-z0-9]{6,16}$/', $sok) ? $sok : '');
    if ($kode !== '' && hent_liste($kode)) redirect('l/' . $kode . '/');
    if (mb_strlen($sok) >= 2 && bremse('sok|' . ip_hash(), 60, 600)) {
        $like = '%' . addcslashes($sok, '%_\\') . '%';
        $treff = q('SELECT l.kode, l.navn, l.anledning, b.fornavn, b.etternavn, (SELECT COUNT(*) FROM ol_onsker o WHERE o.liste_id = l.id) AS antall
                    FROM ol_lister l JOIN ol_brukere b ON b.id = l.bruker_id
                    WHERE l.sokbar = 1 AND (l.navn LIKE ? OR CONCAT(b.fornavn, " ", b.etternavn) LIKE ?) ORDER BY l.endret DESC LIMIT 50', [$like, $like])->fetchAll();
    }
}
?>
<h1>Søk etter ønskeliste</h1>
<form method="get" action="<?= e(url('search/')) ?>" class="search-row">
<label for="s-q" class="sr-only">Søk</label>
<input type="search" id="s-q" name="q" value="<?= e($sok) ?>" placeholder="Skriv inn ønskeliste-id, ønskelistenavn eller navn på eier" autofocus>
<button type="submit" class="btn">Søk etter liste</button>
</form>
<p class="muted small">Viser bare ønskelister der eieren har valgt at den skal være søkbar. Har du fått en lenke, kan du bare åpne den.</p>
<?php if ($sok !== ''): ?>
<?php   if ($treff): ?>
<div class="table lists-table mt">
  <div class="thead"><span>Liste</span><span>Eier</span><span>Anledning</span><span class="num">Ønsker</span></div>
<?php     foreach ($treff as $l): ?>
  <div class="trow">
    <span class="cell-main"><a href="<?= e(url('l/' . $l['kode'] . '/')) ?>"><strong><?= e($l['navn']) ?></strong></a></span>
    <span data-label="Eier"><?= e(fullt_navn($l)) ?></span>
    <span data-label="Anledning"><?= e(anledning_navn((int)$l['anledning'])) ?></span>
    <span class="num" data-label="Ønsker"><?= (int)$l['antall'] ?></span>
  </div>
<?php     endforeach; ?>
</div>
<?php   else: ?>
<p class="mt">Fant ingen søkbare lister for «<?= e($sok) ?>». Be den som eier listen om å sende deg lenken.</p>
<?php   endif; ?>
<?php endif; ?>
