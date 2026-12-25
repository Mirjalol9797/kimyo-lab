/* 1.3-mavzu. Suvning qattiqligini sovun eritmasi bilan aniqlash */
LAB({id:'suv-qattiqligi',bob:1,mavzu:'1.3',title:'Жёсткость воды',text:'Сравните четыре вида воды с помощью мыльного раствора: какая самая жёсткая?',
 icon:'<path d="M0 118h300v32H0z" fill="#a9622e"/><g fill="#f7fcfd" stroke="#6f8d96" stroke-width="3"><path d="M52 22v78a15 15 0 0 0 30 0V22zM107 22v78a15 15 0 0 0 30 0V22zM162 22v78a15 15 0 0 0 30 0V22zM217 22v78a15 15 0 0 0 30 0V22z"/></g><path d="M54 66h26v34a13 13 0 0 1-26 0z" fill="#9fd6ea"/><path d="M109 66h26v34a13 13 0 0 1-26 0z" fill="#b9e1ef"/><path d="M164 66h26v34a13 13 0 0 1-26 0z" fill="#cfe0b4"/><path d="M219 66h26v34a13 13 0 0 1-26 0z" fill="#b7dcee"/><g fill="#fff" stroke="#a9c4cc" stroke-width="1.5"><circle cx="61" cy="60" r="6"/><circle cx="72" cy="58" r="7"/><circle cx="116" cy="60" r="6"/><circle cx="127" cy="57" r="7"/><circle cx="172" cy="58" r="7"/><circle cx="183" cy="61" r="5"/><circle cx="226" cy="58" r="7"/><circle cx="237" cy="60" r="6"/></g><rect x="38" y="36" width="224" height="9" rx="4" fill="#8fa1a7"/>',
mount(app,{steps,save,done,saved}){
const S=[
 {n:'Дистиллированная вода',q:'Дистилл.',s:'Дистиллированная',k:3,c:'#d4f0fb'},
 {n:'Водопроводная вода',q:'Водопров.',s:'Водопроводная',k:12,c:'#b9e1ef'},
 {n:'Колодезная вода',q:'Колодезн.',s:'Колодезная',k:14,c:'#d3e3c6'},
 {n:'Дождевая вода',q:'Дождевая',s:'Дождевая',k:5,c:'#dcecf6'}
];
const QS=[
 {q:'Какая вода в опыте самая жёсткая?',o:['Водопроводная вода','Колодезная вода','Дождевая вода','Дистиллированная вода'],a:1,why:'Колодезной воде нужно больше всего мыльного раствора (в учебнике 14 капель).'},
 {q:'Какая из природных вод самая мягкая?',o:['Колодезная вода','Водопроводная вода','Дождевая вода'],a:2,why:'В дождевой воде устойчивая пена образуется уже от нескольких капель (в учебнике 5).'},
 {q:'Зачем в опыте нужна дистиллированная вода?',o:['Чтобы разбавить мыльный раствор','Чтобы вымыть пробирки','Как эталон, с которым сравнивают другие образцы'],a:2,why:'Дистиллированная вода — эталон для сравнения.'},
 {q:'Почему в каждую пробирку налили одинаковый объём воды (5 мл)?',o:['Потому что в пробирку входит только 5 мл','Чтобы честно сравнить результаты','Чтобы сэкономить мыльный раствор'],a:1,why:'Если воды больше, нужно больше мыла, и сравнение будет нечестным.'},
 {q:'Что наблюдается, когда мыльный раствор капают в жёсткую воду?',o:['Пена образуется с трудом, выпадают хлопья осадка','Сразу образуется много пены','Вода обесцвечивается'],a:0,why:'В жёсткой воде мыло сначала даёт осадок, и только потом появляется устойчивая пена.'}
];
/* sahna geometriyasi (viewBox 480x300) */
const TX=[232,274,316,358], TY=118, PX=10, IB=129;
const HOME={b:[30,80,128,172].map(x=>({x,y:96})),cyl:{x:416,y:262},drp:{x:455,y:228},waste:{x:58,y:262}};
const fmt=x=>(Math.round(x*10)/10).toString().replace('.',',');
const rnd=(a,b)=>a+Math.random()*(b-a);
const $=i=>document.getElementById(i);

let st, P, drag=null, anim=null, pouring=-1, loopOn=false, last=0, actx=null, sndT=0;
const newTube=()=>({s:-1,ml:0,drops:0,shook:0,stable:0,first:null,bub:[],fl:[]});
const fresh=()=>({step:0,tubes:[0,1,2,3].map(newTube),cyl:{s:-1,ml:0},drp:{n:0},ans:QS.map(()=>null),quizChecked:0,snd:1,msg:'Для начала поднесите склянку с водой к мерному цилиндру.',mk:''});
const homePos=()=>({b:HOME.b.map(p=>({...p})),cyl:{...HOME.cyl},drp:{...HOME.drp,park:-1},tubes:TX.map(x=>({x,y:TY}))});

/* ---------- ovoz ---------- */
function ac(){if(!st.snd)return null;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume&&actx.resume();return actx}catch(e){return null}}
function drip(){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+.2;o.frequency.setValueAtTime(1400,t);o.frequency.exponentialRampToValueAtTime(380,t+.12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.2)}
function noise(dur,freq,vol,delay=0){const a=ac();if(!a)return;const n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=.8;const g=a.createGain(),t=a.currentTime+delay;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.06);g.gain.setValueAtTime(vol,t+Math.max(.07,dur-.12));g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g).connect(a.destination);s.start(t)}
const shakeSnd=()=>{for(let i=0;i<5;i++)noise(.13,2400,.07,i*.17)};

