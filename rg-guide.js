(()=>{
'use strict';
if(document.getElementById('rg-assist'))return;
const host=document.createElement('div');host.id='rg-assist';document.body.append(host);
const root=host.attachShadow({mode:'open'}),$=s=>root.querySelector(s);
root.innerHTML=`<style>
*{box-sizing:border-box}button,input,select,a{font:inherit;color:inherit}button,a,select{cursor:pointer}button,select,a{border:1px solid #365164;background:#132f42;border-radius:12px;padding:9px 12px;text-decoration:none}button:hover,a:hover{background:#20455a;border-color:#f1cc87}:focus-visible{outline:3px solid #ffda90;outline-offset:2px}
#launch,dialog{font:15px/1.48 system-ui,sans-serif;color:#f3f7fe;background:#081b2a;border:1px solid #506276;box-shadow:0 14px 52px #0005}
#launch{position:fixed;z-index:98;bottom:22px;right:20px;display:flex;align-items:center;gap:9px;font-weight:650;border-radius:27px;padding:12px 17px;border-color:#c7a365}svg,b{color:#ffda93}#launch:hover{background:#163447}
dialog{padding:0;position:fixed;inset:auto 18px 18px auto;margin:0;width:min(450px,96vw);max-width:100%;height:min(695px,94dvh);max-height:100dvh;border-radius:23px;overflow:hidden;color-scheme:dark}dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#03111d73}
header,form,nav,.row{display:flex;align-items:center;gap:7px}header{padding:15px 16px;background:linear-gradient(115deg,#103a47,#0e2237)}header div{flex:1}strong{font:600 22px Georgia,serif}small{display:block;font-size:12px;color:#bdd3df}header button{padding:6px 9px}nav{padding:10px;gap:4px;border-bottom:1px solid #234052}nav button{flex:1;padding:9px 0;font-size:13px;border:0;background:none;color:#c7dae7}nav [aria-pressed=true],#send{background:#ffda93;color:#081b2a;font-weight:700}
main{flex:1;overflow:auto;overscroll-behavior:contain;padding:0 16px 16px;overflow-wrap:anywhere}article{padding:15px 0;border-bottom:1px solid #274052}article:last-child{border:0}h3{font:normal 23px/1.2 Georgia,serif;margin:0 0 9px}p{margin:7px 0 12px;white-space:pre-line;color:#dce8ec}.row{flex-wrap:wrap;margin-top:10px}.row>*{font-size:14px;text-align:left;max-width:100%}a{color:#a1edda;background:transparent}aside{margin:14px 0 0 auto;width:fit-content;max-width:90%;padding:8px 13px;background:#175059;border-radius:14px 14px 2px 14px}
footer{padding:11px 14px 13px;border-top:1px solid #294353}form{margin-bottom:7px}input{width:0;flex:1;min-height:44px;border:1px solid #466075;background:#102737;border-radius:12px;padding:10px}input::placeholder{color:#b5cad5}
@media(max-width:1050px){#launch{bottom:calc(76px + env(safe-area-inset-bottom));right:12px;font-size:13px;padding:10px 13px}}
@media(max-width:510px){dialog{inset:auto 0 0;width:100%;height:94dvh;border-radius:21px 21px 0 0}input{font-size:16px}footer{padding-bottom:calc(10px + env(safe-area-inset-bottom))}strong{font-size:19px}}
dialog{background:#081824;border-color:#46606b;box-shadow:0 32px 90px #0009}
header{background:linear-gradient(116deg,#153c45,#0d2231 80%);padding:17px 15px;border-bottom:1px solid #ffd89235}
header strong{font:normal 24px Georgia,serif;letter-spacing:-.5px;color:#fff4dc}
header small{font:600 10px/1.7 system-ui;letter-spacing:1.5px;color:#b9d6d5}
header button{background:#08202a80;border-radius:20px}
nav{background:#0b202f;padding:9px 10px}
nav button{font-weight:550}
nav [aria-pressed=true],#send{background:linear-gradient(115deg,#ffe3ab,#e9bb73)}
main{position:relative;padding:0 14px 18px;scrollbar-width:thin;scrollbar-color:#335768 transparent}
article{border:0;position:relative;margin-top:15px;padding:0}
article:first-child{padding:7px 3px}
article:not(:first-child){border-radius:4px 17px 17px 17px;background:linear-gradient(145deg,#102c3c,#0c2131);padding:16px;box-shadow:inset 0 0 0 1px #96c4d41a}
h3{font:normal 24px/1.2 Georgia,serif;color:#ffe5b5;letter-spacing:-.35px}
p{font:400 15px/1.65 system-ui;color:#e5eef3;margin:10px 0 12px}
p b{font-weight:600;color:#8fe5d2}
article small{font-size:12px;line-height:1.45;color:#aec7d2}
.row{gap:8px;margin-top:13px}.row>*{border-radius:10px;padding:9px 12px;line-height:1.4}
.row button{background:#183849;border-color:#375264}.row button:hover{background:#204859}
.row a{border-color:#38605f;font-weight:500;color:#a3eadb}
article:first-child .row button{flex:1 1 43%;min-height:48px}
article:first-child .row button:before{content:"↗︎";float:right;margin-left:5px;color:#e5bc78}
aside{background:#1e535a;border-radius:16px 16px 3px 16px;max-width:87%}
footer{background:#0d2332}#note{text-align:center;font-size:11px}
.dots{display:none}
@keyframes rgPulse{0%,100%{opacity:.3;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}
@keyframes rgFade{from{opacity:0;visibility:hidden}to{opacity:1;visibility:visible}}
@keyframes rgAway{to{visibility:hidden;opacity:0}}
@media(prefers-reduced-motion:no-preference){
 .reply .dots{display:flex;position:absolute;inset:20px auto auto 17px;gap:6px;align-items:center;color:#e6c58a;font:600 11px system-ui;letter-spacing:1.2px;animation:rgAway .12s .83s both}
 .dots i{background:#f7cf8b;width:6px;height:6px;border-radius:50%;animation:rgPulse .58s ease-in-out 2}
 .dots i:nth-child(2){animation-delay:.1s}.dots i:last-child{animation-delay:.2s}
 .reply h3{animation:rgFade .22s .9s both}
 .reply p>*{animation:rgFade .17s var(--at) both}
 .reply small,.reply .row{animation:rgFade .22s var(--end) both}
 .reply:focus-within *,.reply.done *{animation:none}
 .reply.done .dots,.reply:focus-within .dots{display:none}
}
@media(max-width:370px){header strong{font-size:18px}header small{letter-spacing:.4px}nav button{font-size:12px}article:first-child .row button{flex-basis:100%}}
#tools5{display:flex;gap:6px;margin:0 0 8px}#tools5 button{flex:1;padding:8px 2px;font-size:13px;white-space:nowrap}#tools5 button[aria-pressed=true]{background:#b2efdc;color:#08212b}#tools5 button:disabled{opacity:.55;cursor:default}
#voicePanel5{padding:9px 0 11px;max-height:28dvh;overflow:auto}#voicePanel5 select,#voicePanel5 button{padding:7px;font-size:13px;margin-top:7px}#status5:not(:empty){color:#ffe2a8;font-size:13px;margin:0 0 7px}#voice5:before{content:'◉ ';color:#7ed7c9}#voice5[aria-pressed=true]:before{content:''}#start5{background:#fed693;color:#102431}
@media(max-height:560px){header{padding:5px 10px}header small{display:none}nav{padding:3px}footer{padding:5px 9px}#note{font-size:10px}#tools5 button{padding:5px}}
#voicePanel5 select{max-width:48%;min-width:0;padding:7px 4px}#speaker6{max-width:55%}#opt6{display:block;font-size:13px;margin-top:7px;color:#afecdb}#web6{width:17px;min-height:17px;vertical-align:middle;accent-color:#9cdfcf}#start5{width:100%}#status5{overflow:auto;max-height:4.5em;overflow-wrap:anywhere}#skip6,#more6{font-size:12px;margin:0 5px 5px 0;padding:5px 10px}#voicePanel5{max-height:34dvh}
</style>
<button id="launch" aria-haspopup="dialog"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 2Q11 11 20 12Q11 13 10 22Q9 13 0 12Q9 11 10 2M20 0Q20 4 24 5Q20 6 20 10Q19 6 15 5Q19 4 20 0"/></svg>Ask RG</button>
<dialog aria-label="RG Intelligence"><header><div><strong>RG Intelligence</strong><small>RAJESH GAUTOM · FINANCE 360°</small></div><button id="lang">हिंदी</button><button id="close" aria-label="Close">✕</button></header><nav aria-label="Assistant modes"></nav><main role="log" aria-live="polite"></main><footer><div id="tools5"><button id="web5"></button><button id="voice5"></button><button id="hear5"></button></div><div id="voicePanel5" hidden><small id="speech5"></small><select id="language5" aria-label="Spoken language"><option value="en-IN">English (India)</option><option value="hi-IN">हिंदी</option></select> <select id="speaker6" aria-label="Device voice"></select> <select id="speed6" aria-label="Speech speed"><option value="0.82">0.82×</option><option value="0.97" selected>1×</option><option value="1.15">1.15×</option></select><label id="opt6"><input id="web6" type="checkbox"> Web search · सार्वजनिक खोज</label><button id="start5"></button></div><button hidden id="skip6">Skip · बोलें</button><button hidden id="more6">Hear more · आगे सुनें</button><div id="status5" role="status"></div><form><input maxlength="200" required autocomplete="off" aria-label="Your question"><button id="send">Ask</button></form><small id="note"></small></footer></dialog>`;
const d=$('dialog'),log=$('main'),input=$('form input'),L=(a,b)=>hi?b:a;
let hi=false,mode=0,turn=0,bank,role=0,current,ai=false;
const add=(p,t,value)=>{const el=document.createElement(t);el.textContent=value;p.append(el);return el};
function card(title,msg,source){
 if(title&&msg&&msg!=='Searching…'&&msg!=='खोज जारी है…'){extra='';latestText=(/[ऀ-෿]/.test(msg)&&!/[\u0900-\u0dff]/.test(title)?'':title+'. ')+msg;labels5()}
 const reply=log.childElementCount>0&&!!title&&!/^(Searching…|खोज जारी है…)$/.test(msg);
 const a=add(log,'article','');
 let end=1100;
 if(reply){
  a.className='reply';
  const dots=add(a,'div','RG');dots.className='dots';dots.setAttribute('aria-hidden','true');
  for(let i=0;i<3;i++)add(dots,'i','');
 }
 if(title)add(a,'h3',title);
 if(msg&&!reply)add(a,'p',msg);
 else if(msg){
  const p=add(a,'p','');
  const chunks=msg.match(/(?:\S+\s*){1,3}/gu)||[msg];
  const step=Math.min(104,1750/chunks.length);
  chunks.forEach((chunk,i)=>{
   const line=add(p,'span','');line.style.setProperty('--at',Math.round(1030+step*i)+'ms');
   chunk.split(/(₹[\d,.]+|\d+(?:\.\d+)?%|\b(?:WACC|DCF|FCF|IRR|NPV|EBITDA|EPS|ROE|ROCE|P\/E|FP&A|CAGR)\b)/g).forEach((s,k)=>{
    if(k%2)add(line,'b',s);else line.append(s)
   })
  });
  end=Math.round(1060+step*chunks.length)
 }
 if(source)add(a,'small',source);
 a.style.setProperty('--end',end+'ms');
 const row=add(a,'div','');row.className='row';
 requestAnimationFrame(()=>{if(a.isConnected&&a===log.lastElementChild)log.scrollTop=Math.min(a.offsetTop-14,log.scrollHeight-log.clientHeight)});
 return row
}
function btn(row,label,fn){const b=add(row,'button',label);b.onclick=fn;return b}
function link(row,label,url){
 if(!url||!(/^(https:\/\/|#|\.\/|interviews\.html)/.test(url)))return;
 const a=add(row,'a',label+' ↗︎');a.href=url;
 if(url.startsWith('#'))a.onclick=()=>{d.close();if(location.hash===url)document.getElementById(url.slice(1))?.scrollIntoView()};
 else {a.target='_blank';a.rel='noopener noreferrer'}
 return a
}
const roles=['Equity Research','Valuation','FP&A','Financial Modelling','Corporate Finance'],keys=['equity','valuation','fpa','modelling','corporate'],book=i=>'interviews.html?v=27#'+keys[i];
const entries=[
['Rajesh Gautom','about|rajesh|profile|education|mba|bba|degree|university|qualification|who are you|skills|परिचय|पढ़ाई','Rajesh is pursuing an MBA in International Finance at Vivekananda Global University. His GLA University BBA project compared four IT services firms.','राजेश Vivekananda Global University से International Finance में MBA कर रहे हैं। उनके BBA प्रोजेक्ट में चार IT कंपनियों की तुलना है।','#about'],
['CV & roles','cv|resume|hire|hiring|available|availability|location|bengaluru|सीवी|रिज्यूमे','Based in Bengaluru. The portfolio lists immediate availability for entry-level finance roles. Choose a CV below.','बेंगलुरु में एंट्री लेवल फाइनेंस भूमिकाओं के लिए तुरंत उपलब्ध। नीचे CV चुनें।','#roles'],
['Contact','contact|email|linkedin|connect|reach|संपर्क','Use the public email or LinkedIn link on the contact page.','संपर्क सेक्शन से ईमेल या LinkedIn खोलें।','#contact'],
['Wipro peer study','wipro|tcs|hcl|peer analysis|विप्रो','Rajesh compared Wipro with TCS, Infosys and HCL Technologies.\n\nHe looked at sales CAGR (annualised growth) and how quickly customers paid. This helps separate growth in sales from cash collection.','यह BBA प्रोजेक्ट चार IT कंपनियों की बिक्री की वृद्धि और वसूली की तुलना करता है। पूरी रिपोर्ट के लिए अनुमति चाहिए।','#wipro-project'],
['Infosys DCF','infosys|dcf|intrinsic value|discounted cash flow|valuation|डीसीएफ','Discounted cash flow (DCF) estimates what future cash flows are worth today.\n\nTry it in the Infosys model. Raise the discount rate from 10% to 12% and keep growth unchanged. The present value falls because each future rupee is worth less today.','DCF भविष्य के अनुमानित कैश फ्लो की आज की कीमत निकालता है। Infosys मॉडल में बाकी मान समान रखकर डिस्काउंट रेट बढ़ाएँ। वर्तमान मूल्य घटेगा। यह अभ्यास है।','#dcf-sample'],
['FP&A · Budget vs actual','fp&a|fpa|budget|variance|forecast|बजट','FP&A means Financial Planning and Analysis. It helps explain why actual results differ from the budget.\n\nIn this example, operating profit was ₹23 lakh against a ₹30 lakh plan.\n\nUnfavourable variance = ₹4 lakh lower sales + ₹3 lakh higher costs = ₹7 lakh.','उदाहरण में ₹30 लाख की जगह ₹23 लाख का परिचालन लाभ हुआ। आय ₹4 लाख कम और खर्च ₹3 लाख अधिक होने से ₹7 लाख का अंतर आया।','#fpa-sample'],
['Project desk','projects?|portfolio|samples|प्रोजेक्ट','Explore the public project summaries and interactive models.','सार्वजनिक प्रोजेक्ट और मॉडल देखें।','#desk'],
['Finance library','books?|library|reading|किताब','Search a title or topic to find a lesson from the public study guides.','किताब या विषय का नाम लिखकर पाठ खोजें।','#reading-list'],
['Company explorer','companies|company|watchlist|sectors?|कंपनी','Enter a company name or ticker. These profiles are for research practice.','कंपनी का नाम या टिकर लिखें। ये प्रोफाइल अध्ययन के लिए हैं।','#research-watchlist'],
['Interview coach','interview|mock|इंटरव्यू','Choose a role to practise a question and compare your reasoning with a sample answer.','भूमिका चुनें और अपने उत्तर की तुलना उदाहरण से करें।','interviews.html?v=27'],
['Credentials','certificates?|certifications?|credentials|nism|प्रमाणपत्र','Review the credentials listed on the portfolio.','पोर्टफोलियो में दिए प्रमाणपत्र देखें।','#certifications'],
['Excel appraisal','excel|npv|irr|modelling|modeling','Explore the project appraisal example and its assumptions.','प्रोजेक्ट के अनुमान और गणना देखें।','#excel-model'],
['Currency risk','forex|hedge|hedging|usd|fx','Explore the USD/INR hedging case.','USD/INR हेजिंग का उदाहरण देखें।','#fx-case-study']
];
function show(i){const e=entries[i],r=card(e[0],e[hi?3:2],L('Source · Public portfolio','स्रोत · सार्वजनिक पोर्टफोलियो'));link(r,L('Open source','स्रोत देखें'),e[4]);
if(i===1){link(r,'Master CV','./Rajesh-Gautom-Master-CV.pdf');roles.forEach((n,j)=>link(r,n,'./cvs-'+keys[j]+'.pdf'))}
if(i===3)link(r,'Request access','#request-project');
if(i===6)[3,4,5,11,12].forEach(j=>btn(r,entries[j][0],()=>show(j)));
if(i===9)btn(r,'Start →',()=>switchTo(2));
if(i===4||i===5)btn(r,'Practise →',()=>{role=i-3;switchTo(2)})
}


const normalize=s=>s.toLowerCase().replace(/[^\p{L}\p{M}\d&]+/gu,' ').trim();
const words=s=>[...new Set(normalize(s).split(' ').filter(w=>w.length>1&&!/^(how|tell|me|about|please|can|what|when|why|where|who|is|the|of|in|an|to|and|do|you|does|define|explain|meaning|example|for|with|hai|hota|kya|ki|ka|ke|batao|bataiye|samjhao|mujhe|क्या|है|का|की|बताइए|समझाइए)$/.test(w)))];
const has=(s,v)=>(' '+s+' ').includes(' '+normalize(v)+' ');
function company(q){return [...(window.explorerData?.stocks||[])].filter(x=>has(q,x.n)||(x.s.length>2&&has(q,x.s))||x.n.length>5&&q.length>=5&&normalize(x.n).startsWith(q)).sort((a,b)=>b.n.length-a.n.length)[0]}
function companyCard(x,live){
const r=card(x.n,live?L('I cannot verify live figures here. Check the reporting date on the company or exchange page.','लाइव आँकड़े यहाँ सत्यापित नहीं हैं। कंपनी या एक्सचेंज की रिपोर्ट की तारीख जाँचें।'):x.t+' · '+x.m+'\n\n'+L('Revenue driver','आय का स्रोत')+' · '+x.r+'\n\n'+L('Research question','अध्ययन प्रश्न')+' · '+x.q,'Finance 360° · Company Explorer');
link(r,'Company',x.w);link(r,'Investor relations',x.ir);link(r,'BSE',x.b);link(r,'Explorer','#research-watchlist')
}
async function questions(){
 if(bank)return bank;
 const res=await fetch('interviews.html?v=27');if(!res.ok)throw Error();
 const raw=(await res.text()).split('const [keys,names,roles,projects,anchors,data]=')[1].split('\n')[0].trim().replace(/;$/,'');
 const parsed=JSON.parse(raw);if(parsed[0].join()!=keys.join())throw Error();
 bank=parsed[5].map(groups=>groups.flatMap(g=>g.rows.map(([q,a],j)=>({q,a,n:g.start+j}))));
 return bank
}
const ref=(i,n)=>'interviews.html?v=27&n='+n+'#'+keys[i];
function fallback(){link(card('',L('The question bank could not load. Open the booklet directly.','बुकलेट सीधे खोलें।')),'Interview booklets',book(role))}
let last={};
async function practice(){
 const id=++turn,i=role;
 try{
 const pool=(await questions())[i];if(id!==turn)return;
 const n=((last[i]??-1)+1)%pool.length;last[i]=n;const x=pool[n];current={x,i};
 const r=card(roles[i]+' · '+(n+1),x.q,L('Type your answer for a keyword check, or reveal the sample.','जवाब लिखें या उदाहरण देखें।'));
 btn(r,L('Show answer','उत्तर देखें'),()=>review(x,i,''));btn(r,L('Next','अगला'),practice);link(r,'Booklet',ref(i,x.n));input.placeholder=L('Your answer…','अपना जवाब लिखें…')
 }catch{if(id===turn)fallback()}
}
function review(x,i,s){
 current=null;role=i;
 const terms=words(x.a).filter(w=>w.length>4&&!/would|could|should|their|there|which|these|those|before|after|other|using|first|because/.test(w));
 const missing=terms.filter(w=>!has(normalize(s),w)).slice(0,4);
 const note=s?L('Word comparison only, not a correctness score. ','यह शब्दों की तुलना है, अंक नहीं। ')+(missing.length?L('Compare these terms with your reasoning · ','इन शब्दों पर गौर करें · ')+missing.join(', '):L('Check your assumptions and conclusion.','अपने अनुमान और निष्कर्ष जाँचें।')):'';
 const r=card(L('Sample answer','नमूना उत्तर'),x.a,note);link(r,roles[i]+' #'+x.n,ref(i,x.n));btn(r,L('Next question','अगला प्रश्न'),practice);btn(r,L('Change role','भूमिका बदलें'),()=>switchTo(2));input.placeholder=L('Choose next or ask a question','अगला चुनें या सवाल लिखें')
}
async function lookup(q,id){
 const ws=words(q);if(!ws.length)return false;
 const matches=[];
 function match(title,body,src,href,boost=0){
 const t=normalize(title),b=normalize(body);
 if(!ws.every(w=>has(t,w)||has(b,w)))return;
 const score=ws.filter(w=>has(t,w)).length*5+boost+(t===ws.join(' ')?10:0);
 if(score>=5)matches.push({title,body,src,href,score})
 }
 for(const g of window.financeGuides||[]){
 match(g.t,g.au+' · '+g.topic+'\n'+g.edition,'Finance library','#reading-list',4);
 g.rows.forEach(([t,m,e],j)=>match(t,m+'\n'+e,g.t+' · Study guide '+(j+1),'#reading-list',1))
 }
 try{(await questions()).forEach((group,i)=>group.forEach(x=>match(x.q,x.a,roles[i]+' · #'+x.n,ref(i,x.n))))}catch{}
 if(id!==turn)return true;
 if(!matches.length)return false;
 const best=matches.sort((a,b)=>b.score-a.score).filter((m,i,a)=>a.findIndex(x=>x.title===m.title)===i).slice(0,3);
 function draw(m){const r=card(m.title,m.body,L('Related study material · English','संबंधित अध्ययन सामग्री · अंग्रेज़ी'));link(r,m.src,m.href);
 best.filter(a=>a!==m).forEach(a=>btn(r,a.title,()=>draw(a)))}
 draw(best[0]);return true
}
const ratios=[
 ['roe|return on equity','ROE · Return on equity','How much profit did shareholders’ capital earn?','शेयरधारकों की पूँजी पर कितना मुनाफा हुआ?','Net income to common shareholders ÷ Average common equity × 100','₹12 lakh ÷ ₹100 lakh = 12%','A company can lift ROE by borrowing more. Check its debt too.','कर्ज बढ़ने से भी ROE बढ़ सकता है। कर्ज की जाँच करें।'],
 ['roce|return on capital employed','ROCE · Return on capital employed','How well does a business use long-term capital to generate operating profit?','लंबी अवधि की पूँजी से कितना परिचालन लाभ मिला?','Operating profit (EBIT) ÷ Average capital employed × 100','₹18 lakh ÷ ₹120 lakh = 15%','Here, capital employed means total assets less current liabilities.','यहाँ कुल संपत्ति में से चालू देनदारियाँ घटाकर पूँजी निकाली है।'],
 ['cagr|compound annual growth rate','CAGR · Annualised growth','What steady annual growth rate would take sales from the first value to the last?','बिक्री को शुरुआती स्तर से अंतिम स्तर तक ले जाने वाली सालाना चक्रवृद्धि दर।','[(End ÷ Start)^(1 ÷ Years) − 1] × 100','₹100 → ₹121 in 2 years = 10% CAGR','Actual growth can vary each year.','हर साल की वास्तविक वृद्धि अलग हो सकती है।'],
 ['eps|earnings per share','EPS · Earnings per share','Basic EPS tells you how much profit belongs to each ordinary share.','प्रति साधारण शेयर कितनी कमाई हुई?','Profit for ordinary shareholders ÷ Weighted average ordinary shares','₹20 lakh ÷ 5 lakh shares = ₹4 per share','A buyback can increase EPS even if profit stays flat.','शेयर बायबैक से मुनाफा समान रहने पर भी EPS बढ़ सकता है।'],
 ['fcf|free cash flow','FCF · Free cash flow','How much cash is left after funding operations and capital spending?','कारोबार और पूँजीगत खर्च के बाद कितनी नकदी बची?','Operating cash flow − Capital expenditure','₹80 lakh − ₹30 lakh = ₹50 lakh','Check how the company defines FCF before comparing peers.','तुलना से पहले हर कंपनी की FCF परिभाषा जाँचें।'],
 ['gross margin|gross profit margin','Gross profit margin','How much of each sale remains after the cost of goods sold?','माल की लागत के बाद बिक्री का कितना भाग बचता है?','(Revenue − Cost of goods sold) ÷ Revenue × 100','(₹100 − ₹65) ÷ ₹100 = 35%','Selling costs and overheads can reduce the final profit.','अन्य खर्चों से अंतिम लाभ कम हो सकता है।'],
 ['current ratio','Current ratio','Can current assets cover short-term obligations on paper?','क्या चालू संपत्ति से चालू देनदारियाँ पूरी हो सकती हैं?','Current assets ÷ Current liabilities','₹150 lakh ÷ ₹100 lakh = 1.5×','Slow-moving inventory may be difficult to turn into cash.','धीमी बिक्री वाला स्टॉक जल्दी नकदी में नहीं बदलता।'],
 ['net margin|net profit margin','Net profit margin','How much of each rupee of sales becomes profit after tax?','बिक्री के हर रुपये में कर के बाद कितना लाभ बचा?','Profit after tax ÷ Revenue × 100','₹8 lakh ÷ ₹100 lakh = 8%','Check for one-time gains before comparing years.','तुलना से पहले एक बार के लाभ की जाँच करें।']
];
function explainRatio(q){
 const v=ratios.find(x=>x[0].split('|').some(w=>has(q,w)));
 if(!v)return false;
 const r=card(v[1],v[hi?3:2]+'\n\n'+v[4]+'\n'+v[5]+'\n\n'+L('Analyst tip','ध्यान दें')+' · '+v[hi?7:6],L('Illustrative numbers · Simplified formula','काल्पनिक आँकड़े · सरल सूत्र'));
 link(r,L('Related practice','अभ्यास'), 'interviews.html?v=27&q='+encodeURIComponent(({roe:'equity',roce:'return on capital',fcf:'cash flow','current ratio':'liquidity'})[v[0].split('|')[0]]||v[0].split('|')[0])+'#equity');
 btn(r,L('More ratios','अन्य अनुपात'),()=>{const panel=card(L('Financial ratios','वित्तीय अनुपात'));ratios.forEach(x=>btn(panel,x[1],()=>ask(x[0].split('|')[0])))});
 return true
}
const options={expectedInputs:[{type:'text',languages:['en']}],expectedOutputs:[{type:'text',languages:['en']}]};
const glossary=[
['wacc','WACC','WACC is the weighted average cost of capital. It combines the return shareholders expect with the after-tax cost of debt.\n\nExample · 60% equity at 12% and 40% debt at 6% after tax.\nWACC = (0.60 × 12%) + (0.40 × 6%) = 9.6%.','इक्विटी और कर के बाद कर्ज की लागत का भारित औसत। उदाहरण में 60% × 12% + 40% × 6% = 9.6%।',1,13],
['ebitda','EBITDA','Earnings before interest, taxes, depreciation and amortisation. It does not show the cash spent on equipment or tied up in inventory.','ब्याज, टैक्स, मूल्यह्रास और अमॉर्टाइजेशन से पहले की कमाई। यह नकद प्रवाह से अलग है।',4,341],
['npv','Net present value','Add the present values of all cash inflows and outflows, including the initial cost. Pay ₹100 now, receive ₹121 in two years at a 10% discount rate. NPV = 121 / 1.1² − 100 = ₹0.','सभी नकद आवक और भुगतान की आज की कीमत जोड़ें। आज ₹100 लगाकर दो साल बाद ₹121 मिले तो 10% पर NPV शून्य है।',3,8],
['irr','Internal rate of return','IRR is a discount rate at which NPV equals zero. A ₹100 investment returning ₹110 after one year has a 10% IRR.','वह डिस्काउंट रेट जिस पर NPV शून्य हो। आज ₹100 लगाकर एक साल बाद ₹110 मिलने पर IRR 10% है।',3,7],
['moat','Competitive moat','A lasting advantage that makes it hard for competitors to win customers or erode profits. Test a distribution advantage by comparing delivery times, stock availability and dealer loyalty.','ऐसी टिकाऊ बढ़त जिसे प्रतियोगी आसानी से दोहरा न सकें। डिलीवरी की गति, स्टॉक और डीलर की वफादारी जाँचें।',0,15],
['working capital','Working capital','Net working capital is current assets less current liabilities. For operating analysis, define which items are included. A build-up of inventory uses cash, all else equal.','चालू संपत्ति में से चालू देनदारियाँ घटाएँ। बाकी बातें समान हों तो ज्यादा स्टॉक में अधिक पैसा फँसता है।',4,10],
['p e','Price / earnings','Share price divided by earnings per share for the same share class. At ₹200 per share and ₹10 EPS, P/E is 20×. Check whether EPS is historical or forecast.','शेयर की कीमत को प्रति शेयर आय से भाग दें। ₹200 ÷ ₹10 = 20 गुना।',4,345],
['equity research','Equity research','Study a business, its financial results, risks and valuation to form a view on its shares. Begin with how the company earns money, then test the explanation against its cash flows.','कंपनी का कारोबार, नतीजे, जोखिम और मूल्यांकन समझना। पहले जानें कमाई कैसे होती है, फिर नकदी से मिलान करें।',0,2],
['operating margin','Operating margin','Operating profit divided by revenue. In the portfolio example, ₹23 lakh / ₹96 lakh = 23.96%, compared with the 30% budget.','परिचालन लाभ ÷ बिक्री। उदाहरण में ₹23 लाख ÷ ₹96 लाख = 23.96%। बजट 30% था।',2,1]
];
function define(q){
 const term=glossary.find(x=>has(q,x[0]));if(!term||words(q).length>4)return false;
 const [key,name,en,hindi,i,n]=term,r=card(name,L(en,hindi),L('Study note · Related example','अध्ययन नोट · संबंधित उदाहरण'));
 if(key==='operating margin')link(r,'Budget example','#fpa-sample');else link(r,roles[i]+' #'+n,ref(i,n));
 if(key==='ebitda')link(r,'EBITDA definition','https://www.sec.gov/Archives/edgar/vprr/0606/06062623.pdf#page=42');
 if(key==='equity research')link(r,'Wipro study','#wipro-project');
 return true
}
async function routeAI(q,id){
 if(!ai||/[^\x00-\x7F]/.test(q))return false;
 let session;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500);
 try{
 session=await window.LanguageModel.create({...options,signal:controller.signal});
 const raw=await session.prompt('Select the single closest portfolio section for the following user question. Reply with one number only. Reply 99 if unrelated. '+entries.map((e,i)=>i+' '+e[0]).join(', ')+'\nQuestion '+JSON.stringify(q),{signal:controller.signal});
 if(id!==turn)return true;
 if(/^\d+$/.test(raw.trim())&&entries[+raw]){const r=card(L('Suggested by on-device AI','डिवाइस AI का सुझाव'),entries[+raw][0]);btn(r,L('View section answer','उत्तर देखें'),()=>show(+raw));return true}
 }catch{}finally{clearTimeout(timer);session?.destroy()}
 return false
}
function external(s,live=false){
 const r=card(L('Check an outside source','बाहरी स्रोत देखें'),live?L('I have no verified live figure. Check a dated release or exchange filing.','लाइव आँकड़ा सत्यापित नहीं है। तारीख सहित रिपोर्ट देखें।'):L('No confirmed answer from the portfolio. Choose a source below. Only click if your question is public.','पोर्टफोलियो में पक्का जवाब नहीं मिला। केवल सार्वजनिक सवाल ही बाहर खोजें।'),L('External links send your search to the selected service.','चुनने पर आपका सवाल उस सेवा को जाएगा।'));
 btn(r,L('Open Web search','वेब खोज खोलें'),()=>{switchTo(3);activateWeb5();input.value=s;input.focus()});
 if(live){link(r,'NSE','https://www.nseindia.com/');link(r,'RBI','https://www.rbi.org.in/');link(r,'MoSPI','https://www.mospi.gov.in/')}
 else btn(r,L('Get an answer from Wikipedia','विकिपीडिया से उत्तर पाएँ'),()=>wiki(s));
 link(r,'Google Search','https://www.google.com/search?q='+encodeURIComponent(s))
}
const aliases=[
 ['inflation','mehngai|mahangai|mehangai|महंगाई|महँगाई|मुद्रास्फीति|prices keep rising|prices rise|prices go up'],
 ['gross domestic product','gdp|g d p|जीडीपी|सकल घरेलू उत्पाद'],
 ['reserve bank of india','rbi|r b i|आरबीआई|भारतीय रिजर्व बैंक'],
 ['securities and exchange board of india','sebi|सेबी'],
 ['compound interest','compounding|interest on interest|chakravarti byaj|चक्रवृद्धि ब्याज'],
 ['stock market','share bazar|share bajar|share market|शेयर बाजार|शेयर मार्केट'],
 ['mutual fund','mutual funds|म्यूचुअल फंड'],
 ['artificial intelligence','ai|एआई|कृत्रिम बुद्धिमत्ता'],
 ['photosynthesis','प्रकाश संश्लेषण|plants make food|plants make their own food|plants prepare food'],
 ['sky blue','aasman neela|asman nila|आसमान नीला|आकाश नीला'],['solar eclipse','सूर्य ग्रहण|सूर्यग्रहण|surya grahan'],
 ['capital','rajdhani|raajdhani|rajdhanee|राजधानी'],
 ['founder','founders|founded|kisne banaya|kisne shuru kiya|kisne banayi|kisne ki|kisne|who started|sthapna|sthapana|संस्थापक|स्थापना'],
 ['nepal','नेपाल'],['canada','कनाडा'],['germany','जर्मनी'],['united states','अमेरिका'],['india','bharat|hindustan|भारत|इंडिया'],['japan','जापान'],['france','फ्रांस'],['australia','ऑस्ट्रेलिया'],
 ['albert einstein','आइंस्टीन|अल्बर्ट आइंस्टीन'],['apj abdul kalam','abdul kalam|अब्दुल कलाम|a p j abdul kalam'],
 ['mount everest','everest|एवरेस्ट'],['virat kohli','विराट कोहली']
];
const stop=new Set(('what whats who whom whose was were when where which why does did do are is s an it a on by the of to and give could tell please explain simple language in detail words meaning how can would you me about for want know called name define makes briefly information full form work works working exactly actually really i like understand details information some briefly describe example examples with english hindi hinglish janna chahta hun hoon bataenge batana zara mujhe muje mere ko aap ap batao bataiye bataye bataiyein btao batana bta bata dijiye dijie do samjhao samjhaiye samjha samjhaie matlab mtlb kya kiya kia kyaa ka ki ko ke hai hain he h ha hota hoti hote tha thi the kon kaun konsa sa si kahan kaha kab koun kounsi kaunsi bata btaiye kar sakte ho skte boliye bataiyein bataiyega kyun kyu kaise kese ne dikhta dikhta dikhai deta looks look appear appears mein mai me se bare baare thoda kuch zara jara ek ji aur pura easy shabdo shabdon bhasha kya mujhe dedo bataiye na tarah tarike iska uska kis cheez chij kaam karta karti karte btao samajhna bas ye yeh yah किस क्या है हैं कौन सा कब कहाँ कहां कैसे क्यों मुझे सी का की के बारे में एक बताओ बताइए बताएं बता दो समझाओ समझाइए होता होती थे था को से नाम सरल भाषा और उदाहरण दीजिए काम करता करती दिखता').split(' '));
function topic(s){
 let q=' '+normalize(s)+' ';
 for(const [term,variants] of aliases){
  if(has(q,term))continue;
  for(const variant of variants.split('|')){
   if(q.includes(' '+variant+' ')){q=q.replace(' '+variant+' ',' '+term+' ');break}
  }
 }
 return [...new Set(q.trim().split(/ +/).filter(w=>w&&!stop.has(w)))].join(' ')
}
const fixtures=[
 ['india','New Delhi','नई दिल्ली'],['japan','Tokyo','टोक्यो'],['france','Paris','पेरिस'],['australia','Canberra','कैनबरा'],['nepal','Kathmandu','काठमांडू'],['canada','Ottawa','ओटावा'],['germany','Berlin','बर्लिन'],['united states','Washington, D.C.','वॉशिंगटन डीसी'],['united kingdom','London','लंदन']
];
function direct(t,s){
 const place=t.replace(/\bcapital\b/g,'').trim().replace(/^(usa|us|america)$/,'united states').replace(/^uk$/,'united kingdom');
 const capital=fixtures.find(x=>x[0]===place);
 const hindi=hi||/\b(kya|kiya|hai|kaun|kon|batao|rajdhani|bataiye|samjhao|hota|kaise)\b/.test(normalize(s));
 if(has(t,'capital')&&capital){
 const country=place.replace(/\b\w/g,c=>c.toUpperCase());
 const r=card(capital[1],hindi?({'India':'भारत','Japan':'जापान','France':'फ्रांस','Australia':'ऑस्ट्रेलिया','Nepal':'नेपाल','Canada':'कनाडा','Germany':'जर्मनी','United States':'अमेरिका','United Kingdom':'ब्रिटेन'}[country]||country)+' की राजधानी '+capital[2]+' है।':capital[1]+' is the capital of '+(/united/.test(place)?'the ':'')+country+'.',L('General knowledge · Reference','सामान्य ज्ञान · संदर्भ'));
 link(r,'Wikipedia','https://en.wikipedia.org/wiki/'+encodeURIComponent(capital[1].replaceAll(' ','_')));return true
 }
 const items=[
 ['sky blue','Why is the sky blue?','Air molecules scatter shorter wavelengths of visible light more strongly than longer wavelengths. Blue light reaches your eyes from many directions, making the daytime sky look blue.','हवा के अणु लाल की तुलना में नीली रोशनी को ज़्यादा बिखेरते हैं। इसलिए दिन में आकाश नीला दिखता है।','https://spaceplace.nasa.gov/blue-sky/en/'],
 ['inflation','Inflation','A general rise in prices reduces what your money can buy. A basket that cost ₹100 last year would cost ₹106 after 6% inflation.','महँगाई में चीज़ों के दाम औसतन बढ़ते हैं। 6% महँगाई पर पिछले साल ₹100 में मिलने वाला सामान अब ₹106 का होगा।'],
 ['gross domestic product','Gross domestic product','GDP measures the value of final goods and services produced within a country over a period. Real GDP adjusts for changes in prices.','GDP देश के अंदर एक अवधि में बनी अंतिम वस्तुओं और सेवाओं का कुल मूल्य है। Real GDP में कीमतों के बदलाव का असर हटाया जाता है।'],
 ['compound interest','Compound interest','You earn interest on the original amount and on past interest. At 10% compounded annually, ₹1,000 becomes ₹1,100 after one year and ₹1,210 after two.','चक्रवृद्धि ब्याज में मूल रकम के साथ पुराने ब्याज पर भी ब्याज मिलता है। सालाना 10% पर ₹1,000 एक साल में ₹1,100 और दो साल में ₹1,210 बनते हैं।'],
 ['photosynthesis','Photosynthesis','Plants use light energy to turn water and carbon dioxide into sugars. They release oxygen in the process.','पौधे सूर्य की रोशनी की मदद से पानी और कार्बन डाइऑक्साइड से शर्करा बनाते हैं। इस प्रक्रिया में ऑक्सीजन निकलती है।'],
 ['reserve bank of india','Reserve Bank of India','The RBI is India’s central bank. It conducts monetary policy, regulates banks and manages currency.','RBI भारत का केंद्रीय बैंक है। यह मौद्रिक नीति, बैंकों की निगरानी और मुद्रा प्रबंधन का काम करता है।','https://www.rbi.org.in/'],
 ['securities and exchange board of india','Securities and Exchange Board of India','SEBI protects investors and regulates and develops India’s securities market.','SEBI निवेशकों के हितों की रक्षा करता है और भारत के प्रतिभूति बाजार का नियमन और विकास करता है।','https://www.sebi.gov.in/'],
 ['artificial intelligence','Artificial intelligence','AI software uses patterns in data to make predictions or generate content. For example, a spam filter estimates whether a message is unwanted.','AI डेटा में पैटर्न के आधार पर अनुमान लगाता है या सामग्री बनाता है। उदाहरण के लिए, स्पैम फ़िल्टर पहचानता है कि कौन सा ईमेल अनचाहा हो सकता है।']
 ];
 const item=items.find(x=>x[0]===t);
 if(!item)return false;
 link(card(item[1],item[hindi?3:2],L('Short explanation · Reference','सरल अर्थ · संदर्भ')),item[4]?'Official site':'Wikipedia',item[4]||'https://en.wikipedia.org/wiki/'+item[1].replaceAll(' ','_'));return true
}
async function wiki(s){
 const id=++turn,t=topic(s),lang=/[\u0900-\u097F]/.test(t)?'hi':'en';
 const site='https://'+lang+'.wikipedia.org';
 const r=card('',L('Searching Wikipedia…','विकिपीडिया पर खोज रहे हैं…'));
 try{
 if(!t||t.length>120)throw Error();
 const keys=t.split(' '),rel=keys.filter(w=>/^(capital|founder|born|invented|height|population|discovered)$/.test(w)),subject=keys.filter(w=>!rel.includes(w)).join(' ')||t;
 const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:subject,gsrlimit:4,prop:'extracts',exintro:1,explaintext:1,exchars:2000,exlimit:4,format:'json',origin:'*'});
 const res=await fetch(site+'/w/api.php?'+params,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8500)});
 const pages=Object.values((await res.json()).query?.pages||{}).filter(p=>p.extract&&!/may refer to|can refer to/i.test(p.extract.slice(0,120))).sort((a,b)=>a.index-b.index);
 if(!pages.length)throw Error();if(id!==turn)return;
 if(!pages.some(p=>subject.split(' ').some(w=>has(normalize(p.title+' '+p.extract),w))))throw Error();
 const score=p=>Number(normalize(p.title)===subject)*100+subject.split(' ').filter(w=>has(p.title.toLowerCase(),w)).length*3-p.index;
 pages.sort((a,b)=>score(b)-score(a));
 const page=pages[0],sentences=(typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(lang,{granularity:'sentence'}).segment(page.extract)].map(x=>x.segment.trim()):page.extract.split(/(?<=[.!?।])\s+/)).filter(x=>x.length>15&&!x.endsWith('...'));
 if(!sentences.length)throw Error();
 let parts=sentences.slice(0,2);
 if(rel.length){
 const relevant=sentences.find(x=>rel.some(w=>w==='founder'?/found(ed|er)|established/i.test(x):w==='height'?/height|tall|metres|elevation/i.test(x):has(normalize(x),w)));
 if(relevant)parts=[relevant]
 }
 r.parentNode.remove();
 const row=card(page.title,parts.join(' ').slice(0,850),L('Related Wikipedia passage · Check the original references','विकिपीडिया का संबंधित अंश · मूल संदर्भ जाँचें'));
 link(row,'Wikipedia',site+'/?curid='+Number(page.pageid));
 for(const other of pages.slice(1,3))btn(row,other.title,()=>link(card(other.title,other.extract.slice(0,450)+'…','Wikipedia'),'Wikipedia',site+'/?curid='+Number(other.pageid)));
 link(row,'Google Search','https://www.google.com/search?q='+encodeURIComponent(s));
 }catch{if(id===turn){r.parentNode.remove();const row=card(L('Could not confirm an answer','उत्तर की पुष्टि नहीं हुई'),L('Try the name of a person, place or concept. Check the source before relying on it.','व्यक्ति, जगह या विषय का नाम लिखें। मूल स्रोत भी देखें।'));link(row,'Wikipedia',site+'/wiki/Special:Search?search='+encodeURIComponent(t||s));link(row,'Google Search','https://www.google.com/search?q='+encodeURIComponent(s))}}
 finally{if(id!==turn)r.parentNode.remove()}
}
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
const synth=window.speechSynthesis;
let mic=null,session=0,talking=false,reading=false,utter=null,latestText='',webMode=false;
const voiceStatus=v=>{$('#status5').textContent=v};
function labels5(){
 $('#web5').textContent=L('Web search','वेब खोज');$('#web5').setAttribute('aria-pressed',String(webMode));
 $('#voice5').textContent=talking?L('■ Stop chat','■ बंद करें'):L('Voice chat','वॉइस चैट');
 $('#voice5').setAttribute('aria-pressed',String(talking));
 $('#hear5').textContent=reading?L('Stop audio','आवाज़ रोकें'):L('Listen','सुनें');
 $('#skip6').hidden=!(talking&&reading);$('#more6').hidden=!extra||talking||reading;
 $('#hear5').disabled=(!latestText&&!reading)||!synth||talking;
 $('#start5').textContent=L('Start voice chat','बात शुरू करें');
 $('#speech5').textContent=L('Your browser may process voice online. Each turn sends your spoken question automatically. Wait for Listening before speaking. Web search sends terms to external sources. Stop chat ends the microphone session. Do not share private details.','ब्राउज़र आवाज़ ऑनलाइन प्रोसेस कर सकता है। बोलकर पूछा गया सवाल अपने आप भेजा जाएगा। सुनने का संकेत आने पर बोलें। वेब खोज में शब्द बाहरी सेवाओं पर जाते हैं। बंद करें से माइक रुकता है। निजी जानकारी न बोलें।');
}
function halt5(message=''){
 session++;voiceTurn=false;clearTimeout(recordingTimer);clearTimeout(watchSpeech);talking=false;reading=false;
 const old=mic;mic=null;
 if(old)try{old.abort()}catch{}
 if(utter){utter.onend=utter.onerror=null;utter=null;synth?.cancel()}
 voiceStatus(message);labels5()
}
const languages={'hi-IN':'हिन्दी / Hinglish','en-IN':'English (India)','bn-IN':'বাংলা','ta-IN':'தமிழ்','te-IN':'తెలుగు','mr-IN':'मराठी','gu-IN':'ગુજરાતી','kn-IN':'ಕನ್ನಡ','ml-IN':'മലയാളം','pa-IN':'ਪੰਜਾਬੀ','ur-IN':'اردو','ne-NP':'नेपाली','as-IN':'অসমীয়া','es-ES':'Español','fr-FR':'Français','de-DE':'Deutsch'};
const select=$('#language5');
select.replaceChildren(...Object.entries(languages).map(([k,v])=>new Option(v,k)));
select.value='en-IN';
let retries=0,voiceTurn=false,previous='',extra='',fallbackText='',recordingTimer,watchSpeech;
const locale6=()=>select.value.split('-')[0];
function detect6(t){
 const map=[[/[\u0900-\u097F]/,'hi-IN'],[/[\u0980-\u09FF]/,'bn-IN'],[/[\u0B80-\u0BFF]/,'ta-IN'],[/[\u0C00-\u0C7F]/,'te-IN'],[/[\u0A80-\u0AFF]/,'gu-IN'],[/[\u0C80-\u0CFF]/,'kn-IN'],[/[\u0D00-\u0D7F]/,'ml-IN'],[/[\u0A00-\u0A7F]/,'pa-IN'],[/[\u0600-\u06FF]/,'ur-IN']];
 let code=map.find(([r])=>r.test(t))?.[1];
 if(code==='hi-IN'&&/^(ne|mr)-/.test(select.value)||code==='bn-IN'&&locale6()==='as')return select.value;
 return code||(/^(de|es|fr)-/.test(select.value)&&voiceTurn?select.value:'en-IN')
}
function voices6(code){
 const all=synth?.getVoices?.()||[],lang=code.split('-')[0];
 return all.filter(x=>x.lang.toLowerCase().split(/[-_]/)[0]===lang).sort((a,b)=>Number(b.lang===code)-Number(a.lang===code)||Number(b.localService)-Number(a.localService))
}
function refreshVoices(){
 const list=$('#speaker6'),val=list.value;
 list.replaceChildren(new Option(L('Auto voice','स्वतः आवाज़'),''));
 for(const v of voices6(select.value))list.add(new Option(v.name,v.voiceURI));
 if([...list.options].some(o=>o.value===val))list.value=val;
}
synth?.addEventListener?.('voiceschanged',refreshVoices);
select.onchange=()=>{refreshVoices();$('#web6').checked=webMode};refreshVoices();
function spoken6(text){
 const hindi=detect6(text)==='hi-IN';
 const sentence=text.replace(/https?:\/\/\S+/g,'').replace(/(?:Analyst tip|ध्यान दें) · /g,'').replace(/(?:\.{3}|…).*$/g,'').replace(/[↗·]/g,', ').replace(/₹\s*([\d,.]+)/g,hindi?'$1 रुपये':'$1 rupees').replace(/%/g,hindi?' प्रतिशत ':' percent ').replace(/÷/g,hindi?' भाग ':' divided by ').replace(/×/g,hindi?' गुणा ':' times ').replace(/=/g,hindi?' बराबर ':' equals ').replace(/\b(EBITDA|FCF|CAGR|DCF|WACC|ROCE|ROE|EPS|RBI|SEBI|NPV|GDP|IRR|P\/E)\b/g,x=>({EBITDA:'ebitda',WACC:'wack',SEBI:'sebi'}[x]||x.split('').join(' '))).replace(/\s+/g,' ').trim();
 return sentence
}
function read5(text,token,full=false){
 if(!synth||!window.SpeechSynthesisUtterance||!text){halt5(L('No audio available. Read the answer above.','जवाब ऊपर पढ़ें।'));return}
 const parts=spoken6(text).match(/.{1,155}(?:[।!?。]|\.(?=\s|$)|$)|.{1,155}(?:\s|$)|.{1,155}/gu)||[];
 if(!full&&parts.length>2){extra=parts.slice(2).join(' ');parts.length=2}
 else extra='';
 $('#more6').hidden=!extra;
 reading=true;labels5();voiceStatus(L('Speaking · tap Skip to interrupt','जवाब सुनें · रोकने के लिए Skip दबाएँ'));
 function next(){
 if(token!==session)return;
 const line=parts.shift();
 if(!line){reading=false;utter=null;labels5();voiceStatus('');if(talking)setTimeout(()=>listen5(token),550);return}
 const u=new SpeechSynthesisUtterance(line);
 u.lang=detect6(line);u.rate=Number($('#speed6').value);
 const voices=voices6(u.lang);
 const selected=voices.find(x=>x.voiceURI===$('#speaker6').value)||voices[0];
 if(selected)u.voice=selected;
 utter=u;
 u.onend=()=>{if(token!==session||utter!==u)return;clearTimeout(watchSpeech);next()};
 u.onerror=()=>{if(token===session&&utter===u)halt5(L('Voice unavailable. Try another language or voice.','दूसरी भाषा या आवाज़ चुनें।'))};
 watchSpeech=setTimeout(()=>{if(utter===u)halt5(L('Audio paused. Tap Listen to retry.','फिर से सुनें दबाएँ।'))},30000);
 try{synth.speak(u)}catch{halt5(L('Audio unavailable','आवाज़ उपलब्ध नहीं है'))}
 }
 next()
}
$('#skip6').onclick=()=>{if(!reading||!talking)return;const token=++session;clearTimeout(watchSpeech);utter=null;synth.cancel();reading=false;labels5();listen5(token)};
$('#more6').onclick=()=>{const t=extra;halt5();if(t)read5(t,session,true)};
function listen5(token){
 if(token!==session||!talking||!d.open||document.hidden||mic)return;
 let rec;try{rec=new Recognition()}catch{halt5('Use keyboard dictation.');return}
 mic=rec;rec.lang=select.value;
 rec.continuous=false;rec.interimResults=true;rec.maxAlternatives=3;
 let transcript='',partial='',timeout=false;
 const valid=()=>token===session&&mic===rec&&talking;
 rec.onstart=()=>{if(valid()){voiceStatus(L('Listening…','सुन रहा हूँ…'));recordingTimer=setTimeout(()=>{if(valid()){timeout=true;try{rec.stop()}catch{halt5()}}},25000)}};
 rec.onresult=e=>{
 if(!valid())return;
 const rows=Array.from(e.results);
 partial=rows.map(x=>x[0].transcript).join(' ').trim().slice(0,200);
 transcript=rows.filter(x=>x.isFinal!==false).map(x=>x[0].transcript).join(' ').trim().slice(0,200);
 voiceStatus('◉ '+partial)
 };
 rec.onerror=e=>{
 if(!valid())return;
 if(e.error==='no-speech')return;
 const why={'not-allowed':'Allow microphone access in your browser.','service-not-allowed':'Voice service blocked. Use keyboard dictation.','network':'Voice service offline. Check your connection.','language-not-supported':'Choose another speech language.','audio-capture':'Check that the microphone is available.'};
 const hindiErrors={'not-allowed':'ब्राउज़र में माइक्रोफ़ोन की अनुमति दें।','service-not-allowed':'वॉइस सेवा उपलब्ध नहीं है। कीबोर्ड का माइक आज़माएँ।','network':'इंटरनेट कनेक्शन जाँचें।','language-not-supported':'दूसरी भाषा चुनें।','audio-capture':'माइक्रोफ़ोन जाँचें।'};
 halt5((locale6()==='hi'?hindiErrors:why)[e.error]||L('Voice paused. Restart to retry.','दोबारा शुरू करें।'))
 };
 rec.onend=async()=>{
 if(!valid())return;
 clearTimeout(recordingTimer);mic=null;
 if(!normalize(transcript)){
 if(!partial&&!timeout&&retries++<1){voiceStatus(L('No speech heard. Trying once more…','फिर से बोलें…'));setTimeout(()=>listen5(token),650);return}
 if(partial)input.value=partial;
 halt5(partial?L('Check the transcript and tap Ask.','शब्द जाँचें और पूछें दबाएँ।'):L('Voice paused. Tap Voice chat to restart.','वॉइस चैट रुकी है। फिर शुरू करें।'));return
 }
 retries=0;
 let cmd=normalize(transcript);
 if(/^(stop|stop chat|end chat|stop listening|रुको|बंद करो|बस|चुप हो जाओ|बंद कर दो|बात बंद करो|stop voice chat)$/.test(cmd)){halt5(L('Voice off','माइक बंद'));return}
 if(/^(repeat|say that again|दोबारा बोलो|फिर से बोलो|फिर बोलो|repeat please|repeat karo)$/.test(cmd)&&latestText){read5(latestText,token);return}
 if(/^(continue|tell me more|more|आगे बोलो|और बताओ|आगे सुनाओ|aur batao)$/.test(cmd)&&extra){read5(extra,token);return}
 voiceStatus(L('Finding an answer…','जवाब खोज रहे हैं…'));
 latestText='';voiceTurn=true;
 try{await ask(transcript)}catch{if(token===session)halt5(L('Please try again.','फिर कोशिश करें।'));return}
 if(token===session&&talking)read5(latestText||L('Please choose an option on screen.','स्क्रीन से एक विकल्प चुनें।'),token)
 };
 try{voiceStatus(L('Starting microphone…','माइक चालू हो रहा है…'));rec.start()}catch{halt5(L('Mic unavailable. Try keyboard dictation.','कीबोर्ड का माइक इस्तेमाल करें।'))}
}

