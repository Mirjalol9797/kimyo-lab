/* Umumiy qism: laboratoriyalar ro‘yxati, bosh sahifa, qadamlar, pH ranglari.
   Yangi tajriba: sinf papkasidagi labs/ ichida fayl yarating, SIM({...}) chaqiring, tools/tajribalar.mjs ga qo‘shing va node tools/yigish.mjs ni ishga tushiring. */
const LABS=[], LAB=l=>LABS.push(l);
const STEPS=['Jihozlar','Tajriba','Natija','Xulosa'];

/* Darslikdagi pH shkalasi ranglari (5.17-rasm) */
const PH=['#b3261e','#c62f1f','#d4461f','#dc5f25','#e38428','#e9a92c','#cdc832','#9dbd1e','#93bf5c','#4c9a4a','#347a45','#2c3285','#1c1f52','#12142e','#0a0a12'];
const mixc=(a,b,t)=>'#'+[1,3,5].map(i=>{const x=parseInt(a.slice(i,i+2),16),y=parseInt(b.slice(i,i+2),16);return Math.round(x+(y-x)*t).toString(16).padStart(2,'0')}).join('');
const phCol=p=>{p=Math.max(0,Math.min(14,p));const i=Math.min(13,Math.floor(p));return mixc(PH[i],PH[i+1],p-i)};

/* Bajarilgan ishlar shu brauzerda saqlanadi */
const store={get(){try{return JSON.parse(localStorage.getItem('kimyo-lab')||'{}')}catch(e){return{}}},add(id){try{localStorage.setItem('kimyo-lab',JSON.stringify({...store.get(),[id]:1}))}catch(e){}}};
/* Sahifalar tayyor HTML (tools/yigish.mjs). Bu yerda faqat tajriba ishga tushadi va bajarilganlar belgilanadi. */
addEventListener('DOMContentLoaded',()=>{
 const id=document.body.dataset.id,ok=store.get();
 /* eski havolalar: 10/#neft → 10/neft/ */
 const eski=!id&&location.hash.length>1&&[...document.querySelectorAll('[data-id]')].find(a=>a.dataset.id.endsWith('/'+location.hash.slice(1)));
 if(eski){location.replace(eski.href+(location.protocol=='file:'?'index.html':''));return}
 document.querySelectorAll('a[data-id]').forEach(a=>{if(ok[a.dataset.id])a.lastElementChild.insertAdjacentHTML('beforeend','<em>✓ Bajarilgan</em>')});
 document.querySelectorAll('a[data-sinf]').forEach(a=>{const d=Object.keys(ok).filter(k=>k.startsWith(a.dataset.sinf+'/')).length;if(d)a.querySelector('i').textContent=`, ${d} tasi bajarildi`});
 /* fayl kompyuterdan ochilganda papka havolasi ishlashi uchun */
 if(location.protocol=='file:')document.querySelectorAll('a[href$="/"]').forEach(a=>{if(!/^https?:/.test(a.getAttribute('href')))a.setAttribute('href',a.getAttribute('href')+'index.html')});
 const lab=id&&LABS[0];if(!lab)return;
 lab.mount(document.getElementById('app'),{saved:null,save(){},done(){store.add(id)},
  steps(n){document.getElementById('steps').innerHTML=STEPS.map((s,i)=>`<span class="${i==n?'on':''}">${i+1}. ${s}</span>`).join('')}});
});
