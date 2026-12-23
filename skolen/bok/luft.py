# Hvor mye av hver side som er tom nederst: python3 -I luft.py <pdf> [grense]
import sys,subprocess,tempfile,glob,os
from PIL import Image
import re
pdf,gr=sys.argv[1],float(sys.argv[2]) if len(sys.argv)>2 else .4
with tempfile.TemporaryDirectory() as d:
    subprocess.run(["pdftoppm","-r","16","-gray",pdf,d+"/s"],check=True); u=[]
    fs=sorted(glob.glob(d+"/*.pgm"))
    for i,f in enumerate(fs):
        im=Image.open(f); w,h=im.size; t,b=int(h*.075),int(h*.925); px=im.load()
        last=t
        for y in range(b-1,t,-1):
            if min(px[x,y] for x in range(int(w*.07),int(w*.93)))<225: last=y; break
        u.append((i+1,1-(last-t)/(b-t)))
    s=[(i,round(a*100)) for i,a in u if a>gr]
    print(os.path.basename(pdf),len(fs),"sider,",len(s),"sider med mer enn",int(gr*100),"% tomt nederst:"," ".join(f"{i}({a})" for i,a in s))
