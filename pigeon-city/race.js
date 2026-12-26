// Flying race. raceNew and raceStep hold all the rules and touch no page, so they can be simulated; Race draws and takes input.
"use strict";
const RH=440;
// D is the difficulty, flops is how many times in a row the player has lost this cup
// How well a pigeon suits a race: each cup weighs speed, magic and smarts differently
const fit=(b,cup)=>{const w=CUPS[cup].w;return b.spd*(w.spd||0)+b.mag*(w.mag||0)+b.smt*(w.smt||0)};
function raceNew(b,cup,others,D=DIFF.medium,flops=0){const pace0=D.riv*(1-Math.min(4,flops)*D.ease);
const c=CUPS[cup],obs=[],rings=[],winds=[],path=[{x:0,y:200}];let x=820,n=0;
while(x<c.len-420){const k=pick(c.kinds);let safe;
if(k==='roof'){const h=rnd(130,235);obs.push({k,x,w:rnd(90,130),y0:RH-h,y1:RH+50});safe=(RH-h)/2+10}
if(k==='crane'){const h=rnd(130,220);obs.push({k,x,w:46,y0:-50,y1:h});safe=(h+RH)/2-10}
if(k==='balloon'){const y=rnd(130,290);obs.push({k,x,w:68,y0:y-40,y1:y+46});safe=y>210?y-115:y+125}
if(k==='hawk'){const y=rnd(140,280);obs.push({k,x,w:50,y0:y-18,y1:y+18,y,f:rnd(0,6)});safe=y>210?y-120:y+120}
if(k==='cloud'){const y=rnd(90,300);obs.push({k,x,w:120,y0:y-32,y1:y+38});safe=y>200?y-115:y+120}
path.push({x:x+40,y:safe});const mx=x+c.gap*.5,my=clamp(safe+rnd(-90,90),70,350);for(let i=0;i<3;i++)rings.push({x:mx+i*62,y:clamp(my+Math.sin(i*1.4)*22,55,370)});
if(n++%2){const up=Math.random()<.5,wx=x+130;winds.push({x:wx,w:430,y:up?40:250,h:115,tail:true},{x:wx,w:430,y:up?250:40,h:115,tail:false})}
x+=c.gap+rnd(-25,45)}
path.push({x:c.len+500,y:200});
const champ=c.champ&&(b.s==='prism'?'gold':'prism'),rs=others||Object.keys(SP).filter(k=>k!==b.s).sort(()=>Math.random()-.5).slice(0,3).map((s,i)=>champ&&i===2?champ:s),nm=['Baron','Zippy','Mabel','Socks','Turbo','Edna'].filter(q=>q!==b.name).sort(()=>Math.random()-.5);
return{cup,b,D,s:b.s,t:-3,x:0,y:200,vy:0,v:0,mix:b.mix,gear:b.gear,old:elder(b),charge:b.gear==='charm'?1.34:1,base:(226+fit(b,cup)*flyMood(b)*6)*(b.gear==='goggles'?1.04:1),st:100,mag:30,spare:0,combo:0,best:0,coins:0,inv:0,boost:0,free:0,gold:0,slow:0,shake:0,ev:[],wind:0,draft:0,len:c.len,obs,rings,winds,path,used:0,hits:0,
pw:(.7+b.mag*magicMood(b)*.085)*(1+SP[b.s].r*.13),riv:rs.map((s,i)=>({s,n:champ&&i===2?'Countess Coo':nm[i],x:-30-i*25,y:120+i*90,v:pace0*(champ&&i===2?c.champ:c.v[0]+(c.v[1]-c.v[0])*i/2),f:rnd(0,6),o:(i-1)*34}))}}
const pathY=(R,x)=>{const p=R.path;let i=1;while(i<p.length-1&&p[i].x<x)i++;const a=p[i-1],b=p[i],t=clamp((x-a.x)/(b.x-a.x),0,1);return a.y+(b.y-a.y)*(t*t*(3-2*t))};
function raceMagic(R){if(R.t<0||R.over||R.mag<100)return false;R.mag=R.spare;R.spare=0;R.used++;R.ev.push('magic');const k=1+Math.min(R.combo,10)*.03*R.D.skill;if(R.combo>4)R.ev.push('streak');cast(R,SP[R.s].kind,k);if(R.mix&&SP[R.mix].kind!==SP[R.s].kind)cast(R,SP[R.mix].kind,.5*k);return true}
// f is the strength: hatched pigeons add half of their other parent's magic
function cast(R,k,f){const pw=R.pw*f;
if(k==='dash')R.boost=f+.75*pw;if(k==='slow')R.slow=1.1*f+1.35*pw;if(k==="rest"){R.st=100;R.free=1.4*f+2.1*pw}if(k==='blink'){R.x+=235*pw;R.inv=Math.max(R.inv,1);R.ev.push('blink')}if(k==='gold')R.gold=1.2*f+2.3*pw}
function raceStep(R,dt,hold){
if(R.over)return;const was=R.t;R.t+=dt;
if(R.t<0){if(Math.ceil(-was)!==Math.ceil(-R.t))R.ev.push('beep');if(hold&&!R.held)R.press=R.t;R.held=hold;return}
if(was<0){R.v=R.base*.7;R.ev.push('go')}
if(!R.launched&&R.t<.35&&((hold&&!R.held)||(was<0&&R.press>-.35))){R.launched=1;R.v=R.base*1.35;R.ev.push('launch')}
R.held=hold;for(const k of['inv','boost','free','gold','slow','shake'])R[k]=Math.max(0,R[k]-dt);
// holding climbs and burns stamina, letting go dives and turns height into speed
let climb=hold&&(R.st>1||R.free>0);if(climb){R.vy-=1050*dt;if(!R.free)R.st-=25*dt}else R.vy+=640*dt;
if(hold&&!climb)R.vy-=330*dt;
R.vy=clamp(R.vy,-250,265);R.y+=R.vy*dt;if(R.y<18){R.y=18;R.vy=Math.max(0,R.vy)}if(R.y>RH-22){R.y=RH-22;R.vy=Math.min(0,R.vy);R.v-=R.v*.55*dt}
const pace=c=>R.base*c;let aim=pace(1);R.wind=0;for(const w of R.winds)if(R.x>w.x&&R.x<w.x+w.w&&R.y>w.y&&R.y<w.y+w.h){R.wind=w.tail?1:-1;aim*=w.tail?1.34:.76}
R.draft=0;for(const r of R.riv){const d=r.x-R.x;if(d>25&&d<190&&Math.abs(r.y-R.y)<42)R.draft=1}
if(R.draft)aim*=1+.16*R.D.skill;if(R.boost)aim*=1.5;if(R.free)aim*=1.42;if(R.gold)aim*=1.25;
if(!climb)R.st=Math.min(100,R.st+dt*(R.draft?38:17));
R.v+=(aim-R.v)*(R.boost?5:1.5)*dt+(R.vy>0?R.vy*.36:R.vy*.2)*dt;R.x+=R.v*dt;
for(const r of R.rings)if(!r.got&&!r.miss){const m=R.gold?1.8:R.D.ring;if(Math.abs(r.x-R.x)<26*m&&Math.abs(r.y-R.y)<36*m){r.got=1;R.combo++;R.best=Math.max(R.best,R.combo);R.mag+=(9+Math.min(R.combo,8))*R.charge;if(R.mag>100){R.spare=Math.min(50,R.spare+R.mag-100);R.mag=100}R.v+=(8+Math.min(R.combo,10)*3)*R.D.skill;if(R.gold)R.coins+=2;R.ev.push('ring')}else if(r.x<R.x-60){r.miss=1;R.combo=0}}
for(const o of R.obs){if(o.k==='hawk'){o.x-=55*dt*(o.x-R.x<900);const y=o.y+Math.sin(R.t*2+o.f)*55;o.y0=y-18;o.y1=y+18}
if(!o.hit&&!R.inv&&R.x+20>o.x&&R.x-20<o.x+o.w&&R.y+13>o.y0&&R.y-13<o.y1){o.hit=1;if(R.boost){R.ev.push('smash');continue}R.v*=R.D.hit;R.inv=1.1;R.combo=0;R.shake=.35;R.hits++;R.vy=R.y<(o.y0+o.y1)/2?-140:140;R.ev.push('bump')}}
for(const r of R.riv){const band=1+clamp((R.x-r.x)/5000,-.05,.06);r.x+=(r.v*band+Math.sin(R.t*.9+r.f)*16)*(R.slow?.58:1)*dt;r.y+=(clamp(pathY(R,r.x+60)+r.o+Math.sin(R.t*2+r.f)*14,30,400)-r.y)*3*dt}
R.place=R.riv.filter(r=>r.x>R.x).length;for(const r of R.riv)if(!r.done&&r.x>=R.len)r.done=R.t;
if(R.x>=R.len){R.place=R.riv.filter(r=>r.done).length;R.over=1;R.ev.push('end')}}

