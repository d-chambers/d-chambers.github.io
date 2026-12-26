// Shared data, helpers, bird art and sound. Plain scripts, so the game also opens straight from disk.
"use strict";
const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const weighted=o=>{const e=Object.entries(o);let x=Math.random()*e.reduce((a,[,w])=>a+w,0);for(const[k,w]of e)if((x-=w)<=0)return k;return e[0][0]};
const RAR=['Common','Uncommon','Rare','Epic','Legendary'],PRICE=[40,90,200,450,1000],ODDS=[46,30,15,7,2];
// kind = race magic. cond = the sort of letter this pigeon is best at. trick = how it behaves in the park.
const SP={
city:{n:'Crumbwizard',r:0,c:'#93a1b8',w:'#6d7b95',k:'#38b89a',pow:'Crumb rush',kind:'dash',cond:'busy',d:'Looks ordinary. Can sense a sandwich three streets away.',trick:'Greedy. It comes to food from far away.'},
moss:{n:'Mossback',r:0,c:'#86ad63',w:'#5b8046',k:'#d9e87a',pow:'Second spring',kind:'rest',cond:'woods',d:'Tiny leaves grow wherever it naps.',trick:'Hard to spot in tall grass.'},
cloud:{n:'Puffcloud',r:0,c:'#f4f8fb',w:'#c5dae6',k:'#9fd6ee',pow:'Tailwind',kind:'dash',cond:'fragile',d:'Mostly fluff. Weighs less than a letter.',trick:'Never stops drifting, but hears badly.'},
ember:{n:'Emberwing',r:1,c:'#e8653f',w:'#b03a2e',k:'#ffd257',pow:'Afterburner',kind:'dash',cond:'snow',d:'Warm to hold and very good at toast.',trick:'Dashes about. Food slows it down.'},
frost:{n:'Frostfeather',r:1,c:'#a6dcf0',w:'#5fa9cd',k:'#ffffff',pow:'Cold snap',kind:'slow',cond:'cold',d:'Leaves little snowflake footprints.',trick:'The ground near it is slippery ice.'},
storm:{n:'Thundercoo',r:2,c:'#4b587c',w:'#303a5a',k:'#ffe257',pow:'Lightning dash',kind:'dash',cond:'storm',d:'Its coo rattles windows.',trick:'Sends out a shock ring. Stand still as it passes.'},
moon:{n:'Moonglow',r:2,c:'#d8d5ee',w:'#8f8cc0',k:'#fff3b0',pow:'Moonrest',kind:'rest',cond:'night',d:'Never gets lost at night.',trick:'Asleep, with very sharp hearing. Sneak all the way.'},
ghost:{n:'Boo-geon',r:3,c:'#d9fff2',w:'#93dcc7',k:'#ffffff',pow:'Walk through walls',kind:'blink',cond:'locked',d:'Takes shortcuts nobody else can.',trick:'Fades away, then comes back.'},
gold:{n:'Goldencoo',r:3,c:'#f6c33c',w:'#cb8c1d',k:'#fff2ad',pow:'Golden luck',kind:'gold',cond:'royal',d:'Coins seem to roll towards it.',trick:'Quick, and drops coins as it runs.'},
prism:{n:'Rainbow royal',r:4,c:'#ff8fb3',w:'#48b8d0',k:'#ffe07a',pow:'Prism leap',kind:'blink',cond:'any',d:'The rarest pigeon of all. It knows it, too.',trick:'Blinks away twice before it gives up.'}};
const POW={dash:'a burst of speed that smashes through obstacles',slow:'slows every rival',rest:'full stamina and free climbing for a while',blink:'a jump ahead, straight through anything',gold:'extra speed, and every ring pays coins'};
const COND={busy:'Busy streets',woods:'Deep woods',fragile:'Fragile',snow:'Snowy pass',cold:'Keep it cold',storm:'Stormy skies',night:'Night flight',locked:'Locked tower',royal:'Royal post'};
const AREAS={
park:{n:'Old Park',cost:0,d:'Sleepy lawns and a fountain.',w:{city:30,moss:26,cloud:22,ember:14,frost:5,storm:3},ground:'#7dba64',sky:'#9fdbe0',grass:'#4f9447',sun:1},
harbour:{n:'Windy Harbour',cost:150,d:'Crates to hide behind, and stormier birds.',w:{cloud:18,ember:14,frost:28,storm:22,gold:7,city:8,ghost:3},ground:'#d9b98a',sky:'#86c5d8',grass:'#a9a452',sun:1},
garden:{n:'Moonlit Garden',cost:600,d:'Night-time hedges where the rarest pigeons nest.',w:{moon:34,ghost:20,gold:16,storm:12,moss:10,prism:8},ground:'#2f6b66',sky:'#17324f',grass:'#1f4f55',sun:0}};
const CUPS=[
{n:'Rooftop sprint',w:{spd:1},need:3,wait:75,say:'Any racer can do well.',skill:'speed',fee:5,win:[30,14,6,0],len:6200,gap:570,v:[235,252],xp:35,kinds:['roof','balloon'],sky:['#4fb3bf','#ffd3a8']},
{n:'City dash',w:{spd:.8,mag:.2},need:5.6,wait:100,say:'Speed counts most.',skill:'speed',fee:15,win:[75,34,14,0],len:8200,gap:420,v:[269,289],xp:50,kinds:['roof','balloon','crane'],sky:['#e8785f','#ffd98f']},
{n:'Moonlit grand prix',w:{mag:.6,spd:.4},need:7.4,wait:125,say:'Magic counts most.',skill:'magic',fee:40,win:[160,72,30,0],len:9800,gap:380,v:[296,316],xp:75,kinds:['roof','balloon','crane','hawk'],sky:['#122b4a','#3f7f97'],night:1},
{n:'Storm crown',w:{smt:.6,spd:.4},need:8.4,wait:150,say:'Smarts count most.',skill:'smarts',fee:90,win:[340,145,60,0],len:11200,gap:345,v:[309,327],xp:110,kinds:['roof','crane','hawk','cloud','balloon'],sky:['#2b3b4c','#7d95a0'],night:1,rain:1},
{n:'Festival flight',need:9,wait:180,say:'Speed, magic and smarts all count.',skill:'all-round skill',w:{spd:.34,mag:.33,smt:.33},fee:0,win:[2000,0,0,0],len:12400,gap:370,v:[283,298],champ:331,xp:150,kinds:['roof','balloon','crane','hawk'],sky:['#1d2350','#c4587e'],night:1,fest:1}];
const NAMES='Biscuit Pip Waffles Coo-per Pebble Marmalade Dumpling Professor Tuppence Sprocket Noodle Clementine Bagel Figaro Duchess Peanut Admiral Crumpet Olive Zephyr Button Mango Gus Truffle Pickle Juniper Tater Maple Doodle Rhubarb Comet Toffee'.split(' ');
const LET=[['Baker Juno','the lighthouse','The sourdough has started talking. Please advise.','storm'],['A small dragon','Grandma','I ate all my soup. I also ate the bowl.','snow'],['The clockmaker','City Hall','The big clock is eight minutes shy today.','busy'],['Wizard Osric','the house next door','Sorry about your shed. It will be a shed again by Friday.','fragile'],['Captain Bell','the harbour','Home by supper. Bringing a squid. A polite one.','storm'],['The librarian','the moon','Your book is four hundred years overdue.','night'],['A shy knight','the florist','The daisies were for you.','woods'],['Chef Pim','the market','Send forty turnips. Do not ask.','busy'],['The Queen','the best baker in town','One bun. Top secret.','royal'],['The ice cream van','the beach','One scoop enclosed. Please hurry.','cold'],['A princess','the tallest tower','Rope ladder to follow. Bring snacks.','locked'],['An owl','another owl','Who?','night'],['Old Oak','Young Oak','Stand up straight, dear.','woods'],['The glassblower','the museum','This one is a teapot. Probably.','fragile'],['A snowman','the weather office','Is it true about spring?','cold'],['The King','the Queen','Did you take my bun?','royal'],['A yeti','the barber','Just a trim this time.','snow'],['The wizard school','the locksmith','We have turned all the keys into newts.','locked']];
const WHO=['The Queen','Professor Plume','The Mayor','A travelling circus','The Duke of Crumbs','A famous painter','The Pigeon Society','Captain Bell'];
const DECO={flowers:{n:'Flower boxes',cost:150,d:'The loft stays tidy twice as long.'},lights:{n:'String lights',cost:400,d:'Pigeons stay cheerful twice as long.'},vane:{n:'Weather vane',cost:900,d:'Letters are 6% more likely to arrive.'},roof:{n:'Golden roof',cost:2500,d:'Race prizes are 15% bigger.'}};

