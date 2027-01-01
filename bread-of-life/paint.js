// Living paintings for The Bread of Life. The picture holds still; the light, cloud, fire and manna inside it move.
// The one event in each scene follows the scroll, so it runs backward too. Without WebGL, or with motion turned off, the still painting stays.
(()=>{const S=[...document.querySelectorAll('.lpt')];if(!S.length)return;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const V='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}';
const H=`precision highp float;varying vec2 v;uniform sampler2D P,M,N;uniform vec4 fit,g;uniform vec2 lt;uniform float t,asp,k,va;
vec3 nz(vec2 p){return texture2D(N,p).rgb;}
vec3 flow(vec2 u,vec2 d,float T,float amp){float a=fract(t/T),b=fract(t/T+.5);return mix(texture2D(P,u-d*amp*(a-.5)).rgb,texture2D(P,u-d*amp*(b-.5)).rgb,abs(a*2.-1.));}
float edge(){float n=nz(vec2(v.x*va*.45+t*.003,v.y*.7)).r*.6+nz(vec2(v.x*va*1.3,v.y*1.6+t*.004)).g*.4-.5;return smoothstep(0.,.13,v.y+n*.035)*smoothstep(0.,.085,1.-v.y+n*.030-.004);}
void out4(vec3 c){float a=edge();c=clamp(c,0.,1.);gl_FragColor=vec4(c*a,a);}
`;
const RING=`float ang(vec2 e){return fract(atan(e.x,-e.y)/6.28318);}
float hs(float n){return fract(sin(n*91.7)*4373.7);}
// a ring of light in the dark: a is how far it has come down the right side, b how far it has gone up the left, x how far it has broken
vec3 ring(vec2 e,float R,float th,float a,float b,float x,float lum){float seg=floor(th*46.),h=hs(seg),s=mix(1.,step(.42,h),smoothstep(0.,.25,x))*(1.-smoothstep(.15+h*.5,.9+h*.4,x)*.86);
 float n=nz(vec2(th*3.,t*.02)).r-.5,n2=nz(vec2(th*9.,t*.05+3.)).g-.5;float d=length(e)-R*(1.+n*.022+n2*.010)-x*(h-.35)*R*.10;
 float on=smoothstep(a+.012,a-.012,th)*step(.002,a)*step(th,.5);on=max(on,step(.5,th)*smoothstep(.5+b+.012,.5+b-.012,th)*step(.002,b));if(x>.99)on=1.;
 float core=exp(-d*d/(R*R*.00016)),soft=exp(-abs(d)/(R*.045)),wide=exp(-abs(d)/(R*.20));float dip=1.-.75*smoothstep(.10,.03,abs(th-.5));
 float o2=max(smoothstep(a+.07,a-.07,th)*smoothstep(0.,.07,th)*step(th,.5)*smoothstep(0.,.1,a)*mix(smoothstep(.5,.38,th),1.,smoothstep(0.,.14,b)),step(.5,th)*smoothstep(.5+b+.07,.5+b-.07,th)*smoothstep(1.,.93+.07*step(.49,b),th+.0001)*smoothstep(0.,.1,b)*mix(smoothstep(.5,.62,th),1.,smoothstep(0.,.14,a)));if(a>.49&&b>.49)o2=1.;o2*=1.-smoothstep(0.,.5,x);float hd=0.;vec2 q;if(a>.004&&a<.496){float A=a*6.28318;q=e-R*vec2(sin(A),-cos(A));hd+=exp(-dot(q,q)/(R*R*.006));}if(b>.004&&b<.496){float A=(.5+b)*6.28318;q=e-R*vec2(sin(A),-cos(A));hd+=exp(-dot(q,q)/(R*R*.006));}
 vec3 gold=mix(vec3(1.,.72,.34),vec3(.62,.66,.66),x);return (gold*((core*.85+soft*.26*(.8+n2))*on*s+wide*.10*o2)*(.82+.36*(n+.5))*mix(1.,.40,x)+vec3(1.,.86,.56)*hd*.8*(1.-x))*dip;}
`;
const F={
eden:H+`float fire(vec2 q,float z){float qy=q.y*z;if(q.y<-.06||q.y>1.25)return 0.;float n1=nz(vec2(q.x*.10+.31,qy*.20-t*.085)).r,n2=nz(vec2(q.x*.26+.7,qy*.46-t*.17)).g,n3=nz(vec2(q.x*.55,qy*.95-t*.30)).b;
 float x=q.x+(n1-.5)*1.5*smoothstep(0.,.7,q.y)+(n2-.5)*.55*q.y,w=mix(.78,.05,pow(clamp(q.y,0.,1.),.85))*smoothstep(-.06,.10,q.y);float b=1.-abs(x)/max(w,.01);
 return clamp(b*.95+(n2*.6+n3*.22-.38)*1.25*(.22+q.y*.8)-max(0.,q.y-.72)*2.6,0.,1.);}
void main(){vec2 u=fit.xy+v*fit.zw;float o=texture2D(M,u).g;vec2 sw=(nz(u*vec2(asp,1.)*1.7+vec2(t*.012,t*.006)).rg-.5)*.0055*o;vec3 c=texture2D(P,u+sw).rgb;
 float open=1.-k;c*=1.+o*(.07*sin(t*.5)+.10)*open;vec2 e=(u-lt)*vec2(asp,1.);float r=length(e);c+=c*vec3(1.,.82,.45)*exp(-r*2.6)*(1.-o)*.55*open;
 float f0=k*smoothstep(0.,.25,k);c=mix(c,c*vec3(.50,.36,.30),o*f0*.8);
 // the flame stands in the gate and turns
 float tn=.62+.38*cos(t*.55),hh=g.w*(.25+.75*f0);vec2 q=vec2((u.x-g.x)*asp/(g.z*tn),(g.y-u.y)/hh);float f=fire(q,hh/g.w)*smoothstep(0.,.12,f0),fl=.90+.10*sin(t*7.1)*sin(t*4.3)+.05*sin(t*13.);
 vec3 fc=mix(vec3(.55,.09,.02),vec3(1.,.42,.08),smoothstep(.05,.45,f));fc=mix(fc,vec3(1.,.80,.36),smoothstep(.35,.75,f));fc=mix(fc,vec3(1.,.96,.80),smoothstep(.72,1.,f));
 vec2 d=vec2((u.x-g.x)*asp,(u.y-(g.y-hh*.42))*.62);float R=length(d);c+=c*vec3(2.5,1.15,.42)*exp(-R*4.2)*f0*fl*1.25;c+=vec3(1.,.42,.12)*exp(-R*8.)*f0*fl*.16;
 c=mix(c,fc*fl,smoothstep(.02,.42,f)*.96);
 // sparks
 for(int i=0;i<9;i++){float j=float(i),a=fract(t*(.05+.012*j)+j*.37),x=g.x+(sin(j*9.1)*.10+sin(t*.7+j*3.)*.03)*a*1.6/asp;vec2 s=(u-vec2(x,g.y-hh*(.2+a*1.15)))*vec2(asp,1.);c+=vec3(1.,.6,.2)*exp(-dot(s,s)*190000.)*(1.-a)*f0;}
 out4(c);}`,
sinai:H+`void main(){vec2 u=fit.xy+v*fit.zw;vec3 m=texture2D(M,u).rgb;vec2 ia=vec2(1./asp,1.);vec2 w=(nz(u*.8+t*.004).rg-.5)*.006*m.r;vec3 c=mix(texture2D(P,u).rgb,flow(u+w,vec2(.55,.10)*ia,26.,.05),m.r);c=mix(c,flow(u+(nz(vec2(u.x*3.,u.y*1.4+t*.05)).rg-.5)*.010*m.b,vec2(.10,-1.)*ia,6.5,.045),m.b);
 vec2 e=(u-lt)*vec2(asp,1.);float r=length(e*vec2(.62,1.));c*=mix(.60,1.04,k);
 float n=nz(vec2(u.x*asp*.55+t*.006,u.y*.8+t*.022)).r*.6+nz(vec2(u.x*asp*1.5-t*.010,u.y*2.1+t*.060)).g*.22+.11,br=.88+.12*sin(t*.9)*sin(t*.53);
 float gl=exp(-r*4.0)*k*br;c+=m.r*(vec3(1.,.55,.20)*smoothstep(.36,.78,n)*gl*1.05+vec3(1.,.38,.10)*gl*.28);
 float hot=.8*m.r*smoothstep(.52,.86,n)*exp(-r*7.5)*smoothstep(.3,1.,k);c+=vec3(1.,.86,.55)*hot*1.1*br;
 c=min(c,vec3(1.,.90,.66));c+=c*vec3(2.0,1.0,.40)*(1.-m.r)*exp(-max(0.,u.y-lt.y)*3.4)*exp(-abs(e.x)*1.3)*k*br*.85;out4(c);}`,
manna:H+`float h1(vec2 p){return fract(sin(dot(p,vec2(12.989,78.233)))*43758.545);}
void main(){vec2 u=fit.xy+v*fit.zw;vec3 m=texture2D(M,u).rgb;vec2 ia=vec2(1./asp,1.);vec3 c=mix(texture2D(P,u).rgb,flow(u,vec2(.5,.02)*ia,40.,.03),m.r*.8);
 float day=smoothstep(0.,.95,k);c=mix(c*vec3(.66,.76,.93),c*vec3(1.05,1.02,.97),day);c+=vec3(1.,.82,.50)*exp(-abs(u.y-lt.y)*7.)*exp(-abs(u.x-lt.x)*asp*1.1)*day*.13*(m.r+.35);
 // small round grains settle on the ground, near ones larger, far ones only a whitening like frost
 float hy=g.y,dy=max(.0025,u.y-hy),cov=smoothstep(.22,.92,k),near=smoothstep(.015,.11,dy);float ly=log(dy);
 for(int i=0;i<4;i++){float f=float(i),s=6.5+f*4.7;float ry=floor(ly*s+f*3.1),dr=exp((ry+.5-f*3.1)/s);vec2 p=vec2((u.x-.5)*asp/dr*s+h1(vec2(ry,f))*9.,ly*s+f*3.1),id=floor(p),fr=fract(p)-.5,of=(vec2(h1(id+f),h1(id+f+4.1))-.5)*.60;float rr=(.105+.075*h1(id+9.))*(1.+f*.10),aa=.05+.22*(1.-near),pr=step(h1(id+2.3),cov*(.20+.85*smoothstep(.30,.72,nz(vec2(u.x*asp*.8,u.y*2.6)).r)));vec2 d=fr-of;
  float sh=smoothstep(rr*1.7,rr*.5,length((d-vec2(.09,-.05))*vec2(.8,1.3))),dd=smoothstep(rr+aa,rr-aa*.5,length(d*vec2(1.,1.15)));c=mix(c,c*.60,sh*pr*m.g*near*.55);vec2 l=d/rr;c=mix(c,vec3(.985,.96,.885)*(.74+.26*clamp(.62+l.y*.42-l.x*.30,0.,1.))*mix(.80,1.,day),dd*pr*m.g*mix(.45,.94,near));}
 c=mix(c,vec3(.95,.935,.88)*mix(.70,1.,day),m.g*(1.-near*.82)*cov*(.16+.34*nz(vec2(u.x*asp*2.,u.y*9.)).g));
 // falling softly
 float fall=smoothstep(.0,.16,k)*(1.-smoothstep(.72,.97,k)),s=0.;for(int i=0;i<5;i++){float f=float(i),q=8.+f*5.5;vec2 p=vec2(u.x*asp,u.y)*q+vec2(f*3.3+sin(t*.18+f)*.25,-t*(.19-.015*f)),id=floor(p),fr=fract(p);vec2 c0=vec2(.2+.6*h1(id),.2+.6*h1(id+3.7));float rr=(.030+.028*h1(id+8.))*(1.-f*.05);s+=step(.40,h1(id+1.9))*smoothstep(rr+.022,rr-.012,length(fr-c0))*(.95-.13*f);}
 c=mix(c,vec3(1.,.985,.93)*mix(.80,1.,day),clamp(s,0.,1.)*fall*(1.-smoothstep(hy+.10,hy+.34,u.y)*.75));out4(c);}`};
// where the light and the event stand in each painting
const C={eden:{w:{a:1.7778,lt:[.513,.47],g:[.521,.705,.105,.50],cy:.45,cx:.515},t:{a:.75,lt:[.51,.50],g:[.515,.715,.085,.56],cy:.55,cx:.512}},
 sinai:{w:{a:1.7778,lt:[.50,.115],g:[0,0,0,0],cy:.3,cx:.5},t:{a:.75,lt:[.46,.075],g:[0,0,0,0],cy:.8,cx:.494}},
 manna:{w:{a:1.7778,lt:[.52,.68],g:[0,.700,0,0],cy:.8,cx:.55},t:{a:.75,lt:[.55,.79],g:[0,.800,0,0],cy:1,cx:.62}}};
// The three figures inside the sections, painted like the scenes that open them.
F.gift=H+RING+`void main(){vec2 u=fit.xy+v*fit.zw;float tk=smoothstep(.66,.74,k);vec3 a=texture2D(M,u).rgb,b=texture2D(P,u).rgb,c=mix(a,b,tk);
 float down=smoothstep(.02,.26,k),up=smoothstep(.36,.60,k),brk=smoothstep(.72,.92,k),got=smoothstep(.20,.32,k);
 vec2 e=(u-g.xy)*vec2(asp,1.);float shaft=exp(-abs(e.x)*(6.+u.y*2.)/g.z*.27)*smoothstep(-.05,.35,u.y)*smoothstep(g.y+g.z+.17,g.y+g.z+.04,u.y)*got*(1.-brk);
 float lm=smoothstep(.03,.22,dot(c,vec3(.3,.55,.15)));vec3 warm=c*(.42+(.18+.95*lm)*got)+c*vec3(.9,.62,.28)*shaft*.9;float l=dot(c,vec3(.3,.55,.15));vec3 cold=vec3(l)*vec3(.62,.68,.72)*1.15;float fr=clamp(length(b-a)*6.,0.,1.);cold=mix(cold,b*vec3(1.,.72,.6),fr*.9);c=mix(warm,cold,brk);
 float th=ang(e);c+=ring(e,g.z,th,down*.5,up*.5,brk,l)*(1.-brk*.55);out4(c);}`;
F.gift2=H+RING+`void main(){vec2 u=fit.xy+v*fit.zw;vec3 c=texture2D(P,u).rgb;float lit=smoothstep(.02,.24,k),up=smoothstep(.28,.54,k),dn=smoothstep(.58,.86,k),full=smoothstep(.84,.96,k);
 float l=dot(c,vec3(.3,.55,.15));vec2 e=(u-g.xy)*vec2(asp,1.);c=mix(vec3(l)*vec3(.44,.50,.54),c*(1.12+.28*full),lit);c+=c*vec3(.8,.55,.25)*exp(-abs(e.x)*3.)*full*.6;
 float th=ang(e);c+=ring(e,g.z,th,0.,0.,1.,l)*.45*(1.-full)*step(0.,1.-max(step(1.-up*.5,th),step(th,dn*.5)));c+=ring(e,g.z,th,dn*.5,up*.5,0.,l)*(1.+.25*full);out4(c);}`;
F.peace=H+`float pool(vec2 u,vec2 p,vec2 r){vec2 d=(u-p)*vec2(asp,1.)/r;return exp(-dot(d,d));}
void main(){vec2 u=fit.xy+v*fit.zw;float w=step(1.,asp);vec3 m=texture2D(M,u).rgb;vec2 ia=vec2(1./asp,1.);
 vec2 sw=(nz(vec2(u.x*asp*2.6,u.y*1.6+t*.42)).rg-.5)*vec2(.016,.030)*m.g;vec3 b=texture2D(P,u).rgb,c=mix(b,flow(u+sw,vec2(.08,-1.)*ia,1.5,.022),m.g);
 float p1=smoothstep(.03,.20,k),p2=smoothstep(.34,.52,k),p3=smoothstep(.66,.84,k),fl=.90+.07*sin(t*7.3)*sin(t*3.9)+.05*sin(t*12.7);
 vec2 A=mix(vec2(.24,.690),vec2(.275,.720),w),B=mix(vec2(.55,.475),vec2(.497,.400),w),C=mix(vec2(.79,.695),vec2(.69,.760),w);
 float a1=pool(u,A,mix(vec2(.115,.105),vec2(.26,.27),w)),a3=pool(u,C,mix(vec2(.150,.095),vec2(.37,.22),w)),a2=pool(u,B,mix(vec2(.20,.14),vec2(.50,.36),w));
 c*=.40+.20*p2+(1.05*a1*p1+.95*a3*p3)*(1.-m.g)+.70*a2*p2*fl;c=mix(c,c*mix(.45,1.35,p2)*fl,m.g);c+=vec3(1.,.50,.16)*a2*a2*p2*fl*.07;out4(c);}`;
C.gift={w:{a:1.7778,lt:[.5,.7],g:[.5,.42,.245,0],cy:.5,cx:.5},t:{a:.5,lt:[.5,.6],g:[.5,.375,.168,0],cy:.42,cx:.5}};
C.gift2={w:{a:1.7778,lt:[.5,.7],g:[.5,.42,.245,0],cy:.5,cx:.5},t:{a:.5,lt:[.5,.6],g:[.5,.350,.158,0],cy:.42,cx:.5}};
C.peace={w:{a:2036/1246,lt:[.5,.4],g:[0,0,0,0],cy:.9,cx:.5},t:{a:1520/3014,lt:[.55,.47],g:[0,0,0,0],cy:.85,cx:.5}};
// where the words stand in each painting: x, y of the anchor, as parts of the picture
const W={gift:{at:[.10,.24,.44,.76],w:{t:[.5,.42],l:[[.665,.27],[.715,.66],[.335,.27],[.285,.66]]},t:{t:[.5,.375],g:.68}},
 gift2:{at:[.08,.36,.70],w:{t:[.5,.42],l:[[.335,.66],[.335,.27],[.665,.27]]},t:{t:[.5,.350],g:.712}},
 peace:{at:[.10,.40,.74],w:{t:[.5,.245],l:[[.275,.51],[.555,.405],[.70,.590]]},t:{t:[.5,.215],l:[[.245,.835],[.20,.505],[.75,.845]]}}};
const PFL=`uniform sampler2D X1,X2;
vec3 pf(sampler2D S,vec2 q,float s,float z){float h=clamp(1.-q.y,0.,1.),g2=min(1.,h*2.4);q.x+=((nz(vec2(t*.085+s,q.y*.16)).r-.5)*.16+(nz(vec2(t*.19+s*3.,q.y*.45)).g-.5)*.05)*g2*z;
 vec2 d=(vec2(nz(vec2(q.x*.5+s,q.y*.36+t*.14)).r,nz(vec2(q.x*.42+.6,q.y*.44+t*.17+s)).g)-.5)*vec2(.085,.11)*g2*z;float a=fract(t*.62+s),b=fract(a+.5),r=.15*g2;
 vec3 c=mix(texture2D(S,q+d+vec2(0.,(a-.5)*r)).rgb,texture2D(S,q+d*1.15+vec2(0.,(b-.5)*r)).rgb,abs(a*2.-1.));vec2 e=step(vec2(0.),q)*step(q,vec2(1.));return c*e.x*e.y;}
float mx3(vec3 c){return max(c.r,max(c.g,c.b));}
`;
const EX={eden:['fl_col','fl_sword'],bush:['fl_wide','fl_col']};
const FIRE=`float fire(vec2 q,float z){float qy=q.y*z;if(q.y<-.06||q.y>1.25)return 0.;float n1=nz(vec2(q.x*.10+.31,qy*.20-t*.085)).r,n2=nz(vec2(q.x*.26+.7,qy*.46-t*.17)).g,n3=nz(vec2(q.x*.55,qy*.95-t*.30)).b;
 float x=q.x+(n1-.5)*1.5*smoothstep(0.,.7,q.y)+(n2-.5)*.55*q.y,w=mix(.78,.05,pow(clamp(q.y,0.,1.),.85))*smoothstep(-.06,.10,q.y);float b=1.-abs(x)/max(w,.01);
 return clamp(b*.95+(n2*.6+n3*.22-.38)*1.25*(.22+q.y*.8)-max(0.,q.y-.72)*2.6,0.,1.);}
vec3 hot(float f){vec3 c=mix(vec3(.55,.09,.02),vec3(1.,.42,.08),smoothstep(.05,.45,f));c=mix(c,vec3(1.,.80,.36),smoothstep(.35,.75,f));return mix(c,vec3(1.,.96,.80),smoothstep(.72,1.,f));}
`;
// six lights, one for each pattern, go down into the bread and the cup
F.upper=H+`uniform vec2 pts[6];void main(){vec2 u=fit.xy+v*fit.zw,A=vec2(asp,1.);vec3 c=texture2D(P,u).rgb;float arr=0.;vec3 L=vec3(0.);
 for(int i=0;i<6;i++){float f=float(i),a=smoothstep(.03+.065*f,.09+.065*f,k),m=smoothstep(.54+.022*f,.76+.022*f,k);vec2 T=mod(f,2.)<.5?lt:g.xy,s=pts[i],mid=(s+T)*.5+vec2(0.,-.05);float m0=max(0.,m-.16);
  vec2 p=mix(mix(s,mid,m),mix(mid,T,m),m),p0=mix(mix(s,mid,m0),mix(mid,T,m0),m0);vec2 e=(u-p)*A,b=(p0-p)*A;float h=clamp(dot(e,b)/max(dot(b,b),1e-6),0.,1.);float d=length(e),dt=length(e-b*h);
  float tw=(.88+.12*sin(t*1.7+f*2.1))*smoothstep(.22,.62,m);L+=(vec3(1.,.80,.46)*exp(-d*d*9000.)*1.1+vec3(1.,.66,.28)*exp(-d*34.)*.42)*a*tw*(1.-smoothstep(.93,1.,m)*.8);L+=vec3(1.,.70,.32)*exp(-dt*dt*16000.)*(1.-h)*.5*smoothstep(.22,.62,m)*(1.-m*m*m);arr+=smoothstep(.86,1.,m)/6.;}
 vec2 q=(u-(lt+g.xy)*.5)*A;float n=nz(u*A*.6+t*.01).r;c*=.62+.38*arr;c+=c*vec3(1.7,1.15,.55)*exp(-dot(q*vec2(.62,1.),q*vec2(.62,1.))*26.)*arr*(.92+.08*sin(t*1.3));c+=vec3(1.,.70,.32)*exp(-length((u-lt)*A)*15.)*arr*.16+vec3(1.,.62,.30)*exp(-length((u-g.xy)*A)*17.)*arr*.14;out4(c+L);}`;
F.letter=H+FIRE+`void main(){vec2 u=fit.xy+v*fit.zw,A=vec2(asp,1.);vec3 c=texture2D(P,u).rgb;float lit=smoothstep(.02,.46,k),fl=.93+.05*sin(t*6.7)*sin(t*3.1)+.03*sin(t*11.);vec2 e=(u-g.xy)*A;float r=length(e*vec2(.62,1.)),gr=smoothstep(.0,.02,u.y-g.y);
 c*=.34+.30*lit;c+=c*vec3(2.5,1.75,.90)*exp(-r*mix(9.,2.6,lit))*lit*fl*(.55+.45*gr);
 float hh=g.w*(.35+.65*lit);vec2 q=vec2(e.x/(g.z),(g.y-u.y)/hh);q.x+=(nz(vec2(t*.05,q.y*.12-t*.10)).r-.5)*.8*q.y;float wd=.62*sqrt(max(0.,q.y+.04))*(1.-smoothstep(.12,1.,q.y))*1.5;float f=clamp(1.-abs(q.x)/max(wd,.02),0.,1.)*step(-.04,q.y)*step(q.y,1.)*1.15*smoothstep(0.,.08,lit);c+=vec3(1.,.58,.22)*exp(-length(e+vec2(0.,hh*.4))*15.)*lit*fl*.42;c=mix(c,hot(f*1.1),smoothstep(.03,.4,f));out4(c);}`;
// the cloud that received Him goes up and the light goes with it
F.cloud=H+`void main(){vec2 u=fit.xy+v*fit.zw,A=vec2(asp,1.);float m=smoothstep(g.x+.02,g.x-.10,u.y);vec3 c=mix(texture2D(P,u).rgb,flow(u,vec2(.35,-.12)/A,34.,.05),m);float K=smoothstep(.10,1.,k);vec2 ct=mix(lt,g.zw,K);float R=length((u-ct)*A*vec2(.62,1.));
 float glow=exp(-R*R*7.)*(1.-smoothstep(.72,1.,K)*.55);float l=dot(c,vec3(.32,.5,.18));vec3 dusk=mix(vec3(l),c,.45)*vec3(.44,.52,.64);vec3 lit=c*1.06;c=mix(dusk,lit,clamp(mix(1.-smoothstep(.15,1.,K),1.,glow)+.02,0.,1.));
 c+=vec3(1.,.82,.46)*glow*m*(.12+.05*sin(t*.6))*smoothstep(.35,.75,l+.25);float sh=nz(vec2((u.x-ct.x)*asp/max(.06,u.y-ct.y+.25)*.55,t*.008)).r;c+=vec3(1.,.78,.42)*smoothstep(.52,.80,sh)*smoothstep(ct.y,ct.y+.12,u.y)*exp(-(u.y-ct.y)*3.2)*(1.-K)*.16;out4(c);}`;
// it burns and is not burned up: the leaves stay whole inside the fire
F.bush=H+PFL+`void main(){vec2 u=fit.xy+v*fit.zw,A=vec2(asp,1.);vec3 b=texture2D(P,u).rgb;float on=smoothstep(.06,.62,k),fl=.92+.06*sin(t*5.9)*sin(t*3.3)+.03*sin(t*12.);vec2 e=(u-g.xy)*A;float R=length(e/g.zw),l=dot(b,vec3(.3,.5,.2));
 vec3 c=b*(.62+.10*on);c+=c*vec3(2.6,1.25,.48)*exp(-length(e*vec2(.7,1.))*3.2)*on*fl*1.15;
 float cu=e.x/g.z,foot=g.y+g.w*(1.0-.62*cu*cu+.34*(nz(vec2(u.x*3.1,t*.03)).r-.5)),hh=g.w*mix(6.6,4.9,step(1.,asp))*(.35+.65*on),ww=g.z*3.0;float ft=smoothstep(0.,g.w*.55,foot-u.y);
 vec3 f1=pf(X1,vec2(.5+e.x/ww,1.-(foot-u.y)/hh),.1,1.),f2=pf(X1,vec2(.5-(e.x+g.z*.12)/(ww*.82),1.-(foot-u.y)/(hh*.74)),.57,1.);vec3 f=max(f1,f2*.9)*smoothstep(0.,.25,on)*fl*1.15*ft;f=pow(max(f,0.),vec3(.86));
 float a=clamp(mx3(f),0.,1.),leaf=smoothstep(.060,.20,l)*smoothstep(1.45,.85,R)*on;
 c=c*(1.-.72*a)+f*(1.-.62*leaf);
 float tl=step(asp,1.);c=mix(c,mix(b*vec3(2.35,1.95,.80),vec3(l)*vec3(3.5,2.15,.62),.35+.45*tl)*(.80+.45*a),leaf*mix(.72,.52,tl));
 vec3 f3=pf(X1,vec2(.5+(e.x-g.z*.1)/(ww*.9),1.-(foot-u.y)/(hh*.5)),.83,1.)*on*ft;float a3=mx3(f3);c=c*(1.-.5*smoothstep(.5,1.,a3)*on)+f3*smoothstep(.5,1.,a3)*.5;
 c+=vec3(1.,.45,.13)*exp(-max(0.,R-.6)*1.9)*on*fl*.13;
 for(int i=0;i<12;i++){float j=float(i),a=fract(t*(.05+.009*j)+j*.37),x=g.x+(sin(j*9.1)*.9*g.z+sin(t*.7+j*3.)*.03*a)/asp;vec2 s=(u-vec2(x,g.y-g.w*(.2+a*4.2)))*A;c+=vec3(1.,.6,.2)*(exp(-dot(s,s)*260000.)+.10*exp(-length(s)*220.))*(1.-a)*on;}out4(c);}`;
// grain from every hill comes into one loaf
F.hills=H+`float h1(vec2 p){return fract(sin(dot(p,vec2(12.989,78.233)))*43758.545);}
void main(){vec2 u=fit.xy+v*fit.zw,A=vec2(asp,1.);vec3 c=texture2D(P,u).rgb;float arr=smoothstep(.56,.94,k),app=smoothstep(.02,.24,k);vec2 q=(u-lt)*A;c*=.66+.16*arr;vec3 L=vec3(0.);
 for(int i=0;i<4;i++){float f=float(i),s=smoothstep(.30+.055*f,.74+.055*f,k);s=s*s*(1.6-.6*s);if(s<.985){float z=1.-s;vec2 o=vec2(0.,-.10*sin(3.14159*s));vec2 p=(u-o-lt*s)/z;p+=(nz(p*1.7+f*.31).rg-.5)*.07;float near=(p.y-g.x)/(1.-g.x);float n=mix(38.,17.,clamp(near,0.,1.))+f*3.;n=20.+f*7.;vec2 w=vec2((p.x-.5)*asp,p.y)*n+f*5.3,id=floor(w),fr=fract(w)-.5,of=(vec2(h1(id+f),h1(id+f+4.1))-.5)*.80;
  float ed=min(min(p.x,1.-p.x)*3.,min((p.y-g.x)*5.,(1.-p.y)*4.)),ok=step(h1(id+7.7),.42)*step(h1(id+3.1)*.8,ed);float d=length((fr-of)*vec2(1.,1.25))/n*z,r=.0022+.0016*clamp(near,0.,1.),tw=.72+.28*sin(t*1.6+h1(id)*40.);
  L+=(vec3(1.,.84,.50)*exp(-d*d/(r*r))+vec3(1.,.66,.28)*exp(-d/(r*3.2))*.22)*ok*tw*app*(1.-smoothstep(.80,.985,s)*.7);}}
 c+=c*vec3(2.3,1.55,.75)*exp(-dot(q*vec2(.7,1.),q*vec2(.7,1.))*34.)*arr*(.94+.06*sin(t*1.4));c+=vec3(1.,.72,.34)*exp(-length(q)*11.)*arr*.13;out4(c+L*.95);}`;
C.upper={w:{a:1.6793,lt:[.450,.655],g:[.562,.630,0,0],cy:.7,cx:.5,p:[.13,.42, .27,.37, .41,.34, .57,.34, .70,.37, .85,.42]},t:{a:.4898,lt:[.465,.793],g:[.618,.785,0,0],cy:.72,cx:.5,p:[.27,.353, .73,.353, .27,.443, .73,.443, .27,.533, .73,.533]}};
C.letter={w:{a:1.6051,lt:[.2,.5],g:[.2015,.487,.013,.075],cy:.62,cx:.5},t:{a:.62,lt:[.28,.76],g:[.2835,.758,.017,.042],cy:.6,cx:.52}};
C.cloud={w:{a:1.7887,lt:[.49,.27],g:[.60,0,.49,-.12],cy:.35,cx:.5},t:{a:.7483,lt:[.55,.30],g:[.66,0,.56,-.10],cy:.5,cx:.5}};
C.bush={w:{a:1.7887,lt:[.48,.55],g:[.481,.545,.115,.105],cy:.5,cx:.485},t:{a:.7483,lt:[.5,.69],g:[.498,.695,.105,.085],cy:.75,cx:.5}};
C.hills={w:{a:1.7982,lt:[.366,.705],g:[.42,0,0,0],cy:.6,cx:.46},t:{a:.7491,lt:[.505,.765],g:[.535,0,0,0],cy:.75,cx:.505}};
W.upper={at:[.05,.12,.19,.26,.33,.40],em:1,mt:.125,w:{t:[.5,0],v:[[.115,.43],[.265,.395],[.42,.375],[.58,.375],[.735,.395],[.885,.43]],s:[.5,.525]},t:{t:[.5,0],v:[[.27,.325],[.73,.325],[.27,.485],[.73,.485],[.27,.645],[.73,.645]],s:[.5,.655]}};
F.eden=H+PFL+`void main(){vec2 u=fit.xy+v*fit.zw,A=vec2(asp,1.);float o=texture2D(M,u).g;vec2 sw=(nz(u*A*1.7+vec2(t*.012,t*.006)).rg-.5)*.0055*o;vec3 c=texture2D(P,u+sw).rgb;
 float open=1.-k;c*=1.+o*(.07*sin(t*.5)+.10)*open;vec2 e=(u-lt)*A;float r=length(e);c+=c*vec3(1.,.82,.45)*exp(-r*2.6)*(1.-o)*.55*open;
 float f0=k*smoothstep(0.,.25,k);c=mix(c,c*vec3(.34,.20,.15),o*f0*.92);
 float hs=g.w*.94,top=g.y-hs,GY=top+hs*.782,tn=cos(t*.62),wd=.34+.66*abs(tn),fl=.90+.10*sin(t*7.1)*sin(t*4.3)+.05*sin(t*13.),x=(u.x-g.x)*asp,hh=g.w*.98*(.30+.70*f0);
 vec2 d=vec2(x,(u.y-(g.y-hh*.5))*.62);float R=length(d);c+=c*vec3(2.5,1.15,.42)*exp(-R*4.2)*f0*fl*1.25;c+=vec3(1.,.42,.12)*exp(-R*8.)*f0*fl*.18;
 // flames behind, then the sword turning on its point, then a few tongues in front
 float fy=1.-(GY+.006-u.y)/hh*.94-.055,fw=hh*.80*(.72+.28*wd);vec3 f=max(pf(X1,vec2(.5+(x+.006)/fw,fy),.13,1.),pf(X1,vec2(.5-(x-.008)/(fw*.9),1.-(GY+.006-u.y)/(hh*.78)*.94-.055),.61,1.)*.92)*smoothstep(0.,.25,f0)*fl*1.1;
 c=c*(1.-.75*clamp(mx3(f),0.,1.))+f;
 vec2 q=vec2(x/(hs*.330*wd)*sign(tn+.0001)+.5,(u.y-top)/hs);float sv=smoothstep(.10,.55,f0);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec3 s=texture2D(X2,vec2(q.x*.5,q.y)).rgb;float m=texture2D(X2,vec2(q.x*.5+.5,q.y)).r*sv,bl=step(q.y,.775);
  vec3 st=pow(s,vec3(.78))*vec3(1.08,1.0,.94)*(1.+.9*smoothstep(.93,1.,abs(tn))*bl)+vec3(1.,.48,.15)*(.10+.16*(1.-wd))*bl+s*vec3(1.2,.6,.2)*(1.-bl);c=mix(c,st,m);
  vec3 f3=pf(X1,vec2(.5+(x+.002)/(fw*.72),fy-.02),.37,1.)*f0;float a=mx3(f3);c+=f3*smoothstep(.45,1.,a)*m*.45;}
 for(int i=0;i<12;i++){float j=float(i),a=fract(t*(.05+.010*j)+j*.37),sx=g.x+(sin(j*9.1)*.10+sin(t*.7+j*3.)*.03)*a*1.6/asp;vec2 s=(u-vec2(sx,g.y-hh*(.2+a*1.15)))*A;c+=vec3(1.,.6,.2)*(exp(-dot(s,s)*240000.)+.10*exp(-length(s)*200.))*(1.-a)*f0;}
 out4(c);}`;
const NM={gift2:1,upper:1,letter:1,cloud:1,bush:1,hills:1};
const load=u=>{const i=new Image;i.src='img/p/'+u;return i.decode().then(()=>createImageBitmap(i,{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>i))};
const ease=(x,a,b)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const prog=T=>{const r=T.getBoundingClientRect(),H=innerHeight;return -r.top/Math.max(1,r.height-H)};

// ---- the two circles: the title above, one beat at a time in the middle, each one held still
const KP={gift:[[0,0],[.03,0],[.27,.27],[.36,.33],[.44,.33],[.57,.60],[.67,.60],[.84,.92],[1,.92]],gift2:[[0,0],[.10,.24],[.25,.24],[.44,.54],[.55,.54],[.80,1],[1,1]]};
const BP={gift:[[-.02,.05,.29,.34],[.35,.39,.43,.47],[.48,.53,.67,.71],[.74,.81,9,10]],gift2:[[0,.07,.25,.31],[.33,.39,.54,.60],[.63,.70,9,10]]};
const kOf=T=>{const p=prog(T),K=KP[T.dataset.scene];if(!K)return ease(p,.14,.86);if(p<=0)return 0;for(let i=1;i<K.length;i++)if(p<=K[i][0])return K[i-1][1]+(K[i][1]-K[i-1][1])*ease(p,K[i-1][0],K[i][0]);return K[K.length-1][1]};
const rsay=T=>{const p=prog(T),B=BP[T.dataset.scene],G=T._g;T.querySelectorAll('.vmid>div').forEach((d,i)=>{const b=B[i],o=ease(p,b[0],b[1])*(1-ease(p,b[2],b[3]));d.style.opacity=o.toFixed(3);d.style.visibility=o?'':'hidden'});
 if(G){T.querySelectorAll('.fd').forEach((e,i)=>{const s=-.02+.045*i,A=Math.max(0,Math.min(180,(p-s)/.22*180)),r=A*Math.PI/180,o=(calm?ease(p,.02,.06)*(1-ease(p,.30,.35)):ease(A,4,26)*(1-ease(A,150,180))),z=1-.45*ease(A,140,180),x=calm?(42+i*32)*Math.PI/180:r;
  e.style.opacity=o.toFixed(3);e.style.transform=`translate(${(G.x+G.r*Math.sin(x)).toFixed(1)}px,${(G.y-G.r*Math.cos(x)+G.r*.34*(calm?0:ease(A,140,180))).toFixed(1)}px) translate(-50%,-50%) scale(${z.toFixed(3)})`});
  const g=T.querySelector('.grab');if(g){const o=ease(p,.70,.82);g.style.opacity=o.toFixed(3);g.style.transform=`translateY(${((1-o)*G.r*.22).toFixed(1)}px)`;T.querySelector('.gdk').style.opacity=ease(p,.67,.76).toFixed(3)}}
 const r=T.getBoundingClientRect();T._in=r.top<=0&&r.bottom>=innerHeight;document.documentElement.classList.toggle('snapon',[...document.querySelectorAll('.lpt.rg')].some(e=>e._in));return p};
// the title stands below the mist at the top, then clear space, then the ring; the picture is moved down, and made smaller if it must be
const rput=T=>{const s=T.firstElementChild,w=s.clientWidth,h=s.clientHeight,A=w/h,K=C[T.dataset.scene][A>1?'w':'t'];if(!w)return;
 if(!T._ft){T._ft=1;document.fonts&&document.fonts.ready.then(()=>{rput(T);rsay(T)})}
 const t=T.querySelector('.vtitle'),top=h*.118,th=t.offsetHeight,Y=top+th+Math.max(30,h*.052),rt=K.g[1]-K.g[2],foot=A>1?.90:.695,H=Math.min(Math.max(h,w/K.a),(h*.925-Y)/(foot-rt)),fh=h/H,fw=w/(H*K.a),fy=rt-Y/H,fx=.5-fw/2;T._f=[fx,fy,fw,fh];
 const G=T._g={x:(K.g[0]-fx)/fw*w,y:(K.g[1]-fy)*H,r:K.g[2]*H};
 const q=(e,x,y)=>{e.style.left=x+'px';e.style.top=y+'px'};q(t,G.x,0);t.style.top=top+'px';
 const m=T.querySelector('.vmid');q(m,G.x,G.y);m.style.width=G.r*1.56+'px';m.style.fontSize=Math.max(20,Math.min(34,G.r*.168))+'px';
 T.querySelectorAll('.fd').forEach(e=>{e.style.width=e.style.height=G.r*.64+'px'});
 const g=T.querySelector('.grab');if(g){const S=Math.max(G.r*2.3,Math.min(G.r*(A>1?2.75:3.5),(h*.95-G.y-G.r*1.06)/.44));g.style.width=S+'px';q(g,G.x-S*.395,G.y+G.r*1.06-S*.285);const gy=G.y+G.r*1.06-S*.285,mk=`linear-gradient(#000 ${(h*.84-gy).toFixed()}px,transparent ${(h*.915-gy).toFixed()}px)`;g.style.webkitMaskImage=mk;g.style.maskImage=mk;const d=T.querySelector('.gdk');q(d,0,G.y+G.r*.62);d.style.width='100%';d.style.height=Math.min(G.r*2.3,h*.93-G.y-G.r*.62)+'px'}};
for(const n of['gift','gift2'])F[n]=F[n].replace('smoothstep(0.,.13,v.y','smoothstep(0.,.085,v.y').replace('void main(){','vec2 mr(vec2 q){return 1.-abs(mod(q,2.)-1.);}\nvoid main(){').replace(/texture2D\((P|M),u\)/g,'texture2D($1,mr(u))');
F.gift=F.gift.replace('vec3 warm=c*(.42+(.18+.95*lm)*got)','float gy=dot(c,vec3(.3,.55,.15));c=mix(vec3(gy)*vec3(.80,.86,.84),c*mix(vec3(1.),vec3(1.10,1.02,.94),got),got);vec3 warm=c*(.42+(.18+.95*lm)*got)');

// ---- two goats: the first one's blood cleans God's house, the second goes away alive with the sins
F.goats=H+`float pool(vec2 u,vec2 p,vec2 r){vec2 d=(u-p)*vec2(asp,1.)/r;return exp(-dot(d,d));}
void main(){vec2 u=fit.xy+v*fit.zw;float w=step(1.,asp);vec3 c=texture2D(P,u).rgb;float p1=smoothstep(.06,.34,k),p2=smoothstep(.56,.82,k),fl=.96+.03*sin(t*5.3)*sin(t*2.9)+.02*sin(t*9.1);
 float a=pool(u,lt,mix(vec2(.26,.27),vec2(.36,.42),w)),b=pool(u,g.xy,mix(vec2(.22,.15),vec2(.34,.30),w)),l=dot(c,vec3(.3,.55,.15));
 float st=nz(u*vec2(asp,1.)*2.1+3.).r*.6+nz(u*vec2(asp,1.)*5.3).g*.4;vec3 dirt=vec3(l)*vec3(.40,.33,.27)*(.45+.75*smoothstep(.34,.66,st));
 float gone=smoothstep(.0,.5,p1*1.5-st*.7+.05);vec3 house=mix(dirt,c*1.26*fl,gone);vec3 o=mix(c*.34,house,clamp(a*1.5,0.,1.));
 o+=c*vec3(1.,.80,.42)*a*p1*.35;o=mix(o,c*(.34+.86*p2),clamp(b*1.45,0.,1.)*smoothstep(.0,.25,1.-a*.9));out4(o);}`;
C.goats={w:{a:2000/1125,lt:[.285,.45],g:[.755,.74,0,0],cy:.6,cx:.5},t:{a:1152/1911,lt:[.415,.45],g:[.625,.755,0,0],cy:.6,cx:.5}};
W.goats={at:[.20,.68],mt:.145,w:{t:[.70,.16],l:[[.285,.845],[.79,.505]]},t:{t:[.5,.150],l:[[.5,.624],[.5,.866]]}};NM.goats=1;
// ---- breath over still water
F.water=H+`void main(){vec2 u=fit.xy+v*fit.zw,A=vec2(asp,1.);float hy=g.x,d=max(0.,u.y-hy),w=smoothstep(.0,.012,d),z=1./(d*3.+.08);float K=smoothstep(.02,.9,k);
 vec3 r=nz(vec2((u.x-.5)*asp*z*.35+t*.006,z*.9+t*.035)),q=nz(vec2((u.x-.5)*asp*z*.9-t*.010,z*2.3+t*.060));float ru=(r.r-.5)*.65+(q.g-.5)*.35;
 float front=K*1.25-.12,y=d/(1.-hy),band=exp(-pow((y-front+(r.b-.5)*.18)*5.5,2.)),wake=smoothstep(front+.05,front-.35,y);
 vec3 c=texture2D(P,u+vec2(ru*.010,ru*.006)*w*(.35+band*1.6+wake*.5)).rgb;c*=.62+.62*K;vec2 e=(u-lt)*A;
 float br=.93+.07*sin(t*.55);c+=vec3(1.,.80,.46)*exp(-length(e*vec2(.55,1.9))*6.5)*(.10+.34*K)*br;
 float wd=.035+d*.42,path=exp(-pow(abs(e.x)/wd,1.6))*w,sp=smoothstep(.50,.80,.5+ru*1.9);
 c+=vec3(1.,.80,.47)*path*(sp*.55+.10)*smoothstep(front+.06,front-.22,y)*(1.-y*.55)*br;c+=vec3(.62,.72,.62)*band*w*smoothstep(.45,.85,.5+ru*1.8)*.30*smoothstep(.02,.2,k)*(1.-smoothstep(.85,1.1,front));
 float m=nz(vec2(u.x*asp*.5+t*.012,u.y*2.2)).g*.6+nz(vec2(u.x*asp*1.3-t*.016,u.y*5.)).r*.4;c+=vec3(.80,.78,.62)*smoothstep(.42,.78,m)*exp(-abs(u.y-hy-.006)*24.)*(.05+.16*K);out4(c);}`;
NM.water=1;C.water={w:{a:1.7778,lt:[.513,.503],g:[.514,0,0,0],cy:.55,cx:.513},t:{a:.5625,lt:[.503,.503],g:[.514,0,0,0],cy:.55,cx:.503}};
const say=T=>{if(KP[T.dataset.scene])return rsay(T);const p=prog(T);T.style.setProperty('--q',ease(p,.52,.80).toFixed(3));const w=W[T.dataset.scene];if(w){const k=ease(p,.14,.86);T.querySelectorAll('.vleg>div').forEach((d,i)=>d.style.opacity=calm?1:ease(k,w.at[i]-.05,w.at[i]+.07).toFixed(3))}if(w&&w.em&&T._tg){const k=ease(p,.14,.86),s=T.firstElementChild,SW=s.clientWidth,SH=s.clientHeight;T.querySelector('.vtitle').style.opacity=calm?1:(1-ease(k,.47,.57)).toFixed(3);T.querySelectorAll('.vleg>div').forEach((d,i)=>{const e=d.querySelector('img'),b=d.querySelector('b'),a=.54+.022*i,m=calm?0:ease(k,a,a+.22),q=T._tg[i%2],V=T._v[i],ex=V[0]*SW,ey=V[1]*SH-d.offsetHeight/2+e.offsetTop+e.offsetHeight/2;b.style.opacity=(1-ease(m,0,.25)).toFixed(3);const M=m;e.style.transform='translate('+((q[0]*SW-ex)*M).toFixed(1)+'px,'+((q[1]*SH-ey)*M-.1*M*(1-M)/T._fh*SH).toFixed(1)+'px) scale('+(1-.84*M).toFixed(3)+')';e.style.opacity=(1-ease(m,.45,.9)).toFixed(3)})}const y=T.querySelector('.vsay');if(y)y.style.opacity=calm&&w&&w.em?0:calm?1:ease(ease(p,.14,.86),.84,.95).toFixed(3);return p};
const put=T=>{if(KP[T.dataset.scene]){rput(T);rsay(T);return}const w=W[T.dataset.scene];if(!w)return;const s=T.firstElementChild,A=s.clientWidth/s.clientHeight,o=A>1?'w':'t',K=C[T.dataset.scene][o],L=w[o];if(!A)return;let fw=1,fh=1;if(A<K.a)fw=A/K.a;else fh=K.a/A;const fx=Math.max(0,Math.min(1-fw,K.cx-fw/2)),fy=(1-fh)*K.cy,at=(e,q)=>{e.style.left=q?((q[0]-fx)/fw*100).toFixed(2)+'%':'';e.style.top=q?((q[1]-fy)/fh*100).toFixed(2)+'%':''};const Y=T.querySelector('.vsay');if(Y)at(Y,L.s);at(T.querySelector('.vtitle'),[L.t[0],Math.max(L.t[1],fy+fh*(w.mt||.195))]);T.querySelector('.vleg').style.top=L.g?((L.g-fy)/fh*100).toFixed(2)+'%':'';if(L.v){T._v=L.v;T._fh=fh;T._tg=[K.lt,K.g].map(q=>[(q[0]-fx)/fw,(q[1]-fy)/fh]);K.p=L.v.flatMap(q=>[fx+q[0]*fw,fy+(q[1]-.02)*fh]);T.querySelectorAll('.vleg>div').forEach((d,i)=>{d.style.left=L.v[i][0]*100+'%';d.style.top=L.v[i][1]*100+'%'})}else T.querySelectorAll('.vleg>div').forEach((d,i)=>at(d,L.l&&L.l[i]))};
const begin=T=>{const st=T.firstElementChild,name=T.dataset.scene,cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return;
 const pr=gl.createProgram();for(const[a,s]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F[name]]]){const h=gl.createShader(a);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const u={};for(const n of['P','M','N','fit','g','lt','t','asp','k','va','pts','X1','X2'])u[n]=gl.getUniformLocation(pr,n);['P','M','N','X1','X2'].forEach((n,i)=>gl.uniform1i(u[n],i));
 const X=[];const tex=(i,n,rep)=>{if(X[n])gl.deleteTexture(X[n]);X[n]=gl.createTexture();gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,X[n]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,rep?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(rep)gl.generateMipmap(gl.TEXTURE_2D)};
 (EX[name]||[]).forEach((n,i)=>load(n+'.webp').then(x=>tex(x,3+i)));let cur='',K,busy=0,w=0,h=0,q=window.lpq||1,seen=false,run=false,dead=false,sk=-1,last=0,slow=16,n0=0,c=0;const dpr=Math.min(devicePixelRatio||1,2);
 const size=()=>{w=st.clientWidth;h=st.clientHeight;const a=Math.round(w*dpr*q),b=Math.round(h*dpr*q);if(a&&(cv.width!==a||cv.height!==b)){cv.width=a;cv.height=b}};
 const pick=()=>{const s=w/h>1?'w':'t';if(s===cur||busy)return;busy=1;Promise.all([load(name+'_'+s+'.webp'),load(name+'_'+s+(NM[name]?'':'_m')+'.webp')]).then(a=>{tex(a[0],0);tex(a[1],1);cur=s;K=C[name][s];busy=0},()=>{busy=0})};
 const frame=n=>{if(!seen||document.hidden||dead){run=false;return}requestAnimationFrame(frame);if(!cur||!w)return;if(!n0)n0=n;const dt=last?Math.min(n-last,100):16;if(last&&n-last<14)return;last=n;
  if(n-n0>1200&&q>.5){slow=slow*.93+dt*.07;if(++c>24&&slow>24){q=window.lpq=Math.max(.5,q*.82);slow=16;c=0;size()}}
  const k=kOf(T);sk=sk<0?k:sk+(k-sk)*(1-Math.exp(-dt/140));const A=w/h;let fw=1,fh=1;if(A<K.a)fw=A/K.a;else fh=K.a/A;const fx=Math.max(0,Math.min(1-fw,K.cx-fw/2)),fy=(1-fh)*K.cy,ft=T._f||[fx,fy,fw,fh];
  gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(u.fit,...ft);gl.uniform4f(u.g,...K.g);gl.uniform2f(u.lt,...K.lt);if(K.p)gl.uniform2fv(u.pts,K.p);gl.uniform1f(u.t,(calm?0:(n-n0)/1000)+30);gl.uniform1f(u.asp,K.a);gl.uniform1f(u.va,A);gl.uniform1f(u.k,sk);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!cv.isConnected){st.prepend(cv);T.classList.add('live')}};
 new ResizeObserver(()=>{size();pick()}).observe(st);const go=()=>{if(seen&&!run&&!dead){run=true;last=0;requestAnimationFrame(frame)}};
 load('noise.webp').then(i=>{tex(i,2,true);size();pick();new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(T);document.addEventListener('visibilitychange',go)});
 cv.addEventListener('webglcontextlost',()=>{dead=true;cv.remove();T.classList.remove('live')})};
S.forEach(T=>{const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();try{begin(T)}catch(r){console.warn(r)}}},{rootMargin:'1200px 0px'});io.observe(T);say(T);put(T);new ResizeObserver(()=>{put(T);say(T)}).observe(T.firstElementChild)});
let q=0;addEventListener('scroll',()=>{q=q||requestAnimationFrame(()=>{q=0;S.forEach(say)})},{passive:true});
})();

