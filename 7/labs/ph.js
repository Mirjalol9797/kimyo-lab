/* 5.4-mavzu. Eritmalarning pH qiymatini universal indikator qog‘ozi va pH metr bilan aniqlash.
   pH qiymatlari darslikdagi 5.17-rasmdan olingan. */
LAB({id:'ph',bob:5,mavzu:'5.4',title:'Eritmalarning pH qiymati',text:'Limon, soda, tish pastasi: indikator qog‘ozi bilan qaysi biri kislotali ekanini toping.',
 icon:PH.map((c,i)=>`<rect x="${i*20}" width="20.5" height="50" fill="${c}"/><text x="${i*20+10}" y="32" font-size="14" font-weight="900" text-anchor="middle" fill="${i>3&&i<9?'#10262c':'#fff'}">${i}</text>`).join('')+'<path d="M0 132h300v18H0z" fill="#75563d"/><g stroke="#6f8d96" stroke-width="3" fill="#f7fcfd"><path d="M36 72v52q0 7 7 7h44q7 0 7-7V72M121 72v52q0 7 7 7h44q7 0 7-7V72M206 72v52q0 7 7 7h44q7 0 7-7V72"/></g><path d="M38 92h54v36H38z" fill="#f3e58a"/><path d="M123 92h54v36h-54z" fill="#cfe9f2"/><path d="M208 92h54v36h-54z" fill="#e9f1f0"/><g stroke="#48636c"><rect x="58" y="58" width="14" height="52" fill="#d4461f"/><rect x="143" y="58" width="14" height="52" fill="#9dbd1e"/><rect x="228" y="58" width="14" height="52" fill="#4c9a4a"/></g>',
mount(app,{steps,save,done,saved}){
const S=[
 {n:['Toza','suv'],p:7,c:'#d3ecf5'},{n:['Limon','sharbati'],p:2,c:'#f4e895'},{n:['Ammiak','eritmasi'],p:11,c:'#dcebf0'},{n:['Pomidor','sharbati'],p:4,c:'#d9503a'},
 {n:['Ichimlik','sodasi'],p:9,c:'#e6f0f0'},{n:['Yomg‘ir','suvi'],p:6,c:'#cfe6ee'},{n:['Tish','pastasi'],p:8,c:'#c3e6e8'},{n:['Sirka','kislota'],p:3,c:'#eef0dc'}
];
const name=i=>S[i].n.join(' ');
const ink=p=>p>3&&p<9?'#10262c':'#fff'; /* och ranglar ustida to‘q matn */
const kind=p=>p<7?'kislotali':p>7?'ishqoriy':'neytral';
const QS=[
 {q:'Limon sharbatining pH qiymati 2, pomidor sharbatiniki 4. Qaysi biri kislotaliroq?',o:['Pomidor sharbati','Limon sharbati','Ikkalasi bir xil'],a:1,why:'pH qanchalik kichik bo‘lsa, eritma shunchalik kislotali bo‘ladi.'},
 {q:'Qaysi eritma ishqoriy?',o:['Sirka kislota','Toza suv','Ichimlik sodasi eritmasi'],a:2,why:'Sodaning pH qiymati 9, ya’ni 7 dan katta.'},
 {q:'Toza suvga botirilgan indikator qog‘ozi nimani ko‘rsatadi?',o:['Neytral muhit, pH 7','Kislotali muhit, pH 2','Ishqoriy muhit, pH 11'],a:0,why:'Toza suvning pH qiymati 7 — neytral.'},
 {q:'Nima uchun pH metr elektrodi har o‘lchashdan keyin distillangan suvda yuviladi?',o:['Elektrod sovishi uchun','Oldingi eritma qoldig‘i natijani buzmasligi uchun','Eritma rangi o‘zgarmasligi uchun'],a:1,why:'Elektrodda qolgan eritma keyingi eritmaga aralashib, noto‘g‘ri natija beradi.'},
 {q:'pH ni aniqroq o‘lchash uchun nimadan foydalaniladi?',o:['Universal indikator qog‘ozi','O‘lchov silindri','pH metr'],a:2,why:'Qog‘oz taxminiy qiymatni rang orqali, pH metr esa aniq sonni ko‘rsatadi.'}
];
const $=i=>document.getElementById(i);
/* og‘iz markazlari */
const G=S.map((s,i)=>({x:36+(i%4)*64,y:i<4?78:226}));
const HOME={paper:{x:356,y:232},el:{x:300,y:246}};
const fresh=()=>({step:0,paper:S.map(()=>null),meter:S.map(()=>null),wet:null,tool:'paper',at:null,dirty:null,ans:QS.map(()=>null),chk:0,snd:1,msg:'Indikator qog‘ozini sudrab eritmaga botiring yoki stakanni bosing.',mk:''});
let st,P,drag=null,anim=null,loopOn=false,sig='',actx=null;
const elPos=()=>st.at==null?{...HOME.el}:{x:G[st.at].x+9,y:G[st.at].y+18};
const home=()=>({paper:{...HOME.paper},el:elPos()});

function plop(f=600){if(!st.snd)return;try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();actx.resume();const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f/2.5,t+.13);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.2)}catch(e){}}
function say(m,k=''){st.msg=m;st.mk=k;const e=$('msg');if(e){e.textContent=m;e.className='msg '+k}}