$('#voice5').onclick=()=>{
 if(talking){halt5(L('Voice off','माइक बंद'));return}
 halt5();$('#web6').checked=webMode;refreshVoices();$('#voicePanel5').hidden=!$('#voicePanel5').hidden;
 if(!Recognition||!synth){
 $('#start5').disabled=true;$('#speech5').textContent=L('Voice chat is unavailable here. Use the keyboard mic to enter a question, then tap Listen for audio if supported.','यहाँ वॉइस चैट उपलब्ध नहीं है। कीबोर्ड माइक से सवाल लिखें, फिर सुनें दबाएँ।')
 }
};
$('#start5').onclick=()=>{if(!Recognition||!synth)return;halt5();retries=0;const wants=$('#web6').checked;if(wants!==webMode){switchTo(3);if(wants)activateWeb5()}talking=true;$('#voicePanel5').hidden=true;labels5();listen5(session)};
$('#hear5').onclick=()=>{if(reading){halt5();return}if(latestText){halt5();read5(latestText,session,true)}};
$('#web5').onclick=()=>{const on=!webMode;switchTo(3);if(on)activateWeb5()};
function activateWeb5(){
 webMode=true;labels5();log.replaceChildren();note();
 const row=card(L('Search the web','वेब पर खोजें'),L('Public questions only. Search terms may go to Scaff Search, Wikipedia, GDELT or Crossref. India indicators use World Bank data. Results are excerpts, not verified advice.','केवल सार्वजनिक सवाल पूछें। खोज शब्द Scaff Search, Wikipedia, GDELT या Crossref को भेजे जा सकते हैं। भारत के आँकड़े विश्व बैंक से मिलते हैं। मूल स्रोत जाँचें।'));
 ['India GDP growth','What is blockchain?','Latest RBI news'].forEach(s=>btn(row,s,()=>ask(s)))
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt5()});
window.addEventListener('pagehide',()=>halt5());
root.addEventListener('click',e=>{if((talking||reading)&&e.target.closest('button,a')&&!e.target.closest('#voice5,#hear5,#skip6'))halt5()},true);
labels5();

