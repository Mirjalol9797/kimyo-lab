/* Сборка страниц: node tools/yigish.mjs
   Читает опыты (химия: 7/labs … 11/labs, физика: fizika/6/labs …, астрономия: astronomiya/11/labs) и пишет готовый HTML: главную, страницы предметов и классов, страницу каждого опыта, sitemap.xml и 404.html.
   Русская версия (папка ru) собирается из тех же опытов по словарю tools/ru/lugat.mjs. */
import fs from 'node:fs';import vm from 'node:vm';import path from 'node:path';import {fileURLToPath} from 'node:url';
import RO from './tajribalar.mjs';import LUG0 from './ru/lugat.mjs';import L7 from './ru/7.mjs';import L9 from './ru/9.mjs';import L10 from './ru/10.mjs';import L11 from './ru/11.mjs';import KOD,{TEMA} from './ru/kod.mjs';import {tarjima} from './tarjima.mjs';
/* русские словари физики и астрономии: tools/ru/fizika.mjs (общее), fizika-6.mjs … ; каждый отдаёт default, TEMA, KOD */
const RF={};for(const n of ['fizika',...Object.keys(RO).filter(n=>n.includes('/')).map(n=>n.replace('/','-'))]){const f=new URL(`./ru/${n}.mjs`,import.meta.url);if(fs.existsSync(f)){const m=await import(f.href);RF[n]=m;Object.assign(KOD,m.KOD||{});if(m.TEMA)TEMA[n.replace('-','/')]=m.TEMA}}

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
/* --- Предметы. Ключ класса: химия '7', физика 'fizika/6'. Адреса химии остались без папки предмета, чтобы не ломать старые ссылки --- */
const FAN={kimyo:{pap:'kimyo/',sinf:[7,8,9,10,11]},fizika:{pap:'fizika/',sinf:[6,7,8,9,10,11],js:['fizika']},astronomiya:{pap:'astronomiya/',sinf:[11],js:['fizika','astro']}};
const fan=n=>String(n).includes('/')?String(n).split('/')[0]:'kimyo',son=n=>+String(n).split('/').pop(),yuq=n=>'../'.repeat(String(n).split('/').length);
const FT={uz:{nom:'Fizika laboratoriyasi',title:(l,n)=>`${l.tema} — ${n}-sinf fizika tajribasi`,ogt:(l,n)=>`${l.title} — ${n}-sinf fizika tajribasi`,desc:(l,n)=>`${l.tema}. ${l.text} ${n}-sinf fizika, bepul virtual laboratoriya.`,tag:(l,n)=>`${l.tema}. Fizika, ${n}-sinf, ${l.mv}`,
 stitle:n=>`${n}-sinf fizika tajribalari: virtual laboratoriya`,sdesc:(n,k)=>`${n}-sinf fizika darsligi bo‘yicha ${k} ta bepul virtual tajriba. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`,sh1:n=>`${n}-sinf fizika tajribalari`,barcha:'Fizika, barcha sinflar'}};
const AT={uz:{nom:'Astronomiya laboratoriyasi',title:(l,n)=>`${l.tema} — ${n}-sinf astronomiya`,ogt:(l,n)=>`${l.title} — ${n}-sinf astronomiya`,desc:(l,n)=>`${l.tema}. ${l.text} ${n}-sinf astronomiya, bepul virtual laboratoriya.`,tag:(l,n)=>`${l.tema}. Astronomiya, ${n}-sinf, ${l.mv}`,
 stitle:n=>`${n}-sinf astronomiya: virtual kuzatishlar va tajribalar`,sdesc:(n,k)=>`${n}-sinf astronomiya darsligi bo‘yicha ${k} ta bepul virtual tajriba. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`,sh1:n=>`${n}-sinf astronomiya`,barcha:'Astronomiya'}};
FT.ru={nom:'Лаборатория физики',title:(l,n)=>`${l.tema} — опыт по физике, ${n} класс`,ogt:(l,n)=>`${l.title} — опыт по физике, ${n} класс`,desc:(l,n)=>`${l.tema}. ${l.text} Физика, ${n} класс, бесплатная виртуальная лаборатория.`,tag:(l,n)=>`${l.tema}. Физика, ${n}\u00a0класс, ${l.mv}`,
 stitle:n=>`Опыты по физике, ${n} класс: виртуальная лаборатория`,sdesc:(n,k)=>`${T.ru.soni(k)} по школьному учебнику физики, ${n} класс. Бесплатно, на телефоне или компьютере, без регистрации.`,sh1:n=>`Опыты по физике, ${n} класс`,barcha:'Физика, все классы'};
