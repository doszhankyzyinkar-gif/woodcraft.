/* Тірі суреттер: материалдар мен құралдар (inline SVG + CSS анимация, сыртқы файл керек емес) */
(function(){
const sh=(c,p)=>`color-mix(in srgb,${c} ${100-p}%,#000)`;
const li=(c,p)=>`color-mix(in srgb,${c} ${100-p}%,#fff)`;
let uid=0;

/* ---------- МАТЕРИАЛДАР ---------- */
const KIND={"Natural wood":"grain","Oak":"oak","Walnut":"walnut","Pine":"pine","Birch":"birch","MDF":"fiber","Plywood":"ply","Particleboard":"chips","Veneer":"veneer"};

function wave(y,amp,ph){let d=`M-20 ${y}`;for(let x=0;x<=660;x+=60){d+=` Q${x+15} ${y+amp*Math.sin(x/90+ph)} ${x+30} ${y+amp*.4*Math.cos(x/70+ph)}`}return d}
function grainLines(c,n,amp,w){let s="";for(let i=0;i<n;i++){const y=14+i*(172/n);s+=`<path d="${wave(y,amp*(1+(i%3)*.4),i)}" stroke="${sh(c,18+(i%4)*6)}" stroke-width="${w*(1+(i%3)*.5)}" fill="none" opacity="${.55+(i%3)*.15}"/>`}return s}
function knot(c,x,y,r){let s="";for(let i=4;i>=1;i--)s+=`<ellipse cx="${x}" cy="${y}" rx="${r*i/4*1.5}" ry="${r*i/4}" fill="none" stroke="${sh(c,30+i*8)}" stroke-width="2"/>`;return s+`<ellipse cx="${x}" cy="${y}" rx="${r*.3}" ry="${r*.2}" fill="${sh(c,60)}"/>`}

function matArt(name,c){
  const k=KIND[name]||"grain",id="m"+(++uid);
  let body="";
  if(k==="grain"||k==="oak"||k==="walnut"||k==="pine"||k==="birch"){
    const cfg={grain:[11,10,1.6],oak:[10,7,2],walnut:[14,14,1.5],pine:[9,6,1.6],birch:[18,4,1]}[k];
    body=`<g class="drift">${grainLines(c,cfg[0],cfg[1],cfg[2])}${k==="pine"?knot(c,150,70,13)+knot(c,430,140,10):""}${k==="oak"?[...Array(14)].map((_,i)=>`<path d="M${40+i*45} ${30+(i*37)%140} l14 -2" stroke="${li(c,40)}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`).join(""):""}${k==="walnut"?`<path d="${wave(100,26,2)}" stroke="${sh(c,55)}" stroke-width="5" fill="none" opacity=".35"/>`:""}</g>`;
  }else if(k==="fiber"){
    body=`<g class="drift slow">${[...Array(160)].map((_,i)=>`<circle cx="${(i*83)%600}" cy="${(i*47)%190}" r="${1+(i%3)*.6}" fill="${i%2?sh(c,25):li(c,20)}" opacity=".55"/>`).join("")}</g><g class="fibers">${[...Array(30)].map((_,i)=>`<path d="M${(i*71)%600} ${(i*29)%190} l${14+(i%4)*5} ${(i%2?4:-4)}" stroke="${sh(c,35)}" stroke-width="1.2" opacity=".6"/>`).join("")}</g>`;
  }else if(k==="ply"){
    const cols=[c,sh(c,18),li(c,10),sh(c,26),c,sh(c,14)];
    body=cols.map((cc,i)=>`<g class="ply" style="animation-delay:${i*.25}s"><rect x="-40" y="${i*32}" width="680" height="30" fill="${cc}"/>${[...Array(i%2?0:9)].map((_,j)=>`<path d="M${j*70} ${i*32+8} h50 M${j*70+20} ${i*32+20} h40" stroke="${sh(cc,30)}" stroke-width="1.5" opacity=".7"/>`).join("")}${i%2?[...Array(12)].map((_,j)=>`<path d="M${j*52+10} ${i*32+4} v22" stroke="${sh(cc,32)}" stroke-width="1.5" opacity=".7"/>`).join(""):""}<rect x="-40" y="${i*32+30}" width="680" height="2" fill="#3b2a1b" opacity=".55"/></g>`).join("");
  }else if(k==="chips"){
    body=`<g class="drift slow">${[...Array(95)].map((_,i)=>{const x=(i*97)%600,y=(i*53)%190,r=(i*37)%180;return`<rect x="${x}" y="${y}" width="${14+(i%4)*7}" height="${6+(i%3)*3}" transform="rotate(${r} ${x} ${y})" fill="${[c,sh(c,20),li(c,18),sh(c,34)][i%4]}" stroke="${sh(c,40)}" stroke-width=".6"/>`}).join("")}</g>`;
  }else if(k==="veneer"){
    body=`<rect width="600" height="190" fill="${sh(c,35)}"/><rect y="105" width="600" height="85" fill="#9c7e5c"/><g class="drift slow" style="clip-path:inset(0 0 85px 0)">${grainLines(c,8,9,1.6)}</g><rect y="100" width="600" height="6" fill="${sh(c,50)}"/><g class="peel"><path d="M0 0 H600 V104 H0 Z" fill="${c}" opacity=".0"/></g>`;
  }
  const slug=name.toLowerCase().replace(/ /g,"-");
  const photo=`<img class="livephoto" src="img/materials/${slug}.png" alt="${name}" loading="lazy" onerror="if(!this.dataset.t){this.dataset.t=1;this.src='img/materials/${slug}.jpg'}else this.remove()">`;
  return `<div class="matart">${photo}<svg viewBox="0 0 600 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${name}" class="matsvg"><defs><linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="600" height="190" fill="${c}"/>${body}<rect class="shine" x="-200" width="200" height="190" fill="url(#${id}s)" transform="skewX(-18)"/></svg></div>`;
}

/* ---------- ҚҰРАЛДАР (80x80, әрқайсысы өз қимылымен) ---------- */
const W="#A77A4E",C="#B78A5A",M="#cfd2d4",D="#4a4036";
const board=(y=58)=>`<rect x="6" y="${y}" width="68" height="12" rx="1" fill="${W}"/><path d="M10 ${y+4} h50 M14 ${y+8} h54" stroke="#7d5a37" stroke-width="1" opacity=".7"/>`;
const TOOLART={
"Circular saw":()=>`${board()}<g class="mv-x"><g class="spin" style="transform-origin:40px 34px"><circle cx="40" cy="34" r="19" fill="${M}" stroke="#8d9296" stroke-width="1.5"/>${[...Array(12)].map((_,i)=>`<path d="M40 12 l3 5 h-6z" fill="#8d9296" transform="rotate(${i*30} 40 34)"/>`).join("")}<circle cx="40" cy="34" r="4" fill="${D}"/></g></g><g class="dust">${[0,1,2].map(i=>`<circle cx="${30+i*9}" cy="56" r="1.6" fill="${C}" style="animation-delay:${i*.3}s"/>`).join("")}</g>`,
"Drill":()=>`${board(60)}<g class="plunge"><rect x="26" y="4" width="28" height="22" rx="5" fill="${C}"/><rect x="34" y="26" width="12" height="8" fill="${D}"/><g class="bitwrap"><path d="M40 34 v24" stroke="${M}" stroke-width="5"/><path class="bit" d="M36 36 l8 4 M36 42 l8 4 M36 48 l8 4 M36 54 l8 4" stroke="#7b8084" stroke-width="2"/></g></g><g class="dust">${[0,1,2].map(i=>`<circle cx="${34+i*6}" cy="58" r="1.5" fill="${C}" style="animation-delay:${i*.25}s"/>`).join("")}</g>`,
"Sander":()=>`${board(52)}<g class="slide"><rect x="14" y="30" width="38" height="14" rx="4" fill="${C}"/><rect x="22" y="22" width="22" height="10" rx="4" fill="${D}"/><rect x="12" y="44" width="42" height="6" rx="1" fill="#d9b97e" stroke="#a88f5c"/></g><g class="dust">${[0,1,2,3].map(i=>`<circle cx="${20+i*12}" cy="50" r="1.5" fill="#E9DFD0" style="animation-delay:${i*.2}s"/>`).join("")}</g>`,
"Router":()=>`${board(58)}<rect x="10" y="62" width="60" height="4" fill="${D}" opacity=".5"/><g class="mv-x slowx"><rect x="22" y="10" width="26" height="30" rx="5" fill="${C}"/><rect x="18" y="40" width="34" height="6" rx="2" fill="${D}"/><g class="spin fast" style="transform-origin:35px 52px"><rect x="31" y="46" width="8" height="12" fill="${M}"/><ellipse cx="35" cy="52" rx="9" ry="2.5" fill="none" stroke="#8d9296" stroke-width="1.4"/></g></g>`,
"Measuring tape":()=>`<rect x="14" y="30" width="26" height="26" rx="7" fill="${C}" stroke="${D}" stroke-width="1.5"/><circle cx="27" cy="43" r="6" fill="${D}"/><g class="tape"><rect x="40" y="44" width="34" height="8" fill="#f0d95c" stroke="${D}" stroke-width="1"/>${[...Array(9)].map((_,i)=>`<path d="M${44+i*3.6} 44 v${i%3?3:5}" stroke="${D}" stroke-width=".8"/>`).join("")}</g>`,
"Clamps":()=>`<rect x="14" y="52" width="52" height="8" fill="${W}"/><rect x="14" y="28" width="52" height="8" fill="${W}"/><path d="M62 16 v52" stroke="${M}" stroke-width="6"/><rect x="56" y="12" width="16" height="6" fill="${C}"/><rect x="56" y="64" width="16" height="6" fill="${C}"/><g class="clampjaw"><rect x="14" y="36" width="52" height="8" rx="1" fill="${M}" stroke="#8d9296"/></g><g class="spin slow" style="transform-origin:22px 62px"><path d="M14 62 h16" stroke="${D}" stroke-width="3" stroke-linecap="round"/></g>`,
"Screwdriver":()=>`${board(58)}<g class="plunge s"><rect x="30" y="2" width="20" height="26" rx="8" fill="${C}"/><rect x="38" y="28" width="4" height="14" fill="${M}"/><g class="screw"><rect x="34" y="42" width="12" height="3" fill="#8d9296"/><path d="M40 45 v12" stroke="#8d9296" stroke-width="3"/><path d="M37 49 h6 M37 53 h6" stroke="${D}" stroke-width="1"/></g></g>`,
"Hand saw":()=>`${board(58)}<g class="sawing"><path d="M8 34 L62 24 L66 42 L12 50z" fill="${M}" stroke="#8d9296" stroke-width="1.2"/><path d="M12 50 l54-8" stroke="${D}" stroke-width="2" stroke-dasharray="2 2"/><rect x="60" y="20" width="14" height="26" rx="5" fill="${C}" transform="rotate(8 67 33)"/></g>`
};
const FALLBACK=()=>`<circle cx="40" cy="40" r="18" fill="${C}"/>`;
const toolArt=n=>{const slug=n.toLowerCase().replace(/ /g,"-");return `<div class="toolpic"><img class="livephoto" src="img/tools/${slug}.png" alt="${n}" loading="lazy" onerror="if(!this.dataset.t){this.dataset.t=1;this.src='img/tools/${slug}.jpg'}else this.remove()"><svg class="toolart" viewBox="0 0 80 80" role="img" aria-label="${n}">${(TOOLART[n]||FALLBACK)()}</svg></div>`};

window.WC_ART={matArt,toolArt};
})();
