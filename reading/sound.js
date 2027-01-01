// Water, a little wind, and one small sound for each land. Silent until the reader asks for it.
(()=>{const b=document.getElementById('snd');if(!b||!(window.AudioContext||window.webkitAudioContext))return b&&b.remove();
let prev=null,ac=null,main,water,rest,lay,re=0,turn=0,tm=0,idle=0,buf=null,on=false,busy=false,last=-1,t0=0;
const dec=s=>{const r=atob(s),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return new Promise((y,n)=>ac.decodeAudioData(a.buffer,y,n))};
const files=()=>window.SND?Promise.resolve():new Promise((y,n)=>{const s=document.createElement('script');s.src='sounds.js?v=7';s.onload=y;s.onerror=n;document.head.append(s)});
const places=[...document.querySelectorAll('.scn'),document.getElementById('cityart')],here=()=>{const m=innerHeight*.55;return places.findIndex((e,i)=>{const r=e.getBoundingClientRect();return r.top+r.height*(i===2?0:.05)<innerHeight*(i===2?.56:.66)&&r.top+r.height*.9>m})};
const cue=i=>{const m=SND.m[i];if(!m||!buf)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;if(prev){prev.gain.cancelScheduledValues(t);prev.gain.setTargetAtTime(0,t,.45)}prev=g;s.buffer=buf;g.gain.value=1;s.connect(g).connect(main);s.start(t+(i===9?0:.12),m[0],m[1])};
// The background breathes. A little water, a pause, a little wind, a pause, never the same length or strength twice.
const rnd=(a,b)=>a+Math.random()*(b-a),puff=(k,g,d,up,dn)=>{const s=ac.createBufferSource(),v=ac.createGain(),t=ac.currentTime+.05;s.buffer=lay[k];s.loop=true;s.loopStart=SND.pad;s.loopEnd=SND.pad+SND.len;s.playbackRate.value=rnd(.92,1.05);let o=v;if(ac.createStereoPanner){o=ac.createStereoPanner();o.pan.setValueAtTime(rnd(-.35,.35),t);o.pan.linearRampToValueAtTime(rnd(-.35,.35),t+d);v.connect(o)}
 const G=g*(k==='water'?SND.gw:SND.gd),c=new Float32Array(48),m1=rnd(.65,1),m2=rnd(.55,1),ph=rnd(0,6);for(let i=0;i<48;i++){const x=i/47*d,e=Math.min(1,x/up)*Math.min(1,(d-x)/dn),z=e<0?0:e;c[i]=G*z*z*(3-2*z)*(m1+(m2-m1)*i/47)*(1+.16*Math.sin(x*.9+ph))}v.gain.setValueCurveAtTime(c,t,d);s.connect(v);o.connect(water);s.start(t,SND.pad+rnd(0,SND.len-1));s.stop(t+d+.1)};
// each land leans toward one or the other
const lean=[.5,.7,.15,.85,.5,.4,.6],breathe=()=>{clearTimeout(tm);if(!on||!lay)return;let d=6;if(ac.state==='running'&&!document.hidden){const w=lean[here()]??.5,k=turn++%2?(Math.random()<w*.35?'water':'wind'):(Math.random()<(1-w)*.55?'wind':'water');d=k==='water'?rnd(9,15):rnd(8,14);puff(k,k==='water'?.8:.55,d,rnd(3,4.5),rnd(3.5,5.5));d+=rnd(-1.5,4.5)}tm=setTimeout(breathe,d*1000)};
// and when the reader settles in to read, it steps back
const settle=()=>{if(!rest)return;clearTimeout(idle);rest.gain.setTargetAtTime(1,ac.currentTime,1.5);idle=setTimeout(()=>rest.gain.setTargetAtTime(.35,ac.currentTime,7),25000)};
const deep=document.getElementById('deepwrap');let dn=0;const look=()=>{if(!on||!buf||busy)return;
 // Leviathan has two moments: he rises, and he is crushed
 if(deep){const r=deep.getBoundingClientRect(),H=innerHeight,P=-r.top/Math.max(1,r.height-H),inn=r.top<H*.45&&r.bottom>H*.5;if(!inn&&dn){dn=0;water.gain.setTargetAtTime(1,ac.currentTime,.9)}if(inn&&!dn){dn=1;last=-3;water.gain.setTargetAtTime(.30,ac.currentTime,.7);if(P<.5)cue(7)}if(inn&&dn===1&&P>.56){dn=2;cue(8)}if(inn)return}
 const i=here();if(i!==last){if(performance.now()-t0<2600)return clearTimeout(re),void(re=setTimeout(look,2700));last=i;if(i>=0){t0=performance.now();cue(i)}}};
const set=v=>{on=v;b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?'Turn sound off':'Turn sound on');main&&main.gain.cancelScheduledValues(ac.currentTime);main&&main.gain.setTargetAtTime(v?.55:0,ac.currentTime,v?.9:.25)};
b.onclick=async()=>{if(busy)return;if(on){set(false);clearTimeout(tm);setTimeout(()=>on||ac.suspend(),1400);return}
 if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();main=ac.createGain();main.gain.value=0;const lm=ac.createDynamicsCompressor();lm.threshold.value=-12;lm.knee.value=8;lm.ratio.value=12;lm.attack.value=.004;lm.release.value=.25;main.connect(lm).connect(ac.destination)}
 ac.resume();set(true);if(!buf){busy=true;try{await files();lay={water:await dec(SND.water),wind:await dec(SND.wind)};buf=await dec(SND.cues);water=ac.createGain();rest=ac.createGain();water.connect(rest).connect(main);window.sndOK=[lay.water.duration,lay.wind.duration,buf.duration];}catch(e){set(false);b.remove();return}finally{busy=false}if(!on)return}
 last=here();t0=performance.now();settle();breathe();cue(9)};
let k=0;addEventListener('scroll',()=>{k=k||requestAnimationFrame(()=>{k=0;seat();settle();look()})},{passive:true});
document.addEventListener('visibilitychange',()=>{if(ac&&on)document.hidden?ac.suspend():ac.resume()});b.hidden=false;
// Where the button sits. A page may not start its own sound, so it asks plainly on the first screen and then stays within reach.
const lab=b.querySelector('span'),h1=document.querySelector('h1');let ever=false,sat='',lt=0;
function seat(){const top=scrollY<36&&!ever,w=top?'ask':on?(performance.now()-lt<2600?'said':'small'):!ever&&scrollY<innerHeight*2.6?'nudge':'small';if(w===sat)return;if(sat)b.classList.add('go');b.classList.remove('ask','nudge','small');if(w!=='said')b.classList.add(w);sat=w;lab.textContent=w==='said'?'Sound on':'Turn on sound';if(top)mid();else b.style.top=b.style.right=''}
let aw=0;function mid(){if(!b.classList.contains('go')||!aw)aw=b.offsetWidth;const y=h1.getBoundingClientRect().top+scrollY;b.style.top=Math.max(70,y-58-(innerWidth<700?32:34))+'px';b.style.right=(document.documentElement.clientWidth-aw)/2+'px'}
b.addEventListener('click',()=>{ever=true;lt=performance.now();seat();setTimeout(seat,2700)});addEventListener('resize',()=>{if(sat==='ask'){b.classList.remove('go');mid()}});seat();document.fonts&&document.fonts.ready.then(()=>sat==='ask'&&mid())})();
