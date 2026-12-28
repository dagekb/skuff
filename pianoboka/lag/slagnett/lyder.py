# Lager øvingsmateriale til hammerdetektoren i Pianoboka (js/slagnett.js, brukt av lagSlag i js/lytt.js). Kjøres bare for hånd.
#   pip install numpy scipy torch, og programmet espeak-ng til snakket
#   python tale.py                    norsk datastemme til tale/
#   python lyder.py <nr> <sekunder>   korte lydbiter regnet ut her (pianoer, rom, mikrofoner, sang, snakk, dunk) til data/. Med «v» til slutt: bare vanskelige, der
#                                     tonen klinger fortsatt og en stemme begynner på samme tone. Med «igjen» til slutt: samme tangent to ganger på rad, der den
#                                     andre ofte er mye svakere (slik barn spiller)
#   python tren.py <sekunder> <navn>  trener på alt i data/ og skriver <navn>.json, som limes inn i js/slagnett.js (tren.py --js)
# Hvert eksempel: 4 kanaler x 10 deltoner x 21 vinduer (44 ms, hvert 8. ms, fra 64 ms før til 96 ms etter). Svaret er om akkurat den tangenten ble slått an da.
# Ingen lydopptak er brukt. Endres vinduene, deltonene eller formen på nettet, må lagSlag() i js/lytt.js endres likt.
import numpy as np, sys, glob, time
from scipy.signal import fftconvolve, lfilter, butter
SR=24000; W=1056; HOP=192; PRE=8; POST=13; T=PRE+POST; H=10; LEN=int(1.25*SR)
V=.5-.5*np.cos(2*np.pi*(np.arange(W)+.5)/W); V/=V.sum()
TT=np.arange(LEN)/SR
def hz(m): return 440*2**((m-69)/12)
def Bn(m): return .0003*2**((m-60)/10)
TALE=[np.load(f) for f in sorted(glob.glob('tale/*.npy'))]
class Piano:
    def __init__(s,r):
        s.r=r; s.st=r.normal(0,7); s.pr=r.uniform(1,7); s.Bf=2**r.normal(0,.6); s.slope=r.uniform(.35,.95); s.pos=r.uniform(6.5,9.5); s.svev=10**r.uniform(-1,.9); s.seed=int(r.integers(1<<30)); s.dec=2**r.normal(0,.5); s.dunk=10**r.uniform(-2,-.3); s.eq=np.cumsum(r.normal(0,1.6,60)); s.eq-=s.eq.mean()
    def key(s,m):
        q=np.random.default_rng(s.seed+m); return dict(c=s.st+q.normal(0,s.pr/2),am=q.normal(0,4.5,24),un=q.normal(0,s.svev,3),n=3 if m>50 else 2)
    def slag(s,m,t0,vel,hold):
        r=s.r; k=s.key(m); y=np.zeros(LEN); n0=int(t0*SR); 
        if n0>=LEN-10: return y
        n0=max(n0,0); t=TT[:LEN-n0]; f0=hz(m+k['c']/100); B=Bn(m)*s.Bf; br=s.slope*(.75+.5*vel)
        att=r.uniform(.0008,.005); d0=s.dec*(1.6)*2**((m-60)/16); rel=np.where(t>hold,np.exp(-(t-hold)*r.uniform(9,30)),1.)
        nh=min(22,int(9000/f0)+1)
        for h in range(1,nh+1):
            f=f0*h*np.sqrt(1+B*h*h)
            if f>8500: break
            a=vel*np.exp(-(h-1)*(1-br)*.62)*(abs(np.sin(np.pi*h/s.pos))+.12)*10**((k['am'][h-1]+np.interp(12*np.log2(f/60),np.arange(60)*1.5,s.eq)+r.normal(0,1.2))/20)
            d1=d0*(1+.28*h)*r.uniform(1.5,3); d2=d0*(1+.2*h)*.35; env=(.65*np.exp(-d1*t)+.35*np.exp(-d2*t))*np.minimum(1,t/att)
            for u in range(k['n']): y[n0:]+=a/k['n']*env*rel*np.sin(2*np.pi*f*2**(k['un'][u]/1200)*t+r.uniform(0,.9)+ (h%2)*np.pi*0)
        # treverk og hammer: dunk rett før og i slaget
        for _ in range(4):
            f=r.uniform(50,420); tt=TT[:max(0,LEN-n0)]; y[n0:]+=vel*s.dunk*r.uniform(.2,1)*np.exp(-tt*r.uniform(20,90))*np.sin(2*np.pi*f*tt+r.uniform(0,6))
        L=min(int(.02*SR),LEN-n0); y[n0:n0+L]+=vel*s.dunk*r.uniform(0,1.2)*r.normal(size=L)*np.exp(-np.arange(L)/SR*r.uniform(150,500))
        return y