/* chizish */
const strip=(c,top='#d9ab2e')=>`<rect x="-6" y="-34" width="12" height="54" rx="1.5" fill="${top}" stroke="#6b5620" stroke-width="1"/><path d="M-5.5 2H5.5V19.5H-5.5Z" fill="${c}"/>`;
function glass(i,inside=''){
 const s=S[i],m=st.paper[i];
 return `<g transform="translate(${G[i].x} ${G[i].y})">${inside}<path d="M-23 14H23V50Q23 55 18 55H-18Q-23 55 -23 50Z" fill="${s.c}" fill-opacity=".82"/><path d="M-23 14H23" stroke="#fff" stroke-width="1.5" opacity=".7"/><path d="M-24 0V50Q-24 56 -18 56H18Q24 56 24 50V0" fill="none" stroke="#6f8d96" stroke-width="2"/><path d="M-18 6V46" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>`+
 (m!=null?`<rect x="-14" y="24" width="28" height="22" rx="5" fill="${PH[m]}" stroke="#fff" stroke-width="2"/><text y="40" font-size="15" font-weight="900" text-anchor="middle" fill="${ink(m)}">${m}</text>`:'')+'</g>'}
function scene(now){
 let h='<rect width="400" height="340" fill="#e6eef0"/>';
 for(let y=20;y<284;y+=40)h+=`<path d="M0 ${y}H400" stroke="#d6e2e5"/>`;
 for(let x=20;x<400;x+=40)h+=`<path d="M${x} 0V284" stroke="#d6e2e5"/>`;
 h+='<rect x="4" y="134" width="256" height="7" rx="2" fill="#9b7656"/><rect y="282" width="400" height="58" fill="#75563d"/><rect y="281" width="400" height="4" fill="#9b7656"/>';
 S.forEach((s,i)=>{const y=i<4?153:300,f=i<4?'#10262c':'#fff';h+=`<text x="${G[i].x}" y="${y}" font-size="11.5" font-weight="800" text-anchor="middle" fill="${f}">${s.n[0]}<tspan x="${G[i].x}" dy="12.5">${s.n[1]}</tspan></text>`});
 h+='<text x="300" y="300" font-size="10.5" font-weight="800" text-anchor="middle" fill="#fff">Distillangan<tspan x="300" dy="12.5">suv</tspan></text><text x="362" y="300" font-size="10.5" font-weight="800" text-anchor="middle" fill="#fff">Indikator<tspan x="362" dy="12.5">qog‘ozi</tspan></text>';
 /* pH metr */
 const e=P.el,rd=st.at!=null&&!(drag&&drag.o=='el')?read(st.at):null;
 const el=(x,y)=>`<rect x="${x-3.5}" y="${y-44}" width="7" height="60" rx="3" fill="#33434a"/><circle cx="${x}" cy="${y+17}" r="3.8" fill="${st.dirty!=null&&st.at==null?S[st.dirty].c:'#a9c9d3'}" stroke="#33434a"/>`;
 h+=`<path d="M336 98Q${(336+e.x)/2} ${Math.max(120,e.y-60)} ${e.x} ${e.y-42}" fill="none" stroke="#33434a" stroke-width="2.5"/><rect x="284" y="20" width="106" height="80" rx="11" fill="#33434a"/><rect x="292" y="40" width="90" height="48" rx="6" fill="#d5e3cf"/><text x="337" y="34" font-size="12" font-weight="900" text-anchor="middle" fill="#fff">pH metr</text><text id="rd" x="337" y="76" font-size="33" font-weight="900" text-anchor="middle" fill="#10262c">${rd==null?'– –':rd.toFixed(1).replace('.',',')}</text>`;
 const dip=anim?Math.sin(Math.PI*Math.min(1,(now-anim.s)/1100)):0;
 S.forEach((s,i)=>{let ins='';
  if(st.at===i&&!(drag&&drag.o=='el'))ins+=el(9,18);
  if(anim&&anim.i===i)ins+=`<g transform="translate(-6 ${-26+dip*44})">${strip((now-anim.s)>500?PH[s.p]:'#d9ab2e')}</g>`;
  else if(st.wet===i&&!(drag&&drag.o=='paper'))ins+=`<g transform="translate(-6 -26)">${strip(PH[s.p])}</g>`;
  h+=glass(i,ins)});
 /* yuvish stakani */
 h+=st.at==null&&!(drag&&drag.o=='el')?el(e.x,e.y):'';
 h+='<path d="M276 246H324V277Q324 281 319 281H281Q276 281 276 277Z" fill="#cfe9f2" fill-opacity=".75"/><path d="M275 226V276Q275 282 281 282H319Q325 282 325 276V226" fill="none" stroke="#6f8d96" stroke-width="2"/>';
 /* qog‘oz qutisi */
 for(let k=0;k<3;k++)h+=`<g transform="translate(${350+k*12} 244)">${strip('#d9ab2e')}</g>`;
 h+='<path d="M340 246H386V282H340Z" fill="#fff" stroke="#48636c" stroke-width="2"/>'+PH.filter((_,i)=>i%2).map((c,i)=>`<rect x="${343+i*5.8}" y="260" width="5.8" height="16" fill="${c}"/>`).join('')+'<text x="363" y="256" font-size="9.5" font-weight="900" text-anchor="middle" fill="#10262c">pH 0–14</text>';
 if(drag&&drag.m){const p=P[drag.o];h+=drag.o=='el'?el(p.x,p.y):`<g transform="translate(${p.x} ${p.y})">${strip('#d9ab2e')}</g>`}
 return h;
}
/* o‘lchash */
const read=i=>st.mis!=null?st.mis:S[i].p;
function dipPaper(i){
 if(anim)return;
 if(st.wet!=null&&st.wet!==i)return say(`Avval ${name(st.wet)} qog‘ozini shkala bilan taqqoslang.`,'bad');
 st.tool='paper';anim={i,s:performance.now()};st.wet=null;plop();say(`Qog‘oz botirildi: ${name(i)}…`);ui()}
