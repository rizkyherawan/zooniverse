/* V5 — profiles, private collections, digital passport and server-graded ZooQuest. */
const crypto=require('node:crypto'),{err}=require('./auth.cjs');
const now=()=>new Date().toISOString(),key=(...parts)=>crypto.createHash('sha256').update(parts.join('|')).digest('hex');
const AVATARS=['leaf','harimau-sumatera','orangutan-kalimantan','komodo','penyu-hijau','cenderawasih-besar','bunga-bangkai'];
const CATEGORIES=['campuran','fauna','flora','status','tropis','subtropis'];
const STATUSES={CR:'Kritis',EN:'Terancam Punah',VU:'Rentan',NT:'Hampir Terancam',LC:'Risiko Rendah',DD:'Data Kurang'};
const user=u=>{if(!u)throw err(401,'Masuk terlebih dahulu untuk menggunakan fitur akun.');return u};
function text(v,label,max,optional=false){if(typeof v!=='string')throw err(400,label+' tidak valid.');v=v.trim();if((!v&&!optional)||v.length>max||/[<>\u0000-\u001F]/.test(v))throw err(400,label+' tidak valid (maksimal '+max+' karakter).');return v}
function nickname(v){v=text(v,'Nama panggilan',40);if(v.length<2||/@|https?:/i.test(v))throw err(400,'Nama panggilan minimal 2 karakter, tanpa alamat email atau URL.');return v}
function slug(v){if(typeof v!=='string'||!/^[a-z0-9][a-z0-9-]{0,79}$/.test(v))throw err(400,'ID tidak valid.');return v}
function bool(v,label){if(typeof v!=='boolean')throw err(400,label+' tidak valid.');return v}
function int(v,min,max,label){if(!Number.isInteger(v)||v<min||v>max)throw err(400,label+' tidak valid.');return v}
function baseProfile(u,name){const timestamp=now();return {id:key(u.uid),uid:u.uid,name:name||'Penjelajah',bio:'',avatar:'leaf',publicRanking:false,createdAt:timestamp,updatedAt:timestamp}}
async function ensureProfile(s,u,name){user(u);return s.transaction(async t=>{const id=key(u.uid);const old=await t.get('profiles',id);if(old)return old;const p=baseProfile(u,name);await t.set('profiles',id,p);return p})}
function profileView(p){return {name:p.name,bio:p.bio,avatar:p.avatar,publicRanking:p.publicRanking,createdAt:p.createdAt,updatedAt:p.updatedAt}}
async function updateProfile(s,u,b){user(u);const name=nickname(b.name),bio=text(b.bio??'','Bio',220,true),avatar=b.avatar,publicRanking=bool(b.publicRanking,'Pengaturan peringkat');if(!AVATARS.includes(avatar))throw err(400,'Avatar tidak tersedia.');
 return s.transaction(async t=>{const id=key(u.uid),old=await t.get('profiles',id)||baseProfile(u),scores=await t.list('quiz_scores',{field:'uid',value:u.uid});
 const next={...old,name,bio,avatar,publicRanking,updatedAt:now()};await t.set('profiles',id,next);
 for(const r of scores)await t.set('quiz_scores',r.id,{...r,name,avatar,visible:publicRanking});return profileView(next)})
}
async function collection(s,u,b,type){user(u);const speciesId=slug(b.speciesId),enabled=bool(b.enabled,'Status koleksi'),id=key(u.uid,speciesId),col=type==='favorite'?'favorites':'observations',note=type==='passport'&&enabled?text(b.note??'','Catatan',300,true):'';
 return s.transaction(async t=>{const old=await t.get(col,id);
 if(!enabled){if(old)await t.del(col,id);return {speciesId,enabled:false}}
 const found=await t.get('species',speciesId);if(!found)throw err(404,'Spesies tidak ditemukan.');
 if(type==='favorite'&&old)return {speciesId,enabled:true};
 const next={id,uid:u.uid,speciesId,createdAt:old?.createdAt||now(),updatedAt:now(),...(type==='passport'?{note}: {})};await t.set(col,id,next);return {speciesId,enabled:true,...(type==='passport'?{note}: {})}})
}
function attemptSummary(a){return {id:a.id,category:a.category,total:a.questions.length,score:a.score,startedAt:a.startedAt,completedAt:a.completedAt||null,status:a.status}}
async function account(s,u){user(u);const [p,favorites,observations,attempts,bookings]=await Promise.all([ensureProfile(s,u),s.list('favorites',{field:'uid',value:u.uid}),s.list('observations',{field:'uid',value:u.uid}),s.list('quiz_attempts',{field:'uid',value:u.uid}),s.list('bookings',{field:'uid',value:u.uid})]);
 const completed=attempts.filter(a=>a.status==='completed').sort((a,b)=>b.completedAt.localeCompare(a.completedAt));
 return {profile:profileView(p),favorites:favorites.map(x=>({speciesId:x.speciesId,createdAt:x.createdAt})).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)),observations:observations.map(x=>({speciesId:x.speciesId,note:x.note,createdAt:x.createdAt,updatedAt:x.updatedAt})).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)),quizHistory:completed.slice(0,50).map(attemptSummary),quizStats:{played:completed.length,correct:completed.reduce((n,a)=>n+a.score,0),answered:completed.reduce((n,a)=>n+a.questions.length,0),bestPercent:completed.length?Math.max(...completed.map(a=>Math.round(a.score/a.questions.length*100))):0,perfect:completed.some(a=>a.questions.length>=5&&a.score===a.questions.length)},bookings:bookings.sort((a,b)=>b.createdAt.localeCompare(a.createdAt))};
}
function shuffle(xs){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=crypto.randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function questionBank(species,zones,category){const pool=species.filter(x=>category==='fauna'?x.t==='fauna':category==='flora'?x.t==='flora':['tropis','subtropis'].includes(category)?x.climate?.includes(category):true);
 const zoneName=id=>zones.find(z=>z.id===id)?.n;
 const types=[
 {label:x=>'Apa status konservasi '+x.n+' di katalog?',value:x=>STATUSES[x.s],values:Object.values(STATUSES)},
 {label:x=>'Manakah nama ilmiah '+x.n+'?',value:x=>x.l,values:species.map(x=>x.l)},
 {label:x=>x.n+' termasuk kelas apa?',value:x=>x.k,values:species.map(x=>x.k)},
 {label:x=>'Di zona habitat mana '+x.n+' berada?',value:x=>zoneName(x.z),values:zones.map(z=>z.n)},
 {label:x=>'Spesies apa yang ada pada foto ini?',value:x=>x.n,values:species.map(x=>x.n),photo:true}
 ];
 const pairs=shuffle(pool.flatMap(x=>(category==='status'?[types[0]]:types).filter(t=>!t.photo||x.photos?.length).map(t=>({x,t}))));
 const out=[],seen=new Map();
 for(const {x,t} of pairs){if((seen.get(x.id)||0)>=(category==='status'?1:2))continue;const correct=t.value(x),wrong=shuffle([...new Set(t.values.filter(v=>v&&v!==correct))]).slice(0,3);if(!correct||wrong.length<3)continue;
 const opts=shuffle([correct,...wrong]);out.push({speciesId:x.id,prompt:t.label(x),options:opts,correctIndex:opts.indexOf(correct),explanation:t.photo?'Foto ini menampilkan '+x.n+' ('+x.l+').':'Jawaban sesuai katalog: '+correct+'.',photo:t.photo?x.photos[0]:null});seen.set(x.id,(seen.get(x.id)||0)+1)
 }return out
}
const activeID=u=>key(u.uid),expiry=2*60*60*1000;
const expired=a=>Date.parse(a.startedAt)+expiry<=Date.now();
function questionView(a){const q=a.questions[a.answers.length];return q?{index:a.answers.length,prompt:q.prompt,options:q.options,photo:q.photo}:null}
function attemptView(a){return {...attemptSummary(a),answered:a.answers.length,question:a.status==='active'?questionView(a):null}}
async function activeQuiz(s,u){user(u);const active=await s.get('quiz_active',activeID(u));if(!active)return null;const a=await s.get('quiz_attempts',active.attemptId);return a&&a.uid===u.uid&&a.status==='active'&&!expired(a)?attemptView(a):null}
async function startQuiz(s,u,b){user(u);const category=b.category,total=int(b.total,1,20,'Jumlah soal');if(!CATEGORIES.includes(category))throw err(400,'Kategori tidak valid.');
 const [species,zones]=await Promise.all([s.list('species'),s.list('zones')]);const bank=questionBank(species,zones,category);if(total>bank.length)throw err(400,'Jumlah soal tersedia untuk kategori ini: '+bank.length+'.');
 return s.transaction(async t=>{const uidKey=activeID(u),ptr=await t.get('quiz_active',uidKey),old=ptr?await t.get('quiz_attempts',ptr.attemptId):null;
 if(old?.uid===u.uid&&old.status==='active'&&!expired(old))return attemptView(old);
 const a={id:crypto.randomUUID(),uid:u.uid,category,questions:bank.slice(0,total),answers:[],score:0,status:'active',startedAt:now(),completedAt:null};
 if(old?.uid===u.uid&&old.status==='active')await t.set('quiz_attempts',old.id,{...old,status:'expired'});
 await t.set('quiz_attempts',a.id,a);await t.set('quiz_active',uidKey,{id:uidKey,attemptId:a.id});return attemptView(a)})
}
function answerView(a,i){const q=a.questions[i],answer=a.answers[i];return {attempt:attemptView(a),feedback:{index:i,selectedIndex:answer.selectedIndex,correctIndex:q.correctIndex,correct:answer.correct,explanation:q.explanation,speciesId:q.speciesId}}}
async function answerQuiz(s,u,b){user(u);const id=slug(b.id),i=int(b.index,0,19,'Nomor soal'),choice=int(b.choice,0,3,'Pilihan');
 return s.transaction(async t=>{const a=await t.get('quiz_attempts',id);if(!a||a.uid!==u.uid)throw err(404,'Sesi kuis tidak ditemukan.');
 if(i<a.answers.length){if(a.answers[i].selectedIndex!==choice)throw err(409,'Soal ini sudah dijawab.');return answerView(a,i)}
 if(a.status!=='active'||expired(a))throw err(409,'Sesi kuis sudah selesai atau kedaluwarsa.');if(i!==a.answers.length||!a.questions[i])throw err(409,'Jawab soal sesuai urutan.');
 const correct=choice===a.questions[i].correctIndex,answers=[...a.answers,{selectedIndex:choice,correct}],score=a.score+(correct?1:0),complete=answers.length===a.questions.length;
 const next={...a,answers,score,status:complete?'completed':'active',completedAt:complete?now():null};
 let profile,best,scoreId;
 if(complete&&a.questions.length===5){scoreId=key(u.uid,a.category);[profile,best]=await Promise.all([t.get('profiles',key(u.uid)),t.get('quiz_scores',scoreId)])}
 await t.set('quiz_attempts',a.id,next);
 if(complete){await t.del('quiz_active',activeID(u));if(scoreId&&(!best||score>best.score))await t.set('quiz_scores',scoreId,{id:scoreId,uid:u.uid,category:a.category,score,total:5,name:profile?.name||'Penjelajah',avatar:profile?.avatar||'leaf',visible:profile?.publicRanking===true,completedAt:next.completedAt})}
 return answerView(next,i)})
}
async function abandonQuiz(s,u,b){user(u);const id=slug(b.id);return s.transaction(async t=>{const a=await t.get('quiz_attempts',id),ptr=await t.get('quiz_active',activeID(u));if(!a||a.uid!==u.uid)throw err(404,'Sesi kuis tidak ditemukan.');if(a.status==='active'){await t.set('quiz_attempts',id,{...a,status:'abandoned'});if(ptr?.attemptId===a.id)await t.del('quiz_active',activeID(u))}return {id,status:a.status==='active'?'abandoned':a.status}})}
async function leaderboard(s,category){if(!CATEGORIES.includes(category))throw err(400,'Kategori tidak valid.');const scores=(await s.list('quiz_scores',{field:'category',value:category})).filter(x=>x.visible).sort((a,b)=>b.score-a.score||a.completedAt.localeCompare(b.completedAt)||a.id.localeCompare(b.id)).slice(0,20);return scores.map((x,i)=>({rank:i+1,name:x.name,avatar:x.avatar,score:x.score,total:5}))}
async function engagementStats(s){const [profiles,favorites,observations,completed]=await Promise.all([s.list('profiles'),s.list('favorites'),s.list('observations'),s.list('quiz_attempts',{field:'status',value:'completed'})]);return {profiles:profiles.length,favorites:favorites.length,observations:observations.length,completedQuizzes:completed.length}}
module.exports={nickname,ensureProfile,account,updateProfile,collection,activeQuiz,startQuiz,answerQuiz,abandonQuiz,leaderboard,engagementStats};
