import{m as Pe,a as bt,p as ht,r as p,j as e,P as gt,n as le,q as yt,W as fe,w as ft,a3 as _e,J as _t,i as G,t as vt,I as jt,x as Nt}from"./index-Dx0mpRL1.js";import{r as kt}from"./index-BK8Uu8bj.js";import{M as Be}from"./index-CQZ6EenI.js";import{P as St}from"./PortfolioTrendPanel-BGcp6bNB.js";import{P as wt}from"./PageBreadCrumb-DbY9ntFp.js";import{S as Pt}from"./Select-WYGZywsT.js";import{S as Qe,a as Je,K as Rt,A as Ct,b as zt,c as Et}from"./BacktestResultsOverview-DGk1iQFC.js";import{u as ce,C as ve,S as Dt,L as we,E as Mt,T as It,r as $t}from"./EodResults-DuXYxDn4.js";import{a as Ft,b as Tt}from"./priceFilter-DLIvH5Mm.js";import{S as At}from"./StatusToast-y30xMzi0.js";import{C as Vt}from"./calendar-days-BU2V5fjr.js";import{C as je}from"./coins-CbtcAb3b.js";import{S as Lt}from"./sigma-CKugCwJ1.js";import{C as qt,T as Ot}from"./triangle-alert-BshcRwwz.js";import{P as Ut,T as Bt}from"./trending-down-Dhogz_nk.js";import{T as Ke}from"./trending-up-BkSaq_r1.js";import{R as Ht}from"./refresh-cw-BeqZ6vct.js";import"./DailyReportTable-Debw964K.js";import"./table-properties-D5yMem6w.js";import"./chevrons-right-Bip4AqrG.js";import"./backtestCharts-BIO6qVnY.js";import"./react-apexcharts.min-BVxV1rAj.js";import"./scale-CjBFDZ_V.js";import"./arrow-right-CKw0jWtj.js";import"./info-C_PSwVuK.js";import"./banknote-DiXp58GR.js";/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gt=[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M16 16h.01",key:"1f9h7w"}],["path",{d:"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",key:"1iv0i2"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],Yt=Pe("factory",Gt);/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wt=[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]],de=Pe("repeat",Wt);/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=[["path",{d:"M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21",key:"1vwh6y"}],["path",{d:"M3 7h18",key:"1uiuf2"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],Jt=Pe("wallet-cards",Qt);function Kt(){const{user:r}=bt();return!!(r!=null&&r.is_admin||(r==null?void 0:r.role)==="subadmin")}const Xt=864e5,xe=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()),Zt=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,Xe=(r,i)=>Math.round((xe(i).getTime()-xe(r).getTime())/Xt);function er({frequency:r,day:i,alternative:a,createdAt:y},x,S){const b=String(r||"").trim().toLowerCase(),h=Number(i);if(!Number.isInteger(h)||h<1)return null;const z=xe(S),P=[];if(b==="weekly"||b==="bi-weekly"){if(h>5)return null;const _=y?xe(new Date(y)):z,s=new Date(_);s.setDate(s.getDate()+(h-s.getDay()+7)%7);const g=b==="weekly"?7:14,N=Math.floor(Xe(s,z)/g)-1;for(let E=N;E<N+5;E+=1)P.push(new Date(s.getFullYear(),s.getMonth(),s.getDate()+E*g))}else if(b==="monthly"||b==="bi-monthly"||b==="quarterly"){const _=b==="bi-monthly"?h+7:h;for(let s=-1;s<=8;s+=1){const g=new Date(z.getFullYear(),z.getMonth()+s,1);b==="quarterly"&&g.getMonth()%3!==0||P.push(new Date(g.getFullYear(),g.getMonth(),_))}}else return null;const u=a==="previous_day"?-1:1;for(const _ of P){const s=new Date(_);for(;s.getDay()===0||s.getDay()===6||x.has(Zt(s));)s.setDate(s.getDate()+u);if(s>=z)return s}return null}const I="https://scanner.finedgealgo.com/scanner".replace(/\/+$/,""),tr=5,rr=[5,10,15,50,100],He="__custom_update_investments__";function Ne(r,i){const a=r[i];return i>0&&r[i-1].align==="right"&&(!a.align||a.align==="left")?"pl-9":""}const ke=(r,i)=>e.jsx("span",{className:r>0?"positive":r<0?"negative":"",children:`${r.toFixed(2)} (${(i>0?r/i*100:0).toFixed(2)}%)`}),Y=(r,i)=>r.reduce((a,y)=>a+i(y),0);function Ge(r,i){return r.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(a,y,x)=>{const S=x.split(",").map(b=>b.trim()).filter(Boolean).map(b=>b.startsWith(i)?b:`${i} ${b}`).join(", ");return S?`${y}
  ${S} {`:a})}function n(r,i=0){const a=Number(r);return Number.isFinite(a)?a:i}function j(r){return`₹ ${n(r).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`}function ar(r){return`${n(r).toFixed(2)}%`}function Ye(r){return Math.round(n(r)).toLocaleString("en-IN")}function pe(r){if(!r)return"N/A";const i=new Date(String(r));return Number.isNaN(i.getTime())?String(r):new Intl.DateTimeFormat("en-IN",{dateStyle:"medium",timeStyle:"short"}).format(i)}function We(r){if(Array.isArray(r)){const a=r.map(y=>String(y??"").trim()).filter(Boolean);return a.length?a.join(", "):"N/A"}return String(r??"").trim()||"N/A"}function q(r){return n(r.position_qty??r.qty??r.quantity)}function Ze(r){return n(r.exited_qty??r.exit_qty??r.position_qty??r.qty??r.quantity)}function nr(r){return r.exit_overall_pnl_amount!==void 0&&r.exit_overall_pnl_amount!==null?n(r.exit_overall_pnl_amount):n(r.overall_pnl_amount)}function sr(r){const i=n(r.entry_price),a=Ze(r);return i*a}function et(r,i){if(!i)return!1;const a=new Date(r).toDateString(),y=new Date(String(i)).toDateString();return a===y}function X(r){return n(r.rank??r.Rank,Number.MAX_SAFE_INTEGER)}function ir(r,i,a,y){const x={totalHoldings:i.length,currentInvestment:0,currentValue:0,totalReturnsValue:0,totalReturnsPercent:0,dayReturnsValue:0,dayReturnsPercent:0,realizedReturnsValue:0,realizedReturnsPercent:0,unrealizedReturnsValue:0,unrealizedReturnsPercent:0};i.forEach(u=>{const _=n(u.entry_price),s=q(u),g=n(u.ltp,_),N=n(u.yesterday_close,g),R=et(y,u.entry_date)?(g-_)*s:(g-N)*s;x.currentInvestment+=_*s,x.currentValue+=g*s,x.dayReturnsValue+=R});const S=x.currentValue-x.currentInvestment;x.dayReturnsPercent=x.currentValue>0?x.dayReturnsValue/x.currentValue*100:0;let b=0,h=0;a.forEach(u=>{b+=nr(u),h+=sr(u)});const z=n(r==null?void 0:r.starting_capital,1e6);x.realizedReturnsValue=b,x.realizedReturnsPercent=z>0?b/z*100:0,x.totalReturnsValue=S+b;const P=x.currentInvestment+h;return x.totalReturnsPercent=P>0?x.totalReturnsValue/P*100:0,x.unrealizedReturnsValue=n(r==null?void 0:r.unrealized_returns_value,S),x.unrealizedReturnsPercent=P>0?x.unrealizedReturnsValue/P*100:0,x}function Z(r){return r==null?"":typeof r=="string"?r:typeof r=="number"||typeof r=="boolean"?String(r):JSON.stringify(r)}function or(r,i){const a=Number(r),y=Number(i);return Number.isFinite(a)&&Number.isFinite(y)?a-y:Z(r).localeCompare(Z(i),void 0,{sensitivity:"base",numeric:!0})}function lr(r){return Object.values(r).map(i=>Z(i)).join("|")}const Se=r=>`-mb-px inline-flex h-11 items-center gap-2 border-b-[3px] px-4 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-60 ${r?"border-primary text-primary":"border-transparent text-muted hover:text-heading"}`;function K({title:r,rows:i,columns:a,searchPlaceholder:y,icon:x,caption:S,action:b,footer:h}){const[z,P]=p.useState(""),[u,_]=p.useState(null),[s,g]=p.useState(15),[N,E]=p.useState(0),R=p.useDeferredValue(z),D=p.useMemo(()=>{const c=R.trim().toLowerCase();return c?i.filter(k=>a.some(f=>f.searchable===!1?!1:Z(k[f.key]).toLowerCase().includes(c))):i},[a,R,i]),ee=p.useMemo(()=>h?h(D):{},[h,D]),F=p.useMemo(()=>u?[...D].sort((c,k)=>{const f=or(c[u.key],k[u.key]);return u.direction==="asc"?f:-f}):D,[D,u]),O=Math.max(1,Math.ceil(F.length/s)),T=Math.min(N,O-1),M=T*s,te=F.slice(M,M+s);p.useEffect(()=>{E(0)},[R,s]);const me=c=>{_(k=>!k||k.key!==c?{key:c,direction:"asc"}:k.direction==="asc"?{key:c,direction:"desc"}:null)},v=c=>c==="right"?"text-right":c==="center"?"text-center":"text-left",A="inline-flex size-8 items-center justify-center rounded-lg text-muted transition hover:bg-surface-alt hover:text-heading disabled:cursor-not-allowed disabled:opacity-40";return e.jsxs("section",{className:Qe,children:[e.jsx(Je,{icon:x??e.jsx(we,{className:"size-[18px]","aria-hidden":"true"}),title:r,caption:S??`${i.length} stock${i.length===1?"":"s"}`,right:b}),e.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("label",{className:"relative",children:[e.jsx(vt,{className:"pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted","aria-hidden":"true"}),e.jsx("input",{value:z,onChange:c=>P(c.target.value),placeholder:y,className:"h-9 w-[270px] max-w-full rounded-lg border border-border bg-card pl-9 pr-3 text-[13px] text-heading outline-none transition placeholder:text-muted hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/15"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-[12.5px] text-muted",children:["Rows per page",e.jsx("div",{className:"w-[88px]",children:e.jsx(Pt,{className:"h-8! min-h-8 rounded-lg! px-2.5! text-[12.5px] shadow-none!",menuClassName:"p-1",optionClassName:"rounded-md py-1.5",selectedOptionClassName:"rounded-md py-1.5",options:rr.map(c=>({value:String(c),label:String(c)})),value:String(s),onChange:c=>g(Number(c))})})]})]}),e.jsx("div",{className:"overflow-x-auto [scrollbar-width:thin]",children:e.jsxs("table",{className:"w-full min-w-[900px] border-separate border-spacing-0 text-[13px]",children:[e.jsx("thead",{children:e.jsx("tr",{children:a.map((c,k)=>{const f=(u==null?void 0:u.key)===c.key,U=f?(u==null?void 0:u.direction)==="asc"?zt:Et:Ct;return e.jsx("th",{className:`bg-primary px-3 py-2 text-white first:rounded-l-lg last:rounded-r-lg dark:bg-primary/85 ${v(c.align)} ${Ne(a,k)}`,children:e.jsxs("button",{type:"button",onClick:()=>me(c.key),className:`inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase leading-5 tracking-[0.06em] ${c.align==="right"?"flex-row-reverse":""}`,children:[c.label,e.jsx(U,{className:`size-4 ${f?"":"opacity-60"}`,"aria-hidden":"true"})]})},c.key)})})}),e.jsxs("tbody",{children:[te.map((c,k)=>e.jsx("tr",{className:`transition-colors hover:bg-primary/[0.07] [&>td:first-child]:rounded-l-lg [&>td:last-child]:rounded-r-lg ${k%2?"bg-surface dark:bg-white/[0.03]":"bg-card"}`,children:a.map((f,U)=>e.jsx("td",{className:`border-b border-border/60 px-3 py-2.5 font-medium tabular-nums text-heading ${v(f.align)} ${Ne(a,U)}`,children:f.formatter?f.formatter(c,M+k):Z(c[f.key]??"—")},f.key))},lr(c))),te.length?null:e.jsx("tr",{children:e.jsx("td",{colSpan:a.length,className:"py-10 text-center text-[13px] text-muted",children:"No stocks match your search."})})]}),h&&D.length?e.jsx("tfoot",{children:e.jsx("tr",{className:"bg-primary/[0.07] [&>td:first-child]:rounded-l-lg [&>td:last-child]:rounded-r-lg",children:a.map((c,k)=>e.jsx("td",{className:`px-3 py-3 font-bold tabular-nums text-heading ${v(c.align)} ${Ne(a,k)}`,children:ee[c.key]??""},c.key))})}):null]})}),e.jsxs("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("span",{className:"text-[12.5px] text-muted",children:["Showing ",e.jsx("b",{className:"text-heading",children:F.length?M+1:0}),"–",e.jsx("b",{className:"text-heading",children:Math.min(M+s,F.length)})," of"," ",e.jsx("b",{className:"text-heading",children:F.length})]}),e.jsxs("nav",{className:"flex items-center gap-1","aria-label":"Pagination",children:[e.jsx("button",{type:"button",className:A,disabled:T===0,onClick:()=>E(T-1),"aria-label":"Previous page",children:e.jsx(jt,{className:"size-4"})}),e.jsxs("span",{className:"px-2 text-[12.5px] text-muted",children:["Page ",e.jsx("b",{className:"text-heading",children:T+1})," of ",O]}),e.jsx("button",{type:"button",className:A,disabled:T>=O-1,onClick:()=>E(T+1),"aria-label":"Next page",children:e.jsx(Nt,{className:"size-4"})})]})]})]})}function cr(r,i){var _;const a=((r==null?void 0:r.investments)??[]).filter(s=>n(s.position_status,1)===1).reduce((s,g)=>s+n(g.ltp)*q(g),0),y=Math.max(0,n(r==null?void 0:r.idle_cash)+a),x=Math.max(1,n(r==null?void 0:r.entry_rank,0)),S=x>0?y/x:0;let b=0;const h=[...i].sort((s,g)=>X(s)-X(g)),P=(((_=r==null?void 0:r.portfolio)==null?void 0:_.stock_rollover)===!0?$t(h,x,n(r==null?void 0:r.exit_rank),y,X,s=>n(s.last_price)):h.slice(0,x)).map(s=>{const g=n(s.last_price),N=g>0?Math.floor(S/g):0,E=N*g;return b+=E,{Investment:Number(S.toFixed(2)),last_price:Number(g.toFixed(2)),qty:N,rank:X(s),universe:String(s.universe??""),sector:String(s.sector??""),score:Number(n(s.score).toFixed(6)),symbol:String(s.symbol??""),amount:Number(E.toFixed(2)),perf_1M:Number(n(s.perf_1M).toFixed(6)),perf_3M:Number(n(s.perf_3M).toFixed(6)),perf_6M:Number(n(s.perf_6M).toFixed(6)),perf_1Y:Number(n(s.perf_1Y).toFixed(6)),vol_1M:Number(n(s.vol_1M).toFixed(6)),vol_3M:Number(n(s.vol_3M).toFixed(6)),vol_6M:Number(n(s.vol_6M).toFixed(6)),vol_1Y:Number(n(s.vol_1Y).toFixed(6))}}),u={total_capital:y,used_capital:Number(b.toFixed(2)),remaining_capital:Number((y-b).toFixed(2))};return{suggestions:P,summary:u}}function dr(){return e.jsx("span",{className:"scanner-portfolio-detail-spinner","aria-hidden":"true"})}const tt=r=>{const i=n(r);return`${i>0?"+":""}${ar(i)}`};function ue(r,i,a,y){return{label:r,icon:a<0?Bt:Ke,value:j(i),tone:a>0?"up":a<0?"down":"flat",sub:tt(y)}}function Vr({combined:r=!1}){var $e,Fe,Te,Ae,Ve,Le;const{strategyId:i=""}=ht(),[a,y]=p.useState(null),[x,S]=p.useState(!0),[b,h]=p.useState(""),[z,P]=p.useState(null),[u,_]=p.useState(null),[s,g]=p.useState(null),[N,E]=p.useState(!1),[R,D]=p.useState(!1),[ee,F]=p.useState(!1),[O,T]=p.useState(null),[M,te]=p.useState(!1),me=Kt(),[v,A]=p.useState("holdings"),[c,k]=p.useState([]),[f,U]=p.useState([]),[$,Re]=p.useState(null),[W,rt]=p.useState(()=>new Date);function be(t){P({id:Date.now(),message:t,variant:"success"})}async function re(t){try{t!=null&&t.silent||(S(!0),h(""));const o=r?`${I}/live_prices/combained_strategy/${encodeURIComponent(i)}`:`${I}/live_prices/strategy/${encodeURIComponent(i)}`,d=r?`${I}/combainedDetailPortfolio/${encodeURIComponent(i)}`:`${I}/detailPortfolio/${encodeURIComponent(i)}`;let m,l;try{if(m=await G(o),l=await m.json().catch(()=>({})),!m.ok)throw new Error(l&&typeof l=="object"&&("detail"in l||"message"in l)?String(l.detail||l.message):"Live portfolio endpoint unavailable.")}catch{if(m=await G(d),l=await m.json().catch(()=>({})),!m.ok)throw new Error(l&&typeof l=="object"&&("detail"in l||"message"in l)?String(l.detail||l.message):"Unable to load portfolio detail.")}y(l&&typeof l=="object"?l:null)}catch(o){t!=null&&t.silent||h(o instanceof Error?o.message:"Unable to load portfolio detail.")}finally{t!=null&&t.silent||S(!1)}}p.useEffect(()=>{const t=window.setInterval(()=>{rt(new Date)},1e3);return()=>window.clearInterval(t)},[]),p.useEffect(()=>{if(!i){h("Portfolio id is missing."),S(!1);return}re().catch(()=>{})},[r,i]);const B=p.useMemo(()=>(a==null?void 0:a.investments)??[],[a]),V=p.useMemo(()=>B.filter(t=>n(t.position_status,1)===1),[B]),ae=p.useMemo(()=>B.filter(t=>{const o=n(t.position_status,1);return o===2?!0:o===1?!!(t.primary_exit_date||t.secondary_exit_date):!1}),[B]),H=p.useMemo(()=>V.some(t=>{const o=String(t.symbol??"").trim().toUpperCase();return o==="GOLDBEES"||o==="GOLDBEES"}),[V]),Ce=!!a&&V.length===0,ze=!!a;p.useEffect(()=>{if(!ze)return;let t=!1;const o=window.setInterval(async()=>{t||(t=!0,await re({silent:!0}),t=!1)},tr*1e3);return()=>window.clearInterval(o)},[ze,r,i]);const w=p.useMemo(()=>ir(a,V,ae,W),[a,V,ae,W]),at=p.useMemo(()=>V.map((t,o)=>{const d=et(W,t.entry_date),m=n(d?t.overall_pnl_amount:t.today_pnl),l=n(d?t.overall_pnl_percent:t.today_change),C=n(t.overall_pnl_amount);return{serial_no:o+1,company_name:String(t.company_name??"N/A"),sector:String(t.sector||"–"),qty:Ye(q(t)),investment:j(n(t.investment_amount)||n(t.entry_price)*q(t)),entry_date:pe(t.entry_date),entry_price:n(t.entry_price).toFixed(2),ltp:n(t.ltp).toFixed(2),costValue:n(t.investment_amount)||n(t.entry_price)*q(t),dayValue:m,dayBase:d?n(t.investment_amount)||n(t.entry_price)*q(t):n(t.ltp)*q(t)-m,totalValue:C,day_pnl:`${m.toFixed(2)} (${l.toFixed(2)}%)`,total_pnl:`${n(t.overall_pnl_amount).toFixed(2)} (${n(t.overall_pnl_percent).toFixed(2)}%)`,dayPnlPositive:m>0,dayPnlNegative:m<0,totalPnlPositive:C>0,totalPnlNegative:C<0}}),[V,W]),Ee=p.useMemo(()=>B.filter(t=>n(t.position_status,1)===3).map((t,o)=>({serial_no:o+1,date:pe(t.entry_date),company_name:String(t.company_name??t.symbol??"N/A"),sector:String(t.sector||"–"),rank:String(t.rank??"–"),price:j(t.entry_price),budget:j(t.budget),reason:String(t.skip_reason||"—")})),[B]),De=p.useMemo(()=>ae.map((t,o)=>{const d=n(t.overall_pnl_amount),m=Ze(t);return{serial_no:o+1,exit_type:t.secondary_exit_date?"Primary":"Secondary",company_name:String(t.company_name??"N/A"),sector:String(t.sector||"–"),entry_date:pe(t.entry_date),qty:Ye(m),investment:j(n(t.investment_amount)||n(t.entry_price)*m),entry_price:n(t.entry_price).toFixed(2),exit_price:n(t.exit_price).toFixed(2),exit_date:pe(t.exit_date),pnl_text:`${n(t.overall_pnl_amount).toFixed(2)} (${n(t.overall_pnl_percent).toFixed(2)}%)`,costValue:n(t.investment_amount)||n(t.entry_price)*m,pnlValue:d,pnlPositive:d>0,pnlNegative:d<0}}),[ae]),nt=p.useMemo(()=>f.map(t=>({rank:t.rank,universe:ce(t.universe),symbol:t.symbol,sector:t.sector,last_price:t.last_price.toFixed(2),score:t.score.toFixed(6),qty:String(t.qty),amount:j(t.amount),allocation:j(t.Investment)})),[f]),st=p.useMemo(()=>c.map(t=>({rank:String(X(t)),universe:ce(String(t.universe??"")),symbol:String(t.symbol??""),sector:String(t.sector??""),last_price:n(t.last_price).toFixed(2),score:n(t.score).toFixed(6)})),[c]),it=(a==null?void 0:a.strategy_name)||(a==null?void 0:a.portfolio_name)||"Portfolio Detail",[Q,Me]=p.useState(!1),[Ie,ot]=p.useState(new Set);p.useEffect(()=>{fetch(`${I}/market_holidays`).then(t=>t.ok?t.json():null).then(t=>{Array.isArray(t==null?void 0:t.dates)&&ot(new Set(t.dates))}).catch(()=>{})},[]);const he=W.toDateString(),J=p.useMemo(()=>{var t,o;return a?er({frequency:String(a.rebalance_frequency??""),day:String(a.rebalance_date??""),alternative:String(((t=a.portfolio)==null?void 0:t.alternative_rebalance_day)??""),createdAt:String(((o=a.portfolio)==null?void 0:o.created_at)??"")},Ie,new Date(he)):null},[a,Ie,he]),ne=J?Xe(new Date(he),J):null,ge=ne===0,lt=R?"Working...":Q?"Manual Rebalance":ne===null?"Rebalance date not set":ge?"Rebalance Today":`Rebalance in ${ne} day${ne===1?"":"s"}`,se=J==null?void 0:J.toLocaleDateString("en-GB",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});async function ct(t,o){try{D(!0);const d=await G(`${I}/${t}/${encodeURIComponent(i)}`),m=await d.json().catch(()=>({}));if(!d.ok)throw new Error(m&&(m.detail||m.message)||"Action failed.");return be(o(m)),await re({silent:!0}),m}catch(d){return h(d instanceof Error?d.message:"Action failed."),{}}finally{D(!1)}}function ie(t,o,d,m){_({title:t,message:o,endpoint:d,successMessage:m})}async function dt(){if(!u)return;const t=u;if(_(null),t.endpoint===He){await ut();return}const o=await ct(t.endpoint,t.successMessage);if(t.endpoint.endsWith("rebalance")&&Me(!1),(t.endpoint==="prtfolio/rebalance"||t.endpoint==="prtfolio/combained_rebalance")&&(Array.isArray(o.exited_stocks)||Array.isArray(o.insert_status))){const d=(o.exited_stocks??[]).map(l=>({symbol:l.symbol,entry_price:n(l.entry_price),exit_price:n(l.exit_price),exit_qty:n(l.exit_qty),entry_value:n(l.entry_amount),exit_value:n(l.exit_value),realized_profit:n(l.pnl)})),m=(o.insert_status??[]).map(l=>({symbol:l.symbol,rank:n(l.rank),sector:l.sector??"",entry_price:n(l.entry_price),qty:n(l.qty),investment_amount:n(l.investment_amount),score:n(l.score)}));g({total_realized_profit:Number(o.total_realized_profit)||d.reduce((l,C)=>l+C.realized_profit,0),exit_stock_value:Number(o.exit_stock_value)||d.reduce((l,C)=>l+n(C.exit_value),0),remaining_capital_after:Number(o.remaining_capital_after??0),new_buy_amount:Number(o.new_buy_amount)||m.reduce((l,C)=>l+n(C.investment_amount),0),exited_stocks:d,new_stocks:m,skipped_stocks:(o.skipped_stocks??[]).map(l=>({symbol:String(l.symbol??""),rank:n(l.rank),entry_price:n(l.entry_price),reason:String(l.reason??"")}))})}}async function ye(){var t,o,d,m,l;if(a)try{E(!0),h("");const C=String(a.formula_1??"").trim().length>0,oe=Tt(a.portfolio??{}),xt={index_name:a.strategy_index??((t=a.portfolio)==null?void 0:t.indexes)??[],sectors:a.sector??((o=a.portfolio)==null?void 0:o.sectors)??[],min_price:oe.min,max_price:oe.max,top_n:n(a.entry_rank,0),total_capital:n(a.current_value,0),score_date:new Date().toISOString().split("T")[0],formula:a.formula??"",score_model:a.score_model??String(((d=a.portfolio)==null?void 0:d.score_model)??"current"),...C?{index_name_1:a.strategy_index??((m=a.portfolio)==null?void 0:m.indexes)??[],sectors_1:a.sector??((l=a.portfolio)==null?void 0:l.sectors)??[],min_price_1:oe.min,max_price_1:oe.max,top_n_1:n(a.entry_rank_1,n(a.entry_rank,0)),total_capital_1:n(a.current_value,0),score_date_1:new Date().toISOString().split("T")[0],formula_1:a.formula_1??a.formula??""}:{}},mt=C?`${I}/eod_scoring_combained`:`${I}/eod_scoring`,qe=await G(mt,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(xt)}),L=await qe.json().catch(()=>({}));if(!qe.ok)throw new Error(L&&(L.detail||L.message)||"Unable to fetch score.");const Oe=Array.isArray(L==null?void 0:L.stocks_scored)?L.stocks_scored:[],Ue=cr(a,Oe);k(Oe),U(Ue.suggestions),Re(Ue.summary),be("Score fetched successfully.")}catch(C){h(C instanceof Error?C.message:"Unable to fetch score.")}finally{E(!1)}}async function pt(){if(i)try{F(!0),h("");const t=await G(`${I}/portfolioTrend/${encodeURIComponent(i)}`),o=await t.json().catch(()=>({}));if(!t.ok)throw new Error(o&&(o.detail||o.message)||"Unable to load portfolio trend.");T(o)}catch(t){h(t instanceof Error?t.message:"Unable to load portfolio trend.")}finally{F(!1)}}async function ut(){try{if(!c.length)throw new Error("Please fetch score before updating investments.");if(!f.length)throw new Error("No investment suggestions available to update.");D(!0);const t={portfolio_strategy_id:i,invest_stock_data:f,score_data:c,total_capital:n(a==null?void 0:a.current_value,0),top_n:n(a==null?void 0:a.entry_rank,0)},o=await G(`${I}/update_portfolio`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),d=await o.json().catch(()=>({}));if(!o.ok)throw new Error(d&&(d.detail||d.message)||"Unable to update investments.");be(`Investments updated successfully (${Number((d==null?void 0:d.inserted_investments)||0)} rows).`),await re({silent:!0}),k([]),U([]),Re(null),A("holdings")}catch(t){h(t instanceof Error?t.message:"Unable to update investments.")}finally{D(!1)}}return e.jsxs(e.Fragment,{children:[e.jsx(gt,{title:"Scanner Portfolio Detail",description:"Sigma scanner portfolio detail"}),e.jsxs("div",{className:"scanner-portfolio-detail-page",children:[e.jsx("style",{children:Ge(pr,".scanner-portfolio-detail-page")}),e.jsx(wt,{pageTitle:it}),e.jsxs("div",{className:"scanner-portfolio-detail-shell",children:[e.jsx(At,{toast:z,onClose:()=>P(null)}),e.jsxs(Be,{isOpen:!!u,onClose:()=>_(null),className:"m-4 w-full max-w-[440px] overflow-hidden p-0",children:[e.jsx("div",{className:"border-b border-border bg-surface px-5 py-4",children:e.jsx("h4",{className:"m-0 text-base font-bold text-heading",children:u==null?void 0:u.title})}),e.jsxs("div",{className:"bg-card px-5 py-5",children:[e.jsx("p",{className:"m-0 text-sm text-body",children:u==null?void 0:u.message}),e.jsxs("div",{className:"mt-5 flex justify-end gap-3",children:[e.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[82px] items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",onClick:()=>_(null),disabled:R,children:"Cancel"}),e.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[120px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70",onClick:()=>dt(),disabled:R,children:R?"Processing...":"Proceed"})]})]})]}),e.jsxs(Be,{isOpen:!!s,onClose:()=>g(null),className:"m-4 w-full max-w-[1000px] overflow-hidden p-0",children:[e.jsxs("div",{className:"border-b border-border bg-surface px-5 py-4",children:[e.jsx("h4",{className:"m-0 text-base font-bold text-heading",children:"Rebalance Summary"}),e.jsx("p",{className:"m-0 mt-1 text-xs text-body",children:"Stocks sold and bought in this rebalance"})]}),e.jsxs("div",{className:"bg-card px-5 py-5",children:[e.jsx("style",{children:Ge(ur,".rb-result-scope")}),e.jsx("div",{className:"rb-result-scope max-h-[68vh] overflow-y-auto",children:s?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"rb-result-metrics",children:[e.jsxs("div",{className:"rb-metric",children:[e.jsx("span",{children:"Realized Profit"}),e.jsxs("strong",{className:s.total_realized_profit>=0?"positive":"negative",children:[s.total_realized_profit>=0?"+":"",j(s.total_realized_profit)]})]}),e.jsxs("div",{className:"rb-metric",children:[e.jsx("span",{children:"Realized Amount"}),e.jsx("strong",{children:j(s.exit_stock_value)})]}),e.jsxs("div",{className:"rb-metric",children:[e.jsx("span",{children:"New Buy Amount"}),e.jsx("strong",{children:j(s.new_buy_amount)})]}),e.jsxs("div",{className:"rb-metric",children:[e.jsx("span",{children:"Remaining Capital"}),e.jsx("strong",{children:j(s.remaining_capital_after)})]})]}),e.jsxs("div",{className:"rb-result-columns",children:[e.jsxs("div",{className:"rb-col",children:[e.jsxs("div",{className:"rb-col-title exit",children:["Exit Stocks (",s.exited_stocks.length,")"]}),s.exited_stocks.length===0?e.jsx("p",{className:"rb-empty",children:"No stocks exited"}):e.jsxs("table",{className:"rb-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Symbol"}),e.jsx("th",{children:"Qty"}),e.jsx("th",{children:"Entry"}),e.jsx("th",{children:"Entry Amt"}),e.jsx("th",{children:"Exit"}),e.jsx("th",{children:"Exit Amt"}),e.jsx("th",{children:"P&L"})]})}),e.jsx("tbody",{children:s.exited_stocks.map(t=>{const o=n(t.entry_value)||Math.round(n(t.entry_price)*n(t.exit_qty));return e.jsxs("tr",{children:[e.jsx("td",{className:"sym",children:t.symbol}),e.jsx("td",{children:t.exit_qty}),e.jsx("td",{children:n(t.entry_price).toFixed(2)}),e.jsx("td",{children:Math.round(o).toLocaleString("en-IN")}),e.jsx("td",{children:n(t.exit_price).toFixed(2)}),e.jsx("td",{children:Math.round(n(t.exit_value)).toLocaleString("en-IN")}),e.jsxs("td",{className:t.realized_profit>=0?"positive":"negative",children:[t.realized_profit>=0?"+":"",Math.round(t.realized_profit).toLocaleString("en-IN")]})]},t.symbol)})})]})]}),e.jsxs("div",{className:"rb-col",children:[e.jsxs("div",{className:"rb-col-title buy",children:["New Buy (",s.new_stocks.length,")"]}),s.new_stocks.length===0?e.jsx("p",{className:"rb-empty",children:"No new stocks added"}):e.jsxs("table",{className:"rb-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"#"}),e.jsx("th",{children:"Symbol"}),e.jsx("th",{children:"Price"}),e.jsx("th",{children:"Qty"}),e.jsx("th",{children:"Amount"})]})}),e.jsx("tbody",{children:s.new_stocks.map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:t.rank}),e.jsx("td",{className:"sym",children:t.symbol}),e.jsx("td",{children:n(t.entry_price).toFixed(2)}),e.jsx("td",{children:t.qty}),e.jsx("td",{children:Math.round(t.investment_amount).toLocaleString("en-IN")})]},t.symbol))})]})]})]}),s.skipped_stocks.length?e.jsxs("div",{className:"rb-col",style:{borderTop:"1px solid var(--nx-border)"},children:[e.jsxs("div",{className:"rb-col-title exit",children:["Skipped (",s.skipped_stocks.length,")"]}),e.jsxs("table",{className:"rb-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"#"}),e.jsx("th",{children:"Symbol"}),e.jsx("th",{children:"1 Share Costs"}),e.jsx("th",{children:"Why it was skipped"})]})}),e.jsx("tbody",{children:s.skipped_stocks.map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:t.rank}),e.jsx("td",{className:"sym",children:t.symbol}),e.jsx("td",{children:n(t.entry_price).toFixed(2)}),e.jsx("td",{style:{whiteSpace:"normal",maxWidth:520},children:t.reason})]},t.symbol))})]})]}):null]}):null}),e.jsx("div",{className:"mt-5 flex justify-end",children:e.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[120px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark",onClick:()=>g(null),children:"Close"})})]})]}),b?e.jsx("div",{className:"scanner-portfolio-detail-error",children:b}):null,x?e.jsxs("div",{className:"scanner-portfolio-detail-loading",children:[e.jsx(dr,{}),e.jsx("p",{children:"Loading portfolio detail…"})]}):a?e.jsxs(e.Fragment,{children:[H?null:e.jsxs("div",{role:"tablist","aria-label":"Portfolio sections",className:"flex flex-wrap items-center gap-1 border-b border-border",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":v==="holdings",className:Se(v==="holdings"),onClick:()=>A("holdings"),children:[e.jsx(le,{className:"size-4","aria-hidden":"true"})," Holdings"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":v==="score",className:Se(v==="score"),onClick:()=>{A("score"),!c.length&&!N&&ye()},children:[e.jsx(ve,{className:"size-4","aria-hidden":"true"})," Score"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":v==="trend",className:Se(v==="trend"),onClick:()=>{A("trend"),ee||pt()},children:[e.jsx(yt,{className:"size-4","aria-hidden":"true"})," Portfolio Trend"]})]}),v!=="trend"||H?e.jsxs("section",{className:"overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.05)]",children:[e.jsxs("button",{type:"button",onClick:()=>te(t=>!t),"aria-expanded":M,"aria-controls":"portfolio-setup",className:"group flex w-full items-center justify-between gap-3 bg-gradient-to-r from-primary/12 via-primary/[0.04] to-transparent px-5 py-4 text-left transition hover:from-primary/[0.18]",children:[e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_20px_-8px_rgb(var(--nx-primary-rgb)/0.8)]",children:e.jsx(Dt,{className:"size-5","aria-hidden":"true"})}),e.jsxs("span",{children:[e.jsx("span",{className:"block font-heading text-base font-bold text-heading",children:v==="score"?"EOD Setup":"Portfolio Setup"}),e.jsx("span",{className:"block text-xs text-muted",children:v==="score"?"Rules used for this score":"Rules this portfolio follows"})]})]}),e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsx("span",{className:`hidden flex-wrap justify-end gap-2 transition-opacity duration-300 md:flex ${M?"opacity-0":"opacity-100"}`,"aria-hidden":M,children:[{icon:fe,text:j(a.starting_capital)},{icon:le,text:We([a.strategy_index??(($e=a.portfolio)==null?void 0:$e.indexes)??[]].flat().map(t=>ce(String(t))))},{icon:we,text:`${n(a.entry_rank)} stocks`},{icon:de,text:v==="score"?"":String(a.rebalance_frequency??"")}].filter(t=>t.text).map(t=>e.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card px-3 py-1 text-xs font-semibold capitalize text-primary",children:[e.jsx(t.icon,{className:"size-3.5 shrink-0","aria-hidden":"true"}),t.text]},t.text))}),e.jsx("span",{className:"flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card text-primary transition group-hover:bg-primary group-hover:text-white",children:e.jsx(ft,{className:`size-4 transition-transform duration-300 ${M?"rotate-180":""}`,"aria-hidden":"true"})})]})]}),e.jsx("div",{id:"portfolio-setup",className:`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${M?"visible grid-rows-[1fr] opacity-100":"invisible grid-rows-[0fr] opacity-0"}`,children:e.jsx("div",{className:"min-h-0 overflow-hidden",children:e.jsxs("div",{className:"border-t border-border p-5",children:[e.jsx("dl",{className:"grid gap-3 sm:grid-cols-2 lg:grid-cols-4",children:[{label:"Capital",icon:fe,value:j(a.starting_capital)},{label:"Universe",icon:le,value:We([a.strategy_index??((Fe=a.portfolio)==null?void 0:Fe.indexes)??[]].flat().map(t=>ce(String(t))))},{label:"Sector",icon:Yt,value:[a.sector??[]].flat().filter(Boolean).join(", ")||"All sectors"},{label:"Rebalance Frequency",icon:de,value:String(a.rebalance_frequency??"")},{label:"Rebalance Date",icon:Vt,value:String(a.rebalance_date??"")},{label:"No of Stocks",icon:we,value:String(n(a.entry_rank))},{label:"Exit Rank",icon:_e,value:String(n(a.exit_rank))},...((Te=a.portfolio)==null?void 0:Te.stock_rollover)===!0?[{label:"Stock Rollover",icon:de,value:"On"}]:[],...((Ae=a.portfolio)==null?void 0:Ae.price_filter_status)===!0?[{label:"Price Filter",icon:je,value:Ft(a.portfolio)}]:[],...me?[{label:"Score Model",icon:ve,value:a.score_model||String(((Ve=a.portfolio)==null?void 0:Ve.score_model)??"current")}]:[]].filter(t=>v!=="score"||["Capital","Universe","Sector","No of Stocks","Score Model","Price Filter","Stock Rollover"].includes(t.label)).map(t=>e.jsxs("div",{className:"flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-3 transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_10px_20px_-14px_rgb(var(--nx-primary-rgb)/0.8)]",children:[e.jsx("span",{className:"flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary",children:e.jsx(t.icon,{className:"size-4","aria-hidden":"true"})}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("dt",{className:"text-[11px] font-semibold uppercase tracking-wide text-muted",children:t.label}),e.jsx("dd",{className:"break-words font-heading text-[14.5px] font-bold capitalize text-heading",children:t.value||"—"})]})]},t.label))}),e.jsxs("div",{className:"mt-3 flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/[0.06] px-3.5 py-3",children:[e.jsx("span",{className:"flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white",children:e.jsx(Lt,{className:"size-4","aria-hidden":"true"})}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wide text-primary",children:"Formula"}),e.jsx("div",{className:"mt-0.5 break-words font-mono text-[13px] font-semibold leading-relaxed text-heading",children:a.formula?_t(String(a.formula)):"N/A"})]})]})]})})})]}):null,v==="holdings"||H?e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:Qe,children:[e.jsx(Je,{icon:e.jsx(qt,{className:"size-[18px]","aria-hidden":"true"}),title:"Portfolio Metrics",caption:"Live values"}),e.jsx("div",{className:"nx-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4",children:[{label:"Current Investment",icon:Ut,value:j(a.current_investment??w.currentInvestment)},{label:"Current Value",icon:fe,value:j(a.current_value??w.currentValue),sub:tt(w.totalReturnsPercent)},ue("Total Returns",w.totalReturnsValue,w.totalReturnsValue,w.totalReturnsPercent),{label:"Total Holdings",icon:le,value:String(w.totalHoldings),sub:"active"},{label:"Idle Cash",icon:je,value:j(n(a.idle_cash)),sub:"uninvested"},ue("Day Returns",w.dayReturnsValue,w.dayReturnsValue,w.dayReturnsPercent),ue("Un-Realized Returns",a.unrealized_returns_value??w.unrealizedReturnsValue,w.unrealizedReturnsValue,w.unrealizedReturnsPercent),ue("Realized Returns",w.realizedReturnsValue,w.realizedReturnsValue,w.realizedReturnsPercent)].map(t=>e.jsx(Rt,{k:t},t.label))})]}),e.jsx(K,{title:"Active Holdings",icon:e.jsx(Ke,{className:"size-[18px]","aria-hidden":"true"}),rows:at,footer:t=>{const o=Y(t,d=>d.costValue);return{serial_no:"Total",investment:j(o),day_pnl:ke(Y(t,d=>d.dayValue),Y(t,d=>d.dayBase)),total_pnl:ke(Y(t,d=>d.totalValue),o)}},searchPlaceholder:"Search company, sector, entry date...",columns:[{key:"serial_no",label:"S.No"},{key:"entry_date",label:"Entry Date"},{key:"company_name",label:"Company"},{key:"sector",label:"Sector"},{key:"qty",label:"Qty",align:"right"},{key:"investment",label:"Investment",align:"right"},{key:"entry_price",label:"Entry",align:"right"},{key:"ltp",label:"LTP",align:"right"},{key:"day_pnl",label:"Day P&L",align:"right",formatter:t=>e.jsx("span",{className:t.dayPnlPositive?"positive":t.dayPnlNegative?"negative":"",children:t.day_pnl})},{key:"total_pnl",label:"Total P&L",align:"right",formatter:t=>e.jsx("span",{className:t.totalPnlPositive?"positive":t.totalPnlNegative?"negative":"",children:t.total_pnl})}]}),De.length?e.jsx(K,{title:"Exited Holdings",icon:e.jsx(_e,{className:"size-[18px]","aria-hidden":"true"}),rows:De,footer:t=>{const o=Y(t,d=>d.costValue);return{serial_no:"Total",investment:j(o),pnl_text:ke(Y(t,d=>d.pnlValue),o)}},searchPlaceholder:"Search company, sector, entry date, exit date...",columns:[{key:"serial_no",label:"S.No"},{key:"entry_date",label:"Entry Date"},{key:"company_name",label:"Company"},{key:"sector",label:"Sector"},{key:"qty",label:"Qty",align:"right"},{key:"investment",label:"Investment",align:"right"},{key:"entry_price",label:"Entry Price",align:"right"},{key:"exit_date",label:"Exit Date"},{key:"exit_price",label:"Exit Price",align:"right"},{key:"pnl_text",label:"P&L",align:"right",formatter:t=>e.jsx("span",{className:t.pnlPositive?"positive":t.pnlNegative?"negative":"",children:t.pnl_text})}]}):null,Ee.length?e.jsx(K,{title:"Skipped Stocks",icon:e.jsx(Ot,{className:"size-[18px]","aria-hidden":"true"}),rows:Ee,searchPlaceholder:"Search company, sector...",columns:[{key:"serial_no",label:"S.No"},{key:"date",label:"Date"},{key:"company_name",label:"Company"},{key:"sector",label:"Sector"},{key:"rank",label:"Rank",align:"right"},{key:"price",label:"1 Share Costs",align:"right"},{key:"budget",label:"Budget",align:"right"},{key:"reason",label:"Why it was skipped"}]}):null]}):v==="trend"?O?e.jsx(St,{data:O,idleCash:n(a.idle_cash)}):e.jsx("div",{className:"rounded-xl border border-dashed border-border bg-card py-14 text-center text-sm text-muted",children:ee?"Loading portfolio trend…":"Trend not loaded. Click Portfolio Trend again."}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"text-[13px] text-muted",children:"Today's ranking using this portfolio's formula."}),c.length?null:e.jsx("div",{className:"rounded-xl border border-dashed border-border bg-card py-14 text-center text-sm text-muted",children:N?"Scoring stocks…":"No score yet. Click Refresh Score below."}),f.length?e.jsxs(e.Fragment,{children:[e.jsx(Mt,{summary:{total_capital:n($==null?void 0:$.total_capital),used_capital:n($==null?void 0:$.used_capital),remaining_capital:n($==null?void 0:$.remaining_capital)},picks:f,topN:f.length,reuseLeftoverCash:!!((Le=a.portfolio)!=null&&Le.reuse_leftover_cash)}),e.jsx(K,{title:"EOD Investment Result",rows:nt,searchPlaceholder:"Search symbol, sector, universe...",columns:[{key:"rank",label:"Rank"},{key:"universe",label:"Index"},{key:"symbol",label:"Symbol"},{key:"sector",label:"Sector"},{key:"last_price",label:"Last Price",align:"right"},{key:"score",label:"Score",align:"right"},{key:"qty",label:"Qty",align:"right"},{key:"amount",label:"Amount",align:"right"},{key:"allocation",label:"Allocation",align:"right"}]})]}):null,c.length?e.jsx(K,{title:"EOD Score Rows",rows:st,searchPlaceholder:"Search symbol, sector, universe...",columns:[{key:"rank",label:"Rank"},{key:"universe",label:"Index"},{key:"symbol",label:"Symbol"},{key:"sector",label:"Sector"},{key:"last_price",label:"Last Price",align:"right"},{key:"score",label:"Score",align:"right"}]}):null]})]}):e.jsxs("div",{className:"scanner-portfolio-detail-empty",children:[e.jsx("h3",{children:"Portfolio detail unavailable"}),e.jsx("p",{children:"Current portfolio data load ஆகவில்லை."})]})]}),kt.createPortal(e.jsx("footer",{"data-fixed-bottom-bar":!0,className:"fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 shadow-[0_-10px_30px_-18px_rgba(1,19,22,0.35)] backdrop-blur",children:e.jsx("div",{className:"flex flex-wrap items-center justify-end gap-3 px-4 py-3 md:px-6",children:v==="score"&&!H?e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg border-2 border-primary bg-card px-4 text-sm font-bold text-primary transition hover:bg-primary hover:text-white disabled:cursor-wait disabled:opacity-60",onClick:ye,disabled:N||!a,children:[e.jsx(Ht,{className:`size-4 ${N?"animate-spin":""}`,"aria-hidden":"true"})," ",N?"Scoring...":"Refresh Score"]}),e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:brightness-100",onClick:()=>ie("Update Investments","Are you sure you want to update this portfolio with the current score-based investments?",He,()=>""),disabled:R||!c.length||!f.length,children:[e.jsx(Jt,{className:"size-4","aria-hidden":"true"})," Update Investments"]})]}):e.jsxs(e.Fragment,{children:[H||Ce||!a?null:e.jsxs("div",{className:"mr-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]",children:[se?e.jsxs("span",{className:"text-muted",children:["Next rebalance: ",e.jsx("b",{className:"text-heading",children:se})]}):null,ge?null:e.jsxs("span",{className:"inline-flex items-center gap-2 font-semibold text-body",children:["Manual rebalance",e.jsx(It,{checked:Q,onChange:Me,label:"Manual rebalance"}),e.jsx("span",{className:`w-7 text-[11px] font-bold uppercase ${Q?"text-primary":"text-muted"}`,children:Q?"On":"Off"})]})]}),H?e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-red-500 px-4 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60",onClick:()=>ie("Exit Gold","Are you sure you want to exit the current Gold investment?","prtfolio/exit_goldbees",t=>`Gold Exited Successfully. Exited count: ${n(t.exited_count)}. New buy count: ${n(t.new_buy_count)}.`),disabled:R||!a,children:[e.jsx(_e,{className:"size-4","aria-hidden":"true"})," Exit Gold"]}):e.jsxs("div",{className:"inline-flex flex-wrap items-center gap-3",children:[e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg border border-primary bg-primary/10 px-4 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50",onClick:()=>ie("Gold Investment","Are you sure you want to move this portfolio into Gold investment?","prtfolio/invest_goldbees",t=>`Gold Invested Successfully. Exited count: ${n(t.exited_count)}. New buy count: ${n(t.new_buy_count)}.`),disabled:R||!a,children:[e.jsx(je,{className:"size-4","aria-hidden":"true"})," Gold Investment"]}),Ce?e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50",onClick:()=>{A("score"),!c.length&&!N&&ye()},disabled:R||N,title:"No stocks are held: score and invest again",children:[e.jsx(ve,{className:"size-4","aria-hidden":"true"})," Score"]}):e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:brightness-100",onClick:()=>ie("Rebalance Portfolio","Are you sure you want to rebalance this portfolio now?",r?"prtfolio/combained_rebalance":"prtfolio/rebalance",t=>`Portfolio Rebalanced Successfully. Exited count: ${n(t.exited_count)}. New buy count: ${n(t.new_buy_count)}.`),disabled:R||!a||!(ge||Q),title:se?`Next rebalance: ${se}`:"This portfolio has no rebalance schedule",children:[e.jsx(de,{className:"size-4","aria-hidden":"true"})," ",lt]})]})]})})}),document.body)]})]})}const pr=`
.scanner-portfolio-detail-page {
  position: relative;
  /* room for the fixed action bar */
  padding-bottom: 88px;
  min-height: 100%;
  background: linear-gradient(180deg, var(--nx-surface) 0%, var(--nx-surface) 45%, var(--nx-surface) 100%);
  color: var(--nx-heading);
  font-feature-settings: "tnum" 1, "cv11" 1;
}

.scanner-portfolio-detail-shell {
  display: grid;
  gap: 18px;
}

.scanner-portfolio-detail-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1250;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(9, 20, 39, 0.45);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.scanner-portfolio-detail-modal {
  width: min(440px, calc(100vw - 32px));
  background: var(--nx-card);
  border: 1px solid var(--nx-border);
  border-radius: 20px;
  box-shadow: 0 24px 70px rgba(11, 35, 64, 0.28);
  padding: 30px 30px 26px;
  animation: scannerConfirmPopIn 0.2s ease-out;
}

.scanner-portfolio-detail-modal h3 {
  margin: 0 0 10px;
  font-size: 19px;
  font-weight: 800;
  color: var(--nx-heading);
}

.scanner-portfolio-detail-modal p {
  margin: 0 0 22px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--nx-body);
}

.scanner-portfolio-detail-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.scanner-portfolio-detail-modal-btn {
  border-radius: 10px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s ease, opacity 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

.scanner-portfolio-detail-modal-btn.secondary {
  border: 1px solid var(--nx-border);
  background: var(--nx-card);
  color: var(--nx-heading);
}

.scanner-portfolio-detail-modal-btn.secondary:hover {
  background: var(--nx-surface);
  border-color: var(--nx-border);
}

.scanner-portfolio-detail-modal-btn.primary {
  border: 1px solid var(--nx-primary);
  background: linear-gradient(135deg, var(--nx-primary) 0%, var(--nx-primary) 100%);
  color: #fff;
  box-shadow: 0 8px 18px -6px rgba(18, 132, 208, 0.55);
}

.scanner-portfolio-detail-modal-btn.primary:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--nx-primary) 0%, var(--nx-primary-dark) 100%);
  transform: translateY(-1px);
  box-shadow: 0 10px 22px -6px rgba(18, 132, 208, 0.6);
}

