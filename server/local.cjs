const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'../public');
try{process.loadEnvFile(path.resolve(__dirname,'../.env'))}catch(e){if(e.code!=='ENOENT')throw e}
const {handler,initialized}=require('./service.cjs');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.md':'text/plain; charset=utf-8','.mp3':'audio/mpeg','.ogg':'audio/ogg'};
function createServer(){return http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
 try{const url=new URL(req.url,'http://127.0.0.1');if(url.pathname==='/api/service')return handler(req,res);if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
 const rel=decodeURIComponent(url.pathname).replace(/^\/+/,''),f=path.resolve(root,rel||'index.html');if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end('Not found')}
 const ext=path.extname(f),size=fs.statSync(f).size;
 const headers={'Content-Type':mime[ext]||'application/octet-stream','Cache-Control':rel.startsWith('assets/')?'public, max-age=86400':'no-cache','Content-Length':size};
 // MP3/OGG byte ranges let the browser load metadata and seek without downloading the entire recording.
 let start=0,end=size-1,status=200;
 if(ext==='.mp3'||ext==='.ogg'){
  headers['Accept-Ranges']='bytes';
  if(req.headers.range&&req.method==='GET'){
   const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
   let valid=!!match&&!!(match[1]||match[2])&&size>0;
   if(valid){
    if(!match[1]){const suffix=Number(match[2]);valid=Number.isSafeInteger(suffix)&&suffix>0;start=Math.max(0,size-suffix)}
    else{start=Number(match[1]);if(match[2])end=Math.min(Number(match[2]),size-1);valid=Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start<size&&start<=end&&(!match[2]||Number.isSafeInteger(Number(match[2])))}
   }
   if(!valid){res.writeHead(416,{...headers,'Content-Range':'bytes */'+size,'Content-Length':0});return res.end()}
   status=206;headers['Content-Range']=`bytes ${start}-${end}/${size}`;headers['Content-Length']=end-start+1;
  }
 }
 res.writeHead(status,headers);if(req.method==='HEAD'||size===0)res.end();else fs.createReadStream(f,{start,end}).pipe(res)
 }catch{res.writeHead(400);res.end('Bad request')}
})}
if(require.main===module){initialized().then(()=>{const port=Number(process.env.PORT)||3000;createServer().listen(port,'127.0.0.1',()=>console.log('Zooniverse V6.5 — http://127.0.0.1:'+port+' ('+(process.env.DATA_MODE||'sqlite')+')'))}).catch(e=>{console.error(e.message);process.exitCode=1})}
module.exports={createServer};
