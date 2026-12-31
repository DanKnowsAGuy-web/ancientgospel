// The river. One painted map runs behind the books, from the mountain of God to the sea, and a small boat sails down it as you scroll.
// If this cannot run, the paintings of each land still show as plain pictures.
(()=>{const way=document.getElementById('way');if(!way)return;const $$=(s,r=way)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)');
const cv=document.createElement('canvas');cv.id='map';cv.setAttribute('aria-hidden','true');const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return;
const V='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}';
const HD=`precision highp float;varying vec2 v;uniform sampler2D F,A,B,P,M,N,W,G;uniform vec2 res,page,ptr;uniform vec4 im;uniform vec3 air,ta,tb,ga,gb,boat,sp;uniform vec2 lt;uniform float org,t,k,has,sc,gs,up,lg,vi,sv;
vec3 nz(vec2 p){return texture2D(N,p).rgb;}
vec3 ns(vec2 p){return texture2D(N,p,3.).rgb;}
uniform float sx2;vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
uniform float ph,pl,wk,flm;vec3 ring(vec2 p,float a,float z){return texture2D(A,.5+rot(p*z,a)/.84).rgb;}
float cutAt(vec2 x,float n){return smoothstep(-90.,90.,x.y-(im.y+im.w*.45)+(n-.5)*200.);}
`;
// the land itself never moves, so it is painted once and kept
const LAND=HD+`void main(){vec2 x=vec2(v.x*res.x,org+v.y*res.y);vec3 n=ns(x/760.),n2=ns(x/210.+.3);float cut=cutAt(x,n.r);
 vec2 gu=x/gs;vec3 g=mix(texture2D(A,gu).rgb,texture2D(B,gu).rgb,cut),glow=mix(ga,gb,cut);g*=.86+.40*nz(x/1900.).g;
 vec4 f=texture2D(F,x/page);float d=(f.r-.5)*128.+((n2.r-.5)*14.+(ns(x/120.).g-.5)*5.+(ns(x/34.).b-.5)*5.)*k,mask=f.a;
 float gr=ns(x/52.).r;g*=mix(1.,mix(.50,1.,smoothstep(-2.*k,9.*k,d+(gr-.5)*9.*k)),mask);g*=1.+mask*.20*smoothstep(12.*k,16.*k,d+(gr-.5)*10.*k)*smoothstep(30.*k,17.*k,d);
 float top=im.y,a=smoothstep(top-sp.x-150.,top-sp.x+30.,x.y+(n.r-.5)*120.)*(1.-smoothstep(top+im.w*.12,top+im.w*.62,x.y+(n.g-.5)*160.));vec3 c=mix(g,air,a);
 float s0=smoothstep(-20.,180.,x.y),s1=smoothstep(page.y-230.,page.y-20.,x.y);c=mix(mix(vec3(0.0627,0.0824,0.0588),c,s0),vec3(.027,.051,.047),s1);gl_FragColor=vec4(c+(n2.b-.5)*.006,(1.-a)*s0*(1.-s1));}`;
// only the water, the lantern and the painting in view are drawn as time passes
const FS=HD+`void main(){vec2 x=vec2(v.x*res.x,org+v.y*res.y);vec4 G0=texture2D(G,vec2(v.x,1.-v.y));vec3 c=G0.rgb;vec2 r=x-boat.xy;float s=sc,al2=0.;vec2 u=vec2((x.x-im.x)/im.z,(x.y-im.y)/im.w);bool pic=has>.001&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.;
 if(pic){vec3 en=ns(x/1500.+.2),n2=ns(x/210.+.3);float ed=(n2.g-.5)*.04+(en.b-.5)*.14;al2=has*smoothstep(.0,.24,u.y+(en.b-.5)*.05)*(1.-smoothstep(-.16,.16,(u.y+ed*.6-.925)/.06+(ns(x/74.).g*.45+ns(x/23.).r*.35+min(.45,dot(G0.rgb,vec3(1.1)))-.58)*1.9))*mix(1.,smoothstep(.0,.30,u.x+(en.b-.5)*.14)*smoothstep(1.,.70,u.x-(en.g-.5)*.14),sp.z);}
 vec4 f=texture2D(F,x/page);float d=(f.r-.5)*128.;
 if(d<14.&&G0.a>.004&&f.a>.004&&al2<.995){vec3 n2=ns(x/210.+.3);d+=((n2.r-.5)*14.+(ns(x/120.).g-.5)*5.+(ns(x/34.).b-.5)*5.)*k;if(d<1.6){float cut=cutAt(x,ns(x/760.).r);vec3 tint=mix(ta,tb,cut),glow=mix(ga,gb,cut);
 vec2 dir=f.gb*2.-1.,fl=dir*34.;float p1=fract(t/9.),p2=fract(t/9.+.5);vec2 wv=(ns(x/420.+vec2(t*.006,-t*.004)).rg-.5)*7.;vec2 ws=vec2(230.,128.)*(k>.9?1.75:1.);
 float w=mix(texture2D(W,(x+wv-fl*(p1-.5))/ws).r,texture2D(W,(x+wv-fl*(p2-.5)+97.)/ws).r,abs(p1*2.-1.)),wb=texture2D(W,(x*vec2(.6,.5)-wv*1.5-vec2(0.,t*3.))/ws+.4).r;w=(w-.44)*.8+(wb-.44)*.45+.46;
 float in0=smoothstep(1.6,-1.6,d),deepw=smoothstep(0.,-22.*k,d),sheen=ns(vec2(x.x/520.,x.y/900.-t*.004)).b;vec3 wc=tint*(.28+1.0*w)*(.55+.45*deepw)*(.86+.40*smoothstep(.25,.75,sheen));float gl0=smoothstep(.52,.90,w+(sheen-.5)*.55);wc+=glow*gl0*.42;
 wc*=mix(.50,1.,smoothstep(0.,-8.*k,d));wc+=glow*.13*smoothstep(2.2*k,0.,abs(d+2.4*k+(w-.5)*3.*k))*smoothstep(.36,.62,w);
 wc+=vec3(1.,.72,.34)*smoothstep(30.,-260.,r.y)*smoothstep(-1500.,-300.,r.y)*gl0*.30*step(.01,boat.z);
 float al=-dot(r,normalize(dir+vec2(0.,.001)))*(wk<0.?-1.:1.),la=abs(dot(r,normalize(vec2(-dir.y,dir.x)+.0001)));float wke=exp(-pow((la-al*.24-9.*s)/(3.6*s),2.))*smoothstep(0.,20.*s,al)*exp(-max(al,0.)/(80.*s))*(.55+.6*w);wc+=vec3(.95,.90,.78)*wke*abs(wk)*.42*boat.z;
 c=mix(c,wc,in0*f.a*G0.a);}}
 float bd=dot(r*vec2(1.,1.15),r*vec2(1.,1.15))/(s*s);if(bd<50000.)c+=(c*2.6+vec3(.05,.03,.01))*vec3(1.,.70,.34)*(exp(-bd/9000.)*.55+exp(-bd/900.)*.35)*boat.z*flm;
 if(al2>.004){vec3 glow=gb;
  vec3 m=texture2D(M,u).rgb;vec2 q=u-ptr*(m.r-.35);q=u-ptr*(texture2D(M,q).r-.35);q+=(ns(u*1.3+t*.009).rg-.5)*.0032*m.r*(1.-m.g);m=texture2D(M,q).rgb;vec2 rp=vec2(0.);
  if(m.g>.01)rp=vec2((nz(vec2(q.x*1.2,q.y*6.-t*.010)).g-.5)*.016,(nz(vec2(q.x*2.+t*.006,q.y*7.)).r-.5)*.007)*m.g;
  vec2 e=q-lt;float R=length(e);vec3 pc;
  pc=texture2D(P,q+rp).rgb;if(vi>.5&&vi<1.5&&R<.46&&q.y<.63){vec2 o=vec2(sx2,sv*.016);
   vec3 vs=ring(e-o*1.15,t*.024+ph*.40,1.012+.010*sin(t*.19));
   if(R<.305)vs=mix(ring(e-o*.75,t*.038+ph*.72,1.+.014*sin(t*.23+2.)),vs,smoothstep(.262,.302,R));
   if(R<.215)vs=mix(ring(e-o*.35,t*.058+ph*1.15,1.+.018*sin(t*.17+1.)),vs,smoothstep(.175,.212,R));
   if(R<.118)vs=mix(ring(e+o*.25,-t*.036-ph*.60,1.+.035*sin(t*.33)),vs,smoothstep(.088,.115,R));
   float ag=atan(e.y,e.x)/6.2832,wv=.5+.5*sin(R*34.-t*.62+nz(vec2(ag*2.,t*.006)).g*3.);vs*=1.+(wv-.45)*.32*smoothstep(.05,.13,R);
   pc+=vs*smoothstep(.62,.50,q.y)+vec3(1.,.84,.58)*exp(-R*13.)*(.10+.08*sin(t*.7)*sin(t*.43));}
  if(vi>1.5){float yb=.614,yt=.10,tip=mix(yt-.02,yb,pl),y=q.y,fl=t*.050+ph*.16,top=smoothstep(.24,.08,y);
   float cx=.5+(nz(vec2(.31,y*.7+t*.016+ph*.05)).r-.5)*.052*smoothstep(yb,.30,y)+sx2*.25*smoothstep(yb,.2,y),w=mix(.0215,.043,smoothstep(yb,.22,y))+.085*top*top;
   float n1=nz(vec2((q.x-cx)*2.2+.13,y*1.25+fl)).r,n2=nz(vec2((q.x-cx)*5.2-.2,y*3.0+fl*2.2)).g,d=abs(q.x-cx)/w,ed0=d+(n1-.5)*1.5+(n2-.5)*.9;
   float dens=smoothstep(1.10,.30,ed0)*smoothstep(tip+.012,tip-.045,y+(n2-.5)*.05)*smoothstep(yt-.075,yt+.03,y+(n1-.5)*.06);
   float fire=clamp(exp(-d*d*1.5)*1.05+(n2-.48)*1.9+(n1-.5)*.8,0.,1.);vec3 pcol=mix(vec3(.40,.17,.13),vec3(.98,.55,.20),smoothstep(.05,.62,fire));pcol=mix(pcol,vec3(1.,.92,.70),smoothstep(.62,1.,fire));
   float gx=exp(-abs(q.x-cx)*8.5)*smoothstep(tip+.10,tip-.10,y)*smoothstep(.0,.16,y);pc+=vec3(1.,.42,.14)*gx*(.13+.02*sin(t*1.1));
   vec2 k0=(q-vec2(.5,.655))/vec2(.13,.055);pc*=1.+pl*pl*1.15*exp(-dot(k0,k0))*(1.+.08*sin(t*2.3)*sin(t*1.7));vec2 k1=(q-vec2(.5,.10))/vec2(.24,.07);pc+=vec3(1.,.50,.18)*exp(-dot(k1,k1))*.16;
   pc=mix(pc,pcol*(.93+.07*sin(t*1.9)),dens*.94);
   float ay=.6975-q.y,fa=nz(vec2((q.x-.5)*9.+.2,q.y*7.+t*.42)).r*.6+nz(vec2((q.x-.5)*19.,q.y*13.+t*.8)).g*.4,af=smoothstep(.0,.004,ay+.0015)*smoothstep(.30,.62,fa+.22-ay*17.-abs(q.x-.5)*17.);pc=mix(pc,mix(vec3(1.,.42,.10),vec3(1.,.88,.52),smoothstep(.016,.0,ay)),af*.95);
   float rf=exp(-abs(q.x-.5+(nz(vec2(q.x*1.5,q.y*9.-t*.02)).g-.5)*.10)*15.)*smoothstep(.745,.79,q.y)*smoothstep(1.,.86,q.y);pc+=vec3(1.,.50,.18)*rf*(.10+.32*pl)*smoothstep(.30,.7,nz(vec2(q.x*1.4,q.y*13.-t*.03)).r);
  }
  if(m.b>.01){vec2 sw=vec2(-e.y,e.x)*.05+vec2(.010,0.);float a1=fract(t/34.),a2=fract(t/34.+.5);pc=mix(pc,mix(texture2D(P,q-sw*(a1-.5)*1.4).rgb,texture2D(P,q-sw*(a2-.5)*1.4).rgb,abs(a1*2.-1.)),m.b);}
  if(m.g>.01)pc*=1.+m.g*(nz(vec2(q.x*2.4+t*.007,q.y*12.-t*.012)).g-.5)*.38;
  float an=atan(e.y,e.x)/6.2832,ry=nz(vec2(an*2.+t*.002,t*.005)).g*.6+nz(vec2(an*3.-t*.003,.4)).g*.5,lu=dot(pc,vec3(.3,.59,.11));pc+=glow*clamp(1.25-lu*1.5,.12,1.)*(exp(-R*5.)*(.10+.05*sin(t*.5))+smoothstep(.52,.9,ry)*exp(-R*3.4)*.12*smoothstep(.02,.14,R));
  if(lg>.001){vec3 l=texture2D(A,q+rp*1.6).rgb;l*=l;pc+=l*lg*(1.+.05*sin(t*.7)+.03*sin(t*1.9));}
  vec2 bq=r/s;pc+=pc*vec3(1.,.7,.34)*exp(-dot(bq,bq)/3600.)*1.3*boat.z*clamp(1.-lu*1.5,.05,1.);
  float sp1=0.;for(int i=0;i<2;i++){float f0=float(i),s0=3.5+f0*1.4;vec2 p0=q*s0+vec2(f0*5.7+sin(t*.09+f0)*.1,up*t*(.030+.018*f0)),id=floor(p0),r0=fract(sin(vec2(dot(id,vec2(12.99,78.23)),dot(id,vec2(39.35,11.14))))*43758.55),z=(fract(p0)-.2-.6*r0)/s0*im.z;sp1+=step(.38,fract(r0.x*7.1))*exp(-dot(z,z)/mix(1.8,4.2,r0.y))*(.6+.4*sin(t*(.6+r0.x)+r0.y*6.));}pc+=sp.y*glow*sp1;c=mix(c,pc,al2);}
 gl_FragColor=vec4(c,1.);}`;
const make=fs=>{const pr=gl.createProgram();for(const[ty,x]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(ty);gl.shaderSource(h,x);gl.compileShader(h);gl.attachShader(pr,h)}gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);return pr};
const done=pr=>{if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr)||gl.getAttachedShaders(pr).map(h=>gl.getShaderInfoLog(h)).join());gl.useProgram(pr);const U={pr};for(let i=gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);i--;){const n=gl.getActiveUniform(pr,i).name;U[n]=gl.getUniformLocation(pr,n)}['F','A','B','P','M','N','W','G'].forEach((n,i)=>U[n]&&gl.uniform1i(U[n],i));return U};
let UL,UW;try{const a=make(LAND),b=make(FS);UL=done(a);UW=done(b)}catch(e){console.warn(e);return}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const GT=gl.createTexture(),GB=gl.createFramebuffer();
// each land: water colour, light on the water, air, where its light stands, sparks (strength, rising), and the boat's way through the painting
const L=[
 {w:[.20,.34,.52],g:[.62,.76,1.],a:[.018,.036,.090],l:[.512,.312],s:[.55,.25],b:[[.585,.783,.10],[.47,.80,.14],[.42,.822,.2],[.47,.85,.27],[.60,.883,.38],[.72,.915,.5]]},
 {w:[.16,.42,.34],g:[1.,.88,.50],a:[.022,.040,.018],l:[.5,.64],s:[.55,.6],b:[[.50,.715,.14],[.49,.76,.24],[.5,.81,.38],[.5,.86,.55]]},
 {w:[.33,.21,.23],g:[1.,.66,.36],a:[.090,.020,.014],l:[.55,.30],s:[.9,1.6],b:[[.74,.745,.18],[.67,.80,.32],[.59,.86,.5],[.56,.93,.72]]},
 {w:[.15,.30,.46],g:[1.,.74,.46],a:[.022,.054,.095],l:[.62,.58],s:[.3,.3],b:[[.585,.69,.13],[.52,.735,.24],[.42,.80,.43],[.44,.92,.75]]},
 {w:[.50,.38,.15],g:[1.,.84,.42],a:[.110,.078,.030],l:[.4,.45],s:[.5,.4],b:[[.555,.597,.10],[.48,.64,.18],[.45,.70,.30],[.42,.80,.5],[.42,.92,.75]]},
 {w:[.34,.26,.44],g:[1.,.76,.50],a:[.056,.032,.078],l:[.505,.53],s:[.25,.2],b:[[.115,.802,.44],[.22,.806,.45],[.34,.812,.47],[.46,.822,.50],[.53,.84,.54]]}];