async function publicData(url,ms=6100){
 const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(ms)});
 if(!res.ok)throw Error();return res.json()
}
function cleanSpeech(s){
 return s.replace(/[०-९]/g,c=>String('०१२३४५६७८९'.indexOf(c))).replace(/\bg[ .]*d[ .]*p\b|जी\s*डी\s*पी/gi,' GDP ').replace(/आर\s*बी\s*आई|आरबीआई/g,' RBI ').replace(/डी\s*सी\s*एफ|\bd[ .]+c[ .]+f\b/gi,' DCF ').replace(/आर\s*ओ\s*ई/g,' ROE ').replace(/ई\s*पी\s*एस/g,' EPS ').replace(/डब्ल्यू\s*ए\s*सी\s*सी|वैक/g,' WACC ').replace(/एन\s*पी\s*वी/g,' NPV ').replace(/एशियन पेंट्स/g,' Asian Paints ').replace(/इन्फोसिस/g,' Infosys ').replace(/विप्रो/g,' Wipro ').replace(/ग्रोथ|वृद्धि दर|विकास दर/g,' growth ').replace(/परसेंट|प्रतिशत|\bpercent\b/gi,'%').replace(/\s+%/g,'%').trim()
}
function shortAnswer6(text,question){
 const segments=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'sentence'}).segment(text)].map(x=>x.segment.trim()):text.split(/(?<=[.!?।])\s+/);
 const complete=segments.filter(x=>x.length>20&&!/…$|\.\.\.$/.test(x));
 const cues=[[/founder|founded|स्थापना|किसने/,/founded|founder|established|स्थापना|संस्थापक/i],[/when|date|year|कब/,/\b(18|19|20)\d\d\b/],[/how much|how many|कितन/,/\d/],[/why|क्यों/,/because|due to|as a result|कारण|क्योंकि/i],[/capital|राजधानी/,/capital|राजधानी/i]];
 const cue=cues.find(x=>x[0].test(question));
 const best=cue&&complete.find(x=>cue[1].test(x));
 const chosen=best||complete.slice(0,2).join(' ')||text;
 return chosen.length>530?chosen.slice(0,510).replace(/\s+\S*$/,'')+'…':chosen
}
function prefer6(s){
 if(voiceTurn&&locale6()!=='en')return locale6();
 if(/[\u0900-\u097f]/.test(s)||(hi&&!voiceTurn)||/\b(kaise|kya|kaun|batao|bataiye|samjhao|hai)\b/i.test(s))return 'hi';
 return detect6(s).split('-')[0]
}
async function reference6(term,lang,collect,q){
 const base='https://'+lang+'.wikipedia.org';
 const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:term,gsrlimit:4,prop:'extracts',exintro:1,explaintext:1,exchars:1150,exlimit:4,format:'json',origin:'*'});
 const data=await publicData(base+'/w/api.php?'+params,4700);
 const list=Object.values(data.query?.pages||{}).sort((a,b)=>a.index-b.index);
 for(const x of list){
 if(!x.extract||/may refer to|can refer to|बहुविकल्पी/.test(x.extract.slice(0,100)))continue;
 collect(x.title,base+'/?curid='+Number(x.pageid),shortAnswer6(x.extract,q),'Wikipedia · '+lang.toUpperCase(),(normalize(x.title)===term?8:5-x.index)+(lang===prefer6(q)?2:0))
 }
}
async function adapt6(text,language){
 if(!text||language==='en'||!window.Translator||detect6(text)!=='en-IN')return '';
 const settings={sourceLanguage:'en',targetLanguage:language};let tr;
 try{
 if(await Translator.availability(settings)!=='available')return '';
 tr=await Translator.create(settings);
 return await tr.translate(text)
 }catch{return ''}finally{tr?.destroy()}
}
function localFollow6(t){
 if(!previous)return false;
 const follow=/^(example|example please|give me an example|give an example|explain again|simple example|formula|formula please|example do|example batao|उदाहरण|उदाहरण दो|एक उदाहरण दो|फॉर्मूला|फार्मूला|इसका उदाहरण दो|इसका फॉर्मूला क्या है|आसान भाषा में बताओ|इसे समझाओ|इसका मतलब क्या है)$/.test(t);
 if(!follow)return false;
 return explainRatio(previous)||define(previous)||direct(previous,previous)
}

