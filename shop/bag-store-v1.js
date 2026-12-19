'use strict';
const $ = id => document.getElementById(id);
const drawings = {
denim:'<path fill="url(#wash)" d="M123 53L82 68 46 94 9 308 55 322 87 181 81 351Q160 380 239 351L233 181 265 322 311 308 274 94 238 68 197 53 183 32H137Z"/><path fill="#3e5771" d="M123 53L137 32H183L197 53 160 88Z"/><path fill="#9ab6cb" d="M121 51L137 32 160 88 129 112ZM199 51L183 32 160 88 191 112Z"/><path d="M155 86V363M166 86V363M92 123H143V177L118 186 92 177ZM177 123H228V177L203 186 177 177ZM92 132L118 143 143 132M177 132L203 143 228 132M12 290L59 304M308 290L261 304M46 95L76 138M274 95L244 138M86 340Q160 366 234 340" fill="none"/>'+[104,146,188,230,272,314,350].map(y=>'<circle cx="160" cy="'+y+'" r="3" fill="#eee0bb"/>').join(''),
tee:'<path fill="url(#coal)" d="M123 54Q160 77 197 54L248 70 306 152 254 184 232 153 240 343Q160 356 80 343L88 153 66 184 14 152 72 70Z"/><path fill="none" d="M112 57Q160 131 208 57M123 54Q160 107 197 54M72 70L88 153M248 70L232 153M80 333Q160 346 240 333M20 145L71 177M300 145L249 177"/>',
cargo:'<path fill="url(#coal)" d="M87 22H233L249 116 264 375 179 381 160 172 141 381 56 375 71 116Z"/><path fill="#292b2b" d="M70 135H134V221L64 217ZM250 135H186V221L256 217Z"/><path fill="none" d="M84 44H236M73 105L111 62M247 105L209 62M70 153L106 162 134 153M250 153L214 162 186 153M58 363L141 369M262 363L179 369M160 46V150M158 44L144 98M164 44L179 95"/>',
watch:'<rect x="119" y="14" width="82" height="372" rx="25" fill="#845337"/><rect x="127" y="23" width="66" height="354" rx="20" fill="none" stroke-dasharray="4 3"/><circle cx="160" cy="200" r="100" fill="#b3b6b6"/><circle cx="160" cy="200" r="91" fill="#172d54"/>'+Array.from({length:12},(unused,i)=>'<path transform="rotate('+i*30+' 160 200)" stroke="white" stroke-width="4" d="M160 117v12"/>').join('')+'<g fill="#304774"><circle cx="119" cy="200" r="19"/><circle cx="201" cy="200" r="19"/><circle cx="160" cy="241" r="19"/></g><path stroke="white" stroke-width="5" fill="none" d="M129 169L160 200 209 156"/>'
};
function art(node,p){
if(p.photo){
const img=new Image(); img.alt=p.name; img.src=p.photo;
img.onerror=()=>art(node,{...p,photo:""}); node.replaceChildren(img);return;
}
const key=node.id||p.id;
node.innerHTML='<svg viewBox="0 0 320 400" aria-hidden="true"><defs>'+
[['wash','#526e89','#92aec4'],['coal','#131515','#363839']].map(([id,a,b])=>
'<linearGradient id="'+id+key+'"><stop stop-color="'+a+'"/><stop offset=".45" stop-color="'+b+'"/><stop offset="1" stop-color="'+a+'"/></linearGradient>').join('')+
'</defs><g stroke="'+(p.id==='denim'?'#c6d6db':'#767877')+'" stroke-width="1.4">'+drawings[p.id].replaceAll('#wash)', '#wash'+key+')').replaceAll('#coal)', '#coal'+key+')')+'</g></svg>';
}
function ready(){return false}
function button(text,action){
const b=document.createElement('button');b.textContent=text;b.onclick=action;return b;
}
const bagKey='drillions.shop.bag.1';
const usd=c=>'$'+(c/100).toFixed(2);
function readBag(){
try{
const rows=JSON.parse(localStorage.getItem(bagKey)||'[]');
if(!Array.isArray(rows))return [];
const seen=new Set();
return rows.filter(r=>{
const product=shop.items.find(x=>x.id===r?.id);
const key=r?.id+'|'+r?.size;
if(!product||typeof r.size!=='string'||!Object.hasOwn(product.sizes,r.size)||seen.has(key)||!Number.isInteger(r.qty)||r.qty<1||r.qty>99)return false;
seen.add(key);return true;
});
}catch{return []}
}
let bag=readBag();
function changeBag(id,size,by){
const row=bag.find(r=>r.id===id&&r.size===size);
if(row)row.qty=Math.min(99,row.qty+by);else if(by>0)bag.push({id,size,qty:by});
bag=bag.filter(r=>r.qty>0);
try{localStorage.setItem(bagKey,JSON.stringify(bag))}catch{$('storageWarning').hidden=false}
drawBag();
}
function drawBag(){
$('openBag').textContent='Bag ('+bag.reduce((n,r)=>n+r.qty,0)+')';
$('bagLines').replaceChildren();
let sum=0;
for(const r of bag){
const p=shop.items.find(x=>x.id===r.id);
const line=document.createElement('article');
line.innerHTML='<div class="thumb"></div><div><b></b><small></small><div class="quantity"></div></div><strong></strong>';
art(line.querySelector('.thumb'),p);
line.querySelector('b').textContent=p.name;
line.querySelector('small').textContent=r.size+' · '+(p.sizes[r.size].available?'In stock':'Coming soon');
const adjust=n=>changeBag(r.id,r.size,n);
const minus=button('−',()=>adjust(-1)),plus=button('+',()=>adjust(1)),remove=button('Remove',()=>adjust(-r.qty));
plus.disabled=r.qty>=99;
for(const [b,label] of [[minus,'Decrease'],[plus,'Increase'],[remove,'Remove']])b.setAttribute('aria-label',label+' '+p.name+' '+r.size);
line.querySelector('.quantity').append(minus,String(r.qty),plus,remove);
const amount=Math.round(p.price*100)*r.qty;sum+=amount;
line.querySelector('strong').textContent=usd(amount);
$('bagLines').append(line);
}
if(!bag.length)$('bagLines').textContent='Your bag is empty. Select a product and size to save it here.';
$('subtotal').textContent=usd(sum);
}
function openBag(){drawBag();$('bag').showModal()}
$('openBag').onclick=openBag;
$('keep').onclick=$('closeBag').onclick=()=>$('bag').close();
window.addEventListener('storage',e=>{if(e.key===bagKey){bag=readBag();drawBag()}});

