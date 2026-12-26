/* SIM — tajribalar uchun umumiy dvigatel, G — idish va jihozlarning SVG rasmlari.
   Sahna o‘lchami 400×340, stol yuzasi y = 300. */
const G={
 S:'#6f8d96',
 t:(x,y,s,z=11,f='#10262c',a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="${a}" fill="${f}">${s}</text>`,
 lab:(x,a,b='')=>G.t(x,b?315:320,a,11,'#fff')+(b?G.t(x,328,b,11,'#fff'):''),
 room(){let h='<rect width="400" height="340" fill="#dff4ff"/><path d="';for(let i=20;i<400;i+=40)h+=`M${i} 0V300`+(i<300?`M0 ${i}H400`:'');return h+'" stroke="#c4e8fb"/><rect y="299" width="400" height="41" fill="#a9622e"/><rect y="298" width="400" height="4" fill="#e29a55"/>'},
 shelf:(x,w,y=112)=>`<rect x="${x}" y="${y}" width="${w}" height="6" rx="2" fill="#e29a55"/>`,
 beaker(x,b,w,h,l=0,c='#cfe9f2',ins=''){const r=w/2;return `<g transform="translate(${x} ${b})">${ins}${l>0?`<path d="M${-r+1} ${-h*l}H${r-1}V-6Q${r-1} 0 ${r-7} 0H${7-r}Q${1-r} 0 ${1-r} -6Z" fill="${c}" fill-opacity=".78"/><path d="M${-r+1} ${-h*l}H${r-1}" stroke="#fff" stroke-width="1.5" opacity=".7"/>`:''}<path d="M${-r} ${-h}V-6Q${-r} 0 ${6-r} 0H${r-6}Q${r} 0 ${r} -6V${-h}" fill="none" stroke="${G.S}" stroke-width="2"/><path d="M${8-r} ${-h+8}V-12" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/></g>`},
 tube(x,b,h,l=0,c='#cfe9f2',ins='',w=24){const r=w/2;return `<g transform="translate(${x} ${b})">${l>0?`<path d="M${1-r} ${-h*l}H${r-1}V${-r}A${r-1} ${r-1} 0 0 1 ${1-r} ${-r}Z" fill="${c}" fill-opacity=".85"/>`:''}${ins}<path d="M${-r} ${-h}V${-r}A${r} ${r} 0 0 0 ${r} ${-r}V${-h}" fill="none" stroke="${G.S}" stroke-width="2"/><path d="M${-r-3} ${-h}H${r+3}" stroke="${G.S}" stroke-width="3" stroke-linecap="round"/><path d="M${5-r} ${8-h}V${-r-4}" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round"/></g>`},
 flask(x,b,l=0,c='#cfe9f2',k=1,ins=''){const id='fl'+Math.round(x)+'_'+Math.round(b);return `<g transform="translate(${x} ${b}) scale(${k})"><clipPath id="${id}"><path d="M-10 -81V-57L-34 -7Q-37 0 -29 0H29Q37 0 34 -7L10 -57V-81Z"/></clipPath><g clip-path="url(#${id})">${l>0?`<rect x="-40" y="${-60*l}" width="80" height="62" fill="${c}" fill-opacity=".85"/>`:''}${ins}</g><path d="M-10 -81V-57L-34 -7Q-37 0 -29 0H29Q37 0 34 -7L10 -57V-81" fill="none" stroke="${G.S}" stroke-width="2" stroke-linejoin="round"/><path d="M-13 -81H13" stroke="${G.S}" stroke-width="3" stroke-linecap="round"/></g>`},
 bottle:(x,b,a,d='',c='#dcedf3')=>`<g transform="translate(${x} ${b})"><path d="M-8 -52H8V-43Q22 -39 22 -28V0H-22V-28Q-22 -39 -8 -43Z" fill="${c}" stroke="${G.S}" stroke-width="2"/><rect x="-21" y="-27" width="42" height="21" fill="#fff"/>${G.t(0,d?-18:-13,a,8.5)}${d?G.t(0,-9,d,8,'#48636c'):''}</g>`,
 flame(x,y,s,t,yellow=0){if(!s)return'';const h=(20+s*14)*(1+.06*Math.sin(t*17)),w=6+s*2,a=yellow?'#f5b32c':'#3f8fe0',b=yellow?'#fff0a8':'#bfe4ff';return `<path d="M${x-w} ${y}Q${x-w-3} ${y-h*.5} ${x+Math.sin(t*9)*1.5} ${y-h}Q${x+w+3} ${y-h*.5} ${x+w} ${y}Z" fill="${a}" opacity=".85"/><path d="M${x-w*.45} ${y}Q${x-w*.5} ${y-h*.3} ${x} ${y-h*.55}Q${x+w*.5} ${y-h*.3} ${x+w*.45} ${y}Z" fill="${b}"/>`},
 burner:(x,b,s=0,t=0,y=0)=>G.flame(x,b-46,s,t,y)+`<path d="M${x-22} ${b}Q${x-18} ${b-9} ${x-6} ${b-9}V${b-46}H${x+6}V${b-9}Q${x+18} ${b-9} ${x+22} ${b}Z" fill="#5f7076" stroke="#48585e"/><rect x="${x-8}" y="${b-20}" width="16" height="8" rx="2" fill="#e29a55"/><path d="M${x+16} ${b-4}H${x+30}" stroke="#c93a1e" stroke-width="5" stroke-linecap="round"/>`,
 tripod:(x,b,w,h)=>`<path d="M${x-w/2} ${b-h}H${x+w/2}M${x-w/2+6} ${b-h}L${x-w/2-4} ${b}M${x+w/2-6} ${b-h}L${x+w/2+4} ${b}" stroke="#48585e" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 stand:(x,b,h)=>`<rect x="${x-3}" y="${b-h}" width="6" height="${h}" fill="#7d9097"/><rect x="${x-34}" y="${b-6}" width="68" height="7" rx="2" fill="#5f7076"/>`,
 steam(x,y,n,t,c='#fff',w=14,h=60){let r='';for(let i=0;i<n;i++){const p=(t*.45+i/n)%1;r+=`<circle cx="${(x+Math.sin(i*2.4+t+p*3)*w*(.4+p)).toFixed(1)}" cy="${(y-p*h).toFixed(1)}" r="${(3+p*8).toFixed(1)}" fill="${c}" opacity="${((1-p)*.6).toFixed(2)}"/>`}return r},
 bub(x,w,y0,y1,n,t,c='#fff'){let r='';for(let i=0;i<n;i++){const p=(t*(.6+(i%3)*.15)+i*.37)%1;r+=`<circle cx="${(x+Math.sin(i*7.3)*w).toFixed(1)}" cy="${(y0+(y1-y0)*p).toFixed(1)}" r="${1.4+i%3*.7}" fill="${c}" stroke="#7fa3ae" stroke-width=".6"/>`}return r},
 pile(x,y,w,h,c,c2){let r=`<path d="M${x-w} ${y}Q${x-w*.4} ${y-h} ${x} ${y-h}Q${x+w*.4} ${y-h} ${x+w} ${y}Z" fill="${c}"/>`;if(c2)for(let i=0;i<w*1.1;i++){const u=Math.sin(i*12.9)*.8,v=(Math.sin(i*7.7)+1)/2;r+=`<circle cx="${(x+u*w).toFixed(1)}" cy="${(y-2-v*(1-Math.abs(u))*h*.8).toFixed(1)}" r="1.7" fill="${c2}"/>`}return r},
 spoon:(c,h=8)=>`<path d="M4 -2L44 -20" stroke="#8a9aa0" stroke-width="4" stroke-linecap="round"/><path d="M-14 0Q-10 9 0 9Q10 9 13 -3Z" fill="#8a9aa0"/>${h?`<path d="M-13 0Q0 ${-h*1.6} 12 -3Z" fill="${c}"/>`:''}`,
 stick:(f,t=0)=>`<path d="M0 0L34 -26" stroke="#b98a55" stroke-width="4" stroke-linecap="round"/>`+(f==1?G.flame(0,3,.4,t,1):f==2?'<circle r="4.5" fill="#ff5a26"/><circle r="8" fill="#ff8a3c" opacity=".35"/>':'<circle r="3" fill="#33434a"/>'),
 thermo(x,y,h,v,a,b){const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return `<rect x="${x-4}" y="${y}" width="8" height="${h}" rx="4" fill="#fff" stroke="${G.S}" stroke-width="1.5"/><rect x="${x-1.5}" y="${y+4+(h-10)*(1-k)}" width="3" height="${(h-10)*k+4}" fill="#c93a1e"/><circle cx="${x}" cy="${y+h}" r="6" fill="#c93a1e"/>`},
 screen:(x,y,w,a,v)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="8" fill="#33434a"/>${G.t(x+w/2,y+13,a,10,'#fff')}<rect x="${x+6}" y="${y+17}" width="${w-12}" height="24" rx="4" fill="#d5e3cf"/>${G.t(x+w/2,y+36,v,18)}`,
 /* zarralar modeli: k = 0 qattiq, 1 suyuq, 2 gaz */
 parts(cx,cy,r,k,t,c='#2f86b8'){let h=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#1169cc" stroke-width="3"/>`,q=r/5.2;
  if(k==0)for(let i=-2;i<3;i++)for(let j=-2;j<3;j++){if(i*i+j*j<7)h+=`<circle cx="${(cx+i*q*1.75+Math.sin(t*22+i*3+j)*.9).toFixed(1)}" cy="${(cy+j*q*1.75+Math.cos(t*20+j*5)*.9).toFixed(1)}" r="${q*.84}" fill="${c}"/>`}
  else if(k==1)for(let i=0;i<17;i++){const a=i*2.4+t*.35*(i%2?1:-1),d=r*.8*Math.sqrt((i+.5)/17);h+=`<circle cx="${(cx+Math.cos(a)*d).toFixed(1)}" cy="${(cy+Math.sin(a)*d*.75+r*.14).toFixed(1)}" r="${q*.95}" fill="${c}"/>`}
  else for(let i=0;i<6;i++){const a=t*(1.3+i*.21)+i*2,e=t*(1.7-i*.13)+i;h+=`<circle cx="${(cx+Math.sin(a)*r*.62).toFixed(1)}" cy="${(cy+Math.cos(e)*r*.62).toFixed(1)}" r="${q*.95}" fill="${c}"/>`}
  return h},
 /* grafik: x,y = [min,max,qadam]; L = [{p,c,n,dash}] */
 plot({x,y,xl,yl,L,dots=[]}){const X=v=>40+(v-x[0])/(x[1]-x[0])*266,Y=v=>170-(v-y[0])/(y[1]-y[0])*146,nn=v=>String(+v.toFixed(4)).replace('.',',');let h=`<svg class="chart" viewBox="0 0 320 214" role="img" aria-label="${yl} va ${xl} grafigi">`;
  for(let v=y[0];v<=y[1]+1e-9;v+=y[2])h+=`<path d="M40 ${Y(v)}H306" stroke="var(--line)"/><text x="35" y="${Y(v)+4}" font-size="12" text-anchor="end">${nn(v)}</text>`;
  for(let v=x[0];v<=x[1];v+=x[2])h+=`<text x="${X(v)}" y="186" font-size="12" text-anchor="middle">${v}</text>`;
  h+=`<text x="173" y="206" font-size="12" text-anchor="middle">${xl}</text><text x="8" y="13" font-size="12">${yl}</text>`;
  for(const l of L)if(l.p.length){h+=`<polyline points="${l.p.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${l.c}" stroke-width="3" stroke-linejoin="round" ${l.dash?'stroke-dasharray="5 5"':''}/>`;const e=l.p.at(-1);if(l.n)h+=`<text x="${Math.min(304,X(e[0]))}" y="${Y(e[1])-8}" font-size="12" text-anchor="end">${l.n}</text>`}
  for(const d of dots)h+=`<circle cx="${X(d[0])}" cy="${Y(d[1])}" r="6" fill="${d[2]}" stroke="var(--ink)" stroke-width="2"/>`;
  return h+'</svg>'},
 svg:(v,b,s='')=>`<svg viewBox="${v}" ${s}>${b}</svg>`,
 icon:b=>`<path d="M0 126h300v24H0z" fill="#a9622e"/>`+b,
 rx:(l,r)=>{const f=a=>a.map(x=>`<span>${x[0]}<small>${x[1]}</small></span>`).join('+');return `<div class="rx">${f(l)}→${f(r)}</div>`}
};
/* tayyor jihoz rasmlari (Jihozlar sahifasi uchun) */
const Q={
 burner:G.svg('-32 -92 64 96',G.burner(0,0,1.2,1)),beaker:G.svg('-32 -62 64 66',G.beaker(0,0,52,56,.6)),flask:G.svg('-40 -88 80 92',G.flask(0,0,.5)),tube:G.svg('-32 -72 64 76',G.tube(0,0,66,.5)),
 tripod:G.svg('-40 -62 80 66',G.tripod(0,0,58,54)),stand:G.svg('-40 -88 80 92',G.stand(0,0,84)+'<path d="M0 -60H28" stroke="#5f7076" stroke-width="5"/>'),
 thermo:G.svg('-22 -4 44 72',G.thermo(0,0,56,60,0,100)),
 spoon:c=>G.svg('-20 -34 70 50',G.spoon(c)),bottle:(a,b,c)=>G.svg('-26 -56 52 60',G.bottle(0,0,a,b,c)),stick:f=>G.svg('-14 -34 56 48',G.stick(f,1))
};

const SIM=L=>LAB({...L,mount(app,{steps,save,done,saved}){
 const $=i=>document.getElementById(i);
 const fresh=()=>({step:0,s:L.init(),ans:L.qs.map(()=>null),chk:0,snd:1,msg:L.start,mk:''});
 let st,drag=null,an={},loop=false,last=0,sig='',ticks=0,ax,html={};
 const api={
  say(m,k=''){st.msg=m;st.mk=k;const e=$('msg');if(e&&(e.textContent!==m||e.className!=='msg '+k)){e.textContent=m;e.className='msg '+k}},
  /* run: animatsiya; tugagach fn chaqiriladi. p: 0…1 yoki null */
  run(n,d,fn){an[n]={t:performance.now(),d,fn}},p:n=>an[n]?Math.min(1,(performance.now()-an[n].t)/an[n].d):null,busy:()=>Object.keys(an).length>0,
  snd(k){if(!st.snd)return;try{ax=ax||new(window.AudioContext||window.webkitAudioContext)();ax.resume();const t=ax.currentTime,g=ax.createGain();g.connect(ax.destination);
   if(k[0]=='~'){const[,f,v,d]=k.split('~').map(Number),o=ax.createOscillator();o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);o.start(t);o.stop(t+d);return}
   if(k=='drip'||k=='click'){const o=ax.createOscillator();o.frequency.setValueAtTime(k=='drip'?1200:300,t);o.frequency.exponentialRampToValueAtTime(k=='drip'?380:180,t+.1);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g);o.start(t);o.stop(t+.16);return}
   const [d,f,v]={pour:[1,900,.14],fizz:[1.6,3800,.05],pop:[.16,500,.6],hiss:[.7,2400,.05]}[k],n=ax.sampleRate*d|0,b=ax.createBuffer(1,n,ax.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(k=='pop'?Math.exp(-i/n*7):Math.sin(Math.PI*i/n));
   const s=ax.createBufferSource(),q=ax.createBiquadFilter();s.buffer=b;q.type='bandpass';q.frequency.value=f;q.Q.value=.7;g.gain.value=v;s.connect(q).connect(g);s.start()}catch(e){}}
 };
 const put=(id,h)=>{const e=$(id);if(!e||html[id]===h)return;const f=document.activeElement;if(f&&f.type=='range'&&e.contains(f)&&drag=='range')return;const k=f&&e.contains(f)&&f.dataset.a;html[id]=h;e.innerHTML=h;if(k)e.querySelector(`[data-a="${k}"]`)?.focus()};
 function ui(){
  if(st.step!=1)return;const s=st.s,T=L.tasks(s),ok=T.every(t=>t[0]||t[3]);
  put('ctl',(L.ctl?.(s)||[]).map(g=>`<div class="tap" style="grid-template-columns:repeat(${g.b?g.b.length:1},1fr)"><b>${g.t}</b>${g.r?`<input type="range" data-a="${g.r[0]}" aria-label="${g.t}" min="${g.r[1]}" max="${g.r[2]}" step="${g.r[3]}" value="${g.r[4]}">`:g.b.map(b=>`<button data-a="${b[0]}" class="${b[2]?'sel':''}" ${b[3]?'disabled':''}>${b[1]}</button>`).join('')}</div>`).join(''));
  put('todo',T.map(t=>`<li class="${t[0]?'y':''}"><i>${t[0]?'✓':''}</i><span>${t[3]?'Qo‘shimcha: ':''}${t[1]}<small>${t[2]||''}</small></span></li>`).join(''));
  put('side',L.side?.(s)||'');const n=$('next');if(n)n.disabled=!ok;save(st)}
 const things=()=>L.things(st.s).filter(Boolean);
 function frame(now){
  if(st.step!=1||!app.isConnected){loop=false;return}
  const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  for(const k in an)if(now-an[k].t>=an[k].d){const f=an[k].fn;delete an[k];f&&f()}
  L.tick?.(st.s,dt,api);
  const t=now/1000;let h=G.room()+L.bg(st.s,t,api),top='';
  for(const o of things()){const d=drag&&drag.m&&drag.k==o.k,g=`<g transform="translate(${d?drag.x:o.x} ${d?drag.y:o.y})">${o.svg}</g>`;d?top=g:h+=g}
  h+=(L.fg?.(st.s,t,api)||'')+top;if(h!==sig){sig=h;$('scene').innerHTML=h}
  if(!(ticks++%12))ui();
  requestAnimationFrame(frame)}
 const pt=e=>{const s=$('scene'),q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(s.getScreenCTM().inverse())};
 const zone=(q,to)=>{if(!to&&L.joyTop)return L.joyTop(q,st.s);const Z=L.zones?.(st.s)||{};for(const k in Z){const z=Z[k];if((!to||to.includes(k))&&q.x>=z[0]&&q.y>=z[1]&&q.x<=z[2]&&q.y<=z[3])return k}};
 app.addEventListener('pointerdown',e=>{const sv=e.target.closest('#scene');if(!sv)return;const q=pt(e);let k=null,o=null;
  for(const t of things().reverse()){const b=t.box||[-24,-50,24,8];if(q.x>=t.x+b[0]&&q.x<=t.x+b[2]&&q.y>=t.y+b[1]&&q.y<=t.y+b[3]){k=t.k;o=t;break}}
  if(!o){k=zone(q);if(!k)return}
  e.preventDefault();drag={k,o,x:o?o.x:0,y:o?o.y:0,dx:o?o.x-q.x:0,dy:o?o.y-q.y:0,sx:q.x,sy:q.y,m:0};sv.setPointerCapture(e.pointerId)});
 app.addEventListener('pointermove',e=>{if(!drag||!drag.o||!drag.o.to)return;const q=pt(e);if(!drag.m&&Math.hypot(q.x-drag.sx,q.y-drag.sy)<6)return;drag.m=1;drag.x=Math.max(8,Math.min(392,q.x+drag.dx));drag.y=Math.max(10,Math.min(330,q.y+drag.dy));drag.q=q});
 const up=e=>{if(!drag||drag=='range')return;const d=drag;drag=null;if(e.type=='pointercancel')return;const s=st.s;
  if(d.m){const z=zone(d,d.o.to)||zone(d.q,d.o.to);if(z)L.drop(d.k,z,s,api,d);else api.say(d.o.miss||'Uni kerakli joyga yaqinroq olib boring.')}
  else if(d.o&&d.o.auto)L.drop(d.k,d.o.auto,s,api);else L.tap?.(d.k,s,api);ui()};
 app.addEventListener('pointerup',up);app.addEventListener('pointercancel',up);
 app.addEventListener('input',e=>{if(e.target.type=='range'){drag='range';L.act(e.target.dataset.a,st.s,api,+e.target.value)}});
 app.addEventListener('change',e=>{if(e.target.type=='range')drag=null});
 const V=[
 ()=>`<div class="card"><h2>Tajriba uchun jihozlar</h2><p class="mute" style="margin:0">${L.goal}</p><div class="eq">${L.eq.map(([n,u,s])=>`<div>${s}<span><b>${n}</b><small>${u}</small></span></div>`).join('')}</div>${L.warn?`<div class="note"><b>Ehtiyot bo‘ling!</b> ${L.warn}</div>`:''}<button class="pri" data-go="1">Tajribani boshlash →</button></div>`,
 ()=>`<div class="lab"><div class="card scene"><svg id="scene" viewBox="0 0 400 340" role="img" aria-label="Laboratoriya stoli: ${L.title}"></svg><div id="ctl"></div><div class="msg ${st.mk}" id="msg" aria-live="polite">${st.msg}</div></div><div class="card"><h2>Vazifa</h2><ul class="todo" id="todo"></ul><div id="side"></div><button class="pri" id="next" data-go="2" style="width:100%;margin-top:10px">Natijani ko‘rish →</button><p class="mute" style="margin:12px 0 0">${L.hint||'Jihozlarni sudrab olib boring yoki shunchaki bosing.'}</p><div class="row"><button id="reset">Qaytadan</button><button id="snd">Ovoz: ${st.snd?'yoqilgan':'o‘chirilgan'}</button></div></div></div>`,
 ()=>`<div class="card">${L.result(st.s)}<div class="row"><button data-go="1">← Tajribaga qaytish</button><button class="pri" data-go="3">Xulosaga o‘tish →</button></div></div>`,
 ()=>`<div class="card"><h2>Xulosa</h2>${L.qs.map((q,i)=>`<div class="q"><b>${i+1}. ${q[0]}</b><div class="opts">${q[1].map((o,j)=>{const s=st.ans[i]===j;return`<button class="opt ${s?'sel':''} ${st.chk?(j==q[2]?'good':s?'wrong':''):''}" data-q="${i}" data-o="${j}" ${st.chk?'disabled':''}>${st.chk&&j==q[2]?'✓ ':st.chk&&s?'✗ ':''}${o}</button>`}).join('')}</div>${st.chk?`<div class="note ${st.ans[i]==q[2]?'ok':'bad'}">${q[3]}</div>`:''}</div>`).join('')}<div class="row"><button data-go="2">← Natija</button>${st.chk?'<button class="pri" id="reset">Tajribani qaytadan bajarish</button>':`<button class="pri" id="chk" ${st.ans.includes(null)?'disabled':''}>Tekshirish</button>`}</div></div>`];
 function render(){steps(st.step);html={};sig='';app.innerHTML=V[st.step]();if(st.step==1){ui();if(!loop){loop=true;last=0;requestAnimationFrame(frame)}}save(st)}
 app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.a){L.act(d.a,st.s,api);return ui()}
  if(d.go){st.step=+d.go;if(d.go==2)done();an={};render();return scrollTo(0,0)}
  if(b.id=='snd'){st.snd^=1;b.textContent='Ovoz: '+(st.snd?'yoqilgan':'o‘chirilgan');return}
  if(b.id=='reset'){const s=st.snd;st=fresh();st.snd=s;st.step=1;an={};drag=null;render();return scrollTo(0,0)}
  if(d.q){st.ans[d.q]=+d.o;render();return app.querySelector(`[data-q="${d.q}"][data-o="${d.o}"]`).focus()}
  if(b.id=='chk'){st.chk=1;render()}});
 app.__t={st:()=>st,zones:()=>L.zones?.(st.s),things};
 st=saved&&saved.s?saved:fresh();render();
}});