const Race={R:null,held:false};{
let cv,g,W,H,z,raf=0,last=0,done,parts=[],msg='',msgT=0,imgs={};
const FR=[1,.35,-.35,-1.1];
const frames=(s,o={})=>imgs[s+o.mix+o.gear+!!o.old]||(imgs[s+o.mix+o.gear+!!o.old]=FR.map(w=>{const c=document.createElement('canvas'),i=new Image();c.width=256;c.height=224;i.onload=()=>{c.getContext('2d').drawImage(i,0,0,256,224);c.ready=1};i.src='data:image/svg+xml,'+encodeURIComponent(bird(s,{fly:1,wing:w,mix:o.mix,gear:o.gear,old:o.old}));return c}));
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;z=cv.height/RH;W=cv.width/z;H=RH;if(W<560){z=cv.width/560;W=560}};
const say=(m,t=1)=>{msg=m;msgT=t;$('hudmsg').textContent=m};
const puff=(x,y,c,n)=>{if(calm())n=Math.ceil(n/4);for(let i=0;i<n;i++)parts.push({x,y,vx:rnd(-140,140),vy:rnd(-160,90),t:rnd(.4,.9),c})};
function drawBird(s,x,y,vy,t,flap,o){const f=frames(s,o),k=flap?Math.floor(t*14)%4:1,i=f[[0,1,2,3,2,1][flap?Math.floor(t*16)%6:1]];if(!i.ready)return;g.save();g.translate(x,y);g.rotate(clamp(vy/700,-.45,.45));g.drawImage(i,-38,-36,76,66);g.restore()}
function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function sky(R,c){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,c.sky[0]);q.addColorStop(1,c.sky[1]);g.fillStyle=q;g.fillRect(0,0,W,H);
g.fillStyle=c.night?'#f4f1d6':'#fff0b8';if(!c.rain){g.beginPath();g.arc(W*.76,c.night?85:190,c.night?38:62,0,7);g.fill()}
if(c.night&&!c.rain)for(let i=0;i<40;i++)rect('#ffffff99',(i*137)%W,(i*71)%230,2,2);
if(c.fest&&!calm())for(let i=0;i<5;i++){const k=(R.t*.55+i*.37+9)%1.4,x=(i*211+Math.floor(R.t*.55+i*.37+9-k)*97)%W,y=50+(i*53)%130;if(k<1){g.fillStyle=['#ffe07a','#ff7aa2','#8ff0d2','#fff','#8fd8ff'][i];g.globalAlpha=1-k;for(let j=0;j<12;j++)g.fillRect(x+Math.cos(j*.524)*k*62,y+Math.sin(j*.524)*k*62+k*k*22,4,4);g.globalAlpha=1}}
const layer=(par,w,y,col,lit)=>{const off=R.x*par,a=Math.floor(off/w);for(let i=a-1;i<a+W/w+2;i++){const h=50+((i*37%7)+7)%7*19,px=i*w-off;rect(col,px,y-h,w-6,H);rect('#00000018',px+(w-6)*.62,y-h,(w-6)*.38,H);if(lit)for(let j=0;j<3;j++)if((i+j)%3)rect('#ffe9a8',px+14,y-h+16+j*30,11,15)}};
layer(.12,84,330,c.night?'#2e5f78':'#8cc3bb');layer(.3,112,400,c.night?'#1b4257':'#3b8793',1)}
function obstacle(o,x,c){const w=o.w;
if(o.k==='roof'){rect('#a4493d',x,o.y0+14,w,H);rect('#00000022',x+w*.62,o.y0+14,w*.38,H);rect('#48243a',x-7,o.y0,w+14,16);rect('#7c3228',x+w*.16,o.y0-0,18,0);for(let y=o.y0+34;y<H;y+=38)for(let i=0;i<2;i++)rect('#ffe07a',x+16+i*(w-50),y,18,20)}
if(o.k==='crane'){rect('#092c37',x+w/2-2,-10,4,o.y1-40);rect('#e7a55e',x,o.y1-44,w,44);g.strokeStyle='#a4602d';g.lineWidth=4;g.strokeRect(x+3,o.y1-41,w-6,38);g.beginPath();g.moveTo(x+3,o.y1-41);g.lineTo(x+w-3,o.y1-3);g.stroke()}
if(o.k==='balloon'){const y=o.y0+34;g.fillStyle='#ff7aa2';g.beginPath();g.arc(x+34,y,36,0,7);g.fill();g.save();g.clip();rect('#fff',x+24,y-40,20,80);rect('#00000014',x+44,y-40,40,80);g.restore();g.strokeStyle='#092c37';g.lineWidth=1.5;g.beginPath();g.moveTo(x+18,y+32);g.lineTo(x+26,y+46);g.moveTo(x+50,y+32);g.lineTo(x+42,y+46);g.stroke();rect('#8a5a35',x+24,y+45,20,13)}
if(o.k==='hawk'){const y=(o.y0+o.y1)/2,f=Math.sin(performance.now()/90)*20;g.fillStyle='#3b2430';g.beginPath();g.ellipse(x+25,y,26,11,0,0,7);g.fill();g.beginPath();g.moveTo(x+14,y);g.lineTo(x+30,y-f-8);g.lineTo(x+40,y);g.fill();g.fillStyle='#ffe07a';g.beginPath();g.moveTo(x+2,y-3);g.lineTo(x-10,y+3);g.lineTo(x+3,y+5);g.fill();g.beginPath();g.arc(x+9,y-3,3,0,7);g.fill()}
if(o.k==='cloud'){const y=(o.y0+o.y1)/2;g.fillStyle='#33434f';for(const[a,b,r]of[[25,6,24],[55,-6,32],[90,4,26]]){g.beginPath();g.arc(x+a,y+b,r,0,7);g.fill()}g.fillStyle='#ffe257';g.beginPath();g.moveTo(x+62,y+16);g.lineTo(x+46,y+42);g.lineTo(x+58,y+42);g.lineTo(x+50,y+62);g.lineTo(x+76,y+34);g.lineTo(x+63,y+34);g.fill()}}
function text(s,x,y,px,c,al='left'){g.font=`${px}px "Lilita One",Nunito,sans-serif`;g.textAlign=al;g.lineWidth=px/5;g.lineJoin='round';g.strokeStyle='#092c37';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
function gauge(l,v,x,y,w,c){text(l,x,y+13,15,'#fff');rect('#092c37cc',x+66,y,w,15);rect(c,x+68,y+2,(w-4)*v/100,11)}
function draw(dt){const R=Race.R,c=CUPS[R.cup],cam=R.x-W*.26;g.setTransform(z,0,0,z,0,(cv.height-H*z)/2);if(cv.height>H*z){g.save();g.setTransform(1,0,0,1,0,0);rect(c.sky[0],0,0,cv.width,cv.height/2);rect('#092c37',0,cv.height/2,cv.width,cv.height);g.restore()}
g.save();g.beginPath();g.rect(0,0,W,H);g.clip();sky(R,c);if(R.shake&&!calm())g.translate(rnd(-5,5),rnd(-5,5));
for(const w of R.winds){const x=w.x-cam;if(x>W||x+w.w<0)continue;rect(w.tail?'#d8fff066':'#5b1f3d55',x,w.y,w.w,w.h);g.strokeStyle=w.tail?'#ffffff':'#ff9fba';g.lineWidth=3;for(let i=0;i<12;i++){const sp=w.tail?260:-200,px=x+((((i*97+R.t*sp)%w.w)+w.w)%w.w),py=w.y+12+(i*29)%(w.h-20),d=w.tail?1:-1;g.beginPath();g.moveTo(px-22*d,py);g.lineTo(px,py);g.lineTo(px-8*d,py-6);g.moveTo(px,py);g.lineTo(px-8*d,py+6);g.stroke()}}
for(const o of R.obs){const x=o.x-cam;if(x<W+60&&x>-200&&!(o.hit&&R.boost))obstacle(o,x,c)}
for(const r of R.rings){const x=r.x-cam;if(r.got||x<-40||x>W+40)continue;g.lineWidth=7;g.strokeStyle='#a86f12';g.beginPath();g.ellipse(x+2,r.y,13,27,0,0,7);g.stroke();g.lineWidth=5;g.strokeStyle='#ffe07a';g.beginPath();g.ellipse(x,r.y,13,27,0,0,7);g.stroke()}
const fx=R.len-cam;if(fx<W+40)for(let i=0;i<22;i++)for(let j=0;j<2;j++)rect((i+j)%2?'#fff':'#092c37',fx+j*20,i*20,20,20);
for(const r of R.riv){const x=r.x-cam;if(x>-60&&x<W+60){if(R.slow){g.fillStyle='#bfeaffaa';g.beginPath();g.arc(x,r.y,40,0,7);g.fill()}drawBird(r.s,x,r.y,0,R.t+r.f+9,1);text(r.n,x,r.y-36,14,'#fff','center')}else if(x>=W+60)text('▸ '+r.n,W-10,clamp(r.y,60,390),14,'#fff','right')}
const px=R.x-cam;if(R.boost||R.free||R.gold){g.fillStyle=R.boost?'#ffb14aaa':R.gold?'#ffe07aaa':'#c9f7b5aa';for(let i=1;i<5;i++){g.beginPath();g.arc(px-i*20,R.y+Math.sin(R.t*20+i)*5,24-i*4,0,7);g.fill()}}
if(R.draft){g.strokeStyle='#8ff0d2';g.lineWidth=5;g.lineCap='round';for(let i=-1;i<2;i++){const q=(R.t*160+i*14)%30;g.beginPath();g.moveTo(px+46+q,R.y+i*16);g.lineTo(px+78+q,R.y+i*16);g.stroke()}g.lineCap='butt'}
g.globalAlpha=R.inv&&Math.floor(R.t*14)%2?.45:1;g.fillStyle='#ffffff55';g.beginPath();g.arc(px,R.y,42,0,7);g.fill();drawBird(R.s,px,R.y,R.vy,Math.max(0,R.t+3),Race.held||R.t<0,R);g.globalAlpha=1;
parts=parts.filter(p=>(p.t-=dt)>0);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;rect(p.c,p.x-cam,p.y,6,6)}
if(c.rain){g.strokeStyle='#dbeaf055';g.lineWidth=2;g.beginPath();for(let i=0;i<60;i++){const x=((i*83-R.t*420)%W+W)%W,y=(i*59+R.t*700)%H;g.moveTo(x,y);g.lineTo(x-7,y+17)}g.stroke()}
g.restore();
const bw=Math.min(150,W*.24);gauge('Stamina',R.st,12,12,bw,R.st<22?'#ff7aa2':'#5fd6b4');gauge('Magic',R.mag,12,34,bw,R.mag>=100?'#fff':'#ffe07a');
text(['1st','2nd','3rd','4th'][R.place??3],W-60,34,28,R.place?'#fff':'#ffe07a','right');if(R.combo>2)text('Rings x'+R.combo,W-60,56,16,'#ffe07a','right');
const mx=W*.45,mw=W*.33;rect('#092c37aa',mx,18,mw,6);for(const r of[...R.riv,R]){g.fillStyle=r===R?'#ffe07a':SP[r.s].c;g.beginPath();g.arc(mx+mw*clamp(r.x/R.len,0,1),21,r===R?8:5,0,7);g.fill()}
if(R.t<0){text(String(Math.ceil(-R.t)),W/2,H/2,90,'#ffe07a','center');text(touch()?'Hold to climb. Let go to dive.':'Hold space to climb. Let go to dive.',W/2,H/2+46,Math.min(24,W/24),'#fff','center')}else if((msgT-=dt)>0)text(msg,W/2,96,30,'#fff','center')}
function tick(t){const R=Race.R;if(!R)return;if(Race.paused){last=t;raf=requestAnimationFrame(tick);return}const dt=Math.min(.04,(t-last)/1000||0);last=t;raceStep(R,dt/2,Race.held);raceStep(R,dt/2,Race.held);
for(const e of R.ev.splice(0)){if(e==='beep')snd.beep();if(e==='go'){snd.go();say('Fly!')}if(e==='launch')say('Perfect start!',1.2);if(e==='ring'){snd.ring(R.combo);puff(R.x,R.y,'#ffe07a',4);if(R.mag>=100&&!R.told){R.told=1;say('Magic is ready!',1.4)}}if(e==='bump'){snd.bump();say('Bonk!');puff(R.x,R.y,SP[R.s].c,14)}if(e==='smash'){snd.bump();say('Smash!');puff(R.x,R.y,'#a4493d',18)}if(e==='magic'){snd.magic();R.told=0;say(SP[R.s].pow+'!',1.3);puff(R.x,R.y,SP[R.s].k,24)}
if(e==='streak')say('Streak magic! '+SP[R.s].pow+'!',1.4);
if(e==='end'){draw(dt);Race.held=false;const f=done;done=null;f(R);return}}
if(R.wind!==R.w0){if(R.wind===1)say('Tailwind!',.8);if(R.wind===-1)say('Headwind, change height!',.9);R.w0=R.wind}
if(Race.held&&Math.floor(R.t*4)!==Math.floor((R.t-dt)*4))snd.flap();
if(R.draft&&msgT<=0&&R.t>(R.said||0)){R.said=R.t+5;say('Slipstream!',.8)}
$('magicb').disabled=R.mag<100;$('magicb').classList.toggle('hot',R.mag>=100&&R.combo>4);draw(dt);if(!R.over)raf=requestAnimationFrame(tick)}
Race.start=(b,cup,cb,D,flops)=>{cv=$('c2');g=cv.getContext('2d');Race.R=raceNew(b,cup,null,D,flops);frames(b.s,Race.R);Race.R.riv.forEach(r=>frames(r.s));Race.held=Race.paused=false;done=cb;parts=[];msg='';size();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)};
Race.frames=frames;Race.stop=()=>{cancelAnimationFrame(raf);Race.R=null;Race.held=false};Race.magic=()=>Race.R&&raceMagic(Race.R);
addEventListener('resize',()=>{if(Race.R){size();draw(0)}});}
