// The 3D park: sneak, lure and net. Uses three.js (three.min.js beside this file).
"use strict";
const Park={G:null};{
let ren,scene,cam,raf=0,last=0,G,labels;const keys={},R0=17,UP=typeof THREE!=='undefined'&&new THREE.Vector3(0,1,0);
const mat=(c,o)=>new THREE.MeshLambertMaterial({color:c,...o});
const put=(p,geo,m,x=0,y=0,z=0,sx=1,sy=sx,sz=sx)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;p.add(o);return o};
let geo;const shapes=()=>geo||(geo={ball:new THREE.SphereGeometry(1,16,12),low:new THREE.IcosahedronGeometry(1,1),box:new THREE.BoxGeometry(1,1,1),cone:new THREE.ConeGeometry(1,1,10),cyl:new THREE.CylinderGeometry(1,1,1,12),ring:new THREE.TorusGeometry(1,.12,8,24),arc:new THREE.TorusGeometry(1,.16,8,18,Math.PI),bit:new THREE.SphereGeometry(.06,6,5)});
function pigeon3(s){const p=SP[s],q=shapes(),g=new THREE.Group(),op=s==='ghost'?{transparent:true,opacity:.8}:{},c=mat(p.c,op),w=mat(p.w,op),k=mat(p.k,op),dark=mat('#2a2230',op),org=mat('#ff9d2e',op),pink=mat('#f0647f',op),white=mat('#ffffff',op);
put(g,q.ball,c,0,.52,0,.36,.34,.5);put(g,q.box,w,0,.55,-.58,.28,.07,.42).rotation.x=.18;
const N=new THREE.Group();N.position.set(0,.62,.26);g.add(N);put(N,q.ball,k,0,.14,.08,.23,.26,.23);const H=new THREE.Group();H.position.set(0,.42,.16);N.add(H);put(H,q.ball,c,0,0,0,.22);put(H,q.cone,dark,0,-.02,.29,.06,.2,.06).rotation.x=Math.PI/2;put(H,q.ball,white,0,.03,.21,.06,.04,.05);
for(const e of[-1,1]){put(H,q.ball,org,e*.17,.05,.09,.075);put(H,q.ball,dark,e*.215,.05,.11,.045);put(g,q.cyl,pink,e*.13,.12,.03,.028,.26,.028)}
const W=[-1,1].map(e=>{const v=new THREE.Group();v.position.set(e*.31,.62,0);g.add(v);put(v,q.ball,w,e*.05,-.08,-.06,.07,.22,.42);return v});
if(s==='city'){put(H,q.cone,mat('#355a86'),0,.36,-.02,.17,.42,.17);put(H,q.ball,mat('#ffe07a'),0,.58,-.02,.05)}
if(s==='moss')for(const e of[-1,1])put(H,q.ball,mat('#4e9a45'),e*.09,.3,0,.07,.16,.04).rotation.z=-e*.5;
if(s==='cloud')for(const e of[-1,0,1])put(H,q.ball,white,e*.14,.2+(e?0:.08),0,.14);
if(s==='ember'){for(const e of[-1,0,1])put(H,q.cone,mat('#ff9d2e',{emissive:'#a83c00'}),e*.1,.28+(e?0:.09),0,.08,e?.24:.38,.08);put(g,q.cone,mat('#ffe07a',{emissive:'#a86a00'}),0,.62,-.86,.1,.34,.1).rotation.x=-1.3}
if(s==='frost')for(const e of[-1,0,1])put(H,q.cone,mat('#e8faff',{emissive:'#2a5a70'}),e*.12,.27+(e?0:.07),0,.05,e?.24:.36,.05).rotation.z=-e*.4;
if(s==='storm'){put(H,q.box,mat('#ffe257',{emissive:'#8a6a00'}),.05,.46,0,.09,.26,.06).rotation.z=-.5;put(H,q.box,mat('#ffe257',{emissive:'#8a6a00'}),-.03,.28,0,.09,.26,.06).rotation.z=-.5}
if(s==='moon'){const m=put(H,q.arc,mat('#fff3b0',{emissive:'#8a7a30'}),0,.36,0,.15);m.rotation.z=Math.PI*.7}
if(s==='gold'||s==='prism'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;put(H,q.cone,mat('#ffe58a',{emissive:'#7a5200'}),Math.sin(a)*.13,.28,Math.cos(a)*.13,.05,.2,.05)}put(H,q.ring,mat('#ffe58a',{emissive:'#7a5200'}),0,.2,0,.14).rotation.x=Math.PI/2}
if(s==='prism')['#ff5d5d','#ffd257','#3fc48c'].forEach((v,i)=>put(g,q.arc,mat(v),0,.6,-.5,.5-i*.09));
g.userData={N,W};g.scale.setScalar(1.25);return g}
function kid(){const q=shapes(),g=new THREE.Group(),coat=mat('#ff7aa2'),skin=mat('#c98a62'),leg=mat('#1d4657'),hat=mat('#ffe07a'),B=new THREE.Group();g.add(B);
const L=[-1,1].map(e=>put(g,q.box,leg,e*.15,.28,0,.2,.56,.24));put(B,q.cyl,coat,0,.9,0,.33,.75,.27);put(B,q.ball,skin,0,1.55,0,.3);put(B,q.ball,hat,0,1.65,-.02,.32,.24,.32);put(B,q.cyl,hat,0,1.62,.26,.22,.05,.2);put(B,q.box,mat('#a4493d'),-.0,.9,-.34,.4,.5,.2);
const A=new THREE.Group();A.position.set(.38,1.15,0);B.add(A);put(A,q.ball,coat,0,-.1,.1,.12,.2,.16);const pole=put(A,q.cyl,mat('#8a5a35'),0,-.05,.95,.04,1.7,.04);pole.rotation.x=Math.PI/2;const hoop=put(A,q.ring,mat('#ffffff'),0,-.05,2.15,.42);hoop.rotation.x=Math.PI/2;const bag=put(A,q.cone,mat('#ffffff',{transparent:true,opacity:.45,wireframe:true}),0,-.4,2.15,.4,.7,.4);bag.rotation.x=Math.PI;A.rotation.x=-.85;
g.userData={L,A,B};return g}
const sprite=(t,c)=>{const v=document.createElement('canvas');v.width=v.height=64;const x=v.getContext('2d');x.font='900 54px Nunito,sans-serif';x.textAlign='center';x.lineWidth=10;x.strokeStyle='#092c37';x.strokeText(t,32,52);x.fillStyle=c;x.fillText(t,32,52);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(v),depthTest:false}));s.scale.setScalar(.95);return s};
function world(a){const A=AREAS[a],q=shapes(),night=!A.sun;scene=new THREE.Scene();scene.background=new THREE.Color(A.sky);scene.fog=new THREE.Fog(A.sky,24,48);
scene.add(new THREE.HemisphereLight(night?'#8fb4ff':'#ffffff',A.ground,night?.62:.56));const s=new THREE.DirectionalLight(night?'#cfe0ff':'#fff0c8',night?.42:.55);s.position.set(-9,16,7);s.castShadow=true;s.shadow.mapSize.set(1024,1024);Object.assign(s.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:50});scene.add(s);
const flat=(r,c,y,x=0,z=0)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,40),mat(c));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m};
flat(70,a==='harbour'?'#3f9db5':night?'#1c4a50':'#5f9f55',-.03);flat(R0+1.4,A.ground,0);if(a!=='harbour'){const m=new THREE.Mesh(new THREE.RingGeometry(5.6,7.4,48),mat(night?'#54858a':'#e8d3a2'));m.rotation.x=-Math.PI/2;m.position.y=.012;m.receiveShadow=true;scene.add(m)}
const obs=[],grass=[],free=(r,min=4)=>{for(let i=0;i<60;i++){const t=rnd(0,7),d=rnd(min,R0-1.5),x=Math.sin(t)*d,z=Math.cos(t)*d;if(Math.hypot(x,z-13)>r+2.5&&[...obs,...grass].every(o=>Math.hypot(o.x-x,o.z-z)>o.r+r+1.1))return{x,z}}return null};
// centrepiece
if(a==='harbour'){put(scene,q.cyl,mat('#ffffff'),0,2.6,0,1.1,5.2,1.1);put(scene,q.cyl,mat('#e0524d'),0,2.4,0,1.13,1,1.13);put(scene,q.cyl,mat('#ffe07a',{emissive:'#b08a20'}),0,5.6,0,.8,.8,.8);put(scene,q.cone,mat('#e0524d'),0,6.4,0,1.1,1,1.1);obs.push({x:0,z:0,r:1.3,h:5})}
else{put(scene,q.cyl,mat('#c9cfd6'),0,.25,0,2.1,.5,2.1);put(scene,q.cyl,mat('#59b7d6'),0,.47,0,1.8,.1,1.8);put(scene,q.cyl,mat('#c9cfd6'),0,.95,0,.3,1.4,.3);put(scene,q.cyl,mat('#dfe4e8'),0,1.6,0,.8,.14,.8);obs.push({x:0,z:0,r:2.2,h:1.5})}
for(let i=0;i<8;i++){const r=a==='harbour'?1:.7,p=free(r);if(!p)continue;const o={...p,r,h:3};obs.push(o);
if(a==='harbour'){o.r=.95;for(let j=0;j<(i%2)+1;j++){const b=put(scene,q.box,mat(j?'#c98a4b':'#a4693d'),p.x,.7+j*1.2,p.z,1.4-j*.25,1.25,1.4-j*.25);b.rotation.y=rnd(0,3)}}
else if(night&&i%2){const m=mat('#24705f',{transparent:true});put(scene,q.low,m,p.x,.8,p.z,1.1,1.1,1.1);o.fade=[m];o.r=.95}
else{put(scene,q.cyl,mat('#7c4a35'),p.x,1,p.z,.24,2,.24);const m=mat(night?'#2c7f6b':pick(['#4f9b4c','#69ab52','#e58fa6']),{transparent:true});for(const[dx,y,dz,k]of[[0,3,0,1.45],[.7,2.4,.4,.95],[-.6,2.5,-.5,1]])put(scene,q.low,m,p.x+dx,y,p.z+dz,k);o.fade=[m]}}
for(let i=0;i<7;i++){const r=rnd(1.3,1.8),p=free(r,3.4);if(!p)continue;grass.push({...p,r});const blades=new THREE.InstancedMesh(q.cone,mat(A.grass),70),d=new THREE.Object3D();for(let j=0;j<70;j++){const t=rnd(0,7),e=Math.sqrt(Math.random())*r;d.position.set(p.x+Math.sin(t)*e,.42,p.z+Math.cos(t)*e);d.scale.set(.08,rnd(.7,1.15),.08);d.rotation.set(rnd(-.2,.2),0,rnd(-.2,.2));d.updateMatrix();blades.setMatrixAt(j,d.matrix)}blades.castShadow=true;scene.add(blades)}
for(let i=0;i<34;i++){const t=i/34*Math.PI*2,d=R0+1.1;if(a==='harbour')put(scene,q.cyl,mat('#7c4a35'),Math.sin(t)*d,.4,Math.cos(t)*d,.14,1.1,.14);else put(scene,q.low,mat(night?'#1f5f55':i%3?'#4a8f49':'#5a9f50'),Math.sin(t)*(d+.8),.45,Math.cos(t)*(d+.8),1.35,1,1.35)}
if(night){for(const[x,z]of[[-9,4],[9,4],[0,-10]]){put(scene,q.cyl,mat('#2b2f45'),x,1.3,z,.07,2.6,.07);put(scene,q.ball,mat('#fff0b0',{emissive:'#ffd970'}),x,2.7,z,.26);const l=new THREE.PointLight('#ffd98a',.9,9);l.position.set(x,2.6,z);scene.add(l);obs.push({x,z,r:.25,h:0})}}
return{obs,grass}}
const VIEW=s=>5.4+SP[s].r*.75;
function addBird(s,far,lost){let x,z,i=0;do{const t=rnd(0,7),d=rnd(4,14.5);x=Math.sin(t)*d;z=Math.cos(t)*d}while(i++<60&&(Math.hypot(x-G.p.x,z-G.p.z)<(far?9:7)||blocked(x,z,.6)));
if(s==='moss'&&G.grass.length){const h=pick(G.grass);if(Math.hypot(h.x-G.p.x,h.z-G.p.z)>6){x=h.x;z=h.z}}
const m=pigeon3(s),c=new THREE.Mesh(new THREE.CircleGeometry(VIEW(s),20,-Math.PI*5/6,Math.PI*2/3),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.4,depthWrite:false}));c.rotation.x=-Math.PI/2;c.position.y=.035;c.add(new THREE.LineLoop(new THREE.BufferGeometry().setAttribute('position',c.geometry.attributes.position),new THREE.LineBasicMaterial({color:'#092c37',transparent:true,opacity:.6})));scene.add(m,c);const q=sprite('?','#ffe07a'),e=sprite('!','#ff7aa2');q.visible=e.visible=false;scene.add(q,e);
const b={s,m,c,q,e,x,z,y:lost?0:7,a:rnd(0,7),st:lost?'walk':'land',t:2,al:0,sc:0,bl:0,k:rnd(0,3),lost,vx:0,vz:0};if(lost){const v=sprite('♥','#ff7aa2');v.scale.setScalar(.8);m.add(v);v.position.y=1.9}G.b.push(b);return b}
const blocked=(x,z,r)=>Math.hypot(x,z)>R0-r||G.obs.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+r);
const sees=(b,p)=>!G.obs.some(o=>{if(o.h<1)return false;const dx=p.x-b.x,dz=p.z-b.z,l=dx*dx+dz*dz,t=clamp(((o.x-b.x)*dx+(o.z-b.z)*dz)/l,0,1);return Math.hypot(b.x+dx*t-o.x,b.z+dz*t-o.z)<o.r*.85});
const turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*Math.min(1,k);
const note=(m,t=1.6)=>{G.msg=t;$('hudmsg').textContent=m};
function sparkle(x,y,z,c,n=12){for(let i=0;i<(calm()?4:n);i++){const m=put(scene,geo.bit,new THREE.MeshBasicMaterial({color:c}),x,y,z,1.6);G.fx.push({m,vx:rnd(-2,2),vy:rnd(1,4),vz:rnd(-2,2),t:rnd(.4,.9)})}}
function scare(b){if(b.st==='fly'||b.st==='gone')return;if(b.s==='prism'&&b.bl<2){b.bl++;sparkle(b.x,.6,b.z,'#ff8fb3',16);let i=0;do{const t=rnd(0,7),d=rnd(4,8);b.nx=b.x+Math.sin(t)*d;b.nz=b.z+Math.cos(t)*d}while(i++<40&&blocked(b.nx,b.nz,.6));b.x=b.nx;b.z=b.nz;b.al=.25;b.st='look';b.t=1.2;sparkle(b.x,.6,b.z,'#48b8d0',16);snd.magic();note('It blinked away!');return}
b.st='fly';b.t=0;b.sc++;b.e.visible=true;b.q.visible=false;const d=Math.hypot(b.x-G.p.x,b.z-G.p.z)||1;if(d<13)note({heard:touch()?'It heard your footsteps. Push the stick gently to creep':'It heard your footsteps. Hold Shift to creep',saw:'It saw you move. Freeze when it looks',near:'You were right in front of it. Try from behind'}[b.why]||'Something startled it',2.6);b.why='';b.vx=(b.x-G.p.x)/d*3.4;b.vz=(b.z-G.p.z)/d*3.4;b.a=Math.atan2(b.vx,b.vz);snd.scatter();sparkle(b.x,.6,b.z,SP[b.s].c,8);for(const o of G.b)if(o!==b&&Math.hypot(o.x-b.x,o.z-b.z)<(G.D.alarm?10:4))o.al=Math.min(.9,o.al+(G.D.alarm?.6:.3))}
function swing(){if(!G||G.over||G.cool>0||G.stun>0)return;G.swing=.42;G.cool=.85;G.hit=0;snd.swish()}
function strike(){G.hit=1;const p=G.p,fx=Math.sin(p.a),fz=Math.cos(p.a);let got=0;
for(const b of[...G.b]){if(b.st==='gone'||b.y>1.5)continue;const dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz);if(d<.8+G.D.net*.5||(d<2.35+G.D.net&&(dx*fx+dz*fz)/d>.76)){got++;catchIt(b);if(G.over)return}}
if(!got)for(const b of G.b)if(Math.hypot(b.x-p.x,b.z-p.z)<5.5)b.al+=.5}
function catchIt(b){drop(b);for(const o of G.b)if(o!==b&&Math.hypot(o.x-b.x,o.z-b.z)<5)o.al=Math.min(.95,o.al+.5);G.b=G.b.filter(x=>x!==b);sparkle(b.x,.7,b.z,SP[b.s].k,22);const r=G.on.caught(b.s,b.lost);if(r==='noroom'){snd.coo();note('No free perch, so you let it go',2.6);return}snd.win();G.got++;note(b.lost?`You found ${b.lost.name}!`:`Got one! ${SP[b.s].n}!`,2.4);if(r==='full'){note('Your loft is full!',2);G.time=Math.min(G.time,1.6)}hud()}
const drop=b=>{for(const o of[b.m,b.c,b.q,b.e])scene.remove(o);b.c.geometry.dispose()};
function toss(){if(!G||G.over||G.aim==null)return;const d=G.aim;G.aim=null;ring.visible=false;if(G.food<1)return;G.food--;const p=G.p,x=p.x+Math.sin(p.a)*d,z=p.z+Math.cos(p.a)*d,l=Math.hypot(x,z),k=l>R0-.7?(R0-.7)/l:1,g=new THREE.Group(),c=G.fancy?mat('#8fd8ff',{emissive:'#2a7aa0'}):mat('#e7b45e');for(let i=0;i<12;i++)put(g,geo.bit,c,rnd(-.4,.4),.05,rnd(-.4,.4),1.3);scene.add(g);G.seeds.push({g,x0:p.x,z0:p.z,x:x*k,z:z*k,t:0,left:9});hud()}
let ring,noise;
function bot(b,dt){const p=G.p,P=SP[b.s],q=G,dx=p.x-b.x,dz=p.z-b.z,d=Math.hypot(dx,dz),toMe=Math.atan2(dx,dz);b.t-=dt;b.k+=dt;let sp=0,peck=0,ghost=0;
if(b.st==='fly'){b.t+=dt*2;b.y+=dt*(3+b.t*3);b.x+=b.vx*dt*1.6;b.z+=b.vz*dt*1.6;if(b.t>.9)b.e.visible=false;if(b.y>10){if(b.sc>=(b.lost?4:2)){b.st='gone';return}let i=0;do{const t=rnd(0,7),e=rnd(3,14);b.x=Math.sin(t)*e;b.z=Math.cos(t)*e}while(i++<60&&(Math.hypot(b.x-p.x,b.z-p.z)<8||blocked(b.x,b.z,.6)));b.st='land';b.y=9;b.al=.2}}
else if(b.st==='land'){b.y-=dt*4.5;if(b.y<=0){b.y=0;b.st='peck';b.t=rnd(1.5,3)}}
else{
let f=null,fd=(b.s==='city'?14:8)*(q.fancy?1.35:1);for(const s of q.seeds)if(s.t>=1){const e=Math.hypot(s.x-b.x,s.z-b.z);if(e<fd){fd=e;f=s}}
const hearK={moon:2.1,cloud:.55,ember:1,ghost:1.1}[b.s]||1;let gain=0;const loud=d<q.noise*hearK;if(loud)gain+=3.1*(1.3-d/(q.noise*hearK));
const asleep=b.s==='moon'&&b.st!=='look';ghost=b.s==='ghost'&&b.k%6>3.6;peck=(b.st==='peck'||asleep)&&b.al<.45;const range=VIEW(b.s)*(peck?.42:1)*(b.s==='moss'?.8:1),cone=Math.cos(b.a-toMe);
if(!asleep&&!ghost&&d<range&&cone>.5&&!(q.hid&&q.slow)&&sees(b,p))gain+=q.moving?(1.5-d/range*.7)*(q.slow?1.25:3)*(.9+P.r*.14):d<1.3?.7:0;
if(b.lost)gain*=.6;if(gain)b.why=loud?'heard':q.moving?'saw':'near';b.al=clamp(b.al+(gain?gain*q.D.see*(q.D.time-q.time<4?.4:1):-.34)*dt,0,1.1);
if(b.al>=1)return scare(b);
if(b.al>.45&&b.st!=='look'){b.st='look';b.t=1.5;snd.hm()}
if(b.st==='look'){if(gain||b.al>.4)b.a=turn(b.a,toMe,dt*(loud?3.4:1.6));if(b.t<=0&&b.al<.3){b.st='peck';b.t=rnd(1.2,2.4)}}
else if(f&&!asleep){if(fd<.55){b.st='peck';b.t=.6;f.left-=dt}else{b.st='walk';b.a=turn(b.a,Math.atan2(f.x-b.x,f.z-b.z),dt*6);sp=b.s==='ember'?2.6:1.7}}
else if(asleep){b.st='peck'}
else{if(b.t<=0){const r=Math.random();if(b.st==='peck'||b.st==='look'){b.st='walk';b.t=rnd(1,2.4);b.goal=b.a+rnd(-2,2)}else if(r<.72){b.st='peck';b.t=rnd(1.6,3.2)-P.r*.15}else{b.st='look';b.t=rnd(.8,1.5);b.al=Math.max(b.al,.0)}if(b.s==='cloud'){b.st='walk'}}
if(b.st==='walk'){b.a=turn(b.a,b.goal??b.a,dt*3);sp={ember:3.2,gold:3,cloud:.8,moss:.6}[b.s]||1.15}}
if(sp){const nx=b.x+Math.sin(b.a)*sp*dt,nz=b.z+Math.cos(b.a)*sp*dt;if(blocked(nx,nz,.5)){b.goal=b.a=b.a+rnd(1.6,3.2)}else{b.x=nx;b.z=nz}}
if(b.s==='storm'){const c=b.k%6.5;b.m.rotation.z=c>5.4?Math.sin(b.k*60)*.07:0;if(c<dt){const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:'#ffe257',transparent:true,opacity:.95,side:2}));m.rotation.x=-Math.PI/2;m.position.set(b.x,.08,b.z);scene.add(m);q.zaps.push({m,x:b.x,z:b.z,r:.5});if(d<9)snd.zap()}}
if(b.s==='gold'&&b.st==='walk'&&b.k>2.2){b.k=0;const m=put(scene,geo.cyl,mat('#ffe07a',{emissive:'#8a6000'}),b.x,.25,b.z,.2,.05,.2);m.rotation.x=1.2;q.coins.push({m,x:b.x,z:b.z,t:12})}}
const U=b.m.userData;b.m.position.set(b.x,b.y+(b.s==='cloud'?.35+Math.sin(b.k*2)*.12:sp?Math.abs(Math.sin(b.k*9))*.07:0),b.z);b.m.rotation.y=b.a;U.N.rotation.x+=((b.y>0?.2:asleepPose(b)?.9:peck?1.15+Math.sin(b.k*9)*.35:b.st==='look'?-.12:0)-U.N.rotation.x)*Math.min(1,dt*12);
const fl=b.y>0?Math.sin(b.k*34)*1.1+.6:0;U.W[0].rotation.z=-fl;U.W[1].rotation.z=fl;
if(b.s==='ghost'){const o=ghost?.07:.8;b.m.traverse(n=>{if(n.material&&n.isMesh){n.material.opacity+=(o-n.material.opacity)*Math.min(1,dt*6);n.castShadow=false}})}
b.c.visible=b.y===0&&!ghost&&!asleepPose(b);b.c.position.x=b.x;b.c.position.z=b.z;b.c.rotation.z=b.a;b.c.scale.setScalar(peck?.42:b.s==='moss'?.8:1);b.c.material.color.set(b.al>.45?'#ff3d58':'#ffffff');b.c.material.opacity=(AREAS[G.area].sun?.4:.24)+b.al*.25;
b.q.visible=b.al>.45&&b.y===0;for(const s of[b.q,b.e])s.position.set(b.x,b.y+2.3,b.z)}
const asleepPose=b=>b.s==='moon'&&b.st==='peck'&&b.al<.45;
function step(dt){const q=G,p=q.p;q.time-=dt;q.cool-=dt;q.stun-=dt;if((q.msg-=dt)<=0)$('hudmsg').textContent='';
let ix=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+q.jx,iz=(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0)+q.jz,l=Math.hypot(ix,iz);const slow=q.creep||keys.ShiftLeft||keys.ShiftRight||(q.joy&&l<.62);if(l>1){ix/=l;iz/=l}
if(q.stun>0||q.swing>0)ix=iz=0;l=Math.hypot(ix,iz);const top=slow?1.75:4.2,aim=l>.12;if(aim){p.a=turn(p.a,Math.atan2(ix,iz),dt*14);ix=ix/l*top;iz=iz/l*top}else ix=iz=0;
const ice=q.b.some(b=>b.s==='frost'&&b.y===0&&Math.hypot(b.x-p.x,b.z-p.z)<4.2),k=Math.min(1,dt*(ice?1.6:14));p.vx+=(ix-p.vx)*k;p.vz+=(iz-p.vz)*k;const v=Math.hypot(p.vx,p.vz);
for(const[ax,vx]of[['x',p.vx],['z',p.vz]]){const o=p[ax];p[ax]+=vx*dt;if(blocked(p.x,p.z,.38))p[ax]=o}
q.moving=v>.35;q.slow=!!slow||!q.moving;q.noise=!q.moving?0:slow?1.3:6.6;q.hid=q.grass.some(g=>Math.hypot(g.x-p.x,g.z-p.z)<g.r);
if(q.moving&&!slow&&Math.floor(q.time*4)!==Math.floor((q.time+dt)*4))hissStep();
if(q.aim!=null){q.aim=Math.min(10,q.aim+dt*6);ring.visible=true;ring.position.set(p.x+Math.sin(p.a)*q.aim,.06,p.z+Math.cos(p.a)*q.aim)}
if(q.swing>0){q.swing-=dt;if(!q.hit&&q.swing<.27)strike();if(q.over)return}
for(const s of q.seeds){if(s.t<1){s.t=Math.min(1,s.t+dt*1.8);s.g.position.set(s.x0+(s.x-s.x0)*s.t,Math.sin(s.t*Math.PI)*2.2+(1-s.t),s.z0+(s.z-s.z0)*s.t);if(s.t>=1){snd.seed();for(const b of q.b)if(b.y===0&&Math.hypot(b.x-s.x,b.z-s.z)<1.1)b.al+=.55}}s.g.children.forEach((m,i)=>m.visible=i<s.left/9*12)}
q.seeds=q.seeds.filter(s=>s.left>0||(scene.remove(s.g),false));
for(const z of q.zaps){z.r+=dt*7;z.m.scale.setScalar(z.r);z.m.material.opacity=1-z.r/8.5;const d=Math.hypot(z.x-p.x,z.z-p.z);if(!z.done&&z.r>d){z.done=1;if(q.moving&&z.r<7.5){q.stun=1.2;note('Zapped! Stand still when the ring passes');snd.bump()}}}q.zaps=q.zaps.filter(z=>z.r<8.5||(scene.remove(z.m),false));
for(const c of q.coins){c.t-=dt;c.m.rotation.z+=dt*4;if(Math.hypot(c.x-p.x,c.z-p.z)<.9){c.t=0;q.on.coin(3);snd.coin();hud()}}q.coins=q.coins.filter(c=>c.t>0||(scene.remove(c.m),false));
for(const f of q.fx){f.t-=dt;f.vy-=9*dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt}q.fx=q.fx.filter(f=>f.t>0||(scene.remove(f.m),f.m.material.dispose(),false));
for(const b of[...q.b])bot(b,dt);q.b=q.b.filter(b=>b.st!=='gone'||(b.lost&&note(`${b.lost.name} flew off. Try again another visit.`,3),drop(b),false));
q.next-=dt;if(q.next<=0){q.next=q.b.length?q.D.spawn:8;if(q.b.length<4&&q.time>12)addBird(q.roll(),1)}
const U=q.kid.userData,w=q.moving?Math.sin(q.time*(slow?8:15))*.5:0;q.kid.position.set(p.x,0,p.z);q.kid.rotation.y=p.a;U.L[0].rotation.x=w;U.L[1].rotation.x=-w;U.B.position.y+=((slow?-.2:0)-U.B.position.y)*.2;U.B.rotation.x+=((slow?.28:0)-U.B.rotation.x)*.2;U.B.rotation.z=q.stun>0?Math.sin(q.time*50)*.1:0;const sw=q.swing>0?1-q.swing/.42:0;U.A.rotation.x=q.swing>0?-1.3+Math.sin(Math.min(1,sw*1.7)*Math.PI/2)*1.75:-.85;
noise.visible=q.moving;noise.position.set(p.x,.05,p.z);const ns=noise.scale.x+(q.noise-noise.scale.x)*.25;noise.scale.setScalar(Math.max(.01,ns));noise.material.color.set(slow?'#ffffff':'#ff9fba');
const far=clamp(1.3/(innerWidth/innerHeight),1,1.65),cx=p.x*.86,cz=p.z*.86;cam.position.lerp(new THREE.Vector3(cx,10.2*far,cz+9.8*far),Math.min(1,dt*5));cam.lookAt(cam.position.x,0,cam.position.z-9.8*far-2.6);
for(const o of q.obs)if(o.fade){const hide=o.z>p.z-.4&&o.z<p.z+5&&Math.abs(o.x-p.x)<2;for(const m of o.fade)m.opacity+=((hide?.28:1)-m.opacity)*.15}
if(Math.ceil(q.time)!==q.shown){q.shown=Math.ceil(q.time);hud()}if(q.time<=0)finish()}
const hissStep=()=>hiss(0,.05,280,.12);
function hud(){$('hudl').textContent=`${Math.max(0,Math.ceil(G.time))} seconds left`;$('hudr').textContent=`Food ${G.food}, caught ${G.got}`;$('throwb').disabled=G.food<1}
function finish(){if(!G||G.over)return;G.over=1;const f=G.on.end,n=G.got,early=G.D.time-G.time<15&&!n;Park.stop();f(n,early)}
function loop(t){if(!G)return;if(Park.paused){last=t;raf=requestAnimationFrame(loop);return}const dt=Math.min(.045,(t-last)/1000||0);last=t;step(dt);if(!G)return;ren.render(scene,cam);raf=requestAnimationFrame(loop)}
function size(){if(!ren||!G)return;const c=$('c3').getBoundingClientRect();ren.setPixelRatio(Math.min(1.75,devicePixelRatio||1));ren.setSize(c.width,c.height,false);cam.aspect=c.width/c.height;cam.updateProjectionMatrix()}
Park.start=(area,fancy,lost,on,D=DIFF.medium,must='')=>{if(typeof THREE==='undefined')return false;try{if(!ren){ren=new THREE.WebGLRenderer({canvas:$('c3'),antialias:true});ren.shadowMap.enabled=true}}catch{return false}
const w=world(area);cam=new THREE.PerspectiveCamera(44,1,.1,90);G=Park.G={...w,p:{x:0,z:13,a:Math.PI,vx:0,vz:0},b:[],seeds:[],zaps:[],coins:[],fx:[],time:D.time,D,food:fancy?6:5,fancy,area,got:0,cool:0,stun:0,swing:0,aim:null,jx:0,jz:0,next:D.spawn,msg:0,on,noise:0,moving:false,slow:true};
const odds={...AREAS[area].w};if(fancy)for(const k in odds)odds[k]*=SP[k].r>=3?3:SP[k].r===2?2:SP[k].r?1:.45;G.roll=()=>weighted(odds);
const flat=(r0,r1,c,o)=>{const m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,40),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;scene.add(m);m.visible=false;return m};ring=flat(.45,.65,'#ffe07a',.95);noise=flat(.94,1,'#ffffff',.65);
G.kid=kid();scene.add(G.kid);for(let i=0;i<4;i++)addBird(G.roll());if(must)addBird(must);if(lost)addBird(lost.s,0,lost);G.b.forEach(b=>{if(b.st==='land'){b.y=0;b.st='peck'}});cam.position.set(0,12,24);for(const k in keys)delete keys[k];size();hud();
Park.paused=false;note(lost?`${lost.name} is here somewhere, under a pink heart.`:must?`Someone saw a ${SP[must].n} here today!`:(touch()?'Push the stick gently to creep. Stay out of the white shapes!':'Arrow keys walk. Hold Shift to creep. Stay out of the white shapes!'),7);last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);return true};
Park.stop=()=>{cancelAnimationFrame(raf);if(scene)scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});G=Park.G=null};
Park.step=step;Park.quit=()=>finish();Park.swing=swing;Park.aim=()=>{if(G&&G.food>0&&G.aim==null)G.aim=2};Park.toss=toss;Park.blur=()=>{for(const k in keys)delete keys[k];if(G){G.jx=G.jz=0;G.aim=null;ring.visible=false}};
Park.key=(c,on)=>{keys[c]=on;if(on&&c==='KeyC'&&G){G.creep=!G.creep;note(G.creep?'Creeping. Press C to walk':'Walking. Press C to creep',1.4)}};Park.stick=(x,z)=>{if(G){G.jx=x;G.jz=z;G.joy=!!(x||z)}};addEventListener('resize',size);}
