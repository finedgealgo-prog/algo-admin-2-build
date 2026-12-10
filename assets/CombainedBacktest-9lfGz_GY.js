import{r as x,j as e,P as q,d as U,n as Y}from"./index-D0eRFy5i.js";import{C as D}from"./react-apexcharts.min-gW7nRKmZ.js";import{P as W}from"./PageBreadCrumb-MW4gh8fe.js";import{S as G}from"./StatusToast-X80EaOh_.js";const I="https://scanner.finedgealgo.com/scanner".replace(/\/+$/,""),O=[{value:"nifty_50",label:"NIFTY 50"},{value:"nifty_100",label:"NIFTY 100"},{value:"nifty_200",label:"NIFTY 200"},{value:"nifty_500",label:"NIFTY 500"}],H=[{value:"weekly",label:"Weekly"},{value:"bi-weekly",label:"Bi-Weekly"},{value:"monthly",label:"Monthly"},{value:"bi-monthly",label:"Bi-Monthly"},{value:"quarterly",label:"Quarterly"}],J=[{value:"next_day",label:"Next Day"},{value:"previous_day",label:"Previous Day"}],X=[{value:"equal_weight",label:"Equal Weight"}],K=[{value:"supertrend_1_2_5",label:"SUPERTREND 1,2.5"}],Q=[{value:"half_portfolio",label:"Half Portfolio"},{value:"go_cash",label:"Go Cash"}],Z=[{value:"gold_bees",label:"Gold Bees"}],ee=[{key:"invested_capital",label:"Investment Capital",icon:"money"},{key:"final_capital",label:"Current Capital",icon:"money"},{key:"idle_cash",label:"Idle Cash",icon:"money"},{key:"total_return",label:"Total Return",icon:"money",suffix:"%"},{key:"win_rate_percent",label:"Win Rate(%)",icon:"trending_up",suffix:"%"},{key:"avg_winners_roi_percent",label:"Avg. Winners ROI(%)",icon:"bar_chart",suffix:"%"},{key:"avg_losers_roi_percent",label:"Avg. Losers ROI(%)",icon:"bar_chart",suffix:"%"},{key:"max_drawdown",label:"Max. DD(%)",icon:"bar_chart",suffix:"%"},{key:"gagr",label:"CAGR(%)",icon:"money",suffix:"%"},{key:"avg_trades_per_year",label:"Avg. trade per year",icon:"bar_chart"},{key:"risk_reward",label:"Risk To Reward",icon:"money"},{key:"biggest_winner_roi_percent",label:"Biggest Winner ROI(%)",icon:"money",suffix:"%"},{key:"biggest_loser_roi_percent",label:"Biggest Loser ROI(%)",icon:"money",suffix:"%"}];function P(){return new Date().toISOString().slice(0,10)}function E(t){return{strategy_name:`Strategy ${t+1}`,start_date:"2019-01-01",end_date:P(),regime_filter_status:!0,regime_filter:"supertrend_1_2_5",regime_filter_action:"go_cash",regime_filter_indexes:"nifty_500",uncorrelated_asset_status:!0,uncorrelated_asset_type:"gold_bees",uncorrelated_asset_allocation:"100",starting_capital:"300000",indexes:["nifty_50"],stock_price_min:"0",stock_price_max:"0",entry_rank:"12",exit_rank:"25",rebalance_frequency:"monthly",rebalance_date:"10",alternative_rebalance_day:"next_day",position_sizing:"equal_weight",formula:"((70% * 6 Month Volatility) + (20% * 3 Month Performance) + (10% * 1 Year Performance)) / 3 Month Volatility"}}function g(t,r=0){const l=Number(t);return Number.isFinite(l)?l:r}function j(t){return`₹${t.toLocaleString("en-IN",{maximumFractionDigits:2,minimumFractionDigits:2})}`}function ae(t){return t==="trending_up"?"trending":t==="bar_chart"?"chart":"money"}function ne(t){return{stock_price_min:Number(t.stock_price_min||0),stock_price_max:Number(t.stock_price_max||0),sectors:[],indexes:t.indexes,formula:t.formula,starting_capital:Number(t.starting_capital||0),entry_rank:Number(t.entry_rank||0),exit_rank:Number(t.exit_rank||0),rebalance_frequency:t.rebalance_frequency,rebalance_date:String(t.rebalance_date||10),alternative_rebalance_day:t.alternative_rebalance_day,position_sizing:t.position_sizing,strategy_name:t.strategy_name,start_date:t.start_date,end_date:t.end_date,regime_filter_status:t.regime_filter_status,regime_filter:t.regime_filter,regime_filter_action:t.regime_filter_action,regime_filter_indexes:t.regime_filter_indexes,uncorrelated_asset_status:t.uncorrelated_asset_status,uncorrelated_asset_type:t.uncorrelated_asset_type,uncorrelated_asset_allocation:Number(t.uncorrelated_asset_allocation||0),min_price:Number(t.stock_price_min||0)===0?null:Number(t.stock_price_min||0),max_price:Number(t.stock_price_max||0)===0?null:Number(t.stock_price_max||0)}}function te(t){return{index_name:t.indexes,sectors:[],min_price:Number(t.stock_price_min||0)===0?null:Number(t.stock_price_min||0),max_price:Number(t.stock_price_max||0)===0?null:Number(t.stock_price_max||0),top_n:Number(t.entry_rank||0),total_capital:Number(t.starting_capital||0),score_date:P(),formula:t.formula}}function y(t,r){return g(t==null?void 0:t[r],0)}function ie(t){const r=t.reduce((c,u)=>c+y(u.result.metrics,"invested_capital"),0),l=t.reduce((c,u)=>c+y(u.result.metrics,"final_capital"),0),o=t.reduce((c,u)=>c+y(u.result.metrics,"idle_cash"),0),b=r>0?(l-r)/r*100:0,d=c=>t.length?t.reduce((u,s)=>u+y(s.result.metrics,c),0)/t.length:0,h=c=>t.length?Math.max(...t.map(u=>y(u.result.metrics,c))):0,v=c=>t.length?Math.min(...t.map(u=>y(u.result.metrics,c))):0;return{invested_capital:r,final_capital:l,idle_cash:o,total_return:b,win_rate_percent:d("win_rate_percent"),avg_winners_roi_percent:d("avg_winners_roi_percent"),avg_losers_roi_percent:d("avg_losers_roi_percent"),max_drawdown:h("max_drawdown"),gagr:d("gagr"),avg_trades_per_year:t.reduce((c,u)=>c+y(u.result.metrics,"avg_trades_per_year"),0),risk_reward:d("risk_reward"),biggest_winner_roi_percent:h("biggest_winner_roi_percent"),biggest_loser_roi_percent:v("biggest_loser_roi_percent")}}function re(t){const r=new Map;return t.forEach(l=>{(l.result.equity_curve_json||[]).forEach(o=>{const b=r.get(o.date)||{date:o.date,portfolio:0,index:0};b.portfolio+=g(o.portfolio,0),b.index+=g(o.index,0),r.set(o.date,b)})}),[...r.values()].sort((l,o)=>l.date.localeCompare(o.date))}function le(t){const r=new Map;return(t||[]).forEach(l=>{const o=String(l.month||"").slice(0,4)||"Unknown";r.set(o,[...r.get(o)||[],l])}),[...r.entries()].map(([l,o])=>({year:l,items:o}))}function R(t){return(t||[]).map((r,l)=>{const o=String(r.month_name||r.month||r.label||`Month ${l+1}`),b=String(r.year||r.end_date||r.start_date||"").slice(0,4)||"Unknown",d=g(r.portfolio_start_value??r.start_value??r.Start_Value,0),h=g(r.portfolio_end_value??r.end_value??r.End_Value,0),v=g(r.pnl_rupee??r.MonthPnL??h-d,h-d),c=g(r.portfolio_roi??r.Monthly_ROI_Pct??r.roi_pct,0);return{monthLabel:o,year:b,startValue:d,endValue:h,pnl:v,roi:c}})}function oe(t){const r=new Map;return t.forEach(l=>{R(l.result.monthly_final_json).forEach(o=>{const b=`${o.year}-${o.monthLabel}`,d=r.get(b)||{...o,startValue:0,endValue:0,pnl:0,roi:0};d.startValue+=o.startValue,d.endValue+=o.endValue,d.pnl+=o.pnl,r.set(b,d)})}),[...r.values()].map(l=>({...l,roi:l.startValue>0?l.pnl/l.startValue*100:0}))}function se({open:t}){return e.jsx("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M6 8l4 4 4-4",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function ce({label:t,options:r,value:l,onChange:o}){const[b,d]=x.useState(!1),h=r.filter(s=>l.includes(s.value)).map(s=>s.label),v=h.length?`${h.slice(0,2).join(", ")}${h.length>2?` +${h.length-2}`:""}`:"Select Index",c=r.length>0&&l.length===r.length,u=s=>{o(l.includes(s)?l.filter(S=>S!==s):[...l,s])};return e.jsxs("div",{className:`combined-multi ${b?"open":""}`,children:[e.jsx("label",{children:t}),e.jsxs("button",{type:"button",className:"combined-multi-trigger",onClick:()=>d(s=>!s),children:[e.jsx("span",{children:v}),e.jsx(se,{open:b})]}),b?e.jsxs("div",{className:"combined-multi-panel",children:[e.jsxs("label",{className:`combined-multi-option sticky ${c?"selected":""}`,children:[e.jsx("input",{type:"checkbox",checked:c,onChange:()=>o(c?[]:r.map(s=>s.value))}),e.jsx("span",{children:"Select All"})]}),e.jsx("div",{className:"combined-multi-list",children:r.map(s=>e.jsxs("label",{className:`combined-multi-option ${l.includes(s.value)?"selected":""}`,children:[e.jsx("input",{type:"checkbox",checked:l.includes(s.value),onChange:()=>u(s.value)}),e.jsx("span",{children:s.label})]},s.value))})]}):null]})}function xe(){const[t,r]=x.useState([E(0)]),[l,o]=x.useState("strategy-1"),[b,d]=x.useState(null),[h,v]=x.useState(!1),[c,u]=x.useState(null),[s,S]=x.useState([]),N=(n,i)=>{d({id:Date.now(),variant:n,message:i})},m=(n,i,a)=>{r(f=>f.map((_,V)=>V===n?{..._,[i]:a}:_))},z=()=>{r(n=>[...n,E(n.length)])},C=x.useMemo(()=>{var n;return s.length<2?null:{strategyLabel:"Combained",result:{metrics:ie(s),monthly_roi:((n=s[0])==null?void 0:n.result.monthly_roi)||[],equity_curve_json:re(s),monthly_final_json:oe(s).map(i=>({year:i.year,month_name:i.monthLabel,portfolio_start_value:i.startValue,portfolio_end_value:i.endValue,pnl_rupee:i.pnl,portfolio_roi:i.roi}))}}},[s]),k=x.useMemo(()=>{const n=s.map((i,a)=>({key:`strategy-${a+1}`,label:`Strategy ${a+1}`,data:i}));return C?[...n,{key:"combined",label:"Combained",data:C}]:n},[C,s]),p=x.useMemo(()=>{var n,i;return((n=k.find(a=>a.key===l))==null?void 0:n.data)??((i=k[0])==null?void 0:i.data)??null},[l,k]),T=x.useMemo(()=>p!=null&&p.result.metrics?ee.map(n=>{var _;const i=(_=p.result.metrics)==null?void 0:_[n.key],a=Number(i),f=Number.isFinite(a)?`${a.toFixed(n.suffix?2:0)}${n.suffix||""}`:`${i??"--"}${n.suffix||""}`;return{...n,value:f}}):[],[p]),$=x.useMemo(()=>le(p==null?void 0:p.result.monthly_roi),[p]),w=x.useMemo(()=>R(p==null?void 0:p.result.monthly_final_json),[p]),M=x.useMemo(()=>w.reduce((n,i)=>(n[i.year]=n[i.year]||[],n[i.year].push(i),n),{}),[w]),L=x.useMemo(()=>({chart:{height:350,type:"area",toolbar:{show:!0,tools:{download:!0,zoom:!1,pan:!1,reset:!1}},zoom:{enabled:!1},background:"transparent"},dataLabels:{enabled:!1},stroke:{curve:"smooth",width:2},colors:["#2ecc71","#f39c12"],xaxis:{type:"datetime",categories:((p==null?void 0:p.result.equity_curve_json)||[]).map(n=>new Date(n.date).toISOString()),labels:{format:"MMM yy",style:{colors:"#555",fontSize:"12px"}}},yaxis:{labels:{formatter:n=>`₹${Number(n).toLocaleString("en-IN")}`,style:{colors:"#555",fontSize:"12px"}}},tooltip:{shared:!0,x:{format:"dd MMM yyyy"},theme:"light"},legend:{position:"top",horizontalAlign:"right",fontSize:"13px",labels:{colors:"#333"}},grid:{borderColor:"rgba(0,0,0,0.05)"},fill:{type:"gradient",gradient:{shadeIntensity:1,opacityFrom:.4,opacityTo:.08,stops:[0,90,100]}}}),[p]),A=x.useMemo(()=>{const n=(p==null?void 0:p.result.equity_curve_json)||[];return[{name:"Momentum Portfolio",data:n.map(i=>g(i.portfolio))},{name:"Nifty Index",data:n.map(i=>g(i.index))}]},[p]),B=async n=>{u(n),d(null);try{const i=await fetch(`${I}/eod_scoring`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(te(t[n]))}),a=await i.json().catch(()=>({}));if(!i.ok)throw new Error((a==null?void 0:a.detail)||"Unable to fetch score.");N("success",`Strategy ${n+1} score fetched successfully.`)}catch(i){N("error",i instanceof Error?i.message:"Unable to fetch score.")}finally{u(null)}},F=async()=>{v(!0),d(null);try{const n=await Promise.all(t.map(async(i,a)=>{const f=await U(`${I}/run_backtest`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ne(i))});Y();const _=await f.json().catch(()=>({}));if(!f.ok)throw new Error((_==null?void 0:_.detail)||`Unable to fetch backtest for Strategy ${a+1}.`);return{strategyLabel:`Strategy ${a+1}`,result:_}}));S(n),o("strategy-1"),N("success","Combined backtest fetched successfully.")}catch(n){N("error",n instanceof Error?n.message:"Unable to fetch combined backtest.")}finally{v(!1)}};return e.jsxs(e.Fragment,{children:[e.jsx(q,{title:"Scanner | Combained Backtest",description:"Sigma combined backtest page"}),e.jsxs("div",{className:"combined-backtest-page",children:[e.jsx("style",{children:de}),e.jsx(W,{pageTitle:"Combained Backtest"}),e.jsx(G,{toast:b,onClose:()=>d(null)}),e.jsxs("div",{className:"combined-shell",children:[e.jsxs("section",{className:"combined-strategy-stack",children:[e.jsxs("div",{className:"combined-strategy-stack-head",children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Strategy Builder"}),e.jsx("p",{children:"`Scanner Backtest` page same feature-oda dynamic strategy sections."})]}),e.jsx("button",{type:"button",className:"combined-add-btn",onClick:z,children:"Add Strategy"})]}),t.map((n,i)=>e.jsxs("div",{className:"combined-strategy-block",children:[e.jsxs("div",{className:"combined-strategy-label",children:["Strategy ",i+1]}),e.jsxs("div",{className:"combined-two-col",children:[e.jsxs("section",{className:"combined-card",children:[e.jsx("div",{className:"combined-card-head",children:e.jsx("h2",{children:"Form Horizontal"})}),e.jsxs("div",{className:"combined-grid",children:[e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Starting Capital*"}),e.jsx("input",{value:n.starting_capital,onChange:a=>m(i,"starting_capital",a.target.value)})]}),e.jsx(ce,{label:"Index*",options:O,value:n.indexes,onChange:a=>m(i,"indexes",a)}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Min value*"}),e.jsx("input",{value:n.stock_price_min,onChange:a=>m(i,"stock_price_min",a.target.value)})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Max value*"}),e.jsx("input",{value:n.stock_price_max,onChange:a=>m(i,"stock_price_max",a.target.value)})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"No.of stocks in Portfolio*"}),e.jsx("input",{value:n.entry_rank,onChange:a=>m(i,"entry_rank",a.target.value)})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Exit Rank*"}),e.jsx("input",{value:n.exit_rank,onChange:a=>m(i,"exit_rank",a.target.value)})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Rebalance Frequency*"}),e.jsx("select",{value:n.rebalance_frequency,onChange:a=>m(i,"rebalance_frequency",a.target.value),children:H.map(a=>e.jsx("option",{value:a.value,children:a.label},a.value))})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Rebalance Date*"}),e.jsx("input",{value:n.rebalance_date,onChange:a=>m(i,"rebalance_date",a.target.value)})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Alternative Rebalance Day*"}),e.jsx("select",{value:n.alternative_rebalance_day,onChange:a=>m(i,"alternative_rebalance_day",a.target.value),children:J.map(a=>e.jsx("option",{value:a.value,children:a.label},a.value))})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Position Sizing*"}),e.jsx("select",{value:n.position_sizing,onChange:a=>m(i,"position_sizing",a.target.value),children:X.map(a=>e.jsx("option",{value:a.value,children:a.label},a.value))})]}),e.jsxs("div",{className:"combined-field full",children:[e.jsx("label",{children:"Scoring Console"}),e.jsx("textarea",{rows:4,value:n.formula,onChange:a=>m(i,"formula",a.target.value)})]}),e.jsxs("div",{className:"combined-actions full",children:[e.jsx("button",{type:"button",className:"ghost",children:"Cancel"}),e.jsx("button",{type:"button",className:"primary",onClick:()=>B(i),disabled:c===i||h,children:c===i?"Scoring...":"Score"}),e.jsx("button",{type:"button",className:"primary",onClick:()=>F(),disabled:h,children:h?"Loading...":"Backtest"})]})]})]}),e.jsxs("section",{className:"combined-card",children:[e.jsx("div",{className:"combined-card-head",children:e.jsx("h2",{children:"Form Horizontal"})}),e.jsxs("div",{className:"combined-grid",children:[e.jsxs("div",{className:"combined-field wide",children:[e.jsx("label",{children:"Strategy Name*"}),e.jsx("input",{value:n.strategy_name,onChange:a=>m(i,"strategy_name",a.target.value)})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Start date*"}),e.jsx("input",{type:"date",value:n.start_date,onChange:a=>m(i,"start_date",a.target.value)})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"End date*"}),e.jsx("input",{type:"date",value:n.end_date,onChange:a=>m(i,"end_date",a.target.value)})]}),e.jsxs("div",{className:"combined-toggle-row full",children:[e.jsx("button",{type:"button",className:`combined-toggle ${n.regime_filter_status?"active":""}`,onClick:()=>m(i,"regime_filter_status",!n.regime_filter_status),children:e.jsx("span",{})}),e.jsx("span",{children:"Regime Filter Status"})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Regime Filter*"}),e.jsx("select",{value:n.regime_filter,onChange:a=>m(i,"regime_filter",a.target.value),children:K.map(a=>e.jsx("option",{value:a.value,children:a.label},a.value))})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Regime Filter Action*"}),e.jsx("select",{value:n.regime_filter_action,onChange:a=>m(i,"regime_filter_action",a.target.value),children:Q.map(a=>e.jsx("option",{value:a.value,children:a.label},a.value))})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Index*"}),e.jsx("select",{value:n.regime_filter_indexes,onChange:a=>m(i,"regime_filter_indexes",a.target.value),children:O.map(a=>e.jsx("option",{value:a.value,children:a.label},a.value))})]}),e.jsxs("div",{className:"combined-toggle-row full",children:[e.jsx("button",{type:"button",className:`combined-toggle ${n.uncorrelated_asset_status?"active":""}`,onClick:()=>m(i,"uncorrelated_asset_status",!n.uncorrelated_asset_status),children:e.jsx("span",{})}),e.jsx("span",{children:"Invest in Uncorrelated Asset"})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Asset Type*"}),e.jsx("select",{value:n.uncorrelated_asset_type,onChange:a=>m(i,"uncorrelated_asset_type",a.target.value),children:Z.map(a=>e.jsx("option",{value:a.value,children:a.label},a.value))})]}),e.jsxs("div",{className:"combined-field",children:[e.jsx("label",{children:"Allocation (%)*"}),e.jsx("input",{value:n.uncorrelated_asset_allocation,onChange:a=>m(i,"uncorrelated_asset_allocation",a.target.value)})]})]})]})]})]},`strategy-${i}`))]}),k.length?e.jsxs("section",{className:"combined-card",children:[e.jsx("div",{className:"combined-card-head",children:e.jsxs("div",{children:[e.jsx("h2",{children:"Analyse Report"}),e.jsx("p",{children:"Backtest API result and report sections."})]})}),e.jsx("div",{className:"combined-tabs",children:k.map(n=>e.jsx("button",{type:"button",className:`combined-tab ${l===n.key?"active":""}`,onClick:()=>o(n.key),children:n.label},n.key))}),e.jsx("div",{className:"combined-metrics-grid",children:T.map(n=>e.jsxs("article",{className:`combined-metric-card ${ae(n.icon)}`,children:[e.jsx("span",{className:"combined-metric-label",children:n.label}),e.jsx("strong",{children:n.value})]},n.key))}),e.jsxs("div",{className:"combined-breakups",children:[e.jsxs("div",{className:"combined-breakup-card",children:[e.jsx("h3",{children:"📊 Monthly Breakup (Realized Profit%)"}),e.jsx("div",{className:"combined-table-wrap",children:e.jsxs("table",{className:"combined-breakup-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Year"}),e.jsx("th",{children:"Month"}),e.jsx("th",{children:"ROI%"}),e.jsx("th",{children:"CC"}),e.jsx("th",{children:"OP"}),e.jsx("th",{children:"P"})]})}),e.jsx("tbody",{children:$.flatMap(n=>n.items.map((i,a)=>e.jsxs("tr",{children:[e.jsx("td",{className:"year-cell",children:n.year}),e.jsx("td",{children:String(i.month||"").slice(5)}),e.jsxs("td",{className:g(i.Monthly_ROI_Pct)>=0?"positive":"negative",children:[g(i.Monthly_ROI_Pct).toFixed(2),"%"]}),e.jsx("td",{children:j(g(i.Capital_Base))}),e.jsx("td",{children:j(g(i.CumBeforeMonth))}),e.jsx("td",{className:g(i.MonthPnL)>=0?"positive":"negative",children:j(g(i.MonthPnL))})]},`${n.year}-${i.month}-${a}`)))})]})})]}),e.jsxs("div",{className:"combined-chart-card",children:[e.jsx("div",{className:"combined-chart-head",children:"Equity Curve"}),e.jsx(D,{options:L,series:A,type:"area",height:350})]})]}),Object.keys(M).length?e.jsxs("section",{className:"combined-report-section",children:[e.jsx("div",{className:"combined-report-title",children:"📅 Monthly Portfolio Report"}),Object.entries(M).map(([n,i])=>e.jsxs("div",{className:"combined-year-block",children:[e.jsx("div",{className:"combined-year-head",children:n}),e.jsx("div",{className:"combined-table-wrap",children:e.jsxs("table",{className:"combined-year-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"R.No"}),e.jsx("th",{children:"Month"}),e.jsx("th",{children:"Start Value"}),e.jsx("th",{children:"End Value"}),e.jsx("th",{children:"P/L"}),e.jsx("th",{children:"ROI%"})]})}),e.jsx("tbody",{children:i.map((a,f)=>e.jsxs("tr",{children:[e.jsx("td",{children:f+1}),e.jsx("td",{children:a.monthLabel}),e.jsx("td",{children:j(a.startValue)}),e.jsx("td",{children:j(a.endValue)}),e.jsx("td",{className:a.pnl>=0?"positive":"negative",children:j(a.pnl)}),e.jsxs("td",{className:a.roi>=0?"positive":"negative",children:[a.roi.toFixed(2),"%"]})]},`${n}-${a.monthLabel}-${f}`))})]})})]},n))]}):null]}):null]})]})]})}const de=`
.combined-backtest-page {
  min-height: 100vh;
  padding: 24px;
  background: var(--nx-surface);
}

.combined-shell {
  display: grid;
  gap: 22px;
}

.combined-card {
  background: var(--nx-card);
  border-radius: 14px;
  border: 1px solid var(--nx-border);
  box-shadow: 0 8px 26px rgba(15, 23, 42, 0.06);
  overflow: hidden;
}

.combined-strategy-stack {
  display: grid;
  gap: 18px;
}

.combined-strategy-stack-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.combined-strategy-stack-head h2 {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  color: var(--nx-heading);
}

.combined-strategy-stack-head p {
  margin: 6px 0 0;
  color: var(--nx-body);
  font-size: 13px;
}

.combined-add-btn {
  border: 0;
  border-radius: 999px;
  padding: 12px 22px;
  background: var(--nx-primary);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 20px rgba(37, 99, 235, 0.18);
}

.combined-strategy-block {
  display: grid;
  gap: 10px;
}

.combined-strategy-label {
  color: var(--nx-heading);
  font-size: 18px;
  font-weight: 800;
  padding: 0 2px;
}

.combined-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px 0;
}

.combined-card-head h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--nx-heading);
}

.combined-card-head p {
  margin: 6px 0 0;
  color: var(--nx-body);
  font-size: 13px;
}

.combined-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.combined-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding: 18px 20px 22px;
}

.combined-field,
.combined-multi {
  display: grid;
  gap: 8px;
}

.combined-field.wide,
.combined-field.full,
.combined-toggle-row.full,
.combined-actions.full {
  grid-column: 1 / -1;
}

.combined-field label,
.combined-multi label {
  font-size: 13px;
  font-weight: 700;
  color: var(--nx-heading);
}

.combined-field input,
.combined-field select,
.combined-field textarea,
.combined-multi-trigger {
  width: 100%;
  border: 1px solid var(--nx-border);
  border-radius: 8px;
  background: var(--nx-card);
  color: var(--nx-heading);
  font-size: 14px;
  padding: 12px 14px;
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.combined-field input:focus,
.combined-field select:focus,
.combined-field textarea:focus,
.combined-multi-trigger:focus {
  border-color: var(--nx-primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
}

.combined-field textarea {
  min-height: 110px;
  resize: vertical;
}

.combined-toggle-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 4px;
}

.combined-toggle-row span {
  font-weight: 600;
  color: var(--nx-heading);
}

.combined-toggle {
  position: relative;
  width: 54px;
  height: 30px;
  border: 0;
  border-radius: 999px;
  background: var(--nx-surface-alt);
  cursor: pointer;
  transition: background 0.2s ease;
}

.combined-toggle span {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--nx-card);
  transition: transform 0.2s ease;
}

.combined-toggle.active {
  background: var(--nx-primary);
}

.combined-toggle.active span {
  transform: translateX(24px);
}

.combined-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 4px;
}

.combined-actions button {
  border: 0;
  border-radius: 999px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.combined-actions .ghost {
  background: transparent;
  color: var(--nx-body);
}

.combined-actions .primary {
  background: var(--nx-primary);
  color: #fff;
  box-shadow: 0 10px 20px rgba(37, 99, 235, 0.18);
}

.combined-actions button:disabled,
.combined-add-btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.combined-multi {
  position: relative;
}

.combined-multi-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
  gap: 12px;
}

.combined-multi-trigger svg {
  width: 18px;
  height: 18px;
  color: var(--nx-primary);
  transition: transform 0.18s ease;
}

.combined-multi.open .combined-multi-trigger svg {
  transform: rotate(180deg);
}

.combined-multi-panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 20;
  border-radius: 10px;
  border: 1px solid var(--nx-border);
  background: var(--nx-surface);
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.14);
  overflow: hidden;
}

.combined-multi-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: var(--nx-surface);
  font-size: 14px;
  font-weight: 600;
  color: var(--nx-heading);
}

.combined-multi-option.selected {
  background: var(--nx-surface-alt);
}

.combined-multi-option:hover {
  background: var(--nx-surface);
}

.combined-multi-option.selected:hover {
  background: var(--nx-surface-alt);
}

.combined-multi-option.sticky {
  position: sticky;
  top: 0;
  z-index: 1;
}

.combined-multi-option input {
  width: 16px;
  height: 16px;
  accent-color: var(--nx-primary);
}

.combined-multi-list {
  max-height: 220px;
  overflow: auto;
}

.combined-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 18px 20px 0;
}

.combined-tab {
  border: 1px solid var(--nx-border);
  background: var(--nx-surface);
  color: var(--nx-body);
  border-radius: 999px;
  padding: 10px 18px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.combined-tab.active {
  background: var(--nx-primary);
  color: #fff;
  border-color: var(--nx-primary);
}

.combined-metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  padding: 20px;
}

.combined-metric-card {
  background: var(--nx-card);
  border: 1px solid var(--nx-border);
  border-radius: 12px;
  padding: 18px 20px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
}

.combined-metric-card strong {
  display: block;
  margin-top: 10px;
  font-size: 24px;
  line-height: 1.1;
  color: var(--nx-heading);
}

.combined-metric-label {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: var(--nx-body);
}

.combined-metric-card.money { border-left: 4px solid var(--nx-primary); }
.combined-metric-card.trending { border-left: 4px solid #2ab673; }
.combined-metric-card.chart { border-left: 4px solid #d57ac7; }

.combined-breakups {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 20px;
  padding: 0 20px 20px;
}

.combined-breakup-card h3,
.combined-report-title {
  margin: 0 0 14px;
  color: #d57ac7;
  font-size: 20px;
  font-weight: 800;
}

.combined-chart-head {
  margin-bottom: 10px;
  color: var(--nx-heading);
  font-size: 18px;
  font-weight: 700;
}

.combined-report-section {
  padding: 0 20px 20px;
}

.combined-table-wrap {
  overflow-x: auto;
}

.combined-breakup-table,
.combined-year-table {
  width: 100%;
  border-collapse: collapse;
  text-align: center;
}

.combined-breakup-table th {
  background: #009c3b;
  color: #fff;
  padding: 8px 5px;
  font-size: 13px;
}

.combined-breakup-table td,
.combined-year-table td {
  border-bottom: 1px solid var(--nx-border);
  padding: 8px 6px;
}

.combined-report-title {
  background: #d57ac7;
  color: #fff;
  padding: 10px 14px;
  border-radius: 10px;
  margin: 0 0 10px;
}

.combined-year-head {
  background: var(--nx-primary);
  color: #fff;
  font-weight: 700;
  padding: 8px 14px;
  font-size: 15px;
  border-radius: 6px 6px 0 0;
  margin-top: 12px;
}

.combined-year-table th {
  background: var(--nx-primary);
  color: #fff;
  padding: 8px;
  font-size: 13px;
}

.year-cell {
  font-weight: 700;
  color: var(--nx-heading);
}

.positive {
  color: #009c3b;
  font-weight: 700;
}

.negative {
  color: #e53935;
  font-weight: 700;
}

@media (max-width: 1200px) {
  .combined-two-col,
  .combined-breakups,
  .combined-metrics-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .combined-backtest-page {
    padding: 16px;
  }

  .combined-strategy-stack-head {
    flex-direction: column;
    align-items: flex-start;
  }

  .combined-grid {
    grid-template-columns: 1fr;
  }

  .combined-actions {
    justify-content: stretch;
    flex-wrap: wrap;
  }

  .combined-actions button,
  .combined-add-btn {
    width: 100%;
  }
}
`;export{xe as default};