// riv = rival speed, hit = speed kept after a bump, see = how alert wild pigeons are, net = extra reach, miss = chance of getting lost, cost = landmark prices
const DIFF={
easy:{n:'Easy',skill:1,pay:1,d:'Calm pigeons, gentle rivals, longer lives and cheaper landmarks.',riv:.92,hit:.65,ring:1.4,see:.5,net:.5,time:115,miss:.15,spawn:14,life:1.3,gym:1.3,visits:9,cost:.6,ease:.02},
medium:{n:'Medium',skill:1,pay:1,d:'A fair challenge. A good place to start.',riv:.97,hit:.52,ring:1.15,life:1,gym:1,see:.6,net:.22,time:100,miss:.3,spawn:24,visits:6,cost:1,ease:.025},
hard:{n:'Hard',skill:1,pay:1,d:'Sharp-eyed pigeons, fast rivals, shorter careers and pricey landmarks.',riv:1.005,hit:.42,ring:1,life:.85,gym:.8,see:1.12,net:0,time:85,miss:1,spawn:24,visits:3,cost:1.3,ease:0},
expert:{n:'Expert',d:'For grown-ups. Only clever flying wins, wild pigeons warn each other, and rivals improve each time you beat them.',climb:.008,skill:2.2,pay:.85,riv:1.1,hit:.4,ring:.95,life:.85,gym:.62,see:1.35,alarm:1,net:0,time:85,miss:1.1,spawn:24,visits:3,cost:1.2,ease:0}};
// Landmarks are the way to win: each needs something done and a lot of coins
const LAND={
clock:{n:'Clock Tower',cost:2500,d:'Its bell once called every messenger home.',need:'Deliver 8 Clock Tower letters',max:8,x:300},
stadium:{n:'Racing Stadium',cost:4000,d:'Its lamps guided racers through the dark.',need:'Win all four races',max:4,x:492},
aviary:{n:'Royal Aviary',cost:4500,d:'Every kind of magic pigeon once lived here.',need:'Find all 10 kinds of pigeon',max:10,x:700},
fountain:{n:'Old Fountain',cost:3500,d:'It runs on the magic of wise old birds.',need:'Raise 3 pigeons to level 8',max:3,x:880}};
const GEAR={
goggles:{n:'Racing goggles',cost:220,d:'Flies 4% faster in races.'},
charm:{n:'Star charm',cost:320,d:'Rings charge race magic a third faster.'},
scarf:{n:'Cosy scarf',cost:180,d:'Races and letters use a third less energy.'},
satchel:{n:'Big satchel',cost:200,d:'Letters pay 25% more.'},
compass:{n:'Brass compass',cost:260,d:'Letters are 10% more likely to arrive.'},
bell:{n:'Lucky bell',cost:300,d:'Half as likely to go missing.'}};
const WEAR={
goggles:'<g fill="#8fe3ff" fill-opacity=".65" stroke="#48243a" stroke-width="3"><path d="M80 21L91 22" /><circle cx="98" cy="23" r="8"/></g>',
charm:'<path d="M95 50l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffe07a" stroke="#a86f12" stroke-width="1.5"/>',
scarf:'<path d="M70 41Q86 56 103 43L101 53Q86 63 68 50Z" fill="#e0524d"/><path d="M76 52l-7 20 10 2 6-18z" fill="#c23c3c"/>',
satchel:'<path d="M74 40L52 70" stroke="#7c4a35" stroke-width="3"/><path d="M40 64h26v18H40z" fill="#a4693d"/><path d="M40 64h26l-13 11z" fill="#c98a4b"/>',
compass:'<circle cx="94" cy="58" r="8" fill="#fff" stroke="#c98a1d" stroke-width="3"/><path d="M94 52l3 6h-6z" fill="#e0524d"/>',
bell:'<path d="M86 62q0-13 8-13t8 13l3 4H83z" fill="#ffd257" stroke="#a86f12" stroke-width="1.5"/><circle cx="94" cy="68" r="2.5" fill="#a86f12"/>'};
const EXTRA={
city:'<path d="M84 14L103 7 101-12Z" fill="#355a86"/><circle cx="98" cy="2" r="2.5" fill="#ffe07a"/>',
moss:'<path d="M94 15C86 6 88-3 96-8 101 1 100 8 94 15ZM95 15C102 7 109 6 113 7 111 14 104 18 95 15Z" fill="#4e9a45"/>',
cloud:'<g fill="#fff"><circle cx="86" cy="13" r="8"/><circle cx="96" cy="8" r="10"/><circle cx="105" cy="14" r="7"/></g>',
ember:'<path d="M85 18C80 6 90 4 89-9 98-3 98 2 101-3 107 7 106 13 103 18Z" fill="#ff9d2e"/><path d="M90 18C89 9 95 8 95 0 101 8 101 13 99 18Z" fill="#ffe07a"/>',
frost:'<path d="M85 18L83 2 92 13 96-8 100 13 108 3 104 19Z" fill="#e8faff" stroke="#5fa9cd" stroke-width="1.5"/>',
storm:'<path d="M98-11L86 5h8L89 18 106 1h-8L104-11Z" fill="#ffe257"/>',
moon:'<path d="M103-9A13 13 0 1 0 107 11 11 11 0 0 1 103-9Z" fill="#fff3b0"/>',
ghost:'<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M6 82q8-7 15 0t15 0"/><path d="M0 92q8-7 15 0t15 0"/></g>',
gold:'<path d="M84 16L81-3 90 5 96-9 102 5 110-2 107 17Z" fill="#fff2ad" stroke="#cb8c1d" stroke-width="2"/>',
prism:'<g fill="none" stroke-width="5"><path d="M80 14a17 17 0 0 1 34 0" stroke="#ff5d5d"/><path d="M85 14a12 12 0 0 1 24 0" stroke="#ffd257"/><path d="M90 14a7 7 0 0 1 14 0" stroke="#3fc48c"/></g>'};
// Ageing. life is the age in years when each kind usually retires. Only the things a pigeon does make it older
const LIFE={city:12,moss:17,cloud:12,ember:9,frost:16,storm:10,moon:15,ghost:18,gold:12,prism:14},YEARS={race:.3,mail:.22,gym:.18,egg:.4};
const spanOf=s=>+(LIFE[s]*rnd(.9,1.1)).toFixed(1);
// Well fed, happy pigeons age at about two thirds of the pace of hungry, sad ones
const pace=b=>1.3-.6*(b.food+b.mood)/200;
const elder=b=>b.age>=b.span*.8,stage=b=>b.age<b.span*.25?'Young':elder(b)?'Elder':'Grown-up';
// What a pigeon would like to do when it retires: its own leaning, nudged by the life it leads
const DREAM={coach:{n:'becoming a gym coach',did:'become a gym coach'},nest:{n:'a quiet nest full of chicks',did:'settle down and raise chicks'},country:{n:'a cottage in the countryside',did:'fly off to a cottage in the countryside'}};
function dream(b){const l=b.life,t=l.race+l.mail+l.gym+l.egg*4+6,w={coach:(l.race*.4+l.gym)/t,nest:l.egg*15/t,country:l.mail*.55/t};w[b.lean]+=.52;return Object.keys(w).sort((x,y)=>w[y]-w[x])[0]}
const POST=['The barley is tall and nobody is in a hurry.','I have taught the sheep to coo. They are not very good.','There is a duck here who says she knows you.','I had a nap, and then another nap. Lovely.','The stars are very big out here.','I won the village cake contest. I ate the cake.','A scarecrow and I are now best friends.','I tell the lambs about our adventures every night.'];
let uid=0;
// o.fly tucks the legs and flaps, o.sad droops, o.wing fixes the wing's vertical scale for canvas frames
// o.old adds an elder's white brows and reading glasses
// o.mix paints a hatched pigeon's wings and collar in its other parent's colours, o.gear dresses it
function bird(s,o={}){const m=SP[o.mix],p=m?{...SP[s],w:m.w,k:m.k}:SP[s],i='b'+uid++;return `<svg xmlns="http://www.w3.org/2000/svg" class="bird ${o.fly?'fly':''} ${o.sad?'sad':''}" viewBox="-4 -14 128 112" ${o.wing!=null?'width="256" height="224"':''} aria-hidden="true" ${s==='ghost'?'opacity=".85"':''}><clipPath id="${i}"><path d="M16 60C22 36 48 31 66 35 82 38 96 40 101 46 101 70 80 87 56 85 34 84 18 74 16 60Z"/></clipPath>
${o.fly?'':'<g class="legs" fill="none" stroke="#f0647f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M54 82v13h7M67 82v13h7"/></g>'}<path d="M26 54L-2 48 1 65 28 70Z" fill="${p.w}"/>
<g clip-path="url(#${i})"><path d="M0 0H124V98H0Z" fill="${p.c}"/><path d="M10 70Q58 88 106 58V98H10Z" fill="${p.w}" opacity=".5"/></g>
<g class="head"><path d="M68 40C74 34 78 27 80 21 83 11 97 9 104 17 110 24 107 33 104 39 102 44 102 48 100 56 88 62 72 54 68 40Z" fill="${p.c}"/><path d="M75 34Q88 45 104 38 102 46 101 55 86 60 70 46 70 39 75 34Z" fill="${p.k}" opacity=".85"/><path d="M107 25L121 30 107 33Z" fill="#3b3340"/><circle cx="107" cy="25" r="3.4" fill="#fff"/><circle cx="97" cy="23" r="5.4" fill="#ff9d2e"/><circle cx="98" cy="23" r="3" fill="#17121b"/><circle cx="99" cy="22" r="1" fill="#fff"/><path class="lid" d="M91 23a6 6 0 0 1 12 0z" fill="${p.w}"/>${EXTRA[s]}${o.old?'<path d="M88 13q8-6 17 0" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>'+(o.gear==='goggles'?'':'<path d="M89 24L74 20" stroke="#7c4a35" stroke-width="2.5"/><circle cx="98" cy="24" r="8.5" fill="#fff" fill-opacity=".18" stroke="#7c4a35" stroke-width="2.5"/>'):''}</g>
<g class="wing" ${o.wing!=null?`transform="translate(0 46) scale(1 ${o.wing}) translate(0 -46)"`:''}><path d="M20 56C32 39 58 41 71 52 66 72 38 78 20 56Z" fill="${p.w}"/><path d="M33 62l8-14M44 66l9-17" stroke="${p.k}" stroke-width="4" stroke-linecap="round"/></g>${WEAR[o.gear]||''}</svg>`.replace(o.wing!=null?/<path class="lid"[^>]*>/:/$^/,'')}

