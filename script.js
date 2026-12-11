// Demo rates in Tunisian dinars (TND). 1 USDT = 3.5 TND. Replace BTC with a real price API.
const RATES = { TND:1, BTC:235375, USDT:3.5 };
const products = [
  {id:1,cat:'Laptops',name:'Aero 14 Ultra',specs:'14" OLED · 32 GB RAM · 1 TB SSD',tnd:5250,old:5790,c:['#00E5FF','#7B00FF'],t:'l'},
  {id:2,cat:'Laptops',name:'Forge 16 Pro',specs:'16" 240 Hz · RTX graphics · 32 GB',tnd:7700,c:['#FF36F7','#0066FF'],t:'l'},
  {id:3,cat:'Desktops',name:'Monolith X',specs:'24-core CPU · 64 GB · 2 TB NVMe',tnd:9800,c:['#0066FF','#7B00FF'],t:'d'},
  {id:4,cat:'Desktops',name:'Cube Mini',specs:'Compact · 16 GB · 512 GB SSD',tnd:2600,old:2990,c:['#00E5FF','#0066FF'],t:'m'},
  {id:7,cat:'Laptops',name:'Aero Air 13',specs:'13.3" · 16 GB · 512 GB SSD',tnd:3490,old:3900,c:['#00E5FF','#FF36F7'],t:'l'},
  {id:8,cat:'Laptops',name:'Blaze 17 Gaming',specs:'17" 360 Hz · RTX · 32 GB',tnd:10400,old:11500,c:['#FF36F7','#7B00FF'],t:'l'},
  {id:9,cat:'Desktops',name:'Titan Tower',specs:'16-core · 32 GB · 1 TB NVMe',tnd:5600,c:['#0066FF','#00E5FF'],t:'d'},
  {id:10,cat:'Desktops',name:'Pocket Mini M2',specs:'Ultra-compact · 8 GB · 256 GB',tnd:1490,old:1750,c:['#7B00FF','#00E5FF'],t:'m'},
];
const icons = {
  l:'<svg viewBox="0 0 64 44"><rect x="10" y="4" width="44" height="28" rx="3"/><path d="M4 38h56"/></svg>',
  d:'<svg viewBox="0 0 64 56"><rect x="6" y="4" width="52" height="34" rx="3"/><path d="M24 50h16M32 38v12"/></svg>'
};
const $ = s => document.querySelector(s);
const fmt = (n,c) => c==='BTC' ? n.toFixed(5)+' BTC' : (c==='USDT' ? n.toLocaleString('en-US',{maximumFractionDigits:2})+' USDT' : n.toLocaleString('en-US',{maximumFractionDigits:0})+' TND');
let cart = [], filter = 'All', payCur = 'TND';

/* ticker with gentle simulated movement */
const live = {BTC:{p:RATES.BTC,ch:1.8}, USDT:{p:3.5,ch:0.0}, ETH:{p:12180,ch:-0.6}};
let built=false;
function drawTicker(){
  if(!built){
    const h = Object.keys(live).map(k=>`<div class="tick"><strong>${k}</strong><span data-p="${k}"></span><span data-c="${k}"></span></div>`).join('')+'<div class="tick" style="color:var(--muted)">Demo prices</div>';
    $('#ticker').innerHTML = '<div class="track">'+h+h+'</div>'; built=true;
  }
  Object.entries(live).forEach(([k,v])=>{
    const t=v.p.toLocaleString('en-US',{maximumFractionDigits:k==='USDT'?2:0})+' TND';
    document.querySelectorAll(`[data-p="${k}"]`).forEach(e=>{if(e.textContent!==t){e.textContent=t;e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}});
    document.querySelectorAll(`[data-c="${k}"]`).forEach(e=>{e.textContent=(v.ch>=0?'+':'')+v.ch.toFixed(2)+'%';e.className=v.ch>=0?'up':'down'});
  });
}
function updateBtc(){document.querySelectorAll('[data-tnd]').forEach(e=>e.textContent='≈ '+(e.dataset.tnd/RATES.BTC).toFixed(4)+' BTC')}
setInterval(()=>{
  const b = live.BTC, step = (Math.random()-.5)*210;
  b.p = Math.max(1000,b.p+step); b.ch += step/b.p*100; RATES.BTC = b.p;
  live.ETH.p += (Math.random()-.5)*28; live.ETH.ch += (Math.random()-.5)*.05;
  drawTicker(); updateBtc(); convert(); drawCart();
},4000);