AT.ru={nom:'Лаборатория астрономии',title:(l,n)=>`${l.tema} — астрономия, ${n} класс`,ogt:(l,n)=>`${l.title} — астрономия, ${n} класс`,desc:(l,n)=>`${l.tema}. ${l.text} Астрономия, ${n} класс, бесплатная виртуальная лаборатория.`,tag:(l,n)=>`${l.tema}. Астрономия, ${n}\u00a0класс, ${l.mv}`,
 stitle:n=>`Астрономия, ${n} класс: виртуальные наблюдения и опыты`,sdesc:(n,k)=>`${T.ru.soni(k)} по школьному учебнику астрономии, ${n} класс. Бесплатно, на телефоне или компьютере, без регистрации.`,sh1:n=>`Астрономия, ${n} класс`,barcha:'Астрономия'};
for(const t in FT)FT[t]={...T[t],...FT[t]};for(const t in AT)AT[t]={...T[t],...AT[t]};
const MT={kimyo:T,fizika:FT,astronomiya:AT},tx=(t,n)=>MT[fan(n)][t],js=n=>FAN[fan(n)].js||[],yol=n=>fan(n)=='kimyo'?'':FAN[fan(n)].pap;
/* ссылки между языками: u — адрес без языка, k — классы, где есть обе версии */
const ikki=u=>!u||Object.keys(FAN).some(f=>u==FAN[f].pap&&RUS.some(n=>fan(n)==f))||RUS.some(n=>u.startsWith(n+'/'));
const hrefl=u=>ikki(u)?`<link rel="alternate" hreflang="uz" href="${SAYT+u}">\n<link rel="alternate" hreflang="ru" href="${SAYT}ru/${u}">\n<link rel="alternate" hreflang="x-default" href="${SAYT+u}">\n`:'';
const tilq=(t,up,u)=>ikki(u)?(t=='uz'?`<a class="til" href="${up}ru/${u}" hreflang="ru" lang="ru">Русский</a>`:`<a class="til" href="${up}${u}" hreflang="uz" lang="uz">O‘zbekcha</a>`):'';
const ust=(a,b)=>b?`<div class="ust">${a}${b}</div>`:a;
const RUS=Object.keys(RO).filter(n=>TEMA[n]);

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
<meta property="og:site_name" content="${o.nom||T[o.t].nom}">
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
const LUG={0:LUG0,7:{...LUG0,...L7},8:LUG0,9:{...LUG0,...L9},10:{...LUG0,...L10},11:{...LUG0,...L11}};
const lugat=f=>{const m=f.match(/^(fizika|astronomiya)\/(\d+)/);if(!m&&!/fizika|astro/.test(f))return LUG[parseInt(f)||0];return{...LUG0,...RF.fizika?.default,...(m?RF[m[1]+'-'+m[2]]?.default:{})}};
{const yoq=[],tj=(f)=>{const q=[];const x=tarjima(rd(f),lugat(f),KOD[f],q,+/fizika|astro/.test(f));q.forEach(t=>yoq.push(f+': '+t));wr('ru/'+f,x)};
 ['assets/core.js','assets/sim.js',...new Set(RUS.flatMap(n=>js(n).map(j=>`assets/${j}.js`))),...RUS.flatMap(n=>[n+'/sinf.js',...RO[n].map(q=>`${n}/labs/${q[0]}.js`)])].forEach(tj);
 if(yoq.length)console.log(`Нет перевода (${yoq.length}), добавьте в tools/ru/lugat.mjs:\n`+[...new Set(yoq)].join('\n'))}

