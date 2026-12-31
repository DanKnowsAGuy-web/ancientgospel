// Living paintings. Each picture's own brushwork is carried slowly along a map of where water and cloud move.
// If this cannot run, or motion is turned off, the still paintings remain.
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const V='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}';
const H=`precision highp float;varying vec2 v;uniform sampler2D P,D,M,N,Q;uniform vec4 fit,fit2;uniform vec2 off,lt;uniform float t,asp,dp,wide,win,ent,psh;uniform vec3 lamp[11];
vec3 nz(vec2 p){return texture2D(N,p).rgb;}
vec3 flow(vec2 u,vec2 d,float T,float amp){float a=fract(t/T),b=fract(t/T+.5);vec3 x=texture2D(P,u-d*amp*(a-.5)).rgb,y=texture2D(P,u-d*amp*(b-.5)+vec2(.0006,0.)).rgb;return mix(x,y,abs(a*2.-1.));}
vec2 deep(vec2 u0){vec2 u=u0;for(int i=0;i<9;i++){float k=1.-float(i)/8.;vec2 c=u0-off*(k-dp);float e=texture2D(D,c).r;if(e>=k-.04){u=u0-off*(min(e,k+.13)-dp);break;}u=c;}return u;}
float motes(vec2 u,float up){float g=0.;for(int i=0;i<2;i++){float f=float(i),s=3.5+f*1.9;vec2 p=vec2(u.x*asp,u.y)*s+vec2(f*7.3+sin(t*.07+f)*.12,up*t*(.030+.016*f)),id=floor(p),r=fract(sin(vec2(dot(id,vec2(12.99,78.23)),dot(id,vec2(39.35,11.14))))*43758.55),e=(fract(p)-.2-.6*r)/s;g+=step(.22,fract(r.x*7.1))*exp(-dot(e,e)*mix(330000.,120000.,r.y))*(.55+.45*sin(t*(.6+r.x)+r.y*6.));}return g;}
`;
const F={land:H+`uniform float city;void main(){vec2 u=deep(fit.xy+v*fit.zw);vec3 dd=texture2D(D,u).rgb;float d=dd.r,still=dd.g;vec3 m=texture2D(M,u).rgb;vec2 dir=m.rg*2.-1.;dir*=smoothstep(.03,.09,length(dir));float w=smoothstep(.06,.5,m.b),sky=smoothstep(.05,.0,d);vec2 ia=vec2(1./asp,1.);
 vec2 br=(nz(u*vec2(asp,1.)*1.6+vec2(t*.013,t*.005)).rg-.5)*.0030*smoothstep(.05,.35,d)*(1.-w)*(1.-city*.85)*smoothstep(lt.y+.05,lt.y+.2,u.y);
 vec2 rp=vec2(nz(vec2(u.x*asp*1.1,u.y*5.+t*.012)).g-.5+(nz(vec2(u.x*asp*2.6-t*.006,u.y*9.)).g-.5)*.6,0.)*.012*still;rp.y=(nz(vec2(u.x*asp*1.6+t*.006,u.y*6.)).r-.5)*.006*still;
 vec3 c=texture2D(P,u+br+rp).rgb;float gn=nz(vec2(u.x*asp*2.2+t*.008,u.y*11.-t*.010)).g;c*=1.+still*(gn-.5)*.38;
 vec3 cl=flow(u+(nz(u*.7+t*.003).rg-.5)*.005,dir*ia,30.,.046);c=mix(c,cl,sky*(1.-w));
 vec3 wa=mix(flow(u,dir*ia,7.5,.034),flow(u,dir*ia,5.2,.020),.4);float st=nz(vec2(u.x*asp*2.6,u.y*.45-t*.030)).b*.6+nz(vec2(u.x*asp*5.+.3,u.y*.9-t*.052)).b*.5;wa*=.92+.17*smoothstep(.35,.8,st);c=mix(c,wa,w);
 vec2 q=(u-lt)*vec2(asp,1.);float R=length(q),an=atan(q.y,q.x)/6.2832,ry=nz(vec2(an*2.+t*.002,t*.005)).g*.6+nz(vec2(an*3.-t*.003,.4)).g*.6;
 c+=vec3(1.,.74,.36)*exp(-R*3.6)*(.012+.030*sin(t*.45))*(.6+sky);c+=vec3(1.,.80,.46)*smoothstep(.55,.95,ry)*exp(-R*2.7)*smoothstep(.02,.16,R)*(.036*sky+.014);
 float sh=nz(u*vec2(.6,.45)+vec2(t*.004,t*.001)).r;c*=mix(1.,.95+.18*smoothstep(.3,.75,sh),smoothstep(.05,.3,d)*.8);
 vec2 mp=u*vec2(asp,1.);float n1=nz(mp*.62+vec2(t*.0042,.1)).r*.68+nz(mp*1.45-vec2(t*.006,-t*.002)).r*.40-.46,lo,md;
 if(city>.5){lo=exp(-pow((u.y-(wide>.5?.80:.86))/.05,2.))*.35;md=exp(-pow((u.y-(wide>.5?.58:.56))/.10,2.))*.55;}else{lo=(wide>.5?exp(-pow((u.y-.96)/.11,2.)):exp(-pow((u.y-.80)/.13,2.)))*.52;md=exp(-pow((u.y-(wide>.5?.62:.56))/.12,2.))*.14;}
 float fog=clamp(n1*3.4,0.,1.)*(lo+md*smoothstep(.02,.12,d));vec3 fc=city>.5?vec3(.96,.80,.60):mix(vec3(.50,.45,.44),vec3(.84,.69,.45),.45+.35*sh);c=mix(c,fc,clamp(fog,0.,.5));
 if(city<.5){float ty=wide>.5?.755:.690,by2=wide>.5?.855:.83,r1=nz(vec2(mp.x*1.15+t*.006,mp.y*1.5+t*.026)).r,r2=nz(vec2(mp.x*2.7-t*.010,mp.y*3.1+t*.052)).g,puff=smoothstep(.34,.72,r1*.62+r2*.38);
  float sp0=exp(-pow((u.y-ty)/(wide>.5?.050:.032),2.))*exp(-pow((u.x-(wide>.5?.511:.50))/(wide>.5?.13:.17),2.)),sp1=exp(-pow((u.y-by2)/(wide>.5?.075:.085),2.))*(wide>.5?1.:exp(-pow((u.x-.52)/.42,2.)));
  float ms=puff*(sp0*.80+sp1*.92)+sp1*.16;c=mix(c,mix(vec3(.62,.58,.52),vec3(.97,.88,.68),.35+.45*sh+.3*sp0),clamp(ms,0.,.80));}
 for(int i=0;i<11;i++){vec2 e=(u-lamp[i].xy)*vec2(asp,1.);float r2=dot(e,e),f=.86+.14*sin(t*2.1+float(i)*4.)*sin(t*1.3+float(i));c+=lamp[i].z*f*(vec3(1.,.86,.52)*exp(-r2*90000.)*.95+vec3(1.,.66,.28)*exp(-r2*5200.)*.26);}
 c+=vec3(1.,.78,.4)*motes(u,1.)*.38;gl_FragColor=vec4(c,1.);}`,
deep:H+`void main(){vec2 u0=fit.xy+v*fit.zw;vec2 a1=vec2(asp,1.);float k=win,cx=wide>.5?.5:.541;
 // it rises as you arrive, then the light presses it down
 float sk=psh*.27+k*.10,rise=(1.-ent)*.20;vec2 p=u0;p.y=(p.y-sk)/(1.-sk*.62)-rise;float pr=p.y;p.y=abs(p.y);
 float d0=texture2D(D,p).r,live=mix(.55,1.25,psh)*smoothstep(-.02,.16,p.y);
 vec2 sway=vec2(sin(t*.52+p.y*5.2)*.017+sin(t*.83+p.y*11.+p.x*4.)*.0055,sin(t*.44+p.x*6.5)*.010+sin(t*.97+p.x*13.)*.0035)*live*mix(.55,1.,d0);sway.x*=1.-.75*smoothstep(.10,.0,abs(p.x-cx))*smoothstep(.42,.30,p.y);
 vec2 u=p+sway+(nz(p*a1*.9-vec2(t*.010,t*.006)).rg-.5)*.012-off*(d0-dp);float d=texture2D(D,u).r;vec3 b=texture2D(P,u).rgb;float lu=dot(b,vec3(.3,.59,.11));
 b*=mix(.86,1.42,smoothstep(.10,.55,d));float run=pow(.5+.5*sin(u.y*11.+u.x*5.-t*.95),5.);b+=vec3(1.,.80,.42)*run*smoothstep(.10,.34,lu)*smoothstep(.10,.5,d)*.30;
 float mk=nz(u*a1*.45+vec2(t*.010,-t*.005)).r*.65+nz(u*a1*1.1-vec2(t*.012,t*.004)).r*.4;b=mix(b,vec3(.030,.085,.075),smoothstep(.45,.85,mk)*.20);
 float bx=(u0.x-cx)/mix(.045,.17,psh);b+=vec3(1.,.86,.48)*exp(-bx*bx)*smoothstep(1.,.05,u0.y)*(.05+.03*sin(t*.8)+psh*.24)*ent;b*=mix(.10,1.,ent)*smoothstep(-.05,.05,pr);
 vec2 g=fit2.xy+v*fit2.zw;vec2 cw=(nz(g*a1*.8+vec2(t*.006,t*.004)).rg-.5)*.010;vec3 c=texture2D(Q,g+cw).rgb;vec2 q=(v-vec2(.5,-.12))*vec2(asp,1.);float an=atan(q.x,q.y);float ry=nz(vec2(an*.55+t*.003,.2)).g*.6+nz(vec2(an*1.2-t*.004,.7)).g*.5;c*=.93+.17*smoothstep(.35,.80,ry);
 // clear water follows it down, and at the end it breaks apart from the heads to the coils
 float n=nz(v*a1*.42+.3).r*.55+nz(v*a1*1.2+vec2(0.,t*.004)).g*.45,fr=-.22+psh*.40+k*1.30,e=fr-v.y-(n-.5)*mix(.28,1.05,k);float x=smoothstep(-.10,mix(.22,.13,k),e)*smoothstep(.0,.12,psh);x=max(x,smoothstep(.17,.03,pr+(n-.5)*.14)*smoothstep(.0,.16,psh));
 vec3 o=mix(b,c,x);o+=vec3(1.,.82,.45)*smoothstep(.11,.0,abs(e-.01))*smoothstep(.02,.2,k)*(1.-k)*.26;o+=vec3(.85,.90,.62)*motes(v,1.)*.30;gl_FragColor=vec4(o,1.);}`};
