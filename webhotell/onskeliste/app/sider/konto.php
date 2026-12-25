<?php
defined('OL') or exit;
$b = krev_innlogging();
$side['tittel'] = 'Kontoinnstillinger';
$side['noindex'] = true;

if (er_post()) {
    $gjor = post('do', 20);
    if ($gjor === 'profil') {
        $f = post('fornavn', 60); $l = post('etternavn', 60); $ep = mb_strtolower(post('epost', 190));
        if ($f === '' || $l === '') flash('Skriv inn både fornavn og etternavn.', 'error');
        elseif (!filter_var($ep, FILTER_VALIDATE_EMAIL)) flash('E-postadressen ser ikke riktig ut.', 'error');
        elseif (verdi('SELECT 1 FROM ol_brukere WHERE epost = ? AND id <> ?', [$ep, $b['id']])) flash('E-postadressen er i bruk av en annen bruker.', 'error');
        else { q('UPDATE ol_brukere SET fornavn = ?, etternavn = ?, epost = ? WHERE id = ?', [$f, $l, $ep, $b['id']]);
            // Lenker sendt til den gamle adressen beviser ikke at den nye er din (se ko_eier_bekreftet).
            if ($ep !== mb_strtolower((string)$b['epost'])) { q('DELETE FROM ol_nokler WHERE bruker_id = ? AND type <> "husk"', [$b['id']]); ko_logg('konto', 'Byttet e-postadresse', (int)$b['id']); }
            flash('Lagret.');
        }
    } elseif ($gjor === 'passord') {
        $p = (string)($_POST['passord'] ?? '');
        if (!password_verify((string)($_POST['gammelt'] ?? ''), $b['pass_hash'])) flash('Det gamle passordet stemmer ikke.', 'error');
        elseif (strlen($p) < 8) flash('Passordet må ha minst 8 tegn.', 'error');
        elseif ($p !== (string)($_POST['passord2'] ?? '')) flash('Passordene er ikke like.', 'error');
        else {
            $ny = password_hash($p, PASSWORD_DEFAULT);
            q('UPDATE ol_brukere SET pass_hash = ? WHERE id = ?', [$ny, $b['id']]);
            $_SESSION['pm'] = passordmerke($ny); // denne økten fortsetter, de andre logges ut
            ko_logg('konto', 'Byttet passord', (int)$b['id']);
            q('DELETE FROM ol_nokler WHERE bruker_id = ?', [$b['id']]);
            flash('Passordet er endret.');
        }
    } elseif ($gjor === 'slett') {
        if (!password_verify((string)($_POST['passord'] ?? ''), $b['pass_hash'])) {
            flash('Passordet stemmer ikke. Brukeren ble ikke slettet.', 'error');
        } else {
            require_once __DIR__ . '/../hent.php';
            foreach (q('SELECT id FROM ol_lister WHERE bruker_id = ?', [$b['id']])->fetchAll(PDO::FETCH_COLUMN) as $lid) slett_liste((int)$lid);
            q('DELETE FROM ol_nokler WHERE bruker_id = ?', [$b['id']]);
            // Matplanen (matplan.php) hører til brukeren og slettes sammen med den.
            try { q('DELETE FROM mp_planer WHERE bruker_id = ?', [$b['id']]); } catch (PDOException $e) { /* tabellen finnes ikke ennå */ }
            try { q('DELETE FROM sk_lager WHERE bruker_id = ?', [$b['id']]); } catch (PDOException $e) { /* tabellen finnes ikke ennå */ }
            // Kalenderabonnementet og morgenbrevet (kalender.php).
            foreach (['kv_feed', 'kv_brukere'] as $t) { try { q("DELETE FROM $t WHERE bruker_id = ?", [$b['id']]); } catch (PDOException $e) { /* tabellen finnes ikke ennå */ } }
            q('DELETE FROM ol_brukere WHERE id = ?', [$b['id']]);
            logg_ut();
            ko_slett((int)$b['id']); // tilgangen, loggen og enhetene i den felles kontoen
            flash('Brukeren din og alle listene er slettet.', 'info');
            redirect('');
        }
    }
    redirect('konto/');
}
?>
<h1>Kontoinnstillinger</h1>
<form method="post" action="<?= e(url('konto/')) ?>" class="form narrow">
<?= csrf_felt() ?><input type="hidden" name="do" value="profil">
<fieldset>
<legend>Navn og e-post</legend>
<div class="field"><label for="k-f">Fornavn</label><input type="text" id="k-f" name="fornavn" value="<?= e($b['fornavn']) ?>" required maxlength="60"></div>
<div class="field"><label for="k-l">Etternavn</label><input type="text" id="k-l" name="etternavn" value="<?= e($b['etternavn']) ?>" required maxlength="60"></div>
<div class="field"><label for="k-e">E-postadresse</label><input type="email" id="k-e" name="epost" value="<?= e($b['epost']) ?>" required maxlength="190"></div>
</fieldset>
<button type="submit" class="btn">Lagre</button>
</form>

<form method="post" action="<?= e(url('konto/')) ?>" class="form narrow mt">
<?= csrf_felt() ?><input type="hidden" name="do" value="passord">
<fieldset>
<legend>Bytt passord</legend>
<div class="field"><label for="k-g">Gammelt passord</label><input type="password" id="k-g" name="gammelt" autocomplete="current-password" required></div>
<div class="field"><label for="k-p">Nytt passord</label><input type="password" id="k-p" name="passord" autocomplete="new-password" required minlength="8"><small>Minst 8 tegn.</small></div>
<div class="field"><label for="k-p2">Gjenta nytt passord</label><input type="password" id="k-p2" name="passord2" autocomplete="new-password" required minlength="8"></div>
</fieldset>
<button type="submit" class="btn">Bytt passord</button>
</form>

<details class="fold mt" id="slett">
<summary><h2>Slett brukeren</h2><span class="muted small">Sletter brukeren og alle listene dine for godt.</span></summary>
<form method="post" action="<?= e(url('konto/')) ?>" class="form narrow" data-confirm="Vil du virkelig slette brukeren og alle listene dine? Dette kan ikke angres.">
<?= csrf_felt() ?><input type="hidden" name="do" value="slett">
<div class="field"><label for="k-s">Skriv passordet ditt for å bekrefte</label><input type="password" id="k-s" name="passord" autocomplete="current-password" required></div>
<button type="submit" class="btn btn-danger">Slett brukeren min</button>
</form>
</details>
