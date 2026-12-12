import{i as ha,r as p,j as t,q as xa,m as fa,w as _a,a as ya,x as ka,P as va,k as Sa,A as wa,y as Dt,C as Xt,f as ze,v as Na,z as ja}from"./index-DyPQ9V0E.js";import{P as Ca}from"./PageBreadCrumb-BEMkLf_6.js";import{S as Ea}from"./StatusToast-DmzYQQEv.js";import{M as $a}from"./index-dRQdL1s3.js";import{D as It}from"./DateInput-B45o3H_I.js";import{S as ne}from"./Select-B4UjrNwI.js";import{M as Ra,F as Pa,C as Da,R as Ia}from"./FormulaInput-BdgfllGx.js";import{v as Fa,E as Ta,d as Ba,e as za,f as La,S as Ma,F as me,a as M,b as ee,I as ge,T as Je,L as Aa,g as oe,c as Oa,R as qa,C as Ft,B as Zt,u as Xe,s as Ua,t as Wa,r as Ya}from"./EodResults-C748thnW.js";import{g as Ga,P as Ha,T as Va}from"./portfolioTree-BIATMDCd.js";import{P as Tt}from"./plus-BE3KHVzD.js";import{C as Ka}from"./check-DeBTJHEU.js";import{T as Qa,B as Ja}from"./BacktestResultsOverview-BKASh6tg.js";import{D as Xa}from"./DailyReportTable-DK7DVItX.js";import{p as Za,a as er,b as tr,c as ar,w as rr,C as sr,R as nr,M as or,N as ir,r as Bt}from"./backtestCharts-BWC9L7an.js";import{p as lr,a as zt,b as ea}from"./priceFilter-DLIvH5Mm.js";import{r as cr}from"./index-xNkieKCF.js";import{C as Lt}from"./coins-CBPJbV2E.js";import{L as st}from"./loader-circle-BrUy-2Sz.js";import"./calendar-days-BHaz_h8k.js";import"./scale-Dt27gaPX.js";import"./shield-check-DTBTNtga.js";import"./list-checks-353MwhNU.js";import"./file-text-Dq0kQQzV.js";import"./arrow-right-B4M7G3zi.js";import"./info-BZK03pkk.js";import"./banknote-D13OMW7l.js";import"./trending-down-DWECUxw8.js";import"./trending-up-LnKGLOVW.js";import"./react-apexcharts.min-CTtuHlt4.js";/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dr=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],pr=ha("play",dr),Le="__new__";function mr({portfolios:e,selected:s,newParentId:r,newName:d,onSelect:m,onCreateUnder:u,onNameChange:h,disabled:x}){const[D,B]=p.useState(new Set),y=p.useMemo(()=>Ga(e),[e]),Y=s===Le,A=v=>B(C=>{const E=new Set(C);return E.delete(v)||E.add(v),E}),$=v=>{B(C=>new Set([...C].filter(E=>E!==v))),u(v)},k=v=>t.jsx("div",{className:"py-1 pl-1 pr-2",children:t.jsx("input",{type:"text",autoFocus:!0,value:d,disabled:x,onChange:C=>h(C.target.value),"aria-label":v?`New sub portfolio under ${v}`:"New portfolio name",placeholder:v?`Sub portfolio name under ${v}`:"Enter portfolio name",className:"h-9 w-full rounded-lg border border-primary bg-card px-3 text-sm text-heading outline-none ring-4 ring-primary/15 placeholder:text-muted"})}),O=v=>(y.get(v)??[]).map(C=>{const E=y.has(C.value),X=!D.has(C.value),V=s===C.value,n=Y&&r===C.value;return t.jsxs("li",{children:[t.jsxs("div",{className:`group flex items-center gap-1 rounded-lg pl-0.5 pr-1.5 transition ${V?"bg-primary/12":"hover:bg-primary/[0.06]"}`,children:[E?t.jsx("button",{type:"button",onClick:()=>A(C.value),"aria-expanded":X,"aria-label":`${X?"Collapse":"Expand"} ${C.label}`,className:"flex size-6 shrink-0 items-center justify-center rounded text-muted hover:text-primary",children:t.jsx(xa,{className:`size-4 transition-transform ${X?"rotate-90":""}`,"aria-hidden":"true"})}):t.jsx("span",{className:"size-6 shrink-0"}),t.jsxs("button",{type:"button",disabled:x,"aria-pressed":V,onClick:()=>m(C.value),className:`flex min-w-0 flex-1 items-center gap-2 py-2 text-left text-[13.5px] ${V?"font-semibold text-primary":"font-medium text-heading"}`,children:[t.jsx(Ha,{open:E&&X}),t.jsx("span",{className:"truncate",children:C.label}),V?t.jsx(Ka,{className:"size-4 shrink-0","aria-hidden":"true"}):null]}),t.jsxs("button",{type:"button",disabled:x,onClick:()=>$(C.value),title:`Add sub portfolio under ${C.label}`,className:"inline-flex h-6 shrink-0 items-center gap-1 rounded-md border border-border bg-card px-1.5 text-[11px] font-semibold text-muted transition hover:border-primary hover:text-primary",children:[t.jsx(Tt,{className:"size-3","aria-hidden":"true"})," Sub"]})]}),E&&X||n?t.jsxs("ul",{className:Va,children:[n?t.jsx("li",{children:k(C.label)}):null,X?O(C.value):null]}):null]},C.value)});return t.jsxs("div",{className:"overflow-hidden rounded-lg border border-border bg-card",children:[t.jsx("div",{className:"max-h-[230px] overflow-auto p-1.5 [scrollbar-width:thin]",children:e.length?t.jsx("ul",{children:O("")}):t.jsx("p",{className:"px-2 py-2 text-[12.5px] text-muted",children:"No portfolios yet."})}),t.jsx("div",{className:"border-t border-border bg-surface/60 p-1.5",children:Y&&!r?k(""):t.jsxs("button",{type:"button",disabled:x,onClick:()=>$(""),className:"flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-semibold text-primary transition hover:bg-primary/10",children:[t.jsx(Tt,{className:"size-4","aria-hidden":"true"})," New portfolio"]})})]})}const Me=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],_=e=>{if(e==null||e==="")return null;const s=Number(e);return Number.isFinite(s)?s:null},W=e=>{const s=String(e??"").trim();return/^\d{4}-\d{2}-\d{2}/.test(s)?s.slice(0,10):""},lt=e=>new Date(`${e}T00:00:00`),xe=e=>e?lt(e).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}):"",Ze=e=>e?lt(e).toLocaleDateString("en-GB",{weekday:"long"}):"",ur=e=>{const[s,r]=e.split("-");return`${Me[Number(r)-1]??r} ${s}`},Mt=e=>{const s=lt(e);return s.setDate(s.getDate()-(s.getDay()+6)%7),`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`},ue=(e,s)=>e>0?(s/e-1)*100:null,w=(e,s=2)=>e===null?null:Math.round(e*10**s)/10**s,At=e=>e===null?"":`${e>0?"+":""}${e.toFixed(2)}%`,fe=e=>{const s=String(e??"");return s.toLowerCase().startsWith("gold_bees")?"GOLD BEES (hedge)":s},gr={BUY_REBALANCE:"Buy · rebalance",SELL_REBALANCE:"Sell · rebalance (dropped below exit rank)",SELL_SIGNAL:"Sell · market regime exit",BUY_REENTER:"Buy · re-entry after regime exit",BUY_GOLDBEES:"Buy Gold BeES · regime exit hedge",SELL_GOLDBEES:"Sell Gold BeES · back to stocks",SKIPPED_NO_PRICE:"Skipped · no price that day",SELL_STOPLOSS:"Sell · stop-loss hit",STOPLOSS_SELL:"Sell · stop-loss hit",BUY_STOPLOSS_REPLACE:"Buy · replacement after stop-loss"},et=e=>{const s=String(e??"").toUpperCase();return gr[s]??s.toLowerCase().replace(/_/g," ").replace(/^\w/,r=>r.toUpperCase())},se=(e,s="text")=>({v:e,k:s}),nt=e=>[{v:e,style:"title"}],Ne=e=>[{v:e,style:"note"}],Se=e=>[{v:e,style:"section"}],le=[],ta=e=>e.map(s=>({v:s,style:"hdr"}));function pe(e,s,r,d,m,u="Nothing to show for this backtest."){const h=[nt(s),Ne(r),le,ta(d.map(x=>x[0]))];return m.length||h.push([{v:u,style:"note"}]),m.forEach(x=>h.push(x.map((D,B)=>{var y;return se(D,((y=d[B])==null?void 0:y[1])??"text")}))),{name:e,widths:d.map(x=>Math.max(Math.round(x[2]*.8),Math.round(x[0].length*5.8+12))),rows:h,freezeRows:4}}function br(e){const s=e.span?` ss:MergeAcross="${e.span}"`:"";if(e.style)return e.v===null||e.v===void 0||e.v===""?`<Cell ss:StyleID="${e.style}"${s}/>`:`<Cell ss:StyleID="${e.style}"${s}><Data ss:Type="String">${je(e.v)}</Data></Cell>`;const r=e.k??"text";if(e.v===null||e.v===void 0||e.v==="")return`<Cell${s}/>`;if(r==="date"){const d=W(e.v);return d?`<Cell ss:StyleID="date"><Data ss:Type="DateTime">${d}T00:00:00.000</Data></Cell>`:`<Cell><Data ss:Type="String">${je(e.v)}</Data></Cell>`}if(r==="money"||r==="pct"||r==="int"||r==="num"){const d=_(e.v);return d===null?`<Cell ss:StyleID="right"><Data ss:Type="String">${je(e.v)}</Data></Cell>`:`<Cell ss:StyleID="${r}"><Data ss:Type="Number">${d}</Data></Cell>`}return`<Cell${r==="bold"?' ss:StyleID="bold"':""}><Data ss:Type="String">${je(e.v)}</Data></Cell>`}function je(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function hr(e){const s=e.widths.map((m,u)=>`<Column ss:Index="${u+1}" ss:Width="${m}"/>`).join(""),r=e.rows.map(m=>`<Row${m.some(u=>u.style==="hdr")?' ss:AutoFitHeight="0" ss:Height="33"':""}>${m.map(br).join("")}</Row>`).join(""),d=e.freezeRows?`<WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>${e.freezeRows}</SplitHorizontal><TopRowBottomPane>${e.freezeRows}</TopRowBottomPane><ActivePane>2</ActivePane><Panes><Pane><Number>3</Number></Pane><Pane><Number>2</Number><ActiveRow>${e.freezeRows}</ActiveRow></Pane></Panes></WorksheetOptions>`:"";return`<Worksheet ss:Name="${je(e.name.slice(0,31))}"><Table>${s}${r}</Table>${d}</Worksheet>`}const ae="<Interior/><Borders/>",xr=`<Styles>
 <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11"/>${ae}</Style>
 <Style ss:ID="title"><Font ss:FontName="Calibri" ss:Size="15" ss:Bold="1" ss:Color="#0B7285"/>${ae}</Style>
 <Style ss:ID="note"><Font ss:FontName="Calibri" ss:Size="10" ss:Italic="1" ss:Color="#6B7280"/>${ae}</Style>
 <Style ss:ID="bold"><Alignment ss:Vertical="Top"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1"/>${ae}</Style>
 <Style ss:ID="wrap"><Alignment ss:Vertical="Top" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11"/>${ae}</Style>
 <Style ss:ID="right"><Alignment ss:Horizontal="Right"/><Font ss:FontName="Calibri" ss:Size="11"/>${ae}</Style>
 <Style ss:ID="date"><NumberFormat ss:Format="dd\\-mmm\\-yyyy"/><Alignment ss:Horizontal="Left"/><Font ss:FontName="Calibri" ss:Size="11"/>${ae}</Style>
 <Style ss:ID="money"><NumberFormat ss:Format="&quot;₹&quot;#,##0.00;[Red]\\-&quot;₹&quot;#,##0.00"/><Font ss:FontName="Calibri" ss:Size="11"/>${ae}</Style>
 <Style ss:ID="pct"><NumberFormat ss:Format="0.00&quot;%&quot;;[Red]\\-0.00&quot;%&quot;"/><Font ss:FontName="Calibri" ss:Size="11"/>${ae}</Style>
 <Style ss:ID="int"><NumberFormat ss:Format="#,##0"/><Font ss:FontName="Calibri" ss:Size="11"/>${ae}</Style>
 <Style ss:ID="num"><NumberFormat ss:Format="#,##0.00;[Red]\\-#,##0.00"/><Font ss:FontName="Calibri" ss:Size="11"/>${ae}</Style>
 <Style ss:ID="section"><Font ss:FontName="Calibri" ss:Size="12" ss:Bold="1" ss:Color="#0B7285"/><Interior/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#0B7285"/></Borders></Style>
 <Style ss:ID="hdr"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0E9AA7" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#0B7285"/></Borders></Style>
</Styles>`;function tt(e,s,r,d){var D,B;const m=[];let u=((D=e[0])==null?void 0:D.portfolio)??0,h=((B=e[0])==null?void 0:B.index)??0,x=null;return e.forEach(y=>{const Y=s(y.date);(!x||x.key!==Y)&&(x&&(u=x.close,h=x.idxClose||h),x={key:Y,label:"",first:y.date,last:y.date,open:u,close:y.portfolio,idxOpen:h,idxClose:y.index,worstDd:0},m.push(x)),x.last=y.date,x.close=y.portfolio,y.index>0&&(x.idxClose=y.index),x.worstDd=Math.min(x.worstDd,d.get(y.date)??0)}),m.forEach(y=>y.label=r(y.key,y.first,y.last)),m}function fr(e){var V;const s=[...e.daily].filter(n=>W(n.date)&&Number(n.portfolio)>0).map(n=>({date:W(n.date),portfolio:Number(n.portfolio),index:Number(n.index)||0})).sort((n,o)=>n.date.localeCompare(o.date)),r=e.metrics,d=e.benchmark,m=s[0],u=s[s.length-1],h=(m==null?void 0:m.portfolio)??e.startingCapital,x=(u==null?void 0:u.portfolio)??_(r.final_capital)??h,D=new Map,B=[];let y=0;s.forEach(n=>{y=Math.max(y,n.portfolio);const o=y>0?(n.portfolio/y-1)*100:0;D.set(n.date,o),B.push({peak:y,ddRs:n.portfolio-y,dd:o})});const Y=s.reduce((n,o)=>{const l=D.get(o.date)??0;return!n||l<n.dd?{date:o.date,dd:l}:n},null),A=e.closedTrades.map(n=>({stock:fe(n.symbol??n.stock),buyDate:W(n.buy_date),buyPrice:_(n.buy_price),sellDate:W(n.sell_date),sellPrice:_(n.sell_price),qty:_(n.qty),pnl:_(n.pnl),roi:_(n.roi),days:_(n.holding_days),peakPct:_(n.peak_profit_percent),dipPct:_(n.peak_drawdown_percent)})).sort((n,o)=>n.sellDate.localeCompare(o.sellDate)||n.stock.localeCompare(o.stock)),$=A.reduce((n,o)=>n+(o.pnl??0),0),k=n=>{const o=n.filter(i=>(i.roi??0)>0).length,l=n.filter(i=>(i.roi??0)<0).length;return{count:n.length,wins:o,losses:l,pnl:n.reduce((i,F)=>i+(F.pnl??0),0)}},O=n=>{const o=new Map;return A.forEach(l=>{if(!l.sellDate)return;const i=n(l.sellDate);o.set(i,[...o.get(i)??[],l])}),o},v=[];{const n=[nt(`Backtest Report · ${e.strategyName||"Strategy"}`),Ne(`Generated ${new Date().toLocaleString("en-IN")} · all values in ₹ unless marked %`),le,Se("Strategy settings"),...e.settings.map(([L,z])=>[se(L,"bold"),{v:z,style:"wrap"}]),le,Se("Results")],o=(L,z,re="text",Q="")=>[se(L,"bold"),se(z,re),{v:Q,style:"note"}],l=x-h,i=m&&u&&m.index>0?ue(m.index,u.index):null,F=ue(h,x),H=e.monthlyMtm.years.flatMap(L=>Object.values(e.monthlyMtm.dataMap[L]||{})),q=W(r.drawdown_start_date),R=W(r.drawdown_recovery_date);n.push(o("Data from",m==null?void 0:m.date,"date","first trading day in the backtest"),o("Data until",u==null?void 0:u.date,"date","last trading day with prices"),o("Starting capital",h,"money"),o("Final portfolio value",x,"money","stocks at market value + cash"),o("Net profit / loss",w(l),"money"),o("Total return",w(F),"pct"),o("CAGR",_(r.gagr),"pct","compounded yearly growth rate"),o(`${d} return`,w(i),"pct","benchmark over the same days"),o("Outperformance",F!==null&&i!==null?w(F-i):"","pct",`strategy return minus ${d} return (percentage points)`),o("Months with a gain",`${H.filter(L=>L>0).length} of ${H.length}`,"text","portfolio-value basis"),le,o("Max drawdown",Y?w(Y.dd):"","pct","largest fall from a previous high (daily values)"),o("Drawdown started (peak) on",q,"date"),o("Lowest point on",Y==null?void 0:Y.date,"date"),o("Recovered on",R||"Not recovered yet",R?"date":"text"),o("Drawdown length (days)",_(r.drawdown_duration_days),"int"),le,o("Cash at the end",_(r.idle_cash),"money","not invested on the last day"),o("Stocks held at the end",_((V=e.equityDetails[e.equityDetails.length-1])==null?void 0:V.holdings_count),"int"),o("Realized profit / loss",w($),"money","from closed trades (see Closed Trades)"),o("Unrealized profit / loss",w(l-$),"money","on positions still open at the end"),le,o("Trades closed",_(r.total_trades)??A.length,"int","each buy that was later sold"),o("Winning trades",_(r.no_of_winners),"int"),o("Losing trades",_(r.no_of_losers),"int"),o("Win rate",_(r.win_rate_percent),"pct"),o("Average winning trade",_(r.avg_winners_roi_percent),"pct"),o("Average losing trade",_(r.avg_losers_roi_percent),"pct"),o("Reward to risk",_(r.risk_reward),"num","average win ÷ average loss"),o("Trades per year (average)",_(r.avg_trades_per_year),"num"),o("Best trade",r.biggest_winner_stock?`${fe(r.biggest_winner_stock)} ${At(_(r.biggest_winner_roi_percent))} · ${xe(W(r.biggest_winner_holding_start_date))} → ${xe(W(r.biggest_winner_holding_end_date))} (${r.biggest_winner_holding_days??"-"} days)`:""),o("Worst trade",r.biggest_loser_stock?`${fe(r.biggest_loser_stock)} ${At(_(r.biggest_loser_roi_percent))} · ${xe(W(r.biggest_loser_holding_start_date))} → ${xe(W(r.biggest_loser_holding_end_date))} (${r.biggest_loser_holding_days??"-"} days)`:""),le,Se("Sheets in this report"),...[["Monthly Returns","month-by-month return % in a Year × Month grid (portfolio value and realized)"],["Monthly Summary","each month: start / end value, profit, return, drawdown, benchmark, trades"],["Weekly Summary","the same week by week"],["Yearly Summary","the same year by year"],["Daily Portfolio","every trading day: value, cash, holdings, day P&L, drawdown, benchmark"],["Closed Trades","every completed trade with buy / sell, profit and holding days"],["Transactions","every buy and sell order in date order"],["Regime Events","exits to cash and re-entries made by the market regime filter"],["Stop Loss Exits","positions sold because the stop-loss was hit"]].map(([L,z])=>[se(L,"bold"),se(z)])),v.push({name:"Summary",widths:[210,300,330],rows:n})}{const n=l=>[ta(["Year",...Me,"Year Total"]),...l.years.map(i=>[se(i,"bold"),...Me.map((F,H)=>{var R;const q=(R=l.dataMap[i])==null?void 0:R[H+1];return q===void 0?se("-"):se(w(q),"pct")}),se(w(l.yearTotals[i]??0),"pct")])],o=[nt("Monthly Returns"),Ne("Two views of the same months. A dash means no change (portfolio value) or nothing sold (realized)."),le,Se("Portfolio value (mark-to-market) · same as the page's Monthly tab and NAV chart"),Ne("Month-end value vs previous month-end, open positions counted at market price. Year total is compounded."),...n(e.monthlyMtm),le,Se("Realized P&L · profit booked when positions are sold"),Ne("Profit on positions sold in the month ÷ (starting capital + profit booked before the month). Year total is the sum of the months."),...n(e.monthlyRealized)];v.push({name:"Monthly Returns",widths:[60,...Me.map(()=>62),80],rows:o})}const C=n=>[[n,"text",150],["First trading day","date",95],["Last trading day","date",95],["Value at start (₹)","money",110],["Value at end (₹)","money",110],["Profit / loss (₹)","money",105],["Return %","pct",70],["Total profit so far (₹)","money",120],["Total return so far %","pct",95],["Worst drawdown %","pct",90],[`${d} close`,"num",90],[`${d} return %`,"pct",90],["Trades closed","int",70],["Winners","int",60],["Losers","int",60],["Realized P&L (₹)","money",110]],E=(n,o)=>n.map(l=>{const i=k(o.get(l.key)??[]);return[l.label,l.first,l.last,w(l.open),w(l.close),w(l.close-l.open),w(ue(l.open,l.close)),w(l.close-h),w(ue(h,l.close)),w(l.worstDd),w(l.idxClose),w(ue(l.idxOpen,l.idxClose)),i.count,i.wins,i.losses,w(i.pnl)]}),X=n=>n.slice(0,7);v.push(pe("Monthly Summary","Monthly Summary","Each month from its start value (previous month's close) to its last trading day. Worst drawdown = lowest point vs the running high during the month. Trades are counted in the month they were sold.",C("Month"),E(tt(s,X,n=>ur(n),D),O(X))),pe("Weekly Summary","Weekly Summary","Each week (Monday to Friday) from the previous week's close to its last trading day.",C("Week"),E(tt(s,Mt,(n,o,l)=>`${xe(o)} – ${xe(l)}`,D),O(Mt))),pe("Yearly Summary","Yearly Summary","Each calendar year from the previous year's close (or day one) to its last trading day.",C("Year"),E(tt(s,n=>n.slice(0,4),n=>n,D),O(n=>n.slice(0,4)))));{const n=new Map;e.equityDetails.forEach(l=>n.set(W(l.date),l));const o=s.map((l,i)=>{const F=s[i-1],H=n.get(l.date),q=_(H==null?void 0:H.cash),R=F?l.portfolio-F.portfolio:0,L=F&&F.index>0&&l.index>0?l.index-F.index:null;return[l.date,Ze(l.date),w(l.portfolio),q===null?"":w(q),q===null?"":w(l.portfolio-q),_(H==null?void 0:H.holdings_count)??"",w(R),F?w(ue(F.portfolio,l.portfolio)):0,w(B[i].peak),w(B[i].ddRs),w(B[i].dd),l.index>0?w(l.index):"",L===null?"":w(L),L===null||!F?"":w(ue(F.index,l.index))]});v.push(pe("Daily Portfolio","Daily Portfolio",`Every trading day. Portfolio value = stocks at that day's close + cash. Drawdown = fall from the highest value so far. ${d} values are the index's actual closing points.`,[["Date","date",85],["Day","text",75],["Portfolio value (₹)","money",110],["Cash (₹)","money",95],["Invested in stocks (₹)","money",120],["Stocks held","int",65],["Day profit / loss (₹)","money",110],["Day return %","pct",75],["Highest value so far (₹)","money",125],["Below high (₹)","money",100],["Drawdown %","pct",80],[`${d} close`,"num",90],[`${d} change`,"num",85],[`${d} change %`,"pct",90]],o))}v.push(pe("Closed Trades","Closed Trades","Each position that was bought and later sold, oldest exit first. Return % is on the buy price. Best / worst during holding = highest gain and deepest dip while the stock was held.",[["Stock","text",120],["Buy date","date",85],["Buy price (₹)","money",90],["Sell date","date",85],["Sell price (₹)","money",90],["Quantity","int",65],["Amount invested (₹)","money",115],["Profit / loss (₹)","money",105],["Return %","pct",70],["Result","text",55],["Days held","int",60],["Best during holding %","pct",110],["Worst during holding %","pct",115]],A.map(n=>[n.stock,n.buyDate,n.buyPrice,n.sellDate,n.sellPrice,n.qty,n.buyPrice!==null&&n.qty!==null?w(n.buyPrice*n.qty):"",w(n.pnl),n.roi,(n.roi??0)>0?"Win":(n.roi??0)<0?"Loss":"Flat",n.days,n.peakPct,n.dipPct]),"No trades were closed in this backtest."));{const n=e.transactions.filter(o=>String(o.action??"").toUpperCase()!=="END_OF_BACKTEST");v.push(pe("Transactions","Transactions","Every order in date order. Amount = quantity × price. Cash after = cash left once the order is filled.",[["Date","date",85],["Stock","text",120],["Order","text",260],["Quantity","int",65],["Price (₹)","money",90],["Amount (₹)","money",110],["Cash after (₹)","money",110]],n.map(o=>{const l=_(o.shares??o.qty),i=_(o.price);return[W(o.date),fe(o.symbol),et(o.action),l,i,l!==null&&i!==null?w(l*i):"",_(o.cash_after)]}),"No orders were placed."))}{const n=[];e.regimeEvents.forEach(o=>{const l=o.signal==="Sell",i=W(o.signal_date),F=W(l?o.sell_date:o.buy_date)||i,H=l?"Exit · market turned weak":"Re-enter · market turned strong",q=(R,L)=>{if(!R)return;const z=_(R.qty),re=_(R.price);n.push([i,Ze(i),H,W(R.date)||F,et(L),fe(R.symbol??"gold_bees"),z,re,z!==null&&re!==null?w(z*re):"",_(R.rank)??""])};l?((o.stocks_sold??[]).forEach(R=>q(R,String(R.action??"SELL_SIGNAL"))),(o.stocks_skipped??[]).forEach(R=>q({...R,qty:"",price:""},"SKIPPED_NO_PRICE")),q(o.gold_bought,"BUY_GOLDBEES")):(q(o.gold_sold,"SELL_GOLDBEES"),(o.stocks_bought??[]).forEach(R=>q(R,String(R.action??"BUY_REENTER"))))}),v.push(pe("Regime Events","Market Regime Events","When the regime filter signals a weak market the stocks are sold (and the hedge bought, if on); when it turns strong again the strategy buys back in.",[["Signal date","date",85],["Day","text",75],["Signal","text",190],["Trade date","date",85],["Order","text",230],["Stock","text",120],["Quantity","int",65],["Price (₹)","money",90],["Amount (₹)","money",110],["Rank","int",50]],n,"The regime filter did not trigger in this backtest (or it was off)."))}return v.push(pe("Stop Loss Exits","Stop Loss Exits","Positions sold because they fell below the stop-loss level.",[["Date","date",85],["Day","text",75],["Stock","text",120],["Order","text",200],["Quantity","int",65],["Buy price (₹)","money",90],["Sell price (₹)","money",90],["Loss %","pct",70],["Rank","int",50]],e.stoplossEvents.map(n=>{const o=W(n.date);return[o,String(n.day??"")||Ze(o),fe(n.symbol),et(n.action),_(n.qty),_(n.buy_price),_(n.price),_(n.loss_percent),_(n.rank)??""]}),"No stop-loss exits in this backtest (or stop-loss was off).")),`<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet" xmlns:html="http://www.w3.org/TR/REC-html40">
${xr}
${v.map(hr).join(`
`)}
</Workbook>`}const Ot=!1,ie="https://scanner.finedgealgo.com/scanner".replace(/\/+$/,""),_r="https://algo.finedgealgo.com/algo".replace(/\/+$/,""),yr="69dcf52711877c164638d2a7",ct="((70% * 6 Month Volatility) + (20% * 3 Month Performance) + (10% * 1 Year Performance)) / 3 Month Volatility",N={stock_rollover:!1,price_filter_status:!1,stock_price_min:"0",stock_price_max:"0",sectors:[],indexes:["nifty_50"],formula:ct,starting_capital:"300000",entry_rank:"12",exit_rank:"25",rebalance_frequency:"monthly",rebalance_date:"10",alternative_rebalance_day:"next_day",position_sizing:"equal_weight",strategy_name:"test",start_date:jr(),end_date:Ae(),regime_filter_status:!0,regime_filter:"supertrend_1_2_5",regime_indicator:"supertrend",regime_timeframe:"weekly",regime_params:{atr_period:"1",multiplier:"2.5"},regime_filter_action:"go_cash",regime_filter_indexes:"nifty_500",benchmark_index:"nifty_500",uncorrelated_asset_status:!0,uncorrelated_asset_type:"gold_bees",uncorrelated_asset_allocation:"100",score_model:"current",stoploss_status:!1,stoploss_percent:"0",stoploss_rebalance_timing:"same_day",reuse_leftover_cash:!1,charges_status:!1,gold_at_start:!1,brokerage_per_order:"0",slippage_percent:"0"},qt=[{value:"weekly",label:"Weekly"},{value:"bi-weekly",label:"Bi-Weekly"},{value:"monthly",label:"Monthly"},{value:"bi-monthly",label:"Bi-Monthly"},{value:"quarterly",label:"Quarterly"}],Ut=[{value:"next_day",label:"Next Day"},{value:"previous_day",label:"Previous Day"}],Wt=[{value:"equal_weight",label:"Equal Weight"}],kr=!1,vr=!1,Sr=[["brokerage","Brokerage"],["stt","STT"],["exchange","Exchange"],["sebi","SEBI"],["stamp_duty","Stamp duty"],["gst","GST"],["dp","DP charges"],["slippage","Slippage"]],Yt=e=>`₹${Math.round(Number(e)||0).toLocaleString("en-IN")}`,ot=[{value:"supertrend",label:"Supertrend",fields:[{key:"atr_period",label:"ATR Period",value:"1"},{key:"multiplier",label:"Multiplier",value:"2.5"}]},{value:"ma",label:"Moving Average",fields:[{key:"period",label:"Period",value:"30"}]},{value:"rsi",label:"RSI",fields:[{key:"period",label:"Period",value:"14"},{key:"level",label:"Sell Below",value:"50"}]},{value:"macd",label:"MACD",fields:[{key:"fast",label:"Fast",value:"12"},{key:"slow",label:"Slow",value:"26"},{key:"signal",label:"Signal",value:"9"}]}],wr=[{value:"weekly",label:"Weekly"},{value:"monthly",label:"Monthly"}],Oe=e=>ot.find(s=>s.value===e)??ot[0],it=(e,s)=>{const r=Object.fromEntries(Oe(e).fields.map(d=>[d.key,d.value]));return e==="ma"&&s==="monthly"&&(r.period="10"),r},Nr=e=>{const s=Oe(e.regime_indicator),r=s.fields.map(d=>`${d.label} ${e.regime_params[d.key]||d.value}`).join(", ");return`${e.regime_timeframe==="monthly"?"Monthly":"Weekly"} ${s.label} (${r})`},Gt=[{value:"half_portfolio",label:"Half Portfolio"},{value:"go_cash",label:"Go Cash"}],Ht=[{value:"gold_bees",label:"Gold Bees"}];function aa(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Ae(){return aa(new Date)}function jr(){const e=new Date;return e.setFullYear(e.getFullYear()-1),aa(e)}function Cr(e,s){return e.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(r,d,m)=>{const u=m.split(",").map(h=>h.trim()).filter(Boolean).map(h=>h.startsWith(s)?h:`${s} ${h}`).join(", ");return u?`${d}
  ${u} {`:r})}function Vt(e){return(e||[]).map(s=>({label:String((s==null?void 0:s.label)??(s==null?void 0:s.value)??"").replace(/_/g," ").replace(/\b\w/g,r=>r.toUpperCase()),value:String((s==null?void 0:s.value)??"")}))}function Er(e){return(e||[]).map(s=>({label:String((s==null?void 0:s.industry_name)??(s==null?void 0:s.label)??(s==null?void 0:s.value)??""),value:String((s==null?void 0:s.industry_name)??(s==null?void 0:s.value)??(s==null?void 0:s.label)??"")}))}function at(e){if(Array.isArray(e))return e.map(s=>String(s??"").trim()).filter(Boolean);if(typeof e=="string"){const s=e.trim();return s?[s]:[]}return[]}function Kt(e,s){if(typeof e=="string"){const r=e.trim();if(/^\d{4}-\d{2}-\d{2}$/.test(r))return r;if(r.length>=10&&/^\d{4}-\d{2}-\d{2}/.test(r))return r.slice(0,10);const d=new Date(r);if(!Number.isNaN(d.getTime()))return d.toISOString().slice(0,10)}return s}function $r(e){const s=at(e.alternative_rebalance_days)[0]||(typeof e.alternative_rebalance_day=="string"?e.alternative_rebalance_day:"")||N.alternative_rebalance_day;return{stock_rollover:e.stock_rollover===!0,price_filter_status:typeof e.price_filter_status=="boolean"?e.price_filter_status:Number(e.stock_price_min||0)>0||Number(e.stock_price_max||0)>0,stock_price_min:String(e.stock_price_min??N.stock_price_min),stock_price_max:String(e.stock_price_max??N.stock_price_max),sectors:at(e.sectors),indexes:at(e.indexes).filter(r=>Zt.has(r)),formula:String(e.formula??N.formula),starting_capital:String(e.starting_capital??N.starting_capital),entry_rank:String(e.entry_rank??N.entry_rank),exit_rank:String(e.exit_rank??N.exit_rank),rebalance_frequency:String(e.rebalance_frequency??N.rebalance_frequency),rebalance_date:String(e.rebalance_date??N.rebalance_date),alternative_rebalance_day:s,position_sizing:String(e.position_sizing??N.position_sizing),strategy_name:String(e.strategy_name??N.strategy_name),start_date:Kt(e.start_date,N.start_date),end_date:Kt(e.end_date,N.end_date),regime_filter_status:typeof e.regime_filter_status=="boolean"?e.regime_filter_status:N.regime_filter_status,regime_filter:String(e.regime_filter??N.regime_filter),regime_indicator:String(e.regime_indicator||N.regime_indicator),regime_timeframe:String(e.regime_timeframe||N.regime_timeframe),regime_params:{...it(String(e.regime_indicator||N.regime_indicator),String(e.regime_timeframe||N.regime_timeframe)),...Object.fromEntries(Object.entries(e.regime_params??{}).map(([r,d])=>[r,String(d)]))},regime_filter_action:String(e.regime_filter_action??N.regime_filter_action),regime_filter_indexes:String(e.regime_filter_indexes??N.regime_filter_indexes),benchmark_index:String(e.benchmark_index??e.regime_filter_indexes??N.benchmark_index),uncorrelated_asset_status:typeof e.uncorrelated_asset_status=="boolean"?e.uncorrelated_asset_status:N.uncorrelated_asset_status,uncorrelated_asset_type:String(e.uncorrelated_asset_type??N.uncorrelated_asset_type),uncorrelated_asset_allocation:String(e.uncorrelated_asset_allocation??N.uncorrelated_asset_allocation),score_model:"current",stoploss_status:typeof e.stoploss_status=="boolean"?e.stoploss_status:N.stoploss_status,stoploss_percent:String(e.stoploss_percent??N.stoploss_percent),stoploss_rebalance_timing:String(e.stoploss_rebalance_timing??N.stoploss_rebalance_timing),reuse_leftover_cash:typeof e.reuse_leftover_cash=="boolean"?e.reuse_leftover_cash:N.reuse_leftover_cash,charges_status:e.charges_status===!0,gold_at_start:e.gold_at_start===!0,brokerage_per_order:String(e.brokerage_per_order??N.brokerage_per_order),slippage_percent:String(e.slippage_percent??N.slippage_percent)}}function rt(e){const s=ea(e);return{index_name:e.indexes,sectors:e.sectors,min_price:s.min,max_price:s.max,top_n:Number(e.entry_rank||0),total_capital:Number(e.starting_capital||0),score_date:Ae(),formula:e.formula||ct,score_model:e.score_model||"current",reuse_leftover_cash:e.reuse_leftover_cash,stock_rollover:e.stock_rollover,exit_rank:Number(e.exit_rank||0)}}function Rr(e){const s=ea(e);return{stock_rollover:e.stock_rollover,price_filter_status:e.price_filter_status,stock_price_min:s.min??0,stock_price_max:s.max??0,sectors:e.sectors,indexes:e.indexes,formula:e.formula||ct,starting_capital:Number(e.starting_capital||0),entry_rank:Number(e.entry_rank||0),exit_rank:Number(e.exit_rank||0),rebalance_frequency:e.rebalance_frequency,rebalance_date:String(e.rebalance_date||10),alternative_rebalance_day:e.alternative_rebalance_day,position_sizing:e.position_sizing,strategy_name:e.strategy_name,start_date:e.start_date,end_date:e.end_date,regime_filter_status:e.regime_filter_status,charges_status:vr,gold_at_start:e.gold_at_start,brokerage_per_order:Number(e.brokerage_per_order||0),slippage_percent:Number(e.slippage_percent||0),regime_filter:e.regime_filter,regime_indicator:e.regime_indicator,regime_timeframe:e.regime_timeframe,regime_params:Object.fromEntries(Oe(e.regime_indicator).fields.map(r=>[r.key,Number(e.regime_params[r.key]||r.value)])),regime_filter_action:e.regime_filter_action,regime_filter_indexes:e.regime_filter_indexes,benchmark_index:e.benchmark_index,uncorrelated_asset_status:e.regime_filter_status&&e.uncorrelated_asset_status,uncorrelated_asset_type:e.uncorrelated_asset_type,uncorrelated_asset_allocation:Number(e.uncorrelated_asset_allocation||0),min_price:s.min,max_price:s.max,score_model:e.score_model||"current",stoploss_status:kr,stoploss_percent:Number(e.stoploss_percent||0),stoploss_rebalance_timing:e.stoploss_rebalance_timing,reuse_leftover_cash:e.reuse_leftover_cash}}function Pr(e,s,r,d=!1,m=0){const u=s/r;let h=0;const x=[];let D=0;const B=k=>Number(k.rank??k.Rank)||0,y=[...e].sort((k,O)=>B(k)-B(O)),A=(m>0?Ya(y,r,m,s,B,k=>Number(k.last_price||0)):y.slice(0,r)).map((k,O)=>{const v=Number(k.last_price||0),C=v>0?Math.floor(u/v):0,E=C*v;return h+=E,C===0?(x.push(O),D+=u):D+=u-E,{...k,rank:Number(k.rank??k.Rank??0),universe:String(k.universe||""),symbol:String(k.symbol||""),sector:String(k.sector||""),last_price:parseFloat(v.toFixed(2)),score:parseFloat(Number(k.score||0).toFixed(6)),qty:C,amount:parseFloat(E.toFixed(2)),Investment:parseFloat(u.toFixed(2)),kite_token:k.kite_token??k.token??"",dhan_token:k.dhan_token??""}});for(const k of x){const O=A[k],v=Number(O.last_price||0);if(v<=0||D<v)continue;const C=d?Math.floor(D/v):1,E=C*v;h+=E,D-=E,O.qty=C,O.amount=parseFloat(E.toFixed(2))}const $={total_capital:s,used_capital:parseFloat(h.toFixed(2)),remaining_capital:parseFloat((s-h).toFixed(2))};return{portfolio:A,summary:$}}const we=e=>e==null||e===""||!Number.isFinite(Number(e))?void 0:Number(e);function Dr(e){return(e||[]).map(s=>({rank:Number(s.rank??s.Rank??0),universe:String(s.universe||""),symbol:String(s.symbol||""),company_name:s.company_name?String(s.company_name):void 0,sector:String(s.sector||""),last_price:parseFloat(Number(s.last_price||0).toFixed(2)),score:parseFloat(Number(s.score||0).toFixed(6)),last_price_date:s.last_price_date?String(s.last_price_date):void 0,perf_1M:we(s.perf_1M),perf_3M:we(s.perf_3M),perf_6M:we(s.perf_6M),perf_1Y:we(s.perf_1Y),vol_3M:we(s.vol_3M),kite_token:s.kite_token??s.token??"",dhan_token:s.dhan_token??""}))}function Ir({label:e,options:s,value:r,onChange:d}){const[m,u]=p.useState(!1),h=p.useRef(null),x=p.useMemo(()=>s.map($=>$.value),[s]),D=p.useMemo(()=>s.filter($=>r.includes($.value)).map($=>$.label),[s,r]),B=s.length>0&&r.length===s.length;p.useEffect(()=>{const $=k=>{h.current&&!h.current.contains(k.target)&&u(!1)};return document.addEventListener("mousedown",$),()=>document.removeEventListener("mousedown",$)},[]);const y=$=>{if(r.includes($)){d(r.filter(k=>k!==$));return}d([...r,$])},Y=()=>{d(B?[]:x)},A=D.length?D.length<=2?D.join(", "):`${D.slice(0,2).join(", ")} +${D.length-2}`:`Select ${e}`;return t.jsxs("div",{className:`scanner-field scanner-eod-multi-field ${m?"scanner-eod-multi-field-open":""}`,ref:h,children:[t.jsxs("label",{children:[e,"* ",t.jsx(ge,{label:e})]}),t.jsxs("button",{type:"button",className:"scanner-eod-multi-trigger",onClick:()=>u($=>!$),children:[t.jsx("span",{className:D.length?"":"scanner-eod-multi-placeholder",children:A}),t.jsx("span",{className:`scanner-eod-multi-caret ${m?"open":""}`,children:"▾"})]}),m?t.jsxs("div",{className:"scanner-eod-multi-panel",children:[t.jsxs("label",{className:"scanner-eod-multi-option scanner-eod-multi-option-sticky",children:[t.jsx("input",{type:"checkbox",checked:B,onChange:Y}),t.jsx("span",{children:"Select All"})]}),t.jsx("div",{className:"scanner-eod-multi-list",children:s.map($=>t.jsxs("label",{className:`scanner-eod-multi-option ${r.includes($.value)?"selected":""}`,children:[t.jsx("input",{type:"checkbox",checked:r.includes($.value),onChange:()=>y($.value)}),t.jsx("span",{children:$.label})]},$.value))})]}):null]})}const Fr=`
${sr}.scanner-backtest-page .sbt-form .sbt-multi .scanner-field { margin: 0; }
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
`,Tr=Cr(`
  * { box-sizing: border-box; }

  .scanner-backtest-page {
    min-height: 100vh;
    /* bottom room for the fixed Reset / Score / Run Backtest bar so the last rows stay visible */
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
`,".scanner-backtest-page"),Qt=e=>`-mb-px inline-flex h-11 items-center gap-2 border-b-[3px] px-4 text-sm font-semibold transition ${e?"border-primary text-primary":"border-transparent text-muted hover:text-heading"}`;function Jt({busy:e,title:s,hint:r}){const d=e?st:Xt;return t.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-card px-4 py-14 text-center",children:[t.jsx("span",{className:"flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary",children:t.jsx(d,{className:`size-6 ${e?"animate-spin":""}`,"aria-hidden":"true"})}),t.jsx("p",{className:"font-heading text-[15px] font-bold text-heading",children:s}),t.jsx("p",{className:"text-[13px] text-muted",children:r})]})}function ps(){var $t,Rt,Pt;const{strategyId:e=""}=fa(),s=_a(),[r,d]=p.useState(N),m=p.useMemo(()=>Fa(r.formula),[r.formula]),u=lr(r),[h,x]=p.useState("backtest"),[D,B]=p.useState(""),[y,Y]=p.useState(null),[A,$]=p.useState([]),[k,O]=p.useState([]),[v,C]=p.useState([]),[E,X]=p.useState(!1),[V,n]=p.useState(!1),[o,l]=p.useState(null),[i,F]=p.useState(null),[H,q]=p.useState(null),[R,L]=p.useState([]),[z,re]=p.useState([]),[Q,Ce]=p.useState(null),[ce,dt]=p.useState(!1),{user:qe}=ya(),ra=(qe==null?void 0:qe.role)==="investor",G=ka(),Ue=G&&!G.unlimited?G.remaining??0:null,Ee=Ue!==null&&Ue<=0,[We,_e]=p.useState(!1),[Ye,$e]=p.useState(""),[ye,pt]=p.useState([{value:"__new__",label:"Add New Portfolio",parentId:""}]),[mt,ut]=p.useState(""),[Z,Ge]=p.useState("__new__"),[He,Re]=p.useState(""),[sa,gt]=p.useState(!1),[Pe,bt]=p.useState([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0}]),[ke,Ve]=p.useState("paper_trade"),[ht,xt]=p.useState(!1);function ft(a,c,f){l({id:Date.now(),message:c,variant:a,title:f})}function De(a){ft("success",a)}function K(a){ft("error",a)}p.useEffect(()=>{(async()=>{try{const[c,f]=await Promise.all([fetch(`${ie}/indexes`),fetch(`${ie}/sectors`)]),[S,j]=await Promise.all([c.json(),f.json()]);if(c.ok){const T=Array.isArray(S)?S:(S==null?void 0:S.items)||[],b=Vt(T);$(b),O(U=>U.length?U:b.filter(g=>Zt.has(g.value)).map(g=>({...g,label:Xe(g.value)})))}try{const T=await fetch(`${ie}/universes`);if(T.ok){const b=await T.json(),U=Array.isArray(b)?b:(b==null?void 0:b.items)||[],g=Vt(U).map(I=>({...I,label:Xe(I.value)}));g.length&&O(g)}}catch{}if(f.ok){const T=Array.isArray(j)?j:(j==null?void 0:j.items)||[];C(Er(T))}}catch{}})()},[]),p.useEffect(()=>{var c;const a=(c=s.state)==null?void 0:c.fromEodScore;!a||e||(d({...N,...a}),F(null),L([]),l({id:Date.now(),variant:"info",message:"Filled from EOD Score. Set rebalance, regime filter and the rest, then run the backtest and invest."}),window.history.replaceState({...window.history.state,usr:null},""))},[]),p.useEffect(()=>{if(!e)return;let a=!0;return(async()=>{try{l(null);const f=await ze(`${ie}/portfolio_settings/${encodeURIComponent(e)}`),S=await f.json().catch(()=>({}));if(!f.ok)throw new Error((S==null?void 0:S.detail)||"Unable to load portfolio settings.");if(!a)return;d($r(S)),F(null),L([]),re([]),Ce(null),_e(!1),$e(""),ve()}catch(f){if(!a)return;K(f instanceof Error?f.message:"Unable to load portfolio settings.")}})().catch(()=>{}),()=>{a=!1}},[e]),p.useEffect(()=>{let a=!0;if(!We)return()=>{a=!1};const c=async()=>{try{gt(!0);const S=await ze(`${ie}/get_portfolio`),j=await S.json().catch(()=>[]);if(!S.ok)throw new Error("Failed to load portfolios.");if(!a)return;const b=(Array.isArray(j)?j:Array.isArray(j==null?void 0:j.items)?j.items:[]).map(g=>{const I=String((g==null?void 0:g._id)||"").trim(),J=String((g==null?void 0:g.name)||"").trim();return I&&J?{value:I,label:J,parentId:String((g==null?void 0:g.parent_id)||"")}:null}).filter(g=>!!g),U=Array.from(new Map(b.map(g=>[g.value,g])).values());pt([{value:"__new__",label:"Add New Portfolio",parentId:""},...U])}catch{if(!a)return;pt([{value:"__new__",label:"Add New Portfolio",parentId:""}])}finally{a&&gt(!1)}},f=async()=>{try{xt(!0);const S=Ot?await fetch(`${_r}/broker-configurations?broker_type=live`):new Response("{}"),j=await S.json().catch(()=>({}));if(!S.ok)throw new Error("Failed to load brokers.");if(!a)return;const T=(Array.isArray(j==null?void 0:j.records)?j.records:[]).filter(b=>String((b==null?void 0:b.user_id)||"")===yr).map(b=>{const U=String((b==null?void 0:b.name)||(b==null?void 0:b.broker_name)||"Broker").trim(),g=!!(b!=null&&b.is_logged_in)&&!(b!=null&&b.session_expired);return{value:String((b==null?void 0:b._id)||""),label:`${U} (${g?"Logged In":"Not Logged In"})`,brokerType:"live",isLoggedIn:g}}).filter(b=>b.value);bt([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0},...Ot?T:[]])}catch{if(!a)return;bt([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0}])}finally{a&&xt(!1)}};return c(),f(),()=>{a=!1}},[We]),p.useEffect(()=>{if(Z!=="__new__"){const a=ye.find(c=>c.value===Z);Re((a==null?void 0:a.label)||"")}},[ye,Z]),p.useEffect(()=>{Pe.some(a=>a.value===ke)||Ve("paper_trade")},[Pe,ke]);const _t=(i==null?void 0:i.benchmark_index)||r.benchmark_index||r.regime_filter_indexes,[Ie,Ke]=p.useState(""),Fe=Ie||_t,Te=(($t=A.find(a=>a.value===Fe))==null?void 0:$t.label)??Fe.replace(/_/g," ").toUpperCase(),[Qe,na]=p.useState({}),[oa,yt]=p.useState(!1);p.useEffect(()=>{Ke("")},[i]);const te=p.useMemo(()=>{var a;return(a=i==null?void 0:i.daily_equity_json)!=null&&a.length?i.daily_equity_json:i==null?void 0:i.equity_curve_json},[i==null?void 0:i.daily_equity_json,i==null?void 0:i.equity_curve_json]),de=p.useMemo(()=>{const a=Ie?Qe[Ie]:void 0;if(!te||!(a!=null&&a.length))return te;let c=-1;return te.map(f=>{for(;c+1<a.length&&a[c+1].date<=f.date.slice(0,10);)c+=1;return c>=0?{...f,index:a[c].close}:f})},[te,Ie,Qe]),ia=async a=>{var c,f,S,j,T;if(!(!a||a===Fe)){if(a===_t){Ke("");return}if(!Qe[a]){const b=(f=(c=te==null?void 0:te[0])==null?void 0:c.date)==null?void 0:f.slice(0,10),U=(j=(S=te==null?void 0:te[te.length-1])==null?void 0:S.date)==null?void 0:j.slice(0,10);if(!b||!U)return;yt(!0);try{const g=await fetch(`${ie}/index_closes?index=${encodeURIComponent(a)}&from=${b}&to=${U}`),I=await g.json().catch(()=>({}));if(!g.ok||!((T=I==null?void 0:I.items)!=null&&T.length))throw new Error("No price data for this index.");na(J=>({...J,[a]:I.items}))}catch(g){K(g instanceof Error?g.message:"Unable to load this benchmark.");return}finally{yt(!1)}}Ke(a)}},kt=p.useMemo(()=>Za(i==null?void 0:i.monthly_roi,i==null?void 0:i.monthly_final_json,Number(r.starting_capital||0)),[i==null?void 0:i.monthly_roi,i==null?void 0:i.monthly_final_json,r.starting_capital]),vt=p.useMemo(()=>er(de),[de]),la=p.useMemo(()=>tr(de,Number(r.starting_capital||0)),[de,r.starting_capital]),St=p.useMemo(()=>ar(de),[de]),be=p.useMemo(()=>rr(St),[St]),Be=r.regime_filter_status&&r.uncorrelated_asset_status,P=(a,c)=>{d(f=>({...f,[a]:c}))},ca=()=>{x("backtest"),d(N),l(null),F(null),L([]),re([]),Ce(null),_e(!1),$e(""),ve()},wt=async()=>{if(x("score"),m){K(`Scoring formula: ${m}`);return}if(u){K(u);return}X(!0),l(null);try{const a=await fetch(`${ie}/eod_scoring`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(rt(r))}),c=await a.json().catch(()=>({}));if(!a.ok)throw new Error((c==null?void 0:c.detail)||"Unable to fetch score.");const f=c.stocks_scored||[];L(Dr(f)),B(JSON.stringify(rt(r))),Y({sectors:r.sectors,stock_rollover:r.stock_rollover,price_filter_status:r.price_filter_status,stock_price_min:r.stock_price_min,stock_price_max:r.stock_price_max});const S=Number(r.starting_capital||0),j=Number(r.entry_rank||0);if(f.length>0&&S>0&&j>0){const{portfolio:T,summary:b}=Pr(f,S,j,r.reuse_leftover_cash,r.stock_rollover?Number(r.exit_rank||0):0);re(T),Ce(b)}else re([]),Ce(null);De("Score fetched successfully.")}catch(a){K(a instanceof Error?a.message:"Unable to fetch score.")}finally{X(!1)}},ve=()=>{Ge("__new__"),ut(""),Re(""),Ve("paper_trade")},da=()=>{if(!r.strategy_name.trim()){K("Strategy Name is required.");return}l(null),$e(r.strategy_name),ve(),_e(!0)},Nt=()=>{ce||(_e(!1),ve())},jt=a=>{var c,f;return((c=k.find(S=>S.value===a))==null?void 0:c.label)??((f=A.find(S=>S.value===a))==null?void 0:f.label)??Xe(a)},Ct=z.length||Number(r.entry_rank||0),pa=t.jsxs(t.Fragment,{children:[z.length>0&&Q?t.jsx("div",{className:"scanner-col-12",children:t.jsx(Ta,{summary:Q,picks:z,topN:Ct,reuseLeftoverCash:r.reuse_leftover_cash})}):null,z.length>0?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"scanner-col-12",children:t.jsx(Ba,{picks:z,totalCapital:Number((Q==null?void 0:Q.total_capital)||0),topScore:R.reduce((a,c)=>Math.max(a,c.score),0),universeLabel:jt})}),t.jsx("div",{className:"scanner-col-12",children:t.jsx(za,{picks:z,stocks:R,topN:z.length,leftover:Number((Q==null?void 0:Q.remaining_capital)||0),rollover:r.stock_rollover})})]}):null,R.length>0?t.jsx("div",{className:"scanner-col-12",children:t.jsx(La,{stocks:R,topN:Ct,universeLabel:jt,picked:new Set(z.filter(a=>a.qty>0).map(a=>a.symbol))})}):null]}),Et=async()=>{const a=ye.find(T=>T.value===Z),c=Z==="__new__"?He.trim():String((a==null?void 0:a.label)||"").trim(),f=Z==="__new__"?"":String((a==null?void 0:a.value)||"").trim(),S=Ye.trim(),j=Pe.find(T=>T.value===ke);if(!c){K("Portfolio Name is required.");return}if(!S){K("Strategy Name is required.");return}if(!j){K("Broker is required.");return}dt(!0),l(null);try{const b={portfolio_settings:{...r,...y,strategy_name:S,portfolio_name:c,portfolio_id:f,parent_portfolio_id:Z==="__new__"?mt:"",starting_capital:Number(r.starting_capital||0),rebalance_date:String(r.rebalance_date||10),uncorrelated_asset_allocation:Number(r.uncorrelated_asset_allocation||0),entry_rank:Number(r.entry_rank||0),exit_rank:Number(r.exit_rank||0),score_date:Ae(),broker:j.brokerType==="live"?j.value:"",broker_id:j.brokerType==="live"?j.value:"",broker_type:j.brokerType,broker_name:j.label},invest_stock_data:z.map(I=>I.qty>0?I:{...I,skip_reason:Ua(I.last_price,I.Investment,Number((Q==null?void 0:Q.remaining_capital)||0),r.stock_rollover)})},U=await ze(`${ie}/save_portfolio`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)}),g=await U.json().catch(()=>({}));if(!U.ok)throw new Error((g==null?void 0:g.detail)||"Unable to invest.");g.status==="success"&&(De("Invested successfully."),_e(!1),ve())}catch(T){K(T instanceof Error?T.message:"Unable to invest.")}finally{dt(!1)}},ma=()=>{x("score"),!E&&(!R.length||D!==JSON.stringify(rt(r)))&&wt()},ua=async()=>{if(x("backtest"),m){K(`Scoring formula: ${m}`);return}if(u){K(u);return}n(!0),l(null);try{const a=await ze(`${ie}/run_backtest`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Rr(r))}),c=await a.json().catch(()=>({}));if(!a.ok)throw Na(),new Error((c==null?void 0:c.detail)||"Unable to fetch backtest.");ja(c==null?void 0:c.credits),F(c),q(r),De("Backtest fetched successfully.")}catch(a){F(null),K(a instanceof Error?a.message:"Unable to fetch backtest.")}finally{n(!1)}},ga=()=>{if(!i){K("Run backtest first to download the report.");return}const a=H??r,c=(I,J)=>{var he;return((he=I.find(ba=>ba.value===J))==null?void 0:he.label)??J},f=I=>{var J;return((J=A.find(he=>he.value===I))==null?void 0:J.label)??I.replace(/_/g," ").toUpperCase()},S=I=>`₹${Number(I||0).toLocaleString("en-IN")}`,j=[["Strategy name",a.strategy_name||"-"],["Backtest period",`${a.start_date} to ${a.end_date}`],["Starting capital",S(a.starting_capital)],["Stock universe",a.indexes.map(I=>{var J;return((J=k.find(he=>he.value===I))==null?void 0:J.label)??I}).join(", ")||"-"],["Stock price filter",zt(a)],["Stock rollover",a.stock_rollover?"On: a stock too expensive for its share is replaced by the next ranked one":"Off"],["Stocks to hold (entry rank)",`Top ${a.entry_rank}`],["Exit rank",`Sell when rank drops below ${a.exit_rank}`],["Position sizing",c(Wt,a.position_sizing)],["Rebalance",`${c(qt,a.rebalance_frequency)}, ${["monthly","bi-monthly","quarterly"].includes(a.rebalance_frequency)&&/^\d+$/.test(String(a.rebalance_date))?`on day ${a.rebalance_date} of the month`:`rebalance day ${a.rebalance_date}`} · if that day is a holiday: ${c(Ut,a.alternative_rebalance_day)}`],["Scoring formula",Wa(a.formula)],["Market regime filter",a.regime_filter_status?`On · ${Nr(a)} on ${f(a.regime_filter_indexes)} · weak market: ${c(Gt,a.regime_filter_action)}`:"Off"],["Hedge asset on regime exit",a.regime_filter_status&&a.uncorrelated_asset_status?`On · ${c(Ht,a.uncorrelated_asset_type)} · ${a.uncorrelated_asset_allocation}% of the exit money${a.gold_at_start?" · bought on day 1 if the market starts weak":" · bought on the first rebalance date if the market starts weak"}`:"Off"],["Stop loss","Off"],["Reuse leftover cash",a.reuse_leftover_cash?"Yes":"No"],["Brokerage and taxes","Not included"],["Benchmark index",Te]],T=fr({strategyName:a.strategy_name,benchmark:Te,startingCapital:Number(a.starting_capital||0),settings:j,daily:de||[],metrics:i.metrics||{},closedTrades:i.closed_trades_json||[],transactions:i.trade_history||[],equityDetails:i.equity_details||[],regimeEvents:i.regime_events||[],stoplossEvents:i.stoploss_events||[],monthlyMtm:vt,monthlyRealized:kt}),b=new Blob([T],{type:"application/vnd.ms-excel;charset=utf-8;"}),U=URL.createObjectURL(b),g=document.createElement("a");g.href=U,g.download=`${(a.strategy_name||"scanner").replace(/[\\/:*?"<>|]+/g,"-")} - backtest report.xls`,document.body.appendChild(g),g.click(),document.body.removeChild(g),URL.revokeObjectURL(U),De("Backtest report downloaded successfully.")};return t.jsxs(t.Fragment,{children:[t.jsx(va,{title:"FinEdge Scanner | Backtest",description:"Sigma backtest page clone in React"}),t.jsx("style",{children:Tr}),t.jsx("style",{children:Fr}),t.jsx(Ea,{toast:o,onClose:()=>l(null)}),t.jsxs("div",{className:"scanner-backtest-page",children:[t.jsx(Ca,{pageTitle:"Backtest"}),t.jsxs("div",{className:"scanner-grid",children:[t.jsx("div",{className:"scanner-col-12",children:t.jsxs("section",{className:"sbt-form overflow-hidden rounded-2xl border border-border bg-card shadow-theme-xs",children:[t.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-border bg-gradient-to-r from-primary/10 via-transparent to-transparent px-5 py-4 sm:px-6",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_20px_-8px_rgb(var(--nx-primary-rgb)/0.8)]",children:t.jsx(Ma,{className:"size-5","aria-hidden":"true"})}),t.jsxs("div",{children:[t.jsx("h3",{className:"font-heading text-base font-bold text-heading",children:"Backtest Setup"}),t.jsx("p",{className:"text-xs text-muted",children:"Define the universe, ranking rules and risk controls, then score or run the backtest."})]})]}),t.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs",children:[t.jsx("span",{className:"rounded-full border border-border bg-surface px-3 py-1 font-medium text-body",children:r.indexes.length?`${r.indexes.length} index${r.indexes.length>1?"es":""}`:"No index"}),t.jsxs("span",{className:"rounded-full border border-border bg-surface px-3 py-1 font-medium text-body",children:[r.start_date||"--"," → ",r.end_date||"--"]})]})]}),t.jsxs("div",{className:"grid gap-4 p-4 sm:p-6 lg:grid-cols-2",children:[t.jsxs(me,{icon:Qa,title:"Strategy",hint:"Name, period and capital",children:[t.jsx(M,{label:"Strategy Name",required:!0,className:"sm:col-span-2",children:t.jsx("input",{className:ee,placeholder:"e.g. Momentum Top 20",value:r.strategy_name,onChange:a=>P("strategy_name",a.target.value)})}),t.jsx(M,{label:"Start Date",required:!0,children:t.jsx(It,{className:`${ee} text-left`,value:r.start_date,max:r.end_date||void 0,onChange:a=>P("start_date",a),placeholder:"Pick start date"})}),t.jsx(M,{label:"End Date",required:!0,children:t.jsx(It,{className:`${ee} text-left`,value:r.end_date,min:r.start_date||void 0,onChange:a=>P("end_date",a),placeholder:"Pick end date"})}),t.jsx(M,{label:"Starting Capital",required:!0,className:"sm:col-span-2",prefix:"₹",children:t.jsx("input",{className:`${ee} pl-8`,inputMode:"decimal",value:r.starting_capital,onChange:a=>P("starting_capital",a.target.value)})})]}),t.jsxs(me,{icon:Sa,title:"Stock Universe",hint:"Which stocks are eligible",children:[t.jsx("div",{className:"sbt-multi",children:t.jsx(Ir,{label:"Universe",options:k,value:r.indexes,onChange:a=>P("indexes",a)})}),t.jsx("div",{children:t.jsx(Ra,{label:"Sector",options:v,value:r.sectors,placeholder:"All sectors",onChange:a=>P("sectors",a)})}),t.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:col-span-2",children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Price Filter",t.jsx(ge,{label:"Price Filter"})]}),t.jsx("p",{className:"text-xs text-muted",children:"Only buy stocks in this price range. A stock you hold is sold only by Exit Rank."})]}),t.jsx(Je,{checked:r.price_filter_status,onChange:a=>P("price_filter_status",a),label:"Price filter"})]}),t.jsx(M,{label:"Min Price",required:r.price_filter_status,prefix:"₹",children:t.jsx("input",{className:`${ee} pl-8`,inputMode:"decimal",value:r.stock_price_min,onChange:a=>P("stock_price_min",a.target.value),disabled:!r.price_filter_status})}),t.jsx(M,{label:"Max Price",required:r.price_filter_status,prefix:"₹",children:t.jsx("input",{className:`${ee} pl-8`,inputMode:"decimal",value:r.stock_price_max,onChange:a=>P("stock_price_max",a.target.value),disabled:!r.price_filter_status})}),r.price_filter_status?t.jsx("p",{className:`text-xs sm:col-span-2 ${u?"font-medium text-red-600 dark:text-red-400":"text-muted"}`,children:u||`Stocks priced ${zt(r)}. 0 means no limit on that side.`}):null]}),t.jsxs(me,{icon:Aa,title:"Portfolio Rules",hint:"Ranking and sizing",children:[t.jsx(M,{label:"No. of Stocks in Portfolio",required:!0,children:t.jsx("input",{className:ee,inputMode:"numeric",value:r.entry_rank,onChange:a=>P("entry_rank",a.target.value)})}),t.jsx(M,{label:"Exit Rank",required:!0,children:t.jsx("input",{className:ee,inputMode:"numeric",value:r.exit_rank,onChange:a=>P("exit_rank",a.target.value)})}),t.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:self-end",children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Stock Rollover",t.jsx(ge,{label:"Stock Rollover"})]}),t.jsx("p",{className:"text-xs text-muted",children:"If a stock costs more than its share of capital, buy the next ranked stock instead (up to Exit Rank)."})]}),t.jsx(Je,{checked:r.stock_rollover,onChange:a=>P("stock_rollover",a),label:"Stock rollover"})]}),t.jsx(M,{label:"Position Sizing",required:!0,children:t.jsx(ne,{...oe,options:Wt,value:r.position_sizing,onChange:a=>P("position_sizing",a)})})]}),t.jsxs(me,{icon:nr,title:"Rebalancing",hint:"When the portfolio is reshuffled",children:[t.jsx(M,{label:"Rebalance Frequency",required:!0,children:t.jsx(ne,{...oe,options:qt,value:r.rebalance_frequency,onChange:a=>P("rebalance_frequency",a)})}),t.jsx(M,{label:"Rebalance Date",required:!0,children:t.jsx("input",{className:ee,value:r.rebalance_date,onChange:a=>P("rebalance_date",a.target.value)})}),t.jsx(M,{label:"Alternative Rebalance Day",required:!0,className:"sm:col-span-2",children:t.jsx(ne,{...oe,options:Ut,value:r.alternative_rebalance_day,onChange:a=>P("alternative_rebalance_day",a)})})]}),null,t.jsxs(me,{icon:wa,title:"Regime Filter",hint:"Step aside when the market turns",toggle:{checked:r.regime_filter_status,onChange:a=>P("regime_filter_status",a),label:"Regime filter"},children:[t.jsx(M,{label:"Indicator",required:!0,children:t.jsx(ne,{...oe,options:ot,value:r.regime_indicator,onChange:a=>{P("regime_indicator",a),P("regime_params",it(a,r.regime_timeframe))},disabled:!r.regime_filter_status})}),t.jsx(M,{label:"Timeframe",required:!0,children:t.jsx(ne,{...oe,options:wr,value:r.regime_timeframe,onChange:a=>{P("regime_timeframe",a),P("regime_params",it(r.regime_indicator,a))},disabled:!r.regime_filter_status})}),Oe(r.regime_indicator).fields.map(a=>t.jsx(M,{label:a.label,required:!0,children:t.jsx("input",{className:ee,inputMode:"decimal",placeholder:a.value,value:r.regime_params[a.key]??"",onChange:c=>P("regime_params",{...r.regime_params,[a.key]:c.target.value}),disabled:!r.regime_filter_status})},a.key)),t.jsxs("div",{className:"grid gap-3 sm:col-span-2 sm:grid-cols-2",children:[t.jsx(M,{label:"Filter Action",required:!0,children:t.jsx(ne,{...oe,options:Gt,value:r.regime_filter_action,onChange:a=>P("regime_filter_action",a),disabled:!r.regime_filter_status})}),t.jsx(M,{label:"Regime Index",required:!0,children:t.jsx(ne,{...oe,options:A,value:r.regime_filter_indexes,onChange:a=>P("regime_filter_indexes",a),disabled:!r.regime_filter_status})})]})]}),t.jsxs(me,{icon:Lt,title:"Uncorrelated Asset",hint:"Park part of the capital outside equities",toggle:{checked:Be,onChange:a=>P("uncorrelated_asset_status",a),label:"Uncorrelated asset",disabled:!r.regime_filter_status},children:[t.jsx(M,{label:"Asset Type",required:!0,children:t.jsx(ne,{...oe,options:Ht,value:r.uncorrelated_asset_type,onChange:a=>P("uncorrelated_asset_type",a),disabled:!Be})}),t.jsx(M,{label:"Allocation",required:!0,suffix:"%",children:t.jsx("input",{className:`${ee} pr-8`,inputMode:"decimal",value:r.uncorrelated_asset_allocation,onChange:a=>P("uncorrelated_asset_allocation",a.target.value),disabled:!Be})}),t.jsxs("div",{className:`flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:col-span-2 ${Be?"":"pointer-events-none opacity-50"}`,children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Buy on the first day if the market starts weak",t.jsx(ge,{label:"Buy on the first day if the market starts weak"})]}),t.jsx("p",{className:"text-xs text-muted",children:"Only when the backtest begins in a weak market and nothing is held yet. On: buy on day 1. Off: wait for the first rebalance date and buy then, if the market is still weak. Once stocks are held, rebalancing works as usual."})]}),t.jsx(Je,{checked:r.gold_at_start,onChange:a=>P("gold_at_start",a),label:"Buy on the first day if the market starts weak"})]})]}),null,t.jsx(me,{icon:Oa,title:"Scoring Formula",hint:"How each stock is ranked on every rebalance",className:"lg:col-span-2",children:t.jsx("div",{className:"sm:col-span-2",children:t.jsx(Pa,{value:r.formula,onChange:a=>P("formula",a)})})})]}),cr.createPortal(t.jsx("footer",{"data-fixed-bottom-bar":!0,className:"fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 shadow-[0_-10px_30px_-18px_rgba(1,19,22,0.35)] backdrop-blur",children:t.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6",children:[m?t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400",children:[t.jsx(Da,{className:"size-4 shrink-0","aria-hidden":"true"})," Fix the scoring formula to run: ",m]}):t.jsxs("p",{className:"text-xs text-muted",children:["Fields marked ",t.jsx("span",{className:"font-semibold text-red-500",children:"*"})," are required."]}),t.jsx("div",{className:"flex flex-wrap items-center gap-2",children:h==="score"?ra?null:t.jsxs("button",{type:"button",onClick:da,disabled:ce||E||!z.length,title:z.length?void 0:"Get a score first",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60",children:[t.jsx(qa,{className:"size-4","aria-hidden":"true"}),ce?"Investing...":"Invest Now"]}):t.jsxs(t.Fragment,{children:[G?t.jsxs("span",{className:`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-semibold ${G.unlimited?"border-border text-muted":Ee?"border-red-500/40 bg-red-500/[0.06] text-red-600 dark:text-red-400":"border-primary/30 bg-primary/[0.06] text-primary"}`,title:G.unlimited?"Admin: backtests are not limited":G.credit_mode==="one_time"?"1 credit per backtest · one-time credits, no daily reset":`1 credit per backtest · resets at ${Dt(G.resets_at??void 0)}`,children:[t.jsx(Lt,{className:"size-4","aria-hidden":"true"}),G.unlimited?"Unlimited backtests":Ee?G.credit_mode==="one_time"?"No credits left · contact your admin":`No credits left today · resets ${Dt(G.resets_at??void 0)}`:`${Ue}/${G.daily_limit} backtests left${G.credit_mode==="one_time"?"":" today"}`]}):null,t.jsxs("button",{type:"button",onClick:ca,className:"inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",children:[t.jsx(Ia,{className:"size-4","aria-hidden":"true"})," Reset"]}),t.jsxs("button",{type:"button",onClick:wt,disabled:E||!!(m||u),title:m||u||void 0,className:"inline-flex h-10 items-center gap-2 rounded-lg border border-primary bg-primary/10 px-4 text-sm font-semibold text-primary transition hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-60",children:[E?t.jsx(st,{className:"size-4 animate-spin","aria-hidden":"true"}):t.jsx(Ft,{className:"size-4","aria-hidden":"true"}),E?"Scoring…":"Score"]}),t.jsxs("button",{type:"button",onClick:ua,disabled:V||!!(m||u)||Ee,title:m||u||(Ee?(G==null?void 0:G.credit_mode)==="one_time"?"Your backtest credits are used up.":"Today's backtest credits are used up — they reset at 12:00 AM IST.":void 0),className:"inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60",children:[V?t.jsx(st,{className:"size-4 animate-spin","aria-hidden":"true"}):t.jsx(pr,{className:"size-4","aria-hidden":"true"}),V?"Running…":"Run Backtest"]})]})})]})}),document.body)]})}),t.jsx("div",{className:"scanner-col-12",children:t.jsxs("div",{role:"tablist","aria-label":"Results",className:"flex flex-wrap items-center gap-1 border-b border-border",children:[t.jsxs("button",{type:"button",role:"tab","aria-selected":h==="backtest",className:Qt(h==="backtest"),onClick:()=>x("backtest"),children:[t.jsx(Xt,{className:"size-4","aria-hidden":"true"})," Backtest Result"]}),t.jsxs("button",{type:"button",role:"tab","aria-selected":h==="score",className:Qt(h==="score"),onClick:ma,children:[t.jsx(Ft,{className:"size-4","aria-hidden":"true"})," Score"]})]})}),h==="backtest"&&!i?t.jsx("div",{className:"scanner-col-12",children:t.jsx(Jt,{busy:V,title:V?"Running backtest…":"No backtest result yet",hint:V?"This can take a little while.":"Set up your strategy above and click Run Backtest."})}):null,h==="backtest"&&i?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"scanner-col-12",children:[Number((Rt=i.metrics)==null?void 0:Rt.total_charges)>0?t.jsxs("div",{className:"rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-body",children:[t.jsxs("p",{children:["Brokerage, taxes and slippage paid:"," ",t.jsx("b",{className:"tabular-nums text-heading",children:Yt(i.metrics.total_charges)})," ","— already taken out of the results below."]}),t.jsx("p",{className:"mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted",children:Sr.map(([a,c])=>{var S;const f=(S=i.metrics.charges_breakdown)==null?void 0:S[a];return f?t.jsxs("span",{children:[c," ",t.jsx("b",{className:"tabular-nums text-body",children:Yt(f)})]},a):null})})]}):null,t.jsx(Ja,{metrics:i.metrics??{},strategyName:r.strategy_name,startDate:r.start_date,endDate:r.end_date,universes:r.indexes.map(a=>{var c;return((c=k.find(f=>f.value===a))==null?void 0:c.label)??a}),maxDrawdownPct:Math.abs(Number((be==null?void 0:be.drawdown_pct)??0)),maxDrawdownDate:String((be==null?void 0:be.date)??""),onDownload:ga})]}),t.jsx("div",{className:"scanner-col-12",children:t.jsx(or,{realized:kt,mtm:vt})}),t.jsx(ir,{chartKey:String(Bt(i)),dailyEquity:de,startingCapital:Number(r.starting_capital||0),benchmarkLabel:Te,benchmark:{value:Fe,options:A,onChange:ia,loading:oa},className:"scanner-col-12"},Bt(i)),t.jsx("div",{className:"scanner-col-12",children:t.jsx(Xa,{rows:la,benchmark:Te})})]}):null,h==="score"?R.length&&!E?pa:t.jsx("div",{className:"scanner-col-12",children:t.jsx(Jt,{busy:E,title:E?"Scoring stocks…":"No score yet",hint:E?"Ranking stocks with your current configuration.":m||u||"Click Score to rank stocks with your current configuration."})}):null]})]}),t.jsxs($a,{isOpen:We,onClose:Nt,className:"m-4 w-full max-w-[560px] overflow-hidden p-0",children:[t.jsxs("div",{className:"border-b border-border bg-surface px-5 py-4",children:[t.jsx("h4",{className:"m-0 text-base font-bold text-heading",children:"Invest Strategy"}),t.jsxs("p",{className:"m-0 mt-1 text-xs text-body",children:["Portfolio will be created at prices for ",t.jsx("strong",{className:"text-heading",children:Ae()})]})]}),t.jsxs("div",{className:"bg-card px-5 py-5",children:[t.jsxs("div",{className:"mb-4",children:[t.jsxs("span",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Portfolio",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(ge,{label:"Portfolio"})]}),t.jsx(mr,{portfolios:ye.filter(a=>a.value!==Le),selected:Z,newParentId:mt,newName:He,onSelect:Ge,onCreateUnder:a=>{Z!==Le&&Re(""),ut(a),Ge(Le)},onNameChange:Re,disabled:ce}),sa?t.jsx("p",{className:"mt-1.5 text-xs text-body",children:"Loading portfolios..."}):null]}),t.jsxs("div",{className:"mb-4",children:[t.jsxs("label",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Strategy Name",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(ge,{label:"Strategy Name"})]}),t.jsx("input",{type:"text",className:ee,placeholder:"Enter strategy name",value:Ye,onChange:a=>$e(a.target.value),onKeyDown:a=>{a.key==="Enter"&&Et()},disabled:ce,autoFocus:Z!=="__new__"})]}),t.jsxs("div",{className:"mb-1",children:[t.jsxs("label",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Broker",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(ge,{label:"Broker"})]}),t.jsx(ne,{...oe,options:Pe,value:ke,onChange:a=>Ve(a),disabled:ht,placeholder:"Select broker"}),ht?t.jsx("p",{className:"mt-1.5 text-xs text-body",children:"Loading broker list..."}):null]}),t.jsxs("div",{className:"mt-5 flex justify-end gap-3",children:[t.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[82px] items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",onClick:Nt,disabled:ce,children:"Cancel"}),t.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[120px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70",onClick:Et,disabled:ce||!(Z==="__new__"?He.trim():String(((Pt=ye.find(a=>a.value===Z))==null?void 0:Pt.label)||"").trim())||!Ye.trim()||!ke,children:ce?"Investing...":"Invest Now"})]})]})]})]})}export{ps as default};
