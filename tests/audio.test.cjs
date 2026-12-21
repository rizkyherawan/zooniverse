const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
process.env.DATA_MODE='sqlite';delete process.env.VERCEL;
const root=path.join(__dirname,'../public'),manifest=require('../public/assets/audio/manifest.json'),catalog=require('../server/seed.json').species;
const {createServer}=require('../server/local.cjs');
const server=createServer();let url;
test.before(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));url='http://127.0.0.1:'+server.address().port});
test.after(async()=>{await new Promise(r=>server.close(r))});
test('audio manifest, real MP3 assets, source/credits and frontend data',()=>{
 const context=vm.createContext({});
 vm.runInContext(fs.readFileSync(path.join(root,'js/audio-data.js'),'utf8'),context);
 assert.equal(vm.runInContext('JSON.stringify(ANIMAL_AUDIO)',context),JSON.stringify(manifest));
 assert.ok(Object.keys(manifest).length>=10);
 const credits=fs.readFileSync(path.join(root,'assets/audio/CREDITS.md'),'utf8');
 for(const [id,a] of Object.entries(manifest)){
  assert.equal(catalog.find(s=>s.id===id)?.l,a.catalogTaxon);
  assert.equal(a.file,'/assets/audio/'+id+'.mp3');
  if(a.localAsset){
   assert.equal(a.educationOnly,true);
   assert.ok(a.license);
  }else{
   assert.ok(/^https:\/\//.test(a.source));
   assert.match(a.license,/^CC( BY|0)/);
   assert.ok(a.licenseUrl);
  }
  assert.ok(a.author&&a.duration>0&&credits.includes(a.file.split('/').pop()));
  const b=fs.readFileSync(path.join(root,a.file.slice(1)));
  assert.ok(b.length>4096&&((b[0]===0xff&&(b[1]&0xe0)===0xe0)||b.subarray(0,3).toString()==='ID3'));
 }
 assert.equal(Object.keys(manifest).length,fs.readdirSync(path.join(root,'assets/audio')).filter(f=>f.endsWith('.mp3')).length);
});
test('MP3 accessible locally, HEAD, range GET, suffix and invalid range',async()=>{
 for(const a of Object.values(manifest)){
  const r=await fetch(url+a.file,{method:'HEAD'});assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'audio/mpeg');assert.equal(r.headers.get('accept-ranges'),'bytes');
  const data=fs.readFileSync(path.join(root,a.file.slice(1)));
  assert.equal(Number(r.headers.get('content-length')),data.length);
  const rr=await fetch(url+a.file,{headers:{Range:'bytes=0-1023'}});
  assert.equal(rr.status,206);assert.equal(rr.headers.get('content-range'),`bytes 0-1023/${data.length}`);
  assert.deepEqual(Buffer.from(await rr.arrayBuffer()),data.subarray(0,1024));
 }
 const file=manifest['harimau-sumatera'].file, data=fs.readFileSync(path.join(root,file.slice(1)));
 const suffix=await fetch(url+file,{headers:{Range:'bytes=-32'}});assert.equal(suffix.status,206);assert.deepEqual(Buffer.from(await suffix.arrayBuffer()),data.subarray(-32));
 const invalid=await fetch(url+file,{headers:{Range:`bytes=${data.length}-`}});assert.equal(invalid.status,416);assert.equal(invalid.headers.get('content-range'),'bytes */'+data.length);
 const whole=await fetch(url+file);assert.equal(whole.status,200);assert.deepEqual(Buffer.from(await whole.arrayBuffer()),data);
});
