<?php
defined('OL') or exit;
// Gaveidéer: det som oftest står på søkbare lister, per anledning.
$slug = $arg[0] ?? '';
$anl = 0;
foreach (ANLEDNINGER as $id => [, $s]) if ($s === $slug) $anl = $id;
if (($slug !== '' && !$anl) || isset($arg[1])) ikke_funnet();

const INGRESS = [
    11 => 'Gaver til babyshower: det vordende foreldre faktisk trenger.',
    9 => 'Bryllupsgaver og ønskeliste til bryllup: det brudepar ønsker seg mest, fra kjøkkenet til bryllupsreisen.',
    1 => 'Bursdagsgaver til store og små – hentet fra ekte ønskelister.',
    5 => 'Dåpsgaver som varer: fra det klassiske til det praktiske.',
    4 => 'Farsdagsgaver han faktisk ønsker seg.',
    8 => 'Gaver til forlovelsesfesten.',
    12 => 'Innflyttingsgaver til det nye hjemmet.',
    2 => 'Julegaver: det folk ønsker seg til jul i år.',
    7 => 'Konfirmasjonsgaver: det konfirmantene ønsker seg mest.',
    3 => 'Morsdagsgaver hun blir glad for.',
    6 => 'Gaver til navnefest.',
    10 => 'Gaveidéer til alle andre anledninger.',
];
$side['tittel'] = $anl ? 'Gaveidéer til ' . mb_strtolower(ANLEDNINGER[$anl][0]) : 'Gaveidéer';
$hvor = 'l.sokbar = 1 AND o.type = "vanlig"' . ($anl ? ' AND l.anledning = ' . $anl : '');
$ideer = q("SELECT MIN(o.navn) AS navn, COUNT(DISTINCT l.id) AS lister, MAX(o.bilde) AS bilde, MIN(o.pris) AS pris, MAX(o.lenke) AS lenke
            FROM ol_onsker o JOIN ol_lister l ON l.id = o.liste_id WHERE $hvor
            GROUP BY LOWER(o.navn) ORDER BY lister DESC, MAX(o.id) DESC LIMIT 40")->fetchAll();
$slugs = [];
foreach (ANLEDNINGER as $id => [$navn, $s]) $slugs[$navn] = $s;
ksort($slugs, SORT_LOCALE_STRING);
$annet = $slugs['Annet']; unset($slugs['Annet']); $slugs['Annet'] = $annet;
?>
<h1><?= e($side['tittel']) ?></h1>
<p><?= e($anl ? INGRESS[$anl] : 'Tom for idéer? Her er gaveidéer til alle anledninger – det folk oftest ønsker seg på ekte ønskelister.') ?></p>
<nav class="chips" aria-label="Anledninger">
<a class="chip<?= $anl ? '' : ' active' ?>" href="<?= e(url('gaveideer/')) ?>">Alle</a>
<?php foreach ($slugs as $navn => $s): ?>
<a class="chip<?= $s === $slug ? ' active' : '' ?>" href="<?= e(url('gaveideer/' . $s . '/')) ?>"><?= e($navn) ?></a>
<?php endforeach; ?>
</nav>
<?php if ($ideer): ?>
<ul class="idea-cards">
<?php foreach ($ideer as $i): ?>
  <li class="idea-card">
    <?= thumb((string)$i['bilde'], '', 'thumb-small') ?>
    <div class="card-body"><strong><?= e($i['navn']) ?></strong>
      <span class="meta"><?= e(implode(' · ', array_filter([kr($i['pris'] === null ? null : (int)$i['pris']), (int)$i['lister'] > 1 ? 'på ' . (int)$i['lister'] . ' lister' : '']))) ?></span></div>
    <div class="card-actions">
      <a class="btn btn-small" href="<?= e(url('legg-til/?' . http_build_query(array_filter(['tittel' => $i['navn'], 'url' => $i['lenke']])))) ?>" rel="nofollow">+ Ønsk deg denne</a>
<?php   if ($i['lenke'] !== ''): ?>      <a class="btn btn-small btn-light" href="<?= e($i['lenke']) ?>" target="_blank" rel="noopener nofollow">Se hos <?= e(vert($i['lenke'])) ?></a><?php endif; ?>
    </div>
  </li>
<?php endforeach; ?>
</ul>
<?php else: ?>
<p class="muted mt">Her kommer det gaveidéer etter hvert som flere lager ønskelister. Se <a href="<?= e(url('all/')) ?>">andres lister</a> for inspirasjon.</p>
<?php endif; ?>
<div class="cta-box mt">
<strong>Slipp å gjette neste gang</strong>
<span>Lag en ønskeliste og del den – da vet alle hva du ønsker deg, og ingen kjøper det samme.</span>
<a class="btn" href="<?= e(url(bruker() ? 'ny/' : 'nybruker/')) ?>">Lag ønskeliste gratis</a>
</div>
