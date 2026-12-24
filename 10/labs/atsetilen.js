/* 2.14. Atsetilenning kalsiy karbiddan olinishi va xossalari */
GAZ({id:'atsetilen',bob:2,mavzu:'2.14',title:'Karbiddan atsetilen',text:'Kalsiy karbidga suv quying va ajralgan gazning xossalarini sinang.',
icon:G.icon(G.flask(80,122,.3,'#f0a6cc',1.05,G.bub(0,22,-6,-36,14,1))+'<path d="M80 34V18H200" fill="none" stroke="#6f8d96" stroke-width="6"/><path d="M200 34Q190 10 214 -4Q232 14 222 34Z" fill="#ffb01f"/>'+G.steam(212,4,8,1,'#2a2d2f',26,30)),
goal:'Kalsiy karbid suv bilan shiddatli reaksiyaga kirishib, atsetilen va kalsiy gidroksid hosil qiladi. Atsetilenda uchbog‘ bor va uglerod ulushi 92,3 %.',
eq:[['Kalsiy karbid','CaC₂, kulrang bo‘laklar.',G.svg('-24 -20 48 28','<path d="M-18 6l6 -18l14 -2l6 20z" fill="#8a8f92" stroke="#48585e" stroke-width="2"/>')],['Suv','Fenolftalein tomizilgan.',Q.bottle('Suv','+ f.f.','#e6f1f5')],['Bromli suv','To‘q sariq.',Q.bottle('Br₂','suvda','#f0932b')],['Kaliy permanganat','Binafsharang.',Q.bottle('KMnO₄','','#a3188f')]],
warn:'Atsetilen havo bilan portlovchi aralashma hosil qiladi. Tajriba juda oz miqdorda, o‘qituvchi nazoratida o‘tkaziladi.',
start:'Kolbaga kalsiy karbid soling, keyin suv quying.',top:180,t0:'Karbidga suv quyib, gaz oling',
ing:[{k:'ca',x:50,svg:'<path d="M-24 8l6 -20l14 -4l8 24zM6 8l4 -16l12 2l4 14z" fill="#8a8f92" stroke="#48585e" stroke-width="2"/>',box:[-30,-26,32,24],t:'CaC₂'},{k:'sv',x:140,svg:G.bottle(0,0,'Suv','+ f.f.','#e6f1f5'),t:''}],
chk:(k,s)=>k=='sv'&&!s.i.ca?'Avval karbid bo‘lagini soling.':0,run:'Shiddatli reaksiya! Suv pushti bo‘ldi: Ca(OH)₂ hosil bo‘lmoqda. Nayni eritmaga tushiring.',
gen:(s,t,on)=>G.flask(85,298,s.i.sv?.36:0,mixc('#e6f1f5','#f07ab4',Math.min(1,s.g*1.3)),1.35,(s.i.ca?`<path d="M-20 -1l5 -16l12 -3l7 19zM8 -1l3 -12l10 2l3 10z" fill="#8a8f92" stroke="#48585e"/>`:'')+(on?G.bub(0,28,-8,-46,18,t*1.7):''))+'<rect x="72" y="175" width="26" height="10" rx="2" fill="#b98a55"/>'+G.lab(85,s.i.sv?'CaC₂ + H₂O':'Kolba'),
rec:[['Bromli suv','#f0932b','#f3f6f6','Bromli suv rangsizlandi: uchbog‘ bromni biriktirdi.'],['KMnO₄','#a3188f','#efe6d6','Permanganat rangsizlanib, qo‘ng‘ir MnO₂ cho‘kdi: atsetilen oksidlandi.','#6b3f1e']],
fl:['#ffb01f','Atsetilen tutab yonmoqda: qora qurum — yonib ulgurmagan uglerod.',1],
xc:s=>[{t:'Alangaga kislorod',b:[['ox','Kislorod berish',s.ox,!s.f]]}],xa(k,s,a){if(k!='ox')return 0;s.ox=1;s.d.ox=1;s.o2=4;a.snd('hiss');a.say('Kislorod berilganda qurum yo‘qoldi, alanga ko‘zni qamashtiradi: 3000 °C! Metall shunday payvandlanadi.','ok');return 1},
tk(s,dt){if(!s.f){s.ox=0}},xt:s=>[[s.d.ox,'Alangaga kislorod bering']],
result:()=>`<p class="big">Atsetilen: uchbog‘i bor, havoda tutab, kislorodda 3000 °C da yonadi</p>${G.rx([['CaC₂','karbid'],['2H₂O','suv']],[['C₂H₂↑','atsetilen'],['Ca(OH)₂','ishqor, pushti']])}<div class="note">CH≡CH + 2Br₂ = CHBr₂–CHBr₂<br>3C₂H₂ + 8KMnO₄ = 3K₂C₂O₄ + 8MnO₂↓ + 2KOH + 2H₂O<br>2C₂H₂ + 5O₂ = 4CO₂ + 2H₂O + Q</div>`,
qs:[['Suv nega pushti rangga kirdi?',['Atsetilen kislota','Ca(OH)₂ hosil bo‘ldi','Suv isidi'],1,'Fenolftalein ishqorda pushti.'],['Atsetilen havoda nega tutab yonadi?',['Uglerod ulushi katta','U namli','U og‘ir'],0,'92,3 % uglerod to‘liq yonib ulgurmaydi.'],['Atsetilen qayerda ishlatiladi?',['Suv tozalashda','Non yopishda','Metallarni payvandlash va kesishda'],2,'Kislorodda harorat 3000 °C gacha yetadi.'],['Atsetilenda qanday bog‘ bor?',['Oddiy','Uchbog‘','Qo‘shbog‘'],1,'CH≡CH.']]
});
