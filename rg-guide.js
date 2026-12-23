/* RG Intelligence | Finance 360° — one deferred script, no dependencies. */
(() => {
'use strict';
if (document.getElementById('rg-assist')) return;
const host = document.createElement('div');
host.id = 'rg-assist';
document.body.append(host);
const root = host.attachShadow({mode:'open'});
// Only static markup enters innerHTML. Visitor text is neither echoed nor saved.
root.innerHTML = `
<style>
:host{all:initial;color-scheme:dark;font:15px/1.5 system-ui,sans-serif;--gold:#f2d293;--edge:#32495d;--ink:#f4f7fa}
*{box-sizing:border-box}
button,input,a{font:inherit;color:inherit}
button,a{cursor:pointer;touch-action:manipulation}
button{background:transparent;border:1px solid var(--edge);border-radius:12px;padding:9px 12px;font-weight:600}
button:hover,a:hover{background:#264259}
:focus-visible{outline:3px solid #85dbdc;outline-offset:2px}
#launch{position:fixed;z-index:98;bottom:22px;right:20px;border-radius:40px;color:var(--ink);background:#102637;border:1px solid #c8ac77;padding:11px 18px;box-shadow:0 6px 24px #0004;display:flex;gap:10px;align-items:center}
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
@media(max-width:1050px){#launch{bottom:calc(78px + env(safe-area-inset-bottom));right:12px}}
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
\nsection:not([hidden])~aside{padding-top:12px}textarea::placeholder{font-size:13px}\n</style>
<button id="launch" aria-haspopup="dialog" aria-controls="guide"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 3h14q3 0 3 3v10q0 3-3 3H9l-6 4V6q0-3 2-3Z M7 9h11M7 13h7"/></svg>Ask RG</button>
<dialog id="guide" aria-labelledby="title">
<header><div><small>FINANCE 360°</small><strong id="title">RG Intelligence</strong></div><button id="close" aria-label="Close guide">×</button></header>
<main><section><small>WELCOME</small><h2>How can I help?</h2><p>Your guide to Rajesh Gautom’s professional portfolio.</p></section>
<aside aria-label="Quick questions">
<button>View Financial Modeling &amp; DCF Projects</button>
<button>Summarize MBA &amp; ACCA Qualifications</button>
<button>How to Contact Rajesh</button>
</aside><div role="log" aria-live="polite" aria-relevant="additions"></div></main>
<footer><form autocomplete="off"><textarea rows="1" maxlength="4200" aria-label="Your question" placeholder="Ask Rajesh’s guide or paste a JD…" required spellcheck="false"></textarea><button aria-label="Send question">↑</button></form>
<span>English · हिन्दी · Hinglish</span><button id="reset">New chat</button></footer>
</dialog>`;
const $ = s => root.querySelector(s);
const dialog = $('dialog'), input = $('textarea'), log = $('[role=log]');
let language = 0;
const tr = (...variants) => variants[language];
const read = selector => (document.querySelector(selector)?.textContent || '').replace(/\s+/g,' ').trim();
const links = {
 request:['#request-project','Request files','फ़ाइल माँगें'],brief:['./wipro-brief.html','Research brief','शोध सार'],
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
 const [url,en,hi] = links[key];
 if(url.startsWith('#') ? !document.querySelector(url) : !document.querySelector('a[href="'+url+'"]')) return;
 const a = document.createElement('a');
 a.href=url;
 if(/\.(pdf|xlsx)$/i.test(url))a.download='';
 a.textContent=(language===1 && hi ? hi : en)+' ↗';
 if(key==='linkedin'){a.target='_blank';a.rel='noopener noreferrer'}
 a.onclick=()=>dialog.close();
 box.append(a);
}
// Only translations of supported public facts are eligible. No arbitrary DOM text is returned.
// Each record needs its own source checks. Unsupported or changed facts fall back to links.
function answer(key){
 const about=read('#professional-summary'), education=read('#about .education-list'), acca=read('#acca-exemptions');
 const tools=read('#about .profile-grid'), desk=read('#desk'), model=read('#dcf-sample'), fpa=read('#fpa-sample');
 const mba=about.includes('I’m pursuing an MBA in International Finance at Vivekananda Global University.') && education.includes('MBA in International Finance (Integrated with ACCA) Vivekananda Global University · Expected 2028');
 const profile=about.includes('I’m based in Bengaluru and available immediately for entry-level roles in equity research, valuation, FP&A and corporate finance.');
 const dcf=model.includes('Discount rate') && model.includes('Terminal growth') && model.includes('Infosys · Discounted cash flow') && model.includes('The model assumes 6% annual growth for five years, year-end discounting, and a perpetual-growth terminal value.');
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
 case 'access':return entry(W.includes('Google sign-in is required'),'brief request','Read the public brief now. The full report and workbook require a Google sign-in and Rajesh’s approval.','सारांश अभी पढ़ें। पूरी रिपोर्ट और वर्कबुक के लिए Google साइन-इन और राजेश की स्वीकृति चाहिए।','Brief abhi padh sakte hain. Full report aur workbook ke liye Google sign-in aur Rajesh ki approval chahiye.');
 case 'base':return entry(base,'dcf sheet','Infosys base case uses a discount rate of '+rate+' and '+terminal+' perpetual growth. Modelled present value is '+pv+'.','इन्फोसिस के मूल अनुमान में डिस्काउंट दर '+rate+', स्थायी वृद्धि '+terminal+' और वर्तमान मूल्य '+pv+' है।','Infosys base case mein discount rate '+rate+', terminal growth '+terminal+' aur present value '+pv+' hai.');
 case 'growth':return entry(growth,'dcf','The Infosys DCF assumes '+growth+' annual cash-flow growth for five years.','इन्फोसिस DCF में पाँच साल तक '+growth+' वार्षिक कैश फ्लो वृद्धि मानी गई है।','Infosys DCF mein 5 saal ke liye '+growth+' annual cash flow growth maani hai.');
 case 'limits':return entry(model.includes('does not adjust for net debt'),'dcf','This educational model omits net debt and non-operating asset adjustments. It gives no per-share target.','इस मॉडल में शुद्ध ऋण और गैर-परिचालन संपत्ति का समायोजन नहीं है। प्रति शेयर लक्ष्य नहीं दिया गया है।','Is model mein net debt aur non-operating assets adjust nahi kiye. Per-share target nahi diya gaya.');
 case 'forecast':{
 const x=pick(fpa,/operating profit is (₹[\d.]+ lakh)/);
 return entry(x,'fpa plan','Illustrative next-quarter operating profit forecast · '+x,'अभ्यास में अगली तिमाही का अनुमानित परिचालन लाभ · '+x,'Practice case mein agli quarter ka operating profit estimate · '+x)}
 case 'returns':return entry(npv&&irr&&required,'excel','Equipment appraisal at '+required+' required return · NPV '+npv+' · IRR '+irr,'उपकरण निवेश में अपेक्षित रिटर्न '+required+' · NPV '+npv+' · IRR '+irr,'Equipment investment ka required return '+required+' · NPV '+npv+' · IRR '+irr);
 case 'hedge':return entry(F.includes('85.20')&&F.includes('100,000')&&F.includes('90 days'),'fx','The example covers a USD 100,000 receipt in 90 days at an assumed forward rate of ₹85.20 per USD.','उदाहरण में 90 दिन बाद मिलने वाले USD 100,000 के लिए ₹85.20 प्रति डॉलर की फॉरवर्ड दर मानी है।','Example mein 90 din baad USD 100,000 milne hain. Forward rate ₹85.20 per USD maana hai.');
 case 'cert':{
 const list=publicTitles('#certifications h3').slice(0,12).join(' · ');
 return entry(list,'cert','Selected course credentials\n'+list,'चुनिंदा कोर्स प्रमाणपत्र\n'+list,'Kuch course certificates\n'+list)}
 case 'books':case 'notes':case 'directory':case 'interview':{
 const caption={books:['Open the finance library to choose a book and lesson.','किताब और पाठ चुनने के लिए लाइब्रेरी खोलें।','Book aur lesson ke liye library kholiye.'],notes:['Explore Rajesh’s public finance notes.','राजेश के सार्वजनिक फाइनेंस नोट्स देखें।','Rajesh ke public finance notes dekhiye.'],directory:['Browse companies and sectors. A saved company may still be awaiting research.','कंपनियाँ और सेक्टर देखें। सूची में होने का अर्थ शोध पूरा होना नहीं है।','Companies aur sectors dekhiye. Saved company ka research pending bhi ho sakta hai.'],interview:['Choose a role for 500 interview questions with answers.','500 सवाल और जवाब देखने के लिए एक भूमिका चुनें।','500 interview questions aur answers ke liye role chuniye.']};
 return entry(key==='interview'?read('#learn').includes('500 questions'):document.querySelector(links[key][0]),key,...caption[key])}
 }

 switch(key){
 case 'about':
 case 'roles':
 title='Rajesh Gautom';
 fact(key==='about' && mba,'Rajesh is pursuing an MBA in International Finance at Vivekananda Global University, expected in 2028.','राजेश विवेकानंद ग्लोबल यूनिवर्सिटी से इंटरनेशनल फाइनेंस में MBA कर रहे हैं। पढ़ाई 2028 में पूरी होने की उम्मीद है।','Rajesh Vivekananda Global University se International Finance mein MBA kar rahe hain. Completion 2028 mein expected hai.');
 fact(profile,'Based in Bengaluru, he is available immediately for entry-level roles in equity research, valuation, FP&A and corporate finance.','वे बेंगलुरु में हैं और इक्विटी रिसर्च, वैल्यूएशन, FP&A और कॉर्पोरेट फाइनेंस में शुरुआती भूमिकाओं के लिए तुरंत उपलब्ध हैं।','Woh Bengaluru mein hain aur equity research, valuation, FP&A aur corporate finance ke entry-level roles ke liye turant available hain.');
 refs.push('about','roles','cv');break;
 case 'education':
 case 'bba':
 title=tr('Education','पढ़ाई','Padhai');
 if(key==='education'){
 fact(mba,'The ACCA-integrated MBA in International Finance at Vivekananda Global University is expected to finish in 2028.','विवेकानंद ग्लोबल यूनिवर्सिटी में ACCA से जुड़ा इंटरनेशनल फाइनेंस MBA 2028 में पूरा होने की उम्मीद है।','Vivekananda Global University ka ACCA-integrated MBA in International Finance 2028 mein complete hone ki ummeed hai.');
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
 show('dcf',dcf,'Infosys DCF uses a 6% annual growth assumption for five years. Change the discount rate and terminal growth to test the valuation.','इन्फोसिस DCF में पाँच साल के लिए सालाना 6% वृद्धि मानी गई है। डिस्काउंट रेट और टर्मिनल ग्रोथ बदलकर असर देखें।','Infosys DCF mein 5 saal ke liye 6% annual growth maani gayi hai. Discount rate aur terminal growth badal kar valuation check karein.');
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
 fact(document.querySelector('a[href="cv.html"]'),'Open the CV linked in the portfolio footer.','पोर्टफोलियो के अंत में दिया गया CV खोलें।','Portfolio ke footer se CV kholiye.');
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
 ['equity','Equity Research',/equity research|\ber\b|इक्विटी/,'wipro'],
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
 const fixes={edu:'education',qual:'qualification',loc:'location',np:'notice period',doj:'joining',exp:'experience',proj:'projects',sal:'salary',yr:'year',yrs:'years',resumee:'resume',wipor:'wipro',infosis:'infosys',modling:'modeling',finacial:'financial',valution:'valuation',educaton:'education',experiance:'experience',contct:'contact',certifcate:'certificate',bengluru:'bengaluru',cvv:'cv'};
 const words='education qualification experience internship projects modelling modeling financial valuation certificate contact resume infosys wipro skills excel graduation research availability analysis'.split(' ');
 const near=(a,b)=>{
 if(Math.abs(a.length-b.length)>1)return false;
 let i=0;while(i<a.length&&a[i]===b[i])i++;
 return a.length===b.length ? a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)) : a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
 };
 return q.normalize('NFKC').toLowerCase().replace(/[’']/g,'').replace(/\b[a-z]+\b/g,w=>Object.hasOwn(fixes,w)?fixes[w]:w.length>=5&&!words.includes(w)?words.find(x=>near(w,x))||w:w).replace(/\s+/g,' ').trim();
}
const groups={wipro:'peers sales ai method finding source scope access wipro',dcf:'dcf growth base limits',fpa:'fpa forecast',excel:'returns excel',fx:'hedge fx'};
function record(key){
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
 if(/nism|sebi/.test(q)&&read('#certifications').includes('National Financial Literacy Quiz'))return [msg(tr('The portfolio lists college-round participation in the NISM & SEBI National Financial Literacy Quiz 2026. This does not confirm a NISM professional certification.','यह NISM और SEBI के 2026 क्विज़ के कॉलेज राउंड में भागीदारी है। पेशेवर प्रमाणन की पुष्टि नहीं है।','2026 NISM aur SEBI quiz ke college round mein participation tha. Professional certification confirm nahi hai.'),['cert'])];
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
 misses++;
 return [msg(misses===1?tr('Could you please rephrase that so I can better understand your question?','क्या आप अपना सवाल दूसरे शब्दों में पूछ सकते हैं?','Kya aap apna sawaal thoda alag tarah se poochh sakte hain?'):tr('Thanks for your patience. I can only check Rajesh’s public portfolio. Could you name the project or skill you mean?','धन्यवाद। मैं केवल राजेश का सार्वजनिक पोर्टफोलियो देख सकता हूँ। कृपया प्रोजेक्ट या कौशल का नाम बताएँ।','Shukriya. Main sirf Rajesh ka public portfolio dekh sakta hoon. Project ya skill ka naam bata sakte hain?'))];
 }
 misses=0;last=[...keys];output.push(...last.map(record));
 if(role&&!practice&&!cv&&/hiring|hire|fit|analyst|position|role|suitable/.test(q)){
 const row=record(role[3]);row.refs.push('cv'+role[0]);output.push(row);
 }
 return output;
}

const main=$('main');
function render(q,key){
 const rows=reply(q,key);
 $('section').hidden=$('aside').hidden=true;
 const box=document.createElement('article');
 box.lang=['en','hi','hi-Latn'][language];
 const short=/briefly|shorter|short answer|one line|in brief|संक्षेप/.test(q.toLowerCase());
 const lines=[...new Set(rows.flatMap(r=>r.lines))];
 if(lines.length>1&&lines.some(l=>l===unknown().lines[0]))lines.sort((a,b)=>Number(a===unknown().lines[0])-Number(b===unknown().lines[0]));
 for(const text of short?lines.slice(0,1):lines){
 const p=document.createElement('p');p.textContent=text;box.append(p);
 }
 for(const id of new Set(rows.flatMap(r=>r.refs)))addLink(box,id);
 for(const [id,label] of rows.flatMap(r=>r.choices||[])){
 const b=document.createElement('button');b.textContent=label;
 b.onclick=()=>{box.querySelectorAll('button').forEach(el=>el.remove());render('',id);input.focus()};box.append(b);
 }
 log.append(box);
 while(log.childElementCount>10)log.firstElementChild.remove();
 main.scrollTop+=box.getBoundingClientRect().top-main.getBoundingClientRect().top;
}
function clear(){
 topic='';misses=language=0;last=[];log.replaceChildren();input.value='';input.rows=1;
 $('section').hidden=$('aside').hidden=false;main.scrollTop=0;
}
root.querySelectorAll('aside button').forEach((b,i)=>b.onclick=()=>{render('', ['models','education','contact'][i]);input.focus()});
input.oninput=()=>{input.rows=1;input.rows=Math.min(4,Math.max(1,Math.round((input.scrollHeight-16)/22)))};
input.onkeydown=e=>{
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('form').requestSubmit()}
};
$('form').onsubmit=e=>{
 e.preventDefault();
 const raw=input.value.trim();if(!raw)return;
 input.value='';input.rows=1;render(raw);input.focus();
};
function fit(){
 if(!dialog.open)return;
 const view=window.visualViewport;
 if(view){
 dialog.style.maxHeight=Math.max(150,view.height-12)+'px';
 dialog.style.bottom=Math.max(innerWidth>520?12:0,innerHeight-view.height-view.offsetTop)+'px';
 }
}
$('#launch').onclick=()=>{clear();dialog.showModal();fit()};
window.visualViewport?.addEventListener('resize',fit);
$('#reset').onclick=()=>{clear();input.focus()};
$('#close').onclick=()=>dialog.close();
dialog.onclose=clear;
})();
