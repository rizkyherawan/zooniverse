const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'zv5-test-'));process.env.ZOONIVERSE_DB=path.join(dir,'test.db');process.env.DATA_MODE='sqlite';delete process.env.VERCEL;
const {createServer}=require('../server/local.cjs'),{getStore}=require('../server/store.cjs');const server=createServer();let url,a,b,attempt;
async function req(action,data,cookie='',params={}){const q=new URLSearchParams({action,...params});const res=await fetch(url+'/api/service?'+q,{method:data===undefined?'GET':'POST',headers:{...(data===undefined?{}:{'Content-Type':'application/json'}),...(cookie?{Cookie:cookie}:{})},body:data===undefined?undefined:JSON.stringify(data)});return {status:res.status,body:await res.json(),cookie:res.headers.get('set-cookie')?.split(';')[0]}}
const get=(action,cookie='',params={})=>req(action,undefined,cookie,params);
test.before(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port});
test.after(async()=>{await new Promise(r=>server.close(r));getStore().close();fs.rmSync(dir,{recursive:true,force:true})});
test('register with name, secure ownership and private by default',async()=>{
 assert.equal((await get('account')).status,401);assert.equal((await req('favorite',{speciesId:'komodo',enabled:true})).status,401);
 let r=await req('register',{email:'one@test.example',password:'Password123!',name:'Rizky Demo',role:'admin'});assert.equal(r.status,200);assert.equal(r.body.data.user.role,'guest');a=r.cookie;
 r=await req('register',{email:'two@test.example',password:'Password123!',name:'Pengunjung Dua'});b=r.cookie;assert.equal(r.status,200);
 const p=(await get('account',a)).body.data;assert.equal(p.profile.name,'Rizky Demo');assert.equal(p.profile.publicRanking,false);assert.equal(p.quizStats.played,0);
 assert.equal((await req('profile',{name:'<script>',bio:'',avatar:'leaf',publicRanking:false},a)).status,400);
 assert.equal((await req('profile',{name:'Rizky Demo',bio:'',avatar:'evil',publicRanking:true},a)).status,400);
 assert.equal((await req('profile',{name:'Rizky Demo',bio:'Suka konservasi',avatar:'komodo',publicRanking:false},a)).status,200);
 assert.equal((await get('account',b)).body.data.profile.name,'Pengunjung Dua');
});
test('favorites and passport are persistent, private, idempotent and editable',async()=>{
 assert.equal((await req('favorite',{speciesId:'not-in-catalog',enabled:true},a)).status,404);
 assert.equal((await req('favorite',{speciesId:'komodo',enabled:true},a)).status,200);
 assert.equal((await req('favorite',{speciesId:'komodo',enabled:true},a)).status,200);
 assert.equal((await req('passport',{speciesId:'komodo',enabled:true,note:'Belajar habitat savana.'},a)).status,200);
 assert.equal((await req('passport',{speciesId:'komodo',enabled:true,note:'Catatan baru.'},a)).status,200);
 assert.equal((await req('passport',{speciesId:'komodo',enabled:true,note:'x'.repeat(301)},a)).status,400);
 const p=(await get('account',a)).body.data;assert.equal(p.favorites.length,1);assert.equal(p.observations.length,1);assert.equal(p.observations[0].note,'Catatan baru.');
 const other=(await get('account',b)).body.data;assert.equal(other.favorites.length,0);assert.equal(other.observations.length,0);assert.equal((await req('favorite',{speciesId:'komodo',enabled:false,uid:'anything'},b)).status,200);assert.equal((await get('account',a)).body.data.favorites.length,1);
 assert.equal((await req('favorite',{speciesId:'komodo',enabled:false},a)).status,200);assert.equal((await req('passport',{speciesId:'komodo',enabled:false},a)).status,200);
 const after=(await get('account',a)).body.data;assert.equal(after.favorites.length,0);assert.equal(after.observations.length,0);
});
test('quiz server grading, order, active resume, cross-account protection, idempotency',async()=>{
 assert.equal((await req('quiz-start',{category:'campuran',total:5})).status,401);let r=await req('quiz-start',{category:'campuran',total:5},a);assert.equal(r.status,200);attempt=r.body.data;
 assert.ok(attempt.question);assert.equal('correctIndex' in attempt.question,false);assert.equal('questions' in attempt,false);
 assert.equal((await req('quiz-start',{category:'flora',total:5},a)).body.data.id,attempt.id);
 assert.equal((await get('quiz-active',a)).body.data.id,attempt.id);assert.equal((await get('quiz-active',b)).body.data,null);
 assert.equal((await req('quiz-answer',{id:attempt.id,index:0,choice:0},b)).status,404);
 assert.equal((await req('quiz-answer',{id:attempt.id,index:1,choice:0},a)).status,409);
 // Inspect question keys directly ONLY in tests, to verify exact scoring and correct-answer secrecy.
 const original=await getStore().get('quiz_attempts',attempt.id);
 for(let i=0;i<5;i++){const choice=original.questions[i].correctIndex;
  const r=await req('quiz-answer',{id:attempt.id,index:i,choice,score:999},a);assert.equal(r.status,200);assert.equal(r.body.data.feedback.correct,true);assert.equal(r.body.data.attempt.score,i+1);assert.equal(r.body.data.attempt.question?.correctIndex,undefined);
  const retry=await req('quiz-answer',{id:attempt.id,index:i,choice},a);assert.equal(retry.body.data.attempt.score,i+1);
  assert.equal((await req('quiz-answer',{id:attempt.id,index:i,choice:(choice+1)%4},a)).status,409);
 }
 const p=(await get('account',a)).body.data;assert.equal(p.quizHistory.length,1);assert.equal(p.quizStats.correct,5);assert.equal(p.quizStats.perfect,true);assert.equal(p.quizHistory[0].score,5);
 assert.equal((await get('quiz-active',a)).body.data,null);
 assert.deepEqual((await get('leaderboard','',{category:'campuran'})).body.data,[]);
});
test('leaderboard opt-in, rename, opt-out, no private data, abandonment',async()=>{
 const set=(name,publicRanking)=>req('profile',{name,bio:'Bio pribadi',avatar:'komodo',publicRanking},a);
 assert.equal((await set('Penjelajah Satu',true)).status,200);let rows=(await get('leaderboard','',{category:'campuran'})).body.data;
 assert.equal(rows.length,1);assert.deepEqual(Object.keys(rows[0]).sort(),['avatar','name','rank','score','total']);assert.equal(rows[0].score,5);assert.equal(rows[0].name,'Penjelajah Satu');
 await set('Nama Baru',true);assert.equal((await get('leaderboard','',{category:'campuran'})).body.data[0].name,'Nama Baru');
 await set('Nama Baru',false);assert.deepEqual((await get('leaderboard','',{category:'campuran'})).body.data,[]);
 const r=await req('quiz-start',{category:'subtropis',total:5},a);assert.equal(r.status,200);
 assert.equal((await req('quiz-abandon',{id:r.body.data.id},b)).status,404);
 assert.equal((await req('quiz-abandon',{id:r.body.data.id},a)).status,200);assert.equal((await get('quiz-active',a)).body.data,null);assert.equal((await get('account',a)).body.data.quizStats.played,1);
 assert.equal((await req('logout',{},a)).status,200);assert.equal((await get('account',a)).status,401);
});
