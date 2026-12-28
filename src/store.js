// The store is a separate view so its URL works in the portable HTML file too.

const cartDialog=$('#cart'),productDialog=$('#product');
const shopName=()=>l('Магазин','Խանութ','Shop');
const cartName=()=>l('Корзина','Զամբյուղ','Cart');
let inStore=location.hash==='#shop'||Boolean(history.state?.store);
const collection=()=>[
 ['mug',l('Кружка','Բաժակ','Mug'),l('Из светлой керамики','Բաց գույնի կերամիկայից','Ivory ceramic')],
 ['book',l('Блокнот','Նոթատետր','Notebook'),l('На металлической спирали','Մետաղական պարույրով','Metal spiral binding')],
 ['pen',l('Ручка','Գրիչ','Pen'),l('С оранжевым зажимом','Նարնջագույն սեղմակով','With an orange clip')],
 ['bag',l('Пакет','Տոպրակ','Gift bag'),l('С плетёными ручками','Հյուսված բռնակներով','With braided handles')]
];
function focusRegion(node){
 if(!node.hasAttribute('tabindex'))node.tabIndex=-1;
 node.focus({preventScroll:true});
}
let scrollFrame;
function cancelScroll(){cancelAnimationFrame(scrollFrame)}
['wheel','touchstart','keydown','pointerdown','hashchange'].forEach(evt=>window.addEventListener(evt,cancelScroll,{passive:true}));
function toTop(){
 cancelScroll();
 const y=window.scrollY, start=performance.now();
 const duration=Math.min(1350,650+Math.sqrt(y)*9);
 if(!inStore&&location.protocol!=='file:')history.replaceState(null,'','#top');
 const finish=()=>{window.scrollTo({top:0,behavior:'instant'});focusRegion($('#top'))};
 if(y<2||matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}
 function step(now){
   const t=Math.max(0,(now-start)/duration);
   const remaining=y*(1+Math.cos(Math.PI*t))/2;
   if(t>=1||remaining<1){finish();return}
   window.scrollTo({top:remaining,behavior:'instant'});
   scrollFrame=requestAnimationFrame(step);
 }
 scrollFrame=requestAnimationFrame(step);
}

