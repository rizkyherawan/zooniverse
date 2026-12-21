const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const seed=require('../server/seed.json'),ZooRoute=require('../public/js/route-engine.js');
const js=path.join(__dirname,'../public/js'),assets=path.join(__dirname,'../public/assets/map');
function fixture(){
 const context=vm.createContext({S:seed.species,Z:seed.zones,ZooRoute,esc:s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')});
 vm.runInContext('const zn=id=>Z.find(z=>z.id===id),cnt=id=>S.filter(s=>s.z===id).length;',context);
 for(const name of ['peta.js','habitat-art.js'])vm.runInContext(fs.readFileSync(path.join(js,name),'utf8'),context);
 return context;
}
test('V6.5 sprite species match all five catalog habitats and assets are compact local WebP',()=>{
 const c=fixture();assert.equal(vm.runInContext('HABITAT63.length',c),5);
 assert.equal(vm.runInContext('WILDLIFE63.filter(map63Catalog).length',c),12);
 assert.equal(vm.runInContext('new Set(WILDLIFE63.map(x=>x.zone)).size',c),5);
 const files=fs.readdirSync(assets).filter(f=>f.endsWith('.webp'));assert.equal(files.length,13);
 let bytes=0;for(const f of files){const b=fs.readFileSync(path.join(assets,f));assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP');bytes+=b.length}
 assert.ok(bytes<900000);
});
test('map uses transform-only idle wrappers, layered tiger legs, wings and turtle flippers, route pins and no SMIL',()=>{
 const c=fixture(),live=vm.runInContext('mapSvg({plan:ZooRoute.plan(ZooRoute.zones)})',c),preview=vm.runInContext('mapSvg({sm:1,plan:ZooRoute.plan(ZooRoute.zones)})',c);
 assert.equal((live.match(/data-map-species=/g)||[]).length,12);
 assert.equal((live.match(/data-zroute=/g)||[]).length,5);
 assert.equal(new Set([...live.matchAll(/href="(\/assets\/map\/[^"]+)"/g)].map(m=>m[1])).size,13);
 assert.equal((live.match(/class="map65-idle"/g)||[]).length,12);
 assert.equal((live.match(/class="map65-limb /g)||[]).length,8);
 assert.ok(!preview.includes("map65-idle"));
 assert.equal((preview.match(/<image /g)||[]).length,13);
 assert.ok(!/<animate(?:Transform|Motion)?\s/.test(live));
 assert.ok(!preview.includes('data-map-species='));
 assert.ok(!preview.includes('data-zroute='));
 assert.ok(!/href="https?:\/\//.test(live));
 assert.ok(Buffer.byteLength(live)<34000);
 assert.ok((live.match(/data-map64-route=/g)||[]).length===3);
});
test('hero curated photos map to existing catalog and local files; all species remain',()=>{
 const h=require('../public/assets/img/hero-curation.json'),g=require('../public/assets/img/home-curation.json');
 assert.equal(Object.keys(h).length,18);assert.equal(seed.species.length,56);
 assert.equal(Object.keys(g).length,56);
 for(const [id,file] of Object.entries(h)){assert.ok(seed.species.find(s=>s.id===id)?.photos.includes(file));assert.ok(fs.existsSync(path.join(__dirname,"../public",file)))}
 for(const [id,file] of Object.entries(g)){
  assert.ok(seed.species.find(s=>s.id===id)?.photos.includes(file));
  assert.ok(fs.existsSync(path.join(__dirname,'../public',file)));
 }
});
