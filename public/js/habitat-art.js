/* V6.5: local WebP educational sprites and layered idle motion. Full source terrain archived in tools/. */
const HABITAT63=[
 {id:'hutan-tropis',name:'Hutan Hujan Tropis',land:'Kanopi rapat, lantai hutan lembap dan bunga hutan.',color:'#42784b',focus:[190,185]},
 {id:'savana',name:'Savana',land:'Padang rumput musiman, pohon jarang dan bebatuan kering.',color:'#a78249',focus:[600,142]},
 {id:'lahan-basah',name:'Lahan Basah',land:'Rawa, sungai dangkal, tepian lumpur dan vegetasi riparian.',color:'#3a8880',focus:[1000,185]},
 {id:'pegunungan',name:'Pegunungan',land:'Punggung bukit, hutan pinus dan vegetasi dataran tinggi.',color:'#778168',focus:[1032,505]},
 {id:'pesisir',name:'Pesisir & Laut',land:'Pantai berpasir, hutan bakau, perairan dangkal dan laut.',color:'#337c91',focus:[591,480]}
];
/* Species are only interactive when the corresponding catalog entry still matches this taxon
   and habitat. No invented audio, and visual size is intentionally illustrative. */
const WILDLIFE63=[
 {id:'harimau-sumatera',zone:'hutan-tropis',taxon:'Panthera tigris sumatrae',label:'Harimau',x:135,y:115,s:.97,kind:'tiger',motion:'Atraksi visual: menerkam maju, efek cakar dan gelombang auman.'},
 {id:'rafflesia-arnoldii',zone:'hutan-tropis',taxon:'Rafflesia arnoldii',label:'Rafflesia',x:62,y:259,s:.73,kind:'rafflesia',motion:'Bunga berdenyut lembut dan efek kilau kelopak.'},
 {id:'komodo',zone:'savana',taxon:'Varanus komodoensis',label:'Komodo',x:504,y:84,s:.95,kind:'komodo',motion:'Komodo melangkah maju dan mengayun tubuh.'},
 {id:'jalak-bali',zone:'savana',taxon:'Leucopsar rothschildi',label:'Jalak Bali',x:708,y:81,s:.83,kind:'myna',motion:'Jalak Bali melompat dan melayang sebentar.'},
 {id:'jati',zone:'savana',taxon:'Tectona grandis',label:'Jati',x:782,y:75,s:.83,kind:'jati',motion:'Pohon jati bergoyang tertiup angin.'},
 {id:'buaya-muara',zone:'lahan-basah',taxon:'Crocodylus porosus',label:'Buaya',x:1097,y:139,s:.92,kind:'croc',motion:'Buaya meluncur maju dengan percikan air.'},
 {id:'bekantan',zone:'lahan-basah',taxon:'Nasalis larvatus',label:'Bekantan',x:924,y:98,s:.78,kind:'monkey',motion:'Bekantan melompat dan berputar sebagai atraksi visual.'},
 {id:'elang-jawa',zone:'pegunungan',taxon:'Nisaetus bartelsi',label:'Elang Jawa',x:1061,y:384,s:1.08,kind:'eagle',motion:'Elang melesat dan melayang tinggi sebelum kembali.'},
 {id:'edelweis-jawa',zone:'pegunungan',taxon:'Anaphalis javanica',label:'Edelweis',x:1124,y:574,s:.85,kind:'edelweiss',motion:'Bunga edelweis bergoyang dengan efek serbuk halus.'},
 {id:'penyu-hijau',zone:'pesisir',taxon:'Chelonia mydas',label:'Penyu',x:484,y:551,s:.94,kind:'turtle',motion:'Penyu meluncur dan berbelok di air dengan jejak riak.'},
 {id:'hiu-paus',zone:'pesisir',taxon:'Rhincodon typus',label:'Hiu Paus',x:515,y:423,s:1.03,kind:'whale',motion:'Hiu paus berenang maju dengan gerak melengkung.'},
 {id:'bakau',zone:'pesisir',taxon:'Rhizophora mucronata',label:'Bakau',x:414,y:590,s:.74,kind:'mangrove',motion:'Bakau bergoyang lembut dengan akar tunjang terlihat.'}
];
function map63Catalog(w){return S.find(s=>s.id===w.id&&s.z===w.zone&&String(s.l).toLowerCase()===w.taxon.toLowerCase())}

const SPRITE64={tiger:[170,88],rafflesia:[75,70],komodo:[146,62],myna:[68,86],jati:[72,82],croc:[132,55],monkey:[80,80],eagle:[140,102],edelweiss:[72,80],turtle:[88,88],whale:[132,58],mangrove:[76,86]};
/* Layer the sprites that need articulated wings, flippers or legs. Each layer
   reuses the same WebP, so no extra image downloads. Static previews remain a single image. */
