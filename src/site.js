const $=s=>document.querySelector(s),app=$('#app'),dialog=$('#reader');
const languages=['ru','hy','en'], params=new URLSearchParams(location.search);
let lang=languages.indexOf(params.get('lang')); if(lang<0)lang=0;
const l=(ru,hy,en)=>[ru,hy,en][lang],code=()=>languages[lang];
const ic=(id,cl='')=>'<svg class="i '+cl+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
const outside=(url,label,cl='')=>'<a target="_blank" rel="noopener noreferrer" class="'+cl+'" href="'+url+'">'+label+ic("ext")+'</a>';
const home=()=>l('На главную','Գլխավոր էջ','Home');
const brand=()=>'<a href="#top" class="word" aria-label="Abovyan, '+home()+'"><span><img src="'+media.word+'" alt="ABOVYAN"></span></a>';
const love=(cl='')=>'<span aria-hidden="true" class="love '+cl+'"><img src="'+media.mark+'" alt=""></span>';
const seal=(id)=>`<svg aria-hidden="true" class="seal" viewBox="0 0 160 160">
<defs><path id="ring${id}" d="M80,80 m-55,0 a55,55 0 1,1 110,0 a55,55 0 1,1 -110,0"/><path id="bottom${id}" d="M18 80 A62 62 0 0 0 142 80"/></defs>
<circle cx="80" cy="80" r="77" fill="currentColor"/>
<circle cx="80" cy="80" r="70" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
<circle cx="80" cy="80" r="46" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
<text fill="var(--ink)" font-size="14" font-weight="800" letter-spacing="2.05" text-anchor="middle"><textPath href="#ring${id}" startOffset="25%">ԱԲՈՎՅԱՆ</textPath><textPath href="#bottom${id}" startOffset="50%">ARMENIA</textPath></text>
<g fill="var(--ink)"><circle cx="23" cy="80" r="3.5"/><circle cx="137" cy="80" r="3.5"/></g>
<circle cx="80" cy="80" r="45" fill="var(--paper)"/><g transform="rotate(${id==='main'?13:-10},80,80)"><svg x="48" y="52" width="64" height="56" viewBox="350 399 550 484"><image href="${media.mark}" width="1254" height="1254"/></svg></g></svg>`;
const coords=['40.27589,44.63164','40.277796,44.627247','40.262389,44.628028'];
const map=i=>'https://www.google.com/maps/search/?api=1&query='+coords[i];
const walkmap='https://www.google.com/maps/dir/?api=1&origin='+coords[1]+'&destination='+coords[0]+'&travelmode=walking';
const arrival='https://www.google.com/maps/dir/?api=1&origin=Yerevan%2CArmenia&destination='+coords[1];
let card=0,flipped=false,selected=1,lastTrigger;
function textData(){
const places=l('Места','Վայրեր','Places'),stories=l('Истории','Պատմություններ','Stories'),about=l('О бренде','Ապրանքանիշի մասին','About the brand'),trip=l('Как добраться','Ինչպես հասնել','Getting here');
const labels=[places,stories,about,trip];
const names=[l('Сурб Ованнес Мкртич','Սուրբ Հովհաննես Մկրտիչ','Saint John the Baptist'),l('Площадь Дружбы','Բարեկամության հրապարակ','Friendship Square'),l('Сурб Степанос','Սուրբ Ստեփանոս','Saint Stepanos')];
const local=['Սուրբ Հովհաննես Մկրտիչ','Բարեկամության հրապարակ','Սուրբ Ստեփանոս'];
const details=[l('Подойди к арке и рассмотри, как меняется узор резьбы от одного ряда камней к другому. Церковь Святого Иоанна Крестителя освятили в мае 2013 года.','Մոտեցիր կամարին ու նայիր, թե ինչպես է փոխվում քանդակազարդ նախշը քարի մի շարքից մյուսը։ Եկեղեցին օծվել է 2013 թվականի մայիսին։','Walk up to the arch and follow the carving from one row of stone to the next. The church was consecrated in May 2013.'),
l('Договорись о встрече у памятника на площади. Его легко узнать по двум фигурам, стоящим плечом к плечу. Отсюда можно пройти к церкви Сурб Ованнес Мкртич.','Հրապարակում գտիր երկու կերպարներով հուշարձանը։ Նրանց հետևում շենքեր ու ծառեր են երևում։ Այստեղից կարող ես քայլել դեպի Սուրբ Հովհաննես Մկրտիչ եկեղեցի։','Look for the two figures in the monument, framed by buildings and trees. This square makes a good starting point for a walk to Saint John the Baptist Church.'),
l('В Эларе ищи невысокую церковь с красной крышей. Она стоит на возвышенности рядом с кладбищем. Во дворе сохранились надгробные камни.','Էլարում փնտրիր կարմիր տանիքով փոքրիկ եկեղեցին։ Այն գտնվում է բարձունքի վրա՝ գերեզմանատան հարևանությամբ։ Բակում պահպանվել են տապանաքարեր։','In Elar, look for a small church with a red roof. It stands on a rise next to a cemetery. There are old gravestones in the courtyard.')];
const alt=[l('Резьба на фасаде и купола церкви Святого Иоанна Крестителя','Սուրբ Հովհաննես Մկրտիչ եկեղեցու զարդաքանդակներն ու գմբեթները','Carved façade and domes of Saint John the Baptist Church'),l('Памятник на площади Дружбы','Բարեկամության հրապարակի հուշարձանը','Monument on Friendship Square'),l('Каменная церковь среди деревьев в Эларе','Էլարի քարե եկեղեցին՝ կանաչի մեջ','Stone church among the trees in Elar')];
return {labels,names,details,local,alt};
}
const goMap=()=>l('Открыть на карте','Բացել քարտեզը','View on map'),read=()=>l('Читать историю','Կարդալ պատմությունը','Read the story');
const storyName=()=>l('Как Элар стал Абовяном','Ինչպես Էլարը դարձավ Աբովյան','How Elar became Abovyan');
const routeName=()=>l('Идея для прогулки','Զբոսանքի առաջարկ','A walk to try');
const sources=()=>l('Фото и источники','Լուսանկարներ և աղբյուրներ','Photos and sources');
const headTitle=()=>l(['Абовян.','Целая','вселенная.'],['Աբովյան։','Մի ամբողջ','տիեզերք։'],['Abovyan.','A whole','universe.']);
const placeKeys=['hovhannes','friendship','stepanos'];
if(placeKeys.includes(params.get('place')))selected=placeKeys.indexOf(params.get('place'));
const pimg=(id,alt='',cls='',lazy=false)=>`<img src="${media[id]}" alt="${alt}" class="${cls}" ${lazy?'loading="lazy"':''}>`;
function cityName(name){
 const letter=l('в','վ','v');
 return name.replace(letter,'<span class="sr">'+letter+'</span>'+love('letter'));
}
function render(){
 const {labels}=textData(),titles=headTitle();
 document.title=titles.join(' '); document.documentElement.lang=code();
 const nav=labels.slice(0,3).map((v,i)=>'<a href="#'+['places','stories','brand'][i]+'">'+v+'</a>').join('')+'<a href="#shop" class="shop-link">'+shopName()+'</a>';
 const visit='<a class="btn dark visit" href="#visit">'+labels[3]+ic('ext')+'</a>';
 const menuName=l('Меню','Ցանկ','Menu');
 app.innerHTML=`
 <a class="skip" href="#main">${l('К содержанию','Անցնել բովանդակությանը','Skip to content')}</a>
 <header id="top"><div class="wrap head">${brand()}
 <nav aria-label="${menuName}">${nav}</nav>
 <div class="tools">
 <div id="langs"><button id="change" aria-expanded="false" aria-controls="options" aria-label="${l('Изменить язык','Փոխել լեզուն','Change language')}">${ic('globe')} ${code().toUpperCase()} ${ic('next')}</button>
 <div hidden id="options">${[1,2,0].map(i=>`<button data-lang="${i}" lang="${languages[i]}" ${i==lang?'aria-current="true"':''}>${['Русский','Հայերեն','English'][i]}</button>`).join('')}</div></div>
 <button class="bag-trigger" aria-haspopup="dialog" aria-controls="cart" data-cart>${ic('bag')}<span class="bag-text">${cartName()}</span><span class="bag-count" hidden></span></button>
 ${visit}<button id="hamb" aria-expanded="false" aria-label="${menuName}" aria-controls="mobile">${ic('menu')}</button></div></div>
 <nav hidden id="mobile" aria-label="${menuName}">${nav}${visit}</nav></header>
 <main id="main"><div id="city">
 <section class="hero wrap">
 <div class="copy">
 <h1 aria-label="${titles.join(' ')}"><span class="city-name" aria-hidden="true">${cityName(titles[0])}</span> <span>${titles[1]}</span> <span class="last">${titles[2]}<svg viewBox="0 0 490 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 19C137 5 346-7 483 10Q492 12 487 14C309 6 187 10 7 24Z"/></svg></span></h1>
 <p>${l('Загляни на площадь Дружбы, найди храм из розового туфа и узнай, как Элар стал Абовяном.','Բարեկամության հրապարակից քայլիր դեպի վարդագույն տուֆից կառուցված եկեղեցին։ Հետո այցելիր Էլար, որտեղից սկսվեց քաղաքը։','Walk from Friendship Square to a church of pink tuff. Then explore Elar, the village where the city began.')}</p>
 <a class="btn mainbtn" href="#places">${l('Выбрать место','Ընտրել վայր','Choose a place')}${ic('arrow','down')}</a>
 </div>
 <div class="gallery" role="group" aria-label="${l('Открытки из Абовяна','Բացիկներ Աբովյանից','Postcards from Abovyan')}">
 <div class="scene"></div><div class="control"><button class="circle" data-act="prev" aria-label="${l('Предыдущая открытка','Նախորդ բացիկը','Previous postcard')}">${ic('arrow','back')}</button><div id="counter"></div><button class="circle" data-act="next" aria-label="${l('Следующая открытка','Հաջորդ բացիկը','Next postcard')}">${ic('arrow')}</button>
 <button class="flip" data-act="flip"></button></div><div class="sr" aria-live="polite" id="notice"></div></div>
 </section>
 <section id="places"><div class="wrap"><div class="secthead"><h2>${l('Куда пойти в Абовяне','Ո՞ւր գնալ','Places to explore')}</h2>
 <a class="route" href="#walk">${ic('walk')}${routeName()}${ic('ext')}</a></div>
 <div class="placegrid"><div class="feature"></div>
 <div class="list">${[1,0,2].map((id,j)=>`<div class="place"><h3><button data-place="${id}" aria-expanded="false" aria-controls="place-${id}"><span class="idx">0${j+1}</span><span>${textData().names[id]}</span><span class="sign" aria-hidden="true"></span></button></h3><div hidden id="place-${id}" class="detail"></div></div>`).join('')}</div>
 </div></div></section>
 <section id="stories" class="wrap"><div class="storypic">${pimg(2,l('Зимний Абовян на фоне горы Ара','Ձմեռային Աբովյանը՝ Արա լեռան ֆոնին','Abovyan in winter, with Mount Ara behind the city'),'',true)}</div>
 <div><div class="tag"><i></i>${l('Истории города','Քաղաքի պատմությունները','City stories')}</div><h2>${storyName()}</h2>
 <p>${l('По легенде, в названии села Элар спрятаны два слова. С их помощью царица Шамирам надеялась вернуть к жизни Ара Прекрасного.','Քաղաքի հին անվան մասին մի ավանդություն կա։ Այն սկսվում է Արա թագավորին ուղղված երկու բառից։','A legend about the old village name turns on two short words addressed to King Ara.')}</p>
 <a class="inline" href="#elar">${read()}${ic('arrow')}</a></div></section>
 <section id="brand"><div class="wrap"><div><div class="tag">${labels[2]}</div><h2>${l('У каждого свой Абовян','Ամեն մեկի Աբովյանը','Everyone has an Abovyan')}</h2><p>${l('Для кого-то это партия в нарды во дворе. Для кого-то первый вид на Атис с балкона. Сердце на открытке объединяет эти маленькие личные истории.','Մեկի համար Աբովյանը բակում նարդի խաղալն է, մյուսի համար՝ պատշգամբից առաջին անգամ երևացող Հատիսը։ Բացիկի սիրտը միավորում է այս փոքրիկ պատմությունները։','For one person it’s a game of backgammon in the courtyard. For someone else it’s a first glimpse of Mount Hatis from a balcony. The heart on each postcard brings these small stories together.')}</p>
</div><div class="footerart" aria-hidden="true">${seal('foot')}</div></div></section>
 </div><section class="wrap" id="catalog" hidden></section>
 </main><footer><div class="wrap">
 <section id="contact" aria-labelledby="contact-heading">
 <h2 id="contact-heading">${l('Связаться с нами','Կապ մեզ հետ','Contact us')}</h2>
 <a href="https://www.instagram.com/abovyan.space/" target="_blank" rel="noopener noreferrer">
 <svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.25"/><circle cx="17.6" cy="6.5" r="1.1" stroke="none" fill="currentColor"/></svg>
 <span class="sr">Instagram </span>@abovyan.space ${ic('ext')}</a>
 </section>
 <a href="#credits">${sources()}</a><a href="#top" id="to-top">${l('Наверх','Վերև','Back to top')}${ic('arrow','up')}</a></div></footer>`;
 showCard();selectPlace(selected);setView(inStore);
}
function showCard(){
 const {names,details,alt}=textData();
 const btn=l('Перевернуть','Շրջել','Turn over'),back=l('К фото','Դեպի նկարը','Show photo');
 const prev=card===0?[20,l('Привет из Абовяна!','Ողջույն Աբովյանից','Hello from Abovyan!')]:card===1?[4,l('Гора Атис','Հատիս լեռ','Mount Hatis')]:[10,l('Из Абовяна','Աբովյանից','From Abovyan')];
 const description=card===0?l('Сурб Ованнес Мкртич в солнечный день','Սուրբ Հովհաննես Մկրտիչն արևոտ օրով','Saint John the Baptist Church on a sunny day'):alt[card];
 $('.scene').classList.toggle('turned',flipped);
 $('.scene').innerHTML=`<div class="paper">${flipped?`<article class="note"><small>ԱԲՈՎՅԱՆ &nbsp; / &nbsp; ARMENIA</small><div class="backstamp">${seal('back')}</div><h3>${names[card]}</h3><p>${details[card]}</p>${outside(map(card),goMap(),'inline')}</article>`:`<button class="mainpic" data-act="flip" aria-label="${btn}. ${names[card]}">${pimg([10,214,6][card],description)}</button>`}</div>
 ${!flipped?`<button class="polaroid" data-act="next" aria-label="${l('Следующая открытка','Հաջորդ բացիկը','Next postcard')}">${pimg(prev[0])}<span>${prev[1]}</span></button>
 <div class="postmark">${seal('main')}</div>
 <svg class="waves" viewBox="0 0 146 70" aria-hidden="true">${[0,11,22,33].map(y=>`<path d="M3 ${18+y}c27 -25 41 20 73 0s42 12 67 0"/>`).join('')}</svg>`:''}`;
 $('#counter').innerHTML='0'+(card+1)+'<span>/</span>03'; $('.flip').innerHTML=ic('flip')+(flipped?back:btn);
 $('#notice').textContent=(card+1)+'/3. '+names[card]+(flipped?'. '+details[card]:'');
}
function selectPlace(i){
 selected=i;
 const {names,details,local,alt}=textData(); const pic=pimg([12,214,6][i]||20,alt[i]||l('Абовян','Աբովյան','Abovyan'),'',true);
 $('.feature').innerHTML=pic;
 document.querySelectorAll('[data-place]').forEach(b=>{
 let id=+b.dataset.place,active=id===i;
 const panel=$('#place-'+id);
 b.setAttribute('aria-expanded',String(active));
 panel.hidden=!active;
 panel.innerHTML=active?`<div class="compactpic">${pic}</div>${lang!==1?'<div class="armenian" lang="hy">'+local[i]+'</div>':''}<p>${details[i]}</p>${outside(map(i),goMap(),'inline')}`:'';
 });
}
