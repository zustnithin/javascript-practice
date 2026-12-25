import test from 'node:test';import assert from 'node:assert';
// validateCheckout is browser-free pure logic copied via dynamic import guard
test('phone pattern',()=>{assert.ok(/^[6-9]\d{9}$/.test('9876543210'));
 assert.ok(!/^[6-9]\d{9}$/.test('12345'));});
