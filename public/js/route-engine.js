/* Graph model for the fictional Zooniverse park. Directed circulation paths (one-way), meters. */
(function(root,factory){const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.ZooRoute=model;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
 const nodes={entry:[392,704],exit:[806,704],a:[304,566],b:[352,318],c:[463,273],d:[733,260],e:[890,315],f:[852,563],
 'hutan-tropis':[196,194],savana:[600,133],'lahan-basah':[1003,176],pegunungan:[1032,501],pesisir:[591,479]};
 const zones=['hutan-tropis','savana','lahan-basah','pegunungan','pesisir'];
 const edges=[];
 const add=(a,b,meters,zone=null)=>edges.push({a,b,meters,zone});
 add('entry','a',180);add('a','b',210);add('b','c',275);add('c','d',330);add('d','e',310);add('e','f',215);add('f','exit',180);add('a','f',610);add('entry','exit',290);add('entry','c',455);add('c','f',610);add('d','f',440);
 add('a','hutan-tropis',320,'hutan-tropis');add('hutan-tropis','b',175,'hutan-tropis');
 add('c','savana',185,'savana');add('savana','d',185,'savana');
 add('d','lahan-basah',325,'lahan-basah');add('lahan-basah','e',165,'lahan-basah');
 add('e','pegunungan',215,'pegunungan');add('pegunungan','f',220,'pegunungan');
 add('a','pesisir',320,'pesisir');add('f','pesisir',310,'pesisir');add('pesisir','exit',210,'pesisir');
 function plan(selected=[]){
  const wanted=[...new Set(selected)].filter(z=>zones.includes(z));const bits=new Map(wanted.map((z,i)=>[z,1<<i])),goal=(1<<wanted.length)-1;
  const key=(node,mask)=>node+'|'+mask, start=key('entry',0),q=[{node:'entry',mask:0,cost:0}],dist=new Map([[start,0]]),prev=new Map();
  while(q.length){q.sort((a,b)=>a.cost-b.cost);const s=q.shift(),k=key(s.node,s.mask);if(s.cost!==dist.get(k))continue;
   if(s.node==='exit'&&s.mask===goal){const path=[s.node],segments=[];let t=k;while(prev.has(t)){const p=prev.get(t);segments.unshift(p.edge);path.unshift(p.from);t=p.key;}const order=[...new Set(path.filter(n=>bits.has(n)))];return {path,segments,order,distance:s.cost,minutes:Math.ceil(s.cost/70),repeat:segments.length-new Set(segments.map(e=>[e.a,e.b].sort().join('|'))).size};}
   if(s.node==='exit')continue;
   for(const e of edges){if(e.zone&&!bits.has(e.zone))continue;const next=e.a===s.node?e.b:null;if(!next||next==='entry')continue;const mask=s.mask|(bits.get(next)||0),nk=key(next,mask),cost=s.cost+e.meters;if(cost<(dist.get(nk)??Infinity)){dist.set(nk,cost);prev.set(nk,{key:k,from:s.node,edge:e});q.push({node:next,mask,cost});}}
  }return null;
 }
 return {nodes,zones,edges,plan};
});
