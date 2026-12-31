// Two fishermen on the lake. One stands and casts a round net, it opens in the air, settles, sinks and is hauled in again.
(()=>{const c=document.querySelector('.nets canvas');if(!c)return;const g=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const X0=.46,Y0=.64,WW=.40,HH=.22,T=11.5;let S=0,on=false,run=false,t0=0,last=0;
const size=()=>{const r=c.getBoundingClientRect();if(!r.width)return;const d=Math.min(devicePixelRatio||1,2);S=r.width/WW*d;c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)};
const st=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const line=(w,col,...p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.lineWidth=w;g.strokeStyle=col;g.stroke()};
const net=(x,y,r,flat,lift,a,sp)=>{if(r<.002||a<=.01)return;const N=18,p=[];for(let i=0;i<N;i++){const b=i/N*6.2832+sp,w=1+.05*Math.sin(b*5+sp*3);p.push([x+Math.cos(b)*r*w,y+Math.sin(b)*r*flat*w])}const ap=[x+lift*.25,y-lift];g.globalAlpha=a;
 for(let i=0;i<N;i++)line(.0006,'#d9c19a',ap,p[i]);for(const k of[.35,.6,.82,1]){g.beginPath();p.forEach((q,i)=>{const u=[mix(ap[0],q[0],k),mix(ap[1],q[1],k)];i?g.lineTo(u[0],u[1]):g.moveTo(u[0],u[1])});g.closePath();g.lineWidth=k===1?.0013:.0006;g.strokeStyle=k===1?'#f0d9ae':'#d9c19a';g.stroke()}
 g.fillStyle='#3a2a1c';for(const q of p){g.beginPath();g.arc(q[0],q[1],.0011,0,7);g.fill()}g.globalAlpha=1};
const ring=(x,y,r,a)=>{if(a<=.01)return;g.beginPath();g.ellipse(x,y,r,r*.30,0,0,7);g.lineWidth=.0011;g.strokeStyle=`rgba(255,214,160,${a})`;g.stroke()};
const draw=s=>{const t=s%T,bob=Math.sin(s*.9)*.0011,rk=Math.sin(s*.7+.4)*.012-(st(1.9,2.5,t)-st(2.5,3.6,t))*.030;g.setTransform(S,0,0,S,-X0*S,-Y0*S);g.clearRect(X0,Y0,WW,HH);g.lineCap=g.lineJoin='round';
 const bx=.735,by=.752+bob,tx=.585,ty=.792;
 // the boat's shadow on the water
 g.save();g.translate(bx,by+.008);const sh=g.createRadialGradient(0,0,.004,0,0,.075);sh.addColorStop(0,'rgba(8,16,30,.62)');sh.addColorStop(1,'rgba(8,16,30,0)');g.scale(1,.24);g.fillStyle=sh;g.beginPath();g.arc(0,0,.078,0,7);g.fill();g.restore();
 for(let i=0;i<4;i++){const k=(s*.16+i*.25)%1;ring(bx+.002,by+.007,.058+k*.030,(1-k)*.13)}
 const thr=st(1.9,2.45,t),back=st(.9,1.9,t)*(1-thr),haul=st(5.2,5.8,t)*(1-st(9.6,10.4,t));
 g.save();g.translate(bx,by);g.rotate(rk);
 // the helper at the oar
 const fig=(x,h,robe,lit,lean,dir)=>{g.save();g.translate(x,0);g.rotate(lean);g.fillStyle=robe;g.beginPath();g.moveTo(-h*.17,-.004);g.quadraticCurveTo(-h*.20,-h*.52,-h*.10,-h*.76);g.quadraticCurveTo(0,-h*.84,h*.10,-h*.76);g.quadraticCurveTo(h*.20,-h*.5,h*.17,-.004);g.fill();g.strokeStyle=lit;g.lineWidth=h*.045;g.beginPath();g.moveTo(h*.165*dir,-.006);g.quadraticCurveTo(h*.19*dir,-h*.5,h*.10*dir,-h*.75);g.stroke();g.fillStyle='#4a2d1e';g.beginPath();g.ellipse(0,-h*.90,h*.075,h*.095,0,0,7);g.fill();g.fillStyle='#231712';g.beginPath();g.ellipse(-h*.012,-h*.935,h*.082,h*.07,0,0,7);g.fill();g.strokeStyle='#e0a066';g.lineWidth=h*.022;g.beginPath();g.arc(0,-h*.9,h*.085,-.9*dir+(dir<0?3.14:0),.7*dir+(dir<0?3.14:0),dir<0);g.stroke();g.restore()};
 const oar=Math.sin(s*.9)*.10;g.save();g.translate(.041,-.018);g.rotate(.62+oar);line(.0018,'#6d4a2d',[-.016,0],[.052,0]);g.fillStyle='#6d4a2d';g.beginPath();g.ellipse(.055,0,.008,.0024,0,0,7);g.fill();g.restore();
 fig(.034,.031,'#5c3f33','#c98a5a',-.06+oar*.2,1);line(.0036,'#5c3f33',[.031,-.021],[.040,-.017]);
 // the one who casts
 const lean=-.05+back*.16-thr*.20*(1-st(3.2,4.2,t))-haul*(.13+.06*Math.sin(s*3.1)),h=.047,x=-.030;fig(x,h,'#8b745f','#f0c08a',lean,1);
 const sx=x+Math.sin(-lean)*-h*.70,sy=-h*.70;let hx,hy;if(t<2.45){hx=mix(mix(-.008,.012,back),-.040,thr);hy=mix(mix(.018,.012,back),-.004,thr)}else if(t<4.4){const k=st(3.2,4.4,t);hx=mix(-.040,-.026,k);hy=mix(-.004,.010,k)}else{hx=-.026+haul*(.008+.008*Math.sin(s*3.1));hy=.010-haul*.003*Math.cos(s*3.1);if(t>10.4){const k=st(10.4,T,t);hx=mix(hx,-.008,k);hy=mix(hy,.018,k)}}
 const ha=[sx+hx,sy+hy];line(.0040,'#8b745f',[sx-.002,sy],[sx+hx*.5,sy+hy*.5+.003],ha);line(.0036,'#b0906f',[sx+.004,sy+.001],[sx+hx*.55+.003,sy+hy*.6+.005],[ha[0]+.004,ha[1]+.001]);g.fillStyle='#6b4530';g.beginPath();g.arc(ha[0],ha[1],.0021,0,7);g.fill();
 // the hull, clinker planks, warm light along the sunset side
 const hull=g.createLinearGradient(0,-.014,0,.012);hull.addColorStop(0,'#6b4427');hull.addColorStop(.5,'#3c2517');hull.addColorStop(1,'#1a110d');g.fillStyle=hull;g.beginPath();g.moveTo(-.066,-.019);g.quadraticCurveTo(-.050,-.008,0,-.0075);g.quadraticCurveTo(.050,-.008,.064,-.017);g.quadraticCurveTo(.060,.004,.036,.0105);g.lineTo(-.038,.0105);g.quadraticCurveTo(-.060,.004,-.066,-.019);g.fill();
 for(const k of[.25,.5,.75]){g.beginPath();g.moveTo(mix(-.064,-.046,k),mix(-.016,.009,k));g.quadraticCurveTo(0,mix(-.006,.012,k),mix(.062,.044,k),mix(-.014,.009,k));g.lineWidth=.0007;g.strokeStyle='rgba(12,7,5,.55)';g.stroke()}
 g.beginPath();g.moveTo(-.066,-.019);g.quadraticCurveTo(-.050,-.008,0,-.0075);g.quadraticCurveTo(.050,-.008,.064,-.017);g.lineWidth=.0020;g.strokeStyle='#c9874f';g.stroke();g.restore();
 // where the hands are in the open air
 const cs=Math.cos(rk),sn=Math.sin(rk),H=[bx+ha[0]*cs-ha[1]*sn,by+ha[0]*sn+ha[1]*cs];
 if(t<2.35||t>10.2){const a=t<2.35?1:st(10.2,10.9,t),w=.004+.002*Math.sin(s*2);g.globalAlpha=a;for(let i=-3;i<4;i++)line(.0008,'#d9c19a',H,[H[0]+i*.0017+back*.008,H[1]+.017+Math.abs(i)*-.001+w*.3]);line(.0014,'#f0d9ae',[H[0]-.0055+back*.008,H[1]+.016],[H[0]+back*.008,H[1]+.019],[H[0]+.0055+back*.008,H[1]+.016]);g.globalAlpha=1}
 const f=Math.max(0,Math.min(1,(t-2.35)/1.35));if(t>=2.35&&t<3.7){const nx=mix(H[0],tx,f),ny=mix(H[1],ty,f*f*.55+f*.45)-Math.sin(f*3.14)*.030;line(.0007,'rgba(217,193,154,.8)',H,[nx+.004,ny-.012*(1-f)]);net(nx,ny,.006+.052*st(0,.75,f),mix(.62,.30,f),.020*(1-f*.8),1,f*1.6)}
 if(t>=3.7&&t<9.8){const k=(t-3.7);net(tx,ty+k*.0012,.058-k*.004,.29,.004,Math.max(0,.95-k*.62),1.6);for(let i=0;i<3;i++){const u=k-i*.35;if(u>0)ring(tx,ty,.056+u*.020,Math.max(0,.55-u*.26))}
  const hv=st(5.6,9.6,t),px=mix(tx,H[0]-.004,hv),py=mix(ty+.002,by+.006,hv);line(.0008,`rgba(226,203,164,${.35+.45*haul})`,H,[mix(H[0],px,.5),mix(H[1],py,.5)+.007*(1-haul)],[px,py]);if(haul>.1){for(let i=0;i<2;i++){const u=(s*.8+i*.5)%1;ring(px,py,.004+u*.016,(1-u)*.40*haul)}}}
 if(t>=9.4&&t<10.6){const k=st(9.4,10.4,t);g.globalAlpha=1-st(10.2,10.6,t);for(let i=-3;i<4;i++)line(.0008,'#d9c19a',H,[H[0]-.004+i*.0016,mix(by+.006,H[1]+.017,k)]);g.globalAlpha=1}
};
const tick=n=>{if(!on||document.hidden){run=false;return}requestAnimationFrame(tick);if(n-last<30)return;last=n;if(!t0)t0=n;draw((n-t0)/1000)};
const go=()=>{if(on&&!run&&!still){run=true;requestAnimationFrame(tick)}};size();new ResizeObserver(()=>{size();if(still)draw(3.1)}).observe(c);new IntersectionObserver(e=>{on=e[0].isIntersecting;go()},{rootMargin:'100px'}).observe(c);document.addEventListener('visibilitychange',go);window.netAt=draw})();
