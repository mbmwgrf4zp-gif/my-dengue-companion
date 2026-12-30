precision highp float;uniform vec2 R;uniform float Y0;const float EL=.86;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.1)*.27+ns(p*4.3)*.14+ns(p*9.)*.09;}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
// A crescent sign, open to the right. Never red: the red cross and red crescent are protected emblems.
float cre(vec3 p,float r){p.y/=1.5;float a=max(length(p.xy)-r,.82*r-length(p.xy-vec2(.5*r,.0)));return max(a*.62,abs(p.z)-.02);}
float gab(vec3 p,vec3 b,float r){float a=max(abs(p.z)*r+p.y-b.y,-p.y)*.78;return max(max(a,abs(p.x)-b.x),abs(p.z)-b.z);}
// v = screen metres down the map; z on the ground = v/sin(EL)
float rx(float v){return .92*sin(6.28318*v/3.9);}
float Z(float v){return v/sin(EL);}
float rd(vec2 p){float v=p.y*sin(EL),x=rx(v),k=.92*6.28318/3.9*cos(6.28318*v/3.9)*sin(EL);return abs(p.x-x)/sqrt(1.+k*k);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}

vec2 house(vec3 p,float m,float w){
 vec2 r=vec2(box(p-vec3(0,.16,0),vec3(w,.16,.24)),1.);
 r=U(r,vec2(gab(p-vec3(0,.31,0),vec3(w+.03,.21,.31),.7),m));
 r=U(r,vec2(box(p-vec3(w*.3,.2,.33),vec3(w*.55,.012,.1)),m));
 r=U(r,vec2(box(p-vec3(w*.78,.1,.41),vec3(.012,.1,.012)),1.));
 return U(r,vec2(box(p-vec3(-w*.95,.05,.42),vec3(.012,.05,.16)),1.));}
vec2 car(vec3 p,float m){vec2 r=vec2(box(p-vec3(0,.045,0),vec3(.052,.028,.115))-.008,m);r=U(r,vec2(box(p-vec3(0,.09,.01),vec3(.042,.022,.06))-.008,8.));return U(r,vec2(box(p-vec3(0,.018,0),vec3(.058,.016,.085)),9.));}
vec2 block(vec3 p,vec3 b,float m){vec2 r=vec2(box(p-vec3(0,b.y,0),b),m);r=U(r,vec2(max(box(p-vec3(0,2.*b.y+.02,0),vec3(b.x+.02,.035,b.z+.02)),-box(p-vec3(0,2.*b.y+.05,0),vec3(b.x-.02,.05,b.z-.02))),1.));
 r=U(r,vec2(box(p-vec3(b.x*.45,2.*b.y+.05,-b.z*.2),vec3(.09,.05,.07)),10.));return U(r,vec2(box(p-vec3(-b.x*.5,2.*b.y+.04,b.z*.1),vec3(.06,.04,.06)),10.));}
float keep(vec2 c){ // where trees may not stand
 float v=c.y*sin(EL),d=rd(c)-.36;
 d=min(d,length(max(abs(c-vec2(-1.02,Z(1.2)))-vec2(.78,.92),0.))-.12);d=min(d,length(max(abs(c-vec2(1.06,Z(3.2)))-vec2(.7,.85),0.))-.12);
 d=min(d,length(max(abs(c-vec2(-1.05,Z(5.12)))-vec2(.74,.95),0.))-.1);d=min(d,length(max(abs(c-vec2(1.02,Z(7.1)))-vec2(.74,.85),0.))-.1);
 d=min(d,length(max(abs(c-vec2(-1.02,Z(9.55)))-vec2(.74,.85),0.))-.1);d=min(d,length(max(abs(c-vec2(1.1,Z(10.7)))-vec2(.62,.45),0.))-.1);
 return min(d,length(max(abs(c-vec2(-.9,Z(12.75)))-vec2(.7,.75),0.))-.12);}