/* ---------- chizish: idishlar (lokal koordinatalar, og‘iz = 0,0) ---------- */
function tubeLocal(t,ripple){
 const yl=IB-t.ml*PX, cloud=Math.min(.55,t.fl.length*.016), col=t.s>=0?S[t.s].c:'#d4f0fb';
 let h=`<path d="M-11 0V120a11 11 0 0 0 22 0V0" fill="rgba(240,250,252,.55)" stroke="#86a0a8" stroke-width="2"/>`;
 if(t.ml>.04){const liq=`M-9.5 ${yl}H9.5V120a9.5 9.5 0 0 1-19 0Z`;
  h+=`<path d="${liq}" fill="${col}"/>`;
  if(cloud>0)h+=`<path d="${liq}" fill="#fff" opacity="${cloud.toFixed(2)}"/>`;
  h+=`<path d="M-9.5 ${yl}Q0 ${yl+3} 9.5 ${yl}" stroke="#7fb2c2" stroke-width="1.1" fill="none"/>`}
 for(const f of t.fl)h+=`<ellipse cx="${f.x.toFixed(1)}" cy="${f.y.toFixed(1)}" rx="${f.r}" ry="${(f.r*.7).toFixed(1)}" fill="#fff" stroke="#9fb3b8" stroke-width=".6"/>`;
 for(const b of t.bub){const o=b.l>50?.93:Math.max(0,Math.min(.93,b.l*1.5));h+=`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r}" fill="#fff" fill-opacity="${o.toFixed(2)}" stroke="#a9c4cc" stroke-opacity="${o.toFixed(2)}" stroke-width=".7"/>`}
 if(ripple!=null)h+=`<ellipse cx="0" cy="${yl+1}" rx="${(2+8*ripple).toFixed(1)}" ry="${(1+2*ripple).toFixed(1)}" fill="none" stroke="#5d97aa" stroke-opacity="${(1-ripple).toFixed(2)}"/>`;
 h+=`<path d="M-6 8V112" stroke="#fff" stroke-opacity=".7" stroke-width="2.6" stroke-linecap="round"/><rect x="-13" y="-3" width="26" height="5" rx="2" fill="none" stroke="#86a0a8" stroke-width="2"/>`;
 return h;
}
function cylLocal(ml,s,tilted){
 let h=`<rect x="-10" y="0" width="20" height="150" fill="rgba(240,250,252,.7)" stroke="#86a0a8" stroke-width="2"/>`;
 if(ml>.02){const col=S[s].c;
  if(!tilted){const y=146-ml*13;h+=`<path d="M-9 ${y-2}Q0 ${y+3} 9 ${y-2}V149H-9Z" fill="${col}"/>`}
  else h+=`<rect x="-9" y="1" width="18" height="${Math.min(60,ml*9)}" fill="${col}"/>`}
 for(let k=0;k<=10;k++)h+=`<path d="M-10 ${146-k*13}h${k%5?4:8}" stroke="#55707a" stroke-width="1"/>`;
 h+=`<rect x="-16" y="149" width="32" height="6" rx="2" fill="#6f8389"/>`;
 return h;
}
function bottleLocal(i){
 const s=S[i];
 return `<rect x="-5" y="0" width="10" height="12" fill="#cfdde1" stroke="#7d959c" stroke-width="1.5"/>
 <path d="M-5 12Q-17 16 -17 26V58a2 2 0 0 0 2 2H15a2 2 0 0 0 2-2V26Q17 16 5 12Z" fill="rgba(240,250,252,.6)" stroke="#7d959c" stroke-width="1.8"/>
 <path d="M-15.5 30H15.5V57H-15.5Z" fill="${s.c}"/>
 <rect x="-12" y="34" width="24" height="16" rx="2" fill="#fff" stroke="#7d959c" stroke-width=".8"/>
 <text x="0" y="46" font-size="12" font-weight="900" text-anchor="middle" fill="#1169cc">${i+1}</text>`;
}
function dropperLocal(n,sq){
 return `<ellipse cx="0" cy="-54" rx="${(7*(2-sq)).toFixed(1)}" ry="${(9*sq).toFixed(1)}" fill="#ff5a3c"/>
 <path d="M-3 -45h6v38l-3 7l-3-7z" fill="rgba(240,250,252,.85)" stroke="#86a0a8" stroke-width="1.4"/>
 ${n>0?`<path d="M-2 -${Math.min(40,8+n*2)}h4V-7l-2 5l-2-5z" fill="#f4e4ae"/>`:''}`;
}
function soapBottle(){
 return `<path d="M438 208h34v50a4 4 0 0 1-4 4h-26a4 4 0 0 1-4-4z" fill="#f3e7c8" stroke="#a08b5a" stroke-width="2"/>
 <rect x="447" y="196" width="16" height="13" fill="#e4d6ad" stroke="#a08b5a" stroke-width="2"/>
 <rect x="441" y="226" width="28" height="24" fill="#fff" stroke="#a08b5a"/>
 <text x="455" y="236" font-size="6.6" text-anchor="middle" fill="#5a4a22" font-weight="900">МЫЛЬНЫЙ</text>
 <text x="455" y="245" font-size="6.6" text-anchor="middle" fill="#5a4a22" font-weight="900">РАСТВОР</text>`;
}
function waste(){
 const x=HOME.waste.x;
 return `<path d="M${x-26} 206h52l-3 52a4 4 0 0 1-4 4h-38a4 4 0 0 1-4-4z" fill="rgba(240,250,252,.55)" stroke="#86a0a8" stroke-width="2"/>
 <path d="M${x-24} 244h48l-1 14a4 4 0 0 1-4 4h-38a4 4 0 0 1-4-4z" fill="#c9d6c4" opacity=".8"/>
 <rect x="${x-20}" y="216" width="40" height="14" rx="2" fill="#fff" stroke="#86a0a8" stroke-width=".8"/>
 <text x="${x}" y="226" font-size="8" text-anchor="middle" fill="#7a2a1a" font-weight="900">ОТХОДЫ</text>`;
}
function magnifier(){
 const v=st.cyl.ml, s=st.cyl.s; if(v<.02&&pouring<0)return '';
 const X=388,Y=8,W=84,H=94,cy=Y+56,ppm=36;
 let h=`<defs><clipPath id="mg"><rect x="${X}" y="${Y+14}" width="${W}" height="${H-14}" rx="8"/></clipPath></defs>
 <rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="10" fill="#fff" stroke="#1169cc" stroke-width="2"/>
 <text x="${X+W/2}" y="${Y+11}" font-size="8" text-anchor="middle" fill="#1169cc" font-weight="900">ШКАЛА ЦИЛИНДРА</text><g clip-path="url(#mg)">`;
 if(v>.02)h+=`<path d="M${X+22} ${cy-5}Q${X+43} ${cy+1} ${X+64} ${cy-5}V${Y+H}H${X+22}Z" fill="${S[s<0?0:s].c}"/><path d="M${X+22} ${cy-5}Q${X+43} ${cy+1} ${X+64} ${cy-5}" stroke="#5d97aa" fill="none" stroke-width="1.2"/>`;
 for(let t=Math.floor((v-1.3)*10);t<=Math.ceil((v+1.3)*10);t++){if(t<0||t>100)continue;const y=cy-(t/10-v)*ppm,L=t%10===0?20:t%5===0?13:7;
  h+=`<path d="M${X+22} ${y.toFixed(1)}h${L}" stroke="#33505a" stroke-width="${t%10===0?1.6:1}"/>`;
  if(t%10===0)h+=`<text x="${X+18}" y="${(y+3.5).toFixed(1)}" font-size="10" text-anchor="end" fill="#10262c" font-weight="900">${t/10}</text>`}
 h+=`<path d="M${X+22} ${Y+14}V${Y+H}M${X+64} ${Y+14}V${Y+H}" stroke="#86a0a8" stroke-width="1.5"/></g>
 <text x="${X+W-6}" y="${Y+H-5}" font-size="8" text-anchor="end" fill="#55707a" font-weight="800">мл</text>`;
 return h;
}

