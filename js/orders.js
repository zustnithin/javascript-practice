export const STAGES=['placed','preparing','on-the-way','delivered'];
export const stageLabel=s=>({'placed':'Order placed','preparing':'In the royal kitchen',
 'on-the-way':'Rider on the way','delivered':'Delivered 👑'}[s]||s);
export function loadOrders(){return JSON.parse(localStorage.getItem('darbar-orders')||'[]');}
export function saveOrder(order){const o=loadOrders();o.unshift(order);
 localStorage.setItem('darbar-orders',JSON.stringify(o));return o;}
export function renderOrders(el,{onReorder}={}){
  const orders=loadOrders();
  el.innerHTML=orders.map(o=>`<article class="card"><h3>${o.id} • ₹${o.totals.total}</h3>
   <p>${stageLabel(o.status)} • ${new Date(o.placedAt).toLocaleString('en-IN')}</p>
   <progress max="3" value="${Math.max(0,STAGES.indexOf(o.status))}"></progress>
   <p>👑 ${o.totals.crownPoints} Crown Points earned</p>
   <div>${[1,2,3,4,5].map(n=>`<button data-rate="${o.id}:${n}">${(o.rating||0)>=n?'★':'☆'}</button>`).join('')}</div>
   <button data-reorder="${o.id}" class="cta">Reorder</button>
   ${o.status==='placed'?`<button data-cancel="${o.id}">Cancel order</button>`:''}</article>`).join('')
   ||'<p>No orders yet. The Darbar awaits.</p>';
  el.querySelectorAll('[data-reorder]').forEach(b=>b.onclick=()=>{
    const o=orders.find(x=>x.id===b.dataset.reorder);onReorder&&onReorder(o);});
  el.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{
    const[id,n]=b.dataset.rate.split(':');const all=loadOrders();
    all.find(x=>x.id===id).rating=+n;localStorage.setItem('darbar-orders',JSON.stringify(all));
    renderOrders(el,{onReorder});});
  el.querySelectorAll('[data-cancel]').forEach(b=>b.onclick=()=>{
    const all=loadOrders();all.find(x=>x.id===b.dataset.cancel).status='cancelled';
    localStorage.setItem('darbar-orders',JSON.stringify(all));renderOrders(el,{onReorder});});
}
// Demo live tracking: advance placed orders every 45s.
export function startTracking(el,opts){setInterval(()=>{const all=loadOrders();let changed=false;
  for(const o of all){const i=STAGES.indexOf(o.status);
    if(i>=0&&i<3&&Date.now()-new Date(o.placedAt)>45000*(i+1)){o.status=STAGES[i+1];changed=true;}}
  if(changed){localStorage.setItem('darbar-orders',JSON.stringify(all));renderOrders(el,opts);}},15000);}
