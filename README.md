<!DOCTYPE html>
<html lang="ne"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hello Burger</title>
<link href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;600;800&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/nepali-date-converter@3.4.0/dist/nepali-date-converter.umd.js"></script>
<style>
*{box-sizing:border-box}body{margin:0;background:#fff;color:#2b1512;font:16px Mukta,system-ui,sans-serif}
#app{max-width:560px;margin:auto;padding-bottom:40px}
input,select,button{font:inherit;border:1.5px solid #b32d25;border-radius:12px;padding:9px;background:#fff;color:#2b1512;min-width:0}
input,select{width:100%}button{font-weight:600}
header{background:#b32d25;color:#fff;padding:14px;border-bottom:14px solid;border-image:repeating-linear-gradient(90deg,#b32d25 0 12px,#f7c752 12px 24px) 14}
h2{margin:18px 14px 8px;font-weight:800}
.row{display:flex;gap:8px;align-items:center;justify-content:space-between}
.seg{display:flex;gap:4px;margin:8px 0}.seg button{flex:1;border-color:#eadbb8}.seg .on{background:#fdf2cc;color:#b32d25;border-color:#b32d25}
.yellow{background:#f7c752;margin:12px;padding:12px;border-radius:18px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;font-weight:600}
.red{background:#b32d25;color:#fff;padding:12px 14px;border-radius:14px;margin:10px 12px;display:flex;justify-content:space-between;font-weight:800;font-size:20px}
.item{padding:10px 14px;border-bottom:1px solid #f0e2bd;background:linear-gradient(90deg,#fff7dd,#fff)}
.step{display:flex}.step button{background:#fdf2cc;width:42px}.step input{width:64px;text-align:center}
.low{border:1.5px dashed #c9a94f;font-size:13px}.low.on{background:#f7c752}
table{width:calc(100% - 24px);margin:0 12px;border-collapse:collapse}th{background:#f7c752}td,th{padding:8px;text-align:left;border-bottom:1px solid #f0e2bd}
.wide{display:block;width:calc(100% - 24px);margin:8px 12px;background:#b32d25;color:#fff}
</style></head><body><div id="app">Khulirako cha…</div>
<script type="module">
const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const {initializeApp}=await import(V+'app.js');
const A=await import(V+'auth.js'),F=await import(V+'firestore.js');
const app=initializeApp({apiKey:"AIzaSyBqgDLhzX_kC9xj6Ik3yXNH72u8D04yijA",authDomain:"hello-burger-system.firebaseapp.com",projectId:"hello-burger-system",appId:"1:328980664146:web:1a2a98a30d835ca70af48b"},'khata');
const auth=A.getAuth(app),db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})});
const NAMES={bc:'भगवान चोक',ks:'कृषिठोक',ck:'Central Kitchen'},CATS=['Dairy & Vegetable','Meat & Chicken','Bakery & Buns','Grocery & Packing','Other'];
const I=(n,u,r,c,s='')=>({id:n,n,u,r,c,s});
let list=[I('दूध','ltr',55,0),I('पनिर','kg',850,0),I('मोजरेला चिज','kg',1350,0),I('बन्दा','kg',0,0),I('प्याज','kg',0,0),I('टमाटर','kg',0,0),I('चिकेन','kg',0,1,'दियालो फ्रेस हाउस'),I('Burger Bun','pcs',0,2),I('Pizza Dough','pcs',0,2),I('किराना','pcs',0,3,'नयाँ मिलन'),I('Gas','pcs',0,4),I('Staff Advance','pcs',0,4),I('अटो/खाजा','pcs',0,4)];
let role,br,data={},orders=[],tab=0,cat=0,filter='all',oq={},subs=[],timer;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rs=n=>'Rs. '+(Math.round(n*100)/100).toLocaleString('en-IN');
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kathmandu'}).format(new Date());
let date=today();
const fail=e=>alert('भएन: '+e.message),vals=o=>Object.values(o||{}),sum=a=>a.reduce((s,x)=>s+x,0);
const day=(d=date,b=br)=>data[b]?.[d]||{};
const sales=d=>sum(vals(d.sales));
const spent=d=>sum(vals(d.x).map(x=>x.q*x.r));
const net=d=>(d.sales?.c||0)+(d.add||0)-(d.hand||0)-sum(vals(d.x).filter(x=>x.m=='cash').map(x=>x.q*x.r))-sum(vals(d.pays).filter(p=>p.m=='cash').map(p=>p.a));
const before=d=>Object.keys(data[br]||{}).filter(k=>k<d).sort().reduce((v,k)=>{const x=data[br][k];return x.counted??(x.open??v)+net(x)},0);
const save=o=>F.setDoc(F.doc(db,'bm_khata',br,'days',date),o,{merge:true}).catch(fail);
const saveList=()=>F.setDoc(F.doc(db,'bm_khata','config'),{list},{merge:true}).catch(fail);
const draw=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(document.activeElement?.tagName!='INPUT')render()},120)};
document.addEventListener('focusout',draw);

A.onAuthStateChanged(auth,u=>{
 subs.forEach(f=>f());subs=[];data={};orders=[];
 if(!u)return login();
 role=u.email.split('@')[0];br=role=='owner'?'bc':role;tab=role=='ck'?2:0;
 (role=='owner'?['bc','ks','ck']:[role]).forEach(b=>subs.push(F.onSnapshot(F.collection(db,'bm_khata',b,'days'),s=>{data[b]={};s.forEach(d=>data[b][d.id]=d.data());draw()},fail)));
 subs.push(F.onSnapshot(F.doc(db,'bm_khata','config'),s=>{list=s.data()?.list||list;draw()},fail));
 subs.push(F.onSnapshot(F.query(F.collection(db,'bm_khata','shared','orders'),F.orderBy('ts','desc'),F.limit(40)),s=>{orders=s.docs.map(d=>({id:d.id,...d.data()}));draw()},fail));
 render();
});
function login(){
 $('app').innerHTML=`<header><h2>🍔 Hello Burger</h2></header><div class="yellow"><select id="who"><option value="owner">Owner</option>${Object.entries(NAMES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><p><input id="pin" type="password" placeholder="PIN / Password"></p><button class="wide" data-a="login">Login</button></div>`;
}
const seg=(a,items,cur)=>`<div class="seg">${items.map(([v,l])=>`<button data-a="${a}" data-v="${v}" class="${v==cur?'on':''}">${l}</button>`).join('')}</div>`;
const step=(a,id,q)=>`<div class="step"><button data-a="${a}" data-v="${esc(id)}" data-d="-1">−</button><input type="number" inputmode="decimal" data-c="${a}" data-v="${esc(id)}" value="${q||''}" placeholder="0"><button data-a="${a}" data-v="${esc(id)}" data-d="1">+</button></div>`;

function render(){
 if(!role)return;
 let bs='';try{const N=window.NepaliDate?.default||window.NepaliDate;bs=new N(new Date(date+'T12:00')).format('DD MMMM YYYY, dddd','np')}catch(e){}
 $('app').innerHTML=`<header><div class="row"><b>🍔 Hello Burger</b><button data-a="out">${role=='owner'?'Owner Mode ⏻':'Logout'}</button></div>
 <h2 style="margin:6px 0;color:#f7c752">${bs}</h2><div class="row"><button data-a="date" data-v="-1">◀</button><input type="date" data-c="date" value="${date}"><button data-a="date" data-v="1">▶</button></div>
 ${role=='owner'?seg('br',Object.entries(NAMES),br):`<h2>${NAMES[br]}</h2>`}</header>
 ${seg('tab',[[0,'१. Closing हिसाब'],[1,'२. Smart Order'],[2,'३. Central Kitchen']],tab)}${[closing,order,kitchen][tab]()}`;
}

function closing(){
 const d=day(),open=d.open??before(date),exp=open+net(d),diff=Math.round((d.counted-exp)*100)/100;
 const box=(label,c,v)=>`<label>${label}<input type="number" inputmode="decimal" data-c="${c}" value="${v??''}" placeholder="0"></label>`;
 const due={};vals(data[br]).forEach(x=>{vals(x.x).forEach(i=>{if(i.m=='credit'&&i.q)due[i.s||'अन्य']=(due[i.s||'अन्य']||0)+i.q*i.r});vals(x.pays).forEach(p=>due[p.s]=(due[p.s]||0)-p.a)});
 return `<div class="yellow"><h2 style="margin:0 0 8px">दैनिक बिक्री</h2><div class="grid">${box('सुरुको नगद','open',open)}${box('नगद बिक्री','s_c',d.sales?.c)}${box('Fonepay / QR','s_q',d.sales?.q)}${box('Online Food App','s_o',d.sales?.o)}${box('ग्राहक उधारो','s_due',d.sales?.due)}</div></div>
 <div class="red"><span>जम्मा बिक्री</span><span>${rs(sales(d))}</span></div>
 <h2>दैनिक खर्च / सामान</h2>${seg('cat',CATS.map((c,i)=>[i,c.split(' ')[0]]),cat)}<h2 class="row"><span>${CATS[cat]}</span><span>${rs(spent(d))}</span></h2>
 ${list.filter(i=>i.c==cat).map(i=>{const x=d.x?.[i.id]||{},r=x.r??i.r,id=esc(i.id);return `<div class="item"><div class="row"><b>${esc(i.n)}</b><span><button class="low ${d.low?.[i.id]?'on':''}" data-a="low" data-v="${id}">सकिन लाग्यो (!)</button> ${role=='owner'?`<button data-a="del" data-v="${id}">🗑</button>`:''}</span></div>
 <div class="row"><label>मूल्य/${i.u}<input style="width:90px" type="number" data-c="rate" data-v="${id}" value="${r||''}" ${i.r&&role!='owner'?'readonly':''}></label>${step('qty',i.id,x.q)}<b>${rs((x.q||0)*r)}</b></div>
 <select data-c="mode" data-v="${id}">${[['cash','🟢 नगद'],['qr','🔵 QR/Bank'],['credit','🟠 उधारो '+esc(i.s)]].map(([v,l])=>`<option value="${v}" ${v==(x.m||'cash')?'selected':''}>${l}</option>`).join('')}</select></div>`}).join('')}
 ${role=='owner'?'<button class="wide" data-a="new">➕ नयाँ सामान</button>':''}
 <h2>गल्ला मिलान</h2><div class="yellow grid">${box('गल्लामा थपेको','add',d.add)}${box('Owner/Bank लाई दिएको','hand',d.hand)}${box('गनेको पैसा','counted',d.counted)}</div>
 <div class="red"><span>हुनुपर्ने Cash</span><span>${rs(exp)}</span></div><h2>${d.counted==null?'':!diff?'✅ ठ्याक्कै मिल्यो':diff<0?'❌ '+rs(-diff)+' कम':'⚠️ '+rs(diff)+' बढी'}</h2>
 <button class="wide" data-a="wa">📲 WhatsApp रिपोर्ट</button>
 <h2>Supplier बाँकी</h2><table>${Object.entries(due).map(([s,v])=>`<tr><td>${esc(s)}</td><td>${rs(v)}</td><td>${v>0?`<button data-a="pay" data-v="${esc(s)}" data-d="${v}">Pay</button>`:'✅'}</td></tr>`).join('')}</table>
 <h2>हिसाब खाता</h2><table><tr><th>मिति</th><th>बिक्री</th><th>खर्च</th></tr>${Object.keys(data[br]||{}).sort().reverse().slice(0,30).map(k=>`<tr><td>${k}</td><td>${rs(sales(data[br][k]))}</td><td>${rs(spent(data[br][k]))}</td></tr>`).join('')}</table>`;
}

const suggest=id=>{const q=Object.keys(data[br]||{}).filter(k=>k<=date).sort().slice(-7).map(k=>data[br][k].x?.[id]?.q).filter(Boolean);return q.length?Math.round(sum(q)/q.length*2)/2:0};
function order(){
 return `<h2>सामान अर्डर</h2>${list.filter(i=>i.c<4).map(i=>`<div class="item row"><span><b>${day().low?.[i.id]?'❗ ':''}${esc(i.n)}</b><br><small>सुझाव: ${suggest(i.id)} ${i.u}</small></span>${step('oq',i.id,oq[br+i.id])}</div>`).join('')}<button class="wide" data-a="send">अर्डर पठाउने</button>`;
}
function kitchen(){
 const show=orders.filter(o=>filter=='all'||o.br==filter),tot={};
 show.filter(o=>o.st!='done').forEach(o=>o.items.forEach(i=>{const t=tot[i.n]||={q:0,c:0,u:i.u};t.q+=i.q;t.c+=i.q*i.r}));
 return `${seg('filter',[['all','सबै शाखा'],['bc',NAMES.bc],['ks',NAMES.ks]],filter)}<h2>जम्मा चाहिने सामान</h2><table><tr><th>सामान</th><th>Total Qty</th><th>Total Cost</th></tr>${Object.entries(tot).map(([n,t])=>`<tr><td>${esc(n)}</td><td>${t.q} ${t.u}</td><td>${rs(t.c)}</td></tr>`).join('')}</table>
 <div class="red"><span>कुल (${Object.keys(tot).length} सामान)</span><span>${rs(sum(vals(tot).map(t=>t.c)))}</span></div><h2>आएका अर्डर</h2>
 ${show.map(o=>`<div class="item"><b>${NAMES[o.br]}</b> <small>${o.d}</small><br>${o.items.map(i=>esc(i.n)+' '+i.q+' '+i.u).join(', ')}<div class="row"><span>${{pending:'⏳ बाँकी',ready:'📦 तयार',done:'✅ बुझियो'}[o.st]||''}</span>${o.st=='pending'&&(role=='ck'||role=='owner')?`<button data-a="st" data-v="${o.id}" data-d="ready">तयार भयो</button>`:o.st=='ready'&&(role==o.br||role=='owner')?`<button data-a="st" data-v="${o.id}" data-d="done">बुझें</button>`:''}</div></div>`).join('')}`;
}

const row=id=>{const i=list.find(x=>x.id==id),x=day().x?.[id]||{};return {n:i.n,r:x.r??i.r,q:x.q||0,m:x.m||'cash',s:i.s}};
const setRow=(id,o)=>save({x:{[id]:{...row(id),...o}}});
const stepSize=id=>['kg','ltr'].includes(list.find(i=>i.id==id).u)?.5:1;

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 if(document.activeElement?.tagName=='INPUT')document.activeElement.blur();
 const {a,v,d}=b.dataset;
 if(a=='login')return A.signInWithEmailAndPassword(auth,$('who').value+'@hb.local',$('pin').value).catch(x=>alert(x.code));
 if(a=='out'){role='';return A.signOut(auth)}
 if(a=='tab')tab=+v;if(a=='cat')cat=+v;if(a=='filter')filter=v;if(a=='br')br=v;
 if(a=='date')date=new Date(Date.parse(date)+v*864e5).toISOString().slice(0,10);
 if(a=='qty')setRow(v,{q:Math.max(0,row(v).q+d*stepSize(v))});
 if(a=='oq')oq[br+v]=Math.max(0,(oq[br+v]||0)+d*stepSize(v));
 if(a=='low')save({low:{[v]:!day().low?.[v]}});
 if(a=='del'&&confirm('यो सामान हटाउने?')){list=list.filter(i=>i.id!=v);saveList()}
 if(a=='new'){const n=prompt('सामानको नाम');if(n){const u=prompt('एकाइ: kg / ltr / pcs','kg')||'kg',r=+prompt('एक एकाइको मूल्य','0')||0,s=prompt('Supplier (नभए खाली)')||'';list.push({id:'i'+Date.now(),n,u,r,c:cat,s});saveList()}}
 if(a=='send'){const items=list.filter(i=>oq[br+i.id]).map(i=>({n:i.n,u:i.u,r:i.r,q:oq[br+i.id]}));if(!items.length)return alert('परिमाण हाल्नुस्');F.addDoc(F.collection(db,'bm_khata','shared','orders'),{br,items,st:'pending',d:date,ts:Date.now()}).catch(fail);oq={};tab=2}
 if(a=='st')F.updateDoc(F.doc(db,'bm_khata','shared','orders',v),{st:d}).catch(fail);
 if(a=='pay'){const amt=+prompt('कति तिर्ने?',d);if(amt>0&&amt<=+d){const m=confirm('गल्लाको नगदबाट तिरेको हो?\nOK = गल्लाबाट, Cancel = Owner ले तिरेको')?'cash':'owner';save({pays:{['p'+Date.now()]:{s:v,a:amt,m}}})}}
 if(a=='wa'){const x=day();window.open('https://wa.me/?text='+encodeURIComponent(`Hello Burger ${NAMES[br]} ${date}\nबिक्री: ${rs(sales(x))}\nखर्च: ${rs(spent(x))}\nहुनुपर्ने Cash: ${rs((x.open??before(date))+net(x))}\nगनेको: ${x.counted??'-'}`))}
 render();
});
document.addEventListener('change',e=>{
 const {c,v}=e.target.dataset;if(!c)return;
 const val=e.target.value,num=val===''?null:+val;
 if(c=='date'){if(val)date=val}
 else if(c.startsWith('s_'))save({sales:{[c.slice(2)]:num||0}});
 else if(c=='qty')setRow(v,{q:num||0});
 else if(c=='oq')oq[br+v]=num||0;
 else if(c=='mode')setRow(v,{m:val});
 else if(c=='rate'){setRow(v,{r:num||0});if(role=='owner'){list.find(i=>i.id==v).r=num||0;saveList()}}
 else save({[c]:num});
 e.target.blur();draw();
});
</script></body></html>