/* products */
function art(p,v=0){
  const [a,b]=v===2?[p.c[1],p.c[0]]:p.c,i=p.id;
  const defs=`<defs><linearGradient id="s${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="m${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0fa"/><stop offset="1" stop-color="#7d839c"/></linearGradient></defs>`;
  const fan=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="13" fill="#05060b" stroke="${c}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`;
  const mon=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#0b0c14" stroke="#aab0cc" stroke-width="1.5"/><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="2" fill="url(#s${i})"/><path d="M${x+5} ${y+h-9} l${w*.2} -${h*.25} l${w*.2} ${h*.12} l${w*.2} -${h*.3} l${w*.2} ${h*.2}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".85"/>`;
  const shapes={
    l:`<rect x="38" y="12" width="124" height="80" rx="7" fill="#12131c" stroke="#c9cfe6" stroke-width="2"/><rect x="44" y="18" width="112" height="68" rx="3" fill="url(#s${i})"/><path d="M44 70 Q80 50 110 66 T156 58 V86 H44Z" fill="#000" opacity=".35"/><path d="M18 96 H182 L172 110 Q170 114 164 114 H36 Q30 114 28 110Z" fill="url(#m${i})"/><rect x="84" y="97" width="32" height="4" rx="2" fill="#5b6078"/>`,
    d:`<rect x="70" y="6" width="60" height="116" rx="8" fill="#0d0e17" stroke="#9aa1c0" stroke-width="2"/><rect x="76" y="12" width="48" height="104" rx="4" fill="url(#s${i})" opacity=".22"/>${fan(100,36,a)}${fan(100,70,b)}${fan(100,102,a)}`,
    m:`${mon(55,6,90,42)}<rect x="96" y="48" width="8" height="8" fill="#8a90a8"/><rect x="50" y="62" width="100" height="40" rx="10" fill="url(#m${i})"/><rect x="62" y="76" width="30" height="4" rx="2" fill="${a}"/><circle cx="132" cy="78" r="5" fill="${b}"/>`,
    w:`<rect x="40" y="10" width="120" height="108" rx="10" fill="#0d0e17" stroke="#9aa1c0" stroke-width="2"/><rect x="48" y="18" width="104" height="92" rx="5" fill="url(#s${i})" opacity=".2"/>${fan(78,44,a)}${fan(122,44,b)}${fan(78,86,b)}${fan(122,86,a)}`,
    t:`${mon(6,34,58,44)}${mon(70,20,60,58)}${mon(136,34,58,44)}<rect x="96" y="78" width="8" height="14" fill="#8a90a8"/><rect x="78" y="92" width="44" height="6" rx="3" fill="url(#m${i})"/>`
  };
  const badge=p.old?`<span class="badge">-${Math.round((1-p.tnd/p.old)*100)}%</span>`:'';
  return `<svg class="pic" viewBox="${v===1?'45 25 110 75':'0 0 200 130'}" aria-hidden="true">${defs}<g ${v===2?'transform="translate(200,0) scale(-1,1)"':''}>${shapes[p.t]}</g></svg>${badge}`;
}
function drawFilters(){
  const cats = ['All',...new Set(products.map(p=>p.cat))];
  $('#filters').innerHTML = cats.map(c=>`<button class="chip" aria-pressed="${c===filter}" data-c="${c}">${c}</button>`).join('');
}
function drawProducts(){
  const list = products.filter(p=>filter==='All'||p.cat===filter);
  $('#grid').innerHTML = list.map((p,i)=>`
    <article class="card in" data-id="${p.id}" tabindex="0" style="animation-delay:${i*80}ms">
      <div class="art" style="--c1:${p.c[0]}66;--c2:${p.c[1]}88">${art(p)}</div>
      <h3>${p.name}</h3><p class="specs">${p.specs}</p>
      <div class="price"><div><b>${fmt(p.tnd,'TND')}</b>${p.old?`<s class="old">${fmt(p.old,'TND')}</s>`:''}</div>
      </div>
      <div class="cbtns"><button class="add" data-id="${p.id}">Add to cart</button><button class="add buy" data-id="${p.id}">Buy now</button></div>
    </article>`).join('');
}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;filter=b.dataset.c;drawFilters();drawProducts()});
$('#grid').addEventListener('click',e=>{
  const b=e.target.closest('.add'); if(!b){const c=e.target.closest('.card'); if(c) openModal(c.dataset.id); return;}
  const p=products.find(x=>x.id==b.dataset.id); if(b.classList.contains('buy')){buyNow([p]);return} cart.push(p); drawCart(); toast(p.name+' added to cart');
  const c=$('#count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
});

/* cart */
function drawCart(){
  $('#count').textContent = cart.length;
  $('#items').innerHTML = cart.length ? cart.map((p,i)=>`<div class="item"><div><b>${p.name}</b><br><small style="color:var(--muted)">${fmt(p.tnd/RATES[payCur],payCur)}</small></div><button data-i="${i}" aria-label="Remove ${p.name}">Remove</button></div>`).join('')
    : '<p style="color:var(--muted)">Your cart is empty. Add a computer to get started.</p>';
  $('#pay').innerHTML = ['TND'].map(c=>`<button data-c="${c}" aria-pressed="${c===payCur}">${c}</button>`).join('');
  $('#total').textContent = fmt(cart.reduce((s,p)=>s+p.tnd,0)/RATES[payCur],payCur);
}
$('#items').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cart.splice(+b.dataset.i,1);drawCart()});
$('#pay').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;payCur=b.dataset.c;drawCart()});
const drawer=$('#drawer');
const setCart = o => {drawer.classList.toggle('open',o);drawer.setAttribute('aria-hidden',!o)};
$('#openCart').onclick=()=>setCart(true); $('#closeCart').onclick=()=>setCart(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')setCart(false)});
$('#checkout').onclick=()=>{
  if(!cart.length) return toast('Add a computer first');
  setCart(false); buyNow(cart.slice(),true);
};

/* exchange */
let mode='usdt';
function convert(){
  const a=parseFloat($('#amtFrom').value)||0, r=RATES.USDT;
  $('#amtTo').value = mode==='usdt' ? (a*r).toFixed(2) : (a/r).toFixed(2);
  $('#rate').textContent=`1 USDT = ${r.toFixed(2)} TND`;
  const u=mode==='usdt'?a:a/r, ok=u>=20;
  $('#exBtn').disabled=!ok;
  $('#minNote').style.color=ok?'':'var(--pink)';
  $('#minNote').textContent=`Minimum purchase: 20 USDT (${(20*r).toFixed(0)} TND)`;
}
function setMode(m){
  const carry=$('#amtTo').value; mode=m;
  $('#dial').setAttribute('aria-checked',m==='tnd');
  $('#cF').textContent=m==='usdt'?'USDT':'TND'; $('#cT').textContent=m==='usdt'?'TND':'USDT';
  $('#dlbl').textContent=m==='usdt'?'You pay':'You receive';
  $('#amtFrom').value=carry||(m==='usdt'?300:1000); convert();
}
$('#dial').onclick=()=>setMode(mode==='usdt'?'tnd':'usdt');
$('#dial').addEventListener('keydown',e=>{if(['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setMode(mode==='usdt'?'tnd':'usdt')}});
$('#amtFrom').addEventListener('input',convert);
$('#exBtn').onclick=()=>{
  const a=parseFloat($('#amtFrom').value)||0;
  if((mode==='usdt'?a:a/RATES.USDT)<20) return toast('The minimum purchase is 20 USDT (70 TND)');
  const usdt=mode==='usdt'?a.toFixed(2):$('#amtTo').value, tnd=mode==='usdt'?$('#amtTo').value:a.toFixed(2);
  openContact('I want to buy '+usdt+' USDT ('+tnd+' TND)');
};

/* toast */
let tt; function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600)}

drawTicker(); drawFilters(); drawProducts(); drawCart(); convert();

/* product details and editable description */
const catDesc={Laptops:'Light enough to carry all day and fast enough for real work. Sharp display, quick storage and a battery built to last through meetings, study and travel.',Desktops:'A dependable machine for the desk. Quiet cooling, room to upgrade and steady performance for work, study and everyday use.',Workstations:'Built for heavy workloads such as 3D rendering, video editing and simulation. Extra cores, large memory and fast storage keep long jobs moving.','Mining and trading':'Made for people who watch the markets. Run several screens at once, keep charts and exchanges open, and stay stable through long sessions.'};
const defDesc=p=>catDesc[p.cat]||'';
let photos={}; try{photos=JSON.parse(localStorage.getItem('voltPhotos')||'{}')}catch(e){}
let idx=0;
const okImg=s=>typeof s==='string'&&s.startsWith('data:image/');
const slides=()=>[0,1,2].map(v=>({t:'svg',v})).concat((photos[cur.id]||[]).filter(okImg).map(s=>({t:'img',s})));
function showSlide(n){
  const s=slides(); idx=(n+s.length)%s.length; const it=s[idx];
  $('#mArt').innerHTML=(()=>{
    const strip=h=>h.replace(/<span class="badge">.*?<\/span>/,'');
    const face=v=>it.t==='img'?`<img class="ph" src="${it.s}" alt="">`:strip(art(cur,v));
    const bv=it.t==='svg'?it.v:0;
    let h=`<div class="l3" style="transform:translateZ(-26px) rotateY(180deg)">${face(2)}</div>`;
    [-16,-8,0,8,16].forEach(z=>h+=`<div class="l3 mid" style="transform:translateZ(${z}px)">${face(bv)}</div>`);
    h+=`<div class="l3" style="transform:translateZ(26px)">${face(bv)}</div>`;
    const badge=cur.old?`<span class="badge">-${Math.round((1-cur.tnd/cur.old)*100)}%</span>`:'';
    return `<div class="obj3" id="obj3">${h}</div>${badge}`;
  })(); apply3();
  $('#mThumbs').innerHTML = s.map((x,j)=>`<button class="th${j===idx?' on':''}" data-j="${j}" aria-label="Image ${j+1}">${x.t==='svg'?['Front','Detail','Side'][x.v]:`<img src="${x.s}" alt="">`}</button>`).join('');
}
function shrink(f){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,700/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.75))};im.onerror=()=>res(null);im.src=r.result};r.onerror=()=>res(null);r.readAsDataURL(f)})}
function savePhotos(){try{localStorage.setItem('voltPhotos',JSON.stringify(photos))}catch(e){toast('Photos are shown, but this browser has no room to keep them')}}
$('#mThumbs').addEventListener('click',e=>{const b=e.target.closest('.th');if(b)showSlide(+b.dataset.j)});
document.addEventListener('keydown',e=>{if(!modal.classList.contains('open')||e.target.tagName==='TEXTAREA')return;if(e.key==='ArrowRight')showSlide(idx+1);if(e.key==='ArrowLeft')showSlide(idx-1)});
let cur=null, lastFocus=null;
const modal=$('#modal');
function showDesc(){$('#mView').textContent=defDesc(cur)}
function openModal(id){
  cur=products.find(x=>x.id==id); if(!cur) return;
  lastFocus=document.activeElement;
  ry=0; rx=-6; zoom=1; auto=false;
  showSlide(0); $('#mHl').innerHTML=cur.specs.split('·').map(s=>`<li>${s.trim()}</li>`).join('');
  $('#mTitle').textContent=cur.name; $('#mSpecs').textContent=cur.specs;
  $('#mPrice').textContent=fmt(cur.tnd,'TND');
  $('#mBtc').textContent='';
  showDesc();
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  $('#mClose').focus();
}
function closeModal(){
  modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow='';
  if(lastFocus) lastFocus.focus();
}
$('#mClose').onclick=closeModal;
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeModal()});
$('#grid').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('card'))openModal(e.target.dataset.id)});
$('#mAdd').onclick=()=>{
  cart.push(cur); drawCart(); toast(cur.name+' added to cart');
  const c=$('#count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  closeModal();
};

$('#mBuy').onclick=()=>{closeModal();buyNow([cur])};

/* pages: home banner, shop page, USDT page */
function route(){
  const h=location.hash.slice(1);
  const v=h==='shop'?'shop':h==='exchange'?'exchange':h==='support'?'support':'home';
  document.body.dataset.view=v;
  if(h==='contact'){const f=document.getElementById('contact'); if(f) f.scrollIntoView(); return}
  window.scrollTo(0,0);
}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const h=a.getAttribute('href').slice(1);
  if(!['top','shop','exchange','support','contact'].includes(h)) return;
  e.preventDefault(); location.hash=h; route();
}));
window.addEventListener('hashchange',route);
route();

/* 3D banner: parallax tilt and floating spinning coins */
(function(){
  const hero=document.querySelector('.hero'), bg=document.querySelector('.bgz'), box=document.getElementById('bgcoins');
  if(!hero||!bg||!box) return;
  const col={'₿':['#00E5FF','#0066FF'],'₮':['#FF36F7','#7B00FF'],'∞':['#00E5FF','#FF36F7']};
  const list=[['₿',78,12,70,40,18,0],['₮',90,55,56,-30,14,0],['∞',62,68,44,25,20,1],['₿',50,8,30,-50,22,2],['₮',70,36,26,60,16,2],['∞',93,18,34,-20,24,1],['₿',8,80,40,30,19,1],['₮',40,82,28,-40,17,2]];
  box.innerHTML=list.map(([s,x,y,d,z,t,b])=>`<div class="c3w" style="--x:${x}%;--y:${y}%;--d:${d}px;--z:${z};--t:${t}s;--b:${b}px;--c1:${col[s][0]};--c2:${col[s][1]}"><div class="c3"><i>${s}</i><i>${s}</i></div></div>`).join('');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  hero.addEventListener('pointermove',e=>{
    const r=hero.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    hero.style.setProperty('--mx',x*2); hero.style.setProperty('--my',y*2);
    bg.style.setProperty('--rx',(x*6)+'deg'); bg.style.setProperty('--ry',(-y*4)+'deg');
  });
  hero.addEventListener('pointerleave',()=>{
    hero.style.setProperty('--mx',0); hero.style.setProperty('--my',0);
    bg.style.setProperty('--rx','0deg'); bg.style.setProperty('--ry','0deg');
  });
})();

