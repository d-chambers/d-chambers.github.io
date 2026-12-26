// The gym: three short lessons. gymNew, gymTap and gymStep hold the rules and touch no page, so they can be simulated.
"use strict";
const ROOMS={
smt:{n:'Study hall',w:'Smarts',v:'studying',d:'Learn the city street by street. Watch the signs light up, then repeat them in order.',how:'Watch the signs, then tap them in the same order.',by:'Good for letters and the Storm crown.'},
mag:{n:'Magic room',w:'Magic',v:'practising magic',d:'Light the stars of a spell. A ring closes in on each star. Tap as soon as it turns green.',how:'Tap when the ring turns green.',by:'Good for race powers and the grand prix.'},
spd:{n:'Wind tunnel',w:'Speed',v:'flying the wind tunnel',d:'Tap to flap, and stay inside the green wind as it moves.',how:'Tap to flap. Stay in the green wind.',by:'Good for every race, the City dash most.'}};
const SIGNS=[['Bakery','#ffb14a','M24 6c10 0 18 7 18 15 0 4-3 6-5 6v15H11V27c-2 0-5-2-5-6C6 13 14 6 24 6z'],['Tower','#8fd8ff','M24 4l12 14v26H12V18z'],['Park','#7fd08a','M24 4l15 20h-8l9 12H27v8h-6v-8H8l9-12H9z'],['Star','#ff9fc0','M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z']];
const STARS=9,FLY=15;
function gymNew(k,D){const G={k,D,e:D.gym<.7?.42:D.gym,t:-1.6,pts:0,ev:[],over:false};
if(k==='smt'){const n=D.gym>1?2:D.gym<.7?5:D.gym<1?4:3;G.show=n>4?.42:.58;Object.assign(G,{sets:[n,n+1,n+2],round:-1,ph:'gap',pt:.2,lit:-1,right:0,seq:[]})}
if(k==='mag')G.stars=Array.from({length:STARS},(_,i)=>({at:1.5+i*1.5-i*i*.018,x:-200+i*50,y:Math.sin(i*1.9+rnd(-.3,.3))*62,got:null}));
if(k==='spd')Object.assign(G,{y:220,vy:0,band:220,half:56*Math.max(.74,D.gym),inT:0,all:0,f:rnd(0,6)});
return G}
// Resolves the current set of signs and moves on
const nextSet=(G,ok)=>{G.pts+=G.right/G.seq.length;G.ph='gap';G.pt=ok?1:2;G.lit=-1;G.ev.push(ok?'set':'oops')};
function gymTap(G,i){if(G.over||G.t<0)return;
if(G.k==='smt'){if(G.ph!=='turn'||!(i>=0))return;G.lit=i;G.lt=.25;if(G.seq[G.right]===i){G.right++;G.pt=10;G.ev.push('sign'+i);if(G.right===G.seq.length)nextSet(G,true)}else nextSet(G,false)}
if(G.k==='mag'){const s=G.stars.find(s=>s.got==null);if(!s)return;const d=Math.abs(G.t-s.at);if(s.at-G.t>.55)return;s.got=d<.13*G.e?1:d<.27*G.e?.6:0;G.pts+=s.got;G.ev.push(s.got===1?'perfect':s.got?'good':'miss')}
if(G.k==='spd'){G.vy=-215;G.ev.push('flap')}}
function gymStep(G,dt){if(G.over)return;const was=G.t;G.t+=dt;if(G.t<0)return;if(was<0)G.ev.push('go');
if(G.k==='smt'){G.pt-=dt;if(G.lt>0&&(G.lt-=dt)<=0&&G.ph!=='show')G.lit=-1;
if(G.ph==='gap'&&G.pt<=0){if(++G.round>=G.sets.length){G.score=G.pts/G.sets.length;G.over=true;return}G.seq=[];while(G.seq.length<G.sets[G.round]){const n=Math.floor(Math.random()*4);if(n!==G.seq[G.seq.length-1])G.seq.push(n)}G.right=0;G.ph='show';G.pt=0;G.i=-1;G.lt=0}
if(G.ph==='show'&&G.pt<=0){if(G.lit>=0){G.lit=-1;G.pt=.16;if(G.i===G.seq.length-1){G.ph='turn';G.pt=10;G.ev.push('turn')}}else{G.i++;G.lit=G.seq[G.i];G.pt=G.show;G.ev.push('sign'+G.lit)}}
if(G.ph==='turn'&&G.pt<=0)nextSet(G,false)}
if(G.k==='mag'){for(const s of G.stars)if(s.got==null&&G.t>s.at+.27*G.e){s.got=0;G.ev.push('miss')}if(G.t>G.stars[STARS-1].at+.9){G.score=Math.min(1,G.pts/(STARS*.92));G.over=true}}
if(G.k==='spd'){G.vy=Math.min(290,G.vy+560*dt);G.y+=G.vy*dt;if(G.y<30){G.y=30;G.vy=0}if(G.y>400){G.y=400;G.vy=0}
const w=G.t*(1+G.t*.022);G.band=218+Math.sin(w*.95+G.f)*92+Math.sin(w*1.9+G.f*2)*38;G.on=Math.abs(G.y-G.band)<G.half;if(G.t>1.5){G.all+=dt;if(G.on)G.inT+=dt}if(G.t>=FLY){G.score=clamp((G.inT/G.all-.1)/.72,0,1);G.over=true}}}

