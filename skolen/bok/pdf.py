"""Hjelper til lag-pdf.js. forside: forsiden som lite bilde. steder: hvilken side hvert merke står på. ferdig: bokmerker, tittel og språk."""
import json, sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject
gjor, fil = sys.argv[1:3]
if gjor == "forside":
    from PIL import Image
    Image.open(fil).convert("RGB").resize((420, 594), Image.LANCZOS).save(sys.argv[3], quality=82, method=6); sys.exit()
r = PdfReader(fil)
side = {k: r.get_destination_page_number(d) + 1 for k, d in r.named_destinations.items()}
side = {k.lstrip("/"): v for k, v in side.items()}
if gjor == "steder":
    print(json.dumps(side))
else:
    o = json.load(sys.stdin); w = PdfWriter(clone_from=fil); mor = None
    for nivaa, tekst, merke in o["merker"]:
        if merke not in side: continue
        p = w.add_outline_item(tekst, side[merke] - 1, parent=mor if nivaa else None)
        if not nivaa: mor = p
    w.add_metadata({"/Title": o["tittel"], "/Author": "Skolen, skuff.no", "/Subject": o["fag"]})
    w.root_object[NameObject("/Lang")] = TextStringObject("nb-NO")
    w.write(fil)
    # Merkingen for skjermlesere er over hundre tusen små objekter i en mattebok. Pakket sammen blir filen under halvparten så stor
    try:
        import pikepdf
        with pikepdf.open(fil, allow_overwriting_input=True) as q: q.save(fil, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True)
    except ImportError: print("(pikepdf mangler: filen er ikke pakket)", file=sys.stderr)
    print(f"{len(r.pages)} sider")