// All sound is generated here, so there are no audio files to load
let AC=null,muted=false;try{muted=localStorage.getItem('pigeon-city-mute')==='1'}catch{}
function tone(f,at,d,type='sine',v=.12,f2=f){if(muted||!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02)}
function hiss(at,d,f,v=.1){if(muted||!AC)return;const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(AC.destination);s.start(AC.currentTime+at)}
const snd={coo(){tone(330,0,.16,'sine',.13,390);tone(400,.17,.34,'sine',.13,300)},coin(){tone(990,0,.07,'square',.035);tone(1320,.07,.18,'square',.035)},flap(){hiss(0,.09,700,.16)},scatter(){for(let i=0;i<5;i++)hiss(i*.07,.08,650+i*90,.22)},swish(){hiss(0,.18,1700,.2)},seed(){for(let i=0;i<4;i++)tone(rnd(1500,2300),.03*i,.03,'triangle',.05)},
hm(){tone(240,0,.18,'triangle',.12,330)},bump(){tone(150,0,.2,'square',.06,60);hiss(0,.12,300,.25)},ring(n=0){tone(620*Math.pow(1.06,Math.min(n,14)),0,.13,'triangle',.09)},zap(){tone(1400,0,.28,'sawtooth',.05,120)},magic(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.06,.25,'triangle',.09))},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.12,.28,'triangle',.12))},lose(){tone(392,0,.25,'triangle',.1);tone(311,.22,.4,'triangle',.1)},beep(){tone(520,0,.12,'triangle',.1)},go(){tone(1040,0,.35,'triangle',.12)}};
addEventListener('pointerdown',wake,true);addEventListener('keydown',wake,true);
function wake(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch{}}
const touch=()=>matchMedia('(pointer:coarse)').matches;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// Care powers magic: an unhappy pigeon flies a little slower and has much weaker magic
const flyMood=b=>.9+.1*b.mood/100,magicMood=b=>.6+.4*b.mood/100;
