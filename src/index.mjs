function finite(v){if(typeof v!=='number'||!Number.isFinite(v))throw new TypeError('finite number required');return v}
export function classifySwipe({dx,dy,elapsedMs,direction='ltr',thresholdPx=40,minDominance=1.4}){[dx,dy,elapsedMs,thresholdPx,minDominance].forEach(finite);if(elapsedMs<=0||thresholdPx<=0||minDominance<1||!['ltr','rtl'].includes(direction))throw new RangeError('invalid gesture parameters');const ax=Math.abs(dx),ay=Math.abs(dy);if(Math.max(ax,ay)<thresholdPx)return {axis:'none'};if(ax>=ay*minDominance&&ax>ay){const towardEnd=direction==='ltr'?dx>0:dx<0;return {axis:'inline',direction:towardEnd?'end':'start',velocityPxPerMs:finite(ax/elapsedMs)}}if(ay>=ax*minDominance&&ay>ax)return {axis:'block',direction:dy>0?'end':'start',velocityPxPerMs:finite(ay/elapsedMs)};return {axis:'none'}}
export function resolveMotion({durationMs,reducedMotion=false}){finite(durationMs);if(durationMs<0||typeof reducedMotion!=='boolean')throw new RangeError('invalid motion preference');return {durationMs:reducedMotion?0:durationMs,reducedMotion}}

// Classify a completed pointer trace; reject reversals, cancellation and scroll-like movement.
export function classifyTrace(points,{cancelled=false,direction='ltr',thresholdPx=40,minDominance=1.4,minEfficiency=.75}={}){
 if(!Array.isArray(points)||points.length<2||points.length>1024||typeof cancelled!=='boolean'||!Number.isFinite(minEfficiency)||minEfficiency<=0||minEfficiency>1)throw new TypeError('invalid trace');
 let distance=0;
 for(let i=0;i<points.length;i++){const p=points[i];if(!p)throw new TypeError('point required');[p.x,p.y,p.t].forEach(finite);if(i){const q=points[i-1];if(p.t<=q.t)throw new RangeError('timestamps must increase');distance=finite(distance+Math.hypot(p.x-q.x,p.y-q.y));}}
 const a=points[0],z=points.at(-1),dx=z.x-a.x,dy=z.y-a.y;
 const r=classifySwipe({dx,dy,elapsedMs:z.t-a.t,direction,thresholdPx,minDominance});
 if(cancelled||distance===0||Math.hypot(dx,dy)/distance<minEfficiency)return {axis:'none'};
 return r;
}