function map65Sprite(w,width,height,interactive){
 const href="/assets/map/"+w.kind+".webp";
 const plain=`<image class="map64-sprite" href="${href}" x="${-width/2}" y="${-height/2}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>`;
 if(!interactive)return plain;
 const parts=w.kind==='eagle'?{size:[306,275],left:'M0 0H186V96L163 132L124 178H0Z',right:'M197 115L306 104V230L159 222L169 157Z',body:'M165 91L181 45H261V117L220 125L201 145L182 192L198 234L92 260L45 237L54 180L121 150Z'}:
 w.kind==='turtle'?{size:[275,275],left:'M0 32H111L111 73L80 119H0Z',right:'M164 32H275V124L189 114L165 74Z',body:'M101 0H175L177 52L204 77L224 130L222 206L233 275H44L51 204L51 125L76 77L103 50Z'}:
 w.kind==='tiger'?{size:[320,164],hindNear:'M47 61L98 66L112 83L93 105L77 116L67 126L67 164H28V112L47 98Z',hindFar:'M98 70L142 72L144 99L128 130L160 144L161 164H99L99 135L104 104Z',frontFar:'M180 77L222 79L217 112L200 129L205 142L206 164H163L164 139L179 105Z',frontNear:'M207 63L244 68L260 111L270 136L297 147V164H245L223 129L204 100Z',body:'M0 0H320V97H249L232 92L212 92L200 98L182 96L155 99L136 94L110 87L94 90L80 89L63 88L39 86L34 118H0Z'}:null;
 let art=plain;
 if(parts){
  const [sw,sh]=parts.size,id='map65-'+w.kind,limbs=w.kind==='tiger'?['hindFar','frontFar','hindNear','frontNear']:['left','right'],frag=i=>`<image href="${href}" width="${sw}" height="${sh}" clip-path="url(#${id}-${i})" pointer-events="none"/>`;
  art=`<svg class="map64-sprite map65-articulated" x="${-width/2}" y="${-height/2}" width="${width}" height="${height}" viewBox="0 0 ${sw} ${sh}" overflow="visible" pointer-events="none">
   <defs>${[...limbs,'body'].map(i=>`<clipPath id="${id}-${i}"><path d="${parts[i]}"/></clipPath>`).join('')}</defs>
   ${limbs.map(i=>`<g class="map65-limb map65-${i}">${frag(i)}</g>`).join('')}${frag('body')}
   </svg>`;
 }
 return `<g class="map65-idle" pointer-events="none">${art}</g>`;
}
function map63Wildlife({interactive=false}={}){
 return WILDLIFE63.map(w=>{
  const s=map63Catalog(w);if(!s)return '';
  const [width,height]=SPRITE64[w.kind], labelW=Math.max(64,w.label.length*7.7+14),labelY=height/2+7;
  return `<g class="map63-wildlife map64-wildlife" transform="translate(${w.x} ${w.y})" ${interactive?`data-map-species="${esc(w.id)}" data-kind="${w.kind}" tabindex="0" role="button" aria-label="Atraksi ${esc(s.n)}" aria-pressed="false"`:'aria-hidden="true"'}>
  <title>${esc(s.n)} · ${esc(w.motion)}</title>
  <ellipse cx="0" cy="${height/2-2}" rx="${Math.min(width*.36,50)}" ry="7" fill="#224a35" opacity=".17" pointer-events="none"/>
  <rect class="map63-hit" x="${-width/2-13}" y="${-height/2-12}" width="${width+26}" height="${height+38}" rx="12" fill="transparent" stroke="transparent"/>
  ${map65Sprite(w,width,height,interactive)}
  ${interactive?`<g class="map64-fx" opacity="0" pointer-events="none"><path d="${w.kind==='tiger'?'M22 -34l17 -20M30 -23l20 -23M38 -15l18 -20M53 -32q13 -13 0 -26M61 -29q20 -20 0 -36':['turtle','whale','croc'].includes(w.kind)?'M-39 26q20 8 40 0t40 0M-33 34q15 6 30 0t36 0':'M-27 -27l0 -10m-5 5h10M24 -38v-11m-5 5h10M36 13v-10m-5 5h10'}" fill="none" stroke="#fff8d6" stroke-width="3.2" stroke-linecap="round"/></g>`:''}
  <rect class="map63-spec-label" x="${-labelW/2}" y="${labelY}" width="${labelW}" height="18" rx="9" fill="#fbfff4" stroke="#688573" stroke-opacity=".4" stroke-width=".9"/>
  <text class="map63-spec-text" y="${labelY+12.5}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="11.3" font-weight="650" fill="#294c39" pointer-events="none">${esc(w.label)}</text></g>`;
 }).join('');
}
