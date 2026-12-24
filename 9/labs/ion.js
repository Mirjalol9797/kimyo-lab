/* 6-§. Ion almashinish reaksiyalari, 7-jadval */
PROBA({id:'ion',bob:2,mavzu:'6',title:'Ion almashinish reaksiyalari',text:'Qaysi eritmalar reaksiyaga kirishadi? Cho‘kma, gaz yoki suv hosil bo‘lishini kuzating.',
icon:G.icon(G.tube(70,122,104,.6,'#d5e8f0',G.pile(0,-4,16,30,'#fff','#8aa4ae'),40)+G.tube(150,122,104,.6,'#d5e8f0',G.bub(0,14,-10,-60,9,1),40)+G.tube(230,122,104,.6,'#8fd0f2',G.pile(0,-4,16,30,'#2f8fd8'),40)),
goal:'Eritmada ionlar reaksiyaga kirishadi. Reaksiya oxirigacha borishi uchun cho‘kma, gaz yoki suv hosil bo‘lishi kerak.',
eq:[['5 ta eritma','Na₂CO₃, BaCl₂, CuSO₄, KOH va NaCl.',Q.tube],['Xlorid kislota','H⁺ ionlari manbayi.',Q.bottle('HCl','','#f0f3da')],['Natriy gidroksid','OH⁻ ionlari manbayi.',Q.bottle('NaOH','','#dfe4f7')],['Natriy sulfat','SO₄²⁻ ionlari manbayi.',Q.bottle('Na₂SO₄','','#e3f1f6')]],
start:'Na₂CO₃ eritmasiga xlorid kislota tomizing.',
sm:[{k:'co',n:'Na₂CO₃',c:'#e9f3f7'},{k:'ba',n:'BaCl₂',c:'#e9f3f7'},{k:'cu',n:'CuSO₄',c:'#6fc0ee'},{k:'oh',n:'KOH + f.f.',c:'#f07ab4'},{k:'na',n:'NaCl',c:'#e9f3f7'}],
rg:[{k:'h',a:'HCl',c:'#f0f3da'},{k:'o',a:'NaOH',c:'#dfe4f7'},{k:'s',a:'Na₂SO₄',c:'#e3f1f6'}],
r:(m,g)=>({coh:['#e9f3f7',0,'#ffffff','gaz pufakchalari — CO₂ ajraldi.','gaz CO₂'],bas:['#f4f8fa','#ffffff',0,'oq cho‘kma BaSO₄ tushdi.','oq cho‘kma'],cuo:['#a9dbf2','#2f8fd8',0,'ko‘k cho‘kma Cu(OH)₂ tushdi.','ko‘k cho‘kma'],ohh:['#eef6f9',0,0,'pushti rang yo‘qoldi: H⁺ va OH⁻ suv hosil qildi.','suv, rangsiz']})[m+g]||[{co:'#e9f3f7',ba:'#e9f3f7',cu:'#7cc8ee',oh:'#f07ab4',na:'#e9f3f7'}[m],0,0,'reaksiya yo‘q: ionlar eritmada erkin qoladi.','yo‘q'],
need:['co+h','ba+s','cu+o','oh+h','na+h','na+o','na+s'],ask:'Belgilari bor 4 ta reaksiyani toping va NaCl ni uchala reaktiv bilan sinang',
big:'Cho‘kma, gaz yoki suv hosil bo‘lsa, reaksiya oxirigacha boradi',res:'<div class="note"><b>Gaz:</b> CO₃²⁻ + 2H⁺ = CO₂↑ + H₂O<br><b>Cho‘kma:</b> Ba²⁺ + SO₄²⁻ = BaSO₄↓<br><b>Cho‘kma:</b> Cu²⁺ + 2OH⁻ = Cu(OH)₂↓<br><b>Suv:</b> H⁺ + OH⁻ = H₂O</div>',
qs:[['H⁺ + OH⁻ = H₂O — bu qaysi reaksiya?',['Neytrallash','Yonish','Parchalanish'],0,'Har qanday kuchli kislota va ishqorning mohiyati shu.'],['NaCl va Na₂SO₄ eritmalari aralashtirilsa, nima bo‘ladi?',['Cho‘kma tushadi','Gaz ajraladi','Reaksiya bormaydi'],2,'Hamma ionlar eritmada erkin qoladi.'],['Karbonatga kislota ta’sir ettirilsa, qaysi gaz ajraladi?',['O₂','CO₂','H₂'],1,'U ohakli suvni loyqalatadi.'],['Ba²⁺ ionini qaysi ion bilan aniqlaymiz?',['SO₄²⁻','Na⁺','Cl⁻'],0,'Oq BaSO₄ cho‘kmasi tushadi.']]
});