.scanner-portfolio-detail-modal-btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

.scanner-portfolio-detail-loading,
.scanner-portfolio-detail-empty,
.scanner-portfolio-detail-error {
  background: var(--nx-card);
  border: 1px solid var(--nx-border);
  border-radius: 18px;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 10px 30px -14px rgba(11, 65, 133, 0.16);
}

.scanner-portfolio-detail-error {
  padding: 14px 16px;
  font-size: 14px;
}

.scanner-portfolio-detail-error {
  color: #b91c1c;
  background: rgb(239 68 68 / 0.12);
  border-color: rgb(239 68 68 / 0.35);
}

@keyframes scannerConfirmPopIn {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes eod-spin {
  to { transform: rotate(360deg); }
}

.positive {
  color: #16a34a !important;
}

.negative {
  color: #e11d48 !important;
}

.scanner-portfolio-detail-loading,
.scanner-portfolio-detail-empty {
  display: grid;
  place-items: center;
  gap: 10px;
  padding: 46px 20px;
  text-align: center;
}

.scanner-portfolio-detail-spinner {
  width: 28px;
  height: 28px;
  border: 3px solid rgba(18, 132, 208, 0.2);
  border-top-color: var(--nx-primary);
  border-radius: 999px;
  animation: scanner-portfolio-detail-spin 0.9s linear infinite;
}

@keyframes scanner-portfolio-detail-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 820px) {
  

  

  

  

  

  

  

  

  

  

  

  

  

  

  .rb-result-columns {
    flex-direction: column;
  }

  .rb-col {
    min-width: 0;
  }
}

