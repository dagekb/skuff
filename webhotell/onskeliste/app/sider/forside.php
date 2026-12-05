<?php
defined('OL') or exit;
$side['klasse'] = 'bare';
$b = bruker();
$lag = url($b ? 'ny/' : 'nybruker/');
?>
    <section class="hero">
      <div class="hero-text">
        <p class="kicker">Gratis ønskeliste på nett</p>
        <h1>Ønskeliste på nett – <em>litt enklere</em> for alle</h1>
        <p class="lead">Samle ønskene dine fra hvilken som helst nettbutikk, og del listen med familie og venner. De krysser av for det de kjøper. Du ser ikke hva som er kjøpt, så overraskelsen er bevart.</p>
        <div class="row-actions">
          <a class="btn btn-brand btn-big" href="<?= e($lag) ?>">Lag din ønskeliste</a>
<?php if ($b): ?>
          <a class="btn btn-light btn-big" href="<?= e(url('yours/')) ?>">Mine lister</a>
<?php else: ?>
          <a class="btn btn-light btn-big" href="<?= e(url('logginn/')) ?>">Logg inn</a>
<?php endif; ?>
        </div>
        <p class="hero-note">Gratis å bruke. Giverne trenger verken bruker eller app.</p>
      </div>
      <figure class="hero-figure">
        <figcaption>Hva er på ønske&shy;listen din?</figcaption>
        <img src="<?= e(url('assets/gave-fri.png?v=' . V)) ?>" alt="Mann som kikker fram bak en stor, rød gave" width="145" height="320">
      </figure>
    </section>

    <section class="section">
      <h2 class="section-head">Slik virker det</h2>
      <ol class="steps">
        <li><strong>Lag en liste</strong><span>Lim inn lenker fra nettbutikker, så henter vi bilde, navn og pris. Eller skriv inn ønskene selv.</span></li>
        <li><strong>Del lenken</strong><span>Send den på SMS, WhatsApp eller e-post, eller skriv ut en QR-kode til invitasjonen.</span></li>
        <li><strong>Gavene krysses av</strong><span>Giverne reserverer, kjøper eller spleiser. Du ser ingenting før etterpå.</span></li>
      </ol>
    </section>

    <section class="section">
      <h2 class="section-head">Det giverne ser</h2>
      <div class="split">
        <div>
          <p>Alle som får lenken, kan se listen uten å lage bruker. De markerer hva de kjøper, reserverer noe de skal kjøpe senere, eller går sammen om en større gave.</p>
          <p>Du ser ingenting av dette. Når dagen er over, kan du åpne takkelisten og se hvem som ga hva.</p>
        </div>
        <div class="demo" aria-hidden="true">
          <p class="demo-title">Emmas juleønsker <span class="muted">· 24. desember</span></p>
          <ul class="demo-list">
            <li><span>Kosebamse</span><span class="muted">349 kr</span><span class="tag tag-green">✓ Kjøpt av mormor</span></li>
            <li><span>Sparkesykkel</span><span class="muted">899 kr</span><span class="tag tag-yellow">Reservert av tante Kari</span></li>
            <li><span>Bokpakke</span><span class="muted">299 kr</span><span class="tag">Ledig</span></li>
            <li><span>Ullgenser, str. 116</span><span class="muted">449 kr</span><span class="tag">Ledig</span></li>
          </ul>
          <p class="demo-foot">Emma ser ikke denne siden.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-head">Mer enn en liste</h2>
      <ul class="link-list">
        <li><a href="<?= e(url('nissevenn/')) ?>"><strong>Nissevenn</strong><span>Trekk hemmelig julenisse for familien, klassen eller jobben. Hver deltaker får sin egen lenke.</span></a></li>
        <li><a href="<?= e(url('gaveideer/')) ?>"><strong>Gaveidéer</strong><span>Det folk faktisk ønsker seg – til jul, bursdag, konfirmasjon og bryllup.</span></a></li>
        <li><a href="<?= e(url('gaveideer/bryllup/')) ?>"><strong>Bryllup og konfirmasjon</strong><span>Legg til pengeønske med Vipps, la gjestene spleise på de store gavene, og få takkeliste etterpå.</span></a></li>
        <li><a href="<?= e(url('verktoy/')) ?>"><strong>Legg til fra nettbutikker</strong><span>Et bokmerke på PC-en, eller «Del» fra mobilen. Ett trykk fra produktsiden.</span></a></li>
      </ul>
    </section>

    <section class="section">
      <h2 class="section-head">Har du fått en ønskeliste?</h2>
      <div>
        <p>Åpne lenken du har fått, eller søk etter listen her.</p>
        <form method="get" action="<?= e(url('search/')) ?>" class="search-row finder">
          <label for="home-q" class="sr-only">Søk</label>
          <input type="search" name="q" id="home-q" placeholder="Navn på listen eller navn på eier">
          <button type="submit" class="btn">Søk</button>
        </form>
      </div>
    </section>

    <section class="final-cta">
      <h2>Hva er på ønskelisten din?</h2>
      <a class="btn btn-brand btn-big" href="<?= e($lag) ?>">Lag din ønskeliste</a>
    </section>
