<?php
defined('OL') or exit;
$side['tittel'] = 'Andres lister';
$anl = isset(ANLEDNINGER[(int)($_GET['anledning'] ?? 0)]) ? (int)$_GET['anledning'] : 0;
$s = max(1, (int)($_GET['s'] ?? 1));
$per = 30;
$hvor = 'l.sokbar = 1 AND EXISTS (SELECT 1 FROM ol_onsker o WHERE o.liste_id = l.id)' . ($anl ? ' AND l.anledning = ' . $anl : '');
$totalt = (int)verdi("SELECT COUNT(*) FROM ol_lister l WHERE $hvor");
$lister = q("SELECT l.kode, l.navn, l.anledning, l.dato, b.fornavn, b.etternavn, (SELECT COUNT(*) FROM ol_onsker o WHERE o.liste_id = l.id) AS antall
             FROM ol_lister l JOIN ol_brukere b ON b.id = l.bruker_id WHERE $hvor ORDER BY l.endret DESC LIMIT $per OFFSET " . (($s - 1) * $per))->fetchAll();
$valg = [0 => 'Alle anledninger'];
foreach (ANLEDNINGER as $id => [$navn]) $valg[$id] = $navn;

function liste_tabell(array $lister): string {
    ob_start(); ?>
<div class="table lists-table">
  <div class="thead"><span>Liste</span><span>Eier</span><span>Anledning</span><span class="num">Ønsker</span></div>
<?php foreach ($lister as $l): ?>
  <div class="trow">
    <span class="cell-main"><a href="<?= e(url('l/' . $l['kode'] . '/')) ?>"><strong><?= e($l['navn']) ?></strong></a></span>
    <span data-label="Eier"><?= e(fullt_navn($l)) ?></span>
    <span data-label="Anledning"><?= e(anledning_navn((int)$l['anledning'])) ?></span>
    <span class="num" data-label="Ønsker"><?= (int)$l['antall'] ?></span>
  </div>
<?php endforeach; ?>
</div>
<?php
    return ob_get_clean();
}
?>
<h1>Andres lister</h1>
<p>Tom for idéer for hva du kan ønske deg? Se på andre sine lister for inspirasjon og idéer!</p>
<form method="get" action="<?= e(url('all/')) ?>" class="search-row" data-autosubmit>
<label for="b-occ"><strong>Velg anledning:</strong></label>
<select name="anledning" id="b-occ"><?= valg($valg, $anl) ?></select>
<button type="submit" class="btn">Velg</button>
</form>
<?php if (!$lister): ?>
<p class="muted mt">Ingen offentlige lister ennå.</p>
<?php else: ?>
<?= liste_tabell($lister) ?>
<?php   if ($totalt > $per): ?>
<p class="pager">
<?php     if ($s > 1): ?><a href="<?= e(url('all/?' . http_build_query(['anledning' => $anl, 's' => $s - 1]))) ?>">← Forrige</a><?php endif; ?>
  <span class="muted">Side <?= $s ?> av <?= (int)ceil($totalt / $per) ?></span>
<?php     if ($s * $per < $totalt): ?><a href="<?= e(url('all/?' . http_build_query(['anledning' => $anl, 's' => $s + 1]))) ?>">Neste →</a><?php endif; ?>
</p>
<?php   endif; ?>
<?php endif; ?>
<p class="muted small mt">Bare lister der eieren har valgt at de skal være søkbare, vises her.</p>
