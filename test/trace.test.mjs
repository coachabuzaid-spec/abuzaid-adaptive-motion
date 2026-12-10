import test from 'node:test';import assert from 'node:assert/strict';import {classifyTrace} from '../src/index.mjs';
const points=[{x:0,y:0,t:0},{x:30,y:2,t:30},{x:80,y:4,t:80}];
test('logical direction',()=>{assert.equal(classifyTrace(points).direction,'end');assert.equal(classifyTrace(points,{direction:'rtl'}).direction,'start');});
test('cancelled gesture',()=>assert.deepEqual(classifyTrace(points,{cancelled:true}),{axis:'none'}));
test('reversal ignored',()=>assert.equal(classifyTrace([{x:0,y:0,t:0},{x:200,y:0,t:10},{x:50,y:0,t:20}]).axis,'none'));
test('invalid trace rejected',()=>{for(const p of [Array(2),[points[0],points[0]],[points[0],{x:Infinity,y:0,t:1}]])assert.throws(()=>classifyTrace(p));});