// Sound, silent until asked for: a bell to set the level, fire at the gate and on the mountain, quiet wind over the camp.
(()=>{const b=document.getElementById('lpsnd'),A=window.AudioContext||window.webkitAudioContext;if(!A)return b.remove();let ac,main,wind,buf,on=false,busy=false,last='',cur=null,wg;
const dec=s=>{const r=atob(s),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return new Promise((y,n)=>ac.decodeAudioData(a.buffer,y,n))};
const files=()=>window.SND?Promise.resolve():new Promise((y,n)=>{const s=document.createElement('script');s.src='sounds.js';s.onload=y;s.onerror=n;document.head.append(s)});
const cue=i=>{const m=SND.m[i];if(!m)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;if(cur)cur.gain.setTargetAtTime(0,t,.45);cur=g;s.buffer=buf;s.connect(g).connect(main);s.start(t+.05,m[0],m[1])};
const look=()=>{if(!on||!buf)return;let n='',p=0;document.querySelectorAll('.lpt').forEach(T=>{const r=T.getBoundingClientRect(),q=-r.top/Math.max(1,r.height-innerHeight);if(r.top<innerHeight*.6&&r.bottom>innerHeight*.5){n=T.dataset.scene;p=q}});
 wg.gain.setTargetAtTime(n?SND.gd*(n==='manna'||n==='hills'?.9:.45):0,ac.currentTime,1.6);if(!n){if(last&&cur)cur.gain.setTargetAtTime(0,ac.currentTime,.6);last=''}else if(p>.24&&last!==n){last=n;const q={eden:2,sinai:2,peace:2,bush:2,manna:9,hills:9}[n];if(q)cue(q)}else if(p<.1&&last===n){last='';if(cur)cur.gain.setTargetAtTime(0,ac.currentTime,.6)}};
const set=v=>{on=v;b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?'Turn sound off':'Turn sound on');main.gain.setTargetAtTime(v?.55:0,ac.currentTime,v?.6:.2)};
b.onclick=async()=>{if(busy)return;if(on){set(false);setTimeout(()=>on||ac.suspend(),1200);return}if(!ac){ac=new A();main=ac.createGain();main.gain.value=0;const l=ac.createDynamicsCompressor();l.threshold.value=-12;l.ratio.value=12;main.connect(l).connect(ac.destination)}ac.resume();set(true);
 if(!buf){busy=true;try{await files();buf=await dec(SND.cues);const w=await dec(SND.wind);wind=ac.createBufferSource();wind.buffer=w;wind.loop=true;wind.loopStart=SND.pad;wind.loopEnd=SND.pad+SND.len;wg=ac.createGain();wg.gain.value=0;wind.connect(wg).connect(main);wind.start(0,SND.pad)}catch(e){set(false);b.remove();return}finally{busy=false}}
 cue(9);window.lpsOK=1;look()};
let k=0;addEventListener('scroll',()=>{k=k||requestAnimationFrame(()=>{k=0;look()})},{passive:true});document.addEventListener('visibilitychange',()=>{if(ac&&on)document.hidden?ac.suspend():ac.resume()})})();
(()=>{const b=document.getElementById('lpsnd'),s=new Set;if(b){const io=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?s.add(x.target):s.delete(x.target));b.classList.toggle('near',s.size>0)});document.querySelectorAll('.hero,.mvo.lp,.lpf').forEach(x=>io.observe(x))}})();
