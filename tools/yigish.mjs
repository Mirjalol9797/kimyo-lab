/* Сборка страниц: node tools/yigish.mjs
   Читает опыты из 7/labs … 11/labs и пишет готовый HTML: главную, страницы классов, страницу каждого опыта, sitemap.xml и 404.html. */
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import {fileURLToPath} from 'node:url';
import RO from './tajribalar.mjs';

/* ===== НАСТРОЙКИ ===== */
const SAYT='https://mirjalol9797.github.io/kimyo-lab/'; // адрес сайта, со слешем в конце. Поменяли домен — поменяйте здесь и запустите сборку
const GOOGLE='';   // код из Google Search Console (только значение content)
const YANDEX='';   // код из Яндекс Вебмастера
/* ===================== */

const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..')+'/',rd=f=>fs.readFileSync(R+f,'utf8');
const wr=(f,s)=>{fs.mkdirSync(path.dirname(R+f),{recursive:true});fs.writeFileSync(R+f,s)};
const esc=s=>String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&(?!\w+;)/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const ld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const bor=f=>fs.existsSync(R+f);

const bosh=(o)=>`<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${SAYT+o.url}">
${GOOGLE&&!o.url?`<meta name="google-site-verification" content="${GOOGLE}">\n`:''}${YANDEX&&!o.url?`<meta name="yandex-verification" content="${YANDEX}">\n`:''}<meta property="og:type" content="website">
<meta property="og:locale" content="uz_UZ">
<meta property="og:site_name" content="Kimyo laboratoriyasi">
<meta property="og:title" content="${esc(o.og||o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${SAYT+o.url}">
${bor(o.img)?`<meta property="og:image" content="${SAYT+o.img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
`:''}<meta name="theme-color" content="#1169cc">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M12 3v9L4 26q-2 4 2 4h20q4 0 2-4l-8-14V3' fill='%239dbd1e' stroke='%230b5563' stroke-width='3'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${o.up}assets/style.css">
${o.ld.map(ld).join('\n')}
`;
const non=(...a)=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:a.map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:SAYT+u}))});

/* --- Опыты читаются теми же скриптами, что и в браузере --- */
const S={};
for(const n of Object.keys(RO)){
 const x=vm.createContext({console,performance,addEventListener(){},document:{},localStorage:{getItem:()=>null},location:{hash:'',protocol:''}});
 vm.runInContext([rd('assets/core.js'),rd('assets/sim.js'),"let CLS;const SINF=c=>{CLS=c};",rd(n+'/sinf.js'),...RO[n].map(q=>rd(`${n}/labs/${q[0]}.js`)),'globalThis.O={LABS,CLS}'].join('\n;'),x);
 const {LABS,CLS}=x.O,fayl=fs.readdirSync(R+n+'/labs').filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)),yoq=fayl.filter(f=>!RO[n].some(q=>q[0]==f));
 if(yoq.length)throw Error(`${n}-sinf: tools/tajribalar.mjs da yo‘q: ${yoq}`);
 LABS.forEach(l=>{const q=RO[n].find(q=>q[0]==l.id);if(!q)throw Error(`${n}/${l.id}: id fayl nomiga teng emas`);
  l.mv=l.mavzu+(CLS.par?'-§':'-mavzu');l.tema=q[1];l.url=`${n}/${l.id}/`;
  /* из результата берём только вывод и пояснения: таблицы зависят от хода опыта */
  let r='';try{r=l.result(l.init?.()??{})}catch(e){}
  l.izoh=[...r.matchAll(/<p class="big">[\s\S]*?<\/p>|<div class="note">[\s\S]*?<\/div>/g)].map(m=>m[0]).filter(h=>!/undefined|Infinity|NaN(?![OH])/.test(h)).join('')});
 S[n]={n,bob:CLS.bob,L:LABS.sort((a,b)=>a.bob-b.bob||a.mavzu.localeCompare(b.mavzu,undefined,{numeric:true}))};
}
const N=Object.keys(S),JAMI=N.reduce((a,n)=>a+S[n].L.length,0);
const karta=(l,up,n,h='h3')=>`<a href="${up}${l.url}" data-id="${n}/${l.id}"><svg viewBox="0 0 300 150" aria-hidden="true">${l.icon}</svg><span><${h}>${l.title}</${h}><small>${l.mv}. ${l.text}</small></span></a>`;