function publicURL(s){
 try{const u=new URL(s);if(u.protocol==='https:'&&!u.username&&!u.password&&/^[\w.-]+\.[a-z]{2,}$/i.test(u.hostname)&&!u.port)return u.href}catch{}
 return ''
}
function plain5(t){return String(t||'').replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"').replace(/\s+/g,' ').trim()}
async function web5(s,id){
 const q=normalize(s),t=topic(s)||q;
 const wait=card('',L('Searching public sources…','सार्वजनिक स्रोतों में खोज जारी है…'));
 const preferred=prefer6(s);
 const news=/\b(news|headlines|khabar|samachar)\b|समाचार|खबर/.test(q);
 const india=has(t,'india')||has(q,'india')||/भारत/.test(q);
 const query=t.replace(/\b(latest|today|news|headlines|abhi|khabar|samachar)\b|समाचार|खबर|आज/g,' ').trim()||q;
 const term=(query||s).slice(0,130);
 const records=[];
 function collect(title,url,body,via,rank){
 url=publicURL(url);if(!url||!title)return;
 const desc=plain5(body);
 const header=plain5(title);
 const all=normalize(header+' '+desc);
 const matches=term.split(/\s+/).filter(w=>w.length>=2&&all.includes(w)).length;
 if(!matches)return;
 records.push({title:header.slice(0,145),url,body:shortAnswer6(desc,q),via,rank:rank+matches})
 }
 try{
 const indicator=/gdp|gross domestic product/.test(t)&&!/per capita|ppp|quarter|तिमाही|forecast|projection/.test(q)?(/growth|वृद्धि|बढ़/.test(q)?['NY.GDP.MKTP.KD.ZG','India · Real GDP growth','%']:['NY.GDP.MKTP.CD','India · Nominal GDP','USD']):/inflation/.test(t)&&!/forecast|food|core/.test(q)?['FP.CPI.TOTL.ZG','India · Annual CPI inflation','%']:/population|जनसंख्या/.test(q)?['SP.POP.TOTL','India · Population','people']:null;
 if(india&&indicator&&!news&&!/compare|versus| vs |china|japan|usa|united states/.test(q)){
 const [code,title,unit]=indicator,year=q.match(/\b(?:19|20)\d{2}\b/)?.[0];
 try{
 const url='https://api.worldbank.org/v2/country/IND/indicator/'+code+'?format=json&'+(year?'date='+year:'mrnev=1');
 const v=(await publicData(url,4400))[1].find(x=>x.countryiso3code==='IND'&&x.indicator.id===code&&typeof x.value==='number'&&(!year||x.date===year));
 if(id!==turn)return;
 if(v){
 const num=new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(v.value);
 const hname=title.includes('growth')?'वास्तविक जीडीपी की वृद्धि दर':title.includes('inflation')?'उपभोक्ता महँगाई दर':title.includes('Population')?'जनसंख्या':'जीडीपी';
 const r=card(title,preferred==='hi'?v.date+' में भारत की '+hname+' '+num+(unit==='%'?'%':unit==='USD'?' अमेरिकी डॉलर':'')+' थी। यह विश्व बैंक का सालाना आँकड़ा है।':v.date+' · '+num+(unit==='%'?'%':' '+unit)+'\nAnnual observation from the World Bank.','World Bank · '+code);
 link(r,'World Bank','https://data.worldbank.org/indicator/'+code+'?locations=IN');link(r,'Data',url);return
 }
 }catch{}
 }
 if(id!==turn)return;
 const jobs=[
 publicData('https://search.scaff.dev/api/search?'+new URLSearchParams({q:news?term+' news':term}),4800).then(data=>data.results.slice(0,8).forEach(x=>collect(x.title,x.url,x.snippet||x.description,'Scaff Search',news?2:4))),
 ];
 if(news)jobs.push(publicData('https://api.gdeltproject.org/api/v2/doc/doc?'+new URLSearchParams({query:term.replace(/[^\p{L}\p{M}\d ]/gu,' '),mode:'artlist',format:'json',timespan:'7d',sort:'datedesc',maxrecords:8})).then(data=>data.articles.forEach(x=>collect(x.title,x.url,'','GDELT · '+String(x.seendate||'').slice(0,8).replace(/^(\d{4})(\d{2})(\d{2})$/,'$1-$2-$3'),6))));
 else{
 const lang=detect6(term).split('-')[0];
 jobs.push(reference6(term,lang,collect,q));
 if(preferred!==lang)jobs.push(reference6(term,preferred,collect,q));
 if(!/[\u0900-\u097F]/.test(term))jobs.push(publicData('https://api.crossref.org/works?'+new URLSearchParams({'query.bibliographic':term,rows:3,select:'title,DOI,published,publisher'}),4800).then(data=>data.message.items.forEach(x=>{if(x.DOI)collect(x.title?.[0],'https://doi.org/'+x.DOI,'','Crossref · '+(x.published?.['date-parts']?.[0]?.[0]||'Research'),0)})))
 }
 await Promise.allSettled(jobs);if(id!==turn)return;
 const seen=new Set(),list=records.sort((a,b)=>b.rank-a.rank).filter(x=>{const key=new URL(x.url).hostname;if(seen.has(key))return false;seen.add(key);return true}).slice(0,4);
 const best=list.find(x=>x.body&&x.via.endsWith('· '+preferred.toUpperCase()))||list.find(x=>x.body)||list[0];
 const translated=best?.body?await adapt6(best.body,preferred):'';
 if(id!==turn)return;
 
 const r=card(best?.title||L('No matching results','परिणाम नहीं मिला'),translated||best?.body|| (best?L('Open the source below to read the full article.','पूरा लेख पढ़ने के लिए स्रोत खोलें।'):L('I couldn’t retrieve a matching passage. Try a shorter topic or open the search below.','मिलता हुआ अंश नहीं मिला। छोटे शब्दों से दोबारा खोजें।')),best?best.via+(translated?' · Machine translation':'')+L(' · Check the publication date and source',' · तारीख और स्रोत जाँचें'):undefined);
 if(best){link(r,new URL(best.url).hostname,best.url);
 if(best.body){latestText=translated||best.body;labels5()}
 if(translated)btn(r,'Original',()=>link(card(best.title,best.body,best.via),'Source',best.url));
 }
 list.filter(x=>x!==best).forEach(x=>link(r,x.via+' · '+x.title,x.url));
 link(r,'Google Search','https://www.google.com/search?q='+encodeURIComponent(s))
 }finally{wait.parentNode.remove()}
}

function chatReply(q){
 const hindi=hi||/[\u0900-\u097f]|\b(aap|tum|ap|kya|kaise|kese|kaun|kon|namaste|namaskar|dhanyawad|shukriya|madad|hai|ho|karoge|kya|krte|batao)\b/.test(q);
 const say=(en,hin)=>hindi?hin:en;
 const clean=q.replace(/\b(?:pls|please|plz|sir|bhai|ji|yaar|bro|dear|kindly)\b/g,' ').replace(/\s+/g,' ').trim();
 const hello=/^(?:h+i+|h+y+|h+e+y+|h+a+y+|h+a+i+|h+l+w+|he+l+o+w*|halo|hlo+|hola|yo|namaste|namaskar|नमस्ते|हाय|हैलो|हेलो|नमस्कार|good (?:morning|evening|afternoon)|gm|gud morning)(?= |$)/;
 const greeting=hello.test(clean);
 const body=clean.replace(hello,'').trim().replace(/^(?:rg intelligence|ask rg|rg|there|assistant|buddy|friend)(?: |$)/,'').trim();
 const t=body.replace(/\bu\b/g,'you').replace(/\br\b/g,'are').replace(/\b(?:hu|whu)\b/g,'who').replace(/\bur\b/g,'your').replace(/\bcan u\b/g,'can you').replace(/\s+/g,' ');
 let a;
 if(greeting&&!t){
  a=[say('Hello!','नमस्ते!'),say('I’m RG, Rajesh’s portfolio assistant. What would you like to explore today?','मैं RG हूँ, राजेश का पोर्टफोलियो असिस्टेंट। आज आप क्या जानना चाहेंगे?')];
 }else if(/^(?:(?:who|what) (?:are|is) you(?: exactly)?|who are you assistant|who is rg(?: intelligence)?|who is this|who ryou|whoru|hru who are you|what(?: s| is|s) your name|your name|introduce yourself|tell me about yourself|are you (?:a |an )?(?:bot|ai|human|robot|chatbot|rajesh)|(?:aap|ap|tum|tu) (?:kaun|kon|koun) (?:ho|hai|hain)|(?:kaun|kon) ho (?:aap|tum)|(?:aapka|apka|tumhara) naam kya hai|आप कौन हैं|तुम कौन हो|आपका नाम क्या है)$/.test(t)){
  a=[say('I’m RG Intelligence','मैं RG Intelligence हूँ'),say('I’m the digital assistant on Rajesh Gautom’s Finance 360° website. I can show you his work or explain a finance concept with an example.','मैं राजेश की Finance 360° वेबसाइट का डिजिटल असिस्टेंट हूँ। मैं उनके प्रोजेक्ट दिखा सकता हूँ और फाइनेंस के विषय उदाहरण से समझा सकता हूँ।')];
 }else if(/^(?:how (?:are )?you(?: doing| today| doing today)?|how do you do|hru|how is it going|what s up|whats up|sup|kaise ho(?: aap)?|(?:aap |ap |tum )?(?:kaise|kese) (?:ho|hai|hain)|kya haal hai|कैसे हो|आप कैसे हैं|क्या हाल है)$/.test(t)){
  a=[say('Thanks for asking!','पूछने के लिए शुक्रिया!'),say('I’m ready to help. How are you doing today?','मैं मदद के लिए तैयार हूँ। आप कैसे हैं?')];
 }else if(/^(?:help(?: me)?|support|menu|options|your features|your capabilities|what (?:all )?(?:can|do|will) you do(?: for me)?|(?:how )?(?:can|will|could|do|would) you (?:help|assist|assistant)(?: me| us)?(?: with)?|how (?:to|do i) use (?:this|you)|how (?:you|can you) (?:help|assist|assistant)(?: me)?|what can you (?:help|assist)(?: me)? with|(?:aap |ap |tum )?(?:kya |kya kya |kaise |kese )?(?:meri |mujhe |mera )?(?:help |madad )?(?:kar|kr|karte|krte|karoge|kroge)(?: sakte| skte| sakta)?(?: ho| hai| hain)?|मदद|आप क्या कर सकते हैं|आप मेरी कैसे मदद कर सकते हैं)$/.test(t)){
  a=[say('How I can help','मैं कैसे मदद कर सकता हूँ'),say('I can find Rajesh’s CV, explain the Wipro project, or run a mock interview. For a general question, choose Ask anything. Try “Why is the sky blue?”','मैं राजेश का CV दिखा सकता हूँ, Wipro प्रोजेक्ट समझा सकता हूँ या इंटरव्यू का अभ्यास करा सकता हूँ। सामान्य सवाल के लिए नीचे आखिरी विकल्प चुनें।')];
 }else if(/^(?:thank(?:s+| you)(?: so much| a lot)?|thx|ty|thankyou|shukriya|dhanyawad|धन्यवाद|शुक्रिया|great|nice|awesome|ok|okay|fine|i am fine|i m good|i am good|good|theek hai|ठीक है)$/.test(t)){
  a=[say('Glad to help!','ज़रूर!'),say('What would you like to do next?','अब आप क्या करना चाहेंगे?')];
 }else if(/^(bye+|goodbye|good night|see you|alvida|अलविदा|शुभ रात्रि)$/.test(t)){
  card(say('See you soon!','फिर मिलेंगे!'),say('Come back whenever you want to practise or explore another topic.','जब भी अभ्यास करना हो या कोई सवाल हो, फिर आइए।'));return true
 }else return false;
 const r=card(...a);
 if(current){btn(r,say('Continue interview','अभ्यास जारी रखें'),()=>{if(current)card(roles[current.i],current.x.q)});return true}
 btn(r,say('View CV','CV देखें'),()=>show(1));btn(r,say('Wipro project','Wipro प्रोजेक्ट'),()=>show(3));
 btn(r,say('Finance','फाइनेंस'),()=>switchTo(1));btn(r,say('Mock interview','इंटरव्यू अभ्यास'),()=>switchTo(2));
 btn(r,say('Ask anything','सामान्य सवाल'),()=>switchTo(3));return true
}

async function ask(s){
 const raw=s;s=cleanSpeech(s);const q=normalize(s);
 if(!q)return;
 
 const id=++turn;
 if(/(?:\b(?:pin|pan|aadhaar|passport|address|phone number|token|bank account|medical history|email id|my salary)\b|https?:\/\/|[\d -]{10,}\d)|password|private|passphrase|otp|api key|secret|confidential|private notes|पासवर्ड|गोपनीय|@|\d{9,}/i.test(s)){link(card('Privacy',L('Do not share personal details here. Private notes and restricted documents are outside this guide.','निजी जानकारी यहाँ न लिखें। निजी नोट्स और दस्तावेज़ उपलब्ध नहीं हैं।')),'Request project access','#request-project');return}
 add(log,'aside',raw);
 const pref=prefer6(raw);
 if(voiceTurn||/[\u0900-\u097f]/.test(raw)){hi=pref==='hi';$('#lang').textContent=hi?'English':'हिंदी';labels5()}
 if(current&&/^(show answer|answer|जवाब बताओ|उत्तर बताइए|उत्तर बताओ)$/.test(q)){review(current.x,current.i,'');return}
 if(mode===2&&/^(next|next question|अगला सवाल|अगला प्रश्न)$/.test(q))return practice();
 if(localFollow6(q))return;
 if(voiceTurn&&/^(start interview|mock interview|start mock interview|मॉक इंटरव्यू|इंटरव्यू शुरू करो)$/.test(q)){switchTo(2);return practice()}
 
 if(chatReply(q))return;
 if(current){review(current.x,current.i,s);return}

 let t=topic(s);
 const compact=t.replace(/\b(please|explain|formula|calculation|calculate|example|simple|dijie|dijiye|bataiye)\b|समझाइए|समझाओ|बताइए|उदाहरण|मतलब|आसान|भाषा|शब्दों|दीजिए|बताओ|इसका|फॉर्मूला|फार्मूला/g,' ').replace(/\s+/g,' ').trim();
 if(previous&&/^(and|aur|और) (in |for |में )?(19|20)\d\d/.test(q)){s=previous.replace(/\b(?:19|20)\d{2}\b/g,'')+' '+q.match(/(?:19|20)\d{2}/)[0];t=topic(s)}
 if(!current&&t)previous=compact||t;
 if(!current&&/^(wacc|eps|roe|roce|ebitda|npv|irr|working capital|operating margin|cagr|gross margin|current ratio|net margin|fcf|free cash flow|p e|equity research)$/.test(compact)){
 if(explainRatio(compact)||define(compact))return}
 if(/^(dcf|discounted cash flow)$/.test(compact)){show(4);return}
 if(/^(fp&a|fpa)$/.test(compact)){show(5);return}
 if(webMode&&!/\b(rajesh|gautom|your cv|your resume)\b|राजेश/.test(q)){
 if(voiceTurn&&!/india|भारत|latest|today|news|current/.test(q)&&direct(compact,s))return;
 
 if(/\b(buy|sell|invest in|target price)\b|खरीद|बेच/.test(q)){card('Research only',L('I cannot give personal investment advice.','व्यक्तिगत निवेश सलाह उपलब्ध नहीं है।'));return}
 return web5(s,id)
 }
 if(direct(t,s))return;
 if(mode===3&&/^([0-9]+(?:[.][0-9]+)?)% (?:of )?([0-9]+(?:[.][0-9]+)?)$/i.test(s.trim())){
 const [x,y]=s.match(/\d+(?:\.\d+)?/g).map(Number);
 const value=x*y/100;
 if(Number.isFinite(value))card(L('Percentage','प्रतिशत'),y+' × '+x+' ÷ 100 = '+Number(value.toPrecision(12)),L('Calculated on this device','इस डिवाइस पर गणना हुई'));
 return
 }
 if(has(q,'current ratio')&&!/latest|today|202\d/.test(q)&&t==='current ratio'&&explainRatio(t))return;
 const stock=company(q);
 if(!stock&&!/latest|today|live|202[0-9]/.test(q)&&words(q).length<=4&&explainRatio(q))return;
 if(/\b(latest|today|current|live|news|now|abhi|aaj|price|quarterly results?|stock quote|jobs|vacanc\w*)\b|आज|ताज़ा|भाव|कीमत/.test(q)){if(stock)companyCard(stock,true);else external(s,true);return}
 if(/\b(buy|sell|recommend|invest in|target price)\b|खरीद|बेच/.test(q)){link(card('Research only',L('I cannot give a personal buy or sell call. Review financial statements and risks.','मैं खरीद या बिक्री की व्यक्तिगत सलाह नहीं देता। वित्तीय विवरण और जोखिम देखें।')),'Explorer','#research-watchlist');return}
 if((mode!==3||/mock|practice/.test(q))&&/mock|practice|interview|इंटरव्यू/.test(q)){let j=roles.findIndex((v,i)=>has(q,v)||has(q,keys[i]));if(j>=0)role=j;switchTo(2);return}
 if(mode===3&&!/\b(rajesh|gautom|portfolio|resume|cv|booklets)\b/.test(q)){
 if(explainRatio(t)||define(t))return;
 if(/^(dcf|discounted cash flow|डीसीएफ)$/.test(t)){show(4);return}
 if(/^(fp&a|fpa|budget|variance|बजट)$/.test(t)){show(5);return}
 if(stock&&/\b(business|sector|b2b|b2c)\b/.test(q)){companyCard(stock,false);return}
 if(!t){card(L('Which topic?','किस विषय पर?'),L('Include a name or topic, such as Albert Einstein.','व्यक्ति या विषय का नाम लिखें।'));return}
 return wiki(s)
 }
 if(stock&&(/business|company|model|sector|b2b|b2c|kam|kya kart|कंपनी/.test(q)||!/(wipro|infosys|tcs|hcl)/.test(q))){companyCard(stock,false);return}
 if(/^(equity research|corporate finance|financial modelling|financial modeling|fp&a) (analyst|role)$/.test(q)){show(1);return}
 if(define(q)||explainRatio(t)||define(t))return;

 if(/\b(notes|booklets|directory|results|exemptions)\b/.test(q)){
 const r=card('Finance 360°',L('Choose a public section.','सार्वजनिक सेक्शन चुनें।'));
 for(const [label,id] of [['Finance notes','notes'],['Company directory','research-watchlist'],['BBA results','bba-results'],['ACCA','acca-exemptions']])link(r,label,'#'+id);
 link(r,'Interview booklets','interviews.html?v=27');return
 }
 const index=[2,1,3,5,9,10,11,12,4,7,8,6,0].find(i=>entries[i][1].split('|').some(w=>has(q,w)||w.endsWith('?')&&(has(q,w.slice(0,-1))||has(q,w.slice(0,-2)))));
 if(index!==undefined){show(index);return}
 const wait=card('',L('Checking study guides…','अध्ययन सामग्री खोज रहे हैं…'));
 try{if(await lookup(q,id)||id!==turn)return;if(await routeAI(s,id)||id!==turn)return;external(s)}finally{wait.parentNode.remove()}
}
function switchTo(n){
 previous='';extra='';
 webMode=false;latestText='';$('#voicePanel5').hidden=true;labels5();
 turn++;mode=n;current=null;log.replaceChildren();$('nav').replaceChildren();
 L(['Portfolio','Finance','Interview','Ask anything'],['प्रोफाइल','फाइनेंस','इंटरव्यू','कोई सवाल']).forEach((v,j)=>btn($('nav'),v,()=>switchTo(j)).setAttribute('aria-pressed',String(n===j)));
 $('#lang').textContent=L('हिंदी','English');$('#send').textContent=L('Ask','पूछें');
 input.placeholder=L('Ask in English or Hinglish…','हिंदी या अंग्रेज़ी में पूछें…');input.value='';
 note();
 const r=card(L(['Meet Rajesh','Explore finance','Choose a role','Look up a topic'][n],['राजेश से परिचय','फाइनेंस सीखें','भूमिका चुनें','विषय खोजें'][n]),L(['Explore education, work samples and CVs. Each answer links back to the public portfolio.','Search the study guides or enter a company name. Examples are for learning.','Practise one question at a time. Compare your reasoning with the English booklet.','Ask in English, Hindi or Hinglish. For public questions, I send search terms to Wikipedia and show a relevant passage here. Avoid personal details.'][n],['शिक्षा, प्रोजेक्ट और CV देखें। उत्तर के साथ स्रोत मिलेगा।','कंपनी या फाइनेंस विषय खोजें। अध्ययन सामग्री अंग्रेज़ी में है।','एक बार में एक सवाल का अभ्यास करें। अंग्रेज़ी बुकलेट से जवाब मिलाएँ।','हिंदी, अंग्रेज़ी या हिंग्लिश में पूछें। सार्वजनिक सवाल के शब्द विकिपीडिया पर खोजकर संबंधित अंश यहाँ दिखेगा। निजी जानकारी न लिखें।'][n]));
 if(n===0)btn(r,L('Ask a general question →','कोई और सवाल पूछें →'),()=>switchTo(3));
 if(n===0)[0,1,6,10,2].forEach((i,j)=>btn(r,L(['Education','CV & roles','Projects','Certificates','Contact'][j],['शिक्षा','सीवी','प्रोजेक्ट','प्रमाणपत्र','संपर्क'][j]),()=>show(i)));
 if(n===1)['Infosys DCF','FP&A','Asian Paints','WACC','ROCE','Free cash flow','The Psychology of Money'].forEach(t=>btn(r,t,()=>ask(t)));
 if(n===2)roles.forEach((v,i)=>btn(r,v,()=>{role=i;practice()}));
 if(n===3)['Japan ki rajdhani kya hai?', 'Who was Albert Einstein?', 'Mehangai kya hoti hai?', 'What is blockchain?', 'ROCE'].forEach(t=>btn(r,t,()=>ask(t)));
 log.scrollTop=0
}
function note(){if(webMode){$("#note").textContent=L("Public search · Avoid private data","सार्वजनिक खोज · निजी जानकारी न दें");return}if(mode===3){$('#note').textContent=L('Public topics only · Search terms may go to Wikipedia','सार्वजनिक सवाल ही पूछें · खोज शब्द विकिपीडिया पर जा सकते हैं');return}$('#note').textContent=(ai?L('On-device AI routing','डिवाइस AI'):L('Source search','स्रोत खोज'))+L(' · No private details. Close to clear.',' · निजी जानकारी न दें। बंद करने पर चैट हटेगी।')}
log.addEventListener('click',e=>{if(e.target.closest('button,a'))log.querySelectorAll('.reply').forEach(a=>{if(e.target.closest('article')!==a&&a!==log.lastElementChild)a.classList.add('done')})},true);
$('#launch').onclick=()=>{d.showModal();switchTo(0);if(innerWidth>600)input.focus()};
$('#close').onclick=()=>d.close();d.onclose=()=>{extra='';latestText='';previous='';halt5();turn++;current=null;log.replaceChildren();input.value=''};
$('#lang').onclick=()=>{const w=webMode;hi=!hi;$('#language5').value=hi?'hi-IN':'en-IN';switchTo(mode);if(w)activateWeb5()};
$('form').onsubmit=e=>{e.preventDefault();halt5();const s=input.value.trim();input.value='';if(s)ask(s)};
d.onclick=e=>{if(e.target===d){const a=d.getBoundingClientRect();if(e.clientX<a.left||e.clientY<a.top||e.clientX>a.right||e.clientY>a.bottom)d.close()}};
(async()=>{try{ai=await window.LanguageModel?.availability(options)==='available';note()}catch{}})();
})();
