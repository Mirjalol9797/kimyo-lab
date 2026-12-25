/* Сборка страниц: node tools/yigish.mjs
   Читает опыты из 7/labs … 11/labs и пишет готовый HTML: главную, страницы классов, страницу каждого опыта, sitemap.xml и 404.html.
   Русская версия (папка ru) собирается из тех же опытов по словарю tools/ru/lugat.mjs. */
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import {fileURLToPath} from 'node:url';
import RO from './tajribalar.mjs';import LUG0 from './ru/lugat.mjs';import L9 from './ru/9.mjs';import L10 from './ru/10.mjs';import L11 from './ru/11.mjs';import KOD,{TEMA} from './ru/kod.mjs';import {tarjima} from './tarjima.mjs';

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

/* --- Языки --- */
const T={
uz:{p:'',og:'uz_UZ',nom:'Kimyo laboratoriyasi',sinf:n=>`${n}-sinf`,soni:k=>`${k} ta tajriba`,
 title:(l,n)=>`${l.tema} — ${n}-sinf kimyo tajribasi`,ogt:(l,n)=>`${l.title} — ${n}-sinf kimyo tajribasi`,desc:(l,n)=>`${l.tema}. ${l.text} ${n}-sinf kimyo, bepul virtual laboratoriya.`,
 tur:'Virtual laboratoriya',orqa:n=>`${n}-sinf tajribalari`,tag:(l,n)=>`${l.tema}. Kimyo, ${n}-sinf, ${l.mv}`,qadam:['Jihozlar','Tajriba','Natija','Xulosa'],jih:'Tajriba uchun jihozlar',ehtiyot:'Ehtiyot bo‘ling!',bosh:'Tajribani boshlash →',natija:'Tajriba natijasi va tushuntirish',savol:'Savol-javob',keyin:'Keyingi tajribalar',
 stitle:n=>`${n}-sinf kimyo tajribalari: virtual laboratoriya`,sdesc:(n,k)=>`${n}-sinf kimyo darsligi bo‘yicha ${k} ta bepul virtual tajriba. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`,sh1:n=>`${n}-sinf kimyo tajribalari`,sp:k=>`Darslik bo‘yicha ${k} ta virtual tajriba. Telefon yoki kompyuterda bajaring.`,barcha:'Barcha sinflar',boshqa:'Boshqa sinflar',bob:(b,t)=>`${b}-bob. ${t}`,
 mv:(m,par)=>m+(par?'-§':'-mavzu'),htitle:'Kimyo laboratoriyasi: 7–11-sinf uchun virtual tajribalar',hdesc:k=>`7–11-sinflar uchun ${k} ta bepul virtual kimyo tajribasi, o‘zbek tilida. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`},
ru:{p:'ru/',og:'ru_RU',nom:'Лаборатория химии',sinf:n=>`${n}\u00a0класс`,soni:k=>`${k} ${k%10==1&&k%100!=11?'опыт':k%10>1&&k%10<5&&(k%100<12||k%100>14)?'опыта':'опытов'}`,
 title:(l,n)=>`${l.tema} — опыт по химии, ${n} класс`,ogt:(l,n)=>`${l.title} — опыт по химии, ${n} класс`,desc:(l,n)=>`${l.tema}. ${l.text} Химия, ${n} класс, бесплатная виртуальная лаборатория.`,
 tur:'Виртуальная лаборатория',orqa:n=>`Опыты, ${n} класс`,tag:(l,n)=>`${l.tema}. Химия, ${n}\u00a0класс, ${l.mv}`,qadam:['Приборы','Опыт','Результат','Вывод'],jih:'Что понадобится для опыта',ehtiyot:'Осторожно!',bosh:'Начать опыт →',natija:'Результат и объяснение',savol:'Вопросы и ответы',keyin:'Следующие опыты',
 stitle:n=>`Опыты по химии, ${n} класс: виртуальная лаборатория`,sdesc:(n,k)=>`${T.ru.soni(k)} по школьному учебнику химии, ${n} класс. Бесплатно, на телефоне или компьютере, без регистрации.`,sh1:n=>`Опыты по химии, ${n} класс`,sp:k=>`${T.ru.soni(k)} по школьному учебнику. Выполняйте на телефоне или компьютере.`,barcha:'Все классы',boshqa:'Другие классы',bob:(b,t)=>`Глава ${b}. ${t}`,
 mv:(m,par)=>par?'§\u00a0'+m:'тема\u00a0'+m,htitle:'Виртуальная лаборатория химии: опыты для школьников',hdesc:k=>`Виртуальные опыты по химии по школьным учебникам Узбекистана, на русском языке. Бесплатно, на телефоне или компьютере, без регистрации.`}};
