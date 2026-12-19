const test=require('node:test'),assert=require('node:assert/strict');
const {guide,planner}=require('../public/js/experience-engine.js');
const router=require('../public/js/route-engine.js'),{species,zones}=require('../server/seed.json');
test('guide identifies species, carries follow-up context and limits answers to catalog',()=>{
 const a=guide('Apa makanan Komodo?',null,species,zones);
 assert.equal(a.context,'komodo');assert.match(a.text,/Karnivora/i);
 const b=guide('Bagaimana habitatnya?',a.context,species,zones);
 assert.equal(b.action,'map');assert.equal(b.context,'komodo');assert.match(b.text,/Komodo/);
 const c=guide('Bandingkan Harimau Sumatera dengan Komodo',null,species,zones);
 assert.equal(c.action,'compare');assert.deepEqual(new Set(c.ids),new Set(['harimau-sumatera','komodo']));
 assert.equal(guide('Berapa harga tiket?',null,species,zones).action,'ticket');
 assert.equal(guide('Bagaimana cara mencari rute tercepat?',null,species,zones).action,'plan');
 assert.match(guide('Berapa kurs mata uang asing?',null,species,zones).text,/belum menemukan jawaban/);
});
test('planner enumerates exact eligible combinations and preserves optimal route and price',()=>{
 const pref={minutes:150,budget:75000,visitors:2,interest:'Mamalia',required:'hutan-tropis'};
 const a=planner(pref,species,zones,router);
 assert.ok(a.best);for(const x of [a.best,...a.alternatives]){assert.ok(x.ids.includes(pref.required));assert.ok(x.price<=pref.budget);assert.ok(x.totalMinutes<=pref.minutes);assert.equal(x.price,zones.filter(z=>x.ids.includes(z.id)).reduce((v,z)=>v+z.price,0)*pref.visitors);assert.equal(x.route.distance,router.plan(x.ids).distance);assert.equal(x.route.repeat,0)}
 // independently verify matching score maximized among eligible subsets
 const scores=[];
 for(let i=1;i<32;i++){const list=zones.filter((_,j)=>i&(1<<j));if(!list.some(z=>z.id===pref.required))continue;const ids=list.map(z=>z.id),p=router.plan(ids),price=list.reduce((s,z)=>s+z.price,0)*pref.visitors,time=p.minutes+list.reduce((s,z)=>s+parseInt(z.w),0);if(price<=pref.budget&&time<=pref.minutes)scores.push(species.filter(s=>s.k===pref.interest&&ids.includes(s.z)).length)}
 assert.equal(a.best.matching,Math.max(...scores));
 assert.equal(planner({...pref,budget:0},species,zones,router).best,null);
 assert.ok(planner({...pref,visitors:11},species,zones,router).error);
 const closed=zones.map(z=>z.id===pref.required?{...z,active:false}:z);assert.ok(planner(pref,species,closed,router).error);
});
