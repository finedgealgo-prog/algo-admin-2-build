import{i as fa,r as p,j as t,q as _a,m as ya,x as ka,a as va,y as Sa,P as wa,k as Na,A as ja,z as It,C as ea,f as Le,w as Ca,D as Ea}from"./index-D6SUgMax.js";import{P as $a}from"./PageBreadCrumb-NF0JJixf.js";import{S as Ra}from"./StatusToast-D9zPQG0f.js";import{M as Pa}from"./index-DZO_rGHK.js";import{D as Ft}from"./DateInput-CMx4cisL.js";import{S as ne}from"./Select-3nXYXKke.js";import{u as Da,c as Tt,M as Ia,F as Fa,C as Ta,R as Ba}from"./scannerDataRange-DJI5U3t-.js";import{v as za,E as La,d as Ma,e as Aa,f as Oa,S as qa,F as me,a as O,b as Z,I as ge,T as Xe,L as Ua,g as oe,c as Wa,R as Ya,C as Bt,B as ta,u as Ze,s as Ga,t as Ha,r as Va}from"./EodResults-C7ZroQga.js";import{g as Ka,P as Qa,T as Ja}from"./portfolioTree-5I5-Haxq.js";import{P as zt}from"./plus-DfKyV7R9.js";import{C as Xa}from"./check-DKPrD4gu.js";import{T as Za,B as er}from"./BacktestResultsOverview-DRl5_Vhq.js";import{D as tr}from"./DailyReportTable-D41ulmdl.js";import{p as ar,a as rr,b as sr,c as nr,w as or,C as ir,M as lr,N as cr,r as Lt}from"./backtestCharts-lI_s8cd6.js";import{p as dr,a as Mt,b as aa}from"./priceFilter-DLIvH5Mm.js";import{r as pr}from"./index-W0aW9Veh.js";import{R as mr}from"./refresh-cw-Clg2E6JS.js";import{C as At}from"./coins-DzhlapRp.js";import{L as nt}from"./loader-circle-yZzP5xqb.js";import"./calendar-days-D2wApZew.js";import"./scale-BRqCwc3w.js";import"./shield-check-6W6PtIui.js";import"./list-checks-CZFFz6zK.js";import"./circle-check-a16bdy4u.js";import"./file-text-Cn1wL1et.js";import"./arrow-right-iG2pwN15.js";import"./info-CiGflLWE.js";import"./banknote-SKXcthA-.js";import"./trending-down-CV0nAj1C.js";import"./trending-up-DuzzqB8W.js";import"./react-apexcharts.min-uxgrcfON.js";/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ur=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],gr=fa("play",ur),Me="__new__";function br({portfolios:e,selected:s,newParentId:r,newName:d,onSelect:m,onCreateUnder:b,onNameChange:g,disabled:h}){const[$,z]=p.useState(new Set),k=p.useMemo(()=>Ka(e),[e]),G=s===Me,Q=v=>z(E=>{const T=new Set(E);return T.delete(v)||T.add(v),T}),S=v=>{z(E=>new Set([...E].filter(T=>T!==v))),b(v)},R=v=>t.jsx("div",{className:"py-1 pl-1 pr-2",children:t.jsx("input",{type:"text",autoFocus:!0,value:d,disabled:h,onChange:E=>g(E.target.value),"aria-label":v?`New sub portfolio under ${v}`:"New portfolio name",placeholder:v?`Sub portfolio name under ${v}`:"Enter portfolio name",className:"h-9 w-full rounded-lg border border-primary bg-card px-3 text-sm text-heading outline-none ring-4 ring-primary/15 placeholder:text-muted"})}),L=v=>(k.get(v)??[]).map(E=>{const T=k.has(E.value),M=!$.has(E.value),re=s===E.value,n=G&&r===E.value;return t.jsxs("li",{children:[t.jsxs("div",{className:`group flex items-center gap-1 rounded-lg pl-0.5 pr-1.5 transition ${re?"bg-primary/12":"hover:bg-primary/[0.06]"}`,children:[T?t.jsx("button",{type:"button",onClick:()=>Q(E.value),"aria-expanded":M,"aria-label":`${M?"Collapse":"Expand"} ${E.label}`,className:"flex size-6 shrink-0 items-center justify-center rounded text-muted hover:text-primary",children:t.jsx(_a,{className:`size-4 transition-transform ${M?"rotate-90":""}`,"aria-hidden":"true"})}):t.jsx("span",{className:"size-6 shrink-0"}),t.jsxs("button",{type:"button",disabled:h,"aria-pressed":re,onClick:()=>m(E.value),className:`flex min-w-0 flex-1 items-center gap-2 py-2 text-left text-[13.5px] ${re?"font-semibold text-primary":"font-medium text-heading"}`,children:[t.jsx(Qa,{open:T&&M}),t.jsx("span",{className:"truncate",children:E.label}),re?t.jsx(Xa,{className:"size-4 shrink-0","aria-hidden":"true"}):null]}),t.jsxs("button",{type:"button",disabled:h,onClick:()=>S(E.value),title:`Add sub portfolio under ${E.label}`,className:"inline-flex h-6 shrink-0 items-center gap-1 rounded-md border border-border bg-card px-1.5 text-[11px] font-semibold text-muted transition hover:border-primary hover:text-primary",children:[t.jsx(zt,{className:"size-3","aria-hidden":"true"})," Sub"]})]}),T&&M||n?t.jsxs("ul",{className:Ja,children:[n?t.jsx("li",{children:R(E.label)}):null,M?L(E.value):null]}):null]},E.value)});return t.jsxs("div",{className:"overflow-hidden rounded-lg border border-border bg-card",children:[t.jsx("div",{className:"max-h-[230px] overflow-auto p-1.5 [scrollbar-width:thin]",children:e.length?t.jsx("ul",{children:L("")}):t.jsx("p",{className:"px-2 py-2 text-[12.5px] text-muted",children:"No portfolios yet."})}),t.jsx("div",{className:"border-t border-border bg-surface/60 p-1.5",children:G&&!r?R(""):t.jsxs("button",{type:"button",disabled:h,onClick:()=>S(""),className:"flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-semibold text-primary transition hover:bg-primary/10",children:[t.jsx(zt,{className:"size-4","aria-hidden":"true"})," New portfolio"]})})]})}const Ae=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],y=e=>{if(e==null||e==="")return null;const s=Number(e);return Number.isFinite(s)?s:null},Y=e=>{const s=String(e??"").trim();return/^\d{4}-\d{2}-\d{2}/.test(s)?s.slice(0,10):""},ct=e=>new Date(`${e}T00:00:00`),fe=e=>e?ct(e).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}):"",et=e=>e?ct(e).toLocaleDateString("en-GB",{weekday:"long"}):"",hr=e=>{const[s,r]=e.split("-");return`${Ae[Number(r)-1]??r} ${s}`},Ot=e=>{const s=ct(e);return s.setDate(s.getDate()-(s.getDay()+6)%7),`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`},ue=(e,s)=>e>0?(s/e-1)*100:null,N=(e,s=2)=>e===null?null:Math.round(e*10**s)/10**s,qt=e=>e===null?"":`${e>0?"+":""}${e.toFixed(2)}%`,_e=e=>{const s=String(e??"");return s.toLowerCase().startsWith("gold_bees")?"GOLD BEES (hedge)":s},xr={BUY_REBALANCE:"Buy · rebalance",SELL_REBALANCE:"Sell · rebalance (dropped below exit rank)",SELL_SIGNAL:"Sell · market regime exit",BUY_REENTER:"Buy · re-entry after regime exit",BUY_GOLDBEES:"Buy Gold BeES · regime exit hedge",SELL_GOLDBEES:"Sell Gold BeES · back to stocks",SKIPPED_NO_PRICE:"Skipped · no price that day",SELL_STOPLOSS:"Sell · stop-loss hit",STOPLOSS_SELL:"Sell · stop-loss hit",BUY_STOPLOSS_REPLACE:"Buy · replacement after stop-loss"},tt=e=>{const s=String(e??"").toUpperCase();return xr[s]??s.toLowerCase().replace(/_/g," ").replace(/^\w/,r=>r.toUpperCase())},se=(e,s="text")=>({v:e,k:s}),ot=e=>[{v:e,style:"title"}],je=e=>[{v:e,style:"note"}],we=e=>[{v:e,style:"section"}],le=[],ra=e=>e.map(s=>({v:s,style:"hdr"}));function pe(e,s,r,d,m,b="Nothing to show for this backtest."){const g=[ot(s),je(r),le,ra(d.map(h=>h[0]))];return m.length||g.push([{v:b,style:"note"}]),m.forEach(h=>g.push(h.map(($,z)=>{var k;return se($,((k=d[z])==null?void 0:k[1])??"text")}))),{name:e,widths:d.map(h=>Math.max(Math.round(h[2]*.8),Math.round(h[0].length*5.8+12))),rows:g,freezeRows:4}}function fr(e){const s=e.span?` ss:MergeAcross="${e.span}"`:"";if(e.style)return e.v===null||e.v===void 0||e.v===""?`<Cell ss:StyleID="${e.style}"${s}/>`:`<Cell ss:StyleID="${e.style}"${s}><Data ss:Type="String">${Ce(e.v)}</Data></Cell>`;const r=e.k??"text";if(e.v===null||e.v===void 0||e.v==="")return`<Cell${s}/>`;if(r==="date"){const d=Y(e.v);return d?`<Cell ss:StyleID="date"><Data ss:Type="DateTime">${d}T00:00:00.000</Data></Cell>`:`<Cell><Data ss:Type="String">${Ce(e.v)}</Data></Cell>`}if(r==="money"||r==="pct"||r==="int"||r==="num"){const d=y(e.v);return d===null?`<Cell ss:StyleID="right"><Data ss:Type="String">${Ce(e.v)}</Data></Cell>`:`<Cell ss:StyleID="${r}"><Data ss:Type="Number">${d}</Data></Cell>`}return`<Cell${r==="bold"?' ss:StyleID="bold"':""}><Data ss:Type="String">${Ce(e.v)}</Data></Cell>`}function Ce(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _r(e){const s=e.widths.map((m,b)=>`<Column ss:Index="${b+1}" ss:Width="${m}"/>`).join(""),r=e.rows.map(m=>`<Row${m.some(b=>b.style==="hdr")?' ss:AutoFitHeight="0" ss:Height="33"':""}>${m.map(fr).join("")}</Row>`).join(""),d=e.freezeRows?`<WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>${e.freezeRows}</SplitHorizontal><TopRowBottomPane>${e.freezeRows}</TopRowBottomPane><ActivePane>2</ActivePane><Panes><Pane><Number>3</Number></Pane><Pane><Number>2</Number><ActiveRow>${e.freezeRows}</ActiveRow></Pane></Panes></WorksheetOptions>`:"";return`<Worksheet ss:Name="${Ce(e.name.slice(0,31))}"><Table>${s}${r}</Table>${d}</Worksheet>`}const ae="<Interior/><Borders/>",yr=`<Styles>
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
</Styles>`;function at(e,s,r,d){var $,z;const m=[];let b=(($=e[0])==null?void 0:$.portfolio)??0,g=((z=e[0])==null?void 0:z.index)??0,h=null;return e.forEach(k=>{const G=s(k.date);(!h||h.key!==G)&&(h&&(b=h.close,g=h.idxClose||g),h={key:G,label:"",first:k.date,last:k.date,open:b,close:k.portfolio,idxOpen:g,idxClose:k.index,worstDd:0},m.push(h)),h.last=k.date,h.close=k.portfolio,k.index>0&&(h.idxClose=k.index),h.worstDd=Math.min(h.worstDd,d.get(k.date)??0)}),m.forEach(k=>k.label=r(k.key,k.first,k.last)),m}function kr(e){var re;const s=[...e.daily].filter(n=>Y(n.date)&&Number(n.portfolio)>0).map(n=>({date:Y(n.date),portfolio:Number(n.portfolio),index:Number(n.index)||0})).sort((n,o)=>n.date.localeCompare(o.date)),r=e.metrics,d=e.benchmark,m=s[0],b=s[s.length-1],g=(m==null?void 0:m.portfolio)??e.startingCapital,h=(b==null?void 0:b.portfolio)??y(r.final_capital)??g,$=new Map,z=[];let k=0;s.forEach(n=>{k=Math.max(k,n.portfolio);const o=k>0?(n.portfolio/k-1)*100:0;$.set(n.date,o),z.push({peak:k,ddRs:n.portfolio-k,dd:o})});const G=s.reduce((n,o)=>{const l=$.get(o.date)??0;return!n||l<n.dd?{date:o.date,dd:l}:n},null),Q=e.closedTrades.map(n=>({stock:_e(n.symbol??n.stock),buyDate:Y(n.buy_date),buyPrice:y(n.buy_price),sellDate:Y(n.sell_date),sellPrice:y(n.sell_price),qty:y(n.qty),pnl:y(n.pnl),roi:y(n.roi),days:y(n.holding_days),peakPct:y(n.peak_profit_percent),dipPct:y(n.peak_drawdown_percent)})).sort((n,o)=>n.sellDate.localeCompare(o.sellDate)||n.stock.localeCompare(o.stock)),S=Q.reduce((n,o)=>n+(o.pnl??0),0),R=n=>{const o=n.filter(u=>(u.roi??0)>0).length,l=n.filter(u=>(u.roi??0)<0).length;return{count:n.length,wins:o,losses:l,pnl:n.reduce((u,i)=>u+(i.pnl??0),0)}},L=n=>{const o=new Map;return Q.forEach(l=>{if(!l.sellDate)return;const u=n(l.sellDate);o.set(u,[...o.get(u)??[],l])}),o},v=[];{const n=[ot(`Backtest Report · ${e.strategyName||"Strategy"}`),je(`Generated ${new Date().toLocaleString("en-IN")} · all values in ₹ unless marked %`),le,we("Strategy settings"),...e.settings.map(([B,V])=>[se(B,"bold"),{v:V,style:"wrap"}]),le,we("Results")],o=(B,V,U="text",be="")=>[se(B,"bold"),se(V,U),{v:be,style:"note"}],l=h-g,u=m&&b&&m.index>0?ue(m.index,b.index):null,i=ue(g,h),A=e.monthlyMtm.years.flatMap(B=>Object.values(e.monthlyMtm.dataMap[B]||{})),q=Y(r.drawdown_start_date),I=Y(r.drawdown_recovery_date);n.push(o("Data from",m==null?void 0:m.date,"date","first trading day in the backtest"),o("Data until",b==null?void 0:b.date,"date","last trading day with prices"),o("Starting capital",g,"money"),o("Final portfolio value",h,"money","stocks at market value + cash"),o("Net profit / loss",N(l),"money"),o("Total return",N(i),"pct"),o("CAGR",y(r.gagr),"pct","compounded yearly growth rate"),o(`${d} return`,N(u),"pct","benchmark over the same days"),o("Outperformance",i!==null&&u!==null?N(i-u):"","pct",`strategy return minus ${d} return (percentage points)`),o("Months with a gain",`${A.filter(B=>B>0).length} of ${A.length}`,"text","portfolio-value basis"),le,o("Max drawdown",G?N(G.dd):"","pct","largest fall from a previous high (daily values)"),o("Drawdown started (peak) on",q,"date"),o("Lowest point on",G==null?void 0:G.date,"date"),o("Recovered on",I||"Not recovered yet",I?"date":"text"),o("Drawdown length (days)",y(r.drawdown_duration_days),"int"),le,o("Cash at the end",y(r.idle_cash),"money","not invested on the last day"),o("Stocks held at the end",y((re=e.equityDetails[e.equityDetails.length-1])==null?void 0:re.holdings_count),"int"),o("Realized profit / loss",N(S),"money","from closed trades (see Closed Trades)"),o("Unrealized profit / loss",N(l-S),"money","on positions still open at the end"),le,o("Trades closed",y(r.total_trades)??Q.length,"int","each buy that was later sold"),o("Winning trades",y(r.no_of_winners),"int"),o("Losing trades",y(r.no_of_losers),"int"),o("Win rate",y(r.win_rate_percent),"pct"),o("Average winning trade",y(r.avg_winners_roi_percent),"pct"),o("Average losing trade",y(r.avg_losers_roi_percent),"pct"),o("Reward to risk",y(r.risk_reward),"num","average win ÷ average loss"),o("Trades per year (average)",y(r.avg_trades_per_year),"num"),o("Best trade",r.biggest_winner_stock?`${_e(r.biggest_winner_stock)} ${qt(y(r.biggest_winner_roi_percent))} · ${fe(Y(r.biggest_winner_holding_start_date))} → ${fe(Y(r.biggest_winner_holding_end_date))} (${r.biggest_winner_holding_days??"-"} days)`:""),o("Worst trade",r.biggest_loser_stock?`${_e(r.biggest_loser_stock)} ${qt(y(r.biggest_loser_roi_percent))} · ${fe(Y(r.biggest_loser_holding_start_date))} → ${fe(Y(r.biggest_loser_holding_end_date))} (${r.biggest_loser_holding_days??"-"} days)`:""),le,we("Sheets in this report"),...[["Monthly Returns","month-by-month return % in a Year × Month grid (portfolio value and realized)"],["Monthly Summary","each month: start / end value, profit, return, drawdown, benchmark, trades"],["Weekly Summary","the same week by week"],["Yearly Summary","the same year by year"],["Daily Portfolio","every trading day: value, cash, holdings, day P&L, drawdown, benchmark"],["Closed Trades","every completed trade with buy / sell, profit and holding days"],["Transactions","every buy and sell order in date order"],["Regime Events","exits to cash and re-entries made by the market regime filter"],["Stop Loss Exits","positions sold because the stop-loss was hit"]].map(([B,V])=>[se(B,"bold"),se(V)])),v.push({name:"Summary",widths:[210,300,330],rows:n})}{const n=l=>[ra(["Year",...Ae,"Year Total"]),...l.years.map(u=>[se(u,"bold"),...Ae.map((i,A)=>{var I;const q=(I=l.dataMap[u])==null?void 0:I[A+1];return q===void 0?se("-"):se(N(q),"pct")}),se(N(l.yearTotals[u]??0),"pct")])],o=[ot("Monthly Returns"),je("Two views of the same months. A dash means no change (portfolio value) or nothing sold (realized)."),le,we("Portfolio value (mark-to-market) · same as the page's Monthly tab and NAV chart"),je("Month-end value vs previous month-end, open positions counted at market price. Year total is compounded."),...n(e.monthlyMtm),le,we("Realized P&L · profit booked when positions are sold"),je("Profit on positions sold in the month ÷ (starting capital + profit booked before the month). Year total is the sum of the months."),...n(e.monthlyRealized)];v.push({name:"Monthly Returns",widths:[60,...Ae.map(()=>62),80],rows:o})}const E=n=>[[n,"text",150],["First trading day","date",95],["Last trading day","date",95],["Value at start (₹)","money",110],["Value at end (₹)","money",110],["Profit / loss (₹)","money",105],["Return %","pct",70],["Total profit so far (₹)","money",120],["Total return so far %","pct",95],["Worst drawdown %","pct",90],[`${d} close`,"num",90],[`${d} return %`,"pct",90],["Trades closed","int",70],["Winners","int",60],["Losers","int",60],["Realized P&L (₹)","money",110]],T=(n,o)=>n.map(l=>{const u=R(o.get(l.key)??[]);return[l.label,l.first,l.last,N(l.open),N(l.close),N(l.close-l.open),N(ue(l.open,l.close)),N(l.close-g),N(ue(g,l.close)),N(l.worstDd),N(l.idxClose),N(ue(l.idxOpen,l.idxClose)),u.count,u.wins,u.losses,N(u.pnl)]}),M=n=>n.slice(0,7);v.push(pe("Monthly Summary","Monthly Summary","Each month from its start value (previous month's close) to its last trading day. Worst drawdown = lowest point vs the running high during the month. Trades are counted in the month they were sold.",E("Month"),T(at(s,M,n=>hr(n),$),L(M))),pe("Weekly Summary","Weekly Summary","Each week (Monday to Friday) from the previous week's close to its last trading day.",E("Week"),T(at(s,Ot,(n,o,l)=>`${fe(o)} – ${fe(l)}`,$),L(Ot))),pe("Yearly Summary","Yearly Summary","Each calendar year from the previous year's close (or day one) to its last trading day.",E("Year"),T(at(s,n=>n.slice(0,4),n=>n,$),L(n=>n.slice(0,4)))));{const n=new Map;e.equityDetails.forEach(l=>n.set(Y(l.date),l));const o=s.map((l,u)=>{const i=s[u-1],A=n.get(l.date),q=y(A==null?void 0:A.cash),I=i?l.portfolio-i.portfolio:0,B=i&&i.index>0&&l.index>0?l.index-i.index:null;return[l.date,et(l.date),N(l.portfolio),q===null?"":N(q),q===null?"":N(l.portfolio-q),y(A==null?void 0:A.holdings_count)??"",N(I),i?N(ue(i.portfolio,l.portfolio)):0,N(z[u].peak),N(z[u].ddRs),N(z[u].dd),l.index>0?N(l.index):"",B===null?"":N(B),B===null||!i?"":N(ue(i.index,l.index))]});v.push(pe("Daily Portfolio","Daily Portfolio",`Every trading day. Portfolio value = stocks at that day's close + cash. Drawdown = fall from the highest value so far. ${d} values are the index's actual closing points.`,[["Date","date",85],["Day","text",75],["Portfolio value (₹)","money",110],["Cash (₹)","money",95],["Invested in stocks (₹)","money",120],["Stocks held","int",65],["Day profit / loss (₹)","money",110],["Day return %","pct",75],["Highest value so far (₹)","money",125],["Below high (₹)","money",100],["Drawdown %","pct",80],[`${d} close`,"num",90],[`${d} change`,"num",85],[`${d} change %`,"pct",90]],o))}v.push(pe("Closed Trades","Closed Trades","Each position that was bought and later sold, oldest exit first. Return % is on the buy price. Best / worst during holding = highest gain and deepest dip while the stock was held.",[["Stock","text",120],["Buy date","date",85],["Buy price (₹)","money",90],["Sell date","date",85],["Sell price (₹)","money",90],["Quantity","int",65],["Amount invested (₹)","money",115],["Profit / loss (₹)","money",105],["Return %","pct",70],["Result","text",55],["Days held","int",60],["Best during holding %","pct",110],["Worst during holding %","pct",115]],Q.map(n=>[n.stock,n.buyDate,n.buyPrice,n.sellDate,n.sellPrice,n.qty,n.buyPrice!==null&&n.qty!==null?N(n.buyPrice*n.qty):"",N(n.pnl),n.roi,(n.roi??0)>0?"Win":(n.roi??0)<0?"Loss":"Flat",n.days,n.peakPct,n.dipPct]),"No trades were closed in this backtest."));{const n=e.transactions.filter(o=>String(o.action??"").toUpperCase()!=="END_OF_BACKTEST");v.push(pe("Transactions","Transactions","Every order in date order. Amount = quantity × price. Cash after = cash left once the order is filled.",[["Date","date",85],["Stock","text",120],["Order","text",260],["Quantity","int",65],["Price (₹)","money",90],["Amount (₹)","money",110],["Cash after (₹)","money",110]],n.map(o=>{const l=y(o.shares??o.qty),u=y(o.price);return[Y(o.date),_e(o.symbol),tt(o.action),l,u,l!==null&&u!==null?N(l*u):"",y(o.cash_after)]}),"No orders were placed."))}{const n=[];e.regimeEvents.forEach(o=>{const l=o.signal==="Sell",u=Y(o.signal_date),i=Y(l?o.sell_date:o.buy_date)||u,A=l?"Exit · market turned weak":"Re-enter · market turned strong",q=(I,B)=>{if(!I)return;const V=y(I.qty),U=y(I.price);n.push([u,et(u),A,Y(I.date)||i,tt(B),_e(I.symbol??"gold_bees"),V,U,V!==null&&U!==null?N(V*U):"",y(I.rank)??""])};l?((o.stocks_sold??[]).forEach(I=>q(I,String(I.action??"SELL_SIGNAL"))),(o.stocks_skipped??[]).forEach(I=>q({...I,qty:"",price:""},"SKIPPED_NO_PRICE")),q(o.gold_bought,"BUY_GOLDBEES")):(q(o.gold_sold,"SELL_GOLDBEES"),(o.stocks_bought??[]).forEach(I=>q(I,String(I.action??"BUY_REENTER"))))}),v.push(pe("Regime Events","Market Regime Events","When the regime filter signals a weak market the stocks are sold (and the hedge bought, if on); when it turns strong again the strategy buys back in.",[["Signal date","date",85],["Day","text",75],["Signal","text",190],["Trade date","date",85],["Order","text",230],["Stock","text",120],["Quantity","int",65],["Price (₹)","money",90],["Amount (₹)","money",110],["Rank","int",50]],n,"The regime filter did not trigger in this backtest (or it was off)."))}return v.push(pe("Stop Loss Exits","Stop Loss Exits","Positions sold because they fell below the stop-loss level.",[["Date","date",85],["Day","text",75],["Stock","text",120],["Order","text",200],["Quantity","int",65],["Buy price (₹)","money",90],["Sell price (₹)","money",90],["Loss %","pct",70],["Rank","int",50]],e.stoplossEvents.map(n=>{const o=Y(n.date);return[o,String(n.day??"")||et(o),_e(n.symbol),tt(n.action),y(n.qty),y(n.buy_price),y(n.price),y(n.loss_percent),y(n.rank)??""]}),"No stop-loss exits in this backtest (or stop-loss was off).")),`<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet" xmlns:html="http://www.w3.org/TR/REC-html40">
${yr}
${v.map(_r).join(`
`)}
</Workbook>`}const Ut=!1,ie="https://scanner.finedgealgo.com/scanner".replace(/\/+$/,""),vr="https://algo.finedgealgo.com/algo".replace(/\/+$/,""),Sr="69dcf52711877c164638d2a7",dt="((70% * 6 Month Volatility) + (20% * 3 Month Performance) + (10% * 1 Year Performance)) / 3 Month Volatility",j={stock_rollover:!1,price_filter_status:!1,stock_price_min:"0",stock_price_max:"0",sectors:[],indexes:["nifty_50"],formula:dt,starting_capital:"300000",entry_rank:"12",exit_rank:"25",rebalance_frequency:"monthly",rebalance_date:"10",alternative_rebalance_day:"next_day",position_sizing:"equal_weight",strategy_name:"test",start_date:$r(),end_date:Oe(),regime_filter_status:!1,regime_filter:"supertrend_1_2_5",regime_indicator:"supertrend",regime_timeframe:"weekly",regime_params:{atr_period:"1",multiplier:"2.5"},regime_filter_action:"go_cash",regime_filter_indexes:"nifty_500",benchmark_index:"nifty_500",uncorrelated_asset_status:!1,uncorrelated_asset_type:"gold_bees",uncorrelated_asset_allocation:"100",score_model:"current",stoploss_status:!1,stoploss_percent:"0",stoploss_rebalance_timing:"same_day",reuse_leftover_cash:!1,charges_status:!1,gold_at_start:!1,brokerage_per_order:"0",slippage_percent:"0"},Wt=[{value:"weekly",label:"Weekly"},{value:"bi-weekly",label:"Bi-Weekly"},{value:"monthly",label:"Monthly"},{value:"bi-monthly",label:"Bi-Monthly"},{value:"quarterly",label:"Quarterly"}],Yt=[{value:"next_day",label:"Next Day"},{value:"previous_day",label:"Previous Day"}],Gt=[{value:"equal_weight",label:"Equal Weight"}],wr=!1,Nr=!1,jr=[["brokerage","Brokerage"],["stt","STT"],["exchange","Exchange"],["sebi","SEBI"],["stamp_duty","Stamp duty"],["gst","GST"],["dp","DP charges"],["slippage","Slippage"]],Ht=e=>`₹${Math.round(Number(e)||0).toLocaleString("en-IN")}`,it=[{value:"supertrend",label:"Supertrend",fields:[{key:"atr_period",label:"ATR Period",value:"1"},{key:"multiplier",label:"Multiplier",value:"2.5"}]},{value:"ma",label:"Moving Average",fields:[{key:"period",label:"Period",value:"30"}]},{value:"rsi",label:"RSI",fields:[{key:"period",label:"Period",value:"14"},{key:"level",label:"Sell Below",value:"50"}]},{value:"macd",label:"MACD",fields:[{key:"fast",label:"Fast",value:"12"},{key:"slow",label:"Slow",value:"26"},{key:"signal",label:"Signal",value:"9"}]}],Cr=[{value:"weekly",label:"Weekly"},{value:"monthly",label:"Monthly"}],qe=e=>it.find(s=>s.value===e)??it[0],lt=(e,s)=>{const r=Object.fromEntries(qe(e).fields.map(d=>[d.key,d.value]));return e==="ma"&&s==="monthly"&&(r.period="10"),r},Er=e=>{const s=qe(e.regime_indicator),r=s.fields.map(d=>`${d.label} ${e.regime_params[d.key]||d.value}`).join(", ");return`${e.regime_timeframe==="monthly"?"Monthly":"Weekly"} ${s.label} (${r})`},Vt=[{value:"half_portfolio",label:"Half Portfolio"},{value:"go_cash",label:"Go Cash"}],Kt=[{value:"gold_bees",label:"Gold Bees"}];function sa(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Oe(){return sa(new Date)}function $r(){const e=new Date;return e.setFullYear(e.getFullYear()-1),sa(e)}function Rr(e,s){return e.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(r,d,m)=>{const b=m.split(",").map(g=>g.trim()).filter(Boolean).map(g=>g.startsWith(s)?g:`${s} ${g}`).join(", ");return b?`${d}
  ${b} {`:r})}function Qt(e){return(e||[]).map(s=>({label:String((s==null?void 0:s.label)??(s==null?void 0:s.value)??"").replace(/_/g," ").replace(/\b\w/g,r=>r.toUpperCase()),value:String((s==null?void 0:s.value)??"")}))}function Pr(e){return(e||[]).map(s=>({label:String((s==null?void 0:s.industry_name)??(s==null?void 0:s.label)??(s==null?void 0:s.value)??""),value:String((s==null?void 0:s.industry_name)??(s==null?void 0:s.value)??(s==null?void 0:s.label)??"")}))}function rt(e){if(Array.isArray(e))return e.map(s=>String(s??"").trim()).filter(Boolean);if(typeof e=="string"){const s=e.trim();return s?[s]:[]}return[]}function Jt(e,s){if(typeof e=="string"){const r=e.trim();if(/^\d{4}-\d{2}-\d{2}$/.test(r))return r;if(r.length>=10&&/^\d{4}-\d{2}-\d{2}/.test(r))return r.slice(0,10);const d=new Date(r);if(!Number.isNaN(d.getTime()))return d.toISOString().slice(0,10)}return s}function Dr(e){const s=rt(e.alternative_rebalance_days)[0]||(typeof e.alternative_rebalance_day=="string"?e.alternative_rebalance_day:"")||j.alternative_rebalance_day;return{stock_rollover:e.stock_rollover===!0,price_filter_status:typeof e.price_filter_status=="boolean"?e.price_filter_status:Number(e.stock_price_min||0)>0||Number(e.stock_price_max||0)>0,stock_price_min:String(e.stock_price_min??j.stock_price_min),stock_price_max:String(e.stock_price_max??j.stock_price_max),sectors:rt(e.sectors),indexes:rt(e.indexes).filter(r=>ta.has(r)),formula:String(e.formula??j.formula),starting_capital:String(e.starting_capital??j.starting_capital),entry_rank:String(e.entry_rank??j.entry_rank),exit_rank:String(e.exit_rank??j.exit_rank),rebalance_frequency:String(e.rebalance_frequency??j.rebalance_frequency),rebalance_date:String(e.rebalance_date??j.rebalance_date),alternative_rebalance_day:s,position_sizing:String(e.position_sizing??j.position_sizing),strategy_name:String(e.strategy_name??j.strategy_name),start_date:Jt(e.start_date,j.start_date),end_date:Jt(e.end_date,j.end_date),regime_filter_status:typeof e.regime_filter_status=="boolean"?e.regime_filter_status:j.regime_filter_status,regime_filter:String(e.regime_filter??j.regime_filter),regime_indicator:String(e.regime_indicator||j.regime_indicator),regime_timeframe:String(e.regime_timeframe||j.regime_timeframe),regime_params:{...lt(String(e.regime_indicator||j.regime_indicator),String(e.regime_timeframe||j.regime_timeframe)),...Object.fromEntries(Object.entries(e.regime_params??{}).map(([r,d])=>[r,String(d)]))},regime_filter_action:String(e.regime_filter_action??j.regime_filter_action),regime_filter_indexes:String(e.regime_filter_indexes??j.regime_filter_indexes),benchmark_index:String(e.benchmark_index??e.regime_filter_indexes??j.benchmark_index),uncorrelated_asset_status:typeof e.uncorrelated_asset_status=="boolean"?e.uncorrelated_asset_status:j.uncorrelated_asset_status,uncorrelated_asset_type:String(e.uncorrelated_asset_type??j.uncorrelated_asset_type),uncorrelated_asset_allocation:String(e.uncorrelated_asset_allocation??j.uncorrelated_asset_allocation),score_model:"current",stoploss_status:typeof e.stoploss_status=="boolean"?e.stoploss_status:j.stoploss_status,stoploss_percent:String(e.stoploss_percent??j.stoploss_percent),stoploss_rebalance_timing:String(e.stoploss_rebalance_timing??j.stoploss_rebalance_timing),reuse_leftover_cash:typeof e.reuse_leftover_cash=="boolean"?e.reuse_leftover_cash:j.reuse_leftover_cash,charges_status:e.charges_status===!0,gold_at_start:e.gold_at_start===!0,brokerage_per_order:String(e.brokerage_per_order??j.brokerage_per_order),slippage_percent:String(e.slippage_percent??j.slippage_percent)}}function st(e){const s=aa(e);return{index_name:e.indexes,sectors:e.sectors,min_price:s.min,max_price:s.max,top_n:Number(e.entry_rank||0),total_capital:Number(e.starting_capital||0),score_date:Oe(),formula:e.formula||dt,score_model:e.score_model||"current",reuse_leftover_cash:e.reuse_leftover_cash,stock_rollover:e.stock_rollover,exit_rank:Number(e.exit_rank||0)}}function Ir(e){const s=aa(e);return{stock_rollover:e.stock_rollover,price_filter_status:e.price_filter_status,stock_price_min:s.min??0,stock_price_max:s.max??0,sectors:e.sectors,indexes:e.indexes,formula:e.formula||dt,starting_capital:Number(e.starting_capital||0),entry_rank:Number(e.entry_rank||0),exit_rank:Number(e.exit_rank||0),rebalance_frequency:e.rebalance_frequency,rebalance_date:String(e.rebalance_date||10),alternative_rebalance_day:e.alternative_rebalance_day,position_sizing:e.position_sizing,strategy_name:e.strategy_name,start_date:e.start_date,end_date:e.end_date,regime_filter_status:e.regime_filter_status,charges_status:Nr,gold_at_start:e.gold_at_start,brokerage_per_order:Number(e.brokerage_per_order||0),slippage_percent:Number(e.slippage_percent||0),regime_filter:e.regime_filter,regime_indicator:e.regime_indicator,regime_timeframe:e.regime_timeframe,regime_params:Object.fromEntries(qe(e.regime_indicator).fields.map(r=>[r.key,Number(e.regime_params[r.key]||r.value)])),regime_filter_action:e.regime_filter_action,regime_filter_indexes:e.regime_filter_indexes,benchmark_index:e.benchmark_index,uncorrelated_asset_status:e.regime_filter_status&&e.uncorrelated_asset_status,uncorrelated_asset_type:e.uncorrelated_asset_type,uncorrelated_asset_allocation:Number(e.uncorrelated_asset_allocation||0),min_price:s.min,max_price:s.max,score_model:e.score_model||"current",stoploss_status:wr,stoploss_percent:Number(e.stoploss_percent||0),stoploss_rebalance_timing:e.stoploss_rebalance_timing,reuse_leftover_cash:e.reuse_leftover_cash}}function Fr(e,s,r,d=!1,m=0){const b=s/r;let g=0;const h=[];let $=0;const z=R=>Number(R.rank??R.Rank)||0,k=[...e].sort((R,L)=>z(R)-z(L)),Q=(m>0?Va(k,r,m,s,z,R=>Number(R.last_price||0)):k.slice(0,r)).map((R,L)=>{const v=Number(R.last_price||0),E=v>0?Math.floor(b/v):0,T=E*v;return g+=T,E===0?(h.push(L),$+=b):$+=b-T,{...R,rank:Number(R.rank??R.Rank??0),universe:String(R.universe||""),symbol:String(R.symbol||""),sector:String(R.sector||""),last_price:parseFloat(v.toFixed(2)),score:parseFloat(Number(R.score||0).toFixed(6)),qty:E,amount:parseFloat(T.toFixed(2)),Investment:parseFloat(b.toFixed(2)),kite_token:R.kite_token??R.token??"",dhan_token:R.dhan_token??""}});for(const R of h){const L=Q[R],v=Number(L.last_price||0);if(v<=0||$<v)continue;const E=d?Math.floor($/v):1,T=E*v;g+=T,$-=T,L.qty=E,L.amount=parseFloat(T.toFixed(2))}const S={total_capital:s,used_capital:parseFloat(g.toFixed(2)),remaining_capital:parseFloat((s-g).toFixed(2))};return{portfolio:Q,summary:S}}const Ne=e=>e==null||e===""||!Number.isFinite(Number(e))?void 0:Number(e);function Tr(e){return(e||[]).map(s=>({rank:Number(s.rank??s.Rank??0),universe:String(s.universe||""),symbol:String(s.symbol||""),company_name:s.company_name?String(s.company_name):void 0,sector:String(s.sector||""),last_price:parseFloat(Number(s.last_price||0).toFixed(2)),score:parseFloat(Number(s.score||0).toFixed(6)),last_price_date:s.last_price_date?String(s.last_price_date):void 0,perf_1M:Ne(s.perf_1M),perf_3M:Ne(s.perf_3M),perf_6M:Ne(s.perf_6M),perf_1Y:Ne(s.perf_1Y),vol_3M:Ne(s.vol_3M),kite_token:s.kite_token??s.token??"",dhan_token:s.dhan_token??""}))}function Br({label:e,options:s,value:r,onChange:d}){const[m,b]=p.useState(!1),g=p.useRef(null),h=p.useMemo(()=>s.map(S=>S.value),[s]),$=p.useMemo(()=>s.filter(S=>r.includes(S.value)).map(S=>S.label),[s,r]),z=s.length>0&&r.length===s.length;p.useEffect(()=>{const S=R=>{g.current&&!g.current.contains(R.target)&&b(!1)};return document.addEventListener("mousedown",S),()=>document.removeEventListener("mousedown",S)},[]);const k=S=>{if(r.includes(S)){d(r.filter(R=>R!==S));return}d([...r,S])},G=()=>{d(z?[]:h)},Q=$.length?$.length<=2?$.join(", "):`${$.slice(0,2).join(", ")} +${$.length-2}`:`Select ${e}`;return t.jsxs("div",{className:`scanner-field scanner-eod-multi-field ${m?"scanner-eod-multi-field-open":""}`,ref:g,children:[t.jsxs("label",{children:[e,"* ",t.jsx(ge,{label:e})]}),t.jsxs("button",{type:"button",className:"scanner-eod-multi-trigger",onClick:()=>b(S=>!S),children:[t.jsx("span",{className:$.length?"":"scanner-eod-multi-placeholder",children:Q}),t.jsx("span",{className:`scanner-eod-multi-caret ${m?"open":""}`,children:"▾"})]}),m?t.jsxs("div",{className:"scanner-eod-multi-panel",children:[t.jsxs("label",{className:"scanner-eod-multi-option scanner-eod-multi-option-sticky",children:[t.jsx("input",{type:"checkbox",checked:z,onChange:G}),t.jsx("span",{children:"Select All"})]}),t.jsx("div",{className:"scanner-eod-multi-list",children:s.map(S=>t.jsxs("label",{className:`scanner-eod-multi-option ${r.includes(S.value)?"selected":""}`,children:[t.jsx("input",{type:"checkbox",checked:r.includes(S.value),onChange:()=>k(S.value)}),t.jsx("span",{children:S.label})]},S.value))})]}):null]})}const zr=`
${ir}.scanner-backtest-page .sbt-form .sbt-multi .scanner-field { margin: 0; }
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
`,Lr=Rr(`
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
`,".scanner-backtest-page"),Xt=e=>`-mb-px inline-flex h-11 items-center gap-2 border-b-[3px] px-4 text-sm font-semibold transition ${e?"border-primary text-primary":"border-transparent text-muted hover:text-heading"}`;function Zt({busy:e,title:s,hint:r}){const d=e?nt:ea;return t.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-card px-4 py-14 text-center",children:[t.jsx("span",{className:"flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary",children:t.jsx(d,{className:`size-6 ${e?"animate-spin":""}`,"aria-hidden":"true"})}),t.jsx("p",{className:"font-heading text-[15px] font-bold text-heading",children:s}),t.jsx("p",{className:"text-[13px] text-muted",children:r})]})}function hs(){var Rt,Pt,Dt;const{strategyId:e=""}=ya(),s=ka(),[r,d]=p.useState(j),m=Da();p.useEffect(()=>{m.max&&d(a=>{const c=Tt(a.start_date,m),_=Tt(a.end_date,m);return c===a.start_date&&_===a.end_date?a:{...a,start_date:c,end_date:_}})},[m,r.start_date,r.end_date]);const b=p.useMemo(()=>za(r.formula),[r.formula]),g=dr(r),[h,$]=p.useState("backtest"),[z,k]=p.useState(""),[G,Q]=p.useState(null),[S,R]=p.useState([]),[L,v]=p.useState([]),[E,T]=p.useState([]),[M,re]=p.useState(!1),[n,o]=p.useState(!1),[l,u]=p.useState(null),[i,A]=p.useState(null),[q,I]=p.useState(null),[B,V]=p.useState([]),[U,be]=p.useState([]),[ee,Ee]=p.useState(null),[ce,pt]=p.useState(!1),{user:Ue}=va(),na=(Ue==null?void 0:Ue.role)==="investor",H=Sa(),We=H&&!H.unlimited?H.remaining??0:null,$e=We!==null&&We<=0,[Ye,ye]=p.useState(!1),[Ge,Re]=p.useState(""),[ke,mt]=p.useState([{value:"__new__",label:"Add New Portfolio",parentId:""}]),[ut,gt]=p.useState(""),[X,He]=p.useState("__new__"),[Ve,Pe]=p.useState(""),[oa,bt]=p.useState(!1),[De,ht]=p.useState([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0}]),[ve,Ke]=p.useState("paper_trade"),[xt,ft]=p.useState(!1);function _t(a,c,_){u({id:Date.now(),message:c,variant:a,title:_})}function Ie(a){_t("success",a)}function K(a){_t("error",a)}p.useEffect(()=>{(async()=>{try{const[c,_]=await Promise.all([fetch(`${ie}/indexes`),fetch(`${ie}/sectors`)]),[w,C]=await Promise.all([c.json(),_.json()]);if(c.ok){const F=Array.isArray(w)?w:(w==null?void 0:w.items)||[],f=Qt(F);R(f),v(W=>W.length?W:f.filter(x=>ta.has(x.value)).map(x=>({...x,label:Ze(x.value)})))}try{const F=await fetch(`${ie}/universes`);if(F.ok){const f=await F.json(),W=Array.isArray(f)?f:(f==null?void 0:f.items)||[],x=Qt(W).map(D=>({...D,label:Ze(D.value)}));x.length&&v(x)}}catch{}if(_.ok){const F=Array.isArray(C)?C:(C==null?void 0:C.items)||[];T(Pr(F))}}catch{}})()},[]),p.useEffect(()=>{var c;const a=(c=s.state)==null?void 0:c.fromEodScore;!a||e||(d({...j,...a}),A(null),V([]),u({id:Date.now(),variant:"info",message:"Filled from EOD Score. Set rebalance, regime filter and the rest, then run the backtest and invest."}),window.history.replaceState({...window.history.state,usr:null},""))},[]),p.useEffect(()=>{if(!e)return;let a=!0;return(async()=>{try{u(null);const _=await Le(`${ie}/portfolio_settings/${encodeURIComponent(e)}`),w=await _.json().catch(()=>({}));if(!_.ok)throw new Error((w==null?void 0:w.detail)||"Unable to load portfolio settings.");if(!a)return;d(Dr(w)),A(null),V([]),be([]),Ee(null),ye(!1),Re(""),Se()}catch(_){if(!a)return;K(_ instanceof Error?_.message:"Unable to load portfolio settings.")}})().catch(()=>{}),()=>{a=!1}},[e]),p.useEffect(()=>{let a=!0;if(!Ye)return()=>{a=!1};const c=async()=>{try{bt(!0);const w=await Le(`${ie}/get_portfolio`),C=await w.json().catch(()=>[]);if(!w.ok)throw new Error("Failed to load portfolios.");if(!a)return;const f=(Array.isArray(C)?C:Array.isArray(C==null?void 0:C.items)?C.items:[]).map(x=>{const D=String((x==null?void 0:x._id)||"").trim(),J=String((x==null?void 0:x.name)||"").trim();return D&&J?{value:D,label:J,parentId:String((x==null?void 0:x.parent_id)||"")}:null}).filter(x=>!!x),W=Array.from(new Map(f.map(x=>[x.value,x])).values());mt([{value:"__new__",label:"Add New Portfolio",parentId:""},...W])}catch{if(!a)return;mt([{value:"__new__",label:"Add New Portfolio",parentId:""}])}finally{a&&bt(!1)}},_=async()=>{try{ft(!0);const w=Ut?await fetch(`${vr}/broker-configurations?broker_type=live`):new Response("{}"),C=await w.json().catch(()=>({}));if(!w.ok)throw new Error("Failed to load brokers.");if(!a)return;const F=(Array.isArray(C==null?void 0:C.records)?C.records:[]).filter(f=>String((f==null?void 0:f.user_id)||"")===Sr).map(f=>{const W=String((f==null?void 0:f.name)||(f==null?void 0:f.broker_name)||"Broker").trim(),x=!!(f!=null&&f.is_logged_in)&&!(f!=null&&f.session_expired);return{value:String((f==null?void 0:f._id)||""),label:`${W} (${x?"Logged In":"Not Logged In"})`,brokerType:"live",isLoggedIn:x}}).filter(f=>f.value);ht([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0},...Ut?F:[]])}catch{if(!a)return;ht([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0}])}finally{a&&ft(!1)}};return c(),_(),()=>{a=!1}},[Ye]),p.useEffect(()=>{if(X!=="__new__"){const a=ke.find(c=>c.value===X);Pe((a==null?void 0:a.label)||"")}},[ke,X]),p.useEffect(()=>{De.some(a=>a.value===ve)||Ke("paper_trade")},[De,ve]);const yt=(i==null?void 0:i.benchmark_index)||r.benchmark_index||r.regime_filter_indexes,[Fe,Qe]=p.useState(""),Te=Fe||yt,Be=((Rt=S.find(a=>a.value===Te))==null?void 0:Rt.label)??Te.replace(/_/g," ").toUpperCase(),[Je,ia]=p.useState({}),[la,kt]=p.useState(!1);p.useEffect(()=>{Qe("")},[i]);const te=p.useMemo(()=>{var a;return(a=i==null?void 0:i.daily_equity_json)!=null&&a.length?i.daily_equity_json:i==null?void 0:i.equity_curve_json},[i==null?void 0:i.daily_equity_json,i==null?void 0:i.equity_curve_json]),de=p.useMemo(()=>{const a=Fe?Je[Fe]:void 0;if(!te||!(a!=null&&a.length))return te;let c=-1;return te.map(_=>{for(;c+1<a.length&&a[c+1].date<=_.date.slice(0,10);)c+=1;return c>=0?{..._,index:a[c].close}:_})},[te,Fe,Je]),ca=async a=>{var c,_,w,C,F;if(!(!a||a===Te)){if(a===yt){Qe("");return}if(!Je[a]){const f=(_=(c=te==null?void 0:te[0])==null?void 0:c.date)==null?void 0:_.slice(0,10),W=(C=(w=te==null?void 0:te[te.length-1])==null?void 0:w.date)==null?void 0:C.slice(0,10);if(!f||!W)return;kt(!0);try{const x=await fetch(`${ie}/index_closes?index=${encodeURIComponent(a)}&from=${f}&to=${W}`),D=await x.json().catch(()=>({}));if(!x.ok||!((F=D==null?void 0:D.items)!=null&&F.length))throw new Error("No price data for this index.");ia(J=>({...J,[a]:D.items}))}catch(x){K(x instanceof Error?x.message:"Unable to load this benchmark.");return}finally{kt(!1)}}Qe(a)}},vt=p.useMemo(()=>ar(i==null?void 0:i.monthly_roi,i==null?void 0:i.monthly_final_json,Number(r.starting_capital||0)),[i==null?void 0:i.monthly_roi,i==null?void 0:i.monthly_final_json,r.starting_capital]),St=p.useMemo(()=>rr(de),[de]),da=p.useMemo(()=>sr(de,Number(r.starting_capital||0)),[de,r.starting_capital]),wt=p.useMemo(()=>nr(de),[de]),he=p.useMemo(()=>or(wt),[wt]),ze=r.regime_filter_status&&r.uncorrelated_asset_status,P=(a,c)=>{d(_=>({..._,[a]:c}))},pa=()=>{$("backtest"),d(j),u(null),A(null),V([]),be([]),Ee(null),ye(!1),Re(""),Se()},Nt=async()=>{if($("score"),b){K(`Scoring formula: ${b}`);return}if(g){K(g);return}re(!0),u(null);try{const a=await fetch(`${ie}/eod_scoring`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(st(r))}),c=await a.json().catch(()=>({}));if(!a.ok)throw new Error((c==null?void 0:c.detail)||"Unable to fetch score.");const _=c.stocks_scored||[];V(Tr(_)),k(JSON.stringify(st(r))),Q({sectors:r.sectors,stock_rollover:r.stock_rollover,price_filter_status:r.price_filter_status,stock_price_min:r.stock_price_min,stock_price_max:r.stock_price_max});const w=Number(r.starting_capital||0),C=Number(r.entry_rank||0);if(_.length>0&&w>0&&C>0){const{portfolio:F,summary:f}=Fr(_,w,C,r.reuse_leftover_cash,r.stock_rollover?Number(r.exit_rank||0):0);be(F),Ee(f)}else be([]),Ee(null);Ie("Score fetched successfully.")}catch(a){K(a instanceof Error?a.message:"Unable to fetch score.")}finally{re(!1)}},Se=()=>{He("__new__"),gt(""),Pe(""),Ke("paper_trade")},ma=()=>{if(!r.strategy_name.trim()){K("Strategy Name is required.");return}u(null),Re(r.strategy_name),Se(),ye(!0)},jt=()=>{ce||(ye(!1),Se())},Ct=a=>{var c,_;return((c=L.find(w=>w.value===a))==null?void 0:c.label)??((_=S.find(w=>w.value===a))==null?void 0:_.label)??Ze(a)},Et=U.length||Number(r.entry_rank||0),ua=t.jsxs(t.Fragment,{children:[U.length>0&&ee?t.jsx("div",{className:"scanner-col-12",children:t.jsx(La,{summary:ee,picks:U,topN:Et,reuseLeftoverCash:r.reuse_leftover_cash})}):null,U.length>0?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"scanner-col-12",children:t.jsx(Ma,{picks:U,totalCapital:Number((ee==null?void 0:ee.total_capital)||0),topScore:B.reduce((a,c)=>Math.max(a,c.score),0),universeLabel:Ct})}),t.jsx("div",{className:"scanner-col-12",children:t.jsx(Aa,{picks:U,stocks:B,topN:U.length,leftover:Number((ee==null?void 0:ee.remaining_capital)||0),rollover:r.stock_rollover})})]}):null,B.length>0?t.jsx("div",{className:"scanner-col-12",children:t.jsx(Oa,{stocks:B,topN:Et,universeLabel:Ct,picked:new Set(U.filter(a=>a.qty>0).map(a=>a.symbol))})}):null]}),$t=async()=>{const a=ke.find(F=>F.value===X),c=X==="__new__"?Ve.trim():String((a==null?void 0:a.label)||"").trim(),_=X==="__new__"?"":String((a==null?void 0:a.value)||"").trim(),w=Ge.trim(),C=De.find(F=>F.value===ve);if(!c){K("Portfolio Name is required.");return}if(!w){K("Strategy Name is required.");return}if(!C){K("Broker is required.");return}pt(!0),u(null);try{const f={portfolio_settings:{...r,...G,strategy_name:w,portfolio_name:c,portfolio_id:_,parent_portfolio_id:X==="__new__"?ut:"",starting_capital:Number(r.starting_capital||0),rebalance_date:String(r.rebalance_date||10),uncorrelated_asset_allocation:Number(r.uncorrelated_asset_allocation||0),entry_rank:Number(r.entry_rank||0),exit_rank:Number(r.exit_rank||0),score_date:Oe(),broker:C.brokerType==="live"?C.value:"",broker_id:C.brokerType==="live"?C.value:"",broker_type:C.brokerType,broker_name:C.label},invest_stock_data:U.map(D=>D.qty>0?D:{...D,skip_reason:Ga(D.last_price,D.Investment,Number((ee==null?void 0:ee.remaining_capital)||0),r.stock_rollover)})},W=await Le(`${ie}/save_portfolio`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)}),x=await W.json().catch(()=>({}));if(!W.ok)throw new Error((x==null?void 0:x.detail)||"Unable to invest.");x.status==="success"&&(Ie("Invested successfully."),ye(!1),Se())}catch(F){K(F instanceof Error?F.message:"Unable to invest.")}finally{pt(!1)}},ga=()=>{$("score"),!M&&(!B.length||z!==JSON.stringify(st(r)))&&Nt()},ba=async()=>{if($("backtest"),b){K(`Scoring formula: ${b}`);return}if(g){K(g);return}o(!0),u(null);try{const a=await Le(`${ie}/run_backtest`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Ir(r))}),c=await a.json().catch(()=>({}));if(!a.ok)throw Ca(),new Error((c==null?void 0:c.detail)||"Unable to fetch backtest.");Ea(c==null?void 0:c.credits),A(c),I(r),Ie("Backtest fetched successfully.")}catch(a){A(null),K(a instanceof Error?a.message:"Unable to fetch backtest.")}finally{o(!1)}},ha=()=>{if(!i){K("Run backtest first to download the report.");return}const a=q??r,c=(D,J)=>{var xe;return((xe=D.find(xa=>xa.value===J))==null?void 0:xe.label)??J},_=D=>{var J;return((J=S.find(xe=>xe.value===D))==null?void 0:J.label)??D.replace(/_/g," ").toUpperCase()},w=D=>`₹${Number(D||0).toLocaleString("en-IN")}`,C=[["Strategy name",a.strategy_name||"-"],["Backtest period",`${a.start_date} to ${a.end_date}`],["Starting capital",w(a.starting_capital)],["Stock universe",a.indexes.map(D=>{var J;return((J=L.find(xe=>xe.value===D))==null?void 0:J.label)??D}).join(", ")||"-"],["Stock price filter",Mt(a)],["Stock rollover",a.stock_rollover?"On: a stock too expensive for its share is replaced by the next ranked one":"Off"],["Stocks to hold (entry rank)",`Top ${a.entry_rank}`],["Exit rank",`Sell when rank drops below ${a.exit_rank}`],["Position sizing",c(Gt,a.position_sizing)],["Rebalance",`${c(Wt,a.rebalance_frequency)}, ${["monthly","bi-monthly","quarterly"].includes(a.rebalance_frequency)&&/^\d+$/.test(String(a.rebalance_date))?`on day ${a.rebalance_date} of the month`:`rebalance day ${a.rebalance_date}`} · if that day is a holiday: ${c(Yt,a.alternative_rebalance_day)}`],["Scoring formula",Ha(a.formula)],["Market regime filter",a.regime_filter_status?`On · ${Er(a)} on ${_(a.regime_filter_indexes)} · weak market: ${c(Vt,a.regime_filter_action)}`:"Off"],["Hedge asset on regime exit",a.regime_filter_status&&a.uncorrelated_asset_status?`On · ${c(Kt,a.uncorrelated_asset_type)} · ${a.uncorrelated_asset_allocation}% of the exit money${a.gold_at_start?" · bought on day 1 if the market starts weak":" · bought on the first rebalance date if the market starts weak"}`:"Off"],["Stop loss","Off"],["Reuse leftover cash",a.reuse_leftover_cash?"Yes":"No"],["Brokerage and taxes","Not included"],["Benchmark index",Be]],F=kr({strategyName:a.strategy_name,benchmark:Be,startingCapital:Number(a.starting_capital||0),settings:C,daily:de||[],metrics:i.metrics||{},closedTrades:i.closed_trades_json||[],transactions:i.trade_history||[],equityDetails:i.equity_details||[],regimeEvents:i.regime_events||[],stoplossEvents:i.stoploss_events||[],monthlyMtm:St,monthlyRealized:vt}),f=new Blob([F],{type:"application/vnd.ms-excel;charset=utf-8;"}),W=URL.createObjectURL(f),x=document.createElement("a");x.href=W,x.download=`${(a.strategy_name||"scanner").replace(/[\\/:*?"<>|]+/g,"-")} - backtest report.xls`,document.body.appendChild(x),x.click(),document.body.removeChild(x),URL.revokeObjectURL(W),Ie("Backtest report downloaded successfully.")};return t.jsxs(t.Fragment,{children:[t.jsx(wa,{title:"FinEdge Scanner | Backtest",description:"Sigma backtest page clone in React"}),t.jsx("style",{children:Lr}),t.jsx("style",{children:zr}),t.jsx(Ra,{toast:l,onClose:()=>u(null)}),t.jsxs("div",{className:"scanner-backtest-page",children:[t.jsx($a,{pageTitle:"Backtest"}),t.jsxs("div",{className:"scanner-grid",children:[t.jsx("div",{className:"scanner-col-12",children:t.jsxs("section",{className:"sbt-form overflow-hidden rounded-2xl border border-border bg-card shadow-theme-xs",children:[t.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-border bg-gradient-to-r from-primary/10 via-transparent to-transparent px-5 py-4 sm:px-6",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_20px_-8px_rgb(var(--nx-primary-rgb)/0.8)]",children:t.jsx(qa,{className:"size-5","aria-hidden":"true"})}),t.jsxs("div",{children:[t.jsx("h3",{className:"font-heading text-base font-bold text-heading",children:"Backtest Setup"}),t.jsx("p",{className:"text-xs text-muted",children:"Define the universe, ranking rules and risk controls, then score or run the backtest."})]})]}),t.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs",children:[t.jsx("span",{className:"rounded-full border border-border bg-surface px-3 py-1 font-medium text-body",children:r.indexes.length?`${r.indexes.length} index${r.indexes.length>1?"es":""}`:"No index"}),t.jsxs("span",{className:"rounded-full border border-border bg-surface px-3 py-1 font-medium text-body",children:[r.start_date||"--"," → ",r.end_date||"--"]})]})]}),t.jsxs("div",{className:"grid gap-4 p-4 sm:p-6 lg:grid-cols-2",children:[t.jsxs(me,{icon:Za,title:"Strategy",hint:"Name, period and capital",children:[t.jsx(O,{label:"Strategy Name",required:!0,className:"sm:col-span-2",children:t.jsx("input",{className:Z,placeholder:"e.g. Momentum Top 20",value:r.strategy_name,onChange:a=>P("strategy_name",a.target.value)})}),t.jsx(O,{label:"Start Date",required:!0,children:t.jsx(Ft,{className:`${Z} text-left`,value:r.start_date,min:m.min,max:(r.end_date&&m.max?r.end_date<m.max?r.end_date:m.max:r.end_date||m.max)||void 0,onChange:a=>P("start_date",a),placeholder:"Pick start date"})}),t.jsx(O,{label:"End Date",required:!0,children:t.jsx(Ft,{className:`${Z} text-left`,value:r.end_date,min:(r.start_date&&m.min?r.start_date>m.min?r.start_date:m.min:r.start_date||m.min)||void 0,max:m.max,onChange:a=>P("end_date",a),placeholder:"Pick end date"})}),t.jsx(O,{label:"Starting Capital",required:!0,className:"sm:col-span-2",prefix:"₹",children:t.jsx("input",{className:`${Z} pl-8`,inputMode:"decimal",value:r.starting_capital,onChange:a=>P("starting_capital",a.target.value)})})]}),t.jsxs(me,{icon:Na,title:"Stock Universe",hint:"Which stocks are eligible",children:[t.jsx("div",{className:"sbt-multi",children:t.jsx(Br,{label:"Universe",options:L,value:r.indexes,onChange:a=>P("indexes",a)})}),t.jsx("div",{children:t.jsx(Ia,{label:"Sector",options:E,value:r.sectors,placeholder:"All sectors",onChange:a=>P("sectors",a)})}),t.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:col-span-2",children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Price Filter",t.jsx(ge,{label:"Price Filter"})]}),t.jsx("p",{className:"text-xs text-muted",children:"Only buy stocks in this price range. A stock you hold is sold only by Exit Rank."})]}),t.jsx(Xe,{checked:r.price_filter_status,onChange:a=>P("price_filter_status",a),label:"Price filter"})]}),t.jsx(O,{label:"Min Price",required:r.price_filter_status,prefix:"₹",children:t.jsx("input",{className:`${Z} pl-8`,inputMode:"decimal",value:r.stock_price_min,onChange:a=>P("stock_price_min",a.target.value),disabled:!r.price_filter_status})}),t.jsx(O,{label:"Max Price",required:r.price_filter_status,prefix:"₹",children:t.jsx("input",{className:`${Z} pl-8`,inputMode:"decimal",value:r.stock_price_max,onChange:a=>P("stock_price_max",a.target.value),disabled:!r.price_filter_status})}),r.price_filter_status?t.jsx("p",{className:`text-xs sm:col-span-2 ${g?"font-medium text-red-600 dark:text-red-400":"text-muted"}`,children:g||`Stocks priced ${Mt(r)}. 0 means no limit on that side.`}):null]}),t.jsxs(me,{icon:Ua,title:"Portfolio Rules",hint:"Ranking and sizing",children:[t.jsx(O,{label:"No. of Stocks in Portfolio",required:!0,children:t.jsx("input",{className:Z,inputMode:"numeric",value:r.entry_rank,onChange:a=>P("entry_rank",a.target.value)})}),t.jsx(O,{label:"Exit Rank",required:!0,children:t.jsx("input",{className:Z,inputMode:"numeric",value:r.exit_rank,onChange:a=>P("exit_rank",a.target.value)})}),t.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:self-end",children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Stock Rollover",t.jsx(ge,{label:"Stock Rollover"})]}),t.jsx("p",{className:"text-xs text-muted",children:"If a stock costs more than its share of capital, buy the next ranked stock instead (up to Exit Rank)."})]}),t.jsx(Xe,{checked:r.stock_rollover,onChange:a=>P("stock_rollover",a),label:"Stock rollover"})]}),t.jsx(O,{label:"Position Sizing",required:!0,children:t.jsx(ne,{...oe,options:Gt,value:r.position_sizing,onChange:a=>P("position_sizing",a)})})]}),t.jsxs(me,{icon:mr,title:"Rebalancing",hint:"When the portfolio is reshuffled",children:[t.jsx(O,{label:"Rebalance Frequency",required:!0,children:t.jsx(ne,{...oe,options:Wt,value:r.rebalance_frequency,onChange:a=>P("rebalance_frequency",a)})}),t.jsx(O,{label:"Rebalance Date",required:!0,children:t.jsx("input",{className:Z,value:r.rebalance_date,onChange:a=>P("rebalance_date",a.target.value)})}),t.jsx(O,{label:"Alternative Rebalance Day",required:!0,className:"sm:col-span-2",children:t.jsx(ne,{...oe,options:Yt,value:r.alternative_rebalance_day,onChange:a=>P("alternative_rebalance_day",a)})})]}),null,t.jsxs(me,{icon:ja,title:"Regime Filter",hint:"Step aside when the market turns",toggle:{checked:r.regime_filter_status,onChange:a=>P("regime_filter_status",a),label:"Regime filter"},children:[t.jsx(O,{label:"Indicator",required:!0,children:t.jsx(ne,{...oe,options:it,value:r.regime_indicator,onChange:a=>{P("regime_indicator",a),P("regime_params",lt(a,r.regime_timeframe))},disabled:!r.regime_filter_status})}),t.jsx(O,{label:"Timeframe",required:!0,children:t.jsx(ne,{...oe,options:Cr,value:r.regime_timeframe,onChange:a=>{P("regime_timeframe",a),P("regime_params",lt(r.regime_indicator,a))},disabled:!r.regime_filter_status})}),qe(r.regime_indicator).fields.map(a=>t.jsx(O,{label:a.label,required:!0,children:t.jsx("input",{className:Z,inputMode:"decimal",placeholder:a.value,value:r.regime_params[a.key]??"",onChange:c=>P("regime_params",{...r.regime_params,[a.key]:c.target.value}),disabled:!r.regime_filter_status})},a.key)),t.jsxs("div",{className:"grid gap-3 sm:col-span-2 sm:grid-cols-2",children:[t.jsx(O,{label:"Filter Action",required:!0,children:t.jsx(ne,{...oe,options:Vt,value:r.regime_filter_action,onChange:a=>P("regime_filter_action",a),disabled:!r.regime_filter_status})}),t.jsx(O,{label:"Regime Index",required:!0,children:t.jsx(ne,{...oe,options:S,value:r.regime_filter_indexes,onChange:a=>P("regime_filter_indexes",a),disabled:!r.regime_filter_status})})]})]}),t.jsxs(me,{icon:At,title:"Uncorrelated Asset",hint:"Park part of the capital outside equities",toggle:{checked:ze,onChange:a=>P("uncorrelated_asset_status",a),label:"Uncorrelated asset",disabled:!r.regime_filter_status},children:[t.jsx(O,{label:"Asset Type",required:!0,children:t.jsx(ne,{...oe,options:Kt,value:r.uncorrelated_asset_type,onChange:a=>P("uncorrelated_asset_type",a),disabled:!ze})}),t.jsx(O,{label:"Allocation",required:!0,suffix:"%",children:t.jsx("input",{className:`${Z} pr-8`,inputMode:"decimal",value:r.uncorrelated_asset_allocation,onChange:a=>P("uncorrelated_asset_allocation",a.target.value),disabled:!ze})}),t.jsxs("div",{className:`flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:col-span-2 ${ze?"":"pointer-events-none opacity-50"}`,children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Buy on the first day if the market starts weak",t.jsx(ge,{label:"Buy on the first day if the market starts weak"})]}),t.jsx("p",{className:"text-xs text-muted",children:"Only when the backtest begins in a weak market and nothing is held yet. On: buy on day 1. Off: wait for the first rebalance date and buy then, if the market is still weak. Once stocks are held, rebalancing works as usual."})]}),t.jsx(Xe,{checked:r.gold_at_start,onChange:a=>P("gold_at_start",a),label:"Buy on the first day if the market starts weak"})]})]}),null,t.jsx(me,{icon:Wa,title:"Scoring Formula",hint:"How each stock is ranked on every rebalance",className:"lg:col-span-2",children:t.jsx("div",{className:"sm:col-span-2",children:t.jsx(Fa,{value:r.formula,onChange:a=>P("formula",a)})})})]}),pr.createPortal(t.jsx("footer",{"data-fixed-bottom-bar":!0,className:"fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 shadow-[0_-10px_30px_-18px_rgba(1,19,22,0.35)] backdrop-blur",children:t.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6",children:[b?t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400",children:[t.jsx(Ta,{className:"size-4 shrink-0","aria-hidden":"true"})," Fix the scoring formula to run: ",b]}):t.jsxs("p",{className:"text-xs text-muted",children:["Fields marked ",t.jsx("span",{className:"font-semibold text-red-500",children:"*"})," are required."]}),t.jsx("div",{className:"flex flex-wrap items-center gap-2",children:h==="score"?na?null:t.jsxs("button",{type:"button",onClick:ma,disabled:ce||M||!U.length,title:U.length?void 0:"Get a score first",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60",children:[t.jsx(Ya,{className:"size-4","aria-hidden":"true"}),ce?"Investing...":"Invest Now"]}):t.jsxs(t.Fragment,{children:[H?t.jsxs("span",{className:`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-semibold ${H.unlimited?"border-border text-muted":$e?"border-red-500/40 bg-red-500/[0.06] text-red-600 dark:text-red-400":"border-primary/30 bg-primary/[0.06] text-primary"}`,title:H.unlimited?"Admin: backtests are not limited":H.credit_mode==="one_time"?"1 credit per backtest · one-time credits, no daily reset":`1 credit per backtest · resets at ${It(H.resets_at??void 0)}`,children:[t.jsx(At,{className:"size-4","aria-hidden":"true"}),H.unlimited?"Unlimited backtests":$e?H.credit_mode==="one_time"?"No credits left · contact your admin":`No credits left today · resets ${It(H.resets_at??void 0)}`:`${We}/${H.daily_limit} backtests left${H.credit_mode==="one_time"?"":" today"}`]}):null,t.jsxs("button",{type:"button",onClick:pa,className:"inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",children:[t.jsx(Ba,{className:"size-4","aria-hidden":"true"})," Reset"]}),t.jsxs("button",{type:"button",onClick:Nt,disabled:M||!!(b||g),title:b||g||void 0,className:"inline-flex h-10 items-center gap-2 rounded-lg border border-primary bg-primary/10 px-4 text-sm font-semibold text-primary transition hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-60",children:[M?t.jsx(nt,{className:"size-4 animate-spin","aria-hidden":"true"}):t.jsx(Bt,{className:"size-4","aria-hidden":"true"}),M?"Scoring…":"Score"]}),t.jsxs("button",{type:"button",onClick:ba,disabled:n||!!(b||g)||$e,title:b||g||($e?(H==null?void 0:H.credit_mode)==="one_time"?"Your backtest credits are used up.":"Today's backtest credits are used up — they reset at 12:00 AM IST.":void 0),className:"inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60",children:[n?t.jsx(nt,{className:"size-4 animate-spin","aria-hidden":"true"}):t.jsx(gr,{className:"size-4","aria-hidden":"true"}),n?"Running…":"Run Backtest"]})]})})]})}),document.body)]})}),t.jsx("div",{className:"scanner-col-12",children:t.jsxs("div",{role:"tablist","aria-label":"Results",className:"flex flex-wrap items-center gap-1 border-b border-border",children:[t.jsxs("button",{type:"button",role:"tab","aria-selected":h==="backtest",className:Xt(h==="backtest"),onClick:()=>$("backtest"),children:[t.jsx(ea,{className:"size-4","aria-hidden":"true"})," Backtest Result"]}),t.jsxs("button",{type:"button",role:"tab","aria-selected":h==="score",className:Xt(h==="score"),onClick:ga,children:[t.jsx(Bt,{className:"size-4","aria-hidden":"true"})," Score"]})]})}),h==="backtest"&&!i?t.jsx("div",{className:"scanner-col-12",children:t.jsx(Zt,{busy:n,title:n?"Running backtest…":"No backtest result yet",hint:n?"This can take a little while.":"Set up your strategy above and click Run Backtest."})}):null,h==="backtest"&&i?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"scanner-col-12",children:[Number((Pt=i.metrics)==null?void 0:Pt.total_charges)>0?t.jsxs("div",{className:"rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-body",children:[t.jsxs("p",{children:["Brokerage, taxes and slippage paid:"," ",t.jsx("b",{className:"tabular-nums text-heading",children:Ht(i.metrics.total_charges)})," ","— already taken out of the results below."]}),t.jsx("p",{className:"mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted",children:jr.map(([a,c])=>{var w;const _=(w=i.metrics.charges_breakdown)==null?void 0:w[a];return _?t.jsxs("span",{children:[c," ",t.jsx("b",{className:"tabular-nums text-body",children:Ht(_)})]},a):null})})]}):null,t.jsx(er,{metrics:i.metrics??{},strategyName:r.strategy_name,startDate:r.start_date,endDate:r.end_date,universes:r.indexes.map(a=>{var c;return((c=L.find(_=>_.value===a))==null?void 0:c.label)??a}),maxDrawdownPct:Math.abs(Number((he==null?void 0:he.drawdown_pct)??0)),maxDrawdownDate:String((he==null?void 0:he.date)??""),onDownload:ha})]}),t.jsx("div",{className:"scanner-col-12",children:t.jsx(lr,{realized:vt,mtm:St})}),t.jsx(cr,{chartKey:String(Lt(i)),dailyEquity:de,startingCapital:Number(r.starting_capital||0),benchmarkLabel:Be,benchmark:{value:Te,options:S,onChange:ca,loading:la},className:"scanner-col-12"},Lt(i)),t.jsx("div",{className:"scanner-col-12",children:t.jsx(tr,{rows:da,benchmark:Be})})]}):null,h==="score"?B.length&&!M?ua:t.jsx("div",{className:"scanner-col-12",children:t.jsx(Zt,{busy:M,title:M?"Scoring stocks…":"No score yet",hint:M?"Ranking stocks with your current configuration.":b||g||"Click Score to rank stocks with your current configuration."})}):null]})]}),t.jsxs(Pa,{isOpen:Ye,onClose:jt,className:"m-4 w-full max-w-[560px] overflow-hidden p-0",children:[t.jsxs("div",{className:"border-b border-border bg-surface px-5 py-4",children:[t.jsx("h4",{className:"m-0 text-base font-bold text-heading",children:"Invest Strategy"}),t.jsxs("p",{className:"m-0 mt-1 text-xs text-body",children:["Portfolio will be created at prices for ",t.jsx("strong",{className:"text-heading",children:Oe()})]})]}),t.jsxs("div",{className:"bg-card px-5 py-5",children:[t.jsxs("div",{className:"mb-4",children:[t.jsxs("span",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Portfolio",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(ge,{label:"Portfolio"})]}),t.jsx(br,{portfolios:ke.filter(a=>a.value!==Me),selected:X,newParentId:ut,newName:Ve,onSelect:He,onCreateUnder:a=>{X!==Me&&Pe(""),gt(a),He(Me)},onNameChange:Pe,disabled:ce}),oa?t.jsx("p",{className:"mt-1.5 text-xs text-body",children:"Loading portfolios..."}):null]}),t.jsxs("div",{className:"mb-4",children:[t.jsxs("label",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Strategy Name",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(ge,{label:"Strategy Name"})]}),t.jsx("input",{type:"text",className:Z,placeholder:"Enter strategy name",value:Ge,onChange:a=>Re(a.target.value),onKeyDown:a=>{a.key==="Enter"&&$t()},disabled:ce,autoFocus:X!=="__new__"})]}),t.jsxs("div",{className:"mb-1",children:[t.jsxs("label",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Broker",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(ge,{label:"Broker"})]}),t.jsx(ne,{...oe,options:De,value:ve,onChange:a=>Ke(a),disabled:xt,placeholder:"Select broker"}),xt?t.jsx("p",{className:"mt-1.5 text-xs text-body",children:"Loading broker list..."}):null]}),t.jsxs("div",{className:"mt-5 flex justify-end gap-3",children:[t.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[82px] items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",onClick:jt,disabled:ce,children:"Cancel"}),t.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[120px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70",onClick:$t,disabled:ce||!(X==="__new__"?Ve.trim():String(((Dt=ke.find(a=>a.value===X))==null?void 0:Dt.label)||"").trim())||!Ge.trim()||!ve,children:ce?"Investing...":"Invest Now"})]})]})]})]})}export{hs as default};