def stemme(r,noter):
    # noter: [(tone, start, slutt)] sammenhengende sang med samme strupe
    y=np.zeros(LEN); sur=r.normal(0,28); vib=r.choice([0,1])*r.uniform(5,40); vf=r.uniform(4.5,6.5); tilt=r.uniform(.5,1.5); pust=10**r.uniform(-2.3,-.8)
    c=np.full(LEN,np.nan); e=np.zeros(LEN)
    forr=None
    for (m,a,b) in noter:
        i,j=max(0,int(a*SR)),min(LEN,int(b*SR)); 
        if j-i<200: continue
        t=TT[:j-i]; fr=(forr-m)*100 if forr is not None and r.random()<.6 else -r.uniform(0,400)*(r.random()<.7); cc=m*100+sur+r.normal(0,25)+fr*np.exp(-t/r.uniform(.01,.09))+r.normal(0,40)*(t/t[-1]-.5)+vib*np.minimum(1,t/.2)*np.sin(2*np.pi*vf*t+r.uniform(0,6)); c[i:j]=cc; forr=m
        opp=r.uniform(.008,.11); ned=r.uniform(.02,.1); e[i:j]=np.maximum(e[i:j],np.minimum(1,t/opp)*np.minimum(1,(t[-1]-t)/ned)*r.uniform(.6,1))
    if np.all(np.isnan(c)): return y
    ok=~np.isnan(c); c=np.interp(np.arange(LEN),np.flatnonzero(ok),c[ok]); c+=np.convolve(r.normal(0,1,LEN),np.ones(400)/20,'same')*r.uniform(.3,3); f=hz(c/100); ph=2*np.pi*np.cumsum(f)/SR
    F=[]; 
    for (m,a,b) in noter: F.append([r.uniform(280,1000),r.uniform(850,2700),r.uniform(2300,3800),r.uniform(3500,4800)])
    F=np.array(F); mid=np.array([(a+b)/2 for _,a,b in noter]); o=np.argsort(mid); Ft=[np.interp(TT,mid[o],F[o,k]) for k in range(4)]
    for h in range(1,20):
        q=f*h; 
        if q.min()>8000: break
        g=np.zeros(LEN)+.06
        for k,bw in enumerate((90,130,190,260)): g=g+(1.3,1,.7,.4)[k]/(1+((q-Ft[k])/(bw+.05*Ft[k]))**2)
        y+=e*g*h**-tilt*np.sin(ph*h+r.uniform(0,.3))
    st=r.normal(size=LEN)*e*pust; y+=lfilter(*butter(1,[1500/12000,7000/12000],'band'),st)*(1+.8*np.sin(ph))
    for (m,a,b) in noter:
        if r.random()<.65: # konsonant
            L=int(r.uniform(.01,.1)*SR); i=int((a-r.uniform(0,.09))*SR); lo=r.uniform(300,4000)
            if 0<=i<LEN-L: y[i:i+L]+=r.uniform(.05,.8)*lfilter(*butter(1,[lo/12000,min(11000,lo*2.5)/12000],'band'),r.normal(size=L))*np.hanning(L)**r.uniform(.2,1)
    return y
def rom(r):
    rt=r.uniform(.12,.9); n=int(min(.5,rt)*SR); ir=r.normal(size=n)*np.exp(-6.9*np.arange(n)/SR/rt); lo=r.uniform(2500,9000); ir=lfilter(*butter(1,lo/12000),ir); ir*=10**(r.uniform(-22,-4)/20)/np.sqrt((ir**2).sum()+1e-9); ir[:int(r.uniform(.001,.006)*SR)]=0; ir[0]=1
    for _ in range(r.integers(0,8)): ir[int(r.uniform(.001,.12)*SR) % n]+=r.normal(0,.22)
    return ir
