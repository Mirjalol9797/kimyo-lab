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
 plot({x,y,xl,yl,L,dots=[]}){const X=v=>40+(v-x[0])/(x[1]-x[0])*266,Y=v=>170-(v-y[0])/(y[1]-y[0])*146;let h=`<svg class="chart" viewBox="0 0 320 214" role="img" aria-label="${yl} va ${xl} grafigi">`;
  for(let v=y[0];v<=y[1];v+=y[2])h+=`<path d="M40 ${Y(v)}H306" stroke="var(--line)"/><text x="35" y="${Y(v)+4}" font-size="12" text-anchor="end">${v}</text>`;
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
 const zone=(q,to)=>{const Z=L.zones?.(st.s)||{};for(const k in Z){const z=Z[k];if((!to||to.includes(k))&&q.x>=z[0]&&q.y>=z[1]&&q.x<=z[2]&&q.y<=z[3])return k}};
 app.addEventListener('pointerdown',e=>{const sv=e.target.closest('#scene');if(!sv)return;const q=pt(e);let k=null,o=null;
  for(const t of things().reverse()){const b=t.box||[-24,-50,24,8];if(q.x>=t.x+b[0]&&q.x<=t.x+b[2]&&q.y>=t.y+b[1]&&q.y<=t.y+b[3]){k=t.k;o=t;break}}
  if(!o){k=zone(q);if(!k)return}
  e.preventDefault();drag={k,o,x:o?o.x:0,y:o?o.y:0,dx:o?o.x-q.x:0,dy:o?o.y-q.y:0,sx:q.x,sy:q.y,m:0};sv.setPointerCapture(e.pointerId)});
 app.addEventListener('pointermove',e=>{if(!drag||!drag.o||!drag.o.to)return;const q=pt(e);if(!drag.m&&Math.hypot(q.x-drag.sx,q.y-drag.sy)<6)return;drag.m=1;drag.x=Math.max(8,Math.min(392,q.x+drag.dx));drag.y=Math.max(10,Math.min(330,q.y+drag.dy));drag.q=q});
 const up=e=>{if(!drag||drag=='range')return;const d=drag;drag=null;if(e.type=='pointercancel')return;const s=st.s;
  if(d.m){const z=zone(d,d.o.to)||zone(d.q,d.o.to);if(z)L.drop(d.k,z,s,api);else api.say(d.o.miss||'Uni kerakli joyga yaqinroq olib boring.')}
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
