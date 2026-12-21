/* Pemutar rekaman lokal. Nama ilmiah juga diperiksa agar edit admin
   tidak menyebabkan rekaman satwa lama dipasangkan ke spesies baru. */
const audioFor=x=>{
  if(!x || x.t!=='fauna' || !Object.hasOwn(ANIMAL_AUDIO,x.id))return null;
  const a=ANIMAL_AUDIO[x.id];
  return String(x.l).trim().toLowerCase()===a.catalogTaxon.toLowerCase()?a:null;
};
const pauseAnimalAudio=()=>document.querySelectorAll('audio[data-animal-audio]').forEach(a=>a.pause());
const animalAudioPanel=x=>{
  const a=audioFor(x);
  if(!a)return `<section class="animal-audio animal-audio-empty" aria-label="Suara satwa">
    <div class="animal-audio-heading"><span class="animal-audio-icon">${ic('sound')}</span><div><h3>Suara satwa</h3><p>Rekaman asli belum tersedia untuk spesies ini.</p></div></div>
    <a href="#eksplorasi" data-a="audioBrowse" class="animal-audio-link">Jelajahi satwa dengan rekaman suara ${ic('arrow','h-4 w-4')}</a>
  </section>`;
  const creditParts=[esc(a.author)];
  if(a.source)creditParts.push(`<a href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">Rekaman sumber</a>`);
  creditParts.push(a.licenseUrl?`<a href="${esc(a.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(a.license)}</a>`:esc(a.license));
  return `<section class="animal-audio" aria-label="Rekaman suara ${esc(x.n)}">
    <div class="animal-audio-heading"><span class="animal-audio-icon">${ic('sound')}</span><div><h3>Dengarkan ${esc(x.n)}</h3><p>${esc(a.label)}</p></div></div>
    <div class="animal-audio-line"><span class="animal-audio-tag"><span></span> ${a.localAsset?'Rekaman lokal':'Rekaman asli'}</span><span>${esc(a.duration)} detik</span>${a.educationOnly?'<span class="animal-audio-nc" title="Hanya untuk penggunaan nonkomersial">Nonkomersial</span>':''}</div>
    <audio data-animal-audio controls preload="metadata" src="${esc(a.file)}" aria-label="Putar rekaman ${esc(x.n)}">Browser tidak mendukung audio. <a href="${esc(a.file)}">Buka berkas MP3.</a></audio>
    <div class="animal-audio-status" role="status" aria-live="polite">Tekan putar untuk mendengarkan.</div>${a.educationOnly?'<p class="animal-audio-taxon">Lisensi khusus demo nonkomersial; tidak untuk penggunaan berbayar.</p>':''}
    <p class="animal-audio-taxon"><i>${esc(a.taxon)}</i> · ${esc(a.scope)}</p>
    <details class="animal-audio-credit"><summary>Sumber & lisensi</summary><p>${creditParts.join(' · ')}</p><p>${esc(a.modifications)}</p><a href="${esc(a.file)}" download>Unduh MP3</a></details>
  </section>`;
};
function animalAudioStatus(a,message,error=false){
  const panel=a.closest('.animal-audio'),status=panel?.querySelector('.animal-audio-status');
  if(status){status.textContent=message;status.classList.toggle('is-error',error)}
}
document.addEventListener('play',e=>{
  const a=e.target;if(!a.matches?.('audio[data-animal-audio]'))return;
  document.querySelectorAll('audio[data-animal-audio]').forEach(other=>{if(other!==a)other.pause()});
  a.closest('.animal-audio')?.classList.add('is-playing');
  animalAudioStatus(a,'Sedang memutar rekaman asli.');
},true);
document.addEventListener('pause',e=>{
  const a=e.target;if(!a.matches?.('audio[data-animal-audio]'))return;
  a.closest('.animal-audio')?.classList.remove('is-playing');
  if(!a.ended&&!a.error)animalAudioStatus(a,'Dijeda. Tekan putar untuk melanjutkan.');
},true);
document.addEventListener('ended',e=>{
  const a=e.target;if(!a.matches?.('audio[data-animal-audio]'))return;
  a.closest('.animal-audio')?.classList.remove('is-playing');
  animalAudioStatus(a,'Selesai. Tekan putar untuk mendengarkan lagi.');
},true);
document.addEventListener('error',e=>{
  const a=e.target;if(!a.matches?.('audio[data-animal-audio]'))return;
  a.closest('.animal-audio')?.classList.remove('is-playing');
  animalAudioStatus(a,'Rekaman gagal dimuat. Muat ulang halaman atau buka MP3 melalui Sumber & lisensi.',true);
},true);
