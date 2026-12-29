'use strict';
const products=[
{"id": "TR26528-31", "name": "The Watercolour", "color": "Taş", "category": "dress", "price": 19500, "sizes": [36, 38, 40, 42], "description": "Desenli kruvaze midi elbise. İnce kemer ve hareketli etek.", "issue": true},
{"id": "TR26074-28", "name": "The Arcade", "color": "Siyah", "category": "dress", "price": 18500, "sizes": [36, 38, 40, 42], "description": "Volan kollu, V yakalı siyah elbise. Belde geniş tokalı kemer.", "issue": true},
{"id": "TR26094-29", "name": "The Lift", "color": "Kahve", "category": "dress", "price": 16500, "sizes": [36, 38, 40], "description": "Uzun kollu kısa elbise. Asimetrik etek ucunda tek düğme detayı.", "issue": true},
{"id": "TR26508-29", "name": "The Opera", "color": "Mor", "category": "dress", "price": 17500, "sizes": [36, 38, 40], "description": "Kabarık kollu mor kloş elbise. Belde ince kemer.", "issue": true},
{"id": "TR26510-28", "name": "The Pleat", "color": "Siyah", "category": "dress", "price": 14500, "sizes": [36, 38, 40], "description": "Yuvarlak yakalı siyah kısa elbise. Yanlarda açılan pililer.", "issue": true},
{"id": "TR26086-34", "name": "The Librarian", "color": "Adaçayı", "category": "dress", "price": 15500, "sizes": [36, 38, 40, 42], "description": "Geniş kollu kısa elbise. Belde yumuşak döküm ve parlak yüzey.", "issue": true},

{id:'TR27082-34',name:'The Keyhole',color:'Petrol yeşili',category:'dress',price:16500,sizes:[36, 38, 40, 42],description:'Damla yaka ve kısa kolları çevreleyen ince açık renk biyeler.'},
{id:'TR26027-34',name:'The Opera Wrap',color:'Siyah',category:'dress',price:19000,sizes:[42, 44, 46, 48],description:'Kruvaze ön, tokalı kemer ve asimetrik kapanan etek.'},
{id:'TR27058-32',name:'The Étoile',color:'Siyah',category:'dress',price:17500,sizes:[36, 38, 40, 42],description:'V yakalı, iri düğmeli ve truvakar kollu midi elbise.'},
{id:'TR27084-30',name:'The Lace Mini',color:'Siyah',category:'dress',price:16000,sizes:[36, 38, 40],description:'Kapalı yaka, uzun dantel kollar ve hafifçe açılan kısa etek.'},
{id:'TR27010-38',name:'The Piano Dress',color:'Kahve',category:'dress',price:17500,sizes:[36,38,40,42],description:'Gömlek yakalı, kemerli ve önden düğmeli kahverengi midi elbise.'},
{id:'TR27022-26',name:'The Espresso Suit',color:'Kahve',category:'tailoring',price:22000,sizes:[36,38,40,42],description:'Gümüş tonlu düğmelerle süslenmiş fermuarlı ceket ve kahverengi pantolon.'},
{id:'TR26078-27',name:'The Off Shoulder',color:'Siyah',category:'dress',price:14500,sizes:[36,38,40,42],description:'Omuzları açıkta bırakan geniş bant yaka ve düz kesim kısa elbise.'},
{id:'TR27034-55',name:'The Noir Suit',color:'Siyah',category:'tailoring',price:21500,sizes:[36,38,40,42],description:'Bel hattına oturan kısa ceket ve bilekte biten dar paça pantolon.'},
{id:'TR26636-27',name:'The Jade',color:'Koyu yeşil',category:'dress',price:14000,sizes:[36,38,40,42],description:'Düz straplez yaka, belirgin bel hattı ve kısa etek.'},
{id:'TR27001-33',name:'The Bordeaux',color:'Bordo',category:'dress',price:16500,sizes:[42,44,46,48],description:'Önde düğme detayları ve truvakar kollu, vücuda oturan elbise.'},
{id:'TR24096-32',name:'The Midnight',color:'Siyah',category:'dress',price:16000,sizes:[36,38,40,42],description:'Belde büzgü detayı, asimetrik drape ve ön yırtmaçlı midi etek.'},
{id:'TR27028-30',name:'The Bell Sleeve',color:'Siyah',category:'dress',price:15000,sizes:[36,38,40,42],description:'Genişleyen uzun kollar ve metal düğmeli cep kapaklarıyla kısa elbise.'},
{id:'TR27003-34',city:true,name:'The Ivory Wrap',color:'Krem',category:'dress',price:18500,sizes:[42,44,46,48],description:'Kruvaze yaka, ince dokulu yüzey, metal tokalı kuşak ve asimetrik midi etek.'},
{id:'TR27032-55',city:true,name:'The City Tailoring',color:'Antrasit',category:'tailoring',price:21000,sizes:[36,38,40,42],description:'İnce çizgili ceket ve dar paçalı pantolondan oluşan modern takım.'},
{id:'TR27036-32',city:true,name:'The Emerald',color:'Zümrüt',category:'dress',price:15500,sizes:[36,38,40,42],description:'Yuvarlak yaka, altın tonlu çift sıralı düğmeler ve A kesim siluet.'},
{id:'TR26520-29',city:true,name:'The Petrol Form',color:'Petrol mavisi',category:'dress',price:14500,sizes:[36,38,40],description:'Heykelsi kısa kollar, ince kemer ve cep kapağı detayları.'},
{id:'TR27024-32',city:true,name:'The Camel',color:'Taba',category:'dress',price:15000,sizes:[36,38,40,42],description:'V yaka, yuvarlak metal tonlu düğmeler ve belde şekillenen kesim.'},
{id:'TR26056-25',city:true,name:'The Cocoa',color:'Kahve',category:'dress',price:12500,sizes:[36,38,40,42],description:'Yuvarlak yakalı, üç çeyrek kollu, rahat A kesim siluet.'}];
const foldSearch=s=>s.trim().toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu,'').replace(/ı/g,'i');
const $=s=>document.querySelector(s);
const publicProduct=document.body.dataset.product;
const params=new URLSearchParams(location.search);
function read(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
const en=read('monderive-lang','tr')==='en';
const t=(tr,eng)=>en?eng:tr;
const money=n=>n==null?t('Fiyat bekleniyor','Price pending'):new Intl.NumberFormat(t('tr-TR','en-GB'),{maximumFractionDigits:0}).format(n)+' TL';
const texts={
 'Altı yeni elbise':'Six new dresses',
 "Adaçayı":"Sage",
 "Mor":"Violet",
 "Taş":"Stone",
 'Galeriyi aç':'View gallery','Önceki kare':'Previous look','Sonraki kare':'Next look',
 'MONDÉRIVE':'MONDÉRIVE','Instagram’dan sipariş':'Order via Instagram','Koleksiyona geç':'Skip to collection','Menüyü aç':'Menu','Favoriler':'Favourites','Ara':'Search','Sepeti aç':'Open bag','Sepetiniz':'Your bag','Sepeti kapat':'Close bag','Kapat':'Close','Yakın görünüm':'Close-up','MONDÉRIVE ana sayfa':'MONDÉRIVE home',
 'Koleksiyon':'Collection','Editoryal':'Editorial','Koleksiyonu keşfet ↓':'Explore the collection ↓','Son vapur kalktı. Otelin pirinç kapıları aralanıyor. Siyah bir elbise ve henüz bitmeyen bir gece.':'The last ferry has left. Brass hotel doors swing open. A black dress, and a night that isn’t over yet.',
 'Editörün seçkileri':'The editor’s picks','Gece siyahı':'Midnight black','Şehrin yüzleri':'Faces of the city','Yeşil tonları':'Shades of green','Toprak tonları':'Earth tones','Gece koleksiyonu':'Evening collection','KEŞFET ↓':'EXPLORE ↓','Yeni koleksiyon':'New collection','Ürün kategorisi':'Category','Tümü':'All','Elbiseler':'Dresses','Takımlar':'Suits','Sırala':'Sort','Seçkimiz':'Featured','Fiyat: düşükten':'Price: low first','Fiyat: yüksekten':'Price: high first','Aramayı kapat':'Close search','Koleksiyonda ara':'Search the collection','Örn. siyah elbise 42':'e.g. black dress 42','Aramayı temizle':'Clear filters','Aramanıza uygun parça bulunamadı.':'No matching pieces.',
 'Gece':'Night','mesaisi.':'shift.','Antrasit çizgiler, koyu kahve ve siyah. Geceye üç farklı takım.':'Charcoal pinstripes, espresso and black. Three suits for the evening.','TAKIMLARI KEŞFET':'EXPLORE SUITS','Şehirde antrasit çizgili takım':'Charcoal pinstripe suit in the city','Siyah ceket ve pantolon':'Black jacket and trousers','Koleksiyona dön':'Back to collection','Keşfet':'Explore','Bilgilendirme':'Information','Seçkiden daha fazlası':'More from the collection','Sipariş için Instagram’dan yaz':'Order via Instagram','Manken görselleri yapay zekâ ile hazırlanmıştır. Beden ve stok bilgisini Instagram’dan teyit edebilirsin.':'Model images are AI-generated. Confirm size and availability on Instagram.',
 'Siyah':'Black','Krem':'Ivory','Bordo':'Burgundy','Zümrüt':'Emerald','Antrasit':'Charcoal','Petrol yeşili':'Teal','Koyu yeşil':'Dark green','Petrol mavisi':'Petrol blue','Taba':'Camel','Kahve':'Brown'
};
const notes={
 "TR26086-34":["A sage mini with wide sleeves, a draped waist and a subtle sheen.", "Mat deri bir çanta ile parlak yüzeyi dengele.", "Balance the sheen with a matte leather bag."],
 "TR26510-28":["A black round-neck mini with pleated side panels.", "İnce bantlı ayakkabılarla eteğin hareketine yer aç.", "Wear with delicate ankle straps."],
 "TR26508-29":["A violet fit-and-flare mini with puff sleeves and a slim belt.", "Krem bir portföy ve küçük küpelerle tamamla.", "Add a cream clutch and stud earrings."],
 "TR26094-29":["A long-sleeved mini with an asymmetric overlay and a single button.", "Sivri burunlu botlarla eteğin açılı çizgisini takip et.", "Pair the angled hem with pointed boots."],
 "TR26074-28":["A black V-neck dress with flutter sleeves and a wide belt.", "Kemerin metal tonunu ince bir bilezikle tekrarla.", "Echo the buckle with a slim bangle."],
 "TR26528-31":["A patterned wrap midi with a slim belt and flowing skirt.", "Taş rengi topuklularla desenin açık tonlarını öne çıkar.", "Pick up the lighter shades with stone heels."],
 'TR27022-26':['A zip-front jacket with silver-tone buttons and matching brown trousers.','Ceketin düğmelerini gümüş tonlu küpelerle vurgula.','Echo the jacket buttons with silver-tone earrings.'],
 'TR27010-38':['A brown belted midi dress with a shirt collar and button front.','İnce kemeri sade bir küpe ve siyah topuklularla tamamla.','Pair the slim belt with simple earrings and black heels.'],
 'TR27082-34':['A keyhole neckline and short sleeves edged with fine contrast piping.','Yakayı öne çıkarmak için saçını ensede topla.','A low bun leaves the neckline in focus.'],
 'TR26027-34':['A wrap front, buckled belt and asymmetric skirt.','Kemer tokasını küçük metal küpelerle tamamla.','Echo the buckle with small metallic earrings.'],
 'TR27058-32':['A V-neck midi dress with statement buttons and three-quarter sleeves.','Düğmeleri ön planda bırakmak için ince bir bileklik seç.','Pair the statement buttons with a slim bracelet.'],
 'TR27084-30':['A high neckline, long lace sleeves and a softly flared short skirt.','Dantel kollara sade bir el çantası eşlik etsin.','Carry a simple clutch to complement the lace sleeves.'],
 'TR26078-27':['A short, straight dress with a wide off-the-shoulder band.','İnce topuklu siyah bir ayakkabı ve gümüş küpelerle omuz hattını öne çıkar.','Frame the neckline with silver earrings and black kitten heels.'],
 'TR27034-55':['A fitted cropped jacket and slim ankle trousers.','Ceketin altına ekru bir atlet, ayağına sivri burunlu bir loafer seç.','Pair the jacket with an ecru tank and pointed loafers.'],
 'TR26636-27':['A straight strapless neckline with a defined waist and short skirt.','Yeşili bronz bir portföy ve ince bantlı sandaletlerle tamamla.','Add a bronze clutch and barely-there sandals.'],
 'TR27001-33':['A close-fitting dress with front buttons and three-quarter sleeves.','Bordo elbiseyi koyu kahve bir çanta ve ten rengi topukluyla dene.','Try a chocolate bag and nude pumps with the burgundy dress.'],
 'TR24096-32':['A draped midi with a gathered waist and front slit.','Yırtmacın altından görünen kısa siyah botlar ve tek bir metal bilezik.','Choose short black boots beneath the slit and a single metal cuff.'],
 'TR27028-30':['A short dress with flared long sleeves and metal buttons on the pocket flaps.','Kolları serbest bırak. Küçük bir omuz çantası ve ince siyah çorap yeterli.','Leave the cuffs free with a small shoulder bag and sheer black tights.'],
 'TR27003-34':['A textured wrap midi with a metal buckle and asymmetrical hem.','Krem tonlarını kırık beyaz ayakkabılarla sürdür. Küçük altın halkalar ekle.','Keep the palette tonal with ivory pumps and small gold hoops.'],
 'TR27032-55':['A pinstriped blazer and tapered trousers.','Çizgili ceketi beyaz gömlek ve düz tabanlı siyah ayakkabıyla giy.','Wear the pinstripe jacket with a white shirt and black flats.'],
 'TR27036-32':['A round neck, two rows of gold-tone buttons and an A-line skirt.','Düğmelere eşlik eden altın bir yüzük ve siyah diz boyu çizmeler.','Echo the buttons with a gold ring and add black knee-high boots.'],
 'TR26520-29':['Sculpted short sleeves, a slim belt and pocket flaps.','Petrol mavisini gümüş bir çanta ve lacivert ayakkabıyla eşleştir.','Pair petrol blue with a silver bag and navy pumps.'],
 'TR27024-32':['A V-neck with round metallic buttons and a shaped waist.','Konyak rengi bir çanta ve koyu kahve çizmelerle sıcak tonları bir araya getir.','Layer warm tones with a cognac bag and chocolate boots.'],
 'TR26056-25':['A relaxed A-line dress with a round neck and three-quarter sleeves.','Bordo babet ve küçük krem bir çantayla iki renk ekle.','Add two accents with burgundy flats and an ivory bag.']
};
if(en){
 document.documentElement.lang='en';
 document.title=document.title.replace('The City Edit','After Hours');
 $('#language').textContent='TR';$('#language').lang='tr';
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const n=walker.currentNode,key=n.data.trim();
  if(Object.hasOwn(texts,key))n.data=n.data.replace(key,texts[key]);
 }
 for(const el of document.querySelectorAll('[aria-label],[placeholder],[alt]')){
  for(const attr of ['aria-label','placeholder','alt']){
   const v=el.getAttribute(attr);
   if(v)el.setAttribute(attr,v.split(' · ').map(a=>texts[a]||a).join(' · '));
  }
 }
}
$('#language').onclick=()=>{
 try{localStorage.setItem('monderive-lang',JSON.stringify(t('en','tr')));location.reload()}
 catch{toast(t('Tarayıcı depolaması kapalı','Browser storage is disabled'))}
};
const starts=Date.parse('2026-12-29T00:00:00+03:00');
const ends=Date.parse('2027-01-04T00:00:00+03:00');
const active=()=>Date.now()>=starts && Date.now()<ends;
const sale=active();
const offer=t('Yeni yıl · Tüm koleksiyonda %50 indirim','New Year · 50% off the collection');
if(sale){
 for(const p of products)if(p.price!=null){p.listPrice=p.price;p.price/=2}
 const date=new Intl.DateTimeFormat(t('tr-TR','en-GB'),{timeZone:'Europe/Istanbul',day:'numeric',month:'short',year:'numeric'});
 $('.preview-note').insertAdjacentHTML('afterend',`<div class="ny-offer"><strong>${offer}</strong><span>${date.formatRange(starts,ends-1)} · 23:59 ${t('TSİ','Istanbul')}</span></div>`);
}
function checkOffer(){if(active()!==sale)location.reload()}
if(Date.now()<ends){
 setTimeout(checkOffer,Math.max(0,(sale?ends:starts)-Date.now()+100));
 window.addEventListener('pageshow',checkOffer);
 document.addEventListener('visibilitychange',checkOffer);
}
function priceHTML(p,qty=1){
 if(p.listPrice==null)return money(p.price==null?null:p.price*qty);
 return `<span class="ny-price"><del>${money(p.listPrice*qty)}</del> <strong>${money(p.price*qty)}</strong></span>`;
}
const byId=id=>products.find(p=>p.id===id);
let filter='all',term='',selectedSize=null;

