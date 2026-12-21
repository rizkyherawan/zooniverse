const fs=require('node:fs'),path=require('node:path');
const seed=require('./seed.json'),photoUpgrades=require('./photo-upgrades.json');
const mode=process.env.DATA_MODE||(process.env.VERCEL?'firebase':'sqlite');
if(!['firebase','sqlite'].includes(mode)||process.env.VERCEL&&mode!=='firebase')throw Error('DATA_MODE tidak valid untuk lingkungan ini.');
let store,app;
function firebase(){
 if(app)return app;
 const {initializeApp,cert,getApps}=require('firebase-admin/app');
 const raw=process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
 const file=process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
 if(!raw&&!file)throw Error('Kredensial Firebase belum diisi.');
 const credential=cert(JSON.parse(raw||fs.readFileSync(file,'utf8')));
 app=getApps()[0]||initializeApp({credential});return app;
}
function fireStore(){
 const db=require('firebase-admin/firestore').getFirestore(firebase());
 const make=tx=>({
  async get(c,id){const ref=db.collection(c).doc(id),s=await(tx?tx.get(ref):ref.get());return s.exists?s.data():null},
  async list(c,filter){let q=db.collection(c);if(filter)q=q.where(filter.field,'==',filter.value);const s=await(tx?tx.get(q):q.get());return s.docs.map(d=>d.data())},
  async set(c,id,v){const ref=db.collection(c).doc(id);if(tx)tx.set(ref,v);else await ref.set(v)},
  async del(c,id){const ref=db.collection(c).doc(id);if(tx)tx.delete(ref);else await ref.delete()}
 });
 return {...make(null),transaction:fn=>db.runTransaction(tx=>fn(make(tx)))};
}
function sqliteStore(){
 const {DatabaseSync}=require('node:sqlite');
 const file=process.env.ZOONIVERSE_DB||path.join(__dirname,'../.data/zooniverse.db');if(file!==':memory:')fs.mkdirSync(path.dirname(file),{recursive:true});
 const db=new DatabaseSync(file);db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS documents (collection TEXT NOT NULL,id TEXT NOT NULL,data TEXT NOT NULL,PRIMARY KEY(collection,id));');
 const get=db.prepare('SELECT data FROM documents WHERE collection=? AND id=?'),all=db.prepare('SELECT data FROM documents WHERE collection=?'),set=db.prepare('INSERT INTO documents VALUES (?,?,?) ON CONFLICT(collection,id) DO UPDATE SET data=excluded.data'),del=db.prepare('DELETE FROM documents WHERE collection=? AND id=?');
 const ops={async get(c,id){const r=get.get(c,id);return r?JSON.parse(r.data):null},async list(c,f){return all.all(c).map(r=>JSON.parse(r.data)).filter(r=>!f||r[f.field]===f.value)},async set(c,id,v){set.run(c,id,JSON.stringify(v))},async del(c,id){del.run(c,id)}};
 let queue=Promise.resolve();
 const serial=fn=>{const p=queue.then(fn);queue=p.catch(()=>{});return p};
 return {get:(...a)=>serial(()=>ops.get(...a)),list:(...a)=>serial(()=>ops.list(...a)),set:(...a)=>serial(()=>ops.set(...a)),del:(...a)=>serial(()=>ops.del(...a)),transaction:fn=>serial(async()=>{db.exec('BEGIN IMMEDIATE');try{const r=await fn(ops);db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}),close:()=>db.close()};
}
function getStore(){return store||(store=mode==='firebase'?fireStore():sqliteStore())}
async function seedData(s=getStore()){
 return s.transaction(async t=>{
  const seeded=await t.get('meta','seed-v4'),upgraded=await t.get('meta','photos-v62');
  if(!seeded){
   for(const [c,rows] of Object.entries(seed))for(const r of rows)await t.set(c,r.id,r);
   await t.set('meta','seed-v4',{id:'seed-v4',createdAt:new Date().toISOString()});
   await t.set('meta','photos-v62',{id:'photos-v62',createdAt:new Date().toISOString()});
   return true;
  }
  if(!upgraded){
   const current=await t.list('species');
   for(const r of current){
    const u=Object.hasOwn(photoUpgrades,r.id)?photoUpgrades[r.id]:null;
    if(u&&r.l===u.scientificName&&r.t===u.type&&JSON.stringify(r.photos)===JSON.stringify(u.before))await t.set('species',r.id,{...r,photos:u.after});
   }
   await t.set('meta','photos-v62',{id:'photos-v62',createdAt:new Date().toISOString()});
  }
  return false;
 });
}

module.exports={mode,getStore,firebase,seedData};
