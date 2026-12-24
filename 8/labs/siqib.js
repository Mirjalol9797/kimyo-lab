/* 28-§, 5-laboratoriya ishi. Galogenlarning bir-birini siqib chiqarishi */
PROBA({id:'siqib',bob:4,mavzu:'28',title:'Galogenlar «kurashi»',text:'Xlor, brom va yoddan qaysi biri boshqasini tuzidan siqib chiqaradi?',
icon:G.icon([['#edf5c4',70],['#ee9a3a',150],['#8a3d14',230]].map(a=>G.tube(a[1],122,104,.65,a[0],'',40)+G.t(a[1],90,a[1]==70?'Cl₂':a[1]==150?'Br₂':'I₂',16,a[1]==230?'#fff':'#10262c')).join('')),
goal:'Faolroq galogen sustrog‘ini tuzidan siqib chiqaradi. Eritma rangi qaysi galogen erkin holda ekanini ko‘rsatadi.',
eq:[['Tuz eritmalari','NaCl, NaBr va NaI — hammasi rangsiz.',Q.tube],['Xlorli suv','Och sarg‘ish-yashil.',Q.bottle('Cl₂','suvda','#e3f08c')],['Bromli suv','To‘q sariq.',Q.bottle('Br₂','suvda','#f0a03c')],['Yod eritmasi','Qo‘ng‘ir.',Q.bottle('I₂','','#a4521c')]],
warn:'Xlor va brom zaharli, tajriba mo‘rili shkafda o‘tkaziladi.',start:'NaBr eritmasiga xlorli suv quying.',
sm:[{k:'cl',n:'NaCl',c:'#eaf4f8'},{k:'br',n:'NaBr',c:'#eaf4f8'},{k:'i',n:'NaI',c:'#eaf4f8'}],
rg:[{k:'c',a:'Cl₂',b:'suvda',c:'#e3f08c'},{k:'b',a:'Br₂',b:'suvda',c:'#f0a03c'},{k:'y',a:'I₂',b:'eritma',c:'#a4521c'}],
r:(m,g)=>({clc:['#eef6cf',0,0,'o‘zgarish yo‘q, faqat xlorli suvning rangi.','yo‘q'],clb:['#f7cf98',0,0,'o‘zgarish yo‘q: brom xlorni siqib chiqara olmaydi.','yo‘q'],cly:['#d8a878',0,0,'o‘zgarish yo‘q: yod xlorni siqib chiqara olmaydi.','yo‘q'],brc:['#ee9a3a',0,0,'eritma to‘q sariq bo‘ldi — brom ajraldi!','brom ajraldi'],brb:['#f7cf98',0,0,'o‘zgarish yo‘q, faqat bromli suvning rangi.','yo‘q'],bry:['#d8a878',0,0,'o‘zgarish yo‘q: yod bromni siqib chiqara olmaydi.','yo‘q'],ic:['#8a3d14',0,0,'eritma qo‘ng‘ir bo‘ldi — yod ajraldi!','yod ajraldi'],ib:['#9a4a1c',0,0,'eritma qo‘ng‘ir bo‘ldi — yod ajraldi!','yod ajraldi'],iy:['#d8a878',0,0,'o‘zgarish yo‘q, faqat yodning rangi.','yo‘q']})[m+g],
need:['cl+b','cl+y','br+c','br+y','i+c','i+b'],ask:'Har bir tuzga boshqa ikki galogenni qo‘shing',
big:'Faollik: Cl₂ > Br₂ > I₂. Yuqoridagisi pastdagisini siqib chiqaradi',res:'<div class="note">2NaBr + Cl₂ = 2NaCl + Br₂<br>2NaI + Cl₂ = 2NaCl + I₂<br>2NaI + Br₂ = 2NaBr + I₂</div>',
qs:[['Xlorli suv NaI eritmasiga quyilsa, nima ajraladi?',['Yod','Natriy','Vodorod'],0,'Xlor yoddan faolroq.'],['Brom qaysi tuzdan galogenni siqib chiqaradi?',['NaCl dan','NaI dan','Hech qaysisidan'],1,'Brom yoddan faol, xlordan sust.'],['Guruhda yuqoridan pastga galogenlar faolligi…',['ortadi','o‘zgarmaydi','kamayadi'],2,'F → Cl → Br → I qatorida oksidlovchi xossa susayadi.'],['2NaBr + Cl₂ reaksiyasida xlor…',['oksidlanadi','qaytariladi','o‘zgarmaydi'],1,'Xlor bromid ionidan elektron oladi.']]
});