const TX={},load=(n,rep,soft)=>TX[n]||(TX[n]={ok:0,o:0},(async()=>{const i=new Image;i.src='art/'+n+'.webp?v=5';await i.decode();let m=i;try{m=await createImageBitmap(i,{premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch(e){}while(quick&&!soft)await new Promise(r=>setTimeout(r,60));if(lost)return;const x=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);m.close&&m.close();const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,rep?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(rep)gl.generateMipmap(gl.TEXTURE_2D);TX[n].x=x;TX[n].ok=1})().catch(()=>{delete TX[n]}),TX[n]);
const bind=(u,x)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x||null)};
const FT=gl.createTexture();let Wd=0,Ht=0,K=1,path=[],lands=[],hides=[],lost=false,quick=false,stale=true;
const ship=window.makeShip&&makeShip();if(!ship)return;const boat=document.createElement('div');boat.append(ship.c);boat.id='boat';boat.setAttribute('aria-hidden','true');
way.prepend(cv);cv.after(boat);
// lay the river through the page: past the first book on its bank, then out through the fork and together again
const picked=[];let lamps=[],braidP=[];
const lay=()=>{const o=way.getBoundingClientRect();Wd=way.clientWidth;Ht=way.offsetHeight;if(!Wd)return;const ph=Wd<700;K=ph?.62:1;const R=ph?27:46,RF=ph?14:24,ZF=ph?.62:.7,box=e=>{let l=0,t=0,x=e;while(x&&x!==way){l+=x.offsetLeft;t+=x.offsetTop;x=x.offsetParent}return{l,x:l+e.offsetWidth/2,t,b:t+e.offsetHeight,w:e.offsetWidth}};
 const pts=[],braids=[];let x=Wd/2,y=-10,r=R,z=1;const P=(x,y,r,s,a)=>pts.push([x,y,r,s,a]);P(x,y,r,1,1);
 const bend=(x0,y0,x1,y1,f)=>{const m=(y0+y1)/2;for(let i=1;i<=40;i++){const u=i/40,v=1-u;f(v*v*(v+3*u)*x0+u*u*(u+3*v)*x1,v*v*v*y0+3*v*u*m+u*u*u*y1,u)}};
 const go=(nx,t,b,nr=R,nz=1)=>{if(t<=y+2)t=y+2;const r0=r,z0=z;bend(x,y,nx,t,(a,c,u)=>P(a,c,r0+(nr-r0)*u,z0+(nz-z0)*u,1));x=nx;y=t;r=nr;z=nz;if(b>t+1){const n=Math.ceil((b-t)/8);for(let i=1;i<=n;i++)P(x,t+(b-t)*i/n,r,z,1);y=b}};
 lands=[];hides=[];let fk=0;
 for(const e of $$('.plate.name,.verse,.base,.joy,.fork,.far,#deepwrap')){const c=box(e);
  if(e.classList.contains('name')){const q=box($$('.scn',e.parentNode)[0]),i=lands.length,S=q.w,D=L[i];hides.push([Math.max(y+4,c.t-120),q.t+D.b[0][1]*S]);go(Wd/2,Math.max(y+60,c.t-40),0);
   for(const p of pts){const z=(y-p[1])/130;if(z<1)p[4]=Math.min(p[4],Math.max(0,z))}
   P(q.l+D.b[0][0]*S,Math.max(y+2,q.t+D.b[0][1]*S-40),0,.26+.74*D.b[0][2],0);for(const[bx,by,s]of D.b)P(q.l+bx*S,q.t+by*S,0,.26+.74*s,1);
   const l=D.b[D.b.length-1];x=Math.max(R,Math.min(Wd-R,q.l+l[0]*S));y=q.t+l[1]*S;lands.push({t:c.t,x:q.l,y:q.t,s:S,e:q.b});
   const s0=.26+.74*l[2],y0=y,n=16,m0=[1.05,1.7,1.5,2.2,2.0,1.5][i];for(let j=1;j<=n;j++){y=y0+j*8;const v=1-j/n;P(x,y,R*(1+(m0-1)*v*v),s0+(1-s0)*j/n,1)}r=R;z=1;continue}
  if(e.id==='deepwrap'){hides.push([c.t-(ph?50:80),c.b]);go(Wd/2,c.t-130,0);const y1=y;for(let i=1;i<=30;i++){const u=i/30;P(x,y1+(c.t+30-y1)*u,R+Wd*.75*Math.pow(u,2.2),1,1)}y=c.b;r=R;P(x,c.b-2,0,1,0);P(x,c.b,1,1,0);continue}
  if(e.classList.contains('fork')){const j0=Math.max(0,picked[fk]??-1),ch=$$('.ch',e).map(k=>{const b=box(k),l=k.lastElementChild;return[b.l+(ph?15:28),box(l).b]}),t=c.t-14,sy=c.t-(ph?96:120),any=(picked[fk]??-1)>=0;go(Wd/2,sy,0,R,1);const x0=x,y0=y,end=c.b+(ph?90:120);
   ch.forEach(([cx,cb],j)=>{if(j===j0)return;const a=any?.42:1,g=[];g.push([x0,y0,R*.8,1,a]);bend(x0,y0,cx,t,(p,q,u)=>g.push([p,q,R*.8+(RF-R*.8)*Math.min(1,u*2),1,a]));g.push([cx,c.b,RF,1,a]);bend(cx,c.b,Wd/2,end,(p,q,u)=>g.push([p,q,RF+(R*.8-RF)*Math.max(0,u*2-1),1,a]));braids.push(g)});
   go(ch[j0][0],t,c.b,RF,ZF);go(Wd/2,end,0,R,1);e.fy=[sy,end];fk++;continue}
  const right=!!e.closest('.right');go(right?(ph?Wd-34:c.b&&c.l+c.w+66):(ph?34:c.l-66),c.t-20,c.b+10)}
 go(Wd/2,Ht+60,0);
 hides=hides.reduce((a,h)=>{const l=a[a.length-1];if(l&&h[0]<l[1]+50)l[1]=Math.max(l[1],h[1]);else a.push(h);return a},[]);
 {let S=0;pts.forEach((p,i)=>{if(i)S+=Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1]);p[5]=S})}path=pts;braidP=braids;stale=true;
 // a small map of the distance to the bank and the way the water runs
 const c=Math.max(ph?5:8,Ht/4000),gw=Math.ceil(Wd/c),gh=Math.ceil(Ht/c),D=new Float32Array(gw*gh).fill(999),T=new Uint8Array(gw*gh*4);for(let i=0;i<gw*gh;i++){T[i*4]=255;T[i*4+1]=128;T[i*4+2]=255}
 const dot=(px,py,r,tx,ty,a)=>{if(r<=0)return;const q=r+66,x0=Math.max(0,Math.floor((px-q)/c)),x1=Math.min(gw-1,Math.ceil((px+q)/c)),y0=Math.max(0,Math.floor((py-q)/c)),y1=Math.min(gh-1,Math.ceil((py+q)/c));for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const s=Math.hypot((i+.5)*c-px,(j+.5)*c-py)-r,n=j*gw+i;if(s<D[n]){D[n]=s;const m=n*4;T[m]=Math.max(0,Math.min(255,(s/128+.5)*255));T[m+1]=tx*127+128;T[m+2]=ty*127+128;T[m+3]=a*255}}};
 for(const Q of[...braids,pts])for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i];if(a[2]<=0||b[2]<=0)continue;const n=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!n)continue;const m=Math.max(1,Math.round(n/7));for(let j=0;j<m;j++){const u=j/m;dot(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,(b[0]-a[0])/n,(b[1]-a[1])/n,a[4]+(b[4]-a[4])*u)}}
 gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,FT);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gw,gh,0,gl.RGBA,gl.UNSIGNED_BYTE,T);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);size()};