/* PROBA — probirkalar bilan sifat reaksiyalari uchun tayyor andoza.
   sm: namunalar {k,n,f,c,hid}, rg: reaktivlar {k,a,b,c,heat}, r(namuna,reaktiv) → [eritma rangi, cho‘kma, gaz, matn, qisqa matn],
   need: shart bo‘lgan juftliklar ('namuna+reaktiv'), opts: noma’lum namunalar uchun javoblar [[k,nom]] */
const PROBA=C=>{const n=C.sm.length,X=i=>400/n*(i+.5),W=n>5?26:30,m=C.rg.length,RX=j=>400/m*(j+.5),hid=C.sm.map((x,i)=>x.hid?i:-1).filter(i=>i>=0);
 const sm=(s,i)=>C.sm[s.ord[i]],nm=(s,i)=>{const x=sm(s,i);return x.hid&&!s.id[i]?`№ ${hid.indexOf(i)+1}`:x.n};
 const tab=s=>`<table><tr><th>Namuna</th>${C.rg.map(r=>`<th>${r.a}${r.b?' '+r.b:''}</th>`).join('')}</tr>${C.sm.map((_,i)=>`<tr><td><b>${nm(s,i)}</b></td>${C.rg.map(r=>{if(!s.log[i+r.k])return'<td>—</td>';const q=C.r(sm(s,i).k,r.k),c=q[1]||q[2]||q[0];return `<td><i style="background:${c};width:18px;height:18px;border:1px solid #7f98a1;margin-right:5px"></i>${q[4]}</td>`}).join('')}</tr>`).join('')}</table>`;
 const need=s=>C.need.filter(p=>{const[a,b]=p.split('+'),i=s.ord.findIndex(o=>C.sm[o].k==a);return s.log[i+b]}).length;
 const O=(s,i)=>C.opts.map(o=>['o'+o[0],o[1],s.id[i]==o[0]]);
 return SIM({...C,
 init(){const o=hid.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);let j=0;return{sel:0,ord:C.sm.map((x,i)=>x.hid?o[j++]:i),cur:C.sm.map(()=>null),log:{},id:{}}},
 zones:()=>Object.fromEntries(C.sm.map((_,i)=>['t'+i,[X(i)-26,165,X(i)+26,300]])),
 things:s=>C.rg.map((r,j)=>({k:r.k,x:RX(j),y:96,box:[-26,-58,26,24],to:C.sm.map((_,i)=>'t'+i),svg:G.bottle(0,0,r.a,r.b||'',r.c)})),
 bg(s,t){let h=G.shelf(6,388,96)+`<rect x="4" y="206" width="392" height="7" rx="2" fill="#8fa1a7"/>`;
  C.sm.forEach((_,i)=>{const x=X(i),b=sm(s,i),c=s.cur[i],q=c&&C.r(b.k,c.r),p=c?c.p:0;if(s.sel==i)h+=`<rect x="${x-W/2-10}" y="168" width="${W+20}" height="130" rx="10" fill="#ffdb3d" opacity=".5"/>`;
   let ins='';if(q&&q[1]){const g=Math.min(1,p*1.4);ins=`<path d="M${1-W/2} -58H${W/2-1}V${-W/2}A${W/2-1} ${W/2-1} 0 0 1 ${1-W/2} ${-W/2}Z" fill="${q[1]}" opacity="${(g*(1-p*.55)*.85).toFixed(2)}"/><path d="M${1-W/2} ${-W/2-18*p}H${W/2-1}V${-W/2}A${W/2-1} ${W/2-1} 0 0 1 ${1-W/2} ${-W/2}Z" fill="${q[1]}" opacity="${g}"/>`;for(let k=0;k<12&&p<.98;k++)ins+=`<circle cx="${(Math.sin(k*5.3)*(W/2-5)).toFixed(1)}" cy="${(-56+((t*22+k*9)%44)).toFixed(1)}" r="2.2" fill="${q[1]}" stroke="#8a9aa0" stroke-width=".5" opacity="${g}"/>`}
   if(q&&q[2])ins+=G.bub(0,W/2-6,-10,-54,8,t);
   if(c&&C.rg.find(r=>r.k==c.r).heat&&p<1)h+=G.flame(x,304,.5,t);
   h+=G.tube(x,292,112,c?.54:.44,q?mixc(b.c,q[1]=='#ffffff'&&q[0][1]=='f'?'#c3dbe6':q[0],Math.min(1,p*1.6)):b.c,ins,W)+(q&&q[1]&&p>.25?`<path d="M${x+1-W/2} ${292-W/2-18*p}q${W/8} -4 ${W/4-.5} 0t${W/4-.5} 0t${W/4-.5} 0t${W/4-.5} 0" fill="none" stroke="#6f8d96" stroke-width="1.4"/>`+[-6,1,7,-2,4].map((d,k)=>`<circle cx="${x+d}" cy="${286-k*5*p}" r="1.1" fill="#6f8d96" opacity=".7"/>`).join(''):'')+(q&&q[2]?G.steam(x,186,7,t,q[2],W/3,34):'')+G.lab(x,nm(s,i))});return h},
 fg(s,t,a){const p=a.p('dr');if(p==null)return'';const r=C.rg.find(r=>r.k==s.now),x=X(s.sel);return `<g transform="translate(${x+16} ${150}) rotate(-105) scale(.75)">${G.bottle(0,52,'','',r.c)}</g>`+[0,1,2].map(k=>{const u=(p*2.2-k*.4);return u>0&&u<1?`<ellipse cx="${x}" cy="${158+u*76}" rx="2.6" ry="3.6" fill="${r.c}" stroke="#48636c" stroke-width=".6"/>`:''}).join('')},
 drop(k,z,s,a){if(a.busy())return;const i=+z.slice(1);s.sel=i;s.now=k;if(s.cur[i])s.cur[i]=null;a.snd('drip');const r=C.rg.find(r=>r.k==k);a.say(`${nm(s,i)}: ${r.a}${r.b?' '+r.b:''} qo‘shilmoqda…`);a.run('dr',1000,()=>{s.cur[i]={r:k,p:0};s.log[i+k]=1;const q=C.r(sm(s,i).k,k);if(q[2])a.snd('fizz');a.say(`${nm(s,i)}: ${q[3]}`,/yo‘q|o‘zgarmadi|^eriydi|cho‘kma tushmadi/.test(q[4])?'':'ok')})},
 tap(k,s,a){if(k[0]=='t'&&k.length<3&&!C.rg.some(r=>r.k==k)){s.sel=+k.slice(1);a.say(`${nm(s,s.sel)} tanlandi. Reaktiv shishasini bosing yoki probirkaga olib boring.`)}else this.drop(k,'t'+s.sel,s,a)},
 tick(s,dt){for(const c of s.cur)if(c&&c.p<1)c.p=Math.min(1,c.p+dt/3)},
 ctl(s){const i=s.sel;return C.opts&&sm(s,i).hid?[{t:`${nm(s,i)} probirkada nima bor?`,b:O(s,i).slice(0,C.opts.length>3?2:3)},...(C.opts.length>3?[{t:'',b:O(s,i).slice(2)}]:[])]:[]},
 act(k,s,a){const i=s.sel;if(!Object.keys(s.log).some(q=>q.startsWith(i+'')&&C.rg.some(r=>i+r.k==q)))return a.say('Avval bu namunani reaktivlar bilan tekshiring.','bad');if(k.slice(1)==sm(s,i).k){s.id[i]=k.slice(1);a.say(`To‘g‘ri! Bu — ${sm(s,i).n}.`,'ok')}else a.say('Mos emas. Jadvaldagi natijalarga yana qarang yoki boshqa reaktivni sinang.','bad')},
 tasks(s){const T=[];if(C.need.length)T.push([need(s)==C.need.length,C.ask,`${need(s)}/${C.need.length}`]);if(hid.length){const d=hid.filter(i=>s.id[i]).length;T.push([d==hid.length,'Noma’lum moddalarni aniqlang',`${d}/${hid.length} · probirkani tanlab, javobni bosing`])}return T},
 side:s=>'<h3>Kuzatishlar</h3><div class="scroll">'+tab(s)+'</div>',
 result:s=>`<p class="big">${C.big}</p><div class="scroll">${tab(s)}</div>${C.res||''}`
 })};

