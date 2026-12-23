/* RJ Intelligence | Finance 360° — one deferred script, no dependencies. */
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
dialog{position:fixed;inset:auto 20px 20px auto;margin:0;padding:0;width:min(450px,94vw);max-width:100vw;height:min(675px,94dvh);max-height:100dvh;border:1px solid #466277;border-radius:22px;color:var(--ink);background:#0a1927;box-shadow:0 20px 75px #0006;overflow:hidden}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:#03101d80}
header,form{display:flex;align-items:center;gap:10px}
header{background:linear-gradient(112deg,#17444b,#112439);padding:16px 20px;border-bottom:1px solid var(--edge)}
header div{flex:1}small{display:block;color:var(--gold);font-size:10px;letter-spacing:1.8px;font-weight:700}
strong,h2{font:normal 24px/1.25 Georgia,serif}
#close{font-size:23px;line-height:1;width:42px;height:42px;padding:0}
nav{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:12px 16px;border-bottom:1px solid var(--edge)}
nav button{font-size:13px;padding:9px 2px}
[aria-pressed=true],form button{background:var(--gold);border-color:transparent;color:#142433}
[aria-pressed=true]:hover,form button:hover{background:#ffe7b9}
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
</style>
<button id="launch" aria-haspopup="dialog" aria-controls="guide"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 3h14q3 0 3 3v10q0 3-3 3H9l-6 4V6q0-3 2-3Z M7 9h11M7 13h7"/></svg>Ask RJ</button>
<dialog id="guide" aria-labelledby="title">
<header><div><small>FINANCE 360° / PORTFOLIO GUIDE</small><strong id="title">RJ Intelligence</strong></div><button id="close" aria-label="Close guide">×</button></header>
<nav aria-label="Portfolio topics"><button>About Me</button><button>Finance Projects</button><button>Why Hire Me</button><button>Ask Anything</button></nav>
<main><div role="log" aria-live="polite" aria-relevant="additions"></div>
<aside aria-label="Quick questions">
<button>View Financial Modeling &amp; DCF Projects</button>
<button>Summarize MBA &amp; ACCA Qualifications</button>
<button>How to Contact Rajesh</button>
</aside></main>
<footer><form autocomplete="off"><input type="text" maxlength="240" aria-label="Your question" placeholder="Ask about Rajesh…" required spellcheck="false"><button>Ask</button></form>
<span>English · हिन्दी · Hinglish &nbsp; / &nbsp; Portfolio only</span></footer>
</dialog>`;
const $ = s => root.querySelector(s);
const dialog = $('dialog'), input = $('input'), log = $('[role=log]');
const tabs = [...root.querySelectorAll('nav button')];
let language = 0;
const tr = (...variants) => variants[language];
const read = selector => (document.querySelector(selector)?.textContent || '').replace(/\s+/g,' ').trim();
const links = {
 about:['#about','Education & skills','शिक्षा और कौशल'], acca:['#acca-exemptions','ACCA conditions','ACCA की शर्तें'],
 desk:['#desk','Research Desk','प्रोजेक्ट देखें'], dcf:['#dcf-sample','Infosys DCF'], fpa:['#fpa-sample','FP&A'],
 wipro:['#wipro-project','Wipro'], excel:['#excel-model','Excel model','एक्सेल मॉडल'], fx:['#fx-case-study','USD/INR'],
 paints:['#journal','Asian Paints'], cert:['#certifications','Certificates','प्रमाणपत्र'], roles:['#roles','Role fit','भूमिकाएँ'],
 contact:['#contact','Contact','संपर्क'], cv:['cv.html','CV'], linkedin:['https://in.linkedin.com/in/rajesh-gautom','LinkedIn']
};
function addLink(box,key){
 const [url,en,hi] = links[key];
 if(url.startsWith('#') ? !document.querySelector(url) : !document.querySelector('#contact a[href="'+url+'"]')) return;
 const a = document.createElement('a');
 a.href=url;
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
 const fallback=tr('I can only answer from this portfolio. I couldn’t confirm that detail. Try a project, qualification or contact option below.','मैं केवल इस पोर्टफोलियो की जानकारी बता सकता हूँ। इस बात की पुष्टि नहीं हुई। नीचे प्रोजेक्ट, पढ़ाई या संपर्क चुनें।','Main sirf portfolio ki jaankari de sakta hoon. Yeh detail confirm nahi hui. Neeche project, padhai ya contact chuniye.');
 const lines=[],refs=[];
 const fact=(ok,...variants)=>{if(ok)lines.push(tr(...variants))};
 let title=tr('Portfolio guide','पोर्टफोलियो गाइड','Portfolio guide');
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
 case 'cert':
 fact(document.querySelector('#certifications .credential-card'),'Review the certificates listed on this page.','इस पेज पर दिए गए प्रमाणपत्र देखें।','Is page par diye gaye certificates dekhiye.');
 refs.push('cert');break;
 case 'cv':
 fact(document.querySelector('#contact a[href="cv.html"]'),'Open the CV linked in the portfolio footer.','पोर्टफोलियो के अंत में दिया गया CV खोलें।','Portfolio ke footer se CV kholiye.');
 refs.push('cv','contact');break;
 case 'ask':
 fact(true,'What would you like to know about Rajesh? Ask about his studies, skills, availability or a specific project.','राजेश के बारे में क्या जानना चाहेंगे? पढ़ाई, कौशल, उपलब्धता या किसी प्रोजेक्ट पर सवाल पूछें।','Rajesh ke baare mein kya jaanna chahenge? Padhai, skills, availability ya kisi project par poochhiye.');
 break;
 default:refs.push('about','desk','contact');
 }
 const box=document.createElement('article');
 box.lang=['en','hi','hi-Latn'][language];
 const heading=document.createElement('h2');heading.textContent=title;box.append(heading);
 for(const line of lines.length ? lines : [fallback]){
 const p=document.createElement('p');p.textContent=line;box.append(p);
 }
 refs.forEach(k=>addLink(box,k));
 log.append(box);
 if(log.childElementCount>10)log.firstElementChild.remove();
 $('main').scrollTop=box.offsetTop-log.offsetTop;
}
function detect(q){
 if(/[\u0900-\u097f]/u.test(q))return 1;
 return /\b(aap\w*|apka|apki|apne|kya|kiya|kaise|kaisa|kaun|kon|kab|kahan|kaha|kyu|kyun|kyon|kis\w*|kitn\w*|hai\w*|hu|ho|tha|kar\w*|ka|ki|ke|ko|se|mein|mai|par|aur|bata\w*|bta\w*|dikh\w*|chahi\w*|chah\w*|samjh\w*|bhej\w*|dijiye|do na|padhai|naukri|mujhe|muje|mera|meri|unka|uska|uski|rahe|ghar|pata|sampark|namaste|dhanyavad)\b/.test(q)?2:0;
}
function classify(q){
 if(/phone|whats\s*app|mobile|address|contact|linkedin|mail|connect|reach (him|out|rajesh)|call|number|ghar|pata\b|sampark|where .*live|संपर्क|पता|फ़ोन|फोन|मोबाइल|नंबर|नम्बर|घर|लिंक्डइन|ईमेल|बात कर|(?:\d[\s()+.-]*){7}/.test(q))return 'contact';
 if(/salary|pay scale|current employer|married|\bage\b|birth|wife|family|password|private|internship|years? (of )?experience|stock price|capital of|weather|cricket|मौसम|वेतन|उम्र|जन्म|पासवर्ड|परिवार|शेयर भाव/.test(q))return '';
 if(/\b(cv|resume|résumé)\b|सीवी|रिज्यूमे/.test(q))return 'cv';
 if(/why (should .*|would .*|)hire|why .*hire|why rajesh|stand out|strength|role fit|suitable|ky\w* hire|hire .*ky|क्यों.*(चुन|हायर|रख)|हायर.*क्यों|खासियत/.test(q))return 'hire';
 if(/\bbba\b|बीबीए/.test(q))return 'bba';
 if(/mba|acca|educat|qualification|degree|studies|studying|university|exemption|padhai|academic|एमबीए|एसीसीए|पढ़ाई|शिक्षा|योग्यता|छूट/.test(q))return 'education';
 if(/certificat|credential|प्रमाणपत्र|सर्टिफिकेट/.test(q))return 'cert';
 if(/wipro|विप्रो/.test(q))return 'wipro';
 if(/asian paints?|एशियन पेंट/.test(q))return 'paints';
 if(/infosys|discounted cash|इंफोसिस|इन्फोसिस|डीसीएफ/.test(q))return 'dcf';
 if(/fp\s*(?:&|and|n)?\s*a\b|budget vs|variance|एफपी|बजट/.test(q))return 'fpa';
 if(/capital budget|appraisal|irr\b|\bnpv\b|excel model/.test(q))return 'excel';
 if(/hedging|usd.inr|forex|हेजिंग/.test(q))return 'fx';
 if(/modell?ing|financial models?|मॉडल/.test(q))return 'models';
 if(/\bdcf\b/.test(q))return 'dcf';
 if(/project|work samples?|case stud|portfolio work|प्रोजेक्ट|परियोजना/.test(q))return 'projects';
 if(/skills?|tools?|excel|power bi|कौशल|हुनर|स्किल|एक्सेल/.test(q))return 'tools';
 if(/available|availability|join|notice period|location|roles?|job|naukri|based|काम|उपलब्ध|नौकरी|शहर/.test(q))return 'roles';
 if(/^(hi|hello|hey|namaste|help|नमस्ते|हेलो|what can you do|who are you)[\s!?.]*$/.test(q))return 'ask';
 if(/about (me|him|rajesh|yourself)|who is rajesh|introduce rajesh|profile|rajesh .*?(kaun|kon|bare|baare)|राजेश.*(कौन|बारे|परिचय)|परिचय/.test(q))return 'about';
 return '';
}
function choose(i,key){
 tabs.forEach((t,j)=>t.setAttribute('aria-pressed',String(i===j)));
 if(i!==3 || key==='ask')log.replaceChildren();
 answer(key);
}
tabs.forEach((t,i)=>t.onclick=()=>choose(i,['about','projects','hire','ask'][i]));
root.querySelectorAll('aside button').forEach((b,i)=>b.onclick=()=>choose(3,['models','education','contact'][i]));
$('form').onsubmit=e=>{
 e.preventDefault();
 const q=input.value.trim().normalize('NFKC').toLowerCase();
 input.value='';
 if(!q)return;
 language=detect(q);
 choose(3,classify(q));
};
$('#launch').onclick=()=>{language=0;dialog.showModal();choose(0,'about')};
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{input.value='';log.replaceChildren()};
})();