/* ссылки между языками: u — адрес без языка, k — классы, где есть обе версии */
const ikki=u=>!u||RUS.includes(u.split('/')[0]);
const hrefl=u=>ikki(u)?`<link rel="alternate" hreflang="uz" href="${SAYT+u}">\n<link rel="alternate" hreflang="ru" href="${SAYT}ru/${u}">\n<link rel="alternate" hreflang="x-default" href="${SAYT+u}">\n`:'';
const tilq=(t,up,u)=>ikki(u)?(t=='uz'?`<a class="til" href="${up}ru/${u}" hreflang="ru" lang="ru">Русский</a>`:`<a class="til" href="${up}${u}" hreflang="uz" lang="uz">O‘zbekcha</a>`):'';
const ust=(a,b)=>b?`<div class="ust">${a}${b}</div>`:a;
const RUS=Object.keys(TEMA);

const bosh=(o)=>`<!DOCTYPE html>
<html lang="${o.t}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${SAYT+T[o.t].p+o.url}">
${hrefl(o.url)}${GOOGLE&&!o.url&&o.t=='uz'?`<meta name="google-site-verification" content="${GOOGLE}">\n`:''}${YANDEX&&!o.url&&o.t=='uz'?`<meta name="yandex-verification" content="${YANDEX}">\n`:''}<meta property="og:type" content="website">
<meta property="og:locale" content="${T[o.t].og}">
<meta property="og:site_name" content="${T[o.t].nom}">
<meta property="og:title" content="${esc(o.og||o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${SAYT+T[o.t].p+o.url}">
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

/* --- Русские исходники опытов --- */
const LUG={0:LUG0,8:LUG0,9:{...LUG0,...L9},10:{...LUG0,...L10},11:{...LUG0,...L11}};
{const yoq=[],tj=(f)=>{const q=[];const x=tarjima(rd(f),LUG[parseInt(f)||0],KOD[f],q);q.forEach(t=>yoq.push(f+': '+t));wr('ru/'+f,x)};
 ['assets/core.js','assets/sim.js',...RUS.flatMap(n=>[n+'/sinf.js',...RO[n].map(q=>`${n}/labs/${q[0]}.js`)])].forEach(tj);
 if(yoq.length)console.log(`Нет перевода (${yoq.length}), добавьте в tools/ru/lugat.mjs:\n`+[...new Set(yoq)].join('\n'))}

/* --- Опыты читаются теми же скриптами, что и в браузере --- */
const oqi=(t,n)=>{const P=T[t].p,x=vm.createContext({console,performance,addEventListener(){},document:{},localStorage:{getItem:()=>null},location:{hash:'',protocol:''}});
 vm.runInContext([rd(P+'assets/core.js'),rd(P+'assets/sim.js'),"let CLS;const SINF=c=>{CLS=c};",rd(P+n+'/sinf.js'),...RO[n].map(q=>rd(`${P+n}/labs/${q[0]}.js`)),'globalThis.O={LABS,CLS}'].join('\n;'),x);
 const {LABS,CLS}=x.O,fayl=fs.readdirSync(R+n+'/labs').filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)),yoq=fayl.filter(f=>!RO[n].some(q=>q[0]==f));
 if(yoq.length)throw Error(`${n}-sinf: tools/tajribalar.mjs da yo‘q: ${yoq}`);
 LABS.forEach(l=>{const q=RO[n].find(q=>q[0]==l.id);if(!q)throw Error(`${n}/${l.id}: id fayl nomiga teng emas`);
  l.mv=T[t].mv(l.mavzu,CLS.par);l.tema=t=='ru'?TEMA[n][l.id]:q[1];l.url=`${n}/${l.id}/`;l.rasm=P+l.url+'rasm.png';
  /* из результата берём только вывод и пояснения: таблицы зависят от хода опыта */
  let r='';try{r=l.result(l.init?.()??{})}catch(e){}
  l.izoh=[...r.matchAll(/<p class="big">[\s\S]*?<\/p>|<div class="note">[\s\S]*?<\/div>/g)].map(m=>m[0]).filter(h=>!/undefined|Infinity|NaN(?![OH])|>A — /.test(h)).join('')});
 return{n,bob:CLS.bob,L:LABS.sort((a,b)=>a.bob-b.bob||a.mavzu.localeCompare(b.mavzu,undefined,{numeric:true}))}};
const D={uz:{},ru:{}};for(const n of Object.keys(RO))D.uz[n]=oqi('uz',n);for(const n of RUS)D.ru[n]=oqi('ru',n);
const N=Object.keys(D.uz),JAMI=N.reduce((a,n)=>a+D.uz[n].L.length,0);
const karta=(l,up,n,h='h3')=>`<a href="${up}${l.url}" data-id="${n}/${l.id}"><svg viewBox="0 0 300 150" aria-hidden="true">${l.icon}</svg><span><${h}>${l.title}</${h}><small>${l.mv}. ${l.text}</small></span></a>`;

for(const t of ['uz','ru']){const S=D[t],X=T[t],P=X.p,U1=t=='ru'?'../':'',KL=Object.keys(S); /* U1 — подъём из папки ru к корню сайта */
/* --- Страница опыта --- */
for(const n of KL)S[n].L.forEach((l,i,L)=>{
 const key=[1,2,3].map(k=>L[(i+k)%L.length]),desc=X.desc(l,n);
 const jih=l.eq?`<div class="card"><h2>${X.jih}</h2><p class="mute" style="margin:0">${l.goal}</p><div class="eq">${l.eq.map(([a,b,c])=>`<div>${c}<span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>${l.warn?`<div class="note"><b>${X.ehtiyot}</b> ${l.warn}</div>`:''}<button class="pri" data-go="1">${X.bosh}</button></div>`:`<div class="card"><p>${l.text}</p></div>`;
 wr(P+l.url+'index.html',bosh({t,title:X.title(l,n),og:X.ogt(l,n),desc,url:l.url,img:l.rasm,up:U1+'../../',ld:[
  {'@context':'https://schema.org','@type':'LearningResource',name:l.title,alternateName:l.tema,description:l.text,url:SAYT+P+l.url,...(bor(l.rasm)?{image:SAYT+l.rasm}:{}),inLanguage:t,learningResourceType:X.tur,educationalLevel:X.sinf(n),about:l.tema,isAccessibleForFree:true,isPartOf:{'@type':'WebSite',name:X.nom,url:SAYT+P}},
  non([X.nom,P],[X.sinf(n),P+n+'/'],[l.title,P+l.url])]})+`</head>
<body data-id="${n}/${l.id}">
<header><div class="wrap">${ust(`<a href="../">← ${X.orqa(n)}</a>`,tilq(t,U1+"../../",l.url))}<h1>${l.title}</h1><p>${X.tag(l,n)}</p><div class="steps" id="steps">${X.qadam.map((s,j)=>`<span class="${j?'':'on'}">${j+1}. ${s}</span>`).join('')}</div></div></header>
<main><div class="wrap" id="app">${jih}</div>
<div class="wrap more">
${l.izoh?`<details><summary>${X.natija}</summary>${l.izoh}</details>`:''}
${l.qs?`<details><summary>${X.savol}</summary>${l.qs.map(q=>`<h3>${q[0]}</h3><p>${q[1][q[2]]}. ${q[3]}</p>`).join('')}</details>`:''}
<h2>${X.keyin}</h2><div class="labs">${key.map(k=>karta(k,'../../',n)).join('')}</div>
</div></main>
<script src="../../assets/core.js"></script>
<script src="../../assets/sim.js"></script>
<script src="../labs/${l.id}.js"></script>
</body>
</html>
`)});