/* ZANJIR — bitta probirkada ketma-ket o‘zgarishlar uchun andoza.
   st: holatlar {k:{n,c,p}} (nomi, eritma rangi, cho‘kma), rg: reaktivlar {k,a,b,c,btn}, e: {'holat+reaktiv':[yangi holat, matn, tenglama, gaz rangi]}, s0: boshlang‘ich holat */
const ZANJIR=C=>{const m=C.rg.filter(r=>!r.btn),RX=j=>400/m.length*(j+.5),bt=C.rg.filter(r=>r.btn),K=Object.keys(C.e).filter(k=>!(C.opt||[]).includes(k)),nm=k=>{const r=C.rg.find(r=>r.k==k);return r.t||r.a};
 const old=(s,p)=>{const a=C.st[s.from],b=C.st[s.k];return[mixc(a.c,b.c,p),a.p,b.p]};
 const eq=k=>`<b>${C.st[k.split('+')[0]].n}</b> + ${nm(k.split('+')[1])}`;
 return SIM({...C,init:()=>({k:C.s0,from:C.s0,p:1,d:{},q:0}),zones:()=>({t:[130,130,270,300]}),
 things:()=>m.map((r,j)=>({k:r.k,x:RX(j),y:96,box:[-28,-58,28,24],to:['t'],auto:'t',svg:G.bottle(0,0,r.a,r.b||'',r.c)})),
 bg(s,t){const[c,p0,p1]=old(s,s.p),e=C.e[s.q],hot=e&&s.p<1&&C.rg.find(r=>r.k==s.q.split('+')[1]).heat,sed=(p,o)=>p&&o>.02?`<path d="M-27 -70H27V-28A27 27 0 0 1 -27 -28Z" fill="${p}" opacity="${.35*o}"/><path d="M-27 ${-28-24*o}q7 -5 13.500 0t13.500 0t13.500 0t13.500 0V-28A27 27 0 0 1 -27 -28Z" fill="${p}" stroke="#48636c" stroke-width="1" opacity="${o}"/>`:'';
  return G.shelf(6,388,96)+(hot?G.flame(200,304,1,t):'')+G.tube(200,288,150,.5,c,'',56)+`<g transform="translate(200 288)">${sed(p0,p0==p1?1:1-s.p)}${p0==p1?'':sed(p1,s.p)}</g>`+(e&&e[3]&&s.p<1?`<g transform="translate(200 288)">${G.bub(0,22,-14,-72,12,t)}</g>`+G.steam(200,136,9,t,e[3],24,40):'')+G.lab(200,C.st[s.k].n)},
 fg(s,t,a){const p=a.p('dr');if(p==null)return'';const r=C.rg.find(r=>r.k==s.now);return[0,1,2,3].map(k=>{const u=p*2.4-k*.35;return u>0&&u<1?`<ellipse cx="200" cy="${132+u*80}" rx="3.500" ry="5" fill="${r.c||'#fff'}" stroke="#48636c" stroke-width=".7"/>`:''}).join('')},
 drop(k,z,s,a){if(a.busy()||s.p<1)return a.say('Kuting, reaksiya ketmoqda.');const q=s.k+'+'+k,e=C.e[q];if(!e)return a.say((C.no&&C.no[q])||`${C.st[s.k].n}: ${nm(k)} bilan ko‘zga ko‘rinadigan o‘zgarish bo‘lmaydi.`,'bad');s.now=k;const go=()=>{s.from=s.k;s.k=e[0];s.q=q;s.p=0;s.d[q]=1;if(e[3])a.snd('fizz');a.say(e[1],'ok')};if(C.rg.find(r=>r.k==k).btn){a.snd('hiss');go()}else{a.snd('drip');a.say(`${nm(k)} qo‘shilmoqda…`);a.run('dr',900,go)}},
 tap(k,s,a){a.say(`Probirkada: ${C.st[s.k].n}. Reaktivni shu yerga olib keling.`)},
 tick(s,dt){if(s.p<1)s.p=Math.min(1,s.p+dt/2)},
 ctl:s=>[...(bt.length?[{t:'Amal',b:bt.map(r=>[r.k,r.a,0,s.p<1])}]:[]),{t:'Probirka',b:[['new','Boshidan boshlash',0,s.p<1]]}],
 act(k,s,a){if(k!='new')return this.drop(k,'t',s,a);if(a.busy())return;Object.assign(s,{k:C.s0,from:C.s0,p:1,q:0});a.say(`Yangi probirka: ${C.st[C.s0].n}.`)},
 tasks:s=>K.map(k=>[s.d[k],C.vz&&C.vz[k]?C.vz[k]:`${C.st[k.split('+')[0]].n}: ${nm(k.split('+')[1])}`]),
 side(s){const L=Object.keys(s.d);return L.length?`<h3>Tenglamalar</h3>${L.map(k=>`<div class="note">${C.e[k][2]}</div>`).join('')}`:''},
 result:s=>`<p class="big">${C.big}</p><div class="pics">${C.pic.map(k=>`<div>${G.svg('-60 -124 120 130',G.tube(0,0,116,.55,C.st[k].c,C.st[k].p?`<path d="M-22 -56H22V-23A22 22 0 0 1 -22 -23Z" fill="${C.st[k].p}"/>`:'',46))}${C.st[k].n}<small>${C.st[k].d||''}</small></div>`).join('')}</div>${K.map(k=>`<div class="note">${eq(k)}<br>${C.e[k][2]}</div>`).join('')}${C.res||''}`
 })};