def mikrofon(r,y):
    y=lfilter(*butter(1,r.uniform(40,330)/12000,'high'),y)
    for _ in range(r.integers(0,4)): # topper og daler
        f=np.exp(r.uniform(np.log(150),np.log(6000))); g=10**(r.uniform(-9,9)/20); q=r.uniform(.6,4); w=2*np.pi*f/SR; al=np.sin(w)/(2*q); A=np.sqrt(g); y=lfilter([1+al*A,-2*np.cos(w),1-al*A],[1+al/A,-2*np.cos(w),1-al/A],y)
    s=np.std(y)+1e-9; st=r.normal(size=LEN); br=np.convolve(r.normal(size=LEN),np.ones(30)/6,'same'); y=y+s*10**(r.uniform(-60,-18)/20)*(st*r.random()+br*r.random())
    if r.random()<.25: g=np.sqrt(np.convolve(y**2,np.ones(1200)/1200,'same'))+.1*s; y=y/(g**r.uniform(.2,.7)) # automatisk styrke
    if r.random()<.1: y=np.tanh(y/s/r.uniform(1.5,5))
    return y
def trekk(y,m,t,st):
    # 4 kanaler x 10 deltoner x 21 vinduer
    f0=hz(m+st/100); hh=np.arange(1,H+1); f=np.concatenate([f0*hh*np.sqrt(1+Bn(m)*hh*hh),f0*(hh-.5)]); i0=int(round(t*SR))-W//2-PRE*HOP; idx=i0+np.arange(T)[:,None]*HOP+np.arange(W)
    if i0<0 or idx[-1,-1]>=LEN: return None
    fr=y[idx]*V; K=np.exp(-2j*np.pi*f[:,None]*np.arange(W)/SR); Z=K@fr.T*np.exp(-2j*np.pi*f[:,None]*np.arange(T)*HOP/SR); A=np.abs(Z); ok=(f<5300)[:,None]
    ref=(A[:H]*ok[:H]).max()+1e-12; L=np.clip(np.log(A/ref+1e-6),-7,0)/3.5+1; L=np.where(ok,L,-1.); d=Z[:H,1:]*np.conj(Z[:H,:-1]); d=d/(np.abs(d)+1e-15); d=np.concatenate([d[:,:1],d],1); d=np.where(ok[:H],d,0)
    return np.stack([L[:H],L[H:],d.real,d.imag]).astype(np.float16)
