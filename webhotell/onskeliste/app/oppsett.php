<?php
// Sideoppsettet: topp, meny og bunn rundt innholdet på hver side.
declare(strict_types=1);
defined('OL') or exit;

const V = '1';

function logo(): string {
    return '<a class="logo" href="' . e(url()) . '" aria-label="' . e(cfg('navn') . cfg('tld')) . ' – til forsiden"><span class="logo-text">' . e(cfg('navn')) . '<span class="logo-tld">' . e(cfg('tld')) . '</span></span></a>';
}

function vis_side(array $side, string $innhold): void {
    $b = bruker();
    $mork = tema() === 'dark';
    $navn = cfg('navn') . cfg('tld');
    $tittel = $side['tittel'] !== '' ? $side['tittel'] . ' – ' . $navn : $navn . ' – Lag ønskeliste på nett';
    $beskrivelse = $side['beskrivelse'] ?: 'Lag ønskeliste på nett, del den med familie og venner, og la dem krysse av for det de kjøper – uten at du ser det.';
    $a = fn(string $k) => $side['aktiv'] === $k ? ' class="active"' : '';
    $temaLenke = '?tema=' . ($mork ? 'lys' : 'mork');
    $temaTekst = $mork ? 'Bytt til lys modus' : 'Bytt til mørk modus';
    ?><!doctype html>
<html lang="no" data-theme="<?= $mork ? 'dark' : 'light' ?>">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?= e($tittel) ?></title>
<meta name="description" content="<?= e($beskrivelse) ?>">
<?php if ($side['noindex']): ?><meta name="robots" content="noindex">
<?php endif; ?>
<meta property="og:type" content="website">
<meta property="og:site_name" content="<?= e($navn) ?>">
<meta property="og:title" content="<?= e($tittel) ?>">
<meta property="og:description" content="<?= e($beskrivelse) ?>">
<meta property="og:image" content="<?= e(abs_url('assets/og.png')) ?>">
<meta name="theme-color" content="<?= $mork ? '#161513' : '#faf8f3' ?>">
<link rel="icon" href="<?= e(url('assets/favicon.png?v=' . V)) ?>">
<link rel="apple-touch-icon" href="<?= e(url('assets/icon-180.png?v=' . V)) ?>">
<link rel="manifest" href="<?= e(url('manifest.webmanifest')) ?>">
<link rel="stylesheet" href="<?= e(url('assets/style.css?v=' . V)) ?>">
<link rel="stylesheet" href="<?= e(url('assets/ekstra.css?v=' . V)) ?>">
<script src="<?= e(url('assets/app.js?v=' . V)) ?>" defer></script>
</head>
<body class="<?= e($side['klasse']) ?>" data-base="<?= e(cfg('base')) ?>">
<a class="skip" href="#innhold">Hopp til innholdet</a>
<header class="top">
  <div class="top-inner">
    <?= logo() ?>
    <input type="checkbox" id="nav-t" class="nav-t sr-only" aria-label="Vis menyen">
    <nav class="menu" aria-label="Hovedmeny">
<?php if ($b): ?>
      <a href="<?= e(url('yours/')) ?>"<?= $a('yours') ?>>Mine lister</a>
<?php endif; ?>
      <a href="<?= e(url('gaveideer/')) ?>"<?= $a('gaveideer') ?>>Gaveidéer</a>
      <a href="<?= e(url('nissevenn/')) ?>"<?= $a('nissevenn') ?>>Nissevenn</a>
      <a href="<?= e(url('all/')) ?>"<?= $a('all') ?>>Andres lister</a>
      <a href="<?= e(url('search/')) ?>"<?= $a('search') ?>>Søk</a>
<?php if (!$b): ?>
      <a class="menu-cta" href="<?= e(url('nybruker/')) ?>">Lag ønskeliste – gratis</a>
<?php endif; ?>
    </nav>
    <div class="top-user">
<?php if ($b): ?>
      <details class="user-menu">
        <summary><?= e($b['fornavn']) ?></summary>
        <div class="dropdown">
          <a href="<?= e(url('yours/')) ?>">Mine lister</a>
          <a href="<?= e(url('ny/')) ?>">Lag ny liste</a>
          <a href="<?= e(url('verktoy/')) ?>">Legg til fra nettbutikker</a>
          <a href="<?= e(url('konto/')) ?>">Kontoinnstillinger</a>
          <form method="post" action="<?= e(url('loggut/')) ?>"><?= csrf_felt() ?><button type="submit">Logg ut</button></form>
        </div>
      </details>
<?php else: ?>
      <a class="top-login" href="<?= e(url('logginn/')) ?>">Logg inn</a>
      <a class="btn btn-brand btn-small top-cta" href="<?= e(url('nybruker/')) ?>">Lag ønskeliste</a>
<?php endif; ?>
      <a class="theme-toggle" href="<?= e($temaLenke) ?>" rel="nofollow" data-theme-toggle title="<?= e($temaTekst) ?>" aria-label="<?= e($temaTekst) ?>"><span aria-hidden="true"></span></a>
      <label for="nav-t" class="burger"><span class="sr-only">Meny</span><i></i><i></i><i></i></label>
    </div>
  </div>
</header>
<div class="page">
  <main class="content" id="innhold">
<?= flash_ut() ?>
<?= $innhold ?>
  </main>
<?php if ($side['sidefelt'] !== ''): ?>
  <aside class="side no-print"><?= $side['sidefelt'] ?></aside>
<?php endif; ?>
</div>
<footer class="foot">
  <div class="foot-inner">
    <div class="foot-brand">
      <?= logo() ?>
      <p>Ønskeliste på nett – litt enklere for alle.</p>
    </div>
    <nav aria-label="Tjenesten">
      <strong>Tjenesten</strong>
      <a href="<?= e(url($b ? 'ny/' : 'nybruker/')) ?>">Lag ønskeliste</a>
      <a href="<?= e(url('gaveideer/')) ?>">Gaveidéer</a>
      <a href="<?= e(url('nissevenn/')) ?>">Nissevenn</a>
      <a href="<?= e(url('all/')) ?>">Andres lister</a>
      <a href="<?= e(url('verktoy/')) ?>">Legg til fra nettbutikker</a>
    </nav>
    <nav aria-label="Om oss">
      <strong>Om</strong>
      <a href="<?= e(url('om/')) ?>">Om siden</a>
      <a href="<?= e(url('for-butikker/')) ?>">For nettbutikker</a>
      <a href="<?= e(url('vilkar/')) ?>">Vilkår</a>
      <a href="<?= e(url('personvern/')) ?>">Personvern</a>
      <a href="<?= e(url('feedback/')) ?>">Gi tilbakemelding</a>
    </nav>
  </div>
  <p class="foot-copy">© <?= date('Y') ?> <?= e(cfg('drift')) ?> · <a href="<?= e($temaLenke) ?>" rel="nofollow" data-theme-toggle data-theme-label><?= $mork ? 'Lys modus' : 'Mørk modus' ?></a></p>
</footer>
</body>
</html>
<?php
}
