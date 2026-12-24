/* 33-§. Kaliy permanganatning oksidlovchi xossasi muhitga bog‘liqligi */
ZANJIR({id:'permanganat',bob:4,mavzu:'33',title:'Permanganat uch xil muhitda',text:'Bir xil modda, uch xil natija: rangsiz, qo‘ng‘ir va yashil.',
icon:G.icon([['#a3188f',45,0],['#eef6f9',115,0],['#efe3cf',185,'#6b3f1e'],['#1f8f4a',255,0]].map(a=>G.tube(a[1],122,104,.65,a[0],a[2]?G.pile(0,-4,15,26,a[2],'#33241a'):'',38)).join('')),
goal:'Kaliy permanganat — kuchli oksidlovchi. Natriy sulfit uni qaytaradi, lekin marganes qaysi darajagacha qaytarilishi muhitga bog‘liq.',
eq:[['Kaliy permanganat','KMnO₄, binafsharang.',Q.bottle('KMnO₄','','#a3188f')],['Sulfat kislota','Kislotali muhit.',Q.bottle('H₂SO₄','suyult.','#f3ecd8')],['Kaliy gidroksid','Ishqoriy muhit.',Q.bottle('KOH','kons.','#dfe4f7')],['Natriy sulfit','Qaytaruvchi.',Q.bottle('Na₂SO₃','','#e9f3f7')]],
warn:'Permanganat terini va kiyimni qo‘ng‘ir rangga bo‘yaydi.',
start:'Uchta yo‘l bor: kislota, ishqor yoki to‘g‘ridan-to‘g‘ri sulfit qo‘shing.',s0:'P',
st:{P:{n:'KMnO₄',c:'#a3188f',d:'Mn⁺⁷, binafsharang'},H:{n:'KMnO₄ + H₂SO₄',c:'#9c1a80',d:'kislotali muhit'},B:{n:'KMnO₄ + KOH',c:'#8c1fa0',d:'ishqoriy muhit'},R:{n:'MnSO₄',c:'#eef6f9',d:'Mn⁺², rangsiz'},Q:{n:'MnO₂',c:'#efe3cf',p:'#6b3f1e',d:'Mn⁺⁴, qo‘ng‘ir cho‘kma'},Y:{n:'K₂MnO₄',c:'#1f8f4a',d:'Mn⁺⁶, yashil'}},
rg:[{k:'hs',a:'H₂SO₄',b:'suyult.',c:'#f3ecd8'},{k:'oh',a:'KOH',b:'kons.',c:'#dfe4f7'},{k:'su',a:'Na₂SO₃',c:'#e9f3f7'}],
e:{'P+hs':['H','Kislotali muhit tayyor. Endi natriy sulfit qo‘shing.','Kislotali muhit yaratildi'],'H+su':['R','Rang butunlay yo‘qoldi: Mn⁺⁷ → Mn⁺².','2KMnO₄ + 5Na₂SO₃ + 3H₂SO₄ = 2MnSO₄ + 5Na₂SO₄ + K₂SO₄ + 3H₂O'],'P+su':['Q','Qo‘ng‘ir cho‘kma tushdi: Mn⁺⁷ → Mn⁺⁴.','2KMnO₄ + 3Na₂SO₃ + H₂O = 2MnO₂↓ + 3Na₂SO₄ + 2KOH'],'P+oh':['B','Ishqoriy muhit tayyor. Endi natriy sulfit qo‘shing.','Ishqoriy muhit yaratildi'],'B+su':['Y','Eritma yashil bo‘ldi: Mn⁺⁷ → Mn⁺⁶.','2KMnO₄ + Na₂SO₃ + 2KOH = 2K₂MnO₄ + Na₂SO₄ + H₂O']},
no:{'H+oh':'Muhitni aralashtirmang. «Boshidan boshlash»ni bosing.','B+hs':'Muhitni aralashtirmang. «Boshidan boshlash»ni bosing.'},
vz:{'P+hs':'Kislotali muhit yarating','H+su':'Unga natriy sulfit qo‘shing','P+su':'Neytral eritmaga natriy sulfit qo‘shing','P+oh':'Ishqoriy muhit yarating','B+su':'Unga natriy sulfit qo‘shing'},
big:'Kislotali — rangsiz, neytral — qo‘ng‘ir, ishqoriy — yashil',pic:['P','R','Q','Y'],
res:'<table><tr><th>Muhit</th><th>Marganes</th><th>Qabul qilgan elektronlar</th></tr><tr><td><b>Kislotali</b></td><td>+7 → +2</td><td>5</td></tr><tr><td><b>Neytral</b></td><td>+7 → +4</td><td>3</td></tr><tr><td><b>Ishqoriy</b></td><td>+7 → +6</td><td>1</td></tr></table>',
qs:[['Permanganat qaysi muhitda eng kuchli qaytariladi?',['Ishqoriy','Kislotali','Neytral'],1,'Marganes 5 ta elektron oladi: +7 → +2.'],['Neytral muhitda hosil bo‘lgan qo‘ng‘ir cho‘kma nima?',['MnO₂','Fe(OH)₃','MnSO₄'],0,'Marganes (IV) oksid.'],['Yashil eritmada qaysi modda bor?',['KMnO₄','MnSO₄','K₂MnO₄'],2,'Kaliy manganat, marganes +6.'],['Natriy sulfit nima vazifani bajardi?',['Oksidlovchi','Qaytaruvchi','Indikator'],1,'U elektron berib, sulfatga aylandi.']]
});