def scene(r):
    p=Piano(r); X=[];Y=[];M=[];K=[]; m0=int(r.choice(np.arange(48,85),p=None)) if r.random()<.35 else int(r.integers(57,78)); sl=[]; t0=.62+r.uniform(-.1,.1)
    # toner før: klinger fortsatt, ofte den samme tonen
    for _ in range(r.choice([0,1,2,3],p=[.25,.4,.25,.1])):
        a=t0-r.uniform(.13,.6); m=m0 if r.random()<.35 else m0+int(r.choice([-7,-5,-4,-3,-2,-1,1,2,3,4,5,7,12,-12])); sl.append((m,a,10**r.uniform(-1.1,0),r.uniform(.1,1.2) if r.random()<.75 else 9))
    igjen=IGJEN and r.random()<.8; svak=None
    if igjen: # samme tangent to ganger på rad, som når et barn spiller: den andre er ofte mye svakere. Tangenten slippes som regel før den slås an igjen
        d=r.uniform(.17,.6); f=10**r.uniform(-.7,0); sl=[q for q in sl if q[0]!=m0][:1]+[(m0,t0-d,f,d-r.uniform(.01,.16) if r.random()<.75 else 9)]; svak=max(.012,f*10**-r.uniform(.1,1.35))
    vrien=(IGJEN and r.random()<(.4 if igjen else .6)) or (VRIEN and r.random()<.6)
    if vrien and not igjen: sl=[q for q in sl if q[0]!=m0]; sl+=[(m0,t0-r.uniform(.17,.6),10**r.uniform(-1.1,0),9 if r.random()<.6 else r.uniform(.2,.7))] if r.random()<.75 else []
    hoved=(not vrien) and (igjen or r.random()<.78)
    if hoved:
        sl.append((m0,t0,svak or 10**r.uniform(-1.4,.1),r.uniform(.1,.6) if r.random()<.8 else 9))
        if r.random()<.22:
            for _ in range(r.integers(1,3)): sl.append((m0+int(r.choice([-24,-20,-17,-15,-12,-8,-5,-4,-3,3,4,5,7,8,9])),t0+r.normal(0,.012),10**r.uniform(-1,0),9))
    y=np.zeros(LEN)
    for m,a,v,h in sl: y+=p.slag(m,a,v,h)
    ref=np.sqrt(np.mean(y[int(.5*SR):int(.9*SR)]**2)) if sl else .05; ref=max(ref,1e-3); vn=[]
    u=r.random()*(.62 if vrien else 1); v=None
    if u<.62: # sang, helst i samme tone som pianoet
        a=t0+r.uniform(-.2,.2); m=m0 if r.random()<(.85 if vrien else .62) else m0+int(r.choice([-12,-12,-5,-4,-3,-2,-1,1,2,3,4,5,12])); vn=[(m+r.normal(0,.22),a,a+r.uniform(.15,.6))]; b=a
        for _ in range(3):
            if b<.1: break
            c=b-r.uniform(0,.12)*(r.random()<.5); b=c-r.uniform(.15,.5); vn.insert(0,(vn[0][0]*0+m0+int(r.choice([-5,-4,-2,-1,0,0,1,2,4,5]))+r.normal(0,.22),b,c))
        if vn[-1][2]<1.0 and r.random()<.7: vn.append((m0+int(r.choice([-3,-2,0,1,2,4])),vn[-1][2]+r.uniform(0,.05),1.25))
        v=stemme(r,vn)
    elif u<.76 and TALE:
        x=TALE[r.integers(len(TALE))]; q=2**r.uniform(-.35,.35); i=r.integers(0,max(1,len(x)-int(LEN*q)-2)); v=np.interp(np.arange(LEN)*q+i,np.arange(len(x)),x)
    if v is not None:
        n=np.sqrt(np.mean(v[int(.45*SR):int(1.*SR)]**2))+1e-6; y=y*r.uniform(.8,1)+v/n*ref*10**(r.uniform(-16,8)/20)*(1 if sl else 1)
    for _ in range(r.choice([0,0,0,1,2])): # dunk og klirr som ikke er piano
        i=int(r.uniform(.3,.9)*SR); L=int(.08*SR); f=r.uniform(60,3000); tt=np.arange(L)/SR; y[i:i+L]+=ref*r.uniform(.3,4)*(r.normal(size=L)*r.random()+np.sin(2*np.pi*f*tt))*np.exp(-tt*r.uniform(30,200))
    y=fftconvolve(y,rom(r))[:LEN]; y=mikrofon(r,y); st=p.st+r.normal(0,5)
    def legg(m,t,vekt=1):
        if not 45<=m<=88: return
        naer=[abs(t-a) for q,a,_,_ in sl if q==m]; d=min(naer) if naer else 9; okt=[abs(t-a) for q,a,_,_ in sl if q!=m and (q-m)%12==0]
        if .007<d<.042 or (okt and min(okt)<.12 and d>.007): return
        x=trekk(y,m,t,st)
        if x is not None: X.append(x); Y.append(1 if d<=.007 else 0); M.append(m); K.append((1 if v is not None else 0)+(2 if vn else 0))
    if hoved:
        for _ in range(3): legg(m0,t0+r.uniform(-.006,.006))
        for q in r.choice([-7,-5,-4,-3,-2,-1,1,2,3,4,5,7],3,replace=False): legg(m0+int(q),t0+r.uniform(-.02,.03))
        legg(m0,t0+r.uniform(.05,.25)); legg(m0,t0-r.uniform(.05,.12))
        for q,a,_,_ in sl:
            if q!=m0 and abs(a-t0)<.03: legg(q,a+r.uniform(-.006,.006))
    else:
        for _ in range(8 if vrien else 3): legg(m0,t0+r.uniform(-.15,.25))
    for m,a,b in vn[-3:]: legg(int(round(m)),a+r.uniform(-.03,.1)); legg(int(round(m)),a+r.uniform(0,.05))
    legg(int(r.integers(55,80)),r.uniform(.45,.85)); return X,Y,M,K
VRIEN=len(sys.argv)>3 and sys.argv[3]!='igjen'; IGJEN=len(sys.argv)>3 and sys.argv[3]=='igjen'
if __name__=='__main__':
    nr,sek=int(sys.argv[1]),float(sys.argv[2]); r=np.random.default_rng(1000+nr); X=[];Y=[];M=[];K=[];t=time.time();n=0
    while time.time()-t<sek:
        a=scene(r); n+=1
        for l,q in zip((X,Y,M,K),a): l+=q
    np.savez(f'data/d{nr}.npz',X=np.stack(X),Y=np.array(Y,np.uint8),M=np.array(M,np.uint8),K=np.array(K,np.uint8)); print(nr,n,'scener',len(Y),'eksempler',round(np.mean(Y),3))
