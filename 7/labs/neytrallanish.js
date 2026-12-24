/* 5.5-mavzu. Neytrallanish reaksiyasi */
LAB({id:'neytrallanish',bob:5,mavzu:'5.5',title:'Neytrallanish reaksiyasi',text:'Kislotaga ishqor qo‘shing va pH aynan 7 bo‘lganda to‘xtang.',
 icon:'<path d="M0 126h300v24H0z" fill="#a9622e"/><path d="M196 8v116M120 122h92" stroke="#7d9097" stroke-width="7"/><path d="M142 34h56" stroke="#5f7076" stroke-width="6"/><rect x="142" y="4" width="14" height="42" fill="#c9dcf3" stroke="#6f8d96" stroke-width="2"/><path d="M138 50h22" stroke="#c93a1e" stroke-width="7" stroke-linecap="round"/><path d="M141 62v12l-30 40q-4 6 4 6h68q8 0 4-6l-30-40V62" fill="#f7fcfd" stroke="#6f8d96" stroke-width="3"/><path d="M125 96h48l12 17q3 5-3 5h-66q-6 0-3-5z" fill="#9dbd1e"/><g stroke="#6f8d96" stroke-width="2"><circle cx="40" cy="60" r="17" fill="#c62f1f"/><circle cx="82" cy="60" r="17" fill="#e38428"/><circle cx="240" cy="60" r="17" fill="#4c9a4a"/><circle cx="278" cy="60" r="17" fill="#2c3285"/></g>',
mount(app,{steps,save,done,saved}){
const QS=[
 {q:'pH qiymati 7 ga teng bo‘lgan eritma muhiti qanday?',o:['Kislotali','Neytral','Ishqoriy'],a:1,why:'pH = 7 — neytral, 7 dan kichik — kislotali, 7 dan katta — ishqoriy.'},
 {q:'Kislota va ishqor o‘zaro ta’sirlashganda nima hosil bo‘ladi?',o:['Tuz va suv','Tuz va vodorod','Faqat suv'],a:0,why:'Kislota + ishqor → tuz + suv. Bu tajribada natriy xlorid va suv hosil bo‘ldi.'},
 {q:'Nima uchun ishqorni oxirida tomchilatib qo‘shish kerak?',o:['Ishqorni tejash uchun','Eritma qizib ketmasligi uchun','pH 7 ga yaqin joyda bir tomchi ham pH ni keskin o‘zgartiradi'],a:2,why:'Grafikka qarang: 7 atrofida chiziq deyarli tik ko‘tariladi.'},
 {q:'Neytral eritmaga yana ishqor qo‘shilsa, nima bo‘ladi?',o:['pH pasayadi, eritma qizaradi','pH ortadi, eritma ishqoriy bo‘ladi','Hech narsa o‘zgarmaydi'],a:1,why:'Ortiqcha ishqor eritmani ishqoriy qiladi, pH 7 dan oshadi.'},
 {q:'Tish pastasi nima uchun kuchsiz ishqoriy bo‘ladi?',o:['Og‘iz bo‘shlig‘idagi kislotani neytrallash uchun','Yaxshi ko‘pirishi uchun','Ta’mi yoqimli bo‘lishi uchun'],a:0,why:'Bakteriyalar hosil qilgan kislota tishni yemiradi, ishqoriy pasta uni neytrallaydi.'}
];
/* Model. Birlik 0,005 mmol: 50 ml 0,1 M kislota = 1000; ishqor tomchisi (0,05 ml, 0,2 M) = 2; kislota tomchisi (0,05 ml, 0,1 M) = 1 */
const DROP=.05, FULL=1000;
const net=()=>2*st.b-st.a-FULL;
const vol=()=>50+DROP*(st.b+st.a);
const pH=n=>{const c=n*.005/vol();return Math.max(0,Math.min(14,7+Math.asinh(c/2e-7)/Math.LN10))};
const dye=p=>mixc('#dff1f6',phCol(p),[0,.4,.7,.9][Math.min(3,st.ind)]);
const fmt=(x,d=1)=>x.toFixed(d).replace('.',',');

const $=i=>document.getElementById(i);
const T=300, BX=205, DOCK={x:209,y:213};
const HOME={flask:{x:118,y:219},cyl:{x:42,y:208},ind:{x:38,y:82},acid:{x:98,y:82}};
let st,P,drag=null,anim=null,loopOn=false,last=0,acc=0,actx=null,falls=[],plume=0,sndT=0,sig='';
const fresh=()=>({step:0,acidIn:0,ind:0,dock:0,b:0,a:0,mix:-FULL,flow:0,curve:[],done:null,over:0,ans:QS.map(()=>null),chk:0,snd:1,
 msg:'Kislota o‘lchangan silindrni kolba ustiga olib boring.',mk:''});
const home=()=>({flask:st.dock?{...DOCK}:{...HOME.flask},cyl:{...HOME.cyl},ind:{...HOME.ind},acid:{...HOME.acid},park:null});

/* ovoz */
function ac(){if(!st.snd)return null;try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();actx.resume();return actx}catch(e){return null}}
function drip(d=0){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+d;o.frequency.setValueAtTime(1300,t);o.frequency.exponentialRampToValueAtTime(380,t+.11);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.13,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.15);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.18)}
function hiss(dur,f,v){const a=ac();if(!a)return;const n=a.sampleRate*dur|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(a.destination);s.start()}

