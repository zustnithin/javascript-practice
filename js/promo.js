export const PROMOS={ROYAL20:{type:'pct',value:20,cap:200,label:'20% off up to ₹200'},
FIRSTFEAST:{type:'pct',value:30,cap:250,label:'30% first feast up to ₹250'},
FREEDEL:{type:'freedel',value:0,label:'Free delivery'}};
export function applyPromo(code,subtotal){
  const p=PROMOS[(code||'').trim().toUpperCase()];
  if(!p)return{ok:false,error:'Invalid promo code',discount:0,freeDelivery:false};
  if(p.type==='pct')return{ok:true,discount:Math.min(Math.round(subtotal*p.value/100),p.cap),freeDelivery:false,label:p.label};
  return{ok:true,discount:0,freeDelivery:true,label:p.label};
}
export function bill(subtotal,promoCode=''){
  const promo=applyPromo(promoCode,subtotal);
  const delivery=subtotal===0||subtotal>=499||promo.freeDelivery?0:49;
  const gst=Math.round((subtotal-promo.discount)*0.05);
  return{subtotal,discount:promo.discount,delivery,gst,
    total:subtotal-promo.discount+delivery+gst,
    crownPoints:Math.floor((subtotal-promo.discount)/10),promo};
}