/* --- Опыты читаются теми же скриптами, что и в браузере --- */
const oqi=(t,n)=>{const P=T[t].p,x=vm.createContext({console,performance,addEventListener(){},document:{},localStorage:{getItem:()=>null},location:{hash:'',protocol:''}});
 vm.runInContext([rd(P+'assets/core.js'),rd(P+'assets/sim.js'),...js(n).map(j=>rd(P+`assets/${j}.js`)),"let CLS;const SINF=c=>{CLS=c};",rd(P+n+'/sinf.js'),...RO[n].map(q=>rd(`${P+n}/labs/${q[0]}.js`)),'globalThis.O={LABS,CLS}'].join('\n;'),x);
 const {LABS,CLS}=x.O,fayl=fs.readdirSync(R+n+'/labs').filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)),yoq=fayl.filter(f=>!RO[n].some(q=>q[0]==f));
 if(yoq.length)throw Error(`${n}-sinf: tools/tajribalar.mjs da yo‘q: ${yoq}`);
 LABS.forEach(l=>{const q=RO[n].find(q=>q[0]==l.id);if(!q)throw Error(`${n}/${l.id}: id fayl nomiga teng emas`);
  l.mv=tx(t,n).mv(l.mavzu,CLS.par);l.tema=t=='ru'?TEMA[n][l.id]:q[1];l.url=`${n}/${l.id}/`;l.rasm=P+l.url+'rasm.png';
  /* из результата берём только вывод и пояснения: таблицы зависят от хода опыта */
  let r='';try{r=l.result(l.init?.()??{})}catch(e){}
  l.izoh=[...r.matchAll(/<p class="big">[\s\S]*?<\/p>|<div class="note">[\s\S]*?<\/div>/g)].map(m=>m[0]).filter(h=>!/undefined|Infinity|NaN(?![OH])|>A — /.test(h)).join('')});
 return{n,bob:CLS.bob,L:LABS.sort((a,b)=>a.bob-b.bob||a.mavzu.localeCompare(b.mavzu,undefined,{numeric:true}))}};
const D={uz:{},ru:{}};for(const n of Object.keys(RO))D.uz[n]=oqi('uz',n);for(const n of RUS)D.ru[n]=oqi('ru',n);
const N=Object.keys(D.uz),JAMI=N.reduce((a,n)=>a+D.uz[n].L.length,0);
const karta=(l,up,n,h='h3')=>`<a href="${up}${l.url}" data-id="${n}/${l.id}"><svg viewBox="0 0 300 150" aria-hidden="true">${l.icon}</svg><span><${h}>${l.title}</${h}><small>${String(n).includes('/')?l.mv[0].toUpperCase()+l.mv.slice(1):l.mv}. ${l.text}</small></span></a>`;