/* chizish: og‘iz markazi = 0,0 */
const FL='M-10 0V24L-34 74Q-37 81 -29 81H29Q37 81 34 74L10 24V0';
const lvl=v=>78-v*.42;
function flask(v,col,id='f',pl=0){
 const y=lvl(v);
 return `<clipPath id="${id}"><path d="${FL}Z"/></clipPath><path d="${FL}" fill="#f7fcfd" fill-opacity=".65"/>`+
 (v>0?`<g clip-path="url(#${id})"><rect x="-40" y="${y}" width="80" height="90" fill="${col}"/>${pl>.02?`<ellipse cx="-4" cy="${y+9}" rx="${6+9*pl}" ry="${7+7*pl}" fill="${st.ind?'#5a8fc4':'#fff'}" opacity="${(.6*pl).toFixed(2)}"/>`:''}<ellipse cx="0" cy="${y}" rx="${v>95?16:24}" ry="1.6" fill="#fff" opacity=".45"/></g>`:'')+
 `<path d="${FL}" fill="none" stroke="#6f8d96" stroke-width="2" stroke-linejoin="round"/><path d="M-13 0H13" stroke="#6f8d96" stroke-width="3" stroke-linecap="round"/><path d="M-22 60L-8 31" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>`;
}
function cyl(f,flat){let h=`<rect x="-12" y="0" width="24" height="86" fill="#f7fcfd" fill-opacity=".75" stroke="#6f8d96" stroke-width="2"/>`;
 if(f>0)h+=flat?`<rect x="-11" y="1" width="22" height="${60*f}" fill="#cfe9f2"/>`:`<rect x="-11" y="${85-62*f}" width="22" height="${62*f}" fill="#cfe9f2"/>`;
 for(let i=1;i<7;i++)h+=`<path d="M-12 ${85-i*12.4}h${i==5?11:6}" stroke="#48636c"/>`;
 return h+`<text x="5" y="25" font-size="7.5" font-weight="900" text-anchor="middle" fill="#10262c">50</text><rect x="-18" y="86" width="36" height="6" rx="2" fill="#6f8389"/>`}
const bottle=(x,l1,l2,c)=>`<g transform="translate(${x} 82)"><path d="M-8 0H8V9Q21 13 21 24V52H-21V24Q-21 13 -8 9Z" fill="${c}" stroke="#6f8d96" stroke-width="2"/><rect x="-20" y="25" width="40" height="21" fill="#fff"/><text y="34" font-size="8" font-weight="900" text-anchor="middle" fill="#10262c">${l1}</text><text y="43" font-size="7.5" font-weight="800" text-anchor="middle" fill="#48636c">${l2}</text></g>`;
const dropper=(c,b)=>`<ellipse cy="-42" rx="7" ry="10" fill="${b}"/><path d="M-3.5 -33h7V-6L0 3L-3.5 -6Z" fill="#fff" fill-opacity=".85" stroke="#6f8d96" stroke-width="1.4"/><path d="M-2 -22h4V-7L0 -1L-2 -7Z" fill="${c}"/>`;
const BUL={ind:'#2c7a4b',acid:'#c93a1e'},LIQ={ind:'#7fc241',acid:'#cfe9f2'};

