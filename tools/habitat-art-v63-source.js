/* V6.3 Living Habitats: original SVG habitat artwork. No network, video, canvas or
   animation libraries. All geometry uses the existing 1200 × 800 route map. */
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
 {id:'harimau-sumatera',zone:'hutan-tropis',taxon:'Panthera tigris sumatrae',label:'Harimau',x:133,y:116,s:.97,kind:'tiger',motion:'Membuka rahang dan menggerakkan ekor, ilustrasi perilaku mengaum.'},
 {id:'rafflesia-arnoldii',zone:'hutan-tropis',taxon:'Rafflesia arnoldii',label:'Rafflesia',x:62,y:259,s:.73,kind:'rafflesia',motion:'Bunga Rafflesia di lantai hutan; daun tumbuhan di sekitarnya bergerak halus.'},
 {id:'komodo',zone:'savana',taxon:'Varanus komodoensis',label:'Komodo',x:505,y:87,s:.95,kind:'komodo',motion:'Ekor dan lidah bercabang bergerak seperti Komodo saat menjelajah.'},
 {id:'jalak-bali',zone:'savana',taxon:'Leucopsar rothschildi',label:'Jalak Bali',x:708,y:93,s:.83,kind:'myna',motion:'Burung bertengger, sesekali mengangkat sayap dan menggerakkan kepala.'},
 {id:'jati',zone:'savana',taxon:'Tectona grandis',label:'Jati',x:775,y:74,s:.83,kind:'jati',motion:'Daun dan kanopi pohon jati bergerak halus di savana.'},
 {id:'buaya-muara',zone:'lahan-basah',taxon:'Crocodylus porosus',label:'Buaya',x:1098,y:139,s:.92,kind:'croc',motion:'Buaya bergerak pelan di air, ekor mengayun.'},
 {id:'bekantan',zone:'lahan-basah',taxon:'Nasalis larvatus',label:'Bekantan',x:926,y:96,s:.78,kind:'monkey',motion:'Bekantan bertengger dengan ekor yang bergerak perlahan.'},
 {id:'elang-jawa',zone:'pegunungan',taxon:'Nisaetus bartelsi',label:'Elang Jawa',x:1090,y:381,s:1.08,kind:'eagle',motion:'Mengepakkan sayap dan melayang di pegunungan.'},
 {id:'edelweis-jawa',zone:'pegunungan',taxon:'Anaphalis javanica',label:'Edelweis',x:1126,y:575,s:.85,kind:'edelweiss',motion:'Tangkai dan bunga edelweis bergoyang halus tertiup angin.'},
 {id:'penyu-hijau',zone:'pesisir',taxon:'Chelonia mydas',label:'Penyu',x:490,y:552,s:.94,kind:'turtle',motion:'Sirip depan dan belakang bergerak mendayung, tubuh meluncur di air.'},
 {id:'hiu-paus',zone:'pesisir',taxon:'Rhincodon typus',label:'Hiu Paus',x:508,y:422,s:1.03,kind:'whale',motion:'Hiu paus mengayunkan ekor dan berenang perlahan.'},
 {id:'bakau',zone:'pesisir',taxon:'Rhizophora mucronata',label:'Bakau',x:414,y:590,s:.74,kind:'mangrove',motion:'Kanopi bakau bergoyang ringan, dengan akar tunjang tampak di pesisir.'}
];
function map63Catalog(w){return S.find(s=>s.id===w.id&&s.z===w.zone&&String(s.l).toLowerCase()===w.taxon.toLowerCase())}
const map63Anim=(on,attr,values,dur,extra='')=>on?`<animate attributeName="${attr}" values="${values}" dur="${dur}s" repeatCount="indefinite" ${extra}/>`:'';
const map63Rotate=(on,values,dur,extra='')=>on?`<animateTransform attributeName="transform" type="rotate" values="${values}" dur="${dur}s" repeatCount="indefinite" ${extra}/>`:'';
const map63Move=(on,values,dur,extra='')=>on?`<animateTransform attributeName="transform" type="translate" values="${values}" dur="${dur}s" repeatCount="indefinite" ${extra}/>`:'';
const map63Shadow=(x,y,rx,ry,o=.22)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#193e30" opacity="${o}"/>`;
function map63Defs(){
 const lg=(id,a,b,c,xy='0% 0% 100% 100%')=>{const [x1,y1,x2,y2]=xy.split(' ');return `<linearGradient id="§${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`};
 return `<defs>
 ${lg('forest','#a9c88d','#6a9c67','#3e795a')}
 ${lg('grass','#f5e5b6','#ddc58a','#c4a36a')}
 ${lg('marsh','#b8d6b4','#70b3a7','#3a8b81')}
 ${lg('ridge','#d8d9bd','#a6bc93','#66886b')}
 ${lg('sea','#b3e0cd','#72c5c8','#358ca3')}
 ${lg('deepsea','#73c4c1','#369dac','#2b708e')}
 ${lg('sand','#fff0c9','#e9d2a2','#c8b586')}
 ${lg('rock','#c8cbba','#8d9a82','#5e7768')}
 ${lg('bark','#9c7851','#76503c','#493b32')}
 ${lg('tiger','#f8bd64','#c77a32','#995120')}
 ${lg('turtle','#c8c993','#7a9b6b','#355f60')}
 ${lg('scale','#d9cd93','#92855a','#605e44')}
 ${lg('croc','#a9b279','#697f50','#425b40')}
 ${lg('shark','#90b9bc','#4c8393','#305a70')}
 ${lg('monkey','#e5ae70','#b86b43','#80513b')}
 <pattern id="§meadow" width="42" height="35" patternUnits="userSpaceOnUse"><path d="M6 11l2-5m-2 5l-3-3 M25 26l1-6m0 6l4-4 M34 7l3-3" stroke="#729563" stroke-width="1.4" stroke-linecap="round" opacity=".32"/><circle cx="13" cy="26" r="1" fill="#fafdde" opacity=".7"/></pattern>
 <pattern id="§sandgrain" width="32" height="27" patternUnits="userSpaceOnUse"><circle cx="6" cy="5" r="1.4" fill="#9b8253" opacity=".25"/><path d="M18 18l4 2m7-16l2 1" stroke="#fffcdf" stroke-width="2" opacity=".55"/></pattern>
 <pattern id="§seafoam" width="85" height="48" patternUnits="userSpaceOnUse"><path d="M3 12q16-7 30 0m23 20q12-5 24 0" stroke="#e9fff4" opacity=".35" stroke-width="2.2" fill="none" stroke-linecap="round"/></pattern>
 <symbol id="§canopy" overflow="visible" viewBox="-31 -43 62 80">
  <ellipse cx="8" cy="23" rx="24" ry="9" fill="#214d38" opacity=".2"/><path d="M-5 19L-3-6h6l3 25 8 6H-13Z" fill="url(#§bark)"/>
  <path d="M-25-4Q-37-21-18-30Q-14-45 4-36Q24-45 26-27Q42-18 27-6Q29 10 10 11Q-5 22-15 10Q-33 12-25-4Z" fill="#2f6846"/>
  <path d="M-25-9Q-32-23-13-27Q-10-39 6-32Q23-39 27-22Q35-9 22-5Q24 6 11 6Q-5 15-15 4Q-25 5-25-9Z" fill="currentColor"/>
  <path d="M-21-16Q-20-28-6-27Q-2-35 8-29M-11-7Q0-16 14-12M14-26q12 1 9 13" fill="none" stroke="#f2f9d4" stroke-opacity=".30" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M-15 0q11-6 18 2m9 2q7-7 14-7" fill="none" stroke="#205b40" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>
 </symbol>
 <symbol id="§palm" viewBox="-32 -39 64 74" overflow="visible"><ellipse cx="5" cy="25" rx="23" ry="7" fill="#204d3a" opacity=".16"/><path d="M-3 26Q4 0 0-19l5-1Q11 2 3 27Z" fill="url(#§bark)"/><path d="M1-18Q-15-39-31-25Q-12-28 1-13M1-18Q-24-22-31-6Q-11-15 4-13M2-18Q-5-42 10-38Q4-30 6-15M4-18Q26-34 31-18Q14-20 6-11M5-17Q28-15 30 1Q17-10 4-12" fill="#4a9360" stroke="#33744c" stroke-width="1.4" stroke-linejoin="round"/><path d="M0-17q-18-8-26-6M5-17q15-8 24-3M4-15q15 3 23 12" stroke="#b3d3a0" stroke-width="1.3" fill="none"/><circle cx="3" cy="-12" r="4" fill="#927446"/></symbol>
 <symbol id="§jati" viewBox="-38 -40 76 76" overflow="visible"><ellipse cx="7" cy="25" rx="30" ry="8" fill="#725d37" opacity=".15"/><path d="M-6 27L-3 1-19-9-13-11 0-4l4-12h5L6 6l18-13 2 5L7 11l4 16Z" fill="url(#§bark)"/><path d="M-34-9Q-40-25-15-30Q-8-45 12-34Q39-36 34-19Q45-5 18-4Q2 4-8-5Q-28 2-34-9Z" fill="#668451"/><path d="M-32-14Q-33-24-15-25Q-8-37 9-30Q28-34 31-19Q35-8 17-9Q3-1-10-10Q-27-4-32-14Z" fill="currentColor"/><path d="M-22-17q10-9 20-4m11-4q8-3 16 5m-32 8q6-7 15-4" stroke="#e8ecb4" stroke-width="3" stroke-linecap="round" fill="none" opacity=".5"/></symbol>
 <symbol id="§pine" viewBox="-22 -46 44 88" overflow="visible"><ellipse cx="5" cy="34" rx="18" ry="7" fill="#214d38" opacity=".18"/><path d="M-3 35L-3-14h6v49Z" fill="#805a42"/><path d="M0-44L-12-19-5-20-19 2-8 0-23 22Q0 32 23 22L8 0 19 2 5-20 12-19Z" fill="#2e654d"/><path d="M0-43L-10-18-4-19-15 1-5 0-18 21Q-8 24 0 20Z" fill="currentColor"/><path d="M0-34l8 17M0-13l12 16M0 7l16 13" stroke="#1e5945" stroke-width="2" opacity=".45" fill="none"/></symbol>
 <symbol id="§reeds" viewBox="-20 -29 40 38" overflow="visible"><ellipse rx="20" ry="5" fill="#51794e" opacity=".14"/><g stroke="#4e885a" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M0 3Q-6-9-15-17M0 3Q-2-12 0-24M2 3Q8-17 15-19M-4 3Q-10-2-19-4M6 3Q10-6 19-8"/></g><path d="M-1-20v-7M15-17v-7" stroke="#9b7549" stroke-width="3.8" stroke-linecap="round"/></symbol>
 <symbol id="§grasses" viewBox="-16 -17 32 26" overflow="visible"><path d="M-13 4Q-10-5-6-7M-4 5Q-5-7-7-13M1 5Q1-10 5-17M6 5Q10-3 14-6M10 6l5-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
 <symbol id="§stone" viewBox="-21 -16 42 32" overflow="visible"><ellipse cy="12" rx="20" ry="5" fill="#475a46" opacity=".17"/><path d="M-18 8L-14-6-3-14 11-11 20 4 14 13-11 13Z" fill="url(#§rock)"/><path d="M-14-6L-3-14 11-11 4-3-6 2Z" fill="#d3d5be" opacity=".7"/><path d="M4-3L20 4 14 13-1 11Z" fill="#63806d" opacity=".7"/></symbol>
 <symbol id="§lily" viewBox="-15 -13 30 26" overflow="visible"><path d="M-2 0L9-10A13 10 0 1 0 11 8Z" fill="#3d865d"/><path d="M-2 0L-9-7A11 7 0 0 0-12 4Z" fill="#7eb56e"/><path d="M0-1l-5-8m5 8l6 6" stroke="#b8d3a1" stroke-width="1.2"/><circle cx="0" cy="-1" r="2" fill="#e9d492"/></symbol>
 <symbol id="§coral" viewBox="-20 -24 40 40" overflow="visible"><path d="M0 13V-15M0 5l-12-9-4-11M-12-4l-4 5M0-5l10-8 2-8M9-12l8-2M0 7l13-2 5-8" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></symbol>
 </defs>`;
}
const map63Use=(kind,x,y,r,color)=>`<use href="#§${kind}" x="${f1(x-r)}" y="${f1(y-r)}" width="${f1(r*2)}" height="${f1(r*2)}" style="color:${color||'#75a46b'}"/>`;
const map63Shapes={
 'hutan-tropis':'M34 121Q49 58 119 51Q176 22 246 56Q315 68 343 119Q361 160 340 216Q368 264 308 309Q267 346 206 330Q138 355 78 309Q23 273 31 212Q10 170 34 121Z',
 'savana':'M404 78Q422 32 501 24Q597 3 696 29Q779 28 799 78Q841 115 808 160Q829 207 766 227Q705 253 633 232Q565 246 498 228Q438 227 408 193Q374 164 398 119Z',
 'lahan-basah':'M852 107Q877 54 935 58Q1014 25 1092 52Q1165 57 1176 117Q1196 168 1163 221Q1185 275 1138 313Q1085 351 1030 326Q965 347 914 306Q869 298 856 254Q822 217 843 174Z',
 'pegunungan':'M912 431Q931 378 985 354Q1059 341 1103 369Q1169 381 1178 438Q1198 481 1175 528Q1200 583 1148 624Q1112 661 1037 644Q970 654 923 611Q885 579 899 523Q871 478 912 431Z',
 'pesisir':'M385 432Q411 376 470 360Q557 332 633 352Q723 348 780 388Q833 418 822 475Q848 525 804 567Q770 614 705 624Q637 653 554 630Q483 638 446 604Q380 589 370 535Q343 478 385 432Z'
};
const map63ZoneStyles={'hutan-tropis':['forest','#477653'],'savana':['grass','#b3955d'],'lahan-basah':['marsh','#4c9381'],'pegunungan':['ridge','#7c9377'],'pesisir':['sand','#9aa88b']};
let map63GroundCache;
function map63Ground(){
 if(map63GroundCache)return map63GroundCache;
 const r=rng(6305);let o=`<rect width="1200" height="800" fill="#e5edd6"/><rect width="1200" height="800" fill="url(#§meadow)" opacity=".7"/>`;
 // Subtle topographic contours, not geographic survey data.
 for(let i=0;i<8;i++){const y=42+i*104;o+=`<path d="M0 ${y}C190 ${y-35} 325 ${y+26} 500 ${y+7}S820 ${y-24} 1200 ${y+10}" stroke="#c4d5b5" stroke-opacity=".65" stroke-width="1.5" fill="none"/>`}
 // Landscape beds with a low relief rim and a softer inset boundary.
 for(const h of HABITAT63){const d=map63Shapes[h.id],[fill,stroke]=map63ZoneStyles[h.id];o+=`<g><path d="${d}" transform="translate(0 9)" fill="#52745a" opacity=".19"/><path d="${d}" fill="url(#§${fill})" stroke="${stroke}" stroke-width="2.5"/><path d="${d}" fill="none" stroke="#f4f9de" stroke-opacity=".52" stroke-width="1.5" stroke-dasharray="3 9"/></g>`}
 // Wetland: a sinuous river, muddy shoals and still pools.
 o+=`<path d="M852 123Q906 67 969 110T1100 90Q1162 85 1162 140Q1154 174 1112 189Q1065 202 1085 239Q1125 273 1149 267Q1095 318 1050 285Q1027 257 1015 219Q991 181 949 207Q879 242 852 196Q836 161 852 123Z" fill="#9cc7aa" stroke="#5b9d84" stroke-width="3"/>
 <path d="M839 151Q901 104 953 145Q995 184 1051 137Q1117 89 1164 115M1144 267Q1105 248 1094 220Q1067 195 1039 221Q1014 247 1056 295M39 359C156 392 242 367 327 396S407 419 454 414M810 489Q863 451 885 410T1200 342" stroke="#80b9ba" stroke-width="25" stroke-linecap="round" fill="none"/>
 <path d="M839 151Q901 104 953 145Q995 184 1051 137Q1117 89 1164 115M1144 267Q1105 248 1094 220Q1067 195 1039 221Q1014 247 1056 295M39 359C156 392 242 367 327 396S407 419 454 414M810 489Q863 451 885 410T1200 342" stroke="#c9ede1" stroke-opacity=".85" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 18" fill="none" class="map63-water"/>
 <path d="M1098 138Q1148 142 1157 171Q1150 207 1107 211Q1061 205 1061 179Q1069 148 1098 138Z" fill="#69a9a4" opacity=".77"/>
 <path d="M925 219q24-15 51 3t-2 34q-38 12-52-8t3-29Z" fill="#79bcb2" opacity=".85"/> `;
 // Ocean on a sandy coastal bed, from pale shoals to deep teal.
 o+=`<path d="M401 421Q440 379 505 369Q594 350 652 367Q746 369 790 408Q826 440 801 489Q824 531 779 563Q736 601 661 596Q585 620 513 602Q444 607 413 572Q376 554 380 505Q365 463 401 421Z" fill="url(#§sea)" stroke="#e6d8ad" stroke-width="7"/>
 <path d="M449 413Q505 375 579 379Q674 363 751 398Q806 420 793 465Q781 516 733 544Q664 573 605 562Q510 586 468 540Q420 510 424 457Q425 431 449 413Z" fill="url(#§deepsea)" opacity=".89"/>
 <path d="M401 421Q440 379 505 369Q594 350 652 367Q746 369 790 408Q826 440 801 489Q824 531 779 563Q736 601 661 596Q585 620 513 602Q444 607 413 572Q376 554 380 505Q365 463 401 421Z" fill="url(#§seafoam)" opacity=".77"/>
 <path d="M419 430Q450 397 483 394M767 422Q795 458 773 492M715 581Q672 599 622 592M405 511Q400 539 431 560" stroke="#f4fff1" stroke-opacity=".75" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="16 9" class="map63-water"/>
 <path d="M381 526Q440 559 460 606Q418 600 393 573Z" fill="url(#§sandgrain)" opacity=".75"/> `;
 // Mountains are Indonesian tropical highland ridges: rock folds and forest, not snow.
 o+=`<path d="M906 462Q934 425 952 390L987 371 1012 425 1054 357 1100 421 1121 394 1178 463 1157 501 927 500Z" fill="#93a48d" opacity=".72"/>
 <path d="M907 469L953 414 986 365 1026 438 1057 388 1100 434 1147 464 1164 511 933 520Z" fill="url(#§rock)" stroke="#78927a" stroke-width="1.4"/>
 <path d="M953 414L986 365 989 416 1014 432 1003 467 956 491 933 520 907 469Z" fill="#a8b5a0"/><path d="M987 367L989 416 1026 438 1054 473 1003 467 1014 432Z" fill="#647d70"/>
 <path d="M1010 464L1060 402 1097 372 1120 431 1169 472 1152 510 1066 520Z" fill="#b8c3a8" stroke="#738b72" stroke-width="1.5"/>
 <path d="M1097 372L1100 429 1078 462 1066 520 1129 494 1169 472 1120 431Z" fill="#779281"/>
 <path d="M919 550Q953 507 988 526T1062 532Q1103 509 1158 542L1165 580Q1120 580 1097 608Q1032 640 976 609Q933 608 919 550Z" fill="#8bad86"/>
 <path d="M924 553Q955 536 981 549T1055 553Q1117 533 1164 553M944 578Q977 566 1009 583T1093 577Q1128 562 1150 573M970 602Q1010 595 1043 611T1122 603" fill="none" stroke="#d1dfbe" stroke-width="2.2" opacity=".65"/>
 <path d="M949 445l34-65m20 80l-12-40m64 20 40-61m13 61 10 28" stroke="#eef1db" stroke-width="2.3" stroke-linecap="round" opacity=".45" fill="none"/> `;
 // Savanna: golden grasses separated by visible dry soil / scattered seasonal woodland.
 o+=`<path d="M428 93Q484 40 581 50Q653 65 731 49L782 71 798 119Q737 108 668 128Q599 138 538 108Q471 115 428 136Z" fill="#f1dda0" opacity=".62"/>
 <path d="M423 168Q485 126 550 162Q608 194 661 165Q730 134 783 166L778 207Q718 230 634 215Q556 229 488 207Z" fill="#c9ad72" opacity=".5"/>
 <path d="M428 93Q484 40 581 50Q653 65 731 49L782 71 798 119Q737 108 668 128Q599 138 538 108Q471 115 428 136Z" fill="url(#§sandgrain)"/>
 <path d="M460 94q31-22 69-16M594 62q54 13 89 5M439 196q40 8 78 2M690 206q35-12 67-6" fill="none" stroke="#f6edc7" stroke-width="3" stroke-linecap="round"/> `;
 // Rain forest clearings, shaded canopy islands, leaf litter.
 o+=`<path d="M37 139Q70 75 117 78Q176 58 234 88Q304 84 323 138Q352 181 312 230Q278 284 213 286Q174 323 94 290Q41 273 41 211Z" fill="#54915e" opacity=".51"/>
 <path d="M78 148Q117 112 159 135Q190 158 225 125Q252 142 255 183Q244 227 207 247Q163 254 144 223Q98 241 79 213Q50 190 78 148Z" fill="#a1c78b" opacity=".58"/>
 <path d="M46 262Q98 215 130 253T210 279Q250 245 300 270L296 301Q200 333 128 306Q73 302 46 262Z" fill="#b5cc8a" opacity=".46"/>
 <path d="M74 162q20-39 65-44M229 95q32 17 54 45M74 289q31-17 53-8" fill="none" stroke="#d9e7ba" stroke-opacity=".34" stroke-width="4" stroke-linecap="round"/> `;
 // Plant instances distributed deterministically; stay away from actual graph paths,
 // animal staging areas, the central route pins, entrances and facilities.
 const occupied=(x,y,d=0)=>WILDLIFE63.some(a=>Math.hypot(a.x-x,a.y-y)<53+d)||mapAreas.some(a=>{const [cx,cy]=coords(a.id);return Math.abs(x-cx)<85+d&&Math.abs(y-(cy+18))<49+d})||mapFac.some(f=>Math.hypot(f.x-x,f.y-y)<45+d)||Math.hypot(x-392,y-704)<63+d||Math.hypot(x-806,y-704)<63+d;
 const list=[];const add=(k,x,y,s,col)=>list.push([y,map63Use(k,x,y,s,col)]);
 const zoneSamples=[
  ['hutan-tropis',48,33,64,328,314],
  ['savana',34,411,36,788,215],
  ['lahan-basah',34,852,62,1165,312],
  ['pegunungan',35,915,445,1165,621],
  ['pesisir',24,383,409,810,609]
 ];
 for(const [id,n,x0,y0,x1,y1] of zoneSamples){const area=mapAreas.find(a=>a.id===id);for(let k=0;k<n*4;k++){if(n<=list.filter(x=>x[2]===id).length)break;const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0);if(Math.pow((x-area.x)/area.rx,2)+Math.pow((y-area.y)/area.ry,2)>.91||occupied(x,y,5)||pathNear(x,y,19))continue;
   let kind,sz,color;
   if(id==='hutan-tropis'){kind=r()<.3?'palm':'canopy';sz=18+r()*16;color=['#66a46a','#79b576','#4a905b','#99be78'][Math.floor(r()*4)];}
   if(id==='savana'){kind=r()<.19?'jati':r()<.18?'stone':'grasses';sz=kind==='jati'?23+r()*11:8+r()*7;color=kind==='jati'?'#9bb16a':'#a58748';}
   if(id==='lahan-basah'){kind=r()<.35?'canopy':r()<.49?'lily':'reeds';sz=kind==='canopy'?18+r()*10:10+r()*8;color='#70ad83';}
   if(id==='pegunungan'){kind=r()<.72?'pine':'stone';sz=kind==='pine'?17+r()*11:10+r()*7;color=['#83aa80','#6c9a72','#95b693'][Math.floor(r()*3)];}
   if(id==='pesisir'){kind=r()<.61?'coral':'stone';sz=7+r()*7;color=['#d7a18b','#94c499','#d5c38a'][Math.floor(r()*3)];}
   if(list.some(a=>Math.abs(a[0]-y)<sz*.5&&Math.abs((a[3]||-500)-x)<sz))continue;add(kind,x,y,sz,color);list[list.length-1].push(id,x);
 }}
 // Additional tall border trees make habitat boundaries legible without filling every walkway.
 for(let i=0;i<120;i++){const x=30+r()*1140,y=40+r()*700;if(occupied(x,y,9)||pathNear(x,y,27)||mapAreas.some(a=>Math.pow((x-a.x)/(a.rx+12),2)+Math.pow((y-a.y)/(a.ry+10),2)<1.04)||(x<205&&y<95)||(x>1035&&y<98))continue;if(list.some(a=>Math.abs(a[0]-y)<15&&Math.abs((a[3]||-500)-x)<18))continue;add(r()<.29?'palm':'canopy',x,y,13+r()*9,['#8ab27a','#9ac187','#6aa170'][Math.floor(r()*3)]);list[list.length-1].push('border',x);}
 // Intentional curated woodland silhouettes, outside the foreground species.
 [[54,117,27],[86,81,27],[184,78,24],[232,72,32],[289,106,29],[310,170,24],[272,288,26],[176,313,29],[62,303,23]].forEach(([x,y,s],i)=>add(i%3?'canopy':'palm',x,y,s,['#80ae73','#629c65','#94bc79'][i%3]));
 [[438,120,30],[661,49,23],[584,204,25]].forEach(([x,y,s])=>add('jati',x,y,s,'#9ab16b'));
 [[878,106,24],[1149,91,27],[1160,224,23],[1119,300,24]].forEach(([x,y,s])=>add('canopy',x,y,s,'#73ad8b'));
 [[929,514,23],[973,581,24],[1147,484,28],[1160,534,22],[1111,622,22],[983,623,22]].forEach(([x,y,s])=>add('pine',x,y,s,'#86ac83'));
 // Small trail architecture and boardwalk railings add recognizable park detail.
 o+=list.sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join('');
 o+=`<g fill="none" stroke-linecap="round"><path d="M39 357q35 10 64 12M819 485q28-18 56-41" stroke="#cdece3" stroke-width="2.5" stroke-dasharray="9 14" class="map63-water"/></g>`;
 map63GroundCache=o;return o;
}
/* Full-body vector figures. Each body has independent articulated parts; animation
   consists of a few transform/opacity changes, not a frame sequence. */
