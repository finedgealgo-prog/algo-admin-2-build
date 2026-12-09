import{u as X,r as a,j as r,P as rr}from"./index-DCaTBrjO.js";import{P as er}from"./PageBreadCrumb-MvZen4Rm.js";import{S as or}from"./StatusToast-BkgX-ikg.js";const D="https://scanner.finedgealgo.com/scanner",nr=[{value:20,label:"20 Sec"},{value:30,label:"30 Sec"},{value:60,label:"60 Sec"}],h=15;async function M(s="",n=0,c=h){const m=String(s||"").trim(),f=new URLSearchParams;m&&f.set("portfolio_master_id",m),f.set("skip",String(Math.max(0,n))),f.set("limit",String(Math.max(1,c)));const l=await fetch(`${D}/portfolio_summary?${f.toString()}`),t=await l.json().catch(()=>({}));if(!l.ok)throw new Error(t&&(t.detail||t.message)||"Unable to load portfolios.");const p=Array.isArray(t)?t:Array.isArray(t==null?void 0:t.items)?t.items:[],g=Number((t==null?void 0:t.total)??p.length)||p.length,y=typeof(t==null?void 0:t.has_more)=="boolean"?t.has_more:n+p.length<g;return{items:p,total:g,hasMore:y}}function tr(s,n){return s.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(c,m,f)=>{const l=f.split(",").map(t=>t.trim()).filter(Boolean).map(t=>t.startsWith(n)?t:`${n} ${t}`).join(", ");return l?`${m}
  ${l} {`:c})}function v(s){const n=Number(s);return`₹${(Number.isFinite(n)?n:0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`}function T(s){const n=Number(s);return(Number.isFinite(n)?n:0).toLocaleString("en-IN")}function ar(s){return new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(s)}function ir(s){const n=encodeURIComponent(String(s.portfolio_id??""));return s.combained_portfilio?`/scanner/portfolio/combainedDetailPortfolio/${n}`:`/scanner/portfolio/detailPortfolio/${n}`}function sr({positive:s}){return r.jsx("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:r.jsx("path",{d:s?"M10 4l5 6h-3v6H8v-6H5l5-6z":"M10 16l-5-6h3V4h4v6h3l-5 6z",fill:"currentColor"})})}function lr(){return r.jsxs("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[r.jsx("path",{d:"M6 7h1v8H6V7zm3 0h1v8H9V7zm4 0h1v8h-1V7z",fill:"currentColor"}),r.jsx("path",{d:"M4 5h12v1H4V5zm3-2h6l1 2H6l1-2zm-1 3h8l-.7 10.1a1 1 0 01-1 .9H7.7a1 1 0 01-1-.9L6 6z",stroke:"currentColor",strokeWidth:"1.2"})]})}function cr(){return r.jsxs("svg",{viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[r.jsx("path",{d:"M1.7 10s3.1-5 8.3-5 8.3 5 8.3 5-3.1 5-8.3 5-8.3-5-8.3-5Z",stroke:"currentColor",strokeWidth:"1.4",strokeLinejoin:"round"}),r.jsx("circle",{cx:"10",cy:"10",r:"2.6",stroke:"currentColor",strokeWidth:"1.4"})]})}function L(){return r.jsx("span",{className:"scanner-portfolio-spinner","aria-hidden":"true"})}function gr(){const s=X(),[n,c]=a.useState([]),[m,f]=a.useState([]),[l,t]=a.useState("all"),[p,g]=a.useState(!0),[y,b]=a.useState(""),[F,$]=a.useState(null),[w,U]=a.useState(20),[H,j]=a.useState(20),[B,Y]=a.useState(()=>new Date),[u,N]=a.useState(null),[_,R]=a.useState(!1),[W,k]=a.useState(null),[I,S]=a.useState(!0),[C,V]=a.useState(!1),z=a.useRef(h),A=a.useRef(null);function G(e){$({id:Date.now(),message:e,variant:"success"})}const P=a.useMemo(()=>n.reduce((e,o)=>(e.investment+=Number(o.investment_value)||0,e.current+=Number(o.current_value)||0,e.returns+=Number(o.returns)||0,e),{investment:0,current:0,returns:0}),[n]),E=a.useCallback(async()=>{const e=l==="all"?"":l,o=Math.max(z.current,h),i=await M(e,0,o);c(i.items),S(i.hasMore),k(i.total)},[l]),O=a.useCallback(async()=>{if(!(C||!I||p)){V(!0);try{const o=await M(l==="all"?"":l,n.length,h);c(i=>[...i,...o.items]),S(o.hasMore),k(o.total)}catch(e){b(e instanceof Error?e.message:"Unable to load more portfolios.")}finally{V(!1)}}},[C,I,p,l,n.length]);a.useEffect(()=>{let e=!0;return z.current=h,c([]),S(!0),b(""),g(!0),M(l==="all"?"":l,0,h).then(o=>{e&&(c(o.items),S(o.hasMore),k(o.total))}).catch(o=>{e&&b(o instanceof Error?o.message:"Unable to load portfolios.")}).finally(()=>{e&&g(!1)}),()=>{e=!1}},[l]),a.useEffect(()=>{z.current=Math.max(n.length,h)},[n.length]),a.useEffect(()=>{const e=window.setInterval(()=>{E().catch(()=>{}),j(w)},w*1e3),o=window.setInterval(()=>{j(i=>Math.max(0,i-1)),Y(new Date)},1e3);return()=>{window.clearInterval(e),window.clearInterval(o)}},[w,E]),a.useEffect(()=>{const e=A.current;if(!e)return;const o=new IntersectionObserver(i=>{var d;(d=i[0])!=null&&d.isIntersecting&&O()},{rootMargin:"400px 0px"});return o.observe(e),()=>o.disconnect()},[O]),a.useEffect(()=>{let e=!0;return(async()=>{try{const i=await fetch(`${D}/get_portfolio`),d=await i.json().catch(()=>[]);if(!i.ok)throw new Error(d&&(d.detail||d.message)||"Unable to load portfolio options.");const Q=Array.isArray(d)?d:[];if(!e)return;f(Q.map(x=>({_id:String((x==null?void 0:x._id)??"").trim(),name:String((x==null?void 0:x.name)??"").trim()})).filter(x=>x._id&&x.name))}catch{if(!e)return;f([])}})().catch(()=>{}),()=>{e=!1}},[]);const Z=e=>{const o=ir(e);window.open(o,"_blank","noopener,noreferrer")},q=e=>{const o=encodeURIComponent(String(e.portfolio_id??""));o&&s(`/scanner/backtest/${o}`)},J=e=>{N(e)},K=async()=>{if(u!=null&&u.portfolio_id){R(!0);try{const e=await fetch(`${D}/portfolio/${u.portfolio_id}`,{method:"DELETE"});if(!e.ok){const o=await e.json().catch(()=>({}));throw new Error((o==null?void 0:o.detail)||(o==null?void 0:o.message)||"Delete failed.")}c(o=>o.filter(i=>i.portfolio_id!==u.portfolio_id)),k(o=>o!==null?Math.max(0,o-1):o),N(null),G("Portfolio deleted successfully.")}catch(e){b(e instanceof Error?e.message:"Delete failed."),N(null)}finally{R(!1)}}};return r.jsxs(r.Fragment,{children:[r.jsx(rr,{title:"Scanner Portfolio",description:"Sigma scanner portfolio summary"}),r.jsxs("div",{className:"scanner-portfolio-page",children:[r.jsx("style",{children:tr(dr,".scanner-portfolio-page")}),r.jsx(er,{pageTitle:"Portfolio"}),r.jsxs("div",{className:"scanner-portfolio-shell",children:[r.jsxs("div",{className:"scanner-portfolio-title-bar",children:[r.jsxs("div",{children:[r.jsx("span",{className:"scanner-portfolio-title",children:"Portfolio"}),r.jsxs("div",{className:"scanner-portfolio-refresh-bar",children:[r.jsx("span",{className:"scanner-portfolio-now",children:ar(B)}),r.jsxs("span",{className:"scanner-portfolio-countdown",children:["Update in 00:",String(H).padStart(2,"0")]}),r.jsxs("select",{className:"scanner-portfolio-refresh-select scanner-portfolio-filter-select",value:l,onChange:e=>t(e.target.value),children:[r.jsx("option",{value:"all",children:"All Portfolios"}),m.map(e=>r.jsx("option",{value:e._id,children:e.name},e._id))]}),r.jsx("select",{className:"scanner-portfolio-refresh-select",value:w,onChange:e=>{const o=Number(e.target.value)||20;U(o),j(o)},children:nr.map(e=>r.jsx("option",{value:e.value,children:e.label},e.value))})]})]}),r.jsx("button",{type:"button",className:"scanner-portfolio-refresh",onClick:async()=>{j(w),n.length||g(!0),b("");try{await E()}catch(e){b(e instanceof Error?e.message:"Unable to load portfolios.")}finally{g(!1)}},disabled:p,children:"Refresh"})]}),r.jsxs("section",{className:"scanner-portfolio-stats",children:[r.jsxs("article",{className:"scanner-portfolio-stat-card",children:[r.jsx("span",{children:"Total Portfolios"}),r.jsx("strong",{children:T(W??n.length)})]}),r.jsxs("article",{className:"scanner-portfolio-stat-card",children:[r.jsx("span",{children:"Total Investment"}),r.jsx("strong",{children:v(P.investment)})]}),r.jsxs("article",{className:"scanner-portfolio-stat-card",children:[r.jsx("span",{children:"Current Value"}),r.jsx("strong",{children:v(P.current)})]}),r.jsxs("article",{className:"scanner-portfolio-stat-card",children:[r.jsx("span",{children:"Net Returns"}),r.jsx("strong",{className:P.returns>=0?"positive":"negative",children:v(P.returns)})]})]}),r.jsx(or,{toast:F,onClose:()=>$(null)}),y?r.jsx("div",{className:"scanner-portfolio-error",children:y}):null,u?r.jsx("div",{className:"sp-confirm-overlay",role:"dialog","aria-modal":"true",children:r.jsxs("div",{className:"sp-confirm-box",children:[r.jsx("h3",{className:"sp-confirm-title",children:"Delete Portfolio"}),r.jsxs("p",{className:"sp-confirm-msg",children:[r.jsx("strong",{children:u.portfolio_name||"This portfolio"})," permanently delete ஆகும். Undo முடியாது."]}),r.jsxs("div",{className:"sp-confirm-actions",children:[r.jsx("button",{type:"button",className:"sp-confirm-cancel",onClick:()=>N(null),disabled:_,children:"Cancel"}),r.jsx("button",{type:"button",className:"sp-confirm-delete",onClick:K,disabled:_,children:_?"Deleting…":"Delete"})]})]})}):null,p?r.jsxs("div",{className:"scanner-portfolio-loading",children:[r.jsx(L,{}),r.jsx("p",{children:"Loading portfolios…"})]}):n.length===0?r.jsxs("div",{className:"scanner-portfolio-empty",children:[r.jsx("h3",{children:"No portfolios found"}),r.jsx("p",{children:"Selected portfolio-ku related strategies inga display aagum."})]}):r.jsx("div",{className:"scanner-portfolio-grid",children:n.map((e,o)=>{const i=Number(e.returns)||0,d=i>=0;return r.jsxs("article",{className:"scanner-portfolio-card",children:[r.jsx("div",{className:"scanner-portfolio-card-top",children:r.jsxs("div",{className:"scanner-portfolio-card-header",children:[r.jsx("div",{className:"scanner-portfolio-title-wrap",children:r.jsx("h2",{children:e.strategy_name||e.portfolio_name||"Untitled Portfolio"})}),e.is_live===!1?r.jsx("span",{className:"scanner-portfolio-status-badge",children:"Virtual"}):null]})}),r.jsxs("div",{className:"scanner-portfolio-card-body",children:[r.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-head",children:[r.jsx("div",{children:r.jsx("span",{children:"Investment"})}),r.jsx("div",{className:"align-right",children:r.jsx("span",{children:"Current Value"})})]}),r.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-values",children:[r.jsx("div",{children:r.jsx("strong",{children:v(e.investment_value)})}),r.jsx("div",{className:"align-right",children:r.jsx("strong",{children:v(e.current_value)})})]}),r.jsx("div",{className:"scanner-portfolio-divider"}),r.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-pair-head",children:[r.jsx("div",{children:r.jsx("span",{children:"Returns"})}),r.jsx("div",{className:"align-right",children:r.jsx("span",{children:"Holdings"})})]}),r.jsxs("div",{className:"scanner-portfolio-pair scanner-portfolio-metrics",children:[r.jsx("div",{children:r.jsxs("strong",{className:d?"positive":"negative",children:[r.jsx("span",{className:"scanner-portfolio-return-icon",children:r.jsx(sr,{positive:d})}),v(i),r.jsxs("em",{children:["(",(Number(e.return_pct)||0).toFixed(2),"%)"]})]})}),r.jsx("div",{className:"align-right",children:r.jsx("strong",{children:T(e.holdings)})})]})]}),r.jsxs("div",{className:"scanner-portfolio-cta-wrap",children:[r.jsx("button",{type:"button",className:"scanner-portfolio-backtest-action icon-btn","aria-label":`Open backtest for ${e.portfolio_name||"portfolio"}`,onClick:()=>q(e),children:r.jsx(cr,{})}),r.jsxs("button",{type:"button",className:"view-btn view-btn-full",onClick:()=>Z(e),children:["View Portfolio",r.jsx("span",{"aria-hidden":"true",children:"→"})]}),r.jsx("button",{type:"button",className:"scanner-portfolio-delete-action","aria-label":`Delete ${e.portfolio_name||"portfolio"}`,onClick:()=>J(e),children:r.jsx(lr,{})})]})]},`${e.portfolio_id||e.portfolio_name||"portfolio"}-${o}`)})}),!p&&n.length>0?r.jsx("div",{ref:A,className:"scanner-portfolio-load-more",children:C?r.jsxs(r.Fragment,{children:[r.jsx(L,{}),r.jsx("span",{children:"Loading more…"})]}):I?null:r.jsx("span",{children:"All portfolios loaded."})}):null]})]})]})}const dr=`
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

.scanner-portfolio-title-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 18px;
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  background: var(--nx-card);
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
}

.scanner-portfolio-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--nx-heading);
}

.scanner-portfolio-refresh-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.scanner-portfolio-now {
  font-size: 13px;
  color: var(--nx-body);
}

.scanner-portfolio-countdown {
  font-size: 13px;
  color: var(--nx-heading);
  font-weight: 600;
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  border-radius: 7px;
  background: var(--nx-surface);
  padding: 7px 10px;
}

.scanner-portfolio-refresh-select {
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  border-radius: 7px;
  padding: 8px 12px;
  font-size: 13px;
  color: var(--nx-heading);
  background: var(--nx-card);
  outline: none;
}

.scanner-portfolio-refresh {
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  border-radius: 7px;
  padding: 10px 16px;
  background: var(--nx-primary);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s ease, opacity 0.18s ease;
}

.scanner-portfolio-refresh:hover:not(:disabled) {
  background: var(--nx-primary);
}

.scanner-portfolio-refresh:disabled {
  opacity: 0.65;
  cursor: wait;
}

.scanner-portfolio-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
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

.scanner-portfolio-stat-card {
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--nx-card);
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
}

.scanner-portfolio-stat-card span {
  display: block;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--nx-body);
}

.scanner-portfolio-stat-card strong {
  font-size: 22px;
  color: var(--nx-heading);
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

.scanner-portfolio-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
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
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.scanner-portfolio-card::before {
  display: none;
}

.scanner-portfolio-card:hover {
  transform: translateY(-2px);
  border-color: rgb(var(--nx-primary-rgb) / 0.45);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.1);
}

.scanner-portfolio-card-top {
  padding: 14px 18px;
  border-bottom: 1px solid var(--nx-border);
  background: var(--nx-surface);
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
  padding: 0;
  color: #dc2626;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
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

.scanner-portfolio-pair strong {
  display: inline-flex;
  align-items: center;
  gap: 8px;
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
  gap: 12px;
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
  border-radius: 7px;
  background: var(--nx-surface);
  color: var(--nx-primary);
  border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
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
  width: 29px;
  height: 35px;
}

.view-btn:hover {
  transform: translateY(-2px);
  background: var(--nx-surface);
}

.view-btn-full:hover {
  background: var(--nx-card);
}

@media (max-width: 1500px) {
  .scanner-portfolio-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 1360px) {
  .scanner-portfolio-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1200px) {
  .scanner-portfolio-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .scanner-portfolio-title-bar,
  .scanner-portfolio-card-header,
  .scanner-portfolio-pair {
    flex-direction: column;
  }

  .scanner-portfolio-refresh-bar {
    margin-top: 10px;
  }

  .scanner-portfolio-stats {
    grid-template-columns: 1fr;
  }

  .scanner-portfolio-cta-wrap {
    flex-direction: row;
  }

  .scanner-portfolio-grid {
    grid-template-columns: 1fr;
  }

  .align-right {
    text-align: left;
  }

  .scanner-portfolio-refresh {
    width: 100%;
    justify-content: center;
  }

  .view-btn {
    justify-content: center;
    width: 100%;
  }
}
`;export{gr as default};