function magn(){ /* byuretka shkalasi */
 const v=st.b*DROP,X=302,Y=8,W=90,H=92,cy=Y+54,k=26;
 let h=`<clipPath id="mg"><rect x="${X}" y="${Y+16}" width="${W}" height="${H-17}" rx="8"/></clipPath><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="10" fill="#fff" stroke="#1169cc" stroke-width="2"/><text x="${X+W/2}" y="${Y+12}" font-size="8.5" text-anchor="middle" font-weight="900" fill="#1169cc">BYURETKA, ml</text><g clip-path="url(#mg)"><path d="M${X+32} ${cy-4}Q${X+55} ${cy+4} ${X+78} ${cy-4}V${Y+H}H${X+32}Z" fill="#c9dcf3"/>`;
 for(let t=Math.floor((v-1.7)*10);t<=(v+1.7)*10;t++){if(t<0||t>500)continue;const y=cy+(t/10-v)*k,m=t%10==0;
  h+=`<path d="M${X+32} ${y}h${m?20:t%5==0?14:8}" stroke="#48636c" stroke-width="${m?1.6:.9}"/>`;if(m)h+=`<text x="${X+28}" y="${y+4}" font-size="12" text-anchor="end" font-weight="900" fill="#10262c">${t/10}</text>`}
 return h+`<path d="M${X+32} ${Y+14}V${Y+H}M${X+78} ${Y+14}V${Y+H}" stroke="#6f8d96" stroke-width="1.6"/></g>`}

function scene(now){
 const p=pH(st.mix),v=st.b*DROP,F=P.flask;
 let h='<rect width="400" height="340" fill="#dff4ff"/>';
 for(let y=20;y<T;y+=40)h+=`<path d="M0 ${y}H400" stroke="#c4e8fb"/>`;
 for(let x=20;x<400;x+=40)h+=`<path d="M${x} 0V${T}" stroke="#c4e8fb"/>`;
 h+=`<rect y="${T}" width="400" height="40" fill="#a9622e"/><rect y="${T-1}" width="400" height="4" fill="#e29a55"/><rect x="8" y="135" width="126" height="6" rx="2" fill="#e29a55"/>`;
 h+=bottle(38,'Indikator','universal','#cfe3a5')+bottle(98,'Kislota','HCl','#dcedf3');
 /* shtativ va byuretka */
 h+=`<rect x="160" y="294" width="118" height="7" rx="2" fill="#5f7076"/><rect x="262" y="10" width="6" height="286" fill="#7d9097"/><rect x="${BX-10}" y="60" width="72" height="6" rx="2" fill="#5f7076"/><rect x="${BX-12}" y="55" width="24" height="16" rx="3" fill="#5f7076"/>`;
 const by=16+v*3.3;
 h+=`<rect x="${BX-7}" y="8" width="14" height="180" fill="#f7fcfd" fill-opacity=".85" stroke="#6f8d96" stroke-width="1.8"/>`+(v<50?`<rect x="${BX-6}" y="${by}" width="12" height="${187-by}" fill="#c9dcf3"/>`:'');
 for(let i=0;i<=10;i++)h+=`<path d="M${BX-7} ${16+i*16.5}h${i%2?5:9}" stroke="#48636c"/>`;
 h+=`<text transform="translate(${BX+4} 150) rotate(-90)" font-size="9" font-weight="900" fill="#10262c">ISHQOR NaOH</text>`;
 h+=`<path d="M${BX-3} 188h6v22l-2 6h-2l-2-6z" fill="#dbe8f6" stroke="#6f8d96" stroke-width="1.4"/><g transform="translate(${BX} 196) rotate(${st.flow==2?90:st.flow==1?45:0})"><rect x="-13" y="-4" width="26" height="8" rx="4" fill="#c93a1e"/></g>`;
 /* pH metr */
 const inF=st.dock&&!(drag&&drag.o=='flask'),ex=inF?F.x+5:336,ey=inF?F.y+24:246;
 h+=`<path d="M346 176Q${inF?300:346} ${inF?170:205} ${ex} ${ey-38}" fill="none" stroke="#33434a" stroke-width="2.5"/>`;
 if(!inF)h+=`<path d="M314 250V294Q314 299 319 299H353Q358 299 358 294V250" fill="#d6edf4" fill-opacity=".8" stroke="#6f8d96" stroke-width="2"/>`;
 h+=`<rect x="${ex-3.5}" y="${ey-40}" width="7" height="58" rx="3" fill="#33434a"/><circle cx="${ex}" cy="${ey+19}" r="3.6" fill="#a9c9d3"/>`;
 h+=`<rect x="302" y="108" width="90" height="70" rx="10" fill="#33434a"/><rect x="309" y="126" width="76" height="40" rx="5" fill="#d5e3cf"/><text x="347" y="121" font-size="10" font-weight="900" text-anchor="middle" fill="#fff">pH metr</text><text x="347" y="156" font-size="27" font-weight="900" text-anchor="middle" fill="#10262c">${inF&&st.acidIn?fmt(p):'– –'}</text>`;
 /* tushayotgan ishqor */
 const sy=F.y+lvl(st.acidIn?vol():0);
 if(st.flow==2&&st.b<1000)h+=`<path d="M${BX} 215V${st.dock?sy:296}" stroke="#a9c6ea" stroke-width="2.6"/>`;
 for(const f of falls)h+=`<ellipse cx="${f.x}" cy="${f.y}" rx="2.3" ry="3.2" fill="${f.c}" stroke="#48636c" stroke-width=".5"/>`;
 /* kolba */
 let sw=0;if(anim&&anim.t=='swirl'){const e=(now-anim.s)/900;sw=5*Math.sin(e*22)*(1-e)}
 h+=`<g transform="translate(${F.x+sw} ${F.y})">${flask(st.acidIn*vol()*(anim&&anim.t=='pour'?Math.max(.02,anim.f):1),dye(p),'f',plume)}</g>`;
 /* silindr */
 if(anim&&anim.t=='pour'){const e=Math.min(1,(now-anim.s)/1900),tl=e<.2?e/.2:e>.85?(1-e)/.15:1;anim.f=Math.max(0,Math.min(1,(e-.2)/.6));
  if(e>.2&&e<.82)h+=`<path d="M${F.x+2} ${F.y-8}V${F.y+78}" stroke="#a9d3e2" stroke-width="4"/>`;
  h+=`<g transform="translate(${F.x-8} ${F.y-14}) rotate(${105*tl})">${cyl(1-anim.f,tl>.6)}</g>`}
 else h+=`<g transform="translate(${P.cyl.x} ${P.cyl.y})">${cyl(st.acidIn?0:1)}</g>`;
 if(!st.acidIn&&!drag)h+=`<text x="42" y="314" font-size="9.5" font-weight="900" text-anchor="middle" fill="#fff">50 ml kislota</text>`;
 for(const k of['ind','acid']){const q=P[k];h+=`<g transform="translate(${q.x} ${q.y})${P.park==k?' rotate(-28)':''}">${dropper(LIQ[k],BUL[k])}</g>`}
 return h+magn();
}