.rb-result-modal {
  width: min(1200px, calc(100vw - 32px));
  max-height: calc(100vh - 60px);
  overflow-y: auto;
  background: var(--nx-card);
  border: 1px solid var(--nx-border);
  border-radius: 20px;
  box-shadow: 0 24px 70px rgba(11, 35, 64, 0.3);
  display: flex;
  flex-direction: column;
  animation: scannerConfirmPopIn 0.2s ease-out;
}

.rb-result-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px 16px;
  border-bottom: 1px solid var(--nx-border);
  background: linear-gradient(135deg, var(--nx-surface), var(--nx-surface));
  border-radius: 20px 20px 0 0;
}

.rb-result-header h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  color: var(--nx-heading);
}

.rb-result-close {
  border: 1px solid var(--nx-border);
  background: var(--nx-card);
  color: var(--nx-primary);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s ease, color 0.15s ease;
}

.rb-result-close:hover {
  background: var(--nx-primary);
  color: #fff;
}

.rb-result-metrics {
  display: flex;
  gap: 0;
  border-bottom: 1px solid var(--nx-border);
  background: var(--nx-card);
}

.rb-metric {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 20px;
  border-right: 1px solid var(--nx-border);
}

.rb-metric:last-child {
  border-right: 0;
}

.rb-metric span {
  font-size: 11.5px;
  color: var(--nx-muted);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.rb-metric strong {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--nx-heading);
}