/* GAZ — gaz olib, uni eritmalardan o‘tkazish va yoqish uchun andoza.
   ing: xomashyo [{k,x,svg,box,t}], heat: qizdirish kerakmi, gen(s,t): idish ichi, rec: qabul qiluvchi probirkalar [[nomi,rang,yangi rang,matn,cho‘kma]], fl: alanga [rang, matn, qurum] */
const GAZ=C=>{const RX=[212,274,336],via=r=>r[0]=='Bromli suv'?'bromli suvdan':r[0]+' eritmasidan';
 const flame=(x,y,t,oxy)=>{const w=Math.sin(t*9)*3;if(oxy)return `<circle cx="${x}" cy="${y-30}" r="${34+w}" fill="#dff2ff" opacity=".8"/><path d="M${x-7} ${y}L${x} ${y-74}L${x+7} ${y}Z" fill="#3f8fff"/><path d="M${x-3} ${y}L${x} ${y-40}L${x+3} ${y}Z" fill="#fff"/>`+G.t(x,y-84,'3000 °C',12,'#c8281a');return `<path d="M${x-13} ${y}Q${x-20} ${y-28} ${x+w} ${y-66}Q${x+20} ${y-28} ${x+13} ${y}Z" fill="${C.fl[0]}" opacity=".9"/><path d="M${x-6} ${y}Q${x-9} ${y-14} ${x+w/2} ${y-32}Q${x+9} ${y-14} ${x+6} ${y}Z" fill="#fff" opacity=".6"/>`+(C.fl[2]&&!oxy?G.steam(x,y-60,10,t,'#2a2d2f',22,60):'')};
 return SIM({...C,init:()=>({i:{},h:0,g:0,at:-1,c:[0,0],f:0,ex:0,d:{}}),
 zones:s=>({gen:[20,150,150,300],r0:[184,170,241,300],r1:[246,170,303,300],r2:[308,130,372,300]}),
 things:s=>[...C.ing.map(o=>s.i[o.k]?null:{k:o.k,x:o.x,y:88,box:o.box||[-26,-56,30,28],to:['gen'],auto:'gen',svg:o.svg}),{k:'nay',x:s.at<0?172:RX[s.at],y:s.at==2?222:170,box:[-20,-34,20,34],to:['r0','r1','r2'],svg:s.at==2?(s.f?'':'<circle r="13" cy="-8" fill="#ffdb3d" opacity=".55"/>'):'<circle r="13" cy="-8" fill="#ffdb3d" opacity=".55"/><path d="M0 -22V18" stroke="#6f8d96" stroke-width="8"/><path d="M0 -22V18" stroke="#fff" stroke-width="4"/>'}],
 on:s=>C.ing.every(o=>s.i[o.k])&&(!C.heat||s.h),
 bg(s,t){const on=this.on(s)&&s.g>.15,nx=s.at<0?172:RX[s.at],pp=`M85 ${C.top||172}V136H`+(s.at==2?'374V224H336V208':`${nx}V148`);let h=G.shelf(6,388,98)+C.ing.map(o=>G.t(o.x+(o.dx||0),116,o.t,10)).join('')+C.gen(s,t,this.on(s))+`<path d="${pp}" fill="none" stroke="#6f8d96" stroke-width="7"/><path d="${pp}" fill="none" stroke="${on?'#fff3c4':'#fff'}" stroke-width="4"/>`;
  C.rec.forEach((r,i)=>{const p=s.c[i];h+=G.tube(RX[i],292,110,.55,mixc(r[1],r[2],p),(r[4]&&p>.2?G.pile(0,-3,14,14*p,r[4],'#33241a'):'')+(s.at==i&&on?G.bub(0,11,-14,-56,9,t*1.3):''),42)+(s.at==i?`<path d="M${RX[i]} 176V268" stroke="#6f8d96" stroke-width="7"/><path d="M${RX[i]} 176V268" stroke="${on?'#fff3c4':'#fff'}" stroke-width="4"/>`:'')+G.lab(RX[i],r[0])});
  h+=`<path d="M336 298V228" stroke="#5f7076" stroke-width="7"/><path d="M318 298H354" stroke="#5f7076" stroke-width="6"/>`+(s.f?flame(336,206,t,s.ox):'')+G.lab(336,'Yoqish');return h},
 drop(k,z,s,a){if(k!='nay'){if(C.chk){const e=C.chk(k,s);if(e)return a.say(e,'bad')}s.i[k]=1;a.snd('pour');const n=C.ing.filter(o=>!s.i[o.k]).length;return a.say(n?'Qolgan moddani ham soling.':C.heat?'Aralashma tayyor. Gorelkani yoqing.':C.run||'Gaz ajralmoqda! Nayni eritmaga tushiring.',n?'':'ok')}
  const i=+z[1];s.at=i;s.f=0;a.snd('click');if(!this.on(s))return a.say('Hozircha gaz ajralmayapti.');a.say(i==2?'Gazni yoqish uchun «Gugurt» tugmasini bosing.':`Gaz ${via(C.rec[i])} o‘tmoqda…`)},
 tap(k,s,a){if(k[0]=='r')return this.drop('nay',k,s,a);a.say(k=='nay'?'Nay uchini probirkaga olib boring.':'Bu yerda gaz hosil qilinadi.')},
 tick(s,dt,a){const on=this.on(s);s.g=on?Math.min(1,s.g+dt/3.5):Math.max(0,s.g-dt/2);if(!on)s.f=0;if(on&&s.g>.4&&s.at>=0&&s.at<2&&s.c[s.at]<1){s.c[s.at]=Math.min(1,s.c[s.at]+dt/3.2);if(s.c[s.at]==1){s.d[s.at]=1;a.say(C.rec[s.at][3],'ok')}}if(C.tk)C.tk(s,dt,a)},
 ctl:s=>[...(C.heat?[{t:'Gorelka',b:[['h1','Yoqish',s.h,!C.ing.every(o=>s.i[o.k])],['h0','O‘chirish',!s.h]]}]:[]),{t:'Nay uchi',b:[['fr','Gugurt bilan yoqish',s.f,s.at!=2]]},...(C.xc?C.xc(s):[])],
 act(k,s,a){if(C.xa&&C.xa(k,s,a))return;if(k[0]=='h'){s.h=+k[1];a.snd(s.h?'hiss':'click');if(!s.h&&s.at>=0&&s.at<2){s.at=-1;return a.say('To‘g‘ri tartib: avval nay eritmadan chiqarildi, keyin olov o‘chdi. Aks holda eritma so‘rilib ketadi.')}return a.say(s.h?'Aralashma qizimoqda…':'Olov o‘chirildi.')}if(!this.on(s)||s.g<.2)return a.say('Hozir gaz kelmayapti.','bad');if(s.g<1){a.snd('pop');return a.say('Paq! Gaz hali havo bilan aralash edi. Biroz kutib, toza gaz kelganda yoqing.','bad')}s.f=1;s.d.f=1;a.snd('hiss');a.say(C.fl[1],'ok')},
 tasks:s=>[[C.ing.every(o=>s.i[o.k])&&s.g>=1||s.d[0]||s.d[1]||s.d.f,C.t0],...C.rec.map((r,i)=>[s.d[i],`Gazni ${via(r)} o‘tkazing`]),[s.d.f,'Gazni yoqib ko‘ring','toza gaz kelguncha kuting'],...(C.xt?C.xt(s):[])]
 })};

