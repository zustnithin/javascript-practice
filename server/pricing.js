// Server-side pricing: never trust totals sent by the browser.
export const PRICES={'biryani-hyd':349,'biryani-veg':249,'butter-chicken':379,paneer:299,dal:229,
rogan:449,kebab:329,tikka:279,samosa:179,naan:69,paratha:89,kulcha:129,gulab:149,kulfi:169,falooda:199};
const PROMOS={ROYAL20:[20,200],FIRSTFEAST:[30,250]};
export function priceOrder(items,promoCode=''){
  if(!Array.isArray(items)||!items.length)throw new Error('Empty order');
  let subtotal=0;
  for(const [id,qty] of items){if(!(id in PRICES)||!Number.isInteger(qty)||qty<1||qty>20)
    throw new Error('Invalid item '+id);subtotal+=PRICES[id]*qty;}
  const code=(promoCode||'').toUpperCase();
  const discount=PROMOS[code]?Math.min(Math.round(subtotal*PROMOS[code][0]/100),PROMOS[code][1]):0;
  const delivery=subtotal>=499||code==='FREEDEL'?0:49;
  const gst=Math.round((subtotal-discount)*0.05);
  return{subtotal,discount,delivery,gst,total:subtotal-discount+delivery+gst,
    crownPoints:Math.floor((subtotal-discount)/10)};
}
