# Nhạc nền và tiếng hiệu ứng tự tạo bằng toán (không dùng nhạc hay mẫu âm của ai).
# Đổi thứ tự gọi thì tiếng ngẫu nhiên đổi nhẹ, vì các hàm dùng chung rng.
import numpy as np, wave
R=48000; rng=np.random.default_rng(7)
def loc(x,lo=0,hi=24000):
    n=len(x)*2; F=np.fft.rfft(x,n); f=np.fft.rfftfreq(n,1/R)
    g=1/(1+(f/hi)**6)
    if lo: g=g*(f/lo)**4/(1+(f/lo)**4)
    return np.fft.irfft(F*g,n)[:len(x)]
def vang(x,dai=1.6,muc=.22):
    out=[]
    for ch in range(2):
        n=int(dai*R); ir=np.random.default_rng(ch+1).normal(size=n)*np.exp(-np.arange(n)/R*4.2/dai*1.4); ir=loc(ir,200,5000); ir/=np.sqrt((ir**2).sum())
        N=len(x[ch])+n; out.append(x[ch]+muc*np.fft.irfft(np.fft.rfft(x[ch],N)*np.fft.rfft(ir,N),N)[:len(x[ch])])
    return np.array(out)
def hz(m): return 440*2**((m-69)/12)
def hop_nhac(m,d=1.8,v=1.):   # tiếng kalimba / hộp nhạc
    t=np.arange(int(d*R))/R; f=hz(m)
    y=np.sin(2*np.pi*f*t)*np.exp(-t*3.2)+.28*np.sin(2*np.pi*2*f*t)*np.exp(-t*5)+.10*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*16)
    a=int(.004*R); y[:a]*=np.linspace(0,1,a); y[-2000:]*=np.linspace(1,0,2000); return y*v
def dem(m,d,v=1.):            # tiếng đệm mềm
    t=np.arange(int(d*R))/R; f=hz(m); y=0
    for c in(-.0025,0,.0025): y=y+np.sin(2*np.pi*f*(1+c)*t+c*900)+.25*np.sin(2*np.pi*2*f*(1+c)*t)
    k=np.minimum(1,t/.7)*np.minimum(1,(d-t)/.8); return y/3*k*v
def cong(B,y,t,g=1.,pan=0.):
    i=max(0,int(t*R))
    if i>=B.shape[1]: return
    y=y[:B.shape[1]-i]; B[0,i:i+len(y)]+=y*g*np.sqrt((1-pan)/2)*1.414; B[1,i:i+len(y)]+=y*g*np.sqrt((1+pan)/2)*1.414
def nhac(T,bpm=84,doi=0,dau=0):
    B=np.zeros((2,int(T*R))); b=60/bpm; o=4*b
    # vòng hòa âm và giai điệu tự đặt, giọng Rê trưởng
    HA=[(50,(62,66,69,74)),(47,(59,62,66,71)),(43,(59,62,67,71)),(45,(61,64,69,73)),(50,(62,66,69,74)),(54,(61,66,69,73)),(43,(59,62,67,74)),(45,(57,64,69,73))]
    GD=[[(0,78),(1.5,76),(2,74)],[(0,74),(2,71),(3,74)],[(0,76),(1.5,74),(2.5,71)],[(0,73),(2,76)],[(0,81),(1.5,78),(2,76),(3,74)],[(0,73),(2,78)],[(0,79),(1,78),(2,74)],[(0,76),(2,73),(3,69)]]
    n=0; t=0
    while t<T:
        bas,ch=HA[(n+dau)%8]; bas+=doi; ch=[x+doi for x in ch]; cong(B,dem(bas,o+.8,1),t,.17)
        for i,m in enumerate(ch[:3]): cong(B,dem(m,o+.8,1),t,.055,(-.5,0,.5)[i])
        for i,k in enumerate((0,2,1,3,2,1,3,2)): cong(B,hop_nhac(ch[k],1.4),t+i*b/2+rng.normal()*.004,.10*(1.15 if i%4==0 else .85),-.35)
        if n>=1:
            for p,m in GD[(n+dau)%8]: cong(B,hop_nhac(m+doi,2.2),t+p*b,.17,.3)
        n+=1; t+=o
    B=vang(B,1.8,.28); B=np.array([loc(x,60,7000) for x in B])
    k=np.minimum(1,np.arange(B.shape[1])/R/.6)*np.minimum(1,(B.shape[1]/R-np.arange(B.shape[1])/R)/2.0); return B*np.clip(k,0,1)
# ---- hiệu ứng ----
def T_(d): return np.arange(int(d*R))/R
def quet(d,f0,f1): t=T_(d); return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**(t/d))/R)
def bup(): t=T_(.13); return quet(.13,320,860)*np.exp(-t*26)
def vut():
    d=.5; t=T_(d); x=rng.normal(size=len(t)); y=sum(loc(x,a,a*1.8)*np.exp(-((t-c)/.09)**2) for a,c in((500,.14),(1100,.2),(2200,.26))); return y/np.abs(y).max()
def ting(m=86): return hop_nhac(m,1.2)
def nhan_(): y=np.zeros(int(1.0*R)); a=hop_nhac(81,.9); b=hop_nhac(86,.9); y[:len(a)]+=a*.6; i=int(.07*R); y[i:i+len(b)]+=b[:len(y)-i]; return y
def lap_lanh():
    y=np.zeros(int(1.9*R))
    for i,m in enumerate((74,78,81,86,90)): a=hop_nhac(m,1.3); k=int(i*.085*R); y[k:k+len(a)]+=a[:len(y)-k]*.7
    return y
def soat(d=.9,n=14):  # lá, rơm sột soạt
    y=np.zeros(int(d*R))
    for _ in range(n): k=int(rng.uniform(0,d-.12)*R); m=int(rng.uniform(.03,.11)*R); y[k:k+m]+=rng.normal(size=m)*np.hanning(m)*rng.uniform(.4,1)
    y=loc(y,1500,7500); return y/np.abs(y).max()
def xi(): t=T_(.75); y=loc(rng.normal(size=len(t)),3200,9000)*np.minimum(1,t/.08)*np.exp(-t*3.6)*(1+.4*np.sin(2*np.pi*26*t)); return y/np.abs(y).max()
def cach(n=3,g=.085):
    y=np.zeros(int((n*g+.1)*R))
    for i in range(n): t=T_(.03); a=(np.sin(2*np.pi*1900*t)+.6*np.sin(2*np.pi*3100*t))*np.exp(-t*190); k=int(i*g*R); y[k:k+len(a)]+=a
    return y
def um(): t=T_(1.0); y=quet(1.0,130,74)*np.exp(-t*3.2)+.35*quet(1.0,260,148)*np.exp(-t*4.5); return y*np.minimum(1,t/.02)
def truot_xuong(d=2.4): t=T_(d); y=quet(d,900,380)*(1+.0*t)*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.25); return y*(.8+.2*np.sin(2*np.pi*6*t))
def giat():
    y=np.zeros(int(.8*R))
    for i,m in enumerate((76,82)): a=hop_nhac(m,.6); k=int(i*.09*R); y[k:k+len(a)]+=a[:len(y)-k]
    return y
def chim(): t=T_(.09); return quet(.09,2600,3900)*np.hanning(len(t))
def ghi(f,B): 
    x=(np.clip(B,-1,1).T*32767).astype('<i2'); w=wave.open(f,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes(x.tobytes()); w.close()