/* --- Страница опыта --- */
for(const n of N)S[n].L.forEach((l,i,L)=>{
 const key=[1,2,3].map(k=>L[(i+k)%L.length]),desc=`${l.tema}. ${l.text} ${n}-sinf kimyo, bepul virtual laboratoriya.`;
 const jih=l.eq?`<div class="card"><h2>Tajriba uchun jihozlar</h2><p class="mute" style="margin:0">${l.goal}</p><div class="eq">${l.eq.map(([a,b,c])=>`<div>${c}<span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>${l.warn?`<div class="note"><b>Ehtiyot bo‘ling!</b> ${l.warn}</div>`:''}<button class="pri" data-go="1">Tajribani boshlash →</button></div>`:`<div class="card"><p>${l.text}</p></div>`;
 wr(l.url+'index.html',bosh({title:`${l.tema} — ${n}-sinf kimyo tajribasi`,og:`${l.title} — ${n}-sinf kimyo tajribasi`,desc,url:l.url,img:l.url+'rasm.png',up:'../../',ld:[
  {'@context':'https://schema.org','@type':'LearningResource',name:l.title,alternateName:l.tema,description:l.text,url:SAYT+l.url,...(bor(l.url+'rasm.png')?{image:SAYT+l.url+'rasm.png'}:{}),inLanguage:'uz',learningResourceType:'Virtual laboratoriya',educationalLevel:`${n}-sinf`,about:l.tema,isAccessibleForFree:true,isPartOf:{'@type':'WebSite',name:'Kimyo laboratoriyasi',url:SAYT}},
  non(['Kimyo laboratoriyasi',''],[`${n}-sinf`,n+'/'],[l.title,l.url])]})+`</head>
<body data-id="${n}/${l.id}">
<header><div class="wrap"><a href="../">← ${n}-sinf tajribalari</a><h1>${l.title}</h1><p>${l.tema}. Kimyo, ${n}-sinf, ${l.mv}</p><div class="steps" id="steps">${['Jihozlar','Tajriba','Natija','Xulosa'].map((s,j)=>`<span class="${j?'':'on'}">${j+1}. ${s}</span>`).join('')}</div></div></header>
<main><div class="wrap" id="app">${jih}</div>
<div class="wrap more">
${l.izoh?`<details><summary>Tajriba natijasi va tushuntirish</summary>${l.izoh}</details>`:''}
${l.qs?`<details><summary>Savol-javob</summary>${l.qs.map(q=>`<h3>${q[0]}</h3><p>${q[1][q[2]]}. ${q[3]}</p>`).join('')}</details>`:''}
<h2>Keyingi tajribalar</h2><div class="labs">${key.map(k=>karta(k,'../../',n)).join('')}</div>
</div></main>
<script src="../../assets/core.js"></script>
<script src="../../assets/sim.js"></script>
<script src="../labs/${l.id}.js"></script>
</body>
</html>
`)});

/* --- Страница класса --- */
for(const n of N){const {L,bob}=S[n];
 wr(n+'/index.html',bosh({title:`${n}-sinf kimyo tajribalari: virtual laboratoriya`,desc:`${n}-sinf kimyo darsligi bo‘yicha ${L.length} ta bepul virtual tajriba. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`,url:n+'/',img:`assets/og/${n}.png`,up:'../',ld:[
  {'@context':'https://schema.org','@type':'ItemList',name:`${n}-sinf kimyo tajribalari`,numberOfItems:L.length,itemListElement:L.map((l,i)=>({'@type':'ListItem',position:i+1,name:l.title,url:SAYT+l.url}))},non(['Kimyo laboratoriyasi',''],[`${n}-sinf`,n+'/'])]})+`</head>
<body>
<header><div class="wrap"><a href="../">← Barcha sinflar</a><h1>${n}-sinf kimyo tajribalari</h1><p>Darslik bo‘yicha ${L.length} ta virtual tajriba. Telefon yoki kompyuterda bajaring.</p></div></header>
<main><div class="wrap">${Object.keys(bob).map(b=>{const q=L.filter(l=>l.bob==b);return q.length?`<h2>${b}-bob. ${bob[b]}</h2><div class="labs">${q.map(l=>karta(l,'../',n)).join('\n')}</div>`:''}).join('\n')}
<nav class="sinflar" aria-label="Boshqa sinflar"><h2>Boshqa sinflar</h2><div class="row">${N.filter(m=>m!=n).map(m=>`<a class="btn" href="../${m}/">${m}-sinf</a>`).join('')}</div></nav></div></main>
<script src="../assets/core.js"></script>
</body>
</html>
`)}

/* --- Главная: меняются только <head>, полка и карточки, остальное правится руками --- */
{let h=rd('index.html');const qism=(k,s)=>{const a=`<!--${k}-->`,b=`<!--/${k}-->`,i=h.indexOf(a),j=h.indexOf(b);if(i<0||j<0)throw Error('index.html: '+k);h=h.slice(0,i+a.length)+s+h.slice(j)};
 const RANG={7:'#a6e02b',8:'#ffb11f',9:'#ff5b57',10:'#3d8bff',11:'#a86bf5'},K='M-15 -122V-84L-50 -14Q-56 0 -42 0H42Q56 0 50 -14L15 -84V-122';
 h=bosh({title:'Kimyo laboratoriyasi: 7–11-sinf uchun virtual tajribalar',desc:`7–11-sinflar uchun ${JAMI} ta bepul virtual kimyo tajribasi, o‘zbek tilida. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`,url:'',img:'assets/og/bosh.png',up:'',ld:[{'@context':'https://schema.org','@type':'WebSite',name:'Kimyo laboratoriyasi',url:SAYT,inLanguage:'uz'}]})+h.slice(h.indexOf('<style>'));
 qism('polka',N.map(n=>`<a href="${n}/" class="s${n}" data-sinf="${n}"><svg viewBox="-60 -132 120 134" aria-hidden="true"><g class="kolba"><clipPath id="k${n}"><path d="${K}Z"/></clipPath><path d="${K}Z" fill="#fff" fill-opacity=".72"/><g clip-path="url(#k${n})"><rect x="-60" y="-74" width="120" height="80" fill="${RANG[n]}"/><rect x="-60" y="-74" width="120" height="4" fill="#fff" opacity=".45"/>${[[-20,0,4],[8,.7,6],[24,1.4,4],[-6,1.9,5]].map(p=>`<circle class="puf" cx="${p[0]}" cy="-14" r="${p[2]}" fill="#fff" fill-opacity=".7" style="animation-delay:${p[1]}s"/>`).join('')}</g><path d="${K}" fill="none" stroke="#17488c" stroke-width="4" stroke-linejoin="round"/><path d="M-20 -122H20" stroke="#17488c" stroke-width="7" stroke-linecap="round"/><text y="-20" font-size="${n>9?36:44}" font-weight="900" text-anchor="middle" fill="#12283f">${n}</text></g></svg><span><b>${n}-sinf</b>${S[n].L.length} ta tajriba<i></i></span></a>`).join('\n'));
 qism('tanlangan',[['7','neytrallanish'],['10','kumush'],['11','ota']].map(([n,i])=>karta(S[n].L.find(l=>l.id==i),'',n)).join('\n'));
 wr('index.html',h)}

/* --- sitemap и 404 --- */
const U=['',...N.map(n=>n+'/'),...N.flatMap(n=>S[n].L.map(l=>l.url))];
wr('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${U.map(u=>`<url><loc>${SAYT+u}</loc></url>`).join('\n')}\n</urlset>\n`);
wr('404.html',`<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sahifa topilmadi</title><meta name="robots" content="noindex"><link rel="stylesheet" href="${SAYT}assets/style.css"></head>
<body><header><div class="wrap"><h1>Sahifa topilmadi</h1><p>Havola eskirgan yoki noto‘g‘ri yozilgan.</p></div></header>
<main><div class="wrap"><h2>Sinfingizni tanlang</h2><div class="row">${N.map(n=>`<a class="btn" href="${SAYT+n}/">${n}-sinf</a>`).join('')}<a class="btn" href="${SAYT}">Bosh sahifa</a></div></div></main></body></html>
`);
export {S,N,SAYT,JAMI};
console.log(`Tayyor: ${JAMI} ta tajriba, ${U.length} ta sahifa. Rasmsiz: ${N.flatMap(n=>S[n].L).filter(l=>!bor(l.url+'rasm.png')).length}`);