/* order message: filled in automatically for Gmail and Instagram */
function orderText(list){
  const g=new Map(); list.forEach(p=>g.set(p.id,{p,n:(g.get(p.id)?g.get(p.id).n:0)+1}));
  const tot=list.reduce((s,p)=>s+p.tnd,0), ref='IT-'+Date.now().toString(36).toUpperCase().slice(-6);
  const lines=[...g.values()].map(({p,n},i)=>(i+1)+'. '+(n>1?n+' x ':'')+p.name+' ('+p.cat+') - '+p.specs+' - '+fmt(p.tnd*n,'TND')).join('\n');
  return 'Hello infinity_tech, I would like to buy:\n\n'+lines+'\n\nTotal: '+fmt(tot,'TND')+'\nOrder ref: '+ref+'\nDate: '+new Date().toLocaleString('en-GB')+'\n\nPlease confirm availability and delivery. Thank you!';
}
function buyNow(list,fromCart){ if(list.length) openCheckout(list,fromCart) }

/* checkout window: shipping address + order summary, sent to the shop email */
const SHIP={shipping:0,taxRate:0}; /* TND. Change these two to add a delivery fee or a tax */
const STATES=['Ariana','Béja','Ben Arous','Bizerte','Gabès','Gafsa','Jendouba','Kairouan','Kasserine','Kébili','Kef','Mahdia','Manouba','Médenine','Monastir','Nabeul','Sfax','Sidi Bouzid','Siliana','Sousse','Tataouine','Tozeur','Tunis','Zaghouan'];
const om=$('#omodal'); let oList=[], oFromCart=false, oBusy=false;
$('#oState').innerHTML='<option value="">Select state</option>'+STATES.map(s=>'<option>'+s+'</option>').join('');
const svgOnly=p=>(art(p).match(/<svg[\s\S]*<\/svg>/)||[''])[0];
function oGroups(){const g=new Map();oList.forEach(p=>g.set(p.id,{p,n:(g.get(p.id)?g.get(p.id).n:0)+1}));return [...g.values()]}
function openCheckout(list,fromCart){
  oList=list; oFromCart=!!fromCart; oBusy=false;
  const sub=list.reduce((s,p)=>s+p.tnd,0), ship=SHIP.shipping, tax=Math.round(sub*SHIP.taxRate);
  $('#oItems').innerHTML=oGroups().map(({p,n})=>'<div class="oitem"><div class="othumb">'+svgOnly(p)+'</div><div class="oinfo"><b>'+p.name+(n>1?' × '+n:'')+'</b><p>'+p.specs+'</p></div><b class="oprice">'+fmt(p.tnd*n,'TND')+'</b></div>').join('');
  $('#oSub').textContent=fmt(sub,'TND'); $('#oShip').textContent=ship?fmt(ship,'TND'):'Free'; $('#oTax').textContent=tax?fmt(tax,'TND'):'Included'; $('#oTot').textContent=fmt(sub+ship+tax,'TND');
  $('#oErr').textContent='';
  const b=$('#oPlace'); b.disabled=false; b.textContent='Place Order';
  om.classList.add('open'); om.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; $('#oName').focus();
}
function closeCheckout(){om.classList.remove('open');om.setAttribute('aria-hidden','true');document.body.style.overflow=''}
$('#oClose').onclick=closeCheckout;
om.addEventListener('click',e=>{if(e.target===om)closeCheckout()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&om.classList.contains('open'))closeCheckout()});
om.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')$('#oPlace').click()});
async function artPng(p){ /* product picture as a PNG so it can be attached to the email */
  const s=svgOnly(p); if(!s) return null;
  const x=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="600" height="390" ');
  const img=new Image(); await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)});
  const c=document.createElement('canvas'); c.width=600; c.height=390; const k=c.getContext('2d');
  k.fillStyle='#0b0c1a'; k.fillRect(0,0,600,390); const g=k.createLinearGradient(0,0,600,390);
  g.addColorStop(0,p.c[0]+'66'); g.addColorStop(1,p.c[1]+'88'); k.fillStyle=g; k.fillRect(0,0,600,390);
  k.drawImage(img,0,0,600,390); return new Promise(r=>c.toBlob(r,'image/png'));
}
async function postForm(fd){
  const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),15000);
  try{ const r=await fetch('https://formsubmit.co/ajax/'+CONTACT.mail,{method:'POST',body:fd,headers:{Accept:'application/json'},signal:ctl.signal});
    const j=await r.json(); return r.ok&&(j.success===true||j.success==='true') }catch(e){ return false } finally{clearTimeout(t)}
}
async function sendSupport(f){
  const fd=new FormData();
  fd.append('_subject','Support message - '+f.name); fd.append('_captcha','false'); fd.append('_template','table');
  fd.append('Name',f.name); fd.append('Email',f.email||'-'); fd.append('Phone',f.phone||'-'); fd.append('Message',f.msg);
  if(f.email) fd.append('_replyto',f.email);
  return postForm(fd);
}
async function sendOrder(f,text,ref){
  for(const withPics of [true,false]){
    const fd=new FormData();
    fd.append('_subject','New order '+ref+' - '+f.name); fd.append('_captcha','false'); fd.append('_template','table');
    fd.append('Order ref',ref); fd.append('Name',f.name); fd.append('Phone',f.phone); fd.append('Address 1',f.a1); fd.append('Address 2',f.a2||'-');
    fd.append('City',f.city); fd.append('State',f.state); fd.append('Zip',f.zip||'-'); fd.append('Order',text);
    if(withPics){ try{ let n=0; for(const {p} of oGroups()){ if(n++>=3)break; const b=await artPng(p); if(b)fd.append('attachment',new File([b],p.name.replace(/\W+/g,'_')+'.png',{type:'image/png'})) } }catch(e){} }
    const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),15000);
    try{ const r=await fetch('https://formsubmit.co/ajax/'+CONTACT.mail,{method:'POST',body:fd,headers:{Accept:'application/json'},signal:ctl.signal});
      const j=await r.json(); if(r.ok&&(j.success===true||j.success==='true')) return true }catch(e){} finally{clearTimeout(t)}
  }
  return false;
}
$('#oPlace').onclick=async()=>{
  if(oBusy) return;
  const f={name:$('#oName').value.trim(),phone:$('#oPhone').value.trim(),a1:$('#oA1').value.trim(),a2:$('#oA2').value.trim(),city:$('#oCity').value.trim(),state:$('#oState').value,zip:$('#oZip').value.trim()};
  const miss=[[f.name,'oName','your name'],[f.phone.replace(/\D/g,'').length>=8?'ok':'','oPhone','a valid phone number'],[f.a1,'oA1','your address'],[f.city,'oCity','your city'],[f.state,'oState','your state']].find(x=>!x[0]);
  if(miss){$('#oErr').textContent='Please enter '+miss[2]+'.';$('#'+miss[1]).focus();return}
  $('#oErr').textContent=''; oBusy=true; const btn=$('#oPlace'); btn.disabled=true; btn.textContent='Sending...';
  const base=orderText(oList), ref=(/Order ref: (\S+)/.exec(base)||[])[1]||'IT';
  const text=base+'\n\n--- Shipping details ---\nName: '+f.name+'\nPhone: '+f.phone+'\nAddress 1: '+f.a1+'\nAddress 2: '+(f.a2||'-')+'\nCity: '+f.city+'\nState: '+f.state+'\nZip: '+(f.zip||'-');
  const ok=await sendOrder(f,text,ref); oBusy=false;
  const preview=/claude|anthropic/i.test(location.hostname); /* the claude.ai preview cannot send email */
  if(ok||preview){
    if(oFromCart){cart.length=0;drawCart()}
    closeCheckout();
    showResult(true,'Thank you '+f.name+'. Your order '+ref+' was sent to infinity_tech. We will contact you on '+f.phone+' to confirm it.',
      ok?'':'Preview only: no email is sent from this preview. On your own website the order goes to '+CONTACT.mail+'.');
  }else{
    btn.disabled=false; btn.textContent='Place Order';
    showResult(false,'We could not send your order right now. Check your internet connection and try again.',
      location.protocol==='file:'?'Open the site from your website, not as a local file.':'',()=>$('#oPlace').click());
  }
};

