function content(id){
 const {labels,names,local}=textData(),s=raw=>'<p>'+raw+'</p>';
 const link=(url,txt)=>outside(url,txt,'btn mainbtn');
 const parts={
 visit:()=>[labels[3],20,s(l('Из Еревана удобно задать ориентир в центре Абовяна. Введи в навигаторе «Բարեկամության հրապարակ» или открой готовый поиск пути к площади Дружбы.','Երևանից ճանապարհվելիս որպես նպատակակետ ընտրիր Աբովյանի կենտրոնը։ Քարտեզում գրիր «Բարեկամության հրապարակ» կամ բացիր այս հղումը։','Coming from Yerevan? Set your destination to Friendship Square in the centre of Abovyan. Search for «Բարեկամության հրապարակ» or follow the link here.'))+
 s(l('Замени Ереван на свой точный адрес отправления. Если едешь общественным транспортом, уточни остановку и время последнего рейса у перевозчика.','Երևանի փոխարեն նշիր քո մեկնակետի ճշգրիտ հասցեն։ Եթե օգտվում ես հանրային տրանսպորտից, փոխադրողից ճշտիր կանգառն ու վերջին երթի ժամը։','Replace Yerevan with your exact starting address. For public transport, check the stop and last departure with the operator.'))+link(arrival,l('Путь из Еревана','Ճանապարհը Երևանից','Directions from Yerevan'))],
 walk:()=>[routeName(),12,s(l('Начни с площади Дружбы. Встань так, чтобы за двумя фигурами памятника было видно небо. Дальше иди к Сурб Ованнес Мкртич. У входа посмотри вверх на резные арки.','Սկսիր Բարեկամության հրապարակից։ Կանգնիր այնպես, որ հուշարձանի երկու կերպարների հետևում տեսնես երկինքը։ Այնուհետև գնա Սուրբ Հովհաննես Մկրտիչ եկեղեցի։ Մուտքի մոտ հայացքդ բարձրացրու դեպի քանդակազարդ կամարները։','Start on Friendship Square. Stand where you can see the two figures of the monument against the sky. Head to Saint John the Baptist Church and look up at the carvings above the entrance.'))+
 '<div class="stops">'+[1,0].map((k,j)=>outside(map(k),'0'+(j+1)+'　'+names[k])).join('')+'</div>'+
 s(l('Это идея прогулки. Перед выходом проверь в картах путь и переходы. Во время службы спроси разрешение на съёмку.','Սա զբոսանքի առաջարկ է։ Ճանապարհ ընկնելուց առաջ քարտեզով ստուգիր ուղին ու անցումները։ Պատարագի ժամանակ լուսանկարելու համար թույլտվություն խնդրիր։','This is a suggested walk. Check the path and crossings on a current map before setting out. Ask before taking photos during a service.'))+link(walkmap,l('Посмотреть путь','Դիտել ճանապարհը','See walking directions'))],
 elar:()=>[storyName(),6,s(l('«Ել, Արա» звучит почти как «Элар». По одному из преданий, царица Шамирам велела жителям звать погибшего царя Ара Прекрасного. Они кричали «Встань, Ара!» Так легенда объясняет название села.','«Ել, Արա»։ Ըստ ավանդության՝ Շամիրամ թագուհին գյուղի բնակիչներին հրամայեց կանչել զոհված Արա Գեղեցիկին։ Ասում են՝ այս երկու բառերից էլ ծնվել է Էլար անունը։','“Rise, Ara.” In one telling, Queen Semiramis asked the villagers to call out to the fallen king Ara the Beautiful. In Armenian their cry, “Yel, Ara”, sounds like Elar. That is how the legend explains the village name.'))+
 s(l('У нынешнего имени другая история. В 1961 году село Элар переименовали в честь армянского писателя Хачатура Абовяна. Через два года Абовян получил статус города.','Այսօրվա անվան պատմությունն այլ է։ 1961 թվականին Էլարը հայ գրող Խաչատուր Աբովյանի պատվին վերանվանվեց Աբովյան։ Երկու տարի անց Աբովյանը ստացավ քաղաքի կարգավիճակ։','The modern name has a different story. In 1961 the village was renamed after the Armenian writer Khachatur Abovian. Two years later Abovyan became a town.'))+
 s(l('Оба имени пригодятся на прогулке. На юго-востоке Абовяна, в Эларе, на холме стоит церковь Сурб Степанос. На фотографии видно, как низко её крыша прячется за деревьями.','Երկու անուններն էլ պետք կգան զբոսանքի ժամանակ։ Աբովյանի հարավ-արևելքում՝ Էլարում, բարձունքի վրա կանգնած է Սուրբ Ստեփանոս եկեղեցին։ Լուսանկարում ցածրիկ տանիքը երևում է ծառերի արանքից։','Both names are still useful on a walk. In Elar, in the southeast of Abovyan, Saint Stepanos Church sits on a rise. Look for the low roof among the trees.'))+
 link(map(2),l('Сурб Степанос на карте','Սուրբ Ստեփանոսը քարտեզի վրա','Find Saint Stepanos'))+'<div class="reference">'+outside('https://en.wikipedia.org/wiki/Abovyan#Etymology',l('Легенда и история названия','Ավանդությունն ու անվան պատմությունը','The legend and the name'))+'</div>'],
 credits:()=>[sources(),0,s(l('Фотографии из Wikimedia Commons. Снимки показаны в кадрировке для сайта. Для каждого доступны оригинал и лицензия.','Լուսանկարները վերցված են Wikimedia Commons-ից։ Դրանք ցուցադրվում են կայքի ձևաչափին համապատասխան։ Հասանելի են բնօրինակներն ու արտոնագրերը։','Photos from Wikimedia Commons, cropped for display on this site. Each entry links to the original and its licence.'))+
 '<div class="credits">'+credits.map(([k,author,license,url])=>'<div>'+outside(url,[names[0],l('Панорама города','Քաղաքի համայնապատկերը','City panorama'),names[1],l('Гора Атис','Հատիս լեռ','Mount Hatis'),names[2],l('Фасад храма','Եկեղեցու ճակատը','Church façade'),l('Гора Ара','Արա լեռ','Mount Ara')][k])+'<div>'+author+' · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/'+license+'/">CC '+license.replace('/',' ').toUpperCase()+'</a></div></div>').join('')+'</div>'+
 '<div class="reference">'+outside('https://armenpress.am/en/article/718746','Armenpress, 14.05.2013')+outside('https://en.wikipedia.org/wiki/Abovyan','Abovyan · Wikipedia')+outside('https://hy.wikipedia.org/wiki/Սուրբ_Ստեփանոս_եկեղեցի_(Աբովյան)','Սուրբ Ստեփանոս · Վիքիպեդիա')+'</div>']
 };
 return Object.hasOwn(parts,id)?parts[id]():null;
}
const credits=/*CREDITS*/[];
function followHash(){
 const id=location.hash.slice(1),data=content(id);
 if(!data){
 const returning=dialog.open;
 if(returning)dialog.close();
 if(cartDialog.open)cartDialog.close();
 if(productDialog.open)productDialog.close();
 const nextPage=id==='shop'||(id==='main'&&inStore);
 if(nextPage!==inStore){
   setView(nextPage);
   const target=nextPage?$('#top'):document.getElementById(id)||$('#top');
   target.scrollIntoView({block:'start',behavior:'instant'});
   if(!returning)focusRegion(nextPage?$('#catalog h1'):target);
 }
 
 const u=new URL(location.href),n=placeKeys.indexOf(u.searchParams.get('place'));
 if(n>=0&&id==='places'&&n!==selected)selectPlace(n);return}
 const [title,img,body]=data;
 dialog.innerHTML=`<button class="circle close" autofocus aria-label="${l('Закрыть','Փակել','Close')}" data-act="close">${ic('close')}</button>
 ${img?pimg(img,'','banner'):''}<div class="reader-body"><h2 id="read-title">${title}</h2>${body}</div>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function closeReader(){
 if(history.state?.abovyan)history.back();
 else { history.replaceState(null,'',location.href.split('#')[0]);dialog.close(); }
}
function menu(el,id,force){
 const open=force??$(id).hidden;$(id).hidden=!open;
 $(el).setAttribute('aria-expanded',String(open));
 if(id==='#mobile')$(el).innerHTML=ic(open?'close':'menu');
}
document.addEventListener('keydown',e=>{
 document.body.classList.add('keys');
 if(e.key==='Escape'&&!$('dialog[open]')){
 if(!$('#options').hidden){menu('#change','#options',false);$('#change').focus()}
 if(!$('#mobile').hidden){menu('#hamb','#mobile',false);$('#hamb').focus()}
 }
});
document.addEventListener('pointerdown',()=>document.body.classList.remove('keys'));
dialog.addEventListener('cancel',e=>{e.preventDefault();closeReader()});
dialog.addEventListener('close',()=>{if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true})});
document.addEventListener('click',e=>{
 let el=e.target.closest('a,button');
 if(!e.target.closest('#langs'))menu('#change','#options',false);
 if(!e.target.closest('#hamb'))menu('#hamb','#mobile',false);
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeReader()}
 if(!el)return;
 if(el.id==='to-top'){e.preventDefault();toTop();return}
 if(el.id==='change'){menu('#change','#options');return}
 if(el.id==='hamb'){menu('#hamb','#mobile');return}
 if(el.hasAttribute('data-lang')){
 lang=+el.dataset.lang;
 const url=new URL(location.href);url.searchParams.set('lang',code());
 if(location.protocol!=='file:')history.replaceState(history.state,'',url);render();$('#change').focus({preventScroll:true});return}
 if(el.hasAttribute('data-place')){const i=+el.dataset.place;{const y=el.getBoundingClientRect().top;selectPlace(i===selected?-1:i);
 const url=new URL(location.href);
 if(selected>=0)url.searchParams.set('place',placeKeys[selected]);else url.searchParams.delete('place');
 url.hash='places'; if(location.protocol!=='file:')history.replaceState(null,'',url);if(innerWidth<851){const top=el.getBoundingClientRect().top;if(top<0||y<0||top>innerHeight*.45)el.scrollIntoView({block:'start'})}}return}
 if(el.dataset.act){
 const act=el.dataset.act;if(act==='close'){closeReader();return}
 if(act==='flip')flipped=!flipped;
 else{card=(card+(act==='prev'?2:1))%3;flipped=false}
 showCard();if(!el.isConnected)$(act==='flip'?'.flip':'.control [data-act=next]').focus({preventScroll:true});return}
 if(el.matches('a[href^="#"]')){
 let hash=el.hash.slice(1);
 if(['walk','visit','credits','elar'].includes(hash)){
 e.preventDefault();lastTrigger=el.closest('#mobile')?$('#hamb'):el;
 history.pushState({abovyan:true,store:inStore},'',el.hash);followHash();
 }else if(dialog.open){dialog.close()}
 }
});
window.addEventListener('hashchange',followHash);
document.addEventListener('focusin',e=>{if(!e.target.closest('#langs'))menu('#change','#options',false)});
render();followHash();
if(!dialog.open&&location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