function dipMeter(i){
 st.tool='meter';
 if(st.at===i)return;
 const bad=st.dirty!=null&&st.dirty!==i;
 st.mis=bad?Math.round((S[i].p*.65+S[st.dirty].p*.35)*10)/10:null;
 if(bad&&st.mis===S[i].p)st.mis+=.4;
 st.at=i;P.el=elPos();plop(420);
 if(bad)say('Elektrod yuvilmagan, natija noto‘g‘ri! Elektrodni distillangan suvga botiring va qayta o‘lchang.','bad');
 else{st.meter[i]=S[i].p;say(`${name(i)}: pH = ${S[i].p},0 — ${kind(S[i].p)}. Endi elektrodni distillangan suvda yuving.`,'ok')}
 st.dirty=i;ui()}
function wash(){st.at=null;st.mis=null;const d=st.dirty!=null;st.dirty=null;P.el=elPos();plop(500);say(d?'Elektrod yuvildi. Keyingi eritmani o‘lchashingiz mumkin.':'Elektrod toza. Uni eritmaga botiring.');ui()}
function guess(p){
 const i=st.wet;if(i==null)return;
 if(Math.abs(p-S[i].p)>1)return say(`pH ${p} rangi mos emas. Qog‘oz rangiga yana diqqat bilan qarang.`,'bad');
 st.paper[i]=S[i].p;st.wet=null;
 const left=st.paper.filter(x=>x==null).length;
 say(`${name(i)}: pH ${S[i].p} — ${kind(S[i].p)}. ${left?`Yana ${left} ta eritma qoldi.`:'Barcha eritmalar tekshirildi!'}`,'ok');ui()}