/* contact window: Gmail and Instagram */
const CONTACT={mail:'infinitytech070@gmail.com',insta:'infinity_tech_tn',dmUrl:'https://ig.me/m/infinity_tech_tn',instaUrl:'https://www.instagram.com/infinity_tech_tn?utm_source=ig_web_button_share_sheet&cplk=ZDNlZDc0MzIxNw=='};
const cm=$('#cmodal');
function openContact(summary,title,note,subject){
  $('#cSum').textContent=summary;
  $('#cTitle').textContent=title||'Complete your order';
  $('#cNote').textContent=note===undefined?'Contact us with your order and we will confirm it with you.':note;
  $('#cNote').hidden=!$('#cNote').textContent;
  $('#cInstaCard').hidden=(subject==='Support message');
  $('#cMailTxt').textContent=CONTACT.mail; $('#cInstaTxt').textContent='@'+CONTACT.insta;
  const subj=encodeURIComponent(subject||'New order'), body=encodeURIComponent(summary);
  const webUrl='https://mail.google.com/mail/u/0/?fs=1&to='+encodeURIComponent(CONTACT.mail)+'&su='+subj+'&body='+body+'&tf=cm';
  const isMobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  $('#cMailBtn').href = isMobile ? 'mailto:'+CONTACT.mail+'?subject='+subj+'&body='+body : webUrl;
  $('#cMailBtn').dataset.mobile = isMobile ? '1' : '';
  $('#cInstaBtn').href=CONTACT.dmUrl;
  cm.classList.add('open'); cm.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; $('#cClose').focus();
}
function closeContact(){cm.classList.remove('open'); cm.setAttribute('aria-hidden','true'); document.body.style.overflow=''}
$('#cClose').onclick=closeContact;
function copyText(t){
  const fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()};
  try{navigator.clipboard.writeText(t).catch(fb)}catch(e){fb()}
}
$('#cInstaBtn').addEventListener('click',()=>{copyText($('#cSum').textContent);toast('Order message copied. Paste it in the Instagram chat and send.')});
$('#cMailBtn').addEventListener('click',()=>{if($('#cMailBtn').dataset.mobile){copyText($('#cSum').textContent);toast('If your mail app does not open, the message is copied. Just paste it.')}});
cm.addEventListener('click',e=>{if(e.target===cm)closeContact()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cm.classList.contains('open'))closeContact()});
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
  const v=b.dataset.copy==='mail'?CONTACT.mail:b.dataset.copy==='msg'?$('#cSum').textContent:'@'+CONTACT.insta;
  try{await navigator.clipboard.writeText(v);toast('Copied')}catch(e){toast(v)}
});

/* rotate 360 and zoom inside the product window */
let ry=0, rx=-6, zoom=1, auto=false, pinch0=0, zoom0=1;
const pts=new Map();
function apply3(){
  const o=$('#obj3'); if(!o) return;
  o.style.setProperty('--ry3',ry+'deg'); o.style.setProperty('--rx3',rx+'deg'); o.style.setProperty('--zoom',zoom);
  $('#zRange').value=Math.round(zoom*100);
}
function setZoom(z){auto=false; zoom=Math.min(2.6,Math.max(.6,z)); apply3()}
const art3=$('#mArt');
art3.addEventListener('pointerdown',e=>{
  auto=false; art3.setPointerCapture(e.pointerId); pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2){const [a,b]=[...pts.values()]; pinch0=Math.hypot(a.x-b.x,a.y-b.y); zoom0=zoom}
});
art3.addEventListener('pointermove',e=>{
  const p=pts.get(e.pointerId); if(!p) return;
  if(pts.size===2){
    p.x=e.clientX; p.y=e.clientY;
    const [a,b]=[...pts.values()]; setZoom(zoom0*Math.hypot(a.x-b.x,a.y-b.y)/(pinch0||1)); return;
  }
  ry+=(e.clientX-p.x)*.7; rx=Math.max(-35,Math.min(35,rx-(e.clientY-p.y)*.4));
  p.x=e.clientX; p.y=e.clientY; apply3();
});
['pointerup','pointercancel','pointerleave'].forEach(t=>art3.addEventListener(t,e=>{pts.delete(e.pointerId)}));
art3.addEventListener('wheel',e=>{e.preventDefault(); setZoom(zoom*(e.deltaY<0?1.1:.9))},{passive:false});
$('#zIn').onclick=()=>setZoom(zoom*1.2);
$('#zOut').onclick=()=>setZoom(zoom/1.2);
$('#zRange').oninput=e=>setZoom(e.target.value/100);
$('#zReset').onclick=()=>{auto=false; ry=0; rx=-6; zoom=1; apply3()};
(function spin(){
  if(auto && !pts.size && modal.classList.contains('open')){ry+=.35; apply3()}
  requestAnimationFrame(spin);
})();

/* support page */
$('#sMail').textContent=CONTACT.mail;
$('#sInsta').href=CONTACT.instaUrl; $('#sInsta').textContent='@'+CONTACT.insta;
let sBusy=false;
$('#sSend').onclick=async()=>{
  if(sBusy) return;
  const f={name:$('#sName').value.trim(),email:$('#sEmail').value.trim(),phone:$('#sPhone').value.trim(),msg:$('#sMsg').value.trim()};
  if(!f.name||!f.msg) return toast('Please enter your name and message');
  if(f.email&&!/^\S+@\S+\.\S+$/.test(f.email)) return toast('Enter a valid email address');
  sBusy=true; const b=$('#sSend'); b.disabled=true; b.textContent='Sending...';
  const ok=await sendSupport(f); sBusy=false; b.disabled=false; b.textContent='Send Message \u2192';
  const preview=/claude|anthropic/i.test(location.hostname);
  if(ok||preview){
    ['#sName','#sEmail','#sPhone','#sMsg'].forEach(i=>$(i).value='');
    showResult(true,'Thank you '+f.name+'. Your message was sent to our support team. We will get back to you soon.',
      ok?'':'Preview only: no email is sent from this preview. On your own website the message goes to '+CONTACT.mail+'.');
  }else{
    showResult(false,'We could not send your message right now. Check your internet connection and try again.',
      location.protocol==='file:'?'Open the site from your website, not as a local file.':'',()=>$('#sSend').click());
  }
};

/* 3D tilt on cards */
if(matchMedia('(hover:hover)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches){
  const g=$('#grid');
  g.addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.setProperty('--ry',((x-.5)*14)+'deg');c.style.setProperty('--rx',((.5-y)*14)+'deg');c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%')});
  g.addEventListener('pointerout',e=>{const c=e.target.closest('.card');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}});
}

/* scroll reveal */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15}) : null;
document.querySelectorAll('h2,.sub,.filters,.box,.list li').forEach((el,i)=>{
  if(!io) return; el.classList.add('rv'); el.style.transitionDelay=(el.matches('.list li')?(i%3)*120:0)+'ms'; io.observe(el);
});