vec2 trees(vec3 p){vec2 r=vec2(9.,0.);if(p.y>.62)return vec2(p.y-.5,2.);vec2 g=floor(p.xz/.36);
 for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 c=g+vec2(i,j);float h=h1(c);vec2 q=(c+.5+.55*(vec2(h1(c+7.),h1(c+13.))-.5))*.36;if(h<.6||keep(q)<.02)continue;float s=.1+.09*h1(c+3.);vec3 o=p-vec3(q.x,s*1.5,q.y);
  float d=length(o*vec3(1,.9,1))-s;d+=.012*(sin(o.x*30.+h*9.)*sin(o.y*28.)*sin(o.z*31.+h*5.));r=U(r,vec2(d*.75,2.+h*.9));
  r=U(r,vec2(max(length(o.xz)-.016,o.y),11.));}return r;}
vec2 map(vec3 p){float v=p.z*sin(EL);vec2 r=vec2(p.y,0.);
 float d=rd(p.xz);r=U(r,vec2(max(abs(abs(d)-.235)-.018,p.y-.018)*.8,12.));
 r=U(r,trees(p));
 if(v<2.0){for(int i=0;i<3;i++){float k=float(i);r=U(r,house(p-vec3(-1.5+.47*k,0,Z(.78)),i==1?4.:3.,.2));}for(int i=0;i<2;i++)r=U(r,house(p-vec3(-1.42+.62*float(i),0,Z(1.45)),i==1?3.:4.,.24));r=U(r,car(p-vec3(-1.13,0,Z(1.75)),13.));}
 else if(v<3.98){vec3 q=p-vec3(1.08,0,Z(2.98));r=U(r,block(q,vec3(.6,.22,.34),1.));r=U(r,vec2(box(q-vec3(0,.36,.36),vec3(.62,.05,.03)),14.));r=U(r,vec2(box(q-vec3(0,.2,.46),vec3(.2,.015,.12)),14.));r=U(r,vec2(cre(q-vec3(0,.69,.2),.14),14.));r=U(r,car(q-vec3(-.3,0,.62),15.));r=U(r,car(q-vec3(.32,0,.62),16.));}
 else if(v<5.95){vec3 q=p-vec3(-1.08,0,Z(4.85));r=U(r,block(q,vec3(.62,.3,.36),1.));r=U(r,vec2(box(q-vec3(.1,.3,.56),vec3(.36,.035,.2)),13.));r=U(r,vec2(min(box(q-vec3(-.2,.1,.72),vec3(.014,.14,.014)),box(q-vec3(.4,.1,.72),vec3(.014,.14,.014))),1.));r=U(r,vec2(cre(q-vec3(-.34,.83,.3),.14),15.));
  vec3 a=q-vec3(.12,0,.72);r=U(r,vec2(box(a-vec3(-.03,.11,0),vec3(.13,.075,.065))-.008,1.));r=U(r,vec2(box(a-vec3(.14,.08,0),vec3(.05,.045,.06))-.008,1.));r=U(r,vec2(box(a-vec3(-.03,.1,0),vec3(.142,.013,.076)),13.));r=U(r,vec2(box(a-vec3(.06,.2,0),vec3(.015,.012,.045)),17.));r=U(r,vec2(box(a-vec3(0,.02,0),vec3(.13,.02,.075)),9.));}
 else if(v<7.95){vec3 q=p-vec3(1.05,0,Z(6.95));r=U(r,block(q,vec3(.6,.5,.32),1.));r=U(r,vec2(box(q-vec3(0,.16,.42),vec3(.22,.016,.12)),10.));r=U(r,car(q-vec3(-.45,0,.62),16.));}
 else if(v<10.2){vec3 q=p-vec3(-1.05,0,Z(9.4));r=U(r,block(q,vec3(.62,.62,.32),1.));r=U(r,vec2(cre(q-vec3(0,1.5,.2),.17),18.));r=U(r,car(q-vec3(.4,0,.62),1.));}
 else if(v<11.6){vec3 q=p-vec3(1.15,0,Z(10.7));r=U(r,vec2(max(length(q.xz)-.46,abs(q.y-.03)-.03),12.));}
 else {vec3 q=p-vec3(-.98,0,Z(12.62));r=U(r,house(q,3.,.4));r=U(r,vec2(box(q-vec3(-.25,.42,-.05),vec3(.05,.16,.05)),4.));r=U(r,car(q-vec3(.62,0,.2),15.));}
 return r;}