/* hisoblash */
function mark(){const v=st.b*DROP,p=pH(st.mix),l=st.curve.at(-1);if(!l||Math.abs(l[1]-p)>.12||Math.abs(l[0]-v)>.8){st.curve.push([+v.toFixed(2),+p.toFixed(2)]);if(st.curve.length>400)st.curve.splice(1,1);return 1}}
function addBase(){if(st.b>=1000){st.flow=0;say('Byuretka bo‘shadi. «Qaytadan» tugmasini bosing.','bad');return}st.b++;plume=1}
function update(dt,now){
 if(st.flow&&!st.dock){st.flow=0;say('Avval kolbani byuretka ostiga qo‘ying.','bad');panel()}
 if(st.flow==2){acc+=dt*40;while(acc>=1&&st.flow){acc--;addBase()}if(now-sndT>400){sndT=now;hiss(.5,1500,.05)}}
 else if(st.flow==1){acc+=dt/.7;if(acc>=1){acc=0;oneDrop()}}
 for(const f of falls){f.v+=520*dt;f.y+=f.v*dt;if(f.y>=f.e){f.dead=1;f.hit()}}
 falls=falls.filter(f=>!f.dead);
 plume=Math.max(0,plume-dt*(anim&&anim.t=='swirl'?4:.9));
 if(st.acidIn){const d=net()-st.mix;if(d){const s=Math.max(6,Math.abs(d)*1.6)*dt*(anim&&anim.t=='swirl'?5:1);st.mix=Math.abs(d)<=s?net():st.mix+Math.sign(d)*s;if(st.dock&&mark())graph();if(st.mix===net())settled()}}
 if(anim&&now-anim.s>(anim.t=='pour'?1900:900)){const a=anim;anim=null;if(a.t=='pour')say('Endi indikator tomizg‘ichini kolba ustiga olib boring va 3 tomchi tomizing.');panel()}
}
function settled(){
 if(!st.dock||falls.length||st.flow==2)return;
 const n=net(),p=pH(n);
 if(n===0){st.flow=0;if(!st.done){st.done={v:st.b*DROP,a:st.a};hiss(.2,2500,.04)}say(`pH = 7,0. Kislota to‘liq neytrallandi! Ishqor sarfi: ${fmt(st.b*DROP,2)} ml.`,'ok');panel()}
 else if(n>0){if(!st.over){st.over=1;panel()}say(st.done?`pH = ${fmt(p)}. Ortiqcha ishqor eritmani ishqoriy qildi.`:`pH = ${fmt(p)}: ishqor ortiqcha! ${n<=40?'Kislota tomizg‘ichi bilan bittadan tomizib, 7 ga qaytaring.':'«Qaytadan» tugmasini bosib, yana urinib ko‘ring.'}`,st.done?'':'bad')}
 else if(p>3)say(`pH = ${fmt(p)}. Juda yaqin! Endi faqat bittadan tomizing.`);
 else if(st.b)say(`pH = ${fmt(p)}. Eritma hali kislotali, ishqor qo‘shing.`);
}
function oneDrop(){if(st.b>=1000)return addBase();const e=P.flask.y+lvl(vol());falls.push({x:BX,y:217,v:60,e,c:'#c9dcf3',hit(){addBase();drip()}})}
function dropFrom(k){
 const F=P.flask,e=F.y+lvl(vol());
 if(k=='ind'&&st.ind>=5)return say('Indikator yetarli.');
 falls.push({x:F.x-3,y:F.y-2,v:40,e,c:LIQ[k],hit(){drip();if(k=='ind'){st.ind++;say(st.ind<3?`Indikator: ${st.ind} tomchi. Yana ${3-st.ind} ta tomizing.`:'Eritma qizardi: bu kislotali muhit. Endi kolbani byuretka ostiga suring.',st.ind<3?'':'ok')}else{st.a++;plume=.4}panel()}});
}
function frame(now){
 if(st.step!=1||!app.isConnected){loopOn=false;return}
 const dt=Math.min(.05,(now-(last||now))/1000);last=now;update(dt,now);
 const s=scene(now);if(s!==sig){sig=s;$('scene').innerHTML=s}
 requestAnimationFrame(frame);
}
function say(m,k=''){if(st.msg===m&&st.mk===k)return;st.msg=m;st.mk=k;const e=$('msg');if(e){e.textContent=m;e.className='msg '+k}}

