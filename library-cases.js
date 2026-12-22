// Independent exercises. All inputs are hypothetical, never issuer disclosures.
(()=>{
const units={
cushion:'Margin of safety|estimated value per share|market price|d|A discount is only as reliable as the estimate behind it. Recalculate with a weaker scenario.',
pe:'Earnings multiple|share price|earnings per share|/|Determine whether the denominator includes a one-off gain or unusually high margins.',
yield:'Earnings yield|earnings per share|market price|%|Earnings belong to shareholders in accounting terms. Reinvestment may absorb the cash.',
book:'Price to book|share price|book value per share|/|Paying above book can make sense if equity earns high sustained returns. Look for impaired assets.',
debt:'Debt to equity|interest-bearing debt|equity|/|Debt magnifies the effect of weak demand. Check the next maturity and cash on hand.',
cover:'Interest coverage|operating profit|interest expense|/|A narrow buffer leaves less room for a decline in operating profit. Principal payments are separate.',
net:'Net debt|total debt|available cash|-|Restricted deposits cannot necessarily repay debt. Confirm that this cash is accessible.',
liquid:'Current ratio|current assets|current liabilities|/|Inventory can take time to sell. Read the ageing schedule before treating it as cash.',
recovery:'Residual asset value|estimated proceeds after selling costs|senior claims|-|Sale proceeds are uncertain. Check the order in which creditors get paid.',
growth:'Sales growth|prior sales|current sales|g|Break the change into price, units and acquisitions. Each driver has different implications.',
margin:'Operating margin|operating profit|sales|%|A higher price helps only if lost volume and costs do not absorb the gain.',
gross:'Gross margin|revenue|cost of goods sold|d|Compare input costs and product mix before crediting the brand for a margin change.',
turn:'Capital turnover|sales|average invested capital|/|An asset-light operation can generate more sales per rupee of capital. Check leases and outsourcing.',
roic:'Return on invested capital|after-tax operating profit|average invested capital|%|Compare the operating return with the cost of capital on the same basis.',
roe:'Return on equity|profit for common shareholders|average common equity|%|A buyback can shrink equity. Check leverage before calling an increase operational progress.',
reinvest:'Reinvestment rate|net reinvestment|after-tax operating profit|%|Growth needs funding. Estimate how much profit remains after supporting expansion.',
increment:'Incremental return|extra annual operating profit after tax|new capital deployed|%|Allow time for new projects to mature and isolate gains from existing operations.',
fcf:'Free cash flow to the firm|after-tax operating profit|net reinvestment|-|Net reinvestment includes capital spending less depreciation plus the increase in operating working capital.',
conversion:'Cash conversion|operating cash flow|net profit|%|One year can reflect collection timing. Compare several years and examine customer advances.',
accrual:'Accrual gap|net profit|operating cash flow|-|An unexplained positive gap deserves investigation. It is not proof of misconduct.',
days:'Collection days|average trade receivables|annual credit sales|t|Longer terms can boost reported sales today while delaying collections. Check overdue balances.',
stock:'Inventory days|average inventory|annual cost of goods sold|t|A seasonal build may be planned. Check later sales and write-downs.',
normal:'Normalised earnings|reported profit|after-tax disposal gain|-|Remove the one-time gain before comparing recurring earnings across periods.',
payout:'Dividend payout|common dividends|common earnings|%|An unusually high distribution may be difficult to repeat. Check cash after reinvestment.',
retain:'Retained profit|net earnings|dividends|-|Retaining money creates value only when management finds productive uses for it.',
shares:'Per-share earnings|profit in ₹ crore|weighted average shares in crore|/|Track the share count. A falling denominator can lift EPS even with flat profit.',
enterprise:'Enterprise to equity|enterprise value|net debt|-|This simplified bridge assumes no other claims or non-operating assets.',
multiple:'EV to EBITDA|enterprise value|EBITDA|/|EBITDA excludes the cost of maintaining productive assets. Compare capital intensity.',
spread:'Economic spread|return on invested capital (%)|cost of capital (%)|-|A positive spread on existing assets does not guarantee the same return on new projects.',
pv:'One-year present value|cash received next year|discount rate (%)|p|Match the rate to cash flow risk and currency. A higher required return reduces present value.',
perpetuity:'Stable cash flow|next annual free cash flow|discount rate (%)|v|This perpetuity assumes zero growth and constant risk. Check how sensitive it is to the rate.',
loss:'Drawdown|peak value|trough value|d|Losses and recoveries use different bases. A large fall needs a larger percentage recovery.',
weight:'Portfolio weight|holding value|portfolio value|%|Several small holdings can still share the same economic risk.',
impact:'Loss contribution|position weight (%)|fall in holding (%)|i|This isolates one position with other prices fixed. Correlated holdings can deepen losses.',
chance:'Probability-weighted upside|upside if successful (%)|success probability (%)|i|This is the positive contribution only. Subtract the probability-weighted downside for the full expectation.',
budget:'Budget variance|actual cost|budgeted cost|-|Positive means overspending under this convention. Adjust the budget for actual activity first.',
unit:'Contribution per unit|unit selling price|variable cost per unit|-|Contribution first pays fixed costs. It is not net profit.',
break:'Break-even volume|fixed costs in rupees|contribution per unit in rupees|/|At this volume the contribution covers fixed costs. Recheck capacity and sales mix.',
util:'Capacity utilisation|units produced|available capacity in units|%|A busy factory may be filling inventory. Match production with dispatches.',
mix:'Sales concentration|largest segment sales|total sales|%|A concentrated revenue base can be efficient but leaves the firm exposed to one demand cycle.',
retention:'Customer retention|opening customers|customers lost|d|Exclude new sign-ups. Retaining users through discounts may reduce contribution.',
runway:'Cash runway|available cash|monthly net cash burn|/|A constant burn assumption ignores lumpy payments and changes in demand.',
}
const cases=`The Intelligent Investor|Benjamin Graham|Defensive investing|ITC|A stable product can still be an expensive stock. Start with a conservative earnings base.|How much of reported profit could be distributed after maintenance spending?|cushion yield payout cover normal loss
Security Analysis|Benjamin Graham & David Dodd|Credit analysis|Tata Steel|A lender depends on cash in a downturn. A shareholder receives the residual after senior claims.|Which assets would still cover debt if steel demand weakened?|liquid net cover recovery book debt
One Up on Wall Street|Peter Lynch, with John Rothchild|Growth research|Trent|A crowded store is a lead. Follow the money from checkout to stockroom and new locations.|How would you separate new-store sales from growth at existing stores?|growth stock gross turn increment pe
The Warren Buffett Way|Robert G. Hagstrom|Business quality|Titan|A trusted brand can reduce customer hesitation. Look for evidence that the benefit survives reinvestment.|Would the next store earn as much as the existing network?|gross margin roe reinvest increment cushion
The Dhandho Investor|Mohnish Pabrai|Downside risk|IndiGo|Work backwards from a weak travel season. Compare the cash needed to survive with the upside from recovery.|Which fixed commitments continue when aircraft fly fewer hours?|unit break runway chance impact cushion
Financial Shenanigans|Howard Schilit, Jeremy Perler & Yoni Engelhart|Earnings quality|Wipro|Trace a hypothetical contract from invoice to cash. A mismatch is a question to investigate, not an allegation.|What would you check if invoiced revenue grew faster than customer receipts?|growth days conversion accrual normal fcf
Valuation|Tim Koller, Marc Goedhart & David Wessels|Enterprise value|Larsen & Toubro|A large order book can require substantial funding. Trace operating returns through to equity value.|How would later client payments affect the value of a new project?|roic spread reinvest fcf perpetuity enterprise
The Essays of Warren Buffett|Warren Buffett, edited by Lawrence A. Cunningham|Capital allocation|Bajaj Auto|Read the annual letter as a record of decisions. Compare retained earnings with what owners received per share.|What evidence would favour a buyback over a new production line?|retain increment shares payout roe yield
Coffee Can Investing|Saurabh Mukherjea, Rakshit Ranjan & Pranab Uniyal|Long-term investing|Asian Paints|A dealer network can take years to build. Test whether convenient replenishment also produces durable returns.|Would faster delivery reduce stock at dealers while increasing inventory at the manufacturer?|growth stock days turn roic spread
The Little Book of Valuation|Aswath Damodaran|Valuation basics|Infosys|Compare the price of a business with the cash it could generate. Use a multiple as a cross-check.|Which assumption matters more to your estimate, margins or the required return?|margin fcf pv perpetuity enterprise pe
Quality of Earnings|Thornton L. O’Glove|Accounting signals|Maruti Suzuki|An accounting estimate can shift reported profit across periods. Reconcile the income statement with cash and inventory.|Do dispatches, retail demand and collections point in the same direction?|stock days accrual normal conversion gross
The Most Important Thing|Howard Marks|Market cycles|Hindalco|An attractive recent return can hide exposure to a commodity cycle. Consider the price paid for peak earnings.|What if current operating profits reflect a temporary metal price spike?|margin cover pe weight impact loss
Expectations Investing|Alfred Rappaport & Michael J. Mauboussin|Market expectations|Avenue Supermarts|Treat the share price as a set of assumptions to test. Estimate the operating performance necessary to support them.|Could the current store network support the sales implied by a bullish scenario?|growth turn increment reinvest multiple perpetuity
The Outsiders|William N. Thorndike Jr.|Management decisions|Mahindra & Mahindra|Compare the cash management kept with the earnings created for each owner. Separate expansion from financial engineering.|Which business division should receive the next rupee of investment and why?|mix retain debt increment shares roic
The Goal|Eliyahu M. Goldratt & Jeff Cox|Operations and FP&A|Tata Motors|A plant can keep everyone busy while finished deliveries stall. Find the step that limits total output.|If final assembly is constrained, would extra parts production improve deliveries?|util unit break stock budget turn
The Five Rules for Successful Stock Investing|Pat Dorsey|Competitive advantage|HDFC Life|Customer loyalty matters only when the firm earns enough to serve and retain those customers. Compare cohorts over time.|How would you test whether renewals reflect trust, distribution reach or switching costs?|retention growth mix margin roe book`
const round=x=>Number(x.toFixed(2))
const calc={
'/':['A ÷ B',(a,b)=>a/b],'%':['A ÷ B × 100',(a,b)=>a/b*100],d:['(A − B) ÷ A × 100',(a,b)=>(a-b)/a*100],
g:['(B − A) ÷ A × 100',(a,b)=>(b-a)/a*100],'-':['A − B',(a,b)=>a-b],t:['A ÷ B × 365',(a,b)=>a/b*365],
p:['A ÷ (1 + B/100)',(a,b)=>a/(1+b/100)],v:['A ÷ (B/100)',(a,b)=>a*100/b],i:['A × B ÷ 100',(a,b)=>a*b/100]
}
const inputs={
pe:[360,20],yield:[12,200],book:[180,120],debt:[40,100],cover:[80,10],net:[300,60],liquid:[150,100],recovery:[120,95],growth:[100,120],margin:[18,100],gross:[100,65],turn:[240,100],roic:[25,150],roe:[16,100],reinvest:[35,100],increment:[18,120],fcf:[95,40],conversion:[90,100],accrual:[100,72],days:[40,365],stock:[65,365],normal:[145,30],payout:[30,100],retain:[120,25],shares:[240,30],enterprise:[900,140],multiple:[840,70],spread:[17,11],pv:[110,10],perpetuity:[50,10],loss:[100,75],weight:[15,150],impact:[10,30],chance:[40,60],budget:[125,100],unit:[210,110],break:[90000,90],util:[800,1000],mix:[45,100],retention:[100,14],runway:[240,20],cushion:[200,140]}
const drills=[
'Compare segment cash needs before and after capital spending. Separate recurring operations from asset sales.',
'Build a creditor waterfall. Apply a larger haircut to specialised furnaces than to cash and explain the difference.',
'Track a fixed group of stores. Compare their sales with total chain growth and reconcile the gap to openings and closures.',
'Compare mature stores with new stores after rent, inventory funding and initial discounts. Give each group the same ramp-up period.',
'List aircraft rentals and minimum staffing separately from fuel. Estimate the bookings needed to cover the fixed portion.',
'Reconcile trade receivables and unbilled balances with contract terms. Look for evidence of payment after year-end.',
'Move one milestone receipt back a year. Discount both dates using the same rate and explain the difference.',
'Compare repurchases below estimated value with returns on the plant. Include a downside scenario for volumes.',
'Map stock held at the factory, depot and shop. Compare days of stock with order fill rates during peak season.',
'Run two separate tests. Change operating margin by one point, then restore it and change the discount rate by one point.',
'Compare wholesale shipments with registrations over a quarter. Allow for festive stocking and time in transit.',
'Replace peak profit with a cycle average. Recalculate interest coverage and the earnings multiple at the same share price.',
'Work backwards from required sales to sales per square foot. Test the result against a mature store cohort.',
'Rank divisions by incremental return, then check whether exceptional gains or shared assets distort the ranking.',
'Compare work in progress with completed vehicles per shift. Extra parts create value only when the bottleneck can use them.',
'Compare persistency for similar policies at the same month of renewal. Separate channel mix from cohort effects.'
]
const uses={}
cases.split('\n').forEach((line,h)=>{
const [t,au,topic,co,why,ask,keys]=line.split('|'),passages=[]
const rows=keys.split(' ').map((key,j)=>{
const [title,A,B,op,idea]=units[key].split('|'),[formula,fn]=calc[op]
const [base,b]=inputs[key],prior=uses[key]||0
uses[key]=prior+1
const a=base+prior*(key==='break'?900:key==='util'?10:1)
const unit=({break:' units',runway:' months',spread:' percentage points',shares:' ₹ per share',unit:' ₹ per unit',impact:' percentage points',chance:' percentage points'})[key]||(({'/':'×',t:' days','-':'',v:'',p:''})[op]??'%')
const format=x=>round(x)+unit
const result=format(fn(a,b)),adjusted=b+(key==='break'?10:Math.ceil(b*.1)),answer=format(fn(a,adjusted))
const alt=[result,format(fn(a,adjusted)*1.15+1)],pos=(h+j*2)%3
alt.splice(pos,0,answer)
passages.push(idea)
return [title,'For this exercise, A is '+A+' and B is '+B+'. Use consistent monetary units and round only the final result to two decimals where needed.',title+' = '+formula,
'Practice case for '+co+' (invented figures). Calculate '+title.toLowerCase()+' when '+A+' = '+a+' and '+B+' = '+b+'.',
formula.replace('A',a).replace('B',b)+' = '+result+'. '+idea,
'Keep '+A+' at '+a+'. If '+B+' changes to '+adjusted+', what is the new '+title.toLowerCase()+'?',alt.join(';'),String(pos),formula.replace('A',a).replace('B',adjusted)+' = '+answer+'. Compare this with the original '+result+'.']
})
window.financeGuides.push({drill:drills[h],t,au,topic,co,why,ask,rows,passages,tips:rows.filter((_,j)=>j%2===0).map(r=>r[0]),level:[1,6,12].includes(h)?'Advanced':'Applied',url:'https://books.google.com/books?q='+encodeURIComponent(t+' '+au)})
})
})()