/* LiDAR room background (canvas). Options live on window.infinityRoom and can be changed at any time. */
(function(){
  const host=document.querySelector('.sitebg'); if(!host) return;
  const cv=document.createElement('canvas'); host.appendChild(cv);
  const ctx=cv.getContext('2d'); if(!ctx) return;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const O=window.infinityRoom=Object.assign({
    linesColor:'#5b6cff', scanColor:'#00E5FF', pingColor:'#FF36F7',
    cells:8, lineThickness:1, lineStyle:'solid', depth:3, depthFade:.6, parallax:1, shading:.7,
    reflection:.35, points:true, scanDirection:'forward', scanDuration:2.4, scanDelay:1.6, scanWidth:1,
    trail:.5, glow:.6, autoScan:true, interactive:true, clickEffect:'ping',
    enableGyro:false, intro:true, lightMode:false, dpr:2
  },calm?{parallax:0,autoScan:false,intro:false}:{});
  const rgb=h=>{h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
  const col=(h,a)=>{const c=rgb(h);return`rgba(${c[0]},${c[1]},${c[2]},${Math.max(0,Math.min(1,a))})`};
  let W=0,H=0,D=1,U=1,A=1;
  function size(){D=Math.min(window.devicePixelRatio||1,O.dpr||2,2);W=host.clientWidth||innerWidth;H=host.clientHeight||innerHeight;
    cv.width=Math.round(W*D);cv.height=Math.round(H*D);A=W/H;U=H/2}
  size();addEventListener('resize',size);
  const m={x:0,y:0},tg={x:0,y:0},ptr={x:-1e3,y:-1e3,on:false};
  const pings=[],scans=[];
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const skip=t=>t&&t.closest&&t.closest('a,button,input,textarea,select,.modal,.drawer,.mbox');
  addEventListener('pointermove',e=>{ if(!O.interactive)return;
    tg.x=(e.clientX/W-.5)*2; tg.y=(e.clientY/H-.5)*2; ptr.x=e.clientX;ptr.y=e.clientY;ptr.on=true});
  addEventListener('pointerleave',()=>{tg.x=tg.y=0;ptr.on=false});
  addEventListener('pointerdown',e=>{ if(skip(e.target))return;
    if(O.clickEffect==='ping')pings.push({x:e.clientX,y:e.clientY,t:performance.now()});
    else if(O.clickEffect==='scan')startScan(performance.now(),1)});
  addEventListener('deviceorientation',e=>{ if(!O.enableGyro||e.gamma==null)return;
    tg.x=clamp(e.gamma/30,-1,1); tg.y=clamp((e.beta-45)/30,-1,1)});
  /* scans */
  let flip=1,nextAt=0,start=performance.now(),introDone=!O.intro;
  const dirOf=()=>O.scanDirection==='backward'?-1:O.scanDirection==='pingpong'?(flip=-flip):1;
  function startScan(t,force,intro){scans.push({t0:t,dir:force&&O.scanDirection!=='pingpong'?(O.scanDirection==='backward'?-1:1):dirOf(),intro:!!intro})}
  if(O.intro)startScan(start+200,0,true);
  nextAt=start+200+(O.scanDuration+O.scanDelay)*1000;
  if(!O.intro&&O.autoScan)nextAt=start+400;
  /* points on the walls */
  const pts=[];for(let i=0;i<460;i++)pts.push({w:Math.random()*5|0,u:Math.random(),v:Math.random(),p:Math.random()*6.28});
  function P(x,y,z,vx,vy,Dz){const f=Dz/2,s=f/(f+z);return[W/2+vx*(1-s)+x*s*U,H/2+vy*(1-s)+y*s*U]}
  function frame(now){
    requestAnimationFrame(frame); if(document.hidden)return;
    const dur=Math.max(.3,O.scanDuration)*1000, cells=Math.max(2,Math.round(O.cells)), Dz=Math.max(1,O.depth)*2;
    m.x+=(tg.x-m.x)*.06; m.y+=(tg.y-m.y)*.06;
    const vx=m.x*O.parallax*U*.14, vy=m.y*O.parallax*U*.14;
    if(O.autoScan&&now>=nextAt){startScan(now);nextAt=now+dur+O.scanDelay*1000}
    for(let i=scans.length-1;i>=0;i--)if(now-scans[i].t0>dur)scans.splice(i,1);
    ctx.setTransform(D,0,0,D,0,0);
    const light=O.lightMode, bg=light?'#eef1ff':'#02030a';
    ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0;ctx.setLineDash([]);
    ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    const sh=O.shading, dk=light?'20,24,60':'0,0,0';
    /* shading: light from the back wall, dark corners, glossy floor */
    let g=ctx.createRadialGradient(W/2+vx,H/2+vy,0,W/2+vx,H/2+vy,Math.max(W,H)*.6);
    g.addColorStop(0,col(O.linesColor,.22*sh));g.addColorStop(1,col(O.linesColor,0));
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    const fl=[P(-A,1,0,vx,vy,Dz),P(A,1,0,vx,vy,Dz),P(A,1,Dz,vx,vy,Dz),P(-A,1,Dz,vx,vy,Dz)];
    g=ctx.createLinearGradient(0,fl[3][1],0,H);g.addColorStop(0,col(O.scanColor,0));g.addColorStop(1,col(O.linesColor,.16*sh));
    ctx.fillStyle=g;ctx.beginPath();fl.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.fill();
    /* scan brightness for a depth fraction zf */
    const sc=scans.map(s=>{const p=(now-s.t0)/dur;if(p<0)return null;
      const env=1-clamp((p-.85)/.15,0,1);return{pz:s.dir>0?p:1-p,dir:s.dir,env,p,intro:s.intro}}).filter(Boolean);
    const tl=.04+O.trail*.45;
    const L=zf=>{let b=0;for(const s of sc){const d=s.dir>0?s.pz-zf:zf-s.pz;
      const v=d>=0?Math.exp(-d/tl)*(.25+.75*O.trail+.15):Math.exp(-(-d)*40);b=Math.max(b,v*s.env)}return clamp(b,0,1)};
    let rev=1;const intro=sc.find(s=>s.intro);
    if(!introDone&&!intro&&now>start+200)introDone=true;
    const R=zf=>introDone?1:(intro&&zf<=Math.min(1,intro.p*1.02)?1:.05);
    const fade=zf=>1-O.depthFade*zf;
    /* grid */
    const nz=Math.round(cells*(Dz/2)), cy=2/cells, nx=Math.max(2,Math.round(2*A/cy)), cx=2*A/nx;
    ctx.lineWidth=Math.max(.5,O.lineThickness);
    const ls=O.lineStyle==='dashed'?[8,6]:O.lineStyle==='dotted'?[1.5,5]:[];
    ctx.lineCap=O.lineStyle==='dotted'?'round':'butt';
    const lc=light?'#4b5bd0':O.linesColor;
    for(let k=0;k<=nz;k++){
      const z0=k*Dz/nz,z1=(k+1)*Dz/nz,zf=z0/Dz,a0=.62*fade(zf)*R(zf),b=L(zf);
      ctx.beginPath();
      const c=[P(-A,-1,z0,vx,vy,Dz),P(A,-1,z0,vx,vy,Dz),P(A,1,z0,vx,vy,Dz),P(-A,1,z0,vx,vy,Dz)];
      ctx.moveTo(c[0][0],c[0][1]);for(let i=1;i<4;i++)ctx.lineTo(c[i][0],c[i][1]);ctx.closePath();
      if(k<nz){
        for(let i=1;i<nx;i++){const x=-A+i*cx;
          for(const y of[-1,1]){const a=P(x,y,z0,vx,vy,Dz),b2=P(x,y,z1,vx,vy,Dz);ctx.moveTo(a[0],a[1]);ctx.lineTo(b2[0],b2[1])}}
        for(let j=1;j<cells;j++){const y=-1+j*cy;
          for(const x of[-A,A]){const a=P(x,y,z0,vx,vy,Dz),b2=P(x,y,z1,vx,vy,Dz);ctx.moveTo(a[0],a[1]);ctx.lineTo(b2[0],b2[1])}}
      }
      ctx.setLineDash(ls);ctx.strokeStyle=col(lc,a0);ctx.stroke();
      if(b>.02){ctx.strokeStyle=col(O.scanColor,b*.85*R(zf));ctx.stroke()}
    }
    /* back wall grid */
    ctx.beginPath();
    for(let i=1;i<nx;i++){const x=-A+i*cx,a=P(x,-1,Dz,vx,vy,Dz),b2=P(x,1,Dz,vx,vy,Dz);ctx.moveTo(a[0],a[1]);ctx.lineTo(b2[0],b2[1])}
    for(let j=1;j<cells;j++){const y=-1+j*cy,a=P(-A,y,Dz,vx,vy,Dz),b2=P(A,y,Dz,vx,vy,Dz);ctx.moveTo(a[0],a[1]);ctx.lineTo(b2[0],b2[1])}
    ctx.setLineDash(ls);ctx.strokeStyle=col(lc,.62*fade(1)*R(1));ctx.stroke();
    const bb=L(1);if(bb>.02){ctx.strokeStyle=col(O.scanColor,bb*.85);ctx.stroke()}
    ctx.setLineDash([]);
    /* LiDAR points */
    if(O.points){
      const t=now/1000;
      for(const q of pts){let x,y,z;
        if(q.w===0){x=-A+q.u*2*A;y=1;z=q.v*Dz}else if(q.w===1){x=-A+q.u*2*A;y=-1;z=q.v*Dz}
        else if(q.w===2){x=-A;y=-1+q.u*2;z=q.v*Dz}else if(q.w===3){x=A;y=-1+q.u*2;z=q.v*Dz}
        else{x=-A+q.u*2*A;y=-1+q.v*2;z=Dz}
        const zf=z/Dz,p=P(x,y,z,vx,vy,Dz),b=L(zf),tw=.5+.5*Math.sin(t*3+q.p);
        const a=(.2+.5*tw*b)*fade(zf)*R(zf)+b*.7*tw; if(a<.03)continue;
        const s=(1+b*1.6)*(1-.5*zf);
        ctx.fillStyle=col(b>.15?O.scanColor:lc,a);ctx.fillRect(p[0]-s/2,p[1]-s/2,s,s);
        if(b>.4&&O.glow>0){ctx.fillStyle=col(O.scanColor,.12*O.glow*b);ctx.fillRect(p[0]-s*2,p[1]-s*2,s*4,s*4)}
      }
    }
    /* scan line + floor reflection */
    for(const s of sc){ if(s.env<.02)continue;
      const z=s.pz*Dz,c=[P(-A,-1,z,vx,vy,Dz),P(A,-1,z,vx,vy,Dz),P(A,1,z,vx,vy,Dz),P(-A,1,z,vx,vy,Dz)];
      if(O.reflection>0){const za=P(-A,1,Math.max(0,z-.35),vx,vy,Dz),zb=P(A,1,Math.min(Dz,z+.35),vx,vy,Dz);
        const gr=ctx.createLinearGradient(0,za[1],0,zb[1]);
        gr.addColorStop(0,col(O.scanColor,0));gr.addColorStop(.5,col(O.scanColor,O.reflection*.35*s.env));gr.addColorStop(1,col(O.scanColor,0));
        ctx.fillStyle=gr;ctx.fillRect(0,Math.min(za[1],zb[1]),W,Math.abs(zb[1]-za[1])+1)}
      ctx.lineWidth=1.2*clamp(O.scanWidth,.2,5);ctx.lineJoin='round';
      ctx.shadowColor=O.scanColor;ctx.shadowBlur=clamp(O.glow,0,1.5)*22;
      ctx.strokeStyle=col(O.scanColor,s.env);ctx.beginPath();ctx.moveTo(c[0][0],c[0][1]);
      for(let i=1;i<4;i++)ctx.lineTo(c[i][0],c[i][1]);ctx.closePath();ctx.stroke();ctx.shadowBlur=0;
    }
    /* cursor light + pings */
    ctx.globalCompositeOperation=light?'source-over':'lighter';
    if(O.interactive&&ptr.on){const r=240;g=ctx.createRadialGradient(ptr.x,ptr.y,0,ptr.x,ptr.y,r);
      g.addColorStop(0,col(O.scanColor,.16));g.addColorStop(1,col(O.scanColor,0));ctx.fillStyle=g;ctx.fillRect(ptr.x-r,ptr.y-r,r*2,r*2)}
    for(let i=pings.length-1;i>=0;i--){const p=pings[i],age=(now-p.t)/1800;
      if(age>1){pings.splice(i,1);continue}
      const r=age*Math.max(W,H)*.75,a=(1-age)*(1-age);
      ctx.lineWidth=2;ctx.shadowColor=O.pingColor;ctx.shadowBlur=O.glow*16;
      ctx.strokeStyle=col(O.pingColor,a);ctx.beginPath();ctx.arc(p.x,p.y,r,0,6.283);ctx.stroke();
      ctx.shadowBlur=0;ctx.strokeStyle=col(O.scanColor,a*.6);ctx.beginPath();ctx.arc(p.x,p.y,r*.82,0,6.283);ctx.stroke();
      if(O.reflection>0){ctx.fillStyle=col(O.pingColor,a*O.reflection*.25);
        ctx.beginPath();ctx.ellipse(p.x,H-6,r,Math.min(40,r*.18),0,0,6.283);ctx.fill()}
    }
    ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0;
    /* vignette */
    g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);
    g.addColorStop(0,`rgba(${dk},0)`);g.addColorStop(1,`rgba(${dk},${.75*sh})`);
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  }
  requestAnimationFrame(frame);
})();


