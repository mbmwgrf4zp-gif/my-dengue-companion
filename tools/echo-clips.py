import numpy as np,cv2,sys
S=280;NR,NT=360,220;rng=np.random.default_rng(7)
def tex(n=1024,s=1.0):
  a=rng.standard_normal((n,n,2)).astype(np.float32);a=np.roll(a,1,0)+a*2+np.roll(a,-1,0);a=np.roll(a,1,1)+a*2+np.roll(a,-1,1);return a/a.std()
TX=tex()
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def speck(xm,ym,sc=26):
  return cv2.remap(TX,((xm+40)*sc%1024).astype(np.float32),((ym+40)*sc%1024).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
def seg(x,y,ax,ay,bx,by):
  dx,dy=bx-ax,by-ay;t=np.clip(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-6),0,1);return np.hypot(x-ax-t*dx,y-ay-t*dy)
class Probe:
  def __init__(s,depth,half,r0=0.):
    s.depth,s.half,s.r0=depth,half,r0
    r=np.linspace(0.05,depth,NR,dtype=np.float32)[:,None];t=np.linspace(-half,half,NT,dtype=np.float32)[None]
    s.r=np.repeat(r,NT,1);s.t=np.repeat(t,NR,0);R=s.r+r0
    s.x=R*np.sin(s.t);s.y=R*np.cos(s.t)-r0*np.cos(half)*1.0+0*s.r
    # screen
    top=0 if r0==0 else -(r0-r0*np.cos(half));H=(depth+r0)-r0*np.cos(half)
    k=H/(S*0.985);yy,xx=np.mgrid[0:S,0:S].astype(np.float32);X=(xx-S/2)*k;Y=yy*k-S*.005*k
    rr=np.hypot(X,Y+r0*np.cos(half));th=np.arctan2(X,Y+r0*np.cos(half))
    s.mu=((th+half)/(2*half)*(NT-1)).astype(np.float32);s.mv=((rr-r0)/depth*(NR-1)).astype(np.float32)
    s.mask=(np.abs(th)<=half)&(rr-r0<=depth)&(rr>=r0);s.edge=np.clip((half-np.abs(th))*rr/k/1.5,0,1)
  def show(s,E,xm,ym,bright=None,gain=1.):
    n=speck(xm,ym)*np.sqrt(np.maximum(E,0))[...,None]
    # beam gets wider with depth
    a=cv2.GaussianBlur(n,(0,0),sigmaX=2.1,sigmaY=.75);b=cv2.GaussianBlur(n,(0,0),sigmaX=3.4,sigmaY=1.);w=(s.r/s.depth)[...,None]
    m=np.sqrt(((a*2.4*(1-w)+b*3.6*w)**2).sum(-1))
    if bright is not None:m=m+cv2.GaussianBlur(bright.astype(np.float32),(0,0),sigmaX=2.2,sigmaY=.9)
    m=m*gain;v=np.clip((20*np.log10(m+1e-4)+31)/40,0,1)**1.3
    out=cv2.remap(v.astype(np.float32),s.mu,s.mv,cv2.INTER_LINEAR);out=np.where(s.mask,out*s.edge,0)
    return out
def beat(p,sys=.38):
  # 0 at the start of contraction, 1 fully squeezed
  return np.where(p<sys,ss(0,sys,p),1-ss(sys+.03,sys+.34,p)) if True else 0
