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
</style>
<button id="launch" aria-haspopup="dialog"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 2Q11 11 20 12Q11 13 10 22Q9 13 0 12Q9 11 10 2M20 0Q20 4 24 5Q20 6 20 10Q19 6 15 5Q19 4 20 0"/></svg>Ask RG</button>
<dialog aria-label="RG Intelligence"><header><div><strong>RG Intelligence</strong><small>RAJESH GAUTOM · FINANCE 360°</small></div><button id="lang">हिंदी</button><button id="close" aria-label="Close">✕</button></header><nav aria-label="Assistant modes"></nav><main role="log" aria-live="polite"></main><footer><form><input maxlength="200" required autocomplete="off" aria-label="Your question"><button id="send">Ask</button></form><small id="note"></small></footer></dialog>`;
const d=$('dialog'),log=$('main'),input=$('input'),L=(a,b)=>hi?b:a;
let hi=false,mode=0,turn=0,bank,role=0,current,ai=false;
const add=(p,t,value)=>{const el=document.createElement(t);el.textContent=value;p.append(el);return el};
function card(title,msg,source){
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
 if(live){link(r,'NSE','https://www.nseindia.com/');link(r,'RBI','https://www.rbi.org.in/');link(r,'MoSPI','https://www.mospi.gov.in/')}
 else btn(r,L('Search Wikipedia','विकिपीडिया खोजें'),()=>wiki(s));
 link(r,'Google Search','https://www.google.com/search?q='+encodeURIComponent(s))
}
async function wiki(s){
 const id=++turn,lang=/[\u0900-\u097F]/.test(s)?'hi':'en',site='https://'+lang+'.wikipedia.org',r=card('Wikipedia',L('Searching…','खोज जारी है…'));
 try{
 const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:s,gsrlimit:3,prop:'extracts',exintro:1,explaintext:1,exchars:460,exlimit:3,format:'json',origin:'*'});
 const res=await fetch(site+'/w/api.php?'+params,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8500)});
 const pages=Object.values((await res.json()).query?.pages||{}).sort((a,b)=>a.index-b.index);
 if(!pages.length)throw Error();if(id!==turn)return;
 r.parentNode.remove();
 pages.forEach(p=>link(card(p.title,p.extract||'',L('Wikipedia excerpt · Check references before relying on it.','विकिपीडिया अंश · मूल संदर्भ जाँचें।')),'Wikipedia',site+'/?curid='+Number(p.pageid)))
 }catch{if(id===turn){r.previousElementSibling.textContent=L('No excerpt available. Search directly.','अंश नहीं मिला। सीधे खोजें।');link(r,'Wikipedia',site+'/wiki/Special:Search?search='+encodeURIComponent(s))}}
}


async function ask(s){
 const q=normalize(s);
 if(!q)return;
 if(/[\u0900-\u097f]/.test(s)&&!hi&&!current){hi=true;switchTo(mode)}
 const id=++turn;
 if(/password|private|passphrase|otp|api key|secret|confidential|private notes|पासवर्ड|गोपनीय|@|\d{9,}/i.test(s)){link(card('Privacy',L('Do not share personal details here. Private notes and restricted documents are outside this guide.','निजी जानकारी यहाँ न लिखें। निजी नोट्स और दस्तावेज़ उपलब्ध नहीं हैं।')),'Request project access','#request-project');return}
 add(log,'aside',s);
 if(current){review(current.x,current.i,s);return}
 if(/^(hi|hello|hey|namaste|नमस्ते)$/.test(q)){switchTo(mode);return}
 const stock=company(q);
 if(!stock&&!/latest|today|live|202[0-9]/.test(q)&&words(q).length<=4&&explainRatio(q))return;
 if(/\b(latest|today|current|live|news|now|abhi|aaj|price|quarterly results?|stock quote|jobs|vacanc\w*)\b|आज|ताज़ा|भाव|कीमत/.test(q)){if(stock)companyCard(stock,true);else external(s,true);return}
 if(/\b(buy|sell|recommend|invest in|target price)\b|खरीद|बेच/.test(q)){link(card('Research only',L('I cannot give a personal buy or sell call. Review financial statements and risks.','मैं खरीद या बिक्री की व्यक्तिगत सलाह नहीं देता। वित्तीय विवरण और जोखिम देखें।')),'Explorer','#research-watchlist');return}
 if(/mock|practice|interview|इंटरव्यू/.test(q)){let j=roles.findIndex((v,i)=>has(q,v)||has(q,keys[i]));if(j>=0)role=j;switchTo(2);return}
 if(stock&&(/business|company|model|sector|b2b|b2c|kam|kya kart|कंपनी/.test(q)||!/(wipro|infosys|tcs|hcl)/.test(q))){companyCard(stock,false);return}
 if(/^(equity research|corporate finance|financial modelling|financial modeling|fp&a) (analyst|role)$/.test(q)){show(1);return}
 if(define(q))return;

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
 turn++;mode=n;current=null;log.replaceChildren();$('nav').replaceChildren();
 L(['Portfolio','Finance','Interview','Ask anything'],['प्रोफाइल','फाइनेंस','इंटरव्यू','कोई सवाल']).forEach((v,j)=>btn($('nav'),v,()=>switchTo(j)).setAttribute('aria-pressed',String(n===j)));
 $('#lang').textContent=L('हिंदी','English');$('#send').textContent=L('Ask','पूछें');
 input.placeholder=L('Ask in English or Hinglish…','हिंदी या अंग्रेज़ी में पूछें…');input.value='';
 note();
 const r=card(L(['Meet Rajesh','Explore finance','Choose a role','Look up a topic'][n],['राजेश से परिचय','फाइनेंस सीखें','भूमिका चुनें','विषय खोजें'][n]),L(['Explore education, work samples and CVs. Each answer links back to the public portfolio.','Search the study guides or enter a company name. Examples are for learning.','Practise one question at a time. Compare your reasoning with the English booklet.','Try a topic in a few words. If local sources fall short, choose an external search. No live quotes or personal advice.'][n],['शिक्षा, प्रोजेक्ट और CV देखें। उत्तर के साथ स्रोत मिलेगा।','कंपनी या फाइनेंस विषय खोजें। अध्ययन सामग्री अंग्रेज़ी में है।','एक बार में एक सवाल का अभ्यास करें। अंग्रेज़ी बुकलेट से जवाब मिलाएँ।','विषय लिखें। स्थानीय स्रोत पर्याप्त न हों तो बाहरी खोज चुनें। लाइव भाव या निजी सलाह उपलब्ध नहीं हैं।'][n]));
 if(n===0)[0,1,6,10,2].forEach((i,j)=>btn(r,L(['Education','CV & roles','Projects','Certificates','Contact'][j],['शिक्षा','सीवी','प्रोजेक्ट','प्रमाणपत्र','संपर्क'][j]),()=>show(i)));
 if(n===1)['Infosys DCF','FP&A','Asian Paints','WACC','ROCE','Free cash flow','The Psychology of Money'].forEach(t=>btn(r,t,()=>ask(t)));
 if(n===2)roles.forEach((v,i)=>btn(r,v,()=>{role=i;practice()}));
 if(n===3)['Wipro business','Operating margin','India GDP latest'].forEach(t=>btn(r,t,()=>ask(t)));
 log.scrollTop=0
}
function note(){$('#note').textContent=(ai?L('On-device AI routing','डिवाइस AI'):L('Source search','स्रोत खोज'))+L(' · No private details. Close to clear.',' · निजी जानकारी न दें। बंद करने पर चैट हटेगी।')}
log.addEventListener('click',e=>{if(e.target.closest('button,a'))log.querySelectorAll('.reply').forEach(a=>{if(e.target.closest('article')!==a&&a!==log.lastElementChild)a.classList.add('done')})},true);
$('#launch').onclick=()=>{d.showModal();switchTo(0);if(innerWidth>600)input.focus()};
$('#close').onclick=()=>d.close();d.onclose=()=>{turn++;current=null;log.replaceChildren();input.value=''};
$('#lang').onclick=()=>{hi=!hi;switchTo(mode)};
$('form').onsubmit=e=>{e.preventDefault();const s=input.value.trim();input.value='';if(s)ask(s)};
d.onclick=e=>{if(e.target===d){const a=d.getBoundingClientRect();if(e.clientX<a.left||e.clientY<a.top||e.clientX>a.right||e.clientY>a.bottom)d.close()}};
(async()=>{try{ai=await window.LanguageModel?.availability(options)==='available';note()}catch{}})();
})();