vec3 nor(vec3 p){vec2 e=vec2(.0015,0);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}
float shd(vec3 p,vec3 l){float t=.02,r=1.;for(int i=0;i<44;i++){float h=map(p+l*t).x;r=min(r,14.*h/t);t+=clamp(h,.012,.16);if(r<.01||t>3.)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<6;i++){float h=.035*float(i);o+=(h-map(p+n*h).x)*s;s*=.72;}return clamp(1.-3.2*o,0.,1.);}
vec3 six(float v,vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,vec3 f){vec3 r=mix(a,b,smoothstep(1.4,2.5,v));r=mix(r,c,smoothstep(3.4,4.5,v));r=mix(r,d,smoothstep(5.4,6.6,v));r=mix(r,e,smoothstep(7.35,8.25,v));return mix(r,f,smoothstep(11.7,12.7,v));}
vec3 lin(vec3 c){return c*c;}
void main(){vec2 f=gl_FragCoord.xy;vec3 tot=vec3(0);
 for(int a=0;a<2;a++){vec2 o=vec2(a==0?.25:.75,a==0?.3:.8);float u=(f.x+o.x)/R.x*3.6-1.8,v0=(Y0+R.y-f.y-1.+o.y)/R.x*3.6-.25;
 vec3 d=vec3(0,-sin(EL),-cos(EL)),g=vec3(u,0,Z(v0)),p=g-d*2.3;float t=0.;vec2 h;for(int i=0;i<150;i++){h=map(p);if(h.x<.0012)break;p+=d*h.x*.85;}
 float v=p.z*sin(EL),m=h.y;vec3 n=nor(p);
 vec3 L=normalize(six(v0,vec3(-.75,.62,.35),vec3(-.35,1.,.35),vec3(.55,.75,.45),vec3(.95,.34,.35),vec3(-.4,.8,.5),vec3(.9,.34,.3)));
 vec3 sun=six(v0,vec3(2.5,2.25,1.8),vec3(2.6,2.5,2.3),vec3(2.8,2.2,1.45),vec3(2.9,1.35,.66),vec3(.1,.15,.32),vec3(2.7,1.45,.75));
 vec3 sky=six(v0,vec3(.42,.55,.72),vec3(.45,.58,.72),vec3(.48,.52,.6),vec3(.42,.36,.55),vec3(.03,.05,.13),vec3(.5,.42,.5));
 float night=smoothstep(7.35,8.25,v0)*(1.-smoothstep(11.3,12.3,v0)),dusk=smoothstep(6.,7.,v0)*(1.-smoothstep(12.,13.,v0));
 vec3 c=vec3(.5),em=vec3(0);float gl=0.;
 if(m<.5){float k=fb(p.xz*3.),k2=fb(p.xz*26.);c=lin(mix(vec3(.38,.5,.24),vec3(.47,.57,.3),k))*(.93+.1*k2);
  float ds=rd(p.xz);if(ds<.235){c=lin(vec3(.36,.365,.38))*1.02;float s=fract(v*3.4);if(ds<.012&&s<.55)c=vec3(.72);if(abs(ds-.205)<.007)c=vec3(.62);}else if(ds<.33)c=lin(vec3(.68,.66,.62))*(.98);
  float pk=min(min(length(max(abs(p.xz-vec2(-1.02,Z(1.12)))-vec2(.72,.52),0.)),length(max(abs(p.xz-vec2(1.08,Z(3.2)))-vec2(.62,.42),0.))),min(length(max(abs(p.xz-vec2(-1.05,Z(5.1)))-vec2(.66,.5),0.)),min(length(max(abs(p.xz-vec2(1.05,Z(7.1)))-vec2(.64,.46),0.)),length(max(abs(p.xz-vec2(-1.05,Z(9.55)))-vec2(.66,.46),0.)))));
  if(pk<.03&&ds>.3){c=lin(vec3(.6,.59,.57))*(.97);if(pk>.012)c=vec3(.5);}}
 else if(m<1.5){c=lin(vec3(.93,.92,.89));
  if(abs(n.y)<.4&&v>1.99&&v<11.6){vec2 q=abs(n.z)>.5?p.xy:p.zy;float fl=v>5.95?.2:.24;vec2 w=vec2(fract(q.x/.15)-.5,fract((p.y-.02)/fl)-.5);if(abs(w.x)<.33&&abs(w.y)<.28&&p.y<(v>7.95?1.22:v>5.95?.98:v>3.98?.55:.4)){float on=step(.32,h1(floor(vec2(q.x/.15,(p.y-.02)/fl))+floor(v/2.)));c=mix(vec3(.05,.09,.13),vec3(.25,.35,.42),.5+.5*sin(p.y*20.+q.x*5.));em=vec3(1.5,1.02,.48)*on*dusk*1.25;}}
  if(abs(n.y)<.4&&(v<1.99||v>11.6)){float w=fract(p.x/.16);if(p.y>.09&&p.y<.22&&w>.25&&w<.75){c=vec3(.07,.1,.13);em=vec3(1.4,.9,.4)*step(12.,v)*.55;}}}
 else if(m<3.){float s=m-2.;c=lin(mix(vec3(.2,.36,.15),vec3(.42,.5,.2),s))*(.9+.2*fb(p.xz*9.+p.y*7.));}
 else if(m<3.5)c=lin(vec3(.68,.33,.22))*(.86+.16*step(.3,fract(p.z*17.)));
 else if(m<4.5)c=lin(vec3(.42,.36,.36))*(.86+.16*step(.3,fract(p.z*17.)));
 else if(m<8.5)c=vec3(.03,.05,.07);else if(m<9.5)c=vec3(.03);else if(m<10.5)c=lin(vec3(.62,.64,.68));else if(m<11.5)c=lin(vec3(.36,.27,.2));else if(m<12.5){c=lin(vec3(.74,.73,.7));vec2 q=p.xz-vec2(1.15,Z(10.7));if(v>9.9&&v<11.6&&length(q)<.47){c=lin(vec3(.42,.44,.47));float l=length(q);if(abs(l-.38)<.02)c=vec3(.75);if((abs(abs(q.x)-.12)<.025&&abs(q.y)<.18)||(abs(q.y)<.022&&abs(q.x)<.12)){c=vec3(.8,.75,.6);}}}
 else if(m<13.5){c=lin(vec3(.8,.12,.17));em=c*dusk*.4;}else if(m<14.5)c=lin(vec3(.12,.52,.4));else if(m<15.5)c=lin(vec3(.2,.42,.68));else if(m<16.5)c=lin(vec3(.82,.82,.84));else if(m<17.5){c=vec3(.5,.05,.06);em=vec3(1.7,.16,.2)*(.4+dusk);}else {c=vec3(.8,.76,.62);em=vec3(1.6,1.3,.75)*(.3+dusk*.8);}
 float df=max(dot(n,L),0.),sh=df>0.?shd(p+n*.004,L):0.,A=ao(p,n);
 vec3 col=c*(sun*df*sh+sky*(.62+.38*n.y)*A*1.25+sun*.09*A*max(dot(n,normalize(vec3(-L.x,.2,-L.z))),0.));
 float sp=pow(max(dot(reflect(d,n),L),0.),40.);if(m>13.||m==8.)col+=sun*sp*.35*sh;
 // street lamps, one beside each stop
 for(int i=0;i<18;i++){float q=5.9+float(i)*.4;if(q>12.6)break;vec3 l=vec3(rx(q)+(mod(float(i),2.)<.5?.32:-.32),.42,Z(q))-p;float r2=dot(l,l);col+=c*vec3(1.6,.95,.42)*dusk*.17*max(dot(n,normalize(l)),0.)/(r2*3.+.09);}
 // light spilling from the hospital windows
 vec3 l5=vec3(-.95,.35,Z(10.1))-p,l4=vec3(.9,.3,Z(7.6))-p;col+=c*vec3(1.4,.95,.5)*dusk*.22*(max(dot(n,normalize(l5)),0.)/(dot(l5,l5)*2.+.2)+.7*max(dot(n,normalize(l4)),0.)/(dot(l4,l4)*2.+.2));
 col+=em;float hz=.05*(1.-night);col=mix(col,sky*1.3,hz);
 col*=.74;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);tot+=pow(clamp(col,0.,1.),vec3(1./2.2));}
 gl_FragColor=vec4(tot/2.,1.);}
