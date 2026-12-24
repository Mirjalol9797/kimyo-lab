/* 5-§. Modda miqdori: n = m/M */
{const M={s:['Oltingugurt','S',32,'#ffdf3d',1],na:['Osh tuzi','NaCl',58.5,'#ffffff',1.1],fe:['Temir','Fe',56,'#6d7780',.32],su:['Suv','H₂O',18,'#9fd8f2',1.7]},T=[['s',1],['na',1],['su',1],['fe',.5]],F=v=>String(v).replace('.',',');
SIM({id:'mol',bob:2,mavzu:'5',title:'Bir mol qancha?',text:'Tarozida turli moddalardan bir moldan tortib oling: massasi har xil, zarralar soni bir xil.',
icon:G.icon([[60,'#ffdf3d',30],[125,'#fff',34],[190,'#9fd8f2',22],[250,'#6d7780',16]].map(q=>G.pile(q[0],122,28,q[2]*1.5,q[1])+G.t(q[0],40,'1 mol',14)).join('')),
goal:'1 mol moddada 6,02 · 10²³ ta zarra bo‘ladi. 1 molning grammdagi massasi son jihatdan molekular massaga teng.',
eq:[...Object.values(M).map(q=>[q[0],`${q[1]}, M = ${F(q[2])} g/mol`,Q.spoon(q[3])]),['Elektron tarozi','0,5 g aniqlikda.',G.svg('0 0 60 44','<rect x="6" y="6" width="48" height="6" rx="3" fill="#9db1bb"/><path d="M10 14H50L56 40H4Z" fill="#33434a"/><rect x="18" y="22" width="24" height="12" fill="#d5e3cf"/>')]],
init:()=>({k:0,m:0,d:{}}),start:'Tarozi soat oynasi bilan nolga keltirilgan. Moddani tanlang.',
zones:()=>({t:[90,150,310,298]}),
things:s=>Object.keys(M).map((k,i)=>s.k==k?null:{k,x:54+i*98,y:84,box:[-40,-50,40,40],to:['t'],auto:'t',svg:`<path d="M-26 -30H26L20 18H-20Z" fill="#fff" stroke="#6f8d96" stroke-width="2"/><path d="M-24 -14H24L20 17H-20Z" fill="${M[k][3]}" stroke="#48585e" stroke-width=".8"/>${G.t(0,38,M[k][0],11)}`}),
bg(s,t){const q=s.k&&M[s.k];let h=G.shelf(6,388,103)+'<path d="M110 236H290L306 298H94Z" fill="#33434a"/><rect x="160" y="246" width="80" height="34" rx="5" fill="#d5e3cf"/>'+G.t(200,270,F(s.m.toFixed(1))+' g',18)+'<rect x="196" y="222" width="8" height="14" fill="#7d9097"/><path d="M116 216Q200 232 284 216" fill="#eef7fb" stroke="#6f8d96" stroke-width="3"/>';
 if(q&&s.m>0){const v=Math.sqrt(s.m*q[4]);h+=s.k=='su'?`<path d="M${200-v*8} 221Q${200} ${221-v*9} ${200+v*8} 221Q200 228 ${200-v*8} 221Z" fill="${q[3]}" stroke="#4c9fc4"/>`:G.pile(200,222,18+v*6,v*8,q[3],s.k=='na'?'#b9c8d0':s.k=='fe'?'#3c474d':'#d9b300')}
 return h+G.t(200,154,q?`${q[0]}, ${q[1]}: M = ${F(q[2])} g/mol`:'Modda tanlanmagan',14)+G.lab(200,'Elektron tarozi')},
drop(k,z,s,a){s.k=k;s.m=0;a.snd('click');a.say(`${M[k][0]} tanlandi. Kerakli massani o‘zingiz hisoblang va torting.`)},tap(k,s,a){a.say('Moddani tokchadan oling, keyin massasini o‘zgartiring.')},
ctl:s=>[{t:`Massa: ${F(s.m.toFixed(1))} g`,r:['m',0,70,.5,s.m]},{t:'Aniq qo‘shish',b:[['-','− 0,5 g',0,!s.k||s.m<=0],['+','+ 0,5 g',0,!s.k||s.m>=70]]},{t:'Tortib bo‘ldingizmi?',b:[['ck','Tekshirish',0,!s.k]]}],
act(k,s,a,v){if(!s.k)return a.say('Avval moddani tanlang.','bad');if(k=='m'){s.m=v;return}if(k!='ck'){s.m=Math.max(0,Math.min(70,s.m+(k=='+'?.5:-.5)));return}
 const q=M[s.k],n=s.m/q[2],g=T.find(x=>x[0]==s.k),o=Math.abs(n-g[1])<.004;if(o)s.d={...s.d,[s.k]:1};a.snd(o?'pop':'click');a.say(o?`Aniq ${F(g[1])} mol! ${F(q[2])} · ${F(g[1])} = ${F(s.m)} g. Unda ${g[1]==1?'6,02':'3,01'} · 10²³ ta zarra bor.`:`n = ${F(s.m.toFixed(1))} : ${F(q[2])} = ${F(n.toFixed(2))} mol. Kerak: ${F(g[1])} mol.`,o?'ok':'bad')},
tasks:s=>T.map(g=>[s.d[g[0]],`${M[g[0]][0]}: ${F(g[1])} mol torting`,`m = n · M`]),
result:()=>`<p class="big">Bir mol har xil massaga ega, lekin zarralar soni bir xil: 6,02 · 10²³</p><div class="bars">${T.map(g=>{const q=M[g[0]],m=q[2]*g[1];return`<div class="bar"><span>${F(g[1])} mol ${q[1]}</span><i style="width:${m/58.5*100}%;background:#1169cc">${F(m)} g</i></div>`}).join('')}</div><div class="note">n = m : M. Masalan, 28 g KOH: 28 : 56 = 0,5 mol.</div>`,
qs:[['1 mol suvning massasi qancha?',['18 g','1 g','22,4 g'],0,'M(H₂O) = 2 + 16 = 18 g/mol.'],['0,5 mol temirda nechta atom bor?',['6,02 · 10²³','3,01 · 10²³','12,04 · 10²³'],1,'0,5 · 6,02 · 10²³.'],['Modda miqdorining birligi nima?',['gramm','litr','mol'],2,'Massa grammda, miqdor molda o‘lchanadi.'],['28 g KOH necha mol?',['0,5','2','28'],0,'28 : 56 = 0,5 mol.']]
})}
