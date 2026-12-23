import fs from 'node:fs';const FILE=new URL('./orders.json',import.meta.url);
export const load=()=>{try{return JSON.parse(fs.readFileSync(FILE,'utf8'));}catch{return[];}};
export const save=orders=>fs.writeFileSync(FILE,JSON.stringify(orders,null,2));
export function createOrder(data,totals){const orders=load();
  const order={id:'DRB-'+Math.random().toString(36).slice(2,7).toUpperCase(),
    ...data,totals,status:'placed',placedAt:new Date().toISOString()};
  orders.push(order);save(orders);return order;}