/* sudrash va bosish */
const pt=e=>{const s=$('scene'),q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(s.getScreenCTM().inverse())};
function hit(q){
 for(const k of['ind','acid']){const p=P[k];if(P.park==k?(q.x>p.x-42&&q.x<p.x+10&&q.y>p.y-58&&q.y<p.y+4):(Math.abs(q.x-p.x)<24&&q.y>p.y-56&&q.y<p.y+52))return k}
 if(Math.abs(q.x-BX)<22&&q.y>184&&q.y<208)return'valve';
 if(Math.abs(q.x-P.flask.x)<38&&q.y>P.flask.y-6&&q.y<P.flask.y+88)return'flask';
 if(!st.acidIn&&Math.abs(q.x-P.cyl.x)<22&&q.y>P.cyl.y-6&&q.y<P.cyl.y+96)return'cyl';
}
const near=(p,dx,up,dn)=>Math.abs(p.x-P.flask.x)<dx&&p.y>P.flask.y-up&&p.y<P.flask.y+dn;
function pour(){P.cyl={...HOME.cyl};st.acidIn=1;st.mix=net();anim={t:'pour',s:performance.now(),f:0};hiss(1.4,900,.12)}
function park(k){
 if(!st.acidIn){P[k]={...HOME[k]};return say('Avval kolbaga kislota quying.','bad')}
 for(const o of['ind','acid'])if(o!=k)P[o]={...HOME[o]};
 P.park=k;P[k]={x:P.flask.x-7,y:P.flask.y-7};say(`Tomizg‘ichni bosing — 1 tomchi ${k=='ind'?'indikator':'kislota'}.`)}
function unpark(){if(P.park){P[P.park]={...HOME[P.park]};P.park=null}}
function dock(){unpark();st.dock=1;P.flask={...DOCK};mark();
 say(st.ind?'pH metr eritma muhitini ko‘rsatmoqda. Kranni oching: avval oqim, 24 ml dan keyin tomchilab.':'Indikator tomizilmagan: rang ko‘rinmaydi. Uni hozir ham qo‘shishingiz mumkin.',st.ind?'':'bad');panel()}