let vh=0,chh=0,q=window.easy||1,org=-1;const touch=matchMedia('(pointer:coarse)').matches,dpr=Math.min(devicePixelRatio||1,touch?1.65:1.6);
// the tallest view seen so far, so a sliding address bar changes nothing
const size=()=>{vh=Math.max(vh,innerHeight);const h=Math.min(Ht,Math.round(vh*1.7)),pw=Math.round(Wd*dpr*q),phh=Math.round(h*dpr*q);if(cv.width!==pw||cv.height!==phh||chh!==h){chh=h;cv.width=pw;cv.height=phh;cv.style.height=h+'px';org=-1;stale=true;
 gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,GT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,pw,phh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.bindFramebuffer(gl.FRAMEBUFFER,GB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,GT,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}};
// read the course by height on the page (1) or by distance sailed (5)
const at=(y,c)=>{let a=0,b=path.length-1;if(b<1)return[0,0,0,1,0,0];while(a<b-1){const m=(a+b)>>1;path[m][c]<=y?a=m:b=m}const p=path[a],n=path[b],u=Math.max(0,Math.min(1,(y-p[c])/((n[c]-p[c])||1)));return p.map((v,i)=>v+(n[i]-v)*u)};
let bx=0,by=0,ba=0,bs=1,go=-1,gv=0,hd=null,hv=0,tan=0,back=0,way2=1,gx=0,gy=0,TB=[],seams=[],gaps=[],tbV=0,mx=0,sx=0,sy=0,last=0,lastV=0,drawn=0,t0=0,slow=16,cnt=0,seen=false,run=false,was=-1;
addEventListener('pointermove',e=>{if(e.pointerType!=='touch')mx=e.clientX/innerWidth*2-1},{passive:true});
let bk=[];const BH=()=>Wd<700?122:184;
// The course. River that is out of sight takes up no distance, and reading speed is spread evenly over the bends so nothing whips sideways.
const uOf=y=>{const S=at(Math.max(0,Math.min(Ht,y)),1)[5];let u=S;for(const g of gaps){if(S>=g[1])u-=g[1]-g[0];else{if(S>g[0])u-=S-g[0];break}}return u},sOf=u=>{let S=u;for(const g of gaps){if(S>=g[0])S+=g[1]-g[0];else break}return S},
goal=f=>{const x=Math.max(0,Math.min(TB.length-1.001,f/8)),i=Math.floor(x);return TB[i]+(TB[i+1]-TB[i])*(x-i)};
const chart=()=>{tbV=vh;gaps=hides.map(h=>[at(h[0],1)[5],at(h[1],1)[5]]);seams=[];{let g=0;for(const q of gaps){seams.push(q[0]-g);g+=q[1]-q[0]}}
 const end=uOf(Ht-(Wd<700?64:100)),n=Math.ceil(Ht/8)+2;let T=new Float64Array(n);for(let i=0;i<n;i++)T[i]=Math.min(end,uOf(i*8));
 hides.forEach((h,j)=>{let l=h[0]+vh*.34,a=h[1]-vh*.30;if(l>a){l=a=(l+a)/2}const s=seams[j],f0=Math.max(0,h[0]-vh*.16),f1=Math.max(a+vh*.40,h[1]+vh*.16),i0=Math.round(f0/8),i1=Math.min(n-1,Math.round(f1/8)),u0=T[i0],u1=T[i1];for(let i=i0;i<=i1;i++){const f=i*8;T[i]=f<l?u0+(s-u0)*(f-f0)/Math.max(1,l-f0):f<a?s:s+(u1-s)*(f-a)/Math.max(1,f1-a)}});
 const w=Math.max(4,Math.round(vh*.13/8));for(let k=0;k<2;k++){const C=new Float64Array(n+1);for(let i=0;i<n;i++)C[i+1]=C[i]+T[i];const O=new Float64Array(n);for(let i=0;i<n;i++){const a=Math.max(0,i-w),b=Math.min(n,i+w+1);O[i]=(C[b]-C[a])/(b-a)}T=O}TB=T};
let pil=0,spin=0,ph0=0,pv0=0,nS=0;const frame=n=>{if(!seen||document.hidden||lost){run=false;return}requestAnimationFrame(frame);if(!path.length||!Wd)return;if(!t0)t0=n;const raw=last?n-last:16,dt=Math.min(raw,64);last=n;const t=still.matches?20:(n-t0)/1000+20;
 // a slower device gets a slightly softer picture rather than a jerky one
 if(raw<200&&t>21&&q>.55){slow=slow*.93+raw*.07;if(++cnt>24&&slow>22){q=window.easy=Math.max(.55,q*.82);slow=16;cnt=0;size()}}
 const view=-way.getBoundingClientRect().top,ph=Wd<700,sv=Math.abs(view-lastV)/raw;lastV=view;quick=sv>.25;
 // One course for the whole page. The boat eases along it, forward or back, and only thins out where the river itself runs out of sight.
 if(!TB.length||tbV!==vh)chart();
 const f=view+vh*.60,G=goal(f);if(go<0||still.matches){go=G;gv=0;hd=null}
 {const far=Math.abs(G-go)/(vh*.40),near=seams.some(q=>Math.abs(go-q)<(ph?60:92)),cap=near?(ph?190:290):(ph?250:370)*(1+Math.min(9,far*far)),w=2.6,ac=w*w*(G-go)-2*w*gv;gv+=ac*dt/1000;const vm=Math.max(-cap,Math.min(cap,gv));gv=vm+(gv-vm)*Math.exp(-dt/110);
  // far behind a long flick, it is carried with the page along the same easy course
  if(!near||far>1.1){const a=goal(f-vh*.36),b=goal(f+vh*.24),q=go<a?a:go>b?b:go;gv+=(q-go)*dt/1000*95}
  const g1=go+gv*dt/1000;go=g1;if(Math.abs(G-go)>vh*3){go=G;gv=0;ba=0}}
 let p=at(sOf(go),5);const sm=seams.reduce((m,q)=>Math.min(m,Math.abs(go-q)),1e9),fz=ph?46:74,fa=Math.max(0,Math.min(1,sm/fz));
 ba=Math.min(fa*fa*(3-2*fa),ba+dt/420);const dk=Math.exp(-dt/420);gx*=dk;gy*=dk;bx=p[0]+gx;by=p[1]+gy;bs+=(p[3]-bs)*(ba<.05?1:1-Math.exp(-dt/200));
 // it turns to face the way it is really going, and only comes about when it has been going back for a while
 const span=(ph?34:56)*Math.max(.5,bs),a0=at(sOf(go-span*.5),5),a1=at(sOf(go+span),5),cutA=seams.some(q=>q>go-span*.5&&q<go),cutB=seams.some(q=>q>go&&q<go+span),e0=cutA?p:a0,e1=cutB?p:a1,dx=e1[0]-e0[0],dy=e1[1]-e0[1];
 back=Math.max(-1,Math.min(1,back+(gv<-26?dt/900:gv>14?-dt/420:-dt/2200)));if(back>=1)way2=-1;else if(back<=-1)way2=1;
 if(Math.hypot(dx,dy)>2)tan=Math.atan2(dx,Math.max(0,dy)*1.55+.01);let want0=tan+(way2<0?Math.PI:0);
 if(hd===null||ba<.03&&Math.abs(gv)>1){hd=want0;hv=0}let er=want0-hd;er-=Math.round(er/6.28318)*6.28318;hv+=(6.2*er-4.9*hv)*dt/1000;hv=Math.max(-1.9,Math.min(1.9,hv));hd+=hv*dt/1000;
 const sc=(ph?.66:1)*bs,fwd=Math.cos(hd-tan),calm0=still.matches?0:1;
 boat.style.opacity=ba.toFixed(3);boat.style.transform=`translate3d(${bx.toFixed(2)}px,${(by+calm0*Math.sin(t*1.1)*1.1*bs).toFixed(2)}px,0) scale(${bs.toFixed(4)})`;
 // a flame in the wind: quick shivers, slow breaths and now and then a dip
 const fl=still.matches?1:Math.max(.42,Math.min(1.25,.95+.11*Math.sin(t*11.3+Math.sin(t*3.7)*2)+.09*Math.sin(t*17.9+1.3)+.10*Math.sin(t*2.3)-.42*Math.pow(Math.max(0,Math.sin(t*1.17)*Math.sin(t*.71+1)),6)));
 if(ba>.004)ship.draw(hd,calm0*(Math.sin(t*.8)*.020+Math.sin(t*1.3)*.010),calm0*(Math.sin(t*.9)*.030+Math.sin(t*.6)*.018)-hv*.055,t,fl);
 for(const l of lamps)if(!l.lit&&go>l.u-8){l.lit=true;l.e.classList.add('lit')}
 let lit=0;while(lit<bk.length&&bk[lit][1]<view+vh*.62)lit++;if(lit!==was){was=lit;bk.forEach((e,i)=>e[0].classList.toggle('lit',i<lit))}
 // the canvas rides with the page and is only set down again when the view nears its edge
 const slack=(chh-vh)/2,want=Math.round(Math.max(0,Math.min(Ht-chh,view-slack))),move=org<0||Math.abs(want-org)>slack*.45;
 if(!move&&!stale&&n-drawn<30)return;drawn=n;
 let i=0,bd=1e9;lands.forEach((l,j)=>{const c=Math.abs((l.y+l.s*.4)-(view+vh/2));if(c<bd){bd=c;i=j}});const l=lands[i],D=L[i],E=L[Math.max(0,i-1)];if(!l)return;
 const N=load('noise',1,1),Wt=load('water',1,1),A=load('g'+Math.max(1,i),1,1),B=load('g'+(i+1),1,1);if(!(N.ok&&Wt.ok&&A.ok&&B.ok))return;if(lands[i+1])load('g'+(i+2),1);
 const hot=Math.abs(l.y+l.s/2-(view+vh/2))<vh+l.s*.5,a=load('s'+(i+1),0,hot),b=load('s'+(i+1)+'_m',0,hot);if(lands[i+1]&&a.ok){load('s'+(i+2));load('s'+(i+2)+'_m')}
 let pic=0;if(a.ok&&b.ok&&Math.abs(l.y+l.s/2-(view+vh/2))<chh+l.s*.5){a.o=Math.min(1,a.o+dt/250);pic=a.o}
 // paintings far behind or ahead give their memory back
 for(let j=1;j<=6;j++)if(Math.abs(j-1-i)>1)for(const k of['s'+j,'s'+j+'_m'])if(TX[k]&&TX[k].ok){gl.deleteTexture(TX[k].x);delete TX[k]}
 const dtS=Math.min(80,n-nS)||16;nS=n;spin+=Math.max(-1.6,Math.min(1.6,(view-pv0)/Math.max(8,dtS)))*dtS*.0011;pv0=view;spin*=Math.exp(-dtS/1100);ph0+=spin*dtS*.0011;const e=Math.min(1,dt/420);sx+=(mx*.8+Math.sin(t*.16)*.5-sx)*e;sy+=(Math.max(-1.4,Math.min(1.4,((view+vh/2)-(l.y+l.s/2))/vh*1.5))-sy)*Math.min(1,dt/160);
 if(move){org=want;cv.style.transform=`translate3d(0,${org}px,0)`;stale=true}if(frame.i!==i){frame.i=i;stale=true}
 const put=U=>{gl.useProgram(U.pr);gl.uniform2f(U.res,Wd,chh);gl.uniform2f(U.page,Wd,Ht);gl.uniform1f(U.org,org);gl.uniform4f(U.im,l.x,l.y,l.s,l.s);gl.uniform3fv(U.ga,E.g);gl.uniform3fv(U.gb,D.g);gl.uniform1f(U.k,K);gl.uniform3f(U.sp,l.y-l.t,D.s[0],l.s<Wd*.98?1:0)};
 gl.viewport(0,0,cv.width,cv.height);bind(0,FT);bind(5,N.x);
 if(stale){stale=false;bind(7,null);bind(1,A.x);bind(2,B.x);put(UL);gl.uniform3fv(UL.air,D.a);gl.uniform1f(UL.gs,ph?560:820);gl.bindFramebuffer(gl.FRAMEBUFFER,GB);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 put(UW);const U=UW;bind(3,a.x);bind(4,b.x);bind(6,Wt.x);bind(7,GT);let dawn=0;if(i===5){const k=load('s6_l',0,hot),u=(view+vh*.92-(l.y+l.s*.52))/(vh*.42),v=Math.max(0,Math.min(1,u));if(k.ok){dawn=v*v*(3-2*v);bind(1,k.x)}}gl.uniform1f(U.lg,dawn);let vis=0;if(i===0){const k=load('s1_v',0,hot);if(k.ok){vis=1;bind(1,k.x)}}if(i===2){vis=2;const g0=Math.max(0,Math.min(1,(view+vh*.93-(l.y+l.s*.40))/(vh*.50))),tg=g0*g0*(3-2*g0);pil+=(tg-pil)*(1-Math.exp(-dtS/420))}gl.uniform1f(U.pl,pil);gl.uniform1f(U.vi,vis);gl.uniform1f(U.ph,i===0?0:ph0);gl.uniform1f(U.sv,sy);gl.uniform1f(U.sx2,sx*.020);gl.uniform2f(U.ptr,i===5?0:sx*.022,i===5?0:sy*.055);gl.uniform3fv(U.ta,E.w);gl.uniform3fv(U.tb,D.w);gl.uniform1f(U.wk,fwd);gl.uniform1f(U.flm,fl);gl.uniform3f(U.boat,bx,by-6*sc,ba);gl.uniform1f(U.up,D.s[1]);gl.uniform2fv(U.lt,D.l);gl.uniform1f(U.t,t);gl.uniform1f(U.has,pic);gl.uniform1f(U.sc,Math.max(.12,sc));
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!way.classList.contains('live'))way.classList.add('live')};
window.takeFork=(i,j)=>{const ox=bx,oy=by;picked[i]=j;lay();chart();setLamps();go=uOf(oy);gv=0;const p=at(sOf(go),5);gx=still.matches?0:ox-p[0];gy=still.matches?0:oy-p[1]};
// Lamps on the bank. Each one is lit as the boat goes by and then stays lit.
const setLamps=()=>{const was=lamps.map(l=>l.lit);lamps.forEach(l=>l.e.remove());lamps=[];const ph=Wd<700,box=way.getBoundingClientRect().top,blocks=$$('.verse,.base,.joy,.fork,.far,.name').map(e=>{const r=e.getBoundingClientRect();return[r.top-box,r.bottom-box]}),half=ph?31:45,clear=(x,y)=>{let m=1e9;for(const P of[path,...braidP])for(let k=0;k<P.length;k++){const q=P[k];if(Math.abs(q[1]-y)>170)continue;const dy=(q[1]-y)*1.25;m=Math.min(m,Math.hypot(q[0]-x,dy)-q[2]*1.12)}return m},add=(y0,d)=>{let best=null;for(const dy of[0,30,-30,60,-60,90,-90]){const y=y0+dy;if(y<10||hides.some(h=>y>h[0]-30&&y<h[1]+40)||blocks.some(b=>y>b[0]-6&&y-(ph?46:66)<b[1]+6))continue;const p=at(y,1);for(const e of[d,-d])for(let o=p[2]*1.12+half;o<p[2]+half+(ph?90:150);o+=6){const x=p[0]+e*o;if(x<half+4||x>Wd-half-4)break;if(clear(x,y)>=half+(ph?1:6)){const c=Math.abs(dy)*.5+(e===d?0:14)+o;if(!best||c<best[0])best=[c,x,y,e];break}}}if(!best)return;const[,x,y,e]=best,i=document.createElement('i');i.className='lamp';i.style.cssText=`left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--k:${(-lamps.length*1.37%3).toFixed(2)}s;--f:${x>at(y,1)[0]?-1:1}`;i.innerHTML='<img src="art/lamp0.webp" alt=""><b><img src="art/lamp1.webp" alt=""><u></u></b>';way.append(i);const lit=!!was[lamps.length];if(lit)i.classList.add('lit');lamps.push({e:i,u:uOf(y),lit})};
 lands.forEach((l,i)=>{const D=L[i],m=l.y+D.b[D.b.length-1][1]*l.s,sec=$$('.land')[i],q=s=>{const e=sec.querySelector(s);return e?e.getBoundingClientRect():0},v=q('.verse'),b=q('.base'),f=q('.fork'),z=sec.getBoundingClientRect().bottom-box,dir=sec.classList.contains('right')?-1:1;add(m+(ph?118:150),dir);if(v&&b)add((v.bottom+b.top)/2-box,dir);if(f)add(f.top-box-(ph?118:150),dir);add(z-(ph?70:60),-dir)})};
const wake=()=>{if(seen&&!run&&!document.hidden&&!lost){run=true;last=0;requestAnimationFrame(frame)}};
// lay it again only when the page itself has changed shape
let tm=0,kw=0,kh=0;const re=()=>{if(way.clientWidth===kw&&way.offsetHeight===kh)return;clearTimeout(tm);tm=setTimeout(()=>{if(way.clientWidth!==kw){vh=0;go=-1}kw=way.clientWidth;kh=way.offsetHeight;const y=by;lay();chart();setLamps();if(go>=0)go=uOf(y);ship.size(BH()*1.6);const o=way.getBoundingClientRect().top;bk=$$('.base,.joy').map(e=>[e,e.getBoundingClientRect().top-o]);was=-1},kw?90:0)};
new ResizeObserver(re).observe(way);re();
new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()},{rootMargin:'200px 0px'}).observe(way);document.addEventListener('visibilitychange',wake);
cv.addEventListener('webglcontextlost',()=>{lost=true;way.classList.remove('live');cv.remove();boat.remove()});
})();