/* ---------- sahna ---------- */
function scene(now){
 const T=st.tubes;
 let h=`<rect width="480" height="300" fill="#dff4ff"/>`;
 for(let y=0;y<262;y+=30)h+=`<path d="M0 ${y}H480" stroke="#c4e8fb"/>`;
 for(let x=0;x<480;x+=40)h+=`<path d="M${x} 0V262" stroke="#c4e8fb"/>`;
 h+=`<rect x="8" y="96" width="196" height="6" rx="2" fill="#e29a55"/>`;
 S.forEach((s,i)=>h+=`<text x="${HOME.b[i].x}" y="114" font-size="7.5" text-anchor="middle" fill="#33505a" font-weight="800">${s.q}</text>`);
 h+=`<rect y="262" width="480" height="38" fill="#a9622e"/><rect y="260" width="480" height="4" fill="#e29a55"/>`;
 h+=waste()+soapBottle();
 /* shtativ */
 h+=`<rect x="208" y="140" width="4" height="122" fill="#5f7076"/><rect x="380" y="140" width="4" height="122" fill="#5f7076"/><rect x="204" y="254" width="184" height="8" rx="2" fill="#6f8389"/>`;
 T.forEach((t,i)=>{const p=P.tubes[i];if(drag&&drag.o==='tube'&&drag.i===i)return;
  let ang=0,tx=p.x,ty=p.y;
  if(anim&&anim.type==='shake'&&anim.i===i){const e=(now-anim.t0)/anim.dur;ang=15*Math.sin(e*anim.dur/1000*26)*(1-e)}
  if(anim&&anim.type==='emptyTube'&&anim.i===i){const e=Math.min(1,(now-anim.t0)/anim.dur);tx=HOME.waste.x+18;ty=190;ang=-120*Math.sin(Math.PI*e)}
  const rp=anim&&anim.type==='drop'&&anim.i===i&&anim.hit?Math.min(1,(now-anim.hitT)/450):null;
  h+=`<g transform="translate(${tx} ${ty}) rotate(${ang.toFixed(1)} 0 32)">${tubeLocal(t,rp)}</g>`});
 h+=`<rect x="204" y="146" width="184" height="9" rx="3" fill="#8fa1a7"/>`;
 T.forEach((t,i)=>{h+=`<circle cx="${TX[i]}" cy="150.5" r="6.5" fill="#fff"/><text x="${TX[i]}" y="154" font-size="9.5" text-anchor="middle" font-weight="900" fill="#1169cc">${i+1}</text>`;
  if(t.s>=0){h+=`<text x="${TX[i]}" y="277" font-size="8.5" text-anchor="middle" fill="#fff" font-weight="800">№ ${t.s+1}</text><text x="${TX[i]}" y="291" font-size="10" text-anchor="middle" fill="${t.stable?'#9ff0c8':'#ffe6b0'}" font-weight="900">${t.stable?'✓':''}${t.drops}</text>`}});
 /* silindr */
 if(anim&&(anim.type==='pourCyl'||anim.type==='emptyCyl')){
  const e=Math.min(1,(now-anim.t0)/anim.dur),tilt=e<.25?e/.25:e>.85?(1-e)/.15:1;
  const mx=anim.type==='pourCyl'?TX[anim.i]+10:HOME.waste.x+14, my=anim.type==='pourCyl'?TY-4:200;
  const flow=Math.max(0,Math.min(1,(e-.3)/.55)), left=anim.ml*(1-flow);
  if(anim.type==='pourCyl')st.tubes[anim.i].ml=anim.base+anim.ml*flow;
  if(e>.3&&e<.86){const end=anim.type==='pourCyl'?TY+IB-st.tubes[anim.i].ml*PX:250;
   h+=`<path d="M${mx-7} ${my+3}Q${mx-6} ${my+14} ${mx-8} ${end}" stroke="${S[anim.s].c}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M${mx-7} ${my+3}Q${mx-6} ${my+14} ${mx-8} ${end}" stroke="#7fb2c2" stroke-width="1" fill="none" opacity=".6"/>`}
  h+=`<g transform="translate(${mx} ${my}) rotate(${(-112*tilt).toFixed(1)})">${cylLocal(left,anim.s,tilt>.6)}</g>`;
 }else h+=`<g transform="translate(${P.cyl.x} ${P.cyl.y-150})">${cylLocal(st.cyl.ml,st.cyl.s,false)}</g>`;
 /* shishalar */
 S.forEach((s,i)=>{const p=P.b[i];
  if(drag&&drag.o==='b'&&drag.i===i&&pouring===i){const mx=P.cyl.x+9,my=P.cyl.y-154;
   h+=`<path d="M${mx-4} ${my+2}Q${mx-6} ${my+12} ${P.cyl.x} ${P.cyl.y-4-st.cyl.ml*13}" stroke="${s.c}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
   h+=`<g transform="translate(${mx} ${my}) rotate(-112)">${bottleLocal(i)}</g>`}
  else h+=`<g transform="translate(${p.x} ${p.y-60})">${bottleLocal(i)}</g>`});
 /* tomizg‘ich */
 let sq=1;
 if(anim&&anim.type==='drop'){const e=(now-anim.t0)/anim.dur;sq=e<.18?1-.35*Math.sin(e/.18*Math.PI):1;
  const t=st.tubes[anim.i],end=TY+IB-t.ml*PX;
  if(e>.15&&!anim.hit){const q=Math.min(1,(e-.15)/.5);h+=`<ellipse cx="${TX[anim.i]}" cy="${(P.drp.y+2+(end-P.drp.y-2)*q*q).toFixed(1)}" rx="2.4" ry="3.2" fill="#f4e4ae" stroke="#c9a94e" stroke-width=".8"/>`}}
 h+=`<g transform="translate(${P.drp.x} ${P.drp.y})">${dropperLocal(st.drp.n,sq)}</g>`;
 /* sudralayotgan probirka — eng ustida */
 if(drag&&drag.o==='tube'){const p=P.tubes[drag.i];h+=`<g transform="translate(${p.x} ${p.y})">${tubeLocal(st.tubes[drag.i])}</g>`}
 h+=magnifier();
 return h;
}

/* ---------- fizika va animatsiya ---------- */
function keff(t){return Math.max(1,Math.round(S[t.s].k*t.ml/5))}
function onDropHit(i){
 const t=st.tubes[i],s=S[t.s],yl=IB-t.ml*PX;
 if(s.k>=10&&t.drops<=keff(t)+1)for(let k=0;k<4;k++)t.fl.push({x:rnd(-7,7),y:yl+rnd(2,8),r:+rnd(1.6,3).toFixed(1),v:rnd(5,13)});
 if(t.stable)return;
 for(let k=0;k<2;k++)t.bub.push({x:rnd(-6,6),y:yl-rnd(1,3),r:+rnd(1.5,2.5).toFixed(1),l:rnd(.4,.9)});
}
function onShakeEnd(i){
 const t=st.tubes[i],s=S[t.s],yl=IB-t.ml*PX,k=keff(t),r=Math.min(1,t.drops/k),stable=t.drops>=k;
 t.shook=1;t.bub=t.bub.filter(b=>b.l>50);
 const n=Math.round(5+20*r),hg=4+16*r;
 for(let j=0;j<n;j++)t.bub.push({x:rnd(-8,8),y:yl-rnd(1,hg),r:+rnd(1.8,4).toFixed(1),l:stable?999:rnd(.5,2.4)});
 const hard=s.k>=10;
 if(stable){if(!t.stable){t.stable=1;t.first=t.drops}
  say(hard?`Пробирка ${i+1} (${s.s.toLowerCase()} вода): образовалась устойчивая пена, капель — ${t.first}. Внизу собрались хлопья осадка.`:`Пробирка ${i+1} (${s.s.toLowerCase()} вода): образовалась устойчивая пена, капель — ${t.first}.`,'ok')}
 else say(hard?`Пробирка ${i+1}: пена быстро исчезает, вода мутнеет, выпадают белые хлопья. Капните ещё.`:`Пробирка ${i+1}: пена быстро исчезает. Капните ещё.`);
}
function update(dt,now){
 if(drag&&drag.o==='b'){const i=drag.i,p=P.b[i],c=P.cyl,mx=p.x,my=p.y-60,top=c.y-150;
  const near=Math.abs(mx-c.x)<34&&my<top+20&&my>top-80;
  if(near){
   if(st.cyl.ml>.02&&st.cyl.s!==i){if(pouring!==-2)say('В цилиндре другая вода. Сначала вылейте её в сосуд для отходов.','bad');pouring=-2}
   else if(st.cyl.ml>=10){pouring=-2;say('Цилиндр полон! Вылейте лишнее в сосуд для отходов.','bad')}
   else{if(pouring!==i)say('Наливаем… Следите за шкалой и уберите склянку, когда будет 5 мл.');pouring=i;st.cyl.s=i;st.cyl.ml=Math.min(10,st.cyl.ml+1.25*dt);if(now-sndT>380){sndT=now;noise(.45,900,.07)}}
  }else{if(pouring===i)say(`В цилиндре ${S[i].s.toLowerCase()} вода. Теперь поднесите цилиндр к пробирке.`);pouring=-1}
 }
 for(const t of st.tubes){
  t.bub=t.bub.filter(b=>(b.l-=dt)>0||b.l>50);
  const floor=118;
  for(const f of t.fl)if(f.y<floor)f.y=Math.min(floor,f.y+f.v*dt);
 }
 if(drag&&drag.o!=='b')pouring=-1;
 if(anim){const e=(now-anim.t0)/anim.dur;
  if(anim.type==='drop'&&!anim.hit&&e>=.65){anim.hit=1;anim.hitT=now;onDropHit(anim.i)}
  if(e>=1){const a=anim;anim=null;finish(a)}}
}
function finish(a){
 if(a.type==='pourCyl'){const t=st.tubes[a.i];t.ml=a.base+a.ml;t.s=a.s;say(`В пробирке ${a.i+1} ${S[a.s].s.toLowerCase()} вода, ${fmt(t.ml)} мл.${Math.abs(t.ml-5)>.3?' Внимание: не 5 мл!':''} Теперь возьмите пипетку и поместите её над пробиркой.`,Math.abs(t.ml-5)>.3?'bad':'')}
 if(a.type==='emptyCyl')say('Цилиндр опустошён.');
 if(a.type==='emptyTube'){st.tubes[a.i]=newTube();say(`Пробирка ${a.i+1} опустошена.`)}
 if(a.type==='shake')onShakeEnd(a.i);
 panel();
}
function frame(now){
 if(st.step!==1||!app.isConnected){loopOn=false;return}
 const dt=Math.min(.05,(now-(last||now))/1000);last=now;
 update(dt,now);
 const sv=$('scene');if(sv)sv.innerHTML=scene(now);
 requestAnimationFrame(frame);
}
function startLoop(){if(!loopOn){loopOn=true;last=0;requestAnimationFrame(frame)}}
function say(m,k=''){st.msg=m;st.mk=k;const el=$('msg');if(el){el.textContent=m;el.className='msg '+k}}

/* ---------- sudrash ---------- */
function pt(e){const sv=$('scene'),p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(sv.getScreenCTM().inverse())}
function hit(q){
 const d=P.drp;if(Math.abs(q.x-d.x)<12&&q.y>d.y-66&&q.y<d.y+4)return{o:'drp'};
 const c=P.cyl;if(Math.abs(q.x-c.x)<14&&q.y>c.y-156&&q.y<c.y)return{o:'cyl'};
 for(let i=0;i<4;i++){const b=P.b[i];if(Math.abs(q.x-b.x)<19&&q.y>b.y-62&&q.y<b.y+2)return{o:'b',i}}
 for(let i=0;i<4;i++){const t=P.tubes[i];if(Math.abs(q.x-t.x)<14&&q.y>t.y-6&&q.y<t.y+134)return{o:'tube',i}}
 return null;
}
const objPos=h=>h.o==='drp'?P.drp:h.o==='cyl'?P.cyl:h.o==='b'?P.b[h.i]:P.tubes[h.i];
app.addEventListener('pointerdown',e=>{
 const sv=e.target.closest('#scene');if(!sv||anim)return;
 const q=pt(e),h=hit(q);if(!h)return;
 e.preventDefault();ac();
 const p=objPos(h);drag={...h,dx:p.x-q.x,dy:p.y-q.y,sx:q.x,sy:q.y,moved:0};
 if(h.o==='drp'&&P.drp.park<0&&Math.abs(P.drp.x-HOME.drp.x)<2){st.drp.n=15}
 try{sv.setPointerCapture(e.pointerId)}catch(_){}
});
app.addEventListener('pointermove',e=>{
 if(!drag)return;const q=pt(e);
 if(!drag.moved&&Math.hypot(q.x-drag.sx,q.y-drag.sy)>5){drag.moved=1;if(drag.o==='drp')P.drp.park=-1}
 if(!drag.moved)return;
 const p=objPos(drag);p.x=Math.max(10,Math.min(470,q.x+drag.dx));p.y=Math.max(70,Math.min(300,q.y+drag.dy));
});
function endDrag(){
 if(!drag)return;const d=drag;drag=null;
 if(!d.moved){tap(d);return}
 if(d.o==='b'){P.b[d.i]={...HOME.b[d.i]};pouring=-1;panel();return}
 if(d.o==='cyl'){
  const c=P.cyl,mx=c.x,my=c.y-150;P.cyl={...HOME.cyl};
  const i=TX.findIndex(x=>Math.abs(mx-x)<28&&my<TY+30&&my>TY-90);
  if(Math.abs(mx-HOME.waste.x)<40&&my<230&&my>110){if(st.cyl.ml>.02){anim={type:'emptyCyl',t0:performance.now(),dur:1100,ml:st.cyl.ml,s:st.cyl.s};st.cyl={s:-1,ml:0};noise(.8,700,.09,.25)}return}
  if(i>=0){const t=st.tubes[i];
   if(st.cyl.ml<.05)return say('Цилиндр пуст. Сначала налейте в него воду из склянки.','bad');
   if(t.s>=0&&t.s!==st.cyl.s)return say(`В пробирке ${i+1} другая вода. Выберите другую пробирку или вылейте воду в сосуд для отходов.`,'bad');
   if(t.ml+st.cyl.ml>12)return say('Пробирка переполнится!','bad');
   anim={type:'pourCyl',i,t0:performance.now(),dur:1700,ml:st.cyl.ml,s:st.cyl.s,base:t.ml};st.cyl={s:-1,ml:0};noise(1,900,.1,.3);return}
  if(st.cyl.ml>.02)say('Поднесите цилиндр ближе к отверстию пробирки.');return}
 if(d.o==='drp'){
  const p=P.drp,i=TX.findIndex(x=>Math.abs(p.x-x)<22&&p.y>TY-60&&p.y<TY+40);
  if(i>=0){P.drp={x:TX[i],y:TY-8,park:i};
   if(!st.tubes[i].ml)say(`Пробирка ${i+1} пуста. Сначала налейте в неё воду.`,'bad');
   else say(st.drp.n?`Пипетка над пробиркой ${i+1}. Нажмите на пипетку, чтобы капнуть, и на пробирку, чтобы встряхнуть.`:'Пипетка пуста! Верните её в склянку с мыльным раствором и наполните.',st.drp.n?'':'bad');
   return}
  P.drp={...HOME.drp,park:-1};
  if(Math.abs(p.x-HOME.drp.x)<34&&p.y>150){st.drp.n=15;say('Пипетка наполнена мыльным раствором (15 капель). Поднесите её к пробирке.','ok')}
  return}
 if(d.o==='tube'){const p=P.tubes[d.i];P.tubes[d.i]={x:TX[d.i],y:TY};
  if(Math.abs(p.x-HOME.waste.x)<46&&p.y<250&&p.y>100){if(st.tubes[d.i].ml>0){if(P.drp.park===d.i)P.drp={...HOME.drp,park:-1};anim={type:'emptyTube',i:d.i,t0:performance.now(),dur:900};noise(.7,700,.08,.2)}}
  return}
}
['pointerup','pointercancel'].forEach(ev=>app.addEventListener(ev,endDrag));
function tap(d){
 if(d.o==='drp'){
  const i=P.drp.park;
  if(i<0){st.drp.n=15;return say('Перетащите пипетку к пробирке.')}
  const t=st.tubes[i];
  if(!t.ml)return say(`Пробирка ${i+1} пуста. Сначала налейте в неё 5 мл воды.`,'bad');
  if(!st.drp.n)return say('Пипетка пуста! Верните её в склянку с мыльным раствором.','bad');
  st.drp.n--;t.drops++;t.shook=0;anim={type:'drop',i,t0:performance.now(),dur:700};drip();
  say(`Пробирка ${i+1}, капель: ${t.drops}. Теперь нажмите на пробирку, чтобы встряхнуть.`);return panel()}
 if(d.o==='tube'){const t=st.tubes[d.i];
  if(!t.ml)return say(`Пробирка ${d.i+1} пуста.`,'bad');
  if(!t.drops)return say('Сначала капните мыльный раствор.');
  anim={type:'shake',i:d.i,t0:performance.now(),dur:1100};shakeSnd();return}
 if(d.o==='b')return say('Перетащите склянку к отверстию мерного цилиндра.');
 if(d.o==='cyl')return say(st.cyl.ml>.02?`В цилиндре ${fmt(st.cyl.ml)} мл. Перетащите его к пробирке.`:'Чтобы налить воду в цилиндр, перетащите к нему склянку с водой.');
}

/* ---------- natijalar ---------- */
function results(){return S.map((s,k)=>{const t=st.tubes.find(t=>t.s===k&&t.stable);return t?{k,t,d:t.first}:null})}
function todo(){
 const T=st.tubes,filled=new Set(T.filter(t=>t.ml>0).map(t=>t.s)).size,ok5=T.filter(t=>t.ml>0&&Math.abs(t.ml-5)<=.3).length,dropped=T.filter(t=>t.drops>0).length,stab=results().filter(Boolean).length;
 return [
  [filled>=4,'Налейте в пробирки 4 вида воды',`${filled}/4 · по 5 мл в каждую (ровно 5 мл: ${ok5})`],
  [st.drp.n>0||dropped>0,'Наберите в пипетку мыльный раствор','достаньте пипетку из склянки'],
  [dropped>=4,'Капайте в каждую пробирку по капле',`пробирок: ${dropped}/4`],
  [stab>=4,'Встряхивайте, пока не образуется устойчивая пена',`образцов готово: ${stab}/4`]
 ];
}
function panel(){
 const p=$('panel');if(!p)return;
 const all=results().every(Boolean);
 p.innerHTML=`<h2>Задание</h2>
 <ul class="todo">${todo().map(([y,t,s])=>`<li class="${y?'y':''}"><i>${y?'✓':''}</i><span>${t}<small>${s}</small></span></li>`).join('')}</ul>
 <button class="pri" data-go="2" ${all?'':'disabled'} style="width:100%">Посмотреть результат →</button>
 <h3 style="margin-top:18px">Как это работает</h3>
 <ol class="how">
  <li>Перетащите склянку с водой к <b>мерному цилиндру</b> — вода нальётся. Отмерьте по шкале 5 мл.</li>
  <li>Перетащите цилиндр к отверстию <b>пробирки</b> .</li>
  <li><b>Возьмите пипетку</b> из склянки с мылом и поместите над пробиркой. Одно нажатие на пипетку — 1 капля.</li>
  <li><b>Нажмите на пробирку</b> — она встряхнётся.</li>
  <li>Если ошиблись, перетащите цилиндр или пробирку к <b>сосуду для отходов</b> .</li>
 </ol>
 <div class="row"><button class="snd" id="snd">Звук: ${st.snd?'включён':'выключен'}</button><button class="snd" id="reset">Начать сначала</button></div>`;
 save(st);
}

/* ---------- ikonkalar (Jihozlar) ---------- */
const ICON={
 pr:'<path d="M22 6h12v44a6 6 0 0 1-12 0z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M23 34h10v16a5 5 0 0 1-10 0z" fill="#9fd6ea"/>',
 shtativ:'<rect x="6" y="56" width="44" height="5" rx="2" fill="currentColor"/><rect x="10" y="10" width="4" height="48" fill="currentColor"/><rect x="42" y="10" width="4" height="48" fill="currentColor"/><rect x="8" y="22" width="40" height="5" rx="2" fill="currentColor"/>',
 silindr:'<path d="M18 6h20v52H18z" fill="none" stroke="currentColor" stroke-width="3"/><rect x="12" y="57" width="32" height="5" rx="2" fill="currentColor"/><path d="M19 30h18v27H19z" fill="#9fd6ea"/><path d="M18 18h6M18 26h8M18 34h6M18 42h8" stroke="currentColor" stroke-width="2"/>',
 tomizgich:'<ellipse cx="28" cy="12" rx="8" ry="9" fill="#ff5a3c"/><path d="M24 20h8v28l-4 10-4-10z" fill="none" stroke="currentColor" stroke-width="3"/>',
 sovun:'<path d="M14 20h28v38a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#f3e7c8" stroke="#a08b5a" stroke-width="2.5"/><rect x="22" y="8" width="12" height="12" fill="#e4d6ad" stroke="#a08b5a" stroke-width="2.5"/>',
 sv:'<path d="M24 4h8v8q12 4 12 14v32H12V26q0-10 12-14z" fill="#d4f0fb" stroke="currentColor" stroke-width="2.5"/><text x="28" y="44" font-size="14" text-anchor="middle" font-weight="900" fill="#1169cc">1–4</text>',
 chiqindi:'<path d="M8 12h40l-3 46H11z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M10 40h36l-1.5 18h-33z" fill="#c9d6c4"/>'
};
const EQ=[['pr','Пробирки — 4 шт.','Чтобы налить образцы воды и встряхнуть.'],['shtativ','Штатив','Удерживает пробирки вертикально.'],['silindr','Мерный цилиндр','Отмеряет объём воды (5 мл).'],['tomizgich','Пипетка','Добавляет мыльный раствор по каплям.'],['sovun','Мыльный раствор','Насыщенный раствор мыла: определяет жёсткость воды.'],['sv','Образцы воды','Дистиллированная, водопроводная, колодезная и дождевая вода.'],['chiqindi','Сосуд для отходов','Для неправильно отмеренной воды.']];

/* ---------- qadamlar ---------- */
function go(n){st.step=n;if(n===2)done();render();scrollTo(0,0)}
function staticTube(t,x){return `<g transform="translate(${x} 20)">${tubeLocal(t)}</g>`}
const V=[
()=>`<div class="card">
<h2>Что понадобится для опыта</h2>
<p class="mute" style="margin-top:0">С помощью мыльного раствора сравним жёсткость четырёх видов воды. Чем жёстче вода, тем больше раствора нужно для устойчивой пены.</p>
<div class="eq">${EQ.map(([k,n,u])=>`<div><svg viewBox="0 0 56 64" aria-hidden="true">${ICON[k]}</svg><span><b>${n}</b><small>${u}</small></span></div>`).join('')}</div>
<button class="pri" data-go="1">Начать опыт →</button>
</div>`,
()=>`<div class="lab"><div class="card scene">
<svg id="scene" viewBox="0 0 480 300" role="img" aria-label="Laboratoriya stoli: suv shishalari, shtativdagi to‘rtta probirka, o‘lchov silindri, tomizg‘ich va sovun eritmasi"></svg>
<div class="msg ${st.mk}" id="msg" aria-live="polite">${st.msg}</div>
</div><div class="card" id="panel"></div></div>`,
()=>{
 const R=results();
 const sorted=R.filter(Boolean).sort((a,b)=>a.d-b.d), mx=Math.max(...sorted.map(r=>r.d),1);
 const col=d=>{const q=Math.min(1,d/mx);return q<.35?'#3aa6d6':q<.7?'#e0a020':'#d9482f'};
 const hard=sorted[sorted.length-1], soft=sorted.filter(r=>r.k!==0)[0];
 const vol=R.filter(r=>r&&Math.abs(r.t.ml-5)>.3);
 return `<div class="card">
 <p class="big">${S[hard.k].n} самая жёсткая, капель: ${hard.d}. ${soft?`${S[soft.k].n} — самая мягкая природная вода, капель: ${soft.d}.`:''}</p>
 <div class="res"><div>
  <svg viewBox="0 0 240 190" role="img" aria-label="To‘rt probirkaning yakuniy holati">
   <rect width="240" height="190" fill="#dff4ff" rx="10"/>
   ${R.map((r,i)=>staticTube(r.t,36+i*56)).join('')}
   ${R.map((r,i)=>`<text x="${36+i*56}" y="168" font-size="8" text-anchor="middle" font-weight="900" fill="#10262c">${S[r.k].q}</text><text x="${36+i*56}" y="181" font-size="8.5" text-anchor="middle" font-weight="800" fill="#55707a">капель: ${r.d}</text>`).join('')}
  </svg>
  <p class="mute" style="margin:8px 0 0">В жёсткой воде кроме пены видны хлопья осадка и муть.</p>
 </div><div>
  <h3>Капли мыльного раствора</h3>
  <div class="bars">${R.map(r=>`<div class="bar"><span>${S[r.k].q}</span><i style="width:${Math.max(14,r.d/mx*100)}%;background:${col(r.d)}">${r.d}</i></div>`).join('')}</div>
  <h3 style="margin-top:18px">От мягкой к жёсткой</h3>
  <div class="grad"></div>
  <div class="scale">${sorted.map(r=>`<span>${S[r.k].q}</span>`).join('')}</div>
 </div></div>
 ${vol.length?`<div class="note bad">Внимание: ${vol.map(r=>`${S[r.k].s} — ${fmt(r.t.ml)} мл`).join(', ')}. Объём был не 5 мл, поэтому результат изменился.</div>`:''}
 <div class="note">Результаты в учебнике, капель: дистиллированная — 3, водопроводная — 12, колодезная — 14, дождевая — 5.</div>
 <div class="row"><button data-go="1">← Вернуться к опыту</button><button class="pri" data-go="3">Перейти к выводу →</button></div>
 </div>`},
()=>`<div class="card">
<h2>Вывод</h2>
${QS.map((q,i)=>`<div class="q"><b>${i+1}. ${q.q}</b><div class="opts">${q.o.map((o,j)=>{const s=st.ans[i]===j;let c='';if(st.quizChecked){if(j===q.a)c='good';else if(s)c='wrong'}return `<button class="opt ${s?'sel':''} ${c}" data-q="${i}" data-o="${j}" ${st.quizChecked?'disabled':''}>${o}</button>`}).join('')}</div>${st.quizChecked?`<div class="note ${st.ans[i]===q.a?'ok':'bad'}">${q.why}</div>`:''}</div>`).join('')}
<div class="row">${st.quizChecked?`<button class="pri" id="restart">Повторить опыт</button>`:`<button class="pri" id="chkQ" ${st.ans.includes(null)?'disabled':''}>Проверить</button>`}</div>
</div>`
];
function render(){steps(st.step);app.innerHTML=V[st.step]();if(st.step===1){panel();startLoop()}save(st)}

app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.go)return go(+d.go);
 if(b.id==='snd'){st.snd=st.snd?0:1;return panel()}
 if(b.id==='reset'){const s=st.snd;st=fresh();st.snd=s;st.step=1;P=homePos();anim=null;return render()}
 if(d.q){st.ans[+d.q]=+d.o;return render()}
 if(b.id==='chkQ'){st.quizChecked=1;return render()}
 if(b.id==='restart'){const s=st.snd;st=fresh();st.snd=s;st.step=1;P=homePos();anim=null;return render()}
});

const start=d=>{st=d&&d.tubes&&d.drp?d:fresh();if(st.step===2&&!results().every(Boolean))st.step=1;P=homePos();render()};
start(saved);
}});