const savedBag=read('monderive-bag-v1',[]);
let bag=Array.isArray(savedBag)?savedBag.filter(x=>byId(x?.id)?.sizes.includes(x.size)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=20):[];
const savedIds=read('monderive-favs',[]);
const fav=new Set(Array.isArray(savedIds)?savedIds.filter(byId):[]);
const heart=$('#saved').innerHTML;
function like(p){
 return `<button class="like" data-like="${p.id}" aria-label="${t('Favoriler','Favourites')} · ${p.name}" aria-pressed="${fav.has(p.id)}">${heart}</button>`
}
function photos(p){
 const views=[['campaign',p.issue?'Entre Actes':'After Hours','']];
 if(p.city)views.unshift(['city','City Edit','-city']);
 if(['TR26078-27','TR27003-34'].includes(p.id))views.splice(1,0,['story',t('Editoryal','Editorial'),'-story']);
 return views.map(([key,label,suffix])=>({key,label,src:'assets/'+p.id+suffix+'.webp'+(p.issue?'?v=entre2':'')}));
}
const edits={
 issue:p=>p.issue,
 night:p=>p.color==='Siyah',
 city:p=>p.city,
 green:p=>['Adaçayı','Zümrüt','Koyu yeşil','Petrol yeşili'].includes(p.color),
 warm:p=>['Taş','Taba','Kahve','Krem'].includes(p.color),
 saved:p=>fav.has(p.id)
};
let edit=publicProduct?'':params.get('edit');
if(!Object.hasOwn(edits,edit))edit='';
if(!publicProduct){
 const toggle=document.createElement('button');
 toggle.className='layout-toggle';toggle.type='button';
 const label=t('Büyük görseller','Larger images');
 toggle.setAttribute('aria-label',label);toggle.title=label;
 toggle.innerHTML='<span aria-hidden="true"></span>';
 $('#resultCount').after(toggle);
 function layout(big){
  $('#grid').classList.toggle('wide',big);
  toggle.setAttribute('aria-pressed',String(big));
 }
 layout(read('monderive-wide',false)===true);
 toggle.onclick=()=>{
  const big=!$('#grid').classList.contains('wide');layout(big);
  try{localStorage.setItem('monderive-wide',JSON.stringify(big))}catch{}
 };
}
function relatedScore(p,current){
 const samePalette=[edits.night,edits.green,edits.warm].some(matches=>matches(p)&&matches(current));
 return 4*(p.category===current.category)+2*samePalette+Number(p.sizes.some(size=>current.sizes.includes(size)));
}
function renderGrid(){
 const data=products.filter(p=>{
  if(p.id===publicProduct||(filter!=='all'&&p.category!==filter)||(edit&&!edits[edit](p)))return false;
  const words=foldSearch([p.name,p.color,texts[p.color],p.id,p.description,notes[p.id][0],p.category==='dress'?'elbise dress':'takım suit'].join(' '));
  return term.split(/\s+/).every(w=>/^\d{2}$/.test(w)?p.sizes.includes(Number(w)):words.includes(w))
 });
 if(publicProduct){
  const current=byId(publicProduct);
  data.sort((a,b)=>relatedScore(b,current)-relatedScore(a,current)||Math.abs(a.price-current.price)-Math.abs(b.price-current.price));
  data.splice(4);
 }
 if($('#sort').value==='low')data.sort((a,b)=> (a.price??Infinity)-(b.price??Infinity));
 if($('#sort').value==='high')data.sort((a,b)=> (b.price??-Infinity)-(a.price??-Infinity));
 $('#resultCount').textContent=data.length+t(' parça',data.length===1?' piece':' pieces');
 $('#empty').hidden=data.length>0;
 if(!publicProduct){
  $('#clearEdit').hidden=!edit;
  $('#clearEdit').textContent=(edit==='saved'?t('Favoriler','Favourites'):document.querySelector('[data-edit="'+edit+'"]')?.textContent||'')+'  ×';
  $('#emptyMsg').textContent=edit==='saved'&&!fav.size?t('Henüz favori yok. Ürünlerdeki kalbe dokun.','Tap the heart on a piece to save it.'):t('Eşleşen parça bulunamadı.','No matching pieces.');
 }
 $('#grid').innerHTML=data.map(p=>{const shots=photos(p);return `<article class="product${p.issue?" new-issue":""}">${like(p)}<a class="product-image" href="urun/${p.id}/" aria-label="${p.name}"><img src="${shots[0].src}" alt="${p.name} — ${t(p.color,texts[p.color])}" loading="lazy">${shots.length>1?`<img class="alternate" src="${shots[1].src}" alt="" loading="lazy">`:""}<span class="view-product">${t('ÜRÜNÜ İNCELE','VIEW PIECE')}</span></a><div class="product-info"><div><a href="urun/${p.id}/">${p.name}</a><small>${t(p.color,texts[p.color])}${p.issue? t(" · Yeni"," · New"):""}</small></div><span class="price">${priceHTML(p)}</span></div></article>`}).join('')
}
function setFilter(f){
 filter=f;
 document.querySelectorAll('[data-filter]').forEach(b=>{const a=b.dataset.filter===f;b.classList.toggle('active',a);b.setAttribute('aria-pressed',a)});
 renderGrid()
}
function choose(key,category='all'){
 edit=key;
 term=$('#search').value='';
 document.querySelectorAll('#sizeFilter button').forEach(b=>b.setAttribute('aria-pressed','false'));
 setFilter(category);
 const url=new URL(location.href);
 if(key)url.searchParams.set('edit',key);else url.searchParams.delete('edit');
 url.hash='collection';history.replaceState(null,'',url);
 $('#collection').scrollIntoView()
}
$('#saved').onclick=()=>publicProduct?location.assign('index.html?edit=saved#collection'):choose(edit==='saved'?'':'saved');
function markSaved(){$('#saved').classList.toggle('filled',fav.size>0)}
markSaved();
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-like]');
 if(!b)return;
 const id=b.dataset.like;
 if(fav.has(id))fav.delete(id);else fav.add(id);
 b.setAttribute('aria-pressed',fav.has(id));markSaved();
 try{localStorage.setItem('monderive-favs',JSON.stringify([...fav]))}catch{toast(t('Favoriler kaydedilemedi','Could not save favourites'))}
 if(edit==='saved')renderGrid()
});
document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>choose(b.dataset.edit));
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));
$('#sort').onchange=renderGrid;
if(!publicProduct){
 const input=$('#search'), sizes=$('#sizeFilter');
 const options=[...new Set(products.flatMap(p=>p.sizes))].sort((a,b)=>a-b);
 sizes.setAttribute('aria-label',t('Bedene göre ara','Search by size'));
 sizes.innerHTML=options.map(n=>'<button type="button" aria-pressed="false">'+n+'</button>').join('');
 input.oninput=()=>{
  term=foldSearch(input.value).replace(/\b(beden|size)\s*(?=\d{2}\b)/g,'').replace(/(\b\d{2})\s*(beden|size)\b/g,'$1');
  const tokens=term.split(/\s+/);
  for(const button of sizes.children)button.setAttribute('aria-pressed',tokens.includes(button.textContent));
  renderGrid()
 };
 sizes.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const text=term.split(/\s+/).filter(w=>!/^\d{2}$/.test(w));
  if(b.getAttribute('aria-pressed')==='false')text.push(b.textContent);
  input.value=text.join(' ').trim();
  input.oninput()
 };
 $('#closeSearch').onclick=()=>{
  input.value='';input.oninput();
  $('#searchPanel').hidden=true;
  $('#searchBtn').focus({preventScroll:true})
 };
 $('#searchPanel').onkeydown=e=>{if(e.key==='Escape')$('#closeSearch').click()};
}
$('#searchBtn').onclick=()=>{
 if(publicProduct){location.href='index.html?search=1#collection';return}
 $('#searchPanel').hidden=false;$('#collection').scrollIntoView();$('#search').focus({preventScroll:true})
};
if(!publicProduct)$('#clearEdit').onclick=()=>choose('');
$('#clearSearch').onclick=()=>choose('');
$('#tailorBtn').onclick=()=>choose('','tailoring');
$('#menuBtn').onclick=()=>$('#menuBtn').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false')};
function fadePhoto(image){
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  image.animate([{opacity:.55,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
 }
}
function swipe(element,move){
 let start;
 element.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 element.ontouchcancel=()=>{start=null};
 element.ontouchend=e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  start=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){if(e.cancelable)e.preventDefault();move(dx<0?1:-1)}
 };
}
if(!publicProduct){
 const looks=['TR27082-34','TR26027-34','TR27058-32','TR27084-30','TR27010-38','TR27022-26'].map(byId);
 const book=$('#book'),image=$('#frameImage'),link=$('#frameLink');
 const number=n=>String(n).padStart(2,'0');
 let index=0;
 function frame(n){
  index=(n+looks.length)%looks.length;
  const p=looks[index];
  image.src=photos(p)[0].src;
  image.alt=p.name+' — '+t(p.color,texts[p.color]);
  $('#frameCount').textContent=number(index+1)+' / '+number(looks.length);
  link.href='urun/'+p.id+'/';
  link.textContent=p.name+' ↗';
  fadePhoto(image)
 }
 function openBook(n){
  book.showModal();document.body.style.overflow='hidden';frame(n)
 }
 looks.forEach((p,i)=>{
  const b=document.createElement('button');
  b.setAttribute('aria-haspopup','dialog');
  b.setAttribute('aria-label',t('Galeriyi aç','View gallery')+' · '+p.name);
  b.innerHTML='<img alt="" width="864" height="1152" src="'+photos(p)[0].src+'"><span>'+number(i+1)+'</span>';
  b.onclick=()=>openBook(i);
  $('#frames').append(b)
 });
 $('#openBook').onclick=()=>openBook(0);
 $('#bookClose').onclick=()=>book.close();
 $('#prevFrame').onclick=()=>frame(index-1);
 $('#nextFrame').onclick=()=>frame(index+1);
 book.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();frame(index+(e.key==='ArrowLeft'?-1:1))}
 };
 swipe(image,step=>frame(index+step))
}
// Centre and width of each garment detail on a 180-unit-wide reference photograph.
const cuts={
 "TR26086-34":[83, 124, 41],
 "TR26510-28":[72, 165, 39],
 "TR26508-29":[86, 130, 50],
 "TR26094-29":[92, 143, 52],
 "TR26074-28":[88, 130, 50],
 "TR26528-31":[86, 123, 54],
 'TR24096-32':[92,86,46], 'TR26027-34':[87,130,48], 'TR26056-25':[92,111,48],
 'TR26078-27':[86,73,52], 'TR26520-29':[87,132,50], 'TR26636-27':[88,88,40],
 'TR27001-33':[86,88,42], 'TR27003-34':[91,131,51], 'TR27010-38':[89,122,50],
 'TR27022-26':[96,111,52], 'TR27024-32':[93,128,51], 'TR27028-30':[84,109,54],
 'TR27032-55':[91,124,58], 'TR27034-55':[95,83,48], 'TR27036-32':[91,124,50],
 'TR27058-32':[87,125,47], 'TR27082-34':[86,110,44], 'TR27084-30':[108,116,42]
};
function setupZoom(id,image){
 const dialog=$('#zoom'),pan=$('#pan'),pic=$('#pan img');
 const [cx,cy,side]=cuts[id];
 const detailLabel=t('Ürün detayı','Garment detail');
 const fullLabel=t('Editoryal','Editorial');
 const opener=$('#cutOpen');
 dialog.insertAdjacentHTML('beforeend',`
  <div class="zoom-tools">
   <button id="fullView">${fullLabel}</button><button id="cutView">${detailLabel}</button>
   <button id="less" aria-label="${t('Uzaklaştır','Zoom out')}">−</button>
   <output id="factor"></output>
   <button id="more" aria-label="${t('Yakınlaştır','Zoom in')}">+</button>
  </div>`);
 pan.tabIndex=0;
 pan.setAttribute('aria-label',t('Görseli kaydır','Pan image'));
 const stage=document.createElement('div');
 pan.append(stage);stage.append(pic);pic.draggable=false;
 let cut=false,level=2,drag;
 function scale(next,x,y){
  const w=pan.clientWidth,h=pan.clientHeight;
  x??=(pan.scrollLeft+w/2)/pan.scrollWidth;
  y??=(pan.scrollTop+h/2)/pan.scrollHeight;
  level=Math.max(1,Math.min(4,next));
  const ratio=cut?1:image.naturalWidth/image.naturalHeight||.75;
  const width=Math.min(w,h*ratio,cut?600:Infinity)*level;
  stage.style.width=width+'px';stage.style.height=width/ratio+'px';
  pan.scrollLeft=x*pan.scrollWidth-w/2;
  pan.scrollTop=y*pan.scrollHeight-h/2;
  $('#factor').textContent=level+'×';
  $('#less').disabled=level===1;$('#more').disabled=level===4
 }
 function view(isCut,x=.5,y=.4){
  cut=isCut;
  if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden'}
  $('#fullView').setAttribute('aria-pressed',!cut);
  $('#cutView').setAttribute('aria-pressed',cut);
  pic.alt=cut?byId(id).name+' — '+detailLabel:image.alt;
  pic.style.width=cut?18000/side+'%':'100%';
  pic.style.left=cut?(50-100*cx/side)+'%':'0';
  pic.style.top=cut?(50-100*cy/side)+'%':'0';
  pic.src=cut?'assets/'+id+'-original.webp':image.src;
  scale(cut?1:2,x,cut ? .5 : y)
 }
 $('#enlarge').onclick=e=>{
  const r=image.getBoundingClientRect();
  if(e.detail&&e.target===image)view(false,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
  else view(false)
 };
 opener.onclick=$('#cutView').onclick=()=>view(true);
 $('#fullView').onclick=()=>view(false);
 $('#zoomClose').onclick=()=>dialog.close();
 $('#more').onclick=()=>scale(level+1);
 $('#less').onclick=()=>scale(level-1);
 dialog.onkeydown=e=>{
  if(['+','=','-'].includes(e.key)){e.preventDefault();scale(level+(e.key==='-'?-1:1))}
 };
 pan.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  pan.setPointerCapture(e.pointerId);
  drag=[e.clientX+pan.scrollLeft,e.clientY+pan.scrollTop]
 };
 pan.onpointermove=e=>{if(drag){pan.scrollLeft=drag[0]-e.clientX;pan.scrollTop=drag[1]-e.clientY}};
 pan.onlostpointercapture=()=>{drag=null};
 dialog.addEventListener('close',()=>{pic.removeAttribute('src');drag=null});
 window.addEventListener('resize',()=>{if(dialog.open)scale(level,.5,.5)})
}
function detail(id){
 const p=byId(id), gallery=photos(p),note=notes[id];
 $('#pageProduct').innerHTML=`<div class="product-detail"><div class="detail-photo">
 <button id="enlarge" aria-label="${t('Fotoğrafı büyüt','Zoom image')}"><img id="detailImage" src="${gallery[0].src}" alt="${p.name} — ${gallery[0].label}"><span>＋</span></button>
 ${gallery.length>1?`<div class="photo-switch" role="group" aria-label="${t('Ürün görselleri','Product photos')}">${gallery.map(({key,label,src},i)=>
 `<button data-photo="${key}" aria-pressed="${i===0}"><img src="${src}" alt="" width="36" height="48">${label}</button>`
 ).join('')}</div>`:''}
 <button id="cutOpen" class="text-link" aria-haspopup="dialog">${t('Ürün detayını incele','View garment detail')} ↗</button></div>
 <div class="detail-content"><div class="byline"><p class="eyebrow">THE CITY EDIT &nbsp; / &nbsp; ${id}</p>${like(p)}</div>
 <h1 id="productTitle">${p.name}</h1><div class="price">${priceHTML(p)}</div>
 <p>${t(p.description,note[0])}</p><p><strong>${t('Renk','Colour')}</strong> · ${t(p.color,texts[p.color])}</p>
 <div id="sizeLabel">${t('Beden seçin','Select size')}</div><div role="group" aria-labelledby="sizeLabel" class="sizes">${p.sizes.map(s=>`<button data-size="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
 <details id="guide"><summary>${t('Beden ve ölçü rehberi','Size and measurement guide')}</summary>
 <p>${t('Beden seçenekleri','Size options')} · ${p.sizes.join(' / ')}</p>
 <p>${t('Mezurayı yere paralel tut. Göğsünün en dolgun, belinin en dar, kalçanın en geniş yerinden sıkmadan ölç.','Keep the tape level. Measure around the fullest part of your bust and hips and the narrowest part of your waist without pulling tight.')}</p>
 <p>${t('Bu modelin santimetre ölçüleri henüz doğrulanmadı. Fotoğraftan beden tahmini yapma.','Measurements in centimetres are unconfirmed. Do not estimate size from the photos.')}</p></details>
 <button id="addBag" class="button dark">${t('SEPETE EKLE','ADD TO BAG')}</button>
 <p class="fine" id="sizeHelp" aria-live="polite">${t('Beden ve stok bilgisini Instagram’dan teyit edebilirsin.','Confirm size and availability on Instagram.')}</p>
 <a class="order-link" href="https://ig.me/m/monderive.co" target="_blank" rel="noopener">${t('Sipariş için Instagram’dan yaz','Order via Instagram')} ↗</a>
 <aside class="styling"><div class="folio">${t('EDİTÖRÜN KOMBİNİ','STYLING NOTES')}</div><p>${t(note[1],note[2])}</p></aside></div></div>`;
 const image=$('#detailImage'),buttons=[...document.querySelectorAll('[data-photo]')];
 let index=0;
 function show(i){
  index=(i+gallery.length)%gallery.length;
  image.src=gallery[index].src;fadePhoto(image);image.alt=p.name+' — '+gallery[index].label;
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',index===n))
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));
 if(gallery.length>1){
 swipe($('#enlarge'),step=>show(index+step));
 $('#enlarge').onkeydown=e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
 };
 }
 setupZoom(id,image);
 document.querySelectorAll('[data-size]').forEach(s=>s.onclick=()=>{
  selectedSize=Number(s.dataset.size);
  document.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',b===s));
  $('#sizeHelp').textContent=t('Seçilen beden','Selected size')+' · '+selectedSize
 });
 $('#addBag').onclick=()=>{
  if(selectedSize===null){$('#sizeHelp').textContent=t('Lütfen önce beden seçin.','Please select a size first.');document.querySelector('[data-size]').focus();return}
  const row=bag.find(x=>x.id===id&&x.size===selectedSize);
  if(row){if(row.qty<20)row.qty++}else bag.push({id,size:selectedSize,qty:1});
  saveBag();openBag()
 }
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

$('#bagClose').onclick=()=>$('#bagDialog').close();


let toastTimer;function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2300)}function saveBag(){try{localStorage.setItem('monderive-bag-v1',JSON.stringify(bag))}catch{toast(t('Sepet kaydedilemedi','Could not save bag'))}$('#bagCount').textContent=bag.reduce((a,x)=>a+x.qty,0);renderBag()}
function renderBag(){if(!bag.length){$('#bagItems').innerHTML=t('<p>Sepetiniz henüz boş.</p>','<p>Your bag is empty.</p>');$('#bagBottom').innerHTML=`<button class="button dark" id="continueBtn">${t("Kapat","Close")}</button>`;return}$('#bagItems').innerHTML=bag.map((x,i)=>{let p=products.find(p=>p.id===x.id);return `<div class="bag-row"><img src="${photos(p)[0].src}" alt="${p.name}"><div><h3>${p.name}</h3><p>${t(p.color,texts[p.color])} · ${t('Beden','Size')} ${x.size}</p><p>${priceHTML(p,x.qty)}</p><div class="qty"><button data-dec="${i}" aria-label="${t('Adedi azalt','Decrease quantity')}">−</button><b>${x.qty}</b><button data-inc="${i}" aria-label="${t('Adedi artır','Increase quantity')}">+</button></div><button class="remove" data-remove="${i}">${t('Kaldır','Remove')}</button></div></div>`}).join('');$('#bagBottom').innerHTML=`<div class="bag-total"><span>${t('Toplam','Total')}</span><span>${money(bag.some(x=>byId(x.id).price==null)?null:bag.reduce((a,x)=>a+x.qty*products.find(p=>p.id===x.id).price,0))}</span></div><p class="bag-note">${t('Listeyi kopyalayıp @monderive.co hesabına mesaj olarak gönder. Beden ve stok bilgilerini birlikte teyit edelim.','Copy the list and message @monderive.co to confirm size and availability.')}</p>
 <button class="button dark" id="copyBag">${t('Listeyi kopyala','Copy list')}</button>
 <textarea id="orderList" readonly hidden aria-label="${t('Sipariş listesi','Order list')}"></textarea>
 <a class="order-link" target="_blank" rel="noopener" href="https://ig.me/m/monderive.co">${t('Instagram’dan sipariş','Order via Instagram')} ↗</a>
 <a href="https://www.instagram.com/monderive.co/" target="_blank" rel="noopener" class="profile-help">${t('DM açılmadı mı? Profile git','DM not opening? Visit profile')} ↗</a>
 <button id="continueBtn" class="order-link">${t('Alışverişe devam et','Continue browsing')}</button>`;
 $('#copyBag').onclick=async e=>{
  const field=$('#orderList'),button=e.currentTarget;
  field.value=[t('Merhaba, şu ürünlerin stok durumunu öğrenebilir miyim?','Hello, are these pieces available?'),...bag.map(x=>byId(x.id).name+' · '+x.id+' · '+t('Beden ','Size ')+x.size+' × '+x.qty),...(sale?[offer+' · '+$('.bag-total').lastElementChild.textContent]:[])].join('\n');
  try{await navigator.clipboard.writeText(field.value);button.textContent=t('Liste kopyalandı ✓','List copied ✓')}
  catch{field.hidden=false;field.select();button.textContent=t('Seçili metni kopyala','Copy selected text')}
 };
}
function openBag(){renderBag();if(!$('#bagDialog').open)$('#bagDialog').showModal();document.body.style.overflow='hidden'}$('#bagBtn').addEventListener('click',openBag);$('#bagDialog').addEventListener('click',e=>{for(let k of ['dec','inc','remove']){let b=e.target.closest('[data-'+k+']');if(b){let i=Number(b.dataset[k]);if(k==='remove'||(k==='dec'&&bag[i].qty===1))bag.splice(i,1);else if(k==='inc'){if(bag[i].qty<20)bag[i].qty++}else bag[i].qty--;saveBag();return}}if(e.target.closest('#continueBtn'))$('#bagDialog').close()});for(let dialog of document.querySelectorAll('dialog')){dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.style.overflow=''});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})}renderGrid();saveBag();if(publicProduct){detail(publicProduct);document.title=byId(publicProduct).name+' | MONDÉRIVE';}else if(new URLSearchParams(location.search).has('search')){$('#searchPanel').hidden=false;$('#search').focus();}
