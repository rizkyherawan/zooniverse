const test=require('node:test'),assert=require('node:assert/strict'),r=require('../public/js/route-engine.js');
test('all 31 habitat combinations: minimum path, selected only, gate endpoints',()=>{
 for(let mask=1;mask<32;mask++){const wanted=r.zones.filter((_,i)=>mask&(1<<i)),p=r.plan(wanted);assert.equal(p.path[0],'entry');assert.equal(p.path.at(-1),'exit');assert.deepEqual([...p.order].sort(),[...wanted].sort());assert.equal(p.distance,p.segments.reduce((n,e)=>n+e.meters,0));
 // Independent Bellman-Ford over state graph; compares optimal cost rather than same implementation.
 const keys=[];for(const node of Object.keys(r.nodes))for(let m=0;m<1<<wanted.length;m++)keys.push([node,m]);
 const d=new Map([['entry|0',0]]),target=(1<<wanted.length)-1;
 for(let j=0;j<keys.length;j++){let changed=false;for(const [n,mask] of keys){const cost=d.get(n+'|'+mask);if(cost===undefined||n==='exit')continue;for(const e of r.edges){if(e.zone&&!wanted.includes(e.zone))continue;const k=e.a===n?e.b:null;if(!k||k==='entry')continue;const bit=wanted.indexOf(k),m=mask|(bit<0?0:1<<bit),key=k+'|'+m,alt=cost+e.meters;if(alt<(d.get(key)??Infinity)){d.set(key,alt);changed=true}}}if(!changed)break}
 assert.equal(p.distance,d.get('exit|'+target));assert.equal(p.repeat,0);
 }assert.equal(r.plan(r.zones).repeat,0)
});
