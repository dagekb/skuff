# Fortsette på lærebøkene

Planen er 92 bøker: én per fag og trinn fra førskolen til VG3 (alle id-ene står i `OPPSKRIFT.md`). Eieren vil ha dem «nok utfylt til å dekke alt som skal læres», til å lese på siden og laste ned som PDF, og med én samlet norskbok per trinn. 23. desember 2026 ble det bestemt å gjøre ferdig førskolen, 1. og 2. trinn og bøkene som alt var begynt på. Samme kveld ba eieren om alle bøkene til 6. og 7. trinn. Resten (8. trinn til VG3) venter til eieren ber om det.

## Status
Bøkene som er ferdige og ligger ute, står i `pdf.json`. Resten av planen (92 id-er i `OPPSKRIFT.md`) mangler:
- **Ferdig (39):** alt fra førskolen til og med 4. trinn, alle fagene på 5. trinn, og `matte-6`, `samfunn-6` og `natur-6`. `matte-1t` er den første boka på videregående, laget som forbilde for stilen der.
- **Bestilt og i arbeid:** `norsk-6`, `engelsk-6` og `krle-6`, og hele 7. trinn.
- **Mangler på ungdomsskolen:** hele 8., 9. og 10. trinn.
- **Mangler på videregående:** alt unntatt `matte-1t`.

En bok tar omtrent en time å skrive og en halv time å kontrollere, og flere kan lages samtidig.

## Slik lages en bok
1. Én skriver boka i `innhold/<bok-id>.js` (og `…b.js`, `…c.js`) etter `OPPSKRIFT.md`, planen i `plan/`, målene i `plan/maal.js` og forklaringene i `fag/`. Se på en ferdig bok som forbilde: `norsk-1` (de yngste), `samfunn-6` (mellomtrinnet) eller `matte-1t` (ungdomsskole og videregående).
2. En annen kontrollerer alt: slår opp fakta, regner over oppgaver og fasit, sjekker at målene er dekket, leser språket og ser på alle sidene. Dette har funnet feil i hver eneste bok, så det må ikke hoppes over.
3. `node skolen/bok/test.js <bok-id>` uten feil. Tynne sider: `node skolen/bok/lag-pdf.js <mappe med full sti> <bok-id>` og `python3 -I skolen/bok/luft.py <mappe>/<bok-id>.pdf .45`.
4. `node skolen/bok/lag-pdf.js <mappe> <bok-id> --ferdig` lager den endelige PDF-en, forsiden og sidetallet.
5. `bash skolen/bok/legg-ut-pdf.sh <mappe> <bok-id>` legger PDF-en på grenen `boker` (eieren har sagt ja til at bøkene legges ut når de er kontrollert).
6. `node skolen/bok/lag-liste.js --publiser`, `node skolen/lag-indeks.js`, og `lag-liste.js --publiser` en gang til. Prøv med `node skolen/bok/prov-side.js http://localhost:<port>` før publisering og `… https://skuff.no` etterpå.

Er motoren (`motor.js`, `papir.js`, `bok.css`) eller en oppgave i `fag/` endret, må PDF-ene lages på nytt, ellers er boka på siden og PDF-en ulike.

## Dette har gått galt før
- Innledninger eller figurer som røper svaret på en oppgave. Svaralternativer der det riktige er klart lengst. Bilder rett under sin egen forklaring i «trekk strek».
- Fasit som bare gir ett av flere riktige svar. Historier der et spor aldri blir forklart.
- Mange halvtomme sider. En fortelling i bøkene til og med 4. trinn deles ikke, så legg noe nyttig foran den: skrivelinjer, en figur eller et spørsmål. Sammendrag blir finere med en figur (`samf`). To figurer i samme `samf` må ligge i en `<div style="display:grid">`.
- `tegn: [...]` med en fil som ikke finnes, eller hjelpefunksjoner som bare finnes i testene. Da åpner ikke boka seg på siden.
- Emojier fra 2021 eller nyere, som mangler på eldre iPad-er. Se alltid på PDF-en, for papir og skjerm er ikke like.
- Nakne påstander om tro. Skriv «mange kristne tror». Profeter i islam avbildes aldri.

## Innhold som er med med vilje
Læreplanen krever tekster om kropp, grenser og overgrep, vold, folkemord og fornorsking. De er saklige, sier alltid at det aldri er barnets skyld, og viser til Alarmtelefonen for barn og unge 116 111. Samiske ord og tekster bør helst leses av en som snakker samisk. Tall og lover med årstall bør ses over én gang i året.

## Rammer som er brukt
Hver bok for de yngste har sin egen rammefortelling med en gåte. Finn alltid en ny. Fra 4. trinn: radiostasjon på havna (norsk-4), forbyttede kofferter i Edinburgh (engelsk-4), gammelt hus på brygga og ti brev (krle-4), øya Sennif på et gammelt kart (samfunn-5), base på en steinvidde (natur-5), ballong til stratosfæren (matte-5), innesnødd på fjellhytta Stormbu (norsk-5), et filmteam i Skjellvika (engelsk-5), gamle skilt på et museum (natur-6), minigolfbane med ti hull (matte-6). Ikke røp løsningen på gåtene i omtaler eller på forsider.
