import {byId} from './menu-data.js';import {bill} from './promo.js';
export class Cart{
  constructor(){this.items=new Map(JSON.parse(localStorage.getItem('darbar-cart')||'[]'));this.promo='';}
  save(){localStorage.setItem('darbar-cart',JSON.stringify([...this.items]));}
  add(id){this.items.set(id,(this.items.get(id)||0)+1);this.save();}
  setQty(id,q){q<=0?this.items.delete(id):this.items.set(id,q);this.save();}
  clear(){this.items.clear();this.promo='';this.save();}
  get count(){return[...this.items.values()].reduce((a,b)=>a+b,0);}
  get subtotal(){return[...this.items].reduce((s,[id,q])=>s+byId(id).price*q,0);}
  totals(){return bill(this.subtotal,this.promo);}
  render(el,billEl){
    document.querySelector('#cartBadge').textContent=this.count;
    el.innerHTML=[...this.items].map(([id,q])=>{const d=byId(id);return `<div class="card">
      ${d.emoji} <b>${d.name}</b> ₹${d.price} ×
      <button data-dec="${id}">−</button> ${q} <button data-inc="${id}">+</button>
      = ₹${d.price*q}</div>`;}).join('')||'<p>Your thali is empty.</p>';
    el.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{this.add(b.dataset.inc);this.render(el,billEl);});
    el.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{this.setQty(b.dataset.dec,this.items.get(b.dataset.dec)-1);this.render(el,billEl);});
    const t=this.totals();
    billEl.innerHTML=`<p>Subtotal ₹${t.subtotal} • Discount −₹${t.discount} • Delivery ₹${t.delivery} • GST ₹${t.gst}</p>
      <h3>Total ₹${t.total}</h3><p>👑 Earn ${t.crownPoints} Crown Points ${t.subtotal<499?`• Add ₹${499-t.subtotal} more for free delivery`:''}</p>`;
  }
}
