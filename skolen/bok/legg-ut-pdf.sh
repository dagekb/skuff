#!/bin/bash
# Legger ferdige PDF-er på grenen «boker», som siden laster dem ned fra: bash skolen/bok/legg-ut-pdf.sh <mappe med <bok-id>.pdf> [<bok-id> …]
# TILLEGG (miljøvariabel) er ekstra linjer i lagringsmeldingen. Grenen har alltid bare én lagring uten historikk, så den ikke vokser hver gang en bok lages på nytt. PDF-er som ligger der fra før og ikke er med nå, beholdes.
set -e
mappe=$(cd "$1" && pwd); shift; cd "$(dirname "$0")/../.."
[ $# -gt 0 ] && ider="$*" || ider=$(cd "$mappe" && ls ./*.pdf | sed 's#^\./##; s#\.pdf$##' | grep -E '^[a-z0-9-]+$')
export GIT_INDEX_FILE=$(mktemp -u)
git fetch -q origin boker 2>/dev/null && git read-tree FETCH_HEAD || git read-tree --empty
for id in $ider; do
  [ -f "skolen/bok/innhold/$id.js" ] || { echo "Ukjent bok: $id"; exit 1; }
  git update-index --add --cacheinfo "100644,$(git hash-object -w "$mappe/$id.pdf"),$id.pdf"
done
c=$(printf 'Lærebøkene som PDF\n\nLaget av skolen/bok/lag-pdf.js og lagt ut med skolen/bok/legg-ut-pdf.sh.\n%s\n' "$TILLEGG" | git commit-tree "$(git write-tree)")
git push -q -f origin "$c:refs/heads/boker"
git ls-tree -l "$c" | awk '{n++; s+=$4} END {printf "%d PDF-er på grenen boker, %.0f MB\n", n, s/1e6}'
rm -f "$GIT_INDEX_FILE"
