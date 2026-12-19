import{k as wa,r as c,j as t,v as Na,n as ja,F as Ca,z as Ft,D as Ea,P as $a,l as Ra,A as Ia,H as Bt,C as na,g as je,E as Pa,I as Da,J as Ta}from"./index-Cd0igqoJ.js";import{P as Fa}from"./PageBreadCrumb-BUclS0V_.js";import{S as Ba}from"./StatusToast-gGzx1p8q.js";import{M as za}from"./index-CV9pRho2.js";import{D as zt}from"./DateInput-DT387RDt.js";import{S as oe}from"./Select-CiPDocFI.js";import{u as La,c as Lt,v as Ma,s as Aa,M as Oa,a as Mt,F as qa,C as Ua,R as Wa,f as At}from"./scannerDataRange-Dl-rbKgi.js";import{E as Ya,c as Ga,d as Ha,e as Va,S as Ka,F as ge,a as U,b as Z,I as xe,T as tt,L as Ja,f as ie,R as Qa,C as Ot,B as oa,u as at,s as Xa,r as Za}from"./EodResults-BXgViG6S.js";import{g as er,P as tr,T as ar}from"./portfolioTree-BZFIs5GS.js";import{P as qt}from"./plus-BqD6Uttd.js";import{C as rr}from"./check-abgiZaqt.js";import{T as sr,B as nr}from"./BacktestResultsOverview-CeBt_3rg.js";import{D as or}from"./DailyReportTable-Cf-QAlN3.js";import{p as ir,a as lr,b as cr,c as dr,w as pr,C as mr,M as ur,N as gr,r as Ut}from"./backtestCharts-Bp9tyL9e.js";import{p as br,a as Wt,b as ia}from"./priceFilter-DLIvH5Mm.js";import{r as xr}from"./index-DwvSdx-M.js";import{R as hr}from"./refresh-cw-DVgMsP1T.js";import{C as Yt}from"./coins-DEQV-i9L.js";import{S as fr}from"./sigma-CahNdQJy.js";import{L as lt}from"./loader-circle-6Be_HKWI.js";import"./calendar-days-iO1qO5Dg.js";import"./scale-CMqOkSrt.js";import"./triangle-alert-Bb9ZWXjc.js";import"./shield-check-Ca7bNd34.js";import"./list-checks-CJj8qtyB.js";import"./circle-check-CbqbjXGO.js";import"./file-text-DZpOIfyM.js";import"./arrow-right-Bk2W-9r5.js";import"./info-CzzXzVCN.js";import"./banknote-q0zq8AcG.js";import"./chevrons-right-BvP5J6fj.js";import"./trending-down-Dj_ZjLBI.js";import"./trending-up-DAJj_I1U.js";import"./table-properties-C6Fj0NPA.js";import"./react-apexcharts.min-CD3I7hrF.js";/**
 * @license lucide-react v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _r=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],yr=wa("play",_r),Ue="__new__";function kr({portfolios:e,selected:s,newParentId:a,newName:d,onSelect:g,onCreateUnder:S,onNameChange:_,disabled:h}){const[F,R]=c.useState(new Set),f=c.useMemo(()=>er(e),[e]),M=s===Ue,B=w=>R(E=>{const z=new Set(E);return z.delete(w)||z.add(w),z}),W=w=>{R(E=>new Set([...E].filter(z=>z!==w))),S(w)},p=w=>t.jsx("div",{className:"py-1 pl-1 pr-2",children:t.jsx("input",{type:"text",autoFocus:!0,value:d,disabled:h,onChange:E=>_(E.target.value),"aria-label":w?`New sub portfolio under ${w}`:"New portfolio name",placeholder:w?`Sub portfolio name under ${w}`:"Enter portfolio name",className:"h-9 w-full rounded-lg border border-primary bg-card px-3 text-sm text-heading outline-none ring-4 ring-primary/15 placeholder:text-muted"})}),A=w=>(f.get(w)??[]).map(E=>{const z=f.has(E.value),J=!F.has(E.value),ne=s===E.value,n=M&&a===E.value;return t.jsxs("li",{children:[t.jsxs("div",{className:`group flex items-center gap-1 rounded-lg pl-0.5 pr-1.5 transition ${ne?"bg-primary/12":"hover:bg-primary/[0.06]"}`,children:[z?t.jsx("button",{type:"button",onClick:()=>B(E.value),"aria-expanded":J,"aria-label":`${J?"Collapse":"Expand"} ${E.label}`,className:"flex size-6 shrink-0 items-center justify-center rounded text-muted hover:text-primary",children:t.jsx(Na,{className:`size-4 transition-transform ${J?"rotate-90":""}`,"aria-hidden":"true"})}):t.jsx("span",{className:"size-6 shrink-0"}),t.jsxs("button",{type:"button",disabled:h,"aria-pressed":ne,onClick:()=>g(E.value),className:`flex min-w-0 flex-1 items-center gap-2 py-2 text-left text-[13.5px] ${ne?"font-semibold text-primary":"font-medium text-heading"}`,children:[t.jsx(tr,{open:z&&J}),t.jsx("span",{className:"truncate",children:E.label}),ne?t.jsx(rr,{className:"size-4 shrink-0","aria-hidden":"true"}):null]}),t.jsxs("button",{type:"button",disabled:h,onClick:()=>W(E.value),title:`Add sub portfolio under ${E.label}`,className:"inline-flex h-6 shrink-0 items-center gap-1 rounded-md border border-border bg-card px-1.5 text-[11px] font-semibold text-muted transition hover:border-primary hover:text-primary",children:[t.jsx(qt,{className:"size-3","aria-hidden":"true"})," Sub"]})]}),z&&J||n?t.jsxs("ul",{className:ar,children:[n?t.jsx("li",{children:p(E.label)}):null,J?A(E.value):null]}):null]},E.value)});return t.jsxs("div",{className:"overflow-hidden rounded-lg border border-border bg-card",children:[t.jsx("div",{className:"max-h-[230px] overflow-auto p-1.5 [scrollbar-width:thin]",children:e.length?t.jsx("ul",{children:A("")}):t.jsx("p",{className:"px-2 py-2 text-[12.5px] text-muted",children:"No portfolios yet."})}),t.jsx("div",{className:"border-t border-border bg-surface/60 p-1.5",children:M&&!a?p(""):t.jsxs("button",{type:"button",disabled:h,onClick:()=>W(""),className:"flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] font-semibold text-primary transition hover:bg-primary/10",children:[t.jsx(qt,{className:"size-4","aria-hidden":"true"})," New portfolio"]})})]})}const We=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],y=e=>{if(e==null||e==="")return null;const s=Number(e);return Number.isFinite(s)?s:null},H=e=>{const s=String(e??"").trim();return/^\d{4}-\d{2}-\d{2}/.test(s)?s.slice(0,10):""},mt=e=>new Date(`${e}T00:00:00`),ye=e=>e?mt(e).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}):"",rt=e=>e?mt(e).toLocaleDateString("en-GB",{weekday:"long"}):"",vr=e=>{const[s,a]=e.split("-");return`${We[Number(a)-1]??a} ${s}`},Gt=e=>{const s=mt(e);return s.setDate(s.getDate()-(s.getDay()+6)%7),`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`},be=(e,s)=>e>0?(s/e-1)*100:null,N=(e,s=2)=>e===null?null:Math.round(e*10**s)/10**s,Ht=e=>e===null?"":`${e>0?"+":""}${e.toFixed(2)}%`,ke=e=>{const s=String(e??"");return s.toLowerCase().startsWith("gold_bees")?"GOLD BEES (hedge)":s},Sr={BUY_REBALANCE:"Buy · rebalance",SELL_REBALANCE:"Sell · rebalance (dropped below exit rank)",SELL_SIGNAL:"Sell · market regime exit",BUY_REENTER:"Buy · re-entry after regime exit",BUY_GOLDBEES:"Buy Gold BeES · regime exit hedge",SELL_GOLDBEES:"Sell Gold BeES · back to stocks",SKIPPED_NO_PRICE:"Skipped · no price that day",SELL_STOPLOSS:"Sell · stop-loss hit",STOPLOSS_SELL:"Sell · stop-loss hit",BUY_STOPLOSS_REPLACE:"Buy · replacement after stop-loss"},st=e=>{const s=String(e??"").toUpperCase();return Sr[s]??s.toLowerCase().replace(/_/g," ").replace(/^\w/,a=>a.toUpperCase())},se=(e,s="text")=>({v:e,k:s}),ct=e=>[{v:e,style:"title"}],$e=e=>[{v:e,style:"note"}],Ce=e=>[{v:e,style:"section"}],ce=[],la=e=>e.map(s=>({v:s,style:"hdr"}));function me(e,s,a,d,g,S="Nothing to show for this backtest."){const _=[ct(s),$e(a),ce,la(d.map(h=>h[0]))];return g.length||_.push([{v:S,style:"note"}]),g.forEach(h=>_.push(h.map((F,R)=>{var f;return se(F,((f=d[R])==null?void 0:f[1])??"text")}))),{name:e,widths:d.map(h=>Math.max(Math.round(h[2]*.8),Math.round(h[0].length*5.8+12))),rows:_,freezeRows:4}}function wr(e){const s=e.span?` ss:MergeAcross="${e.span}"`:"";if(e.style)return e.v===null||e.v===void 0||e.v===""?`<Cell ss:StyleID="${e.style}"${s}/>`:`<Cell ss:StyleID="${e.style}"${s}><Data ss:Type="String">${Re(e.v)}</Data></Cell>`;const a=e.k??"text";if(e.v===null||e.v===void 0||e.v==="")return`<Cell${s}/>`;if(a==="date"){const d=H(e.v);return d?`<Cell ss:StyleID="date"><Data ss:Type="DateTime">${d}T00:00:00.000</Data></Cell>`:`<Cell><Data ss:Type="String">${Re(e.v)}</Data></Cell>`}if(a==="money"||a==="pct"||a==="int"||a==="num"){const d=y(e.v);return d===null?`<Cell ss:StyleID="right"><Data ss:Type="String">${Re(e.v)}</Data></Cell>`:`<Cell ss:StyleID="${a}"><Data ss:Type="Number">${d}</Data></Cell>`}return`<Cell${a==="bold"?' ss:StyleID="bold"':""}><Data ss:Type="String">${Re(e.v)}</Data></Cell>`}function Re(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Nr(e){const s=e.widths.map((g,S)=>`<Column ss:Index="${S+1}" ss:Width="${g}"/>`).join(""),a=e.rows.map(g=>`<Row${g.some(S=>S.style==="hdr")?' ss:AutoFitHeight="0" ss:Height="33"':""}>${g.map(wr).join("")}</Row>`).join(""),d=e.freezeRows?`<WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>${e.freezeRows}</SplitHorizontal><TopRowBottomPane>${e.freezeRows}</TopRowBottomPane><ActivePane>2</ActivePane><Panes><Pane><Number>3</Number></Pane><Pane><Number>2</Number><ActiveRow>${e.freezeRows}</ActiveRow></Pane></Panes></WorksheetOptions>`:"";return`<Worksheet ss:Name="${Re(e.name.slice(0,31))}"><Table>${s}${a}</Table>${d}</Worksheet>`}const re="<Interior/><Borders/>",jr=`<Styles>
 <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11"/>${re}</Style>
 <Style ss:ID="title"><Font ss:FontName="Calibri" ss:Size="15" ss:Bold="1" ss:Color="#0B7285"/>${re}</Style>
 <Style ss:ID="note"><Font ss:FontName="Calibri" ss:Size="10" ss:Italic="1" ss:Color="#6B7280"/>${re}</Style>
 <Style ss:ID="bold"><Alignment ss:Vertical="Top"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1"/>${re}</Style>
 <Style ss:ID="wrap"><Alignment ss:Vertical="Top" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11"/>${re}</Style>
 <Style ss:ID="right"><Alignment ss:Horizontal="Right"/><Font ss:FontName="Calibri" ss:Size="11"/>${re}</Style>
 <Style ss:ID="date"><NumberFormat ss:Format="dd\\-mmm\\-yyyy"/><Alignment ss:Horizontal="Left"/><Font ss:FontName="Calibri" ss:Size="11"/>${re}</Style>
 <Style ss:ID="money"><NumberFormat ss:Format="&quot;₹&quot;#,##0.00;[Red]\\-&quot;₹&quot;#,##0.00"/><Font ss:FontName="Calibri" ss:Size="11"/>${re}</Style>
 <Style ss:ID="pct"><NumberFormat ss:Format="0.00&quot;%&quot;;[Red]\\-0.00&quot;%&quot;"/><Font ss:FontName="Calibri" ss:Size="11"/>${re}</Style>
 <Style ss:ID="int"><NumberFormat ss:Format="#,##0"/><Font ss:FontName="Calibri" ss:Size="11"/>${re}</Style>
 <Style ss:ID="num"><NumberFormat ss:Format="#,##0.00;[Red]\\-#,##0.00"/><Font ss:FontName="Calibri" ss:Size="11"/>${re}</Style>
 <Style ss:ID="section"><Font ss:FontName="Calibri" ss:Size="12" ss:Bold="1" ss:Color="#0B7285"/><Interior/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#0B7285"/></Borders></Style>
 <Style ss:ID="hdr"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0E9AA7" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#0B7285"/></Borders></Style>
</Styles>`;function nt(e,s,a,d){var F,R;const g=[];let S=((F=e[0])==null?void 0:F.portfolio)??0,_=((R=e[0])==null?void 0:R.index)??0,h=null;return e.forEach(f=>{const M=s(f.date);(!h||h.key!==M)&&(h&&(S=h.close,_=h.idxClose||_),h={key:M,label:"",first:f.date,last:f.date,open:S,close:f.portfolio,idxOpen:_,idxClose:f.index,worstDd:0},g.push(h)),h.last=f.date,h.close=f.portfolio,f.index>0&&(h.idxClose=f.index),h.worstDd=Math.min(h.worstDd,d.get(f.date)??0)}),g.forEach(f=>f.label=a(f.key,f.first,f.last)),g}function Cr(e){var ne;const s=[...e.daily].filter(n=>H(n.date)&&Number(n.portfolio)>0).map(n=>({date:H(n.date),portfolio:Number(n.portfolio),index:Number(n.index)||0})).sort((n,o)=>n.date.localeCompare(o.date)),a=e.metrics,d=e.benchmark,g=s[0],S=s[s.length-1],_=(g==null?void 0:g.portfolio)??e.startingCapital,h=(S==null?void 0:S.portfolio)??y(a.final_capital)??_,F=new Map,R=[];let f=0;s.forEach(n=>{f=Math.max(f,n.portfolio);const o=f>0?(n.portfolio/f-1)*100:0;F.set(n.date,o),R.push({peak:f,ddRs:n.portfolio-f,dd:o})});const M=s.reduce((n,o)=>{const i=F.get(o.date)??0;return!n||i<n.dd?{date:o.date,dd:i}:n},null),B=e.closedTrades.map(n=>({stock:ke(n.symbol??n.stock),buyDate:H(n.buy_date),buyPrice:y(n.buy_price),sellDate:H(n.sell_date),sellPrice:y(n.sell_price),qty:y(n.qty),pnl:y(n.pnl),roi:y(n.roi),days:y(n.holding_days),peakPct:y(n.peak_profit_percent),dipPct:y(n.peak_drawdown_percent)})).sort((n,o)=>n.sellDate.localeCompare(o.sellDate)||n.stock.localeCompare(o.stock)),W=B.reduce((n,o)=>n+(o.pnl??0),0),p=n=>{const o=n.filter(k=>(k.roi??0)>0).length,i=n.filter(k=>(k.roi??0)<0).length;return{count:n.length,wins:o,losses:i,pnl:n.reduce((k,I)=>k+(I.pnl??0),0)}},A=n=>{const o=new Map;return B.forEach(i=>{if(!i.sellDate)return;const k=n(i.sellDate);o.set(k,[...o.get(k)??[],i])}),o},w=[];{const n=[ct(`Backtest Report · ${e.strategyName||"Strategy"}`),$e(`Generated ${new Date().toLocaleString("en-IN")} · all values in ₹ unless marked %`),ce,Ce("Strategy settings"),...e.settings.map(([Y,O])=>[se(Y,"bold"),{v:O,style:"wrap"}]),ce,Ce("Results")],o=(Y,O,m="text",ue="")=>[se(Y,"bold"),se(O,m),{v:ue,style:"note"}],i=h-_,k=g&&S&&g.index>0?be(g.index,S.index):null,I=be(_,h),V=e.monthlyMtm.years.flatMap(Y=>Object.values(e.monthlyMtm.dataMap[Y]||{})),L=H(a.drawdown_start_date),D=H(a.drawdown_recovery_date);n.push(o("Data from",g==null?void 0:g.date,"date","first trading day in the backtest"),o("Data until",S==null?void 0:S.date,"date","last trading day with prices"),o("Starting capital",_,"money"),o("Final portfolio value",h,"money","stocks at market value + cash"),o("Net profit / loss",N(i),"money"),o("Total return",N(I),"pct"),o("CAGR",y(a.gagr),"pct","compounded yearly growth rate"),o(`${d} return`,N(k),"pct","benchmark over the same days"),o("Outperformance",I!==null&&k!==null?N(I-k):"","pct",`strategy return minus ${d} return (percentage points)`),o("Months with a gain",`${V.filter(Y=>Y>0).length} of ${V.length}`,"text","portfolio-value basis"),ce,o("Max drawdown",M?N(M.dd):"","pct","largest fall from a previous high (daily values)"),o("Drawdown started (peak) on",L,"date"),o("Lowest point on",M==null?void 0:M.date,"date"),o("Recovered on",D||"Not recovered yet",D?"date":"text"),o("Drawdown length (days)",y(a.drawdown_duration_days),"int"),ce,o("Cash at the end",y(a.idle_cash),"money","not invested on the last day"),o("Stocks held at the end",y((ne=e.equityDetails[e.equityDetails.length-1])==null?void 0:ne.holdings_count),"int"),o("Realized profit / loss",N(W),"money","from closed trades (see Closed Trades)"),o("Unrealized profit / loss",N(i-W),"money","on positions still open at the end"),ce,o("Trades closed",y(a.total_trades)??B.length,"int","each buy that was later sold"),o("Winning trades",y(a.no_of_winners),"int"),o("Losing trades",y(a.no_of_losers),"int"),o("Win rate",y(a.win_rate_percent),"pct"),o("Average winning trade",y(a.avg_winners_roi_percent),"pct"),o("Average losing trade",y(a.avg_losers_roi_percent),"pct"),o("Reward to risk",y(a.risk_reward),"num","average win ÷ average loss"),o("Trades per year (average)",y(a.avg_trades_per_year),"num"),o("Best trade",a.biggest_winner_stock?`${ke(a.biggest_winner_stock)} ${Ht(y(a.biggest_winner_roi_percent))} · ${ye(H(a.biggest_winner_holding_start_date))} → ${ye(H(a.biggest_winner_holding_end_date))} (${a.biggest_winner_holding_days??"-"} days)`:""),o("Worst trade",a.biggest_loser_stock?`${ke(a.biggest_loser_stock)} ${Ht(y(a.biggest_loser_roi_percent))} · ${ye(H(a.biggest_loser_holding_start_date))} → ${ye(H(a.biggest_loser_holding_end_date))} (${a.biggest_loser_holding_days??"-"} days)`:""),ce,Ce("Sheets in this report"),...[["Monthly Returns","month-by-month return % in a Year × Month grid (portfolio value and realized)"],["Monthly Summary","each month: start / end value, profit, return, drawdown, benchmark, trades"],["Weekly Summary","the same week by week"],["Yearly Summary","the same year by year"],["Daily Portfolio","every trading day: value, cash, holdings, day P&L, drawdown, benchmark"],["Closed Trades","every completed trade with buy / sell, profit and holding days"],["Transactions","every buy and sell order in date order"],["Regime Events","exits to cash and re-entries made by the market regime filter"],["Stop Loss Exits","positions sold because the stop-loss was hit"]].map(([Y,O])=>[se(Y,"bold"),se(O)])),w.push({name:"Summary",widths:[210,300,330],rows:n})}{const n=i=>[la(["Year",...We,"Year Total"]),...i.years.map(k=>[se(k,"bold"),...We.map((I,V)=>{var D;const L=(D=i.dataMap[k])==null?void 0:D[V+1];return L===void 0?se("-"):se(N(L),"pct")}),se(N(i.yearTotals[k]??0),"pct")])],o=[ct("Monthly Returns"),$e("Two views of the same months. A dash means no change (portfolio value) or nothing sold (realized)."),ce,Ce("Portfolio value (mark-to-market) · same as the page's Monthly tab and NAV chart"),$e("Month-end value vs previous month-end, open positions counted at market price. Year total is compounded."),...n(e.monthlyMtm),ce,Ce("Realized P&L · profit booked when positions are sold"),$e("Profit on positions sold in the month ÷ (starting capital + profit booked before the month). Year total is the sum of the months."),...n(e.monthlyRealized)];w.push({name:"Monthly Returns",widths:[60,...We.map(()=>62),80],rows:o})}const E=n=>[[n,"text",150],["First trading day","date",95],["Last trading day","date",95],["Value at start (₹)","money",110],["Value at end (₹)","money",110],["Profit / loss (₹)","money",105],["Return %","pct",70],["Total profit so far (₹)","money",120],["Total return so far %","pct",95],["Worst drawdown %","pct",90],[`${d} close`,"num",90],[`${d} return %`,"pct",90],["Trades closed","int",70],["Winners","int",60],["Losers","int",60],["Realized P&L (₹)","money",110]],z=(n,o)=>n.map(i=>{const k=p(o.get(i.key)??[]);return[i.label,i.first,i.last,N(i.open),N(i.close),N(i.close-i.open),N(be(i.open,i.close)),N(i.close-_),N(be(_,i.close)),N(i.worstDd),N(i.idxClose),N(be(i.idxOpen,i.idxClose)),k.count,k.wins,k.losses,N(k.pnl)]}),J=n=>n.slice(0,7);w.push(me("Monthly Summary","Monthly Summary","Each month from its start value (previous month's close) to its last trading day. Worst drawdown = lowest point vs the running high during the month. Trades are counted in the month they were sold.",E("Month"),z(nt(s,J,n=>vr(n),F),A(J))),me("Weekly Summary","Weekly Summary","Each week (Monday to Friday) from the previous week's close to its last trading day.",E("Week"),z(nt(s,Gt,(n,o,i)=>`${ye(o)} – ${ye(i)}`,F),A(Gt))),me("Yearly Summary","Yearly Summary","Each calendar year from the previous year's close (or day one) to its last trading day.",E("Year"),z(nt(s,n=>n.slice(0,4),n=>n,F),A(n=>n.slice(0,4)))));{const n=new Map;e.equityDetails.forEach(i=>n.set(H(i.date),i));const o=s.map((i,k)=>{const I=s[k-1],V=n.get(i.date),L=y(V==null?void 0:V.cash),D=I?i.portfolio-I.portfolio:0,Y=I&&I.index>0&&i.index>0?i.index-I.index:null;return[i.date,rt(i.date),N(i.portfolio),L===null?"":N(L),L===null?"":N(i.portfolio-L),y(V==null?void 0:V.holdings_count)??"",N(D),I?N(be(I.portfolio,i.portfolio)):0,N(R[k].peak),N(R[k].ddRs),N(R[k].dd),i.index>0?N(i.index):"",Y===null?"":N(Y),Y===null||!I?"":N(be(I.index,i.index))]});w.push(me("Daily Portfolio","Daily Portfolio",`Every trading day. Portfolio value = stocks at that day's close + cash. Drawdown = fall from the highest value so far. ${d} values are the index's actual closing points.`,[["Date","date",85],["Day","text",75],["Portfolio value (₹)","money",110],["Cash (₹)","money",95],["Invested in stocks (₹)","money",120],["Stocks held","int",65],["Day profit / loss (₹)","money",110],["Day return %","pct",75],["Highest value so far (₹)","money",125],["Below high (₹)","money",100],["Drawdown %","pct",80],[`${d} close`,"num",90],[`${d} change`,"num",85],[`${d} change %`,"pct",90]],o))}w.push(me("Closed Trades","Closed Trades","Each position that was bought and later sold, oldest exit first. Return % is on the buy price. Best / worst during holding = highest gain and deepest dip while the stock was held.",[["Stock","text",120],["Buy date","date",85],["Buy price (₹)","money",90],["Sell date","date",85],["Sell price (₹)","money",90],["Quantity","int",65],["Amount invested (₹)","money",115],["Profit / loss (₹)","money",105],["Return %","pct",70],["Result","text",55],["Days held","int",60],["Best during holding %","pct",110],["Worst during holding %","pct",115]],B.map(n=>[n.stock,n.buyDate,n.buyPrice,n.sellDate,n.sellPrice,n.qty,n.buyPrice!==null&&n.qty!==null?N(n.buyPrice*n.qty):"",N(n.pnl),n.roi,(n.roi??0)>0?"Win":(n.roi??0)<0?"Loss":"Flat",n.days,n.peakPct,n.dipPct]),"No trades were closed in this backtest."));{const n=e.transactions.filter(o=>String(o.action??"").toUpperCase()!=="END_OF_BACKTEST");w.push(me("Transactions","Transactions","Every order in date order. Amount = quantity × price. Cash after = cash left once the order is filled.",[["Date","date",85],["Stock","text",120],["Order","text",260],["Quantity","int",65],["Price (₹)","money",90],["Amount (₹)","money",110],["Cash after (₹)","money",110]],n.map(o=>{const i=y(o.shares??o.qty),k=y(o.price);return[H(o.date),ke(o.symbol),st(o.action),i,k,i!==null&&k!==null?N(i*k):"",y(o.cash_after)]}),"No orders were placed."))}{const n=[];e.regimeEvents.forEach(o=>{const i=o.signal==="Sell",k=H(o.signal_date),I=H(i?o.sell_date:o.buy_date)||k,V=i?"Exit · market turned weak":"Re-enter · market turned strong",L=(D,Y)=>{if(!D)return;const O=y(D.qty),m=y(D.price);n.push([k,rt(k),V,H(D.date)||I,st(Y),ke(D.symbol??"gold_bees"),O,m,O!==null&&m!==null?N(O*m):"",y(D.rank)??""])};i?((o.stocks_sold??[]).forEach(D=>L(D,String(D.action??"SELL_SIGNAL"))),(o.stocks_skipped??[]).forEach(D=>L({...D,qty:"",price:""},"SKIPPED_NO_PRICE")),L(o.gold_bought,"BUY_GOLDBEES")):(L(o.gold_sold,"SELL_GOLDBEES"),(o.stocks_bought??[]).forEach(D=>L(D,String(D.action??"BUY_REENTER"))))}),w.push(me("Regime Events","Market Regime Events","When the regime filter signals a weak market the stocks are sold (and the hedge bought, if on); when it turns strong again the strategy buys back in.",[["Signal date","date",85],["Day","text",75],["Signal","text",190],["Trade date","date",85],["Order","text",230],["Stock","text",120],["Quantity","int",65],["Price (₹)","money",90],["Amount (₹)","money",110],["Rank","int",50]],n,"The regime filter did not trigger in this backtest (or it was off)."))}return w.push(me("Stop Loss Exits","Stop Loss Exits","Positions sold because they fell below the stop-loss level.",[["Date","date",85],["Day","text",75],["Stock","text",120],["Order","text",200],["Quantity","int",65],["Buy price (₹)","money",90],["Sell price (₹)","money",90],["Loss %","pct",70],["Rank","int",50]],e.stoplossEvents.map(n=>{const o=H(n.date);return[o,String(n.day??"")||rt(o),ke(n.symbol),st(n.action),y(n.qty),y(n.buy_price),y(n.price),y(n.loss_percent),y(n.rank)??""]}),"No stop-loss exits in this backtest (or stop-loss was off).")),`<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet" xmlns:html="http://www.w3.org/TR/REC-html40">
${jr}
${w.map(Nr).join(`
`)}
</Workbook>`}const Vt=!1,le="https://scanner.finedgealgo.com/scanner".replace(/\/+$/,""),Er="https://algo.finedgealgo.com/algo".replace(/\/+$/,""),$r="69dcf52711877c164638d2a7",j={stock_rollover:!1,price_filter_status:!1,stock_price_min:"0",stock_price_max:"0",sectors:[],indexes:[],formula:"",starting_capital:"",entry_rank:"",exit_rank:"",rebalance_frequency:"monthly",rebalance_date:"10",alternative_rebalance_day:"next_day",position_sizing:"equal_weight",strategy_name:"test",start_date:Fr(),end_date:Ye(),regime_filter_status:!1,regime_filter:"supertrend_1_2_5",regime_indicator:"supertrend",regime_timeframe:"weekly",regime_params:{atr_period:"1",multiplier:"2.5"},regime_filter_action:"go_cash",regime_filter_indexes:"nifty_500",benchmark_index:"nifty_500",uncorrelated_asset_status:!1,uncorrelated_asset_type:"gold_bees",uncorrelated_asset_allocation:"100",score_model:"current",stoploss_status:!1,stoploss_percent:"0",stoploss_rebalance_timing:"same_day",reuse_leftover_cash:!1,charges_status:!1,gold_at_start:!1,brokerage_per_order:"0",slippage_percent:"0"},Kt=[{value:"weekly",label:"Weekly"},{value:"bi-weekly",label:"Bi-Weekly"},{value:"monthly",label:"Monthly"},{value:"bi-monthly",label:"Bi-Monthly"},{value:"quarterly",label:"Quarterly"}],Jt=[{value:"next_day",label:"Next Day"},{value:"previous_day",label:"Previous Day"}],Qt=[{value:"equal_weight",label:"Equal Weight"}],Rr=!1,Ir=!1,Pr=[["brokerage","Brokerage"],["stt","STT"],["exchange","Exchange"],["sebi","SEBI"],["stamp_duty","Stamp duty"],["gst","GST"],["dp","DP charges"],["slippage","Slippage"]],Xt=e=>`₹${Math.round(Number(e)||0).toLocaleString("en-IN")}`,dt=[{value:"supertrend",label:"Supertrend",fields:[{key:"atr_period",label:"ATR Period",value:"1"},{key:"multiplier",label:"Multiplier",value:"2.5"}]},{value:"ma",label:"Moving Average",fields:[{key:"period",label:"Period",value:"30"}]},{value:"rsi",label:"RSI",fields:[{key:"period",label:"Period",value:"14"},{key:"level",label:"Sell Below",value:"50"}]},{value:"macd",label:"MACD",fields:[{key:"fast",label:"Fast",value:"12"},{key:"slow",label:"Slow",value:"26"},{key:"signal",label:"Signal",value:"9"}]}],Dr=[{value:"weekly",label:"Weekly"},{value:"monthly",label:"Monthly"}],Ge=e=>dt.find(s=>s.value===e)??dt[0],pt=(e,s)=>{const a=Object.fromEntries(Ge(e).fields.map(d=>[d.key,d.value]));return e==="ma"&&s==="monthly"&&(a.period="10"),a},Tr=e=>{const s=Ge(e.regime_indicator),a=s.fields.map(d=>`${d.label} ${e.regime_params[d.key]||d.value}`).join(", ");return`${e.regime_timeframe==="monthly"?"Monthly":"Weekly"} ${s.label} (${a})`},Zt=[{value:"half_portfolio",label:"Half Portfolio"},{value:"go_cash",label:"Go Cash"}],ea=[{value:"gold_bees",label:"Gold Bees"}];function ca(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Ye(){return ca(new Date)}function Fr(){const e=new Date;return e.setFullYear(e.getFullYear()-1),ca(e)}function Br(e,s){return e.replace(/(^|[{}])\s*([^@{}][^{]*)\{/g,(a,d,g)=>{const S=g.split(",").map(_=>_.trim()).filter(Boolean).map(_=>_.startsWith(s)?_:`${s} ${_}`).join(", ");return S?`${d}
  ${S} {`:a})}function ta(e){return(e||[]).map(s=>({label:String((s==null?void 0:s.label)??(s==null?void 0:s.value)??"").replace(/_/g," ").replace(/\b\w/g,a=>a.toUpperCase()),value:String((s==null?void 0:s.value)??"")}))}function zr(e){return(e||[]).map(s=>({label:String((s==null?void 0:s.industry_name)??(s==null?void 0:s.label)??(s==null?void 0:s.value)??""),value:String((s==null?void 0:s.industry_name)??(s==null?void 0:s.value)??(s==null?void 0:s.label)??"")}))}function ot(e){if(Array.isArray(e))return e.map(s=>String(s??"").trim()).filter(Boolean);if(typeof e=="string"){const s=e.trim();return s?[s]:[]}return[]}function aa(e,s){if(typeof e=="string"){const a=e.trim();if(/^\d{4}-\d{2}-\d{2}$/.test(a))return a;if(a.length>=10&&/^\d{4}-\d{2}-\d{2}/.test(a))return a.slice(0,10);const d=new Date(a);if(!Number.isNaN(d.getTime()))return d.toISOString().slice(0,10)}return s}function Lr(e){const s=ot(e.alternative_rebalance_days)[0]||(typeof e.alternative_rebalance_day=="string"?e.alternative_rebalance_day:"")||j.alternative_rebalance_day;return{stock_rollover:e.stock_rollover===!0,price_filter_status:typeof e.price_filter_status=="boolean"?e.price_filter_status:Number(e.stock_price_min||0)>0||Number(e.stock_price_max||0)>0,stock_price_min:String(e.stock_price_min??j.stock_price_min),stock_price_max:String(e.stock_price_max??j.stock_price_max),sectors:ot(e.sectors),indexes:ot(e.indexes).filter(a=>oa.has(a)),formula:String(e.formula??j.formula),starting_capital:String(e.starting_capital??j.starting_capital),entry_rank:String(e.entry_rank??j.entry_rank),exit_rank:String(e.exit_rank??j.exit_rank),rebalance_frequency:String(e.rebalance_frequency??j.rebalance_frequency),rebalance_date:String(e.rebalance_date??j.rebalance_date),alternative_rebalance_day:s,position_sizing:String(e.position_sizing??j.position_sizing),strategy_name:String(e.strategy_name??j.strategy_name),start_date:aa(e.start_date,j.start_date),end_date:aa(e.end_date,j.end_date),regime_filter_status:typeof e.regime_filter_status=="boolean"?e.regime_filter_status:j.regime_filter_status,regime_filter:String(e.regime_filter??j.regime_filter),regime_indicator:String(e.regime_indicator||j.regime_indicator),regime_timeframe:String(e.regime_timeframe||j.regime_timeframe),regime_params:{...pt(String(e.regime_indicator||j.regime_indicator),String(e.regime_timeframe||j.regime_timeframe)),...Object.fromEntries(Object.entries(e.regime_params??{}).map(([a,d])=>[a,String(d)]))},regime_filter_action:String(e.regime_filter_action??j.regime_filter_action),regime_filter_indexes:String(e.regime_filter_indexes??j.regime_filter_indexes),benchmark_index:String(e.benchmark_index??e.regime_filter_indexes??j.benchmark_index),uncorrelated_asset_status:typeof e.uncorrelated_asset_status=="boolean"?e.uncorrelated_asset_status:j.uncorrelated_asset_status,uncorrelated_asset_type:String(e.uncorrelated_asset_type??j.uncorrelated_asset_type),uncorrelated_asset_allocation:String(e.uncorrelated_asset_allocation??j.uncorrelated_asset_allocation),score_model:"current",stoploss_status:typeof e.stoploss_status=="boolean"?e.stoploss_status:j.stoploss_status,stoploss_percent:String(e.stoploss_percent??j.stoploss_percent),stoploss_rebalance_timing:String(e.stoploss_rebalance_timing??j.stoploss_rebalance_timing),reuse_leftover_cash:typeof e.reuse_leftover_cash=="boolean"?e.reuse_leftover_cash:j.reuse_leftover_cash,charges_status:e.charges_status===!0,gold_at_start:e.gold_at_start===!0,brokerage_per_order:String(e.brokerage_per_order??j.brokerage_per_order),slippage_percent:String(e.slippage_percent??j.slippage_percent)}}function it(e){const s=ia(e);return{index_name:e.indexes,sectors:e.sectors,min_price:s.min,max_price:s.max,top_n:Number(e.entry_rank||0),total_capital:Number(e.starting_capital||0),score_date:Ye(),formula:e.formula,score_model:e.score_model||"current",reuse_leftover_cash:e.reuse_leftover_cash,stock_rollover:e.stock_rollover,exit_rank:Number(e.exit_rank||0)}}function Mr(e){const s=ia(e);return{stock_rollover:e.stock_rollover,price_filter_status:e.price_filter_status,stock_price_min:s.min??0,stock_price_max:s.max??0,sectors:e.sectors,indexes:e.indexes,formula:e.formula,starting_capital:Number(e.starting_capital||0),entry_rank:Number(e.entry_rank||0),exit_rank:Number(e.exit_rank||0),rebalance_frequency:e.rebalance_frequency,rebalance_date:String(e.rebalance_date||10),alternative_rebalance_day:e.alternative_rebalance_day,position_sizing:e.position_sizing,strategy_name:e.strategy_name,start_date:e.start_date,end_date:e.end_date,regime_filter_status:e.regime_filter_status,charges_status:Ir,gold_at_start:e.gold_at_start,brokerage_per_order:Number(e.brokerage_per_order||0),slippage_percent:Number(e.slippage_percent||0),regime_filter:e.regime_filter,regime_indicator:e.regime_indicator,regime_timeframe:e.regime_timeframe,regime_params:Object.fromEntries(Ge(e.regime_indicator).fields.map(a=>[a.key,Number(e.regime_params[a.key]||a.value)])),regime_filter_action:e.regime_filter_action,regime_filter_indexes:e.regime_filter_indexes,benchmark_index:e.benchmark_index,uncorrelated_asset_status:e.regime_filter_status&&e.uncorrelated_asset_status,uncorrelated_asset_type:e.uncorrelated_asset_type,uncorrelated_asset_allocation:Number(e.uncorrelated_asset_allocation||0),min_price:s.min,max_price:s.max,score_model:e.score_model||"current",stoploss_status:Rr,stoploss_percent:Number(e.stoploss_percent||0),stoploss_rebalance_timing:e.stoploss_rebalance_timing,reuse_leftover_cash:e.reuse_leftover_cash}}function Ar(e,s,a,d=!1,g=0){const S=s/a;let _=0;const h=[];let F=0;const R=p=>Number(p.rank??p.Rank)||0,f=[...e].sort((p,A)=>R(p)-R(A)),B=(g>0?Za(f,a,g,s,R,p=>Number(p.last_price||0)):f.slice(0,a)).map((p,A)=>{const w=Number(p.last_price||0),E=w>0?Math.floor(S/w):0,z=E*w;return _+=z,E===0?(h.push(A),F+=S):F+=S-z,{...p,rank:Number(p.rank??p.Rank??0),universe:String(p.universe||""),symbol:String(p.symbol||""),sector:String(p.sector||""),last_price:parseFloat(w.toFixed(2)),score:parseFloat(Number(p.score||0).toFixed(6)),qty:E,amount:parseFloat(z.toFixed(2)),Investment:parseFloat(S.toFixed(2)),kite_token:p.kite_token??p.token??"",dhan_token:p.dhan_token??""}});for(const p of h){const A=B[p],w=Number(A.last_price||0);if(w<=0||F<w)continue;const E=d?Math.floor(F/w):1,z=E*w;_+=z,F-=z,A.qty=E,A.amount=parseFloat(z.toFixed(2))}const W={total_capital:s,used_capital:parseFloat(_.toFixed(2)),remaining_capital:parseFloat((s-_).toFixed(2))};return{portfolio:B,summary:W}}const Ee=e=>e==null||e===""||!Number.isFinite(Number(e))?void 0:Number(e);function Or(e){return(e||[]).map(s=>({rank:Number(s.rank??s.Rank??0),universe:String(s.universe||""),symbol:String(s.symbol||""),company_name:s.company_name?String(s.company_name):void 0,sector:String(s.sector||""),last_price:parseFloat(Number(s.last_price||0).toFixed(2)),score:parseFloat(Number(s.score||0).toFixed(6)),last_price_date:s.last_price_date?String(s.last_price_date):void 0,perf_1M:Ee(s.perf_1M),perf_3M:Ee(s.perf_3M),perf_6M:Ee(s.perf_6M),perf_1Y:Ee(s.perf_1Y),vol_3M:Ee(s.vol_3M),kite_token:s.kite_token??s.token??"",dhan_token:s.dhan_token??""}))}function qr({label:e,options:s,value:a,onChange:d,error:g}){const[S,_]=c.useState(!1),h=c.useRef(null),F=c.useMemo(()=>s.map(p=>p.value),[s]),R=c.useMemo(()=>s.filter(p=>a.includes(p.value)).map(p=>p.label),[s,a]),f=s.length>0&&a.length===s.length;c.useEffect(()=>{const p=A=>{h.current&&!h.current.contains(A.target)&&_(!1)};return document.addEventListener("mousedown",p),()=>document.removeEventListener("mousedown",p)},[]);const M=p=>{if(a.includes(p)){d(a.filter(A=>A!==p));return}d([...a,p])},B=()=>{d(f?[]:F)},W=R.length?R.length<=2?R.join(", "):`${R.slice(0,2).join(", ")} +${R.length-2}`:`Select ${e}`;return t.jsxs("div",{className:`scanner-field scanner-eod-multi-field ${S?"scanner-eod-multi-field-open":""}`,ref:h,children:[t.jsxs("label",{children:[e,"* ",t.jsx(xe,{label:e})]}),t.jsxs("button",{type:"button",className:"scanner-eod-multi-trigger",style:g?{borderColor:"#ef4444"}:void 0,onClick:()=>_(p=>!p),children:[t.jsx("span",{className:R.length?"":"scanner-eod-multi-placeholder",children:W}),t.jsx("span",{className:`scanner-eod-multi-caret ${S?"open":""}`,children:"▾"})]}),g?t.jsx("span",{role:"alert",style:{display:"block",marginTop:4,fontSize:12,fontWeight:500,color:"#dc2626"},children:g}):null,S?t.jsxs("div",{className:"scanner-eod-multi-panel",children:[t.jsxs("label",{className:"scanner-eod-multi-option scanner-eod-multi-option-sticky",children:[t.jsx("input",{type:"checkbox",checked:f,onChange:B}),t.jsx("span",{children:"Select All"})]}),t.jsx("div",{className:"scanner-eod-multi-list",children:s.map(p=>t.jsxs("label",{className:`scanner-eod-multi-option ${a.includes(p.value)?"selected":""}`,children:[t.jsx("input",{type:"checkbox",checked:a.includes(p.value),onChange:()=>M(p.value)}),t.jsx("span",{children:p.label})]},p.value))})]}):null]})}const Ur=`
${mr}.scanner-backtest-page .sbt-form .sbt-multi .scanner-field { margin: 0; }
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
`,Wr=Br(`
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
`,".scanner-backtest-page"),ra=e=>`-mb-px inline-flex h-11 items-center gap-2 border-b-[3px] px-4 text-sm font-semibold transition ${e?"border-primary text-primary":"border-transparent text-muted hover:text-heading"}`;function sa({busy:e,title:s,hint:a}){const d=e?lt:na;return t.jsxs("div",{className:"flex flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-card px-4 py-14 text-center",children:[t.jsx("span",{className:"flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary",children:t.jsx(d,{className:`size-6 ${e?"animate-spin":""}`,"aria-hidden":"true"})}),t.jsx("p",{className:"font-heading text-[15px] font-bold text-heading",children:s}),t.jsx("p",{className:"text-[13px] text-muted",children:a})]})}function js(){var Pt,Dt,Tt;const{strategyId:e=""}=ja(),s=Ca(),[a,d]=c.useState(j),g=La();c.useEffect(()=>{g.max&&d(r=>{const l=Lt(r.start_date,g),u=Lt(r.end_date,g);return l===r.start_date&&u===r.end_date?r:{...r,start_date:l,end_date:u}})},[g,a.start_date,a.end_date]);const S=Ft(),_=c.useMemo(()=>Ea(a.formula),[a.formula,S]),[h,F]=c.useState(!1),R=c.useMemo(()=>Ma({universe:a.indexes,formula:a.formula,capital:a.starting_capital,stocks:a.entry_rank,exit:a.exit_rank}),[a.indexes,a.formula,a.starting_capital,a.entry_rank,a.exit_rank,S]),f=a.start_date&&a.end_date&&a.start_date>=a.end_date?"Start date must be before the end date.":"",M=r=>h?R[r]:void 0,B=br(a),[W,p]=c.useState("backtest"),[A,w]=c.useState(""),[E,z]=c.useState(null),[J,ne]=c.useState([]),[n,o]=c.useState([]),[i,k]=c.useState([]),[I,V]=c.useState(!1),[L,D]=c.useState(!1),[Y,O]=c.useState(null),[m,ue]=c.useState(null),[da,pa]=c.useState(null),[he,Ie]=c.useState([]),[ee,Pe]=c.useState([]),[te,De]=c.useState(null),[de,ut]=c.useState(!1),K=Ft(),He=K&&!K.unlimited?K.remaining??0:null,Te=He!==null&&He<=0,[Ve,ve]=c.useState(!1),[Ke,Fe]=c.useState(""),[Se,gt]=c.useState([{value:"__new__",label:"Add New Portfolio",parentId:""}]),[bt,xt]=c.useState(""),[X,Je]=c.useState("__new__"),[Qe,Be]=c.useState(""),[ma,ht]=c.useState(!1),[ze,ft]=c.useState([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0}]),[we,Xe]=c.useState("paper_trade"),[_t,yt]=c.useState(!1);function kt(r,l,u){O({id:Date.now(),message:l,variant:r,title:u})}function Le(r){kt("success",r)}function G(r){kt("error",r)}c.useEffect(()=>{(async()=>{try{const[l,u]=await Promise.all([fetch(`${le}/indexes`),fetch(`${le}/sectors`)]),[v,C]=await Promise.all([l.json(),u.json()]);if(l.ok){const T=Array.isArray(v)?v:(v==null?void 0:v.items)||[],x=ta(T);ne(x),o(q=>q.length?q:x.filter(b=>oa.has(b.value)).map(b=>({...b,label:at(b.value)})))}try{const T=await fetch(`${le}/universes`);if(T.ok){const x=await T.json(),q=Array.isArray(x)?x:(x==null?void 0:x.items)||[],b=ta(q).map(P=>({...P,label:at(P.value)}));b.length&&o(b)}}catch{}if(u.ok){const T=Array.isArray(C)?C:(C==null?void 0:C.items)||[];k(zr(T))}}catch{}})()},[]),c.useEffect(()=>{var l;const r=(l=s.state)==null?void 0:l.fromEodScore;!r||e||(d({...j,...r}),ue(null),Ie([]),O({id:Date.now(),variant:"info",message:"Filled from EOD Score. Set rebalance, regime filter and the rest, then run the backtest and invest."}),window.history.replaceState({...window.history.state,usr:null},""))},[]),c.useEffect(()=>{if(!e)return;let r=!0;return(async()=>{try{O(null);const u=await je(`${le}/portfolio_settings/${encodeURIComponent(e)}`),v=await u.json().catch(()=>({}));if(!u.ok)throw new Error((v==null?void 0:v.detail)||"Unable to load portfolio settings.");if(!r)return;d(Lr(v)),ue(null),Ie([]),Pe([]),De(null),ve(!1),Fe(""),Ne()}catch(u){if(!r)return;G(u instanceof Error?u.message:"Unable to load portfolio settings.")}})().catch(()=>{}),()=>{r=!1}},[e]),c.useEffect(()=>{let r=!0;if(!Ve)return()=>{r=!1};const l=async()=>{try{ht(!0);const v=await je(`${le}/get_portfolio`),C=await v.json().catch(()=>[]);if(!v.ok)throw new Error("Failed to load portfolios.");if(!r)return;const x=(Array.isArray(C)?C:Array.isArray(C==null?void 0:C.items)?C.items:[]).map(b=>{const P=String((b==null?void 0:b._id)||"").trim(),Q=String((b==null?void 0:b.name)||"").trim();return P&&Q?{value:P,label:Q,parentId:String((b==null?void 0:b.parent_id)||"")}:null}).filter(b=>!!b),q=Array.from(new Map(x.map(b=>[b.value,b])).values());gt([{value:"__new__",label:"Add New Portfolio",parentId:""},...q])}catch{if(!r)return;gt([{value:"__new__",label:"Add New Portfolio",parentId:""}])}finally{r&&ht(!1)}},u=async()=>{try{yt(!0);const v=Vt?await fetch(`${Er}/broker-configurations?broker_type=live`):new Response("{}"),C=await v.json().catch(()=>({}));if(!v.ok)throw new Error("Failed to load brokers.");if(!r)return;const T=(Array.isArray(C==null?void 0:C.records)?C.records:[]).filter(x=>String((x==null?void 0:x.user_id)||"")===$r).map(x=>{const q=String((x==null?void 0:x.name)||(x==null?void 0:x.broker_name)||"Broker").trim(),b=!!(x!=null&&x.is_logged_in)&&!(x!=null&&x.session_expired);return{value:String((x==null?void 0:x._id)||""),label:`${q} (${b?"Logged In":"Not Logged In"})`,brokerType:"live",isLoggedIn:b}}).filter(x=>x.value);ft([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0},...Vt?T:[]])}catch{if(!r)return;ft([{value:"paper_trade",label:"Virtual (Paper Trade)",brokerType:"paper",isLoggedIn:!0}])}finally{r&&yt(!1)}};return l(),u(),()=>{r=!1}},[Ve]),c.useEffect(()=>{if(X!=="__new__"){const r=Se.find(l=>l.value===X);Be((r==null?void 0:r.label)||"")}},[Se,X]),c.useEffect(()=>{ze.some(r=>r.value===we)||Xe("paper_trade")},[ze,we]);const vt=(m==null?void 0:m.benchmark_index)||a.benchmark_index||a.regime_filter_indexes,[Me,Ze]=c.useState(""),Ae=Me||vt,Oe=((Pt=J.find(r=>r.value===Ae))==null?void 0:Pt.label)??Ae.replace(/_/g," ").toUpperCase(),[et,ua]=c.useState({}),[ga,St]=c.useState(!1);c.useEffect(()=>{Ze("")},[m]);const ae=c.useMemo(()=>{var r;return(r=m==null?void 0:m.daily_equity_json)!=null&&r.length?m.daily_equity_json:m==null?void 0:m.equity_curve_json},[m==null?void 0:m.daily_equity_json,m==null?void 0:m.equity_curve_json]),pe=c.useMemo(()=>{const r=Me?et[Me]:void 0;if(!ae||!(r!=null&&r.length))return ae;let l=-1;return ae.map(u=>{for(;l+1<r.length&&r[l+1].date<=u.date.slice(0,10);)l+=1;return l>=0?{...u,index:r[l].close}:u})},[ae,Me,et]),ba=async r=>{var l,u,v,C,T;if(!(!r||r===Ae)){if(r===vt){Ze("");return}if(!et[r]){const x=(u=(l=ae==null?void 0:ae[0])==null?void 0:l.date)==null?void 0:u.slice(0,10),q=(C=(v=ae==null?void 0:ae[ae.length-1])==null?void 0:v.date)==null?void 0:C.slice(0,10);if(!x||!q)return;St(!0);try{const b=await fetch(`${le}/index_closes?index=${encodeURIComponent(r)}&from=${x}&to=${q}`),P=await b.json().catch(()=>({}));if(!b.ok||!((T=P==null?void 0:P.items)!=null&&T.length))throw new Error("No price data for this index.");ua(Q=>({...Q,[r]:P.items}))}catch(b){G(b instanceof Error?b.message:"Unable to load this benchmark.");return}finally{St(!1)}}Ze(r)}},wt=c.useMemo(()=>ir(m==null?void 0:m.monthly_roi,m==null?void 0:m.monthly_final_json,Number(a.starting_capital||0)),[m==null?void 0:m.monthly_roi,m==null?void 0:m.monthly_final_json,a.starting_capital]),Nt=c.useMemo(()=>lr(pe),[pe]),xa=c.useMemo(()=>cr(pe,Number(a.starting_capital||0)),[pe,a.starting_capital]),jt=c.useMemo(()=>dr(pe),[pe]),fe=c.useMemo(()=>pr(jt),[jt]),qe=a.regime_filter_status&&a.uncorrelated_asset_status,$=(r,l)=>{d(u=>({...u,[r]:l}))},ha=()=>{p("backtest"),d(j),O(null),ue(null),Ie([]),Pe([]),De(null),ve(!1),Fe(""),Ne()},Ct=async()=>{p("score"),F(!0);const r=At(a.stock_rollover?R:{...R,exit:void 0});if(r){G(r);return}if(_){G(`Scoring formula: ${_}`);return}if(B){G(B);return}V(!0),O(null);try{const l=await je(`${le}/eod_scoring`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(it(a))}),u=await l.json().catch(()=>({}));if(!l.ok)throw new Error((u==null?void 0:u.detail)||"Unable to fetch score.");const v=u.stocks_scored||[];Ie(Or(v)),w(JSON.stringify(it(a))),z({sectors:a.sectors,stock_rollover:a.stock_rollover,price_filter_status:a.price_filter_status,stock_price_min:a.stock_price_min,stock_price_max:a.stock_price_max});const C=Number(a.starting_capital||0),T=Number(a.entry_rank||0);if(v.length>0&&C>0&&T>0){const{portfolio:x,summary:q}=Ar(v,C,T,a.reuse_leftover_cash,a.stock_rollover?Number(a.exit_rank||0):0);Pe(x),De(q)}else Pe([]),De(null);Le("Score fetched successfully.")}catch(l){G(l instanceof Error?l.message:"Unable to fetch score.")}finally{V(!1)}},Ne=()=>{Je("__new__"),xt(""),Be(""),Xe("paper_trade")},fa=()=>{if(!a.strategy_name.trim()){G("Strategy Name is required.");return}O(null),Fe(a.strategy_name),Ne(),ve(!0)},Et=()=>{de||(ve(!1),Ne())},$t=r=>{var l,u;return((l=n.find(v=>v.value===r))==null?void 0:l.label)??((u=J.find(v=>v.value===r))==null?void 0:u.label)??at(r)},Rt=ee.length||Number(a.entry_rank||0),_a=t.jsxs(t.Fragment,{children:[ee.length>0&&te?t.jsx("div",{className:"scanner-col-12",children:t.jsx(Ya,{summary:te,picks:ee,topN:Rt,reuseLeftoverCash:a.reuse_leftover_cash})}):null,ee.length>0?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"scanner-col-12",children:t.jsx(Ga,{picks:ee,totalCapital:Number((te==null?void 0:te.total_capital)||0),topScore:he.reduce((r,l)=>Math.max(r,l.score),0),universeLabel:$t})}),t.jsx("div",{className:"scanner-col-12",children:t.jsx(Ha,{picks:ee,stocks:he,topN:ee.length,leftover:Number((te==null?void 0:te.remaining_capital)||0),rollover:a.stock_rollover})})]}):null,he.length>0?t.jsx("div",{className:"scanner-col-12",children:t.jsx(Va,{stocks:he,topN:Rt,universeLabel:$t,picked:new Set(ee.filter(r=>r.qty>0).map(r=>r.symbol))})}):null]}),It=async()=>{const r=Se.find(T=>T.value===X),l=X==="__new__"?Qe.trim():String((r==null?void 0:r.label)||"").trim(),u=X==="__new__"?"":String((r==null?void 0:r.value)||"").trim(),v=Ke.trim(),C=ze.find(T=>T.value===we);if(!l){G("Portfolio Name is required.");return}if(!v){G("Strategy Name is required.");return}if(!C){G("Broker is required.");return}ut(!0),O(null);try{const x={portfolio_settings:{...a,...E,strategy_name:v,portfolio_name:l,portfolio_id:u,parent_portfolio_id:X==="__new__"?bt:"",starting_capital:Number(a.starting_capital||0),rebalance_date:String(a.rebalance_date||10),uncorrelated_asset_allocation:Number(a.uncorrelated_asset_allocation||0),entry_rank:Number(a.entry_rank||0),exit_rank:Number(a.exit_rank||0),score_date:Ye(),broker:C.brokerType==="live"?C.value:"",broker_id:C.brokerType==="live"?C.value:"",broker_type:C.brokerType,broker_name:C.label},invest_stock_data:ee.map(P=>P.qty>0?P:{...P,skip_reason:Xa(P.last_price,P.Investment,Number((te==null?void 0:te.remaining_capital)||0),a.stock_rollover)})},q=await je(`${le}/save_portfolio`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(x)}),b=await q.json().catch(()=>({}));if(!q.ok)throw new Error((b==null?void 0:b.detail)||"Unable to invest.");b.status==="success"&&(Le("Invested successfully."),ve(!1),Ne())}catch(T){G(T instanceof Error?T.message:"Unable to invest.")}finally{ut(!1)}},ya=()=>{p("score"),!I&&(!he.length||A!==JSON.stringify(it(a)))&&Ct()},ka=async()=>{p("backtest"),F(!0);const r=At(R);if(r){G(r);return}if(f){G(f);return}if(_){G(`Scoring formula: ${_}`);return}if(B){G(B);return}D(!0),O(null);try{const l=await je(`${le}/run_backtest`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Mr(a))}),u=await l.json().catch(()=>({}));if(!l.ok)throw Pa(),new Error((u==null?void 0:u.detail)||"Unable to fetch backtest.");Da(u==null?void 0:u.credits),ue(u),pa(a),Le("Backtest fetched successfully.")}catch(l){ue(null),G(l instanceof Error?l.message:"Unable to fetch backtest.")}finally{D(!1)}},va=()=>{if(!m){G("Run backtest first to download the report.");return}const r=da??a,l=(P,Q)=>{var _e;return((_e=P.find(Sa=>Sa.value===Q))==null?void 0:_e.label)??Q},u=P=>{var Q;return((Q=J.find(_e=>_e.value===P))==null?void 0:Q.label)??P.replace(/_/g," ").toUpperCase()},v=P=>`₹${Number(P||0).toLocaleString("en-IN")}`,C=[["Strategy name",r.strategy_name||"-"],["Backtest period",`${r.start_date} to ${r.end_date}`],["Starting capital",v(r.starting_capital)],["Stock universe",r.indexes.map(P=>{var Q;return((Q=n.find(_e=>_e.value===P))==null?void 0:Q.label)??P}).join(", ")||"-"],["Stock price filter",Wt(r)],["Stock rollover",r.stock_rollover?"On: a stock too expensive for its share is replaced by the next ranked one":"Off"],["Stocks to hold (entry rank)",`Top ${r.entry_rank}`],["Exit rank",`Sell when rank drops below ${r.exit_rank}`],["Position sizing",l(Qt,r.position_sizing)],["Rebalance",`${l(Kt,r.rebalance_frequency)}, ${["monthly","bi-monthly","quarterly"].includes(r.rebalance_frequency)&&/^\d+$/.test(String(r.rebalance_date))?`on day ${r.rebalance_date} of the month`:`rebalance day ${r.rebalance_date}`} · if that day is a holiday: ${l(Jt,r.alternative_rebalance_day)}`],["Scoring formula",Ta(r.formula)],["Market regime filter",r.regime_filter_status?`On · ${Tr(r)} on ${u(r.regime_filter_indexes)} · weak market: ${l(Zt,r.regime_filter_action)}`:"Off"],["Hedge asset on regime exit",r.regime_filter_status&&r.uncorrelated_asset_status?`On · ${l(ea,r.uncorrelated_asset_type)} · ${r.uncorrelated_asset_allocation}% of the exit money${r.gold_at_start?" · bought on day 1 if the market starts weak":" · bought on the first rebalance date if the market starts weak"}`:"Off"],["Stop loss","Off"],["Reuse leftover cash",r.reuse_leftover_cash?"Yes":"No"],["Brokerage and taxes","Not included"],["Benchmark index",Oe]],T=Cr({strategyName:r.strategy_name,benchmark:Oe,startingCapital:Number(r.starting_capital||0),settings:C,daily:pe||[],metrics:m.metrics||{},closedTrades:m.closed_trades_json||[],transactions:m.trade_history||[],equityDetails:m.equity_details||[],regimeEvents:m.regime_events||[],stoplossEvents:m.stoploss_events||[],monthlyMtm:Nt,monthlyRealized:wt}),x=new Blob([T],{type:"application/vnd.ms-excel;charset=utf-8;"}),q=URL.createObjectURL(x),b=document.createElement("a");b.href=q,b.download=`${(r.strategy_name||"scanner").replace(/[\\/:*?"<>|]+/g,"-")} - backtest report.xls`,document.body.appendChild(b),b.click(),document.body.removeChild(b),URL.revokeObjectURL(q),Le("Backtest report downloaded successfully.")};return t.jsxs(t.Fragment,{children:[t.jsx($a,{title:"FinEdge Scanner | Backtest",description:"Sigma backtest page clone in React"}),t.jsx("style",{children:Wr}),t.jsx("style",{children:Ur}),t.jsx(Ba,{toast:Y,onClose:()=>O(null)}),t.jsxs("div",{className:"scanner-backtest-page",children:[t.jsx(Fa,{pageTitle:"Backtest"}),t.jsxs("div",{className:"scanner-grid",children:[t.jsx("div",{className:"scanner-col-12",children:t.jsxs("section",{className:"sbt-form overflow-hidden rounded-2xl border border-border bg-card shadow-theme-xs",children:[t.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-3 border-b border-border bg-gradient-to-r from-primary/10 via-transparent to-transparent px-5 py-4 sm:px-6",children:[t.jsxs("div",{className:"flex items-center gap-3",children:[t.jsx("span",{className:"flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_20px_-8px_rgb(var(--nx-primary-rgb)/0.8)]",children:t.jsx(Ka,{className:"size-5","aria-hidden":"true"})}),t.jsxs("div",{children:[t.jsx("h3",{className:"font-heading text-base font-bold text-heading",children:"Backtest Setup"}),t.jsx("p",{className:"text-xs text-muted",children:"Define the universe, ranking rules and risk controls, then score or run the backtest."})]})]}),t.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs",children:[t.jsx("span",{className:"rounded-full border border-border bg-surface px-3 py-1 font-medium text-body",children:a.indexes.length?`${a.indexes.length} index${a.indexes.length>1?"es":""}`:"No index"}),t.jsxs("span",{className:"rounded-full border border-border bg-surface px-3 py-1 font-medium text-body",children:[a.start_date||"--"," → ",a.end_date||"--"]})]})]}),t.jsxs("div",{className:"grid gap-4 p-4 sm:p-6 lg:grid-cols-2",children:[t.jsxs(ge,{icon:sr,title:"Strategy",hint:"Name, period and capital",children:[t.jsx(U,{label:"Strategy Name",required:!0,className:"sm:col-span-2",children:t.jsx("input",{className:Z,placeholder:"e.g. Momentum Top 20",value:a.strategy_name,onChange:r=>$("strategy_name",r.target.value)})}),t.jsx(U,{label:"Start Date",required:!0,children:t.jsx(zt,{className:`${Z} text-left`,value:a.start_date,min:g.min,max:(a.end_date&&g.max?a.end_date<g.max?a.end_date:g.max:a.end_date||g.max)||void 0,onChange:r=>$("start_date",r),placeholder:"Pick start date"})}),t.jsx(U,{label:"End Date",required:!0,error:h&&f||void 0,children:t.jsx(zt,{className:`${Z} text-left`,value:a.end_date,min:(a.start_date&&g.min?a.start_date>g.min?a.start_date:g.min:a.start_date||g.min)||void 0,max:g.max,onChange:r=>$("end_date",r),placeholder:"Pick end date"})}),t.jsx(U,{label:"Starting Capital",required:!0,className:"sm:col-span-2",prefix:"₹",error:M("capital"),children:t.jsx("input",{className:`${Z} pl-8`,inputMode:"decimal",placeholder:"e.g. 500000",value:a.starting_capital,onChange:r=>$("starting_capital",Aa(r.target.value))})})]}),t.jsxs(ge,{icon:Ra,title:"Stock Universe",hint:"Which stocks are eligible",children:[t.jsx("div",{className:"sbt-multi",children:t.jsx(qr,{label:"Universe",error:M("universe"),options:n,value:a.indexes,onChange:r=>$("indexes",r)})}),t.jsx("div",{children:t.jsx(Oa,{label:"Sector",options:i,value:a.sectors,placeholder:"All sectors",onChange:r=>$("sectors",r)})}),t.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:col-span-2",children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Price Filter",t.jsx(xe,{label:"Price Filter"})]}),t.jsx("p",{className:"text-xs text-muted",children:"Only buy stocks in this price range. A stock you hold is sold only by Exit Rank."})]}),t.jsx(tt,{checked:a.price_filter_status,onChange:r=>$("price_filter_status",r),label:"Price filter"})]}),t.jsx(U,{label:"Min Price",required:a.price_filter_status,prefix:"₹",children:t.jsx("input",{className:`${Z} pl-8`,inputMode:"decimal",value:a.stock_price_min,onChange:r=>$("stock_price_min",r.target.value),disabled:!a.price_filter_status})}),t.jsx(U,{label:"Max Price",required:a.price_filter_status,prefix:"₹",children:t.jsx("input",{className:`${Z} pl-8`,inputMode:"decimal",value:a.stock_price_max,onChange:r=>$("stock_price_max",r.target.value),disabled:!a.price_filter_status})}),a.price_filter_status?t.jsx("p",{className:`text-xs sm:col-span-2 ${B?"font-medium text-red-600 dark:text-red-400":"text-muted"}`,children:B||`Stocks priced ${Wt(a)}. 0 means no limit on that side.`}):null]}),t.jsxs(ge,{icon:Ja,title:"Portfolio Rules",hint:"Ranking and sizing",children:[t.jsx(U,{label:"No. of Stocks in Portfolio",required:!0,error:M("stocks"),children:t.jsx("input",{className:Z,inputMode:"numeric",placeholder:"e.g. 10",value:a.entry_rank,onChange:r=>$("entry_rank",Mt(r.target.value))})}),t.jsx(U,{label:"Exit Rank",required:!0,error:M("exit"),children:t.jsx("input",{className:Z,inputMode:"numeric",placeholder:"e.g. 25",value:a.exit_rank,onChange:r=>$("exit_rank",Mt(r.target.value))})}),t.jsxs("div",{className:"flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:self-end",children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Stock Rollover",t.jsx(xe,{label:"Stock Rollover"})]}),t.jsx("p",{className:"text-xs text-muted",children:"If a stock costs more than its share of capital, buy the next ranked stock instead (up to Exit Rank)."})]}),t.jsx(tt,{checked:a.stock_rollover,onChange:r=>$("stock_rollover",r),label:"Stock rollover"})]}),t.jsx(U,{label:"Position Sizing",required:!0,children:t.jsx(oe,{...ie,options:Qt,value:a.position_sizing,onChange:r=>$("position_sizing",r)})})]}),t.jsxs(ge,{icon:hr,title:"Rebalancing",hint:"When the portfolio is reshuffled",children:[t.jsx(U,{label:"Rebalance Frequency",required:!0,children:t.jsx(oe,{...ie,options:Kt,value:a.rebalance_frequency,onChange:r=>$("rebalance_frequency",r)})}),t.jsx(U,{label:"Rebalance Date",required:!0,children:t.jsx("input",{className:Z,value:a.rebalance_date,onChange:r=>$("rebalance_date",r.target.value)})}),t.jsx(U,{label:"Alternative Rebalance Day",required:!0,className:"sm:col-span-2",children:t.jsx(oe,{...ie,options:Jt,value:a.alternative_rebalance_day,onChange:r=>$("alternative_rebalance_day",r)})})]}),null,t.jsxs(ge,{icon:Ia,title:"Regime Filter",hint:"Step aside when the market turns",toggle:{checked:a.regime_filter_status,onChange:r=>$("regime_filter_status",r),label:"Regime filter"},children:[t.jsx(U,{label:"Indicator",required:!0,children:t.jsx(oe,{...ie,options:dt,value:a.regime_indicator,onChange:r=>{$("regime_indicator",r),$("regime_params",pt(r,a.regime_timeframe))},disabled:!a.regime_filter_status})}),t.jsx(U,{label:"Timeframe",required:!0,children:t.jsx(oe,{...ie,options:Dr,value:a.regime_timeframe,onChange:r=>{$("regime_timeframe",r),$("regime_params",pt(a.regime_indicator,r))},disabled:!a.regime_filter_status})}),Ge(a.regime_indicator).fields.map(r=>t.jsx(U,{label:r.label,required:!0,children:t.jsx("input",{className:Z,inputMode:"decimal",placeholder:r.value,value:a.regime_params[r.key]??"",onChange:l=>$("regime_params",{...a.regime_params,[r.key]:l.target.value}),disabled:!a.regime_filter_status})},r.key)),t.jsxs("div",{className:"grid gap-3 sm:col-span-2 sm:grid-cols-2",children:[t.jsx(U,{label:"Filter Action",required:!0,children:t.jsx(oe,{...ie,options:Zt,value:a.regime_filter_action,onChange:r=>$("regime_filter_action",r),disabled:!a.regime_filter_status})}),t.jsx(U,{label:"Regime Index",required:!0,children:t.jsx(oe,{...ie,options:J,value:a.regime_filter_indexes,onChange:r=>$("regime_filter_indexes",r),disabled:!a.regime_filter_status})})]})]}),t.jsxs(ge,{icon:Yt,title:"Uncorrelated Asset",hint:"Park part of the capital outside equities",toggle:{checked:qe,onChange:r=>$("uncorrelated_asset_status",r),label:"Uncorrelated asset",disabled:!a.regime_filter_status},children:[t.jsx(U,{label:"Asset Type",required:!0,children:t.jsx(oe,{...ie,options:ea,value:a.uncorrelated_asset_type,onChange:r=>$("uncorrelated_asset_type",r),disabled:!qe})}),t.jsx(U,{label:"Allocation",required:!0,suffix:"%",children:t.jsx("input",{className:`${Z} pr-8`,inputMode:"decimal",value:a.uncorrelated_asset_allocation,onChange:r=>$("uncorrelated_asset_allocation",r.target.value),disabled:!qe})}),t.jsxs("div",{className:`flex items-center justify-between gap-3 rounded-lg border border-dashed border-border px-3 py-2.5 sm:col-span-2 ${qe?"":"pointer-events-none opacity-50"}`,children:[t.jsxs("div",{children:[t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-sm font-medium text-heading",children:["Buy on the first day if the market starts weak",t.jsx(xe,{label:"Buy on the first day if the market starts weak"})]}),t.jsx("p",{className:"text-xs text-muted",children:"Only when the backtest begins in a weak market and nothing is held yet. On: buy on day 1. Off: wait for the first rebalance date and buy then, if the market is still weak. Once stocks are held, rebalancing works as usual."})]}),t.jsx(tt,{checked:a.gold_at_start,onChange:r=>$("gold_at_start",r),label:"Buy on the first day if the market starts weak"})]})]}),null,t.jsx(ge,{icon:fr,title:"Scoring Formula",hint:"How each stock is ranked on every rebalance",className:"lg:col-span-2",children:t.jsxs("div",{className:"sm:col-span-2",children:[t.jsx(qa,{value:a.formula,showEmpty:h,onChange:r=>$("formula",r)}),M("formula")?t.jsx("p",{role:"alert",className:"mt-1.5 text-[12px] font-medium text-red-600 dark:text-red-400",children:M("formula")}):null]})})]}),xr.createPortal(t.jsx("footer",{"data-fixed-bottom-bar":!0,className:"fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 shadow-[0_-10px_30px_-18px_rgba(1,19,22,0.35)] backdrop-blur",children:t.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6",children:[h&&_?t.jsxs("p",{className:"inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400",children:[t.jsx(Ua,{className:"size-4 shrink-0","aria-hidden":"true"})," Fix the scoring formula to run: ",_]}):t.jsxs("p",{className:"text-xs text-muted",children:["Fields marked ",t.jsx("span",{className:"font-semibold text-red-500",children:"*"})," are required."]}),t.jsx("div",{className:"flex flex-wrap items-center gap-2",children:W==="score"?t.jsxs("button",{type:"button",onClick:fa,disabled:de||I||!ee.length,title:ee.length?void 0:"Get a score first",className:"inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60",children:[t.jsx(Qa,{className:"size-4","aria-hidden":"true"}),de?"Investing...":"Invest Now"]}):t.jsxs(t.Fragment,{children:[K?t.jsxs("span",{className:`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-semibold ${K.unlimited?"border-border text-muted":Te?"border-red-500/40 bg-red-500/[0.06] text-red-600 dark:text-red-400":"border-primary/30 bg-primary/[0.06] text-primary"}`,title:K.unlimited?"Admin: backtests are not limited":K.credit_mode==="one_time"?"1 credit per backtest · one-time credits, no daily reset":`1 credit per backtest · resets at ${Bt(K.resets_at??void 0)}`,children:[t.jsx(Yt,{className:"size-4","aria-hidden":"true"}),K.unlimited?"Unlimited backtests":Te?K.credit_mode==="one_time"?"No credits left · contact your admin":`No credits left today · resets ${Bt(K.resets_at??void 0)}`:`${He}/${K.daily_limit} backtests left${K.credit_mode==="one_time"?"":" today"}`]}):null,t.jsxs("button",{type:"button",onClick:ha,className:"inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",children:[t.jsx(Wa,{className:"size-4","aria-hidden":"true"})," Reset"]}),t.jsxs("button",{type:"button",onClick:Ct,disabled:I||!!B,title:B||void 0,className:"inline-flex h-10 items-center gap-2 rounded-lg border border-primary bg-primary/10 px-4 text-sm font-semibold text-primary transition hover:bg-primary/15 disabled:cursor-not-allowed disabled:opacity-60",children:[I?t.jsx(lt,{className:"size-4 animate-spin","aria-hidden":"true"}):t.jsx(Ot,{className:"size-4","aria-hidden":"true"}),I?"Scoring…":"Score"]}),t.jsxs("button",{type:"button",onClick:ka,disabled:L||!!B||Te,title:B||(Te?(K==null?void 0:K.credit_mode)==="one_time"?"Your backtest credits are used up.":"Today's backtest credits are used up — they reset at 12:00 AM IST.":void 0),className:"inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60",children:[L?t.jsx(lt,{className:"size-4 animate-spin","aria-hidden":"true"}):t.jsx(yr,{className:"size-4","aria-hidden":"true"}),L?"Running…":"Run Backtest"]})]})})]})}),document.body)]})}),t.jsx("div",{className:"scanner-col-12",children:t.jsxs("div",{role:"tablist","aria-label":"Results",className:"flex flex-wrap items-center gap-1 border-b border-border",children:[t.jsxs("button",{type:"button",role:"tab","aria-selected":W==="backtest",className:ra(W==="backtest"),onClick:()=>p("backtest"),children:[t.jsx(na,{className:"size-4","aria-hidden":"true"})," Backtest Result"]}),t.jsxs("button",{type:"button",role:"tab","aria-selected":W==="score",className:ra(W==="score"),onClick:ya,children:[t.jsx(Ot,{className:"size-4","aria-hidden":"true"})," Score"]})]})}),W==="backtest"&&!m?t.jsx("div",{className:"scanner-col-12",children:t.jsx(sa,{busy:L,title:L?"Running backtest…":"No backtest result yet",hint:L?"This can take a little while.":"Set up your strategy above and click Run Backtest."})}):null,W==="backtest"&&m?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"scanner-col-12",children:[Number((Dt=m.metrics)==null?void 0:Dt.total_charges)>0?t.jsxs("div",{className:"rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-body",children:[t.jsxs("p",{children:["Brokerage, taxes and slippage paid:"," ",t.jsx("b",{className:"tabular-nums text-heading",children:Xt(m.metrics.total_charges)})," ","— already taken out of the results below."]}),t.jsx("p",{className:"mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted",children:Pr.map(([r,l])=>{var v;const u=(v=m.metrics.charges_breakdown)==null?void 0:v[r];return u?t.jsxs("span",{children:[l," ",t.jsx("b",{className:"tabular-nums text-body",children:Xt(u)})]},r):null})})]}):null,t.jsx(nr,{metrics:m.metrics??{},strategyName:a.strategy_name,startDate:a.start_date,endDate:a.end_date,universes:a.indexes.map(r=>{var l;return((l=n.find(u=>u.value===r))==null?void 0:l.label)??r}),maxDrawdownPct:Math.abs(Number((fe==null?void 0:fe.drawdown_pct)??0)),maxDrawdownDate:String((fe==null?void 0:fe.date)??""),onDownload:va})]}),t.jsx("div",{className:"scanner-col-12",children:t.jsx(ur,{realized:wt,mtm:Nt})}),t.jsx(gr,{chartKey:String(Ut(m)),dailyEquity:pe,startingCapital:Number(a.starting_capital||0),benchmarkLabel:Oe,benchmark:{value:Ae,options:J,onChange:ba,loading:ga},className:"scanner-col-12"},Ut(m)),t.jsx("div",{className:"scanner-col-12",children:t.jsx(or,{rows:xa,benchmark:Oe})})]}):null,W==="score"?he.length&&!I?_a:t.jsx("div",{className:"scanner-col-12",children:t.jsx(sa,{busy:I,title:I?"Scoring stocks…":"No score yet",hint:I?"Ranking stocks with your current configuration.":B||"Click Score to rank stocks with your current configuration."})}):null]})]}),t.jsxs(za,{isOpen:Ve,onClose:Et,className:"m-4 w-full max-w-[560px] overflow-hidden p-0",children:[t.jsxs("div",{className:"border-b border-border bg-surface px-5 py-4",children:[t.jsx("h4",{className:"m-0 text-base font-bold text-heading",children:"Invest Strategy"}),t.jsxs("p",{className:"m-0 mt-1 text-xs text-body",children:["Portfolio will be created at prices for ",t.jsx("strong",{className:"text-heading",children:Ye()})]})]}),t.jsxs("div",{className:"bg-card px-5 py-5",children:[t.jsxs("div",{className:"mb-4",children:[t.jsxs("span",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Portfolio",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(xe,{label:"Portfolio"})]}),t.jsx(kr,{portfolios:Se.filter(r=>r.value!==Ue),selected:X,newParentId:bt,newName:Qe,onSelect:Je,onCreateUnder:r=>{X!==Ue&&Be(""),xt(r),Je(Ue)},onNameChange:Be,disabled:de}),ma?t.jsx("p",{className:"mt-1.5 text-xs text-body",children:"Loading portfolios..."}):null]}),t.jsxs("div",{className:"mb-4",children:[t.jsxs("label",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Strategy Name",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(xe,{label:"Strategy Name"})]}),t.jsx("input",{type:"text",className:Z,placeholder:"Enter strategy name",value:Ke,onChange:r=>Fe(r.target.value),onKeyDown:r=>{r.key==="Enter"&&It()},disabled:de,autoFocus:X!=="__new__"})]}),t.jsxs("div",{className:"mb-1",children:[t.jsxs("label",{className:"mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-heading",children:["Broker",t.jsx("span",{className:"text-red-500",children:"*"}),t.jsx(xe,{label:"Broker"})]}),t.jsx(oe,{...ie,options:ze,value:we,onChange:r=>Xe(r),disabled:_t,placeholder:"Select broker"}),_t?t.jsx("p",{className:"mt-1.5 text-xs text-body",children:"Loading broker list..."}):null]}),t.jsxs("div",{className:"mt-5 flex justify-end gap-3",children:[t.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[82px] items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-body transition hover:border-primary hover:text-primary",onClick:Et,disabled:de,children:"Cancel"}),t.jsx("button",{type:"button",className:"inline-flex h-10 min-w-[120px] items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(var(--nx-primary-rgb)/0.9)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70",onClick:It,disabled:de||!(X==="__new__"?Qe.trim():String(((Tt=Se.find(r=>r.value===X))==null?void 0:Tt.label)||"").trim())||!Ke.trim()||!we,children:de?"Investing...":"Invest Now"})]})]})]})]})}export{js as default};
