import{r as s,j as e,P as ct}from"./index-D0eRFy5i.js";import{P as pt}from"./PageBreadCrumb-MW4gh8fe.js";import{M as ut}from"./index-CSFyOWdg.js";import{C as mt}from"./calendar-days-D5XEl0NG.js";import"./index-BeL8mHum.js";const gt="https://algo.finedgealgo.com/algo".replace(/\/+$/,""),Z="https://scanner.finedgealgo.com/scanner".replace(/\/+$/,""),Ce="((70% * 6 Month Volatility) + (20% * 3 Month Performance) + (10% * 1 Year Performance)) / 3 Month Volatility",xt=[5,10,15,50,100],ht="69dcf52711877c164638d2a7",ft=["1 Day Performance","2 Day Performance","3 Day Performance","4 Day Performance","5 Day Performance","6 Day Performance","1 Week Performance","2 Week Performance","3 Week Performance","1 Month Performance","2 Month Performance","3 Month Performance","4 Month Performance","5 Month Performance","6 Month Performance","7 Month Performance","8 Month Performance","9 Month Performance","10 Month Performance","11 Month Performance","1 Year Performance","1 Day Volatility","2 Day Volatility","3 Day Volatility","4 Day Volatility","5 Day Volatility","6 Day Volatility","1 Week Volatility","2 Week Volatility","3 Week Volatility","1 Month Volatility","2 Month Volatility","3 Month Volatility","4 Month Volatility","5 Month Volatility","6 Month Volatility","7 Month Volatility","8 Month Volatility","9 Month Volatility","10 Month Volatility","11 Month Volatility","1 Year Volatility","1 Day Slope","2 Day Slope","3 Day Slope","4 Day Slope","5 Day Slope","6 Day Slope","1 Week Slope","2 Week Slope","3 Week Slope","1 Month Slope","2 Month Slope","3 Month Slope","4 Month Slope","5 Month Slope","6 Month Slope","7 Month Slope","8 Month Slope","9 Month Slope","10 Month Slope","11 Month Slope","1 Year Slope"],Be={indices:["nifty_50"],sectors:[],minPrice:"0",maxPrice:"0",scoreDate:G(),formula:Ce,capital:"1000000",topN:"12",scoreModel:"current"},He={rowSelectable:!0,hideRowSelectionCheckbox:!1,multiSelectable:!0,showToolbar:!0,columnHideable:!0,columnSortable:!0,columnPinnable:!0,rowHover:!0,rowStriped:!0,showPaginator:!0,loadingStatus:!1,columnResizable:!1},je=[{key:"rank",label:"Rank",align:"center"},{key:"universe",label:"Universe"},{key:"symbol",label:"Symbol"},{key:"sector",label:"Sector"},{key:"last_price",label:"Last Price",align:"right",formatter:t=>_(t,2)},{key:"score",label:"Score",align:"right",formatter:t=>_(t,6)},{key:"perf_1D",label:"1D Perf",align:"right",formatter:t=>_(t,4)},{key:"perf_1W",label:"1W Perf",align:"right",formatter:t=>_(t,4)},{key:"perf_1M",label:"1M Perf",align:"right",formatter:t=>_(t,4)},{key:"perf_3M",label:"3M Perf",align:"right",formatter:t=>_(t,4)},{key:"perf_6M",label:"6M Perf",align:"right",formatter:t=>_(t,4)},{key:"perf_1Y",label:"1Y Perf",align:"right",formatter:t=>_(t,4)},{key:"vol_1D",label:"1D Vol",align:"right",formatter:t=>_(t,4)},{key:"vol_1W",label:"1W Vol",align:"right",formatter:t=>_(t,4)},{key:"vol_1M",label:"1M Vol",align:"right",formatter:t=>_(t,4)},{key:"vol_3M",label:"3M Vol",align:"right",formatter:t=>_(t,4)},{key:"vol_6M",label:"6M Vol",align:"right",formatter:t=>_(t,4)},{key:"vol_1Y",label:"1Y Vol",align:"right",formatter:t=>_(t,4)},{key:"slope_1D",label:"1D Slope",align:"right",formatter:t=>_(t,4)},{key:"slope_1W",label:"1W Slope",align:"right",formatter:t=>_(t,4)},{key:"slope_1M",label:"1M Slope",align:"right",formatter:t=>_(t,4)},{key:"slope_3M",label:"3M Slope",align:"right",formatter:t=>_(t,4)},{key:"slope_6M",label:"6M Slope",align:"right",formatter:t=>_(t,4)},{key:"slope_1Y",label:"1Y Slope",align:"right",formatter:t=>_(t,4)}],Ne=[{key:"rank",label:"Rank",align:"center"},{key:"universe",label:"Universe"},{key:"symbol",label:"Symbol"},{key:"sector",label:"Sector"},{key:"last_price",label:"Last Price",align:"right",formatter:t=>_(t,2)},{key:"score",label:"Score",align:"right",formatter:t=>_(t,6)},{key:"qty",label:"Qty",align:"right",formatter:t=>_(t,0)},{key:"amount",label:"Amount",align:"right",formatter:t=>re(t)},{key:"Investment",label:"Allocation",align:"right",formatter:t=>re(t)}];function G(){return new Date().toISOString().slice(0,10)}function bt(t,l){return t.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(o,d,r)=>{const i=r.split(",").map(m=>m.trim()).filter(Boolean).map(m=>m.startsWith(l)?m:`${l} ${m}`).join(", ");return i?`${d}
  ${i} {`:o})}function re(t){return`₹${R(t).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`}function _(t,l=2){const o=Number(t);return Number.isFinite(o)?o.toLocaleString("en-IN",{minimumFractionDigits:l,maximumFractionDigits:l}):"—"}function R(t,l=0){const o=Number(t);return Number.isFinite(o)?o:l}function Ue(t){if(!t.trim())return"";let l=0;for(const o of t)if(o==="("&&l++,o===")"&&l--,l<0)return"Unmatched closing bracket ')'";return l>0?`Unclosed bracket '(' — ${l} closing ')' missing`:/[+\-*/]\s*$/.test(t.trimEnd())?"Formula cannot end with an operator":/[+\-*/]\s*[+*/]/.test(t)?"Consecutive operators are not allowed":""}function I(t){return typeof t=="string"?t:String(t??"")}function ae(t){const l=t.rank??t.Rank??t.rank_no;return R(l,Number.MAX_SAFE_INTEGER)}function _e(t){return[I(t.symbol),I(t.universe),ae(t)].join("|")}function yt(t,l){const o=Number(t),d=Number(l),r=Number.isFinite(o),i=Number.isFinite(d);return r&&i?o-d:I(t).localeCompare(I(l),void 0,{numeric:!0,sensitivity:"base"})}const vt=["1D","2D","3D","4D","5D","6D","1W","2W","3W","1M","2M","3M","4M","5M","6M","7M","8M","9M","10M","11M","1Y"];function wt(t){return Array.isArray(t)?t.map(l=>{const o=l&&typeof l=="object"?l:{},d={...o,rank:ae(o),universe:I(o.universe),symbol:I(o.symbol),sector:I(o.sector),last_price:R(o.last_price),score:R(o.score)};for(const r of vt)d[`perf_${r}`]=R(o[`perf_${r}`],NaN),d[`vol_${r}`]=R(o[`vol_${r}`],NaN),d[`slope_${r}`]=R(o[`slope_${r}`],NaN);return d}):[]}function St(t,l,o){const d=Math.max(1,o),r=[...t].sort((u,N)=>ae(u)-ae(N)).slice(0,d),i=l/d;let m=0;const x=r.map(u=>{const N=R(u.last_price),C=N>0?Math.floor(i/N):0,M=C*N;return m+=M,{...u,rank:ae(u),universe:I(u.universe),symbol:I(u.symbol),sector:I(u.sector),last_price:N,score:R(u.score),qty:C,amount:M,Investment:i}});let v=l-m;for(const u of x)u.qty===0&&u.last_price>0&&v>=u.last_price&&(u.qty=1,u.amount=u.last_price,v-=u.last_price,m+=u.last_price);const y={total_capital:l,used_capital:Number(m.toFixed(2)),remaining_capital:Number((l-m).toFixed(2))};return{portfolio:x,summary:y}}function qe(t,l){return t.filter(o=>l.some(d=>{const r=d[o.key];return r!=null&&r!==""}))}const kt=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Ge=["January","February","March","April","May","June","July","August","September","October","November","December"],Ke=["1 Mo","1 Yr","10 Yr"],Qe=0,Y=[2017,2035];function ee(t){if(!t)return null;const l=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);if(!l)return null;const[,o,d,r]=l,i=new Date(Number(o),Number(d)-1,Number(r));return i.setHours(0,0,0,0),Number.isNaN(i.getTime())?null:i}function te(t){return new Date(t.getFullYear(),t.getMonth(),t.getDate())}function jt(t){const l=t.getFullYear(),o=String(t.getMonth()+1).padStart(2,"0"),d=String(t.getDate()).padStart(2,"0");return`${l}-${o}-${d}`}function Nt(t){const l=ee(t);if(!l)return"";const o=String(l.getDate()).padStart(2,"0"),d=String(l.getMonth()+1).padStart(2,"0"),r=l.getFullYear();return`${o}/${d}/${r}`}function De(t,l=0){return new Date(t.getFullYear(),t.getMonth()+l+1,0).getDate()}function Me(t,l){const o=te(l);return t.getDate()!==o.getDate()&&o.setMonth(o.getMonth()-1,De(o,-1)),o}function _t(t,l=Qe){const o=t.getMonth(),d=t.getFullYear();let r=new Date(d,o,1).getDay()-l;r<0&&(r+=7);const i=[],m=De(t,-1),x=m-r+1;for(let v=x;v<=m;v+=1)i.push(v);return i}function Mt(t){const l=De(t,0);return Array.from({length:l},(o,d)=>d+1)}function Ct(t,l){const d=(t.length+l.length)%7;return d===0?[]:Array.from({length:7-d},(r,i)=>i+1)}function Dt(t,l){const[o,d]=l,r=t.getFullYear();let i=o;for(;!(i>=o&&i<=d&&r>=i&&r<=i+9);)i+=1;const m=[];for(let x=i;x<i+10;x+=1)x<=d&&m.push(x);return m}function Pt(t,l){const o=l.length,d=t>=o?t-o:t;return l[d]}function Je({label:t,required:l,options:o,values:d,placeholder:r,onChange:i}){const[m,x]=s.useState(!1),v=s.useRef(null),y=s.useMemo(()=>o.map(S=>S.value),[o]),u=s.useMemo(()=>o.filter(S=>d.includes(S.value)).map(S=>S.label),[o,d]),N=o.length>0&&d.length===o.length;s.useEffect(()=>{const S=E=>{v.current&&!v.current.contains(E.target)&&x(!1)};return document.addEventListener("mousedown",S),()=>document.removeEventListener("mousedown",S)},[]);const C=S=>{if(d.includes(S)){i(d.filter(E=>E!==S));return}i([...d,S])},M=()=>{i(N?[]:y)},j=u.length?u.length<=2?u.join(", "):`${u.slice(0,2).join(", ")} +${u.length-2}`:r;return e.jsxs("div",{className:`eod-field eod-multi-field ${m?"eod-multi-field-open":""}`,ref:v,children:[e.jsx("label",{className:`eod-multi-label ${l?"eod-required":""}`,children:t}),e.jsxs("button",{type:"button",className:"eod-multi-trigger",onClick:()=>x(S=>!S),children:[e.jsx("span",{className:u.length?"":"eod-multi-placeholder",children:j}),e.jsx("span",{className:`eod-multi-caret ${m?"open":""}`,children:"▾"})]}),m?e.jsxs("div",{className:"eod-multi-panel",children:[e.jsxs("label",{className:"eod-multi-option eod-multi-option-sticky",children:[e.jsx("input",{type:"checkbox",checked:N,onChange:M}),e.jsx("span",{children:"Select All"})]}),e.jsx("div",{className:"eod-multi-list",children:o.map(S=>e.jsxs("label",{className:`eod-multi-option ${d.includes(S.value)?"selected":""}`,children:[e.jsx("input",{type:"checkbox",checked:d.includes(S.value),onChange:()=>C(S.value)}),e.jsx("span",{children:S.label})]},S.value))})]}):null]})}function Et({label:t,required:l,value:o,onChange:d}){const r=s.useRef(null),[i,m]=s.useState(!1),[x,v]=s.useState(0),[y,u]=s.useState(()=>ee(o)??ee(G())??new Date);s.useEffect(()=>{i||(u(ee(o)??ee(G())??new Date),v(0))},[i,o]),s.useEffect(()=>{const c=f=>{r.current&&!r.current.contains(f.target)&&m(!1)};return document.addEventListener("mousedown",c),()=>document.removeEventListener("mousedown",c)},[]);const N=s.useMemo(()=>_t(y),[y]),C=s.useMemo(()=>Mt(y),[y]),M=s.useMemo(()=>Ct(N,C),[C,N]),j=s.useMemo(()=>Dt(y,Y),[y]),S=c=>{d(jt(c)),m(!1),v(0)},E=c=>{u(f=>{const b=te(f);return x===0?b.setMonth(b.getMonth()+c):x===1?b.setFullYear(b.getFullYear()+c):b.setFullYear(b.getFullYear()+c*10),b.getFullYear()>Y[1]&&b.setFullYear(Y[1]),b.getFullYear()<Y[0]&&b.setFullYear(Y[0]),Me(f,b)})},O=x===0?!(y.getFullYear()<=Y[0]&&y.getMonth()===0):x===1?y.getFullYear()>Y[0]:!j.includes(Y[0]),g=x===0?!(y.getFullYear()>=Y[1]&&y.getMonth()===11):x===1?y.getFullYear()<Y[1]:!j.includes(Y[1]),w=(c,f=0)=>{const b=te(y),A=new Date(b.getFullYear(),b.getMonth()+f,c);A.setHours(0,0,0,0),u(A),S(A)};return e.jsxs("div",{className:`eod-field eod-date-field ${i?"eod-date-field-open":""}`,ref:r,children:[e.jsx("label",{className:l?"eod-required":"",children:t}),e.jsxs("div",{className:"eod-date-wrap",children:[e.jsxs("button",{type:"button",className:"eod-date-trigger",onClick:()=>m(c=>!c),children:[e.jsx("span",{className:o?"":"eod-date-placeholder",children:Nt(o)||"Select score date"}),e.jsx("span",{className:"eod-date-icon","aria-hidden":"true",children:e.jsx(mt,{className:"size-5"})})]}),i?e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"eod-calendar-overlay","aria-label":"Close calendar",onClick:()=>m(!1)}),e.jsxs("div",{className:"eod-calendar-popover",children:[e.jsxs("div",{className:"eod-calendar-header",children:[e.jsx("div",{className:`eod-calendar-header-highlight eod-view-${x}`}),e.jsx("div",{className:"eod-calendar-header-outline"}),e.jsx("button",{type:"button",className:`eod-calendar-nav prev ${O?"":"is-hidden"}`,onClick:()=>E(-1),children:Ke[x]}),e.jsx("button",{type:"button",className:"eod-calendar-segment",onClick:()=>v(0),children:y.getDate()}),e.jsx("button",{type:"button",className:"eod-calendar-segment",onClick:()=>v(1),children:Ge[y.getMonth()].slice(0,3)}),e.jsx("button",{type:"button",className:"eod-calendar-segment",onClick:()=>v(2),children:y.getFullYear()}),e.jsx("button",{type:"button",className:`eod-calendar-nav next ${g?"":"is-hidden"}`,onClick:()=>E(1),children:Ke[x]})]}),e.jsxs("div",{className:"eod-calendar-panel",children:[x===0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"eod-calendar-weekdays",children:Array.from({length:7},(c,f)=>{const b=Pt(f+Qe,kt);return e.jsx("div",{className:"eod-calendar-cell dummy",children:b.slice(0,2)},b)})}),e.jsxs("div",{className:"eod-calendar-grid",children:[N.map(c=>e.jsx("button",{type:"button",className:"eod-calendar-cell other-scope",onClick:()=>w(c,-1),children:e.jsx("span",{className:"number",children:c})},`prev-${c}`)),C.map(c=>e.jsx("button",{type:"button",className:`eod-calendar-cell ${y.getDate()===c?"chosen":""}`,onClick:()=>w(c),children:e.jsx("span",{className:"number",children:c})},`current-${c}`)),M.map(c=>e.jsx("button",{type:"button",className:"eod-calendar-cell other-scope",onClick:()=>w(c,1),children:e.jsx("span",{className:"number",children:c})},`next-${c}`))]})]}),x===1&&e.jsx("div",{className:"eod-calendar-months",children:Ge.map((c,f)=>e.jsx("button",{type:"button",className:`eod-calendar-cell eod-calendar-month ${y.getMonth()===f?"chosen":""}`,onClick:()=>{const b=te(y);b.setMonth(f),u(Me(y,b)),v(0)},children:e.jsx("span",{className:"number",children:c.slice(0,3)})},c))}),x===2&&e.jsx("div",{className:"eod-calendar-years",children:j.map(c=>e.jsx("button",{type:"button",className:`eod-calendar-cell eod-calendar-year ${y.getFullYear()===c?"chosen":""}`,onClick:()=>{const f=te(y);f.setFullYear(c),u(Me(y,f)),v(1)},children:e.jsx("span",{className:"number",children:c})},c))})]})]})]}):null]})]})}const Rt=bt(`
  * { box-sizing: border-box; }

  .eod-page {
    min-height: 100vh;
    padding: 24px;
    background: var(--nx-surface);
    color: var(--nx-heading);
  }

  .eod-shell {
    display: grid;
    gap: 16px;
    border-radius: 14px;
    background: var(--nx-surface);
    padding: 4px 0 12px;
  }

  .eod-card {
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    border-radius: 14px;
    background: var(--nx-card);
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
    overflow: hidden;
  }

  .eod-form-card {
    padding: 18px 18px 16px;
    overflow: visible;
    backdrop-filter: none;
  }

  .eod-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 18px;
  }

  .eod-title-wrap h3 {
    margin: 0;
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--nx-heading);
  }

  .eod-title-wrap p {
    margin: 6px 0 0;
    color: var(--nx-body);
    font-size: 0.92rem;
  }

  .eod-chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 14px;
    border-radius: 7px;
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    background: var(--nx-surface);
    color: var(--nx-heading);
    font-size: 0.82rem;
    font-weight: 700;
  }

  .eod-grid {
    display: grid;
    grid-template-columns: repeat(15, minmax(0, 1fr));
    gap: 14px;
    overflow: visible;
  }

  .eod-field {
    grid-column: span 3;
    min-width: 0;
  }

  .eod-field.eod-wide {
    grid-column: span 9;
  }

  .eod-field.eod-half {
    grid-column: span 3;
  }

  .eod-field.eod-small {
    grid-column: span 3;
  }

  .eod-field label {
    display: block;
    margin: 0 0 8px;
    font-size: 0.83rem;
    font-weight: 700;
    color: var(--nx-heading);
  }

  .eod-required::after {
    content: "*";
    color: var(--nx-primary);
    margin-left: 2px;
  }

  .eod-input,
  .eod-select,
  .eod-textarea {
    width: 100%;
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    border-radius: 7px;
    background: var(--nx-card);
    color: var(--nx-heading);
    padding: 10px 12px;
    font-size: 0.95rem;
    outline: none;
    transition: border-color .2s ease, box-shadow .2s ease, background .2s ease;
  }

  .eod-select[multiple] {
    min-height: 128px;
    padding-right: 10px;
  }

  .eod-multi-label {
    display: block;
    margin: 0 0 8px;
    font-size: 0.83rem;
    font-weight: 700;
    color: var(--nx-heading);
  }

  .eod-multi-field {
    position: relative;
  }

  .eod-multi-field-open {
    z-index: 20;
  }

  .eod-multi-trigger {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    text-align: left;
    cursor: pointer;
    width: 100%;
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    border-radius: 7px;
    background: var(--nx-card);
    color: var(--nx-heading);
    padding: 10px 12px;
    font-size: 0.95rem;
    line-height: 1.3;
    box-shadow: none;
    gap: 12px;
  }

  .eod-multi-placeholder {
    color: var(--nx-muted);
  }

  .eod-multi-trigger > span:first-child {
    flex: 1;
    min-width: 0;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    word-break: break-word;
  }

  .eod-multi-caret {
    font-size: 0.9rem;
    color: var(--nx-primary);
    transition: transform .18s ease;
    margin-left: 0;
    flex: 0 0 auto;
    align-self: center;
  }

  .eod-multi-caret.open {
    transform: rotate(180deg);
  }

  .eod-multi-panel {
    position: absolute;
    top: calc(100% - 1px);
    left: 0;
    right: 0;
    margin-top: 0;
    border: 0;
    border-top: 0;
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    border-top: 0;
    border-radius: 0 0 7px 7px;
    background: var(--nx-card);
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12);
    overflow: hidden;
    z-index: 8;
  }

  .eod-multi-field .eod-multi-option {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    min-height: 40px;
    padding: 8px 16px;
    font-size: 0.95rem;
    font-weight: 500;
    line-height: 1.2;
    color: var(--nx-heading);
    cursor: pointer;
    background: var(--nx-card);
  }

  .eod-multi-option.selected {
    background: var(--nx-surface);
  }

  .eod-multi-option:hover {
    background: var(--nx-surface);
  }

  .eod-multi-option.selected:hover {
    background: var(--nx-surface);
  }

  .eod-multi-option input {
    display: block;
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: var(--nx-primary);
    cursor: pointer;
    transform: translateY(0);
  }

  .eod-multi-option span {
    flex: 1;
    color: var(--nx-heading);
    line-height: 1.35;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .eod-multi-option-sticky {
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--nx-card);
  }

  .eod-multi-list {
    max-height: 270px;
    overflow: auto;
    background: var(--nx-card);
  }

  .eod-multi-list .eod-multi-option + .eod-multi-option {
    border-top: 0;
  }

  .eod-textarea {
    min-height: 110px;
    resize: vertical;
    line-height: 1.5;
  }

  .eod-input:focus,
  .eod-select:focus,
  .eod-textarea:focus {
    border-color: rgb(var(--nx-primary-rgb) / 0.45);
    box-shadow: 0 0 0 3px rgba(105, 187, 232, 0.18);
  }

  .eod-date-field,
  .eod-date-wrap {
    width: 100%;
  }

  .eod-date-wrap {
    position: relative;
  }

  .eod-date-field-open {
    z-index: 120;
  }

  .eod-date-trigger {
    width: 100%;
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    border-radius: 7px;
    background: var(--nx-card);
    color: var(--nx-heading);
    padding: 10px 12px;
    padding-right: 44px;
    min-height: 42px;
    font-size: 0.95rem;
    text-align: left;
    cursor: pointer;
    transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease;
    position: relative;
  }

  .eod-date-trigger:hover,
  .eod-date-trigger:focus {
    border-color: rgb(var(--nx-primary-rgb) / 0.45);
    box-shadow: 0 0 0 3px rgba(105, 187, 232, 0.18);
  }

  .eod-date-icon {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--nx-body);
    pointer-events: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .eod-date-placeholder {
    color: var(--nx-muted);
  }

  .eod-calendar-overlay {
    position: fixed;
    inset: 0;
    border: 0;
    background: transparent;
    cursor: default;
    z-index: 9990;
  }

  .eod-calendar-popover {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    width: 308px;
    max-width: min(308px, calc(100vw - 32px));
    z-index: 9991;
    font-family: inherit;
    overflow: hidden;
    border-radius: 14px;
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    background: var(--nx-card);
    box-shadow: 0 16px 34px rgba(15, 23, 42, 0.16);
  }

  .eod-calendar-popover *,
  .eod-calendar-popover button {
    box-sizing: border-box;
    user-select: none;
    outline: none;
  }

  .eod-calendar-header {
    position: relative;
    display: flex;
    justify-content: space-between;
    background: var(--nx-primary);
    border-radius: 14px 14px 0 0;
    padding: 8px 10px;
    margin-bottom: 0;
  }

  .eod-calendar-header-highlight {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 63.3333px;
    height: calc(100% - 12px);
    background: rgba(255, 255, 255, 0.22);
    transition: left .2s ease;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  .eod-calendar-header-highlight.eod-view-0 {
    left: 59px;
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
  }

  .eod-calendar-header-highlight.eod-view-1 {
    left: 122.3333px;
  }

  .eod-calendar-header-highlight.eod-view-2 {
    left: 185.6666px;
    border-top-right-radius: 16px;
    border-bottom-right-radius: 16px;
  }

  .eod-calendar-header-outline {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 190px;
    height: calc(100% - 12px);
    transform: translate(-50%, -50%);
    border: 1px solid rgba(255, 255, 255, 0.28);
    border-radius: 16px;
  }

  .eod-calendar-nav,
  .eod-calendar-segment {
    position: relative;
    height: 44px;
    padding: 0;
    margin: 0;
    background: none;
    border: 0;
    color: #ffffff;
    cursor: pointer;
    z-index: 1;
  }

  .eod-calendar-nav {
    min-width: 44px;
    font-size: 11px;
    font-weight: 600;
    opacity: 0.96;
    white-space: nowrap;
  }

  .eod-calendar-nav.prev {
    text-align: left;
    padding-left: 17.6px;
    margin-right: auto;
  }

  .eod-calendar-nav.next {
    text-align: right;
    padding-right: 17.6px;
    margin-left: auto;
  }

  .eod-calendar-nav::after {
    content: "";
    position: absolute;
    top: calc(50% - 6.5px);
    width: 11px;
    height: 11px;
    border-top: 2px solid var(--nx-border);
    border-right: 2px solid var(--nx-border);
  }

  .eod-calendar-nav.prev::after {
    left: 0;
    margin-left: 7.04px;
    transform: rotate(-135deg);
  }

  .eod-calendar-nav.next::after {
    right: 0;
    margin-right: 7.04px;
    transform: rotate(45deg);
  }

  .eod-calendar-nav.is-hidden {
    visibility: hidden;
    pointer-events: none;
  }

  .eod-calendar-segment {
    width: 63.3333px;
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.01em;
  }

  .eod-calendar-panel {
    border-radius: 0 0 18px 18px;
    overflow: hidden;
    background: linear-gradient(180deg, var(--nx-card) 0%, var(--nx-card) 100%);
  }

  .eod-calendar-weekdays {
    display: flex;
    flex-wrap: nowrap;
  }

  .eod-calendar-grid {
    display: flex;
    flex-wrap: wrap;
  }

  .eod-calendar-months,
  .eod-calendar-years {
    display: flex;
    flex-wrap: wrap;
  }

  .eod-calendar-cell {
    position: relative;
    font-size: 11px;
    background: var(--nx-card);
    border: 0;
    color: var(--nx-body);
    cursor: pointer;
    transition: background .16s ease, color .16s ease, transform .16s ease, box-shadow .16s ease;
  }

  .eod-calendar-cell:hover {
    background: var(--nx-surface);
    color: var(--nx-primary);
  }

  .eod-calendar-cell.dummy {
    background: linear-gradient(180deg, var(--nx-primary) 0%, var(--nx-primary-dark) 100%);
    color: #ffffff;
    cursor: default;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    height: 36px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }

  .eod-calendar-cell.dummy:hover {
    background: #333333;
  }

  .eod-calendar-cell.chosen {
    background: linear-gradient(180deg, var(--nx-surface) 0%, var(--nx-surface-alt) 100%);
    border: 2px solid var(--nx-primary);
    font-weight: 700;
    color: var(--nx-primary);
    box-shadow: 0 8px 18px rgba(37, 99, 235, 0.18);
  }

  .eod-calendar-cell.other-scope {
    color: var(--nx-muted);
    background: var(--nx-card);
  }

  .eod-calendar-cell .number {
    position: relative;
    z-index: 1;
  }

  .eod-calendar-grid .eod-calendar-cell {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    margin: 0;
  }

  .eod-calendar-months .eod-calendar-cell {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .eod-calendar-years .eod-calendar-cell {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .eod-calendar-month {
    width: 25%;
    height: 72px;
    border-radius: 14px;
  }

  .eod-calendar-year {
    width: 20%;
    height: 58px;
    border-radius: 14px;
  }

  .eod-calendar-grid .eod-calendar-cell,
  .eod-calendar-month,
  .eod-calendar-year {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .eod-calendar-weekdays,
  .eod-calendar-grid,
  .eod-calendar-months,
  .eod-calendar-years {
    padding: 8px 10px 10px;
    gap: 0;
  }

  .eod-actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 10px;
    margin-top: 14px;
  }

  .eod-btn {
    border-radius: 7px;
    padding: 10px 16px;
    font-size: 0.92rem;
    font-weight: 600;
    cursor: pointer;
    transition: background .16s ease, border-color .16s ease, color .16s ease, opacity .16s ease;
  }

  .eod-btn:hover:not(:disabled) {
    opacity: 0.96;
  }

  .eod-btn:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .eod-btn-secondary {
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    background: var(--nx-card);
    color: var(--nx-heading);
  }

  .eod-btn-primary {
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    background: var(--nx-primary);
    color: #ffffff;
  }

  .eod-error {
    margin-top: 12px;
    padding: 12px 14px;
    border-radius: 14px;
    background: rgb(239 68 68 / 0.12);
    border: 1px solid rgb(239 68 68 / 0.35);
    color: #be123c;
    font-size: 0.92rem;
  }

  .eod-section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    background: var(--nx-surface);
    color: var(--nx-heading);
    padding: 14px 18px;
    border-bottom: 1px solid var(--nx-border);
  }

  .eod-section-header h4 {
    margin: 0;
    font-size: 0.98rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .eod-section-header span {
    font-size: 0.84rem;
    color: var(--nx-body);
  }

  .eod-section-body {
    padding: 16px 18px 18px;
  }

  .eod-option-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 16px;
    margin-bottom: 16px;
    color: var(--nx-heading);
  }

  .eod-check,
  .eod-radio {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    color: var(--nx-heading);
  }

  .eod-radio-group {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .eod-summary-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 16px;
  }

  .eod-summary-card {
    border-radius: 10px;
    border: 1px solid var(--nx-border);
    background: var(--nx-card);
    padding: 15px 16px;
  }

  .eod-summary-card span {
    display: block;
    color: var(--nx-body);
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .eod-summary-card strong {
    display: block;
    margin-top: 8px;
    font-size: 1.06rem;
    color: var(--nx-heading);
  }

  .eod-toolbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
  }

  .eod-toolbar-left,
  .eod-toolbar-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .eod-toolbar-badge {
    padding: 7px 12px;
    border-radius: 7px;
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    background: var(--nx-surface);
    color: var(--nx-heading);
    font-size: 0.82rem;
    font-weight: 700;
  }

  .eod-pill-wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .eod-pill {
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    background: var(--nx-card);
    color: var(--nx-heading);
    border-radius: 7px;
    padding: 6px 10px;
    font-size: 0.78rem;
    font-weight: 700;
    cursor: pointer;
  }

  .eod-pill.active {
    background: var(--nx-primary);
    border-color: rgb(var(--nx-primary-rgb) / 0.45);
    color: #fff;
  }

  .eod-table-wrap {
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    background: var(--nx-card);
  }

  .eod-table-scroll {
    overflow-x: auto;
  }

  .eod-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    min-width: 980px;
  }

  .eod-table thead th {
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--nx-surface);
    border-bottom: 1px solid var(--nx-border);
    color: var(--nx-heading);
    font-size: 0.82rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    padding: 13px 12px;
    white-space: nowrap;
  }

  .eod-table thead th button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
    padding: 0;
  }

  .eod-table tbody td {
    border-bottom: 1px solid var(--nx-border);
    padding: 12px;
    font-size: 0.92rem;
    color: var(--nx-heading);
    vertical-align: middle;
    white-space: nowrap;
  }

  .eod-table tbody tr:last-child td {
    border-bottom: 0;
  }

  .eod-table tbody tr.striped {
    background: var(--nx-card);
  }

  .eod-table tbody tr.hoverable:hover {
    background: var(--nx-surface);
  }

  .eod-table tbody tr.selected {
    background: var(--nx-surface);
  }

  .eod-table .right {
    text-align: right;
  }

  .eod-table .center {
    text-align: center;
  }

  .eod-selection-col {
    width: 52px;
  }

  .eod-empty {
    padding: 40px 20px;
    text-align: center;
    color: var(--nx-body);
    font-size: 0.94rem;
  }

  .eod-pagination {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-top: 14px;
    flex-wrap: wrap;
  }

  .eod-pagination-info {
    color: var(--nx-body);
    font-size: 0.86rem;
  }

  .eod-pagination-controls {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .eod-mini-btn {
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    background: var(--nx-card);
    color: var(--nx-heading);
    border-radius: 7px;
    padding: 8px 12px;
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
  }

  .eod-loading {
    position: absolute;
    inset: 0;
    background: color-mix(in srgb, var(--nx-card) 72%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    z-index: 2;
    color: var(--nx-primary);
    font-size: 0.95rem;
    font-weight: 700;
    backdrop-filter: blur(4px);
  }

  .eod-spinner {
    width: 18px;
    height: 18px;
    border-radius: 999px;
    border: 2px solid rgba(105, 187, 232, 0.24);
    border-top-color: var(--nx-primary);
    animation: eod-spin 0.8s linear infinite;
  }

  .eod-invest-summary-actions {
    margin-top: 12px;
    display: flex;
    justify-content: flex-end;
  }

  .eod-invest-modal {
    width: 100%;
    max-width: 560px;
    overflow-y: auto;
    border-radius: 14px;
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    background: var(--nx-card);
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
  }

  .eod-invest-modal-header {
    border-bottom: 1px solid var(--nx-border);
    background: var(--nx-surface);
    padding: 16px 20px;
  }

  .eod-invest-modal-header h4 {
    margin: 0;
    color: var(--nx-heading);
    font-size: 16px;
    font-weight: 700;
  }

  .eod-invest-modal-header p {
    margin: 4px 0 0;
    color: var(--nx-body);
    font-size: 12px;
  }

  .eod-invest-modal-body {
    padding: 20px;
  }

  .eod-invest-field {
    margin-bottom: 16px;
  }

  .eod-invest-field label {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 600;
    color: var(--nx-heading);
  }

  .eod-invest-hint {
    margin: 6px 0 0;
    font-size: 12px;
    color: var(--nx-body);
  }

  .eod-invest-modal-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    padding-top: 4px;
  }

  @keyframes eod-spin {
    to { transform: rotate(360deg); }
  }

  .eod-formula-wrap {
    position: relative;
  }

  .eod-ac-dropdown {
    position: absolute;
    background: var(--nx-card);
    border: 1px solid rgb(var(--nx-primary-rgb) / 0.45);
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.15);
    z-index: 200;
    max-height: 210px;
    overflow-y: auto;
  }

  .eod-ac-item {
    padding: 10px 14px;
    font-size: 0.9rem;
    cursor: pointer;
    color: var(--nx-heading);
    border-bottom: 1px solid var(--nx-border);
    white-space: nowrap;
    transition: background .12s ease, color .12s ease;
  }

  .eod-ac-item:last-child {
    border-bottom: 0;
  }

  .eod-ac-item:hover,
  .eod-ac-item.active {
    background: var(--nx-surface);
    color: var(--nx-primary);
  }

  .eod-formula-error {
    margin-top: 6px;
    font-size: 0.82rem;
    color: #be123c;
    font-weight: 600;
  }

  @media (max-width: 1280px) {
    .eod-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); }
    .eod-field { grid-column: span 4; }
    .eod-field.eod-wide { grid-column: span 12; }
    .eod-field.eod-half { grid-column: span 4; }
    .eod-field.eod-small { grid-column: span 4; }
  }

  @media (max-width: 900px) {
    .eod-page { padding: 16px; }
    .eod-topbar { flex-direction: column; align-items: flex-start; }
    .eod-field,
    .eod-field.eod-half,
    .eod-field.eod-small,
    .eod-field.eod-wide { grid-column: span 12; }
    .eod-summary-grid { grid-template-columns: 1fr; }
    .eod-actions { justify-content: stretch; flex-wrap: wrap; }
    .eod-btn { width: 100%; justify-content: center; }
  }
`,".eod-page");function Xe({title:t,subtitle:l,rows:o,columns:d,options:r,setOptions:i,selectedRows:m,setSelectedRows:x,visibleColumns:v,setVisibleColumns:y,pageSize:u,setPageSize:N,pageIndex:C,setPageIndex:M,sortState:j,setSortState:S,searchText:E,setSearchText:O}){const g=s.useDeferredValue(E),w=s.useMemo(()=>{const a=g.trim().toLowerCase();return a?o.filter(p=>Object.values(p).some(P=>I(P).toLowerCase().includes(a))):o},[g,o]),c=s.useMemo(()=>{if(!j||!r.columnSortable)return w;const a=[...w];return a.sort((p,P)=>{const z=yt(p[j.key],P[j.key]);return j.direction==="asc"?z:-z}),a},[w,r.columnSortable,j]),f=r.showPaginator?Math.max(1,Math.ceil(c.length/u)):1,b=Math.min(C,f-1),A=r.showPaginator?b*u:0,B=r.showPaginator?c.slice(A,A+u):c,q=B.length>0&&B.every(a=>m.includes(_e(a)));s.useEffect(()=>{C!==b&&M(b)},[C,b,M]),s.useEffect(()=>{M(0)},[g,u,M]);const oe=d.filter(a=>v.includes(a.key)),ne=a=>{r.rowSelectable&&x(p=>{const P=p.includes(a);return r.multiSelectable?P?p.filter(z=>z!==a):[...p,a]:P?[]:[a]})},ue=()=>{if(!r.rowSelectable)return;const a=B.map(p=>_e(p));x(p=>{if(q)return p.filter(z=>!a.includes(z));const P=new Set(r.multiSelectable?p:[]);return a.forEach(z=>P.add(z)),Array.from(P)})},me=a=>{r.columnSortable&&S(p=>!p||p.key!==a?{key:a,direction:"asc"}:p.direction==="asc"?{key:a,direction:"desc"}:null)},ge=a=>{y(p=>p.includes(a)?p.length===1?p:p.filter(P=>P!==a):[...p,a])};return e.jsxs("section",{className:"eod-card",children:[e.jsxs("div",{className:"eod-section-header",children:[e.jsx("h4",{children:t}),e.jsx("span",{children:l})]}),e.jsxs("div",{className:"eod-section-body",children:[e.jsxs("div",{className:"eod-option-row",children:[e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.rowSelectable,onChange:a=>i(p=>({...p,rowSelectable:a.target.checked}))})," Row Selectable"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.hideRowSelectionCheckbox,onChange:a=>i(p=>({...p,hideRowSelectionCheckbox:a.target.checked}))})," Hide checkbox"]}),e.jsxs("span",{className:"eod-radio-group",children:[e.jsxs("label",{className:"eod-radio",children:[e.jsx("input",{type:"radio",checked:!r.multiSelectable,onChange:()=>i(a=>({...a,multiSelectable:!1}))})," Single Selectable"]}),e.jsxs("label",{className:"eod-radio",children:[e.jsx("input",{type:"radio",checked:r.multiSelectable,onChange:()=>i(a=>({...a,multiSelectable:!0}))})," Multiple Selectable"]})]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.showToolbar,onChange:a=>i(p=>({...p,showToolbar:a.target.checked}))})," Show Toolbar"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.columnHideable,onChange:a=>i(p=>({...p,columnHideable:a.target.checked}))})," Column Hiding"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.columnSortable,onChange:a=>i(p=>({...p,columnSortable:a.target.checked}))})," Column Sorting"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.columnPinnable,onChange:a=>i(p=>({...p,columnPinnable:a.target.checked}))})," Column Pinning"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.rowHover,onChange:a=>i(p=>({...p,rowHover:a.target.checked}))})," Hover"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.rowStriped,onChange:a=>i(p=>({...p,rowStriped:a.target.checked}))})," Striped"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.showPaginator,onChange:a=>i(p=>({...p,showPaginator:a.target.checked}))})," Show Paginator"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.loadingStatus,onChange:a=>i(p=>({...p,loadingStatus:a.target.checked}))})," Loading Status"]}),e.jsxs("label",{className:"eod-check",children:[e.jsx("input",{type:"checkbox",checked:r.columnResizable,onChange:a=>i(p=>({...p,columnResizable:a.target.checked}))})," Column Resizable"]})]}),r.showToolbar?e.jsxs("div",{className:"eod-toolbar",children:[e.jsxs("div",{className:"eod-toolbar-left",children:[e.jsxs("span",{className:"eod-toolbar-badge",children:[o.length," rows"]}),e.jsx("input",{className:"eod-input",style:{width:"240px"},value:E,onChange:a=>O(a.target.value),placeholder:"Search symbol, sector, universe..."})]}),e.jsx("div",{className:"eod-toolbar-right",children:r.columnHideable?e.jsx("div",{className:"eod-pill-wrap",children:d.map(a=>e.jsx("button",{type:"button",className:`eod-pill ${v.includes(a.key)?"active":""}`,onClick:()=>ge(a.key),children:a.label},a.key))}):null})]}):null,e.jsxs("div",{className:"eod-table-wrap",children:[r.loadingStatus?e.jsxs("div",{className:"eod-loading",children:[e.jsx("span",{className:"eod-spinner"}),"Loading rows..."]}):null,w.length===0?e.jsx("div",{className:"eod-empty",children:"No rows available for the current filters."}):e.jsx("div",{className:"eod-table-scroll",children:e.jsxs("table",{className:"eod-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[r.rowSelectable&&!r.hideRowSelectionCheckbox?e.jsx("th",{className:"eod-selection-col center",children:e.jsx("input",{type:"checkbox",checked:q,onChange:ue})}):null,oe.map(a=>e.jsx("th",{className:a.align==="right"?"right":a.align==="center"?"center":"",children:e.jsxs("button",{type:"button",onClick:()=>me(a.key),children:[a.label,(j==null?void 0:j.key)===a.key?j.direction==="asc"?"↑":"↓":r.columnSortable?"↕":""]})},a.key))]})}),e.jsx("tbody",{children:B.map((a,p)=>{const P=_e(a),z=m.includes(P);return e.jsxs("tr",{className:[r.rowStriped&&p%2===1?"striped":"",r.rowHover?"hoverable":"",z?"selected":""].join(" "),onClick:()=>{r.rowSelectable&&r.hideRowSelectionCheckbox&&ne(P)},children:[r.rowSelectable&&!r.hideRowSelectionCheckbox?e.jsx("td",{className:"center",children:e.jsx("input",{type:"checkbox",checked:z,onChange:()=>ne(P)})}):null,oe.map(W=>e.jsx("td",{className:W.align==="right"?"right":W.align==="center"?"center":"",children:W.formatter?W.formatter(a[W.key],a):I(a[W.key]??"—")},W.key))]},P)})})]})})]}),r.showPaginator&&w.length>0?e.jsxs("div",{className:"eod-pagination",children:[e.jsxs("div",{className:"eod-pagination-info",children:["Showing ",Math.min(A+1,w.length)," to ",Math.min(A+u,w.length)," of ",w.length," rows"]}),e.jsxs("div",{className:"eod-pagination-controls",children:[e.jsx("select",{className:"eod-select",style:{width:"92px",minWidth:"92px"},value:u,onChange:a=>N(Number(a.target.value)),children:xt.map(a=>e.jsxs("option",{value:a,children:[a,"/page"]},a))}),e.jsx("button",{type:"button",className:"eod-mini-btn",disabled:b===0,onClick:()=>M(a=>Math.max(0,a-1)),children:"Prev"}),e.jsxs("span",{className:"eod-pagination-info",children:["Page ",b+1," / ",f]}),e.jsx("button",{type:"button",className:"eod-mini-btn",disabled:b>=f-1,onClick:()=>M(a=>Math.min(f-1,a+1)),children:"Next"})]})]}):null]})]})}function Tt(t,l,o){const d=l.getBoundingClientRect(),r=t.getBoundingClientRect(),i=getComputedStyle(t),m=document.createElement("div");Object.assign(m.style,{position:"fixed",top:`${r.top}px`,left:`${r.left}px`,width:`${r.width}px`,height:`${r.height}px`,overflow:"auto",whiteSpace:"pre-wrap",wordBreak:"break-word",visibility:"hidden",pointerEvents:"none",fontFamily:i.fontFamily,fontSize:i.fontSize,fontWeight:i.fontWeight,lineHeight:i.lineHeight,letterSpacing:i.letterSpacing,paddingTop:i.paddingTop,paddingRight:i.paddingRight,paddingBottom:i.paddingBottom,paddingLeft:i.paddingLeft,borderTopWidth:i.borderTopWidth,borderRightWidth:i.borderRightWidth,borderBottomWidth:i.borderBottomWidth,borderLeftWidth:i.borderLeftWidth,boxSizing:i.boxSizing}),document.body.appendChild(m),m.textContent=t.value.slice(0,o);const x=document.createElement("span");x.textContent="​",m.appendChild(x),m.scrollTop=t.scrollTop;const v=x.getBoundingClientRect();return document.body.removeChild(m),{top:v.bottom-d.top,left:v.left-d.left}}function Ft({value:t,onChange:l}){const o=s.useRef(null),d=s.useRef(null),[r,i]=s.useState([]),[m,x]=s.useState(0),[v,y]=s.useState({start:0,end:0}),[u,N]=s.useState(""),[C,M]=s.useState(null),j=s.useRef(null);s.useEffect(()=>{j.current!==null&&o.current&&(o.current.setSelectionRange(j.current,j.current),j.current=null)});function S(g,w){const c="+-*/()";let f=w;for(;f>0&&!c.includes(g[f-1]);)f--;for(;f<w&&g[f]===" ";)f++;return{token:g.slice(f,w),start:f,end:w}}function E(g,w){const{token:c,start:f,end:b}=S(g,w),A=c.trim().toLowerCase(),B=A?ft.filter(q=>q.toLowerCase().includes(A)):[];i(B),x(0),y({start:f,end:b}),B.length>0&&o.current&&d.current?M(Tt(o.current,d.current,w)):M(null)}function O(g){var b;const w=t.slice(0,v.start),c=t.slice(v.end),f=w+g+c;l(f),N(Ue(f)),i([]),M(null),j.current=v.start+g.length,(b=o.current)==null||b.focus()}return e.jsxs("div",{className:"eod-formula-wrap",ref:d,children:[e.jsx("textarea",{ref:o,className:"eod-textarea",value:t,onChange:g=>{l(g.target.value),N(Ue(g.target.value)),E(g.target.value,g.target.selectionStart??g.target.value.length)},onKeyDown:g=>{r.length!==0&&(g.key==="ArrowDown"?(g.preventDefault(),x(w=>Math.min(w+1,r.length-1))):g.key==="ArrowUp"?(g.preventDefault(),x(w=>Math.max(w-1,0))):g.key==="Enter"||g.key==="Tab"?(g.preventDefault(),O(r[m])):g.key==="Escape"&&(i([]),M(null)))},onFocus:g=>E(g.target.value,g.target.selectionStart??0),onClick:g=>E(g.currentTarget.value,g.currentTarget.selectionStart??0),onBlur:()=>setTimeout(()=>{i([]),M(null)},150)}),r.length>0&&C&&e.jsx("div",{className:"eod-ac-dropdown",style:{top:`${C.top}px`,left:`${C.left}px`,width:"260px"},children:r.map((g,w)=>e.jsx("div",{className:`eod-ac-item${w===m?" active":""}`,onMouseDown:c=>{c.preventDefault(),O(g)},children:g},g))}),u&&e.jsx("div",{className:"eod-formula-error",children:u})]})}function Vt(){var Oe;const[t,l]=s.useState(Be),[o,d]=s.useState([]),[r,i]=s.useState([]),[m,x]=s.useState(!0),[v,y]=s.useState(!1),[u,N]=s.useState(""),[C,M]=s.useState([]),[j,S]=s.useState([]),[E,O]=s.useState({total_capital:0,used_capital:0,remaining_capital:0}),[g,w]=s.useState(He),[c,f]=s.useState(He),[b,A]=s.useState(null),[B,q]=s.useState(null),[oe,ne]=s.useState(15),[ue,me]=s.useState(15),[ge,a]=s.useState(0),[p,P]=s.useState(0),[z,W]=s.useState(""),[Ze,Pe]=s.useState(""),[et,xe]=s.useState([]),[tt,he]=s.useState([]),[rt,Ee]=s.useState(je.map(n=>n.key)),[at,Re]=s.useState(Ne.map(n=>n.key)),[fe,be]=s.useState(!1),[K,Te]=s.useState([{value:"__new__",label:"Add New Portfolio"}]),[V,ye]=s.useState("__new__"),[ve,le]=s.useState(""),[we,Se]=s.useState(""),[Fe,Ie]=s.useState(!1),[ie,Ae]=s.useState([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0}]),[J,se]=s.useState("paper_trade"),[ze,Le]=s.useState(!1),[ke,$e]=s.useState(!1);s.useEffect(()=>{let n=!0;return(async()=>{try{x(!0);const[L,F]=await Promise.all([fetch(`${Z}/indexes`),fetch(`${Z}/sectors`)]);if(!L.ok||!F.ok)throw new Error("Scanner metadata fetch failed.");const[h,D]=await Promise.all([L.json(),F.json()]);if(!n)return;d(Array.isArray(h==null?void 0:h.items)?h.items:Array.isArray(h)?h:[]),i(Array.isArray(D==null?void 0:D.items)?D.items:Array.isArray(D)?D:[])}catch(L){if(!n)return;N(L instanceof Error?L.message:"Unable to load scanner filters.")}finally{n&&x(!1)}})(),()=>{n=!1}},[]),s.useEffect(()=>{Ee(qe(je,C).map(n=>n.key))},[C]),s.useEffect(()=>{Re(qe(Ne,j).map(n=>n.key))},[j]),s.useEffect(()=>{let n=!0;if(!fe)return()=>{n=!1};const $=async()=>{try{Ie(!0);const F=await fetch(`${Z}/get_portfolio`),h=await F.json().catch(()=>[]);if(!F.ok)throw new Error("Failed to load portfolios.");if(!n)return;const k=(Array.isArray(h)?h:Array.isArray(h==null?void 0:h.items)?h.items:[]).map(T=>{const Q=String((T==null?void 0:T._id)||"").trim(),U=String((T==null?void 0:T.name)||"").trim();return Q&&U?{value:Q,label:U}:null}).filter(T=>!!T),X=Array.from(new Map(k.map(T=>[T.value,T])).values());Te([{value:"__new__",label:"Add New Portfolio"},...X])}catch{if(!n)return;Te([{value:"__new__",label:"Add New Portfolio"}])}finally{n&&Ie(!1)}},L=async()=>{try{Le(!0);const F=await fetch(`${gt}/broker-configurations?broker_type=live`),h=await F.json().catch(()=>({}));if(!F.ok)throw new Error("Failed to load brokers.");if(!n)return;const D=(Array.isArray(h==null?void 0:h.records)?h.records:[]).filter(k=>String((k==null?void 0:k.user_id)||"")===ht).map(k=>{const X=String((k==null?void 0:k.name)||(k==null?void 0:k.broker_name)||"Broker").trim(),T=!!(k!=null&&k.is_logged_in)&&!(k!=null&&k.session_expired);return{value:String((k==null?void 0:k._id)||""),label:`${X} (${T?"Logged In":"Not Logged In"})`,brokerType:"live",isLoggedIn:T}}).filter(k=>k.value);Ae([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0},...D])}catch{if(!n)return;Ae([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0}])}finally{n&&Le(!1)}};return $(),L(),()=>{n=!1}},[fe]),s.useEffect(()=>{if(V!=="__new__"){const n=K.find($=>$.value===V);le((n==null?void 0:n.label)||"")}},[K,V]),s.useEffect(()=>{ie.some(n=>n.value===J)||se("paper_trade")},[ie,J]);const H=(n,$)=>{l(L=>({...L,[n]:$}))},ot=async()=>{try{y(!0),N("");const n=Math.max(0,R(t.capital,1e6)),$=Math.max(1,R(t.topN,12)),L={index_name:t.indices,sectors:t.sectors,min_price:R(t.minPrice,0)<=0?null:R(t.minPrice),max_price:R(t.maxPrice,0)<=0?null:R(t.maxPrice),top_n:$,total_capital:n,score_date:t.scoreDate||G(),formula:t.formula||Ce,score_model:t.scoreModel||"current"},F=await fetch(`${Z}/eod_scoring`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(L)}),h=await F.json();if(!F.ok||(h==null?void 0:h.status)==="error")throw new Error(I((h==null?void 0:h.message)||"Unable to fetch score results."));const D=wt(h==null?void 0:h.stocks_scored),k=St(D,n,$);M(D),S(k.portfolio),O(k.summary),xe([]),he([]),a(0),P(0)}catch(n){N(n instanceof Error?n.message:"Unable to fetch score results.")}finally{y(!1)}},Ve=async()=>{const n=K.find(D=>D.value===V),$=V==="__new__"?ve.trim():String((n==null?void 0:n.label)||"").trim(),L=V==="__new__"?"":String((n==null?void 0:n.value)||"").trim(),F=we.trim(),h=ie.find(D=>D.value===J);if(!(!$||!F||!h))try{$e(!0);const D=t.scoreDate||G(),k=Math.max(0,R(t.capital,1e6)),X=Math.max(1,R(t.topN,12)),T={portfolio_settings:{strategy_name:F,portfolio_name:$,portfolio_id:L,starting_capital:k,entry_rank:X,score_date:D,indexes:t.indices,sectors:t.sectors,formula:t.formula||Ce,score_model:t.scoreModel||"current",broker:h.brokerType==="live"?h.value:"",broker_id:h.brokerType==="live"?h.value:"",broker_type:h.brokerType,broker_name:h.label},invest_stock_data:j},Q=await fetch(`${Z}/save_portfolio`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(T)}),U=await Q.json();if(!Q.ok||(U==null?void 0:U.status)==="error")throw new Error(I((U==null?void 0:U.message)||"Failed to save portfolio."));be(!1),ye("__new__"),le(""),Se(""),se("paper_trade")}catch(D){N(D instanceof Error?D.message:"Failed to save portfolio.")}finally{$e(!1)}},Ye=()=>{ke||(be(!1),ye("__new__"),le(""),Se(""),se("paper_trade"))},nt={width:"100%",maxWidth:"560px",overflowY:"auto",borderRadius:"14px",border:"1px solid rgb(var(--nx-primary-rgb) / 0.45)",background:"var(--nx-card)",boxShadow:"0 12px 30px rgba(15, 23, 42, 0.12)"},lt={borderBottom:"1px solid var(--nx-border)",background:"var(--nx-surface)",padding:"16px 20px"},it={padding:"20px"},de={marginBottom:"16px"},ce={display:"block",marginBottom:"6px",fontSize:"13px",fontWeight:600,color:"var(--nx-heading)"},pe={width:"100%",border:"1px solid rgb(var(--nx-primary-rgb) / 0.45)",borderRadius:"7px",background:"var(--nx-card)",color:"var(--nx-heading)",padding:"10px 12px",fontSize:"14px",outline:"none",boxSizing:"border-box"},We={margin:"6px 0 0",fontSize:"12px",color:"var(--nx-body)"},st={display:"flex",gap:"10px",justifyContent:"flex-end",paddingTop:"4px"},dt=()=>{l(Be),N(""),M([]),S([]),O({total_capital:0,used_capital:0,remaining_capital:0}),W(""),Pe(""),xe([]),he([])};return e.jsxs(e.Fragment,{children:[e.jsx(ct,{title:"FinEdge Scanner | EOD Score",description:"End of day scanner and score allocator"}),e.jsx("style",{children:Rt}),e.jsxs("div",{className:"eod-page",children:[e.jsx(pt,{pageTitle:"EOD Score"}),e.jsxs("div",{className:"eod-shell",children:[e.jsxs("section",{className:"eod-card eod-form-card",children:[e.jsxs("div",{className:"eod-topbar",children:[e.jsxs("div",{className:"eod-title-wrap",children:[e.jsx("h3",{children:"finEdge Scanner"}),e.jsx("p",{children:"Score shortlisted stocks, review capital allocation, and invest from the same workspace."})]}),e.jsx("div",{className:"eod-chip",children:e.jsx("span",{children:m?"Loading filters...":`${o.length} indices · ${r.length} sectors`})})]}),e.jsxs("div",{className:"eod-grid",children:[e.jsx(Je,{label:"Index",required:!0,options:o,values:t.indices,placeholder:"Select Index",onChange:n=>H("indices",n)}),e.jsx(Je,{label:"Sector",options:r,values:t.sectors,placeholder:"Select Sector",onChange:n=>H("sectors",n)}),e.jsxs("div",{className:"eod-field eod-small",children:[e.jsx("label",{className:"eod-required",children:"Min value"}),e.jsx("input",{className:"eod-input",type:"number",value:t.minPrice,onChange:n=>H("minPrice",n.target.value)})]}),e.jsxs("div",{className:"eod-field eod-small",children:[e.jsx("label",{className:"eod-required",children:"Max value"}),e.jsx("input",{className:"eod-input",type:"number",value:t.maxPrice,onChange:n=>H("maxPrice",n.target.value)})]}),e.jsx(Et,{label:"Score date",required:!0,value:t.scoreDate,onChange:n=>H("scoreDate",n)}),e.jsxs("div",{className:"eod-field eod-half",children:[e.jsx("label",{children:"EOD Score Model"}),e.jsxs("select",{className:"eod-input",value:t.scoreModel,onChange:n=>H("scoreModel",n.target.value),children:[e.jsx("option",{value:"current",children:"Current EOD Score"}),e.jsx("option",{value:"old",children:"Old EOD Score"})]})]}),e.jsxs("div",{className:"eod-field eod-wide",children:[e.jsx("label",{children:"Scoring Console"}),e.jsx(Ft,{value:t.formula,onChange:n=>H("formula",n)})]}),e.jsxs("div",{className:"eod-field eod-half",children:[e.jsx("label",{children:"Capital"}),e.jsx("input",{className:"eod-input",type:"number",value:t.capital,onChange:n=>H("capital",n.target.value)})]}),e.jsxs("div",{className:"eod-field eod-half",children:[e.jsx("label",{children:"No of Stocks"}),e.jsx("input",{className:"eod-input",type:"number",min:"1",value:t.topN,onChange:n=>H("topN",n.target.value)})]})]}),e.jsxs("div",{className:"eod-actions",children:[e.jsx("button",{type:"button",className:"eod-btn eod-btn-secondary",onClick:dt,children:"Cancel"}),e.jsx("button",{type:"button",className:"eod-btn eod-btn-primary",onClick:ot,disabled:v||m,children:v?"Scoring...":"Score"})]}),u?e.jsx("div",{className:"eod-error",children:u}):null]}),j.length>0?e.jsxs(e.Fragment,{children:[e.jsxs("section",{className:"eod-card",children:[e.jsxs("div",{className:"eod-section-header",children:[e.jsx("h4",{children:"CAPITAL SUMMARY"}),e.jsx("span",{children:"Equal allocation overview"})]}),e.jsxs("div",{className:"eod-section-body",children:[e.jsxs("div",{className:"eod-summary-grid",children:[e.jsxs("div",{className:"eod-summary-card",children:[e.jsx("span",{children:"Capital"}),e.jsx("strong",{children:re(E.total_capital)})]}),e.jsxs("div",{className:"eod-summary-card",children:[e.jsx("span",{children:"Used"}),e.jsx("strong",{children:re(E.used_capital)})]}),e.jsxs("div",{className:"eod-summary-card",children:[e.jsx("span",{children:"Remaining"}),e.jsx("strong",{children:re(E.remaining_capital)})]})]}),e.jsx("div",{className:"eod-invest-summary-actions",children:e.jsx("button",{type:"button",className:"eod-btn eod-btn-primary",onClick:()=>be(!0),children:"Invest Now"})})]})]}),e.jsx(Xe,{title:"EOD INVESTMENT RESULT",subtitle:"Portfolio-ready picks",rows:j,columns:Ne,options:c,setOptions:f,selectedRows:tt,setSelectedRows:he,visibleColumns:at,setVisibleColumns:Re,pageSize:ue,setPageSize:me,pageIndex:p,setPageIndex:P,sortState:B,setSortState:q,searchText:Ze,setSearchText:Pe})]}):null,C.length>0?e.jsx(Xe,{title:"EOD SCORE RESULT",subtitle:"Raw score engine output",rows:C,columns:je,options:g,setOptions:w,selectedRows:et,setSelectedRows:xe,visibleColumns:rt,setVisibleColumns:Ee,pageSize:oe,setPageSize:ne,pageIndex:ge,setPageIndex:a,sortState:b,setSortState:A,searchText:z,setSearchText:W}):null]})]}),e.jsx(ut,{isOpen:fe,onClose:Ye,className:"max-w-[560px] m-4",children:e.jsxs("div",{style:nt,children:[e.jsxs("div",{style:lt,children:[e.jsx("h4",{style:{margin:0,color:"var(--nx-heading)",fontSize:"16px",fontWeight:700},children:"Invest Strategy"}),e.jsxs("p",{style:{margin:"4px 0 0",color:"var(--nx-body)",fontSize:"12px"},children:["Portfolio will be created at prices for ",e.jsx("strong",{style:{color:"var(--nx-heading)"},children:t.scoreDate||G()})]})]}),e.jsxs("div",{style:it,children:[e.jsxs("div",{style:de,children:[e.jsx("label",{style:ce,children:"Portfolio"}),e.jsx("select",{style:pe,value:V,onChange:n=>ye(n.target.value),disabled:Fe,children:K.map(n=>e.jsx("option",{value:n.value,children:n.label},n.value))}),Fe?e.jsx("p",{style:We,children:"Loading portfolios..."}):null]}),V==="__new__"?e.jsxs("div",{style:de,children:[e.jsx("label",{style:ce,children:"Portfolio Name"}),e.jsx("input",{type:"text",style:pe,placeholder:"Enter portfolio name",value:ve,onChange:n=>le(n.target.value),autoFocus:!0})]}):null,e.jsxs("div",{style:de,children:[e.jsx("label",{style:ce,children:"Strategy Name"}),e.jsx("input",{type:"text",style:pe,placeholder:"Enter strategy name",value:we,onChange:n=>Se(n.target.value),onKeyDown:n=>{n.key==="Enter"&&Ve()},autoFocus:V!=="__new__"})]}),e.jsxs("div",{style:de,children:[e.jsx("label",{style:ce,children:"Broker"}),e.jsx("select",{style:pe,value:J,onChange:n=>se(n.target.value),disabled:ze,children:ie.map(n=>e.jsx("option",{value:n.value,children:n.label},n.value))}),ze?e.jsx("p",{style:We,children:"Loading broker list..."}):null]}),e.jsxs("div",{style:st,children:[e.jsx("button",{type:"button",className:"eod-btn eod-btn-secondary",onClick:Ye,children:"Cancel"}),e.jsx("button",{type:"button",className:"eod-btn eod-btn-primary",onClick:Ve,disabled:ke||!(V==="__new__"?ve.trim():String(((Oe=K.find(n=>n.value===V))==null?void 0:Oe.label)||"").trim())||!we.trim()||!J,children:ke?"Saving...":"Invest Now"})]})]})]})})]})}export{Vt as default};