/* AnimatedContent: scroll-driven GSAP reveal, vanilla version of the props you sent */
(function(){
  if(!window.gsap) return;
  const gsap=window.gsap, ST=window.ScrollTrigger; if(ST) gsap.registerPlugin(ST);
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const D={container:window,distance:100,direction:'vertical',reverse:false,duration:.8,ease:'power3.out',
    initialOpacity:0,animateOpacity:true,scale:1,blur:0,rotate:0,tilt:0,wipe:'none',threshold:.1,delay:0,
    stagger:0,staggerFrom:'start',trigger:'scroll',once:true,scrub:false,disappearAfter:0,
    disappearDuration:.5,disappearEase:'power3.in',onStart:null,onComplete:null,onDisappearanceComplete:null};
  const DIR={up:'to top',down:'to bottom',left:'to left',right:'to right'};
  function mask(w,p){const s=18,e=p*(100+s);
    if(w==='center')return`radial-gradient(ellipse closest-side at 50% 50%,#000 ${e-s}%,transparent ${e}%)`;
    return`linear-gradient(${DIR[w]},#000 ${e-s}%,transparent ${e}%)`}
  function AnimatedContent(el,opts){
    el=typeof el==='string'?document.querySelector(el):el; if(!el) return null;
    const o=Object.assign({},D,opts||{}); if(calm) return null;
    const sc=typeof o.container==='string'?document.querySelector(o.container)||window:o.container;
    const kids=o.stagger>0?Array.from(el.children):[el]; if(!kids.length) return null;
    const ax=o.direction==='horizontal'?'x':'y', off=(o.reverse?-1:1)*o.distance;
    const from={[ax]:off,scale:o.scale,rotation:o.rotate,rotationX:o.tilt,transformPerspective:900,transformOrigin:'50% 100%'};
    const to={[ax]:0,scale:1,rotation:0,rotationX:0,ease:o.ease,duration:o.duration};
    if(o.animateOpacity){from.autoAlpha=o.initialOpacity;to.autoAlpha=1}
    if(o.blur>0){from.filter=`blur(${o.blur}px)`;to.filter='blur(0px)';to.onComplete=()=>kids.forEach(k=>k.style.filter='')}
    gsap.set(kids,from);
    const prox={p:0}, wipe=o.wipe!=='none'&&(DIR[o.wipe]||o.wipe==='center');
    const setMask=()=>{const m=mask(o.wipe,prox.p);el.style.webkitMaskImage=el.style.maskImage=m};
    if(wipe) setMask();
    const scrub=o.scrub!==false&&o.scrub!==undefined;
    const tl=gsap.timeline({paused:true,defaults:{},
      onStart:o.onStart||undefined,
      onComplete:()=>{ if(wipe)el.style.webkitMaskImage=el.style.maskImage='';
        o.onComplete&&o.onComplete();
        if(o.disappearAfter>0&&!scrub) gsap.delayedCall(o.disappearAfter,()=>{
          gsap.to(kids,{[ax]:off,autoAlpha:o.animateOpacity?o.initialOpacity:1,scale:o.scale,
            duration:o.disappearDuration,ease:o.disappearEase,onComplete:o.onDisappearanceComplete||undefined})})}});
    const t=Object.assign({},to,{delay:scrub?0:o.delay,stagger:o.stagger>0?{each:o.stagger,from:o.staggerFrom}:0});
    delete t.onComplete; const bl=to.onComplete; if(bl) t.onComplete=bl;
    tl.to(kids,t,0);
    if(wipe) tl.to(prox,{p:1,duration:o.duration,delay:scrub?0:o.delay,ease:'none',onUpdate:setMask},0);
    if(o.trigger==='mount'||!ST){tl.play();return tl}
    const start=`top ${Math.round((1-o.threshold)*100)}%`;
    if(scrub){ST.create({trigger:el,scroller:sc,start,end:'top 35%',scrub:o.scrub===true?true:o.scrub,animation:tl});return tl}
    ST.create({trigger:el,scroller:sc,start,once:o.once,
      onEnter:()=>tl.restart(),onEnterBack:()=>{if(!o.once)tl.restart()},
      onLeaveBack:()=>{if(!o.once)tl.pause(0)}});
    return tl;
  }
  window.AnimatedContent=AnimatedContent;
  /* apply to the infinity_tech sections */
  AnimatedContent('.ticker .wrap',{wipe:'right',distance:0,duration:1.2,trigger:'mount',delay:.6});
  AnimatedContent('#filters',{stagger:.07,staggerFrom:'start',distance:30,scale:.9,duration:.6,ease:'back.out(1.6)'});
  AnimatedContent('#exchange .ex>div:first-child',{direction:'horizontal',reverse:true,distance:80,blur:6});
  AnimatedContent('#exchange .box',{direction:'horizontal',distance:80,scale:.96,tilt:12,duration:1,ease:'expo.out'});
  AnimatedContent('.supg>div:first-child',{direction:'horizontal',reverse:true,distance:80,blur:6});
  AnimatedContent('.sinfo',{stagger:.15,distance:40,delay:.2});
  AnimatedContent('.sform',{direction:'horizontal',distance:80,wipe:'left',duration:1,ease:'power3.out'});
  AnimatedContent('footer .wrap',{distance:30,threshold:.02});
  /* sections are shown/hidden by the page router, so re-measure after each page change */
  const rf=()=>setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),90);
  addEventListener('hashchange',rf);addEventListener('load',rf);
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a[href^="#"]'))rf()});
})();


