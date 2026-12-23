export async function placeOrder(order){
  try{const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(order)});if(!r.ok)throw new Error((await r.json()).error);
    return await r.json();}
  catch{ // static hosting fallback: keep order locally
    return{id:'DRB-'+Math.random().toString(36).slice(2,7).toUpperCase(),...order,
      status:'placed',placedAt:new Date().toISOString(),offline:true};}
}