// where the light stands in each painting, and the eleven lamps of the city
const C={eden:{tall:{a:.75,lt:[.5,.345],dp:.22,cy:1},wide:{a:1.7879,lt:[.511,.17],dp:.55,cy:0}},
 city:{tall:{a:.7484,lt:[.503,.25],dp:.25,cy:.4,l:[[0.262,0.622],[0.735,0.628],[0.36,0.64],[0.64,0.606],[0.3,0.585],[0.7,0.58],[0.415,0.595],[0.58,0.64],[0.44,0.655],[0.255,0.65],[0.755,0.655]]},wide:{a:1.7778,lt:[.503,.33],dp:.30,cy:.2,l:[[0.418,0.66],[0.592,0.655],[0.37,0.63],[0.64,0.628],[0.32,0.655],[0.69,0.65],[0.455,0.585],[0.56,0.59],[0.4,0.56],[0.61,0.56],[0.505,0.52]]}},
 deep:{tall:{a:.7678,lt:[.5,0],dp:.4,cy:.5,q:.75},wide:{a:1.8179,lt:[.5,0],dp:.4,cy:.5,q:16/9}}};
let mx=0,my=0,g0=null;addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;if(!g0)g0=[e.gamma,e.beta];g0[0]+=(e.gamma-g0[0])*.01;g0[1]+=(e.beta-g0[1])*.01;const c=x=>Math.max(-1,Math.min(1,x/16));mx=c(e.gamma-g0[0]);my=c(e.beta-g0[1])},{passive:true});
const load=n=>{const i=new Image;i.src='art/'+n+'.webp?v=6';return i.decode().then(()=>createImageBitmap(i,{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>i))};
const cover=(a,A,cy)=>{let w=1,h=1;if(a<A)w=a/A;else h=A/a;return[.5-w/2,(1-h)*cy,w,h]};
const begin=(host,kind)=>{const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return;
 const pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F[kind==='deep'?'deep':'land']]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const u={};for(const n of['P','D','M','N','Q','fit','fit2','off','lt','t','asp','dp','wide','win','ent','psh','lamp','city'])u[n]=gl.getUniformLocation(pr,n);['P','D','M','N','Q'].forEach((n,i)=>gl.uniform1i(u[n],i));
 const tex=(i,un,rep)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+un);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,rep?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(rep)gl.generateMipmap(gl.TEXTURE_2D);return x};
 const T={};let cur='',K,busy=false,w=0,h=0,dpr=Math.min(devicePixelRatio||1,matchMedia('(pointer:coarse)').matches?2.2:2),q=window.easy||1,on=false,run=false,lost=false,seen=false;
 const size=()=>{const r=host.getBoundingClientRect();if(!r.width)return;w=r.width;h=r.height;const a=Math.round(w*dpr*q),b=Math.round(h*dpr*q);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b}};
 const pick=()=>{const k=innerWidth>=innerHeight?'wide':'tall';if(k===cur||busy)return;busy=true;const fs=kind==='deep'?['deep_'+k,'deep_'+k+'_depth',null,null,'calm_'+k]:[kind+'_'+k,kind+'_'+k+'_depth',kind+'_'+k+'_flow'];
  Promise.all(fs.map(f=>f&&load(f))).then(a=>{a.forEach((i,n)=>{if(!i)return;if(T[n])gl.deleteTexture(T[n]);T[n]=tex(i,n)});cur=k;K=C[kind][k];busy=false;size()}).catch(()=>{busy=false})};
 host.append(cv);new ResizeObserver(()=>{size();pick()}).observe(host);
 let sx=0,sy=0,last=0,t0=0,slow=16,c=0,win=0,en=0,ps=0;const LP=new Float32Array(33);
 let lt=1e9,shown=0;const frame=n=>{if(!on){run=false;return}requestAnimationFrame(frame);if(!cur||!w)return;if(!t0)t0=n;const tp=(kind==='deep'?host.parentNode:host).getBoundingClientRect().top;if(tp===lt&&last&&n-last<30)return;const rest=tp===lt;lt=tp;const dt=last?Math.min(n-last,100):16;last=n;const t=(n-t0)/1000;
  if(t>1&&q>.55&&dt<100){slow=slow*.93+(rest?dt*.5:dt)*.07;if(++c>24&&slow>22){q=window.easy=Math.max(.55,q*.82);slow=16;c=0;size()}}
  const e=Math.min(1,dt/420);sx+=(mx*.9+Math.sin(t*.16)*.5-sx)*e;sy+=(my*.6+Math.sin(t*.21)*.3-sy)*e;
  const r=host.getBoundingClientRect(),y=kind==='eden'?Math.max(0,-r.top)/h:(innerHeight/2-(r.top+h/2))/h,p=Math.max(-1,Math.min(1,y)),z=kind==='eden'?(cur==='tall'?1.16:1.035)+.09*p+.05*Math.exp(-t/2.6):1.07+.04*p,f=cover(w/h,K.a,K.cy),px=K.lt[0],py=kind==='eden'?(cur==='wide'?0:K.lt[1]+.12):.5;
  if(kind==='deep'){const w0=host.parentNode.getBoundingClientRect(),H=innerHeight,c=(x,a,b)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},P=-w0.top/Math.max(1,w0.height-r.height),k=1-Math.exp(-dt/260);en+=(c(1-w0.top/H,.12,.95)-en)*(1-Math.exp(-dt/520));ps+=(c(P,.24,.66)-ps)*k;win+=(c(P,.66,.97)-win)*k;gl.uniform1f(u.ent,en);gl.uniform1f(u.psh,ps);host.style.setProperty('--win',Math.max(0,win*2-1).toFixed(3))}
  gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(u.fit,px+(f[0]-px)/z,py+(f[1]-py)/z-(kind==='eden'?p*f[3]*.12:p*.02),f[2]/z,f[3]/z);if(K.q)gl.uniform4f(u.fit2,...cover(w/h,K.q,.6));
  gl.uniform2f(u.off,-sx*.016/K.a*.9,-sy*.009-p*(kind==='eden'?.11:.075));gl.uniform2f(u.lt,...K.lt);gl.uniform1f(u.t,t+40);gl.uniform1f(u.asp,K.a);gl.uniform1f(u.dp,K.dp);gl.uniform1f(u.wide,cur==='wide'?1:0);gl.uniform1f(u.win,win);gl.uniform1f(u.city,kind==='city'?1:0);
  if(K.l){const m=window.lampsLit||0;K.l.forEach((l,i)=>{LP[i*3]=l[0];LP[i*3+1]=l[1];LP[i*3+2]+=((i<m?1:0)-LP[i*3+2])*Math.min(1,dt/700)})}gl.uniform3fv(u.lamp,LP);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!shown){shown=1;cv.classList.add('on')}};
 const go=()=>{on=seen&&!document.hidden&&!lost;if(on&&!run){run=true;last=0;requestAnimationFrame(frame)}};
 load('noise').then(i=>{tex(i,3,true);pick();new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(host);document.addEventListener('visibilitychange',go)});
 cv.addEventListener('webglcontextlost',()=>{lost=true;on=false;cv.remove()})};
// the first painting starts at once, the later ones while the reader is still, so nothing is set up in the middle of a scroll
let sc=0;addEventListener('scroll',()=>{sc=performance.now()},{passive:true});
const all=[...document.querySelectorAll('[data-live]')],start=e=>{if(e.begun)return;e.begun=1;try{begin(e,e.dataset.live)}catch(r){console.warn(r)}};
all.forEach((e,i)=>{if(!i)return start(e);const io=new IntersectionObserver(x=>{if(x[0].isIntersecting){io.disconnect();start(e)}},{rootMargin:'700px 0px'});io.observe(e);const calm=()=>{if(e.begun)return;if(performance.now()-sc<500)return setTimeout(calm,400);start(e)};setTimeout(calm,1800+i*1200)});
})();
