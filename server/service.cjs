const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path');
const {mode,getStore,seedData}=require('./store.cjs'),auth=require('./auth.cjs'),{err}=auth;
const engage=require('./engagement.cjs');
const {guide,planner}=require('../public/js/experience-engine.js'), routeEngine=require('../public/js/route-engine.js');
const seed=require('./seed.json'),zoneIds=seed.zones.map(z=>z.id);
const imageNames=new Set(require('./images.json'));
const imageKeys=new Set([...seed.species.map(x=>x.id),'hutan','plastik','kayu','keluarga']);
const now=()=>new Date().toISOString(),today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function visitDate(v){const a=today(),max=new Date(Date.parse(a)+90*86400000).toISOString().slice(0,10);if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v||v<a||v>max)throw err(400,'Tanggal kunjungan harus hari ini hingga 90 hari ke depan (WIB).');return v}
function str(v,label,max=1000,optional=false){if(typeof v!=='string')throw err(400,label+' tidak valid.');v=v.trim();if((!v&&!optional)||v.length>max||/[<>\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(v))throw err(400,label+' tidak valid (panjang maksimum '+max+', tanpa HTML).');return v}
function id(v){if(typeof v!=='string'||!/^[a-z0-9][a-z0-9-]{0,79}$/.test(v))throw err(400,'ID harus huruf kecil, angka, dan tanda hubung.');return v}
function num(v,lo,hi,l){if(!Number.isSafeInteger(v)||v<lo||v>hi)throw err(400,l+' harus bilangan bulat '+lo+'–'+hi+'.');return v}
function pick(v,allowed,l){if(!allowed.includes(v))throw err(400,l+' tidak valid.');return v}
function list(v,n,l,max=1000){if(!Array.isArray(v)||v.length!==n)throw err(400,l+' harus '+n+' isian.');return v.map(x=>str(x,l,max))}
function requireUser(u){if(!u)throw err(401,'Silakan masuk terlebih dahulu.');return u}
function admin(u){if(requireUser(u).role!=='admin')throw err(403,'Akses khusus admin.')}
function audit(t,u,operation,entity,id){const key=crypto.randomUUID();return t.set('audit',key,{id:key,actor:u.email,operation,entity,target:id,at:now()})}
function bookingID(uid,request){return crypto.createHash('sha256').update(uid+'|'+request).digest('hex').slice(0,24)}
const invID=(d,z)=>d+'_'+z;
const init=async()=>{const s=getStore();if(mode==='sqlite'){await seedData(s);await auth.seedAccounts(s)}else if(!await s.get('meta','seed-v4'))throw err(503,'Database belum di-seed. Jalankan npm run seed:firebase.');return s};
let ready;function initialized(){return ready||(ready=init().catch(e=>{ready=null;throw e}))}
const rate=new Map();
function throttle(req){if(mode!=='sqlite')return;const ip=req.socket?.remoteAddress||'local',t=Date.now();const v=rate.get(ip)||{ms:t,n:0};if(t-v.ms>60000){v.ms=t;v.n=0}if(++v.n>20)throw err(429,'Terlalu banyak percobaan; tunggu satu menit.');rate.set(ip,v)}
async function body(req){if(!String(req.headers['content-type']||'').startsWith('application/json'))throw err(415,'Gunakan application/json.');if(req.body!==undefined){let x=typeof req.body==='string'?req.body:JSON.stringify(req.body);if(Buffer.byteLength(x)>100000)throw err(413,'Permintaan terlalu besar.');try{return JSON.parse(x)}catch{throw err(400,'JSON tidak valid.')}}let n=0,parts=[];for await(const chunk of req){n+=chunk.length;if(n>100000)throw err(413,'Permintaan terlalu besar.');parts.push(chunk)}try{return JSON.parse(Buffer.concat(parts).toString()||'{}')}catch{throw err(400,'JSON tidak valid.')}}
function sameOrigin(req){const o=req.headers.origin;if(!o)return;try{const u=new URL(o);if(u.host===req.headers.host&&['http:','https:'].includes(u.protocol))return}catch{}throw err(403,'Origin tidak diizinkan.')}
async function catalog(s){const [species,zones,articles]=await Promise.all(['species','zones','articles'].map(c=>s.list(c)));return {species:species.sort((a,b)=>a.n.localeCompare(b.n)),zones:zoneIds.map(id=>zones.find(z=>z.id===id)).filter(Boolean),articles:articles.sort((a,b)=>a.id.localeCompare(b.id))}}
async function reserve(s,u,b){
 requireUser(u);const date=visitDate(b.date),quantity=num(b.quantity,1,10,'Jumlah pengunjung');
 if(!Array.isArray(b.zones)||!b.zones.length||b.zones.length>zoneIds.length||new Set(b.zones).size!==b.zones.length||b.zones.some(z=>!zoneIds.includes(z)))throw err(400,'Pilih zona yang valid.');
 const reqId=str(b.requestId,'ID permintaan',80);if(!/^[a-zA-Z0-9-]{16,80}$/.test(reqId))throw err(400,'ID permintaan tidak valid.');
 const key=bookingID(u.uid,reqId);
 return s.transaction(async t=>{const old=await t.get('bookings',key);if(old){if(old.date!==date||old.quantity!==quantity||old.items.map(i=>i.zoneId).sort().join()!==b.zones.slice().sort().join())throw err(409,'Permintaan yang sama berisi pilihan berbeda.');return old}
 const zones=await Promise.all(b.zones.map(z=>t.get('zones',z))),counts=await Promise.all(b.zones.map(z=>t.get('inventory',invID(date,z))));
 const items=zones.map((z,i)=>{if(!z||!z.active)throw err(409,'Zona sedang ditutup.');if((counts[i]?.reserved||0)+quantity>z.capacity)throw err(409,'Kuota '+z.n+' tidak cukup.');return {zoneId:z.id,name:z.n,unitPrice:z.price,quantity,subtotal:z.price*quantity}});
 const booking={id:key,code:'ZV-'+key.slice(0,10).toUpperCase(),uid:u.uid,email:u.email,date,quantity,items,total:items.reduce((a,b)=>a+b.subtotal,0),status:'pending',paymentStatus:'not_collected',createdAt:now(),updatedAt:now()};
 for(let i=0;i<zones.length;i++){const inv=invID(date,zones[i].id);await t.set('inventory',inv,{id:inv,date,zoneId:zones[i].id,reserved:(counts[i]?.reserved||0)+quantity})}await t.set('bookings',key,booking);return booking});
}
async function transition(s,u,b){requireUser(u);const key=id(b.id),action=pick(b.status,['confirmed','cancelled','checked-in'],'Status');return s.transaction(async t=>{
 const r=await t.get('bookings',key);if(!r)throw err(404,'Reservasi tidak ditemukan.');const isAdmin=u.role==='admin';if(!isAdmin&&r.uid!==u.uid)throw err(404,'Reservasi tidak ditemukan.');
 if(r.status===action)return r;
 if(action==='confirmed'&&(!isAdmin||r.status!=='pending'||r.date<today())||action==='checked-in'&&(!isAdmin||r.status!=='confirmed'||r.date!==today())||action==='cancelled'&&!(r.status==='pending'||isAdmin&&r.status==='confirmed'))throw err(409,'Perubahan status tidak diizinkan.');
 if(action==='cancelled'){const counts=await Promise.all(r.items.map(i=>t.get('inventory',invID(r.date,i.zoneId))));for(let i=0;i<r.items.length;i++){const inv=invID(r.date,r.items[i].zoneId);if(!counts[i]||counts[i].reserved<r.quantity)throw err(409,'Data kuota tidak konsisten. Hubungi admin.');await t.set('inventory',inv,{...counts[i],reserved:counts[i].reserved-r.quantity})}}
 const next={...r,status:action,updatedAt:now()};await t.set('bookings',key,next);await audit(t,u,action,'bookings',key);return next})}
function speciesData(v,old){const key=id(v.id),zone=seed.zones.find(z=>z.id===v.z);if(!zone)throw err(400,'Zona tidak valid.');
 const k=pick(v.k,['Mamalia','Aves','Reptil','Amfibi','Pisces','Invertebrata','Tumbuhan'],'Kelas');
 const climate=v.climate;if(!Array.isArray(climate)||!climate.length||climate.length>2||new Set(climate).size!==climate.length||climate.some(x=>!['tropis','subtropis'].includes(x)))throw err(400,'Pilih kategori iklim.');
 const photos=v.photos;if(!Array.isArray(photos)||photos.length>12||photos.some(p=>!imageNames.has(p)))throw err(400,'Foto harus berasal dari aset lokal yang tersedia.');
 const tx=str(v.tx,'Taksonomi',250);if(tx.split('|').length!==3||tx.split('|').some(x=>!x.trim()))throw err(400,'Taksonomi harus Ordo|Famili|Genus.');
 return {...(old||{}),id:key,n:str(v.n,'Nama',120),l:str(v.l,'Nama ilmiah',150),k,t:k==='Tumbuhan'?'flora':'fauna',s:pick(v.s,['CR','EN','VU','NT','LC','DD'],'IUCN'),z:zone.id,h:zone.hb,c:old?.c||zone.c,w:old?.w||[],a:old?.a||0,tx,climate,climateSource:str(v.climateSource||'','Sumber iklim',500,true),photos:[...new Set(photos)],d:str(v.d,'Ringkasan',400),ds:str(v.ds,'Deskripsi',5000),fa:list(v.fa,5,'Fakta cepat',200),tb:list(v.tb,5,'Tab informasi',1500),f:str(v.f,'Fakta unik',600),ek:str(v.ek,'Peran ekosistem',1500)};
}
function articleData(v){return {id:id(v.id),n:str(v.n,'Judul',150),g:pick(v.g,['Konservasi','Fakta Unik','Species Story','Flora'],'Kategori'),d:str(v.d,'Tanggal artikel',70),r:num(v.r,1,60,'Menit baca'),c:'#1F6B45',sp:id(v.sp),im:id(v.im),im2:id(v.im2),p:list(v.p,2,'Paragraf',2500),h:str(v.h,'Subjudul',120),q:str(v.q,'Penjelasan',2500)}}
async function mutate(s,u,b){admin(u);const c=pick(b.collection,['species','zones','articles'],'Koleksi'),op=pick(b.op,['create','update','delete'],'Aksi'),v=b.data||{},key=id(v.id||b.id);
 return s.transaction(async t=>{const old=await t.get(c,key);if(op==='create'&&old)throw err(409,'ID sudah digunakan.');if(op!=='create'&&!old)throw err(404,'Data tidak ditemukan.');
 if(c==='zones'&&op!=='update')throw err(400,'Lima zona tetap terikat pada graf rute; hanya bisa diperbarui.');
 if(op==='delete'){if(c==='species'){const articles=await t.list('articles');if(articles.some(a=>a.sp===key||a.im===key||a.im2===key))throw err(409,'Spesies dipakai artikel. Ubah atau hapus artikel terkait dahulu.');}await t.del(c,key)}else{
 let value;if(c==='species')value=speciesData({...v,id:key},old);else if(c==='zones'){if(typeof v.active!=='boolean')throw err(400,'Status zona tidak valid.');value={...old,d:str(v.d,'Deskripsi',600),price:num(v.price,0,10000000,'Harga'),capacity:num(v.capacity,1,100000,'Kapasitas'),active:v.active}}
 else{value=articleData({...v,id:key});if(!await t.get('species',value.sp))throw err(400,'Spesies artikel tidak ditemukan.');for(const im of [value.im,value.im2])if(!imageKeys.has(im)&&!await t.get('species',im))throw err(400,'Kunci foto tidak tersedia.')}
 await t.set(c,key,value)}await audit(t,u,op,c,key);return {id:key}});
}
async function handler(req,res){
 res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 const send=(code,data)=>{res.statusCode=code;res.end(JSON.stringify(data))};
 try{const url=new URL(req.url,'http://localhost'),action=url.searchParams.get('action')||'catalog',s=await initialized();
 if(!['GET','POST'].includes(req.method))throw err(405,'Metode tidak diizinkan.');
 if(req.method==='POST')sameOrigin(req);
 const u=await auth.current(s,req);let result;
 if(req.method==='GET'){
  if(action==='config')result={mode,online:true,payment:'simulation',today:today(),maxDate:new Date(Date.parse(today())+90*86400000).toISOString().slice(0,10)};
  else if(action==='catalog')result=await catalog(s);
  else if(action==='me')result={user:u};
  else if(action==='availability'){const date=visitDate(url.searchParams.get('date'));const zones=await s.list('zones');result=await Promise.all(zones.map(async z=>({zoneId:z.id,available:z.active?Math.max(0,z.capacity-((await s.get('inventory',invID(date,z.id)))?.reserved||0)):0,price:z.price,active:z.active})));}
  else if(action==='account')result=await engage.account(s,u);
  else if(action==='quiz-active')result=await engage.activeQuiz(s,u);
  else if(action==='leaderboard')result=await engage.leaderboard(s,url.searchParams.get('category')||'campuran');
  else if(action==='bookings'){requireUser(u);result=(await s.list('bookings',{field:'uid',value:u.uid})).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));}
  else if(action==='admin'){admin(u);const [bookings,log,engagement]=await Promise.all([s.list('bookings'),s.list('audit'),engage.engagementStats(s)]);result={engagement,bookings:bookings.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)),audit:log.sort((a,b)=>b.at.localeCompare(a.at)).slice(0,100),photos:[...imageNames].sort()};}
  else throw err(404,'Endpoint tidak tersedia.');
 }else{const b=await body(req);if(!b||typeof b!=='object'||Array.isArray(b))throw err(400,'Data harus objek JSON.');
  if(action==='login'||action==='register'){throttle(req);const name=action==='register'&&b.name!==undefined?engage.nickname(b.name):undefined;const a=await auth.sign(s,b,action==='register');await engage.ensureProfile(s,a.user,name);res.setHeader('Set-Cookie',auth.cookieHeader(a.cookie));result={user:a.user}}
  else if(action==='logout'){await auth.logout(s,req,u);res.setHeader('Set-Cookie',auth.cookieHeader('',true));result={user:null}}
  else if(action==='profile')result=await engage.updateProfile(s,u,b);
  else if(action==='guide'){const q=str(b.question,'Pertanyaan',240),ctx=b.context===null||b.context===undefined?null:id(b.context);const c=await catalog(s);result=guide(q,ctx,c.species,c.zones);}
  else if(action==='planner'){const c=await catalog(s);result=planner(b,c.species,c.zones,routeEngine);}
  else if(action==='favorite'||action==='passport')result=await engage.collection(s,u,b,action);
  else if(action==='quiz-start')result=await engage.startQuiz(s,u,b);
  else if(action==='quiz-answer')result=await engage.answerQuiz(s,u,b);
  else if(action==='quiz-abandon')result=await engage.abandonQuiz(s,u,b);
  else if(action==='reserve')result=await reserve(s,u,b);
  else if(action==='transition')result=await transition(s,u,b);
  else if(action==='mutate')result=await mutate(s,u,b);
  else throw err(404,'Endpoint tidak tersedia.');
 }
 send(200,{ok:true,data:result});
 }catch(e){if(!e.status)console.error(e.message);send(e.status||500,{ok:false,error:e.status?e.message:'Layanan sedang bermasalah. Periksa konfigurasi server.'})}
}
module.exports={handler,today,initialized};