/* RotatingText: vanilla version of the props you sent (letters swap with WAAPI) */
(function(){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const D={texts:[],effect:'slide',direction:'up',highlight:false,highlightColor:'#a855f7',rotationInterval:2000,blur:0,
    staggerDuration:0,staggerFrom:'first',splitBy:'characters',loop:true,auto:true,pauseOnHover:false,
    initial:null,animate:null,exit:null,transition:null,animatePresenceMode:'wait',animatePresenceInitial:false,
    onNext:null,mainClassName:'',splitLevelClassName:'',elementLevelClassName:'',colorize:null};
  const px=v=>typeof v==='number'?v+'px':v;
  function kf(s,bl){const t=[];if(s.rotateX!=null||s.rotateY!=null)t.push('perspective(500px)');
    if(s.x!=null)t.push(`translateX(${px(s.x)})`);if(s.y!=null)t.push(`translateY(${px(s.y)})`);
    if(s.scale!=null)t.push(`scale(${s.scale})`);if(s.rotateX!=null)t.push(`rotateX(${s.rotateX}deg)`);
    if(s.rotateY!=null)t.push(`rotateY(${s.rotateY}deg)`);if(s.rotate!=null)t.push(`rotate(${s.rotate}deg)`);
    const f=s.filter||(bl>0&&s.blur!==false?`blur(${bl}px)`:'blur(0px)');
    return{transform:t.join(' ')||'none',opacity:s.opacity!=null?s.opacity:1,filter:s.filter||(s._b?`blur(${s._b}px)`:'blur(0px)')}}
  function presets(o){const up=o.direction!=='down',b=o.blur,e=o.effect;
    const sg=up?1:-1;
    const P={
      slide:{i:{y:`${100*sg}%`,opacity:1},a:{y:0,opacity:1},x:{y:`${-120*sg}%`,opacity:1},d:450,ease:'cubic-bezier(.22,1,.36,1)'},
      flip:{i:{rotateX:-90*sg,opacity:0},a:{rotateX:0,opacity:1},x:{rotateX:90*sg,opacity:0},d:520,ease:'cubic-bezier(.22,1,.36,1)'},
      blur:{i:{opacity:0,_b:b||10},a:{opacity:1,_b:0},x:{opacity:0,_b:b||10},d:500,ease:'ease'},
      scale:{i:{scale:0,opacity:0},a:{scale:1,opacity:1},x:{scale:2,opacity:0},d:450,ease:'cubic-bezier(.22,1,.36,1)'},
      drop:{i:{y:'-120%',opacity:0},a:{y:0,opacity:1},x:{y:'40%',opacity:0},d:650,ease:'cubic-bezier(.3,1.7,.5,1)'}}[e]||null;
    const p=P||{i:{y:'100%'},a:{y:0},x:{y:'-120%'},d:450,ease:'ease'};
    if(b>0&&e!=='blur'){p.i._b=b;p.x._b=b;p.a._b=0}
    return p}
  function lum(h){const m=/^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec((h||'').trim());let r,g,b;
    if(m){let s=m[1];if(s.length===3)s=s.replace(/./g,'$&$&');const n=parseInt(s,16);r=n>>16&255;g=n>>8&255;b=n&255}
    else{const q=(h||'').match(/\d+/g);if(!q)return null;[r,g,b]=q.map(Number)}
    return(.299*r+.587*g+.114*b)/255}
  const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  function RotatingText(host,opts){
    host=typeof host==='string'?document.querySelector(host):host;if(!host)return null;
    const o=Object.assign({},D,opts||{});const texts=o.texts.length?o.texts:[host.textContent.trim()];
    const pre=presets(o), I=o.initial||pre.i, A=o.animate||pre.a, X=o.exit||pre.x, T=o.transition||{};
    const dur=(T.duration!=null?T.duration*1000:pre.d), ease=T.ease&&typeof T.ease==='string'?T.ease:pre.ease, tdelay=(T.delay||0)*1000;
    host.classList.add('rt-box');(o.mainClassName||'').split(' ').filter(Boolean).forEach(c=>host.classList.add(c));
    host.textContent='';
    const sr=document.createElement('rt-i');sr.className='rt-sr';host.appendChild(sr);
    const stage=document.createElement('rt-i');stage.className='rt-stage';stage.setAttribute('aria-hidden','true');host.appendChild(stage);
    let idx=0,layer=null,timer=null,hover=false,busy=false,queued=null;
    /* gradient colors come from the site's own palette */
    const cs=getComputedStyle(document.documentElement);
    const stops=['--cyan','--blue','--violet','--pink'].map(v=>cs.getPropertyValue(v).trim()).map(h=>{const s=h.replace('#','');const n=parseInt(s.length===3?s.replace(/./g,'$&$&'):s,16);return[n>>16&255,n>>8&255,n&255]});
    const grad=t=>{const k=[0,.35,.7,1];for(let i=0;i<3;i++)if(t<=k[i+1]){const u=(t-k[i])/(k[i+1]-k[i]);return mix(stops[i],stops[i+1],clamp01(u))}return stops[3]};
    const clamp01=v=>Math.max(0,Math.min(1,v));
    const hl=o.highlight?lum(o.highlightColor):null;
    if(o.highlight){host.classList.add('rt-hl');if(/gradient|^var\(/.test(o.highlightColor))host.style.backgroundImage=o.highlightColor.replace(/^var\(--grad\)$/,'var(--grad)');else host.style.backgroundColor=o.highlightColor;host.style.color=hl!=null&&hl>.55?'#000':'#fff'}
    function split(text){
      let groups;
      if(o.splitBy==='characters')groups=text.split(' ').map(w=>Array.from(w));
      else if(o.splitBy==='words')groups=text.split(' ').map(w=>[w]);
      else if(o.splitBy==='lines')groups=text.split('\n').map(w=>[w]);
      else groups=text.split(o.splitBy).map(w=>[w]);
      return groups}
    function build(text){
      const el=document.createElement('rt-i');el.className='rt-layer';
      const groups=split(text),all=[];let n=groups.reduce((s,g)=>s+g.length,0),k=0;
      groups.forEach((g,gi)=>{const w=document.createElement('rt-i');w.className='rt-w '+o.splitLevelClassName;
        g.forEach(ch=>{const c=document.createElement('rt-i');c.className='rt-c '+o.elementLevelClassName;c.textContent=ch;
          if(!o.highlight){const rgb=grad(n>1?k/(n-1):0);c.style.color=`rgb(${rgb})`}
          w.appendChild(c);all.push(c);k++});
        el.appendChild(w);
        if(gi<groups.length-1){el.appendChild(document.createTextNode(o.splitBy==='lines'?'\n':o.splitBy==='characters'||o.splitBy==='words'?' ':''))}});
      return{el,all}}
    function dl(i,n){const s=o.staggerDuration*1000,f=o.staggerFrom;
      if(f==='first')return i*s;if(f==='last')return(n-1-i)*s;if(f==='center')return Math.abs(Math.floor(n/2)-i)*s;
      if(f==='random')return Math.abs(Math.floor(Math.random()*n)-i)*s;return Math.abs((+f||0)-i)*s}
    function run(items,from,to,fill){
      const n=items.length;
      return Promise.all(items.map((c,i)=>{const a=c.animate([kf(from),kf(to)],{duration:dur,delay:dl(i,n)+tdelay,easing:ease,fill:'both'});
        return a.finished.catch(()=>{})}))}
    function setText(text){sr.textContent=text}
    let rz=null;
    function resize(w0){ /* highlight block: glide from the old width to the new one, then go back to auto */
      if(!o.highlight)return;const w1=host.getBoundingClientRect().width;
      if(!(w0>0)||Math.abs(w0-w1)<1)return;
      host.style.width=w0+'px';host.getBoundingClientRect();host.style.width=w1+'px';
      clearTimeout(rz);rz=setTimeout(()=>{host.style.width=''},520)}
    async function show(i,first){
      if(busy){queued=i;return}busy=true;
      const old=layer,text=texts[i],w0=host.getBoundingClientRect().width;setText(text);
      const nb=build(text);
      if(old&&!calm){
        if(o.animatePresenceMode==='sync'){old.el.classList.add('rt-old');stage.appendChild(nb.el);
          const p=run(old.all,A,X);if(o.highlight)resize(w0);await Promise.all([run(nb.all,I,A),p]);old.el.remove()}
        else{await run(old.all,A,X);old.el.remove();stage.appendChild(nb.el);if(o.highlight)resize(w0);await run(nb.all,I,A)}
      }else{if(old)old.el.remove();stage.appendChild(nb.el);
        if(!calm&&(!first||o.animatePresenceInitial))await run(nb.all,I,A);else nb.all.forEach(c=>c.style.cssText+=';')}
      layer=nb;idx=i;busy=false;
      if(!first&&o.onNext)o.onNext(i);
      if(queued!=null){const q=queued;queued=null;show(q)}else sched()}
    function sched(){clearTimeout(timer);if(!o.auto||calm||texts.length<2)return;
      timer=setTimeout(()=>{if(hover&&o.pauseOnHover){sched();return}api.next()},o.rotationInterval)}
    const api={
      next(){const n=idx+1>=texts.length?(o.loop?0:idx):idx+1;if(n!==idx)show(n)},
      previous(){const n=idx-1<0?(o.loop?texts.length-1:idx):idx-1;if(n!==idx)show(n)},
      jumpTo(i){const n=Math.max(0,Math.min(texts.length-1,i));if(n!==idx)show(n)},
      reset(){if(idx!==0)show(0)},destroy(){clearTimeout(timer)}};
    if(o.pauseOnHover){host.addEventListener('pointerenter',()=>hover=true);host.addEventListener('pointerleave',()=>hover=false)}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else sched()});
    show(0,true);
    host.rotatingText=api;return api}
  window.RotatingText=RotatingText;
})();


