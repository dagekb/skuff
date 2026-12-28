import subprocess,numpy as np,wave
T=["A, B, C, D, E, F, G. H, I, J, K, L, M, N, O, P.","Q R S, T U V, W X Y Z, Æ, Ø, Å. Alfabetet kan jeg nå!","Nei, vent litt. Nå skal jeg spille C med tommelen. Se på meg da!","Blinke, blinke, stjerne der, oppe over byen her.","Mamma, jeg klarte det helt selv! En gang til. Hvilken tone er det?","La la la la la, da da da, ta ta ti ti ta."]
n=0
for v,p,s in [('nb+f2',70,140),('nb+f5',90,130),('nb+f3',99,110),('nb+f1',80,150),('nb+m3',45,150),('nb+f4',99,95),('nb+m1',35,160),('nb+f5',99,85)]:
    for t in T:
        subprocess.run(['espeak-ng','-v',v,'-p',str(p),'-s',str(s),'-w','t.wav',t],check=True); w=wave.open('t.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; f=w.getframerate(); y=np.interp(np.arange(int(len(x)*24000/f))*f/24000,np.arange(len(x)),x); np.save(f'tale/{n}.npy',y.astype(np.float32)); n+=1
print(n)
