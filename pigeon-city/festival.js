"use strict";
// The ending: the whole flock flies over the restored city, with fireworks and credits
let endStop=null,prizeWon=0;const many=(n,one)=>`${n} ${one}${n===1?'':'s'}`;
function ending(won=0){prizeWon=won;open('end');$('endsky').innerHTML=sky(skyline(true),'night');if(innerWidth<innerHeight*1.25){const v=$('endsky').firstChild;v.setAttribute('viewBox','200 0 780 500');v.setAttribute('preserveAspectRatio','xMidYMax meet')}const cv=$('c2'),g=cv.getContext('2d'),t0=performance.now();let raf=0,last=t0,boom=0,bits=[];
const flock=S.birds.map((b,i)=>({f:Race.frames(b.s,b),x:-.12-i*.075,y:.24+(i%4)*.085+rnd(-.02,.02),v:rnd(.062,.076),k:rnd(0,6)}));
const top=[...S.birds].sort((a,b)=>b.lv-a.lv)[0],h=S.play/3600,lines=['Pigeon City','The magic is back!','',`${S.seen.length} kinds of pigeon found`,many(S.n.catch,'wild pigeon')+' caught',many(S.n.mail,'letter')+' sent',many(S.win.reduce((a,b)=>a+b,0),'race')+' won',many(S.n.egg,'egg')+' hatched',`Wisest pigeon: ${top.name}, level ${top.lv}`,`Time in the city: ${h>=1?`${h.toFixed(1)} hours`:`${Math.max(1,Math.round(S.play/60))} minutes`}`,'','Starring',...S.birds.map(b=>b.name),'','Thank you for playing'];
const tune=()=>[523,659,784,880,784,1047,988,784].forEach((f,i)=>tone(f,i*.24,.42,'triangle',.08));tune();let song=1;
const frame=now=>{const t=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(r.width*d)||cv.height!==Math.round(r.height*d)){cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)}
const W=r.width,H=r.height;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);
if(!calm()&&(boom-=dt)<=0){boom=rnd(.35,.8);const x=rnd(.08,.92)*W,y=rnd(.08,.42)*H,c=pick(['#ffe07a','#ff7aa2','#8ff0d2','#ffffff','#8fd8ff']);for(let i=0;i<34;i++){const a=i/34*Math.PI*2,v=rnd(70,150);bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:1.3,c})}hiss(0,.35,220,.14)}
if(t>song*8&&song<4){song++;tune()}
bits=bits.filter(b=>(b.t-=dt)>0);for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=70*dt;b.vx*=.985;g.globalAlpha=Math.min(1,b.t);g.fillStyle=b.c;g.fillRect(b.x,b.y,4,4)}g.globalAlpha=1;
const s=Math.max(64,Math.min(120,W*.1));for(const b of flock){b.x+=b.v*dt;if(b.x>1.15)b.x=-.15;const i=b.f[[0,1,2,3,2,1][Math.floor((t+b.k)*13)%6]];if(i.ready)g.drawImage(i,b.x*W,b.y*H+Math.sin(t*1.4+b.k)*9,s,s*.875)}
const step=Math.min(46,W*.1);g.textAlign='center';g.lineJoin='round';lines.forEach((l,i)=>{const y=H*.9+i*step-t*step*.95;if(y<-40||y>H+40)return;const big=i<1||i===lines.length-1;g.font=`${big?step*.95:step*.6}px "Lilita One",Nunito,sans-serif`;g.lineWidth=7;g.strokeStyle='#092c37';g.strokeText(l,W/2,y,W-24);g.fillStyle=big?'#ffe07a':'#fff';g.fillText(l,W/2,y,W-24)});
if(t*.95>lines.length+H*.9/step)return endFest();raf=requestAnimationFrame(frame)};
endStop=()=>cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
function endFest(){endStop?.();endStop=null;$('endsky').innerHTML='';tab='book';shut(true);confetti();card('You won Pigeon City!',`<p>The landmarks shine, the crowds are cheering, and every rooftop has a pigeon on it.</p>${prizeWon?`<p>You won ${prizeWon} coins.</p>`:''}<p>Carry on for as long as you like. There are always more pigeons.</p>`,[{t:'Back to the city'}],'prism',0,1)}