/* --- Страница класса --- */
for(const n of KL){const {L,bob}=S[n];
 wr(P+n+'/index.html',bosh({t,title:X.stitle(n),desc:X.sdesc(n,L.length),url:n+'/',img:P+`assets/og/${n}.png`,up:U1+'../',ld:[
  {'@context':'https://schema.org','@type':'ItemList',name:X.sh1(n),numberOfItems:L.length,itemListElement:L.map((l,i)=>({'@type':'ListItem',position:i+1,name:l.title,url:SAYT+P+l.url}))},non([X.nom,P],[X.sinf(n),P+n+'/'])]})+`</head>
<body>
<header><div class="wrap">${ust(`<a href="../">← ${X.barcha}</a>`,tilq(t,U1+'../',n+'/'))}<h1>${X.sh1(n)}</h1><p>${X.sp(L.length)}</p></div></header>
<main><div class="wrap">${Object.keys(bob).map(b=>{const q=L.filter(l=>l.bob==b);return q.length?`<h2>${X.bob(b,bob[b])}</h2><div class="labs">${q.map(l=>karta(l,'../',n)).join('\n')}</div>`:''}).join('\n')}
${KL.length>1?`<nav class="sinflar" aria-label="${X.boshqa}"><h2>${X.boshqa}</h2><div class="row">${KL.filter(m=>m!=n).map(m=>`<a class="btn" href="../${m}/">${X.sinf(m)}</a>`).join('')}</div></nav>`:''}</div></main>
<script src="../assets/core.js"></script>
</body>
</html>
`)}
}

