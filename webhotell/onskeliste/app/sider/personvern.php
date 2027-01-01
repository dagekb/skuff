<?php
defined('OL') or exit;
$side['tittel'] = 'Personvern og informasjonskapsler';
?>
<h1>Personvern og informasjonskapsler</h1>
<p>Behandlingsansvarlig er den som driver <?= e(cfg('drift')) ?>. Du når oss via <a href="<?= e(url('feedback/')) ?>">tilbakemeldingsskjemaet</a>.</p>
<h2>Hva vi lagrer</h2>
<ul>
<li><strong>Brukeren din:</strong> fornavn, etternavn, e-postadresse og passordet ditt (kryptert, så ingen kan lese det), og om du har sagt ja til e-post med tips.</li>
<li><strong>Listene dine:</strong> det du skriver inn, bilder (lastet opp eller hentet fra butikkens produktside), og eventuelt Vipps-nummer du selv legger inn.</li>
<li><strong>Kjøp, reservasjoner og meldinger mellom givere:</strong> navnet du oppgir, hva du registrerer og når.</li>
<li><strong>Nissevenn:</strong> navn og eventuelle e-postadresser arrangøren legger inn, og hvem som skal gi til hvem.</li>
<li><strong>Tilbakemeldinger og rapporter:</strong> det du skriver i skjemaet.</li>
<li><strong>Spillene og sidene på skuff.no:</strong> kontoen gjelder også der. Vi lagrer spillene, rekordene, resultatene, listene og innstillingene dine, så alt er der neste gang du kommer, også på en annen enhet. Voksne med konto kan bruke barnas sider, og den som driver skuff.no, bestemmer hvem som får tilgang til resten.</li>
<li><strong>Profiler til barna:</strong> lager du profiler, lagrer vi navnet eller kallenavnet du skriver, måneden og året barnet er født, dyret på profilen, hva den har tilgang til, og det barnet gjør på sidene (mynter, stjerner, spill og tegninger). Vi ber ikke om etternavn, e-post eller hele fødselsdatoen til barn. Bare du som eier kontoen, ser og styrer profilene.</li>
<li><strong>Fødselsdatoen din</strong>, hvis du bruker skuff.no: noen sider vises ikke for dem under 18 år. Den vises bare for deg og den som driver skuff.no.</li>
</ul>
<p>Navnet ditt vises på listene du deler. Kjøp og meldinger vises bare for andre givere, ikke for den som eier listen (med mindre eieren selv åpner takkelisten). Vi selger ikke opplysninger, viser ikke reklame og bruker ingen sporing.</p>

<h2 class="mt">E-post</h2>
<p>Vi sender bare e-post du har bedt om: innloggingslenke, nytt passord, beskjed når du får tilgang til skuff.no, lenker til nissevenn-trekninger, og morgenbrevet fra Livsplanleggeren hvis du har slått det på.</p>

<h2 class="mt">Informasjonskapsler</h2>
<p>Siden bruker bare de informasjonskapslene som trengs for at den skal virke:</p>
<ul>
<li><code>onskeliste</code> – holder deg pålogget mens du bruker siden.</li>
<li><code>ol_husk</code> – «Husk meg»: holder deg pålogget på ønskelisten og sidene på skuff.no (spillene, Livsplanleggeren og resten) i 90 dager etter at du sist var innom.</li>
<li><code>ol_kontoer</code> – de andre kontoene som er pålogget på samme enhet, så man kan bytte mellom dem. De varer også i 90 dager etter siste bruk.</li>
<li><code>ol_gjest</code> – husker navnet du registrerer kjøp med når du ikke har bruker, så du kan angre egne kjøp.</li>
<li><code>ol_tema</code> – husker om du har valgt lys eller mørk modus.</li>
</ul>

<h2 class="mt">Rettighetene dine</h2>
<p>Under <a href="<?= e(url('konto/')) ?>">Kontoinnstillinger</a> kan du endre navn, e-post og passord, og slette brukeren din med alle profilene, listene, spillene og tegningene. Én profil sletter du på <a href="<?= e(ko_side()) ?>#profiler">kontosiden på skuff.no</a>. Du kan be om innsyn eller retting ved å <a href="<?= e(url('feedback/')) ?>">sende oss en melding</a>, og du kan klage til Datatilsynet.</p>