for(const t of ['uz','ru']){const S=D[t],P=T[t].p,U1=t=='ru'?'../':'',KL=Object.keys(S); /* U1 — подъём из папки ru к корню сайта */
/* --- Страница опыта --- */
for(const n of KL)S[n].L.forEach((l,i,L)=>{
 const X=tx(t,n),m=son(n),Y=yuq(n),key=[1,2,3].map(k=>L[(i+k)%L.length]),desc=X.desc(l,m);
 const jih=l.eq?`<div class="card"><h2>${X.jih}</h2><p class="mute" style="margin:0">${l.goal}</p><div class="eq">${l.eq.map(([a,b,c])=>`<div>${c}<span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>${l.warn?`<div class="note"><b>${X.ehtiyot}</b> ${l.warn}</div>`:''}<button class="pri" data-go="1">${X.bosh}</button></div>`:`<div class="card"><p>${l.text}</p></div>`;
 wr(P+l.url+'index.html',bosh({t,title:X.title(l,m),og:X.ogt(l,m),desc,url:l.url,img:l.rasm,up:U1+Y+'../',nom:X.nom,ld:[
  {'@context':'https://schema.org','@type':'LearningResource',name:l.title,alternateName:l.tema,description:l.text,url:SAYT+P+l.url,...(bor(l.rasm)?{image:SAYT+l.rasm}:{}),inLanguage:t,learningResourceType:X.tur,educationalLevel:X.sinf(m),about:l.tema,isAccessibleForFree:true,isPartOf:{'@type':'WebSite',name:X.nom,url:SAYT+P}},
  non([X.nom,P+yol(n)],[X.sinf(m),P+n+'/'],[l.title,P+l.url])]})+`</head>
<body data-id="${n}/${l.id}">
<header><div class="wrap">${ust(`<a href="../">← ${X.orqa(m)}</a>`,tilq(t,U1+Y+"../",l.url))}<h1>${l.title}</h1><p>${X.tag(l,m)}</p><div class="steps" id="steps">${X.qadam.map((s,j)=>`<span class="${j?'':'on'}">${j+1}. ${s}</span>`).join('')}</div></div></header>
<main><div class="wrap" id="app">${jih}</div>
<div class="wrap more">
${l.izoh?`<details><summary>${X.natija}</summary>${l.izoh}</details>`:''}
${l.qs?`<details><summary>${X.savol}</summary>${l.qs.map(q=>`<h3>${q[0]}</h3><p>${q[1][q[2]]}. ${q[3]}</p>`).join('')}</details>`:''}
<h2>${X.keyin}</h2><div class="labs">${key.map(k=>karta(k,Y+'../',n)).join('')}</div>
</div></main>
<script src="${Y}../assets/core.js"></script>
<script src="${Y}../assets/sim.js"></script>
${js(n).map(j=>`<script src="${Y}../assets/${j}.js"></script>\n`).join('')}<script src="../labs/${l.id}.js"></script>
</body>
</html>
`)});

/* --- Страница класса --- */
for(const n of KL){const {L,bob}=S[n],X=tx(t,n),m=son(n),Y=yuq(n),QL=KL.filter(q=>fan(q)==fan(n));
 wr(P+n+'/index.html',bosh({t,title:X.stitle(m),desc:X.sdesc(m,L.length),url:n+'/',img:P+`assets/og/${String(n).replace('/','-')}.png`,up:U1+Y,nom:X.nom,ld:[
  {'@context':'https://schema.org','@type':'ItemList',name:X.sh1(m),numberOfItems:L.length,itemListElement:L.map((l,i)=>({'@type':'ListItem',position:i+1,name:l.title,url:SAYT+P+l.url}))},non([X.nom,P+yol(n)],[X.sinf(m),P+n+'/'])]})+`</head>
<body>
<header><div class="wrap">${ust(`<a href="../">← ${X.barcha}</a>`,tilq(t,U1+Y,n+'/'))}<h1>${X.sh1(m)}</h1><p>${X.sp(L.length)}</p></div></header>
<main><div class="wrap">${Object.keys(bob).map(b=>{const q=L.filter(l=>l.bob==b);return q.length?`<h2>${+b?X.bob(b,bob[b]):bob[b]}</h2><div class="labs">${q.map(l=>karta(l,Y,n)).join('\n')}</div>`:''}).join('\n')}
${QL.length>1?`<nav class="sinflar" aria-label="${X.boshqa}"><h2>${X.boshqa}</h2><div class="row">${QL.filter(q=>q!=n).map(q=>`<a class="btn" href="../${son(q)}/">${X.sinf(son(q))}</a>`).join('')}</div></nav>`:''}</div></main>
<script src="${Y}assets/core.js"></script>
</body>
</html>
`)}
}

/* --- Главная и страницы предметов --- */
const RANG={6:'#ff8fc0',7:'#a6e02b',8:'#ffb11f',9:'#ff5b57',10:'#3d8bff',11:'#a86bf5'},CH='#17488c',INK='#12283f';
const BT={
uz:{nom:'Maktab laboratoriyasi',title:'Virtual laboratoriya: kimyo, fizika va astronomiya tajribalari',desc:(a,b,c)=>`Maktab darsliklari bo‘yicha bepul virtual tajribalar: kimyo ${a} ta, fizika ${b} ta, astronomiya ${c} ta. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`,
 p:'Darslikdagi tajribalarni telefon yoki kompyuterda o‘zingiz bajaring. Fanni va sinfingizni tanlang.',kimyo:'Kimyo',fizika:'Fizika',astronomiya:'Astronomiya',shu:'Shulardan boshlab ko‘ring',oyoq:'Bepul, ro‘yxatdan o‘tish shart emas. Virtual tajriba haqiqiy laboratoriya ishining o‘rnini bosmaydi, unga tayyorlaydi.',barcha:'Barcha fanlar',kut:'Tayyorlanmoqda',sinflar:'Sinflar',
 fan:{kimyo:{h1:'Kimyo laboratoriyasi',p:'Darslikdagi tajribalarni telefon yoki kompyuterda bajaring. Sinfingiz yozilgan kolbani tanlang.',title:T.uz.htitle,desc:T.uz.hdesc},
  fizika:{h1:'Fizika laboratoriyasi',p:'O‘lchang, torting, yoriting, zanjir tuzing. Sinfingiz yozilgan toshni tanlang.',title:'Fizika laboratoriyasi: maktab uchun virtual tajribalar',desc:k=>`Fizika darsliklari bo‘yicha ${k} ta bepul virtual tajriba, o‘zbek tilida. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`},
  astronomiya:{h1:'Astronomiya laboratoriyasi',p:'Oy fazalaridan Koinot kengayishigacha: osmonni o‘zingiz aylantiring, planetaga uching, yulduzgacha masofani o‘lchang.',title:'Astronomiya: maktab uchun virtual tajribalar',desc:k=>`Astronomiya darsligi bo‘yicha ${k} ta bepul virtual tajriba, o‘zbek tilida. Telefon yoki kompyuterda, ro‘yxatdan o‘tmasdan bajaring.`}}},
ru:{nom:'Школьная лаборатория',title:'Виртуальная лаборатория: опыты по химии, физике и астрономии',desc:(a,b,c)=>`Бесплатные виртуальные опыты по школьным учебникам Узбекистана: ${a} по химии, ${b} по физике, ${c} по астрономии. На телефоне или компьютере, без регистрации.`,
 p:'Выполняйте опыты из учебника сами, на телефоне или компьютере. Выберите предмет и класс.',kimyo:'Химия',fizika:'Физика',astronomiya:'Астрономия',shu:'Начните с этих',oyoq:'Бесплатно и без регистрации. Виртуальный опыт не заменяет настоящую лабораторную работу, а готовит к ней.',barcha:'Все предметы',kut:'Готовится',sinflar:'Классы',
 fan:{kimyo:{h1:'Лаборатория химии',p:'Выполняйте опыты из учебника на телефоне или компьютере. Выберите колбу со своим классом.',title:T.ru.htitle,desc:T.ru.hdesc},
  fizika:{h1:'Лаборатория физики',p:'Измеряйте, взвешивайте, освещайте, собирайте цепи. Выберите гирю со своим классом.',title:'Лаборатория физики: виртуальные опыты для школьников',desc:k=>`Виртуальные опыты по физике по школьным учебникам Узбекистана, на русском языке. Бесплатно, на телефоне или компьютере, без регистрации.`},
  astronomiya:{h1:'Лаборатория астрономии',p:'От фаз Луны до расширения Вселенной: вращайте небо, летайте на планеты, измеряйте расстояния до звёзд.',title:'Астрономия: виртуальные опыты для школьников',desc:k=>`${T.ru.soni(k)} по школьному учебнику астрономии, на русском языке. Бесплатно, на телефоне или компьютере, без регистрации.`}}}};
const FN=f=>N.filter(n=>fan(n)==f),SONI=f=>FN(f).reduce((a,n)=>a+D.uz[n].L.length,0);
/* колба с номером класса */
const KOLBA=(n,on=1)=>{const K='M-15 -122V-84L-50 -14Q-56 0 -42 0H42Q56 0 50 -14L15 -84V-122';return `<svg viewBox="-60 -132 120 134" aria-hidden="true"><g class="kolba"><clipPath id="k${n}"><path d="${K}Z"/></clipPath><path d="${K}Z" fill="#fff" fill-opacity=".72"/><g clip-path="url(#k${n})"><rect x="-60" y="-74" width="120" height="80" fill="${RANG[n]}"/><rect x="-60" y="-74" width="120" height="4" fill="#fff" opacity=".45"/>${[[-20,0,4],[8,.7,6],[24,1.4,4],[-6,1.9,5]].map(p=>`<circle class="puf" cx="${p[0]}" cy="-14" r="${p[2]}" fill="#fff" fill-opacity=".7" style="animation-delay:${p[1]}s"/>`).join('')}</g><path d="${K}" fill="none" stroke="${CH}" stroke-width="4" stroke-linejoin="round"/><path d="M-20 -122H20" stroke="${CH}" stroke-width="7" stroke-linecap="round"/><text y="-20" font-size="${n>9?36:44}" font-weight="900" text-anchor="middle" fill="${INK}">${n}</text></g></svg>`};
/* гиря с номером класса */
const TOSH=(n,on=1)=>`<svg viewBox="-60 -132 120 134" aria-hidden="true"><g class="kolba"${on?'':' opacity=".45"'}><path d="M-12 -82V-94H12V-82" fill="${on?RANG[n]:'#c9d6de'}" stroke="${CH}" stroke-width="4"/><rect x="-22" y="-112" width="44" height="20" rx="10" fill="${on?RANG[n]:'#c9d6de'}" stroke="${CH}" stroke-width="4"/><path d="M-32 -82H32Q46 -82 46 -68V-8Q46 0 38 0H-38Q-46 0 -46 -8V-68Q-46 -82 -32 -82Z" fill="${on?RANG[n]:'#c9d6de'}" stroke="${CH}" stroke-width="4"/><path d="M-34 -64V-16" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/><text y="-24" font-size="${n>9?42:48}" font-weight="900" text-anchor="middle" fill="${INK}">${n}</text></g></svg>`;
/* планета с кольцом и номером класса */
const PLAN=(n,on=1)=>`<svg viewBox="-80 -132 160 134" aria-hidden="true"><g class="kolba"><path d="M-70 -50A74 20 -14 0 1 66 -82" fill="none" stroke="${CH}" stroke-width="12"/><path d="M-70 -50A74 20 -14 0 1 66 -82" fill="none" stroke="#ffd23c" stroke-width="5"/><circle cy="-62" r="46" fill="${on?RANG[n]:'#c9d6de'}" stroke="${CH}" stroke-width="4"/><path d="M-30 -86Q-22 -98 -8 -101" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/><path d="M-70 -50A74 20 -14 0 0 66 -82" fill="none" stroke="${CH}" stroke-width="12"/><path d="M-70 -50A74 20 -14 0 0 66 -82" fill="none" stroke="#ffd23c" stroke-width="5"/><text y="-64" font-size="38" font-weight="900" text-anchor="middle" fill="${INK}" stroke="#fff" stroke-width="5" paint-order="stroke">${n}</text></g></svg>`;
/* сцены на главной */
const SAHNA={
kimyo:()=>{const K='M-15 -122V-84L-50 -14Q-56 0 -42 0H42Q56 0 50 -14L15 -84V-122',puf=(x,y,r,d)=>`<circle class="puf" cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".75" style="animation-delay:${d}s"/>`,pr=(x,c)=>`<g transform="translate(${x} 176)"><path d="M-13 -96V-13A13 13 0 0 0 13 -13V-96Z" fill="#fff" fill-opacity=".7"/><path d="M-13 -52V-13A13 13 0 0 0 13 -13V-52Z" fill="${c}"/>${puf(0,-16,3.5,x%3*.7)}<path d="M-13 -96V-13A13 13 0 0 0 13 -13V-96" fill="none" stroke="${CH}" stroke-width="4"/><path d="M-18 -96H18" stroke="${CH}" stroke-width="6" stroke-linecap="round"/></g>`;
 return `<g transform="translate(108 200) scale(1.42)"><clipPath id="kb"><path d="${K}Z"/></clipPath><path d="${K}Z" fill="#fff" fill-opacity=".75"/><g clip-path="url(#kb)"><rect x="-60" y="-70" width="120" height="80" fill="#a6e02b"/><rect x="-60" y="-70" width="120" height="4" fill="#fff" opacity=".5"/>${puf(-22,-12,4,0)+puf(6,-12,7,.7)+puf(24,-12,4,1.4)+puf(-6,-12,5,2)}</g><path d="${K}" fill="none" stroke="${CH}" stroke-width="3.6" stroke-linejoin="round"/><path d="M-20 -122H20" stroke="${CH}" stroke-width="6" stroke-linecap="round"/></g>${pr(222,'#ff5b57')+pr(268,'#ffb11f')+pr(314,'#a86bf5')}<path d="M196 106H340M202 106V200M334 106V200" stroke="${CH}" stroke-width="6" stroke-linecap="round" fill="none"/>`},
/* телескоп, планета с кольцом, месяц */
astronomiya:()=>{const yu=(x,y,r)=>`<path d="M${x} ${y-r}L${x+r*.28} ${y-r*.28}L${x+r} ${y}L${x+r*.28} ${y+r*.28}L${x} ${y+r}L${x-r*.28} ${y+r*.28}L${x-r} ${y}L${x-r*.28} ${y-r*.28}Z" fill="#fff" stroke="${CH}" stroke-width="3" stroke-linejoin="round"/>`;
 return `<g transform="translate(258 78)"><path d="M-86 24A90 24 -16 0 1 84 -24" fill="none" stroke="${CH}" stroke-width="15"/><path d="M-86 24A90 24 -16 0 1 84 -24" fill="none" stroke="#ff8a5a" stroke-width="7"/><circle r="50" fill="#ffd23c" stroke="${CH}" stroke-width="4"/><path d="M-44 -18Q0 -4 46 -20M-48 12Q0 26 47 10" stroke="#ffb11f" stroke-width="8" fill="none"/><path d="M-32 -26Q-24 -38 -8 -40" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M-86 24A90 24 -16 0 0 84 -24" fill="none" stroke="${CH}" stroke-width="15"/><path d="M-86 24A90 24 -16 0 0 84 -24" fill="none" stroke="#ff8a5a" stroke-width="7"/></g><path d="M366 128A24 24 0 1 0 386 168A30 30 0 0 1 366 128Z" fill="#fff6b8" stroke="${CH}" stroke-width="4" stroke-linejoin="round"/>${yu(40,46,15)+yu(168,34,11)+yu(330,40,10)+yu(24,120,9)}<path d="M96 132L62 200M100 132V200M104 132L142 200" stroke="${CH}" stroke-width="7" stroke-linecap="round"/><g transform="translate(100 126) rotate(-28)"><rect x="-62" y="-17" width="112" height="34" rx="6" fill="#3d8bff" stroke="${CH}" stroke-width="4"/><rect x="48" y="-22" width="16" height="44" rx="4" fill="#ff5b57" stroke="${CH}" stroke-width="4"/><rect x="-82" y="-9" width="22" height="18" rx="3" fill="#c9d6de" stroke="${CH}" stroke-width="4"/><path d="M-46 -7H30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>`},
/* маятник Ньютона и лампочка */
fizika:()=>{const x=i=>96+i*30,sh=(i,k='')=>`<g ${k?`class="${k}"`:''}><path d="M${x(i)} 34V148" stroke="${CH}" stroke-width="2.5"/><circle cx="${x(i)}" cy="160" r="14.500" fill="${['#ff5b57','#ffb11f','#a6e02b','#3d8bff','#a86bf5'][i]}" stroke="${CH}" stroke-width="4"/><path d="M${x(i)-7} 155Q${x(i)-4} 150 ${x(i)+1} 150" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
 return `<path d="M48 200V34H264V200" fill="none" stroke="${CH}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>${[1,2,3].map(i=>sh(i)).join('')+sh(0,'nyu chap')+sh(4,'nyu ong')}<g transform="translate(326 200)"><g class="nur" stroke="#ff8a00" stroke-width="5" stroke-linecap="round"><path d="M0 -142V-154M-36 -127L-45 -136M36 -127L45 -136M-50 -92H-62M50 -92H62"/></g><circle cy="-92" r="34" fill="#fff6b8" stroke="${CH}" stroke-width="4"/><path d="M-10 -62L-12 -88L-4 -80L0 -92L4 -80L12 -88L10 -62" fill="none" stroke="#ff8a00" stroke-width="3.500" stroke-linejoin="round"/><path d="M-14 -60H14V-40H-14Z" fill="#c9d6de" stroke="${CH}" stroke-width="4"/><path d="M-30 0V-14Q-30 -40 0 -40Q30 -40 30 -14V0Z" fill="#ff5b57" stroke="${CH}" stroke-width="4"/></g>`}};
const sinfUrl=(t,n)=>(t=='ru'&&!D.ru[n]?'../':'')+n+'/';
for(const t of ['uz','ru']){const X=T[t],B=BT[t],P=X.p,U1=t=='ru'?'../':'',faqat=(n)=>t=='ru'&&!D.ru[n];
 const topl=q=>q.filter(q=>D[t][q[0]]).map(([n,i])=>[n,D[t][n].L.find(l=>l.id==i)]).filter(q=>q[1]);
 /* главная: предмет и сразу класс */
 wr(P+'index.html',bosh({t,title:B.title,desc:B.desc(SONI('kimyo'),SONI('fizika'),SONI('astronomiya')),url:'',img:P+'assets/og/lab.png',up:U1,nom:B.nom,ld:[{'@context':'https://schema.org','@type':'WebSite',name:B.nom,url:SAYT+P,inLanguage:t}]})+`</head>
<body>
<header class="tepa"><div class="wrap">${ust(`<h1>${B.nom}</h1>`,tilq(t,U1,''))}<p>${B.p}</p></div></header>
<main class="uy"><div class="fanlar">${Object.keys(FAN).filter(f=>FN(f).length).map(f=>{const uzb=t=='ru'&&!FN(f).some(n=>D.ru[n]);return `<section class="fan ${f}"><a class="rasm" href="${uzb?'../':''}${FAN[f].pap}"><svg viewBox="0 0 400 204" aria-hidden="true">${SAHNA[f]()}</svg><h2>${B[f]}</h2></a><div class="stol"><p>${X.soni(SONI(f))}${uzb?', пока на узбекском':''}</p><nav class="raqam" aria-label="${B[f]}: ${B.sinflar.toLowerCase()}">${FN(f).map(n=>`<a href="${sinfUrl(t,n)}" style="background:${RANG[son(n)]}">${son(n)}<small>${t!='ru'?'sinf':!uzb&&faqat(n)?'узб.':'класс'}</small></a>`).join('')}</nav></div></section>`}).join('\n')}</div>
<div class="wrap ish"><h2>${B.shu}</h2><div class="labs">${topl(t=='uz'?[['7','neytrallanish'],['fizika/6','arximed'],['10','kumush'],['fizika/6','elektr-zanjiri'],['11','ota'],['astronomiya/11','oy-fazalari']]:[['7','neytrallanish'],['fizika/6','arximed'],['10','kumush'],['fizika/6','elektr-zanjiri'],['8','atom'],['astronomiya/11','oy-fazalari']]).map(([n,l])=>karta(l,'',n)).join('\n')}</div></div></main>
<footer><div class="wrap">${B.oyoq}</div></footer>
<script src="${t=='ru'?'':''}assets/core.js"></script>
</body>
</html>
`);
 /* страница предмета */
 for(const f in B.fan){if(!FN(f).some(n=>D[t][n]))continue;const Q=B.fan[f],nom=(MT[f][t]||X).nom;
  wr(P+FAN[f].pap+'index.html',bosh({t,title:Q.title,desc:Q.desc(SONI(f)),url:FAN[f].pap,img:P+(f=='kimyo'?'assets/og/bosh.png':`assets/og/${f}.png`),up:U1+'../',nom,ld:[{'@context':'https://schema.org','@type':'CollectionPage',name:Q.h1,url:SAYT+P+FAN[f].pap,inLanguage:t},non([B.nom,P],[Q.h1,P+FAN[f].pap])]})+`</head>
<body>
<div class="hero ${f}"><div class="wrap">${ust(`<a href="../">← ${B.barcha}</a>`,tilq(t,U1+'../',FAN[f].pap))}
<h1>${Q.h1}</h1>
<p>${Q.p}</p>
<nav class="polka" aria-label="${B.sinflar}">${FAN[f].sinf.map(m=>{const n=f=='kimyo'?''+m:f+'/'+m,on=D.uz[n],S=({kimyo:KOLBA,fizika:TOSH,astronomiya:PLAN})[f](m,!!on);return on?`<a href="../${sinfUrl(t,n)}" data-sinf="${n}">${S}<span><b>${X.sinf(m)}</b>${X.soni(on.L.length)}${faqat(n)?', пока на узбекском':''}<i></i></span></a>`:`<div class="kut">${S}<span><b>${X.sinf(m)}</b>${B.kut}</span></div>`}).join('\n')}</nav>
</div></div>
<main class="ish"><div class="wrap">
<h2>${B.shu}</h2>
<div class="labs">${topl(f=='astronomiya'?[['astronomiya/11','oy-fazalari'],['astronomiya/11','planetada-vazn'],['astronomiya/11','oyga-qonish']]:f=='fizika'?[['fizika/6','arximed'],['fizika/6','elektr-zanjiri'],['fizika/6','prizma']]:t=='uz'?[['7','neytrallanish'],['10','kumush'],['11','ota']]:[['8','atom'],['8','ishqoriy'],['8','suyultirish']]).map(([n,l])=>karta(l,'../',n)).join('\n')}</div></div></main>
<footer><div class="wrap">${B.oyoq}</div></footer>
<script src="../assets/core.js"></script>
</body>
</html>
`)}}

/* --- sitemap и 404 --- */
const U=['uz','ru'].flatMap(t=>['',...Object.keys(BT[t].fan).filter(f=>FN(f).some(n=>D[t][n])).map(f=>FAN[f].pap),...Object.keys(D[t]).map(n=>n+'/'),...Object.keys(D[t]).flatMap(n=>D[t][n].L.map(l=>l.url))].map(u=>T[t].p+u));
wr('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${U.map(u=>`<url><loc>${SAYT+u}</loc></url>`).join('\n')}\n</urlset>\n`);
wr('404.html',`<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sahifa topilmadi</title><meta name="robots" content="noindex"><link rel="stylesheet" href="${SAYT}assets/style.css"></head>
<body><header><div class="wrap"><h1>Sahifa topilmadi</h1><p>Havola eskirgan yoki noto‘g‘ri yozilgan.</p></div></header>
<main><div class="wrap"><h2>Sinfingizni tanlang</h2><div class="row">${N.map(n=>`<a class="btn" href="${SAYT+n}/">${son(n)}-sinf ${fan(n)}</a>`).join('')}<a class="btn" href="${SAYT}">Bosh sahifa</a></div></div></main></body></html>
`);
export {D,T,FT,AT,BT,N,FN,SONI,fan,son,SAHNA,SAYT,JAMI};
console.log(`Tayyor: ${JAMI} ta tajriba, ${U.length} ta sahifa. Rasmsiz: ${['uz','ru'].flatMap(t=>Object.values(D[t]).flatMap(q=>q.L)).filter(l=>!bor(l.rasm)).length}`);
