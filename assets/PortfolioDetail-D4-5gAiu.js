import{m as Re,a as bt,p as ht,r as p,j as e,P as gt,n as le,q as yt,W as fe,w as ft,a3 as _e,J as _t,i as Y,t as vt,I as jt,x as Nt}from"./index-74fMbdln.js";import{r as kt}from"./index-DJCYW9TW.js";import{M as Ue}from"./index-BkuyVrGr.js";import{P as St}from"./PortfolioTrendPanel-1hKrKIvt.js";import{P as wt}from"./PageBreadCrumb-B2Em5z4M.js";import{S as Rt}from"./Select-Vais_TKh.js";import{S as Qe,a as Je,K as Pt,A as Ct,b as zt,c as Et}from"./BacktestResultsOverview-tGF_wDsP.js";import{u as ce,C as ve,S as Dt,L as we,E as Mt,T as It,r as Ft,s as $t}from"./EodResults-CWFSStwC.js";import{a as Tt,b as At}from"./priceFilter-DLIvH5Mm.js";import{S as Vt}from"./StatusToast-BJCCTupm.js";import{C as Lt}from"./calendar-days-VuOEgLnb.js";import{C as je}from"./coins-U0wE_xa6.js";import{S as qt}from"./sigma-Ci3RaRXV.js";import{C as Ot,T as Bt}from"./triangle-alert-DnML_9e7.js";import{P as Ut,T as Ht}from"./trending-down-e9NeNHuc.js";import{T as Ke}from"./trending-up-Bx0Brj1U.js";import{R as Gt}from"./refresh-cw-DMhtg1YQ.js";import"./DailyReportTable-qO9dA5_h.js";import"./table-properties-C5uYnxWq.js";import"./chevrons-right-DTujWRkn.js";import"./backtestCharts-GHUtIeQm.js";import"./react-apexcharts.min-BBZiD3L-.js";import"./scale-bgpPgnCv.js";import"./arrow-right-BNZeS65c.js";import"./info-8Hblgx8a.js";import"./banknote-BYcwPONS.js";/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M16 16h.01",key:"1f9h7w"}],["path",{d:"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",key:"1iv0i2"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],Wt=Re("factory",Yt);/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]],de=Re("repeat",Qt);/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=[["path",{d:"M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21",key:"1vwh6y"}],["path",{d:"M3 7h18",key:"1uiuf2"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],Kt=Re("wallet-cards",Jt);function Xt(){const{user:r}=bt();return!!(r!=null&&r.is_admin||(r==null?void 0:r.role)==="subadmin")}const Zt=864e5,xe=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()),er=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,Xe=(r,s)=>Math.round((xe(s).getTime()-xe(r).getTime())/Zt);function tr({frequency:r,day:s,alternative:a,createdAt:y},m,v){const h=String(r||"").trim().toLowerCase(),g=Number(s);if(!Number.isInteger(g)||g<1)return null;const E=xe(v),D=[];if(h==="weekly"||h==="bi-weekly"){if(g>5)return null;const f=y?xe(new Date(y)):E,o=new Date(f);o.setDate(o.getDate()+(g-o.getDay()+7)%7);const j=h==="weekly"?7:14,R=Math.floor(Xe(o,E)/j)-1;for(let I=R;I<R+5;I+=1)D.push(new Date(o.getFullYear(),o.getMonth(),o.getDate()+I*j))}else if(h==="monthly"||h==="bi-monthly"||h==="quarterly"){const f=h==="bi-monthly"?g+7:g;for(let o=-1;o<=8;o+=1){const j=new Date(E.getFullYear(),E.getMonth()+o,1);h==="quarterly"&&j.getMonth()%3!==0||D.push(new Date(j.getFullYear(),j.getMonth(),f))}}else return null;const x=a==="previous_day"?-1:1;for(const f of D){const o=new Date(f);for(;o.getDay()===0||o.getDay()===6||m.has(er(o));)o.setDate(o.getDate()+x);if(o>=E)return o}return null}const A="https://scanner.finedgealgo.com/scanner".replace(/\/+$/,""),rr=5,ar=[5,10,15,50,100],He="__custom_update_investments__";function Ne(r,s){const a=r[s];return s>0&&r[s-1].align==="right"&&(!a.align||a.align==="left")?"pl-9":""}const ke=(r,s)=>e.jsx("span",{className:r>0?"positive":r<0?"negative":"",children:`${r.toFixed(2)} (${(s>0?r/s*100:0).toFixed(2)}%)`}),W=(r,s)=>r.reduce((a,y)=>a+s(y),0);function Ge(r,s){return r.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(a,y,m)=>{const v=m.split(",").map(h=>h.trim()).filter(Boolean).map(h=>h.startsWith(s)?h:`${s} ${h}`).join(", ");return v?`${y}
  ${v} {`:a})}function n(r,s=0){const a=Number(r);return Number.isFinite(a)?a:s}function w(r){return`₹ ${n(r).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`}function nr(r){return`${n(r).toFixed(2)}%`}function Ye(r){return Math.round(n(r)).toLocaleString("en-IN")}function pe(r){if(!r)return"N/A";const s=new Date(String(r));return Number.isNaN(s.getTime())?String(r):new Intl.DateTimeFormat("en-IN",{dateStyle:"medium",timeStyle:"short"}).format(s)}function We(r){if(Array.isArray(r)){const a=r.map(y=>String(y??"").trim()).filter(Boolean);return a.length?a.join(", "):"N/A"}return String(r??"").trim()||"N/A"}function B(r){return n(r.position_qty??r.qty??r.quantity)}function Ze(r){return n(r.exited_qty??r.exit_qty??r.position_qty??r.qty??r.quantity)}function sr(r){return r.exit_overall_pnl_amount!==void 0&&r.exit_overall_pnl_amount!==null?n(r.exit_overall_pnl_amount):n(r.overall_pnl_amount)}function ir(r){const s=n(r.entry_price),a=Ze(r);return s*a}function et(r,s){if(!s)return!1;const a=new Date(r).toDateString(),y=new Date(String(s)).toDateString();return a===y}function Z(r){return n(r.rank??r.Rank,Number.MAX_SAFE_INTEGER)}function or(r,s,a,y){const m={totalHoldings:s.length,currentInvestment:0,currentValue:0,totalReturnsValue:0,totalReturnsPercent:0,dayReturnsValue:0,dayReturnsPercent:0,realizedReturnsValue:0,realizedReturnsPercent:0,unrealizedReturnsValue:0,unrealizedReturnsPercent:0};s.forEach(x=>{const f=n(x.entry_price),o=B(x),j=n(x.ltp,f),R=n(x.yesterday_close,j),N=et(y,x.entry_date)?(j-f)*o:(j-R)*o;m.currentInvestment+=f*o,m.currentValue+=j*o,m.dayReturnsValue+=N});const v=m.currentValue-m.currentInvestment;m.dayReturnsPercent=m.currentValue>0?m.dayReturnsValue/m.currentValue*100:0;let h=0,g=0;a.forEach(x=>{h+=sr(x),g+=ir(x)});const E=n(r==null?void 0:r.starting_capital,1e6);m.realizedReturnsValue=h,m.realizedReturnsPercent=E>0?h/E*100:0,m.totalReturnsValue=v+h;const D=m.currentInvestment+g;return m.totalReturnsPercent=D>0?m.totalReturnsValue/D*100:0,m.unrealizedReturnsValue=n(r==null?void 0:r.unrealized_returns_value,v),m.unrealizedReturnsPercent=D>0?m.unrealizedReturnsValue/D*100:0,m}function ee(r){return r==null?"":typeof r=="string"?r:typeof r=="number"||typeof r=="boolean"?String(r):JSON.stringify(r)}function lr(r,s){const a=Number(r),y=Number(s);return Number.isFinite(a)&&Number.isFinite(y)?a-y:ee(r).localeCompare(ee(s),void 0,{sensitivity:"base",numeric:!0})}function cr(r){return Object.values(r).map(s=>ee(s)).join("|")}const Se=r=>`-mb-px inline-flex h-11 items-center gap-2 border-b-[3px] px-4 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-60 ${r?"border-primary text-primary":"border-transparent text-muted hover:text-heading"}`;function X({title:r,rows:s,columns:a,searchPlaceholder:y,icon:m,caption:v,action:h,footer:g}){const[E,D]=p.useState(""),[x,f]=p.useState(null),[o,j]=p.useState(15),[R,I]=p.useState(0),N=p.useDeferredValue(E),u=p.useMemo(()=>{const c=N.trim().toLowerCase();return c?s.filter(P=>a.some(_=>_.searchable===!1?!1:ee(P[_.key]).toLowerCase().includes(c))):s},[a,N,s]),k=p.useMemo(()=>g?g(u):{},[g,u]),C=p.useMemo(()=>x?[...u].sort((c,P)=>{const _=lr(c[x.key],P[x.key]);return x.direction==="asc"?_:-_}):u,[u,x]),F=Math.max(1,Math.ceil(C.length/o)),$=Math.min(R,F-1),T=$*o,te=C.slice(T,T+o);p.useEffect(()=>{I(0)},[N,o]);const me=c=>{f(P=>!P||P.key!==c?{key:c,direction:"asc"}:P.direction==="asc"?{key:c,direction:"desc"}:null)},S=c=>c==="right"?"text-right":c==="center"?"text-center":"text-left",L="inline-flex size-8 items-center justify-center rounded-lg text-muted transition hover:bg-surface-alt hover:text-heading disabled:cursor-not-allowed disabled:opacity-40";return e.jsxs("section",{className:Qe,children:[e.jsx(Je,{icon:m??e.jsx(we,{className:"size-[18px]","aria-hidden":"true"}),title:r,caption:v??`${s.length} stock${s.length===1?"":"s"}`,right:h}),e.jsxs("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("label",{className:"relative",children:[e.jsx(vt,{className:"pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted","aria-hidden":"true"}),e.jsx("input",{value:E,onChange:c=>D(c.target.value),placeholder:y,className:"h-9 w-[270px] max-w-full rounded-lg border border-border bg-card pl-9 pr-3 text-[13px] text-heading outline-none transition placeholder:text-muted hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/15"})]}),e.jsxs("div",{className:"flex items-center gap-2 text-[12.5px] text-muted",children:["Rows per page",e.jsx("div",{className:"w-[88px]",children:e.jsx(Rt,{className:"h-8! min-h-8 rounded-lg! px-2.5! text-[12.5px] shadow-none!",menuClassName:"p-1",optionClassName:"rounded-md py-1.5",selectedOptionClassName:"rounded-md py-1.5",options:ar.map(c=>({value:String(c),label:String(c)})),value:String(o),onChange:c=>j(Number(c))})})]})]}),e.jsx("div",{className:"overflow-x-auto [scrollbar-width:thin]",children:e.jsxs("table",{className:"w-full min-w-[900px] border-separate border-spacing-0 text-[13px]",children:[e.jsx("thead",{children:e.jsx("tr",{children:a.map((c,P)=>{const _=(x==null?void 0:x.key)===c.key,U=_?(x==null?void 0:x.direction)==="asc"?zt:Et:Ct;return e.jsx("th",{className:`bg-primary px-3 py-2 text-white first:rounded-l-lg last:rounded-r-lg dark:bg-primary/85 ${S(c.align)} ${Ne(a,P)}`,children:e.jsxs("button",{type:"button",onClick:()=>me(c.key),className:`inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase leading-5 tracking-[0.06em] ${c.align==="right"?"flex-row-reverse":""}`,children:[c.label,e.jsx(U,{className:`size-4 ${_?"":"opacity-60"}`,"aria-hidden":"true"})]})},c.key)})})}),e.jsxs("tbody",{children:[te.map((c,P)=>e.jsx("tr",{className:`transition-colors hover:bg-primary/[0.07] [&>td:first-child]:rounded-l-lg [&>td:last-child]:rounded-r-lg ${P%2?"bg-surface dark:bg-white/[0.03]":"bg-card"}`,children:a.map((_,U)=>e.jsx("td",{className:`border-b border-border/60 px-3 py-2.5 font-medium tabular-nums text-heading ${S(_.align)} ${Ne(a,U)}`,children:_.formatter?_.formatter(c,T+P):ee(c[_.key]??"—")},_.key))},cr(c))),te.length?null:e.jsx("tr",{children:e.jsx("td",{colSpan:a.length,className:"py-10 text-center text-[13px] text-muted",children:"No stocks match your search."})})]}),g&&u.length?e.jsx("tfoot",{children:e.jsx("tr",{className:"bg-primary/[0.07] [&>td:first-child]:rounded-l-lg [&>td:last-child]:rounded-r-lg",children:a.map((c,P)=>e.jsx("td",{className:`px-3 py-3 font-bold tabular-nums text-heading ${S(c.align)} ${Ne(a,P)}`,children:k[c.key]??""},c.key))})}):null]})}),e.jsxs("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("span",{className:"text-[12.5px] text-muted",children:["Showing ",e.jsx("b",{className:"text-heading",children:C.length?T+1:0}),"–",e.jsx("b",{className:"text-heading",children:Math.min(T+o,C.length)})," of"," ",e.jsx("b",{className:"text-heading",children:C.length})]}),e.jsxs("nav",{className:"flex items-center gap-1","aria-label":"Pagination",children:[e.jsx("button",{type:"button",className:L,disabled:$===0,onClick:()=>I($-1),"aria-label":"Previous page",children:e.jsx(jt,{className:"size-4"})}),e.jsxs("span",{className:"px-2 text-[12.5px] text-muted",children:["Page ",e.jsx("b",{className:"text-heading",children:$+1})," of ",F]}),e.jsx("button",{type:"button",className:L,disabled:$>=F-1,onClick:()=>I($+1),"aria-label":"Next page",children:e.jsx(Nt,{className:"size-4"})})]})]})]})}function dr(r,s){var R,I,N;const a=((r==null?void 0:r.investments)??[]).filter(u=>n(u.position_status,1)===1).reduce((u,k)=>u+n(k.ltp)*B(k),0),y=Math.max(0,n(r==null?void 0:r.idle_cash)+a),m=Math.max(1,n(r==null?void 0:r.entry_rank,0)),v=m>0?y/m:0;let h=0;const g=[...s].sort((u,k)=>Z(u)-Z(k)),E=((R=r==null?void 0:r.portfolio)==null?void 0:R.stock_rollover)===!0?Ft(g,m,n(r==null?void 0:r.exit_rank),y,Z,u=>n(u.last_price)):g.slice(0,m),D=!!((I=r==null?void 0:r.portfolio)!=null&&I.reuse_leftover_cash),x=[];let f=0;const o=E.map((u,k)=>{const C=n(u.last_price),F=C>0?Math.floor(v/C):0,$=F*C;return h+=$,F===0?(x.push(k),f+=v):f+=v-$,{Investment:Number(v.toFixed(2)),last_price:Number(C.toFixed(2)),qty:F,rank:Z(u),universe:String(u.universe??""),sector:String(u.sector??""),score:Number(n(u.score).toFixed(6)),symbol:String(u.symbol??""),amount:Number($.toFixed(2)),perf_1M:Number(n(u.perf_1M).toFixed(6)),perf_3M:Number(n(u.perf_3M).toFixed(6)),perf_6M:Number(n(u.perf_6M).toFixed(6)),perf_1Y:Number(n(u.perf_1Y).toFixed(6)),vol_1M:Number(n(u.vol_1M).toFixed(6)),vol_3M:Number(n(u.vol_3M).toFixed(6)),vol_6M:Number(n(u.vol_6M).toFixed(6)),vol_1Y:Number(n(u.vol_1Y).toFixed(6))}});for(const u of x){const k=o[u];if(k.last_price<=0||f<k.last_price)continue;const C=D?Math.floor(f/k.last_price):1,F=C*k.last_price;h+=F,f-=F,k.qty=C,k.amount=Number(F.toFixed(2))}for(const u of o)u.qty===0&&(u.skip_reason=$t(u.last_price,v,f,((N=r==null?void 0:r.portfolio)==null?void 0:N.stock_rollover)===!0));const j={total_capital:y,used_capital:Number(h.toFixed(2)),remaining_capital:Number((y-h).toFixed(2))};return{suggestions:o,summary:j}}function pr(){return e.jsx("span",{className:"scanner-portfolio-detail-spinner","aria-hidden":"true"})}const tt=r=>{const s=n(r);return`${s>0?"+":""}${nr(s)}`};function ue(r,s,a,y){return{label:r,icon:a<0?Ht:Ke,value:w(s),tone:a>0?"up":a<0?"down":"flat",sub:tt(y)}}function Lr({combined:r=!1}){var Fe,$e,Te,Ae,Ve,Le;const{strategyId:s=""}=ht(),[a,y]=p.useState(null),[m,v]=p.useState(!0),[h,g]=p.useState(""),[E,D]=p.useState(null),[x,f]=p.useState(null),[o,j]=p.useState(null),[R,I]=p.useState(!1),[N,u]=p.useState(!1),[k,C]=p.useState(!1),[F,$]=p.useState(null),[T,te]=p.useState(!1),me=Xt(),[S,L]=p.useState("holdings"),[c,P]=p.useState([]),[_,U]=p.useState([]),[V,Pe]=p.useState(null),[Q,rt]=p.useState(()=>new Date);function be(t){D({id:Date.now(),message:t,variant:"success"})}async function re(t){try{t!=null&&t.silent||(v(!0),g(""));const i=r?`${A}/live_prices/combained_strategy/${encodeURIComponent(s)}`:`${A}/live_prices/strategy/${encodeURIComponent(s)}`,d=r?`${A}/combainedDetailPortfolio/${encodeURIComponent(s)}`:`${A}/detailPortfolio/${encodeURIComponent(s)}`;let b,l;try{if(b=await Y(i),l=await b.json().catch(()=>({})),!b.ok)throw new Error(l&&typeof l=="object"&&("detail"in l||"message"in l)?String(l.detail||l.message):"Live portfolio endpoint unavailable.")}catch{if(b=await Y(d),l=await b.json().catch(()=>({})),!b.ok)throw new Error(l&&typeof l=="object"&&("detail"in l||"message"in l)?String(l.detail||l.message):"Unable to load portfolio detail.")}y(l&&typeof l=="object"?l:null)}catch(i){t!=null&&t.silent||g(i instanceof Error?i.message:"Unable to load portfolio detail.")}finally{t!=null&&t.silent||v(!1)}}p.useEffect(()=>{const t=window.setInterval(()=>{rt(new Date)},1e3);return()=>window.clearInterval(t)},[]),p.useEffect(()=>{if(!s){g("Portfolio id is missing."),v(!1);return}re().catch(()=>{})},[r,s]);const H=p.useMemo(()=>(a==null?void 0:a.investments)??[],[a]),q=p.useMemo(()=>H.filter(t=>n(t.position_status,1)===1),[H]),ae=p.useMemo(()=>H.filter(t=>{const i=n(t.position_status,1);return i===2?!0:i===1?!!(t.primary_exit_date||t.secondary_exit_date):!1}),[H]),G=p.useMemo(()=>q.some(t=>{const i=String(t.symbol??"").trim().toUpperCase();return i==="GOLDBEES"||i==="GOLDBEES"}),[q]),Ce=!!a&&q.length===0,ze=!!a;p.useEffect(()=>{if(!ze)return;let t=!1;const i=window.setInterval(async()=>{t||(t=!0,await re({silent:!0}),t=!1)},rr*1e3);return()=>window.clearInterval(i)},[ze,r,s]);const z=p.useMemo(()=>or(a,q,ae,Q),[a,q,ae,Q]),at=p.useMemo(()=>q.map((t,i)=>{const d=et(Q,t.entry_date),b=n(d?t.overall_pnl_amount:t.today_pnl),l=n(d?t.overall_pnl_percent:t.today_change),M=n(t.overall_pnl_amount);return{serial_no:i+1,company_name:String(t.company_name??"N/A"),sector:String(t.sector||"–"),qty:Ye(B(t)),investment:w(n(t.investment_amount)||n(t.entry_price)*B(t)),entry_date:pe(t.entry_date),entry_price:n(t.entry_price).toFixed(2),ltp:n(t.ltp).toFixed(2),costValue:n(t.investment_amount)||n(t.entry_price)*B(t),dayValue:b,dayBase:d?n(t.investment_amount)||n(t.entry_price)*B(t):n(t.ltp)*B(t)-b,totalValue:M,day_pnl:`${b.toFixed(2)} (${l.toFixed(2)}%)`,total_pnl:`${n(t.overall_pnl_amount).toFixed(2)} (${n(t.overall_pnl_percent).toFixed(2)}%)`,dayPnlPositive:b>0,dayPnlNegative:b<0,totalPnlPositive:M>0,totalPnlNegative:M<0}}),[q,Q]),Ee=p.useMemo(()=>H.filter(t=>n(t.position_status,1)===3).map((t,i)=>({serial_no:i+1,date:pe(t.entry_date),company_name:String(t.company_name??t.symbol??"N/A"),sector:String(t.sector||"–"),rank:String(t.rank??"–"),price:w(t.entry_price),budget:w(t.budget),reason:String(t.skip_reason||"—")})),[H]),De=p.useMemo(()=>ae.map((t,i)=>{const d=n(t.overall_pnl_amount),b=Ze(t);return{serial_no:i+1,exit_type:t.secondary_exit_date?"Primary":"Secondary",company_name:String(t.company_name??"N/A"),sector:String(t.sector||"–"),entry_date:pe(t.entry_date),qty:Ye(b),investment:w(n(t.investment_amount)||n(t.entry_price)*b),entry_price:n(t.entry_price).toFixed(2),exit_price:n(t.exit_price).toFixed(2),exit_date:pe(t.exit_date),pnl_text:`${n(t.overall_pnl_amount).toFixed(2)} (${n(t.overall_pnl_percent).toFixed(2)}%)`,costValue:n(t.investment_amount)||n(t.entry_price)*b,pnlValue:d,pnlPositive:d>0,pnlNegative:d<0}}),[ae]),nt=p.useMemo(()=>_.map(t=>({rank:t.rank,universe:ce(t.universe),symbol:t.symbol,sector:t.sector,last_price:t.last_price.toFixed(2),score:t.score.toFixed(6),qty:String(t.qty),amount:w(t.amount),allocation:w(t.Investment)})),[_]),st=p.useMemo(()=>c.map(t=>({rank:String(Z(t)),universe:ce(String(t.universe??"")),symbol:String(t.symbol??""),sector:String(t.sector??""),last_price:n(t.last_price).toFixed(2),score:n(t.score).toFixed(6)})),[c]),it=(a==null?void 0:a.strategy_name)||(a==null?void 0:a.portfolio_name)||"Portfolio Detail",[J,Me]=p.useState(!1),[Ie,ot]=p.useState(new Set);p.useEffect(()=>{fetch(`${A}/market_holidays`).then(t=>t.ok?t.json():null).then(t=>{Array.isArray(t==null?void 0:t.dates)&&ot(new Set(t.dates))}).catch(()=>{})},[]);const he=Q.toDateString(),K=p.useMemo(()=>{var t,i;return a?tr({frequency:String(a.rebalance_frequency??""),day:String(a.rebalance_date??""),alternative:String(((t=a.portfolio)==null?void 0:t.alternative_rebalance_day)??""),createdAt:String(((i=a.portfolio)==null?void 0:i.created_at)??"")},Ie,new Date(he)):null},[a,Ie,he]),ne=K?Xe(new Date(he),K):null,ge=ne===0,lt=N?"Working...":J?"Manual Rebalance":ne===null?"Rebalance date not set":ge?"Rebalance Today":`Rebalance in ${ne} day${ne===1?"":"s"}`,se=K==null?void 0:K.toLocaleDateString("en-GB",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});async function ct(t,i){try{u(!0);const d=await Y(`${A}/${t}/${encodeURIComponent(s)}`),b=await d.json().catch(()=>({}));if(!d.ok)throw new Error(b&&(b.detail||b.message)||"Action failed.");return be(i(b)),await re({silent:!0}),b}catch(d){return g(d instanceof Error?d.message:"Action failed."),{}}finally{u(!1)}}function ie(t,i,d,b){f({title:t,message:i,endpoint:d,successMessage:b})}async function dt(){if(!x)return;const t=x;if(f(null),t.endpoint===He){await ut();return}const i=await ct(t.endpoint,t.successMessage);if(t.endpoint.endsWith("rebalance")&&Me(!1),(t.endpoint==="prtfolio/rebalance"||t.endpoint==="prtfolio/combained_rebalance")&&(Array.isArray(i.exited_stocks)||Array.isArray(i.insert_status))){const d=(i.exited_stocks??[]).map(l=>({symbol:l.symbol,entry_price:n(l.entry_price),exit_price:n(l.exit_price),exit_qty:n(l.exit_qty),entry_value:n(l.entry_amount),exit_value:n(l.exit_value),realized_profit:n(l.pnl)})),b=(i.insert_status??[]).map(l=>({symbol:l.symbol,rank:n(l.rank),sector:l.sector??"",entry_price:n(l.entry_price),qty:n(l.qty),investment_amount:n(l.investment_amount),score:n(l.score)}));j({total_realized_profit:Number(i.total_realized_profit)||d.reduce((l,M)=>l+M.realized_profit,0),exit_stock_value:Number(i.exit_stock_value)||d.reduce((l,M)=>l+n(M.exit_value),0),remaining_capital_after:Number(i.remaining_capital_after??0),new_buy_amount:Number(i.new_buy_amount)||b.reduce((l,M)=>l+n(M.investment_amount),0),exited_stocks:d,new_stocks:b,skipped_stocks:(i.skipped_stocks??[]).map(l=>({symbol:String(l.symbol??""),rank:n(l.rank),entry_price:n(l.entry_price),reason:String(l.reason??"")}))})}}async function ye(){var t,i,d,b,l;if(a)try{I(!0),g("");const M=String(a.formula_1??"").trim().length>0,oe=At(a.portfolio??{}),xt={index_name:a.strategy_index??((t=a.portfolio)==null?void 0:t.indexes)??[],sectors:a.sector??((i=a.portfolio)==null?void 0:i.sectors)??[],min_price:oe.min,max_price:oe.max,top_n:n(a.entry_rank,0),total_capital:n(a.current_value,0),score_date:new Date().toISOString().split("T")[0],formula:a.formula??"",score_model:a.score_model??String(((d=a.portfolio)==null?void 0:d.score_model)??"current"),...M?{index_name_1:a.strategy_index??((b=a.portfolio)==null?void 0:b.indexes)??[],sectors_1:a.sector??((l=a.portfolio)==null?void 0:l.sectors)??[],min_price_1:oe.min,max_price_1:oe.max,top_n_1:n(a.entry_rank_1,n(a.entry_rank,0)),total_capital_1:n(a.current_value,0),score_date_1:new Date().toISOString().split("T")[0],formula_1:a.formula_1??a.formula??""}:{}},mt=M?`${A}/eod_scoring_combained`:`${A}/eod_scoring`,qe=await Y(mt,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(xt)}),O=await qe.json().catch(()=>({}));if(!qe.ok)throw new Error(O&&(O.detail||O.message)||"Unable to fetch score.");const Oe=Array.isArray(O==null?void 0:O.stocks_scored)?O.stocks_scored:[],Be=dr(a,Oe);P(Oe),U(Be.suggestions),Pe(Be.summary),be("Score fetched successfully.")}catch(M){g(M instanceof Error?M.message:"Unable to fetch score.")}finally{I(!1)}}async function pt(){if(s)try{C(!0),g("");const t=await Y(`${A}/portfolioTrend/${encodeURIComponent(s)}`),i=await t.json().catch(()=>({}));if(!t.ok)throw new Error(i&&(i.detail||i.message)||"Unable to load portfolio trend.");$(i)}catch(t){g(t instanceof Error?t.message:"Unable to load portfolio trend.")}finally{C(!1)}}async function ut(){try{if(!c.length)throw new Error("Please fetch score before updating investments.");if(!_.length)throw new Error("No investment suggestions available to update.");u(!0);const t={portfolio_strategy_id:s,invest_stock_data:_,score_data:c,total_capital:n(a==null?void 0:a.current_value,0),top_n:n(a==null?void 0:a.entry_rank,0)},i=await Y(`${A}/update_portfolio`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),d=await i.json().catch(()=>({}));if(!i.ok)throw new Error(d&&(d.detail||d.message)||"Unable to update investments.");be(`Investments updated successfully (${Number((d==null?void 0:d.inserted_investments)||0)} rows).`),await re({silent:!0}),P([]),U([]),Pe(null),L("holdings")}catch(t){g(t instanceof Error?t.message:"Unable to update investments.")}finally{u(!1)}}return e.jsxs(e.Fragment,{children:[e.jsx(gt,{title:"Scanner Portfolio Detail",description:"Sigma scanner portfolio detail"}),e.jsxs("div",{className:"scanner-portfolio-detail-page",children:[e.jsx("style",{children:Ge(ur,".scanner-portfolio-detail-page")}),e.jsx(wt,{pageTitle:it}),e.jsxs("div",{className:"scanner-portfolio-detail-shell",children:[e.jsx(Vt,{toast:E,onClose:()=>D(null)}),e.jsxs(Ue,{isOpen:!!x,onClose:()=>f(null),className:"m-4 w-full max-w-[440px] overflow-hidden p-0",children:[e.jsx("div",{className:"border-b border-border bg-surface px-5 py-4",children:e.jsx("h4",{className:"m-0 text-base font-bold text-heading",children:x==null?void 0:x.title})}),e.jsxs("div",{className:"bg-card px-5 py-5",children:[e.jsx("p",{className:"m-0 text-sm text-body",children:x==null?void 0:x.message}),e.jsxs("div",{className:"mt-5 flex justify-end gap-3",children:[e.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[82px] items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",onClick:()=>f(null),disabled:N,children:"Cancel"}),e.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[120px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70",onClick:()=>dt(),disabled:N,children:N?"Processing...":"Proceed"})]})]})]}),e.jsxs(Ue,{isOpen:!!o,onClose:()=>j(null),className:"m-4 w-full max-w-[1000px] overflow-hidden p-0",children:[e.jsxs("div",{className:"border-b border-border bg-surface px-5 py-4",children:[e.jsx("h4",{className:"m-0 text-base font-bold text-heading",children:"Rebalance Summary"}),e.jsx("p",{className:"m-0 mt-1 text-xs text-body",children:"Stocks sold and bought in this rebalance"})]}),e.jsxs("div",{className:"bg-card px-5 py-5",children:[e.jsx("style",{children:Ge(xr,".rb-result-scope")}),e.jsx("div",{className:"rb-result-scope max-h-[68vh] overflow-y-auto",children:o?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"rb-result-metrics",children:[e.jsxs("div",{className:"rb-metric",children:[e.jsx("span",{children:"Realized Profit"}),e.jsxs("strong",{className:o.total_realized_profit>=0?"positive":"negative",children:[o.total_realized_profit>=0?"+":"",w(o.total_realized_profit)]})]}),e.jsxs("div",{className:"rb-metric",children:[e.jsx("span",{children:"Realized Amount"}),e.jsx("strong",{children:w(o.exit_stock_value)})]}),e.jsxs("div",{className:"rb-metric",children:[e.jsx("span",{children:"New Buy Amount"}),e.jsx("strong",{children:w(o.new_buy_amount)})]}),e.jsxs("div",{className:"rb-metric",children:[e.jsx("span",{children:"Remaining Capital"}),e.jsx("strong",{children:w(o.remaining_capital_after)})]})]}),e.jsxs("div",{className:"rb-result-columns",children:[e.jsxs("div",{className:"rb-col",children:[e.jsxs("div",{className:"rb-col-title exit",children:["Exit Stocks (",o.exited_stocks.length,")"]}),o.exited_stocks.length===0?e.jsx("p",{className:"rb-empty",children:"No stocks exited"}):e.jsxs("table",{className:"rb-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Symbol"}),e.jsx("th",{children:"Qty"}),e.jsx("th",{children:"Entry"}),e.jsx("th",{children:"Entry Amt"}),e.jsx("th",{children:"Exit"}),e.jsx("th",{children:"Exit Amt"}),e.jsx("th",{children:"P&L"})]})}),e.jsx("tbody",{children:o.exited_stocks.map(t=>{const i=n(t.entry_value)||Math.round(n(t.entry_price)*n(t.exit_qty));return e.jsxs("tr",{children:[e.jsx("td",{className:"sym",children:t.symbol}),e.jsx("td",{children:t.exit_qty}),e.jsx("td",{children:n(t.entry_price).toFixed(2)}),e.jsx("td",{children:Math.round(i).toLocaleString("en-IN")}),e.jsx("td",{children:n(t.exit_price).toFixed(2)}),e.jsx("td",{children:Math.round(n(t.exit_value)).toLocaleString("en-IN")}),e.jsxs("td",{className:t.realized_profit>=0?"positive":"negative",children:[t.realized_profit>=0?"+":"",Math.round(t.realized_profit).toLocaleString("en-IN")]})]},t.symbol)})})]})]}),e.jsxs("div",{className:"rb-col",children:[e.jsxs("div",{className:"rb-col-title buy",children:["New Buy (",o.new_stocks.length,")"]}),o.new_stocks.length===0?e.jsx("p",{className:"rb-empty",children:"No new stocks added"}):e.jsxs("table",{className:"rb-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"#"}),e.jsx("th",{children:"Symbol"}),e.jsx("th",{children:"Price"}),e.jsx("th",{children:"Qty"}),e.jsx("th",{children:"Amount"})]})}),e.jsx("tbody",{children:o.new_stocks.map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:t.rank}),e.jsx("td",{className:"sym",children:t.symbol}),e.jsx("td",{children:n(t.entry_price).toFixed(2)}),e.jsx("td",{children:t.qty}),e.jsx("td",{children:Math.round(t.investment_amount).toLocaleString("en-IN")})]},t.symbol))})]})]})]}),o.skipped_stocks.length?e.jsxs("div",{className:"rb-col",style:{borderTop:"1px solid var(--nx-border)"},children:[e.jsxs("div",{className:"rb-col-title exit",children:["Skipped (",o.skipped_stocks.length,")"]}),e.jsxs("table",{className:"rb-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"#"}),e.jsx("th",{children:"Symbol"}),e.jsx("th",{children:"1 Share Costs"}),e.jsx("th",{children:"Why it was skipped"})]})}),e.jsx("tbody",{children:o.skipped_stocks.map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:t.rank}),e.jsx("td",{className:"sym",children:t.symbol}),e.jsx("td",{children:n(t.entry_price).toFixed(2)}),e.jsx("td",{style:{whiteSpace:"normal",maxWidth:520},children:t.reason})]},t.symbol))})]})]}):null]}):null}),e.jsx("div",{className:"mt-5 flex justify-end",children:e.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[120px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark",onClick:()=>j(null),children:"Close"})})]})]}),h?e.jsx("div",{className:"scanner-portfolio-detail-error",children:h}):null,m?e.jsxs("div",{className:"scanner-portfolio-detail-loading",children:[e.jsx(pr,{}),e.jsx("p",{children:"Loading portfolio detail…"})]}):a?e.jsxs(e.Fragment,{children:[G?null:e.jsxs("div",{role:"tablist","aria-label":"Portfolio sections",className:"flex flex-wrap items-center gap-1 border-b border-border",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":S==="holdings",className:Se(S==="holdings"),onClick:()=>L("holdings"),children:[e.jsx(le,{className:"size-4","aria-hidden":"true"})," Holdings"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":S==="score",className:Se(S==="score"),onClick:()=>{L("score"),!c.length&&!R&&ye()},children:[e.jsx(ve,{className:"size-4","aria-hidden":"true"})," Score"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":S==="trend",className:Se(S==="trend"),onClick:()=>{L("trend"),k||pt()},children:[e.jsx(yt,{className:"size-4","aria-hidden":"true"})," Portfolio Trend"]})]}),S!=="trend"||G?e.jsxs("section",{className:"overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.05)]",children:[e.jsxs("button",{type:"button",onClick:()=>te(t=>!t),"aria-expanded":T,"aria-controls":"portfolio-setup",className:"group flex w-full items-center justify-between gap-3 bg-gradient-to-r from-primary/12 via-primary/[0.04] to-transparent px-5 py-4 text-left transition hover:from-primary/[0.18]",children:[e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_20px_-8px_rgb(var(--nx-primary-rgb)/0.8)]",children:e.jsx(Dt,{className:"size-5","aria-hidden":"true"})}),e.jsxs("span",{children:[e.jsx("span",{className:"block font-heading text-base font-bold text-heading",children:S==="score"?"EOD Setup":"Portfolio Setup"}),e.jsx("span",{className:"block text-xs text-muted",children:S==="score"?"Rules used for this score":"Rules this portfolio follows"})]})]}),e.jsxs("span",{className:"flex items-center gap-3",children:[e.jsx("span",{className:`hidden flex-wrap justify-end gap-2 transition-opacity duration-300 md:flex ${T?"opacity-0":"opacity-100"}`,"aria-hidden":T,children:[{icon:fe,text:w(a.starting_capital)},{icon:le,text:We([a.strategy_index??((Fe=a.portfolio)==null?void 0:Fe.indexes)??[]].flat().map(t=>ce(String(t))))},{icon:we,text:`${n(a.entry_rank)} stocks`},{icon:de,text:S==="score"?"":String(a.rebalance_frequency??"")}].filter(t=>t.text).map(t=>e.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card px-3 py-1 text-xs font-semibold capitalize text-primary",children:[e.jsx(t.icon,{className:"size-3.5 shrink-0","aria-hidden":"true"}),t.text]},t.text))}),e.jsx("span",{className:"flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card text-primary transition group-hover:bg-primary group-hover:text-white",children:e.jsx(ft,{className:`size-4 transition-transform duration-300 ${T?"rotate-180":""}`,"aria-hidden":"true"})})]})]}),e.jsx("div",{id:"portfolio-setup",className:`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${T?"visible grid-rows-[1fr] opacity-100":"invisible grid-rows-[0fr] opacity-0"}`,children:e.jsx("div",{className:"min-h-0 overflow-hidden",children:e.jsxs("div",{className:"border-t border-border p-5",children:[e.jsx("dl",{className:"grid gap-3 sm:grid-cols-2 lg:grid-cols-4",children:[{label:"Capital",icon:fe,value:w(a.starting_capital)},{label:"Universe",icon:le,value:We([a.strategy_index??(($e=a.portfolio)==null?void 0:$e.indexes)??[]].flat().map(t=>ce(String(t))))},{label:"Sector",icon:Wt,value:[a.sector??[]].flat().filter(Boolean).join(", ")||"All sectors"},{label:"Rebalance Frequency",icon:de,value:String(a.rebalance_frequency??"")},{label:"Rebalance Date",icon:Lt,value:String(a.rebalance_date??"")},{label:"No of Stocks",icon:we,value:String(n(a.entry_rank))},{label:"Exit Rank",icon:_e,value:String(n(a.exit_rank))},...((Te=a.portfolio)==null?void 0:Te.stock_rollover)===!0?[{label:"Stock Rollover",icon:de,value:"On"}]:[],...((Ae=a.portfolio)==null?void 0:Ae.price_filter_status)===!0?[{label:"Price Filter",icon:je,value:Tt(a.portfolio)}]:[],...me?[{label:"Score Model",icon:ve,value:a.score_model||String(((Ve=a.portfolio)==null?void 0:Ve.score_model)??"current")}]:[]].filter(t=>S!=="score"||["Capital","Universe","Sector","No of Stocks","Score Model","Price Filter","Stock Rollover"].includes(t.label)).map(t=>e.jsxs("div",{className:"flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-3 transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_10px_20px_-14px_rgb(var(--nx-primary-rgb)/0.8)]",children:[e.jsx("span",{className:"flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary",children:e.jsx(t.icon,{className:"size-4","aria-hidden":"true"})}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("dt",{className:"text-[11px] font-semibold uppercase tracking-wide text-muted",children:t.label}),e.jsx("dd",{className:"break-words font-heading text-[14.5px] font-bold capitalize text-heading",children:t.value||"—"})]})]},t.label))}),e.jsxs("div",{className:"mt-3 flex items-start gap-3 rounded-xl border border-primary/25 bg-primary/[0.06] px-3.5 py-3",children:[e.jsx("span",{className:"flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white",children:e.jsx(qt,{className:"size-4","aria-hidden":"true"})}),e.jsxs("div",{className:"min-w-0",children:[e.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wide text-primary",children:"Formula"}),e.jsx("div",{className:"mt-0.5 break-words font-mono text-[13px] font-semibold leading-relaxed text-heading",children:a.formula?_t(String(a.formula)):"N/A"})]})]})]})})})]}):null,S==="holdings"||G?e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:Qe,children:[e.jsx(Je,{icon:e.jsx(Ot,{className:"size-[18px]","aria-hidden":"true"}),title:"Portfolio Metrics",caption:"Live values"}),e.jsx("div",{className:"nx-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4",children:[{label:"Current Investment",icon:Ut,value:w(a.current_investment??z.currentInvestment)},{label:"Current Value",icon:fe,value:w(a.current_value??z.currentValue),sub:tt(z.totalReturnsPercent)},ue("Total Returns",z.totalReturnsValue,z.totalReturnsValue,z.totalReturnsPercent),{label:"Total Holdings",icon:le,value:String(z.totalHoldings),sub:"active"},{label:"Idle Cash",icon:je,value:w(n(a.idle_cash)),sub:"uninvested"},ue("Day Returns",z.dayReturnsValue,z.dayReturnsValue,z.dayReturnsPercent),ue("Un-Realized Returns",a.unrealized_returns_value??z.unrealizedReturnsValue,z.unrealizedReturnsValue,z.unrealizedReturnsPercent),ue("Realized Returns",z.realizedReturnsValue,z.realizedReturnsValue,z.realizedReturnsPercent)].map(t=>e.jsx(Pt,{k:t},t.label))})]}),e.jsx(X,{title:"Active Holdings",icon:e.jsx(Ke,{className:"size-[18px]","aria-hidden":"true"}),rows:at,footer:t=>{const i=W(t,d=>d.costValue);return{serial_no:"Total",investment:w(i),day_pnl:ke(W(t,d=>d.dayValue),W(t,d=>d.dayBase)),total_pnl:ke(W(t,d=>d.totalValue),i)}},searchPlaceholder:"Search company, sector, entry date...",columns:[{key:"serial_no",label:"S.No"},{key:"entry_date",label:"Entry Date"},{key:"company_name",label:"Company"},{key:"sector",label:"Sector"},{key:"qty",label:"Qty",align:"right"},{key:"investment",label:"Investment",align:"right"},{key:"entry_price",label:"Entry",align:"right"},{key:"ltp",label:"LTP",align:"right"},{key:"day_pnl",label:"Day P&L",align:"right",formatter:t=>e.jsx("span",{className:t.dayPnlPositive?"positive":t.dayPnlNegative?"negative":"",children:t.day_pnl})},{key:"total_pnl",label:"Total P&L",align:"right",formatter:t=>e.jsx("span",{className:t.totalPnlPositive?"positive":t.totalPnlNegative?"negative":"",children:t.total_pnl})}]}),De.length?e.jsx(X,{title:"Exited Holdings",icon:e.jsx(_e,{className:"size-[18px]","aria-hidden":"true"}),rows:De,footer:t=>{const i=W(t,d=>d.costValue);return{serial_no:"Total",investment:w(i),pnl_text:ke(W(t,d=>d.pnlValue),i)}},searchPlaceholder:"Search company, sector, entry date, exit date...",columns:[{key:"serial_no",label:"S.No"},{key:"entry_date",label:"Entry Date"},{key:"company_name",label:"Company"},{key:"sector",label:"Sector"},{key:"qty",label:"Qty",align:"right"},{key:"investment",label:"Investment",align:"right"},{key:"entry_price",label:"Entry Price",align:"right"},{key:"exit_date",label:"Exit Date"},{key:"exit_price",label:"Exit Price",align:"right"},{key:"pnl_text",label:"P&L",align:"right",formatter:t=>e.jsx("span",{className:t.pnlPositive?"positive":t.pnlNegative?"negative":"",children:t.pnl_text})}]}):null,Ee.length?e.jsx(X,{title:"Skipped Stocks",icon:e.jsx(Bt,{className:"size-[18px]","aria-hidden":"true"}),rows:Ee,searchPlaceholder:"Search company, sector...",columns:[{key:"serial_no",label:"S.No"},{key:"date",label:"Date"},{key:"company_name",label:"Company"},{key:"sector",label:"Sector"},{key:"rank",label:"Rank",align:"right"},{key:"price",label:"1 Share Costs",align:"right"},{key:"budget",label:"Budget",align:"right"},{key:"reason",label:"Why it was skipped"}]}):null]}):S==="trend"?F?e.jsx(St,{data:F,idleCash:n(a.idle_cash)}):e.jsx("div",{className:"rounded-xl border border-dashed border-border bg-card py-14 text-center text-sm text-muted",children:k?"Loading portfolio trend…":"Trend not loaded. Click Portfolio Trend again."}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"text-[13px] text-muted",children:"Today's ranking using this portfolio's formula."}),c.length?null:e.jsx("div",{className:"rounded-xl border border-dashed border-border bg-card py-14 text-center text-sm text-muted",children:R?"Scoring stocks…":"No score yet. Click Refresh Score below."}),_.length?e.jsxs(e.Fragment,{children:[e.jsx(Mt,{summary:{total_capital:n(V==null?void 0:V.total_capital),used_capital:n(V==null?void 0:V.used_capital),remaining_capital:n(V==null?void 0:V.remaining_capital)},picks:_,topN:_.length,reuseLeftoverCash:!!((Le=a.portfolio)!=null&&Le.reuse_leftover_cash)}),e.jsx(X,{title:"EOD Investment Result",rows:nt,searchPlaceholder:"Search symbol, sector, universe...",columns:[{key:"rank",label:"Rank"},{key:"universe",label:"Index"},{key:"symbol",label:"Symbol"},{key:"sector",label:"Sector"},{key:"last_price",label:"Last Price",align:"right"},{key:"score",label:"Score",align:"right"},{key:"qty",label:"Qty",align:"right"},{key:"amount",label:"Amount",align:"right"},{key:"allocation",label:"Allocation",align:"right"}]})]}):null,c.length?e.jsx(X,{title:"EOD Score Rows",rows:st,searchPlaceholder:"Search symbol, sector, universe...",columns:[{key:"rank",label:"Rank"},{key:"universe",label:"Index"},{key:"symbol",label:"Symbol"},{key:"sector",label:"Sector"},{key:"last_price",label:"Last Price",align:"right"},{key:"score",label:"Score",align:"right"}]}):null]})]}):e.jsxs("div",{className:"scanner-portfolio-detail-empty",children:[e.jsx("h3",{children:"Portfolio detail unavailable"}),e.jsx("p",{children:"Current portfolio data load ஆகவில்லை."})]})]}),kt.createPortal(e.jsx("footer",{"data-fixed-bottom-bar":!0,className:"fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 shadow-[0_-10px_30px_-18px_rgba(1,19,22,0.35)] backdrop-blur",children:e.jsx("div",{className:"flex flex-wrap items-center justify-end gap-3 px-4 py-3 md:px-6",children:S==="score"&&!G?e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg border-2 border-primary bg-card px-4 text-sm font-bold text-primary transition hover:bg-primary hover:text-white disabled:cursor-wait disabled:opacity-60",onClick:ye,disabled:R||!a,children:[e.jsx(Gt,{className:`size-4 ${R?"animate-spin":""}`,"aria-hidden":"true"})," ",R?"Scoring...":"Refresh Score"]}),e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:brightness-100",onClick:()=>ie("Update Investments","Are you sure you want to update this portfolio with the current score-based investments?",He,()=>""),disabled:N||!c.length||!_.length,children:[e.jsx(Kt,{className:"size-4","aria-hidden":"true"})," Update Investments"]})]}):e.jsxs(e.Fragment,{children:[G||Ce||!a?null:e.jsxs("div",{className:"mr-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]",children:[se?e.jsxs("span",{className:"text-muted",children:["Next rebalance: ",e.jsx("b",{className:"text-heading",children:se})]}):null,ge?null:e.jsxs("span",{className:"inline-flex items-center gap-2 font-semibold text-body",children:["Manual rebalance",e.jsx(It,{checked:J,onChange:Me,label:"Manual rebalance"}),e.jsx("span",{className:`w-7 text-[11px] font-bold uppercase ${J?"text-primary":"text-muted"}`,children:J?"On":"Off"})]})]}),G?e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-red-500 px-4 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60",onClick:()=>ie("Exit Gold","Are you sure you want to exit the current Gold investment?","prtfolio/exit_goldbees",t=>`Gold Exited Successfully. Exited count: ${n(t.exited_count)}. New buy count: ${n(t.new_buy_count)}.`),disabled:N||!a,children:[e.jsx(_e,{className:"size-4","aria-hidden":"true"})," Exit Gold"]}):e.jsxs("div",{className:"inline-flex flex-wrap items-center gap-3",children:[e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg border border-primary bg-primary/10 px-4 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50",onClick:()=>ie("Gold Investment","Are you sure you want to move this portfolio into Gold investment?","prtfolio/invest_goldbees",t=>`Gold Invested Successfully. Exited count: ${n(t.exited_count)}. New buy count: ${n(t.new_buy_count)}.`),disabled:N||!a,children:[e.jsx(je,{className:"size-4","aria-hidden":"true"})," Gold Investment"]}),Ce?e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50",onClick:()=>{L("score"),!c.length&&!R&&ye()},disabled:N||R,title:"No stocks are held: score and invest again",children:[e.jsx(ve,{className:"size-4","aria-hidden":"true"})," Score"]}):e.jsxs("button",{type:"button",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark px-5 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:brightness-100",onClick:()=>ie("Rebalance Portfolio","Are you sure you want to rebalance this portfolio now?",r?"prtfolio/combained_rebalance":"prtfolio/rebalance",t=>`Portfolio Rebalanced Successfully. Exited count: ${n(t.exited_count)}. New buy count: ${n(t.new_buy_count)}.`),disabled:N||!a||!(ge||J),title:se?`Next rebalance: ${se}`:"This portfolio has no rebalance schedule",children:[e.jsx(de,{className:"size-4","aria-hidden":"true"})," ",lt]})]})]})})}),document.body)]})]})}const ur=`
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
`,xr=`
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
`;export{Lr as default};