function tap(k){
 if(k=='cyl')return pour();
 if(k=='valve')return flow((st.flow+1)%3);
 if(k=='flask'){if(!st.acidIn)return say('Kolba bo‘sh. Avval kislota quying.','bad');if(!st.dock&&st.ind>=3)return dock();anim={t:'swirl',s:performance.now()};hiss(.7,1800,.05);return}
 if(P.park==k)dropFrom(k);else park(k);
}
function flow(n){if(n&&!st.dock)return say('Avval kolbani byuretka ostiga qo‘ying.','bad');if(n)unpark();st.flow=n;acc=n==1?.8:0;if(n==2)say('Ishqor oqmoqda. Shkalani kuzating va 24 ml atrofida kranni yoping.');if(n==1)say('Ishqor tomchilab tushmoqda. Rang va pH ni kuzating.');panel()}
app.addEventListener('pointerdown',e=>{const s=e.target.closest('#scene');if(!s||(anim&&anim.t=='pour'))return;const q=pt(e),o=hit(q);if(!o)return;e.preventDefault();ac();const p=P[o]||q;drag={o,dx:p.x-q.x,dy:p.y-q.y,sx:q.x,sy:q.y,m:0,was:P.park};s.setPointerCapture(e.pointerId)});
app.addEventListener('pointermove',e=>{if(!drag||drag.o=='valve')return;const q=pt(e);if(!drag.m&&Math.hypot(q.x-drag.sx,q.y-drag.sy)<6)return;
 if(!drag.m){drag.m=1;if(P.park==drag.o||drag.o=='flask')P.park==drag.o?P.park=null:unpark();if(drag.o=='flask')st.flow=0}
 P[drag.o]={x:Math.max(15,Math.min(385,q.x+drag.dx)),y:Math.max(45,Math.min(225,q.y+drag.dy))}});
function up(e){
 if(!drag)return;const{o,m}=drag;drag=null;
 if(e.type=='pointercancel'||!m){if(m)P=home();else if(e.type=='pointerup')tap(o);return}
 const p=P[o];
 if(o=='cyl')near(p,45,130,40)?pour():(P.cyl={...HOME.cyl},say('Silindrni kolba og‘ziga yaqinroq olib boring.'));
 else if(o=='flask'){const d=Math.abs(p.x-DOCK.x)<50;if(d&&!st.acidIn){P.flask={...HOME.flask};say('Avval kolbaga kislota quying.','bad')}else if(d)dock();else{st.dock=0;P.flask={...HOME.flask};panel()}}
 else near(p,45,70,40)?park(o):(P[o]={...HOME[o]});
}
app.addEventListener('pointerup',up);app.addEventListener('pointercancel',up);

/* grafik */
function chart(c,mk){
 const X=v=>34+v*5.5,Y=p=>176-p*11.6;
 let h=`<svg class="chart" viewBox="0 0 320 214" role="img" aria-label="Qo‘shilgan ishqor hajmiga qarab pH o‘zgarishi grafigi">`;
 for(let i=0;i<14;i++)h+=`<rect x="26" y="${Y(i+1)}" width="8" height="11.8" fill="${phCol(i+.5)}"/>`;
 for(const p of[0,7,14])h+=`<path d="M34 ${Y(p)}H309" stroke="var(--line)" ${p==7?'stroke-dasharray="4 4" stroke-width="2"':''}/><text x="21" y="${Y(p)+4}" font-size="12" text-anchor="end">${p}</text>`;
 for(const v of[0,10,20,30,40,50])h+=`<text x="${X(v)}" y="191" font-size="12" text-anchor="middle">${v}</text>`;
 h+=`<text x="171" y="208" font-size="12" text-anchor="middle">Qo‘shilgan ishqor, ml</text><text x="40" y="${Y(14)+13}" font-size="12">pH</text><text x="306" y="${Y(7)-5}" font-size="12" text-anchor="end">neytral</text>`;
 if(c.length)h+=`<polyline points="${c.map(([v,p])=>X(v)+','+Y(p)).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>`;
 const l=mk||c.at(-1);if(l)h+=`<circle cx="${X(l[0])}" cy="${Y(l[1])}" r="6" fill="${phCol(l[1])}" stroke="var(--ink)" stroke-width="2"/>`;
 return h+'</svg>'}
function graph(){const g=$('graph');if(g)g.innerHTML=chart(st.curve)}