function frame(now){
 if(st.step!=1||!app.isConnected){loopOn=false;return}
 if(anim&&now-anim.s>1100){st.wet=anim.i;anim=null;say('Qog‘oz rangi o‘zgardi. Pastdagi shkaladan xuddi shunday rangni tanlang.');ui()}
 const s=scene(now);if(s!==sig){sig=s;$('scene').innerHTML=s}
 requestAnimationFrame(frame);
}
/* sudrash */
const pt=e=>{const s=$('scene'),q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(s.getScreenCTM().inverse())};
const over=(p,d=30)=>G.findIndex(g=>Math.abs(p.x-g.x)<d&&p.y>g.y-36&&p.y<g.y+58);
function hit(q){
 if(Math.abs(q.x-P.el.x)<13&&q.y>P.el.y-50&&q.y<P.el.y-(st.at==null?20:16))return{o:'el'};
 if(q.x>334&&q.y>205&&q.y<330)return{o:'paper'};
 if(q.x>268&&q.x<332&&q.y>195&&q.y<330)return{o:'el',w:1};
 const i=over(q);return i>=0?{o:'glass',i}:null}
app.addEventListener('pointerdown',e=>{const s=e.target.closest('#scene');if(!s||anim)return;const q=pt(e),h=hit(q);if(!h)return;e.preventDefault();drag={...h,sx:q.x,sy:q.y,m:0};s.setPointerCapture(e.pointerId)});
app.addEventListener('pointermove',e=>{if(!drag||drag.o=='glass'||(drag.w&&st.at!=null))return;const q=pt(e);if(!drag.m&&Math.hypot(q.x-drag.sx,q.y-drag.sy)<6)return;drag.m=1;P[drag.o]={x:Math.max(8,Math.min(392,q.x)),y:Math.max(46,Math.min(310,q.y))}});
function up(e){
 if(!drag)return;const d=drag;drag=null;
 if(e.type=='pointercancel'){P=home();return}
 if(d.m){const p=P[d.o],i=over(p);P=home();
  if(d.o=='paper')i>=0?dipPaper(i):say('Qog‘ozni stakan ustiga olib boring.');
  else if(i>=0)dipMeter(i);else if(p.x>262&&p.x<338&&p.y>180)wash();else P.el=elPos();
  return}
 if(d.o=='glass')return st.tool=='meter'?dipMeter(d.i):dipPaper(d.i);
 if(d.o=='paper'){st.tool='paper';say('Qog‘oz tanlandi. Eritmali stakanni bosing.');return ui()}
 if(st.at!=null||st.dirty!=null)return wash();
 st.tool='meter';say('pH metr tanlandi. Eritmali stakanni bosing.');ui();
}
app.addEventListener('pointerup',up);app.addEventListener('pointercancel',up);

