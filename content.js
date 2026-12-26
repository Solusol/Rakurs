window.LIMB_CONTENT = {sections:[{id:'text',title:'Текст',pages:[]},{id:'extra',title:'Экстры',pages:[]},{id:'ref',title:'Материалы',pages:[]}],seeds:{},characters:[]};
(function(){
'use strict';
const FROM='wbmw6q51tgb0ybxh',TO='wbmw6jufbg6o5px3',KEY='wsblank1',MARK='limbIntro20261215';
const tags=['AU','Hurt/Comfort','Ангст','Внутренняя гомофобия','Выживание','Драма','Здоровые отношения','Кровь / Травмы','Любовный многоугольник','Обретенные семьи','Повседневность','Постапокалиптика','Слоуберн','Упоминания насилия','Элементы гета','Счастливый финал'];
function redirect(){if(location.hash.split('@')[0]==='#/'+FROM)location.replace('#/'+TO);}
function migrate(){
 if(window.RK_BETA_MODE||!window.LZString)return;
 try{
  const ls=window.localStorage,projects=JSON.parse(ls.getItem('wsblankProjects')||'null');
  if(!projects||projects.cur!=='main')return;
  const lock=JSON.parse(ls.getItem(KEY+'lock')||'null');
  if(lock&&Date.now()-lock.ts<15000)return;
  const raw=ls.getItem(KEY);if(!raw)return;
  const d=JSON.parse(LZString.decompressFromUTF16(raw));
  if(d.workspace&&d.workspace[MARK]){redirect();return;}
  if(!Array.isArray(d.pages)||!d.ins)return;
  const source=d.pages.find(p=>p.id===FROM&&p.title==='Ссылки'),target=d.pages.find(p=>p.id===TO&&p.title==='Лимб');
  if(!source||!target||d.pages.some(p=>p.parent===FROM))return;
  const moved=d.ins['top:'+FROM];if(!Array.isArray(moved)||!moved.length)return;
  const prefix=[
   {id:MARK+'-description',t:'h2',h:'Описание'},
   {id:MARK+'-definition',t:'p',h:'Лимб (от лат. limbus — рубеж, предел, граница).'},
   {id:MARK+'-summary',t:'p',h:'Аномальная зона городского типа, окруженная густым сосновым лесом. Сезонные изменения отсутствуют. В разных частях города регулярно фиксируются т. н. «разломы» — зоны, в которых меняются природные условия (ландшафт, климат, время суток), появляются случайные предметы (в том числе полезные ресурсы) или люди. Попытки покинуть Лимб безуспешны: при выходе за его границы человек неизменно возвращается в то же место.'},
   {id:MARK+'-tags-heading',t:'h2',h:'Метки'},
   {id:MARK+'-tags',t:'list',h:'<ul class="rk-limb-intro-tags">'+tags.map(t=>'<li>'+t+'</li>').join('')+'</ul>'},
   {id:MARK+'-links-heading',t:'h2',h:'Ссылки'}
  ];
  const previous=d.ins['top:'+TO]||[];
  d.ins['top:'+TO]=previous.concat(prefix,moved);
  delete d.ins['top:'+FROM];
  for(const a of Object.values(d.anns||{}))if(a.pid===FROM)a.pid=TO;
  if(d.pageNotes&&d.pageNotes[FROM]){d.pageNotes[TO]=[d.pageNotes[TO],d.pageNotes[FROM]].filter(Boolean).join('\n\n');delete d.pageNotes[FROM];}
  d.pages=d.pages.filter(p=>p.id!==FROM);
  d.workspace=d.workspace||{};
  const order=d.workspace.blockOrder||{};
  for(const k of Object.keys(order))if(Array.isArray(order[k]))order[k]=order[k].filter(id=>id!==FROM);
  delete order[FROM];
  d.workspace[MARK]={from:FROM,to:TO,at:Date.now()};
  d.updated=Date.now();
  ls.setItem(KEY+':before-'+MARK,raw);
  ls.setItem(KEY,LZString.compressToUTF16(JSON.stringify(d)));
  if(window.RK_CLOUD)window.RK_CLOUD.push(KEY,d);
  redirect();
 }catch(error){console.warn('Limb intro migration skipped:',error);}
}
function wrap(cloud){
 if(!cloud||typeof cloud.boot!=='function')return;
 const boot=cloud.boot;
 cloud.boot=function(){const result=boot.apply(this,arguments);return Promise.resolve(result).then(value=>{migrate();return value;});};
}
if(window.RK_CLOUD)wrap(window.RK_CLOUD);
else Object.defineProperty(window,'RK_CLOUD',{configurable:true,set(cloud){Object.defineProperty(window,'RK_CLOUD',{value:cloud,writable:true,configurable:true,enumerable:true});wrap(cloud);}});
const style=document.createElement('style');style.textContent='#view .rk-limb-intro-tags{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:0}#view .rk-limb-intro-tags li{padding:4px 10px;border:1px solid currentColor;border-radius:6px;line-height:1.5;font-size:.9em}';document.head.append(style);
})();