def heart(N,WL,aL,mapse,WR,aR,fluid=0,wall=.95,swing=0,open_=1.,rough=1.):
  OFF=.55+.35*(WL-1.6)
  P=Probe(15.4,.70);out=[]
  for i in range(N):
    p=i/N;s=float(beat(np.array(p)));kick=float(np.exp(-((p-.93)/.045)**2))*.35*open_
    x=P.x+OFF;y=P.y.copy()
    if swing:sw=swing*np.sin(2*np.pi*p);x=x-sw*(.35+y/16)
    ya=2.5+fluid*.8;yv=9.0-mapse*s+mapse*.18*kick*2;xs=-.15-.12*s
    L=yv-ya
    def bullet(w,ya,yv,e=2.):
      q=np.clip((yv-y)/(yv-ya),-.0,1.);return w*np.sqrt(np.clip(1-q**e,0,1))*(1-.10*np.clip(1-q,0,1)**3)
    wl=WL*(1-aL*s);thick=wall*(1+.42*aL*s/.45)
    cL=xs+thick*.5+WL*(1-aL*s*.62)          # centre of LV cavity
    top=ya-.1;cx=xs+thick*.1+WL
    inL=(np.abs(x-cL)-bullet(wl,ya+thick*.75*(1+.25*s),yv))
    epiL=(np.abs(x-(xs+thick*.1+WL))-bullet(WL+wall*1.12,ya-.1,9.2+.4-mapse*s*.55,2.2))
    epiL=np.where(y<top+.25,np.maximum(np.hypot((x-cx)*.8,y-top-.9)-.72,0*x-9),epiL)
    wr=WR*(1-aR*s);yr=4.3+fluid*.5
    q=np.clip((yv-y)/(yv-yr),0,1);wrb=wr*np.clip(1-q**1.5,0,1)
    rs=xs-thick*.5;collapse=0
    if fluid:
      d=np.exp(-((p-.55)/.13)**2);collapse=1.05*d*np.exp(-((y-7.2)/1.5)**2)
    outR=rs-2*wrb+collapse
    inR=np.maximum(outR-x,x-rs+.02)
    inR=np.where(y<yr,1.,inR);ye=yr-1.1;qe=np.clip((yv+.3-y)/(yv+.3-ye),0,1);freeR=rs-2*(wr+.27)*np.clip(1-qe**1.7,0,1)+collapse
    # atria fill while the ventricles squeeze
    ga=1+.13*s*min(1,mapse/1.2+.3);yl=yv+.35
    la=np.hypot((x-(xs+.35+1.75*ga))/(1.72*ga*(.8+.2*WL/2.3)),(y-(yl+2.25*ga))/(2.2*ga))-1
    ra_d=0
    if fluid:ra_d=.9*np.exp(-((p-.95)/.10)**2)+.9*np.exp(-((p+.05)/.10)**2)
    ra=np.hypot((x-(xs-.35-1.7*ga+ra_d*.35))/(1.62*ga-ra_d*.42),(y-(yl+2.15*ga))/(2.1*ga))-1
    soft=.09
    blood=np.zeros_like(x)
    below=y<yv+.02
    blood=np.maximum(blood,np.where(below,1-ss(-soft,soft,inL),0));blood=np.maximum(blood,np.where(below,1-ss(-soft,soft,inR),0))
    blood=np.maximum(blood,1-ss(-.06,.06,la));blood=np.maximum(blood,1-ss(-.06,.06,ra))
    epiR=np.where((y>ye)&(y<yv+.35),freeR-x,9.)
    hx=np.minimum(epiL,np.maximum(epiR,x-xs));hx=np.minimum(hx,np.minimum(la-.16,ra-.16)*1.7)
    if fluid:hx=cv2.GaussianBlur(hx.clip(-3,4).astype(np.float32),(0,0),sigmaX=5,sigmaY=6)*.75+hx.clip(-3,4)*.25
    myo=1-ss(-.1,.1,hx)
    E=.055*(1-myo)+myo*.15
    # tissue round the heart: brighter liver side, darker lung side
    E=np.where(myo<.5,(.010+.016*ss(2,-5,x)+.03*ss(3.2,1.4,y)+.012*ss(12,15,y)),E)
    if fluid:
      rim=(1-ss(fluid*.95,fluid*1.05,hx))*(1-myo)*ss(1.3,2.0,y);E=E*(1-rim)+.0001*rim
      peri=np.exp(-((hx-fluid*1.06)/.12)**2)
    else:peri=np.exp(-((hx-.10)/.10)**2)
    endo=np.exp(-((np.minimum(np.where(below,inL,9),np.where(below,inR,9))-.06)/.08)**2)*myo
    E=E*(1-blood)+.00012*blood
    br=peri*(.75 if not fluid else .9)*ss(1.8,4,y)*(.35+.65*np.abs(np.sin(P.t*1.6+.35)))+endo*.10*(.4+np.abs(np.cos(P.t*2)))
    br+=np.exp(-((la-.05)/.045)**2)*.22+np.exp(-((ra-.05)/.05)**2)*.18
    # valves: shut in systole, open in diastole
    op=(1-ss(0,.06,np.array(p)) if p<.4 else ss(.44,.54,np.array(p))*(1-.45*ss(.60,.74,np.array(p))*(1-ss(.84,.92,np.array(p)))))*open_ if True else 0
    if p<.4:op=(1-ss(0,.06,np.array(p)))*open_*.5
    op=float(op)
    for c,w,ln,bw in ((cL,wl*.98,1.75,.42),(rs-wr*.98,wr*.95,1.5,.32)):
      for sd in (-1,1):
        ax,ay=c+sd*w,yv;tipx=c+sd*w*(.06+.80*op);tipy=yv+.42*(1-op)*.2-ln*op*.85-(1-op)*.12
        mx,my=(ax+tipx)/2,(ay+tipy)/2+(.22*(1-op))
        d=np.minimum(seg(x,y,ax,ay,mx,my),seg(x,y,mx,my,tipx,tipy));br+=bw*np.exp(-(d/.085)**2);E=E+.0
      for sd in (-1,1):br+=.55*np.exp(-(((x-(c+sd*(w+.12)))/.2)**2+((y-yv)/.16)**2))
    # atrial septum
    d=seg(x,y,xs+.0,yv+.2,xs-.05,yv+4.2);E=E+.10*np.exp(-(d/.13)**2);br+=.16*np.exp(-(d/.09)**2)*(1-np.exp(-((y-yv-2.2)/.6)**2)*.8)
    # near field and attenuation
    br+=.5*np.exp(-(P.r/.35)**2)+.10*np.exp(-((P.r-.8)/.16)**2)
    depthgain=1.25-.65*(P.r/P.depth)**1.6
    k=1+.55*aL*s*np.exp(-np.maximum(inL,0)/1.2);xm=cL+(x-cL)*k-0*x;ym=y+mapse*s*np.clip((y-ya)/L,0,1.2)
    out.append(P.show(E,xm,ym,br,1.05*depthgain))
  return out
