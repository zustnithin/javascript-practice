import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
import {priceOrder} from './pricing.js';import {load,createOrder} from './store.js';
const root=process.cwd();
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json'};
const send=(res,code,body,type='application/json')=>{res.writeHead(code,{'Content-Type':type});
  res.end(type==='application/json'?JSON.stringify(body):body);};
http.createServer(async(req,res)=>{
  if(req.url==='/api/orders'&&req.method==='GET')return send(res,200,load());
  if(req.url==='/api/orders'&&req.method==='POST'){
    let raw='';for await(const c of req)raw+=c;
    try{const d=JSON.parse(raw);const totals=priceOrder(d.items,d.promo);
      return send(res,201,createOrder(d,totals));}
    catch(e){return send(res,400,{error:e.message});}}
  const file=path.join(root,req.url==='/'?'index.html':req.url);
  if(!file.startsWith(root)||!fs.existsSync(file))return send(res,404,{error:'Not found'});
  send(res,200,fs.readFileSync(file),types[path.extname(file)]||'text/plain');
}).listen(process.env.PORT||3000,()=>console.log('👑 Darbar at http://localhost:'+(process.env.PORT||3000)));
