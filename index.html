<!DOCTYPE html>
<html lang="ne"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hello Burger Cafe</title>
<link href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;600;800&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/nepali-date-converter@3.4.0/dist/nepali-date-converter.umd.js"></script>
<style>
*{box-sizing:border-box}body{margin:0;background:#fff;color:#2b1512;font:16px Mukta,system-ui,sans-serif}
#app{max-width:560px;margin:auto;padding-bottom:90px}
input,select,button{font:inherit;padding:9px;border:1.5px solid #b32d25;border-radius:12px;background:#fff;color:#2b1512;min-width:0}
input,select{width:100%}input[readonly]{background:#eee;border-color:#ccc}button{font-weight:600}
header{background:#b32d25;color:#fff;padding:14px;border-bottom:8px solid #f7c752}header h1{font-size:20px;margin:0}
h2{font-size:21px;margin:16px 14px 6px}.row{display:flex;gap:8px;align-items:center;justify-content:space-between}
.tabs{display:flex;position:sticky;top:0;background:#fff;z-index:2}.tabs button{flex:1;border:0;border-radius:0;font-size:14px}.on{background:#fdf2cc!important;color:#b32d25;box-shadow:inset 0 -3px #b32d25}
.box{background:#f7c752;margin:12px;padding:12px;border-radius:18px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.red{background:#b32d25;color:#fff;padding:12px 14px;border-radius:14px;margin:10px 12px}.red .row{font-weight:600}
.item{padding:10px 14px;border-bottom:1px solid #f0e2bd}.step{display:flex}.step button{width:40px;background:#fdf2cc}.step input{width:62px;text-align:center}
.wide{display:block;width:calc(100% - 24px);margin:8px 12px}.green{background:#168a3a;border-color:#168a3a;color:#fff}
.bar{position:fixed;bottom:0;left:0;right:0;margin:0;border-radius:16px 16px 0 0}
.modal{position:fixed;inset:0;background:#b32d25;display:grid;place-items:center;z-index:9;overflow:auto}.modal form{background:#fff;padding:22px;border-radius:20px;width:min(90%,340px);text-align:center}.modal input,.modal button{width:100%;margin:6px 0;text-align:center}
</style></head><body><div id="app"></div><div id="modal"></div>
<script>
const $=id=>document.getElementById(id);
const CATS=['Dairy & Vegetable','Meat & Chicken','Bakery & Buns','Frozen & Fries','Packaging & Gas','Staff Khaja & Other'];
const SEED=['दूध Milk,ltr,110;पनिर Paneer,kg,850;मोजरेला चिज Mozzarella,kg,1350;बटर Butter,kg,950;बन्दा Cabbage,kg,60;प्याज Onion,kg,80;टमाटर Tomato,kg,90','चिकेन बोनलेस Boneless,kg,550;चिकेन ड्रमस्टिक Drumstick,kg,480;सॉसेज Sausage,pkt,380','बर्गर बन Burger Bun,pcs,25;पिज्जा बेस Pizza Base,pcs,60;ब्रेड Bread,pkt,80','फ्रेन्च फ्राइज Fries,kg,380;नगेट्स Nuggets,pkt,450;म:म: Momo,pkt,300','बर्गर बक्स Box,pcs,12;टिस्यु Tissue,pkt,60;पेपर कप Cup,pcs,4;ग्यास Gas,cyl,1910','स्टाफ खाजा Khaja,plate,100;पानी Water Jar,jar,60;अटो भाडा Fare,trip,100'];
const B={bc:'भगवान चोक Bhagwan Chowk',ks:'कृषिथोक Krishithok'};
let S={pins:{owner:'0000',ks:'1111',bc:'2222'},items:SEED.flatMap((s,c)=>s.split(';').map((x,i)=>{const [n,u,r]=x.split(',');return{id:'s'+c+'_'+i,c,n,u,r:+r}})),days:{},cart:{},orders:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem('hbcafe')))}catch(e){}
const store=()=>{try{localStorage.setItem('hbcafe',JSON.stringify(S))}catch(e){alert('सेभ भएन')}};
let role,br='bc',tab=0,filter='all',date;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rs=n=>'Rs. '+(Math.round(n*100)/100).toLocaleString('en-IN');
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kathmandu'}).format(new Date());
const dn=n=>String(n).replace(/\d/g,d=>'०१२३४५६७८९'[d]);
function bsDate(d){
 const x=new Date(d+'T12:00');
 try{const N=window.NepaliDate.default||window.NepaliDate,n=new N(x);
 return dn(n.getDate())+' '+['बैशाख','जेठ','असार','साउन','भदौ','असोज','कात्तिक','मंसिर','पुस','माघ','फागुन','चैत'][n.getMonth()]+' '+dn(n.getYear())+', '+['आइतबार','सोमबार','मंगलबार','बुधबार','बिहीबार','शुक्रबार','शनिबार'][x.getDay()]}catch(e){return ''}
}
const eng=d=>new Date(d+'T12:00').toDateString();
const day=(d=date,b=br)=>S.days[b+'|'+d]||{q:{},r:{},low:{}};
const edit=()=>S.days[br+'|'+date]||=day();
const rate=i=>day().r[i.id]??i.r;
const sales=x=>(+x.cash||0)+(+x.qr||0)+(+x.online||0);
const spent=x=>S.items.reduce((s,i)=>s+(x.q[i.id]||0)*(x.r[i.id]??i.r),0);
function opening(d){
 const x=day(d);if(x.open!=null)return x.open;
 const p=Object.keys(S.days).filter(k=>k.startsWith(br+'|')&&k<br+'|'+d).sort().pop();
 if(!p)return 0;const pd=p.split('|')[1];return opening(pd)+(+S.days[p].cash||0)-spent(S.days[p]);
}
const net=()=>opening(date)+(+day().cash||0)-spent(day());
const cart=()=>S.cart[br]||={};
const picked=()=>S.items.filter(i=>cart()[i.id]).map(i=>({n:i.n,u:i.u,r:i.r,q:cart()[i.id]}));
const total=a=>a.reduce((s,i)=>s+i.q*i.r,0);

function login(){
 $('app').innerHTML='';
 $('modal').innerHTML=`<div class="modal"><form id="lf"><h2>🍔 Hello Burger Login</h2><label>आफ्नो PIN हाल्नुहोस्:</label><input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><button class="green">खोल्नुहोस् (Enter)</button></form></div>`;
 $('lf').onsubmit=e=>{e.preventDefault();const r=Object.keys(S.pins).find(k=>S.pins[k]==$('pin').value);if(!r){$('pin').value='';return alert('PIN मिलेन')}role=r;br=r=='owner'?br:r;date=today();tab=0;$('modal').innerHTML='';render()};
}
function settings(){
 $('modal').innerHTML=`<div class="modal"><form id="sf"><h2>⚙️ PIN बदल्ने</h2>${[['owner','Owner'],['ks','Krishithok'],['bc','Bhagwan Chowk']].map(([k,l])=>`<label>${l}<input name="${k}" inputmode="numeric" maxlength="4" value="${S.pins[k]}"></label>`).join('')}<button class="green">सेभ</button><button type="button" id="cl">बन्द</button></form></div>`;
 $('cl').onclick=()=>$('modal').innerHTML='';
 $('sf').onsubmit=e=>{e.preventDefault();const p=Object.fromEntries(new FormData(e.target)),v=Object.values(p);if(!v.every(x=>/^\d{4}$/.test(x))||new Set(v).size<3)return alert('तीनवटै फरक ४ अंकको PIN हाल्नुस्');S.pins=p;store();$('modal').innerHTML=''};
}
const step=(t,id,q)=>`<div class="step"><button data-a="${t}" data-id="${id}" data-d="-1">−</button><input type="number" inputmode="decimal" data-in="${t}" data-id="${id}" id="${t}_${id}" value="${q||''}" placeholder="0"><button data-a="${t}" data-id="${id}" data-d="1">+</button></div>`;
const card=(i,t,r,q)=>`<div class="item"><div class="row"><b>${esc(i.n)}</b><span>${t=='q'?`<button data-a="low" data-id="${i.id}" class="${day().low[i.id]?'on':''}">सकिन लाग्यो (!)</button>`:''}${role=='owner'&&t=='q'?` <button data-a="del" data-id="${i.id}">🗑</button>`:''}</span></div>
<div class="row"><label>मूल्य/${esc(i.u)}<input style="width:88px" type="number" inputmode="decimal" data-in="rate" data-from="${t}" data-id="${i.id}" value="${r}" ${role=='owner'?'':'readonly'}></label>${step(t,i.id,q)}<b id="${t}t_${i.id}">${rs((q||0)*r)}</b></div></div>`;

function closing(){
 const x=day(),f=(k,l,v)=>`<label>${l}<input type="number" inputmode="decimal" data-in="${k}" value="${v??''}" placeholder="0"></label>`;
 return `<div class="box"><h2 style="margin:0">दैनिक बिक्री Daily Sales</h2><div class="grid">${f('open','सुरुको नगद',opening(date))}${f('cash','नगद बिक्री',x.cash)}${f('qr','Fonepay / QR',x.qr)}${f('online','Online Food App',x.online)}</div><div class="row"><b>जम्मा बिक्री</b><b id="ts">${rs(sales(x))}</b></div></div>
 <h2>दैनिक खर्च / Stock Used</h2>${CATS.map((c,n)=>`<h2 style="color:#b32d25">${c}</h2>${S.items.filter(i=>i.c==n).map(i=>card(i,'q',rate(i),x.q[i.id])).join('')}${role=='owner'?`<button class="wide" data-a="add" data-id="${n}">➕ सामान थप्ने</button>`:''}`).join('')}
 <div class="red"><div class="row">कुल बिक्री<span id="ts2">${rs(sales(x))}</span></div><div class="row">कुल खर्च<span id="te">${rs(spent(x))}</span></div><div class="row">Net Closing Cash<span id="tn">${rs(net())}</span></div></div>
 <button class="wide green" data-a="copy">📋 Copy Summary for WhatsApp</button>`;
}
const orderTab=()=>`<h2>सामान अर्डर Smart Order</h2>${S.items.filter(i=>i.c<5).map(i=>card(i,'o',i.r,cart()[i.id])).join('')}
<button class="wide green" data-a="send">📤 Send Order to Kitchen (WhatsApp)</button>
<div class="red bar row"><span id="oc">${picked().length} सामान</span><b id="og">${rs(total(picked()))}</b></div>`;
function kitchen(){
 const list=S.orders.filter(o=>filter=='all'||o.br==filter),sum={};
 list.filter(o=>o.st<2).forEach(o=>o.items.forEach(i=>{const s=sum[i.n]||={q:0,c:0,u:i.u};s.q+=i.q;s.c+=i.q*i.r}));
 return `<div class="row box">${[['all','सबै'],['bc','Bhagwan Chowk'],['ks','Krishithok']].map(([k,l])=>`<button data-a="filter" data-id="${k}" class="${filter==k?'on':''}">${l}</button>`).join('')}</div>
 <h2>जम्मा चाहिने सामान</h2>${Object.entries(sum).map(([n,s])=>`<div class="item row"><span>${esc(n)}</span><span>${s.q} ${esc(s.u)}</span><b>${rs(s.c)}</b></div>`).join('')}
 <div class="red row"><span>कुल लागत</span><b>${rs(Object.values(sum).reduce((a,s)=>a+s.c,0))}</b></div><h2>आएका अर्डर</h2>
 ${list.map(o=>`<div class="item"><b>${B[o.br]}</b><br><small>${bsDate(o.d)}</small><br>${o.items.map(i=>`${esc(i.n)} × ${i.q} ${esc(i.u)} = ${rs(i.q*i.r)}`).join('<br>')}<div class="row"><b>${['⏳ Pending','📦 Ready','🚚 Dispatched'][o.st]} | ${rs(total(o.items))}</b>${o.st<2?`<button data-a="next" data-id="${o.id}">${['Ready','Dispatched'][o.st]} ➜</button>`:''}</div></div>`).join('')}`;
}
function render(){
 $('app').innerHTML=`<header><div class="row"><h1>🍔 HELLO BURGER CAFE</h1>${role=='owner'?'<button data-a="set">⚙️ Settings / PIN</button>':''}</div><small>Birtamod, Jhapa</small>
 <div style="color:#f7c752;font-size:21px;font-weight:800">${bsDate(date)}</div><div class="row"><button data-a="date" data-d="-1">◀</button><span>${eng(date)}</span><button data-a="date" data-d="1">▶</button></div>
 <div class="row"><select id="br" ${role=='owner'?'':'disabled'}>${Object.entries(B).map(([k,v])=>`<option value="${k}" ${k==br?'selected':''}>${v}</option>`).join('')}</select><button data-a="out">${role=='owner'?'Owner':'Staff'} ⏻</button></div></header>
 <div class="tabs">${['१. Closing हिसाब','२. Smart Order','३. Central Kitchen'].map((l,n)=>`<button data-a="tab" data-id="${n}" class="${tab==n?'on':''}">${l}</button>`).join('')}</div>${[closing,orderTab,kitchen][tab]()}`;
 $('br').onchange=e=>{br=e.target.value;render()};
}
function live(){
 const x=day(),set=(id,v)=>{if($(id))$(id).textContent=v};
 S.items.forEach(i=>{set('qt_'+i.id,rs((x.q[i.id]||0)*rate(i)));set('ot_'+i.id,rs((cart()[i.id]||0)*i.r))});
 set('ts',rs(sales(x)));set('ts2',rs(sales(x)));set('te',rs(spent(x)));set('tn',rs(net()));set('oc',picked().length+' सामान');set('og',rs(total(picked())));
}
function setQty(t,id,q){
 if(t=='o')cart()[id]=q;else{const x=edit();x.q[id]=q;x.r[id]??=S.items.find(i=>i.id==id).r}
}
const send=text=>{navigator.clipboard?.writeText(text).catch(()=>{});window.open('https://wa.me/?text='+encodeURIComponent(text))};
document.addEventListener('input',e=>{
 const {in:k,id,from}=e.target.dataset;if(!k)return;const v=Math.max(0,+e.target.value||0);
 if(k=='rate'){if(role!='owner')return;S.items.find(i=>i.id==id).r=v;if(from=='q')edit().r[id]=v;else if(S.days[br+'|'+date])delete edit().r[id]}
 else if(k=='q'||k=='o')setQty(k,id,v);
 else if(k=='open'&&e.target.value==='')delete edit().open;
 else edit()[k]=v;
 store();live();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const {a,id,d}=b.dataset;
 if(a=='out'){role=null;return login()}
 if(a=='set')return settings();
 if(a=='tab')tab=+id;
 if(a=='filter')filter=id;
 if(a=='date')date=new Date(Date.parse(date)+d*864e5).toISOString().slice(0,10);
 if(a=='q'||a=='o'){const i=S.items.find(i=>i.id==id),now=(a=='o'?cart():day().q)[id]||0;setQty(a,id,Math.max(0,now+d*(['kg','ltr'].includes(i.u)?.5:1)))}
 if(a=='low'){const x=edit();x.low[id]=!x.low[id]}
 if(a=='del'&&role=='owner'&&confirm('सामान हटाउने? पुराना दिनको खर्च पनि बदलिन्छ।'))S.items=S.items.filter(i=>i.id!=id);
 if(a=='add'&&role=='owner'){const n=prompt('सामानको नाम');if(n)S.items.push({id:'i'+Date.now(),c:+id,n,u:prompt('एकाइ (kg/ltr/pcs)','kg')||'pcs',r:+prompt('मूल्य Rs.','0')||0})}
 if(a=='next')S.orders.find(o=>o.id==id).st++;
 if(a=='copy'){
  const x=day(),used=S.items.filter(i=>x.q[i.id]).map(i=>`• ${i.n}: ${x.q[i.id]} ${i.u} × ${x.r[i.id]??i.r} = ${rs(x.q[i.id]*(x.r[i.id]??i.r))}`),low=S.items.filter(i=>x.low[i.id]).map(i=>i.n);
  send(`🍔 HELLO BURGER CAFE\n${B[br]}\n${bsDate(date)} (${eng(date)})\n\nसुरुको नगद Opening: ${rs(opening(date))}\nCash: ${rs(+x.cash||0)}\nQR: ${rs(+x.qr||0)}\nOnline: ${rs(+x.online||0)}\nजम्मा बिक्री Total: ${rs(sales(x))}\n\nखर्च Expenses:\n${used.join('\n')}\nजम्मा खर्च: ${rs(spent(x))}\n\n⚠️ सकिन लाग्यो: ${low.join(', ')||'छैन'}\nNet Closing Cash: ${rs(net())}`);
 }
 if(a=='send'){
  const items=picked();if(!items.length)return alert('परिमाण हाल्नुस्');
  S.orders.unshift({id:String(Date.now()),br,d:today(),st:0,items});S.cart[br]={};
  send(`📦 Hello Burger Order\n${B[br]}\n${bsDate(today())}\n\n${items.map(i=>`• ${i.n}: ${i.q} ${i.u} × ${i.r} = ${rs(i.q*i.r)}`).join('\n')}\n\nजम्मा: ${rs(total(items))}`);
  tab=2;
 }
 store();render();
});
login();
</script></body></html>