def ivc(N,hi,lo):
  P=Probe(13,.62,3.2);out=[]
  for i in range(N):
    p=i/N;b=ss(0,.42,np.array(p))*(1-ss(.5,.95,np.array(p)));b=float(b);x=P.x;y=P.y-.45*b
    c=6.1+.13*x+.25*np.sin(x*.5)
    w=(hi+(lo-hi)*b)/2;prof=w*(1+.10*np.sin(x*.9+1))*(1-(1-lo/hi)*0*x)
    pinch=1-(.35*b*(1-lo/hi))*np.exp(-((x-1.2)/1.8)**2);prof=prof*pinch
    d=np.abs(y-c)-prof
    ra=np.hypot((x+5.6)/2.6,(y-5.7)/2.3)-1
    hv=np.abs(y-(4.3-.55*(x+.2)*-1*.6))-.24-.06*x*0;hv=np.where((x>-2.4)&(x<1.6)&(y<c-prof+.4),hv,9)
    blood=np.maximum(1-ss(-.07,.07,d),np.maximum(1-ss(-.05,.05,ra),1-ss(-.06,.06,hv)))
    liver=(1-ss(-.1,.3,y-c));E=.11*liver+.05*(1-liver)
    pv=np.hypot((x-3.1)/.42,(y-3.6)/.36)-1;pv2=np.hypot((x-1.0)/.3,(y-2.4)/.26)-1
    blood=np.maximum(blood,np.maximum(1-ss(-.1,.1,pv),1-ss(-.1,.1,pv2)));E=E*(1-blood)+.00012*blood
    br=.55*np.exp(-((d-.07)/.07)**2)*(.55+.45*np.cos(P.t*1.5))*(ra>0.02)+.3*np.exp(-((pv-.18)/.16)**2)+.25*np.exp(-((ra-.05)/.05)**2)
    dia=y-(1.25+.0*x);spine=np.exp(-((y-(c+2.9+.1*np.sin(x*2.2)))/.16)**2)*.65;br+=spine;E=np.where(y>c+3.1,E*.06,E)
    br+=.45*np.exp(-(P.r/.3)**2)+.12*np.exp(-((P.r-.75)/.12)**2)
    out.append(P.show(E,x,y,br,1.15-.45*(P.r/P.depth)))
  return out
def lung(N,wet):
  P=Probe(11,.52,4.0);out=[];g=np.random.default_rng(3)
  th=np.array([-.40,-.27,-.12,.02,.17,.29,.42]);wd=np.array([.020,.030,.024,.034,.026,.032,.02]);am=np.array([.5,.8,.65,.95,.7,.85,.5])
  for i in range(N):
    p=i/N;b=float(ss(0,.45,np.array(p))*(1-ss(.5,.97,np.array(p))));mv=.085*b;r=P.r;t=P.t;pl=1.75
    wall=r<pl;E=np.where(wall,.07+.09*(np.abs(r-.95)<.2),.002)
    br=.42*np.exp(-(r/.25)**2)+.16*np.exp(-((r-.6)/.05)**2)+.13*np.exp(-((r-1.25)/.05)**2)
    tw=.75+.25*np.sin(t*55+mv*160)*np.sin(t*23+mv*70)
    br+=1.9*np.exp(-((r-pl)/.075)**2)*tw
    if wet:
      for a,w,m in zip(th,wd,am):
        c=a+mv;rag=.82+.18*np.sin(r*9+a*40+b*5);br+=m*.62*np.exp(-((t-c)/w)**2)*(r>pl)*rag*(1-.25*r/P.depth)
      E=np.where(~wall,.0025,E)
    else:
      for k,a in ((2,.42),(3,.24),(4,.13),(5,.07)):br+=a*np.exp(-((r-pl*k)/.09)**2)*(.75+.25*np.cos(t*3))
      E=np.where(~wall,.012*np.exp(-(r-pl)/2.2),E)
    out.append(P.show(E,P.x-mv*6*(~wall),P.y,br,1.))
  return out
clips={'normal':lambda:heart(20,2.25,.40,1.35,1.55,.34),'strong':lambda:heart(20,1.55,.74,1.75,1.0,.55,wall=1.15),'weak':lambda:heart(20,2.95,.085,.35,1.85,.10,wall=.8,open_=.55),
 'tamponade':lambda:heart(20,1.65,.50,1.0,1.1,.35,fluid=1.25,wall=1.05,swing=.28),'flat':lambda:ivc(32,1.25,.35),'full':lambda:ivc(32,2.45,2.28),'wet':lambda:lung(32,1),'dry':lambda:lung(32,0)}
want=sys.argv[1:] or list(clips)
for k in want:
  f=[(np.clip(a,0,1)*255).astype(np.uint8) for a in clips[k]()];np.save(f'/tmp/echo/{k}.npy',np.stack(f));print(k,len(f))
