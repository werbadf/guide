'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const main=$('main'), dialog=$('#demo'), box=$('#searchBox'), query=$('#query'), results=$('#results');
const paths={
  search:'M21 21l-5-5 M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0Z',
  moon:'M20.7 14a9 9 0 0 1-10.8-11 9.2 9.2 0 1 0 10.8 11Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5',
  book:'M12 5Q8 2 2 4v15q5-2 10 1 5-3 10-1V4q-6-2-10 1Zm0 0v15',
  rocket:'M13.5 6.5 17 10m-9 5-2 1-3-3 5-4 3 .3M9 16l-1 2 3 3 4-5-.3-3M8 14l2 2c5-1 12-9 11-13-5-1-12 5-13 11ZM5.5 18.5 3 21m13-13 0 0',
  play:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM10 8l6 4-6 4Z',
  close:'M6 6l12 12M6 18 18 6',
  copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM16 5V4q0-1-2-1H5q-2 0-2 2v9q0 2 2 2h.3',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v5m0-9v.15',
  alert:'M10.3 4Q12 .8 13.7 4L22 18q1.6 3-2 3H4Q.4 21 2 18ZM12 9v5m0 3v.2',
  plus:'M5 12h14M12 5v14',
  print:'M6 9V3h12v6M6 18H4q-2 0-2-2v-5q0-2 2-2h16q2 0 2 2v5q0 2-2 2h-2M6 14h12v7H6Zm12-2h.1',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  check:'M4 13l5 5L20 6',
  shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6'
};
const svg=key=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
function icons(root=document){root.querySelectorAll('[data-icon]').forEach(node=>{node.insertAdjacentHTML('afterbegin',svg(node.dataset.icon));node.removeAttribute('data-icon')})}
const art=(c,cls='',lazy=false)=>'<img class="'+cls+'" src="'+(window.guideImages?.[c.id]||'images/'+c.id+'.webp')+'" alt="'+c.alt+'" '+(lazy?'loading="lazy"':'fetchpriority="high"')+'>';
const hero={id:'hero',alt:'Стеклянный щит с бумажным самолётиком над заснеженными вершинами'};
const readAll='<a class="read" href="#all" data-icon="book">Читать целиком</a>';
const printButton='<button class="read" data-action="print" data-icon="print">Печать / PDF</button>';
function home(){return `
<section class="hero">
${art(hero)}
<div class="intro">
<div class="eyebrow" data-icon="book">Руководство владельца</div>
<h1>Защита каналов<br>и групп в <em>Telegram</em></h1>
<p>Настройте TelegramGuard, назначьте администраторов и включите защиту от спама и рейдов.</p>
<div class="heroButtons"><a class="btn primary" href="#launch" data-icon="rocket">Быстрый старт</a><button class="btn light" data-action="demo" data-icon="play">Демо панели</button></div>
</div></section>
<section class="directory"><div class="sectionHead"><h2>Разделы руководства</h2>${readAll}</div>
<div class="grid">${chapters.map((c,i)=>`<a href="#${c.id}" class="card"><div>${art(c,'',i>2)}</div><section><h3>${c.name}</h3><p>${c.desc}</p></section></a>`).join('')}</div></section>
<section class="homeFaq"><div class="sectionHead"><h2>Частые вопросы</h2><a class="read" href="#faq">Все вопросы</a></div>${questions(3)}</section>`;}
function questions(n=faq.length){return '<div class="questions">'+faq.slice(0,n).map(f=>'<details id="faq-'+f.id+'"><summary>'+f.name+svg('plus')+'</summary><div>'+f.body+'</div></details>').join('')+'</div>'}
function chapter(c,all=false){
 const idx=chapters.indexOf(c), tag=all?'h2':'h1', sub=all?'h3':'h2';
 return `<article id="${c.id}-chapter" class="chapter">
 <div class="eyebrow">Раздел 0${idx+1} из 06</div>
 <${tag}>${c.name}</${tag}>
 ${art(c,'cover',false)}
 ${all?'':'<div class="mobileToc">'+c.topics.map(t=>'<a href="#'+c.id+'/'+t.id+'">'+t.name+'</a>').join('')+'</div>'}
 ${c.topics.map(t=>`<section class="topic" id="${c.id}-${t.id}"><${sub}>${t.name}</${sub}>${t.body}</section>`).join('')}
 </article>`;
}
const titleRow=(name,action='')=>'<div class="sectionHead"><h1>'+name+'</h1>'+action+'</div>';
function commandsPage(){
return '<p>Четыре команды работают в личном чате с ботом. Остальные строки отправляйте, когда панель попросит ввести значение.</p>'+
commands.map(([cmd,txt,link],i)=>(i===0?'<h2>Команды в личном чате</h2>':i===4?'<h2>Примеры ввода в панели</h2><p>Перед отправкой замените вымышленные номера чата и сообщений на свои. Проверьте срок и причину наказания.</p>':'')+'<section id="commands-'+i+'">'+block(cmd,'<a href="#'+link+'">'+txt+'</a>')+'</section>').join('');
}
function crumbs(active){return '<div class="crumbs"><a href="#home" data-icon="grid">Руководство</a><span>/</span>'+active+'</div>'}
function side(current){
 return '<aside class="contents"><div class="eyebrow" data-icon="list">Содержание</div>'+chapters.map(c=>'<a class="tocName '+(c===current?'selected':'')+'" href="#'+c.id+'">'+c.name+'</a>'+(current===c?'<div class="topics">'+c.topics.map(t=>'<a class="tocTopic" href="#'+c.id+'/'+t.id+'">'+t.name+'</a>').join('')+'</div>':'')).join('')+readAll+'</aside>';
}
function page(key){
 const item=chapters.find(c=>c.id===key);
 if(item){
 const next=chapters[chapters.indexOf(item)+1];
 return crumbs(item.name)+'<div class="layout">'+side(item)+'<div class="reader">'+chapter(item)+'<div class="next"><a href="#home" data-icon="grid">Все разделы</a>'+(next?'<a class="btn primary" href="#'+next.id+'">'+next.name+'</a>':'<a class="btn primary" href="#faq">Частые вопросы</a>')+'</div></div></div>';
 }
 if(key==='commands')return crumbs('Команды')+'<div class="reader solo">'+titleRow('Команды и примеры')+commandsPage()+'</div>';
 if(key==='faq')return crumbs('Вопросы')+'<div class="reader solo">'+titleRow('Частые вопросы')+questions()+'</div>';
 if(key==='all')return crumbs('Полная версия')+'<div class="reader solo full">'+titleRow('TelegramGuard v4',printButton)+'<p class="subtitle">Руководство владельца по защите каналов и групп в Telegram</p>'+art(hero,'cover')+'<div class="index">'+chapters.map((c,i)=>'<a href="#all/'+c.id+'">0'+(i+1)+' &nbsp; '+c.name+'</a>').join('')+'<a href="#all/commands">07 &nbsp; Команды и примеры</a><a href="#all/faq">08 &nbsp; Частые вопросы</a></div>'+chapters.map(c=>chapter(c,true)).join('')+'<section id="all-commands"><h2>Команды и примеры</h2>'+commandsPage()+'</section><section id="all-faq"><h2>Частые вопросы</h2>'+questions()+'</section></div>';
 return home();
}
let currentKey='';
function route(){
 const [raw,part]=location.hash.slice(1).split('/'), key=['home','commands','faq','all',...chapters.map(c=>c.id)].includes(raw)?raw:'home';
 if(raw==='content'){main.focus();return;}
 if(box.open)box.close();if(dialog.open)dialog.close();
 if(currentKey!==key){
 currentKey=key; main.innerHTML=page(key);icons(main);
 document.title=(key==='home'?'Руководство владельца':main.querySelector('h1')?.textContent)+' · TelegramGuard v4';
 const nav=['faq','commands'].includes(key)?key:'home';
 $$('nav a').forEach(el=>{if(el.hash==='#'+nav)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 }
 let target=part&&document.getElementById(key+'-'+part);
 if(key==='all'&&chapters.some(c=>c.id===part))target=document.getElementById(part+'-chapter');
 if(target?.tagName==='DETAILS')target.open=true;
 $$('.tocTopic').forEach(link=>link.classList.toggle('focus',link.hash===location.hash));
 if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}
 else {main.focus({preventScroll:true});window.scrollTo(0,0)}
}
function theme(){
 const dark=document.documentElement.dataset.theme==='dark',toggle=$('.theme');
 toggle.innerHTML=svg(dark?'sun':'moon');
 toggle.title=dark?'Светлая тема':'Тёмная тема';toggle.setAttribute('aria-label',toggle.title);
}
$('.theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('tgGuideTheme',t)}catch{}theme()};
function plain(html){const div=document.createElement('div');div.innerHTML=html;return div.innerText||div.textContent}
const normalize=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9@/]+/gi,' ').trim();
const searchIndex=[
...chapters.flatMap(c=>c.topics.map(t=>[c.id+'/'+t.id,t.name,c.name,plain(t.body)])),
...faq.map(t=>['faq/'+t.id,t.name,'Частые вопросы',plain(t.body)]),
...commands.map(([cmd,name],i)=>['commands/'+i,cmd,'Команды · '+name,name])];
function search(){
 let words=normalize(query.value).split(/\s+/).filter(Boolean);
 let matches=searchIndex.map(([url,name,topic,desc])=>{
 const rank=words.map(w=>normalize(name).includes(w)?8:normalize(topic).includes(w)?4:normalize(desc).includes(w)?1:0);
 return {url,name,topic,score:rank.includes(0)?0:rank.reduce((a,b)=>a+b,0)}
 }).filter(m=>!words.length?['launch/connect','protection/limits','faq/demote','admins/shifts','launch/vps','stats/backup'].includes(m.url):m.score>0).sort((a,b)=>b.score-a.score);
 results.innerHTML='<div class="searchLabel">'+(words.length?'Результаты · '+matches.length:'Популярные темы')+'</div>'+matches.map(m=>'<a href="#'+m.url+'"><b>'+esc(m.name)+'</b><small>'+esc(m.topic)+'</small></a>').join('')+(matches.length?'':'<p>Совпадений нет. Попробуйте «лимиты», «права» или «VPS».</p>');results.scrollTop=0;
}
function find(){if(dialog.open)return;query.value='';box.showModal();search();query.focus()}
$('#find').onclick=find;query.oninput=search;
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')return;
 if(box.open){
 const links=[...results.querySelectorAll('a')],index=links.indexOf(document.activeElement);
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const next=index+(e.key==='ArrowDown'?1:-1);(links[next]||query).focus()}
 if(e.key==='Enter'&&document.activeElement===query)links[0]?.click();
 return;
 }
 if((e.key==='/'&&!e.ctrlKey&&!e.metaKey)||((e.metaKey||e.ctrlKey)&&e.code==='KeyK')){e.preventDefault();find()}
});
let count=0,limit=2,dry=true,author='hidden';
function showDemo(step='begin'){
 if(step==='begin'){limit=2;count=0;dry=true;author='hidden'}
 const btn=(name,id,active=false)=>'<button data-demo="'+id+'" class="'+(active?'active':'')+'">'+name+'</button>';
 const link=(name,id)=>'<a href="#'+id+'">'+name+'</a>';
 const back=step==='begin'?'':btn('Начать заново','begin');
 const labels=[['Права бота','launch/connect'],['Администраторы','admins'],['Списки','moderation/lists'],['Журнал','stats/log']];
 let text='',controls='',tip='',output='';
 if(step==='begin'){
 text='<b>Ваши сообщества</b>Выберите канал, чтобы настроить защиту.';
 controls=btn('Горный вестник · канал','card',true);
 tip='Пройдите настройку лимита повторов и проверьте, как бот реагирует на одинаковые посты.';
 }else if(step==='card'){
 text='<b>Горный вестник</b>Канал подключён. Все нужные разрешения выданы.';
 controls=btn('Защита','protection',true)+'<div class="twos">'+labels.map(([l,id])=>link(l,id)).join('')+'</div>';
 tip='Откройте «Защита». Другие кнопки ведут в соответствующие разделы руководства.';
 }else if(step==='protection'){
 text='<b>Защита</b>Автоматизация включена. Защита от спама и повторов работает.';
 controls=btn('Тестовый режим · '+(dry?'вкл':'выкл'),'switch')+btn('Лимиты','limits',true)+btn('Назад','card');
 tip='Выберите «Лимиты». Можно оставить тестовый режим или выключить его в учебном примере.';
 }else if(step==='switch'){
 text='<b>Подтверждение</b>'+(dry?'Выключить тестовый режим? В рабочем чате это запустило бы реальные меры.':'Включить тестовый режим?');
 controls=btn('Подтвердить','toggle',true)+btn('Отменить','protection');
 tip='Здесь переключатель меняет только учебный пример.';
 }else if(step==='limits'){
 text='<b>Лимиты</b>Выберите проверку, для которой хотите изменить порог.';
 controls=btn('Повторы · '+limit+'/30','repeats',true)+btn('Назад','protection');
 tip='Выберите «Повторы». В этом примере серия длится меньше 30 секунд.';
 }else if(step==='repeats'){
 text='<b>Повторы</b>Сколько одинаковых сообщений разрешить за 30 секунд?';
 controls=btn('2/30','two',true)+btn('4/30','four')+btn('Назад','limits');
 tip='В настоящем боте значения отправляют одной строкой. Здесь выберите один из примеров.';
 }else{
 const hit=count>limit,known=author==='known';
 text='<b>Проверка публикаций</b>'+(dry?'Тестовый режим включён':'Тестовый режим выключен')+' · '+limit+'/30';
 output='<div class="sample"><span>«Скидка только сегодня!»</span><strong>'+count+' из '+(limit+1)+'</strong></div><div class="dots">'+Array.from({length:limit+1},(_,i)=>'<i class="'+(i<count?'filled':'')+'"></i>').join('')+'</div>';
 if(hit){
 text='<b>Порог превышен</b>'+(dry?'В журнале появится тестовая запись. Права и сообщения останутся без изменений.':known?'Бот добавит администратора в локальный чёрный список и запросит снятие прав, бессрочный бан и удаление серии.':'Бот запросит удаление серии и снятие прав у всех доступных незащищённых администраторов канала. Автовыдача встанет на паузу. Персонального бана не будет.');
 controls=btn('Повторить проверку','reset',true)+btn(dry?'Проверить без тестового режима':'Включить тестовый режим','again')+link('Разобрать результат','protection/'+(dry?'modules':known?'known':'anonymous'));
 tip='Смените режим или автора и сравните результаты.';
 }else{
 controls='<div class="twos">'+btn('От канала','hidden',!known)+btn('От админа','known',known)+'</div>'+btn('Добавить такой же пост','post',true)+btn('Изменить настройки','protection');
 tip='Выберите автора и добавьте '+(limit+1)+' одинаковых поста. Смена автора начинает серию заново.';
 }
 }
 dialog.innerHTML='<div class="demoBar"><div><b>Демо панели</b><small>Без подключения к Telegram</small></div><button data-action="close" class="icon" aria-label="Закрыть">'+svg('close')+'</button></div><div class="chat"><div class="bubble" aria-live="polite"><span>TelegramGuard</span>'+text+output+'</div><div class="choices">'+controls+'</div></div><div class="demoHelp"><p>'+tip+'</p>'+back+'</div>';
 if(!dialog.open)dialog.showModal();
}
function runDemo(id){
 if(id==='toggle'){dry=!dry;id='protection'}
 if(['two','four'].includes(id)){limit=id==='two'?2:4;id='reset'}
 if(['hidden','known'].includes(id)){author=id;id='reset'}
 if(id==='again'){dry=!dry;id='reset'}
 if(id==='reset')count=0;
 if(id==='post')count++;
 showDemo(id);
}
let timeout;
function toast(message){const el=$('#toast');clearTimeout(timeout);el.textContent=message;el.classList.add('visible');timeout=setTimeout(()=>el.classList.remove('visible'),2200)}
async function copyCode(el){
 const code=el.closest('.snippet').querySelector('code');
 try{await navigator.clipboard.writeText(code.textContent);toast('Скопировано')}
 catch{const range=document.createRange(),sel=window.getSelection();range.selectNodeContents(code);sel.removeAllRanges();sel.addRange(range);
 try{if(document.execCommand('copy')){sel.removeAllRanges();toast('Скопировано');return}}catch{}
 toast('Текст выделен. Нажмите Ctrl+C')}
}
document.addEventListener('click',e=>{
 const target=e.target.closest('a,button');
 if(e.target.matches('dialog')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}
 if(!target)return;
 if(target.dataset.demo){runDemo(target.dataset.demo);return}
 const a=target.dataset.action;
 if(a==='demo')showDemo();
 if(a==='close')target.closest('dialog').close();
 if(a==='copy')copyCode(target);
 if(a==='print')window.print();
 if(target.matches('a[href^="#"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
  target.closest('dialog')?.close();
  if(target.hash===location.hash){e.preventDefault();route()}
 }
});
let wasClosed=[];
window.addEventListener('beforeprint',()=>{wasClosed=$$('details:not([open])');wasClosed.forEach(d=>d.open=true)});
window.addEventListener('afterprint',()=>wasClosed.forEach(d=>d.open=false));
window.addEventListener('hashchange',route);
if('scrollRestoration' in history)history.scrollRestoration='manual';
icons();theme();route();