/* --- Главная: меняются только <head>, полка и карточки, остальное правится руками --- */
for(const t of ['uz','ru']){let h=rd('index.html');const qism=(k,s)=>{const a=`<!--${k}-->`,b=`<!--/${k}-->`,i=h.indexOf(a),j=h.indexOf(b);if(i<0||j<0)throw Error('index.html: '+k);h=h.slice(0,i+a.length)+s+h.slice(j)};
 const RANG={7:'#a6e02b',8:'#ffb11f',9:'#ff5b57',10:'#3d8bff',11:'#a86bf5'},K='M-15 -122V-84L-50 -14Q-56 0 -42 0H42Q56 0 50 -14L15 -84V-122';
 const X=T[t],P=X.p;h=bosh({t,title:X.htitle,desc:X.hdesc(JAMI),url:'',img:P+'assets/og/bosh.png',up:t=='ru'?'../':'',ld:[{'@context':'https://schema.org','@type':'WebSite',name:X.nom,url:SAYT+P,inLanguage:t}]})+h.slice(h.indexOf('<style>'));qism('til',tilq(t,t=='ru'?'../':'',''));
 qism('polka',N.map(n=>`<a href="${t=='ru'&&!D.ru[n]?'../':''}${n}/" class="s${n}" data-sinf="${n}"><svg viewBox="-60 -132 120 134" aria-hidden="true"><g class="kolba"><clipPath id="k${n}"><path d="${K}Z"/></clipPath><path d="${K}Z" fill="#fff" fill-opacity=".72"/><g clip-path="url(#k${n})"><rect x="-60" y="-74" width="120" height="80" fill="${RANG[n]}"/><rect x="-60" y="-74" width="120" height="4" fill="#fff" opacity=".45"/>${[[-20,0,4],[8,.7,6],[24,1.4,4],[-6,1.9,5]].map(p=>`<circle class="puf" cx="${p[0]}" cy="-14" r="${p[2]}" fill="#fff" fill-opacity=".7" style="animation-delay:${p[1]}s"/>`).join('')}</g><path d="${K}" fill="none" stroke="#17488c" stroke-width="4" stroke-linejoin="round"/><path d="M-20 -122H20" stroke="#17488c" stroke-width="7" stroke-linecap="round"/><text y="-20" font-size="${n>9?36:44}" font-weight="900" text-anchor="middle" fill="#12283f">${n}</text></g></svg><span><b>${X.sinf(n)}</b>${X.soni(D.uz[n].L.length)}${t=='ru'&&!D.ru[n]?', пока на узбекском':''}<i></i></span></a>`).join('\n'));
 qism('tanlangan',(t=='uz'?[['7','neytrallanish'],['10','kumush'],['11','ota']]:[['8','atom'],['8','ishqoriy'],['8','suyultirish']]).map(([n,i])=>karta(D[t][n].L.find(l=>l.id==i),'',n)).join('\n'));
 if(t=='ru')for(const[a,b]of [['<h1>Kimyo laboratoriyasi</h1>','<h1>Лаборатория химии</h1>'],['Darslikdagi tajribalarni telefon yoki kompyuterda bajaring. Sinfingiz yozilgan kolbani tanlang.','Выполняйте опыты из учебника на телефоне или компьютере. Выберите колбу со своим классом.'],['aria-label="Sinflar"','aria-label="Классы"'],['Shulardan boshlab ko‘ring','Начните с этих'],['Bepul, ro‘yxatdan o‘tish shart emas. Virtual tajriba haqiqiy laboratoriya ishining o‘rnini bosmaydi, unga tayyorlaydi.','Бесплатно и без регистрации. Виртуальный опыт не заменяет настоящую лабораторную работу, а готовит к ней.'],['<script src="assets/core.js">','<script src="assets/core.js">']]){if(!h.includes(a))throw Error('index.html: '+a);h=h.replace(a,b)}
 wr(P+'index.html',h)}

/* --- sitemap и 404 --- */
const U=['uz','ru'].flatMap(t=>['',...Object.keys(D[t]).map(n=>n+'/'),...Object.keys(D[t]).flatMap(n=>D[t][n].L.map(l=>l.url))].map(u=>T[t].p+u));
wr('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${U.map(u=>`<url><loc>${SAYT+u}</loc></url>`).join('\n')}\n</urlset>\n`);
wr('404.html',`<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sahifa topilmadi</title><meta name="robots" content="noindex"><link rel="stylesheet" href="${SAYT}assets/style.css"></head>
<body><header><div class="wrap"><h1>Sahifa topilmadi</h1><p>Havola eskirgan yoki noto‘g‘ri yozilgan.</p></div></header>
<main><div class="wrap"><h2>Sinfingizni tanlang</h2><div class="row">${N.map(n=>`<a class="btn" href="${SAYT+n}/">${n}-sinf</a>`).join('')}<a class="btn" href="${SAYT}">Bosh sahifa</a></div></div></main></body></html>
`);
export {D,T,N,SAYT,JAMI};
console.log(`Tayyor: ${JAMI} ta tajriba, ${U.length} ta sahifa. Rasmsiz: ${['uz','ru'].flatMap(t=>Object.values(D[t]).flatMap(q=>q.L)).filter(l=>!bor(l.rasm)).length}`);
