<!DOCTYPE html>
<html lang="ne">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hello Burger Daily Cash Book</title>
<script src="https://cdn.jsdelivr.net/npm/nepali-date-converter@3.4.0/dist/nepali-date-converter.umd.js"></script>
<style>
*{box-sizing:border-box}
body{margin:0;background:#2f4a3c;font:16px system-ui,sans-serif;color:#1c2540}
main{max-width:560px;margin:auto;background:#fdfbf2;min-height:100vh;padding:12px 12px 60px 40px;
 background-image:linear-gradient(90deg,transparent 26px,#d9534f 26px 27px,transparent 27px 30px,#d9534f 30px 31px,transparent 31px)}
h1{font-size:19px;margin:4px 0}h3{margin:18px 0 6px;border-bottom:2px solid #1c2540}
input,select,button,textarea{font:inherit;padding:9px;border:1px solid #9aa9c4;border-radius:6px;background:#fff;color:inherit;width:100%;margin:3px 0}
button{background:#1c2540;color:#fff;width:auto}
.row{display:flex;gap:6px;align-items:center}
.line{display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid #b9d0ea;padding:7px 0}
.line button,.chip{padding:3px 9px;font-size:13px}
.chip{background:#fff;color:#1c2540;margin:2px}
.x{text-decoration:line-through #c62828 2px;opacity:.6}
.big{font-weight:700;font-size:18px}
</style>
</head>
<body><main id="app">Khulirako cha…</main>
<script type="module">
const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const {initializeApp}=await import(V+'app.js');
const A=await import(V+'auth.js'), F=await import(V+'firestore.js');
const app=initializeApp({apiKey:"AIzaSyBqgDLhzX_kC9xj6Ik3yXNH72u8D04yijA",authDomain:"hello-burger-system.firebaseapp.com",projectId:"hello-burger-system",appId:"1:328980664146:web:1a2a98a30d835ca70af48b"},'khata');
const auth=A.getAuth(app);
const db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})});

const NAMES={ks:'कृषि थोक',bc:'भगवान चोक',ck:'Central Kitchen',owner:'Owner'};
const SALES=['Cash','Fonepay/QR','JaldiMai','Nep','Other Online','Customer Due'];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rs=n=>'रु. '+Math.round(n*100)/100;
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kathmandu'}).format(new Date());
let role,br,date=today(),data={},orders=[],unsub=[];
let cfg={items:'चिकेन\nबन्दा\nप्याज\nटमाटर\nदूध\nपनिर\nबटर\nकिराना\nCoke/Fanta\nपानी\nअटो/भाडा\nखाजा\nStaff Advance\nPackaging\nGas\nसहयोग',sups:'दियालो फ्रेस हाउस\nनयाँ मिलन',kitchen:'Burger Bun\nPizza Dough\nBurger Sauce\nPizza Sauce\nCheese Sauce\nMayonnaise\nMarinated Chicken'};
const list=k=>cfg[k].split('\n').map(s=>s.trim()).filter(Boolean);
const opts=a=>a.map(x=>`<option>${esc(x)}</option>`).join('');
const fail=e=>alert('भएन: '+e.message);

A.onAuthStateChanged(auth,u=>{
 unsub.forEach(f=>f());unsub=[];data={};orders=[];
 if(!u)return login();
 role=u.email.split('@')[0];br=role=='owner'?'ks':role;
 $('app').innerHTML=`<div class="row" style="justify-content:space-between"><h1>HELLO BURGER<br>DAILY CASH BOOK</h1><button id="out">Logout</button></div>
 <select id="br"></select><div class="row"><button id="prev">◀</button><input type="date" id="date"><button id="next">▶</button></div>
 <div id="bs"></div><div id="sum"></div><div id="form"></div><div id="book"></div><div id="sup"></div><div id="ord"></div><div id="own"></div>`;
 $('br').innerHTML=(role=='owner'?['ks','bc','ck']:[role]).map(k=>`<option value="${k}">${NAMES[k]}</option>`).join('');
 $('out').onclick=()=>A.signOut(auth);
 $('br').onchange=e=>{br=e.target.value;form();draw()};
 const go=d=>{if(d){date=d;draw()}};
 const shift=n=>go(new Date(Date.parse(date)+n*864e5).toISOString().slice(0,10));
 $('prev').onclick=()=>shift(-1);$('next').onclick=()=>shift(1);$('date').onchange=e=>go(e.target.value);
 (role=='owner'?['ks','bc','ck']:[role]).forEach(b=>unsub.push(F.onSnapshot(F.collection(db,'bm_khata',b,'days'),s=>{
  data[b]={};s.forEach(d=>data[b][d.id]=d.data());draw()},fail)));
 unsub.push(F.onSnapshot(F.query(F.collection(db,'bm_khata','shared','orders'),F.orderBy('ts','desc'),F.limit(40)),s=>{
  orders=s.docs.map(d=>({id:d.id,...d.data()}));board()},fail));
 unsub.push(F.onSnapshot(F.doc(db,'bm_khata','config'),s=>{Object.assign(cfg,s.data()||{});form();board();settings()},fail));
 form();draw();settings();
});

function login(){
 $('app').innerHTML=`<h1>HELLO BURGER Cash Book</h1><select id="who">${Object.entries(NAMES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
 <input id="pin" type="password" inputmode="numeric" maxlength="4" placeholder="४ अंक PIN"><button id="go">Login</button>`;
 $('go').onclick=()=>A.signInWithEmailAndPassword(auth,$('who').value+'@hb.local','hb-'+$('pin').value).catch(()=>alert('PIN मिलेन वा इन्टरनेट छैन'));
}

const rows=(b,d)=>Object.entries(data[b]?.[d]?.e||{}).sort((x,y)=>x[1].ts-y[1].ts);
const flow=e=>e.x?0:(e.t=='sale'&&e.n=='Cash')||e.t=='add'?e.a:(e.t=='exp'||e.t=='pay')&&e.m=='cash'||e.t=='hand'?-e.a:0;
const net=(b,d)=>rows(b,d).reduce((s,[,e])=>s+flow(e),0);
function opening(b,d){
 let bal=0;
 Object.keys(data[b]||{}).filter(k=>k<d).sort().forEach(k=>bal=data[b][k].counted??bal+net(b,k));
 return bal;
}
const save=(obj,b=br,d=date)=>F.setDoc(F.doc(db,'bm_khata',b,'days',d),{d,...obj},{merge:true}).catch(fail);
const add=e=>save({e:{[Date.now().toString(36)+Math.random().toString(36).slice(2,6)]:{...e,by:role,ts:Date.now()}}});

function form(){
 if(!$('form'))return;
 $('form').innerHTML=`<h3>नयाँ Entry</h3>
 <select id="t"><option value="exp">खर्च / खरिद</option><option value="sale">बिक्री</option><option value="add">गल्लामा थपेको / उधारो उठेको</option><option value="hand">Owner लाई दिएको / Bank जम्मा</option><option value="waste">खेर गएको</option></select>
 <div id="chips">${list('items').map(i=>`<button class="chip">${esc(i)}</button>`).join('')}</div>
 <select id="ch">${opts(SALES)}</select><input id="n" placeholder="विवरण / नाम">
 <input id="a" type="number" inputmode="decimal" placeholder="रकम (खेर गएकोमा परिमाण)">
 <select id="m"><option value="cash">🟢 नगद (गल्लाबाट)</option><option value="qr">🔵 QR / बैंक</option><option value="credit">🟠 उधारो</option></select>
 <select id="s">${opts(list('sups'))}</select><button id="ok">सेभ गर्ने</button>`;
 const show=()=>{const t=$('t').value;$('chips').hidden=t!='exp';$('ch').hidden=t!='sale';$('m').hidden=t!='exp';$('s').hidden=!(t=='exp'&&$('m').value=='credit')};
 $('t').onchange=$('m').onchange=show;show();
 $('chips').onclick=e=>{if(e.target.matches('.chip')){$('n').value=e.target.textContent;$('a').focus()}};
 $('ok').onclick=()=>{
  const t=$('t').value,a=+$('a').value;let n=$('n').value.trim();
  if(!(a>0))return alert('रकम लेख्नुस्');
  if(t=='sale'){if($('ch').value=='Customer Due'&&!n)return alert('ग्राहकको नाम लेख्नुस्');var note=n;n=$('ch').value}
  if((t=='exp'||t=='waste')&&!n)return alert('सामानको नाम लेख्नुस्');
  add({t,n:n||'',a,note:note||'',m:t=='exp'?$('m').value:'',s:t=='exp'&&$('m').value=='credit'?$('s').value:''});
  $('n').value=$('a').value='';
 };
}

const LABEL={sale:'बिक्री',exp:'खर्च',add:'थपेको',hand:'Owner/Bank',pay:'Supplier भुक्तानी',waste:'खेर'};
const MODE={cash:'नगद',qr:'QR',credit:'उधारो',owner:'Owner ले'};
function totals(b,from,to){
 const r={sale:0,exp:0,due:0};
 Object.keys(data[b]||{}).filter(d=>d>=from&&d<=to).forEach(d=>rows(b,d).forEach(([,e])=>{
  if(e.x)return;
  if(e.t=='sale'){r.sale+=e.a;if(e.n=='Customer Due')r.due+=e.a}
  if(e.t=='exp')r.exp+=e.a;
 }));return r;
}

function draw(){
 if(!$('book'))return;
 $('date').value=date;
 $('bs').textContent=window.NepaliDate?'वि.सं. '+new NepaliDate(new Date(date+'T12:00')).format('YYYY-MM-DD'):'';
 const open=opening(br,date),exp=open+net(br,date),c=data[br]?.[date]?.counted,t=totals(br,date,date),diff=Math.round((c-exp)*100)/100;
 $('sum').innerHTML=`<div class="line"><span>Opening</span><b>${rs(open)}</b></div><div class="line"><span>बिक्री</span><b>${rs(t.sale)}</b></div>
 <div class="line"><span>खर्च</span><b>${rs(t.exp)}</b></div><div class="line big"><span>गल्लामा हुनुपर्ने</span><span>${rs(exp)}</span></div>
 <div class="row"><input id="cnt" type="number" placeholder="गनेको पैसा" value="${c??''}"><button id="close">मिलाउने</button></div>
 <div class="big">${c==null?'':!diff?'✅ ठ्याक्कै मिल्यो':diff<0?'❌ '+rs(-diff)+' कम':'⚠️ '+rs(diff)+' बढी'}</div><button id="wa">📲 WhatsApp रिपोर्ट</button>`;
 $('close').onclick=()=>{if($('cnt').value!=='')save({counted:+$('cnt').value})};
 $('wa').onclick=()=>open_wa(`Hello Burger ${NAMES[br]} ${date}\nबिक्री: ${rs(t.sale)}\nखर्च: ${rs(t.exp)}\nग्राहक उधारो: ${rs(t.due)}\nहुनुपर्ने Cash: ${rs(exp)}\nगनेको: ${c==null?'-':rs(c)}`);
 $('book').innerHTML='<h3>आजको पाना</h3>'+rows(br,date).map(([id,e])=>`<div class="line"><span class="${e.x?'x':''}">${LABEL[e.t]}: ${esc(e.n||e.s)} ${esc(e.note)} <small>${MODE[e.m]||''} ${esc(e.s)}</small></span>
 <span class="row"><b class="${e.x?'x':''}">${e.t=='waste'?e.a:rs(e.a)}</b>${e.x?`<small>${NAMES[e.x]}</small>`:`<button data-x="${id}">काट्ने</button>`}</span></div>`).join('');
 $('book').onclick=ev=>{const id=ev.target.dataset.x;if(id&&confirm('यो लाइन काट्ने?'))save({e:{[id]:{x:role}}})};
 suppliers();
}
const open_wa=text=>window.open('https://wa.me/?text='+encodeURIComponent(text));

function suppliers(){
 const due={};
 Object.keys(data[br]||{}).forEach(d=>rows(br,d).forEach(([,e])=>{
  if(!e.x&&e.s)due[e.s]=(due[e.s]||0)+(e.t=='pay'?-e.a:e.a);
 }));
 $('sup').innerHTML='<h3>Supplier बाँकी</h3>'+Object.entries(due).map(([s,v])=>`<div class="line"><span>${esc(s)}</span><span><b>${rs(v)}</b> ${v>0?`<button data-s="${esc(s)}">Pay</button>`:''}</span></div>`).join('')+'<div id="pay"></div>';
 $('sup').onclick=ev=>{
  const s=ev.target.dataset.s;if(!s)return;
  $('pay').innerHTML=`<b>${esc(s)}</b><input id="pa" type="number" value="${due[s]}">
  <select id="pm"><option value="owner">👑 Owner ले तिरेको (गल्ला घट्दैन)</option><option value="cash">🏪 गल्लाको नगदबाट</option><option value="qr">🔵 पसलको QR बाट</option></select><button id="po">${date} मा सेभ</button>`;
  $('po').onclick=()=>{const a=+$('pa').value;if(a>0&&a<=due[s])add({t:'pay',n:'',s,a,m:$('pm').value,note:''});else alert('रकम मिलेन')};
 };
}

function board(){
 if(!$('ord'))return;
 const o=$('ord');
 if(!$('oi'))o.innerHTML=`<h3>Kitchen Order Board</h3><select id="oi"></select><div class="row"><input id="oq" type="number" placeholder="कति"><button id="ob">माग्ने</button></div><div id="ol"></div>`;
 $('oi').innerHTML=opts(list('kitchen'));
 $('ob').onclick=()=>{const q=+$('oq').value;if(q>0){F.addDoc(F.collection(db,'bm_khata','shared','orders'),{br,item:$('oi').value,req:q,d:today(),ts:Date.now()}).catch(fail);$('oq').value=''}};
 $('ol').innerHTML=orders.map(x=>`<div class="line"><span>${NAMES[x.br]}: ${esc(x.item)}<br><small>${x.d} | माग ${x.req} | पठायो ${x.sent??'-'} | बुझ्यो ${x.got??'-'}</small></span><span>
 ${x.sent==null&&(role=='ck'||role=='owner')?`<button data-id="${x.id}" data-k="sent">पठाउने</button>`:''}
 ${x.sent!=null&&x.got==null&&(role==x.br||role=='owner')?`<button data-id="${x.id}" data-k="got">बुझ्ने</button>`:''}</span></div>`).join('');
 $('ol').onclick=e=>{const {id,k}=e.target.dataset;if(!id)return;const q=prompt('कति वटा?');if(q&&+q>=0)F.updateDoc(F.doc(db,'bm_khata','shared','orders',id),{[k]:+q}).catch(fail)};
}

function settings(){
 if(role!='owner')return;
 $('own').innerHTML=`<h3>👑 Owner: Report</h3><div class="row"><input type="date" id="f" value="${today().slice(0,8)}01"><input type="date" id="to" value="${today()}"></div><button id="rep">रिपोर्ट</button><div id="out2"></div>
 <h3>Setting (एक लाइनमा एउटा)</h3>${[['items','खरिदका बटन'],['sups','Supplier'],['kitchen','Kitchen सामान']].map(([k,l])=>`${l}<textarea id="c_${k}" rows="5">${esc(cfg[k])}</textarea>`).join('')}<button id="sv">Setting सेभ</button>`;
 $('rep').onclick=()=>$('out2').innerHTML=['ks','bc','ck'].map(b=>{const r=totals(b,$('f').value,$('to').value);return `<div class="line"><span>${NAMES[b]}</span><span>बिक्री ${rs(r.sale)}<br>खर्च ${rs(r.exp)}<br><b>फरक ${rs(r.sale-r.exp)}</b></span></div>`}).join('');
 $('sv').onclick=()=>F.setDoc(F.doc(db,'bm_khata','config'),{items:$('c_items').value,sups:$('c_sups').value,kitchen:$('c_kitchen').value}).then(()=>alert('सेभ भयो'),fail);
}
</script>
</body>
</html>
