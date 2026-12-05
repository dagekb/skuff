<?php
defined('OL') or exit;
if (bruker()) redirect('yours/');
$side['tittel'] = 'Logg inn';
$side['klasse'] = 'slim';
$side['noindex'] = true;
$epost = '';

if (er_post()) {
    $epost = mb_strtolower(post('epost', 190));
    $b = filter_var($epost, FILTER_VALIDATE_EMAIL) ? rad('SELECT * FROM ol_brukere WHERE epost = ?', [$epost]) : null;
    if (!empty($_POST['lenke'])) {
        // Innloggingslenke på e-post. Samme svar uansett om brukeren finnes.
        if ($b && bremse('lenke|' . $epost, 3, 900) && bremse('lenke-ip|' . ip_hash(), 10, 3600)) {
            $t = lag_nokkel((int)$b['id'], 'lenke', 30);
            send_epost($b['epost'], 'Innloggingslenke', "Hei {$b['fornavn']}!\n\nTrykk på lenken for å logge inn. Den virker i 30 minutter og bare én gang:\n\n" . abs_url('lenke/?t=' . $t) . "\n\nHvis du ikke ba om dette, kan du se bort fra e-posten.");
        }
        flash('Hvis det finnes en bruker med den adressen, har vi sendt en innloggingslenke. Sjekk e-posten din.', 'info');
        redirect('logginn/');
    }
    if (!bremse('inn|' . $epost, 8, 900) || !bremse('inn-ip|' . ip_hash(), 30, 900)) {
        flash('For mange forsøk. Vent et kvarter, eller bruk «Send meg en innloggingslenke».', 'error');
    } elseif ($b && password_verify((string)($_POST['passord'] ?? ''), $b['pass_hash'])) {
        logg_inn((int)$b['id'], !empty($_POST['husk']));
        $etter = $_SESSION['etter_inn'] ?? null;
        unset($_SESSION['etter_inn']);
        redirect($etter && str_starts_with($etter, cfg('base')) ? substr($etter, strlen(cfg('base'))) : 'yours/');
    } else {
        flash('Feil e-postadresse eller passord.', 'error');
    }
}
?>
<h1>Logg inn</h1>
<p class="muted">Velkommen tilbake! Logg inn for å se listene dine.</p>
<form method="post" action="<?= e(url('logginn/')) ?>" class="stack">
<?= csrf_felt() ?>
<label for="lf-main-e" class="sr-only">E-postadresse</label>
<input type="email" name="epost" id="lf-main-e" placeholder="E-postadresse" autocomplete="email" value="<?= e($epost) ?>" required>
<label for="lf-main-p" class="sr-only">Passord</label>
<input type="password" name="passord" id="lf-main-p" placeholder="Passord" autocomplete="current-password">
<label class="check"><input type="checkbox" name="husk" value="1" checked> Husk meg på denne enheten</label>
<div class="row-actions">
<button type="submit" class="btn">Logg inn</button>
<button type="submit" name="lenke" value="1" class="linklike small" formnovalidate>Send meg en innloggingslenke</button>
</div>
<a href="<?= e(url('glemtpassord/')) ?>" class="small">Glemt passord?</a>
</form>
<p class="auth-alt">Har du ikke bruker? <a href="<?= e(url('nybruker/')) ?>">Lag en gratis</a></p>
