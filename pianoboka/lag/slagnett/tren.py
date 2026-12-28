import torch,numpy as np,glob,sys,json,base64,time
import torch.nn as nn
torch.manual_seed(1); torch.set_num_threads(int(sys.argv[3]) if len(sys.argv)>3 else 4)
SEK=float(sys.argv[1]); UT=sys.argv[2]
fs=sorted(glob.glob('data/d*.npz')); D=[np.load(f) for f in fs]; X=np.concatenate([d['X'] for d in D]); Y=np.concatenate([d['Y'] for d in D]).astype(np.float32); M=np.concatenate([d['M'] for d in D]).astype(np.float32); K=np.concatenate([d['K'] for d in D])
n=len(Y); val=np.zeros(n,bool); 
c=0
for d in D: k=len(d['Y']); val[c+int(k*.93):c+k]=1; c+=k
print(n,'eksempler',Y.mean().round(3))
class Nett(nn.Module):
    def __init__(s,a=16,b=24,d=32):
        super().__init__(); s.c1=nn.Conv2d(4,a,(3,5),stride=(1,2)); s.c2=nn.Conv2d(a,b,(3,3),stride=(2,1)); s.f1=nn.Linear(b*3*7+1,d); s.f2=nn.Linear(d,1); s.dr=nn.Dropout(.15)
    def forward(s,x,m):
        x=torch.relu(s.c1(x)); x=torch.relu(s.c2(x)); x=torch.cat([x.flatten(1),((m-66)/12)[:,None]],1); return s.f2(s.dr(torch.relu(s.f1(x))))[:,0]
net=Nett()
if len(sys.argv)>4 and sys.argv[4]!='--js': net.load_state_dict(torch.load(sys.argv[4]))
print(sum(p.numel() for p in net.parameters()),'vekter'); tr=np.flatnonzero(~val); va=np.flatnonzero(val); Xv,Yv,Mv,Kv=torch.from_numpy(X[va].astype(np.float32)),Y[va],torch.from_numpy(M[va]),K[va]
opt=torch.optim.AdamW(net.parameters(),lr=2e-3,weight_decay=1e-3); t0=time.time(); ep=0; lf=nn.BCEWithLogitsLoss(pos_weight=torch.tensor(1.5))
def prov():
    net.eval(); 
    with torch.no_grad(): p=torch.cat([net(Xv[i:i+8192],Mv[i:i+8192]) for i in range(0,len(Xv),8192)]).numpy()
    net.train(); ut=[]
    for navn,sel in (('alt',Kv>=0),('uten stemme',Kv==0),('snakk',Kv==1),('sang',Kv==3)):
        a=np.sort(p[sel&(Yv==1)]); b=np.sort(p[sel&(Yv==0)])
        if len(a)<20 or len(b)<50: continue
        ut.append(navn+': '+' '.join(f'{100*np.mean(a>b[int(len(b)*(1-f))]):.1f}' for f in (.05,.01,.003)))
    return ' | '.join(ut)
B=512
while time.time()-t0<SEK:
    np.random.shuffle(tr); 
    for i in range(0,len(tr)-B,B):
        q=(time.time()-t0)/SEK
        if q>=1: break
        for g in opt.param_groups: g['lr']=2.5e-3*min(1,(ep*len(tr)+i)/60000+.05)*(.5+.5*np.cos(np.pi*q))+1e-5
        j=tr[i:i+B]; x=torch.from_numpy(X[j].astype(np.float32)); 
        if np.random.random()<.5: x=x+torch.randn_like(x)*.03
        l=lf(net(x,torch.from_numpy(M[j])),torch.from_numpy(Y[j])*.98+.01); opt.zero_grad(); l.backward(); opt.step()
    ep+=1; 
    if ep%max(1,int(3e5/len(tr)))==0: print(ep,round(time.time()-t0),'treff ved 5/1/0,3 % falske:',prov(),flush=True)
print('ferdig',ep,prov()); torch.save(net.state_dict(),UT+'.pt')
# vektene som int8 per lag
o=[]; b=b''
for k,v in net.state_dict().items():
    a=v.numpy().astype(np.float32).ravel(); s=float(np.abs(a).max()/127) or 1.; o.append([k,list(v.shape),s]); b+=np.round(a/s).astype(np.int8).tobytes()
json.dump({'lag':o,'v':base64.b64encode(b).decode()},open(UT+'.json','w')); print(len(b),'byte')
if '--js' in sys.argv: open('../../js/slagnett.js','w').write('/* Laget av lag/slagnett/tren.py. Ikke rett for hånd. Vektene i nettet som hører hammerslaget i én tangent (brukes av lytt.js). */\nconst SLAGNETT = '+json.dumps({'lag':o,'v':base64.b64encode(b).decode()},separators=(',',':'))+';\n')
