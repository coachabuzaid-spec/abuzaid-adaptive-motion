import test from 'node:test';import assert from 'node:assert/strict';
import {classifySwipe,resolveMotion} from '../src/index.mjs';
test('logical RTL mapping',()=>{assert.equal(classifySwipe({dx:60,dy:5,elapsedMs:100,direction:'ltr'}).direction,'end');assert.equal(classifySwipe({dx:60,dy:5,elapsedMs:100,direction:'rtl'}).direction,'start')});
test('ignore small movement',()=>assert.equal(classifySwipe({dx:10,dy:0,elapsedMs:100}).axis,'none'));
test('ignore ambiguous diagonal',()=>assert.equal(classifySwipe({dx:60,dy:60,elapsedMs:100}).axis,'none'));
test('vertical movement',()=>assert.equal(classifySwipe({dx:0,dy:-60,elapsedMs:100}).axis,'block'));
test('reduced motion',()=>assert.equal(resolveMotion({durationMs:250,reducedMotion:true}).durationMs,0));
test('invalid parameters',()=>{assert.throws(()=>classifySwipe({dx:60,dy:0,elapsedMs:0}));assert.throws(()=>resolveMotion({durationMs:-1}))});
