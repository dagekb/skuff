<?php
defined('OL') or exit;
$b = krev_innlogging();
$side['tittel'] = 'Mine lister';
$side['noindex'] = true;
$side['aktiv'] = 'yours';
$lister = q('SELECT l.*, (SELECT COUNT(*) FROM ol_onsker o WHERE o.liste_id = l.id) AS antall FROM ol_lister l WHERE l.bruker_id = ? ORDER BY l.endret DESC', [$b['id']])->fetchAll();
?>
<h1>Mine lister</h1>
<?php if (!$lister): ?>
<p>Du har ingen ønskelister ennå. Det tar under ett minutt å lage den første.</p>
<p><a class="btn btn-brand btn-big" href="<?= e(url('ny/')) ?>">Lag din første ønskeliste</a></p>
<?php else: ?>
<div class="table my-lists">
  <div class="thead"><span>Liste</span><span>Anledning</span><span class="num">Ønsker</span><span>Dato</span><span></span></div>
<?php foreach ($lister as $l): ?>
  <div class="trow">
    <span class="cell-main"><a href="<?= e(url('rediger/' . $l['kode'] . '/')) ?>"><strong><?= e($l['navn']) ?></strong></a><?= $l['sokbar'] ? ' <span class="tag">Søkbar</span>' : '' ?></span>
    <span data-label="Anledning"><?= e(anledning_navn((int)$l['anledning'])) ?></span>
    <span class="num" data-label="Ønsker"><?= (int)$l['antall'] ?></span>
    <span data-label="Dato"><?= e(dato_no($l['dato'])) ?></span>
    <span class="cell-actions">
      <a class="btn btn-small" href="<?= e(url('rediger/' . $l['kode'] . '/')) ?>">Rediger</a>
      <a class="btn btn-small btn-light" href="<?= e(url('l/' . $l['kode'] . '/')) ?>">Vis</a>
    </span>
  </div>
<?php endforeach; ?>
</div>
<p><a class="btn" href="<?= e(url('ny/')) ?>">Lag ny liste</a></p>
<?php endif; ?>
<div class="cta-box mt">
<strong>Legg til ønsker rett fra nettbutikken</strong>
<span>Med et bokmerke på PC-en eller «Del» på mobilen legger du til ønsker med ett trykk.</span>
<a class="btn btn-light" href="<?= e(url('verktoy/')) ?>">Se hvordan</a>
</div>
