import test from 'node:test';import assert from 'node:assert';
import {priceOrder} from '../server/pricing.js';
test('ROYAL20 bill is exact',()=>{
  // 349+379=728, -146 promo, free delivery (>=499), +29 GST = 611
  assert.deepEqual(priceOrder([['biryani-hyd',1],['butter-chicken',1]],'ROYAL20'),
   {subtotal:728,discount:146,delivery:0,gst:29,total:611,crownPoints:58});});
test('free delivery over 499',()=>assert.equal(priceOrder([['rogan',2]]).delivery,0));
test('rejects unknown dish',()=>assert.throws(()=>priceOrder([['pizza',1]])));
test('rejects bad quantity',()=>assert.throws(()=>priceOrder([['naan',0]])));