/* ekranlar */
function ui(){
 if(!$('panel'))return;
 const a=st.paper.filter(x=>x!=null).length,m=st.meter.filter(x=>x!=null).length,w=st.wet;
 $('tools').innerHTML=[['paper','Indikator qog‘ozi'],['meter','pH metr']].map(([k,t])=>`<button data-tool="${k}" class="${st.tool==k?'sel':''}" aria-pressed="${st.tool==k}">${t}</button>`).join('');
 $('cmp').innerHTML=`<p>${w!=null?`<span class="strip" style="background:${PH[S[w].p]}"></span>${name(w)}: qaysi rangga mos?`:'pH solishtirma shkalasi'}</p><div class="ph">${PH.map((c,i)=>`<button data-ph="${i}" style="background:${c};color:${ink(i)}" aria-label="pH ${i}" ${w==null?'disabled':''}>${i}</button>`).join('')}</div>`;
 $('panel').innerHTML=`<h2>Vazifa</h2><ul class="todo">${[[a==8,'8 ta eritmani indikator qog‘ozi bilan tekshiring',`${a}/8 tayyor`],[m>=2,'Qo‘shimcha: pH metr bilan ham o‘lchang',`${m}/8 · har safar elektrodni yuving`]].map(([y,t,s])=>`<li class="${y?'y':''}"><i>${y?'✓':''}</i><span>${t}<small>${s}</small></span></li>`).join('')}</ul>
 <button class="pri" data-go="2" ${a==8?'':'disabled'} style="width:100%">Natijani ko‘rish →</button>
 <h3 style="margin-top:18px">Qanday ishlaydi</h3><ol class="how"><li>Indikator qog‘ozini eritmaga botiring.</li><li>Rangini shkala bilan taqqoslab, mos sonni bosing.</li><li>pH metr elektrodini eritmaga botirsangiz, aniq son chiqadi. Keyin uni distillangan suvda yuving.</li></ol>
 <div class="row"><button id="reset">Qaytadan</button><button id="snd">Ovoz: ${st.snd?'yoqilgan':'o‘chirilgan'}</button></div>`;
 save(st)}
