/* F — fizika tajribalari uchun umumiy SVG rasmlar. G va Q (assets/sim.js) bilan birga ishlaydi. Sahna 400×340, stol y = 300. */
/* sudraladigan narsasi yo‘q tajribalar uchun */
const F0={zones:()=>({}),things:()=>[],drop(){},tap(){}};
const F={
 INK:'#10262c',R:'#c8281a',B:'#1169cc',Y:'#f0a51c',GR:'#0b7a45',
 n:(v,d=1)=>(+v).toFixed(d).replace('.',','),
 r:(v,d=1)=>String(+(+v).toFixed(d)).replace('.',',').replace('-','−'),
 cl:(v,a,b)=>Math.max(a,Math.min(b,v)),
 w:(x1,y1,x2,y2,c='#48585e',s=2,e='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${s}" stroke-linecap="round" fill="none" ${e}/>`,
 /* kuch strelkasi */
 ok(x1,y1,x2,y2,c='#c8281a',t='',dx=8,dy=4,a='start'){const l=Math.hypot(x2-x1,y2-y1);if(l<4)return'';const u=(x2-x1)/l,v=(y2-y1)/l,h=Math.min(9,l*.6);return F.w(x1,y1,x2-u*h*.7,y2-v*h*.7,c,3.5)+`<path d="M${x2} ${y2}L${x2-u*h-v*h*.55} ${y2-v*h+u*h*.55}L${x2-u*h+v*h*.55} ${y2-v*h-u*h*.55}Z" fill="${c}"/>`+(t?G.t(x2+dx,y2+dy,t,12,c,a):'')},
 /* tarozi toshi: asosi (x,y) */
 tosh:(x,y,t,w=30,h=26,c='#e0a93a')=>`<g transform="translate(${x} ${y})"><rect x="${-w*.17}" y="${-h-7}" width="${w*.34}" height="9" rx="3" fill="${c}" stroke="#7a5a1c" stroke-width="1.5"/><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="${c}" stroke="#7a5a1c" stroke-width="1.5"/>${G.t(0,-h/2+4,t,Math.min(11,w*.42))}</g>`,
 /* ilmoqli yuk: yuqorisi (x,y) */
 yuk:(x,y,t='',w=26,h=24,c='#8fa1a7')=>`<g transform="translate(${x} ${y})"><path d="M0 0V7" stroke="#48585e" stroke-width="2.5"/><rect x="${-w/2}" y="7" width="${w}" height="${h}" rx="4" fill="${c}" stroke="#48585e" stroke-width="1.5"/>${t?G.t(0,7+h/2+4,t,10):''}</g>`,
 /* dinamometr: yuqorisi (x,y), N — ko‘rsatishi, m — chegarasi; ilmoq uchi y+122+60*N/m */
 din(x,y,N,m,q=1){const e=60*F.cl(N/m,0,1.05);let h=`<g transform="translate(${x} ${y})"><path d="M0 0V10" stroke="#48585e" stroke-width="3"/><path d="M0 ${100+e*0}V${120+e}" stroke="#48585e" stroke-width="3"/><path d="M0 ${118+e}q6 0 6 5q0 5 -6 5" fill="none" stroke="#48585e" stroke-width="2.5"/><rect x="-17" y="10" width="34" height="98" rx="6" fill="#fff" stroke="#48585e" stroke-width="2"/>`;let sp='M0 14';for(let i=0;i<8;i++)sp+=`L${i%2?5:-5} ${16+(i+.5)*(18+e)/8}`;h+=`<path d="${sp}L0 ${36+e}V108" fill="none" stroke="#8a9aa0" stroke-width="1.6"/>`;
  for(let i=0;i<=m*q;i++){const b=i%q==0;h+=`<path d="M-15 ${38+60*i/m/q}h${b?8:4}M15 ${38+60*i/m/q}h${b?-5:-3}" stroke="#10262c" stroke-width="${b?1.3:.7}"/>`+(b&&(m<7||i/q%2==0)?G.t(10,41.5+60*i/m/q,i/q,7.5):'')}
  return h+`<path d="M-15 ${38+e}H9" stroke="#c8281a" stroke-width="2.4"/>${G.t(0,31,'Н',8)}</g>`},
 din0:120,
 /* gorizontal chizg‘ich: chap uchi (x,y), n sm, k piksel/sm */
 chiz(x,y,n,k,s=1,h=20){let r=`<rect x="${x-5}" y="${y}" width="${n*k+10}" height="${h}" rx="2" fill="#ffe08a" stroke="#a8842c"/>`;for(let i=0;i<=n;i++)r+=`<path d="M${x+i*k} ${y}v${i%s==0?8:4}" stroke="#5a4512"/>`+(i%s==0?G.t(x+i*k,y+16,i,8,'#5a4512'):'');return r},
 lampa:(x,y,p=0,r=16)=>`<g transform="translate(${x} ${y})">${p>0?`<circle r="${r*(1+p*1.1)}" fill="#ffd23c" opacity="${.45*p}"/>`:''}<circle r="${r}" fill="${p>0?mixc('#fff6d0','#ffd93c',p):'#f2f7f9'}" stroke="#48585e" stroke-width="2"/><path d="M-7 ${r-3}L-6 -3L-2 3L0 -4L2 3L6 -3L7 ${r-3}" fill="none" stroke="${p>0?'#e0690c':'#7d8d93'}" stroke-width="1.8"/><rect x="-7" y="${r-2}" width="14" height="9" rx="2" fill="#8fa1a7" stroke="#48585e"/></g>`,
 bat:(x,y,t='')=>`<g transform="translate(${x} ${y})"><rect x="-30" y="-14" width="56" height="28" rx="4" fill="#33434a"/><rect x="26" y="-6" width="5" height="12" fill="#e0a93a"/><rect x="6" y="-14" width="20" height="28" fill="#e0a93a"/>${G.t(16,5,'+',14)}${G.t(-20,4,'−',14,'#fff')}${t?G.t(-6,4,t,9,'#fff'):''}</g>`,
 stat:(x,h=270,l=60)=>G.stand(x,298,h)+`<path d="M${x-3} ${298-h+8}H${x+l}" stroke="#5f7076" stroke-width="6" stroke-linecap="round"/>`,
 /* sinusoida: chap (x,y), eni w, amplituda A, n to‘lqin, ph faza */
 sin(x,y,w,A,n,ph=0,c='#c8281a',s=2.5,k=0){let d='';for(let i=0;i<=80;i++){const u=i/80;d+=`${i?'L':'M'}${(x+u*w).toFixed(1)} ${(y-A*Math.exp(-k*u)*Math.sin(6.2832*n*u+ph)).toFixed(1)}`}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${s}" stroke-linejoin="round"/>`},
 /* oq oyna */
 oq:(x,y,w,h,c='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}" stroke="#b5dcf5" stroke-width="2"/>`,
 /* stolni qayta chizish (fon chiziqlari ustidan) */
 stol:'<rect y="299" width="400" height="41" fill="#a9622e"/><rect y="298" width="400" height="4" fill="#e29a55"/>',
 jad:(h,r)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(q=>`<tr>${q.map((x,i)=>i?`<td>${x??'—'}</td>`:`<td><b>${x}</b></td>`).join('')}</tr>`).join('')}</table>`
};
/* tayyor rasmlar (Jihozlar) */
const FQ={
 din:G.svg('-24 -2 48 146',F.din(0,0,1,4)),tosh:G.svg('-22 -40 44 44',F.tosh(0,0,'50')),chiz:G.svg('-8 -4 66 34',F.chiz(0,4,5,10)),stat:G.svg('-40 -92 100 96',G.stand(0,0,86)+'<path d="M0 -78H44" stroke="#5f7076" stroke-width="6"/>'),
 sek:G.svg('-26 -32 52 60','<rect x="-4" y="-29" width="8" height="8" fill="#5f7076"/><circle r="22" fill="#fff" stroke="#48585e" stroke-width="4"/><path d="M0 0V-14M0 0L9 6" stroke="#c8281a" stroke-width="2.5" stroke-linecap="round"/>'),
 men:G.svg('-20 -66 40 70','<path d="M-11 -62V0H11V-62" fill="#fff" stroke="#6f8d96" stroke-width="2"/><rect x="-10" y="-34" width="20" height="33" fill="#8fd0ee"/><path d="M-11 -10h7M-11 -20h5M-11 -30h7M-11 -40h5M-11 -50h7" stroke="#10262c"/><path d="M-17 1H17" stroke="#5f7076" stroke-width="4"/>'),
 lampa:G.svg('-24 -24 48 54',F.lampa(0,0,1)),bat:G.svg('-34 -18 70 36',F.bat(0,0)),suv:Q.beaker,gor:Q.burner,ter:Q.thermo
};
/* E — elektr zanjir qismlari */
const E={
 /* g‘altak: chap (x,y), eni w, n o‘ram, o — o‘zak */
 galt:(x,y,w,n=6,o=0,c='#e58a4a',r=11)=>(o?`<rect x="${x-5}" y="${y-5}" width="${w+10}" height="10" rx="2" fill="#7d8d93" stroke="#48585e"/>`:'')+[...Array(n)].map((_,i)=>`<path d="M${(x+i*w/n).toFixed(1)} ${y+r*.7}C${(x+i*w/n-2).toFixed(1)} ${y-r*1.6} ${(x+(i+1)*w/n+2).toFixed(1)} ${y-r*1.6} ${(x+(i+.75)*w/n).toFixed(1)} ${y+r*.7}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`).join(''),
 /* kondensator belgisi, gorizontal simda */
 kond:(x,y,g=7,h=15)=>`<path d="M${x-g} ${y}H${x+g}" stroke="#dff4ff" stroke-width="7"/><path d="M${x-g} ${y-h}V${y+h}M${x+g} ${y-h}V${y+h}" stroke="#33434a" stroke-width="5"/>`,
 /* o‘zgaruvchan tok generatori */
 gen:(x,y,r=19)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#33434a" stroke-width="4"/><path d="M${x-r*.55} ${y}q${r*.27} -${r*.8} ${r*.55} 0t${r*.55} 0" fill="none" stroke="#c8281a" stroke-width="3"/>`,
 sim:(d,c='#c8281a',w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,
 /* yo‘l bo‘ylab oqayotgan zaryadlar: P — nuqtalar [[x,y],…], v — tezlik (ishorasi yo‘nalish), n — soni */
 oqim(P,v,t,n=18,c='#ffd23c',r=3.2){if(!v)return'';const L=[];let T=0;for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(l);T+=l}let h='';for(let i=0;i<n;i++){let q=(((i/n)+t*v*30/T)%1+1)%1*T,j=0;while(j<L.length-1&&q>L[j]){q-=L[j];j++}const a=P[j],b=P[j+1],f=L[j]?q/L[j]:0;h+=`<circle cx="${(a[0]+(b[0]-a[0])*f).toFixed(1)}" cy="${(a[1]+(b[1]-a[1])*f).toFixed(1)}" r="${r}" fill="${c}" stroke="#7a4a00" stroke-width=".8"/>`}return h},
 /* strelkali asbob: v — ko‘rsatishi, m — chegarasi, u — birligi */
 asbob(x,y,v,m,u='A',r=27,d=2){u={V:'В',A:'А',mV:'мВ',mA:'мА',mkA:'мкА',kV:'кВ',W:'Вт'}[u]||u;const a=(-55+110*F.cl(v/m,-.05,1.05))*Math.PI/180;let h=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#33434a" stroke-width="3.5"/>`;for(let i=0;i<=10;i++){const q=(-55+11*i)*Math.PI/180,k=i%5?r-8:r-11;h+=F.w(x+Math.sin(q)*(r-5),y+5-Math.cos(q)*(r-5),x+Math.sin(q)*k,y+5-Math.cos(q)*k,'#10262c',i%5?.8:1.5)}return h+F.w(x,y+6,x+Math.sin(a)*(r-8),y+6-Math.cos(a)*(r-8),'#c8281a',2)+`<circle cx="${x}" cy="${y+6}" r="2.6" fill="#33434a"/>`+(u.length>2?G.t(x,y+r*.72,u,r*.32):G.t(x-r*.55,y+r*.62,u,r*.42))+(d==null?'':`<rect x="${x-26}" y="${y+r+3}" width="52" height="16" rx="4" fill="#33434a"/>${G.t(x,y+r+15,F.r(v,d)+' '+u,11,'#d5f5df')}`)},
 rez:(x,y,t='',w=54,h=20,c='#f0d9a8')=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="4" fill="${c}" stroke="#7a5a1c" stroke-width="2"/>${t?G.t(x,y+4,t,11):''}`,
 kalit:(x,y,on)=>`<path d="M${x-20} ${y}L${on?x+20:x+15} ${on?y:y-20}" stroke="#48585e" stroke-width="5" stroke-linecap="round"/><circle cx="${x-20}" cy="${y}" r="5" fill="#48585e"/><circle cx="${x+20}" cy="${y}" r="5" fill="#48585e"/>`,
 /* sozlanadigan tok manbai */
 blok:(x,y,v,on=1,w=92)=>`<rect x="${x-w/2}" y="${y-28}" width="${w}" height="56" rx="8" fill="#33434a"/>${G.t(x,y-16,'источник тока',9,'#fff')}<rect x="${x-w/2+10}" y="${y-11}" width="${w-20}" height="22" rx="4" fill="${on?'#d5f5df':'#7f9097'}"/>${G.t(x,y+5,v,15)}<circle cx="${x-w/2+12}" cy="${y+20}" r="4.500" fill="#3f8fe0"/><circle cx="${x+w/2-12}" cy="${y+20}" r="4.500" fill="#c8281a"/>`,
 /* taxtasimon magnit: markazi (x,y) */
 magnit:(x,y,w=110,h=30,a=0,L=['S','N'])=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w/2}" y="${-h/2}" width="${w/2}" height="${h}" fill="${L[0]=='N'?'#e0453a':'#3f7fe0'}" stroke="#33434a" stroke-width="2"/><rect y="${-h/2}" width="${w/2}" height="${h}" fill="${L[1]=='N'?'#e0453a':'#3f7fe0'}" stroke="#33434a" stroke-width="2"/>${G.t(-w/4,5,L[0],15,'#fff')}${G.t(w/4,5,L[1],15,'#fff')}</g>`,
 /* magnit strelkasi: a — N uchining yo‘nalishi (gradus, 0 = o‘ngga) */
 strelka:(x,y,a,r=13,k=1)=>`<g transform="translate(${x} ${y})">${k?`<circle r="${r+3}" fill="#fff" stroke="#8a9aa0" stroke-width="1.5"/>`:''}<g transform="rotate(${a})"><path d="M${r} 0L0 -${r*.32}V${r*.32}Z" fill="#e0453a"/><path d="M${-r} 0L0 -${r*.32}V${r*.32}Z" fill="#3f7fe0"/></g><circle r="1.6" fill="#10262c"/></g>`
};
const EQ1={man:['Источник тока','Напряжение можно менять.',G.svg('-48 -30 96 60',E.blok(0,0,'4 В'))],amp:['Амперметр','Измеряет силу тока, включается последовательно.',G.svg('-32 -30 64 62',E.asbob(0,0,1,2,'A',26,null))],vol:['Вольтметр','Измеряет напряжение, включается параллельно.',G.svg('-32 -30 64 62',E.asbob(0,0,3,6,'V',26,null))],kal:['Ключ','Замыкает и размыкает цепь.',G.svg('-28 -26 56 36',E.kalit(0,0,0))],lam:['Лампочка','Горит, когда идёт ток.',FQ.lampa],rez:['Резистор','Его сопротивление не меняется.',G.svg('-36 -16 72 32',E.sim('M-34 0H34')+E.rez(0,0,'R'))]};
/* TF — issiqlik: gaz zarralari, porshenli silindr, sahnadagi kichik grafik */
const TF={
 /* to‘rtburchak ichida uchib yurgan zarralar; p — yig‘ilgan yo‘l (tezlik × vaqt) */
 zar(x,y,w,h,n,p,c='#1169cc',r=5){let o='';w-=2*r;h-=2*r;const f=(v,m)=>{v=((v%(2*m))+2*m)%(2*m);return v>m?2*m-v:v};for(let i=0;i<n;i++){const a=i*2.399+.7,k=.65+(i*37%11)/14;o+=`<circle cx="${(x+r+f(i*73.1+Math.cos(a)*k*p,w)).toFixed(1)}" cy="${(y+r+f(i*41.7+Math.sin(a)*k*p,Math.max(1,h))).toFixed(1)}" r="${r}" fill="${c}"/>`}return o},
 /* ochiq silindr: chap yuqori burchak (x,y), porshen ostki yuzi py da */
 sil:(x,y,w,h,py,c='#ffe9b8',ins='')=>`<rect x="${x}" y="${py}" width="${w}" height="${y+h-py}" fill="${c}"/>${ins}<path d="M${x} ${y}V${y+h}H${x+w}V${y}" fill="none" stroke="#6f8d96" stroke-width="5" stroke-linejoin="round"/><rect x="${x+3}" y="${py-14}" width="${w-6}" height="14" rx="3" fill="#8a9aa0" stroke="#48585e" stroke-width="2"/>`,
 /* kichik grafik: X,Y=[min,max], L=[{c,p,d}], N — nuqtalar */
 graf(x,y,w,h,X,Y,L,N,xl,yl){const a=v=>(x+22+(v-X[0])/(X[1]-X[0])*(w-32)).toFixed(1),b=v=>(y+h-20-(v-Y[0])/(Y[1]-Y[0])*(h-38)).toFixed(1);return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#fff" stroke="#b5dcf5" stroke-width="2"/><path d="M${x+22} ${y+14}V${y+h-20}H${x+w-8}" fill="none" stroke="#10262c" stroke-width="2"/>${G.t(x+6,y+13,yl,10,'#10262c','start')}${G.t(x+w-6,y+h-6,xl,10,'#10262c','end')}${L.map(l=>l.p.length>1?`<path d="M${l.p.map(p=>a(p[0])+' '+b(p[1])).join('L')}${l.f?`L${a(l.p.at(-1)[0])} ${b(Y[0])}L${a(l.p[0][0])} ${b(Y[0])}Z`:''}" fill="${l.f||'none'}" stroke="${l.c}" stroke-width="2.5" ${l.d?'stroke-dasharray="5 4"':''}/>`:'').join('')}${N.map(n=>`<circle cx="${a(n[0])}" cy="${b(n[1])}" r="4.5" fill="${n[2]||'#c8281a'}" stroke="#fff" stroke-width="1.5"/>`).join('')}`}
};