function map63Animal(kind,on){
 const sh=(x,y,rx,ry,o)=>map63Shadow(x,y,rx,ry,o);
 const rot=(v,d,ex='')=>map63Rotate(on,v,d,ex), mov=(v,d,ex='')=>map63Move(on,v,d,ex), a=(attr,v,d,ex='')=>map63Anim(on,attr,v,d,ex);
 const eye=(x,y,r=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#263c32"/><circle cx="${x-.5}" cy="${y-.7}" r=".7" fill="#fffde4"/>`;
 let b='';
 switch(kind){
 case 'tiger':
 b=`${sh(0,31,63,10)}
 <g transform="translate(-40 2)"><g>${rot('0 0 0;-12 0 0;8 0 0;0 0 0',5.8)}<path d="M5 0Q-21-19-35-4T-57-12Q-57-19-51-20" fill="none" stroke="#995c31" stroke-width="9" stroke-linecap="round"/><path d="M5-2Q-21-21-35-6T-57-14" fill="none" stroke="#e6a95b" stroke-width="5.5" stroke-linecap="round"/><path d="M-13-9l-2 8m-13-10-2 8m-13 2 0 7m-10-13-1 8" fill="none" stroke="#403227" stroke-width="4"/></g></g>
 <path d="M-30 7Q-30 20-37 29l-2 5h17l8-21M27 9l-4 17 4 6h18l-2-6-5-2-1-14" fill="#a56436" stroke="#865129" stroke-width="1.3"/>
 <path d="M-41-13Q-30-27-9-23Q11-25 30-18Q47-16 48 1Q45 20 20 24Q-2 22-26 17Q-44 13-46-2Z" fill="url(#§tiger)" stroke="#714a2c" stroke-width="1.4"/>
 <path d="M-40 8Q-18 22 2 20Q18 21 34 11Q43 16 28 23Q4 31-23 19Z" fill="#f6e4bd" opacity=".92"/>
 <path d="M-38-14Q-16-22 7-19Q23-16 34-12" fill="none" stroke="#ffd99b" stroke-width="3.2" stroke-linecap="round" opacity=".55"/>
 <path d="M-30-21q6 12-2 26l-6-5 2-13zm15-2q11 11 4 27l-6 3 1-13 1-5zm17 0q7 11 0 28l-6-2 3-10zm16 3q4 10-1 22l-6 5 4-15zm12 3q6 9 3 20l-7 7 4-15zM-39 5l10 6-2 6-10-4z" fill="#493429"/>
 <path d="M-35 6Q-35 18-29 28l-2 8h22q4-6-4-8l-4-2-2-16" fill="#d88a40" stroke="#92582d" stroke-width="1.3"/>
 <path d="M23 9Q24 16 22 30q-1 4 4 6h21q2-6-5-8l-7-1 1-14" fill="#db9045" stroke="#945831" stroke-width="1.3"/>
 <path d="M-31 20l13 2m-12 5 11 1M25 20l10 3m-11 4 10 2" stroke="#4b3529" stroke-width="3" stroke-linecap="round"/>
 <path d="M-30 34l4-5 10 1 4 5zm54-3 13-2 8 5-1 2H26Z" fill="#f4d6a4"/>
 <g transform="translate(39 -6)"><g>${rot('0 0 0;0 0 0;-9 0 0;-9 0 0;0 0 0;0 0 0',7,'keyTimes="0;.26;.34;.48;.56;1"')}
 <path d="M-12-11Q-13-24-2-25Q7-24 6-15M9-15Q17-26 24-18L23-10" fill="#c98141" stroke="#51362a" stroke-width="2"/>
 <path d="M-9-19l7-2 5 7-6 2z" fill="#e9c6a0"/>
 <path d="M-10-13Q-1-22 14-15Q28-11 28 2L21 10 1 12-12 5Z" fill="url(#§tiger)" stroke="#81502f" stroke-width="1.3"/>
 <path d="M-7-4l10 4-3 6-11-3m17-18 2 9 4-9m3 2 2 8 5-5M19 4l7-2-1 4-7 3" fill="#473329"/>
 <path d="M10 1Q25-5 30 3L32 8 25 12 11 10 5 5Z" fill="#f9e8c6"/>
 <path d="M28 3l6 2-2 4-5-1Z" fill="#4b3530"/>
 <path d="M18 10Q27 7 32 9L22 16 11 12Z" fill="#65342a"/>
 <g>${rot('0 19 10;0 19 10;28 19 10;28 19 10;0 19 10;0 19 10',7,'keyTimes="0;.29;.35;.47;.55;1"')}<path d="M8 9Q20 11 31 9Q31 18 20 19L9 14Z" fill="#ce9359" stroke="#704834" stroke-width="1"/><path d="M11 10l16 0-4 3-12 0Z" fill="#fff4d7"/><path d="M15 13l4 3 5-4" fill="#863d36"/></g>
 ${eye(16,-4,2.4)}<path d="M17-1l8 2m-7 1 12 1m-12 2 10 3" stroke="#fff7df" stroke-width="1" stroke-linecap="round"/>
 <g opacity="0">${a('opacity','0;0;.8;.65;0;0',7,'keyTimes="0;.30;.36;.47;.55;1"')}<path d="M36 3q6 5 1 13M43-1q10 9 1 20" fill="none" stroke="#fff0bc" stroke-width="2.4" stroke-linecap="round"/></g>
 </g></g>`;
 break;
 case 'komodo':
 b=`${sh(0,17,74,8)}
 <g transform="translate(-18 2)">${rot('0 0 0;7 0 0;-7 0 0;0 0 0',4.5)}<path d="M10-7Q-23-9-47 1Q-65 10-82-1Q-64 25-34 12L11 6Z" fill="#888360" stroke="#645e46" stroke-width="1.1"/><path d="M-64 8q19 2 41-7" stroke="#bab18a" stroke-width="3" fill="none" stroke-linecap="round"/></g>
 <path d="M-25 6l-17 12 2 7 9-5 12-7M22 4l16 9-1 9-9-3-9-8" fill="none" stroke="#6b6950" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M-30-4Q-24-18-2-17Q24-16 37-8L52-6 66 0 61 8 33 9Q15 18-9 15Q-26 13-30-4Z" fill="url(#§scale)" stroke="#625f46" stroke-width="1.3"/>
 <path d="M-24 3Q-12 18 18 12L34 7" stroke="#e0cfa0" stroke-width="4" fill="none" opacity=".7"/>
 <path d="M-18-11q10 4 17-2m3 6q9 4 15-2m-15 14q8 4 15-2m-34 1q5 3 10-1m30-9 8 2m18 1 7 1" stroke="#5b654a" stroke-width="2.1" stroke-linecap="round" fill="none" opacity=".72"/>
 <g transform="translate(-14 8)">${rot('0 0 0;8 0 0;-7 0 0;0 0 0',3.2)}<path d="M0 0L-11 13 1 20 9 16" stroke="#9a9168" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M1 20l10 0m-9-1 6 5m-8-5 6-6" stroke="#625e46" stroke-width="1.7" stroke-linecap="round"/></g>
 <g transform="translate(25 7)">${rot('0 0 0;-9 0 0;7 0 0;0 0 0',3.2)}<path d="M0 0L13 10 3 18-4 16" stroke="#a0986b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M3 18l10 1m-10-1 7 5m-8-5 9-6" stroke="#625e46" stroke-width="1.7" stroke-linecap="round"/></g>
 ${eye(54,-2,2)}<path d="M48 5l17-2" stroke="#514f3d" stroke-width="1.2"/><g opacity="0">${a('opacity','0;0;1;1;0;0',4.8,'keyTimes="0;.45;.49;.57;.61;1"')}<path d="M65 4l14-1m0 0 5-5m-5 5 6 3" stroke="#b97b89" stroke-width="1.7" stroke-linecap="round" fill="none"/></g>`;
 break;
 case 'myna':
 b=`${sh(0,31,28,7)}<path d="M-32 26Q-8 14 27 26" fill="none" stroke="#7f623d" stroke-width="6" stroke-linecap="round"/><path d="M-10 20v7m20-7v7m-23 1 5-2m15 1 5-2" stroke="#7d7b69" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <path d="M-13 13L-25 31-9 27l14-15" fill="#3b4241"/><path d="M-22 23l10-3" stroke="#fff8df" stroke-width="3"/>
 <ellipse cx="-1" cy="4" rx="20" ry="20" fill="#e6e9d9" stroke="#708578" stroke-width="1.3"/><path d="M-17-2Q-11-14 11-4Q22 8 7 18Q-6 22-17 10Z" fill="#fffdf0"/>
 <g transform="translate(-4 2)">${rot('0 0 0;0 0 0;-22 0 0;0 0 0;0 0 0',6,'keyTimes="0;.5;.58;.69;1"')}<path d="M-8-7Q5-13 11-2Q9 12-14 15L-20 8Z" fill="#d7decf"/><path d="M-15 9l8 6 7-7-9-2z" fill="#3d4f4c"/></g>
 <g transform="translate(11 -14)">${rot('0 0 0;8 0 0;0 0 0;-7 0 0;0 0 0',5.5)}<path d="M-12-5l-8-10 9 3-1-11 6 8 5-6 3 12Z" fill="#fdfbed"/><circle r="14" fill="#fffdf3" stroke="#9aa99a" stroke-width=".9"/><ellipse cx="8" cy="-2" rx="6.1" ry="5" fill="#5ca5ca"/>${eye(9,-2,2.2)}<path d="M12 1l10 4-10 2Z" fill="#cdb479"/></g>`;
 break;
 case 'croc':
 b=`${sh(0,7,67,18,.14)}
 <g>${mov('0 0;3 -2;0 0;-3 1;0 0',7)}<g transform="translate(-34 0)">${rot('0 0 0;8 0 0;-6 0 0;0 0 0',5)}<path d="M5-7Q-19-12-39-4L-61 5Q-35 18-9 9L8 7Z" fill="#6f8d65" stroke="#435e49" stroke-width="1.3"/><path d="M-47 4l9-5 8 5 9-5 7 3" fill="none" stroke="#b2c48c" stroke-width="2.4"/></g>
 <path d="M-18-7l-13-12-10 0m15 28-15 10-5-4M12-9l13-12 10 3M16 10l13 12 9-3" stroke="#5c7653" stroke-width="6.5" fill="none" stroke-linecap="round"/>
 <path d="M-36-1Q-27-16 3-15Q27-15 39-9L65-6 72 0 68 6 40 9Q12 17-17 13Q-31 11-36-1Z" fill="url(#§croc)" stroke="#41634d" stroke-width="1.3"/>
 <path d="M-27-6Q2-16 31-8L42-3" stroke="#bbcd91" stroke-width="3.4" stroke-linecap="round" fill="none"/>
 <path d="M-23-3l4-4 5 5 6-5 5 5 5-5 6 5 6-5 5 5 7-4m-49 8 6-3 6 4 7-4 6 4 7-4 6 4 6-4" fill="none" stroke="#486e50" stroke-width="2" stroke-linejoin="round"/>
 <path d="M41-8q5-7 10-1m-7 15h24" fill="none" stroke="#415d43" stroke-width="2"/>${eye(46,-6,2.5)}<path d="M51 6l3 4 3-4 4 4 3-4" fill="#ede5c9"/>
 <path d="M-38-12q20-9 35-9M23 16q21 0 43-3" fill="none" stroke="#e4fff0" stroke-width="2" opacity=".76" stroke-linecap="round">${a('opacity','.35;.8;.35',4)}</path></g>`;
 break;
 case 'monkey':
 b=`${sh(0,29,30,6)}<path d="M-36 25Q-6 16 31 25" stroke="#805c42" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-24 21q22-3 43 1" stroke="#b38d5d" stroke-width="2" fill="none" stroke-linecap="round"/>
 <g transform="translate(-13 14)">${rot('0 0 0;10 0 0;-6 0 0;0 0 0',5)}<path d="M2-2Q-25 7-20 25Q-15 42 0 25" stroke="#996a48" stroke-width="6.5" fill="none" stroke-linecap="round"/></g>
 <path d="M-10 9l-16 15 9 5 14-6M12 7l13 16-10 6-15-6" fill="#a46c48" stroke="#6e4e3e" stroke-width="1.2"/>
 <ellipse cy="6" rx="17" ry="21" fill="url(#§monkey)" stroke="#8f5d45" stroke-width="1.2"/><ellipse cx="6" cy="8" rx="12" ry="15" fill="#ecd0a1"/>
 <path d="M-12-2q-13 4-15 16l5 3 13-10m22-11 11 13-4 7-10-14" stroke="#d19462" stroke-width="7" fill="none" stroke-linecap="round"/>
 <g transform="translate(5 -16)">${rot('0 0 0;5 0 0;-5 0 0;0 0 0',6)}<path d="M-15 3Q-19-14-8-20Q7-26 18-10Q22 4 13 13L-9 12Z" fill="#b77449" stroke="#83543e" stroke-width="1"/><path d="M-8-7Q-1-18 13-10Q20 1 11 12Q1 17-8 5Z" fill="#e8b886"/><ellipse cx="14" cy="5" rx="7" ry="11" fill="#c88a66" stroke="#995d46" stroke-width="1.2"/>${eye(5,-4,2)}<path d="M8 13q5 3 9 0" stroke="#634c42" fill="none" stroke-width="1.1"/></g>`;
 break;
 case 'eagle':
 b=`${sh(4,29,41,9,.12)}<g>${mov('0 0;6 -4;0 0;-4 2;0 0',8)}
 <path d="M-8 9L-16 31-3 27 0 33 6 28 16 30 7 8Z" fill="#795f47" stroke="#554937" stroke-width="1.5"/><path d="M-11 22l22 0m-24 5 25-1" stroke="#bba78a" stroke-width="3"/>
 <g transform="translate(-7 -4)">${rot('0 0 0;-14 0 0;9 0 0;0 0 0;0 0 0',4.8,'keyTimes="0;.18;.36;.54;1"')}<path d="M0 10Q-17 0-33-10Q-49-22-69-22L-63-17-72-15-61-10-70-7-58-3-65 1-48 3-56 9-37 10-43 14-23 15Z" fill="#70533c" stroke="#514839" stroke-width="1.2"/><path d="M-4 7Q-22-11-48-16L-64-19-46-6-25 8Z" fill="#aa8a65"/><path d="M-43-9l-7 13m16-9-8 14m18-7-6 13" stroke="#cbb18d" stroke-width="2" opacity=".65"/></g>
 <g transform="translate(7 -4)"><g>${rot('0 0 0;14 0 0;-9 0 0;0 0 0;0 0 0',4.8,'keyTimes="0;.18;.36;.54;1"')}<g transform="scale(-1 1)"><path d="M0 10Q-17 0-33-10Q-49-22-69-22L-63-17-72-15-61-10-70-7-58-3-65 1-48 3-56 9-37 10-43 14-23 15Z" fill="#70533c" stroke="#514839" stroke-width="1.2"/><path d="M-4 7Q-22-11-48-16L-64-19-46-6-25 8Z" fill="#aa8a65"/><path d="M-43-9l-7 13m16-9-8 14m18-7-6 13" stroke="#cbb18d" stroke-width="2" opacity=".65"/></g></g></g>
 <ellipse cy="3" rx="11" ry="17" fill="#96734d"/><path d="M-8 3Q0-1 8 3L7 12-7 12Z" fill="#d0b68c"/><path d="M-8 5h16M-7 10h14" stroke="#6e583f" stroke-width="2"/>
 <path d="M-9-8Q-11-17-2-20L-2-28 4-22 6-17Q13-10 6-3L-5-3Z" fill="#a68a65" stroke="#675340" stroke-width="1.1"/><path d="M-5-16l5-1 8 5-5 4" fill="#e6cba0"/><path d="M6-13l7 2-6 4" fill="#c9a765"/>${eye(4,-15,2)}</g>`;
 break;
 case 'turtle':
 b=`${sh(6,12,43,16,.13)}
 <g>${mov('0 0;11 -5;2 -1;-7 4;0 0',7)}
 <g transform="translate(-13 -11)">${rot('0 0 0;-23 0 0;16 0 0;0 0 0',2.8)}<path d="M7 3Q-9-22-32-28Q-43-28-39-20Q-29 1-9 14Z" fill="#86a795" stroke="#466f62" stroke-width="1.4"/><path d="M-12-4l-7-9-5 2-4-6m14 7-4 7" stroke="#d8d7a4" stroke-width="1.8" fill="none"/></g>
 <g transform="translate(13 -11)">${rot('0 0 0;23 0 0;-16 0 0;0 0 0',2.8)}<path d="M-7 3Q9-22 32-28Q43-28 39-20Q29 1 9 14Z" fill="#86a795" stroke="#466f62" stroke-width="1.4"/><path d="M12-4l7-9 5 2 4-6m-14 7 4 7" stroke="#d8d7a4" stroke-width="1.8" fill="none"/></g>
 <g transform="translate(-14 21)">${rot('0 0 0;12 0 0;-10 0 0;0 0 0',3.2)}<path d="M2-6Q-15-3-18 15Q-12 20-4 14L9 1Z" fill="#799885" stroke="#466f62" stroke-width="1.2"/></g>
 <g transform="translate(14 21)">${rot('0 0 0;-12 0 0;10 0 0;0 0 0',3.2)}<path d="M-2-6Q15-3 18 15Q12 20 4 14L-9 1Z" fill="#799885" stroke="#466f62" stroke-width="1.2"/></g>
 <path d="M-5 23L0 36 5 23" fill="#638878"/>
 <path d="M-10-19Q-12-38-1-43Q11-43 12-31L8-18Z" fill="#89ab93" stroke="#507b6d" stroke-width="1.4"/>
 <path d="M-6-34l6-5 7 5-3 7-9-1zm-1 9 7-2 6 3" fill="none" stroke="#d6d5a6" stroke-width="1.8"/>${eye(-6,-34,1.8)}${eye(7,-34,1.8)}
 <ellipse rx="24" ry="28" fill="#c1b482" stroke="#496c62" stroke-width="2.2"/>
 <ellipse rx="20.5" ry="24.5" fill="url(#§turtle)"/>
 <g stroke="#d7c797" stroke-width="1.8" fill="none" stroke-linejoin="round"><path d="M0-24L-12-15-10-4 0 3 10-4 12-15ZM0 3l-10-7-8 6 3 15L0 24 15 17 18 2 10-4M0 3v21M-12-15l-6-4M12-15l6-4M-15 17l-5 2M15 17l5 2"/></g>
 <path d="M-16-11Q-13-21-3-22" fill="none" stroke="#f4e8b8" stroke-width="3" opacity=".6" stroke-linecap="round"/>
 <path d="M-49-4q6-10 14-14M32 17q8-4 13-11" fill="none" stroke="#d7fff2" stroke-linecap="round" stroke-width="2" opacity=".55">${a('opacity','.25;.7;.25',3)}</path>
 </g>`;
 break;
 case 'whale':
 b=`${sh(0,7,62,14,.13)}<g>${mov('0 0;5 1;0 0;-5 -1;0 0',9)}
 <g transform="translate(-37 0)">${rot('0 0 0;9 0 0;-9 0 0;0 0 0',3.7)}<path d="M7-5Q-19-10-34-18L-29-4-41 12Q-21 13-11 5L8 5Z" fill="#4b8294" stroke="#376576" stroke-width="1.3"/></g>
 <path d="M-11-5L-1-28 12-20 16-6M-5 7l12 27 12-10 0-15" fill="#5e93a5" stroke="#376576" stroke-width="1.3"/>
 <path d="M-42-4Q-21-16 13-15Q45-18 60-6L64 0 60 7Q38 16 14 15Q-20 15-42 5Z" fill="url(#§shark)" stroke="#38667b" stroke-width="1.5"/>
 <path d="M-32-7Q-9-12 14-10Q43-13 54-5" fill="none" stroke="#b9d2ca" stroke-width="2.8" opacity=".65" stroke-linecap="round"/>
 ${Array.from({length:5},(_,i)=>Array.from({length:7},(_,j)=>{const x=-26+j*12+(i%2)*3,y=-10+i*5;return `<circle cx="${x}" cy="${y}" r="${1.2+(j%3)*.3}" fill="#e1e9d3" opacity=".9"/>`}).join('')).join('')}
 <path d="M57-5q7 5 0 10" stroke="#d9ded0" stroke-width="1.4" fill="none"/>${eye(53,-7,1.9)}${eye(53,7,1.9)}</g>`;
 break;
 case 'rafflesia':
 b=`${sh(0,13,39,13)}<g>${rot('0 0 0;3 0 0;-3 0 0;0 0 0',6)}
 <path d="M-16 18Q-47 12-48-15Q-26-22-11 4M12 9Q26-30 48-25Q56-2 24 20" stroke="#407751" stroke-width="1.4" fill="#77a76b"/><path d="M-44-13l25 25M42-23L20 14" fill="none" stroke="#b2cb8b" stroke-width="2"/></g>
 ${[0,72,144,216,288].map((r,i)=>`<g transform="rotate(${r})"><path d="M-11-6Q-35-21-23-38Q-5-49 15-34Q31-12 9-7Z" fill="${i%2?'#bd6845':'#cf7751'}" stroke="#9a4f38" stroke-width="1.5"/>
 <path d="M-17-29Q-4-39 9-31" stroke="#efb68c" stroke-width="3" opacity=".65" stroke-linecap="round" fill="none"/>
 ${[[-13,-23],[0,-28],[12,-21],[-7,-15],[10,-12]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="3.6" ry="2.1" fill="#f3d3ad" transform="rotate(20 ${x} ${y})"/>`).join('')}</g>`).join('')}
 <ellipse rx="16" ry="13" fill="#e9ba82" stroke="#9a4d3b" stroke-width="1.6"/><ellipse rx="11" ry="8" fill="#723c36"/><ellipse cy="1" rx="5" ry="4" fill="#efa86f"/>`;
 break;
 case 'edelweiss':
 b=`${sh(0,16,30,8)}<g>${rot('0 0 15;4 0 15;-4 0 15;0 0 15',5.6)}
 <path d="M0 14Q-1-9-5-26M-5 15Q-14 1-20-9M6 14Q13-1 20-18M2 12Q7-6 8-16" stroke="#7b9876" stroke-width="3.2" stroke-linecap="round" fill="none"/>
 ${[[-12,5,-35],[4,5,30],[-8,-4,-30],[11,-4,32],[-17,-1,-35],[14,-10,28]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="3.5" ry="9" transform="rotate(${r} ${x} ${y})" fill="#b5c2a2" stroke="#819b78" stroke-width=".8"/>`).join('')}
 ${[[-5,-28],[-21,-10],[21,-18],[8,-18]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,60,120,180,240,300].map(r=>`<ellipse cy="-5" rx="2.8" ry="6" transform="rotate(${r})" fill="#fffae3" stroke="#d6d1ae" stroke-width=".5"/>`).join('')}<circle r="3.1" fill="#d8b75f"/></g>`).join('')}</g>`;
 break;
 case 'jati':
 b=`${sh(0,25,33,8)}<path d="M-5 26L-3 1-19-9-13-11 0-4l4-12h5L6 6l18-13 2 5L7 11l4 16Z" fill="url(#§bark)"/><g>${rot('0 0 0;3 0 0;-3 0 0;0 0 0',6.6)}<path d="M-34-9Q-40-25-15-30Q-8-45 12-34Q39-36 34-19Q45-5 18-4Q2 4-8-5Q-28 2-34-9Z" fill="#668451"/><path d="M-32-14Q-33-24-15-25Q-8-37 9-30Q28-34 31-19Q35-8 17-9Q3-1-10-10Q-27-4-32-14Z" fill="#a0b879"/><path d="M-22-17q10-9 20-4m11-4q8-3 16 5m-32 8q6-7 15-4" stroke="#e8ecb4" stroke-width="3" stroke-linecap="round" fill="none" opacity=".65"/></g>`;
 break;
 case 'mangrove':
 b=`${sh(0,28,36,10)}<g stroke="#816849" stroke-width="3.7" stroke-linecap="round" fill="none"><path d="M-3 3l-20 27M0 2L-11 31M3 3l9 26M4 3l24 26M-3 8l-12 10m19-9 13 10"/></g><path d="M-5 18L-4-13H6l3 31Z" fill="url(#§bark)"/>
 <g>${rot('0 0 -3;3 0 -3;-3 0 -3;0 0 -3',6.2)}
 <path d="M-35-12Q-39-28-19-33Q-5-44 8-33Q24-38 37-22Q44-9 23-2Q3 8-9 1Q-32 8-35-12Z" fill="#316e54"/><path d="M-31-15Q-35-27-18-29Q-8-37 7-28Q25-32 31-20Q35-7 20-7Q4 2-9-4Q-28 1-31-15Z" fill="#86ac72"/><path d="M-24-22q14-9 23 1M7-23q12-5 17 4M-8-10q12-4 19 1" stroke="#d5ddb0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/></g>`;
 break;
 }
 return b;
}
function map63Wildlife({animated=false,interactive=false}={}){
 return WILDLIFE63.map(w=>{
  const s=map63Catalog(w);if(!s)return '';
  // A wide transparent hit target and a visible name label. Art itself remains decorative.
  const wide={tiger:102,komodo:91,croc:68,eagle:92,whale:74,turtle:62,rafflesia:53}[w.kind]||44, h=w.kind==='turtle'?54:w.kind==='eagle'?48:43;
  const labelY=w.kind==='turtle'?49:45, labelW=Math.max(72,w.label.length*8.3+16);
  return `<g class="map63-wildlife" transform="translate(${w.x} ${w.y}) scale(${w.s})" ${interactive?`data-map-species="${esc(w.id)}" tabindex="0" role="button" aria-label="Lihat ${esc(s.n)}" aria-pressed="false"`:'aria-hidden="true"'}>
   <title>${esc(s.n)} · ${esc(w.motion)}</title>
   <rect class="map63-hit" x="${-wide-4}" y="${-h-5}" width="${wide*2+8}" height="${h+labelY+23}" rx="13" fill="transparent" stroke="transparent" stroke-width="2"/>
   <g pointer-events="none">${map63Animal(w.kind,animated)}</g>
   <rect class="map63-spec-label" x="${-labelW/2}" y="${labelY-3}" width="${labelW}" height="19" rx="9.5" fill="#fbfff4" fill-opacity=".93" stroke="#688573" stroke-opacity=".4" stroke-width=".9"/>
   <text class="map63-spec-text" y="${labelY+10}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.3" font-weight="650" fill="#294c39" pointer-events="none">${esc(w.label)}</text></g>`;
 }).join('');
}

function map63NatureDecor(on){return [[897,231,16],[1141,248,19],[955,292,15]].map(([x,y,r],i)=>`<g transform="translate(${x} ${y})" pointer-events="none"><g>${map63Rotate(on,'0 0 12;5 0 12;-5 0 12;0 0 12',5.4+i)}${map63Use('reeds',0,0,r,'#6a9c78')}</g></g>`).join('')}
