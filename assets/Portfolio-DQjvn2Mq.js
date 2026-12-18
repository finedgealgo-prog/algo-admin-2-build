import{i as le,j as e,k as B,r as n,f as D,X as ce,t as de,u as pe,P as xe,W as fe,a0 as he,L as Q,n as ue}from"./index-BcsRTHB8.js";import{P as me}from"./PageBreadCrumb-DJ5ZUOR2.js";import{S as ge}from"./StatusToast-CLf1gyZ3.js";import{r as be}from"./index-DOvPe6vf.js";import{P as ve}from"./PortfolioTrendPanel-D0vzy8hf.js";import{S as ye,a as je}from"./BacktestResultsOverview-DR35_9V0.js";import{A as we}from"./arrow-right-DffOgaef.js";import{L as Ne}from"./loader-circle-Bw4ZPY3B.js";import{g as ke,P as Se,T as _e}from"./portfolioTree-D2d6G1AM.js";import{R as Pe}from"./refresh-cw-F-V6Ts3F.js";import{T as Ce}from"./trending-up-6Yw18Y7z.js";import{T as Ee}from"./trending-down-BZCYpMAx.js";import"./DailyReportTable-1PJCD0uC.js";import"./Select-B-sGpvWU.js";import"./table-properties-r0dk_KD7.js";import"./chevrons-right-BbbkDh0I.js";import"./backtestCharts-CdpRy2xD.js";import"./react-apexcharts.min-uijFe2ln.js";import"./calendar-days-ByWvJ6vd.js";import"./coins-CgyygDDh.js";import"./scale-5Li-R4p8.js";/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],ze=le("lock",$e),z=a=>Number.isFinite(Number(a))?Number(a):0,H=a=>{const t=z(a);return`${t<0?"-":""}₹${Math.abs(t).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`},Ie=a=>a>0?"text-green-600 dark:text-green-400":a<0?"text-red-500 dark:text-red-400":"text-heading";function De({investments:a,error:t}){const d=(a??[]).filter(i=>z(i.position_status??1)===1),x="border-b border-border/60 px-3 py-2.5";return e.jsxs("div",{className:ye,children:[e.jsx(je,{icon:e.jsx(B,{className:"size-[18px]","aria-hidden":"true"}),title:"Active Holdings",caption:a?`${d.length} stocks held now · live prices`:"Stocks held now"}),e.jsx("div",{className:"overflow-x-auto [scrollbar-width:thin]",children:e.jsxs("table",{className:"w-full min-w-[680px] border-separate border-spacing-0 text-[13px]",children:[e.jsx("thead",{children:e.jsx("tr",{children:["Symbol","Sector","Qty","Entry","LTP","P&L"].map((i,l)=>e.jsx("th",{className:`bg-primary px-3 py-2 text-[12px] font-bold uppercase tracking-[0.06em] text-white first:rounded-l-lg last:rounded-r-lg ${l>1?"text-right":"text-left"}`,children:i},i))})}),e.jsxs("tbody",{className:"tabular-nums",children:[d.map((i,l)=>{const s=z(i.overall_pnl_amount);return e.jsxs("tr",{className:l%2?"bg-surface":"",children:[e.jsx("td",{className:`${x} font-semibold`,children:i.symbol}),e.jsx("td",{className:`${x} text-body`,children:i.sector||"–"}),e.jsx("td",{className:`${x} text-right`,children:z(i.position_qty??i.qty)}),e.jsx("td",{className:`${x} text-right`,children:H(i.entry_price)}),e.jsx("td",{className:`${x} text-right`,children:H(i.ltp)}),e.jsxs("td",{className:`${x} text-right font-semibold ${Ie(s)}`,children:[H(s)," ",e.jsxs("span",{className:"text-[11.5px]",children:["(",z(i.overall_pnl_percent).toFixed(2),"%)"]})]})]},`${i.symbol}-${l}`)}),d.length?null:e.jsx("tr",{children:e.jsx("td",{colSpan:6,className:"py-8 text-center text-muted",children:t||(a?"No active holdings.":"Loading holdings…")})})]})]})})]})}const Le=5e3;function Re({title:a,url:t,liveUrl:d,onOpenFull:x,onClose:i}){const[l,s]=n.useState(null),[f,b]=n.useState(""),[v,h]=n.useState(null),[m,y]=n.useState("");return n.useEffect(()=>{let c=!0,p=!1;const g=async()=>{if(!p){p=!0;try{const k=await D(d),E=await k.json();if(!k.ok)throw new Error((E==null?void 0:E.detail)||"Unable to load holdings.");c&&(h(E),y(""))}catch(k){c&&y(k instanceof Error?k.message:"Unable to load holdings.")}finally{p=!1}}};g();const C=window.setInterval(g,Le);return()=>{c=!1,window.clearInterval(C)}},[d]),n.useEffect(()=>{let c=!0;return s(null),b(""),(async()=>{try{const p=await D(t),g=await p.json().catch(()=>({}));if(!p.ok)throw new Error((g==null?void 0:g.detail)||(g==null?void 0:g.message)||"Unable to load portfolio trend.");c&&s(g)}catch(p){c&&b(p instanceof Error?p.message:"Unable to load portfolio trend.")}})(),()=>{c=!1}},[t]),n.useEffect(()=>{const c=document.body.style.overflow;document.body.style.overflow="hidden";const p=g=>g.key==="Escape"&&i();return window.addEventListener("keydown",p),()=>{document.body.style.overflow=c,window.removeEventListener("keydown",p)}},[i]),be.createPortal(e.jsx("div",{className:"fixed inset-0 z-[65] flex items-center justify-center bg-[rgba(1,19,22,0.55)] p-2 sm:p-4",onClick:i,children:e.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":`Portfolio trend: ${a}`,className:"flex max-h-full w-full max-w-[1700px] flex-col overflow-hidden rounded-2xl border border-border bg-surface text-heading shadow-[0_30px_70px_-30px_rgba(1,19,22,0.6)]",onClick:c=>c.stopPropagation(),children:[e.jsxs("header",{className:"flex items-center justify-between gap-3 border-b border-border bg-card px-5 py-3",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("h3",{className:"truncate font-heading text-base font-bold text-heading",children:a}),e.jsx("p",{className:"text-xs text-muted",children:"Portfolio Trend"})]}),e.jsxs("div",{className:"flex shrink-0 items-center gap-2",children:[e.jsxs("button",{type:"button",onClick:x,className:"inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-[13px] font-semibold text-body transition hover:border-primary hover:text-primary",children:["View Portfolio ",e.jsx(we,{className:"size-4","aria-hidden":"true"})]}),e.jsx("button",{type:"button",onClick:i,"aria-label":"Close",className:"flex size-9 items-center justify-center rounded-full bg-primary/10 transition hover:bg-primary hover:text-white",children:e.jsx(ce,{className:"size-4","aria-hidden":"true"})})]})]}),e.jsx("div",{className:"min-h-0 transform-gpu overflow-y-auto overscroll-contain scroll-smooth p-3 [scrollbar-width:thin] sm:p-5",children:l?e.jsx(ve,{data:l,idleCash:v==null?void 0:v.idle_cash,beforeReport:e.jsx(De,{investments:v?v.investments??[]:null,error:m})}):e.jsx("div",{className:"flex flex-col items-center gap-3 py-20 text-sm text-muted",children:f?e.jsx("span",{className:"text-red-500",children:f}):e.jsxs(e.Fragment,{children:[e.jsx(Ne,{className:"size-7 animate-spin text-primary","aria-hidden":"true"})," Loading trend…"]})})})]})}),document.body)}function Te({portfolios:a,selected:t,onSelect:d}){const[x,i]=n.useState(new Set),l=n.useMemo(()=>ke(a),[a]),s=h=>i(m=>{const y=new Set(m);return y.delete(h)||y.add(h),y}),f=h=>`flex items-center gap-1 rounded-lg pr-2 transition ${h?"bg-primary/12 text-primary":"text-heading hover:bg-primary/[0.06]"}`,b=h=>`flex min-w-0 flex-1 items-center gap-2 py-2 text-left text-[13.5px] ${h?"font-semibold":"font-medium"}`,v=h=>(l.get(h)??[]).map(m=>{const y=l.has(m.value),c=!x.has(m.value),p=t===m.value;return e.jsxs("li",{children:[e.jsxs("div",{className:`${f(p)} pl-0.5`,children:[y?e.jsx("button",{type:"button",onClick:()=>s(m.value),"aria-expanded":c,"aria-label":`${c?"Collapse":"Expand"} ${m.label}`,className:"flex size-6 shrink-0 items-center justify-center rounded text-muted hover:text-primary",children:e.jsx(de,{className:`size-4 transition-transform ${c?"rotate-90":""}`,"aria-hidden":"true"})}):e.jsx("span",{className:"size-6 shrink-0"}),e.jsxs("button",{type:"button","aria-current":p?"true":void 0,onClick:()=>d(m.value),className:b(p),title:m.label,children:[e.jsx(Se,{open:y&&c}),e.jsx("span",{className:"truncate",children:m.label})]})]}),y&&c?e.jsx("ul",{className:_e,children:v(m.value)}):null]},m.value)});return e.jsxs("nav",{"aria-label":"Portfolio tree",className:"overflow-hidden rounded-[14px] border border-border bg-card shadow-theme-xs",children:[e.jsx("div",{className:"border-b border-border bg-gradient-to-r from-primary/10 to-transparent px-4 py-3 text-[13px] font-bold uppercase tracking-[0.06em] text-heading",children:"Portfolios"}),e.jsxs("ul",{className:"max-h-[calc(100vh-180px)] overflow-auto p-2 [scrollbar-width:thin]",children:[e.jsx("li",{children:e.jsx("div",{className:`${f(t==="all")} pl-2`,children:e.jsxs("button",{type:"button","aria-current":t==="all"?"true":void 0,onClick:()=>d("all"),className:b(t==="all"),children:[e.jsx(B,{className:"size-4 shrink-0 text-primary","aria-hidden":"true"}),e.jsx("span",{className:"truncate",children:"All Portfolios"})]})})}),v("")]})]})}const I="https://scanner.finedgealgo.com/scanner",Me=[{value:3,label:"3 Sec"},{value:5,label:"5 Sec"},{value:10,label:"10 Sec"},{value:20,label:"20 Sec"},{value:30,label:"30 Sec"},{value:60,label:"60 Sec"}],P=15,Ae="text-green-600 dark:text-green-400",Fe="text-red-500 dark:text-red-400";async function O(a="",t=0,d=P){const x=String(a||"").trim(),i=new URLSearchParams;x&&i.set("portfolio_master_id",x),i.set("skip",String(Math.max(0,t))),i.set("limit",String(Math.max(1,d)));const l=await D(`${I}/portfolio_summary?${i.toString()}`),s=await l.json().catch(()=>({}));if(!l.ok)throw new Error(s&&(s.detail||s.message)||"Unable to load portfolios.");const f=Array.isArray(s)?s:Array.isArray(s==null?void 0:s.items)?s.items:[],b=Number((s==null?void 0:s.total)??f.length)||f.length,v=typeof(s==null?void 0:s.has_more)=="boolean"?s.has_more:t+f.length<b;return{items:f,total:b,hasMore:v}}function Ue(a,t){return a.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(d,x,i)=>{const l=i.split(",").map(s=>s.trim()).filter(Boolean).map(s=>s.startsWith(t)?s:`${t} ${s}`).join(", ");return l?`${x}
  ${l} {`:d})}function $(a){const t=Number(a);return`₹${(Number.isFinite(t)?t:0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`}function J(a){const t=Number(a);return(Number.isFinite(t)?t:0).toLocaleString("en-IN")}function Ve(a){return new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(a)}function He(a){const t=encodeURIComponent(String(a.portfolio_id??""));return a.combained_portfilio?`/scanner/portfolio/combainedDetailPortfolio/${t}`:`/scanner/portfolio/detailPortfolio/${t}`}function Oe({positive:a}){return e.jsx("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:a?"M10 4l5 6h-3v6H8v-6H5l5-6z":"M10 16l-5-6h3V4h4v6h3l-5 6z",fill:"currentColor"})})}function ee(){return e.jsxs("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[e.jsx("path",{d:"M6 7h1v8H6V7zm3 0h1v8H9V7zm4 0h1v8h-1V7z",fill:"currentColor"}),e.jsx("path",{d:"M4 5h12v1H4V5zm3-2h6l1 2H6l1-2zm-1 3h8l-.7 10.1a1 1 0 01-1 .9H7.7a1 1 0 01-1-.9L6 6z",stroke:"currentColor",strokeWidth:"1.2"})]})}function Be(){return e.jsxs("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[e.jsx("path",{d:"M1.7 10s3.1-5 8.3-5 8.3 5 8.3 5-3.1 5-8.3 5-8.3-5-8.3-5Z",stroke:"currentColor",strokeWidth:"1.4",strokeLinejoin:"round"}),e.jsx("circle",{cx:"10",cy:"10",r:"2.6",stroke:"currentColor",strokeWidth:"1.4"})]})}function re(){return e.jsx("span",{className:"scanner-portfolio-spinner","aria-hidden":"true"})}function fr(){const a=pe(),[t,d]=n.useState([]),[x,i]=n.useState([]),[l,s]=n.useState("all"),[f,b]=n.useState(!0),[v,h]=n.useState(""),[m,y]=n.useState(null),[c,p]=n.useState(5),[g,C]=n.useState(5),[k,E]=n.useState(()=>new Date),[S,L]=n.useState(null),[M,W]=n.useState(!1),[_,Y]=n.useState(null),oe=n.useCallback(()=>Y(null),[]),[te,R]=n.useState(null),[A,T]=n.useState(!0),[F,q]=n.useState(!1),U=n.useRef(P),G=n.useRef(null);function ne(r){y({id:Date.now(),message:r,variant:"success"})}const N=n.useMemo(()=>t.reduce((r,o)=>(r.investment+=Number(o.investment_value)||0,r.current+=Number(o.current_value)||0,r.returns+=Number(o.returns)||0,r),{investment:0,current:0,returns:0}),[t]),V=n.useCallback(async()=>{const r=l==="all"?"":l,o=Math.max(U.current,P),u=await O(r,0,o);d(u.items),T(u.hasMore),R(u.total)},[l]),X=n.useCallback(async()=>{if(!(F||!A||f)){q(!0);try{const o=await O(l==="all"?"":l,t.length,P);d(u=>[...u,...o.items]),T(o.hasMore),R(o.total)}catch(r){h(r instanceof Error?r.message:"Unable to load more portfolios.")}finally{q(!1)}}},[F,A,f,l,t.length]);n.useEffect(()=>{let r=!0;return U.current=P,d([]),T(!0),h(""),b(!0),O(l==="all"?"":l,0,P).then(o=>{r&&(d(o.items),T(o.hasMore),R(o.total))}).catch(o=>{r&&h(o instanceof Error?o.message:"Unable to load portfolios.")}).finally(()=>{r&&b(!1)}),()=>{r=!1}},[l]),n.useEffect(()=>{U.current=Math.max(t.length,P)},[t.length]),n.useEffect(()=>{const r=window.setInterval(()=>{V().catch(()=>{}),C(c)},c*1e3),o=window.setInterval(()=>{C(u=>Math.max(0,u-1)),E(new Date)},1e3);return()=>{window.clearInterval(r),window.clearInterval(o)}},[c,V]),n.useEffect(()=>{const r=G.current;if(!r)return;const o=new IntersectionObserver(u=>{var w;(w=u[0])!=null&&w.isIntersecting&&X()},{rootMargin:"400px 0px"});return o.observe(r),()=>o.disconnect()},[X]),n.useEffect(()=>{let r=!0;return(async()=>{try{const u=await D(`${I}/get_portfolio`),w=await u.json().catch(()=>[]);if(!u.ok)throw new Error(w&&(w.detail||w.message)||"Unable to load portfolio options.");const ie=Array.isArray(w)?w:[];if(!r)return;i(ie.map(j=>({_id:String((j==null?void 0:j._id)??"").trim(),name:String((j==null?void 0:j.name)??"").trim(),parent_id:String((j==null?void 0:j.parent_id)??"").trim()})).filter(j=>j._id&&j.name))}catch{if(!r)return;i([])}})().catch(()=>{}),()=>{r=!1}},[]);const Z=r=>{const o=He(r);window.open(o,"_blank","noopener,noreferrer")},ae=r=>{const o=encodeURIComponent(String(r.portfolio_id??""));o&&a(`/scanner/backtest/${o}`)},K=r=>{L(r)},se=async()=>{if(S!=null&&S.portfolio_id){W(!0);try{const r=await D(`${I}/portfolio/${S.portfolio_id}`,{method:"DELETE"});if(!r.ok){const o=await r.json().catch(()=>({}));throw new Error((o==null?void 0:o.detail)||(o==null?void 0:o.message)||"Delete failed.")}d(o=>o.filter(u=>u.portfolio_id!==S.portfolio_id)),R(o=>o!==null?Math.max(0,o-1):o),L(null),ne("Portfolio deleted successfully.")}catch(r){h(r instanceof Error?r.message:"Delete failed."),L(null)}finally{W(!1)}}};return e.jsxs(e.Fragment,{children:[e.jsx(xe,{title:"Scanner Portfolio",description:"Sigma scanner portfolio summary"}),e.jsxs("div",{className:"scanner-portfolio-page",children:[e.jsx("style",{children:Ue(We,".scanner-portfolio-page")}),e.jsxs(me,{pageTitle:"Portfolio",children:[e.jsx("span",{className:"scanner-portfolio-now",children:Ve(k)}),e.jsxs("span",{className:"scanner-portfolio-countdown",children:["Update in 00:",String(g).padStart(2,"0")]}),e.jsx("select",{className:"scanner-portfolio-refresh-select",value:c,onChange:r=>{const o=Number(r.target.value)||5;p(o),C(o)},children:Me.map(r=>e.jsx("option",{value:r.value,children:r.label},r.value))}),e.jsx("button",{type:"button",className:"scanner-portfolio-refresh",onClick:async()=>{C(c),t.length||b(!0),h("");try{await V()}catch(r){h(r instanceof Error?r.message:"Unable to load portfolios.")}finally{b(!1)}},disabled:f,title:"Refresh now","aria-label":"Refresh now",children:e.jsx(Pe,{size:17,className:f?"sp-spin":"","aria-hidden":"true"})})]}),e.jsx("div",{className:"scanner-portfolio-shell",children:e.jsxs("div",{className:"sp-layout",children:[e.jsx("aside",{className:"sp-sidebar",children:e.jsx(Te,{portfolios:x.map(r=>({value:r._id,label:r.name,parentId:r.parent_id})),selected:l,onSelect:s})}),e.jsxs("div",{className:"sp-content",children:[e.jsx("section",{className:"nx-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4",children:[{label:"Total Portfolios",value:J(te??t.length),icon:B,tone:"text-heading"},{label:"Total Investment",value:$(N.investment),icon:fe,tone:"text-heading"},{label:"Current Value",value:$(N.current),icon:he,tone:"text-heading"},{label:"Net Returns",value:$(N.returns),icon:N.returns>=0?Ce:Ee,tone:N.returns>=0?Ae:Fe,sub:N.investment>0?`${(N.returns/N.investment*100).toFixed(2)}%`:void 0}].map(r=>e.jsxs("div",{className:"nx-stat-card rounded-xl border border-border bg-card px-4 py-3 shadow-[0_1px_2px_rgba(16,24,40,0.05)]",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("div",{className:"truncate text-[11.5px] font-semibold uppercase tracking-wide text-muted",children:r.label}),e.jsx(r.icon,{className:"size-[15px] shrink-0 text-muted","aria-hidden":"true"})]}),e.jsxs("div",{className:"mt-1 flex items-baseline justify-between gap-2",children:[e.jsx("span",{className:`font-heading text-[20px] font-bold leading-tight tabular-nums ${r.tone}`,children:r.value}),r.sub?e.jsx("span",{className:"text-[11px] text-muted",children:r.sub}):null]})]},r.label))}),e.jsx(ge,{toast:m,onClose:()=>y(null)}),_?e.jsx(Re,{title:_.strategy_name||_.portfolio_name||"Portfolio",url:`${I}/portfolioTrend/${encodeURIComponent(String(_.portfolio_id??""))}`,liveUrl:`${I}/live_prices/${_.combained_portfilio?"combained_strategy":"strategy"}/${encodeURIComponent(String(_.portfolio_id??""))}`,onOpenFull:()=>Z(_),onClose:oe}):null,v?e.jsx("div",{className:"scanner-portfolio-error",children:v}):null,S?e.jsx("div",{className:"sp-confirm-overlay",role:"dialog","aria-modal":"true",children:e.jsxs("div",{className:"sp-confirm-box",children:[e.jsx("h3",{className:"sp-confirm-title",children:"Delete Portfolio"}),e.jsxs("p",{className:"sp-confirm-msg",children:[e.jsx("strong",{children:S.portfolio_name||"This portfolio"})," permanently delete ஆகும். Undo முடியாது."]}),e.jsxs("div",{className:"sp-confirm-actions",children:[e.jsx("button",{type:"button",className:"sp-confirm-cancel",onClick:()=>L(null),disabled:M,children:"Cancel"}),e.jsx("button",{type:"button",className:"sp-confirm-delete",onClick:se,disabled:M,children:M?"Deleting…":"Delete"})]})]})}):null,f?e.jsxs("div",{className:"scanner-portfolio-loading",children:[e.jsx(re,{}),e.jsx("p",{children:"Loading portfolios…"})]}):t.length===0?e.jsxs("div",{className:"scanner-portfolio-empty",children:[e.jsx("h3",{children:"No portfolios found"}),e.jsx("p",{children:"Selected portfolio-la irukura strategies inga display aagum."})]}):e.jsxs(e.Fragment,{children:[t.some(r=>r.locked)?e.jsxs("div",{className:"alert warning",style:{marginBottom:14,padding:"12px 16px",borderRadius:12,background:"rgba(245,158,11,0.12)",color:"#b45309",fontSize:14},children:[e.jsx("b",{children:t.filter(r=>r.locked).length})," of your portfolios are locked because your current plan allows fewer. Your oldest portfolios stay open."," ",e.jsx(Q,{to:"/scanner/plans",style:{fontWeight:700,textDecoration:"underline"},children:"See plans"})," or delete the ones you do not need."]}):null,e.jsx("div",{className:"scanner-portfolio-grid",children:t.map((r,o)=>{if(r.locked)return e.jsxs("article",{className:"scanner-portfolio-card",style:{position:"relative",overflow:"hidden"},children:[e.jsxs("div",{"aria-hidden":"true",style:{filter:"blur(7px)",opacity:.65,pointerEvents:"none",userSelect:"none"},children:[e.jsx("div",{className:"scanner-portfolio-card-top",children:e.jsx("div",{className:"scanner-portfolio-card-header",children:e.jsx("div",{className:"scanner-portfolio-title-wrap",children:e.jsx("h2",{children:"Locked portfolio"})})})}),e.jsxs("div",{className:"scanner-portfolio-card-body",children:[e.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-head",children:[e.jsx("div",{children:e.jsx("span",{children:"Investment"})}),e.jsx("div",{className:"align-right",children:e.jsx("span",{children:"Current Value"})})]}),e.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-values",children:[e.jsx("div",{children:e.jsx("strong",{children:"₹0,00,000"})}),e.jsx("div",{className:"align-right",children:e.jsx("strong",{children:"₹0,00,000"})})]}),e.jsx("div",{className:"scanner-portfolio-divider"}),e.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-head",children:[e.jsx("div",{children:e.jsx("span",{children:"Returns"})}),e.jsx("div",{className:"align-right",children:e.jsx("span",{children:"Holdings"})})]}),e.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-metrics",children:[e.jsx("div",{children:e.jsx("strong",{children:"₹00,000 (00.00%)"})}),e.jsx("div",{className:"align-right",children:e.jsx("strong",{children:"00"})})]})]}),e.jsx("div",{className:"scanner-portfolio-cta-wrap",style:{height:44}})]}),e.jsxs("div",{style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:10,padding:16,textAlign:"center"},children:[e.jsx(ze,{size:26,"aria-hidden":"true"}),e.jsx("strong",{children:"Locked on your plan"}),e.jsx(Q,{to:"/scanner/plans",className:"view-btn",style:{textDecoration:"none"},children:"Upgrade to unlock"}),e.jsx("button",{type:"button",className:"scanner-portfolio-delete-action","aria-label":"Delete locked portfolio",title:"Delete this portfolio",onClick:()=>K(r),children:e.jsx(ee,{})})]})]},`locked-${r.portfolio_id}-${o}`);const u=Number(r.returns)||0,w=u>=0;return e.jsxs("article",{className:"scanner-portfolio-card",children:[e.jsx("div",{className:"scanner-portfolio-card-top",children:e.jsxs("div",{className:"scanner-portfolio-card-header",children:[e.jsx("div",{className:"scanner-portfolio-title-wrap",children:e.jsx("h2",{title:r.strategy_name||r.portfolio_name||"Untitled Portfolio",children:r.strategy_name||r.portfolio_name||"Untitled Portfolio"})}),r.is_live===!1?e.jsx("span",{className:"scanner-portfolio-status-badge",children:"Virtual"}):null]})}),e.jsxs("div",{className:"scanner-portfolio-card-body",children:[e.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-head",children:[e.jsx("div",{children:e.jsx("span",{children:"Investment"})}),e.jsx("div",{className:"align-right",children:e.jsx("span",{children:"Current Value"})})]}),e.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-values",children:[e.jsx("div",{children:e.jsx("strong",{children:$(r.investment_value)})}),e.jsx("div",{className:"align-right",children:e.jsx("strong",{children:$(r.current_value)})})]}),e.jsx("div",{className:"scanner-portfolio-divider"}),e.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-head",children:[e.jsx("div",{children:e.jsx("span",{children:"Returns"})}),e.jsx("div",{className:"align-right",children:e.jsx("span",{children:"Holdings"})})]}),e.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-metrics",children:[e.jsx("div",{children:e.jsxs("strong",{className:w?"positive":"negative",children:[e.jsx("span",{className:"scanner-portfolio-return-icon",children:e.jsx(Oe,{positive:w})}),$(u),e.jsxs("em",{children:["(",(Number(r.return_pct)||0).toFixed(2),"%)"]})]})}),e.jsx("div",{className:"align-right",children:e.jsx("strong",{className:"sp-holdings-badge",children:J(r.holdings)})})]})]}),e.jsxs("div",{className:"scanner-portfolio-cta-wrap",children:[e.jsx("button",{type:"button",className:"scanner-portfolio-backtest-action icon-btn","aria-label":`Open backtest for ${r.portfolio_name||"portfolio"}`,title:"Backtest",onClick:()=>ae(r),children:e.jsx(Be,{})}),e.jsx("button",{type:"button",className:"scanner-portfolio-backtest-action","aria-label":`Portfolio trend of ${r.portfolio_name||"portfolio"}`,title:"Portfolio trend",onClick:()=>Y(r),children:e.jsx(ue,{size:20,"aria-hidden":"true"})}),e.jsxs("button",{type:"button",className:"view-btn view-btn-full",onClick:()=>Z(r),children:["View Portfolio",e.jsx("span",{"aria-hidden":"true",children:"→"})]}),e.jsx("button",{type:"button",className:"scanner-portfolio-delete-action","aria-label":`Delete ${r.portfolio_name||"portfolio"}`,onClick:()=>K(r),children:e.jsx(ee,{})})]})]},`${r.portfolio_id||r.portfolio_name||"portfolio"}-${o}`)})})]}),!f&&t.length>0?e.jsx("div",{ref:G,className:"scanner-portfolio-load-more",children:F?e.jsxs(e.Fragment,{children:[e.jsx(re,{}),e.jsx("span",{children:"Loading more…"})]}):A?null:e.jsx("span",{children:"All portfolios loaded."})}):null]})]})})]})]})}const We=`
.sp-confirm-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(15, 23, 42, 0.35);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.sp-confirm-box {
  background: var(--nx-card);
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  border-radius: 18px;
  padding: 28px 28px 24px;
  width: min(440px, calc(100vw - 32px));
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.2);
}

.sp-confirm-title {
  margin: 0 0 10px;
  font-size: 18px;
  font-weight: 700;
  color: var(--nx-heading);
}

.sp-confirm-msg {
  margin: 0 0 22px;
  font-size: 14px;
  color: var(--nx-body);
  line-height: 1.6;
}

.sp-confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.sp-confirm-cancel,
.sp-confirm-delete {
  border-radius: 7px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.sp-confirm-cancel {
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  background: var(--nx-card);
  color: var(--nx-heading);
}

.sp-confirm-cancel:hover:not(:disabled) {
  background: var(--nx-surface);
}

.sp-confirm-delete {
  border: 1px solid #ef4444;
  background: #ef4444;
  color: #fff;
}

.sp-confirm-delete:hover:not(:disabled) {
  background: #dc2626;
  transform: translateY(-1px);
}

.sp-confirm-cancel:disabled,
.sp-confirm-delete:disabled {
  opacity: 0.6;
  cursor: wait;
}

.scanner-portfolio-page {
  position: relative;
}

.scanner-portfolio-page::before {
  display: none;
}

.scanner-portfolio-shell {
  display: grid;
  gap: 16px;
  border-radius: 14px;
  background: var(--nx-surface);
  padding: 4px 0 12px;
}

.scanner-portfolio-now {
  font-size: 13px;
  color: var(--nx-body);
}

.scanner-portfolio-countdown {
  font-size: 13px;
  color: var(--nx-primary);
  font-weight: 600;
  border: 1px solid transparent;
  border-radius: 999px;
  background: rgb(var(--nx-primary-rgb) / 0.10);
  padding: 6px 12px;
}

.scanner-portfolio-refresh-select {
  border: 1px solid var(--nx-border);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 13px;
  color: var(--nx-heading);
  background: var(--nx-card);
  outline: none;
}

.sp-layout {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  align-items: start;
  gap: 16px;
}

.sp-sidebar {
  position: sticky;
  top: 16px;
}

.sp-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

/* round refresh icon; it turns on hover and spins while loading */
.scanner-portfolio-refresh {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid var(--nx-border);
  background: var(--nx-card);
  color: var(--nx-primary);
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.scanner-portfolio-refresh svg {
  transition: transform 0.35s ease;
}

.scanner-portfolio-refresh:hover:not(:disabled) {
  background: var(--nx-primary);
  border-color: var(--nx-primary);
  color: #fff;
}

.scanner-portfolio-refresh:hover:not(:disabled) svg {
  transform: rotate(180deg);
}

.scanner-portfolio-refresh:disabled {
  opacity: 0.65;
  cursor: wait;
}

.sp-spin {
  animation: scanner-portfolio-spin 0.9s linear infinite;
}

.scanner-portfolio-load-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 18px 0 6px;
  color: var(--nx-body);
  font-size: 13px;
}

.scanner-portfolio-load-more .scanner-portfolio-spinner {
  width: 20px;
  height: 20px;
  border-width: 3px;
  margin-bottom: 0;
}

.scanner-portfolio-notice,
.scanner-portfolio-error,
.scanner-portfolio-empty,
.scanner-portfolio-loading {
  border-radius: 14px;
  padding: 20px 22px;
  background: var(--nx-card);
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
}

.scanner-portfolio-notice {
  color: #8a5a00;
  background: rgb(245 158 11 / 0.12);
  border-color: rgb(245 158 11 / 0.35);
}

.scanner-portfolio-error {
  color: #b42318;
  background: rgb(239 68 68 / 0.12);
  border-color: rgb(239 68 68 / 0.35);
}

.scanner-portfolio-loading,
.scanner-portfolio-empty {
  display: grid;
  place-items: center;
  text-align: center;
  min-height: 260px;
}

.scanner-portfolio-empty h3 {
  margin: 0 0 8px;
  font-size: 20px;
  color: var(--nx-heading);
}

.scanner-portfolio-empty p,
.scanner-portfolio-loading p {
  margin: 0;
  color: var(--nx-body);
}

.scanner-portfolio-spinner {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  border: 4px solid var(--nx-border);
  border-top-color: var(--nx-primary);
  animation: scanner-portfolio-spin 0.9s linear infinite;
  margin-bottom: 14px;
}

@keyframes scanner-portfolio-spin {
  to {
    transform: rotate(360deg);
  }
}

/* as many cards per row as fit at a readable width: the count follows the space the cards really have
   (the sidebar included), not the screen width, so a card is never squeezed until its text overlaps */
.scanner-portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  gap: 18px;
}

.scanner-portfolio-card {
  overflow: hidden;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0;
  border-radius: 14px;
  background: var(--nx-card);
  border: 1px solid var(--nx-border);
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.scanner-portfolio-card::before {
  display: none;
}

.scanner-portfolio-card:hover {
  transform: translateY(-3px);
  border-color: rgb(var(--nx-primary-rgb) / 0.55);
  box-shadow: 0 16px 30px -18px rgb(var(--nx-primary-rgb) / 0.6);
}

.scanner-portfolio-card-top {
  padding: 14px 18px;
  border-bottom: 1px solid var(--nx-border);
  background: linear-gradient(90deg, rgb(var(--nx-primary-rgb) / 0.12), rgb(var(--nx-primary-rgb) / 0.02));
}

.scanner-portfolio-card-header,
.scanner-portfolio-pair,
.scanner-portfolio-card-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.scanner-portfolio-card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.scanner-portfolio-title-wrap {
  display: flex;
  align-items: flex-start;
  min-width: 0;
  flex: 1;
}

.scanner-portfolio-status-badge {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 3px 9px;
  color: #dc2626;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  border-radius: 999px;
  background: rgb(220 38 38 / 0.10);
}

.scanner-portfolio-status-badge::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: currentColor;
  box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.45);
  animation: scanner-portfolio-status-blink 1.2s ease-in-out infinite;
}

@keyframes scanner-portfolio-status-blink {
  0% {
    opacity: 1;
    box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.45);
  }

  70% {
    opacity: 0.35;
    box-shadow: 0 0 0 6px rgba(220, 38, 38, 0);
  }

  100% {
    opacity: 1;
    box-shadow: 0 0 0 0 rgba(220, 38, 38, 0);
  }
}

.scanner-portfolio-card-header > div:first-child {
  min-width: 0;
  flex: 1;
}

.scanner-portfolio-card-body {
  padding: 16px 18px 0;
}

.scanner-portfolio-card-header h2 {
  margin: 0;
  max-width: 100%;
  font-size: 15px;
  line-height: 1.2;
  letter-spacing: 0;
  font-weight: 700;
  color: var(--nx-heading);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.scanner-portfolio-divider {
  height: 1px;
  margin: 16px 0;
  background: var(--nx-surface-alt);
}

.scanner-portfolio-pair span {
  display: block;
  color: var(--nx-body);
  font-size: 12px;
  font-weight: 500;
}

.scanner-portfolio-pair-head {
  align-items: center;
}

.scanner-portfolio-pair-values strong {
  margin-top: 0;
}

.scanner-portfolio-pair > div {
  min-width: 0;
}

.scanner-portfolio-pair strong {
  display: inline-flex;
  flex-wrap: wrap;
  max-width: 100%;
  overflow-wrap: anywhere;
  align-items: center;
  gap: 4px 8px;
  margin-top: 8px;
  font-size: 17px;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--nx-heading);
}

.scanner-portfolio-metrics strong {
  font-size: 16px;
  flex-wrap: wrap;
}

.scanner-portfolio-pair em {
  font-style: normal;
  font-size: 12px;
  font-weight: 700;
}

/* small label style, and Holdings as a badge */
.scanner-portfolio-pair-head span {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.scanner-portfolio-metrics {
  align-items: center;
}

.scanner-portfolio-metrics > .align-right {
  flex-shrink: 0;
}

.scanner-portfolio-metrics strong.sp-holdings-badge {
  justify-content: center;
  min-width: 36px;
  padding: 3px 11px;
  border-radius: 999px;
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.35);
  background: rgb(var(--nx-primary-rgb) / 0.10);
  color: var(--nx-primary);
  font-size: 13px;
}

.align-right {
  text-align: right;
}

.positive {
  color: #0f9f6e !important;
}

.negative {
  color: #d64545 !important;
}

.scanner-portfolio-return-icon {
  display: inline-flex;
  width: 18px;
  height: 18px;
}

.scanner-portfolio-return-icon svg,
.icon-btn svg {
  width: 100%;
  height: 100%;
}

.view-btn,
.scanner-portfolio-backtest-action,
.scanner-portfolio-delete-action {
  cursor: pointer;
  transition: transform 0.18s ease, opacity 0.18s ease, background 0.18s ease, border-color 0.18s ease;
  width: 42px;
  border-radius: 8px;
  background: rgb(239 68 68 / 0.08);
  border: 1px solid rgb(239 68 68 / 0.20);
}

.view-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 7px;
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  background: var(--nx-card);
  color: var(--nx-heading);
  font-size: 13px;
  font-weight: 600;
}

.scanner-portfolio-cta-wrap {
  margin-top: auto;
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* the three icon buttons keep their size; the wide button gives way, never the other way round */
.scanner-portfolio-cta-wrap > button {
  flex-shrink: 0;
}

.scanner-portfolio-cta-wrap > .view-btn-full {
  flex-shrink: 1;
  min-width: 0;
  padding-inline: 10px;
  white-space: nowrap;
}

.view-btn-full {
  justify-content: center;
  flex: 1;
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  background: var(--nx-card);
  color: var(--nx-heading);
  box-shadow: none;
}

.scanner-portfolio-delete-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 37px;
  height: 42px;
  border-radius: 7px;
  background: rgb(239 68 68 / 0.12);
  color: #ef4444;
  border: 1px solid rgb(239 68 68 / 0.35);
}

.scanner-portfolio-backtest-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 8px;
  background: rgb(var(--nx-primary-rgb) / 0.08);
  color: var(--nx-primary);
  border: 1px solid var(--nx-border);
}

.scanner-portfolio-backtest-action:hover {
  transform: translateY(-2px);
  background: var(--nx-surface-alt);
}

.scanner-portfolio-delete-action:hover {
  transform: translateY(-2px);
  background: rgb(239 68 68 / 0.12);
}

.scanner-portfolio-backtest-action svg {
  width: 22px;
  height: 22px;
}

.scanner-portfolio-delete-action svg {
  width: 20px;
  height: 20px;
}

.view-btn:hover {
  transform: translateY(-2px);
  background: var(--nx-surface);
}

.view-btn-full:hover {
  background: var(--nx-card);
}

@media (max-width: 1000px) {
  .sp-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .sp-sidebar {
    position: static;
  }
}

@media (max-width: 768px) {
  .scanner-portfolio-card-header,
  .scanner-portfolio-pair {
    flex-direction: column;
  }

  .scanner-portfolio-cta-wrap {
    flex-direction: row;
  }

  .align-right {
    text-align: left;
  }

  .view-btn {
    justify-content: center;
    width: 100%;
  }
}
`;export{fr as default};
