(()=>{
 const books=window.financeGuides,host=document.getElementById('bookshelf');
 if(!host||!books)return;
 const root=host.attachShadow({mode:'open'}),$=s=>root.querySelector(s);
 root.innerHTML=`<link rel="stylesheet" href="bookshelf.css?v=24">
 <style>.volume .face strong{font-size:.85em!important;word-break:normal;overflow-wrap:normal;hyphens:auto}.grid .item{display:flex;flex-direction:column}.grid .item .card{flex:1;height:auto}.grid button{scroll-margin-block:100px}.grid .item>button:last-child:hover{outline:2px solid #ba9955}summary{cursor:pointer}#journey details{padding:10px;overflow-wrap:anywhere}</style><header><div class="wrap"><nav>RAJESH GAUTOM <small>Finance 360° &nbsp; / &nbsp; Reading room</small></nav>
<section><div><small>24 guides &nbsp; · &nbsp; 500 lessons</small><h2 class="title">The Finance<br><em>Library</em></h2>
<p>Open a book, choose a chapter and follow a practical example. Each guide begins with a real company case and its source.</p>
 <div class="actions"><button class="gold" id="resume"></button><button id="track" aria-expanded="false">My reading desk</button></div></div><div class="art" aria-hidden="true"></div></section></div></header>
 <main><section id="journey" hidden></section>
 <div class="row"><h3>The collection</h3><input id="search" type="search" placeholder="Find a book, author or company" aria-label="Search titles, authors, topics and companies"></div>
 <div class="tabs"><button>All guides</button><button>Recommended</button><button>Reading</button><button>Completed</button><button>★ Favourites</button></div>
 <p id="count" role="status"></p><div class="grid"></div><button id="more" class="gold"></button><footer>Public collection of independent study guides. Independent explanations follow the selected contents lists. Company cases cite sources. Lesson scenarios are illustrative. <a href="https://opengameart.org/content/book-flip-sounds" target="_blank" rel="noopener">Page sounds by Voltiment555 · CC0 ↗</a></footer></main>
 <dialog aria-label="Digital Finance Library reader">
 <div id="shell">
 <div class="bar"><button id="contents" aria-expanded="false">☰ Index</button><span id="short"></span><button id="sound"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3z"/><path class="waves" d="M15 8q4 4 0 8m3-11q7 7 0 14"/><path class="mute" d="M16 9l6 6m0-6-6 6"/></svg></button><input type="range" id="volume" aria-label="Page sound volume" min="0" max="100" step="5"><button id="night">Dark</button><button id="full">Full screen</button><button id="exit" aria-label="Close reader">✕</button></div>
 <div id="tools"><button id="bookmark"></button><button id="light">Highlight</button><button id="note">Notes</button><button id="size" aria-label="Change text size">Aa</button></div>
 <div id="hint" role="status"></div>
 <div id="stage"><aside hidden></aside><div id="paper"></div>
 <div id="notes" hidden><label for="memo">My page notes</label><textarea id="memo" rows="4" maxlength="4000" placeholder="My interpretation, evidence and next question"></textarea><small id="saved"></small></div></div>
 </div></dialog>`;
 const d=$('dialog'),side=$('aside'),prefix='rg-finance-reader-v1-';
 let i=0,n=0,book,state,highlight=false,filter=0,ok=true;
 const temp={};
 function read(k,def){try{return JSON.parse(localStorage.getItem(prefix+k))??temp[k]??def}catch{ok=false;return temp[k]??def}}
 function write(k,v){temp[k]=v;try{localStorage.setItem(prefix+k,JSON.stringify(v))}catch{ok=false}}
 const pages=b=>2+b.rows.length*2;
 const old=id=>read(id,{});
 const load=id=>read('edition28-'+id,{pos:0,seen:[],marks:[],notes:{},lit:[],fav:!!old(id).fav});
 const persist=(k,v)=>write('edition28-'+k,v);
 const save=()=>persist(i,state);
 const colors=['#183355','#62402e','#234b46','#673346','#253250','#1e474e','#573149','#473e36']
 const foil=k=>{
  const x=books[k],num=String(k+1).padStart(2,'0')
  return `<span class="volume" aria-hidden="true" style="--hide:${colors[k%8]}"><span class="face"><i>RG · ${num}</i><strong style="font-size:${x.t.length>42?'.75em':x.t.length>28?'.88em':'1.04em'}">${x.t}</strong><svg viewBox="0 0 100 45" fill="none" stroke="currentColor" stroke-width=".7">${Array.from({length:11},(_,j)=>`<ellipse cx="50" cy="22" rx="${16+k%5}" ry="${5+k%6}" transform="rotate(${j*16+k*9} 50 22)"/>`).join('')}</svg><i>STUDY GUIDE</i></span></span>`
 }
 const tabs=[...root.querySelectorAll('.tabs button')];
 function control(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b}
 const search=$('#search'),grid=$('.grid'),panel=$('#journey')
 let limit=8
 function shelf(){
  const last=read('last',4),all=books.map((_,k)=>load(k)),q=search.value.toLowerCase().trim()
 $('#resume').textContent=all[last].seen.length?'Resume · '+books[last].topic+' →':'Start with '+books[last].co+' →';
  $('#resume').onclick=()=>{search.value='';open(last)};
  $('.art').innerHTML=foil(last===9?10:9)+foil(last)
  tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===filter));
  grid.replaceChildren()
 const counts=all.reduce((v,s)=>[v[0]+s.seen.length,0,v[2]+s.marks.length,v[3]+Object.keys(s.notes).length],[0,0,0,0])
  panel.innerHTML='<h3>My reading desk</h3><p>'+counts[0]+' pages opened · '+counts[2]+' bookmarks · '+counts[3]+' notes</p><p>Progress counts pages opened. Reading data stays in this browser. Avoid sensitive notes on shared devices.</p>'
  if(!ok)panel.append('Storage unavailable. Changes last for this session only.')
  let total=0
  books.forEach((x,k)=>{
   const s=all[k],pct=Math.floor(100*s.seen.length/pages(x)),go=()=>open(k),noteKeys=Object.keys(s.notes)
   const prior=old(k)
   if(Object.keys(prior.notes||{}).length||prior.marks?.length||prior.lit?.length){
    const archive=document.createElement('details'),head=document.createElement('summary');head.textContent='Previous guide · '+x.t;archive.append(head);
    for(const [key,v] of Object.entries(prior.notes||{})){const p=document.createElement('p');p.textContent='Old page '+(+key+1)+' · '+v;archive.append(p)}
    const p=document.createElement('p');p.textContent='Earlier page references only · Bookmarks '+(prior.marks||[]).map(a=>a+1).join(', ')+' · Highlighted pages '+[...new Set((prior.lit||[]).map(a=>1+Number(a.split('-')[0])))].join(', ');archive.append(p);panel.append(archive)
   }
   if(s.seen.length||s.fav){
    const row=control(x.t,go),stat=document.createElement('span')
    stat.textContent=(s.fav?'★ ':'')+(pct===100?'Completed':pct+'%')+' · '+noteKeys.length+' notes'
    row.append(stat);panel.append(row)
    for(const key of noteKeys){
     const link=control('↳ Page '+(+key+1)+' · '+s.notes[key].slice(0,52),()=>{open(k);turn(+key,false,true);$('#note').click()})
     link.className='noteLink';panel.append(link)
    }
   }
   if(![true,k<4,pct>0&&pct<100,pct===100,s.fav][filter]||![x.t,x.au,x.co,x.topic,...x.rows.flat()].join(' ').toLowerCase().includes(q))return
   if(++total>limit)return
   const cell=document.createElement('div'),card=control('',go)
   cell.className='item';card.className='card'
   card.innerHTML=`<span class="cover">${foil(k)}</span><span class="eyebrow">${x.topic}</span><b>${x.t}</b><span class="by">${x.au}</span><span class="status">${pct?pct===100?'Completed':pct+'% opened':'Open guide'} · ${x.rows.length} lessons ↗</span><span class="meter" style="--pct:${pct}%"></span>`
   const fav=control(s.fav?'★':'☆',()=>{const fresh=load(k);fresh.fav=!fresh.fav;persist(k,fresh);shelf();(root.querySelector('#star'+k)||tabs[filter]).focus({preventScroll:true})})
   fav.className='fav';fav.id='star'+k;fav.setAttribute('aria-label','Favourite '+x.t);fav.setAttribute('aria-pressed',!!s.fav)
   const jump=control('☰ Chapter index',()=>open(k,true));jump.style.cssText='display:block;width:100%;padding:10px 3px;color:#183c39;font-size:13px;background:#efe9d9;border-radius:8px;margin-top:6px';jump.setAttribute('aria-label','Chapter index · '+x.t);cell.append(card,fav,jump);grid.append(cell)
  })
  $('#count').textContent=total?'Showing '+Math.min(total,limit)+' of '+total+' guides':q?'No matches. Try a company, author or shorter title.':['','No recommendations','Open a guide to begin.','Open all 20 pages to complete a guide.','Tap a star on any guide to save it here.'][filter]
  $('#more').hidden=total<=limit
  $('#more').textContent='Show '+Math.min(total-limit,8)+' more guides ↓'
 }
 search.oninput=()=>{limit=8;shelf()}
 $('#more').onclick=()=>{const first=limit;limit+=8;shelf();grid.children[first]?.querySelector('.card').focus()}
 tabs.forEach((b,k)=>b.onclick=()=>{filter=k;limit=8;shelf()});
 $('#track').onclick=()=>{const j=$('#journey');j.hidden=!j.hidden;$('#track').setAttribute('aria-expanded',!j.hidden);if(!j.hidden)j.scrollIntoView({block:'nearest'})};
 function menu(on){if(on)$('#notes').hidden=true;side.hidden=!on;$('#contents').setAttribute('aria-expanded',on);if(on){index();side.scrollTop=0}}
 function index(){
  side.replaceChildren(control('Close index ×',()=>menu(false)));
  const heading=t=>{let h=document.createElement('h4');h.textContent=t;side.append(h)};
  function line(k,t){const b=control(t,()=>turn(k));if(k===n)b.setAttribute('aria-current','page');side.append(b)}
  heading('Contents');line(0,'Guide overview');line(1,book.co+' · Company case');
  book.rows.forEach((r,j)=>line(2+j*2,(j+1)+' / '+r[0]));
  for(const [name,arr] of [['Bookmarks',state.marks],['Highlights',state.lit.map(a=>+a.split('-')[0])],['My notes',Object.keys(state.notes).map(Number)]]){
   if(arr.length){heading(name);[...new Set(arr)].sort((a,b)=>a-b).forEach(k=>line(k,label(k)))}
  }
 }
 function label(k){return k===0?'Guide':k===1?book.co:book.rows[Math.floor((k-2)/2)][0]+(k%2?' · Case':'')}






 function open(id,fromIndex=false){
  i=id;book=books[i];state=load(i);write('last',i);
  $('#short').textContent=book.t;menu(false);d.showModal();theme(read('dark',false));const term=search.value.trim().toLowerCase(),match=term?book.rows.findIndex(r=>r.join(' ').toLowerCase().includes(term)):-1;turn(fromIndex?0:match>=0?2+2*match:state.pos,true);if(fromIndex)menu(true)
 }
 const external=(title,url)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${title} ↗</a>`;
 const spread=$('#paper'),wide=matchMedia('(min-width: 900px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const startPage=k=>wide.matches?k-k%2:k;
 function clearFlip(){spread.querySelectorAll(':scope > .motion').forEach(x=>x.remove())}
 function snapshot(el){
  if(!el)return;
  const copy=el.cloneNode(true);
  copy.inert=true;copy.classList.add('motion');copy.setAttribute('aria-hidden','true');
  copy.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  copy.dataset.scroll=el.querySelector('.text').scrollTop;
  return copy
 }
 let audio,sound=read('sound',true),source,buffer;
 const speaker=$('#sound');
 function soundLabel(){
  speaker.setAttribute('aria-pressed',String(sound));
  speaker.setAttribute('aria-label',sound?'Mute page turns':'Enable page sound');
  speaker.title=speaker.getAttribute('aria-label');
  speaker.querySelector('.waves').style.display=sound?'':'none';
  speaker.querySelector('.mute').style.display=sound?'none':''
 }
 let level=read('volume',90),gain,sequence=0,variant=0;
 const slider=$('#volume');
 slider.value=level;
 const recording=()=>fetch('page-turn.mp3?v=2').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).catch(()=>null);
 let file=recording();
 function stopSound(){
  sequence++;
  if(!source)return;
  const now=audio.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setTargetAtTime(0,now,.009);
  source.stop(now+.045);source=null
 }
 async function rustle(delay=0,cover=false){
  if(!sound||!level)return;
  stopSound();
  const token=sequence;
  try{
   audio ||= new (window.AudioContext||window.webkitAudioContext)();
   const start=audio.currentTime+delay/1000;
   if(audio.state!=='running')await audio.resume();
   if(!buffer){
    const bytes=await file;
    if(!bytes){file=recording();throw Error()}
    buffer=await audio.decodeAudioData(bytes.slice(0));
   }
   if(token!==sequence||!sound||!d.open)return;
   gain=audio.createGain();gain.connect(audio.destination);
   gain.gain.value=level/100;
   const node=audio.createBufferSource();source=node;node.buffer=buffer;
   const envelope=gain;
   node.onended=()=>{node.disconnect();envelope.disconnect();if(source===node)source=null};
   node.playbackRate.value=cover?1:0.98;
   node.connect(gain);node.start(Math.max(start,audio.currentTime),variant,0.97);
   variant=(variant+1)%3;
  }catch{speaker.title='Audio unavailable. Tap to retry.';sound=false;soundLabel()}
 }
 function setLevel(v){
  level=v;slider.value=v;write('volume',v);sound=v>0;write('sound',sound);
  if(source)gain.gain.setTargetAtTime(v/100,audio.currentTime,.012);
  soundLabel();if(!sound)stopSound()
 }
 slider.oninput=()=>setLevel(+slider.value);
 slider.onchange=()=>rustle();
 speaker.onclick=()=>{if(sound){sound=false;write('sound',false);stopSound();soundLabel()}else{setLevel(level||90);rustle()}};
 soundLabel();
 // Each slice keeps its paper width. Integrate the changing tangent from the spine outward.
 function curl(front,still,back,pair,manual=false){
  const dir=back?-1:1;
  const newPage=snapshot(pair&&back?spread.lastElementChild:spread.firstElementChild);
  if(!pair)still=front;
  const w=spread.clientWidth/(pair?2:1),count=pair?20:16,dx=w/count,duration=1750;
  const easing=manual?'linear':'cubic-bezier(.34,.02,.60,1)';
  const layer=document.createElement('div');layer.className='motion curl';layer.inert=true;
  layer.style.perspective=w*8+'px';
  layer.style.perspectiveOrigin='50% 50%';
  const slices=[];
  function surface(template,offset,reverse){
   const side=document.createElement('div');side.className='slice-face'+(reverse?' reverse-face':'');
   const copy=template.cloneNode(true);
   copy.style.width=w+'px';copy.style.left=-offset+'px';
   side.append(copy);return side
  }
  for(let k=0;k<count;k++){
   const part=document.createElement('div');part.className='slice';
   part.style.width=(dx+.65)+'px';part.style.left=pair?'50%':'0%';
   const offset=dir>0?k*dx:w-(k+1)*dx;
   part.append(surface(front,offset,false));
   part.append(surface(newPage,w-offset-dx,true));
   layer.append(part);slices.push(part)
  }
  if(still){
   still.classList.add('fixed');if(pair&&back)still.classList.add('other');
   if(!pair){
    still.style.width='100%';
    const edge=back?'0 0 0 100%':'0 100% 0 0';
    still.animate([{clipPath:'inset('+edge+')'},{clipPath:'inset(0 0 0 0)'}],{duration,easing,fill:'both'})
   }
   spread.append(still);still.querySelector('.text').scrollTop=+still.dataset.scroll;

  }
  const shade=document.createElement('div');shade.className='motion cast';
  spread.append(shade,layer);
  for(const clone of layer.querySelectorAll('.leaf'))clone.querySelector('.text').scrollTop=+clone.dataset.scroll;
  const frames=slices.map(()=>[]),shadow=[];
  for(let step=0;step<=48;step++){
   const t=step/48;
   const angle=Math.PI*t;
   const bend=Math.sin(Math.PI*t);
   let x=pair?0:w*(.5-dir*.5*Math.cos(angle)),z=-w*bend*1.04;
   for(let k=0;k<count;k++){
    const u=(k+.5)/count;
    const a=angle+bend*((u-.5)*1.38+.21*Math.sin(Math.PI*u)*Math.cos(Math.PI*t));
    const xx=x+dir*dx*Math.cos(a),zz=z+dx*Math.sin(a);
    const lift=.055*(1-t)+.012;
    const y=-w*lift*bend*(k/count)**2;
    frames[k].push({transform:'translate3d('+(dir===1?x:xx)+'px,'+y+'px,'+(dir===1?z:zz)+'px) rotateY('+(-dir*a)+'rad) skewY('+(-dir*2*lift*bend*u)+'rad)'});
    x=xx;z=zz
   }
   shadow.push({opacity:.34*bend,transform:'translateX('+x+'px) scaleX('+(1+bend*2)+')'})
  }
  const opts={duration,easing,fill:'both'};
  shade.style.left=pair?'50%':'0%';shade.animate(shadow,opts);
  slices.forEach((part,k)=>{
   const a=part.animate(frames[k],opts);
   if(!manual&&k===0)a.onfinish=()=>{layer.remove();shade.remove();still?.remove()};
   part.querySelectorAll('.slice-face').forEach(el=>el.animate([{filter:'brightness(1)'},{filter:'brightness('+(0.68+.36*k/count)+')'},{filter:'brightness(1)'}],opts))
  })
 }
 function animateTurn(front,still,back,cover){
  const pair=wide.matches;
  if(!front&&!cover)return;
  rustle(reduce.matches?0:cover?450:420,cover);
  if(reduce.matches)return;
  if(!cover){curl(front,still,back,pair);return}
  const sheet=document.createElement('div');
  sheet.className='motion sheet'+(back?' reverse':'');
  sheet.inert=true;
  if(cover){
   front=document.createElement('div');front.className='binding';
   front.style.backgroundColor=colors[i%8];front.style.backgroundImage='none';front.innerHTML='<div style="margin:auto 9%;padding:16% 7%;border:1px solid #d5b483;color:#f8e5be;text-align:center;overflow-wrap:anywhere;font:clamp(20px,3.8vw,36px)/1.25 Georgia"><div style="font:12px system-ui;letter-spacing:2px;margin-bottom:24px">FINANCE 360°</div>'+book.t+'<div style="font:15px system-ui;margin-top:22px">'+book.au+'</div></div>';
   if(pair){still=document.createElement('div');still.className='motion blank'}
  }
  const rear=snapshot(back?spread.lastElementChild:spread.firstElementChild);
  const width=spread.clientWidth/(pair?2:1);
  front.classList.add('face');rear.classList.add('face','verso');
  sheet.append(front,rear);
  if(still){still.classList.add('fixed');if(back)still.classList.add('other');spread.append(still)}
  spread.append(sheet);
  for(const el of [still,front,rear])if(el?.dataset.scroll)el.querySelector('.text').scrollTop=+el.dataset.scroll;
  const duration=1300,delay=350;
  if(still)still.animate([{visibility:'visible'},{visibility:'hidden'}],{duration:1,delay:delay+duration*.5,fill:'forwards'});
  const sign=back?1:-1;
  const key=angle=>({transform:'perspective('+Math.round(width*4)+'px) rotateY('+sign*angle+'deg)'});
  const frames=[key(0),key(38),key(90),key(144),key(180)];

  for(const face of [front,rear])face.animate([{filter:'brightness(1)'},{filter:'brightness(.77)'},{filter:'brightness(1)'}],{duration,delay});
  const motion=sheet.animate(frames,{duration,delay,fill:'both',easing:'cubic-bezier(.42,0,.29,1)'});
  motion.onfinish=()=>{sheet.remove();still?.remove()}
 }
 function select(k){
  if(n!==k){n=k;$('#notes').hidden=true;$('#memo').value=state.notes[n]||''}
  state.pos=n;save();tools()
 }
 function turn(k,opening=false,resize=false,preview=false){
  if(!preview)abortGesture();
  if(k<0||k>=pages(book))return;
  clearFlip();
  const base=startPage(k),pair=wide.matches,back=k<n,move=!opening&&!resize&&base!==startPage(n);
  const front=move?snapshot(back?spread.firstElementChild:spread.lastElementChild):null;
  const still=move&&pair?snapshot(back?spread.lastElementChild:spread.firstElementChild):null;
  if(!preview){n=k;menu(false);highlight=false;$('#notes').hidden=true;$('#memo').value=state.notes[n]||''}
  spread.replaceChildren();
  for(let a=base;a<base+(pair?2:1);a++){
   const leaf=document.createElement('section');leaf.className='leaf '+(pair&&a===base?'left':'right');leaf.dataset.page=a;
   leaf.innerHTML='<div class="running"><span></span><b></b></div><div class="text" tabindex="0"><article></article></div><div class="folio"><span></span></div>';
   leaf.querySelector('.running span').textContent=pair&&a===base?'RAJESH GAUTOM':book.topic;
   leaf.querySelector('.running b').textContent=state.marks.includes(a)?'◆':'';
   const folio=leaf.querySelector('.folio');
   folio.querySelector('span').textContent=(a+1)+' / '+pages(book);
   function arrow(dir){
    const right=dir===1,nav=control('',()=>step(dir));
    nav.className='page-arrow '+(right?'forward':'backward');
    nav.id=right?'next':'prev';
    nav.title=right?'Next page · drag left to turn slowly':'Previous page · drag right to turn slowly';
    nav.setAttribute('aria-label',nav.title);
    nav.disabled=right?a===pages(book)-1:a===0;
    nav.innerHTML='<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    folio.append(nav)
   }
   if(!pair||a===base)arrow(-1);
   if(!pair||a!==base)arrow(1);
   for(const e of ['pointerdown','focusin'])leaf.addEventListener(e,()=>select(a));
   spread.append(leaf);renderPage(a,leaf.querySelector('article'));
   if(!preview&&!state.seen.includes(a))state.seen.push(a)
  }
  if(preview){curl(front,still,back,pair,true);return}
  select(k);
  animateTurn(front,still,back,opening)
 }
 function step(dir){
  if(settling)return;
  const dest=startPage(n)+dir*(wide.matches?2:1);
  if(dest>=0&&dest<pages(book))turn(dest)
 }
 wide.addEventListener('change',()=>{if(d.open)turn(n,false,true)});
 function renderPage(n,page){
 const [title,body,question,answer,ref]=book.field;
 const button=(text,k)=>{let el=control(text,()=>turn(k));el.className='gold';page.append(el)};
 const qa=(q,a)=>`<div class="case"><small>Question</small><p><strong>${q}</strong></p><small>Answer</small><p>${a}</p></div>`;
 page.className=n===0?'titlepage':n%2?'example':'lesson';
 if(!n){
  page.innerHTML=`${book.img?'<img class="mini" src="'+book.img+'" alt="">':''}<small>Independent guide · ${book.topic}</small><h2>${book.t}</h2><p>${book.au}</p><p class="fine">${book.edition}<br>${book.scope}</p><p>Begin with ${book.co} or use the index to jump to a lesson. Turn the page after each explanation for a practical case with its question and answer.</p><p class="fine">Original explanations in chapter order. Lesson names are descriptive. Forewords, supplementary material and individual essays are not separate lessons.</p><p class="fine">${external(i===16?'Publisher':'Edition reference',book.url)}${book.other?external('Chapter guide',book.other):''}</p>`;
  page.append(control('☰ Browse all '+book.rows.length+' lessons',()=>menu(true)));
  button('First lesson →',2);
 }else if(n===1){
  page.innerHTML=`<small>Company case · ${book.co}</small><h2>${title}</h2><p>${body}</p>${qa(question,answer)}<p class="fine">${external('Read the source',ref)} · Analysis by Finance 360°</p>`;
  button('Begin lessons →',2);
 }else{
  const j=Math.floor((n-2)/2),[topic,concept,method,example,q,a]=book.rows[j];
  const tag='Lesson '+(j+1)+' of '+book.rows.length;
  if(n%2===0){
   page.innerHTML=`<small>${tag}</small><h2>${topic}</h2><div class="passage">${concept}</div><h3>How it works</h3><p>${method}</p>`;
   if(!wide.matches)button('Read the case →',n+1);
  }else{
   page.innerHTML=`<small>${tag} · Illustrative case</small><h3>${topic}</h3><p>${example}</p>${qa(q,a)}`;
   if(j===book.rows.length-1)page.append(control('☰ Browse chapters',()=>menu(true)));
  }
 }




























  [...page.querySelectorAll('p,li'),...page.querySelectorAll('.passage')].forEach((v,h)=>{
   const key=n+'-'+h;v.classList.toggle('marked',state.lit.includes(key));
   v.onclick=()=>{if(!highlight)return;select(n);toggle(state.lit,key);v.classList.toggle('marked',state.lit.includes(key));save();tools()}
  });
 }
 function toggle(a,v){if(a.includes(v))a.splice(a.indexOf(v),1);else a.push(v)}
 function tools(){
  $('#bookmark').textContent=state.marks.includes(n)?'★ Saved':'☆ Bookmark';
  $('#light').setAttribute('aria-pressed',highlight);spread.classList.toggle('selecting',highlight);
  for(const el of spread.querySelectorAll(':scope > .leaf:not(.motion)')){
   el.classList.toggle('active',+el.dataset.page===n);
   el.querySelector('.running b').textContent=state.marks.includes(+el.dataset.page)?'◆':''
  }
  $('#notes label').textContent='My notes · Page '+(n+1);
  $('#note').textContent=state.notes[n]?'Notes •':'Notes';
  $('#note').textContent+=' · '+(n+1);
  $('#hint').textContent=highlight?'Tap a paragraph to mark or unmark it. Tap Highlight to finish.':ok?'':'Storage unavailable. Changes are temporary.'
 }
 $('#bookmark').onclick=()=>{toggle(state.marks,n);save();tools()};
 $('#light').onclick=()=>{highlight=!highlight;tools()};
 $('#note').onclick=()=>{menu(false);const a=$('#notes');a.hidden=!a.hidden;if(!a.hidden){$('#saved').textContent='Browser only · Avoid sensitive information.';$('#memo').focus();a.scrollIntoView({block:'nearest'})}};
 $('#memo').oninput=e=>{if(e.target.value.trim())state.notes[n]=e.target.value;else delete state.notes[n];save();tools();$('#saved').textContent=ok?'Saved in this browser only.':'Temporary note only.'};
 $('#contents').onclick=()=>menu(side.hidden);

 $('#exit').onclick=()=>d.close();d.onclose=()=>{abortGesture();stopSound();clearFlip();d.classList.remove('wide');$('#full').textContent='Full screen';shelf()};
 $('#full').onclick=()=>{$('#full').textContent=d.classList.toggle('wide')?'Restore':'Full screen'};
 function theme(dark){d.classList.toggle('dark',dark);$('#night').textContent=dark?'Light':'Dark'}
 $('#night').onclick=()=>{const dark=!d.classList.contains('dark');theme(dark);write('dark',dark)};
 $('#size').onclick=()=>d.classList.toggle('big');
 d.onkeydown=e=>{if(e.target.matches('textarea,input')||!side.hidden)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}};
 // A drag previews the next spread without recording a read or disturbing the old scroll position.
 let drag=null,settling=null;
 function restore(g){
  if(!g?.leaves)return;
  spread.replaceChildren(...g.leaves);
  g.leaves.forEach((el,j)=>el.querySelector('.text').scrollTop=g.scroll[j]);
  spread.classList.remove('dragging');
 }
 function abortGesture(){
  const g=drag||settling;
  if(!g)return;
  drag=settling=null;
  cancelAnimationFrame(g.frame);
  restore(g);
 }
 function showPosition(g,value){
  g.f=Math.max(0,Math.min(.999,value));
  // Keep the edge close to the finger even as the page becomes vertical.
  const fraction=Math.acos(1-2*g.f)/Math.PI;
  for(const motion of g.motions)motion.currentTime=motion.effect.getTiming().duration*fraction
 }
 function beginDrag(g,dir){
  const dest=startPage(n)+dir*(wide.matches?2:1);
  if(dest<0||dest>=pages(book))return false;
  clearFlip();
  g.dir=dir;g.dest=dest;
  g.leaves=[...spread.children];
  g.scroll=g.leaves.map(el=>el.querySelector('.text').scrollTop);
  spread.setPointerCapture(g.id);
  spread.classList.add('dragging');
  turn(dest,false,false,true);
  g.motions=spread.getAnimations({subtree:true});
  for(const a of g.motions)a.pause();
  return true
 }
 spread.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||highlight||!side.hidden||!$('#notes').hidden||settling||e.target.closest('a,textarea,button:not(.page-arrow)'))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,width:spread.clientWidth}
 });
 spread.addEventListener('pointermove',e=>{
  const g=drag;if(!g||e.pointerId!==g.id)return;
  const dx=g.x-e.clientX,dy=Math.abs(g.y-e.clientY);
  if(!g.dir){
   if(dy>9&&dy>Math.abs(dx)){drag=null;return}
   if(Math.abs(dx)<8)return;
   if(reduce.matches){g.simple=true;return}
   if(!beginDrag(g,Math.sign(dx))){drag=null;return}
  }
  e.preventDefault();
  showPosition(g,dx*g.dir/(g.width*.88))
 });
 function release(e,cancel=false){
  const g=drag;if(!g||e.pointerId!==g.id)return;
  drag=null;
  if(!g.dir){
   if(!cancel&&g.simple&&Math.abs(g.x-e.clientX)>55)step(Math.sign(g.x-e.clientX));
   return
  }
  if(spread.hasPointerCapture(g.id))spread.releasePointerCapture(g.id);
  const flick=e.timeStamp-g.time<340&&g.f>.13;
  const complete=!cancel&&(g.f>.37||flick);
  const from=g.f,target=complete?1:0,ms=180+Math.abs(target-from)*900;
  settling=g;
  if(complete)rustle(0);
  const start=performance.now();
  function settle(now){
   if(settling!==g)return;
   const t=Math.min(1,Math.max(0,(now-start)/ms));
   showPosition(g,from+(target-from)*t*t*(3-2*t));
   if(t<1){g.frame=requestAnimationFrame(settle);return}
   settling=null;restore(g);
   if(complete)turn(g.dest,false,true)
  }
  g.frame=requestAnimationFrame(settle)
 }
 spread.addEventListener('pointerup',e=>release(e));
 spread.addEventListener('pointercancel',e=>release(e,true));
 spread.addEventListener('lostpointercapture',e=>{if(e.target===spread)release(e,true)});
 spread.addEventListener('click',e=>{if(settling){e.preventDefault();e.stopImmediatePropagation()}},true);
 spread.addEventListener('dragstart',e=>e.preventDefault());
 shelf()
})();