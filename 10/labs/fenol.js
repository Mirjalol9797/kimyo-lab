/* 3.7. Fenolning xossalari */
ZANJIR({id:'fenol',bob:3,mavzu:'3.7',title:'Fenol: spirtmi yoki kislota?',text:'Fenolni ishqorda eriting, karbonat angidrid bilan qayta ajrating va ikki sifat reaksiyasini bajaring.',
icon:G.icon([['#eef0ee','#f4f1ea',50],['#eaf4f8',0,120],['#6a2fa8',0,190],['#eef4f6','#ffffff',255]].map(a=>G.tube(a[2],122,104,.62,a[0],a[1]?G.pile(0,-4,15,22,a[1],'#8a9aa0'):'',38)).join('')),
goal:'Fenolda –OH guruhi benzol halqasiga bevosita ulangan. Shuning uchun u spirtlardan farqli ravishda ishqor bilan ta’sirlashadi, lekin karbonat kislotadan ham kuchsiz.',
eq:[['Fenol','C₆H₅OH, sovuq suvda kam eriydi, loyqa.',Q.bottle('Fenol','suvda','#eef0ee')],['Natriy gidroksid','',Q.bottle('NaOH','','#dfe4f7')],['Karbonat angidrid','Gaz holida o‘tkaziladi.',Q.bottle('CO₂','gaz','#eef2f4')],['Temir (III) xlorid','Fenolga sifat reaktivi.',Q.bottle('FeCl₃','','#f0c46a')],['Bromli suv','To‘q sariq.',Q.bottle('Br₂','suvda','#f0932b')]],
warn:'Fenol zaharli va terini kuydiradi. U teriga tegsa, darhol shifokorga murojaat qiling.',
start:'Loyqa fenolga natriy gidroksid qo‘shing.',s0:'F',
st:{F:{n:'Fenol, loyqa',c:'#e3e6e4',p:'#f4f1ea',d:'suvda kam eriydi'},N:{n:'C₆H₅ONa eritmasi',c:'#dcecf3',d:'tiniq eritma'},V:{n:'Temir fenolyat',c:'#6a2fa8',d:'binafsha'},B:{n:'2,4,6-tribromfenol',c:'#e3eef2',p:'#ffffff',d:'oq cho‘kma'}},
rg:[{k:'na',a:'NaOH',c:'#dfe4f7'},{k:'co',a:'CO₂',b:'gaz',c:'#eef2f4'},{k:'fe',a:'FeCl₃',c:'#f0c46a'},{k:'br',a:'Br₂',b:'suvda',c:'#f0932b'}],
e:{'F+na':['N','Loyqa yo‘qoldi: fenol ishqorda eridi. Demak, u kislota xossasiga ega!','C₆H₅OH + NaOH = C₆H₅ONa + H₂O'],'N+co':['F','Yana loyqalandi: hatto CO₂ ham fenolni siqib chiqardi. U juda kuchsiz kislota.','C₆H₅ONa + CO₂ + H₂O = C₆H₅OH↓ + NaHCO₃','#ffffff'],'F+fe':['V','Binafsha rang — fenol uchun sifat reaksiyasi!','6C₆H₅OH + FeCl₃ → binafsha kompleks + 3HCl'],'F+br':['B','Bromli suv rangsizlanib, oq cho‘kma tushdi. Benzol bunday qilolmaydi!','C₆H₅OH + 3Br₂ = C₆H₂Br₃OH↓ + 3HBr']},
no:{'N+fe':'Avval CO₂ o‘tkazib, fenolni qayta ajrating.','N+br':'Avval CO₂ o‘tkazib, fenolni qayta ajrating.','F+co':'Fenol karbonat angidrid bilan ta’sirlashmaydi.','V+br':'Yangi probirka oling: «Boshidan boshlash».','B+fe':'Yangi probirka oling: «Boshidan boshlash».'},
vz:{'F+na':'Fenolni ishqorda eriting','N+co':'CO₂ o‘tkazib, fenolni qayta ajrating','F+fe':'FeCl₃ bilan binafsha rang oling','F+br':'Bromli suv bilan oq cho‘kma oling'},
big:'Fenol — juda kuchsiz kislota, FeCl₃ bilan binafsha rang beradi',pic:['F','N','V','B'],
res:'<div class="note">–OH guruhi halqani faollashtiradi: brom 2, 4 va 6-holatlarga oson kiradi.</div>',
qs:[['Fenol ishqorda nega eriydi?',['U spirt','Kuchsiz kislota xossasiga ega','U asos'],1,'Eruvchan natriy fenolyat hosil bo‘ladi.'],['Fenolga sifat reaktivi qaysi?',['FeCl₃','BaCl₂','Kraxmal'],0,'Binafsha rang paydo bo‘ladi.'],['CO₂ o‘tkazilganda nega loyqalandi?',['Suv muzladi','CaCO₃ tushdi','Fenol qayta ajraldi'],2,'Karbonat kislota fenoldan kuchliroq.'],['Bromli suv bilan qanday cho‘kma tushadi?',['Sariq','Oq','Ko‘k'],1,'2,4,6-tribromfenol.']]
});
