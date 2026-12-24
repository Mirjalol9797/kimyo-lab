/* 14–16-§. Elektromanfiylik va kimyoviy bog‘lanish turlari */
{const A={H:['#f4f8fb',2.1,'Vodorod',26],Cl:['#7ed957',3.0,'Xlor',36],O:['#ff6b60',3.5,'Kislorod',32],N:['#5b8def',3.0,'Azot',32],Na:['#c9a6ff',.9,'Natriy',38],K:['#e39bff',.8,'Kaliy',42]},K=Object.keys(A),MT=['Na','K'];
const F={'ClCl':'Cl₂','HH':'H₂','OO':'O₂','NN':'N₂','ClH':'HCl','HO':'H₂O','HN':'NH₃','ClNa':'NaCl','ClK':'KCl','NaO':'Na₂O','KO':'K₂O','HNa':'NaH','HK':'KH','NO':'NO','ClO':'Cl₂O','ClN':'NCl₃','KN':'K₃N','NNa':'Na₃N'};
const T=(a,b)=>{const m=MT.includes(a)+MT.includes(b);return m==2?'m':m?'i':a==b?'n':Math.abs(A[a][1]-A[b][1])<.05?'n':'q'},TN={n:'Qutbsiz kovalent',q:'Qutbli kovalent',i:'Ionli',m:'Metall'};
const key=(a,b)=>[a,b].sort().join(''),fx=v=>v.toFixed(1).replace('.',',');
const draw=(a,b,p,t,cx=200,cy=130,k=1)=>{let L=a,R=b;if(A[a][1]>A[b][1]){L=b;R=a}const y=T(L,R),d=A[R][1]-A[L][1],g=120-46*p*(y=='i'?.55:1),lx=cx-g/2*k,rx=cx+g/2*k,sh=y=='i'?1:Math.min(.75,d/1.9);let h='';const ion=y=='i'&&p>.6;
 const at=(x,s,c)=>`<circle cx="${x}" cy="${cy}" r="${A[s][3]*k*1.25}" fill="${A[s][0]}" fill-opacity=".9" stroke="#17488c" stroke-width="2"/>`+G.t(x+(s==R&&y=='i'?13*k:0),cy+7*k,s+c,20*k);
 h+=at(lx,L,ion?'⁺':'')+at(rx,R,ion?(R=='O'?'²⁻':R=='N'?'³⁻':'⁻'):'');
 if(y!='m'){const m=(lx+A[L][3]*k*1.25+rx-A[R][3]*k*1.25)/2,ex=m+(rx-m)*sh*.62*p;h+=`<ellipse cx="${ex}" cy="${cy}" rx="${14*k}" ry="${19*k}" fill="#ffdb3d" opacity="${.5*p}"/><circle cx="${ex}" cy="${cy-9*k+Math.sin(t*5)*1.5}" r="${4.5*k}" fill="#1169cc"/><circle cx="${ex}" cy="${cy+9*k+Math.sin(t*5+2)*1.5}" r="${4.5*k}" fill="#1169cc"/>`;if(y=='q'&&p>.6)h+=G.t(lx,cy-A[L][3]*k*1.25-8,'δ+',15*k,'#c8281a')+G.t(rx,cy-A[R][3]*k*1.25-8,'δ−',15*k,'#1169cc')}
 return h};
SIM({id:'boglanish',bob:3,mavzu:'15',title:'Kimyoviy bog‘lanish turlari',text:'Ikki atomni yaqinlashtiring: elektron jufti kim tomonga siljiydi?',
icon:'<path d="M0 0h300v150H0z" fill="#fff3c9"/>'+draw('H','Cl',1,0,150,80,1.25),
goal:'Elektromanfiyligi katta atom umumiy elektron juftini o‘ziga ko‘proq tortadi. Farq qancha katta bo‘lsa, bog‘lanish shuncha qutbli bo‘ladi.',
eq:K.map(k=>[A[k][2],'Elektromanfiyligi '+fx(A[k][1]),G.svg('-30 -30 60 60',`<circle r="24" fill="${A[k][0]}" stroke="#17488c" stroke-width="2"/>`+G.t(0,6,k,16))]),
hint:'Pastdagi ikkita atomni birin-ketin bosing yoki yuqoriga sudrang.',
init:()=>({a:null,b:null,p:0,got:[]}),start:'Birinchi atomni tanlang.',
zones:()=>({w:[0,0,400,236]}),
things:()=>K.map((k,i)=>({k,x:36+i*66,y:270,box:[-31,-28,31,60],to:['w'],auto:'w',svg:`<circle r="21" fill="${A[k][0]}" stroke="#fff" stroke-width="2"/>`+G.t(0,6,k,15)})),
bg(s,t){let h='<rect width="400" height="340" fill="#fff8df"/><rect y="236" width="400" height="104" fill="#17488c"/>'+K.map((k,i)=>G.t(36+i*66,310,A[k][2],11,'#fff')+G.t(36+i*66,327,fx(A[k][1]),12,'#ffdb3d')).join('');
 if(s.a&&s.b){const d=Math.abs(A[s.a][1]-A[s.b][1]),y=T(s.a,s.b);h+=draw(s.a,s.b,s.p,t)+G.t(200,30,F[key(s.a,s.b)]?F[key(s.a,s.b)]:'',22)+(s.p>.9?G.t(200,206,TN[y]+' bog‘lanish',17,{n:'#0b7a45',q:'#b35900',i:'#c8281a',m:'#4d6880'}[y])+G.t(200,225,`elektromanfiylik farqi: ${fx(d)}`,12):'')}
 else if(s.a)h+=`<circle cx="140" cy="130" r="${A[s.a][3]*1.25}" fill="${A[s.a][0]}" stroke="#17488c" stroke-width="2"/>`+G.t(140,137,s.a,20)+G.t(260,135,'?',40,'#4d6880');else h+=G.t(200,130,'Ikki atomni tanlang',16,'#4d6880');return h},
drop(k,z,s,a){a.snd('drip');if(!s.a||s.b){s.a=k;s.b=null;s.p=0;return a.say(`${A[k][2]} tanlandi. Endi ikkinchi atomni tanlang.`)}s.b=k;s.p=0;a.say('Atomlar yaqinlashmoqda…')},tap(){},
tick(s,dt,a){if(s.a&&s.b&&s.p<1){s.p=Math.min(1,s.p+dt/1.6);if(s.p==1){const y=T(s.a,s.b),q=key(s.a,s.b);if(y=='m')return a.say('Ikki metall atomi kovalent molekula hosil qilmaydi: ular orasida metall bog‘lanish bo‘ladi.');if(!s.got.includes(q))s.got.push(q);a.say({n:'Elektron jufti o‘rtada: ikkala atom uni teng tortadi. Qutbsiz kovalent bog‘lanish.',q:`Elektron jufti elektromanfiyroq atomga siljidi. Qutbli kovalent bog‘lanish.`,i:'Metall elektronini to‘liq berdi: musbat va manfiy ionlar tortishadi. Ionli bog‘lanish.'}[y],'ok')}}},
ctl:s=>[{t:'Ish maydoni',b:[['cl','Tozalash',0,!s.a]]}],act(k,s,a){s.a=s.b=null;s.p=0;a.say('Birinchi atomni tanlang.')},
ty:(s,y)=>s.got.filter(q=>{const m=K.flatMap(a=>K.map(b=>[a,b])).find(x=>key(...x)==q);return T(...m)==y}),
tasks(s){const c=y=>this.ty(s,y).length;return[[c('n')>1,'2 ta qutbsiz kovalent bog‘lanish toping',c('n')+'/2 · bir xil atomlar'],[c('q')>1,'2 ta qutbli kovalent bog‘lanish toping',c('q')+'/2 · har xil metallmaslar'],[c('i')>1,'2 ta ionli bog‘lanish toping',c('i')+'/2 · metall va metallmas']]},
side(s){return s.got.length?`<h3>Topilganlar</h3><div class="chips">${['n','q','i'].flatMap(y=>this.ty(s,y).map(q=>`<span>${F[q]}: ${TN[y].toLowerCase()}</span>`)).join('')}</div>`:''},
result:()=>`<p class="big">Elektromanfiylik farqi ortgan sari bog‘lanish qutblanib boradi</p><div class="pics">${[['H','H','H₂ — qutbsiz','farq 0'],['H','Cl','HCl — qutbli','farq 0,9'],['Na','Cl','NaCl — ionli','farq 2,1']].map(x=>`<div>${G.svg('-100 -60 200 120',draw(x[0],x[1],1,0,0,6,.95))}${x[2]}<small>${x[3]}</small></div>`).join('')}</div>`,
qs:[['Cl₂ molekulasida qanday bog‘lanish bor?',['Ionli','Qutbsiz kovalent','Qutbli kovalent'],1,'Bir xil atomlar elektron juftini teng tortadi.'],['HCl da elektron jufti qaysi atomga siljigan?',['Xlorga','Vodorodga','Siljimagan'],0,'Xlorning elektromanfiyligi (3,0) vodorodnikidan (2,1) katta.'],['NaCl qanday hosil bo‘ladi?',['Elektronlar teng bo‘linadi','Atomlar yonma-yon turadi','Natriy elektronini xlorga beradi'],2,'Na⁺ va Cl⁻ ionlari bir-biriga tortiladi.'],['Qaysi modda ionli bog‘lanishli?',['O₂','KCl','NH₃'],1,'Metall va galogen birikmasi — ionli.']]
})}
