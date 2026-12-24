/* 32-§, 8-laboratoriya ishi. Sulfat ionini aniqlash */
PROBA({id:'sulfat',bob:5,mavzu:'32',title:'Sulfat ionini aniqlash',text:'Bariy xlorid yordamida sulfatlarni toping va kislotalarni bir-biridan farqlang.',
icon:G.icon([['#e6f2f7',60],['#7cc4ee',150],['#e6f2f7',240]].map(a=>G.tube(a[1],122,104,.62,a[0],G.pile(0,-4,16,30,'#fff','#b9cfd8'),40)).join('')),
goal:'Ba²⁺ ioni SO₄²⁻ bilan suvda ham, kislotada ham erimaydigan oq cho‘kma beradi. №1 va №2 probirkalarning birida sulfat, birida xlorid kislota bor.',
eq:[['4 ta sulfat','H₂SO₄, Na₂SO₄, CuSO₄, Al₂(SO₄)₃.',Q.tube],['2 ta noma’lum kislota','Ikkalasi ham rangsiz.',Q.tube],['Bariy xlorid','BaCl₂ eritmasi.',Q.bottle('BaCl₂','','#eaf4f8')],['Kumush nitrat','Xlorid ioni uchun.',Q.bottle('AgNO₃','','#f4f0fa')]],
warn:'Bariy xlorid zaharli, tajribadan keyin qo‘lni yuving.',start:'1-probirkaga bariy xlorid tomizing.',
sm:[{k:'h',n:'H₂SO₄',c:'#e9f3f7'},{k:'n',n:'Na₂SO₄',c:'#e9f3f7'},{k:'c',n:'CuSO₄',c:'#6fc0ee'},{k:'a',n:'Al₂(SO₄)₃',c:'#e9f3f7'},{k:'xs',n:'H₂SO₄',c:'#e9f3f7',hid:1},{k:'xc',n:'HCl',c:'#e9f3f7',hid:1}],
rg:[{k:'ba',a:'BaCl₂',c:'#eaf4f8'},{k:'ag',a:'AgNO₃',c:'#f4f0fa'}],
r:(m,g)=>g=='ba'?(m=='xc'?['#e9f3f7',0,0,'o‘zgarish yo‘q: sulfat ioni yo‘q.','yo‘q']:[m=='c'?'#8fd0f2':'#f4f8fa','#ffffff',0,'oq cho‘kma BaSO₄ — sulfat ioni bor.','oq']):m=='xc'?['#f4f8fa','#ffffff',0,'oq pag‘asimon cho‘kma AgCl — xlorid ioni bor.','oq pag‘a']:[m=='c'?'#8fd0f2':'#eef4f7',0,0,'sezilarli o‘zgarish yo‘q.','yo‘q'],
need:['h+ba','n+ba','c+ba','a+ba'],ask:'To‘rtta sulfatga bariy xlorid tomizing',opts:[['xs','Sulfat kislota'],['xc','Xlorid kislota']],
big:'Oq BaSO₄ cho‘kmasi — sulfat ioni borligining belgisi',res:'<div class="note">H₂SO₄ + BaCl₂ = BaSO₄↓ + 2HCl<br>Na₂SO₄ + BaCl₂ = BaSO₄↓ + 2NaCl<br>Qisqa ionli: Ba²⁺ + SO₄²⁻ = BaSO₄↓</div>',
qs:[['Sulfat ioni uchun reaktiv qaysi?',['AgNO₃','Kraxmal','BaCl₂'],2,'Oq, kislotada erimaydigan BaSO₄ tushadi.'],['Nega to‘rtta probirkada ham bir xil cho‘kma tushdi?',['Hammasida SO₄²⁻ ioni bor','Hammasida metall bor','Hammasi kislota'],0,'Reaksiyaga faqat Ba²⁺ va SO₄²⁻ kirishadi.'],['H₂SO₄ va HCl ni qanday farqlaymiz?',['Hidlab','Bariy xlorid bilan','Rangiga qarab'],1,'Faqat sulfat kislota oq cho‘kma beradi. Kislotani hidlash xavfli.'],['BaSO₄ nitrat kislotada eriydimi?',['Yo‘q','Ha','Faqat sovuqda'],0,'Shu xossasi bilan boshqa oq cho‘kmalardan farq qiladi.']]
});