const Gym={G:null,paused:false};{
let cv,g,W,z,raf=0,last=0,done,who,msg='',msgT=0,parts=[],good=false;const icons=SIGNS.map(s=>new Path2D(s[2]));
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;z=Math.min(cv.height/RH,cv.width/560);W=cv.width/z};
const say=(m,t=1)=>{msg=m;msgT=t;$('hudmsg').textContent=m};
const rect=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},disc=(c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const text=(s,x,y,px,c)=>{g.font=`${px}px "Lilita One",Nunito,sans-serif`;g.textAlign='center';g.lineWidth=px/5;g.lineJoin='round';g.strokeStyle='#092c37';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const star=(x,y,r,c,line)=>{g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.46:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();if(c){g.fillStyle=c;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=3;g.lineJoin='round';g.stroke()}};
const pet=(x,y,s,vy=0,flap)=>{const i=Race.frames(who.s,{...who,old:elder(who)})[flap?[0,1,2,3,2,1][Math.floor(performance.now()/60)%6]:1];if(!i.ready)return;g.save();g.translate(x,y);g.rotate(clamp(vy/800,-.35,.35));g.drawImage(i,-s/2,-s*.44,s,s*.875);g.restore()};
const burst=(x,y,c,n)=>{if(calm())n=2;for(let i=0;i<n;i++)parts.push({x,y,vx:rnd(-130,130),vy:rnd(-150,60),t:rnd(.4,.8),c})};
function draw(dt){const G=Gym.G,top=(cv.height-RH*z)/2,H=cv.height/z,o=top/z,cx=W/2,wall={smt:'#2f6f77',mag:'#2a2350',spd:'#9fdbe0'}[G.k];
g.setTransform(1,0,0,1,0,0);rect(wall,0,0,cv.width,cv.height);g.setTransform(z,0,0,z,0,top);
if(G.k==='smt'){for(let i=0;i<W/60+1;i++)rect('#ffffff0b',i*60,-o,30,H);rect('#a4693d',0,330,W,H);rect('#7c4a35',0,330,W,9);
rect('#7c4a35',cx-190,40,380,196);rect('#17453f',cx-180,50,360,176);const n=G.t<0?0:G.sets[Math.max(0,G.round)],told=G.ph==='gap'&&G.round>=0;for(let i=0;i<n;i++){const q=cx+(i-(n-1)/2)*50,hit=i<G.right,sh=G.ph==='show'&&i<=G.i;g.strokeStyle='#ffffffaa';g.lineWidth=3;g.strokeRect(q-18,150,36,36);if(hit||told){g.save();g.translate(q-15,153);g.scale(.625,.625);g.fillStyle=SIGNS[G.seq[i]][1];g.fill(icons[G.seq[i]]);g.restore()}else if(sh)disc('#ffffffcc',q,168,6)}
text(G.t<0?'Study hall':G.ph==='show'?'Watch':G.ph==='turn'?'Your turn':msgT>0?msg:'',cx,112,38,G.ph==='turn'?'#ffe07a':'#fff');pet(cx+W*.29>cx+255?cx+255:cx+W*.36,280,120);
if(G.t>=0)for(let i=0;i<3;i++)star(cx-34+i*34,254+20,12,i<G.round?'#ffe07a':'#092c3766')}
if(G.k==='mag'){for(let i=0;i<50;i++)rect('#ffffff55',(i*i*37+i*91)%W,(i*i*53)%400-o*.4,2,2);disc('#4b3c86',cx,215,175);disc('#372b69',cx,215,160);g.strokeStyle='#ffe07a99';g.lineWidth=4;g.beginPath();let on=0;for(const s of G.stars)if(s.got){g[on++?'lineTo':'moveTo'](cx+s.x,200+s.y)}g.stroke();
G.stars.forEach((s,i)=>{const x=cx+s.x,y=200+s.y,cur=s.got==null&&G.stars.findIndex(q=>q.got==null)===i;star(x,y,cur?21:16,s.got?'#ffe07a':s.got===0?'#6a5a9c':'#fff',s.got===0?'#4b3c86':'#48243a');if(cur&&s.at-G.t<1.3){const k=Math.max(0,(s.at-G.t)/1.3);g.strokeStyle=k<.2?'#8ff0d2':'#ff9fc0';g.lineWidth=6;g.beginPath();g.arc(x,y,27+k*85,0,7);g.stroke()}g.strokeStyle='#ffffffcc';if(cur){g.lineWidth=2;g.beginPath();g.arc(x,y,27,0,7);g.stroke()}});pet(cx-218,352,104)}
if(G.k==='spd'){for(let i=0;i<8;i++)rect('#ffffff30',((i*170-Math.max(0,G.t)*330)%(W+170)+W+170)%(W+170)-85,-o,26,H);const b=G.band;rect(G.on?'#3fc48ccc':'#3fc48c88',0,b-G.half,W,G.half*2);rect('#1f7f58',0,b-G.half-3,W,5);rect('#1f7f58',0,b+G.half-2,W,5);g.strokeStyle='#ffffffbb';g.lineWidth=3;g.beginPath();for(let i=0;i<9;i++){const x=((i*131-Math.max(0,G.t)*420)%(W+80)+W+80)%(W+80)-40,y=b-G.half+16+(i*37)%Math.max(20,G.half*2-30);g.moveTo(x,y);g.lineTo(x+34,y)}g.stroke();
rect('#48243a',0,418,W,H);rect('#48243a',0,-o,W,o+12);pet(cx-W*.12,G.y,92,G.vy,1);const m=Math.min(320,W*.5);rect('#092c37aa',cx-m/2,24,m,16);rect(G.on?'#ffe07a':'#fff',cx-m/2+2,26,(m-4)*clamp(G.t/FLY,0,1),12)}
parts=parts.filter(p=>(p.t-=dt)>0);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt;rect(p.c,p.x,p.y,6,6)}
if(G.k==='smt'){if(G.t<0){text('Watch the signs light up,',cx,158,25,'#fff');text('then tap them in order.',cx,190,25,'#fff')}}
else if(G.t>=0&&msgT-dt>0)text(msg,cx,G.k==='mag'?52:80,30,'#ffe07a');else if(!good)text(ROOMS[G.k].how,cx,G.k==='mag'?52:80,25,'#fff');
if(Gym.hold)text(touch()?'Tap to start':'Press space to start',cx,G.k==='smt'?292:G.k==='mag'?300:330,30,'#ffe07a');msgT-=dt}
function tick(t){const G=Gym.G;if(!G)return;if(Gym.paused){last=t;raf=requestAnimationFrame(tick);return}const dt=Math.min(.04,(t-last)/1000||0);last=t;if(!Gym.hold)gymStep(G,dt);if(G.inT>1)good=true;
for(const e of G.ev.splice(0)){const n=+e.slice(4);if(e.startsWith('sign')){tone([392,494,587,784][n],0,.26,'triangle',.12);$('hudmsg').textContent=SIGNS[n][0]}if(e==='go')snd.go();if(e==='turn')$('hudmsg').textContent='Your turn';if(e==='set'){snd.magic();say('That’s right!');burst(W/2,140,'#ffe07a',14)}if(e==='oops'){snd.lose();say('Nearly! It was:',2)}
if(e==='perfect'||e==='good')good=true;if(e==='perfect'){snd.ring(6);say('Perfect!',.7)}if(e==='good'){snd.ring(0);say('Good!',.7)}if(e==='miss'){snd.bump();say('Missed!',.7)}if(e==='flap')snd.flap()}
const i=G.k==='smt'?G.lit:-1;if(G.k==='smt')for(const b of $('gacts').children){b.classList.toggle('lit',+b.dataset.g===i);b.classList.toggle('wait',G.ph!=='turn')}
draw(dt);if(G.over){const f=done;done=null;Gym.G=null;f(G.score);return}raf=requestAnimationFrame(tick)}
Gym.start=(b,k,cb,D,first)=>{Gym.hold=!!first;good=false;cv=$('c2');g=cv.getContext('2d');who=b;Gym.G=gymNew(k,D);Gym.paused=false;Race.frames(b.s,{...b,old:elder(b)});done=cb;parts=[];msgT=0;$('hudmsg').textContent=ROOMS[k].how;
$('gacts').className='k-'+k;$('gacts').innerHTML=k==='smt'?SIGNS.map((s,i)=>`<button id="g${i}" data-g="${i}" style="--c:${s[1]}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="${s[2]}"/></svg>${s[0]}<small>Key ${i+1}</small></button>`).join(''):`<button id="g0" data-g="0">${k==='mag'?'Cast':'Flap'}<small>Space</small></button>`;
size();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)};
Gym.tap=i=>{if(!Gym.G||Gym.paused)return;if(Gym.hold){Gym.hold=false;return snd.beep()}gymTap(Gym.G,i)};Gym.stop=()=>{cancelAnimationFrame(raf);Gym.G=null;Gym.paused=false};
addEventListener('resize',()=>{if(Gym.G){size();draw(0)}})}