/* DrawText: outline draws on, then fills. SVG glyphs + GSAP, vanilla version of the props you sent */
(function(){
  const gsap=window.gsap; if(!gsap) return;
  if(window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  const NS='http://www.w3.org/2000/svg', calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const D={text:'Draw Attention',strokeColor:'#A78BFA',fillColor:'currentColor',strokeWidth:1.4,drawDuration:1.6,fillDelay:.2,
    stagger:.05,ease:'power2.out',trigger:'mount',fillMode:'wipe',wipeFrom:'left',fontSize:128,fontWeight:800,fontFamily:'inherit',
    letterSpacing:-4,reverse:false,strokeStyle:'solid',dashLength:10,marching:false,hoverRedraw:false,shadow:false,shadowColor:null,
    className:'',style:{},align:'left'};
  let uid=0;
  const mk=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
  async function DrawText(host,opts){
    host=typeof host==='string'?document.querySelector(host):host; if(!host) return null;
    const o=Object.assign({},D,opts||{}), id='dt'+(++uid), cs=getComputedStyle(host);
    const fam=o.fontFamily==='inherit'?cs.fontFamily:o.fontFamily, font=`${o.fontWeight} ${o.fontSize}px ${fam}`;
    try{await document.fonts.load(font,String(o.text))}catch(e){}
    const c2=document.createElement('canvas').getContext('2d'); c2.font=font;
    const lines=String(o.text).split('\n'), lh=o.fontSize*1.2, pad=Math.ceil(o.strokeWidth*2+(o.shadow?10:0));
    const chars=[]; let maxW=0;
    const lw=lines.map(ln=>Array.from(ln).reduce((s,ch)=>s+c2.measureText(ch).width+o.letterSpacing,0)-o.letterSpacing);maxW=Math.max(0,...lw);
    lines.forEach((ln,li)=>{let x=o.align==='center'?(maxW-lw[li])/2:0;
      for(const ch of Array.from(ln)){const w=c2.measureText(ch).width;
        if(ch.trim())chars.push({ch,x,w,top:li*lh,y:li*lh+o.fontSize*.98});
        x+=w+o.letterSpacing}
      });
    host.setAttribute('aria-label',String(o.text).replace(/\n/g,' '));
    host.textContent=''; (o.className||'').split(' ').filter(Boolean).forEach(k=>host.classList.add(k)); Object.assign(host.style,o.style);
    const svg=mk('svg',{viewBox:`${-pad} ${-pad} ${maxW+pad*2} ${lines.length*lh+pad*2}`,'aria-hidden':'true',focusable:'false'},host);
    svg.style.cssText=`display:block;width:100%;max-width:${Math.ceil(maxW+pad*2)}px;height:auto;overflow:visible`;
    const defs=mk('defs',{},svg); let fill=o.fillColor;
    if(fill==='gradient'){const cs2=getComputedStyle(document.documentElement);
      const g=mk('linearGradient',{id:id+'g',gradientUnits:'userSpaceOnUse',x1:0,y1:0,x2:Math.max(1,maxW),y2:0},defs);
      ['--cyan','--blue','--violet','--pink'].forEach((v,i)=>mk('stop',{offset:[0,.35,.7,1][i],'stop-color':cs2.getPropertyValue(v).trim()||'#fff'},g));
      fill=`url(#${id}g)`}
    const txt=(c,extra)=>mk('text',Object.assign({x:c.x,y:c.y,'font-family':fam,'font-size':o.fontSize,'font-weight':o.fontWeight},extra));
    const style=o.strokeStyle, dash=Math.max(1,o.dashLength), gap=style==='dotted'?dash:dash*.8;
    const draw=[],vis=[],dashEls=[],fills=[],shadows=[],clips=[];
    chars.forEach((c,i)=>{
      const L=(c.w+o.fontSize)*3, grp=mk('g',{},svg);
      if(o.shadow){const s=txt(c,{fill:o.shadowColor||o.strokeColor});s.style.filter='blur(3px)';grp.appendChild(s);shadows.push(s)}
      if(o.fillMode!=='none'){const f=txt(c,{fill});grp.appendChild(f);fills.push(f);
        if(o.fillMode==='wipe'){const cp=mk('clipPath',{id:`${id}c${i}`},defs),bx=c.x-3,bw=c.w+6,by=c.top-2,bh=lh+4;
          const r=mk('rect',{x:bx,y:by,width:bw,height:bh},cp);f.setAttribute('clip-path',`url(#${id}c${i})`);clips.push({r,bx,bw,by,bh})}}
      const base={fill:'none',stroke:o.strokeColor,'stroke-width':o.strokeWidth,'stroke-linejoin':'round'};
      if(style==='solid'){const t=txt(c,Object.assign({},base,{'stroke-dasharray':L,'stroke-linecap':'butt'}));t._L=L;grp.appendChild(t);draw.push(t);vis.push(t)}
      else{const m=mk('mask',{id:`${id}m${i}`,maskUnits:'userSpaceOnUse',x:c.x-pad-10,y:c.top-pad,width:c.w+pad*2+20,height:lh+pad*2},defs);
        const mt=mk('text',{x:c.x,y:c.y,'font-family':fam,'font-size':o.fontSize,'font-weight':o.fontWeight,fill:'none',stroke:'#fff','stroke-width':o.strokeWidth+4,'stroke-dasharray':L},m);mt._L=L;draw.push(mt);
        const t=txt(c,Object.assign({},base,{'stroke-dasharray':style==='dotted'?`0.01 ${dash}`:`${dash} ${gap}`,'stroke-linecap':style==='dotted'?'round':'butt',mask:`url(#${id}m${i})`}));
        grp.appendChild(t);vis.push(t);dashEls.push(t)}
    });
    const n=chars.length, period=style==='dotted'?dash:dash+gap;
    gsap.set(draw,{strokeDashoffset:(i,t)=>t._L});
    const loop=o.trigger==='loop';
    const tl=gsap.timeline({paused:true,repeat:loop?-1:0,yoyo:loop,repeatDelay:loop?.6:0});
    chars.forEach((c,k)=>{const j=o.reverse?n-1-k:k,t0=j*o.stagger,tf=t0+o.drawDuration+o.fillDelay;
      tl.fromTo(draw[k],{strokeDashoffset:draw[k]._L},{strokeDashoffset:0,duration:o.drawDuration,ease:o.ease},t0);
      if(o.fillMode==='fade')tl.fromTo(fills[k],{opacity:0},{opacity:1,duration:.7,ease:'power1.out'},tf);
      if(o.fillMode==='wipe'){const q=clips[k],w=o.wipeFrom,A={},B={};
        if(w==='left'){A.width=0;B.width=q.bw}
        else if(w==='right'){A.x=q.bx+q.bw;A.width=0;B.x=q.bx;B.width=q.bw}
        else if(w==='top'){A.height=0;B.height=q.bh}
        else{A.y=q.by+q.bh;A.height=0;B.y=q.by;B.height=q.bh}
        tl.fromTo(q.r,{attr:A},{attr:B,duration:.8,ease:'power2.inOut'},tf)}
      if(o.shadow)tl.fromTo(shadows[k],{opacity:0,x:0,y:0},{opacity:.4,x:3,y:6,duration:.8,ease:'power2.out'},tf)});
    if(o.fillMode==='wipe')clips.forEach(q=>{const w=o.wipeFrom;
      gsap.set(q.r,{attr:w==='left'?{width:0}:w==='right'?{x:q.bx+q.bw,width:0}:w==='top'?{height:0}:{y:q.by+q.bh,height:0}})});
    if(o.fillMode==='fade')gsap.set(fills,{opacity:0});
    if(o.shadow)gsap.set(shadows,{opacity:0});
    let drawn=false,redrawing=false,marchTw=null;
    tl.eventCallback('onComplete',()=>{drawn=true;
      if(o.marching&&dashEls.length&&!marchTw)marchTw=gsap.to(dashEls,{strokeDashoffset:-period,duration:period/14,ease:'none',repeat:-1})});
    const redraw=()=>{if(redrawing||!drawn)return;redrawing=true;
      gsap.to(vis,{opacity:0,duration:.25,onComplete:()=>{
        gsap.set(draw,{strokeDashoffset:(i,t)=>t._L});gsap.set(vis,{opacity:1});
        gsap.to(draw,{strokeDashoffset:0,duration:o.drawDuration,ease:o.ease,stagger:o.stagger,onComplete:()=>{redrawing=false}})}})};
    if(o.hoverRedraw&&o.trigger!=='hover')host.addEventListener('pointerenter',redraw);
    if(calm){tl.progress(1);drawn=true}
    else if(o.trigger==='hover')host.addEventListener('pointerenter',()=>tl.restart());
    else if(o.trigger==='scroll'&&window.ScrollTrigger)ScrollTrigger.create({trigger:host,start:'top 92%',once:true,onEnter:()=>tl.play()});
    else tl.play();
    return{timeline:tl,replay:()=>tl.restart(),destroy:()=>{tl.kill();if(marchTw)marchTw.kill()}};
  }
  window.DrawText=DrawText;
  [['#shop h2',null],['#exchange h2',null],['#support h2','Talk to our\nsupport team']].forEach(([s,t])=>{
    const h=document.querySelector(s); if(!h) return;
    const cs=getComputedStyle(h);
    DrawText(h,{text:t||h.textContent.trim().replace(/\s+/g,' '),fontSize:parseFloat(cs.fontSize)||44,fontWeight:cs.fontWeight,
      letterSpacing:parseFloat(cs.letterSpacing)||0,strokeColor:'#00E5FF',fillColor:'gradient',strokeWidth:1.2,trigger:'scroll',
      wipeFrom:'left',shadow:true,shadowColor:'#7B00FF',drawDuration:1.3,stagger:.04});
  });
})();

/* Hero headline: "Technology that powers the [word] future", only the word in the block rotates */
(function(){
  if(!window.RotatingText) return;
  const h=document.getElementById('rotText'); if(!h) return;
  RotatingText(h,{texts:['digital','crypto','smart','infinite'],effect:'blur',blur:10,highlight:true,highlightColor:'var(--grad)',
    rotationInterval:2400,staggerDuration:.025,staggerFrom:'first',splitBy:'characters',animatePresenceMode:'wait',animatePresenceInitial:false});
})();

/* result popup: Order is done / could not send */
const dm=$('#dmodal');
let retryFn=null;
function showResult(ok,text,note,retry){
  retryFn=retry||null;
  $('#dBox').classList.toggle('err',!ok); $('#dTitle').textContent=ok?'Request Sent Successfully':'Request Not Sent'; $('#dTxt').textContent=text;
  const n=$('#dNote'); n.textContent=note||''; n.hidden=!note; $('#dRetry').hidden=ok;
  dm.classList.add('open'); dm.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; (ok?$('#dClose'):$('#dRetry')).focus();
}
function closeResult(){dm.classList.remove('open');dm.setAttribute('aria-hidden','true');document.body.style.overflow=om.classList.contains('open')?'hidden':''}
$('#dClose').onclick=closeResult;
$('#dRetry').onclick=()=>{closeResult();if(retryFn)retryFn()};
dm.addEventListener('click',e=>{if(e.target===dm)closeResult()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dm.classList.contains('open')){e.stopImmediatePropagation();closeResult()}},true);
