/* 21-§, 2-amaliy ish, 1-topshiriq. Natriyning to‘rtta birikmasini aniqlash */
PROBA({id:'tortta',bob:4,mavzu:'21',title:'Natriyning to‘rtta birikmasi',text:'To‘rtta rangsiz eritmada NaCl, NaOH, Na₂CO₃ va NaNO₃ bor. Qaysi biri qayerda?',
icon:G.icon([1,2,3,4].map(i=>G.tube(i*60,122,104,.6,'#d9ebf2','',38)+G.t(i*60,96,'?',26,'#1169cc')).join('')),
goal:'Hammasida Na⁺ ioni bor, farqi — anionlarda. Har bir anionni o‘z reaktivi bilan aniqlang va javobni belgilang.',
eq:[['4 ta raqamlangan probirka','Tartibi noma’lum.',Q.tube],['Fenolftalein','Ishqoriy muhitda pushti.',Q.bottle('Fenol-','ftalein','#fbeef4')],['Xlorid kislota','Karbonat ionidan CO₂ chiqaradi.',Q.bottle('HCl','','#f0f3da')],['Kumush nitrat','Xlorid ioni uchun.',Q.bottle('AgNO₃','','#f4f0fa')]],
start:'Istalgan probirkani tanlab, reaktiv tomizing.',
sm:[{k:'cl',n:'NaCl',c:'#e9f3f7',hid:1},{k:'oh',n:'NaOH',c:'#e9f3f7',hid:1},{k:'co',n:'Na₂CO₃',c:'#e9f3f7',hid:1},{k:'no',n:'NaNO₃',c:'#e9f3f7',hid:1}],
rg:[{k:'f',a:'Fenol-',b:'ftalein',c:'#fbeef4'},{k:'h',a:'HCl',c:'#f0f3da'},{k:'g',a:'AgNO₃',c:'#f4f0fa'}],
r:(m,g)=>({ohf:['#e8408f',0,0,'to‘q pushti: kuchli ishqoriy muhit.','to‘q pushti'],cof:['#f28fbd',0,0,'pushti: tuz gidrolizlanib, ishqoriy muhit bergan.','pushti'],coh:['#e9f3f7',0,'#ffffff','gaz pufakchalari ajraldi: karbonat ioni bor!','gaz'],clg:['#f4f8fa','#ffffff',0,'oq pag‘asimon cho‘kma AgCl: xlorid ioni bor.','oq'],ohg:['#d9d2c6','#6b4a2e',0,'qo‘ng‘ir cho‘kma Ag₂O.','qo‘ng‘ir'],cog:['#f4f3e4','#f0ebc4',0,'och sarg‘ish cho‘kma Ag₂CO₃.','sarg‘ish'],nog:['#e9f3f7',0,0,'o‘zgarish yo‘q.','yo‘q']})[m+g]||['#e9f3f7',0,0,'o‘zgarish yo‘q.','yo‘q'],
need:[],opts:[['cl','NaCl'],['oh','NaOH'],['co','Na₂CO₃'],['no','NaNO₃']],
big:'Uchta reaktiv to‘rtta moddani ajratishga yetadi',res:'<div class="note">Na₂CO₃ + 2HCl = 2NaCl + CO₂↑ + H₂O<br>NaCl + AgNO₃ = AgCl↓ + NaNO₃<br>2NaOH + 2AgNO₃ = Ag₂O↓ + 2NaNO₃ + H₂O</div><div class="note">Qaysi probirka hech bir reaktiv bilan o‘zgarmasa, unda NaNO₃ bor.</div>',
qs:[['Kislota ta’sirida gaz ajraldi. Bu qaysi modda?',['NaCl','Na₂CO₃','NaNO₃'],1,'Karbonat ionidan CO₂ chiqadi.'],['Fenolftalein ikkita probirkada pushti bo‘ldi. Ularni nima bilan farqlaymiz?',['HCl bilan','Suv bilan','Rangsiz qoladi'],0,'Faqat karbonat gaz ajratadi.'],['NaNO₃ qanday topildi?',['Pushti rang berdi','Gaz ajratdi','Hech bir reaktiv bilan o‘zgarmadi'],2,'Usul «istisno qilish» deyiladi.'],['AgCl cho‘kmasi qanday?',['Oq pag‘asimon','Ko‘k','Qora'],0,'Xlorid ioni uchun sifat reaksiyasi.']]
});
