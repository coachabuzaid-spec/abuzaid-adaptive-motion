import test from 'node:test';import assert from 'node:assert/strict';import * as m from '../src/index.mjs';
test('rejects velocity overflow',()=>assert.throws(()=>m.classifySwipe({dx:Number.MAX_VALUE,dy:0,elapsedMs:Number.MIN_VALUE})));
test('ambiguous diagonal produces no classification',()=>assert.deepEqual(m.classifySwipe({dx:100,dy:100,elapsedMs:100}),{axis:'none'}));
test('logical direction changes under RTL',()=>{const a={dx:50,dy:0,elapsedMs:100};assert.equal(m.classifySwipe(a).direction,'end');assert.equal(m.classifySwipe({...a,direction:'rtl'}).direction,'start')});
test('threshold boundary and reduced motion',()=>{assert.equal(m.classifySwipe({dx:40,dy:0,elapsedMs:100}).axis,'inline');assert.equal(m.resolveMotion({durationMs:300,reducedMotion:true}).durationMs,0)});
