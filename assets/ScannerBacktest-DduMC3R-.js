import{m as Sa,r as p,j as e,D as Na,C as Ke,O as Ka,t as Ja,f as Qa,J as Qt,K as Xa,P as Za,n as ce,Q as er,q as tr,A as ar,R as Xt,M as rr,T as sr}from"./index-BmCfBPim.js";import{P as nr}from"./PageBreadCrumb-BmhnCKW0.js";import{S as or}from"./StatusToast-CRXmahrk.js";import{M as Zt}from"./index-DeBJnxHU.js";import{D as ea}from"./DateInput-BfLpyiei.js";import{S as ie}from"./Select-DjRXQCpI.js";import{u as ir,c as ta,v as lr,s as cr,M as dr,a as aa,F as pr,C as ur,R as mr,f as ra}from"./scannerDataRange-D9LpwNiH.js";import{E as gr,c as hr,d as xr,e as br,S as sa,C as na,I as fe,b as te,f as de,B as ja,u as ct,s as fr,F as xe,a as Y,T as dt,L as _r,R as yr,r as kr}from"./EodResults-XDzfwrqn.js";import{g as vr,P as wr,T as Sr}from"./portfolioTree-ClaE2mjQ.js";import{P as oa}from"./plus-CUo7J4tF.js";import{C as Nr}from"./check-B5wnR4sc.js";import{S as jr,a as Cr,A as $r,b as Er,c as Rr,B as Dr,T as Pr}from"./BacktestResultsOverview-BE2SY37i.js";import{p as Ir,D as Br}from"./DailyReportTable-DGtdz4Ni.js";import{E as zr}from"./eye-BACBYHBb.js";import{T as Tr}from"./trash-2-D4hCZNBI.js";import{C as Lr,a as Mr}from"./chevrons-right-D2Om2ejd.js";import{p as Ar,a as Fr,b as Or,c as qr,w as Ur,C as Wr,M as Hr,N as Yr,r as ia}from"./backtestCharts-Bi9zXH-6.js";import{p as la,a as ca,b as Ca}from"./priceFilter-DLIvH5Mm.js";import{r as Gr}from"./index-DVWrGXPS.js";import{R as Vr}from"./refresh-cw-ZIox7GpU.js";import{C as da}from"./coins-YVuu_9vO.js";import{S as Kr}from"./sigma-2OWSD4RH.js";import{L as ft}from"./loader-circle-y-RGlYvy.js";import"./calendar-days-DyF6dINm.js";import"./MeasureLibraryModal-Cc-virS1.js";import"./info-Bx8HCp0U.js";import"./scale-CrtIzean.js";import"./triangle-alert-m8RKxwLY.js";import"./shield-check-CXMDYzmR.js";import"./list-checks-BjjWx_pO.js";import"./circle-check-PmGfT9ef.js";import"./file-text-DRRUMC9L.js";import"./arrow-right-Db_plRsm.js";import"./banknote-OqSkYOB4.js";import"./trending-down-Dt1_3eze.js";import"./trending-up-BFN5R11H.js";import"./table-properties-Bc8tC_Qi.js";import"./react-apexcharts.min-BjYxVWC8.js";/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jr=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],_t=Sa("play",Jr);/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qr=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],$a=Sa("rotate-ccw-clock",Qr),Ge="__new__";function Xr({portfolios:t,selected:s,newParentId:n,newName:m,onSelect:h,onCreateUnder:E,onNameChange:f,disabled:w}){const[D,I]=p.useState(new Set),S=p.useMemo(()=>vr(t),[t]),F=s===Ge,U=N=>I(x=>{const L=new Set(x);return L.delete(N)||L.add(N),L}),B=N=>{I(x=>new Set([...x].filter(L=>L!==N))),E(N)},u=N=>e.jsx("div",{className:"py-1 pl-1 pr-2",children:e.jsx("input",{type:"text",autoFocus:!0,value:m,disabled:w,onChange:x=>f(x.target.value),"aria-label":N?`New sub portfolio under ${N}`:"New portfolio name",placeholder:N?`Sub portfolio name under ${N}`:"Enter portfolio name",className:"h-9 w-full rounded-lg border border-primary bg-card px-3 text-sm text-heading outline-none ring-4 ring-primary/15 placeholder:text-muted"})}),T=N=>(S.get(N)??[]).map(x=>{const L=S.has(x.value),G=!D.has(x.value),Z=s===x.value,r=F&&n===x.value;return e.jsxs("li",{children:[e.jsxs("div",{className:`group flex items-center gap-1 rounded-lg pl-0.5 pr-1.5 transition ${Z?"bg-primary/12":"hover:bg-primary/[0.06]"}`,children:[L?e.jsx("button",{type:"button",onClick:()=>U(x.value),"aria-expanded":G,"aria-label":`${G?"Collapse":"Expand"} ${x.label}`,className:"flex size-6 shrink-0 items-center justify-center rounded text-muted hover:text-primary",children:e.jsx(Na,{className:`size-4 transition-transform ${G?"rotate-90":""}`,"aria-hidden":"true"})}):e.jsx("span",{className:"size-6 shrink-0"}),e.jsxs("button",{type:"button",disabled:w,"aria-pressed":Z,onClick:()=>h(x.value),className:`flex min-w-0 flex-1 items-center gap-2 py-2 text-left text-[13.5px] ${Z?"font-semibold text-primary":"font-medium text-heading"}`,children:[e.jsx(wr,{open:L&&G}),e.jsx("span",{className:"truncate",children:x.label}),Z?e.jsx(Nr,{className:"size-4 shrink-0","aria-hidden":"true"}):null]}),e.jsxs("button",{type:"button",disabled:w,onClick:()=>B(x.value),title:`Add sub portfolio under ${x.label}`,className:"inline-flex h-6 shrink-0 items-center gap-1 rounded-md border border-border bg-card px-1.5 text-[11px] font-semibold text-muted transition hover:border-primary hover:text-primary",children:[e.jsx(oa,{className:"size-3","aria-hidden":"true"})," Sub"]})]}),L&&G||r?e.jsxs("ul",{className:Sr,children:[r?e.jsx("li",{children:u(x.label)}):null,G?T(x.value):null]}):null]},x.value)});return e.jsxs("div",{className:"overflow-hidden rounded-lg border border-border bg-card",children:[e.jsx("div",{className:"max-h-[230px] overflow-auto p-1.5 [scrollbar-width:thin]",children:t.length?e.jsx("ul",{children:T("")}):e.jsx("p",{className:"px-2 py-2 text-[12.5px] text-muted",children:"No portfolios yet."})}),e.jsx("div",{className:"border-t border-border bg-surface/60 p-1.5",children:F&&!n?u(""):e.jsxs("button",{type:"button",disabled:w,onClick:()=>B(""),className:"flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-semibold text-primary transition hover:bg-primary/10",children:[e.jsx(oa,{className:"size-4","aria-hidden":"true"})," New portfolio"]})})]})}const Zr=[10,25,50,100],es="text-green-600 dark:text-green-400",ts="text-red-500 dark:text-red-400",as="bg-primary px-3 py-2 align-middle text-[12.5px] font-bold uppercase leading-5 tracking-[0.06em] text-white first:rounded-l-lg last:rounded-r-lg dark:bg-primary/85",oe="border-b border-border/60 px-3 py-2.5 text-center",De="inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-[12.5px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40",We="inline-flex size-7 items-center justify-center text-muted transition hover:text-primary",rs=t=>`₹${Math.round(Number(t)||0).toLocaleString("en-IN")}`,pt=t=>t?new Date(t).toLocaleString("en-IN",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!0}):"--",pa=(t,s)=>{if(!t)return null;const n=Math.ceil((new Date(t).getTime()-s)/6e4);return n<=0?null:`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")} left`},ut=t=>{const s=Number(t);return t==null||!Number.isFinite(s)?null:s};function He({text:t,children:s}){return e.jsxs("span",{className:"group/tip relative inline-flex",children:[s,e.jsx("span",{role:"tooltip",className:"pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-max max-w-[220px] -translate-x-1/2 rounded-md bg-heading px-2.5 py-1.5 text-center text-[11.5px] font-medium leading-snug text-white opacity-0 shadow-lg transition group-hover/tip:opacity-100 group-focus-within/tip:opacity-100",children:t})]})}function ss({rows:t,loading:s,onView:n,onRender:m,onBacktest:h,onDelete:E}){const[f,w]=p.useState({key:"created",dir:"desc"}),[D,I]=p.useState(10),[S,F]=p.useState(0),[U,B]=p.useState(()=>Date.now());p.useEffect(()=>{const r=window.setInterval(()=>B(Date.now()),15e3);return()=>window.clearInterval(r)},[]);const u=(r,i)=>{var y,C,O;const c=r.form;switch(i){case"name":return(r.name||"").toLowerCase();case"period":return String(c.start_date||"");case"capital":return Number(c.starting_capital)||0;case"ret":return Number((y=r.summary)==null?void 0:y.total_return)||0;case"cagr":return Number((C=r.summary)==null?void 0:C.cagr)||0;case"win":return Number((O=r.summary)==null?void 0:O.win_rate)||0;case"expires":return r.expires_at||"";default:return r.created_at||""}},T=p.useMemo(()=>{const r=[...t].sort((i,c)=>{const y=u(i,f.key),C=u(c,f.key);return y<C?-1:y>C?1:0});return f.dir==="asc"?r:r.reverse()},[t,f]),N=Math.max(1,Math.ceil(T.length/D));p.useEffect(()=>F(0),[f,D]);const x=Math.min(S,N-1),L=T.slice(x*D,x*D+D),G=r=>w(i=>i.key===r?{key:r,dir:i.dir==="asc"?"desc":"asc"}:{key:r,dir:"asc"}),Z=[{label:"#"},{key:"name",label:"Name"},{key:"period",label:"Period"},{key:"capital",label:"Capital",right:!0},{key:"ret",label:"Return",right:!0},{key:"cagr",label:"CAGR",right:!0},{key:"win",label:"Win Rate",right:!0},{key:"created",label:"Run on"},{key:"expires",label:"Expires in"},{label:"Actions",right:!0}];return e.jsxs("div",{className:jr,children:[e.jsx(Cr,{icon:e.jsx($a,{className:"size-[18px]","aria-hidden":"true"}),title:"Backtest History",caption:"Saved backtest results are cleared every 6 hours. After that only the setup stays, so you can view it or run it again (uses a credit). Backtest shows a saved result without using a credit."}),e.jsxs("div",{className:"mb-3 flex items-center justify-end gap-2 text-[12.5px] text-muted",children:["Rows per page",e.jsx("div",{className:"w-[88px]",children:e.jsx(ie,{className:"h-8! min-h-8 rounded-lg! px-2.5! text-[12.5px] shadow-none!",menuClassName:"p-1",optionClassName:"rounded-md py-1.5",selectedOptionClassName:"rounded-md py-1.5",options:Zr.map(r=>({value:String(r),label:String(r)})),value:String(D),onChange:r=>I(Number(r))})})]}),e.jsx("div",{children:e.jsxs("table",{className:"w-full table-fixed border-separate border-spacing-0 text-[13px]",children:[e.jsxs("colgroup",{children:[e.jsx("col",{style:{width:44}}),e.jsx("col",{style:{width:"14%"}}),e.jsx("col",{style:{width:"13%"}}),e.jsx("col",{style:{width:"10%"}}),e.jsx("col",{style:{width:"8%"}}),e.jsx("col",{style:{width:"8%"}}),e.jsx("col",{style:{width:"8%"}}),e.jsx("col",{}),e.jsx("col",{}),e.jsx("col",{style:{width:124}})]}),e.jsx("thead",{children:e.jsx("tr",{children:Z.map(r=>{const i=r.key&&f.key===r.key,c=i?f.dir==="asc"?Er:Rr:$r;return e.jsx("th",{className:`${as} text-center`,"aria-sort":i?f.dir==="asc"?"ascending":"descending":"none",children:r.key?e.jsxs("button",{type:"button",onClick:()=>G(r.key),className:`inline-flex items-center gap-1.5 align-middle uppercase tracking-[0.06em] transition hover:text-white ${i?"text-white underline decoration-white/70 decoration-2 underline-offset-[3px]":"text-white/85"}`,children:[r.label,e.jsx(c,{className:`size-4 ${i?"":"opacity-60"}`,"aria-hidden":"true"})]}):r.label},r.label)})})}),e.jsxs("tbody",{children:[L.map((r,i)=>{var W,q,g;const c=r.form,y=ut((W=r.summary)==null?void 0:W.total_return),C=ut((q=r.summary)==null?void 0:q.cagr),O=ut((g=r.summary)==null?void 0:g.win_rate),A=K=>K===null?"text-muted":K>0?es:K<0?ts:"text-muted",z=K=>K===null?"--":`${K>0?"+":""}${K.toFixed(2)}%`;return e.jsxs("tr",{className:"transition hover:bg-surface-alt/60",children:[e.jsx("td",{className:`${oe} text-muted`,children:x*D+i+1}),e.jsx("td",{className:`${oe} truncate font-semibold text-heading`,title:r.name,children:r.name||"Untitled strategy"}),e.jsxs("td",{className:`${oe} text-body`,children:[String(c.start_date||"--")," → ",String(c.end_date||"--")]}),e.jsx("td",{className:`${oe} tabular-nums text-body`,children:rs(c.starting_capital)}),e.jsx("td",{className:`${oe} font-heading font-bold tabular-nums ${A(y)}`,children:z(y)}),e.jsx("td",{className:`${oe} font-heading font-bold tabular-nums ${A(C)}`,children:z(C)}),e.jsx("td",{className:`${oe} font-heading font-bold tabular-nums text-heading`,children:O===null?"--":`${O.toFixed(2)}%`}),e.jsx("td",{className:`${oe} text-body`,children:pt(r.created_at)}),e.jsx("td",{className:oe,children:r.expired||!pa(r.expires_at,U)?e.jsx("span",{className:"inline-flex items-center rounded-full bg-red-500/10 px-2.5 py-0.5 text-xs font-semibold text-red-500",title:`Result cleared at ${pt(r.expires_at)}`,children:"Expired"}):e.jsx("span",{className:"font-semibold tabular-nums text-body",title:`Result is cleared at ${pt(r.expires_at)}`,children:pa(r.expires_at,U)})}),e.jsx("td",{className:oe,children:e.jsxs("div",{className:"mx-auto grid w-max grid-cols-[28px_28px_28px_28px] items-center justify-items-center gap-0.5",children:[r.has_result?e.jsx(He,{text:"Backtest: show the saved result. No credit is used.",children:e.jsx("button",{type:"button","aria-label":"Backtest",onClick:()=>h(r),className:We,children:e.jsx(_t,{className:"size-4","aria-hidden":"true"})})}):e.jsx("span",{"aria-hidden":"true"}),e.jsx(He,{text:"View setup",children:e.jsx("button",{type:"button","aria-label":"View setup",onClick:()=>n(r),className:We,children:e.jsx(zr,{className:"size-4","aria-hidden":"true"})})}),e.jsx(He,{text:"Render: fill this setup in the Backtest tab. Running it uses a credit.",children:e.jsx("button",{type:"button","aria-label":"Render",onClick:()=>m(r),className:We,children:e.jsx(Ke,{className:"size-4","aria-hidden":"true"})})}),e.jsx(He,{text:"Delete",children:e.jsx("button",{type:"button","aria-label":"Delete",onClick:()=>E(r),className:`${We} hover:text-red-600!`,children:e.jsx(Tr,{className:"size-4","aria-hidden":"true"})})})]})})]},r.id)}),L.length?null:e.jsx("tr",{children:e.jsx("td",{colSpan:Z.length,className:"py-10 text-center text-[13px] text-muted",children:s?"Loading history…":"No backtests yet. Every backtest you run is saved here for 6 hours."})})]})]})}),e.jsxs("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("span",{className:"text-[12.5px] text-muted",children:["Showing ",e.jsx("b",{className:"text-heading",children:T.length?x*D+1:0}),"–",e.jsx("b",{className:"text-heading",children:Math.min((x+1)*D,T.length)})," of"," ",e.jsx("b",{className:"text-heading",children:T.length})," backtests"]}),e.jsxs("nav",{className:"flex items-center gap-1","aria-label":"Pagination",children:[e.jsx("button",{type:"button",className:`${De} text-muted hover:bg-surface-alt hover:text-heading`,onClick:()=>F(0),disabled:x===0,"aria-label":"First page",children:e.jsx(Lr,{className:"size-4"})}),e.jsx("button",{type:"button",className:`${De} text-muted hover:bg-surface-alt hover:text-heading`,onClick:()=>F(x-1),disabled:x===0,"aria-label":"Previous page",children:e.jsx(Ka,{className:"size-4"})}),Ir(x,N).map((r,i)=>r==="…"?e.jsx("span",{className:"px-1 text-muted",children:"…"},`gap-${i}`):e.jsx("button",{type:"button",onClick:()=>F(r),"aria-current":r===x?"page":void 0,className:`${De} ${r===x?"bg-primary text-white shadow-[0_6px_14px_-8px_rgb(var(--nx-primary-rgb)/0.9)]":"text-body hover:bg-surface-alt hover:text-heading"}`,children:r+1},r)),e.jsx("button",{type:"button",className:`${De} text-muted hover:bg-surface-alt hover:text-heading`,onClick:()=>F(x+1),disabled:x>=N-1,"aria-label":"Next page",children:e.jsx(Na,{className:"size-4"})}),e.jsx("button",{type:"button",className:`${De} text-muted hover:bg-surface-alt hover:text-heading`,onClick:()=>F(N-1),disabled:x>=N-1,"aria-label":"Last page",children:e.jsx(Mr,{className:"size-4"})})]})]})]})}const Ve=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],$=t=>{if(t==null||t==="")return null;const s=Number(t);return Number.isFinite(s)?s:null},V=t=>{const s=String(t??"").trim();return/^\d{4}-\d{2}-\d{2}/.test(s)?s.slice(0,10):""},wt=t=>new Date(`${t}T00:00:00`),ve=t=>t?wt(t).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}):"",mt=t=>t?wt(t).toLocaleDateString("en-GB",{weekday:"long"}):"",ns=t=>{const[s,n]=t.split("-");return`${Ve[Number(n)-1]??n} ${s}`},ua=t=>{const s=wt(t);return s.setDate(s.getDate()-(s.getDay()+6)%7),`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`},be=(t,s)=>t>0?(s/t-1)*100:null,P=(t,s=2)=>t===null?null:Math.round(t*10**s)/10**s,ma=t=>t===null?"":`${t>0?"+":""}${t.toFixed(2)}%`,we=t=>{const s=String(t??"");return s.toLowerCase().startsWith("gold_bees")?"GOLD BEES (hedge)":s},os={BUY_REBALANCE:"Buy · rebalance",SELL_REBALANCE:"Sell · rebalance (dropped below exit rank)",SELL_SIGNAL:"Sell · market regime exit",BUY_REENTER:"Buy · re-entry after regime exit",BUY_GOLDBEES:"Buy Gold BeES · regime exit hedge",SELL_GOLDBEES:"Sell Gold BeES · back to stocks",SKIPPED_NO_PRICE:"Skipped · no price that day",SELL_STOPLOSS:"Sell · stop-loss hit",STOPLOSS_SELL:"Sell · stop-loss hit",BUY_STOPLOSS_REPLACE:"Buy · replacement after stop-loss"},gt=t=>{const s=String(t??"").toUpperCase();return os[s]??s.toLowerCase().replace(/_/g," ").replace(/^\w/,n=>n.toUpperCase())},le=(t,s="text")=>({v:t,k:s}),yt=t=>[{v:t,style:"title"}],Be=t=>[{v:t,style:"note"}],Pe=t=>[{v:t,style:"section"}],pe=[],Ea=t=>t.map(s=>({v:s,style:"hdr"}));function he(t,s,n,m,h,E="Nothing to show for this backtest."){const f=[yt(s),Be(n),pe,Ea(m.map(w=>w[0]))];return h.length||f.push([{v:E,style:"note"}]),h.forEach(w=>f.push(w.map((D,I)=>{var S;return le(D,((S=m[I])==null?void 0:S[1])??"text")}))),{name:t,widths:m.map(w=>Math.max(Math.round(w[2]*.8),Math.round(w[0].length*5.8+12))),rows:f,freezeRows:4}}function is(t){const s=t.span?` ss:MergeAcross="${t.span}"`:"";if(t.style)return t.v===null||t.v===void 0||t.v===""?`<Cell ss:StyleID="${t.style}"${s}/>`:`<Cell ss:StyleID="${t.style}"${s}><Data ss:Type="String">${ze(t.v)}</Data></Cell>`;const n=t.k??"text";if(t.v===null||t.v===void 0||t.v==="")return`<Cell${s}/>`;if(n==="date"){const m=V(t.v);return m?`<Cell ss:StyleID="date"><Data ss:Type="DateTime">${m}T00:00:00.000</Data></Cell>`:`<Cell><Data ss:Type="String">${ze(t.v)}</Data></Cell>`}if(n==="money"||n==="pct"||n==="int"||n==="num"){const m=$(t.v);return m===null?`<Cell ss:StyleID="right"><Data ss:Type="String">${ze(t.v)}</Data></Cell>`:`<Cell ss:StyleID="${n}"><Data ss:Type="Number">${m}</Data></Cell>`}return`<Cell${n==="bold"?' ss:StyleID="bold"':""}><Data ss:Type="String">${ze(t.v)}</Data></Cell>`}function ze(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ls(t){const s=t.widths.map((h,E)=>`<Column ss:Index="${E+1}" ss:Width="${h}"/>`).join(""),n=t.rows.map(h=>`<Row${h.some(E=>E.style==="hdr")?' ss:AutoFitHeight="0" ss:Height="33"':""}>${h.map(is).join("")}</Row>`).join(""),m=t.freezeRows?`<WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>${t.freezeRows}</SplitHorizontal><TopRowBottomPane>${t.freezeRows}</TopRowBottomPane><ActivePane>2</ActivePane><Panes><Pane><Number>3</Number></Pane><Pane><Number>2</Number><ActiveRow>${t.freezeRows}</ActiveRow></Pane></Panes></WorksheetOptions>`:"";return`<Worksheet ss:Name="${ze(t.name.slice(0,31))}"><Table>${s}${n}</Table>${m}</Worksheet>`}const ne="<Interior/><Borders/>",cs=`<Styles>
 <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11"/>${ne}</Style>
 <Style ss:ID="title"><Font ss:FontName="Calibri" ss:Size="15" ss:Bold="1" ss:Color="#0B7285"/>${ne}</Style>
 <Style ss:ID="note"><Font ss:FontName="Calibri" ss:Size="10" ss:Italic="1" ss:Color="#6B7280"/>${ne}</Style>
 <Style ss:ID="bold"><Alignment ss:Vertical="Top"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1"/>${ne}</Style>
 <Style ss:ID="wrap"><Alignment ss:Vertical="Top" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11"/>${ne}</Style>
 <Style ss:ID="right"><Alignment ss:Horizontal="Right"/><Font ss:FontName="Calibri" ss:Size="11"/>${ne}</Style>
 <Style ss:ID="date"><NumberFormat ss:Format="dd\\-mmm\\-yyyy"/><Alignment ss:Horizontal="Left"/><Font ss:FontName="Calibri" ss:Size="11"/>${ne}</Style>
 <Style ss:ID="money"><NumberFormat ss:Format="&quot;₹&quot;#,##0.00;[Red]\\-&quot;₹&quot;#,##0.00"/><Font ss:FontName="Calibri" ss:Size="11"/>${ne}</Style>
 <Style ss:ID="pct"><NumberFormat ss:Format="0.00&quot;%&quot;;[Red]\\-0.00&quot;%&quot;"/><Font ss:FontName="Calibri" ss:Size="11"/>${ne}</Style>
 <Style ss:ID="int"><NumberFormat ss:Format="#,##0"/><Font ss:FontName="Calibri" ss:Size="11"/>${ne}</Style>
 <Style ss:ID="num"><NumberFormat ss:Format="#,##0.00;[Red]\\-#,##0.00"/><Font ss:FontName="Calibri" ss:Size="11"/>${ne}</Style>
 <Style ss:ID="section"><Font ss:FontName="Calibri" ss:Size="12" ss:Bold="1" ss:Color="#0B7285"/><Interior/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#0B7285"/></Borders></Style>
 <Style ss:ID="hdr"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0E9AA7" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#0B7285"/></Borders></Style>
</Styles>`;function ht(t,s,n,m){var D,I;const h=[];let E=((D=t[0])==null?void 0:D.portfolio)??0,f=((I=t[0])==null?void 0:I.index)??0,w=null;return t.forEach(S=>{const F=s(S.date);(!w||w.key!==F)&&(w&&(E=w.close,f=w.idxClose||f),w={key:F,label:"",first:S.date,last:S.date,open:E,close:S.portfolio,idxOpen:f,idxClose:S.index,worstDd:0},h.push(w)),w.last=S.date,w.close=S.portfolio,S.index>0&&(w.idxClose=S.index),w.worstDd=Math.min(w.worstDd,m.get(S.date)??0)}),h.forEach(S=>S.label=n(S.key,S.first,S.last)),h}function ds(t){var Z;const s=[...t.daily].filter(r=>V(r.date)&&Number(r.portfolio)>0).map(r=>({date:V(r.date),portfolio:Number(r.portfolio),index:Number(r.index)||0})).sort((r,i)=>r.date.localeCompare(i.date)),n=t.metrics,m=t.benchmark,h=s[0],E=s[s.length-1],f=(h==null?void 0:h.portfolio)??t.startingCapital,w=(E==null?void 0:E.portfolio)??$(n.final_capital)??f,D=new Map,I=[];let S=0;s.forEach(r=>{S=Math.max(S,r.portfolio);const i=S>0?(r.portfolio/S-1)*100:0;D.set(r.date,i),I.push({peak:S,ddRs:r.portfolio-S,dd:i})});const F=s.reduce((r,i)=>{const c=D.get(i.date)??0;return!r||c<r.dd?{date:i.date,dd:c}:r},null),U=t.closedTrades.map(r=>({stock:we(r.symbol??r.stock),buyDate:V(r.buy_date),buyPrice:$(r.buy_price),sellDate:V(r.sell_date),sellPrice:$(r.sell_price),qty:$(r.qty),pnl:$(r.pnl),roi:$(r.roi),days:$(r.holding_days),peakPct:$(r.peak_profit_percent),dipPct:$(r.peak_drawdown_percent)})).sort((r,i)=>r.sellDate.localeCompare(i.sellDate)||r.stock.localeCompare(i.stock)),B=U.reduce((r,i)=>r+(i.pnl??0),0),u=r=>{const i=r.filter(y=>(y.roi??0)>0).length,c=r.filter(y=>(y.roi??0)<0).length;return{count:r.length,wins:i,losses:c,pnl:r.reduce((y,C)=>y+(C.pnl??0),0)}},T=r=>{const i=new Map;return U.forEach(c=>{if(!c.sellDate)return;const y=r(c.sellDate);i.set(y,[...i.get(y)??[],c])}),i},N=[];{const r=[yt(`Backtest Report · ${t.strategyName||"Strategy"}`),Be(`Generated ${new Date().toLocaleString("en-IN")} · all values in ₹ unless marked %`),pe,Pe("Strategy settings"),...t.settings.map(([W,q])=>[le(W,"bold"),{v:q,style:"wrap"}]),pe,Pe("Results")],i=(W,q,g="text",K="")=>[le(W,"bold"),le(q,g),{v:K,style:"note"}],c=w-f,y=h&&E&&h.index>0?be(h.index,E.index):null,C=be(f,w),O=t.monthlyMtm.years.flatMap(W=>Object.values(t.monthlyMtm.dataMap[W]||{})),A=V(n.drawdown_start_date),z=V(n.drawdown_recovery_date);r.push(i("Data from",h==null?void 0:h.date,"date","first trading day in the backtest"),i("Data until",E==null?void 0:E.date,"date","last trading day with prices"),i("Starting capital",f,"money"),i("Final portfolio value",w,"money","stocks at market value + cash"),i("Net profit / loss",P(c),"money"),i("Total return",P(C),"pct"),i("CAGR",$(n.gagr),"pct","compounded yearly growth rate"),i(`${m} return`,P(y),"pct","benchmark over the same days"),i("Outperformance",C!==null&&y!==null?P(C-y):"","pct",`strategy return minus ${m} return (percentage points)`),i("Months with a gain",`${O.filter(W=>W>0).length} of ${O.length}`,"text","portfolio-value basis"),pe,i("Max drawdown",F?P(F.dd):"","pct","largest fall from a previous high (daily values)"),i("Drawdown started (peak) on",A,"date"),i("Lowest point on",F==null?void 0:F.date,"date"),i("Recovered on",z||"Not recovered yet",z?"date":"text"),i("Drawdown length (days)",$(n.drawdown_duration_days),"int"),pe,i("Cash at the end",$(n.idle_cash),"money","not invested on the last day"),i("Stocks held at the end",$((Z=t.equityDetails[t.equityDetails.length-1])==null?void 0:Z.holdings_count),"int"),i("Realized profit / loss",P(B),"money","from closed trades (see Closed Trades)"),i("Unrealized profit / loss",P(c-B),"money","on positions still open at the end"),pe,i("Trades closed",$(n.total_trades)??U.length,"int","each buy that was later sold"),i("Winning trades",$(n.no_of_winners),"int"),i("Losing trades",$(n.no_of_losers),"int"),i("Win rate",$(n.win_rate_percent),"pct"),i("Average winning trade",$(n.avg_winners_roi_percent),"pct"),i("Average losing trade",$(n.avg_losers_roi_percent),"pct"),i("Reward to risk",$(n.risk_reward),"num","average win ÷ average loss"),i("Trades per year (average)",$(n.avg_trades_per_year),"num"),i("Best trade",n.biggest_winner_stock?`${we(n.biggest_winner_stock)} ${ma($(n.biggest_winner_roi_percent))} · ${ve(V(n.biggest_winner_holding_start_date))} → ${ve(V(n.biggest_winner_holding_end_date))} (${n.biggest_winner_holding_days??"-"} days)`:""),i("Worst trade",n.biggest_loser_stock?`${we(n.biggest_loser_stock)} ${ma($(n.biggest_loser_roi_percent))} · ${ve(V(n.biggest_loser_holding_start_date))} → ${ve(V(n.biggest_loser_holding_end_date))} (${n.biggest_loser_holding_days??"-"} days)`:""),pe,Pe("Sheets in this report"),...[["Monthly Returns","month-by-month return % in a Year × Month grid (portfolio value and realized)"],["Monthly Summary","each month: start / end value, profit, return, drawdown, benchmark, trades"],["Weekly Summary","the same week by week"],["Yearly Summary","the same year by year"],["Daily Portfolio","every trading day: value, cash, holdings, day P&L, drawdown, benchmark"],["Closed Trades","every completed trade with buy / sell, profit and holding days"],["Transactions","every buy and sell order in date order"],["Regime Events","exits to cash and re-entries made by the market regime filter"],["Stop Loss Exits","positions sold because the stop-loss was hit"]].map(([W,q])=>[le(W,"bold"),le(q)])),N.push({name:"Summary",widths:[210,300,330],rows:r})}{const r=c=>[Ea(["Year",...Ve,"Year Total"]),...c.years.map(y=>[le(y,"bold"),...Ve.map((C,O)=>{var z;const A=(z=c.dataMap[y])==null?void 0:z[O+1];return A===void 0?le("-"):le(P(A),"pct")}),le(P(c.yearTotals[y]??0),"pct")])],i=[yt("Monthly Returns"),Be("Two views of the same months. A dash means no change (portfolio value) or nothing sold (realized)."),pe,Pe("Portfolio value (mark-to-market) · same as the page's Monthly tab and NAV chart"),Be("Month-end value vs previous month-end, open positions counted at market price. Year total is compounded."),...r(t.monthlyMtm),pe,Pe("Realized P&L · profit booked when positions are sold"),Be("Profit on positions sold in the month ÷ (starting capital + profit booked before the month). Year total is the sum of the months."),...r(t.monthlyRealized)];N.push({name:"Monthly Returns",widths:[60,...Ve.map(()=>62),80],rows:i})}const x=r=>[[r,"text",150],["First trading day","date",95],["Last trading day","date",95],["Value at start (₹)","money",110],["Value at end (₹)","money",110],["Profit / loss (₹)","money",105],["Return %","pct",70],["Total profit so far (₹)","money",120],["Total return so far %","pct",95],["Worst drawdown %","pct",90],[`${m} close`,"num",90],[`${m} return %`,"pct",90],["Trades closed","int",70],["Winners","int",60],["Losers","int",60],["Realized P&L (₹)","money",110]],L=(r,i)=>r.map(c=>{const y=u(i.get(c.key)??[]);return[c.label,c.first,c.last,P(c.open),P(c.close),P(c.close-c.open),P(be(c.open,c.close)),P(c.close-f),P(be(f,c.close)),P(c.worstDd),P(c.idxClose),P(be(c.idxOpen,c.idxClose)),y.count,y.wins,y.losses,P(y.pnl)]}),G=r=>r.slice(0,7);N.push(he("Monthly Summary","Monthly Summary","Each month from its start value (previous month's close) to its last trading day. Worst drawdown = lowest point vs the running high during the month. Trades are counted in the month they were sold.",x("Month"),L(ht(s,G,r=>ns(r),D),T(G))),he("Weekly Summary","Weekly Summary","Each week (Monday to Friday) from the previous week's close to its last trading day.",x("Week"),L(ht(s,ua,(r,i,c)=>`${ve(i)} – ${ve(c)}`,D),T(ua))),he("Yearly Summary","Yearly Summary","Each calendar year from the previous year's close (or day one) to its last trading day.",x("Year"),L(ht(s,r=>r.slice(0,4),r=>r,D),T(r=>r.slice(0,4)))));{const r=new Map;t.equityDetails.forEach(c=>r.set(V(c.date),c));const i=s.map((c,y)=>{const C=s[y-1],O=r.get(c.date),A=$(O==null?void 0:O.cash),z=C?c.portfolio-C.portfolio:0,W=C&&C.index>0&&c.index>0?c.index-C.index:null;return[c.date,mt(c.date),P(c.portfolio),A===null?"":P(A),A===null?"":P(c.portfolio-A),$(O==null?void 0:O.holdings_count)??"",P(z),C?P(be(C.portfolio,c.portfolio)):0,P(I[y].peak),P(I[y].ddRs),P(I[y].dd),c.index>0?P(c.index):"",W===null?"":P(W),W===null||!C?"":P(be(C.index,c.index))]});N.push(he("Daily Portfolio","Daily Portfolio",`Every trading day. Portfolio value = stocks at that day's close + cash. Drawdown = fall from the highest value so far. ${m} values are the index's actual closing points.`,[["Date","date",85],["Day","text",75],["Portfolio value (₹)","money",110],["Cash (₹)","money",95],["Invested in stocks (₹)","money",120],["Stocks held","int",65],["Day profit / loss (₹)","money",110],["Day return %","pct",75],["Highest value so far (₹)","money",125],["Below high (₹)","money",100],["Drawdown %","pct",80],[`${m} close`,"num",90],[`${m} change`,"num",85],[`${m} change %`,"pct",90]],i))}N.push(he("Closed Trades","Closed Trades","Each position that was bought and later sold, oldest exit first. Return % is on the buy price. Best / worst during holding = highest gain and deepest dip while the stock was held.",[["Stock","text",120],["Buy date","date",85],["Buy price (₹)","money",90],["Sell date","date",85],["Sell price (₹)","money",90],["Quantity","int",65],["Amount invested (₹)","money",115],["Profit / loss (₹)","money",105],["Return %","pct",70],["Result","text",55],["Days held","int",60],["Best during holding %","pct",110],["Worst during holding %","pct",115]],U.map(r=>[r.stock,r.buyDate,r.buyPrice,r.sellDate,r.sellPrice,r.qty,r.buyPrice!==null&&r.qty!==null?P(r.buyPrice*r.qty):"",P(r.pnl),r.roi,(r.roi??0)>0?"Win":(r.roi??0)<0?"Loss":"Flat",r.days,r.peakPct,r.dipPct]),"No trades were closed in this backtest."));{const r=t.transactions.filter(i=>String(i.action??"").toUpperCase()!=="END_OF_BACKTEST");N.push(he("Transactions","Transactions","Every order in date order. Amount = quantity × price. Cash after = cash left once the order is filled.",[["Date","date",85],["Stock","text",120],["Order","text",260],["Quantity","int",65],["Price (₹)","money",90],["Amount (₹)","money",110],["Cash after (₹)","money",110]],r.map(i=>{const c=$(i.shares??i.qty),y=$(i.price);return[V(i.date),we(i.symbol),gt(i.action),c,y,c!==null&&y!==null?P(c*y):"",$(i.cash_after)]}),"No orders were placed."))}{const r=[];t.regimeEvents.forEach(i=>{const c=i.signal==="Sell",y=V(i.signal_date),C=V(c?i.sell_date:i.buy_date)||y,O=c?"Exit · market turned weak":"Re-enter · market turned strong",A=(z,W)=>{if(!z)return;const q=$(z.qty),g=$(z.price);r.push([y,mt(y),O,V(z.date)||C,gt(W),we(z.symbol??"gold_bees"),q,g,q!==null&&g!==null?P(q*g):"",$(z.rank)??""])};c?((i.stocks_sold??[]).forEach(z=>A(z,String(z.action??"SELL_SIGNAL"))),(i.stocks_skipped??[]).forEach(z=>A({...z,qty:"",price:""},"SKIPPED_NO_PRICE")),A(i.gold_bought,"BUY_GOLDBEES")):(A(i.gold_sold,"SELL_GOLDBEES"),(i.stocks_bought??[]).forEach(z=>A(z,String(z.action??"BUY_REENTER"))))}),N.push(he("Regime Events","Market Regime Events","When the regime filter signals a weak market the stocks are sold (and the hedge bought, if on); when it turns strong again the strategy buys back in.",[["Signal date","date",85],["Day","text",75],["Signal","text",190],["Trade date","date",85],["Order","text",230],["Stock","text",120],["Quantity","int",65],["Price (₹)","money",90],["Amount (₹)","money",110],["Rank","int",50]],r,"The regime filter did not trigger in this backtest (or it was off)."))}return N.push(he("Stop Loss Exits","Stop Loss Exits","Positions sold because they fell below the stop-loss level.",[["Date","date",85],["Day","text",75],["Stock","text",120],["Order","text",200],["Quantity","int",65],["Buy price (₹)","money",90],["Sell price (₹)","money",90],["Loss %","pct",70],["Rank","int",50]],t.stoplossEvents.map(r=>{const i=V(r.date);return[i,String(r.day??"")||mt(i),we(r.symbol),gt(r.action),$(r.qty),$(r.buy_price),$(r.price),$(r.loss_percent),$(r.rank)??""]}),"No stop-loss exits in this backtest (or stop-loss was off).")),`<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet" xmlns:html="http://www.w3.org/TR/REC-html40">
${cs}
${N.map(ls).join(`
`)}
</Workbook>`}const ga=!1,X="https://scanner.finedgealgo.com/scanner".replace(/\/+$/,""),ps="https://algo.finedgealgo.com/algo".replace(/\/+$/,""),us="69dcf52711877c164638d2a7",R={stock_rollover:!1,price_filter_status:!1,stock_price_min:"0",stock_price_max:"0",sectors:[],indexes:[],formula:"",starting_capital:"",entry_rank:"",exit_rank:"",rebalance_frequency:"monthly",rebalance_date:"10",alternative_rebalance_day:"next_day",position_sizing:"equal_weight",strategy_name:"test",start_date:fs(),end_date:Je(),regime_filter_status:!1,regime_filter:"supertrend_1_2_5",regime_indicator:"supertrend",regime_timeframe:"weekly",regime_params:{atr_period:"1",multiplier:"2.5"},regime_filter_action:"go_cash",regime_filter_indexes:"nifty_500",benchmark_index:"nifty_500",uncorrelated_asset_status:!1,uncorrelated_asset_type:"gold_bees",uncorrelated_asset_allocation:"100",score_model:"current",stoploss_status:!1,stoploss_percent:"0",stoploss_rebalance_timing:"same_day",reuse_leftover_cash:!1,charges_status:!1,gold_at_start:!1,brokerage_per_order:"0",slippage_percent:"0"},ha=[{value:"weekly",label:"Weekly"},{value:"bi-weekly",label:"Bi-Weekly"},{value:"monthly",label:"Monthly"},{value:"bi-monthly",label:"Bi-Monthly"},{value:"quarterly",label:"Quarterly"}],xa=[{value:"next_day",label:"Next Day"},{value:"previous_day",label:"Previous Day"}],ba=[{value:"equal_weight",label:"Equal Weight"}],ms=!1,gs=!1,hs=[["brokerage","Brokerage"],["stt","STT"],["exchange","Exchange"],["sebi","SEBI"],["stamp_duty","Stamp duty"],["gst","GST"],["dp","DP charges"],["slippage","Slippage"]],fa=t=>`₹${Math.round(Number(t)||0).toLocaleString("en-IN")}`,kt=[{value:"supertrend",label:"Supertrend",fields:[{key:"atr_period",label:"ATR Period",value:"1"},{key:"multiplier",label:"Multiplier",value:"2.5"}]},{value:"ma",label:"Moving Average",fields:[{key:"period",label:"Period",value:"30"}]},{value:"rsi",label:"RSI",fields:[{key:"period",label:"Period",value:"14"},{key:"level",label:"Sell Below",value:"50"}]},{value:"macd",label:"MACD",fields:[{key:"fast",label:"Fast",value:"12"},{key:"slow",label:"Slow",value:"26"},{key:"signal",label:"Signal",value:"9"}]}],xs=[{value:"weekly",label:"Weekly"},{value:"monthly",label:"Monthly"}],Qe=t=>kt.find(s=>s.value===t)??kt[0],vt=(t,s)=>{const n=Object.fromEntries(Qe(t).fields.map(m=>[m.key,m.value]));return t==="ma"&&s==="monthly"&&(n.period="10"),n},bs=t=>{const s=Qe(t.regime_indicator),n=s.fields.map(m=>`${m.label} ${t.regime_params[m.key]||m.value}`).join(", ");return`${t.regime_timeframe==="monthly"?"Monthly":"Weekly"} ${s.label} (${n})`},_a=[{value:"half_portfolio",label:"Half Portfolio"},{value:"go_cash",label:"Go Cash"}],ya=[{value:"gold_bees",label:"Gold Bees"}];function Ra(t){return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function Je(){return Ra(new Date)}function fs(){const t=new Date;return t.setFullYear(t.getFullYear()-1),Ra(t)}function _s(t,s){return t.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(n,m,h)=>{const E=h.split(",").map(f=>f.trim()).filter(Boolean).map(f=>f.startsWith(s)?f:`${s} ${f}`).join(", ");return E?`${m}
  ${E} {`:n})}function ka(t){return(t||[]).map(s=>({label:String((s==null?void 0:s.label)??(s==null?void 0:s.value)??"").replace(/_/g," ").replace(/\b\w/g,n=>n.toUpperCase()),value:String((s==null?void 0:s.value)??"")}))}function ys(t){return(t||[]).map(s=>({label:String((s==null?void 0:s.industry_name)??(s==null?void 0:s.label)??(s==null?void 0:s.value)??""),value:String((s==null?void 0:s.industry_name)??(s==null?void 0:s.value)??(s==null?void 0:s.label)??"")}))}function xt(t){if(Array.isArray(t))return t.map(s=>String(s??"").trim()).filter(Boolean);if(typeof t=="string"){const s=t.trim();return s?[s]:[]}return[]}function va(t,s){if(typeof t=="string"){const n=t.trim();if(/^\d{4}-\d{2}-\d{2}$/.test(n))return n;if(n.length>=10&&/^\d{4}-\d{2}-\d{2}/.test(n))return n.slice(0,10);const m=new Date(n);if(!Number.isNaN(m.getTime()))return m.toISOString().slice(0,10)}return s}function ks(t){const s=xt(t.alternative_rebalance_days)[0]||(typeof t.alternative_rebalance_day=="string"?t.alternative_rebalance_day:"")||R.alternative_rebalance_day;return{stock_rollover:t.stock_rollover===!0,price_filter_status:typeof t.price_filter_status=="boolean"?t.price_filter_status:Number(t.stock_price_min||0)>0||Number(t.stock_price_max||0)>0,stock_price_min:String(t.stock_price_min??R.stock_price_min),stock_price_max:String(t.stock_price_max??R.stock_price_max),sectors:xt(t.sectors),indexes:xt(t.indexes).filter(n=>ja.has(n)),formula:String(t.formula??R.formula),starting_capital:String(t.starting_capital??R.starting_capital),entry_rank:String(t.entry_rank??R.entry_rank),exit_rank:String(t.exit_rank??R.exit_rank),rebalance_frequency:String(t.rebalance_frequency??R.rebalance_frequency),rebalance_date:String(t.rebalance_date??R.rebalance_date),alternative_rebalance_day:s,position_sizing:String(t.position_sizing??R.position_sizing),strategy_name:String(t.strategy_name??R.strategy_name),start_date:va(t.start_date,R.start_date),end_date:va(t.end_date,R.end_date),regime_filter_status:typeof t.regime_filter_status=="boolean"?t.regime_filter_status:R.regime_filter_status,regime_filter:String(t.regime_filter??R.regime_filter),regime_indicator:String(t.regime_indicator||R.regime_indicator),regime_timeframe:String(t.regime_timeframe||R.regime_timeframe),regime_params:{...vt(String(t.regime_indicator||R.regime_indicator),String(t.regime_timeframe||R.regime_timeframe)),...Object.fromEntries(Object.entries(t.regime_params??{}).map(([n,m])=>[n,String(m)]))},regime_filter_action:String(t.regime_filter_action??R.regime_filter_action),regime_filter_indexes:String(t.regime_filter_indexes??R.regime_filter_indexes),benchmark_index:String(t.benchmark_index??t.regime_filter_indexes??R.benchmark_index),uncorrelated_asset_status:typeof t.uncorrelated_asset_status=="boolean"?t.uncorrelated_asset_status:R.uncorrelated_asset_status,uncorrelated_asset_type:String(t.uncorrelated_asset_type??R.uncorrelated_asset_type),uncorrelated_asset_allocation:String(t.uncorrelated_asset_allocation??R.uncorrelated_asset_allocation),score_model:"current",stoploss_status:typeof t.stoploss_status=="boolean"?t.stoploss_status:R.stoploss_status,stoploss_percent:String(t.stoploss_percent??R.stoploss_percent),stoploss_rebalance_timing:String(t.stoploss_rebalance_timing??R.stoploss_rebalance_timing),reuse_leftover_cash:typeof t.reuse_leftover_cash=="boolean"?t.reuse_leftover_cash:R.reuse_leftover_cash,charges_status:t.charges_status===!0,gold_at_start:t.gold_at_start===!0,brokerage_per_order:String(t.brokerage_per_order??R.brokerage_per_order),slippage_percent:String(t.slippage_percent??R.slippage_percent)}}function bt(t){const s=Ca(t);return{index_name:t.indexes,sectors:t.sectors,min_price:s.min,max_price:s.max,top_n:Number(t.entry_rank||0),total_capital:Number(t.starting_capital||0),score_date:Je(),formula:t.formula,score_model:t.score_model||"current",reuse_leftover_cash:t.reuse_leftover_cash,stock_rollover:t.stock_rollover,exit_rank:Number(t.exit_rank||0)}}function vs(t){const s=Ca(t);return{stock_rollover:t.stock_rollover,price_filter_status:t.price_filter_status,stock_price_min:s.min??0,stock_price_max:s.max??0,sectors:t.sectors,indexes:t.indexes,formula:t.formula,starting_capital:Number(t.starting_capital||0),entry_rank:Number(t.entry_rank||0),exit_rank:Number(t.exit_rank||0),rebalance_frequency:t.rebalance_frequency,rebalance_date:String(t.rebalance_date||10),alternative_rebalance_day:t.alternative_rebalance_day,position_sizing:t.position_sizing,strategy_name:t.strategy_name,start_date:t.start_date,end_date:t.end_date,regime_filter_status:t.regime_filter_status,charges_status:gs,gold_at_start:t.gold_at_start,brokerage_per_order:Number(t.brokerage_per_order||0),slippage_percent:Number(t.slippage_percent||0),regime_filter:t.regime_filter,regime_indicator:t.regime_indicator,regime_timeframe:t.regime_timeframe,regime_params:Object.fromEntries(Qe(t.regime_indicator).fields.map(n=>[n.key,Number(t.regime_params[n.key]||n.value)])),regime_filter_action:t.regime_filter_action,regime_filter_indexes:t.regime_filter_indexes,benchmark_index:t.benchmark_index,uncorrelated_asset_status:t.regime_filter_status&&t.uncorrelated_asset_status,uncorrelated_asset_type:t.uncorrelated_asset_type,uncorrelated_asset_allocation:Number(t.uncorrelated_asset_allocation||0),min_price:s.min,max_price:s.max,score_model:t.score_model||"current",stoploss_status:ms,stoploss_percent:Number(t.stoploss_percent||0),stoploss_rebalance_timing:t.stoploss_rebalance_timing,reuse_leftover_cash:t.reuse_leftover_cash}}function ws(t,s,n,m=!1,h=0){const E=s/n;let f=0;const w=[];let D=0;const I=u=>Number(u.rank??u.Rank)||0,S=[...t].sort((u,T)=>I(u)-I(T)),U=(h>0?kr(S,n,h,s,I,u=>Number(u.last_price||0)):S.slice(0,n)).map((u,T)=>{const N=Number(u.last_price||0),x=N>0?Math.floor(E/N):0,L=x*N;return f+=L,x===0?(w.push(T),D+=E):D+=E-L,{...u,rank:Number(u.rank??u.Rank??0),universe:String(u.universe||""),symbol:String(u.symbol||""),sector:String(u.sector||""),last_price:parseFloat(N.toFixed(2)),score:parseFloat(Number(u.score||0).toFixed(6)),qty:x,amount:parseFloat(L.toFixed(2)),Investment:parseFloat(E.toFixed(2)),kite_token:u.kite_token??u.token??"",dhan_token:u.dhan_token??""}});for(const u of w){const T=U[u],N=Number(T.last_price||0);if(N<=0||D<N)continue;const x=m?Math.floor(D/N):1,L=x*N;f+=L,D-=L,T.qty=x,T.amount=parseFloat(L.toFixed(2))}const B={total_capital:s,used_capital:parseFloat(f.toFixed(2)),remaining_capital:parseFloat((s-f).toFixed(2))};return{portfolio:U,summary:B}}const Ie=t=>t==null||t===""||!Number.isFinite(Number(t))?void 0:Number(t);function Ss(t){return(t||[]).map(s=>({rank:Number(s.rank??s.Rank??0),universe:String(s.universe||""),symbol:String(s.symbol||""),company_name:s.company_name?String(s.company_name):void 0,sector:String(s.sector||""),last_price:parseFloat(Number(s.last_price||0).toFixed(2)),score:parseFloat(Number(s.score||0).toFixed(6)),last_price_date:s.last_price_date?String(s.last_price_date):void 0,perf_1M:Ie(s.perf_1M),perf_3M:Ie(s.perf_3M),perf_6M:Ie(s.perf_6M),perf_1Y:Ie(s.perf_1Y),vol_3M:Ie(s.vol_3M),kite_token:s.kite_token??s.token??"",dhan_token:s.dhan_token??""}))}function Ns({label:t,options:s,value:n,onChange:m,error:h}){const[E,f]=p.useState(!1),w=p.useRef(null),D=p.useMemo(()=>s.map(u=>u.value),[s]),I=p.useMemo(()=>s.filter(u=>n.includes(u.value)).map(u=>u.label),[s,n]),S=s.length>0&&n.length===s.length;p.useEffect(()=>{const u=T=>{w.current&&!w.current.contains(T.target)&&f(!1)};return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[]);const F=u=>{if(n.includes(u)){m(n.filter(T=>T!==u));return}m([...n,u])},U=()=>{m(S?[]:D)},B=I.length?I.length<=2?I.join(", "):`${I.slice(0,2).join(", ")} +${I.length-2}`:`Select ${t}`;return e.jsxs("div",{className:`scanner-field scanner-eod-multi-field ${E?"scanner-eod-multi-field-open":""}`,ref:w,children:[e.jsxs("label",{children:[t,"* ",e.jsx(fe,{label:t})]}),e.jsxs("button",{type:"button",className:"scanner-eod-multi-trigger",style:h?{borderColor:"#ef4444"}:void 0,onClick:()=>f(u=>!u),children:[e.jsx("span",{className:I.length?"":"scanner-eod-multi-placeholder",children:B}),e.jsx("span",{className:`scanner-eod-multi-caret ${E?"open":""}`,children:"▾"})]}),h?e.jsx("span",{role:"alert",style:{display:"block",marginTop:4,fontSize:12,fontWeight:500,color:"#dc2626"},children:h}):null,E?e.jsxs("div",{className:"scanner-eod-multi-panel",children:[e.jsxs("label",{className:"scanner-eod-multi-option scanner-eod-multi-option-sticky",children:[e.jsx("input",{type:"checkbox",checked:S,onChange:U}),e.jsx("span",{children:"Select All"})]}),e.jsx("div",{className:"scanner-eod-multi-list",children:s.map(u=>e.jsxs("label",{className:`scanner-eod-multi-option ${n.includes(u.value)?"selected":""}`,children:[e.jsx("input",{type:"checkbox",checked:n.includes(u.value),onChange:()=>F(u.value)}),e.jsx("span",{children:u.label})]},u.value))})]}):null]})}const js=`
${Wr}.scanner-backtest-page .sbt-form .sbt-multi .scanner-field { margin: 0; }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-field > label {
  display: block; margin: 0 0 6px; font-size: 11.5px; font-weight: 600; letter-spacing: .04em;
  text-transform: uppercase; color: var(--nx-muted);
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-trigger {
  min-height: 40px; align-items: center; padding: 8px 12px; border: 1px solid var(--nx-border);
  border-radius: 8px; font-size: 14px; transition: border-color .15s, box-shadow .15s;
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-trigger:hover { border-color: rgb(var(--nx-primary-rgb) / .5); }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-field-open .scanner-eod-multi-trigger {
  border-color: var(--nx-primary); box-shadow: 0 0 0 4px rgb(var(--nx-primary-rgb) / .15);
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-panel {
  top: calc(100% + 6px); border: 1px solid var(--nx-border); border-radius: 10px;
  background: var(--nx-card); box-shadow: 0 18px 40px -18px rgba(1, 19, 22, .45); overflow: hidden;
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-list {
  background: var(--nx-card); max-height: 260px; padding: 4px 0;
  scrollbar-width: thin; scrollbar-color: var(--nx-border) transparent;
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option {
  min-height: 38px; margin: 0 6px; padding: 8px 10px; border-radius: 8px;
  background: transparent; font-size: 13.5px; font-weight: 500; transition: background .12s;
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option:hover { background: rgb(var(--nx-primary-rgb) / .08); }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option.selected { background: rgb(var(--nx-primary-rgb) / .12); }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option.selected span { color: var(--nx-primary); font-weight: 600; }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option input[type="checkbox"] {
  -webkit-appearance: none; appearance: none; flex: 0 0 auto; display: grid; place-content: center;
  width: 18px; height: 18px; margin: 0; border-radius: 6px; cursor: pointer;
  border: 1.5px solid var(--nx-border); background: var(--nx-card);
  transition: background-color .15s ease, border-color .15s ease, box-shadow .15s ease, transform .1s ease;
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option input[type="checkbox"]::after {
  content: ""; width: 10px; height: 10px; transform: scale(0); transition: transform .15s cubic-bezier(.3, 1.6, .5, 1);
  background: no-repeat center / contain url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.5 6.2 5 8.6l4.5-5.2'/%3E%3C/svg%3E");
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option:hover input[type="checkbox"] { border-color: rgb(var(--nx-primary-rgb) / .6); }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option input[type="checkbox"]:checked {
  background: var(--nx-primary); border-color: var(--nx-primary);
  box-shadow: 0 4px 10px -4px rgb(var(--nx-primary-rgb) / .7);
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option input[type="checkbox"]:checked::after { transform: scale(1); }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option input[type="checkbox"]:active { transform: scale(.92); }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option input[type="checkbox"]:focus-visible {
  outline: none; box-shadow: 0 0 0 4px rgb(var(--nx-primary-rgb) / .2);
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option-sticky {
  margin: 0; border-radius: 0; padding: 10px 16px; background: var(--nx-surface);
  border-bottom: 1px solid var(--nx-border); font-weight: 600;
}
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-option-sticky:hover { background: var(--nx-surface-alt); }
.scanner-backtest-page .sbt-form .sbt-multi .scanner-eod-multi-caret { color: var(--nx-muted); }
`,Cs=_s(`
  * { box-sizing: border-box; }

  .scanner-backtest-page {
    min-height: 100vh;
    /* bottom room for the fixed Clear / Score / Run Backtest bar so the last rows stay visible */
    padding: 24px 24px 140px;
    color: var(--nx-heading);
  }

  .scanner-backtest-page .scanner-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 16px;
  }

  .scanner-backtest-page .scanner-col-6 {
    grid-column: span 6;
    min-width: 0;
  }

  .scanner-backtest-page .scanner-col-12 {
    grid-column: span 12;
  }

  .scanner-backtest-page .scanner-card {
    border: 1px solid var(--nx-border);
    border-radius: 18px;
    background: var(--nx-card);
    box-shadow: 0 10px 28px rgba(15, 23, 42, 0.05);
    overflow: hidden;
  }

  .scanner-backtest-page .scanner-card-body {
    padding: 18px 18px 16px;
  }

  .scanner-backtest-page .scanner-card-title {
    margin: 0 0 16px;
    font-size: 1rem;
    font-weight: 500;
    color: var(--nx-heading);
  }

  .scanner-backtest-page .scanner-form-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 14px 14px;
  }

  .scanner-backtest-page .scanner-field {
    grid-column: span 6;
    min-width: 0;
  }

  .scanner-backtest-page .scanner-field.full {
    grid-column: span 12;
  }

  .scanner-backtest-page .scanner-field.wide {
    grid-column: span 8;
  }

  .scanner-backtest-page .scanner-field label {
    display: block;
    margin: 0 0 6px;
    font-size: 0.82rem;
    color: var(--nx-heading);
  }

  .scanner-backtest-page .scanner-input,
  .scanner-backtest-page .scanner-select,
  .scanner-backtest-page .scanner-textarea,
  .scanner-backtest-page .scanner-multi-trigger {
    width: 100%;
    border: 1px solid #9ca3af;
    border-radius: 6px;
    background: var(--nx-card);
    color: var(--nx-heading);
    padding: 14px 14px;
    min-height: 58px;
    font-size: 0.95rem;
    outline: none;
  }

  .scanner-backtest-page .scanner-textarea {
    min-height: 106px;
    resize: vertical;
    line-height: 1.45;
  }

  .scanner-backtest-page .scanner-input:focus,
  .scanner-backtest-page .scanner-select:focus,
  .scanner-backtest-page .scanner-textarea:focus,
  .scanner-backtest-page .scanner-multi-trigger:focus {
    border-color: var(--nx-primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }

  .scanner-backtest-page .scanner-switch-row {
    grid-column: span 12;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 0 2px;
  }

  .scanner-backtest-page .scanner-switch {
    width: 54px;
    height: 32px;
    border-radius: 999px;
    border: 0;
    background: var(--nx-surface-alt);
    position: relative;
    cursor: pointer;
    transition: background .2s ease;
  }

  .scanner-backtest-page .scanner-switch.active {
    background: var(--nx-primary);
  }

  .scanner-backtest-page .scanner-switch::after {
    content: "✓";
    position: absolute;
    top: 4px;
    left: 4px;
    width: 24px;
    height: 24px;
    border-radius: 999px;
    background: var(--nx-card);
    color: var(--nx-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.9rem;
    font-weight: 700;
    transition: transform .2s ease;
  }

  .scanner-backtest-page .scanner-switch.active::after {
    transform: translateX(22px);
  }

  .scanner-backtest-page .scanner-switch-label {
    font-size: 0.95rem;
    color: var(--nx-heading);
  }

  .scanner-backtest-page .scanner-actions {
    grid-column: span 12;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 10px;
    margin-top: 4px;
  }

  .scanner-backtest-page .scanner-btn {
    border: 0;
    background: none;
    color: var(--nx-primary);
    font-size: 0.95rem;
    font-weight: 500;
    cursor: pointer;
    padding: 8px 10px;
  }

  .scanner-backtest-page .scanner-btn.primary {
    min-width: 104px;
    border-radius: 999px;
    background: var(--nx-primary);
    color: #fff;
    font-weight: 600;
    padding: 12px 22px;
  }

  .scanner-backtest-page .scanner-btn.primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .scanner-backtest-page .scanner-status {
    grid-column: span 12;
    color: var(--nx-body);
    font-size: 0.86rem;
  }

  .scanner-backtest-page .scanner-error {
    grid-column: span 12;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid rgb(239 68 68 / 0.35);
    background: rgb(239 68 68 / 0.12);
    color: #be123c;
    font-size: 0.88rem;
  }

  .scanner-backtest-page .scanner-eod-multi-field {
    position: relative;
  }

  .scanner-backtest-page .scanner-eod-multi-field-open {
    z-index: 20;
  }

  .scanner-backtest-page .scanner-eod-multi-trigger {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    text-align: left;
    cursor: pointer;
    width: 100%;
    border: 2px solid var(--nx-primary);
    border-radius: 4px;
    background: var(--nx-card);
    color: var(--nx-heading);
    padding: 13px 16px 12px;
    font-size: 1rem;
    line-height: 1.3;
    box-shadow: none;
    gap: 12px;
  }

  .scanner-backtest-page .scanner-eod-multi-placeholder {
    color: var(--nx-muted);
  }

  .scanner-backtest-page .scanner-eod-multi-trigger > span:first-child {
    flex: 1;
    min-width: 0;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    word-break: break-word;
  }

  .scanner-backtest-page .scanner-eod-multi-caret {
    font-size: 0.9rem;
    color: var(--nx-primary);
    transition: transform .18s ease;
    margin-left: 0;
    flex: 0 0 auto;
    align-self: center;
  }

  .scanner-backtest-page .scanner-eod-multi-caret.open {
    transform: rotate(180deg);
  }

  .scanner-backtest-page .scanner-eod-multi-panel {
    position: absolute;
    top: calc(100% - 1px);
    left: 0;
    right: 0;
    margin-top: 0;
    border: 0;
    border-top: 0;
    border-radius: 0 0 4px 4px;
    background: var(--nx-surface);
    box-shadow: 0 8px 16px rgba(15, 23, 42, 0.12);
    overflow: hidden;
    z-index: 8;
  }

  .scanner-backtest-page .scanner-eod-multi-option {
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
    background: var(--nx-surface);
  }

  .scanner-backtest-page .scanner-eod-multi-panel label.scanner-eod-multi-option {
    display: flex;
    margin: 0;
  }

  .scanner-backtest-page .scanner-eod-multi-option.selected {
    background: var(--nx-surface-alt);
  }

  .scanner-backtest-page .scanner-eod-multi-option:hover {
    background: var(--nx-surface);
  }

  .scanner-backtest-page .scanner-eod-multi-option.selected:hover {
    background: var(--nx-surface-alt);
  }

  .scanner-backtest-page .scanner-eod-multi-option input {
    display: block;
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: var(--nx-primary);
    cursor: pointer;
    transform: translateY(0);
  }

  .scanner-backtest-page .scanner-eod-multi-option span {
    flex: 1;
    display: inline-block;
    color: var(--nx-heading);
    line-height: 1.35;
    white-space: normal;
    overflow: visible;
    text-overflow: unset;
  }

  .scanner-backtest-page .scanner-eod-multi-option-sticky {
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--nx-surface);
  }

  .scanner-backtest-page .scanner-eod-multi-list {
    max-height: 270px;
    overflow: auto;
    background: var(--nx-surface);
  }

  .scanner-backtest-page .scanner-metrics-grid {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 16px;
  }

  .scanner-backtest-page .scanner-metric-card {
    grid-column: span 3;
    border: 1px solid var(--nx-border);
    border-radius: 14px;
    background: var(--nx-card);
    padding: 14px 16px;
  }

  .scanner-backtest-page .scanner-metric-label {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--nx-body);
    font-size: 0.86rem;
  }

  .scanner-backtest-page .scanner-metric-label-icon {
    width: 18px;
    height: 18px;
    border-radius: 999px;
    background: var(--nx-surface-alt);
    color: var(--nx-primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    font-weight: 700;
  }

  .scanner-backtest-page .scanner-metric-value {
    margin-top: 12px;
    color: var(--nx-heading);
    font-size: 1.4rem;
    font-weight: 700;
  }

  .scanner-backtest-page .scanner-metric-note {
    margin-top: 6px;
    color: var(--nx-body);
    font-size: 0.78rem;
    font-weight: 600;
  }

  .scanner-backtest-page .scanner-big-card {
    grid-column: span 6;
    border: 1px solid var(--nx-border);
    border-radius: 16px;
    background: var(--nx-card);
    padding: 16px 16px 18px;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05);
  }

  .scanner-backtest-page .scanner-big-card-head {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--nx-heading);
    font-size: 0.98rem;
    font-weight: 700;
  }

  .scanner-backtest-page .scanner-big-card-icon {
    width: 20px;
    height: 20px;
    border-radius: 4px;
    border: 1px solid rgb(139 92 246 / 0.35);
    color: #7c3aed;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.76rem;
    background: rgb(139 92 246 / 0.12);
    flex: 0 0 auto;
  }

  .scanner-backtest-page .scanner-big-card-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    align-items: center;
    margin-top: 28px;
  }

  .scanner-backtest-page .scanner-big-card-stats h4 {
    margin: 0;
    color: var(--nx-heading);
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.35;
  }

  .scanner-backtest-page .scanner-big-card-stats h4:last-child {
    text-align: right;
  }

  .scanner-backtest-page .scanner-report-actions {
    display: flex;
    justify-content: flex-end;
    padding: 0 0 14px;
  }

  .scanner-backtest-page .scanner-report-download {
    border: 0;
    border-radius: 999px;
    padding: 12px 20px;
    background: var(--nx-primary);
    color: #fff;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 10px 20px rgba(37, 99, 235, 0.18);
    transition: transform 0.18s ease, opacity 0.18s ease;
  }

  .scanner-backtest-page .scanner-report-download:hover {
    transform: translateY(-1px);
  }

  .scanner-backtest-page .scanner-report-download:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .scanner-backtest-page .scanner-section {
    margin-top: 20px;
    border-radius: 16px;
    background: var(--nx-card);
    padding: 20px;
    border: 1px solid var(--nx-border);
    box-shadow: 0 10px 26px rgba(15, 23, 42, 0.05);
  }

  .scanner-backtest-page .scanner-section-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 16px;
    color: #1e7e34;
    font-size: 0.98rem;
    font-weight: 800;
  }

  .scanner-backtest-page .scanner-section-title::before {
    content: "📊";
    font-size: 1.2rem;
  }

  .scanner-backtest-page .scanner-table {
    width: 100%;
    border-collapse: collapse;
    text-align: center;
    font-size: 14px;
    min-width: 1280px;
  }

  .scanner-backtest-page .scanner-table th {
    background: #009c3b;
    color: #fff;
    padding: 10px 8px;
    font-weight: 700;
  }

  .scanner-backtest-page .scanner-table td {
    padding: 10px 8px;
    border-bottom: 1px solid var(--nx-border);
    color: var(--nx-heading);
    vertical-align: middle;
  }

  .scanner-backtest-page .scanner-table .year-cell {
    font-weight: 700;
    font-size: 1.05rem;
    color: var(--nx-heading);
  }

  .scanner-backtest-page .scanner-month-cell {
    min-width: 110px;
  }

  .scanner-backtest-page .scanner-month-roi {
    font-size: 0.95rem;
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 4px;
  }

  .scanner-backtest-page .scanner-month-meta {
    display: grid;
    gap: 2px;
    font-size: 0.8rem;
    line-height: 1.25;
    color: var(--nx-heading);
  }

  .scanner-backtest-page .scanner-month-meta span {
    font-weight: 700;
    color: var(--nx-heading);
  }

  .scanner-backtest-page .scanner-month-empty {
    color: var(--nx-body);
    font-size: 0.95rem;
  }

  .scanner-backtest-page .positive,
  .scanner-backtest-page td.positive,
  .scanner-backtest-page th.positive {
    color: #009c3b;
    font-weight: 600;
  }

  .scanner-backtest-page .negative,
  .scanner-backtest-page td.negative,
  .scanner-backtest-page th.negative {
    color: #e53935;
    font-weight: 600;
  }

  .scanner-backtest-page .scanner-section-chart {
    padding: 16px 20px;
  }

  .scanner-backtest-page .scanner-drawdown-tabs {
    display: flex;
    gap: 10px;
    margin-bottom: 14px;
    flex-wrap: wrap;
  }

  .scanner-backtest-page .scanner-drawdown-tab {
    border: 1px solid var(--nx-border);
    background: var(--nx-card);
    color: var(--nx-heading);
    border-radius: 999px;
    padding: 9px 16px;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .scanner-backtest-page .scanner-drawdown-tab.active {
    background: linear-gradient(135deg, var(--nx-primary) 0%, var(--nx-primary) 100%);
    border-color: var(--nx-primary);
    color: #fff;
    box-shadow: 0 10px 20px rgba(15, 106, 223, 0.2);
  }

  .scanner-backtest-page .scanner-empty {
    color: var(--nx-body);
    font-size: 0.92rem;
  }

  @media (max-width: 1280px) {
    .scanner-backtest-page .scanner-col-6,
    .scanner-backtest-page .scanner-metric-card,
    .scanner-backtest-page .scanner-big-card {
      grid-column: span 12;
    }
  }

































  @media (max-width: 900px) {
    .scanner-backtest-page {
      padding: 16px 16px 140px;
    }

    .scanner-backtest-page .scanner-field,
    .scanner-backtest-page .scanner-field.full,
    .scanner-backtest-page .scanner-field.wide {
      grid-column: span 12;
    }

    .scanner-backtest-page .scanner-actions {
      justify-content: stretch;
      flex-wrap: wrap;
    }

    .scanner-backtest-page .scanner-big-card-stats {
      grid-template-columns: 1fr;
      gap: 12px;
    }

    .scanner-backtest-page .scanner-big-card-stats h4:last-child {
      text-align: left;
    }





  }
`,".scanner-backtest-page"),Ye=t=>`-mb-px inline-flex h-11 items-center gap-2 border-b-[3px] px-4 text-sm font-semibold transition ${t?"border-primary text-primary":"border-transparent text-muted hover:text-heading"}`;function wa({busy:t,title:s,hint:n}){const m=t?ft:Ke;return e.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-card px-4 py-14 text-center",children:[e.jsx("span",{className:"flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary",children:e.jsx(m,{className:`size-6 ${t?"animate-spin":""}`,"aria-hidden":"true"})}),e.jsx("p",{className:"font-heading text-[15px] font-bold text-heading",children:s}),e.jsx("p",{className:"text-[13px] text-muted",children:n})]})}function gn(){var Vt,Kt,Jt;const{strategyId:t=""}=Ja(),s=Qa(),[n,m]=p.useState(R),h=ir();p.useEffect(()=>{h.max&&m(a=>{const o=ta(a.start_date,h),d=ta(a.end_date,h);return o===a.start_date&&d===a.end_date?a:{...a,start_date:o,end_date:d}})},[h,n.start_date,n.end_date]);const E=Qt(),f=p.useMemo(()=>Xa(n.formula,!0),[n.formula,E]),[w,D]=p.useState(!1),I=p.useMemo(()=>lr({universe:n.indexes,formula:n.formula,capital:n.starting_capital,stocks:n.entry_rank,exit:n.exit_rank,fundamentals:!0}),[n.indexes,n.formula,n.starting_capital,n.entry_rank,n.exit_rank,E]),S=n.start_date&&n.end_date&&n.start_date>=n.end_date?"Start date must be before the end date.":"",F=a=>w?I[a]:void 0,U=la(n),[B,u]=p.useState("backtest"),[T,N]=p.useState(""),[x,L]=p.useState(null),[G,Z]=p.useState([]),[r,i]=p.useState([]),[c,y]=p.useState([]),[C,O]=p.useState(!1),[A,z]=p.useState(!1),[W,q]=p.useState(null),[g,K]=p.useState(null),[Da,St]=p.useState(null),[_e,Se]=p.useState([]),[ae,Ne]=p.useState([]),[re,je]=p.useState(null),[ue,Nt]=p.useState(!1),J=Qt(),Xe=J&&!J.unlimited?J.remaining??0:null,Te=Xe!==null&&Xe<=0,[Ze,Ce]=p.useState(!1),[et,Le]=p.useState(""),[$e,jt]=p.useState([{value:"__new__",label:"Add New Portfolio",parentId:""}]),[Ct,$t]=p.useState(""),[ee,tt]=p.useState("__new__"),[at,Me]=p.useState(""),[Pa,Et]=p.useState(!1),[Ae,Rt]=p.useState([{value:"paper_trade",label:"Virtual Portfolio",brokerType:"paper",isLoggedIn:!0}]),[Ee,rt]=p.useState("paper_trade"),[Dt,Pt]=p.useState(!1);function st(a,o,d){q({id:Date.now(),message:o,variant:a,title:d})}function Fe(a){st("success",a)}function H(a){st("error",a)}p.useEffect(()=>{(async()=>{try{const[o,d]=await Promise.all([fetch(`${X}/indexes`),fetch(`${X}/sectors`)]),[b,_]=await Promise.all([o.json(),d.json()]);if(o.ok){const j=Array.isArray(b)?b:(b==null?void 0:b.items)||[],k=ka(j);Z(k),i(l=>l.length?l:k.filter(v=>ja.has(v.value)).map(v=>({...v,label:ct(v.value)})))}try{const j=await fetch(`${X}/universes`);if(j.ok){const k=await j.json(),l=Array.isArray(k)?k:(k==null?void 0:k.items)||[],v=ka(l).map(M=>({...M,label:ct(M.value)}));v.length&&i(v)}}catch{}if(d.ok){const j=Array.isArray(_)?_:(_==null?void 0:_.items)||[];y(ys(j))}}catch{}})()},[]),p.useEffect(()=>{var o;const a=(o=s.state)==null?void 0:o.fromEodScore;!a||t||(m({...R,...a}),K(null),Se([]),q({id:Date.now(),variant:"info",message:"Filled from EOD Score. Set rebalance, regime filter and the rest, then run the backtest and invest."}),window.history.replaceState({...window.history.state,usr:null},""))},[]),p.useEffect(()=>{if(!t)return;let a=!0;return(async()=>{try{q(null);const d=await ce(`${X}/portfolio_settings/${encodeURIComponent(t)}`),b=await d.json().catch(()=>({}));if(!d.ok)throw new Error((b==null?void 0:b.detail)||"Unable to load portfolio settings.");if(!a)return;m(ks(b)),K(null),Se([]),Ne([]),je(null),Ce(!1),Le(""),Re()}catch(d){if(!a)return;H(d instanceof Error?d.message:"Unable to load portfolio settings.")}})().catch(()=>{}),()=>{a=!1}},[t]),p.useEffect(()=>{let a=!0;if(!Ze)return()=>{a=!1};const o=async()=>{try{Et(!0);const b=await ce(`${X}/get_portfolio`),_=await b.json().catch(()=>[]);if(!b.ok)throw new Error("Failed to load portfolios.");if(!a)return;const k=(Array.isArray(_)?_:Array.isArray(_==null?void 0:_.items)?_.items:[]).map(v=>{const M=String((v==null?void 0:v._id)||"").trim(),Q=String((v==null?void 0:v.name)||"").trim();return M&&Q?{value:M,label:Q,parentId:String((v==null?void 0:v.parent_id)||"")}:null}).filter(v=>!!v),l=Array.from(new Map(k.map(v=>[v.value,v])).values());jt([{value:"__new__",label:"Add New Portfolio",parentId:""},...l])}catch{if(!a)return;jt([{value:"__new__",label:"Add New Portfolio",parentId:""}])}finally{a&&Et(!1)}},d=async()=>{try{Pt(!0);const b=ga?await fetch(`${ps}/broker-configurations?broker_type=live`):new Response("{}"),_=await b.json().catch(()=>({}));if(!b.ok)throw new Error("Failed to load brokers.");if(!a)return;const j=(Array.isArray(_==null?void 0:_.records)?_.records:[]).filter(k=>String((k==null?void 0:k.user_id)||"")===us).map(k=>{const l=String((k==null?void 0:k.name)||(k==null?void 0:k.broker_name)||"Broker").trim(),v=!!(k!=null&&k.is_logged_in)&&!(k!=null&&k.session_expired);return{value:String((k==null?void 0:k._id)||""),label:`${l} (${v?"Logged In":"Not Logged In"})`,brokerType:"live",isLoggedIn:v}}).filter(k=>k.value);Rt([{value:"paper_trade",label:"Virtual Portfolio",brokerType:"paper",isLoggedIn:!0},...ga?j:[]])}catch{if(!a)return;Rt([{value:"paper_trade",label:"Virtual Portfolio",brokerType:"paper",isLoggedIn:!0}])}finally{a&&Pt(!1)}};return o(),d(),()=>{a=!1}},[Ze]),p.useEffect(()=>{if(ee!=="__new__"){const a=$e.find(o=>o.value===ee);Me((a==null?void 0:a.label)||"")}},[$e,ee]),p.useEffect(()=>{Ae.some(a=>a.value===Ee)||rt("paper_trade")},[Ae,Ee]);const It=(g==null?void 0:g.benchmark_index)||n.benchmark_index||n.regime_filter_indexes,[Oe,nt]=p.useState(""),qe=Oe||It,Ue=((Vt=G.find(a=>a.value===qe))==null?void 0:Vt.label)??qe.replace(/_/g," ").toUpperCase(),[ot,Ia]=p.useState({}),[Ba,Bt]=p.useState(!1);p.useEffect(()=>{nt("")},[g]);const se=p.useMemo(()=>{var a;return(a=g==null?void 0:g.daily_equity_json)!=null&&a.length?g.daily_equity_json:g==null?void 0:g.equity_curve_json},[g==null?void 0:g.daily_equity_json,g==null?void 0:g.equity_curve_json]),me=p.useMemo(()=>{const a=Oe?ot[Oe]:void 0;if(!se||!(a!=null&&a.length))return se;let o=-1;return se.map(d=>{for(;o+1<a.length&&a[o+1].date<=d.date.slice(0,10);)o+=1;return o>=0?{...d,index:a[o].close}:d})},[se,Oe,ot]),za=async a=>{var o,d,b,_,j;if(!(!a||a===qe)){if(a===It){nt("");return}if(!ot[a]){const k=(d=(o=se==null?void 0:se[0])==null?void 0:o.date)==null?void 0:d.slice(0,10),l=(_=(b=se==null?void 0:se[se.length-1])==null?void 0:b.date)==null?void 0:_.slice(0,10);if(!k||!l)return;Bt(!0);try{const v=await fetch(`${X}/index_closes?index=${encodeURIComponent(a)}&from=${k}&to=${l}`),M=await v.json().catch(()=>({}));if(!v.ok||!((j=M==null?void 0:M.items)!=null&&j.length))throw new Error("No price data for this index.");Ia(Q=>({...Q,[a]:M.items}))}catch(v){H(v instanceof Error?v.message:"Unable to load this benchmark.");return}finally{Bt(!1)}}nt(a)}},zt=p.useMemo(()=>Ar(g==null?void 0:g.monthly_roi,g==null?void 0:g.monthly_final_json,Number(n.starting_capital||0)),[g==null?void 0:g.monthly_roi,g==null?void 0:g.monthly_final_json,n.starting_capital]),Tt=p.useMemo(()=>Fr(me),[me]),Ta=p.useMemo(()=>Or(me,Number(n.starting_capital||0)),[me,n.starting_capital]),Lt=p.useMemo(()=>qr(me),[me]),ye=p.useMemo(()=>Ur(Lt),[Lt]),Mt=(a,o)=>{m(d=>({...d,[a]:o}))},[La,At]=p.useState([]),[Ma,Ft]=p.useState(!1),[ge,it]=p.useState(null),Ot=async()=>{Ft(!0);try{const a=await ce(`${X}/backtest_history`),o=await a.json().catch(()=>({}));if(!a.ok)throw new Error((o==null?void 0:o.detail)||"Unable to load history.");At(Array.isArray(o==null?void 0:o.items)?o.items:[])}catch(a){H(a instanceof Error?a.message:"Unable to load history.")}finally{Ft(!1)}},Aa=()=>{u("history"),Ot()},Fa=async(a,o)=>{try{const d=(o==null?void 0:o.metrics)||{};await ce(`${X}/backtest_history`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({form:a,result:o,summary:{total_return:d.total_return??null,cagr:d.gagr??null,win_rate:d.win_rate_percent??null,final_capital:d.final_capital??null}})})}catch{}},lt=async(a,o=!0)=>{const d={...R,...a.form};let b=null;if(o&&a.has_result)try{const _=await ce(`${X}/backtest_history/${encodeURIComponent(a.id)}`),j=await _.json().catch(()=>({}));if(!_.ok)throw new Error((j==null?void 0:j.detail)||"Unable to load this backtest.");b=(j==null?void 0:j.result)||null}catch(_){H(_ instanceof Error?_.message:"Unable to load this backtest."),Ot();return}m(d),K(b),St(b?d:null),Se([]),Ne([]),je(null),D(!1),it(null),u("backtest"),window.scrollTo({top:0,behavior:"smooth"}),st("info",b?"Saved result from your history. No credit used. Change anything and run again to use a new credit.":"Filled from your history. Run the backtest to see the result.")},Oa=async a=>{const o=await ce(`${X}/backtest_history/${encodeURIComponent(a.id)}`,{method:"DELETE"}).catch(()=>null);o!=null&&o.ok?At(d=>d.filter(b=>b.id!==a.id)):H("Unable to delete this history item.")},qa=()=>{u("backtest"),m(R),q(null),K(null),Se([]),Ne([]),je(null),Ce(!1),Le(""),Re()},qt=async()=>{u("score"),D(!0);const a=ra(n.stock_rollover?I:{...I,exit:void 0});if(a){H(a);return}if(f){H(`Scoring formula: ${f}`);return}if(U){H(U);return}O(!0),q(null);try{const o=await ce(`${X}/eod_scoring`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(bt(n))}),d=await o.json().catch(()=>({}));if(!o.ok)throw new Error((d==null?void 0:d.detail)||"Unable to fetch score.");const b=d.stocks_scored||[];Se(Ss(b)),N(JSON.stringify(bt(n))),L({sectors:n.sectors,stock_rollover:n.stock_rollover,price_filter_status:n.price_filter_status,stock_price_min:n.stock_price_min,stock_price_max:n.stock_price_max});const _=Number(n.starting_capital||0),j=Number(n.entry_rank||0);if(b.length>0&&_>0&&j>0){const{portfolio:k,summary:l}=ws(b,_,j,n.reuse_leftover_cash,n.stock_rollover?Number(n.exit_rank||0):0);Ne(k),je(l)}else Ne([]),je(null);Fe("Score fetched successfully.")}catch(o){H(o instanceof Error?o.message:"Unable to fetch score.")}finally{O(!1)}},Re=()=>{tt("__new__"),$t(""),Me(""),rt("paper_trade")},Ua=()=>{if(!n.strategy_name.trim()){H("Strategy Name is required.");return}q(null),Le(n.strategy_name),Re(),Ce(!0)},Ut=()=>{ue||(Ce(!1),Re())},Wt=a=>{var o,d;return((o=r.find(b=>b.value===a))==null?void 0:o.label)??((d=G.find(b=>b.value===a))==null?void 0:d.label)??ct(a)},Ht=ae.length||Number(n.entry_rank||0),Wa=e.jsxs(e.Fragment,{children:[ae.length>0&&re?e.jsx("div",{className:"scanner-col-12",children:e.jsx(gr,{summary:re,picks:ae,topN:Ht,reuseLeftoverCash:n.reuse_leftover_cash})}):null,ae.length>0?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"scanner-col-12",children:e.jsx(hr,{picks:ae,totalCapital:Number((re==null?void 0:re.total_capital)||0),topScore:_e.reduce((a,o)=>Math.max(a,o.score),0),universeLabel:Wt})}),e.jsx("div",{className:"scanner-col-12",children:e.jsx(xr,{picks:ae,stocks:_e,topN:ae.length,leftover:Number((re==null?void 0:re.remaining_capital)||0),rollover:n.stock_rollover})})]}):null,_e.length>0?e.jsx("div",{className:"scanner-col-12",children:e.jsx(br,{stocks:_e,topN:Ht,universeLabel:Wt,picked:new Set(ae.filter(a=>a.qty>0).map(a=>a.symbol))})}):null]}),Yt=async()=>{const a=$e.find(j=>j.value===ee),o=ee==="__new__"?at.trim():String((a==null?void 0:a.label)||"").trim(),d=ee==="__new__"?"":String((a==null?void 0:a.value)||"").trim(),b=et.trim(),_=Ae.find(j=>j.value===Ee);if(!o){H("Portfolio Name is required.");return}if(!b){H("Strategy Name is required.");return}if(!_){H("Broker is required.");return}Nt(!0),q(null);try{const k={portfolio_settings:{...n,...x,strategy_name:b,portfolio_name:o,portfolio_id:d,parent_portfolio_id:ee==="__new__"?Ct:"",starting_capital:Number(n.starting_capital||0),rebalance_date:String(n.rebalance_date||10),uncorrelated_asset_allocation:Number(n.uncorrelated_asset_allocation||0),entry_rank:Number(n.entry_rank||0),exit_rank:Number(n.exit_rank||0),score_date:Je(),broker:_.brokerType==="live"?_.value:"",broker_id:_.brokerType==="live"?_.value:"",broker_type:_.brokerType,broker_name:_.label},invest_stock_data:ae.map(M=>M.qty>0?M:{...M,skip_reason:fr(M.last_price,M.Investment,Number((re==null?void 0:re.remaining_capital)||0),n.stock_rollover)})},l=await ce(`${X}/save_portfolio`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)}),v=await l.json().catch(()=>({}));if(!l.ok)throw new Error((v==null?void 0:v.detail)||"Unable to invest.");v.status==="success"&&(Fe("Invested successfully."),Ce(!1),Re())}catch(j){H(j instanceof Error?j.message:"Unable to invest.")}finally{Nt(!1)}},Ha=()=>{u("score"),!C&&(!_e.length||T!==JSON.stringify(bt(n)))&&qt()},Ya=async()=>{u("backtest"),D(!0);const a=ra(I);if(a){H(a);return}if(S){H(S);return}if(f){H(`Scoring formula: ${f}`);return}if(U){H(U);return}z(!0),q(null);try{const o=await ce(`${X}/run_backtest`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(vs(n))}),d=await o.json().catch(()=>({}));if(!o.ok)throw rr(),new Error((d==null?void 0:d.detail)||"Unable to fetch backtest.");sr(d==null?void 0:d.credits),K(d),St(n),Fa(n,d),Fe("Backtest fetched successfully.")}catch(o){K(null),H(o instanceof Error?o.message:"Unable to fetch backtest.")}finally{z(!1)}},Ga=()=>{if(!g){H("Run backtest first to download the report.");return}const a=Da??n,o=(M,Q)=>{var ke;return((ke=M.find(Va=>Va.value===Q))==null?void 0:ke.label)??Q},d=M=>{var Q;return((Q=G.find(ke=>ke.value===M))==null?void 0:Q.label)??M.replace(/_/g," ").toUpperCase()},b=M=>`₹${Number(M||0).toLocaleString("en-IN")}`,_=[["Strategy name",a.strategy_name||"-"],["Backtest period",`${a.start_date} to ${a.end_date}`],["Starting capital",b(a.starting_capital)],["Stock universe",a.indexes.map(M=>{var Q;return((Q=r.find(ke=>ke.value===M))==null?void 0:Q.label)??M}).join(", ")||"-"],["Stock price filter",ca(a)],["Stock rollover",a.stock_rollover?"On: a stock too expensive for its share is replaced by the next ranked one":"Off"],["Stocks to hold (entry rank)",`Top ${a.entry_rank}`],["Exit rank",`Sell when rank drops below ${a.exit_rank}`],["Position sizing",o(ba,a.position_sizing)],["Rebalance",`${o(ha,a.rebalance_frequency)}, ${["monthly","bi-monthly","quarterly"].includes(a.rebalance_frequency)&&/^\d+$/.test(String(a.rebalance_date))?`on day ${a.rebalance_date} of the month`:`rebalance day ${a.rebalance_date}`} · if that day is a holiday: ${o(xa,a.alternative_rebalance_day)}`],["Scoring formula",er(a.formula)],["Market regime filter",a.regime_filter_status?`On · ${bs(a)} on ${d(a.regime_filter_indexes)} · weak market: ${o(_a,a.regime_filter_action)}`:"Off"],["Hedge asset on regime exit",a.regime_filter_status&&a.uncorrelated_asset_status?`On · ${o(ya,a.uncorrelated_asset_type)} · ${a.uncorrelated_asset_allocation}% of the exit money${a.gold_at_start?" · bought on day 1 if the market starts weak":" · bought on the first rebalance date if the market starts weak"}`:"Off"],["Stop loss","Off"],["Reuse leftover cash",a.reuse_leftover_cash?"Yes":"No"],["Brokerage and taxes","Not included"],["Benchmark index",Ue]],j=ds({strategyName:a.strategy_name,benchmark:Ue,startingCapital:Number(a.starting_capital||0),settings:_,daily:me||[],metrics:g.metrics||{},closedTrades:g.closed_trades_json||[],transactions:g.trade_history||[],equityDetails:g.equity_details||[],regimeEvents:g.regime_events||[],stoplossEvents:g.stoploss_events||[],monthlyMtm:Tt,monthlyRealized:zt}),k=new Blob([j],{type:"application/vnd.ms-excel;charset=utf-8;"}),l=URL.createObjectURL(k),v=document.createElement("a");v.href=l,v.download=`${(a.strategy_name||"scanner").replace(/[\\/:*?"<>|]+/g,"-")} - backtest report.xls`,document.body.appendChild(v),v.click(),document.body.removeChild(v),URL.revokeObjectURL(l),Fe("Backtest report downloaded successfully.")},Gt=(a,o,d)=>{const b=a.regime_filter_status&&a.uncorrelated_asset_status,_=la(a),j=l=>d?void 0:F(l),k=w&&!d;return e.jsx("fieldset",{disabled:d,className:"m-0 min-w-0 border-0 p-0",children:e.jsxs("section",{className:"sbt-form overflow-hidden rounded-2xl border border-border bg-card shadow-theme-xs",children:[e.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-border bg-gradient-to-r from-primary/10 via-transparent to-transparent px-5 py-4 sm:px-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_20px_-8px_rgb(var(--nx-primary-rgb)/0.8)]",children:e.jsx(sa,{className:"size-5","aria-hidden":"true"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-heading text-base font-bold text-heading",children:"Backtest Setup"}),e.jsx("p",{className:"text-xs text-muted",children:"Define the universe, ranking rules and risk controls, then score or run the backtest."})]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs",children:[e.jsx("span",{className:"rounded-full border border-border bg-surface px-3 py-1 font-medium text-body",children:a.indexes.length?`${a.indexes.length} index${a.indexes.length>1?"es":""}`:"No index"}),e.jsxs("span",{className:"rounded-full border border-border bg-surface px-3 py-1 font-medium text-body",children:[a.start_date||"--"," → ",a.end_date||"--"]})]})]}),e.jsxs("div",{className:"grid gap-4 p-4 sm:p-6 lg:grid-cols-2",children:[e.jsxs(xe,{icon:Pr,title:"Strategy",hint:"Name, period and capital",children:[e.jsx(Y,{label:"Strategy Name",required:!0,className:"sm:col-span-2",children:e.jsx("input",{className:te,placeholder:"e.g. Momentum Top 20",value:a.strategy_name,onChange:l=>o("strategy_name",l.target.value)})}),e.jsx(Y,{label:"Start Date",required:!0,children:e.jsx(ea,{className:`${te} text-left`,value:a.start_date,min:h.min,max:(a.end_date&&h.max?a.end_date<h.max?a.end_date:h.max:a.end_date||h.max)||void 0,onChange:l=>o("start_date",l),placeholder:"Pick start date"})}),e.jsx(Y,{label:"End Date",required:!0,error:k&&S||void 0,children:e.jsx(ea,{className:`${te} text-left`,value:a.end_date,min:(a.start_date&&h.min?a.start_date>h.min?a.start_date:h.min:a.start_date||h.min)||void 0,max:h.max,onChange:l=>o("end_date",l),placeholder:"Pick end date"})}),e.jsx(Y,{label:"Starting Capital",required:!0,className:"sm:col-span-2",prefix:"₹",error:j("capital"),children:e.jsx("input",{className:`${te} pl-8`,inputMode:"decimal",placeholder:"e.g. 500000",value:a.starting_capital,onChange:l=>o("starting_capital",cr(l.target.value))})})]}),e.jsxs(xe,{icon:tr,title:"Stock Universe",hint:"Which stocks are eligible",children:[e.jsx("div",{className:"sbt-multi",children:e.jsx(Ns,{label:"Universe",error:j("universe"),options:r,value:a.indexes,onChange:l=>o("indexes",l)})}),e.jsx("div",{children:e.jsx(dr,{label:"Sector",options:c,value:a.sectors,placeholder:"All sectors",onChange:l=>o("sectors",l)})}),e.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:col-span-2",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Price Filter",e.jsx(fe,{label:"Price Filter"})]}),e.jsx("p",{className:"text-xs text-muted",children:"Only buy stocks in this price range. A stock you hold is sold only by Exit Rank."})]}),e.jsx(dt,{checked:a.price_filter_status,onChange:l=>o("price_filter_status",l),label:"Price filter"})]}),e.jsx(Y,{label:"Min Price",required:a.price_filter_status,prefix:"₹",children:e.jsx("input",{className:`${te} pl-8`,inputMode:"decimal",value:a.stock_price_min,onChange:l=>o("stock_price_min",l.target.value),disabled:!a.price_filter_status})}),e.jsx(Y,{label:"Max Price",required:a.price_filter_status,prefix:"₹",children:e.jsx("input",{className:`${te} pl-8`,inputMode:"decimal",value:a.stock_price_max,onChange:l=>o("stock_price_max",l.target.value),disabled:!a.price_filter_status})}),a.price_filter_status?e.jsx("p",{className:`text-xs sm:col-span-2 ${_?"font-medium text-red-600 dark:text-red-400":"text-muted"}`,children:_||`Stocks priced ${ca(a)}. 0 means no limit on that side.`}):null]}),e.jsxs(xe,{icon:_r,title:"Portfolio Rules",hint:"Ranking and sizing",children:[e.jsx(Y,{label:"No. of Stocks in Portfolio",required:!0,error:j("stocks"),children:e.jsx("input",{className:te,inputMode:"numeric",placeholder:"e.g. 10",value:a.entry_rank,onChange:l=>o("entry_rank",aa(l.target.value))})}),e.jsx(Y,{label:"Exit Rank",required:!0,error:j("exit"),children:e.jsx("input",{className:te,inputMode:"numeric",placeholder:"e.g. 25",value:a.exit_rank,onChange:l=>o("exit_rank",aa(l.target.value))})}),e.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:self-end",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Stock Rollover",e.jsx(fe,{label:"Stock Rollover"})]}),e.jsx("p",{className:"text-xs text-muted",children:"If a stock costs more than its share of capital, pick the next ranked stock instead (up to Exit Rank)."})]}),e.jsx(dt,{checked:a.stock_rollover,onChange:l=>o("stock_rollover",l),label:"Stock rollover"})]}),e.jsx(Y,{label:"Position Sizing",required:!0,children:e.jsx(ie,{...de,options:ba,value:a.position_sizing,onChange:l=>o("position_sizing",l)})})]}),e.jsxs(xe,{icon:Vr,title:"Rebalancing",hint:"When the portfolio is reshuffled",children:[e.jsx(Y,{label:"Rebalance Frequency",required:!0,children:e.jsx(ie,{...de,options:ha,value:a.rebalance_frequency,onChange:l=>o("rebalance_frequency",l)})}),e.jsx(Y,{label:"Rebalance Date",required:!0,children:e.jsx("input",{className:te,value:a.rebalance_date,onChange:l=>o("rebalance_date",l.target.value)})}),e.jsx(Y,{label:"Alternative Rebalance Day",required:!0,className:"sm:col-span-2",children:e.jsx(ie,{...de,options:xa,value:a.alternative_rebalance_day,onChange:l=>o("alternative_rebalance_day",l)})})]}),null,e.jsxs(xe,{icon:ar,title:"Regime Filter",hint:"Step aside when the market turns",toggle:{checked:a.regime_filter_status,onChange:l=>o("regime_filter_status",l),label:"Regime filter"},children:[e.jsx(Y,{label:"Indicator",required:!0,children:e.jsx(ie,{...de,options:kt,value:a.regime_indicator,onChange:l=>{o("regime_indicator",l),o("regime_params",vt(l,a.regime_timeframe))},disabled:!a.regime_filter_status})}),e.jsx(Y,{label:"Timeframe",required:!0,children:e.jsx(ie,{...de,options:xs,value:a.regime_timeframe,onChange:l=>{o("regime_timeframe",l),o("regime_params",vt(a.regime_indicator,l))},disabled:!a.regime_filter_status})}),Qe(a.regime_indicator).fields.map(l=>e.jsx(Y,{label:l.label,required:!0,children:e.jsx("input",{className:te,inputMode:"decimal",placeholder:l.value,value:a.regime_params[l.key]??"",onChange:v=>o("regime_params",{...a.regime_params,[l.key]:v.target.value}),disabled:!a.regime_filter_status})},l.key)),e.jsxs("div",{className:"grid gap-3 sm:col-span-2 sm:grid-cols-2",children:[e.jsx(Y,{label:"Filter Action",required:!0,children:e.jsx(ie,{...de,options:_a,value:a.regime_filter_action,onChange:l=>o("regime_filter_action",l),disabled:!a.regime_filter_status})}),e.jsx(Y,{label:"Regime Index",required:!0,children:e.jsx(ie,{...de,options:G,value:a.regime_filter_indexes,onChange:l=>o("regime_filter_indexes",l),disabled:!a.regime_filter_status})})]})]}),e.jsxs(xe,{icon:da,title:"Uncorrelated Asset",hint:"Park part of the capital outside equities",toggle:{checked:b,onChange:l=>o("uncorrelated_asset_status",l),label:"Uncorrelated asset",disabled:!a.regime_filter_status},children:[e.jsx(Y,{label:"Asset Type",required:!0,children:e.jsx(ie,{...de,options:ya,value:a.uncorrelated_asset_type,onChange:l=>o("uncorrelated_asset_type",l),disabled:!b})}),e.jsx(Y,{label:"Allocation",required:!0,suffix:"%",children:e.jsx("input",{className:`${te} pr-8`,inputMode:"decimal",value:a.uncorrelated_asset_allocation,onChange:l=>o("uncorrelated_asset_allocation",l.target.value),disabled:!b})}),e.jsxs("div",{className:`flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:col-span-2 ${b?"":"pointer-events-none opacity-50"}`,children:[e.jsxs("div",{children:[e.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Buy on the first day if the market starts weak",e.jsx(fe,{label:"Buy on the first day if the market starts weak"})]}),e.jsx("p",{className:"text-xs text-muted",children:"Only when the backtest begins in a weak market and nothing is held yet. On: buy on day 1. Off: wait for the first rebalance date and buy then, if the market is still weak. Once stocks are held, rebalancing works as usual."})]}),e.jsx(dt,{checked:a.gold_at_start,onChange:l=>o("gold_at_start",l),label:"Buy on the first day if the market starts weak"})]})]}),null,e.jsx(xe,{icon:Kr,title:"Scoring Formula",hint:"How each stock is ranked on every rebalance",className:"lg:col-span-2",children:e.jsxs("div",{className:"sm:col-span-2",children:[e.jsx(pr,{value:a.formula,fundamentals:!0,showEmpty:k,onChange:l=>o("formula",l)}),j("formula")?e.jsx("p",{role:"alert",className:"mt-1.5 text-[12px] font-medium text-red-600 dark:text-red-400",children:j("formula")}):null]})})]}),!d&&B!=="history"?Gr.createPortal(e.jsx("footer",{"data-fixed-bottom-bar":!0,className:"fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 shadow-[0_-10px_30px_-18px_rgba(1,19,22,0.35)] backdrop-blur",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6",children:[k&&f?e.jsxs("p",{className:"inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400",children:[e.jsx(ur,{className:"size-4 shrink-0","aria-hidden":"true"})," Fix the scoring formula to run: ",f]}):e.jsxs("p",{className:"text-xs text-muted",children:["Fields marked ",e.jsx("span",{className:"font-semibold text-red-500",children:"*"})," are required."]}),e.jsx("div",{className:"flex flex-wrap items-center gap-2",children:B==="score"?e.jsxs("button",{type:"button",onClick:Ua,disabled:ue||C||!ae.length,title:ae.length?void 0:"Get a score first",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60",children:[e.jsx(yr,{className:"size-4","aria-hidden":"true"}),ue?"Saving...":"Add to Virtual Portfolio"]}):e.jsxs(e.Fragment,{children:[J?e.jsxs("span",{className:`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-semibold ${J.unlimited?"border-border text-muted":Te?"border-red-500/40 bg-red-500/[0.06] text-red-600 dark:text-red-400":"border-primary/30 bg-primary/[0.06] text-primary"}`,title:J.unlimited?"Admin: backtests are not limited":J.credit_mode==="one_time"?"1 credit per backtest · one-time credits, no daily reset":`1 credit per backtest · resets at ${Xt(J.resets_at??void 0)}`,children:[e.jsx(da,{className:"size-4","aria-hidden":"true"}),J.unlimited?"Unlimited backtests":Te?J.credit_mode==="one_time"?"No credits left · contact your admin":`No credits left today · resets ${Xt(J.resets_at??void 0)}`:`${Xe}/${J.daily_limit} backtests left${J.credit_mode==="one_time"?"":" today"}`]}):null,e.jsxs("button",{type:"button",onClick:qa,className:"inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",children:[e.jsx(mr,{className:"size-4","aria-hidden":"true"})," Clear"]}),e.jsxs("button",{type:"button",onClick:qt,disabled:C||!!_,title:_||void 0,className:"inline-flex h-10 items-center gap-2 rounded-lg border border-primary bg-primary/10 px-4 text-sm font-semibold text-primary transition hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-60",children:[C?e.jsx(ft,{className:"size-4 animate-spin","aria-hidden":"true"}):e.jsx(na,{className:"size-4","aria-hidden":"true"}),C?"Scoring…":"Score"]}),e.jsxs("button",{type:"button",onClick:Ya,disabled:A||!!_||Te,title:_||(Te?(J==null?void 0:J.credit_mode)==="one_time"?"Your backtest credits are used up.":"Today's backtest credits are used up — they reset at 12:00 AM IST.":void 0),className:"inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60",children:[A?e.jsx(ft,{className:"size-4 animate-spin","aria-hidden":"true"}):e.jsx(_t,{className:"size-4","aria-hidden":"true"}),A?"Running…":"Run Backtest"]})]})})]})}),document.body):null]})})};return e.jsxs(e.Fragment,{children:[e.jsx(Za,{title:"FinEdge Scanner | Backtest",description:"Sigma backtest page clone in React"}),e.jsx("style",{children:Cs}),e.jsx("style",{children:js}),e.jsx(or,{toast:W,onClose:()=>q(null)}),e.jsxs("div",{className:"scanner-backtest-page",children:[e.jsx(nr,{pageTitle:"Backtest"}),e.jsxs("div",{className:"scanner-grid",children:[e.jsx("div",{className:"scanner-col-12",children:e.jsxs("div",{role:"tablist","aria-label":"Backtest pages",className:"flex flex-wrap items-center gap-1 border-b border-border",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":B!=="history",className:Ye(B!=="history"),onClick:()=>u("backtest"),children:[e.jsx(sa,{className:"size-4","aria-hidden":"true"})," Backtest"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":B==="history",className:Ye(B==="history"),onClick:Aa,children:[e.jsx($a,{className:"size-4","aria-hidden":"true"})," History"]})]})}),B!=="history"?e.jsx("div",{className:"scanner-col-12",children:Gt(n,Mt,!1)}):null,B!=="history"?e.jsx("div",{className:"scanner-col-12",children:e.jsxs("div",{role:"tablist","aria-label":"Results",className:"flex flex-wrap items-center gap-1 border-b border-border",children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":B==="backtest",className:Ye(B==="backtest"),onClick:()=>u("backtest"),children:[e.jsx(Ke,{className:"size-4","aria-hidden":"true"})," Backtest Result"]}),e.jsxs("button",{type:"button",role:"tab","aria-selected":B==="score",className:Ye(B==="score"),onClick:Ha,children:[e.jsx(na,{className:"size-4","aria-hidden":"true"})," Score"]})]})}):null,B==="history"?e.jsx("div",{className:"scanner-col-12",children:e.jsx(ss,{rows:La,loading:Ma,onView:it,onRender:a=>void lt(a,!1),onBacktest:a=>void lt(a,!0),onDelete:a=>void Oa(a)})}):null,B==="backtest"&&!g?e.jsx("div",{className:"scanner-col-12",children:e.jsx(wa,{busy:A,title:A?"Running backtest…":"No backtest result yet",hint:A?"This can take a little while.":"Set up your strategy above and click Run Backtest."})}):null,B==="backtest"&&g?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"scanner-col-12",children:[Number((Kt=g.metrics)==null?void 0:Kt.total_charges)>0?e.jsxs("div",{className:"rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-body",children:[e.jsxs("p",{children:["Brokerage, taxes and slippage paid:"," ",e.jsx("b",{className:"tabular-nums text-heading",children:fa(g.metrics.total_charges)})," ","— already taken out of the results below."]}),e.jsx("p",{className:"mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted",children:hs.map(([a,o])=>{var b;const d=(b=g.metrics.charges_breakdown)==null?void 0:b[a];return d?e.jsxs("span",{children:[o," ",e.jsx("b",{className:"tabular-nums text-body",children:fa(d)})]},a):null})})]}):null,g.fundamentals?(()=>{const a=g.fundamentals;return e.jsxs("div",{role:"note",className:"mb-3 rounded-lg border border-primary/25 bg-primary/[0.06] px-4 py-2.5 text-[12.5px] text-body",children:[e.jsx("b",{className:"text-heading",children:"Fundamentals used:"})," ",a.measures.join(", "),". Data from ",a.first_snapshot," to ",a.last_snapshot," (month-end snapshots). ",a.note]})})():null,e.jsx(Dr,{metrics:g.metrics??{},strategyName:n.strategy_name,startDate:n.start_date,endDate:n.end_date,universes:n.indexes.map(a=>{var o;return((o=r.find(d=>d.value===a))==null?void 0:o.label)??a}),maxDrawdownPct:Math.abs(Number((ye==null?void 0:ye.drawdown_pct)??0)),maxDrawdownDate:String((ye==null?void 0:ye.date)??""),onDownload:Ga})]}),e.jsx("div",{className:"scanner-col-12",children:e.jsx(Hr,{realized:zt,mtm:Tt})}),e.jsx(Yr,{chartKey:String(ia(g)),dailyEquity:me,startingCapital:Number(n.starting_capital||0),benchmarkLabel:Ue,benchmark:{value:qe,options:G,onChange:za,loading:Ba},className:"scanner-col-12"},ia(g)),e.jsx("div",{className:"scanner-col-12",children:e.jsx(Br,{rows:Ta,benchmark:Ue})})]}):null,B==="score"?_e.length&&!C?Wa:e.jsx("div",{className:"scanner-col-12",children:e.jsx(wa,{busy:C,title:C?"Scoring stocks…":"No score yet",hint:C?"Ranking stocks with your current configuration.":U||"Click Score to rank stocks with your current configuration."})}):null]})]}),e.jsx(Zt,{isOpen:!!ge,onClose:()=>it(null),className:"m-4 w-full max-w-[1100px] max-h-[90vh] overflow-y-auto p-0",children:ge?e.jsxs("div",{className:"scanner-backtest-page",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3 border-b border-border px-5 py-3",children:[e.jsx("h3",{className:"font-heading text-base font-bold text-heading",children:ge.name||"Backtest setup"}),e.jsxs("button",{type:"button",onClick:()=>void lt(ge,!!ge.has_result),className:"mr-8 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[13px] font-semibold text-white transition hover:bg-primary-dark",children:[ge.has_result?e.jsx(_t,{className:"size-3.5","aria-hidden":"true"}):e.jsx(Ke,{className:"size-3.5","aria-hidden":"true"})," ",ge.has_result?"Backtest":"Render"]})]}),e.jsx("div",{className:"p-3",children:Gt({...R,...ge.form},Mt,!0)})]}):null}),e.jsxs(Zt,{isOpen:Ze,onClose:Ut,className:"m-4 w-full max-w-[560px] overflow-hidden p-0",children:[e.jsxs("div",{className:"border-b border-border bg-surface px-5 py-4",children:[e.jsx("h4",{className:"m-0 text-base font-bold text-heading",children:"Add to Virtual Portfolio"}),e.jsxs("p",{className:"m-0 mt-1 text-xs text-body",children:["Portfolio will be created at prices for ",e.jsx("strong",{className:"text-heading",children:Je()})]})]}),e.jsxs("div",{className:"bg-card px-5 py-5",children:[e.jsxs("div",{className:"mb-4",children:[e.jsxs("span",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Portfolio",e.jsx("span",{className:"text-red-500",children:"*"}),e.jsx(fe,{label:"Portfolio"})]}),e.jsx(Xr,{portfolios:$e.filter(a=>a.value!==Ge),selected:ee,newParentId:Ct,newName:at,onSelect:tt,onCreateUnder:a=>{ee!==Ge&&Me(""),$t(a),tt(Ge)},onNameChange:Me,disabled:ue}),Pa?e.jsx("p",{className:"mt-1.5 text-xs text-body",children:"Loading portfolios..."}):null]}),e.jsxs("div",{className:"mb-4",children:[e.jsxs("label",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Strategy Name",e.jsx("span",{className:"text-red-500",children:"*"}),e.jsx(fe,{label:"Strategy Name"})]}),e.jsx("input",{type:"text",className:te,placeholder:"Enter strategy name",value:et,onChange:a=>Le(a.target.value),onKeyDown:a=>{a.key==="Enter"&&Yt()},disabled:ue,autoFocus:ee!=="__new__"})]}),e.jsxs("div",{className:"mb-1",children:[e.jsxs("label",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Portfolio Type",e.jsx("span",{className:"text-red-500",children:"*"}),e.jsx(fe,{label:"Broker"})]}),e.jsx(ie,{...de,options:Ae,value:Ee,onChange:a=>rt(a),disabled:Dt,placeholder:"Select portfolio type"}),Dt?e.jsx("p",{className:"mt-1.5 text-xs text-body",children:"Loading portfolio types..."}):null]}),e.jsxs("div",{className:"mt-5 flex justify-end gap-3",children:[e.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[82px] items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",onClick:Ut,disabled:ue,children:"Cancel"}),e.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[120px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70",onClick:Yt,disabled:ue||!(ee==="__new__"?at.trim():String(((Jt=$e.find(a=>a.value===ee))==null?void 0:Jt.label)||"").trim())||!et.trim()||!Ee,children:ue?"Saving...":"Add to Virtual Portfolio"})]})]})]})]})}export{gn as default};
