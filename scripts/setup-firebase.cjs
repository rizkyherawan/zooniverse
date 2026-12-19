const path=require('node:path');
try{process.loadEnvFile(path.join(__dirname,'../.env'))}catch(e){if(e.code!=='ENOENT')throw e}
process.env.DATA_MODE='firebase';
const {firebase,seedData}=require('../server/store.cjs');
(async()=>{const [, ,cmd,email]=process.argv;
 if(cmd==='seed'){console.log(await seedData()?'Katalog awal berhasil diimpor.':'Seed sudah ada; pembaruan foto bawaan V6.2 diperiksa. Foto yang telah diubah admin dan data lain tidak ditimpa.')}
 else if(cmd==='admin'&&email){const auth=require('firebase-admin/auth').getAuth(firebase());const user=await auth.getUserByEmail(email);await auth.setCustomUserClaims(user.uid,{...user.customClaims,admin:true});await auth.revokeRefreshTokens(user.uid);console.log('Hak admin aktif untuk '+email+'. Login ulang.')}
 else throw Error('Gunakan seed atau admin <email>.');
})().catch(e=>{console.error(e.message);process.exitCode=1});
