/* 30-§, 2-amaliy ish, 3-topshiriq. Uchta noma’lum tuzni aniqlash */
PROBA({id:'nomalum',bob:5,mavzu:'30',title:'Uchta noma’lum tuz',text:'Kimyogar izquvar bo‘ling: qaysi probirkada natriy sulfid, kaliy sulfat va kalsiy xlorid bor?',
icon:G.icon([1,2,3].map(i=>G.tube(i*75,122,104,.6,'#e6f2f7','',40)+G.t(i*75,96,'?',30,'#1169cc')).join('')),
goal:'Uchala eritma rangsiz. Har bir reaktiv faqat ma’lum ionlar bilan cho‘kma beradi. Natijalarni jadvalda solishtirib, xulosa chiqaring.',
eq:[['3 ta raqamlangan probirka','CaCl₂, Na₂S va K₂SO₄ — tartibi noma’lum.',Q.tube],['Bariy xlorid','Sulfat ioni uchun.',Q.bottle('BaCl₂','','#eaf4f8')],['Qo‘rg‘oshin nitrat','Sulfid ioni uchun.',Q.bottle('Pb(NO₃)₂','','#f4f4ea')],['Kumush nitrat','Xlorid ioni uchun.',Q.bottle('AgNO₃','','#f4f0fa')]],
warn:'Qo‘rg‘oshin tuzlari zaharli. Sulfidlarga kislota quymang: zaharli vodorod sulfid ajraladi.',start:'Istalgan probirkani tanlab, reaktiv tomizing.',
sm:[{k:'ca',n:'CaCl₂',c:'#e9f3f7',hid:1},{k:'s',n:'Na₂S',c:'#e9f3f7',hid:1},{k:'so',n:'K₂SO₄',c:'#e9f3f7',hid:1}],
rg:[{k:'ba',a:'BaCl₂',c:'#eaf4f8'},{k:'pb',a:'Pb(NO₃)₂',c:'#f4f4ea'},{k:'ag',a:'AgNO₃',c:'#f4f0fa'}],
r:(m,g)=>({caba:['#e9f3f7',0,0,'o‘zgarish yo‘q.','yo‘q'],capb:['#f4f8fa','#ffffff',0,'oq cho‘kma.','oq'],caag:['#f4f8fa','#ffffff',0,'oq pag‘asimon cho‘kma.','oq pag‘a'],sba:['#e9f3f7',0,0,'o‘zgarish yo‘q.','yo‘q'],spb:['#8a8f92','#1d2226',0,'qora cho‘kma!','qora'],sag:['#8a8f92','#1d2226',0,'qora cho‘kma!','qora'],soba:['#f4f8fa','#ffffff',0,'oq cho‘kma, kislotada erimaydi.','oq'],sopb:['#f4f8fa','#ffffff',0,'oq cho‘kma.','oq'],soag:['#eef4f7',0,0,'sezilarli o‘zgarish yo‘q.','yo‘q']})[m+g],
need:[],opts:[['ca','Kalsiy xlorid'],['s','Natriy sulfid'],['so','Kaliy sulfat']],
big:'Har bir ionning o‘z «barmoq izi» bor',res:'<div class="note">Na₂S + Pb(NO₃)₂ = PbS↓ (qora) + 2NaNO₃<br>K₂SO₄ + BaCl₂ = BaSO₄↓ (oq) + 2KCl<br>CaCl₂ + 2AgNO₃ = 2AgCl↓ (oq) + Ca(NO₃)₂</div>',
qs:[['Pb(NO₃)₂ bilan qora cho‘kma tushdi. Qaysi ion bor?',['S²⁻','Cl⁻','SO₄²⁻'],0,'PbS — qora cho‘kma.'],['Kaliy sulfatni kalsiy xloriddan qaysi reaktiv aniq farqlaydi?',['Pb(NO₃)₂','BaCl₂','Suv'],1,'Bariy xlorid faqat sulfat bilan cho‘kma beradi.'],['Nega Pb(NO₃)₂ bilan CaCl₂ va K₂SO₄ ni ajratib bo‘lmaydi?',['U reaksiyaga kirishmaydi','U rangli','Ikkalasi ham oq cho‘kma beradi'],2,'Shuning uchun bitta reaktiv yetarli emas.'],['Nega sulfidga kislota quyib bo‘lmaydi?',['Zaharli H₂S ajraladi','Probirka sinadi','Eritma muzlaydi'],0,'Vodorod sulfid — palag‘da tuxum hidli zaharli gaz.']]
});