let currentGroup='All',refreshDetail=null;
function received(p){return Object.values(p.sizes).some(v=>v.available)}
function details(p){
let chosen=null;
refreshDetail=()=>{
$('name').textContent=p.name;$('description').textContent=p.description;
$('price').textContent='$'+p.price.toFixed(2);art($('art'),p);select(chosen);
};
art($('art'),p);
for(const field of ['name','brand','description'])$(field).textContent=p[field];
$('price').textContent='$'+p.price.toFixed(2);
function select(size){
chosen=size;
for(const b of $('sizes').children)b.setAttribute('aria-pressed',String(b.textContent===size));
$('addBag').disabled=!size;
$('addBag').textContent=size?'Save to bag +':'Choose a size';
$('addBag').onclick=()=>{
if(!size)return;
changeBag(p.id,size,1);$('detail').close();openBag();
};
$('availability').textContent=size?(p.sizes[size].available?'In stock · Checkout closed':'Coming soon · Save for later'):'Select your size';
}
const names=Object.keys(p.sizes);
$('sizes').replaceChildren(...names.map(n=>button(n,()=>select(n))));
select(names.length===1?names[0]:null);
$('detail').showModal();
}
function render(group){
currentGroup=group;
$('filters').replaceChildren(...['All','Tops','Bottoms','Accessories'].map(g=>{
const b=button(g,()=>render(g));b.setAttribute('aria-pressed',String(g===group));return b;
}));
$('products').replaceChildren(...shop.items.filter(p=>group==='All'||group===p.group).map(p=>{
const b=button('',()=>details(p));b.className='card';
const frame=document.createElement('span');frame.className='frame';art(frame,p);
const label=document.createElement('span');label.className='type';label.textContent=ready(p)?'Shop now':received(p)?'In stock · Coming soon':'Coming soon';
const title=document.createElement('b');title.textContent=p.name;
b.append(frame,label,title,'$'+p.price.toFixed(2));return b;
}));
}
$('policy').textContent=shop.terms.trim()||'We are preparing our first release. Shipping costs and return terms will be published before orders open.';
$('close').onclick=()=>$('detail').close();
art($('feature'),shop.items.find(p=>p.id==='denim'));
// Public read-only availability. Never put a secret or service-role key here.
const stockEndpoint='https://pjipcgpyvsiicyyouxpt.supabase.co/rest/v1/rpc/drillions_shop_availability';
const publicKey='sb_publishable_o5NFZ6L-_fkpCjZ4wMkY1w_U51NEfaA';
function applyStock(rows){
const variants=shop.items.flatMap(p=>Object.entries(p.sizes).map(([size,v])=>[p.id,size,v]));
const valid=Array.isArray(rows)&&variants.every(([id,size])=>
rows.filter(r=>r?.product_id===id && r.variant===size && typeof r.available==='boolean').length===1);
for(const [id,size,v] of variants){
v.available=valid && rows.some(r=>r?.product_id===id && r.variant===size && r.available===true);
}
$('status').textContent=shop.items.some(ready)?'Select styles available':
shop.items.some(received)?'Arriving now · Sales opening soon':'Coming soon';
render(currentGroup);drawBag();
if(refreshDetail && $('detail').open)refreshDetail();
return valid;
}
let loading=false;
async function syncStock(){
if(loading)return;
loading=true;
const controller=new AbortController();
const timer=setTimeout(()=>controller.abort(),8000);
try{
const response=await fetch(stockEndpoint,{headers:{apikey:publicKey},cache:'no-store',signal:controller.signal});
const listing=await fetch(stockEndpoint.replace('drillions_shop_availability','drillions_listing'),{headers:{apikey:publicKey},cache:'no-store',signal:controller.signal});
if(!listing.ok)throw Error('Catalog unavailable');
const items=await listing.json();
if(!shop.items.every(p=>items.some(row=>row.product_id===p.id&&Number(row.price)>0)))throw Error('Incomplete catalog');
for(const p of shop.items){
const row=items.find(item=>item.product_id===p.id);
Object.assign(p,{name:row.title,description:row.description,photo:row.photo,price:Number(row.price)});
}
art($('feature'),shop.items.find(p=>p.id==='denim'));
if(!response.ok||!applyStock(await response.json()))throw Error('No complete stock data');
}catch{
applyStock([]);
console.warn('Drillions stock unavailable. Orders are paused.');
}finally{clearTimeout(timer);loading=false}
}
applyStock([]);
syncStock();
window.addEventListener('pageshow',event=>{if(event.persisted)syncStock()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncStock()});
setInterval(()=>{if(!document.hidden)syncStock()},60000);