.rb-result-columns {
  display: flex;
  gap: 0;
  flex: 1;
}

.rb-col {
  flex: 1;
  min-width: 0;
  padding: 16px 18px;
  border-right: 1px solid var(--nx-border);
}

.rb-col:last-child {
  border-right: 0;
}

.rb-col-title {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 5px 10px;
  border-radius: 999px;
  display: inline-block;
  margin-bottom: 12px;
}

.rb-col-title.exit {
  background: rgb(239 68 68 / 0.12);
  color: #dc2626;
}

.rb-col-title.buy {
  background: rgb(34 197 94 / 0.12);
  color: #16a34a;
}

.rb-empty {
  font-size: 13px;
  color: var(--nx-muted);
  padding: 8px 0;
  margin: 0;
}

.rb-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.rb-table th {
  text-align: left;
  padding: 8px 10px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--nx-muted);
  border-bottom: 1px solid var(--nx-border);
  white-space: nowrap;
  background: var(--nx-surface);
}

.rb-table td {
  padding: 8px 10px;
  color: var(--nx-heading);
  border-bottom: 1px solid var(--nx-border);
  white-space: nowrap;
}

.rb-table tbody tr:hover td {
  background: var(--nx-surface);
}

.rb-table td.sym {
  font-weight: 700;
  color: var(--nx-heading);
}

