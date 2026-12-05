<?php
defined('OL') or exit;
$navn = cfg('navn') . cfg('tld');
$side['tittel'] = 'Tilbakemelding';
$b = bruker();
$rapport = isset($_GET['liste']) && preg_match('/^[a-z0-9]{6,16}$/', (string)$_GET['liste']) ? hent_liste((string)$_GET['liste']) : null;
$inn = ['navn' => $b ? fullt_navn($b) : '', 'epost' => $b['epost'] ?? '', 'melding' => ''];

if (er_post()) {
    $inn = ['navn' => post('feedbacknavn', 100), 'epost' => post('feedbackepost', 190), 'melding' => post('feedbackmelding', 5000)];
    $listeId = (int)($_POST['liste_id'] ?? 0) ?: null;
    if (honningkrukke()) redirect('feedback/');
    if ($inn['melding'] === '') {
        flash('Skriv en melding først.', 'error');
    } elseif (!bremse('feedback|' . ip_hash(), 5, 3600)) {
        flash('Du har sendt mange meldinger nå. Prøv igjen om en stund.', 'error');
    } else {
        q('INSERT INTO ol_meldinger (type, navn, epost, tekst, liste_id) VALUES (?, ?, ?, ?, ?)', [$listeId ? 'rapport' : 'feedback', $inn['navn'], $inn['epost'], $inn['melding'], $listeId]);
        if (cfg('epost_admin')) {
            send_epost(cfg('epost_admin'), ($listeId ? 'Rapportert liste' : 'Tilbakemelding') . ' fra ' . ($inn['navn'] ?: 'ukjent'),
                $inn['melding'] . "\n\nFra: {$inn['navn']} {$inn['epost']}" . ($listeId ? "\nListe-id: $listeId" : ''));
        }
        flash('Takk! Meldingen er sendt.');
        redirect('feedback/');
    }
}
?>
<?php if ($rapport): ?>
<h1>Rapporter en liste</h1>
<p>Du rapporterer listen «<?= e($rapport['navn']) ?>». Fortell kort hva som er galt, så ser vi på den.</p>
<?php else: ?>
<h1>Tilbakemelding</h1>
<p><?= e($navn) ?> ønsker din mening om siden, både ris og ros. Ingenting er bedre for en utvikler enn å få konstruktiv kritikk. Da lærer vi, og brukerne får det de ønsker. En vinn-vinn-situasjon, med andre ord.</p>
<p><strong>Så ikke nøl, skriv hva du mener i feltet under! :)</strong></p>
<?php endif; ?>
<form method="post" action="<?= e(url('feedback/')) ?>" class="form">
<?= csrf_felt() . hp_felt() ?>
<?php if ($rapport): ?><input type="hidden" name="liste_id" value="<?= (int)$rapport['id'] ?>"><?php endif; ?>
<div class="grid-2">
<div class="field"><label for="f-n">Navn</label><input type="text" id="f-n" name="feedbacknavn" value="<?= e($inn['navn']) ?>" maxlength="100"></div>
<div class="field"><label for="f-e">E-post <span class="muted">(hvis du ønsker svar)</span></label><input type="email" id="f-e" name="feedbackepost" value="<?= e($inn['epost']) ?>" maxlength="190"></div>
</div>
<div class="field"><label for="f-m">Melding</label><textarea id="f-m" name="feedbackmelding" rows="8" maxlength="5000" required><?= e($inn['melding']) ?></textarea></div>
<button type="submit" class="btn">Send</button>
</form>
