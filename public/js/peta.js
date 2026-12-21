/* V6.3 Living Habitats — the route geometry remains authoritative. */
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const f1=v=>v.toFixed(1);
const blob=(cx,cy,rx,ry,seed,n=12,w=.16)=>{const r=rng(seed);return Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,k=1+(r()-.5)*2*w;return[cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k]})};
const smooth=(p,closed)=>{const n=p.length,g=i=>p[(i+n)%n];let d=`M${f1(p[0][0])} ${f1(p[0][1])}`;for(let i=0;i<(closed?n:n-1);i++){const a=closed?g(i-1):p[Math.max(i-1,0)],b=p[i],c=closed?g(i+1):p[i+1],e=closed?g(i+2):p[Math.min(i+2,n-1)];d+=`C${f1(b[0]+(c[0]-a[0])/6)} ${f1(b[1]+(c[1]-a[1])/6)} ${f1(c[0]-(e[0]-b[0])/6)} ${f1(c[1]-(e[1]-b[1])/6)} ${f1(c[0])} ${f1(c[1])}`}return d+(closed?'Z':'')};
const inPoly=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!=(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const tx=(x,y,s,t,fill='#14452F',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Poppins,Inter,sans-serif" font-weight="600" font-size="${s}" fill="${fill}" stroke="#fff" stroke-width="${s>18?5:4}" paint-order="stroke" stroke-linejoin="round">${esc(t)}</text>`;

const RZ={selected:new Set(Z.filter(z=>z.active).map(z=>z.id)),result:null};
const rp=()=>ZooRoute.plan([...RZ.selected]);
const rpName=id=>zn(id)?.n||id;
const coords=id=>ZooRoute.nodes[id];
const mapAreas=[
 {id:'hutan-tropis',x:192,y:194,rx:169,ry:145,fill:'#A5C99A',shade:'#80AF7E',icon:'cakar',seed:12},
 {id:'savana',x:600,y:143,rx:220,ry:123,fill:'#EEDAA0',shade:'#D2B875',icon:'mamalia',seed:42},
 {id:'lahan-basah',x:997,y:187,rx:169,ry:143,fill:'#AEDBD0',shade:'#79B4A5',icon:'reptil',seed:25},
 {id:'pegunungan',x:1034,y:504,rx:146,ry:152,fill:'#DCCEB6',shade:'#B9A58B',icon:'flora',seed:13},
 {id:'pesisir',x:591,y:482,rx:222,ry:150,fill:'#B7DCE8',shade:'#86BAC9',icon:'turtle',seed:22}
];
const bends={
 'entry:a':[[315,665]],'a:b':[[280,474],[306,382]],'b:c':[[405,296]],'c:d':[[590,290]],'d:e':[[817,280]],'e:f':[[902,415],[873,493]],'f:exit':[[867,636]],'a:f':[[452,660],[721,657]],'entry:exit':[[570,737]],'entry:c':[[357,630],[420,440],[443,346]],'c:f':[[487,348],[766,455],[822,521]],'d:f':[[784,342],[817,442]],
 'a:hutan-tropis':[[192,474],[120,360],[123,263]],'hutan-tropis:b':[[266,240],[310,272]],'c:savana':[[478,182],[538,136]],'savana:d':[[678,151],[721,192]],'d:lahan-basah':[[800,213],[881,172]],'lahan-basah:e':[[960,237],[904,271]],'e:pegunungan':[[982,373],[1046,413]],'pegunungan:f':[[991,566],[920,589]],'a:pesisir':[[407,535],[491,492]],'f:pesisir':[[771,552],[703,520]],'pesisir:exit':[[650,555],[702,647]]
};
const edgePts=e=>[coords(e.a),...(bends[e.a+':'+e.b]||[]),coords(e.b)];
const edgeD=e=>smooth(edgePts(e),false);
const pathNear=(x,y,d)=>ZooRoute.edges.some(e=>{const p=edgePts(e);return p.slice(1).some(([bx,by],i)=>{const [ax,ay]=p[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-ax-t*dx,y-ay-t*dy)<d})});
const mapFac=[{x:156,y:663,n:'Toilet',g:'WC',c:'#527f91'},{x:238,y:704,n:'P3K',g:'+',c:'#bb6255'},{x:972,y:690,n:'Kantin',g:'☕',c:'#9c713a'},{x:1090,y:692,n:'Musala',g:'☾',c:'#617c60'}];
let mapN=0;
function map63Pin(a,r,interactive){
 const z=zn(a.id);if(!z)return '';
 const [x,y]=coords(a.id),i=r?.order.indexOf(a.id)??-1,on=i>=0,active=z.active;
 const width=Math.max(142,z.n.length*8.6+24);
 return `<g class="map63-pin ${on?'is-selected':''} ${!active?'is-closed':''}" ${interactive&&active?`data-zroute="${a.id}" tabindex="0" role="button" aria-label="${esc(z.n)}, ${cnt(a.id)} spesies" aria-pressed="${RZ.selected.has(a.id)}"`:'aria-hidden="true"'}>
 <title>${esc(z.n)} · ${cnt(a.id)} spesies · ${active?'Klik untuk memilih rute':'Ditutup'}</title>
 <circle cx="${x}" cy="${y}" r="30" fill="#fff" opacity=".23" class="map63-pin-halo"/>
 <circle cx="${x}" cy="${y}" r="21" fill="${on?'#164d36':'#fafcf0'}" stroke="${on?'#faffed':z.c}" stroke-width="3.4"/>
 ${on?`<text x="${x}" y="${y+6}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${i+1}</text>`:`<path d="M${x-6} ${y+4}q-6-14 14-15q-1 17-14 15l-4 6" fill="none" stroke="${z.c}" stroke-width="2.3" stroke-linecap="round"/>`}
 <rect x="${x-width/2}" y="${y+29}" width="${width}" height="38" rx="10" fill="#fbfff6" fill-opacity=".97" stroke="${z.c}" stroke-opacity=".45" stroke-width="1.3"/>
 <text x="${x}" y="${y+44}" fill="#254737" text-anchor="middle" font-size="13.6" font-weight="700">${esc(z.n)}</text>
 <text x="${x}" y="${y+58}" fill="#5d7264" text-anchor="middle" font-size="10.5" font-weight="600">${cnt(a.id)} spesies${active?'':' · Ditutup'}</text>
 </g>`;
}
function map64RouteD(r){return (r?.segments||[]).map(edgeD).join(' ')}
function map64Pins(r,interactive){return mapAreas.map(a=>map63Pin(a,r,interactive)).join('')}
function updateMap64Route(r){const svg=document.querySelector('#msvg');if(!svg)return false;const active=RZ.selected.size?r:null,d=map64RouteD(active);svg.querySelectorAll('[data-map64-route]').forEach(p=>p.setAttribute('d',d));const pins=svg.querySelector('#map64-pins');if(pins){const focused=document.activeElement?.dataset?.zroute;pins.innerHTML=map64Pins(active,true);if(focused)pins.querySelector(`[data-zroute="${focused}"]`)?.focus({preventScroll:true})}return true}
function mapSvg({sel='',sm=0,plan=null}={}){
 const r=plan||(sel?ZooRoute.plan([sel]):null),d=map64RouteD(r);
 const svg=`<svg ${sm?'':'id="msvg"'} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" class="z6-map-svg map63-svg map64-svg ${sm?'map63-preview':''}" role="group" aria-label="Peta ilustrasi lima habitat Zooniverse">
 <rect width="1200" height="800" fill="#e5edd6"/>
 <image href="/assets/map/terrain.webp" width="1200" height="800" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>
 <g class="map63-recommended" pointer-events="none">${[['#f5ffed',21,''],['#24563e',14,''],['#e8d589',4,'stroke-dasharray="10 12"']].map(([c,w,extra])=>`<path data-map64-route="" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`).join('')}</g>
 ${Object.entries(ZooRoute.nodes).filter(([id])=>id.length===1).map(([id,[x,y]])=>`<circle cx="${x}" cy="${y}" r="4.4" fill="#fffbed" stroke="#93a28a" stroke-width="1.6"/>`).join('')}
 <g class="map64-animals">${map63Wildlife({interactive:!sm})}</g>
 <g ${sm?'':'id="map64-pins"'}>${map64Pins(r,!sm)}</g>
 ${mapFac.map(f=>`<g class="z6-fac" ${sm?'':`data-fac="${esc(f.n)}" tabindex="0" role="button" aria-label="${esc(f.n)}"`}><title>${esc(f.n)}</title><rect x="${f.x-19}" y="${f.y-20}" width="38" height="37" rx="9" fill="#fafff3" stroke="${f.c}" stroke-width="2.4"/><text x="${f.x}" y="${f.y+4}" fill="${f.c}" font-weight="bold" font-size="16" text-anchor="middle">${f.g}</text>${tx(f.x,f.y+29,12,f.n)}</g>`).join('')}
 ${[['entry','MASUK'],['exit','KELUAR']].map(([id,n])=>{const [x,y]=coords(id);return `<g><rect x="${x-51}" y="${y-22}" width="102" height="44" rx="12" fill="#214b36" stroke="#fcfff0" stroke-width="3"/><path d="M${x-34} ${y-12}v-12h68v12" stroke="#234c38" stroke-width="4" fill="none" stroke-linecap="round"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">${n}</text></g>`}).join('')}
 <g transform="translate(1160 41)" aria-hidden="true"><circle r="22" fill="#fbfff6" stroke="#8ea78b" stroke-width="1.5"/><path d="M0-16 8 9 0 4-8 9Z" fill="#24543d"/><path d="M0 4 8 9 0 15-8 9Z" fill="#a8bfa0"/><text y="-25" text-anchor="middle" font-size="11" font-weight="700" fill="#24543d">U</text></g>
 <g transform="translate(31 748)" aria-hidden="true"><rect width="190" height="27" rx="8" fill="#f9fff1" stroke="#c4d5b8"/><text x="95" y="17" text-anchor="middle" font-size="11" fill="#42664a" font-weight="600">Ilustrasi · tidak berskala</text></g>

 </svg>`;
 return svg;
}
