/* Перевод исходников опытов по словарю: логика остаётся одна, меняется только текст в строках */
import * as A from './acorn.mjs';
const API=/^(bad|ok|drip|click|hiss|fizz|pop|pour|hcl|start|end|middle|none|on|sel|range|auto)$/;
/* служебные слова кода, их не переводят */
const KOD=/^(li|ni|da|opacity:\.45|kimyo-lab|DOMContentLoaded|file:|index\.html|beforeend|href|steps|bandpass|disabled|todo|side|next|scene|input|change|good|wrong|button|reset|fire|pointer\w+|#scene|a?\[[^\]]*\])$/;
const YOL=/^[MmLlHhVvQqCcAaZzTtSs\d\s.,\-]+$/;
/* в физике «=» — обычный знак в тексте, а не признак атрибута */
export const kerakF=t=>!/^#|^[a-z]{2,4}$/.test(t)&&(/[‘’]/.test(t)||/(^|[^\w="'-])[A-Za-z]?[a-z]{3,}(?![\w=(-])/.test(ichki(t).replace(/\b(sin|cos|const|mg)\b/g,''))&&!/[<>"]|\w=|px/.test(t));
export const kerak=t=>{if(/^#[0-9a-f]{3,8}$/i.test(t)||API.test(t)||KOD.test(t))return false;const u=t.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g,' ');if(/[‘’]/.test(u))return true;if(YOL.test(t)&&(/\d/.test(t)||t.length<3)||/[<>="]|px/.test(u))return false;return /[a-z]{4,}|\b(va|li|ta|da|ni|Bu|Oq|oq|Suv|suv)\b/.test(u)};
const KOD2=t=>!API.test(t)&&!KOD.test(t)&&!YOL.test(t);
export function bolak(src){const out=[],lits=[];
 const seg=(a,b)=>{let i=a,st=a,tag=0;const push=(x,y)=>{while(x<y&&/\s/.test(src[x]))x++;while(y>x&&/\s/.test(src[y-1]))y--;if(y>x)out.push([x,y])};
  while(i<b){if(src[i]=='$'&&src[i+1]=='{'){let k=i+2,n=1,q='';const S=[];while(k<b&&n){const c=src[k];if(q){if(c=='\\')k++;else if(c==q)q='';else if(q=='`'&&c=='$'&&src[k+1]=='{'){S.push([q,n]);q='';n=1;k+=2;continue}}else if(/['"`]/.test(c))q=c;else if(c=='{')n++;else if(c=='}'){n--;if(!n&&S.length)[q,n]=S.pop()}k++}i=k;continue}
   if(!tag&&src[i]=='<'&&/[a-z\/!]/i.test(src[i+1])){push(st,i);tag=1}else if(tag&&src[i]=='>'){tag=0;st=i+1}i++}
  if(!tag)push(st,b)};
 const walk=n=>{if(!n||typeof n!='object')return;if(Array.isArray(n))return n.forEach(walk);if(n.type=='Literal'&&typeof n.value=='string'||n.type=='TemplateLiteral')lits.push([n.start+1,n.end-1]);for(const k in n)if(n[k]&&typeof n[k]=='object')walk(n[k])};
 walk(A.parse(src,{ecmaVersion:2023}));lits.forEach(l=>seg(...l));return out.sort((x,y)=>x[0]-y[0]||y[1]-x[1])}
/* единицы измерения: «5 ml» → «5 мл». Нужен пробел перед единицей: «2s» — это орбиталь, а не секунды */
const B={ml:'мл',g:'г',l:'л',kg:'кг',mg:'мг',mol:'моль',mmol:'ммоль',sm:'см',mm:'мм',kPa:'кПа',MPa:'МПа',atm:'атм',min:'мин',s:'с'},BR=Object.keys(B).sort((a,b)=>b.length-a.length).join('|');
const birlik=(t,probel)=>{const K=[]; /* код внутри ${…} прячем, чтобы его не задеть */
 let m='',i=0;while(i<t.length){if(t[i]=='$'&&t[i+1]=='{'){let k=i+2,n=1;while(k<t.length&&n){if(t[k]=='{')n++;else if(t[k]=='}')n--;k++}K.push(t.slice(i,k));m+='\u0001';i=k}else m+=t[i++]}
 if(/[<>"'`;{}]/.test(m)||K.some(k=>k.includes('`')))return null;
 const r=m.replace(new RegExp(`([\\d\\u0001,]\\s)(${BR})(?:/(${BR}))?(?![\\wА-я+])`,'g'),(q,a,c,d)=>a+B[c]+(d?'/'+B[d]:'')).replace(new RegExp(`^(${BR})(?:/(${BR}))?(?![\\w+])`),(q,c,d)=>probel?B[c]+(d?'/'+B[d]:''):q);
 return r==m?null:r.replace(/\u0001/g,()=>K.shift())};
/* физика: составные единицы «J/(kg·°C)», «m/s²», «N·m» */
const FB={...B,m:'м',km:'км',dm:'дм',nm:'нм','μm':'мкм',mkm:'мкм',N:'Н',kN:'кН',mN:'мН',MN:'МН',J:'Дж',kJ:'кДж',MJ:'МДж',mJ:'мДж',nJ:'нДж',W:'Вт',kW:'кВт',MW:'МВт',mW:'мВт',V:'В',kV:'кВ',mV:'мВ',A:'А',mA:'мА',mkA:'мкА','μA':'мкА',Hz:'Гц',kHz:'кГц',MHz:'МГц',Pa:'Па','μPa':'мкПа',Om:'Ом','Ω':'Ом','kΩ':'кОм',T:'Тл',mT:'мТл',mkT:'мкТл',Wb:'Вб',H:'Гн',mH:'мГн',F:'Ф','μF':'мкФ','mkF':'мкФ',pF:'пФ',nF:'нФ',t:'т',ms:'мс','μs':'мкс',eV:'эВ',keV:'кэВ',MeV:'МэВ',soat:'ч',lx:'лк',lm:'лм',kd:'кд',dB:'дБ',nC:'нКл','μC':'мкКл',Kl:'Кл',C:'Кл',mC:'мКл',mkC:'мкКл',pC:'пКл','kW·h':'кВт·ч',mkF:'мкФ',mkN:'мкН',K:'К'};
const FR=Object.keys(FB).sort((a,b)=>b.length-a.length).join('|'),FT0=`(?:${FR})[²³⁴]?`,FS=`${FT0}(?:\\s?[·/]\\s?\\(?(?:${FT0}|°C)(?:·(?:${FT0}|°C))?\\)?)*`,FU=new RegExp(`(^|[^A-Za-zА-Яа-яΩμ‘’°])(${FR})(?![A-Za-zА-Яа-яΩ‘’])`,'g');
const fz=x=>x.replace(FU,(q,a,c)=>a+FB[c]);
const birlikF=(t,probel)=>{const K=[];let m='',i=0;while(i<t.length){if(t[i]=='$'&&t[i+1]=='{'){let k=i+2,n=1;while(k<t.length&&n){if(t[k]=='{')n++;else if(t[k]=='}')n--;k++}K.push(t.slice(i,k));m+='\u0001';i=k}else m+=t[i++]}
 if(/[<>"'`;{}]|^[MLHVQCAT][\d\u0001-]/.test(m)||K.some(k=>k.includes('`')))return null;const son='(?![\\wА-я‘’+])';
 const r=m.replace(new RegExp(`([\\d\\u0001,?]\\s)(${FS})${son}`,'g'),(q,a,c)=>a+fz(c)).replace(new RegExp(`^(${FS})${son}`),q=>probel?fz(q):q);
 return r==m&&!/1\/s\b/.test(m)?null:r.replace(/1\/s\b/g,'1/с').replace(/\u0001/g,()=>K.shift())};
/* остались ли после замены единиц узбекские слова */
const ichki=t=>{let r='',i=0;while(i<t.length){if(t[i]=='$'&&t[i+1]=='{'){let k=i+2,n=1;while(k<t.length&&n){if(t[k]=='{')n++;else if(t[k]=='}')n--;k++}r+=' ';i=k}else r+=t[i++]}return r}; /* текст без вставок ${…} */
const soz=t=>/[a-z‘’]{3,}/i.test(t.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g,' ').replace(/sin|cos|tg|ln|lg|min/g,''));
export function tarjima(src,lug,kod=[],yoq=[],fizika=0){
 for(const[a,b]of kod){if(src.search(a instanceof RegExp?a:a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))<0)throw Error('kod.mjs: не найдено '+a);src=a instanceof RegExp?src.replace(a,b):src.split(a).join(b)}
 const ID=new Set([...src.matchAll(/\bk\s*:\s*'(\w+)'/g)].map(m=>m[1])); /* k:'sim' — имя предмета; в сравнении k=='sim' его тоже не переводим */
 let r='',p=0;for(const[x,y]of bolak(src)){if(x<p)continue;const t=src.slice(x,y);if(ID.has(t)&&/[=!]=\s*['"`]$/.test(src.slice(Math.max(0,x-4),x)))continue;if(/\b(id|k)\s*:\s*['"`]$/.test(src.slice(Math.max(0,x-8),x))&&/^[\w-]+$/.test(t))continue;let q=Object.hasOwn(lug,t)?lug[t]:null;if(fizika&&q===t&&src[x-1]==' ')q=birlikF(t,true); /* ' sm' — единица, а 'sm' может быть именем */
  if(q==null){q=(fizika?birlikF:birlik)(t,src[x-1]==' ');if(fizika&&q!=null&&(soz(q)||/\$\{[\s\S]*'[^']*[a-z‘’]{3,}[^']*'/.test(t))){yoq.push(t);continue}}
  if(q==null){if((kerak(t)||fizika&&KOD2(t)&&kerakF(t))&&(!/\$\{[\s\S]*['`]/.test(t)||fizika&&/[‘’]|[a-z]{3,}/.test(ichki(t))&&!/[<>"]/.test(ichki(t))))yoq.push(t);continue}r+=src.slice(p,x)+q;p=y}
 return r+src.slice(p)}
