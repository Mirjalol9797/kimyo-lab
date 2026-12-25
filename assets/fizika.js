/* F — fizika tajribalari uchun umumiy SVG rasmlar. G va Q (assets/sim.js) bilan birga ishlaydi. Sahna 400×340, stol y = 300. */
const F={
 INK:'#10262c',R:'#c8281a',B:'#1169cc',Y:'#f0a51c',GR:'#0b7a45',
 n:(v,d=1)=>(+v).toFixed(d).replace('.',','),
 r:(v,d=1)=>String(+(+v).toFixed(d)).replace('.',','),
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
  return h+`<path d="M-15 ${38+e}H9" stroke="#c8281a" stroke-width="2.4"/>${G.t(0,31,'N',8)}</g>`},
 din0:120,
 /* gorizontal chizg‘ich: chap uchi (x,y), n sm, k piksel/sm */
 chiz(x,y,n,k,s=1,h=20){let r=`<rect x="${x-5}" y="${y}" width="${n*k+10}" height="${h}" rx="2" fill="#ffe08a" stroke="#a8842c"/>`;for(let i=0;i<=n;i++)r+=`<path d="M${x+i*k} ${y}v${i%s==0?8:4}" stroke="#5a4512"/>`+(i%s==0?G.t(x+i*k,y+16,i,8,'#5a4512'):'');return r},
 lampa:(x,y,p=0,r=16)=>`<g transform="translate(${x} ${y})">${p>0?`<circle r="${r*(1+p*1.1)}" fill="#ffd23c" opacity="${.45*p}"/>`:''}<circle r="${r}" fill="${p>0?mixc('#fff6d0','#ffd93c',p):'#f2f7f9'}" stroke="#48585e" stroke-width="2"/><path d="M-7 ${r-3}L-6 -3L-2 3L0 -4L2 3L6 -3L7 ${r-3}" fill="none" stroke="${p>0?'#e0690c':'#7d8d93'}" stroke-width="1.8"/><rect x="-7" y="${r-2}" width="14" height="9" rx="2" fill="#8fa1a7" stroke="#48585e"/></g>`,
 bat:(x,y,t='')=>`<g transform="translate(${x} ${y})"><rect x="-30" y="-14" width="56" height="28" rx="4" fill="#33434a"/><rect x="26" y="-6" width="5" height="12" fill="#e0a93a"/><rect x="6" y="-14" width="20" height="28" fill="#e0a93a"/>${G.t(16,5,'+',14)}${G.t(-20,4,'−',14,'#fff')}${t?G.t(-6,4,t,9,'#fff'):''}</g>`,
 stat:(x,h=270,l=60)=>G.stand(x,298,h)+`<path d="M${x-3} ${298-h+8}H${x+l}" stroke="#5f7076" stroke-width="6" stroke-linecap="round"/>`,
 jad:(h,r)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(q=>`<tr>${q.map((x,i)=>i?`<td>${x??'—'}</td>`:`<td><b>${x}</b></td>`).join('')}</tr>`).join('')}</table>`
};
/* tayyor rasmlar (Jihozlar) */
const FQ={
 din:G.svg('-24 -2 48 146',F.din(0,0,1,4)),tosh:G.svg('-22 -40 44 44',F.tosh(0,0,'50')),chiz:G.svg('-8 -4 66 34',F.chiz(0,4,5,10)),stat:G.svg('-40 -92 100 96',G.stand(0,0,86)+'<path d="M0 -78H44" stroke="#5f7076" stroke-width="6"/>'),
 sek:G.svg('-26 -32 52 60','<rect x="-4" y="-29" width="8" height="8" fill="#5f7076"/><circle r="22" fill="#fff" stroke="#48585e" stroke-width="4"/><path d="M0 0V-14M0 0L9 6" stroke="#c8281a" stroke-width="2.5" stroke-linecap="round"/>'),
 men:G.svg('-20 -66 40 70','<path d="M-11 -62V0H11V-62" fill="#fff" stroke="#6f8d96" stroke-width="2"/><rect x="-10" y="-34" width="20" height="33" fill="#8fd0ee"/><path d="M-11 -10h7M-11 -20h5M-11 -30h7M-11 -40h5M-11 -50h7" stroke="#10262c"/><path d="M-17 1H17" stroke="#5f7076" stroke-width="4"/>'),
 lampa:G.svg('-24 -24 48 54',F.lampa(0,0,1)),bat:G.svg('-34 -18 70 36',F.bat(0,0)),suv:Q.beaker,gor:Q.burner,ter:Q.thermo
};
