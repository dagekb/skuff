"""Hjelper til lag-pdf.js. forside: forsiden som lite bilde. steder: hvilken side hvert merke står på. tomt og hopp: hvor tomme sidene er nederst. bredde: om noe er bredere enn arket. ferdig: bokmerker, tittel og språk."""
import json, re, sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject
gjor, fil = sys.argv[1:3]
if gjor == "bredde":  # hvor bredt det bredeste i boka er (px). Er noe bredere enn arket (652), krymper Chrome hele boka
    k = [float(x) for p in PdfReader(fil).pages[3:40:6] for x in re.findall(rb"\nq\n([\d.]+) 0 0 [\d.]+ [\d.\-]+ [\d.\-]+ cm", p.get_contents().get_data()[:6000])]
    print(round(172 / 25.4 * 96 * 3.125 / max([x for x in k if 2 < x < 3.1249] or [3.125]))); sys.exit()  # det største tallet under full størrelse: de mindre er tegninger som er skalert
if gjor == "forside":
    from PIL import Image
    Image.open(fil).convert("RGB").resize((420, 594), Image.LANCZOS).save(sys.argv[3], quality=82, method=6); sys.exit()
if gjor in ("tomt", "hopp"):  # tomt: hvor stor del av hver av sidene som er tom nederst. hopp: oppgavene som begynner øverst på en side, og hvor tom siden foran er
    import glob, os, subprocess, tempfile
    from PIL import Image
    ut, vis = {}, sys.argv[3:]
    if gjor == "hopp":
        tekst = [[l.strip() for l in x.split("\n") if l.strip()][:2] for x in subprocess.run(["pdftotext", "-layout", fil, "-"], check=True, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL).stdout.decode().split("\f")]
        forst = {i: m[1] for i, x in enumerate(tekst) if len(x) > 1 and (m := re.match(r"Oppgaver til (\d+[A-Z])$", x[1]))}; vis = [str(i) for i in forst]
    with tempfile.TemporaryDirectory() as d:
        for n in vis:
            subprocess.run(["pdftoppm", "-r", "16", "-gray", "-f", n, "-l", n, fil, f"{d}/{n}"], check=True, stderr=subprocess.DEVNULL)
            b = Image.open(glob.glob(f"{d}/{n}-*.pgm")[0]); w, h = b.size; topp, bunn = int(h * .075), int(h * .925)
            rader = [y for y in range(topp, bunn) if min(b.crop((int(w * .07), y, int(w * .93), y + 1)).tobytes()) < 225]
            ut[n] = 1 - ((rader[-1] if rader else topp) - topp) / (bunn - topp)
    if gjor == "hopp":  # står overskriften helt alene på siden, har oppgavene også hoppet
        alene = {m[1] for x in tekst if len(x) == 2 and (m := re.match(r"Oppgaver til (\d+[A-Z])$", x[1]))}
        ut = {**{forst[int(n)]: x for n, x in ut.items()}, **{k: 1 for k in alene}}
    print(json.dumps(ut)); sys.exit()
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
            # Fotografier og malerier (kunst og håndverk) legger Chromium inn ukomprimert, omtrent 1,3 MB hver. Som JPEG blir de rundt en tiendedel. Tegninger er vektorer og røres ikke
            import io
            from PIL import Image
            for x in list(q.objects):
                if not isinstance(x, pikepdf.Stream) or x.get("/Subtype") != "/Image" or x.get("/Filter") != "/FlateDecode" or "/SMask" in x or x.get("/BitsPerComponent") != 8: continue
                bredde, hoyde = int(x.Width), int(x.Height); raa = x.read_bytes()
                if bredde * hoyde < 20000 or len(raa) != bredde * hoyde * 3: continue
                ut = io.BytesIO(); Image.frombytes("RGB", (bredde, hoyde), raa).save(ut, "JPEG", quality=84, optimize=True, progressive=False)
                if ut.tell() < int(x.Length):
                    x.write(ut.getvalue(), filter=pikepdf.Name("/DCTDecode"))
                    if "/DecodeParms" in x: del x["/DecodeParms"]
            q.save(fil, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True)
    except ImportError: print("(pikepdf mangler: filen er ikke pakket)", file=sys.stderr)
    print(f"{len(r.pages)} sider")
