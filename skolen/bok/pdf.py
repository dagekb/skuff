"""Hjelper til lag-pdf.js. forside: forsiden som lite bilde. steder: hvilken side hvert merke står på. ferdig: bokmerker, tittel og språk."""
import json, re, sys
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
        with pikepdf.open(fil, allow_overwriting_input=True) as q:
            # Koordinatene har opptil ni sifre. To desimaler er nok på papir, og tar en god del mindre plass
            minne = {}
            def tall(m):
                a = m[0]
                if a not in minne:
                    v = float(a); h = abs(v); t = (b"%.*f" % (2 if h >= 10 else 3 if h >= 1 else 5, v)).rstrip(b"0").rstrip(b".")
                    minne[a] = b"0" if t in (b"", b"-", b"-0") else t.replace(b"0.", b".", 1) if re.match(rb"-?0\.", t) else t
                return minne[a]
            lange, linje = re.compile(rb"-?\d*\.\d{3,}"), re.compile(rb"^[-\d. ]+ (?:m|l|c|re|v|y)$", re.M)
            # Chromium setter fargeovergangen både som strek og fyll. Noen PDF-lesere (poppler) bruker da gjennomsiktigheten til forrige strek, så den tas bort der bare flaten fylles
            overgang = re.compile(rb"/Pattern CS/Pattern cs/P\d+ SCN(/P\d+ scn\n)(.*?)(?= rg\n|/Pattern CS|\nQ\n|\Z)", re.S)
            fyll = lambda m: m[0] if re.search(rb"\n(?:S|s|B\*?|b\*?|T[jJ])\n| T[jJ]\n", m[2]) else b"/Pattern cs" + m[1] + m[2]
            like = {}
            def felles(d):   # like ordbøker deles i stedet for å stå i hvert eneste lag
                k = d.unparse()
                if k not in like: like[k] = q.make_indirect(d)
                return like[k]
            for x in list(q.objects):
                if not isinstance(x, pikepdf.Stream) or "/Length1" in x or x.get("/Subtype") not in (None, "/Form"): continue
                if x.get("/Subtype") == "/Form":
                    for n in ("/Resources", "/Group"):
                        if n in x and not x[n].is_indirect:
                            if n == "/Resources" and "/ProcSet" in x[n]: del x[n]["/ProcSet"]
                            x[n] = felles(x[n])
                for_ = x.read_bytes()
                if b" m\n" in for_ or b" re\n" in for_:
                    ny = overgang.sub(fyll, linje.sub(lambda m: lange.sub(tall, m[0]), for_))
                    if len(ny) < len(for_): x.write(ny)
            q.save(fil, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True)
    except ImportError: print("(pikepdf mangler: filen er ikke pakket)", file=sys.stderr)
    print(f"{len(r.pages)} sider")
