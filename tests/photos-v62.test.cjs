const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
process.env.DATA_MODE='sqlite';process.env.ZOONIVERSE_DB=':memory:';
const seed=require('../server/seed.json'),upgrades=require('../server/photo-upgrades.json'),images=require('../server/images.json'),{getStore,seedData}=require('../server/store.cjs');
const root=path.join(__dirname,'../public');
test('all 56 seed species have distinct local WebP covers, thumbnails and allowed paths',()=>{
 assert.equal(seed.species.length,56);
 assert.equal(seed.species.filter(s=>s.t==='fauna').length,40);
 assert.equal(seed.species.filter(s=>s.t==='flora').length,16);
 const unique=new Set();
 for(const s of seed.species){
  assert.match(s.photos[0],/^assets\/img\/cover\/.+\.webp$/);
  assert.ok(images.includes(s.photos[0]));unique.add(s.photos[0]);
  for(const f of [...s.photos,s.photos[0].replace('.webp','-thumb.webp')]) assert.ok(fs.statSync(path.join(root,f)).size>100,f);
 }
 assert.equal(unique.size,56);
});
test('existing catalog photo migration changes only default photos, leaves admin changes intact, is idempotent',async()=>{
 const db=getStore(),[first,second]=seed.species;
 const one={...first,photos:upgrades[first.id].before,d:'Custom description remains'};
 const two={...second,photos:[upgrades[second.id].before[0]],d:'Admin edit'};
 await db.set('meta','seed-v4',{id:'seed-v4'});await db.set('species',one.id,one);await db.set('species',two.id,two);
 await db.set('bookings','sample',{id:'sample',status:'confirmed'});
 assert.equal(await seedData(db),false);
 assert.deepEqual((await db.get('species',one.id)).photos,first.photos);
 assert.equal((await db.get('species',one.id)).d,one.d);
 assert.deepEqual(await db.get('species',two.id),two);
 assert.equal((await db.get('bookings','sample')).status,'confirmed');
 await db.set('species',one.id,one);await seedData(db);assert.deepEqual(await db.get('species',one.id),one);
 db.close();
});