const cartKey='abovyan.shop.cart.v1';
function loadCart(){
 const result={};
 try{
   const state=JSON.parse(localStorage.getItem(cartKey));
   for(const [id] of collection()){
     if(Number.isSafeInteger(state?.[id])&&state[id]>0)result[id]=state[id];
   }
 }catch{/* A private window can disable storage. The cart still works in memory. */}
 return result;
}
let bag=loadCart();
const total=()=>Object.values(bag).reduce((a,b)=>a+b,0);
const quantityLabel=()=>l('Количество','Քանակ','Quantity');
const photo=id=>`<span class="product-shot shot-${id}" aria-hidden="true"><span></span></span>`;
const closeIcon=()=>`<button autofocus type="button" class="circle dismiss" data-dismiss aria-label="${l('Закрыть','Փակել','Close')}">${ic('close')}</button>`;
function stepper(id,name){
 const n=bag[id]||0;
 if(!n)return `<button class="add" data-item="${id}" data-operation="add" aria-label="${l('В корзину','Ավելացնել զամբյուղի մեջ','Add to cart')} · ${name}">${l('В корзину','Զամբյուղ','Add to cart')}${ic('plus')}</button>`;
 return `<div class="stepper" role="group" aria-label="${name}">
 <button data-item="${id}" data-operation="less" aria-label="${n===1?l('Убрать из корзины','Հեռացնել զամբյուղից','Remove from cart'):l('Уменьшить количество','Նվազեցնել քանակը','Decrease quantity')} · ${name}">${ic('minus')}</button>
 <span class="units"><span class="sr">${quantityLabel()} </span>${n}</span>
 <button data-item="${id}" data-operation="more" aria-label="${l('Увеличить количество','Ավելացնել քանակը','Increase quantity')} · ${name}">${ic('plus')}</button></div>`;
}
function storefront(){
 const [title,word]=l(['На память','Абовяне'],['Հուշեր','Աբովյանից'],['A little piece','Abovyan']);
 return `<h1>${title} <span class="last-part">${l('об ','','of ')}<span class="flourish">${word}<svg viewBox="0 0 360 21" preserveAspectRatio="none" aria-hidden="true"><path d="M2 15Q169 -6 355 7Q363 11 355 13Q180 4 4 21Z"/></svg></span></span></h1>
 <div class="shelf">${collection().map(([id,name,description])=>`<article class="good">
  <button class="view-product" data-view="${id}" aria-haspopup="dialog" aria-label="${l('Рассмотреть','Մանրամասն դիտել','View product')} · ${name}">${photo(id)}<span class="zoom-in">${ic('zoom')}</span></button>
  <h2>${name}</h2><p>${description}</p>
  <div class="purchase" data-controls="${id}">${stepper(id,name)}</div>
 </article>`).join('')}</div>
 <div class="store-note"><span>${l('Коллекция готовится к выпуску. Цены появятся к началу продаж.','Հավաքածուն պատրաստվում է թողարկման։ Գները կհայտարարվեն վաճառքի մեկնարկին։','The collection is in progress. Prices will be available at launch.')}</span>
 <button class="inline" data-cart>${cartName()} <span class="summary-count">${total()}</span> ${ic('arrow')}</button></div>
 <div class="sr" id="cart-notice" role="status"></div>`;
}
function setView(store){
 inStore=store;
 document.title=store?shopName()+' · '+headTitle()[0].slice(0,-1):headTitle().join(' ');
 document.body.classList.toggle('shopping',store);
 $('#city').hidden=store;
 $('#catalog').hidden=!store;
 if(store)$('#catalog').innerHTML=storefront();else $('#catalog').replaceChildren();
 document.querySelectorAll('.shop-link').forEach(a=>{
   if(store)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 refreshBadge();
}
function refreshBadge(){
 const sum=total();
 $('.bag-count').hidden=!sum;
 $('.bag-count').textContent=sum>99?'99+':sum;
 $('.bag-trigger').setAttribute('aria-label',cartName()+' · '+sum);
 if($('.summary-count'))$('.summary-count').textContent=sum;
}
function viewProduct(id){
 const [,name,desc]=collection().find(p=>p[0]===id);
 productDialog.innerHTML=`${closeIcon()}${photo(id)}<div class="product-details"><div><h2 id="product-title">${name}</h2><p>${desc}</p></div>
 <div class="purchase" data-controls="${id}">${stepper(id,name)}</div></div>
 <button class="inline view-bag" data-cart>${l('Открыть корзину','Բացել զամբյուղը','View cart')} ${ic('arrow')}</button>
 <div class="sr" role="status"></div>`;
 productDialog.showModal();
 productDialog.scrollTop=0;
}
function drawBag(){
 const items=collection().filter(([id])=>bag[id]);
 const count=total();
 const list=items.map(([id,name])=>`<li>${photo(id)}<div><h3>${name}</h3>${stepper(id,name)}</div>
 <button class="remove" data-item="${id}" data-operation="remove" aria-label="${l('Удалить','Հեռացնել','Remove')} · ${name}">${ic('delete')}</button></li>`).join('');
 const main= count?`<ul class="cart-list">${list}</ul>
 <div class="cart-bottom">
 <div class="total"><span>${l('Всего товаров','Ընդամենը','Total items')}</span><strong>${count}</strong></div>
 <p>${l('Продажи ещё не начались. Можно скопировать список и сохранить его на потом.','Վաճառքը դեռ չի սկսվել։ Կարող ես պատճենել ցանկն ու պահել այն։','Sales haven’t started yet. Copy your list to keep it for later.')}</p>
 <button class="btn mainbtn" id="copy-list">${l('Скопировать список','Պատճենել ցանկը','Copy list')}${ic('copy')}</button>
 <div id="copy-result" role="status"></div>
 <button class="continue" data-continue>${l('Продолжить покупки','Շարունակել գնումները','Continue shopping')}</button>
 </div>`:`<div class="empty-bag">${love()}<h3>${l('Корзина пока пуста','Զամբյուղը դատարկ է','Your cart is empty')}</h3><button class="btn mainbtn" data-continue>${l('В магазин','Դեպի խանութ','Visit the shop')}${ic('arrow')}</button></div>`;
 cartDialog.innerHTML=`<div class="cart-body"><div class="cart-head"><h2 id="cart-title">${cartName()}</h2>${closeIcon()}</div>${main}<div role="status" class="sr"></div></div>`;
}
function syncCart(){
 refreshBadge();
 document.querySelectorAll('[data-controls]').forEach(box=>{
  const [id,name]=collection().find(p=>p[0]===box.dataset.controls);
  box.innerHTML=stepper(id,name);
 });
 if(cartDialog.open)drawBag();
}
function changeItem(btn){
 const {item,operation}=btn.dataset;
 const n=bag[item]||0, count=operation==='remove'?0:operation==='less'?n-1:n+1;
 if(count>0)bag[item]=count;else delete bag[item];
 try{localStorage.setItem(cartKey,JSON.stringify(bag))}catch{}
 const scope=btn.closest('dialog')||$('#catalog');
 const index=[...scope.querySelectorAll('li')].indexOf(btn.closest('li'));
 syncCart();
 const op=count===0?'add':operation==='less'?'less':'more';
 const next=scope.querySelector(`[data-item="${item}"][data-operation="${op}"]`)||
 scope.querySelectorAll('.remove')[Math.min(index,Object.keys(bag).length-1)]||scope.querySelector('[data-continue]');
 if(next)next.focus({preventScroll:true});
 const name=collection().find(p=>p[0]===item)[1];
 scope.querySelector('.sr[role=status]').textContent=name+' · '+count+'. '+cartName()+' · '+total();
}
window.addEventListener('storage',e=>{if(e.key===cartKey||e.key===null){bag=loadCart();syncCart()}});
async function copyList(){
 const lines=collection().filter(([id])=>bag[id]).map(([id,name])=>name+' × '+bag[id]);
 const value=['ABOVYAN',...lines].join('\n'),note=$('#copy-result');
 try{
   await navigator.clipboard.writeText(value);
   note.textContent=l('Список скопирован','Ցանկը պատճենված է','List copied');
 }catch{
   note.textContent=l('Скопируйте выделенный список','Պատճենեք նշված ցանկը','Copy the selected list');
   const field=document.createElement('textarea');
   field.value=value;field.readOnly=true;field.rows=lines.length+1;field.setAttribute('aria-label',cartName());
   note.append(field);field.select();
 }
}
for(const popup of [cartDialog,productDialog]){
 popup.addEventListener('click',e=>{
  if(e.target!==popup)return;
  const r=popup.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close();
 });
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn)return;
 if(btn.hasAttribute('data-cart')){
   if(productDialog.open)productDialog.close();
   drawBag();cartDialog.showModal();cartDialog.scrollTop=0;return;
 }
 if(btn.hasAttribute('data-dismiss')){btn.closest('dialog').close();return}
 if(btn.hasAttribute('data-continue')){
   cartDialog.close();
   if(!inStore)location.hash='shop';
   else if(btn.closest('.empty-bag'))$('#catalog').scrollIntoView({block:'start'});
   return;
 }
 if(btn.dataset.view)viewProduct(btn.dataset.view);
 if(btn.dataset.operation)changeItem(btn);
 if(btn.id==='copy-list')copyList();
});
