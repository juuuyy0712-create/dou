/* Interactive curriculum extension for the existing Doubao island. The original pet state,
   English, lower-term banks, audio and navigation are kept intact. */
(()=>{
const isRevised=u=>u?.revised===true;
state.bookLesson=state.bookLesson||{};
state.r22Rewarded=state.r22Rewarded||{};
let freshRound=new Set();
// Map a learner's previous school-progress selection to the corresponding new unit;
// preserve the old records, but do not equate old question IDs with new ones.
for(const [sub,mapping] of Object.entries({cn:{1:0,2:1,3:2,4:4,5:5,6:6,7:7,8:8},math:{1:0,2:0,3:1,4:3,5:2,6:4,7:4,8:5,9:6}})){
 let k=sub+'_up',old=state.bookCurrent[k],m=String(old||'').match(/^book_(cn|math)_up_(\d+)$/);
 if(m&&mapping[m[2]]!==undefined){let id='book_'+sub+'_up_r22_'+mapping[m[2]];if(bookById[id]){state.bookCurrent[k]=id;state.bookOpen[id]=true}}
}
save();

const originalBookQueue=bookQueue, originalTrail=renderTrail, originalRenderQ=renderQ, originalFinish=finishBookRound;
function activeLesson(u){
 const selected=state.bookLesson[u.id];if(selected&&u.points.some(p=>p.name===selected))return selected;
 let p=u.play,c=state.bookCoverage;return u.points.find(pt=>p.some(q=>q.lessonName===pt.name&&!c[q.id]))?.name||
 u.points.find(pt=>p.some(q=>q.lessonName===pt.name&&c[q.id]<2))?.name||u.points[0]?.name;
}
bookQueue=function(id){
 let u=bookById[id];if(!isRevised(u)){freshRound=new Set();return originalBookQueue(id);}
 let c=state.bookCoverage,chosen=activeLesson(u),pool=u.play.filter(q=>q.lessonName===chosen),prev=new Set(queue.map(q=>q.id));
 // New exercises before corrected exercises; after coverage, rotate the older attempts.
 let out=shuffle(pool).sort((a,b)=>(c[a.id]||0)-(c[b.id]||0)||Number(prev.has(a.id))-Number(prev.has(b.id))||(rec(a.id).last||0)-(rec(b.id).last||0)).slice(0,5);
 freshRound=new Set(out.filter(q=>(c[q.id]||0)<2&&!state.r22Rewarded[q.id]).map(q=>q.id));return out;
};
finishBookRound=function(){
 let curr=queue.filter(q=>isRevised(bookById[q.bookUnit]));
 let candidate=curr.filter(q=>freshRound.has(q.id)&&state.bookCoverage[q.id]===2);
 let reward=activeLevel&&curr.length&&candidate.length>=Math.min(3,curr.length)?1:0;
 if(reward){candidate.forEach(q=>{state.r22Rewarded[q.id]=true});state.stars+=reward;save()}
 originalFinish();if(reward){$('levelPrize').textContent+=' 本轮新掌握奖励 +1 ⭐';$('stars').textContent=wallet()}
};
function label(u){return u.num===0?u.title:'第'+u.num+'单元 · '+u.title}
renderTrail=function(){
 originalTrail();if(!isBookIsland())return;let u=currentBook();if(!u)return;
 const heading=$('adventureHead'),p=heading.querySelector('.grow p');
 if(p)p.textContent=isRevised(u)?(island==='math'?'人教版 · 2022课标修订 · 上册同步':'统编版 · 2022课标修订 · 上册同步'):'原下册练习库（暂未核对新版教材）';
 if(!isRevised(u))return;
 const nav=document.createElement('div');nav.className='r22LessonNav';
 const row=document.createElement('div');row.className='r22LessonRow';
 const lab=document.createElement('label');lab.textContent='课时';
 const sel=document.createElement('select');sel.setAttribute('aria-label','选择课时');
 const current=activeLesson(u),c=state.bookCoverage,group=u.play.filter(q=>q.lessonName===current);
 const auto=document.createElement('option');auto.value='';auto.textContent='自动按教材顺序推进';sel.append(auto);
 u.points.forEach(pt=>{const op=document.createElement('option');op.value=pt.name;let qs=u.play.filter(q=>q.lessonName===pt.name);op.textContent=pt.name+' · '+qs.filter(q=>c[q.id]===2).length+'/'+qs.length;sel.append(op)});
 sel.value=state.bookLesson[u.id]||'';sel.onchange=()=>{state.bookLesson[u.id]=sel.value;save();home()};
 lab.append(sel);row.append(lab);
 const go=document.createElement('button');go.className='primary';go.textContent='开始本课';go.onclick=()=>{state.bookOpen[u.id]=true;save();launchLevel(levelSets[island].findIndex(l=>l[0]===u.id))};row.append(go);
 if(island==='cn'){
   let charsForLesson=u.writeChars?.[current]||[],allWrite=Object.values(u.writeChars||{}).flat();
   if(allWrite.length){const write=document.createElement('button');write.className='secondary';write.textContent=charsForLesson.length?'✏️ 本课写字（'+charsForLesson.length+'字）':'✏️ 本单元写字（'+allWrite.length+'字）';
    write.onclick=()=>{chars=charsForLesson.length?charsForLesson.slice():allWrite.slice();ci=0;show('practice');renderWrite()};row.append(write)}
 }
 const desc=document.createElement('div');desc.className='r22Current';desc.textContent=label(u)+' / '+current+' · 独立答对 '+group.filter(q=>c[q.id]===2).length+'/'+group.length+' 题';
 const track=document.createElement('div');track.className='r22LessonTrack';let fill=document.createElement('i');fill.style.width=(group.length?100*group.filter(q=>c[q.id]===2).length/group.length:0)+'%';track.append(fill);
 nav.append(row,desc,track);heading.append(nav);
};
const group=(n,icon,cl='',buttons=true)=>{
 const el=document.createElement('div');el.className='r22Objects '+cl;for(let i=0;i<n;i++){
  const b=document.createElement(buttons?'button':'span');b.type='button';b.className='r22Token';b.textContent=icon;if(buttons){b.setAttribute('aria-label','物体 '+(i+1));b.onclick=()=>{b.classList.toggle('marked');playFX('tap')}}el.append(b)
 }return el;
};
function box(title,...nodes){const el=document.createElement('div');el.className='r22Group';if(title){const t=document.createElement('div');t.className='r22Label';t.textContent=title;el.append(t)}el.append(...nodes);return el}
function txt(s,cls='r22Caption'){let t=document.createElement('div');t.className=cls;t.textContent=s;return t}
function cookie(pink=false){let e=document.createElement('span');e.className='cookie r22Cookie'+(pink?' pink':'');e.textContent='★';return e}
function shape(s){let e=document.createElement('span');e.className='r22Shape '+({'正方体':'cube','长方体':'cuboid','圆柱':'cylinder','球':'sphere'}[s]||'cube');e.setAttribute('aria-hidden','true');return e}
function tray(n,pink=0){let t=document.createElement('div');t.className='r22Tray';for(let i=0;i<10;i++){let cell=document.createElement('div');cell.className='r22Slot';if(i<n+pink)cell.append(cookie(i>=n));else cell.classList.add('empty');t.append(cell)}return t}
function bindMove(el,target,fn){
 let origin=null;el.addEventListener('pointerdown',e=>{origin={x:e.clientX,y:e.clientY};try{el.setPointerCapture(e.pointerId)}catch(_){}});el.addEventListener('pointercancel',()=>{origin=null;el.style.transform=''});el.addEventListener('pointermove',e=>{if(!origin)return;let dx=e.clientX-origin.x,dy=e.clientY-origin.y;if(Math.hypot(dx,dy)>6)el.style.transform='translate('+dx+'px,'+dy+'px) scale(1.04)';});
 el.addEventListener('pointerup',e=>{if(!origin)return;let moved=Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>8,r=target().getBoundingClientRect();origin=null;el.style.transform='';if(moved){e.preventDefault();el.dataset.dragged='1';if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)fn();setTimeout(()=>delete el.dataset.dragged,300)}});
 el.onclick=()=>{if(!el.dataset.dragged)fn()};
}
function lockChoices(lock){$('choices').querySelectorAll('button').forEach(b=>b.disabled=lock)}
function renderVisual(q){
 const old=$('r22Visual');if(old)old.remove();$('choices').classList.remove('hidden');
 if(!q.visual)return;
 const v=q.visual,root=document.createElement('div');root.id='r22Visual';root.className='r22Visual';$('question').after(root);
 const add=(...nodes)=>root.append(...nodes);
 if(v.kind==='pinyinCard'||v.kind==='hanziCard'){
   const card=txt(v.target||v.char,'r22CharCard');add(card);return
 }
 if(v.kind==='count'){
   let g=group(v.n,v.icon);add(box('一个一个点，不重复也不漏掉。',g));if(v.n===0)g.append(txt('空空的'));
 }
 if(v.kind==='compare'){let left=box('左边',group(v.a,v.icon)),right=box('右边',group(v.b,v.icon));let row=document.createElement('div');row.className='r22Row';row.append(left,txt('？','r22MathSymbol'),right);add(row,txt('把两边的物体一一对应，再比较。'))}
 if(v.kind==='ordinal'){
   $('choices').classList.add('hidden');const line=document.createElement('div');line.className='r22Ordinal';for(let i=0;i<v.n;i++){let b=document.createElement('button');b.className='r22Token choice';b.type='button';b.textContent=v.icon;b.setAttribute('aria-label','从左边数第'+(i+1)+'个物体');b.onclick=()=>{let k=v.fromRight?v.n-i:i+1;answer(k===v.k?q.a:-2,b)};line.append(b)}add(txt(v.fromRight?'从右边开始数 ←':'从左边开始数 →'),line);
 }
 if(v.kind==='split'){
   let moved=0,row=document.createElement('div');row.className='r22Row';const left=box('左篮'),right=box('右篮');row.append(left,right);const prompt=txt('把 '+v.a+' 颗星星放进左篮，数一数右篮还剩多少。');add(prompt,row);lockChoices(true);
   const draw=()=>{left.replaceChildren(txt('左篮 · '+moved,'r22Label'),group(moved,'⭐','',false));right.replaceChildren(txt('右篮','r22Label'));let pool=document.createElement('div');pool.className='r22Objects';for(let i=0;i<v.n-moved;i++){let b=document.createElement('button');b.type='button';b.className='r22Token';b.textContent='⭐';b.disabled=moved>=v.a;b.setAttribute('aria-label','移动一颗星星');bindMove(b,()=>left,()=>{if(moved>=v.a||answered)return;moved++;playFX('tap');draw()});pool.append(b)}right.append(pool);if(moved===v.a){prompt.textContent='分好啦！现在数一数右篮。';lockChoices(false)}};
   draw();
 }
 if(v.kind==='calc'){
   let ic=v.icon||'⭐';
   if(v.op==='+'){let row=document.createElement('div');row.className='r22Row';row.append(box('原来',group(v.a,ic)),txt('+','r22MathSymbol'),box('又来了',group(v.b,ic)));add(row,txt('把两部分合起来数。'))}
   else{let removed=0,g=group(v.a,ic,'',false),p=txt('点击 '+v.b+' 个物体，表示拿走。');g.replaceChildren();for(let i=0;i<v.a;i++){let b=document.createElement('button');b.type='button';b.className='r22Token';b.textContent=ic;b.setAttribute('aria-label','取走物体 '+(i+1));b.onclick=()=>{if(removed>=v.b||b.classList.contains('removed')||answered)return;b.classList.add('removed');removed++;playFX('tap');if(removed===v.b){p.textContent='拿走了 '+v.b+' 个，再数一数还剩几个。';lockChoices(false)}};g.append(b)}add(box('原来的物体',g),p);lockChoices(v.b>0);if(v.b===0)p.textContent='一个也没拿走。'}
 }
 if(v.kind==='line'){let line=document.createElement('div');line.className='r22Line';v.arr.forEach((n,i)=>{const s=txt(i===v.missing?'?':n,'r22LineTile'+(i===v.missing?' gap':''));line.append(s)});add(line,txt('往右走，每次多1。'))}
 if(v.kind==='place'){
   let row=document.createElement('div');row.className='r22Place';for(let i=0;i<v.t;i++){let bundle=document.createElement('div');bundle.className='r22Bundle';for(let j=0;j<10;j++){let s=document.createElement('i');bundle.append(s)}bundle.append(txt('10','r22Band'));row.append(bundle)}let loose=document.createElement('div');loose.className='r22Loose';for(let i=0;i<v.o;i++)loose.append(document.createElement('i'));row.append(loose);add(row,txt('每捆 10 根；散开的，每根表示 1。'))
 }
 if(v.kind==='shapeShow'){const row=document.createElement('div');row.className='r22ShapeLarge';row.append(shape(v.shape));add(row)}
 if(v.kind==='shapePick'){
   $('choices').classList.add('hidden');let row=document.createElement('div');row.className='r22ShapeGrid';shuffle(['正方体','长方体','圆柱','球']).forEach((s,i)=>{let b=document.createElement('button');b.type='button';b.className='choice r22ShapeBtn';b.setAttribute('aria-label','立体图形 '+(i+1));b.append(shape(s));b.onclick=()=>answer(s===v.target?q.a:-2,b);row.append(b)});add(row)
 }
 if(v.kind==='ten'){
   let moved=0,stage=0,need=10-v.a;const p=txt('把粉色饼干拖进空格，也可以直接点一下。','r22TenGuide');const row=document.createElement('div');row.className='r22TenRow';let lhs=box('十格烤盘'),rhs=box('粉色饼干');row.append(lhs,rhs);let eq=txt('','r22Equation'),middle=document.createElement('div');middle.className='r22Mid';add(p,row,eq,middle);lockChoices(true);
   let draw=()=>{lhs.replaceChildren(txt('十格烤盘 · '+(v.a+moved)+'/10','r22Label'),tray(v.a,moved));let pool=document.createElement('div');pool.className='r22Cookies';rhs.replaceChildren(txt('粉色饼干','r22Label'),pool);for(let i=0;i<v.b-moved;i++){let b=document.createElement('button');b.type='button';b.className='r22CookieBtn';b.append(cookie(true));b.disabled=stage>0;b.setAttribute('aria-label','移动一块粉色饼干');bindMove(b,()=>lhs,()=>{if(stage!==0||answered)return;moved++;playFX('tap');if(moved===need){stage=1;p.textContent='凑满10啦！另一盘还剩几颗？';playFX('right')}draw()});pool.append(b)}
      eq.textContent=stage===0?v.x+' + '+v.y+' = ？':stage===1?v.a+' + '+need+' = 10，另一盘剩 ？':v.a+' + '+need+' = 10；10 + '+(v.b-need)+' = ？';
      middle.replaceChildren();if(stage===1){let remain=v.b-need,options=[remain,remain+1,remain-1,remain+2].filter(x=>x>=0&&x<=9);shuffle([...new Set(options)]).forEach(n=>{const b=document.createElement('button');b.type='button';b.className='choice r22MidChoice';b.textContent=n;b.onclick=()=>{if(stage!==1)return;if(n!==remain){answer(-2,b);return}stage=2;playFX('right');$('feedback').textContent='分对啦！现在选择最后的得数。';p.textContent='先凑成十，再加剩下的饼干。';draw();lockChoices(false)};middle.append(b)})}
   };draw();
 }
}
renderQ=function(){originalRenderQ();let q=queue[index];if(q.bookUnit&&q.lessonName)$('quizTitle').textContent=label(bookById[q.bookUnit])+' · '+q.lessonName;renderVisual(q)}
// Existing learners keep the same wallet, earned stars, pet, and English/down-term state.
// Do not transfer old upper-term quiz marks to a different revised curriculum.
// Keep free exploration, but draw it from the selected revised upper-term curriculum.
const oldPool=islandPool,oldStart=start;
islandPool=function(){
 if(!isBookIsland()||chosenTerm()!=='up'||!isRevised(currentBook()))return oldPool();
 return booksFor(island,'up').flatMap(u=>u.play);
};
start=function(cat){
 if(!isBookIsland()||chosenTerm()!=='up'||!isRevised(currentBook())||cat==='daily'||cat==='review')return oldStart(cat);
 activeLevel=null;let current=currentBook(),all=islandPool();
 if(cat==='write'){let list=Object.values(current.writeChars||{}).flat();if(!list.length) list=booksFor('cn','up').flatMap(u=>Object.values(u.writeChars||{}).flat());if(list.length){chars=list;ci=0;show('practice');renderWrite();return}}
 let filters={
 pinyin:q=>/拼音|声母|韵母|声调|读音|音节/.test(q.q),
 hanzi:q=>q.visual?.kind==='hanziCard'||/汉字|听豆宝读字|偏旁|组成.*字/.test(q.q),
 words:q=>/反义词|量词|哪个字|词语|一（/.test(q.q),
 sentence:q=>/句话|标点|表达|怎么称呼|问路|句子/.test(q.q),
 reading:q=>!!q.p,
 poem:q=>/古诗|《咏鹅》|清（|《风》/.test(q.q),
 mathAdd:q=>q.visual?.kind==='calc'&&q.visual.op==='+'&&q.visual.a+q.visual.b<=10||/连加/.test(q.lessonName),
 mathSub:q=>q.visual?.kind==='calc'&&q.visual.op==='−'||/连减/.test(q.lessonName),
 math20:q=>/book_math_up_r22_[45]$/.test(q.bookUnit),
 mathCompare:q=>q.visual?.kind==='compare'||/○|比大小/.test(q.q),
 mathShape:q=>/图形/.test(q.lessonName)||q.visual?.kind?.startsWith('shape'),
 mathStory:q=>/解决问题|生活应用/.test(q.lessonName)
 };let filter=filters[cat];if(!filter)return oldStart(cat);
 let pool=all.filter(filter);if(!pool.length)return oldStart(cat);
 mode=cat;queue=shuffle(pool).sort((a,b)=>Number(due(b))-Number(due(a))||(rec(a.id).last||0)-(rec(b.id).last||0)).slice(0,5);index=0;correct=0;show('quiz');renderQ();
};
const originalHome=home;
home=function(){originalHome();if(isBookIsland()&&isRevised(currentBook()))$('islandProgress').textContent+=' · 新版上册课时已同步'};
home();
})();