/* ekranlar */
function snap(){save({...st,flow:0})}
function panel(){
 const p=$('panel');if(!p)return;
 const L=[[st.acidIn,'Kislotani kolbaga quying','50 ml suyultirilgan xlorid kislota'],[st.ind>=3,'Universal indikator tomizing',`${Math.min(st.ind,3)}/3 tomchi`],[st.dock,'Kolbani byuretka ostiga qo‘ying','pH metr o‘zi ulanadi'],[st.done,'Ishqor qo‘shib, pH ni 7 ga yetkazing','24 ml gacha oqim, keyin bittadan tomchi'],[st.done&&st.over,'Qo‘shimcha: pH 7 dan keyin yana tomizing','rang qanday o‘zgaradi?']];
 p.innerHTML=`<h2>Vazifa</h2><ul class="todo">${L.map(([y,a,b])=>`<li class="${y?'y':''}"><i>${y?'✓':''}</i><span>${a}<small>${b}</small></span></li>`).join('')}</ul>
 <h3>pH grafigi</h3><div id="graph"></div>
 <button class="pri" data-go="2" ${st.done?'':'disabled'} style="width:100%;margin-top:10px">Natijani ko‘rish →</button>
 <p class="mute" style="margin:12px 0 0">Jihozlarni sudrang yoki bosing. Kolbani bossangiz, u chayqaladi va eritma tezroq aralashadi.</p>
 <div class="row"><button id="reset">Qaytadan</button><button id="snd">Ovoz: ${st.snd?'yoqilgan':'o‘chirilgan'}</button></div>`;
 graph();
 $('tap').innerHTML=`<b>Byuretka krani</b>${['Yopiq','Tomchilab','Oqim'].map((t,i)=>`<button data-flow="${i}" class="${st.flow==i?'sel':''}" aria-pressed="${st.flow==i}" ${st.dock?'':'disabled'}>${t}</button>`).join('')}<button id="one" ${st.dock?'':'disabled'}>1 tomchi</button>`;
 snap();
}
const mini=(p,v)=>`<svg viewBox="-40 -6 80 92" aria-hidden="true">${flask(v,mixc('#dff1f6',phCol(p),.9),'m'+p)}</svg>`;
const EQ=[
 ['Konussimon kolba','Reaksiya shu idishda boradi.',`<svg viewBox="-40 -6 80 92">${'@'}</svg>`],
 ['Byuretka va shtativ','Ishqorni aniq hajmda, tomchilab qo‘shish uchun.','<svg viewBox="0 0 52 60"><path d="M40 2V56M22 56H50" stroke="#7d9097" stroke-width="5"/><path d="M14 14H40" stroke="#7d9097" stroke-width="4"/><rect x="12" y="2" width="9" height="40" fill="#c9dcf3" stroke="#6f8d96" stroke-width="2"/><path d="M8 45H25" stroke="#c93a1e" stroke-width="5"/><path d="M16.5 47V56" stroke="#6f8d96" stroke-width="3"/></svg>'],
 ['Xlorid kislota (HCl)','50 ml suyultirilgan eritma, pH 1.','<svg viewBox="-22 -2 44 96">#</svg>'],
 ['Natriy gidroksid (NaOH)','Ishqor eritmasi, byuretkaga solingan.','<svg viewBox="-24 -4 48 60"><path d="M-8 0H8V9Q21 13 21 24V52H-21V24Q-21 13 -8 9Z" fill="#c9dcf3" stroke="#6f8d96" stroke-width="2"/><rect x="-20" y="25" width="40" height="17" fill="#fff"/><text y="38" font-size="12" font-weight="900" text-anchor="middle" fill="#10262c">NaOH</text></svg>'],
 ['Universal indikator','pH ga qarab rangini o‘zgartiradi.','<svg viewBox="-14 -54 28 60">%</svg>'],
 ['pH metr','Eritmaning pH qiymatini aniq ko‘rsatadi.','<svg viewBox="0 0 52 60"><rect x="4" y="4" width="44" height="32" rx="6" fill="#33434a"/><rect x="9" y="10" width="34" height="19" rx="3" fill="#d5e3cf"/><text x="26" y="25" font-size="14" font-weight="900" text-anchor="middle" fill="#10262c">7,0</text><path d="M26 36V56" stroke="#6f8d96" stroke-width="5" stroke-linecap="round"/></svg>']
];
const V=[
()=>`<div class="card"><h2>Tajriba uchun jihozlar</h2><p class="mute" style="margin:0">Kislotaga ishqorni oz-ozdan qo‘shamiz va eritma neytral (pH = 7) bo‘lgan paytni topamiz.</p>
<div class="eq">${EQ.map(([n,u,s])=>`<div>${s.replace('@',flask(50,'#dff1f6','e0')).replace('#</svg>',cyl(1)+'</svg>').replace('%',dropper(LIQ.ind,BUL.ind))}<span><b>${n}</b><small>${u}</small></span></div>`).join('')}</div>
<button class="pri" data-go="1">Tajribani boshlash →</button></div>`,
()=>`<div class="lab"><div class="card scene"><svg id="scene" viewBox="0 0 400 340" role="img" aria-label="Laboratoriya stoli: kolba, kislotali silindr, indikator, byuretka va pH metr"></svg><div class="tap" id="tap"></div><div class="msg ${st.mk}" id="msg" aria-live="polite">${st.msg}</div></div><div class="card" id="panel"></div></div>`,
()=>`<div class="card"><p class="big">Kislota neytrallandi: 50 ml kislotaga ${fmt(st.done.v,2)} ml ishqor ketdi, pH = 7,0</p>
<div class="res"><div><h3>pH qanday o‘zgardi</h3>${chart(st.curve,[st.done.v,7])}<p class="mute" style="margin:6px 0 0">Boshida pH sekin ortadi, 7 atrofida esa keskin sakraydi. Shuning uchun oxirida bittadan tomizamiz.</p></div>
<div><h3>Eritma rangi</h3><div class="four">${[[1,50,'kislotali'],[4,74,'kuchsiz kislotali'],[7,75,'neytral'],[9,76,'ishqoriy']].map(([p,v,t])=>`<div>${mini(p,v)}pH ${p}<small>${t}</small></div>`).join('')}</div>
<h3 style="margin-top:20px">Reaksiya</h3><div class="rx"><span>HCl<small>xlorid kislota</small></span>+<span>NaOH<small>natriy gidroksid</small></span>→<span>NaCl<small>tuz</small></span>+<span>H₂O<small>suv</small></span></div></div></div>
<div class="note">${st.done.a?`Siz ${st.done.a} tomchi kislota qaytarib qo‘shdingiz, shuning uchun ishqor sarfi 25 ml dan ko‘proq. `:''}Bu modelda eritmalar shunday tanlanganki, 50 ml kislotani neytrallash uchun 25 ml ishqor kerak.</div>
<div class="row"><button data-go="1">← Tajribaga qaytish</button><button class="pri" data-go="3">Xulosaga o‘tish →</button></div></div>`,
()=>`<div class="card"><h2>Xulosa</h2>${QS.map((q,i)=>`<div class="q"><b>${i+1}. ${q.q}</b><div class="opts">${q.o.map((o,j)=>{const s=st.ans[i]===j;return`<button class="opt ${s?'sel':''} ${st.chk?(j==q.a?'good':s?'wrong':''):''}" data-q="${i}" data-o="${j}" ${st.chk?'disabled':''}>${st.chk&&j==q.a?'✓ ':st.chk&&s?'✗ ':''}${o}</button>`}).join('')}</div>${st.chk?`<div class="note ${st.ans[i]==q.a?'ok':'bad'}">${q.why}</div>`:''}</div>`).join('')}
<div class="row"><button data-go="2">← Natija</button>${st.chk?'<button class="pri" id="reset">Tajribani qaytadan bajarish</button>':`<button class="pri" id="chk" ${st.ans.includes(null)?'disabled':''}>Tekshirish</button>`}</div></div>`
];
function render(){steps(st.step);app.innerHTML=V[st.step]();sig='';if(st.step==1){panel();if(!loopOn){loopOn=true;last=0;requestAnimationFrame(frame)}}snap()}
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.go){st.flow=0;st.step=+d.go;if(d.go==2)done();P=home();render();return scrollTo(0,0)}
 if(d.flow)return flow(+d.flow);
 if(b.id=='one'){st.flow=0;unpark();oneDrop();return panel()}
 if(b.id=='snd'){st.snd^=1;return panel()}
 if(b.id=='reset'){const s=st.snd;st=fresh();st.snd=s;st.step=1;anim=null;falls=[];plume=0;P=home();render();return scrollTo(0,0)}
 if(d.q){st.ans[d.q]=+d.o;render();return app.querySelector(`[data-q="${d.q}"][data-o="${d.o}"]`).focus()}
 if(b.id=='chk'){st.chk=1;render()}
});
const start=d=>{st=d&&d.curve?d:fresh();P=home();render()};
start(saved);
}});