const ic=(b,v)=>`<svg viewBox="${v}">${b}</svg>`;
const EQ=()=>[
 ['8 xil eritma','Sharbat, soda, tish pastasi, suv va boshqalar.',ic('<path d="M-23 14H23V50Q23 55 18 55H-18Q-23 55 -23 50Z" fill="#f4e895"/><path d="M-24 0V50Q-24 56 -18 56H18Q24 56 24 50V0" fill="none" stroke="#6f8d96" stroke-width="3"/>','-28 -4 56 64')],
 ['Universal indikator qog‘ozi','Eritmaning pH qiymatiga qarab rangini o‘zgartiradi.',ic(`<g transform="translate(-9 8)">${strip(PH[2])}</g><g transform="translate(9 8)">${strip(PH[9])}</g>`,'-24 -30 48 62')],
 ['pH shkalasi','Qog‘oz rangini solishtirib, pH ni topish uchun.',ic(PH.filter((_,i)=>i%2==0).map((c,i)=>`<rect x="${(i%4)*13}" y="${i<4?6:32}" width="12" height="22" fill="${c}"/>`).join(''),'0 0 52 60')],
 ['pH metr','pH ni tez va aniq o‘lchaydi.',ic('<rect x="4" y="4" width="44" height="32" rx="6" fill="#33434a"/><rect x="9" y="10" width="34" height="19" rx="3" fill="#d5e3cf"/><text x="26" y="25" font-size="14" font-weight="900" text-anchor="middle" fill="#10262c">7,0</text><path d="M26 36V56" stroke="#6f8d96" stroke-width="5" stroke-linecap="round"/>','0 0 52 60')],
 ['Distillangan suv','pH metr elektrodini yuvish uchun.',ic('<path d="M-23 14H23V50Q23 55 18 55H-18Q-23 55 -23 50Z" fill="#cfe9f2"/><path d="M-24 0V50Q-24 56 -18 56H18Q24 56 24 50V0" fill="none" stroke="#6f8d96" stroke-width="3"/>','-28 -4 56 64')]
];
const V=[
()=>`<div class="card"><h2>Tajriba uchun jihozlar</h2><p class="mute" style="margin:0">Kundalik hayotdagi 8 ta eritmaning pH qiymatini topamiz va ularni kislotalidan ishqoriygacha tartiblaymiz.</p><div class="eq">${EQ().map(([n,u,s])=>`<div>${s}<span><b>${n}</b><small>${u}</small></span></div>`).join('')}</div><button class="pri" data-go="1">Tajribani boshlash →</button></div>`,
()=>`<div class="lab"><div class="card scene"><div class="tools" id="tools"></div><div style="height:10px"></div><svg id="scene" viewBox="0 0 400 340" role="img" aria-label="Stolda sakkizta eritmali stakan, indikator qog‘ozi va pH metr"></svg><div class="cmp" id="cmp"></div><div class="msg ${st.mk}" id="msg" aria-live="polite">${st.msg}</div></div><div class="card" id="panel"></div></div>`,
()=>{const o=S.map((s,i)=>i).sort((a,b)=>S[a].p-S[b].p),g=f=>o.filter(i=>f(S[i].p)).map(i=>name(i)).join(', ');
 return `<div class="card"><p class="big">Eng kislotali — limon sharbati (pH 2), eng ishqoriy — ammiak eritmasi (pH 11)</p>
 <div class="line">${o.map(i=>`<div style="background:${PH[S[i].p]};color:${ink(S[i].p)}"><b>${S[i].p}</b>${name(i)}</div>`).join('')}</div>
 <div class="group"><div><h3>Kislotali, pH 7 dan kichik</h3>${g(p=>p<7)}</div><div><h3>Neytral, pH 7</h3>${g(p=>p==7)}</div><div><h3>Ishqoriy, pH 7 dan katta</h3>${g(p=>p>7)}</div></div>
 <div class="note">Shkala bo‘yicha 1 birlik farq — 10 marta. Limon sharbati (pH 2) sirka kislotadan (pH 3) 10 marta kislotaliroq.</div>
 <div class="row"><button data-go="1">← Tajribaga qaytish</button><button class="pri" data-go="3">Xulosaga o‘tish →</button></div></div>`},
()=>`<div class="card"><h2>Xulosa</h2>${QS.map((q,i)=>`<div class="q"><b>${i+1}. ${q.q}</b><div class="opts">${q.o.map((o,j)=>{const s=st.ans[i]===j;return`<button class="opt ${s?'sel':''} ${st.chk?(j==q.a?'good':s?'wrong':''):''}" data-q="${i}" data-o="${j}" ${st.chk?'disabled':''}>${st.chk&&j==q.a?'✓ ':st.chk&&s?'✗ ':''}${o}</button>`}).join('')}</div>${st.chk?`<div class="note ${st.ans[i]==q.a?'ok':'bad'}">${q.why}</div>`:''}</div>`).join('')}
 <div class="row"><button data-go="2">← Natija</button>${st.chk?'<button class="pri" id="reset">Tajribani qaytadan bajarish</button>':`<button class="pri" id="chk" ${st.ans.includes(null)?'disabled':''}>Tekshirish</button>`}</div></div>`
];
function render(){steps(st.step);app.innerHTML=V[st.step]();sig='';if(st.step==1){ui();if(!loopOn){loopOn=true;requestAnimationFrame(frame)}}save(st)}
app.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.go){st.step=+d.go;if(d.go==2)done();anim=null;P=home();render();return scrollTo(0,0)}
 if(d.ph)return guess(+d.ph);
 if(d.tool){st.tool=d.tool;say(d.tool=='meter'?'pH metr tanlandi. Eritmali stakanni bosing.':'Qog‘oz tanlandi. Eritmali stakanni bosing.');return ui()}
 if(b.id=='snd'){st.snd^=1;return ui()}
 if(b.id=='reset'){const s=st.snd;st=fresh();st.snd=s;st.step=1;anim=null;P=home();render();return scrollTo(0,0)}
 if(d.q){st.ans[d.q]=+d.o;render();return app.querySelector(`[data-q="${d.q}"][data-o="${d.o}"]`).focus()}
 if(b.id=='chk'){st.chk=1;render()}
});
st=saved||fresh();P=home();render();
}});
