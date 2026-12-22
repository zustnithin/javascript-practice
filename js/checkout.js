export function validateCheckout({name,phone,address}){
  if(!name||name.trim().length<3)return'Enter your full name';
  if(!/^[6-9]\d{9}$/.test((phone||'').replace(/\s/g,'')))return'Enter a valid 10-digit Indian mobile number';
  if(!address||address.trim().length<12)return'Enter a complete delivery address';
  return'';
}
export function wireCheckout(cart,onOrder){
  checkoutBtn.onclick=()=>{if(!cart.count){alert('Your thali is empty');return;}
    checkout.hidden=false;checkout.scrollIntoView({behavior:'smooth'});};
  checkoutForm.onsubmit=e=>{e.preventDefault();
    const data=Object.fromEntries(new FormData(checkoutForm));
    const err=validateCheckout(data);formError.textContent=err;if(err)return;
    onOrder({...data,items:[...cart.items],totals:cart.totals(),promo:cart.promo});
    cart.clear();checkoutForm.reset();checkout.hidden=true;};
}
