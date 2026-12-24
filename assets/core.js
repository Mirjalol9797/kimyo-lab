/* Umumiy qism: laboratoriyalar ro‘yxati, bosh sahifa, qadamlar, pH ranglari.
   Yangi tajriba: sinf papkasidagi labs/ ichida fayl yarating, SIM({...}) chaqiring va shu sinfning index.html fayliga <script> qo‘shing. */
const LABS=[], LAB=l=>LABS.push(l);
/* Sinf ma’lumoti har bir sinf papkasidagi sinf.js faylida: SINF({n:7,bob:{1:'…'}}) */
let CLS={n:0,bob:{}};const SINF=c=>{CLS=c};
const STEPS=['Jihozlar','Tajriba','Natija','Xulosa'];

/* Darslikdagi pH shkalasi ranglari (5.17-rasm) */
const PH=['#b3261e','#c62f1f','#d4461f','#dc5f25','#e38428','#e9a92c','#cdc832','#9dbd1e','#93bf5c','#4c9a4a','#347a45','#2c3285','#1c1f52','#12142e','#0a0a12'];
const mixc=(a,b,t)=>'#'+[1,3,5].map(i=>{const x=parseInt(a.slice(i,i+2),16),y=parseInt(b.slice(i,i+2),16);return Math.round(x+(y-x)*t).toString(16).padStart(2,'0')}).join('');
const phCol=p=>{p=Math.max(0,Math.min(14,p));const i=Math.min(13,Math.floor(p));return mixc(PH[i],PH[i+1],p-i)};

/* Bajarilgan ishlar shu brauzerda saqlanadi */
const store={get(){try{return JSON.parse(localStorage.getItem('kimyo-lab')||'{}')}catch(e){return{}}},add(id){try{localStorage.setItem('kimyo-lab',JSON.stringify({...store.get(),[id]:1}))}catch(e){}}};
const states={};
const keep=()=>window.claude?.hot?.snapshot?.(()=>states);

function route(){
 const name=`Kimyo ${CLS.n}-sinf laboratoriyasi`,lab=LABS.find(l=>'#'+l.id===location.hash), head=document.getElementById('head'), main=document.getElementById('main');
 const root=document.createElement('div');root.className='wrap';
 document.title=lab?lab.title+' — '+name:name;
 if(lab){
  head.innerHTML=`<a href="#menu">← Barcha tajribalar</a><h1>${lab.title}</h1><p>Virtual laboratoriya · Kimyo, ${CLS.n}-sinf · ${lab.mavzu}-mavzu</p><div class="steps" id="steps"></div>`;
  main.replaceChildren(root);
  lab.mount(root,{saved:states[lab.id],save(s){states[lab.id]=s;keep()},done(){store.add(CLS.n+'/'+lab.id)},
   steps(n){document.getElementById('steps').innerHTML=STEPS.map((s,i)=>`<span class="${i==n?'on':''}">${i+1}. ${s}</span>`).join('')}});
 }else{
  const ok=store.get();
  head.innerHTML=`<a href="../index.html">← Barcha sinflar</a><h1>${name}</h1><p>Darslikdagi tajribalarni telefon yoki kompyuterda bajaring</p>`;
  root.innerHTML=Object.keys(CLS.bob).map(b=>{const L=LABS.filter(l=>l.bob==b).sort((x,y)=>x.mavzu.localeCompare(y.mavzu));
   return L.length?`<h2>${b}-bob. ${CLS.bob[b]}</h2><div class="labs">${L.map(l=>`<a href="#${l.id}"><svg viewBox="0 0 300 150" aria-hidden="true">${l.icon}</svg><span><b>${l.title}</b><small>${l.mavzu}-mavzu. ${l.text}</small>${ok[CLS.n+'/'+l.id]?'<em>✓ Bajarilgan</em>':''}</span></a>`).join('')}</div>`:''}).join('');
  main.replaceChildren(root);
 }
 scrollTo(0,0);
}
addEventListener('DOMContentLoaded',()=>{
 const go=d=>{Object.assign(states,d||{});route();addEventListener('hashchange',route)};
 window.claude?.hot?.ready?window.claude.hot.ready(go):go(window.claude?.hot?.data);
});