/* TITR — byuretka bilan titrlash uchun andoza.
   sm: namunalar [{n, v (ekvivalent hajm, ml), q (savol), b: [[javob, to‘g‘rimi]], ok (izoh)}], tc: titrant rangi, tn: titrant nomi,
   col(p): eritma rangi (p = quyilgan/ekvivalent), eqm: ekvivalent nuqtadagi matn, kolba: yozuv */
const TITR=C=>{const f=v=>v.toFixed(1).replace('.',','),cl=s=>C.col(s.v/C.sm[s.i].v,s.v-C.sm[s.i].v);
 return SIM({...C,init:()=>({i:0,v:0,r:0,L:{},A:{},e:0,ov:0}),zones:()=>({}),things:()=>[],drop(){},tap(){},
 bg(s,t){const y=22+s.v*7.6,c=cl(s),sw=s.r?Math.sin(t*7)*3:0;let h=G.stand(80,298,284)+'<path d="M80 40H200M80 150H200" stroke="#5f7076" stroke-width="6"/>'+`<rect x="186" y="14" width="28" height="164" fill="#fff" stroke="${G.S}" stroke-width="2"/><rect x="188" y="${y}" width="24" height="${176-y}" fill="${C.tc}"/><path d="M194 178H206L202 206H198Z" fill="${C.tc}" stroke="${G.S}" stroke-width="1.5"/><rect x="184" y="182" width="32" height="7" rx="3" fill="${s.r?'#0b7a45':'#c93a1e'}" ${s.r?'transform="rotate(90 200 185)"':''}/>`;
  for(let v=0;v<=20;v+=1)h+=`<path d="M${v%5?206:200} ${22+v*7.6}H213" stroke="#33434a" stroke-width="${v%5?.8:1.6}"/>`+(v%5?'':G.t(226,26+v*7.6,v,10));
  if(s.r==1)h+=`<path d="M200 206V262" stroke="${C.tc}" stroke-width="4"/>`;if(s.r==2)h+=`<ellipse cx="200" cy="${208+((t*1.6)%1)*50}" rx="3" ry="4.5" fill="${C.tc}" stroke="#48585e" stroke-width=".5"/>`;
  h+=`<g transform="translate(${sw} 0)">${G.flask(200,298,.62+.008*s.v,c,1,s.r?`<path d="M-20 -30Q0 -38 20 -30" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`:'')}</g>`;
  /* 200 ml: kattalashtirilgan menisk */
  const f1=v=>66+(v-s.v)*26;h+='<clipPath id="lup"><circle cx="318" cy="66" r="46"/></clipPath><g clip-path="url(#lup)"><rect x="270" y="16" width="100" height="100" fill="#fff"/><rect x="270" y="66" width="100" height="60" fill="'+C.tc+'" opacity=".75"/>'+[...Array(7)].map((_,k)=>{const v=Math.floor(s.v)-2+k;return v<0?'':`<path d="M300 ${f1(v)}H330" stroke="#33434a" stroke-width="2"/>`+G.t(345,f1(v)+4,v,12)+[1,2,3,4].map(j=>`<path d="M300 ${f1(v+j*.2)}H314" stroke="#33434a"/>`).join('')}).join('')+'<path d="M272 60Q318 72 364 60" fill="none" stroke="#12283f" stroke-width="2"/></g><circle cx="318" cy="66" r="46" fill="none" stroke="#1169cc" stroke-width="4"/>';
  return h+G.screen(280,126,80,'ml',f(s.v))+(s.L[s.i]?`<rect x="262" y="186" width="126" height="64" rx="8" fill="#d6f5e3" stroke="#0b7a45" stroke-width="2"/>`+G.t(325,208,'V = '+f(C.sm[s.i].v)+' ml',14)+G.t(325,232,s.A[s.i]?C.sm[s.i].r:'hisoblang',13,'#0b7a45'):'')+G.lab(200,s.ov?'Oshib ketdi':C.sm[s.i].n)+G.lab(80,'Byuretka: '+C.tn)},
 tick(s,dt,a){if(!s.r)return;const q=C.sm[s.i],o=s.v;s.v+=dt*(s.r==1?(s.w?.8:2.4):.32);if(s.v>=19.6){s.v=19.6;s.r=0}
  if(s.r==1&&!s.w&&s.v>=q.v-2.4){s.w=1;a.say('Tomchi tushgan joyda rang sekin yo‘qolyapti: oxiri yaqin! «Tomizish»ga o‘ting.')}
  if(o<q.v&&s.v>=q.v&&s.r==2){s.v=q.v;s.r=0;s.L={...s.L,[s.i]:1};s.K={...s.K,[s.i]:1};a.snd('pop');a.say(C.eqm+` Sarflandi: ${f(q.v)} ml.`,'ok')}
  else if(s.v>q.v&&!s.ov&&s.r==1){s.ov=1;s.r=0;a.snd('click');a.say('Ortiqcha quyib yubordingiz: rang juda to‘q. Bunday natija hisobga olinmaydi, qaytadan boshlang.','bad')}},
 ctl(s){const q=C.sm[s.i];return[{t:'Namuna',b:C.sm.map((x,i)=>['s'+i,(s.A[i]?'✓ ':'')+x.b0,s.i==i])},{t:'Jo‘mrak',b:[['r1','Oqizish',s.r==1,s.ov||s.L[s.i]&&s.v>=q.v],['r2','Tomizish',s.r==2,s.ov||s.L[s.i]&&s.v>=q.v],['r0','Yopish',!s.r]]},...(s.L[s.i]?[{t:q.q,b:q.b.map((b,j)=>['a'+j,b[0],s.A[s.i]&&b[1]])}]:[]),{t:'Kolba',b:[['new','Yangi namuna olish']]}]},
 act(k,s,a){const z=()=>{s.v=0;s.r=0;s.ov=0;s.w=0};if(k[0]=='s'){s.i=+k[1];z();if(s.L[s.i])s.v=C.sm[s.i].v;a.snd('click');return a.say(C.sm[s.i].n+' olindi.')}if(k=='new'){z();s.L={...s.L,[s.i]:0};a.snd('pour');return a.say('Yangi namuna olindi, byuretka 0 gacha to‘ldirildi.')}
  if(k[0]=='r'){s.r=+k[1];a.snd(s.r?'drip':'click');if(s.r)a.say(s.r==1?'Titrant oqmoqda, kolbani chayqatib turing…':'Tomchilar sanoqli…');else a.say('Jo‘mrak yopildi.');return}
  const b=C.sm[s.i].b[+k[1]];if(b[1]){s.A={...s.A,[s.i]:1};a.snd('pop');a.say(C.sm[s.i].ok,'ok')}else a.say(C.no,'bad')},
 tasks:s=>C.sm.flatMap((q,i)=>[[(s.K||{})[i],q.b0+': aniq titrlang','oxirida faqat tomizing'],[s.A[i],q.b0+': natijani hisoblang']])
 })};
