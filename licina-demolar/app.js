'use strict';
const one=(s)=>document.querySelector(s);
if(one('.filters')){
 const buttons=[...document.querySelectorAll('.filters button')], tiles=[...document.querySelectorAll('.tile')];
 buttons.forEach((b)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));tiles.forEach(x=>x.hidden=!(b.dataset.cat==='Tümü'||x.dataset.cat===b.dataset.cat));one('#count').textContent=tiles.filter(x=>!x.hidden).length+' örnek';});
}
if(one('.stage')){
 const stage=one('.stage'),range=one('#view'), img=stage.querySelector('img');let start=null;
 const art=stage.dataset.model, canvas=document.createElement('canvas');
 canvas.width=700;canvas.height=470;canvas.setAttribute('aria-hidden','true');
 const draw=window.LicinaModel?.(canvas,art);
 let dragTarget=img;
 if(draw){img.hidden=true;stage.insertBefore(canvas,img);dragTarget=canvas;draw(0);}
 const rotate=()=>{if(draw)draw(Number(range.value));else img.style.setProperty('--angle',range.value+'deg')};
 range.addEventListener('input',rotate);
 dragTarget.addEventListener('pointerdown',e=>{start=[e.clientX,+range.value];dragTarget.setPointerCapture(e.pointerId);});
 dragTarget.addEventListener('pointermove',e=>{if(!start)return;range.value=Math.max(-50,Math.min(50,start[1]+(e.clientX-start[0])*.38));rotate()});
 dragTarget.addEventListener('pointerup',()=>start=null);
 dragTarget.addEventListener('pointercancel',()=>start=null);
 const dialog=one('#action'), choices=one('#choice'), result=one('#result'), form=one('#demo-form');const quantity=one('#quantity');
 document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{if(b.dataset.demo)choices.value=b.dataset.demo;result.textContent='';dialog.showModal();});
 one('#close').onclick=()=>dialog.close();
 const cart=new Map(), money=new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY'});
 const isShop=form.dataset.shop==='true';
 const redraw=()=>{
  const cartPanel=one('#cart'),list=one('#cart-lines');cartPanel.hidden=cart.size===0; list.replaceChildren();
  let total=0;
  for(const [name,line] of cart){
   total+=line.quantity*line.price;
   const li=document.createElement('li'),remove=document.createElement('button');
   li.textContent=name+' × '+line.quantity+' — '+money.format(line.quantity*line.price)+' ';
   remove.type='button';remove.textContent='Kaldır';remove.onclick=()=>{cart.delete(name);result.textContent='Ürün kaldırıldı.';redraw();};
   li.appendChild(remove);list.appendChild(li);
  }
  one('#total').textContent='Toplam: '+money.format(total);
 };
 if(isShop)one('#checkout').onclick=()=>{result.textContent='Ödeme demosu tamamlandı. Bilgi gönderilmedi; ödeme veya sipariş oluşmadı.';cart.clear();redraw();};
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const value=choices.value, extra=quantity?.value||one('#date')?.value;
  if(isShop){
   const price=Number(choices.selectedOptions[0].dataset.price);
   cart.set(value,{price,quantity:(cart.get(value)?.quantity??0)+Number(extra)});redraw();
   result.textContent=value+' deneme sepetine eklendi.';return;
  }
  result.textContent=value+(extra?' · '+extra:'')+' seçildi. Bu sadece bir demodur. Bilgi gönderilmedi; ödeme, randevu veya sipariş oluşmadı.';
 });
}
