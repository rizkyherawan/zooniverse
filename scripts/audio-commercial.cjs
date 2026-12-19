/* Remove restricted files before a commercial deployment; run on a COPY of the project. */
const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'../public');
const manifestFile=path.join(root,'assets/audio/manifest.json'),creditsFile=path.join(root,'assets/audio/CREDITS.md');
const manifest=JSON.parse(fs.readFileSync(manifestFile,'utf8')),removed=[];
for(const [id,a] of Object.entries(manifest)){if(a.educationOnly||/\bNC\b/.test(a.license)){fs.rmSync(path.join(root,a.file.replace(/^\//,'')),{force:true});delete manifest[id];removed.push(id)}}
fs.writeFileSync(manifestFile,JSON.stringify(manifest,null,2)+'\n');
fs.writeFileSync(path.join(root,'js/audio-data.js'),'/* Rekaman lokal asli. */\nconst ANIMAL_AUDIO='+JSON.stringify(manifest,null,2)+';\n');
let credits=fs.readFileSync(creditsFile,'utf8').split(/(?=^## )/m);
fs.writeFileSync(creditsFile,credits.filter(section=>!removed.some(id=>section.split('\n')[0].includes('`'+id+'.mp3`'))).join(''));
console.log('Rekaman khusus nonkomersial dihapus:',removed.join(', ')||'tidak ada','\nRekaman tersisa:',Object.keys(manifest).length);