.rb-table .positive { color: #16a34a; font-weight: 700; }
.rb-table .negative { color: #e11d48; font-weight: 700; }

.rb-result-footer {
  padding: 14px 24px;
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid var(--nx-border);
}
`,ur=`
.positive { color: #16a34a; font-weight: 700; }
.negative { color: #e11d48; font-weight: 700; }
.rb-result-metrics {
  display: flex;
  gap: 0;
  border-bottom: 1px solid var(--nx-border);
  background: var(--nx-card);
}

.rb-metric {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 20px;
  border-right: 1px solid var(--nx-border);
}

.rb-metric:last-child {
  border-right: 0;
}

.rb-metric span {
  font-size: 11.5px;
  color: var(--nx-muted);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.rb-metric strong {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: var(--nx-heading);
}

.rb-result-columns {
  display: flex;
  gap: 0;
  flex: 1;
}

.rb-col {
  flex: 1;
  min-width: 0;
  padding: 16px 18px;
  border-right: 1px solid var(--nx-border);
}

.rb-col:last-child {
  border-right: 0;
}

.rb-col-title {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 5px 10px;
  border-radius: 999px;
  display: inline-block;
  margin-bottom: 12px;
}

.rb-col-title.exit {
  background: rgb(239 68 68 / 0.12);
  color: #dc2626;
}

.rb-col-title.buy {
  background: rgb(34 197 94 / 0.12);
  color: #16a34a;
}

.rb-empty {
  font-size: 13px;
  color: var(--nx-muted);
  padding: 8px 0;
  margin: 0;
}

.rb-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.rb-table th {
  text-align: left;
  padding: 8px 10px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--nx-muted);
  border-bottom: 1px solid var(--nx-border);
  white-space: nowrap;
  background: var(--nx-surface);
}

.rb-table td {
  padding: 8px 10px;
  color: var(--nx-heading);
  border-bottom: 1px solid var(--nx-border);
  white-space: nowrap;
}

.rb-table tbody tr:hover td {
  background: var(--nx-surface);
}

.rb-table td.sym {
  font-weight: 700;
  color: var(--nx-heading);
}

.rb-table .positive { color: #16a34a; font-weight: 700; }
.rb-table .negative { color: #e11d48; font-weight: 700; }

@media (max-width: 820px) {
  

  

  

  

  

  

  

  

  

  

  

  

  

  

  .rb-result-columns {
    flex-direction: column;
  }

  .rb-col {
    min-width: 0;
  }
}
`;export{Vr as default};
