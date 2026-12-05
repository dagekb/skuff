<?php
defined('OL') or exit;
if (bruker()) redirect('yours/');
$side['tittel'] = 'Lag bruker';
$side['klasse'] = 'slim';
$side['noindex'] = true;
$inn = ['fornavn' => '', 'etternavn' => '', 'epost' => ''];

if (er_post()) {
    $inn = ['fornavn' => post('fornavn', 60), 'etternavn' => post('etternavn', 60), 'epost' => mb_strtolower(post('epost', 190))];
    $p = (string)($_POST['passord'] ?? '');
    $feil = '';
    if (honningkrukke()) redirect('');
    if ($inn['fornavn'] === '' || $inn['etternavn'] === '') $feil = 'Skriv inn både fornavn og etternavn.';
    elseif (!filter_var($inn['epost'], FILTER_VALIDATE_EMAIL)) $feil = 'E-postadressen ser ikke riktig ut.';
    elseif (strlen($p) < 8) $feil = 'Passordet må ha minst 8 tegn.';
    elseif ($p !== (string)($_POST['passord2'] ?? '')) $feil = 'Passordene er ikke like.';
    elseif (!bremse('nybruker|' . ip_hash(), 5, 3600)) $feil = 'For mange nye brukere herfra nå. Prøv igjen om en stund.';
    elseif (verdi('SELECT 1 FROM ol_brukere WHERE epost = ?', [$inn['epost']])) $feil = 'Det finnes allerede en bruker med denne e-postadressen. Logg inn i stedet.';
    if ($feil !== '') {
        flash($feil, 'error');
    } else {
        q('INSERT INTO ol_brukere (fornavn, etternavn, epost, pass_hash, nyhetsbrev) VALUES (?, ?, ?, ?, ?)',
            [$inn['fornavn'], $inn['etternavn'], $inn['epost'], password_hash($p, PASSWORD_DEFAULT), empty($_POST['nyhetsbrev']) ? 0 : 1]);
        logg_inn((int)db()->lastInsertId(), true);
        flash('Velkommen, ' . $inn['fornavn'] . '! Lag din første ønskeliste.');
        $etter = $_SESSION['etter_inn'] ?? null;
        unset($_SESSION['etter_inn']);
        redirect($etter && str_starts_with($etter, cfg('base')) ? substr($etter, strlen(cfg('base'))) : 'ny/');
    }
}
?>
<h1>Lag bruker</h1>
<p class="muted">Gratis – du trenger bare navn, e-post og et passord.</p>
<form method="post" action="<?= e(url('nybruker/')) ?>" class="form">
<?= csrf_felt() . hp_felt() ?>
<fieldset>
<legend>Brukerinformasjon</legend>
<div class="field"><label for="r-f">Fornavn</label><input type="text" id="r-f" name="fornavn" value="<?= e($inn['fornavn']) ?>" autocomplete="given-name" required maxlength="60"></div>
<div class="field"><label for="r-l">Etternavn</label><input type="text" id="r-l" name="etternavn" value="<?= e($inn['etternavn']) ?>" autocomplete="family-name" required maxlength="60"></div>
</fieldset>
<fieldset>
<legend>Profilinformasjon</legend>
<div class="field"><label for="r-e">E-postadresse</label><input type="email" id="r-e" name="epost" value="<?= e($inn['epost']) ?>" autocomplete="email" required maxlength="190"></div>
<div class="field"><label for="r-p">Passord</label><input type="password" id="r-p" name="passord" autocomplete="new-password" required minlength="8"><small>Minst 8 tegn.</small></div>
<div class="field"><label for="r-p2">Gjenta passord</label><input type="password" id="r-p2" name="passord2" autocomplete="new-password" required minlength="8"></div>
</fieldset>
<p class="muted small">Ved å bli medlem godtar du <a href="<?= e(url('vilkar/')) ?>">vilkårene</a>. Les om <a href="<?= e(url('personvern/')) ?>">personvern</a>.</p>
<div class="row-actions">
<button type="submit" class="btn btn-big">Bli medlem</button>
<span class="muted small">Navnet ditt vises på listene du deler.</span>
</div>
</form>
<p class="auth-alt">Har du allerede bruker? <a href="<?= e(url('logginn/')) ?>">Logg inn</a></p>
