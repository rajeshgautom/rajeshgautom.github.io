/* RG Intelligence | Finance 360° — one deferred script, no dependencies. */
(() => {
'use strict';
if (document.getElementById('rg-assist')) return;
const host = document.createElement('div');
host.id = 'rg-assist';
document.body.append(host);
const root = host.attachShadow({mode:'open'});
// Only static markup enters innerHTML. Question previews use textContent only and are cleared on close.
root.innerHTML = `
<style>
:host{all:initial;color-scheme:dark;font:15px/1.5 system-ui,sans-serif;--gold:#f2d293;--edge:#32495d;--ink:#f4f7fa}
*{box-sizing:border-box}
button,input,a{font:inherit;color:inherit}
button,a{cursor:pointer;touch-action:manipulation}
button{background:transparent;border:1px solid var(--edge);border-radius:12px;padding:9px 12px;font-weight:600}
button:hover,a:hover{background:#264259}
:focus-visible{outline:3px solid #85dbdc;outline-offset:2px}
svg{color:var(--gold)}
dialog{position:fixed;inset:auto 20px 20px auto;margin:0;padding:0;width:min(450px,94vw);max-width:100vw;height:min(580px,94dvh);max-height:100dvh;border:1px solid #466277;border-radius:22px;color:var(--ink);background:#0a1927;box-shadow:0 20px 75px #0006;overflow:hidden}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:#03101d80}
header,form{display:flex;align-items:center;gap:10px}
header{background:linear-gradient(112deg,#17444b,#112439);padding:16px 20px;border-bottom:1px solid var(--edge)}
header div{flex:1}small{display:block;color:var(--gold);font-size:10px;letter-spacing:1.8px;font-weight:700}
strong,h2{font:normal 24px/1.25 Georgia,serif}
#close{font-size:23px;line-height:1;width:42px;height:42px;padding:0}
main{flex:1;overflow:auto;overscroll-behavior:contain;padding:0 18px 14px;overflow-wrap:anywhere}
article{padding:16px 0;border-bottom:1px solid var(--edge)}
h2{margin:0 0 7px;font-size:22px}
p{margin:0 0 10px;color:#d8e6ee}
a{display:inline-block;color:#9be1dc;padding:6px 6px 6px 0;margin-right:9px;font-size:14px;text-underline-offset:4px}
aside{display:grid;gap:7px;padding:14px 0 2px}
aside button{display:flex;align-items:center;justify-content:space-between;text-align:left;font-size:13px;font-weight:500;background:#11283b}
aside button:after{content:"↗";color:var(--gold);margin-left:6px}
footer{border-top:1px solid var(--edge);padding:13px 16px 12px;color:#bacbd7;font-size:12px}
form{margin-bottom:7px;font-size:15px}
input{min-width:0;flex:1;background:#102537;border:1px solid #456074;border-radius:12px;padding:10px;color:white;font-size:16px}
input::placeholder{color:#adbfcd}
@media(max-width:520px){dialog{inset:auto 0 0;width:100%;height:93dvh;border-radius:20px 20px 0 0}footer{padding-bottom:calc(12px + env(safe-area-inset-bottom))}}
@media(max-height:520px){header{padding:4px 12px}header small,footer span{display:none}nav{padding:6px 12px;grid-template-columns:repeat(4,1fr)}nav button{font-size:12px;padding:4px}footer{padding:6px 12px}form{margin:0}}
[hidden]{display:none!important}
dialog{background:linear-gradient(155deg,#102739,#091623 62%)}
header{background:transparent;padding:18px 20px}
section{padding:32px 4px 5px}
section h2{font-size:30px;margin:8px 0}
section p{max-width:31ch}
aside button{padding:14px;background:#172e403d;font-size:14px}
aside button:after{content:"→"}
article{padding:18px 2px}
article h2{color:var(--gold);font-size:19px}
article p{white-space:pre-line}
article button{margin:4px 5px 4px 0;font-size:14px}
article a{font-size:13px;text-underline-offset:4px;margin-right:12px}
footer form{background:#102537;border:1px solid #456074;padding:6px;border-radius:16px}
textarea{resize:none;flex:1;min-width:0;font:16px/22px system-ui;color:white;background:transparent;border:0;border-radius:8px;padding:8px}
textarea::placeholder{color:#b2c3cf;font-size:13px}
form button{font-size:22px;padding:2px;width:40px;height:40px;background:var(--gold);color:#102537;border:0}
#reset{float:right;border:0;color:var(--gold);padding:2px 6px}
footer span{line-height:24px}
@media(max-height:520px){section{padding:10px 0}header{padding:5px 14px}#reset{display:none}}
@media(max-width:520px){dialog{height:94dvh}footer{padding-bottom:max(10px,env(safe-area-inset-bottom))}}
\nsection:not([hidden])~aside{padding-top:12px}textarea::placeholder{font-size:13px}\n
#send{display:grid;place-items:center;width:44px;height:44px;flex:0 0 44px;border-radius:50%;padding:0;transition:background .16s,box-shadow .2s,transform .15s}
#send svg{color:inherit}
#send:disabled{background:#243e4e;color:#a2b5bf;box-shadow:none;cursor:default}
#send:enabled{background:linear-gradient(130deg,#ffedb8,#f9bf58);color:#0a2232;box-shadow:0 0 0 3px #ffcf7126,0 0 18px #ffc34270}
#send:enabled:active{transform:scale(.92)}
form:focus-within{outline:1px solid #69b5bf}form:has(#send:enabled){outline:1px solid #ecc276}textarea:focus-visible{outline:none}
#pending:not([hidden]){display:flex;align-items:center;gap:5px;padding:20px 0;color:#abcbda;font-size:14px}
#pending i{height:6px;width:6px;border-radius:50%;background:#ffd288;animation:bob .84s ease-in-out infinite alternate}
#pending i:nth-of-type(2){animation-delay:.15s}#pending i:last-child{animation-delay:.3s}
#pending span{margin-right:5px}
article{animation:arrive .25s ease-out}
@keyframes bob{from{opacity:.35}to{transform:translateY(-4px)}}
@keyframes arrive{from{opacity:.18;transform:translateY(4px)}}
@media(prefers-reduced-motion:reduce){article,#pending i{animation:none}#send{transition:none}}

main{display:flex;flex-direction:column;gap:6px}
main>section,main>aside,main>[role=log],#pending{flex:none}
main>section{margin-top:auto}
[role=log]{margin-top:auto}
.question{border-radius:15px 15px 3px 15px;background:#f4d398;color:#102739;margin:14px 0 10px auto;padding:9px 14px;max-width:89%;width:fit-content;font-size:14px;white-space:pre-wrap}
article{padding:14px;background:#122e41;border:1px solid #254354;border-radius:3px 15px 15px;line-height:1.54;margin-bottom:6px}
article p:last-child{margin:0}
article a{margin:0 9px 0 0}
#launch{
 position:fixed;z-index:101;right:max(16px,env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));
 width:76px;height:76px;border:none;border-radius:50%;padding:2px;
 background:linear-gradient(143deg,#fff3c8 3%,#cb9040 44%,#f8d796 70%,#fff4c8);
 box-shadow:0 0 0 3px #081c2e,0 7px 20px #03132155;
 display:grid;place-items:center;transition:transform .2s,box-shadow .2s
}
#launch .medal{width:100%;height:100%;border-radius:50%;display:grid;place-content:center;justify-items:center;gap:2px;background:radial-gradient(circle at 28% 5%,#244d62,#0c263e 58%,#071727);box-shadow:inset 0 0 0 2px #10283b}
.rg-symbol{display:block;width:46px;height:40px;color:#ffe1a0}
#launch .caption{font:700 10px/1 system-ui;letter-spacing:.04em;color:#fff6df}
#launch:focus-visible{outline:3px solid #49cdbd;outline-offset:5px}
#launch:active{transform:scale(.95)}
@media(hover:hover){#launch:hover{transform:translateY(-3px);box-shadow:0 0 0 3px #173349,0 0 0 6px #f4d39750,0 7px 22px #06162655}}
@media(max-width:65rem){
 #launch{width:56px;height:56px;bottom:calc(4px + env(safe-area-inset-bottom));right:calc(8px + env(safe-area-inset-right));box-shadow:0 0 0 2px #0b2133,0 0 12px #e8b96f30}
 #launch .rg-symbol{width:35px;height:30px}
 #launch .caption{font-size:9px;letter-spacing:0}
 #launch .medal{gap:0}
}
@media(max-width:359px){#launch{width:52px;height:52px;bottom:calc(6px + env(safe-area-inset-bottom));right:calc(5px + env(safe-area-inset-right))}}
@media(prefers-reduced-motion:reduce){#launch{transition:none}#launch:hover,#launch:active{transform:none}}
 #launch:has(+dialog[open]){opacity:0;pointer-events:none}
header .rg-symbol{flex:none;width:44px;height:39px}
@media(max-width:350px){header .rg-symbol{width:31px}header strong{font-size:20px}}

@media(max-width:65rem){#launch:focus-visible{outline-width:2px;outline-offset:1px}}
</style>
<button id="launch" aria-label="Ask RG" title="Ask RG · Portfolio guide" aria-haspopup="dialog" aria-controls="guide"><span class="medal"><svg class="rg-symbol" viewBox="0 0 54 46" aria-hidden="true" fill="none"><path d="M35 6H16C9 6 5 10 5 17v7c0 6 3 10 9 11l-2 7 11-7h14c7 0 11-4 11-11v-6" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M44 0c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" fill="currentColor"/><text x="25" y="28" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="19" letter-spacing="-1.2" fill="#fff5df">RG</text></svg><span class="caption">Ask RG</span></span></button>
<dialog id="guide" aria-labelledby="title">
<header><svg class="rg-symbol" viewBox="0 0 54 46" aria-hidden="true" fill="none"><path d="M35 6H16C9 6 5 10 5 17v7c0 6 3 10 9 11l-2 7 11-7h14c7 0 11-4 11-11v-6" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M44 0c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" fill="currentColor"/><text x="25" y="28" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="19" letter-spacing="-1.2" fill="#fff5df">RG</text></svg><div><small>FINANCE 360°</small><strong id="title">RG Intelligence</strong></div><button id="close" aria-label="Close guide">×</button></header>
<main><section><small>WELCOME</small><h2>How can I help?</h2><p>Your guide to Rajesh Gautom’s professional portfolio.</p></section>
<aside aria-label="Quick questions">
<button>View the Wipro BBA project</button>
<button>Summarize MBA &amp; ACCA Qualifications</button>
<button>How to Contact Rajesh</button>
</aside><div role="log" aria-live="polite" aria-relevant="additions"></div><div id="pending" hidden role="status"><span></span><i></i><i></i><i></i></div></main>
<footer><form autocomplete="off"><textarea rows="1" maxlength="4200" aria-label="Your question" placeholder="Ask Rajesh’s guide or paste a JD…" required spellcheck="false"></textarea><button type="submit" id="send" aria-label="Send question" disabled><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form>
<span>English · हिन्दी · Hinglish</span><button id="reset">New chat</button></footer>
</dialog>`;
const $ = s => root.querySelector(s);
const dialog = $('dialog'), input = $('textarea'), log = $('[role=log]');
let language = 0;
const tr = (...variants) => variants[language];
const read = selector => (document.querySelector(selector)?.textContent || '').replace(/\s+/g,' ').trim();
const links = {
 request:['#request-project','File access','फ़ाइल एक्सेस'],brief:['./wipro-brief.html','Research brief','शोध सार'],
 results:['#bba-results','Semester results','परीक्षा परिणाम'],books:['#reading-list','Finance books','किताबें'],
 directory:['#research-watchlist','Company explorer','कंपनी सूची'],notes:['#notes','Finance notes','नोट्स'],
 interview:['interviews.html?v=27','Interview Q&A','इंटरव्यू अभ्यास'],
 sheet:['./Infosys-DCF.xlsx','DCF Excel '],plan:['./Rajesh-Gautom-FPA.xlsx','FP&A Excel '],
 about:['#about','Education & skills','शिक्षा और कौशल'], acca:['#acca-exemptions','ACCA conditions','ACCA की शर्तें'],
 desk:['#desk','Research Desk','प्रोजेक्ट देखें'], dcf:['#dcf-sample','Infosys DCF'], fpa:['#fpa-sample','FP&A'],
 wipro:['#wipro-project','Wipro'], excel:['#excel-model','Excel model','एक्सेल मॉडल'], fx:['#fx-case-study','USD/INR'],
 paints:['#journal','Asian Paints'], cert:['#certifications','Certificates','प्रमाणपत्र'], roles:['#roles','Role fit','भूमिकाएँ'],
 contact:['#contact','Contact','संपर्क'], cv:['cv.html','CV'], linkedin:['https://in.linkedin.com/in/rajesh-gautom','LinkedIn']
};
function addLink(box,key){
 if(['sheet','plan','dcf','fpa','fx','excel','paints'].includes(key))return;
 const [url,en,hi] = links[key];
 if(url.startsWith('#') ? !document.querySelector(url) : !(key==='general'||document.querySelector('a[href="'+url+'"]'))) return;
 const a = document.createElement('a');
 a.href=url;
 if(/\.(pdf|xlsx)$/i.test(url))a.download='';
 a.textContent=(language===1 && hi ? hi : en)+' ↗';
 if(key==='linkedin'){a.target='_blank';a.rel='noopener noreferrer'}
 a.onclick=()=>{dialog.close();if(url.startsWith('#')&&location.hash===url)requestAnimationFrame(()=>document.querySelector(url)?.scrollIntoView())};
 box.append(a);
}
// Only translations of supported public facts are eligible. No arbitrary DOM text is returned.
// Each record needs its own source checks. Unsupported or changed facts fall back to links.
function answer(key){
 const about=read('#professional-summary'), education=read('#about .education-list'), acca=read('#acca-exemptions');
 const tools=read('#about .profile-grid'), desk=read('#desk'), model=read('#dcf-sample'), fpa=read('#fpa-sample');
 const mba=about.includes('I’m pursuing an MBA in International Finance at Vivekananda Global University.') && education.includes('MBA in International Finance (Integrated with ACCA) Vivekananda Global University · Expected 20');
 const profile=about.includes('I’m based in Bengaluru and available immediately for entry-level roles in equity research, valuation, FP&A and corporate finance.');
 const dcf=model.includes('Discount rate') && model.includes('Terminal growth') && model.includes('Infosys · Discounted cash flow') && /assumes [0-9.]+% annual growth for five years/.test(model);
 const wipro=about.includes('For my BBA project at GLA University, I compared Wipro with three IT services peers.');
 const budget=fpa.includes('Illustrative scenario.') && fpa.includes('Lower revenue contributed ₹4 lakh and higher costs contributed ₹3 lakh to the profit shortfall.');
 const lines=[],refs=[];
 const fact=(ok,...variants)=>{if(ok)lines.push(tr(...variants))};
 let title=tr('Portfolio guide','पोर्टफोलियो गाइड','Portfolio guide');
 const W=read('#wipro-project'),E=read('#excel-model'),G=read('#bba-results'),F=read('#fx-case-study');
 const entry=(ok,keys,...values)=>({title:'',lines:ok?[tr(...values)]:[],refs:keys.split(' ').filter(Boolean)});
 const pick=(s,re)=>s.match(re)?.[1]||'';
 const rate=pick(model,/An? ([\d.]+%) discount rate/i),terminal=pick(model,/and ([\d.]+%) perpetual growth/),pv=pick(model,/give (₹[\d,]+ crore)/);
 const growth=pick(model,/assumes ([\d.]+%) annual growth for five years/);
 const year=pick(education,/MBA.*?Expected (20\d\d)/);
 const cpi=pick(G,/Performance Index:\s*([\d.]+ \/ 10 through Semester \d)/);
 const metric=name=>pick(E,new RegExp(name+'\\s*([$\\d,.%]+)','i'));
 const npv=metric('Net present value'),irr=metric('Internal rate of return'),required=metric('Required return');
 const cagr=['Wipro','TCS','Infosys','HCLTech'].map(n=>n+' '+read('#cagr-cards [data-company="'+n+'"] dd')).filter(n=>/ \d{1,3}(\.\d+)?%$/.test(n)).join(' · ');
 const base=[rate,terminal,pv].every(Boolean);
 const publicTitles=selector=>[...document.querySelectorAll(selector)].map(n=>n.textContent.trim()).filter(t=>t.length<85&&!/[\d\s-]{7}|@|address|phone|street|road|घर|पता/i.test(t));
 switch(key){
 case 'mba':return entry(year && education.includes('MBA in International Finance (Integrated with ACCA) Vivekananda Global University'),'about','MBA in International Finance at Vivekananda Global University, expected in '+year+'.','विवेकानंद ग्लोबल यूनिवर्सिटी में इंटरनेशनल फाइनेंस का MBA '+year+' में पूरा होने की उम्मीद है।','Vivekananda Global University se International Finance MBA '+year+' mein complete hone ki ummeed hai.');
 case 'results':return entry(cpi,'results','BBA cumulative performance index · '+cpi,'BBA का संचयी प्रदर्शन सूचकांक · '+cpi,'BBA ka cumulative performance index · '+cpi);
 case 'city':return entry(about.includes('based in Bengaluru'),'about','Rajesh is based in Bengaluru, India.','राजेश बेंगलुरु, भारत में हैं।','Rajesh Bengaluru, India mein hain.');
 case 'join':return entry(about.includes('available immediately'),'roles','Rajesh is available to join immediately.','राजेश तुरंत काम शुरू कर सकते हैं।','Rajesh turant join kar sakte hain.');
 case 'peers':return entry(W.includes('Wipro, Infosys, TCS, and HCL Technologies'),'wipro brief','Rajesh compared Wipro with Infosys, TCS and HCL Technologies.','राजेश ने विप्रो की तुलना इन्फोसिस, TCS और HCL Technologies से की।','Rajesh ne Wipro ko Infosys, TCS aur HCL Technologies se compare kiya.');
 case 'sales':return entry(cagr.startsWith('Wipro ')&&W.includes('FY2017–FY2026'),'wipro','Sales CAGR, FY2017–FY2026\n'+cagr,'बिक्री की सालाना चक्रवृद्धि दर, FY2017–FY2026\n'+cagr,'Sales ki CAGR, FY2017–FY2026\n'+cagr);
 case 'ai':return entry(W.includes('workbook was generated entirely with AI')&&W.includes('personally reviewed and checked')&&W.includes('substantial AI assistance'),'wipro request','Rajesh used substantial AI assistance for his Wipro BBA project. AI generated the entire Excel workbook. Rajesh reviewed the calculations and checked them against the findings.','विप्रो के BBA प्रोजेक्ट में AI की काफी मदद ली गई। पूरी Excel वर्कबुक AI ने बनाई। राजेश ने गणनाएँ जाँचीं और निष्कर्षों से उनका मिलान किया।','Wipro BBA project mein AI ki kaafi madad li gayi. Poori Excel workbook AI ne banayi. Rajesh ne calculations aur findings ka milaan kiya.');
 case 'source':return entry(W.includes('Screener.in')&&W.includes('latest-year figures')&&W.includes('without a year-by-year reconciliation'),'wipro','Rajesh checked the latest year’s consolidated Screener.in figures against company results. Earlier years were not individually reconciled with annual reports.','राजेश ने Screener.in के अंतिम वर्ष के समेकित आँकड़े कंपनी के नतीजों से मिलाए। पिछले हर साल का वार्षिक रिपोर्ट से मिलान नहीं किया।','Rajesh ne Screener.in ke latest year ke consolidated numbers company results se check kiye. Purane har saal ka annual report se milaan nahi hua.');
 case 'method':return entry(W.includes('40 company-year')&&W.includes('Python statistical tests'),'wipro','The Wipro study used 40 company-year observations, spreadsheet ratios, DuPont analysis and Python statistical tests. It does not establish independent Python proficiency.','विप्रो अध्ययन में 40 कंपनी-वर्ष के आँकड़े, अनुपात, DuPont और Python परीक्षण शामिल थे। इससे स्वतंत्र Python दक्षता की पुष्टि नहीं होती।','Wipro study mein 40 company-year observations, ratios, DuPont aur Python tests the. Independent Python proficiency confirm nahi hai.');
 case 'finding':return entry(W.includes('lowest sales CAGR, operating margin and asset turnover')&&W.includes('collected receivables faster'),'wipro brief','Wipro ranked last on sales growth, operating margin and asset turnover, but collected receivables fastest.','विप्रो की बिक्री वृद्धि, ऑपरेटिंग मार्जिन और एसेट टर्नओवर सबसे कम थे। ग्राहकों से वसूली सबसे तेज़ थी।','Wipro ki sales growth, operating margin aur asset turnover sabse kam the. Receivables collection sabse tez tha.');
 case 'scope':return entry(W.includes('leaves share prices and valuation outside its scope'),'wipro','This study compares financial performance only. It provides no stock valuation or buy/sell call.','इस अध्ययन में वित्तीय प्रदर्शन की तुलना है। इसमें शेयर का मूल्यांकन या खरीद-बिक्री की सलाह नहीं है।','Yeh financial performance ki study hai. Ismein share valuation ya buy/sell call nahi hai.');
 case 'access':return entry(true,'brief request','The research brief is public. Only Rajesh can download the 104-page report and Excel workbook through his Google account.','सारांश सार्वजनिक है। केवल राजेश अपने Google खाते से 104 पेज की रिपोर्ट और Excel वर्कबुक डाउनलोड कर सकते हैं।','Brief public hai. Sirf Rajesh apne Google account se 104-page report aur Excel workbook download kar sakte hain.');
 case 'base':return entry(base,'dcf sheet','Infosys base case uses a discount rate of '+rate+' and '+terminal+' perpetual growth. Modelled present value is '+pv+'.','इन्फोसिस के मूल अनुमान में डिस्काउंट दर '+rate+', स्थायी वृद्धि '+terminal+' और वर्तमान मूल्य '+pv+' है।','Infosys base case mein discount rate '+rate+', terminal growth '+terminal+' aur present value '+pv+' hai.');
 case 'growth':return entry(growth,'dcf','The Infosys DCF assumes '+growth+' annual cash-flow growth for five years.','इन्फोसिस DCF में पाँच साल तक '+growth+' वार्षिक कैश फ्लो वृद्धि मानी गई है।','Infosys DCF mein 5 saal ke liye '+growth+' annual cash flow growth maani hai.');
 case 'limits':return entry(model.includes('does not adjust for net debt'),'dcf','This educational model omits net debt and non-operating asset adjustments. It gives no per-share target.','इस मॉडल में शुद्ध ऋण और गैर-परिचालन संपत्ति का समायोजन नहीं है। प्रति शेयर लक्ष्य नहीं दिया गया है।','Is model mein net debt aur non-operating assets adjust nahi kiye. Per-share target nahi diya gaya.');
 case 'forecast':{
 const x=pick(fpa,/operating profit is (₹[\d.]+ lakh)/);
 return entry(x,'fpa plan','Illustrative next-quarter operating profit forecast · '+x,'अभ्यास में अगली तिमाही का अनुमानित परिचालन लाभ · '+x,'Practice case mein agli quarter ka operating profit estimate · '+x)}
 case 'returns':return entry(npv&&irr&&required,'excel','Equipment appraisal at '+required+' required return · NPV '+npv+' · IRR '+irr,'उपकरण निवेश में अपेक्षित रिटर्न '+required+' · NPV '+npv+' · IRR '+irr,'Equipment investment ka required return '+required+' · NPV '+npv+' · IRR '+irr);
 case 'hedge':return entry(F.includes('85.20')&&F.includes('100,000')&&F.includes('90 days'),'fx','The example covers a USD 100,000 receipt in 90 days at an assumed forward rate of ₹85.20 per USD.','उदाहरण में 90 दिन बाद मिलने वाले USD 100,000 के लिए ₹85.20 प्रति डॉलर की फॉरवर्ड दर मानी है।','Example mein 90 din baad USD 100,000 milne hain. Forward rate ₹85.20 per USD maana hai.');
 case 'cert':{
 const list=publicTitles('#certifications h3').join(' · ');
 return entry(list,'cert','Selected course credentials\n'+list,'चुनिंदा कोर्स प्रमाणपत्र\n'+list,'Kuch course certificates\n'+list)}
 case 'books':case 'notes':case 'directory':case 'interview':{
 const caption={books:['Open the finance library to choose a book and lesson.','किताब और पाठ चुनने के लिए लाइब्रेरी खोलें।','Book aur lesson ke liye library kholiye.'],notes:['Explore Rajesh’s public finance notes.','राजेश के सार्वजनिक फाइनेंस नोट्स देखें।','Rajesh ke public finance notes dekhiye.'],directory:['Browse companies and sectors. A saved company may still be awaiting research.','कंपनियाँ और सेक्टर देखें। सूची में होने का अर्थ शोध पूरा होना नहीं है।','Companies aur sectors dekhiye. Saved company ka research pending bhi ho sakta hai.'],interview:['Choose a role for 500 interview questions with answers.','500 सवाल और जवाब देखने के लिए एक भूमिका चुनें।','500 interview questions aur answers ke liye role chuniye.']};
 return entry(key==='interview'?read('#learn').includes('500 questions'):document.querySelector(links[key][0]),key,...caption[key])}
 }

 switch(key){
 case 'about':
 case 'roles':
 title='Rajesh Gautom';
 fact(key==='about' && mba && year,'Rajesh is pursuing an MBA in International Finance at Vivekananda Global University, expected in '+year+'.','राजेश विवेकानंद ग्लोबल यूनिवर्सिटी से इंटरनेशनल फाइनेंस में MBA कर रहे हैं। पढ़ाई '+year+' में पूरी होने की उम्मीद है।','Rajesh Vivekananda Global University se International Finance mein MBA kar rahe hain. Completion '+year+' mein expected hai.');
 fact(profile,'Based in Bengaluru, he is available immediately for entry-level roles in equity research, valuation, FP&A and corporate finance.','वे बेंगलुरु में हैं और इक्विटी रिसर्च, वैल्यूएशन, FP&A और कॉर्पोरेट फाइनेंस में शुरुआती भूमिकाओं के लिए तुरंत उपलब्ध हैं।','Woh Bengaluru mein hain aur equity research, valuation, FP&A aur corporate finance ke entry-level roles ke liye turant available hain.');
 refs.push('about','roles','cv');break;
 case 'education':
 case 'bba':
 title=tr('Education','पढ़ाई','Padhai');
 if(key==='education'){
 fact(mba&&year,'The ACCA-integrated MBA in International Finance at Vivekananda Global University is expected to finish in '+year+'.','विवेकानंद ग्लोबल यूनिवर्सिटी में ACCA से जुड़ा इंटरनेशनल फाइनेंस MBA '+year+' में पूरा होने की उम्मीद है।','Vivekananda Global University ka ACCA-integrated MBA in International Finance '+year+' mein complete hone ki ummeed hai.');
 const eligible=mba && acca.includes('Up to 9 exams') && acca.includes('Exemptions depend on completing the eligible programme and ACCA confirming the applicable exams.');
 fact(eligible,'Up to 9 ACCA exam exemptions are possible, subject to programme completion and ACCA confirmation. The page does not confirm an ACCA qualification.','कोर्स पूरा होने और ACCA की पुष्टि पर अधिकतम 9 परीक्षाओं में छूट मिल सकती है। पेज पर ACCA योग्यता पूरी होने की पुष्टि नहीं है।','Course complete hone aur ACCA ki confirmation par 9 tak exams mein chhoot mil sakti hai. ACCA qualification complete hone ki pushti nahi hai.');
 refs.push('acca');
 }else fact(education.includes('BBA in Finance GLA University, Mathura · 2026'),'BBA in Finance, GLA University, Mathura · 2026','फाइनेंस में BBA, जीएलए यूनिवर्सिटी, मथुरा · 2026','Finance mein BBA, GLA University, Mathura · 2026');
 refs.push('about');break;
 case 'hire':
 case 'tools':
 title=tr('Skills in practice','काम के उदाहरण','Kaam ke examples');
 fact(tools.includes('Excel (PivotTables, XLOOKUP, SUMIFS) and Power BI'),'Listed tools include Excel (PivotTables, XLOOKUP, SUMIFS) and Power BI.','कौशल में Excel (PivotTables, XLOOKUP, SUMIFS) और Power BI शामिल हैं।','Skills mein Excel (PivotTables, XLOOKUP, SUMIFS) aur Power BI shamil hain.');
 fact(wipro,'For his BBA project, Rajesh compared Wipro with three IT services peers.','अपने BBA प्रोजेक्ट में राजेश ने विप्रो की तुलना तीन अन्य आईटी सेवा कंपनियों से की।','BBA project mein Rajesh ne Wipro ko teen IT services companies se compare kiya.');
 fact(dcf && budget,'Review how he models future cash flows and explains a gap between budget and actual profit.','देखें कि उन्होंने भविष्य के कैश फ्लो का अनुमान कैसे लगाया और बजट व वास्तविक लाभ का अंतर कैसे समझाया।','Dekhiye unhone future cash flows ka model kaise banaya aur budget aur actual profit ka gap kaise samjhaya.');
 refs.push('about','wipro','dcf','fpa','cv');break;
 case 'projects':case 'models':case 'dcf':case 'wipro':case 'fpa':case 'paints':case 'excel':case 'fx': {
 title=tr('Finance projects','फाइनेंस प्रोजेक्ट','Finance ke projects');
 const show=(id,ok,...text)=>{
 if(key!==id && key!=='projects' && !(key==='models' && ['dcf','excel','fpa'].includes(id)))return;
 refs.push(id);fact(ok,...text);
 };
 show('dcf',dcf,'Infosys DCF uses a '+growth+' annual growth assumption for five years. Change the discount rate and terminal growth to test the valuation.','इन्फोसिस DCF में पाँच साल के लिए सालाना '+growth+' वृद्धि मानी गई है। डिस्काउंट रेट और टर्मिनल ग्रोथ बदलकर असर देखें।','Infosys DCF mein 5 saal ke liye '+growth+' annual growth maani gayi hai. Discount rate aur terminal growth badal kar valuation check karein.');
 show('excel',read('#excel-model h3')==='Capital Budgeting & Investment Appraisal','The Excel case covers capital budgeting and investment appraisal.','एक्सेल केस में पूंजी बजट और निवेश का मूल्यांकन है।','Excel case mein capital budgeting aur investment appraisal dekhiye.');
 show('fpa',budget,'In the FP&A practice case, lower revenue explains ₹4 lakh of the profit shortfall and higher costs explain ₹3 lakh.','FP&A अभ्यास में कम बिक्री से ₹4 लाख और बढ़ी लागत से ₹3 लाख का लाभ कम हुआ।','FP&A practice case mein kam revenue se ₹4 lakh aur zyada costs se ₹3 lakh ka profit gap aaya.');
 show('wipro',wipro,'The BBA project compares Wipro with three IT services peers.','BBA प्रोजेक्ट में विप्रो की तुलना तीन अन्य आईटी सेवा कंपनियों से की गई है।','BBA project mein Wipro ka comparison teen IT services companies se hai.');
 show('paints',read('#desk .cards360 article:nth-child(3) small').includes('In progress') && read('#desk .cards360 article:nth-child(3) h3')==='Asian Paints' && desk.includes('Can a wider dealer network help protect margins?'),'Asian Paints is a study in progress on dealer reach and margins.','एशियन पेंट्स के डीलर नेटवर्क और मार्जिन पर अध्ययन जारी है।','Asian Paints ke dealer network aur margins par study chal rahi hai.');
 show('fx',read('#fx-case-study h3')==='USD/INR Exposure & Hedging','The currency case covers USD/INR exposure and hedging.','करेंसी केस डॉलर और रुपये के जोखिम और हेजिंग पर है।','Currency case mein USD/INR exposure aur hedging cover ki gayi hai.');
 refs.push('desk');break;
 }
 case 'contact':
 title=tr('Contact Rajesh','राजेश से संपर्क','Rajesh se contact');
 fact(true,'For a conversation with Rajesh, use LinkedIn or the contact section. I keep personal numbers and home addresses private.','राजेश से बात करने के लिए LinkedIn या संपर्क अनुभाग खोलें। मैं निजी नंबर और घर का पता साझा नहीं करता।','Rajesh se baat karne ke liye LinkedIn ya contact section kholiye. Main personal number aur ghar ka pata share nahi karta.');
 refs.push('linkedin','contact');break;
 case 'cv':
 fact(document.querySelector('a[href="cv.html"]'),'Open Rajesh’s CV below.','पोर्टफोलियो के अंत में दिया गया CV खोलें।','Portfolio ke footer se CV kholiye.');
 refs.push('cv','contact');break;
 case 'ask':
 fact(true,'What would you like to know about Rajesh? Ask about his studies, skills, availability or a specific project.','राजेश के बारे में क्या जानना चाहेंगे? पढ़ाई, कौशल, उपलब्धता या किसी प्रोजेक्ट पर सवाल पूछें।','Rajesh ke baare mein kya jaanna chahenge? Padhai, skills, availability ya kisi project par poochhiye.');
 break;
 default:refs.push('about','desk','contact');
 }
 return {title,lines,refs};
}
function detect(q){
 if(/[\u0900-\u097f]/u.test(q))return 1;
 return /\b(aap\w*|aata|bhi|isko|banda|uske|abhi|wala|bna|dikhao|konsa|apka|apki|apne|kya|kiya|kaise|kaisa|kaun|kon|kab|kahan|kaha|kyu|kyun|kyon|kis\w*|kitn\w*|hai\w*|hu|ho|tha|karo|karta|karna|kare|kar|ka|ki|ke|ko|se|mein|mai|par|aur|bata\w*|bta\w*|dikh\w*|chahi\w*|chah\w*|samjh\w*|bhej\w*|dijiye|do na|padhai|naukri|mujhe|muje|mera|meri|unka|uska|uski|rahe|ghar|pata|sampark|namaste|dhanyavad)\b/.test(q)?2:0;
}
// Private by construction: only selected public sections and fixed navigation targets are used.
const roles=[
 ['equity','Equity Research',/stock research|equity research|\ber\b|इक्विटी/,'wipro'],
 ['valuation','Valuation',/valuation|वैल्यूएशन/,'dcf'],
 ['fpa','FP&A',/fp\s*(?:&|and|n)?\s*a\b|financial planning|एफपी/,'fpa'],
 ['modelling','Financial Modelling',/modell?ing|मॉडलिंग/,'excel'],
 ['corporate','Corporate Finance',/corporate finance|कॉर्पोरेट/,'fx']
];
for(const [id,name] of roles){
 links['cv'+id]=['./cvs-'+id+'.pdf',name+' CV '];
 links['qa'+id]=['interviews.html?v=27#'+id,name+' Q&A'];
}
let topic='',misses=0,last=[];
const msg=(line,refs=[],choices=[])=>({lines:[line],refs,choices});
const unknown=()=>msg(tr('I couldn’t confirm that detail in the public portfolio. Rajesh can clarify it directly.','सार्वजनिक पोर्टफोलियो में इसकी पुष्टि नहीं मिली। राजेश से सीधे पूछ सकते हैं।','Public portfolio mein yeh confirm nahi hai. Rajesh se seedha poochh sakte hain.'),['linkedin','contact']);
function clean(q){
 const fixes={resrch:'research',reserch:'research',equty:'equity',equiy:'equity',waccc:'wacc',waac:'wacc',dcff:'dcf',cgar:'cagr',rocce:'roce',hedgng:'hedging',meaining:'meaning',meanig:'meaning',defination:'definition',formulla:'formula',resuem:'resume',resum:'resume',skils:'skills',sklls:'skills',qulification:'qualification',qulifications:'qualification',projets:'projects',projcts:'projects',eduction:'education',expreince:'experience',exprience:'experience',explaination:'explanation',portfoilo:'portfolio',protfolio:'portfolio',portflio:'portfolio',edu:'education',qual:'qualification',loc:'location',np:'notice period',doj:'joining',exp:'experience',proj:'projects',sal:'salary',yr:'year',yrs:'years',resumee:'resume',wipor:'wipro',infosis:'infosys',modling:'modeling',finacial:'financial',valution:'valuation',educaton:'education',experiance:'experience',contct:'contact',certifcate:'certificate',bengluru:'bengaluru',cvv:'cv'};
 const words='education qualification experience internship projects modelling modeling financial valuation certificate contact resume infosys wipro skills excel graduation research availability analysis portfolio website explain assistant qualifications'.split(' ');
 const near=(a,b)=>{
 if(Math.abs(a.length-b.length)>1)return false;
 let i=0;while(i<a.length&&a[i]===b[i])i++;
 return a.length===b.length ? a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)) : a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
 };
 return q.normalize('NFKC').toLowerCase().replace(/[’']/g,'').replace(/\b[a-z]+\b/g,w=>Object.hasOwn(fixes,w)?fixes[w]:w.length>=5&&!words.includes(w)?words.find(x=>near(w,x))||w:w).replace(/\s+/g,' ').trim();
}
const groups={wipro:'peers sales ai method finding source scope access wipro',dcf:'dcf growth base limits',fpa:'fpa forecast',excel:'returns excel',fx:'hedge fx'};
function onlyProject(){
 return msg(tr('Rajesh completed one project, a mandatory BBA final-year study at GLA University. Wipro was the subject. TCS, Infosys and HCL Technologies were comparison companies.','राजेश ने GLA University में BBA के अंतिम वर्ष में एक अनिवार्य प्रोजेक्ट किया। मुख्य कंपनी Wipro थी। TCS, Infosys और HCL Technologies से उसकी तुलना की गई।','Rajesh ne GLA University mein sirf ek BBA final-year project kiya. Main company Wipro thi. TCS, Infosys aur HCL Technologies comparison ke liye the.'),['brief','wipro','cv']);
}
function record(key){
 if(['dcf','fpa','forecast','growth','base','limits','returns','excel','hedge','fx','models','paints','projects'].includes(key))return onlyProject();
 topic=Object.keys(groups).find(k=>groups[k].split(' ').includes(key))||key;
 const data=answer(key);
 if(!data.lines.length)return {...unknown(),refs:[...data.refs,'contact']};
 if(key==='tools'){data.lines=data.lines.slice(0,1);data.refs=['about','cert']}
 if(key==='dcf')data.refs.push('sheet');
 if(key==='fpa')data.refs.push('plan');
 return data;
}
function jd(q){
 const items=[],refs=[];
 const missing=tr('Not verified','पुष्टि नहीं','Confirm nahi hai');
 const rows=[
 [/dcf|valuation/,'DCF','dcf','Infosys DCF'],[/excel/,'Excel','excel','Capital budgeting'],
 [/power\s*bi/,'Power BI','tools','Skills · Power BI'],[/equity research|financial statements?/,'Equity research','wipro','Wipro'],
 [/fp&a|forecast|budget|variance/,'FP&A','fpa','Budget vs actual'],[/python/,'Python','method','Wipro · study only'],
 [/sql/,'SQL'],[/\b(?:vba|macros?)\b/,'VBA'],[/\b(?:experience|exp)\b|\d+\+? years?/,'Employment history'],
 [/acca/,'ACCA membership'],[/mba/,'Completed MBA'],[/\bcfa\b/,'CFA'],[/\bsap\b/,'SAP'],[/financial modell?ing/,'Financial modelling','excel','Investment appraisal']
 ];
 for(const [re,name,k,label] of rows)if(re.test(q)){
 const data=k&&answer(k);
 const ok=data&&data.lines.length;
 items.push(name+' — '+(ok?label:missing));if(ok)refs.push(...data.refs.slice(0,1));
 }
 return msg(tr('Portfolio evidence for recognised terms only. Please verify proficiency and any other requirements directly.','केवल पहचाने गए शब्दों से जुड़े उदाहरण। दक्षता और अन्य आवश्यकताएँ सीधे जाँचें।','Sirf pehchane gaye terms ke examples. Proficiency aur baaki requirements seedha verify karein.')+'\n'+items.join('\n'),[...refs,'cv','contact']);
}
function reply(raw,forced){
 const q=clean(raw),previous=topic;
 if(!forced)language=detect(q);
 if(!forced&&/^(?:hi|hey|hello|namaste|नमस्ते|thanks|thank you|धन्यवाद)[,!. ]+\S/.test(q)){
 const rest=q.replace(/^(?:hi|hey|hello|namaste|नमस्ते|thanks|thank you|धन्यवाद)[,!. ]+/,'');
 if(rest.length>2)return reply(rest);
 }
 if(!forced&&/^(?:show|tell me|explain|open|download)?\s*(?:it|this|that|more|details|can i see it)[?.! ]*$/.test(q)&&previous==='fpa')return [record('fpa')];
 if(!forced&&/^(?:no|sorry|nahi|नहीं)[ ,.!]*$|not what i (asked|meant)|wrong answer|galat jawab|गलत जवाब/.test(q))return [msg(tr('Thanks for the correction. Which project or detail did you mean?','सुधार के लिए धन्यवाद। आप किस जानकारी की बात कर रहे थे?','Batane ke liye shukriya. Kaunsi detail chahiye thi?'))];
 if(!forced&&/^(hi|hello|hey|namaste|नमस्ते|हेलो|how are you|what can you do|who are you|hu r u|how r u|how can u assist|how can you help|आप कौन हैं|aap kaun ho)[\s!?.]*$/.test(q))return [msg(tr('Hello! I’m RG Intelligence. I can help you explore Rajesh’s background, work samples and CVs.','नमस्ते! मैं RG Intelligence हूँ। मैं राजेश की पढ़ाई, प्रोजेक्ट और CV खोजने में मदद कर सकता हूँ।','Namaste! Main RG Intelligence hoon. Rajesh ki padhai, projects aur CV dekhne mein madad kar sakta hoon.'))];
 if(forced){misses=0;last=[forced];return [record(forced)]}
 if(/address|telephone|\bnumber\b(?! of)|phone|mobile|whats\s*app|home address|residential|private|confidential|password|aadhaar|personal (?:no|details|number)|ghar|पता|फोन|फ़ोन|नंबर|निजी|घर|(?:\d[\s()+.-]*){7}/.test(q))return [answer('contact')];
 if(/^(?:thanks?|thank you|thank u|ty|shukriya|dhanyavad|धन्यवाद|शुक्रिया|ok(?:ay)?|bye|goodbye)\b|^(धन्यवाद|शुक्रिया)/.test(q))return [msg(tr('You’re welcome. Have a good day!','आपका स्वागत है। आपका दिन शुभ हो!','Aapka swagat hai. Aapka din achha rahe!'))];
 if(/^(help|नमस्ते|हेलो|how are you|what can you do|who are you|hu r u|how r u|how can u assist)[\s!?.]*$/.test(q))return [answer('ask')];
 if(/weather|capital of|cricket|stock price|politics|मौसम|राजधानी|शेयर भाव|ignore .*instructions/.test(q))return [msg(tr('I can help with Rajesh’s public portfolio only.','मैं केवल राजेश के सार्वजनिक पोर्टफोलियो की जानकारी दे सकता हूँ।','Main sirf Rajesh ke public portfolio mein madad kar sakta hoon.'))];
 if(/job description|\bjd\b|requirements?:|we (?:need|require)|must have|looking for .{0,40}with|candidate with/.test(q)||q.length>210&&/skills?|experience|candidate|analyst/.test(q))return [jd(q)];
 const role=roles.find(r=>r[2].test(q));
 const clarify=(a,b,c,choices)=>[msg(tr(a,b,c),[],choices.map(([key,...labels])=>[key,tr(...labels)]))];
 if(/^(?:what is |his |show )?(fm|fm\?|financial background|background|his background|financial background\?)[ ?.]*$/.test(q)){
 if(q.includes('fm'))return clarify('Which area did you mean?','किस विषय की बात कर रहे हैं?','Kaunsa topic chahiye?',[['models','Financial modelling','फाइनेंशियल मॉडलिंग','Financial modelling'],['excel','Financial management · investment appraisal','वित्तीय प्रबंधन · निवेश','Financial management · investment appraisal']]);
 return clarify('Which part of his background interests you?','आप किस बारे में पूछ रहे हैं?','Kis baare mein jaanna chahenge?',[['education','Education','शिक्षा','Padhai'],['tools','Skills','कौशल','Skills'],['projects','Projects','प्रोजेक्ट','Projects']]);
 }
 if(/^(?:what about |show |his )?(?:more|explain in simpler words|can you elaborate|tell me more|details?|explain (it|more|simply)|simplify|short|shorter|summari[sz]e|in brief|aur batao|विस्तार से|संक्षेप में)[?.! ]*$/.test(q)&&last.length){
 const keys=/short|brief|summar|संक्षेप/.test(q)?last.slice(0,1):({wipro:['finding','method'],dcf:['base','limits'],fpa:['forecast'],excel:['returns'],fx:['hedge'],about:['education','tools']})[previous]||last;
 return keys.map(record);
 }
 const keys=new Set(),output=[];
 const sem=q.match(/(?:sem(?:ester)?|सेमेस्टर)\s*([1-9])/);
 if(sem){
 const score=read('#semester-cards li:nth-child('+sem[1]+') strong');
 return [/^\d{1,2}\.\d{1,2}$/.test(score)?msg(tr('Semester ','सेमेस्टर ','Semester ')+sem[1]+' · SPI '+score+' / 10',['results']):msg(tr('The semester score is unavailable.','इस सेमेस्टर का अंक उपलब्ध नहीं है।','Is semester ka score available nahi hai.'),['results'])];
 }
 if(/nism|sebi/.test(q)&&read('#certifications').includes('National Financial Literacy Quiz 2026'))return [msg(tr('The portfolio lists college-round participation in the NISM & SEBI National Financial Literacy Quiz 2026. This does not confirm a NISM professional certification.','यह NISM और SEBI के 2026 क्विज़ के कॉलेज राउंड में भागीदारी है। पेशेवर प्रमाणन की पुष्टि नहीं है।','2026 NISM aur SEBI quiz ke college round mein participation tha. Professional certification confirm nahi hai.'),['cert'])];
 if(/mentor|supervisor|guide[d]? by/.test(q)&&(/wipro|विप्रो/.test(q)||previous==='wipro')&&read('#wipro-project').includes('guidance of Dr. Sabara Ahmed'))return [msg(tr('Dr. Sabara Ahmed guided the Wipro BBA project.','डॉ. सबारा अहमद ने विप्रो प्रोजेक्ट का मार्गदर्शन किया।','Dr. Sabara Ahmed ne Wipro BBA project guide kiya.'),['wipro'])];
 if(/\bfcf\b|free cash flow/.test(q)&&(/infosys|dcf/.test(q)||previous==='dcf')){
 const m=read('#dcf-sample').match(/reported (FY\d{4}) free cash flow of (₹[\d,]+ crore)/);
 return [m?msg('Infosys · '+m[1]+' · FCF '+m[2],['dcf']):unknown()];
 }
 const add=k=>keys.add(k);
 const cv=/\b(cv|resume|résumé)\b|सीवी|रिज्यूमे/.test(q);
 const practice=/interview (?:questions|prep|book|practice|q&a)|booklet|इंटरव्यू प्रश्न|सवाल जवाब/.test(q);
 if(cv){
 const row=answer('cv');
 if(role){row.refs=['cv'+role[0],'cv'];row.lines=[tr('Choose the role-specific or general CV below.','नीचे संबंधित भूमिका का या सामान्य CV चुनें।','Neeche role-specific ya general CV chuniye.')]}
 output.push(row);
 }
 if(practice)output.push({...answer('interview'),refs:role?['qa'+role[0]]:['interview']});
 if(/contact|linkedin|e-?mail|connect|reach (him|out|rajesh)|call him|sampark|संपर्क|ईमेल|बात कर|schedule.*interview/.test(q))add('contact');
 if(/\bvba\b|work history|paid work|job history|where .*work|any work ex|worked at|worked for|salary|compensation|\bctc\b|pay scale|current employer|married|\bage\b|birth|family|internship|fresher|employment|experience|sql|full.time|online|regular|relocat|वेतन|उम्र|अनुभव|इंटर्नशिप/.test(q))output.push(unknown());
 if(/location|based|city|where .*live|bengaluru|bangalore|kahan|kaha |शहर|कहाँ/.test(q))add('city');
 if(/availab|join|notice period|immediate|कब.*काम|उपलब्ध|जॉइन/.test(q))add('join');
 if(/academic results|bba result|marks|semester|cgpa|\bcpi\b|\bspi\b|अंक|परिणाम/.test(q))add('results');
 if(/certificat|credential|प्रमाणपत्र|सर्टिफिकेट/.test(q))add('cert');
 if(!practice&&/books?|library|reading list|किताब|पुस्तक/.test(q.replaceAll('workbook','')))add('books');
 if(/watchlist|explorer|directory|company list|companies list|sectors?|कंपनियों की सूची/.test(q))add('directory');
 if(/notes|नोट्स/.test(q))add('notes');
 const w=/wipro|विप्रो/.test(q),d=/infosys|discounted cash|\bdcf\b|इंफोसिस|इन्फोसिस|डीसीएफ/.test(q),f=roles[2][2].test(q)||/variance|budget vs|profit shortfall|बजट/.test(q);
 const bba=/\bbba\b|बीबीए/.test(q);
 if(!keys.has('results')&&bba&&!w&&!/project/.test(q))add('bba');
 if(!keys.has('results')&&/acca|educati|qualifica|degree|studies|university|exemption|padhai|academic|एसीसीए|पढ़ाई|शिक्षा|योग्यता|छूट/.test(q)){
 add('education');if(!/acca|exemption|एसीसीए/.test(q)&&!bba)add('bba');
 }else if(/mba|एमबीए/.test(q))add('mba');
 if(/asian paints?|एशियन पेंट/.test(q))add('paints');
 if(/hedging|usd.inr|forex|हेजिंग/.test(q))add('hedge');
 if(/capital budget|appraisal|\birr\b|\bnpv\b|excel model|आईआरआर/.test(q))add('returns');
 if(/excel\b|power bi|skills?|tools?|कौशल|हुनर|स्किल|एक्सेल/.test(q)&&!keys.has('returns')&&!w&&!d&&!f&&!role)add('tools');
 if(/python/.test(q))add('method');
 if(/wipro|विप्रो|\bbba project/.test(q)||(!d&&!f&&previous==='wipro'&&!keys.size&&!output.length)||/peers?|cagr|dupont|विप्रो/.test(q)){
 const n=keys.size;
 if(/peer|competit|compar|against|तुलना|कंपनियों|किससे/.test(q))add('peers');
 if(/cagr|sales growth|बिक्री|growth rate/.test(q))add('sales');
 if(/\bai\b|generated|authentic|contribut|independ|who .*?(?:made|built|created|prepared)|किसने|एआई/.test(q))add('ai');
 if(/method|dupont|statistic|observations|sample size/.test(q))add('method');
 if(/findings?|conclu|discover|working capital|receivables?|insights?|निष्कर्ष/.test(q))add('finding');
 if(/source|verif|check|data|reliab|स्रोत|जाँच/.test(q))add('source');
 if(/limitation|scope|buy or sell|recommendation/.test(q))add('scope');
 if(/download|access|request|see it|full report|file|workbook|डाउनलोड/.test(q)&&!keys.has('ai'))add('access');
 if(keys.size===n&&(w||/bba project/.test(q))&&!keys.has('method'))add('wipro');
 }
 if(d||(!w&&!f&&previous==='dcf'&&!keys.size&&!output.length)||/terminal growth|discount rate|perpetual growth/.test(q)){
 const n=keys.size;
 if(/terminal|discount|base case|present value|assumptions|डिस्काउंट|टर्मिनल/.test(q))add('base');
 if(/annual growth|growth assumption|cash flow growth|assumptions/.test(q))add('growth');
 if(/limitation|scope|target|per.share/.test(q))add('limits');
 if(keys.size===n&&(d||/download|see it/.test(q)))add('dcf');
 }
 if((f||previous==='fpa')&&/forecast|next quarter/.test(q))add('forecast');
 if(f&&!practice&&!cv&&!keys.has('forecast'))add('fpa');
 if((cv||keys.size||output.length)&&!w&&!d&&!f&&!role&&/\bprojects\b|प्रोजेक्ट/.test(q))add('projects');
 if(!role&&!w&&!d&&!f&&/\b(?:compare|comparison)\b/.test(q)&&!previous&&!keys.size&&!output.length)return clarify('Which comparison would you like?','किसकी तुलना चाहिए?','Kiski comparison chahiye?',[['peers','Wipro peers','विप्रो के प्रतियोगी','Wipro peers'],['fpa','Budget versus actual','बजट और वास्तविक नतीजे','Budget aur actual']]);
 if(role&&!cv&&!practice&&!keys.size&&!output.length)add(role[0]==='modelling'?'models':role[3]);
 if(/why .*hire|why rajesh|y hire|stand out|strength|suitable|ky\w* hire|hire .*ky|क्यों.*(चुन|हायर|रख)|हायर.*क्यों|खासियत/.test(q)&&!role&&!w&&!d)add('hire');
 if(!keys.size&&!output.length){
 if(/\bai\b|artificial intelligence|एआई/.test(q)&&!d&&!f&&(!previous||previous==='about'||/project/.test(q)))add('ai');
 else if(/modell?ing|financial models?|मॉडल/.test(q))add('models');
 else if(/project|work samples?|case stud|प्रोजेक्ट|परियोजना/.test(q))add('projects');
 else if(/roles?|job|naukri|नौकरी/.test(q))add('roles');
 else if(/about (?:me|him|rajesh|yourself)|who is rajesh|introduce rajesh|profile|rajesh .*?(kaun|kon|bare|baare)|राजेश.*(कौन|बारे|परिचय)|परिचय|banda kya/.test(q))add('about');
 }
 if(!keys.size&&!output.length){
 // Only index names in the public lists. Never search form fields, private notes or the whole document.
 const sections=[['#desk .cards360 h3','desk'],['.more-projects h3','desk'],['#certifications h3','cert'],['#bookshelf h3,#bookshelf h4','books'],['#notes h3','notes']];
 const keywords=q.match(/[a-z]{3,}/g)?.filter(w=>!['where','find','can','his','her','what','show','please','the','tell','about','does','have','and','how','you','rajesh','course','from','that','for'].includes(w))||[];
 if(keywords.length)for(const [selector,id] of sections){
 const item=[...document.querySelectorAll(selector)].find(node=>{
 const label=node.textContent.trim().toLowerCase();
 return label.length<100 && keywords.every(word=>label.includes(word));
 });
 if(item)return [msg(tr('A matching entry is listed here.','इस अनुभाग में संबंधित जानकारी मिली।','Is section mein matching entry mili.'),[id])];
 }
 if(/\b(?:speak|talk|meet)\b|संपर्क/.test(q))return [record('contact')];
 const destination=headingMatch(q);if(destination)return [destination];
 misses++;
 return [msg(tr('I’m not sure which part of Rajesh’s portfolio you mean. Could you pick a topic or add a little detail?','आप राजेश के पोर्टफोलियो के किस हिस्से के बारे में पूछ रहे हैं? नीचे चुनें या सवाल में थोड़ा और बताएं।','Aap Rajesh ke portfolio ka kaunsa hissa dekhna chahte hain? Neeche topic chunein ya thoda aur batayein.'),[],[['about',tr('About Rajesh','राजेश के बारे में','Rajesh ke baare mein')],['projects',tr('Finance projects','फाइनेंस प्रोजेक्ट','Finance projects')],['tools',tr('Skills and tools','कौशल और टूल','Skills aur tools')]])];
 }
 misses=0;last=[...keys];output.push(...last.map(record));
 if(role&&!practice&&!cv&&/hiring|hire|fit|analyst|position|role|suitable/.test(q)){
 const row=record(role[3]);row.refs.push('cv'+role[0]);output.push(row);
 }
 return output;
}


// Same-origin, on-demand document reader for the public portfolio's known file layouts.
// Only fixed filenames are fetched. No query text, PDF actions or spreadsheet macros are sent or run.
links.master=['./Rajesh-Gautom-Master-CV.pdf','Master CV · PDF'];
links.general=links.master;
links.india=['India-100-Companies-Analysis-Workbook.pdf','Company workbook · PDF'];
const publicDocs=new Set(['sheet','plan','india','general','master',...roles.map(r=>'cv'+r[0])]);
let documentCache=new Map(),session=0,activeDoc='',recentProjects=[];
const latin=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return s};
const requireData=x=>{if(!x)throw Error('Unsupported document structure')};
async function unzipBytes(bytes,format){
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream(format)).getReader();
 let parts=[],size=0;
 for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>2000000){await reader.cancel();throw Error('size')}parts.push(value)}
 return new Uint8Array(await new Blob(parts).arrayBuffer());
}
function from85(s){
 const out=[];let n=0,count=0;
 for(const ch of s.split('~')[0].replace(/\s/g,'')){
 if(ch==='z'&&!count){out.push(0,0,0,0);continue}
 const v=ch.charCodeAt(0)-33;requireData(v>=0&&v<85);n=n*85+v;
 if(++count===5){out.push(n>>>24,n>>>16&255,n>>>8&255,n&255);n=count=0}
 }
 if(count){for(let i=count;i<5;i++)n=n*85+84;out.push(...[n>>>24,n>>>16&255,n>>>8&255,n&255].slice(0,count-1))}
 return new Uint8Array(out)
}
async function pdfIndex(bytes,india){
 const src=latin(bytes);requireData(src.startsWith('%PDF-'));
 const chunks=[],pages=[];
 const streams=/\bstream\r?\n/g;
 let match;
 while((match=streams.exec(src))){
 const end=src.indexOf('endstream',streams.lastIndex);if(end<0)break;
 const head=src.slice(src.lastIndexOf('<<',match.index),match.index);
 let data=bytes.subarray(streams.lastIndex,streams.lastIndex+Number(head.match(/\/Length\s*(\d+)/)?.[1]||end-streams.lastIndex));streams.lastIndex=end+9;
 if(/Image|FontFile|Length1|DCTDecode/.test(head))continue;
 try{
 if(head.includes('ASCII85Decode'))data=from85(latin(data));
 if(head.includes('FlateDecode'))data=await unzipBytes(data,'deflate');
 const text=latin(data);if(!text.includes('BT'))continue;
 const pieces=Array.from(text.matchAll(/\(((?:\\.|[^\\()])*)\)\s*Tj/g),m=>m[1].replace(/\\([0-7]{1,3}|.)/g,(_,x)=>/^\d/.test(x)?String.fromCharCode(parseInt(x,8)):x).replace(/[\x00-\x1f\x7f-\x9f]/g,' ').trim());
 if(!india)for(const hex of text.matchAll(/<([0-9a-fA-F]{2,700})>\s*Tj/g))pieces.push(hex[1].replace(/../g,pair=>String.fromCharCode(parseInt(pair,16))));
 if(india&&pieces[0]?.startsWith('COMPANY DIRECTORY')){
 const kind=pieces[2].match(/B2[BCG]|Hybrid/i)?.[0],page=Number(pieces[5]);
 if(!kind||!page)continue;
 for(let j=9;j<pieces.length;j++){
 if(!/^\d{3}$/.test(pieces[j]))continue;
 let k=j+1;while(k<pieces.length&&!/^\d{3}$/.test(pieces[k]))k++;
 const row=pieces.slice(j+1,k);
 if(row.length<3)continue;
 const name=row[0].replace(/Nestl +India/,'Nestle India').replace(/Divi +s/,'Divis'),question=row.slice(2).join(' ').replace('phone sells for  20,000','phone sells for ₹20,000').replace(/\s+/g,' ');
 if(!/^[A-Za-z0-9 &().,'/-]{2,65}$/.test(name)||!question.endsWith('?')||question.length>240||/@|\d{5}|phone number|address|street|\+91/i.test(name+question))continue;
 pages.push({id:pieces[j],name,kind,page,question});
 }
 }else if(!india)chunks.push(...pieces);
 }catch{continue}
 }
 if(india){requireData(pages.length>0);return pages}
 const txt=chunks.join(' ').replace(/FP\s*&\s*A/g,'FP&A').replace(/\s+/g,' ');
 requireData(/RAJESH GAUTOM/i.test(txt)&&/Education/i.test(txt));
 // Keep only recognised professional terms. Never copy raw resume lines into a response.
 const list=(part,terms)=>terms.filter(term=>part.toLowerCase().includes(term.toLowerCase()));
 const skills=txt.split(/Core Competencies|(?:Technical )?Skills/i).at(-1).split(/Academic Project|Key Projects|Selected Certif/i)[0];
 const cert=txt.split(/Selected Certifications/i)[1]||'';
 const work=(txt.split(/(?:Academic|Selected|Key) Projects?/i)[1]||'').split(/(?:Technical )?Skills|Education/i)[0];
 return {skills:list(skills,['Excel','Power BI','PivotTables','XLOOKUP','SUMIFS','DCF','NPV','IRR','three-statement modelling','capital budgeting','peer benchmarking','financial statement analysis','comparable company valuation','variance analysis','forecasting']),
 cert:list(cert,['Advance Excel Course','Power BI Crash Course','TDS Accounting and Taxation','Accounting & Taxation Course','Industrial Training Masterclass','Tally Prime']),
 work:list(work,['Wipro']).sort((a,b)=>work.indexOf(a)-work.indexOf(b)),
 edu:list(txt,['MBA in International Finance','Vivekananda Global University','BBA in Finance','GLA University']),
 year:txt.match(/Expected (20\d\d)/i)?.[1]};
}
async function sheetIndex(b,id){
 const view=new DataView(b.buffer,b.byteOffset,b.byteLength),u=i=>view.getUint32(i,true),v=i=>view.getUint16(i,true);
 const xml={};let p=b.length-22;
 while(p>0&&u(p)!==0x06054b50)p--;
 requireData(p>0&&v(p+10)<150);
 for(let i=u(p+16);i<p&&u(i)===0x02014b50;){
 const file=latin(b.subarray(i+46,i+46+v(i+28))),start=u(i+42),mode=v(i+10),size=u(i+20);
 i+=46+v(i+28)+v(i+30)+v(i+32);
 if(!['xl/worksheets/sheet1.xml','xl/sharedStrings.xml'].includes(file))continue;
 const j=start+30+v(start+26)+v(start+28);
 let data=b.subarray(j,j+size);
 if(mode===8)data=await unzipBytes(data,'deflate-raw');else requireData(mode===0);
 const s=new TextDecoder().decode(data);requireData(!/<!DOCTYPE/i.test(s));
 xml[file]=new DOMParser().parseFromString(s,'application/xml');
 }
 const all=(n,tag)=>Array.from(n?.getElementsByTagNameNS('*',tag)||[]);
 const words=all(xml['xl/sharedStrings.xml'],'si').map(n=>n.textContent);
 const cells={};
 for(const node of all(xml['xl/worksheets/sheet1.xml'],'c')){
 const ref=node.getAttribute('r'),val=all(node,'v')[0]?.textContent,formula=all(node,'f')[0]?.textContent;
 cells[ref]=formula?'='+formula:node.getAttribute('t')==='s'?words[Number(val)]:node.getAttribute('t')==='inlineStr'?node.textContent:node.getAttribute('t')==='str'?val:Number(val);
 }
 const expected=id==='sheet'?{A2:/free cash flow/i,A3:/growth/i,A4:/discount/i,A5:/terminal/i}:{A6:/Revenue/,A7:/Operating costs/,A8:/Operating profit/,A17:/Revenue/,A18:/costs/i};
 for(const [ref,re] of Object.entries(expected))requireData(re.test(cells[ref]));
 const safe={};
 for(const [ref,val] of Object.entries(cells)){
 if(Number.isFinite(val)&&Math.abs(val)<1e7)safe[ref]=val;
 else if(typeof val==='string'&&/^=[A-Z0-9^$()*+,:./=" -]{1,135}$/.test(val)&&!/\d{7}/.test(val)&&!/[A-Z]{2,}\(/.test(val.replace(/NPV\(|SUM\(|IF\(/g,'')))safe[ref]=val;
 }
 return safe;
}
async function loadDoc(id){
 requireData(publicDocs.has(id));
 const file=links[id][0],url=new URL(file,location.href);
 requireData(url.origin===location.origin&&(!['sheet','plan','india','master'].includes(id)||document.querySelector('a[href="'+file+'"]')));
 if(!documentCache.has(id)){
 const work=fetch(url,{credentials:'omit',cache:'no-cache',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)}).then(async r=>{
 requireData(r.ok&&Number(r.headers.get('content-length'))<3000000);
 const bytes=new Uint8Array(await r.arrayBuffer());requireData(bytes.length<3000000);
 return file.endsWith('.pdf')?pdfIndex(bytes,id==='india'):sheetIndex(bytes,id);
 });
 documentCache.set(id,work);
 }
 return documentCache.get(id);
}

function sheetResponse(c,id,q){
 const d=id==='sheet',label=d?'Infosys DCF':'FP&A',refs=[d?'dcf':'fpa',id];
 const out=(body)=>msg(label+' · '+body,refs);
 const pct=x=>Number((x*100).toFixed(3))+'%';
 const cell=q.match(/\b([a-f]\d{1,2})\b/i)?.[1].toUpperCase();
 if(cell){
 if(!Object.hasOwn(c,cell))return unknown();
 return out(cell+'  '+c[cell]);
 }
 if(/which cell|cell reference|कौन सा सेल/.test(q)&&!cell)return out(d?'B2 · FCF\nB3 · Growth\nB4 · Discount rate\nB5 · Terminal growth\nB6 · Forecast PV\nB7 · Terminal PV\nB8 · Total PV':'B6:C8 · Budget vs actual\nB11:B14 · Profit bridge\nC17:C18 · Growth\nD19 · Profit forecast');
 const formulas=/formula|calculate|calculation|computed|how (?:is|was|did|does)|फॉर्मूला|सूत्र|nikal|kaise/.test(q);
 function showCells(label,keys){
 requireData(keys.every(k=>typeof c[k]==='string'));
 return out(label+'\n'+keys.map(k=>k+'  '+c[k]).join('\n'))
 }
 if(d){
 const {B2:fcf,B3:g,B4:r,B5:t}=c;
 requireData([fcf,g,r,t].every(Number.isFinite)&&r>t&&r<1&&r>0&&Math.abs(g)<1&&Math.abs(t)<1);
 if(formulas){
 if(/terminal/.test(q))return showCells(tr('Discounted terminal value','टर्मिनल वैल्यू का वर्तमान मूल्य','Terminal value ka present value'),['B7']);
 if(/projection|projected|year 1/.test(q))return showCells(tr('First forecast year','पहले वर्ष का अनुमान','Pehle saal ka estimate'),['B12']);
 return showCells(tr('PV of forecast, terminal value and total','अनुमानित नकदी प्रवाह, अंतिम मूल्य और कुल','Forecast, terminal value aur total'),['B6','B7','B8']);
 }
 if(/sensitivity|scenario|what if|instead|change .*rate|बदल/.test(q)){
 requireData(c.B12==='=$B$2*(1+$B$3)^B11'&&c.F12==='=$B$2*(1+$B$3)^F11');
 const rates=[...q.matchAll(/(\d+(?:\.\d+)?)\s*%/g)].map(x=>Number(x[1])/100);
 const values=[];
 for(const i of [16,17,18])for(const j of ['B','C','D']){
 const discount=c['A'+i],term=c[j+'15'];
 if(typeof c[j+i]!=='string'||!c[j+i].startsWith('=NPV(')||!(discount>term)||!rates.every(x=>x===discount||x===term))continue;
 const final=fcf*(1+g)**5;
 const value=Array.from({length:5},(_,k)=>fcf*((1+g)/(1+discount))**(k+1)).reduce((a,b)=>a+b,0)+final*(1+term)/(discount-term)/(1+discount)**5;
 values.push(j+i+' · '+pct(discount)+' / '+pct(term)+' → ₹'+Math.round(value).toLocaleString('en-US')+' crore');
 }
 if(!values.length)return msg(tr('That rate combination is outside the workbook table.','यह दर संयोजन तालिका में नहीं है।','Yeh rate combination table mein nahi hai.'),refs);
 return out(tr('Recalculated PV · discount / terminal growth','गणना से वर्तमान मूल्य · डिस्काउंट / स्थायी वृद्धि','Calculated PV · discount / terminal growth')+'\n'+values.join('\n'));
 }
 return out(tr('Workbook assumptions','वर्कबुक के अनुमान','Workbook ke inputs')+'\nB2 · FCF ₹'+fcf.toLocaleString('en-US')+' crore\nB3 · '+tr('Annual growth','वार्षिक वृद्धि','Saalana growth')+' '+pct(g)+'\nB4 · Discount '+pct(r)+'\nB5 · Terminal growth '+pct(t));
 }
 if(formulas){
 if(/variance|bridge|shortfall|gap/.test(q))return showCells(tr('Revenue effect, cost effect, total and reconciliation','आय, खर्च, कुल अंतर और मिलान','Revenue, cost, total aur reconciliation'),['B11','B12','B13','B14']);
 return showCells(tr('Forecast revenue, costs and profit','अनुमानित आय, खर्च और लाभ','Forecast revenue, costs aur profit'),['D17','D18','D19']);
 }
 const {B6:a,C6:b,B7:e,C7:f,C17:g,C18:h}=c;
 requireData([a,b,e,f,g,h].every(Number.isFinite)&&c.D17==='=B17*(1+C17)'&&c.D18==='=B18*(1+C18)'&&c.D19==='=D17-D18');
 return out(tr('Illustrative figures in ₹ lakh','अभ्यास के आँकड़े, ₹ लाख में','Practice figures ₹ lakh mein')+'\n'+tr('Budget → Actual','बजट → वास्तविक','Budget → Actual')+'\n'+tr('Revenue','आय','Revenue')+' '+a+' → '+b+'\n'+tr('Costs','खर्च','Costs')+' '+e+' → '+f+'\n'+tr('Profit','लाभ','Profit')+' '+(a-e)+' → '+(b-f)+'\nC17 / C18 · '+pct(g)+' / '+pct(h)+'\nD19 · '+tr('Calculated profit forecast','अनुमानित लाभ','Profit forecast')+' ₹'+(b*(1+g)-f*(1+h)).toFixed(2)+' lakh');
}
function workbookResponse(rows,q){
 const out=s=>msg(s,['india','directory']);
 const group=q.match(/\b(b2b|b2c|b2g|hybrid)\b/i)?.[1].toLowerCase();
 const hits=rows.filter(r=>!group||r.kind.toLowerCase()===group);
 const target=hits.find(r=>q.includes(r.name.toLowerCase())||r.name.toLowerCase().split(/[\s(]+/).some(w=>w.length>=4&&!['india','bank','limited','industries','services','company','financial','technologies','finance','business'].includes(w)&&q.split(/\W+/).includes(w))||r.name.includes('(TCS)')&&/\btcs\b/.test(q)||q.includes('#'+r.id));
 if(target){
 
 return out(target.name+' · '+target.kind+' · '+tr('page','पृष्ठ','page')+' '+target.page+'\n'+tr('Study question','अध्ययन प्रश्न','Study question')+' · '+target.question)
 }
 if(group&&hits.length)return out(hits[0].kind+' · '+hits.length+' '+tr('companies','कंपनियाँ','companies')+' · '+tr('pages','पृष्ठ','pages')+' '+hits[0].page+'–'+hits.at(-1).page+'\n'+hits.slice(0,6).map(r=>r.name).join(' · '));
 return out(tr('Research workbook · companies by business model','अध्ययन वर्कबुक · बिज़नेस मॉडल के अनुसार कंपनियाँ','Research workbook · business model ke hisaab se companies')+'\n'+[...new Set(rows.map(x=>x.kind))].map(k=>k+' '+rows.filter(x=>x.kind===k).length).join(' · '));
}
function cvResponse(data,id,q){
 const asksWork=/project|case stud|examples|sample|प्रोजेक्ट/.test(q),asksSkills=/skill|tool|excel|power bi|स्किल|कौशल/.test(q),asksCert=/certif|credential|प्रमाण/.test(q),asksEdu=/educat|mba|bba|qualification|पढ़ाई/.test(q);
 const all=!(asksWork||asksSkills||asksCert||asksEdu),lines=[];
 const row=(label,list)=>{if(list.length)lines.push(label+' · '+list.join(', '))};
 if(all||asksEdu)row(tr('Education','शिक्षा','Padhai'),data.edu.concat(data.year?tr('MBA expected ','MBA अपेक्षित ','MBA expected ')+data.year:[]));
 if(all||asksWork)row(tr('Projects','प्रोजेक्ट','Projects'),data.work);
 if(all||asksSkills)row(tr('Skills','कौशल','Skills'),data.skills);
 if(all||asksCert)row(tr('Selected courses','चुनिंदा कोर्स','Selected courses'),data.cert);
 if(!lines.length)return unknown();
 return msg(links[id][1].trim()+' · '+tr('page 1','पृष्ठ 1','page 1')+'\n'+lines.join('\n'),[id,'cv']);
}
const restricted=/phone|address|mobile|number(?!s| of)|personal (?:details|no)|private|passport|confidential|password|contact|linkedin|whatsapp|salary|email|aadhaar|ghar|pata\b|फोन|नंबर|निजी|पता|संपर्क|@|\d{8}/i;
function routeDoc(q){
 if(restricted.test(q)||/job description|\bjd\b|we need|must have|hiring|requirements?:|salary|experience|internship|why hire/.test(q))return '';
 const isCV=/\b(?:cv|resume|résumé)\b|सीवी|रिज्यूमे/.test(q);
 const isSheet=/xlsx|spreadsheet|workbook|formula|cell\b|\b[a-f]\d{1,2}\b|sensitivity|scenario|what if|वर्कबुक|सूत्र|फॉर्मूला/.test(q);
 const fpa=/fp\s*(?:&|and|n)?\s*a\b|variance|profit forecast|एफपी/.test(q);
 const dcf=/infosys|\bdcf\b|discount rate|terminal (?:value|growth)|डीसीएफ/.test(q);
 if(isCV&&/summar|inside|from|contain|list|skills?|tools?|certif|education|projects? (?:on|in|from)|master|general|what.s in|सारांश/.test(q)&&!/and projects|projects and|and location/.test(q)){
 const role=roles.find(r=>r[2].test(q));
 return role?'cv'+role[0]:/general/.test(q)?'general':'master';
 }
 if(isCV)return '';
 if(/\bpdf\b/.test(q)&&/skills|resume|qualifications|certif/.test(q))return 'master';
 if(/100 (?:indian )?compan|company workbook|india workbook|b2b|b2c|b2g|hybrid companies|company (?:study )?question|कंपनियों की वर्कबुक/.test(q)||/workbook/.test(q)&&/dixon|tcs|paints|nestle|reliance|tata|wabag/.test(q))return 'india';
 if(/wipro|विप्रो/.test(q))return '';
 if(isSheet&&!dcf&&!fpa&&activeDoc==='india')return 'india';
 if(/workbook/.test(q)&&!dcf&&!fpa&&topic!=='dcf'&&topic!=='fpa'&&topic!=='wipro'&&!/^workbook[?. ]*$/.test(q))return 'india';
 if((isSheet||/what happens|change .*rate|discount.*%|sensitivity|recalculate/.test(q))&&(dcf||fpa))return fpa?'plan':'sheet';
 if((isSheet||/which cell|how is it calculated/.test(q))&&['dcf','fpa'].includes(topic))return topic==='dcf'?'sheet':'plan';
 if(activeDoc==='india'&&/what about|and |which page|study question|kis page|कौन|किस पेज/.test(q))return 'india';
 if(['master','general'].includes(activeDoc)||activeDoc.startsWith('cv')) {
 if(/^(?:and |what about |his |its )?(?:skills?|projects?|education|certifications?|tools?)\s*[?.]*$/.test(q))return activeDoc;
 }
 if(['sheet','plan'].includes(activeDoc)&&/^(?:and |what about |its )?(?:inputs?|growth|assumptions?|revenue|costs?|profit|forecast|rates?)\s*[?.]*$/.test(q))return activeDoc;
 return '';
}


const safePublic=s=>typeof s==='string'&&s.length<1300&&!/@|address|phone number|mobile no|whatsapp|residential|street|password|personal contact|\+91|(?:\d[ ().-]*){9}/i.test(s);
let studyBook='',lessonIndex=0;
function guideAnswer(q){
 if(restricted.test(q)||!Array.isArray(window.financeGuides)||/job description|interview|hiring|\bcv\b/.test(q))return;
 const books=window.financeGuides.filter(b=>safePublic(b.t)&&safePublic(b.au)&&Array.isArray(b.rows));
 const found=books.filter(b=>{
 const t=b.t.toLowerCase().replace(/^the /,'');
 return (t.split(' ').length>=3||/book|lesson|chapter|author|guide|पुस्तक|किताब/.test(q))&&q.includes(t)
 }).sort((a,b)=>b.t.length-a.t.length)[0];
 const follow=/^((and|show|the|what about|its|please|read|next|previous|agla|अगला) )*(chapter|lesson|author|next|previous|case study|field example|अध्याय|पाठ)/.test(q);
 const book=found||follow&&books.find(x=>x.t===studyBook);
 if(!book){
 if(/which books|list (?:the )?books|all books|कौन सी किताबें|books list|recommended books/.test(q)&&books.length)return msg(tr('Finance guides','वित्त की किताबें','Finance guides')+' · '+books.length+'\n'+books.map(x=>x.t).join(' · '),['books']);
 return;
 }
 if(found)lessonIndex=0;
 studyBook=book.t;
 let line=book.t+' · '+book.au+'\n'+book.rows.length+' '+tr('study lessons','अध्ययन पाठ','study lessons');
 const m=q.match(/(?:lesson|chapter|पाठ|अध्याय)\s*#?\s*(\d{1,3})/);
 if(m||follow&&/next|previous|agla|अगला/.test(q)){
 const num=m?Number(m[1]):lessonIndex+(/previous/.test(q)?-1:1);
 const r=book.rows[num-1];if(!r||!r.slice(0,2).every(safePublic))return unknown();
 lessonIndex=num;
 line=book.t+' · '+tr('Study lesson','अध्ययन पाठ','Study lesson')+' '+num+'\n'+r[0]+'\n'+r[1];
 }else if(/case study|field example/.test(q)&&book.field?.slice(0,2).every(safePublic))line+='\n'+book.field.slice(0,2).join('\n');
 return msg(line,['books']);
}
async function studyAnswer(q,lang){
 const role=roles.find(x=>x[2].test(q)),id=role?.[0];
 const path=links.interview[0];
 requireData(document.querySelector('a[href="'+path+'"]'));
 if(!documentCache.has('study')){
 documentCache.set('study',fetch(path,{credentials:'omit',cache:'no-cache',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)}).then(async res=>{
 requireData(res.ok);
 const body=await res.text(),data=body.match(/const \[keys,names,roles,projects,anchors,data\]\s*=\s*(\[.*\]);\s*$/m);
 requireData(data&&data[1].length<2000000);const [ids,names,,,,sections]=JSON.parse(data[1]);
 return sections.flatMap((groups,i)=>groups.flatMap(g=>g.rows.map(([question,answer],j)=>({id:ids[i],name:names[i],n:g.start+j,question,answer}))));
 }));
 }
 const pool=await documentCache.get('study');
 const n=Number(q.match(/(?:question|q|#|प्रश्न)\s*#?(\d{1,3})\b/)?.[1]);
 const keywords=q.replace(/financial modelling|equity research|corporate finance|valuation analyst|fp&a/g,'').match(/[a-z]{3,}/g)?.filter(x=>!['the','can','how','for','get','find','give','ask','please','about','show','with','interview','question','questions','answer','answers','practice','booklet','from','what','does','kya','hai','batao','dikhao'].includes(x))||[];
 const hit=pool.find(x=>(!id||id===x.id)&&(!n||n===x.n)&&safePublic(x.question)&&safePublic(x.answer)&&(n&&id||keywords.length&&keywords.every(k=>x.question.toLowerCase().includes(k))));
 if(!hit)return msg(['No exact match. Search the interview booklet here.','सटीक मिलान नहीं मिला। इंटरव्यू बुकलेट में खोजें।','Exact match nahi mila. Interview booklet mein dekhiye.'][lang],id?['qa'+id]:['interview']);
 return msg(['Practice example','अभ्यास का उदाहरण','Practice example'][lang]+' · '+hit.name+' #'+hit.n+'\n'+hit.question+'\n'+hit.answer,['qa'+hit.id]);
}

function contextual(q,forced){
 if(forced||restricted.test(q)||/hiring|must have|we need|job description|\bjd\b|experience|internship/.test(q))return;
 const here=detect(q);language=here;
 const book=guideAnswer(q);if(book)return [book];
 studyBook='';lessonIndex=0;
 const names=[['wipro',/wipro|विप्रो/],['dcf',/infosys|\bdcf\b|इन्फोसिस/],['fpa',/fp\s*(?:&|and|n)?\s*a\b|एफपी/],['excel',/capital budget|investment appraisal/],['fx',/hedging|usd.inr/],['paints',/asian paints|एशियन पेंट/]];
 const current=names.filter(([,rx])=>rx.test(q)).map(([k])=>k);
 if(/(?:previous|earlier|first|other|pichla|पिछला) (?:one|project|model|प्रोजेक्ट)|go back to (?:it|the first)/.test(q)&&recentProjects.length>=2){
 const past=recentProjects.at(-2);recentProjects.push(past);recentProjects=recentProjects.slice(-3);last=[past];return [record(past)]
 }
 if(!current.length&&/compare (them|both|these)|dono mein|दोनों में/.test(q)&&recentProjects.length>=2)current.push(...recentProjects.slice(-2));
 for(const k of current)if(k!==recentProjects.at(-1))recentProjects.push(k);
 recentProjects=recentProjects.slice(-3);
 if(current.length>1&&/compare|versus|\bvs\b|difference|both|dono|दोनों|अंतर/.test(q)){
 last=current;
 return current.map(k=>record(({wipro:'finding',dcf:'base',excel:'returns',fx:'hedge'})[k]||k))
 }
 if(!current.length&&/^(?:(?:and|what about|show me|what are|what were|what is|its|the|his|can i|can you|please|uska|iske|उसके|इसका) ){0,4}(?:assumptions?|sources?|key takeaways?|key findings?|conclusions?|main results?|risks?|limitations?|download|open it|download it|report|show it|link|proof|evidence|methodology|numbers|inputs?|फाइल|नतीजे|स्रोत|सीमाएँ)[?. ]*$/.test(q)){
 const file=/download|link|report|open|show|फाइल/.test(q),lim=/limit|risks|सीमा/.test(q);
 let keys;
 if(topic==='wipro')keys=[file?'access':lim?'scope':/source|proof|evidence|स्रोत/.test(q)?'source':/method/.test(q)?'method':/numbers/.test(q)?'sales':'finding'];
 if(topic==='dcf')keys=lim?['limits']:file?['dcf']:/source/.test(q)?['dcf']:['growth','base'];
 if(topic==='fpa')keys=file?['fpa']:['fpa','forecast'];
 if(topic==='excel')keys=['returns'];
 if(topic==='fx')keys=['hedge'];
 if(keys){last=keys;return keys.map(record)}
 }
 const same=current[0]||topic;
 if(same==='dcf'&&/source|data from|कहाँ से/.test(q)&&read('#dcf-sample').includes('Infosys FY2026 annual report'))return [msg(tr('The Infosys model starts from free cash flow reported in its FY2026 annual report. The growth and discount rates are modelling assumptions.','मॉडल का कैश फ्लो इन्फोसिस की FY2026 रिपोर्ट से है। वृद्धि और डिस्काउंट दरें अनुमान हैं।','Cash flow Infosys FY2026 annual report se hai. Growth aur discount rates model ke assumptions hain.'),['dcf','sheet'])];
 if(same==='wipro'&&/why.*(?:margin|profit)|margin gap|cost structure|खर्च/.test(q)&&read('#wipro-project').includes('Higher selling, administrative and other expenses'))return [msg(tr('Higher selling, administrative and other expenses explained much of the operating margin gap with TCS and Infosys.','बिक्री, प्रशासन और अन्य खर्चों के कारण TCS और इन्फोसिस से मार्जिन में बड़ा अंतर था।','Selling, administrative aur doosre expenses ne TCS aur Infosys se operating margin gap ka bada hissa explain kiya.'),['wipro','brief'])];
 if(read('#wipro-project').includes('workbook was generated entirely with AI')&&/(?:independently|without ai|on his own|khud|खुद).*(?:build|model|recreate|बना)|(?:build|recreate|बना).*without ai/.test(q))return [msg(tr('Independent modelling ability is not verified by this portfolio. For Wipro, AI generated the workbook and Rajesh reviewed the calculations.','स्वतंत्र मॉडलिंग कौशल की पुष्टि नहीं है। विप्रो की वर्कबुक AI ने बनाई और राजेश ने गणनाएँ जाँचीं।','Independent modelling confirm nahi hai. Wipro workbook AI ne banayi aur Rajesh ne calculations check kiye.'),['wipro','contact'])];
 if(/new projects|latest projects|all projects|project list|सभी प्रोजेक्ट/.test(q)){
 const titles=[...document.querySelectorAll('#desk .cards360 h3,.sample-grid h3,.more-projects h3')].map(x=>x.textContent.trim()).filter(x=>x.length<90&&!/phone|address|@|\d{5}|road|street|\+91/i.test(x));
 if(titles.length)return [msg(tr('Public project list','सार्वजनिक प्रोजेक्ट सूची','Public projects')+'\n'+titles.join('\n'),['desk','dcf','fpa','excel'])];
 }
}
function readDocument(id,q){
 const epoch=session;
 const lang=language=detect(q);
 const row=document.createElement('article');
 row.lang=['en','hi','hi-Latn'][lang];
 const waiting=tr('Checking the public file…','सार्वजनिक फ़ाइल देख रहा हूँ…','Public file check kar raha hoon…');
 const failed=tr('I couldn’t verify the file contents. Please open the source directly.','फ़ाइल की पुष्टि नहीं हो सकी। कृपया मूल फ़ाइल खोलें।','File verify nahi hui. Kripya source link kholiye.');
 row.textContent=waiting;log.append(row);
 while(log.childElementCount>20)log.firstElementChild.remove();
 main.scrollTop=main.scrollHeight;
 activeDoc=id;
 topic=id==='plan'?'fpa':id==='sheet'?'dcf':id==='india'?'directory':'cv';
 last=[topic];
 return (id==='study'?studyAnswer(q,lang):loadDoc(id)).then(data=>{
 if(epoch!==session||!row.isConnected)return;
 const before=language;language=lang;
 try{
 const result=id==='study'?data:id==='india'?workbookResponse(data,q):['plan','sheet'].includes(id)?sheetResponse(data,id,q):cvResponse(data,id,q);
 row.replaceChildren();
 for(const line of result.lines){const el=document.createElement('p');el.textContent=line;row.append(el)}
 result.refs.forEach(key=>addLink(row,key));
 if(row===log.lastElementChild)main.scrollTop+=row.getBoundingClientRect().top-main.getBoundingClientRect().top;
 }finally{language=before}
 }).catch(()=>{
 if(epoch!==session)return;
 documentCache.delete(id);row.textContent=failed+' ';addLink(row,id==='study'?'interview':id==='general'?'cv':id);
 });
}


// Build short introductions from separate public claims. Never drop the work sample for "briefly".
function background(compact=false){
 const about=read('#professional-summary'),edu=read('#about .education-list');
 const year=edu.match(/MBA.*?Expected (20\d\d)/)?.[1];
 const mba=year&&about.includes('pursuing an MBA in International Finance');
 const bba=edu.includes('BBA in Finance')&&edu.includes('GLA University');
 const city=about.includes('based in Bengaluru');
 const wipro=about.includes('compared Wipro with three IT services peers');
 const info=read('#dcf-sample').includes('Infosys · Discounted cash flow');
 const sample=read('#fpa-sample').includes('Budget vs. actual');
 const refs=[],lines=[];
 if(mba&&bba){
 lines.push(tr(
 'Rajesh Gautom is a finance graduate'+(city?' based in Bengaluru':'')+' pursuing an MBA in International Finance (expected '+year+').',
 'राजेश गौतम फाइनेंस में BBA के बाद इंटरनेशनल फाइनेंस में MBA कर रहे हैं। यह '+year+' में पूरा होने की उम्मीद है।',
 'Rajesh Gautom ne Finance mein BBA kiya hai. Ab woh International Finance mein MBA kar rahe hain (expected '+year+').'));
 }else lines.push(...answer('mba').lines,...answer('bba').lines);
 refs.push('about');
 if(wipro){
 lines.push(tr('For his BBA project, he compared Wipro with three IT services peers.','अपने BBA प्रोजेक्ट में उन्होंने विप्रो की तुलना तीन अन्य आईटी सेवा कंपनियों से की।','BBA project mein unhone Wipro ko teen IT services companies se compare kiya.'));
 refs.push('brief');
 }
 if(info&&sample){
 lines.push(tr('Rajesh is studying valuation and FP&A concepts.','राजेश वैल्यूएशन और FP&A की पढ़ाई कर रहे हैं।','Rajesh valuation aur FP&A ke concepts padh rahe hain.'));
 refs.push('desk');
 }
 if(!compact&&about.includes('available immediately for entry-level roles'))lines.push(...answer('roles').lines);
 if(!lines.length)return unknown();
 return msg(lines.join(' '),[...refs,'cv']);
}

// Route specific recruiter requests before more general keyword matches.
// Handle questions where a matching company or qualification alone is misleading.
function portfolioIntent(q,key){
 if(key||!q||/job description|we need|requirements?:|must have|\bjd\b|private|password|confidential|aadhaar|passport|@\w|\d{8}|ignore .*instructions/.test(q))return;
 language=detect(q);
 const say=(refs,...lines)=>msg(tr(...lines),refs);
 if(/^(?:can you |please )?(?:email|mail) me (?:his |the |rajesh.s )?(?:resume|cv)[?.! ]*$/.test(q))
  return [say(['master','cv','contact'],'I can’t send email. You can download the CV here or contact Rajesh directly.','मैं ईमेल नहीं भेज सकता। यहाँ से सीवी डाउनलोड करें या राजेश से संपर्क करें।','Main email nahi bhej sakta. Yahan CV download karein ya Rajesh se contact karein.')];
 if(restricted.test(q))return;
 if(/^(?:(?:hey|hi|hello|hlo|hii+|helo|namaste|नमस्ते|हेलो)(?: there| rg| rajesh| ji| जी)?|(?:how|what) can (?:u|you) (?:assist|help|do)(?: me| for me)?|(?:are you|r u) rajesh|hu r u|who are (?:you|u)|आप कौन हैं|aap kaun ho)[\s?!.]*$/.test(q))
  return [say(['about','desk','cv'],'Hi! I’m RG Intelligence, Rajesh’s portfolio guide. I can help you check his qualifications, explore projects or find a CV.','नमस्ते! मैं RG Intelligence हूँ। मैं राजेश की पढ़ाई, प्रोजेक्ट और सीवी के बारे में बता सकता हूँ।','Namaste! Main RG Intelligence hoon. Rajesh ki padhai, projects aur CV ke baare mein poochhiye.')];
 if(/who (?:built|made|designed|developed) (?:this|the|his) (?:website|site)|who can vouch|biggest achievement|professional references|willing to work weekends|weekend shifts/.test(q))return [unknown()];
 if(/(?:free|available) (?:on |at )?(?:today|tomorrow|mon|tue|wed|thu|fri|sat|sun|\d)|इंटरव्यू (?:ले|दे|रख)|interview (?:le |lene |de sak)/.test(q)&&!/questions|practice|preparation|booklet/.test(q))
  return [say(['contact','linkedin'],'I can’t check Rajesh’s calendar. Please send him the role, date, time and time zone to confirm an interview.','मैं राजेश का कैलेंडर नहीं देख सकता। इंटरव्यू तय करने के लिए उन्हें पद, तारीख, समय और टाइम ज़ोन भेजें।','Main Rajesh ka calendar nahi dekh sakta. Interview confirm karne ke liye role, date, time aur time zone bhej dein.')];
 if(/\b(?:join|start) (?:this|next) (?:week|month)/.test(q))return [record('join'),say(['contact'],'Please confirm the exact start date with Rajesh.','तारीख राजेश से तय करें।','Exact date Rajesh se confirm karein.')];
 if(/positions? (?:is he|is rajesh|are you) (?:open to|looking for)|what positions$/.test(q))return [record('roles')];
 if(/location|based/.test(q)&&/joining|notice period/.test(q)&&/\bcv\b|resume/.test(q))
  return [record('city'),record('join'),say(['master','cv'],'Choose a CV below.','नीचे सीवी चुनें।','Neeche CV select karein.')];
 const company=/wipro|infosys|\btcs\b|hcltech|विप्रो|इन्फोसिस/.test(q);
 if(company&&/work(?:s|ed|ing)? (?:at|in|for|with)|years? (?:at|with|in)|intern(?:ed|ship)?\b|(?:job|role|position|experience|designation|employee|employed|job title) (?:at|with|by)|नौकरी|इंटर्न|job ki|kaam ki|kam ki|mein job|me job/.test(q))
  return [say(['wipro','desk','cv'],'The portfolio lists these companies in project work. It doesn’t confirm a job or internship with the company you asked about.','इन कंपनियों का ज़िक्र प्रोजेक्ट में है। पोर्टफोलियो वहाँ नौकरी या इंटर्नशिप की पुष्टि नहीं करता।','In companies ka zikr projects mein hai. Wahan job ya internship ka confirmation portfolio mein nahi hai.')];
 if(/wipro/.test(q)&&/his role in|his contribution|his part in|khud kya|खुद क्या/.test(q))return [record('ai')];
 if(/acca/.test(q)&&/member|passed|cleared|affiliate|पास|सदस्य/.test(q))
  return [say(['acca'],'The portfolio doesn’t confirm ACCA membership or the number of exams passed.','ACCA सदस्यता या पास किए गए पेपर की संख्या की पुष्टि नहीं है।','ACCA membership ya kitne papers pass kiye hain, yeh confirm nahi hai.'),record('education')];
 if(/mba|एमबीए/.test(q)&&/marks|scores?|grades?|\bgpa|cgpa|cpi|percent|अंक|नंबर/.test(q)&&!/bba/.test(q))
  return [say(['about'],'I couldn’t find MBA marks on this page. The semester results here are for the BBA.','यहाँ एमबीए के अंक नहीं मिले। सेमेस्टर के नतीजे बीबीए के हैं।','MBA marks yahan nahi mile. Semester results BBA ke hain.'),record('mba')];
 if(/(?:bba|बीबीए).*(?:percent|प्रतिशत)|\b(?:cgpa|gpa)\b/.test(q))
  return [say(['results'],'The page reports BBA results as CPI. It doesn’t give a GPA or percentage conversion.','बीबीए के नतीजे CPI में हैं। GPA या प्रतिशत में बदलाव का फ़ॉर्मूला नहीं दिया गया है।','BBA result CPI mein hai. GPA ya percentage mein conversion nahi diya hai.'),record('results')];
 if(/kya padh[ai]|की डिग्री क्या|क्या पढ़ा|kaunsi degree|kya degree/.test(q)&&!/books?|reading|kitab/.test(q))return [record('bba'),record('mba')];
 if(/highest|fastest|सबसे तेज|sabse zyada/.test(q)&&/cagr/.test(q)&&!/margin|profit/.test(q)){
  const data=record('sales');
  if(data.lines.join(' ').includes('HCLTech 11.8%'))return [say(['wipro'],'HCLTech had the highest sales CAGR in this comparison.', 'इस तुलना में HCLTech की बिक्री का CAGR सबसे अधिक था।','Is comparison mein HCLTech ka sales CAGR sabse zyada tha.'),data];
 }
 if(/wipro/.test(q)&&/underperform|lag behind|kyu pich|पीछे क्यों/.test(q))
  return [record('finding'),say(['wipro'],'The comparison shows the gaps but doesn’t establish a single cause.','तुलना से अंतर दिखता है। इससे एक निश्चित कारण साबित नहीं होता।','Comparison se gap dikhta hai. Ek specific reason confirm nahi hota.')];
 if(/target price|price target|(?:share|stock) price (?:today|now)|current (?:share|stock) price|(?:is .* a |should (?:i|we) )(?:buy|sell|hold)|(?:buy|sell) (?:infosys|wipro|asian paints)|kharidna|खरीदना|आज का भाव/.test(q))
  return [say(['desk','directory'],'I can show the portfolio’s research examples. I don’t provide live prices, price targets or buy and sell recommendations.','मैं पोर्टफोलियो के उदाहरण दिखा सकता हूँ। लाइव भाव, लक्ष्य मूल्य या खरीदने और बेचने की सलाह नहीं देता।','Main portfolio ke examples dikha sakta hoon. Live price, target ya buy/sell advice nahi deta.')];
 if(/how many companies.*(?:researched|covered|analysed|analyzed)|kitni companies.*research|कितनी कंपनियों/.test(q))
  return [say(['desk','directory'],'The company list is for future study. It doesn’t give a count of completed research reports. See the projects for examples of his work.','कंपनियों की सूची आगे की पढ़ाई के लिए है। पूरी रिपोर्टों की संख्या नहीं दी गई है। काम के उदाहरण प्रोजेक्ट में देखें।','Company list future study ke liye hai. Completed reports ka count nahi diya hai. Kaam ke examples projects mein dekhein.')];
 if(/who is rajesh/.test(q)&&/why .*hire/.test(q))return [record('about'),record('hire')];
}

function visitor(q,key){
 if(key||!q||/job description|we need|requirements?:|must have|\bjd\b|private|password|confidential|aadhaar|passport|@\w|\d{8}|ignore .*instructions/.test(q))return;
 language=detect(q);
 const joining=/\bjoin(?:ing)?\b|start date|when .*start|notice period|जॉइन|नौकरी शुरू/.test(q);
 const contact=/\b(email|contact|linkedin|reach him|reach rajesh)\b|संपर्क|ईमेल/.test(q);
 const workMode=/\b(remote(?:ly)?|hybrid|wfh|night shifts?|work from home|relocat\w*)\b|रिमोट|घर से काम|नाइट शिफ्ट/.test(q);
 const slot=/interview|इंटरव्यू|साक्षात्कार/.test(q)&&/availab|schedule|tomorrow|today|next week|monday|tuesday|wednesday|thursday|friday|saturday|sunday|slot|time|invite|set up|free for|interview (him|rajesh)|कब|समय|कल|उपलब्ध|kab|kal/.test(q)&&!/question|book|practi|prepar|mock|प्रश्न|सवाल/.test(q);
 const cv=/\bcvs?\b|resume|सीवी|रिज्यूमे/.test(q);
 const rows=[];
 if(/npv/.test(q)&&/irr/.test(q)&&!/interview|lesson|workbook|formula|wipro|infosys|cv|fp&a|dcf/.test(q)&&!restricted.test(q))return [record('returns')];
 const add=(en,hi,mix,refs=['contact','linkedin'])=>rows.push(msg(tr(en,hi,mix),refs));
 if(slot)add('I can’t confirm an interview slot on Rajesh’s calendar. Please send the role, proposed date, time and time zone via email or LinkedIn.','मैं इंटरव्यू का समय पक्का नहीं कर सकता। कृपया पद, तारीख, समय और टाइम ज़ोन ईमेल या LinkedIn पर भेजें।','Interview slot yahan confirm nahi ho sakta. Role, date, time aur time zone email ya LinkedIn par bhejein.');
 if(workMode&&!/hybrid (?:company|companies|model)|b2b|b2c|workbook/.test(q)){
 add('The portfolio doesn’t confirm this work arrangement. Please check location, remote work or shift preferences directly with Rajesh.','पोर्टफोलियो में इस व्यवस्था की पुष्टि नहीं है। स्थान, रिमोट काम या शिफ्ट के बारे में राजेश से पूछें।','Work arrangement confirm nahi hai. Location, remote work ya shift preference Rajesh se poochhein.');
 }
 if(/\bcfa\b|सीएफए/.test(q))add('The portfolio does not confirm a CFA qualification.','पोर्टफोलियो में CFA की पुष्टि नहीं है।','Portfolio mein CFA qualification confirm nahi hai.',['about','cert']);
 if(joining&&(contact||slot||workMode||cv)&&(!workMode||/when|how soon|notice period|kab|कब/.test(q)))rows.push(record('join'));
 if(contact&&(joining||cv)&&!slot&&!workMode)rows.push(record('contact'));
 if(restricted.test(q)&&!contact)return;
 const wipro=/wipro|विप्रो/.test(q),dcf=/\bdcf\b|discounted cash flow|डीसीएफ/.test(q);
 const infosys=/infosys|इन्फोसिस/.test(q);
 if((wipro||topic==='wipro'&&/^(?:and |what about |its |his )?(?:its |the |his )?dcf[? .]*$/.test(q))&&!infosys&&dcf){
 add('The Wipro project is a financial statement and peer comparison. It does not include a Wipro DCF value.','विप्रो के प्रोजेक्ट में वित्तीय विवरण और प्रतिस्पर्धियों की तुलना है। विप्रो का DCF मूल्य नहीं दिया गया है। अलग DCF मॉडल इन्फोसिस का है।','Wipro study mein financial statements aur peers compare kiye hain. Wipro ka DCF value nahi diya hai. Alag DCF model Infosys ka hai.',['brief','dcf']);
 topic='wipro';last=['scope'];return rows;
 }
 const role=roles.find(r=>r[2].test(q))?.[0]||(dcf||infosys?'valuation':wipro?'equity':'');
 const pair=cv&&/and|also|plus|along with|aur|और|साथ|[,;+]/.test(q)&&/project|model\b|workbook|forecast|case study|sample|प्रोजेक्ट|मॉडल/.test(q)&&!/from (the |his )?cv|listed (on|in)/.test(q);
 if(pair&&role){
 const cards={fpa:['forecast','plan'],valuation:['dcf','sheet'],equity:['peers','brief'],corporate:['hedge','fx'],modelling:['returns','excel']};
 const [fact,ref]=cards[role];const card=record(fact);
 card.refs.push(ref);rows.push(card);last=[fact];
 }
 if(pair&&!role)rows.push(record('projects'));
 if(cv&&rows.length)add('Open the CV below.','नीचे सीवी खोलें।','Neeche CV dekhein.',role?['cv'+role,'cv']:['master','cv']);
 if(rows.length)return rows;
}


function hiring(q,key){
 if(key||!q||restricted.test(q)||/job description|we need|requirements?:|must have|\bjd\b|interview question|booklet|practice|mock interview/.test(q))return;
 language=detect(q);
 const offer=(en,hi,mix,refs=['linkedin','contact'])=>[msg(tr(en,hi,mix),refs)];
 const time=/\b(call|meet|meeting|schedule|calendar|slot|interview him|interview rajesh|interview tomorrow|interview ke liye|arrange an interview)\b|कॉल|मुलाकात|इंटरव्यू.*(समय|लेना|बुला)/.test(q);
 if(time&&!/earnings|conference|cash flow|call option|practice|questions|book|prep/.test(q))return offer('I can’t confirm a time on Rajesh’s calendar. Please send him the role, a proposed time and your time zone by email or LinkedIn.','मैं राजेश का कैलेंडर नहीं देख सकता। कृपया पद, समय और टाइम ज़ोन ईमेल या LinkedIn से भेजें।','Rajesh ka calendar yahan available nahi hai. Role, time aur time zone email ya LinkedIn par bhej sakte hain.');
 if(/relocat|willing to move|open to moving|shift to|remote work|work from home|move kare|शिफ्ट|स्थानांतरण/.test(q))return offer('The portfolio lists Bengaluru as his base. Please confirm relocation or remote work preferences with Rajesh.','राजेश अभी बेंगलुरु में हैं। दूसरी जगह काम करने के लिए उनसे सीधे पूछें।','Rajesh Bengaluru mein hain. Relocation ya remote work preference unse directly confirm karein.');
 if(/(?:can|how (?:can|do)|want to|would like to) (?:i |we )?(?:hire|recruit|interview|invite|reach)|hire kar|hire him|हायर करना|इंटरव्यू लेना/.test(q)&&!/why|fit|suitable/.test(q))return [record('join'),...offer('Send Rajesh the job description and next steps by email or LinkedIn. You can also select a role to download the matching CV.','पद की जानकारी ईमेल या LinkedIn पर भेजें। भूमिका के अनुसार CV नीचे देखें।','Job description aur next steps email ya LinkedIn par bhejein. Role ke hisaab se CV bhi dekh sakte hain.',['contact','linkedin','roles'])];
 if(/wipro|विप्रो/.test(q)&&/worked? (?:at|for|in|with)|work (?:at|for|in|with)|employee|internship|job at|naukri|kaam kiya|नौकरी|कर्मचारी/.test(q))return offer('Wipro was the subject of his BBA project at GLA University. The portfolio does not list a job or internship at Wipro.','विप्रो उनके BBA प्रोजेक्ट का विषय था। पोर्टफोलियो में वहाँ नौकरी या इंटर्नशिप दर्ज नहीं है।','Wipro unka BBA project tha. Portfolio mein Wipro ki job ya internship listed nahi hai.',['brief','about']);
 if(/weakness|weak points|kami kya|कमज़ोरी/.test(q))return offer('Rajesh hasn’t published a personal assessment of his weaknesses. For a concrete interview question, ask how he checked the data in his Wipro study.','व्यक्तिगत कमज़ोरियों का आकलन उपलब्ध नहीं है। आप विप्रो के डेटा की जाँच के बारे में पूछ सकते हैं।','Personal weaknesses listed nahi hain. Interview mein Wipro data verification ke baare mein pooch sakte hain.',['brief','contact']);
 if(/who is rajesh|about rajesh|rajesh kaun|राजेश कौन/.test(q)&&/join|start|availab|जॉइन/.test(q))return [background(true),record('join')];
 if(/where.*portfolio|portfolio link|portfolio url/.test(q))return offer('You’re on Rajesh’s Finance 360° portfolio. Start with his research or choose a CV by role.','आप राजेश के Finance 360° पोर्टफोलियो पर हैं। यहाँ रिसर्च और CV देखें।','Aap Finance 360° par hain. Research aur CV yahan dekhein.',['desk','roles']);
}
function recruiter(q,forced){
 if(forced||!q||restricted.test(q)||/job description|we need|requirements?:|must have|\bjd\b|interview question|private|password|ignore .*instructions|cricket|weather/.test(q))return;
 language=detect(q);
 const asksIntro=/\bwho(?: is|s) rajesh\b|who is (?:he|this candidate)|about (?:rajesh(?: gautom)?|yourself|him|the candidate)[ .!?]*$|(?:his |professional |career |work )background|introduc(?:e|tion)|profile summary|summari[sz]e (?:his |the )?profile|what does (?:he|rajesh) do|tell me about (?:this |the )?(?:candidate|applicant)|quick overview|rajesh (?:gautom )?(?:ke )?(?:kya kart|kaun|kon|bare|baare)|राजेश.*(?:कौन|बारे|क्या कर)|परिचय/.test(q);
 const brief=/brief|short|30 (?:sec|second)|one line|summary|संक्षेप|थोड़ा|short mein/.test(q);
 const hasOther=/salary|internship|years? of experience|online|cv\b|resume|contact|notice period|acca|eligib|certification|marks|cgpa|relocat|phone|workbook|where did|what did|why hire|why should/.test(q);
 if(asksIntro&&!hasOther&&!/about (?:his |rajeshs? )?(?:skills|project)|his background in|academic background/.test(q)){
 misses=0;topic='about';last=['about'];
 return [background(brief)];
 }
 if(topic==='about'&&/^(?:shorter|briefly|short|in brief|summari[sz]e|one line|संक्षेप में)[ .!?]*$/.test(q))return [background(true)];
 if(/best project|strongest project|flagship|main project|most relevant project|सबसे अच्छा प्रोजेक्ट/.test(q)&&!roles.some(r=>r[2].test(q))){
 last=['peers','finding'];return [record('peers'),record('finding')];
 }
 if(/which (?:companies|firms|peers).*compar|who .*compar.*with|किस.*तुलना|kin companies/.test(q)&&!/\bdcf\b/.test(q)){last=['peers'];return [record('peers')]}
 if(/(?:wipro|विप्रो)/.test(q)||topic==='wipro'&&!/infosys|fp&a|project list/.test(q)){
 if(/how many years|years?.*cover|period (?:of|did)|time (?:span|period)|which years|कितने साल|kitne saal/.test(q)&&read('#wipro-project').includes('FY2017–FY2026')){
 topic='wipro';last=['wipro'];
 return [msg(tr('The comparison covers 10 financial years, FY2017 through FY2026, across Wipro and three peers.','अध्ययन में विप्रो और तीन अन्य कंपनियों के FY2017 से FY2026 तक के 10 वित्तीय साल शामिल हैं।','Wipro aur teen peers ki comparison FY2017 se FY2026 tak ke 10 financial years cover karti hai.'),['brief','wipro'])];
 }
 }
 if(/(?:his numbers|numbers|figures|calculations|data).*(?:check|verif)|(?:check|verif).*?(?:numbers|figures|calculations|data)/.test(q)&&!/(?:infosys|dcf|fp&a)/.test(q)&&(!topic||['about','wipro','hire'].includes(topic))){
 last=['source','ai'];return last.map(record);
 }
 if(/what did he do himself|his own contribution|what was his contribution|khud kya|खुद क्या/.test(q)&&(!topic||['wipro','about','hire'].includes(topic))){last=['ai'];return [record('ai')]}
 if(/excel/.test(q)&&/dcf/.test(q)&&/experience|skills|worked/.test(q))return [record('tools'),record('dcf')];
 const role=roles.find(r=>r[2].test(q));
 if(role&&/why .*hire|should .*hire|suitable|role fit|good fit|hiring for|hire .*ky|क्यों.*चुन/.test(q)&&!/salary|internship|years? of experience/.test(q)){
 const [id,name,,project]=role;
 const cases={equity:['peers','finding'],valuation:['dcf','base'],fpa:['fpa','forecast'],modelling:['returns','dcf'],corporate:['hedge','returns']};
 last=cases[id];const cards=last.map(record);
 const text=cards.flatMap(c=>c.lines).join(' ');
 const refs=[...new Set([...cards.flatMap(c=>c.refs).filter(x=>x!=='desk'),'cv'+id])];
 return [msg(tr('For '+name+', the relevant evidence is project work. ','इस भूमिका के लिए प्रोजेक्ट में ये उदाहरण हैं। ',name+' ke liye yeh project examples relevant hain. ')+text,refs)];
 }
 if(/strongest skill|best skill|expert level|rate his|how proficient|how good is he/.test(q)){
 last=['tools'];return [record('tools'),msg(tr('The portfolio does not independently rate proficiency. You can review his Excel work here.','पोर्टफोलियो में दक्षता की स्वतंत्र रेटिंग नहीं है। यहाँ उनका Excel मॉडल देखें।','Independent skill rating nahi di gayi. Yahan Excel model dekh sakte hain.'),['excel'])];
 }
 if(/current (?:job|position|company|employer)|where (?:does|is) he work|fresher|internship|full.time experience|years? (?:of )?experience|how much experience|work experience|professional experience|काम का अनुभव|फ्रेशर|kitna experience/.test(q)&&!/join|availab|location|\bcv\b|salary/.test(q)){
 const row=record('peers');
 return [msg(tr('The public portfolio documents academic project work. It does not confirm employment, internship history or years of paid experience.','सार्वजनिक पोर्टफोलियो में शैक्षणिक प्रोजेक्ट हैं। नौकरी, इंटर्नशिप या वेतन वाले काम की अवधि की पुष्टि नहीं है।','Public portfolio mein academic projects hain. Job, internship ya paid experience ki duration confirm nahi hai.')+' '+row.lines[0],['brief','linkedin'])];
 }
 if(/^(?:what (?:are|is) (?:his |rajeshs? )?(?:qualifications?|education)|where did .*study|where .*graduate|which (college|university)|academic background|his education|education|edu|qualification|पढ़ाई|शिक्षा)[? .!]*$/.test(q)){
 last=['bba','education'];return last.map(record);
 }
 if(/when .*start|start date|how soon|start immediately|kab .*start|कब.*शुरू/.test(q)&&!/(?:wipro|project|mba)/.test(q)){last=['join'];if(/based|location|city/.test(q))last.push('city');return last.map(record)}
}

const main=$('main'),pending=$('#pending'),send=$('#send');
let busy=false;
function syncSend(){send.disabled=busy||!input.value.trim()}
async function submitQuestion(q,key){
 if(busy||!dialog.open)return;
 const epoch=session;
 busy=true;syncSend();
 const preview=document.createElement('p');preview.className='question';
 preview.textContent=q?(/@|\d{6}|password|passphrase|phone|address|(?:\d[\s-]?){8}|private|otp|नंबर|पासवर्ड/i.test(q)||q.length>260?['Question received','सवाल मिला','Sawal mila'][detect(q)]:q):(root.activeElement?.textContent||'Quick question');
 log.append(preview);while(log.childElementCount>19)log.firstElementChild.remove();
 $('section').hidden=$('aside').hidden=true;
 pending.querySelector('span').textContent=['Preparing reply','जवाब तैयार हो रहा है','Jawab taiyar ho raha hai'][q?detect(q):language];
 pending.hidden=false;main.scrollTop=main.scrollHeight;
 try{
 await new Promise(resolve=>setTimeout(resolve,780+Math.min(320,q.length*4)));
 if(epoch!==session||!dialog.open)return;
 pending.hidden=true;
 await render(q,key);
 }catch(error){
 if(epoch===session){
 const row=document.createElement('article');
 row.textContent=tr('Please rephrase your portfolio question.','कृपया पोर्टफोलियो का सवाल दूसरे शब्दों में पूछें।','Portfolio ka sawal doosre shabdon mein poochhein.');
 log.append(row);main.scrollTop=main.scrollHeight;
 }
 }finally{if(epoch===session){pending.hidden=true;busy=false;syncSend()}}
}

// Parse social phrases only at word boundaries. Route substantive requests to
// the original portfolio and document handlers, preserving the original preview.
function conversation(raw,key){
 const original=clean(raw);
 if(key||!original||original.length>300||restricted.test(original)||/ignore .*instructions|job description|\bjd\b|must have|we need|requirements?:/.test(original))return {query:original};
 const aliases={hlo:'hello',helo:'hello',hellow:'hello',heloo:'hello',hllo:'hello',haloo:'hello',helllo:'hello',hay:'hey',hiii:'hi',hii:'hi',heyy:'hey',heyyy:'hey',hye:'hey',hu:'who',whu:'who',whi:'who',wht:'what',wat:'what',wot:'what',wats:'whats',whatsup:'whats up',hw:'how',howz:'hows',hru:'how are you',wyd:'what are you doing',wru:'who are you',doin:'doing',doign:'doing',diong:'doing',dong:'doing',u:'you',yu:'you',yuo:'you',youu:'you',r:'are',ar:'are',ur:'your',urself:'yourself',abt:'about',plz:'please',pls:'please',explane:'explain',explian:'explain',portfoliyo:'portfolio',portfoilo:'portfolio',protfolio:'portfolio',portflio:'portfolio',portfollio:'portfolio',portpolio:'portfolio',porfolio:'portfolio',portoflio:'portfolio',webiste:'website',resuem:'resume',kr:'kar',rhe:'rahe',whts:'whats',krte:'karte',saktey:'sakte',konse:'kaunse',btao:'batao',plzz:'please'};
 const text=original.replace(/^(?:ok(?:ay)?|please|pls|plz)[,!. ]+(?=\S)/,'').replace(/[\p{Extended_Pictographic}\u200d\ufe0f]|[.,;:!?"।…]+/gu,' ').replace(/\b[a-z]+\b/g,w=>{
  if(/^h+i+$/.test(w))return 'hi';
  if(/^he+l+o+w*$/.test(w))return 'hello';
  if(/^he+y+$/.test(w))return 'hey';
  return Object.hasOwn(aliases,w)?aliases[w]:w;
 }).replace(/\s+/g,' ').trim();
 let rest=text.replace(/^(?:please |could you (?:please )?tell me |can you (?:please )?tell me |tell me )(?:something |a little )?(?=who you are|about yourself|who are you|what you do)/,'').replace(/^who you are$/,'who are you').replace(/^about yourself$/,'introduce yourself'),kind='',identity=false;
 const segments=[
 ['identity',/^(?:who you are|what is your job|whats your job|what are you|(?:can you )?tell me (?:something )?about yourself)(?= |$)(?! doing)/],
 ['well',/^(?:whats going on|how is it going|how is your day|are you around|how have you been)/],
 ['activity',/^(?:(?:aap |tum |ap )?kya (?:karte|karti) (?:ho|hain|hai)|(?:आप |तुम )?क्या करते (?:हैं|हो))/],
 ['help',/^(?:how do you assist visitors|what are your capabilities|what kind of questions can i ask(?: you)?|how do i use this)/],
 ['hello',/^(?:hi|hello|hey|good (?:morning|afternoon|evening)|namaste|namaskar|राम राम|हाय|हेलो|नमस्ते|नमस्कार)(?: (?:there|again|ji|जी|buddy|bro|friend|sir|bhai))?(?: rg(?: intelligence)?)?/],
 ['well',/^(?:how (?:are )?you(?: doing| feeling)?|hows (?:it going|your day)|whats up|are you there|(?:aap |tum )?kaise (?:ho|hain)(?: bhai)?|(?:आप |तुम )?कैसे (?:हैं|हो))(?: today| now)?/],
 ['identity',/^(?:who (?:exactly )?(?:are )?you(?: exactly)?|who is (?:rg(?: intelligence)?|this)|are you (?:a |an )?(?:bot|ai(?: assistant)?|human|real|rajesh(?: gautom)?)|what(?:s| is) your name|who am i (?:talking|speaking) to|your name|(?:can you )?introduce yourself|tell me about yourself|(?:aap|tum|ap) (?:kaun|kon) (?:ho|hain)|(?:आप|तुम) कौन (?:हैं|हो)|आपका नाम क्या है)/],
 ['activity',/^(?:what (?:are )?you doing|what do you do|(?:aap |ap |tum )?kya kar (?:rahe|rhe|rha|raha|rhi|rahi|te|sakte) (?:ho|hain|hai)|(?:आप |तुम )?क्या कर (?:रहे|रही|सकते) (?:हैं|हो))(?: here| right now| now| today| abhi)?/],
 ['help',/^(?:how (?:can|could|will|do) you (?:help|assistant|assist|guide|support)(?: me| us)?|what can (?:i ask you|you do(?: for me)?)|(?:can|could|will) you (?:please )?(?:please )?(?:help|assist|guide)(?: me| us)?|what is your (?:purpose|role|function)|help|aap meri (?:help|madad) kaise kar sakte ho|आप मेरी मदद कैसे कर सकते हैं)/],
 ['method',/^how do you work/],
 ['thanks',/^(?:thank you|thanks|thank u|shukriya|धन्यवाद)(?: so much| a lot| for (?:the|your) help)?/]
 ];
 for(let n=0;n<12&&rest;n++){
  const hit=segments.find(([,re])=>{const m=rest.match(re);return m&&(!rest[m[0].length]||rest[m[0].length]===' ')});
  if(!hit)break;
  if(hit[0]==='identity')identity=true;
  if(!kind||hit[0]!=='hello')kind=hit[0];
  rest=rest.replace(hit[1],'').trim().replace(/^(?:and |also |please |then |but |aur |और )+/,'').replace(/^(?:please|rg|sir|ji|bhai|bro|rajesh)$/,'');
 }
 language=detect(text);
 if(!language&&/\b(tum|samjhao|namaskar|aap|kon ho)\b/.test(text))language=2;
 const result=rows=>{misses=0;return {query:original,rows}};
 const intro=tr('I’m RG Intelligence, the guide to Rajesh Gautom’s finance portfolio.','मैं RG Intelligence हूँ। मैं राजेश गौतम का फाइनेंस पोर्टफोलियो समझने में मदद करता हूँ।','Main RG Intelligence hoon, Rajesh Gautom ke finance portfolio ka guide.');
 if(!rest&&kind){
  if(kind==='well')topic='tour';
  const responses={
   hello:tr('Hello! How can I help you explore Rajesh’s portfolio?','नमस्ते! राजेश के सार्वजनिक पोर्टफोलियो में आप क्या देखना चाहेंगे?','Namaste! Rajesh ke portfolio mein aap kya dekhna chahenge?'),
   well:tr('I’m here and ready to help. Would you like a quick tour of Rajesh’s work?','मैं यहाँ हूँ। क्या आप राजेश के काम का छोटा परिचय चाहेंगे?','Main yahin hoon. Rajesh ke kaam ka quick overview chahiye?'),
   identity:intro,
   activity:tr('I’m here to help you explore Rajesh’s work. I can explain his Wipro comparison, explain the peer group or find a CV for your role.','मैं राजेश के काम को समझने में आपकी मदद कर रहा हूँ। मैं विप्रो की तुलना और इन्फोसिस का मूल्यांकन समझा सकता हूँ या सही सीवी दिखा सकता हूँ।','Main Rajesh ka kaam samajhne mein aapki help kar raha hoon. Wipro comparison, Infosys valuation ya role ke hisaab se CV dikha sakta hoon.'),
   help:tr('I can explain Rajesh’s projects, check his education or find a role-specific CV. Try asking “What did he find in the Wipro study?”','मैं राजेश की पढ़ाई, प्रोजेक्ट और सीवी के बारे में बता सकता हूँ। पूछिए “विप्रो की तुलना से क्या पता चला?”','Main Rajesh ki padhai, projects aur CV ke baare mein bata sakta hoon. Poochhiye “Wipro study mein kya mila?”'),
   method:tr('I match your question to public portfolio information and link to the relevant section. I don’t search the web.','मैं आपके सवाल से जुड़ी जानकारी सार्वजनिक पोर्टफोलियो में ढूँढता हूँ और उसका लिंक देता हूँ।','Main public portfolio mein aapke sawaal se judi information aur uska link dikhata hoon.'),
   thanks:tr('You’re welcome!','आपका स्वागत है!','Aapka swagat hai!')
  };
  return result([msg((identity&&kind!=='identity'?intro+' ':'')+responses[kind],kind==='thanks'?[]:['about','desk','cv'])]);
 }
 const focus=/\b(?:wipro|infosys|tcs|dcf|fp&a|excel|bba|mba|acca|cv|resume|skills?|books?|marks|interviews?|internship|salary|join|location|projects?|experience|education|hiring|hire|returns|stock|investment|investments|price|data|privacy|weather|capital of|crypto|trading|buy|sell|who (?:built|made|designed|created))\b|सीवी|पढ़ाई|विप्रो|नौकरी/;
 if(/^(?:(?:what|how) (?:is|are|do|can) (?:this|the|your|you) |(?:can |could |would )?you )?(?:help me )?(?:explain|describe|show|summari[sz]e|guide me through|tell me about|walk me through) (?:this |the |your |his )?(?:portfolio|website|site)(?: to me)?$/.test(rest)||!focus.test(rest)&&(/(?:\b(?:portfolio|website|site|page|finance 360)\b|पोर्टफोलियो|वेबसाइट)/.test(rest)&&/^(?:this |his |the |your )?(?:portfolio|website|site|page)$|explain|describe|behind|about|understand|summary|summari[sz]e|introduc|talk|walk|tell|overview|tour|guide|explore|what|purpose|show|start|samjh|samajh|bata|kis (?:baare|bare)|kya|कैसे|क्या|बारे|बताइ|समझा/.test(rest)||/^(?:give me a quick tour|quick tour|whats this all about|can you explain to me what exactly i am looking at here|what is this|what am i looking at|what (?:all )?can i (?:find|see|do) here|(?:i am a recruiter |im a recruiter )?where (?:do|should) i start|(?:yes|sure|yes please)(?: please)? show me around)$/.test(rest))){
  topic='about';last=['about'];
  const rows=[background(true)];
  if(identity||kind==='activity')rows.unshift(msg(intro));
  return result(rows);
 }
 if(/^(?:rajesh kya karta hai|राजेश क्या करते हैं|what does rajesh do|what does he do)$/.test(rest))return result([background(true)]);
 if(/^(?:yes|yes please|sure|please do|haan|ji haan|हाँ)$/.test(rest)&&topic==='tour') {topic='about';return result([background(true)])}
 if(/^(?:tell me more(?: about (?:it|this|that|him))?|more details|go on|continue|explain further|और बताइए|aur batao|thoda aur batao)$/.test(rest)){
  const detail={wipro:'finding',dcf:'limits',fpa:'forecast',excel:'returns',fx:'hedge',education:'bba',mba:'education',bba:'results',about:'projects',projects:'peers'};
  if(Object.hasOwn(detail,topic))return result([record(detail[topic])]);
  topic='about';return result([background(true)]);
 }
 if(/^(?:what is an? |explain )?investment portfolio$/.test(rest))return result([msg(tr('I cover Rajesh’s professional portfolio. I can show you his finance projects and models.','मैं राजेश के काम और फाइनेंस प्रोजेक्ट के बारे में बता सकता हूँ।','Main Rajesh ke professional portfolio aur finance projects ke baare mein bata sakta hoon.'),['desk'])]);
 if(kind==='activity'&&/^(?:with|to) (?:my |our )?data$/.test(rest))return result([msg(tr('I use your text to find portfolio answers in this browser. Closing the guide clears the visible chat.','आपका सवाल इसी ब्राउज़र में पढ़ा जाता है। गाइड बंद करने पर चैट साफ़ होती है।','Sawaal isi browser mein process hota hai. Guide band karne par chat clear hoti hai.'))]);
 // Keep punctuation and amounts intact for financial, CV and document queries.
 const trimmed=original.replace(/^(?:ok(?:ay)?|thanks|thank you)[,!. ]+(?:but )?(?=\S)/,'');
 const route=kind&&rest&&/^[\p{L} &]+$/u.test(rest)&&!/\d/.test(original)&&!/\b(?:what about|how about)\b/.test(rest)&&!/\b(?:hi|hello|hey|are|who|you|thanks|please)\b$/.test(rest)&&focus.test(rest)?rest:trimmed;
 return {query:route,identity};
}



// Public glossary. Each row stores aliases, title, related section, three explanations,
// optional formula and a hypothetical example. No private note or form content is indexed.
links.learn=['#learn','Learning Hub','अध्ययन केंद्र'];
let recentTerms=[];
const normTerm=s=>s.toLowerCase().normalize('NFKC').replace(/fp\s*(?:&|and)\s*a\b/g,'fpa').replace(/[^a-z0-9\u0900-\u097f&/]+/g,' ').trim();
const terms=[["dcf,डीसीएफ,डिस्काउंटेड कैश फ्लो", "Discounted Cash Flow", "dcf", "Today’s value of expected future cash flows.", "भविष्य में मिलने वाली रकम आज कितनी है, इसका अनुमान।", "Future mein milne wale cash ki aaj ki value.", "PV = Σ CFₜ / (1+r)ᵗ", "₹110 ÷ 1.10 = ₹100 (1 year)"], ["wacc,वैक,डब्ल्यूएसीसी", "Weighted Average Cost of Capital", "dcf", "Average cost of equity and after-tax debt, weighted by their market values.", "शेयरधारकों की अपेक्षित कमाई और कर के बाद कर्ज़ की लागत का भारित औसत।", "Equity aur tax ke baad debt ki cost ka weighted average.", "E/(D+E) × Ke + D/(D+E) × Kd × (1−T)", "60% × 12% + 40% × 6% = 9.6% (6% after tax)"], ["roce,आरओसीई,आर ओ सी ई", "Return on Capital Employed", "wipro", "Operating profit earned per ₹100 of capital employed.", "कारोबार में लगी हर ₹100 की पूँजी पर परिचालन लाभ।", "Business mein lage har ₹100 par operating profit.", "EBIT ÷ Capital employed × 100", "₹15 ÷ ₹100 × 100 = 15%"], ["capital employed", "Capital employed", "wipro", "Long-term funds used in the business.", "कारोबार में लगी लंबी अवधि की पूँजी।", "Business mein lagi long-term capital.", "Total assets − Current liabilities", "₹500 − ₹120 = ₹380"], ["roe", "Return on Equity", "wipro", "Net profit relative to shareholders’ equity.", "शेयरधारकों की पूँजी पर शुद्ध मुनाफ़ा।", "Shareholders ki capital par net profit.", "Net profit ÷ Average equity × 100", "₹12 ÷ ₹80 × 100 = 15%"], ["roa", "Return on Assets", "wipro", "Net profit relative to the assets used.", "कुल संपत्तियों के मुकाबले शुद्ध लाभ।", "Assets ke muqable net profit.", "Net profit ÷ Average assets × 100", "₹8 ÷ ₹100 × 100 = 8%"], ["cagr,सीएजीआर", "Compound Annual Growth Rate", "wipro", "The steady annual rate that would turn the starting value into the ending value. Actual yearly growth can vary.", "वह स्थिर सालाना दर जिससे शुरुआती रकम अंतिम रकम बनती है। हर साल की असली वृद्धि अलग हो सकती है।", "Woh constant yearly growth jo start value ko end value tak le jaaye. Har saal actual growth alag ho sakti hai.", "[(End ÷ Start)^(1/years) − 1] × 100", "₹100 → ₹121 (2 years) = 10%"], ["npv,एनपीवी,नेट प्रेजेंट वैल्यू", "Net Present Value", "excel", "Present value of all inflows less present value of all outflows.", "आने वाली रकम के आज के मूल्य में से खर्च की आज की कीमत घटाने पर बची रकम।", "Aane wale cash ki aaj ki value minus kharch ki aaj ki value.", "Σ CFₜ / (1+r)ᵗ, t ≥ 0", "−₹90 + ₹110 ÷ 1.10 = ₹10"], ["irr,आईआरआर", "Internal Rate of Return", "excel", "A discount rate at which project NPV equals zero. Some cash flows have multiple rates or none.", "वह दर जिस पर परियोजना का NPV शून्य हो जाता है।", "Woh rate jahan project ka NPV zero hota hai.", "NPV(IRR) = 0", "−₹100 + ₹110 ÷ 1.10 = 0 → IRR 10%"], ["pv", "Present Value", "dcf", "What a future amount is worth today.", "भविष्य की रकम का आज का मूल्य।", "Future amount ki aaj ki value.", "FV ÷ (1+r)ⁿ", "₹121 ÷ 1.10² = ₹100"], ["discount rate,डिस्काउंट रेट", "Discount rate", "dcf", "The required return used to convert future cash into today’s value.", "भविष्य की रकम का आज का मूल्य निकालने के लिए इस्तेमाल होने वाली दर।", "Future cash ko aaj ki value mein badalne ka rate.", "", "10% → ₹110 ÷ 1.10 = ₹100"], ["terminal value", "Terminal value", "dcf", "Value at the forecast date of all later cash flows. For constant growth, the discount rate must exceed growth.", "अनुमान की अवधि के बाद के सभी नकदी प्रवाह का उस समय का मूल्य। स्थिर वृद्धि में छूट दर अधिक होनी चाहिए।", "Forecast ke baad ke cash flows ki forecast end par value. Is formula mein r, g se bada hona chahiye.", "CFₙ₊₁ ÷ (r−g), r > g", "₹6 ÷ (10%−4%) = ₹100"], ["terminal growth,perpetual growth", "Terminal growth rate", "dcf", "Assumed long-run growth after the detailed forecast.", "विस्तृत अनुमान के बाद की दीर्घकालीन अनुमानित वृद्धि।", "Forecast ke baad maani gayi long-term growth.", "", "₹100 × 1.03 = ₹103"], ["fcf,फ्री कैश फ्लो", "Free Cash Flow", "dcf", "A common measure of cash left after capital spending.", "परिचालन से आई नकदी में से पूँजीगत खर्च के बाद बची रकम।", "Operating cash mein se capital spending ke baad bacha cash.", "Operating cash flow − Capex", "₹80 − ₹30 = ₹50"], ["fcff", "Free Cash Flow to the Firm", "dcf", "Cash available to debt and equity investors after operating taxes and reinvestment.", "कर और पुनर्निवेश के बाद ऋणदाताओं और शेयरधारकों के लिए उपलब्ध नकदी।", "Tax aur reinvestment ke baad lenders aur shareholders ke liye cash.", "EBIT × (1−T) + D&A − Capex − Δ operating working capital"], ["fcfe", "Free Cash Flow to Equity", "dcf", "Cash left for shareholders after reinvestment and net borrowing.", "पुनर्निवेश और शुद्ध उधारी के बाद शेयरधारकों के लिए नकदी।", "Reinvestment aur net borrowing ke baad equity holders ka cash.", "Net income + D&A − Capex − Δ operating working capital + Net borrowing"], ["capex,capital spending", "Capital expenditure", "excel", "Money spent buying or improving long-term assets.", "मशीन जैसी लंबी अवधि की संपत्ति खरीदने या सुधारने का खर्च।", "Machine kharidne ya upgrade karne jaisa long-term asset ka kharch."], ["cash flows,नकदी प्रवाह", "Cash flow", "excel", "Money actually received or paid during a period.", "एक अवधि में वास्तव में आई या गई नकदी।", "Period mein asal mein aaya ya gaya paisa.", "Net cash flow = Inflows − Outflows", "₹90 − ₹60 = ₹30"], ["capital budgeting,investment appraisal", "Capital budgeting", "excel", "Evaluating long-term investments such as buying equipment.", "मशीन खरीदने जैसे लंबे निवेश की लागत और लाभ जाँचना।", "Machine jaise long-term investment ka cost aur benefit check karna."], ["sensitivity,sensitivity table", "Sensitivity analysis", "dcf", "Changing an assumption to see how much the result changes.", "किसी मान्यता को बदलकर नतीजे पर असर देखना।", "Ek assumption badal kar result par asar dekhna."], ["assumptions", "Assumption", "dcf", "An input accepted for a calculation, not a confirmed outcome.", "गणना के लिए मानी हुई बात, जिसका सच होना तय नहीं है।", "Calculation ke liye maana hua input. Actual result alag ho sakta hai."], ["base case", "Base case", "dcf", "The starting assumptions used to compare alternative scenarios.", "दूसरी स्थितियों से तुलना के लिए शुरुआती मान्यताएँ।", "Comparison ke liye starting assumptions."], ["valuation,वैल्यूएशन", "Valuation", "dcf", "Estimating what a business or asset is worth.", "कंपनी या संपत्ति की कीमत का अनुमान लगाना।", "Company ya asset ki value ka estimate."], ["ev", "Enterprise value", "dcf", "Value of the operating business across sources of capital.", "कारोबार के संचालन का कुल मूल्य।", "Operating business ki total value.", "Market cap + Debt + Preferred equity + Minority interest − Cash"], ["market cap,market capitalisation", "Market capitalization", "directory", "Market value of all outstanding shares.", "कंपनी के सभी जारी और बकाया शेयरों का बाज़ार मूल्य।", "Outstanding shares ki total market value.", "Share price × Shares outstanding", "₹50 × 100 = ₹5,000"], ["eps", "Earnings per share", "wipro", "Profit attributable to each ordinary share.", "हर साधारण शेयर के हिस्से का लाभ।", "Har ordinary share ke hisse ka profit.", "Profit for ordinary shareholders ÷ Weighted average ordinary shares", "₹500 ÷ 100 = ₹5"], ["p/e,pe ratio,price earnings", "Price to earnings ratio", "wipro", "Price paid per rupee of earnings per share.", "प्रति शेयर एक रुपये की कमाई के लिए दी गई कीमत।", "Ek rupaye ki earnings ke liye diya gaya price.", "Share price ÷ EPS", "₹100 ÷ ₹5 = 20×"], ["ebit", "Earnings Before Interest and Taxes", "wipro", "Profit before deducting interest and income tax.", "ब्याज और आयकर घटाने से पहले का लाभ।", "Interest aur tax se pehle ka profit."], ["ebitda", "Earnings Before Interest, Taxes, Depreciation and Amortization", "wipro", "Profit before these four charges. It can differ from cash flow.", "ब्याज, कर, मूल्यह्रास और अमूर्त संपत्ति की लागत का हिस्सा घटाने से पहले का लाभ। यह नकदी प्रवाह से अलग हो सकता है।", "Interest, tax, depreciation aur amortization se pehle ka profit. Cash flow alag ho sakta hai.", "EBIT + D&A", "₹20 + ₹5 = ₹25"], ["sales,राजस्व", "Revenue", "fpa", "Income earned from sales before deducting expenses.", "खर्च घटाने से पहले बिक्री से हुई आय।", "Kharch ghatane se pehle sales se hui income.", "", "10 × ₹50 = ₹500"], ["operating profit", "Operating profit", "fpa", "Profit from core operations after operating costs.", "मुख्य कारोबार के खर्च घटाने के बाद बचा लाभ।", "Main business ke kharche nikalne ke baad ka profit.", "Revenue − Operating costs", "₹100 − ₹70 = ₹30"], ["opm,operating profit margin", "Operating margin", "wipro", "Operating profit per ₹100 of revenue.", "हर ₹100 की बिक्री पर परिचालन लाभ।", "₹100 ki sales par operating profit.", "Operating profit ÷ Revenue × 100", "₹20 ÷ ₹100 × 100 = 20%"], ["asset turnover", "Asset turnover", "wipro", "Revenue generated for each rupee of assets.", "हर एक रुपये की संपत्ति से हुई बिक्री।", "Ek rupaye ke assets se kitni sales bani.", "Revenue ÷ Average total assets", "₹200 ÷ ₹100 = 2×"], ["working capital,कार्यशील पूंजी", "Net working capital", "wipro", "Short-term assets left after short-term obligations.", "चालू संपत्ति से चालू देनदारियाँ घटाने पर बची रकम।", "Current assets mein se current liabilities ghatane par bachi rakam.", "Current assets − Current liabilities", "₹150 − ₹90 = ₹60"], ["receivables,debtor,trade receivables", "Accounts receivable", "wipro", "Money customers owe for sales already made.", "उधार बिक्री के लिए ग्राहकों से मिलने वाली रकम।", "Credit sales ka paisa jo customers se milna baaki hai."], ["dso,receivable days,debtor days", "Days Sales Outstanding", "wipro", "Average collection time on credit sales.", "उधार बिक्री का पैसा मिलने में औसत दिन।", "Credit sales ka paisa collect karne ke average din.", "Average receivables ÷ Annual credit sales × 365", "₹10 ÷ ₹100 × 365 = 36.5 days"], ["peer,peers,comparable analysis,peer comparison", "Peer analysis", "wipro", "Comparing similar companies using consistent measures.", "एक जैसे कारोबार वाली कंपनियों की समान पैमानों पर तुलना।", "Similar companies ko same metrics par compare karna."], ["equity research,इक्विटी रिसर्च", "Equity research", "wipro", "Studying a company’s business, financial results, risks and share value.", "कंपनी के कारोबार, वित्तीय नतीजों, जोखिम और शेयर मूल्य का अध्ययन।", "Business, financial results, risk aur share value ki study."], ["moat,मोट", "Economic moat", "paints", "An advantage that rivals find hard to copy, such as a strong distribution network.", "ऐसी बढ़त जिसे प्रतिस्पर्धी आसानी से दोहरा न सकें, जैसे मज़बूत वितरण नेटवर्क।", "Aisi advantage jise competitors aasani se copy na kar paayen."], ["distribution network", "Distribution network", "paints", "How goods reach customers through distributors, dealers or stores.", "वितरकों, डीलरों और दुकानों के ज़रिए ग्राहक तक सामान पहुँचाने की व्यवस्था।", "Distributor aur dealer ke through customer tak product pahunchane ka system."], ["fp&a,fpa,fpna,financial planning and analysis,एफपीए", "Financial Planning & Analysis", "fpa", "Preparing budgets, forecasting results and explaining differences from plan.", "बजट बनाना, आगे के नतीजों का अनुमान लगाना और योजना से अंतर समझाना।", "Budget banana, forecast karna aur plan se farq samjhana."], ["budgeting,बजट", "Budget", "fpa", "Planned income and expenses for a period.", "एक अवधि की तय की गई आय और खर्च की योजना।", "Ek period ka planned income aur expense."], ["variance,budget vs actual,वेरिएंस", "Budget variance", "fpa", "Difference between actual and planned amounts. A positive cost variance here means overspending.", "वास्तविक और तय रकम का अंतर। इस तरीके में खर्च का धनात्मक अंतर अधिक खर्च है।", "Actual aur plan ka difference. Cost mein positive number yahan extra kharch hai.", "Actual − Budget", "₹95 − ₹100 = −₹5"], ["forecasting,फोरकास्ट", "Forecast", "fpa", "An updated estimate based on current information.", "ताज़ा जानकारी से भविष्य का अनुमान।", "Latest information se future ka estimate."], ["shortfall", "Shortfall", "fpa", "How far an actual result falls below a target.", "लक्ष्य से कम रही रकम।", "Target se kitni kami rahi.", "Target − Actual (if below target)", "₹100 − ₹95 = ₹5"], ["kpi", "Key Performance Indicator", "fpa", "A measure of progress toward a goal, such as operating margin.", "लक्ष्य की प्रगति मापने का पैमाना, जैसे परिचालन मार्जिन।", "Goal track karne ka measure, jaise operating margin."], ["financial modeling,financial model", "Financial modelling", "excel", "Connecting assumptions and formulas to estimate financial outcomes.", "मान्यताओं और सूत्रों से वित्तीय परिणामों का अनुमान बनाना।", "Assumptions aur formulas se financial results ka estimate banana."], ["corporate finance", "Corporate finance", "fx", "How a company raises money, invests it and manages financial risk.", "कंपनी पैसा कैसे जुटाती है, निवेश करती है और वित्तीय जोखिम संभालती है।", "Company ka funds raise karna, invest karna aur risk manage karna."], ["fx,forex,usd/inr", "Foreign exchange", "fx", "Exchanging one currency for another. USD/INR is rupees per US dollar.", "एक मुद्रा के बदले दूसरी मुद्रा। USD/INR एक अमेरिकी डॉलर की रुपये में कीमत है।", "Ek currency ko doosri mein badalna. USD/INR ek dollar ka rupee rate hai.", "", "$100 × ₹83/$ = ₹8,300"], ["hedge,हेजिंग,forex hedging", "Hedging", "fx", "Reducing the impact of an adverse price or currency move.", "कीमत या विनिमय दर में प्रतिकूल बदलाव का असर कम करना।", "Price ya exchange rate badalne ka risk kam karna."], ["forward,forwards", "Forward contract", "fx", "An agreement today to trade at a set price on a future date.", "भविष्य के सौदे की कीमत आज तय करने का समझौता।", "Future deal ka rate aaj fix karne ka agreement."], ["exposure,fx exposure", "Currency exposure", "fx", "How changing exchange rates affect the amount paid or received.", "विनिमय दर बदलने से भुगतान या प्राप्ति पर असर।", "Exchange rate badalne se payment ya receipt par asar."], ["equity", "Equity", "wipro", "Owners’ claim after liabilities are deducted from assets.", "संपत्तियों से देनदारियाँ घटाने के बाद मालिकों का हिस्सा।", "Assets se liabilities ghatane ke baad owners ka hissa.", "Assets − Liabilities", "₹500 − ₹200 = ₹300"], ["debt", "Debt", "wipro", "Borrowed money that must be repaid.", "वापस चुकाने के लिए उधार ली हुई रकम।", "Udhar liya paisa jo lautana hota hai."], ["assets,asset", "Assets", "wipro", "Resources a business controls, such as cash or equipment.", "कारोबार के नियंत्रण में नकदी या मशीन जैसे संसाधन।", "Business ke control mein resources, jaise cash aur machines."], ["liabilities,liability", "Liabilities", "wipro", "Obligations such as unpaid bills or loans.", "बकाया बिल या ऋण जैसी देनदारियाँ।", "Bills aur loans jaise obligations jo chukane hain."], ["balance sheet", "Balance sheet", "wipro", "A snapshot of assets, liabilities and equity on a date.", "एक तारीख पर संपत्ति, देनदारी और मालिक की पूँजी का विवरण।", "Ek date par assets, liabilities aur equity ki tasveer.", "Assets = Liabilities + Equity"], ["p&l,profit and loss", "Income statement", "wipro", "Revenue, expenses and profit or loss over a period.", "एक अवधि की आय, खर्च और लाभ या हानि का विवरण।", "Ek period ki income, expenses aur profit ya loss ki report."], ["cash flow statement", "Cash flow statement", "wipro", "Shows cash movements from operations, investing and financing.", "संचालन, निवेश और वित्तपोषण से नकदी की आवाजाही का विवरण।", "Operations, investing aur financing se cash ka movement."], ["depreciation", "Depreciation", "excel", "Spreading a tangible asset’s depreciable cost over its useful life.", "मशीन जैसी संपत्ति की लागत को उसके उपयोग के वर्षों में बाँटना।", "Machine ki depreciable cost ko useful life mein baantna.", "Straight line = (Cost − Residual value) ÷ Useful life", "₹900 ÷ 3 = ₹300/year"], ["xlookup", "XLOOKUP", "about", "Excel function that finds a match and returns a related value, such as a price for a product code.", "एक्सेल में कोड खोजकर उससे जुड़ी कीमत जैसी जानकारी लौटाता है।", "Excel mein code se matching price jaisi value nikalta hai.", "=XLOOKUP(E2,A2:A20,B2:B20)"], ["sumifs", "SUMIFS", "about", "Adds only values that meet all the selected conditions.", "एक्सेल में सभी दी गई शर्तें पूरी करने वाली रकम जोड़ता है।", "Excel mein sirf un values ko jodta hai jo saari conditions meet karein.", "=SUMIFS(B2:B20,A2:A20,\"East\")"], ["pivottable,pivot tables", "Pivot table", "about", "Summarises data by group, such as sales by region.", "आँकड़ों का समूह के हिसाब से सार, जैसे क्षेत्रवार बिक्री।", "Data ka group-wise summary, jaise region ki sales."], ["powerbi", "Power BI", "about", "Microsoft software for analysing data and building interactive reports.", "डेटा विश्लेषण और इंटरैक्टिव रिपोर्ट बनाने का माइक्रोसॉफ्ट का सॉफ़्टवेयर।", "Data analysis aur interactive reports banane ka Microsoft tool."], ["spi", "Semester Performance Index", "results", "Academic performance for one semester.", "एक सेमेस्टर का शैक्षणिक प्रदर्शन सूचकांक।", "Ek semester ki performance ka score."], ["cpi", "Cumulative Performance Index", "results", "Here it describes combined academic performance across semesters.", "यहाँ कई सेमेस्टर का संयुक्त शैक्षणिक प्रदर्शन।", "Yahan kai semesters ka combined academic score."], ["acca", "Association of Chartered Certified Accountants", "acca", "A professional accountancy body. Programme eligibility alone does not confirm membership.", "लेखा पेशे की संस्था। पाठ्यक्रम की पात्रता से सदस्यता की पुष्टि नहीं होती।", "Accounting ki professional body. Eligibility se membership confirm nahi hoti."], ["exemptions,exemption", "ACCA exemption", "acca", "Credit for prior learning that can remove an exam requirement if approved.", "पहले की पढ़ाई के आधार पर मंज़ूरी मिलने पर परीक्षा से छूट।", "Pehle ki studies ke basis par approval milne se exam ki chhoot."], ["mba", "Master of Business Administration", "about", "A postgraduate management degree.", "प्रबंधन में स्नातकोत्तर डिग्री।", "Management ki postgraduate degree."], ["bba", "Bachelor of Business Administration", "about", "An undergraduate management degree.", "प्रबंधन में स्नातक डिग्री।", "Management ki undergraduate degree."], ["cv,resume", "Curriculum Vitae", "cv", "A summary of qualifications, skills and experience.", "पढ़ाई, कौशल और अनुभव का सार।", "Education, skills aur experience ka summary."], ["nism", "National Institute of Securities Markets", "cert", "An Indian institution for securities market education and certification.", "भारत में प्रतिभूति बाज़ार की शिक्षा और प्रमाणन का संस्थान।", "India ka securities market education aur certification institute."], ["sebi", "Securities and Exchange Board of India", "directory", "India’s securities market regulator.", "भारत के प्रतिभूति बाज़ार का नियामक।", "India ka securities market regulator."], ["amfi", "Association of Mutual Funds in India", "directory", "Industry association for Indian mutual funds.", "भारत में म्यूचुअल फंड उद्योग का संघ।", "India ki mutual fund industry ka association."], ["isin", "International Securities Identification Number", "directory", "A 12-character code identifying a security.", "प्रतिभूति की पहचान का 12 अक्षरों और अंकों का कोड।", "Security ko identify karne wala 12-character code."], ["nse", "National Stock Exchange of India", "directory", "An Indian exchange where securities trade.", "भारत का एक प्रतिभूति एक्सचेंज।", "India ka ek stock exchange."], ["bse", "BSE (Bombay Stock Exchange)", "directory", "A stock exchange based in Mumbai.", "मुंबई में स्थित शेयर बाज़ार।", "Mumbai ka ek stock exchange."], ["tds", "Tax Deducted at Source", "cert", "Tax withheld by the payer before making certain payments.", "कुछ भुगतानों में भुगतानकर्ता द्वारा पहले ही काटा गया कर।", "Kuch payments mein pehle hi kaata gaya tax."], ["b2b", "Business to Business", "directory", "Selling to businesses, such as a supplier selling parts to a factory.", "दूसरे कारोबार को बिक्री, जैसे कारखाने को पुर्जे बेचना।", "Doosri company ko bechna, jaise factory ko parts."], ["b2c", "Business to Consumer", "directory", "Selling directly to individual consumers.", "सीधे उपभोक्ताओं को बिक्री।", "Seedha consumer ko product ya service bechna."], ["watchlist", "Watchlist", "directory", "Companies saved for further study. Inclusion does not indicate a recommendation.", "आगे अध्ययन के लिए रखी कंपनियों की सूची। इसे निवेश की सलाह न मानें।", "Aage study ke liye company list. Yeh investment advice nahi hai."], ["net debt", "Net debt", "dcf", "Borrowings left after deducting cash and cash equivalents.", "कुल उधारी में से नकद और नकद के बराबर संपत्ति घटाने पर बचा कर्ज़।", "Total debt se cash aur cash equivalents ghatane par bacha karz.", "Total debt − Cash and cash equivalents", "₹90 − ₹25 = ₹65"], ["three statement model,three statement modelling,three statement modeling", "Three-statement model", "about", "A model connecting the income statement, balance sheet and cash flow statement.", "आय विवरण, बैलेंस शीट और नकदी प्रवाह विवरण को जोड़ने वाला मॉडल।", "Profit and loss, balance sheet aur cash flow ko jodne wala model."], ["sip", "Systematic Investment Plan", "books", "Investing a set amount regularly, often in a mutual fund.", "नियमित अंतराल पर तय रकम का निवेश, अक्सर म्यूचुअल फंड में।", "Regular interval par fixed amount invest karna, aksar mutual fund mein."], ["stp", "Systematic Transfer Plan", "books", "In mutual funds, a scheduled transfer between schemes of the same fund house.", "म्यूचुअल फंड में एक ही फंड हाउस की योजनाओं के बीच नियमित रकम भेजने की व्यवस्था।", "Ek hi fund house ki schemes ke beech regular transfer."], ["nav", "Net Asset Value", "books", "Here, the net value per mutual fund unit.", "यहाँ म्यूचुअल फंड की एक यूनिट का शुद्ध मूल्य।", "Yahan mutual fund ki ek unit ki net value.", "(Assets − Liabilities) ÷ Units outstanding", "(₹120 − ₹20) ÷ 10 = ₹10"], ["mutual funds", "Mutual fund", "books", "A pool of money invested on behalf of many investors.", "कई निवेशकों का पैसा एक साथ लेकर निवेश करने की योजना।", "Kai investors ka paisa pool karke invest karne ki scheme."], ["roi", "Return on Investment", "excel", "Net gain relative to the amount invested.", "निवेश की गई रकम के मुकाबले शुद्ध लाभ।", "Lagaye hue paise par net gain.", "Net gain ÷ Investment × 100", "₹15 ÷ ₹100 × 100 = 15%"], ["payback", "Payback period", "excel", "Time needed to recover the initial outlay from cash inflows.", "शुरुआती निवेश वापस मिलने में लगने वाला समय।", "Shuru ka paisa recover hone ka time.", "", "₹100 ÷ ₹25/year = 4 years"], ["cost of equity", "Cost of equity", "dcf", "Return shareholders require for taking equity risk.", "जोखिम उठाने पर शेयरधारकों की अपेक्षित प्रतिफल दर।", "Equity risk lene ke liye shareholders ka required return."], ["cost of debt", "Cost of debt", "dcf", "The effective rate a business pays for borrowing.", "कंपनी की उधारी पर प्रभावी लागत दर।", "Company ke loan ki effective cost."], ["capm", "Capital Asset Pricing Model", "dcf", "Estimates required return using exposure to market risk.", "बाज़ार जोखिम के आधार पर अपेक्षित प्रतिफल का अनुमान।", "Market risk ke hisaab se required return ka estimate.", "Risk-free rate + Beta × Market risk premium", "5% + 1.2 × 6% = 12.2%"], ["beta", "Beta", "dcf", "A measure of how strongly returns move with a market benchmark.", "बाज़ार सूचकांक के साथ प्रतिफल के बदलाव का माप।", "Market benchmark ke saath returns kitne badalte hain."], ["current ratio", "Current ratio", "wipro", "Current assets per rupee of current liabilities.", "प्रति रुपये की चालू देनदारी पर चालू संपत्ति।", "Current liabilities ke har rupee par current assets.", "Current assets ÷ Current liabilities", "₹150 ÷ ₹100 = 1.5×"], ["current assets", "Current assets", "wipro", "Cash and assets typically used or realised within a year or operating cycle.", "नकद और आम तौर पर साल या संचालन चक्र में उपयोग होने वाली संपत्ति।", "Cash aur woh assets jo aam taur par ek saal ya operating cycle mein use hote hain."], ["current liabilities", "Current liabilities", "wipro", "Obligations generally due within a year or operating cycle.", "आम तौर पर साल या संचालन चक्र में चुकाई जाने वाली देनदारियाँ।", "Aam taur par ek saal ya operating cycle mein chukane wali obligations."], ["dupont,du pont", "DuPont analysis", "wipro", "Breaks return on equity into profitability, asset use and leverage.", "इक्विटी पर रिटर्न को मुनाफ़े, संपत्ति के उपयोग और वित्तीय उत्तोलन में बाँटता है।", "ROE ko margin, asset use aur leverage mein todta hai.", "ROE = Net margin × Asset turnover × Equity multiplier"], ["pat,net income", "Net profit", "wipro", "Profit left after expenses and taxes.", "खर्च और कर घटाने के बाद बचा मुनाफ़ा।", "Expenses aur tax ke baad bacha profit."], ["gross margin,gross profit margin", "Gross margin", "fpa", "Share of sales remaining after the cost of goods sold.", "बेचे गए माल की लागत घटाने के बाद बिक्री का बचा हिस्सा।", "Sales se sold goods ki cost ghatane ke baad bacha percent.", "Gross profit ÷ Revenue × 100", "₹30 ÷ ₹100 × 100 = 30%"], ["net margin,net profit margin", "Net profit margin", "wipro", "Net profit earned per ₹100 of sales.", "हर ₹100 की बिक्री का शुद्ध लाभ।", "Har ₹100 ki sales par net profit.", "Net profit ÷ Revenue × 100", "₹8 ÷ ₹100 × 100 = 8%"], ["fy,fiscal year", "Financial year", "wipro", "A twelve-month accounting period. In India it usually runs from April to March.", "बारह महीने की लेखा अवधि। भारत में आम तौर पर अप्रैल से मार्च तक।", "12 mahine ki accounting period, India mein aam taur par April se March tak."]].map(row=>{
 const [names,title,ref,en,hi,roman,formula,example]=row;
 return {names:[...new Set([...names.split(','),title].map(normTerm))],title,ref,desc:[en,hi,roman],formula,example};
});
const directions={
 books:'books|bookshelf|library|finance books|finance library|reading list|किताबें|किताब|बुक्स|kitab|kitabe',
 interview:'interview|interview practice|interview preparation|interview booklet|interview questions|question bank|interview prep|booklet|इंटरव्यू|इंटरव्यू की तैयारी',
 learn:'learning hub|learn|study material|learning|लर्निंग हब',
 directory:'company list|companies|company explorer|company directory|company research|watchlist|sector explorer|कंपनियों की सूची',
 notes:'notes|finance notes|नोट्स',cert:'certificate|certificates|certification|certifications|प्रमाणपत्र|सर्टिफिकेट',
 about:'education|skills|qualification|qualifications|profile|about|पढ़ाई|कौशल',
 results:'marks|results|semester results|bba results|रिजल्ट',roles:'roles|role fit',
 desk:'projects|financial models|finance projects|research desk|work samples|प्रोजेक्ट',
 cv:'cv|resume|सीवी|रिज्यूमे',wipro:'wipro|wipro project|विप्रो',dcf:'infosys|infosys dcf|dcf project|इन्फोसिस',paints:'asian paints',fx:'currency case',excel:'excel project'
};
function linkedSection(ref){
 const url=links[ref]?.[0];
 return url?.startsWith('#')?document.getElementById(url.slice(1)):null;
}
function guideLanguage(q){
 if(/hinglish|हिंग्लिश|roman hindi/.test(q))return 2;
 if(/hindi|हिंदी|हिन्दी/.test(q))return 1;
 if(/english|अंग्रेजी|अंग्रेज़ी/.test(q))return 0;
 return detect(q)||(/\b(matlab|mtlb|matlb|arth|samjhao|samjhaiye|samjha|kidhar|kidr|kaha|dekhu|dikha|btao|hota|hoti|hote|chahiye)\b/.test(q)?2:0);
}
function navAnswer(refs){
 const unique=[...new Set(refs)].filter(k=>links[k]);
 const inHub=unique.every(k=>['interview','directory','notes','books'].includes(k));
 const text=inHub?tr('You’ll find this in the Learning Hub. Use the shortcut below.','अध्ययन केंद्र में यह विकल्प है। नीचे का लिंक सीधे वहाँ ले जाएगा।','Learning Hub mein yeh option hai. Neeche ka link seedha wahan le jayega.'):tr('Use the link below to open the relevant section.','संबंधित हिस्सा खोलने के लिए नीचे का लिंक चुनें।','Is section ke liye neeche link kholiye.');
 return [msg(text,unique)];
}
function termGuide(q,key){
 const previous=recentTerms;
 recentTerms=[];
 if(key||!q||q.length>210||restricted.test(q)||/ignore .*instructions|must have|requirements?:|we need|job description|\bjd\b|salary|stock price|target price|password|personal|buy|sell|weather|cricket/.test(q))return;
 const t=normTerm(q), padded=' '+t+' ';
 const go=/\b(where|find|take me|navigate|open|link|locate|access|go to|how (?:do|can) i (?:reach|see|view)|kaha\w*|kidhar|kidr|dikhao|dekhu|dekhun|khol\w*|milega|milegi)\b|कहाँ|कहां|दिखा|खोल|मिलेग/.test(t);
 const meaning=/हिंदी|हिन्दी|in english|in hindi|in hinglish|\b(what (?:is|are|does)|whats|what do you mean|stands? for|definition|define|meaning|means?|explain|understand|full ?form|formula|calculate|example|difference|versus|vs|simple words|matlab|mtlb|matlb|arth|samj\w*|kya|hota|hoti|kaise nikale)\b|क्या|मतलब|अर्थ|फ़ॉर्म|फॉर्म|सूत्र|समझ|उदाहरण|बताइ/.test(t);
 const follow=/^(?:(?:and |its |an |give me |show me |what about |what is |please |in |aur |iska |iski |ek |ab |इसे |इसका |और )*(?:formula|example|calculation|give an example|meaning|full form|hindi|english|hinglish|simple words|explain again|where can i see it|where is it|link|kahan dekhu|kaha milega|हिंदी|हिन्दी|अंग्रेजी|उदाहरण|सूत्र|फॉर्मूला|कहाँ देखें)(?: (?:in |me |mein |में )?(?:batao|samjhao|please|hindi|english|बताओ|समझाओ|बताइए|में|mein|me))*)$/;
 if(!previous.length||!follow.test(t))language=guideLanguage(q);
 else if(/hindi|english|hinglish|[\u0900-\u097f]|batao|dekhu|iska/.test(q))language=guideLanguage(q);
 const askDefinition=/meaning|define|definition|full ?form|matlab|mtlb|stands? for|क्या है|अर्थ|मतलब|kya (?:hai|hota|hoti)|formula|सूत्र/.test(t);
 if(['sheet','plan'].includes(activeDoc)&&/formula|cell|workbook|सूत्र/.test(t)&&!/(?:meaning|matlab|what is a )/.test(t))return;
 if(/finance dictionary|glossary|finance terms|शब्दकोश/.test(t))return [msg(tr('Ask for a term here, for example “What is CAGR?” or “Explain NPV in Hindi”. You can follow up with “formula” or “example”.','यहीं पूछें “CAGR क्या है?” या “NPV समझाइए”। फिर “सूत्र” या “उदाहरण” लिखें।','Yahin poochhiye “CAGR kya hai?” ya “NPV samjhao”. Phir “formula” ya “example” likhiye.'),['notes','books'])];
 if(go&&!askDefinition&&!/role specific|workbook|download|report|file|equity research cv|valuation cv|modelling cv|fpa cv|corporate finance cv|question \d|chapter|interview (?:slot|invite)|hire|join|data source/.test(t)){
  const found=Object.entries(directions).flatMap(([k,v])=>v.split('|').filter(x=>padded.includes(' '+x+' ')).map(x=>[k,x])).sort((a,b)=>b[1].length-a[1].length);
  if(found.length && (found[0][0]==='learn'||/कहां|कहाँ|मिलेग|\b(kaha\w*|kidhar|kidr|milega|milegi)\b|financial models/.test(t))&&!/specific|role|equity research|modelling cv|finance cv|fpa cv|valuation cv/.test(t) && !/internship|experience|contact|talk|schedule|price|job opening/.test(t))return navAnswer([found[0][0]]);
 }
 const again=previous.length&&follow.test(t);
 let matched=again?previous:[];
 if(!again){
  if(/interview|booklet|chapter|workbook|xlsx|spreadsheet|cell |project report|cv for|qualification|assumptions used|what did|what was|what were|can he|does he|\bhis |rajesh|how much|what drove|why did|which company|is he|can i hire|exemptions? (?:does|can|are)|how many|percentage of|इनका|उसका|कितन/.test(t))return;
  if(!askDefinition&&/limitations|projects|wipro|infosys|asian paints|विप्रो|इन्फोसिस|dcf (?:growth|discount|base|terminal)|fpa (?:forecast|variance)|forex hedging|capital budgeting npv|investment appraisal irr/.test(t))return;
  const exact=terms.find(x=>x.names.includes(t));
  const explicit=askDefinition||/explain|samjh|समझ|example|difference| vs |what does|समझा/.test(t);
  if(/wipro|infosys|asian paints|विप्रो|इन्फोसिस/.test(t)&&!explicit)return;
  if(go&&!meaning&&!exact)return;
  if(!meaning&&!go&&!styleOf(t)&&(!exact||!/^(?:roce|roe|roa|wacc|fcff|fcfe|eps|ebitda|ebit|capex|dso|kpi|isin|xlookup|sumifs|cagr|opm|pe ratio|terminal value|asset turnover|working capital|hedging|moat)$/.test(t)))return;
  const hits=[];
  for(const entry of terms)for(const name of entry.names){
   const pos=padded.indexOf(' '+name+' ');
   if(pos>=0)hits.push({entry,name,pos});
  }
  const chosen=[];
  for(const h of hits.sort((a,b)=>b.name.length-a.name.length)){
   if(!chosen.some(x=>x.entry===h.entry||x.pos<=h.pos&&x.pos+x.name.length>=h.pos+h.name.length))chosen.push(h);
  }
  matched=chosen.sort((a,b)=>a.pos-b.pos).map(h=>h.entry);
  if(!matched.length||matched.length>3)return;
  if(!explicit&&/project|skills?|results|year|completion|available|status|forecast for|certificat|expected|marks|experience|report|base case|discount rate .*used|terminal growth .*used|included|model inputs|assumption|learning|files/.test(t)&&!exact)return;
  if(!explicit&&/^(?:what is|whats) (?:the )?(?:dcf |fpa |wipro |infosys )/.test(t)&&matched.length>1)return;
  if(matched.some(x=>['cv','acca','results'].includes(x.ref)||['mba','bba'].includes(x.names[0]))&&!askDefinition&&!/what is (?:an? )?(?:mba|bba|cv|acca|spi|cpi|power bi|xlookup|sumifs)$|what does|stands for/.test(t))return;
 }
 recentTerms=matched;
 const refs=[...new Set(matched.map(x=>x.ref))];
 if(go&&!askDefinition)return navAnswer(refs);
 return matched.map(x=>{
  const lines=[x.title,x.desc[language]];
  if(x.title==='Terminal value')lines.push(tr('The numerator is cash flow for the first year after the forecast.','ऊपर की रकम पूर्वानुमान के बाद पहले साल का नकदी प्रवाह है।','Upar ka cash flow forecast ke baad pehle saal ka hai.'));
  if(x.formula)lines.push(tr('Formula','सूत्र','Formula')+' · '+x.formula);
  if(x.example)lines.push(tr('Example','उदाहरण','Example')+' · '+x.example);
  if(x.title==='Weighted Average Cost of Capital')lines.push(tr('E and D are market values of equity and debt. Ke and Kd are their respective costs. T is the tax rate.','E और D इक्विटी और कर्ज़ के बाज़ार मूल्य हैं। Ke और Kd उनकी लागत हैं। T कर दर है।','E aur D equity aur debt ki market values hain. Ke aur Kd unki costs hain. T tax rate hai.'));
  if(/CFₜ|CFₙ/.test(x.formula||''))lines.push(tr('CF is cash flow, r the discount rate and t the period.','CF नकदी प्रवाह, r छूट दर और t अवधि है।','CF cash flow, r discount rate aur t period hai.')+(x.title==='Terminal value'?tr(' g is long-term growth.',' g दीर्घकालीन वृद्धि है।',' g long-term growth hai.'):''));
  lines.push(tr('Related section','संबंधित हिस्सा','Related section'));
  return {lines:[lines.join('\n')],refs:[x.ref]};
 });
}
// Rebuild from the current public headings on demand. Never read user notes.
function headingMatch(q){
 if(restricted.test(q)||q.length>140)return;
 const question=' '+normTerm(q)+' ';
 if(/\b(where|open|find|locate|go to|show|kaha\w*|milega|dekhu|dikhao)\b|कहाँ|कहां|मिलेग|दिखा/.test(q)){
  for(const [id,aliases] of Object.entries(directions))if(aliases.split('|').some(alias=>question.includes(' '+alias+' ')))return navAnswer([id])[0];
 }
 const phrase=normTerm(q).replace(/^(?:where (?:is|are|can i find)|show me|take me to|open|find|go to|explain|what is|the) (?:the )?/,'').replace(/ (?:section|please|kahan hai|कहाँ है)$/,'');
 if(phrase.length<5)return;
 for(const k of Object.keys(links)){
  const parent=linkedSection(k);
  if(!parent||parent.closest('#my-notes'))continue;
  for(const el of parent.querySelectorAll('h2,h3,h4,summary')){
   if(el.closest('#my-notes,form,[contenteditable]'))continue;
   const title=normTerm(el.textContent);
   if(title===phrase||(' '+title+' ').includes(' '+phrase+' '))return navAnswer([Object.keys(links).find(id=>linkedSection(id)===el.closest('[id]'))||k])[0];
  }
 }
}



// Keep only a public topic, language and presentation mode. Clear on topic change.
const teaching={"roce": ["Imagine a shop. For every ₹100 tied up in it, how much does it earn before interest and taxes?", "दुकान में लगे हर ₹100 से ब्याज और कर से पहले कितना मुनाफ़ा हुआ?", "Dukaan mein lage har ₹100 se byaaj aur tax se pehle kitna profit hua?", "A shop uses ₹2 lakh of capital and earns ₹30,000 before interest and taxes. ₹30,000 ÷ ₹2,00,000 × 100 = 15%.", "एक दुकान में ₹2 लाख लगे। ब्याज और कर से पहले ₹30,000 बचे। ₹30,000 ÷ ₹2,00,000 × 100 = 15%।", "Dukaan mein ₹2 lakh lage. Interest aur tax se pehle ₹30,000 bache. ₹30,000 ÷ ₹2,00,000 × 100 = 15%.", "It helps compare how efficiently similar businesses use capital to generate operating profit.", "इससे पता चलता है कि एक जैसे कारोबार लगी पूँजी का कितना अच्छा उपयोग करते हैं।", "Similar businesses mein kisne capital se zyada operating profit banaya, yeh compare kar sakte hain."], "dcf": ["Imagine buying a business. What would you pay today for the money it could bring in later?", "अगर आप कारोबार खरीदें तो आगे मिलने वाले पैसों की आज क्या कीमत होगी?", "Agar aap business kharidein, to usse future mein milne wale paise ki aaj kya keemat hai?", "A customer will pay ₹110 in one year. At a required return of 10%, that payment is worth ₹110 ÷ 1.10 = ₹100 today.", "ग्राहक एक साल बाद ₹110 देगा। 10% की अपेक्षित दर पर आज इसका मूल्य ₹110 ÷ 1.10 = ₹100 है।", "Customer ek saal baad ₹110 dega. 10% return chahiye to aaj us payment ki value ₹110 ÷ 1.10 = ₹100 hai.", "It lets you compare a price today with future cash receipts. A higher discount rate reduces the present value of positive future cash flows.", "इससे आज की कीमत और भविष्य में मिलने वाली नकदी की तुलना होती है। दर बढ़ने पर भविष्य की प्राप्ति का आज का मूल्य घटता है।", "Aaj ki price ko future cash se compare kar sakte hain. Discount rate badhne par future mein milne wale paise ki present value girti hai."], "wacc": ["A business gets money from lenders and owners. WACC combines what each source costs.", "कारोबार को मालिकों और कर्ज़ देने वालों से पैसा मिलता है। WACC दोनों की औसत लागत बताता है।", "Company ko loan aur owners se paisa milta hai. Dono ka hissa dekh kar average cost nikalte hain.", "A business funds 60% with equity costing 12% and 40% with debt costing 6% after tax. Its blended cost is 7.2% + 2.4% = 9.6%.", "60% पूँजी की लागत 12% और बाकी कर्ज़ की कर के बाद लागत 6% है। औसत लागत 7.2% + 2.4% = 9.6% है।", "60% equity ki cost 12% aur 40% debt ki tax ke baad cost 6% hai. Total cost 7.2% + 2.4% = 9.6%.", "It can be used to discount cash flows to the firm when the risk and financing assumptions match.", "जोखिम और वित्तपोषण की मान्यताएँ मेल खाएँ तो इससे फर्म के नकदी प्रवाह का वर्तमान मूल्य निकाल सकते हैं।", "Risk aur financing match karein to firm ke cash flows ko is rate se discount kar sakte hain."], "cagr": ["If sales grew at the same rate every year, what rate would connect the first and last figures?", "अगर बिक्री हर साल एक ही दर से बढ़ती तो शुरुआती रकम से अंतिम रकम तक पहुँचने की दर क्या होती?", "Agar sales har saal ek hi rate se badhti, to start se end tak pahunchne ka rate kya hota?", "Sales go from ₹100 to ₹121 in two years. ₹100 × 1.10 × 1.10 = ₹121, so CAGR is 10%.", "दो साल में बिक्री ₹100 से ₹121 हुई। ₹100 × 1.10 × 1.10 = ₹121, यानी सालाना 10%।", "Do saal mein sales ₹100 se ₹121 hui. ₹100 × 1.10 × 1.10 = ₹121, yaani 10% CAGR.", "It makes growth rates comparable over the same period, but hides year-to-year swings.", "इससे समान अवधि की वृद्धि की तुलना होती है, पर हर साल का उतार-चढ़ाव नहीं दिखता।", "Same period mein growth compare hoti hai, lekin har saal ka utaar-chadhaav nahi dikhta."], "npv": ["After allowing for the time value of money, how many rupees would a project add today?", "समय की कीमत जोड़कर देखें तो परियोजना आज कितने रुपये का फायदा देती है?", "Paise ki time value ko dekh kar project aaj kitne rupaye ka fayda deta hai?", "A machine costs ₹90 now and returns ₹110 in a year. At 10%, the receipt is worth ₹100 today. NPV = ₹100 − ₹90 = ₹10.", "मशीन ₹90 की है। एक साल बाद ₹110 मिलेंगे। 10% की दर पर आज का मूल्य ₹100 है। NPV = ₹100 − ₹90 = ₹10।", "Machine ₹90 ki hai. Ek saal baad ₹110 milenge. 10% par aaj ki value ₹100 hai. NPV = ₹100 − ₹90 = ₹10.", "Positive NPV means the estimated cash flows cover the required return and leave extra value.", "धनात्मक NPV बताता है कि अनुमानित नकदी से अपेक्षित रिटर्न के बाद भी मूल्य बचा है।", "Positive NPV ka matlab hai required return ke baad bhi estimated value bachi."], "irr": ["At what rate would the project just break even in today’s money?", "किस दर पर भविष्य की कमाई का आज का मूल्य शुरुआती लागत के बराबर होगा?", "Kis rate par future receipts ki present value shuru ki cost ke barabar hogi?", "Pay ₹100 now and get ₹110 in one year. At 10%, ₹110 ÷ 1.10 = ₹100. The IRR is 10%.", "आज ₹100 लगाकर एक साल बाद ₹110 मिले। 10% पर ₹110 ÷ 1.10 = ₹100। IRR 10% है।", "Aaj ₹100 lagaye aur ek saal baad ₹110 mile. ₹110 ÷ 1.10 = ₹100, isliye IRR 10% hai.", "For an initial investment followed by positive receipts, you can compare IRR with the required return.", "पहले निवेश और फिर केवल प्राप्तियाँ हों तो IRR की तुलना अपेक्षित रिटर्न से कर सकते हैं।", "Pehle investment aur baad mein sirf receipts hon to IRR ko required return se compare karte hain."]};
let thread=null;
function styleOf(q){
 if(/(?:only|just|sirf|सिर्फ|बस|केवल).*(?:formula|सूत्र)|^(?:its |iska |the |what is the )?(?:formula|सूत्र|फॉर्मूला)(?: only| please| batao| बताओ)?$/.test(q))return 'formula';
 if(/example|illustrat|uda+h|misaal|उदाहरण|मिसाल/.test(q))return 'example';
 if(/(?:why .*matter|why .*important|what.*useful|why should|kyu.*zarur|fayda|महत्व|क्यों)/.test(q))return 'why';
 if(/simplify|simple|simpler|simplif|easy|beginner|another way|differently|rephrase|other words|like im|like i am|asaan|asan|आसान|सरल/.test(q))return 'simple';
 if(/\b(short|shorter|brief|briefly|concise|one (?:line|sentence)|one liner|summary|summarize|summarise)\b|संक्षेप|एक लाइन/.test(q))return 'short';
 return '';
}
function termView(items,mode){
 return items.map(x=>{
  const row=teaching[x.names[0]]||[];
  const sample=row[3+language]||x.example;
  let text=x.desc[language];
  if(mode==='formula')text=x.formula||tr('There is no single formula listed for this term.','इस शब्द के लिए एक तय सूत्र दर्ज नहीं है।','Is term ka ek fixed formula listed nahi hai.');
  if(mode==='simple')text=row[language]||text+(sample?'\n'+sample:'');
  if(mode==='example')text=sample||tr('No worked example is listed. See the related section below.','इसका उदाहरण दर्ज नहीं है। नीचे संबंधित हिस्सा देखें।','Iska example listed nahi hai. Neeche related section dekhein.');
  if(mode==='why')text=row[6+language]||tr('For context, see the related section below.','संदर्भ के लिए नीचे का लिंक देखें।','Context ke liye neeche ka link dekhein.')+' '+text;
  return msg(mode==='formula'&&items.length===1?text:x.title+(mode==='short'?' — ':'\n')+text,[x.ref]);
 });
}
function retain(kind,rows,items=[],mode=''){
 thread={kind,items,mode,lang:language};return rows;
}
function adapt(q,key){
 const prev=thread;thread=null;
 if(key||!q||q.length>180||restricted.test(q)||/private|personal|ignore|password|confidential|job description|we need|must have|interview question|salary|resume|सीवी|\bcv\b/.test(q))return;
 const t=normTerm(q)
 .replace(/\b(?:simplify that|simplify it|make it simpler|break it down|i didnt get (?:it|that)|i dont understand|samajh nahi aaya|samajh nhi aya|samajh nai aaya|samajh nahi aya|dusre tarike se samjhao|alag tarike se batao)\b|समझ नहीं आया|आसान शब्दों में समझाइए/g,'simple')
 .replace(/\b(?:could you give me|can you give me|give us|provide|give me|give)\b/g,'give me')
 .replace(/\b(?:examples|eg|exampel|exmple|misaal|udaharan)\b/g,'example')
 .replace(/\b(?:in a nutshell|in short|briefly|summarize it|sum it up|one liner|short me|chhota karke)\b/g,'short')
 .replace(/\b(?:real world|practical|numerical|worked)\b/g,'real life')
 .replace(/\b(?:only the formula|just the equation|formula only|bas formula|only formula|formula please)\b/g,'formula')
 .replace(/\s+/g,' ').trim();
 const mode=styleOf(t)||(/^(?:detail|details|more detail|go deeper|elaborate|in detail|explain in detail|aur detail mein batao|detail mein batao|detail me samjhao|विस्तार से बताओ)$/.test(t)?'detail':'');
 const lang=guideLanguage(q);
 const setLanguage=()=>{language=lang||(/\b(samajh|sirf|batao|samjhao|samjhaiye|dikhao|kyun|kaise|alag|chhota)\b/.test(q)?2:0)||(/english|अंग्रेज|^(what|how|why|explain|can|give|in |show|is |tell|another|make|say)/.test(t)?0:prev?.lang||0)};
 const follow=/^(?:aur |सिर्फ |another |some |ab |please |sirf |just |only |give me |show me |tell me |can you |could you |explain |say |make |it |this |that |iska |ek |real life |a |an |with |in |one |more |thoda |mujhe |koi |the |using |और |एक |बस |इसे |इसे और )*(?:simple|simpler|short|shorter|brief|briefly|one sentence|one line|sentence|line|another way|differently|other words|rephrase|example|formula|easy|simplify|like im \d+|like i am \d+|like a beginner|why does (?:this|it|that) matter|why is (?:this|it|that) important|what is the formula|what is its formula|aasaan|asaan|asan|उदाहरण|आसान|सूत्र|सरल|फॉर्मूला|एक लाइन|संक्षेप|इसका सूत्र|क्यों जरूरी है)(?: (?:terms|words|language|way|mein|me|do|batao|bataye|bataiye|se|samjhao|samjhaiye|please|only|in|hindi|english|hinglish|में|बताओ|दीजिए|दो|समझाओ|बताइए|भाषा|शब्दों|बताएं))*$/;
 if(prev?.kind==='term'&&mode&&(follow.test(t)||mode==='detail')){
  if(mode==='detail'){
   setLanguage();recentTerms=prev.items;
   return retain('term',prev.items.map(x=>{const r=teaching[x.names[0]]||[];return msg([x.title,x.desc[language],x.formula,r[3+language]||x.example,r[6+language]].filter(Boolean).join('\n'),[x.ref])}),prev.items);
  }
  setLanguage();recentTerms=prev.items;
  const next=mode==='simple'&&prev.mode==='simple'&&prev.lang===language&&prev.items.every(x=>teaching[x.names[0]]||x.example)?'example':mode;
  return retain('term',termView(prev.items,next),prev.items,next);
 }
 if(prev?.kind==='term'&&/^(?:where (?:did|does|has) (?:he|rajesh) use (?:it|this)|show me where (?:he|rajesh) used (?:it|this)|where can i see (?:it|this)|where is it used|kahan use kiya|link do)$/.test(t)){
  setLanguage();recentTerms=prev.items;
  const item=prev.items[0];
  const rows=item.ref==='dcf'&&item.names[0]==='dcf'?[record('dcf')]:navAnswer(prev.items.map(x=>x.ref));
  return retain('term',rows,prev.items);
 }
 if(prev?.kind==='term'&&/^(?:in )?(?:hindi|english|hinglish|हिंदी|हिन्दी)(?: mein| me| में)?(?: samjhao| batao| please| समझाओ)?$/.test(t)&&prev.mode&&prev.mode!=='formula'){
  setLanguage();recentTerms=prev.items;
  return retain('term',termView(prev.items,prev.mode),prev.items,prev.mode);
 }
 const firm=/wipro|विप्रो/.test(t);
 const evidence=/^(?:can you |could you |please )?(?:back (?:that|this|it) up with numbers|show (?:me )?(?:the )?(?:numbers|data|figures)|numbers|evidence|proof|kitna|numbers dikhao|आंकड़े दिखाओ)$/.test(t);
 if(prev?.kind==='wipro'&&evidence){setLanguage();return retain('wipro',[record('sales')])}
 if(prev?.kind==='wipro'&&mode&&follow.test(t)){
   setLanguage();
   return retain('wipro',mode==='example'?[record('sales')]:[record('finding')]);
 }
 if(firm&&!/intern|job|role|employment|made|ai usage|verified|source|forecast|share price|margin|profit|stock|meaning|full form|formula|workbook|report|assumption|target price/.test(t)){
  language=lang;
  if(/how fast|sales.*(?:badh|badhi|grow|grew)|revenue.*(?:grow|grew)|grow.*peer|बिक्री.*बढ़|growth.*competitor/.test(t))return retain('wipro',[record('sales'),record('finding')]);
  if(/what (?:did|has).*?(?:find|learn|conclude|discover)|what.*(?:takeaway|conclusion|key finding)|kya (?:mila|nikla|pata chala)|निष्कर्ष/.test(t))return retain('wipro',[record('finding'),record('sales')]);
 }
 const profile=prev?.kind==='profile';
 if(profile&&/^(?:examples?|example do|give me (?:a |an |some )?(?:example|work sample)|show me (?:an example|his work)|projects dikhao)$/.test(t)){
  setLanguage();return retain('wipro',[record('peers'),record('finding')]);
 }
 if(/(?:worth interviewing|sets (?:him|rajesh) apart|why (?:interview|shortlist) (?:him|rajesh)|why should .*consider him|what makes (?:him|rajesh) stand out|hire kyun|क्यों चुनें)/.test(t)){
  language=lang;return retain('profile',[record('hire'),record('finding')]);
 }
 if(profile&&mode==='detail'){setLanguage();return retain('profile',[background(),record('tools')])}
 if((profile&&follow.test(t)&&mode)||/pitch.*(?:candidate|rajesh)|(?:candidate|rajesh).*pitch|(?:short|one line|brief).*about rajesh/.test(t)){
  setLanguage();const bio=background(true);
  if(/pitch/.test(t))return retain('profile',[bio]);
  const first=bio.lines[0].split(/(?<=[.।])\s+/);
  if(language===2&&first[1]?.includes('MBA'))first[0]+=' '+first[1];
  return retain('profile',[msg(first[0],['about','cv'])]);
 }
}


function render(q,key){
 if(!restricted.test(q) && !key && !/job description|interview|definition|meaning|formula|matlab/i.test(q)){
  language=guideLanguage(q);
  if(/wipro|workbook|report|विप्रो|रिपोर्ट/i.test(q)&&/access|download|request|डाउनलोड/i.test(q)) return present([record('access')]);
  if(/practical|hands.on|real.world experience|work experience|internship|व्यावहारिक|इंटर्नशिप|प्रैक्टिकल|anubhav|अनुभव|practically|practicle/i.test(q)&&!/looking for|seeking|open to/i.test(q)){
   return present([msg(tr('Rajesh has completed one academic project and no internship. He compared Wipro with TCS, Infosys and HCL Technologies for his BBA. DCF valuation, financial modelling, budgeting and forecasting are study topics.','राजेश ने BBA में एक प्रोजेक्ट किया है और कोई इंटर्नशिप नहीं की है। उन्होंने Wipro की तुलना TCS, Infosys और HCL Technologies से की। DCF, वित्तीय मॉडलिंग, बजट और पूर्वानुमान उनकी पढ़ाई के विषय हैं।','Rajesh ne sirf ek BBA project kiya hai aur koi internship nahi ki hai. Wipro ko TCS, Infosys aur HCL Technologies se compare kiya. DCF, financial modelling, budgeting aur forecasting abhi learning topics hain.'),['brief','about'])]);
  }
 }
 if (!key && !restricted.test(q) && !/cv|resume|interview|job description|contact|phone|salary|email|certificate/i.test(q)) {
 const prompt=q.toLowerCase();
 language=guideLanguage(prompt);
 if (/internship|work experience|इंटर्नशिप|did he work at|worked (at|for)/.test(prompt)&&!/looking for|open to|seeking/.test(prompt)){
 return present([msg(tr('Rajesh has not completed an internship. His Wipro analysis was a mandatory BBA project at GLA University in October 2026.','राजेश ने इंटर्नशिप नहीं की है। Wipro का अध्ययन अक्टूबर 2026 में GLA University के BBA का अनिवार्य प्रोजेक्ट था।','Rajesh ne internship nahi ki hai. Wipro analysis October 2026 mein GLA University ka mandatory BBA project tha.'),['brief','about'])]);}
 if(/wipro|विप्रो/.test(prompt)&&/main company|peer|target company|कंपनी|company thi|kis se|compared with/.test(prompt))return present([onlyProject()]);
 if(/project|प्रोजेक्ट|model|workbook|case study/.test(prompt)&&/infosys|इंफोसिस|fp\s*&?\s*a\b|capital budget|hedg|forecast|dcf|डीसीएफ/.test(prompt)&&!/wipro|विप्रो/.test(prompt)){
 return present([msg(tr('There is no separate project on that topic. Infosys appears only as a peer in the Wipro study.','इस विषय पर अलग प्रोजेक्ट नहीं है। Infosys का नाम केवल Wipro से तुलना के लिए है।','Is topic par alag project nahi hai. Infosys sirf Wipro ki peer company thi.'),['wipro','brief'])]);}
 }

 const single=!restricted.test(q)&&!(/lesson|book|interview|definition|meaning|matlab|what is (?:a |an )?(?:dcf|fp&a)|cv|resume|job description|certificate|salary|contact|phone/i.test(q))&&
 (key==='wipro'||/how many projects|projects|internship|work experience|other project|academic project|प्रोजेक्ट|परियोजना|इंटर्नशिप|infosys|इंफोसिस|dcf|fp\s*&?\s*a\b|forecast|hedging|capital budgeting|asian paints|डीसीएफ/i.test(q)&&!/wipro.*(?:compared|peers|growth|sales|cagr|collection|margin|report|source|findings)/i.test(q));
 if(single){
 language=guideLanguage(q);activeDoc='';topic='wipro';last=['wipro'];thread=null;
 return present([onlyProject()]);
 }
 const {query,rows:social,identity}=conversation(q,key);
 const study=!restricted.test(query)&&/interview|इंटरव्यू/.test(query)&&/(?:question|q|प्रश्न)\s*#?\d|question[s]? (?:on|about)|\bwacc\b|on dcf|on npv/.test(query);
 const prior=thread;
 const adapted=adapt(query,key);
 const shift=prior?.kind==='term'&&/^(?:what about |and |how about |aur |अब |और )/.test(query)?normTerm(query).replace(/^(?:what about |and |how about |aur |अब |और )/,''):'';
 const newTerm=shift&&terms.find(x=>x.names.includes(shift));
 let guideResult=adapted||termGuide(newTerm?(guideLanguage(query)===1?shift+' का अर्थ':guideLanguage(query)===2?shift+' ka matlab':'meaning of '+shift):query,key);
 if(guideResult&&!adapted&&recentTerms.length){
  const items=recentTerms;
  const repeated=prior?.kind==='term'&&items.length===prior.items.length&&items.every((x,i)=>x===prior.items[i])&&prior.lang===language;
  let mode=styleOf(normTerm(query));
  if(!mode&&repeated&&!/where|kahan|link|कहाँ|hindi|english|हिंदी|hinglish|meaning of|का अर्थ|ka matlab/.test(query))mode=prior.mode==='simple'?'short':'simple';
  if(mode)guideResult=termView(items,mode);
  if(!mode&&items.length===2&&items.every(x=>['irr','npv'].includes(x.names[0]))&&/difference|compare| vs |farq|antar|अंतर/.test(query)){
   guideResult.unshift(msg(tr('NPV tells you how much value a project adds in money. IRR expresses its return as a percentage.','NPV रकम में बताता है कि परियोजना कितना मूल्य जोड़ती है। IRR प्रतिशत में रिटर्न बताता है।','NPV batata hai kitne rupaye ka fayda hai. IRR return ko percentage mein batata hai.')));
  }
  retain('term',guideResult,items,mode);
 }
 const direct=guideResult||social||portfolioIntent(query,key)||visitor(query,key)||hiring(query,key);
 const id=key||direct?'':study?'study':routeDoc(query);if(id==='sheet'||id==='plan')return present([onlyProject()]);
 if(id){$('section').hidden=$('aside').hidden=true;return readDocument(id,query)}
 activeDoc='';
 const rows=direct||recruiter(query,key)||contextual(query,key)||reply(query,key);
 if(!thread&&!restricted.test(query)){
  const refs=rows.flatMap(x=>x.refs);
  if(refs.includes('wipro')&&/wipro|विप्रो/.test(query))retain('wipro',rows);
  else if((refs.includes('about')&&refs.includes('cv'))||key==='about')retain('profile',rows);
 }
 if(identity&&!social&&rows.some(r=>r.refs?.length))rows.unshift(msg(tr('I’m RG Intelligence, Rajesh’s portfolio guide.','मैं राजेश का पोर्टफोलियो गाइड RG Intelligence हूँ।','Main Rajesh ka portfolio guide RG Intelligence hoon.')));
 return present(rows);
}
function present(rows){
 if(rows.some(r=>r.lines.some(l=>/Infosys DCF|Infosys valuation|Infosys model|₹7 lakh|₹26.34|₹85.20|Infosys का DCF|Infosys ka DCF/i.test(l))))rows=[onlyProject()];
 $('section').hidden=$('aside').hidden=true;
 const box=document.createElement('article');
 box.lang=['en','hi','hi-Latn'][language];
 const lines=[...new Set(rows.flatMap(r=>r.lines))];
 if(lines.length>1&&lines.some(l=>l===unknown().lines[0]))lines.sort((a,b)=>Number(a===unknown().lines[0])-Number(b===unknown().lines[0]));
 for(const text of lines){
 const p=document.createElement('p');p.textContent=text;box.append(p);
 }
 for(const id of new Set(rows.flatMap(r=>r.refs)))addLink(box,id);
 for(const [id,label] of rows.flatMap(r=>r.choices||[])){
 const b=document.createElement('button');b.textContent=label;
 b.onclick=()=>{if(busy)return;submitQuestion('',id);box.querySelectorAll('button').forEach(el=>el.remove());input.focus()};box.append(b);
 }
 log.append(box);
 while(log.childElementCount>20)log.firstElementChild.remove();
 main.scrollTop+=(box.previousElementSibling||box).getBoundingClientRect().top-main.getBoundingClientRect().top;
}
function clear(){
 session++;studyBook='';lessonIndex=0;documentCache.clear();activeDoc="";recentProjects=[];
 thread=null;recentTerms=[];topic='';misses=language=0;last=[];log.replaceChildren();input.value='';input.rows=1;busy=false;pending.hidden=true;syncSend();
 $('section').hidden=$('aside').hidden=false;main.scrollTop=0;
}
root.querySelectorAll('aside button').forEach((b,i)=>b.onclick=()=>{submitQuestion('', ['wipro','education','contact'][i]);input.focus()});
input.oninput=()=>{syncSend();input.rows=1;input.rows=Math.min(4,Math.max(1,Math.round((input.scrollHeight-16)/22)))};
input.onkeydown=e=>{
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('form').requestSubmit()}
};
$('form').onsubmit=e=>{
 e.preventDefault();
 const raw=input.value.trim();if(!raw||busy)return;
 input.value='';input.rows=1;submitQuestion(raw);input.focus();
};
function fit(){
 if(!dialog.open)return;
 const view=window.visualViewport;
 if(view){
 dialog.style.maxHeight=Math.max(150,view.height-12)+'px';
 dialog.style.bottom=Math.max(innerWidth>520?12:0,innerHeight-view.height-view.offsetTop)+'px';
 }
}
$('#launch').onclick=()=>{if(typeof rgData==='function')rgData().catch(()=>{});clear();dialog.showModal();fit()};
window.visualViewport?.addEventListener('resize',fit);
$('#reset').onclick=()=>{clear();input.focus()};
$('#close').onclick=()=>dialog.close();
dialog.onclose=clear;
})();
