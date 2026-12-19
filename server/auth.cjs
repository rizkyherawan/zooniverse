const crypto=require('node:crypto'),{mode,firebase}=require('./store.cjs');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const token=()=>crypto.randomBytes(32).toString('hex');
const ttl=5*24*60*60*1000;
function err(status,message){return Object.assign(new Error(message),{status})}
function passHash(pass,salt=token()){return salt+':'+crypto.scryptSync(pass,salt,64).toString('hex')}
function compare(pass,h){const [salt,digest]=h.split(':');return crypto.timingSafeEqual(Buffer.from(digest,'hex'),Buffer.from(passHash(pass,salt).split(':')[1],'hex'))}
const normalizeEmail=e=>String(e||'').trim().toLowerCase();
function validate(email,password){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)throw err(400,'Alamat email tidak valid.');if(typeof password!=='string'||password.length<8||password.length>128)throw err(400,'Password harus 8–128 karakter.')}
async function seedAccounts(s){if(mode!=='sqlite')return;await s.transaction(async t=>{if(await t.get('meta','demo-accounts'))return;for(const [email,password,role] of [['admin@zooniverse.test','AdminDemo2026!','admin'],['guest@zooniverse.test','GuestDemo2026!','guest']]){const uid=crypto.randomUUID();await t.set('accounts',hash(email),{uid,email,role,password:passHash(password)})}await t.set('meta','demo-accounts',{id:'demo-accounts'})})}
const publicUser=u=>({uid:u.uid,email:u.email,role:u.role==='admin'?'admin':'guest'});
function auth(){return require('firebase-admin/auth').getAuth(firebase())}
async function identity(email,password,register){
 if(!process.env.FIREBASE_WEB_API_KEY)throw err(503,'Firebase Web API Key belum diatur.');
 const url='https://identitytoolkit.googleapis.com/v1/accounts:'+ (register?'signUp':'signInWithPassword')+'?key='+encodeURIComponent(process.env.FIREBASE_WEB_API_KEY);
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password,returnSecureToken:true}),signal:AbortSignal.timeout(12000)});
 if(!r.ok){if(r.status===429)throw err(429,'Terlalu banyak percobaan, coba lagi nanti.');throw err(400,register?'Pendaftaran gagal. Periksa email dan kebijakan password.':'Email atau password tidak sesuai.')}
 const {idToken}=await r.json(),u=await auth().verifyIdToken(idToken);if(Date.now()/1000-u.auth_time>300)throw err(401,'Silakan login ulang.');
 return {user:publicUser({...u,role:u.admin?'admin':'guest'}),cookie:await auth().createSessionCookie(idToken,{expiresIn:ttl})}
}
async function sign(s,body,register=false){
 const email=normalizeEmail(body.email),password=body.password;validate(email,password);
 if(mode==='firebase')return identity(email,password,register);
 let account;
 await s.transaction(async t=>{account=await t.get('accounts',hash(email));if(register){if(account)throw err(409,'Email sudah terdaftar.');account={uid:crypto.randomUUID(),email,role:'guest',password:passHash(password)};await t.set('accounts',hash(email),account)}else if(!account||!compare(password,account.password))throw err(401,'Email atau password tidak sesuai.')});
 const cookie=token();await s.set('sessions',hash(cookie),{uid:account.uid,email,expires:Date.now()+ttl});return {user:publicUser(account),cookie};
}
function readCookie(req){const m=(req.headers.cookie||'').match(/(?:^|;\s*)zv_session=([^;]+)/);return m?m[1]:''}
async function current(s,req){
 const cookie=readCookie(req);if(!cookie)return null;
 if(mode==='firebase'){try{const u=await auth().verifySessionCookie(cookie,true);return publicUser({...u,role:u.admin?'admin':'guest'})}catch{return null}}
 if(!/^[a-f0-9]{64}$/.test(cookie))return null;const session=await s.get('sessions',hash(cookie));if(!session||session.expires<Date.now())return null;const a=await s.get('accounts',hash(session.email));return a?publicUser(a):null;
}
async function logout(s,req,u){const c=readCookie(req);if(c&&mode==='sqlite')await s.del('sessions',hash(c));else if(u&&mode==='firebase')await auth().revokeRefreshTokens(u.uid)}
function cookieHeader(value,clear=false){return 'zv_session='+value+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+(clear?0:ttl/1000)+(process.env.VERCEL?'; Secure':'')}
module.exports={err,seedAccounts,sign,current,logout,cookieHeader};
